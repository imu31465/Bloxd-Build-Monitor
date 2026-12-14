export const id = 303;
export const ids = [303];
export const modules = {
  41069: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      f: () => bp,
      i: () => lp
    });
    var Zp = gp(4406);

    function Tp(pp) {
      return Number.isInteger(pp) && pp > 0 && pp <= Zp.r
    }

    function zp(pp, op, gp, zp) {
      const ap = (0, Zp.vb)(op);
      return void 0 === op.reward || zp && Tp(op.reward) || ap.push(`reward must be an integer 1-${Zp.r}, in a set with a reward`), (0, Zp.ob)(pp) || ap.push(`id must match ${Zp.f} and not be a prototype key`), op.progress && (Object.hasOwn(gp, op.progress.counter) || ap.push(`progress counter "${op.progress.counter}" is not declared`), (0, Zp.sb)(op.progress.target, Zp.G) || ap.push(`progress target must be an integer ${Zp.G}-${Zp.p}`)), void 0 === op.xp || Number.isInteger(op.xp) && op.xp > 0 && op.xp <= Zp.x || ap.push(`xp must be an integer 1-${Zp.x}`), void 0 === op.category || Zp.b.includes(op.category) || ap.push(`category must be one of ${Zp.b.join(", ")}`), void 0 !== op.addedAt && Number.isNaN(Date.parse(op.addedAt)) && ap.push("addedAt must be an ISO date"), Dp(op.retiresAt) || ap.push(Op), ap.map((op => `${pp}: ${op}`))
    }
    const Op = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Dp(pp) {
      return void 0 === pp || /(Z|[+-]\d\d:\d\d)$/.test(pp) && !Number.isNaN(Date.parse(pp))
    }

    function ap(pp, op) {
      return void 0 === op || void 0 !== pp.retiresAt && Date.parse(pp.retiresAt) <= Date.parse(op) ? pp : {
        ...pp,
        retiresAt: op
      }
    }
    const Bp = function(pp) {
        var op, gp, Bp, Ip, lp;
        const bp = null !== (op = pp.counters) && void 0 !== op ? op : {},
          jp = function(pp) {
            const op = [],
              gp = pp.scope === Zp.kb;
            (0, Zp.ob)(pp.scope) || op.push(`scope must match ${Zp.f} and not be a prototype key`), gp !== (pp.games === Zp.B) ? op.push(`games is "${Zp.B}" exactly for the ${Zp.kb} set`) : 0 === pp.games.length && op.push("games must list at least one analytics id"), Number.isNaN(Date.parse(pp.launchedAt)) && op.push("launchedAt must be an ISO date"), Dp(pp.retiresAt) || op.push(Op), void 0 === pp.killsPerVictim || Number.isInteger(pp.killsPerVictim) && pp.killsPerVictim > 0 || op.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Tp = null
            } = pp;
            null === Tp || Number.isInteger(Tp) && Tp > 0 || op.push("seedVersion must be a positive integer");
            for (const zp in pp.counters) {
              (0, Zp.ob)(zp) || op.push(`counter ${zp} must match ${Zp.f} and not be a prototype key`);
              const {
                kind: Tp = "sum",
                mirrorsStat: Op,
                mirrorsMatch: Dp,
                maxPerMinute: ap,
                counts: Bp,
                skipsCreative: Ip,
                showsMaxPerMinute: lp
              } = pp.counters[zp];
              Ip && !gp && op.push(`counter ${zp}: only the ${Zp.kb} set's counters skip creative (achievementsPlugin)`), "derived" !== Tp || gp && Zp.E.includes(zp) || op.push(`counter ${zp}: only the ${Zp.kb} set has derived counters, named ${Zp.E.join(", ")}`), void 0 === Op || !gp && "derived" !== Tp && 0 !== Op.length || op.push(`counter ${zp}: only a game set's stored counters mirror a stat`), void 0 === Dp || !gp && "sum" === Tp && "won" === Dp === ("matchResults" === Bp) || op.push(`counter ${zp}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === ap ? gp && "sum" === Tp : "sum" !== Tp || !(Number.isInteger(ap) && ap > 0)) && op.push(`counter ${zp}: the ${Zp.kb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), lp && void 0 === ap && op.push(`counter ${zp}: only a counter with a maxPerMinute shows it`), void 0 !== Bp && "sum" !== Tp && op.push(`counter ${zp}: only a "sum" counter counts events`)
            }
            return op
          }(pp),
          qp = null !== (gp = pp.reward) && void 0 !== gp ? gp : null,
          Cp = qp && function(pp, op) {
            return !op && Zp.v.includes(pp.currency) && Zp.c.every((op => {
              var gp;
              return Tp(null === (gp = pp.byDifficulty) || void 0 === gp ? void 0 : gp[op])
            }))
          }(qp, pp.scope === Zp.kb) ? qp : null;
        null !== qp && null === Cp && jp.push(`reward: only a game set pays one, in a known currency, an integer 1-${Zp.r} for each difficulty`);
        const ip = Dp(pp.retiresAt) ? pp.retiresAt : void 0,
          Up = {};
        for (const Zp in pp.achievements) {
          const op = zp(Zp, pp.achievements[Zp], bp, null !== qp);
          0 === op.length && (Up[Zp] = ap(pp.achievements[Zp], ip)), jp.push(...op)
        }
        if (jp.length > 0) {
          const op = `Invalid achievement set "${pp.scope}":\n${jp.join("\n")}`;
          0, console.error(op)
        }
        return {
          scope: pp.scope,
          games: pp.games,
          earnIn: null !== (Bp = pp.earnIn) && void 0 !== Bp ? Bp : "publicLobbies",
          seedVersion: null !== (Ip = pp.seedVersion) && void 0 !== Ip ? Ip : null,
          killsPerVictim: null !== (lp = pp.killsPerVictim) && void 0 !== lp ? lp : 3,
          reward: Cp,
          launchedAt: pp.launchedAt,
          counters: bp,
          achievements: Up
        }
      }({
        scope: Zp.kb,
        games: Zp.B,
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
      Ip = [{
        set: Bp
      }],
      lp = Ip.map((pp => {
        let {
          set: op
        } = pp;
        return op.scope
      }));

    function bp(pp, op) {
      var gp;
      let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Tp = null === (gp = Ip.find((op => op.set.scope === pp))) || void 0 === gp ? void 0 : gp.set;
      return void 0 !== Tp && Object.hasOwn("achievement" === Zp ? Tp.achievements : Tp.counters, op)
    }
  },
  41099: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => qp,
      g: () => lp
    });
    var Zp = gp(38460);
    const Tp = !1,
      zp = 12e3,
      Op = 101,
      Dp = Zp.c,
      ap = (() => {
        const pp = (zp / 1e3) ** (1 / (Op - 2)),
          op = 1e3 / Dp,
          gp = [0, 0];
        for (let Zp = 2; Zp <= Op; Zp++) gp.push(gp[Zp - 1] + Math.round(op * pp ** (Zp - 2)) * Dp);
        return gp
      })();

    function Bp(pp) {
      return pp < Op ? ap[pp + 1] - ap[pp] : zp
    }

    function Ip(pp) {
      return pp <= Op ? ap[Math.max(pp, 1)] : ap[Op] + (pp - Op) * zp
    }

    function lp(pp) {
      let op;
      if (pp >= ap[Op]) op = Op + Math.floor((pp - ap[Op]) / zp);
      else
        for (op = 1; ap[op + 1] <= pp;) op++;
      return {
        level: op,
        xpIntoLevel: pp - Ip(op),
        xpForNextLevel: Bp(op)
      }
    }
    const bp = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      jp = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function qp(pp) {
      return jp[function(pp) {
        var op;
        return (null !== (op = bp.findLast((op => {
          let [, gp] = op;
          return pp >= gp
        }))) && void 0 !== op ? op : bp[0])[0]
      }(pp)]
    }
  },
  41080: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Dp,
      i: () => bp,
      j: () => Bp,
      m: () => jp
    });
    var Zp = gp(133),
      Tp = gp(4400),
      zp = gp(4406),
      Op = gp(4396);
    const Dp = 3,
      ap = 64,
      Bp = 20,
      Ip = 64,
      lp = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function bp() {
      return {
        unlocks: (0, Zp.i)(),
        claims: (0, Zp.i)(),
        counters: (0, Zp.i)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Zp.i)(),
        companions: (0, Zp.i)(),
        announcedOutOfGame: [],
        schema: lp,
        unknownFields: (0, Zp.i)()
      }
    }

    function jp(pp) {
      const op = new Set(pp.filter((pp => {
          var op;
          return "string" === typeof pp && (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === zp.kb
        }))),
        gp = Op.g.filter((pp => op.has(pp)));
      return [...new Set([...gp, ...op])].slice(0, Ip)
    }
  },
  41060: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      f: () => Dp
    });
    var Zp = gp(4400),
      Tp = gp(4406),
      zp = gp(41069);
    class Op {
      constructor(pp) {
        this.sets = pp, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const op = pp.filter((pp => pp.games === Tp.B));
        if (1 !== op.length) throw new Error(`Expected one global achievement set, got ${op.length}`);
        this.globalSet = op[0];
        for (const gp of pp) this.add(gp);
        for (const gp of this.setsByGame.values()) gp.sort(((pp, op) => pp.games.length - op.games.length))
      }
      add(pp) {
        if (this.setByScope.has(pp.scope) || (0, Zp.k)(pp.scope)) throw new Error(`Achievement set scope ${pp.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(pp.scope, pp), pp.games !== Tp.B)
          for (const gp of pp.games) {
            var op;
            const Zp = null !== (op = this.setsByGame.get(gp)) && void 0 !== op ? op : [];
            Zp.push(pp), this.setsByGame.set(gp, Zp)
          }
      }
      getAchievementSet(pp) {
        var op;
        return null !== (op = this.setByScope.get(pp)) && void 0 !== op ? op : null
      }
      getAchievementSetsForGame(pp) {
        var op;
        return null !== (op = this.setsByGame.get(pp)) && void 0 !== op ? op : []
      }
      getModeKey(pp) {
        var op, gp;
        return null !== (op = null === (gp = this.getAchievementSetsForGame(pp)[0]) || void 0 === gp ? void 0 : gp.scope) && void 0 !== op ? op : pp
      }
      getDefinition(pp) {
        const op = (0, Zp.o)(pp),
          gp = op && this.getAchievementSet(op.scope);
        return gp && Object.hasOwn(gp.achievements, op.name) ? gp.achievements[op.name] : null
      }
      getReward(pp) {
        const op = (0, Zp.o)(pp),
          gp = op && this.getAchievementSet(op.scope);
        return gp ? (0, Tp.Y)(gp, op.name) : null
      }
      isClaimableIn(pp, op) {
        var gp;
        if (null === this.getReward(pp)) return !0;
        const Tp = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.scope;
        return void 0 !== Tp && op.includes(Tp)
      }
      getKnownKeys(pp) {
        return pp.filter((pp => null !== this.getDefinition(pp)))
      }
    }
    const Dp = new Op(zp.d.map((pp => {
      let {
        set: op
      } = pp;
      return op
    })).sort(((pp, op) => Number(op.games === Tp.B) - Number(pp.games === Tp.B) || (pp.scope < op.scope ? -1 : pp.scope > op.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);