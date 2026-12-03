export const id = 228;
export const ids = [228];
export const modules = {
  39613: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => au
    });
    var tU = FU(55),
      aU = FU(1872),
      gU = FU(384),
      pU = FU(1482),
      nU = FU(1972),
      NU = FU(1518),
      dU = FU(1889),
      AU = FU(1849),
      oU = FU(4301);
    const WU = {
      retries: 2,
      minTimeout: 2e3
    };
    var KU = FU(1338),
      xU = FU(1968),
      LU = FU(1342),
      eU = FU(2363),
      bU = FU(1424),
      qU = FU(1471),
      CU = FU(4036),
      vU = FU(5537),
      iU = FU(1811),
      sU = FU(1796),
      GU = FU(1862),
      PU = FU(4220),
      hU = FU(4235),
      EU = FU(16181),
      yU = FU(3595),
      cU = FU(1331),
      zU = FU.n(cU),
      JU = FU(1712),
      SU = FU(1548);

    function ZU(UU) {
      let {
        icon: uU,
        label: FU,
        value: tU
      } = UU;
      return (0, SU.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, SU.jsx)(JU.c, {
          name: uU,
          className: "PlayerProfileStatIcon"
        }), (0, SU.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, SU.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: FU
          }), (0, SU.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: tU
          })]
        })]
      })
    }
    var jU = FU(36617),
      QU = FU(5937),
      rU = FU(1498),
      IU = FU(1667);
    var kU = FU(5100),
      BU = FU(1679);

    function MU(UU, uU, FU) {
      const tU = [];
      for (let aU = FU - (0, QU.u)(FU); aU + QU.d > uU; aU -= QU.d) {
        const gU = [];
        for (let tU = aU; tU < aU + QU.d; tU++) gU.push(tU < uU || tU > FU ? null : {
          day: tU,
          played: UU.has(tU)
        });
        tU.push({
          start: aU,
          days: gU
        })
      }
      return tU
    }
    const XU = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function RU(UU, uU) {
      var FU;
      const tU = new Date(uU * gU.g);
      if (UU !== rU.d.ENGLISH) return new Intl.DateTimeFormat(UU, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(tU);
      const aU = tU.getUTCDate(),
        pU = null !== (FU = XU[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(aU)]) && void 0 !== FU ? FU : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(tU)} ${aU}${pU}`
    }
    const fU = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function lU(UU) {
      return UU instanceof HTMLElement && void 0 !== UU.dataset.day ? {
        element: UU,
        day: Number(UU.dataset.day)
      } : null
    }
    const OU = (0, tU.memo)((function(UU) {
      var uU;
      let {
        playDays: FU,
        hidden: aU,
        extraPlayedDay: pU,
        savedVisibility: nU,
        userContext: NU,
        onVisibilitySaved: dU
      } = UU;
      const {
        t: oU,
        selectedLanguage: WU
      } = (0, bU.C)(), [KU, xU] = (0, tU.useState)("last12Months"), [LU, eU] = (0, tU.useState)(null), {
        visibility: qU,
        setVisibility: CU
      } = function(UU, uU, FU) {
        const [aU, gU] = (0, tU.useState)(null), pU = (0, tU.useRef)(0), nU = (0, tU.useRef)(null), NU = (0, tU.useRef)(Promise.resolve()), dU = (0, tU.useRef)(!0);
        return (0, tU.useEffect)((() => (dU.current = !0, () => {
          dU.current = !1
        })), []), {
          visibility: null === uU ? null : null !== aU && void 0 !== aU ? aU : uU,
          setVisibility: (0, tU.useCallback)((uU => {
            const tU = ++pU.current;
            gU(uU), NU.current = NU.current.then((() => AU.e.setPlayDaysVisibility(UU, uU))).then((() => {
              nU.current = uU, tU === pU.current && FU()
            }), (UU => {
              var uU;
              (console.error("Failed to set play days visibility", UU), tU === pU.current) && (dU.current && (gU(nU.current), IU.NotificationProvider.showAlertPopup({
                title: null !== (uU = null === UU || void 0 === UU ? void 0 : UU.errorMessageForUser) && void 0 !== uU ? uU : "general:error",
                confirmText: "general:ok"
              })), FU().then((UU => {
                UU && dU.current && tU === pU.current && gU(null)
              })))
            }))
          }), [UU, FU])
        }
      }(NU, nU, dU), {
        played: vU,
        lastDay: iU
      } = (0, tU.useMemo)((() => {
        const UU = new Set((0, QU.q)(FU));
        return null !== pU && UU.add(pU), {
          played: UU,
          lastDay: Math.max((0, QU.o)(), ...UU)
        }
      }), [FU, pU]), sU = (0, QU.w)(iU), {
        weeks: GU,
        daysPlayed: PU,
        streak: hU
      } = (0, tU.useMemo)((() => {
        const {
          first: UU,
          last: uU
        } = (0, QU.l)(KU, iU);
        let FU = 0;
        for (const tU of vU) tU >= UU && tU <= uU && FU++;
        return {
          weeks: MU(vU, UU, uU),
          daysPlayed: FU,
          streak: (0, QU.i)(vU, iU)
        }
      }), [vU, iU, KU]), EU = (0, tU.useMemo)((() => {
        const UU = [{
          value: "last12Months",
          label: oU("homePage:profileDaysPlayedLast12Months")
        }];
        for (let uU = sU; uU >= QU.h; uU--) UU.push({
          value: String(uU),
          label: String(uU)
        });
        return UU
      }), [sU, oU]), yU = (0, tU.useMemo)((() => new Intl.DateTimeFormat(WU.code, {
        month: "short",
        timeZone: "UTC"
      })), [WU.code]), cU = (0, tU.useMemo)((() => QU.z.map((UU => ({
        value: UU,
        label: oU(fU[UU])
      })))), [oU]), JU = (0, tU.useCallback)((UU => {
        if ("mouse" !== UU.pointerType) return;
        const uU = lU(UU.target),
          FU = UU.target === UU.currentTarget || UU.target instanceof HTMLElement && UU.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === uU && FU || eU(uU)
      }), []), ZU = (0, tU.useCallback)((UU => {
        "mouse" === UU.pointerType && eU(null)
      }), []), jU = (0, tU.useCallback)((UU => {
        eU(lU(UU.target))
      }), []), rU = (0, tU.useCallback)((() => {
        eU(null)
      }), []);
      return (0, SU.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [aU && (0, SU.jsxs)(SU.Fragment, {
          children: [(0, SU.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: oU("homePage:profileDaysPlayed")
          }), (0, SU.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: oU("homePage:profileDaysPlayedHidden")
          })]
        }), !aU && (0, SU.jsxs)(SU.Fragment, {
          children: [(0, SU.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, SU.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === PU ? oU("homePage:profileDaysPlayedCountOne") : oU("homePage:profileDaysPlayedCount", {
                count: PU.toLocaleString(WU.code)
              })
            }), hU > 0 && (0, SU.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: oU("homePage:profileDaysPlayedStreak", {
                count: hU.toLocaleString(WU.code)
              })
            }), (0, SU.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, SU.jsx)(kU.c, {
                options: EU,
                value: null !== (uU = EU.find((UU => UU.value === String(KU)))) && void 0 !== uU ? uU : EU[0],
                onChange: UU => {
                  eU(null), xU("last12Months" === UU.value ? "last12Months" : Number(UU.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== qU && (0, SU.jsx)(kU.c, {
                options: cU,
                value: qU,
                label: oU("homePage:profileVisibility"),
                onChange: UU => {
                  UU.value !== qU && CU(UU.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, SU.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: JU,
            onPointerLeave: ZU,
            onClick: jU,
            children: GU.map((UU => {
              let {
                start: uU,
                days: FU
              } = UU;
              const tU = function(UU) {
                for (const uU of UU)
                  if (null !== uU && 1 === new Date(uU.day * gU.g).getUTCDate()) return uU.day;
                return null
              }(FU);
              return (0, SU.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, SU.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === tU ? null : yU.format(tU * gU.g)
                }), FU.map(((UU, uU) => (0, SU.jsx)("div", {
                  className: zU()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === UU || void 0 === UU ? void 0 : UU.played,
                    PlayerProfilePlayGraphOutside: null === UU,
                    PlayerProfilePlayGraphShown: null !== UU && UU.day === (null === LU || void 0 === LU ? void 0 : LU.day)
                  }),
                  "data-day": null === UU ? void 0 : UU.day
                }, uU)))]
              }, uU)
            }))
          }), null !== LU && (0, SU.jsx)(BU.g, {
            reference: LU.element,
            placement: "top",
            className: "",
            onPressOutside: rU,
            children: RU(WU.code, LU.day)
          })]
        })]
      })
    }));
    var TU = FU(5931),
      HU = FU(22),
      mU = FU(2400),
      wU = FU(4468),
      YU = FU(2450),
      VU = FU(5627),
      DU = FU(101),
      Uu = FU(6064);
    const uu = [EU],
      Fu = (0, CU.d)() ? (0, tU.lazy)((() => Promise.all([FU.e(277), FU.e(337), FU.e(276), FU.e(279), FU.e(338), FU.e(187)]).then((() => FU(54477))))) : null;

    function tu(UU) {
      var uU;
      let {
        profile: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, bU.C)();
      let pU = tU("homePage:profileUnknown");
      if (FU.lastOnline) {
        const UU = (0, bU.o)(aU.code, "homePage:profileTimeAgo");
        pU = tU("homePage:profileTimeAgo", {
          time: (0, gU.cb)(UU, FU.lastOnline, Date.now())
        })
      }
      let nU = tU("homePage:profileUnknown");
      FU.accountCreatedAt && (nU = new Date(FU.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const NU = null !== (uU = FU.matchesPlayed) && void 0 !== uU ? uU : 0;
      return (0, SU.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, SU.jsx)(ZU, {
          icon: "hourglass",
          label: tU("homePage:profileTimePlayed"),
          value: (0, wU.b)(FU.totalPlayMinutes)
        }), (0, SU.jsx)(ZU, {
          icon: "wifi",
          label: tU("homePage:profileLastOnline"),
          value: pU
        }), (0, SU.jsx)(ZU, {
          icon: "calendar",
          label: tU("homePage:profileJoined"),
          value: nU
        }), NU > 0 && (0, SU.jsx)(ZU, {
          icon: "swords",
          label: tU("homePage:profileMatchesPlayed"),
          value: NU.toLocaleString()
        })]
      })
    }

    function au() {
      var UU;
      const {
        t: uU
      } = (0, bU.C)(), FU = (0, GU.useNavigatePreserveSearch)(), CU = (0, KU.g)(), {
        playerName: EU,
        playerUrlName: cU
      } = (0, aU.D)(), ZU = (0, aU.u)(), QU = (0, pU.h)(ZU.pathname), rU = QU && ("urlId" in QU ? `urlId:${QU.urlId}` : `name:${QU.lowerCaseName}`), IU = (0, tU.useRef)(rU);
      IU.current = rU;
      const {
        userContext: kU,
        isUserContextUpdating: BU
      } = (0, LU.b)(), MU = (0, tU.useRef)(null), XU = (0, tU.useRef)(null), RU = (0, tU.useRef)(null), fU = (0, tU.useRef)(!1), lU = (0, tU.useRef)(null), wU = (0, tU.useRef)((0, gU.nc)(uu)), [au, gu] = (0, tU.useState)((() => {
        const UU = QU && hU.c.peek(kU, QU);
        return UU ? {
          status: "loaded",
          profile: UU,
          playerKey: rU
        } : {
          status: "loading"
        }
      })), [pu, nu] = (0, tU.useState)(0);
      (0, tU.useEffect)(PU.e, []), (0, tU.useEffect)((() => {
        mU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), HU.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [ZU.key]);
      const Nu = () => {
        const UU = (0, GU.getPreviousLocation)();
        null === UU || UU.startsWith("/play") ? (0, GU.navigateToHomePage)() : FU(-1)
      };
      (0, Uu.e)(Nu), (0, tU.useEffect)((() => {
        var UU;
        if (BU) return;
        if (!QU) return void gu({
          status: "notFound",
          playerKey: rU
        });
        const uU = "urlId" in QU && (null === (UU = XU.current) || void 0 === UU ? void 0 : UU.urlId) === QU.urlId && RU.current === kU;
        if (uU && fU.current) return;
        const FU = uU ? null : hU.c.peek(kU, QU);
        let tU = !1;
        const aU = UU => "loaded" === UU.status && (UU.playerKey === rU || "urlId" in QU && UU.profile.urlId === QU.urlId);
        return FU ? (RU.current = kU, fU.current = !1, gu({
          status: "loaded",
          profile: FU,
          playerKey: rU
        }), hU.c.invalidate(QU)) : gu((UU => aU(UU) ? UU : {
          status: "loading"
        })), async function(UU, uU) {
          if ("lowerCaseName" in uU && uU.lowerCaseName.length > NU.g) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await AU.e.getPlayerProfile(UU, uU, WU)
            }
          } catch (FU) {
            return (0, oU.c)(FU) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", FU), {
              status: "failed"
            })
          }
        }(kU, QU).then((UU => {
          tU || ("loaded" === UU.status && (RU.current = kU, fU.current = !0), gu((uU => "failed" === UU.status && aU(uU) ? uU : {
            ...UU,
            playerKey: rU
          })))
        })), () => {
          tU = !0
        }
      }), [BU, rU, kU, pu]);
      const du = "loading" === au.status || au.playerKey === rU || "loaded" === au.status && !!QU && "urlId" in QU && au.profile.urlId === QU.urlId ? au : {
          status: "loading"
        },
        Au = "loaded" === du.status ? du.profile : null,
        ou = "loading" === du.status ? null : function(UU) {
          if ("loaded" === UU.status) {
            const {
              profile: uU
            } = UU;
            return (0, dU.V)({
              urlId: uU.urlId,
              name: uU.player.name,
              ranks: uU.player.ranks,
              socialLinks: uU.socialLinks
            })
          }
          return "notFound" === UU.status ? (0, dU.bb)() : null
        }(du),
        Wu = null !== Au && void 0 !== Au && Au.urlId ? (0, pU.l)({
          urlId: Au.urlId,
          name: Au.player.name
        }) : null;
      (0, xU.f)(Wu);
      const Ku = null !== Au && void 0 !== Au && Au.player.cosmetics.profileEffect ? yU.d[Au.player.cosmetics.profileEffect] : void 0,
        xu = null !== Au && !BU && kU.getPlayerName().toLowerCase() === Au.player.name.toLowerCase(),
        Lu = (0, YU.b)(null === Au || void 0 === Au ? void 0 : Au.player.name),
        eu = xu && kU.playerHasRank("youtuber");
      XU.current = Au;
      const bu = (0, tU.useCallback)((() => {
          if (!QU) return Promise.resolve(!1);
          hU.c.invalidate(QU);
          const UU = hU.c.get(kU, QU).then((uU => {
            const FU = lU.current;
            return FU && FU !== UU ? FU : IU.current === rU && (fU.current = !0, gu({
              status: "loaded",
              profile: uU,
              playerKey: rU
            }), !0)
          })).catch((uU => {
            console.error("Failed to refresh user profile", uU);
            const FU = lU.current;
            return !(!FU || FU === UU) && FU
          }));
          return lU.current = UU, UU
        }), [rU, kU]),
        qu = (0, tU.useCallback)((() => {
          var UU;
          const uU = XU.current;
          return !(!uU || null === (UU = MU.current) || void 0 === UU || !UU.isReady()) && (MU.current.setAllCosmetics(uU.player.cosmetics), !0)
        }), []);
      return (0, tU.useEffect)((() => {
        if (!Au) return;
        let UU, uU = !1;
        const FU = () => {
          uU || qu() || (UU = setTimeout(FU, 100))
        };
        return FU(), () => {
          uU = !0, clearTimeout(UU)
        }
      }), [Au, qu]), (0, SU.jsxs)("div", {
        className: zU()("PlayerProfile", {
          PlayerProfilePortrait: CU
        }),
        children: [ou && (0, SU.jsx)(nU.c, {
          meta: ou
        }), (0, SU.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Ku && (0, SU.jsx)(Ku, {}), !Ku && (0, SU.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${wU.current})`
            }
          })]
        }), (0, SU.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, SU.jsx)(sU.c, {
            onClick: Nu,
            children: uU("general:back")
          }), Au && !BU && !xu && DU.featureFlags.useSocialFeatures && (0, SU.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, SU.jsx)(VU.e, {
              playerName: Au.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === du.status && (0, SU.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, SU.jsx)(iU.d, {})
        }), ("notFound" === du.status || "failed" === du.status) && (0, SU.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, SU.jsx)(JU.c, {
            name: "face-dizzy"
          }), (0, SU.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === du.status ? uU("socialBar:playerNotFound", {
              playerName: null !== cU && void 0 !== cU ? cU : EU
            }) : uU("playerProfile:loadFailed")
          }), "failed" === du.status && (0, SU.jsx)(sU.f, {
            onClick: () => {
              nu((UU => UU + 1))
            },
            children: uU("general:tryAgain")
          })]
        }), Au && (0, SU.jsxs)("div", {
          className: zU()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Fu
          }),
          children: [(0, SU.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, SU.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, SU.jsx)(eU.c, {
                text: (0, qU.s)(Au.player.ranks, Au.player.name, Au.player.nameColour),
                friendBadgeFor: Lu ? Au.player.name : void 0
              })
            }), (0, SU.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, SU.jsx)(tU.Suspense, {
                fallback: (0, SU.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, SU.jsx)(iU.d, {})
                }),
                children: (0, SU.jsx)(PU.b, {
                  ref: MU,
                  onReady: () => {
                    qu()
                  }
                })
              })
            })]
          }), (0, SU.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, SU.jsx)(tu, {
              profile: Au
            }), void 0 !== Au.playDays && (0, SU.jsx)(OU, {
              playDays: Au.playDays,
              hidden: !0 === Au.playDaysHidden,
              extraPlayedDay: xu && void 0 !== Au.playDaysVisibility ? (0, TU.c)(Au.player.name) : null,
              savedVisibility: null !== (UU = Au.playDaysVisibility) && void 0 !== UU ? UU : null,
              userContext: kU,
              onVisibilitySaved: bu
            }, Au.player.name), Fu && (0, SU.jsx)(tU.Suspense, {
              fallback: null,
              children: (0, SU.jsx)(Fu, {
                player: Au.player,
                isOwnProfile: xu
              })
            }), (Au.socialLinks.length > 0 || eu) && (0, SU.jsx)(jU.b, {
              socialLinks: Au.socialLinks,
              editable: eu,
              userContext: kU,
              onLinksUpdated: bu
            }), (0, SU.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, SU.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: uU("homePage:profileReleasedGames")
              }), 0 === Au.releasedGames.length && (0, SU.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: uU("homePage:profileNoReleasedGames")
              }), Au.releasedGames.length > 0 && (0, SU.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Au.releasedGames.map((UU => (0, SU.jsx)(vU.f, {
                  source: {
                    type: "preview",
                    preview: UU
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, UU.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  36617: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6145),
      pU = FU(1424),
      nU = FU(1712),
      NU = FU(1796),
      dU = FU(1849),
      AU = FU(1667),
      oU = FU(4023),
      WU = FU(1548);
    const KU = {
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

    function xU(UU) {
      let {
        platform: uU
      } = UU;
      const FU = "youtube" === uU;
      return (0, WU.jsxs)("span", {
        className: aU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FU
        }),
        children: [FU && (0, WU.jsx)(oU.c, {
          variant: "white"
        }), !FU && (0, WU.jsx)(nU.c, {
          name: KU[uU].icon,
          kit: "brands"
        })]
      })
    }

    function LU(UU) {
      let {
        platform: uU,
        link: FU,
        editable: tU,
        userContext: aU,
        onLinksUpdated: oU
      } = UU;
      const {
        t: LU
      } = (0, pU.C)(), eU = KU[uU];
      if (!FU && !tU) return null;

      function bU() {
        var UU;
        if (!aU || !oU) return;
        AU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: eU.name
            }
          },
          prefixText: gU.t[uU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === FU || void 0 === FU ? void 0 : FU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await dU.e.setSocialLink(aU, uU, UU.value) : await dU.e.clearSocialLink(aU, uU), oU()
          } catch (FU) {
            console.error("Failed to update social link", FU), AU.NotificationProvider.showAlertPopup({
              title: FU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FU) {
        const UU = `@${FU.handle}`;
        return (0, WU.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: eU.color
          },
          href: FU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, WU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, WU.jsx)(xU, {
              platform: uU
            }), (0, WU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, WU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), tU && (0, WU.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, NU.ib)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), bU()
            },
            children: (0, WU.jsx)(nU.c, {
              name: "pen-to-square"
            })
          }), !tU && (0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, WU.jsx)(nU.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, WU.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: eU.color
        },
        ...(0, NU.ib)(),
        onClick: () => {
          bU()
        },
        children: [(0, WU.jsx)(xU, {
          platform: uU
        }), (0, WU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: eU.name
          }), (0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: LU("homePage:profileSocialLinkAdd")
          })]
        }), (0, WU.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, WU.jsx)(nU.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function eU(UU) {
      let {
        socialLinks: uU,
        editable: FU = !1,
        userContext: tU,
        onLinksUpdated: aU
      } = UU;
      if (!FU && 0 === uU.length) return null;
      const pU = new Map(uU.map((UU => [UU.platform, UU]))),
        nU = FU ? gU.q : uU.map((UU => UU.platform));
      return (0, WU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, WU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: nU.map((UU => (0, WU.jsx)(LU, {
            platform: UU,
            link: pU.get(UU),
            editable: FU,
            userContext: tU,
            onLinksUpdated: aU
          }, UU)))
        })
      })
    }
  },
  16181: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);