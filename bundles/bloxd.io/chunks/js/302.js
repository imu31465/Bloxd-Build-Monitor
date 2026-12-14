export const id = 302;
export const ids = [302];
export const modules = {
  41260: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(41265),
      BY = bY(4334),
      VY = bY(4343);
    const yY = new Map([
      [VY.bb, () => bY.e(348).then((() => bY(54422))).then((YY => YY.default))]
    ]);
    var pY = bY(1813),
      ZY = bY(1418);
    const fY = new Map;

    function CY(YY) {
      var QY;
      const [bY, HY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (null === YY || fY.has(YY) || ! function(YY) {
            return yY.has(YY)
          }(YY)) return;
        let QY = !0;
        return async function(YY) {
          const QY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yY).get(YY);
          return QY ? QY().catch((QY => (console.error(`Failed to load achievement art for ${YY}`, QY), null))) : null
        }(YY).then((bY => {
          null !== bY && (fY.set(YY, bY), QY && HY({
            scope: YY,
            art: bY
          }))
        })), () => {
          QY = !1
        }
      }), [YY]), null === YY ? null : (null === bY || void 0 === bY ? void 0 : bY.scope) === YY ? bY.art : null !== (QY = fY.get(YY)) && void 0 !== QY ? QY : null
    }
    const oY = 128;
    let FY = 0;

    function xY(YY) {
      let {
        src: QY,
        silhouette: bY
      } = YY;
      const [HY] = (0, lY.useState)((() => FY++)), [vY, qY] = (0, lY.useState)(!1);
      if (vY) return null;
      const BY = `AchievementArtOutline${HY}${bY?"Silhouette":""}`;
      return (0, ZY.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, ZY.jsxs)("filter", {
          id: BY,
          colorInterpolationFilters: "sRGB",
          children: [(0, ZY.jsx)("feComponentTransfer", {
            in: bY ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, ZY.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, ZY.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), bY ? (0, ZY.jsxs)(ZY.Fragment, {
            children: [(0, ZY.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, ZY.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, ZY.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, ZY.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, ZY.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, BY), (0, ZY.jsx)("image", {
          href: QY,
          width: oY,
          height: oY,
          filter: `url(#${BY})`,
          onError: () => {
            qY(!0)
          }
        })]
      })
    }
    const KY = (0, lY.memo)((function(YY) {
      let {
        scope: QY,
        id: bY,
        locked: lY,
        hidden: HY = !1,
        lockBadge: VY = !0,
        className: yY
      } = YY;
      const fY = CY(HY ? null : QY),
        oY = fY && Object.hasOwn(fY, bY) ? fY[bY] : null,
        FY = HY ? null : function(YY, QY) {
          var bY, lY;
          return null !== (bY = null === (lY = qY.f.getDefinition((0, BY.f)(YY, QY))) || void 0 === lY ? void 0 : lY.category) && void 0 !== bY ? bY : null
        }(QY, bY);
      return (0, ZY.jsxs)("span", {
        className: vY()("AchievementIcon", FY && `AchievementTile-${FY}`, yY, {
          AchievementIconLocked: lY
        }),
        "aria-hidden": "true",
        children: [(0, ZY.jsxs)("span", {
          className: "AchievementIconFace",
          children: [HY && (0, ZY.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== oY && (0, ZY.jsx)(xY, {
            src: oY,
            silhouette: lY
          }, oY)]
        }), lY && VY && (0, ZY.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, ZY.jsx)(pY.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41278: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => qY,
      F: () => xY,
      H: () => LY,
      J: () => FY,
      M: () => yY,
      N: () => fY,
      Q: () => CY,
      R: () => ZY,
      V: () => PY,
      d: () => GY,
      e: () => AY,
      f: () => VY,
      j: () => KY,
      n: () => oY,
      r: () => mY,
      u: () => eY,
      x: () => DY
    });
    var lY = bY(4343),
      HY = bY(4334),
      vY = bY(4929);

    function qY(YY, QY) {
      return YY(`achievements:set_${QY}`)
    }
    const BY = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function VY(YY, QY, bY) {
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vY = YY(BY[QY], {
        game: qY(YY, bY),
        minutes: lY.n
      });
      return null === HY ? vY : YY("achievements:countsInWithMaxPerMinute", {
        where: vY,
        max: HY
      })
    }

    function yY(YY, QY, bY, vY) {
      const BY = vY.filter((YY => {
        var QY;
        return (null === (QY = (0, HY.l)(YY)) || void 0 === QY ? void 0 : QY.scope) === bY
      })).length;
      if (bY === lY.bb) return 1 === BY ? YY("achievements:toastBackfillAccountOne") : YY("achievements:toastBackfillAccountMany", {
        count: BY.toLocaleString(QY)
      });
      const VY = qY(YY, bY);
      return 1 === BY ? YY("achievements:toastBackfillOne", {
        game: VY
      }) : YY("achievements:toastBackfillMany", {
        count: BY.toLocaleString(QY),
        game: VY
      })
    }

    function pY(YY, QY, bY) {
      const lY = bY.amount.toLocaleString(QY);
      return 1 === bY.amount ? YY(`achievements:reward_${bY.currency}_one`, {
        count: lY
      }) : YY(`achievements:reward_${bY.currency}_many`, {
        count: lY
      })
    }

    function ZY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return bY <= 0 || null === (0, vY.d)(lY) ? null : YY("achievements:seasonPassXp", {
        xp: bY.toLocaleString(QY)
      })
    }

    function fY(YY, QY, bY, lY) {
      const HY = ZY(YY, QY, bY),
        vY = null === HY ? [] : [HY];
      for (const qY of lY) vY.push(pY(YY, QY, qY));
      return vY
    }

    function CY(YY, QY, bY, lY, HY) {
      const vY = fY(YY, QY, bY, lY);
      if (0 === vY.length) return null;
      const BY = 1 === vY.length ? vY[0] : YY("achievements:claimAnd", {
        first: vY.slice(0, -1).join(", "),
        last: vY.at(-1)
      });
      return null === HY ? BY : YY("achievements:toastClaimIn", {
        what: BY,
        game: qY(YY, HY)
      })
    }

    function oY(YY, QY) {
      return YY(`achievements:difficulty_${QY}`)
    }

    function FY(YY, QY) {
      return QY.hidden ? YY("achievements:secretTitle") : QY.definition.title
    }

    function xY(YY, QY) {
      return YY("achievements:tier", {
        tier: `${QY.index}/${QY.count}`
      })
    }

    function KY(YY, QY) {
      return QY.hidden ? QY.definition.hint ? YY("achievements:secretHint", {
        hint: QY.definition.hint
      }) : "" : QY.definition.description
    }

    function eY(YY, QY) {
      return null !== QY.unlockedAt || QY.hidden || null === QY.progressLimit ? null : YY(`achievements:progressLimit_${QY.progressLimit}`)
    }

    function DY(YY, QY, bY) {
      const lY = YY(`achievements:rarity_${bY.tier}`);
      if (bY.percent > 0 && bY.percent < .1) return YY("achievements:rarityUnderTenth", {
        tier: lY
      });
      const HY = bY.percent < 1 ? 1 : 0;
      return YY("achievements:rarityLine", {
        tier: lY,
        percent: (Math.floor(bY.percent * 10 ** HY) / 10 ** HY).toLocaleString(QY, {
          maximumFractionDigits: HY
        })
      })
    }

    function GY(YY, QY) {
      return new Date(1e3 * QY).toLocaleDateString(YY, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function AY(YY, QY) {
      return new Date(QY).toLocaleDateString(YY, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function LY(YY, QY, bY) {
      return YY(`achievements:timeLeft_${bY.unit}`, {
        count: bY.count.toLocaleString(QY)
      })
    }

    function mY(YY, QY, bY) {
      return YY("achievements:endsIn", {
        time: LY(YY, QY, bY)
      })
    }

    function PY(YY, QY, bY) {
      return YY("achievements:levelProgress", {
        value: bY.xpIntoLevel.toLocaleString(QY),
        target: bY.xpForNextLevel.toLocaleString(QY),
        next: (bY.level + 1).toLocaleString(QY)
      })
    }
  },
  41250: (YY, QY, bY) => {
    const lY = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, bY(1517).b)(lY)
  },
  41292: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => AY,
      g: () => FY,
      h: () => LY
    });
    var lY = bY(64),
      HY = bY(2147),
      vY = bY.n(HY),
      qY = bY(720),
      BY = bY(739),
      VY = bY(2345),
      yY = bY(1956),
      pY = bY(2169),
      ZY = bY(2163),
      fY = bY(1440);
    const CY = new(vY())({
        ttl: 6e4,
        max: 100
      }),
      oY = new Set;

    function FY() {
      CY.clear();
      for (const YY of oY) YY()
    }

    function xY(YY) {
      var QY, bY, lY;
      return `${null!==(QY=YY.playerUrlId)&&void 0!==QY?QY:""}|${null!==(bY=YY.playerLowerCaseName)&&void 0!==bY?bY:""}|${null!==(lY=YY.achScope)&&void 0!==lY?lY:""}|${!0===YY.achAll}`
    }
    const KY = new Set([420, 435]),
      eY = new WeakSet;
    const DY = 1500;

    function GY(YY, QY) {
      const bY = xY(QY),
        lY = CY.get(bY);
      if ((null === lY || void 0 === lY ? void 0 : lY.userContext) === YY) return lY.response;
      const HY = async function(YY, QY) {
        try {
          return await YY()
        } catch (lY) {
          var bY;
          if (!(lY instanceof qY.d) || 429 !== lY.httpCode) throw lY;
          if (await (0, BY.M)((0, pY.h)(Math.max(DY, null !== (bY = lY.retryAfterMs) && void 0 !== bY ? bY : 0))), !QY()) throw eY.add(lY), lY;
          return YY()
        }
      }((() => yY.c.makeSocialApiRequest("/social/get-player-achievements", YY, QY)), (() => {
        var YY;
        return (null === (YY = CY.get(bY)) || void 0 === YY ? void 0 : YY.response) === HY
      })).then((YY => function(YY) {
        var QY, bY;
        return null === YY.achView ? YY : {
          ...YY,
          achReleasedScopes: null !== (QY = YY.achReleasedScopes) && void 0 !== QY ? QY : [],
          achOwnAll: null !== (bY = YY.achOwnAll) && void 0 !== bY ? bY : null
        }
      }(YY)));
      return CY.set(bY, {
        userContext: YY,
        response: HY
      }), HY.catch((YY => {
        var QY;
        ! function(YY) {
          YY instanceof qY.d && KY.has(YY.httpCode) || YY instanceof Error && eY.has(YY) || (0, VY.reportClientError)("uncaught", YY, `achievements_${(0,ZY.h)(YY)}`)
        }(YY), (null === (QY = CY.get(bY)) || void 0 === QY ? void 0 : QY.response) === HY && CY.delete(bY)
      })), HY
    }

    function AY(YY) {
      return YY.urlId ? {
        playerUrlId: YY.urlId
      } : {
        playerLowerCaseName: YY.name.toLowerCase()
      }
    }

    function LY(YY) {
      const {
        userContext: QY,
        isUserContextUpdating: bY
      } = (0, fY.c)(), HY = null === YY || void 0 === YY ? void 0 : YY.playerUrlId, vY = null === YY || void 0 === YY ? void 0 : YY.playerLowerCaseName, qY = null === YY || void 0 === YY ? void 0 : YY.achScope, BY = null === YY || void 0 === YY ? void 0 : YY.achAll, VY = YY && xY(YY), [yY, pY] = (0, lY.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ZY, CY] = (0, lY.useState)(0);
      return (0, lY.useEffect)((() => {
        const YY = () => {
          CY((YY => YY + 1))
        };
        return oY.add(YY), () => {
          oY.delete(YY)
        }
      }), []), (0, lY.useEffect)((() => {
        if (null === VY || bY) return;
        let YY = !0;
        return pY((YY => YY.key === VY && YY.userContext === QY && "loaded" === YY.state.status ? YY : {
          key: VY,
          userContext: QY,
          state: {
            status: "loading"
          }
        })), GY(QY, {
          playerUrlId: HY,
          playerLowerCaseName: vY,
          achScope: qY,
          achAll: BY
        }).then((bY => {
          YY && pY({
            key: VY,
            userContext: QY,
            state: {
              status: "loaded",
              response: bY
            }
          })
        })).catch((bY => {
          console.error("Failed to load player achievements", bY), YY && pY({
            key: VY,
            userContext: QY,
            state: {
              status: "failed"
            }
          })
        })), () => {
          YY = !1
        }
      }), [VY, bY, QY, ZY]), yY.key === VY ? yY.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);