export const id = 281;
export const ids = [281];
export const modules = {
  40028: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      c: () => zf,
      e: () => Df
    });
    var bf = If(4147);

    function ef(ff) {
      return Number.isInteger(ff) && ff > 0 && ff <= bf.r
    }

    function Lf(ff, tf, If, Lf) {
      const af = (0, bf.pb)(tf);
      return void 0 === tf.reward || Lf && ef(tf.reward) || af.push(`reward must be an integer 1-${bf.r}, in a set with a reward`), (0, bf.ib)(ff) || af.push(`id must match ${bf.i} and not be a prototype key`), tf.progress && (Object.hasOwn(If, tf.progress.counter) || af.push(`progress counter "${tf.progress.counter}" is not declared`), (0, bf.lb)(tf.progress.target, bf.F) || af.push(`progress target must be an integer ${bf.F}-${bf.n}`)), void 0 === tf.xp || Number.isInteger(tf.xp) && tf.xp > 0 && tf.xp <= bf.y || af.push(`xp must be an integer 1-${bf.y}`), void 0 === tf.category || bf.e.includes(tf.category) || af.push(`category must be one of ${bf.e.join(", ")}`), void 0 !== tf.addedAt && Number.isNaN(Date.parse(tf.addedAt)) && af.push("addedAt must be an ISO date"), Ef(tf.retiresAt) || af.push(nf), af.map((tf => `${ff}: ${tf}`))
    }
    const nf = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Ef(ff) {
      return void 0 === ff || /(Z|[+-]\d\d:\d\d)$/.test(ff) && !Number.isNaN(Date.parse(ff))
    }

    function af(ff, tf) {
      return void 0 === tf || void 0 !== ff.retiresAt && Date.parse(ff.retiresAt) <= Date.parse(tf) ? ff : {
        ...ff,
        retiresAt: tf
      }
    }
    const df = function(ff) {
        var tf, If, df, sf, Df;
        const zf = null !== (tf = ff.counters) && void 0 !== tf ? tf : {},
          uf = function(ff) {
            const tf = [],
              If = ff.scope === bf.bb;
            (0, bf.ib)(ff.scope) || tf.push(`scope must match ${bf.i} and not be a prototype key`), If !== (ff.games === bf.B) ? tf.push(`games is "${bf.B}" exactly for the ${bf.bb} set`) : 0 === ff.games.length && tf.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ff.launchedAt)) && tf.push("launchedAt must be an ISO date"), Ef(ff.retiresAt) || tf.push(nf), void 0 === ff.killsPerVictim || Number.isInteger(ff.killsPerVictim) && ff.killsPerVictim > 0 || tf.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: ef = null
            } = ff;
            null === ef || Number.isInteger(ef) && ef > 0 || tf.push("seedVersion must be a positive integer");
            for (const Lf in ff.counters) {
              (0, bf.ib)(Lf) || tf.push(`counter ${Lf} must match ${bf.i} and not be a prototype key`);
              const {
                kind: ef = "sum",
                mirrorsStat: nf,
                mirrorsMatch: Ef,
                maxPerMinute: af,
                counts: df,
                skipsCreative: sf,
                showsMaxPerMinute: Df
              } = ff.counters[Lf];
              sf && !If && tf.push(`counter ${Lf}: only the ${bf.bb} set's counters skip creative (achievementsPlugin)`), "derived" !== ef || If && bf.C.includes(Lf) || tf.push(`counter ${Lf}: only the ${bf.bb} set has derived counters, named ${bf.C.join(", ")}`), void 0 === nf || !If && "derived" !== ef && 0 !== nf.length || tf.push(`counter ${Lf}: only a game set's stored counters mirror a stat`), void 0 === Ef || !If && "sum" === ef && "won" === Ef === ("matchResults" === df) || tf.push(`counter ${Lf}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === af ? If && "sum" === ef : "sum" !== ef || !(Number.isInteger(af) && af > 0)) && tf.push(`counter ${Lf}: the ${bf.bb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), Df && void 0 === af && tf.push(`counter ${Lf}: only a counter with a maxPerMinute shows it`), void 0 !== df && "sum" !== ef && tf.push(`counter ${Lf}: only a "sum" counter counts events`)
            }
            return tf
          }(ff),
          Xf = null !== (If = ff.reward) && void 0 !== If ? If : null,
          of = Xf && function(ff, tf) {
            return !tf && bf.u.includes(ff.currency) && bf.h.every((tf => {
              var If;
              return ef(null === (If = ff.byDifficulty) || void 0 === If ? void 0 : If[tf])
            }))
          }(Xf, ff.scope === bf.bb) ? Xf : null;
        null !== Xf && null === of && uf.push(`reward: only a game set pays one, in a known currency, an integer 1-${bf.r} for each difficulty`);
        const Cf = Ef(ff.retiresAt) ? ff.retiresAt : void 0,
          wf = {};
        for (const bf in ff.achievements) {
          const tf = Lf(bf, ff.achievements[bf], zf, null !== Xf);
          0 === tf.length && (wf[bf] = af(ff.achievements[bf], Cf)), uf.push(...tf)
        }
        if (uf.length > 0) {
          const tf = `Invalid achievement set "${ff.scope}":\n${uf.join("\n")}`;
          0, console.error(tf)
        }
        return {
          scope: ff.scope,
          games: ff.games,
          earnIn: null !== (df = ff.earnIn) && void 0 !== df ? df : "publicLobbies",
          seedVersion: null !== (sf = ff.seedVersion) && void 0 !== sf ? sf : null,
          killsPerVictim: null !== (Df = ff.killsPerVictim) && void 0 !== Df ? Df : 3,
          reward: of,
          launchedAt: ff.launchedAt,
          counters: zf,
          achievements: wf
        }
      }({
        scope: bf.bb,
        games: bf.B,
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
      sf = [{
        set: df
      }],
      Df = sf.map((ff => {
        let {
          set: tf
        } = ff;
        return tf.scope
      }));

    function zf(ff, tf) {
      var If;
      let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const ef = null === (If = sf.find((tf => tf.set.scope === ff))) || void 0 === If ? void 0 : If.set;
      return void 0 !== ef && Object.hasOwn("achievement" === bf ? ef.achievements : ef.counters, tf)
    }
  },
  40063: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      e: () => Xf,
      f: () => Df
    });
    var bf = If(37492);
    const ef = !1,
      Lf = 12e3,
      nf = 101,
      Ef = bf.e,
      af = (() => {
        const ff = (Lf / 1e3) ** (1 / (nf - 2)),
          tf = 1e3 / Ef,
          If = [0, 0];
        for (let bf = 2; bf <= nf; bf++) If.push(If[bf - 1] + Math.round(tf * ff ** (bf - 2)) * Ef);
        return If
      })();

    function df(ff) {
      return ff < nf ? af[ff + 1] - af[ff] : Lf
    }

    function sf(ff) {
      return ff <= nf ? af[Math.max(ff, 1)] : af[nf] + (ff - nf) * Lf
    }

    function Df(ff) {
      let tf;
      if (ff >= af[nf]) tf = nf + Math.floor((ff - af[nf]) / Lf);
      else
        for (tf = 1; af[tf + 1] <= ff;) tf++;
      return {
        level: tf,
        xpIntoLevel: ff - sf(tf),
        xpForNextLevel: df(tf)
      }
    }
    const zf = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      uf = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Xf(ff) {
      return uf[function(ff) {
        var tf;
        return (null !== (tf = zf.findLast((tf => {
          let [, If] = tf;
          return ff >= If
        }))) && void 0 !== tf ? tf : zf[0])[0]
      }(ff)]
    }
  },
  40044: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => Ef,
      i: () => zf,
      m: () => df,
      p: () => uf
    });
    var bf = If(125),
      ef = If(4145),
      Lf = If(4147),
      nf = If(4136);
    const Ef = 3,
      af = 64,
      df = 20,
      sf = 64,
      Df = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function zf() {
      return {
        unlocks: (0, bf.j)(),
        claims: (0, bf.j)(),
        counters: (0, bf.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, bf.j)(),
        companions: (0, bf.j)(),
        announcedOutOfGame: [],
        schema: Df,
        unknownFields: (0, bf.j)()
      }
    }

    function uf(ff) {
      const tf = new Set(ff.filter((ff => {
          var tf;
          return "string" === typeof ff && (null === (tf = (0, ef.o)(ff)) || void 0 === tf ? void 0 : tf.scope) === Lf.bb
        }))),
        If = nf.e.filter((ff => tf.has(ff)));
      return [...new Set([...If, ...tf])].slice(0, sf)
    }
  },
  40019: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Ef
    });
    var bf = If(4145),
      ef = If(4147),
      Lf = If(40028);
    class nf {
      constructor(ff) {
        this.sets = ff, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const tf = ff.filter((ff => ff.games === ef.B));
        if (1 !== tf.length) throw new Error(`Expected one global achievement set, got ${tf.length}`);
        this.globalSet = tf[0];
        for (const If of ff) this.add(If);
        for (const If of this.setsByGame.values()) If.sort(((ff, tf) => ff.games.length - tf.games.length))
      }
      add(ff) {
        if (this.setByScope.has(ff.scope) || (0, bf.m)(ff.scope)) throw new Error(`Achievement set scope ${ff.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ff.scope, ff), ff.games !== ef.B)
          for (const If of ff.games) {
            var tf;
            const bf = null !== (tf = this.setsByGame.get(If)) && void 0 !== tf ? tf : [];
            bf.push(ff), this.setsByGame.set(If, bf)
          }
      }
      getAchievementSet(ff) {
        var tf;
        return null !== (tf = this.setByScope.get(ff)) && void 0 !== tf ? tf : null
      }
      getAchievementSetsForGame(ff) {
        var tf;
        return null !== (tf = this.setsByGame.get(ff)) && void 0 !== tf ? tf : []
      }
      getModeKey(ff) {
        var tf, If;
        return null !== (tf = null === (If = this.getAchievementSetsForGame(ff)[0]) || void 0 === If ? void 0 : If.scope) && void 0 !== tf ? tf : ff
      }
      getDefinition(ff) {
        const tf = (0, bf.o)(ff),
          If = tf && this.getAchievementSet(tf.scope);
        return If && Object.hasOwn(If.achievements, tf.name) ? If.achievements[tf.name] : null
      }
      getReward(ff) {
        const tf = (0, bf.o)(ff),
          If = tf && this.getAchievementSet(tf.scope);
        return If ? (0, ef.V)(If, tf.name) : null
      }
      isClaimableIn(ff, tf) {
        var If;
        if (null === this.getReward(ff)) return !0;
        const ef = null === (If = (0, bf.o)(ff)) || void 0 === If ? void 0 : If.scope;
        return void 0 !== ef && tf.includes(ef)
      }
      getKnownKeys(ff) {
        return ff.filter((ff => null !== this.getDefinition(ff)))
      }
    }
    const Ef = new nf(Lf.b.map((ff => {
      let {
        set: tf
      } = ff;
      return tf
    })).sort(((ff, tf) => Number(tf.games === ef.B) - Number(ff.games === ef.B) || (ff.scope < tf.scope ? -1 : ff.scope > tf.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);