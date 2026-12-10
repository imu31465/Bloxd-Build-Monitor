export const id = 280;
export const ids = [280];
export const modules = {
  40013: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => zr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(40019),
      dr = or(4122),
      Rr = or(4129);
    const gr = new Map([
      [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
    ]);
    var Xr = or(1644),
      nr = or(1425);
    const Sr = new Map;

    function Er(rr) {
      var Wr;
      const [or, xr] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (null === rr || Sr.has(rr) || ! function(rr) {
            return gr.has(rr)
          }(rr)) return;
        let Wr = !0;
        return async function(rr) {
          const Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gr).get(rr);
          return Wr ? Wr().catch((Wr => (console.error(`Failed to load achievement art for ${rr}`, Wr), null))) : null
        }(rr).then((or => {
          null !== or && (Sr.set(rr, or), Wr && xr({
            scope: rr,
            art: or
          }))
        })), () => {
          Wr = !1
        }
      }), [rr]), null === rr ? null : (null === or || void 0 === or ? void 0 : or.scope) === rr ? or.art : null !== (Wr = Sr.get(rr)) && void 0 !== Wr ? Wr : null
    }
    const Br = 128;
    let Nr = 0;

    function Ur(rr) {
      let {
        src: Wr,
        silhouette: or
      } = rr;
      const [xr] = (0, mr.useState)((() => Nr++)), [Vr, Zr] = (0, mr.useState)(!1);
      if (Vr) return null;
      const dr = `AchievementArtOutline${xr}${or?"Silhouette":""}`;
      return (0, nr.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, nr.jsxs)("filter", {
          id: dr,
          colorInterpolationFilters: "sRGB",
          children: [(0, nr.jsx)("feComponentTransfer", {
            in: or ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, nr.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, nr.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), or ? (0, nr.jsxs)(nr.Fragment, {
            children: [(0, nr.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, nr.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, nr.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, nr.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, nr.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dr), (0, nr.jsx)("image", {
          href: Wr,
          width: Br,
          height: Br,
          filter: `url(#${dr})`,
          onError: () => {
            Zr(!0)
          }
        })]
      })
    }
    const zr = (0, mr.memo)((function(rr) {
      let {
        scope: Wr,
        id: or,
        locked: mr,
        hidden: xr = !1,
        lockBadge: Rr = !0,
        className: gr
      } = rr;
      const Sr = Er(xr ? null : Wr),
        Br = Sr && Object.hasOwn(Sr, or) ? Sr[or] : null,
        Nr = xr ? null : function(rr, Wr) {
          var or, mr;
          return null !== (or = null === (mr = Zr.h.getDefinition((0, dr.f)(rr, Wr))) || void 0 === mr ? void 0 : mr.category) && void 0 !== or ? or : null
        }(Wr, or);
      return (0, nr.jsxs)("span", {
        className: Vr()("AchievementIcon", Nr && `AchievementTile-${Nr}`, gr, {
          AchievementIconLocked: mr
        }),
        "aria-hidden": "true",
        children: [(0, nr.jsxs)("span", {
          className: "AchievementIconFace",
          children: [xr && (0, nr.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Br && (0, nr.jsx)(Ur, {
            src: Br,
            silhouette: mr
          }, Br)]
        }), mr && Rr && (0, nr.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, nr.jsx)(Xr.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40026: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Nr,
      D: () => gr,
      H: () => Sr,
      L: () => Er,
      P: () => nr,
      T: () => Fr,
      d: () => Kr,
      e: () => Lr,
      f: () => Rr,
      h: () => zr,
      j: () => Br,
      l: () => Qr,
      m: () => Dr,
      n: () => pr,
      r: () => Zr,
      u: () => Ur,
      x: () => lr
    });
    var mr = or(4129),
      xr = or(4122),
      Vr = or(4692);

    function Zr(rr, Wr) {
      return rr(`achievements:set_${Wr}`)
    }
    const dr = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Rr(rr, Wr, or) {
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Vr = rr(dr[Wr], {
        game: Zr(rr, or),
        minutes: mr.l
      });
      return null === xr ? Vr : rr("achievements:countsInWithMaxPerMinute", {
        where: Vr,
        max: xr
      })
    }

    function gr(rr, Wr, or, Vr) {
      const dr = Vr.filter((rr => {
        var Wr;
        return (null === (Wr = (0, xr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope) === or
      })).length;
      if (or === mr.lb) return 1 === dr ? rr("achievements:toastBackfillAccountOne") : rr("achievements:toastBackfillAccountMany", {
        count: dr.toLocaleString(Wr)
      });
      const Rr = Zr(rr, or);
      return 1 === dr ? rr("achievements:toastBackfillOne", {
        game: Rr
      }) : rr("achievements:toastBackfillMany", {
        count: dr.toLocaleString(Wr),
        game: Rr
      })
    }

    function Xr(rr, Wr, or) {
      const mr = or.amount.toLocaleString(Wr);
      return 1 === or.amount ? rr(`achievements:reward_${or.currency}_one`, {
        count: mr
      }) : rr(`achievements:reward_${or.currency}_many`, {
        count: mr
      })
    }

    function nr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return or <= 0 || null === (0, Vr.e)(mr) ? null : rr("achievements:seasonPassXp", {
        xp: or.toLocaleString(Wr)
      })
    }

    function Sr(rr, Wr, or, mr) {
      const xr = nr(rr, Wr, or),
        Vr = null === xr ? [] : [xr];
      for (const Zr of mr) Vr.push(Xr(rr, Wr, Zr));
      return Vr
    }

    function Er(rr, Wr, or, mr, xr) {
      const Vr = Sr(rr, Wr, or, mr);
      if (0 === Vr.length) return null;
      const dr = 1 === Vr.length ? Vr[0] : rr("achievements:claimAnd", {
        first: Vr.slice(0, -1).join(", "),
        last: Vr.at(-1)
      });
      return null === xr ? dr : rr("achievements:toastClaimIn", {
        what: dr,
        game: Zr(rr, xr)
      })
    }

    function Br(rr, Wr) {
      return rr(`achievements:difficulty_${Wr}`)
    }

    function Nr(rr, Wr) {
      return Wr.hidden ? rr("achievements:secretTitle") : Wr.definition.title
    }

    function Ur(rr, Wr) {
      return rr("achievements:tier", {
        tier: `${Wr.index}/${Wr.count}`
      })
    }

    function zr(rr, Wr) {
      return Wr.hidden ? Wr.definition.hint ? rr("achievements:secretHint", {
        hint: Wr.definition.hint
      }) : "" : Wr.definition.description
    }

    function Dr(rr, Wr) {
      return null !== Wr.unlockedAt || Wr.hidden || null === Wr.progressLimit ? null : rr(`achievements:progressLimit_${Wr.progressLimit}`)
    }

    function pr(rr, Wr, or) {
      const mr = rr(`achievements:rarity_${or.tier}`);
      if (or.percent > 0 && or.percent < .1) return rr("achievements:rarityUnderTenth", {
        tier: mr
      });
      const xr = or.percent < 1 ? 1 : 0;
      return rr("achievements:rarityLine", {
        tier: mr,
        percent: (Math.floor(or.percent * 10 ** xr) / 10 ** xr).toLocaleString(Wr, {
          maximumFractionDigits: xr
        })
      })
    }

    function Kr(rr, Wr) {
      return new Date(1e3 * Wr).toLocaleDateString(rr, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Lr(rr, Wr) {
      return new Date(Wr).toLocaleDateString(rr, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function lr(rr, Wr, or) {
      return rr(`achievements:timeLeft_${or.unit}`, {
        count: or.count.toLocaleString(Wr)
      })
    }

    function Qr(rr, Wr, or) {
      return rr("achievements:endsIn", {
        time: lr(rr, Wr, or)
      })
    }

    function Fr(rr, Wr, or) {
      return rr("achievements:levelProgress", {
        value: or.xpIntoLevel.toLocaleString(Wr),
        target: or.xpForNextLevel.toLocaleString(Wr),
        next: (or.level + 1).toLocaleString(Wr)
      })
    }
  },
  39999: (rr, Wr, or) => {
    const mr = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, or(1329).b)(mr)
  },
  40036: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Lr,
      d: () => Nr,
      h: () => lr
    });
    var mr = or(68),
      xr = or(1952),
      Vr = or.n(xr),
      Zr = or(684),
      dr = or(699),
      Rr = or(2136),
      gr = or(1793),
      Xr = or(1972),
      nr = or(1966),
      Sr = or(1267);
    const Er = new(Vr())({
        ttl: 6e4,
        max: 100
      }),
      Br = new Set;

    function Nr() {
      Er.clear();
      for (const rr of Br) rr()
    }

    function Ur(rr) {
      var Wr, or, mr;
      return `${null!==(Wr=rr.playerUrlId)&&void 0!==Wr?Wr:""}|${null!==(or=rr.playerLowerCaseName)&&void 0!==or?or:""}|${null!==(mr=rr.achScope)&&void 0!==mr?mr:""}|${!0===rr.achAll}`
    }
    const zr = new Set([420, 435]),
      Dr = new WeakSet;
    const pr = 1500;

    function Kr(rr, Wr) {
      const or = Ur(Wr),
        mr = Er.get(or);
      if ((null === mr || void 0 === mr ? void 0 : mr.userContext) === rr) return mr.response;
      const xr = async function(rr, Wr) {
        try {
          return await rr()
        } catch (mr) {
          var or;
          if (!(mr instanceof Zr.e) || 429 !== mr.httpCode) throw mr;
          if (await (0, dr.L)((0, Xr.h)(Math.max(pr, null !== (or = mr.retryAfterMs) && void 0 !== or ? or : 0))), !Wr()) throw Dr.add(mr), mr;
          return rr()
        }
      }((() => gr.e.makeSocialApiRequest("/social/get-player-achievements", rr, Wr)), (() => {
        var rr;
        return (null === (rr = Er.get(or)) || void 0 === rr ? void 0 : rr.response) === xr
      })).then((rr => function(rr) {
        var Wr, or;
        return null === rr.achView ? rr : {
          ...rr,
          achReleasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
          achOwnAll: null !== (or = rr.achOwnAll) && void 0 !== or ? or : null
        }
      }(rr)));
      return Er.set(or, {
        userContext: rr,
        response: xr
      }), xr.catch((rr => {
        var Wr;
        ! function(rr) {
          rr instanceof Zr.e && zr.has(rr.httpCode) || rr instanceof Error && Dr.has(rr) || (0, Rr.reportClientError)("uncaught", rr, `achievements_${(0,nr.c)(rr)}`)
        }(rr), (null === (Wr = Er.get(or)) || void 0 === Wr ? void 0 : Wr.response) === xr && Er.delete(or)
      })), xr
    }

    function Lr(rr) {
      return rr.urlId ? {
        playerUrlId: rr.urlId
      } : {
        playerLowerCaseName: rr.name.toLowerCase()
      }
    }

    function lr(rr) {
      const {
        userContext: Wr,
        isUserContextUpdating: or
      } = (0, Sr.d)(), xr = null === rr || void 0 === rr ? void 0 : rr.playerUrlId, Vr = null === rr || void 0 === rr ? void 0 : rr.playerLowerCaseName, Zr = null === rr || void 0 === rr ? void 0 : rr.achScope, dr = null === rr || void 0 === rr ? void 0 : rr.achAll, Rr = rr && Ur(rr), [gr, Xr] = (0, mr.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [nr, Er] = (0, mr.useState)(0);
      return (0, mr.useEffect)((() => {
        const rr = () => {
          Er((rr => rr + 1))
        };
        return Br.add(rr), () => {
          Br.delete(rr)
        }
      }), []), (0, mr.useEffect)((() => {
        if (null === Rr || or) return;
        let rr = !0;
        return Xr((rr => rr.key === Rr && rr.userContext === Wr && "loaded" === rr.state.status ? rr : {
          key: Rr,
          userContext: Wr,
          state: {
            status: "loading"
          }
        })), Kr(Wr, {
          playerUrlId: xr,
          playerLowerCaseName: Vr,
          achScope: Zr,
          achAll: dr
        }).then((or => {
          rr && Xr({
            key: Rr,
            userContext: Wr,
            state: {
              status: "loaded",
              response: or
            }
          })
        })).catch((or => {
          console.error("Failed to load player achievements", or), rr && Xr({
            key: Rr,
            userContext: Wr,
            state: {
              status: "failed"
            }
          })
        })), () => {
          rr = !1
        }
      }), [Rr, or, Wr, nr]), gr.key === Rr ? gr.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);