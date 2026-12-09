export const id = 284;
export const ids = [284];
export const modules = {
  39891: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe,
      h: () => ie,
      i: () => Ke
    });
    var le = je(4058);

    function Me(ee) {
      return Number.isInteger(ee) && ee > 0 && ee <= le.r
    }

    function ae(ee, Qe, je, ae) {
      const Ye = (0, le.mb)(Qe);
      return void 0 === Qe.reward || ae && Me(Qe.reward) || Ye.push(`reward must be an integer 1-${le.r}, in a set with a reward`), (0, le.ib)(ee) || Ye.push(`id must match ${le.k} and not be a prototype key`), Qe.progress && (Object.hasOwn(je, Qe.progress.counter) || Ye.push(`progress counter "${Qe.progress.counter}" is not declared`), (0, le.lb)(Qe.progress.target, le.G) || Ye.push(`progress target must be an integer ${le.G}-${le.q}`)), void 0 === Qe.xp || Number.isInteger(Qe.xp) && Qe.xp > 0 && Qe.xp <= le.w || Ye.push(`xp must be an integer 1-${le.w}`), void 0 === Qe.category || le.e.includes(Qe.category) || Ye.push(`category must be one of ${le.e.join(", ")}`), void 0 !== Qe.addedAt && Number.isNaN(Date.parse(Qe.addedAt)) && Ye.push("addedAt must be an ISO date"), ne(Qe.retiresAt) || Ye.push(Re), Ye.map((Qe => `${ee}: ${Qe}`))
    }
    const Re = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function ne(ee) {
      return void 0 === ee || /(Z|[+-]\d\d:\d\d)$/.test(ee) && !Number.isNaN(Date.parse(ee))
    }

    function Ye(ee, Qe) {
      return void 0 === Qe || void 0 !== ee.retiresAt && Date.parse(ee.retiresAt) <= Date.parse(Qe) ? ee : {
        ...ee,
        retiresAt: Qe
      }
    }
    const re = function(ee) {
        var Qe, je, re, oe, Ke;
        const ie = null !== (Qe = ee.counters) && void 0 !== Qe ? Qe : {},
          Ae = function(ee) {
            const Qe = [],
              je = ee.scope === le.cb;
            (0, le.ib)(ee.scope) || Qe.push(`scope must match ${le.k} and not be a prototype key`), je !== (ee.games === le.A) ? Qe.push(`games is "${le.A}" exactly for the ${le.cb} set`) : 0 === ee.games.length && Qe.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ee.launchedAt)) && Qe.push("launchedAt must be an ISO date"), ne(ee.retiresAt) || Qe.push(Re), void 0 === ee.killsPerVictim || Number.isInteger(ee.killsPerVictim) && ee.killsPerVictim > 0 || Qe.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Me = null
            } = ee;
            null === Me || Number.isInteger(Me) && Me > 0 || Qe.push("seedVersion must be a positive integer");
            for (const ae in ee.counters) {
              (0, le.ib)(ae) || Qe.push(`counter ${ae} must match ${le.k} and not be a prototype key`);
              const {
                kind: Me = "sum",
                mirrorsStat: Re,
                mirrorsMatch: ne,
                maxPerMinute: Ye,
                counts: re,
                skipsCreative: oe,
                showsMaxPerMinute: Ke
              } = ee.counters[ae];
              oe && !je && Qe.push(`counter ${ae}: only the ${le.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== Me || je && le.E.includes(ae) || Qe.push(`counter ${ae}: only the ${le.cb} set has derived counters, named ${le.E.join(", ")}`), void 0 === Re || !je && "derived" !== Me && 0 !== Re.length || Qe.push(`counter ${ae}: only a game set's stored counters mirror a stat`), void 0 === ne || !je && "sum" === Me && "won" === ne === ("matchResults" === re) || Qe.push(`counter ${ae}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Ye ? je && "sum" === Me : "sum" !== Me || !(Number.isInteger(Ye) && Ye > 0)) && Qe.push(`counter ${ae}: the ${le.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), Ke && void 0 === Ye && Qe.push(`counter ${ae}: only a counter with a maxPerMinute shows it`), void 0 !== re && "sum" !== Me && Qe.push(`counter ${ae}: only a "sum" counter counts events`)
            }
            return Qe
          }(ee),
          we = null !== (je = ee.reward) && void 0 !== je ? je : null,
          fe = we && function(ee, Qe) {
            return !Qe && le.s.includes(ee.currency) && le.g.every((Qe => {
              var je;
              return Me(null === (je = ee.byDifficulty) || void 0 === je ? void 0 : je[Qe])
            }))
          }(we, ee.scope === le.cb) ? we : null;
        null !== we && null === fe && Ae.push(`reward: only a game set pays one, in a known currency, an integer 1-${le.r} for each difficulty`);
        const Ne = ne(ee.retiresAt) ? ee.retiresAt : void 0,
          Pe = {};
        for (const le in ee.achievements) {
          const Qe = ae(le, ee.achievements[le], ie, null !== we);
          0 === Qe.length && (Pe[le] = Ye(ee.achievements[le], Ne)), Ae.push(...Qe)
        }
        if (Ae.length > 0) {
          const Qe = `Invalid achievement set "${ee.scope}":\n${Ae.join("\n")}`;
          0, console.error(Qe)
        }
        return {
          scope: ee.scope,
          games: ee.games,
          earnIn: null !== (re = ee.earnIn) && void 0 !== re ? re : "publicLobbies",
          seedVersion: null !== (oe = ee.seedVersion) && void 0 !== oe ? oe : null,
          killsPerVictim: null !== (Ke = ee.killsPerVictim) && void 0 !== Ke ? Ke : 3,
          reward: fe,
          launchedAt: ee.launchedAt,
          counters: ie,
          achievements: Pe
        }
      }({
        scope: le.cb,
        games: le.A,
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
      oe = [{
        set: re
      }],
      Ke = oe.map((ee => {
        let {
          set: Qe
        } = ee;
        return Qe.scope
      }));

    function ie(ee, Qe) {
      var je;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Me = null === (je = oe.find((Qe => Qe.set.scope === ee))) || void 0 === je ? void 0 : je.set;
      return void 0 !== Me && Object.hasOwn("achievement" === le ? Me.achievements : Me.counters, Qe)
    }
  },
  39922: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => we,
      h: () => Ke
    });
    var le = je(37218);
    const Me = !1,
      ae = 12e3,
      Re = 101,
      ne = le.c,
      Ye = (() => {
        const ee = (ae / 1e3) ** (1 / (Re - 2)),
          Qe = 1e3 / ne,
          je = [0, 0];
        for (let le = 2; le <= Re; le++) je.push(je[le - 1] + Math.round(Qe * ee ** (le - 2)) * ne);
        return je
      })();

    function re(ee) {
      return ee < Re ? Ye[ee + 1] - Ye[ee] : ae
    }

    function oe(ee) {
      return ee <= Re ? Ye[Math.max(ee, 1)] : Ye[Re] + (ee - Re) * ae
    }

    function Ke(ee) {
      let Qe;
      if (ee >= Ye[Re]) Qe = Re + Math.floor((ee - Ye[Re]) / ae);
      else
        for (Qe = 1; Ye[Qe + 1] <= ee;) Qe++;
      return {
        level: Qe,
        xpIntoLevel: ee - oe(Qe),
        xpForNextLevel: re(Qe)
      }
    }
    const ie = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ae = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function we(ee) {
      return Ae[function(ee) {
        var Qe;
        return (null !== (Qe = ie.findLast((Qe => {
          let [, je] = Qe;
          return ee >= je
        }))) && void 0 !== Qe ? Qe : ie[0])[0]
      }(ee)]
    }
  },
  39906: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      f: () => ne,
      j: () => ie,
      k: () => re,
      o: () => Ae
    });
    var le = je(151),
      Me = je(4056),
      ae = je(4058),
      Re = je(4052);
    const ne = 3,
      Ye = 64,
      re = 20,
      oe = 64,
      Ke = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function ie() {
      return {
        unlocks: (0, le.h)(),
        claims: (0, le.h)(),
        counters: (0, le.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, le.h)(),
        companions: (0, le.h)(),
        announcedOutOfGame: [],
        schema: Ke,
        unknownFields: (0, le.h)()
      }
    }

    function Ae(ee) {
      const Qe = new Set(ee.filter((ee => {
          var Qe;
          return "string" === typeof ee && (null === (Qe = (0, Me.j)(ee)) || void 0 === Qe ? void 0 : Qe.scope) === ae.cb
        }))),
        je = Re.f.filter((ee => Qe.has(ee)));
      return [...new Set([...je, ...Qe])].slice(0, oe)
    }
  },
  39888: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      d: () => ne
    });
    var le = je(4056),
      Me = je(4058),
      ae = je(39891);
    class Re {
      constructor(ee) {
        this.sets = ee, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Qe = ee.filter((ee => ee.games === Me.A));
        if (1 !== Qe.length) throw new Error(`Expected one global achievement set, got ${Qe.length}`);
        this.globalSet = Qe[0];
        for (const je of ee) this.add(je);
        for (const je of this.setsByGame.values()) je.sort(((ee, Qe) => ee.games.length - Qe.games.length))
      }
      add(ee) {
        if (this.setByScope.has(ee.scope) || (0, le.i)(ee.scope)) throw new Error(`Achievement set scope ${ee.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ee.scope, ee), ee.games !== Me.A)
          for (const je of ee.games) {
            var Qe;
            const le = null !== (Qe = this.setsByGame.get(je)) && void 0 !== Qe ? Qe : [];
            le.push(ee), this.setsByGame.set(je, le)
          }
      }
      getAchievementSet(ee) {
        var Qe;
        return null !== (Qe = this.setByScope.get(ee)) && void 0 !== Qe ? Qe : null
      }
      getAchievementSetsForGame(ee) {
        var Qe;
        return null !== (Qe = this.setsByGame.get(ee)) && void 0 !== Qe ? Qe : []
      }
      getModeKey(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.getAchievementSetsForGame(ee)[0]) || void 0 === je ? void 0 : je.scope) && void 0 !== Qe ? Qe : ee
      }
      getDefinition(ee) {
        const Qe = (0, le.j)(ee),
          je = Qe && this.getAchievementSet(Qe.scope);
        return je && Object.hasOwn(je.achievements, Qe.name) ? je.achievements[Qe.name] : null
      }
      getReward(ee) {
        const Qe = (0, le.j)(ee),
          je = Qe && this.getAchievementSet(Qe.scope);
        return je ? (0, Me.V)(je, Qe.name) : null
      }
      isClaimableIn(ee, Qe) {
        var je;
        if (null === this.getReward(ee)) return !0;
        const Me = null === (je = (0, le.j)(ee)) || void 0 === je ? void 0 : je.scope;
        return void 0 !== Me && Qe.includes(Me)
      }
      getKnownKeys(ee) {
        return ee.filter((ee => null !== this.getDefinition(ee)))
      }
    }
    const ne = new Re(ae.d.map((ee => {
      let {
        set: Qe
      } = ee;
      return Qe
    })).sort(((ee, Qe) => Number(Qe.games === Me.A) - Number(ee.games === Me.A) || (ee.scope < Qe.scope ? -1 : ee.scope > Qe.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);