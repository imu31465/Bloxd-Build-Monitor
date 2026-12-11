export const id = 288;
export const ids = [288];
export const modules = {
  40221: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      e: () => hx,
      g: () => px
    });
    var Kx = Hx(4202);

    function rx(xx) {
      return Number.isInteger(xx) && xx > 0 && xx <= Kx.q
    }

    function vx(xx, Ex, Hx, vx) {
      const fx = (0, Kx.ob)(Ex);
      return void 0 === Ex.reward || vx && rx(Ex.reward) || fx.push(`reward must be an integer 1-${Kx.q}, in a set with a reward`), (0, Kx.jb)(xx) || fx.push(`id must match ${Kx.h} and not be a prototype key`), Ex.progress && (Object.hasOwn(Hx, Ex.progress.counter) || fx.push(`progress counter "${Ex.progress.counter}" is not declared`), (0, Kx.nb)(Ex.progress.target, Kx.C) || fx.push(`progress target must be an integer ${Kx.C}-${Kx.n}`)), void 0 === Ex.xp || Number.isInteger(Ex.xp) && Ex.xp > 0 && Ex.xp <= Kx.u || fx.push(`xp must be an integer 1-${Kx.u}`), void 0 === Ex.category || Kx.b.includes(Ex.category) || fx.push(`category must be one of ${Kx.b.join(", ")}`), void 0 !== Ex.addedAt && Number.isNaN(Date.parse(Ex.addedAt)) && fx.push("addedAt must be an ISO date"), ox(Ex.retiresAt) || fx.push(Bx), fx.map((Ex => `${xx}: ${Ex}`))
    }
    const Bx = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function ox(xx) {
      return void 0 === xx || /(Z|[+-]\d\d:\d\d)$/.test(xx) && !Number.isNaN(Date.parse(xx))
    }

    function fx(xx, Ex) {
      return void 0 === Ex || void 0 !== xx.retiresAt && Date.parse(xx.retiresAt) <= Date.parse(Ex) ? xx : {
        ...xx,
        retiresAt: Ex
      }
    }
    const cx = function(xx) {
        var Ex, Hx, cx, Tx, px;
        const hx = null !== (Ex = xx.counters) && void 0 !== Ex ? Ex : {},
          Px = function(xx) {
            const Ex = [],
              Hx = xx.scope === Kx.eb;
            (0, Kx.jb)(xx.scope) || Ex.push(`scope must match ${Kx.h} and not be a prototype key`), Hx !== (xx.games === Kx.w) ? Ex.push(`games is "${Kx.w}" exactly for the ${Kx.eb} set`) : 0 === xx.games.length && Ex.push("games must list at least one analytics id"), Number.isNaN(Date.parse(xx.launchedAt)) && Ex.push("launchedAt must be an ISO date"), ox(xx.retiresAt) || Ex.push(Bx), void 0 === xx.killsPerVictim || Number.isInteger(xx.killsPerVictim) && xx.killsPerVictim > 0 || Ex.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: rx = null
            } = xx;
            null === rx || Number.isInteger(rx) && rx > 0 || Ex.push("seedVersion must be a positive integer");
            for (const vx in xx.counters) {
              (0, Kx.jb)(vx) || Ex.push(`counter ${vx} must match ${Kx.h} and not be a prototype key`);
              const {
                kind: rx = "sum",
                mirrorsStat: Bx,
                mirrorsMatch: ox,
                maxPerMinute: fx,
                counts: cx,
                skipsCreative: Tx,
                showsMaxPerMinute: px
              } = xx.counters[vx];
              Tx && !Hx && Ex.push(`counter ${vx}: only the ${Kx.eb} set's counters skip creative (achievementsPlugin)`), "derived" !== rx || Hx && Kx.z.includes(vx) || Ex.push(`counter ${vx}: only the ${Kx.eb} set has derived counters, named ${Kx.z.join(", ")}`), void 0 === Bx || !Hx && "derived" !== rx && 0 !== Bx.length || Ex.push(`counter ${vx}: only a game set's stored counters mirror a stat`), void 0 === ox || !Hx && "sum" === rx && "won" === ox === ("matchResults" === cx) || Ex.push(`counter ${vx}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === fx ? Hx && "sum" === rx : "sum" !== rx || !(Number.isInteger(fx) && fx > 0)) && Ex.push(`counter ${vx}: the ${Kx.eb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), px && void 0 === fx && Ex.push(`counter ${vx}: only a counter with a maxPerMinute shows it`), void 0 !== cx && "sum" !== rx && Ex.push(`counter ${vx}: only a "sum" counter counts events`)
            }
            return Ex
          }(xx),
          Zx = null !== (Hx = xx.reward) && void 0 !== Hx ? Hx : null,
          jx = Zx && function(xx, Ex) {
            return !Ex && Kx.t.includes(xx.currency) && Kx.d.every((Ex => {
              var Hx;
              return rx(null === (Hx = xx.byDifficulty) || void 0 === Hx ? void 0 : Hx[Ex])
            }))
          }(Zx, xx.scope === Kx.eb) ? Zx : null;
        null !== Zx && null === jx && Px.push(`reward: only a game set pays one, in a known currency, an integer 1-${Kx.q} for each difficulty`);
        const Yx = ox(xx.retiresAt) ? xx.retiresAt : void 0,
          Sx = {};
        for (const Kx in xx.achievements) {
          const Ex = vx(Kx, xx.achievements[Kx], hx, null !== Zx);
          0 === Ex.length && (Sx[Kx] = fx(xx.achievements[Kx], Yx)), Px.push(...Ex)
        }
        if (Px.length > 0) {
          const Ex = `Invalid achievement set "${xx.scope}":\n${Px.join("\n")}`;
          0, console.error(Ex)
        }
        return {
          scope: xx.scope,
          games: xx.games,
          earnIn: null !== (cx = xx.earnIn) && void 0 !== cx ? cx : "publicLobbies",
          seedVersion: null !== (Tx = xx.seedVersion) && void 0 !== Tx ? Tx : null,
          killsPerVictim: null !== (px = xx.killsPerVictim) && void 0 !== px ? px : 3,
          reward: jx,
          launchedAt: xx.launchedAt,
          counters: hx,
          achievements: Sx
        }
      }({
        scope: Kx.eb,
        games: Kx.w,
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
      Tx = [{
        set: cx
      }],
      px = Tx.map((xx => {
        let {
          set: Ex
        } = xx;
        return Ex.scope
      }));

    function hx(xx, Ex) {
      var Hx;
      let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const rx = null === (Hx = Tx.find((Ex => Ex.set.scope === xx))) || void 0 === Hx ? void 0 : Hx.set;
      return void 0 !== rx && Object.hasOwn("achievement" === Kx ? rx.achievements : rx.counters, Ex)
    }
  },
  40244: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      f: () => Zx,
      i: () => px
    });
    var Kx = Hx(37593);
    const rx = !1,
      vx = 12e3,
      Bx = 101,
      ox = Kx.c,
      fx = (() => {
        const xx = (vx / 1e3) ** (1 / (Bx - 2)),
          Ex = 1e3 / ox,
          Hx = [0, 0];
        for (let Kx = 2; Kx <= Bx; Kx++) Hx.push(Hx[Kx - 1] + Math.round(Ex * xx ** (Kx - 2)) * ox);
        return Hx
      })();

    function cx(xx) {
      return xx < Bx ? fx[xx + 1] - fx[xx] : vx
    }

    function Tx(xx) {
      return xx <= Bx ? fx[Math.max(xx, 1)] : fx[Bx] + (xx - Bx) * vx
    }

    function px(xx) {
      let Ex;
      if (xx >= fx[Bx]) Ex = Bx + Math.floor((xx - fx[Bx]) / vx);
      else
        for (Ex = 1; fx[Ex + 1] <= xx;) Ex++;
      return {
        level: Ex,
        xpIntoLevel: xx - Tx(Ex),
        xpForNextLevel: cx(Ex)
      }
    }
    const hx = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Px = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Zx(xx) {
      return Px[function(xx) {
        var Ex;
        return (null !== (Ex = hx.findLast((Ex => {
          let [, Hx] = Ex;
          return xx >= Hx
        }))) && void 0 !== Ex ? Ex : hx[0])[0]
      }(xx)]
    }
  },
  40228: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      f: () => ox,
      h: () => hx,
      l: () => cx,
      p: () => Px
    });
    var Kx = Hx(142),
      rx = Hx(4199),
      vx = Hx(4202),
      Bx = Hx(4196);
    const ox = 3,
      fx = 64,
      cx = 20,
      Tx = 64,
      px = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function hx() {
      return {
        unlocks: (0, Kx.f)(),
        claims: (0, Kx.f)(),
        counters: (0, Kx.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Kx.f)(),
        companions: (0, Kx.f)(),
        announcedOutOfGame: [],
        schema: px,
        unknownFields: (0, Kx.f)()
      }
    }

    function Px(xx) {
      const Ex = new Set(xx.filter((xx => {
          var Ex;
          return "string" === typeof xx && (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === vx.eb
        }))),
        Hx = Bx.c.filter((xx => Ex.has(xx)));
      return [...new Set([...Hx, ...Ex])].slice(0, Tx)
    }
  },
  40217: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      c: () => ox
    });
    var Kx = Hx(4199),
      rx = Hx(4202),
      vx = Hx(40221);
    class Bx {
      constructor(xx) {
        this.sets = xx, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Ex = xx.filter((xx => xx.games === rx.w));
        if (1 !== Ex.length) throw new Error(`Expected one global achievement set, got ${Ex.length}`);
        this.globalSet = Ex[0];
        for (const Hx of xx) this.add(Hx);
        for (const Hx of this.setsByGame.values()) Hx.sort(((xx, Ex) => xx.games.length - Ex.games.length))
      }
      add(xx) {
        if (this.setByScope.has(xx.scope) || (0, Kx.g)(xx.scope)) throw new Error(`Achievement set scope ${xx.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(xx.scope, xx), xx.games !== rx.w)
          for (const Hx of xx.games) {
            var Ex;
            const Kx = null !== (Ex = this.setsByGame.get(Hx)) && void 0 !== Ex ? Ex : [];
            Kx.push(xx), this.setsByGame.set(Hx, Kx)
          }
      }
      getAchievementSet(xx) {
        var Ex;
        return null !== (Ex = this.setByScope.get(xx)) && void 0 !== Ex ? Ex : null
      }
      getAchievementSetsForGame(xx) {
        var Ex;
        return null !== (Ex = this.setsByGame.get(xx)) && void 0 !== Ex ? Ex : []
      }
      getModeKey(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.getAchievementSetsForGame(xx)[0]) || void 0 === Hx ? void 0 : Hx.scope) && void 0 !== Ex ? Ex : xx
      }
      getDefinition(xx) {
        const Ex = (0, Kx.i)(xx),
          Hx = Ex && this.getAchievementSet(Ex.scope);
        return Hx && Object.hasOwn(Hx.achievements, Ex.name) ? Hx.achievements[Ex.name] : null
      }
      getReward(xx) {
        const Ex = (0, Kx.i)(xx),
          Hx = Ex && this.getAchievementSet(Ex.scope);
        return Hx ? (0, rx.V)(Hx, Ex.name) : null
      }
      isClaimableIn(xx, Ex) {
        var Hx;
        if (null === this.getReward(xx)) return !0;
        const rx = null === (Hx = (0, Kx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
        return void 0 !== rx && Ex.includes(rx)
      }
      getKnownKeys(xx) {
        return xx.filter((xx => null !== this.getDefinition(xx)))
      }
    }
    const ox = new Bx(vx.b.map((xx => {
      let {
        set: Ex
      } = xx;
      return Ex
    })).sort(((xx, Ex) => Number(Ex.games === rx.w) - Number(xx.games === rx.w) || (xx.scope < Ex.scope ? -1 : xx.scope > Ex.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);