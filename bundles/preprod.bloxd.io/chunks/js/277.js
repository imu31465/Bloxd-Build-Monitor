export const id = 277;
export const ids = [277];
export const modules = {
  39367: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      g: () => OI,
      k: () => MI
    });
    var WI = sI(39360);

    function QI(II) {
      return Number.isInteger(II) && II > 0 && II <= WI.o
    }

    function TI(II, RI, sI, TI) {
      const eI = (0, WI.kb)(RI);
      return void 0 === RI.reward || TI && QI(RI.reward) || eI.push(`reward must be an integer 1-${WI.o}, in a set with a reward`), (0, WI.cb)(II) || eI.push(`id must match ${WI.f} and not be a prototype key`), RI.progress && (Object.hasOwn(sI, RI.progress.counter) || eI.push(`progress counter "${RI.progress.counter}" is not declared`), (0, WI.gb)(RI.progress.target, WI.D) || eI.push(`progress target must be an integer ${WI.D}-${WI.m}`)), void 0 === RI.xp || Number.isInteger(RI.xp) && RI.xp > 0 && RI.xp <= WI.t || eI.push(`xp must be an integer 1-${WI.t}`), void 0 === RI.category || WI.c.includes(RI.category) || eI.push(`category must be one of ${WI.c.join(", ")}`), void 0 !== RI.addedAt && Number.isNaN(Date.parse(RI.addedAt)) && eI.push("addedAt must be an ISO date"), eI.map((RI => `${II}: ${RI}`))
    }
    const eI = function(II) {
        var RI, sI, eI, gI, MI;
        const OI = null !== (RI = II.counters) && void 0 !== RI ? RI : {},
          lI = function(II) {
            const RI = [],
              sI = II.scope === WI.ab;
            (0, WI.cb)(II.scope) || RI.push(`scope must match ${WI.f} and not be a prototype key`), sI !== (II.games === WI.w) ? RI.push(`games is "${WI.w}" exactly for the ${WI.ab} set`) : 0 === II.games.length && RI.push("games must list at least one analytics id"), Number.isNaN(Date.parse(II.launchedAt)) && RI.push("launchedAt must be an ISO date"), void 0 === II.killsPerVictim || Number.isInteger(II.killsPerVictim) && II.killsPerVictim > 0 || RI.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: QI = null
            } = II;
            null === QI || Number.isInteger(QI) && QI > 0 || RI.push("seedVersion must be a positive integer");
            for (const TI in II.counters) {
              (0, WI.cb)(TI) || RI.push(`counter ${TI} must match ${WI.f} and not be a prototype key`);
              const {
                kind: QI = "sum",
                mirrorsStat: eI,
                mirrorsMatch: gI,
                maxPerMinute: MI,
                counts: OI,
                skipsCreative: lI
              } = II.counters[TI];
              lI && !sI && RI.push(`counter ${TI}: only the ${WI.ab} set's counters skip creative (achievementsPlugin)`), "derived" !== QI || sI && WI.A.includes(TI) || RI.push(`counter ${TI}: only the ${WI.ab} set has derived counters, named ${WI.A.join(", ")}`), void 0 === eI || !sI && "derived" !== QI && 0 !== eI.length || RI.push(`counter ${TI}: only a game set's stored counters mirror a stat`), void 0 === gI || !sI && "sum" === QI && "won" === gI === ("matchResults" === OI) || RI.push(`counter ${TI}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === MI ? sI && "sum" === QI : "sum" !== QI || !(Number.isInteger(MI) && MI > 0)) && RI.push(`counter ${TI}: the ${WI.ab} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== OI && "sum" !== QI && RI.push(`counter ${TI}: only a "sum" counter counts events`)
            }
            return RI
          }(II),
          AI = null !== (sI = II.reward) && void 0 !== sI ? sI : null,
          cI = AI && function(II, RI) {
            return !RI && WI.r.includes(II.currency) && WI.d.every((RI => {
              var sI;
              return QI(null === (sI = II.byDifficulty) || void 0 === sI ? void 0 : sI[RI])
            }))
          }(AI, II.scope === WI.ab) ? AI : null;
        null !== AI && null === cI && lI.push(`reward: only a game set pays one, in a known currency, an integer 1-${WI.o} for each difficulty`);
        const zI = {};
        for (const WI in II.achievements) {
          const RI = TI(WI, II.achievements[WI], OI, null !== AI);
          0 === RI.length && (zI[WI] = II.achievements[WI]), lI.push(...RI)
        }
        if (lI.length > 0) {
          const RI = `Invalid achievement set "${II.scope}":\n${lI.join("\n")}`;
          0, console.error(RI)
        }
        return {
          scope: II.scope,
          games: II.games,
          earnIn: null !== (eI = II.earnIn) && void 0 !== eI ? eI : "publicLobbies",
          seedVersion: null !== (gI = II.seedVersion) && void 0 !== gI ? gI : null,
          killsPerVictim: null !== (MI = II.killsPerVictim) && void 0 !== MI ? MI : 3,
          reward: cI,
          launchedAt: II.launchedAt,
          counters: OI,
          achievements: zI
        }
      }({
        scope: WI.ab,
        games: WI.w,
        launchedAt: "2026-11-12",
        seedVersion: 2,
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
            maxPerMinute: 600,
            publicOnly: !0
          },
          fish_caught: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          chests_opened: {
            maxPerMinute: 60,
            publicOnly: !0
          },
          emotes_played: {
            maxPerMinute: 30,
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
          items_crafted_50: {
            title: "Crafty",
            description: "Craft 50 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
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
          fish_10: {
            title: "Gone Fishing",
            description: "Catch 10 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 10
            }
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
          jumps_1000: {
            title: "Bouncy",
            description: "Jump 1,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 1e3
            }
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
            addedAt: "2026-11-17"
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
      gI = [{
        set: eI,
        loadIcons: () => sI.e(278).then((() => sI(54245))).then((II => II.globalAchievementIcons))
      }],
      MI = gI.map((II => {
        let {
          set: RI
        } = II;
        return RI.scope
      }));

    function OI(II, RI) {
      var sI;
      let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const QI = null === (sI = gI.find((RI => RI.set.scope === II))) || void 0 === sI ? void 0 : sI.set;
      return void 0 !== QI && Object.hasOwn("achievement" === WI ? QI.achievements : QI.counters, RI)
    }
  },
  39371: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => TI,
      i: () => gI,
      m: () => MI
    });
    var WI = sI(39360);
    const QI = /^custom_[A-Za-z0-9_-]{21}$/;

    function TI(II, RI) {
      return `${II}/${RI}`
    }
    const eI = TI(WI.ab, WI.i);

    function gI(II) {
      return QI.test(II)
    }

    function MI(II) {
      const RI = II.indexOf("/"),
        sI = II.slice(0, RI),
        QI = II.slice(RI + 1);
      return RI > 0 && ((0, WI.cb)(sI) || gI(sI)) && (0, WI.cb)(QI) ? {
        scope: sI,
        name: QI
      } : null
    }
  },
  39407: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      h: () => JI,
      k: () => AI
    });
    var WI = sI(36703);
    const QI = !1,
      TI = 12e3,
      eI = 101,
      gI = WI.c,
      MI = (() => {
        const II = (TI / 1e3) ** (1 / (eI - 2)),
          RI = 1e3 / gI,
          sI = [0, 0];
        for (let WI = 2; WI <= eI; WI++) sI.push(sI[WI - 1] + Math.round(RI * II ** (WI - 2)) * gI);
        return sI
      })();

    function OI(II) {
      return II < eI ? MI[II + 1] - MI[II] : TI
    }

    function lI(II) {
      return II <= eI ? MI[Math.max(II, 1)] : MI[eI] + (II - eI) * TI
    }

    function AI(II) {
      let RI;
      if (II >= MI[eI]) RI = eI + Math.floor((II - MI[eI]) / TI);
      else
        for (RI = 1; MI[RI + 1] <= II;) RI++;
      return {
        level: RI,
        xpIntoLevel: II - lI(RI),
        xpForNextLevel: OI(RI)
      }
    }
    const cI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      zI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JI(II) {
      return zI[function(II) {
        var RI;
        return (null !== (RI = cI.findLast((RI => {
          let [, sI] = RI;
          return II >= sI
        }))) && void 0 !== RI ? RI : cI[0])[0]
      }(II)]
    }
  },
  39382: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      e: () => gI,
      f: () => cI,
      h: () => OI,
      i: () => zI
    });
    var WI = sI(252),
      QI = sI(39371),
      TI = sI(39360),
      eI = sI(39390);
    const gI = 3,
      MI = 64,
      OI = 20,
      lI = 64,
      AI = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function cI() {
      return {
        unlocks: (0, WI.f)(),
        claims: (0, WI.f)(),
        counters: (0, WI.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, WI.f)(),
        companions: (0, WI.f)(),
        announcedOutOfGame: [],
        schema: AI,
        unknownFields: (0, WI.f)()
      }
    }

    function zI(II) {
      const RI = new Set(II.filter((II => {
          var RI;
          return "string" === typeof II && (null === (RI = (0, QI.m)(II)) || void 0 === RI ? void 0 : RI.scope) === TI.ab
        }))),
        sI = eI.b.filter((II => RI.has(II)));
      return [...new Set([...sI, ...RI])].slice(0, lI)
    }
  },
  39369: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      i: () => gI
    });
    var WI = sI(39371),
      QI = sI(39360),
      TI = sI(39367);
    class eI {
      constructor(II) {
        this.sets = II, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const RI = II.filter((II => II.games === QI.w));
        if (1 !== RI.length) throw new Error(`Expected one global achievement set, got ${RI.length}`);
        this.globalSet = RI[0];
        for (const sI of II) this.add(sI);
        for (const sI of this.setsByGame.values()) sI.sort(((II, RI) => II.games.length - RI.games.length))
      }
      add(II) {
        if (this.setByScope.has(II.scope) || (0, WI.i)(II.scope)) throw new Error(`Achievement set scope ${II.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(II.scope, II), II.games !== QI.w)
          for (const sI of II.games) {
            var RI;
            const WI = null !== (RI = this.setsByGame.get(sI)) && void 0 !== RI ? RI : [];
            WI.push(II), this.setsByGame.set(sI, WI)
          }
      }
      getAchievementSet(II) {
        var RI;
        return null !== (RI = this.setByScope.get(II)) && void 0 !== RI ? RI : null
      }
      getAchievementSetsForGame(II) {
        var RI;
        return null !== (RI = this.setsByGame.get(II)) && void 0 !== RI ? RI : []
      }
      getModeKey(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.getAchievementSetsForGame(II)[0]) || void 0 === sI ? void 0 : sI.scope) && void 0 !== RI ? RI : II
      }
      getDefinition(II) {
        const RI = (0, WI.m)(II),
          sI = RI && this.getAchievementSet(RI.scope);
        return sI && Object.hasOwn(sI.achievements, RI.name) ? sI.achievements[RI.name] : null
      }
      getReward(II) {
        const RI = (0, WI.m)(II),
          sI = RI && this.getAchievementSet(RI.scope);
        return sI ? (0, QI.V)(sI, RI.name) : null
      }
      isClaimableIn(II, RI) {
        var sI;
        if (null === this.getReward(II)) return !0;
        const QI = null === (sI = (0, WI.m)(II)) || void 0 === sI ? void 0 : sI.scope;
        return void 0 !== QI && RI.includes(QI)
      }
      getKnownKeys(II) {
        return II.filter((II => null !== this.getDefinition(II)))
      }
    }
    const gI = new eI(TI.c.map((II => {
      let {
        set: RI
      } = II;
      return RI
    })).sort(((II, RI) => Number(RI.games === QI.w) - Number(II.games === QI.w) || (II.scope < RI.scope ? -1 : II.scope > RI.scope ? 1 : 0))))
  },
  39360: (II, RI, sI) => {
    sI.d(RI, {
      $: () => jI,
      A: () => zI,
      D: () => bI,
      H: () => dI,
      L: () => vI,
      O: () => nI,
      R: () => SI,
      V: () => rI,
      W: () => ZI,
      Y: () => LI,
      Z: () => KI,
      ab: () => AI,
      c: () => OI,
      cb: () => XI,
      d: () => QI,
      e: () => JI,
      f: () => qI,
      gb: () => pI,
      i: () => cI,
      kb: () => HI,
      m: () => xI,
      o: () => MI,
      r: () => gI,
      t: () => eI,
      w: () => lI
    });
    var WI = sI(252);
    const QI = ["easy", "medium", "hard"],
      TI = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      eI = 5e3,
      gI = ["coins", "diamonds"],
      MI = 1e3,
      OI = ["general", "combat", "building", "exploration", "social", "mastery"],
      lI = "*",
      AI = "account",
      cI = "play_minutes",
      zI = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      JI = 8,
      qI = /^[a-z0-9_]{1,32}$/;

    function XI(II) {
      return qI.test(II) && !(0, WI.d)(II)
    }
    const wI = 32,
      EI = 80,
      kI = 60,
      bI = 1,
      xI = 1e6;

    function SI(II, RI) {
      var sI;
      const WI = null === (sI = RI.progress) || void 0 === sI ? void 0 : sI.counter,
        QI = void 0 !== WI && Object.hasOwn(II.counters, WI) ? II.counters[WI] : void 0;
      return (II.games === lI || "anyLobby" === II.earnIn) && void 0 !== QI && function(II) {
        return !0 === II.publicOnly || "matchResults" === II.counts || void 0 !== II.mirrorsMatch
      }(QI) ? QI.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function HI(II) {
      const RI = [];
      return (0 === II.title.trim().length || II.title.length > wI) && RI.push(`title must be 1-${wI} characters`), (0 === II.description.trim().length || II.description.length > EI) && RI.push(`description must be 1-${EI} characters`), void 0 !== II.hint && (0 === II.hint.trim().length || II.hint.length > kI) && RI.push(`hint must be 1-${kI} characters`), void 0 === II.hint || II.secret || RI.push("only secret achievements have hints"), RI
    }

    function pI(II, RI) {
      return Number.isInteger(II) && II >= RI && II <= xI
    }

    function vI(II) {
      var RI;
      return null !== (RI = II.difficulty) && void 0 !== RI ? RI : "easy"
    }

    function KI(II) {
      var RI;
      return null !== (RI = II.xp) && void 0 !== RI ? RI : TI[vI(II)]
    }

    function rI(II, RI) {
      var sI;
      if (!II.reward || !Object.hasOwn(II.achievements, RI)) return null;
      const WI = II.achievements[RI];
      return {
        currency: II.reward.currency,
        amount: null !== (sI = WI.reward) && void 0 !== sI ? sI : II.reward.byDifficulty[vI(WI)]
      }
    }

    function dI(II, RI) {
      var sI;
      return null !== (sI = II.counters[RI].kind) && void 0 !== sI ? sI : "sum"
    }

    function jI(II) {
      return Object.keys(II.achievements).filter((RI => !II.achievements[RI].retired))
    }

    function nI(II, RI) {
      return Object.keys(II.achievements).filter((sI => {
        var WI;
        return (null === (WI = II.achievements[sI].progress) || void 0 === WI ? void 0 : WI.counter) === RI
      })).sort(((RI, sI) => II.achievements[RI].progress.target - II.achievements[sI].progress.target))
    }

    function ZI(II, RI) {
      return nI(II, RI).filter((RI => !II.achievements[RI].retired))
    }

    function LI(II) {
      const RI = [];
      for (const sI in II.counters) {
        const WI = ZI(II, sI);
        WI.length >= 2 && RI.push({
          counter: sI,
          ids: WI
        })
      }
      return RI
    }
  },
  39390: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(39371),
      QI = sI(39360);
    const TI = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((II => (0, WI.g)(QI.ab, II)))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);