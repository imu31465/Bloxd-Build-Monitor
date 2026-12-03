export const id = 276;
export const ids = [276];
export const modules = {
  39358: (II, RI, sI) => {
    sI.d(RI, {
      c: () => rI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(39363),
      gI = sI(39369),
      MI = sI(39371),
      OI = sI(39360);
    const lI = new Map;

    function AI(II) {
      const RI = `${II.palette.join(",")}|${II.pixels}`;
      let sI = lI.get(RI);
      if (void 0 === sI) {
        const WI = document.createElement("canvas");
        WI.width = OI.e, WI.height = OI.e;
        const QI = WI.getContext("2d");
        (0, eI.e)(II).forEach(((II, RI) => {
          null !== II && (QI.fillStyle = II, QI.fillRect(RI % OI.e, Math.floor(RI / OI.e), 1, 1))
        })), sI = WI.toDataURL(), lI.set(RI, sI)
      }
      return sI
    }
    var cI = sI(39367);
    const zI = new Map(cI.c.map((II => {
        let {
          set: RI,
          loadIcons: sI
        } = II;
        return [RI.scope, sI]
      }))),
      JI = new Map;

    function qI(II) {
      return zI.has(II)
    }

    function XI(II) {
      const RI = zI.get(II);
      if (!RI) return Promise.resolve(null);
      let sI = JI.get(II);
      return sI || (sI = RI().catch((RI => (console.error(`Failed to load achievement icons for ${II}`, RI), JI.delete(II), null))), JI.set(II, sI)), sI
    }
    const wI = new Map([
      [OI.ab, () => sI.e(342).then((() => sI(54020))).then((II => II.default))]
    ]);

    function EI(II) {
      return "svg" in II
    }
    var kI = sI(1747),
      bI = sI(1575);
    const xI = (0, eI.i)({
        palette: {
          a: "#b9bdc8",
          b: "#8a8f9e",
          c: "#5d6272"
        },
        grid: ["..aa..", ".aabb.", "aabbbc", ".abbc.", "..bc..", "..cc.."]
      }),
      SI = new Map;

    function HI(II) {
      var RI;
      const [sI, QI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (null === II || SI.has(II) || ! function(II) {
            return qI(II) || wI.has(II)
          }(II)) return;
        let RI = !0;
        return async function(II) {
          const RI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI).get(II),
            [sI, WI] = await Promise.all([XI(II), RI ? RI().catch((RI => (console.error(`Failed to load achievement art for ${II}`, RI), null))) : null]);
          if (RI && !WI || qI(II) && !sI) return null;
          if (!WI) return sI;
          const QI = {
            ...sI
          };
          for (const TI of Object.keys(WI)) QI[TI] = {
            svg: WI[TI]
          };
          return QI
        }(II).then((sI => {
          null !== sI && (SI.set(II, sI), RI && QI({
            scope: II,
            art: sI
          }))
        })), () => {
          RI = !1
        }
      }), [II]), null === II ? null : (null === sI || void 0 === sI ? void 0 : sI.scope) === II ? sI.art : null !== (RI = SI.get(II)) && void 0 !== RI ? RI : null
    }
    const pI = 128;
    let vI = 0;

    function KI(II) {
      let {
        src: RI,
        silhouette: sI
      } = II;
      const [QI] = (0, WI.useState)((() => vI++)), TI = `AchievementArtOutline${QI}${sI?"Silhouette":""}`;
      return (0, bI.jsxs)("svg", {
        className: "AchievementIconArt AchievementIconVector",
        viewBox: "-8 -8 144 144",
        children: [(0, bI.jsxs)("filter", {
          id: TI,
          colorInterpolationFilters: "sRGB",
          children: [(0, bI.jsx)("feComponentTransfer", {
            in: sI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, bI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, bI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), sI ? (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, bI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, bI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, bI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, bI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, TI), (0, bI.jsx)("image", {
          href: RI,
          width: pI,
          height: pI,
          filter: `url(#${TI})`
        })]
      })
    }
    const rI = (0, WI.memo)((function(II) {
      var RI;
      let {
        scope: sI,
        id: WI,
        locked: QI,
        hidden: eI = !1,
        lockBadge: OI = !0,
        className: lI
      } = II;
      const cI = HI(eI ? null : sI),
        zI = null !== (RI = cI && Object.hasOwn(cI, WI) ? cI[WI] : null) && void 0 !== RI ? RI : xI,
        JI = eI ? null : function(II, RI) {
          var sI, WI;
          return null !== (sI = null === (WI = gI.i.getDefinition((0, MI.g)(II, RI))) || void 0 === WI ? void 0 : WI.category) && void 0 !== sI ? sI : null
        }(sI, WI);
      return (0, bI.jsxs)("span", {
        className: TI()("AchievementIcon", JI && `AchievementTile-${JI}`, lI, {
          AchievementIconLocked: QI
        }),
        "aria-hidden": "true",
        children: [(0, bI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [eI && (0, bI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), !eI && (EI(zI) ? (0, bI.jsx)(KI, {
            src: zI.svg,
            silhouette: QI
          }) : (0, bI.jsx)("img", {
            className: "AchievementIconArt AchievementIconPixels",
            src: AI(zI),
            alt: "",
            draggable: !1
          }))]
        }), QI && OI && (0, bI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, bI.jsx)(kI.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39373: (II, RI, sI) => {
    sI.d(RI, {
      B: () => zI,
      E: () => gI,
      H: () => lI,
      J: () => AI,
      K: () => OI,
      M: () => kI,
      b: () => EI,
      e: () => qI,
      h: () => cI,
      l: () => XI,
      p: () => wI,
      t: () => eI,
      x: () => JI
    });
    var WI = sI(1989),
      QI = sI(39371),
      TI = sI(39360);

    function eI(II, RI) {
      return II(`achievements:set_${RI}`)
    }

    function gI(II, RI, sI, WI) {
      const gI = WI.filter((II => {
        var RI;
        return (null === (RI = (0, QI.m)(II)) || void 0 === RI ? void 0 : RI.scope) === sI
      })).length;
      if (sI === TI.ab) return 1 === gI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
        count: gI.toLocaleString(RI)
      });
      const MI = eI(II, sI);
      return 1 === gI ? II("achievements:toastBackfillOne", {
        game: MI
      }) : II("achievements:toastBackfillMany", {
        count: gI.toLocaleString(RI),
        game: MI
      })
    }

    function MI(II, RI, sI) {
      const WI = sI.amount.toLocaleString(RI);
      return 1 === sI.amount ? II(`achievements:reward_${sI.currency}_one`, {
        count: WI
      }) : II(`achievements:reward_${sI.currency}_many`, {
        count: WI
      })
    }

    function OI(II, RI, sI) {
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return sI <= 0 || null === (0, WI.f)(QI) ? null : II("achievements:seasonPassXp", {
        xp: sI.toLocaleString(RI)
      })
    }

    function lI(II, RI, sI, WI) {
      const QI = OI(II, RI, sI),
        TI = null === QI ? [] : [QI];
      for (const eI of WI) TI.push(MI(II, RI, eI));
      return TI
    }

    function AI(II, RI, sI, WI, QI) {
      const TI = lI(II, RI, sI, WI);
      if (0 === TI.length) return null;
      const gI = 1 === TI.length ? TI[0] : II("achievements:claimAnd", {
        first: TI.slice(0, -1).join(", "),
        last: TI.at(-1)
      });
      return null === QI ? gI : II("achievements:toastClaimIn", {
        what: gI,
        game: eI(II, QI)
      })
    }

    function cI(II, RI) {
      return II(`achievements:difficulty_${RI}`)
    }

    function zI(II, RI) {
      return RI.hidden ? II("achievements:secretTitle") : RI.definition.title
    }

    function JI(II, RI) {
      return II("achievements:tier", {
        tier: `${RI.index}/${RI.count}`
      })
    }

    function qI(II, RI) {
      return RI.hidden ? RI.definition.hint ? II("achievements:secretHint", {
        hint: RI.definition.hint
      }) : "" : RI.definition.description
    }

    function XI(II, RI) {
      return null !== RI.unlockedAt || RI.hidden || null === RI.progressLimit ? null : II(`achievements:progressLimit_${RI.progressLimit}`)
    }

    function wI(II, RI, sI) {
      const WI = II(`achievements:rarity_${sI.tier}`);
      if (sI.percent > 0 && sI.percent < .1) return II("achievements:rarityUnderTenth", {
        tier: WI
      });
      const QI = sI.percent < 1 ? 1 : 0;
      return II("achievements:rarityLine", {
        tier: WI,
        percent: (Math.floor(sI.percent * 10 ** QI) / 10 ** QI).toLocaleString(RI, {
          maximumFractionDigits: QI
        })
      })
    }

    function EI(II, RI) {
      return new Date(1e3 * RI).toLocaleDateString(II, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function kI(II, RI, sI) {
      return II("achievements:levelProgress", {
        value: sI.xpIntoLevel.toLocaleString(RI),
        target: sI.xpForNextLevel.toLocaleString(RI),
        next: (sI.level + 1).toLocaleString(RI)
      })
    }
  },
  39347: (II, RI, sI) => {
    const WI = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, sI(1468).e)(WI)
  },
  39363: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      i: () => MI
    });
    var WI = sI(39360);
    const QI = ".",
      TI = "#000000",
      eI = WI.e - 2;

    function gI(II, RI, sI) {
      const QI = (RI, sI) => RI >= 0 && RI < WI.e && sI >= 0 && sI < WI.e && II(RI * WI.e + sI);
      return QI(RI - 1, sI) || QI(RI + 1, sI) || QI(RI, sI - 1) || QI(RI, sI + 1)
    }

    function MI(II) {
      if (II.grid.length !== eI || II.grid.some((II => II.length !== eI))) throw new Error(`Item-style achievement icons are ${eI}\xd7${eI}`);
      const RI = [TI],
        sI = new Map;
      for (const WI in II.palette) {
        const QI = II.palette[WI].toLowerCase();
        if (QI === TI) throw new Error("Item art has no pure black fill; the outline is the only black");
        sI.set(WI, RI.length), RI.push(QI)
      }
      const MI = new Array(WI.e * WI.e).fill(-1);
      for (let TI = 0; TI < eI; TI++)
        for (let RI = 0; RI < eI; RI++) {
          const eI = II.grid[TI][RI];
          if (eI === QI) continue;
          const gI = sI.get(eI);
          if (void 0 === gI) throw new Error(`Palette has no colour for "${eI}"`);
          MI[(TI + 1) * WI.e + RI + 1] = gI
        }
      const OI = II => MI[II] > 0;
      let lI = "";
      for (let TI = 0; TI < WI.e; TI++)
        for (let II = 0; II < WI.e; II++) {
          const RI = MI[TI * WI.e + II];
          RI > 0 ? lI += RI.toString(36) : gI(OI, TI, II) ? lI += "0" : lI += QI
        }
      return {
        palette: RI,
        pixels: lI
      }
    }

    function OI(II) {
      const RI = [];
      for (const sI of II.pixels) RI.push(sI === QI ? null : II.palette[parseInt(sI, 36)]);
      return RI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);