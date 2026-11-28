export const id = 114;
export const ids = [114];
export const modules = {
  5749: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => yJ
    });
    var eJ = cJ(45),
      sJ = cJ(1623),
      nJ = cJ(378),
      WJ = cJ(1259),
      PJ = cJ(1725),
      xJ = cJ(1297),
      FJ = cJ(1646),
      iJ = cJ(1591),
      hJ = cJ(3844);
    const SJ = {
      retries: 2,
      minTimeout: 2e3
    };
    var RJ = cJ(1125),
      CJ = cJ(1722),
      tJ = cJ(1138),
      gJ = cJ(2046),
      pJ = cJ(1201),
      qJ = cJ(1247),
      jJ = cJ(4820),
      IJ = cJ(1400),
      wJ = cJ(1536),
      LJ = cJ(1610),
      AJ = cJ(3788),
      bJ = cJ(3806),
      EJ = cJ(5757),
      HJ = cJ(3105),
      aJ = cJ(1116),
      vJ = cJ.n(aJ),
      zJ = cJ(1409),
      QJ = cJ(5760),
      VJ = cJ(16),
      GJ = cJ(2085),
      kJ = cJ(4946),
      dJ = cJ(2187),
      MJ = cJ(4917),
      YJ = cJ(80),
      uJ = cJ(5369),
      OJ = cJ(1317);
    const KJ = [EJ];

    function lJ(JJ) {
      let {
        icon: ZJ,
        label: cJ,
        value: eJ
      } = JJ;
      return (0, OJ.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, OJ.jsx)(zJ.e, {
          name: ZJ,
          className: "PlayerProfileStatIcon"
        }), (0, OJ.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, OJ.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: cJ
          }), (0, OJ.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: eJ
          })]
        })]
      })
    }

    function NJ(JJ) {
      let {
        profile: ZJ
      } = JJ;
      const {
        t: cJ,
        selectedLanguage: eJ
      } = (0, pJ.y)();
      let sJ = cJ("homePage:profileUnknown");
      if (ZJ.lastOnline) {
        const JJ = (0, pJ.l)(eJ.code, "homePage:profileTimeAgo");
        sJ = cJ("homePage:profileTimeAgo", {
          time: (0, nJ.fb)(JJ, ZJ.lastOnline, Date.now())
        })
      }
      let WJ = cJ("homePage:profileUnknown");
      return ZJ.accountCreatedAt && (WJ = new Date(ZJ.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })), (0, OJ.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, OJ.jsx)(lJ, {
          icon: "hourglass",
          label: cJ("homePage:profileTimePlayed"),
          value: (0, kJ.e)(ZJ.totalPlayMinutes)
        }), (0, OJ.jsx)(lJ, {
          icon: "wifi",
          label: cJ("homePage:profileLastOnline"),
          value: sJ
        }), (0, OJ.jsx)(lJ, {
          icon: "calendar",
          label: cJ("homePage:profileJoined"),
          value: WJ
        })]
      })
    }

    function yJ() {
      const {
        t: JJ
      } = (0, pJ.y)(), ZJ = (0, LJ.useNavigatePreserveSearch)(), cJ = (0, RJ.i)(), {
        playerName: EJ,
        playerUrlName: aJ
      } = (0, sJ.y)(), kJ = (0, sJ.q)(), lJ = (0, WJ.f)(kJ.pathname), yJ = lJ && ("urlId" in lJ ? `urlId:${lJ.urlId}` : `name:${lJ.lowerCaseName}`), DJ = (0, eJ.useRef)(yJ);
      DJ.current = yJ;
      const {
        userContext: BJ,
        isUserContextUpdating: rJ
      } = (0, tJ.b)(), mJ = (0, eJ.useRef)(null), fJ = (0, eJ.useRef)(null), XJ = (0, eJ.useRef)(null), UJ = (0, eJ.useRef)(!1), TJ = (0, eJ.useRef)((0, nJ.qc)(KJ)), [oJ, JZ] = (0, eJ.useState)((() => {
        const JJ = lJ && bJ.d.peek(BJ, lJ);
        return JJ ? {
          status: "loaded",
          profile: JJ,
          playerKey: yJ
        } : {
          status: "loading"
        }
      })), [ZZ, cZ] = (0, eJ.useState)(0);
      (0, eJ.useEffect)(AJ.h, []), (0, eJ.useEffect)((() => {
        GJ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), VJ.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [kJ.key]);
      const eZ = () => {
        const JJ = (0, LJ.getPreviousLocation)();
        null === JJ || JJ.startsWith("/play") ? (0, LJ.navigateToHomePage)() : ZJ(-1)
      };
      (0, uJ.c)(eZ), (0, eJ.useEffect)((() => {
        var JJ;
        if (rJ) return;
        if (!lJ) return void JZ({
          status: "notFound",
          playerKey: yJ
        });
        const ZJ = "urlId" in lJ && (null === (JJ = fJ.current) || void 0 === JJ ? void 0 : JJ.urlId) === lJ.urlId && XJ.current === BJ;
        if (ZJ && UJ.current) return;
        const cJ = ZJ ? null : bJ.d.peek(BJ, lJ);
        let eJ = !1;
        const sJ = JJ => "loaded" === JJ.status && (JJ.playerKey === yJ || "urlId" in lJ && JJ.profile.urlId === lJ.urlId);
        return cJ ? (XJ.current = BJ, UJ.current = !1, JZ({
          status: "loaded",
          profile: cJ,
          playerKey: yJ
        }), bJ.d.invalidate(lJ)) : JZ((JJ => sJ(JJ) ? JJ : {
          status: "loading"
        })), async function(JJ, ZJ) {
          if ("lowerCaseName" in ZJ && ZJ.lowerCaseName.length > xJ.l) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await iJ.b.getPlayerProfile(JJ, ZJ, SJ)
            }
          } catch (cJ) {
            return (0, hJ.b)(cJ) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", cJ), {
              status: "failed"
            })
          }
        }(BJ, lJ).then((JJ => {
          eJ || ("loaded" === JJ.status && (XJ.current = BJ, UJ.current = !0), JZ((ZJ => "failed" === JJ.status && sJ(ZJ) ? ZJ : {
            ...JJ,
            playerKey: yJ
          })))
        })), () => {
          eJ = !0
        }
      }), [rJ, yJ, BJ, ZZ]);
      const sZ = "loading" === oJ.status || oJ.playerKey === yJ || "loaded" === oJ.status && !!lJ && "urlId" in lJ && oJ.profile.urlId === lJ.urlId ? oJ : {
          status: "loading"
        },
        nZ = "loaded" === sZ.status ? sZ.profile : null,
        WZ = "loading" === sZ.status ? null : function(JJ) {
          if ("loaded" === JJ.status) {
            const {
              profile: ZJ
            } = JJ;
            return (0, FJ.O)({
              urlId: ZJ.urlId,
              name: ZJ.player.name,
              ranks: ZJ.player.ranks,
              socialLinks: ZJ.socialLinks
            })
          }
          return "notFound" === JJ.status ? (0, FJ.X)() : null
        }(sZ),
        PZ = null !== nZ && void 0 !== nZ && nZ.urlId ? (0, WJ.h)({
          urlId: nZ.urlId,
          name: nZ.player.name
        }) : null;
      (0, CJ.e)(PZ);
      const xZ = null !== nZ && void 0 !== nZ && nZ.player.cosmetics.profileEffect ? HJ.g[nZ.player.cosmetics.profileEffect] : void 0,
        FZ = null !== nZ && !rJ && BJ.getPlayerName().toLowerCase() === nZ.player.name.toLowerCase(),
        iZ = (0, dJ.c)(null === nZ || void 0 === nZ ? void 0 : nZ.player.name),
        hZ = FZ && BJ.playerHasRank("youtuber");
      fJ.current = nZ;
      const SZ = (0, eJ.useCallback)((() => {
          lJ && (bJ.d.invalidate(lJ), bJ.d.get(BJ, lJ).then((JJ => {
            DJ.current === yJ && (UJ.current = !0, JZ({
              status: "loaded",
              profile: JJ,
              playerKey: yJ
            }))
          })).catch((JJ => {
            console.error("Failed to refresh user profile", JJ)
          })))
        }), [yJ, BJ]),
        RZ = (0, eJ.useCallback)((() => {
          var JJ;
          const ZJ = fJ.current;
          return !(!ZJ || null === (JJ = mJ.current) || void 0 === JJ || !JJ.isReady()) && (mJ.current.setAllCosmetics(ZJ.player.cosmetics), !0)
        }), []);
      return (0, eJ.useEffect)((() => {
        if (!nZ) return;
        let JJ, ZJ = !1;
        const cJ = () => {
          ZJ || RZ() || (JJ = setTimeout(cJ, 100))
        };
        return cJ(), () => {
          ZJ = !0, clearTimeout(JJ)
        }
      }), [nZ, RZ]), (0, OJ.jsxs)("div", {
        className: vJ()("PlayerProfile", {
          PlayerProfilePortrait: cJ
        }),
        children: [WZ && (0, OJ.jsx)(PJ.d, {
          meta: WZ
        }), (0, OJ.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [xZ && (0, OJ.jsx)(xZ, {}), !xZ && (0, OJ.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${TJ.current})`
            }
          })]
        }), (0, OJ.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, OJ.jsx)(wJ.c, {
            onClick: eZ,
            children: JJ("general:back")
          }), nZ && !rJ && !FZ && YJ.featureFlags.useSocialFeatures && (0, OJ.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, OJ.jsx)(MJ.c, {
              playerName: nZ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === sZ.status && (0, OJ.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, OJ.jsx)(IJ.d, {})
        }), ("notFound" === sZ.status || "failed" === sZ.status) && (0, OJ.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, OJ.jsx)(zJ.e, {
            name: "face-dizzy"
          }), (0, OJ.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === sZ.status ? JJ("socialBar:playerNotFound", {
              playerName: null !== aJ && void 0 !== aJ ? aJ : EJ
            }) : JJ("playerProfile:loadFailed")
          }), "failed" === sZ.status && (0, OJ.jsx)(wJ.e, {
            onClick: () => {
              cZ((JJ => JJ + 1))
            },
            children: JJ("general:tryAgain")
          })]
        }), nZ && (0, OJ.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, OJ.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, OJ.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, OJ.jsx)(gJ.b, {
                text: (0, qJ.s)(nZ.player.ranks, nZ.player.name, nZ.player.nameColour),
                friendBadgeFor: iZ ? nZ.player.name : void 0
              })
            }), (0, OJ.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, OJ.jsx)(eJ.Suspense, {
                fallback: (0, OJ.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, OJ.jsx)(IJ.d, {})
                }),
                children: (0, OJ.jsx)(AJ.d, {
                  ref: mJ,
                  onReady: () => {
                    RZ()
                  }
                })
              })
            })]
          }), (0, OJ.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, OJ.jsx)(NJ, {
              profile: nZ
            }), (nZ.socialLinks.length > 0 || hZ) && (0, OJ.jsx)(QJ.d, {
              socialLinks: nZ.socialLinks,
              editable: hZ,
              userContext: BJ,
              onLinksUpdated: SZ
            }), (0, OJ.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, OJ.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: JJ("homePage:profileReleasedGames")
              }), 0 === nZ.releasedGames.length && (0, OJ.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: JJ("homePage:profileNoReleasedGames")
              }), nZ.releasedGames.length > 0 && (0, OJ.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: nZ.releasedGames.map((JJ => (0, OJ.jsx)(jJ.h, {
                  source: {
                    type: "preview",
                    preview: JJ
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, JJ.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  5760: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => gJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5451),
      WJ = cJ(1201),
      PJ = cJ(1409),
      xJ = cJ(1536),
      FJ = cJ(1591),
      iJ = cJ(1427),
      hJ = cJ(3629),
      SJ = cJ(1317);
    const RJ = {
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

    function CJ(JJ) {
      let {
        platform: ZJ
      } = JJ;
      const cJ = "youtube" === ZJ;
      return (0, SJ.jsxs)("span", {
        className: sJ()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: cJ
        }),
        children: [cJ && (0, SJ.jsx)(hJ.d, {
          variant: "white"
        }), !cJ && (0, SJ.jsx)(PJ.e, {
          name: RJ[ZJ].icon,
          kit: "brands"
        })]
      })
    }

    function tJ(JJ) {
      let {
        platform: ZJ,
        link: cJ,
        editable: eJ,
        userContext: sJ,
        onLinksUpdated: hJ
      } = JJ;
      const {
        t: tJ
      } = (0, WJ.y)(), gJ = RJ[ZJ];
      if (!cJ && !eJ) return null;

      function pJ() {
        var JJ;
        if (!sJ || !hJ) return;
        iJ.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gJ.name
            }
          },
          prefixText: nJ.z[ZJ],
          placeholderText: "playBloxd",
          initialValue: null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.handle) && void 0 !== JJ ? JJ : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: cJ ? "general:remove" : void 0
        }).getResult().then((async JJ => {
          if ("notificationTornDown" !== JJ && null !== JJ) try {
            "submit" === JJ.type ? await FJ.b.setSocialLink(sJ, ZJ, JJ.value) : await FJ.b.clearSocialLink(sJ, ZJ), hJ()
          } catch (cJ) {
            console.error("Failed to update social link", cJ), iJ.NotificationProvider.showAlertPopup({
              title: cJ.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (cJ) {
        const JJ = `@${cJ.handle}`;
        return (0, SJ.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: gJ.color
          },
          href: cJ.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, SJ.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, SJ.jsx)(CJ, {
              platform: ZJ
            }), (0, SJ.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, SJ.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: JJ
              })
            })]
          }), eJ && (0, SJ.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, xJ.cb)({
              stopPropagation: !0
            }),
            onClick: JJ => {
              JJ.stopPropagation(), JJ.preventDefault(), pJ()
            },
            children: (0, SJ.jsx)(PJ.e, {
              name: "pen-to-square"
            })
          }), !eJ && (0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, SJ.jsx)(PJ.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, SJ.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: gJ.color
        },
        ...(0, xJ.cb)(),
        onClick: () => {
          pJ()
        },
        children: [(0, SJ.jsx)(CJ, {
          platform: ZJ
        }), (0, SJ.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gJ.name
          }), (0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tJ("homePage:profileSocialLinkAdd")
          })]
        }), (0, SJ.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, SJ.jsx)(PJ.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gJ(JJ) {
      let {
        socialLinks: ZJ,
        editable: cJ = !1,
        userContext: eJ,
        onLinksUpdated: sJ
      } = JJ;
      if (!cJ && 0 === ZJ.length) return null;
      const WJ = new Map(ZJ.map((JJ => [JJ.platform, JJ]))),
        PJ = cJ ? nJ.v : ZJ.map((JJ => JJ.platform));
      return (0, SJ.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, SJ.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: PJ.map((JJ => (0, SJ.jsx)(tJ, {
            platform: JJ,
            link: WJ.get(JJ),
            editable: cJ,
            userContext: eJ,
            onLinksUpdated: sJ
          }, JJ)))
        })
      })
    }
  },
  5757: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);