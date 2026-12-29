export const id = 319;
export const ids = [319];
export const modules = {
  42759: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => uk,
      h: () => dk
    });
    var Xk = Ck(4981);

    function Sk(kk) {
      return Number.isInteger(kk) && kk > 0 && kk <= Xk.q
    }

    function Tk(kk, ek, Ck, Tk) {
      const Gk = (0, Xk.vb)(ek);
      return void 0 === ek.reward || Tk && Sk(ek.reward) || Gk.push(`reward must be an integer 1-${Xk.q}, in a set with a reward`), (0, Xk.ob)(kk) || Gk.push(`id must match ${Xk.f} and not be a prototype key`), ek.progress && (Object.hasOwn(Ck, ek.progress.counter) || Gk.push(`progress counter "${ek.progress.counter}" is not declared`), (0, Xk.sb)(ek.progress.target, Xk.E) || Gk.push(`progress target must be an integer ${Xk.E}-${Xk.n}`)), void 0 === ek.xp || Number.isInteger(ek.xp) && ek.xp > 0 && ek.xp <= Xk.v || Gk.push(`xp must be an integer 1-${Xk.v}`), void 0 === ek.category || Xk.c.includes(ek.category) || Gk.push(`category must be one of ${Xk.c.join(", ")}`), void 0 !== ek.addedAt && Number.isNaN(Date.parse(ek.addedAt)) && Gk.push("addedAt must be an ISO date"), ik(ek.retiresAt) || Gk.push(wk), Gk.map((ek => `${kk}: ${ek}`))
    }
    const wk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function ik(kk) {
      return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
    }

    function Gk(kk, ek) {
      return void 0 === ek || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(ek) ? kk : {
        ...kk,
        retiresAt: ek
      }
    }
    const Vk = function(kk) {
        var ek, Ck, Vk, Yk, dk;
        const uk = null !== (ek = kk.counters) && void 0 !== ek ? ek : {},
          Kk = function(kk) {
            const ek = [],
              Ck = kk.scope === Xk.ib;
            (0, Xk.ob)(kk.scope) || ek.push(`scope must match ${Xk.f} and not be a prototype key`), Ck !== (kk.games === Xk.y) ? ek.push(`games is "${Xk.y}" exactly for the ${Xk.ib} set`) : 0 === kk.games.length && ek.push("games must list at least one analytics id"), Number.isNaN(Date.parse(kk.launchedAt)) && ek.push("launchedAt must be an ISO date"), ik(kk.retiresAt) || ek.push(wk), void 0 === kk.killsPerVictim || Number.isInteger(kk.killsPerVictim) && kk.killsPerVictim > 0 || ek.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Sk = null
            } = kk;
            null === Sk || Number.isInteger(Sk) && Sk > 0 || ek.push("seedVersion must be a positive integer");
            for (const Tk in kk.counters) {
              (0, Xk.ob)(Tk) || ek.push(`counter ${Tk} must match ${Xk.f} and not be a prototype key`);
              const {
                kind: Sk = "sum",
                mirrorsStat: wk,
                mirrorsMatch: ik,
                maxPerMinute: Gk,
                burstMinutes: Vk,
                counts: Yk,
                skipsCreative: dk,
                showsMaxPerMinute: uk
              } = kk.counters[Tk];
              dk && !Ck && ek.push(`counter ${Tk}: only the ${Xk.ib} set's counters skip creative (achievementsPlugin)`), "derived" !== Sk || Ck && Xk.C.includes(Tk) || ek.push(`counter ${Tk}: only the ${Xk.ib} set has derived counters, named ${Xk.C.join(", ")}`), void 0 === wk || !Ck && "derived" !== Sk && 0 !== wk.length || ek.push(`counter ${Tk}: only a game set's stored counters mirror a stat`), void 0 === ik || !Ck && "sum" === Sk && "won" === ik === ("matchResults" === Yk) || ek.push(`counter ${Tk}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Gk ? Ck && "sum" === Sk : "sum" !== Sk || !(Number.isInteger(Gk) && Gk > 0)) && ek.push(`counter ${Tk}: the ${Xk.ib} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 === Vk || void 0 !== Gk && Number.isInteger(Vk) && Vk >= 1 || ek.push(`counter ${Tk}: only a counter with a maxPerMinute has burstMinutes, a positive integer`), uk && void 0 === Gk && ek.push(`counter ${Tk}: only a counter with a maxPerMinute shows it`), void 0 !== Yk && "sum" !== Sk && ek.push(`counter ${Tk}: only a "sum" counter counts events`)
            }
            return ek
          }(kk),
          Qk = null !== (Ck = kk.reward) && void 0 !== Ck ? Ck : null,
          Jk = Qk && function(kk, ek) {
            return !ek && Xk.u.includes(kk.currency) && Xk.e.every((ek => {
              var Ck;
              return Sk(null === (Ck = kk.byDifficulty) || void 0 === Ck ? void 0 : Ck[ek])
            }))
          }(Qk, kk.scope === Xk.ib) ? Qk : null;
        null !== Qk && null === Jk && Kk.push(`reward: only a game set pays one, in a known currency, an integer 1-${Xk.q} for each difficulty`);
        const Pk = ik(kk.retiresAt) ? kk.retiresAt : void 0,
          xk = {};
        for (const Xk in kk.achievements) {
          const ek = Tk(Xk, kk.achievements[Xk], uk, null !== Qk);
          0 === ek.length && (xk[Xk] = Gk(kk.achievements[Xk], Pk)), Kk.push(...ek)
        }
        if (Kk.length > 0) {
          const ek = `Invalid achievement set "${kk.scope}":\n${Kk.join("\n")}`;
          0, console.error(ek)
        }
        return {
          scope: kk.scope,
          games: kk.games,
          earnIn: null !== (Vk = kk.earnIn) && void 0 !== Vk ? Vk : "publicLobbies",
          seedVersion: null !== (Yk = kk.seedVersion) && void 0 !== Yk ? Yk : null,
          killsPerVictim: null !== (dk = kk.killsPerVictim) && void 0 !== dk ? dk : 3,
          reward: Jk,
          launchedAt: kk.launchedAt,
          counters: uk,
          achievements: xk
        }
      }({
        scope: Xk.ib,
        games: Xk.y,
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
            burstMinutes: 1440,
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
      Yk = [{
        set: Vk
      }],
      dk = Yk.map((kk => {
        let {
          set: ek
        } = kk;
        return ek.scope
      }));

    function uk(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Sk = null === (Ck = Yk.find((ek => ek.set.scope === kk))) || void 0 === Ck ? void 0 : Ck.set;
      return void 0 !== Sk && Object.hasOwn("achievement" === Xk ? Sk.achievements : Sk.counters, ek)
    }
  },
  42762: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => wk,
      h: () => Gk,
      i: () => Tk
    });
    var Xk = Ck(2126),
      Sk = Ck(4981);

    function Tk(kk) {
      return null !== function(kk) {
        return (0, Xk.g)(kk)
      }(kk)
    }

    function wk(kk, ek) {
      return Tk(ek) ? (0, Sk.bb)(kk) : 0
    }

    function ik(kk, ek, Ck) {
      return null !== ek || wk(kk, Ck) > 0
    }

    function Gk(kk) {
      let ek = null;
      for (const {
          startsAtMs: Ck,
          endsAtMs: Sk
        }
        of Xk.o)
        for (const Xk of [Ck, Sk]) Xk > kk && (null === ek || Xk < ek) && (ek = Xk);
      return ek
    }
  },
  42752: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Gk
    });
    var Xk = Ck(4974),
      Sk = Ck(4981),
      Tk = Ck(42759),
      wk = Ck(42762);
    class ik {
      constructor(kk) {
        this.sets = kk, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const ek = kk.filter((kk => kk.games === Sk.y));
        if (1 !== ek.length) throw new Error(`Expected one global achievement set, got ${ek.length}`);
        this.globalSet = ek[0];
        for (const Ck of kk) this.add(Ck);
        for (const Ck of this.setsByGame.values()) Ck.sort(((kk, ek) => kk.games.length - ek.games.length))
      }
      add(kk) {
        if (this.setByScope.has(kk.scope) || (0, Xk.k)(kk.scope)) throw new Error(`Achievement set scope ${kk.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(kk.scope, kk), kk.games !== Sk.y)
          for (const Ck of kk.games) {
            var ek;
            const Xk = null !== (ek = this.setsByGame.get(Ck)) && void 0 !== ek ? ek : [];
            Xk.push(kk), this.setsByGame.set(Ck, Xk)
          }
      }
      getAchievementSet(kk) {
        var ek;
        return null !== (ek = this.setByScope.get(kk)) && void 0 !== ek ? ek : null
      }
      getAchievementSetsForGame(kk) {
        var ek;
        return null !== (ek = this.setsByGame.get(kk)) && void 0 !== ek ? ek : []
      }
      getModeKey(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = this.getAchievementSetsForGame(kk)[0]) || void 0 === Ck ? void 0 : Ck.scope) && void 0 !== ek ? ek : kk
      }
      getDefinition(kk) {
        const ek = (0, Xk.m)(kk),
          Ck = ek && this.getAchievementSet(ek.scope);
        return Ck && Object.hasOwn(Ck.achievements, ek.name) ? Ck.achievements[ek.name] : null
      }
      getReward(kk) {
        const ek = (0, Xk.m)(kk),
          Ck = ek && this.getAchievementSet(ek.scope);
        return Ck ? (0, Sk.Z)(Ck, ek.name) : null
      }
      givesClaimAt(kk, ek) {
        const Ck = this.getDefinition(kk);
        return null !== Ck && (0, wk.b)(Ck, this.getReward(kk), ek)
      }
      isClaimableIn(kk, ek) {
        var Ck;
        if (null === this.getReward(kk)) return !0;
        const Sk = null === (Ck = (0, Xk.m)(kk)) || void 0 === Ck ? void 0 : Ck.scope;
        return void 0 !== Sk && ek.includes(Sk)
      }
      getKnownKeys(kk) {
        return kk.filter((kk => null !== this.getDefinition(kk)))
      }
    }
    const Gk = new ik(Tk.e.map((kk => {
      let {
        set: ek
      } = kk;
      return ek
    })).sort(((kk, ek) => Number(ek.games === Sk.y) - Number(kk.games === Sk.y) || (kk.scope < ek.scope ? -1 : kk.scope > ek.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);