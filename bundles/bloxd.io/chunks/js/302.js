export const id = 302;
export const ids = [302];
export const modules = {
  41056: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(41060),
      Dp = gp(4400),
      ap = gp(4406);
    const Bp = new Map([
      [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
    ]);
    var Ip = gp(1875),
      lp = gp(1620);
    const bp = new Map;

    function jp(pp) {
      var op;
      const [gp, Tp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (null === pp || bp.has(pp) || ! function(pp) {
            return Bp.has(pp)
          }(pp)) return;
        let op = !0;
        return async function(pp) {
          const op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bp).get(pp);
          return op ? op().catch((op => (console.error(`Failed to load achievement art for ${pp}`, op), null))) : null
        }(pp).then((gp => {
          null !== gp && (bp.set(pp, gp), op && Tp({
            scope: pp,
            art: gp
          }))
        })), () => {
          op = !1
        }
      }), [pp]), null === pp ? null : (null === gp || void 0 === gp ? void 0 : gp.scope) === pp ? gp.art : null !== (op = bp.get(pp)) && void 0 !== op ? op : null
    }
    const qp = 128;
    let Cp = 0;

    function ip(pp) {
      let {
        src: op,
        silhouette: gp
      } = pp;
      const [Tp] = (0, Zp.useState)((() => Cp++)), [zp, Op] = (0, Zp.useState)(!1);
      if (zp) return null;
      const Dp = `AchievementArtOutline${Tp}${gp?"Silhouette":""}`;
      return (0, lp.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, lp.jsxs)("filter", {
          id: Dp,
          colorInterpolationFilters: "sRGB",
          children: [(0, lp.jsx)("feComponentTransfer", {
            in: gp ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, lp.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, lp.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), gp ? (0, lp.jsxs)(lp.Fragment, {
            children: [(0, lp.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, lp.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, lp.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, lp.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, lp.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Dp), (0, lp.jsx)("image", {
          href: op,
          width: qp,
          height: qp,
          filter: `url(#${Dp})`,
          onError: () => {
            Op(!0)
          }
        })]
      })
    }
    const Up = (0, Zp.memo)((function(pp) {
      let {
        scope: op,
        id: gp,
        locked: Zp,
        hidden: Tp = !1,
        lockBadge: ap = !0,
        className: Bp
      } = pp;
      const bp = jp(Tp ? null : op),
        qp = bp && Object.hasOwn(bp, gp) ? bp[gp] : null,
        Cp = Tp ? null : function(pp, op) {
          var gp, Zp;
          return null !== (gp = null === (Zp = Op.f.getDefinition((0, Dp.h)(pp, op))) || void 0 === Zp ? void 0 : Zp.category) && void 0 !== gp ? gp : null
        }(op, gp);
      return (0, lp.jsxs)("span", {
        className: zp()("AchievementIcon", Cp && `AchievementTile-${Cp}`, Bp, {
          AchievementIconLocked: Zp
        }),
        "aria-hidden": "true",
        children: [(0, lp.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Tp && (0, lp.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== qp && (0, lp.jsx)(ip, {
            src: qp,
            silhouette: Zp
          }, qp)]
        }), Zp && ap && (0, lp.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, lp.jsx)(Ip.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41077: (pp, op, gp) => {
    gp.d(op, {
      A: () => Sp,
      C: () => Cp,
      D: () => Bp,
      F: () => bp,
      H: () => jp,
      L: () => lp,
      P: () => Fp,
      d: () => Vp,
      g: () => vp,
      j: () => ap,
      l: () => Up,
      o: () => qp,
      p: () => Rp,
      q: () => rp,
      t: () => dp,
      v: () => Op,
      z: () => ip
    });
    var Zp = gp(4406),
      Tp = gp(4400),
      zp = gp(5001);

    function Op(pp, op) {
      return pp(`achievements:set_${op}`)
    }
    const Dp = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function ap(pp, op, gp) {
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zp = pp(Dp[op], {
        game: Op(pp, gp),
        minutes: Zp.l
      });
      return null === Tp ? zp : pp("achievements:countsInWithMaxPerMinute", {
        where: zp,
        max: Tp
      })
    }

    function Bp(pp, op, gp, zp) {
      const Dp = zp.filter((pp => {
        var op;
        return (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === gp
      })).length;
      if (gp === Zp.kb) return 1 === Dp ? pp("achievements:toastBackfillAccountOne") : pp("achievements:toastBackfillAccountMany", {
        count: Dp.toLocaleString(op)
      });
      const ap = Op(pp, gp);
      return 1 === Dp ? pp("achievements:toastBackfillOne", {
        game: ap
      }) : pp("achievements:toastBackfillMany", {
        count: Dp.toLocaleString(op),
        game: ap
      })
    }

    function Ip(pp, op, gp) {
      const Zp = gp.amount.toLocaleString(op);
      return 1 === gp.amount ? pp(`achievements:reward_${gp.currency}_one`, {
        count: Zp
      }) : pp(`achievements:reward_${gp.currency}_many`, {
        count: Zp
      })
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return gp <= 0 || null === (0, zp.c)(Zp) ? null : pp("achievements:seasonPassXp", {
        xp: gp.toLocaleString(op)
      })
    }

    function bp(pp, op, gp, Zp) {
      const Tp = lp(pp, op, gp),
        zp = null === Tp ? [] : [Tp];
      for (const Op of Zp) zp.push(Ip(pp, op, Op));
      return zp
    }

    function jp(pp, op, gp, Zp, Tp) {
      const zp = bp(pp, op, gp, Zp);
      if (0 === zp.length) return null;
      const Dp = 1 === zp.length ? zp[0] : pp("achievements:claimAnd", {
        first: zp.slice(0, -1).join(", "),
        last: zp.at(-1)
      });
      return null === Tp ? Dp : pp("achievements:toastClaimIn", {
        what: Dp,
        game: Op(pp, Tp)
      })
    }

    function qp(pp, op) {
      return pp(`achievements:difficulty_${op}`)
    }

    function Cp(pp, op) {
      return op.hidden ? pp("achievements:secretTitle") : op.definition.title
    }

    function ip(pp, op) {
      return pp("achievements:tier", {
        tier: `${op.index}/${op.count}`
      })
    }

    function Up(pp, op) {
      return op.hidden ? op.definition.hint ? pp("achievements:secretHint", {
        hint: op.definition.hint
      }) : "" : op.definition.description
    }

    function rp(pp, op) {
      return null !== op.unlockedAt || op.hidden || null === op.progressLimit ? null : pp(`achievements:progressLimit_${op.progressLimit}`)
    }

    function dp(pp, op, gp) {
      const Zp = pp(`achievements:rarity_${gp.tier}`);
      if (gp.percent > 0 && gp.percent < .1) return pp("achievements:rarityUnderTenth", {
        tier: Zp
      });
      const Tp = gp.percent < 1 ? 1 : 0;
      return pp("achievements:rarityLine", {
        tier: Zp,
        percent: (Math.floor(gp.percent * 10 ** Tp) / 10 ** Tp).toLocaleString(op, {
          maximumFractionDigits: Tp
        })
      })
    }

    function Vp(pp, op) {
      return new Date(1e3 * op).toLocaleDateString(pp, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function vp(pp, op) {
      return new Date(op).toLocaleDateString(pp, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Sp(pp, op, gp) {
      return pp(`achievements:timeLeft_${gp.unit}`, {
        count: gp.count.toLocaleString(op)
      })
    }

    function Rp(pp, op, gp) {
      return pp("achievements:endsIn", {
        time: Sp(pp, op, gp)
      })
    }

    function Fp(pp, op, gp) {
      return pp("achievements:levelProgress", {
        value: gp.xpIntoLevel.toLocaleString(op),
        target: gp.xpForNextLevel.toLocaleString(op),
        next: (gp.level + 1).toLocaleString(op)
      })
    }
  },
  41039: (pp, op, gp) => {
    const Zp = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, gp(1521).c)(Zp)
  },
  41085: (pp, op, gp) => {
    gp.d(op, {
      b: () => vp,
      e: () => Cp,
      i: () => Sp
    });
    var Zp = gp(64),
      Tp = gp(2202),
      zp = gp.n(Tp),
      Op = gp(762),
      Dp = gp(776),
      ap = gp(2397),
      Bp = gp(2011),
      Ip = gp(2218),
      lp = gp(2216),
      bp = gp(1437);
    const jp = new(zp())({
        ttl: 6e4,
        max: 100
      }),
      qp = new Set;

    function Cp() {
      jp.clear();
      for (const pp of qp) pp()
    }

    function ip(pp) {
      var op, gp, Zp;
      return `${null!==(op=pp.playerUrlId)&&void 0!==op?op:""}|${null!==(gp=pp.playerLowerCaseName)&&void 0!==gp?gp:""}|${null!==(Zp=pp.achScope)&&void 0!==Zp?Zp:""}|${!0===pp.achAll}`
    }
    const Up = new Set([420, 435]),
      rp = new WeakSet;
    const dp = 1500;

    function Vp(pp, op) {
      const gp = ip(op),
        Zp = jp.get(gp);
      if ((null === Zp || void 0 === Zp ? void 0 : Zp.userContext) === pp) return Zp.response;
      const Tp = async function(pp, op) {
        try {
          return await pp()
        } catch (Zp) {
          var gp;
          if (!(Zp instanceof Op.b) || 429 !== Zp.httpCode) throw Zp;
          if (await (0, Dp.J)((0, Ip.h)(Math.max(dp, null !== (gp = Zp.retryAfterMs) && void 0 !== gp ? gp : 0))), !op()) throw rp.add(Zp), Zp;
          return pp()
        }
      }((() => Bp.d.makeSocialApiRequest("/social/get-player-achievements", pp, op)), (() => {
        var pp;
        return (null === (pp = jp.get(gp)) || void 0 === pp ? void 0 : pp.response) === Tp
      })).then((pp => function(pp) {
        var op, gp;
        return null === pp.achView ? pp : {
          ...pp,
          achReleasedScopes: null !== (op = pp.achReleasedScopes) && void 0 !== op ? op : [],
          achOwnAll: null !== (gp = pp.achOwnAll) && void 0 !== gp ? gp : null
        }
      }(pp)));
      return jp.set(gp, {
        userContext: pp,
        response: Tp
      }), Tp.catch((pp => {
        var op;
        ! function(pp) {
          pp instanceof Op.b && Up.has(pp.httpCode) || pp instanceof Error && rp.has(pp) || (0, ap.reportClientError)("uncaught", pp, `achievements_${(0,lp.i)(pp)}`)
        }(pp), (null === (op = jp.get(gp)) || void 0 === op ? void 0 : op.response) === Tp && jp.delete(gp)
      })), Tp
    }

    function vp(pp) {
      return pp.urlId ? {
        playerUrlId: pp.urlId
      } : {
        playerLowerCaseName: pp.name.toLowerCase()
      }
    }

    function Sp(pp) {
      const {
        userContext: op,
        isUserContextUpdating: gp
      } = (0, bp.d)(), Tp = null === pp || void 0 === pp ? void 0 : pp.playerUrlId, zp = null === pp || void 0 === pp ? void 0 : pp.playerLowerCaseName, Op = null === pp || void 0 === pp ? void 0 : pp.achScope, Dp = null === pp || void 0 === pp ? void 0 : pp.achAll, ap = pp && ip(pp), [Bp, Ip] = (0, Zp.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [lp, jp] = (0, Zp.useState)(0);
      return (0, Zp.useEffect)((() => {
        const pp = () => {
          jp((pp => pp + 1))
        };
        return qp.add(pp), () => {
          qp.delete(pp)
        }
      }), []), (0, Zp.useEffect)((() => {
        if (null === ap || gp) return;
        let pp = !0;
        return Ip((pp => pp.key === ap && pp.userContext === op && "loaded" === pp.state.status ? pp : {
          key: ap,
          userContext: op,
          state: {
            status: "loading"
          }
        })), Vp(op, {
          playerUrlId: Tp,
          playerLowerCaseName: zp,
          achScope: Op,
          achAll: Dp
        }).then((gp => {
          pp && Ip({
            key: ap,
            userContext: op,
            state: {
              status: "loaded",
              response: gp
            }
          })
        })).catch((gp => {
          console.error("Failed to load player achievements", gp), pp && Ip({
            key: ap,
            userContext: op,
            state: {
              status: "failed"
            }
          })
        })), () => {
          pp = !1
        }
      }), [ap, gp, op, lp]), Bp.key === ap ? Bp.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);