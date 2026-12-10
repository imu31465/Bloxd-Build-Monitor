export const id = 286;
export const ids = [286];
export const modules = {
  40099: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(40108),
      Ks = Gs(4079),
      bs = Gs(4087);
    const os = new Map([
      [bs.db, () => Gs.e(355).then((() => Gs(55016))).then((ss => ss.default))]
    ]);
    var Zs = Gs(1656),
      Us = Gs(1481);
    const Ps = new Map;

    function xs(ss) {
      var ws;
      const [Gs, ns] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (null === ss || Ps.has(ss) || ! function(ss) {
            return os.has(ss)
          }(ss)) return;
        let ws = !0;
        return async function(ss) {
          const ws = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os).get(ss);
          return ws ? ws().catch((ws => (console.error(`Failed to load achievement art for ${ss}`, ws), null))) : null
        }(ss).then((Gs => {
          null !== Gs && (Ps.set(ss, Gs), ws && ns({
            scope: ss,
            art: Gs
          }))
        })), () => {
          ws = !1
        }
      }), [ss]), null === ss ? null : (null === Gs || void 0 === Gs ? void 0 : Gs.scope) === ss ? Gs.art : null !== (ws = Ps.get(ss)) && void 0 !== ws ? ws : null
    }
    const qs = 128;
    let ks = 0;

    function Qs(ss) {
      let {
        src: ws,
        silhouette: Gs
      } = ss;
      const [ns] = (0, us.useState)((() => ks++)), [cs, Es] = (0, us.useState)(!1);
      if (cs) return null;
      const Ks = `AchievementArtOutline${ns}${Gs?"Silhouette":""}`;
      return (0, Us.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Us.jsxs)("filter", {
          id: Ks,
          colorInterpolationFilters: "sRGB",
          children: [(0, Us.jsx)("feComponentTransfer", {
            in: Gs ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Us.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Us.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Gs ? (0, Us.jsxs)(Us.Fragment, {
            children: [(0, Us.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Us.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Us.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Us.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Us.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ks), (0, Us.jsx)("image", {
          href: ws,
          width: qs,
          height: qs,
          filter: `url(#${Ks})`,
          onError: () => {
            Es(!0)
          }
        })]
      })
    }
    const Ms = (0, us.memo)((function(ss) {
      let {
        scope: ws,
        id: Gs,
        locked: us,
        hidden: ns = !1,
        lockBadge: bs = !0,
        className: os
      } = ss;
      const Ps = xs(ns ? null : ws),
        qs = Ps && Object.hasOwn(Ps, Gs) ? Ps[Gs] : null,
        ks = ns ? null : function(ss, ws) {
          var Gs, us;
          return null !== (Gs = null === (us = Es.g.getDefinition((0, Ks.h)(ss, ws))) || void 0 === us ? void 0 : us.category) && void 0 !== Gs ? Gs : null
        }(ws, Gs);
      return (0, Us.jsxs)("span", {
        className: cs()("AchievementIcon", ks && `AchievementTile-${ks}`, os, {
          AchievementIconLocked: us
        }),
        "aria-hidden": "true",
        children: [(0, Us.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ns && (0, Us.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== qs && (0, Us.jsx)(Qs, {
            src: qs,
            silhouette: us
          }, qs)]
        }), us && bs && (0, Us.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Us.jsx)(Zs.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40120: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Qs,
      C: () => rs,
      F: () => ks,
      G: () => os,
      J: () => Ps,
      L: () => xs,
      P: () => Us,
      T: () => ys,
      c: () => ms,
      e: () => gs,
      i: () => bs,
      m: () => Ms,
      q: () => qs,
      s: () => Ds,
      u: () => ls,
      x: () => Cs,
      z: () => Es
    });
    var us = Gs(4087),
      ns = Gs(4079),
      cs = Gs(4604);

    function Es(ss, ws) {
      return ss(`achievements:set_${ws}`)
    }
    const Ks = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function bs(ss, ws, Gs) {
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cs = ss(Ks[ws], {
        game: Es(ss, Gs),
        minutes: us.o
      });
      return null === ns ? cs : ss("achievements:countsInWithMaxPerMinute", {
        where: cs,
        max: ns
      })
    }

    function os(ss, ws, Gs, cs) {
      const Ks = cs.filter((ss => {
        var ws;
        return (null === (ws = (0, ns.n)(ss)) || void 0 === ws ? void 0 : ws.scope) === Gs
      })).length;
      if (Gs === us.db) return 1 === Ks ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
        count: Ks.toLocaleString(ws)
      });
      const bs = Es(ss, Gs);
      return 1 === Ks ? ss("achievements:toastBackfillOne", {
        game: bs
      }) : ss("achievements:toastBackfillMany", {
        count: Ks.toLocaleString(ws),
        game: bs
      })
    }

    function Zs(ss, ws, Gs) {
      const us = Gs.amount.toLocaleString(ws);
      return 1 === Gs.amount ? ss(`achievements:reward_${Gs.currency}_one`, {
        count: us
      }) : ss(`achievements:reward_${Gs.currency}_many`, {
        count: us
      })
    }

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Gs <= 0 || null === (0, cs.e)(us) ? null : ss("achievements:seasonPassXp", {
        xp: Gs.toLocaleString(ws)
      })
    }

    function Ps(ss, ws, Gs, us) {
      const ns = Us(ss, ws, Gs),
        cs = null === ns ? [] : [ns];
      for (const Es of us) cs.push(Zs(ss, ws, Es));
      return cs
    }

    function xs(ss, ws, Gs, us, ns) {
      const cs = Ps(ss, ws, Gs, us);
      if (0 === cs.length) return null;
      const Ks = 1 === cs.length ? cs[0] : ss("achievements:claimAnd", {
        first: cs.slice(0, -1).join(", "),
        last: cs.at(-1)
      });
      return null === ns ? Ks : ss("achievements:toastClaimIn", {
        what: Ks,
        game: Es(ss, ns)
      })
    }

    function qs(ss, ws) {
      return ss(`achievements:difficulty_${ws}`)
    }

    function ks(ss, ws) {
      return ws.hidden ? ss("achievements:secretTitle") : ws.definition.title
    }

    function Qs(ss, ws) {
      return ss("achievements:tier", {
        tier: `${ws.index}/${ws.count}`
      })
    }

    function Ms(ss, ws) {
      return ws.hidden ? ws.definition.hint ? ss("achievements:secretHint", {
        hint: ws.definition.hint
      }) : "" : ws.definition.description
    }

    function ls(ss, ws) {
      return null !== ws.unlockedAt || ws.hidden || null === ws.progressLimit ? null : ss(`achievements:progressLimit_${ws.progressLimit}`)
    }

    function Cs(ss, ws, Gs) {
      const us = ss(`achievements:rarity_${Gs.tier}`);
      if (Gs.percent > 0 && Gs.percent < .1) return ss("achievements:rarityUnderTenth", {
        tier: us
      });
      const ns = Gs.percent < 1 ? 1 : 0;
      return ss("achievements:rarityLine", {
        tier: us,
        percent: (Math.floor(Gs.percent * 10 ** ns) / 10 ** ns).toLocaleString(ws, {
          maximumFractionDigits: ns
        })
      })
    }

    function ms(ss, ws) {
      return new Date(1e3 * ws).toLocaleDateString(ss, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function gs(ss, ws) {
      return new Date(ws).toLocaleDateString(ss, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function rs(ss, ws, Gs) {
      return ss(`achievements:timeLeft_${Gs.unit}`, {
        count: Gs.count.toLocaleString(ws)
      })
    }

    function Ds(ss, ws, Gs) {
      return ss("achievements:endsIn", {
        time: rs(ss, ws, Gs)
      })
    }

    function ys(ss, ws, Gs) {
      return ss("achievements:levelProgress", {
        value: Gs.xpIntoLevel.toLocaleString(ws),
        target: Gs.xpForNextLevel.toLocaleString(ws),
        next: (Gs.level + 1).toLocaleString(ws)
      })
    }
  },
  40087: (ss, ws, Gs) => {
    const us = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Gs(1389).e)(us)
  },
  40127: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => gs,
      c: () => ks,
      g: () => rs
    });
    var us = Gs(67),
      ns = Gs(1972),
      cs = Gs.n(ns),
      Es = Gs(676),
      Ks = Gs(701),
      bs = Gs(2132),
      os = Gs(1798),
      Zs = Gs(1993),
      Us = Gs(1986),
      Ps = Gs(1311);
    const xs = new(cs())({
        ttl: 6e4,
        max: 100
      }),
      qs = new Set;

    function ks() {
      xs.clear();
      for (const ss of qs) ss()
    }

    function Qs(ss) {
      var ws, Gs, us;
      return `${null!==(ws=ss.playerUrlId)&&void 0!==ws?ws:""}|${null!==(Gs=ss.playerLowerCaseName)&&void 0!==Gs?Gs:""}|${null!==(us=ss.achScope)&&void 0!==us?us:""}|${!0===ss.achAll}`
    }
    const Ms = new Set([420, 435]),
      ls = new WeakSet;
    const Cs = 1500;

    function ms(ss, ws) {
      const Gs = Qs(ws),
        us = xs.get(Gs);
      if ((null === us || void 0 === us ? void 0 : us.userContext) === ss) return us.response;
      const ns = async function(ss, ws) {
        try {
          return await ss()
        } catch (us) {
          var Gs;
          if (!(us instanceof Es.c) || 429 !== us.httpCode) throw us;
          if (await (0, Ks.R)((0, Zs.h)(Math.max(Cs, null !== (Gs = us.retryAfterMs) && void 0 !== Gs ? Gs : 0))), !ws()) throw ls.add(us), us;
          return ss()
        }
      }((() => os.e.makeSocialApiRequest("/social/get-player-achievements", ss, ws)), (() => {
        var ss;
        return (null === (ss = xs.get(Gs)) || void 0 === ss ? void 0 : ss.response) === ns
      })).then((ss => function(ss) {
        var ws, Gs;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (ws = ss.achReleasedScopes) && void 0 !== ws ? ws : [],
          achOwnAll: null !== (Gs = ss.achOwnAll) && void 0 !== Gs ? Gs : null
        }
      }(ss)));
      return xs.set(Gs, {
        userContext: ss,
        response: ns
      }), ns.catch((ss => {
        var ws;
        ! function(ss) {
          ss instanceof Es.c && Ms.has(ss.httpCode) || ss instanceof Error && ls.has(ss) || (0, bs.reportClientError)("uncaught", ss, `achievements_${(0,Us.i)(ss)}`)
        }(ss), (null === (ws = xs.get(Gs)) || void 0 === ws ? void 0 : ws.response) === ns && xs.delete(Gs)
      })), ns
    }

    function gs(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function rs(ss) {
      const {
        userContext: ws,
        isUserContextUpdating: Gs
      } = (0, Ps.d)(), ns = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, cs = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Es = null === ss || void 0 === ss ? void 0 : ss.achScope, Ks = null === ss || void 0 === ss ? void 0 : ss.achAll, bs = ss && Qs(ss), [os, Zs] = (0, us.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Us, xs] = (0, us.useState)(0);
      return (0, us.useEffect)((() => {
        const ss = () => {
          xs((ss => ss + 1))
        };
        return qs.add(ss), () => {
          qs.delete(ss)
        }
      }), []), (0, us.useEffect)((() => {
        if (null === bs || Gs) return;
        let ss = !0;
        return Zs((ss => ss.key === bs && ss.userContext === ws && "loaded" === ss.state.status ? ss : {
          key: bs,
          userContext: ws,
          state: {
            status: "loading"
          }
        })), ms(ws, {
          playerUrlId: ns,
          playerLowerCaseName: cs,
          achScope: Es,
          achAll: Ks
        }).then((Gs => {
          ss && Zs({
            key: bs,
            userContext: ws,
            state: {
              status: "loaded",
              response: Gs
            }
          })
        })).catch((Gs => {
          console.error("Failed to load player achievements", Gs), ss && Zs({
            key: bs,
            userContext: ws,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [bs, Gs, ws, Us]), os.key === bs ? os.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);