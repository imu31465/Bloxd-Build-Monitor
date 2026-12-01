export const id = 223;
export const ids = [223];
export const modules = {
  38691: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Hj
    });
    var HF = pF(51),
      oF = pF(1742),
      vF = pF(362),
      WF = pF(1363),
      tF = pF(1845),
      KF = pF(1404),
      zF = pF(1764),
      CF = pF(1712),
      qF = pF(3933);
    const gF = {
      retries: 2,
      minTimeout: 2e3
    };
    var iF = pF(1239),
      lF = pF(1838),
      sF = pF(1247),
      ZF = pF(2200),
      yF = pF(1314),
      JF = pF(1348),
      RF = pF(5115),
      DF = pF(1545),
      hF = pF(1665),
      bF = pF(1730),
      OF = pF(3861),
      YF = pF(3876),
      XF = pF(15556),
      QF = pF(3298),
      mF = pF(1233),
      IF = pF.n(mF),
      MF = pF(1550),
      TF = pF(1429);

    function LF(FF) {
      let {
        icon: jF,
        label: pF,
        value: HF
      } = FF;
      return (0, TF.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, TF.jsx)(MF.e, {
          name: jF,
          className: "PlayerProfileStatIcon"
        }), (0, TF.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, TF.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: pF
          }), (0, TF.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: HF
          })]
        })]
      })
    }
    var xF = pF(35926),
      fF = pF(5561),
      aF = pF(1389),
      VF = pF(1571);
    var EF = pF(4638),
      dF = pF(1587);

    function nF(FF, jF, pF) {
      const HF = [];
      for (let oF = pF - (0, fF.t)(pF); oF + fF.c > jF; oF -= fF.c) {
        const vF = [];
        for (let HF = oF; HF < oF + fF.c; HF++) vF.push(HF < jF || HF > pF ? null : {
          day: HF,
          played: FF.has(HF)
        });
        HF.push({
          start: oF,
          days: vF
        })
      }
      return HF
    }
    const BF = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function AF(FF, jF) {
      var pF;
      const HF = new Date(jF * vF.h);
      if (FF !== aF.e.ENGLISH) return new Intl.DateTimeFormat(FF, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(HF);
      const oF = HF.getUTCDate(),
        WF = null !== (pF = BF[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(oF)]) && void 0 !== pF ? pF : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(HF)} ${oF}${WF}`
    }
    const UF = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function eF(FF) {
      return FF instanceof HTMLElement && void 0 !== FF.dataset.day ? {
        element: FF,
        day: Number(FF.dataset.day)
      } : null
    }
    const GF = (0, HF.memo)((function(FF) {
      var jF;
      let {
        playDays: pF,
        hidden: oF,
        extraPlayedDay: WF,
        savedVisibility: tF,
        userContext: KF,
        onVisibilitySaved: zF
      } = FF;
      const {
        t: qF,
        selectedLanguage: gF
      } = (0, yF.C)(), [iF, lF] = (0, HF.useState)("last12Months"), [sF, ZF] = (0, HF.useState)(null), {
        visibility: JF,
        setVisibility: RF
      } = function(FF, jF, pF) {
        const [oF, vF] = (0, HF.useState)(null), WF = (0, HF.useRef)(0), tF = (0, HF.useRef)(null), KF = (0, HF.useRef)(Promise.resolve()), zF = (0, HF.useRef)(!0);
        return (0, HF.useEffect)((() => (zF.current = !0, () => {
          zF.current = !1
        })), []), {
          visibility: null === jF ? null : null !== oF && void 0 !== oF ? oF : jF,
          setVisibility: (0, HF.useCallback)((jF => {
            const HF = ++WF.current;
            vF(jF), KF.current = KF.current.then((() => CF.e.setPlayDaysVisibility(FF, jF))).then((() => {
              tF.current = jF, HF === WF.current && pF()
            }), (FF => {
              var jF;
              (console.error("Failed to set play days visibility", FF), HF === WF.current) && (zF.current && (vF(tF.current), VF.NotificationProvider.showAlertPopup({
                title: null !== (jF = null === FF || void 0 === FF ? void 0 : FF.errorMessageForUser) && void 0 !== jF ? jF : "general:error",
                confirmText: "general:ok"
              })), pF().then((FF => {
                FF && zF.current && HF === WF.current && vF(null)
              })))
            }))
          }), [FF, pF])
        }
      }(KF, tF, zF), {
        played: DF,
        lastDay: hF
      } = (0, HF.useMemo)((() => {
        const FF = new Set((0, fF.r)(pF));
        return null !== WF && FF.add(WF), {
          played: FF,
          lastDay: Math.max((0, fF.n)(), ...FF)
        }
      }), [pF, WF]), bF = (0, fF.w)(hF), {
        weeks: OF,
        daysPlayed: YF,
        streak: XF
      } = (0, HF.useMemo)((() => {
        const {
          first: FF,
          last: jF
        } = (0, fF.m)(iF, hF);
        let pF = 0;
        for (const HF of DF) HF >= FF && HF <= jF && pF++;
        return {
          weeks: nF(DF, FF, jF),
          daysPlayed: pF,
          streak: (0, fF.j)(DF, hF)
        }
      }), [DF, hF, iF]), QF = (0, HF.useMemo)((() => {
        const FF = [{
          value: "last12Months",
          label: qF("homePage:profileDaysPlayedLast12Months")
        }];
        for (let jF = bF; jF >= fF.g; jF--) FF.push({
          value: String(jF),
          label: String(jF)
        });
        return FF
      }), [bF, qF]), mF = (0, HF.useMemo)((() => new Intl.DateTimeFormat(gF.code, {
        month: "short",
        timeZone: "UTC"
      })), [gF.code]), MF = (0, HF.useMemo)((() => fF.z.map((FF => ({
        value: FF,
        label: qF(UF[FF])
      })))), [qF]), LF = (0, HF.useCallback)((FF => {
        if ("mouse" !== FF.pointerType) return;
        const jF = eF(FF.target),
          pF = FF.target === FF.currentTarget || FF.target instanceof HTMLElement && FF.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === jF && pF || ZF(jF)
      }), []), xF = (0, HF.useCallback)((FF => {
        "mouse" === FF.pointerType && ZF(null)
      }), []), aF = (0, HF.useCallback)((FF => {
        ZF(eF(FF.target))
      }), []), BF = (0, HF.useCallback)((() => {
        ZF(null)
      }), []);
      return (0, TF.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [oF && (0, TF.jsxs)(TF.Fragment, {
          children: [(0, TF.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: qF("homePage:profileDaysPlayed")
          }), (0, TF.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: qF("homePage:profileDaysPlayedHidden")
          })]
        }), !oF && (0, TF.jsxs)(TF.Fragment, {
          children: [(0, TF.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, TF.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === YF ? qF("homePage:profileDaysPlayedCountOne") : qF("homePage:profileDaysPlayedCount", {
                count: YF.toLocaleString(gF.code)
              })
            }), XF > 0 && (0, TF.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: qF("homePage:profileDaysPlayedStreak", {
                count: XF.toLocaleString(gF.code)
              })
            }), (0, TF.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, TF.jsx)(EF.e, {
                options: QF,
                value: null !== (jF = QF.find((FF => FF.value === String(iF)))) && void 0 !== jF ? jF : QF[0],
                onChange: FF => {
                  ZF(null), lF("last12Months" === FF.value ? "last12Months" : Number(FF.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== JF && (0, TF.jsx)(EF.e, {
                options: MF,
                value: JF,
                label: qF("homePage:profileVisibility"),
                onChange: FF => {
                  FF.value !== JF && RF(FF.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, TF.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: LF,
            onPointerLeave: xF,
            onClick: aF,
            children: OF.map((FF => {
              let {
                start: jF,
                days: pF
              } = FF;
              const HF = function(FF) {
                for (const jF of FF)
                  if (null !== jF && 1 === new Date(jF.day * vF.h).getUTCDate()) return jF.day;
                return null
              }(pF);
              return (0, TF.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, TF.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === HF ? null : mF.format(HF * vF.h)
                }), pF.map(((FF, jF) => (0, TF.jsx)("div", {
                  className: IF()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === FF || void 0 === FF ? void 0 : FF.played,
                    PlayerProfilePlayGraphOutside: null === FF,
                    PlayerProfilePlayGraphShown: null !== FF && FF.day === (null === sF || void 0 === sF ? void 0 : sF.day)
                  }),
                  "data-day": null === FF ? void 0 : FF.day
                }, jF)))]
              }, jF)
            }))
          }), null !== sF && (0, TF.jsx)(dF.i, {
            reference: sF.element,
            placement: "top",
            className: "",
            onPressOutside: BF,
            children: AF(gF.code, sF.day)
          })]
        })]
      })
    }));
    var SF = pF(5553),
      wF = pF(20),
      cF = pF(2223),
      uF = pF(5232),
      rF = pF(2294),
      kF = pF(5209),
      PF = pF(84),
      NF = pF(5710);
    const Fj = [XF],
      jj = null;

    function pj(FF) {
      var jF;
      let {
        profile: pF
      } = FF;
      const {
        t: HF,
        selectedLanguage: oF
      } = (0, yF.C)();
      let WF = HF("homePage:profileUnknown");
      if (pF.lastOnline) {
        const FF = (0, yF.p)(oF.code, "homePage:profileTimeAgo");
        WF = HF("homePage:profileTimeAgo", {
          time: (0, vF.jb)(FF, pF.lastOnline, Date.now())
        })
      }
      let tF = HF("homePage:profileUnknown");
      pF.accountCreatedAt && (tF = new Date(pF.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const KF = null !== (jF = pF.matchesPlayed) && void 0 !== jF ? jF : 0;
      return (0, TF.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, TF.jsx)(LF, {
          icon: "hourglass",
          label: HF("homePage:profileTimePlayed"),
          value: (0, uF.d)(pF.totalPlayMinutes)
        }), (0, TF.jsx)(LF, {
          icon: "wifi",
          label: HF("homePage:profileLastOnline"),
          value: WF
        }), (0, TF.jsx)(LF, {
          icon: "calendar",
          label: HF("homePage:profileJoined"),
          value: tF
        }), KF > 0 && (0, TF.jsx)(LF, {
          icon: "swords",
          label: HF("homePage:profileMatchesPlayed"),
          value: KF.toLocaleString()
        })]
      })
    }

    function Hj() {
      var FF;
      const {
        t: jF
      } = (0, yF.C)(), pF = (0, bF.useNavigatePreserveSearch)(), XF = (0, iF.g)(), {
        playerName: mF,
        playerUrlName: LF
      } = (0, oF.v)(), fF = (0, oF.q)(), aF = (0, WF.f)(fF.pathname), VF = aF && ("urlId" in aF ? `urlId:${aF.urlId}` : `name:${aF.lowerCaseName}`), EF = (0, HF.useRef)(VF);
      EF.current = VF;
      const {
        userContext: dF,
        isUserContextUpdating: nF
      } = (0, sF.c)(), BF = (0, HF.useRef)(null), AF = (0, HF.useRef)(null), UF = (0, HF.useRef)(null), eF = (0, HF.useRef)(!1), uF = (0, HF.useRef)(null), Hj = (0, HF.useRef)((0, vF.hc)(Fj)), [oj, vj] = (0, HF.useState)((() => {
        const FF = aF && YF.b.peek(dF, aF);
        return FF ? {
          status: "loaded",
          profile: FF,
          playerKey: VF
        } : {
          status: "loading"
        }
      })), [Wj, tj] = (0, HF.useState)(0);
      (0, HF.useEffect)(OF.g, []), (0, HF.useEffect)((() => {
        cF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), wF.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [fF.key]);
      const Kj = () => {
        const FF = (0, bF.getPreviousLocation)();
        null === FF || FF.startsWith("/play") ? (0, bF.navigateToHomePage)() : pF(-1)
      };
      (0, NF.b)(Kj), (0, HF.useEffect)((() => {
        var FF;
        if (nF) return;
        if (!aF) return void vj({
          status: "notFound",
          playerKey: VF
        });
        const jF = "urlId" in aF && (null === (FF = AF.current) || void 0 === FF ? void 0 : FF.urlId) === aF.urlId && UF.current === dF;
        if (jF && eF.current) return;
        const pF = jF ? null : YF.b.peek(dF, aF);
        let HF = !1;
        const oF = FF => "loaded" === FF.status && (FF.playerKey === VF || "urlId" in aF && FF.profile.urlId === aF.urlId);
        return pF ? (UF.current = dF, eF.current = !1, vj({
          status: "loaded",
          profile: pF,
          playerKey: VF
        }), YF.b.invalidate(aF)) : vj((FF => oF(FF) ? FF : {
          status: "loading"
        })), async function(FF, jF) {
          if ("lowerCaseName" in jF && jF.lowerCaseName.length > KF.g) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await CF.e.getPlayerProfile(FF, jF, gF)
            }
          } catch (pF) {
            return (0, qF.d)(pF) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", pF), {
              status: "failed"
            })
          }
        }(dF, aF).then((FF => {
          HF || ("loaded" === FF.status && (UF.current = dF, eF.current = !0), vj((jF => "failed" === FF.status && oF(jF) ? jF : {
            ...FF,
            playerKey: VF
          })))
        })), () => {
          HF = !0
        }
      }), [nF, VF, dF, Wj]);
      const zj = "loading" === oj.status || oj.playerKey === VF || "loaded" === oj.status && !!aF && "urlId" in aF && oj.profile.urlId === aF.urlId ? oj : {
          status: "loading"
        },
        Cj = "loaded" === zj.status ? zj.profile : null,
        qj = "loading" === zj.status ? null : function(FF) {
          if ("loaded" === FF.status) {
            const {
              profile: jF
            } = FF;
            return (0, zF.T)({
              urlId: jF.urlId,
              name: jF.player.name,
              ranks: jF.player.ranks,
              socialLinks: jF.socialLinks
            })
          }
          return "notFound" === FF.status ? (0, zF._)() : null
        }(zj),
        gj = null !== Cj && void 0 !== Cj && Cj.urlId ? (0, WF.j)({
          urlId: Cj.urlId,
          name: Cj.player.name
        }) : null;
      (0, lF.e)(gj);
      const ij = null !== Cj && void 0 !== Cj && Cj.player.cosmetics.profileEffect ? QF.e[Cj.player.cosmetics.profileEffect] : void 0,
        lj = null !== Cj && !nF && dF.getPlayerName().toLowerCase() === Cj.player.name.toLowerCase(),
        sj = (0, rF.d)(null === Cj || void 0 === Cj ? void 0 : Cj.player.name),
        Zj = lj && dF.playerHasRank("youtuber");
      AF.current = Cj;
      const yj = (0, HF.useCallback)((() => {
          if (!aF) return Promise.resolve(!1);
          YF.b.invalidate(aF);
          const FF = YF.b.get(dF, aF).then((jF => {
            const pF = uF.current;
            return pF && pF !== FF ? pF : EF.current === VF && (eF.current = !0, vj({
              status: "loaded",
              profile: jF,
              playerKey: VF
            }), !0)
          })).catch((jF => {
            console.error("Failed to refresh user profile", jF);
            const pF = uF.current;
            return !(!pF || pF === FF) && pF
          }));
          return uF.current = FF, FF
        }), [VF, dF]),
        Jj = (0, HF.useCallback)((() => {
          var FF;
          const jF = AF.current;
          return !(!jF || null === (FF = BF.current) || void 0 === FF || !FF.isReady()) && (BF.current.setAllCosmetics(jF.player.cosmetics), !0)
        }), []);
      return (0, HF.useEffect)((() => {
        if (!Cj) return;
        let FF, jF = !1;
        const pF = () => {
          jF || Jj() || (FF = setTimeout(pF, 100))
        };
        return pF(), () => {
          jF = !0, clearTimeout(FF)
        }
      }), [Cj, Jj]), (0, TF.jsxs)("div", {
        className: IF()("PlayerProfile", {
          PlayerProfilePortrait: XF
        }),
        children: [qj && (0, TF.jsx)(tF.c, {
          meta: qj
        }), (0, TF.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [ij && (0, TF.jsx)(ij, {}), !ij && (0, TF.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Hj.current})`
            }
          })]
        }), (0, TF.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, TF.jsx)(hF.c, {
            onClick: Kj,
            children: jF("general:back")
          }), Cj && !nF && !lj && PF.featureFlags.useSocialFeatures && (0, TF.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, TF.jsx)(kF.b, {
              playerName: Cj.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === zj.status && (0, TF.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, TF.jsx)(DF.b, {})
        }), ("notFound" === zj.status || "failed" === zj.status) && (0, TF.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, TF.jsx)(MF.e, {
            name: "face-dizzy"
          }), (0, TF.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === zj.status ? jF("socialBar:playerNotFound", {
              playerName: null !== LF && void 0 !== LF ? LF : mF
            }) : jF("playerProfile:loadFailed")
          }), "failed" === zj.status && (0, TF.jsx)(hF.f, {
            onClick: () => {
              tj((FF => FF + 1))
            },
            children: jF("general:tryAgain")
          })]
        }), Cj && (0, TF.jsxs)("div", {
          className: IF()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== jj
          }),
          children: [(0, TF.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, TF.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, TF.jsx)(ZF.d, {
                text: (0, JF.w)(Cj.player.ranks, Cj.player.name, Cj.player.nameColour),
                friendBadgeFor: sj ? Cj.player.name : void 0
              })
            }), (0, TF.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, TF.jsx)(HF.Suspense, {
                fallback: (0, TF.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, TF.jsx)(DF.b, {})
                }),
                children: (0, TF.jsx)(OF.d, {
                  ref: BF,
                  onReady: () => {
                    Jj()
                  }
                })
              })
            })]
          }), (0, TF.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, TF.jsx)(pj, {
              profile: Cj
            }), void 0 !== Cj.playDays && (0, TF.jsx)(GF, {
              playDays: Cj.playDays,
              hidden: !0 === Cj.playDaysHidden,
              extraPlayedDay: lj && void 0 !== Cj.playDaysVisibility ? (0, SF.b)(Cj.player.name) : null,
              savedVisibility: null !== (FF = Cj.playDaysVisibility) && void 0 !== FF ? FF : null,
              userContext: dF,
              onVisibilitySaved: yj
            }, Cj.player.name), !1, (Cj.socialLinks.length > 0 || Zj) && (0, TF.jsx)(xF.b, {
              socialLinks: Cj.socialLinks,
              editable: Zj,
              userContext: dF,
              onLinksUpdated: yj
            }), (0, TF.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, TF.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: jF("homePage:profileReleasedGames")
              }), 0 === Cj.releasedGames.length && (0, TF.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: jF("homePage:profileNoReleasedGames")
              }), Cj.releasedGames.length > 0 && (0, TF.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Cj.releasedGames.map((FF => (0, TF.jsx)(RF.f, {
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
  35926: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => ZF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5796),
      WF = pF(1314),
      tF = pF(1550),
      KF = pF(1665),
      zF = pF(1712),
      CF = pF(1571),
      qF = pF(3700),
      gF = pF(1429);
    const iF = {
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

    function lF(FF) {
      let {
        platform: jF
      } = FF;
      const pF = "youtube" === jF;
      return (0, gF.jsxs)("span", {
        className: oF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: pF
        }),
        children: [pF && (0, gF.jsx)(qF.b, {
          variant: "white"
        }), !pF && (0, gF.jsx)(tF.e, {
          name: iF[jF].icon,
          kit: "brands"
        })]
      })
    }

    function sF(FF) {
      let {
        platform: jF,
        link: pF,
        editable: HF,
        userContext: oF,
        onLinksUpdated: qF
      } = FF;
      const {
        t: sF
      } = (0, WF.C)(), ZF = iF[jF];
      if (!pF && !HF) return null;

      function yF() {
        var FF;
        if (!oF || !qF) return;
        CF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ZF.name
            }
          },
          prefixText: vF.u[jF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === pF || void 0 === pF ? void 0 : pF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: pF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await zF.e.setSocialLink(oF, jF, FF.value) : await zF.e.clearSocialLink(oF, jF), qF()
          } catch (pF) {
            console.error("Failed to update social link", pF), CF.NotificationProvider.showAlertPopup({
              title: pF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (pF) {
        const FF = `@${pF.handle}`;
        return (0, gF.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: ZF.color
          },
          href: pF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, gF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, gF.jsx)(lF, {
              platform: jF
            }), (0, gF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, gF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), HF && (0, gF.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, KF.U)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), yF()
            },
            children: (0, gF.jsx)(tF.e, {
              name: "pen-to-square"
            })
          }), !HF && (0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, gF.jsx)(tF.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, gF.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: ZF.color
        },
        ...(0, KF.U)(),
        onClick: () => {
          yF()
        },
        children: [(0, gF.jsx)(lF, {
          platform: jF
        }), (0, gF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ZF.name
          }), (0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: sF("homePage:profileSocialLinkAdd")
          })]
        }), (0, gF.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, gF.jsx)(tF.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        socialLinks: jF,
        editable: pF = !1,
        userContext: HF,
        onLinksUpdated: oF
      } = FF;
      if (!pF && 0 === jF.length) return null;
      const WF = new Map(jF.map((FF => [FF.platform, FF]))),
        tF = pF ? vF.t : jF.map((FF => FF.platform));
      return (0, gF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, gF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: tF.map((FF => (0, gF.jsx)(sF, {
            platform: FF,
            link: WF.get(FF),
            editable: pF,
            userContext: HF,
            onLinksUpdated: oF
          }, FF)))
        })
      })
    }
  },
  15556: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);