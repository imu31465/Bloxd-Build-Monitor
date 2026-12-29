export const id = 82;
export const ids = [82];
export const modules = {
  54943: (kk, ek, Ck) => {
    var Xk = {
      "./bedwars/bedwarsClient": [66201, 191, 229, 144, 233, 10],
      "./bridgeBattle/bridgeBattleClient": [66328, 11],
      "./buildAFactory2/buildAFactory2Client": [66331, 104, 103, 105, 101, 230, 12],
      "./carDash/carDashClient": [66402, 105, 13],
      "./classic/classicClient": [66409, 14],
      "./classic/smp2/smp2Client": [66416, 15],
      "./clutch/clutchClient": [66435, 16],
      "./containmentBreach/containmentBreachClient": [66443, 17],
      "./cooking/cookingClient": [66594, 18],
      "./defusal/defusalClient": [66596, 19],
      "./frontline/frontlineClient": [66599, 104, 103, 105, 101, 20],
      "./goalRush/goalRushClient": [66624, 21],
      "./greenville/greenvilleClient": [66633, 180, 22],
      "./hideseek/hideseekClient": [66718, 23],
      "./luckyBedwars/luckyBedwarsClient": [66720, 191, 229, 144, 233, 24],
      "./murderMystery/murderMysteryClient": [66723, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66730, 26],
      "./oneBlock/oneBlockClient": [66738, 27],
      "./plots/plotsClient": [66754, 230, 28],
      "./pvpCiv/pvpCivClient": [66831, 29],
      "./secretSanta/secretSantaClient": [66840, 30],
      "./shooting/shootingClient": [66863, 229, 144, 31],
      "./skyIslands/skyIslandsClient": [66870, 32],
      "./skyblock/skyblockClient": [66877, 104, 326, 133, 180, 33],
      "./snowballForts/snowballFortsClient": [66957, 229, 34],
      "./tsunami/tsunamiClient": [66965, 35]
    };

    function Sk(kk) {
      if (!Ck.o(Xk, kk)) return Promise.resolve().then((() => {
        var ek = new Error("Cannot find module '" + kk + "'");
        throw ek.code = "MODULE_NOT_FOUND", ek
      }));
      var ek = Xk[kk],
        Sk = ek[0];
      return Promise.all(ek.slice(1).map(Ck.e)).then((() => Ck(Sk)))
    }
    Sk.keys = () => Object.keys(Xk), Sk.id = 54943, kk.exports = Sk
  },
  54938: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      e: () => Gk,
      h: () => Jk,
      l: () => xk,
      p: () => Qk
    });
    var Xk = Ck(886),
      Sk = Ck(4139),
      Tk = Ck(3502),
      wk = Ck(413);
    const ik = Object.freeze({
      wearers: null,
      shownBand: Xk.h,
      nearBand: Xk.h
    });

    function Gk() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Vk(kk) {
      for (const ek of Sk.n) kk[ek] = 0
    }
    const Yk = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let dk = 0,
      uk = 0;

    function Kk(kk, ek) {
      var Ck, Xk;
      const Sk = kk[ek];
      return void 0 !== Sk && "default" !== (null !== (Ck = null === (Xk = (0, Tk.g)(ek, Sk)) || void 0 === Xk ? void 0 : Xk.cosmeticPack) && void 0 !== Ck ? Ck : "default")
    }

    function Qk(kk, ek, Ck, Xk) {
      kk.players++, kk.aura += Ck ? 1 : 0, kk.pet += Xk ? 1 : 0, kk.cape += void 0 !== ek.cape && ek.cape !== wk.f ? 1 : 0, kk.other += Kk(ek, "walk") || Kk(ek, "hands") ? 1 : 0
    }

    function Jk(kk, ek) {
      for (const Ck of Sk.n) Yk[Ck] += kk[Ck];
      dk += ek, uk++
    }

    function Pk(kk, ek, Ck) {
      const Xk = Math.round(kk),
        Sk = ek.findIndex((kk => Xk < kk));
      return Ck[Sk < 0 ? ek.length : Sk]
    }

    function xk() {
      if (0 === uk) return ik;
      const kk = {
        wearers: Sk.n.map((kk => Yk[kk] / uk)),
        shownBand: Pk(dk / uk, [1, 4, 12], Xk.K),
        nearBand: Pk(Yk.players / uk, [2, 6, 16], Xk.A)
      };
      return Vk(Yk), dk = 0, uk = 0, kk
    }
  },
  46034: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      c: () => wk
    });
    var Xk = Ck(145),
      Sk = Ck(40164);

    function Tk(kk, ek) {
      return "pet" === kk || "aura" === kk ? (0, Sk.d)(ek, kk) : null
    }

    function wk(kk, ek) {
      var Ck, Tk, wk;
      return null !== (Ck = null !== (Tk = (0, Xk.e)(kk, ek)) && void 0 !== Tk ? Tk : null === (wk = (0, Sk.h)(ek)) || void 0 === wk ? void 0 : wk.ownInFirstPerson) && void 0 !== Ck && Ck
    }
  },
  10993: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      g: () => Tk
    });
    var Xk = Ck(10969);
    let Sk = {
      open: async () => {
        throw new Error(Xk.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Tk(kk) {
      Sk = kk
    }

    function wk() {
      return Sk
    }
  },
  54928: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    const Xk = new Map;

    function Sk(kk, ek) {
      Xk.set(kk, ek)
    }

    function Tk(kk) {
      return kk ? Xk.get(kk) : void 0
    }
  },
  10969: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Vk,
      l: () => Yk,
      o: () => Gk
    });
    var Xk = Ck(26);
    const Sk = 1500,
      Tk = 1e3,
      wk = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Gk(kk) {
      return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
    }

    function Vk(kk) {
      Xk.k.Xd("hideBottomMessage", kk.text)
    }

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
      Xk.k.Xd("showBottomMessage", {
        message: kk.text,
        timeoutLength: Ck,
        type: kk.type
      })
    }
  },
  46025: (kk, ek, Ck) => {
    function Xk(kk) {
      switch (kk.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Ck.d(ek, {
      b: () => Tk,
      e: () => wk,
      f: () => Sk,
      i: () => Xk
    });
    const Sk = 8,
      Tk = 4,
      wk = 3
  },
  54933: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return ek < 0 || kk < ek ? kk : kk - ek
    }
    Ck.d(ek, {
      b: () => Xk
    })
  },
  13933: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(21),
      Sk = Ck(1165),
      Tk = Ck(116);

    function wk() {
      const kk = Xk.b.get("clientEscMenuOptions");
      return Xk.b.get("isTouchScreen") || (0, Tk.isMobile)() ? (0, Sk.u)(kk) : kk.mouseSensitivity
    }
  },
  54926: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      d: () => Sk
    });
    const Xk = ["recording", "freecam", "keyframe"];

    function Sk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  44655: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Gk,
      l: () => ik
    });
    var Xk = Ck(1573),
      Sk = Ck(44626);
    const Tk = new TextDecoder,
      wk = new TextEncoder;

    function ik(kk, ek) {
      const Ck = kk.queries.entityName(ek);
      if (Ck === Sk.Fc) return;
      const wk = kk.memoryData(kk.scratch(), 4 + Ck, 4, "entity_name's answer");
      if (!wk) return;
      const ik = wk.getUint32(0, !0),
        Gk = Tk.decode(new Uint8Array(wk.buffer, wk.byteOffset + 4, Ck));
      return (0, Xk.e)(Gk, !1, ik === Sk.Xd ? null : ik)
    }

    function Gk(kk, ek, Ck) {
      const Xk = wk.encode(Ck);
      if (Xk.length > Sk.Gb) return !1;
      const Tk = kk.memoryView(Uint8Array, kk.scratch(), Xk.length, "has_effect's name");
      return !!Tk && (Tk.set(Xk), 1 === kk.queries.hasEffect(ek, Xk.length))
    }

    function Vk(kk, ek, Ck, Xk) {
      const wk = kk.queries.blockData(ek, Ck, Xk);
      if (wk === Sk.Fc) return;
      const ik = kk.memoryView(Uint8Array, kk.scratch(), wk, "block_data's answer");
      return ik ? JSON.parse(Tk.decode(ik)) : void 0
    }
  },
  40029: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Gk
    });
    var Xk = Ck(21);
    const Sk = 24,
      Tk = "farNametags",
      wk = 1e5;

    function ik() {
      var kk;
      return null === (kk = Xk.b.get("showDistantNametags")) || void 0 === kk || kk
    }

    function Gk() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(Tk),
          ek = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(ek) && ek >= 0 ? Math.min(ek, wk) : null
      }()) && void 0 !== kk ? kk : ik() ? 0 : Sk
    }
  },
  46023: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      blockIdOf: () => vK,
      clearWasmCameraScreen: () => qw,
      creativeItemIds: () => AT.creativeItemIds,
      decodeMapSettings: () => OK,
      drainTextRerasters: () => aY.b,
      enchantmentPerksOf: () => AT.enchantmentPerksOf,
      endGameHost: () => TQ,
      followCursorAim: () => mK,
      followMenuPrefs: () => Mi,
      loadAudio: () => eQ,
      loadClientGame: () => kQ,
      loadTextIcons: () => aY.c,
      rasterText: () => ZY.e,
      readBoardToEdit: () => HK,
      readDrawCensus: () => gK.g,
      reloadTextImages: () => aY.n,
      setTextHost: () => aY.q,
      setTextLocalPlayer: () => aY.r,
      showInCreativeInvenOf: () => AT.showInCreativeInvenOf,
      startGameHost: () => oQ,
      startShellAnalytics: () => YK,
      startSkyFeed: () => dd,
      textChanged: () => aY.w,
      warmText: () => ZY.j,
      wasmCameraScreen: () => aw,
      watchTouchWalkKeys: () => pK
    });
    var Xk = Ck(83),
      Sk = (Ck(42957), Ck(1369)),
      Tk = Ck(43165),
      wk = Ck(156);
    const ik = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Gk = Ck(26),
      Vk = Ck(7056),
      Yk = Ck(43160),
      dk = Ck(1627),
      uk = Ck(422),
      Kk = Ck(164),
      Qk = Ck(428);
    const Jk = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Qk.n.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Kk.j, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var Pk = Ck(8610),
      xk = Ck(42553),
      ck = Ck(44626);
    const Ak = ck.Jb / 4,
      yk = ck.o.PlaySound,
      Uk = ck.o.SoundReset,
      Rk = Pk.sb.ReplayFailed,
      lk = Pk.sb.RecorderEvent;
    class pk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = kk, this.memory = ek, this.audio = Ck, this.serverIds = new Int32Array(256).fill(ck.$c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(ck.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new ck.Y(kk, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.lkk(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(kk, ek) {
        const Ck = this.eventView();
        return new Uint8Array(Ck.buffer, Ck.byteOffset + kk, ek)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return ck.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return ck.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const kk = this.apiView,
          ek = ck.u.entRenderPtr(kk, 0),
          Ck = ck.u.entVisPtr(kk, 0),
          Xk = ck.u.entCapacity(kk, 0);
        if (ek !== this.renderPtr || Ck !== this.visPtr || Xk !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = ek, this.visPtr = Ck, this.capacity = Xk, this.renderBuffer = this.buffer;
          const kk = this.memoryView(Float32Array, ek, Xk * Ak, "the render array"),
            Sk = this.memoryView(Uint8Array, Ck, Xk, "the visibility array");
          this.renderCapacity = kk && Sk ? Xk : 0, this.render = kk && Sk ? kk : new Float32Array(0), this.vis = kk && Sk ? Sk : new Uint8Array(0)
        }
      }
      memoryView(kk, ek, Ck, Xk) {
        try {
          return (0, xk.r)(kk, this.memory().buffer, ek, Ck, Xk)
        } catch (Sk) {
          return this.keepCorruption(Sk), null
        }
      }
      memoryData(kk, ek, Ck, Xk) {
        try {
          return (0, xk.g)(this.memory().buffer, kk, ek, Ck, Xk)
        } catch (Sk) {
          return this.keepCorruption(Sk), null
        }
      }
      scratchData(kk, ek) {
        const Ck = this.scratch(),
          Xk = this.scratchView;
        return (null === Xk || void 0 === Xk ? void 0 : Xk.buffer) === this.memory().buffer && Xk.byteOffset === Ck && Xk.byteLength >= kk ? Xk : (this.scratchView = this.memoryData(Ck, kk, 8, ek), this.scratchView)
      }
      reportCorruption(kk) {
        this.keepCorruption(new xk.d(kk))
      }
      keepCorruption(kk) {
        if (!(kk instanceof xk.d)) throw kk;
        this.corruption ??= kk
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(kk, ek, Ck) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Xk,
          len: Sk
        } = kk;
        this.eventsPtr = Xk, this.eventsLen = Sk, this.eventsBuffer = null;
        const Tk = this.eventView();
        for (let Vk = 0; Vk < Sk;) {
          const kk = Tk.getUint32(Vk, !0),
            Ck = 65535 & kk,
            Xk = kk >>> 16,
            Sk = Vk + Pk.pb;
          if (Ck === ck.o.EntitySpawned) {
            var wk;
            if (Xk !== ck.Lb.BYTES) throw qk(Ck, Vk, Xk);
            const kk = ck.Lb.serverId(Tk, Sk);
            this.spawned(kk, ck.Lb.index(Tk, Sk), ck.Lb.kind(Tk, Sk)), null === (wk = ek.entityAdded) || void 0 === wk || wk.call(ek, kk)
          } else if ((Ck === ck.o.ChunkSlot || Ck === ck.o.EntityInfoChanged) && !(0, ck.ne)(Ck, Tk, Sk, Xk, ek)) throw qk(Ck, Vk, Xk);
          Vk = Sk + (0, Pk.ff)(Xk)
        }
        try {
          var ik;
          null === (ik = ek.afterPrescan) || void 0 === ik || ik.call(ek), this.throwCorruption(), !Ck() && this.dispatch(kk, ek, Ck) && (this.throwCorruption(), this.applyListener(), void 0 !== kk.afterWalkMs && (kk.afterWalkMs = performance.now()), ek.afterWalk(kk.kind)), this.throwCorruption()
        } catch (Gk) {
          throw Gk instanceof xk.d && (this.corruption ??= Gk), Gk
        } finally {
          Ck() || null !== this.corruption || this.applyDespawns(Sk, ek)
        }
      }
      applyDespawns(kk, ek) {
        const Ck = this.eventView();
        for (let Sk = 0; Sk < kk;) {
          const kk = Ck.getUint32(Sk, !0),
            Tk = Sk + Pk.pb;
          if ((65535 & kk) === ck.o.EntityDespawned && kk >>> 16 === ck.Lb.BYTES) {
            const kk = ck.Lb.serverId(Ck, Tk);
            var Xk;
            if (this.despawned(kk, ck.Lb.index(Ck, Tk))) null === (Xk = ek.entityRemoved) || void 0 === Xk || Xk.call(ek, kk)
          }
          Sk = Tk + (0, Pk.ff)(kk >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(kk, ek, Ck) {
        const {
          len: Xk,
          net: Sk,
          netOffsets: Tk
        } = kk;
        let wk = this.eventView(),
          ik = 0;
        const Gk = ek.netBatch;
        for (let pk = 0; pk < Xk;) {
          const kk = wk.getUint32(pk, !0),
            nk = 65535 & kk,
            fk = kk >>> 16,
            Zk = pk + Pk.pb,
            bk = ik < Sk.length && Tk[ik] === pk;
          if (bk && null !== Gk && void 0 !== Gk && Gk.joins(Sk[ik])) {
            const kk = ik;
            let Vk = Zk + (0, Pk.ff)(fk);
            for (ik++; Vk < Xk && ik < Sk.length && Tk[ik] === Vk && Gk.joins(Sk[ik]);) Vk += Pk.pb + (0, Pk.ff)(wk.getUint32(Vk, !0) >>> 16), ik++;
            const Yk = ik;
            if (Gk.run((() => {
                for (let Xk = kk; Xk < Yk && !Ck(); Xk++) ek.netEvent(Sk[Xk])
              })), Ck()) return !1;
            wk = this.eventView(), pk = Vk;
            continue
          }
          let rk = !1;
          if (bk) ek.netEvent(Sk[ik]), ik++, rk = !0;
          else if (nk === Pk.sb.LocalPlayerBound) {
            var Vk;
            if (fk !== Pk.ic) throw qk(nk, pk, fk);
            null === (Vk = ek.localPlayerBound) || void 0 === Vk || Vk.call(ek, wk.getInt32(Zk, !0)), rk = !0
          } else if (nk === Pk.sb.LocalHurt) {
            var Yk;
            if (fk !== Pk.gc) throw qk(nk, pk, fk);
            null === (Yk = ek.localHurt) || void 0 === Yk || Yk.call(ek, wk.getInt32(Zk, !0), wk.getFloat32(Zk + 4, !0), wk.getUint32(Zk + 8, !0)), rk = !0
          } else if (nk === Pk.sb.AttackHit) {
            var dk;
            if (fk !== Pk.n) throw qk(nk, pk, fk);
            const kk = wk.getFloat32(Zk, !0),
              Ck = wk.getFloat32(Zk + 4, !0),
              Xk = wk.getFloat32(Zk + 8, !0),
              Sk = wk.getUint32(Zk + 12, !0);
            null === (dk = ek.attackHit) || void 0 === dk || dk.call(ek, kk, Ck, Xk, 0 !== (Sk & Pk.C.Crit), 0 !== (Sk & Pk.C.HitSelf))
          } else if (nk === Pk.sb.PhysicsType) {
            var uk;
            if (fk !== Pk.Kc) throw qk(nk, pk, fk);
            null === (uk = ek.physicsType) || void 0 === uk || uk.call(ek, wk.getUint32(Zk, !0), wk.getInt32(Zk + 4, !0)), rk = !0
          } else if (nk === Pk.sb.VehicleEffect) {
            var Kk;
            const kk = ak(wk, Zk, fk);
            if (null === kk) throw qk(nk, pk, fk);
            null === (Kk = ek.vehicleEffect) || void 0 === Kk || Kk.call(ek, kk.op, kk.name, kk.icon, kk.level, kk.durationMs), rk = !0
          } else if (nk === Pk.sb.ZoomChanged) {
            var Qk;
            if (fk !== Pk.Re) throw qk(nk, pk, fk);
            null === (Qk = ek.zoomChanged) || void 0 === Qk || Qk.call(ek, wk.getFloat32(Zk, !0), wk.getUint8(Zk + 4)), rk = !0
          } else if (nk === Pk.sb.ZoomDisabled) {
            var Jk;
            if (0 !== fk) throw qk(nk, pk, fk);
            null === (Jk = ek.zoomDisabled) || void 0 === Jk || Jk.call(ek), rk = !0
          } else if (nk === Pk.sb.BhopDisabled) {
            var xk;
            if (0 !== fk) throw qk(nk, pk, fk);
            null === (xk = ek.bhopDisabled) || void 0 === xk || xk.call(ek), rk = !0
          } else if (nk === Pk.sb.GameCamera) {
            var Ak;
            null === (Ak = ek.gameCamera) || void 0 === Ak || Ak.call(ek, new Uint8Array(wk.buffer, wk.byteOffset + Zk, fk).slice()), rk = !0
          } else if (nk === ck.o.ChunkSlot || nk === ck.o.EntityInfoChanged);
          else if (nk >= yk && nk <= Uk) {
            if (this.audio && !this.audio.onAudioEvent(nk, wk, Zk, fk)) throw qk(nk, pk, fk)
          } else if (nk >= Rk && nk <= lk) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(nk, wk, Zk, fk)) throw qk(nk, pk, fk);
              rk = !0
            }
          } else if (nk >= ck.jd && nk <= ck.md && nk !== Pk.sb.EnvLighting) {
            if (!(0, ck.ne)(nk, wk, Zk, fk, ek)) throw qk(nk, pk, fk);
            rk = !0
          }
          if (rk) {
            if (Ck()) return !1;
            wk = this.eventView()
          }
          pk = Zk + (0, Pk.ff)(fk)
        }
        return !Ck()
      }
      applyListener() {
        var kk;
        if (!this.audio) return;
        const ek = ck.u.audioViewPtr(this.apiView, 0),
          Ck = this.memory().buffer;
        let Xk = this.audioView;
        (null === (kk = Xk) || void 0 === kk ? void 0 : kk.buffer) === Ck && Xk.byteOffset === ek || (Xk = (0, xk.g)(Ck, ek, ck.y.BYTES, 8, "the audio view"), this.audioView = Xk), Xk && this.audio.applyListener(Xk)
      }
      indexOf(kk) {
        return this.indexById.get("number" === typeof kk ? kk : +kk)
      }
      isLocal(kk) {
        return kk !== ck.$c && kk === ck.u.localId(this.apiView, 0)
      }
      Fy(kk) {
        const ek = [0, 0, 0];
        return this.readPosition("number" === typeof kk ? kk : +kk, ek) ? ek : null
      }
      readPosition(kk, ek) {
        const Ck = this.apiView;
        if (void 0 !== this.indexById.get(kk) && this.isLocal(kk)) {
          for (let kk = 0; kk < 3; kk++) ek[kk] = ck.u.localPos(Ck, 0, kk);
          return !0
        }
        return this.readDrawnPosition(kk, ek)
      }
      readDrawnPosition(kk, ek) {
        const Ck = this.apiView,
          Xk = this.indexById.get(kk);
        if (void 0 === Xk || Xk >= this.renderCapacity) return ek[0] = ek[1] = ek[2] = NaN, !1;
        const Sk = Xk * Ak;
        for (let Tk = 0; Tk < 3; Tk++) ek[Tk] = this.render[Sk + Tk] + ck.u.origin(Ck, 0, Tk);
        return !0
      }
      checkValid(kk) {
        return void 0 !== this.indexOf(kk)
      }
      isAlive(kk) {
        const ek = this.indexOf(kk);
        if (void 0 === ek) return null;
        if (this.ensureViews(), ek >= this.renderCapacity) return null;
        const Ck = this.vis[ek];
        return 0 === Ck ? null : 0 !== (Ck & ck.le.Alive)
      }
      getEntityType(kk) {
        const ek = this.indexOf(kk);
        return void 0 === ek ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : fk(this.kinds[ek])
      }
      spawned(kk, ek, Ck) {
        if (ek >= 1048576) throw new xk.d(`entity ${kk} spawned at index ${ek}`);
        this.ensureIndex(ek), this.serverIds[ek] === kk && null !== this.idStr[ek] || (this.idStr[ek] = String(kk)), this.serverIds[ek] = kk, this.kinds[ek] = Ck, this.indexById.set(kk, ek)
      }
      despawned(kk, ek) {
        let Ck = !1;
        return this.indexById.get(kk) === ek && (this.indexById.delete(kk), Ck = !0), ek < this.serverIds.length && this.serverIds[ek] === kk && (this.serverIds[ek] = ck.$c, this.kinds[ek] = 0, this.idStr[ek] = null), Ck
      }
      ensureIndex(kk) {
        const ek = this.serverIds.length;
        if (kk < ek) return;
        let Ck = 2 * ek;
        for (; Ck <= kk;) Ck *= 2;
        const Xk = new Int32Array(Ck).fill(ck.$c);
        Xk.set(this.serverIds), this.serverIds = Xk;
        const Sk = new Uint16Array(Ck);
        Sk.set(this.kinds), this.kinds = Sk;
        for (let Tk = ek; Tk < Ck; Tk++) this.idStr.push(null)
      }
      eventView() {
        const kk = this.memory().buffer;
        return kk !== this.eventsBuffer && (this.eventsBuffer = kk, this.events = new DataView(kk, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const kk = this.memory().buffer;
        this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.e_()), this.view = new DataView(kk, this.viewPtr, ck.u.BYTES), this.rereadDirectory()
      }
    }

    function nk(kk) {
      return kk >>> ck.e === ck.q.Item
    }

    function fk(kk) {
      var ek, Ck;
      const Xk = kk & ck.g;
      switch (kk >>> ck.e) {
        case ck.q.Lifeform:
          return null !== (ek = uk.i[Xk]) && void 0 !== ek ? ek : null;
        case ck.q.Throwable:
          return null !== (Ck = Jk[Xk]) && void 0 !== Ck ? Ck : null;
        case ck.q.Mesh:
          return "Mesh";
        case ck.q.Audio:
          return "AudioEntity";
        case ck.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const Zk = new TextDecoder;

    function ak(kk, ek, Ck) {
      if (Ck < Pk.te.HEAD_BYTES) return null;
      const Xk = kk.getUint32(ek, !0),
        Sk = kk.getUint32(ek + 20, !0),
        Tk = kk.getUint32(ek + 24, !0),
        wk = Pk.te.HEAD_BYTES + (0, Pk.ff)(Sk);
      if (Xk !== Pk.te.UPDATE && Xk !== Pk.te.REMOVE || Sk > Ck || wk + Tk > Ck) return null;
      const ik = (Ck, Xk) => Zk.decode(new Uint8Array(kk.buffer, kk.byteOffset + ek + Ck, Xk)),
        Gk = kk.getFloat64(ek + 12, !0);
      return {
        op: Xk,
        level: kk.getFloat64(ek + 4, !0),
        durationMs: Number.isNaN(Gk) ? null : Gk,
        name: ik(Pk.te.HEAD_BYTES, Sk),
        icon: ik(wk, Tk)
      }
    }

    function qk(kk, ek, Ck) {
      return new xk.d(`event ${kk} at ${ek} of ${Ck} bytes`)
    }
    var bk = Ck(43343),
      rk = Ck(745),
      Mk = Ck(44726);
    var jk = Ck(14307),
      Lk = Ck(43188),
      zk = Ck(2778),
      hk = Ck(13626),
      Dk = Ck(45069),
      Ek = Ck(2713),
      sk = Ck(43094);
    const Ik = ["linear", "easeIn", "easeOut", "easeInOut"],
      tk = ["feet", "eye"],
      Wk = ["movement", "camera", "cursor"],
      Hk = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function vk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (kk === ek || Number.isNaN(kk) && Number.isNaN(ek)) return !0;
      if ("object" !== typeof kk || "object" !== typeof ek || null === kk || null === ek || Array.isArray(kk) !== Array.isArray(ek)) return !1;
      const Xk = kk,
        Sk = ek;
      for (const Tk of new Set([...Object.keys(Xk), ...Object.keys(Sk)]))
        if (!Ck.includes(Tk) && !vk(Xk[Tk], Sk[Tk])) return !1;
      return !0
    }
    const mk = 1e4,
      Ok = 10,
      gk = 120,
      Nk = 128,
      Bk = 5e3,
      Fk = 1e4,
      ke = 5e3,
      ee = 200,
      Ce = 333,
      Xe = 180,
      Se = 64,
      oe = 6e5,
      Te = 64,
      we = 128,
      ie = 360,
      Ge = 90,
      Ve = 1e6,
      Ye = 1e-6,
      de = -1,
      ue = 2,
      Ke = "#000000";
    var Qe = Ck(43386);

    function Je(kk, ek, Ck, Xk) {
      if (!(Xk > 0)) return ek;
      const Sk = ek > kk ? Math.min(ek, kk + Ck / Xk) : Math.max(ek, kk - Ck / Xk);
      return Math.abs(ek - Sk) < 1e-9 ? ek : Sk
    }
    class Pe {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vy = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Ke,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(kk) {
        !this.isGoingOut() && this.sinceTurnMs < Ce ? this.waiting = {
          turn: "out",
          transition: kk
        } : (this.waiting = null, this.startOut(kk))
      }
      fadeIn(kk) {
        this.isGoingOut() ? this.sinceTurnMs < Ce ? this.waiting = {
          turn: "in",
          minMs: kk
        } : (this.waiting = null, this.startIn(kk)) : this.waiting = null
      }
      advance(kk) {
        const ek = this.waiting;
        if (null === ek) return this.step(kk);
        const Ck = Ce - this.sinceTurnMs;
        if (Ck > kk) return this.step(kk);
        const Xk = this.step(Ck);
        return this.waiting = null, "out" === ek.turn ? this.startOut(ek.transition) : this.startIn(ek.minMs), this.step(kk - Ck) || Xk
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(kk) {
        ("in" === this.phase || null === this.phase && this.clearMs < Ce) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = kk.colour), this.outMs = kk.outMs, this.holdMs = kk.holdMs, this.inMs = kk.inMs
      }
      startIn(kk) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(kk, this.inMs)
      }
      step(kk) {
        const ek = this.screen;
        this.sinceTurnMs += kk, null === this.phase && (this.clearMs += kk);
        let Ck = !1,
          Xk = kk;
        if ("out" === this.phase) {
          const Sk = (1 - ek.alpha) * this.outMs;
          if (ek.alpha = Je(ek.alpha, 1, kk, this.outMs), ek.alpha < 1) return !1;
          this.phase = "hold", this.vy = 0, Xk = Math.max(0, kk - Sk), Ck = !0
        }
        let Sk = kk;
        if ("hold" === this.phase) {
          this.vy += Xk;
          const kk = Math.min(this.vy - this.holdMs, this.sinceTurnMs - Ce);
          if (kk < 0 || Ck) return Ck;
          this.phase = "in", this.sinceTurnMs = kk, Sk = kk
        }
        return "in" === this.phase && (ek.alpha = Je(ek.alpha, 0, Sk, this.inMs), ek.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Ck
      }
    }
    const xe = {
      rD: 0,
      zD: 0
    };

    function ce(kk, ek) {
      return ek[0] = kk[0], ek[1] = kk[1], ek[2] = kk[2], ek
    }

    function Ae(kk, ek) {
      return ce(kk.position, ek.position), ek.heading = kk.heading, ek.pitch = kk.pitch, ek.fov = kk.fov, ek
    }

    function ye(kk, ek) {
      return Array.isArray(kk) && kk.length === ek && kk.every(Number.isFinite)
    }

    function Ue(kk) {
      return ye(kk.position, 3) && Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) && Number.isFinite(kk.fov)
    }
    const Re = Ik,
      le = Wk,
      pe = tk;

    function ne(kk, ek, Ck, Xk) {
      return Number.isFinite(kk) ? Math.min(Ck, Math.max(ek, kk)) : Xk
    }

    function fe(kk, ek, Ck) {
      return void 0 !== kk && Number.isFinite(kk) ? Math.min(Ck, Math.max(ek, kk)) : void 0
    }

    function Ze(kk) {
      const ek = Ve;
      return [Math.min(ek, Math.max(-ek, kk[0])), Math.min(ek, Math.max(-ek, kk[1])), Math.min(ek, Math.max(-ek, kk[2]))]
    }

    function ae(kk) {
      return "string" === typeof kk ? kk : ye(kk, 3) ? Ze(kk) : void 0
    }
    const qe = new RegExp("^-[1-9][0-9]*$");

    function be(kk) {
      return "string" === typeof kk && qe.test(kk)
    }

    function re(kk) {
      const ek = [];
      if (!Array.isArray(kk)) return ek;
      for (const Ck of kk.slice(0, Te)) {
        const kk = ae(Ck);
        void 0 === kk || "string" === typeof kk && !be(kk) || ek.push(kk)
      }
      return ek
    }

    function Me(kk) {
      if (!ye(kk, 3)) return;
      const ek = Math.max(Math.abs(kk[0]), Math.abs(kk[1]), Math.abs(kk[2])),
        Ck = Math.hypot(kk[0] / ek, kk[1] / ek, kk[2] / ek);
      return 0 === ek || ek * Ck < Ye ? void 0 : [kk[0] / ek / Ck, kk[1] / ek / Ck, kk[2] / ek / Ck]
    }

    function je(kk) {
      if (void 0 !== kk) return "string" === typeof kk ? Re.includes(kk) ? kk : void 0 : ye(kk, 4) ? [ne(kk[0], 0, 1, 0), ne(kk[1], de, ue, 0), ne(kk[2], 0, 1, 1), ne(kk[3], de, ue, 1)] : "linear"
    }

    function Le(kk) {
      if (kk) return {
        maxYaw: ne(kk.maxYaw, 0, Xe, 0),
        maxPitch: ne(kk.maxPitch, 0, Xe, 0),
        returnMs: fe(kk.returnMs, 0, Fk)
      }
    }
    const ze = new RegExp("^#[0-9a-fA-F]{6}$");

    function he(kk) {
      var ek;
      if ("object" !== typeof kk || null === kk) return;
      const Ck = ke,
        Xk = ee;
      return {
        colour: "string" === typeof kk.colour && ze.test(kk.colour) ? kk.colour : Ke,
        outMs: ne(kk.outMs, Xk, Ck, Xk),
        holdMs: ne(null !== (ek = kk.holdMs) && void 0 !== ek ? ek : 0, 0, Ck, 0),
        inMs: ne(kk.inMs, Xk, Ck, Xk)
      }
    }

    function De(kk) {
      return !0 === kk || void 0
    }

    function Ee(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const ek = kk.lookAt;
      return Number.isFinite(kk.timeMs) && ye(kk.position, 3) && (void 0 === ek || "string" === typeof ek || ye(ek, 3))
    }

    function se(kk) {
      return {
        ...kk,
        timeMs: ne(kk.timeMs, 0, oe, 0),
        position: Ze(kk.position),
        lookAt: ae(kk.lookAt),
        lookDirection: Me(kk.lookDirection),
        fov: fe(kk.fov, Ok, gk),
        easing: je(kk.easing)
      }
    }

    function Ie(kk) {
      const ek = [];
      if (!Array.isArray(kk)) return ek;
      for (const Ck of kk.slice(0, Se)) {
        if (!Ee(Ck)) continue;
        const kk = se(Ck);
        (0 === ek.length || kk.timeMs > ek[ek.length - 1].timeMs) && ek.push(kk)
      }
      return ek
    }
    var te = Ck(43388),
      We = Ck(4198);

    function He(kk, ek) {
      for (let Ck = 0; Ck < ek.length; Ck++) ek[Ck] = kk[Ck]
    }

    function ve(kk, ek) {
      var Ck;
      return null !== (Ck = kk.fov) && void 0 !== Ck ? Ck : ek.getDefaultFov()
    }

    function me(kk, ek, Ck, Xk, Sk) {
      const Tk = 2 / Xk,
        wk = Math.exp(-Tk * Sk);
      for (let ik = 0; ik < kk.length; ik++) {
        const Xk = kk[ik] - Ck[ik],
          Gk = (ek[ik] + Tk * Xk) * Sk;
        kk[ik] = Ck[ik] + (Xk + Gk) * wk, ek[ik] = (ek[ik] - Tk * Gk) * wk
      }
    }
    class Oe {
      constructor(kk, ek, Ck, Xk) {
        var Sk, Tk, wk, ik, Gk;
        this.settings = kk, this.fd = ek, this.targets = Ck, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.rM = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, sk.o)((0, Ek.h)(null !== (Sk = kk.viewHeading) && void 0 !== Sk ? Sk : 0)),
          pitch: (0, sk.h)((0, Ek.h)(null !== (Tk = kk.viewElevation) && void 0 !== Tk ? Tk : 45))
        }, this.closestDistance = null !== (wk = kk.closestDistance) && void 0 !== wk ? wk : Math.min(6, null !== (ik = kk.furthestDistance) && void 0 !== ik ? ik : 1 / 0), this.furthestDistance = null !== (Gk = kk.furthestDistance) && void 0 !== Gk ? Gk : Math.max(64, this.closestDistance);
        const Vk = (0, sk.g)(this.base.heading, this.base.pitch, this.forward),
          Yk = Xk.position,
          dk = this.closestDistance;
        this.goal = [Yk[0] + Vk[0] * dk, Yk[1] + Vk[1] * dk, Yk[2] + Vk[2] * dk, dk, this.base.heading, this.base.pitch]
      }
      update(kk, ek, Ck) {
        var Xk, Sk;
        this.placeGoal(null !== (Xk = this.settings.fov) && void 0 !== Xk ? Xk : this.fd.getBaseFov()), this.goal[4] = (0, sk.u)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Tk = null !== (Sk = this.settings.smoothMs) && void 0 !== Sk ? Sk : 400;
        !this.started || Tk < 1 ? (He(this.goal, this.smoothed), this.rM.fill(0), this.started = !0) : me(this.smoothed, this.rM, this.goal, Tk, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, sk.h)(this.smoothed[5]), ek.apply(this.angles, Ck);
        const wk = (0, sk.g)(Ck.heading, Ck.pitch, this.forward);
        for (let ik = 0; ik < 3; ik++) Ck.position[ik] = this.smoothed[ik] - wk[ik] * this.smoothed[3];
        Ck.fov = ve(this.settings, this.fd)
      }
      continueFrom(kk) {
        kk instanceof Oe && (He(kk.goal, this.goal), He(kk.smoothed, this.smoothed), He(kk.rM, this.rM), this.framedTargets = kk.framedTargets, this.started = kk.started)
      }
      reset() {
        this.rM.fill(0), this.started = !1
      }
      placeGoal(kk) {
        var ek;
        let Ck = 0;
        for (const Vk of this.settings.targets) {
          const kk = this.targets.currentAimPoint(Vk);
          kk && ce(kk, this.pointAt(Ck++))
        }
        if (Ck > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const kk = this.targets.aimPoint(this.fd.localPlayerId);
          kk && ce(kk, this.pointAt(Ck++))
        }
        const Xk = this.goal;
        if (0 === Ck) return void(Xk[3] = this.withinDistances(Xk[3]));
        for (let Vk = 0; Vk < 3; Vk++) {
          let kk = 1 / 0,
            ek = -1 / 0;
          for (let Xk = 0; Xk < Ck; Xk++) kk = Math.min(kk, this.points[Xk][Vk]), ek = Math.max(ek, this.points[Xk][Vk]);
          Xk[Vk] = (kk + ek) / 2
        }
        let Sk = 0;
        for (let Vk = 0; Vk < Ck; Vk++) {
          const kk = this.points[Vk];
          Sk = Math.max(Sk, Math.hypot(kk[0] - Xk[0], kk[1] - Xk[1], kk[2] - Xk[2]))
        }
        const Tk = Math.tan((0, Ek.h)(kk) / 2),
          wk = Math.atan(Tk * (!0 === this.settings.letterbox ? We.g : 1)),
          ik = Math.atan(Tk * this.fd.getAspectRatio()),
          Gk = (Sk + (null !== (ek = this.settings.padding) && void 0 !== ek ? ek : 2)) / Math.sin(Math.min(wk, ik));
        Xk[3] = this.withinDistances(Gk)
      }
      withinDistances(kk) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, kk))
      }
      pointAt(kk) {
        return kk === this.points.length && this.points.push([0, 0, 0]), this.points[kk]
      }
    }
    class ge {
      constructor(kk) {
        this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.gI = 0, this.pointedAt = null
      }
      continueFrom(kk) {
        this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.gI = kk.gI)
      }
      update(kk, ek) {
        const Ck = this.limits;
        if (!Ck) return;
        const Xk = Number.isFinite(ek.rD) ? ek.rD : 0,
          Sk = Number.isFinite(ek.zD) ? ek.zD : 0;
        if (ek.pointedAt) this.gI = 0, this.pointedAt = {
          heading: ek.pointedAt.heading,
          pitch: ek.pointedAt.pitch
        };
        else if (0 !== Xk || 0 !== Sk) this.gI = 0, this.yawOffset += Xk, this.pitchOffset += Sk;
        else {
          const ek = Math.max(0, this.gI + kk - 200) - Math.max(0, this.gI - 200);
          if (this.gI += kk, void 0 !== Ck.returnMs && ek > 0) {
            const kk = Ck.returnMs > 0 ? Math.exp(-3 * ek / Ck.returnMs) : 0;
            this.yawOffset *= kk, this.pitchOffset *= kk
          }
        }
        this.clampOffsets(Ck)
      }
      clampOffsets(kk) {
        if (kk.maxYaw >= 180) this.yawOffset = (0, sk.r)(0, this.yawOffset);
        else {
          const ek = (0, Ek.h)(kk.maxYaw);
          this.yawOffset = Math.max(-ek, Math.min(ek, this.yawOffset))
        }
        const ek = (0, Ek.h)(kk.maxPitch);
        this.pitchOffset = Math.max(-ek, Math.min(ek, this.pitchOffset))
      }
      apply(kk, ek) {
        this.pointedAt && this.limits && (this.yawOffset = (0, sk.r)(kk.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - kk.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Ck = (0, sk.h)(kk.pitch + this.pitchOffset);
        this.pitchOffset = Ck - kk.pitch, ek.heading = (0, sk.o)(kk.heading + this.yawOffset), ek.pitch = Ck
      }
      unapply(kk, ek) {
        ek.heading = (0, sk.o)(kk.heading - this.yawOffset), ek.pitch = (0, sk.h)(kk.pitch - this.pitchOffset)
      }
    }
    const Ne = 1e-6;

    function Be(kk) {
      return Math.sqrt(kk[0] * kk[0] + kk[1] * kk[1] + kk[2] * kk[2])
    }

    function Fe(kk, ek, Ck, Xk, Sk) {
      const Tk = Sk * Sk,
        wk = Tk * Sk;
      return (2 * wk - 3 * Tk + 1) * kk + (wk - 2 * Tk + Sk) * ek + (-2 * wk + 3 * Tk) * Ck + (wk - Tk) * Xk
    }

    function kC(kk, ek, Ck, Xk, Sk) {
      const Tk = Sk * Sk;
      return (6 * Tk - 6 * Sk) * kk + (3 * Tk - 4 * Sk + 1) * ek + (-6 * Tk + 6 * Sk) * Ck + (3 * Tk - 2 * Sk) * Xk
    }

    function eC(kk, ek) {
      const Ck = ek[0] - kk[0],
        Xk = ek[1] - kk[1],
        Sk = ek[2] - kk[2];
      return Math.sqrt(Ck * Ck + Xk * Xk + Sk * Sk)
    }

    function CC(kk, ek, Ck, Xk, Sk, Tk) {
      for (let wk = 0; wk < 3; wk++) Tk[wk] = Sk ? kk[wk] * Xk : Ck[wk] - ek[wk];
      return Sk && function(kk, ek) {
        const Ck = Be(kk);
        if (Ck > ek) {
          const Xk = ek / Ck;
          kk[0] *= Xk, kk[1] *= Xk, kk[2] *= Xk
        }
      }(Tk, 3 * eC(ek, Ck)), Tk
    }

    function XC(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < 3; Sk++) Xk[Sk] = 6 * (ek[Sk] - kk[Sk]) - 2 * Ck[Sk];
      if (Be(Xk) < Ne)
        for (let Sk = 0; Sk < 3; Sk++) Xk[Sk] = ek[Sk] - kk[Sk];
      return Xk
    }

    function SC(kk, ek) {
      return [2 * ek[0] - kk[0], 2 * ek[1] - kk[1], 2 * ek[2] - kk[2]]
    }

    function oC(kk, ek, Ck, Xk, Sk, Tk, wk) {
      if (!Tk && !wk) return 0;
      const ik = Tk ? kk : 2 * ek - Ck,
        Gk = wk ? Ck : 2 * ek - kk,
        Vk = Tk ? Xk : Sk,
        Yk = wk ? Sk : Xk,
        dk = (ek - ik) / Vk,
        uk = (Gk - ek) / Yk;
      if (dk * uk <= 0) return 0;
      const Kk = (Gk - ik) / (Vk + Yk),
        Qk = 3 * Math.min(Math.abs(dk), Math.abs(uk));
      return Math.max(-Qk, Math.min(Qk, Kk))
    }

    function TC(kk, ek, Ck, Xk, Sk, Tk, wk) {
      const {
        u: ik,
        segmentMs: Gk
      } = kk;
      if (!kk.curved) return Ck + (Xk - Ck) * ik;
      return Fe(Ck, oC(ek, Ck, Xk, kk.beforeMs, Gk, Tk, !0) * Gk, Xk, oC(Ck, Xk, Sk, Gk, kk.afterMs, !0, wk) * Gk, ik)
    }

    function wC(kk) {
      return Math.abs(kk.pitch) >= sk.d
    }
    class iC {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.nodes = kk, this.prevNodes = Ck, this.nextNodes = Xk, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = kk.map(((kk, Ck) => this.nodeTangent(ek, Sk, Ck)))
      }
      sample(kk, ek, Ck) {
        const {
          index: Xk,
          toIndex: Sk,
          segmentMs: Tk,
          curved: wk
        } = kk, ik = this.fromAngles, Gk = this.toAngles, Vk = this.nodeAngles(Xk, Ck.position, ek, ik), Yk = this.nodeAngles(Sk, Ck.position, ek, Gk);
        if (Tk > 0 && "aim" !== Vk && "aim" !== Yk && this.liveTangent(kk, ik)) return Ck.heading = (0, sk.o)(ik.heading), void(Ck.pitch = ik.pitch);
        if ("none" === Vk && "none" === Yk) return;
        !wk && Tk > 0 && ("tangent" === Vk && this.liveTangent(kk, ik), "tangent" === Yk && this.liveTangent(kk, Gk)), "none" === Vk ? (0, sk.j)(Gk, ik) : "none" === Yk && (0, sk.j)(ik, Gk);
        const dk = wk && kk.beforeIndex >= 0 && "none" !== this.nodeAngles(kk.beforeIndex, Ck.position, ek, this.beforeAngles),
          uk = wk && kk.afterIndex >= 0 && "none" !== this.nodeAngles(kk.afterIndex, Ck.position, ek, this.afterAngles),
          Kk = (0, sk.u)(ik.heading, Gk.heading),
          Qk = TC(kk, dk ? (0, sk.u)(ik.heading, this.beforeAngles.heading) : 0, ik.heading, Kk, uk ? (0, sk.u)(Kk, this.afterAngles.heading) : 0, dk, uk);
        Ck.heading = (0, sk.o)(Qk), Ck.pitch = (0, sk.h)(TC(kk, this.beforeAngles.pitch, ik.pitch, Gk.pitch, this.afterAngles.pitch, dk, uk))
      }
      nodeAngles(kk, ek, Ck, Xk) {
        const Sk = this.rawNodeAngles(kk, ek, Ck, Xk);
        return "none" !== Sk && wC(Xk) && !this.borrowHeading(this.prevNodes[kk], ek, Ck, Xk) && this.borrowHeading(this.nextNodes[kk], ek, Ck, Xk), Sk
      }
      borrowHeading(kk, ek, Ck, Xk) {
        const Sk = this.borrowedAngles;
        return !(kk < 0 || "none" === this.rawNodeAngles(kk, ek, Ck, Sk) || wC(Sk)) && (Xk.heading = Sk.heading, !0)
      }
      rawNodeAngles(kk, ek, Ck, Xk) {
        const Sk = this.nodes[kk].keyframe;
        if (Sk.lookDirection) return (0, sk.k)(Sk.lookDirection, Xk), "aim";
        if (void 0 !== Sk.lookAt) {
          const kk = Ck(Sk.lookAt);
          if (kk) return (0, sk.n)(ek, kk, Xk), "aim"
        }
        const Tk = this.tangents[kk];
        return Tk ? ((0, sk.j)(Tk, Xk), "tangent") : "none"
      }
      liveTangent(kk, ek) {
        const Ck = this.nodes[kk.index].position,
          Xk = this.nodes[kk.toIndex].position,
          Sk = this.derivative;
        for (let Tk = 0; Tk < 3; Tk++) Sk[Tk] = kC(Ck[Tk], kk.fromTangent[Tk], Xk[Tk], kk.toTangent[Tk], kk.u);
        return Be(Sk) > 1e-9 ? ((0, sk.k)(Sk, ek), !0) : !(eC(Ck, Xk) < Ne) && ((0, sk.k)(XC(Ck, Xk, kk.u < .5 ? kk.toTangent : kk.fromTangent, Sk), ek), !0)
      }
      nodeTangent(kk, ek, Ck) {
        var Xk;
        const Sk = kk[Ck];
        if (Be(Sk) > 1e-9) return (0, sk.k)(Sk, {
          heading: 0,
          pitch: 0
        });
        const Tk = null !== (Xk = this.restDirectionTo(Ck, Ck + 1, kk, ek)) && void 0 !== Xk ? Xk : this.restDirectionTo(Ck, Ck - 1, kk, ek);
        return Tk ? (0, sk.k)(Tk, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(kk, ek, Ck, Xk) {
        const Sk = this.nodes[kk],
          Tk = this.nodes[ek];
        if (!Tk || eC(Sk.position, Tk.position) < Ne) return null;
        const [wk, ik] = ek > kk ? [Sk, Tk] : [Tk, Sk], Gk = CC(Ck[ek], wk.position, ik.position, ik.timeMs - wk.timeMs, Xk, [0, 0, 0]);
        return XC(wk.position, ik.position, Gk, [0, 0, 0])
      }
    }

    function GC(kk, ek) {
      const Ck = kk.lookDirection || ek.lookDirection ? function(kk, ek) {
        if (!kk || !ek) return kk === ek;
        const Ck = Be(kk),
          Xk = Be(ek);
        return Math.hypot(kk[0] / Ck - ek[0] / Xk, kk[1] / Ck - ek[1] / Xk, kk[2] / Ck - ek[2] / Xk) < Ne
      }(kk.lookDirection, ek.lookDirection) : (Xk = kk.lookAt, Sk = ek.lookAt, "object" !== typeof Xk || "object" !== typeof Sk ? Xk === Sk : eC(Xk, Sk) < Ne);
      var Xk, Sk;
      return eC(kk.position, ek.position) < Ne && kk.fov === ek.fov && Ck
    }
    class VC {
      constructor(kk, ek, Ck) {
        if (this.smooth = ek, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === kk.length) throw new Error("A camera path needs at least one keyframe");
        for (let wk = 1; wk < kk.length; wk++)
          if (!(kk[wk].timeMs > kk[wk - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = kk.map((kk => {
          var ek;
          return {
            timeMs: kk.timeMs,
            position: [...kk.position],
            keyframe: kk,
            easing: (0, Qe.s)(null !== (ek = kk.easing) && void 0 !== ek ? ek : "linear")
          }
        }));
        const Xk = this.nodes[0],
          Sk = this.nodes[this.nodes.length - 1],
          Tk = Ck && this.nodes.length > 1;
        Tk && !GC(Xk.keyframe, Sk.keyframe) && this.nodes.push({
          ...Xk,
          timeMs: Sk.timeMs + (Sk.timeMs - Xk.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Tk ? this.nodes[this.nodes.length - 1].timeMs - Xk.timeMs : 0, this.prevNodes = this.nodes.map(((kk, ek) => this.neighbour(ek, -1))), this.nextNodes = this.nodes.map(((kk, ek) => this.neighbour(ek, 1))), this.prevGaps = this.prevNodes.map(((kk, ek) => kk >= 0 ? this.gapMs(ek, -1) : 0)), this.nextGaps = this.nextNodes.map(((kk, ek) => kk >= 0 ? this.gapMs(ek, 1) : 0)), this.velocities = this.nodes.map(((kk, ek) => {
          const Ck = this.prevNodes[ek],
            Xk = this.nextNodes[ek];
          return function(kk, ek, Ck, Xk, Sk, Tk) {
            if (Tk[0] = 0, Tk[1] = 0, Tk[2] = 0, !kk && !Ck) return Tk;
            const wk = null !== kk && void 0 !== kk ? kk : SC(null !== Ck && void 0 !== Ck ? Ck : ek, ek),
              ik = null !== Ck && void 0 !== Ck ? Ck : SC(null !== kk && void 0 !== kk ? kk : ek, ek),
              Gk = kk ? Xk : Sk,
              Vk = Ck ? Sk : Xk,
              Yk = eC(wk, ek),
              dk = eC(ek, ik);
            if (Yk < Ne || dk < Ne) return Tk;
            const uk = Math.sqrt(Yk),
              Kk = Math.sqrt(dk),
              Qk = (uk + Kk) / (Gk + Vk);
            for (let Jk = 0; Jk < 3; Jk++) {
              const kk = (ek[Jk] - wk[Jk]) / uk - (ik[Jk] - wk[Jk]) / (uk + Kk) + (ik[Jk] - ek[Jk]) / Kk;
              Tk[Jk] = kk * Qk
            }
            return Tk
          }(Ck >= 0 ? this.nodes[Ck].position : null, kk.position, Xk >= 0 ? this.nodes[Xk].position : null, this.prevGaps[ek], this.nextGaps[ek], [0, 0, 0])
        })), this.aim = new iC(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ek)
      }
      sample(kk, ek, Ck, Xk) {
        const Sk = this.findSegment(this.pathTime(kk));
        this.samplePosition(Sk, Xk.position), this.aim.sample(Sk, ek, Xk);
        const {
          beforeIndex: Tk,
          afterIndex: wk
        } = Sk;
        Xk.fov = TC(Sk, Tk >= 0 ? this.fovAt(Tk, Ck) : 0, this.fovAt(Sk.index, Ck), this.fovAt(Sk.toIndex, Ck), wk >= 0 ? this.fovAt(wk, Ck) : 0, Tk >= 0, wk >= 0)
      }
      pathTime(kk) {
        const ek = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || kk <= ek) return kk;
        const Ck = kk - ek;
        return ek + Ck - this.loopMs * Math.floor(Ck / this.loopMs)
      }
      findSegment(kk) {
        const ek = this.nodes,
          Ck = this.segment;
        let Xk = Ck.index;
        for (kk < ek[Xk].timeMs && (Xk = 0); Xk < ek.length - 2 && ek[Xk + 1].timeMs <= kk;) Xk++;
        const Sk = Math.min(Xk + 1, ek.length - 1),
          Tk = ek[Sk].timeMs - ek[Xk].timeMs;
        return Ck.index = Xk, Ck.toIndex = Sk, Ck.segmentMs = Tk, Ck.u = Tk > 0 ? (0, Qe.r)((kk - ek[Xk].timeMs) / Tk, ek[Xk].easing) : 1, Ck.curved = this.smooth && Tk > 0, Ck.beforeIndex = this.prevNodes[Xk], Ck.afterIndex = this.nextNodes[Sk], Ck.beforeMs = this.prevGaps[Xk], Ck.afterMs = this.nextGaps[Sk], Ck
      }
      samplePosition(kk, ek) {
        const {
          fromTangent: Ck,
          toTangent: Xk,
          curved: Sk
        } = kk, Tk = this.nodes[kk.index].position, wk = this.nodes[kk.toIndex].position;
        CC(this.velocities[kk.index], Tk, wk, kk.segmentMs, Sk, Ck), CC(this.velocities[kk.toIndex], Tk, wk, kk.segmentMs, Sk, Xk);
        const ik = kk.u;
        for (let Gk = 0; Gk < 3; Gk++) ek[Gk] = Sk ? Fe(Tk[Gk], Ck[Gk], wk[Gk], Xk[Gk], ik) : Tk[Gk] + (wk[Gk] - Tk[Gk]) * ik
      }
      fovAt(kk, ek) {
        var Ck;
        return null !== (Ck = this.nodes[kk].keyframe.fov) && void 0 !== Ck ? Ck : ek
      }
      neighbour(kk, ek) {
        const Ck = this.nodes.length - 1,
          Xk = kk + ek;
        return Xk >= 0 && Xk <= Ck ? Xk : this.loopMs <= 0 || Ck < 2 ? -1 : Xk < 0 ? Ck - 1 : 1
      }
      gapMs(kk, ek) {
        const Ck = this.nodes.length - 1;
        if (1 === ek) {
          const ek = kk === Ck ? 0 : kk;
          return this.nodes[ek + 1].timeMs - this.nodes[ek].timeMs
        }
        const Xk = 0 === kk ? Ck : kk;
        return this.nodes[Xk].timeMs - this.nodes[Xk - 1].timeMs
      }
    }

    function YC(kk, ek, Ck) {
      return null !== Ck && Number.isFinite(Ck) ? (kk.set(ek, Ck), Ck) : kk.get(ek)
    }
    class dC {
      constructor(kk) {
        this.fd = kk, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ek => kk.getEntityPosition(ek), this.readAimPoint = ek => kk.getEntityAimPoint(ek)
      }
      aimPoint(kk) {
        return "string" !== typeof kk ? ye(kk, 3) ? kk : null : this.resolve(kk, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(kk) {
        const ek = "string" === typeof kk ? this.fd.getEntityAimPoint(kk) : kk;
        return ek && ye(ek, 3) ? ek : null
      }
      feetPosition(kk) {
        return this.resolve(kk, this.readFeet, this.lastFeet)
      }
      heading(kk) {
        const ek = YC(this.lastHeadings, kk, this.fd.getEntityHeading(kk));
        return void 0 !== ek ? ek : kk === this.fd.localPlayerId ? 0 : this.heading(this.fd.localPlayerId)
      }
      pitch(kk) {
        var ek;
        return null !== (ek = YC(this.lastPitches, kk, this.fd.getEntityPitch(kk))) && void 0 !== ek ? ek : 0
      }
      lookHeading(kk) {
        var ek;
        return null !== (ek = YC(this.lastLookHeadings, kk, this.fd.getEntityLookHeading(kk))) && void 0 !== ek ? ek : this.heading(kk)
      }
      resolve(kk, ek, Ck) {
        const Xk = ek(kk);
        let Sk = Ck.get(kk);
        return Xk && ye(Xk, 3) ? (Sk || (Sk = [0, 0, 0], Ck.set(kk, Sk)), Sk[0] = Xk[0], Sk[1] = Xk[1], Sk[2] = Xk[2], Sk) : Sk || (kk === this.fd.localPlayerId ? null : this.resolve(this.fd.localPlayerId, ek, Ck))
      }
    }
    const uC = 20 * Math.PI / 180,
      KC = Math.cos(uC);
    class QC {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(kk, ek, Ck, Xk) {
        this.advance(Xk);
        const Sk = this.slice;
        kk < ek && (kk < this.nearest[Sk] || !this.holdsAlong(Sk, Ck)) && (this.nearest[Sk] = kk, this.nearestDir.set(Ck, 3 * Sk));
        let Tk = Math.min(kk, ek);
        for (let Gk = 0; Gk < 8; Gk++) this.nearest[Gk] < Tk && this.holdsAlong(Gk, Ck) && (Tk = this.nearest[Gk]);
        const wk = this.distance,
          ik = wk < 0 || Tk <= wk ? Tk : Tk + (wk - Tk) * Math.exp(-Xk / 150);
        return ek - ik < .001 ? (this.reset(), ek) : (this.distance = ik, ik)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      rek(kk) {
        this.distance = kk.distance, this.nearest.set(kk.nearest), this.nearestDir.set(kk.nearestDir), this.slice = kk.slice, this.sliceLeftMs = kk.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(kk, ek) {
        const Ck = 3 * kk;
        return ek[0] * this.nearestDir[Ck] + ek[1] * this.nearestDir[Ck + 1] + ek[2] * this.nearestDir[Ck + 2] >= KC
      }
      advance(kk) {
        if (kk >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= kk; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function JC(kk) {
      return {
        heading: kk.heading,
        pitch: kk.pitch
      }
    }

    function PC(kk, ek) {
      Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) || (0, sk.j)(ek, kk)
    }

    function xC(kk, ek, Ck, Xk, Sk) {
      if (ek) return void(0, sk.k)(ek, Sk);
      const Tk = Xk.aimPoint(Ck);
      Tk && (0, sk.n)(kk, Tk, Sk)
    }
    class cC {
      constructor(kk, ek, Ck, Xk) {
        this.settings = kk, this.fd = ek, this.targets = Ck, this.base = void 0, this.base = JC(Xk)
      }
      update(kk, ek, Ck) {
        var Xk;
        const Sk = this.settings;
        ce(Sk.position, Ck.position), xC(Sk.position, Sk.lookDirection, null !== (Xk = Sk.lookAt) && void 0 !== Xk ? Xk : this.fd.localPlayerId, this.targets, this.base), ek.apply(this.base, Ck), Ck.fov = ve(Sk, this.fd)
      }
      continueFrom(kk) {
        kk instanceof cC && (0, sk.j)(kk.base, this.base)
      }
      reset(kk) {
        PC(this.base, kk)
      }
    }
    class AC {
      constructor(kk, ek, Ck, Xk) {
        this.settings = kk, this.fd = ek, this.targets = Ck, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.rM = [0, 0, 0], this.started = !1, this.pull = new QC, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new te.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = JC(Xk), this.goal = [...Xk.position]
      }
      update(kk, ek, Ck, Xk) {
        var Sk, Tk;
        const wk = this.settings,
          ik = null !== (Sk = wk.target) && void 0 !== Sk ? Sk : this.fd.localPlayerId,
          Gk = this.targets.feetPosition(ik),
          Vk = "eye" === wk.anchor,
          Yk = Vk && !wk.lookDirection && void 0 === wk.lookAt;
        this.drag.update(Xk);
        let dk = !1;
        var uk, Kk;
        Gk && (dk = this.foundFeet && eC(this.lastFeet, Gk) > 32 + .1 * kk, ce(Gk, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (uk = Vk ? this.targets.aimPoint(ik) : null) && void 0 !== uk ? uk : Gk, ik), Yk || this.drag.orbit(this.goal, null !== (Kk = this.targets.aimPoint(ik)) && void 0 !== Kk ? Kk : Gk));
        const Qk = null !== (Tk = wk.smoothMs) && void 0 !== Tk ? Tk : 0;
        !this.started || Qk < 1 || dk ? (ce(this.goal, this.smoothed), this.rM.fill(0), this.started = !0) : me(this.smoothed, this.rM, this.goal, Qk, kk), dk && this.pull.reset(), ce(this.smoothed, Ck.position);
        const Jk = !0 === wk.avoidTerrain ? this.pullIn(ik, kk, Ck) : 1;
        let Pk = this.goal;
        if ("target" === wk.offsetSpace) Pk = Ck.position;
        else if (Jk < 1) {
          Pk = this.aimOrigin;
          for (let kk = 0; kk < 3; kk++) Pk[kk] = Ck.position[kk] + (this.goal[kk] - this.smoothed[kk]) * Jk
        }
        if (Yk) {
          const ek = this.targets.lookHeading(ik),
            Ck = this.targets.pitch(ik),
            Xk = 1 - Math.exp(-kk / 50),
            Sk = (0, sk.o)(this.eyeHeading + (0, sk.r)(this.eyeHeading, ek) * Xk),
            Tk = this.eyePitch + (Ck - this.eyePitch) * Xk,
            wk = ik !== this.fd.localPlayerId && Number.isFinite(Sk) && Number.isFinite(Tk) && !dk;
          this.eyeHeading = wk ? Sk : (0, sk.o)(ek), this.eyePitch = wk ? Tk : Ck, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var xk;
          this.eyeHeading = NaN, this.eyePitch = NaN, xC(Pk, wk.lookDirection, null !== (xk = wk.lookAt) && void 0 !== xk ? xk : ik, this.targets, this.base)
        }
        ek.apply(Yk && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ck), Ck.fov = ve(wk, this.fd)
      }
      continueFrom(kk) {
        kk instanceof AC && vk(kk.settings.target, this.settings.target) && ((0, sk.j)(kk.base, this.base), ce(kk.goal, this.goal), ce(kk.lastFeet, this.lastFeet), this.foundFeet = kk.foundFeet, ce(kk.smoothed, this.smoothed), ce(kk.rM, this.rM), this.started = kk.started, this.eyeHeading = kk.eyeHeading, this.eyePitch = kk.eyePitch, kk.settings.anchor === this.settings.anchor && this.drag.rek(kk.drag), !0 === kk.settings.avoidTerrain && this.pull.rek(kk.pull))
      }
      reset(kk) {
        PC(this.base, kk), this.rM.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(kk, ek, Ck) {
        const Xk = this.targets.aimPoint(kk),
          Sk = Ck.position,
          Tk = Xk ? eC(Xk, Sk) : NaN;
        if (!Xk || !(Tk > 0)) return this.pull.reset(), 1;
        const wk = this.toCamera;
        for (let Gk = 0; Gk < 3; Gk++) wk[Gk] = (Sk[Gk] - Xk[Gk]) / Tk;
        const ik = this.pull.update(function(kk, ek, Ck, Xk) {
          const Sk = kk.raycastTerrain(ek, Ck, Xk);
          return null !== Sk && Number.isFinite(Sk) ? Math.min(Xk, Math.max(0, Sk - .2)) : Xk
        }(this.fd, Xk, wk, Tk), Tk, wk, ek);
        if (ik >= Tk) return 1;
        for (let Gk = 0; Gk < 3; Gk++) Sk[Gk] = Xk[Gk] + wk[Gk] * ik;
        return ik / Tk
      }
      placeGoal(kk, ek) {
        const Ck = this.settings.offset;
        let Xk = Ck[0],
          Sk = Ck[2];
        if ("target" === this.settings.offsetSpace) {
          const kk = this.targets.heading(ek),
            Tk = Math.cos(kk),
            wk = Math.sin(kk);
          Xk = Ck[0] * Tk + Ck[2] * wk, Sk = -Ck[0] * wk + Ck[2] * Tk
        }
        this.goal[0] = kk[0] + Xk, this.goal[1] = kk[1] + Ck[1], this.goal[2] = kk[2] + Sk
      }
    }
    class yC {
      constructor(kk, ek, Ck, Xk) {
        var Sk, Tk;
        this.settings = kk, this.fd = ek, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = kk.keyframes.length > 0 ? new VC(kk.keyframes, null === (Sk = kk.smooth) || void 0 === Sk || Sk, null !== (Tk = kk.loop) && void 0 !== Tk && Tk) : null, this.base = Ae(Xk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = kk => Ck.aimPoint(kk)
      }
      update(kk, ek, Ck) {
        this.elapsedMs += kk;
        const Xk = ve(this.settings, this.fd);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Xk, this.base) : this.base.fov = Xk, ce(this.base.position, Ck.position), Ck.fov = this.base.fov, ek.apply(this.base, Ck)
      }
      continueFrom(kk) {
        kk instanceof yC && vk(kk.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = kk.elapsedMs, Ae(kk.base, this.base))
      }
      reset(kk) {
        PC(this.base, kk), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function UC(kk, ek) {
      return function(kk, ek) {
        return vk(kk, ek, Hk)
      }(kk, ek)
    }
    class RC {
      constructor(kk, ek, Ck) {
        var Xk;
        this.settings = kk, this.fd = ek, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Sk = null !== Ck && Ck.settings.mode === kk.mode,
          Tk = Sk ? Ck.pose : ek.getDefaultPose();
        this.pose = Ae(Tk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Ae(Sk ? Ck.lastGoodPose : Tk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new ge(kk.playerLook), this.targets = null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.targets) && void 0 !== Xk ? Xk : new dC(ek);
        const wk = Ae(Tk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Sk && Ck.look.unapply(wk, wk), this.mode = function(kk, ek, Ck, Xk) {
          switch (kk.mode) {
            case "fixed":
              return new cC(kk, ek, Ck, Xk);
            case "follow":
              return new AC(kk, ek, Ck, Xk);
            case "path":
              return new yC(kk, ek, Ck, Xk);
            case "frame":
              return new Oe(kk, ek, Ck, Xk)
          }
        }(kk, ek, this.targets, wk), Sk && (this.look.continueFrom(Ck.look), this.mode.continueFrom(Ck.mode))
      }
      update(kk, ek) {
        return this.look.update(kk, ek), this.mode.update(kk, this.look, this.pose, ek), Ue(this.pose) ? Ae(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Ae(this.lastGoodPose, this.pose), this.mode.reset(Ue(this.lastGoodPose) ? this.lastGoodPose : this.fd.getDefaultPose())), this.pose
      }
    }

    function lC(kk) {
      return [0, 0, kk[2], kk[3]]
    }
    class pC {
      constructor(kk) {
        this.fd = kk, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Pe, this.shot = null, this.blend = null, this.mixed = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.output = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(kk) {
        const ek = function(kk) {
          if ("object" !== typeof kk || null === kk) return {
            mode: "default"
          };
          const ek = {
              blendInMs: fe(kk.blendInMs, 0, mk),
              blendEasing: je(kk.blendEasing),
              transition: he(kk.transition),
              letterbox: De(kk.letterbox),
              hideHud: De(kk.hideHud)
            },
            Ck = {
              mode: "default",
              ...ek
            };
          if ("default" === kk.mode || "fixed" === kk.mode && !ye(kk.position, 3)) return Ck;
          const Xk = {
            ...ek,
            fov: fe(kk.fov, Ok, gk),
            playerFacing: (Sk = kk.playerFacing, le.includes(Sk) ? Sk : void 0),
            playerLook: Le(kk.playerLook)
          };
          var Sk, Tk, wk;
          switch (kk.mode) {
            case "fixed":
              return {
                ...kk, ...Xk, position: Ze(kk.position), lookAt: ae(kk.lookAt), lookDirection: Me(kk.lookDirection)
              };
            case "follow":
              return {
                ...kk, ...Xk, target: "string" === typeof kk.target ? kk.target : void 0, anchor: (wk = kk.anchor, pe.includes(wk) ? wk : void 0), lookAt: ae(kk.lookAt), offset: (Tk = kk.offset, Array.isArray(Tk) ? [ne(Tk[0], -Nk, Nk, 0), ne(Tk[1], -Nk, Nk, 0), ne(Tk[2], -Nk, Nk, 0)] : [0, 0, 0]), lookDirection: Me(kk.lookDirection), smoothMs: fe(kk.smoothMs, 0, Bk)
              };
            case "path":
              return {
                ...kk, ...Xk, keyframes: Ie(kk.keyframes)
              };
            case "frame":
              return {
                ...kk, ...Xk, targets: re(kk.targets), viewHeading: fe(kk.viewHeading, -ie, ie), viewElevation: fe(kk.viewElevation, 0, Ge), padding: fe(kk.padding, 0, we), closestDistance: fe(kk.closestDistance, 0, we), furthestDistance: fe(kk.furthestDistance, 0, we), smoothMs: fe(kk.smoothMs, 0, Bk)
              };
            default:
              return Ck
          }
        }(kk);
        if (vk(ek, this.pending ? this.pending.settings : this.settings)) return;
        const Ck = UC(this.settings, ek);
        if (void 0 !== ek.transition && !Ck) return this.pending = {
          settings: ek,
          shot: "default" === ek.mode ? null : new RC(ek, this.fd, null)
        }, void this.fade.fadeOut(ek.transition);
        const Xk = null !== this.pending;
        this.pending = null, !Xk && Ck || this.fade.fadeIn(ee), this.show(ek, !1)
      }
      show(kk, ek) {
        var Ck, Xk;
        if (vk(kk, this.settings)) return;
        const Sk = !ek && UC(this.settings, kk);
        this.settings = kk;
        const Tk = null !== this.blend && this.blend.elapsedMs > 0,
          wk = Ae(this.hasOutput ? this.output : this.fd.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === kk.mode ? null : new RC(kk, this.fd, ek ? null : this.shot), Sk) return;
        const ik = ek || !this.shot && !this.hasOutput ? 0 : null !== (Ck = kk.blendInMs) && void 0 !== Ck ? Ck : 0;
        if (ik <= 0) return void(this.blend = null);
        const Gk = (0, Qe.s)(null !== (Xk = kk.blendEasing) && void 0 !== Xk ? Xk : "easeInOut");
        this.blend = {
          from: wk,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: ik,
          easing: Tk ? lC(Gk) : Gk
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(kk, ek) {
        const Ck = Number.isFinite(kk) && kk > 0 ? kk : 0;
        if (this.fade.advance(Ck) && null !== this.pending) {
          const {
            settings: kk
          } = this.pending;
          this.pending = null, this.show(kk, !0)
        }
        this.loadingPositions.length = 0;
        const Xk = this.pending;
        if (null !== Xk && void 0 !== Xk && Xk.shot) {
          const kk = "path" === Xk.settings.mode ? 0 : Ck;
          this.noteLoadingPosition(Xk.shot.update(kk, xe).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Sk = this.shot ? this.shot.update(Ck, ek) : this.fd.getDefaultPose();
        this.shot && this.noteLoadingPosition(Sk.position);
        const Tk = this.blend;
        if (!Tk) return this.writeOutput(Sk);
        Tk.elapsedMs += Ck;
        const wk = Math.min(1, Tk.elapsedMs / Tk.durationMs);
        if (Tk.headingDelta = Number.isFinite(Tk.headingDelta) ? (0, sk.u)(Tk.headingDelta, Sk.heading - Tk.from.heading) : (0, sk.r)(Tk.from.heading, Sk.heading), function(kk, ek, Ck, Xk, Sk) {
            for (let Tk = 0; Tk < 3; Tk++) Sk.position[Tk] = kk.position[Tk] + (ek.position[Tk] - kk.position[Tk]) * Xk;
            Sk.heading = (0, sk.o)(kk.heading + Ck * Xk), Sk.pitch = kk.pitch + (ek.pitch - kk.pitch) * Xk, Sk.fov = kk.fov + (ek.fov - kk.fov) * Xk
          }(Tk.from, Sk, Tk.headingDelta, (0, Qe.r)(wk, Tk.easing), this.mixed), wk >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Tk.fromScripted && this.noteLoadingPosition(Tk.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(kk) {
        if (kk.every(Number.isFinite)) {
          const ek = this.loadingPositions;
          ek.push(ce(kk, this.loadingSlots[ek.length]))
        }
      }
      writeOutput(kk) {
        const ek = this.output;
        Ue(kk) ? Ae(kk, ek) : this.hasOutput || Ae(this.fd.getDefaultPose(), ek), ek.pitch = (0, sk.h)(ek.pitch);
        const Ck = this.fd.getDefaultFov(),
          Xk = Number.isFinite(Ck) && Ck > 0 && Ck < 180,
          Sk = Xk ? Math.min(Ok, Ck) : Ok,
          Tk = Xk ? Math.max(gk, Ck) : gk;
        return ek.fov = Number.isFinite(ek.fov) ? Math.min(Tk, Math.max(Sk, ek.fov)) : Tk, this.hasOutput = !0, ek
      }
    }
    var nC = Ck(44672),
      fC = Ck(4737),
      ZC = Ck(447);

    function aC(kk, ek) {
      switch (kk) {
        case ZC.s.next:
          return 1;
        case ZC.s.previous:
          return -1;
        case ZC.s.view:
          return ek.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class qC {
      constructor(kk, ek) {
        this.now = kk, this.core = ek, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.predicted) || void 0 === ek ? void 0 : ek.settings) && void 0 !== kk ? kk : null
      }
      serverCamera(kk) {
        const ek = this.afterReset || null === kk || void 0 === kk ? void 0 : kk.switchSeq;
        this.afterReset = !1;
        const Ck = "number" === typeof ek && Number.isInteger(ek) && ek >= 0 ? ek : void 0,
          Xk = this.serverSeq;
        if (this.serverSeq = Ck, void 0 === Ck || void 0 !== Xk && Ck < Xk) return this.sent = null !== Ck && void 0 !== Ck ? Ck : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Ck);
        const Sk = this.predicted;
        return null === Sk || ("follow" !== (null === kk || void 0 === kk ? void 0 : kk.mode) ? (this.drop(), !0) : !(Ck < Sk.seq) && (this.predicted = null, !0))
      }
      click(kk, ek, Ck, Xk) {
        var Sk, Tk;
        if (!ek || null === aC(kk, ek) || void 0 === this.serverSeq) return null;
        const wk = this.now();
        wk - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = wk;
        const ik = ++this.sent,
          Gk = function(kk, ek, Ck, Xk) {
            const Sk = aC(kk, ek),
              {
                order: Tk
              } = ek;
            if (null === Sk || 0 === Sk || "follow" !== Ck.mode || void 0 === Ck.target) return null;
            const wk = (0, ZC.Nc)(Tk, Ck.target, Sk);
            if (null === wk || wk === Ck.target) return null;
            const ik = Xk(wk);
            if (null === ik) return null;
            const [Gk, Vk, Yk] = ik, dk = Tk.includes(Ck.target) ? Xk(Ck.target) : null, uk = null !== dk && Math.hypot(dk[0] - Gk, dk[1] - Vk, dk[2] - Yk) <= ZC.w;
            return {
              ...Ck,
              target: wk,
              blendInMs: uk ? ZC.z : 0
            }
          }(kk, ek, null !== (Sk = null === (Tk = this.predicted) || void 0 === Tk ? void 0 : Tk.settings) && void 0 !== Sk ? Sk : Ck, Xk);
        if ("follow" !== (null === Gk || void 0 === Gk ? void 0 : Gk.mode) || void 0 === Gk.target) return null;
        this.predicted = {
          seq: ik,
          settings: Gk
        };
        const Vk = Number(Gk.target);
        var Yk;
        Number.isInteger(Vk) && (null === (Yk = this.core) || void 0 === Yk || Yk.predict(Vk, ik));
        return Gk
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var kk;
        null !== this.predicted && (this.predicted = null, null === (kk = this.core) || void 0 === kk || kk.clear())
      }
    }

    function bC(kk) {
      if (!be(kk)) return null;
      const ek = Number(kk);
      return (0 | ek) === ek ? ek : null
    }
    class rC {
      constructor(kk) {
        this.api = kk, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.nX = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = ck.$c, this.localName = String(ck.$c)
      }
      readView() {
        this.defaultPoseRead = !1, this.nX = null;
        const kk = this.api.queries.directorView() >= ck.zb.BYTES ? this.api.scratchData(ck.zb.BYTES, "the director's view") : null;
        null !== kk && (this.defaultFov = (0, Ek.r)(ck.zb.fov(kk, 0)), this.baseFov = (0, Ek.r)(ck.zb.baseFov(kk, 0)), this.aspect = ck.zb.aspect(kk, 0), this.bodyHeading = ck.zb.bodyHeading(kk, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(kk) {
        this.viewHeading = kk
      }
      get localPlayerId() {
        const kk = ck.u.localId(this.api.apiView, 0);
        return kk !== this.localId && (this.localId = kk, this.localName = String(kk)), this.localName
      }
      getEntityPosition(kk) {
        return this.readEntity(kk) ? this.entityFeet : null
      }
      getEntityAimPoint(kk) {
        return this.readEntity(kk) ? this.entityAim : null
      }
      getEntityHeading(kk) {
        const ek = bC(kk);
        if (null === ek) return null;
        const Ck = ck.u.localId(this.api.apiView, 0);
        return ek === Ck && Ck !== ck.$c ? this.viewHeading : this.readEntity(kk) ? this.entityHeading : null
      }
      getEntityPitch(kk) {
        return this.readEntity(kk) ? this.entityPitch : null
      }
      getEntityLookHeading(kk) {
        return this.readEntity(kk) ? this.entityLookHeading : null
      }
      raycastTerrain(kk, ek, Ck) {
        const Xk = this.api.queries.cameraSweep(kk[0], kk[1], kk[2], ek[0], ek[1], ek[2], Ck);
        return Xk < Ck - 1e-6 ? Xk : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const kk = this.defaultPose;
        kk.fov = this.defaultFov;
        const ek = this.api.queries.directorDefaultPose() >= ck.sb.BYTES ? this.api.scratchData(ck.sb.BYTES, "the director's default pose") : null;
        if (null === ek) return kk;
        for (let Ck = 0; Ck < 3; Ck++) kk.position[Ck] = ck.sb.eye(ek, 0, Ck);
        return kk.heading = ck.sb.heading(ek, 0), kk.pitch = ck.sb.pitch(ek, 0), kk
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(kk) {
        const ek = bC(kk);
        if (null === ek) return !1;
        if (ek === this.nX) return this.entityLive;
        this.nX = ek;
        const Ck = this.api.queries.directorEntity(ek) >= ck.vb.BYTES ? this.api.scratchData(ck.vb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Ck, null === Ck) return !1;
        for (let Tk = 0; Tk < 3; Tk++) this.entityFeet[Tk] = ck.vb.feet(Ck, 0, Tk), this.entityAim[Tk] = this.entityFeet[Tk];
        this.entityAim[1] += ck.vb.eyeHeight(Ck, 0), this.entityHeading = ck.vb.heading(Ck, 0);
        const Xk = ck.vb.pitch(Ck, 0);
        this.entityPitch = Number.isNaN(Xk) ? null : Xk;
        const Sk = ck.vb.lookHeading(Ck, 0);
        return this.entityLookHeading = Number.isNaN(Sk) ? null : Sk, !0
      }
    }
    const MC = {
        mode: "default"
      },
      jC = {
        show: () => {},
        clear: () => {}
      };

    function LC() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class zC {
      constructor(kk) {
        this.options = kk, this.fd = void 0, this.director = void 0, this.latest = MC, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          rD: 0,
          zD: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = ck.pb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.dL = new Int32Array(3 * ck.Td), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * ck.Td), this.switchPrediction = void 0, this.fd = new rC(kk.api), this.director = new pC(this.fd), this.switchPrediction = new qC((() => this.now()), kk.watched)
      }
      settingsChanged(kk) {
        let ek = MC;
        if (kk.length > 0) try {
          ek = (0, nC.c)(kk)
        } catch {}
        this.latest = ek, this.switchPrediction.serverCamera(ek) && (this.pending = ek)
      }
      predictSpectatorSwitch(kk, ek) {
        const Ck = this.switchPrediction.click(kk, ek, this.latest, (kk => this.fd.getEntityPosition(kk)));
        null !== Ck && (this.pending = Ck)
      }
      call(kk, ek, Ck, Xk, Sk, Tk) {
        var wk, ik;
        this.holding = !1;
        const Gk = this.answeredPose && 0 === (Xk & ck.xb.Held);
        let Vk;
        try {
          Vk = this.answer(kk, ek, Ck, Xk, Sk, Tk), this.threw = !1
        } catch (Yk) {
          this.options.reportError(Yk);
          Vk = !this.threw && this.answeredPose && !Gk ? this.sendLastPose() : ck.pb.None, this.threw = !0
        }
        return this.answeredPose = Vk !== ck.pb.None, this.holding = this.answeredPose && !Gk, null === (wk = (ik = this.options).showFacing) || void 0 === wk || wk.call(ik, this.holding ? this.facing : null), Vk
      }
      holdsView() {
        return this.holding
      }
      answer(kk, ek, Ck, Xk, Sk, Tk) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          fd: wk
        } = this;
        wk.readView();
        if (0 !== (Xk & ck.xb.Held) || wk.setViewHeading((0, sk.o)(wk.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const kk = this.pending;
          this.pending = void 0, this.director.setSettings(kk), this.syncShownSettings()
        }
        this.readLook((0, fC.c)(ek), (0, fC.c)(Ck), Xk, (0, fC.c)(Sk), (0, fC.c)(Tk));
        const ik = this.director.update(kk / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ik) return ck.pb.None;
        const Gk = this.lastPose;
        return ce(ik.position, Gk.position), Gk.heading = (0, sk.o)(ik.heading), Gk.pitch = (0, sk.h)(ik.pitch), Gk.fovRadians = (0, Ek.h)(ik.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return ck.pb.Pose;
        switch (this.facing) {
          case "camera":
            return ck.pb.FaceCamera;
          case "cursor":
            return ck.pb.FaceCursor;
          default:
            return ck.pb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: kk,
          heading: ek,
          pitch: Ck,
          fovRadians: Xk
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(kk[0], kk[1], kk[2], ek, Ck, Xk) ? ck.pb.None : this.lastAnswer
      }
      afterFrame(kk) {
        kk ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = MC, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const kk = this.holding;
        this.idle(), this.holding = kk
      }
      idle() {
        var kk, ek, Ck;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new pC(this.fd), this.pending = null !== (kk = this.switchPrediction.shown()) && void 0 !== kk ? kk : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ek = (Ck = this.options).showFacing) || void 0 === ek || ek.call(Ck, null), this.setCentres(0)
      }
      syncShownSettings() {
        const kk = this.director.getSettings();
        if (kk === this.shownSettings) return;
        this.shownSettings = kk;
        const ek = function(kk) {
          var ek;
          const Ck = "default" === kk.mode ? "movement" : null !== (ek = kk.playerFacing) && void 0 !== ek ? ek : "movement";
          return "cursor" === Ck ? {
            facing: Ck,
            mouseTurns: null
          } : {
            facing: Ck,
            mouseTurns: "default" !== kk.mode && void 0 !== kk.playerLook ? "look" : "view"
          }
        }(kk);
        this.facing = ek.facing, this.mouseTurns = ek.mouseTurns
      }
      readLook(kk, ek, Ck, Xk, Sk) {
        const Tk = this.look;
        (0, te.g)(Tk);
        const wk = 0 !== (Ck & ck.xb.LookPointed);
        if (null === this.mouseTurns && !wk) return Tk.rD = 0, Tk.zD = 0, void(Tk.pointedAt = void 0);
        let ik;
        wk && (this.pointedAt.heading = Xk, this.pointedAt.pitch = Sk, ik = this.pointedAt);
        const {
          fd: Gk
        } = this;
        Gk.setViewHeading(function(kk, ek, Ck, Xk, Sk, Tk) {
          return Tk.rD = 0, Tk.zD = 0, Tk.pointedAt = void 0, void 0 !== Xk ? Sk ? (Tk.pointedAt = Xk, kk) : (0, sk.o)(Xk.heading) : Sk ? (Tk.rD = ek, Tk.zD = Ck, kk) : (0, sk.o)(kk + ek)
        }(Gk.getViewHeading(), kk, ek, ik, "look" === this.mouseTurns, Tk))
      }
      writeCentres(kk) {
        const ek = this.next,
          Ck = Math.min(kk.length, ck.Td);
        for (let Xk = 0; Xk < Ck; Xk++)
          for (let Ck = 0; Ck < 3; Ck++) ek[3 * Xk + Ck] = Math.floor(kk[Xk][Ck] / ck.F);
        this.setCentres(Ck)
      }
      setCentres(kk) {
        const {
          dL: ek,
          next: Ck
        } = this;
        let Xk = kk === this.centresLen;
        for (let Sk = 0; Xk && Sk < 3 * kk; Sk++) Xk = ek[Sk] === Ck[Sk];
        Xk || (ek.fill(0), ek.set(Ck.subarray(0, 3 * kk)), this.centresLen = kk, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const kk = this.options.cmd();
        null !== kk && (0, ck.Wf)(kk, 0, this.dL, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = (Ck = this.options).screen) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : jC
      }
      hidden() {
        var kk;
        return (null !== (kk = this.options.isPageHidden) && void 0 !== kk ? kk : LC)()
      }
      now() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = (Ck = this.options).now) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : performance.now()
      }
    }
    var hC = Ck(900);
    var DC = Ck(42567);
    const EC = ck.F * ck.F * ck.F,
      sC = Math.log2(ck.F),
      IC = ck.F - 1,
      tC = 65535,
      WC = ck.U.BYTES / 4,
      HC = new Uint16Array(EC);

    function vC(kk, ek, Ck) {
      return kk * ck.F * ck.F + ek * ck.F + Ck
    }
    class mC {
      constructor(kk) {
        this.chunk = kk
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(kk, ek, Ck) {
        return vC(kk, ek, Ck)
      }
    }
    class OC {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class gC {
      constructor(kk, ek, Ck, Xk) {
        this.table = kk, this.slot = ek, this.generation = Ck, this.epoch = Xk, this.Hu = new mC(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = HC, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Lek() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Mek() {
        const kk = this.gameVoxels(),
          ek = this.layers ??= new Uint16Array(ck.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Ck = 0; 0 !== this.staleLayers; Ck++) {
          const Xk = 1 << Ck;
          0 !== (this.staleLayers & Xk) && (this.staleLayers &= ~Xk, ek[Ck] = NC(kk, Ck))
        }
        return ek
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const kk = this.voxelData(),
          ek = this.writes;
        if (null === ek || 0 === ek.ids.size) return kk;
        if (ek.from !== kk) {
          const Ck = ek.patched ??= new Uint16Array(EC);
          Ck.set(kk);
          for (const [kk, Xk] of ek.ids) Ck[kk] = Xk;
          ek.from = kk
        }
        return ek.patched
      }
      written(kk) {
        var ek;
        return null === (ek = this.writes) || void 0 === ek ? void 0 : ek.ids.get(kk)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(kk, ek, Ck) {
        const Xk = this.writes ??= new OC;
        Xk.ids.set(kk, ek), Ck && Xk.cleared.add(kk), null !== Xk.from && (Xk.patched[kk] = ek);
        const Sk = 1 << (kk >> sC & IC);
        Xk.layers |= Sk, this.staleLayers |= Sk, this.writeCount++
      }
      clearWrites() {
        const kk = this.writes;
        null !== kk && (this.staleLayers |= kk.layers, kk.ids.clear(), kk.cleared.clear(), kk.layers = 0, kk.from = null)
      }
      dataCleared(kk) {
        var ek;
        return !0 === (null === (ek = this.writes) || void 0 === ek ? void 0 : ek.cleared.has(kk))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const kk = this.table.slotWords(),
          ek = this.slot * WC;
        if (this.epoch !== this.table.epoch || ek + WC > kk.length || 0 === kk[ek + 3] || kk[ek + 2] !== this.generation) return this.data = HC, this.dataPtr = 0, HC;
        this.version = kk[ek + 1];
        const Ck = kk[ek + 0],
          Xk = kk.buffer;
        return Ck === this.dataPtr && Xk === this.dataBuffer || (this.dataPtr = Ck, this.dataBuffer = Xk, this.data = this.table.voxelsAt(Xk, Ck)), this.data
      }
    }

    function NC(kk, ek) {
      const Ck = kk[ek * ck.F];
      for (let Xk = 0; Xk < ck.F; Xk++) {
        const Sk = vC(Xk, ek, 0);
        for (let ek = 0; ek < ck.F; ek++)
          if (kk[Sk + ek] !== Ck) return tC
      }
      return Ck
    }
    const BC = new Uint32Array(0);

    function FC(kk, ek, Ck) {
      return vC(kk & IC, ek & IC, Ck & IC)
    }
    class kX {
      constructor(kk, ek) {
        this.memory = kk, this.apiView = ek, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = BC, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = BC, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(kk, ek, Ck, Xk, Sk, Tk) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Tk === ck.V.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Tk !== ck.V.Stored && Tk !== ck.V.Unloaded) throw new xk.d(`ChunkSlot flags ${Tk}`);
        const wk = (0, DC.c)(kk, ek, Ck);
        if (wk < 0) return null;
        if (Tk === ck.V.Unloaded) return this.chunks.delete(wk), null;
        const ik = this.chunks.get(wk);
        return (null === ik || void 0 === ik ? void 0 : ik.slot) === Xk && ik.generation === Sk || this.chunks.set(wk, new gC(this, Xk, Sk, this.epoch)), void 0 === ik ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const kk = this.apiView(),
          ek = ck.u.chunkSlotsPtr(kk, 0),
          Ck = ck.u.chunkSlotsLen(kk, 0);
        ek === this.slotsPtr && Ck === this.slotsLen || (this.slotsPtr = ek, this.slotsLen = Ck, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const kk = this.apiView(),
          ek = ck.u.walkThroughPtr(kk, 0),
          Ck = ck.u.walkThroughLen(kk, 0);
        ek === this.walkPtr && Ck === this.walkLen || (this.walkPtr = ek, this.walkLen = Ck, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const kk of this.written) kk.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const kk = this.memory().buffer;
        var ek;
        kk !== this.slotsBuffer && (this.slotsBuffer = kk, this.slots = null !== (ek = (0, xk.r)(Uint32Array, kk, this.slotsPtr, this.slotsLen * WC, "the chunk directory")) && void 0 !== ek ? ek : BC);
        return this.slots
      }
      voxelsAt(kk, ek) {
        try {
          var Ck;
          return null !== (Ck = (0, xk.r)(Uint16Array, kk, ek, EC, "a chunk's voxels")) && void 0 !== Ck ? Ck : HC
        } catch (Xk) {
          if (!(Xk instanceof xk.d)) throw Xk;
          return this.corruption ??= Xk, HC
        }
      }
      chunk(kk, ek, Ck) {
        var Xk;
        return null !== (Xk = this.chunks.get((0, DC.c)(kk, ek, Ck))) && void 0 !== Xk ? Xk : null
      }
      isLoaded(kk, ek, Ck) {
        return void 0 !== this.chunkAt(Math.floor(kk), Math.floor(ek), Math.floor(Ck))
      }
      Ei(kk, ek, Ck) {
        var Xk;
        const Sk = Math.floor(kk),
          Tk = Math.floor(ek),
          wk = Math.floor(Ck),
          ik = this.chunkAt(Sk, Tk, wk);
        if (!ik) return 0;
        const Gk = FC(Sk, Tk, wk);
        return null !== (Xk = ik.written(Gk)) && void 0 !== Xk ? Xk : ik.voxelData()[Gk]
      }
      setOverlay(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Tk = this.chunkAt(kk, ek, Ck);
        return !!Tk && (Tk.hasWrites() || this.written.push(Tk), Tk.write(FC(kk, ek, Ck), Xk, Sk), !0)
      }
      version(kk, ek, Ck) {
        var Xk, Sk;
        return null !== (Xk = null === (Sk = this.chunks.get((0, DC.c)(kk, ek, Ck))) || void 0 === Sk ? void 0 : Sk.Lek) && void 0 !== Xk ? Xk : null
      }
      scan(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        const Gk = ck.F;
        let Vk = 0;
        for (let Yk = Math.floor(ek / Gk); Yk * Gk < Sk; Yk++) {
          const dk = Yk * Gk,
            uk = Math.min(Sk - dk, Gk);
          for (let Sk = Math.floor(kk / Gk); Sk * Gk < Xk; Sk++) {
            const Kk = Sk * Gk,
              Qk = Math.min(Xk - Kk, Gk);
            for (let Xk = Math.floor(Ck / Gk); Xk * Gk < Tk; Xk++) {
              const Jk = this.chunks.get((0, DC.c)(Sk, Yk, Xk));
              if (!Jk) continue;
              const Pk = Xk * Gk,
                xk = Math.max(Ck - Pk, 0),
                ck = Math.min(Tk - Pk, Gk),
                Ak = Jk.Mek,
                yk = Jk.gameVoxels();
              for (let Ck = Math.max(ek - dk, 0); Ck < uk; Ck++) {
                const ek = Ak[Ck];
                if (ek === tC || 0 !== wk[ek]) {
                  Vk++;
                  for (let ek = Math.max(kk - Kk, 0); ek < Qk; ek++) {
                    const kk = vC(ek, Ck, 0);
                    for (let Xk = xk; Xk < ck; Xk++) {
                      const Sk = yk[kk + Xk];
                      0 !== wk[Sk] && ik.push(Kk + ek, dk + Ck, Pk + Xk, Sk)
                    }
                  }
                }
              }
            }
          }
        }
        return Vk
      }
      columnTops(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        ! function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk) {
          const dk = hC.k.Jd,
            uk = Sk - Ck;
          let Kk = uk * (Tk - Xk);
          Vk.fill(0, 0, Kk);
          for (let Qk = Math.floor((ik - 1) / dk);
            (Qk + 1) * dk > wk; Qk--) {
            const Jk = Qk * dk;
            for (let Pk = Math.floor(Ck / dk); Pk * dk < Sk; Pk++) {
              const xk = Pk * dk,
                ck = Math.max(Ck - xk, 0),
                Ak = Math.min(Sk - xk, dk);
              for (let Sk = Math.floor(Xk / dk); Sk * dk < Tk; Sk++) {
                const yk = kk(Pk, Qk, Sk);
                if (!yk) continue;
                const Uk = Sk * dk,
                  Rk = Math.max(Xk - Uk, 0),
                  lk = Math.min(Tk - Uk, dk),
                  pk = yk.Mek,
                  nk = yk.Hu,
                  fk = nk.data;
                for (let kk = Math.min(ik - 1 - Jk, dk - 1); kk >= Math.max(wk - Jk, 0); kk--) {
                  const Sk = pk[kk],
                    Tk = Sk === ek;
                  if (Tk || 0 !== Gk[Sk]) {
                    for (let ek = ck; ek < Ak; ek++)
                      for (let wk = Rk; wk < lk; wk++) {
                        const ik = (Uk + wk - Xk) * uk + xk + ek - Ck;
                        if (0 !== Vk[ik]) continue;
                        const dk = Tk ? fk[nk.index(ek, kk, wk)] : Sk;
                        0 !== Gk[dk] && (Vk[ik] = dk, Yk[ik] = Jk + kk, Kk--)
                      }
                    if (0 === Kk) return
                  }
                }
              }
            }
          }
        }(((kk, ek, Ck) => {
          var Xk;
          return null !== (Xk = this.chunks.get((0, DC.c)(kk, ek, Ck))) && void 0 !== Xk ? Xk : null
        }), tC, kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk)
      }
      dataCleared(kk, ek, Ck) {
        var Xk;
        const Sk = Math.floor(kk),
          Tk = Math.floor(ek),
          wk = Math.floor(Ck);
        return !0 === (null === (Xk = this.chunkAt(Sk, Tk, wk)) || void 0 === Xk ? void 0 : Xk.dataCleared(FC(Sk, Tk, wk)))
      }
      isWalkThrough(kk) {
        if (!Number.isInteger(kk) || kk < 0 || kk > 65535) return !1;
        const ek = this.walkWords(),
          Ck = kk >>> 5;
        return Ck < ek.length && 1 === (ek[Ck] >>> (31 & kk) & 1)
      }
      walkWords() {
        const kk = this.memory().buffer;
        var ek;
        kk !== this.walkBuffer && (this.walkBuffer = kk, this.walk = null !== (ek = (0, xk.r)(Uint32Array, kk, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ek ? ek : BC);
        return this.walk
      }
      chunkAt(kk, ek, Ck) {
        if ((0 | kk) !== kk || (0 | ek) !== ek || (0 | Ck) !== Ck) return;
        const Xk = (0, DC.c)(kk >> sC, ek >> sC, Ck >> sC);
        return Xk !== this.lastKey && (this.lastKey = Xk, this.lastChunk = this.chunks.get(Xk)), this.lastChunk
      }
    }
    var eX = Ck(46025),
      CX = Ck(54915),
      XX = Ck(10567),
      SX = Ck(10652);
    const oX = (0, SX.s)("Placed Water", 1),
      TX = (XX.h.Water.id, XX.h.Ice.id, XX.h["River Water"].id, XX.h[oX].id, new Set(SX.v.filter((kk => {
        let {
          family: ek
        } = kk;
        return "water" === ek
      })).flatMap((kk => {
        let {
          source: ek,
          reach: Ck
        } = kk;
        return [ek, ...(0, SX.o)(ek, Ck), (0, SX.k)(ek)]
      })).map((kk => XX.h[kk].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var wX = Ck(54924);
    const iX = {
        DG: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(wk.gc.map((kk => [kk, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(wk.gc.map((kk => [kk, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      GX = {
        [bk.f.WOOD]: {},
        [bk.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [bk.f.SPEED]: {
          fluidSpeedMultiplier: 60,
          airSpeedMultiplier: 56,
          movementForceMultiplier: .07,
          steering: {
            turnRate: 1.6,
            corneringSpeedDamping: .2,
            gripStrength: 4.5,
            gripInFluid: !0
          },
          horizontalBounciness: .2,
          fluidDragVertical: 1,
          fluidSkip: {
            minSpeed: 11,
            launchSpeedFraction: .4,
            launchApproachRate: 25
          }
        }
      },
      VX = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      YX = {
        DG: 2.5,
        fluidDrag: 1,
        fluidDragHorizontal: 1,
        fluidDragVertical: 0,
        gravityMultiplier: 3,
        width: .25,
        height: 1.1,
        canRun: !1,
        jumpMultiplier: 2.25,
        canAutoStep: !0,
        riderOffset: [0, .25, -.5],
        pose: "driving",
        effect: {
          name: "Driving",
          icon: "Red Kart"
        },
        speedMultiplier: 12,
        fluidSpeedMultiplier: .4 / 12,
        movementForceMultiplier: .5,
        maxPushDistance: 10,
        standingFriction: 2,
        disableFootstepSounds: !0,
        horizontalBounciness: .6,
        steering: VX
      },
      dX = {
        ...VX,
        gripStrength: 5,
        turnRate: 2.2
      },
      uX = {
        DG: 3,
        gravityMultiplier: 4,
        jumpMultiplier: 3,
        speedMultiplier: 10,
        fluidSpeedMultiplier: .04,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Off Roader"
        },
        horizontalBounciness: .3,
        verticalBounciness: .4,
        steering: dX,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function KX(kk, ek) {
      return {
        ...uX,
        speedMultiplier: ek,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: kk
        },
        horizontalBounciness: 0,
        steering: {
          ...dX,
          turnRate: 1.65
        }
      }
    }
    const QX = {
      [bk.i.KART]: {},
      [bk.i.OFF_ROADER]: uX,
      [bk.i.CAR]: {
        DG: 2.75,
        gravityMultiplier: 3.5,
        jumpMultiplier: 2.625,
        speedMultiplier: 11,
        fluidSpeedMultiplier: .0367,
        riderOffset: [0, 0, -.25],
        effect: {
          name: "Driving",
          icon: "Light Blue Car"
        },
        horizontalBounciness: .45,
        steering: {
          ...VX,
          gripStrength: 7.5,
          turnRate: 2.6
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .0125,
          maxIntensity: .25,
          durationMs: 250
        },
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((kk => [kk, .6])))
      },
      [bk.i.GOLD_MINING_DRILL]: KX("Gold Mining Drill", 5),
      [bk.i.IRON_MINING_DRILL]: KX("Iron Mining Drill", 4),
      [bk.i.DIAMOND_MINING_DRILL]: KX("Diamond Mining Drill", 6),
      [bk.i.MOONSTONE_MINING_DRILL]: KX("Moonstone Mining Drill", 7),
      [bk.i.ARMORED_CAR]: {
        DG: 4.5,
        gravityMultiplier: 4,
        jumpMultiplier: 2.5,
        speedMultiplier: 9,
        fluidSpeedMultiplier: .4 / 9,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Armored Car"
        },
        standingFriction: 1.6,
        horizontalBounciness: .15,
        verticalBounciness: .15,
        steering: {
          ...VX,
          gripStrength: 6,
          turnRate: 1.6,
          corneringSpeedDamping: .35
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .03,
          maxIntensity: .5,
          durationMs: 300
        }
      }
    };

    function JX(kk) {
      return {
        model: "cameraDirection",
        maxSpeed: kk,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const PX = {
        gravityMultiplier: 0,
        width: .5,
        height: 1.4,
        canRun: !0,
        canAutoStep: !0,
        pose: "gliding",
        effect: {
          name: "Gliding",
          icon: "Gliding"
        },
        airborneMode: {
          activeMovementType: bk.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: JX(13)
      },
      xX = {
        [bk.l.WOOD]: {},
        [bk.l.IRON]: {
          airborneMovement: JX(17)
        },
        [bk.l.GOLD]: {
          airborneMovement: JX(21)
        },
        [bk.l.DIAMOND]: {
          airborneMovement: JX(25)
        }
      },
      cX = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...yX("Red"),
        airborneMode: {
          activeMovementType: bk.m.FLOATING,
          durationMs: 16e3,
          exitsVehicleOnEnd: !0
        },
        airborneMovement: {
          model: "heading"
        },
        airborneFallSpeedLimit: {
          maxFallSpeed: 3,
          slowDownSeconds: .15,
          compensateGravity: !0
        }
      },
      AX = {
        [bk.d.YELLOW]: yX("Yellow"),
        [bk.d.WHITE]: yX("White"),
        [bk.d.RED]: yX("Red"),
        [bk.d.PURPLE]: yX("Purple"),
        [bk.d.PINK]: yX("Pink"),
        [bk.d.ORANGE]: yX("Orange"),
        [bk.d.MAGENTA]: yX("Magenta"),
        [bk.d.LIME]: yX("Lime"),
        [bk.d.LIGHT_GRAY]: yX("Light Gray"),
        [bk.d.LIGHT_BLUE]: yX("Light Blue"),
        [bk.d.GREEN]: yX("Green"),
        [bk.d.GRAY]: yX("Gray"),
        [bk.d.CYAN]: yX("Cyan"),
        [bk.d.BROWN]: yX("Brown"),
        [bk.d.BLUE]: yX("Blue"),
        [bk.d.BLACK]: yX("Black")
      };

    function yX(kk) {
      return {
        effect: {
          name: "Floating",
          icon: `${kk} Balloon`,
          duration: 16e3
        }
      }
    }
    const UX = {
      [bk.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [bk.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [bk.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [bk.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var RX = function(kk) {
      return kk[kk.Unset = 0] = "Unset", kk[kk.Off = 1] = "Off", kk[kk.On = 2] = "On", kk
    }(RX || {});
    class lX {
      constructor(kk, ek) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...wX.c,
          ...kk
        };
        const Ck = {};
        for (const Gk in ek) {
          const kk = Number(Gk);
          Ck[kk] = {
            ...this.baseSettings,
            ...ek[kk]
          }
        }
        this.tierSettings = {
          ...Ck
        };
        const Xk = {},
          Sk = {};
        for (const Gk in this.baseSettings) {
          const kk = this.baseSettings[Gk];
          if ("number" !== typeof kk) continue;
          let ek = kk,
            Ck = kk;
          for (const Xk in this.tierSettings) {
            const kk = this.tierSettings[Xk][Gk];
            "number" === typeof kk && (kk > Ck && (Ck = kk), kk < ek && (ek = kk))
          }
          Xk[Gk] = ek, Sk[Gk] = Ck
        }
        this.minSettings = {
          ...Xk
        }, this.maxSettings = {
          ...Sk
        };
        const Tk = this.buildTierLookups((kk => kk.speedMultiplierByBlock), pX),
          wk = this.buildTierLookups((kk => kk.canAutoStepByBlock), nX);
        this.baseBlockLookups = {
          speedMultiplier: Tk.base,
          canAutoStep: wk.base
        };
        const ik = {};
        for (const Gk in this.tierSettings) {
          const kk = Number(Gk);
          ik[kk] = {
            speedMultiplier: Tk.tiers[kk],
            canAutoStep: wk.tiers[kk]
          }
        }
        this.tierBlockLookups = ik
      }
      getAllSettingsForTier(kk) {
        return null === kk ? this.baseSettings : this.tierSettings[kk]
      }
      getBlockLookupsForTier(kk) {
        return null === kk ? this.baseBlockLookups : this.tierBlockLookups[kk]
      }
      getMinSetting(kk) {
        return this.minSettings[kk]
      }
      getMaxSetting(kk) {
        return this.maxSettings[kk]
      }
      buildTierLookups(kk, ek) {
        const Ck = kk(this.baseSettings),
          Xk = ek(Ck),
          Sk = {};
        for (const Tk in this.tierSettings) {
          const wk = Number(Tk),
            ik = kk(this.tierSettings[wk]);
          Sk[wk] = ik === Ck ? Xk : ek(ik)
        }
        return {
          base: Xk,
          tiers: Sk
        }
      }
    }

    function pX(kk) {
      return (0, wk.kc)(kk) ? null : (0, wk.Q)(XX.n, (ek => {
        var Ck;
        return null !== (Ck = kk[(0, XX.f)(ek)]) && void 0 !== Ck ? Ck : 1
      }), Float64Array)
    }

    function nX(kk) {
      return (0, wk.kc)(kk) ? null : (0, wk.Q)(XX.n, (ek => {
        const Ck = kk[(0, XX.f)(ek)];
        return void 0 === Ck ? RX.Unset : Ck ? RX.On : RX.Off
      }), Uint8Array)
    }
    const fX = {
      [bk.p.DEFAULT]: new lX(wX.c, {}),
      [bk.p.BOAT]: new lX(iX, GX),
      [bk.p.GLIDER]: new lX(PX, xX),
      [bk.p.BALLOON]: new lX(cX, AX),
      [bk.p.SLEEPING]: new lX({
        canRun: !1,
        jumpMultiplier: 0,
        speedMultiplier: 0,
        pose: "sleeping",
        effect: {
          name: "Sleeping",
          icon: "Red Bed"
        },
        movementForceMultiplier: 0,
        disableBaseMovement: !0
      }, UX),
      [bk.p.RIDING_MOB]: new lX({
        DG: 1,
        fluidDrag: 4,
        gravityMultiplier: 6,
        canRun: !0,
        jumpMultiplier: 1,
        canAutoStep: !0,
        height: 1.5,
        pose: "riding",
        effect: {
          name: "Riding",
          icon: "Riding"
        },
        speedMultiplier: 2.25,
        movementForceMultiplier: .9
      }, {}),
      [bk.p.CAR]: new lX(YX, QX),
      [bk.p.HOVERCRAFT]: new lX({
        DG: .5,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 3,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: .7,
        canAutoStep: !0,
        riderOffset: [0, .25, -.25],
        pose: "driving",
        effect: {
          name: "Hovering",
          icon: "Hovercraft"
        },
        speedMultiplier: 9,
        movementForceMultiplier: .11,
        maxPushDistance: 6,
        standingFriction: .4,
        disableFootstepSounds: !0
      }, {})
    };
    const ZX = (0, XX.k)("Water"),
      aX = (0, XX.k)("Lava"),
      qX = ((0, XX.k)("Air"), (0, XX.k)("River Water"), (0, XX.k)(oX), {
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      bX = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function rX(kk, ek, Ck) {
      return {
        meshItemName: `INTERNAL_MESH_${kk}`,
        physicsState: {
          type: bk.p.CAR,
          tier: ek
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }],
        settings: {
          effect: {
            name: "Driving",
            icon: kk
          },
          ...Ck
        }
      }
    }
    const MX = (jX = bk.p.CAR, LX = bk.i.OFF_ROADER, fX[jX].getAllSettingsForTier(LX));
    var jX, LX;
    const zX = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: bk.p.BOAT,
          tier: bk.f.WOOD
        },
        validBlockIds: [ZX, aX],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: bk.p.BOAT,
          tier: bk.f.OBSIDIAN
        },
        validBlockIds: [ZX, aX],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: bk.p.BOAT,
          tier: bk.f.SPEED
        },
        validBlockIds: [ZX],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: bk.p.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...qX,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.OFF_ROADER
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Gold Mining Drill": {
        ...bX,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...bX,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...bX,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...bX,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.ARMORED_CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Light Blue Car": {
        meshItemName: "INTERNAL_MESH_Car",
        physicsState: {
          type: bk.p.CAR,
          tier: bk.i.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": rX("City Mini", bk.i.CAR),
      "Muscle Car": rX("Muscle Car", bk.i.CAR),
      "Police Car": rX("Police Car", bk.i.CAR),
      "F1 Racer": rX("F1 Racer", bk.i.KART),
      Truck: rX("Truck", bk.i.ARMORED_CAR),
      "Monster Truck": rX("Monster Truck", bk.i.OFF_ROADER),
      "Amphibious Buggy": {
        ...rX("Amphibious Buggy", bk.i.OFF_ROADER, {
          DG: .5,
          jumpMultiplier: .5 * MX.jumpMultiplier / MX.DG,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...MX.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: rX("Motorcycle", bk.i.KART)
    };
    Object.values(zX).map((kk => kk.meshItemName));
    const hX = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      DX = {
        "Yellow Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.YELLOW
          }
        },
        "White Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.WHITE
          }
        },
        "Red Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.RED
          }
        },
        "Purple Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.PINK
          }
        },
        "Orange Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.GREEN
          }
        },
        "Gray Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.CYAN
          }
        },
        "Brown Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.BROWN
          }
        },
        "Blue Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.BLUE
          }
        },
        "Black Balloon": {
          ...hX,
          physicsState: {
            type: bk.p.BALLOON,
            tier: bk.d.BLACK
          }
        }
      };
    const EX = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      sX = {
        "Wood Hang Glider": {
          ...EX,
          physicsState: {
            type: bk.p.GLIDER,
            tier: bk.l.WOOD
          }
        },
        "Iron Hang Glider": {
          ...EX,
          physicsState: {
            type: bk.p.GLIDER,
            tier: bk.l.IRON
          }
        },
        "Gold Hang Glider": {
          ...EX,
          physicsState: {
            type: bk.p.GLIDER,
            tier: bk.l.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...EX,
          physicsState: {
            type: bk.p.GLIDER,
            tier: bk.l.DIAMOND
          }
        }
      };
    const IX = new Set(Object.values(DX).map((kk => kk.physicsState.type))),
      tX = new Set(Object.values(sX).map((kk => kk.physicsState.type)));

    function WX(kk) {
      return kk === bk.p.DEFAULT || function(kk) {
        return IX.has(kk) || tX.has(kk)
      }(kk)
    }
    var HX = Ck(21),
      vX = Ck(46034),
      mX = Ck(43080),
      OX = Ck(40043),
      gX = Ck(46041);
    const NX = {
        now: () => performance.now(),
        after: (kk, ek) => {
          const Ck = setTimeout(ek, kk);
          return () => {
            clearTimeout(Ck)
          }
        }
      },
      BX = gX.f / gX.l * 1e3 + 200;
    class FX {
      constructor(kk, ek, Ck) {
        this.send = kk, this.isSuspended = ek, this.clock = Ck, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(kk, ek) {
        const Ck = (0, gX.o)(kk, ek);
        null !== Ck && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(kk)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Ck,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Ck))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < gX.f || this.clock.now() - this.sentAt[0] >= BX
      }
      sendNow(kk) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > gX.f && this.sentAt.shift(), this.send(kk)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= gX.i) return;
        const kk = this.held.map((kk => {
          let {
            message: ek
          } = kk;
          return ek.Uw
        }));
        this.held.length = 0, console.warn(`Dropping ${kk.length} game messages, the oldest held over ${gX.i} ms: ${JSON.stringify(kk)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const kk = this.isSuspended() ? 250 : this.sentAt[0] + BX - this.clock.now();
        this.cancelFlush = this.clock.after(kk, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const kk = this.held[0];
            this.held.shift(), this.sendNow(kk.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var kS = Ck(4833),
      eS = Ck.n(kS);
    const CS = [1, 1, 1];

    function XS(kk) {
      if (!kk) return [...CS];
      try {
        const [ek, Ck, Xk] = eS()(kk).rgb().array();
        return [ek / 255, Ck / 255, Xk / 255]
      } catch (ek) {
        return console.warn(`Invalid groundArrowPath colour "${kk}":`, ek), [...CS]
      }
    }
    var SS = Ck(8679),
      oS = Ck(931);
    const TS = {
        underground: {
          hz: 450,
          dry: .45,
          wet: .7
        },
        cabin: {
          hz: 900,
          dry: .7,
          wet: 0
        }
      },
      wS = new Map,
      iS = new WeakMap;

    function GS(kk, ek) {
      let {
        howl: Ck,
        id: Xk,
        restore: Sk,
        input: Tk,
        masterGain: wk
      } = ek;
      Ck.off("stop", Sk, Xk), Ck.off("end", Sk, Xk), iS.delete(kk), kk.disconnect(Tk), kk.connect(wk)
    }

    function VS(kk, ek, Ck) {
      const Xk = wS.get(Ck);
      if ((null === Xk || void 0 === Xk ? void 0 : Xk.context) === kk) return Xk;
      const {
        hz: Sk,
        dry: Tk,
        wet: wk
      } = TS[Ck], ik = kk.createBiquadFilter();
      ik.type = "lowpass", ik.frequency.value = Sk;
      const Gk = kk.createGain();
      if (Gk.gain.value = Tk, ik.connect(Gk).connect(ek), wk > 0) {
        const Ck = kk.createConvolver();
        Ck.buffer = function(kk) {
          const ek = Math.round(2.2 * kk.sampleRate),
            Ck = kk.createBuffer(2, ek, kk.sampleRate);
          for (let Xk = 0; Xk < 2; Xk++) {
            const kk = Ck.getChannelData(Xk);
            for (let Ck = 0; Ck < ek; Ck++) kk[Ck] = (2 * Math.random() - 1) * (1 - Ck / ek) ** 3
          }
          return Ck
        }(kk);
        const Xk = kk.createGain();
        Xk.gain.value = wk, ik.connect(Ck).connect(Xk).connect(ek)
      }
      return wS.set(Ck, ik), ik
    }
    var YS = Ck(39844);
    const dS = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      uS = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 53],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["uiClick", 36],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      KS = uS.map((kk => {
        let [ek] = kk;
        return ek
      })),
      QS = Uint8Array.from(uS, (kk => {
        let [, ek] = kk;
        return ek
      })),
      JS = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      PS = 8,
      xS = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [171, 3],
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [442, 3],
        [446, 2],
        [449, 4],
        [455, 4]
      ];
    var cS = Ck(14273),
      AS = Ck(39841),
      yS = Ck(2417),
      US = Ck(43097);
    const RS = "waterEnter",
      lS = "waterDive",
      pS = "waterSwim",
      nS = "waterUnder",
      fS = "waterMove",
      ZS = "waterBubble",
      aS = [nS, fS],
      qS = [RS, lS, pS, ZS, ...aS];

    function bS(kk, ek) {
      const Ck = kk.getDurationMs();
      return Ck > 0 ? kk.loudness * Math.max(0, 1 - (ek - kk.startMs) / Ck) : 0
    }
    class rS {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = kk, this.maxPerGroup = ek, this.voices = []
      }
      admit(kk) {
        if (this.voices = this.voices.filter((kk => kk.isAlive())), null !== kk.group) {
          const ek = this.voices.filter((ek => ek.group === kk.group));
          if (ek.length >= this.maxPerGroup && !this.dropLeastWorth(ek, kk)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, kk)) && (this.voices.push(kk), !0)
      }
      dropLeastWorth(kk, ek) {
        let Ck = null,
          Xk = 1 / 0;
        for (const Sk of kk) {
          if (!Sk.canStop()) continue;
          const kk = bS(Sk, ek.startMs);
          kk < Xk && (Ck = Sk, Xk = kk)
        }
        return !(!Ck || ek.loudness < Xk) && (this.voices.splice(this.voices.indexOf(Ck), 1), Ck.stop(), !0)
      }
    }
    class MS {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oS.h;
        this.sound = kk, this.onError = ek, this.idle = Ck, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = kk => {
          this.cancelIdle = null;
          try {
            if (kk.timeRemaining() >= 1) {
              let kk = this.queue.shift();
              for (; void 0 !== kk && !this.load(kk);) kk = this.queue.shift()
            }
          } catch (ek) {
            this.onError(ek)
          } finally {
            this.schedule()
          }
        }
      }
      preload(kk) {
        const ek = [...kk].sort(((kk, ek) => kk - ek));
        for (const Ck of ek) this.asked.has(Ck) || (this.asked.add(Ck), this.queue.push(Ck));
        this.schedule()
      }
      cancel() {
        var kk;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(kk) {
        const ek = this.sound(kk, !1),
          Ck = this.sound(kk, !0),
          [Xk, Sk] = "unloaded" === ek.state() && "unloaded" !== Ck.state() ? [Ck, ek] : [ek, Ck],
          Tk = this.gen,
          wk = () => {
            try {
              Tk === this.gen && "unloaded" === Sk.state() && Sk.load()
            } catch (kk) {
              this.onError(kk)
            }
          },
          ik = Xk.state();
        return "unloaded" === ik ? (Xk.once("load", wk), Xk.load(), !0) : "unloaded" === Sk.state() && ("loading" === ik ? (Xk.once("load", wk), !1) : (Sk.load(), !0))
      }
    }
    var jS = Ck(44867);

    function LS(kk) {
      var ek;
      const Ck = function(kk) {
        let ek = 0,
          Ck = KS.length;
        for (; ek < Ck;) {
          const Xk = ek + Ck >>> 1;
          KS[Xk] < kk ? ek = Xk + 1 : Ck = Xk
        }
        return ek
      }(kk);
      if ("" === kk || null === (ek = KS[Ck]) || void 0 === ek || !ek.startsWith(kk)) return null;
      if (KS[Ck] === kk) return [Ck, 1];
      let Xk = Ck + 1;
      for (; Xk < KS.length && KS[Xk].startsWith(kk);) Xk++;
      return [Ck, Xk - Ck]
    }

    function zS(kk) {
      let [ek, Ck] = kk, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Ck ? ek : ek + Math.floor(Xk() * Ck)
    }

    function hS(kk) {
      for (const ek of xS)
        if (ek[0] <= kk && kk < ek[0] + ek[1]) return ek;
      return null
    }

    function DS(kk) {
      const ek = [];
      for (const Ck of kk) {
        const kk = LS(Ck);
        if (null !== kk)
          for (let Ck = kk[0]; Ck < kk[0] + kk[1]; Ck++) ek.push(Ck)
      }
      return ek
    }

    function ES(kk) {
      const ek = [];
      for (let Ck = 0; Ck < QS.length; Ck++) QS[Ck] === kk && ek.push(Ck);
      return ek
    }
    const sS = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      IS = hC.k.AK * hC.k.playerEyeToHeightRatio,
      tS = [0, 0, -1, 0, 1, 0],
      WS = dS.indexOf("note");

    function HS(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }
    class vS {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.group = kk, this.loudness = ek, this.startMs = Ck, this.howl = Xk, this.host = Sk, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const kk = this.host.alive(this.id);
        return kk ? 1e3 * this.howl.duration(this.id) / kk.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class mS {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Xk = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = kk, this.listener = ek, this.now = Ck, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new rS, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: kk => this.aliveVoice(kk),
          started: kk => this.started.has(kk),
          drop: kk => {
            var ek;
            null === (ek = this.live.get(kk)) || void 0 === ek || ek.howl.stop(kk), this.forget(kk)
          }
        }, this.handlers = {
          playSound: (kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) => {
            if (Xk >= KS.length) return;
            const Vk = 0 !== (Sk & ck.ge.Loop);
            (0, yS.n)("audio") && KS[Xk].startsWith("water") && (0, yS.i)("audio", `water: play ${KS[Xk]} volume ${wk.toFixed(2)}${Vk?" loop":""}${Sk&ck.ge.TwoD?"":" spatial (not the local player's)"}`), Sk & ck.ge.TwoD ? this.start(Xk, !1, wk, Tk, ik, Vk, hS(Xk)) : this.startSpatial(Xk, wk, Tk, ik, Vk, kk, ek, Ck, Gk, this.earDistSq(kk, ek, Ck), hS(Xk))
          },
          soundPos: (kk, ek, Ck, Xk) => {
            const Sk = this.core.get(Xk);
            var Tk;
            void 0 !== Sk && (null === (Tk = this.live.get(Sk)) || void 0 === Tk || Tk.howl.pos(Ck, ek, kk, Sk))
          },
          soundSet: (kk, ek, Ck, Xk) => {
            const Sk = this.core.get(kk),
              Tk = void 0 === Sk ? void 0 : this.live.get(Sk);
            void 0 !== Sk && Tk && (this.setRel(Sk, ek), Tk.rate = Ck, Tk.howl.rate(Ck, Sk), Tk.spatial && Tk.howl.pannerAttr({
              refDistance: Xk
            }, Sk))
          },
          soundFade: (kk, ek, Ck, Xk) => {
            const Sk = this.core.get(kk);
            void 0 !== Sk && this.fade(Sk, ek, Ck, 0 !== (Xk & ck.ce.StopAfter))
          },
          soundStop: kk => {
            const ek = this.core.get(kk);
            var Ck;
            void 0 !== ek && (null === (Ck = this.live.get(ek)) || void 0 === Ck || Ck.howl.stop(ek), this.forget(ek))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new MS(((kk, ek) => this.howl(kk, ek)), (kk => {
          this.errors++, console.error("Audio preload failed", kk)
        }), Xk)
      }
      preload(kk) {
        this.loader.preload(kk)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let kk = 0; kk < KS.length; kk++) {
          if (AS.c.has(dS[QS[kk]])) continue;
          const ek = [];
          for (const Ck of [!1, !0]) {
            const Xk = OS(kk, Ck),
              Sk = this.howls.get(Xk);
            void 0 !== Sk && "loading" !== Sk.state() && ek.push({
              key: Xk,
              howl: Sk
            })
          }
          if (ek.some((kk => {
              let {
                howl: ek
              } = kk;
              return "loaded" === ek.state()
            })))
            for (const {
                key: kk,
                howl: Ck
              }
              of ek) this.howls.delete(kk), "loaded" === Ck.state() ? (0, cS.i)(Ck) : Ck.unload()
        }
      }
      onAudioEvent(kk, ek, Ck, Xk) {
        if (kk < ck.o.PlaySound || kk > ck.o.SoundReset) return !1;
        try {
          return (0, ck.ne)(kk, ek, Ck, Xk, this.handlers)
        } catch (Sk) {
          return this.errors++, console.error("Audio event failed", Sk), !0
        }
      }
      applyListener(kk) {
        const ek = 0 !== ck.y.underwater(kk, 0);
        ek !== this.underwater && (this.underwater = ek, this.listener.muffle(ek));
        const Ck = 0 !== ck.y.waterNear(kk, 0);
        if (Ck !== this.waterNear && (this.waterNear = Ck, Ck)) try {
          for (const kk of DS(aS)) {
            const ek = this.howl(kk, !1);
            "unloaded" === ek.state() && ek.load()
          }
        } catch (Tk) {
          this.errors++, console.error("Audio preload failed", Tk)
        }
        const Xk = this.nextPose;
        for (let wk = 0; wk < 3; wk++) Xk[2 - wk] = ck.y.listener(kk, 0, wk), Xk[5 - wk] = ck.y.forward(kk, 0, wk), Xk[8 - wk] = ck.y.up(kk, 0, wk);
        0 === Xk[3] && 0 === Xk[4] && 0 === Xk[5] && Xk.set(this.posed ? this.pose.subarray(3) : tS, 3);
        for (let wk = 0; wk < 9; wk++)
          if (!Number.isFinite(Xk[wk])) return;
        const Sk = this.pose;
        if (this.posed) {
          let kk = !0;
          for (let ek = 0; ek < 9 && kk; ek++) kk = Xk[ek] === Sk[ek];
          if (kk) return
        }
        this.listener.apply(Xk) && (Sk.set(Xk), this.posed = !0)
      }
      playGame(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = LS(kk);
        if (null === ik) return jS.b;
        const Gk = zS(ik),
          Vk = ik[1] > 1 ? ik : null;
        if (!Ck) {
          const {
            howl: kk,
            id: Ck
          } = this.start(Gk, !1, ek, 0, 1, wk, Vk);
          return this.gameSound(kk, Ck, !1)
        }
        const Yk = Ck[0],
          dk = Ck[1] + IS,
          uk = Ck[2];
        if (!Number.isFinite(Yk) || !Number.isFinite(dk) || !Number.isFinite(uk)) return jS.b;
        let Kk;
        if (Xk) {
          const kk = Yk - Xk[0],
            ek = dk - Xk[1],
            Ck = uk - Xk[2];
          if (Kk = kk * kk + ek * ek + Ck * Ck, Kk > Sk * Sk) return jS.b
        } else Kk = this.earDistSq(Yk, dk, uk);
        const Qk = this.startSpatial(Gk, ek, 0, 1, wk, Yk, dk, uk, Tk, Kk, Vk);
        return Qk ? this.gameSound(Qk.howl, Qk.id, !0) : jS.b
      }
      setMaster(kk, ek) {
        this.level = HS(kk);
        const Ck = ek ? this.level : 0;
        if (Ck !== this.master) {
          this.master = Ck;
          for (const [kk, ek] of this.live) ek.fadeMs = 0, ek.gain = ek.rel * this.master, (0, cS.f)(ek.howl, ek.gain, kk)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const ek of [...this.core.values()]) {
          var kk;
          null === (kk = this.live.get(ek)) || void 0 === kk || kk.howl.stop(ek)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [kk, ek] of [...this.live]) ek.howl.stop(kk), this.forget(kk);
        this.core.clear()
      }
      gameSound(kk, ek, Ck) {
        const Xk = {
          stop: () => (this.live.has(ek) && kk.stop(ek), Xk),
          fade: (kk, Ck, Sk) => {
            var Tk, wk;
            const ik = this.level > 0 ? Ck / this.level : Ck > 0 && null !== (Tk = null === (wk = this.live.get(ek)) || void 0 === wk ? void 0 : wk.rel) && void 0 !== Tk ? Tk : 0;
            return this.fade(ek, ik, Sk, !1), Xk
          },
          rate: Ck => {
            const Sk = this.live.get(ek);
            return Sk && (Sk.rate = function(kk) {
              return kk > 0 && kk < 1 / 0 ? kk : 1
            }(Ck), kk.rate(Sk.rate, ek)), Xk
          },
          getVolume: () => {
            var kk, Ck;
            return (null !== (kk = null === (Ck = this.live.get(ek)) || void 0 === Ck ? void 0 : Ck.rel) && void 0 !== kk ? kk : 0) * this.level
          },
          getRelativeVolume: () => {
            var kk, Ck;
            return null !== (kk = null === (Ck = this.live.get(ek)) || void 0 === Ck ? void 0 : Ck.rel) && void 0 !== kk ? kk : 0
          },
          setRelativeVolume: kk => (this.setRel(ek, kk), Xk),
          setPannerAttr: Sk => {
            if (Ck && this.live.has(ek)) {
              const Ck = {
                ...sS,
                refDistance: 3
              };
              for (const [kk, ek] of Object.entries(Sk)) "number" !== typeof ek && "string" !== typeof ek || (Ck[kk] = ek);
              kk.pannerAttr({
                coneOuterAngle: Ck.coneOuterAngle
              }, ek), kk.pannerAttr(Ck, ek)
            }
            return Xk
          },
          setPosition: Sk => (Ck && this.live.has(ek) && Number.isFinite(Sk[0] + Sk[1] + Sk[2]) && kk.pos(Sk[2], Sk[1], Sk[0], ek), Xk),
          setMuffle: Ck => (this.live.has(ek) && this.listener.muffleSound(kk, ek, Ck), Xk)
        };
        return Xk
      }
      startSpatial(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk) {
        const dk = this.howl(kk, !0);
        let uk = null;
        if (!Sk) {
          if (this.failed.has(dk)) return null;
          const Ck = QS[kk] === WS ? null : (Kk = KS[kk]).replace(/[_\-\s]*\d+$/, "") || Kk,
            Xk = function(kk, ek, Ck) {
              return Ck <= 0 ? 0 : kk * Ck / Math.max(ek, Ck)
            }(HS(ek), Math.sqrt(Vk), Gk);
          if (uk = new vS(Ck, Xk, this.now(), dk, this.voiceHost), !this.voices.admit(uk)) return null
        }
        var Kk;
        this.loadOnFirstPlay(dk, Yk, !0);
        const Qk = function(kk, ek, Ck, Xk, Sk) {
          if ("loaded" !== kk.state() || 0 !== kk._queue.length || !Number.isFinite(ek + Ck + Xk)) return Sk();
          kk._pos = [Xk, Ck, ek];
          try {
            return Sk()
          } finally {
            kk._pos = null
          }
        }(dk, Tk, wk, ik, (() => this.start(kk, !0, ek, Ck, Xk, Sk, Yk)));
        return uk && (uk.id = Qk.id, uk.direct = "loaded" === dk.state() && !dk._playLock), dk.pannerAttr({
          coneOuterAngle: 360
        }, Qk.id), dk.pannerAttr({
          ...sS,
          refDistance: Gk
        }, Qk.id), dk.pos(ik, wk, Tk, Qk.id), !Sk && this.posed && (0, US.k)() && (0, US.h)(dS[QS[kk]], KS[kk], Tk - this.pose[2], ik - this.pose[0]), Qk
      }
      aliveVoice(kk) {
        const ek = this.live.get(kk);
        if (!ek) return;
        const Ck = ek.howl._soundById(kk);
        if (Ck && !Ck._ended) return ek;
        this.forget(kk)
      }
      earDistSq(kk, ek, Ck) {
        if (!this.posed) return 0;
        const Xk = kk - this.pose[2],
          Sk = ek - this.pose[1],
          Tk = Ck - this.pose[0];
        return Xk * Xk + Sk * Sk + Tk * Tk
      }
      start(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = HS(Ck),
          Gk = this.howl(kk, ek);
        this.loadOnFirstPlay(Gk, wk, ek);
        const Vk = Gk.play(cS.b),
          Yk = ik * this.master;
        return (0, cS.f)(Gk, Yk, Vk), this.live.set(Vk, {
          howl: Gk,
          rel: ik,
          gain: Yk,
          fadeFrom: Yk,
          fadeAt: 0,
          fadeMs: 0,
          rate: Sk,
          handle: Xk,
          spatial: ek,
          stopTimer: void 0
        }), 0 !== Xk && this.core.set(Xk, Vk), 1 !== Sk && Gk.rate(Sk, Vk), Tk && Gk.loop(!0, Vk), {
          howl: Gk,
          id: Vk
        }
      }
      loadOnFirstPlay(kk, ek, Ck) {
        "unloaded" === kk.state() && (kk.load(), null !== ek && this.loadPick(ek, Ck))
      }
      loadPick(kk, ek) {
        let [Ck, Xk] = kk;
        for (let Tk = Ck; Tk < Ck + Xk; Tk++) {
          var Sk;
          const kk = this.howl(Tk, ek);
          "unloaded" === kk.state() && "loading" !== (null === (Sk = this.howls.get(OS(Tk, !ek))) || void 0 === Sk ? void 0 : Sk.state()) && kk.load()
        }
      }
      howl(kk, ek) {
        const Ck = OS(kk, ek);
        let Xk = this.howls.get(Ck);
        if (!Xk) {
          const Sk = this.createHowl(KS[kk], ek);
          Sk.on("end", (kk => {
            Sk.loop(kk) || this.forget(kk)
          })), Sk.on("stop", (kk => {
            this.forget(kk)
          })), Sk.on("play", (kk => {
            this.live.has(kk) && this.started.add(kk)
          })), Sk.on("loaderror", (kk => {
            if ("loaded" !== Sk.state()) {
              this.failed.add(Sk);
              for (const [kk, ek] of this.live) ek.howl === Sk && this.forget(kk)
            } else "number" === typeof kk && this.forget(kk)
          })), this.howls.set(Ck, Sk), Xk = Sk
        }
        return Xk
      }
      setRel(kk, ek) {
        const Ck = this.live.get(kk);
        Ck && (gS(Ck), Ck.fadeMs = 0, Ck.rel = HS(ek), Ck.gain = Ck.rel * this.master, (0, cS.f)(Ck.howl, Ck.gain, kk))
      }
      fade(kk, ek, Ck, Xk) {
        const Sk = this.live.get(kk);
        if (!Sk) return;
        gS(Sk);
        const {
          howl: Tk
        } = Sk, wk = this.gainNow(Sk);
        Sk.rel = HS(ek), Sk.gain = Sk.rel * this.master;
        const ik = Ck > 0 ? Math.min(Ck, 65535) : 0,
          Gk = "loaded" !== Tk.state() || Tk._playLock,
          Vk = 0 === ik || wk === Sk.gain || Gk && Tk._queue.some((kk => "fade" === kk.event));
        Sk.fadeMs = Vk ? 0 : ik, Vk ? (0, cS.f)(Tk, Sk.gain, kk) : (Sk.fadeFrom = wk, Sk.fadeAt = this.now(), Tk.fade(wk, Sk.gain, ik, kk)), Xk && (Vk ? Tk.stop(kk) : Sk.stopTimer = setTimeout((() => {
          Sk.stopTimer = void 0, Tk.stop(kk)
        }), ik))
      }
      gainNow(kk) {
        if (kk.fadeMs > 0) {
          const ek = (this.now() - kk.fadeAt) / kk.fadeMs;
          if (ek < 1) return kk.fadeFrom + (kk.gain - kk.fadeFrom) * Math.max(0, ek);
          kk.fadeMs = 0
        }
        return kk.gain
      }
      forget(kk) {
        this.started.delete(kk);
        const ek = this.live.get(kk);
        ek && (gS(ek), this.live.delete(kk), 0 !== ek.handle && this.core.get(ek.handle) === kk && this.core.delete(ek.handle))
      }
    }

    function OS(kk, ek) {
      return 2 * kk + (ek ? 1 : 0)
    }

    function gS(kk) {
      void 0 !== kk.stopTimer && (clearTimeout(kk.stopTimer), kk.stopTimer = void 0)
    }
    var NS = Ck(44655);

    function BS(kk, ek) {
      return ek.set(kk), ek
    }
    class FS {
      constructor(kk, ek, Ck, Xk) {
        this.key = kk, this.model = ek, this.host = Xk, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.qE = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.pK = !1, this.capacity = Math.max(1, Math.ceil(Ck)), this.records = new Float32Array(this.capacity * eX.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * ck.mc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Xk.cmd())
      }
      setOrigin(kk, ek, Ck) {
        this.origin[0] = kk, this.origin[1] = ek, this.origin[2] = Ck
      }
      markDirty(kk) {
        !this.pK && kk >= 0 && kk < this.capacity && kk < ck.mc.Max && this.qL(kk, kk + 1)
      }
      commit(kk) {
        if (this.pK) return;
        (kk = Math.min(Math.max(Math.floor(kk), 0), this.capacity, ck.mc.Max)) > this.count && this.qL(this.count, kk), this.count = kk;
        const {
          origin: ek,
          sentOrigin: Ck,
          dirtyList: Xk
        } = this, Sk = this.qE !== kk, Tk = Ck[0] !== ek[0] || Ck[1] !== ek[1] || Ck[2] !== ek[2];
        if (0 === Xk.length && !Sk && !Tk) return;
        const wk = this.host.cmd();
        if (!wk || !this.make(wk)) return;
        const ik = Xk.length,
          {
            records: Gk,
            tailView: Vk
          } = this;
        for (let Yk = 0; Yk < ik; Yk++) {
          const kk = Xk[Yk],
            ek = kk * eX.b,
            Ck = Yk * ck.mc.Bytes,
            Sk = 0 !== Gk[ek + eX.e] ? ck.mc.Hidden : 0;
          Vk.setUint32(Ck, (kk | Sk) >>> 0, !0), Vk.setFloat32(Ck + 4, Gk[ek], !0), Vk.setFloat32(Ck + 8, Gk[ek + 1], !0), Vk.setFloat32(Ck + 12, Gk[ek + 2], !0)
        }
        if ((0, ck.Te)(wk, 0, this.key, kk, ek, ik, this.tailOf(ik))) {
          for (let kk = 0; kk < ik; kk++) this.isDirty[Xk[kk]] = 0;
          Xk.length = 0, this.qE = kk, Ck[0] = ek[0], Ck[1] = ek[1], Ck[2] = ek[2]
        }
      }
      grow(kk) {
        (kk = Math.ceil(kk)) <= this.capacity || this.pK || (this.records = BS(this.records, new Float32Array(kk * eX.b)), this.isDirty = BS(this.isDirty, new Uint8Array(kk)), this.tail = new Uint8Array(kk * ck.mc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = kk)
      }
      dispose() {
        this.pK || (this.pK = !0, this.host.pK(this, this.made ? this.key : null))
      }
      make(kk) {
        if (!this.made && kk) {
          const {
            item: ek,
            scale: Ck,
            yaw: Xk
          } = this.model;
          this.made = (0, ck.Ze)(kk, 0, this.key, ek, Ck, Xk)
        }
        return this.made
      }
      tailOf(kk) {
        const ek = kk * ck.mc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ek || (this.tailCut = this.tail.subarray(0, ek)), this.tailCut
      }
      qL(kk, ek) {
        const {
          dirtyList: Ck,
          isDirty: Xk
        } = this;
        for (let Sk = kk; Sk < ek; Sk++) 0 === Xk[Sk] && (Xk[Sk] = 1, Ck.push(Sk))
      }
    }
    var ko = Ck(46044);
    const eo = new TextEncoder,
      Co = new Uint8Array(0),
      Xo = [0, 0, 0];
    class So {
      constructor(kk, ek) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: kk,
          serverId: ek,
          owes: kk => {
            this.owing.add(kk)
          },
          settled: (kk, ek) => {
            this.owing.delete(kk), ek && this.live.delete(kk)
          }
        }
      }
      create(kk, ek) {
        return function(kk) {
          return Qk.k.includes(kk)
        }(kk) ? this.add({
          lifeform: uk.i.indexOf(kk)
        }, ek) : null
      }
      createCosmetic(kk, ek) {
        const Ck = ko.COSMETIC_MODEL_KEYS.get(kk);
        return void 0 === Ck ? null : this.add({
          attachment: Ck
        }, ek)
      }
      add(kk, ek) {
        const Ck = new oo(++this.keys, kk, ek, this.host);
        return this.live.add(Ck), Ck
      }
      disposeAll() {
        for (const kk of [...this.live]) kk.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const kk = this.host.cmd();
        for (const ek of this.owing)
          if (!ek.sync(kk)) return
      }
    }
    class oo {
      constructor(kk, ek, Ck, Xk) {
        this.key = kk, this.source = ek, this.scale = Ck, this.host = Xk, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Co, this.perch = null, this.opacity = 1, this.owed = 1, this.pK = !1, this.sync()
      }
      setPose(kk, ek) {
        this.pK || (this.feet[0] = kk[0], this.feet[1] = kk[1], this.feet[2] = kk[2], this.yaw = ek, this.owed |= 2, this.sync())
      }
      setVisible(kk) {
        this.pK || kk === this.visible || (this.visible = kk, this.owed |= 4, this.sync())
      }
      setClip(kk) {
        this.pK || kk === this.clip || (this.clip = kk, this.clipBytes = null === kk ? Co : eo.encode(kk), this.owed |= 16, this.sync())
      }
      setPerch(kk) {
        this.pK || (this.perch = kk, this.owed |= 32, this.sync())
      }
      setOpacity(kk) {
        !this.pK && kk !== this.opacity && Number.isFinite(kk) && (this.opacity = kk, this.owed |= 64, this.sync())
      }
      dispose() {
        this.pK || (this.pK = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(kk) ? (this.host.settled(this, this.pK), !0) : (this.host.owes(this), !1)
      }
      write(kk) {
        if (!kk) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, ck.gf)(kk, 0, this.key, this.source.lifeform, this.scale) : (0, ck.ye)(kk, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ek,
          perch: Ck
        } = this, Xk = (2 & ek ? ck.Sc.Pose : 0) | (4 & ek ? ck.Sc.Visible : 0) | (16 & ek ? ck.Sc.Clip : 0) | (32 & ek ? ck.Sc.Perch : 0) | (64 & ek ? ck.Sc.Opacity : 0);
        if (0 !== Xk) {
          var Sk, Tk;
          if (!(0, ck.cf)(kk, 0, this.key, Xk, this.visible ? 1 : 0, Ck ? 1 : 0, this.feet, this.yaw, Ck ? this.host.serverId(Ck.nX) : 0, null !== (Sk = null === Ck || void 0 === Ck ? void 0 : Ck.offset) && void 0 !== Sk ? Sk : Xo, null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck.yaw) && void 0 !== Tk ? Tk : 0, this.opacity, 16 & ek ? this.clipBytes : Co)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, ck.af)(kk, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var To = Ck(45056);

    function wo(kk, ek, Ck, Xk) {
      return (0, To.c)(), (0, ck.Yf)(kk, ek, Ck, Xk)
    }
    var io = Ck(44638),
      Go = Ck(45063);
    const Vo = [0, 0, 0],
      Yo = [0, 0, 0],
      uo = [0, 0, 0],
      Ko = [0, 0, 0],
      Qo = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Jo = [0, 0, 0],
      Po = [0, 0],
      xo = [1, 1, 1],
      co = 1 / 3;
    const Ao = CX.c;

    function yo(kk) {
      const ek = CX.b[kk],
        Ck = ek && CX.c[ek.mainMultiblock];
      return Ck && {
        main: Ck,
        x: ek.compX,
        y: ek.compY,
        z: ek.compZ
      }
    }

    function Uo(kk) {
      if (null === kk || void 0 === kk) return ck.$c;
      const ek = +kk;
      return Number.isInteger(ek) && ek >= -2147483648 && ek <= 2147483647 && String(ek) === String(kk) ? ek : ck.$c
    }

    function Ro(kk, ek, Ck) {
      return (0, ck.eg)(kk, 0, ek, null !== Ck && void 0 !== Ck ? Ck : Number.NaN)
    }
    class po {
      constructor(kk) {
        this.deps = kk, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new So((() => this.deps.cmd()), Uo), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * eX.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new FX((kk => {
          const ek = this.deps.sendCmd();
          null !== ek && wo(ek, 0, io.c.GameCodeMessage, (0, nC.f)((0, io.y)(kk)))
        }), (() => this.deps.connectionSuspended()), NX), this.poolHost = {
          cmd: () => this.deps.cmd(),
          pK: (kk, ek) => {
            this.livePools.delete(kk), null !== ek && (this.owedFrees.push(ek), this.flushOwed())
          }
        }, this.api = kk.api, this.live = kk.live, this.chunks = kk.chunks, this.items = kk.items, this.tables = kk.tables
      }
      isLocal(kk) {
        return null !== kk && void 0 !== kk && +kk === this.api.localId
      }
      assertLocal(kk, ek) {
        if (!this.isLocal(kk)) throw new Error(`Attempted to ${ek} for a player that is not the local player`)
      }
      Fy(kk) {
        const ek = this.api.Fy(kk);
        if (!ek) throw new Error(`Entity ${kk} has no replicated position`);
        return ek
      }
      checkValid(kk) {
        return !!this.deps.isSessionLive() && (null === kk || void 0 === kk || this.api.checkValid(kk))
      }
      isAlive(kk) {
        return !1 !== this.api.isAlive(kk)
      }
      getItemStat(kk, ek, Ck) {
        return this.isLocal(kk) || null !== kk && "Player" === this.api.getEntityType(kk) ? this.tables.getItemStat(ek, Ck) : this.tables.getDefaultItemStat(ek, Ck)
      }
      getClientOption(kk, ek) {
        return this.assertLocal(kk, "get a client option"), this.tables.getClientOption(ek)
      }
      openShop(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(kk, "open shop"), Gk.k.Xd("showShopFromServer", {
          toggle: ek,
          Yk: Ck
        }, !0)
      }
      sendMessage(kk, ek, Ck) {
        this.assertLocal(kk, "send a message");
        const Xk = "string" === typeof ek ? [{
          str: ek,
          style: Ck
        }] : ek;
        Gk.k.Xd("chat", {
          content: Xk
        }, !0)
      }
      getEntityType(kk) {
        return this.api.getEntityType(kk)
      }
      getEntityName(kk) {
        const ek = Uo(kk);
        return ek === ck.$c ? void 0 : (0, NS.l)(this.api, ek)
      }
      hasEffect(kk, ek) {
        const Ck = Uo(kk);
        return Ck !== ck.$c && (0, NS.h)(this.api, Ck, ek)
      }
      getMetaInfo(kk) {
        return this.tables.getMetaInfo(kk)
      }
      getPlayerDbId(kk) {
        return this.assertLocal(kk, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(kk, ek, Ck) {
        if (!this.chunks.dataCleared(kk, ek, Ck)) return (0, NS.d)(this.api, kk, ek, Ck)
      }
      Ed(kk, ek, Ck, Xk) {
        this.setBlockId(kk, ek, Ck, this.tables.getItemId(Xk))
      }
      setOtherEntitySetting(kk, ek, Ck, Xk) {
        if (!this.isLocal(kk)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(ck.id, Ck)) throw new Error(`Unknown other-entity setting ${Ck}`);
        const Sk = ck.id[Ck],
          Tk = Uo(ek);
        if (Tk === ck.$c || !this.deps.beforeWrite()) return;
        const wk = (0, nC.f)(Xk);
        if (wk.length > 16384) throw new Error(`The other-entity setting ${Ck}'s value is over 16384 bytes`);
        const ik = this.api.memoryView(Uint8Array, this.api.scratch(), wk.length, "set_other_entity_setting's value");
        ik && (ik.set(wk), this.api.queries.setOtherEntitySetting(Tk, Sk, wk.length))
      }
      getPositionView(kk) {
        return this.live.position(+kk)
      }
      readDrawnPosition(kk, ek) {
        return this.api.readDrawnPosition(Uo(kk), ek)
      }
      getDrawnHeading(kk) {
        const ek = this.drawnEntity(kk);
        if (!ek) return null;
        if (1 === ck.vb.headingIsDrawn(ek, 0)) return ck.vb.heading(ek, 0);
        const Ck = this.api.apiView;
        return this.isLocal(kk) && 0 === (ck.u.playerFlags(Ck, 0) & ck.Id.FreeCam) ? ck.u.heading(Ck, 0) : null
      }
      getDrawnEyeHeight(kk) {
        const ek = this.drawnEntity(kk),
          Ck = ek ? ck.vb.eyeHeight(ek, 0) : 0;
        return Ck > 0 ? Ck : null
      }
      getServerOpacity(kk) {
        const ek = this.drawnEntity(kk);
        return ek ? ck.vb.opacity(ek, 0) : 1
      }
      isArmourPartWorn(kk, ek) {
        const Ck = this.drawnEntity(kk);
        return null !== Ck && 0 !== (ck.vb.armourWorn(Ck, 0) & 1 << uk.c.indexOf(ek))
      }
      drawnEntity(kk) {
        const ek = Uo(kk);
        return ek === ck.$c || this.api.queries.directorEntity(ek) < ck.vb.BYTES ? null : this.api.scratchData(ck.vb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(kk) {
        const ek = Uo(kk);
        return ek !== ck.$c && 1 === this.api.queries.entityDrawn(ek)
      }
      getPlayerIds() {
        return Go.g.ids()
      }
      getPlayerCosmetics(kk) {
        var ek;
        return null !== (ek = (0, Go.k)(kk)) && void 0 !== ek ? ek : null
      }
      getLocalPlayerMovement() {
        const kk = ck.u.playerFlags(this.api.apiView, 0);
        return 0 === (kk & ck.Id.Replay) && this.api.readDrawnPosition(this.api.localId, uo) ? {
          onGround: 0 !== (kk & ck.Id.OnGround),
          jumpHeld: 0 !== (kk & ck.Id.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !WX(kk = this.deps.localPhysicsType()) && kk !== bk.p.SLEEPING;
        var kk
      }
      zW(kk) {
        return this.isLocal(kk) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var kk, ek;
        return "Gun" === (null === (kk = this.aliveHeld()) || void 0 === kk || null === (ek = kk.typeObj) || void 0 === ek ? void 0 : ek.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var kk, ek;
        const Ck = (0, mX.c)(HX.b.get("crosshairGameView"), HX.b.get("crosshairShownOverride"));
        if (null !== Ck) return Ck;
        const Xk = null === (kk = this.aliveHeld()) || void 0 === kk ? void 0 : kk.typeObj,
          Sk = "Gun" === (null === Xk || void 0 === Xk ? void 0 : Xk.type),
          Tk = Sk || !0 === (null === Xk || void 0 === Xk ? void 0 : Xk.showsAimingUi),
          wk = 0 === (ck.u.playerFlags(this.api.apiView, 0) & ck.Id.ZoomFirstPerson),
          ik = null !== (ek = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ek ? ek : null;
        return (0, mX.h)({
          gun: Sk,
          aimable: Tk
        }, wk, (0, OX.e)(), ik)
      }
      setCrosshairShown(kk) {
        HX.b.set({
          crosshairShownOverride: kk
        })
      }
      getInventoryFreeSlotCount(kk) {
        return this.isLocal(kk) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(kk) {
        return this.isLocal(kk) ? this.items.selectedSlot : null
      }
      getItemSlot(kk, ek) {
        return this.isLocal(kk) ? this.items.slot(ek) : null
      }
      swapInventorySlots(kk, ek) {
        return this.items.swap(kk, ek)
      }
      isPlayerCrouching(kk) {
        if (this.isLocal(kk)) return 0 !== (ck.u.playerFlags(this.api.apiView, 0) & ck.Id.Crouching);
        const ek = Uo(kk);
        return ek !== ck.$c && 1 === this.api.queries.entityCrouching(ek)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (ck.u.playerFlags(this.api.apiView, 0) & ck.Id.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.iH()
      }
      getActionRay() {
        const kk = this.api.apiView;
        for (let ek = 0; ek < 3; ek++) Qo.origin[ek] = ck.u.zek(kk, 0, ek), Qo.direction[ek] = ck.u.actionDir(kk, 0, ek);
        return Qo
      }
      canModifyBlockAt(kk, ek, Ck) {
        return 1 === this.api.queries.canModify(kk, ek, Ck)
      }
      isSolidToPlayerBlockId(kk) {
        return this.tables.isSolidBlockId(kk) && !this.chunks.isWalkThrough(kk)
      }
      blockNameToBlockId(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(kk, ek)
      }
      blockIdToBlockName(kk) {
        return this.tables.nameOfId(kk)
      }
      hek(kk, ek, Ck, Xk, Sk) {
        return 1 === this.api.queries.terrainBlocked(Xk, kk, ek, Ck, Uo(null !== Sk && void 0 !== Sk ? Sk : null))
      }
      getChunkVersion(kk, ek, Ck) {
        return this.chunks.version(kk, ek, Ck)
      }
      scanBlocks(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        return this.chunks.scan(kk, ek, Ck, Xk, Sk, Tk, wk, ik)
      }
      readColumnTops(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        this.chunks.columnTops(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(kk, ek, Ck) {
        return this.chunks.isLoaded(kk, ek, Ck)
      }
      getBlockId(kk, ek, Ck) {
        return this.chunks.Ei(kk, ek, Ck)
      }
      playSound(kk, ek, Ck, Xk, Sk) {
        let Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(kk)) return null;
        const wk = this.playSoundFrom(ek, Ck, Sk, Tk);
        return 1 === Xk ? wk : wk.rate(Xk)
      }
      preloadSounds(kk) {
        var ek, Ck;
        null === (ek = (Ck = this.deps).preloadSounds) || void 0 === ek || ek.call(Ck, kk)
      }
      prepareSoundMuffle(kk) {
        ! function(kk) {
          (0, SS.whenAudioOutput)((() => {
            (0, oS.h)((() => {
              const {
                ctx: ek,
                masterGain: Ck
              } = SS.howlerOutput;
              ek && Ck && VS(ek, Ck, kk)
            }))
          }))
        }(kk)
      }
      setLavaMuffle(kk) {
        (0, YS.f)(kk)
      }
      playSoundFrom(kk, ek, Ck, Xk) {
        var Sk, Tk;
        const wk = this.deps.playSound;
        if (!wk) return jS.b;
        const ik = null === Ck || void 0 === Ck ? void 0 : Ck.kX,
          Gk = null !== (Sk = null === Ck || void 0 === Ck ? void 0 : Ck.maxHearDist) && void 0 !== Sk ? Sk : 15,
          Vk = null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck.refDistance) && void 0 !== Tk ? Tk : 3;
        let Yk = null;
        if (Array.isArray(ik)) Vo[0] = ik[0], Vo[1] = ik[1], Vo[2] = ik[2], Yk = Vo;
        else if (void 0 !== ik && null !== ik) {
          const kk = Uo(ik);
          if (!this.api.isLocal(kk)) {
            if (!this.api.readPosition(kk, Vo)) return jS.b;
            Yk = Vo
          }
        }
        return wk(kk, ek, Yk, Yk && this.ear(), Gk, Vk, Xk)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Yo)) Yo[1] += IS;
        else {
          const kk = this.api.apiView;
          if (0 === ck.u.viewProj(kk, 0, 3) && 0 === ck.u.viewProj(kk, 0, 7) && 0 === ck.u.viewProj(kk, 0, 11)) return null;
          for (let ek = 0; ek < 3; ek++) Yo[ek] = ck.u.eye(kk, 0, ek)
        }
        return Number.isFinite(Yo[0] + Yo[1] + Yo[2]) ? Yo : null
      }
      setBlockId(kk, ek, Ck, Xk) {
        if (!Number.isInteger(Xk) || Xk < 0 || Xk > 65535) throw new Error(`Invalid block id ${Xk}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(kk, ek, Ck)) return;
        const Sk = Math.floor(kk),
          Tk = Math.floor(ek),
          wk = Math.floor(Ck),
          ik = this.predictedCells(Sk, Tk, wk, Xk);
        if (1 === this.api.queries.Ed(Sk, Tk, wk, Xk)) {
          for (let kk = 0; kk < ik.length; kk += 5) this.chunks.setOverlay(ik[kk], ik[kk + 1], ik[kk + 2], ik[kk + 3], 1 === ik[kk + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(kk) {
        return (0, vX.c)(HX.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, kk)
      }
      createParticles(kk, ek) {
        return this.deps.particles.create(kk, ek)
      }
      playParticleEffect(kk) {
        this.deps.particles.playEffect(kk)
      }
      burstParticlePreset(kk, ek, Ck) {
        this.deps.particles.burstPreset(kk, ek, Ck)
      }
      createGameMesh(kk, ek, Ck) {
        const Xk = ++this.meshKeys,
          Sk = this.deps.cmd();
        if (!Sk) return Xk;
        const {
          look: Tk,
          colour: wk
        } = function(kk) {
          switch (kk.kind) {
            case void 0:
            case "flatEmissive":
              return kk.onTop ? {
                look: ck.Wb.FlatOnTop,
                colour: [...kk.rgb, kk.alpha]
              } : kk.opaque ? {
                look: ck.Wb.FlatOpaque,
                colour: [...kk.rgb, 1]
              } : {
                look: ck.Wb.Flat,
                colour: [...kk.rgb, kk.alpha]
              };
            case "chevronPath":
              return {
                look: ck.Wb.Chevrons, colour: [...XS(kk.colour), kk.alpha]
              };
            case "furnaceFire":
              return {
                look: ck.Wb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ek), ik = Math.floor(kk.positions.length / 3), Gk = function(kk, ek) {
          const Ck = Math.floor(kk.positions.length / 3),
            Xk = kk.indices.length,
            Sk = Ck * (ek ? 5 : 3),
            Tk = new Uint8Array(4 * (Sk + Xk)),
            wk = new DataView(Tk.buffer);
          for (let Vk = 0; Vk < 3 * Ck; Vk++) wk.setFloat32(4 * Vk, kk.positions[Vk], !0);
          if (ek) {
            var ik;
            const ek = null !== (ik = kk.uvs) && void 0 !== ik ? ik : [];
            for (let kk = 0; kk < 2 * Ck; kk++) {
              var Gk;
              wk.setFloat32(4 * (3 * Ck + kk), null !== (Gk = ek[kk]) && void 0 !== Gk ? Gk : 0, !0)
            }
          }
          for (let Vk = 0; Vk < Xk; Vk++) wk.setUint32(4 * (Sk + Vk), kk.indices[Vk], !0);
          return Tk
        }(kk, (0, eX.i)(ek));
        return (0, ck.Ke)(Sk, 0, Xk, Tk, wk, Ck, ik, kk.indices.length, Gk) && this.liveMeshes.add(Xk), Xk
      }
      setGameMesh(kk, ek) {
        var Ck;
        const Xk = this.deps.cmd();
        if (!Xk) return;
        let Sk = 0;
        ek.anchor && (Sk |= ck.Yb.Anchor, Jo[0] = ek.anchor[0], Jo[1] = ek.anchor[1], Jo[2] = ek.anchor[2]), void 0 !== ek.visible && (Sk |= ck.Yb.Visible), ek.uvOffset && (Sk |= ck.Yb.UvOffset, Po[0] = ek.uvOffset[0], Po[1] = ek.uvOffset[1]);
        const Tk = null !== (Ck = ek.visibility) && void 0 !== Ck ? Ck : 1;
        void 0 !== ek.visibility && (Sk |= ck.Yb.Visibility), ek.scale && (Sk |= ck.Yb.Scale, xo[0] = ek.scale[0], xo[1] = ek.scale[1], xo[2] = ek.scale[2]), 0 !== Sk && (0, ck.Me)(Xk, 0, kk, Sk, ek.visible ? 1 : 0, Jo, Po, Tk, xo)
      }
      disposeGameMesh(kk) {
        const ek = this.deps.cmd();
        ek && !(0, ck.Le)(ek, 0, kk) || this.liveMeshes.delete(kk)
      }
      hasPackModel(kk) {
        var ek, Ck, Xk;
        return null !== (ek = null === (Ck = (Xk = this.deps).hasPackModel) || void 0 === Ck ? void 0 : Ck.call(Xk, kk)) && void 0 !== ek && ek
      }
      disposeGameOutput() {
        const kk = kk => {
          try {
            kk()
          } catch (ek) {
            console.error("Error freeing client game output", ek)
          }
        };
        for (const ek of [...this.liveMeshes]) kk((() => {
          this.disposeGameMesh(ek)
        }));
        for (const ek of [...this.livePools]) kk((() => {
          ek.dispose()
        }));
        kk((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), kk((() => {
          this.setGroundArrowStyle(null)
        })), kk((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), kk((() => {
          this.setCrosshairShown(null)
        })), kk((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), kk((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(kk, ek) {
        const Ck = this.tables.idOf(kk.item);
        if (void 0 === Ck) return null;
        const Xk = new FS(++this.poolKeys, {
          item: Ck,
          scale: kk.scale,
          yaw: kk.yaw
        }, ek, this.poolHost);
        return this.livePools.add(Xk), Xk
      }
      createMobModel(kk, ek) {
        return this.mobModels.create(kk, ek)
      }
      createCosmeticModel(kk, ek) {
        return this.mobModels.createCosmetic(kk, ek)
      }
      setRouteChevrons(kk) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !kk || 0 === kk.cells.length) return;
        const ek = `${kk.colour} ${kk.alpha}`;
        ek !== this.routeLook && (this.routeLook = ek, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(kk) {
          const [ek, Ck, Xk] = kk[0].pos, Sk = [], Tk = [], wk = [];
          return kk.forEach(((kk, ik) => {
            let {
              pos: Gk,
              way: [Vk, Yk]
            } = kk;
            const dk = Gk[0] - ek + .5,
              uk = Gk[1] - Ck + .04,
              Kk = Gk[2] - Xk + .5,
              [Qk, Jk] = [.35 * -Yk, .35 * Vk],
              [Pk, xk] = [ik * co, (ik + 1) * co],
              ck = Sk.length / 3;
            Sk.push(dk - .5 * Vk + Qk, uk, Kk - .5 * Yk + Jk), Sk.push(dk - .5 * Vk - Qk, uk, Kk - .5 * Yk - Jk), Sk.push(dk + .5 * Vk + Qk, uk, Kk + .5 * Yk + Jk), Sk.push(dk + .5 * Vk - Qk, uk, Kk + .5 * Yk - Jk), Tk.push(0, Pk, 1, Pk, 0, xk, 1, xk), wk.push(ck, ck + 1, ck + 2, ck + 1, ck + 3, ck + 2)
          })), {
            positions: Sk,
            uvs: Tk,
            indices: wk
          }
        }(kk.cells), {
          kind: "chevronPath",
          colour: kk.colour,
          alpha: kk.alpha
        }, kk.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(kk) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(kk, 250) / 1e3 * 1.2 * co) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(kk) {
        this.pendingStyle = kk, this.flushOwed()
      }
      setLavaLights(kk, ek) {
        const Ck = 4 * Math.max(0, Math.min(ek, eX.f));
        for (let Xk = 0; Xk < this.pendingLava.length; Xk++) this.pendingLava[Xk] = Xk < Ck ? kk[Xk] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const kk = this.owedFrees;
        if (0 === kk.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const ek = this.deps.cmd();
        if (!ek) return kk.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Ck = 0;
        for (; Ck < kk.length && (0, ck.We)(ek, 0, kk[Ck]);) Ck++;
        kk.splice(0, Ck);
        const Xk = this.pendingStyle;
        if (void 0 !== Xk) {
          (Xk ? (0, ck.gg)(ek, 0, Xk.width, Xk.alpha, 1, Xk.endAtSolidFace ? 1 : 0) : (0, ck.gg)(ek, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Sk = this.pendingFar;
        void 0 !== Sk && (0, ck.dg)(ek, 0, null !== Sk && void 0 !== Sk ? Sk : 0, null === Sk ? 1 : 0) && (this.pendingFar = void 0);
        const Tk = this.pendingTurn;
        void 0 !== Tk && (0, ck.se)(ek, 0, Tk.direction, Tk.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, ck.mg)(ek, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(kk, ek) {
        const Ck = this.deps.cmd(),
          Xk = Uo(kk);
        Ck && Xk !== ck.$c && (0, ck.tg)(Ck, 0, Xk, ek)
      }
      setFacingTolerance(kk, ek) {
        const Ck = this.deps.cmd(),
          Xk = Uo(kk);
        Ck && Xk !== ck.$c && Ro(Ck, Xk, ek)
      }
      forEachEntity(kk) {
        const {
          api: ek
        } = this;
        for (let Ck = 0; Ck < ek.idStr.length; Ck++) {
          const Xk = ek.idStr[Ck];
          null === Xk || nk(ek.kinds[Ck]) || kk(Xk)
        }
      }
      getEntityInfo(kk) {
        return this.deps.entityInfo.get(kk)
      }
      isEntityInteractable(kk) {
        const ek = Uo(kk);
        return ek !== ck.$c && 1 === this.api.queries.entityInteractable(ek)
      }
      isLocalPlayer(kk) {
        return this.isLocal(kk)
      }
      getLineOwner(kk) {
        var ek;
        const Ck = null === (ek = this.deps.entityInfo.get(kk)) || void 0 === ek ? void 0 : ek.meshOpts;
        if (!Ck) return null;
        try {
          const {
            lineToEId: kk
          } = JSON.parse(Ck);
          return null !== kk && void 0 !== kk ? kk : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const kk = this.api.apiView;
        return Ko[0] = ck.u.eye(kk, 0, 0), Ko[1] = ck.u.eye(kk, 0, 1), Ko[2] = ck.u.eye(kk, 0, 2), Ko
      }
      getCameraFar() {
        return ck.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(kk) {
        null !== kk && (this.farSet = !0), this.pendingFar = kk, this.flushOwed()
      }
      turnCamera(kk, ek) {
        this.writeTurn({
          direction: [kk[0], kk[1], kk[2]],
          ms: ek
        })
      }
      writeTurn(kk) {
        const ek = this.deps.cmd();
        this.pendingTurn = ek && !(0, ck.se)(ek, 0, kk.direction, kk.ms) ? kk : void 0
      }
      clearPickupDelay(kk) {
        const ek = this.deps.cmd(),
          Ck = Uo(kk);
        ek && Ck !== ck.$c && (0, ck.te)(ek, 0, Ck)
      }
      sendChat(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ck = this.deps.sendCmd();
        return null !== Ck && wo(Ck, 0, io.c.Chat, (0, nC.f)((0, io.l)({
          Qw: kk,
          Jw: ek
        })))
      }
      sendMessageToServer(kk, ek) {
        this.gameMessages.push(kk, ek)
      }
      predictedCells(kk, ek, Ck, Xk) {
        const Sk = this.chunks,
          Tk = [],
          wk = (kk, ek, Ck, Xk, Sk) => {
            Tk.push(kk, ek, Ck, Xk, this.tables.blockRootId(Sk) === this.tables.blockRootId(Xk) ? 0 : 1)
          },
          ik = Sk.Ei(kk, ek, Ck),
          Gk = yo(ik);
        if (Gk) {
          const [Xk, Tk, Vk] = [kk - Gk.x, ek - Gk.y, Ck - Gk.z], Yk = Ao[Sk.Ei(Xk, Tk, Vk)], dk = null === Yk || void 0 === Yk ? void 0 : Yk.positions.some((kk => kk.id === ik && kk.x === Gk.x && kk.y === Gk.y && kk.z === Gk.z));
          for (const kk of (dk && Yk ? Yk : Gk.main).positions) Sk.Ei(Xk + kk.x, Tk + kk.y, Vk + kk.z) === kk.id && wk(Xk + kk.x, Tk + kk.y, Vk + kk.z, 0, kk.id)
        }
        const Vk = yo(Xk);
        if (Vk)
          for (const dk of Vk.main.positions) {
            const [Xk, Tk, ik] = [kk + dk.x - Vk.x, ek + dk.y - Vk.y, Ck + dk.z - Vk.z];
            wk(Xk, Tk, ik, dk.id, Sk.Ei(Xk, Tk, ik))
          } else wk(kk, ek, Ck, Xk, ik);
        const Yk = this.tables;
        if ((0 !== Yk.attachedTopOf(ik) || 0 !== Yk.attachedTopOf(Xk)) && Sk.isLoaded(kk, ek + 1, Ck)) {
          let Gk = Sk.Ei(kk, ek + 1, Ck);
          for (let Xk = 0; Xk < Tk.length; Xk += 5) Tk[Xk] === kk && Tk[Xk + 1] === ek + 1 && Tk[Xk + 2] === Ck && (Gk = Tk[Xk + 3]);
          const Vk = this.attachedTopWrite(ik, Xk, Gk);
          void 0 !== Vk && wk(kk, ek + 1, Ck, Vk, Gk)
        }
        return Tk
      }
      attachedTopWrite(kk, ek, Ck) {
        const Xk = this.tables,
          Sk = Xk.attachedTopOf(kk),
          Tk = Xk.attachedTopOf(ek),
          wk = 0 !== Sk && 0 !== Ck && Xk.blockRootId(Ck) === Xk.blockRootId(Sk);
        return 0 !== Sk && 0 !== Tk && Xk.blockRootId(kk) === Xk.blockRootId(ek) ? wk && Ck !== Tk ? Tk : void 0 : 0 === Tk || !wk && 0 !== Ck ? wk ? 0 : void 0 : Tk
      }
    }
    const no = ck.ic + ck.kc * ck.uc.BYTES,
      fo = 2147483647,
      Zo = new TextDecoder,
      ao = new TextEncoder,
      qo = Object.freeze({
        CG: 0,
        ti: null,
        amountAddedToSlot: 0
      }),
      bo = new Proxy({}, {
        get: () => () => ck.gd
      });

    function ro(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 65535
    }

    function Mo(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }
    class jo {
      constructor(kk) {
        this.deps = kk, this.CT = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(ck.kc), this.ids = new Uint16Array(ck.kc), this.amounts = new Uint16Array(ck.kc), this.attrRead = new Float64Array(ck.kc).fill(-1), this.stale = new Uint16Array(ck.kc), this.staleVersion = new Uint32Array(ck.kc), this.instances = new Uint32Array(ck.kc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(kk) {
        var ek;
        return Number.isInteger(kk) && kk >= 0 && kk < this.len && 0 !== this.ids[kk] && null !== (ek = this.facades[kk]) && void 0 !== ek ? ek : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const kk = [];
        for (let ek = 0; ek < Math.min(ck.qd, this.len); ek++) kk.push(this.slot(ek));
        return kk
      }
      freeSlots() {
        let kk = 0;
        for (let ek = 0; ek < Math.min(ck.qd - ck.k, this.len); ek++) 0 === this.ids[ek] && kk++;
        return kk
      }
      amountOf(kk) {
        let ek = 0;
        for (let Xk = 0; Xk < Math.min(ck.qd, this.len); Xk++) {
          const Sk = this.slot(Xk);
          var Ck;
          if ((null === Sk || void 0 === Sk ? void 0 : Sk.name) === kk) ek += null !== (Ck = Sk.amount) && void 0 !== Ck ? Ck : 1
        }
        return ek
      }
      instance(kk) {
        var ek;
        return null !== (ek = this.instances[kk]) && void 0 !== ek ? ek : 0
      }
      watch(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      touch() {
        this.version++
      }
      flush(kk) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Ck of [...this.listeners]) try {
            Ck()
          } catch (ek) {
            kk(ek)
          }
        }
      }
      chestOpened(kk, ek, Ck) {
        this.CT[0] = kk, this.CT[1] = ek, this.CT[2] = Ck, this.version++
      }
      refresh() {
        const kk = this.deps.api.apiView,
          ek = ck.u.inventoryViewPtr(kk, 0),
          Ck = ck.u.inventoryVersion(kk, 0),
          Xk = ck.u.selectedSlot(kk, 0);
        Xk !== this.selected && (this.selected = Xk, this.version++);
        const Sk = ck.u.slotIcon(kk, 0);
        if (Sk !== this.slotIconId && (this.slotIconId = Sk, this.iconChanged = !0), ek === this.viewPtr && Ck === this.viewVersion) return;
        this.viewPtr = ek, this.viewVersion = Ck;
        const Tk = this.deps.api.memoryData(ek, no, 4, "the inventory view"),
          wk = Tk ? Math.min(Tk.getUint32(0, !0), ck.kc) : 0;
        wk !== this.len && (this.len = wk, this.version++);
        let ik = 0;
        for (let Gk = 0; Gk < ck.kc; Gk++) {
          const kk = ck.ic + Gk * ck.uc.BYTES,
            ek = null !== Tk && Gk < wk ? ck.uc.item(Tk, kk) : 0;
          if (0 === ek || null === Tk) {
            0 !== this.ids[Gk] && (this.ids[Gk] = 0, this.attrRead[Gk] = -1, this.instances[Gk]++, this.version++);
            continue
          }
          const Ck = ck.uc.amount(Tk, kk),
            Xk = ck.uc.attrVersion(Tk, kk);
          ek === this.ids[Gk] && Ck === this.amounts[Gk] || this.fill(Gk, ek, Ck), Xk !== this.attrRead[Gk] && (this.stale[ik] = Gk, this.staleVersion[ik] = Xk, ik++)
        }
        ik > 0 && this.fetchAttributes(ik)
      }
      fill(kk, ek, Ck) {
        const {
          tables: Xk
        } = this.deps, Sk = ek !== this.ids[kk];
        let Tk = this.facades[kk];
        Tk || (Tk = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[kk] = Tk), Sk && (Tk.name = Xk.nameOfId(ek), Tk.typeObj = Xk.itemType(ek), Tk.attributes = {
          customAttributes: {}
        }, this.attrRead[kk] = -1, this.instances[kk]++), Tk.amount = 0 === Ck ? null : Ck, this.ids[kk] = ek, this.amounts[kk] = Ck, this.version++
      }
      fetchAttributes(kk) {
        const {
          api: ek,
          onError: Ck
        } = this.deps, Xk = ek.memoryView(Uint16Array, ek.scratch(), kk, "item_attributes_batch's slots");
        if (!Xk) return void this.markRead(kk);
        Xk.set(this.stale.subarray(0, kk));
        const Sk = ek.queries.itemAttributesBatch(kk),
          Tk = 4294967295 === Sk ? null : ek.memoryData(ek.scratch(), Sk, 4, "item_attributes_batch's answer");
        if (!Tk) return void this.markRead(kk);
        const wk = new Uint8Array(Tk.buffer, Tk.byteOffset, Sk);
        for (let Gk = 0; Gk + 8 <= Sk;) {
          const kk = Tk.getUint16(Gk, !0),
            ek = Tk.getUint32(Gk + 4, !0),
            Xk = wk.subarray(Gk + 8, Gk + 8 + ek);
          Gk += 8 + (0, Pk.ff)(ek);
          const Sk = this.facades[kk];
          if (Sk && 0 !== this.ids[kk] && 0 !== ek) {
            try {
              Sk.attributes = JSON.parse(Zo.decode(Xk))
            } catch (ik) {
              Ck(ik)
            }
            this.version++
          }
        }
        this.markRead(kk)
      }
      markRead(kk) {
        for (let ek = 0; ek < kk; ek++) this.attrRead[this.stale[ek]] = this.staleVersion[ek]
      }
      swap(kk, ek) {
        return ro(kk) && ro(ek) && this.settle(this.queries().invSwap(kk, ek))
      }
      move(kk, ek, Ck) {
        return ro(kk) && ro(ek) && Mo(Ck) && this.settle(this.queries().invMove(kk, ek, Ck))
      }
      quickMove(kk, ek, Ck, Xk) {
        var Sk, Tk;
        if (!ro(kk) || !ro(ek) || !ro(Ck) || null !== Xk && !Mo(Xk)) return null;
        const wk = this.queries().invQuickMove(kk, ek, Ck, null === Xk ? -1 : Math.min(Xk, fo)),
          ik = wk === ck.gd ? ck.Kb : null !== (Sk = null === (Tk = this.extras()) || void 0 === Tk ? void 0 : Tk[1]) && void 0 !== Sk ? Sk : ck.Kb;
        return this.settle(wk), ik === ck.Kb ? null : ik
      }
      remove(kk, ek, Ck) {
        return ro(kk) && Mo(ek) && this.settle(this.queries().invRemove(kk, ek, Ck ? 1 : 0))
      }
      selectSlot(kk) {
        return ro(kk) && this.settle(this.queries().selectSlot(kk))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(kk, ek, Ck) {
        if (!ro(kk) || !Number.isInteger(ek)) return !1;
        const [Xk, Sk, Tk] = Ck;
        return this.settle(this.queries().invEnchant(kk, ek, Math.floor(Xk), Math.floor(Sk), Math.floor(Tk)))
      }
      craft(kk, ek, Ck) {
        let Xk;
        try {
          Xk = this.deps.tables.getItemId(kk)
        } catch {
          return qo
        }
        if (!ro(ek) || null !== Ck && (Number.isNaN(Ck) || Ck < 0)) return qo;
        const Sk = null === Ck || Ck > fo ? -1 : Math.floor(Ck),
          Tk = this.queries().craft(Xk, ek, Sk);
        let wk = qo;
        const ik = Tk === ck.gd ? null : this.extras();
        if (ik) {
          const [kk, ek, Ck] = ik;
          wk = {
            CG: kk,
            ti: ek === ck.Kb ? null : ek,
            amountAddedToSlot: Ck
          }
        }
        return this.settle(Tk), wk
      }
      salvage(kk, ek, Ck) {
        let Xk;
        try {
          Xk = this.deps.tables.getItemId(ek)
        } catch {
          return !1
        }
        return ro(kk) && Number.isInteger(Ck) && this.settle(this.queries().salvage(kk, Xk, Math.max(Math.min(Ck, fo), -fo)))
      }
      craftingView(kk, ek, Ck) {
        var Xk;
        if (this.stopped) return null;
        const {
          api: Sk,
          onError: Tk
        } = this.deps, wk = kk ? ao.encode(kk) : null;
        if (null !== wk) {
          if (wk.length > 1024) return Tk(new Error(`The crafting station ${kk}'s name is over 1024 bytes`)), null;
          const ek = Sk.memoryView(Uint8Array, Sk.scratch(), wk.length, "crafting_view's station");
          if (!ek) return null;
          ek.set(wk)
        }
        const ik = ro(ek) && ro(Ck),
          Gk = Sk.queries.craftingView(null !== (Xk = null === wk || void 0 === wk ? void 0 : wk.length) && void 0 !== Xk ? Xk : 0, ik ? ek : 0, ik ? Ck : 0);
        return Gk < ck.nb.BYTES ? (Sk.reportCorruption(`crafting_view's answer of ${Gk} bytes`), null) : Sk.memoryData(Sk.scratch(), Gk, 1, "crafting_view's answer")
      }
      queries() {
        var kk, ek;
        return !1 === (null === (kk = (ek = this.deps).beforeOp) || void 0 === kk ? void 0 : kk.call(ek)) ? (this.stopped = !0, bo) : this.deps.api.queries
      }
      extras() {
        const {
          api: kk
        } = this.deps;
        return kk.memoryView(Uint32Array, kk.scratch(), 3, "a sync query's extra words")
      }
      settle(kk) {
        if (kk === ck.fd)(0, To.c)();
        else if (kk !== ck.gd) {
          const ek = this.deps.cmd();
          ek && function(kk, ek, Ck) {
            return (0, To.c)(), (0, ck.Cg)(kk, ek, Ck)
          }(ek, 0, kk) || this.deps.onError(new Error(`Sync op ${kk}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), kk !== ck.gd
      }
    }
    const Lo = 1 / .6,
      zo = [0, 1, 0],
      ho = [0, 0, 0],
      Do = new Uint8Array(0),
      Eo = 1.2 * hC.k.cK,
      so = new TextEncoder,
      Io = [0, 0, 0],
      to = [0, 0, 0],
      Wo = new Map;

    function Ho(kk) {
      let ek = Wo.get(kk);
      return ek || (Wo.size >= 64 && Wo.clear(), ek = so.encode(`{"emitRate":${kk}}`), Wo.set(kk, ek)), ek
    }

    function vo(kk) {
      return Number.isFinite(kk) && kk > 0 ? kk : 0
    }

    function mo(kk, ek) {
      for (let Ck = 0; Ck < 3; Ck++) {
        const Xk = Math.abs(ek[Ck]);
        Io[Ck] = kk[Ck] - Xk, to[Ck] = 2 * Xk
      }
      return Number.isFinite(Io[0] + Io[1] + Io[2] + to[0] + to[1] + to[2])
    }

    function Oo(kk, ek) {
      return "pos1" === kk || "pos2" === kk ? void 0 : ek
    }

    function go(kk, ek, Ck) {
      return kk.length > ck.Hd.MaxOpts ? (Ck(new Error(`${ek}'s particle opts are over ${ck.Hd.MaxOpts} bytes of JSON`)), null) : kk
    }
    const No = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Bo {
      constructor(kk) {
        this.deps = kk, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(kk, ek) {
        var Ck;
        const Xk = this.sink(),
          Sk = null !== (Ck = ek.half) && void 0 !== Ck ? Ck : ho;
        if (!Xk || this.live >= ck.Hd.MaxLiveKeys || this.nextKey > ck.Hd.MaxKey || !mo(ek.pos, Sk)) return No;
        const Tk = this.nextKey,
          wk = go(function(kk) {
            var ek, Ck, Xk;
            const Sk = JSON.stringify({
              texture: "string" === typeof kk.texture ? kk.texture : "smokePuff",
              capacity: kk.capacity,
              minLifeTime: kk.minLifeTime,
              maxLifeTime: kk.maxLifeTime,
              minSize: kk.minSize,
              maxSize: kk.maxSize,
              minEmitPower: kk.minEmitPower,
              maxEmitPower: kk.maxEmitPower,
              emitRate: vo(kk.emitRate),
              gravity: null !== (ek = kk.gravity) && void 0 !== ek ? ek : ho,
              dir1: null !== (Ck = kk.dir1) && void 0 !== Ck ? Ck : zo,
              dir2: null !== (Xk = kk.dir2) && void 0 !== Xk ? Xk : zo,
              colorGradients: kk.colorGradients,
              blendMode: kk.blendMode,
              shrinkFrom: kk.shrinkFrom
            });
            return so.encode(Sk)
          }(kk), "createParticles", this.deps.onError),
          ik = kk.isLocal ? ck.Hd.Local : 0;
        return wk && (0, ck.tf)(Xk, 0, Tk, 0, ck.Hd.PresetNone, ik, Io, to, wk) ? (this.nextKey++, this.live++, this.started = !0, new Fo(this, this.session, Tk, kk, Sk)) : No
      }
      playEffect(kk) {
        const ek = this.sink(),
          {
            pos1: Ck,
            pos2: Xk
          } = kk;
        if (!ek || !Ck || !Xk) return;
        for (let Tk = 0; Tk < 3; Tk++) Io[Tk] = Math.min(Ck[Tk], Xk[Tk]), to[Tk] = Math.abs(Xk[Tk] - Ck[Tk]);
        if (!Number.isFinite(Io[0] + Io[1] + Io[2] + to[0] + to[1] + to[2])) return;
        const Sk = go(so.encode(JSON.stringify(kk, Oo)), "playParticleEffect", this.deps.onError);
        Sk && (0, ck.lf)(ek, 0, 0, ck.Hd.PresetNone, ck.Hd.HasBox, 0, Io, to, Sk)
      }
      burstPreset(kk, ek, Ck) {
        const Xk = this.sink(),
          Sk = Math.min(Math.floor(Ck), ck.Hd.MaxBurst);
        if (!Xk || !Object.hasOwn(ck.Zb, kk) || !(Sk > 0)) return;
        const Tk = Eo;
        for (let wk = 0; wk < 3; wk++) Io[wk] = ek[wk] - Tk / 2, to[wk] = Tk;
        Number.isFinite(Io[0] + Io[1] + Io[2]) && (0, ck.lf)(Xk, 0, 0, ck.Zb[kk], ck.Hd.HasBox, Sk, Io, to, Do)
      }
      sessionEnded() {
        this.session++;
        const kk = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !kk || (0, ck.wf)(kk, 0)
      }
      isSession(kk) {
        return kk === this.session
      }
      sinkFor(kk) {
        return this.isSession(kk) ? this.deps.cmd() : null
      }
      stop(kk, ek) {
        const Ck = this.sinkFor(kk);
        Ck && (0, ck.yf)(Ck, 0, ek) && this.live--
      }
    }
    class Fo {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.owner = kk, this.session = ek, this.key = Ck, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Sk[0]), Math.abs(Sk[1]), Math.abs(Sk[2])], this.rate = vo(Xk.emitRate), this.emitted = this.rate > 0;
        const Tk = Xk.maxLifeTime * Lo * 1e3 + 250;
        this.stopDelayMs = Tk >= 0 ? Math.min(Tk, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(kk, ek) {
        const Ck = this.sink();
        if (Ck) {
          if (ek)
            for (let kk = 0; kk < 3; kk++) this.half[kk] = Math.abs(ek[kk]);
          mo(kk, this.half) && (0, ck.Cf)(Ck, 0, this.key, ck.Hd.HasBox, Io, to, Do)
        }
      }
      setEmitRate(kk) {
        const ek = this.sink(),
          Ck = vo(kk);
        ek && Ck !== this.rate && (0, ck.Cf)(ek, 0, this.key, 0, ho, ho, Ho(Ck)) && (this.rate = Ck, this.emitted ||= Ck > 0)
      }
      emit(kk) {
        const ek = this.sink(),
          Ck = Math.min(Math.floor(kk), ck.Hd.MaxBurst);
        ek && Ck > 0 && (0, ck.lf)(ek, 0, this.key, ck.Hd.PresetNone, 0, Ck, ho, ho, Do) && (this.emitted = !0)
      }
      emitPoints(kk, ek, Ck) {
        const Xk = this.sink(),
          Sk = Math.min(Math.floor(Ck), ck.Hd.MaxPoints, Math.floor(ek.length / 4));
        if (!Xk || !(Sk > 0) || !Number.isFinite(kk[0] + kk[1] + kk[2])) return;
        const Tk = new Uint8Array(ek.buffer, ek.byteOffset, Sk * ck.Hd.PointBytes);
        (0, ck.pf)(Xk, 0, this.key, Sk, kk, Tk) && (this.emitted = !0)
      }
      setDirections(kk, ek) {
        const Ck = this.sink();
        if (!Ck || !Number.isFinite(kk[0] + kk[1] + kk[2] + ek[0] + ek[1] + ek[2])) return;
        const Xk = so.encode(JSON.stringify({
          dir1: [kk[0], kk[1], kk[2]],
          dir2: [ek[0], ek[1], ek[2]]
        }));
        (0, ck.Cf)(Ck, 0, this.key, 0, ho, ho, Xk)
      }
      stop() {
        const kk = this.sink();
        this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, ck.Cf)(kk, 0, this.key, 0, ho, ho, Ho(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const kT = Qk.m,
      eT = new TextDecoder;

    function CT(kk, ek) {
      const {
        serverIds: Ck,
        kinds: Xk
      } = kk;
      let Sk = 0;
      for (let Tk = 0; Tk < Ck.length; Tk++) {
        const kk = Ck[Tk];
        if (kk !== ck.$c && !nk(Xk[Tk])) {
          if (Sk === ek.length) {
            const kk = new Int32Array(Math.max(64, 2 * Sk));
            kk.set(ek), ek = kk
          }
          ek[Sk++] = kk
        }
      }
      return {
        ids: ek,
        count: Sk
      }
    }

    function XT(kk, ek) {
      return kk.length >= ek ? kk : new Int32Array(Math.max(ek, 2 * kk.length))
    }

    function ST(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < Ck; Sk += 4096) {
        const Tk = Math.min(4096, Ck - Sk),
          wk = kk.memoryView(Int32Array, kk.scratch(), Tk, "entity_info_batch's ids");
        if (!wk) return !1;
        wk.set(ek.subarray(Sk, Sk + Tk));
        const ik = kk.queries.entityInfoBatch(Tk),
          Gk = 4294967295 === ik ? null : kk.memoryData(kk.scratch(), ik, 4, "entity_info_batch's records");
        if (!Gk) return !1;
        for (let kk = 0; kk + ck.Qb.BYTES <= ik;) {
          const ek = ck.Qb.len(Gk, kk);
          Xk(ck.Qb.serverId(Gk, kk), oT(Gk, kk, ek)), kk += ck.Qb.BYTES + (0, Pk.ff)(ek)
        }
      }
      return !0
    }

    function oT(kk, ek, Ck) {
      var Xk, Sk, Tk;
      const wk = ck.Qb.kind(kk, ek),
        ik = 0 === wk ? null : fk(wk);
      if (null === ik) return null;
      const Gk = ck.Qb.variation(kk, ek),
        Vk = ck.Qb.pose(kk, ek),
        Yk = ck.Qb.meta(kk, ek),
        dk = ck.Qb.mesh(kk, ek),
        uk = 0 !== (ck.Qb.flags(kk, ek) & ck.Nb.HasOpts),
        Kk = kT[ik];
      return Object.freeze({
        type: ik,
        variation: Gk === ck.ed ? void 0 : null !== (Xk = null !== (Sk = null === Kk || void 0 === Kk ? void 0 : Kk[Gk]) && void 0 !== Sk ? Sk : null === Kk || void 0 === Kk ? void 0 : Kk[0]) && void 0 !== Xk ? Xk : "default",
        pose: Vk === ck.gc ? void 0 : null !== (Tk = ck.Ib[Vk]) && void 0 !== Tk ? Tk : ck.Ib[0],
        metaInfo: Yk === ck.gc ? void 0 : ck.Oc[Yk],
        meshKind: dk === ck.gc ? void 0 : ck.Lc[dk],
        meshOpts: uk ? eT.decode(new Uint8Array(kk.buffer, kk.byteOffset + ek + ck.Qb.BYTES, Ck)) : void 0
      })
    }
    const TT = 1,
      wT = 2;
    class iT {
      constructor(kk) {
        this.deps = kk, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(kk, ek) {
        this.wanted = ek ? this.wanted | kk : this.wanted & ~kk;
        const Ck = 0 !== this.wanted;
        if (Ck === this.held) return;
        const Xk = this.deps.cmd();
        null !== Xk ? (0, ck.Kg)(Xk, 0, Ck ? 1 : 0) ? (this.held = Ck, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class GT {
      constructor(kk) {
        this.deps = kk, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(kk) {
        var ek;
        return this.complete || this.fill(), null !== (ek = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== ek ? ek : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(kk) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const kk = new Int32Array(2 * this.pending.length);
            kk.set(this.pending), this.pending = kk
          }
          this.pending[this.pendingCount++] = kk
        }
      }
      removed(kk) {
        this.entries.size > 0 && this.entries.delete(String(kk))
      }
      refresh() {
        const kk = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (kk > 0 && this.complete) {
          const {
            api: ek
          } = this.deps;
          let Ck = 0;
          const Xk = this.ids = XT(this.ids, kk);
          for (let Sk = 0; Sk < kk; Sk++) {
            const kk = this.pending[Sk],
              Tk = ek.indexById.get(kk);
            void 0 === Tk || nk(ek.kinds[Tk]) ? this.entries.delete(String(kk)) : Xk[Ck++] = kk
          }
          Ck > 0 && !this.batch(Xk, Ck) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(TT, !1)
      }
      fill() {
        const {
          api: kk
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: kk
          } = this.deps, ek = kk.on;
          kk.want(TT, !0), !ek && kk.on && (this.refill = this.midFrame)
        }
        const {
          ids: ek,
          count: Ck
        } = CT(kk, this.ids);
        this.ids = ek, Ck > 0 && !this.batch(ek, Ck) && (this.refill = !0)
      }
      batch(kk, ek) {
        return ST(this.deps.api, kk, ek, ((kk, ek) => {
          null === ek ? this.entries.delete(String(kk)) : this.entries.set(String(kk), ek)
        }))
      }
    }
    var VT = Ck(8612);

    function YT(kk) {
      if ("message" !== kk.type || kk.Qw !== VT.Wc.NewClientOptions || kk.payloadKind !== Pk.Qc.Msgpack) return null;
      const ek = (0, nC.c)(kk.payload);
      if (null === ek || "object" !== typeof ek || Array.isArray(ek)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ek
    }
    var dT = Ck(758),
      uT = Ck(1817),
      KT = Ck(43088);

    function QT(kk, ek, Ck, Xk, Tk, wk, ik) {
      var Vk, Yk, dk;
      switch (kk) {
        case ck.he.ToggleMenu: {
          var uk;
          const kk = null !== (uk = ck.K[ek]) && void 0 !== uk ? uk : null;
          Tk.blockScreen = null === kk ? null : {
            pos: Ck,
            menu: "inventory",
            opt: kk
          }, Sk.g.toggleDialog("inventory", kk);
          break
        }
        case ck.he.EditBoard:
          Gk.k.Xd("EditBoard", {
            pos: 0 === ek ? null : Ck
          });
          break;
        case ck.he.EditCodeBlock:
        case ck.he.ViewCodeBlock:
          Gk.k.Xd("EditCodeBlock", {
            pos: Ck,
            canChangePos: kk === ck.he.EditCodeBlock,
            source: "code_block"
          });
          break;
        case ck.he.EditCustomLobbyBlock:
          Gk.k.Xd("EditCustomLobbyBlock", {
            pos: Ck
          });
          break;
        case ck.he.OpenIronChest:
          Tk.blockScreen = {
            pos: Ck,
            menu: "ironChestPasskeyInput",
            opt: null
          }, Gk.k.Xd("OpenIronChest", {
            pos: Ck
          });
          break;
        case ck.he.EditNameTag:
          Gk.k.Xd("EditNameTag", null !== (Vk = null === (Yk = Tk.held()) || void 0 === Yk || null === (dk = Yk.attributes.customAttributes) || void 0 === dk ? void 0 : dk.text) && void 0 !== Vk ? Vk : "");
          break;
        case ck.he.EditBook: {
          var Kk, Qk, Jk;
          const kk = null === (Kk = Tk.held()) || void 0 === Kk ? void 0 : Kk.attributes;
          Gk.k.Xd("EditBook", {
            pages: (0, dT.R)(null === kk || void 0 === kk || null === (Qk = kk.customAttributes) || void 0 === Qk ? void 0 : Qk.pages),
            title: null !== (Jk = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== Jk ? Jk : "Title",
            isPublished: !(null === kk || void 0 === kk || !kk.customDescription)
          });
          break
        }
        case ck.he.CantChangeBlock:
          0 === ek && (0, uT.j)(),
            function(kk, ek) {
              const Ck = ek.getClientOption("cantChangeError"),
                Xk = ek.getClientOption(kk ? "cantBuildError" : "cantBreakError"),
                Sk = kk ? Ck : Xk;
              (ek.getClientOption("canChange") || Sk || "You cannot modify this block" !== Ck) && Gk.k.Xd("showBottomMessage", {
                message: Xk || Ck,
                type: "Error"
              })
            }(1 === ek, wk);
          break;
        case ck.he.MiddleBarStart:
          Gk.k.Xd("middleScreenBarInitiate", {
            duration: Xk,
            IT: 1 === Ck[0],
            horizBarRemOffset: ek
          });
          break;
        case ck.he.MiddleBarStop:
          Gk.k.Xd("middleScreenBarRemove");
          break;
        case ck.he.Hitmarker:
          Gk.k.Xd("localGunHitmarker", {
            Oo: 1 === ek
          });
          break;
        case ck.he.ShotsLeft:
          Gk.k.Xd("localPlayerNewShotsLeft", Xk);
          break;
        case ck.he.AimingOverlay:
          Gk.k.Xd("aimingOverlay", 3 === (3 & ek) ? "sniper" : "none");
          break;
        case ck.he.BottomMessage:
          Gk.k.Xd("showBottomMessage", JSON.parse(ik()));
          break;
        case ck.he.Crosshair:
          Tk.inaccuracy = (0, fC.c)(Xk), (0, KT.c)().crosshairAccuracy(Tk.inaccuracy);
          break;
        case ck.he.ChargeStage:
          break;
        case ck.he.EmoteWheelClose:
          Gk.k.Xd("requestEmoteWheelClose");
          break;
        case ck.he.BlockMined:
          Gk.k.Xd("localBlockMined");
          break;
        default:
          throw new xk.d(`UiEvent of no kind: what ${kk}`)
      }
    }

    function JT(kk, ek) {
      var Ck;
      ek || (ek = {});
      const Xk = null !== (Ck = ek.customAttributes) && void 0 !== Ck ? Ck : {};
      var Sk, Tk, wk;
      "Gun" === (null === kk || void 0 === kk ? void 0 : kk.type) && (Xk.shotsLeft = null !== (Sk = null !== (Tk = Xk.shotsLeft) && void 0 !== Tk ? Tk : null === (wk = Xk.gunStats) || void 0 === wk ? void 0 : wk.clipSize) && void 0 !== Sk ? Sk : kk.clipSize);
      if (Xk.enchantmentTier && (Xk.enchantmentTier = Xk.enchantmentTier.toString()), Xk.enchantments)
        for (const dk in Xk.enchantments) {
          const kk = Xk.enchantments[dk];
          if ("number" !== typeof kk) {
            const ek = parseInt(kk);
            isNaN(ek) || ek < 0 ? Xk.enchantments[dk] = void 0 : Xk.enchantments[dk] = ek > 1e9 ? 1e9 : ek
          }
        }
      if (Xk.enchantmentData)
        for (const dk in Xk.enchantmentData) {
          const kk = Xk.enchantmentData[dk];
          if (!kk) continue;
          if ("object" !== typeof kk) {
            Xk.enchantmentData[dk] = void 0;
            continue
          }
          const ek = kk.icon,
            Ck = kk.description;
          var ik, Gk, Vk, Yk;
          if ("string" !== typeof ek) Xk.enchantmentData[dk].icon = null !== (ik = null === ek || void 0 === ek || null === (Gk = ek.toString) || void 0 === Gk ? void 0 : Gk.call(ek)) && void 0 !== ik ? ik : void 0;
          if ("string" !== typeof Ck) Xk.enchantmentData[dk].description = null !== (Vk = null === Ck || void 0 === Ck || null === (Yk = Ck.toString) || void 0 === Yk ? void 0 : Yk.call(Ck)) && void 0 !== Vk ? Vk : void 0
        }
      return ek.customAttributes = Xk, ek
    }
    var PT = Ck(40101),
      xT = Ck(2797),
      cT = Ck(43151),
      AT = Ck(40128),
      yT = Ck(8602);
    const UT = 10,
      RT = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      lT = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      pT = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function nT(kk, ek) {
      let Ck, Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Tk = () => (Ck = (0, xT.i)(Ck, ek()), Ck);
      return {
        current: Tk,
        watch(ek) {
          const Ck = () => {
              ek(Tk())
            },
            wk = [kk.watch(Ck)];
          return null !== Xk && wk.push((0, xT.k)((kk => {
            kk.some(Xk) && Ck()
          }))), null !== Sk && wk.push(Sk(Ck)), () => {
            for (const kk of wk) kk()
          }
        }
      }
    }

    function fT(kk) {
      return kk && {
        name: kk.name,
        amount: kk.amount,
        attributes: kk.attributes
      }
    }
    const ZT = new WeakMap;

    function aT(kk) {
      let ek = ZT.get(kk);
      return void 0 === ek && (ek = (0, AT.creativeItemIds)().map((ek => ({
        name: kk.nameOfId(ek),
        amount: kk.isStackableId(ek) ? 1 : null,
        attributes: JT("Gun" === (0, AT.itemTypeOf)(ek) ? {
          type: "Gun",
          clipSize: (0, AT.clipSizeOf)(ek)
        } : void 0)
      }))), ZT.set(kk, ek)), ek
    }

    function qT(kk, ek, Ck, Xk) {
      const Sk = ek => (kk.flush(Xk), ek),
        Tk = Ck => {
          var Xk, Sk, Tk, wk, ik, Gk, Vk;
          const Yk = kk.slot(Ck);
          if (!Yk) return null;
          const {
            rootName: dk,
            metaStr: uk
          } = ek.getMetaInfo(Yk.name);
          return {
            name: Yk.name,
            amount: Yk.amount,
            attributes: Yk.attributes,
            instance: kk.instance(Ck),
            displayName: null !== (Xk = Yk.attributes.customDisplayName) && void 0 !== Xk ? Xk : ek.getDisplayName(dk),
            requiresAmmo: "RequiresAmmo" === uk,
            clipSize: null !== (Sk = null !== (Tk = null === (wk = Yk.attributes.customAttributes) || void 0 === wk || null === (ik = wk.gunStats) || void 0 === ik ? void 0 : ik.clipSize) && void 0 !== Tk ? Tk : null === (Gk = ek.getGunStats(dk)) || void 0 === Gk ? void 0 : Gk.clipSize) && void 0 !== Sk ? Sk : null === (Vk = Yk.typeObj) || void 0 === Vk ? void 0 : Vk.clipSize
          }
        },
        wk = function(kk, ek) {
          let Ck = null,
            Xk = {
              focus: null,
              recipes: [],
              detail: null
            },
            Sk = -1,
            Tk = !1;
          const wk = new Set;
          return {
            read() {
              var wk, ik, Gk;
              if (null === Ck) return null !== Xk.focus && (Xk = {
                ...Xk,
                focus: null
              }), Xk;
              const Vk = Sk === kk.changes;
              if (Xk.focus === Ck && Vk) return Xk;
              const Yk = Vk && Tk && (null === (wk = Xk.focus) || void 0 === wk ? void 0 : wk.station) === Ck.station ? Xk.recipes : null;
              if (Sk = kk.changes, 0 === kk.length) return Xk = {
                focus: Ck,
                recipes: [],
                detail: null
              }, Xk;
              let dk = 0;
              if (null !== Ck.recipe) try {
                dk = ek.getItemId(Ck.recipe.name)
              } catch {}
              const uk = kk.craftingView(Ck.station, dk, null !== (ik = null === (Gk = Ck.recipe) || void 0 === Gk ? void 0 : Gk.eG) && void 0 !== ik ? ik : 0);
              return Tk = null !== uk, Xk = null === uk ? {
                focus: Ck,
                recipes: [],
                detail: null
              } : function(kk, ek, Ck, Xk) {
                const Sk = null === Xk ? function(kk, ek) {
                    let Ck = ck.nb.BYTES;
                    const Xk = [];
                    for (let Sk = ck.nb.recipes(kk, 0); Sk > 0; Sk--) {
                      const Sk = ck.eb.flags(kk, Ck),
                        Tk = {
                          name: ek.nameOfId(ck.eb.item(kk, Ck)),
                          eG: ck.eb.recipe(kk, Ck),
                          requires: [],
                          produces: ck.eb.produces(kk, Ck),
                          haveIngredients: 0 !== (Sk & ck.db.HaveIngredients),
                          listed: 0 !== (Sk & ck.db.Listed)
                        };
                      Ck = LT(kk, Ck, ((Ck, Xk, Sk) => {
                        Tk.requires.push({
                          items: MT(kk, Xk, Ck, ek),
                          amt: Sk
                        })
                      })), Xk.push(Tk)
                    }
                    return {
                      recipes: Xk,
                      at: Ck
                    }
                  }(kk, ek) : {
                    recipes: Xk,
                    at: jT(kk)
                  },
                  {
                    recipes: Tk
                  } = Sk;
                let {
                  at: wk
                } = Sk;
                const ik = ck.nb.flags(kk, 0);
                if (null === Ck.recipe || 0 === (ik & ck.lb.Detail)) return {
                  focus: Ck,
                  recipes: Tk,
                  detail: null
                };
                const Gk = {},
                  Vk = {};
                for (let uk = ck.nb.ingredients(kk, 0); uk > 0; uk--) {
                  const Ck = ck.$.item(kk, wk),
                    Xk = ck.$.from(kk, wk),
                    Sk = ck.$.amount(kk, wk);
                  wk += ck.$.BYTES;
                  const Tk = Xk === ck.H ? null : MT(kk, wk, Xk, ek);
                  if (null !== Tk && (wk += 2 * Xk), 0 === Ck) continue;
                  const ik = ek.nameOfId(Ck);
                  Gk[ik] = Sk, null !== Tk && (Vk[ik] = Tk)
                }
                const {
                  name: Yk,
                  eG: dk
                } = Ck.recipe;
                return {
                  focus: Ck,
                  recipes: Tk,
                  detail: {
                    name: Yk,
                    eG: dk,
                    craftAllTimes: ck.nb.craftAllTimes(kk, 0),
                    roomForOne: 0 !== (ik & ck.lb.RoomForOne),
                    resultStackable: Boolean(ek.getItemStat(Yk, "stackable")),
                    amounts: Gk,
                    ingredientsCraftedFrom: Vk
                  }
                }
              }(uk, ek, Ck, Yk), Xk
            },
            setFocus(kk) {
              Ck = kk;
              for (const ek of [...wk]) ek()
            },
            watchFocus: kk => (wk.add(kk), () => {
              wk.delete(kk)
            })
          }
        }(kk, ek);
      return {
        states: {
          inventory: nT(kk, (() => {
            const Ck = kk.length;
            if (0 === Ck) return RT;
            const Xk = [];
            for (let ek = 0; ek < ck.qd; ek++) Xk.push(fT(kk.slot(ek)));
            const Sk = kk.slotIcon,
              Tk = Xk[kk.selectedSlot];
            0 !== Sk && Tk && (Xk[kk.selectedSlot] = {
              ...Tk,
              icon: ek.nameOfId(Sk)
            });
            const wk = (0, Mk.g)((kk => ek.getClientOption(kk)));
            let ik = [],
              Gk = null;
            if (Ck > ck.qd) {
              for (let ek = ck.qd; ek < Ck; ek++) ik.push(fT(kk.slot(ek)));
              Gk = {
                type: null,
                pos: [...kk.CT],
                numSlots: Ck - ck.qd,
                ironChest: null
              }
            } else wk && (ik = aT(ek));
            return {
              player: Xk,
              chestOrCreative: ik,
              chest: Gk,
              creative: wk,
              selectedSlot: kk.selectedSlot,
              freeSlots: kk.freeSlots()
            }
          }), (0, xT.g)(...Mk.d)),
          hotbar: nT(kk, (() => {
            if (0 === kk.length) return lT;
            const ek = [];
            for (let kk = 0; kk < UT; kk++) ek.push(Tk(kk));
            return {
              items: ek,
              ammo: kk.amountOf("Ammo"),
              selectedSlot: kk.selectedSlot
            }
          }), (0, xT.f)("DisplayName", "GunStats")),
          crafting: nT(kk, wk.read, null, wk.watchFocus),
          heldItemAim: nT(kk, (() => {
            var Xk;
            if (!Ck()) return pT;
            const Sk = null === (Xk = kk.held()) || void 0 === Xk ? void 0 : Xk.typeObj,
              Tk = "Gun" === (null === Sk || void 0 === Sk ? void 0 : Sk.type),
              wk = void 0 !== Sk && void 0 !== ek.getItemStat(Sk.name, "dashImpulse");
            return {
              gun: Tk,
              aimable: Tk || !0 === (null === Sk || void 0 === Sk ? void 0 : Sk.showsAimingUi),
              chargeName: "Chargeable" === (null === Sk || void 0 === Sk ? void 0 : Sk.type) ? Sk.name : null,
              dashName: wk ? Sk.name : null
            }
          }), null, (kk => function(kk, ek) {
            let Ck = kk();
            return (0, yT.w)((() => {
              const Xk = kk();
              Xk !== Ck && (Ck = Xk, ek(Xk))
            }))
          }(Ck, kk)))
        },
        events: {
          hotbarSlotRequested: (0, xT.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, xT.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, xT.b)("numkeyPressed"),
          inventoryDropRequested: (0, xT.b)("DropInvenItem"),
          chestToggled: (0, xT.b)("chestToggleFromServer"),
          chestRefreshed: (0, xT.b)("chestRefreshedFromServer", rT),
          inventorySynced: (0, xT.b)("syncedInvenFromServer", rT),
          enchantingTableOpened: (0, xT.b)("enchantingTable", (kk => {
            let {
              position: Ck,
              Ei: Xk
            } = kk;
            return {
              position: [...Ck],
              blockName: ek.getMetaInfo(Xk).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ek) {
            kk.selectSlot(ek), kk.flush(Xk)
          },
          removeInventoryItem(ek) {
            let {
              slot: Ck,
              amount: Xk,
              drop: Tk
            } = ek;
            return Sk(kk.remove(Ck, Xk, Tk))
          },
          swapInventorySlots(ek) {
            let {
              a: Ck,
              b: Xk
            } = ek;
            return Sk(kk.swap(Ck, Xk))
          },
          moveInventoryItem(ek) {
            let {
              from: Ck,
              to: Xk,
              amount: Tk
            } = ek;
            return Sk(kk.move(Ck, Xk, Tk))
          },
          quickMoveInventoryItem(ek) {
            let {
              slot: Ck,
              start: Xk,
              end: Tk,
              amount: wk
            } = ek;
            return Sk(kk.quickMove(Ck, Xk, Tk, wk))
          },
          closeChest() {
            kk.closeChest(), kk.flush(Xk), Gk.k.Xd("chestClosedByPlayer")
          },
          focusCrafting(kk) {
            wk.setFocus(kk)
          },
          craftRecipe(ek) {
            let {
              name: Ck,
              eG: Xk,
              times: Tk
            } = ek;
            return Sk(kk.craft(Ck, Xk, Tk))
          },
          salvageItem(ek) {
            let {
              slot: Ck,
              name: Xk,
              amount: Tk
            } = ek;
            return Sk(kk.salvage(Ck, Xk, Tk))
          },
          enchantItem(ek) {
            let {
              slot: Ck,
              level: Xk,
              tablePos: Sk
            } = ek;
            kk.enchant(Ck, Xk, Sk)
          }
        },
        queries: {
          enchantingOffer(Ck) {
            let {
              slot: Xk,
              blockName: Sk
            } = Ck;
            return function(kk, ek, Ck, Xk) {
              const Sk = kk.slot(Ck);
              if (!Sk || !ek.getClientOption("canCraft") || !(0, PT.n)(Xk) || (0, PT.k)(Sk.attributes)) return bT;
              const Tk = (0, AT.enchantmentPerksOf)(ek.getItemId(Sk.name));
              if (0 === Tk.length) return bT;
              const wk = [];
              for (let ik = 0; ik < cT.h; ik++) {
                const {
                  commonProb: kk,
                  uncommonProb: ek,
                  rareProb: Ck,
                  epicProb: Sk,
                  legendaryProb: Tk,
                  level: Gk
                } = (0, PT.b)(Xk, ik);
                wk.push({
                  level: Gk,
                  odds: [kk, ek, Ck, Sk, Tk].map((kk => 100 * kk))
                })
              }
              return {
                perks: [...Tk],
                options: wk
              }
            }(kk, ek, Xk, Sk)
          }
        }
      }
    }
    const bT = Object.freeze({
      perks: [],
      options: []
    });

    function rT() {
      return null
    }

    function MT(kk, ek, Ck, Xk) {
      const Sk = [];
      for (let Tk = 0; Tk < Ck; Tk++) {
        const Ck = kk.getUint16(ek + 2 * Tk, !0);
        0 !== Ck && Sk.push(Xk.nameOfId(Ck))
      }
      return Sk
    }

    function jT(kk) {
      let ek = ck.nb.BYTES;
      for (let Ck = ck.nb.recipes(kk, 0); Ck > 0; Ck--) ek = LT(kk, ek);
      return ek
    }

    function LT(kk, ek, Ck) {
      let Xk = ck.eb.requires(kk, ek);
      for (ek += ck.eb.BYTES; Xk > 0; Xk--) {
        const Xk = ck.hb.items(kk, ek);
        null === Ck || void 0 === Ck || Ck(Xk, ek + ck.hb.BYTES, ck.hb.amount(kk, ek)), ek += ck.hb.BYTES + 2 * Xk
      }
      return ek
    }
    class zT {
      constructor(kk) {
        this.api = kk, this.positions = new Map, this.targeted = {
          jH: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          iL: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(kk) {
        let ek = this.positions.get(kk);
        return ek || (this.api.checkValid(kk) || this.api.isLocal(kk) ? (ek = [NaN, NaN, NaN], this.api.readPosition(kk, ek), this.positions.set(kk, ek), ek) : null)
      }
      iH() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ek, Ck] of this.positions) this.api.readPosition(ek, Ck) || this.api.checkValid(ek) || this.api.isLocal(ek) || this.positions.delete(ek);
        const kk = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (ck.u.playerFlags(kk, 0) & ck.Id.Breaking) && ck.u.breakingProgress(kk, 0) >= 0, this.isBreaking)
          for (let ek = 0; ek < 3; ek++) this.breaking[ek] = ck.u.breakingPos(kk, 0, ek)
      }
      refreshTarget() {
        const kk = this.api.apiView,
          ek = ck.u.targetBlockId(kk, 0);
        if (this.hasTarget = ek !== ck.cd, this.hasTarget) {
          const Ck = this.targeted;
          Ck.jH = ek;
          for (let ek = 0; ek < 3; ek++) Ck.position[ek] = ck.u.targetBlock(kk, 0, ek), Ck.normal[ek] = ck.u.targetNormal(kk, 0, ek), Ck.iL[ek] = ck.u.targetAdjacent(kk, 0, ek)
        }
      }
      despawned(kk) {
        const ek = this.positions.get(kk);
        ek && !this.api.isLocal(kk) && (ek.fill(NaN), this.positions.delete(kk))
      }
    }
    var hT = Ck(44680),
      DT = Ck(44657),
      ET = Ck(42797),
      sT = Ck(39850);
    const IT = 1,
      tT = 2;
    class WT {
      constructor() {
        this.game = new sT.e, this.client = new sT.e, this.held = 0, this.movesFly = null
      }
      setGame(kk) {
        if (null === kk || "object" !== typeof kk) return !1;
        const {
          key: ek,
          value: Ck
        } = kk;
        return "string" === typeof ek && (this.game.setBooleanType(ek, Boolean(Ck)), !0)
      }
      setClient(kk, ek) {
        this.client.setBooleanType(kk, ek)
      }
      clearGame() {
        this.game = new sT.e, this.movesFly = null
      }
      setMovesFly(kk) {
        this.movesFly = kk
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? IT : 0) | (this.client._getTotalBooleanVal() ? tT : 0)
      }
      write(kk) {
        const ek = this.perms(),
          {
            movesFly: Ck
          } = this;
        if (ek === this.held && null === Ck) return !0;
        let Xk = ck.Ub.Keep;
        return null !== Ck && (Xk = Ck ? ck.Ub.On : ck.Ub.Off), !(!kk || !(0, ck.Ee)(kk, 0, Xk, ek, Ck ? 1 : 0)) && (this.held = ek, this.movesFly = null, !0)
      }
    }
    var HT = Ck(44913);
    class vT {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = kk, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Vk.b,
          get y() {
            return ek()
          }
        }
      }
      get hasView() {
        const kk = this.api.apiView,
          ek = ck.u.viewProj;
        return 0 !== ek(kk, 0, 3) || 0 !== ek(kk, 0, 7) || 0 !== ek(kk, 0, 11) || 0 !== ek(kk, 0, 15)
      }
      get cameraPosition() {
        const kk = this.api.apiView,
          {
            eye: ek
          } = this;
        for (let Ck = 0; Ck < 3; Ck++) ek[Ck] = ck.u.eye(kk, 0, Ck);
        return ek
      }
      get cameraDirection() {
        const kk = this.api.apiView,
          ek = ck.u.viewProj,
          Ck = ek(kk, 0, 3),
          Xk = ek(kk, 0, 7),
          Sk = ek(kk, 0, 11),
          Tk = Math.hypot(Ck, Xk, Sk),
          {
            forward: wk
          } = this;
        return Tk > 0 && (wk[0] = Ck / Tk, wk[1] = Xk / Tk, wk[2] = Sk / Tk), wk
      }
      get cameraHeading() {
        return ck.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return ck.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return ck.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return ck.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(kk) {
        return this.screenPos(kk, !0)
      }
      screenPos(kk, ek) {
        this.clip(kk, ek);
        const {
          clipX: Ck,
          clipY: Xk,
          clipW: Sk
        } = this;
        if (Sk > 0) {
          const kk = Ck / Sk * 50,
            ek = -Xk / Sk * 50;
          return Math.abs(kk) <= this.screenBandPct.x && Math.abs(ek) <= this.screenBandPct.y ? {
            x: 50 + kk,
            y: 50 + ek
          } : this.clampToBand(kk, ek)
        }
        const Tk = this.cameraPosition,
          wk = Math.hypot(kk[0] - Tk[0], kk[1] - Tk[1], kk[2] - Tk[2]),
          ik = this.api.apiView,
          Gk = ck.u.viewProj,
          Vk = wk > 0 ? Ck / wk : 0,
          Yk = wk > 0 ? -Xk / wk : 0,
          dk = Math.hypot(Gk(ik, 0, 1), Gk(ik, 0, 5), Gk(ik, 0, 9)),
          uk = Vk / Math.hypot(Gk(ik, 0, 0), Gk(ik, 0, 4), Gk(ik, 0, 8)),
          Kk = Yk / dk,
          Qk = !(Math.abs(uk) >= .001 || Math.abs(Kk) >= .001);
        return this.clampToBand(Vk, Qk ? -(dk || 1) : Yk)
      }
      projectDirectionToScreenPos(kk) {
        if (!this.hasView) return;
        const ek = this.cameraPosition,
          Ck = this.along;
        for (let Xk = 0; Xk < 3; Xk++) Ck[Xk] = ek[Xk] + 10 * kk[Xk];
        return this.screenPos(Ck, !1)
      }
      projectWorldPosToViewport(kk) {
        this.clip(kk, !0);
        const {
          clipX: ek,
          clipY: Ck,
          clipW: Xk
        } = this;
        return Xk > 0 ? {
          x: 50 + ek / Xk * 50,
          y: 50 - Ck / Xk * 50
        } : null
      }
      clip(kk, ek) {
        ek && (0, HT.e)();
        const Ck = this.api.apiView,
          Xk = kk[0] - ck.u.origin(Ck, 0, 0),
          Sk = kk[1] - ck.u.origin(Ck, 0, 1),
          Tk = kk[2] - ck.u.origin(Ck, 0, 2),
          wk = ck.u.viewProj;
        this.clipX = wk(Ck, 0, 0) * Xk + wk(Ck, 0, 4) * Sk + wk(Ck, 0, 8) * Tk + wk(Ck, 0, 12), this.clipY = wk(Ck, 0, 1) * Xk + wk(Ck, 0, 5) * Sk + wk(Ck, 0, 9) * Tk + wk(Ck, 0, 13), this.clipW = wk(Ck, 0, 3) * Xk + wk(Ck, 0, 7) * Sk + wk(Ck, 0, 11) * Tk + wk(Ck, 0, 15)
      }
      clampToBand(kk, ek) {
        return (0, Vk.f)(kk, ek, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var mT = Ck(8623);
    const OT = new TextEncoder,
      gT = new Uint8Array(ck.S * ck.O);
    class NT {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(kk) {
        this.buttons = kk, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(kk) {
        if (this.held) return;
        const ek = new Uint8Array(ck.S),
          Ck = new Uint8Array(ck.S);
        let Xk = 0,
          Sk = 0;
        for (const {
            id: Tk,
            keycode: wk
          }
          of this.buttons) {
          if (Xk === ck.S) break;
          const {
            read: kk,
            written: ik
          } = OT.encodeInto(Tk, gT.subarray(Sk, Sk + ck.O));
          if (kk < Tk.length) continue;
          const Gk = mT.q[wk];
          ek[Xk] = "number" === typeof Gk ? Gk : 0, Ck[Xk] = ik, Xk++, Sk += ik
        }
        this.held = (0, ck.pe)(kk, 0, Xk, ek, Ck, gT.subarray(0, Sk))
      }
    }

    function BT(kk, ek, Ck) {
      const Xk = OT.encode(ek);
      return Xk.length <= ck.O && function(kk, ek, Ck, Xk) {
        return (0, To.c)(), (0, ck.Ff)(kk, ek, Ck, Xk)
      }(kk, 0, Ck ? 1 : 0, Xk)
    }
    const FT = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      kw = new TextDecoder,
      ew = new TextEncoder,
      Cw = new Uint8Array(0),
      Xw = [0, 0, 0],
      Sw = {
        off: ck.Ld.Off,
        key: ck.Ld.Key,
        touch: ck.Ld.Touch
      };
    class ow {
      constructor(kk) {
        var ek;
        this.options = kk, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new NT, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = bk.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new WT, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = kk => {
          if ((0, xk.i)(kk)) throw kk;
          this.onError(kk)
        }, this.api = kk.api, this.tables = kk.tables, this.onError = null !== (ek = kk.onError) && void 0 !== ek ? ek : kk => {
          console.error("Error in client game callback", kk)
        };
        const Ck = kk.batchUpdates;
        this.netBatch = Ck ? function(kk, ek) {
          return {
            joins: kk => "message" === kk.type && kk.Qw === VT.Wc.NewClientOptions,
            run: Ck => {
              const Xk = {};
              try {
                kk((() => {
                  try {
                    Ck()
                  } catch (kk) {
                    Xk.threw = !0, Xk.error = kk
                  }
                }))
              } catch (Sk) {
                ek(Sk)
              }
              if (Xk.threw) throw Xk.error
            }
          }
        }(Ck, this.onError) : void 0, this.renderFrame = new vT(this.api, kk.screenBandY), this.live = new zT(this.api), this.chunks = new kX(this.api.memory, (() => this.api.apiView)), this.items = new jo({
          api: this.api,
          tables: kk.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: kk.beforeOp
        });
        const Xk = () => this.stopped() ? null : this.cmd,
          Sk = () => this.sessionLive;
        this.entityInfoWatch = new iT({
          cmd: Xk,
          onError: this.onError
        }), this.entityInfo = new GT({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Sk
        }), this.particles = new Bo({
          cmd: Xk,
          isSessionLive: Sk,
          onError: this.onError
        }), this.clientApi = new po({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: kk.tables,
          cmd: Xk,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Sk,
          beforeWrite: () => {
            var ek;
            if (this.stopped()) return !1;
            const Ck = this.generation;
            return !1 !== (null === (ek = kk.beforeWrite) || void 0 === ek ? void 0 : ek.call(kk)) && Ck === this.generation
          },
          playerDbId: () => {
            const kk = this.session;
            if (null === kk) throw new Error("No game session has started, so the local player has no DB id");
            return kk.playerDbId
          },
          playSound: kk.playSound,
          preloadSounds: kk.preloadSounds,
          hasPackModel: kk.hasPackModel,
          connectionSuspended: kk.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new zC({
          api: this.api,
          reportError: ek => {
            var Ck;
            this.report(ek), null === (Ck = kk.reportCameraFault) || void 0 === Ck || Ck.call(kk, ek)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: kk.cameraScreen,
          showFacing: kk.showCameraFacing,
          watched: {
            predict: (kk, ek) => {
              this.predictFollowTarget(kk, ek)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= qT(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(kk) {
        const ek = this.sessionLive ? this.sendCmd() : null;
        return null !== ek && (Ck = ek, Xk = 0, Sk = kk[0], Tk = kk[1], wk = kk[2], (0, To.c)(), (0, ck.we)(Ck, Xk, Sk, Tk, wk));
        var Ck, Xk, Sk, Tk, wk
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(kk) {
        const ek = this.liveCmd();
        return null === ek ? (this.pendingZoom = kk, !1) : (this.pendingZoom = null, (0, ck.Ag)(ek, 0, kk, 1))
      }
      RD(kk) {
        const ek = this.stopped() ? null : this.cmd;
        return null !== ek && (0, ck.wg)(ek, 0, kk ? 1 : 0)
      }
      respawn() {
        const kk = this.sessionLive ? this.sendCmd() : null;
        return null !== kk && (ek = kk, Ck = 0, (0, To.c)(), (0, ck.Sf)(ek, Ck));
        var ek, Ck
      }
      bindCustomButtonKeys(kk) {
        this.customButtons.set(kk)
      }
      pressCustomButton(kk, ek) {
        const Ck = this.sessionLive ? this.sendCmd() : null;
        return null !== Ck && BT(Ck, kk, ek)
      }
      predictSpectatorSwitch(kk, ek) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(kk, ek)
      }
      padMove(kk, ek, Ck, Xk, Sk, Tk) {
        const wk = this.liveCmd();
        return null !== wk && (0, ck.kf)(wk, 0, kk, ek, Ck, Xk, Sk, Tk)
      }
      thirdPersonFor(kk) {
        const ek = this.liveCmd();
        return null !== ek && (0, ck.Gg)(ek, 0, null !== kk && void 0 !== kk ? kk : 1 / 0)
      }
      predictFollowTarget(kk, ek) {
        const Ck = this.liveCmd();
        return null !== Ck && (0, ck.Df)(Ck, 0, kk, ek, 0)
      }
      clearFollowPrediction() {
        const kk = this.liveCmd();
        return null !== kk && (0, ck.Df)(kk, 0, 0, 0, 1)
      }
      send(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Xk && wo(Xk, Ck ? Pk.Zd : 0, kk, (0, nC.f)(ek))
      }
      socketAttached(kk) {
        this.openSocket = kk, this.socketLeftSinceAttach = !1
      }
      socketDetached(kk) {
        this.openSocket === kk && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(kk) {
        const ek = () => kk.isStopped;
        this.stopped = ek, this.cmd = kk.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Ck = this.api.apiView;
        this.overflowGen = ck.u.eventOverflowGen(Ck, 0), this.resyncOwed = 0 !== ck.u.eventOverflowMask(Ck, 0), kk.setGameHost(this), kk.setEventWalker((kk => {
          this.api.walk(kk, this, ek)
        }))
      }
      watchPromptPick(kk) {
        this.promptWatch = kk, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Tw(ck.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? ck.qc.None : ck.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : ck.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === kk || kk >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, kk, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(kk) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(kk)
      }
      netEvent(kk) {
        "connection" === kk.type ? kk.phase === Pk._.Activated && kk.conn !== this.activeConn && kk.conn > this.closedThrough ? (this.endSession(), this.activeConn = kk.conn, this.endGameGrants(), this.dropGameCamera()) : kk.phase !== Pk._.Left && kk.phase !== Pk._.Closed || kk.conn !== this.activeConn ? kk.phase === Pk._.Resumed && 0 !== this.activeConn && kk.conn > this.closedThrough && (this.activeConn = kk.conn) : this.closeGame() : kk.conn === this.activeConn && 0 !== kk.conn && (kk.Qw === DT.u ? this.gunHit(kk.payload) : kk.Qw === VT.Wc.EditItemCraftingRecipes || kk.Qw === DT.V ? this.items.touch() : (this.serverOptions(kk), this.gameMessage(kk)));
        const ek = this.options.onNetEvent;
        ek && this.guard((() => {
          ek(kk)
        }))
      }
      serverOptions(kk) {
        const ek = this.options.serverOptions,
          Ck = ek ? this.decoded(YT, kk) : null;
        if (ek && Ck) {
          this.guard((() => {
            ek.applyNewClientOptions(Ck)
          }));
          const kk = Ck.holdThirdPerson;
          void 0 !== kk && (this.thirdPersonWanted = kk, this.writeOwedThirdPerson())
        }
      }
      gameMessage(kk) {
        let ek = null;
        try {
          ek = function(kk) {
            if ("message" !== kk.type || kk.Qw !== VT.Wc.GameCodeMessage || kk.payloadKind !== Pk.Qc.Msgpack) return null;
            const ek = (0, nC.c)(kk.payload);
            if (null === ek || "object" !== typeof ek || "string" !== typeof ek.messageType) throw new Error("GameCodeMessage without a messageType");
            return ek
          }(kk)
        } catch (Ck) {
          this.sessionLive && this.onError(Ck)
        }
        if (ek) {
          const {
            messageType: kk,
            data: Ck
          } = ek;
          if ((0, Lk.g)(kk)) return void this.guard((() => {
            (0, Lk.e)(kk, Ck)
          }));
          "freeCamPerms" === kk && this.freeCam.setGame(Ck) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ek => {
            ek.onReceivedMessageFromServer(kk, Ck)
          }))
        }
      }
      decoded(kk, ek) {
        try {
          return kk(ek)
        } catch (Ck) {
          return this.onError(Ck), null
        }
      }
      setClientFreeCameraGrant(kk, ek) {
        this.freeCam.setClient(kk, ek), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(kk) {
        this.freeCam.setMovesFly(kk), this.writeFreeCam()
      }
      setBlockHighlight(kk) {
        this.highlight = kk, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const kk = this.thirdPersonWanted;
        kk !== this.thirdPersonHeld && this.thirdPersonFor(kk ? void 0 : 0) && (this.thirdPersonHeld = kk)
      }
      writeOwedHighlight() {
        const kk = this.liveCmd();
        if (null === kk || !this.highlightOwed) return;
        const ek = this.highlight;
        this.highlightOwed = null === ek ? !(0, ck.Qe)(kk, 0, Xw, Xw, 0) : !(0, ck.Qe)(kk, 0, ek.pos, ek.normal, 1)
      }
      localPlayerBound(kk) {
        var ek, Ck;
        if (0 === this.activeConn || this.sessionLive && kk === this.boundId) return;
        const Xk = this.sessionLive;
        let Sk, Tk, ik, Gk;
        this.endSession(), Xk && this.restartGameCamera();
        try {
          var Vk;
          this.session = null;
          const kk = this.options.sessionInfo(this.activeConn);
          if (this.session = kk, !kk) return;
          Sk = kk.gameNameWithVariation, Tk = null !== (Vk = (0, wk.Db)(Sk)) && void 0 !== Vk ? Vk : void 0, ik = (0, rk.n)(kk.lobbyName), Gk = (0, rk.B)(kk.lobbyName)
        } catch (Ak) {
          return void this.onError(Ak)
        }
        const Yk = {
          localPlayerId: String(kk)
        };
        let dk = {},
          uk = [];
        try {
          var Kk, Qk;
          dk = null !== (Kk = null === (Qk = this.options.gameFactory((0, wk.Kb)(Sk))) || void 0 === Qk ? void 0 : Qk(Gk, ik, Tk, Yk)) && void 0 !== Kk ? Kk : {}
        } catch (Ak) {
          this.report(Ak)
        }
        try {
          var Jk, Pk;
          uk = function(kk, ek) {
            return Object.values({
              ...kk,
              ...ek
            }).filter((kk => null !== kk))
          }(null === (Jk = (Pk = this.options).defaultPlugins) || void 0 === Jk ? void 0 : Jk.call(Pk, Gk, ik, Tk, Yk), dk.plugins)
        } catch (Ak) {
          this.report(Ak)
        }
        const xk = [dk, ...uk];
        this.owners = xk, this.tickers = xk.filter((kk => void 0 !== kk.pd)), this.renderers = xk.filter((kk => void 0 !== kk.onAfterRender)), this.receivers = xk.filter((kk => void 0 !== kk.onReceivedMessageFromServer)), this.writeAltVeto(xk), this.writeHooks(xk), this.writePublicLobby(Gk), this.writeLocalDbId(null !== (ek = null === (Ck = this.session) || void 0 === Ck ? void 0 : Ck.playerDbId) && void 0 !== ek ? ek : null), this.boundId = kk, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(xk, (kk => {
          var ek;
          null === (ek = kk.onCreate) || void 0 === ek || ek.call(kk, this.clientApi)
        }));
        const ck = this.generation;
        setTimeout((() => {
          if (ck !== this.generation) return;
          (0, Mk.g)((kk => this.tables.getClientOption(kk))) && aT(this.tables)
        }), 0)
      }
      chunkSlot(kk, ek, Ck, Xk, Sk, Tk) {
        const wk = this.chunks.apply(kk, ek, Ck, Xk, Sk, Tk);
        "arrived" === wk ? (0, jk.h)() : "reset" === wk && (0, jk.d)()
      }
      entityAdded(kk) {
        var ek;
        this.entityInfo.stale(kk), null === (ek = this.options.replayEntities) || void 0 === ek || ek.entityAdded(kk)
      }
      entityInfoChanged(kk) {
        var ek;
        this.entityInfo.stale(kk), null === (ek = this.options.replayEntities) || void 0 === ek || ek.entityInfoChanged(kk)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const kk = performance.now();
          this.round(this.tickers, ww), (0, yT.d)(performance.now() - kk)
        }
      }
      afterWalk(kk) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ek = this.options.replayEntities;
        ek && this.guard((() => {
          this.entityInfoWatch.want(wT, ek.wantsWatch), ek.flush(this.entityInfoWatch.on)
        }));
        const Ck = this.api.apiView,
          Xk = ck.u.frameMs(Ck, 0);
        ET.q.frame(Xk, ck.u.heading(Ck, 0), ck.u.pitch(Ck, 0), ET.j[kk]);
        const Sk = (0, yT.o)(kk, Xk);
        if (null !== Sk) {
          const kk = this.renderFrame;
          this.guard((() => {
            (0, KT.c)().turnDamageIndicators(kk.cameraHeading), (0, KT.c)().turnSoundCues(kk.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Sk)
          })), this.round(this.renderers, (ek => {
            ek.onAfterRender(Sk, kk)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Sk)
        } catch (wk) {
          this.report(wk)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const Tk = this.ticks;
        this.ticks = 0, (0, yT.k)(Tk, kk, Sk, this.report)
      }
      entityRemoved(kk) {
        this.live.despawned(kk), this.entityInfo.removed(kk)
      }
      ackEventOverflow() {
        const kk = this.api.apiView,
          ek = ck.u.eventOverflowGen(kk, 0),
          Ck = ek - this.overflowGen >>> 0;
        if (0 === Ck && !this.resyncOwed) return;
        this.overflowGen = ek;
        const Xk = ck.u.eventOverflowMask(kk, 0),
          Sk = this.cmd;
        0 === Xk || null === Sk || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, ck.Ce)(Sk, 0, Xk);
        const Tk = this.options.onEventOverflow;
        0 !== Ck && Tk && this.guard((() => {
          Tk(Xk, Ck)
        }))
      }
      gameCall(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        if (kk === ck.cc.Director) try {
          return this.scriptedCamera.call(ek, Ck, Xk, Sk, Tk, wk)
        } catch (Vk) {
          return this.report(Vk), ck.pb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return kk === ck.cc.AltVeto ? ck.l.Allow : 0;
        try {
          return this.callGames(kk, ek, Ck, Xk, Sk, Tk, wk, ik)
        } catch (Vk) {
          throw (0, xk.i)(Vk) && (this.fault = Vk), Vk
        }
      }
      takeFault() {
        const kk = this.fault;
        return this.fault = void 0, kk
      }
      callGames(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Gk
        } = this.options, Vk = String(this.boundId);
        switch (kk) {
          case ck.cc.AltVeto:
          case ck.cc.AltAction: {
            const ik = 0 !== wk,
              [Yk, dk, uk] = ik ? [ek, Ck, Xk] : [void 0, void 0, void 0],
              Kk = ik ? Gk.nameOfId(Sk) : "Air",
              Qk = Tw(Tk);
            if (kk === ck.cc.AltAction) return this.first((kk => {
              var ek;
              return null === (ek = kk.onPlayerAltAction) || void 0 === ek ? void 0 : ek.call(kk, Vk, Yk, dk, uk, Kk, Qk)
            })), 0;
            const Jk = this.first((kk => {
              var ek;
              return null === (ek = kk.onPlayerAttemptAltAction) || void 0 === ek ? void 0 : ek.call(kk, Vk, Yk, dk, uk, Kk, Qk)
            }));
            return "preventAction" === Jk ? ck.l.Prevent : "preventPlacement" === Jk ? ck.l.PreventPlacement : ck.l.Allow
          }
          case ck.cc.Click: {
            const kk = ik,
              Yk = 0 !== (kk & ck.X.Alt),
              dk = 0 !== (kk & ck.X.HasPos),
              uk = dk ? Gk.nameOfId(Sk) : "Air",
              [Kk, Qk, Jk] = dk ? [ek, Ck, Xk] : [null, null, null],
              Pk = Tw(Tk),
              xk = 0 !== (kk & ck.X.Up),
              Ak = Tw(wk);
            if (0 === (kk & ck.X.AttackOnly) && this.first((kk => {
                var ek, Ck;
                return xk ? null === (ek = kk.onPlayerClickUp) || void 0 === ek ? void 0 : ek.call(kk, Vk, Yk, Kk, Qk, Jk, uk, Pk) : null === (Ck = kk.onPlayerClick) || void 0 === Ck ? void 0 : Ck.call(kk, Vk, Yk, Kk, Qk, Jk, uk, Pk)
              })), !xk && !Yk && null !== Ak) {
              const kk = this.clientApi.getPositionView(Ak),
                ek = kk ? [kk[0], kk[1], kk[2]] : [0, 0, 0];
              this.first((kk => {
                var Ck;
                return null === (Ck = kk.onPlayerAttackEntity) || void 0 === Ck ? void 0 : Ck.call(kk, Vk, Ak, ek)
              }))
            }
            return 0
          }
          case ck.cc.ChangeBlock: {
            const kk = Gk.nameOfId(Sk),
              wk = Gk.nameOfId(Tk);
            return this.first((Sk => {
              var Tk;
              return null === (Tk = Sk.onPlayerChangeBlock) || void 0 === Tk ? void 0 : Tk.call(Sk, Vk, ek, Ck, Xk, kk, wk)
            })), 0
          }
          case ck.cc.DropItem: {
            const kk = Gk.nameOfId(ek);
            return this.first((ek => {
              var Sk;
              return null === (Sk = ek.onPlayerDropItem) || void 0 === Sk ? void 0 : Sk.call(ek, Vk, kk, Ck, Xk)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${kk}`)), 0
        }
      }
      changeBlockFail(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = Sk === ck.Wc ? null : kw.decode(this.api.eventBytes(Tk, Math.min(Sk, wk)));
        this.failures.push({
          Dk: [kk, ek, Ck],
          Ek: Xk,
          sk: ik
        })
      }
      changeBlockFailEnd() {
        const kk = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ek => {
          var Ck;
          null === (Ck = ek.onChangeBlockFail) || void 0 === Ck || Ck.call(ek, kk)
        })), this.Xd("blockChangeRefused", null), this.Xd("EditBoard", {
          pos: null
        }), this.Xd("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(kk, ek) {
            const {
              blockScreen: Ck
            } = ek;
            if (null === Ck) return;
            const [Xk, Tk, wk] = Ck.pos;
            if (!kk.some((kk => {
                let {
                  Dk: ek
                } = kk;
                return ek[0] === Xk && ek[1] === Tk && ek[2] === wk
              }))) return;
            ek.blockScreen = null;
            const ik = Sk.g.topDialog();
            (null === ik || void 0 === ik ? void 0 : ik.menu) === Ck.menu && ik.opt === Ck.opt && Sk.g.closeDialog()
          }(kk, this.items)
        }))
      }
      inventoryEvent(kk, ek, Ck, Xk, Sk, Tk) {
        kk === ck.xc.ChestOpened ? this.items.chestOpened(Ck, Xk, Sk) : kk !== ck.xc.Synced && kk !== ck.xc.ChestClosed && kk !== ck.xc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(kk, ek, Ck, Xk) {
            switch (kk) {
              case ck.xc.Synced:
                Gk.k.Xd("syncedInvenFromServer");
                break;
              case ck.xc.ChestOpened:
              case ck.xc.ChestClosed:
                Gk.k.Xd("chestToggleFromServer", kk === ck.xc.ChestOpened, !0);
                break;
              case ck.xc.ChestRefreshed:
                Gk.k.Xd("chestRefreshedFromServer");
                break;
              case ck.xc.EnchantingTable:
                Gk.k.Xd("enchantingTable", {
                  Ei: Xk,
                  position: Ck
                });
                break;
              case ck.xc.HotbarRequest:
                Gk.k.Xd("setSelectedInventorySlotI", ek, !0);
                break;
              case ck.xc.Scrolled:
                Gk.k.Xd("ScrollInventorySlot", ek);
                break;
              case ck.xc.NumberKey:
                Gk.k.Xd("numkeyPressed", ek + 1);
                break;
              case ck.xc.DropRequested:
                Gk.k.Xd("DropInvenItem", 0 !== ek);
                break;
              default:
                throw new xk.d(`InventoryEvent of no kind: what ${kk}`)
            }
          }(kk, ek, [Ck, Xk, Sk], Tk)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(kk, ek, Ck, Xk) {
        this.Xd("shotPlayer", {
          playerId: String(kk),
          damage: ek,
          wasCrit: 0 !== Xk,
          distance: Ck
        })
      }
      localHurt(kk, ek, Ck) {
        if (0 === (Ck & Pk.nc.Watched)) this.Xd("closeShopOnDamaged", null);
        else if (!(0, hk.i)()) return;
        this.guard((() => {
          Gk.k.Xd("damagedByOtherPlayer", {
            JT: null,
            direction: Number.isNaN(ek) ? null : ek,
            MT: kk
          })
        }))
      }
      attackHit(kk, ek, Ck, Xk, Sk) {
        this.guard((() => {
          Gk.k.Xd("yourAttackHit", {
            Oo: Xk,
            screenPos: this.renderFrame.projectDirectionToScreenPos([kk, ek, Ck]),
            hitSelf: Sk
          })
        }))
      }
      physicsType(kk) {
        this.localPhysicsType = kk, this.Xd("PlayerPhysicsTypeUpdate", kk)
      }
      vehicleEffect(kk, ek, Ck, Xk, Sk) {
        this.guard((() => {
          kk === Pk.te.UPDATE ? (0, Dk.e)(ek, {
            icon: Ck,
            level: Xk,
            displayName: null,
            durationMs: Sk
          }) : zk.e.remove(ek)
        }))
      }
      zoomChanged(kk) {
        this.zoom = kk, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Xd("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Xd("showBottomMessage", FT)
      }
      showZoom() {
        const kk = this.scriptedCamera.holdsView();
        !this.zoomUnshown || kk && this.zoomHeld || (this.zoomUnshown = !1, this.Xd("cameraZoomSet", this.zoom)), this.zoomHeld = kk
      }
      gunHit(kk) {
        this.guard((() => {
          const {
            JT: ek,
            PT: Ck
          } = (0, hT.e)(DT.u, kk);
          Gk.k.Xd("damagedByOtherPlayer", {
            JT: ek,
            direction: Ck
          })
        }))
      }
      uiEvent(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        this.guard((() => {
          QT(kk, ek, [Ck, Xk, Sk], Tk, this.items, this.options.tables, (() => kw.decode(this.api.eventBytes(wk, ik))))
        }))
      }
      writeAltVeto(kk) {
        const ek = this.cmd;
        if (!ek) return;
        let Ck;
        try {
          Ck = function(kk, ek) {
            const Ck = new Set;
            let Xk = !1;
            for (const Sk of kk)
              if (Sk.onPlayerAttemptAltAction) {
                if (Xk = !0, !Sk.altVetoBlocks) return {
                  mode: ck.ie.All,
                  roots: []
                };
                for (const kk of Sk.altVetoBlocks) Ck.add(ek.getMetaInfo(kk).rootId)
              } return Xk ? Ck.size > ck.Hc ? {
              mode: ck.ie.All,
              roots: []
            } : {
              mode: ck.ie.Filter,
              roots: [...Ck]
            } : {
              mode: ck.ie.Off,
              roots: []
            }
          }(kk, this.options.tables)
        } catch (Sk) {
          this.onError(Sk), Ck = {
            mode: ck.ie.All,
            roots: []
          }
        }
        if (Ck.mode === ck.ie.Off && !this.vetoSet) return;
        const Xk = new Uint8Array(new Uint32Array(Ck.roots).buffer);
        (0, ck.$f)(ek, 0, Ck.mode, Ck.roots.length, Xk) ? this.vetoSet = Ck.mode !== ck.ie.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(kk) {
        const ek = this.cmd;
        if (!ek) return;
        const Ck = function(kk) {
          let ek = 0;
          for (const Ck of kk) Ck.onPlayerAltAction && (ek |= 1 << ck.cc.AltAction), (Ck.onPlayerClick || Ck.onPlayerClickUp || Ck.onPlayerAttackEntity) && (ek |= 1 << ck.cc.Click), Ck.onPlayerChangeBlock && (ek |= 1 << ck.cc.ChangeBlock), Ck.onPlayerDropItem && (ek |= 1 << ck.cc.DropItem);
          return ek
        }(kk);
        (0 !== Ck || this.hooksSet) && ((0, ck.ig)(ek, 0, Ck) ? this.hooksSet = 0 !== Ck : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const kk = this.cmd;
        kk && !this.stopped() && this.customButtons.write(kk)
      }
      writePromptWatch() {
        const kk = this.cmd,
          ek = this.promptWatch;
        ek !== this.promptWatchSent && kk && !this.stopped() && (0, ck.Ng)(kk, 0, Sw[ek]) && (this.promptWatchSent = ek)
      }
      writePublicLobby(kk) {
        const ek = this.cmd;
        ek && kk !== this.writtenPublicLobby && ((0, ck.zg)(ek, 0, kk ? 1 : 0) ? this.writtenPublicLobby = kk : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(kk) {
        const ek = this.cmd;
        ek && ((0, ck.pg)(ek, 0, null === kk ? 0 : 1, null === kk ? Cw : ew.encode(kk)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(kk) {
        const ek = this.generation;
        for (const Xk of this.owners) {
          if (ek !== this.generation) break;
          try {
            const ek = kk(Xk);
            if (void 0 !== ek) return ek
          } catch (Ck) {
            this.report(Ck)
          }
        }
      }
      Xd(kk, ek) {
        this.guard((() => {
          Gk.k.Xd(kk, ek)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (kk) {
          this.report(kk)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (kk) {
          this.report(kk)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = bk.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const kk = this.owners;
        let ek;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Xk) {
          ek = Xk
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Xk) {
          ek ??= Xk
        }
        this.round(kk, iw, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Xk) {
          ek ??= Xk
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Xk) {
          ek ??= Xk
        }
        const Ck = this.options.onSessionEnd;
        if (Ck) try {
          Ck()
        } catch (Xk) {
          this.onError(Xk)
        }
        void 0 !== ek && this.report(ek)
      }
      round(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = this.generation;
        for (const Tk of kk) {
          if (Xk !== this.generation) break;
          try {
            ek(Tk)
          } catch (Sk) {
            Ck ? this.onError(Sk) : this.report(Sk)
          }
        }
      }
      guard(kk) {
        try {
          kk()
        } catch (ek) {
          this.report(ek)
        }
      }
    }

    function Tw(kk) {
      return kk === ck.Xc ? null : String(kk)
    }

    function ww(kk) {
      kk.pd(Pk.je)
    }

    function iw(kk) {
      var ek;
      null === (ek = kk.onClose) || void 0 === ek || ek.call(kk)
    }

    function Gw(kk, ek) {
      kk.watch((() => {
        const Ck = function(kk) {
          const ek = [],
            Ck = Math.min(UT, kk.length);
          for (let Sk = 0; Sk < Ck; Sk++) {
            var Xk;
            const Ck = null === (Xk = kk.slot(Sk)) || void 0 === Xk ? void 0 : Xk.typeObj,
              Tk = Ck ? (0, AT.gunTypeOf)(Ck.id) : void 0;
            void 0 !== Tk && ek.push(JS[Tk])
          }
          return ek
        }(kk);
        Ck.length > 0 && (ek.preload(Ck.flatMap((kk => ES(kk)))), ek.preload(ES(PS)))
      }))
    }
    const Vw = "lavaEnter",
      Yw = "lavaExit",
      dw = "lavaPop",
      uw = [Vw, Yw, dw];
    const Kw = [...uw, ...qS];
    var Qw = Ck(14299),
      Jw = Ck(39839),
      Pw = Ck(14288),
      xw = Ck(14282);

    function Aw(kk) {
      const ek = (0, Jw.countDecodesAs)(new SS.Howl({
          src: [...(0, Pw.q)(kk).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Ck = ek.load.bind(ek);
      return ek.load = () => (ek._preload = !0, (0, xw.h)(kk), Ck()), ek
    }

    function yw(kk, ek, Ck) {
      const Xk = kk.listener;
      if (Xk.positionX) Uw(Xk.positionX, ek, Ck, 0), Uw(Xk.positionY, ek, Ck, 1), Uw(Xk.positionZ, ek, Ck, 2), Uw(Xk.forwardX, ek, Ck, 3), Uw(Xk.forwardY, ek, Ck, 4), Uw(Xk.forwardZ, ek, Ck, 5), Uw(Xk.upX, ek, Ck, 6), Uw(Xk.upY, ek, Ck, 7), Uw(Xk.upZ, ek, Ck, 8);
      else {
        let kk = !1;
        for (let Xk = 0; Xk < 9; Xk++) kk ||= ek[Xk] !== Ck[Xk];
        kk && (Xk.setPosition(ek[0], ek[1], ek[2]), Xk.setOrientation(ek[3], ek[4], ek[5], ek[6], ek[7], ek[8]), Ck.set(ek))
      }
    }

    function Uw(kk, ek, Ck, Xk) {
      ek[Xk] !== Ck[Xk] && (kk.value = ek[Xk], Ck[Xk] = ek[Xk])
    }
    class Rw {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(kk) {
        this.pose.set(kk);
        const ek = SS.Howler.ctx;
        return !!ek && (ek !== this.watchedCtx && (this.watchedCtx = ek, this.written.fill(Number.NaN), ek.addEventListener("statechange", (() => {
          "running" === ek.state && yw(ek, this.pose, this.written)
        }))), "running" === ek.state && yw(ek, kk, this.written), !0)
      }
      muffle(kk) {
        (0, YS.h)(kk)
      }
      muffleSound(kk, ek, Ck) {
        ! function(kk, ek, Ck) {
          var Xk;
          const Sk = kk,
            Tk = Sk._webAudio ? null === (Xk = Sk._soundById(ek)) || void 0 === Xk ? void 0 : Xk._node : void 0,
            {
              ctx: wk,
              masterGain: ik
            } = SS.howlerOutput;
          if (!Tk || !wk || !ik) return;
          const Gk = iS.get(Tk);
          if ((null === Gk || void 0 === Gk ? void 0 : Gk.id) === ek && Gk.muffle === Ck) return;
          if (Gk && GS(Tk, Gk), null === Ck) return;
          const Vk = VS(wk, ik, Ck);
          Tk.disconnect(ik), Tk.connect(Vk);
          const Yk = () => {
            const kk = iS.get(Tk);
            (null === kk || void 0 === kk ? void 0 : kk.id) === ek && GS(Tk, kk)
          };
          iS.set(Tk, {
            howl: Sk,
            id: ek,
            muffle: Ck,
            restore: Yk,
            input: Vk,
            masterGain: ik
          }), Sk.once("stop", Yk, ek), Sk.loop(ek) || Sk.once("end", Yk, ek)
        }(kk, ek, Ck)
      }
    }
    var lw = Ck(4191);
    class pw {
      constructor(kk) {
        this.screen = kk, this.hidesHud = !1
      }
      show(kk, ek) {
        this.screen.setFade(kk.colour, kk.alpha), this.screen.setLetterbox(!0 === ek.letterbox, kk.alpha < 1), this.setHudHidden(!0 === ek.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(kk) {
        this.hidesHud !== kk && (this.hidesHud = kk, HX.b.set({
          isUiHiddenByCamera: kk
        }))
      }
    }
    let nw = null,
      fw = null;

    function Zw() {
      return null === nw && (nw = document.createElement("div"), nw.className = "WasmCameraLayer", nw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(nw)), nw
    }

    function aw() {
      return fw ??= new pw(new lw.f(Zw)), fw
    }

    function qw() {
      var kk;
      null === (kk = fw) || void 0 === kk || kk.clear(), bw(null)
    }

    function bw(kk) {
      HX.b.get("scriptedCameraFacing") !== kk && HX.b.set({
        scriptedCameraFacing: kk
      })
    }
    var rw = Ck(10682),
      Mw = Ck(10602),
      jw = Ck(44714),
      Lw = Ck(45098),
      zw = Ck(6931);
    const hw = Object.entries(ck._b).reduce(((kk, ek) => {
      let [Ck, Xk] = ek;
      return kk[Xk] = Ck, kk
    }), []);

    function Dw(kk, ek) {
      var Ck;
      return 0 !== ((null !== (Ck = kk.itemFlags[ek]) && void 0 !== Ck ? Ck : 0) & ck.zc.Stackable)
    }
    const Ew = /^(0|[1-9][0-9]*)$/,
      sw = {
        displayName: (kk, ek) => (0, AT.displayNameOf)(ek),
        description: (kk, ek) => (0, AT.descriptionOf)(ek),
        type: (kk, ek) => (0, AT.itemTypeOf)(ek),
        clipSize: (kk, ek) => (0, AT.clipSizeOf)(ek),
        armourReduction: (kk, ek) => (0, AT.armourReductionOf)(ek),
        dashImpulse: (kk, ek) => (0, AT.dashImpulseOf)(ek),
        scopeType: (kk, ek) => (0, AT.scopeTypeOf)(ek),
        stackable: Dw,
        harvestType: (kk, ek) => hw[kk.blockHarvestTypes[ek]],
        harvestLevel: (kk, ek) => {
          const Ck = kk.blockHarvestLevels[ek];
          return Ck === ck.Bc ? void 0 : Ck
        },
        harvests: (kk, ek) => {
          var Ck;
          const Xk = null !== (Ck = kk.itemHarvests[ek]) && void 0 !== Ck ? Ck : 0;
          return 0 !== Xk ? hw[Xk] : void 0 === (0, AT.harvestsNullLevelOf)(ek) ? void 0 : null
        },
        level: (kk, ek) => {
          var Ck, Xk;
          const Sk = null !== (Ck = kk.itemLevels[ek]) && void 0 !== Ck ? Ck : ck.Bc;
          return Sk !== ck.Bc ? Sk : null !== (Xk = (0, AT.harvestsNullLevelOf)(ek)) && void 0 !== Xk ? Xk : void 0
        }
      };

    function Iw(kk, ek, Ck) {
      return Ww(new Uint8Array(Math.floor(kk.length / ek)), kk, ek, Ck)
    }

    function tw(kk, ek, Ck) {
      return Ww(new Uint16Array(Math.floor(kk.length / ek)), kk, ek, Ck)
    }

    function Ww(kk, ek, Ck, Xk) {
      const Sk = new DataView(ek.buffer, ek.byteOffset, ek.byteLength);
      for (let Tk = 0; Tk < kk.length; Tk++) kk[Tk] = Xk(Sk, Tk * Ck);
      return kk
    }
    class Hw {
      constructor(kk, ek) {
        this.options = ek, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = kk => {
          const ek = this.idOf(kk);
          if (void 0 === ek) throw new Error(`No item is named ${kk}, an item's root`);
          return ek
        };
        const Ck = ek => {
            const Ck = ek();
            return new Uint8Array(kk.memory().buffer, kk.scratch(), Ck).slice()
          },
          Xk = (new TextDecoder).decode(Ck((() => kk.queries.itemNames()))).split("\n"),
          Sk = Ck((() => kk.queries.blockProps())),
          Tk = Ck((() => kk.queries.itemProps()));
        this.props = {
          blockFlags: Iw(Sk, ck.D.BYTES, ck.D.flags),
          blockHarvestTypes: Iw(Sk, ck.D.BYTES, ck.D.harvestType),
          blockHarvestLevels: Iw(Sk, ck.D.BYTES, ck.D.harvestLevel),
          blockAttachedTops: tw(Sk, ck.D.BYTES, ck.D.attachedTop),
          itemFlags: Iw(Tk, ck.Ac.BYTES, ck.Ac.flags),
          itemHarvests: Iw(Tk, ck.Ac.BYTES, ck.Ac.harvests),
          itemLevels: Iw(Tk, ck.Ac.BYTES, ck.Ac.level)
        }, (0, zw.i)(Object.freeze(Xk)), (0, Lw.e)()
      }
      idOf(kk) {
        if ("number" === typeof kk) return void 0 === (0, zw.g)(kk) ? void 0 : kk;
        const ek = (0, zw.d)(kk);
        return void 0 === ek && Ew.test(kk) ? void 0 === (0, zw.g)(+kk) ? void 0 : +kk : ek
      }
      getMetaInfo(kk) {
        if (!kk || kk === rw.d) return rw.e;
        const ek = this.idOf(kk);
        if (void 0 === ek) throw new Error(`Item ${kk} not found in registry`);
        return this.metaOf(ek)
      }
      blockRootId(kk) {
        return 0 !== kk && void 0 !== (0, zw.g)(kk) ? this.metaOf(kk).rootId : kk
      }
      metaOf(kk) {
        return this.metas[kk] ??= (0, Mw.p)((0, zw.g)(kk), kk, this.rootIdOf, (0, AT.rootMetaDescOf)(kk))
      }
      getItemId(kk) {
        if (!kk || kk === rw.d) return 0;
        const ek = this.idOf(kk);
        if (void 0 === ek) throw new Error(`Invalid block name. You sent ${kk}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ek
      }
      getItemName(kk) {
        if (!kk || kk === rw.d) return rw.d;
        const ek = this.idOf(kk);
        if (void 0 === ek) throw new Error(`Item ${kk} not found in registry`);
        return (0, zw.g)(ek)
      }
      blockNameToBlockId(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (kk === rw.d) return 0;
        let Ck = this.idOf(kk);
        if (void 0 === Ck || !this.isBlockId(Ck)) {
          const ek = kk.indexOf("|"),
            Xk = ek > 0 ? (0, zw.d)(kk.slice(0, ek)) : void 0;
          Ck = void 0 !== Xk && this.isBlockId(Xk) && (0, AT.rootMetaDescOf)(Xk) === kk ? Xk : void 0
        }
        if (void 0 !== Ck) return Ck;
        if (!ek) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(kk) {
        return kk > 0 && kk < this.props.blockFlags.length
      }
      nameOfId(kk) {
        return 0 !== kk && (0, zw.g)(kk) || rw.d
      }
      itemType(kk) {
        const ek = kk ? this.idOf(kk) : void 0;
        if (!ek) return null;
        let Ck = this.types.get(ek);
        return void 0 === Ck && (Ck = Object.freeze({
          id: ek,
          name: (0, zw.g)(ek),
          meta: this.getMetaInfo(ek),
          stackable: Dw(this.props, ek),
          type: (0, AT.itemTypeNameOf)(ek),
          clipSize: (0, AT.clipSizeOf)(ek),
          scopeType: (0, AT.scopeTypeOf)(ek),
          showsAimingUi: (0, AT.showsAimingUi)(ek)
        }), this.types.set(ek, Ck)), Ck
      }
      getItemStat(kk, ek) {
        if (jw.b.has(ek)) {
          const Ck = "minChargeStateToUse" === ek ? this.getMetaInfo(kk).rootName : this.getItemName(kk),
            Xk = this.options.get((0, jw.f)(Ck, ek));
          if (null !== Xk && void 0 !== Xk) return Xk
        }
        return this.defaultStat(kk, ek, this.statOf(ek))
      }
      getDisplayName(kk) {
        return this.getItemStat(kk, "displayName")
      }
      getDefaultItemStat(kk, ek) {
        return this.defaultStat(kk, ek, this.statOf(ek))
      }
      statOf(kk) {
        const ek = sw[kk];
        return void 0 === ek && function(kk, ek) {
          throw new Error(`ClientApi.${kk} is not available yet in the wasm client (${ek})`)
        }(`getItemStat("${kk}")`, `a table of the stat: the wasm client answers ${Object.keys(sw).join(", ")}`), ek
      }
      defaultStat(kk, ek, Ck) {
        const Xk = this.idOf(kk),
          Sk = void 0 === Xk ? void 0 : Ck(this.props, Xk);
        return null !== Sk && void 0 !== Sk || "displayName" !== ek ? Sk : this.getItemName(kk)
      }
      getClientOption(kk) {
        return this.options.get(kk)
      }
      getGunStats(kk) {
        return this.getClientOption(`${kk}GunStats`)
      }
      watchClientOption(kk, ek) {
        return this.options.subscribe(kk, ek)
      }
      isSolidBlockId(kk) {
        var ek;
        return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.Solid)
      }
      isStackableId(kk) {
        return Dw(this.props, kk)
      }
      isFluidBlockId(kk) {
        var ek;
        return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.Fluid)
      }
      canPlaceOverBlockId(kk) {
        var ek;
        return 0 !== ((null !== (ek = this.props.blockFlags[kk]) && void 0 !== ek ? ek : 0) & ck.z.PlaceOver)
      }
      attachedTopOf(kk) {
        var ek;
        return null !== (ek = this.props.blockAttachedTops[kk]) && void 0 !== ek ? ek : 0
      }
      isDroplessBlockId(kk) {
        return (0, AT.dropsNothing)(kk)
      }
    }

    function vw(kk, ek) {
      const Ck = new Map;
      return (Xk, Sk) => {
        const Tk = ek.idOf(Xk),
          wk = void 0 === Tk ? null : (Xk => {
            let Sk = Ck.get(Xk);
            if (void 0 === Sk) {
              const Tk = kk.queries.salvageRecipe(Xk),
                wk = new DataView(kk.memory().buffer, kk.scratch(), Tk),
                ik = [];
              for (let kk = 0; kk + ck._d.BYTES <= Tk; kk += ck._d.BYTES) ik.push(Object.freeze({
                item: ek.nameOfId(ck._d.item(wk, kk)),
                amt: ck._d.amount(wk, kk)
              }));
              Sk = 0 === ik.length ? null : Object.freeze(ik), Ck.set(Xk, Sk)
            }
            return Sk
          })(Tk);
        if (null === wk || void 0 === Sk) return wk;
        const ik = Sk <= 0 ? 1 : Sk;
        return wk.map((kk => {
          let {
            item: ek,
            amt: Ck
          } = kk;
          return {
            item: ek,
            amt: Ck * ik
          }
        }))
      }
    }
    var mw = Ck(42551),
      Ow = Ck(1635),
      gw = Ck(40073),
      Nw = Ck(10993),
      Bw = Ck(10969),
      Fw = Ck(42937),
      ki = Ck(1218),
      ei = Ck(6611),
      Ci = Ck(43558),
      Xi = Ck(54926);
    const Si = -1,
      oi = new Uint8Array(0),
      Ti = new TextEncoder;

    function wi(kk) {
      if (null === kk) return null;
      const ek = Ti.encode(kk);
      return ek.byteLength < Pk.nd ? ek : ek.subarray(0, Pk.nd - 1)
    }
    class ii {
      constructor(kk) {
        this.deps = kk, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Si, this.keyframesSettled = !1, this.reloadFrom = Si
      }
      reloadKeyframes() {
        var kk, ek;
        this.keyframesVersion = Si, this.reloadFrom = null !== (kk = null === (ek = this.view()) || void 0 === ek ? void 0 : ek.version) && void 0 !== kk ? kk : Si
      }
      setPlayback(kk) {
        const ek = 1 === this.deps.core.jkk(kk);
        return ek && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Si, this.reloadFrom = Si), ek
      }
      async open(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Xk = await this.deps.replay.open(kk, ek, Ck);
        return "opening" === Xk && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Xk
      }
      follow(kk) {
        this.deps.replay.follow(kk)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(kk)), ek)
      }
      setSpeed(kk) {
        this.deps.replay.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.replay.setCameraMode(Xi.b.indexOf(kk))
      }
      view() {
        var kk;
        const ek = ck.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ek) return this.lastView = null, null;
        const Ck = new DataView(this.deps.buffer(), ek, ck.Qd.BYTES),
          Xk = ck.Qd.version(Ck, 0),
          Sk = this.lastView;
        if (null !== Sk && Sk.version === Xk) return Sk;
        const Tk = ck.Qd.markIn(Ck, 0),
          wk = {
            version: Xk,
            state: ck.Qd.state(Ck, 0),
            cameraMode: null !== (kk = Xi.b[ck.Qd.cameraMode(Ck, 0)]) && void 0 !== kk ? kk : "recording",
            pd: ck.Qd.pd(Ck, 0),
            totalTicks: ck.Qd.totalTicks(Ck, 0),
            speed: ck.Qd.speed(Ck, 0),
            mark: Tk === ck.Pd ? null : {
              inTick: Tk,
              outTick: ck.Qd.markOut(Ck, 0)
            },
            editVersion: ck.Qd.editVersion(Ck, 0)
          };
        return this.lastView = wk, wk
      }
      keyframes() {
        const kk = this.view();
        if (null === kk) return [];
        kk.version !== this.reloadFrom && (this.reloadFrom = Si);
        const ek = this.reloadFrom === Si && kk.state !== Pk.Rd.Cropping && kk.state !== Pk.Rd.None,
          Ck = ek ? kk.editVersion : kk.version;
        if (Ck === this.keyframesVersion && ek === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Xk
        } = this.deps, Sk = Xk.Pkk(), Tk = Xk.YK(), wk = [];
        if (0 !== Tk && Sk > 0) {
          const kk = new DataView(this.deps.buffer(), Tk, Sk * Pk.ad);
          for (let ek = 0; ek < Sk; ek++) {
            const Ck = ek * Pk.ad,
              Xk = ek => kk.getFloat64(Ck + ek, !0);
            wk.push({
              pd: kk.getUint32(Ck + Pk.jd, !0),
              position: [Xk(Pk.gd), Xk(Pk.gd + 8), Xk(Pk.gd + 16)],
              direction: [Xk(Pk.cd), Xk(Pk.cd + 8), Xk(Pk.cd + 16)],
              easing: [Xk(Pk.dd), Xk(Pk.dd + 8), Xk(Pk.dd + 16), Xk(Pk.dd + 24)]
            })
          }
        }
        return this.keyframesVersion = Ck, this.keyframesSettled = ek, this.lastKeyframes = wk, wk
      }
      addKeyframe() {
        const kk = this.deps.apiView(),
          ek = [ck.u.eye(kk, 0, 0), ck.u.eye(kk, 0, 1), ck.u.eye(kk, 0, 2)];
        return this.deps.replay.addKeyframe(ek, function(kk, ek) {
          const Ck = Math.cos(ek);
          return [Ck * Math.sin(kk), -Math.sin(ek), Ck * Math.cos(kk)]
        }(ck.u.heading(kk, 0), ck.u.pitch(kk, 0)))
      }
      setKeyframe(kk) {
        return this.deps.replay.setKeyframe(kk.pd, Float64Array.from([...kk.position, ...kk.direction, ...kk.easing]))
      }
      moveKeyframe(kk, ek) {
        return this.deps.replay.moveKeyframe(kk, ek)
      }
      deleteKeyframes(kk, ek) {
        return this.deps.replay.deleteKeyframes(kk, ek)
      }
      setMark(kk) {
        var ek, Ck;
        return this.deps.replay.setMark(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.inTick) && void 0 !== ek ? ek : -1, null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.outTick) && void 0 !== Ck ? Ck : -1)
      }
      crop(kk, ek) {
        const Ck = this.deps.replay.crop(kk, ek);
        return Ck && this.reloadKeyframes(), Ck
      }
      save(kk) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(kk)
      }
      recorderControl(kk) {
        this.deps.recorder.control(kk)
      }
      recorderPrefs(kk, ek) {
        this.deps.recorder.prefs(kk, ek)
      }
      recorderOption(kk, ek) {
        const Ck = this.deps.cmd();
        return null !== Ck && (0, ck.Mf)(Ck, 0, kk, null === ek ? oi : Ti.encode(ek))
      }
      recordFlyingText(kk, ek, Ck, Xk) {
        const Sk = this.deps.cmd(),
          Tk = Math.max(0, Math.min(4294967295, Math.round(Xk)));
        return null !== Sk && (0, ck.Hf)(Sk, 0, ek, Ck, Tk, Ti.encode(kk))
      }
      recordPlayerKilled(kk, ek, Ck, Xk) {
        const Sk = this.deps.cmd();
        return null !== Sk && (0, ck.Of)(Sk, 0, kk, ek, Math.max(0, Ck), Ti.encode(Xk))
      }
      recordKillfeed(kk, ek, Ck) {
        var Xk, Sk;
        const Tk = this.deps.cmd(),
          wk = function(kk) {
            const ek = kk.reduce(((kk, ek) => {
                var Ck;
                return kk + VT.lc + (null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.byteLength) && void 0 !== Ck ? Ck : 0)
              }), 0),
              Ck = new Uint8Array(ek),
              Xk = new DataView(Ck.buffer);
            let Sk = 0;
            for (const wk of kk) {
              var Tk;
              Xk.setUint16(Sk, null !== (Tk = null === wk || void 0 === wk ? void 0 : wk.byteLength) && void 0 !== Tk ? Tk : Pk.nd, !0), Sk += VT.lc, null !== wk && (Ck.set(wk, Sk), Sk += wk.byteLength)
            }
            return Ck
          }([wi(kk.name), wi(kk.colour), wi(ek.name), wi(ek.colour), wi(Ck)]);
        return null !== Tk && (0, ck.Kf)(Tk, 0, null !== (Xk = kk.id) && void 0 !== Xk ? Xk : ck.$c, null !== (Sk = ek.id) && void 0 !== Sk ? Sk : ck.$c, wk)
      }
      recorderSession(kk, ek) {
        this.deps.recorder.session({
          session: ek,
          lobbyType: kk.lobbyType,
          game: kk.gameNameWithVariation,
          lobby: kk.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.ukk()
      }
      filePartDone(kk, ek) {
        this.deps.recorder.filePartDone(kk, ek)
      }
      fileDone(kk) {
        this.deps.recorder.fileDone(kk)
      }
    }
    const Gi = -2147483648;
    class Vi {
      constructor(kk) {
        var ek;
        this.deps = kk, this.state = cT.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ek = kk.now) && void 0 !== ek ? ek : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var kk, ek, Ck;
        return null === (kk = null === (ek = (Ck = this.deps).live) || void 0 === ek ? void 0 : ek.call(Ck)) || void 0 === kk || kk
      }
      activated(kk) {
        var ek, Ck;
        this.live && (this.viewerShown(!0 === (null === (ek = (Ck = this.deps).viewerOpen) || void 0 === ek ? void 0 : ek.call(Ck))), this.deps.client.recorderSession(kk, (0, Xi.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var kk, ek;
        this.live && (this.state.recording || !0 !== (null === (kk = (ek = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(ek))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Pk.zd.ToggleRecording)) : this.deps.notify(Bw.d.appCantSave) : this.deps.notify(Bw.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Pk.zd.SaveClip) : this.deps.notify(Bw.d.appCantSave) : this.deps.notify(Bw.d.clippingNotOn)
      }
      viewerShown(kk) {
        this.live && this.deps.client.recorderControl(kk ? Pk.zd.ViewerOpened : Pk.zd.ViewerClosed)
      }
      setPrefs(kk, ek) {
        if (this.live) {
          const Ck = kk && this.deps.canDownload();
          Ck && this.releaseOptions(), this.deps.client.recorderPrefs(Ck, ek)
        }
      }
      setAllOptions(kk) {
        var ek;
        this.live && (null === (ek = this.heldOptions) || void 0 === ek || ek.clear(), kk.forEach(((kk, ek) => {
          this.sendOption(ek, kk)
        })))
      }
      setOption(kk, ek) {
        this.live && (this.heldOptions ? this.heldOptions.set(kk, ek) : this.sendOption(kk, ek))
      }
      releaseOptions() {
        const kk = this.heldOptions;
        if (kk) {
          this.heldOptions = null;
          for (const [ek, Ck] of kk) this.sendOption(ek, Ck)
        }
      }
      sendOption(kk, ek) {
        var Ck;
        this.deps.client.recorderOption(kk, void 0 === ek || null === ek ? null : null !== (Ck = JSON.stringify(ek)) && void 0 !== Ck ? Ck : null)
      }
      recordFlyingText(kk, ek, Ck, Xk) {
        this.live && this.deps.client.recordFlyingText(kk, ek, Ck, Xk)
      }
      recordPlayerKilled(kk, ek, Ck, Xk) {
        this.live && this.deps.client.recordPlayerKilled(kk, ek, Ck, Xk)
      }
      recordKillfeed(kk, ek, Ck) {
        this.live && this.deps.client.recordKillfeed(kk, ek, Ck)
      }
      pd() {
        let kk = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, kk = {
            ...kk,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ek = Math.floor((this.now() - this.recordingSince) / 1e3);
          ek !== kk.seconds && (kk = {
            ...kk,
            seconds: ek
          })
        }
        this.set(kk)
      }
      onEvent(kk) {
        var ek, Ck;
        const {
          notify: Xk
        } = this.deps, Sk = Bw.d;
        switch (kk.what) {
          case Pk.xd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Xk(Sk.recordingStarted);
            break;
          case Pk.xd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Xk(Sk.recordingStopped), this.saveState(Pk.Id.Recording, "saving");
            break;
          case Pk.xd.RecordingDiscarded:
            this.stopRecording(), Xk(Sk.recordingDiscarded);
            break;
          case Pk.xd.RecordingTurnedOff:
            this.stopRecording(), Xk(Sk.recordingTurnedOff);
            break;
          case Pk.xd.LimitReached:
            this.deps.canDownload() && Xk(Sk.limitReached);
            break;
          case Pk.xd.ClipSaved:
            this.saveState(Pk.Id.Clip, "saving");
            break;
          case Pk.xd.ClipEmpty:
            Xk(Sk.clipEmpty);
            break;
          case Pk.xd.ClippingNotOn:
            Xk(Sk.clippingNotOn);
            break;
          case Pk.xd.Disallowed:
            Xk(Sk.disallowed);
            break;
          case Pk.xd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Pk.xd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Pk.xd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Pk.xd.SaveBusy:
            null === (ek = (Ck = this.deps).onSaveState) || void 0 === ek || ek.call(Ck, kk.kind, "busy"), Xk(Sk.saveBusy);
            break;
          case Pk.xd.CloseViewerFirst:
            Xk(Sk.closeViewerFirst)
        }
      }
      fileReady(kk, ek) {
        if (!this.deps.canDownload()) return this.saveState(kk, "failed"), void this.deps.notify(Bw.d.appCantSave);
        this.deps.download(ek), this.saveState(kk, "done"), this.deps.notify(kk === Pk.Id.Clip ? Bw.d.clipSaved : Bw.d.recordingSaved)
      }
      failed(kk) {
        this.saveState(kk, "failed"), this.deps.notify(kk === Pk.Id.Clip ? Bw.d.clipFailed : Bw.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(cT.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(kk, ek) {
        var Ck, Xk;
        null === (Ck = (Xk = this.deps).onSaveState) || void 0 === Ck || Ck.call(Xk, kk, ek)
      }
      set(kk) {
        kk !== this.state && (this.state = kk, this.deps.onState(kk))
      }
    }
    const Yi = new TextDecoder;

    function di(kk, ek, Ck, Xk) {
      const Sk = [];
      for (let Tk = 0; Tk < Xk; Tk++) {
        if (ek + VT.lc > Ck) return null;
        const Xk = kk.getUint16(ek, !0);
        if (ek += VT.lc, Xk !== Pk.nd) {
          if (ek + Xk > Ck) return null;
          Sk.push(Yi.decode(new Uint8Array(kk.buffer, kk.byteOffset + ek, Xk))), ek += Xk
        } else Sk.push(null)
      }
      return ek === Ck ? Sk : null
    }

    function ui(kk, ek) {
      let Ck = new DataView(new ArrayBuffer(0)),
        Xk = !0;
      const Sk = {
        replayFailed: (ek, Ck, Xk) => {
          kk.replayFailed({
            reason: ek,
            code: Ck,
            version: Xk
          })
        },
        replayOption: (ek, Sk, Tk, wk) => {
          const ik = function(kk, ek, Ck, Xk) {
            switch (ek) {
              case Pk.Md.Cleared:
                return 0 === Xk ? null : void 0;
              case Pk.Md.Text:
                return Yi.decode(new Uint8Array(kk.buffer, kk.byteOffset + Ck, Xk));
              case Pk.Md.Int:
                return Xk === Int32Array.BYTES_PER_ELEMENT ? kk.getInt32(Ck, !0) : void 0;
              case Pk.Md.Double:
                return Xk === Float64Array.BYTES_PER_ELEMENT ? kk.getFloat64(Ck, !0) : void 0;
              default:
                return
            }
          }(Ck, Sk, Tk, wk);
          void 0 !== ik ? kk.replayOption({
            key: ek,
            value: ik
          }) : Xk = !1
        },
        replayUiEvent: (ek, Sk, Tk, wk, ik, Gk) => {
          const Vk = function(kk, ek, Ck, Xk, Sk, Tk, wk) {
            const ik = Tk + wk;
            switch (ek) {
              case Pk.Nd.FlyingText: {
                const wk = di(kk, Tk, ik, 1);
                return null !== wk && null !== wk[0] ? {
                  what: ek,
                  wX: Ck,
                  TX: Xk,
                  angle: Sk,
                  contentJson: wk[0]
                } : null
              }
              case Pk.Nd.PlayerKilled: {
                const Xk = di(kk, Tk, ik, 3);
                return Xk ? {
                  what: ek,
                  killstreak: Ck,
                  dead: Xk[0],
                  killer: Xk[1],
                  withItem: Xk[2]
                } : null
              }
              case Pk.Nd.Killfeed: {
                const Ck = di(kk, Tk, ik, 7);
                return Ck ? {
                  what: ek,
                  killerId: Ck[0],
                  killerName: Ck[1],
                  killerColour: Ck[2],
                  victimId: Ck[3],
                  victimName: Ck[4],
                  victimColour: Ck[5],
                  withItem: Ck[6]
                } : null
              }
              default:
                return null
            }
          }(Ck, ek, Sk, Tk, wk, ik, Gk);
          null !== Vk ? kk.replayUiEvent(Vk) : Xk = !1
        },
        replayFilePart: (Ck, Sk, Tk, wk) => {
          const ik = ek();
          Tk + wk > ik.byteLength ? Xk = !1 : kk.filePart(Ck, Sk, new Uint8Array(ik, Tk, wk).slice())
        },
        replayFileReady: (ek, Ck, Xk, Sk) => {
          kk.fileReady({
            save: ek,
            kind: Ck,
            parts: Xk,
            bytes: Sk
          })
        },
        recorderEvent: (ek, Ck, Xk) => {
          kk.recorderEvent({
            what: ek,
            kind: Ck,
            save: Xk
          })
        },
        replayOpened: (ek, Xk, Sk) => {
          kk.replayOpened(Yi.decode(new Uint8Array(Ck.buffer, Ck.byteOffset + Xk, Sk)))
        }
      };
      return (kk, ek, Tk, wk) => !(kk < Pk.sb.ReplayFailed || kk > Pk.sb.RecorderEvent) && (Ck = ek, Xk = !0, (0, ck.ne)(kk, ek, Tk, wk, Sk) && Xk)
    }

    function Ki(kk) {
      let ek = null;
      const Ck = ui(kk, (() => {
        if (null === ek) throw new Error("a recorder event read outside recorderEventReader's call");
        return ek.buffer
      }));
      return (kk, Xk) => {
        ek = Xk;
        try {
          ! function(kk, ek) {
            const Ck = kk.slice(),
              Xk = new DataView(Ck.buffer);
            for (let Sk = 0; Sk < Ck.byteLength;) {
              if (Sk + Pk.pb > Ck.byteLength) throw new Error(`the recorder module's events end mid-head at ${Sk}`);
              const kk = Xk.getUint32(Sk, !0),
                Tk = 65535 & kk,
                wk = kk >>> 16,
                ik = Sk + Pk.pb;
              if (ik + wk > Ck.byteLength || !ek(Tk, Xk, ik, wk)) throw new Error(`the recorder module wrote a malformed event ${Tk} (${wk} bytes) at ${Sk}`);
              Sk = ik + (0, Pk.ff)(wk)
            }
          }(kk, Ck)
        } finally {
          ek = null
        }
      }
    }
    class Qi {
      constructor(kk, ek) {
        this.acks = kk, this.handlers = ek, this.parts = new Map
      }
      onPart(kk, ek, Ck) {
        let Xk = this.parts.get(kk);
        Xk || (Xk = [], this.parts.set(kk, Xk)), Xk[ek] = Ck, this.acks.filePartDone(kk, ek)
      }
      onReady(kk) {
        var ek;
        const Ck = null !== (ek = this.parts.get(kk.save)) && void 0 !== ek ? ek : [];
        this.parts.delete(kk.save);
        const Xk = function(kk, ek, Ck) {
          if (kk.length !== ek) return null;
          let Xk = 0;
          for (let wk = 0; wk < ek; wk++) {
            if (void 0 === kk[wk]) return null;
            Xk += kk[wk].byteLength
          }
          if (Xk !== Ck) return null;
          if (1 === ek) return kk[0];
          const Sk = new Uint8Array(Ck);
          let Tk = 0;
          for (const wk of kk) Sk.set(wk, Tk), Tk += wk.byteLength;
          return Sk
        }(Ck, kk.parts, kk.bytes);
        this.acks.fileDone(kk.save), null === Xk ? this.handlers.fileIncomplete(kk.save, kk.kind) : this.handlers.fileReady(kk.save, kk.kind, Xk)
      }
      onDiscarded(kk) {
        this.parts.delete(kk)
      }
    }

    function Ji() {
      return Ck.e(86).then((() => Ck(66100)))
    }
    class Pi {
      constructor(kk) {
        var ek;
        this.deps = kk, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Ck
        } = kk;
        this.recorder = new Vi({
          client: Ck,
          live: () => {
            var kk;
            return !0 !== (null === (kk = this.viewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          viewerOpen: kk.viewerOpen,
          notify: kk.notify,
          download: ek => {
            var Ck;
            null === (Ck = kk.download) || void 0 === Ck || Ck.call(kk, ek)
          },
          canDownload: null !== (ek = kk.canDownload) && void 0 !== ek ? ek : () => !0,
          onState: kk.onRecorderState,
          onSaveState: kk.onSaveState
        }), this.parts = new Qi(Ck, {
          fileReady: (kk, ek, Ck) => {
            var Xk;
            ek === Pk.Id.Edited ? null === (Xk = this.viewer) || void 0 === Xk || Xk.saveDone(Ck) : this.recorder.fileReady(ek, Ck)
          },
          fileIncomplete: (kk, ek) => {
            this.saveFailed(ek)
          }
        });
        const Xk = {
          replayFailed: kk => {
            var ek;
            null === (ek = this.viewer) || void 0 === ek || ek.onFailed(kk)
          },
          replayOption: ek => {
            var Ck;
            null === (Ck = kk.onReplayOption) || void 0 === Ck || Ck.call(kk, ek)
          },
          replayUiEvent: ek => {
            var Ck;
            null === (Ck = kk.onReplayUiEvent) || void 0 === Ck || Ck.call(kk, ek)
          },
          filePart: (kk, ek, Ck) => {
            this.parts.onPart(kk, ek, Ck)
          },
          fileReady: kk => {
            this.parts.onReady(kk)
          },
          replayOpened: ek => {
            var Ck;
            null === (Ck = kk.onReplayOpened) || void 0 === Ck || Ck.call(kk, ek)
          },
          recorderEvent: kk => {
            var ek;
            switch (kk.what) {
              case Pk.xd.FileDiscarded:
                this.parts.onDiscarded(kk.save);
                break;
              case Pk.xd.SaveFailed:
                this.saveFailed(kk.kind);
                break;
              case Pk.xd.SaveBusy:
                if (null !== (ek = this.viewer) && void 0 !== ek && ek.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(kk);
                break;
              default:
                this.recorder.onEvent(kk)
            }
          }
        };
        this.sink = function(kk, ek) {
          return {
            onReplayEvent: ui(kk, ek)
          }
        }(Xk, kk.buffer), this.recorderEvents = Ki(Xk)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var kk;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : Ji)().catch((kk => {
          throw this.viewerChunk = null, kk
        })), this.viewerChunk.then((kk => (this.viewer ??= new kk.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var kk, ek;
            null === (kk = (ek = this.deps).onViewerChange) || void 0 === kk || kk.call(ek)
          }
        }), this.viewer))))
      }
      activated(kk) {
        this.recorder.activated(kk)
      }
      afterFrame(kk) {
        try {
          kk > 0 && this.recorder.pd()
        } finally {
          var ek;
          null === (ek = this.viewer) || void 0 === ek || ek.afterFrame()
        }
      }
      end() {
        var kk;
        null === (kk = this.viewer) || void 0 === kk || kk.end()
      }
      saveFailed(kk) {
        var ek;
        kk === Pk.Id.Edited ? null === (ek = this.viewer) || void 0 === ek || ek.saveFailed(!1) : this.recorder.failed(kk)
      }
    }
    var xi = Ck(44664),
      ci = Ck(44683),
      Ai = Ck(8620),
      yi = Ck(44917);
    class Ui {
      constructor(kk) {
        this.deps = kk, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(kk, ek) {
        if (!this.deps.live() || 0 === kk && 0 === ek) return;
        const Ck = (0, fC.n)(0, performance.now()),
          Xk = this.deps.dragScale();
        (0, yi.e)((() => {
          (0, fC.q)(Pk.Wb.MouseDown, 0, 0, 0, Ck), (0, fC.q)(Pk.Wb.MouseMove, 0, kk * Xk, ek * Xk, 0), (0, fC.q)(Pk.Wb.MouseUp, 0, 0, 0, Ck)
        }))
      }
      move(kk) {
        var ek, Ck;
        this.analogue[0] = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== ek ? ek : 0, this.analogue[1] = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== Ck ? Ck : 0, this.send()
      }
      holdVertical(kk, ek) {
        const Ck = "freeCamUp" === kk ? ck.Vb.Up : ck.Vb.Down;
        this.keys = ek ? this.keys | Ck : this.keys & ~Ck, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const kk = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== kk && !(0, ck.Ge)(kk, 0, this.analogue, this.keys)
      }
    }
    var Ri = Ck(7202),
      li = Ck(1165),
      ni = Ck(116),
      fi = Ck(13933),
      Zi = Ck(40029),
      ai = Ck(13844),
      qi = Ck(6506);

    function bi() {
      const kk = HX.b.get("clientEscMenuOptions"),
        ek = (0, li.u)(kk);
      return {
        mouse: (0, ni.isMobile)() ? ek : kk.mouseSensitivity,
        touch: ek,
        fovPercent: (0, li.l)(kk)
      }
    }

    function ri() {
      const kk = (0, fi.d)(),
        ek = bi().mouse;
      return ek > 0 ? kk / ek : 1
    }

    function Mi(kk) {
      const ek = () => {
        kk.setSoundPrefs(HX.b.get("soundVolume"), HX.b.get("soundOnFromAd"))
      };
      let Ck = null;
      const Xk = () => {
        const {
          showFog: ek,
          enableLighting: Xk,
          fogChunkDistance: Sk,
          chunkFadeIn: Tk
        } = HX.b.get("clientEscMenuOptions"), wk = {
          showFog: ek,
          lighting: Xk,
          fogChunks: Sk,
          chunkFade: Tk,
          cellLight: (0, Ri.m)("cellLight") ? (0, Ri.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Ck && (0, Pk.Ue)(Ck) === (0, Pk.Ue)(wk) && Ck.fogChunks === Sk || (Ck = wk, kk.setEnvPrefs(Ck))
      };
      let Sk = null;
      const Tk = () => {
        const ek = function() {
          const kk = HX.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: HX.b.get("areNametagsHidden"),
            crouchToggle: kk.crouchIsToggle,
            bhopDisabled: kk.disableBunnyHopping,
            disableBobbing: kk.disableBobbing,
            ezTowering: kk.ezTowering,
            ezBridging: kk.ezBridging,
            showChunkBorders: kk.showChunkBorders,
            touchWalk: !(0, ai.f)(),
            edgeGuard: kk.touchEdgeGuard,
            nametagCutDistance: (0, Zi.g)(),
            plainOthers: (0, qi.h)()
          }
        }();
        (0, wk.cd)(Sk, ek) || (Sk = ek, kk.setUiPrefs(ek))
      };
      let ik = null;
      const Vk = () => {
        const ek = bi();
        (0, wk.cd)(ik, ek) || (ik = ek, kk.setLookPrefs(ek))
      };
      ek(), Xk(), Tk(), Vk();
      const Yk = [(0, Gk.l)("appManagerUpdated|soundVolume", ek), (0, Gk.l)("appManagerUpdated|soundOnFromAd", ek), (0, Gk.l)("appManagerUpdated|clientEscMenuOptions", (() => {
        Xk(), Tk(), Vk()
      })), (0, Gk.l)(ai.d, Tk), (0, Gk.l)("appManagerUpdated|enabledDebugFeatures", Xk), (0, Gk.l)("appManagerUpdated|areNametagsHidden", Tk), (0, Gk.l)("appManagerUpdated|showDistantNametags", Tk), (0, li.y)(Vk)];
      return () => {
        for (const kk of Yk) kk()
      }
    }
    var ji = Ck(44880),
      Li = Ck(44883);
    var zi = (0, Li.b)("lend"),
      Di = (0, Li.b)("starting"),
      Ei = (0, Li.b)("generation"),
      si = (0, Li.b)("end");
    class Ii {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, si, {
          value: ti
        }), Object.defineProperty(this, zi, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Di, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Ei, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, ji.d)(this, zi)[zi] || (0, ji.d)(this, Di)[Di]
      }
      async start(kk) {
        if (this.active) return "busy";
        const ek = (0, ji.d)(this, Ei)[Ei];
        (0, ji.d)(this, Di)[Di] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, ji.d)(this, Di)[Di] = !1
        }
        if (ek !== (0, ji.d)(this, Ei)[Ei]) return "refused";
        const Ck = this.deps.beginSave();
        if (!Ck) return "refused";
        const Xk = Number(BigInt.asUintN(32, kk)),
          Sk = Number(BigInt.asUintN(32, kk >> 32n));
        let Tk = "refused";
        return this.deps.recorderCall(((kk, ek) => {
          const wk = Ck.editState,
            ik = kk.stage(wk.length);
          0 !== ik ? (new Uint8Array(ek.buffer, ik, wk.length).set(wk), kk.tek(Ck.headLen, Xk, Sk) && (Tk = "sealing")) : Tk = "tooLarge"
        }), !0), "sealing" !== Tk ? (Ck.end(), Tk) : ((0, ji.d)(this, zi)[zi] = Ck, "sealing")
      }
      beforeRecorderStep() {
        const kk = (0, ji.d)(this, zi)[zi];
        if (!kk) return null;
        let ek = -1,
          Ck = 0;
        if (!this.deps.recorderCall((kk => {
            ek = kk.Wek(), ek > 0 && (Ck = kk.Hek())
          }))) return (0, ji.d)(this, si)[si](kk, "stopped");
        if (ek < 0) return (0, ji.d)(this, si)[si](kk, "read");
        if (0 === ek) return null;
        const Xk = kk.head(Ck, ek);
        let Sk = !1;
        if (Xk && this.deps.recorderCall(((kk, Ck) => {
            const Tk = kk.stage(ek);
            0 !== Tk && (new Uint8Array(Ck.buffer, Tk, ek).set(Xk), Sk = !0)
          }), !0), Sk) return null;
        const Tk = kk.givenUp();
        this.deps.recorderCall((kk => {
          kk.vek()
        }));
        const wk = (0, ji.d)(this, si)[si](kk, Tk ? "givenUp" : "stopped");
        return Tk && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), wk
      }
      stop() {
        (0, ji.d)(this, Ei)[Ei]++;
        const kk = (0, ji.d)(this, zi)[zi];
        kk && (this.deps.recorderCall((kk => {
          kk.vek()
        })), (0, ji.d)(this, si)[si](kk, "stopped"))
      }
    }

    function ti(kk, ek) {
      return (0, ji.d)(this, zi)[zi] = null, kk.end(), ek
    }

    function Wi(kk, ek) {
      const Ck = new Uint8Array(4),
        Xk = new DataView(Ck.buffer);
      return Xk.setUint8(0, kk ? 1 : 0), Xk.setUint16(2, Math.max(0, Math.min(65535, Math.round(ek))), !0), Ck
    }

    function Hi(kk, ek) {
      return kk > function(kk) {
        return 16777216 + 314572.8 * Math.max(0, kk)
      }(ek) + 33554432
    }
    let vi = null;

    function mi(kk) {
      return vi ??= async function(kk) {
        const ek = kk.loadInFlight();
        ek && await ek.catch((() => {}));
        if (kk.trapped()) return "trapped";
        if (kk.busy() || !Hi(kk.memoryBytes(), kk.clipSeconds())) return "od";
        kk.unload();
        let Ck = !1;
        try {
          Ck = await kk.load()
        } catch {
          Ck = !1
        }
        if (!Ck) return kk.trapped() ? "trapped" : kk.pK() ? "pK" : "failed";
        return "recycled"
      }(kk).finally((() => {
        vi = null
      })), vi
    }
    const Oi = "Replay recording couldn't load, so try again.",
      gi = "Replay recording stopped working, so reload the page to record replays again.",
      Ni = new Set([Pk.zd.ToggleRecording, Pk.zd.SaveClip]);
    let Bi = 0;
    const Fi = new WeakSet;
    var kG = (0, Li.b)("bindings"),
      eG = (0, Li.b)("module"),
      CG = (0, Li.b)("memory"),
      XG = (0, Li.b)("trapped"),
      SG = (0, Li.b)("busyAtStep"),
      oG = (0, Li.b)("pK"),
      TG = (0, Li.b)("recycleDue"),
      wG = (0, Li.b)("loading"),
      iG = (0, Li.b)("generation"),
      GG = (0, Li.b)("viewDrawn"),
      VG = (0, Li.b)("refusedByGame"),
      YG = (0, Li.b)("loadedAhead"),
      dG = (0, Li.b)("clip"),
      uG = (0, Li.b)("session"),
      KG = (0, Li.b)("control"),
      QG = (0, Li.b)("deferred"),
      JG = (0, Li.b)("coreU8"),
      PG = (0, Li.b)("coreU32"),
      xG = (0, Li.b)("moduleU8"),
      cG = (0, Li.b)("edited"),
      AG = (0, Li.b)("sendSession"),
      yG = (0, Li.b)("checkNotInEvents"),
      UG = (0, Li.b)("clipping"),
      RG = (0, Li.b)("busy"),
      lG = (0, Li.b)("useHeldClipping"),
      pG = (0, Li.b)("loadAhead"),
      nG = (0, Li.b)("reportLoad"),
      fG = (0, Li.b)("unloadOvertaken"),
      ZG = (0, Li.b)("dropLoadAhead"),
      aG = (0, Li.b)("use"),
      qG = (0, Li.b)("ensureLoaded"),
      bG = (0, Li.b)("loadOnce"),
      rG = (0, Li.b)("recycleAfterStep"),
      MG = (0, Li.b)("settleRecycle"),
      jG = (0, Li.b)("load"),
      LG = (0, Li.b)("attach"),
      zG = (0, Li.b)("resendHeld"),
      hG = (0, Li.b)("recycle"),
      DG = (0, Li.b)("send"),
      EG = (0, Li.b)("unload"),
      sG = (0, Li.b)("moduleGone"),
      IG = (0, Li.b)("dropModule"),
      tG = (0, Li.b)("coreBytes"),
      WG = (0, Li.b)("coreWords"),
      HG = (0, Li.b)("moduleBytes"),
      vG = (0, Li.b)("loadFailed"),
      mG = (0, Li.b)("call"),
      OG = (0, Li.b)("guard"),
      gG = (0, Li.b)("trapOn");
    class NG {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, gG, {
          value: nV
        }), Object.defineProperty(this, OG, {
          value: pV
        }), Object.defineProperty(this, mG, {
          value: lV
        }), Object.defineProperty(this, vG, {
          value: RV
        }), Object.defineProperty(this, HG, {
          value: UV
        }), Object.defineProperty(this, WG, {
          value: yV
        }), Object.defineProperty(this, tG, {
          value: AV
        }), Object.defineProperty(this, IG, {
          value: cV
        }), Object.defineProperty(this, sG, {
          value: xV
        }), Object.defineProperty(this, EG, {
          value: PV
        }), Object.defineProperty(this, DG, {
          value: JV
        }), Object.defineProperty(this, hG, {
          value: QV
        }), Object.defineProperty(this, zG, {
          value: KV
        }), Object.defineProperty(this, LG, {
          value: uV
        }), Object.defineProperty(this, jG, {
          value: dV
        }), Object.defineProperty(this, MG, {
          value: YV
        }), Object.defineProperty(this, rG, {
          value: VV
        }), Object.defineProperty(this, bG, {
          value: GV
        }), Object.defineProperty(this, qG, {
          value: iV
        }), Object.defineProperty(this, aG, {
          value: wV
        }), Object.defineProperty(this, ZG, {
          value: TV
        }), Object.defineProperty(this, fG, {
          value: oV
        }), Object.defineProperty(this, nG, {
          value: SV
        }), Object.defineProperty(this, pG, {
          value: XV
        }), Object.defineProperty(this, lG, {
          value: CV
        }), Object.defineProperty(this, RG, {
          value: eV
        }), Object.defineProperty(this, UG, {
          value: kV
        }), Object.defineProperty(this, yG, {
          value: FG
        }), Object.defineProperty(this, AG, {
          value: BG
        }), Object.defineProperty(this, kG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, SG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, TG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, GG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, VG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cG, {
          writable: !0,
          value: void 0
        }), (0, ji.d)(this, cG)[cG] = new Ii({
          ensureLoaded: () => (0, ji.d)(this, qG)[qG]("edited"),
          recorderCall: (kk, ek) => {
            ek && (0, ji.d)(this, yG)[yG]("an edited save's stage");
            const Ck = (0, ji.d)(this, mG)[mG](((ek, Ck) => (kk(ek, Ck), !0)));
            return null !== Ck && void 0 !== Ck && Ck
          },
          beginSave: kk.beginSave,
          givenUp: kk.givenUp
        })
      }
      get active() {
        return null !== (0, ji.d)(this, eG)[eG]
      }
      get trapped() {
        return (0, ji.d)(this, XG)[XG]
      }
      get busy() {
        return (0, ji.d)(this, SG)[SG]
      }
      get loading() {
        return null !== (0, ji.d)(this, wG)[wG]
      }
      prefetch() {
        (0, ji.d)(this, oG)[oG] || (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, ji.d)(this, GG)[GG] = !0, (0, ji.d)(this, lG)[lG]("clip")
      }
      gateOpened() {
        (0, ji.d)(this, VG)[VG] && (0, ji.d)(this, lG)[lG]("gate")
      }
      gateClosed() {
        (0, ji.d)(this, ZG)[ZG]()
      }
      prefs(kk, ek) {
        (0, ji.d)(this, dG)[dG] = {
          on: kk,
          seconds: ek
        }, (0, ji.d)(this, DG)[DG](Pk.ud.Prefs, Wi(kk, ek)), kk || (0, ji.d)(this, ZG)[ZG](), (0, ji.d)(this, lG)[lG]("clip")
      }
      control(kk) {
        const ek = function(kk) {
          return new Uint8Array([kk, 0, 0, 0])
        }(kk);
        if (Ni.has(kk)) {
          if (!(0, ji.d)(this, XG)[XG]) return (0, ji.d)(this, eG)[eG] ? void(0, ji.d)(this, DG)[DG](Pk.ud.Control, ek) : ((0, ji.d)(this, KG)[KG] = ek, void(0, ji.d)(this, aG)[aG]("press"));
          this.deps.failed(gi)
        } else(0, ji.d)(this, oG)[oG] || this.deps.coreCommand(Pk.ud.Control, ek)
      }
      session(kk) {
        (0, ji.d)(this, uG)[uG] = kk, (0, ji.d)(this, AG)[AG](kk)
      }
      filePartDone(kk, ek) {
        (0, ji.d)(this, DG)[DG](Pk.ud.FilePartDone, function(kk, ek) {
          const Ck = new Uint8Array(8),
            Xk = new DataView(Ck.buffer);
          return Xk.setUint32(0, kk, !0), Xk.setUint32(4, ek, !0), Ck
        }(kk, ek))
      }
      fileDone(kk) {
        return (0, ji.d)(this, DG)[DG](Pk.ud.FileDone, function(kk) {
          const ek = new Uint8Array(4);
          return new DataView(ek.buffer).setUint32(0, kk, !0), ek
        }(kk)), (0, ji.d)(this, rG)[rG]()
      }
      saveEdited(kk) {
        return (0, ji.d)(this, yG)[yG]("saveEdited"), (0, ji.d)(this, cG)[cG].start(kk)
      }
      afterFrame() {
        if (!(0, ji.d)(this, eG)[eG]) return;
        "read" === (0, ji.d)(this, cG)[cG].beforeRecorderStep() && (0, ji.d)(this, rG)[rG]();
        const kk = (0, ji.d)(this, TG)[TG];
        (0, ji.d)(this, TG)[TG] = null;
        const ek = (0, ji.d)(this, eG)[eG],
          Ck = (0, ji.d)(this, CG)[CG];
        if (!ek || !Ck) return void(null === kk || void 0 === kk || kk.resolve((0, ji.d)(this, XG)[XG] ? "trapped" : "od"));
        const {
          core: Xk
        } = this.deps, Sk = Xk.Vkk(2);
        let Tk, wk, ik, Gk, Vk = 0,
          Yk = 0;
        if (0 !== Sk) {
          var dk, uk;
          const kk = (0, ji.d)(this, WG)[WG]();
          Vk = null !== (dk = kk[Sk >>> 2]) && void 0 !== dk ? dk : 0, Yk = null !== (uk = kk[1 + (Sk >>> 2)]) && void 0 !== uk ? uk : 0
        }
        try {
          if (Yk > 0) {
            const kk = ek.feed(Yk);
            0 !== kk && (0, ji.d)(this, HG)[HG](Ck).set((0, ji.d)(this, tG)[tG]().subarray(Vk, Vk + Yk), kk)
          }
          Tk = ek.step(), wk = ek.Nek(), ik = ek.Bek(), Gk = ek.Fek()
        } catch (Qk) {
          if (!(0, ji.d)(this, gG)[gG](Qk)) throw null === kk || void 0 === kk || kk.resolve("od"), Qk;
          return void(null === kk || void 0 === kk || kk.resolve("trapped"))
        }
        if (Tk > 0) {
          const kk = Xk.wkk(2, Tk);
          0 !== kk && (0, ji.d)(this, tG)[tG]().set((0, ji.d)(this, HG)[HG](Ck).subarray(wk, wk + Tk), kk)
        }
        if (ik > 0) {
          (0, ji.d)(this, QG)[QG] = [];
          try {
            this.deps.events(new Uint8Array(Ck.buffer, Gk, ik), Ck)
          } catch (Qk) {
            throw null === kk || void 0 === kk || kk.resolve("od"), Qk
          } finally {
            const kk = (0, ji.d)(this, QG)[QG];
            (0, ji.d)(this, QG)[QG] = null;
            for (const [ek, Ck] of kk)(0, ji.d)(this, DG)[DG](ek, Ck)
          }
        }
        const Kk = (0, ji.d)(this, RG)[RG]();
        if (!(0, ji.d)(this, UG)[UG]() && !Kk) return (0, ji.d)(this, EG)[EG](), void(null === kk || void 0 === kk || kk.resolve("od"));
        Kk !== (0, ji.d)(this, SG)[SG] && null !== (0, ji.d)(this, eG)[eG] && ((0, ji.d)(this, SG)[SG] = Kk, this.deps.busyOrModuleChanged()), null === kk || void 0 === kk || kk.resolve((0, ji.d)(this, hG)[hG]())
      }
      dispose() {
        (0, ji.d)(this, oG)[oG] = !0, (0, ji.d)(this, EG)[EG]()
      }
    }

    function BG(kk) {
      (0, ji.d)(this, DG)[DG](Pk.ud.Session, function(kk) {
        const ek = new TextEncoder,
          Ck = ek.encode(kk.game).subarray(0, 65535),
          Xk = ek.encode(kk.lobby).subarray(0, 65535),
          Sk = new Uint8Array(22 + Ck.length + 2 + Xk.length),
          Tk = new DataView(Sk.buffer);
        Tk.setFloat64(0, kk.unixMs, !0), Tk.setBigUint64(8, BigInt.asUintN(64, kk.session), !0), Tk.setUint8(16, kk.lobbyType);
        let wk = 20;
        for (const ik of [Ck, Xk]) Tk.setUint16(wk, ik.length, !0), Sk.set(ik, wk + 2), wk += 2 + ik.length;
        return Sk
      }({
        ...kk,
        unixMs: this.deps.unixNow()
      }))
    }

    function FG(kk) {
      false
    }

    function kV() {
      var kk, ek;
      return null !== (kk = null === (ek = (0, ji.d)(this, dG)[dG]) || void 0 === ek ? void 0 : ek.on) && void 0 !== kk && kk
    }

    function eV() {
      const kk = (0, ji.d)(this, eG)[eG];
      let ek = !0;
      if (kk) try {
        ek = kk.busy()
      } catch (Ck) {
        if (!(0, ji.d)(this, gG)[gG](Ck)) throw Ck
      }
      return ek || (0, ji.d)(this, cG)[cG].active
    }

    function CV(kk) {
      (0, ji.d)(this, UG)[UG]() && ((0, ji.d)(this, GG)[GG] ? (0, ji.d)(this, aG)[aG](kk) : (0, ji.d)(this, pG)[pG]())
    }

    function XV() {
      if ((0, ji.d)(this, YG)[YG] || (0, ji.d)(this, oG)[oG] || (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || !this.deps.loadsAhead()) return;
      (0, ji.d)(this, YG)[YG] = !0;
      const kk = (0, ji.d)(this, iG)[iG],
        ek = ++Bi,
        Ck = performance.now();
      this.deps.load().then((Xk => {
        (0, ji.d)(this, nG)[nG](Xk, "clip", "loading", Ck), kk !== (0, ji.d)(this, iG)[iG] && (0, ji.d)(this, fG)[fG](ek)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", kk)
      }))
    }

    function SV(kk, ek, Ck, Xk) {
      try {
        const Sk = kk.mek();
        if ("object" !== typeof Sk || null === Sk || Fi.has(Sk)) return;
        Fi.add(Sk), this.deps.loaded(ek, Ck, performance.now() - Xk)
      } catch (Sk) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Sk)
      }
    }

    function oV(kk) {
      kk === Bi && this.deps.unload()
    }

    function TV() {
      !(0, ji.d)(this, YG)[YG] || (0, ji.d)(this, eG)[eG] || (0, ji.d)(this, wG)[wG] || (0, ji.d)(this, EG)[EG]()
    }
    async function wV(kk) {
      if (!(0, ji.d)(this, oG)[oG]) return this.deps.allowed() ? void await (0, ji.d)(this, qG)[qG](kk) : ((0, ji.d)(this, KG)[KG] = null, void((0, ji.d)(this, VG)[VG] = !0));
      (0, ji.d)(this, KG)[KG] = null
    }

    function iV(kk) {
      return (0, ji.d)(this, XG)[XG] || (0, ji.d)(this, oG)[oG] ? Promise.resolve(!1) : (0, ji.d)(this, eG)[eG] ? Promise.resolve(!0) : ((0, ji.d)(this, VG)[VG] = !1, (0, ji.d)(this, wG)[wG] ??= (0, ji.d)(this, bG)[bG](kk), (0, ji.d)(this, wG)[wG])
    }
    async function GV(kk) {
      let ek = !1;
      try {
        return ek = await (0, ji.d)(this, jG)[jG](kk), ek
      } finally {
        ek || ((0, ji.d)(this, KG)[KG] = null), (0, ji.d)(this, wG)[wG] = null
      }
    }

    function VV() {
      if (!(0, ji.d)(this, eG)[eG]) return Promise.resolve((0, ji.d)(this, XG)[XG] ? "trapped" : "od");
      if (!(0, ji.d)(this, TG)[TG]) {
        let kk = () => {};
        const ek = new Promise((ek => {
          kk = ek
        }));
        (0, ji.d)(this, TG)[TG] = {
          promise: ek,
          resolve: kk
        }
      }
      return (0, ji.d)(this, TG)[TG].promise
    }

    function YV(kk) {
      const ek = (0, ji.d)(this, TG)[TG];
      (0, ji.d)(this, TG)[TG] = null, null === ek || void 0 === ek || ek.resolve(kk)
    }
    async function dV(kk) {
      let ek = (0, ji.d)(this, kG)[kG];
      if (!ek) {
        const Ck = (0, ji.d)(this, iG)[iG],
          Sk = ++Bi,
          Tk = (0, ji.d)(this, GG)[GG] ? "in_game" : "loading",
          wk = performance.now();
        try {
          ek = await this.deps.load()
        } catch (Xk) {
          return Ck === (0, ji.d)(this, iG)[iG] && await (0, ji.d)(this, vG)[vG](Xk), !1
        }
        if ((0, ji.d)(this, nG)[nG](ek, kk, Tk, wk), Ck !== (0, ji.d)(this, iG)[iG]) return (0, ji.d)(this, fG)[fG](Sk), !1;
        const ik = ek,
          Gk = (0, ji.d)(this, OG)[OG]((() => ik.xkk()));
        if (void 0 === Gk) return !1;
        const Vk = this.deps.core.ckk();
        if (Gk !== Vk) return await (0, ji.d)(this, vG)[vG](new Error(`recorder port version ${Gk}, the core's ${Vk}`)), !1;
        (0, ji.d)(this, kG)[kG] = ek
      }
      const Ck = ek;
      try {
        if (!(0, ji.d)(this, OG)[OG]((() => ((0, ji.d)(this, eG)[eG] = new Ck.gek, (0, ji.d)(this, CG)[CG] = Ck.mek(), !0)))) return !1;
        (0, ji.d)(this, zG)[zG]();
        const kk = (0, ji.d)(this, KG)[KG];
        return (0, ji.d)(this, KG)[KG] = null, kk && (0, ji.d)(this, DG)[DG](Pk.ud.Control, kk), (0, ji.d)(this, LG)[LG]()
      } catch (Xk) {
        return (0, ji.d)(this, EG)[EG](), await (0, ji.d)(this, vG)[vG](Xk), !1
      }
    }

    function uV() {
      return this.deps.core.Gkk(0), 1 === this.deps.core.Gkk(1) || ((0, ji.d)(this, EG)[EG](), this.deps.failed(Oi), !1)
    }

    function KV() {
      (0, ji.d)(this, dG)[dG] && (0, ji.d)(this, DG)[DG](Pk.ud.Prefs, Wi((0, ji.d)(this, dG)[dG].on, (0, ji.d)(this, dG)[dG].seconds)), (0, ji.d)(this, uG)[uG] && (0, ji.d)(this, AG)[AG]((0, ji.d)(this, uG)[uG])
    }

    function QV() {
      return mi({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var kk, ek;
          return null !== (kk = null === (ek = (0, ji.d)(this, dG)[dG]) || void 0 === ek ? void 0 : ek.seconds) && void 0 !== kk ? kk : 0
        },
        trapped: () => (0, ji.d)(this, XG)[XG],
        busy: () => (0, ji.d)(this, RG)[RG](),
        loadInFlight: () => (0, ji.d)(this, wG)[wG],
        pK: () => (0, ji.d)(this, oG)[oG],
        unload: () => {
          (0, ji.d)(this, EG)[EG]()
        },
        load: () => (0, ji.d)(this, qG)[qG]("recycle")
      })
    }

    function JV(kk, ek) {
      (0, ji.d)(this, QG)[QG] ? (0, ji.d)(this, QG)[QG].push([kk, ek]): (0, ji.d)(this, mG)[mG](((Ck, Xk) => {
        const Sk = Ck.Oek(ek.length);
        0 !== Sk && (new Uint8Array(Xk.buffer, Sk, ek.length).set(ek), Ck.command(kk, ek.length))
      }))
    }

    function PV() {
      (0, ji.d)(this, iG)[iG]++, (0, ji.d)(this, YG)[YG] = !1, (0, ji.d)(this, MG)[MG]("od"), (0, ji.d)(this, cG)[cG].stop(), this.deps.core.Gkk(0), (0, ji.d)(this, IG)[IG](), (0, ji.d)(this, XG)[XG] || ((0, ji.d)(this, kG)[kG] = null, this.deps.unload()), (0, ji.d)(this, sG)[sG]()
    }

    function xV() {
      (0, ji.d)(this, SG)[SG] = !1, this.deps.busyOrModuleChanged()
    }

    function cV() {
      (0, ji.d)(this, mG)[mG]((kk => {
        kk.free()
      })), (0, ji.d)(this, eG)[eG] = null, (0, ji.d)(this, CG)[CG] = null, (0, ji.d)(this, xG)[xG] = null
    }

    function AV() {
      var kk;
      const ek = this.deps.coreBuffer();
      return (null === (kk = (0, ji.d)(this, JG)[JG]) || void 0 === kk ? void 0 : kk.buffer) !== ek && ((0, ji.d)(this, JG)[JG] = new Uint8Array(ek)), (0, ji.d)(this, JG)[JG]
    }

    function yV() {
      var kk;
      const ek = this.deps.coreBuffer();
      return (null === (kk = (0, ji.d)(this, PG)[PG]) || void 0 === kk ? void 0 : kk.buffer) !== ek && ((0, ji.d)(this, PG)[PG] = new Uint32Array(ek, 0, ek.byteLength >>> 2)), (0, ji.d)(this, PG)[PG]
    }

    function UV(kk) {
      var ek;
      const Ck = kk.buffer;
      return (null === (ek = (0, ji.d)(this, xG)[xG]) || void 0 === ek ? void 0 : ek.buffer) !== Ck && ((0, ji.d)(this, xG)[xG] = new Uint8Array(Ck)), (0, ji.d)(this, xG)[xG]
    }
    async function RV(kk) {
      await this.deps.staleOr(kk, (() => {
        this.deps.failed(Oi)
      }))
    }

    function lV(kk) {
      const ek = (0, ji.d)(this, eG)[eG],
        Ck = (0, ji.d)(this, CG)[CG];
      if (ek && Ck) return (0, ji.d)(this, OG)[OG]((() => kk(ek, Ck)))
    }

    function pV(kk) {
      if (!(0, ji.d)(this, XG)[XG]) try {
        return kk()
      } catch (ek) {
        if (!(0, ji.d)(this, gG)[gG](ek)) throw ek;
        return
      }
    }

    function nV(kk) {
      return kk instanceof WebAssembly.RuntimeError && ((0, ji.d)(this, XG)[XG] = !0, (0, ji.d)(this, eG)[eG] = null, (0, ji.d)(this, CG)[CG] = null, (0, ji.d)(this, xG)[xG] = null, (0, ji.d)(this, kG)[kG] = null, (0, ji.d)(this, KG)[KG] = null, (0, ji.d)(this, sG)[sG](), (0, ji.d)(this, MG)[MG]("trapped"), this.deps.core.Gkk(0), (0, ji.d)(this, cG)[cG].stop(), this.deps.crash(this.deps.markTrapped(kk)), this.deps.failed(gi), !0)
    }
    var fV = Ck(54928);
    const ZV = new Map([
      ["skyblock", () => Ck.e(70).then((() => Ck(66188)))]
    ]);

    function aV(kk) {
      const ek = ZV.get(kk);
      return ek ? ek().then((() => {
        const ek = (0, fV.d)(kk);
        if (!ek) throw new Error(`${kk}'s replay hook module registered no hook`);
        return ek
      })) : null
    }
    class qV {
      constructor(kk) {
        this.deps = kk, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(kk) {
        if (this.pending.clear(), kk === this.game && null !== this.hook) return void(this.all = !0);
        const ek = ++this.generation;
        this.game = kk, this.hook = null, this.all = !1;
        const Ck = this.deps.loadHook(kk);
        null === Ck || void 0 === Ck || Ck.then((kk => {
          ek === this.generation && (this.hook = kk, this.all = !0)
        }), (kk => {
          ek === this.generation && this.deps.onError(kk)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(kk) {
        null === this.hook || this.all || this.pending.set(kk, !0)
      }
      entityInfoChanged(kk) {
        null === this.hook || this.all || this.pending.has(kk) || this.pending.set(kk, !1)
      }
      flush(kk) {
        const {
          hook: ek
        } = this;
        if (null === ek || !kk || !this.all && 0 === this.pending.size) return;
        const Ck = this.deps.cmd();
        if (null === Ck) return;
        const {
          api: Xk
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: kk,
            count: ek
          } = CT(Xk, this.ids);
          this.ids = kk;
          for (let Ck = 0; Ck < ek; Ck++) this.pending.set(kk[Ck], !0)
        }
        const Sk = this.ids = XT(this.ids, this.pending.size);
        let Tk = 0;
        for (const Vk of this.pending.keys()) Sk[Tk++] = Vk;
        const wk = [],
          ik = ST(Xk, Sk, Tk, ((kk, ek) => {
            null !== ek && wk.push({
              serverId: kk,
              info: ek,
              spawned: !0 === this.pending.get(kk)
            })
          }));
        if (ik) {
          this.pending.clear();
          for (const {
              serverId: kk,
              info: Xk,
              spawned: Sk
            }
            of wk) try {
            ek(Xk, {
              setFacingTolerance: ek => {
                null === ek && Sk || Ro(Ck, kk, ek) || this.pending.set(kk, Sk)
              }
            })
          } catch (Gk) {
            this.deps.onError(Gk)
          }
        }
      }
    }
    var bV = (0, Li.b)("bindings"),
      rV = (0, Li.b)("module"),
      MV = (0, Li.b)("memory"),
      jV = (0, Li.b)("trapped"),
      LV = (0, Li.b)("generation"),
      zV = (0, Li.b)("loading"),
      hV = (0, Li.b)("lend"),
      DV = (0, Li.b)("givenUp"),
      EV = (0, Li.b)("afterSave"),
      sV = (0, Li.b)("opens"),
      IV = (0, Li.b)("saveAskedAt"),
      tV = (0, Li.b)("unload"),
      WV = (0, Li.b)("dropModule"),
      HV = (0, Li.b)("loadFailed"),
      vV = (0, Li.b)("saveReadsBody"),
      mV = (0, Li.b)("command"),
      OV = (0, Li.b)("call"),
      gV = (0, Li.b)("guard"),
      NV = (0, Li.b)("trapOn");
    class BV {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, NV, {
          value: TY
        }), Object.defineProperty(this, gV, {
          value: oY
        }), Object.defineProperty(this, OV, {
          value: SY
        }), Object.defineProperty(this, mV, {
          value: XY
        }), Object.defineProperty(this, vV, {
          get: CY,
          set: void 0
        }), Object.defineProperty(this, HV, {
          value: eY
        }), Object.defineProperty(this, WV, {
          value: kY
        }), Object.defineProperty(this, tV, {
          value: FV
        }), Object.defineProperty(this, bV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jV, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LV, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zV, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sV, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, IV, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, ji.d)(this, rV)[rV] && null === (0, ji.d)(this, EV)[EV]
      }
      async open(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, ji.d)(this, jV)[jV]) return Pk.Fd.ModuleTrap;
        let Xk = (0, ji.d)(this, bV)[bV];
        if (!Xk) {
          const kk = (0, ji.d)(this, LV)[LV];
          (0, ji.d)(this, zV)[zV]++;
          try {
            Xk = await this.deps.load()
          } catch (Tk) {
            return (0, ji.d)(this, zV)[zV]--, kk !== (0, ji.d)(this, LV)[LV] ? "stopped" : (0, ji.d)(this, HV)[HV](Tk, ek)
          }
          if ((0, ji.d)(this, zV)[zV]--, kk !== (0, ji.d)(this, LV)[LV]) return (0, ji.d)(this, bV)[bV] || 0 !== (0, ji.d)(this, zV)[zV] || (0, ji.d)(this, jV)[jV] || this.deps.unload(), "stopped";
          if ((0, ji.d)(this, jV)[jV]) return Pk.Fd.ModuleTrap;
          const Ck = Xk.xkk(),
            Sk = this.deps.core.ckk();
          if (Ck !== Sk) return (0, ji.d)(this, HV)[HV](new Error(`replay port version ${Ck}, the core's ${Sk}`), ek);
          (0, ji.d)(this, bV)[bV] = Xk
        }
        if (!(0, ji.d)(this, rV)[rV]) {
          const kk = Xk;
          if (!(0, ji.d)(this, gV)[gV]((() => {
              (0, ji.d)(this, rV)[rV] = new kk.kCk, (0, ji.d)(this, MV)[MV] = kk.eCk()
            }))) return Pk.Fd.ModuleTrap
        }
        let Sk = !1;
        return (0, ji.d)(this, OV)[OV](((ek, Xk) => {
          null !== (0, ji.d)(this, EV)[EV] && ek.step(0, 0);
          const Tk = ek.stage(kk.length);
          0 !== Tk && (new Uint8Array(Xk.buffer, Tk, kk.length).set(kk), ek.open(), null !== Ck && ek.CCk(Ck), (0, ji.d)(this, DV)[DV] = (0, ji.d)(this, hV)[hV], (0, ji.d)(this, EV)[EV] = null, (0, ji.d)(this, sV)[sV]++, Sk = !0)
        })) ? Sk ? "opening" : Pk.Fd.TooLarge : Pk.Fd.ModuleTrap
      }
      beforeFrame(kk) {
        const ek = (0, ji.d)(this, rV)[rV],
          Ck = (0, ji.d)(this, MV)[MV];
        if (!ek || !Ck || null !== (0, ji.d)(this, EV)[EV]) return;
        const {
          core: Xk
        } = this.deps, Sk = Xk.Jkk(kk);
        if (Sk < 0) return;
        const Tk = Math.floor(Sk);
        let wk, ik;
        try {
          wk = ek.step(Tk, Sk - Tk), ik = ek.Nek()
        } catch (Vk) {
          return void(0, ji.d)(this, NV)[NV](Vk)
        }
        const Gk = Xk.wkk(1, wk);
        if (0 === Gk) {
          const kk = (0, ji.d)(this, OV)[OV]((kk => {
            kk.close()
          }));
          if (!kk) return;
          return (0, ji.d)(this, vV)[vV] ? (0, ji.d)(this, EV)[EV] = "drop" : (0, ji.d)(this, WV)[WV](), void Xk.Qkk(Pk.Fd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Gk, wk).set(new Uint8Array(Ck.buffer, ik, wk))
      }
      follow(kk) {
        (0, ji.d)(this, mV)[mV]((ek => {
          ek.CCk(kk)
        }))
      }
      play() {
        (0, ji.d)(this, mV)[mV]((kk => {
          kk.play()
        }))
      }
      pause() {
        (0, ji.d)(this, mV)[mV]((kk => {
          kk.pause()
        }))
      }
      seek(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.seek(kk, ek)
        }))
      }
      setMark(kk, ek) {
        return (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.XCk(kk, ek)
        }))
      }
      addKeyframe(kk, ek) {
        return (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.SCk(kk[0], kk[1], kk[2], ek[0], ek[1], ek[2])
        }))
      }
      setKeyframe(kk, ek) {
        return (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.oCk(kk, ek)
        }))
      }
      moveKeyframe(kk, ek) {
        return (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.TCk(kk, ek)
        }))
      }
      deleteKeyframes(kk, ek) {
        return (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.wCk(kk, ek)
        }))
      }
      crop(kk, ek) {
        return null === (0, ji.d)(this, hV)[hV] && (0, ji.d)(this, mV)[mV]((Ck => {
          Ck.crop(kk, ek)
        }))
      }
      beginSave() {
        const kk = (0, ji.d)(this, IV)[IV];
        if ((0, ji.d)(this, IV)[IV] = null, null !== kk && kk !== (0, ji.d)(this, sV)[sV]) return null;
        let ek = 0,
          Ck = null;
        if ((0, ji.d)(this, OV)[OV](((kk, Xk) => {
            ek = kk.save(), 0 !== ek && (Ck = new Uint8Array(Xk.buffer, kk.iCk(), kk.GCk()).slice())
          })), 0 === ek || !Ck) return null;
        const Xk = {
          headLen: ek,
          editState: Ck,
          givenUp: () => (0, ji.d)(this, DV)[DV] === Xk,
          head: (kk, ek) => {
            if ((0, ji.d)(this, hV)[hV] !== Xk || !(0, ji.d)(this, vV)[vV]) return null;
            let Ck = null;
            return (0, ji.d)(this, OV)[OV](((Xk, Sk) => {
              const Tk = Xk.VCk();
              0 !== Tk && kk >= 0 && ek >= 0 && kk + ek <= Tk && (Ck = new Uint8Array(Sk.buffer, Xk.YCk() + kk, ek))
            })), Ck
          },
          end: () => {
            if ((0, ji.d)(this, hV)[hV] !== Xk) return;
            (0, ji.d)(this, hV)[hV] = null, (0, ji.d)(this, DV)[DV] = null, (0, ji.d)(this, OV)[OV]((kk => {
              kk.dCk()
            }));
            const kk = (0, ji.d)(this, EV)[EV];
            (0, ji.d)(this, EV)[EV] = null, "unload" === kk ? (0, ji.d)(this, tV)[tV]() : "drop" === kk && (0, ji.d)(this, WV)[WV]()
          }
        };
        return (0, ji.d)(this, hV)[hV] = Xk, Xk
      }
      askSave() {
        (0, ji.d)(this, IV)[IV] = (0, ji.d)(this, sV)[sV]
      }
      setSpeed(kk) {
        (0, ji.d)(this, mV)[mV]((ek => {
          ek.uCk(kk)
        }))
      }
      setCameraMode(kk) {
        (0, ji.d)(this, mV)[mV]((ek => {
          ek.KCk(kk)
        }))
      }
      close() {
        (0, ji.d)(this, mV)[mV]((kk => {
          kk.close()
        }))
      }
      stop() {
        (0, ji.d)(this, LV)[LV]++, (0, ji.d)(this, vV)[vV] && ((0, ji.d)(this, OV)[OV]((kk => {
          kk.close()
        })), (0, ji.d)(this, rV)[rV]) ? (0, ji.d)(this, EV)[EV] = "unload" : (0, ji.d)(this, tV)[tV]()
      }
    }

    function FV() {
      (0, ji.d)(this, WV)[WV](), (0, ji.d)(this, jV)[jV] || ((0, ji.d)(this, bV)[bV] = null, this.deps.unload())
    }

    function kY() {
      (0, ji.d)(this, OV)[OV]((kk => {
        kk.free()
      })), (0, ji.d)(this, rV)[rV] = null, (0, ji.d)(this, MV)[MV] = null
    }
    async function eY(kk, ek) {
      return await this.deps.staleOr(kk, (() => {}), {
        beforeReload: ek
      }) ? "reloading" : Pk.Fd.ModuleLoad
    }

    function CY() {
      return null !== (0, ji.d)(this, hV)[hV] && (0, ji.d)(this, DV)[DV] !== (0, ji.d)(this, hV)[hV]
    }

    function XY(kk) {
      return null === (0, ji.d)(this, EV)[EV] && (0, ji.d)(this, OV)[OV](kk)
    }

    function SY(kk) {
      const ek = (0, ji.d)(this, rV)[rV],
        Ck = (0, ji.d)(this, MV)[MV];
      return !(!ek || !Ck) && (0, ji.d)(this, gV)[gV]((() => {
        kk(ek, Ck)
      }))
    }

    function oY(kk) {
      if ((0, ji.d)(this, jV)[jV]) return !1;
      try {
        return kk(), !0
      } catch (ek) {
        return (0, ji.d)(this, NV)[NV](ek), !1
      }
    }

    function TY(kk) {
      if (!(kk instanceof WebAssembly.RuntimeError)) throw kk;
      (0, ji.d)(this, jV)[jV] = !0, (0, ji.d)(this, rV)[rV] = null, (0, ji.d)(this, MV)[MV] = null, (0, ji.d)(this, bV)[bV] = null, this.deps.crash(this.deps.markTrapped(kk)), this.deps.core.Qkk(Pk.Fd.ModuleTrap)
    }
    var wY = Ck(10323),
      iY = Ck(45085);
    const GY = "[bloxd-wasm-client]";
    const VY = String(Gi);

    function YY(kk) {
      return null === kk || kk === VY ? void 0 : kk
    }

    function dY(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik;
      switch (kk.what) {
        case Pk.Nd.FlyingText: {
          let ek;
          try {
            ek = JSON.parse(kk.contentJson)
          } catch (Vk) {
            return void console.warn(`${GY} a replay's flying text isn't JSON`, Vk)
          }
          Gk.k.Xd("forceFlyingMiddleMessage", {
            content: ek,
            TX: kk.TX,
            angle: kk.angle,
            wX: kk.wX
          });
          break
        }
        case Pk.Nd.PlayerKilled:
          (0, iY.d)({
            kind: "killed",
            body: {
              deadEId: null !== (ek = YY(kk.dead)) && void 0 !== ek ? ek : "",
              killerEId: YY(kk.killer),
              withItem: null !== (Ck = kk.withItem) && void 0 !== Ck ? Ck : "",
              killstreak: kk.killstreak
            }
          });
          break;
        case Pk.Nd.Killfeed:
          (0, iY.d)({
            kind: "custom",
            body: {
              killer: {
                eId: YY(kk.killerId),
                name: null !== (Xk = kk.killerName) && void 0 !== Xk ? Xk : void 0,
                colour: null !== (Sk = kk.killerColour) && void 0 !== Sk ? Sk : void 0
              },
              victim: {
                eId: YY(kk.victimId),
                name: null !== (Tk = kk.victimName) && void 0 !== Tk ? Tk : void 0,
                colour: null !== (wk = kk.victimColour) && void 0 !== wk ? wk : void 0
              },
              withItem: null !== (ik = kk.withItem) && void 0 !== ik ? ik : ""
            }
          })
      }
    }
    const uY = "[bloxd-wasm-client]";

    function KY(kk) {
      if (void 0 === kk || null === kk || "" === kk) return null;
      const ek = Number(kk);
      return Number.isInteger(ek) && ek > Gi && ek <= 2147483647 ? ek : null
    }

    function QY(kk) {
      return {
        id: KY(kk.eId),
        name: "string" === typeof kk.name ? kk.name : null,
        colour: "string" === typeof kk.colour ? kk.colour : null
      }
    }

    function JY(kk) {
      const ek = (0, ci.g)(VT.Wc.PlayerKilled, (ek => {
          var Ck, Xk;
          const Sk = (0, xi.j)(ek);
          if (!(0, xi.e)(Sk)) return;
          const {
            deadEId: Tk,
            killerEId: wk,
            withItem: ik,
            killstreak: Gk
          } = Sk;
          kk.recordPlayerKilled(null !== (Ck = KY(Tk)) && void 0 !== Ck ? Ck : Gi, null !== (Xk = KY(wk)) && void 0 !== Xk ? Xk : Gi, "number" === typeof Gk ? Gk : 0, "string" === typeof ik ? ik : "")
        })),
        Ck = (0, ci.g)(VT.Wc.CustomKillfeed, (ek => {
          const Ck = (0, xi.j)(ek);
          if (!(0, xi.e)(Ck) || !(0, xi.e)(Ck.killer) || !(0, xi.e)(Ck.victim)) return;
          const {
            killer: Xk,
            victim: Sk,
            withItem: Tk
          } = Ck;
          kk.recordKillfeed(QY(Xk), QY(Sk), "string" === typeof Tk ? Tk : null)
        }));
      return () => {
        ek(), Ck()
      }
    }

    function PY(kk) {
      let ek = null;
      const Ck = () => {
        const {
          enableClipping: Ck,
          clipDurationSeconds: Xk
        } = HX.b.get("clientEscMenuOptions"), Sk = `${Ck}:${Xk}`;
        Sk !== ek && (ek = Sk, kk.recorder.setPrefs(Ck, Xk))
      };
      return Ck(), (0, Gk.l)("appManagerUpdated|clientEscMenuOptions", Ck)
    }

    function xY(kk) {
      return !0 === kk.get("canRecordReplays")
    }

    function cY(kk) {
      return !1 === kk.get("canRecordReplays")
    }
    const AY = "replayModule",
      yY = "recorderModule",
      UY = 64 << 20;

    function RY(kk, ek, Ck) {
      return function() {
        return kk.isStopped ? Ck : ek(...arguments)
      }
    }
    const lY = {
      open: () => Promise.reject(new Error(Bw.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function pY() {
      return Ck.e(92).then((() => Ck(66159)))
    }

    function nY(kk) {
      (0, Bw.l)({
        text: kk,
        type: "Error"
      })
    }
    class fY {
      constructor(kk) {
        this.deps = kk, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ek,
          api: Xk,
          core: Sk
        } = kk, Tk = () => kk.memory().buffer, ik = () => ek.isStopped ? null : ek.rings.cmd, Gk = RY(ek, ((kk, ek) => Sk.wkk(kk, ek)), 0), Vk = () => Sk.ckk();
        let Yk = null;
        this.replay = new BV({
          core: {
            Jkk: RY(ek, (kk => Sk.Jkk(kk)), -1),
            wkk: Gk,
            ckk: Vk,
            Qkk: RY(ek, (kk => {
              Sk.Qkk(kk)
            }), void 0)
          },
          coreBuffer: Tk,
          load: async () => (Yk = await Ck.e(93).then((() => Ck(66176))), Yk.loadReplayModule()),
          unload: () => {
            var kk;
            null === (kk = Yk) || void 0 === kk || kk.unloadReplayModule()
          },
          markTrapped: kk => Yk ? Yk.markReplayTrapped(kk) : new Error(String(kk)),
          staleOr: (ek, Ck, Xk) => kk.staleOr(AY, ek, Ck, Xk),
          crash: ek => {
            kk.reportFault(AY, ek)
          }
        });
        let dk = null;
        const uk = () => {
          var kk, ek;
          return null !== (kk = null === (ek = dk) || void 0 === ek ? void 0 : ek.recorderMemoryBytes()) && void 0 !== kk ? kk : 0
        };
        this.recorder = new NG({
          core: {
            Gkk: RY(ek, (kk => Sk.Gkk(kk)), 0),
            Vkk: RY(ek, (kk => Sk.Vkk(kk)), 0),
            wkk: Gk,
            ckk: Vk
          },
          coreCommand: (kk, ek) => {
            var Ck, Xk;
            return null !== (Ck = null === (Xk = ik()) || void 0 === Xk ? void 0 : Xk.writeCmd(kk, 0, ek)) && void 0 !== Ck && Ck
          },
          coreBuffer: Tk,
          load: async () => (dk = await pY(), dk.loadRecorderModule()),
          prefetch: () => {
            pY().then((kk => kk.prefetchRecorderModule())).catch((kk => {
              console.warn(`${uY} the recorder module didn't prefetch, so a save loads it:`, kk)
            }))
          },
          unload: () => {
            var kk;
            null === (kk = dk) || void 0 === kk || kk.unloadRecorderModule()
          },
          markTrapped: kk => dk ? dk.markRecorderTrapped(kk) : new Error(String(kk)),
          memoryBytes: uk,
          staleOr: (ek, Ck) => kk.staleOr(yY, ek, Ck),
          crash: ek => {
            kk.reportFault(yY, ek)
          },
          allowed: () => xY(kk.options),
          loadsAhead: () => !cY(kk.options) && (0, ei.b)(),
          loaded: (kk, ek, Ck) => {
            (0, Ow.S)({
              cause: kk,
              phase: ek,
              ms: Ck
            })
          },
          failed: kk => {
            this.runtime.recorder.stopped(), nY(kk)
          },
          events: (kk, ek) => {
            this.runtime.recorderEvents(kk, ek)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: nY,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Jk()
          }
        });
        const Kk = new ii({
          core: {
            jkk: RY(ek, (kk => Sk.jkk(kk)), 0),
            ukk: RY(ek, (() => {
              Sk.ukk()
            }), void 0),
            YK: RY(ek, (() => Sk.YK()), 0),
            Pkk: RY(ek, (() => Sk.Pkk()), 0)
          },
          buffer: Tk,
          apiView: () => Xk.apiView,
          cmd: ik,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new qV({
          api: Xk,
          cmd: ik,
          loadHook: aV,
          onError: kk => {
            console.warn(`${uY} the recorded game's replay hooks:`, kk)
          }
        });
        let Qk = null;
        const Jk = () => {
            var kk;
            const ek = (0, Ci.e)(Pk.recorder.current, this.recorder.busy, uk()),
              Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.recState) && void 0 !== kk ? kk : null;
            Ck !== Qk && (Qk = Ck, (0, ki._)())
          },
          Pk = new Pi({
            client: Kk,
            buffer: Tk,
            setHoldDraws: kk => {
              ek.setHoldDraws(kk)
            },
            notify: Bw.l,
            onRecorderState: () => {
              var kk;
              null === (kk = (0, Ci.j)()) || void 0 === kk || kk.recorderChanged(), Jk()
            },
            onViewerChange: () => {
              var kk;
              null === (kk = (0, Ci.j)()) || void 0 === kk || kk.viewerChanged()
            },
            onReplayOption: ek => {
              ! function(kk, ek) {
                var Ck, Xk;
                const Sk = VT.jc[ek.key];
                if (void 0 === Sk) return;
                let Tk = null !== (Ck = ek.value) && void 0 !== Ck ? Ck : JSON.parse(JSON.stringify(null !== (Xk = wY.e[Sk]) && void 0 !== Xk ? Xk : null));
                if (null !== ek.value && ek.key < VT.Jc.Environment && "string" === typeof Tk) try {
                  Tk = JSON.parse(Tk)
                } catch (wk) {
                  return void console.warn(`${GY} a replay's ${Sk} isn't JSON`, wk)
                }
                kk.applyNewClientOptions({
                  [Sk]: Tk
                })
              }(kk.options, ek)
            },
            onReplayUiEvent: dY,
            onReplayOpened: ek => {
              this.entityHooks.opened((0, wk.Kb)(ek)), kk.replayShaderPack(ek)
            },
            meshPending: () => {
              var kk, Ck;
              return null !== (kk = null === (Ck = ek.lastHeader) || void 0 === Ck ? void 0 : Ck.renderPending) && void 0 !== kk ? kk : 0
            },
            viewerOpen: Fw.b,
            download: kk => {
              (0, gw.i)(kk)
            },
            canDownload: gw.g
          });
        this.runtime = Pk, Xk.replay = Pk.sink, (0, Ci.r)(Pk, {
          memoryBytes: uk,
          busy: () => this.recorder.busy
        });
        const xk = new Ui({
          live: () => {
            var kk;
            return !ek.isStopped && !0 === (null === (kk = Pk.currentViewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          cmd: ik,
          dragScale: ri
        });
        var ck, Ak, yk;
        this.freecam = xk, (0, Ci.q)(xk), this.recordedOptions = function(kk, ek) {
          const Ck = VT.jc,
            Xk = Ck.map(((Ck, Xk) => ek.subscribe(Ck, (ek => {
              kk.setOption(Xk, ek)
            }))));
          return {
            sendAll() {
              kk.setAllOptions(Ck.map((kk => ek.get(kk))))
            },
            stop() {
              for (const kk of Xk) kk()
            }
          }
        }(Pk.recorder, kk.options), this.stops = [(0, yT.q)((kk => {
          xk.flush();
          try {
            this.replay.beforeFrame(kk)
          } catch (ek) {
            this.deps.reportFault("replayFrame", ek)
          }
        })), (0, yT.z)(((kk, ek) => {
          try {
            this.recorder.afterFrame(), ek && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Ck) {
            this.deps.reportFault("recorderFrame", Ck)
          }
          try {
            Pk.afterFrame(kk)
          } catch (Ck) {
            this.deps.reportFault("replayRuntime", Ck)
          }
        })), PY(Pk), (ck = kk.options, Ak = () => {
          this.recorder.gateOpened()
        }, yk = () => {
          this.recorder.gateClosed()
        }, ck.subscribe("canRecordReplays", (() => {
          xY(ck) ? Ak() : cY(ck) && yk()
        }))), () => {
          this.recordedOptions.stop()
        }, JY(Pk.recorder), (0, Ai.g)((kk => {
          let {
            action: ek,
            down: Ck
          } = kk;
          var Xk;
          Ck && (null === (Xk = (0, Ci.j)()) || void 0 === Xk || Xk.keyDown(ek))
        }))];
        const Uk = () => {
          const kk = Pk.currentViewer;
          return !0 === (null === kk || void 0 === kk ? void 0 : kk.isOpen) ? kk : null
        };
        (0, Nw.g)({
          open: (kk, ek) => this.open(kk, ek),
          replayKey: () => {
            var kk, ek;
            return null !== (kk = null === (ek = Uk()) || void 0 === ek ? void 0 : ek.id) && void 0 !== kk ? kk : null
          },
          maxBytes: UY,
          saveRefusal: () => {
            var kk, ek;
            return null !== (kk = null === (ek = Uk()) || void 0 === ek ? void 0 : ek.saveRefusal) && void 0 !== kk ? kk : null
          },
          encode: () => {
            var kk, ek;
            return null !== (kk = null === (ek = Uk()) || void 0 === ek ? void 0 : ek.save()) && void 0 !== kk ? kk : Promise.resolve(null)
          },
          fileHandle: () => {
            var kk, ek;
            return null !== (kk = null === (ek = Pk.currentViewer) || void 0 === ek ? void 0 : ek.fileHandle) && void 0 !== kk ? kk : null
          },
          markSaved: (kk, ek) => {
            var Ck;
            null === (Ck = Pk.currentViewer) || void 0 === Ck || Ck.markSaved(kk, ek)
          }
        })
      }
      netEvent(kk) {
        if ("connection" === kk.type)
          if (kk.phase === Pk._.Activated) {
            this.activeConn = kk.conn;
            const ek = this.deps.sessionInfo(kk.conn);
            null !== ek && (this.runtime.activated({
              lobbyType: (0, rk.n)(ek.lobbyName),
              gameNameWithVariation: ek.gameNameWithVariation,
              lobbyName: ek.lobbyName
            }), this.recordedOptions.sendAll())
          } else kk.phase !== Pk._.Left && kk.phase !== Pk._.Closed || kk.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const kk of this.stops) kk();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Ci.l)() === this.runtime && (0, Ci.r)(null), (0, Ci.k)() === this.freecam && (0, Ci.q)(null), (0, Nw.g)(lY), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(kk, ek) {
        const {
          running: Ck
        } = this.deps;
        if (Ck.isStopped) throw new Error(Bw.d.coreStopped.text);
        if (kk.byteLength > UY) throw new Error(Bw.d.cantOpen.text);
        const Xk = performance.now();
        let Sk;
        try {
          Sk = await async function(kk) {
            const ek = await kk.loadViewer();
            return ek.inPlayback || (0, yT.K)().leaveGame(null), ek
          }(this.runtime)
        } catch (Tk) {
          throw console.warn(`${uY} the replay viewer didn't load`, Tk), new Error(Bw.d.viewerLoadFailed.text)
        }
        if (Ck.isStopped) throw new Error(Bw.d.coreStopped.text);
        await Sk.open(kk, ek), (0, Ow.T)(performance.now() - Xk)
      }
    }
    var ZY = Ck(42312),
      aY = Ck(42399),
      qY = Ck(44948),
      bY = Ck(45052),
      rY = Ck(3577),
      MY = Ck(44980);
    class jY extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class LY extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${qY.b} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function zY(kk) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const ek = URL.createObjectURL(new Blob([kk], {
        type: "text/javascript"
      }));
      let Ck;
      try {
        Ck = new Worker(ek)
      } catch (Xk) {
        throw URL.revokeObjectURL(ek), Xk
      }
      return {
        worker: Ck,
        stop: () => {
          Ck.terminate(), URL.revokeObjectURL(ek)
        }
      }
    }
    const hY = new class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zY;
          this.start = kk, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(kk, ek) {
          return new Promise(((Ck, Xk) => {
            let Sk;
            try {
              var Tk;
              Sk = null !== (Tk = this.running) && void 0 !== Tk ? Tk : this.started()
            } catch (Gk) {
              return void Xk(Gk)
            }
            const wk = this.nextJob++;
            this.jobs.set(wk, {
              resolve: Ck,
              reject: Xk
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const ik = kk.slice();
            Sk.worker.postMessage({
              job: wk,
              png: ik.buffer,
              maxSide: ek
            }, [ik.buffer])
          }))
        }
        started() {
          const kk = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return kk.worker.onmessage = kk => {
            this.answered(kk.data)
          }, kk.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, kk.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = kk, kk
        }
        answered(kk) {
          const ek = null !== kk && void 0 !== kk ? kk : {},
            Ck = "number" === typeof ek.job ? this.jobs.get(ek.job) : void 0;
          if (void 0 === Ck) return;
          this.jobs.delete(ek.job);
          const {
            width: Xk,
            height: Sk,
            texels: Tk
          } = ek;
          "number" === typeof Xk && "number" === typeof Sk && Tk instanceof Uint8Array && Tk.length === Xk * Sk && Xk > 0 ? Ck.resolve({
            texels: Tk,
            width: Xk,
            height: Sk
          }) : Ck.reject(new Error("string" === typeof ek.error ? ek.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(kk) {
          const ek = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Ck = [...this.jobs.values()];
          this.jobs.clear();
          for (const Xk of Ck) Xk.reject(null !== kk && void 0 !== kk ? kk : new Error("the R8 texels worker stopped"));
          null === ek || void 0 === ek || ek.stop()
        }
      },
      DY = {
        takes: qY.B,
        decode: (kk, ek) => hY.decode(kk, ek),
        register: kk => {
          let {
            texels: ek,
            width: Ck,
            height: Xk
          } = kk;
          return (0, qY.t)(ek, Ck, Xk)
        }
      },
      EY = new Set;

    function sY(kk, ek) {
      const Ck = ek instanceof Error ? ek.message : String(ek);
      !EY.has(Ck) && EY.size < 4 && (EY.add(Ck), console.warn(`skyTexels: ${kk} didn't decode to R8 texels; the stars load as bitmaps`, ek))
    }
    const IY = [1e3, 3e3, 9e3];
    class tY {
      constructor(kk) {
        this.host = kk, this.sets = new Map, this.table = [], this.generation = 0, this.pK = !1
      }
      onEvent(kk) {
        const ek = function(kk) {
          if (kk.byteLength !== Pk.be) return null;
          const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
          return {
            want: ek.getUint16(0, !0),
            release: ek.getUint16(2, !0)
          }
        }(kk);
        ek && !this.pK && (ek.release !== Pk.de && this.release(ek.release), ek.want !== Pk.de && this.want(ek.want))
      }
      reset(kk) {
        if (!this.pK) {
          for (const [kk, ek] of this.sets) "ready" === ek.state && this.releaseAll(ek.distinct), this.sets.delete(kk);
          this.table = kk, this.generation++
        }
      }
      dispose() {
        if (this.pK) return;
        this.pK = !0, this.generation++, this.table = [];
        const kk = [...this.sets.values()];
        this.sets.clear();
        let ek = null;
        for (const Xk of kk)
          for (const kk of "ready" === Xk.state ? Xk.distinct : []) try {
            this.host.q4(kk)
          } catch (Ck) {
            ek ??= {
              error: Ck
            }
          }
        if (ek) throw ek.error
      }
      isReady(kk) {
        var ek;
        return "ready" === (null === (ek = this.sets.get(kk)) || void 0 === ek ? void 0 : ek.state)
      }
      want(kk) {
        const ek = this.sets.get(kk);
        if ("loading" === (null === ek || void 0 === ek ? void 0 : ek.state)) return ek.wanted = !0, void this.capAnswer(kk, ek);
        if ("ready" === (null === ek || void 0 === ek ? void 0 : ek.state)) return void this.host.sendReady(HY(kk, ek.images, ek.size));
        const Ck = this.table[kk];
        if (!Ck || 1 !== Ck.urls.length && Ck.urls.length !== VT.Uc.CubeFaces) return this.host.sendReady(vY(kk)), void this.host.onLoadFailed(kk, "", new Error(`no image set ${kk}`));
        const Xk = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(kk, Xk), this.load(kk, Ck, Xk, this.generation, 0), this.capAnswer(kk, Xk)
      }
      capAnswer(kk, ek) {
        this.host.wait(4e3, (() => {
          this.sets.get(kk) === ek && ek.wanted && this.host.sendReady(vY(kk))
        }))
      }
      load(kk, ek, Ck, Xk, Sk) {
        const Tk = [...new Set(ek.urls)];
        Promise.allSettled(Tk.map((kk => this.host.loadImage(kk, ek)))).then((wk => {
          const ik = wk.flatMap((kk => "fulfilled" === kk.status ? [kk.value] : [])),
            Gk = Xk === this.generation && this.sets.get(kk) === Ck,
            Vk = wk.findIndex((kk => "rejected" === kk.status));
          if (!Gk || !Ck.wanted) return this.pK ? void this.releaseAfterDispose(ik.map(WY)) : (this.releaseAll(ik.map(WY)), void(Gk && this.sets.delete(kk)));
          Vk < 0 ? this.loaded(kk, ek, Tk, ik) : (this.releaseAll(ik.map(WY)), this.host.sendReady(vY(kk)), Sk < IY.length ? this.host.wait(IY[Sk], (() => {
            Xk === this.generation && this.sets.get(kk) === Ck && (Ck.wanted ? this.load(kk, ek, Ck, Xk, Sk + 1) : this.sets.delete(kk))
          })) : (this.sets.delete(kk), this.host.onLoadFailed(kk, Tk[Vk], wk[Vk].reason)))
        }))
      }
      loaded(kk, ek, Ck, Xk) {
        const [Sk] = Xk, Tk = [Sk.width, Sk.height], wk = Xk.every((kk => kk.width === Tk[0] && kk.height === Tk[1])), ik = ek.urls.length === VT.Uc.CubeFaces;
        if (!wk || Tk[0] <= 0 || Tk[1] <= 0 || Tk[0] > 65535 || Tk[1] > 65535 || ik && Tk[0] !== Tk[1]) {
          this.releaseAll(Xk.map(WY)), this.sets.delete(kk), this.host.sendReady(vY(kk));
          const Ck = Xk.map((kk => `${kk.width}x${kk.height}`));
          return void this.host.onLoadFailed(kk, ek.urls[0], new Error(`set ${kk}'s images can't make its texture: ${Ck.join(", ")}`))
        }
        const Gk = ek.urls.map((kk => Xk[Ck.indexOf(kk)].id)),
          Vk = Xk.map(WY);
        this.sets.set(kk, {
          state: "ready",
          images: Gk,
          distinct: Vk,
          size: Tk
        }), this.host.sendReady(HY(kk, Gk, Tk))
      }
      release(kk) {
        const ek = this.sets.get(kk);
        "loading" === (null === ek || void 0 === ek ? void 0 : ek.state) ? ek.wanted = !1: "ready" === (null === ek || void 0 === ek ? void 0 : ek.state) && (this.releaseAll(ek.distinct), this.sets.delete(kk))
      }
      releaseAll(kk) {
        for (const ek of kk) this.host.q4(ek)
      }
      releaseAfterDispose(kk) {
        for (const ek of kk) try {
          this.host.q4(ek)
        } catch {}
      }
    }

    function WY(kk) {
      return kk.id
    }

    function HY(kk, ek, Ck) {
      const Xk = new Uint8Array(VT.Uc.SkyImagesReadyBytes),
        Sk = new DataView(Xk.buffer);
      return Sk.setUint16(0, kk, !0), Sk.setUint16(2, ek.length, !0), Sk.setUint16(4, Ck[0], !0), Sk.setUint16(6, Ck[1], !0), ek.slice(0, VT.Uc.CubeFaces).forEach(((kk, ek) => {
        Sk.setUint32(8 + 4 * ek, kk, !0)
      })), Xk
    }

    function vY(kk) {
      const ek = new Uint8Array(VT.Uc.SkyImagesReadyBytes),
        Ck = new DataView(ek.buffer);
      return Ck.setUint16(0, kk, !0), Ck.setUint16(2, VT.Uc.Failed, !0), ek
    }
    const mY = new class {
      constructor() {
        this.waiting = [], this.inSlots = new Set, this.byKey = new Map, this.hung = 0, this.olderByKey = new Map
      }
      counts() {
        return {
          running: this.inSlots.size,
          hung: this.hung,
          waiting: this.waiting.length
        }
      }
      request(kk, ek) {
        let {
          downloads: Ck = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((Xk, Sk) => {
          const Tk = {
              resolve: Xk,
              reject: Sk
            },
            wk = this.byKey.get(kk);
          if (void 0 !== wk) {
            var ik;
            const ek = wk.request,
              Xk = Ck && (null !== (ik = this.olderByKey.get(kk)) && void 0 !== ik ? ik : 0) >= 1;
            if ("waiting" === wk.state || "running" === wk.state || Xk) return wk.request = Tk, void(null === ek || void 0 === ek || ek.reject(new jY));
            wk.request = null, wk.older = !0, this.countOlder(kk, 1), null === ek || void 0 === ek || ek.reject(new jY)
          }
          const Gk = {
            key: kk,
            state: "waiting",
            make: ek,
            request: Tk,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(kk, Gk), this.waiting.push(Gk), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(kk) {
        let ek;
        kk.state = "running", this.inSlots.add(kk), kk.slotTimer = setTimeout((() => {
          kk.slotTimer = null, kk.state = "overdue", this.freeOverdueSlots()
        }), MY.c), kk.abandonTimer = setTimeout((() => {
          kk.abandonTimer = null, this.leave(kk), kk.state = "abandoned";
          const ek = kk.request;
          kk.request = null, null === ek || void 0 === ek || ek.reject(new LY), this.freeOverdueSlots()
        }), qY.b);
        try {
          ek = kk.make()
        } catch (Ck) {
          ek = Promise.reject(Ck)
        }
        ek.then((ek => {
          this.settle(kk, ek, null)
        }), (ek => {
          this.settle(kk, null, ek)
        }))
      }
      leave(kk) {
        this.inSlots.delete(kk), "hung" === kk.state && this.hung--
      }
      countOlder(kk, ek) {
        var Ck;
        const Xk = (null !== (Ck = this.olderByKey.get(kk)) && void 0 !== Ck ? Ck : 0) + ek;
        Xk > 0 ? this.olderByKey.set(kk, Xk) : this.olderByKey.delete(kk)
      }
      freeOverdueSlots() {
        for (const kk of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === kk.state && (this.inSlots.delete(kk), kk.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(kk, ek, Ck) {
        for (const Tk of [kk.slotTimer, kk.abandonTimer]) null !== Tk && clearTimeout(Tk);
        kk.slotTimer = null, kk.abandonTimer = null, this.leave(kk), kk.older && this.countOlder(kk.key, -1);
        const Xk = this.byKey.get(kk.key);
        Xk === kk && this.byKey.delete(kk.key);
        const Sk = kk.request;
        if (kk.request = null, null === ek) null === Sk || void 0 === Sk || Sk.reject(Ck);
        else if (null !== Sk) Sk.resolve(ek);
        else if (void 0 !== Xk && Xk !== kk && null !== Xk.request) {
          const Ck = Xk.request;
          Xk.request = null, "waiting" === Xk.state && (this.waiting.splice(this.waiting.indexOf(Xk), 1), this.byKey.delete(kk.key)), Ck.resolve(ek)
        } else ek.close();
        this.freeOverdueSlots()
      }
    };
    async function OY(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DY;
      const {
        orientation: Xk
      } = ek;
      let Sk, Tk;
      try {
        Sk = await (0, rY.E)(kk)
      } catch (ik) {
        throw new qY.d("fetch", kk, {
          cause: ik
        })
      }
      if (!0 === ek.r8 && "none" === Xk && Ck.takes()) {
        const ek = await async function(kk, ek, Ck, Xk) {
          let Sk;
          try {
            Sk = await Xk.decode(kk, Ck)
          } catch (wk) {
            return sY(ek, wk), null
          }
          const Tk = Xk.register(Sk);
          return null === Tk ? (sY(ek, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Tk,
            width: Sk.width,
            height: Sk.height
          }
        }(Sk, kk, 1024, Ck);
        if (null !== ek) return ek
      }
      try {
        Tk = await mY.request({}, (() => NY(Sk, Xk)))
      } catch (ik) {
        throw new qY.d("decode", kk, {
          cause: ik
        })
      }
      const wk = Sk.byteLength <= Tk.width * Tk.height * 4 ? Sk : null;
      return {
        id: (0, qY.r)(Tk, null !== wk && void 0 !== wk ? wk : new Uint8Array(0), gY(wk, kk, Xk), kk),
        width: Tk.width,
        height: Tk.height
      }
    }

    function gY(kk, ek, Ck) {
      const Xk = {};
      return () => mY.request(Xk, (async () => NY(null !== kk && void 0 !== kk ? kk : await (0, rY.E)(ek), Ck)), {
        downloads: null === kk
      })
    }
    async function NY(kk, ek) {
      const Ck = new Blob([kk.slice()]);
      let Xk = await createImageBitmap(Ck, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: ek
      });
      const Sk = 1024 / Math.max(Xk.width, Xk.height);
      if (Sk < 1) {
        const kk = Xk;
        try {
          Xk = await createImageBitmap(kk, {
            resizeWidth: Math.max(1, Math.round(kk.width * Sk)),
            resizeHeight: Math.max(1, Math.round(kk.height * Sk)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          kk.close()
        }
      }
      return Xk
    }
    var BY = Ck(3209),
      FY = Ck(39717),
      kd = (Ck(963), Ck(6623));
    const ed = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function Cd(kk) {
      return kk.map((kk => kk.replace(ed, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Xd = BY.g.length,
      Sd = new Set([...BY.g, "earth"]);

    function od(kk) {
      const ek = [],
        Ck = [],
        Xk = (kk, Xk) => {
          if ("custom" === Xk.type) {
            Ck.push({
              id: kk,
              kind: VT.Uc.KindCustom,
              set: ek.length,
              earth: null
            });
            const Sk = [Xk.px, Xk.py, Xk.pz, Xk.nx, Xk.ny, Xk.nz];
            ek.push({
              urls: Cd(Sk),
              orientation: "none"
            })
          } else Ck.push({
            id: kk,
            kind: VT.Uc.KindEarth,
            set: 0,
            earth: Xk
          })
        };
      BY.g.forEach(((ek, Ck) => {
        var Sk;
        Xk(Ck, null !== (Sk = Td(kk[ek])) && void 0 !== Sk ? Sk : FY.o[ek])
      }));
      const Sk = Td(kk.earth);
      "earth" === (null === Sk || void 0 === Sk ? void 0 : Sk.type) && Xk(Xd, Sk);
      const Tk = new TextEncoder,
        wk = [],
        ik = [];
      for (const [Kk, Qk] of Object.entries(kk)) {
        const kk = Sd.has(Kk) ? null : Td(Qk);
        if (null === kk) continue;
        const ek = Tk.encode(Kk);
        ek.length > 255 ? ik.push(`Ignoring texture pack skybox ${Kk}, whose name is over 255 bytes`) : wk.length === VT.Uc.MaxAdded ? ik.push(`Ignoring texture pack skybox ${Kk}, past the ${VT.Uc.MaxAdded} skies a pack can add`) : (wk.push(ek), Xk(VT.Uc.AddedId, kk))
      }
      const Gk = ek.length;
      ek.push({
        urls: FY.h.map((kk => FY.i + kk)),
        orientation: "none",
        r8: !0
      }), ek.push({
        urls: [FY.m],
        orientation: "flipY"
      }), ek.push({
        urls: [FY.e],
        orientation: "flipY"
      });
      const Vk = VT.Uc.SkyTableHeaderBytes + Ck.length * VT.Uc.SkyTableEntryBytes,
        Yk = new Uint8Array(Vk + wk.reduce(((kk, ek) => kk + 1 + ek.length), 0)),
        dk = new DataView(Yk.buffer);
      dk.setUint16(0, Gk, !0), dk.setUint16(2, Gk + 1, !0), dk.setUint16(4, Gk + 2, !0), dk.setUint16(6, Ck.length, !0), Ck.forEach(((kk, ek) => {
        const Ck = VT.Uc.SkyTableHeaderBytes + ek * VT.Uc.SkyTableEntryBytes;
        dk.setUint16(Ck, kk.id, !0), dk.setUint8(Ck + 2, kk.kind);
        const Xk = Ck + 4;
        kk.earth ? function(kk, ek, Ck) {
          const Xk = kk;
          let Sk = 0,
            Tk = 0;
          for (const [wk, ik] of wd) {
            const kk = Xk[wk];
            "number" === typeof kk && Number.isFinite(kk) && (ek.setFloat32(Ck + 4 * ik, kk, !0), Sk |= 1 << ik)
          }
          for (const [wk, ik, Gk] of Gd) {
            const kk = Xk[wk];
            Array.isArray(kk) && 3 === kk.length && kk.every((kk => "number" === typeof kk && Number.isFinite(kk))) && (kk.forEach(((kk, Xk) => {
              ek.setFloat32(Ck + Gk + 4 * Xk, kk, !0)
            })), Sk |= ik)
          }
          Vd.forEach(((kk, Tk) => {
            let [wk, ik] = kk;
            const Gk = Xk[wk];
            "number" === typeof Gk && Number.isFinite(Gk) && (ek.setFloat32(Ck + VT.Z.CameraOffsetAt + 4 * Tk, Gk, !0), Sk |= ik)
          }));
          for (const [wk, ik] of Yd) {
            const kk = Xk[wk];
            null !== kk && void 0 !== kk && (Sk |= ik, kk && (Tk |= ik >>> 14))
          }
          ek.setUint32(Ck + VT.Z.PresentAt, Sk, !0), ek.setUint8(Ck + VT.Z.FlagsAt, Tk)
        }(kk.earth, dk, Xk) : dk.setUint16(Xk, kk.set, !0)
      }));
      let uk = Vk;
      for (const Kk of wk) Yk[uk] = Kk.length, Yk.set(Kk, uk + 1), uk += 1 + Kk.length;
      return {
        payload: Yk,
        sets: ek,
        leftOut: ik
      }
    }

    function Td(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const ek = kk;
      if ("earth" === ek.type) return kk;
      return "custom" === ek.type && ["px", "py", "pz", "nx", "ny", "nz"].every((kk => {
        const Ck = ek[kk];
        return "string" === typeof Ck && Ck.length > 0
      })) ? kk : null
    }
    const wd = [
        ["inclination", VT.Z.Inclination],
        ["turbidity", VT.Z.Turbidity],
        ["luminance", VT.Z.Luminance],
        ["rayleigh", VT.Z.Rayleigh],
        ["mieCoefficient", VT.Z.MieCoefficient],
        ["mieDirectionalG", VT.Z.MieDirectionalG],
        ["distance", VT.Z.Distance],
        ["azimuth", VT.Z.Azimuth]
      ],
      Gd = [
        ["sunPosition", VT.Z.SunPosition, VT.Z.SunPositionAt],
        ["up", VT.Z.Up, VT.Z.UpAt],
        ["vertexTint", VT.Z.VertexTint, VT.Z.VertexTintAt]
      ],
      Vd = [
        ["xCameraOffset", VT.Z.CameraOffsetX],
        ["yCameraOffset", VT.Z.CameraOffsetY],
        ["zCameraOffset", VT.Z.CameraOffsetZ]
      ],
      Yd = [
        ["useSunPosition", VT.Z.UseSunPosition],
        ["dithering", VT.Z.Dithering],
        ["infiniteDistance", VT.Z.InfiniteDistance]
      ];

    function dd(kk, ek, Ck) {
      const Xk = new Kd({
        writeCmd: kk,
        warn: ek,
        followPack: ud(Ck, ek)
      });
      return Xk.start(), Xk
    }

    function ud(kk, ek) {
      return Ck => {
        let Xk = () => {};
        const Sk = kk((kk => {
          Xk(), Xk = () => {}, null !== kk ? Xk = kk.subscribe((kk => {
            Ck(function(kk, ek, Ck) {
              if ("object" !== typeof kk || null === kk) return null;
              const Xk = kk.skyBoxes;
              if ("object" !== typeof Xk || null === Xk) return null;
              if ("player" === ek) return Xk;
              return Object.fromEntries(Object.entries(Xk).filter((kk => {
                let [ek, Xk] = kk;
                return !! function(kk) {
                  if ("object" !== typeof kk || null === kk) return !1;
                  return "earth" === kk.type || Object.entries(kk).every((kk => {
                    let [ek, Ck] = kk;
                    return "type" === ek || ("" === (Xk = Ck) || null !== function(kk) {
                      var ek, Ck, Xk;
                      return "string" !== typeof kk ? null : null !== (ek = null === (Ck = Qd.exec(kk)) || void 0 === Ck || null === (Xk = Ck.groups) || void 0 === Xk ? void 0 : Xk.base64) && void 0 !== ek ? ek : null
                    }(Xk));
                    var Xk
                  }))
                }(Xk) || (Ck(`Ignoring texture pack skybox ${ek}, whose faces are not all data URLs`, null), !1)
              })))
            }(kk.pack, null === kk.gameSource ? "player" : "customGame", ek))
          })) : Ck(null)
        }));
        return () => {
          Sk(), Xk()
        }
      }
    }
    class Kd {
      constructor(kk) {
        var ek, Ck, Xk;
        this.host = kk, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.pK = !1, this.wait = null !== (ek = kk.wait) && void 0 !== ek ? ek : (kk, ek) => {
          setTimeout(ek, kk)
        }, this.loader = new tY({
          loadImage: null !== (Ck = kk.loadImage) && void 0 !== Ck ? Ck : OY,
          q4: null !== (Xk = kk.q4) && void 0 !== Xk ? Xk : qY.y,
          sendReady: kk => {
            this.queue.push({
              kind: VT.Uc.SkyImagesReady,
              payload: kk
            })
          },
          onLoadFailed: (ek, Ck, Xk) => {
            kk.warn(`sky image set ${ek} (${Ck}) didn't load: the last sky stays`, Xk)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(bY.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((kk => {
          this.write(null !== kk && void 0 !== kk ? kk : {})
        }))
      }
      onEvent(kk) {
        this.loader.onEvent(kk)
      }
      drain() {
        if (0 === this.queue.length) return;
        let kk = 0;
        for (; kk < this.queue.length && this.host.writeCmd(this.queue[kk].kind, 0, this.queue[kk].payload);) kk++;
        kk > 0 && this.queue.splice(0, kk)
      }
      dispose() {
        this.pK = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(kk) {
        if (this.pK) return;
        const ek = od(kk);
        if (!(this.written && (Ck = this.written, Xk = ek, Ck.payload.length === Xk.payload.length && Ck.payload.every(((kk, ek) => kk === Xk.payload[ek])) && Ck.sets.length === Xk.sets.length && Ck.sets.every(((kk, ek) => {
            const Ck = Xk.sets[ek];
            return kk.orientation === Ck.orientation && kk.urls.length === Ck.urls.length && kk.urls.every(((kk, ek) => kk === Ck.urls[ek]))
          }))))) {
          var Ck, Xk;
          for (const kk of ek.leftOut) this.host.warn(kk, null);
          this.written = ek, this.loader.reset(ek.sets), this.queue = this.queue.filter((kk => kk.kind !== VT.Uc.SkyImagesReady)), this.queue.push({
            kind: VT.Uc.SkyTable,
            payload: ek.payload
          })
        }
      }
    }
    const Qd = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Jd = Ck(4139);

    function Pd(kk, ek) {
      return 1e3 / kk >= .85 * ek
    }

    function xd(kk) {
      return null !== kk && kk >= 48
    }

    function cd(kk) {
      return 1e3 / (xd(kk) ? kk : 60)
    }
    const Ad = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function yd(kk, ek) {
      let {
        busyMs: Ck,
        frameMs: Xk
      } = kk;
      if (Ck / ek < .9) return null;
      const Sk = Xk - Ck;
      return Ck / Xk >= .85 || Sk < 3 ? "main_saturated" : Sk < ek + 2 ? "main_partial" : null
    }

    function Ud(kk, ek) {
      let {
        busyMs: Ck,
        frameMs: Xk
      } = kk;
      return Ck / ek <= .6 || Xk - Ck >= ek + 6 ? "downstream" : "unclear"
    }

    function Rd(kk) {
      let {
        frameMs: ek,
        refreshHz: Ck,
        windowRefreshHz: Xk,
        slowFrames: Sk
      } = kk;
      if (null === ek) return "unknown";
      const Tk = xd(Ck);
      if (Tk && Pd(ek, Ck)) return "cap";
      if (!Tk && Pd(ek, 48)) return "unknown";
      const wk = cd(Ck);
      var ik;
      if (Tk && Ck > 60 && Pd(ek, 60)) return null === Sk ? Ad.unclear : Ad[null !== (ik = yd(Sk, wk)) && void 0 !== ik ? ik : Ud(Sk, wk)];
      if (null === Sk) return "unknown";
      const Gk = yd(Sk, wk);
      if (null !== Gk) return Gk;
      const Vk = Tk ? null : null !== Ck && void 0 !== Ck ? Ck : Xk;
      return null !== Vk && !xd(Xk) && Pd(ek, Vk) ? "throttled" : Ud(Sk, wk)
    }
    var ld = Ck(1644),
      pd = Ck(1714);
    const nd = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class fd {
      constructor() {
        var kk, ek;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (kk = null === (ek = PerformanceObserver.supportedEntryTypes) || void 0 === ek ? void 0 : ek.includes("long-animation-frame")) && void 0 !== kk && kk, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(kk) {
        this.supported && (this.worst = ld.thisPageLoadSampled ? new pd.e(kk, (kk => {
          let {
            values: ek,
            context: Ck
          } = kk;
          (0, ld.logClientMeasurement)(pd.c, ek, Ck)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((kk => {
          this.onEntries(kk.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const kk = performance.now();
          var ek;
          document.hidden ? (this.closeVisibleSpan(kk), this.closeWorstFrameWindow(), null === (ek = this.worst) || void 0 === ek || ek.flush()) : this.visibleSinceMs = kk
        }), {
          capture: !0
        }))
      }
      markFrame(kk) {
        this.blockingFromMs = kk, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const kk = performance.now();
        this.closeVisibleSpan(kk), this.closeWorstFrameWindow();
        const ek = this.supported ? function(kk) {
          const {
            count: ek,
            durationMs: Ck,
            scriptMs: Xk,
            foregroundMs: Sk
          } = kk;
          return Sk < 5e3 ? nd : {
            perMin: 6e4 * ek / Sk,
            timeShare: Math.min(1, Ck / Sk),
            scriptShare: Math.min(1, Xk / Sk)
          }
        }(this.totals) : nd;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : kk, ek
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const kk = "inGame" === HX.b.get("gameState");
        this.worst.closeWindow(kk && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = kk
      }
      onEntries(kk) {
        if (!document.hidden)
          for (const Ck of kk) {
            var ek;
            this.totals.count++, this.totals.durationMs += Ck.duration, this.totals.scriptMs += (0, pd.m)(Ck), null === (ek = this.worst) || void 0 === ek || ek.onEntry(Ck), Ck.startTime + Ck.duration > this.blockingFromMs && (this.blockingMs += Ck.blockingDuration)
          }
      }
      closeVisibleSpan(kk) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += kk - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var Zd = Ck(2582);
    const qd = 5e3;
    class bd {
      constructor(kk) {
        this.onProbe = kk, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(kk) {
        if (this.probedVisit = null !== kk && function(kk) {
            return Zd.c.indexOf(kk[kk.length - 1]) % 4 === 0
          }(kk) && !(0, qi.e)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var ek;
          null === (ek = this.stopWorker) || void 0 === ek || ek.call(this)
        }
      }
      startWorker() {
        let kk;
        const ek = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          kk = new Worker(ek)
        } catch (Sk) {
          return URL.revokeObjectURL(ek), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", Sk)
        }
        const Ck = () => {
            kk.postMessage(!document.hidden)
          },
          Xk = () => {
            document.removeEventListener("visibilitychange", Ck), kk.terminate(), URL.revokeObjectURL(ek), this.stopWorker === Xk && (this.stopWorker = null)
          };
        this.stopWorker = Xk, kk.onerror = kk => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", kk.message), Xk()
        }, kk.onmessage = Ck => {
          if ("number" === typeof Ck.data) return URL.revokeObjectURL(ek), void(this.workerClockOffsetMs = Ck.data - performance.timeOrigin);
          const [Xk, Sk] = Ck.data;
          kk.postMessage(Xk);
          for (let kk = 0; kk < Sk.length; kk += 2) {
            const ek = Sk[kk + 1];
            this.onProbe(Sk[kk] + this.workerClockOffsetMs, ek - this.baselineRoundTripMs(ek))
          }
        }, document.addEventListener("visibilitychange", Ck), Ck()
      }
      baselineRoundTripMs(kk) {
        const ek = performance.now();
        if (ek >= this.bucketEndsAtMs) {
          const kk = 6,
            Ck = Math.min(kk, Math.floor((ek - this.bucketEndsAtMs) / qd) + 1);
          for (let ek = 0; ek < Ck; ek++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - kk), this.bucketEndsAtMs = ek + qd
        }
        const Ck = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Ck] = Math.min(this.recentFastestMs[Ck], kk), Math.min(...this.recentFastestMs)
      }
    }
    const rd = 4096;
    class Md {
      constructor() {
        this.spanEndMs = new Float64Array(rd), this.spanCounted = new Uint8Array(rd), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(kk, ek) {
        this.spanCount === rd && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Ck = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Ck] = kk, this.spanCounted[Ck] = ek ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < kk - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const Xk = this.pending;
        this.pending = this.spare, this.spare = Xk;
        for (let Sk = 0; Sk < Xk.length; Sk += 2) this.onProbe(Xk[Sk], Xk[Sk + 1]);
        Xk.length = 0
      }
      onProbe(kk, ek) {
        const Ck = this.spanCount;
        if (0 === Ck || kk > this.spanEnd(Ck - 1)) return this.pending.push(kk, ek), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let Xk = Ck - 1;
        for (; Xk > 0 && this.spanEnd(Xk - 1) >= kk;) Xk--;
        0 !== Xk && 0 !== this.spanCounted[this.spanHead + Xk & 4095] && (this.probes.push([this.spanEnd(Xk) - this.spanEnd(Xk - 1), ek > 1]), this.delaySumMs += ek)
      }
      spanEnd(kk) {
        return this.spanEndMs[this.spanHead + kk & 4095]
      }
      snapshotAndReset(kk, ek) {
        const {
          probes: Ck
        } = this, Xk = kk && Ck.length >= 50, Sk = {
          busyShare: Xk ? jd(Ck) : null,
          meanDelayMs: Xk ? this.delaySumMs / Ck.length : null,
          slowFrames: Xk ? Ld(Ck, ek) : null
        };
        return Ck.length = 0, this.delaySumMs = 0, Sk
      }
    }

    function jd(kk) {
      return kk.filter((kk => {
        let [, ek] = kk;
        return ek
      })).length / kk.length
    }

    function Ld(kk, ek) {
      const Ck = kk.filter((kk => {
          let [Ck] = kk;
          return Ck >= 1.5 * ek
        })),
        Xk = Ck.length >= 20 ? Ck : kk;
      let Sk = 0;
      for (const [wk] of Xk) Sk += 1 / wk;
      const Tk = Xk.length / Sk;
      return {
        busyMs: jd(Xk) * Tk,
        frameMs: Tk
      }
    }
    class zd {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(kk) {
        var ek;
        kk !== (null !== this.channel) && (null === (ek = this.channel) || void 0 === ek || ek.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, kk && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(kk) {
        this.onRendered = kk
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(kk) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = kk), this.channel.port2.postMessage(null))
      }
      onTask(kk) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(kk), this.busySinceMs < 0 && (this.busySinceMs = kk, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(kk) {
        this.taskUnended = !1, this.inTask && this.closeSpan(kk)
      }
      rendered(kk) {
        var ek;
        this.closeSpan(kk), null === (ek = this.onRendered) || void 0 === ek || ek.call(this, kk)
      }
      onUndrawnFrame(kk, ek) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, kk), this.addBusy(kk, ek)
      }
      onFrameStart(kk, ek) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, kk), this.lastVerdict = this.verdictOf(kk), this.prevStartMs = kk, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = kk, !ek || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(kk, ek) {
        const {
          missed: Ck,
          missedMainIdle: Xk,
          periodMs: Sk
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === kk) return null;
        const Tk = kk < 48 || null !== ek && ek > 1.26 * kk;
        return this.periodMs = Tk ? 0 : 1e3 / kk, null === this.channel || 0 === Sk || 0 === this.periodMs ? null : Math.max(Sk / this.periodMs, this.periodMs / Sk) <= 1.26 ? {
          missed: Ck,
          missedMainIdle: Xk
        } : null
      }
      closeSpan(kk) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, kk), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(kk, ek) {
        const Ck = Math.max(kk, this.busyUntilMs);
        ek > Ck && (this.busyMs += ek - Ck, this.busyUntilMs = ek)
      }
      verdictOf(kk) {
        const {
          periodMs: ek,
          prevStartMs: Ck
        } = this;
        if (null === this.channel || 0 === ek || Ck < 0 || !this.animated) return "frame_unknown";
        const Xk = kk - Ck;
        return Xk < 1.5 * ek ? "frame_on_time" : Xk - this.busyMs >= ek ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var hd = Ck(1227);
    const Dd = {
      frameMs: null,
      tickMs: null,
      frameLimiter: "unknown",
      mainBusyShare: null,
      mainProbeDelayMs: null,
      longAnimationFramesPerMin: null,
      longAnimationFrameTimeShare: null,
      longAnimationFrameScriptShare: null,
      framesOver50msPerMin: null,
      framesOver100msPerMin: null,
      missedFramesPerMin: null,
      missedFramesMainIdlePerMin: null,
      gpuPassMs: null,
      gpuSubmitToDoneMs: null
    };
    class Ed {
      constructor(kk) {
        this.minFrameIntervals = kk, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new zd, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new fd, this.busyShare = new Md, this.busyProbe = new bd(((kk, ek) => {
          this.busyShare.onProbe(kk, ek)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(kk, ek) {
        this.gpuSource = kk, this.longAnimationFrameTracker.start(ek), this.followVisit((0, hd.u)()), this.stopFollowingVisits = (0, hd.q)((kk => {
          this.followVisit(kk)
        }))
      }
      followVisit(kk) {
        this.busyProbe.followVisit(kk), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(kk) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(kk), this.missedFrames.measure(!0)
      }
      stop() {
        var kk;
        null === (kk = this.stopFollowingVisits) || void 0 === kk || kk.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      Iy(kk) {
        this.tickMsSum += kk
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(kk, ek, Ck) {
        const Xk = null !== ek && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(kk, Xk), this.missedFrames.onFrameStart(kk, Xk), Xk && (this.frameTimeSumMs += ek, this.frameTimeCount++, ek > 50 && (this.framesOver50ms++, ek > 100 && this.framesOver100ms++)), Ck && this.foregroundFrames++
      }
      reset() {
        var kk;
        null === (kk = this.gpuSource) || void 0 === kk || kk.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(kk, ek) {
        var Ck, Xk, Sk;
        const Tk = this.frameTimeCount >= this.minFrameIntervals,
          wk = Tk ? this.frameTimeSumMs / this.frameTimeCount : null,
          ik = kk => Tk && this.frameTimeSumMs >= 5e3 ? 6e4 * kk / this.frameTimeSumMs : null,
          Gk = this.longAnimationFrameTracker.snapshotAndReset(),
          Vk = this.busyShare.snapshotAndReset(this.busyProbe.running, cd(kk)),
          Yk = null === (Ck = this.gpuSource) || void 0 === Ck ? void 0 : Ck.snapshotAndReset(),
          dk = this.missedFrames.snapshotAndReset(ek, kk),
          uk = {
            frameMs: wk,
            tickMs: Tk ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? Rd({
              frameMs: wk,
              refreshHz: kk,
              windowRefreshHz: ek,
              slowFrames: Vk.slowFrames
            }) : null,
            mainBusyShare: Vk.busyShare,
            mainProbeDelayMs: Vk.meanDelayMs,
            longAnimationFramesPerMin: Gk.perMin,
            longAnimationFrameTimeShare: Gk.timeShare,
            longAnimationFrameScriptShare: Gk.scriptShare,
            framesOver50msPerMin: ik(this.framesOver50ms),
            framesOver100msPerMin: ik(this.framesOver100ms),
            missedFramesPerMin: null === dk ? null : ik(dk.missed),
            missedFramesMainIdlePerMin: null === dk ? null : ik(dk.missedMainIdle),
            gpuPassMs: null !== (Xk = null === Yk || void 0 === Yk ? void 0 : Yk.passMs) && void 0 !== Xk ? Xk : null,
            gpuSubmitToDoneMs: null !== (Sk = null === Yk || void 0 === Yk ? void 0 : Yk.submitToDoneMs) && void 0 !== Sk ? Sk : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, uk
      }
    }
    class sd {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Id;
        this.onChange = kk, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(kk, ek) {
        -1 === this.firstFrameMs && (this.firstFrameMs = kk - ek), this.framesMs += ek
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(kk, ek, Ck, Xk) {
        const {
          firstFrameMs: Sk,
          framesMs: Tk
        } = this, wk = null === Ck ? null : Ck + .5 * (null !== Xk && void 0 !== Xk ? Xk : 0);
        this.discardWindow(), null === kk || Tk < 5e3 || !this.countsTowardChange(kk, ek, wk) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = Sk), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(kk, ek, Ck) {
        return this.dropped ? kk >= 48 : 30 === kk && null !== ek && ek >= 48 && null !== Ck && Ck < 12.5
      }
    }

    function Id(kk) {
      Gk.k.Xd("refreshRateChange", kk)
    }
    class td {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new Ed(30), this.refreshDrops = new sd
      }
      get started() {
        return null !== this.paused
      }
      start(kk, ek, Ck) {
        this.paused = kk, this.limiterTelemetry.start(ek, Ck)
      }
      onAnimationFrame(kk) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(kk), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const ek = kk - this.prevAnimationFrameMs;
            if (ek < 1.5 || ek > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(ek, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(kk, ek), this.prevAnimationFrameIntervalMs = ek
          }
          this.prevAnimationFrameMs = kk
        } else this.discardRefreshWindow()
      }
      onFrameStart(kk) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(kk, null, !1), void this.resetRenderTickChain();
        const ek = kk - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(kk, -1 !== this.prevRenderTickBeginMs && ek <= 400 ? ek : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const ek = kk - this.prevRenderTickBeginMs;
          ek >= 1.5 && ek <= 400 && (this.frameIntervalSumMs += ek, this.frameIntervalSumSqMs += ek * ek, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = kk, this.renderTickStartMs = kk
      }
      onFrameEnd(kk) {
        this.onFrameCpu(kk - this.renderTickStartMs)
      }
      onFrameCpu(kk) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, kk >= 0 && kk < 100 ? (this.cpuFrameMsSum += kk, this.cpuFrameMsCount++) : kk >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      Iy(kk) {
        this.isSampling() && this.limiterTelemetry.Iy(kk)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var kk;
        const ek = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Ck = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Ck = function(kk) {
          const ek = Math.max(3, Math.floor(.1 * (kk.length - 1))),
            Ck = Wd(1e3 / kk[ek]),
            Xk = function(kk) {
              const ek = 3,
                Ck = 1.1 * kk[ek];
              let Xk = ek + 1;
              for (; Xk < kk.length && kk[Xk] <= Ck;) Xk++;
              return kk[ek + Math.floor((Xk - 1 - ek) / 2)]
            }(kk),
            Sk = Wd(1e3 / Xk);
          if (Sk <= Ck) return Ck;
          const Tk = kk.every((kk => Number.isInteger(kk)));
          return function(kk, ek) {
            const Ck = Math.max(.1 * ek, 1);
            let Xk = 0;
            for (const Sk of kk) {
              const kk = Math.max(1, Math.round(Sk / ek));
              Math.abs(Sk - kk * ek) <= Ck && Xk++
            }
            return Xk / kk.length
          }(kk, Tk ? 1e3 / Sk : Xk) >= .9 ? Sk : Ck
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let Xk = null,
          Sk = null;
        if (this.frameIntervalCount >= 30 && (Xk = this.frameIntervalSumMs / this.frameIntervalCount, Xk > 0)) {
          const kk = Xk * Xk,
            ek = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - kk);
          Sk = Math.sqrt(ek) / Xk
        }
        var Tk;
        null !== Ck && this.refreshRateVoteCounts.set(Ck, (null !== (Tk = this.refreshRateVoteCounts.get(Ck)) && void 0 !== Tk ? Tk : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const wk = null === Ck ? null : this.latchedRefreshHz;
        let ik = null;
        if (null !== wk && null !== Xk && null !== ek) {
          1e3 / Xk < .85 * wk && (ik = Math.min(1, Math.max(0, ek / Xk)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Gk = this.limiterTelemetry.snapshotAndReset(null !== (kk = this.latchedRefreshHz) && void 0 !== kk ? kk : this.provisionalRefreshHz(), Ck);
        return this.refreshDrops.onWindow(Ck, this.latchedRefreshHz, ek, Gk.tickMs), {
          cpuFrameMs: ek,
          refreshHz: wk,
          cpuBottleneck: ik,
          frameIntervalCv: Sk,
          ...Gk
        }
      }
      provisionalRefreshHz() {
        let kk = null,
          ek = 2;
        for (const [Ck, Xk] of this.refreshRateVoteCounts) Xk > ek && (kk = Ck, ek = Xk);
        return kk
      }
      isSampling() {
        return !document.hidden && null !== this.paused && !this.paused()
      }
      resetRenderTickChain() {
        this.prevRenderTickBeginMs = -1, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.limiterTelemetry.reset()
      }
      resetAnimationFrameChain() {
        this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1
      }
      discardRefreshWindow() {
        this.resetAnimationFrameChain(), this.adjacentPairs = 0, this.refreshDrops.discardWindow()
      }
      computeHighestConfirmedRefreshHz() {
        let kk = 0;
        for (const Ck of this.refreshRateVoteCounts.values()) kk += Ck;
        if (kk < 20) return this.latchedRefreshHz;
        let ek = this.latchedRefreshHz;
        for (const [Ck, Xk] of this.refreshRateVoteCounts) {
          Xk >= 5 && Xk >= .05 * kk && (null === ek || Ck > ek) && (ek = Ck)
        }
        return ek
      }
    }

    function Wd(kk) {
      let ek = Jd.c[0],
        Ck = Math.abs(kk - ek);
      for (const Xk of Jd.c) {
        const Sk = Math.abs(kk - Xk);
        Sk < Ck && (ek = Xk, Ck = Sk)
      }
      return ek
    }
    var Hd = Ck(6405),
      vd = Ck(6429);
    class md {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, ci.g)(DT.Q, (kk => {
          this.onReply((0, xi.g)(DT.Q, kk), performance.now())
        }))
      }
      onFrame(kk, ek) {
        null === this.id ? this.id = kk : kk !== this.id && (this.id = kk, this.sentMs = document.hidden ? null : ek, document.hidden || (this.inFlight.push({
          id: kk,
          sentMs: ek
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(kk, ek) {
        var Ck, Xk;
        if ("number" === typeof kk && kk > (null !== (Ck = null === (Xk = this.answered) || void 0 === Xk ? void 0 : Xk.id) && void 0 !== Ck ? Ck : 0)) {
          const Ck = this.inFlight.find((ek => {
            let {
              id: Ck
            } = ek;
            return Ck === kk
          }));
          this.answered = {
            id: kk,
            roundTripMs: void 0 === Ck ? null : Math.round(ek - Ck.sentMs)
          }, this.inFlight = this.inFlight.filter((ek => {
            let {
              id: Ck
            } = ek;
            return Ck > kk
          }))
        }
        kk === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ek - this.sentMs), (0, uT.n)(this.roundTripMs, ek), this.sentMs = null)
      }
      take() {
        const kk = this.roundTripMs;
        return this.roundTripMs = null, kk
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var Od = Ck(40018);
    class gd {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(kk, ek, Ck, Xk) {
        const Sk = kk - this.sampled >>> 0,
          Tk = ek - this.timed >>> 0,
          wk = Ck - this.frameUs >>> 0,
          ik = this.primed;
        return this.sampled = kk, this.timed = ek, this.frameUs = Ck, this.primed = !0, !(!ik || Sk > Od.l || Tk > Od.l) && (Xk && wk <= Tk * Od.h && (this.windowTimed += Tk, this.windowUs += wk), Xk && Sk > 0)
      }
      reset() {}
      snapshotAndReset() {
        const kk = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: kk,
          submitToDoneMs: null
        }
      }
    }
    const Nd = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Bd {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(kk, ek) {
        const Ck = Math.min(4096, this.count + ek);
        this.samples.fill(kk, this.count, Ck), this.count = Ck
      }
      clear() {
        this.count = 0
      }
      take() {
        const kk = this.count;
        if (this.count = 0, kk < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const ek = this.samples.subarray(0, kk).sort(),
          Ck = Ck => ek[Math.min(kk - 1, Math.floor(Ck * kk))];
        return {
          lagP50Ms: Ck(.5),
          lagP90Ms: Ck(.9)
        }
      }
    }
    class Fd {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(kk) {
        "held" === kk ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const kk = this.held + this.drawn,
          ek = kk >= 60 ? this.held / kk : null;
        return this.clear(), ek
      }
    }
    class ku {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Bd, this.frames = new Fd
      }
      onFrame(kk, ek, Ck) {
        const Xk = kk.headerWord(VT.ob.Pacing),
          Sk = kk.headerWord(VT.ob.PacingLagUs),
          Tk = (Xk >>> VT.Pb.LagsShift) - (this.word >>> VT.Pb.LagsShift) & VT.Pb.CountMask,
          wk = Tk > 0 ? (Sk - this.lagUs >>> 0) / Tk / 1e3 : 0,
          ik = this.primed && Tk <= 64 && wk <= 6e4;
        this.word = Xk, this.lagUs = Sk, this.primed = !0, ek && this.atDefault() && (ik && Tk > 0 && this.lags.add(wk, Tk), "paced" === Ck ? this.frames.add("held") : "drawn" === Ck && this.frames.add("drawn"))
      }
      onPeekHeld(kk) {
        kk && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & VT.Pb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(kk) {
        return kk ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Nd)
      }
    }
    var eu = Ck(54933);
    const Cu = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class Xu {
      constructor(kk) {
        this.source = kk, this.now = {
          results: 0,
          workerMs: 0,
          od: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          od: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(kk, ek) {
        if (!this.source(this.now)) return this.beforeMs = -1, Cu;
        const {
          now: Ck,
          before: Xk
        } = this, Sk = kk - this.beforeMs, Tk = this.beforeMs < 0;
        if (this.before = Ck, this.now = Xk, this.beforeMs = kk, this.generated ||= Ck.results > 0, Tk || Sk <= 0 || !ek || !this.generated) return Cu;
        const wk = kk => 6e4 * kk / Sk,
          ik = (0, eu.b)(Ck.od, Xk.od),
          Gk = (0, eu.b)(Ck.replaced, Xk.replaced),
          Vk = ik + Gk > 0;
        return {
          busyness: Math.min(1, (0, eu.b)(Ck.workerMs, Xk.workerMs) / Sk),
          tasksPerMin: wk((0, eu.b)(Ck.results, Xk.results)),
          keptPerMin: Vk ? wk(ik) : null,
          replacedPerMin: Vk ? wk(Gk) : null
        }
      }
    }
    var Su = Ck(44871);
    class ou {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = kk, this.stalled = ek, this.lastBlockingLinkRead = Ck, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Su.d
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(kk) {
        this.endGap(kk, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(kk) {
        this.lastDrawnMs >= 0 && this.endGap(kk, !0, !1), this.reset()
      }
      endGap(kk, ek) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Ck = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          Xk = this.lastDrawnMs < 0 ? 0 : kk - this.lastDrawnMs;
        this.lastDrawnMs = kk, ek && this.firstDrawnMs < 0 && (this.firstDrawnMs = kk);
        const Sk = !this.stallPending && Xk > 5e3,
          Tk = this.firstDrawnMs >= 0 && kk - this.firstDrawnMs <= 3e4,
          wk = Sk ? this.gap.words(ek, kk, this.lastBlockingLinkRead(kk), Tk) : "",
          ik = Sk ? this.gap.seenTimers(kk) : null;
        this.gap.restart(kk), this.stallPending || (null !== ik ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(Xk, Ck.blockingSinceMark(), wk, ik)
        }), 0)) : Ck.markFrame(kk))
      }
      stop() {
        this.gap.stop()
      }
    }
    var Tu = Ck(54938),
      wu = Ck(891),
      iu = Ck(2050),
      Gu = Ck(45072),
      Vu = Ck(44816);
    const Yu = 5e3;
    class du {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(kk) {
        this.ms += kk, this.frames++, kk > wu.bb && this.long++, kk >= wu.db && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(kk, ek) {
        this.isLongEnough && ek((0, wu.Ac)(kk, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(kk) {
        this.ms += kk.ms, this.frames += kk.frames, this.long += kk.long, this.stalls += kk.stalls, kk.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class uu {
      constructor() {
        this.newer = new du, this.older = new du, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(kk, ek) {
        this.newer.add(kk), this.newerEndedMs = ek
      }
      release(kk, ek) {
        if (this.newer.ms < 1e3 && ek < this.newerEndedMs + 1e3) return;
        kk.take(this.older);
        const Ck = this.older;
        this.older = this.newer, this.newer = Ck
      }
      releaseAll(kk) {
        kk.take(this.older), kk.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class Ku {
      constructor() {
        this.after = new du, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(kk) {
        this.lastMs = kk, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, kk)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(kk, ek) {
        const Ck = (kk + ek) / 2;
        return kk - (this.firstSinceDrawnMs <= Ck ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class Qu {
      constructor() {
        this.hits = new Ku, this.kills = new Ku, this.clear = new du, this.before = new du, this.held = new uu, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(kk) {
        this.hits.came(kk), this.foughtNow()
      }
      killed(kk) {
        this.kills.came(kk), this.foughtNow()
      }
      died(kk) {
        this.killed(kk), this.clearFromMs = 1 / 0
      }
      respawned(kk) {
        this.clearFromMs = kk + 2e3
      }
      drawn(kk, ek) {
        ek && this.firstStartMs < 0 && (this.firstStartMs = kk), ek && this.lastStartMs >= 0 && this.count(this.lastStartMs, kk), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = ek ? kk : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(kk) {
        const {
          hasFight: ek
        } = this;
        return ek && (this.hits.after.send("fight_after_hit", kk), this.kills.after.send("fight_after_kill", kk), this.held.releaseAll(this.clear), this.clear.send("fight_clear", kk), this.before.send("fight_before", kk), this.before.reset()), this.startOver(), ek
      }
      newGame() {
        this.startOver(), this.before.reset(), this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0
      }
      startOver() {
        this.hits.reset(), this.kills.reset(), this.clear.reset(), this.held.drop(), this.lastStartMs = -1
      }
      foughtNow() {
        this.held.drop(), this.fought = !0
      }
      count(kk, ek) {
        const Ck = ek - kk;
        if (Ck > Yu) return;
        const Xk = this.hits.msBefore(kk, ek),
          Sk = this.kills.msBefore(kk, ek);
        Xk < 1e3 && this.hits.after.add(Ck), Sk < 1e3 && this.kills.after.add(Ck);
        this.hits.justCame || this.kills.justCame || Math.min(Xk, Sk) < 2e3 || kk < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, ek), (this.fought ? this.wantsClear() : this.wantsBefore(kk)) && this.held.add(Ck, ek))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(kk) {
        return kk >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const Ju = Math.random() < .02,
      Pu = {
        begun: 0
      };

    function xu(kk) {
      return Ju ? function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pu;
        const Ck = new Qu;
        let Xk = null,
          Sk = null;
        const Tk = ek => {
            Xk ??= (0, iu.b)(), Ck[ek](kk.frameNowMs())
          },
          wk = (0, hk.o)((() => {
            Tk("hit")
          })),
          ik = (0, ci.g)(VT.Wc.PlayerKilled, (kk => {
            const ek = (0, xi.j)(kk);
            (0, xi.e)(ek) && (0, Gu.e)(ek.killerEId) && Tk("killed")
          })),
          Gk = (0, ci.g)(VT.Wc.CustomKillfeed, (kk => {
            const ek = (0, xi.j)(kk);
            if ((0, xi.e)(ek) && (0, xi.e)(ek.victim) && (0, xi.e)(ek.killer)) {
              const {
                killer: kk,
                victim: Ck
              } = ek;
              void 0 !== Ck.eId && null !== Ck.eId && (0, Gu.e)(kk.eId) && Tk("killed")
            }
          })),
          Vk = Vu.e.events.localPlayerAliveSet.watch((ek => {
            ek ? Ck.respawned(kk.frameNowMs()) : Tk("died")
          })),
          Yk = () => {
            Ck.take(((kk, ek) => {
              null !== Sk && (0, Ow.V)({
                milestone: "fight_ms",
                ms: ek,
                value: kk,
                location: Sk
              })
            })) && (Xk = null, Sk = null)
          },
          dk = () => {
            Yk(), Xk = null
          };
        return {
          drawn: Tk => {
            Ck.drawn(Tk, kk.inGame() && !(0, hk.d)()), Ck.hasFight && null !== Xk && null === Sk && ek.begun < 8 && (Sk = Xk, ek.begun++, (0, Ow.V)({
              milestone: "fight_ms",
              ms: 0,
              value: wu.ab,
              location: Xk
            }))
          },
          cut: () => {
            Ck.cut()
          },
          newGame: () => {
            Ck.newGame()
          },
          take: Yk,
          gameLeft: dk,
          stop: () => {
            dk(), wk(), ik(), Gk(), Vk()
          }
        }
      }(kk) : null
    }
    class cu {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = kk => {
          this.cancel = null;
          const ek = !0 === kk.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Ck = !1;
          for (; this.steps.length > 0 && (kk.timeRemaining() >= 4 || !Ck && ek) && (this.runStep(), Ck = !0, (0, oS.d)()););
          Ck && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(kk) {
        this.drain(), this.steps = kk, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (kk) {
          queueMicrotask((() => {
            throw kk
          }))
        }
      }
      runStep() {
        const kk = this.steps,
          ek = kk.shift();
        if (void 0 !== ek) try {
          ek() || this.steps !== kk || kk.unshift(ek)
        } catch (Ck) {
          throw this.steps = [], Ck
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let kk = !1;
          const ek = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Ck = (0, oS.h)((ek => {
              kk = !0, this.onIdle(ek)
            }), {
              timeoutMs: ek
            });
          kk || (this.cancel = Ck)
        }
      }
      unschedule() {
        var kk;
        null === (kk = this.cancel) || void 0 === kk || kk.call(this), this.cancel = null
      }
    }
    var Au = Ck(50),
      yu = Ck(2372),
      Uu = Ck(43027),
      Ru = Ck(1386),
      lu = Ck(44845);

    function pu(kk) {
      let ek = (0, lu.B)(),
        Ck = null;
      const Xk = (0, lu.G)(((Xk, Sk) => {
        ek = Xk, ek ? kk.opened("open_lock") : ((0, lu.f)() && document.hasFocus() && kk.pressed(Sk), null !== Ck && (kk.opened(Ck), Ck = null))
      }));
      let Sk = HX.b.get("menuStack");
      const Tk = Gk.k.subscribe("appManagerUpdated|menuStack", (Xk => {
        const Tk = function(kk, ek) {
          const Ck = (0, Ru.M)(ek);
          return null === Ck || kk.includes(Ck) ? null : "dialog" === Ck.kind ? "open_dialog" : "page" === Ck.kind && Ck.page === ZC.q.SHOP ? "open_shop" : "open_menu"
        }(Sk, Xk);
        Sk = Xk, null !== Tk && (!ek || (0, lu.B)() ? kk.opened(Tk) : Ck = Tk)
      }));
      return () => {
        Xk(), Gk.k.unsubscribe(Tk)
      }
    }
    var nu = Ck(13763),
      fu = Ck(1239);
    const Zu = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const au = Math.random() < .02,
      qu = 1e3,
      bu = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((kk => Au.j[kk]))),
      ru = new Map;
    class Mu {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ru;
        this.deps = kk, this.page = ek, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = kk => {
          if ((0, yu.s)(kk)) return;
          if (this.deps.taskBegan(), kk.target instanceof Element && null !== kk.target.closest(".JoystickZone")) return;
          const ek = kk.target instanceof HTMLCanvasElement;
          "pointerdown" !== kk.type && ek || (this.press = {
            atMs: kk.timeStamp,
            forLockOnly: ek
          })
        }, this.onKeyDown = kk => {
          this.deps.taskBegan(), kk.repeat || (this.press = {
            atMs: kk.timeStamp,
            forLockOnly: bu.has(kk.code)
          })
        }, this.onKeyUp = kk => {
          this.deps.taskBegan(), "Escape" === kk.key && (this.press = {
            atMs: kk.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const kk = new AbortController,
          {
            signal: ek
          } = kk,
          Ck = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [wk, ik] of Ck) window.addEventListener(wk, ik, {
          capture: !0,
          passive: !0,
          signal: ek
        });
        const Xk = ["pointerlockchange", "fullscreenchange"];
        for (const wk of Xk) window.addEventListener(wk, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: ek
        });
        for (const wk of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...Xk]) window.addEventListener(wk, this.deps.taskEnded, {
          passive: !0,
          signal: ek
        });
        const Sk = pu({
            pressed: kk => {
              this.press = {
                atMs: kk,
                forLockOnly: !1
              }
            },
            opened: kk => {
              this.opened(kk, performance.now())
            }
          }),
          Tk = (0, Uu.k)((() => {
            (0, Uu.d)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(kk) {
          let ek = -1 / 0,
            Ck = -1 / 0,
            Xk = !1,
            Sk = 0;
          const Tk = Ck => {
              (Xk || 0 !== (4 & Ck.buttons) || Ck.altKey) && Ck.deltaY > 0 && Ck.target instanceof HTMLCanvasElement && Ck.timeStamp - ek > kk.maxNotchAgeMs && (ek = Ck.timeStamp)
            },
            wk = kk => {
              Xk = 0 !== (4 & kk.buttons), "mouseup" !== kk.type && Xk && 1 === kk.button && kk.target instanceof HTMLCanvasElement && (Ck = kk.timeStamp)
            },
            ik = (0, fu.e)("pointermove", (kk => {
              1 === kk.button && wk(kk)
            }));
          window.addEventListener("wheel", Tk, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", wk, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", wk, {
            capture: !0,
            passive: !0
          });
          const Vk = Gk.k.subscribe("cameraZoomSet", (Ck => {
            const Xk = Sk,
              Tk = ek;
            Sk = Ck, ek = -1 / 0, Xk > 0 || Ck <= 0 || kk.leftFirstPerson(Tk)
          }));
          return (0, nu.H)((ek => {
            kk.emoteWheelOpened(function(kk) {
              return null === kk ? "open_emote_wheel_undrawn" : kk < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(ek), Ck)
          })), {
            forgetInput: () => {
              ek = -1 / 0, Ck = -1 / 0, Xk = !1
            },
            stop: () => {
              ik(), window.removeEventListener("wheel", Tk, {
                capture: !0
              }), window.removeEventListener("mousedown", wk, {
                capture: !0
              }), window.removeEventListener("mouseup", wk, {
                capture: !0
              }), Gk.k.unsubscribe(Vk), (0, nu.H)(null)
            }
          }
        }({
          maxNotchAgeMs: qu,
          emoteWheelOpened: (kk, ek) => {
            this.emoteWheelOpened(kk, ek, performance.now())
          },
          leftFirstPerson: kk => {
            this.leftFirstPerson(kk, performance.now())
          }
        }), this.unlisten = () => {
          var ek;
          kk.abort(), null === (ek = this.emoteWheelAndZoom) || void 0 === ek || ek.stop(), Sk(), Tk()
        }
      }
      stop() {
        var kk;
        null === (kk = this.unlisten) || void 0 === kk || kk.call(this), this.unlisten = null, this.hidden()
      }
      drawn(kk, ek) {
        const Ck = kk - this.lastDrawnMs;
        this.lastDrawnMs = kk, this.drewLast = !0;
        const {
          open: Xk,
          ending: Sk
        } = this;
        if (null !== Sk && (this.ending = null, Ck <= Yu && this.deps.inGame() && (this.addFrame(Sk, Ck, ek), this.reportWorst(Sk))), null !== Xk) {
          if (Xk.firstFrameMs < 0) {
            if (Xk.firstFrameMs = kk, Ck > Yu || "open_third_person" === Xk.moment) return
          } else if (Ck > Yu || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(Xk, Ck, ek), kk - Xk.firstFrameMs > 500 && (this.reportWorst(Xk), this.open = null)
        }
      }
      addFrame(kk, ek, Ck) {
        ek > kk.worstMs && (kk.worstMs = ek, kk.worstVerdict = Ck)
      }
      reportWorst(kk) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: kk.worstMs,
          value: `${kk.value}:${kk.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(kk) {
        this.drewLast = !1;
        const {
          open: ek
        } = this;
        if (null === ek || ek.shown || ek.firstFrameMs < 0) return;
        ek.shown = !0;
        const Ck = kk - ek.pressMs;
        Ck > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Ck,
          value: ek.value
        })
      }
      hidden() {
        var kk;
        this.open = null, this.ending = null, this.press = null, null === (kk = this.emoteWheelAndZoom) || void 0 === kk || kk.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(kk, ek) {
        if (!this.deps.inGame()) return;
        const Ck = this.countOpen(kk),
          {
            press: Xk
          } = this;
        this.open = null, null === Xk || ek - Xk.atMs > qu || Xk.forLockOnly && "open_lock" !== kk || this.watch(kk, Ck, Xk.atMs) && (this.press = null)
      }
      emoteWheelOpened(kk, ek, Ck) {
        var Xk, Sk;
        if (!this.deps.inGame()) return;
        const {
          open: Tk
        } = this, wk = Math.max(null !== (Xk = null === (Sk = this.press) || void 0 === Sk ? void 0 : Sk.atMs) && void 0 !== Xk ? Xk : -1 / 0, ek);
        if (null !== Tk && Zu.has(Tk.moment) && Tk.pressMs === wk) return;
        const ik = this.countOpen(kk);
        (null === Tk || Zu.has(Tk.moment)) && (this.open = null, Ck - wk <= qu && this.watch(kk, ik, wk))
      }
      leftFirstPerson(kk, ek) {
        if (!this.deps.inGame()) return;
        const {
          open: Ck
        } = this;
        if (null !== Ck && Zu.has(Ck.moment) && (this.ending = Ck, this.open = null), ek - kk > qu) return;
        const Xk = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", Xk, kk)
      }
      countOpen(kk) {
        var ek;
        const Ck = null !== (ek = this.page.get(kk)) && void 0 !== ek ? ek : {
          seen: 0,
          timed: 0
        };
        return this.page.set(kk, Ck), {
          counts: Ck,
          turn: 0 === Ck.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(kk, ek, Ck) {
        let {
          counts: Xk,
          turn: Sk
        } = ek;
        if (Xk.timed >= 3) return !1;
        Xk.timed++;
        const Tk = this.drewLast && this.deps.inFrame() && "open_third_person" !== kk;
        return this.open = {
          moment: kk,
          value: `${kk}:${Sk}`,
          pressMs: Ck,
          firstFrameMs: Tk ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var ju = Ck(2251),
      Lu = Ck(1004),
      zu = Ck(8607),
      hu = Ck(45083);
    const Du = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Eu {
      constructor(kk) {
        this.deps = kk, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = kk.startedHiddenAtMs, this.hiddenFromStart = kk.startedHiddenAtMs >= 0
      }
      visibilityChanged(kk, ek) {
        if (kk) return this.end(ek, !0), this.hiddenAtMs = ek, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Ck = ek - this.hiddenAtMs,
          Xk = this.hiddenFromStart,
          Sk = Xk ? hu.h : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(ek);
        const Tk = this.deps.menuOpen(),
          wk = Tk && !this.menuSeen;
        this.menuSeen ||= Tk, !this.deps.sampled || Ck < 1e3 || this.sent >= 5 || (this.show = {
          showMs: ek,
          hiddenMs: Ck,
          showIndex: this.shows,
          hideCause: Sk,
          startedHidden: Xk,
          menuOpen: Tk,
          firstMenuShow: wk,
          inGame: this.deps.inGame(),
          lossesAtShow: this.deps.renderLosses(),
          longFrames: this.deps.longFrames(),
          firstRafMs: -1,
          lastRafMs: -1,
          firstGapMs: -1,
          longestGapMs: -1,
          coreRenderUs: -1,
          frameSkipped: !1
        })
      }
      animationFrame(kk) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const ek = this.show;
        if (null !== ek) {
          if (ek.firstRafMs < 0) ek.firstRafMs = kk;
          else {
            const Ck = kk - ek.lastRafMs;
            ek.firstGapMs < 0 && (ek.firstGapMs = Ck), ek.longestGapMs = Math.max(ek.longestGapMs, Ck)
          }
          ek.lastRafMs = kk, kk - ek.showMs >= 2e3 && this.end(kk, !1)
        }
      }
      frameRan(kk, ek) {
        const Ck = this.show;
        null !== Ck && ("skipped" === ek ? Ck.frameSkipped = !0 : (0, zu.b)(ek) && Ck.coreRenderUs < 0 && (Ck.coreRenderUs = kk.headerWord(VT.ob.RenderUs)))
      }
      stop() {
        var kk, ek;
        null === (kk = this.show) || void 0 === kk || null === (ek = kk.longFrames) || void 0 === ek || ek.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(kk, ek) {
        const Ck = this.show;
        if (null === Ck) return;
        this.show = null, this.sent++;
        const Xk = {
          hidden_ms: Math.round(Ck.hiddenMs),
          window_ms: Math.round(kk - Ck.showMs),
          show_index: Ck.showIndex
        };
        Number.isNaN(Ck.hideCause.blurToHideMs) || (Xk.blur_to_hide_ms = Math.round(Ck.hideCause.blurToHideMs)), Number.isNaN(Ck.hideCause.lockLossToHideMs) || (Xk.lock_loss_to_hide_ms = Math.round(Ck.hideCause.lockLossToHideMs)), Ck.firstRafMs >= 0 && (Xk.show_to_first_raf_ms = Math.round(Math.max(0, Ck.firstRafMs - Ck.showMs))), Ck.firstGapMs >= 0 && (Xk.first_gap_ms = Math.round(Ck.firstGapMs), Xk.longest_gap_2s_ms = Math.round(Ck.longestGapMs)), null !== Ck.longFrames && (Xk.loaf_blocking_2s_ms = Math.round(Ck.longFrames.blockingBetween(Ck.showMs, Math.min(kk, Ck.showMs + 2e3))), Ck.longFrames.stop()), Ck.coreRenderUs >= 0 && (Xk.core_render_us = Ck.coreRenderUs), this.deps.send({
          values: Xk,
          context: {
            client: "wasm",
            renderer: Du[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Ck.lossesAtShow),
            frame_skipped: String(Ck.frameSkipped),
            menu_open_at_show: String(Ck.menuOpen),
            first_menu_show_this_page: String(Ck.firstMenuShow),
            in_game: String(Ck.inGame),
            rehid: String(ek),
            started_hidden: String(Ck.startedHidden),
            hide_reason: Ck.hideCause.reason
          }
        })
      }
    }

    function su() {
      var kk, ek;
      if ("undefined" === typeof PerformanceObserver || null === (kk = null === (ek = PerformanceObserver.supportedEntryTypes) || void 0 === ek ? void 0 : ek.includes("long-animation-frame")) || void 0 === kk || !kk) return null;
      const Ck = [],
        Xk = kk => {
          Ck.push(...kk)
        },
        Sk = new PerformanceObserver((kk => {
          Xk(kk.getEntries())
        }));
      return Sk.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(kk, ek) {
          Xk(Sk.takeRecords());
          let Tk = 0;
          for (const Xk of Ck) Xk.startTime + Xk.duration > kk && Xk.startTime < ek && (Tk += Xk.blockingDuration);
          return Tk
        },
        stop() {
          Sk.disconnect()
        }
      }
    }
    var Iu = Ck(40024),
      tu = Ck(44865);
    var Wu = Ck(6627),
      Hu = Ck(4130),
      vu = Ck(804),
      mu = Ck(886),
      Ou = Ck(937),
      gu = Ck(946),
      Nu = Ck(7545),
      Bu = Ck(7512),
      Fu = Ck(769),
      kK = Ck(6475),
      eK = Ck(8018),
      CK = Ck(42894),
      XK = Ck(6421),
      SK = Ck(42721),
      oK = Ck(42654),
      TK = Ck(40011);
    const wK = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      old_intel_selftest: !0,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
      win_old_chromium: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };
    class iK {
      constructor(kk) {
        this.update = kk, this.data = {}, this.fields = (GK ??= (0, Hu.h)(), GK), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Nu.b)({
          refreshHz: kk.frame.refreshHz,
          msaa: kk.shell.msaa(),
          autoMsaaOff: (0, TK.c)()
        })
      }
      step(kk) {
        const ek = Math.min(this.fields.length, this.next + kk);
        for (; this.next < ek; this.next++) {
          const kk = this.fields[this.next].name;
          this.data[kk] = VK(kk, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let GK = null;

    function VK(kk, ek, Ck) {
      var Xk, Sk, Tk, wk, ik;
      const {
        shell: Gk,
        frame: Vk,
        pacing: Yk,
        fps: dk,
        initialFps: uk,
        lightFailures: Kk,
        colyseusPing: Qk,
        page: Jk,
        spotDrawn: Pk,
        worn: xk,
        worldgen: ck
      } = ek, {
        canvas: Ak
      } = Gk;
      let yk;
      if ((0, vu.Qb)(kk)) yk = (0, Hd.d)(kk);
      else if ((0, Hd.g)(kk)) yk = Jk[kk];
      else if ((0, Nu.f)(kk)) yk = Ck[kk];
      else switch (kk) {
        case "fps":
          yk = dk;
          break;
        case "vG":
          yk = uk;
          break;
        case "FG":
          yk = (0, kd.F)((0, tu.e)().n);
          break;
        case "kV":
          yk = Math.max(Ak.width, Ak.height);
          break;
        case "eV":
          yk = Math.min(Ak.width, Ak.height);
          break;
        case "CV":
          yk = navigator.hardwareConcurrency || null;
          break;
        case "XV":
          yk = (0, ni.getWebGpuSupported)();
          break;
        case "SV":
          yk = null === Gk.fallbackReason ? null : wK[Gk.fallbackReason];
          break;
        case "oV":
          yk = Vk.cpuFrameMs;
          break;
        case "TV":
          yk = Vk.refreshHz;
          break;
        case "wV":
          yk = Vk.cpuBottleneck;
          break;
        case "iV":
          yk = Vk.frameIntervalCv;
          break;
        case "GV":
          yk = Vk.frameMs;
          break;
        case "VV":
          yk = Vk.tickMs;
          break;
        case "xV":
          yk = Vk.mainBusyShare;
          break;
        case "cV":
          yk = Vk.mainProbeDelayMs;
          break;
        case "YV":
          yk = Vk.longAnimationFramesPerMin;
          break;
        case "dV":
          yk = Vk.longAnimationFrameTimeShare;
          break;
        case "uV":
          yk = Vk.longAnimationFrameScriptShare;
          break;
        case "KV":
          yk = Vk.framesOver50msPerMin;
          break;
        case "QV":
          yk = Vk.framesOver100msPerMin;
          break;
        case "JV":
          yk = Vk.missedFramesPerMin;
          break;
        case "PV":
          yk = Vk.missedFramesMainIdlePerMin;
          break;
        case "AV":
          yk = Vk.gpuPassMs;
          break;
        case "yV":
          yk = Vk.gpuSubmitToDoneMs;
          break;
        case "RV":
          yk = Yk.lagP50Ms;
          break;
        case "lV":
          yk = Yk.lagP90Ms;
          break;
        case "pV":
          yk = Yk.heldShare;
          break;
        case "hV":
          yk = (0, Jd.e)(Kk);
          break;
        case "NG":
          yk = Qk;
          break;
        case "nV":
        case "fV":
        case "ZV":
        case "aV":
        case "qV":
        case "bV":
        case "rV":
        case "MV":
        case "jV":
        case "LV":
        case "zV":
        case "tV":
        case "WV":
          yk = null;
          break;
        case "DV":
          yk = ck.busyness;
          break;
        case "EV":
          yk = ck.tasksPerMin;
          break;
        case "sV":
          yk = ck.keptPerMin;
          break;
        case "IV":
          yk = ck.replacedPerMin;
          break;
        case "HV":
          yk = xk.wearers;
          break;
        case "VY":
          yk = (0, ni.getPlatformType)();
          break;
        case "YY":
          yk = (0, ni.getGpuVendor)();
          break;
        case "dY":
          yk = SK.e[Gk.backend];
          break;
        case "uY":
          yk = (0, Fu.c)();
          break;
        case "KY":
          yk = (0, ni.getOperatingSystem)();
          break;
        case "QY":
          yk = (0, ni.getTrafficSource)();
          break;
        case "JY":
          yk = null !== (Xk = HX.b.get("gameEntrySource")) && void 0 !== Xk ? Xk : mu.h;
          break;
        case "PY":
          yk = null !== (Sk = Vk.frameLimiter) && void 0 !== Sk ? Sk : mu.h;
          break;
        case "xY":
          yk = (0, Ou.j)();
          break;
        case "cY":
          yk = null !== (Tk = (0, gu.h)()) && void 0 !== Tk ? Tk : mu.h;
          break;
        case "AY":
          yk = (0, Ou.d)(Ak.width, Ak.height);
          break;
        case "yY":
          yk = (0, Hu.i)(-(new Date).getTimezoneOffset());
          break;
        case "aY":
          yk = null !== (wk = Gk.fallbackReason) && void 0 !== wk ? wk : mu.h;
          break;
        case "rY":
          yk = "ready";
          break;
        case "MY":
          yk = (0, ni.getSoftwareRenderer)();
          break;
        case "RY":
          yk = (0, kK.b)();
          break;
        case "lY":
          yk = (0, eK.h)().replayState;
          break;
        case "pY":
          yk = (0, eK.h)().replaySelection;
          break;
        case "nY":
          yk = null !== Gk.shaderPackReach() ? "true" : "false";
          break;
        case "fY":
          yk = CK.shaderPackPage.presetLabel(null !== Gk.shaderPackReach());
          break;
        case "ZY": {
          const kk = Gk.shaderPackImpl();
          yk = null === kk ? "none" : (0, oK.j)(kk, Pk);
          break
        }
        case "jY":
          yk = null !== (ik = Gk.shaderPackReach()) && void 0 !== ik && ik.sceneDepth ? "true" : "false";
          break;
        case "LY":
          yk = (0, oK.n)(Gk.shaderPackReach());
          break;
        case "zY":
          yk = (0, XK.d)();
          break;
        case "hY":
          yk = Lu.y;
          break;
        case "HY":
          yk = (0, Hd.j)();
          break;
        case "vY":
          yk = Bu.e;
          break;
        case "mY":
          yk = xk.shownBand;
          break;
        case "OY":
          yk = xk.nearBand;
          break;
        case "UY": {
          const kk = Gk.mN();
          yk = null === kk ? mu.h : String(kk);
          break
        }
        case "qY":
        case "bY":
          yk = mu.h;
          break;
        default:
          throw new Error(`Unhandled field name: ${kk}`)
      }
      if (void 0 === yk) throw new Error(`Metric ${kk} has no value`);
      return yk
    }

    function YK(kk) {
      return new dK(kk)
    }
    class dK {
      constructor(kk) {
        var ek, Xk, Sk;
        this.shell = kk, this.tracker = new td, this.gpu = new gd, this.pacing = new ku, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new cu, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new md, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new ou(this.tracker, ((kk, ek, Ck, Xk) => {
          this.shell.mainStalled(kk, ek, Ck, Xk)
        }), (kk => this.shell.CB(kk))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = kk => {
          var ek, Ck;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, kk.timeStamp), document.hidden) && (null === (ek = this.opens) || void 0 === ek || ek.hidden(), null === (Ck = this.fights) || void 0 === Ck || Ck.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var kk;
          this.mainStall.unloading(), null === (kk = this.fights) || void 0 === kk || kk.cut()
        }, this.onPageHide = () => {
          var kk;
          null === (kk = this.fights) || void 0 === kk || kk.take(), this.sending.drain()
        }, this.showFrames = function(kk) {
          const ek = ld.thisPageLoadSampled;
          let Ck = 0;
          ek && "webgpu" !== kk.backend && kk.canvas.addEventListener("webglcontextlost", (() => {
            Ck++
          }));
          const Xk = new hu.d,
            Sk = new Eu({
              sampled: ek,
              backend: kk.backend,
              menuOpen: ju.t,
              inGame: () => kk.inGame(),
              renderLosses: () => Ck + Lu.A.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: su,
              hideCauses: Xk,
              send: kk => {
                let {
                  values: ek,
                  context: Ck
                } = kk;
                (0, ld.logClientMeasurement)("tab_show_frames", ek, Ck)
              }
            });
          return ek && Xk.listen(), Sk
        }(kk), this.opens = function(kk, ek) {
          if (!au) return null;
          const Ck = new Mu({
            inGame: () => kk.inGame(),
            inFrame: () => kk.inFrame(),
            taskBegan: () => {
              ek.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              ek.missedFrames.onTaskEnd(performance.now())
            },
            report: Ow.V
          });
          return Ck.listen(), ek.judgeFrames((kk => {
            Ck.rendered(kk)
          })), Ck
        }(kk, this.tracker.limiterTelemetry), this.fights = xu(kk), this.worldgen = new Xu(kk.readWorldgenCounts), (0, Iu.f)(kk.backend, kk.canvas, kk.adapterVendor), this.tracker.start((() => !kk.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), ek = "wasm", Xk = () => {
          const {
            n: ek,
            sampleCount: Ck
          } = (0, tu.e)();
          return `${kk.backend}, quality steps aim at up to ${Wu.c.target.maxFps} fps, pixel n ${ek}, msaa ${Ck}`
        }, Sk = ek => {
          ek.setLoadCounts(kk.readLoadCounts), this.frameDebug = ek, null !== this.game && ek.joined(!0, this.gameJoinedMs)
        }, (0, yS.n)("frame") && Ck.e(44).then((() => Ck(66197))).then((kk => {
          let {
            startFrameDebug: Ck
          } = kk;
          Sk(Ck(ek, Xk()))
        }), (kk => {
          console.error("[debug:frame] the frame topic didn't load", kk)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(kk) {
        var ek;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(kk), this.tracker.onAnimationFrame(kk), null === (ek = this.frameDebug) || void 0 === ek || ek.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(kk, ek, Ck) {
        this.ping.onFrame(kk.headerWord(VT.ob.PingSent), ek), this.sendsStartMs = ek, this.sendsEndMs = Ck
      }
      frameRan(kk, ek, Ck, Xk) {
        var Sk, Tk, wk;
        this.ping.onFrame(kk.headerWord(VT.ob.PingSent), Ck);
        const ik = this.tracker;
        this.pacing.onFrame(kk, ik.isSampling(), Xk);
        const Gk = kk.headerWord(VT.ob.TickUs) / 1e3 + (0, yT.N)();
        var Vk;
        (ik.Iy(Gk), this.showFrames.frameRan(kk, Xk), null !== this.game) && (null === (Vk = this.frameDebug) || void 0 === Vk || Vk.inGame());
        const Yk = this.sendsStartMs >= ek ? this.sendsEndMs - this.sendsStartMs : 0,
          dk = Math.max(0, Ck - ek - Gk - Yk);
        if ("drawn" !== Xk) {
          var uk, Kk;
          if (null === (uk = this.frameDebug) || void 0 === uk || uk.wasmFrame(kk, ek, Ck, Xk, ik.isSampling(), Gk), ik.limiterTelemetry.missedFrames.onUndrawnFrame(ek, Ck), null === (Kk = this.opens) || void 0 === Kk || Kk.undrawn(), "paced" === Xk) this.pacedCpuMs += dk, this.mainStall.paced();
          else if ("skipped" === Xk) {
            var Qk;
            this.mainStall.reset(), null === (Qk = this.fights) || void 0 === Qk || Qk.cut()
          }
          return
        }
        this.followGame(), null === (Sk = this.frameDebug) || void 0 === Sk || Sk.wasmFrame(kk, ek, Ck, Xk, ik.isSampling(), Gk), this.mainStall.drawn(ek), ik.onFrameStart(ek), null === (Tk = this.opens) || void 0 === Tk || Tk.drawn(ek, ik.limiterTelemetry.missedFrames.verdict), null === (wk = this.fights) || void 0 === wk || wk.drawn(ek);
        this.gpu.onFrame(kk.headerWord(VT.ob.GpuSampled), kk.headerWord(VT.ob.GpuTimed), kk.headerWord(VT.ob.GpuFrameUs), ik.isSampling()) && ik.onGpuSampleStarted(), ik.onFrameCpu(dk + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ek)
      }
      framePaced() {
        var kk;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (kk = this.frameDebug) || void 0 === kk || kk.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var kk, ek, Ck;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (kk = this.frameDebug) || void 0 === kk || kk.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (ek = this.opens) || void 0 === ek || ek.stop(), null === (Ck = this.fights) || void 0 === Ck || Ck.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const kk = this.shell.joinedGame();
        if (kk !== this.game) {
          var ek;
          const Tk = null === this.game;
          if (this.game = kk, null !== kk) {
            var Ck;
            const kk = Tk || this.joinedSinceNone;
            kk && (this.gameJoinedMs = performance.now()), null === (Ck = this.frameDebug) || void 0 === Ck || Ck.joined(kk)
          } else {
            var Xk;
            null === (Xk = this.frameDebug) || void 0 === Xk || Xk.left()
          }
          var Sk;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (ek = this.fights) || void 0 === ek || ek.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Tk) this.mainStall.newGame(), null === (Sk = this.fights) || void 0 === Sk || Sk.newGame();
          else this.mainStall.reset()
        }
        return null !== kk
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(kk) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = kk
        }
        this.fpsFrames++;
        const ek = kk - this.fpsSpanStartMs;
        if (!(ek < vd.e)) {
          if (!document.hidden) {
            const Ck = 1e3 * this.fpsFrames / ek;
            this.firstSpanFps ??= Ck, this.initialFps = this.firstSpanFps, this.fpsOverTime = Ck, (0, uT.m)({
              fps: Ck,
              startMs: this.fpsSpanStartMs,
              endMs: kk
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = kk
        }
      }
      flush() {
        this.sending.drain();
        const kk = this.followGame(),
          {
            cpuFrameMs: ek,
            refreshHz: Ck,
            cpuBottleneck: Xk,
            frameIntervalCv: Sk,
            ...Tk
          } = this.tracker.snapshotAndReset(),
          wk = this.shell.inGame(),
          ik = wk && this.inGameAtLastFlush,
          Gk = ik ? Tk : function(kk) {
            let {
              frameLimiter: ek
            } = kk;
            return {
              ...Dd,
              frameLimiter: null === ek ? null : "unknown"
            }
          }(Tk),
          Vk = this.pacing.snapshotAndReset(ik),
          Yk = (0, Tu.l)();
        this.inGameAtLastFlush = wk;
        const dk = this.shell.canSend(),
          uk = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && dk);
        this.ranSinceFlush = !document.hidden && dk, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Kk = this.shell.shaderPackSpotFrames(),
          Qk = this.spotFramesAtLastFlush,
          Jk = null !== Kk && null !== Qk && Kk !== Qk && Kk > 0;
        if (this.spotFramesAtLastFlush = Kk, !kk || !dk) return;
        const Pk = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const xk = performance.now(),
          Ak = (0, Hd.t)((0, Hd.q)(xk), this.unsentPage),
          yk = new iK({
            shell: this.shell,
            frame: {
              cpuFrameMs: ek,
              refreshHz: Ck,
              cpuBottleneck: Xk,
              frameIntervalCv: Sk,
              ...Gk
            },
            pacing: Vk,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: Ak,
            spotDrawn: Jk,
            worn: Yk,
            worldgen: uk
          }),
          Uk = this.game;
        let Rk = null,
          lk = !1;
        this.sending.start([() => yk.step(40), () => (Rk = function(kk) {
          const ek = (0, nC.f)((0, io.h)(kk)),
            Ck = new Uint8Array(ck.$d.BYTES + ek.length);
          return new DataView(Ck.buffer).setUint16(0, io.c.AnalyticsUpdate, !0), Ck.set(ek, ck.$d.BYTES), Ck
        }(yk.data), !0), () => (lk = null !== Rk && this.send(Uk, Ak, Rk), !0), () => (lk && (0, Hd.n)(yk.data, "wasm", xk), !0)]), (document.hidden || Pk) && this.sending.drain()
      }
      send(kk, ek, Ck) {
        return this.shell.joinedGame() === kk && this.shell.canSend() ? function(kk, ek, Ck) {
          return (0, To.c)(), kk(ck.n.Send, ek, Ck)
        }(this.shell.writeCmd, Pk.Zd, Ck) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Jd.d), !0) : (this.unsentPage = ek, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = ek, !1)
      }
    }
    var uK = Ck(1935),
      KK = Ck(1964),
      QK = Ck(1244),
      JK = Ck(814),
      PK = Ck(43048),
      xK = Ck(8398);
    const cK = new Set(["forward", "backward", "left", "right"].flatMap((kk => Au.j[kk]))),
      AK = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class yK {
      constructor(kk) {
        this.deps = kk, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(kk, ek, Ck) {
        const Xk = UK(kk, ek);
        !this.reported && null !== Xk && this.deps.inTouchLayout() && (this.held.add(Xk), this.keys.add(`${kk||"none"}/${ek}`), this.since ??= Ck)
      }
      keyUp(kk, ek) {
        const Ck = UK(kk, ek);
        null !== Ck && this.held.delete(Ck), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(kk) {
        if (this.reported || null === this.since) return;
        const ek = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === ek) return void this.releaseAll();
        if (kk - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, ek)), this.padInHold ||= this.deps.padActive(), kk - this.since < 1500) return;
        const Ck = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Ck || this.stillHolds++, (Ck || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Ck,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Ck ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function UK(kk, ek) {
      if ("" !== kk) return cK.has(kk) ? kk : null;
      const Ck = ek.toLowerCase();
      return AK.has(Ck) ? Ck : null
    }

    function RK() {
      const kk = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((kk => kk ? [kk.id.slice(0, 60)] : []));
      return kk.length > 0 ? kk.join(" | ") : "none"
    }

    function lK(kk) {
      const ek = kk.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, ld.logClientLineFromEveryPage)(ek, {
        ...(0, QK.d)(),
        client: "wasm",
        keys: kk.keys.slice(0, 120),
        holds: String(kk.holds),
        max_speed: kk.maxSpeed.toFixed(2),
        active_device: HX.b.get("activeInputDevice"),
        pads: RK().slice(0, 160),
        pad_holds: String(kk.padHolds),
        focused: String(document.hasFocus()),
        site: JK.siteUsed,
        mobile: String((0, ni.isMobile)()),
        uY: (0, Fu.c)(),
        android: String((0, KK.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, KK.i)(navigator.userAgent))
      })
    }

    function pK(kk) {
      const ek = new yK({
        speed: () => function(kk) {
          if (null === kk || void 0 === kk || !kk.isCoreRunning || !kk.localPlayerAlive()) return null;
          const ek = kk.api.apiView;
          return Math.hypot(ck.u.localVel(ek, 0, 0), ck.u.localVel(ek, 0, 2))
        }(kk()),
        inTouchLayout: () => HX.b.get("isTouchScreen") && "inGame" === HX.b.get("gameState") && !(0, ju.t)(),
        joystickPushed: PK.h,
        padActive: uK.m,
        report: lK
      });
      let Ck = 0;
      const Xk = () => {
          window.clearInterval(Ck), Ck = 0
        },
        Sk = kk => {
          kk.repeat || (0, xK.f)(kk.target) || (ek.keyDown(kk.code, kk.key, performance.now()), ek.timing && 0 === Ck && (Ck = window.setInterval((() => {
            ek.sample(performance.now()), ek.done ? ik() : ek.timing || Xk()
          }), 100)))
        },
        Tk = kk => {
          ek.keyUp(kk.code, kk.key)
        },
        wk = () => {
          ek.releaseAll()
        };
      window.addEventListener("keydown", Sk, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Tk, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", wk);
      const ik = () => {
        Xk(), window.removeEventListener("keydown", Sk, {
          capture: !0
        }), window.removeEventListener("keyup", Tk, {
          capture: !0
        }), window.removeEventListener("blur", wk)
      };
      return ik
    }
    var nK = Ck(10593);
    const fK = (0, XX.k)("Noticeboard"),
      ZK = (0, XX.k)("Standing Noticeboard|meta|rot4|lrud");

    function aK(kk) {
      return fK <= kk && kk <= ZK
    }
    const qK = new Uint8Array(ZK - fK + 1);
    for (let iQ = fK; iQ <= ZK; iQ++) qK[iQ - fK] = (0, nK.r)(XX.h[iQ].meta.metaStr);
    const bK = 64,
      rK = bK * bK,
      [MK, jK, LK, zK] = [0, 1, 2, 3];

    function hK(kk) {
      var ek, Ck;
      return "string" === typeof(null === kk || void 0 === kk || null === (ek = kk.persisted) || void 0 === ek || null === (Ck = ek.shared) || void 0 === Ck ? void 0 : Ck.text)
    }

    function DK(kk, ek) {
      let [Ck, , Xk] = ek;
      const [Sk, , Tk] = nK.v[kk][jK];
      return Ck * Sk + Xk * Tk
    }

    function EK(kk, ek, Ck) {
      return Ck[1] - ek[1] || DK(kk, ek) - DK(kk, Ck)
    }

    function sK(kk, ek, Ck, Xk, Sk) {
      var Tk;
      let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk(ek[0], ek[1], ek[2]);
      if (!(qK[wk - fK] & 1 << Ck)) return null;
      const [ik, Gk, Vk] = nK.v[Sk][Ck], Yk = [ek[0] + ik, ek[1] + Gk, ek[2] + Vk], dk = kk(Yk[0], Yk[1], Yk[2]), uk = null === (Tk = XX.h[dk]) || void 0 === Tk ? void 0 : Tk.meta;
      return (null === uk || void 0 === uk ? void 0 : uk.rootId) === Xk && uk.rot === Sk && qK[dk - fK] & 1 << (1 ^ Ck) ? Yk : null
    }

    function IK(kk, ek, Ck, Xk) {
      const Sk = kk(ek, Ck, Xk);
      if (!aK(Sk)) return null;
      const {
        rootId: Tk,
        rot: wk
      } = XX.h[Sk].meta, ik = (ek, Ck) => {
        let Xk = ek,
          Sk = 1;
        for (let ik = sK(kk, Xk, Ck, Tk, wk); ik && Sk < bK; ik = sK(kk, Xk, Ck, Tk, wk)) Xk = ik, Sk++;
        return {
          end: Xk,
          cells: Sk
        }
      }, Gk = ik(ik([ek, Ck, Xk], MK).end, LK).end, Vk = ik(Gk, jK).cells, [Yk, , dk] = nK.v[wk][jK];
      let uk = 1;
      kk: for (; uk < bK; uk++)
        for (let ek = 0; ek < Vk; ek++)
          if (!sK(kk, [Gk[0] + Yk * ek, Gk[1] - uk + 1, Gk[2] + dk * ek], zK, Tk, wk)) break kk;
      return {
        anchor: Gk,
        rootId: Tk,
        rot: wk,
        width: Vk,
        height: uk
      }
    }

    function tK(kk, ek) {
      for (const Ck of function(kk) {
          let {
            anchor: ek,
            rot: Ck,
            width: Xk,
            height: Sk
          } = kk;
          const [Tk, , wk] = nK.v[Ck][jK], ik = [];
          for (let Gk = 0; Gk < Sk; Gk++)
            for (let kk = 0; kk < Xk; kk++) ik.push([ek[0] + Tk * kk, ek[1] - Gk, ek[2] + wk * kk]);
          return ik
        }(kk))
        if (hK(ek(Ck[0], Ck[1], Ck[2]))) return Ck;
      return null
    }

    function WK(kk, ek, Ck, Xk, Sk) {
      const Tk = kk(Ck, Xk, Sk);
      if (!aK(Tk)) return null;
      const {
        rootId: wk,
        rot: ik
      } = XX.h[Tk].meta, Gk = [
        [Ck, Xk, Sk]
      ], Vk = new Set([Gk[0].join()]);
      let Yk = Gk[0],
        dk = null;
      for (let uk = 0; uk < Gk.length; uk++) {
        const Ck = Gk[uk];
        if (EK(ik, Ck, Yk) < 0 && (Yk = Ck), hK(ek(Ck[0], Ck[1], Ck[2]))) {
          const ek = IK(kk, Ck[0], Ck[1], Ck[2]);
          (!dk || EK(ik, ek.anchor, dk.anchor) < 0) && (dk = ek)
        }
        for (let ek = 0; ek < 4 && Gk.length < rK; ek++) {
          const Xk = sK(kk, Ck, ek, wk, ik);
          Xk && !Vk.has(Xk.join()) && (Vk.add(Xk.join()), Gk.push(Xk))
        }
      }
      return dk ??= IK(kk, Yk[0], Yk[1], Yk[2]), {
        cells: Gk,
        topLeft: Yk,
        rect: dk,
        textCell: tK(dk, ek)
      }
    }

    function HK(kk, ek, Ck) {
      const Xk = new Map;
      return function(kk, ek, Ck) {
        var Xk, Sk, Tk, wk, ik, Gk, Vk;
        const Yk = WK(kk, ek, Ck[0], Ck[1], Ck[2]),
          dk = Yk ? null !== (Xk = Yk.textCell) && void 0 !== Xk ? Xk : Yk.rect.anchor : Ck,
          uk = ek(dk[0], dk[1], dk[2]);
        return {
          pos: [Ck[0], Ck[1], Ck[2]],
          noticeboardSpan: Yk && {
            width: Yk.rect.width,
            height: Yk.rect.height
          },
          text: null !== (Sk = null === uk || void 0 === uk || null === (Tk = uk.persisted) || void 0 === Tk || null === (wk = Tk.shared) || void 0 === wk ? void 0 : wk.text) && void 0 !== Sk ? Sk : "",
          textSize: null !== (ik = null === uk || void 0 === uk || null === (Gk = uk.persisted) || void 0 === Gk || null === (Vk = Gk.shared) || void 0 === Vk ? void 0 : Vk.textSize) && void 0 !== ik ? ik : null
        }
      }(((kk, Ck, Xk) => ek.Ei(kk, Ck, Xk)), ((ek, Ck, Sk) => {
        const Tk = `${ek},${Ck},${Sk}`;
        return Xk.has(Tk) || Xk.set(Tk, (0, NS.d)(kk, ek, Ck, Sk)), Xk.get(Tk)
      }), Ck)
    }

    function vK(kk) {
      if (kk === rw.d) return 0;
      const ek = (0, zw.d)(kk);
      if (void 0 !== ek && ek <= AT.MAX_BLOCK_ID) return ek;
      const Ck = (0, zw.d)(kk.split("|")[0]);
      if (void 0 !== Ck && Ck <= AT.MAX_BLOCK_ID && (0, AT.rootMetaDescOf)(Ck) === kk) return Ck;
      throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function mK(kk) {
      const ek = null !== kk && 0 !== (ck.u.playerFlags(kk.api.apiView, 0) & ck.Id.CursorAim);
      ek !== (0, lu.w)() && (0, lu.O)(ek, null !== kk)
    }

    function OK(kk) {
      return (0, hT.e)(DT.G, kk)
    }
    var gK = Ck(45092);
    const NK = new class {
      constructor(kk) {
        this.importGame = kk, this.loads = new Map, this.loaded = new Map
      }
      load(kk) {
        const ek = (0, wk.Kb)(kk);
        if (!ik.has(ek)) return Promise.resolve(void 0);
        let Ck = this.loads.get(ek);
        return Ck || (Ck = this.importGame(ek).then((kk => {
          const Ck = kk.default;
          if ("function" !== typeof Ck) throw new Error(`${ek}'s client code has no default-exported factory`);
          return this.loaded.set(ek, Ck), Ck
        })).catch((kk => {
          throw this.loads.delete(ek), kk
        })), this.loads.set(ek, Ck)), Ck
      }
      loadedFactory(kk) {
        const ek = (0, wk.Kb)(kk);
        if (!ik.has(ek)) return;
        const Ck = this.loaded.get(ek);
        if (!Ck) throw new Error(`${ek}'s client code started before it loaded`);
        return Ck
      }
    }((kk => Ck(54943)(`./${kk}/${kk}Client`)));
    let BK = null,
      FK = null;
    async function kQ(kk) {
      BK ??= Promise.all([Ck.e(133), Ck.e(36)]).then((() => Ck(66129))).then((kk => {
        FK = kk.createDefaultClientPlugins
      }), (kk => {
        throw BK = null, kk
      })), await Promise.all([NK.load(kk), BK])
    }

    function eQ(kk) {
      kk.load(new mS(Aw, new Rw, void 0, Qw.k))
    }
    let CQ = !1;
    const XQ = new WeakMap;

    function SQ(kk) {
      try {
        kk()
      } catch (ek) {
        console.error("[bloxd-wasm-client] a session-end step failed", ek)
      }
    }

    function oQ(kk, ek) {
      ! function() {
        var kk, ek;
        SS.Howler.volume();
        const Ck = SS.Howler;
        null === (kk = Ck._autoResume) || void 0 === kk || kk.call(Ck), null === (ek = Ck._autoSuspend) || void 0 === ek || ek.call(Ck)
      }();
      const Ck = new pk(ek.core, ek.memory, ek.audio);
      let wk;
      try {
        wk = new Hw(Ck, ek.options)
      } catch (Kk) {
        return kk.crash(mw.A, Kk), null
      }(0, Yk.e)(vw(Ck, wk));
      const ik = new fY({
        running: kk,
        api: Ck,
        core: ek.core,
        memory: ek.memory,
        staleOr: ek.staleOr,
        reportFault: ek.reportReplayFault,
        options: ek.options,
        sessionInfo: ek.sessionInfo,
        replayShaderPack: ek.replayShaderPack
      });
      (0, yT.D)();
      const uk = new ow({
        api: Ck,
        tables: wk,
        sessionInfo: ek.sessionInfo,
        gameFactory: kk => NK.loadedFactory(kk),
        defaultPlugins: (kk, ek, Ck, Xk) => {
          if (null === FK) throw new Error("The default plugins started before they loaded");
          return FK(kk, ek, Ck, Xk)
        },
        serverOptions: ek.options,
        onNetEvent: kk => {
          ik.netEvent(kk), ek.onNetEvent(kk)
        },
        playSound: (kk, Ck, Xk, Sk, Tk, wk, ik) => ek.audio.playGame(kk, Ck, Xk, Sk, Tk, wk, ik),
        preloadSounds: kk => {
          ek.audio.preload(DS(kk))
        },
        onSessionEnd: () => {
          SQ(Tk.k), SQ(qw), SQ((() => {
            Sk.g.closeDialog()
          })), SQ((() => {
            ek.audio.endSession()
          }))
        },
        beforeWrite: ek.beforeWrite,
        beforeOp: ek.beforeOp,
        cameraScreen: aw,
        showCameraFacing: bw,
        reportCameraFault: ek.reportCameraFault,
        onEventOverflow: ek.onEventOverflow,
        screenBandY: Vk.h,
        replayEntities: ik.entityHooks,
        hasPackModel: ek.hasPackModel,
        connectionSuspended: ek.connectionSuspended,
        batchUpdates: kk => {
          (0, Xk.unstable_batchedUpdates)(kk)
        }
      });
      return uk.attach(kk), XQ.set(uk, ik), Gw(uk.items, ek.audio), ek.audio.preload(DS(Kw)),
        function(kk) {
          kk.setClientFreeCameraGrant("isDev", !1);
          const ek = ek => {
            kk.setClientFreeCameraGrant("hasDeveloperRank", ek.playerHasRank("developer"))
          };
          wQ.set(kk, (0, Gk.l)("userContextUpdated", ek))
        }(uk), CQ || (CQ = !0, (0, Gk.l)("appManagerUpdated|menuStack", (kk => {
          0 === kk.length && (0, dk.m)().includes(dk.c) && (0, dk.n)(dk.c)
        }))), uk
    }

    function TQ(kk) {
      try {
        kk.closeGame()
      } finally {
        var ek, Ck;
        null === (ek = XQ.get(kk)) || void 0 === ek || ek.stop(), XQ.delete(kk), null === (Ck = wQ.get(kk)) || void 0 === Ck || Ck(), wQ.delete(kk)
      }
    }
    const wQ = new WeakMap
  },
  40024: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      d: () => Yk,
      f: () => wk
    });
    var Xk = Ck(116),
      Sk = Ck(782),
      Tk = Ck(6649);

    function wk(kk, ek, Ck) {
      if ("webgpu" === kk) return Ck ? ((0, Xk.seedGpuVendor)(Ck), {
        vendor: Ck,
        renderer: ""
      }) : null;
      try {
        const Ck = dk(kk, ek);
        "webgl" === kk && Ck && (0, Sk.H)(Ck);
        const wk = null === Ck || void 0 === Ck ? void 0 : Ck.getExtension("WEBGL_debug_renderer_info");
        if (Ck && wk) {
          const kk = String(Ck.getParameter(wk.UNMASKED_VENDOR_WEBGL)),
            ek = String(Ck.getParameter(wk.UNMASKED_RENDERER_WEBGL));
          return (0, Xk.seedGpuVendor)(kk), (0, Sk.P)(kk, ek), (0, Tk.o)(ek), {
            vendor: kk,
            renderer: ek
          }
        }
        Ck && (0, Sk.P)(String(Ck.getParameter(Ck.VENDOR)), String(Ck.getParameter(Ck.RENDERER)))
      } catch {}
      return (0, Tk.w)(), null
    }
    const ik = !0;
    let Gk = !1;

    function Vk(kk) {
      const ek = [];
      try {
        const Ck = dk("webgl", kk);
        if (Ck) {
          const kk = Ck.getExtension("WEBGL_debug_renderer_info"),
            Xk = [Ck.VENDOR, Ck.RENDERER, ...kk ? [kk.UNMASKED_VENDOR_WEBGL, kk.UNMASKED_RENDERER_WEBGL] : []];
          ek.push(...Xk.map((kk => String(Ck.getParameter(kk)))))
        }
      } catch {}
      const Ck = ek.join(" ");
      Gk = ik && /PowerVR|Imagination/.test(Ck) && Ck.includes("ANGLE"), Gk && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Yk() {
      return Gk
    }

    function dk(kk, ek) {
      return "transferControlToOffscreen" in ek ? "webgl" === kk ? ek.getContext("webgl2") : ek.getContext("webgl") : ek.getContext("webgl2")
    }
  },
  54915: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      c: () => ik
    });
    var Xk = Ck(10582),
      Sk = Ck(10567),
      Tk = Ck(156),
      wk = Ck(6840);
    const ik = {
      "Maple Door": {
        positions: [{
          block: "Maple Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot1|open": {
        positions: [{
          block: "Maple Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|closed": {
        positions: [{
          block: "Maple Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|open": {
        positions: [{
          block: "Maple Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|closed": {
        positions: [{
          block: "Maple Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|open": {
        positions: [{
          block: "Maple Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|closed": {
        positions: [{
          block: "Maple Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|open": {
        positions: [{
          block: "Maple Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door": {
        positions: [{
          block: "Pine Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot1|open": {
        positions: [{
          block: "Pine Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|closed": {
        positions: [{
          block: "Pine Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|open": {
        positions: [{
          block: "Pine Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|closed": {
        positions: [{
          block: "Pine Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|open": {
        positions: [{
          block: "Pine Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|closed": {
        positions: [{
          block: "Pine Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|open": {
        positions: [{
          block: "Pine Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door": {
        positions: [{
          block: "Plum Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot1|open": {
        positions: [{
          block: "Plum Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|closed": {
        positions: [{
          block: "Plum Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|open": {
        positions: [{
          block: "Plum Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|closed": {
        positions: [{
          block: "Plum Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|open": {
        positions: [{
          block: "Plum Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|closed": {
        positions: [{
          block: "Plum Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|open": {
        positions: [{
          block: "Plum Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door": {
        positions: [{
          block: "Cedar Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot1|open": {
        positions: [{
          block: "Cedar Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|closed": {
        positions: [{
          block: "Cedar Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|open": {
        positions: [{
          block: "Cedar Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|closed": {
        positions: [{
          block: "Cedar Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|open": {
        positions: [{
          block: "Cedar Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|closed": {
        positions: [{
          block: "Cedar Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|open": {
        positions: [{
          block: "Cedar Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door": {
        positions: [{
          block: "Aspen Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot1|open": {
        positions: [{
          block: "Aspen Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|closed": {
        positions: [{
          block: "Aspen Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|open": {
        positions: [{
          block: "Aspen Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|closed": {
        positions: [{
          block: "Aspen Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|open": {
        positions: [{
          block: "Aspen Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|closed": {
        positions: [{
          block: "Aspen Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|open": {
        positions: [{
          block: "Aspen Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door": {
        positions: [{
          block: "Jungle Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot1|open": {
        positions: [{
          block: "Jungle Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|closed": {
        positions: [{
          block: "Jungle Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|open": {
        positions: [{
          block: "Jungle Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|closed": {
        positions: [{
          block: "Jungle Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|open": {
        positions: [{
          block: "Jungle Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|closed": {
        positions: [{
          block: "Jungle Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|open": {
        positions: [{
          block: "Jungle Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door": {
        positions: [{
          block: "Palm Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot1|open": {
        positions: [{
          block: "Palm Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|closed": {
        positions: [{
          block: "Palm Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|open": {
        positions: [{
          block: "Palm Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|closed": {
        positions: [{
          block: "Palm Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|open": {
        positions: [{
          block: "Palm Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|closed": {
        positions: [{
          block: "Palm Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|open": {
        positions: [{
          block: "Palm Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door": {
        positions: [{
          block: "Pear Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot1|open": {
        positions: [{
          block: "Pear Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|closed": {
        positions: [{
          block: "Pear Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|open": {
        positions: [{
          block: "Pear Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|closed": {
        positions: [{
          block: "Pear Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|open": {
        positions: [{
          block: "Pear Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|closed": {
        positions: [{
          block: "Pear Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|open": {
        positions: [{
          block: "Pear Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door": {
        positions: [{
          block: "Cherry Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot1|open": {
        positions: [{
          block: "Cherry Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|closed": {
        positions: [{
          block: "Cherry Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|open": {
        positions: [{
          block: "Cherry Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|closed": {
        positions: [{
          block: "Cherry Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|open": {
        positions: [{
          block: "Cherry Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|closed": {
        positions: [{
          block: "Cherry Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|open": {
        positions: [{
          block: "Cherry Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door": {
        positions: [{
          block: "Spectral Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot1|open": {
        positions: [{
          block: "Spectral Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|closed": {
        positions: [{
          block: "Spectral Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|open": {
        positions: [{
          block: "Spectral Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|closed": {
        positions: [{
          block: "Spectral Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|open": {
        positions: [{
          block: "Spectral Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|closed": {
        positions: [{
          block: "Spectral Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|open": {
        positions: [{
          block: "Spectral Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door": {
        positions: [{
          block: "Mango Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot1|open": {
        positions: [{
          block: "Mango Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|closed": {
        positions: [{
          block: "Mango Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|open": {
        positions: [{
          block: "Mango Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|closed": {
        positions: [{
          block: "Mango Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|open": {
        positions: [{
          block: "Mango Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|closed": {
        positions: [{
          block: "Mango Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|open": {
        positions: [{
          block: "Mango Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Bed": {
        positions: [{
          block: "White Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Bed|meta|rot2": {
        positions: [{
          block: "White Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Bed|meta|rot3": {
        positions: [{
          block: "White Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Bed|meta|rot4": {
        positions: [{
          block: "White Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed": {
        positions: [{
          block: "Orange Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Bed|meta|rot2": {
        positions: [{
          block: "Orange Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed|meta|rot3": {
        positions: [{
          block: "Orange Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Bed|meta|rot4": {
        positions: [{
          block: "Orange Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed": {
        positions: [{
          block: "Magenta Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Bed|meta|rot2": {
        positions: [{
          block: "Magenta Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed|meta|rot3": {
        positions: [{
          block: "Magenta Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Bed|meta|rot4": {
        positions: [{
          block: "Magenta Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed": {
        positions: [{
          block: "Light Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Bed|meta|rot2": {
        positions: [{
          block: "Light Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed|meta|rot3": {
        positions: [{
          block: "Light Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Bed|meta|rot4": {
        positions: [{
          block: "Light Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed": {
        positions: [{
          block: "Yellow Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Bed|meta|rot2": {
        positions: [{
          block: "Yellow Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed|meta|rot3": {
        positions: [{
          block: "Yellow Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Bed|meta|rot4": {
        positions: [{
          block: "Yellow Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed": {
        positions: [{
          block: "Lime Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Bed|meta|rot2": {
        positions: [{
          block: "Lime Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed|meta|rot3": {
        positions: [{
          block: "Lime Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Bed|meta|rot4": {
        positions: [{
          block: "Lime Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed": {
        positions: [{
          block: "Pink Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Bed|meta|rot2": {
        positions: [{
          block: "Pink Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed|meta|rot3": {
        positions: [{
          block: "Pink Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Bed|meta|rot4": {
        positions: [{
          block: "Pink Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed": {
        positions: [{
          block: "Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Bed|meta|rot2": {
        positions: [{
          block: "Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed|meta|rot3": {
        positions: [{
          block: "Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Bed|meta|rot4": {
        positions: [{
          block: "Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed": {
        positions: [{
          block: "Light Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Bed|meta|rot2": {
        positions: [{
          block: "Light Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed|meta|rot3": {
        positions: [{
          block: "Light Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Bed|meta|rot4": {
        positions: [{
          block: "Light Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed": {
        positions: [{
          block: "Cyan Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Bed|meta|rot2": {
        positions: [{
          block: "Cyan Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed|meta|rot3": {
        positions: [{
          block: "Cyan Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Bed|meta|rot4": {
        positions: [{
          block: "Cyan Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed": {
        positions: [{
          block: "Purple Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Bed|meta|rot2": {
        positions: [{
          block: "Purple Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed|meta|rot3": {
        positions: [{
          block: "Purple Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Bed|meta|rot4": {
        positions: [{
          block: "Purple Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed": {
        positions: [{
          block: "Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Bed|meta|rot2": {
        positions: [{
          block: "Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed|meta|rot3": {
        positions: [{
          block: "Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Bed|meta|rot4": {
        positions: [{
          block: "Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed": {
        positions: [{
          block: "Brown Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Bed|meta|rot2": {
        positions: [{
          block: "Brown Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed|meta|rot3": {
        positions: [{
          block: "Brown Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Bed|meta|rot4": {
        positions: [{
          block: "Brown Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed": {
        positions: [{
          block: "Green Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Bed|meta|rot2": {
        positions: [{
          block: "Green Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed|meta|rot3": {
        positions: [{
          block: "Green Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Bed|meta|rot4": {
        positions: [{
          block: "Green Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed": {
        positions: [{
          block: "Red Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Bed|meta|rot2": {
        positions: [{
          block: "Red Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed|meta|rot3": {
        positions: [{
          block: "Red Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Bed|meta|rot4": {
        positions: [{
          block: "Red Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed": {
        positions: [{
          block: "Black Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Bed|meta|rot2": {
        positions: [{
          block: "Black Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed|meta|rot3": {
        positions: [{
          block: "Black Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Bed|meta|rot4": {
        positions: [{
          block: "Black Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Tall Grass": {
        positions: [{
          block: "Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Tall Grass": {
        positions: [{
          block: "Jungle Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Jungle Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Strongbed": {
        positions: [{
          block: "White Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Strongbed|meta|rot2": {
        positions: [{
          block: "White Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Strongbed|meta|rot3": {
        positions: [{
          block: "White Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Strongbed|meta|rot4": {
        positions: [{
          block: "White Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed": {
        positions: [{
          block: "Orange Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Strongbed|meta|rot2": {
        positions: [{
          block: "Orange Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed|meta|rot3": {
        positions: [{
          block: "Orange Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Strongbed|meta|rot4": {
        positions: [{
          block: "Orange Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed": {
        positions: [{
          block: "Magenta Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Strongbed|meta|rot2": {
        positions: [{
          block: "Magenta Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed|meta|rot3": {
        positions: [{
          block: "Magenta Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Strongbed|meta|rot4": {
        positions: [{
          block: "Magenta Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed": {
        positions: [{
          block: "Light Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed": {
        positions: [{
          block: "Yellow Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Strongbed|meta|rot2": {
        positions: [{
          block: "Yellow Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed|meta|rot3": {
        positions: [{
          block: "Yellow Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Strongbed|meta|rot4": {
        positions: [{
          block: "Yellow Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed": {
        positions: [{
          block: "Lime Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Strongbed|meta|rot2": {
        positions: [{
          block: "Lime Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed|meta|rot3": {
        positions: [{
          block: "Lime Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Strongbed|meta|rot4": {
        positions: [{
          block: "Lime Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed": {
        positions: [{
          block: "Pink Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Strongbed|meta|rot2": {
        positions: [{
          block: "Pink Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed|meta|rot3": {
        positions: [{
          block: "Pink Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Strongbed|meta|rot4": {
        positions: [{
          block: "Pink Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed": {
        positions: [{
          block: "Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed": {
        positions: [{
          block: "Light Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed": {
        positions: [{
          block: "Cyan Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Strongbed|meta|rot2": {
        positions: [{
          block: "Cyan Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed|meta|rot3": {
        positions: [{
          block: "Cyan Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Strongbed|meta|rot4": {
        positions: [{
          block: "Cyan Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed": {
        positions: [{
          block: "Purple Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Strongbed|meta|rot2": {
        positions: [{
          block: "Purple Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed|meta|rot3": {
        positions: [{
          block: "Purple Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Strongbed|meta|rot4": {
        positions: [{
          block: "Purple Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed": {
        positions: [{
          block: "Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed": {
        positions: [{
          block: "Brown Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Strongbed|meta|rot2": {
        positions: [{
          block: "Brown Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed|meta|rot3": {
        positions: [{
          block: "Brown Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Strongbed|meta|rot4": {
        positions: [{
          block: "Brown Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed": {
        positions: [{
          block: "Green Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Strongbed|meta|rot2": {
        positions: [{
          block: "Green Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed|meta|rot3": {
        positions: [{
          block: "Green Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Strongbed|meta|rot4": {
        positions: [{
          block: "Green Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed": {
        positions: [{
          block: "Red Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Strongbed|meta|rot2": {
        positions: [{
          block: "Red Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed|meta|rot3": {
        positions: [{
          block: "Red Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Strongbed|meta|rot4": {
        positions: [{
          block: "Red Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed": {
        positions: [{
          block: "Black Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Strongbed|meta|rot2": {
        positions: [{
          block: "Black Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed|meta|rot3": {
        positions: [{
          block: "Black Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Strongbed|meta|rot4": {
        positions: [{
          block: "Black Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed": {
        positions: [{
          block: "Leaf Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Leaf Bed|meta|rot2": {
        positions: [{
          block: "Leaf Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed|meta|rot3": {
        positions: [{
          block: "Leaf Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Leaf Bed|meta|rot4": {
        positions: [{
          block: "Leaf Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Vending Machine": {
        positions: [{
          block: "Vending Machine",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot2": {
        positions: [{
          block: "Vending Machine|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot3": {
        positions: [{
          block: "Vending Machine|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot4": {
        positions: [{
          block: "Vending Machine|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      ...Gk("White"),
      ...Gk("Orange"),
      ...Gk("Magenta"),
      ...Gk("Light Blue"),
      ...Gk("Yellow"),
      ...Gk("Lime"),
      ...Gk("Pink"),
      ...Gk("Gray"),
      ...Gk("Light Gray"),
      ...Gk("Cyan"),
      ...Gk("Purple"),
      ...Gk("Blue"),
      ...Gk("Brown"),
      ...Gk("Green"),
      ...Gk("Red"),
      ...Gk("Black"),
      ...Gk("Draugr"),
      ...Gk("Skull"),
      ...Gk("Rainbow"),
      ...Vk("Sheep"),
      ...Vk("Cow"),
      ...Vk("Pig"),
      ...Vk("Horse"),
      ...Vk("Camel"),
      ...Vk("Wolf"),
      ...Vk("Deer"),
      ...Vk("Wildcat"),
      ...Yk("Radar"),
      ...Yk("Inactive Radar"),
      ...Yk("Active Radar"),
      ...dk("Magenta"),
      ...dk("Light Gray"),
      ...dk("Red"),
      ...dk("White"),
      ...dk("Orange"),
      ...dk("Light Blue"),
      ...dk("Yellow"),
      ...dk("Lime"),
      ...dk("Pink"),
      ...dk("Gray"),
      ...dk("Cyan"),
      ...dk("Purple"),
      ...dk("Blue"),
      ...dk("Brown"),
      ...dk("Green"),
      ...dk("Black"),
      "Auto Miner": {
        positions: [{
          block: "Auto Miner",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body",
          x: 0,
          y: 1,
          z: -1
        }, {
          block: "_Auto Miner Drill Front",
          x: 0,
          y: 1,
          z: -2
        }, {
          block: "_Auto Miner Drill Back",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front",
          x: 0,
          y: 0,
          z: -2
        }]
      },
      "Auto Miner|meta|rot2": {
        positions: [{
          block: "Auto Miner|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot2",
          x: -1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot2",
          x: -2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot2",
          x: -2,
          y: 0,
          z: 0
        }]
      },
      "Auto Miner|meta|rot3": {
        positions: [{
          block: "Auto Miner|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot3",
          x: 0,
          y: 1,
          z: 1
        }, {
          block: "_Auto Miner Drill Front|meta|rot3",
          x: 0,
          y: 1,
          z: 2
        }, {
          block: "_Auto Miner Drill Back|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot3",
          x: 0,
          y: 0,
          z: 2
        }]
      },
      "Auto Miner|meta|rot4": {
        positions: [{
          block: "Auto Miner|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot4",
          x: 1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot4",
          x: 2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot4",
          x: 2,
          y: 0,
          z: 0
        }]
      },
      ... function() {
        const kk = "Lunite Auto Miner";
        return {
          [kk]: {
            positions: [{
              block: kk,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body",
              x: 0,
              y: 1,
              z: -1
            }, {
              block: "_Lunite Auto Miner Drill Front",
              x: 0,
              y: 1,
              z: -2
            }, {
              block: "_Lunite Auto Miner Drill Back",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front",
              x: 0,
              y: 0,
              z: -2
            }]
          },
          [`${kk}|meta|rot2`]: {
            positions: [{
              block: `${kk}|meta|rot2`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot2",
              x: -1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot2",
              x: -2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot2",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot2",
              x: -2,
              y: 0,
              z: 0
            }]
          },
          [`${kk}|meta|rot3`]: {
            positions: [{
              block: `${kk}|meta|rot3`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot3",
              x: 0,
              y: 1,
              z: 1
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot3",
              x: 0,
              y: 1,
              z: 2
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot3",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot3",
              x: 0,
              y: 0,
              z: 2
            }]
          },
          [`${kk}|meta|rot4`]: {
            positions: [{
              block: `${kk}|meta|rot4`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot4",
              x: 1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot4",
              x: 2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot4",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot4",
              x: 2,
              y: 0,
              z: 0
            }]
          }
        }
      }(),
      ... function() {
        const kk = {
            1: kk => ({
              x: 0,
              z: kk
            }),
            2: kk => ({
              x: kk,
              z: 0
            }),
            3: kk => ({
              x: 0,
              z: -kk
            }),
            4: kk => ({
              x: -kk,
              z: 0
            })
          },
          ek = {};
        for (let Ck = 1; Ck <= 4; Ck++) {
          const Sk = 1 === Ck ? "" : `|meta|rot${Ck}`;
          ek[`${Xk.b[0].block}${Sk}`] = {
            positions: Xk.b.map((ek => {
              let {
                block: Xk,
                y: Tk,
                z: wk
              } = ek;
              return {
                block: `${Xk}${Sk}`,
                y: Tk,
                ...kk[Ck](wk)
              }
            }))
          }
        }
        return ek
      }(),
      ... function() {
        const kk = {};
        for (let ek = 1; ek <= Xk.k; ek++) {
          const Ck = (0, Xk.dc)(ek),
            Sk = Xk.o[ek - 1],
            Tk = [{
              block: Ck,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const kk of Xk.e)
            for (let ek = 1; ek <= Sk; ek++) {
              if ("southwest" === kk && 1 === ek) continue;
              const {
                x: Ck,
                z: Sk
              } = Xk.h[kk];
              Tk.push({
                block: (0, Xk.bc)(kk, ek),
                x: Ck,
                y: ek - 1,
                z: Sk
              })
            }
          kk[Ck] = {
            positions: Tk
          }
        }
        return kk
      }(),
      "Solar Panel": {
        positions: [{
          block: "Solar Panel",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NE",
          x: 1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot2": {
        positions: [{
          block: "Solar Panel|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot2",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NW|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot2",
          x: -1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot3": {
        positions: [{
          block: "Solar Panel|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot3",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NE|meta|rot3",
          x: -1,
          y: 0,
          z: 1
        }]
      },
      "Solar Panel|meta|rot4": {
        positions: [{
          block: "Solar Panel|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot4",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NW|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot4",
          x: 1,
          y: 0,
          z: 1
        }]
      },
      ... function() {
        const kk = {};
        for (const ek in Sk.h) {
          const {
            model: Ck,
            meta: Xk
          } = Sk.h[ek];
          if ("door" === Ck && !ek.includes("|") && !ek.startsWith("_") && ek === Xk.rootName)
            for (let Sk = 1; Sk <= 4; Sk++)
              for (const Ck of [!1, !0]) {
                const Xk = (0, wk.l)(ek, Sk, Ck);
                kk[Xk] = {
                  positions: [{
                    block: Xk,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, wk.l)(`_${ek} Top`, Sk, Ck),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return kk
      }(),
      "Homestead Core": {
        positions: [{
          block: "Homestead Core",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Homestead Core Mid",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Homestead Core Top",
          x: 0,
          y: 2,
          z: 0
        }]
      }
    };

    function Gk(kk) {
      return {
        [`${kk} Banner`]: {
          positions: [{
            block: `${kk} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Vk(kk) {
      const ek = (0, Tk.Ob)(kk);
      return {
        [ek]: {
          positions: [{
            block: ek,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ek} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${ek}|meta|rot2`]: {
          positions: [{
            block: `${ek}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ek} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${ek} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${ek}|meta|rot3`]: {
          positions: [{
            block: `${ek}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ek} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${ek}|meta|rot4`]: {
          positions: [{
            block: `${ek}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ek} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ek} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${ek} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Yk(kk) {
      const ek = `_${kk} Back`,
        Ck = `_${kk} Dish`;
      return {
        [kk]: {
          positions: [{
            block: kk,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: ek,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Ck,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${kk}|meta|rot2`]: {
          positions: [{
            block: `${kk}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ek}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Ck}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${kk}|meta|rot3`]: {
          positions: [{
            block: `${kk}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ek}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Ck}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${kk}|meta|rot4`]: {
          positions: [{
            block: `${kk}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ek}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Ck}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function dk(kk) {
      const ek = `Small ${kk} Pod`;
      return {
        [ek]: {
          positions: [{
            block: ek,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${kk} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${kk} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Kk in ik) {
      for (const kk of ik[Kk].positions)
        if (kk.id = Sk.h[kk.block].id, Kk === kk.block && (0 !== kk.x || 0 !== kk.y || 0 !== kk.z)) throw new Error(`Multiblock "${Kk}" has main block "${kk.block}" at non-origin position (${kk.x}, ${kk.y}, ${kk.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      ik[Sk.h[Kk].id] = ik[Kk]
    }
    const uk = {};
    for (const Kk in ik)
      for (const {
          block: kk,
          x: ek,
          y: Ck,
          z: Xk
        }
        of ik[Kk].positions) {
        const Tk = {
          mainMultiblock: Kk,
          compX: ek,
          compY: Ck,
          compZ: Xk
        };
        uk[kk] = Tk, uk[Sk.h[kk].id] = Tk
      }
  },
  44726: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk
    });
    const Xk = ["creative", "useCreativeInventory"];

    function Sk(kk) {
      return Boolean(kk("creative")) || Boolean(kk("useCreativeInventory"))
    }
  },
  39717: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      h: () => ik,
      i: () => wk,
      m: () => Sk,
      o: () => Xk
    });
    const Xk = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      Sk = "/textures/dayNight/sun.png",
      Tk = "/textures/dayNight/moon.png",
      wk = "/textures/dayNight/stars",
      ik = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  46041: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => Tk,
      i: () => ik,
      l: () => wk,
      o: () => Vk
    });
    const Xk = 64,
      Sk = 8e3,
      Tk = 20,
      wk = 10,
      ik = 5e3,
      Gk = ik + 3e3;

    function Vk(kk, ek) {
      const Ck = JSON.stringify(ek);
      return 0 === kk.length || kk.length > Xk || Ck.length > Sk ? (console.error(`Not sending game message ${JSON.stringify(kk.slice(0,Xk))}: its type must be 1-${Xk} characters and its data's JSON at most ${Sk} (${Ck.length})`), null) : {
        Uw: kk,
        Rw: Ck
      }
    }
  },
  44714: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => ik
    });
    var Xk = Ck(156),
      Sk = Ck(10643);
    const Tk = new Set(Sk.i),
      wk = new Map;

    function ik(kk, ek) {
      let Ck = wk.get(ek);
      void 0 === Ck && (Ck = new Map, wk.set(ek, Ck));
      let Sk = Ck.get(kk);
      return void 0 === Sk && (Sk = `${kk}${(0,Xk.q)(ek)}`, Ck.set(kk, Sk)), Sk
    }
  },
  54924: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      DG: 1,
      fluidDrag: -1,
      fluidDragHorizontal: -1,
      fluidDragVertical: -1,
      gravityMultiplier: 2,
      width: .5,
      height: 1.8,
      canRun: !0,
      jumpMultiplier: 1,
      upwardImpulseOnUse: 0,
      canAutoStep: !0,
      canAutoStepByBlock: {},
      riderOffset: [0, 0, 0],
      pose: "standing",
      effect: null,
      standingFriction: 5,
      maxPushDistance: 0,
      movementForceMultiplier: 1,
      disableBaseMovement: !1,
      speedMultiplier: 1,
      landSpeedMultiplier: 1,
      fluidSpeedMultiplier: 1,
      airSpeedMultiplier: 1,
      speedMultiplierByBlock: {},
      disableFootstepSounds: !1,
      horizontalBounciness: 0,
      verticalBounciness: 0,
      minHorizontalSpeedToBounce: 0,
      minVerticalSpeedToBounce: 0,
      horizontalImpactCameraShake: null,
      verticalImpactCameraShake: null,
      steering: null,
      fixedHeading: null,
      fluidSkip: null,
      airborneMode: null,
      airborneMovement: null,
      airborneFallSpeedLimit: null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);