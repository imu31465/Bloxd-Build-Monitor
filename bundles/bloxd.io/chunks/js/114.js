export const id = 114;
export const ids = [114];
export const modules = {
  5607: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => DX
    });
    var fX = CX(58),
      aX = CX(1676),
      nX = CX(395),
      AX = CX(1323),
      oX = CX(1781),
      iX = CX(1348),
      LX = CX(1699),
      cX = CX(1649),
      dX = CX(3761);
    const hX = {
      retries: 2,
      minTimeout: 2e3
    };
    var PX = CX(1200),
      GX = CX(1775),
      NX = CX(1213),
      eX = CX(2113),
      bX = CX(1275),
      QX = CX(1314),
      TX = CX(4726),
      uX = CX(1479),
      jX = CX(1590),
      SX = CX(1665),
      zX = CX(3717),
      WX = CX(3729),
      ZX = CX(5615),
      JX = CX(3093),
      pX = CX(1189),
      BX = CX.n(pX),
      VX = CX(1482),
      MX = CX(5623),
      UX = CX(23),
      FX = CX(2140),
      xX = CX(4846),
      yX = CX(2252),
      kX = CX(4829),
      mX = CX(104),
      vX = CX(5248),
      KX = CX(1373);
    const qX = [ZX];

    function lX(XX) {
      let {
        icon: RX,
        label: CX,
        value: fX
      } = XX;
      return (0, KX.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, KX.jsx)(VX.c, {
          name: RX,
          className: "PlayerProfileStatIcon"
        }), (0, KX.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, KX.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: CX
          }), (0, KX.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: fX
          })]
        })]
      })
    }

    function YX(XX) {
      let {
        profile: RX
      } = XX;
      const {
        t: CX,
        selectedLanguage: fX
      } = (0, bX.E)();
      let aX = CX("homePage:profileUnknown");
      if (RX.lastOnline) {
        const XX = (0, bX.p)(fX.code, "homePage:profileTimeAgo");
        aX = CX("homePage:profileTimeAgo", {
          time: (0, nX.qb)(XX, RX.lastOnline, Date.now())
        })
      }
      let AX = CX("homePage:profileUnknown");
      return RX.accountCreatedAt && (AX = new Date(RX.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })), (0, KX.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, KX.jsx)(lX, {
          icon: "hourglass",
          label: CX("homePage:profileTimePlayed"),
          value: (0, xX.b)(RX.totalPlayMinutes)
        }), (0, KX.jsx)(lX, {
          icon: "wifi",
          label: CX("homePage:profileLastOnline"),
          value: aX
        }), (0, KX.jsx)(lX, {
          icon: "calendar",
          label: CX("homePage:profileJoined"),
          value: AX
        })]
      })
    }

    function DX() {
      const {
        t: XX
      } = (0, bX.E)(), RX = (0, SX.useNavigatePreserveSearch)(), CX = (0, PX.i)(), {
        playerName: ZX,
        playerUrlName: pX
      } = (0, aX.x)(), xX = (0, aX.r)(), lX = (0, AX.f)(xX.pathname), DX = lX && ("urlId" in lX ? `urlId:${lX.urlId}` : `name:${lX.lowerCaseName}`), IX = (0, fX.useRef)(DX);
      IX.current = DX;
      const {
        userContext: wX,
        isUserContextUpdating: HX
      } = (0, NX.e)(), sX = (0, fX.useRef)(null), OX = (0, fX.useRef)(null), gX = (0, fX.useRef)(null), EX = (0, fX.useRef)(!1), tX = (0, fX.useRef)((0, nX.uc)(qX)), [rX, XR] = (0, fX.useState)((() => {
        const XX = lX && WX.b.peek(wX, lX);
        return XX ? {
          status: "loaded",
          profile: XX,
          playerKey: DX
        } : {
          status: "loading"
        }
      })), [RR, CR] = (0, fX.useState)(0);
      (0, fX.useEffect)(zX.f, []), (0, fX.useEffect)((() => {
        FX.gameBridge.send("leaveGame", {
          reloadPath: null
        }), UX.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [xX.key]);
      const fR = () => {
        const XX = (0, SX.getPreviousLocation)();
        null === XX || XX.startsWith("/play") ? (0, SX.navigateToHomePage)() : RX(-1)
      };
      (0, vX.b)(fR), (0, fX.useEffect)((() => {
        var XX;
        if (HX) return;
        if (!lX) return void XR({
          status: "notFound",
          playerKey: DX
        });
        const RX = "urlId" in lX && (null === (XX = OX.current) || void 0 === XX ? void 0 : XX.urlId) === lX.urlId && gX.current === wX;
        if (RX && EX.current) return;
        const CX = RX ? null : WX.b.peek(wX, lX);
        let fX = !1;
        const aX = XX => "loaded" === XX.status && (XX.playerKey === DX || "urlId" in lX && XX.profile.urlId === lX.urlId);
        return CX ? (gX.current = wX, EX.current = !1, XR({
          status: "loaded",
          profile: CX,
          playerKey: DX
        }), WX.b.invalidate(lX)) : XR((XX => aX(XX) ? XX : {
          status: "loading"
        })), async function(XX, RX) {
          if ("lowerCaseName" in RX && RX.lowerCaseName.length > iX.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await cX.b.getPlayerProfile(XX, RX, hX)
            }
          } catch (CX) {
            return (0, dX.e)(CX) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", CX), {
              status: "failed"
            })
          }
        }(wX, lX).then((XX => {
          fX || ("loaded" === XX.status && (gX.current = wX, EX.current = !0), XR((RX => "failed" === XX.status && aX(RX) ? RX : {
            ...XX,
            playerKey: DX
          })))
        })), () => {
          fX = !0
        }
      }), [HX, DX, wX, RR]);
      const aR = "loading" === rX.status || rX.playerKey === DX || "loaded" === rX.status && !!lX && "urlId" in lX && rX.profile.urlId === lX.urlId ? rX : {
          status: "loading"
        },
        nR = "loaded" === aR.status ? aR.profile : null,
        AR = "loading" === aR.status ? null : function(XX) {
          if ("loaded" === XX.status) {
            const {
              profile: RX
            } = XX;
            return (0, LX.W)({
              urlId: RX.urlId,
              name: RX.player.name,
              ranks: RX.player.ranks,
              socialLinks: RX.socialLinks
            })
          }
          return "notFound" === XX.status ? (0, LX.hb)() : null
        }(aR),
        oR = null !== nR && void 0 !== nR && nR.urlId ? (0, AX.i)({
          urlId: nR.urlId,
          name: nR.player.name
        }) : null;
      (0, GX.h)(oR);
      const iR = null !== nR && void 0 !== nR && nR.player.cosmetics.profileEffect ? JX.e[nR.player.cosmetics.profileEffect] : void 0,
        LR = null !== nR && !HX && wX.getPlayerName().toLowerCase() === nR.player.name.toLowerCase(),
        cR = (0, yX.b)(null === nR || void 0 === nR ? void 0 : nR.player.name),
        dR = LR && wX.playerHasRank("youtuber");
      OX.current = nR;
      const hR = (0, fX.useCallback)((() => {
          lX && (WX.b.invalidate(lX), WX.b.get(wX, lX).then((XX => {
            IX.current === DX && (EX.current = !0, XR({
              status: "loaded",
              profile: XX,
              playerKey: DX
            }))
          })).catch((XX => {
            console.error("Failed to refresh user profile", XX)
          })))
        }), [DX, wX]),
        PR = (0, fX.useCallback)((() => {
          var XX;
          const RX = OX.current;
          return !(!RX || null === (XX = sX.current) || void 0 === XX || !XX.isReady()) && (sX.current.setAllCosmetics(RX.player.cosmetics), !0)
        }), []);
      return (0, fX.useEffect)((() => {
        if (!nR) return;
        let XX, RX = !1;
        const CX = () => {
          RX || PR() || (XX = setTimeout(CX, 100))
        };
        return CX(), () => {
          RX = !0, clearTimeout(XX)
        }
      }), [nR, PR]), (0, KX.jsxs)("div", {
        className: BX()("PlayerProfile", {
          PlayerProfilePortrait: CX
        }),
        children: [AR && (0, KX.jsx)(oX.d, {
          meta: AR
        }), (0, KX.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [iR && (0, KX.jsx)(iR, {}), !iR && (0, KX.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${tX.current})`
            }
          })]
        }), (0, KX.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, KX.jsx)(jX.b, {
            onClick: fR,
            children: XX("general:back")
          }), nR && !HX && !LR && mX.featureFlags.useSocialFeatures && (0, KX.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, KX.jsx)(kX.b, {
              playerName: nR.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === aR.status && (0, KX.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, KX.jsx)(uX.c, {})
        }), ("notFound" === aR.status || "failed" === aR.status) && (0, KX.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, KX.jsx)(VX.c, {
            name: "face-dizzy"
          }), (0, KX.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === aR.status ? XX("socialBar:playerNotFound", {
              playerName: null !== pX && void 0 !== pX ? pX : ZX
            }) : XX("playerProfile:loadFailed")
          }), "failed" === aR.status && (0, KX.jsx)(jX.d, {
            onClick: () => {
              CR((XX => XX + 1))
            },
            children: XX("general:tryAgain")
          })]
        }), nR && (0, KX.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, KX.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, KX.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, KX.jsx)(eX.e, {
                text: (0, QX.t)(nR.player.ranks, nR.player.name, nR.player.nameColour),
                friendBadgeFor: cR ? nR.player.name : void 0
              })
            }), (0, KX.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, KX.jsx)(fX.Suspense, {
                fallback: (0, KX.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, KX.jsx)(uX.c, {})
                }),
                children: (0, KX.jsx)(zX.b, {
                  ref: sX,
                  onReady: () => {
                    PR()
                  }
                })
              })
            })]
          }), (0, KX.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, KX.jsx)(YX, {
              profile: nR
            }), (nR.socialLinks.length > 0 || dR) && (0, KX.jsx)(MX.c, {
              socialLinks: nR.socialLinks,
              editable: dR,
              userContext: wX,
              onLinksUpdated: hR
            }), (0, KX.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, KX.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: XX("homePage:profileReleasedGames")
              }), 0 === nR.releasedGames.length && (0, KX.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: XX("homePage:profileNoReleasedGames")
              }), nR.releasedGames.length > 0 && (0, KX.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: nR.releasedGames.map((XX => (0, KX.jsx)(TX.f, {
                  source: {
                    type: "preview",
                    preview: XX
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, XX.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  5623: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5326),
      AX = CX(1275),
      oX = CX(1482),
      iX = CX(1590),
      LX = CX(1649),
      cX = CX(1503),
      dX = CX(3589),
      hX = CX(1373);
    const PX = {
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

    function GX(XX) {
      let {
        platform: RX
      } = XX;
      const CX = "youtube" === RX;
      return (0, hX.jsxs)("span", {
        className: aX()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: CX
        }),
        children: [CX && (0, hX.jsx)(dX.e, {
          variant: "white"
        }), !CX && (0, hX.jsx)(oX.c, {
          name: PX[RX].icon,
          kit: "brands"
        })]
      })
    }

    function NX(XX) {
      let {
        platform: RX,
        link: CX,
        editable: fX,
        userContext: aX,
        onLinksUpdated: dX
      } = XX;
      const {
        t: NX
      } = (0, AX.E)(), eX = PX[RX];
      if (!CX && !fX) return null;

      function bX() {
        var XX;
        if (!aX || !dX) return;
        cX.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: eX.name
            }
          },
          prefixText: nX.y[RX],
          placeholderText: "playBloxd",
          initialValue: null !== (XX = null === CX || void 0 === CX ? void 0 : CX.handle) && void 0 !== XX ? XX : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: CX ? "general:remove" : void 0
        }).getResult().then((async XX => {
          if ("notificationTornDown" !== XX && null !== XX) try {
            "submit" === XX.type ? await LX.b.setSocialLink(aX, RX, XX.value) : await LX.b.clearSocialLink(aX, RX), dX()
          } catch (CX) {
            console.error("Failed to update social link", CX), cX.NotificationProvider.showAlertPopup({
              title: CX.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (CX) {
        const XX = `@${CX.handle}`;
        return (0, hX.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: eX.color
          },
          href: CX.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, hX.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, hX.jsx)(GX, {
              platform: RX
            }), (0, hX.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, hX.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: XX
              })
            })]
          }), fX && (0, hX.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, iX.X)({
              stopPropagation: !0
            }),
            onClick: XX => {
              XX.stopPropagation(), XX.preventDefault(), bX()
            },
            children: (0, hX.jsx)(oX.c, {
              name: "pen-to-square"
            })
          }), !fX && (0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, hX.jsx)(oX.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, hX.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: eX.color
        },
        ...(0, iX.X)(),
        onClick: () => {
          bX()
        },
        children: [(0, hX.jsx)(GX, {
          platform: RX
        }), (0, hX.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: eX.name
          }), (0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: NX("homePage:profileSocialLinkAdd")
          })]
        }), (0, hX.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, hX.jsx)(oX.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function eX(XX) {
      let {
        socialLinks: RX,
        editable: CX = !1,
        userContext: fX,
        onLinksUpdated: aX
      } = XX;
      if (!CX && 0 === RX.length) return null;
      const AX = new Map(RX.map((XX => [XX.platform, XX]))),
        oX = CX ? nX.u : RX.map((XX => XX.platform));
      return (0, hX.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, hX.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: oX.map((XX => (0, hX.jsx)(NX, {
            platform: XX,
            link: AX.get(XX),
            editable: CX,
            userContext: fX,
            onLinksUpdated: aX
          }, XX)))
        })
      })
    }
  },
  5615: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);