export const id = 302;
export const ids = [302];
export const modules = {
  40940: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(40942),
      dO = EO(4226),
      BO = EO(4230);
    const HO = new Map([
      [BO.ib, () => EO.e(348).then((() => EO(54031))).then((OO => OO.default))]
    ]);
    var QO = EO(1674),
      hO = EO(1265);
    const VO = new Map;

    function tO(OO) {
      var yO;
      const [EO, LO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (null === OO || VO.has(OO) || ! function(OO) {
            return HO.has(OO)
          }(OO)) return;
        let yO = !0;
        return async function(OO) {
          const yO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO).get(OO);
          return yO ? yO().catch((yO => (console.error(`Failed to load achievement art for ${OO}`, yO), null))) : null
        }(OO).then((EO => {
          null !== EO && (VO.set(OO, EO), yO && LO({
            scope: OO,
            art: EO
          }))
        })), () => {
          yO = !1
        }
      }), [OO]), null === OO ? null : (null === EO || void 0 === EO ? void 0 : EO.scope) === OO ? EO.art : null !== (yO = VO.get(OO)) && void 0 !== yO ? yO : null
    }
    const gO = 128;
    let wO = 0;

    function bO(OO) {
      let {
        src: yO,
        silhouette: EO
      } = OO;
      const [LO] = (0, kO.useState)((() => wO++)), [zO, nO] = (0, kO.useState)(!1);
      if (zO) return null;
      const dO = `AchievementArtOutline${LO}${EO?"Silhouette":""}`;
      return (0, hO.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, hO.jsxs)("filter", {
          id: dO,
          colorInterpolationFilters: "sRGB",
          children: [(0, hO.jsx)("feComponentTransfer", {
            in: EO ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, hO.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, hO.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), EO ? (0, hO.jsxs)(hO.Fragment, {
            children: [(0, hO.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, hO.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, hO.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, hO.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, hO.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dO), (0, hO.jsx)("image", {
          href: yO,
          width: gO,
          height: gO,
          filter: `url(#${dO})`,
          onError: () => {
            nO(!0)
          }
        })]
      })
    }
    const DO = (0, kO.memo)((function(OO) {
      let {
        scope: yO,
        id: EO,
        locked: kO,
        hidden: LO = !1,
        lockBadge: BO = !0,
        className: HO
      } = OO;
      const VO = tO(LO ? null : yO),
        gO = VO && Object.hasOwn(VO, EO) ? VO[EO] : null,
        wO = LO ? null : function(OO, yO) {
          var EO, kO;
          return null !== (EO = null === (kO = nO.f.getDefinition((0, dO.c)(OO, yO))) || void 0 === kO ? void 0 : kO.category) && void 0 !== EO ? EO : null
        }(yO, EO);
      return (0, hO.jsxs)("span", {
        className: zO()("AchievementIcon", wO && `AchievementTile-${wO}`, HO, {
          AchievementIconLocked: kO
        }),
        "aria-hidden": "true",
        children: [(0, hO.jsxs)("span", {
          className: "AchievementIconFace",
          children: [LO && (0, hO.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gO && (0, hO.jsx)(bO, {
            src: gO,
            silhouette: kO
          }, gO)]
        }), kO && BO && (0, hO.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, hO.jsx)(QO.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40957: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => bO,
      F: () => FO,
      J: () => wO,
      L: () => HO,
      O: () => VO,
      R: () => tO,
      V: () => hO,
      W: () => GO,
      d: () => KO,
      e: () => cO,
      i: () => BO,
      l: () => DO,
      o: () => gO,
      p: () => fO,
      r: () => UO,
      v: () => RO,
      x: () => nO
    });
    var kO = EO(4230),
      LO = EO(4226),
      zO = EO(4819);

    function nO(OO, yO) {
      return OO(`achievements:set_${yO}`)
    }
    const dO = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function BO(OO, yO, EO) {
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zO = OO(dO[yO], {
        game: nO(OO, EO),
        minutes: kO.j
      });
      return null === LO ? zO : OO("achievements:countsInWithMaxPerMinute", {
        where: zO,
        max: LO
      })
    }

    function HO(OO, yO, EO, zO) {
      const dO = zO.filter((OO => {
        var yO;
        return (null === (yO = (0, LO.e)(OO)) || void 0 === yO ? void 0 : yO.scope) === EO
      })).length;
      if (EO === kO.ib) return 1 === dO ? OO("achievements:toastBackfillAccountOne") : OO("achievements:toastBackfillAccountMany", {
        count: dO.toLocaleString(yO)
      });
      const BO = nO(OO, EO);
      return 1 === dO ? OO("achievements:toastBackfillOne", {
        game: BO
      }) : OO("achievements:toastBackfillMany", {
        count: dO.toLocaleString(yO),
        game: BO
      })
    }

    function QO(OO, yO, EO) {
      const kO = EO.amount.toLocaleString(yO);
      return 1 === EO.amount ? OO(`achievements:reward_${EO.currency}_one`, {
        count: kO
      }) : OO(`achievements:reward_${EO.currency}_many`, {
        count: kO
      })
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return EO <= 0 || null === (0, zO.d)(kO) ? null : OO("achievements:seasonPassXp", {
        xp: EO.toLocaleString(yO)
      })
    }

    function VO(OO, yO, EO, kO) {
      const LO = hO(OO, yO, EO),
        zO = null === LO ? [] : [LO];
      for (const nO of kO) zO.push(QO(OO, yO, nO));
      return zO
    }

    function tO(OO, yO, EO, kO, LO) {
      const zO = VO(OO, yO, EO, kO);
      if (0 === zO.length) return null;
      const dO = 1 === zO.length ? zO[0] : OO("achievements:claimAnd", {
        first: zO.slice(0, -1).join(", "),
        last: zO.at(-1)
      });
      return null === LO ? dO : OO("achievements:toastClaimIn", {
        what: dO,
        game: nO(OO, LO)
      })
    }

    function gO(OO, yO) {
      return OO(`achievements:difficulty_${yO}`)
    }

    function wO(OO, yO) {
      return yO.hidden ? OO("achievements:secretTitle") : yO.definition.title
    }

    function bO(OO, yO) {
      return OO("achievements:tier", {
        tier: `${yO.index}/${yO.count}`
      })
    }

    function DO(OO, yO) {
      return yO.hidden ? yO.definition.hint ? OO("achievements:secretHint", {
        hint: yO.definition.hint
      }) : "" : yO.definition.description
    }

    function UO(OO, yO) {
      return null !== yO.unlockedAt || yO.hidden || null === yO.progressLimit ? null : OO(`achievements:progressLimit_${yO.progressLimit}`)
    }

    function RO(OO, yO, EO) {
      const kO = OO(`achievements:rarity_${EO.tier}`);
      if (EO.percent > 0 && EO.percent < .1) return OO("achievements:rarityUnderTenth", {
        tier: kO
      });
      const LO = EO.percent < 1 ? 1 : 0;
      return OO("achievements:rarityLine", {
        tier: kO,
        percent: (Math.floor(EO.percent * 10 ** LO) / 10 ** LO).toLocaleString(yO, {
          maximumFractionDigits: LO
        })
      })
    }

    function KO(OO, yO) {
      return new Date(1e3 * yO).toLocaleDateString(OO, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function cO(OO, yO) {
      return new Date(yO).toLocaleDateString(OO, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function FO(OO, yO, EO) {
      return OO(`achievements:timeLeft_${EO.unit}`, {
        count: EO.count.toLocaleString(yO)
      })
    }

    function fO(OO, yO, EO) {
      return OO("achievements:endsIn", {
        time: FO(OO, yO, EO)
      })
    }

    function GO(OO, yO, EO) {
      return OO("achievements:levelProgress", {
        value: EO.xpIntoLevel.toLocaleString(yO),
        target: EO.xpForNextLevel.toLocaleString(yO),
        next: (EO.level + 1).toLocaleString(yO)
      })
    }
  },
  40928: (OO, yO, EO) => {
    const kO = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, EO(1358).d)(kO)
  },
  40967: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => cO,
      d: () => wO,
      f: () => FO
    });
    var kO = EO(58),
      LO = EO(2017),
      zO = EO.n(LO),
      nO = EO(685),
      dO = EO(692),
      BO = EO(2195),
      HO = EO(1812),
      QO = EO(2035),
      hO = EO(2033),
      VO = EO(1284);
    const tO = new(zO())({
        ttl: 6e4,
        max: 100
      }),
      gO = new Set;

    function wO() {
      tO.clear();
      for (const OO of gO) OO()
    }

    function bO(OO) {
      var yO, EO, kO;
      return `${null!==(yO=OO.playerUrlId)&&void 0!==yO?yO:""}|${null!==(EO=OO.playerLowerCaseName)&&void 0!==EO?EO:""}|${null!==(kO=OO.achScope)&&void 0!==kO?kO:""}|${!0===OO.achAll}`
    }
    const DO = new Set([420, 435]),
      UO = new WeakSet;
    const RO = 1500;

    function KO(OO, yO) {
      const EO = bO(yO),
        kO = tO.get(EO);
      if ((null === kO || void 0 === kO ? void 0 : kO.userContext) === OO) return kO.response;
      const LO = async function(OO, yO) {
        try {
          return await OO()
        } catch (kO) {
          var EO;
          if (!(kO instanceof nO.b) || 429 !== kO.httpCode) throw kO;
          if (await (0, dO.I)((0, QO.j)(Math.max(RO, null !== (EO = kO.retryAfterMs) && void 0 !== EO ? EO : 0))), !yO()) throw UO.add(kO), kO;
          return OO()
        }
      }((() => HO.d.makeSocialApiRequest("/social/get-player-achievements", OO, yO)), (() => {
        var OO;
        return (null === (OO = tO.get(EO)) || void 0 === OO ? void 0 : OO.response) === LO
      })).then((OO => function(OO) {
        var yO, EO;
        return null === OO.achView ? OO : {
          ...OO,
          achReleasedScopes: null !== (yO = OO.achReleasedScopes) && void 0 !== yO ? yO : [],
          achOwnAll: null !== (EO = OO.achOwnAll) && void 0 !== EO ? EO : null
        }
      }(OO)));
      return tO.set(EO, {
        userContext: OO,
        response: LO
      }), LO.catch((OO => {
        var yO;
        ! function(OO) {
          OO instanceof nO.b && DO.has(OO.httpCode) || OO instanceof Error && UO.has(OO) || (0, BO.reportClientError)("uncaught", OO, `achievements_${(0,hO.d)(OO)}`)
        }(OO), (null === (yO = tO.get(EO)) || void 0 === yO ? void 0 : yO.response) === LO && tO.delete(EO)
      })), LO
    }

    function cO(OO) {
      return OO.urlId ? {
        playerUrlId: OO.urlId
      } : {
        playerLowerCaseName: OO.name.toLowerCase()
      }
    }

    function FO(OO) {
      const {
        userContext: yO,
        isUserContextUpdating: EO
      } = (0, VO.d)(), LO = null === OO || void 0 === OO ? void 0 : OO.playerUrlId, zO = null === OO || void 0 === OO ? void 0 : OO.playerLowerCaseName, nO = null === OO || void 0 === OO ? void 0 : OO.achScope, dO = null === OO || void 0 === OO ? void 0 : OO.achAll, BO = OO && bO(OO), [HO, QO] = (0, kO.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [hO, tO] = (0, kO.useState)(0);
      return (0, kO.useEffect)((() => {
        const OO = () => {
          tO((OO => OO + 1))
        };
        return gO.add(OO), () => {
          gO.delete(OO)
        }
      }), []), (0, kO.useEffect)((() => {
        if (null === BO || EO) return;
        let OO = !0;
        return QO((OO => OO.key === BO && OO.userContext === yO && "loaded" === OO.state.status ? OO : {
          key: BO,
          userContext: yO,
          state: {
            status: "loading"
          }
        })), KO(yO, {
          playerUrlId: LO,
          playerLowerCaseName: zO,
          achScope: nO,
          achAll: dO
        }).then((EO => {
          OO && QO({
            key: BO,
            userContext: yO,
            state: {
              status: "loaded",
              response: EO
            }
          })
        })).catch((EO => {
          console.error("Failed to load player achievements", EO), OO && QO({
            key: BO,
            userContext: yO,
            state: {
              status: "failed"
            }
          })
        })), () => {
          OO = !1
        }
      }), [BO, EO, yO, hO]), HO.key === BO ? HO.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);