export const id = 287;
export const ids = [287];
export const modules = {
  40112: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => Ps,
      h: () => Us
    });
    var us = Gs(4087);

    function ns(ss) {
      return Number.isInteger(ss) && ss > 0 && ss <= us.r
    }

    function cs(ss, ws, Gs, cs) {
      const bs = (0, us.lb)(ws);
      return void 0 === ws.reward || cs && ns(ws.reward) || bs.push(`reward must be an integer 1-${us.r}, in a set with a reward`), (0, us.jb)(ss) || bs.push(`id must match ${us.h} and not be a prototype key`), ws.progress && (Object.hasOwn(Gs, ws.progress.counter) || bs.push(`progress counter "${ws.progress.counter}" is not declared`), (0, us.kb)(ws.progress.target, us.z) || bs.push(`progress target must be an integer ${us.z}-${us.q}`)), void 0 === ws.xp || Number.isInteger(ws.xp) && ws.xp > 0 && ws.xp <= us.u || bs.push(`xp must be an integer 1-${us.u}`), void 0 === ws.category || us.e.includes(ws.category) || bs.push(`category must be one of ${us.e.join(", ")}`), void 0 !== ws.addedAt && Number.isNaN(Date.parse(ws.addedAt)) && bs.push("addedAt must be an ISO date"), Ks(ws.retiresAt) || bs.push(Es), bs.map((ws => `${ss}: ${ws}`))
    }
    const Es = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Ks(ss) {
      return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
    }

    function bs(ss, ws) {
      return void 0 === ws || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(ws) ? ss : {
        ...ss,
        retiresAt: ws
      }
    }
    const os = function(ss) {
        var ws, Gs, os, Zs, Us;
        const Ps = null !== (ws = ss.counters) && void 0 !== ws ? ws : {},
          xs = function(ss) {
            const ws = [],
              Gs = ss.scope === us.db;
            (0, us.jb)(ss.scope) || ws.push(`scope must match ${us.h} and not be a prototype key`), Gs !== (ss.games === us.v) ? ws.push(`games is "${us.v}" exactly for the ${us.db} set`) : 0 === ss.games.length && ws.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ss.launchedAt)) && ws.push("launchedAt must be an ISO date"), Ks(ss.retiresAt) || ws.push(Es), void 0 === ss.killsPerVictim || Number.isInteger(ss.killsPerVictim) && ss.killsPerVictim > 0 || ws.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: ns = null
            } = ss;
            null === ns || Number.isInteger(ns) && ns > 0 || ws.push("seedVersion must be a positive integer");
            for (const cs in ss.counters) {
              (0, us.jb)(cs) || ws.push(`counter ${cs} must match ${us.h} and not be a prototype key`);
              const {
                kind: ns = "sum",
                mirrorsStat: Es,
                mirrorsMatch: Ks,
                maxPerMinute: bs,
                counts: os,
                skipsCreative: Zs,
                showsMaxPerMinute: Us
              } = ss.counters[cs];
              Zs && !Gs && ws.push(`counter ${cs}: only the ${us.db} set's counters skip creative (achievementsPlugin)`), "derived" !== ns || Gs && us.w.includes(cs) || ws.push(`counter ${cs}: only the ${us.db} set has derived counters, named ${us.w.join(", ")}`), void 0 === Es || !Gs && "derived" !== ns && 0 !== Es.length || ws.push(`counter ${cs}: only a game set's stored counters mirror a stat`), void 0 === Ks || !Gs && "sum" === ns && "won" === Ks === ("matchResults" === os) || ws.push(`counter ${cs}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === bs ? Gs && "sum" === ns : "sum" !== ns || !(Number.isInteger(bs) && bs > 0)) && ws.push(`counter ${cs}: the ${us.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), Us && void 0 === bs && ws.push(`counter ${cs}: only a counter with a maxPerMinute shows it`), void 0 !== os && "sum" !== ns && ws.push(`counter ${cs}: only a "sum" counter counts events`)
            }
            return ws
          }(ss),
          qs = null !== (Gs = ss.reward) && void 0 !== Gs ? Gs : null,
          ks = qs && function(ss, ws) {
            return !ws && us.t.includes(ss.currency) && us.g.every((ws => {
              var Gs;
              return ns(null === (Gs = ss.byDifficulty) || void 0 === Gs ? void 0 : Gs[ws])
            }))
          }(qs, ss.scope === us.db) ? qs : null;
        null !== qs && null === ks && xs.push(`reward: only a game set pays one, in a known currency, an integer 1-${us.r} for each difficulty`);
        const Qs = Ks(ss.retiresAt) ? ss.retiresAt : void 0,
          Ms = {};
        for (const us in ss.achievements) {
          const ws = cs(us, ss.achievements[us], Ps, null !== qs);
          0 === ws.length && (Ms[us] = bs(ss.achievements[us], Qs)), xs.push(...ws)
        }
        if (xs.length > 0) {
          const ws = `Invalid achievement set "${ss.scope}":\n${xs.join("\n")}`;
          0, console.error(ws)
        }
        return {
          scope: ss.scope,
          games: ss.games,
          earnIn: null !== (os = ss.earnIn) && void 0 !== os ? os : "publicLobbies",
          seedVersion: null !== (Zs = ss.seedVersion) && void 0 !== Zs ? Zs : null,
          killsPerVictim: null !== (Us = ss.killsPerVictim) && void 0 !== Us ? Us : 3,
          reward: ks,
          launchedAt: ss.launchedAt,
          counters: Ps,
          achievements: Ms
        }
      }({
        scope: us.db,
        games: us.v,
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
      Zs = [{
        set: os
      }],
      Us = Zs.map((ss => {
        let {
          set: ws
        } = ss;
        return ws.scope
      }));

    function Ps(ss, ws) {
      var Gs;
      let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const ns = null === (Gs = Zs.find((ws => ws.set.scope === ss))) || void 0 === Gs ? void 0 : Gs.set;
      return void 0 !== ns && Object.hasOwn("achievement" === us ? ns.achievements : ns.counters, ws)
    }
  },
  40134: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      d: () => qs,
      e: () => Us
    });
    var us = Gs(37437);
    const ns = !1,
      cs = 12e3,
      Es = 101,
      Ks = us.d,
      bs = (() => {
        const ss = (cs / 1e3) ** (1 / (Es - 2)),
          ws = 1e3 / Ks,
          Gs = [0, 0];
        for (let us = 2; us <= Es; us++) Gs.push(Gs[us - 1] + Math.round(ws * ss ** (us - 2)) * Ks);
        return Gs
      })();

    function os(ss) {
      return ss < Es ? bs[ss + 1] - bs[ss] : cs
    }

    function Zs(ss) {
      return ss <= Es ? bs[Math.max(ss, 1)] : bs[Es] + (ss - Es) * cs
    }

    function Us(ss) {
      let ws;
      if (ss >= bs[Es]) ws = Es + Math.floor((ss - bs[Es]) / cs);
      else
        for (ws = 1; bs[ws + 1] <= ss;) ws++;
      return {
        level: ws,
        xpIntoLevel: ss - Zs(ws),
        xpForNextLevel: os(ws)
      }
    }
    const Ps = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      xs = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function qs(ss) {
      return xs[function(ss) {
        var ws;
        return (null !== (ws = Ps.findLast((ws => {
          let [, Gs] = ws;
          return ss >= Gs
        }))) && void 0 !== ws ? ws : Ps[0])[0]
      }(ss)]
    }
  },
  40124: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => Ks,
      j: () => Ps,
      l: () => os,
      m: () => xs
    });
    var us = Gs(129),
      ns = Gs(4079),
      cs = Gs(4087),
      Es = Gs(4077);
    const Ks = 3,
      bs = 64,
      os = 20,
      Zs = 64,
      Us = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Ps() {
      return {
        unlocks: (0, us.h)(),
        claims: (0, us.h)(),
        counters: (0, us.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, us.h)(),
        companions: (0, us.h)(),
        announcedOutOfGame: [],
        schema: Us,
        unknownFields: (0, us.h)()
      }
    }

    function xs(ss) {
      const ws = new Set(ss.filter((ss => {
          var ws;
          return "string" === typeof ss && (null === (ws = (0, ns.n)(ss)) || void 0 === ws ? void 0 : ws.scope) === cs.db
        }))),
        Gs = Es.f.filter((ss => ws.has(ss)));
      return [...new Set([...Gs, ...ws])].slice(0, Zs)
    }
  },
  40108: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => Ks
    });
    var us = Gs(4079),
      ns = Gs(4087),
      cs = Gs(40112);
    class Es {
      constructor(ss) {
        this.sets = ss, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const ws = ss.filter((ss => ss.games === ns.v));
        if (1 !== ws.length) throw new Error(`Expected one global achievement set, got ${ws.length}`);
        this.globalSet = ws[0];
        for (const Gs of ss) this.add(Gs);
        for (const Gs of this.setsByGame.values()) Gs.sort(((ss, ws) => ss.games.length - ws.games.length))
      }
      add(ss) {
        if (this.setByScope.has(ss.scope) || (0, us.j)(ss.scope)) throw new Error(`Achievement set scope ${ss.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ss.scope, ss), ss.games !== ns.v)
          for (const Gs of ss.games) {
            var ws;
            const us = null !== (ws = this.setsByGame.get(Gs)) && void 0 !== ws ? ws : [];
            us.push(ss), this.setsByGame.set(Gs, us)
          }
      }
      getAchievementSet(ss) {
        var ws;
        return null !== (ws = this.setByScope.get(ss)) && void 0 !== ws ? ws : null
      }
      getAchievementSetsForGame(ss) {
        var ws;
        return null !== (ws = this.setsByGame.get(ss)) && void 0 !== ws ? ws : []
      }
      getModeKey(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.getAchievementSetsForGame(ss)[0]) || void 0 === Gs ? void 0 : Gs.scope) && void 0 !== ws ? ws : ss
      }
      getDefinition(ss) {
        const ws = (0, us.n)(ss),
          Gs = ws && this.getAchievementSet(ws.scope);
        return Gs && Object.hasOwn(Gs.achievements, ws.name) ? Gs.achievements[ws.name] : null
      }
      getReward(ss) {
        const ws = (0, us.n)(ss),
          Gs = ws && this.getAchievementSet(ws.scope);
        return Gs ? (0, ns.V)(Gs, ws.name) : null
      }
      isClaimableIn(ss, ws) {
        var Gs;
        if (null === this.getReward(ss)) return !0;
        const ns = null === (Gs = (0, us.n)(ss)) || void 0 === Gs ? void 0 : Gs.scope;
        return void 0 !== ns && ws.includes(ns)
      }
      getKnownKeys(ss) {
        return ss.filter((ss => null !== this.getDefinition(ss)))
      }
    }
    const Ks = new Es(cs.d.map((ss => {
      let {
        set: ws
      } = ss;
      return ws
    })).sort(((ss, ws) => Number(ws.games === ns.v) - Number(ss.games === ns.v) || (ss.scope < ws.scope ? -1 : ss.scope > ws.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);