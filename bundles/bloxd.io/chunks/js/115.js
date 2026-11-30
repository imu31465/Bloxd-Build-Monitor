export const id = 115;
export const ids = [115];
export const modules = {
  6007: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => gs
    });
    var Ts = fs(53),
      ws = fs(1685),
      Ds = fs(351),
      Ks = fs(1314),
      ls = fs(1777),
      Fs = fs(1338),
      vs = fs(1704),
      Us = fs(1653),
      Hs = fs(3898);
    const as = {
      retries: 2,
      minTimeout: 2e3
    };
    var Bs = fs(1176),
      Os = fs(1773),
      As = fs(1183),
      Ms = fs(2118),
      ys = fs(1260),
      es = fs(1303),
      ns = fs(5021),
      Ns = fs(1491),
      cs = fs(1602),
      Gs = fs(1672),
      Cs = fs(3830),
      ks = fs(3851),
      hs = fs(6013),
      Zs = fs(3284),
      Ls = fs(1165),
      ds = fs.n(Ls),
      ts = fs(1500),
      rs = fs(6020),
      us = fs(20),
      Is = fs(2147),
      ps = fs(5157),
      xs = fs(2249),
      qs = fs(5139),
      ms = fs(101),
      is = fs(5604),
      Vs = fs(1357);
    const Es = [hs];

    function zs(ss) {
      let {
        icon: Qs,
        label: fs,
        value: Ts
      } = ss;
      return (0, Vs.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Vs.jsx)(ts.e, {
          name: Qs,
          className: "PlayerProfileStatIcon"
        }), (0, Vs.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Vs.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: fs
          }), (0, Vs.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Ts
          })]
        })]
      })
    }

    function Ys(ss) {
      var Qs;
      let {
        profile: fs
      } = ss;
      const {
        t: Ts,
        selectedLanguage: ws
      } = (0, ys.D)();
      let Ks = Ts("homePage:profileUnknown");
      if (fs.lastOnline) {
        const ss = (0, ys.r)(ws.code, "homePage:profileTimeAgo");
        Ks = Ts("homePage:profileTimeAgo", {
          time: (0, Ds.hb)(ss, fs.lastOnline, Date.now())
        })
      }
      let ls = Ts("homePage:profileUnknown");
      fs.accountCreatedAt && (ls = new Date(fs.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Fs = null !== (Qs = fs.matchesPlayed) && void 0 !== Qs ? Qs : 0;
      return (0, Vs.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Vs.jsx)(zs, {
          icon: "hourglass",
          label: Ts("homePage:profileTimePlayed"),
          value: (0, ps.e)(fs.totalPlayMinutes)
        }), (0, Vs.jsx)(zs, {
          icon: "wifi",
          label: Ts("homePage:profileLastOnline"),
          value: Ks
        }), (0, Vs.jsx)(zs, {
          icon: "calendar",
          label: Ts("homePage:profileJoined"),
          value: ls
        }), Fs > 0 && (0, Vs.jsx)(zs, {
          icon: "swords",
          label: Ts("homePage:profileMatchesPlayed"),
          value: Fs.toLocaleString()
        })]
      })
    }

    function gs() {
      const {
        t: ss
      } = (0, ys.D)(), Qs = (0, Gs.useNavigatePreserveSearch)(), fs = (0, Bs.g)(), {
        playerName: hs,
        playerUrlName: Ls
      } = (0, ws.B)(), ps = (0, ws.s)(), zs = (0, Ks.f)(ps.pathname), gs = zs && ("urlId" in zs ? `urlId:${zs.urlId}` : `name:${zs.lowerCaseName}`), bs = (0, Ts.useRef)(gs);
      bs.current = gs;
      const {
        userContext: Ws,
        isUserContextUpdating: Xs
      } = (0, As.e)(), Rs = (0, Ts.useRef)(null), Ps = (0, Ts.useRef)(null), os = (0, Ts.useRef)(null), Ss = (0, Ts.useRef)(!1), sQ = (0, Ts.useRef)((0, Ds.uc)(Es)), [QQ, fQ] = (0, Ts.useState)((() => {
        const ss = zs && ks.b.peek(Ws, zs);
        return ss ? {
          status: "loaded",
          profile: ss,
          playerKey: gs
        } : {
          status: "loading"
        }
      })), [TQ, wQ] = (0, Ts.useState)(0);
      (0, Ts.useEffect)(Cs.f, []), (0, Ts.useEffect)((() => {
        Is.gameBridge.send("leaveGame", {
          reloadPath: null
        }), us.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [ps.key]);
      const DQ = () => {
        const ss = (0, Gs.getPreviousLocation)();
        null === ss || ss.startsWith("/play") ? (0, Gs.navigateToHomePage)() : Qs(-1)
      };
      (0, is.e)(DQ), (0, Ts.useEffect)((() => {
        var ss;
        if (Xs) return;
        if (!zs) return void fQ({
          status: "notFound",
          playerKey: gs
        });
        const Qs = "urlId" in zs && (null === (ss = Ps.current) || void 0 === ss ? void 0 : ss.urlId) === zs.urlId && os.current === Ws;
        if (Qs && Ss.current) return;
        const fs = Qs ? null : ks.b.peek(Ws, zs);
        let Ts = !1;
        const ws = ss => "loaded" === ss.status && (ss.playerKey === gs || "urlId" in zs && ss.profile.urlId === zs.urlId);
        return fs ? (os.current = Ws, Ss.current = !1, fQ({
          status: "loaded",
          profile: fs,
          playerKey: gs
        }), ks.b.invalidate(zs)) : fQ((ss => ws(ss) ? ss : {
          status: "loading"
        })), async function(ss, Qs) {
          if ("lowerCaseName" in Qs && Qs.lowerCaseName.length > Fs.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Us.c.getPlayerProfile(ss, Qs, as)
            }
          } catch (fs) {
            return (0, Hs.e)(fs) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", fs), {
              status: "failed"
            })
          }
        }(Ws, zs).then((ss => {
          Ts || ("loaded" === ss.status && (os.current = Ws, Ss.current = !0), fQ((Qs => "failed" === ss.status && ws(Qs) ? Qs : {
            ...ss,
            playerKey: gs
          })))
        })), () => {
          Ts = !0
        }
      }), [Xs, gs, Ws, TQ]);
      const KQ = "loading" === QQ.status || QQ.playerKey === gs || "loaded" === QQ.status && !!zs && "urlId" in zs && QQ.profile.urlId === zs.urlId ? QQ : {
          status: "loading"
        },
        lQ = "loaded" === KQ.status ? KQ.profile : null,
        FQ = "loading" === KQ.status ? null : function(ss) {
          if ("loaded" === ss.status) {
            const {
              profile: Qs
            } = ss;
            return (0, vs.W)({
              urlId: Qs.urlId,
              name: Qs.player.name,
              ranks: Qs.player.ranks,
              socialLinks: Qs.socialLinks
            })
          }
          return "notFound" === ss.status ? (0, vs.ab)() : null
        }(KQ),
        vQ = null !== lQ && void 0 !== lQ && lQ.urlId ? (0, Ks.i)({
          urlId: lQ.urlId,
          name: lQ.player.name
        }) : null;
      (0, Os.f)(vQ);
      const UQ = null !== lQ && void 0 !== lQ && lQ.player.cosmetics.profileEffect ? Zs.c[lQ.player.cosmetics.profileEffect] : void 0,
        HQ = null !== lQ && !Xs && Ws.getPlayerName().toLowerCase() === lQ.player.name.toLowerCase(),
        aQ = (0, xs.c)(null === lQ || void 0 === lQ ? void 0 : lQ.player.name),
        BQ = HQ && Ws.playerHasRank("youtuber");
      Ps.current = lQ;
      const OQ = (0, Ts.useCallback)((() => {
          zs && (ks.b.invalidate(zs), ks.b.get(Ws, zs).then((ss => {
            bs.current === gs && (Ss.current = !0, fQ({
              status: "loaded",
              profile: ss,
              playerKey: gs
            }))
          })).catch((ss => {
            console.error("Failed to refresh user profile", ss)
          })))
        }), [gs, Ws]),
        AQ = (0, Ts.useCallback)((() => {
          var ss;
          const Qs = Ps.current;
          return !(!Qs || null === (ss = Rs.current) || void 0 === ss || !ss.isReady()) && (Rs.current.setAllCosmetics(Qs.player.cosmetics), !0)
        }), []);
      return (0, Ts.useEffect)((() => {
        if (!lQ) return;
        let ss, Qs = !1;
        const fs = () => {
          Qs || AQ() || (ss = setTimeout(fs, 100))
        };
        return fs(), () => {
          Qs = !0, clearTimeout(ss)
        }
      }), [lQ, AQ]), (0, Vs.jsxs)("div", {
        className: ds()("PlayerProfile", {
          PlayerProfilePortrait: fs
        }),
        children: [FQ && (0, Vs.jsx)(ls.b, {
          meta: FQ
        }), (0, Vs.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [UQ && (0, Vs.jsx)(UQ, {}), !UQ && (0, Vs.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${sQ.current})`
            }
          })]
        }), (0, Vs.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Vs.jsx)(cs.e, {
            onClick: DQ,
            children: ss("general:back")
          }), lQ && !Xs && !HQ && ms.featureFlags.useSocialFeatures && (0, Vs.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Vs.jsx)(qs.b, {
              playerName: lQ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === KQ.status && (0, Vs.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Vs.jsx)(Ns.c, {})
        }), ("notFound" === KQ.status || "failed" === KQ.status) && (0, Vs.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Vs.jsx)(ts.e, {
            name: "face-dizzy"
          }), (0, Vs.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === KQ.status ? ss("socialBar:playerNotFound", {
              playerName: null !== Ls && void 0 !== Ls ? Ls : hs
            }) : ss("playerProfile:loadFailed")
          }), "failed" === KQ.status && (0, Vs.jsx)(cs.h, {
            onClick: () => {
              wQ((ss => ss + 1))
            },
            children: ss("general:tryAgain")
          })]
        }), lQ && (0, Vs.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, Vs.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Vs.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Vs.jsx)(Ms.e, {
                text: (0, es.E)(lQ.player.ranks, lQ.player.name, lQ.player.nameColour),
                friendBadgeFor: aQ ? lQ.player.name : void 0
              })
            }), (0, Vs.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Vs.jsx)(Ts.Suspense, {
                fallback: (0, Vs.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Vs.jsx)(Ns.c, {})
                }),
                children: (0, Vs.jsx)(Cs.b, {
                  ref: Rs,
                  onReady: () => {
                    AQ()
                  }
                })
              })
            })]
          }), (0, Vs.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Vs.jsx)(Ys, {
              profile: lQ
            }), (lQ.socialLinks.length > 0 || BQ) && (0, Vs.jsx)(rs.c, {
              socialLinks: lQ.socialLinks,
              editable: BQ,
              userContext: Ws,
              onLinksUpdated: OQ
            }), (0, Vs.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Vs.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: ss("homePage:profileReleasedGames")
              }), 0 === lQ.releasedGames.length && (0, Vs.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: ss("homePage:profileNoReleasedGames")
              }), lQ.releasedGames.length > 0 && (0, Vs.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: lQ.releasedGames.map((ss => (0, Vs.jsx)(ns.d, {
                  source: {
                    type: "preview",
                    preview: ss
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, ss.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  6020: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5686),
      Ks = fs(1260),
      ls = fs(1500),
      Fs = fs(1602),
      vs = fs(1653),
      Us = fs(1521),
      Hs = fs(3667),
      as = fs(1357);
    const Bs = {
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

    function Os(ss) {
      let {
        platform: Qs
      } = ss;
      const fs = "youtube" === Qs;
      return (0, as.jsxs)("span", {
        className: ws()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: fs
        }),
        children: [fs && (0, as.jsx)(Hs.b, {
          variant: "white"
        }), !fs && (0, as.jsx)(ls.e, {
          name: Bs[Qs].icon,
          kit: "brands"
        })]
      })
    }

    function As(ss) {
      let {
        platform: Qs,
        link: fs,
        editable: Ts,
        userContext: ws,
        onLinksUpdated: Hs
      } = ss;
      const {
        t: As
      } = (0, Ks.D)(), Ms = Bs[Qs];
      if (!fs && !Ts) return null;

      function ys() {
        var ss;
        if (!ws || !Hs) return;
        Us.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ms.name
            }
          },
          prefixText: Ds.x[Qs],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === fs || void 0 === fs ? void 0 : fs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: fs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await vs.c.setSocialLink(ws, Qs, ss.value) : await vs.c.clearSocialLink(ws, Qs), Hs()
          } catch (fs) {
            console.error("Failed to update social link", fs), Us.NotificationProvider.showAlertPopup({
              title: fs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (fs) {
        const ss = `@${fs.handle}`;
        return (0, as.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ms.color
          },
          href: fs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, as.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, as.jsx)(Os, {
              platform: Qs
            }), (0, as.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, as.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), Ts && (0, as.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Fs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), ys()
            },
            children: (0, as.jsx)(ls.e, {
              name: "pen-to-square"
            })
          }), !Ts && (0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, as.jsx)(ls.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, as.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ms.color
        },
        ...(0, Fs.X)(),
        onClick: () => {
          ys()
        },
        children: [(0, as.jsx)(Os, {
          platform: Qs
        }), (0, as.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ms.name
          }), (0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: As("homePage:profileSocialLinkAdd")
          })]
        }), (0, as.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, as.jsx)(ls.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ms(ss) {
      let {
        socialLinks: Qs,
        editable: fs = !1,
        userContext: Ts,
        onLinksUpdated: ws
      } = ss;
      if (!fs && 0 === Qs.length) return null;
      const Ks = new Map(Qs.map((ss => [ss.platform, ss]))),
        ls = fs ? Ds.u : Qs.map((ss => ss.platform));
      return (0, as.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, as.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ls.map((ss => (0, as.jsx)(As, {
            platform: ss,
            link: Ks.get(ss),
            editable: fs,
            userContext: Ts,
            onLinksUpdated: ws
          }, ss)))
        })
      })
    }
  },
  6013: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);