export const id = 281;
export const ids = [281];
export const modules = {
  40021: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      c: () => Sr,
      f: () => nr
    });
    var mr = or(4129);

    function xr(rr) {
      return Number.isInteger(rr) && rr > 0 && rr <= mr.p
    }

    function Vr(rr, Wr, or, Vr) {
      const Rr = (0, mr.wb)(Wr);
      return void 0 === Wr.reward || Vr && xr(Wr.reward) || Rr.push(`reward must be an integer 1-${mr.p}, in a set with a reward`), (0, mr.rb)(rr) || Rr.push(`id must match ${mr.f} and not be a prototype key`), Wr.progress && (Object.hasOwn(or, Wr.progress.counter) || Rr.push(`progress counter "${Wr.progress.counter}" is not declared`), (0, mr.vb)(Wr.progress.target, mr.E) || Rr.push(`progress target must be an integer ${mr.E}-${mr.n}`)), void 0 === Wr.xp || Number.isInteger(Wr.xp) && Wr.xp > 0 && Wr.xp <= mr.x || Rr.push(`xp must be an integer 1-${mr.x}`), void 0 === Wr.category || mr.d.includes(Wr.category) || Rr.push(`category must be one of ${mr.d.join(", ")}`), void 0 !== Wr.addedAt && Number.isNaN(Date.parse(Wr.addedAt)) && Rr.push("addedAt must be an ISO date"), dr(Wr.retiresAt) || Rr.push(Zr), Rr.map((Wr => `${rr}: ${Wr}`))
    }
    const Zr = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function dr(rr) {
      return void 0 === rr || /(Z|[+-]\d\d:\d\d)$/.test(rr) && !Number.isNaN(Date.parse(rr))
    }

    function Rr(rr, Wr) {
      return void 0 === Wr || void 0 !== rr.retiresAt && Date.parse(rr.retiresAt) <= Date.parse(Wr) ? rr : {
        ...rr,
        retiresAt: Wr
      }
    }
    const gr = function(rr) {
        var Wr, or, gr, Xr, nr;
        const Sr = null !== (Wr = rr.counters) && void 0 !== Wr ? Wr : {},
          Er = function(rr) {
            const Wr = [],
              or = rr.scope === mr.lb;
            (0, mr.rb)(rr.scope) || Wr.push(`scope must match ${mr.f} and not be a prototype key`), or !== (rr.games === mr.A) ? Wr.push(`games is "${mr.A}" exactly for the ${mr.lb} set`) : 0 === rr.games.length && Wr.push("games must list at least one analytics id"), Number.isNaN(Date.parse(rr.launchedAt)) && Wr.push("launchedAt must be an ISO date"), dr(rr.retiresAt) || Wr.push(Zr), void 0 === rr.killsPerVictim || Number.isInteger(rr.killsPerVictim) && rr.killsPerVictim > 0 || Wr.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: xr = null
            } = rr;
            null === xr || Number.isInteger(xr) && xr > 0 || Wr.push("seedVersion must be a positive integer");
            for (const Vr in rr.counters) {
              (0, mr.rb)(Vr) || Wr.push(`counter ${Vr} must match ${mr.f} and not be a prototype key`);
              const {
                kind: xr = "sum",
                mirrorsStat: Zr,
                mirrorsMatch: dr,
                maxPerMinute: Rr,
                counts: gr,
                skipsCreative: Xr,
                showsMaxPerMinute: nr
              } = rr.counters[Vr];
              Xr && !or && Wr.push(`counter ${Vr}: only the ${mr.lb} set's counters skip creative (achievementsPlugin)`), "derived" !== xr || or && mr.B.includes(Vr) || Wr.push(`counter ${Vr}: only the ${mr.lb} set has derived counters, named ${mr.B.join(", ")}`), void 0 === Zr || !or && "derived" !== xr && 0 !== Zr.length || Wr.push(`counter ${Vr}: only a game set's stored counters mirror a stat`), void 0 === dr || !or && "sum" === xr && "won" === dr === ("matchResults" === gr) || Wr.push(`counter ${Vr}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Rr ? or && "sum" === xr : "sum" !== xr || !(Number.isInteger(Rr) && Rr > 0)) && Wr.push(`counter ${Vr}: the ${mr.lb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), nr && void 0 === Rr && Wr.push(`counter ${Vr}: only a counter with a maxPerMinute shows it`), void 0 !== gr && "sum" !== xr && Wr.push(`counter ${Vr}: only a "sum" counter counts events`)
            }
            return Wr
          }(rr),
          Br = null !== (or = rr.reward) && void 0 !== or ? or : null,
          Nr = Br && function(rr, Wr) {
            return !Wr && mr.t.includes(rr.currency) && mr.e.every((Wr => {
              var or;
              return xr(null === (or = rr.byDifficulty) || void 0 === or ? void 0 : or[Wr])
            }))
          }(Br, rr.scope === mr.lb) ? Br : null;
        null !== Br && null === Nr && Er.push(`reward: only a game set pays one, in a known currency, an integer 1-${mr.p} for each difficulty`);
        const Ur = dr(rr.retiresAt) ? rr.retiresAt : void 0,
          zr = {};
        for (const mr in rr.achievements) {
          const Wr = Vr(mr, rr.achievements[mr], Sr, null !== Br);
          0 === Wr.length && (zr[mr] = Rr(rr.achievements[mr], Ur)), Er.push(...Wr)
        }
        if (Er.length > 0) {
          const Wr = `Invalid achievement set "${rr.scope}":\n${Er.join("\n")}`;
          0, console.error(Wr)
        }
        return {
          scope: rr.scope,
          games: rr.games,
          earnIn: null !== (gr = rr.earnIn) && void 0 !== gr ? gr : "publicLobbies",
          seedVersion: null !== (Xr = rr.seedVersion) && void 0 !== Xr ? Xr : null,
          killsPerVictim: null !== (nr = rr.killsPerVictim) && void 0 !== nr ? nr : 3,
          reward: Nr,
          launchedAt: rr.launchedAt,
          counters: Sr,
          achievements: zr
        }
      }({
        scope: mr.lb,
        games: mr.A,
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
      Xr = [{
        set: gr
      }],
      nr = Xr.map((rr => {
        let {
          set: Wr
        } = rr;
        return Wr.scope
      }));

    function Sr(rr, Wr) {
      var or;
      let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const xr = null === (or = Xr.find((Wr => Wr.set.scope === rr))) || void 0 === or ? void 0 : or.set;
      return void 0 !== xr && Object.hasOwn("achievement" === mr ? xr.achievements : xr.counters, Wr)
    }
  },
  40043: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      f: () => Br,
      g: () => nr
    });
    var mr = or(37512);
    const xr = !1,
      Vr = 12e3,
      Zr = 101,
      dr = mr.d,
      Rr = (() => {
        const rr = (Vr / 1e3) ** (1 / (Zr - 2)),
          Wr = 1e3 / dr,
          or = [0, 0];
        for (let mr = 2; mr <= Zr; mr++) or.push(or[mr - 1] + Math.round(Wr * rr ** (mr - 2)) * dr);
        return or
      })();

    function gr(rr) {
      return rr < Zr ? Rr[rr + 1] - Rr[rr] : Vr
    }

    function Xr(rr) {
      return rr <= Zr ? Rr[Math.max(rr, 1)] : Rr[Zr] + (rr - Zr) * Vr
    }

    function nr(rr) {
      let Wr;
      if (rr >= Rr[Zr]) Wr = Zr + Math.floor((rr - Rr[Zr]) / Vr);
      else
        for (Wr = 1; Rr[Wr + 1] <= rr;) Wr++;
      return {
        level: Wr,
        xpIntoLevel: rr - Xr(Wr),
        xpForNextLevel: gr(Wr)
      }
    }
    const Sr = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Er = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Br(rr) {
      return Er[function(rr) {
        var Wr;
        return (null !== (Wr = Sr.findLast((Wr => {
          let [, or] = Wr;
          return rr >= or
        }))) && void 0 !== Wr ? Wr : Sr[0])[0]
      }(rr)]
    }
  },
  40032: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      f: () => dr,
      i: () => Sr,
      l: () => gr,
      o: () => Er
    });
    var mr = or(128),
      xr = or(4122),
      Vr = or(4129),
      Zr = or(4119);
    const dr = 3,
      Rr = 64,
      gr = 20,
      Xr = 64,
      nr = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Sr() {
      return {
        unlocks: (0, mr.j)(),
        claims: (0, mr.j)(),
        counters: (0, mr.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, mr.j)(),
        companions: (0, mr.j)(),
        announcedOutOfGame: [],
        schema: nr,
        unknownFields: (0, mr.j)()
      }
    }

    function Er(rr) {
      const Wr = new Set(rr.filter((rr => {
          var Wr;
          return "string" === typeof rr && (null === (Wr = (0, xr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope) === Vr.lb
        }))),
        or = Zr.i.filter((rr => Wr.has(rr)));
      return [...new Set([...or, ...Wr])].slice(0, Xr)
    }
  },
  40019: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => dr
    });
    var mr = or(4122),
      xr = or(4129),
      Vr = or(40021);
    class Zr {
      constructor(rr) {
        this.sets = rr, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Wr = rr.filter((rr => rr.games === xr.A));
        if (1 !== Wr.length) throw new Error(`Expected one global achievement set, got ${Wr.length}`);
        this.globalSet = Wr[0];
        for (const or of rr) this.add(or);
        for (const or of this.setsByGame.values()) or.sort(((rr, Wr) => rr.games.length - Wr.games.length))
      }
      add(rr) {
        if (this.setByScope.has(rr.scope) || (0, mr.j)(rr.scope)) throw new Error(`Achievement set scope ${rr.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(rr.scope, rr), rr.games !== xr.A)
          for (const or of rr.games) {
            var Wr;
            const mr = null !== (Wr = this.setsByGame.get(or)) && void 0 !== Wr ? Wr : [];
            mr.push(rr), this.setsByGame.set(or, mr)
          }
      }
      getAchievementSet(rr) {
        var Wr;
        return null !== (Wr = this.setByScope.get(rr)) && void 0 !== Wr ? Wr : null
      }
      getAchievementSetsForGame(rr) {
        var Wr;
        return null !== (Wr = this.setsByGame.get(rr)) && void 0 !== Wr ? Wr : []
      }
      getModeKey(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.getAchievementSetsForGame(rr)[0]) || void 0 === or ? void 0 : or.scope) && void 0 !== Wr ? Wr : rr
      }
      getDefinition(rr) {
        const Wr = (0, mr.k)(rr),
          or = Wr && this.getAchievementSet(Wr.scope);
        return or && Object.hasOwn(or.achievements, Wr.name) ? or.achievements[Wr.name] : null
      }
      getReward(rr) {
        const Wr = (0, mr.k)(rr),
          or = Wr && this.getAchievementSet(Wr.scope);
        return or ? (0, xr._)(or, Wr.name) : null
      }
      isClaimableIn(rr, Wr) {
        var or;
        if (null === this.getReward(rr)) return !0;
        const xr = null === (or = (0, mr.k)(rr)) || void 0 === or ? void 0 : or.scope;
        return void 0 !== xr && Wr.includes(xr)
      }
      getKnownKeys(rr) {
        return rr.filter((rr => null !== this.getDefinition(rr)))
      }
    }
    const dr = new Zr(Vr.b.map((rr => {
      let {
        set: Wr
      } = rr;
      return Wr
    })).sort(((rr, Wr) => Number(Wr.games === xr.A) - Number(rr.games === xr.A) || (rr.scope < Wr.scope ? -1 : rr.scope > Wr.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);