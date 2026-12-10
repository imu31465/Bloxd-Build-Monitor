export const id = 287;
export const ids = [287];
export const modules = {
  40235: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      g: () => dN,
      k: () => rN
    });
    var tN = eN(4183);

    function ON(NN) {
      return Number.isInteger(NN) && NN > 0 && NN <= tN.q
    }

    function VN(NN, nN, eN, VN) {
      const HN = (0, tN.jb)(nN);
      return void 0 === nN.reward || VN && ON(nN.reward) || HN.push(`reward must be an integer 1-${tN.q}, in a set with a reward`), (0, tN.eb)(NN) || HN.push(`id must match ${tN.g} and not be a prototype key`), nN.progress && (Object.hasOwn(eN, nN.progress.counter) || HN.push(`progress counter "${nN.progress.counter}" is not declared`), (0, tN.hb)(nN.progress.target, tN.B) || HN.push(`progress target must be an integer ${tN.B}-${tN.o}`)), void 0 === nN.xp || Number.isInteger(nN.xp) && nN.xp > 0 && nN.xp <= tN.u || HN.push(`xp must be an integer 1-${tN.u}`), void 0 === nN.category || tN.d.includes(nN.category) || HN.push(`category must be one of ${tN.d.join(", ")}`), void 0 !== nN.addedAt && Number.isNaN(Date.parse(nN.addedAt)) && HN.push("addedAt must be an ISO date"), KN(nN.retiresAt) || HN.push(uN), HN.map((nN => `${NN}: ${nN}`))
    }
    const uN = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function KN(NN) {
      return void 0 === NN || /(Z|[+-]\d\d:\d\d)$/.test(NN) && !Number.isNaN(Date.parse(NN))
    }

    function HN(NN, nN) {
      return void 0 === nN || void 0 !== NN.retiresAt && Date.parse(NN.retiresAt) <= Date.parse(nN) ? NN : {
        ...NN,
        retiresAt: nN
      }
    }
    const FN = function(NN) {
        var nN, eN, FN, fN, rN;
        const dN = null !== (nN = NN.counters) && void 0 !== nN ? nN : {},
          LN = function(NN) {
            const nN = [],
              eN = NN.scope === tN.bb;
            (0, tN.eb)(NN.scope) || nN.push(`scope must match ${tN.g} and not be a prototype key`), eN !== (NN.games === tN.v) ? nN.push(`games is "${tN.v}" exactly for the ${tN.bb} set`) : 0 === NN.games.length && nN.push("games must list at least one analytics id"), Number.isNaN(Date.parse(NN.launchedAt)) && nN.push("launchedAt must be an ISO date"), KN(NN.retiresAt) || nN.push(uN), void 0 === NN.killsPerVictim || Number.isInteger(NN.killsPerVictim) && NN.killsPerVictim > 0 || nN.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: ON = null
            } = NN;
            null === ON || Number.isInteger(ON) && ON > 0 || nN.push("seedVersion must be a positive integer");
            for (const VN in NN.counters) {
              (0, tN.eb)(VN) || nN.push(`counter ${VN} must match ${tN.g} and not be a prototype key`);
              const {
                kind: ON = "sum",
                mirrorsStat: uN,
                mirrorsMatch: KN,
                maxPerMinute: HN,
                counts: FN,
                skipsCreative: fN,
                showsMaxPerMinute: rN
              } = NN.counters[VN];
              fN && !eN && nN.push(`counter ${VN}: only the ${tN.bb} set's counters skip creative (achievementsPlugin)`), "derived" !== ON || eN && tN.x.includes(VN) || nN.push(`counter ${VN}: only the ${tN.bb} set has derived counters, named ${tN.x.join(", ")}`), void 0 === uN || !eN && "derived" !== ON && 0 !== uN.length || nN.push(`counter ${VN}: only a game set's stored counters mirror a stat`), void 0 === KN || !eN && "sum" === ON && "won" === KN === ("matchResults" === FN) || nN.push(`counter ${VN}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === HN ? eN && "sum" === ON : "sum" !== ON || !(Number.isInteger(HN) && HN > 0)) && nN.push(`counter ${VN}: the ${tN.bb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), rN && void 0 === HN && nN.push(`counter ${VN}: only a counter with a maxPerMinute shows it`), void 0 !== FN && "sum" !== ON && nN.push(`counter ${VN}: only a "sum" counter counts events`)
            }
            return nN
          }(NN),
          BN = null !== (eN = NN.reward) && void 0 !== eN ? eN : null,
          jN = BN && function(NN, nN) {
            return !nN && tN.r.includes(NN.currency) && tN.e.every((nN => {
              var eN;
              return ON(null === (eN = NN.byDifficulty) || void 0 === eN ? void 0 : eN[nN])
            }))
          }(BN, NN.scope === tN.bb) ? BN : null;
        null !== BN && null === jN && LN.push(`reward: only a game set pays one, in a known currency, an integer 1-${tN.q} for each difficulty`);
        const TN = KN(NN.retiresAt) ? NN.retiresAt : void 0,
          hN = {};
        for (const tN in NN.achievements) {
          const nN = VN(tN, NN.achievements[tN], dN, null !== BN);
          0 === nN.length && (hN[tN] = HN(NN.achievements[tN], TN)), LN.push(...nN)
        }
        if (LN.length > 0) {
          const nN = `Invalid achievement set "${NN.scope}":\n${LN.join("\n")}`;
          0, console.error(nN)
        }
        return {
          scope: NN.scope,
          games: NN.games,
          earnIn: null !== (FN = NN.earnIn) && void 0 !== FN ? FN : "publicLobbies",
          seedVersion: null !== (fN = NN.seedVersion) && void 0 !== fN ? fN : null,
          killsPerVictim: null !== (rN = NN.killsPerVictim) && void 0 !== rN ? rN : 3,
          reward: jN,
          launchedAt: NN.launchedAt,
          counters: dN,
          achievements: hN
        }
      }({
        scope: tN.bb,
        games: tN.v,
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
      fN = [{
        set: FN
      }],
      rN = fN.map((NN => {
        let {
          set: nN
        } = NN;
        return nN.scope
      }));

    function dN(NN, nN) {
      var eN;
      let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const ON = null === (eN = fN.find((nN => nN.set.scope === NN))) || void 0 === eN ? void 0 : eN.set;
      return void 0 !== ON && Object.hasOwn("achievement" === tN ? ON.achievements : ON.counters, nN)
    }
  },
  40266: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      i: () => BN,
      j: () => rN
    });
    var tN = eN(37522);
    const ON = !1,
      VN = 12e3,
      uN = 101,
      KN = tN.d,
      HN = (() => {
        const NN = (VN / 1e3) ** (1 / (uN - 2)),
          nN = 1e3 / KN,
          eN = [0, 0];
        for (let tN = 2; tN <= uN; tN++) eN.push(eN[tN - 1] + Math.round(nN * NN ** (tN - 2)) * KN);
        return eN
      })();

    function FN(NN) {
      return NN < uN ? HN[NN + 1] - HN[NN] : VN
    }

    function fN(NN) {
      return NN <= uN ? HN[Math.max(NN, 1)] : HN[uN] + (NN - uN) * VN
    }

    function rN(NN) {
      let nN;
      if (NN >= HN[uN]) nN = uN + Math.floor((NN - HN[uN]) / VN);
      else
        for (nN = 1; HN[nN + 1] <= NN;) nN++;
      return {
        level: nN,
        xpIntoLevel: NN - fN(nN),
        xpForNextLevel: FN(nN)
      }
    }
    const dN = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LN = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function BN(NN) {
      return LN[function(NN) {
        var nN;
        return (null !== (nN = dN.findLast((nN => {
          let [, eN] = nN;
          return NN >= eN
        }))) && void 0 !== nN ? nN : dN[0])[0]
      }(NN)]
    }
  },
  40249: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      h: () => KN,
      l: () => dN,
      o: () => FN,
      q: () => LN
    });
    var tN = eN(145),
      ON = eN(4177),
      VN = eN(4183),
      uN = eN(4175);
    const KN = 3,
      HN = 64,
      FN = 20,
      fN = 64,
      rN = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function dN() {
      return {
        unlocks: (0, tN.g)(),
        claims: (0, tN.g)(),
        counters: (0, tN.g)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, tN.g)(),
        companions: (0, tN.g)(),
        announcedOutOfGame: [],
        schema: rN,
        unknownFields: (0, tN.g)()
      }
    }

    function LN(NN) {
      const nN = new Set(NN.filter((NN => {
          var nN;
          return "string" === typeof NN && (null === (nN = (0, ON.l)(NN)) || void 0 === nN ? void 0 : nN.scope) === VN.bb
        }))),
        eN = uN.f.filter((NN => nN.has(NN)));
      return [...new Set([...eN, ...nN])].slice(0, fN)
    }
  },
  40229: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      c: () => KN
    });
    var tN = eN(4177),
      ON = eN(4183),
      VN = eN(40235);
    class uN {
      constructor(NN) {
        this.sets = NN, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const nN = NN.filter((NN => NN.games === ON.v));
        if (1 !== nN.length) throw new Error(`Expected one global achievement set, got ${nN.length}`);
        this.globalSet = nN[0];
        for (const eN of NN) this.add(eN);
        for (const eN of this.setsByGame.values()) eN.sort(((NN, nN) => NN.games.length - nN.games.length))
      }
      add(NN) {
        if (this.setByScope.has(NN.scope) || (0, tN.j)(NN.scope)) throw new Error(`Achievement set scope ${NN.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(NN.scope, NN), NN.games !== ON.v)
          for (const eN of NN.games) {
            var nN;
            const tN = null !== (nN = this.setsByGame.get(eN)) && void 0 !== nN ? nN : [];
            tN.push(NN), this.setsByGame.set(eN, tN)
          }
      }
      getAchievementSet(NN) {
        var nN;
        return null !== (nN = this.setByScope.get(NN)) && void 0 !== nN ? nN : null
      }
      getAchievementSetsForGame(NN) {
        var nN;
        return null !== (nN = this.setsByGame.get(NN)) && void 0 !== nN ? nN : []
      }
      getModeKey(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.getAchievementSetsForGame(NN)[0]) || void 0 === eN ? void 0 : eN.scope) && void 0 !== nN ? nN : NN
      }
      getDefinition(NN) {
        const nN = (0, tN.l)(NN),
          eN = nN && this.getAchievementSet(nN.scope);
        return eN && Object.hasOwn(eN.achievements, nN.name) ? eN.achievements[nN.name] : null
      }
      getReward(NN) {
        const nN = (0, tN.l)(NN),
          eN = nN && this.getAchievementSet(nN.scope);
        return eN ? (0, ON.U)(eN, nN.name) : null
      }
      isClaimableIn(NN, nN) {
        var eN;
        if (null === this.getReward(NN)) return !0;
        const ON = null === (eN = (0, tN.l)(NN)) || void 0 === eN ? void 0 : eN.scope;
        return void 0 !== ON && nN.includes(ON)
      }
      getKnownKeys(NN) {
        return NN.filter((NN => null !== this.getDefinition(NN)))
      }
    }
    const KN = new uN(VN.e.map((NN => {
      let {
        set: nN
      } = NN;
      return nN
    })).sort(((NN, nN) => Number(nN.games === ON.v) - Number(NN.games === ON.v) || (NN.scope < nN.scope ? -1 : NN.scope > nN.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);