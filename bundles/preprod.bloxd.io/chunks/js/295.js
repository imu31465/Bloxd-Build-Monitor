export const id = 295;
export const ids = [295];
export const modules = {
  40041: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ST
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(40043),
      YT = NT(4253),
      GT = NT(4260);
    const oT = new Map([
      [GT.cb, () => NT.e(334).then((() => NT(53022))).then((TT => TT.default))]
    ]);
    var VT = NT(1763),
      hT = NT(1513);
    const mT = new Map;

    function WT(TT) {
      var wT;
      const [NT, yT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (null === TT || mT.has(TT) || ! function(TT) {
            return oT.has(TT)
          }(TT)) return;
        let wT = !0;
        return async function(TT) {
          const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
          return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
        }(TT).then((NT => {
          null !== NT && (mT.set(TT, NT), wT && yT({
            scope: TT,
            art: NT
          }))
        })), () => {
          wT = !1
        }
      }), [TT]), null === TT ? null : (null === NT || void 0 === NT ? void 0 : NT.scope) === TT ? NT.art : null !== (wT = mT.get(TT)) && void 0 !== wT ? wT : null
    }
    const BT = 128;
    let FT = 0;

    function RT(TT) {
      let {
        src: wT,
        silhouette: NT
      } = TT;
      const [yT] = (0, dT.useState)((() => FT++)), [rT, xT] = (0, dT.useState)(!1);
      if (rT) return null;
      const YT = `AchievementArtOutline${yT}${NT?"Silhouette":""}`;
      return (0, hT.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, hT.jsxs)("filter", {
          id: YT,
          colorInterpolationFilters: "sRGB",
          children: [(0, hT.jsx)("feComponentTransfer", {
            in: NT ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, hT.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, hT.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), NT ? (0, hT.jsxs)(hT.Fragment, {
            children: [(0, hT.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, hT.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, hT.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, hT.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, hT.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, YT), (0, hT.jsx)("image", {
          href: wT,
          width: BT,
          height: BT,
          filter: `url(#${YT})`,
          onError: () => {
            xT(!0)
          }
        })]
      })
    }
    const ST = (0, dT.memo)((function(TT) {
      let {
        scope: wT,
        id: NT,
        locked: dT,
        hidden: yT = !1,
        lockBadge: GT = !0,
        className: oT
      } = TT;
      const mT = WT(yT ? null : wT),
        BT = mT && Object.hasOwn(mT, NT) ? mT[NT] : null,
        FT = yT ? null : function(TT, wT) {
          var NT, dT;
          return null !== (NT = null === (dT = xT.f.getDefinition((0, YT.f)(TT, wT))) || void 0 === dT ? void 0 : dT.category) && void 0 !== NT ? NT : null
        }(wT, NT);
      return (0, hT.jsxs)("span", {
        className: rT()("AchievementIcon", FT && `AchievementTile-${FT}`, oT, {
          AchievementIconLocked: dT
        }),
        "aria-hidden": "true",
        children: [(0, hT.jsxs)("span", {
          className: "AchievementIconFace",
          children: [yT && (0, hT.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BT && (0, hT.jsx)(RT, {
            src: BT,
            silhouette: dT
          }, BT)]
        }), dT && GT && (0, hT.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, hT.jsx)(VT.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40056: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => FT,
      F: () => oT,
      H: () => mT,
      K: () => WT,
      N: () => hT,
      P: () => XT,
      c: () => MT,
      d: () => uT,
      e: () => GT,
      i: () => ST,
      l: () => BT,
      o: () => kT,
      q: () => AT,
      r: () => DT,
      u: () => xT,
      y: () => RT,
      z: () => fT
    });
    var dT = NT(4260),
      yT = NT(4253),
      rT = NT(4835);

    function xT(TT, wT) {
      return TT(`achievements:set_${wT}`)
    }
    const YT = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function GT(TT, wT, NT) {
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const rT = TT(YT[wT], {
        game: xT(TT, NT),
        minutes: dT.n
      });
      return null === yT ? rT : TT("achievements:countsInWithMaxPerMinute", {
        where: rT,
        max: yT
      })
    }

    function oT(TT, wT, NT, rT) {
      const YT = rT.filter((TT => {
        var wT;
        return (null === (wT = (0, yT.l)(TT)) || void 0 === wT ? void 0 : wT.scope) === NT
      })).length;
      if (NT === dT.cb) return 1 === YT ? TT("achievements:toastBackfillAccountOne") : TT("achievements:toastBackfillAccountMany", {
        count: YT.toLocaleString(wT)
      });
      const GT = xT(TT, NT);
      return 1 === YT ? TT("achievements:toastBackfillOne", {
        game: GT
      }) : TT("achievements:toastBackfillMany", {
        count: YT.toLocaleString(wT),
        game: GT
      })
    }

    function VT(TT, wT, NT) {
      const dT = NT.amount.toLocaleString(wT);
      return 1 === NT.amount ? TT(`achievements:reward_${NT.currency}_one`, {
        count: dT
      }) : TT(`achievements:reward_${NT.currency}_many`, {
        count: dT
      })
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return NT <= 0 || null === (0, rT.e)(dT) ? null : TT("achievements:seasonPassXp", {
        xp: NT.toLocaleString(wT)
      })
    }

    function mT(TT, wT, NT, dT) {
      const yT = hT(TT, wT, NT),
        rT = null === yT ? [] : [yT];
      for (const xT of dT) rT.push(VT(TT, wT, xT));
      return rT
    }

    function WT(TT, wT, NT, dT, yT) {
      const rT = mT(TT, wT, NT, dT);
      if (0 === rT.length) return null;
      const YT = 1 === rT.length ? rT[0] : TT("achievements:claimAnd", {
        first: rT.slice(0, -1).join(", "),
        last: rT.at(-1)
      });
      return null === yT ? YT : TT("achievements:toastClaimIn", {
        what: YT,
        game: xT(TT, yT)
      })
    }

    function BT(TT, wT) {
      return TT(`achievements:difficulty_${wT}`)
    }

    function FT(TT, wT) {
      return wT.hidden ? TT("achievements:secretTitle") : wT.definition.title
    }

    function RT(TT, wT) {
      return TT("achievements:tier", {
        tier: `${wT.index}/${wT.count}`
      })
    }

    function ST(TT, wT) {
      return wT.hidden ? wT.definition.hint ? TT("achievements:secretHint", {
        hint: wT.definition.hint
      }) : "" : wT.definition.description
    }

    function AT(TT, wT) {
      return null !== wT.unlockedAt || wT.hidden || null === wT.progressLimit ? null : TT(`achievements:progressLimit_${wT.progressLimit}`)
    }

    function DT(TT, wT, NT) {
      const dT = TT(`achievements:rarity_${NT.tier}`);
      if (NT.percent > 0 && NT.percent < .1) return TT("achievements:rarityUnderTenth", {
        tier: dT
      });
      const yT = NT.percent < 1 ? 1 : 0;
      return TT("achievements:rarityLine", {
        tier: dT,
        percent: (Math.floor(NT.percent * 10 ** yT) / 10 ** yT).toLocaleString(wT, {
          maximumFractionDigits: yT
        })
      })
    }

    function MT(TT, wT) {
      return new Date(1e3 * wT).toLocaleDateString(TT, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function uT(TT, wT) {
      return new Date(wT).toLocaleDateString(TT, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function fT(TT, wT, NT) {
      return TT(`achievements:timeLeft_${NT.unit}`, {
        count: NT.count.toLocaleString(wT)
      })
    }

    function kT(TT, wT, NT) {
      return TT("achievements:endsIn", {
        time: fT(TT, wT, NT)
      })
    }

    function XT(TT, wT, NT) {
      return TT("achievements:levelProgress", {
        value: NT.xpIntoLevel.toLocaleString(wT),
        target: NT.xpForNextLevel.toLocaleString(wT),
        next: (NT.level + 1).toLocaleString(wT)
      })
    }
  },
  40036: (TT, wT, NT) => {
    const dT = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, NT(1414).d)(dT)
  },
  40071: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => uT,
      e: () => FT,
      f: () => fT
    });
    var dT = NT(78),
      yT = NT(2075),
      rT = NT.n(yT),
      xT = NT(714),
      YT = NT(727),
      GT = NT(2279),
      oT = NT(1876),
      VT = NT(2093),
      hT = NT(2086),
      mT = NT(1337);
    const WT = new(rT())({
        ttl: 6e4,
        max: 100
      }),
      BT = new Set;

    function FT() {
      WT.clear();
      for (const TT of BT) TT()
    }

    function RT(TT) {
      var wT, NT, dT;
      return `${null!==(wT=TT.playerUrlId)&&void 0!==wT?wT:""}|${null!==(NT=TT.playerLowerCaseName)&&void 0!==NT?NT:""}|${null!==(dT=TT.achScope)&&void 0!==dT?dT:""}|${!0===TT.achAll}`
    }
    const ST = new Set([420, 435]),
      AT = new WeakSet;
    const DT = 1500;

    function MT(TT, wT) {
      const NT = RT(wT),
        dT = WT.get(NT);
      if ((null === dT || void 0 === dT ? void 0 : dT.userContext) === TT) return dT.response;
      const yT = async function(TT, wT) {
        try {
          return await TT()
        } catch (dT) {
          var NT;
          if (!(dT instanceof xT.e) || 429 !== dT.httpCode) throw dT;
          if (await (0, YT.w)((0, VT.m)(Math.max(DT, null !== (NT = dT.retryAfterMs) && void 0 !== NT ? NT : 0))), !wT()) throw AT.add(dT), dT;
          return TT()
        }
      }((() => oT.e.makeSocialApiRequest("/social/get-player-achievements", TT, wT)), (() => {
        var TT;
        return (null === (TT = WT.get(NT)) || void 0 === TT ? void 0 : TT.response) === yT
      })).then((TT => function(TT) {
        var wT, NT;
        return null === TT.achView ? TT : {
          ...TT,
          achReleasedScopes: null !== (wT = TT.achReleasedScopes) && void 0 !== wT ? wT : [],
          achOwnAll: null !== (NT = TT.achOwnAll) && void 0 !== NT ? NT : null
        }
      }(TT)));
      return WT.set(NT, {
        userContext: TT,
        response: yT
      }), yT.catch((TT => {
        var wT;
        ! function(TT) {
          TT instanceof xT.e && ST.has(TT.httpCode) || TT instanceof Error && AT.has(TT) || (0, GT.reportClientError)("uncaught", TT, `achievements_${(0,hT.j)(TT)}`)
        }(TT), (null === (wT = WT.get(NT)) || void 0 === wT ? void 0 : wT.response) === yT && WT.delete(NT)
      })), yT
    }

    function uT(TT) {
      return TT.urlId ? {
        playerUrlId: TT.urlId
      } : {
        playerLowerCaseName: TT.name.toLowerCase()
      }
    }

    function fT(TT) {
      const {
        userContext: wT,
        isUserContextUpdating: NT
      } = (0, mT.b)(), yT = null === TT || void 0 === TT ? void 0 : TT.playerUrlId, rT = null === TT || void 0 === TT ? void 0 : TT.playerLowerCaseName, xT = null === TT || void 0 === TT ? void 0 : TT.achScope, YT = null === TT || void 0 === TT ? void 0 : TT.achAll, GT = TT && RT(TT), [oT, VT] = (0, dT.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [hT, WT] = (0, dT.useState)(0);
      return (0, dT.useEffect)((() => {
        const TT = () => {
          WT((TT => TT + 1))
        };
        return BT.add(TT), () => {
          BT.delete(TT)
        }
      }), []), (0, dT.useEffect)((() => {
        if (null === GT || NT) return;
        let TT = !0;
        return VT((TT => TT.key === GT && TT.userContext === wT && "loaded" === TT.state.status ? TT : {
          key: GT,
          userContext: wT,
          state: {
            status: "loading"
          }
        })), MT(wT, {
          playerUrlId: yT,
          playerLowerCaseName: rT,
          achScope: xT,
          achAll: YT
        }).then((NT => {
          TT && VT({
            key: GT,
            userContext: wT,
            state: {
              status: "loaded",
              response: NT
            }
          })
        })).catch((NT => {
          console.error("Failed to load player achievements", NT), TT && VT({
            key: GT,
            userContext: wT,
            state: {
              status: "failed"
            }
          })
        })), () => {
          TT = !1
        }
      }), [GT, NT, wT, hT]), oT.key === GT ? oT.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);