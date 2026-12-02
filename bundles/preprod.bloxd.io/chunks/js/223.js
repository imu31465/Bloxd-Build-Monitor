export const id = 223;
export const ids = [223];
export const modules = {
  39172: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => tX
    });
    var tV = PV(70),
      pV = PV(1807),
      fV = PV(411),
      IV = PV(1391),
      SV = PV(1925),
      gV = PV(1427),
      jV = PV(1829),
      ZV = PV(1786),
      cV = PV(4129);
    const bV = {
      retries: 2,
      minTimeout: 2e3
    };
    var kV = PV(1267),
      LV = PV(1922),
      TV = PV(1270),
      wV = PV(2271),
      nV = PV(1338),
      eV = PV(1379),
      sV = PV(5320),
      YV = PV(1593),
      UV = PV(1736),
      CV = PV(1799),
      lV = PV(4057),
      EV = PV(4072),
      OV = PV(15941),
      FV = PV(3484),
      KV = PV(1250),
      rV = PV.n(KV),
      WV = PV(1596),
      dV = PV(1452);

    function aV(VV) {
      let {
        icon: XV,
        label: PV,
        value: tV
      } = VV;
      return (0, dV.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, dV.jsx)(WV.e, {
          name: XV,
          className: "PlayerProfileStatIcon"
        }), (0, dV.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, dV.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: PV
          }), (0, dV.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: tV
          })]
        })]
      })
    }
    var iV = PV(36308),
      zV = PV(5714),
      uV = PV(1406),
      vV = PV(1634);
    var DV = PV(4935),
      BV = PV(1646);

    function QV(VV, XV, PV) {
      const tV = [];
      for (let pV = PV - (0, zV.t)(PV); pV + zV.b > XV; pV -= zV.b) {
        const fV = [];
        for (let tV = pV; tV < pV + zV.b; tV++) fV.push(tV < XV || tV > PV ? null : {
          day: tV,
          played: VV.has(tV)
        });
        tV.push({
          start: pV,
          days: fV
        })
      }
      return tV
    }
    const oV = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function hV(VV, XV) {
      var PV;
      const tV = new Date(XV * fV.j);
      if (VV !== uV.d.ENGLISH) return new Intl.DateTimeFormat(VV, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(tV);
      const pV = tV.getUTCDate(),
        IV = null !== (PV = oV[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(pV)]) && void 0 !== PV ? PV : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(tV)} ${pV}${IV}`
    }
    const qV = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function GV(VV) {
      return VV instanceof HTMLElement && void 0 !== VV.dataset.day ? {
        element: VV,
        day: Number(VV.dataset.day)
      } : null
    }
    const JV = (0, tV.memo)((function(VV) {
      var XV;
      let {
        playDays: PV,
        hidden: pV,
        extraPlayedDay: IV,
        savedVisibility: SV,
        userContext: gV,
        onVisibilitySaved: jV
      } = VV;
      const {
        t: cV,
        selectedLanguage: bV
      } = (0, nV.F)(), [kV, LV] = (0, tV.useState)("last12Months"), [TV, wV] = (0, tV.useState)(null), {
        visibility: eV,
        setVisibility: sV
      } = function(VV, XV, PV) {
        const [pV, fV] = (0, tV.useState)(null), IV = (0, tV.useRef)(0), SV = (0, tV.useRef)(null), gV = (0, tV.useRef)(Promise.resolve()), jV = (0, tV.useRef)(!0);
        return (0, tV.useEffect)((() => (jV.current = !0, () => {
          jV.current = !1
        })), []), {
          visibility: null === XV ? null : null !== pV && void 0 !== pV ? pV : XV,
          setVisibility: (0, tV.useCallback)((XV => {
            const tV = ++IV.current;
            fV(XV), gV.current = gV.current.then((() => ZV.e.setPlayDaysVisibility(VV, XV))).then((() => {
              SV.current = XV, tV === IV.current && PV()
            }), (VV => {
              var XV;
              (console.error("Failed to set play days visibility", VV), tV === IV.current) && (jV.current && (fV(SV.current), vV.NotificationProvider.showAlertPopup({
                title: null !== (XV = null === VV || void 0 === VV ? void 0 : VV.errorMessageForUser) && void 0 !== XV ? XV : "general:error",
                confirmText: "general:ok"
              })), PV().then((VV => {
                VV && jV.current && tV === IV.current && fV(null)
              })))
            }))
          }), [VV, PV])
        }
      }(gV, SV, jV), {
        played: YV,
        lastDay: UV
      } = (0, tV.useMemo)((() => {
        const VV = new Set((0, zV.q)(PV));
        return null !== IV && VV.add(IV), {
          played: VV,
          lastDay: Math.max((0, zV.o)(), ...VV)
        }
      }), [PV, IV]), CV = (0, zV.x)(UV), {
        weeks: lV,
        daysPlayed: EV,
        streak: OV
      } = (0, tV.useMemo)((() => {
        const {
          first: VV,
          last: XV
        } = (0, zV.k)(kV, UV);
        let PV = 0;
        for (const tV of YV) tV >= VV && tV <= XV && PV++;
        return {
          weeks: QV(YV, VV, XV),
          daysPlayed: PV,
          streak: (0, zV.h)(YV, UV)
        }
      }), [YV, UV, kV]), FV = (0, tV.useMemo)((() => {
        const VV = [{
          value: "last12Months",
          label: cV("homePage:profileDaysPlayedLast12Months")
        }];
        for (let XV = CV; XV >= zV.d; XV--) VV.push({
          value: String(XV),
          label: String(XV)
        });
        return VV
      }), [CV, cV]), KV = (0, tV.useMemo)((() => new Intl.DateTimeFormat(bV.code, {
        month: "short",
        timeZone: "UTC"
      })), [bV.code]), WV = (0, tV.useMemo)((() => zV.A.map((VV => ({
        value: VV,
        label: cV(qV[VV])
      })))), [cV]), aV = (0, tV.useCallback)((VV => {
        if ("mouse" !== VV.pointerType) return;
        const XV = GV(VV.target),
          PV = VV.target === VV.currentTarget || VV.target instanceof HTMLElement && VV.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === XV && PV || wV(XV)
      }), []), iV = (0, tV.useCallback)((VV => {
        "mouse" === VV.pointerType && wV(null)
      }), []), uV = (0, tV.useCallback)((VV => {
        wV(GV(VV.target))
      }), []), oV = (0, tV.useCallback)((() => {
        wV(null)
      }), []);
      return (0, dV.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [pV && (0, dV.jsxs)(dV.Fragment, {
          children: [(0, dV.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: cV("homePage:profileDaysPlayed")
          }), (0, dV.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: cV("homePage:profileDaysPlayedHidden")
          })]
        }), !pV && (0, dV.jsxs)(dV.Fragment, {
          children: [(0, dV.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, dV.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === EV ? cV("homePage:profileDaysPlayedCountOne") : cV("homePage:profileDaysPlayedCount", {
                count: EV.toLocaleString(bV.code)
              })
            }), OV > 0 && (0, dV.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: cV("homePage:profileDaysPlayedStreak", {
                count: OV.toLocaleString(bV.code)
              })
            }), (0, dV.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, dV.jsx)(DV.c, {
                options: FV,
                value: null !== (XV = FV.find((VV => VV.value === String(kV)))) && void 0 !== XV ? XV : FV[0],
                onChange: VV => {
                  wV(null), LV("last12Months" === VV.value ? "last12Months" : Number(VV.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== eV && (0, dV.jsx)(DV.c, {
                options: WV,
                value: eV,
                label: cV("homePage:profileVisibility"),
                onChange: VV => {
                  VV.value !== eV && sV(VV.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, dV.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: aV,
            onPointerLeave: iV,
            onClick: uV,
            children: lV.map((VV => {
              let {
                start: XV,
                days: PV
              } = VV;
              const tV = function(VV) {
                for (const XV of VV)
                  if (null !== XV && 1 === new Date(XV.day * fV.j).getUTCDate()) return XV.day;
                return null
              }(PV);
              return (0, dV.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, dV.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === tV ? null : KV.format(tV * fV.j)
                }), PV.map(((VV, XV) => (0, dV.jsx)("div", {
                  className: rV()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === VV || void 0 === VV ? void 0 : VV.played,
                    PlayerProfilePlayGraphOutside: null === VV,
                    PlayerProfilePlayGraphShown: null !== VV && VV.day === (null === TV || void 0 === TV ? void 0 : TV.day)
                  }),
                  "data-day": null === VV ? void 0 : VV.day
                }, XV)))]
              }, XV)
            }))
          }), null !== TV && (0, dV.jsx)(BV.j, {
            reference: TV.element,
            placement: "top",
            className: "",
            onPressOutside: oV,
            children: hV(bV.code, TV.day)
          })]
        })]
      })
    }));
    var NV = PV(5711),
      RV = PV(24),
      MV = PV(2298),
      AV = PV(4295),
      yV = PV(2396),
      xV = PV(5424),
      HV = PV(112),
      mV = PV(5874);
    const VX = [OV],
      XX = null;

    function PX(VV) {
      var XV;
      let {
        profile: PV
      } = VV;
      const {
        t: tV,
        selectedLanguage: pV
      } = (0, nV.F)();
      let IV = tV("homePage:profileUnknown");
      if (PV.lastOnline) {
        const VV = (0, nV.u)(pV.code, "homePage:profileTimeAgo");
        IV = tV("homePage:profileTimeAgo", {
          time: (0, fV.kb)(VV, PV.lastOnline, Date.now())
        })
      }
      let SV = tV("homePage:profileUnknown");
      PV.accountCreatedAt && (SV = new Date(PV.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const gV = null !== (XV = PV.matchesPlayed) && void 0 !== XV ? XV : 0;
      return (0, dV.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, dV.jsx)(aV, {
          icon: "hourglass",
          label: tV("homePage:profileTimePlayed"),
          value: (0, AV.d)(PV.totalPlayMinutes)
        }), (0, dV.jsx)(aV, {
          icon: "wifi",
          label: tV("homePage:profileLastOnline"),
          value: IV
        }), (0, dV.jsx)(aV, {
          icon: "calendar",
          label: tV("homePage:profileJoined"),
          value: SV
        }), gV > 0 && (0, dV.jsx)(aV, {
          icon: "swords",
          label: tV("homePage:profileMatchesPlayed"),
          value: gV.toLocaleString()
        })]
      })
    }

    function tX() {
      var VV;
      const {
        t: XV
      } = (0, nV.F)(), PV = (0, CV.useNavigatePreserveSearch)(), OV = (0, kV.k)(), {
        playerName: KV,
        playerUrlName: aV
      } = (0, pV.x)(), zV = (0, pV.s)(), uV = (0, IV.f)(zV.pathname), vV = uV && ("urlId" in uV ? `urlId:${uV.urlId}` : `name:${uV.lowerCaseName}`), DV = (0, tV.useRef)(vV);
      DV.current = vV;
      const {
        userContext: BV,
        isUserContextUpdating: QV
      } = (0, TV.d)(), oV = (0, tV.useRef)(null), hV = (0, tV.useRef)(null), qV = (0, tV.useRef)(null), GV = (0, tV.useRef)(!1), AV = (0, tV.useRef)(null), tX = (0, tV.useRef)((0, fV.rc)(VX)), [pX, fX] = (0, tV.useState)((() => {
        const VV = uV && EV.c.peek(BV, uV);
        return VV ? {
          status: "loaded",
          profile: VV,
          playerKey: vV
        } : {
          status: "loading"
        }
      })), [IX, SX] = (0, tV.useState)(0);
      (0, tV.useEffect)(lV.d, []), (0, tV.useEffect)((() => {
        MV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), RV.b.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [zV.key]);
      const gX = () => {
        const VV = (0, CV.getPreviousLocation)();
        null === VV || VV.startsWith("/play") ? (0, CV.navigateToHomePage)() : PV(-1)
      };
      (0, mV.b)(gX), (0, tV.useEffect)((() => {
        var VV;
        if (QV) return;
        if (!uV) return void fX({
          status: "notFound",
          playerKey: vV
        });
        const XV = "urlId" in uV && (null === (VV = hV.current) || void 0 === VV ? void 0 : VV.urlId) === uV.urlId && qV.current === BV;
        if (XV && GV.current) return;
        const PV = XV ? null : EV.c.peek(BV, uV);
        let tV = !1;
        const pV = VV => "loaded" === VV.status && (VV.playerKey === vV || "urlId" in uV && VV.profile.urlId === uV.urlId);
        return PV ? (qV.current = BV, GV.current = !1, fX({
          status: "loaded",
          profile: PV,
          playerKey: vV
        }), EV.c.invalidate(uV)) : fX((VV => pV(VV) ? VV : {
          status: "loading"
        })), async function(VV, XV) {
          if ("lowerCaseName" in XV && XV.lowerCaseName.length > gV.e) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await ZV.e.getPlayerProfile(VV, XV, bV)
            }
          } catch (PV) {
            return (0, cV.e)(PV) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", PV), {
              status: "failed"
            })
          }
        }(BV, uV).then((VV => {
          tV || ("loaded" === VV.status && (qV.current = BV, GV.current = !0), fX((XV => "failed" === VV.status && pV(XV) ? XV : {
            ...VV,
            playerKey: vV
          })))
        })), () => {
          tV = !0
        }
      }), [QV, vV, BV, IX]);
      const jX = "loading" === pX.status || pX.playerKey === vV || "loaded" === pX.status && !!uV && "urlId" in uV && pX.profile.urlId === uV.urlId ? pX : {
          status: "loading"
        },
        ZX = "loaded" === jX.status ? jX.profile : null,
        cX = "loading" === jX.status ? null : function(VV) {
          if ("loaded" === VV.status) {
            const {
              profile: XV
            } = VV;
            return (0, jV.U)({
              urlId: XV.urlId,
              name: XV.player.name,
              ranks: XV.player.ranks,
              socialLinks: XV.socialLinks
            })
          }
          return "notFound" === VV.status ? (0, jV.cb)() : null
        }(jX),
        bX = null !== ZX && void 0 !== ZX && ZX.urlId ? (0, IV.j)({
          urlId: ZX.urlId,
          name: ZX.player.name
        }) : null;
      (0, LV.d)(bX);
      const kX = null !== ZX && void 0 !== ZX && ZX.player.cosmetics.profileEffect ? FV.d[ZX.player.cosmetics.profileEffect] : void 0,
        LX = null !== ZX && !QV && BV.getPlayerName().toLowerCase() === ZX.player.name.toLowerCase(),
        TX = (0, yV.e)(null === ZX || void 0 === ZX ? void 0 : ZX.player.name),
        wX = LX && BV.playerHasRank("youtuber");
      hV.current = ZX;
      const nX = (0, tV.useCallback)((() => {
          if (!uV) return Promise.resolve(!1);
          EV.c.invalidate(uV);
          const VV = EV.c.get(BV, uV).then((XV => {
            const PV = AV.current;
            return PV && PV !== VV ? PV : DV.current === vV && (GV.current = !0, fX({
              status: "loaded",
              profile: XV,
              playerKey: vV
            }), !0)
          })).catch((XV => {
            console.error("Failed to refresh user profile", XV);
            const PV = AV.current;
            return !(!PV || PV === VV) && PV
          }));
          return AV.current = VV, VV
        }), [vV, BV]),
        eX = (0, tV.useCallback)((() => {
          var VV;
          const XV = hV.current;
          return !(!XV || null === (VV = oV.current) || void 0 === VV || !VV.isReady()) && (oV.current.setAllCosmetics(XV.player.cosmetics), !0)
        }), []);
      return (0, tV.useEffect)((() => {
        if (!ZX) return;
        let VV, XV = !1;
        const PV = () => {
          XV || eX() || (VV = setTimeout(PV, 100))
        };
        return PV(), () => {
          XV = !0, clearTimeout(VV)
        }
      }), [ZX, eX]), (0, dV.jsxs)("div", {
        className: rV()("PlayerProfile", {
          PlayerProfilePortrait: OV
        }),
        children: [cX && (0, dV.jsx)(SV.c, {
          meta: cX
        }), (0, dV.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [kX && (0, dV.jsx)(kX, {}), !kX && (0, dV.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${tX.current})`
            }
          })]
        }), (0, dV.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, dV.jsx)(UV.c, {
            onClick: gX,
            children: XV("general:back")
          }), ZX && !QV && !LX && HV.featureFlags.useSocialFeatures && (0, dV.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, dV.jsx)(xV.d, {
              playerName: ZX.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === jX.status && (0, dV.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, dV.jsx)(YV.d, {})
        }), ("notFound" === jX.status || "failed" === jX.status) && (0, dV.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, dV.jsx)(WV.e, {
            name: "face-dizzy"
          }), (0, dV.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === jX.status ? XV("socialBar:playerNotFound", {
              playerName: null !== aV && void 0 !== aV ? aV : KV
            }) : XV("playerProfile:loadFailed")
          }), "failed" === jX.status && (0, dV.jsx)(UV.d, {
            onClick: () => {
              SX((VV => VV + 1))
            },
            children: XV("general:tryAgain")
          })]
        }), ZX && (0, dV.jsxs)("div", {
          className: rV()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== XX
          }),
          children: [(0, dV.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, dV.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, dV.jsx)(wV.b, {
                text: (0, eV.t)(ZX.player.ranks, ZX.player.name, ZX.player.nameColour),
                friendBadgeFor: TX ? ZX.player.name : void 0
              })
            }), (0, dV.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, dV.jsx)(tV.Suspense, {
                fallback: (0, dV.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, dV.jsx)(YV.d, {})
                }),
                children: (0, dV.jsx)(lV.c, {
                  ref: oV,
                  onReady: () => {
                    eX()
                  }
                })
              })
            })]
          }), (0, dV.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, dV.jsx)(PX, {
              profile: ZX
            }), void 0 !== ZX.playDays && (0, dV.jsx)(JV, {
              playDays: ZX.playDays,
              hidden: !0 === ZX.playDaysHidden,
              extraPlayedDay: LX && void 0 !== ZX.playDaysVisibility ? (0, NV.d)(ZX.player.name) : null,
              savedVisibility: null !== (VV = ZX.playDaysVisibility) && void 0 !== VV ? VV : null,
              userContext: BV,
              onVisibilitySaved: nX
            }, ZX.player.name), !1, (ZX.socialLinks.length > 0 || wX) && (0, dV.jsx)(iV.e, {
              socialLinks: ZX.socialLinks,
              editable: wX,
              userContext: BV,
              onLinksUpdated: nX
            }), (0, dV.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, dV.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: XV("homePage:profileReleasedGames")
              }), 0 === ZX.releasedGames.length && (0, dV.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: XV("homePage:profileNoReleasedGames")
              }), ZX.releasedGames.length > 0 && (0, dV.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: ZX.releasedGames.map((VV => (0, dV.jsx)(sV.e, {
                  source: {
                    type: "preview",
                    preview: VV
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, VV.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  36308: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => wV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5954),
      IV = PV(1338),
      SV = PV(1596),
      gV = PV(1736),
      jV = PV(1786),
      ZV = PV(1634),
      cV = PV(3883),
      bV = PV(1452);
    const kV = {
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

    function LV(VV) {
      let {
        platform: XV
      } = VV;
      const PV = "youtube" === XV;
      return (0, bV.jsxs)("span", {
        className: pV()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: PV
        }),
        children: [PV && (0, bV.jsx)(cV.e, {
          variant: "white"
        }), !PV && (0, bV.jsx)(SV.e, {
          name: kV[XV].icon,
          kit: "brands"
        })]
      })
    }

    function TV(VV) {
      let {
        platform: XV,
        link: PV,
        editable: tV,
        userContext: pV,
        onLinksUpdated: cV
      } = VV;
      const {
        t: TV
      } = (0, IV.F)(), wV = kV[XV];
      if (!PV && !tV) return null;

      function nV() {
        var VV;
        if (!pV || !cV) return;
        ZV.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: wV.name
            }
          },
          prefixText: fV.t[XV],
          placeholderText: "playBloxd",
          initialValue: null !== (VV = null === PV || void 0 === PV ? void 0 : PV.handle) && void 0 !== VV ? VV : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: PV ? "general:remove" : void 0
        }).getResult().then((async VV => {
          if ("notificationTornDown" !== VV && null !== VV) try {
            "submit" === VV.type ? await jV.e.setSocialLink(pV, XV, VV.value) : await jV.e.clearSocialLink(pV, XV), cV()
          } catch (PV) {
            console.error("Failed to update social link", PV), ZV.NotificationProvider.showAlertPopup({
              title: PV.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (PV) {
        const VV = `@${PV.handle}`;
        return (0, bV.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: wV.color
          },
          href: PV.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, bV.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, bV.jsx)(LV, {
              platform: XV
            }), (0, bV.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, bV.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: VV
              })
            })]
          }), tV && (0, bV.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, gV.W)({
              stopPropagation: !0
            }),
            onClick: VV => {
              VV.stopPropagation(), VV.preventDefault(), nV()
            },
            children: (0, bV.jsx)(SV.e, {
              name: "pen-to-square"
            })
          }), !tV && (0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, bV.jsx)(SV.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, bV.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: wV.color
        },
        ...(0, gV.W)(),
        onClick: () => {
          nV()
        },
        children: [(0, bV.jsx)(LV, {
          platform: XV
        }), (0, bV.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: wV.name
          }), (0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: TV("homePage:profileSocialLinkAdd")
          })]
        }), (0, bV.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, bV.jsx)(SV.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function wV(VV) {
      let {
        socialLinks: XV,
        editable: PV = !1,
        userContext: tV,
        onLinksUpdated: pV
      } = VV;
      if (!PV && 0 === XV.length) return null;
      const IV = new Map(XV.map((VV => [VV.platform, VV]))),
        SV = PV ? fV.r : XV.map((VV => VV.platform));
      return (0, bV.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, bV.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: SV.map((VV => (0, bV.jsx)(TV, {
            platform: VV,
            link: IV.get(VV),
            editable: PV,
            userContext: tV,
            onLinksUpdated: pV
          }, VV)))
        })
      })
    }
  },
  15941: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);