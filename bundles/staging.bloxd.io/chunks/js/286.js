export const id = 286;
export const ids = [286];
export const modules = {
  40221: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => hN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(40229),
      KN = eN(4177),
      HN = eN(4183);
    const FN = new Map([
      [HN.bb, () => eN.e(355).then((() => eN(55363))).then((NN => NN.default))]
    ]);
    var fN = eN(1709),
      rN = eN(1521);
    const dN = new Map;

    function LN(NN) {
      var nN;
      const [eN, ON] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (null === NN || dN.has(NN) || ! function(NN) {
            return FN.has(NN)
          }(NN)) return;
        let nN = !0;
        return async function(NN) {
          const nN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN).get(NN);
          return nN ? nN().catch((nN => (console.error(`Failed to load achievement art for ${NN}`, nN), null))) : null
        }(NN).then((eN => {
          null !== eN && (dN.set(NN, eN), nN && ON({
            scope: NN,
            art: eN
          }))
        })), () => {
          nN = !1
        }
      }), [NN]), null === NN ? null : (null === eN || void 0 === eN ? void 0 : eN.scope) === NN ? eN.art : null !== (nN = dN.get(NN)) && void 0 !== nN ? nN : null
    }
    const BN = 128;
    let jN = 0;

    function TN(NN) {
      let {
        src: nN,
        silhouette: eN
      } = NN;
      const [ON] = (0, tN.useState)((() => jN++)), [VN, uN] = (0, tN.useState)(!1);
      if (VN) return null;
      const KN = `AchievementArtOutline${ON}${eN?"Silhouette":""}`;
      return (0, rN.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, rN.jsxs)("filter", {
          id: KN,
          colorInterpolationFilters: "sRGB",
          children: [(0, rN.jsx)("feComponentTransfer", {
            in: eN ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, rN.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, rN.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eN ? (0, rN.jsxs)(rN.Fragment, {
            children: [(0, rN.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, rN.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, rN.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, rN.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, rN.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KN), (0, rN.jsx)("image", {
          href: nN,
          width: BN,
          height: BN,
          filter: `url(#${KN})`,
          onError: () => {
            uN(!0)
          }
        })]
      })
    }
    const hN = (0, tN.memo)((function(NN) {
      let {
        scope: nN,
        id: eN,
        locked: tN,
        hidden: ON = !1,
        lockBadge: HN = !0,
        className: FN
      } = NN;
      const dN = LN(ON ? null : nN),
        BN = dN && Object.hasOwn(dN, eN) ? dN[eN] : null,
        jN = ON ? null : function(NN, nN) {
          var eN, tN;
          return null !== (eN = null === (tN = uN.c.getDefinition((0, KN.h)(NN, nN))) || void 0 === tN ? void 0 : tN.category) && void 0 !== eN ? eN : null
        }(nN, eN);
      return (0, rN.jsxs)("span", {
        className: VN()("AchievementIcon", jN && `AchievementTile-${jN}`, FN, {
          AchievementIconLocked: tN
        }),
        "aria-hidden": "true",
        children: [(0, rN.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ON && (0, rN.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BN && (0, rN.jsx)(TN, {
            src: BN,
            silhouette: tN
          }, BN)]
        }), tN && HN && (0, rN.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, rN.jsx)(fN.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40242: (NN, nN, eN) => {
    eN.d(nN, {
      D: () => JN,
      F: () => jN,
      H: () => FN,
      L: () => dN,
      P: () => LN,
      S: () => rN,
      W: () => wN,
      d: () => YN,
      g: () => gN,
      i: () => HN,
      k: () => hN,
      l: () => BN,
      m: () => iN,
      q: () => RN,
      s: () => XN,
      w: () => uN,
      z: () => TN
    });
    var tN = eN(4183),
      ON = eN(4177),
      VN = eN(4758);

    function uN(NN, nN) {
      return NN(`achievements:set_${nN}`)
    }
    const KN = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function HN(NN, nN, eN) {
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const VN = NN(KN[nN], {
        game: uN(NN, eN),
        minutes: tN.l
      });
      return null === ON ? VN : NN("achievements:countsInWithMaxPerMinute", {
        where: VN,
        max: ON
      })
    }

    function FN(NN, nN, eN, VN) {
      const KN = VN.filter((NN => {
        var nN;
        return (null === (nN = (0, ON.l)(NN)) || void 0 === nN ? void 0 : nN.scope) === eN
      })).length;
      if (eN === tN.bb) return 1 === KN ? NN("achievements:toastBackfillAccountOne") : NN("achievements:toastBackfillAccountMany", {
        count: KN.toLocaleString(nN)
      });
      const HN = uN(NN, eN);
      return 1 === KN ? NN("achievements:toastBackfillOne", {
        game: HN
      }) : NN("achievements:toastBackfillMany", {
        count: KN.toLocaleString(nN),
        game: HN
      })
    }

    function fN(NN, nN, eN) {
      const tN = eN.amount.toLocaleString(nN);
      return 1 === eN.amount ? NN(`achievements:reward_${eN.currency}_one`, {
        count: tN
      }) : NN(`achievements:reward_${eN.currency}_many`, {
        count: tN
      })
    }

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return eN <= 0 || null === (0, VN.e)(tN) ? null : NN("achievements:seasonPassXp", {
        xp: eN.toLocaleString(nN)
      })
    }

    function dN(NN, nN, eN, tN) {
      const ON = rN(NN, nN, eN),
        VN = null === ON ? [] : [ON];
      for (const uN of tN) VN.push(fN(NN, nN, uN));
      return VN
    }

    function LN(NN, nN, eN, tN, ON) {
      const VN = dN(NN, nN, eN, tN);
      if (0 === VN.length) return null;
      const KN = 1 === VN.length ? VN[0] : NN("achievements:claimAnd", {
        first: VN.slice(0, -1).join(", "),
        last: VN.at(-1)
      });
      return null === ON ? KN : NN("achievements:toastClaimIn", {
        what: KN,
        game: uN(NN, ON)
      })
    }

    function BN(NN, nN) {
      return NN(`achievements:difficulty_${nN}`)
    }

    function jN(NN, nN) {
      return nN.hidden ? NN("achievements:secretTitle") : nN.definition.title
    }

    function TN(NN, nN) {
      return NN("achievements:tier", {
        tier: `${nN.index}/${nN.count}`
      })
    }

    function hN(NN, nN) {
      return nN.hidden ? nN.definition.hint ? NN("achievements:secretHint", {
        hint: nN.definition.hint
      }) : "" : nN.definition.description
    }

    function RN(NN, nN) {
      return null !== nN.unlockedAt || nN.hidden || null === nN.progressLimit ? null : NN(`achievements:progressLimit_${nN.progressLimit}`)
    }

    function XN(NN, nN, eN) {
      const tN = NN(`achievements:rarity_${eN.tier}`);
      if (eN.percent > 0 && eN.percent < .1) return NN("achievements:rarityUnderTenth", {
        tier: tN
      });
      const ON = eN.percent < 1 ? 1 : 0;
      return NN("achievements:rarityLine", {
        tier: tN,
        percent: (Math.floor(eN.percent * 10 ** ON) / 10 ** ON).toLocaleString(nN, {
          maximumFractionDigits: ON
        })
      })
    }

    function YN(NN, nN) {
      return new Date(1e3 * nN).toLocaleDateString(NN, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function gN(NN, nN) {
      return new Date(nN).toLocaleDateString(NN, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function JN(NN, nN, eN) {
      return NN(`achievements:timeLeft_${eN.unit}`, {
        count: eN.count.toLocaleString(nN)
      })
    }

    function iN(NN, nN, eN) {
      return NN("achievements:endsIn", {
        time: JN(NN, nN, eN)
      })
    }

    function wN(NN, nN, eN) {
      return NN("achievements:levelProgress", {
        value: eN.xpIntoLevel.toLocaleString(nN),
        target: eN.xpForNextLevel.toLocaleString(nN),
        next: (eN.level + 1).toLocaleString(nN)
      })
    }
  },
  40208: (NN, nN, eN) => {
    const tN = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, eN(1441).b)(tN)
  },
  40255: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => gN,
      i: () => jN,
      l: () => JN
    });
    var tN = eN(77),
      ON = eN(2042),
      VN = eN.n(ON),
      uN = eN(730),
      KN = eN(742),
      HN = eN(2196),
      FN = eN(1862),
      fN = eN(2058),
      rN = eN(2054),
      dN = eN(1373);
    const LN = new(VN())({
        ttl: 6e4,
        max: 100
      }),
      BN = new Set;

    function jN() {
      LN.clear();
      for (const NN of BN) NN()
    }

    function TN(NN) {
      var nN, eN, tN;
      return `${null!==(nN=NN.playerUrlId)&&void 0!==nN?nN:""}|${null!==(eN=NN.playerLowerCaseName)&&void 0!==eN?eN:""}|${null!==(tN=NN.achScope)&&void 0!==tN?tN:""}|${!0===NN.achAll}`
    }
    const hN = new Set([420, 435]),
      RN = new WeakSet;
    const XN = 1500;

    function YN(NN, nN) {
      const eN = TN(nN),
        tN = LN.get(eN);
      if ((null === tN || void 0 === tN ? void 0 : tN.userContext) === NN) return tN.response;
      const ON = async function(NN, nN) {
        try {
          return await NN()
        } catch (tN) {
          var eN;
          if (!(tN instanceof uN.e) || 429 !== tN.httpCode) throw tN;
          if (await (0, KN.P)((0, fN.k)(Math.max(XN, null !== (eN = tN.retryAfterMs) && void 0 !== eN ? eN : 0))), !nN()) throw RN.add(tN), tN;
          return NN()
        }
      }((() => FN.d.makeSocialApiRequest("/social/get-player-achievements", NN, nN)), (() => {
        var NN;
        return (null === (NN = LN.get(eN)) || void 0 === NN ? void 0 : NN.response) === ON
      })).then((NN => function(NN) {
        var nN, eN;
        return null === NN.achView ? NN : {
          ...NN,
          achReleasedScopes: null !== (nN = NN.achReleasedScopes) && void 0 !== nN ? nN : [],
          achOwnAll: null !== (eN = NN.achOwnAll) && void 0 !== eN ? eN : null
        }
      }(NN)));
      return LN.set(eN, {
        userContext: NN,
        response: ON
      }), ON.catch((NN => {
        var nN;
        ! function(NN) {
          NN instanceof uN.e && hN.has(NN.httpCode) || NN instanceof Error && RN.has(NN) || (0, HN.reportClientError)("uncaught", NN, `achievements_${(0,rN.i)(NN)}`)
        }(NN), (null === (nN = LN.get(eN)) || void 0 === nN ? void 0 : nN.response) === ON && LN.delete(eN)
      })), ON
    }

    function gN(NN) {
      return NN.urlId ? {
        playerUrlId: NN.urlId
      } : {
        playerLowerCaseName: NN.name.toLowerCase()
      }
    }

    function JN(NN) {
      const {
        userContext: nN,
        isUserContextUpdating: eN
      } = (0, dN.b)(), ON = null === NN || void 0 === NN ? void 0 : NN.playerUrlId, VN = null === NN || void 0 === NN ? void 0 : NN.playerLowerCaseName, uN = null === NN || void 0 === NN ? void 0 : NN.achScope, KN = null === NN || void 0 === NN ? void 0 : NN.achAll, HN = NN && TN(NN), [FN, fN] = (0, tN.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [rN, LN] = (0, tN.useState)(0);
      return (0, tN.useEffect)((() => {
        const NN = () => {
          LN((NN => NN + 1))
        };
        return BN.add(NN), () => {
          BN.delete(NN)
        }
      }), []), (0, tN.useEffect)((() => {
        if (null === HN || eN) return;
        let NN = !0;
        return fN((NN => NN.key === HN && NN.userContext === nN && "loaded" === NN.state.status ? NN : {
          key: HN,
          userContext: nN,
          state: {
            status: "loading"
          }
        })), YN(nN, {
          playerUrlId: ON,
          playerLowerCaseName: VN,
          achScope: uN,
          achAll: KN
        }).then((eN => {
          NN && fN({
            key: HN,
            userContext: nN,
            state: {
              status: "loaded",
              response: eN
            }
          })
        })).catch((eN => {
          console.error("Failed to load player achievements", eN), NN && fN({
            key: HN,
            userContext: nN,
            state: {
              status: "failed"
            }
          })
        })), () => {
          NN = !1
        }
      }), [HN, eN, nN, rN]), FN.key === HN ? FN.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);