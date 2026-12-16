export const id = 271;
export const ids = [271];
export const modules = {
  38042: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => ew,
      j: () => tw
    });
    var Fw = Uw(4506);

    function Dw(ww) {
      return Number.isInteger(ww) && ww > 0 && ww <= Fw.q
    }

    function uw(ww, Pw, Uw, uw) {
      const ow = (0, Fw.pb)(Pw);
      return void 0 === Pw.reward || uw && Dw(Pw.reward) || ow.push(`reward must be an integer 1-${Fw.q}, in a set with a reward`), (0, Fw.jb)(ww) || ow.push(`id must match ${Fw.i} and not be a prototype key`), Pw.progress && (Object.hasOwn(Uw, Pw.progress.counter) || ow.push(`progress counter "${Pw.progress.counter}" is not declared`), (0, Fw.lb)(Pw.progress.target, Fw.A) || ow.push(`progress target must be an integer ${Fw.A}-${Fw.o}`)), void 0 === Pw.xp || Number.isInteger(Pw.xp) && Pw.xp > 0 && Pw.xp <= Fw.u || ow.push(`xp must be an integer 1-${Fw.u}`), void 0 === Pw.category || Fw.d.includes(Pw.category) || ow.push(`category must be one of ${Fw.d.join(", ")}`), void 0 !== Pw.addedAt && Number.isNaN(Date.parse(Pw.addedAt)) && ow.push("addedAt must be an ISO date"), pw(Pw.retiresAt) || ow.push(jw), ow.map((Pw => `${ww}: ${Pw}`))
    }
    const jw = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function pw(ww) {
      return void 0 === ww || /(Z|[+-]\d\d:\d\d)$/.test(ww) && !Number.isNaN(Date.parse(ww))
    }

    function ow(ww, Pw) {
      return void 0 === Pw || void 0 !== ww.retiresAt && Date.parse(ww.retiresAt) <= Date.parse(Pw) ? ww : {
        ...ww,
        retiresAt: Pw
      }
    }
    const Lw = function(ww) {
        var Pw, Uw, Lw, Kw, tw;
        const ew = null !== (Pw = ww.counters) && void 0 !== Pw ? Pw : {},
          Qw = function(ww) {
            const Pw = [],
              Uw = ww.scope === Fw.cb;
            (0, Fw.jb)(ww.scope) || Pw.push(`scope must match ${Fw.i} and not be a prototype key`), Uw !== (ww.games === Fw.y) ? Pw.push(`games is "${Fw.y}" exactly for the ${Fw.cb} set`) : 0 === ww.games.length && Pw.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ww.launchedAt)) && Pw.push("launchedAt must be an ISO date"), pw(ww.retiresAt) || Pw.push(jw), void 0 === ww.killsPerVictim || Number.isInteger(ww.killsPerVictim) && ww.killsPerVictim > 0 || Pw.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Dw = null
            } = ww;
            null === Dw || Number.isInteger(Dw) && Dw > 0 || Pw.push("seedVersion must be a positive integer");
            for (const uw in ww.counters) {
              (0, Fw.jb)(uw) || Pw.push(`counter ${uw} must match ${Fw.i} and not be a prototype key`);
              const {
                kind: Dw = "sum",
                mirrorsStat: jw,
                mirrorsMatch: pw,
                maxPerMinute: ow,
                counts: Lw,
                skipsCreative: Kw,
                showsMaxPerMinute: tw
              } = ww.counters[uw];
              Kw && !Uw && Pw.push(`counter ${uw}: only the ${Fw.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== Dw || Uw && Fw.z.includes(uw) || Pw.push(`counter ${uw}: only the ${Fw.cb} set has derived counters, named ${Fw.z.join(", ")}`), void 0 === jw || !Uw && "derived" !== Dw && 0 !== jw.length || Pw.push(`counter ${uw}: only a game set's stored counters mirror a stat`), void 0 === pw || !Uw && "sum" === Dw && "won" === pw === ("matchResults" === Lw) || Pw.push(`counter ${uw}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === ow ? Uw && "sum" === Dw : "sum" !== Dw || !(Number.isInteger(ow) && ow > 0)) && Pw.push(`counter ${uw}: the ${Fw.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), tw && void 0 === ow && Pw.push(`counter ${uw}: only a counter with a maxPerMinute shows it`), void 0 !== Lw && "sum" !== Dw && Pw.push(`counter ${uw}: only a "sum" counter counts events`)
            }
            return Pw
          }(ww),
          hw = null !== (Uw = ww.reward) && void 0 !== Uw ? Uw : null,
          Ew = hw && function(ww, Pw) {
            return !Pw && Fw.r.includes(ww.currency) && Fw.h.every((Pw => {
              var Uw;
              return Dw(null === (Uw = ww.byDifficulty) || void 0 === Uw ? void 0 : Uw[Pw])
            }))
          }(hw, ww.scope === Fw.cb) ? hw : null;
        null !== hw && null === Ew && Qw.push(`reward: only a game set pays one, in a known currency, an integer 1-${Fw.q} for each difficulty`);
        const Zw = pw(ww.retiresAt) ? ww.retiresAt : void 0,
          gw = {};
        for (const Fw in ww.achievements) {
          const Pw = uw(Fw, ww.achievements[Fw], ew, null !== hw);
          0 === Pw.length && (gw[Fw] = ow(ww.achievements[Fw], Zw)), Qw.push(...Pw)
        }
        if (Qw.length > 0) {
          const Pw = `Invalid achievement set "${ww.scope}":\n${Qw.join("\n")}`;
          0, console.error(Pw)
        }
        return {
          scope: ww.scope,
          games: ww.games,
          earnIn: null !== (Lw = ww.earnIn) && void 0 !== Lw ? Lw : "publicLobbies",
          seedVersion: null !== (Kw = ww.seedVersion) && void 0 !== Kw ? Kw : null,
          killsPerVictim: null !== (tw = ww.killsPerVictim) && void 0 !== tw ? tw : 3,
          reward: Ew,
          launchedAt: ww.launchedAt,
          counters: ew,
          achievements: gw
        }
      }({
        scope: Fw.cb,
        games: Fw.y,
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
      Kw = [{
        set: Lw
      }],
      tw = Kw.map((ww => {
        let {
          set: Pw
        } = ww;
        return Pw.scope
      }));

    function ew(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Dw = null === (Uw = Kw.find((Pw => Pw.set.scope === ww))) || void 0 === Uw ? void 0 : Uw.set;
      return void 0 !== Dw && Object.hasOwn("achievement" === Fw ? Dw.achievements : Dw.counters, Pw)
    }
  },
  38047: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => jw,
      i: () => ow,
      j: () => uw
    });
    var Fw = Uw(2081),
      Dw = Uw(4506);

    function uw(ww) {
      return null !== function(ww) {
        return (0, Fw.h)(ww)
      }(ww)
    }

    function jw(ww, Pw) {
      return uw(Pw) ? (0, Dw.$)(ww) : 0
    }

    function pw(ww, Pw, Uw) {
      return null !== Pw || jw(ww, Uw) > 0
    }

    function ow(ww) {
      let Pw = null;
      for (const {
          startsAtMs: Uw,
          endsAtMs: Dw
        }
        of Fw.m)
        for (const Fw of [Uw, Dw]) Fw > ww && (null === Pw || Fw < Pw) && (Pw = Fw);
      return Pw
    }
  },
  38034: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => ow
    });
    var Fw = Uw(4498),
      Dw = Uw(4506),
      uw = Uw(38042),
      jw = Uw(38047);
    class pw {
      constructor(ww) {
        this.sets = ww, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Pw = ww.filter((ww => ww.games === Dw.y));
        if (1 !== Pw.length) throw new Error(`Expected one global achievement set, got ${Pw.length}`);
        this.globalSet = Pw[0];
        for (const Uw of ww) this.add(Uw);
        for (const Uw of this.setsByGame.values()) Uw.sort(((ww, Pw) => ww.games.length - Pw.games.length))
      }
      add(ww) {
        if (this.setByScope.has(ww.scope) || (0, Fw.j)(ww.scope)) throw new Error(`Achievement set scope ${ww.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ww.scope, ww), ww.games !== Dw.y)
          for (const Uw of ww.games) {
            var Pw;
            const Fw = null !== (Pw = this.setsByGame.get(Uw)) && void 0 !== Pw ? Pw : [];
            Fw.push(ww), this.setsByGame.set(Uw, Fw)
          }
      }
      getAchievementSet(ww) {
        var Pw;
        return null !== (Pw = this.setByScope.get(ww)) && void 0 !== Pw ? Pw : null
      }
      getAchievementSetsForGame(ww) {
        var Pw;
        return null !== (Pw = this.setsByGame.get(ww)) && void 0 !== Pw ? Pw : []
      }
      getModeKey(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = this.getAchievementSetsForGame(ww)[0]) || void 0 === Uw ? void 0 : Uw.scope) && void 0 !== Pw ? Pw : ww
      }
      getDefinition(ww) {
        const Pw = (0, Fw.l)(ww),
          Uw = Pw && this.getAchievementSet(Pw.scope);
        return Uw && Object.hasOwn(Uw.achievements, Pw.name) ? Uw.achievements[Pw.name] : null
      }
      getReward(ww) {
        const Pw = (0, Fw.l)(ww),
          Uw = Pw && this.getAchievementSet(Pw.scope);
        return Uw ? (0, Dw.U)(Uw, Pw.name) : null
      }
      givesClaimAt(ww, Pw) {
        const Uw = this.getDefinition(ww);
        return null !== Uw && (0, jw.c)(Uw, this.getReward(ww), Pw)
      }
      isClaimableIn(ww, Pw) {
        var Uw;
        if (null === this.getReward(ww)) return !0;
        const Dw = null === (Uw = (0, Fw.l)(ww)) || void 0 === Uw ? void 0 : Uw.scope;
        return void 0 !== Dw && Pw.includes(Dw)
      }
      getKnownKeys(ww) {
        return ww.filter((ww => null !== this.getDefinition(ww)))
      }
    }
    const ow = new pw(uw.e.map((ww => {
      let {
        set: Pw
      } = ww;
      return Pw
    })).sort(((ww, Pw) => Number(Pw.games === Dw.y) - Number(ww.games === Dw.y) || (ww.scope < Pw.scope ? -1 : ww.scope > Pw.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);