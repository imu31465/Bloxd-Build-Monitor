export const id = 284;
export const ids = [284];
export const modules = {
  39927: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      g: () => jP,
      h: () => gP
    });
    var AP = RP(4067);

    function fP(PP) {
      return Number.isInteger(PP) && PP > 0 && PP <= AP.t
    }

    function sP(PP, JP, RP, sP) {
      const lP = (0, AP.vb)(JP);
      return void 0 === JP.reward || sP && fP(JP.reward) || lP.push(`reward must be an integer 1-${AP.t}, in a set with a reward`), (0, AP.sb)(PP) || lP.push(`id must match ${AP.j} and not be a prototype key`), JP.progress && (Object.hasOwn(RP, JP.progress.counter) || lP.push(`progress counter "${JP.progress.counter}" is not declared`), (0, AP.tb)(JP.progress.target, AP.H) || lP.push(`progress target must be an integer ${AP.H}-${AP.q}`)), void 0 === JP.xp || Number.isInteger(JP.xp) && JP.xp > 0 && JP.xp <= AP.y || lP.push(`xp must be an integer 1-${AP.y}`), void 0 === JP.category || AP.e.includes(JP.category) || lP.push(`category must be one of ${AP.e.join(", ")}`), void 0 !== JP.addedAt && Number.isNaN(Date.parse(JP.addedAt)) && lP.push("addedAt must be an ISO date"), GP(JP.retiresAt) || lP.push(SP), lP.map((JP => `${PP}: ${JP}`))
    }
    const SP = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function GP(PP) {
      return void 0 === PP || /(Z|[+-]\d\d:\d\d)$/.test(PP) && !Number.isNaN(Date.parse(PP))
    }

    function lP(PP, JP) {
      return void 0 === JP || void 0 !== PP.retiresAt && Date.parse(PP.retiresAt) <= Date.parse(JP) ? PP : {
        ...PP,
        retiresAt: JP
      }
    }
    const wP = function(PP) {
        var JP, RP, wP, IP, gP;
        const jP = null !== (JP = PP.counters) && void 0 !== JP ? JP : {},
          vP = function(PP) {
            const JP = [],
              RP = PP.scope === AP.nb;
            (0, AP.sb)(PP.scope) || JP.push(`scope must match ${AP.j} and not be a prototype key`), RP !== (PP.games === AP.B) ? JP.push(`games is "${AP.B}" exactly for the ${AP.nb} set`) : 0 === PP.games.length && JP.push("games must list at least one analytics id"), Number.isNaN(Date.parse(PP.launchedAt)) && JP.push("launchedAt must be an ISO date"), GP(PP.retiresAt) || JP.push(SP), void 0 === PP.killsPerVictim || Number.isInteger(PP.killsPerVictim) && PP.killsPerVictim > 0 || JP.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: fP = null
            } = PP;
            null === fP || Number.isInteger(fP) && fP > 0 || JP.push("seedVersion must be a positive integer");
            for (const sP in PP.counters) {
              (0, AP.sb)(sP) || JP.push(`counter ${sP} must match ${AP.j} and not be a prototype key`);
              const {
                kind: fP = "sum",
                mirrorsStat: SP,
                mirrorsMatch: GP,
                maxPerMinute: lP,
                counts: wP,
                skipsCreative: IP,
                showsMaxPerMinute: gP
              } = PP.counters[sP];
              IP && !RP && JP.push(`counter ${sP}: only the ${AP.nb} set's counters skip creative (achievementsPlugin)`), "derived" !== fP || RP && AP.E.includes(sP) || JP.push(`counter ${sP}: only the ${AP.nb} set has derived counters, named ${AP.E.join(", ")}`), void 0 === SP || !RP && "derived" !== fP && 0 !== SP.length || JP.push(`counter ${sP}: only a game set's stored counters mirror a stat`), void 0 === GP || !RP && "sum" === fP && "won" === GP === ("matchResults" === wP) || JP.push(`counter ${sP}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === lP ? RP && "sum" === fP : "sum" !== fP || !(Number.isInteger(lP) && lP > 0)) && JP.push(`counter ${sP}: the ${AP.nb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), gP && void 0 === lP && JP.push(`counter ${sP}: only a counter with a maxPerMinute shows it`), void 0 !== wP && "sum" !== fP && JP.push(`counter ${sP}: only a "sum" counter counts events`)
            }
            return JP
          }(PP),
          yP = null !== (RP = PP.reward) && void 0 !== RP ? RP : null,
          zP = yP && function(PP, JP) {
            return !JP && AP.x.includes(PP.currency) && AP.i.every((JP => {
              var RP;
              return fP(null === (RP = PP.byDifficulty) || void 0 === RP ? void 0 : RP[JP])
            }))
          }(yP, PP.scope === AP.nb) ? yP : null;
        null !== yP && null === zP && vP.push(`reward: only a game set pays one, in a known currency, an integer 1-${AP.t} for each difficulty`);
        const pP = GP(PP.retiresAt) ? PP.retiresAt : void 0,
          xP = {};
        for (const AP in PP.achievements) {
          const JP = sP(AP, PP.achievements[AP], jP, null !== yP);
          0 === JP.length && (xP[AP] = lP(PP.achievements[AP], pP)), vP.push(...JP)
        }
        if (vP.length > 0) {
          const JP = `Invalid achievement set "${PP.scope}":\n${vP.join("\n")}`;
          0, console.error(JP)
        }
        return {
          scope: PP.scope,
          games: PP.games,
          earnIn: null !== (wP = PP.earnIn) && void 0 !== wP ? wP : "publicLobbies",
          seedVersion: null !== (IP = PP.seedVersion) && void 0 !== IP ? IP : null,
          killsPerVictim: null !== (gP = PP.killsPerVictim) && void 0 !== gP ? gP : 3,
          reward: zP,
          launchedAt: PP.launchedAt,
          counters: jP,
          achievements: xP
        }
      }({
        scope: AP.nb,
        games: AP.B,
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
            publicOnly: !0,
            showsMaxPerMinute: !0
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
            description: "Craft 50 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          items_crafted_1000: {
            title: "Artisan",
            description: "Craft 1,000 times",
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
            description: "Craft 10,000 times",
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
            description: "Defeat slushiegoose, a Bloxd developer",
            category: "combat",
            difficulty: "medium",
            addedAt: "2026-12-04",
            retiresAt: "2026-12-11T17:00:00Z",
            hidesCountdown: !0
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
      IP = [{
        set: wP
      }],
      gP = IP.map((PP => {
        let {
          set: JP
        } = PP;
        return JP.scope
      }));

    function jP(PP, JP) {
      var RP;
      let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const fP = null === (RP = IP.find((JP => JP.set.scope === PP))) || void 0 === RP ? void 0 : RP.set;
      return void 0 !== fP && Object.hasOwn("achievement" === AP ? fP.achievements : fP.counters, JP)
    }
  },
  39953: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      h: () => yP,
      l: () => gP
    });
    var AP = RP(37218);
    const fP = !1,
      sP = 12e3,
      SP = 101,
      GP = AP.e,
      lP = (() => {
        const PP = (sP / 1e3) ** (1 / (SP - 2)),
          JP = 1e3 / GP,
          RP = [0, 0];
        for (let AP = 2; AP <= SP; AP++) RP.push(RP[AP - 1] + Math.round(JP * PP ** (AP - 2)) * GP);
        return RP
      })();

    function wP(PP) {
      return PP < SP ? lP[PP + 1] - lP[PP] : sP
    }

    function IP(PP) {
      return PP <= SP ? lP[Math.max(PP, 1)] : lP[SP] + (PP - SP) * sP
    }

    function gP(PP) {
      let JP;
      if (PP >= lP[SP]) JP = SP + Math.floor((PP - lP[SP]) / sP);
      else
        for (JP = 1; lP[JP + 1] <= PP;) JP++;
      return {
        level: JP,
        xpIntoLevel: PP - IP(JP),
        xpForNextLevel: wP(JP)
      }
    }
    const jP = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      vP = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function yP(PP) {
      return vP[function(PP) {
        var JP;
        return (null !== (JP = jP.findLast((JP => {
          let [, RP] = JP;
          return PP >= RP
        }))) && void 0 !== JP ? JP : jP[0])[0]
      }(PP)]
    }
  },
  39937: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      d: () => GP,
      g: () => jP,
      j: () => wP,
      m: () => vP
    });
    var AP = RP(151),
      fP = RP(4063),
      sP = RP(4067),
      SP = RP(4056);
    const GP = 3,
      lP = 64,
      wP = 20,
      IP = 64,
      gP = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function jP() {
      return {
        unlocks: (0, AP.h)(),
        claims: (0, AP.h)(),
        counters: (0, AP.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, AP.h)(),
        companions: (0, AP.h)(),
        announcedOutOfGame: [],
        schema: gP,
        unknownFields: (0, AP.h)()
      }
    }

    function vP(PP) {
      const JP = new Set(PP.filter((PP => {
          var JP;
          return "string" === typeof PP && (null === (JP = (0, fP.i)(PP)) || void 0 === JP ? void 0 : JP.scope) === sP.nb
        }))),
        RP = SP.f.filter((PP => JP.has(PP)));
      return [...new Set([...RP, ...JP])].slice(0, IP)
    }
  },
  39921: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      g: () => GP
    });
    var AP = RP(4063),
      fP = RP(4067),
      sP = RP(39927);
    class SP {
      constructor(PP) {
        this.sets = PP, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const JP = PP.filter((PP => PP.games === fP.B));
        if (1 !== JP.length) throw new Error(`Expected one global achievement set, got ${JP.length}`);
        this.globalSet = JP[0];
        for (const RP of PP) this.add(RP);
        for (const RP of this.setsByGame.values()) RP.sort(((PP, JP) => PP.games.length - JP.games.length))
      }
      add(PP) {
        if (this.setByScope.has(PP.scope) || (0, AP.g)(PP.scope)) throw new Error(`Achievement set scope ${PP.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(PP.scope, PP), PP.games !== fP.B)
          for (const RP of PP.games) {
            var JP;
            const AP = null !== (JP = this.setsByGame.get(RP)) && void 0 !== JP ? JP : [];
            AP.push(PP), this.setsByGame.set(RP, AP)
          }
      }
      getAchievementSet(PP) {
        var JP;
        return null !== (JP = this.setByScope.get(PP)) && void 0 !== JP ? JP : null
      }
      getAchievementSetsForGame(PP) {
        var JP;
        return null !== (JP = this.setsByGame.get(PP)) && void 0 !== JP ? JP : []
      }
      getModeKey(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.getAchievementSetsForGame(PP)[0]) || void 0 === RP ? void 0 : RP.scope) && void 0 !== JP ? JP : PP
      }
      getDefinition(PP) {
        const JP = (0, AP.i)(PP),
          RP = JP && this.getAchievementSet(JP.scope);
        return RP && Object.hasOwn(RP.achievements, JP.name) ? RP.achievements[JP.name] : null
      }
      getReward(PP) {
        const JP = (0, AP.i)(PP),
          RP = JP && this.getAchievementSet(JP.scope);
        return RP ? (0, fP.ab)(RP, JP.name) : null
      }
      isClaimableIn(PP, JP) {
        var RP;
        if (null === this.getReward(PP)) return !0;
        const fP = null === (RP = (0, AP.i)(PP)) || void 0 === RP ? void 0 : RP.scope;
        return void 0 !== fP && JP.includes(fP)
      }
      getKnownKeys(PP) {
        return PP.filter((PP => null !== this.getDefinition(PP)))
      }
    }
    const GP = new SP(sP.e.map((PP => {
      let {
        set: JP
      } = PP;
      return JP
    })).sort(((PP, JP) => Number(JP.games === fP.B) - Number(PP.games === fP.B) || (PP.scope < JP.scope ? -1 : PP.scope > JP.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);