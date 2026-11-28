export const id = 114;
export const ids = [114];
export const modules = {
  5655: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Xt
    });
    var dt = bt(44),
      qt = bt(1616),
      Kt = bt(348),
      Wt = bt(1256),
      Dt = bt(1720),
      Qt = bt(1295),
      Ct = bt(1639),
      Jt = bt(1590),
      Vt = bt(3750);
    const pt = {
      retries: 2,
      minTimeout: 2e3
    };
    var It = bt(1122),
      Tt = bt(1716),
      nt = bt(1136),
      ot = bt(2037),
      rt = bt(1204),
      it = bt(1246),
      Rt = bt(4743),
      zt = bt(1427),
      lt = bt(1545),
      Bt = bt(1600),
      Yt = bt(3697),
      Nt = bt(3708),
      vt = bt(5661),
      Ot = bt(3007),
      St = bt(1116),
      Mt = bt.n(St),
      Ht = bt(1434),
      ct = bt(5668),
      st = bt(16),
      mt = bt(2063),
      et = bt(4880),
      Ut = bt(2156),
      Gt = bt(4856),
      xt = bt(75),
      ht = bt(5295),
      Zt = bt(1317);
    const Pt = [vt];

    function ut(tt) {
      let {
        icon: jt,
        label: bt,
        value: dt
      } = tt;
      return (0, Zt.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Zt.jsx)(Ht.d, {
          name: jt,
          className: "PlayerProfileStatIcon"
        }), (0, Zt.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Zt.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: bt
          }), (0, Zt.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: dt
          })]
        })]
      })
    }

    function gt(tt) {
      let {
        profile: jt
      } = tt;
      const {
        t: bt,
        selectedLanguage: dt
      } = (0, rt.J)();
      let qt = bt("homePage:profileUnknown");
      if (jt.lastOnline) {
        const tt = (0, rt.r)(dt.code, "homePage:profileTimeAgo");
        qt = bt("homePage:profileTimeAgo", {
          time: (0, Kt.eb)(tt, jt.lastOnline, Date.now())
        })
      }
      let Wt = bt("homePage:profileUnknown");
      return jt.accountCreatedAt && (Wt = new Date(jt.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })), (0, Zt.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Zt.jsx)(ut, {
          icon: "hourglass",
          label: bt("homePage:profileTimePlayed"),
          value: (0, et.e)(jt.totalPlayMinutes)
        }), (0, Zt.jsx)(ut, {
          icon: "wifi",
          label: bt("homePage:profileLastOnline"),
          value: qt
        }), (0, Zt.jsx)(ut, {
          icon: "calendar",
          label: bt("homePage:profileJoined"),
          value: Wt
        })]
      })
    }

    function Xt() {
      const {
        t: tt
      } = (0, rt.J)(), jt = (0, Bt.useNavigatePreserveSearch)(), bt = (0, It.g)(), {
        playerName: vt,
        playerUrlName: St
      } = (0, qt.C)(), et = (0, qt.r)(), ut = (0, Wt.f)(et.pathname), Xt = ut && ("urlId" in ut ? `urlId:${ut.urlId}` : `name:${ut.lowerCaseName}`), Et = (0, dt.useRef)(Xt);
      Et.current = Xt;
      const {
        userContext: Ft,
        isUserContextUpdating: yt
      } = (0, nt.d)(), Lt = (0, dt.useRef)(null), kt = (0, dt.useRef)(null), ft = (0, dt.useRef)(null), wt = (0, dt.useRef)(!1), At = (0, dt.useRef)((0, Kt.hc)(Pt)), [tj, jj] = (0, dt.useState)((() => {
        const tt = ut && Nt.c.peek(Ft, ut);
        return tt ? {
          status: "loaded",
          profile: tt,
          playerKey: Xt
        } : {
          status: "loading"
        }
      })), [bj, dj] = (0, dt.useState)(0);
      (0, dt.useEffect)(Yt.f, []), (0, dt.useEffect)((() => {
        mt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), st.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [et.key]);
      const qj = () => {
        const tt = (0, Bt.getPreviousLocation)();
        null === tt || tt.startsWith("/play") ? (0, Bt.navigateToHomePage)() : jt(-1)
      };
      (0, ht.b)(qj), (0, dt.useEffect)((() => {
        var tt;
        if (yt) return;
        if (!ut) return void jj({
          status: "notFound",
          playerKey: Xt
        });
        const jt = "urlId" in ut && (null === (tt = kt.current) || void 0 === tt ? void 0 : tt.urlId) === ut.urlId && ft.current === Ft;
        if (jt && wt.current) return;
        const bt = jt ? null : Nt.c.peek(Ft, ut);
        let dt = !1;
        const qt = tt => "loaded" === tt.status && (tt.playerKey === Xt || "urlId" in ut && tt.profile.urlId === ut.urlId);
        return bt ? (ft.current = Ft, wt.current = !1, jj({
          status: "loaded",
          profile: bt,
          playerKey: Xt
        }), Nt.c.invalidate(ut)) : jj((tt => qt(tt) ? tt : {
          status: "loading"
        })), async function(tt, jt) {
          if ("lowerCaseName" in jt && jt.lowerCaseName.length > Qt.f) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Jt.c.getPlayerProfile(tt, jt, pt)
            }
          } catch (bt) {
            return (0, Vt.e)(bt) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", bt), {
              status: "failed"
            })
          }
        }(Ft, ut).then((tt => {
          dt || ("loaded" === tt.status && (ft.current = Ft, wt.current = !0), jj((jt => "failed" === tt.status && qt(jt) ? jt : {
            ...tt,
            playerKey: Xt
          })))
        })), () => {
          dt = !0
        }
      }), [yt, Xt, Ft, bj]);
      const Kj = "loading" === tj.status || tj.playerKey === Xt || "loaded" === tj.status && !!ut && "urlId" in ut && tj.profile.urlId === ut.urlId ? tj : {
          status: "loading"
        },
        Wj = "loaded" === Kj.status ? Kj.profile : null,
        Dj = "loading" === Kj.status ? null : function(tt) {
          if ("loaded" === tt.status) {
            const {
              profile: jt
            } = tt;
            return (0, Ct.K)({
              urlId: jt.urlId,
              name: jt.player.name,
              ranks: jt.player.ranks,
              socialLinks: jt.socialLinks
            })
          }
          return "notFound" === tt.status ? (0, Ct.S)() : null
        }(Kj),
        aj = null !== Wj && void 0 !== Wj && Wj.urlId ? (0, Wt.g)({
          urlId: Wj.urlId,
          name: Wj.player.name
        }) : null;
      (0, Tt.i)(aj);
      const Qj = null !== Wj && void 0 !== Wj && Wj.player.cosmetics.profileEffect ? Ot.e[Wj.player.cosmetics.profileEffect] : void 0,
        Cj = null !== Wj && !yt && Ft.getPlayerName().toLowerCase() === Wj.player.name.toLowerCase(),
        Jj = (0, Ut.b)(null === Wj || void 0 === Wj ? void 0 : Wj.player.name),
        Vj = Cj && Ft.playerHasRank("youtuber");
      kt.current = Wj;
      const pj = (0, dt.useCallback)((() => {
          ut && (Nt.c.invalidate(ut), Nt.c.get(Ft, ut).then((tt => {
            Et.current === Xt && (wt.current = !0, jj({
              status: "loaded",
              profile: tt,
              playerKey: Xt
            }))
          })).catch((tt => {
            console.error("Failed to refresh user profile", tt)
          })))
        }), [Xt, Ft]),
        Ij = (0, dt.useCallback)((() => {
          var tt;
          const jt = kt.current;
          return !(!jt || null === (tt = Lt.current) || void 0 === tt || !tt.isReady()) && (Lt.current.setAllCosmetics(jt.player.cosmetics), !0)
        }), []);
      return (0, dt.useEffect)((() => {
        if (!Wj) return;
        let tt, jt = !1;
        const bt = () => {
          jt || Ij() || (tt = setTimeout(bt, 100))
        };
        return bt(), () => {
          jt = !0, clearTimeout(tt)
        }
      }), [Wj, Ij]), (0, Zt.jsxs)("div", {
        className: Mt()("PlayerProfile", {
          PlayerProfilePortrait: bt
        }),
        children: [Dj && (0, Zt.jsx)(Dt.d, {
          meta: Dj
        }), (0, Zt.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Qj && (0, Zt.jsx)(Qj, {}), !Qj && (0, Zt.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${At.current})`
            }
          })]
        }), (0, Zt.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Zt.jsx)(lt.d, {
            onClick: qj,
            children: tt("general:back")
          }), Wj && !yt && !Cj && xt.featureFlags.useSocialFeatures && (0, Zt.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Zt.jsx)(Gt.d, {
              playerName: Wj.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Kj.status && (0, Zt.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Zt.jsx)(zt.b, {})
        }), ("notFound" === Kj.status || "failed" === Kj.status) && (0, Zt.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Zt.jsx)(Ht.d, {
            name: "face-dizzy"
          }), (0, Zt.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Kj.status ? tt("socialBar:playerNotFound", {
              playerName: null !== St && void 0 !== St ? St : vt
            }) : tt("playerProfile:loadFailed")
          }), "failed" === Kj.status && (0, Zt.jsx)(lt.f, {
            onClick: () => {
              dj((tt => tt + 1))
            },
            children: tt("general:tryAgain")
          })]
        }), Wj && (0, Zt.jsxs)("div", {
          className: "PlayerProfileContent",
          children: [(0, Zt.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Zt.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Zt.jsx)(ot.b, {
                text: (0, it.v)(Wj.player.ranks, Wj.player.name, Wj.player.nameColour),
                friendBadgeFor: Jj ? Wj.player.name : void 0
              })
            }), (0, Zt.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Zt.jsx)(dt.Suspense, {
                fallback: (0, Zt.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Zt.jsx)(zt.b, {})
                }),
                children: (0, Zt.jsx)(Yt.b, {
                  ref: Lt,
                  onReady: () => {
                    Ij()
                  }
                })
              })
            })]
          }), (0, Zt.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Zt.jsx)(gt, {
              profile: Wj
            }), (Wj.socialLinks.length > 0 || Vj) && (0, Zt.jsx)(ct.b, {
              socialLinks: Wj.socialLinks,
              editable: Vj,
              userContext: Ft,
              onLinksUpdated: pj
            }), (0, Zt.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Zt.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: tt("homePage:profileReleasedGames")
              }), 0 === Wj.releasedGames.length && (0, Zt.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: tt("homePage:profileNoReleasedGames")
              }), Wj.releasedGames.length > 0 && (0, Zt.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Wj.releasedGames.map((tt => (0, Zt.jsx)(Rt.d, {
                  source: {
                    type: "preview",
                    preview: tt
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, tt.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  5668: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => ot
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5374),
      Wt = bt(1204),
      Dt = bt(1434),
      Qt = bt(1545),
      Ct = bt(1590),
      Jt = bt(1461),
      Vt = bt(3534),
      pt = bt(1317);
    const It = {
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

    function Tt(tt) {
      let {
        platform: jt
      } = tt;
      const bt = "youtube" === jt;
      return (0, pt.jsxs)("span", {
        className: qt()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: bt
        }),
        children: [bt && (0, pt.jsx)(Vt.b, {
          variant: "white"
        }), !bt && (0, pt.jsx)(Dt.d, {
          name: It[jt].icon,
          kit: "brands"
        })]
      })
    }

    function nt(tt) {
      let {
        platform: jt,
        link: bt,
        editable: dt,
        userContext: qt,
        onLinksUpdated: Vt
      } = tt;
      const {
        t: nt
      } = (0, Wt.J)(), ot = It[jt];
      if (!bt && !dt) return null;

      function rt() {
        var tt;
        if (!qt || !Vt) return;
        Jt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ot.name
            }
          },
          prefixText: Kt.s[jt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === bt || void 0 === bt ? void 0 : bt.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: bt ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await Ct.c.setSocialLink(qt, jt, tt.value) : await Ct.c.clearSocialLink(qt, jt), Vt()
          } catch (bt) {
            console.error("Failed to update social link", bt), Jt.NotificationProvider.showAlertPopup({
              title: bt.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (bt) {
        const tt = `@${bt.handle}`;
        return (0, pt.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: ot.color
          },
          href: bt.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, pt.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, pt.jsx)(Tt, {
              platform: jt
            }), (0, pt.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, pt.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), dt && (0, pt.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Qt.V)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), rt()
            },
            children: (0, pt.jsx)(Dt.d, {
              name: "pen-to-square"
            })
          }), !dt && (0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, pt.jsx)(Dt.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, pt.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: ot.color
        },
        ...(0, Qt.V)(),
        onClick: () => {
          rt()
        },
        children: [(0, pt.jsx)(Tt, {
          platform: jt
        }), (0, pt.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ot.name
          }), (0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: nt("homePage:profileSocialLinkAdd")
          })]
        }), (0, pt.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, pt.jsx)(Dt.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ot(tt) {
      let {
        socialLinks: jt,
        editable: bt = !1,
        userContext: dt,
        onLinksUpdated: qt
      } = tt;
      if (!bt && 0 === jt.length) return null;
      const Wt = new Map(jt.map((tt => [tt.platform, tt]))),
        Dt = bt ? Kt.q : jt.map((tt => tt.platform));
      return (0, pt.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, pt.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Dt.map((tt => (0, pt.jsx)(nt, {
            platform: tt,
            link: Wt.get(tt),
            editable: bt,
            userContext: dt,
            onLinksUpdated: qt
          }, tt)))
        })
      })
    }
  },
  5661: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);