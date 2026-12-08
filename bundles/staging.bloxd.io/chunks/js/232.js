export const id = 232;
export const ids = [232];
export const modules = {
  39956: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => jJ
    });
    var AP = RP(71),
      fP = RP(1871),
      sP = RP(457),
      SP = RP(792),
      GP = RP(1968),
      lP = RP(1509),
      wP = RP(1895),
      IP = RP(1843),
      gP = RP(4798);
    const jP = {
      retries: 2,
      minTimeout: 2e3
    };
    var vP = RP(1348),
      yP = RP(1965),
      zP = RP(1357),
      pP = RP(2359),
      xP = RP(1442),
      LP = RP(433),
      HP = RP(4070),
      ZP = RP(5686),
      nP = RP(1797),
      DP = RP(1784),
      TP = RP(1857),
      hP = RP(4400),
      aP = RP(4432),
      YP = RP(16321),
      iP = RP(3670),
      WP = RP(1337),
      mP = RP.n(WP),
      OP = RP(1706),
      rP = RP(1536);

    function XP(PP) {
      let {
        icon: JP,
        label: RP,
        value: AP,
        tone: fP
      } = PP;
      return (0, rP.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${fP}`,
        children: [(0, rP.jsx)(OP.b, {
          name: JP,
          className: "PlayerProfileStatIcon"
        }), (0, rP.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, rP.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: RP
          }), (0, rP.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: AP
          })]
        })]
      })
    }
    var oP = RP(36960),
      NP = RP(6048);
    var cP = RP(5275),
      FP = RP(1673),
      kP = RP(6199),
      qP = RP(6201),
      eP = RP(6190);

    function dP(PP, JP, RP) {
      const AP = [];
      for (let fP = RP - (0, NP.r)(RP); fP + NP.c > JP; fP -= NP.c) {
        const sP = [];
        for (let AP = fP; AP < fP + NP.c; AP++) sP.push(AP < JP || AP > RP ? null : {
          day: AP,
          played: PP.has(AP)
        });
        AP.push({
          start: fP,
          days: sP
        })
      }
      return AP
    }
    const KP = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function BP(PP) {
      return PP instanceof HTMLElement && void 0 !== PP.dataset.day ? {
        element: PP,
        day: Number(PP.dataset.day)
      } : null
    }
    const QP = (0, AP.memo)((function(PP) {
        var JP, RP, fP, SP;
        let {
          playDays: GP,
          hidden: lP,
          extraPlayedDay: wP,
          visibility: IP,
          onVisibilityChange: gP,
          userContext: jP,
          ownStreak: vP,
          streakSaveWaitMs: yP,
          lastInGameDays: zP,
          onStreakSaved: pP
        } = PP;
        const {
          t: LP,
          selectedLanguage: HP
        } = (0, xP.A)(), [ZP, nP] = (0, AP.useState)("last12Months"), [DP, TP] = (0, AP.useState)(null), [hP, aP] = (0, AP.useState)(null), {
          played: YP,
          lastDay: iP
        } = (0, AP.useMemo)((() => {
          const PP = new Set((0, NP.q)(GP));
          return null !== wP && PP.add(wP), {
            played: PP,
            lastDay: Math.max((0, NP.p)(), ...PP)
          }
        }), [GP, wP]), WP = (0, AP.useMemo)((() => new Set(null === vP || void 0 === vP ? void 0 : vP.savedPlayDays)), [null === vP || void 0 === vP ? void 0 : vP.savedPlayDays]), OP = (0, AP.useMemo)((() => new Set(null === vP || void 0 === vP ? void 0 : vP.frozenPlayDays)), [null === vP || void 0 === vP ? void 0 : vP.frozenPlayDays]), XP = null !== (JP = null === vP || void 0 === vP ? void 0 : vP.streakSavePrice) && void 0 !== JP ? JP : null, oP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.streakFreezePrice) && void 0 !== RP ? RP : null, QP = null !== XP, CP = (0, AP.useMemo)((() => {
          if (!QP) return null;
          const PP = function(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let AP = JP - 1; AP >= JP - RP; AP--)
              if (!PP.has(AP)) return PP.has(AP - 1) ? AP : null;
            return null
          }(new Set((0, NP.q)(GP)), iP);
          return null !== PP && null !== zP && PP >= zP.first && PP <= zP.last ? null : PP
        }), [QP, GP, iP, zP]), MP = null !== CP || null !== oP, [UP, tP] = (0, AP.useState)(0), bP = (0, AP.useMemo)((() => {
          var PP;
          const JP = null === zP ? null : null !== (PP = zP.endedAt) && void 0 !== PP ? PP : Date.now(),
            RP = Math.max(Date.now() + yP, null === JP ? 0 : JP + 3e5);
          return RP > Date.now() ? RP : null
        }), [yP, zP, GP, UP]);
        (0, AP.useEffect)((() => {
          if (null === bP || !MP) return;
          const PP = setTimeout((() => {
            pP().finally((() => {
              tP((PP => PP + 1))
            }))
          }), bP - Date.now());
          return () => {
            clearTimeout(PP)
          }
        }), [bP, MP, pP]);
        const VP = (0, AP.useCallback)(((PP, JP) => {
            aP(null === PP ? null : {
              refusal: PP,
              day: JP
            })
          }), []),
          [EP, uP] = (0, AP.useState)(null),
          PJ = null === hP || null === CP || hP.day !== CP && "dayChanged" !== hP.refusal || "inGame" === hP.refusal && null === bP ? null : hP.refusal,
          JJ = (0, NP.t)(iP),
          {
            weeks: RJ,
            daysPlayed: AJ,
            streak: fJ
          } = (0, AP.useMemo)((() => {
            const {
              first: PP,
              last: JP
            } = (0, NP.l)(ZP, iP);
            let RP = 0;
            for (const AP of YP) AP >= PP && AP <= JP && !OP.has(AP) && RP++;
            return {
              weeks: dP(YP, PP, JP),
              daysPlayed: RP,
              streak: (0, NP.i)(YP, iP)
            }
          }), [YP, iP, ZP, OP]),
          sJ = (0, AP.useMemo)((() => {
            const PP = [{
              value: "last12Months",
              label: LP("homePage:profileDaysPlayedLast12Months")
            }];
            for (let JP = JJ; JP >= NP.f; JP--) PP.push({
              value: String(JP),
              label: String(JP)
            });
            return PP
          }), [JJ, LP]),
          SJ = (0, AP.useMemo)((() => new Intl.DateTimeFormat(HP.code, {
            month: "short",
            timeZone: "UTC"
          })), [HP.code]),
          GJ = (0, AP.useMemo)((() => NP.u.map((PP => ({
            value: PP,
            label: LP(KP[PP])
          })))), [LP]),
          lJ = (0, AP.useCallback)((PP => {
            if ("mouse" !== PP.pointerType) return;
            const JP = BP(PP.target),
              RP = PP.target === PP.currentTarget || PP.target instanceof HTMLElement && PP.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === JP && RP || TP(JP)
          }), []),
          wJ = (0, AP.useCallback)((PP => {
            "mouse" === PP.pointerType && TP(null)
          }), []),
          IJ = (0, AP.useCallback)((PP => {
            TP(BP(PP.target))
          }), []),
          gJ = (0, AP.useCallback)((() => {
            TP(null)
          }), []);
        return (0, rP.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [lP && (0, rP.jsxs)(rP.Fragment, {
            children: [(0, rP.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: LP("homePage:profileDaysPlayed")
            }), (0, rP.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: LP("homePage:profileDaysPlayedHidden")
            })]
          }), !lP && (0, rP.jsxs)(rP.Fragment, {
            children: [(0, rP.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, rP.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === AJ ? LP("homePage:profileDaysPlayedCountOne") : LP("homePage:profileDaysPlayedCount", {
                  count: AJ.toLocaleString(HP.code)
                })
              }), fJ > 0 && (0, rP.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: LP("homePage:profileDaysPlayedStreak", {
                  count: fJ.toLocaleString(HP.code)
                })
              }), (null !== XP || null !== oP) && (0, rP.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== CP && null !== XP && (0, rP.jsx)(qP.e, {
                  day: CP,
                  today: iP,
                  played: YP,
                  price: XP,
                  disabled: null !== bP,
                  userContext: jP,
                  onSaved: pP,
                  onError: VP
                }), null !== oP && (0, rP.jsx)(eP.c, {
                  held: null !== (fP = null === vP || void 0 === vP ? void 0 : vP.streakFreezes) && void 0 !== fP ? fP : 0,
                  price: oP,
                  disabled: null !== bP,
                  userContext: jP,
                  onBought: pP,
                  onError: uP
                })]
              }), (0, rP.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, rP.jsx)(cP.c, {
                  options: sJ,
                  value: null !== (SP = sJ.find((PP => PP.value === String(ZP)))) && void 0 !== SP ? SP : sJ[0],
                  onChange: PP => {
                    TP(null), nP("last12Months" === PP.value ? "last12Months" : Number(PP.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== IP && (0, rP.jsx)(cP.c, {
                  options: GJ,
                  value: IP,
                  label: LP("homePage:profileVisibility"),
                  onChange: PP => {
                    PP.value !== IP && gP(PP.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, rP.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: lJ,
              onPointerLeave: wJ,
              onClick: IJ,
              children: RJ.map((PP => {
                let {
                  start: JP,
                  days: RP
                } = PP;
                const AP = function(PP) {
                  for (const JP of PP)
                    if (null !== JP && 1 === new Date(JP.day * sP.g).getUTCDate()) return JP.day;
                  return null
                }(RP);
                return (0, rP.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, rP.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === AP ? null : SJ.format(AP * sP.g)
                  }), RP.map(((PP, JP) => (0, rP.jsx)("div", {
                    className: mP()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === PP || void 0 === PP ? void 0 : PP.played,
                      PlayerProfilePlayGraphSaved: null !== PP && WP.has(PP.day),
                      PlayerProfilePlayGraphFrozen: null !== PP && OP.has(PP.day),
                      PlayerProfilePlayGraphOutside: null === PP,
                      PlayerProfilePlayGraphShown: null !== PP && PP.day === (null === DP || void 0 === DP ? void 0 : DP.day)
                    }),
                    "data-day": null === PP ? void 0 : PP.day
                  }, JP)))]
                }, JP)
              }))
            }), null !== DP && (0, rP.jsx)(FP.k, {
              reference: DP.element,
              placement: "top",
              className: "",
              onPressOutside: gJ,
              children: OP.has(DP.day) ? LP("streakSave:frozenDay", {
                day: (0, kP.c)(HP.code, DP.day)
              }) : WP.has(DP.day) ? LP("streakSave:savedDay", {
                day: (0, kP.c)(HP.code, DP.day)
              }) : (0, kP.c)(HP.code, DP.day)
            }), null !== PJ && (0, rP.jsx)(qP.i, {
              refusal: PJ
            }), null === PJ && null !== EP && (0, rP.jsx)(qP.i, {
              refusal: EP
            }), null === PJ && null === EP && MP && null !== bP && (0, rP.jsx)(qP.k, {})]
          })]
        })
      })),
      CP = ["playDays", "timePlayed", "matchesPlayed"],
      MP = NP.u;
    var UP = RP(1658),
      tP = RP(39959),
      bP = RP(4538);
    const VP = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function EP(PP) {
      let {
        privacy: JP,
        setVisibility: RP
      } = PP;
      const {
        t: fP
      } = (0, xP.A)(), sP = (0, tP.c)(JP), SP = (0, AP.useMemo)((() => MP.map((PP => ({
        value: PP,
        label: fP(KP[PP])
      })))), [fP]);
      return (0, rP.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, rP.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: fP("homePage:profilePrivacy")
        }), (0, rP.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: CP.map((PP => {
            var JP;
            return (0, rP.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, rP.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: fP(VP[PP])
              }), (0, rP.jsx)(bP.b, {
                options: SP,
                value: null !== (JP = null === sP || void 0 === sP ? void 0 : sP[PP]) && void 0 !== JP ? JP : null,
                onChange: JP => {
                  RP(PP, JP)
                },
                ariaLabel: fP(VP[PP])
              })]
            }, PP)
          }))
        })]
      })
    }

    function uP(PP) {
      let {
        privacy: JP,
        setVisibility: RP
      } = PP;
      const {
        t: fP
      } = (0, xP.A)(), sP = (0, AP.useMemo)((() => new tP.b), []);
      (0, AP.useEffect)((() => {
        sP.set(JP)
      }), [sP, JP]);
      const SP = (0, AP.useRef)(RP);
      SP.current = RP;
      const GP = (0, AP.useRef)(null);
      return (0, AP.useEffect)((() => () => {
        var PP;
        null === (PP = GP.current) || void 0 === PP || PP.tearDownNotification()
      }), []), (0, rP.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var PP;
          null === (PP = GP.current) || void 0 === PP || PP.tearDownNotification(), GP.current = UP.NotificationProvider.showCustomPopup({
            body: (0, rP.jsx)(EP, {
              privacy: sP,
              setVisibility: (PP, JP) => {
                SP.current(PP, JP)
              }
            })
          })
        },
        children: [(0, rP.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, rP.jsx)(OP.b, {
            name: "lock"
          })
        }), (0, rP.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, rP.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: fP("homePage:profilePrivacy")
          }), (0, rP.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: fP("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, rP.jsx)(OP.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function PJ(PP, JP, RP, fP) {
      const [sP, SP] = (0, AP.useState)(null), [GP, lP] = (0, AP.useState)(JP);
      GP !== JP && (lP(JP), SP(null));
      const wP = (0, AP.useRef)({}),
        gP = (0, AP.useRef)(0),
        jP = (0, AP.useRef)(null),
        vP = (0, AP.useRef)({}),
        yP = (0, AP.useRef)(!0);
      (0, AP.useEffect)((() => (yP.current = !0, () => {
        yP.current = !1
      })), []);
      const zP = (0, AP.useCallback)(((PP, JP, RP) => {
          SP((AP => {
            const fP = (null === AP || void 0 === AP ? void 0 : AP.userContext) === PP ? AP.bySection : {};
            return {
              userContext: PP,
              bySection: {
                ...fP,
                [JP]: RP
              }
            }
          }))
        }), []),
        pP = (0, AP.useCallback)(((JP, RP) => {
          var AP;
          const sP = ++gP.current;
          wP.current[JP] = sP, zP(PP, JP, RP);
          const SP = () => wP.current[JP] === sP;
          vP.current[JP] = (null !== (AP = vP.current[JP]) && void 0 !== AP ? AP : Promise.resolve()).then((() => IP.e.setProfileVisibility(PP, JP, RP))).then((() => {
            var AP;
            const sP = (null === (AP = jP.current) || void 0 === AP ? void 0 : AP.userContext) === PP ? jP.current.bySection : {};
            jP.current = {
              userContext: PP,
              bySection: {
                ...sP,
                [JP]: RP
              }
            }, SP() && fP()
          }), (RP => {
            if (console.error("Failed to set profile visibility", JP, RP), SP()) {
              var AP;
              if (yP.current) zP(PP, JP, (() => {
                var RP;
                return (null === (RP = jP.current) || void 0 === RP ? void 0 : RP.userContext) === PP ? jP.current.bySection[JP] : void 0
              })()), UP.NotificationProvider.showAlertPopup({
                title: null !== (AP = null === RP || void 0 === RP ? void 0 : RP.errorMessageForUser) && void 0 !== AP ? AP : "general:error",
                confirmText: "general:ok"
              });
              fP().then((RP => {
                RP && yP.current && SP() && zP(PP, JP, void 0)
              }))
            }
          }))
        }), [PP, fP, zP]);
      return {
        privacy: (0, AP.useMemo)((() => {
          if (null === RP) return null;
          const JP = {
              ...RP
            },
            AP = (null === sP || void 0 === sP ? void 0 : sP.userContext) === PP ? sP.bySection : {};
          for (const [PP, RP] of Object.entries(AP)) void 0 !== RP && (JP[PP] = RP);
          return JP
        }), [RP, sP, PP]),
        setVisibility: pP
      }
    }
    var JJ = RP(6044),
      RJ = RP(16),
      AJ = RP(2404),
      fJ = RP(4607),
      sJ = RP(2455),
      SJ = RP(5769),
      GJ = RP(115),
      lJ = RP(6210);
    const wJ = [YP],
      IJ = (0, HP.d)() ? (0, AP.lazy)((() => Promise.all([RP.e(284), RP.e(346), RP.e(283), RP.e(291), RP.e(347), RP.e(193)]).then((() => RP(55571))))) : null;

    function gJ(PP) {
      var JP;
      let {
        profile: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, xP.A)();
      let SP = AP("homePage:profileUnknown");
      if (RP.lastOnline) {
        const PP = (0, xP.o)(fP.code, "homePage:profileTimeAgo");
        SP = AP("homePage:profileTimeAgo", {
          time: (0, sP.kb)(PP, RP.lastOnline, Date.now())
        })
      }
      let GP = AP("homePage:profileUnknown");
      RP.accountCreatedAt && (GP = new Date(RP.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const lP = null !== (JP = RP.matchesPlayed) && void 0 !== JP ? JP : 0;
      return (0, rP.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== RP.timePlayedHidden && (0, rP.jsx)(XP, {
          tone: "indigo",
          icon: "hourglass",
          label: AP("homePage:profileTimePlayed"),
          value: (0, fJ.b)(RP.totalPlayMinutes)
        }), (0, rP.jsx)(XP, {
          tone: "teal",
          icon: "wifi",
          label: AP("homePage:profileLastOnline"),
          value: SP
        }), (0, rP.jsx)(XP, {
          tone: "pink",
          icon: "calendar",
          label: AP("homePage:profileJoined"),
          value: GP
        }), lP > 0 && (0, rP.jsx)(XP, {
          tone: "orange",
          icon: "swords",
          label: AP("homePage:profileMatchesPlayed"),
          value: lP.toLocaleString()
        })]
      })
    }

    function jJ() {
      var PP, JP, RP;
      const {
        t: HP
      } = (0, xP.A)(), YP = (0, TP.useNavigatePreserveSearch)(), WP = (0, vP.o)(), {
        playerName: XP,
        playerUrlName: NP
      } = (0, fP.A)(), cP = (0, fP.s)(), FP = (0, SP.f)(cP.pathname), kP = FP && ("urlId" in FP ? `urlId:${FP.urlId}` : `name:${FP.lowerCaseName}`), qP = (0, AP.useRef)(kP);
      qP.current = kP;
      const {
        userContext: dP,
        isUserContextUpdating: KP
      } = (0, zP.e)(), BP = (0, AP.useRef)(null), CP = (0, AP.useRef)(null), MP = (0, AP.useRef)(null), UP = (0, AP.useRef)(!1), tP = (0, AP.useRef)(null), bP = (0, AP.useRef)((0, sP.xc)(wJ)), [VP, EP] = (0, AP.useState)((() => {
        const PP = FP && aP.c.peek(dP, FP);
        return PP ? {
          status: "loaded",
          profile: PP,
          playerKey: kP
        } : {
          status: "loading"
        }
      })), [fJ, jJ] = (0, AP.useState)(0);
      (0, AP.useEffect)(hP.k, []), (0, AP.useEffect)((() => {
        AJ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), RJ.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [cP.key]);
      const vJ = () => {
        const PP = (0, TP.getPreviousLocation)();
        null === PP || PP.startsWith("/play") ? (0, TP.navigateToHomePage)() : YP(-1)
      };
      (0, lJ.e)(vJ), (0, AP.useEffect)((() => {
        var PP;
        if (KP) return;
        if (!FP) return void EP({
          status: "notFound",
          playerKey: kP
        });
        const JP = "urlId" in FP && (null === (PP = CP.current) || void 0 === PP ? void 0 : PP.urlId) === FP.urlId && MP.current === dP;
        if (JP && UP.current) return;
        const RP = JP ? null : aP.c.peek(dP, FP);
        let AP = !1;
        const fP = PP => "loaded" === PP.status && (PP.playerKey === kP || "urlId" in FP && PP.profile.urlId === FP.urlId);
        return RP ? (MP.current = dP, UP.current = !1, EP({
          status: "loaded",
          profile: RP,
          playerKey: kP
        }), aP.c.invalidate(FP)) : EP((PP => fP(PP) ? PP : {
          status: "loading"
        })), async function(PP, JP) {
          if ("lowerCaseName" in JP && JP.lowerCaseName.length > lP.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await IP.e.getPlayerProfile(PP, JP, jP)
            }
          } catch (RP) {
            return (0, gP.e)(RP) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", RP), {
              status: "failed"
            })
          }
        }(dP, FP).then((PP => {
          AP || ("loaded" === PP.status && (MP.current = dP, UP.current = !0), EP((JP => "failed" === PP.status && fP(JP) ? JP : {
            ...PP,
            playerKey: kP
          })))
        })), () => {
          AP = !0
        }
      }), [KP, kP, dP, fJ]);
      const yJ = "loading" === VP.status || VP.playerKey === kP || "loaded" === VP.status && !!FP && "urlId" in FP && VP.profile.urlId === FP.urlId ? VP : {
          status: "loading"
        },
        zJ = "loaded" === yJ.status ? yJ.profile : null,
        pJ = "loading" === yJ.status ? null : function(PP) {
          if ("loaded" === PP.status) {
            const {
              profile: JP
            } = PP;
            return (0, wP.W)({
              urlId: JP.urlId,
              name: JP.player.name,
              ranks: JP.player.ranks,
              socialLinks: JP.socialLinks
            })
          }
          return "notFound" === PP.status ? (0, wP.eb)() : null
        }(yJ),
        xJ = null !== zJ && void 0 !== zJ && zJ.urlId ? (0, SP.g)({
          urlId: zJ.urlId,
          name: zJ.player.name
        }) : null;
      (0, yP.f)(xJ);
      const LJ = null !== zJ && void 0 !== zJ && zJ.player.cosmetics.profileEffect ? iP.f[zJ.player.cosmetics.profileEffect] : void 0,
        HJ = null !== zJ && !KP && dP.getPlayerName().toLowerCase() === zJ.player.name.toLowerCase(),
        ZJ = (0, sJ.e)(null === zJ || void 0 === zJ ? void 0 : zJ.player.name),
        nJ = HJ && dP.playerHasRank("youtuber");
      CP.current = zJ;
      const DJ = (0, AP.useCallback)((() => {
          if (!FP) return Promise.resolve(!1);
          aP.c.invalidate(FP);
          const PP = aP.c.get(dP, FP).then((JP => {
            const RP = tP.current;
            return RP && RP !== PP ? RP : qP.current === kP && (UP.current = !0, EP({
              status: "loaded",
              profile: JP,
              playerKey: kP
            }), !0)
          })).catch((JP => {
            console.error("Failed to refresh user profile", JP);
            const RP = tP.current;
            return !(!RP || RP === PP) && RP
          }));
          return tP.current = PP, PP
        }), [kP, dP]),
        TJ = (0, AP.useMemo)((() => function(PP) {
          return null !== PP && void 0 !== PP && PP.privacy ? PP.privacy : void 0 === (null === PP || void 0 === PP ? void 0 : PP.playDaysVisibility) ? null : {
            playDays: PP.playDaysVisibility
          }
        }(zJ)), [zJ]),
        {
          privacy: hJ,
          setVisibility: aJ
        } = PJ(dP, null !== (PP = null === zJ || void 0 === zJ ? void 0 : zJ.player.name) && void 0 !== PP ? PP : null, TJ, DJ),
        YJ = (0, AP.useCallback)((PP => {
          aJ("playDays", PP)
        }), [aJ]);
      (0, eP.h)(HJ ? zJ : null, dP, DJ);
      const iJ = (0, AP.useCallback)((() => {
        var PP;
        const JP = CP.current;
        return !(!JP || null === (PP = BP.current) || void 0 === PP || !PP.isReady()) && (BP.current.setAllCosmetics(JP.player.cosmetics), !0)
      }), []);
      return (0, AP.useEffect)((() => {
        if (!zJ) return;
        let PP, JP = !1;
        const RP = () => {
          JP || iJ() || (PP = setTimeout(RP, 100))
        };
        return RP(), () => {
          JP = !0, clearTimeout(PP)
        }
      }), [zJ, iJ]), (0, rP.jsxs)("div", {
        className: mP()("PlayerProfile", {
          PlayerProfilePortrait: WP
        }),
        children: [pJ && (0, rP.jsx)(GP.b, {
          meta: pJ
        }), (0, rP.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [LJ && (0, rP.jsx)(LJ, {}), !LJ && (0, rP.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${bP.current})`
            }
          })]
        }), (0, rP.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, rP.jsx)(DP.b, {
            onClick: vJ,
            children: HP("general:back")
          }), zJ && !KP && !HJ && GJ.featureFlags.useSocialFeatures && (0, rP.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, rP.jsx)(SJ.b, {
              playerName: zJ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === yJ.status && (0, rP.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, rP.jsx)(nP.b, {})
        }), ("notFound" === yJ.status || "failed" === yJ.status) && (0, rP.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, rP.jsx)(OP.b, {
            name: "face-dizzy"
          }), (0, rP.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === yJ.status ? HP("socialBar:playerNotFound", {
              playerName: null !== NP && void 0 !== NP ? NP : XP
            }) : HP("playerProfile:loadFailed")
          }), "failed" === yJ.status && (0, rP.jsx)(DP.c, {
            onClick: () => {
              jJ((PP => PP + 1))
            },
            children: HP("general:tryAgain")
          })]
        }), zJ && (0, rP.jsxs)("div", {
          className: mP()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== IJ
          }),
          children: [(0, rP.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, rP.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, rP.jsx)(pP.d, {
                text: (0, LP.E)(zJ.player.ranks, zJ.player.name, zJ.player.nameColour),
                friendBadgeFor: ZJ ? zJ.player.name : void 0
              })
            }), (0, rP.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, rP.jsx)(AP.Suspense, {
                fallback: (0, rP.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, rP.jsx)(nP.b, {})
                }),
                children: (0, rP.jsx)(hP.d, {
                  ref: BP,
                  onReady: () => {
                    iJ()
                  }
                })
              })
            })]
          }), (0, rP.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, rP.jsx)(gJ, {
              profile: zJ
            }), void 0 !== zJ.playDays && (0, rP.jsx)(QP, {
              playDays: zJ.playDays,
              hidden: !0 === zJ.playDaysHidden,
              extraPlayedDay: HJ && void 0 !== zJ.playDaysVisibility ? (0, JJ.h)(zJ.player.name) : null,
              visibility: null !== (JP = null === hJ || void 0 === hJ ? void 0 : hJ.playDays) && void 0 !== JP ? JP : null,
              onVisibilityChange: YJ,
              userContext: dP,
              ownStreak: HJ ? zJ : null,
              streakSaveWaitMs: HJ && null !== (RP = zJ.streakSaveWaitMs) && void 0 !== RP ? RP : 0,
              lastInGameDays: HJ ? (0, JJ.d)(zJ.player.name) : null,
              onStreakSaved: DJ
            }, zJ.player.name), IJ && (0, rP.jsx)(AP.Suspense, {
              fallback: null,
              children: (0, rP.jsx)(IJ, {
                player: zJ.player,
                isOwnProfile: HJ
              })
            }), (zJ.socialLinks.length > 0 || nJ) && (0, rP.jsx)(oP.b, {
              socialLinks: zJ.socialLinks,
              editable: nJ,
              userContext: dP,
              onLinksUpdated: DJ
            }), (0, rP.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, rP.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: HP("homePage:profileReleasedGames")
              }), 0 === zJ.releasedGames.length && (0, rP.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: HP("homePage:profileNoReleasedGames")
              }), zJ.releasedGames.length > 0 && (0, rP.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: zJ.releasedGames.map((PP => (0, rP.jsx)(ZP.e, {
                  source: {
                    type: "preview",
                    preview: PP
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, PP.schematicId)))
              })]
            }), HJ && void 0 !== zJ.privacy && null !== hJ && (0, rP.jsx)(uP, {
              privacy: hJ,
              setVisibility: aJ
            })]
          })]
        })]
      })
    }
  },
  36960: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6278),
      SP = RP(1442),
      GP = RP(1706),
      lP = RP(1784),
      wP = RP(1843),
      IP = RP(1658),
      gP = RP(4036),
      jP = RP(1536);
    const vP = {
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

    function yP(PP) {
      let {
        platform: JP
      } = PP;
      const RP = "youtube" === JP;
      return (0, jP.jsxs)("span", {
        className: fP()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: RP
        }),
        children: [RP && (0, jP.jsx)(gP.d, {
          variant: "white"
        }), !RP && (0, jP.jsx)(GP.b, {
          name: vP[JP].icon,
          kit: "brands"
        })]
      })
    }

    function zP(PP) {
      let {
        platform: JP,
        link: RP,
        editable: AP,
        userContext: fP,
        onLinksUpdated: gP
      } = PP;
      const {
        t: zP
      } = (0, SP.A)(), pP = vP[JP];
      if (!RP && !AP) return null;

      function xP() {
        var PP;
        if (!fP || !gP) return;
        IP.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: pP.name
            }
          },
          prefixText: sP.u[JP],
          placeholderText: "playBloxd",
          initialValue: null !== (PP = null === RP || void 0 === RP ? void 0 : RP.handle) && void 0 !== PP ? PP : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: RP ? "general:remove" : void 0
        }).getResult().then((async PP => {
          if ("notificationTornDown" !== PP && null !== PP) try {
            "submit" === PP.type ? await wP.e.setSocialLink(fP, JP, PP.value) : await wP.e.clearSocialLink(fP, JP), gP()
          } catch (RP) {
            console.error("Failed to update social link", RP), IP.NotificationProvider.showAlertPopup({
              title: RP.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (RP) {
        const PP = `@${RP.handle}`;
        return (0, jP.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: pP.color
          },
          href: RP.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, jP.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, jP.jsx)(yP, {
              platform: JP
            }), (0, jP.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, jP.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: PP
              })
            })]
          }), AP && (0, jP.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, lP.X)({
              stopPropagation: !0
            }),
            onClick: PP => {
              PP.stopPropagation(), PP.preventDefault(), xP()
            },
            children: (0, jP.jsx)(GP.b, {
              name: "pen-to-square"
            })
          }), !AP && (0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, jP.jsx)(GP.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, jP.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: pP.color
        },
        ...(0, lP.X)(),
        onClick: () => {
          xP()
        },
        children: [(0, jP.jsx)(yP, {
          platform: JP
        }), (0, jP.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: pP.name
          }), (0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: zP("homePage:profileSocialLinkAdd")
          })]
        }), (0, jP.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, jP.jsx)(GP.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function pP(PP) {
      let {
        socialLinks: JP,
        editable: RP = !1,
        userContext: AP,
        onLinksUpdated: fP
      } = PP;
      if (!RP && 0 === JP.length) return null;
      const SP = new Map(JP.map((PP => [PP.platform, PP]))),
        GP = RP ? sP.r : JP.map((PP => PP.platform));
      return (0, jP.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, jP.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: GP.map((PP => (0, jP.jsx)(zP, {
            platform: PP,
            link: SP.get(PP),
            editable: RP,
            userContext: AP,
            onLinksUpdated: fP
          }, PP)))
        })
      })
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  16321: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);