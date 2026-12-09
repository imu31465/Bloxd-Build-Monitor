export const id = 286;
export const ids = [286];
export const modules = {
  40222: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => it
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(40227),
      Ut = ht(4129),
      Gt = ht(4137);
    const et = new Map([
      [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
    ]);
    var kt = ht(1679),
      mt = ht(1504);
    const Tt = new Map;

    function Ot(tt) {
      var pt;
      const [ht, Rt] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (null === tt || Tt.has(tt) || ! function(tt) {
            return et.has(tt)
          }(tt)) return;
        let pt = !0;
        return async function(tt) {
          const pt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et).get(tt);
          return pt ? pt().catch((pt => (console.error(`Failed to load achievement art for ${tt}`, pt), null))) : null
        }(tt).then((ht => {
          null !== ht && (Tt.set(tt, ht), pt && Rt({
            scope: tt,
            art: ht
          }))
        })), () => {
          pt = !1
        }
      }), [tt]), null === tt ? null : (null === ht || void 0 === ht ? void 0 : ht.scope) === tt ? ht.art : null !== (pt = Tt.get(tt)) && void 0 !== pt ? pt : null
    }
    const rt = 128;
    let ft = 0;

    function Kt(tt) {
      let {
        src: pt,
        silhouette: ht
      } = tt;
      const [Rt] = (0, Lt.useState)((() => ft++)), [At, bt] = (0, Lt.useState)(!1);
      if (At) return null;
      const Ut = `AchievementArtOutline${Rt}${ht?"Silhouette":""}`;
      return (0, mt.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, mt.jsxs)("filter", {
          id: Ut,
          colorInterpolationFilters: "sRGB",
          children: [(0, mt.jsx)("feComponentTransfer", {
            in: ht ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, mt.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, mt.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), ht ? (0, mt.jsxs)(mt.Fragment, {
            children: [(0, mt.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, mt.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, mt.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, mt.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, mt.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ut), (0, mt.jsx)("image", {
          href: pt,
          width: rt,
          height: rt,
          filter: `url(#${Ut})`,
          onError: () => {
            bt(!0)
          }
        })]
      })
    }
    const it = (0, Lt.memo)((function(tt) {
      let {
        scope: pt,
        id: ht,
        locked: Lt,
        hidden: Rt = !1,
        lockBadge: Gt = !0,
        className: et
      } = tt;
      const Tt = Ot(Rt ? null : pt),
        rt = Tt && Object.hasOwn(Tt, ht) ? Tt[ht] : null,
        ft = Rt ? null : function(tt, pt) {
          var ht, Lt;
          return null !== (ht = null === (Lt = bt.g.getDefinition((0, Ut.i)(tt, pt))) || void 0 === Lt ? void 0 : Lt.category) && void 0 !== ht ? ht : null
        }(pt, ht);
      return (0, mt.jsxs)("span", {
        className: At()("AchievementIcon", ft && `AchievementTile-${ft}`, et, {
          AchievementIconLocked: Lt
        }),
        "aria-hidden": "true",
        children: [(0, mt.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Rt && (0, mt.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== rt && (0, mt.jsx)(Kt, {
            src: rt,
            silhouette: Lt
          }, rt)]
        }), Lt && Gt && (0, mt.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, mt.jsx)(kt.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40239: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => ft,
      C: () => et,
      G: () => Tt,
      K: () => Ot,
      L: () => mt,
      O: () => Dt,
      d: () => It,
      g: () => Qt,
      h: () => Gt,
      j: () => it,
      k: () => rt,
      m: () => Bt,
      n: () => qt,
      q: () => ot,
      t: () => bt,
      v: () => Kt,
      y: () => Yt
    });
    var Lt = ht(4137),
      Rt = ht(4129),
      At = ht(4659);

    function bt(tt, pt) {
      return tt(`achievements:set_${pt}`)
    }
    const Ut = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Gt(tt, pt, ht) {
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const At = tt(Ut[pt], {
        game: bt(tt, ht),
        minutes: Lt.m
      });
      return null === Rt ? At : tt("achievements:countsInWithMaxPerMinute", {
        where: At,
        max: Rt
      })
    }

    function et(tt, pt, ht, At) {
      const Ut = At.filter((tt => {
        var pt;
        return (null === (pt = (0, Rt.k)(tt)) || void 0 === pt ? void 0 : pt.scope) === ht
      })).length;
      if (ht === Lt.db) return 1 === Ut ? tt("achievements:toastBackfillAccountOne") : tt("achievements:toastBackfillAccountMany", {
        count: Ut.toLocaleString(pt)
      });
      const Gt = bt(tt, ht);
      return 1 === Ut ? tt("achievements:toastBackfillOne", {
        game: Gt
      }) : tt("achievements:toastBackfillMany", {
        count: Ut.toLocaleString(pt),
        game: Gt
      })
    }

    function kt(tt, pt, ht) {
      const Lt = ht.amount.toLocaleString(pt);
      return 1 === ht.amount ? tt(`achievements:reward_${ht.currency}_one`, {
        count: Lt
      }) : tt(`achievements:reward_${ht.currency}_many`, {
        count: Lt
      })
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return ht <= 0 || null === (0, At.e)(Lt) ? null : tt("achievements:seasonPassXp", {
        xp: ht.toLocaleString(pt)
      })
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = mt(tt, pt, ht),
        At = null === Rt ? [] : [Rt];
      for (const bt of Lt) At.push(kt(tt, pt, bt));
      return At
    }

    function Ot(tt, pt, ht, Lt, Rt) {
      const At = Tt(tt, pt, ht, Lt);
      if (0 === At.length) return null;
      const Ut = 1 === At.length ? At[0] : tt("achievements:claimAnd", {
        first: At.slice(0, -1).join(", "),
        last: At.at(-1)
      });
      return null === Rt ? Ut : tt("achievements:toastClaimIn", {
        what: Ut,
        game: bt(tt, Rt)
      })
    }

    function rt(tt, pt) {
      return tt(`achievements:difficulty_${pt}`)
    }

    function ft(tt, pt) {
      return pt.hidden ? tt("achievements:secretTitle") : pt.definition.title
    }

    function Kt(tt, pt) {
      return tt("achievements:tier", {
        tier: `${pt.index}/${pt.count}`
      })
    }

    function it(tt, pt) {
      return pt.hidden ? pt.definition.hint ? tt("achievements:secretHint", {
        hint: pt.definition.hint
      }) : "" : pt.definition.description
    }

    function qt(tt, pt) {
      return null !== pt.unlockedAt || pt.hidden || null === pt.progressLimit ? null : tt(`achievements:progressLimit_${pt.progressLimit}`)
    }

    function ot(tt, pt, ht) {
      const Lt = tt(`achievements:rarity_${ht.tier}`);
      if (ht.percent > 0 && ht.percent < .1) return tt("achievements:rarityUnderTenth", {
        tier: Lt
      });
      const Rt = ht.percent < 1 ? 1 : 0;
      return tt("achievements:rarityLine", {
        tier: Lt,
        percent: (Math.floor(ht.percent * 10 ** Rt) / 10 ** Rt).toLocaleString(pt, {
          maximumFractionDigits: Rt
        })
      })
    }

    function It(tt, pt) {
      return new Date(1e3 * pt).toLocaleDateString(tt, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Qt(tt, pt) {
      return new Date(pt).toLocaleDateString(tt, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Yt(tt, pt, ht) {
      return tt(`achievements:timeLeft_${ht.unit}`, {
        count: ht.count.toLocaleString(pt)
      })
    }

    function Bt(tt, pt, ht) {
      return tt("achievements:endsIn", {
        time: Yt(tt, pt, ht)
      })
    }

    function Dt(tt, pt, ht) {
      return tt("achievements:levelProgress", {
        value: ht.xpIntoLevel.toLocaleString(pt),
        target: ht.xpForNextLevel.toLocaleString(pt),
        next: (ht.level + 1).toLocaleString(pt)
      })
    }
  },
  40208: (tt, pt, ht) => {
    const Lt = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, ht(1418).e)(Lt)
  },
  40250: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Qt,
      c: () => ft,
      d: () => Yt
    });
    var Lt = ht(64),
      Rt = ht(2033),
      At = ht.n(Rt),
      bt = ht(707),
      Ut = ht(723),
      Gt = ht(2215),
      et = ht(1823),
      kt = ht(2049),
      mt = ht(2047),
      Tt = ht(1345);
    const Ot = new(At())({
        ttl: 6e4,
        max: 100
      }),
      rt = new Set;

    function ft() {
      Ot.clear();
      for (const tt of rt) tt()
    }

    function Kt(tt) {
      var pt, ht, Lt;
      return `${null!==(pt=tt.playerUrlId)&&void 0!==pt?pt:""}|${null!==(ht=tt.playerLowerCaseName)&&void 0!==ht?ht:""}|${null!==(Lt=tt.achScope)&&void 0!==Lt?Lt:""}|${!0===tt.achAll}`
    }
    const it = new Set([420, 435]),
      qt = new WeakSet;
    const ot = 1500;

    function It(tt, pt) {
      const ht = Kt(pt),
        Lt = Ot.get(ht);
      if ((null === Lt || void 0 === Lt ? void 0 : Lt.userContext) === tt) return Lt.response;
      const Rt = async function(tt, pt) {
        try {
          return await tt()
        } catch (Lt) {
          var ht;
          if (!(Lt instanceof bt.b) || 429 !== Lt.httpCode) throw Lt;
          if (await (0, Ut.R)((0, kt.g)(Math.max(ot, null !== (ht = Lt.retryAfterMs) && void 0 !== ht ? ht : 0))), !pt()) throw qt.add(Lt), Lt;
          return tt()
        }
      }((() => et.d.makeSocialApiRequest("/social/get-player-achievements", tt, pt)), (() => {
        var tt;
        return (null === (tt = Ot.get(ht)) || void 0 === tt ? void 0 : tt.response) === Rt
      })).then((tt => function(tt) {
        var pt, ht;
        return null === tt.achView ? tt : {
          ...tt,
          achReleasedScopes: null !== (pt = tt.achReleasedScopes) && void 0 !== pt ? pt : [],
          achOwnAll: null !== (ht = tt.achOwnAll) && void 0 !== ht ? ht : null
        }
      }(tt)));
      return Ot.set(ht, {
        userContext: tt,
        response: Rt
      }), Rt.catch((tt => {
        var pt;
        ! function(tt) {
          tt instanceof bt.b && it.has(tt.httpCode) || tt instanceof Error && qt.has(tt) || (0, Gt.reportClientError)("uncaught", tt, `achievements_${(0,mt.d)(tt)}`)
        }(tt), (null === (pt = Ot.get(ht)) || void 0 === pt ? void 0 : pt.response) === Rt && Ot.delete(ht)
      })), Rt
    }

    function Qt(tt) {
      return tt.urlId ? {
        playerUrlId: tt.urlId
      } : {
        playerLowerCaseName: tt.name.toLowerCase()
      }
    }

    function Yt(tt) {
      const {
        userContext: pt,
        isUserContextUpdating: ht
      } = (0, Tt.d)(), Rt = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, At = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, bt = null === tt || void 0 === tt ? void 0 : tt.achScope, Ut = null === tt || void 0 === tt ? void 0 : tt.achAll, Gt = tt && Kt(tt), [et, kt] = (0, Lt.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [mt, Ot] = (0, Lt.useState)(0);
      return (0, Lt.useEffect)((() => {
        const tt = () => {
          Ot((tt => tt + 1))
        };
        return rt.add(tt), () => {
          rt.delete(tt)
        }
      }), []), (0, Lt.useEffect)((() => {
        if (null === Gt || ht) return;
        let tt = !0;
        return kt((tt => tt.key === Gt && tt.userContext === pt && "loaded" === tt.state.status ? tt : {
          key: Gt,
          userContext: pt,
          state: {
            status: "loading"
          }
        })), It(pt, {
          playerUrlId: Rt,
          playerLowerCaseName: At,
          achScope: bt,
          achAll: Ut
        }).then((ht => {
          tt && kt({
            key: Gt,
            userContext: pt,
            state: {
              status: "loaded",
              response: ht
            }
          })
        })).catch((ht => {
          console.error("Failed to load player achievements", ht), tt && kt({
            key: Gt,
            userContext: pt,
            state: {
              status: "failed"
            }
          })
        })), () => {
          tt = !1
        }
      }), [Gt, ht, pt, mt]), et.key === Gt ? et.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);