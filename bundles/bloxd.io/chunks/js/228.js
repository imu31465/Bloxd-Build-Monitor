export const id = 228;
export const ids = [228];
export const modules = {
  39339: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => PC
    });
    var ks = ts(49),
      os = ts(1853),
      Es = ts(404),
      Ps = ts(724),
      Os = ts(1960),
      zs = ts(1478),
      hs = ts(1879),
      ps = ts(1824),
      xs = ts(4239);
    const Ds = {
      retries: 2,
      minTimeout: 2e3
    };
    var qs = ts(1334),
      fs = ts(1951),
      Hs = ts(1343),
      Ts = ts(2295),
      Ms = ts(1428),
      ws = ts(380),
      Xs = ts(3995),
      As = ts(5434),
      Ss = ts(1778),
      us = ts(1766),
      ns = ts(1839),
      vs = ts(4182),
      ls = ts(4200),
      Vs = ts(16203),
      Gs = ts(3574),
      as = ts(1325),
      Fs = ts.n(as),
      Bs = ts(1679),
      bs = ts(1516);

    function cs(ss) {
      let {
        icon: Cs,
        label: ts,
        value: ks
      } = ss;
      return (0, bs.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, bs.jsx)(Bs.c, {
          name: Cs,
          className: "PlayerProfileStatIcon"
        }), (0, bs.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, bs.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: ts
          }), (0, bs.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: ks
          })]
        })]
      })
    }
    var Ks = ts(36376),
      Rs = ts(5851),
      Ls = ts(1464),
      gs = ts(1636);
    var Us = ts(5070),
      ys = ts(1649);

    function Ws(ss, Cs, ts) {
      const ks = [];
      for (let os = ts - (0, Rs.u)(ts); os + Rs.e > Cs; os -= Rs.e) {
        const Es = [];
        for (let ks = os; ks < os + Rs.e; ks++) Es.push(ks < Cs || ks > ts ? null : {
          day: ks,
          played: ss.has(ks)
        });
        ks.push({
          start: os,
          days: Es
        })
      }
      return ks
    }
    const is = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function rs(ss, Cs) {
      var ts;
      const ks = new Date(Cs * Es.h);
      if (ss !== Ls.c.ENGLISH) return new Intl.DateTimeFormat(ss, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(ks);
      const os = ks.getUTCDate(),
        Ps = null !== (ts = is[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(os)]) && void 0 !== ts ? ts : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(ks)} ${os}${Ps}`
    }
    const Zs = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Qs(ss) {
      return ss instanceof HTMLElement && void 0 !== ss.dataset.day ? {
        element: ss,
        day: Number(ss.dataset.day)
      } : null
    }
    const Is = (0, ks.memo)((function(ss) {
      var Cs;
      let {
        playDays: ts,
        hidden: os,
        extraPlayedDay: Ps,
        savedVisibility: Os,
        userContext: zs,
        onVisibilitySaved: hs
      } = ss;
      const {
        t: xs,
        selectedLanguage: Ds
      } = (0, Ms.F)(), [qs, fs] = (0, ks.useState)("last12Months"), [Hs, Ts] = (0, ks.useState)(null), {
        visibility: ws,
        setVisibility: Xs
      } = function(ss, Cs, ts) {
        const [os, Es] = (0, ks.useState)(null), Ps = (0, ks.useRef)(0), Os = (0, ks.useRef)(null), zs = (0, ks.useRef)(Promise.resolve()), hs = (0, ks.useRef)(!0);
        return (0, ks.useEffect)((() => (hs.current = !0, () => {
          hs.current = !1
        })), []), {
          visibility: null === Cs ? null : null !== os && void 0 !== os ? os : Cs,
          setVisibility: (0, ks.useCallback)((Cs => {
            const ks = ++Ps.current;
            Es(Cs), zs.current = zs.current.then((() => ps.e.setPlayDaysVisibility(ss, Cs))).then((() => {
              Os.current = Cs, ks === Ps.current && ts()
            }), (ss => {
              var Cs;
              (console.error("Failed to set play days visibility", ss), ks === Ps.current) && (hs.current && (Es(Os.current), gs.NotificationProvider.showAlertPopup({
                title: null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.errorMessageForUser) && void 0 !== Cs ? Cs : "general:error",
                confirmText: "general:ok"
              })), ts().then((ss => {
                ss && hs.current && ks === Ps.current && Es(null)
              })))
            }))
          }), [ss, ts])
        }
      }(zs, Os, hs), {
        played: As,
        lastDay: Ss
      } = (0, ks.useMemo)((() => {
        const ss = new Set((0, Rs.s)(ts));
        return null !== Ps && ss.add(Ps), {
          played: ss,
          lastDay: Math.max((0, Rs.r)(), ...ss)
        }
      }), [ts, Ps]), us = (0, Rs.v)(Ss), {
        weeks: ns,
        daysPlayed: vs,
        streak: ls
      } = (0, ks.useMemo)((() => {
        const {
          first: ss,
          last: Cs
        } = (0, Rs.n)(qs, Ss);
        let ts = 0;
        for (const ks of As) ks >= ss && ks <= Cs && ts++;
        return {
          weeks: Ws(As, ss, Cs),
          daysPlayed: ts,
          streak: (0, Rs.k)(As, Ss)
        }
      }), [As, Ss, qs]), Vs = (0, ks.useMemo)((() => {
        const ss = [{
          value: "last12Months",
          label: xs("homePage:profileDaysPlayedLast12Months")
        }];
        for (let Cs = us; Cs >= Rs.h; Cs--) ss.push({
          value: String(Cs),
          label: String(Cs)
        });
        return ss
      }), [us, xs]), Gs = (0, ks.useMemo)((() => new Intl.DateTimeFormat(Ds.code, {
        month: "short",
        timeZone: "UTC"
      })), [Ds.code]), as = (0, ks.useMemo)((() => Rs.y.map((ss => ({
        value: ss,
        label: xs(Zs[ss])
      })))), [xs]), Bs = (0, ks.useCallback)((ss => {
        if ("mouse" !== ss.pointerType) return;
        const Cs = Qs(ss.target),
          ts = ss.target === ss.currentTarget || ss.target instanceof HTMLElement && ss.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === Cs && ts || Ts(Cs)
      }), []), cs = (0, ks.useCallback)((ss => {
        "mouse" === ss.pointerType && Ts(null)
      }), []), Ks = (0, ks.useCallback)((ss => {
        Ts(Qs(ss.target))
      }), []), Ls = (0, ks.useCallback)((() => {
        Ts(null)
      }), []);
      return (0, bs.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [os && (0, bs.jsxs)(bs.Fragment, {
          children: [(0, bs.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: xs("homePage:profileDaysPlayed")
          }), (0, bs.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: xs("homePage:profileDaysPlayedHidden")
          })]
        }), !os && (0, bs.jsxs)(bs.Fragment, {
          children: [(0, bs.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, bs.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === vs ? xs("homePage:profileDaysPlayedCountOne") : xs("homePage:profileDaysPlayedCount", {
                count: vs.toLocaleString(Ds.code)
              })
            }), ls > 0 && (0, bs.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: xs("homePage:profileDaysPlayedStreak", {
                count: ls.toLocaleString(Ds.code)
              })
            }), (0, bs.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, bs.jsx)(Us.b, {
                options: Vs,
                value: null !== (Cs = Vs.find((ss => ss.value === String(qs)))) && void 0 !== Cs ? Cs : Vs[0],
                onChange: ss => {
                  Ts(null), fs("last12Months" === ss.value ? "last12Months" : Number(ss.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== ws && (0, bs.jsx)(Us.b, {
                options: as,
                value: ws,
                label: xs("homePage:profileVisibility"),
                onChange: ss => {
                  ss.value !== ws && Xs(ss.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, bs.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: Bs,
            onPointerLeave: cs,
            onClick: Ks,
            children: ns.map((ss => {
              let {
                start: Cs,
                days: ts
              } = ss;
              const ks = function(ss) {
                for (const Cs of ss)
                  if (null !== Cs && 1 === new Date(Cs.day * Es.h).getUTCDate()) return Cs.day;
                return null
              }(ts);
              return (0, bs.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, bs.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === ks ? null : Gs.format(ks * Es.h)
                }), ts.map(((ss, Cs) => (0, bs.jsx)("div", {
                  className: Fs()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === ss || void 0 === ss ? void 0 : ss.played,
                    PlayerProfilePlayGraphOutside: null === ss,
                    PlayerProfilePlayGraphShown: null !== ss && ss.day === (null === Hs || void 0 === Hs ? void 0 : Hs.day)
                  }),
                  "data-day": null === ss ? void 0 : ss.day
                }, Cs)))]
              }, Cs)
            }))
          }), null !== Hs && (0, bs.jsx)(ys.k, {
            reference: Hs.element,
            placement: "top",
            className: "",
            onPressOutside: Ls,
            children: rs(Ds.code, Hs.day)
          })]
        })]
      })
    }));
    var Ys = ts(5842),
      ds = ts(12),
      es = ts(2347),
      Ns = ts(4441),
      ms = ts(2412),
      sC = ts(5524),
      CC = ts(91),
      tC = ts(5995);
    const kC = [Vs],
      oC = (0, Xs.c)() ? (0, ks.lazy)((() => Promise.all([ts.e(277), ts.e(336), ts.e(276), ts.e(278), ts.e(337), ts.e(187)]).then((() => ts(54275))))) : null;

    function EC(ss) {
      var Cs;
      let {
        profile: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, Ms.F)();
      let Ps = ks("homePage:profileUnknown");
      if (ts.lastOnline) {
        const ss = (0, Ms.q)(os.code, "homePage:profileTimeAgo");
        Ps = ks("homePage:profileTimeAgo", {
          time: (0, Es.nb)(ss, ts.lastOnline, Date.now())
        })
      }
      let Os = ks("homePage:profileUnknown");
      ts.accountCreatedAt && (Os = new Date(ts.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const zs = null !== (Cs = ts.matchesPlayed) && void 0 !== Cs ? Cs : 0;
      return (0, bs.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, bs.jsx)(cs, {
          icon: "hourglass",
          label: ks("homePage:profileTimePlayed"),
          value: (0, Ns.c)(ts.totalPlayMinutes)
        }), (0, bs.jsx)(cs, {
          icon: "wifi",
          label: ks("homePage:profileLastOnline"),
          value: Ps
        }), (0, bs.jsx)(cs, {
          icon: "calendar",
          label: ks("homePage:profileJoined"),
          value: Os
        }), zs > 0 && (0, bs.jsx)(cs, {
          icon: "swords",
          label: ks("homePage:profileMatchesPlayed"),
          value: zs.toLocaleString()
        })]
      })
    }

    function PC() {
      var ss;
      const {
        t: Cs
      } = (0, Ms.F)(), ts = (0, ns.useNavigatePreserveSearch)(), Xs = (0, qs.k)(), {
        playerName: Vs,
        playerUrlName: as
      } = (0, os.z)(), cs = (0, os.r)(), Rs = (0, Ps.i)(cs.pathname), Ls = Rs && ("urlId" in Rs ? `urlId:${Rs.urlId}` : `name:${Rs.lowerCaseName}`), gs = (0, ks.useRef)(Ls);
      gs.current = Ls;
      const {
        userContext: Us,
        isUserContextUpdating: ys
      } = (0, Hs.b)(), Ws = (0, ks.useRef)(null), is = (0, ks.useRef)(null), rs = (0, ks.useRef)(null), Zs = (0, ks.useRef)(!1), Qs = (0, ks.useRef)(null), Ns = (0, ks.useRef)((0, Es.Cc)(kC)), [PC, OC] = (0, ks.useState)((() => {
        const ss = Rs && ls.e.peek(Us, Rs);
        return ss ? {
          status: "loaded",
          profile: ss,
          playerKey: Ls
        } : {
          status: "loading"
        }
      })), [zC, hC] = (0, ks.useState)(0);
      (0, ks.useEffect)(vs.e, []), (0, ks.useEffect)((() => {
        es.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ds.c.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [cs.key]);
      const pC = () => {
        const ss = (0, ns.getPreviousLocation)();
        null === ss || ss.startsWith("/play") ? (0, ns.navigateToHomePage)() : ts(-1)
      };
      (0, tC.d)(pC), (0, ks.useEffect)((() => {
        var ss;
        if (ys) return;
        if (!Rs) return void OC({
          status: "notFound",
          playerKey: Ls
        });
        const Cs = "urlId" in Rs && (null === (ss = is.current) || void 0 === ss ? void 0 : ss.urlId) === Rs.urlId && rs.current === Us;
        if (Cs && Zs.current) return;
        const ts = Cs ? null : ls.e.peek(Us, Rs);
        let ks = !1;
        const os = ss => "loaded" === ss.status && (ss.playerKey === Ls || "urlId" in Rs && ss.profile.urlId === Rs.urlId);
        return ts ? (rs.current = Us, Zs.current = !1, OC({
          status: "loaded",
          profile: ts,
          playerKey: Ls
        }), ls.e.invalidate(Rs)) : OC((ss => os(ss) ? ss : {
          status: "loading"
        })), async function(ss, Cs) {
          if ("lowerCaseName" in Cs && Cs.lowerCaseName.length > zs.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await ps.e.getPlayerProfile(ss, Cs, Ds)
            }
          } catch (ts) {
            return (0, xs.e)(ts) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", ts), {
              status: "failed"
            })
          }
        }(Us, Rs).then((ss => {
          ks || ("loaded" === ss.status && (rs.current = Us, Zs.current = !0), OC((Cs => "failed" === ss.status && os(Cs) ? Cs : {
            ...ss,
            playerKey: Ls
          })))
        })), () => {
          ks = !0
        }
      }), [ys, Ls, Us, zC]);
      const xC = "loading" === PC.status || PC.playerKey === Ls || "loaded" === PC.status && !!Rs && "urlId" in Rs && PC.profile.urlId === Rs.urlId ? PC : {
          status: "loading"
        },
        DC = "loaded" === xC.status ? xC.profile : null,
        qC = "loading" === xC.status ? null : function(ss) {
          if ("loaded" === ss.status) {
            const {
              profile: Cs
            } = ss;
            return (0, hs.P)({
              urlId: Cs.urlId,
              name: Cs.player.name,
              ranks: Cs.player.ranks,
              socialLinks: Cs.socialLinks
            })
          }
          return "notFound" === ss.status ? (0, hs.V)() : null
        }(xC),
        fC = null !== DC && void 0 !== DC && DC.urlId ? (0, Ps.k)({
          urlId: DC.urlId,
          name: DC.player.name
        }) : null;
      (0, fs.i)(fC);
      const HC = null !== DC && void 0 !== DC && DC.player.cosmetics.profileEffect ? Gs.g[DC.player.cosmetics.profileEffect] : void 0,
        TC = null !== DC && !ys && Us.getPlayerName().toLowerCase() === DC.player.name.toLowerCase(),
        MC = (0, ms.b)(null === DC || void 0 === DC ? void 0 : DC.player.name),
        wC = TC && Us.playerHasRank("youtuber");
      is.current = DC;
      const XC = (0, ks.useCallback)((() => {
          if (!Rs) return Promise.resolve(!1);
          ls.e.invalidate(Rs);
          const ss = ls.e.get(Us, Rs).then((Cs => {
            const ts = Qs.current;
            return ts && ts !== ss ? ts : gs.current === Ls && (Zs.current = !0, OC({
              status: "loaded",
              profile: Cs,
              playerKey: Ls
            }), !0)
          })).catch((Cs => {
            console.error("Failed to refresh user profile", Cs);
            const ts = Qs.current;
            return !(!ts || ts === ss) && ts
          }));
          return Qs.current = ss, ss
        }), [Ls, Us]),
        AC = (0, ks.useCallback)((() => {
          var ss;
          const Cs = is.current;
          return !(!Cs || null === (ss = Ws.current) || void 0 === ss || !ss.isReady()) && (Ws.current.setAllCosmetics(Cs.player.cosmetics), !0)
        }), []);
      return (0, ks.useEffect)((() => {
        if (!DC) return;
        let ss, Cs = !1;
        const ts = () => {
          Cs || AC() || (ss = setTimeout(ts, 100))
        };
        return ts(), () => {
          Cs = !0, clearTimeout(ss)
        }
      }), [DC, AC]), (0, bs.jsxs)("div", {
        className: Fs()("PlayerProfile", {
          PlayerProfilePortrait: Xs
        }),
        children: [qC && (0, bs.jsx)(Os.c, {
          meta: qC
        }), (0, bs.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [HC && (0, bs.jsx)(HC, {}), !HC && (0, bs.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Ns.current})`
            }
          })]
        }), (0, bs.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, bs.jsx)(us.b, {
            onClick: pC,
            children: Cs("general:back")
          }), DC && !ys && !TC && CC.featureFlags.useSocialFeatures && (0, bs.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, bs.jsx)(sC.d, {
              playerName: DC.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === xC.status && (0, bs.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, bs.jsx)(Ss.b, {})
        }), ("notFound" === xC.status || "failed" === xC.status) && (0, bs.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, bs.jsx)(Bs.c, {
            name: "face-dizzy"
          }), (0, bs.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === xC.status ? Cs("socialBar:playerNotFound", {
              playerName: null !== as && void 0 !== as ? as : Vs
            }) : Cs("playerProfile:loadFailed")
          }), "failed" === xC.status && (0, bs.jsx)(us.c, {
            onClick: () => {
              hC((ss => ss + 1))
            },
            children: Cs("general:tryAgain")
          })]
        }), DC && (0, bs.jsxs)("div", {
          className: Fs()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== oC
          }),
          children: [(0, bs.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, bs.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, bs.jsx)(Ts.c, {
                text: (0, ws.q)(DC.player.ranks, DC.player.name, DC.player.nameColour),
                friendBadgeFor: MC ? DC.player.name : void 0
              })
            }), (0, bs.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, bs.jsx)(ks.Suspense, {
                fallback: (0, bs.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, bs.jsx)(Ss.b, {})
                }),
                children: (0, bs.jsx)(vs.c, {
                  ref: Ws,
                  onReady: () => {
                    AC()
                  }
                })
              })
            })]
          }), (0, bs.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, bs.jsx)(EC, {
              profile: DC
            }), void 0 !== DC.playDays && (0, bs.jsx)(Is, {
              playDays: DC.playDays,
              hidden: !0 === DC.playDaysHidden,
              extraPlayedDay: TC && void 0 !== DC.playDaysVisibility ? (0, Ys.d)(DC.player.name) : null,
              savedVisibility: null !== (ss = DC.playDaysVisibility) && void 0 !== ss ? ss : null,
              userContext: Us,
              onVisibilitySaved: XC
            }, DC.player.name), oC && (0, bs.jsx)(ks.Suspense, {
              fallback: null,
              children: (0, bs.jsx)(oC, {
                player: DC.player,
                isOwnProfile: TC
              })
            }), (DC.socialLinks.length > 0 || wC) && (0, bs.jsx)(Ks.e, {
              socialLinks: DC.socialLinks,
              editable: wC,
              userContext: Us,
              onLinksUpdated: XC
            }), (0, bs.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, bs.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Cs("homePage:profileReleasedGames")
              }), 0 === DC.releasedGames.length && (0, bs.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Cs("homePage:profileNoReleasedGames")
              }), DC.releasedGames.length > 0 && (0, bs.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: DC.releasedGames.map((ss => (0, bs.jsx)(As.h, {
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
  36376: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ts
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6086),
      Ps = ts(1428),
      Os = ts(1679),
      zs = ts(1766),
      hs = ts(1824),
      ps = ts(1636),
      xs = ts(3980),
      Ds = ts(1516);
    const qs = {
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

    function fs(ss) {
      let {
        platform: Cs
      } = ss;
      const ts = "youtube" === Cs;
      return (0, Ds.jsxs)("span", {
        className: os()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: ts
        }),
        children: [ts && (0, Ds.jsx)(xs.b, {
          variant: "white"
        }), !ts && (0, Ds.jsx)(Os.c, {
          name: qs[Cs].icon,
          kit: "brands"
        })]
      })
    }

    function Hs(ss) {
      let {
        platform: Cs,
        link: ts,
        editable: ks,
        userContext: os,
        onLinksUpdated: xs
      } = ss;
      const {
        t: Hs
      } = (0, Ps.F)(), Ts = qs[Cs];
      if (!ts && !ks) return null;

      function Ms() {
        var ss;
        if (!os || !xs) return;
        ps.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ts.name
            }
          },
          prefixText: Es.r[Cs],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === ts || void 0 === ts ? void 0 : ts.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: ts ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await hs.e.setSocialLink(os, Cs, ss.value) : await hs.e.clearSocialLink(os, Cs), xs()
          } catch (ts) {
            console.error("Failed to update social link", ts), ps.NotificationProvider.showAlertPopup({
              title: ts.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (ts) {
        const ss = `@${ts.handle}`;
        return (0, Ds.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ts.color
          },
          href: ts.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ds.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ds.jsx)(fs, {
              platform: Cs
            }), (0, Ds.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ds.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), ks && (0, Ds.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, zs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ms()
            },
            children: (0, Ds.jsx)(Os.c, {
              name: "pen-to-square"
            })
          }), !ks && (0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ds.jsx)(Os.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ts.color
        },
        ...(0, zs.X)(),
        onClick: () => {
          Ms()
        },
        children: [(0, Ds.jsx)(fs, {
          platform: Cs
        }), (0, Ds.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ts.name
          }), (0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Hs("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ds.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ds.jsx)(Os.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        socialLinks: Cs,
        editable: ts = !1,
        userContext: ks,
        onLinksUpdated: os
      } = ss;
      if (!ts && 0 === Cs.length) return null;
      const Ps = new Map(Cs.map((ss => [ss.platform, ss]))),
        Os = ts ? Es.n : Cs.map((ss => ss.platform));
      return (0, Ds.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ds.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Os.map((ss => (0, Ds.jsx)(Hs, {
            platform: ss,
            link: Ps.get(ss),
            editable: ts,
            userContext: ks,
            onLinksUpdated: os
          }, ss)))
        })
      })
    }
  },
  16203: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);