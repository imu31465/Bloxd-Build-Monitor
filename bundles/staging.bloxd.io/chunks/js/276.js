export const id = 276;
export const ids = [276];
export const modules = {
  44353: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      g: () => iF
    });
    var KF = IF(39241),
      sF = IF(1393),
      AF = IF(39262),
      uF = IF(1490);

    function iF(FF) {
      return `AchievementDifficulty-${FF}`
    }

    function bF(FF) {
      let {
        difficulty: cF,
        labelShown: IF = !0
      } = FF;
      const {
        t: bF
      } = (0, sF.F)(), oF = KF.e.indexOf(cF) + 1;
      return (0, uF.jsxs)("span", {
        className: `AchievementDifficultyPips ${iF(cF)}`,
        children: [(0, uF.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: KF.e.map(((FF, cF) => (0, uF.jsx)("span", {
            className: cF < oF ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, FF)))
        }), (0, uF.jsx)("span", {
          className: IF ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, AF.j)(bF, cF)
        })]
      })
    }
  },
  39237: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => JF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(39247),
      iF = IF(39251),
      bF = IF(39241);
    const oF = new Map([
      [bF.ab, () => IF.e(341).then((() => IF(53856))).then((FF => FF.default))]
    ]);
    var rF = IF(1625),
      GF = IF(1490);
    const kF = new Map;

    function QF(FF) {
      var cF;
      const [IF, sF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (null === FF || kF.has(FF) || ! function(FF) {
            return oF.has(FF)
          }(FF)) return;
        let cF = !0;
        return async function(FF) {
          const cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF).get(FF);
          return cF ? cF().catch((cF => (console.error(`Failed to load achievement art for ${FF}`, cF), null))) : null
        }(FF).then((IF => {
          null !== IF && (kF.set(FF, IF), cF && sF({
            scope: FF,
            art: IF
          }))
        })), () => {
          cF = !1
        }
      }), [FF]), null === FF ? null : (null === IF || void 0 === IF ? void 0 : IF.scope) === FF ? IF.art : null !== (cF = kF.get(FF)) && void 0 !== cF ? cF : null
    }
    const YF = 128;
    let zF = 0;

    function BF(FF) {
      let {
        src: cF,
        silhouette: IF
      } = FF;
      const [sF] = (0, KF.useState)((() => zF++)), [AF, uF] = (0, KF.useState)(!1);
      if (AF) return null;
      const iF = `AchievementArtOutline${sF}${IF?"Silhouette":""}`;
      return (0, GF.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, GF.jsxs)("filter", {
          id: iF,
          colorInterpolationFilters: "sRGB",
          children: [(0, GF.jsx)("feComponentTransfer", {
            in: IF ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, GF.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, GF.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), IF ? (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, GF.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, GF.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, GF.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, GF.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, iF), (0, GF.jsx)("image", {
          href: cF,
          width: YF,
          height: YF,
          filter: `url(#${iF})`,
          onError: () => {
            uF(!0)
          }
        })]
      })
    }
    const JF = (0, KF.memo)((function(FF) {
      let {
        scope: cF,
        id: IF,
        locked: KF,
        hidden: sF = !1,
        lockBadge: bF = !0,
        className: oF
      } = FF;
      const kF = QF(sF ? null : cF),
        YF = kF && Object.hasOwn(kF, IF) ? kF[IF] : null,
        zF = sF ? null : function(FF, cF) {
          var IF, KF;
          return null !== (IF = null === (KF = uF.e.getDefinition((0, iF.d)(FF, cF))) || void 0 === KF ? void 0 : KF.category) && void 0 !== IF ? IF : null
        }(cF, IF);
      return (0, GF.jsxs)("span", {
        className: AF()("AchievementIcon", zF && `AchievementTile-${zF}`, oF, {
          AchievementIconLocked: KF
        }),
        "aria-hidden": "true",
        children: [(0, GF.jsxs)("span", {
          className: "AchievementIconFace",
          children: [sF && (0, GF.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== YF && (0, GF.jsx)(BF, {
            src: YF,
            silhouette: KF
          }, YF)]
        }), KF && bF && (0, GF.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, GF.jsx)(rF.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  44372: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1490);

    function iF(FF) {
      let {
        value: cF,
        target: IF,
        compact: KF = !1
      } = FF;
      const {
        t: iF,
        selectedLanguage: bF
      } = (0, AF.F)(), oF = iF("achievements:progress", {
        value: cF.toLocaleString(bF.code),
        target: IF.toLocaleString(bF.code)
      });
      return (0, uF.jsxs)("div", {
        className: sF()("AchievementProgress", {
          Compact: KF
        }),
        children: [(0, uF.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": IF,
          "aria-valuenow": cF,
          "aria-valuetext": oF,
          children: (0, uF.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*cF/IF)}%`
            }
          })
        }), (0, uF.jsx)("span", {
          className: "AchievementProgressLabel",
          children: oF
        })]
      })
    }
  },
  44323: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => oF,
      h: () => QF
    });
    var KF = IF(83),
      sF = IF(44299);

    function AF(FF) {
      let {
        achRarities: cF
      } = FF;
      return new Map(Object.entries(cF).map((FF => {
        let [cF, {
          achPercent: IF,
          achTier: KF
        }] = FF;
        return [cF, {
          percent: IF,
          tier: KF
        }]
      })))
    }
    var uF = IF(1756),
      iF = IF(1322),
      bF = IF(26);

    function oF() {
      const [FF, cF] = (0, KF.useState)((() => sF.achievementClientState.getSnapshot()));
      return (0, KF.useEffect)((() => (cF(sF.achievementClientState.getSnapshot()), sF.achievementClientState.subscribe((() => {
        cF(sF.achievementClientState.getSnapshot())
      })))), []), FF
    }
    const rF = new class {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = FF, this.now = cF, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      load() {
        const FF = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && FF - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = FF, this.fetchRarities().then((FF => {
          this.mocked || this.set(AF(FF))
        }), (FF => {
          console.error("Failed to load achievement rarities", FF)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(FF) {
        this.mocked = !0, this.set(AF(FF))
      }
      set(FF) {
        this.rarities = FF;
        for (const cF of this.listeners) cF()
      }
    }((async () => uF.d.makeSocialApiRequest("/social/get-achievement-rarity", await iF.userContextManager.getCurrentUserContext())));

    function GF() {
      const [FF, cF] = (0, KF.useState)((() => rF.get()));
      return (0, KF.useEffect)((() => (rF.load(), cF(rF.get()), rF.subscribe((() => {
        cF(rF.get())
      })))), []), FF
    }
    const kF = (0, KF.createContext)(null);

    function QF() {
      const FF = (0, KF.useContext)(kF),
        {
          gameState: cF
        } = (0, bF.n)(["gameState"]),
        {
          hasRecord: IF
        } = oF();
      return null !== FF && void 0 !== FF ? FF : "inGame" === cF && IF
    }
  },
  39262: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => QF,
      D: () => iF,
      F: () => rF,
      G: () => GF,
      H: () => oF,
      J: () => pF,
      c: () => SF,
      d: () => VF,
      g: () => zF,
      j: () => kF,
      l: () => RF,
      o: () => BF,
      s: () => JF,
      t: () => uF,
      x: () => YF,
      z: () => tF
    });
    var KF = IF(1835),
      sF = IF(39251),
      AF = IF(39241);

    function uF(FF, cF) {
      return FF(`achievements:set_${cF}`)
    }

    function iF(FF, cF, IF, KF) {
      const iF = KF.filter((FF => {
        var cF;
        return (null === (cF = (0, sF.l)(FF)) || void 0 === cF ? void 0 : cF.scope) === IF
      })).length;
      if (IF === AF.ab) return 1 === iF ? FF("achievements:toastBackfillAccountOne") : FF("achievements:toastBackfillAccountMany", {
        count: iF.toLocaleString(cF)
      });
      const bF = uF(FF, IF);
      return 1 === iF ? FF("achievements:toastBackfillOne", {
        game: bF
      }) : FF("achievements:toastBackfillMany", {
        count: iF.toLocaleString(cF),
        game: bF
      })
    }

    function bF(FF, cF, IF) {
      const KF = IF.amount.toLocaleString(cF);
      return 1 === IF.amount ? FF(`achievements:reward_${IF.currency}_one`, {
        count: KF
      }) : FF(`achievements:reward_${IF.currency}_many`, {
        count: KF
      })
    }

    function oF(FF, cF, IF) {
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return IF <= 0 || null === (0, KF.f)(sF) ? null : FF("achievements:seasonPassXp", {
        xp: IF.toLocaleString(cF)
      })
    }

    function rF(FF, cF, IF, KF) {
      const sF = oF(FF, cF, IF),
        AF = null === sF ? [] : [sF];
      for (const uF of KF) AF.push(bF(FF, cF, uF));
      return AF
    }

    function GF(FF, cF, IF, KF, sF) {
      const AF = rF(FF, cF, IF, KF);
      if (0 === AF.length) return null;
      const iF = 1 === AF.length ? AF[0] : FF("achievements:claimAnd", {
        first: AF.slice(0, -1).join(", "),
        last: AF.at(-1)
      });
      return null === sF ? iF : FF("achievements:toastClaimIn", {
        what: iF,
        game: uF(FF, sF)
      })
    }

    function kF(FF, cF) {
      return FF(`achievements:difficulty_${cF}`)
    }

    function QF(FF, cF) {
      return cF.hidden ? FF("achievements:secretTitle") : cF.definition.title
    }

    function YF(FF, cF) {
      return FF("achievements:tier", {
        tier: `${cF.index}/${cF.count}`
      })
    }

    function zF(FF, cF) {
      return cF.hidden ? cF.definition.hint ? FF("achievements:secretHint", {
        hint: cF.definition.hint
      }) : "" : cF.definition.description
    }

    function BF(FF, cF) {
      return null !== cF.unlockedAt || cF.hidden || null === cF.progressLimit ? null : FF(`achievements:progressLimit_${cF.progressLimit}`)
    }

    function JF(FF, cF, IF) {
      const KF = FF(`achievements:rarity_${IF.tier}`);
      if (IF.percent > 0 && IF.percent < .1) return FF("achievements:rarityUnderTenth", {
        tier: KF
      });
      const sF = IF.percent < 1 ? 1 : 0;
      return FF("achievements:rarityLine", {
        tier: KF,
        percent: (Math.floor(IF.percent * 10 ** sF) / 10 ** sF).toLocaleString(cF, {
          maximumFractionDigits: sF
        })
      })
    }

    function SF(FF, cF) {
      return new Date(1e3 * cF).toLocaleDateString(FF, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function VF(FF, cF) {
      return new Date(cF).toLocaleDateString(FF, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function tF(FF, cF, IF) {
      return FF(`achievements:timeLeft_${IF.unit}`, {
        count: IF.count.toLocaleString(cF)
      })
    }

    function RF(FF, cF, IF) {
      return FF("achievements:endsIn", {
        time: tF(FF, cF, IF)
      })
    }

    function pF(FF, cF, IF) {
      return FF("achievements:levelProgress", {
        value: IF.xpIntoLevel.toLocaleString(cF),
        target: IF.xpForNextLevel.toLocaleString(cF),
        next: (IF.level + 1).toLocaleString(cF)
      })
    }
  },
  39227: (FF, cF, IF) => {
    const KF = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, IF(1393).d)(KF)
  },
  44392: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);