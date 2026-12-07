export const id = 282;
export const ids = [282];
export const modules = {
  39645: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ib
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(39652),
      rb = Qb(39660),
      fb = Qb(39650);
    const mb = new Map([
      [fb.db, () => Qb.e(349).then((() => Qb(54661))).then((bb => bb.default))]
    ]);
    var Ab = Qb(1729),
      Fb = Qb(1569);
    const wb = new Map;

    function Xb(bb) {
      var Lb;
      const [Qb, Vb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (null === bb || wb.has(bb) || ! function(bb) {
            return mb.has(bb)
          }(bb)) return;
        let Lb = !0;
        return async function(bb) {
          const Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb).get(bb);
          return Lb ? Lb().catch((Lb => (console.error(`Failed to load achievement art for ${bb}`, Lb), null))) : null
        }(bb).then((Qb => {
          null !== Qb && (wb.set(bb, Qb), Lb && Vb({
            scope: bb,
            art: Qb
          }))
        })), () => {
          Lb = !1
        }
      }), [bb]), null === bb ? null : (null === Qb || void 0 === Qb ? void 0 : Qb.scope) === bb ? Qb.art : null !== (Lb = wb.get(bb)) && void 0 !== Lb ? Lb : null
    }
    const Gb = 128;
    let Tb = 0;

    function kb(bb) {
      let {
        src: Lb,
        silhouette: Qb
      } = bb;
      const [Vb] = (0, Yb.useState)((() => Tb++)), [Hb, Sb] = (0, Yb.useState)(!1);
      if (Hb) return null;
      const rb = `AchievementArtOutline${Vb}${Qb?"Silhouette":""}`;
      return (0, Fb.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Fb.jsxs)("filter", {
          id: rb,
          colorInterpolationFilters: "sRGB",
          children: [(0, Fb.jsx)("feComponentTransfer", {
            in: Qb ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Fb.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Fb.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Qb ? (0, Fb.jsxs)(Fb.Fragment, {
            children: [(0, Fb.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Fb.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Fb.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Fb.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Fb.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, rb), (0, Fb.jsx)("image", {
          href: Lb,
          width: Gb,
          height: Gb,
          filter: `url(#${rb})`,
          onError: () => {
            Sb(!0)
          }
        })]
      })
    }
    const ib = (0, Yb.memo)((function(bb) {
      let {
        scope: Lb,
        id: Qb,
        locked: Yb,
        hidden: Vb = !1,
        lockBadge: fb = !0,
        className: mb
      } = bb;
      const wb = Xb(Vb ? null : Lb),
        Gb = wb && Object.hasOwn(wb, Qb) ? wb[Qb] : null,
        Tb = Vb ? null : function(bb, Lb) {
          var Qb, Yb;
          return null !== (Qb = null === (Yb = Sb.e.getDefinition((0, rb.g)(bb, Lb))) || void 0 === Yb ? void 0 : Yb.category) && void 0 !== Qb ? Qb : null
        }(Lb, Qb);
      return (0, Fb.jsxs)("span", {
        className: Hb()("AchievementIcon", Tb && `AchievementTile-${Tb}`, mb, {
          AchievementIconLocked: Yb
        }),
        "aria-hidden": "true",
        children: [(0, Fb.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Vb && (0, Fb.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Gb && (0, Fb.jsx)(kb, {
            src: Gb,
            silhouette: Yb
          }, Gb)]
        }), Yb && fb && (0, Fb.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Fb.jsx)(Ab.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39669: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => Tb,
      D: () => mb,
      H: () => wb,
      I: () => Xb,
      M: () => Fb,
      N: () => Pb,
      d: () => Nb,
      f: () => sb,
      g: () => fb,
      j: () => ib,
      n: () => Gb,
      p: () => zb,
      q: () => ab,
      s: () => lb,
      u: () => Sb,
      w: () => kb,
      y: () => xb
    });
    var Yb = Qb(1948),
      Vb = Qb(39650),
      Hb = Qb(39660);

    function Sb(bb, Lb) {
      return bb(`achievements:set_${Lb}`)
    }
    const rb = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Hb = bb(rb[Lb], {
        game: Sb(bb, Qb),
        minutes: Vb.m
      });
      return null === Yb ? Hb : bb("achievements:countsInWithMaxPerMinute", {
        where: Hb,
        max: Yb
      })
    }

    function mb(bb, Lb, Qb, Yb) {
      const rb = Yb.filter((bb => {
        var Lb;
        return (null === (Lb = (0, Hb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope) === Qb
      })).length;
      if (Qb === Vb.db) return 1 === rb ? bb("achievements:toastBackfillAccountOne") : bb("achievements:toastBackfillAccountMany", {
        count: rb.toLocaleString(Lb)
      });
      const fb = Sb(bb, Qb);
      return 1 === rb ? bb("achievements:toastBackfillOne", {
        game: fb
      }) : bb("achievements:toastBackfillMany", {
        count: rb.toLocaleString(Lb),
        game: fb
      })
    }

    function Ab(bb, Lb, Qb) {
      const Yb = Qb.amount.toLocaleString(Lb);
      return 1 === Qb.amount ? bb(`achievements:reward_${Qb.currency}_one`, {
        count: Yb
      }) : bb(`achievements:reward_${Qb.currency}_many`, {
        count: Yb
      })
    }

    function Fb(bb, Lb, Qb) {
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Qb <= 0 || null === (0, Yb.e)(Vb) ? null : bb("achievements:seasonPassXp", {
        xp: Qb.toLocaleString(Lb)
      })
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = Fb(bb, Lb, Qb),
        Hb = null === Vb ? [] : [Vb];
      for (const Sb of Yb) Hb.push(Ab(bb, Lb, Sb));
      return Hb
    }

    function Xb(bb, Lb, Qb, Yb, Vb) {
      const Hb = wb(bb, Lb, Qb, Yb);
      if (0 === Hb.length) return null;
      const rb = 1 === Hb.length ? Hb[0] : bb("achievements:claimAnd", {
        first: Hb.slice(0, -1).join(", "),
        last: Hb.at(-1)
      });
      return null === Vb ? rb : bb("achievements:toastClaimIn", {
        what: rb,
        game: Sb(bb, Vb)
      })
    }

    function Gb(bb, Lb) {
      return bb(`achievements:difficulty_${Lb}`)
    }

    function Tb(bb, Lb) {
      return Lb.hidden ? bb("achievements:secretTitle") : Lb.definition.title
    }

    function kb(bb, Lb) {
      return bb("achievements:tier", {
        tier: `${Lb.index}/${Lb.count}`
      })
    }

    function ib(bb, Lb) {
      return Lb.hidden ? Lb.definition.hint ? bb("achievements:secretHint", {
        hint: Lb.definition.hint
      }) : "" : Lb.definition.description
    }

    function ab(bb, Lb) {
      return null !== Lb.unlockedAt || Lb.hidden || null === Lb.progressLimit ? null : bb(`achievements:progressLimit_${Lb.progressLimit}`)
    }

    function lb(bb, Lb, Qb) {
      const Yb = bb(`achievements:rarity_${Qb.tier}`);
      if (Qb.percent > 0 && Qb.percent < .1) return bb("achievements:rarityUnderTenth", {
        tier: Yb
      });
      const Vb = Qb.percent < 1 ? 1 : 0;
      return bb("achievements:rarityLine", {
        tier: Yb,
        percent: (Math.floor(Qb.percent * 10 ** Vb) / 10 ** Vb).toLocaleString(Lb, {
          maximumFractionDigits: Vb
        })
      })
    }

    function Nb(bb, Lb) {
      return new Date(1e3 * Lb).toLocaleDateString(bb, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function sb(bb, Lb) {
      return new Date(Lb).toLocaleDateString(bb, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function xb(bb, Lb, Qb) {
      return bb(`achievements:timeLeft_${Qb.unit}`, {
        count: Qb.count.toLocaleString(Lb)
      })
    }

    function zb(bb, Lb, Qb) {
      return bb("achievements:endsIn", {
        time: xb(bb, Lb, Qb)
      })
    }

    function Pb(bb, Lb, Qb) {
      return bb("achievements:levelProgress", {
        value: Qb.xpIntoLevel.toLocaleString(Lb),
        target: Qb.xpForNextLevel.toLocaleString(Lb),
        next: (Qb.level + 1).toLocaleString(Lb)
      })
    }
  },
  39640: (bb, Lb, Qb) => {
    const Yb = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Qb(1477).e)(Yb)
  },
  39688: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => sb,
      f: () => Tb,
      h: () => xb
    });
    var Yb = Qb(73),
      Vb = Qb(2053),
      Hb = Qb.n(Vb),
      Sb = Qb(725),
      rb = Qb(745),
      fb = Qb(2219),
      mb = Qb(1868),
      Ab = Qb(2064),
      Fb = Qb(2060),
      wb = Qb(1400);
    const Xb = new(Hb())({
        ttl: 6e4,
        max: 100
      }),
      Gb = new Set;

    function Tb() {
      Xb.clear();
      for (const bb of Gb) bb()
    }

    function kb(bb) {
      var Lb, Qb, Yb;
      return `${null!==(Lb=bb.playerUrlId)&&void 0!==Lb?Lb:""}|${null!==(Qb=bb.playerLowerCaseName)&&void 0!==Qb?Qb:""}|${null!==(Yb=bb.achScope)&&void 0!==Yb?Yb:""}|${!0===bb.achAll}`
    }
    const ib = new Set([420, 435]),
      ab = new WeakSet;
    const lb = 1500;

    function Nb(bb, Lb) {
      const Qb = kb(Lb),
        Yb = Xb.get(Qb);
      if ((null === Yb || void 0 === Yb ? void 0 : Yb.userContext) === bb) return Yb.response;
      const Vb = async function(bb, Lb) {
        try {
          return await bb()
        } catch (Yb) {
          var Qb;
          if (!(Yb instanceof Sb.c) || 429 !== Yb.httpCode) throw Yb;
          if (await (0, rb.S)((0, Ab.f)(Math.max(lb, null !== (Qb = Yb.retryAfterMs) && void 0 !== Qb ? Qb : 0))), !Lb()) throw ab.add(Yb), Yb;
          return bb()
        }
      }((() => mb.c.makeSocialApiRequest("/social/get-player-achievements", bb, Lb)), (() => {
        var bb;
        return (null === (bb = Xb.get(Qb)) || void 0 === bb ? void 0 : bb.response) === Vb
      })).then((bb => function(bb) {
        var Lb, Qb;
        return null === bb.achView ? bb : {
          ...bb,
          achReleasedScopes: null !== (Lb = bb.achReleasedScopes) && void 0 !== Lb ? Lb : [],
          achOwnAll: null !== (Qb = bb.achOwnAll) && void 0 !== Qb ? Qb : null
        }
      }(bb)));
      return Xb.set(Qb, {
        userContext: bb,
        response: Vb
      }), Vb.catch((bb => {
        var Lb;
        ! function(bb) {
          bb instanceof Sb.c && ib.has(bb.httpCode) || bb instanceof Error && ab.has(bb) || (0, fb.reportClientError)("uncaught", bb, `achievements_${(0,Fb.e)(bb)}`)
        }(bb), (null === (Lb = Xb.get(Qb)) || void 0 === Lb ? void 0 : Lb.response) === Vb && Xb.delete(Qb)
      })), Vb
    }

    function sb(bb) {
      return bb.urlId ? {
        playerUrlId: bb.urlId
      } : {
        playerLowerCaseName: bb.name.toLowerCase()
      }
    }

    function xb(bb) {
      const {
        userContext: Lb,
        isUserContextUpdating: Qb
      } = (0, wb.e)(), Vb = null === bb || void 0 === bb ? void 0 : bb.playerUrlId, Hb = null === bb || void 0 === bb ? void 0 : bb.playerLowerCaseName, Sb = null === bb || void 0 === bb ? void 0 : bb.achScope, rb = null === bb || void 0 === bb ? void 0 : bb.achAll, fb = bb && kb(bb), [mb, Ab] = (0, Yb.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Fb, Xb] = (0, Yb.useState)(0);
      return (0, Yb.useEffect)((() => {
        const bb = () => {
          Xb((bb => bb + 1))
        };
        return Gb.add(bb), () => {
          Gb.delete(bb)
        }
      }), []), (0, Yb.useEffect)((() => {
        if (null === fb || Qb) return;
        let bb = !0;
        return Ab((bb => bb.key === fb && bb.userContext === Lb && "loaded" === bb.state.status ? bb : {
          key: fb,
          userContext: Lb,
          state: {
            status: "loading"
          }
        })), Nb(Lb, {
          playerUrlId: Vb,
          playerLowerCaseName: Hb,
          achScope: Sb,
          achAll: rb
        }).then((Qb => {
          bb && Ab({
            key: fb,
            userContext: Lb,
            state: {
              status: "loaded",
              response: Qb
            }
          })
        })).catch((Qb => {
          console.error("Failed to load player achievements", Qb), bb && Ab({
            key: fb,
            userContext: Lb,
            state: {
              status: "failed"
            }
          })
        })), () => {
          bb = !1
        }
      }), [fb, Qb, Lb, Fb]), mb.key === fb ? mb.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);