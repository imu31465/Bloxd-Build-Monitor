export const id = 228;
export const ids = [228];
export const modules = {
  39437: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Bj
    });
    var fs = xs(66),
      Bs = xs(1861),
      Gs = xs(456),
      Ys = xs(771),
      Xs = xs(1938),
      rs = xs(1495),
      Es = xs(1879),
      qs = xs(1831),
      Ns = xs(4221);
    const Ks = {
      retries: 2,
      minTimeout: 2e3
    };
    var ws = xs(1325),
      Ls = xs(1933),
      Vs = xs(1331),
      Fs = xs(2307),
      is = xs(1418),
      Os = xs(439),
      ps = xs(3976),
      us = xs(5382),
      gs = xs(1787),
      es = xs(1774),
      Rs = xs(1852),
      Ss = xs(4145),
      bs = xs(4161),
      Ws = xs(16048),
      cs = xs(3581),
      Hs = xs(1311),
      vs = xs.n(Hs),
      Us = xs(1676),
      Ts = xs(1518);

    function ys(ss) {
      let {
        icon: ds,
        label: xs,
        value: fs
      } = ss;
      return (0, Ts.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Ts.jsx)(Us.e, {
          name: ds,
          className: "PlayerProfileStatIcon"
        }), (0, Ts.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Ts.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: xs
          }), (0, Ts.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: fs
          })]
        })]
      })
    }
    var Zs = xs(36522),
      Cs = xs(5806),
      As = xs(1477),
      zs = xs(1636);
    var as = xs(5012),
      ls = xs(1646);

    function os(ss, ds, xs) {
      const fs = [];
      for (let Bs = xs - (0, Cs.p)(xs); Bs + Cs.d > ds; Bs -= Cs.d) {
        const Gs = [];
        for (let fs = Bs; fs < Bs + Cs.d; fs++) Gs.push(fs < ds || fs > xs ? null : {
          day: fs,
          played: ss.has(fs)
        });
        fs.push({
          start: Bs,
          days: Gs
        })
      }
      return fs
    }
    const ms = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function Is(ss, ds) {
      var xs;
      const fs = new Date(ds * Gs.g);
      if (ss !== As.d.ENGLISH) return new Intl.DateTimeFormat(ss, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(fs);
      const Bs = fs.getUTCDate(),
        Ys = null !== (xs = ms[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(Bs)]) && void 0 !== xs ? xs : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(fs)} ${Bs}${Ys}`
    }
    const Qs = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function ks(ss) {
      return ss instanceof HTMLElement && void 0 !== ss.dataset.day ? {
        element: ss,
        day: Number(ss.dataset.day)
      } : null
    }
    const Ps = (0, fs.memo)((function(ss) {
      var ds;
      let {
        playDays: xs,
        hidden: Bs,
        extraPlayedDay: Ys,
        savedVisibility: Xs,
        userContext: rs,
        onVisibilitySaved: Es
      } = ss;
      const {
        t: Ns,
        selectedLanguage: Ks
      } = (0, is.I)(), [ws, Ls] = (0, fs.useState)("last12Months"), [Vs, Fs] = (0, fs.useState)(null), {
        visibility: Os,
        setVisibility: ps
      } = function(ss, ds, xs) {
        const [Bs, Gs] = (0, fs.useState)(null), Ys = (0, fs.useRef)(0), Xs = (0, fs.useRef)(null), rs = (0, fs.useRef)(Promise.resolve()), Es = (0, fs.useRef)(!0);
        return (0, fs.useEffect)((() => (Es.current = !0, () => {
          Es.current = !1
        })), []), {
          visibility: null === ds ? null : null !== Bs && void 0 !== Bs ? Bs : ds,
          setVisibility: (0, fs.useCallback)((ds => {
            const fs = ++Ys.current;
            Gs(ds), rs.current = rs.current.then((() => qs.b.setPlayDaysVisibility(ss, ds))).then((() => {
              Xs.current = ds, fs === Ys.current && xs()
            }), (ss => {
              var ds;
              (console.error("Failed to set play days visibility", ss), fs === Ys.current) && (Es.current && (Gs(Xs.current), zs.NotificationProvider.showAlertPopup({
                title: null !== (ds = null === ss || void 0 === ss ? void 0 : ss.errorMessageForUser) && void 0 !== ds ? ds : "general:error",
                confirmText: "general:ok"
              })), xs().then((ss => {
                ss && Es.current && fs === Ys.current && Gs(null)
              })))
            }))
          }), [ss, xs])
        }
      }(rs, Xs, Es), {
        played: us,
        lastDay: gs
      } = (0, fs.useMemo)((() => {
        const ss = new Set((0, Cs.o)(xs));
        return null !== Ys && ss.add(Ys), {
          played: ss,
          lastDay: Math.max((0, Cs.l)(), ...ss)
        }
      }), [xs, Ys]), es = (0, Cs.t)(gs), {
        weeks: Rs,
        daysPlayed: Ss,
        streak: bs
      } = (0, fs.useMemo)((() => {
        const {
          first: ss,
          last: ds
        } = (0, Cs.k)(ws, gs);
        let xs = 0;
        for (const fs of us) fs >= ss && fs <= ds && xs++;
        return {
          weeks: os(us, ss, ds),
          daysPlayed: xs,
          streak: (0, Cs.j)(us, gs)
        }
      }), [us, gs, ws]), Ws = (0, fs.useMemo)((() => {
        const ss = [{
          value: "last12Months",
          label: Ns("homePage:profileDaysPlayedLast12Months")
        }];
        for (let ds = es; ds >= Cs.h; ds--) ss.push({
          value: String(ds),
          label: String(ds)
        });
        return ss
      }), [es, Ns]), cs = (0, fs.useMemo)((() => new Intl.DateTimeFormat(Ks.code, {
        month: "short",
        timeZone: "UTC"
      })), [Ks.code]), Hs = (0, fs.useMemo)((() => Cs.v.map((ss => ({
        value: ss,
        label: Ns(Qs[ss])
      })))), [Ns]), Us = (0, fs.useCallback)((ss => {
        if ("mouse" !== ss.pointerType) return;
        const ds = ks(ss.target),
          xs = ss.target === ss.currentTarget || ss.target instanceof HTMLElement && ss.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === ds && xs || Fs(ds)
      }), []), ys = (0, fs.useCallback)((ss => {
        "mouse" === ss.pointerType && Fs(null)
      }), []), Zs = (0, fs.useCallback)((ss => {
        Fs(ks(ss.target))
      }), []), As = (0, fs.useCallback)((() => {
        Fs(null)
      }), []);
      return (0, Ts.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [Bs && (0, Ts.jsxs)(Ts.Fragment, {
          children: [(0, Ts.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: Ns("homePage:profileDaysPlayed")
          }), (0, Ts.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: Ns("homePage:profileDaysPlayedHidden")
          })]
        }), !Bs && (0, Ts.jsxs)(Ts.Fragment, {
          children: [(0, Ts.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, Ts.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === Ss ? Ns("homePage:profileDaysPlayedCountOne") : Ns("homePage:profileDaysPlayedCount", {
                count: Ss.toLocaleString(Ks.code)
              })
            }), bs > 0 && (0, Ts.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: Ns("homePage:profileDaysPlayedStreak", {
                count: bs.toLocaleString(Ks.code)
              })
            }), (0, Ts.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, Ts.jsx)(as.d, {
                options: Ws,
                value: null !== (ds = Ws.find((ss => ss.value === String(ws)))) && void 0 !== ds ? ds : Ws[0],
                onChange: ss => {
                  Fs(null), Ls("last12Months" === ss.value ? "last12Months" : Number(ss.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== Os && (0, Ts.jsx)(as.d, {
                options: Hs,
                value: Os,
                label: Ns("homePage:profileVisibility"),
                onChange: ss => {
                  ss.value !== Os && ps(ss.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, Ts.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: Us,
            onPointerLeave: ys,
            onClick: Zs,
            children: Rs.map((ss => {
              let {
                start: ds,
                days: xs
              } = ss;
              const fs = function(ss) {
                for (const ds of ss)
                  if (null !== ds && 1 === new Date(ds.day * Gs.g).getUTCDate()) return ds.day;
                return null
              }(xs);
              return (0, Ts.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, Ts.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === fs ? null : cs.format(fs * Gs.g)
                }), xs.map(((ss, ds) => (0, Ts.jsx)("div", {
                  className: vs()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === ss || void 0 === ss ? void 0 : ss.played,
                    PlayerProfilePlayGraphOutside: null === ss,
                    PlayerProfilePlayGraphShown: null !== ss && ss.day === (null === Vs || void 0 === Vs ? void 0 : Vs.day)
                  }),
                  "data-day": null === ss ? void 0 : ss.day
                }, ds)))]
              }, ds)
            }))
          }), null !== Vs && (0, Ts.jsx)(ls.f, {
            reference: Vs.element,
            placement: "top",
            className: "",
            onPressOutside: As,
            children: Is(Ks.code, Vs.day)
          })]
        })]
      })
    }));
    var ns = xs(5799),
      Ms = xs(16),
      ts = xs(2367),
      hs = xs(4391),
      Ds = xs(2413),
      sj = xs(5481),
      jj = xs(117),
      dj = xs(5961);
    const xj = [Ws],
      fj = (0, ps.e)() ? (0, fs.lazy)((() => Promise.all([xs.e(277), xs.e(337), xs.e(276), xs.e(279), xs.e(338), xs.e(187)]).then((() => xs(54272))))) : null;

    function Jj(ss) {
      var ds;
      let {
        profile: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, is.I)();
      let Ys = fs("homePage:profileUnknown");
      if (xs.lastOnline) {
        const ss = (0, is.q)(Bs.code, "homePage:profileTimeAgo");
        Ys = fs("homePage:profileTimeAgo", {
          time: (0, Gs.tb)(ss, xs.lastOnline, Date.now())
        })
      }
      let Xs = fs("homePage:profileUnknown");
      xs.accountCreatedAt && (Xs = new Date(xs.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const rs = null !== (ds = xs.matchesPlayed) && void 0 !== ds ? ds : 0;
      return (0, Ts.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Ts.jsx)(ys, {
          icon: "hourglass",
          label: fs("homePage:profileTimePlayed"),
          value: (0, hs.d)(xs.totalPlayMinutes)
        }), (0, Ts.jsx)(ys, {
          icon: "wifi",
          label: fs("homePage:profileLastOnline"),
          value: Ys
        }), (0, Ts.jsx)(ys, {
          icon: "calendar",
          label: fs("homePage:profileJoined"),
          value: Xs
        }), rs > 0 && (0, Ts.jsx)(ys, {
          icon: "swords",
          label: fs("homePage:profileMatchesPlayed"),
          value: rs.toLocaleString()
        })]
      })
    }

    function Bj() {
      var ss;
      const {
        t: ds
      } = (0, is.I)(), xs = (0, Rs.useNavigatePreserveSearch)(), ps = (0, ws.i)(), {
        playerName: Ws,
        playerUrlName: Hs
      } = (0, Bs.G)(), ys = (0, Bs.v)(), Cs = (0, Ys.f)(ys.pathname), As = Cs && ("urlId" in Cs ? `urlId:${Cs.urlId}` : `name:${Cs.lowerCaseName}`), zs = (0, fs.useRef)(As);
      zs.current = As;
      const {
        userContext: as,
        isUserContextUpdating: ls
      } = (0, Vs.d)(), os = (0, fs.useRef)(null), ms = (0, fs.useRef)(null), Is = (0, fs.useRef)(null), Qs = (0, fs.useRef)(!1), ks = (0, fs.useRef)(null), hs = (0, fs.useRef)((0, Gs.Kc)(xj)), [Bj, Gj] = (0, fs.useState)((() => {
        const ss = Cs && bs.c.peek(as, Cs);
        return ss ? {
          status: "loaded",
          profile: ss,
          playerKey: As
        } : {
          status: "loading"
        }
      })), [Yj, Xj] = (0, fs.useState)(0);
      (0, fs.useEffect)(Ss.e, []), (0, fs.useEffect)((() => {
        ts.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Ms.c.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [ys.key]);
      const rj = () => {
        const ss = (0, Rs.getPreviousLocation)();
        null === ss || ss.startsWith("/play") ? (0, Rs.navigateToHomePage)() : xs(-1)
      };
      (0, dj.b)(rj), (0, fs.useEffect)((() => {
        var ss;
        if (ls) return;
        if (!Cs) return void Gj({
          status: "notFound",
          playerKey: As
        });
        const ds = "urlId" in Cs && (null === (ss = ms.current) || void 0 === ss ? void 0 : ss.urlId) === Cs.urlId && Is.current === as;
        if (ds && Qs.current) return;
        const xs = ds ? null : bs.c.peek(as, Cs);
        let fs = !1;
        const Bs = ss => "loaded" === ss.status && (ss.playerKey === As || "urlId" in Cs && ss.profile.urlId === Cs.urlId);
        return xs ? (Is.current = as, Qs.current = !1, Gj({
          status: "loaded",
          profile: xs,
          playerKey: As
        }), bs.c.invalidate(Cs)) : Gj((ss => Bs(ss) ? ss : {
          status: "loading"
        })), async function(ss, ds) {
          if ("lowerCaseName" in ds && ds.lowerCaseName.length > rs.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await qs.b.getPlayerProfile(ss, ds, Ks)
            }
          } catch (xs) {
            return (0, Ns.d)(xs) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", xs), {
              status: "failed"
            })
          }
        }(as, Cs).then((ss => {
          fs || ("loaded" === ss.status && (Is.current = as, Qs.current = !0), Gj((ds => "failed" === ss.status && Bs(ds) ? ds : {
            ...ss,
            playerKey: As
          })))
        })), () => {
          fs = !0
        }
      }), [ls, As, as, Yj]);
      const Ej = "loading" === Bj.status || Bj.playerKey === As || "loaded" === Bj.status && !!Cs && "urlId" in Cs && Bj.profile.urlId === Cs.urlId ? Bj : {
          status: "loading"
        },
        qj = "loaded" === Ej.status ? Ej.profile : null,
        Nj = "loading" === Ej.status ? null : function(ss) {
          if ("loaded" === ss.status) {
            const {
              profile: ds
            } = ss;
            return (0, Es.R)({
              urlId: ds.urlId,
              name: ds.player.name,
              ranks: ds.player.ranks,
              socialLinks: ds.socialLinks
            })
          }
          return "notFound" === ss.status ? (0, Es.$)() : null
        }(Ej),
        Kj = null !== qj && void 0 !== qj && qj.urlId ? (0, Ys.j)({
          urlId: qj.urlId,
          name: qj.player.name
        }) : null;
      (0, Ls.e)(Kj);
      const wj = null !== qj && void 0 !== qj && qj.player.cosmetics.profileEffect ? cs.h[qj.player.cosmetics.profileEffect] : void 0,
        Lj = null !== qj && !ls && as.getPlayerName().toLowerCase() === qj.player.name.toLowerCase(),
        Vj = (0, Ds.d)(null === qj || void 0 === qj ? void 0 : qj.player.name),
        Fj = Lj && as.playerHasRank("youtuber");
      ms.current = qj;
      const ij = (0, fs.useCallback)((() => {
          if (!Cs) return Promise.resolve(!1);
          bs.c.invalidate(Cs);
          const ss = bs.c.get(as, Cs).then((ds => {
            const xs = ks.current;
            return xs && xs !== ss ? xs : zs.current === As && (Qs.current = !0, Gj({
              status: "loaded",
              profile: ds,
              playerKey: As
            }), !0)
          })).catch((ds => {
            console.error("Failed to refresh user profile", ds);
            const xs = ks.current;
            return !(!xs || xs === ss) && xs
          }));
          return ks.current = ss, ss
        }), [As, as]),
        Oj = (0, fs.useCallback)((() => {
          var ss;
          const ds = ms.current;
          return !(!ds || null === (ss = os.current) || void 0 === ss || !ss.isReady()) && (os.current.setAllCosmetics(ds.player.cosmetics), !0)
        }), []);
      return (0, fs.useEffect)((() => {
        if (!qj) return;
        let ss, ds = !1;
        const xs = () => {
          ds || Oj() || (ss = setTimeout(xs, 100))
        };
        return xs(), () => {
          ds = !0, clearTimeout(ss)
        }
      }), [qj, Oj]), (0, Ts.jsxs)("div", {
        className: vs()("PlayerProfile", {
          PlayerProfilePortrait: ps
        }),
        children: [Nj && (0, Ts.jsx)(Xs.c, {
          meta: Nj
        }), (0, Ts.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [wj && (0, Ts.jsx)(wj, {}), !wj && (0, Ts.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${hs.current})`
            }
          })]
        }), (0, Ts.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Ts.jsx)(es.d, {
            onClick: rj,
            children: ds("general:back")
          }), qj && !ls && !Lj && jj.featureFlags.useSocialFeatures && (0, Ts.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Ts.jsx)(sj.b, {
              playerName: qj.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Ej.status && (0, Ts.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Ts.jsx)(gs.d, {})
        }), ("notFound" === Ej.status || "failed" === Ej.status) && (0, Ts.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Ts.jsx)(Us.e, {
            name: "face-dizzy"
          }), (0, Ts.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Ej.status ? ds("socialBar:playerNotFound", {
              playerName: null !== Hs && void 0 !== Hs ? Hs : Ws
            }) : ds("playerProfile:loadFailed")
          }), "failed" === Ej.status && (0, Ts.jsx)(es.e, {
            onClick: () => {
              Xj((ss => ss + 1))
            },
            children: ds("general:tryAgain")
          })]
        }), qj && (0, Ts.jsxs)("div", {
          className: vs()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== fj
          }),
          children: [(0, Ts.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Ts.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Ts.jsx)(Fs.e, {
                text: (0, Os.s)(qj.player.ranks, qj.player.name, qj.player.nameColour),
                friendBadgeFor: Vj ? qj.player.name : void 0
              })
            }), (0, Ts.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Ts.jsx)(fs.Suspense, {
                fallback: (0, Ts.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Ts.jsx)(gs.d, {})
                }),
                children: (0, Ts.jsx)(Ss.d, {
                  ref: os,
                  onReady: () => {
                    Oj()
                  }
                })
              })
            })]
          }), (0, Ts.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Ts.jsx)(Jj, {
              profile: qj
            }), void 0 !== qj.playDays && (0, Ts.jsx)(Ps, {
              playDays: qj.playDays,
              hidden: !0 === qj.playDaysHidden,
              extraPlayedDay: Lj && void 0 !== qj.playDaysVisibility ? (0, ns.c)(qj.player.name) : null,
              savedVisibility: null !== (ss = qj.playDaysVisibility) && void 0 !== ss ? ss : null,
              userContext: as,
              onVisibilitySaved: ij
            }, qj.player.name), fj && (0, Ts.jsx)(fs.Suspense, {
              fallback: null,
              children: (0, Ts.jsx)(fj, {
                player: qj.player,
                isOwnProfile: Lj
              })
            }), (qj.socialLinks.length > 0 || Fj) && (0, Ts.jsx)(Zs.b, {
              socialLinks: qj.socialLinks,
              editable: Fj,
              userContext: as,
              onLinksUpdated: ij
            }), (0, Ts.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Ts.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: ds("homePage:profileReleasedGames")
              }), 0 === qj.releasedGames.length && (0, Ts.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: ds("homePage:profileNoReleasedGames")
              }), qj.releasedGames.length > 0 && (0, Ts.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: qj.releasedGames.map((ss => (0, Ts.jsx)(us.f, {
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
  36522: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6048),
      Ys = xs(1418),
      Xs = xs(1676),
      rs = xs(1774),
      Es = xs(1831),
      qs = xs(1636),
      Ns = xs(3971),
      Ks = xs(1518);
    const ws = {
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

    function Ls(ss) {
      let {
        platform: ds
      } = ss;
      const xs = "youtube" === ds;
      return (0, Ks.jsxs)("span", {
        className: Bs()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: xs
        }),
        children: [xs && (0, Ks.jsx)(Ns.d, {
          variant: "white"
        }), !xs && (0, Ks.jsx)(Xs.e, {
          name: ws[ds].icon,
          kit: "brands"
        })]
      })
    }

    function Vs(ss) {
      let {
        platform: ds,
        link: xs,
        editable: fs,
        userContext: Bs,
        onLinksUpdated: Ns
      } = ss;
      const {
        t: Vs
      } = (0, Ys.I)(), Fs = ws[ds];
      if (!xs && !fs) return null;

      function is() {
        var ss;
        if (!Bs || !Ns) return;
        qs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Fs.name
            }
          },
          prefixText: Gs.A[ds],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === xs || void 0 === xs ? void 0 : xs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: xs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await Es.b.setSocialLink(Bs, ds, ss.value) : await Es.b.clearSocialLink(Bs, ds), Ns()
          } catch (xs) {
            console.error("Failed to update social link", xs), qs.NotificationProvider.showAlertPopup({
              title: xs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (xs) {
        const ss = `@${xs.handle}`;
        return (0, Ks.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Fs.color
          },
          href: xs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ks.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ks.jsx)(Ls, {
              platform: ds
            }), (0, Ks.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ks.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), fs && (0, Ks.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rs.ib)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), is()
            },
            children: (0, Ks.jsx)(Xs.e, {
              name: "pen-to-square"
            })
          }), !fs && (0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ks.jsx)(Xs.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Fs.color
        },
        ...(0, rs.ib)(),
        onClick: () => {
          is()
        },
        children: [(0, Ks.jsx)(Ls, {
          platform: ds
        }), (0, Ks.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Fs.name
          }), (0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Vs("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ks.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ks.jsx)(Xs.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        socialLinks: ds,
        editable: xs = !1,
        userContext: fs,
        onLinksUpdated: Bs
      } = ss;
      if (!xs && 0 === ds.length) return null;
      const Ys = new Map(ds.map((ss => [ss.platform, ss]))),
        Xs = xs ? Gs.x : ds.map((ss => ss.platform));
      return (0, Ks.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ks.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Xs.map((ss => (0, Ks.jsx)(Vs, {
            platform: ss,
            link: Ys.get(ss),
            editable: xs,
            userContext: fs,
            onLinksUpdated: Bs
          }, ss)))
        })
      })
    }
  },
  16048: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);