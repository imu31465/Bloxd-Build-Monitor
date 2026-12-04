export const id = 228;
export const ids = [228];
export const modules = {
  39300: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => sc
    });
    var KF = IF(83),
      sF = IF(1786),
      AF = IF(450),
      uF = IF(769),
      iF = IF(1878),
      bF = IF(1467),
      oF = IF(1807),
      rF = IF(1756),
      GF = IF(4154);
    const kF = {
      retries: 2,
      minTimeout: 2e3
    };
    var QF = IF(1307),
      YF = IF(1876),
      zF = IF(1316),
      BF = IF(2249),
      JF = IF(1393),
      SF = IF(432),
      VF = IF(3895),
      tF = IF(5296),
      RF = IF(1722),
      pF = IF(1714),
      fF = IF(1775),
      MF = IF(4084),
      eF = IF(4097),
      DF = IF(15811),
      LF = IF(3515),
      CF = IF(1294),
      xF = IF.n(CF),
      aF = IF(1625),
      qF = IF(1490);

    function PF(FF) {
      let {
        icon: cF,
        label: IF,
        value: KF
      } = FF;
      return (0, qF.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, qF.jsx)(aF.b, {
          name: cF,
          className: "PlayerProfileStatIcon"
        }), (0, qF.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, qF.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: IF
          }), (0, qF.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: KF
          })]
        })]
      })
    }
    var TF = IF(36314),
      dF = IF(5736),
      XF = IF(1442),
      yF = IF(1590);
    var lF = IF(4942),
      HF = IF(1600);

    function OF(FF, cF, IF) {
      const KF = [];
      for (let sF = IF - (0, dF.p)(IF); sF + dF.c > cF; sF -= dF.c) {
        const AF = [];
        for (let KF = sF; KF < sF + dF.c; KF++) AF.push(KF < cF || KF > IF ? null : {
          day: KF,
          played: FF.has(KF)
        });
        KF.push({
          start: sF,
          days: AF
        })
      }
      return KF
    }
    const UF = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function hF(FF, cF) {
      var IF;
      const KF = new Date(cF * AF.f);
      if (FF !== XF.d.ENGLISH) return new Intl.DateTimeFormat(FF, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(KF);
      const sF = KF.getUTCDate(),
        uF = null !== (IF = UF[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(sF)]) && void 0 !== IF ? IF : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(KF)} ${sF}${uF}`
    }
    const mF = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function nF(FF) {
      return FF instanceof HTMLElement && void 0 !== FF.dataset.day ? {
        element: FF,
        day: Number(FF.dataset.day)
      } : null
    }
    const ZF = (0, KF.memo)((function(FF) {
      var cF;
      let {
        playDays: IF,
        hidden: sF,
        extraPlayedDay: uF,
        savedVisibility: iF,
        userContext: bF,
        onVisibilitySaved: oF
      } = FF;
      const {
        t: GF,
        selectedLanguage: kF
      } = (0, JF.F)(), [QF, YF] = (0, KF.useState)("last12Months"), [zF, BF] = (0, KF.useState)(null), {
        visibility: SF,
        setVisibility: VF
      } = function(FF, cF, IF) {
        const [sF, AF] = (0, KF.useState)(null), uF = (0, KF.useRef)(0), iF = (0, KF.useRef)(null), bF = (0, KF.useRef)(Promise.resolve()), oF = (0, KF.useRef)(!0);
        return (0, KF.useEffect)((() => (oF.current = !0, () => {
          oF.current = !1
        })), []), {
          visibility: null === cF ? null : null !== sF && void 0 !== sF ? sF : cF,
          setVisibility: (0, KF.useCallback)((cF => {
            const KF = ++uF.current;
            AF(cF), bF.current = bF.current.then((() => rF.d.setPlayDaysVisibility(FF, cF))).then((() => {
              iF.current = cF, KF === uF.current && IF()
            }), (FF => {
              var cF;
              (console.error("Failed to set play days visibility", FF), KF === uF.current) && (oF.current && (AF(iF.current), yF.NotificationProvider.showAlertPopup({
                title: null !== (cF = null === FF || void 0 === FF ? void 0 : FF.errorMessageForUser) && void 0 !== cF ? cF : "general:error",
                confirmText: "general:ok"
              })), IF().then((FF => {
                FF && oF.current && KF === uF.current && AF(null)
              })))
            }))
          }), [FF, IF])
        }
      }(bF, iF, oF), {
        played: tF,
        lastDay: RF
      } = (0, KF.useMemo)((() => {
        const FF = new Set((0, dF.o)(IF));
        return null !== uF && FF.add(uF), {
          played: FF,
          lastDay: Math.max((0, dF.m)(), ...FF)
        }
      }), [IF, uF]), pF = (0, dF.t)(RF), {
        weeks: fF,
        daysPlayed: MF,
        streak: eF
      } = (0, KF.useMemo)((() => {
        const {
          first: FF,
          last: cF
        } = (0, dF.j)(QF, RF);
        let IF = 0;
        for (const KF of tF) KF >= FF && KF <= cF && IF++;
        return {
          weeks: OF(tF, FF, cF),
          daysPlayed: IF,
          streak: (0, dF.h)(tF, RF)
        }
      }), [tF, RF, QF]), DF = (0, KF.useMemo)((() => {
        const FF = [{
          value: "last12Months",
          label: GF("homePage:profileDaysPlayedLast12Months")
        }];
        for (let cF = pF; cF >= dF.f; cF--) FF.push({
          value: String(cF),
          label: String(cF)
        });
        return FF
      }), [pF, GF]), LF = (0, KF.useMemo)((() => new Intl.DateTimeFormat(kF.code, {
        month: "short",
        timeZone: "UTC"
      })), [kF.code]), CF = (0, KF.useMemo)((() => dF.u.map((FF => ({
        value: FF,
        label: GF(mF[FF])
      })))), [GF]), aF = (0, KF.useCallback)((FF => {
        if ("mouse" !== FF.pointerType) return;
        const cF = nF(FF.target),
          IF = FF.target === FF.currentTarget || FF.target instanceof HTMLElement && FF.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === cF && IF || BF(cF)
      }), []), PF = (0, KF.useCallback)((FF => {
        "mouse" === FF.pointerType && BF(null)
      }), []), TF = (0, KF.useCallback)((FF => {
        BF(nF(FF.target))
      }), []), XF = (0, KF.useCallback)((() => {
        BF(null)
      }), []);
      return (0, qF.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [sF && (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: GF("homePage:profileDaysPlayed")
          }), (0, qF.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: GF("homePage:profileDaysPlayedHidden")
          })]
        }), !sF && (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, qF.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === MF ? GF("homePage:profileDaysPlayedCountOne") : GF("homePage:profileDaysPlayedCount", {
                count: MF.toLocaleString(kF.code)
              })
            }), eF > 0 && (0, qF.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: GF("homePage:profileDaysPlayedStreak", {
                count: eF.toLocaleString(kF.code)
              })
            }), (0, qF.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, qF.jsx)(lF.e, {
                options: DF,
                value: null !== (cF = DF.find((FF => FF.value === String(QF)))) && void 0 !== cF ? cF : DF[0],
                onChange: FF => {
                  BF(null), YF("last12Months" === FF.value ? "last12Months" : Number(FF.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== SF && (0, qF.jsx)(lF.e, {
                options: CF,
                value: SF,
                label: GF("homePage:profileVisibility"),
                onChange: FF => {
                  FF.value !== SF && VF(FF.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, qF.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: aF,
            onPointerLeave: PF,
            onClick: TF,
            children: fF.map((FF => {
              let {
                start: cF,
                days: IF
              } = FF;
              const KF = function(FF) {
                for (const cF of FF)
                  if (null !== cF && 1 === new Date(cF.day * AF.f).getUTCDate()) return cF.day;
                return null
              }(IF);
              return (0, qF.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, qF.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === KF ? null : LF.format(KF * AF.f)
                }), IF.map(((FF, cF) => (0, qF.jsx)("div", {
                  className: xF()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === FF || void 0 === FF ? void 0 : FF.played,
                    PlayerProfilePlayGraphOutside: null === FF,
                    PlayerProfilePlayGraphShown: null !== FF && FF.day === (null === zF || void 0 === zF ? void 0 : zF.day)
                  }),
                  "data-day": null === FF ? void 0 : FF.day
                }, cF)))]
              }, cF)
            }))
          }), null !== zF && (0, qF.jsx)(HF.i, {
            reference: zF.element,
            placement: "top",
            className: "",
            onPressOutside: XF,
            children: hF(kF.code, zF.day)
          })]
        })]
      })
    }));
    var jF = IF(5727),
      NF = IF(26),
      wF = IF(2300),
      EF = IF(4329),
      gF = IF(2353),
      WF = IF(5393),
      vF = IF(120),
      Fc = IF(5881);
    const cc = [DF],
      Ic = (0, VF.b)() ? (0, KF.lazy)((() => Promise.all([IF.e(277), IF.e(336), IF.e(276), IF.e(278), IF.e(337), IF.e(187)]).then((() => IF(54147))))) : null;

    function Kc(FF) {
      var cF;
      let {
        profile: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: sF
      } = (0, JF.F)();
      let uF = KF("homePage:profileUnknown");
      if (IF.lastOnline) {
        const FF = (0, JF.n)(sF.code, "homePage:profileTimeAgo");
        uF = KF("homePage:profileTimeAgo", {
          time: (0, AF.pb)(FF, IF.lastOnline, Date.now())
        })
      }
      let iF = KF("homePage:profileUnknown");
      IF.accountCreatedAt && (iF = new Date(IF.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const bF = null !== (cF = IF.matchesPlayed) && void 0 !== cF ? cF : 0;
      return (0, qF.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, qF.jsx)(PF, {
          icon: "hourglass",
          label: KF("homePage:profileTimePlayed"),
          value: (0, EF.d)(IF.totalPlayMinutes)
        }), (0, qF.jsx)(PF, {
          icon: "wifi",
          label: KF("homePage:profileLastOnline"),
          value: uF
        }), (0, qF.jsx)(PF, {
          icon: "calendar",
          label: KF("homePage:profileJoined"),
          value: iF
        }), bF > 0 && (0, qF.jsx)(PF, {
          icon: "swords",
          label: KF("homePage:profileMatchesPlayed"),
          value: bF.toLocaleString()
        })]
      })
    }

    function sc() {
      var FF;
      const {
        t: cF
      } = (0, JF.F)(), IF = (0, fF.useNavigatePreserveSearch)(), VF = (0, QF.k)(), {
        playerName: DF,
        playerUrlName: CF
      } = (0, sF.E)(), PF = (0, sF.w)(), dF = (0, uF.f)(PF.pathname), XF = dF && ("urlId" in dF ? `urlId:${dF.urlId}` : `name:${dF.lowerCaseName}`), yF = (0, KF.useRef)(XF);
      yF.current = XF;
      const {
        userContext: lF,
        isUserContextUpdating: HF
      } = (0, zF.e)(), OF = (0, KF.useRef)(null), UF = (0, KF.useRef)(null), hF = (0, KF.useRef)(null), mF = (0, KF.useRef)(!1), nF = (0, KF.useRef)(null), EF = (0, KF.useRef)((0, AF.vc)(cc)), [sc, Ac] = (0, KF.useState)((() => {
        const FF = dF && eF.b.peek(lF, dF);
        return FF ? {
          status: "loaded",
          profile: FF,
          playerKey: XF
        } : {
          status: "loading"
        }
      })), [uc, ic] = (0, KF.useState)(0);
      (0, KF.useEffect)(MF.e, []), (0, KF.useEffect)((() => {
        wF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), NF.c.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [PF.key]);
      const bc = () => {
        const FF = (0, fF.getPreviousLocation)();
        null === FF || FF.startsWith("/play") ? (0, fF.navigateToHomePage)() : IF(-1)
      };
      (0, Fc.b)(bc), (0, KF.useEffect)((() => {
        var FF;
        if (HF) return;
        if (!dF) return void Ac({
          status: "notFound",
          playerKey: XF
        });
        const cF = "urlId" in dF && (null === (FF = UF.current) || void 0 === FF ? void 0 : FF.urlId) === dF.urlId && hF.current === lF;
        if (cF && mF.current) return;
        const IF = cF ? null : eF.b.peek(lF, dF);
        let KF = !1;
        const sF = FF => "loaded" === FF.status && (FF.playerKey === XF || "urlId" in dF && FF.profile.urlId === dF.urlId);
        return IF ? (hF.current = lF, mF.current = !1, Ac({
          status: "loaded",
          profile: IF,
          playerKey: XF
        }), eF.b.invalidate(dF)) : Ac((FF => sF(FF) ? FF : {
          status: "loading"
        })), async function(FF, cF) {
          if ("lowerCaseName" in cF && cF.lowerCaseName.length > bF.g) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await rF.d.getPlayerProfile(FF, cF, kF)
            }
          } catch (IF) {
            return (0, GF.b)(IF) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", IF), {
              status: "failed"
            })
          }
        }(lF, dF).then((FF => {
          KF || ("loaded" === FF.status && (hF.current = lF, mF.current = !0), Ac((cF => "failed" === FF.status && sF(cF) ? cF : {
            ...FF,
            playerKey: XF
          })))
        })), () => {
          KF = !0
        }
      }), [HF, XF, lF, uc]);
      const oc = "loading" === sc.status || sc.playerKey === XF || "loaded" === sc.status && !!dF && "urlId" in dF && sc.profile.urlId === dF.urlId ? sc : {
          status: "loading"
        },
        rc = "loaded" === oc.status ? oc.profile : null,
        Gc = "loading" === oc.status ? null : function(FF) {
          if ("loaded" === FF.status) {
            const {
              profile: cF
            } = FF;
            return (0, oF.Q)({
              urlId: cF.urlId,
              name: cF.player.name,
              ranks: cF.player.ranks,
              socialLinks: cF.socialLinks
            })
          }
          return "notFound" === FF.status ? (0, oF.cb)() : null
        }(oc),
        kc = null !== rc && void 0 !== rc && rc.urlId ? (0, uF.h)({
          urlId: rc.urlId,
          name: rc.player.name
        }) : null;
      (0, YF.g)(kc);
      const Qc = null !== rc && void 0 !== rc && rc.player.cosmetics.profileEffect ? LF.e[rc.player.cosmetics.profileEffect] : void 0,
        Yc = null !== rc && !HF && lF.getPlayerName().toLowerCase() === rc.player.name.toLowerCase(),
        zc = (0, gF.b)(null === rc || void 0 === rc ? void 0 : rc.player.name),
        Bc = Yc && lF.playerHasRank("youtuber");
      UF.current = rc;
      const Jc = (0, KF.useCallback)((() => {
          if (!dF) return Promise.resolve(!1);
          eF.b.invalidate(dF);
          const FF = eF.b.get(lF, dF).then((cF => {
            const IF = nF.current;
            return IF && IF !== FF ? IF : yF.current === XF && (mF.current = !0, Ac({
              status: "loaded",
              profile: cF,
              playerKey: XF
            }), !0)
          })).catch((cF => {
            console.error("Failed to refresh user profile", cF);
            const IF = nF.current;
            return !(!IF || IF === FF) && IF
          }));
          return nF.current = FF, FF
        }), [XF, lF]),
        Sc = (0, KF.useCallback)((() => {
          var FF;
          const cF = UF.current;
          return !(!cF || null === (FF = OF.current) || void 0 === FF || !FF.isReady()) && (OF.current.setAllCosmetics(cF.player.cosmetics), !0)
        }), []);
      return (0, KF.useEffect)((() => {
        if (!rc) return;
        let FF, cF = !1;
        const IF = () => {
          cF || Sc() || (FF = setTimeout(IF, 100))
        };
        return IF(), () => {
          cF = !0, clearTimeout(FF)
        }
      }), [rc, Sc]), (0, qF.jsxs)("div", {
        className: xF()("PlayerProfile", {
          PlayerProfilePortrait: VF
        }),
        children: [Gc && (0, qF.jsx)(iF.b, {
          meta: Gc
        }), (0, qF.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Qc && (0, qF.jsx)(Qc, {}), !Qc && (0, qF.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${EF.current})`
            }
          })]
        }), (0, qF.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, qF.jsx)(pF.d, {
            onClick: bc,
            children: cF("general:back")
          }), rc && !HF && !Yc && vF.featureFlags.useSocialFeatures && (0, qF.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, qF.jsx)(WF.e, {
              playerName: rc.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === oc.status && (0, qF.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, qF.jsx)(RF.b, {})
        }), ("notFound" === oc.status || "failed" === oc.status) && (0, qF.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, qF.jsx)(aF.b, {
            name: "face-dizzy"
          }), (0, qF.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === oc.status ? cF("socialBar:playerNotFound", {
              playerName: null !== CF && void 0 !== CF ? CF : DF
            }) : cF("playerProfile:loadFailed")
          }), "failed" === oc.status && (0, qF.jsx)(pF.e, {
            onClick: () => {
              ic((FF => FF + 1))
            },
            children: cF("general:tryAgain")
          })]
        }), rc && (0, qF.jsxs)("div", {
          className: xF()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Ic
          }),
          children: [(0, qF.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, qF.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, qF.jsx)(BF.d, {
                text: (0, SF.x)(rc.player.ranks, rc.player.name, rc.player.nameColour),
                friendBadgeFor: zc ? rc.player.name : void 0
              })
            }), (0, qF.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, qF.jsx)(KF.Suspense, {
                fallback: (0, qF.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, qF.jsx)(RF.b, {})
                }),
                children: (0, qF.jsx)(MF.c, {
                  ref: OF,
                  onReady: () => {
                    Sc()
                  }
                })
              })
            })]
          }), (0, qF.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, qF.jsx)(Kc, {
              profile: rc
            }), void 0 !== rc.playDays && (0, qF.jsx)(ZF, {
              playDays: rc.playDays,
              hidden: !0 === rc.playDaysHidden,
              extraPlayedDay: Yc && void 0 !== rc.playDaysVisibility ? (0, jF.b)(rc.player.name) : null,
              savedVisibility: null !== (FF = rc.playDaysVisibility) && void 0 !== FF ? FF : null,
              userContext: lF,
              onVisibilitySaved: Jc
            }, rc.player.name), Ic && (0, qF.jsx)(KF.Suspense, {
              fallback: null,
              children: (0, qF.jsx)(Ic, {
                player: rc.player,
                isOwnProfile: Yc
              })
            }), (rc.socialLinks.length > 0 || Bc) && (0, qF.jsx)(TF.b, {
              socialLinks: rc.socialLinks,
              editable: Bc,
              userContext: lF,
              onLinksUpdated: Jc
            }), (0, qF.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, qF.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: cF("homePage:profileReleasedGames")
              }), 0 === rc.releasedGames.length && (0, qF.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: cF("homePage:profileNoReleasedGames")
              }), rc.releasedGames.length > 0 && (0, qF.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: rc.releasedGames.map((FF => (0, qF.jsx)(tF.f, {
                  source: {
                    type: "preview",
                    preview: FF
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, FF.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  36314: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5962),
      uF = IF(1393),
      iF = IF(1625),
      bF = IF(1714),
      oF = IF(1756),
      rF = IF(1590),
      GF = IF(3890),
      kF = IF(1490);
    const QF = {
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

    function YF(FF) {
      let {
        platform: cF
      } = FF;
      const IF = "youtube" === cF;
      return (0, kF.jsxs)("span", {
        className: sF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: IF
        }),
        children: [IF && (0, kF.jsx)(GF.b, {
          variant: "white"
        }), !IF && (0, kF.jsx)(iF.b, {
          name: QF[cF].icon,
          kit: "brands"
        })]
      })
    }

    function zF(FF) {
      let {
        platform: cF,
        link: IF,
        editable: KF,
        userContext: sF,
        onLinksUpdated: GF
      } = FF;
      const {
        t: zF
      } = (0, uF.F)(), BF = QF[cF];
      if (!IF && !KF) return null;

      function JF() {
        var FF;
        if (!sF || !GF) return;
        rF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: BF.name
            }
          },
          prefixText: AF.w[cF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === IF || void 0 === IF ? void 0 : IF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: IF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await oF.d.setSocialLink(sF, cF, FF.value) : await oF.d.clearSocialLink(sF, cF), GF()
          } catch (IF) {
            console.error("Failed to update social link", IF), rF.NotificationProvider.showAlertPopup({
              title: IF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (IF) {
        const FF = `@${IF.handle}`;
        return (0, kF.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: BF.color
          },
          href: IF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, kF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, kF.jsx)(YF, {
              platform: cF
            }), (0, kF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, kF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), KF && (0, kF.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, bF.Y)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), JF()
            },
            children: (0, kF.jsx)(iF.b, {
              name: "pen-to-square"
            })
          }), !KF && (0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, kF.jsx)(iF.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, kF.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: BF.color
        },
        ...(0, bF.Y)(),
        onClick: () => {
          JF()
        },
        children: [(0, kF.jsx)(YF, {
          platform: cF
        }), (0, kF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: BF.name
          }), (0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: zF("homePage:profileSocialLinkAdd")
          })]
        }), (0, kF.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, kF.jsx)(iF.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function BF(FF) {
      let {
        socialLinks: cF,
        editable: IF = !1,
        userContext: KF,
        onLinksUpdated: sF
      } = FF;
      if (!IF && 0 === cF.length) return null;
      const uF = new Map(cF.map((FF => [FF.platform, FF]))),
        iF = IF ? AF.t : cF.map((FF => FF.platform));
      return (0, kF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, kF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: iF.map((FF => (0, kF.jsx)(zF, {
            platform: FF,
            link: uF.get(FF),
            editable: IF,
            userContext: KF,
            onLinksUpdated: sF
          }, FF)))
        })
      })
    }
  },
  15811: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);