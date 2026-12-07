export const id = 282;
export const ids = [282];
export const modules = {
  39691: (xx, px, gx) => {
    gx.d(px, {
      e: () => cx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(39707),
      Fx = gx(39709),
      fx = gx(39699);
    const zx = new Map([
      [fx.hb, () => gx.e(349).then((() => gx(54534))).then((xx => xx.default))]
    ]);
    var kx = gx(1693),
      sx = gx(1526);
    const ax = new Map;

    function wx(xx) {
      var px;
      const [gx, Px] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (null === xx || ax.has(xx) || ! function(xx) {
            return zx.has(xx)
          }(xx)) return;
        let px = !0;
        return async function(xx) {
          const px = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zx).get(xx);
          return px ? px().catch((px => (console.error(`Failed to load achievement art for ${xx}`, px), null))) : null
        }(xx).then((gx => {
          null !== gx && (ax.set(xx, gx), px && Px({
            scope: xx,
            art: gx
          }))
        })), () => {
          px = !1
        }
      }), [xx]), null === xx ? null : (null === gx || void 0 === gx ? void 0 : gx.scope) === xx ? gx.art : null !== (px = ax.get(xx)) && void 0 !== px ? px : null
    }
    const Nx = 128;
    let lx = 0;

    function Ix(xx) {
      let {
        src: px,
        silhouette: gx
      } = xx;
      const [Px] = (0, Zx.useState)((() => lx++)), [Ux, bx] = (0, Zx.useState)(!1);
      if (Ux) return null;
      const Fx = `AchievementArtOutline${Px}${gx?"Silhouette":""}`;
      return (0, sx.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, sx.jsxs)("filter", {
          id: Fx,
          colorInterpolationFilters: "sRGB",
          children: [(0, sx.jsx)("feComponentTransfer", {
            in: gx ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, sx.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, sx.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), gx ? (0, sx.jsxs)(sx.Fragment, {
            children: [(0, sx.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, sx.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, sx.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, sx.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, sx.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Fx), (0, sx.jsx)("image", {
          href: px,
          width: Nx,
          height: Nx,
          filter: `url(#${Fx})`,
          onError: () => {
            bx(!0)
          }
        })]
      })
    }
    const cx = (0, Zx.memo)((function(xx) {
      let {
        scope: px,
        id: gx,
        locked: Zx,
        hidden: Px = !1,
        lockBadge: fx = !0,
        className: zx
      } = xx;
      const ax = wx(Px ? null : px),
        Nx = ax && Object.hasOwn(ax, gx) ? ax[gx] : null,
        lx = Px ? null : function(xx, px) {
          var gx, Zx;
          return null !== (gx = null === (Zx = bx.f.getDefinition((0, Fx.f)(xx, px))) || void 0 === Zx ? void 0 : Zx.category) && void 0 !== gx ? gx : null
        }(px, gx);
      return (0, sx.jsxs)("span", {
        className: Ux()("AchievementIcon", lx && `AchievementTile-${lx}`, zx, {
          AchievementIconLocked: Zx
        }),
        "aria-hidden": "true",
        children: [(0, sx.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Px && (0, sx.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Nx && (0, sx.jsx)(Ix, {
            src: Nx,
            silhouette: Zx
          }, Nx)]
        }), Zx && fx && (0, sx.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, sx.jsx)(kx.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39722: (xx, px, gx) => {
    gx.d(px, {
      B: () => lx,
      D: () => zx,
      G: () => ax,
      K: () => wx,
      M: () => sx,
      O: () => ox,
      c: () => Yx,
      e: () => qx,
      g: () => fx,
      i: () => cx,
      j: () => Nx,
      k: () => nx,
      m: () => vx,
      q: () => dx,
      r: () => bx,
      u: () => Ix,
      y: () => hx
    });
    var Zx = gx(1897),
      Px = gx(39699),
      Ux = gx(39709);

    function bx(xx, px) {
      return xx(`achievements:set_${px}`)
    }
    const Fx = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ux = xx(Fx[px], {
        game: bx(xx, gx),
        minutes: Px.n
      });
      return null === Zx ? Ux : xx("achievements:countsInWithMaxPerMinute", {
        where: Ux,
        max: Zx
      })
    }

    function zx(xx, px, gx, Zx) {
      const Fx = Zx.filter((xx => {
        var px;
        return (null === (px = (0, Ux.j)(xx)) || void 0 === px ? void 0 : px.scope) === gx
      })).length;
      if (gx === Px.hb) return 1 === Fx ? xx("achievements:toastBackfillAccountOne") : xx("achievements:toastBackfillAccountMany", {
        count: Fx.toLocaleString(px)
      });
      const fx = bx(xx, gx);
      return 1 === Fx ? xx("achievements:toastBackfillOne", {
        game: fx
      }) : xx("achievements:toastBackfillMany", {
        count: Fx.toLocaleString(px),
        game: fx
      })
    }

    function kx(xx, px, gx) {
      const Zx = gx.amount.toLocaleString(px);
      return 1 === gx.amount ? xx(`achievements:reward_${gx.currency}_one`, {
        count: Zx
      }) : xx(`achievements:reward_${gx.currency}_many`, {
        count: Zx
      })
    }

    function sx(xx, px, gx) {
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return gx <= 0 || null === (0, Zx.c)(Px) ? null : xx("achievements:seasonPassXp", {
        xp: gx.toLocaleString(px)
      })
    }

    function ax(xx, px, gx, Zx) {
      const Px = sx(xx, px, gx),
        Ux = null === Px ? [] : [Px];
      for (const bx of Zx) Ux.push(kx(xx, px, bx));
      return Ux
    }

    function wx(xx, px, gx, Zx, Px) {
      const Ux = ax(xx, px, gx, Zx);
      if (0 === Ux.length) return null;
      const Fx = 1 === Ux.length ? Ux[0] : xx("achievements:claimAnd", {
        first: Ux.slice(0, -1).join(", "),
        last: Ux.at(-1)
      });
      return null === Px ? Fx : xx("achievements:toastClaimIn", {
        what: Fx,
        game: bx(xx, Px)
      })
    }

    function Nx(xx, px) {
      return xx(`achievements:difficulty_${px}`)
    }

    function lx(xx, px) {
      return px.hidden ? xx("achievements:secretTitle") : px.definition.title
    }

    function Ix(xx, px) {
      return xx("achievements:tier", {
        tier: `${px.index}/${px.count}`
      })
    }

    function cx(xx, px) {
      return px.hidden ? px.definition.hint ? xx("achievements:secretHint", {
        hint: px.definition.hint
      }) : "" : px.definition.description
    }

    function vx(xx, px) {
      return null !== px.unlockedAt || px.hidden || null === px.progressLimit ? null : xx(`achievements:progressLimit_${px.progressLimit}`)
    }

    function dx(xx, px, gx) {
      const Zx = xx(`achievements:rarity_${gx.tier}`);
      if (gx.percent > 0 && gx.percent < .1) return xx("achievements:rarityUnderTenth", {
        tier: Zx
      });
      const Px = gx.percent < 1 ? 1 : 0;
      return xx("achievements:rarityLine", {
        tier: Zx,
        percent: (Math.floor(gx.percent * 10 ** Px) / 10 ** Px).toLocaleString(px, {
          maximumFractionDigits: Px
        })
      })
    }

    function Yx(xx, px) {
      return new Date(1e3 * px).toLocaleDateString(xx, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function qx(xx, px) {
      return new Date(px).toLocaleDateString(xx, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function hx(xx, px, gx) {
      return xx(`achievements:timeLeft_${gx.unit}`, {
        count: gx.count.toLocaleString(px)
      })
    }

    function nx(xx, px, gx) {
      return xx("achievements:endsIn", {
        time: hx(xx, px, gx)
      })
    }

    function ox(xx, px, gx) {
      return xx("achievements:levelProgress", {
        value: gx.xpIntoLevel.toLocaleString(px),
        target: gx.xpForNextLevel.toLocaleString(px),
        next: (gx.level + 1).toLocaleString(px)
      })
    }
  },
  39682: (xx, px, gx) => {
    const Zx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, gx(1429).e)(Zx)
  },
  39735: (xx, px, gx) => {
    gx.d(px, {
      e: () => qx,
      g: () => lx,
      h: () => hx
    });
    var Zx = gx(74),
      Px = gx(2017),
      Ux = gx.n(Px),
      bx = gx(739),
      Fx = gx(757),
      fx = gx(2215),
      zx = gx(1834),
      kx = gx(2032),
      sx = gx(2028),
      ax = gx(1369);
    const wx = new(Ux())({
        ttl: 6e4,
        max: 100
      }),
      Nx = new Set;

    function lx() {
      wx.clear();
      for (const xx of Nx) xx()
    }

    function Ix(xx) {
      var px, gx, Zx;
      return `${null!==(px=xx.playerUrlId)&&void 0!==px?px:""}|${null!==(gx=xx.playerLowerCaseName)&&void 0!==gx?gx:""}|${null!==(Zx=xx.achScope)&&void 0!==Zx?Zx:""}|${!0===xx.achAll}`
    }
    const cx = new Set([420, 435]),
      vx = new WeakSet;
    const dx = 1500;

    function Yx(xx, px) {
      const gx = Ix(px),
        Zx = wx.get(gx);
      if ((null === Zx || void 0 === Zx ? void 0 : Zx.userContext) === xx) return Zx.response;
      const Px = async function(xx, px) {
        try {
          return await xx()
        } catch (Zx) {
          var gx;
          if (!(Zx instanceof bx.b) || 429 !== Zx.httpCode) throw Zx;
          if (await (0, Fx.Z)((0, kx.g)(Math.max(dx, null !== (gx = Zx.retryAfterMs) && void 0 !== gx ? gx : 0))), !px()) throw vx.add(Zx), Zx;
          return xx()
        }
      }((() => zx.e.makeSocialApiRequest("/social/get-player-achievements", xx, px)), (() => {
        var xx;
        return (null === (xx = wx.get(gx)) || void 0 === xx ? void 0 : xx.response) === Px
      })).then((xx => function(xx) {
        var px, gx;
        return null === xx.achView ? xx : {
          ...xx,
          achReleasedScopes: null !== (px = xx.achReleasedScopes) && void 0 !== px ? px : [],
          achOwnAll: null !== (gx = xx.achOwnAll) && void 0 !== gx ? gx : null
        }
      }(xx)));
      return wx.set(gx, {
        userContext: xx,
        response: Px
      }), Px.catch((xx => {
        var px;
        ! function(xx) {
          xx instanceof bx.b && cx.has(xx.httpCode) || xx instanceof Error && vx.has(xx) || (0, fx.reportClientError)("uncaught", xx, `achievements_${(0,sx.f)(xx)}`)
        }(xx), (null === (px = wx.get(gx)) || void 0 === px ? void 0 : px.response) === Px && wx.delete(gx)
      })), Px
    }

    function qx(xx) {
      return xx.urlId ? {
        playerUrlId: xx.urlId
      } : {
        playerLowerCaseName: xx.name.toLowerCase()
      }
    }

    function hx(xx) {
      const {
        userContext: px,
        isUserContextUpdating: gx
      } = (0, ax.c)(), Px = null === xx || void 0 === xx ? void 0 : xx.playerUrlId, Ux = null === xx || void 0 === xx ? void 0 : xx.playerLowerCaseName, bx = null === xx || void 0 === xx ? void 0 : xx.achScope, Fx = null === xx || void 0 === xx ? void 0 : xx.achAll, fx = xx && Ix(xx), [zx, kx] = (0, Zx.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [sx, wx] = (0, Zx.useState)(0);
      return (0, Zx.useEffect)((() => {
        const xx = () => {
          wx((xx => xx + 1))
        };
        return Nx.add(xx), () => {
          Nx.delete(xx)
        }
      }), []), (0, Zx.useEffect)((() => {
        if (null === fx || gx) return;
        let xx = !0;
        return kx((xx => xx.key === fx && xx.userContext === px && "loaded" === xx.state.status ? xx : {
          key: fx,
          userContext: px,
          state: {
            status: "loading"
          }
        })), Yx(px, {
          playerUrlId: Px,
          playerLowerCaseName: Ux,
          achScope: bx,
          achAll: Fx
        }).then((gx => {
          xx && kx({
            key: fx,
            userContext: px,
            state: {
              status: "loaded",
              response: gx
            }
          })
        })).catch((gx => {
          console.error("Failed to load player achievements", gx), xx && kx({
            key: fx,
            userContext: px,
            state: {
              status: "failed"
            }
          })
        })), () => {
          xx = !1
        }
      }), [fx, gx, px, sx]), zx.key === fx ? zx.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);