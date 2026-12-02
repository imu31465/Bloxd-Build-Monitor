export const id = 226;
export const ids = [226];
export const modules = {
  39191: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Ro
    });
    var qU = yU(68),
      RU = yU(1877),
      DU = yU(411),
      VU = yU(1486),
      kU = yU(1968),
      MU = yU(1521),
      ZU = yU(1891),
      nU = yU(1860),
      TU = yU(4176);
    const hU = {
      retries: 2,
      minTimeout: 2e3
    };
    var PU = yU(1361),
      pU = yU(1966),
      mU = yU(1369),
      CU = yU(2306),
      wU = yU(1440),
      KU = yU(1477),
      FU = yU(3924),
      eU = yU(5395),
      lU = yU(1812),
      sU = yU(1799),
      rU = yU(1870),
      aU = yU(4104),
      OU = yU(4123),
      JU = yU(15895),
      GU = yU(3528),
      YU = yU(1350),
      QU = yU.n(YU),
      AU = yU(1721),
      HU = yU(1548);

    function bU(UU) {
      let {
        icon: oU,
        label: yU,
        value: qU
      } = UU;
      return (0, HU.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, HU.jsx)(AU.c, {
          name: oU,
          className: "PlayerProfileStatIcon"
        }), (0, HU.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, HU.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: yU
          }), (0, HU.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: qU
          })]
        })]
      })
    }
    var xU = yU(36318),
      NU = yU(5782),
      zU = yU(1510),
      vU = yU(1687);
    var tU = yU(4961),
      gU = yU(1695);

    function LU(UU, oU, yU) {
      const qU = [];
      for (let RU = yU - (0, NU.r)(yU); RU + NU.d > oU; RU -= NU.d) {
        const DU = [];
        for (let qU = RU; qU < RU + NU.d; qU++) DU.push(qU < oU || qU > yU ? null : {
          day: qU,
          played: UU.has(qU)
        });
        qU.push({
          start: RU,
          days: DU
        })
      }
      return qU
    }
    const IU = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function BU(UU, oU) {
      var yU;
      const qU = new Date(oU * DU.l);
      if (UU !== zU.d.ENGLISH) return new Intl.DateTimeFormat(UU, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(qU);
      const RU = qU.getUTCDate(),
        VU = null !== (yU = IU[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(RU)]) && void 0 !== yU ? yU : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(qU)} ${RU}${VU}`
    }
    const jU = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function SU(UU) {
      return UU instanceof HTMLElement && void 0 !== UU.dataset.day ? {
        element: UU,
        day: Number(UU.dataset.day)
      } : null
    }
    const dU = (0, qU.memo)((function(UU) {
      var oU;
      let {
        playDays: yU,
        hidden: RU,
        extraPlayedDay: VU,
        savedVisibility: kU,
        userContext: MU,
        onVisibilitySaved: ZU
      } = UU;
      const {
        t: TU,
        selectedLanguage: hU
      } = (0, wU.J)(), [PU, pU] = (0, qU.useState)("last12Months"), [mU, CU] = (0, qU.useState)(null), {
        visibility: KU,
        setVisibility: FU
      } = function(UU, oU, yU) {
        const [RU, DU] = (0, qU.useState)(null), VU = (0, qU.useRef)(0), kU = (0, qU.useRef)(null), MU = (0, qU.useRef)(Promise.resolve()), ZU = (0, qU.useRef)(!0);
        return (0, qU.useEffect)((() => (ZU.current = !0, () => {
          ZU.current = !1
        })), []), {
          visibility: null === oU ? null : null !== RU && void 0 !== RU ? RU : oU,
          setVisibility: (0, qU.useCallback)((oU => {
            const qU = ++VU.current;
            DU(oU), MU.current = MU.current.then((() => nU.b.setPlayDaysVisibility(UU, oU))).then((() => {
              kU.current = oU, qU === VU.current && yU()
            }), (UU => {
              var oU;
              (console.error("Failed to set play days visibility", UU), qU === VU.current) && (ZU.current && (DU(kU.current), vU.NotificationProvider.showAlertPopup({
                title: null !== (oU = null === UU || void 0 === UU ? void 0 : UU.errorMessageForUser) && void 0 !== oU ? oU : "general:error",
                confirmText: "general:ok"
              })), yU().then((UU => {
                UU && ZU.current && qU === VU.current && DU(null)
              })))
            }))
          }), [UU, yU])
        }
      }(MU, kU, ZU), {
        played: eU,
        lastDay: lU
      } = (0, qU.useMemo)((() => {
        const UU = new Set((0, NU.o)(yU));
        return null !== VU && UU.add(VU), {
          played: UU,
          lastDay: Math.max((0, NU.m)(), ...UU)
        }
      }), [yU, VU]), sU = (0, NU.v)(lU), {
        weeks: rU,
        daysPlayed: aU,
        streak: OU
      } = (0, qU.useMemo)((() => {
        const {
          first: UU,
          last: oU
        } = (0, NU.l)(PU, lU);
        let yU = 0;
        for (const qU of eU) qU >= UU && qU <= oU && yU++;
        return {
          weeks: LU(eU, UU, oU),
          daysPlayed: yU,
          streak: (0, NU.j)(eU, lU)
        }
      }), [eU, lU, PU]), JU = (0, qU.useMemo)((() => {
        const UU = [{
          value: "last12Months",
          label: TU("homePage:profileDaysPlayedLast12Months")
        }];
        for (let oU = sU; oU >= NU.g; oU--) UU.push({
          value: String(oU),
          label: String(oU)
        });
        return UU
      }), [sU, TU]), GU = (0, qU.useMemo)((() => new Intl.DateTimeFormat(hU.code, {
        month: "short",
        timeZone: "UTC"
      })), [hU.code]), YU = (0, qU.useMemo)((() => NU.y.map((UU => ({
        value: UU,
        label: TU(jU[UU])
      })))), [TU]), AU = (0, qU.useCallback)((UU => {
        if ("mouse" !== UU.pointerType) return;
        const oU = SU(UU.target),
          yU = UU.target === UU.currentTarget || UU.target instanceof HTMLElement && UU.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === oU && yU || CU(oU)
      }), []), bU = (0, qU.useCallback)((UU => {
        "mouse" === UU.pointerType && CU(null)
      }), []), xU = (0, qU.useCallback)((UU => {
        CU(SU(UU.target))
      }), []), zU = (0, qU.useCallback)((() => {
        CU(null)
      }), []);
      return (0, HU.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [RU && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: TU("homePage:profileDaysPlayed")
          }), (0, HU.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: TU("homePage:profileDaysPlayedHidden")
          })]
        }), !RU && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, HU.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === aU ? TU("homePage:profileDaysPlayedCountOne") : TU("homePage:profileDaysPlayedCount", {
                count: aU.toLocaleString(hU.code)
              })
            }), OU > 0 && (0, HU.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: TU("homePage:profileDaysPlayedStreak", {
                count: OU.toLocaleString(hU.code)
              })
            }), (0, HU.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, HU.jsx)(tU.c, {
                options: JU,
                value: null !== (oU = JU.find((UU => UU.value === String(PU)))) && void 0 !== oU ? oU : JU[0],
                onChange: UU => {
                  CU(null), pU("last12Months" === UU.value ? "last12Months" : Number(UU.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== KU && (0, HU.jsx)(tU.c, {
                options: YU,
                value: KU,
                label: TU("homePage:profileVisibility"),
                onChange: UU => {
                  UU.value !== KU && FU(UU.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, HU.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: AU,
            onPointerLeave: bU,
            onClick: xU,
            children: rU.map((UU => {
              let {
                start: oU,
                days: yU
              } = UU;
              const qU = function(UU) {
                for (const oU of UU)
                  if (null !== oU && 1 === new Date(oU.day * DU.l).getUTCDate()) return oU.day;
                return null
              }(yU);
              return (0, HU.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, HU.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === qU ? null : GU.format(qU * DU.l)
                }), yU.map(((UU, oU) => (0, HU.jsx)("div", {
                  className: QU()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === UU || void 0 === UU ? void 0 : UU.played,
                    PlayerProfilePlayGraphOutside: null === UU,
                    PlayerProfilePlayGraphShown: null !== UU && UU.day === (null === mU || void 0 === mU ? void 0 : mU.day)
                  }),
                  "data-day": null === UU ? void 0 : UU.day
                }, oU)))]
              }, oU)
            }))
          }), null !== mU && (0, HU.jsx)(gU.l, {
            reference: mU.element,
            placement: "top",
            className: "",
            onPressOutside: zU,
            children: BU(hU.code, mU.day)
          })]
        })]
      })
    }));
    var uU = yU(5775),
      XU = yU(21),
      EU = yU(2335),
      WU = yU(4338),
      cU = yU(2436),
      iU = yU(5481),
      fU = yU(99),
      Uo = yU(5922);
    const oo = [JU],
      yo = (0, FU.b)() ? (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(249)]).then((() => yU(54064))))) : null;

    function qo(UU) {
      var oU;
      let {
        profile: yU
      } = UU;
      const {
        t: qU,
        selectedLanguage: RU
      } = (0, wU.J)();
      let VU = qU("homePage:profileUnknown");
      if (yU.lastOnline) {
        const UU = (0, wU.p)(RU.code, "homePage:profileTimeAgo");
        VU = qU("homePage:profileTimeAgo", {
          time: (0, DU.wb)(UU, yU.lastOnline, Date.now())
        })
      }
      let kU = qU("homePage:profileUnknown");
      yU.accountCreatedAt && (kU = new Date(yU.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const MU = null !== (oU = yU.matchesPlayed) && void 0 !== oU ? oU : 0;
      return (0, HU.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, HU.jsx)(bU, {
          icon: "hourglass",
          label: qU("homePage:profileTimePlayed"),
          value: (0, WU.b)(yU.totalPlayMinutes)
        }), (0, HU.jsx)(bU, {
          icon: "wifi",
          label: qU("homePage:profileLastOnline"),
          value: VU
        }), (0, HU.jsx)(bU, {
          icon: "calendar",
          label: qU("homePage:profileJoined"),
          value: kU
        }), MU > 0 && (0, HU.jsx)(bU, {
          icon: "swords",
          label: qU("homePage:profileMatchesPlayed"),
          value: MU.toLocaleString()
        })]
      })
    }

    function Ro() {
      var UU;
      const {
        t: oU
      } = (0, wU.J)(), yU = (0, rU.useNavigatePreserveSearch)(), FU = (0, PU.e)(), {
        playerName: JU,
        playerUrlName: YU
      } = (0, RU.x)(), bU = (0, RU.s)(), NU = (0, VU.e)(bU.pathname), zU = NU && ("urlId" in NU ? `urlId:${NU.urlId}` : `name:${NU.lowerCaseName}`), vU = (0, qU.useRef)(zU);
      vU.current = zU;
      const {
        userContext: tU,
        isUserContextUpdating: gU
      } = (0, mU.c)(), LU = (0, qU.useRef)(null), IU = (0, qU.useRef)(null), BU = (0, qU.useRef)(null), jU = (0, qU.useRef)(!1), SU = (0, qU.useRef)(null), WU = (0, qU.useRef)((0, DU.Mc)(oo)), [Ro, Do] = (0, qU.useState)((() => {
        const UU = NU && OU.c.peek(tU, NU);
        return UU ? {
          status: "loaded",
          profile: UU,
          playerKey: zU
        } : {
          status: "loading"
        }
      })), [Vo, ko] = (0, qU.useState)(0);
      (0, qU.useEffect)(aU.i, []), (0, qU.useEffect)((() => {
        EU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), XU.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [bU.key]);
      const Mo = () => {
        const UU = (0, rU.getPreviousLocation)();
        null === UU || UU.startsWith("/play") ? (0, rU.navigateToHomePage)() : yU(-1)
      };
      (0, Uo.d)(Mo), (0, qU.useEffect)((() => {
        var UU;
        if (gU) return;
        if (!NU) return void Do({
          status: "notFound",
          playerKey: zU
        });
        const oU = "urlId" in NU && (null === (UU = IU.current) || void 0 === UU ? void 0 : UU.urlId) === NU.urlId && BU.current === tU;
        if (oU && jU.current) return;
        const yU = oU ? null : OU.c.peek(tU, NU);
        let qU = !1;
        const RU = UU => "loaded" === UU.status && (UU.playerKey === zU || "urlId" in NU && UU.profile.urlId === NU.urlId);
        return yU ? (BU.current = tU, jU.current = !1, Do({
          status: "loaded",
          profile: yU,
          playerKey: zU
        }), OU.c.invalidate(NU)) : Do((UU => RU(UU) ? UU : {
          status: "loading"
        })), async function(UU, oU) {
          if ("lowerCaseName" in oU && oU.lowerCaseName.length > MU.k) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await nU.b.getPlayerProfile(UU, oU, hU)
            }
          } catch (yU) {
            return (0, TU.d)(yU) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", yU), {
              status: "failed"
            })
          }
        }(tU, NU).then((UU => {
          qU || ("loaded" === UU.status && (BU.current = tU, jU.current = !0), Do((oU => "failed" === UU.status && RU(oU) ? oU : {
            ...UU,
            playerKey: zU
          })))
        })), () => {
          qU = !0
        }
      }), [gU, zU, tU, Vo]);
      const Zo = "loading" === Ro.status || Ro.playerKey === zU || "loaded" === Ro.status && !!NU && "urlId" in NU && Ro.profile.urlId === NU.urlId ? Ro : {
          status: "loading"
        },
        no = "loaded" === Zo.status ? Zo.profile : null,
        To = "loading" === Zo.status ? null : function(UU) {
          if ("loaded" === UU.status) {
            const {
              profile: oU
            } = UU;
            return (0, ZU.V)({
              urlId: oU.urlId,
              name: oU.player.name,
              ranks: oU.player.ranks,
              socialLinks: oU.socialLinks
            })
          }
          return "notFound" === UU.status ? (0, ZU.db)() : null
        }(Zo),
        ho = null !== no && void 0 !== no && no.urlId ? (0, VU.i)({
          urlId: no.urlId,
          name: no.player.name
        }) : null;
      (0, pU.d)(ho);
      const Po = null !== no && void 0 !== no && no.player.cosmetics.profileEffect ? GU.g[no.player.cosmetics.profileEffect] : void 0,
        po = null !== no && !gU && tU.getPlayerName().toLowerCase() === no.player.name.toLowerCase(),
        mo = (0, cU.e)(null === no || void 0 === no ? void 0 : no.player.name),
        Co = po && tU.playerHasRank("youtuber");
      IU.current = no;
      const wo = (0, qU.useCallback)((() => {
          if (!NU) return Promise.resolve(!1);
          OU.c.invalidate(NU);
          const UU = OU.c.get(tU, NU).then((oU => {
            const yU = SU.current;
            return yU && yU !== UU ? yU : vU.current === zU && (jU.current = !0, Do({
              status: "loaded",
              profile: oU,
              playerKey: zU
            }), !0)
          })).catch((oU => {
            console.error("Failed to refresh user profile", oU);
            const yU = SU.current;
            return !(!yU || yU === UU) && yU
          }));
          return SU.current = UU, UU
        }), [zU, tU]),
        Ko = (0, qU.useCallback)((() => {
          var UU;
          const oU = IU.current;
          return !(!oU || null === (UU = LU.current) || void 0 === UU || !UU.isReady()) && (LU.current.setAllCosmetics(oU.player.cosmetics), !0)
        }), []);
      return (0, qU.useEffect)((() => {
        if (!no) return;
        let UU, oU = !1;
        const yU = () => {
          oU || Ko() || (UU = setTimeout(yU, 100))
        };
        return yU(), () => {
          oU = !0, clearTimeout(UU)
        }
      }), [no, Ko]), (0, HU.jsxs)("div", {
        className: QU()("PlayerProfile", {
          PlayerProfilePortrait: FU
        }),
        children: [To && (0, HU.jsx)(kU.e, {
          meta: To
        }), (0, HU.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Po && (0, HU.jsx)(Po, {}), !Po && (0, HU.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${WU.current})`
            }
          })]
        }), (0, HU.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, HU.jsx)(sU.c, {
            onClick: Mo,
            children: oU("general:back")
          }), no && !gU && !po && fU.featureFlags.useSocialFeatures && (0, HU.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, HU.jsx)(iU.e, {
              playerName: no.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Zo.status && (0, HU.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, HU.jsx)(lU.b, {})
        }), ("notFound" === Zo.status || "failed" === Zo.status) && (0, HU.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, HU.jsx)(AU.c, {
            name: "face-dizzy"
          }), (0, HU.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Zo.status ? oU("socialBar:playerNotFound", {
              playerName: null !== YU && void 0 !== YU ? YU : JU
            }) : oU("playerProfile:loadFailed")
          }), "failed" === Zo.status && (0, HU.jsx)(sU.e, {
            onClick: () => {
              ko((UU => UU + 1))
            },
            children: oU("general:tryAgain")
          })]
        }), no && (0, HU.jsxs)("div", {
          className: QU()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== yo
          }),
          children: [(0, HU.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, HU.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, HU.jsx)(CU.c, {
                text: (0, KU.u)(no.player.ranks, no.player.name, no.player.nameColour),
                friendBadgeFor: mo ? no.player.name : void 0
              })
            }), (0, HU.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, HU.jsx)(qU.Suspense, {
                fallback: (0, HU.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, HU.jsx)(lU.b, {})
                }),
                children: (0, HU.jsx)(aU.e, {
                  ref: LU,
                  onReady: () => {
                    Ko()
                  }
                })
              })
            })]
          }), (0, HU.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, HU.jsx)(qo, {
              profile: no
            }), void 0 !== no.playDays && (0, HU.jsx)(dU, {
              playDays: no.playDays,
              hidden: !0 === no.playDaysHidden,
              extraPlayedDay: po && void 0 !== no.playDaysVisibility ? (0, uU.d)(no.player.name) : null,
              savedVisibility: null !== (UU = no.playDaysVisibility) && void 0 !== UU ? UU : null,
              userContext: tU,
              onVisibilitySaved: wo
            }, no.player.name), yo && (0, HU.jsx)(qU.Suspense, {
              fallback: null,
              children: (0, HU.jsx)(yo, {
                player: no.player,
                isOwnProfile: po
              })
            }), (no.socialLinks.length > 0 || Co) && (0, HU.jsx)(xU.c, {
              socialLinks: no.socialLinks,
              editable: Co,
              userContext: tU,
              onLinksUpdated: wo
            }), (0, HU.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, HU.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: oU("homePage:profileReleasedGames")
              }), 0 === no.releasedGames.length && (0, HU.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: oU("homePage:profileNoReleasedGames")
              }), no.releasedGames.length > 0 && (0, HU.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: no.releasedGames.map((UU => (0, HU.jsx)(eU.d, {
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
  36318: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(6013),
      VU = yU(1440),
      kU = yU(1721),
      MU = yU(1799),
      ZU = yU(1860),
      nU = yU(1687),
      TU = yU(3909),
      hU = yU(1548);
    const PU = {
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

    function pU(UU) {
      let {
        platform: oU
      } = UU;
      const yU = "youtube" === oU;
      return (0, hU.jsxs)("span", {
        className: RU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: yU
        }),
        children: [yU && (0, hU.jsx)(TU.d, {
          variant: "white"
        }), !yU && (0, hU.jsx)(kU.c, {
          name: PU[oU].icon,
          kit: "brands"
        })]
      })
    }

    function mU(UU) {
      let {
        platform: oU,
        link: yU,
        editable: qU,
        userContext: RU,
        onLinksUpdated: TU
      } = UU;
      const {
        t: mU
      } = (0, VU.J)(), CU = PU[oU];
      if (!yU && !qU) return null;

      function wU() {
        var UU;
        if (!RU || !TU) return;
        nU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: CU.name
            }
          },
          prefixText: DU.n[oU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === yU || void 0 === yU ? void 0 : yU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: yU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await ZU.b.setSocialLink(RU, oU, UU.value) : await ZU.b.clearSocialLink(RU, oU), TU()
          } catch (yU) {
            console.error("Failed to update social link", yU), nU.NotificationProvider.showAlertPopup({
              title: yU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (yU) {
        const UU = `@${yU.handle}`;
        return (0, hU.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: CU.color
          },
          href: yU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, hU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, hU.jsx)(pU, {
              platform: oU
            }), (0, hU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, hU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), qU && (0, hU.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, MU._)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), wU()
            },
            children: (0, hU.jsx)(kU.c, {
              name: "pen-to-square"
            })
          }), !qU && (0, hU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, hU.jsx)(kU.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, hU.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: CU.color
        },
        ...(0, MU._)(),
        onClick: () => {
          wU()
        },
        children: [(0, hU.jsx)(pU, {
          platform: oU
        }), (0, hU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, hU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: CU.name
          }), (0, hU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: mU("homePage:profileSocialLinkAdd")
          })]
        }), (0, hU.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, hU.jsx)(kU.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function CU(UU) {
      let {
        socialLinks: oU,
        editable: yU = !1,
        userContext: qU,
        onLinksUpdated: RU
      } = UU;
      if (!yU && 0 === oU.length) return null;
      const VU = new Map(oU.map((UU => [UU.platform, UU]))),
        kU = yU ? DU.j : oU.map((UU => UU.platform));
      return (0, hU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, hU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: kU.map((UU => (0, hU.jsx)(mU, {
            platform: UU,
            link: VU.get(UU),
            editable: yU,
            userContext: qU,
            onLinksUpdated: RU
          }, UU)))
        })
      })
    }
  },
  15895: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);