export const id = 299;
export const ids = [298, 299];
export const modules = {
  41603: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Zw,
      d: () => Qw,
      f: () => Ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(4498),
      jw = Uw(38034),
      pw = Uw(41611),
      ow = Uw(1527),
      Lw = Uw(38027),
      Kw = Uw(41606),
      tw = Uw(1428);

    function ew(ww) {
      let {
        achievementKey: Pw,
        unlockedAt: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Dw
      } = (0, ow.F)(), pw = (0, uw.l)(Pw), ew = jw.f.getDefinition(Pw);
      if (!pw || !ew) return null;
      const Qw = null === Uw ? ew.title : `${ew.title}\n${Fw("achievements:unlockedOn",{date:(0,Kw.e)(Dw.code,Uw)})}`;
      return (0, tw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Qw,
        children: (0, tw.jsx)(Lw.d, {
          scope: pw.scope,
          id: pw.name,
          locked: !1
        })
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        unlock: Uw,
        onPick: Fw
      } = ww;
      const {
        t: Dw
      } = (0, ow.F)(), uw = null === Uw.achKey ? null : jw.f.getDefinition(Uw.achKey);
      if (null !== Uw.achKey && !uw) return null;
      const pw = null !== Uw.achKey ? (0, tw.jsx)(ew, {
        achievementKey: Uw.achKey,
        unlockedAt: Uw.achUnlockedAt
      }) : (0, tw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Dw("achievements:secretTitle"),
        children: (0, tw.jsx)(hw, {
          scope: Uw.achScope
        })
      });
      return Fw ? (0, tw.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.title) && void 0 !== Pw ? Pw : Dw("achievements:secretTitle"),
        onClick: Fw,
        children: pw
      }) : pw
    }

    function hw(ww) {
      let {
        scope: Pw
      } = ww;
      return (0, tw.jsx)(Lw.d, {
        scope: Pw,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Ew(ww) {
      return jw.f.getKnownKeys(ww)
    }

    function Zw(ww) {
      let {
        showcase: Pw,
        compact: Uw = !1,
        showsEmptySlots: Fw = !1,
        onPick: uw
      } = ww;
      const ow = Ew(Pw);
      return (0, tw.jsx)("div", {
        className: Dw()("AchievementShowcaseBanner", {
          Compact: Uw
        }),
        children: Array.from({
          length: Fw ? pw.d : ow.length
        }, ((ww, Pw) => {
          const Fw = Pw < ow.length ? ow[Pw] : null,
            pw = null === Fw ? null : jw.f.getDefinition(Fw),
            Lw = (0, tw.jsxs)(tw.Fragment, {
              children: [null !== Fw && (0, tw.jsx)(ew, {
                achievementKey: Fw,
                unlockedAt: null
              }), !Uw && pw && (0, tw.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: pw.title
              })]
            });
          return uw && null !== Fw && pw ? (0, tw.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": pw.title,
            onClick: () => {
              uw(Fw)
            },
            children: Lw
          }, Fw) : (0, tw.jsx)("div", {
            className: Dw()("AchievementShowcaseSlot", {
              Empty: null === pw
            }),
            children: Lw
          }, null !== Fw && void 0 !== Fw ? Fw : `empty${Pw}`)
        }))
      })
    }
  },
  41593: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ProfileCardAchievements: () => ew,
      default: () => tw
    });
    Uw(41600);
    var Fw = Uw(41190),
      Dw = Uw(1527),
      uw = Uw(1853),
      jw = Uw(41603),
      pw = Uw(41606),
      ow = Uw(41613),
      Lw = Uw(41618),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        player: Pw
      } = ww;
      const Uw = (0, ow.e)((0, ow.b)(Pw));
      return "loaded" === Uw.status && null !== Uw.response.achView && (0, Lw.p)(Uw.response.achView, !1) ? (0, Kw.jsx)(ew, {
        view: Uw.response.achView
      }) : null
    }

    function ew(ww) {
      var Pw;
      let {
        view: Uw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Lw
      } = (0, Dw.F)();
      if (!Fw.d && 0 === Uw.achShowcase.length) return null;
      const tw = (0, Fw.h)(null !== (Pw = Uw.achXp) && void 0 !== Pw ? Pw : 0);
      return (0, Kw.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Fw.d && (0, Kw.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, pw.$)(ow, Lw.code, tw),
          style: {
            color: (0, Fw.g)(tw.level)
          },
          children: [(0, Kw.jsx)(uw.b, {
            name: "trophy"
          }), ow("achievements:accountLevel", {
            level: tw.level.toLocaleString(Lw.code)
          })]
        }), (0, Kw.jsx)(jw.c, {
          showcase: Uw.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41613: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => aw,
      c: () => Ew,
      e: () => Aw
    });
    var Fw = Uw(76),
      Dw = Uw(2224),
      uw = Uw.n(Dw),
      jw = Uw(776),
      pw = Uw(797),
      ow = Uw(2414),
      Lw = Uw(1998),
      Kw = Uw(2245),
      tw = Uw(2238),
      ew = Uw(1455);
    const Qw = new(uw())({
        ttl: 6e4,
        max: 100
      }),
      hw = new Set;

    function Ew() {
      Qw.clear();
      for (const ww of hw) ww()
    }

    function Zw(ww) {
      var Pw, Uw, Fw;
      return `${null!==(Pw=ww.playerUrlId)&&void 0!==Pw?Pw:""}|${null!==(Uw=ww.playerLowerCaseName)&&void 0!==Uw?Uw:""}|${null!==(Fw=ww.achScope)&&void 0!==Fw?Fw:""}|${!0===ww.achAll}`
    }
    const gw = new Set([420, 435]),
      Ww = new WeakSet;
    const nw = 1500;

    function sw(ww, Pw) {
      const Uw = Zw(Pw),
        Fw = Qw.get(Uw);
      if ((null === Fw || void 0 === Fw ? void 0 : Fw.userContext) === ww) return Fw.response;
      const Dw = async function(ww, Pw) {
        try {
          return await ww()
        } catch (Fw) {
          var Uw;
          if (!(Fw instanceof jw.d) || 429 !== Fw.httpCode) throw Fw;
          if (await (0, pw.H)((0, Kw.g)(Math.max(nw, null !== (Uw = Fw.retryAfterMs) && void 0 !== Uw ? Uw : 0))), !Pw()) throw Ww.add(Fw), Fw;
          return ww()
        }
      }((() => Lw.e.makeSocialApiRequest("/social/get-player-achievements", ww, Pw)), (() => {
        var ww;
        return (null === (ww = Qw.get(Uw)) || void 0 === ww ? void 0 : ww.response) === Dw
      })).then((ww => function(ww) {
        var Pw, Uw;
        return null === ww.achView ? ww : {
          ...ww,
          achReleasedScopes: null !== (Pw = ww.achReleasedScopes) && void 0 !== Pw ? Pw : [],
          achOwnAll: null !== (Uw = ww.achOwnAll) && void 0 !== Uw ? Uw : null
        }
      }(ww)));
      return Qw.set(Uw, {
        userContext: ww,
        response: Dw
      }), Dw.catch((ww => {
        var Pw;
        ! function(ww) {
          ww instanceof jw.d && gw.has(ww.httpCode) || ww instanceof Error && Ww.has(ww) || (0, ow.reportClientError)("uncaught", ww, `achievements_${(0,tw.h)(ww)}`)
        }(ww), (null === (Pw = Qw.get(Uw)) || void 0 === Pw ? void 0 : Pw.response) === Dw && Qw.delete(Uw)
      })), Dw
    }

    function aw(ww) {
      return ww.urlId ? {
        playerUrlId: ww.urlId
      } : {
        playerLowerCaseName: ww.name.toLowerCase()
      }
    }

    function Aw(ww) {
      const {
        userContext: Pw,
        isUserContextUpdating: Uw
      } = (0, ew.b)(), Dw = null === ww || void 0 === ww ? void 0 : ww.playerUrlId, uw = null === ww || void 0 === ww ? void 0 : ww.playerLowerCaseName, jw = null === ww || void 0 === ww ? void 0 : ww.achScope, pw = null === ww || void 0 === ww ? void 0 : ww.achAll, ow = ww && Zw(ww), [Lw, Kw] = (0, Fw.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [tw, Qw] = (0, Fw.useState)(0);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Qw((ww => ww + 1))
        };
        return hw.add(ww), () => {
          hw.delete(ww)
        }
      }), []), (0, Fw.useEffect)((() => {
        if (null === ow || Uw) return;
        let ww = !0;
        return Kw((ww => ww.key === ow && ww.userContext === Pw && "loaded" === ww.state.status ? ww : {
          key: ow,
          userContext: Pw,
          state: {
            status: "loading"
          }
        })), sw(Pw, {
          playerUrlId: Dw,
          playerLowerCaseName: uw,
          achScope: jw,
          achAll: pw
        }).then((Uw => {
          ww && Kw({
            key: ow,
            userContext: Pw,
            state: {
              status: "loaded",
              response: Uw
            }
          })
        })).catch((Uw => {
          console.error("Failed to load player achievements", Uw), ww && Kw({
            key: ow,
            userContext: Pw,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ww = !1
        }
      }), [ow, Uw, Pw, tw]), Lw.key === ow ? Lw.state : {
        status: "loading"
      }
    }
  },
  41618: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      e: () => ow,
      f: () => tw,
      j: () => Lw,
      l: () => jw,
      p: () => pw
    });
    var Fw = Uw(38034),
      Dw = Uw(4506),
      uw = Uw(4498);

    function jw(ww) {
      return ww.achRecent.length > 0 || ww.achSets.some((ww => ww.achUnlocked > 0))
    }

    function pw(ww, Pw) {
      var Uw;
      return Pw || (null !== (Uw = ww.achXp) && void 0 !== Uw ? Uw : 0) > 0 || jw(ww)
    }

    function ow(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.f;
      const jw = [],
        pw = [];
      let ow = 0;
      for (const Fw of ww) {
        const ww = Uw.getDefinition(Fw);
        ww && Uw.givesClaimAt(Fw, Pw) && (Uw.isClaimableIn(Fw, []) ? (jw.push(Fw), ow += (0, Dw.$)(ww)) : pw.push((0, uw.l)(Fw).scope))
      }
      if (0 === jw.length && 0 === pw.length) return null;
      const Lw = new Set(pw);
      return {
        keys: jw,
        xp: ow,
        inGames: pw.length,
        inGameScope: 1 === Lw.size ? [...Lw][0] : null
      }
    }

    function Lw(ww) {
      return ww.achSets.filter((ww => ww.achScope !== Dw.cb && ww.achUnlocked > 0)).sort(((ww, Pw) => Pw.achUnlocked - ww.achUnlocked || Pw.achUnlocked / Pw.achTotal - ww.achUnlocked / ww.achTotal))
    }
    const Kw = 4;

    function tw(ww) {
      return ww > Kw + 1 ? Kw : ww
    }

    function ew(ww) {
      return ww.achRecent.filter((Pw => null === Pw.achKey || !ww.achShowcase.includes(Pw.achKey)))
    }
  },
  41190: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      e: () => Ew,
      g: () => hw,
      h: () => tw
    });
    var Fw = Uw(38945);
    const Dw = !1,
      uw = 12e3,
      jw = 101,
      pw = Fw.b,
      ow = (() => {
        const ww = (uw / 1e3) ** (1 / (jw - 2)),
          Pw = 1e3 / pw,
          Uw = [0, 0];
        for (let Fw = 2; Fw <= jw; Fw++) Uw.push(Uw[Fw - 1] + Math.round(Pw * ww ** (Fw - 2)) * pw);
        return Uw
      })();

    function Lw(ww) {
      return ww < jw ? ow[ww + 1] - ow[ww] : uw
    }

    function Kw(ww) {
      return ww <= jw ? ow[Math.max(ww, 1)] : ow[jw] + (ww - jw) * uw
    }

    function tw(ww) {
      let Pw;
      if (ww >= ow[jw]) Pw = jw + Math.floor((ww - ow[jw]) / uw);
      else
        for (Pw = 1; ow[Pw + 1] <= ww;) Pw++;
      return {
        level: Pw,
        xpIntoLevel: ww - Kw(Pw),
        xpForNextLevel: Lw(Pw)
      }
    }
    const ew = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Qw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function hw(ww) {
      return Qw[function(ww) {
        var Pw;
        return (null !== (Pw = ew.findLast((Pw => {
          let [, Uw] = Pw;
          return ww >= Uw
        }))) && void 0 !== Pw ? Pw : ew[0])[0]
      }(ww)]
    }
    const Ew = "trophy"
  },
  41611: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => pw,
      e: () => ew,
      f: () => Lw,
      j: () => Qw
    });
    var Fw = Uw(166),
      Dw = Uw(4498),
      uw = Uw(4506),
      jw = Uw(4489);
    const pw = 3,
      ow = 64,
      Lw = 20,
      Kw = 64,
      tw = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function ew() {
      return {
        unlocks: (0, Fw.m)(),
        claims: (0, Fw.m)(),
        counters: (0, Fw.m)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Fw.m)(),
        companions: (0, Fw.m)(),
        announcedOutOfGame: [],
        schema: tw,
        unknownFields: (0, Fw.m)()
      }
    }

    function Qw(ww) {
      const Pw = new Set(ww.filter((ww => {
          var Pw;
          return "string" === typeof ww && (null === (Pw = (0, Dw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope) === uw.cb
        }))),
        Uw = jw.g.filter((ww => Pw.has(ww)));
      return [...new Set([...Uw, ...Pw])].slice(0, Kw)
    }
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);