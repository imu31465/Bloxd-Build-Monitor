export const id = 358;
export const ids = [358];
export const modules = {
  44485: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw,
      e: () => Kw,
      i: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(1943),
      jw = Uw(44480),
      pw = Uw(41606),
      ow = Uw(1428);

    function Lw(ww) {
      const [Pw, Uw] = (0, Fw.useState)(null), [Dw, uw] = (0, Fw.useState)(null);
      return {
        claiming: Pw === ww,
        failed: Dw === ww,
        send: Pw => {
          Uw(ww), uw(null), Pw().catch((Pw => {
            console.warn("Couldn't claim achievements", Pw), uw(ww)
          })).finally((() => {
            Uw((Pw => Pw === ww ? null : Pw))
          }))
        }
      }
    }

    function Kw(ww) {
      let {
        badge: Pw,
        claims: Uw,
        className: Fw,
        failedClassName: Kw
      } = ww;
      const {
        t: tw,
        selectedLanguage: ew
      } = (0, Dw.F)(), Qw = Lw(Pw.key), hw = (0, jw.j)(Pw);
      return hw ? hw.here ? (0, ow.jsxs)(ow.Fragment, {
        children: [(0, ow.jsx)(uw.n, {
          className: Fw,
          disabled: Qw.claiming,
          onClick: () => {
            Qw.send((() => Uw.claim(hw.keys)))
          },
          children: [tw("achievements:claim"), ...(0, pw.N)(tw, ew.code, hw.xp, hw.rewards)].join(" \xb7 ")
        }), Qw.failed && (0, ow.jsx)("span", {
          className: Kw,
          children: tw("achievements:claimFailed")
        })]
      }) : (0, ow.jsx)(uw.n, {
        className: Fw,
        disabled: !0,
        children: tw("achievements:claimIn", {
          game: (0, pw.y)(tw, Pw.face.scope)
        })
      }) : null
    }

    function tw(ww) {
      let {
        snapshot: Pw,
        claims: Uw,
        className: Fw,
        failedClassName: jw
      } = ww;
      const {
        t: pw,
        selectedLanguage: Kw
      } = (0, Dw.F)(), tw = Lw("all"), ew = Pw.claimable.length;
      return 0 === ew ? null : (0, ow.jsxs)(ow.Fragment, {
        children: [(0, ow.jsx)(uw.n, {
          className: Fw,
          disabled: tw.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(ew)
          },
          onClick: () => {
            tw.send(Uw.claimAll)
          },
          children: pw("achievements:claimAll", {
            count: ew.toLocaleString(Kw.code)
          })
        }), tw.failed && (0, ow.jsx)("span", {
          className: jw,
          children: pw("achievements:claimFailed")
        })]
      })
    }
  },
  44530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      e: () => Qw
    });
    Uw(44536);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(38027),
      Lw = Uw(44524),
      Kw = Uw(41606),
      tw = Uw(44542),
      ew = Uw(1428);

    function Qw() {
      const {
        t: ww
      } = (0, jw.F)();
      return (0, ew.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ww("achievements:unverifiedHint"),
        children: ww("achievements:unverified")
      })
    }

    function hw(ww) {
      let {
        snapshot: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, jw.F)(), Dw = Fw.code, pw = (0, tw.g)(Pw);
      return (0, ew.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, ew.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === pw.length ? Uw("achievements:creatorGamesEmpty") : Uw((0, Kw.bb)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), pw.map((ww => (0, ew.jsxs)("section", {
          className: uw()("AchievementCreatorGame", {
            Current: ww.current
          }),
          children: [(0, ew.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, ew.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ww.name
            }), (0, ew.jsx)(Qw, {}), (0, ew.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ww.total ? Uw("achievements:creatorUnlockedCount", {
                count: ww.unlocked.toLocaleString(Dw)
              }) : Uw("achievements:unlockedCount", {
                unlocked: ww.unlocked.toLocaleString(Dw),
                total: ww.total.toLocaleString(Dw)
              })
            })]
          }), ww.achievements.map((ww => (0, ew.jsx)(Zw, {
            view: ww
          }, ww.key)))]
        }, ww.scope)))]
      })
    }
    const Ew = (0, Fw.memo)((function(ww) {
      let {
        snapshot: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return 0 === (0, tw.g)(Pw).length ? null : (0, ew.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, ew.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Uw("achievements:creatorGames")
        }), (0, ew.jsx)(hw, {
          snapshot: Pw
        })]
      })
    }));

    function Zw(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, jw.F)(), Dw = null === Pw.unlockedAt;
      return (0, ew.jsxs)(pw.d, {
        level: 2,
        surface: Dw ? "panel" : "card",
        className: uw()("AchievementRow", {
          Locked: Dw
        }),
        children: [(0, ew.jsx)(ow.d, {
          className: "AchievementRowIcon",
          scope: Pw.scope,
          id: Pw.id,
          locked: Dw
        }), (0, ew.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ew.jsx)("span", {
            className: "AchievementRowTitle",
            children: Pw.title
          }), (0, ew.jsx)("span", {
            className: "AchievementRowDescription",
            children: Pw.description
          }), (0, ew.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pw.progress && (0, ew.jsx)(Lw.d, {
              value: Pw.progress.value,
              target: Pw.progress.target
            }), null !== Pw.unlockedAt && (0, ew.jsx)("span", {
              children: Uw("achievements:unlockedOn", {
                date: (0, Kw.e)(Fw.code, Pw.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44497: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ww
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(769),
      pw = Uw(1527),
      ow = Uw(1853),
      Lw = Uw(166);
    const Kw = 5;

    function tw(ww, Pw) {
      return null !== Pw && ww.achName.toLowerCase() === Pw.toLowerCase()
    }
    var ew = Uw(5488),
      Qw = Uw(4957),
      hw = Uw(1455),
      Ew = Uw(2191),
      Zw = Uw(44502),
      gw = Uw(1428);

    function Ww(ww) {
      let {
        friends: Pw,
        achievementKey: Uw,
        companion: Fw
      } = ww;
      const {
        t: jw,
        selectedLanguage: ew
      } = (0, pw.F)(), {
        userContext: Qw
      } = (0, hw.b)(), [Ww, aw] = (0, uw.useState)(null), [Aw, lw] = (0, uw.useState)(null), dw = (0, uw.useRef)(!0);
      (0, uw.useEffect)((() => (dw.current = !0, () => {
        dw.current = !1
      })), []);
      const Hw = function(ww, Pw, Uw) {
        const Fw = (0, Lw.e)(ww.achHeld, Pw);
        if (!Fw) return null;
        const Dw = Fw.achNamed.map((Pw => ww.achFriends[Pw]));
        null !== Fw.achWith && (Dw.push(ww.achFriends[Fw.achWith]), Dw.sort(((ww, Pw) => ww.achName.localeCompare(Pw.achName))));
        const uw = ww => tw(ww, Uw),
          jw = Dw.some(uw),
          pw = jw ? Fw.achCount - 1 : Fw.achCount;
        return 0 === pw ? null : {
          count: pw,
          named: Dw.filter((ww => !uw(ww))).slice(0, Kw),
          others: jw
        }
      }(Pw, Uw, Fw);
      if (!Hw) return null;
      const qw = (null === Ww || void 0 === Ww ? void 0 : Ww.key) === Uw ? function(ww, Pw) {
          return ww.filter((ww => !tw(ww, Pw)))
        }(Ww.friends, Fw) : null,
        Mw = qw && qw.length > 0 ? qw : null,
        mw = null !== Mw && void 0 !== Mw ? Mw : Hw.named,
        fw = Mw ? 0 : Hw.count - Hw.named.length,
        Bw = Mw ? Mw.length : Hw.count;
      return (0, gw.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, gw.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, gw.jsx)(ow.b, {
            name: "user-group"
          }), nw(jw, Bw.toLocaleString(ew.code), 1 === Bw, Hw.others)]
        }), mw.length > 0 && (0, gw.jsxs)("span", {
          className: Dw()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Mw
          }),
          children: [mw.map((ww => (0, gw.jsx)(sw, {
            friend: ww
          }, ww.achName))), fw > 0 && (0, gw.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Aw === Uw,
            onClick: () => {
              if (Aw === Uw) return;
              const ww = Uw;
              lw(ww), (0, Zw.e)(Qw, ww).then((Pw => {
                dw.current && Pw && Pw.length > 0 && aw({
                  key: ww,
                  friends: Pw
                })
              })).catch((ww => {
                console.error("Failed to load an achievement's friends", ww), dw.current && Ew.d.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                dw.current && lw((Pw => Pw === ww ? null : Pw))
              }))
            },
            children: jw("achievements:friendsMore", {
              count: fw.toLocaleString(ew.code)
            })
          })]
        })]
      })
    }

    function nw(ww, Pw, Uw, Fw) {
      return Fw ? Uw ? ww("achievements:otherFriendsHaveOne") : ww("achievements:otherFriendsHaveMany", {
        count: Pw
      }) : Uw ? ww("achievements:friendsHaveOne") : ww("achievements:friendsHaveMany", {
        count: Pw
      })
    }

    function sw(ww) {
      let {
        friend: Pw
      } = ww;
      const Uw = (0, uw.useRef)(null);
      return (0, uw.useEffect)((() => () => {
        Qw.c.release(Uw)
      }), []), (0, gw.jsx)("button", {
        ref: Uw,
        type: "button",
        className: "AchievementFriendName",
        [Qw.e]: !0,
        onClick: () => {
          const ww = (0, ew.e)(Pw.achName);
          Qw.c.toggle(Uw, {
            playerSocialPreview: null !== ww && void 0 !== ww ? ww : aw(Pw),
            isFriend: !0,
            showLocation: void 0 !== ww,
            anchor: Uw.current
          })
        },
        children: Pw.achName
      })
    }

    function aw(ww) {
      return {
        isError: !1,
        name: ww.achName,
        urlId: ww.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: jw.d,
        location: {
          status: "offline"
        }
      }
    }
  },
  44550: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(41190),
      jw = Uw(1527),
      pw = Uw(1853),
      ow = Uw(41606),
      Lw = Uw(1428);

    function Kw(ww) {
      let {
        level: Pw,
        totalXp: Uw,
        wide: Fw = !1
      } = ww;
      const {
        t: Kw,
        selectedLanguage: tw
      } = (0, jw.F)();
      if (!uw.d) return null;
      const ew = tw.code,
        Qw = (0, ow.$)(Kw, ew, Pw);
      let hw;
      return Fw ? hw = Qw : void 0 !== Uw && (hw = Kw("achievements:xp", {
        xp: Uw.toLocaleString(ew)
      })), (0, Lw.jsxs)("div", {
        className: Dw()("AchievementLevelChip", {
          Wide: Fw
        }),
        title: Qw,
        children: [(0, Lw.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, uw.g)(Pw.level)
          },
          children: [(0, Lw.jsx)(pw.b, {
            name: "trophy"
          }), Kw("achievements:accountLevel", {
            level: Pw.level.toLocaleString(ew)
          })]
        }), (Fw || void 0 !== hw) && (0, Lw.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Fw && (0, Lw.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Lw.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Pw.xpIntoLevel / Pw.xpForNextLevel + "%"
              }
            })
          }), void 0 !== hw && (0, Lw.jsx)("span", {
            className: "AchievementLevelChipText",
            children: hw
          })]
        })]
      })
    }
  },
  44561: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    const Fw = 64;
    var Dw = Uw(1998),
      uw = Uw(1462),
      jw = Uw(5321),
      pw = Uw(41613);
    async function ow(ww) {
      const Pw = await uw.userContextManager.getCurrentUserContext(),
        Uw = [];
      try {
        for (let uw = 0; uw < ww.length; uw += Fw) {
          const pw = {
              achKeys: ww.slice(uw, uw + Fw)
            },
            ow = await Dw.e.makeSocialApiRequest("/social/claim-achievements", Pw, pw, {
              retries: 0
            });
          if (Uw.push(...ow.achClaimed), ow.achPass) {
            const {
              achPassSeasonId: ww,
              achPassXp: Uw,
              achPassGainedXp: Fw
            } = ow.achPass;
            jw.d.noteClaimedXp(Pw, ww, Uw, Fw)
          }
        }
      } finally {
        (0, pw.c)()
      }
      return Uw
    }
  },
  44516: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      e: () => Kw
    });
    var Fw = Uw(76),
      Dw = Uw(1998),
      uw = Uw(1462),
      jw = Uw(41613);
    let pw = 0;
    const ow = new Set;

    function Lw(ww) {
      pw = ww;
      for (const Pw of ow) Pw()
    }

    function Kw() {
      const [ww, Pw] = (0, Fw.useState)(pw > 0);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Pw(pw > 0)
        };
        return ww(), ow.add(ww), () => {
          ow.delete(ww)
        }
      }), []), ww
    }
    async function tw(ww) {
      Lw(pw + 1);
      try {
        const Pw = {
            achKeys: [...ww]
          },
          Uw = await Dw.e.makeSocialApiRequest("/social/set-achievement-showcase", await uw.userContextManager.getCurrentUserContext(), Pw, {
            retries: 0
          });
        return (0, jw.c)(), Uw.achShowcase
      } finally {
        Lw(pw - 1)
      }
    }
  },
  44542: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      g: () => uw
    });
    var Fw = Uw(4498);

    function Dw(ww, Pw) {
      let Uw = 0;
      for (const uw in ww.unlocks) {
        var Dw;
        (null === (Dw = (0, Fw.l)(uw)) || void 0 === Dw ? void 0 : Dw.scope) === Pw && Uw++
      }
      return Uw
    }

    function uw(ww) {
      const {
        creatorSet: Pw
      } = ww, Uw = [];
      if (Pw) {
        const {
          scope: uw,
          name: jw
        } = Pw.game, pw = Pw.achievements.map((Pw => {
          const Uw = (0, Fw.f)(uw, Pw.id),
            Dw = Object.hasOwn(ww.unlocks, Uw) ? ww.unlocks[Uw] : null,
            jw = Object.hasOwn(ww.counters, Uw) ? ww.counters[Uw] : 0;
          return {
            key: Uw,
            scope: uw,
            id: Pw.id,
            title: Pw.title,
            description: Pw.description,
            unlockedAt: Dw,
            progress: null === Dw && void 0 !== Pw.target ? {
              value: Math.min(jw, Pw.target),
              target: Pw.target
            } : null
          }
        }));
        Uw.push({
          scope: uw,
          name: jw,
          current: !0,
          unlocked: Dw(ww, uw),
          total: pw.length,
          achievements: [...pw.filter((ww => null !== ww.unlockedAt)), ...pw.filter((ww => null === ww.unlockedAt))]
        })
      }
      for (const Fw of ww.creatorGames) Fw.scope !== (null === Pw || void 0 === Pw ? void 0 : Pw.game.scope) && Uw.push({
        scope: Fw.scope,
        name: Fw.name,
        current: !1,
        unlocked: Dw(ww, Fw.scope),
        total: null,
        achievements: []
      });
      return Uw
    }

    function jw(ww, Pw) {
      const Uw = (0, Fw.l)(Pw);
      if (!Uw || !(0, Fw.j)(Uw.scope)) return null;
      const [Dw] = uw(ww), jw = null !== Dw && void 0 !== Dw && Dw.current && Dw.scope === Uw.scope ? Dw.achievements.find((ww => ww.key === Pw)) : void 0;
      return jw ? {
        ...jw,
        gameName: Dw.name
      } : null
    }
  },
  44502: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      f: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(1998),
      uw = Uw(1455);
    const jw = 6e4;
    let pw = null;

    function ow() {
      const {
        userContext: ww,
        isUserContextUpdating: Pw
      } = (0, uw.b)(), [Uw, ow] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        if (Pw) return;
        let Uw = !0;
        return ow(null),
          function(ww, Pw) {
            var Uw;
            if ((null === (Uw = pw) || void 0 === Uw ? void 0 : Uw.userContext) === ww && Pw - pw.requestedAtMs < jw) return pw.response;
            const Fw = Dw.e.makeSocialApiRequest("/social/get-friends-achievements", ww, {}),
              uw = {
                userContext: ww,
                response: Fw,
                requestedAtMs: Pw
              };
            return pw = uw, Fw.catch((() => {
              pw === uw && (pw = null)
            })), Fw
          }(ww, Date.now()).then((ww => {
            Uw && null !== ww.achHeld && ow(ww)
          })).catch((ww => {
            console.error("Failed to load friends' achievements", ww)
          })), () => {
            Uw = !1
          }
      }), [Pw, ww]), Uw
    }
    let Lw = null;

    function Kw(ww, Pw) {
      if (Lw) return Lw(Pw);
      const Uw = {
        achKey: Pw
      };
      return Dw.e.makeSocialApiRequest("/social/get-achievement-friends", ww, Uw).then((ww => ww.achFriends))
    }
  },
  44555: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      f: () => tw,
      i: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(38034),
      uw = Uw(44444),
      jw = Uw(44561),
      pw = Uw(44516),
      ow = Uw(44483),
      Lw = Uw(44565);
    const Kw = {
        saveShowcase: pw.d,
        claim: jw.b
      },
      tw = {
        achAll: !0
      };

    function ew(ww, Pw) {
      const [Uw, jw] = (0, Fw.useState)(null), pw = (0, Fw.useRef)(ww);
      (0, Fw.useEffect)((() => {
        pw.current = ww
      }), [ww]);
      const Kw = (0, Lw.c)(),
        tw = (0, Fw.useMemo)((() => {
          var Pw;
          if (null === ww || void 0 === ww || !ww.achView || !ww.achAll) return null;
          const Fw = (null === Uw || void 0 === Uw ? void 0 : Uw.over) === ww ? Uw : null,
            jw = null === (Pw = ww.achOwnClaimable) || void 0 === Pw ? void 0 : Pw.filter((ww => !(null !== Fw && void 0 !== Fw && Fw.claimed.includes(ww))));
          let pw;
          if (jw && ww.achOwnAll) pw = function(ww, Pw, Uw, Fw) {
            var jw;
            const pw = {
              ...Pw.achClaims
            };
            for (const Dw of Object.keys(Pw.achUnlocks)) Object.hasOwn(pw, Dw) || Uw.includes(Dw) || (pw[Dw] = 0);
            return (0, uw.b)({
              hasRecord: (null !== (jw = ww.achView.achXp) && void 0 !== jw ? jw : 0) > 0 || Object.keys(Pw.achUnlocks).length > 0,
              releasedScopes: ww.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: Pw.achUnlocks,
              claims: pw,
              counters: Pw.achCounters,
              showcase: ww.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Dw.f, Fw)
          }(ww, ww.achOwnAll, jw, Kw);
          else {
            const Pw = (0, ow.c)(ww.achView, ww.achAll, ww.achReleasedScopes);
            pw = jw ? function(ww, Pw, Uw) {
              const Fw = {
                ...ww.claims
              };
              for (const Dw of Pw) delete Fw[Dw];
              const uw = Pw.filter((ww => Dw.f.givesClaimAt(ww, Uw))),
                jw = uw.filter((ww => Dw.f.isClaimableIn(ww, [])));
              return {
                ...ww,
                hasRecord: ww.xp > 0 || Object.keys(ww.unlocks).length > 0,
                claims: Fw,
                unclaimed: uw,
                claimable: jw
              }
            }(Pw, jw, Kw) : Pw
          }
          return null !== Fw && void 0 !== Fw && Fw.showcase ? {
            ...pw,
            showcase: Fw.showcase
          } : pw
        }), [ww, Uw, Kw]);
      if (!Pw) return {
        snapshot: tw,
        saveShowcase: null,
        claims: null
      };
      const ew = ww => {
          const Pw = pw.current;
          Pw && jw((Uw => ww((null === Uw || void 0 === Uw ? void 0 : Uw.over) === Pw ? Uw : {
            over: Pw,
            showcase: null,
            claimed: []
          })))
        },
        Qw = async ww => {
          if (ww.length > 0) {
            const Uw = await Pw.claim(ww);
            ew((ww => ({
              ...ww,
              claimed: [...ww.claimed, ...Uw]
            })))
          }
        };
      return {
        snapshot: tw,
        saveShowcase: async ww => {
          const Uw = await Pw.saveShowcase(ww);
          ew((ww => ({
            ...ww,
            showcase: Uw
          })))
        },
        claims: {
          claim: Qw,
          claimAll: () => {
            var ww;
            return Qw(null !== (ww = null === tw || void 0 === tw ? void 0 : tw.claimable) && void 0 !== ww ? ww : [])
          }
        }
      }
    }
  },
  44565: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(76),
      Dw = Uw(44437),
      uw = Uw(5144);

    function jw() {
      const [ww, Pw] = (0, Fw.useState)(uw.A);
      return (0, Fw.useEffect)((() => (0, Dw.c)((() => {
        Pw((0, uw.A)())
      }))), []), ww
    }
  },
  44544: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Mw
    });
    var Fw = Uw(76),
      Dw = Uw(41611),
      uw = Uw(44480);

    function jw(ww, Pw, Uw) {
      const Fw = [...ww];
      return Uw < Fw.length ? [Fw[Pw], Fw[Uw]] = [Fw[Uw], Fw[Pw]] : Fw.push(...Fw.splice(Pw, 1)), Fw
    }

    function pw(ww, Pw, Uw) {
      let Fw;
      if ("shelf" === Pw.from) {
        if (null === Pw.badge.face.unlockedAt || "off" === Uw) return null;
        Fw = function(ww, Pw, Uw) {
          const Fw = ww.findIndex((ww => (0, uw.b)(Pw, ww))),
            Dw = [...ww];
          return -1 !== Fw ? (Dw[Fw] = Pw.face.key, jw(Dw, Fw, Uw)) : (Uw < Dw.length ? Dw[Uw] = Pw.face.key : Dw.push(Pw.face.key), Dw)
        }(ww, Pw.badge, Uw)
      } else {
        if (Pw.index < 0 || Pw.index >= ww.length) return null;
        const {
          index: Dw
        } = Pw;
        Fw = "off" === Uw ? ww.filter(((ww, Pw) => Pw !== Dw)) : jw(ww, Dw, Uw)
      }
      return Fw.length === ww.length && Fw.every(((Pw, Uw) => Pw === ww[Uw])) || Fw.length > Dw.d ? null : Fw
    }
    const ow = 400,
      Lw = 8,
      Kw = 24,
      tw = 48,
      ew = .84,
      Qw = 50,
      hw = "data-achievement-drop",
      Ew = {
        phase: "idle"
      },
      Zw = {
        type: "none"
      };

    function gw(ww, Pw) {
      return {
        state: ww,
        effect: Pw
      }
    }

    function Ww(ww) {
      return gw(Ew, "dragging" === ww.phase ? {
        type: "cancel"
      } : "pending" === ww.phase ? {
        type: "release"
      } : Zw)
    }

    function nw(ww, Pw, Uw) {
      return Math.hypot(Pw - ww.startX, Uw - ww.startY) > Lw
    }

    function sw(ww) {
      return String(ww)
    }
    var aw = Uw(12322);
    const Aw = 600,
      lw = 150;

    function dw(ww, Pw) {
      var Uw, Fw, Dw;
      return "off" === (Dw = null === (Uw = document.elementFromPoint(ww, Pw)) || void 0 === Uw || null === (Fw = Uw.closest(`[${hw}]`)) || void 0 === Fw ? void 0 : Fw.getAttribute(hw)) || "row" === Dw ? Dw : null !== Dw && void 0 !== Dw && /^\d+$/.test(Dw) ? Number(Dw) : null
    }

    function Hw(ww) {
      const Pw = new AbortController;
      window.addEventListener("click", (Uw => {
        Uw.target instanceof Node && ww.contains(Uw.target) && (Uw.preventDefault(), Uw.stopPropagation()), Pw.abort()
      }), {
        capture: !0,
        signal: Pw.signal
      }), setTimeout((() => {
        Pw.abort()
      }), Aw)
    }

    function qw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      let pw, Lw = Ew,
        hw = 0,
        sw = 0,
        Aw = null,
        lw = {
          x: ww.clientX,
          y: ww.clientY
        },
        qw = !1,
        Mw = !1;
      const mw = new AbortController,
        fw = ww.target instanceof Node && ww.target !== Pw ? ww.target : null;
      null === fw || void 0 === fw || fw.addEventListener("touchmove", Dw, {
        passive: !1,
        signal: mw.signal
      });
      const Bw = () => {
          if (null === Aw) return null;
          const ww = (Pw = lw.x, Uw = lw.y, Fw = Aw.height, {
            x: Pw,
            y: Uw - Kw - Fw / 2
          });
          var Pw, Uw, Fw;
          Aw.moveTo(ww.x, ww.y);
          const Dw = dw(ww.x, ww.y);
          return Mw = "number" === typeof Dw || "row" === Dw, "row" === Dw ? null : Dw
        },
        zw = (ww, Pw) => {
          lw = {
            x: ww,
            y: Pw
          }, uw().over(Uw, Bw())
        },
        Yw = ww => {
          const Pw = ww - sw;
          if (sw = ww, hw = requestAnimationFrame(Yw), null === Fw || !qw || Mw) return;
          const Uw = Fw.getBoundingClientRect(),
            Dw = Fw.scrollTop;
          Fw.scrollTop += function(ww, Pw, Uw, Fw) {
            const Dw = Math.min(tw, (Uw - Pw) / 3);
            if (Dw <= 0) return 0;
            const uw = ww < Pw + Dw ? -(Pw + Dw - ww) : ww > Uw - Dw ? ww - (Uw - Dw) : 0;
            if (0 === uw) return 0;
            const jw = Math.ceil(ew * Math.min(Fw, Qw) * Math.min(1, Math.abs(uw) / Dw));
            return Math.sign(uw) * jw
          }(lw.y, Uw.top, Uw.bottom, Pw), Fw.scrollTop !== Dw && zw(lw.x, lw.y)
        },
        Sw = ww => {
          var Uw;
          clearTimeout(pw), cancelAnimationFrame(hw), mw.abort(), null === (Uw = Aw) || void 0 === Uw || Uw.remove(), Aw = null, ww && Hw(Pw), jw()
        },
        iw = ww => {
          switch (ww.type) {
            case "none":
              return;
            case "wait":
              return void(pw = setTimeout((() => {
                kw({
                  type: "hold"
                })
              }), ow));
            case "release":
              return void Sw(!1);
            case "pickUp":
              return aw.h.play("badgePickedUp"), Aw = function(ww) {
                var Pw, Uw;
                const Fw = null !== (Pw = ww.querySelector(".AchievementIcon")) && void 0 !== Pw ? Pw : ww,
                  Dw = document.createElement("div");
                Dw.className = "AchievementShowcaseTouchDragBadge", Dw.style.fontSize = getComputedStyle(ww).fontSize, Dw.append(Fw.cloneNode(!0)), (null !== (Uw = ww.closest(".AchievementCabinetView")) && void 0 !== Uw ? Uw : document.body).append(Dw);
                const uw = Dw.getBoundingClientRect();
                return {
                  height: uw.height,
                  moveTo: (ww, Pw) => {
                    Dw.style.transform = `translate(${ww-uw.left-uw.width/2}px, ${Pw-uw.top-uw.height/2}px)`
                  },
                  remove: () => {
                    Dw.remove()
                  }
                }
              }(Pw), uw().pickUp(Uw), zw(ww.x, ww.y), void(hw = requestAnimationFrame((ww => {
                sw = ww, Yw(ww)
              })));
            case "drag":
              return qw = ww.moved, void zw(ww.x, ww.y);
            case "drop": {
              lw = {
                x: ww.x,
                y: ww.y
              };
              const Pw = Bw();
              return Sw(!0), void uw().drop(Uw, Pw)
            }
            case "cancel":
              return Sw(!0), void uw().cancel();
            case "tap":
              return Sw(!1), uw().cancel(), Pw.click(), void Hw(Pw)
          }
        },
        kw = ww => {
          const Pw = function(ww, Pw) {
            switch (Pw.type) {
              case "press": {
                if ("idle" !== ww.phase) return gw(ww, Zw);
                const {
                  pointerId: Uw,
                  x: Fw,
                  y: Dw
                } = Pw;
                return gw({
                  phase: "pending",
                  pointerId: Uw,
                  startX: Fw,
                  startY: Dw,
                  x: Fw,
                  y: Dw
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ww.phase || Pw.pointerId === ww.pointerId ? gw(ww, Zw) : Ww(ww);
              case "move": {
                if ("idle" === ww.phase || Pw.pointerId !== ww.pointerId) return gw(ww, Zw);
                const {
                  x: Uw,
                  y: Fw
                } = Pw;
                if ("pending" === ww.phase) return nw(ww, Uw, Fw) ? Ww(ww) : gw({
                  ...ww,
                  x: Uw,
                  y: Fw
                }, Zw);
                const Dw = ww.moved || nw(ww, Uw, Fw);
                return gw({
                  ...ww,
                  moved: Dw
                }, {
                  type: "drag",
                  x: Uw,
                  y: Fw,
                  moved: Dw
                })
              }
              case "hold":
                return "pending" !== ww.phase ? gw(ww, Zw) : gw({
                  phase: "dragging",
                  pointerId: ww.pointerId,
                  startX: ww.startX,
                  startY: ww.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ww.x,
                  y: ww.y
                });
              case "up":
                return "idle" === ww.phase || Pw.pointerId !== ww.pointerId ? gw(ww, Zw) : "pending" === ww.phase ? gw(Ew, {
                  type: "release"
                }) : gw(Ew, ww.moved || nw(ww, Pw.x, Pw.y) ? {
                  type: "drop",
                  x: Pw.x,
                  y: Pw.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ww.phase || void 0 !== Pw.pointerId && Pw.pointerId !== ww.pointerId ? gw(ww, Zw) : Ww(ww)
            }
          }(Lw, ww);
          Lw = Pw.state, iw(Pw.effect)
        },
        {
          signal: xw
        } = mw;
      return window.addEventListener("pointerdown", (ww => {
        kw({
          type: "pointerDown",
          pointerId: ww.pointerId
        })
      }), {
        capture: !0,
        signal: xw
      }), window.addEventListener("pointermove", (ww => {
        kw({
          type: "move",
          pointerId: ww.pointerId,
          x: ww.clientX,
          y: ww.clientY
        })
      }), {
        signal: xw
      }), window.addEventListener("pointerup", (ww => {
        kw({
          type: "up",
          pointerId: ww.pointerId,
          x: ww.clientX,
          y: ww.clientY
        })
      }), {
        signal: xw
      }), window.addEventListener("pointercancel", (ww => {
        kw({
          type: "cancel",
          pointerId: ww.pointerId
        })
      }), {
        signal: xw
      }), window.addEventListener("contextmenu", (ww => {
        ww.preventDefault()
      }), {
        capture: !0,
        signal: xw
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && kw({
          type: "cancel"
        })
      }), {
        signal: xw
      }), window.addEventListener("blur", (() => {
        kw({
          type: "cancel"
        })
      }), {
        signal: xw
      }), kw({
        type: "press",
        pointerId: ww.pointerId,
        x: ww.clientX,
        y: ww.clientY
      }), {
        dispatch: kw,
        dragging: () => "dragging" === Lw.phase
      }
    }

    function Mw(ww, Pw, Uw) {
      const [Dw, uw] = (0, Fw.useState)(null), [jw, ow] = (0, Fw.useState)(null), [Lw, Kw] = (0, Fw.useState)((() => window.matchMedia("(pointer: fine)").matches)), tw = (0, Fw.useRef)(void 0), ew = (0, Fw.useCallback)((() => {
        clearTimeout(tw.current), uw(null), ow(null)
      }), []), Qw = function(ww, Pw) {
        const Uw = (0, Fw.useRef)(Pw);
        Uw.current = Pw;
        const Dw = (0, Fw.useRef)(null),
          uw = (0, Fw.useCallback)((() => {
            var ww;
            null === (ww = Dw.current) || void 0 === ww || ww.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Fw.useEffect)((() => uw), [uw]);
        const jw = (0, Fw.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Fw.useEffect)((() => {
          const Pw = ww.current;
          if (null === Pw) return;
          const Uw = new AbortController,
            {
              signal: Fw
            } = Uw;
          return Pw.addEventListener("scroll", (() => {
            jw.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Fw
          }), Pw.addEventListener("pointercancel", (() => {
            jw.current.swiped = !0
          }), {
            signal: Fw
          }), window.addEventListener("pointerup", (() => {
            jw.current.swiped = !1
          }), {
            signal: Fw
          }), () => {
            Uw.abort()
          }
        }), [ww]);
        const pw = (0, Fw.useCallback)((ww => {
            var Pw;
            null !== (Pw = Dw.current) && void 0 !== Pw && Pw.dragging() && ww.cancelable && ww.preventDefault()
          }), []),
          ow = (0, Fw.useCallback)((ww => {
            null === ww || void 0 === ww || ww.addEventListener("touchmove", pw, {
              passive: !1
            })
          }), [pw]);
        return {
          press: (0, Fw.useCallback)(((Pw, Fw, uw) => {
            if (!Pw.isPrimary || null !== Dw.current) return;
            if (jw.current.swiped && performance.now() - jw.current.lastScrollAt < lw) return;
            const ow = qw(Pw, Fw, uw, ww.current, pw, (() => Uw.current), (() => {
              Dw.current === ow && (Dw.current = null)
            }));
            Dw.current = ow
          }), [ww, pw]),
          cancel: uw,
          scrollBlocker: ow
        }
      }(Uw, {
        pickUp: uw,
        over: (Pw, Uw) => {
          ow(null !== Uw && null !== pw(ww, Pw, Uw) ? Uw : null)
        },
        drop: (Uw, Fw) => {
          const Dw = null === Fw ? null : pw(ww, Uw, Fw);
          ew(), null !== Dw && (null === Pw || void 0 === Pw || Pw(Dw))
        },
        cancel: ew
      }), Ew = ww.join("\n"), {
        cancel: Zw
      } = Qw;
      (0, Fw.useEffect)((() => {
        Zw(), clearTimeout(tw.current), uw(null), ow(null)
      }), [Ew, Zw]);
      const gw = Pw => null === Dw ? null : pw(ww, Dw, Pw),
        Ww = ww => ({
          [hw]: sw(ww),
          onDragOver: Pw => {
            Pw.currentTarget.contains(Pw.target) && (Pw.stopPropagation(), null !== gw(ww) ? (Pw.preventDefault(), Pw.dataTransfer.dropEffect = "move", ow(ww)) : ow(null))
          },
          onDragLeave: Pw => {
            (function(ww) {
              const {
                relatedTarget: Pw,
                currentTarget: Uw,
                clientX: Fw,
                clientY: Dw
              } = ww;
              if (Pw instanceof Node) return !Uw.contains(Pw);
              const uw = Uw.getBoundingClientRect();
              return Fw < uw.left || Fw >= uw.right || Dw < uw.top || Dw >= uw.bottom
            })(Pw) && ow((Pw => Pw === ww ? null : Pw))
          },
          onDrop: Uw => {
            Uw.preventDefault(), Uw.stopPropagation();
            const Fw = gw(ww);
            ew(), null !== Fw && (null === Pw || void 0 === Pw || Pw(Fw))
          }
        }),
        {
          press: nw,
          scrollBlocker: aw
        } = Qw,
        Aw = (0, Fw.useCallback)((ww => ({
          ref: aw,
          draggable: Lw,
          onPointerDown: Pw => {
            Kw("mouse" === Pw.pointerType), "mouse" !== Pw.pointerType && nw(Pw.nativeEvent, Pw.currentTarget, ww)
          },
          onDragStart: Pw => {
            ! function(ww) {
              ww.dataTransfer.effectAllowed = "move", ww.dataTransfer.setData("text/plain", "")
            }(Pw), clearTimeout(tw.current), tw.current = setTimeout((() => {
              uw(ww)
            }))
          },
          onDragEnd: ew
        })), [aw, Lw, nw, ew]),
        dw = (0, Fw.useMemo)((() => {
          const ww = new WeakMap;
          return Pw => {
            let Uw = ww.get(Pw);
            return void 0 === Uw && (Uw = Aw({
              from: "shelf",
              badge: Pw
            }), ww.set(Pw, Uw)), Uw
          }
        }), [Aw]);
      return {
        shelfBadge: ww => null !== Pw && null !== ww.face.unlockedAt ? dw(ww) : void 0,
        slot: (ww, Uw) => ({
          props: null === Pw ? {} : {
            ...Uw ? Aw({
              from: "showcase",
              index: ww
            }) : {},
            ...Ww(ww)
          },
          dragged: "showcase" === (null === Dw || void 0 === Dw ? void 0 : Dw.from) && Dw.index === ww,
          target: null !== gw(ww),
          over: jw === ww
        }),
        row: () => null === Pw ? {} : {
          [hw]: sw("row"),
          onDragOver: ww => {
            ww.stopPropagation(), ow(null)
          },
          onDrop: ww => {
            ww.stopPropagation()
          }
        },
        off: () => null === Pw ? {} : Ww("off")
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);