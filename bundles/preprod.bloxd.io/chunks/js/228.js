export const id = 228;
export const ids = [228];
export const modules = {
  39410: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => QR
    });
    var WI = sI(73),
      QI = sI(1934),
      TI = sI(421),
      eI = sI(1509),
      gI = sI(2050),
      MI = sI(1541),
      OI = sI(1956),
      lI = sI(1895),
      AI = sI(4244);
    const cI = {
      retries: 2,
      minTimeout: 2e3
    };
    var zI = sI(1379),
      JI = sI(2044),
      qI = sI(1388),
      XI = sI(2405),
      wI = sI(1468),
      EI = sI(1498),
      kI = sI(3999),
      bI = sI(5459),
      xI = sI(1845),
      SI = sI(1829),
      HI = sI(1918),
      pI = sI(4177),
      vI = sI(4193),
      KI = sI(16042),
      rI = sI(3586),
      dI = sI(1368),
      jI = sI.n(dI),
      nI = sI(1747),
      ZI = sI(1575);

    function LI(II) {
      let {
        icon: RI,
        label: sI,
        value: WI
      } = II;
      return (0, ZI.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, ZI.jsx)(nI.b, {
          name: RI,
          className: "PlayerProfileStatIcon"
        }), (0, ZI.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, ZI.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: sI
          }), (0, ZI.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: WI
          })]
        })]
      })
    }
    var CI = sI(36465),
      FI = sI(5901),
      iI = sI(1525),
      mI = sI(1703);
    var VI = sI(5064),
      DI = sI(1714);

    function BI(II, RI, sI) {
      const WI = [];
      for (let QI = sI - (0, FI.o)(sI); QI + FI.c > RI; QI -= FI.c) {
        const TI = [];
        for (let WI = QI; WI < QI + FI.c; WI++) TI.push(WI < RI || WI > sI ? null : {
          day: WI,
          played: II.has(WI)
        });
        WI.push({
          start: QI,
          days: TI
        })
      }
      return WI
    }
    const tI = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function fI(II, RI) {
      var sI;
      const WI = new Date(RI * TI.e);
      if (II !== iI.b.ENGLISH) return new Intl.DateTimeFormat(II, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(WI);
      const QI = WI.getUTCDate(),
        eI = null !== (sI = tI[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(QI)]) && void 0 !== sI ? sI : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(WI)} ${QI}${eI}`
    }
    const YI = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function UI(II) {
      return II instanceof HTMLElement && void 0 !== II.dataset.day ? {
        element: II,
        day: Number(II.dataset.day)
      } : null
    }
    const GI = (0, WI.memo)((function(II) {
      var RI;
      let {
        playDays: sI,
        hidden: QI,
        extraPlayedDay: eI,
        savedVisibility: gI,
        userContext: MI,
        onVisibilitySaved: OI
      } = II;
      const {
        t: AI,
        selectedLanguage: cI
      } = (0, wI.H)(), [zI, JI] = (0, WI.useState)("last12Months"), [qI, XI] = (0, WI.useState)(null), {
        visibility: EI,
        setVisibility: kI
      } = function(II, RI, sI) {
        const [QI, TI] = (0, WI.useState)(null), eI = (0, WI.useRef)(0), gI = (0, WI.useRef)(null), MI = (0, WI.useRef)(Promise.resolve()), OI = (0, WI.useRef)(!0);
        return (0, WI.useEffect)((() => (OI.current = !0, () => {
          OI.current = !1
        })), []), {
          visibility: null === RI ? null : null !== QI && void 0 !== QI ? QI : RI,
          setVisibility: (0, WI.useCallback)((RI => {
            const WI = ++eI.current;
            TI(RI), MI.current = MI.current.then((() => lI.c.setPlayDaysVisibility(II, RI))).then((() => {
              gI.current = RI, WI === eI.current && sI()
            }), (II => {
              var RI;
              (console.error("Failed to set play days visibility", II), WI === eI.current) && (OI.current && (TI(gI.current), mI.NotificationProvider.showAlertPopup({
                title: null !== (RI = null === II || void 0 === II ? void 0 : II.errorMessageForUser) && void 0 !== RI ? RI : "general:error",
                confirmText: "general:ok"
              })), sI().then((II => {
                II && OI.current && WI === eI.current && TI(null)
              })))
            }))
          }), [II, sI])
        }
      }(MI, gI, OI), {
        played: bI,
        lastDay: xI
      } = (0, WI.useMemo)((() => {
        const II = new Set((0, FI.l)(sI));
        return null !== eI && II.add(eI), {
          played: II,
          lastDay: Math.max((0, FI.h)(), ...II)
        }
      }), [sI, eI]), SI = (0, FI.s)(xI), {
        weeks: HI,
        daysPlayed: pI,
        streak: vI
      } = (0, WI.useMemo)((() => {
        const {
          first: II,
          last: RI
        } = (0, FI.g)(zI, xI);
        let sI = 0;
        for (const WI of bI) WI >= II && WI <= RI && sI++;
        return {
          weeks: BI(bI, II, RI),
          daysPlayed: sI,
          streak: (0, FI.f)(bI, xI)
        }
      }), [bI, xI, zI]), KI = (0, WI.useMemo)((() => {
        const II = [{
          value: "last12Months",
          label: AI("homePage:profileDaysPlayedLast12Months")
        }];
        for (let RI = SI; RI >= FI.e; RI--) II.push({
          value: String(RI),
          label: String(RI)
        });
        return II
      }), [SI, AI]), rI = (0, WI.useMemo)((() => new Intl.DateTimeFormat(cI.code, {
        month: "short",
        timeZone: "UTC"
      })), [cI.code]), dI = (0, WI.useMemo)((() => FI.v.map((II => ({
        value: II,
        label: AI(YI[II])
      })))), [AI]), nI = (0, WI.useCallback)((II => {
        if ("mouse" !== II.pointerType) return;
        const RI = UI(II.target),
          sI = II.target === II.currentTarget || II.target instanceof HTMLElement && II.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === RI && sI || XI(RI)
      }), []), LI = (0, WI.useCallback)((II => {
        "mouse" === II.pointerType && XI(null)
      }), []), CI = (0, WI.useCallback)((II => {
        XI(UI(II.target))
      }), []), iI = (0, WI.useCallback)((() => {
        XI(null)
      }), []);
      return (0, ZI.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [QI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: AI("homePage:profileDaysPlayed")
          }), (0, ZI.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: AI("homePage:profileDaysPlayedHidden")
          })]
        }), !QI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, ZI.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === pI ? AI("homePage:profileDaysPlayedCountOne") : AI("homePage:profileDaysPlayedCount", {
                count: pI.toLocaleString(cI.code)
              })
            }), vI > 0 && (0, ZI.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: AI("homePage:profileDaysPlayedStreak", {
                count: vI.toLocaleString(cI.code)
              })
            }), (0, ZI.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, ZI.jsx)(VI.b, {
                options: KI,
                value: null !== (RI = KI.find((II => II.value === String(zI)))) && void 0 !== RI ? RI : KI[0],
                onChange: II => {
                  XI(null), JI("last12Months" === II.value ? "last12Months" : Number(II.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== EI && (0, ZI.jsx)(VI.b, {
                options: dI,
                value: EI,
                label: AI("homePage:profileVisibility"),
                onChange: II => {
                  II.value !== EI && kI(II.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, ZI.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: nI,
            onPointerLeave: LI,
            onClick: CI,
            children: HI.map((II => {
              let {
                start: RI,
                days: sI
              } = II;
              const WI = function(II) {
                for (const RI of II)
                  if (null !== RI && 1 === new Date(RI.day * TI.e).getUTCDate()) return RI.day;
                return null
              }(sI);
              return (0, ZI.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, ZI.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === WI ? null : rI.format(WI * TI.e)
                }), sI.map(((II, RI) => (0, ZI.jsx)("div", {
                  className: jI()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === II || void 0 === II ? void 0 : II.played,
                    PlayerProfilePlayGraphOutside: null === II,
                    PlayerProfilePlayGraphShown: null !== II && II.day === (null === qI || void 0 === qI ? void 0 : qI.day)
                  }),
                  "data-day": null === II ? void 0 : II.day
                }, RI)))]
              }, RI)
            }))
          }), null !== qI && (0, ZI.jsx)(DI.k, {
            reference: qI.element,
            placement: "top",
            className: "",
            onPressOutside: iI,
            children: fI(cI.code, qI.day)
          })]
        })]
      })
    }));
    var uI = sI(5894),
      NI = sI(30),
      aI = sI(2452),
      oI = sI(4404),
      PI = sI(2484),
      yI = sI(5567),
      hI = sI(117),
      IR = sI(6045);
    const RR = [KI],
      sR = (0, kI.d)() ? (0, WI.lazy)((() => Promise.all([sI.e(277), sI.e(337), sI.e(276), sI.e(279), sI.e(338), sI.e(187)]).then((() => sI(54247))))) : null;

    function WR(II) {
      var RI;
      let {
        profile: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, wI.H)();
      let eI = WI("homePage:profileUnknown");
      if (sI.lastOnline) {
        const II = (0, wI.q)(QI.code, "homePage:profileTimeAgo");
        eI = WI("homePage:profileTimeAgo", {
          time: (0, TI.kb)(II, sI.lastOnline, Date.now())
        })
      }
      let gI = WI("homePage:profileUnknown");
      sI.accountCreatedAt && (gI = new Date(sI.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const MI = null !== (RI = sI.matchesPlayed) && void 0 !== RI ? RI : 0;
      return (0, ZI.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, ZI.jsx)(LI, {
          icon: "hourglass",
          label: WI("homePage:profileTimePlayed"),
          value: (0, oI.c)(sI.totalPlayMinutes)
        }), (0, ZI.jsx)(LI, {
          icon: "wifi",
          label: WI("homePage:profileLastOnline"),
          value: eI
        }), (0, ZI.jsx)(LI, {
          icon: "calendar",
          label: WI("homePage:profileJoined"),
          value: gI
        }), MI > 0 && (0, ZI.jsx)(LI, {
          icon: "swords",
          label: WI("homePage:profileMatchesPlayed"),
          value: MI.toLocaleString()
        })]
      })
    }

    function QR() {
      var II;
      const {
        t: RI
      } = (0, wI.H)(), sI = (0, HI.useNavigatePreserveSearch)(), kI = (0, zI.g)(), {
        playerName: KI,
        playerUrlName: dI
      } = (0, QI.E)(), LI = (0, QI.w)(), FI = (0, eI.g)(LI.pathname), iI = FI && ("urlId" in FI ? `urlId:${FI.urlId}` : `name:${FI.lowerCaseName}`), mI = (0, WI.useRef)(iI);
      mI.current = iI;
      const {
        userContext: VI,
        isUserContextUpdating: DI
      } = (0, qI.b)(), BI = (0, WI.useRef)(null), tI = (0, WI.useRef)(null), fI = (0, WI.useRef)(null), YI = (0, WI.useRef)(!1), UI = (0, WI.useRef)(null), oI = (0, WI.useRef)((0, TI.tc)(RR)), [QR, TR] = (0, WI.useState)((() => {
        const II = FI && vI.d.peek(VI, FI);
        return II ? {
          status: "loaded",
          profile: II,
          playerKey: iI
        } : {
          status: "loading"
        }
      })), [eR, gR] = (0, WI.useState)(0);
      (0, WI.useEffect)(pI.f, []), (0, WI.useEffect)((() => {
        aI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), NI.b.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [LI.key]);
      const MR = () => {
        const II = (0, HI.getPreviousLocation)();
        null === II || II.startsWith("/play") ? (0, HI.navigateToHomePage)() : sI(-1)
      };
      (0, IR.b)(MR), (0, WI.useEffect)((() => {
        var II;
        if (DI) return;
        if (!FI) return void TR({
          status: "notFound",
          playerKey: iI
        });
        const RI = "urlId" in FI && (null === (II = tI.current) || void 0 === II ? void 0 : II.urlId) === FI.urlId && fI.current === VI;
        if (RI && YI.current) return;
        const sI = RI ? null : vI.d.peek(VI, FI);
        let WI = !1;
        const QI = II => "loaded" === II.status && (II.playerKey === iI || "urlId" in FI && II.profile.urlId === FI.urlId);
        return sI ? (fI.current = VI, YI.current = !1, TR({
          status: "loaded",
          profile: sI,
          playerKey: iI
        }), vI.d.invalidate(FI)) : TR((II => QI(II) ? II : {
          status: "loading"
        })), async function(II, RI) {
          if ("lowerCaseName" in RI && RI.lowerCaseName.length > MI.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await lI.c.getPlayerProfile(II, RI, cI)
            }
          } catch (sI) {
            return (0, AI.d)(sI) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", sI), {
              status: "failed"
            })
          }
        }(VI, FI).then((II => {
          WI || ("loaded" === II.status && (fI.current = VI, YI.current = !0), TR((RI => "failed" === II.status && QI(RI) ? RI : {
            ...II,
            playerKey: iI
          })))
        })), () => {
          WI = !0
        }
      }), [DI, iI, VI, eR]);
      const OR = "loading" === QR.status || QR.playerKey === iI || "loaded" === QR.status && !!FI && "urlId" in FI && QR.profile.urlId === FI.urlId ? QR : {
          status: "loading"
        },
        lR = "loaded" === OR.status ? OR.profile : null,
        AR = "loading" === OR.status ? null : function(II) {
          if ("loaded" === II.status) {
            const {
              profile: RI
            } = II;
            return (0, OI.T)({
              urlId: RI.urlId,
              name: RI.player.name,
              ranks: RI.player.ranks,
              socialLinks: RI.socialLinks
            })
          }
          return "notFound" === II.status ? (0, OI.cb)() : null
        }(OR),
        cR = null !== lR && void 0 !== lR && lR.urlId ? (0, eI.j)({
          urlId: lR.urlId,
          name: lR.player.name
        }) : null;
      (0, JI.d)(cR);
      const zR = null !== lR && void 0 !== lR && lR.player.cosmetics.profileEffect ? rI.d[lR.player.cosmetics.profileEffect] : void 0,
        JR = null !== lR && !DI && VI.getPlayerName().toLowerCase() === lR.player.name.toLowerCase(),
        qR = (0, PI.d)(null === lR || void 0 === lR ? void 0 : lR.player.name),
        XR = JR && VI.playerHasRank("youtuber");
      tI.current = lR;
      const wR = (0, WI.useCallback)((() => {
          if (!FI) return Promise.resolve(!1);
          vI.d.invalidate(FI);
          const II = vI.d.get(VI, FI).then((RI => {
            const sI = UI.current;
            return sI && sI !== II ? sI : mI.current === iI && (YI.current = !0, TR({
              status: "loaded",
              profile: RI,
              playerKey: iI
            }), !0)
          })).catch((RI => {
            console.error("Failed to refresh user profile", RI);
            const sI = UI.current;
            return !(!sI || sI === II) && sI
          }));
          return UI.current = II, II
        }), [iI, VI]),
        ER = (0, WI.useCallback)((() => {
          var II;
          const RI = tI.current;
          return !(!RI || null === (II = BI.current) || void 0 === II || !II.isReady()) && (BI.current.setAllCosmetics(RI.player.cosmetics), !0)
        }), []);
      return (0, WI.useEffect)((() => {
        if (!lR) return;
        let II, RI = !1;
        const sI = () => {
          RI || ER() || (II = setTimeout(sI, 100))
        };
        return sI(), () => {
          RI = !0, clearTimeout(II)
        }
      }), [lR, ER]), (0, ZI.jsxs)("div", {
        className: jI()("PlayerProfile", {
          PlayerProfilePortrait: kI
        }),
        children: [AR && (0, ZI.jsx)(gI.b, {
          meta: AR
        }), (0, ZI.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [zR && (0, ZI.jsx)(zR, {}), !zR && (0, ZI.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${oI.current})`
            }
          })]
        }), (0, ZI.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, ZI.jsx)(SI.c, {
            onClick: MR,
            children: RI("general:back")
          }), lR && !DI && !JR && hI.featureFlags.useSocialFeatures && (0, ZI.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, ZI.jsx)(yI.b, {
              playerName: lR.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === OR.status && (0, ZI.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ZI.jsx)(xI.b, {})
        }), ("notFound" === OR.status || "failed" === OR.status) && (0, ZI.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, ZI.jsx)(nI.b, {
            name: "face-dizzy"
          }), (0, ZI.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === OR.status ? RI("socialBar:playerNotFound", {
              playerName: null !== dI && void 0 !== dI ? dI : KI
            }) : RI("playerProfile:loadFailed")
          }), "failed" === OR.status && (0, ZI.jsx)(SI.g, {
            onClick: () => {
              gR((II => II + 1))
            },
            children: RI("general:tryAgain")
          })]
        }), lR && (0, ZI.jsxs)("div", {
          className: jI()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== sR
          }),
          children: [(0, ZI.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, ZI.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, ZI.jsx)(XI.c, {
                text: (0, EI.w)(lR.player.ranks, lR.player.name, lR.player.nameColour),
                friendBadgeFor: qR ? lR.player.name : void 0
              })
            }), (0, ZI.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, ZI.jsx)(WI.Suspense, {
                fallback: (0, ZI.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, ZI.jsx)(xI.b, {})
                }),
                children: (0, ZI.jsx)(pI.c, {
                  ref: BI,
                  onReady: () => {
                    ER()
                  }
                })
              })
            })]
          }), (0, ZI.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, ZI.jsx)(WR, {
              profile: lR
            }), void 0 !== lR.playDays && (0, ZI.jsx)(GI, {
              playDays: lR.playDays,
              hidden: !0 === lR.playDaysHidden,
              extraPlayedDay: JR && void 0 !== lR.playDaysVisibility ? (0, uI.e)(lR.player.name) : null,
              savedVisibility: null !== (II = lR.playDaysVisibility) && void 0 !== II ? II : null,
              userContext: VI,
              onVisibilitySaved: wR
            }, lR.player.name), sR && (0, ZI.jsx)(WI.Suspense, {
              fallback: null,
              children: (0, ZI.jsx)(sR, {
                player: lR.player,
                isOwnProfile: JR
              })
            }), (lR.socialLinks.length > 0 || XR) && (0, ZI.jsx)(CI.e, {
              socialLinks: lR.socialLinks,
              editable: XR,
              userContext: VI,
              onLinksUpdated: wR
            }), (0, ZI.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, ZI.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: RI("homePage:profileReleasedGames")
              }), 0 === lR.releasedGames.length && (0, ZI.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: RI("homePage:profileNoReleasedGames")
              }), lR.releasedGames.length > 0 && (0, ZI.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: lR.releasedGames.map((II => (0, ZI.jsx)(bI.i, {
                  source: {
                    type: "preview",
                    preview: II
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, II.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  36465: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6142),
      eI = sI(1468),
      gI = sI(1747),
      MI = sI(1829),
      OI = sI(1895),
      lI = sI(1703),
      AI = sI(3990),
      cI = sI(1575);
    const zI = {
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

    function JI(II) {
      let {
        platform: RI
      } = II;
      const sI = "youtube" === RI;
      return (0, cI.jsxs)("span", {
        className: QI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: sI
        }),
        children: [sI && (0, cI.jsx)(AI.d, {
          variant: "white"
        }), !sI && (0, cI.jsx)(gI.b, {
          name: zI[RI].icon,
          kit: "brands"
        })]
      })
    }

    function qI(II) {
      let {
        platform: RI,
        link: sI,
        editable: WI,
        userContext: QI,
        onLinksUpdated: AI
      } = II;
      const {
        t: qI
      } = (0, eI.H)(), XI = zI[RI];
      if (!sI && !WI) return null;

      function wI() {
        var II;
        if (!QI || !AI) return;
        lI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XI.name
            }
          },
          prefixText: TI.w[RI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === sI || void 0 === sI ? void 0 : sI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: sI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await OI.c.setSocialLink(QI, RI, II.value) : await OI.c.clearSocialLink(QI, RI), AI()
          } catch (sI) {
            console.error("Failed to update social link", sI), lI.NotificationProvider.showAlertPopup({
              title: sI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (sI) {
        const II = `@${sI.handle}`;
        return (0, cI.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: XI.color
          },
          href: sI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, cI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, cI.jsx)(JI, {
              platform: RI
            }), (0, cI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, cI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), WI && (0, cI.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, MI._)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), wI()
            },
            children: (0, cI.jsx)(gI.b, {
              name: "pen-to-square"
            })
          }), !WI && (0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, cI.jsx)(gI.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, cI.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: XI.color
        },
        ...(0, MI._)(),
        onClick: () => {
          wI()
        },
        children: [(0, cI.jsx)(JI, {
          platform: RI
        }), (0, cI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XI.name
          }), (0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: qI("homePage:profileSocialLinkAdd")
          })]
        }), (0, cI.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, cI.jsx)(gI.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XI(II) {
      let {
        socialLinks: RI,
        editable: sI = !1,
        userContext: WI,
        onLinksUpdated: QI
      } = II;
      if (!sI && 0 === RI.length) return null;
      const eI = new Map(RI.map((II => [II.platform, II]))),
        gI = sI ? TI.u : RI.map((II => II.platform));
      return (0, cI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, cI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gI.map((II => (0, cI.jsx)(qI, {
            platform: II,
            link: eI.get(II),
            editable: sI,
            userContext: WI,
            onLinksUpdated: QI
          }, II)))
        })
      })
    }
  },
  16042: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);