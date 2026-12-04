export const id = 277;
export const ids = [277];
export const modules = {
  39253: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF,
      c: () => kF,
      e: () => GF
    });
    var KF = IF(39241);

    function sF(FF) {
      return Number.isInteger(FF) && FF > 0 && FF <= KF.q
    }

    function AF(FF, cF, IF, AF) {
      const bF = (0, KF.mb)(cF);
      return void 0 === cF.reward || AF && sF(cF.reward) || bF.push(`reward must be an integer 1-${KF.q}, in a set with a reward`), (0, KF.gb)(FF) || bF.push(`id must match ${KF.h} and not be a prototype key`), cF.progress && (Object.hasOwn(IF, cF.progress.counter) || bF.push(`progress counter "${cF.progress.counter}" is not declared`), (0, KF.ib)(cF.progress.target, KF.G) || bF.push(`progress target must be an integer ${KF.G}-${KF.o}`)), void 0 === cF.xp || Number.isInteger(cF.xp) && cF.xp > 0 && cF.xp <= KF.v || bF.push(`xp must be an integer 1-${KF.v}`), void 0 === cF.category || KF.d.includes(cF.category) || bF.push(`category must be one of ${KF.d.join(", ")}`), void 0 !== cF.addedAt && Number.isNaN(Date.parse(cF.addedAt)) && bF.push("addedAt must be an ISO date"), iF(cF.retiresAt) || bF.push(uF), bF.map((cF => `${FF}: ${cF}`))
    }
    const uF = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function iF(FF) {
      return void 0 === FF || /(Z|[+-]\d\d:\d\d)$/.test(FF) && !Number.isNaN(Date.parse(FF))
    }

    function bF(FF, cF) {
      return void 0 === cF || void 0 !== FF.retiresAt && Date.parse(FF.retiresAt) <= Date.parse(cF) ? FF : {
        ...FF,
        retiresAt: cF
      }
    }
    const oF = function(FF) {
        var cF, IF, oF, rF, GF;
        const kF = null !== (cF = FF.counters) && void 0 !== cF ? cF : {},
          QF = function(FF) {
            const cF = [],
              IF = FF.scope === KF.ab;
            (0, KF.gb)(FF.scope) || cF.push(`scope must match ${KF.h} and not be a prototype key`), IF !== (FF.games === KF.y) ? cF.push(`games is "${KF.y}" exactly for the ${KF.ab} set`) : 0 === FF.games.length && cF.push("games must list at least one analytics id"), Number.isNaN(Date.parse(FF.launchedAt)) && cF.push("launchedAt must be an ISO date"), iF(FF.retiresAt) || cF.push(uF), void 0 === FF.killsPerVictim || Number.isInteger(FF.killsPerVictim) && FF.killsPerVictim > 0 || cF.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: sF = null
            } = FF;
            null === sF || Number.isInteger(sF) && sF > 0 || cF.push("seedVersion must be a positive integer");
            for (const AF in FF.counters) {
              (0, KF.gb)(AF) || cF.push(`counter ${AF} must match ${KF.h} and not be a prototype key`);
              const {
                kind: sF = "sum",
                mirrorsStat: uF,
                mirrorsMatch: iF,
                maxPerMinute: bF,
                counts: oF,
                skipsCreative: rF
              } = FF.counters[AF];
              rF && !IF && cF.push(`counter ${AF}: only the ${KF.ab} set's counters skip creative (achievementsPlugin)`), "derived" !== sF || IF && KF.C.includes(AF) || cF.push(`counter ${AF}: only the ${KF.ab} set has derived counters, named ${KF.C.join(", ")}`), void 0 === uF || !IF && "derived" !== sF && 0 !== uF.length || cF.push(`counter ${AF}: only a game set's stored counters mirror a stat`), void 0 === iF || !IF && "sum" === sF && "won" === iF === ("matchResults" === oF) || cF.push(`counter ${AF}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === bF ? IF && "sum" === sF : "sum" !== sF || !(Number.isInteger(bF) && bF > 0)) && cF.push(`counter ${AF}: the ${KF.ab} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== oF && "sum" !== sF && cF.push(`counter ${AF}: only a "sum" counter counts events`)
            }
            return cF
          }(FF),
          YF = null !== (IF = FF.reward) && void 0 !== IF ? IF : null,
          zF = YF && function(FF, cF) {
            return !cF && KF.t.includes(FF.currency) && KF.e.every((cF => {
              var IF;
              return sF(null === (IF = FF.byDifficulty) || void 0 === IF ? void 0 : IF[cF])
            }))
          }(YF, FF.scope === KF.ab) ? YF : null;
        null !== YF && null === zF && QF.push(`reward: only a game set pays one, in a known currency, an integer 1-${KF.q} for each difficulty`);
        const BF = iF(FF.retiresAt) ? FF.retiresAt : void 0,
          JF = {};
        for (const KF in FF.achievements) {
          const cF = AF(KF, FF.achievements[KF], kF, null !== YF);
          0 === cF.length && (JF[KF] = bF(FF.achievements[KF], BF)), QF.push(...cF)
        }
        if (QF.length > 0) {
          const cF = `Invalid achievement set "${FF.scope}":\n${QF.join("\n")}`;
          0, console.error(cF)
        }
        return {
          scope: FF.scope,
          games: FF.games,
          earnIn: null !== (oF = FF.earnIn) && void 0 !== oF ? oF : "publicLobbies",
          seedVersion: null !== (rF = FF.seedVersion) && void 0 !== rF ? rF : null,
          killsPerVictim: null !== (GF = FF.killsPerVictim) && void 0 !== GF ? GF : 3,
          reward: zF,
          launchedAt: FF.launchedAt,
          counters: kF,
          achievements: JF
        }
      }({
        scope: KF.ab,
        games: KF.y,
        launchedAt: "2026-11-12",
        seedVersion: 3,
        counters: {
          games_played: {
            maxPerMinute: 5,
            publicOnly: !0
          },
          wins: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          losses: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          play_minutes: {
            maxPerMinute: 5
          },
          blocks_placed: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          blocks_broken: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          player_kills: {
            maxPerMinute: 30,
            counts: "playerKills",
            publicOnly: !0
          },
          mob_kills: {
            maxPerMinute: 120,
            publicOnly: !0
          },
          items_crafted: {
            maxPerMinute: 100,
            publicOnly: !0
          },
          fish_caught: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          chests_opened: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          emotes_played: {
            maxPerMinute: 6,
            publicOnly: !0
          },
          jumps: {
            maxPerMinute: 400,
            publicOnly: !0
          },
          modes_played: {
            kind: "derived",
            publicOnly: !0
          }
        },
        achievements: {
          welcome: {
            title: "Welcome to Bloxd",
            description: "Join your first game",
            category: "general"
          },
          games_10: {
            title: "Regular",
            description: "Play 10 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 10
            }
          },
          games_25: {
            title: "Back for More",
            description: "Play 25 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 25
            },
            addedAt: "2026-12-04"
          },
          games_100: {
            title: "Seasoned Player",
            description: "Play 100 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 100
            },
            difficulty: "medium"
          },
          games_1000: {
            title: "Bloxd Veteran",
            description: "Play 1,000 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 1e3
            },
            difficulty: "hard"
          },
          play_hour: {
            title: "Settling In",
            description: "Play for an hour in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 60
            }
          },
          play_3_hours: {
            title: "Getting Comfy",
            description: "Play for 3 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 180
            },
            addedAt: "2026-12-04"
          },
          play_10_hours: {
            title: "Time Flies",
            description: "Play for 10 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 600
            },
            difficulty: "hard"
          },
          first_win: {
            title: "Winner Winner",
            description: "Win a game",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 1
            }
          },
          wins_25: {
            title: "On a Roll",
            description: "Win 25 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 25
            },
            difficulty: "medium"
          },
          wins_250: {
            title: "Champion",
            description: "Win 250 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 250
            },
            difficulty: "hard"
          },
          try_again: {
            title: "Try, Try Again",
            description: "Play on through 10 lost matches. Every loss is practice!",
            category: "general",
            progress: {
              counter: "losses",
              target: 10
            },
            secret: !0,
            hint: "Keep going, even when it doesn't go your way",
            addedAt: "2026-11-12"
          },
          losses_100: {
            title: "Never Give Up",
            description: "Play on through 100 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Get back up, again and again",
            addedAt: "2026-12-04"
          },
          losses_1000: {
            title: "Unbreakable",
            description: "Play on through 1,000 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Nothing keeps you down for long",
            addedAt: "2026-12-04"
          },
          blocks_placed_100: {
            title: "Builder",
            description: "Place 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 100
            }
          },
          blocks_placed_10000: {
            title: "Master Builder",
            description: "Place 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e4
            },
            difficulty: "medium"
          },
          blocks_placed_100000: {
            title: "Grand Architect",
            description: "Place 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          blocks_broken_100: {
            title: "Breaking Ground",
            description: "Break 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 100
            }
          },
          blocks_broken_10000: {
            title: "Demolition Expert",
            description: "Break 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e4
            },
            difficulty: "medium"
          },
          blocks_broken_100000: {
            title: "Wrecking Ball",
            description: "Break 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          items_crafted_50: {
            title: "Crafty",
            description: "Craft 50 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          items_crafted_1000: {
            title: "Artisan",
            description: "Craft 1,000 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          items_crafted_10000: {
            title: "Crafting Legend",
            description: "Craft 10,000 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          first_player_kill: {
            title: "Worthy Opponent",
            description: "Defeat another player",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 1
            }
          },
          player_kills_50: {
            title: "Contender",
            description: "Defeat 50 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 50
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          player_kills_500: {
            title: "Battle Hardened",
            description: "Defeat 500 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 500
            },
            difficulty: "hard"
          },
          mob_kills_10: {
            title: "Mob Swatter",
            description: "Defeat 10 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 10
            },
            addedAt: "2026-12-04"
          },
          mob_kills_100: {
            title: "Monster Hunter",
            description: "Defeat 100 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 100
            },
            difficulty: "medium"
          },
          mob_kills_1000: {
            title: "Monster Slayer",
            description: "Defeat 1,000 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          fish_10: {
            title: "Gone Fishing",
            description: "Catch 10 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 10
            }
          },
          fish_100: {
            title: "Catch of the Day",
            description: "Catch 100 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 100
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          fish_1000: {
            title: "Master Angler",
            description: "Catch 1,000 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          chests_10: {
            title: "Sneak Peek",
            description: "Open 10 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 10
            },
            secret: !0,
            hint: "Some boxes are worth a look",
            addedAt: "2026-12-04"
          },
          chests_100: {
            title: "Treasure Seeker",
            description: "Open 100 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "What could be inside all those boxes?"
          },
          chests_1000: {
            title: "Treasure Hoarder",
            description: "Open 1,000 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Leave no lid unlifted",
            addedAt: "2026-12-04"
          },
          jumps_1000: {
            title: "Bouncy",
            description: "Jump 1,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 1e3
            }
          },
          jumps_25000: {
            title: "Spring Loaded",
            description: "Jump 25,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          jumps_250000: {
            title: "Defying Gravity",
            description: "Jump 250,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          first_emote: {
            title: "Express Yourself",
            description: "Play an emote",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 1
            },
            secret: !0,
            hint: "Show everyone how you feel"
          },
          emotes_100: {
            title: "Showstopper",
            description: "Play 100 emotes",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Keep the show going",
            addedAt: "2026-12-04"
          },
          modes_2: {
            title: "Day Tripper",
            description: "Play 2 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 2
            },
            addedAt: "2026-12-04"
          },
          explorer: {
            title: "Explorer",
            description: "Play 5 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 5
            },
            difficulty: "medium"
          },
          globetrotter: {
            title: "Globetrotter",
            description: "Play 15 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 15
            },
            difficulty: "hard"
          },
          logged_in: {
            title: "Making It Official",
            description: "Log in to your Bloxd account",
            category: "general",
            addedAt: "2026-11-17"
          },
          mobile_app: {
            title: "On the Go",
            description: "Play on the Bloxd mobile app",
            category: "general",
            addedAt: "2026-11-17"
          },
          own_world: {
            title: "Worldbuilder",
            description: "Create a world of your own",
            category: "building",
            addedAt: "2026-11-17"
          },
          create_party: {
            title: "Party Starter",
            description: "Create a party",
            category: "social",
            addedAt: "2026-11-17"
          },
          party_game: {
            title: "Better Together",
            description: "Join a game with a member of your party",
            category: "social",
            addedAt: "2026-11-17"
          },
          met_developer: {
            title: "Meet the Makers",
            description: "Play in the same game as a Bloxd developer",
            category: "social",
            secret: !0,
            hint: "Keep an eye out for someone with a wrench",
            addedAt: "2026-11-17"
          },
          defeat_founder: {
            title: "Kingslayer",
            description: "Defeat Arthur, the founder of Bloxd",
            category: "combat",
            difficulty: "medium",
            secret: !0,
            hint: "Even the one who built Bloxd can be beaten",
            addedAt: "2026-11-17",
            retired: !0,
            retiresAt: "2026-12-04T12:00:00Z"
          },
          defeat_slushie: {
            title: "Brain Freeze",
            description: "Defeat Slushie, a Bloxd developer",
            category: "combat",
            difficulty: "medium",
            secret: !0,
            hint: "This week only: a frosty developer can be beaten",
            addedAt: "2026-12-04",
            retiresAt: "2026-12-11T17:00:00Z"
          },
          add_friend: {
            title: "Friendly Face",
            description: "Become friends with another player",
            category: "social",
            addedAt: "2026-11-17"
          },
          publish_game: {
            title: "Game Maker",
            description: "Publish a custom game",
            category: "building",
            difficulty: "medium",
            addedAt: "2026-11-17"
          },
          youtube_visit: {
            title: "Tuned In",
            description: "Open our YouTube link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          },
          discord_visit: {
            title: "Come Say Hi",
            description: "Open our Discord link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          }
        }
      }),
      rF = [{
        set: oF
      }],
      GF = rF.map((FF => {
        let {
          set: cF
        } = FF;
        return cF.scope
      }));

    function kF(FF, cF) {
      var IF;
      let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const sF = null === (IF = rF.find((cF => cF.set.scope === FF))) || void 0 === IF ? void 0 : IF.set;
      return void 0 !== sF && Object.hasOwn("achievement" === KF ? sF.achievements : sF.counters, cF)
    }
  },
  39251: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      d: () => AF,
      h: () => iF,
      l: () => bF
    });
    var KF = IF(39241);
    const sF = /^custom_[A-Za-z0-9_-]{21}$/;

    function AF(FF, cF) {
      return `${FF}/${cF}`
    }
    const uF = AF(KF.ab, KF.l);

    function iF(FF) {
      return sF.test(FF)
    }

    function bF(FF) {
      const cF = FF.indexOf("/"),
        IF = FF.slice(0, cF),
        sF = FF.slice(cF + 1);
      return cF > 0 && ((0, KF.gb)(IF) || iF(IF)) && (0, KF.gb)(sF) ? {
        scope: IF,
        name: sF
      } : null
    }
  },
  39293: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      h: () => YF,
      l: () => GF
    });
    var KF = IF(36578);
    const sF = !1,
      AF = 12e3,
      uF = 101,
      iF = KF.b,
      bF = (() => {
        const FF = (AF / 1e3) ** (1 / (uF - 2)),
          cF = 1e3 / iF,
          IF = [0, 0];
        for (let KF = 2; KF <= uF; KF++) IF.push(IF[KF - 1] + Math.round(cF * FF ** (KF - 2)) * iF);
        return IF
      })();

    function oF(FF) {
      return FF < uF ? bF[FF + 1] - bF[FF] : AF
    }

    function rF(FF) {
      return FF <= uF ? bF[Math.max(FF, 1)] : bF[uF] + (FF - uF) * AF
    }

    function GF(FF) {
      let cF;
      if (FF >= bF[uF]) cF = uF + Math.floor((FF - bF[uF]) / AF);
      else
        for (cF = 1; bF[cF + 1] <= FF;) cF++;
      return {
        level: cF,
        xpIntoLevel: FF - rF(cF),
        xpForNextLevel: oF(cF)
      }
    }
    const kF = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      QF = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function YF(FF) {
      return QF[function(FF) {
        var cF;
        return (null !== (cF = kF.findLast((cF => {
          let [, IF] = cF;
          return FF >= IF
        }))) && void 0 !== cF ? cF : kF[0])[0]
      }(FF)]
    }
  },
  39266: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      g: () => iF,
      k: () => kF,
      m: () => oF,
      q: () => QF
    });
    var KF = IF(147),
      sF = IF(39251),
      AF = IF(39241),
      uF = IF(39269);
    const iF = 3,
      bF = 64,
      oF = 20,
      rF = 64,
      GF = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function kF() {
      return {
        unlocks: (0, KF.i)(),
        claims: (0, KF.i)(),
        counters: (0, KF.i)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, KF.i)(),
        companions: (0, KF.i)(),
        announcedOutOfGame: [],
        schema: GF,
        unknownFields: (0, KF.i)()
      }
    }

    function QF(FF) {
      const cF = new Set(FF.filter((FF => {
          var cF;
          return "string" === typeof FF && (null === (cF = (0, sF.l)(FF)) || void 0 === cF ? void 0 : cF.scope) === AF.ab
        }))),
        IF = uF.b.filter((FF => cF.has(FF)));
      return [...new Set([...IF, ...cF])].slice(0, rF)
    }
  },
  39247: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF
    });
    var KF = IF(39251),
      sF = IF(39241),
      AF = IF(39253);
    class uF {
      constructor(FF) {
        this.sets = FF, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const cF = FF.filter((FF => FF.games === sF.y));
        if (1 !== cF.length) throw new Error(`Expected one global achievement set, got ${cF.length}`);
        this.globalSet = cF[0];
        for (const IF of FF) this.add(IF);
        for (const IF of this.setsByGame.values()) IF.sort(((FF, cF) => FF.games.length - cF.games.length))
      }
      add(FF) {
        if (this.setByScope.has(FF.scope) || (0, KF.h)(FF.scope)) throw new Error(`Achievement set scope ${FF.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(FF.scope, FF), FF.games !== sF.y)
          for (const IF of FF.games) {
            var cF;
            const KF = null !== (cF = this.setsByGame.get(IF)) && void 0 !== cF ? cF : [];
            KF.push(FF), this.setsByGame.set(IF, KF)
          }
      }
      getAchievementSet(FF) {
        var cF;
        return null !== (cF = this.setByScope.get(FF)) && void 0 !== cF ? cF : null
      }
      getAchievementSetsForGame(FF) {
        var cF;
        return null !== (cF = this.setsByGame.get(FF)) && void 0 !== cF ? cF : []
      }
      getModeKey(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.getAchievementSetsForGame(FF)[0]) || void 0 === IF ? void 0 : IF.scope) && void 0 !== cF ? cF : FF
      }
      getDefinition(FF) {
        const cF = (0, KF.l)(FF),
          IF = cF && this.getAchievementSet(cF.scope);
        return IF && Object.hasOwn(IF.achievements, cF.name) ? IF.achievements[cF.name] : null
      }
      getReward(FF) {
        const cF = (0, KF.l)(FF),
          IF = cF && this.getAchievementSet(cF.scope);
        return IF ? (0, sF.P)(IF, cF.name) : null
      }
      isClaimableIn(FF, cF) {
        var IF;
        if (null === this.getReward(FF)) return !0;
        const sF = null === (IF = (0, KF.l)(FF)) || void 0 === IF ? void 0 : IF.scope;
        return void 0 !== sF && cF.includes(sF)
      }
      getKnownKeys(FF) {
        return FF.filter((FF => null !== this.getDefinition(FF)))
      }
    }
    const iF = new uF(AF.b.map((FF => {
      let {
        set: cF
      } = FF;
      return cF
    })).sort(((FF, cF) => Number(cF.games === sF.y) - Number(FF.games === sF.y) || (FF.scope < cF.scope ? -1 : FF.scope > cF.scope ? 1 : 0))))
  },
  39241: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => QF,
      G: () => VF,
      I: () => LF,
      K: () => MF,
      M: () => aF,
      N: () => RF,
      P: () => DF,
      S: () => qF,
      V: () => PF,
      Z: () => eF,
      _: () => xF,
      ab: () => GF,
      cb: () => CF,
      d: () => oF,
      e: () => sF,
      gb: () => zF,
      h: () => YF,
      ib: () => fF,
      l: () => kF,
      mb: () => pF,
      o: () => tF,
      q: () => bF,
      t: () => iF,
      v: () => uF,
      y: () => rF
    });
    var KF = IF(147);
    const sF = ["easy", "medium", "hard"],
      AF = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      uF = 5e3,
      iF = ["coins", "diamonds"],
      bF = 1e3,
      oF = ["general", "combat", "building", "exploration", "social", "mastery"],
      rF = "*",
      GF = "account",
      kF = "play_minutes",
      QF = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      YF = /^[a-z0-9_]{1,32}$/;

    function zF(FF) {
      return YF.test(FF) && !(0, KF.f)(FF)
    }
    const BF = 32,
      JF = 80,
      SF = 60,
      VF = 1,
      tF = 1e6;

    function RF(FF, cF) {
      var IF;
      const KF = null === (IF = cF.progress) || void 0 === IF ? void 0 : IF.counter,
        sF = void 0 !== KF && Object.hasOwn(FF.counters, KF) ? FF.counters[KF] : void 0;
      return (FF.games === rF || "anyLobby" === FF.earnIn) && void 0 !== sF && function(FF) {
        return !0 === FF.publicOnly || "matchResults" === FF.counts || void 0 !== FF.mirrorsMatch
      }(sF) ? sF.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function pF(FF) {
      const cF = [];
      return (0 === FF.title.trim().length || FF.title.length > BF) && cF.push(`title must be 1-${BF} characters`), (0 === FF.description.trim().length || FF.description.length > JF) && cF.push(`description must be 1-${JF} characters`), void 0 !== FF.hint && (0 === FF.hint.trim().length || FF.hint.length > SF) && cF.push(`hint must be 1-${SF} characters`), void 0 === FF.hint || FF.secret || cF.push("only secret achievements have hints"), cF
    }

    function fF(FF, cF) {
      return Number.isInteger(FF) && FF >= cF && FF <= tF
    }

    function MF(FF) {
      var cF;
      return null !== (cF = FF.difficulty) && void 0 !== cF ? cF : "easy"
    }

    function eF(FF) {
      var cF;
      return null !== (cF = FF.xp) && void 0 !== cF ? cF : AF[MF(FF)]
    }

    function DF(FF, cF) {
      var IF;
      if (!FF.reward || !Object.hasOwn(FF.achievements, cF)) return null;
      const KF = FF.achievements[cF];
      return {
        currency: FF.reward.currency,
        amount: null !== (IF = KF.reward) && void 0 !== IF ? IF : FF.reward.byDifficulty[MF(KF)]
      }
    }

    function LF(FF, cF) {
      var IF;
      return null !== (IF = FF.counters[cF].kind) && void 0 !== IF ? IF : "sum"
    }

    function CF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === FF.retired || void 0 !== FF.retiresAt && cF >= Date.parse(FF.retiresAt)
    }

    function xF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(FF.achievements).filter((IF => !CF(FF.achievements[IF], cF)))
    }

    function aF(FF, cF) {
      return Object.keys(FF.achievements).filter((IF => {
        var KF;
        return (null === (KF = FF.achievements[IF].progress) || void 0 === KF ? void 0 : KF.counter) === cF
      })).sort(((cF, IF) => FF.achievements[cF].progress.target - FF.achievements[IF].progress.target))
    }

    function qF(FF, cF) {
      return aF(FF, cF).filter((cF => !CF(FF.achievements[cF])))
    }

    function PF(FF) {
      const cF = [];
      for (const IF in FF.counters) {
        const KF = qF(FF, IF);
        KF.length >= 2 && cF.push({
          counter: IF,
          ids: KF
        })
      }
      return cF
    }
  },
  39269: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(39251),
      sF = IF(39241);
    const AF = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((FF => (0, KF.d)(sF.ab, FF)))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);