export const id = 228;
export const ids = [228];
export const modules = {
  39202: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => bM
    });
    var Ps = qs(60),
      as = qs(1867),
      Ys = qs(450),
      bs = qs(787),
      gs = qs(1965),
      vs = qs(1528),
      Fs = qs(1888),
      zs = qs(1831),
      Xs = qs(4191);
    const ds = {
      retries: 2,
      minTimeout: 2e3
    };
    var os = qs(1359),
      Bs = qs(1957),
      Os = qs(1368),
      is = qs(2334),
      Ds = qs(1467),
      ts = qs(422),
      Gs = qs(3968),
      Zs = qs(5344),
      Us = qs(1796),
      Qs = qs(1785),
      Ws = qs(1855),
      Es = qs(4123),
      cs = qs(4136),
      Ss = qs(15942),
      ps = qs(3552),
      Hs = qs(1345),
      Ks = qs.n(Hs),
      ns = qs(1713),
      Is = qs(1552);

    function ks(ss) {
      let {
        icon: Ms,
        label: qs,
        value: Ps
      } = ss;
      return (0, Is.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Is.jsx)(ns.c, {
          name: Ms,
          className: "PlayerProfileStatIcon"
        }), (0, Is.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Is.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: qs
          }), (0, Is.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Ps
          })]
        })]
      })
    }
    var xs = qs(36308),
      Ls = qs(5760),
      Ts = qs(1511),
      ls = qs(1666);
    var As = qs(4947),
      fs = qs(1679);

    function Rs(ss, Ms, qs) {
      const Ps = [];
      for (let as = qs - (0, Ls.o)(qs); as + Ls.e > Ms; as -= Ls.e) {
        const Ys = [];
        for (let Ps = as; Ps < as + Ls.e; Ps++) Ys.push(Ps < Ms || Ps > qs ? null : {
          day: Ps,
          played: ss.has(Ps)
        });
        Ps.push({
          start: as,
          days: Ys
        })
      }
      return Ps
    }
    const ys = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function Cs(ss, Ms) {
      var qs;
      const Ps = new Date(Ms * Ys.i);
      if (ss !== Ts.b.ENGLISH) return new Intl.DateTimeFormat(ss, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(Ps);
      const as = Ps.getUTCDate(),
        bs = null !== (qs = ys[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(as)]) && void 0 !== qs ? qs : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(Ps)} ${as}${bs}`
    }
    const es = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function hs(ss) {
      return ss instanceof HTMLElement && void 0 !== ss.dataset.day ? {
        element: ss,
        day: Number(ss.dataset.day)
      } : null
    }
    const Ns = (0, Ps.memo)((function(ss) {
      var Ms;
      let {
        playDays: qs,
        hidden: as,
        extraPlayedDay: bs,
        savedVisibility: gs,
        userContext: vs,
        onVisibilitySaved: Fs
      } = ss;
      const {
        t: Xs,
        selectedLanguage: ds
      } = (0, Ds.H)(), [os, Bs] = (0, Ps.useState)("last12Months"), [Os, is] = (0, Ps.useState)(null), {
        visibility: ts,
        setVisibility: Gs
      } = function(ss, Ms, qs) {
        const [as, Ys] = (0, Ps.useState)(null), bs = (0, Ps.useRef)(0), gs = (0, Ps.useRef)(null), vs = (0, Ps.useRef)(Promise.resolve()), Fs = (0, Ps.useRef)(!0);
        return (0, Ps.useEffect)((() => (Fs.current = !0, () => {
          Fs.current = !1
        })), []), {
          visibility: null === Ms ? null : null !== as && void 0 !== as ? as : Ms,
          setVisibility: (0, Ps.useCallback)((Ms => {
            const Ps = ++bs.current;
            Ys(Ms), vs.current = vs.current.then((() => zs.e.setPlayDaysVisibility(ss, Ms))).then((() => {
              gs.current = Ms, Ps === bs.current && qs()
            }), (ss => {
              var Ms;
              (console.error("Failed to set play days visibility", ss), Ps === bs.current) && (Fs.current && (Ys(gs.current), ls.NotificationProvider.showAlertPopup({
                title: null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.errorMessageForUser) && void 0 !== Ms ? Ms : "general:error",
                confirmText: "general:ok"
              })), qs().then((ss => {
                ss && Fs.current && Ps === bs.current && Ys(null)
              })))
            }))
          }), [ss, qs])
        }
      }(vs, gs, Fs), {
        played: Zs,
        lastDay: Us
      } = (0, Ps.useMemo)((() => {
        const ss = new Set((0, Ls.n)(qs));
        return null !== bs && ss.add(bs), {
          played: ss,
          lastDay: Math.max((0, Ls.k)(), ...ss)
        }
      }), [qs, bs]), Qs = (0, Ls.q)(Us), {
        weeks: Ws,
        daysPlayed: Es,
        streak: cs
      } = (0, Ps.useMemo)((() => {
        const {
          first: ss,
          last: Ms
        } = (0, Ls.j)(os, Us);
        let qs = 0;
        for (const Ps of Zs) Ps >= ss && Ps <= Ms && qs++;
        return {
          weeks: Rs(Zs, ss, Ms),
          daysPlayed: qs,
          streak: (0, Ls.i)(Zs, Us)
        }
      }), [Zs, Us, os]), Ss = (0, Ps.useMemo)((() => {
        const ss = [{
          value: "last12Months",
          label: Xs("homePage:profileDaysPlayedLast12Months")
        }];
        for (let Ms = Qs; Ms >= Ls.h; Ms--) ss.push({
          value: String(Ms),
          label: String(Ms)
        });
        return ss
      }), [Qs, Xs]), ps = (0, Ps.useMemo)((() => new Intl.DateTimeFormat(ds.code, {
        month: "short",
        timeZone: "UTC"
      })), [ds.code]), Hs = (0, Ps.useMemo)((() => Ls.s.map((ss => ({
        value: ss,
        label: Xs(es[ss])
      })))), [Xs]), ns = (0, Ps.useCallback)((ss => {
        if ("mouse" !== ss.pointerType) return;
        const Ms = hs(ss.target),
          qs = ss.target === ss.currentTarget || ss.target instanceof HTMLElement && ss.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === Ms && qs || is(Ms)
      }), []), ks = (0, Ps.useCallback)((ss => {
        "mouse" === ss.pointerType && is(null)
      }), []), xs = (0, Ps.useCallback)((ss => {
        is(hs(ss.target))
      }), []), Ts = (0, Ps.useCallback)((() => {
        is(null)
      }), []);
      return (0, Is.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [as && (0, Is.jsxs)(Is.Fragment, {
          children: [(0, Is.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: Xs("homePage:profileDaysPlayed")
          }), (0, Is.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: Xs("homePage:profileDaysPlayedHidden")
          })]
        }), !as && (0, Is.jsxs)(Is.Fragment, {
          children: [(0, Is.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, Is.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === Es ? Xs("homePage:profileDaysPlayedCountOne") : Xs("homePage:profileDaysPlayedCount", {
                count: Es.toLocaleString(ds.code)
              })
            }), cs > 0 && (0, Is.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: Xs("homePage:profileDaysPlayedStreak", {
                count: cs.toLocaleString(ds.code)
              })
            }), (0, Is.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, Is.jsx)(As.d, {
                options: Ss,
                value: null !== (Ms = Ss.find((ss => ss.value === String(os)))) && void 0 !== Ms ? Ms : Ss[0],
                onChange: ss => {
                  is(null), Bs("last12Months" === ss.value ? "last12Months" : Number(ss.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== ts && (0, Is.jsx)(As.d, {
                options: Hs,
                value: ts,
                label: Xs("homePage:profileVisibility"),
                onChange: ss => {
                  ss.value !== ts && Gs(ss.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, Is.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: ns,
            onPointerLeave: ks,
            onClick: xs,
            children: Ws.map((ss => {
              let {
                start: Ms,
                days: qs
              } = ss;
              const Ps = function(ss) {
                for (const Ms of ss)
                  if (null !== Ms && 1 === new Date(Ms.day * Ys.i).getUTCDate()) return Ms.day;
                return null
              }(qs);
              return (0, Is.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, Is.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === Ps ? null : ps.format(Ps * Ys.i)
                }), qs.map(((ss, Ms) => (0, Is.jsx)("div", {
                  className: Ks()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === ss || void 0 === ss ? void 0 : ss.played,
                    PlayerProfilePlayGraphOutside: null === ss,
                    PlayerProfilePlayGraphShown: null !== ss && ss.day === (null === Os || void 0 === Os ? void 0 : Os.day)
                  }),
                  "data-day": null === ss ? void 0 : ss.day
                }, Ms)))]
              }, Ms)
            }))
          }), null !== Os && (0, Is.jsx)(fs.h, {
            reference: Os.element,
            placement: "top",
            className: "",
            onPressOutside: Ts,
            children: Cs(ds.code, Os.day)
          })]
        })]
      })
    }));
    var us = qs(5758),
      Vs = qs(25),
      ws = qs(2375),
      rs = qs(4362),
      ms = qs(2424),
      sM = qs(5439),
      MM = qs(90),
      qM = qs(5894);
    const PM = [Ss],
      aM = (0, Gs.b)() ? (0, Ps.lazy)((() => Promise.all([qs.e(277), qs.e(336), qs.e(276), qs.e(278), qs.e(337), qs.e(187)]).then((() => qs(54326))))) : null;

    function YM(ss) {
      var Ms;
      let {
        profile: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: as
      } = (0, Ds.H)();
      let bs = Ps("homePage:profileUnknown");
      if (qs.lastOnline) {
        const ss = (0, Ds.p)(as.code, "homePage:profileTimeAgo");
        bs = Ps("homePage:profileTimeAgo", {
          time: (0, Ys.jb)(ss, qs.lastOnline, Date.now())
        })
      }
      let gs = Ps("homePage:profileUnknown");
      qs.accountCreatedAt && (gs = new Date(qs.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const vs = null !== (Ms = qs.matchesPlayed) && void 0 !== Ms ? Ms : 0;
      return (0, Is.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Is.jsx)(ks, {
          icon: "hourglass",
          label: Ps("homePage:profileTimePlayed"),
          value: (0, rs.e)(qs.totalPlayMinutes)
        }), (0, Is.jsx)(ks, {
          icon: "wifi",
          label: Ps("homePage:profileLastOnline"),
          value: bs
        }), (0, Is.jsx)(ks, {
          icon: "calendar",
          label: Ps("homePage:profileJoined"),
          value: gs
        }), vs > 0 && (0, Is.jsx)(ks, {
          icon: "swords",
          label: Ps("homePage:profileMatchesPlayed"),
          value: vs.toLocaleString()
        })]
      })
    }

    function bM() {
      var ss;
      const {
        t: Ms
      } = (0, Ds.H)(), qs = (0, Ws.useNavigatePreserveSearch)(), Gs = (0, os.j)(), {
        playerName: Ss,
        playerUrlName: Hs
      } = (0, as.G)(), ks = (0, as.y)(), Ls = (0, bs.g)(ks.pathname), Ts = Ls && ("urlId" in Ls ? `urlId:${Ls.urlId}` : `name:${Ls.lowerCaseName}`), ls = (0, Ps.useRef)(Ts);
      ls.current = Ts;
      const {
        userContext: As,
        isUserContextUpdating: fs
      } = (0, Os.b)(), Rs = (0, Ps.useRef)(null), ys = (0, Ps.useRef)(null), Cs = (0, Ps.useRef)(null), es = (0, Ps.useRef)(!1), hs = (0, Ps.useRef)(null), rs = (0, Ps.useRef)((0, Ys.xc)(PM)), [bM, gM] = (0, Ps.useState)((() => {
        const ss = Ls && cs.e.peek(As, Ls);
        return ss ? {
          status: "loaded",
          profile: ss,
          playerKey: Ts
        } : {
          status: "loading"
        }
      })), [vM, FM] = (0, Ps.useState)(0);
      (0, Ps.useEffect)(Es.g, []), (0, Ps.useEffect)((() => {
        ws.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Vs.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [ks.key]);
      const zM = () => {
        const ss = (0, Ws.getPreviousLocation)();
        null === ss || ss.startsWith("/play") ? (0, Ws.navigateToHomePage)() : qs(-1)
      };
      (0, qM.b)(zM), (0, Ps.useEffect)((() => {
        var ss;
        if (fs) return;
        if (!Ls) return void gM({
          status: "notFound",
          playerKey: Ts
        });
        const Ms = "urlId" in Ls && (null === (ss = ys.current) || void 0 === ss ? void 0 : ss.urlId) === Ls.urlId && Cs.current === As;
        if (Ms && es.current) return;
        const qs = Ms ? null : cs.e.peek(As, Ls);
        let Ps = !1;
        const as = ss => "loaded" === ss.status && (ss.playerKey === Ts || "urlId" in Ls && ss.profile.urlId === Ls.urlId);
        return qs ? (Cs.current = As, es.current = !1, gM({
          status: "loaded",
          profile: qs,
          playerKey: Ts
        }), cs.e.invalidate(Ls)) : gM((ss => as(ss) ? ss : {
          status: "loading"
        })), async function(ss, Ms) {
          if ("lowerCaseName" in Ms && Ms.lowerCaseName.length > vs.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await zs.e.getPlayerProfile(ss, Ms, ds)
            }
          } catch (qs) {
            return (0, Xs.b)(qs) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", qs), {
              status: "failed"
            })
          }
        }(As, Ls).then((ss => {
          Ps || ("loaded" === ss.status && (Cs.current = As, es.current = !0), gM((Ms => "failed" === ss.status && as(Ms) ? Ms : {
            ...ss,
            playerKey: Ts
          })))
        })), () => {
          Ps = !0
        }
      }), [fs, Ts, As, vM]);
      const XM = "loading" === bM.status || bM.playerKey === Ts || "loaded" === bM.status && !!Ls && "urlId" in Ls && bM.profile.urlId === Ls.urlId ? bM : {
          status: "loading"
        },
        dM = "loaded" === XM.status ? XM.profile : null,
        oM = "loading" === XM.status ? null : function(ss) {
          if ("loaded" === ss.status) {
            const {
              profile: Ms
            } = ss;
            return (0, Fs.N)({
              urlId: Ms.urlId,
              name: Ms.player.name,
              ranks: Ms.player.ranks,
              socialLinks: Ms.socialLinks
            })
          }
          return "notFound" === ss.status ? (0, Fs.W)() : null
        }(XM),
        BM = null !== dM && void 0 !== dM && dM.urlId ? (0, bs.i)({
          urlId: dM.urlId,
          name: dM.player.name
        }) : null;
      (0, Bs.e)(BM);
      const OM = null !== dM && void 0 !== dM && dM.player.cosmetics.profileEffect ? ps.e[dM.player.cosmetics.profileEffect] : void 0,
        JM = null !== dM && !fs && As.getPlayerName().toLowerCase() === dM.player.name.toLowerCase(),
        iM = (0, ms.b)(null === dM || void 0 === dM ? void 0 : dM.player.name),
        DM = JM && As.playerHasRank("youtuber");
      ys.current = dM;
      const tM = (0, Ps.useCallback)((() => {
          if (!Ls) return Promise.resolve(!1);
          cs.e.invalidate(Ls);
          const ss = cs.e.get(As, Ls).then((Ms => {
            const qs = hs.current;
            return qs && qs !== ss ? qs : ls.current === Ts && (es.current = !0, gM({
              status: "loaded",
              profile: Ms,
              playerKey: Ts
            }), !0)
          })).catch((Ms => {
            console.error("Failed to refresh user profile", Ms);
            const qs = hs.current;
            return !(!qs || qs === ss) && qs
          }));
          return hs.current = ss, ss
        }), [Ts, As]),
        GM = (0, Ps.useCallback)((() => {
          var ss;
          const Ms = ys.current;
          return !(!Ms || null === (ss = Rs.current) || void 0 === ss || !ss.isReady()) && (Rs.current.setAllCosmetics(Ms.player.cosmetics), !0)
        }), []);
      return (0, Ps.useEffect)((() => {
        if (!dM) return;
        let ss, Ms = !1;
        const qs = () => {
          Ms || GM() || (ss = setTimeout(qs, 100))
        };
        return qs(), () => {
          Ms = !0, clearTimeout(ss)
        }
      }), [dM, GM]), (0, Is.jsxs)("div", {
        className: Ks()("PlayerProfile", {
          PlayerProfilePortrait: Gs
        }),
        children: [oM && (0, Is.jsx)(gs.b, {
          meta: oM
        }), (0, Is.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [OM && (0, Is.jsx)(OM, {}), !OM && (0, Is.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${rs.current})`
            }
          })]
        }), (0, Is.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Is.jsx)(Qs.b, {
            onClick: zM,
            children: Ms("general:back")
          }), dM && !fs && !JM && MM.featureFlags.useSocialFeatures && (0, Is.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Is.jsx)(sM.c, {
              playerName: dM.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === XM.status && (0, Is.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Is.jsx)(Us.c, {})
        }), ("notFound" === XM.status || "failed" === XM.status) && (0, Is.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Is.jsx)(ns.c, {
            name: "face-dizzy"
          }), (0, Is.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === XM.status ? Ms("socialBar:playerNotFound", {
              playerName: null !== Hs && void 0 !== Hs ? Hs : Ss
            }) : Ms("playerProfile:loadFailed")
          }), "failed" === XM.status && (0, Is.jsx)(Qs.c, {
            onClick: () => {
              FM((ss => ss + 1))
            },
            children: Ms("general:tryAgain")
          })]
        }), dM && (0, Is.jsxs)("div", {
          className: Ks()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== aM
          }),
          children: [(0, Is.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Is.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Is.jsx)(is.c, {
                text: (0, ts.u)(dM.player.ranks, dM.player.name, dM.player.nameColour),
                friendBadgeFor: iM ? dM.player.name : void 0
              })
            }), (0, Is.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Is.jsx)(Ps.Suspense, {
                fallback: (0, Is.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Is.jsx)(Us.c, {})
                }),
                children: (0, Is.jsx)(Es.c, {
                  ref: Rs,
                  onReady: () => {
                    GM()
                  }
                })
              })
            })]
          }), (0, Is.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Is.jsx)(YM, {
              profile: dM
            }), void 0 !== dM.playDays && (0, Is.jsx)(Ns, {
              playDays: dM.playDays,
              hidden: !0 === dM.playDaysHidden,
              extraPlayedDay: JM && void 0 !== dM.playDaysVisibility ? (0, us.e)(dM.player.name) : null,
              savedVisibility: null !== (ss = dM.playDaysVisibility) && void 0 !== ss ? ss : null,
              userContext: As,
              onVisibilitySaved: tM
            }, dM.player.name), aM && (0, Is.jsx)(Ps.Suspense, {
              fallback: null,
              children: (0, Is.jsx)(aM, {
                player: dM.player,
                isOwnProfile: JM
              })
            }), (dM.socialLinks.length > 0 || DM) && (0, Is.jsx)(xs.b, {
              socialLinks: dM.socialLinks,
              editable: DM,
              userContext: As,
              onLinksUpdated: tM
            }), (0, Is.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Is.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Ms("homePage:profileReleasedGames")
              }), 0 === dM.releasedGames.length && (0, Is.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Ms("homePage:profileNoReleasedGames")
              }), dM.releasedGames.length > 0 && (0, Is.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: dM.releasedGames.map((ss => (0, Is.jsx)(Zs.f, {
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
  36308: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5964),
      bs = qs(1467),
      gs = qs(1713),
      vs = qs(1785),
      Fs = qs(1831),
      zs = qs(1666),
      Xs = qs(3960),
      ds = qs(1552);
    const os = {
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

    function Bs(ss) {
      let {
        platform: Ms
      } = ss;
      const qs = "youtube" === Ms;
      return (0, ds.jsxs)("span", {
        className: as()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: qs
        }),
        children: [qs && (0, ds.jsx)(Xs.e, {
          variant: "white"
        }), !qs && (0, ds.jsx)(gs.c, {
          name: os[Ms].icon,
          kit: "brands"
        })]
      })
    }

    function Os(ss) {
      let {
        platform: Ms,
        link: qs,
        editable: Ps,
        userContext: as,
        onLinksUpdated: Xs
      } = ss;
      const {
        t: Os
      } = (0, bs.H)(), is = os[Ms];
      if (!qs && !Ps) return null;

      function Ds() {
        var ss;
        if (!as || !Xs) return;
        zs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: is.name
            }
          },
          prefixText: Ys.q[Ms],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === qs || void 0 === qs ? void 0 : qs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: qs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await Fs.e.setSocialLink(as, Ms, ss.value) : await Fs.e.clearSocialLink(as, Ms), Xs()
          } catch (qs) {
            console.error("Failed to update social link", qs), zs.NotificationProvider.showAlertPopup({
              title: qs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (qs) {
        const ss = `@${qs.handle}`;
        return (0, ds.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: is.color
          },
          href: qs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ds.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ds.jsx)(Bs, {
              platform: Ms
            }), (0, ds.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ds.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), Ps && (0, ds.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, vs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ds()
            },
            children: (0, ds.jsx)(gs.c, {
              name: "pen-to-square"
            })
          }), !Ps && (0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ds.jsx)(gs.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ds.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: is.color
        },
        ...(0, vs.X)(),
        onClick: () => {
          Ds()
        },
        children: [(0, ds.jsx)(Bs, {
          platform: Ms
        }), (0, ds.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: is.name
          }), (0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Os("homePage:profileSocialLinkAdd")
          })]
        }), (0, ds.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ds.jsx)(gs.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function is(ss) {
      let {
        socialLinks: Ms,
        editable: qs = !1,
        userContext: Ps,
        onLinksUpdated: as
      } = ss;
      if (!qs && 0 === Ms.length) return null;
      const bs = new Map(Ms.map((ss => [ss.platform, ss]))),
        gs = qs ? Ys.n : Ms.map((ss => ss.platform));
      return (0, ds.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ds.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gs.map((ss => (0, ds.jsx)(Os, {
            platform: ss,
            link: bs.get(ss),
            editable: qs,
            userContext: Ps,
            onLinksUpdated: as
          }, ss)))
        })
      })
    }
  },
  15942: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);