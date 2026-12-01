export const id = 115;
export const ids = [115];
export const modules = {
  6048: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Lx
    });
    var rx = Ox(64),
      Kx = Ox(1857),
      hx = Ox(409),
      cx = Ox(1416),
      Jx = Ox(1948),
      tx = Ox(1452),
      Sx = Ox(1881),
      Dx = Ox(1824),
      ox = Ox(3991);
    const ix = {
      retries: 2,
      minTimeout: 2e3
    };
    var Xx = Ox(1281),
      Ix = Ox(1945),
      jx = Ox(1289),
      Nx = Ox(2290),
      Ax = Ox(1360),
      fx = Ox(1399),
      Tx = Ox(5064),
      ax = Ox(1636),
      Px = Ox(1778),
      zx = Ox(1844),
      Wx = Ox(3926),
      Yx = Ox(3947),
      Fx = Ox(6055),
      ux = Ox(3410),
      dx = Ox(1271),
      Gx = Ox.n(dx),
      bx = Ox(1641),
      Mx = Ox(6062),
      Qx = Ox(17),
      mx = Ox(2318),
      sx = Ox(5206),
      nx = Ox(2419),
      lx = Ox(5184),
      ex = Ox(99),
      px = Ox(5654),
      Ex = Ox(1484);
    const Rx = [Fx];

    function Ux(xx) {
      let {
        icon: Hx,
        label: Ox,
        value: rx
      } = xx;
      return (0, Ex.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Ex.jsx)(bx.e, {
          name: Hx,
          className: "PlayerProfileStatIcon"
        }), (0, Ex.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Ex.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Ox
          }), (0, Ex.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: rx
          })]
        })]
      })
    }

    function qx(xx) {
      var Hx;
      let {
        profile: Ox
      } = xx;
      const {
        t: rx,
        selectedLanguage: Kx
      } = (0, Ax.D)();
      let cx = rx("homePage:profileUnknown");
      if (Ox.lastOnline) {
        const xx = (0, Ax.p)(Kx.code, "homePage:profileTimeAgo");
        cx = rx("homePage:profileTimeAgo", {
          time: (0, hx.ab)(xx, Ox.lastOnline, Date.now())
        })
      }
      let Jx = rx("homePage:profileUnknown");
      Ox.accountCreatedAt && (Jx = new Date(Ox.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const tx = null !== (Hx = Ox.matchesPlayed) && void 0 !== Hx ? Hx : 0;
      return (0, Ex.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Ex.jsx)(Ux, {
          icon: "hourglass",
          label: rx("homePage:profileTimePlayed"),
          value: (0, sx.c)(Ox.totalPlayMinutes)
        }), (0, Ex.jsx)(Ux, {
          icon: "wifi",
          label: rx("homePage:profileLastOnline"),
          value: cx
        }), (0, Ex.jsx)(Ux, {
          icon: "calendar",
          label: rx("homePage:profileJoined"),
          value: Jx
        }), tx > 0 && (0, Ex.jsx)(Ux, {
          icon: "swords",
          label: rx("homePage:profileMatchesPlayed"),
          value: tx.toLocaleString()
        })]
      })
    }

    function Lx() {
      const {
        t: xx
      } = (0, Ax.D)(), Hx = (0, zx.useNavigatePreserveSearch)(), Ox = (0, Xx.i)(), {
        playerName: Fx,
        playerUrlName: dx
      } = (0, Kx.C)(), sx = (0, Kx.x)(), Ux = (0, cx.d)(sx.pathname), Lx = Ux && ("urlId" in Ux ? `urlId:${Ux.urlId}` : `name:${Ux.lowerCaseName}`), Vx = (0, rx.useRef)(Lx);
      Vx.current = Lx;
      const {
        userContext: wx,
        isUserContextUpdating: Bx
      } = (0, jx.b)(), Zx = (0, rx.useRef)(null), gx = (0, rx.useRef)(null), Cx = (0, rx.useRef)(null), kx = (0, rx.useRef)(!1), yx = (0, rx.useRef)((0, hx.hc)(Rx)), [vx, xH] = (0, rx.useState)((() => {
        const xx = Ux && Yx.e.peek(wx, Ux);
        return xx ? {
          status: "loaded",
          profile: xx,
          playerKey: Lx
        } : {
          status: "loading"
        }
      })), [HH, OH] = (0, rx.useState)(0);
      (0, rx.useEffect)(Wx.e, []), (0, rx.useEffect)((() => {
        mx.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Qx.b.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [sx.key]);
      const rH = () => {
        const xx = (0, zx.getPreviousLocation)();
        null === xx || xx.startsWith("/play") ? (0, zx.navigateToHomePage)() : Hx(-1)
      };
      (0, px.c)(rH), (0, rx.useEffect)((() => {
        var xx;
        if (Bx) return;
        if (!Ux) return void xH({
          status: "notFound",
          playerKey: Lx
        });
        const Hx = "urlId" in Ux && (null === (xx = gx.current) || void 0 === xx ? void 0 : xx.urlId) === Ux.urlId && Cx.current === wx;
        if (Hx && kx.current) return;
        const Ox = Hx ? null : Yx.e.peek(wx, Ux);
        let rx = !1;
        const Kx = xx => "loaded" === xx.status && (xx.playerKey === Lx || "urlId" in Ux && xx.profile.urlId === Ux.urlId);
        return Ox ? (Cx.current = wx, kx.current = !1, xH({
          status: "loaded",
          profile: Ox,
          playerKey: Lx
        }), Yx.e.invalidate(Ux)) : xH((xx => Kx(xx) ? xx : {
          status: "loading"
        })), async function(xx, Hx) {
          if ("lowerCaseName" in Hx && Hx.lowerCaseName.length > tx.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Dx.b.getPlayerProfile(xx, Hx, ix)
            }
          } catch (Ox) {
            return (0, ox.e)(Ox) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Ox), {
              status: "failed"
            })
          }
        }(wx, Ux).then((xx => {
          rx || ("loaded" === xx.status && (Cx.current = wx, kx.current = !0), xH((Hx => "failed" === xx.status && Kx(Hx) ? Hx : {
            ...xx,
            playerKey: Lx
          })))
        })), () => {
          rx = !0
        }
      }), [Bx, Lx, wx, HH]);
      const KH = "loading" === vx.status || vx.playerKey === Lx || "loaded" === vx.status && !!Ux && "urlId" in Ux && vx.profile.urlId === Ux.urlId ? vx : {
          status: "loading"
        },
        hH = "loaded" === KH.status ? KH.profile : null,
        cH = "loading" === KH.status ? null : function(xx) {
          if ("loaded" === xx.status) {
            const {
              profile: Hx
            } = xx;
            return (0, Sx.P)({
              urlId: Hx.urlId,
              name: Hx.player.name,
              ranks: Hx.player.ranks,
              socialLinks: Hx.socialLinks
            })
          }
          return "notFound" === xx.status ? (0, Sx.Y)() : null
        }(KH),
        JH = null !== hH && void 0 !== hH && hH.urlId ? (0, cx.e)({
          urlId: hH.urlId,
          name: hH.player.name
        }) : null;
      (0, Ix.e)(JH);
      const tH = null !== hH && void 0 !== hH && hH.player.cosmetics.profileEffect ? ux.h[hH.player.cosmetics.profileEffect] : void 0,
        SH = null !== hH && !Bx && wx.getPlayerName().toLowerCase() === hH.player.name.toLowerCase(),
        DH = (0, nx.e)(null === hH || void 0 === hH ? void 0 : hH.player.name),
        oH = SH && wx.playerHasRank("youtuber");
      gx.current = hH;
      const iH = (0, rx.useCallback)((() => {
          Ux && (Yx.e.invalidate(Ux), Yx.e.get(wx, Ux).then((xx => {
            Vx.current === Lx && (kx.current = !0, xH({
              status: "loaded",
              profile: xx,
              playerKey: Lx
            }))
          })).catch((xx => {
            console.error("Failed to refresh user profile", xx)
          })))
        }), [Lx, wx]),
        XH = (0, rx.useCallback)((() => {
          var xx;
          const Hx = gx.current;
          return !(!Hx || null === (xx = Zx.current) || void 0 === xx || !xx.isReady()) && (Zx.current.setAllCosmetics(Hx.player.cosmetics), !0)
        }), []);
      return (0, rx.useEffect)((() => {
        if (!hH) return;
        let xx, Hx = !1;
        const Ox = () => {
          Hx || XH() || (xx = setTimeout(Ox, 100))
        };
        return Ox(), () => {
          Hx = !0, clearTimeout(xx)
        }
      }), [hH, XH]), (0, Ex.jsxs)("div", {
        className: Gx()("PlayerProfile", {
          PlayerProfilePortrait: Ox
        }),
        children: [cH && (0, Ex.jsx)(Jx.b, {
          meta: cH
        }), (0, Ex.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [tH && (0, Ex.jsx)(tH, {}), !tH && (0, Ex.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${yx.current})`
            }
          })]
        }), (0, Ex.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Ex.jsx)(Px.e, {
            onClick: rH,
            children: xx("general:back")
          }), hH && !Bx && !SH && ex.featureFlags.useSocialFeatures && (0, Ex.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Ex.jsx)(lx.b, {
              playerName: hH.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === KH.status && (0, Ex.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Ex.jsx)(ax.c, {})
        }), ("notFound" === KH.status || "failed" === KH.status) && (0, Ex.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Ex.jsx)(bx.e, {
            name: "face-dizzy"
          }), (0, Ex.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === KH.status ? xx("socialBar:playerNotFound", {
              playerName: null !== dx && void 0 !== dx ? dx : Fx
            }) : xx("playerProfile:loadFailed")
          }), "failed" === KH.status && (0, Ex.jsx)(Px.g, {
            onClick: () => {
              OH((xx => xx + 1))
            },
            children: xx("general:tryAgain")
          })]
        }), hH && (0, Ex.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, Ex.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Ex.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Ex.jsx)(Nx.e, {
                text: (0, fx.x)(hH.player.ranks, hH.player.name, hH.player.nameColour),
                friendBadgeFor: DH ? hH.player.name : void 0
              })
            }), (0, Ex.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Ex.jsx)(rx.Suspense, {
                fallback: (0, Ex.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Ex.jsx)(ax.c, {})
                }),
                children: (0, Ex.jsx)(Wx.b, {
                  ref: Zx,
                  onReady: () => {
                    XH()
                  }
                })
              })
            })]
          }), (0, Ex.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Ex.jsx)(qx, {
              profile: hH
            }), (hH.socialLinks.length > 0 || oH) && (0, Ex.jsx)(Mx.b, {
              socialLinks: hH.socialLinks,
              editable: oH,
              userContext: wx,
              onLinksUpdated: iH
            }), (0, Ex.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Ex.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: xx("homePage:profileReleasedGames")
              }), 0 === hH.releasedGames.length && (0, Ex.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: xx("homePage:profileNoReleasedGames")
              }), hH.releasedGames.length > 0 && (0, Ex.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: hH.releasedGames.map((xx => (0, Ex.jsx)(Tx.f, {
                  source: {
                    type: "preview",
                    preview: xx
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, xx.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  6062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Nx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5723),
      cx = Ox(1360),
      Jx = Ox(1641),
      tx = Ox(1778),
      Sx = Ox(1824),
      Dx = Ox(1662),
      ox = Ox(3759),
      ix = Ox(1484);
    const Xx = {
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

    function Ix(xx) {
      let {
        platform: Hx
      } = xx;
      const Ox = "youtube" === Hx;
      return (0, ix.jsxs)("span", {
        className: Kx()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ox
        }),
        children: [Ox && (0, ix.jsx)(ox.d, {
          variant: "white"
        }), !Ox && (0, ix.jsx)(Jx.e, {
          name: Xx[Hx].icon,
          kit: "brands"
        })]
      })
    }

    function jx(xx) {
      let {
        platform: Hx,
        link: Ox,
        editable: rx,
        userContext: Kx,
        onLinksUpdated: ox
      } = xx;
      const {
        t: jx
      } = (0, cx.D)(), Nx = Xx[Hx];
      if (!Ox && !rx) return null;

      function Ax() {
        var xx;
        if (!Kx || !ox) return;
        Dx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Nx.name
            }
          },
          prefixText: hx.v[Hx],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ox ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await Sx.b.setSocialLink(Kx, Hx, xx.value) : await Sx.b.clearSocialLink(Kx, Hx), ox()
          } catch (Ox) {
            console.error("Failed to update social link", Ox), Dx.NotificationProvider.showAlertPopup({
              title: Ox.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ox) {
        const xx = `@${Ox.handle}`;
        return (0, ix.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Nx.color
          },
          href: Ox.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ix.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ix.jsx)(Ix, {
              platform: Hx
            }), (0, ix.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ix.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), rx && (0, ix.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, tx.U)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), Ax()
            },
            children: (0, ix.jsx)(Jx.e, {
              name: "pen-to-square"
            })
          }), !rx && (0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ix.jsx)(Jx.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ix.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Nx.color
        },
        ...(0, tx.U)(),
        onClick: () => {
          Ax()
        },
        children: [(0, ix.jsx)(Ix, {
          platform: Hx
        }), (0, ix.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Nx.name
          }), (0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jx("homePage:profileSocialLinkAdd")
          })]
        }), (0, ix.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ix.jsx)(Jx.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Nx(xx) {
      let {
        socialLinks: Hx,
        editable: Ox = !1,
        userContext: rx,
        onLinksUpdated: Kx
      } = xx;
      if (!Ox && 0 === Hx.length) return null;
      const cx = new Map(Hx.map((xx => [xx.platform, xx]))),
        Jx = Ox ? hx.r : Hx.map((xx => xx.platform));
      return (0, ix.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ix.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Jx.map((xx => (0, ix.jsx)(jx, {
            platform: xx,
            link: cx.get(xx),
            editable: Ox,
            userContext: rx,
            onLinksUpdated: Kx
          }, xx)))
        })
      })
    }
  },
  6055: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);