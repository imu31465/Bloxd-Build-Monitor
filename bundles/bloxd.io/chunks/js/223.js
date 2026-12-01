export const id = 223;
export const ids = [223];
export const modules = {
  38819: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => BM
    });
    var Be = Pe(59),
      fe = Pe(1780),
      Ee = Pe(349),
      Ne = Pe(1405),
      Qe = Pe(1875),
      Fe = Pe(1433),
      ge = Pe(1802),
      Ue = Pe(1754),
      Ke = Pe(3910);
    const ke = {
      retries: 2,
      minTimeout: 2e3
    };
    var ie = Pe(1266),
      de = Pe(1866),
      me = Pe(1272),
      Oe = Pe(2242),
      Re = Pe(1355),
      ue = Pe(1394),
      Ze = Pe(4952),
      Se = Pe(1576),
      re = Pe(1702),
      Ie = Pe(1769),
      De = Pe(3832),
      be = Pe(3850),
      ve = Pe(15482),
      ne = Pe(3311),
      Ae = Pe(1251),
      ae = Pe.n(Ae),
      oe = Pe(1585),
      we = Pe(1456);

    function Je(ee) {
      let {
        icon: Me,
        label: Pe,
        value: Be
      } = ee;
      return (0, we.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, we.jsx)(oe.c, {
          name: Me,
          className: "PlayerProfileStatIcon"
        }), (0, we.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, we.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Pe
          }), (0, we.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Be
          })]
        })]
      })
    }
    var Xe = Pe(35991),
      le = Pe(5397),
      Ge = Pe(1415),
      Ve = Pe(1605);
    var ye = Pe(4564),
      Le = Pe(1617);

    function Ce(ee, Me, Pe) {
      const Be = [];
      for (let fe = Pe - (0, le.s)(Pe); fe + le.c > Me; fe -= le.c) {
        const Ee = [];
        for (let Be = fe; Be < fe + le.c; Be++) Ee.push(Be < Me || Be > Pe ? null : {
          day: Be,
          played: ee.has(Be)
        });
        Be.push({
          start: fe,
          days: Ee
        })
      }
      return Be
    }
    const We = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function Ye(ee, Me) {
      var Pe;
      const Be = new Date(Me * Ee.e);
      if (ee !== Ge.c.ENGLISH) return new Intl.DateTimeFormat(ee, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(Be);
      const fe = Be.getUTCDate(),
        Ne = null !== (Pe = We[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(fe)]) && void 0 !== Pe ? Pe : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(Be)} ${fe}${Ne}`
    }
    const Te = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function xe(ee) {
      return ee instanceof HTMLElement && void 0 !== ee.dataset.day ? {
        element: ee,
        day: Number(ee.dataset.day)
      } : null
    }
    const He = (0, Be.memo)((function(ee) {
      var Me;
      let {
        playDays: Pe,
        hidden: fe,
        extraPlayedDay: Ne,
        savedVisibility: Qe,
        userContext: Fe,
        onVisibilitySaved: ge
      } = ee;
      const {
        t: Ke,
        selectedLanguage: ke
      } = (0, Re.A)(), [ie, de] = (0, Be.useState)("last12Months"), [me, Oe] = (0, Be.useState)(null), {
        visibility: ue,
        setVisibility: Ze
      } = function(ee, Me, Pe) {
        const [fe, Ee] = (0, Be.useState)(null), Ne = (0, Be.useRef)(0), Qe = (0, Be.useRef)(null), Fe = (0, Be.useRef)(Promise.resolve()), ge = (0, Be.useRef)(!0);
        return (0, Be.useEffect)((() => (ge.current = !0, () => {
          ge.current = !1
        })), []), {
          visibility: null === Me ? null : null !== fe && void 0 !== fe ? fe : Me,
          setVisibility: (0, Be.useCallback)((Me => {
            const Be = ++Ne.current;
            Ee(Me), Fe.current = Fe.current.then((() => Ue.e.setPlayDaysVisibility(ee, Me))).then((() => {
              Qe.current = Me, Be === Ne.current && Pe()
            }), (ee => {
              var Me;
              (console.error("Failed to set play days visibility", ee), Be === Ne.current) && (ge.current && (Ee(Qe.current), Ve.NotificationProvider.showAlertPopup({
                title: null !== (Me = null === ee || void 0 === ee ? void 0 : ee.errorMessageForUser) && void 0 !== Me ? Me : "general:error",
                confirmText: "general:ok"
              })), Pe().then((ee => {
                ee && ge.current && Be === Ne.current && Ee(null)
              })))
            }))
          }), [ee, Pe])
        }
      }(Fe, Qe, ge), {
        played: Se,
        lastDay: re
      } = (0, Be.useMemo)((() => {
        const ee = new Set((0, le.o)(Pe));
        return null !== Ne && ee.add(Ne), {
          played: ee,
          lastDay: Math.max((0, le.m)(), ...ee)
        }
      }), [Pe, Ne]), Ie = (0, le.t)(re), {
        weeks: De,
        daysPlayed: be,
        streak: ve
      } = (0, Be.useMemo)((() => {
        const {
          first: ee,
          last: Me
        } = (0, le.j)(ie, re);
        let Pe = 0;
        for (const Be of Se) Be >= ee && Be <= Me && Pe++;
        return {
          weeks: Ce(Se, ee, Me),
          daysPlayed: Pe,
          streak: (0, le.h)(Se, re)
        }
      }), [Se, re, ie]), ne = (0, Be.useMemo)((() => {
        const ee = [{
          value: "last12Months",
          label: Ke("homePage:profileDaysPlayedLast12Months")
        }];
        for (let Me = Ie; Me >= le.g; Me--) ee.push({
          value: String(Me),
          label: String(Me)
        });
        return ee
      }), [Ie, Ke]), Ae = (0, Be.useMemo)((() => new Intl.DateTimeFormat(ke.code, {
        month: "short",
        timeZone: "UTC"
      })), [ke.code]), oe = (0, Be.useMemo)((() => le.x.map((ee => ({
        value: ee,
        label: Ke(Te[ee])
      })))), [Ke]), Je = (0, Be.useCallback)((ee => {
        if ("mouse" !== ee.pointerType) return;
        const Me = xe(ee.target),
          Pe = ee.target === ee.currentTarget || ee.target instanceof HTMLElement && ee.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === Me && Pe || Oe(Me)
      }), []), Xe = (0, Be.useCallback)((ee => {
        "mouse" === ee.pointerType && Oe(null)
      }), []), Ge = (0, Be.useCallback)((ee => {
        Oe(xe(ee.target))
      }), []), We = (0, Be.useCallback)((() => {
        Oe(null)
      }), []);
      return (0, we.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [fe && (0, we.jsxs)(we.Fragment, {
          children: [(0, we.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: Ke("homePage:profileDaysPlayed")
          }), (0, we.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: Ke("homePage:profileDaysPlayedHidden")
          })]
        }), !fe && (0, we.jsxs)(we.Fragment, {
          children: [(0, we.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, we.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === be ? Ke("homePage:profileDaysPlayedCountOne") : Ke("homePage:profileDaysPlayedCount", {
                count: be.toLocaleString(ke.code)
              })
            }), ve > 0 && (0, we.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: Ke("homePage:profileDaysPlayedStreak", {
                count: ve.toLocaleString(ke.code)
              })
            }), (0, we.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, we.jsx)(ye.c, {
                options: ne,
                value: null !== (Me = ne.find((ee => ee.value === String(ie)))) && void 0 !== Me ? Me : ne[0],
                onChange: ee => {
                  Oe(null), de("last12Months" === ee.value ? "last12Months" : Number(ee.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== ue && (0, we.jsx)(ye.c, {
                options: oe,
                value: ue,
                label: Ke("homePage:profileVisibility"),
                onChange: ee => {
                  ee.value !== ue && Ze(ee.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, we.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: Je,
            onPointerLeave: Xe,
            onClick: Ge,
            children: De.map((ee => {
              let {
                start: Me,
                days: Pe
              } = ee;
              const Be = function(ee) {
                for (const Me of ee)
                  if (null !== Me && 1 === new Date(Me.day * Ee.e).getUTCDate()) return Me.day;
                return null
              }(Pe);
              return (0, we.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, we.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === Be ? null : Ae.format(Be * Ee.e)
                }), Pe.map(((ee, Me) => (0, we.jsx)("div", {
                  className: ae()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === ee || void 0 === ee ? void 0 : ee.played,
                    PlayerProfilePlayGraphOutside: null === ee,
                    PlayerProfilePlayGraphShown: null !== ee && ee.day === (null === me || void 0 === me ? void 0 : me.day)
                  }),
                  "data-day": null === ee ? void 0 : ee.day
                }, Me)))]
              }, Me)
            }))
          }), null !== me && (0, we.jsx)(Le.h, {
            reference: me.element,
            placement: "top",
            className: "",
            onPressOutside: We,
            children: Ye(ke.code, me.day)
          })]
        })]
      })
    }));
    var qe = Pe(5394),
      ze = Pe(24),
      pe = Pe(2269),
      ce = Pe(5081),
      je = Pe(2369),
      se = Pe(5060),
      he = Pe(105),
      te = Pe(5539);
    const eM = [ve],
      MM = null;

    function PM(ee) {
      var Me;
      let {
        profile: Pe
      } = ee;
      const {
        t: Be,
        selectedLanguage: fe
      } = (0, Re.A)();
      let Ne = Be("homePage:profileUnknown");
      if (Pe.lastOnline) {
        const ee = (0, Re.j)(fe.code, "homePage:profileTimeAgo");
        Ne = Be("homePage:profileTimeAgo", {
          time: (0, Ee.bb)(ee, Pe.lastOnline, Date.now())
        })
      }
      let Qe = Be("homePage:profileUnknown");
      Pe.accountCreatedAt && (Qe = new Date(Pe.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Fe = null !== (Me = Pe.matchesPlayed) && void 0 !== Me ? Me : 0;
      return (0, we.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, we.jsx)(Je, {
          icon: "hourglass",
          label: Be("homePage:profileTimePlayed"),
          value: (0, ce.e)(Pe.totalPlayMinutes)
        }), (0, we.jsx)(Je, {
          icon: "wifi",
          label: Be("homePage:profileLastOnline"),
          value: Ne
        }), (0, we.jsx)(Je, {
          icon: "calendar",
          label: Be("homePage:profileJoined"),
          value: Qe
        }), Fe > 0 && (0, we.jsx)(Je, {
          icon: "swords",
          label: Be("homePage:profileMatchesPlayed"),
          value: Fe.toLocaleString()
        })]
      })
    }

    function BM() {
      var ee;
      const {
        t: Me
      } = (0, Re.A)(), Pe = (0, Ie.useNavigatePreserveSearch)(), ve = (0, ie.i)(), {
        playerName: Ae,
        playerUrlName: Je
      } = (0, fe.A)(), le = (0, fe.r)(), Ge = (0, Ne.d)(le.pathname), Ve = Ge && ("urlId" in Ge ? `urlId:${Ge.urlId}` : `name:${Ge.lowerCaseName}`), ye = (0, Be.useRef)(Ve);
      ye.current = Ve;
      const {
        userContext: Le,
        isUserContextUpdating: Ce
      } = (0, me.c)(), We = (0, Be.useRef)(null), Ye = (0, Be.useRef)(null), Te = (0, Be.useRef)(null), xe = (0, Be.useRef)(!1), ce = (0, Be.useRef)(null), BM = (0, Be.useRef)((0, Ee.dc)(eM)), [fM, EM] = (0, Be.useState)((() => {
        const ee = Ge && be.c.peek(Le, Ge);
        return ee ? {
          status: "loaded",
          profile: ee,
          playerKey: Ve
        } : {
          status: "loading"
        }
      })), [NM, QM] = (0, Be.useState)(0);
      (0, Be.useEffect)(De.d, []), (0, Be.useEffect)((() => {
        pe.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ze.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [le.key]);
      const FM = () => {
        const ee = (0, Ie.getPreviousLocation)();
        null === ee || ee.startsWith("/play") ? (0, Ie.navigateToHomePage)() : Pe(-1)
      };
      (0, te.d)(FM), (0, Be.useEffect)((() => {
        var ee;
        if (Ce) return;
        if (!Ge) return void EM({
          status: "notFound",
          playerKey: Ve
        });
        const Me = "urlId" in Ge && (null === (ee = Ye.current) || void 0 === ee ? void 0 : ee.urlId) === Ge.urlId && Te.current === Le;
        if (Me && xe.current) return;
        const Pe = Me ? null : be.c.peek(Le, Ge);
        let Be = !1;
        const fe = ee => "loaded" === ee.status && (ee.playerKey === Ve || "urlId" in Ge && ee.profile.urlId === Ge.urlId);
        return Pe ? (Te.current = Le, xe.current = !1, EM({
          status: "loaded",
          profile: Pe,
          playerKey: Ve
        }), be.c.invalidate(Ge)) : EM((ee => fe(ee) ? ee : {
          status: "loading"
        })), async function(ee, Me) {
          if ("lowerCaseName" in Me && Me.lowerCaseName.length > Fe.f) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Ue.e.getPlayerProfile(ee, Me, ke)
            }
          } catch (Pe) {
            return (0, Ke.d)(Pe) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Pe), {
              status: "failed"
            })
          }
        }(Le, Ge).then((ee => {
          Be || ("loaded" === ee.status && (Te.current = Le, xe.current = !0), EM((Me => "failed" === ee.status && fe(Me) ? Me : {
            ...ee,
            playerKey: Ve
          })))
        })), () => {
          Be = !0
        }
      }), [Ce, Ve, Le, NM]);
      const gM = "loading" === fM.status || fM.playerKey === Ve || "loaded" === fM.status && !!Ge && "urlId" in Ge && fM.profile.urlId === Ge.urlId ? fM : {
          status: "loading"
        },
        UM = "loaded" === gM.status ? gM.profile : null,
        KM = "loading" === gM.status ? null : function(ee) {
          if ("loaded" === ee.status) {
            const {
              profile: Me
            } = ee;
            return (0, ge.S)({
              urlId: Me.urlId,
              name: Me.player.name,
              ranks: Me.player.ranks,
              socialLinks: Me.socialLinks
            })
          }
          return "notFound" === ee.status ? (0, ge.db)() : null
        }(gM),
        kM = null !== UM && void 0 !== UM && UM.urlId ? (0, Ne.g)({
          urlId: UM.urlId,
          name: UM.player.name
        }) : null;
      (0, de.e)(kM);
      const iM = null !== UM && void 0 !== UM && UM.player.cosmetics.profileEffect ? ne.f[UM.player.cosmetics.profileEffect] : void 0,
        dM = null !== UM && !Ce && Le.getPlayerName().toLowerCase() === UM.player.name.toLowerCase(),
        mM = (0, je.b)(null === UM || void 0 === UM ? void 0 : UM.player.name),
        OM = dM && Le.playerHasRank("youtuber");
      Ye.current = UM;
      const RM = (0, Be.useCallback)((() => {
          if (!Ge) return Promise.resolve(!1);
          be.c.invalidate(Ge);
          const ee = be.c.get(Le, Ge).then((Me => {
            const Pe = ce.current;
            return Pe && Pe !== ee ? Pe : ye.current === Ve && (xe.current = !0, EM({
              status: "loaded",
              profile: Me,
              playerKey: Ve
            }), !0)
          })).catch((Me => {
            console.error("Failed to refresh user profile", Me);
            const Pe = ce.current;
            return !(!Pe || Pe === ee) && Pe
          }));
          return ce.current = ee, ee
        }), [Ve, Le]),
        uM = (0, Be.useCallback)((() => {
          var ee;
          const Me = Ye.current;
          return !(!Me || null === (ee = We.current) || void 0 === ee || !ee.isReady()) && (We.current.setAllCosmetics(Me.player.cosmetics), !0)
        }), []);
      return (0, Be.useEffect)((() => {
        if (!UM) return;
        let ee, Me = !1;
        const Pe = () => {
          Me || uM() || (ee = setTimeout(Pe, 100))
        };
        return Pe(), () => {
          Me = !0, clearTimeout(ee)
        }
      }), [UM, uM]), (0, we.jsxs)("div", {
        className: ae()("PlayerProfile", {
          PlayerProfilePortrait: ve
        }),
        children: [KM && (0, we.jsx)(Qe.d, {
          meta: KM
        }), (0, we.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [iM && (0, we.jsx)(iM, {}), !iM && (0, we.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${BM.current})`
            }
          })]
        }), (0, we.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, we.jsx)(re.e, {
            onClick: FM,
            children: Me("general:back")
          }), UM && !Ce && !dM && he.featureFlags.useSocialFeatures && (0, we.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, we.jsx)(se.e, {
              playerName: UM.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === gM.status && (0, we.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, we.jsx)(Se.d, {})
        }), ("notFound" === gM.status || "failed" === gM.status) && (0, we.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, we.jsx)(oe.c, {
            name: "face-dizzy"
          }), (0, we.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === gM.status ? Me("socialBar:playerNotFound", {
              playerName: null !== Je && void 0 !== Je ? Je : Ae
            }) : Me("playerProfile:loadFailed")
          }), "failed" === gM.status && (0, we.jsx)(re.h, {
            onClick: () => {
              QM((ee => ee + 1))
            },
            children: Me("general:tryAgain")
          })]
        }), UM && (0, we.jsxs)("div", {
          className: ae()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== MM
          }),
          children: [(0, we.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, we.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, we.jsx)(Oe.e, {
                text: (0, ue.u)(UM.player.ranks, UM.player.name, UM.player.nameColour),
                friendBadgeFor: mM ? UM.player.name : void 0
              })
            }), (0, we.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, we.jsx)(Be.Suspense, {
                fallback: (0, we.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, we.jsx)(Se.d, {})
                }),
                children: (0, we.jsx)(De.b, {
                  ref: We,
                  onReady: () => {
                    uM()
                  }
                })
              })
            })]
          }), (0, we.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, we.jsx)(PM, {
              profile: UM
            }), void 0 !== UM.playDays && (0, we.jsx)(He, {
              playDays: UM.playDays,
              hidden: !0 === UM.playDaysHidden,
              extraPlayedDay: dM && void 0 !== UM.playDaysVisibility ? (0, qe.c)(UM.player.name) : null,
              savedVisibility: null !== (ee = UM.playDaysVisibility) && void 0 !== ee ? ee : null,
              userContext: Le,
              onVisibilitySaved: RM
            }, UM.player.name), !1, (UM.socialLinks.length > 0 || OM) && (0, we.jsx)(Xe.e, {
              socialLinks: UM.socialLinks,
              editable: OM,
              userContext: Le,
              onLinksUpdated: RM
            }), (0, we.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, we.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Me("homePage:profileReleasedGames")
              }), 0 === UM.releasedGames.length && (0, we.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Me("homePage:profileNoReleasedGames")
              }), UM.releasedGames.length > 0 && (0, we.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: UM.releasedGames.map((ee => (0, we.jsx)(Ze.h, {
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
            })]
          })]
        })]
      })
    }
  },
  35991: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5623),
      Ne = Pe(1355),
      Qe = Pe(1585),
      Fe = Pe(1702),
      ge = Pe(1754),
      Ue = Pe(1605),
      Ke = Pe(3670),
      ke = Pe(1456);
    const ie = {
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

    function de(ee) {
      let {
        platform: Me
      } = ee;
      const Pe = "youtube" === Me;
      return (0, ke.jsxs)("span", {
        className: fe()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Pe
        }),
        children: [Pe && (0, ke.jsx)(Ke.e, {
          variant: "white"
        }), !Pe && (0, ke.jsx)(Qe.c, {
          name: ie[Me].icon,
          kit: "brands"
        })]
      })
    }

    function me(ee) {
      let {
        platform: Me,
        link: Pe,
        editable: Be,
        userContext: fe,
        onLinksUpdated: Ke
      } = ee;
      const {
        t: me
      } = (0, Ne.A)(), Oe = ie[Me];
      if (!Pe && !Be) return null;

      function Re() {
        var ee;
        if (!fe || !Ke) return;
        Ue.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Oe.name
            }
          },
          prefixText: Ee.q[Me],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Pe ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await ge.e.setSocialLink(fe, Me, ee.value) : await ge.e.clearSocialLink(fe, Me), Ke()
          } catch (Pe) {
            console.error("Failed to update social link", Pe), Ue.NotificationProvider.showAlertPopup({
              title: Pe.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Pe) {
        const ee = `@${Pe.handle}`;
        return (0, ke.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Oe.color
          },
          href: Pe.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ke.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ke.jsx)(de, {
              platform: Me
            }), (0, ke.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ke.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), Be && (0, ke.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Fe.ab)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Re()
            },
            children: (0, ke.jsx)(Qe.c, {
              name: "pen-to-square"
            })
          }), !Be && (0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ke.jsx)(Qe.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ke.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Oe.color
        },
        ...(0, Fe.ab)(),
        onClick: () => {
          Re()
        },
        children: [(0, ke.jsx)(de, {
          platform: Me
        }), (0, ke.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Oe.name
          }), (0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: me("homePage:profileSocialLinkAdd")
          })]
        }), (0, ke.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ke.jsx)(Qe.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        socialLinks: Me,
        editable: Pe = !1,
        userContext: Be,
        onLinksUpdated: fe
      } = ee;
      if (!Pe && 0 === Me.length) return null;
      const Ne = new Map(Me.map((ee => [ee.platform, ee]))),
        Qe = Pe ? Ee.o : Me.map((ee => ee.platform));
      return (0, ke.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ke.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Qe.map((ee => (0, ke.jsx)(me, {
            platform: ee,
            link: Ne.get(ee),
            editable: Pe,
            userContext: Be,
            onLinksUpdated: fe
          }, ee)))
        })
      })
    }
  },
  15482: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);