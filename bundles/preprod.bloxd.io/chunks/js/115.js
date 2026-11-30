export const id = 115;
export const ids = [115];
export const modules = {
  6013: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => HC
    });
    var oC = lC(81),
      aC = lC(1767),
      PC = lC(382),
      AC = lC(1363),
      KC = lC(1863),
      LC = lC(1404),
      vC = lC(1795),
      bC = lC(1750),
      cC = lC(3954);
    const hC = {
      retries: 2,
      minTimeout: 2e3
    };
    var kC = lC(1223),
      QC = lC(1859),
      rC = lC(1228),
      yC = lC(2186),
      iC = lC(1312),
      XC = lC(1355),
      RC = lC(5018),
      EC = lC(1572),
      xC = lC(1700),
      nC = lC(1763),
      wC = lC(3894),
      uC = lC(3910),
      jC = lC(6017),
      SC = lC(3360),
      BC = lC(1214),
      sC = lC.n(BC),
      ZC = lC(1581),
      UC = lC(6023),
      TC = lC(22),
      dC = lC(2215),
      MC = lC(5162),
      IC = lC(2321),
      eC = lC(5139),
      qC = lC(125),
      tC = lC(5609),
      FC = lC(1431);
    const JC = [jC];

    function OC(CC) {
      let {
        icon: DC,
        label: lC,
        value: oC
      } = CC;
      return (0, FC.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, FC.jsx)(ZC.b, {
          name: DC,
          className: "PlayerProfileStatIcon"
        }), (0, FC.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, FC.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: lC
          }), (0, FC.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: oC
          })]
        })]
      })
    }

    function VC(CC) {
      var DC;
      let {
        profile: lC
      } = CC;
      const {
        t: oC,
        selectedLanguage: aC
      } = (0, iC.E)();
      let AC = oC("homePage:profileUnknown");
      if (lC.lastOnline) {
        const CC = (0, iC.o)(aC.code, "homePage:profileTimeAgo");
        AC = oC("homePage:profileTimeAgo", {
          time: (0, PC._)(CC, lC.lastOnline, Date.now())
        })
      }
      let KC = oC("homePage:profileUnknown");
      lC.accountCreatedAt && (KC = new Date(lC.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const LC = null !== (DC = lC.matchesPlayed) && void 0 !== DC ? DC : 0;
      return (0, FC.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, FC.jsx)(OC, {
          icon: "hourglass",
          label: oC("homePage:profileTimePlayed"),
          value: (0, MC.c)(lC.totalPlayMinutes)
        }), (0, FC.jsx)(OC, {
          icon: "wifi",
          label: oC("homePage:profileLastOnline"),
          value: AC
        }), (0, FC.jsx)(OC, {
          icon: "calendar",
          label: oC("homePage:profileJoined"),
          value: KC
        }), LC > 0 && (0, FC.jsx)(OC, {
          icon: "swords",
          label: oC("homePage:profileMatchesPlayed"),
          value: LC.toLocaleString()
        })]
      })
    }

    function HC() {
      const {
        t: CC
      } = (0, iC.E)(), DC = (0, nC.useNavigatePreserveSearch)(), lC = (0, kC.g)(), {
        playerName: jC,
        playerUrlName: BC
      } = (0, aC.z)(), MC = (0, aC.r)(), OC = (0, AC.g)(MC.pathname), HC = OC && ("urlId" in OC ? `urlId:${OC.urlId}` : `name:${OC.lowerCaseName}`), WC = (0, oC.useRef)(HC);
      WC.current = HC;
      const {
        userContext: mC,
        isUserContextUpdating: fC
      } = (0, rC.b)(), GC = (0, oC.useRef)(null), gC = (0, oC.useRef)(null), zC = (0, oC.useRef)(null), YC = (0, oC.useRef)(!1), NC = (0, oC.useRef)((0, PC.kc)(JC)), [pC, CD] = (0, oC.useState)((() => {
        const CC = OC && uC.e.peek(mC, OC);
        return CC ? {
          status: "loaded",
          profile: CC,
          playerKey: HC
        } : {
          status: "loading"
        }
      })), [DD, lD] = (0, oC.useState)(0);
      (0, oC.useEffect)(wC.i, []), (0, oC.useEffect)((() => {
        dC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), TC.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [MC.key]);
      const oD = () => {
        const CC = (0, nC.getPreviousLocation)();
        null === CC || CC.startsWith("/play") ? (0, nC.navigateToHomePage)() : DC(-1)
      };
      (0, tC.e)(oD), (0, oC.useEffect)((() => {
        var CC;
        if (fC) return;
        if (!OC) return void CD({
          status: "notFound",
          playerKey: HC
        });
        const DC = "urlId" in OC && (null === (CC = gC.current) || void 0 === CC ? void 0 : CC.urlId) === OC.urlId && zC.current === mC;
        if (DC && YC.current) return;
        const lC = DC ? null : uC.e.peek(mC, OC);
        let oC = !1;
        const aC = CC => "loaded" === CC.status && (CC.playerKey === HC || "urlId" in OC && CC.profile.urlId === OC.urlId);
        return lC ? (zC.current = mC, YC.current = !1, CD({
          status: "loaded",
          profile: lC,
          playerKey: HC
        }), uC.e.invalidate(OC)) : CD((CC => aC(CC) ? CC : {
          status: "loading"
        })), async function(CC, DC) {
          if ("lowerCaseName" in DC && DC.lowerCaseName.length > LC.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await bC.e.getPlayerProfile(CC, DC, hC)
            }
          } catch (lC) {
            return (0, cC.e)(lC) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", lC), {
              status: "failed"
            })
          }
        }(mC, OC).then((CC => {
          oC || ("loaded" === CC.status && (zC.current = mC, YC.current = !0), CD((DC => "failed" === CC.status && aC(DC) ? DC : {
            ...CC,
            playerKey: HC
          })))
        })), () => {
          oC = !0
        }
      }), [fC, HC, mC, DD]);
      const aD = "loading" === pC.status || pC.playerKey === HC || "loaded" === pC.status && !!OC && "urlId" in OC && pC.profile.urlId === OC.urlId ? pC : {
          status: "loading"
        },
        PD = "loaded" === aD.status ? aD.profile : null,
        AD = "loading" === aD.status ? null : function(CC) {
          if ("loaded" === CC.status) {
            const {
              profile: DC
            } = CC;
            return (0, vC.M)({
              urlId: DC.urlId,
              name: DC.player.name,
              ranks: DC.player.ranks,
              socialLinks: DC.socialLinks
            })
          }
          return "notFound" === CC.status ? (0, vC.U)() : null
        }(aD),
        KD = null !== PD && void 0 !== PD && PD.urlId ? (0, AC.k)({
          urlId: PD.urlId,
          name: PD.player.name
        }) : null;
      (0, QC.f)(KD);
      const LD = null !== PD && void 0 !== PD && PD.player.cosmetics.profileEffect ? SC.e[PD.player.cosmetics.profileEffect] : void 0,
        vD = null !== PD && !fC && mC.getPlayerName().toLowerCase() === PD.player.name.toLowerCase(),
        bD = (0, IC.e)(null === PD || void 0 === PD ? void 0 : PD.player.name),
        cD = vD && mC.playerHasRank("youtuber");
      gC.current = PD;
      const hD = (0, oC.useCallback)((() => {
          OC && (uC.e.invalidate(OC), uC.e.get(mC, OC).then((CC => {
            WC.current === HC && (YC.current = !0, CD({
              status: "loaded",
              profile: CC,
              playerKey: HC
            }))
          })).catch((CC => {
            console.error("Failed to refresh user profile", CC)
          })))
        }), [HC, mC]),
        kD = (0, oC.useCallback)((() => {
          var CC;
          const DC = gC.current;
          return !(!DC || null === (CC = GC.current) || void 0 === CC || !CC.isReady()) && (GC.current.setAllCosmetics(DC.player.cosmetics), !0)
        }), []);
      return (0, oC.useEffect)((() => {
        if (!PD) return;
        let CC, DC = !1;
        const lC = () => {
          DC || kD() || (CC = setTimeout(lC, 100))
        };
        return lC(), () => {
          DC = !0, clearTimeout(CC)
        }
      }), [PD, kD]), (0, FC.jsxs)("div", {
        className: sC()("PlayerProfile", {
          PlayerProfilePortrait: lC
        }),
        children: [AD && (0, FC.jsx)(KC.c, {
          meta: AD
        }), (0, FC.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [LD && (0, FC.jsx)(LD, {}), !LD && (0, FC.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${NC.current})`
            }
          })]
        }), (0, FC.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, FC.jsx)(xC.c, {
            onClick: oD,
            children: CC("general:back")
          }), PD && !fC && !vD && qC.featureFlags.useSocialFeatures && (0, FC.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, FC.jsx)(eC.e, {
              playerName: PD.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === aD.status && (0, FC.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, FC.jsx)(EC.e, {})
        }), ("notFound" === aD.status || "failed" === aD.status) && (0, FC.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, FC.jsx)(ZC.b, {
            name: "face-dizzy"
          }), (0, FC.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === aD.status ? CC("socialBar:playerNotFound", {
              playerName: null !== BC && void 0 !== BC ? BC : jC
            }) : CC("playerProfile:loadFailed")
          }), "failed" === aD.status && (0, FC.jsx)(xC.f, {
            onClick: () => {
              lD((CC => CC + 1))
            },
            children: CC("general:tryAgain")
          })]
        }), PD && (0, FC.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, FC.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, FC.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, FC.jsx)(yC.b, {
                text: (0, XC.u)(PD.player.ranks, PD.player.name, PD.player.nameColour),
                friendBadgeFor: bD ? PD.player.name : void 0
              })
            }), (0, FC.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, FC.jsx)(oC.Suspense, {
                fallback: (0, FC.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, FC.jsx)(EC.e, {})
                }),
                children: (0, FC.jsx)(wC.e, {
                  ref: GC,
                  onReady: () => {
                    kD()
                  }
                })
              })
            })]
          }), (0, FC.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, FC.jsx)(VC, {
              profile: PD
            }), (PD.socialLinks.length > 0 || cD) && (0, FC.jsx)(UC.d, {
              socialLinks: PD.socialLinks,
              editable: cD,
              userContext: mC,
              onLinksUpdated: hD
            }), (0, FC.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, FC.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: CC("homePage:profileReleasedGames")
              }), 0 === PD.releasedGames.length && (0, FC.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: CC("homePage:profileNoReleasedGames")
              }), PD.releasedGames.length > 0 && (0, FC.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: PD.releasedGames.map((CC => (0, FC.jsx)(RC.i, {
                  source: {
                    type: "preview",
                    preview: CC
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, CC.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  6023: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => yC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5683),
      AC = lC(1312),
      KC = lC(1581),
      LC = lC(1700),
      vC = lC(1750),
      bC = lC(1607),
      cC = lC(3707),
      hC = lC(1431);
    const kC = {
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

    function QC(CC) {
      let {
        platform: DC
      } = CC;
      const lC = "youtube" === DC;
      return (0, hC.jsxs)("span", {
        className: aC()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: lC
        }),
        children: [lC && (0, hC.jsx)(cC.d, {
          variant: "white"
        }), !lC && (0, hC.jsx)(KC.b, {
          name: kC[DC].icon,
          kit: "brands"
        })]
      })
    }

    function rC(CC) {
      let {
        platform: DC,
        link: lC,
        editable: oC,
        userContext: aC,
        onLinksUpdated: cC
      } = CC;
      const {
        t: rC
      } = (0, AC.E)(), yC = kC[DC];
      if (!lC && !oC) return null;

      function iC() {
        var CC;
        if (!aC || !cC) return;
        bC.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: yC.name
            }
          },
          prefixText: PC.p[DC],
          placeholderText: "playBloxd",
          initialValue: null !== (CC = null === lC || void 0 === lC ? void 0 : lC.handle) && void 0 !== CC ? CC : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: lC ? "general:remove" : void 0
        }).getResult().then((async CC => {
          if ("notificationTornDown" !== CC && null !== CC) try {
            "submit" === CC.type ? await vC.e.setSocialLink(aC, DC, CC.value) : await vC.e.clearSocialLink(aC, DC), cC()
          } catch (lC) {
            console.error("Failed to update social link", lC), bC.NotificationProvider.showAlertPopup({
              title: lC.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (lC) {
        const CC = `@${lC.handle}`;
        return (0, hC.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: yC.color
          },
          href: lC.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, hC.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, hC.jsx)(QC, {
              platform: DC
            }), (0, hC.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, hC.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: CC
              })
            })]
          }), oC && (0, hC.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, LC.V)({
              stopPropagation: !0
            }),
            onClick: CC => {
              CC.stopPropagation(), CC.preventDefault(), iC()
            },
            children: (0, hC.jsx)(KC.b, {
              name: "pen-to-square"
            })
          }), !oC && (0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, hC.jsx)(KC.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, hC.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: yC.color
        },
        ...(0, LC.V)(),
        onClick: () => {
          iC()
        },
        children: [(0, hC.jsx)(QC, {
          platform: DC
        }), (0, hC.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: yC.name
          }), (0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: rC("homePage:profileSocialLinkAdd")
          })]
        }), (0, hC.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, hC.jsx)(KC.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function yC(CC) {
      let {
        socialLinks: DC,
        editable: lC = !1,
        userContext: oC,
        onLinksUpdated: aC
      } = CC;
      if (!lC && 0 === DC.length) return null;
      const AC = new Map(DC.map((CC => [CC.platform, CC]))),
        KC = lC ? PC.n : DC.map((CC => CC.platform));
      return (0, hC.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, hC.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KC.map((CC => (0, hC.jsx)(rC, {
            platform: CC,
            link: AC.get(CC),
            editable: lC,
            userContext: oC,
            onLinksUpdated: aC
          }, CC)))
        })
      })
    }
  },
  6017: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);