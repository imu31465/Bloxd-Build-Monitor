export const id = 223;
export const ids = [223];
export const modules = {
  38526: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => pL
    });
    var pr = tr(72),
      sr = tr(1746),
      Kr = tr(388),
      Cr = tr(1374),
      br = tr(1835),
      kr = tr(1407),
      Sr = tr(1764),
      Rr = tr(1716),
      Nr = tr(4023);
    const yr = {
      retries: 2,
      minTimeout: 2e3
    };
    var qr = tr(1231),
      Br = tr(1828),
      ar = tr(1239),
      er = tr(2207),
      Zr = tr(1317),
      vr = tr(1362),
      wr = tr(5076),
      xr = tr(1548),
      jr = tr(1678),
      gr = tr(1735),
      cr = tr(3955),
      lr = tr(3971),
      fr = tr(15394),
      ur = tr(3372),
      Hr = tr(1218),
      Er = tr.n(Hr),
      Yr = tr(1554),
      Fr = tr(1423);

    function ir(rr) {
      let {
        icon: Lr,
        label: tr,
        value: pr
      } = rr;
      return (0, Fr.jsxs)("div", {
        className: "PlayerProfileStat",
        children: [(0, Fr.jsx)(Yr.d, {
          name: Lr,
          className: "PlayerProfileStatIcon"
        }), (0, Fr.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Fr.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: tr
          }), (0, Fr.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: pr
          })]
        })]
      })
    }
    var nr = tr(35823),
      Dr = tr(5543),
      Tr = tr(1389),
      Jr = tr(1583);
    var Wr = tr(4672),
      Pr = tr(1595);

    function or(rr, Lr, tr) {
      const pr = [];
      for (let sr = tr - (0, Dr.s)(tr); sr + Dr.e > Lr; sr -= Dr.e) {
        const Kr = [];
        for (let pr = sr; pr < sr + Dr.e; pr++) Kr.push(pr < Lr || pr > tr ? null : {
          day: pr,
          played: rr.has(pr)
        });
        pr.push({
          start: sr,
          days: Kr
        })
      }
      return pr
    }
    const Or = {
      one: "st",
      two: "nd",
      few: "rd",
      other: "th"
    };

    function Ar(rr, Lr) {
      var tr;
      const pr = new Date(Lr * Kr.l);
      if (rr !== Tr.c.ENGLISH) return new Intl.DateTimeFormat(rr, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(pr);
      const sr = pr.getUTCDate(),
        Cr = null !== (tr = Or[new Intl.PluralRules("en", {
          type: "ordinal"
        }).select(sr)]) && void 0 !== tr ? tr : "th";
      return `${new Intl.DateTimeFormat("en",{month:"short",timeZone:"UTC"}).format(pr)} ${sr}${Cr}`
    }
    const dr = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Ir(rr) {
      return rr instanceof HTMLElement && void 0 !== rr.dataset.day ? {
        element: rr,
        day: Number(rr.dataset.day)
      } : null
    }
    const Xr = (0, pr.memo)((function(rr) {
      var Lr;
      let {
        playDays: tr,
        hidden: sr,
        extraPlayedDay: Cr,
        savedVisibility: br,
        userContext: kr,
        onVisibilitySaved: Sr
      } = rr;
      const {
        t: Nr,
        selectedLanguage: yr
      } = (0, Zr.z)(), [qr, Br] = (0, pr.useState)("last12Months"), [ar, er] = (0, pr.useState)(null), {
        visibility: vr,
        setVisibility: wr
      } = function(rr, Lr, tr) {
        const [sr, Kr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(0), br = (0, pr.useRef)(null), kr = (0, pr.useRef)(Promise.resolve()), Sr = (0, pr.useRef)(!0);
        return (0, pr.useEffect)((() => (Sr.current = !0, () => {
          Sr.current = !1
        })), []), {
          visibility: null === Lr ? null : null !== sr && void 0 !== sr ? sr : Lr,
          setVisibility: (0, pr.useCallback)((Lr => {
            const pr = ++Cr.current;
            Kr(Lr), kr.current = kr.current.then((() => Rr.c.setPlayDaysVisibility(rr, Lr))).then((() => {
              br.current = Lr, pr === Cr.current && tr()
            }), (rr => {
              var Lr;
              (console.error("Failed to set play days visibility", rr), pr === Cr.current) && (Sr.current && (Kr(br.current), Jr.NotificationProvider.showAlertPopup({
                title: null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.errorMessageForUser) && void 0 !== Lr ? Lr : "general:error",
                confirmText: "general:ok"
              })), tr().then((rr => {
                rr && Sr.current && pr === Cr.current && Kr(null)
              })))
            }))
          }), [rr, tr])
        }
      }(kr, br, Sr), {
        played: xr,
        lastDay: jr
      } = (0, pr.useMemo)((() => {
        const rr = new Set((0, Dr.r)(tr));
        return null !== Cr && rr.add(Cr), {
          played: rr,
          lastDay: Math.max((0, Dr.o)(), ...rr)
        }
      }), [tr, Cr]), gr = (0, Dr.t)(jr), {
        weeks: cr,
        daysPlayed: lr,
        streak: fr
      } = (0, pr.useMemo)((() => {
        const {
          first: rr,
          last: Lr
        } = (0, Dr.m)(qr, jr);
        let tr = 0;
        for (const pr of xr) pr >= rr && pr <= Lr && tr++;
        return {
          weeks: or(xr, rr, Lr),
          daysPlayed: tr,
          streak: (0, Dr.k)(xr, jr)
        }
      }), [xr, jr, qr]), ur = (0, pr.useMemo)((() => {
        const rr = [{
          value: "last12Months",
          label: Nr("homePage:profileDaysPlayedLast12Months")
        }];
        for (let Lr = gr; Lr >= Dr.g; Lr--) rr.push({
          value: String(Lr),
          label: String(Lr)
        });
        return rr
      }), [gr, Nr]), Hr = (0, pr.useMemo)((() => new Intl.DateTimeFormat(yr.code, {
        month: "short",
        timeZone: "UTC"
      })), [yr.code]), Yr = (0, pr.useMemo)((() => Dr.w.map((rr => ({
        value: rr,
        label: Nr(dr[rr])
      })))), [Nr]), ir = (0, pr.useCallback)((rr => {
        if ("mouse" !== rr.pointerType) return;
        const Lr = Ir(rr.target),
          tr = rr.target === rr.currentTarget || rr.target instanceof HTMLElement && rr.target.classList.contains("PlayerProfilePlayGraphWeek");
        null === Lr && tr || er(Lr)
      }), []), nr = (0, pr.useCallback)((rr => {
        "mouse" === rr.pointerType && er(null)
      }), []), Tr = (0, pr.useCallback)((rr => {
        er(Ir(rr.target))
      }), []), Or = (0, pr.useCallback)((() => {
        er(null)
      }), []);
      return (0, Fr.jsxs)("div", {
        className: "PlayerProfilePlayGraph",
        children: [sr && (0, Fr.jsxs)(Fr.Fragment, {
          children: [(0, Fr.jsx)("div", {
            className: "PlayerProfilePlayGraphTitle SmallTextBold",
            children: Nr("homePage:profileDaysPlayed")
          }), (0, Fr.jsx)("div", {
            className: "PlayerProfilePlayGraphHidden",
            children: Nr("homePage:profileDaysPlayedHidden")
          })]
        }), !sr && (0, Fr.jsxs)(Fr.Fragment, {
          children: [(0, Fr.jsxs)("div", {
            className: "PlayerProfilePlayGraphHeader",
            children: [(0, Fr.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: 1 === lr ? Nr("homePage:profileDaysPlayedCountOne") : Nr("homePage:profileDaysPlayedCount", {
                count: lr.toLocaleString(yr.code)
              })
            }), fr > 0 && (0, Fr.jsx)("div", {
              className: "PlayerProfilePlayGraphStreak SmallTextLight",
              children: Nr("homePage:profileDaysPlayedStreak", {
                count: fr.toLocaleString(yr.code)
              })
            }), (0, Fr.jsxs)("div", {
              className: "PlayerProfilePlayGraphControls",
              children: [(0, Fr.jsx)(Wr.b, {
                options: ur,
                value: null !== (Lr = ur.find((rr => rr.value === String(qr)))) && void 0 !== Lr ? Lr : ur[0],
                onChange: rr => {
                  er(null), Br("last12Months" === rr.value ? "last12Months" : Number(rr.value))
                },
                compact: !0,
                keyboard: !0
              }), null !== vr && (0, Fr.jsx)(Wr.b, {
                options: Yr,
                value: vr,
                label: Nr("homePage:profileVisibility"),
                onChange: rr => {
                  rr.value !== vr && wr(rr.value)
                },
                compact: !0,
                keyboard: !0
              })]
            })]
          }), (0, Fr.jsx)("div", {
            className: "PlayerProfilePlayGraphWeeks",
            onPointerOver: ir,
            onPointerLeave: nr,
            onClick: Tr,
            children: cr.map((rr => {
              let {
                start: Lr,
                days: tr
              } = rr;
              const pr = function(rr) {
                for (const Lr of rr)
                  if (null !== Lr && 1 === new Date(Lr.day * Kr.l).getUTCDate()) return Lr.day;
                return null
              }(tr);
              return (0, Fr.jsxs)("div", {
                className: "PlayerProfilePlayGraphWeek",
                children: [(0, Fr.jsx)("div", {
                  className: "PlayerProfilePlayGraphMonth",
                  children: null === pr ? null : Hr.format(pr * Kr.l)
                }), tr.map(((rr, Lr) => (0, Fr.jsx)("div", {
                  className: Er()("PlayerProfilePlayGraphDay", {
                    PlayerProfilePlayGraphPlayed: null === rr || void 0 === rr ? void 0 : rr.played,
                    PlayerProfilePlayGraphOutside: null === rr,
                    PlayerProfilePlayGraphShown: null !== rr && rr.day === (null === ar || void 0 === ar ? void 0 : ar.day)
                  }),
                  "data-day": null === rr ? void 0 : rr.day
                }, Lr)))]
              }, Lr)
            }))
          }), null !== ar && (0, Fr.jsx)(Pr.m, {
            reference: ar.element,
            placement: "top",
            className: "",
            onPressOutside: Or,
            children: Ar(yr.code, ar.day)
          })]
        })]
      })
    }));
    var Mr = tr(5535),
      hr = tr(26),
      mr = tr(2237),
      Gr = tr(5200),
      Qr = tr(2354),
      Vr = tr(5178),
      zr = tr(107),
      Ur = tr(5700);
    const rL = [fr],
      LL = null;

    function tL(rr) {
      var Lr;
      let {
        profile: tr
      } = rr;
      const {
        t: pr,
        selectedLanguage: sr
      } = (0, Zr.z)();
      let Cr = pr("homePage:profileUnknown");
      if (tr.lastOnline) {
        const rr = (0, Zr.m)(sr.code, "homePage:profileTimeAgo");
        Cr = pr("homePage:profileTimeAgo", {
          time: (0, Kr.mb)(rr, tr.lastOnline, Date.now())
        })
      }
      let br = pr("homePage:profileUnknown");
      tr.accountCreatedAt && (br = new Date(tr.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const kr = null !== (Lr = tr.matchesPlayed) && void 0 !== Lr ? Lr : 0;
      return (0, Fr.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [(0, Fr.jsx)(ir, {
          icon: "hourglass",
          label: pr("homePage:profileTimePlayed"),
          value: (0, Gr.e)(tr.totalPlayMinutes)
        }), (0, Fr.jsx)(ir, {
          icon: "wifi",
          label: pr("homePage:profileLastOnline"),
          value: Cr
        }), (0, Fr.jsx)(ir, {
          icon: "calendar",
          label: pr("homePage:profileJoined"),
          value: br
        }), kr > 0 && (0, Fr.jsx)(ir, {
          icon: "swords",
          label: pr("homePage:profileMatchesPlayed"),
          value: kr.toLocaleString()
        })]
      })
    }

    function pL() {
      var rr;
      const {
        t: Lr
      } = (0, Zr.z)(), tr = (0, gr.useNavigatePreserveSearch)(), fr = (0, qr.g)(), {
        playerName: Hr,
        playerUrlName: ir
      } = (0, sr.x)(), Dr = (0, sr.p)(), Tr = (0, Cr.h)(Dr.pathname), Jr = Tr && ("urlId" in Tr ? `urlId:${Tr.urlId}` : `name:${Tr.lowerCaseName}`), Wr = (0, pr.useRef)(Jr);
      Wr.current = Jr;
      const {
        userContext: Pr,
        isUserContextUpdating: or
      } = (0, ar.b)(), Or = (0, pr.useRef)(null), Ar = (0, pr.useRef)(null), dr = (0, pr.useRef)(null), Ir = (0, pr.useRef)(!1), Gr = (0, pr.useRef)(null), pL = (0, pr.useRef)((0, Kr.wc)(rL)), [sL, KL] = (0, pr.useState)((() => {
        const rr = Tr && lr.b.peek(Pr, Tr);
        return rr ? {
          status: "loaded",
          profile: rr,
          playerKey: Jr
        } : {
          status: "loading"
        }
      })), [CL, bL] = (0, pr.useState)(0);
      (0, pr.useEffect)(cr.c, []), (0, pr.useEffect)((() => {
        mr.gameBridge.send("leaveGame", {
          reloadPath: null
        }), hr.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [Dr.key]);
      const kL = () => {
        const rr = (0, gr.getPreviousLocation)();
        null === rr || rr.startsWith("/play") ? (0, gr.navigateToHomePage)() : tr(-1)
      };
      (0, Ur.b)(kL), (0, pr.useEffect)((() => {
        var rr;
        if (or) return;
        if (!Tr) return void KL({
          status: "notFound",
          playerKey: Jr
        });
        const Lr = "urlId" in Tr && (null === (rr = Ar.current) || void 0 === rr ? void 0 : rr.urlId) === Tr.urlId && dr.current === Pr;
        if (Lr && Ir.current) return;
        const tr = Lr ? null : lr.b.peek(Pr, Tr);
        let pr = !1;
        const sr = rr => "loaded" === rr.status && (rr.playerKey === Jr || "urlId" in Tr && rr.profile.urlId === Tr.urlId);
        return tr ? (dr.current = Pr, Ir.current = !1, KL({
          status: "loaded",
          profile: tr,
          playerKey: Jr
        }), lr.b.invalidate(Tr)) : KL((rr => sr(rr) ? rr : {
          status: "loading"
        })), async function(rr, Lr) {
          if ("lowerCaseName" in Lr && Lr.lowerCaseName.length > kr.f) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Rr.c.getPlayerProfile(rr, Lr, yr)
            }
          } catch (tr) {
            return (0, Nr.b)(tr) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", tr), {
              status: "failed"
            })
          }
        }(Pr, Tr).then((rr => {
          pr || ("loaded" === rr.status && (dr.current = Pr, Ir.current = !0), KL((Lr => "failed" === rr.status && sr(Lr) ? Lr : {
            ...rr,
            playerKey: Jr
          })))
        })), () => {
          pr = !0
        }
      }), [or, Jr, Pr, CL]);
      const SL = "loading" === sL.status || sL.playerKey === Jr || "loaded" === sL.status && !!Tr && "urlId" in Tr && sL.profile.urlId === Tr.urlId ? sL : {
          status: "loading"
        },
        RL = "loaded" === SL.status ? SL.profile : null,
        NL = "loading" === SL.status ? null : function(rr) {
          if ("loaded" === rr.status) {
            const {
              profile: Lr
            } = rr;
            return (0, Sr.T)({
              urlId: Lr.urlId,
              name: Lr.player.name,
              ranks: Lr.player.ranks,
              socialLinks: Lr.socialLinks
            })
          }
          return "notFound" === rr.status ? (0, Sr.bb)() : null
        }(SL),
        yL = null !== RL && void 0 !== RL && RL.urlId ? (0, Cr.l)({
          urlId: RL.urlId,
          name: RL.player.name
        }) : null;
      (0, Br.e)(yL);
      const qL = null !== RL && void 0 !== RL && RL.player.cosmetics.profileEffect ? ur.d[RL.player.cosmetics.profileEffect] : void 0,
        BL = null !== RL && !or && Pr.getPlayerName().toLowerCase() === RL.player.name.toLowerCase(),
        aL = (0, Qr.d)(null === RL || void 0 === RL ? void 0 : RL.player.name),
        eL = BL && Pr.playerHasRank("youtuber");
      Ar.current = RL;
      const ZL = (0, pr.useCallback)((() => {
          if (!Tr) return Promise.resolve(!1);
          lr.b.invalidate(Tr);
          const rr = lr.b.get(Pr, Tr).then((Lr => {
            const tr = Gr.current;
            return tr && tr !== rr ? tr : Wr.current === Jr && (Ir.current = !0, KL({
              status: "loaded",
              profile: Lr,
              playerKey: Jr
            }), !0)
          })).catch((Lr => {
            console.error("Failed to refresh user profile", Lr);
            const tr = Gr.current;
            return !(!tr || tr === rr) && tr
          }));
          return Gr.current = rr, rr
        }), [Jr, Pr]),
        vL = (0, pr.useCallback)((() => {
          var rr;
          const Lr = Ar.current;
          return !(!Lr || null === (rr = Or.current) || void 0 === rr || !rr.isReady()) && (Or.current.setAllCosmetics(Lr.player.cosmetics), !0)
        }), []);
      return (0, pr.useEffect)((() => {
        if (!RL) return;
        let rr, Lr = !1;
        const tr = () => {
          Lr || vL() || (rr = setTimeout(tr, 100))
        };
        return tr(), () => {
          Lr = !0, clearTimeout(rr)
        }
      }), [RL, vL]), (0, Fr.jsxs)("div", {
        className: Er()("PlayerProfile", {
          PlayerProfilePortrait: fr
        }),
        children: [NL && (0, Fr.jsx)(br.c, {
          meta: NL
        }), (0, Fr.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [qL && (0, Fr.jsx)(qL, {}), !qL && (0, Fr.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${pL.current})`
            }
          })]
        }), (0, Fr.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Fr.jsx)(jr.b, {
            onClick: kL,
            children: Lr("general:back")
          }), RL && !or && !BL && zr.featureFlags.useSocialFeatures && (0, Fr.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Fr.jsx)(Vr.d, {
              playerName: RL.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === SL.status && (0, Fr.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Fr.jsx)(xr.e, {})
        }), ("notFound" === SL.status || "failed" === SL.status) && (0, Fr.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Fr.jsx)(Yr.d, {
            name: "face-dizzy"
          }), (0, Fr.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === SL.status ? Lr("socialBar:playerNotFound", {
              playerName: null !== ir && void 0 !== ir ? ir : Hr
            }) : Lr("playerProfile:loadFailed")
          }), "failed" === SL.status && (0, Fr.jsx)(jr.d, {
            onClick: () => {
              bL((rr => rr + 1))
            },
            children: Lr("general:tryAgain")
          })]
        }), RL && (0, Fr.jsxs)("div", {
          className: Er()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== LL
          }),
          children: [(0, Fr.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Fr.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Fr.jsx)(er.c, {
                text: (0, vr.t)(RL.player.ranks, RL.player.name, RL.player.nameColour),
                friendBadgeFor: aL ? RL.player.name : void 0
              })
            }), (0, Fr.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Fr.jsx)(pr.Suspense, {
                fallback: (0, Fr.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Fr.jsx)(xr.e, {})
                }),
                children: (0, Fr.jsx)(cr.b, {
                  ref: Or,
                  onReady: () => {
                    vL()
                  }
                })
              })
            })]
          }), (0, Fr.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Fr.jsx)(tL, {
              profile: RL
            }), void 0 !== RL.playDays && (0, Fr.jsx)(Xr, {
              playDays: RL.playDays,
              hidden: !0 === RL.playDaysHidden,
              extraPlayedDay: BL && void 0 !== RL.playDaysVisibility ? (0, Mr.c)(RL.player.name) : null,
              savedVisibility: null !== (rr = RL.playDaysVisibility) && void 0 !== rr ? rr : null,
              userContext: Pr,
              onVisibilitySaved: ZL
            }, RL.player.name), !1, (RL.socialLinks.length > 0 || eL) && (0, Fr.jsx)(nr.b, {
              socialLinks: RL.socialLinks,
              editable: eL,
              userContext: Pr,
              onLinksUpdated: ZL
            }), (0, Fr.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Fr.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Lr("homePage:profileReleasedGames")
              }), 0 === RL.releasedGames.length && (0, Fr.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Lr("homePage:profileNoReleasedGames")
              }), RL.releasedGames.length > 0 && (0, Fr.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: RL.releasedGames.map((rr => (0, Fr.jsx)(wr.d, {
                  source: {
                    type: "preview",
                    preview: rr
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, rr.schematicId)))
              })]
            })]
          })]
        })]
      })
    }
  },
  35823: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => er
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5791),
      Cr = tr(1317),
      br = tr(1554),
      kr = tr(1678),
      Sr = tr(1716),
      Rr = tr(1583),
      Nr = tr(3782),
      yr = tr(1423);
    const qr = {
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

    function Br(rr) {
      let {
        platform: Lr
      } = rr;
      const tr = "youtube" === Lr;
      return (0, yr.jsxs)("span", {
        className: sr()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: tr
        }),
        children: [tr && (0, yr.jsx)(Nr.d, {
          variant: "white"
        }), !tr && (0, yr.jsx)(br.d, {
          name: qr[Lr].icon,
          kit: "brands"
        })]
      })
    }

    function ar(rr) {
      let {
        platform: Lr,
        link: tr,
        editable: pr,
        userContext: sr,
        onLinksUpdated: Nr
      } = rr;
      const {
        t: ar
      } = (0, Cr.z)(), er = qr[Lr];
      if (!tr && !pr) return null;

      function Zr() {
        var rr;
        if (!sr || !Nr) return;
        Rr.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: er.name
            }
          },
          prefixText: Kr.x[Lr],
          placeholderText: "playBloxd",
          initialValue: null !== (rr = null === tr || void 0 === tr ? void 0 : tr.handle) && void 0 !== rr ? rr : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: tr ? "general:remove" : void 0
        }).getResult().then((async rr => {
          if ("notificationTornDown" !== rr && null !== rr) try {
            "submit" === rr.type ? await Sr.c.setSocialLink(sr, Lr, rr.value) : await Sr.c.clearSocialLink(sr, Lr), Nr()
          } catch (tr) {
            console.error("Failed to update social link", tr), Rr.NotificationProvider.showAlertPopup({
              title: tr.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (tr) {
        const rr = `@${tr.handle}`;
        return (0, yr.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: er.color
          },
          href: tr.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, yr.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, yr.jsx)(Br, {
              platform: Lr
            }), (0, yr.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, yr.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: rr
              })
            })]
          }), pr && (0, yr.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kr.P)({
              stopPropagation: !0
            }),
            onClick: rr => {
              rr.stopPropagation(), rr.preventDefault(), Zr()
            },
            children: (0, yr.jsx)(br.d, {
              name: "pen-to-square"
            })
          }), !pr && (0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, yr.jsx)(br.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, yr.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: er.color
        },
        ...(0, kr.P)(),
        onClick: () => {
          Zr()
        },
        children: [(0, yr.jsx)(Br, {
          platform: Lr
        }), (0, yr.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: er.name
          }), (0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ar("homePage:profileSocialLinkAdd")
          })]
        }), (0, yr.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, yr.jsx)(br.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function er(rr) {
      let {
        socialLinks: Lr,
        editable: tr = !1,
        userContext: pr,
        onLinksUpdated: sr
      } = rr;
      if (!tr && 0 === Lr.length) return null;
      const Cr = new Map(Lr.map((rr => [rr.platform, rr]))),
        br = tr ? Kr.t : Lr.map((rr => rr.platform));
      return (0, yr.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, yr.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: br.map((rr => (0, yr.jsx)(ar, {
            platform: rr,
            link: Cr.get(rr),
            editable: tr,
            userContext: pr,
            onLinksUpdated: sr
          }, rr)))
        })
      })
    }
  },
  15394: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);