export const id = 283;
export const ids = [283];
export const modules = {
  39716: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      f: () => ax,
      h: () => sx
    });
    var Zx = gx(39699);

    function Px(xx) {
      return Number.isInteger(xx) && xx > 0 && xx <= Zx.t
    }

    function Ux(xx, px, gx, Ux) {
      const fx = (0, Zx.pb)(px);
      return void 0 === px.reward || Ux && Px(px.reward) || fx.push(`reward must be an integer 1-${Zx.t}, in a set with a reward`), (0, Zx.lb)(xx) || fx.push(`id must match ${Zx.k} and not be a prototype key`), px.progress && (Object.hasOwn(gx, px.progress.counter) || fx.push(`progress counter "${px.progress.counter}" is not declared`), (0, Zx.ob)(px.progress.target, Zx.G) || fx.push(`progress target must be an integer ${Zx.G}-${Zx.p}`)), void 0 === px.xp || Number.isInteger(px.xp) && px.xp > 0 && px.xp <= Zx.y || fx.push(`xp must be an integer 1-${Zx.y}`), void 0 === px.category || Zx.d.includes(px.category) || fx.push(`category must be one of ${Zx.d.join(", ")}`), void 0 !== px.addedAt && Number.isNaN(Date.parse(px.addedAt)) && fx.push("addedAt must be an ISO date"), Fx(px.retiresAt) || fx.push(bx), fx.map((px => `${xx}: ${px}`))
    }
    const bx = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Fx(xx) {
      return void 0 === xx || /(Z|[+-]\d\d:\d\d)$/.test(xx) && !Number.isNaN(Date.parse(xx))
    }

    function fx(xx, px) {
      return void 0 === px || void 0 !== xx.retiresAt && Date.parse(xx.retiresAt) <= Date.parse(px) ? xx : {
        ...xx,
        retiresAt: px
      }
    }
    const zx = function(xx) {
        var px, gx, zx, kx, sx;
        const ax = null !== (px = xx.counters) && void 0 !== px ? px : {},
          wx = function(xx) {
            const px = [],
              gx = xx.scope === Zx.hb;
            (0, Zx.lb)(xx.scope) || px.push(`scope must match ${Zx.k} and not be a prototype key`), gx !== (xx.games === Zx.B) ? px.push(`games is "${Zx.B}" exactly for the ${Zx.hb} set`) : 0 === xx.games.length && px.push("games must list at least one analytics id"), Number.isNaN(Date.parse(xx.launchedAt)) && px.push("launchedAt must be an ISO date"), Fx(xx.retiresAt) || px.push(bx), void 0 === xx.killsPerVictim || Number.isInteger(xx.killsPerVictim) && xx.killsPerVictim > 0 || px.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Px = null
            } = xx;
            null === Px || Number.isInteger(Px) && Px > 0 || px.push("seedVersion must be a positive integer");
            for (const Ux in xx.counters) {
              (0, Zx.lb)(Ux) || px.push(`counter ${Ux} must match ${Zx.k} and not be a prototype key`);
              const {
                kind: Px = "sum",
                mirrorsStat: bx,
                mirrorsMatch: Fx,
                maxPerMinute: fx,
                counts: zx,
                skipsCreative: kx,
                showsMaxPerMinute: sx
              } = xx.counters[Ux];
              kx && !gx && px.push(`counter ${Ux}: only the ${Zx.hb} set's counters skip creative (achievementsPlugin)`), "derived" !== Px || gx && Zx.E.includes(Ux) || px.push(`counter ${Ux}: only the ${Zx.hb} set has derived counters, named ${Zx.E.join(", ")}`), void 0 === bx || !gx && "derived" !== Px && 0 !== bx.length || px.push(`counter ${Ux}: only a game set's stored counters mirror a stat`), void 0 === Fx || !gx && "sum" === Px && "won" === Fx === ("matchResults" === zx) || px.push(`counter ${Ux}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === fx ? gx && "sum" === Px : "sum" !== Px || !(Number.isInteger(fx) && fx > 0)) && px.push(`counter ${Ux}: the ${Zx.hb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), sx && void 0 === fx && px.push(`counter ${Ux}: only a counter with a maxPerMinute shows it`), void 0 !== zx && "sum" !== Px && px.push(`counter ${Ux}: only a "sum" counter counts events`)
            }
            return px
          }(xx),
          Nx = null !== (gx = xx.reward) && void 0 !== gx ? gx : null,
          lx = Nx && function(xx, px) {
            return !px && Zx.x.includes(xx.currency) && Zx.g.every((px => {
              var gx;
              return Px(null === (gx = xx.byDifficulty) || void 0 === gx ? void 0 : gx[px])
            }))
          }(Nx, xx.scope === Zx.hb) ? Nx : null;
        null !== Nx && null === lx && wx.push(`reward: only a game set pays one, in a known currency, an integer 1-${Zx.t} for each difficulty`);
        const Ix = Fx(xx.retiresAt) ? xx.retiresAt : void 0,
          cx = {};
        for (const Zx in xx.achievements) {
          const px = Ux(Zx, xx.achievements[Zx], ax, null !== Nx);
          0 === px.length && (cx[Zx] = fx(xx.achievements[Zx], Ix)), wx.push(...px)
        }
        if (wx.length > 0) {
          const px = `Invalid achievement set "${xx.scope}":\n${wx.join("\n")}`;
          0, console.error(px)
        }
        return {
          scope: xx.scope,
          games: xx.games,
          earnIn: null !== (zx = xx.earnIn) && void 0 !== zx ? zx : "publicLobbies",
          seedVersion: null !== (kx = xx.seedVersion) && void 0 !== kx ? kx : null,
          killsPerVictim: null !== (sx = xx.killsPerVictim) && void 0 !== sx ? sx : 3,
          reward: lx,
          launchedAt: xx.launchedAt,
          counters: ax,
          achievements: cx
        }
      }({
        scope: Zx.hb,
        games: Zx.B,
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
            retiresUnannounced: !0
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
      kx = [{
        set: zx
      }],
      sx = kx.map((xx => {
        let {
          set: px
        } = xx;
        return px.scope
      }));

    function ax(xx, px) {
      var gx;
      let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Px = null === (gx = kx.find((px => px.set.scope === xx))) || void 0 === gx ? void 0 : gx.set;
      return void 0 !== Px && Object.hasOwn("achievement" === Zx ? Px.achievements : Px.counters, px)
    }
  },
  39709: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => Ux,
      g: () => Fx,
      j: () => fx
    });
    var Zx = gx(39699);
    const Px = /^custom_[A-Za-z0-9_-]{21}$/;

    function Ux(xx, px) {
      return `${xx}/${px}`
    }
    const bx = Ux(Zx.hb, Zx.m);

    function Fx(xx) {
      return Px.test(xx)
    }

    function fx(xx) {
      const px = xx.indexOf("/"),
        gx = xx.slice(0, px),
        Px = xx.slice(px + 1);
      return px > 0 && ((0, Zx.lb)(gx) || Fx(gx)) && (0, Zx.lb)(Px) ? {
        scope: gx,
        name: Px
      } : null
    }
  },
  39739: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Nx,
      l: () => sx
    });
    var Zx = gx(37048);
    const Px = !1,
      Ux = 12e3,
      bx = 101,
      Fx = Zx.b,
      fx = (() => {
        const xx = (Ux / 1e3) ** (1 / (bx - 2)),
          px = 1e3 / Fx,
          gx = [0, 0];
        for (let Zx = 2; Zx <= bx; Zx++) gx.push(gx[Zx - 1] + Math.round(px * xx ** (Zx - 2)) * Fx);
        return gx
      })();

    function zx(xx) {
      return xx < bx ? fx[xx + 1] - fx[xx] : Ux
    }

    function kx(xx) {
      return xx <= bx ? fx[Math.max(xx, 1)] : fx[bx] + (xx - bx) * Ux
    }

    function sx(xx) {
      let px;
      if (xx >= fx[bx]) px = bx + Math.floor((xx - fx[bx]) / Ux);
      else
        for (px = 1; fx[px + 1] <= xx;) px++;
      return {
        level: px,
        xpIntoLevel: xx - kx(px),
        xpForNextLevel: zx(px)
      }
    }
    const ax = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      wx = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Nx(xx) {
      return wx[function(xx) {
        var px;
        return (null !== (px = ax.findLast((px => {
          let [, gx] = px;
          return xx >= gx
        }))) && void 0 !== px ? px : ax[0])[0]
      }(xx)]
    }
  },
  39726: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => Fx,
      i: () => ax,
      j: () => zx,
      m: () => wx
    });
    var Zx = gx(142),
      Px = gx(39709),
      Ux = gx(39699),
      bx = gx(39733);
    const Fx = 3,
      fx = 64,
      zx = 20,
      kx = 64,
      sx = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function ax() {
      return {
        unlocks: (0, Zx.h)(),
        claims: (0, Zx.h)(),
        counters: (0, Zx.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Zx.h)(),
        companions: (0, Zx.h)(),
        announcedOutOfGame: [],
        schema: sx,
        unknownFields: (0, Zx.h)()
      }
    }

    function wx(xx) {
      const px = new Set(xx.filter((xx => {
          var px;
          return "string" === typeof xx && (null === (px = (0, Px.j)(xx)) || void 0 === px ? void 0 : px.scope) === Ux.hb
        }))),
        gx = bx.d.filter((xx => px.has(xx)));
      return [...new Set([...gx, ...px])].slice(0, kx)
    }
  },
  39707: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Fx
    });
    var Zx = gx(39709),
      Px = gx(39699),
      Ux = gx(39716);
    class bx {
      constructor(xx) {
        this.sets = xx, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const px = xx.filter((xx => xx.games === Px.B));
        if (1 !== px.length) throw new Error(`Expected one global achievement set, got ${px.length}`);
        this.globalSet = px[0];
        for (const gx of xx) this.add(gx);
        for (const gx of this.setsByGame.values()) gx.sort(((xx, px) => xx.games.length - px.games.length))
      }
      add(xx) {
        if (this.setByScope.has(xx.scope) || (0, Zx.g)(xx.scope)) throw new Error(`Achievement set scope ${xx.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(xx.scope, xx), xx.games !== Px.B)
          for (const gx of xx.games) {
            var px;
            const Zx = null !== (px = this.setsByGame.get(gx)) && void 0 !== px ? px : [];
            Zx.push(xx), this.setsByGame.set(gx, Zx)
          }
      }
      getAchievementSet(xx) {
        var px;
        return null !== (px = this.setByScope.get(xx)) && void 0 !== px ? px : null
      }
      getAchievementSetsForGame(xx) {
        var px;
        return null !== (px = this.setsByGame.get(xx)) && void 0 !== px ? px : []
      }
      getModeKey(xx) {
        var px, gx;
        return null !== (px = null === (gx = this.getAchievementSetsForGame(xx)[0]) || void 0 === gx ? void 0 : gx.scope) && void 0 !== px ? px : xx
      }
      getDefinition(xx) {
        const px = (0, Zx.j)(xx),
          gx = px && this.getAchievementSet(px.scope);
        return gx && Object.hasOwn(gx.achievements, px.name) ? gx.achievements[px.name] : null
      }
      getReward(xx) {
        const px = (0, Zx.j)(xx),
          gx = px && this.getAchievementSet(px.scope);
        return gx ? (0, Px.Z)(gx, px.name) : null
      }
      isClaimableIn(xx, px) {
        var gx;
        if (null === this.getReward(xx)) return !0;
        const Px = null === (gx = (0, Zx.j)(xx)) || void 0 === gx ? void 0 : gx.scope;
        return void 0 !== Px && px.includes(Px)
      }
      getKnownKeys(xx) {
        return xx.filter((xx => null !== this.getDefinition(xx)))
      }
    }
    const Fx = new bx(Ux.d.map((xx => {
      let {
        set: px
      } = xx;
      return px
    })).sort(((xx, px) => Number(px.games === Px.B) - Number(xx.games === Px.B) || (xx.scope < px.scope ? -1 : xx.scope > px.scope ? 1 : 0))))
  },
  39699: (xx, px, gx) => {
    gx.d(px, {
      B: () => kx,
      E: () => Ix,
      G: () => hx,
      K: () => yx,
      M: () => Dx,
      Q: () => Bx,
      S: () => Kx,
      U: () => Lx,
      Y: () => Tx,
      Z: () => Xx,
      _: () => Wx,
      bb: () => tx,
      d: () => zx,
      db: () => ex,
      fb: () => Qx,
      g: () => Px,
      hb: () => sx,
      k: () => cx,
      kb: () => Jx,
      lb: () => vx,
      m: () => ax,
      n: () => lx,
      ob: () => Hx,
      p: () => nx,
      pb: () => Cx,
      t: () => fx,
      x: () => Fx,
      y: () => bx
    });
    var Zx = gx(142);
    const Px = ["easy", "medium", "hard"],
      Ux = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      bx = 5e3,
      Fx = ["coins", "diamonds"],
      fx = 1e3,
      zx = ["general", "combat", "building", "exploration", "social", "mastery"],
      kx = "*",
      sx = "account",
      ax = "play_minutes",
      wx = "games_played",
      Nx = "modes_played",
      lx = 2,
      Ix = [Nx, "achievements_unlocked", "achievement_xp", "games_mastered"],
      cx = /^[a-z0-9_]{1,32}$/;

    function vx(xx) {
      return cx.test(xx) && !(0, Zx.f)(xx)
    }
    const dx = 32,
      Yx = 80,
      qx = 60,
      hx = 1,
      nx = 1e6;

    function ox(xx) {
      return !0 === xx.publicOnly || "matchResults" === xx.counts || void 0 !== xx.mirrorsMatch
    }

    function Lx(xx, px) {
      var gx;
      const Zx = null === (gx = px.progress) || void 0 === gx ? void 0 : gx.counter,
        Px = void 0 !== Zx && Object.hasOwn(xx.counters, Zx) ? xx.counters[Zx] : void 0;
      return (xx.games === kx || "anyLobby" === xx.earnIn) && void 0 !== Px && ox(Px) ? Px.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function Tx(xx, px) {
      var gx, Zx;
      const Px = null === (gx = px.progress) || void 0 === gx ? void 0 : gx.counter,
        Ux = void 0 !== Px && Object.hasOwn(xx.counters, Px) ? xx.counters[Px] : void 0;
      return null !== Ux && void 0 !== Ux && Ux.showsMaxPerMinute && null !== (Zx = Ux.maxPerMinute) && void 0 !== Zx ? Zx : null
    }

    function Cx(xx) {
      const px = [];
      return (0 === xx.title.trim().length || xx.title.length > dx) && px.push(`title must be 1-${dx} characters`), (0 === xx.description.trim().length || xx.description.length > Yx) && px.push(`description must be 1-${Yx} characters`), void 0 !== xx.hint && (0 === xx.hint.trim().length || xx.hint.length > qx) && px.push(`hint must be 1-${qx} characters`), void 0 === xx.hint || xx.secret || px.push("only secret achievements have hints"), px
    }

    function Hx(xx, px) {
      return Number.isInteger(xx) && xx >= px && xx <= nx
    }

    function Bx(xx) {
      var px;
      return null !== (px = xx.difficulty) && void 0 !== px ? px : "easy"
    }

    function ex(xx) {
      var px;
      return null !== (px = xx.xp) && void 0 !== px ? px : Ux[Bx(xx)]
    }

    function Xx(xx, px) {
      var gx;
      if (!xx.reward || !Object.hasOwn(xx.achievements, px)) return null;
      const Zx = xx.achievements[px];
      return {
        currency: xx.reward.currency,
        amount: null !== (gx = Zx.reward) && void 0 !== gx ? gx : xx.reward.byDifficulty[Bx(Zx)]
      }
    }

    function yx(xx, px) {
      var gx;
      return null !== (gx = xx.counters[px].kind) && void 0 !== gx ? gx : "sum"
    }

    function Dx(xx, px) {
      var gx;
      const Zx = null === (gx = xx.achievements[px].progress) || void 0 === gx ? void 0 : gx.counter;
      if (xx.scope !== sx) {
        return "publicLobbies" === xx.earnIn || void 0 !== Zx && ox(xx.counters[Zx]) ? "publicLobbies" : "anyLobby"
      }
      if (void 0 === Zx) return null;
      if (Zx === ax) return "everywhere";
      if (Zx === Nx) return "publicGameVisits";
      if (Zx === wx) return "publicGamesPlayed";
      const Px = xx.counters[Zx];
      return ox(Px) || "publicLobbies" === xx.earnIn && "derived" !== Px.kind ? !0 === Px.skipsCreative ? "publicNonCreativeGames" : "publicGames" : null
    }

    function Jx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === xx.retired || void 0 !== xx.retiresAt && px >= Date.parse(xx.retiresAt)
    }

    function Qx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(xx.achievements).filter((gx => !Jx(xx.achievements[gx], px)))
    }

    function Kx(xx, px) {
      return Object.keys(xx.achievements).filter((gx => {
        var Zx;
        return (null === (Zx = xx.achievements[gx].progress) || void 0 === Zx ? void 0 : Zx.counter) === px
      })).sort(((px, gx) => xx.achievements[px].progress.target - xx.achievements[gx].progress.target))
    }

    function Wx(xx, px) {
      return Kx(xx, px).filter((px => !Jx(xx.achievements[px])))
    }

    function tx(xx) {
      const px = [];
      for (const gx in xx.counters) {
        const Zx = Wx(xx, gx);
        Zx.length >= 2 && px.push({
          counter: gx,
          ids: Zx
        })
      }
      return px
    }
  },
  39733: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(39709),
      Px = gx(39699);
    const Ux = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((xx => (0, Zx.f)(Px.hb, xx)))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);