export const id = 271;
export const ids = [271];
export const modules = {
  38364: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      h: () => kI,
      j: () => xI
    });
    var pI = iI(4572);

    function rI(II) {
      return Number.isInteger(II) && II > 0 && II <= pI.p
    }

    function mI(II, JI, iI, mI) {
      const wI = (0, pI.yb)(JI);
      return void 0 === JI.reward || mI && rI(JI.reward) || wI.push(`reward must be an integer 1-${pI.p}, in a set with a reward`), (0, pI.rb)(II) || wI.push(`id must match ${pI.i} and not be a prototype key`), JI.progress && (Object.hasOwn(iI, JI.progress.counter) || wI.push(`progress counter "${JI.progress.counter}" is not declared`), (0, pI.vb)(JI.progress.target, pI.G) || wI.push(`progress target must be an integer ${pI.G}-${pI.n}`)), void 0 === JI.xp || Number.isInteger(JI.xp) && JI.xp > 0 && JI.xp <= pI.v || wI.push(`xp must be an integer 1-${pI.v}`), void 0 === JI.category || pI.c.includes(JI.category) || wI.push(`category must be one of ${pI.c.join(", ")}`), void 0 !== JI.addedAt && Number.isNaN(Date.parse(JI.addedAt)) && wI.push("addedAt must be an ISO date"), gI(JI.retiresAt) || wI.push(EI), wI.map((JI => `${II}: ${JI}`))
    }
    const EI = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function gI(II) {
      return void 0 === II || /(Z|[+-]\d\d:\d\d)$/.test(II) && !Number.isNaN(Date.parse(II))
    }

    function wI(II, JI) {
      return void 0 === JI || void 0 !== II.retiresAt && Date.parse(II.retiresAt) <= Date.parse(JI) ? II : {
        ...II,
        retiresAt: JI
      }
    }
    const MI = function(II) {
        var JI, iI, MI, uI, xI;
        const kI = null !== (JI = II.counters) && void 0 !== JI ? JI : {},
          eI = function(II) {
            const JI = [],
              iI = II.scope === pI.mb;
            (0, pI.rb)(II.scope) || JI.push(`scope must match ${pI.i} and not be a prototype key`), iI !== (II.games === pI.y) ? JI.push(`games is "${pI.y}" exactly for the ${pI.mb} set`) : 0 === II.games.length && JI.push("games must list at least one analytics id"), Number.isNaN(Date.parse(II.launchedAt)) && JI.push("launchedAt must be an ISO date"), gI(II.retiresAt) || JI.push(EI), void 0 === II.killsPerVictim || Number.isInteger(II.killsPerVictim) && II.killsPerVictim > 0 || JI.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: rI = null
            } = II;
            null === rI || Number.isInteger(rI) && rI > 0 || JI.push("seedVersion must be a positive integer");
            for (const mI in II.counters) {
              (0, pI.rb)(mI) || JI.push(`counter ${mI} must match ${pI.i} and not be a prototype key`);
              const {
                kind: rI = "sum",
                mirrorsStat: EI,
                mirrorsMatch: gI,
                maxPerMinute: wI,
                counts: MI,
                skipsCreative: uI,
                showsMaxPerMinute: xI
              } = II.counters[mI];
              uI && !iI && JI.push(`counter ${mI}: only the ${pI.mb} set's counters skip creative (achievementsPlugin)`), "derived" !== rI || iI && pI.C.includes(mI) || JI.push(`counter ${mI}: only the ${pI.mb} set has derived counters, named ${pI.C.join(", ")}`), void 0 === EI || !iI && "derived" !== rI && 0 !== EI.length || JI.push(`counter ${mI}: only a game set's stored counters mirror a stat`), void 0 === gI || !iI && "sum" === rI && "won" === gI === ("matchResults" === MI) || JI.push(`counter ${mI}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === wI ? iI && "sum" === rI : "sum" !== rI || !(Number.isInteger(wI) && wI > 0)) && JI.push(`counter ${mI}: the ${pI.mb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), xI && void 0 === wI && JI.push(`counter ${mI}: only a counter with a maxPerMinute shows it`), void 0 !== MI && "sum" !== rI && JI.push(`counter ${mI}: only a "sum" counter counts events`)
            }
            return JI
          }(II),
          PI = null !== (iI = II.reward) && void 0 !== iI ? iI : null,
          DI = PI && function(II, JI) {
            return !JI && pI.t.includes(II.currency) && pI.g.every((JI => {
              var iI;
              return rI(null === (iI = II.byDifficulty) || void 0 === iI ? void 0 : iI[JI])
            }))
          }(PI, II.scope === pI.mb) ? PI : null;
        null !== PI && null === DI && eI.push(`reward: only a game set pays one, in a known currency, an integer 1-${pI.p} for each difficulty`);
        const LI = gI(II.retiresAt) ? II.retiresAt : void 0,
          XI = {};
        for (const pI in II.achievements) {
          const JI = mI(pI, II.achievements[pI], kI, null !== PI);
          0 === JI.length && (XI[pI] = wI(II.achievements[pI], LI)), eI.push(...JI)
        }
        if (eI.length > 0) {
          const JI = `Invalid achievement set "${II.scope}":\n${eI.join("\n")}`;
          0, console.error(JI)
        }
        return {
          scope: II.scope,
          games: II.games,
          earnIn: null !== (MI = II.earnIn) && void 0 !== MI ? MI : "publicLobbies",
          seedVersion: null !== (uI = II.seedVersion) && void 0 !== uI ? uI : null,
          killsPerVictim: null !== (xI = II.killsPerVictim) && void 0 !== xI ? xI : 3,
          reward: DI,
          launchedAt: II.launchedAt,
          counters: kI,
          achievements: XI
        }
      }({
        scope: pI.mb,
        games: pI.y,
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
      uI = [{
        set: MI
      }],
      xI = uI.map((II => {
        let {
          set: JI
        } = II;
        return JI.scope
      }));

    function kI(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const rI = null === (iI = uI.find((JI => JI.set.scope === II))) || void 0 === iI ? void 0 : iI.set;
      return void 0 !== rI && Object.hasOwn("achievement" === pI ? rI.achievements : rI.counters, JI)
    }
  },
  38372: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      c: () => EI,
      g: () => wI,
      i: () => mI
    });
    var pI = iI(2143),
      rI = iI(4572);

    function mI(II) {
      return null !== function(II) {
        return (0, pI.e)(II)
      }(II)
    }

    function EI(II, JI) {
      return mI(JI) ? (0, rI.ib)(II) : 0
    }

    function gI(II, JI, iI) {
      return null !== JI || EI(II, iI) > 0
    }

    function wI(II) {
      let JI = null;
      for (const {
          startsAtMs: iI,
          endsAtMs: rI
        }
        of pI.m)
        for (const pI of [iI, rI]) pI > II && (null === JI || pI < JI) && (JI = pI);
      return JI
    }
  },
  38357: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => wI
    });
    var pI = iI(4566),
      rI = iI(4572),
      mI = iI(38364),
      EI = iI(38372);
    class gI {
      constructor(II) {
        this.sets = II, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const JI = II.filter((II => II.games === rI.y));
        if (1 !== JI.length) throw new Error(`Expected one global achievement set, got ${JI.length}`);
        this.globalSet = JI[0];
        for (const iI of II) this.add(iI);
        for (const iI of this.setsByGame.values()) iI.sort(((II, JI) => II.games.length - JI.games.length))
      }
      add(II) {
        if (this.setByScope.has(II.scope) || (0, pI.i)(II.scope)) throw new Error(`Achievement set scope ${II.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(II.scope, II), II.games !== rI.y)
          for (const iI of II.games) {
            var JI;
            const pI = null !== (JI = this.setsByGame.get(iI)) && void 0 !== JI ? JI : [];
            pI.push(II), this.setsByGame.set(iI, pI)
          }
      }
      getAchievementSet(II) {
        var JI;
        return null !== (JI = this.setByScope.get(II)) && void 0 !== JI ? JI : null
      }
      getAchievementSetsForGame(II) {
        var JI;
        return null !== (JI = this.setsByGame.get(II)) && void 0 !== JI ? JI : []
      }
      getModeKey(II) {
        var JI, iI;
        return null !== (JI = null === (iI = this.getAchievementSetsForGame(II)[0]) || void 0 === iI ? void 0 : iI.scope) && void 0 !== JI ? JI : II
      }
      getDefinition(II) {
        const JI = (0, pI.j)(II),
          iI = JI && this.getAchievementSet(JI.scope);
        return iI && Object.hasOwn(iI.achievements, JI.name) ? iI.achievements[JI.name] : null
      }
      getReward(II) {
        const JI = (0, pI.j)(II),
          iI = JI && this.getAchievementSet(JI.scope);
        return iI ? (0, rI.$)(iI, JI.name) : null
      }
      givesClaimAt(II, JI) {
        const iI = this.getDefinition(II);
        return null !== iI && (0, EI.b)(iI, this.getReward(II), JI)
      }
      isClaimableIn(II, JI) {
        var iI;
        if (null === this.getReward(II)) return !0;
        const rI = null === (iI = (0, pI.j)(II)) || void 0 === iI ? void 0 : iI.scope;
        return void 0 !== rI && JI.includes(rI)
      }
      getKnownKeys(II) {
        return II.filter((II => null !== this.getDefinition(II)))
      }
    }
    const wI = new gI(mI.d.map((II => {
      let {
        set: JI
      } = II;
      return JI
    })).sort(((II, JI) => Number(JI.games === rI.y) - Number(II.games === rI.y) || (II.scope < JI.scope ? -1 : II.scope > JI.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);