export const id = 84;
export const ids = [84];
export const modules = {
  55417: (OO, DO, MO) => {
    var TO = {
      "./bedwars/bedwarsClient": [66473, 152, 224, 154, 297, 11],
      "./bridgeBattle/bridgeBattleClient": [66589, 12],
      "./buildAFactory2/buildAFactory2Client": [66596, 105, 107, 106, 108, 103, 222, 13],
      "./carDash/carDashClient": [66636, 108, 14],
      "./classic/classicClient": [66642, 15],
      "./classic/smp2/smp2Client": [66647, 16],
      "./clutch/clutchClient": [66663, 17],
      "./containmentBreach/containmentBreachClient": [66670, 18],
      "./cooking/cookingClient": [66801, 19],
      "./defusal/defusalClient": [66810, 20],
      "./frontline/frontlineClient": [66812, 105, 107, 106, 108, 103, 21],
      "./goalRush/goalRushClient": [66833, 22],
      "./greenville/greenvilleClient": [66835, 221, 23],
      "./hideseek/hideseekClient": [66939, 24],
      "./luckyBedwars/luckyBedwarsClient": [66941, 152, 224, 154, 297, 25],
      "./murderMystery/murderMysteryClient": [66950, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66952, 27],
      "./oneBlock/oneBlockClient": [66956, 28],
      "./plots/plotsClient": [66979, 362, 222, 29],
      "./pvpCiv/pvpCivClient": [67049, 30],
      "./secretSanta/secretSantaClient": [67054, 332, 31],
      "./shooting/shootingClient": [67075, 224, 154, 32],
      "./skyIslands/skyIslandsClient": [67080, 33],
      "./skyblock/skyblockClient": [67083, 107, 328, 363, 133, 221, 34],
      "./snowballForts/snowballFortsClient": [67172, 224, 35],
      "./tsunami/tsunamiClient": [67180, 36]
    };

    function SO(OO) {
      if (!MO.o(TO, OO)) return Promise.resolve().then((() => {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }));
      var DO = TO[OO],
        SO = DO[0];
      return Promise.all(DO.slice(1).map(MO.e)).then((() => MO(SO)))
    }
    SO.keys = () => Object.keys(TO), SO.id = 55417, OO.exports = SO
  },
  46437: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      h: () => IO
    });
    var TO = MO(115),
      SO = MO(44901);

    function HO(OO, DO) {
      return "pet" === OO || "aura" === OO ? (0, SO.b)(DO, OO) : null
    }

    function IO(OO, DO) {
      var MO, HO, IO;
      return null !== (MO = null !== (HO = (0, TO.e)(OO, DO)) && void 0 !== HO ? HO : null === (IO = (0, SO.d)(DO)) || void 0 === IO ? void 0 : IO.ownInFirstPerson) && void 0 !== MO && MO
    }
  },
  42088: (OO, DO, MO) => {
    function TO(OO, DO, MO, TO) {
      return !(MO && !OO.aimable) && (!DO || OO.gun && "head" !== TO)
    }

    function SO(OO) {
      return Math.max(.1 * OO, 1)
    }

    function HO(OO, DO) {
      return !OO && DO
    }
    MO.d(DO, {
      b: () => HO,
      f: () => SO,
      g: () => TO
    })
  },
  42095: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => IO
    });
    let TO = null;
    const SO = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      HO = {
        crosshairAccuracy: OO => {
          const DO = SO.crosshairAccuracy.at(-1);
          DO ? DO.hook(OO) : TO = OO
        },
        turnDamageIndicators: OO => {
          var DO;
          null === (DO = SO.turnDamageIndicators.at(-1)) || void 0 === DO || DO.hook(OO)
        },
        turnSoundCues: OO => {
          var DO;
          null === (DO = SO.turnSoundCues.at(-1)) || void 0 === DO || DO.hook(OO)
        }
      };

    function IO(OO, DO) {
      const MO = {
          hook: DO
        },
        IO = SO[OO];
      if (IO.push(MO), "crosshairAccuracy" === OO && null !== TO) {
        const OO = TO;
        TO = null, HO.crosshairAccuracy(OO)
      }
      return () => {
        const OO = IO.indexOf(MO); - 1 !== OO && IO.splice(OO, 1)
      }
    }

    function uO() {
      return HO
    }
  },
  38938: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => IO,
      h: () => kO,
      k: () => aO,
      m: () => uO
    });
    var TO = MO(96),
      SO = MO(2349);
    const HO = ".bloxdreplay",
      IO = "application/octet-stream";

    function uO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${HO}`
    }

    function kO() {
      return !(0, TO.isMobileApp)()
    }

    function aO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO();
      return (0, SO.d)(new Blob([OO], {
        type: IO
      }), DO), DO
    }
  },
  39177: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => HO
    });
    var TO = MO(12899);
    let SO = {
      open: async () => {
        throw new Error(TO.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function HO(OO) {
      SO = OO
    }

    function IO() {
      return SO
    }
  },
  55414: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      e: () => SO
    });
    const TO = new Map;

    function SO(OO, DO) {
      TO.set(OO, DO)
    }

    function HO(OO) {
      return OO ? TO.get(OO) : void 0
    }
  },
  12899: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => aO,
      l: () => QO,
      p: () => kO
    });
    var TO = MO(18);
    const SO = 1500,
      HO = 1e3,
      IO = {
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
      uO = new Set(Object.values(IO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function kO(OO) {
      return OO instanceof Error && uO.has(OO.message) ? OO.message : void 0
    }

    function aO(OO) {
      TO.k.kL("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
      TO.k.kL("showBottomMessage", {
        message: OO.text,
        timeoutLength: MO,
        type: OO.type
      })
    }
  },
  38897: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => SO
    });
    var TO = MO(13);

    function SO(OO, DO) {
      return OO && !DO
    }

    function HO() {
      return SO(TO.e.get("isTouchScreen"), TO.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41688: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      e: () => uO,
      f: () => aO,
      g: () => kO,
      i: () => wO
    });
    var TO = MO(679),
      SO = MO(2349),
      HO = MO(7740);
    class IO {
      constructor(OO, DO) {
        this.width = OO, this.capacity = DO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * DO)
      }
      push(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = this.data,
          TO = this.next * this.width;
        for (let SO = 0; SO < this.width; SO++) MO[TO + SO] = OO[DO + SO];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const MO = [],
          TO = (this.next - this.size + this.capacity) % this.capacity;
        for (let SO = 0; SO < this.size; SO++) {
          const HO = (TO + SO) % this.capacity * this.width;
          this.data[HO + OO] >= DO && MO.push(Array.from(this.data.subarray(HO, HO + this.width)))
        }
        return MO
      }
      lines() {
        return this.rows().map((OO => OO.join(",")))
      }
    }
    const uO = 16,
      kO = {
        idle: 0,
        LL: 1,
        KDO: 2,
        UDO: 3,
        Jg: 4
      },
      aO = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      QO = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      LO = 12e3,
      gO = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      zO = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      EO = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      PO = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      xO = ["nowMs", "change", "count"];

    function XO(OO) {
      return "js" === OO ? QO.jsClient : QO.wasmClient
    }
    class pO {
      constructor() {
        this.steps = new IO(uO, LO), this.events = new IO(zO.length, LO), this.frames = new IO(EO.length, LO), this.cameraSets = new IO(HO.f, 256), this.changes = new IO(xO.length, 256)
      }
    }
    const wO = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(zO.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(OO, DO) {
        this.startedClient = OO, this.startedAtMs = performance.now(), null !== this.rings ? this.change(XO(OO)) : DO && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(QO.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new pO, null !== this.startedClient && this.changeAt(this.startedAtMs, XO(this.startedClient), 1))
      }
      step(OO, DO) {
        var MO;
        OO[DO + 6] !== kO.Jg && (null === (MO = this.rings) || void 0 === MO || MO.steps.push(OO, DO))
      }
      cameraSet(OO, DO) {
        var MO;
        null === (MO = this.rings) || void 0 === MO || MO.cameraSets.push(OO, DO)
      }
      mouseMove(OO, DO) {
        const MO = this.rings;
        if (null === MO) return;
        const TO = this.sample;
        TO[0] = OO.timeStamp, TO[1] = performance.now(), TO[2] = OO.movementX, TO[3] = OO.movementY, TO[4] = DO ? 1 : 0, MO.events.push(TO)
      }
      frame(OO, DO, MO, TO) {
        const SO = this.rings;
        if (null === SO || TO === aO.none) return;
        const HO = this.sample;
        HO[0] = performance.now(), HO[1] = OO, HO[2] = DO, HO[3] = MO, HO[4] = TO, SO.frames.push(HO)
      }
      change(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), OO, DO)
      }
      changeAt(OO, DO, MO) {
        const TO = this.rings;
        if (null === TO) return;
        const SO = this.sample;
        SO[0] = OO, SO[1] = DO, SO[2] = MO, TO.changes.push(SO)
      }
      dumpText() {
        var OO, DO;
        const MO = this.rings;
        return [`look records (${this.startedClient}): ${gO.join(",")}`, ...null !== (OO = null === MO || void 0 === MO ? void 0 : MO.steps.lines()) && void 0 !== OO ? OO : [], `mousemove events: ${zO.join(",")}`, ...null !== (DO = null === MO || void 0 === MO ? void 0 : MO.events.lines()) && void 0 !== DO ? DO : []].join("\n")
      }
      toJson(OO, DO) {
        var MO;
        const SO = OO - 6e4,
          HO = this.rings,
          IO = function(OO, DO) {
            var MO;
            let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const HO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.rows(TO, SO)) && void 0 !== MO ? MO : [];
            return {
              columns: DO,
              fromMs: 0 === HO.length ? null : HO[0][TO],
              rows: HO
            }
          };
        return {
          version: TO.b,
          client: null !== (MO = this.startedClient) && void 0 !== MO ? MO : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: OO,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          qg: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...DO,
          outcomes: kO,
          frameKinds: aO,
          changes: QO,
          lookSteps: IO(null === HO || void 0 === HO ? void 0 : HO.steps, gO),
          mouseMoves: IO(null === HO || void 0 === HO ? void 0 : HO.events, zO, 1),
          frames: IO(null === HO || void 0 === HO ? void 0 : HO.frames, EO),
          cameraSets: IO(null === HO || void 0 === HO ? void 0 : HO.cameraSets, PO),
          pageChanges: IO(null === HO || void 0 === HO ? void 0 : HO.changes, xO)
        }
      }
      save(OO) {
        const DO = JSON.stringify(this.toJson(performance.now(), OO));
        (0, SO.d)(new Blob([DO], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46434: (OO, DO, MO) => {
    function TO(OO) {
      switch (OO.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    MO.d(DO, {
      e: () => HO,
      f: () => IO,
      j: () => SO,
      l: () => TO
    });
    const SO = 8,
      HO = 4,
      IO = 3
  },
  12941: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(13),
      SO = MO(1105),
      HO = MO(96);

    function IO() {
      const OO = TO.e.get("clientEscMenuOptions");
      return TO.e.get("isTouchScreen") || (0, HO.isMobile)() ? (0, SO.l)(OO) : OO.mouseSensitivity
    }
  },
  12768: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      d: () => IO,
      e: () => uO,
      g: () => kO
    });
    var TO = MO(18);
    const SO = "touchSprintChanged";
    let HO = !0;

    function IO() {
      return HO
    }

    function uO(OO) {
      OO !== HO && (HO = OO, TO.k.kL(SO, OO))
    }

    function kO(OO, DO) {
      return null !== OO && null !== DO && OO > DO
    }
  },
  55411: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      e: () => SO
    });
    const TO = ["recording", "freecam", "keyframe"];

    function SO() {
      const OO = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(OO[1]) << 32n | BigInt(OO[0])
    }
  },
  43800: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      e: () => kO,
      i: () => uO
    });
    var TO = MO(1552),
      SO = MO(43782);
    const HO = new TextDecoder,
      IO = new TextEncoder;

    function uO(OO, DO) {
      const MO = OO.queries.entityName(DO);
      if (MO === SO.Cc) return;
      const IO = OO.memoryData(OO.scratch(), 4 + MO, 4, "entity_name's answer");
      if (!IO) return;
      const uO = IO.getUint32(0, !0),
        kO = HO.decode(new Uint8Array(IO.buffer, IO.byteOffset + 4, MO));
      return (0, TO.c)(kO, !1, uO === SO.Ud ? null : uO)
    }

    function kO(OO, DO, MO) {
      const TO = IO.encode(MO);
      if (TO.length > SO.zb) return !1;
      const HO = OO.memoryView(Uint8Array, OO.scratch(), TO.length, "has_effect's name");
      return !!HO && (HO.set(TO), 1 === OO.queries.hasEffect(DO, TO.length))
    }

    function aO(OO, DO, MO, TO) {
      const IO = OO.queries.blockData(DO, MO, TO);
      if (IO === SO.Cc) return;
      const uO = OO.memoryView(Uint8Array, OO.scratch(), IO, "block_data's answer");
      return uO ? JSON.parse(HO.decode(uO)) : void 0
    }
  },
  38877: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      c: () => kO
    });
    var TO = MO(13);
    const SO = 24,
      HO = "farNametags",
      IO = 1e5;

    function uO() {
      var OO;
      return null === (OO = TO.e.get("showDistantNametags")) || void 0 === OO || OO
    }

    function kO() {
      var OO;
      return null !== (OO = function() {
        const OO = new URLSearchParams(window.location.search).get(HO),
          DO = null === OO || "" === OO ? NaN : Number(OO);
        return Number.isFinite(DO) && DO >= 0 ? Math.min(DO, IO) : null
      }()) && void 0 !== OO ? OO : uO() ? 0 : SO
    }
  },
  46429: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      blockIdOf: () => bL,
      clearWasmCameraScreen: () => UI,
      creativeItemIds: () => xH.creativeItemIds,
      decodeMapSettings: () => Og,
      drainTextRerasters: () => uQ.d,
      enchantmentPerksOf: () => xH.enchantmentPerksOf,
      endGameHost: () => Lg,
      followCursorAim: () => nL,
      followMenuPrefs: () => Uu,
      loadAudio: () => Ig,
      loadClientGame: () => Hg,
      loadTextIcons: () => uQ.g,
      rasterText: () => IQ.c,
      readBoardToEdit: () => VL,
      readDrawCensus: () => Dg.i,
      setTextHost: () => uQ.n,
      setTextLocalPlayer: () => uQ.o,
      showInCreativeInvenOf: () => xH.showInCreativeInvenOf,
      startGameHost: () => Qg,
      startShellAnalytics: () => YL,
      startSkyFeed: () => qQ,
      textChanged: () => uQ.t,
      warmText: () => IQ.h,
      wasmCameraScreen: () => KI,
      watchTouchWalkKeys: () => oL
    });
    MO(41836);
    var TO = MO(1357),
      SO = MO(42199),
      HO = MO(390);
    const IO = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var uO = MO(18),
      kO = MO(6326),
      aO = MO(42190),
      QO = MO(1609),
      LO = MO(664),
      gO = MO(45441),
      zO = MO(7734),
      EO = MO(41494),
      PO = MO(43782);
    const xO = PO.Db / 4,
      XO = PO.m.PlaySound,
      pO = PO.m.SoundReset,
      wO = zO.Y.ReplayFailed,
      CO = zO.Y.RecorderEvent;
    class ZO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = OO, this.memory = DO, this.audio = MO, this.serverIds = new Int32Array(256).fill(PO.Tc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(PO.q.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new PO.T(OO, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.UOO(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(OO, DO) {
        const MO = this.eventView();
        return new Uint8Array(MO.buffer, MO.byteOffset + OO, DO)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return PO.q.localId(this.apiView, 0)
      }
      localDeaths() {
        return PO.q.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const OO = this.apiView,
          DO = PO.q.entRenderPtr(OO, 0),
          MO = PO.q.entVisPtr(OO, 0),
          TO = PO.q.entCapacity(OO, 0);
        if (DO !== this.renderPtr || MO !== this.visPtr || TO !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = DO, this.visPtr = MO, this.capacity = TO, this.renderBuffer = this.buffer;
          const OO = this.memoryView(Float32Array, DO, TO * xO, "the render array"),
            SO = this.memoryView(Uint8Array, MO, TO, "the visibility array");
          this.renderCapacity = OO && SO ? TO : 0, this.render = OO && SO ? OO : new Float32Array(0), this.vis = OO && SO ? SO : new Uint8Array(0)
        }
      }
      memoryView(OO, DO, MO, TO) {
        try {
          return (0, EO.r)(OO, this.memory().buffer, DO, MO, TO)
        } catch (SO) {
          return this.keepCorruption(SO), null
        }
      }
      memoryData(OO, DO, MO, TO) {
        try {
          return (0, EO.h)(this.memory().buffer, OO, DO, MO, TO)
        } catch (SO) {
          return this.keepCorruption(SO), null
        }
      }
      scratchData(OO, DO) {
        const MO = this.scratch(),
          TO = this.scratchView;
        return (null === TO || void 0 === TO ? void 0 : TO.buffer) === this.memory().buffer && TO.byteOffset === MO && TO.byteLength >= OO ? TO : (this.scratchView = this.memoryData(MO, OO, 8, DO), this.scratchView)
      }
      reportCorruption(OO) {
        this.keepCorruption(new EO.d(OO))
      }
      keepCorruption(OO) {
        if (!(OO instanceof EO.d)) throw OO;
        this.corruption ??= OO
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(OO, DO, MO) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: TO,
          len: SO
        } = OO;
        this.eventsPtr = TO, this.eventsLen = SO, this.eventsBuffer = null;
        const HO = this.eventView();
        for (let aO = 0; aO < SO;) {
          const OO = HO.getUint32(aO, !0),
            MO = 65535 & OO,
            TO = OO >>> 16,
            SO = aO + zO.W;
          if (MO === PO.m.EntitySpawned) {
            var IO;
            if (TO !== PO.Hb.BYTES) throw RO(MO, aO, TO);
            const OO = PO.Hb.serverId(HO, SO);
            this.spawned(OO, PO.Hb.index(HO, SO), PO.Hb.kind(HO, SO)), null === (IO = DO.entityAdded) || void 0 === IO || IO.call(DO, OO)
          } else if ((MO === PO.m.ChunkSlot || MO === PO.m.EntityInfoChanged) && !(0, PO.pe)(MO, HO, SO, TO, DO)) throw RO(MO, aO, TO);
          aO = SO + (0, zO.re)(TO)
        }
        try {
          var uO;
          null === (uO = DO.afterPrescan) || void 0 === uO || uO.call(DO), this.throwCorruption(), !MO() && this.dispatch(OO, DO, MO) && (this.throwCorruption(), this.applyListener(), DO.afterWalk(OO.kind)), this.throwCorruption()
        } catch (kO) {
          throw kO instanceof EO.d && (this.corruption ??= kO), kO
        } finally {
          MO() || null !== this.corruption || this.applyDespawns(SO, DO)
        }
      }
      applyDespawns(OO, DO) {
        const MO = this.eventView();
        for (let SO = 0; SO < OO;) {
          const OO = MO.getUint32(SO, !0),
            HO = SO + zO.W;
          if ((65535 & OO) === PO.m.EntityDespawned && OO >>> 16 === PO.Hb.BYTES) {
            const OO = PO.Hb.serverId(MO, HO);
            var TO;
            if (this.despawned(OO, PO.Hb.index(MO, HO))) null === (TO = DO.entityRemoved) || void 0 === TO || TO.call(DO, OO)
          }
          SO = HO + (0, zO.re)(OO >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(OO, DO, MO) {
        const {
          len: TO,
          net: SO,
          netOffsets: HO
        } = OO;
        let IO = this.eventView(),
          uO = 0;
        for (let UO = 0; UO < TO;) {
          const OO = IO.getUint32(UO, !0),
            TO = 65535 & OO,
            sO = OO >>> 16,
            jO = UO + zO.W;
          let eO = !1;
          if (uO < SO.length && HO[uO] === UO) DO.netEvent(SO[uO]), uO++, eO = !0;
          else if (TO === zO.Y.LocalPlayerBound) {
            var kO;
            if (sO !== zO.Gb) throw RO(TO, UO, sO);
            null === (kO = DO.localPlayerBound) || void 0 === kO || kO.call(DO, IO.getInt32(jO, !0)), eO = !0
          } else if (TO === zO.Y.LocalHurt) {
            var aO;
            if (sO !== zO.Eb) throw RO(TO, UO, sO);
            null === (aO = DO.localHurt) || void 0 === aO || aO.call(DO, IO.getInt32(jO, !0), IO.getFloat32(jO + 4, !0), IO.getUint32(jO + 8, !0)), eO = !0
          } else if (TO === zO.Y.AttackHit) {
            var QO;
            if (sO !== zO.d) throw RO(TO, UO, sO);
            const OO = IO.getFloat32(jO, !0),
              MO = IO.getFloat32(jO + 4, !0),
              SO = IO.getFloat32(jO + 8, !0),
              HO = IO.getUint32(jO + 12, !0);
            null === (QO = DO.attackHit) || void 0 === QO || QO.call(DO, OO, MO, SO, 0 !== (HO & zO.l.Crit), 0 !== (HO & zO.l.HitSelf))
          } else if (TO === zO.Y.PhysicsType) {
            var LO;
            if (sO !== zO.ec) throw RO(TO, UO, sO);
            null === (LO = DO.physicsType) || void 0 === LO || LO.call(DO, IO.getUint32(jO, !0), IO.getInt32(jO + 4, !0)), eO = !0
          } else if (TO === zO.Y.VehicleEffect) {
            var gO;
            const OO = AO(IO, jO, sO);
            if (null === OO) throw RO(TO, UO, sO);
            null === (gO = DO.vehicleEffect) || void 0 === gO || gO.call(DO, OO.op, OO.name, OO.icon, OO.level, OO.durationMs), eO = !0
          } else if (TO === zO.Y.ZoomChanged) {
            var EO;
            if (sO !== zO.ae) throw RO(TO, UO, sO);
            null === (EO = DO.zoomChanged) || void 0 === EO || EO.call(DO, IO.getFloat32(jO, !0), IO.getUint8(jO + 4)), eO = !0
          } else if (TO === zO.Y.ZoomDisabled) {
            var xO;
            if (0 !== sO) throw RO(TO, UO, sO);
            null === (xO = DO.zoomDisabled) || void 0 === xO || xO.call(DO), eO = !0
          } else if (TO === zO.Y.BhopDisabled) {
            var ZO;
            if (0 !== sO) throw RO(TO, UO, sO);
            null === (ZO = DO.bhopDisabled) || void 0 === ZO || ZO.call(DO), eO = !0
          } else if (TO === zO.Y.GameCamera) {
            var KO;
            null === (KO = DO.gameCamera) || void 0 === KO || KO.call(DO, new Uint8Array(IO.buffer, IO.byteOffset + jO, sO).slice()), eO = !0
          } else if (TO === PO.m.ChunkSlot || TO === PO.m.EntityInfoChanged);
          else if (TO >= XO && TO <= pO) {
            if (this.audio && !this.audio.onAudioEvent(TO, IO, jO, sO)) throw RO(TO, UO, sO)
          } else if (TO >= wO && TO <= CO) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(TO, IO, jO, sO)) throw RO(TO, UO, sO);
              eO = !0
            }
          } else if (TO >= PO.id && TO <= PO.md && TO !== zO.Y.EnvLighting) {
            if (!(0, PO.pe)(TO, IO, jO, sO, DO)) throw RO(TO, UO, sO);
            eO = !0
          }
          if (eO) {
            if (MO()) return !1;
            IO = this.eventView()
          }
          UO = jO + (0, zO.re)(sO)
        }
        return !MO()
      }
      applyListener() {
        var OO;
        if (!this.audio) return;
        const DO = PO.q.audioViewPtr(this.apiView, 0),
          MO = this.memory().buffer;
        let TO = this.audioView;
        (null === (OO = TO) || void 0 === OO ? void 0 : OO.buffer) === MO && TO.byteOffset === DO || (TO = (0, EO.h)(MO, DO, PO.s.BYTES, 8, "the audio view"), this.audioView = TO), TO && this.audio.applyListener(TO)
      }
      indexOf(OO) {
        return this.indexById.get("number" === typeof OO ? OO : +OO)
      }
      isLocal(OO) {
        return OO !== PO.Tc && OO === PO.q.localId(this.apiView, 0)
      }
      gC(OO) {
        const DO = [0, 0, 0];
        return this.readPosition("number" === typeof OO ? OO : +OO, DO) ? DO : null
      }
      readPosition(OO, DO) {
        const MO = this.apiView;
        if (void 0 !== this.indexById.get(OO) && this.isLocal(OO)) {
          for (let OO = 0; OO < 3; OO++) DO[OO] = PO.q.localPos(MO, 0, OO);
          return !0
        }
        return this.readDrawnPosition(OO, DO)
      }
      readDrawnPosition(OO, DO) {
        const MO = this.apiView,
          TO = this.indexById.get(OO);
        if (void 0 === TO || TO >= this.renderCapacity) return DO[0] = DO[1] = DO[2] = NaN, !1;
        const SO = TO * xO;
        for (let HO = 0; HO < 3; HO++) DO[HO] = this.render[SO + HO] + PO.q.origin(MO, 0, HO);
        return !0
      }
      checkValid(OO) {
        return void 0 !== this.indexOf(OO)
      }
      isAlive(OO) {
        const DO = this.indexOf(OO);
        if (void 0 === DO) return null;
        if (this.ensureViews(), DO >= this.renderCapacity) return null;
        const MO = this.vis[DO];
        return 0 === MO ? null : 0 !== (MO & PO.le.Alive)
      }
      getEntityType(OO) {
        const DO = this.indexOf(OO);
        return void 0 === DO ? this.isLocal("number" === typeof OO ? OO : +OO) ? "Player" : null : UO(this.kinds[DO])
      }
      spawned(OO, DO, MO) {
        if (DO >= 1048576) throw new EO.d(`entity ${OO} spawned at index ${DO}`);
        this.ensureIndex(DO), this.serverIds[DO] === OO && null !== this.idStr[DO] || (this.idStr[DO] = String(OO)), this.serverIds[DO] = OO, this.kinds[DO] = MO, this.indexById.set(OO, DO)
      }
      despawned(OO, DO) {
        let MO = !1;
        return this.indexById.get(OO) === DO && (this.indexById.delete(OO), MO = !0), DO < this.serverIds.length && this.serverIds[DO] === OO && (this.serverIds[DO] = PO.Tc, this.kinds[DO] = 0, this.idStr[DO] = null), MO
      }
      ensureIndex(OO) {
        const DO = this.serverIds.length;
        if (OO < DO) return;
        let MO = 2 * DO;
        for (; MO <= OO;) MO *= 2;
        const TO = new Int32Array(MO).fill(PO.Tc);
        TO.set(this.serverIds), this.serverIds = TO;
        const SO = new Uint16Array(MO);
        SO.set(this.kinds), this.kinds = SO;
        for (let HO = DO; HO < MO; HO++) this.idStr.push(null)
      }
      eventView() {
        const OO = this.memory().buffer;
        return OO !== this.eventsBuffer && (this.eventsBuffer = OO, this.events = new DataView(OO, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const OO = this.memory().buffer;
        this.buffer = OO, this.viewPtr < 0 && (this.viewPtr = this.core.K8()), this.view = new DataView(OO, this.viewPtr, PO.q.BYTES), this.rereadDirectory()
      }
    }

    function KO(OO) {
      return OO >>> PO.d === PO.p.Item
    }

    function UO(OO) {
      var DO, MO;
      const TO = OO & PO.g;
      switch (OO >>> PO.d) {
        case PO.p.Lifeform:
          return null !== (DO = LO.j[TO]) && void 0 !== DO ? DO : null;
        case PO.p.Throwable:
          return null !== (MO = gO.l[TO]) && void 0 !== MO ? MO : null;
        case PO.p.Mesh:
          return "Mesh";
        case PO.p.Audio:
          return "AudioEntity";
        case PO.p.Item:
          return "Item";
        default:
          return null
      }
    }
    const sO = new TextDecoder;

    function AO(OO, DO, MO) {
      if (MO < zO.Ed.HEAD_BYTES) return null;
      const TO = OO.getUint32(DO, !0),
        SO = OO.getUint32(DO + 20, !0),
        HO = OO.getUint32(DO + 24, !0),
        IO = zO.Ed.HEAD_BYTES + (0, zO.re)(SO);
      if (TO !== zO.Ed.UPDATE && TO !== zO.Ed.REMOVE || SO > MO || IO + HO > MO) return null;
      const uO = (MO, TO) => sO.decode(new Uint8Array(OO.buffer, OO.byteOffset + DO + MO, TO)),
        kO = OO.getFloat64(DO + 12, !0);
      return {
        op: TO,
        level: OO.getFloat64(DO + 4, !0),
        durationMs: Number.isNaN(kO) ? null : kO,
        name: uO(zO.Ed.HEAD_BYTES, SO),
        icon: uO(IO, HO)
      }
    }

    function RO(OO, DO, MO) {
      return new EO.d(`event ${OO} at ${DO} of ${MO} bytes`)
    }
    var jO = MO(9426),
      eO = MO(372);
    var yO = MO(42227),
      iO = MO(2614),
      YO = MO(12559),
      WO = MO(44142),
      fO = MO(2555),
      NO = MO(42106);
    const lO = ["linear", "easeIn", "easeOut", "easeInOut"],
      dO = ["feet", "eye"],
      qO = ["movement", "camera", "cursor"],
      hO = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function rO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (OO === DO || Number.isNaN(OO) && Number.isNaN(DO)) return !0;
      if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
      const TO = OO,
        SO = DO;
      for (const HO of new Set([...Object.keys(TO), ...Object.keys(SO)]))
        if (!MO.includes(HO) && !rO(TO[HO], SO[HO])) return !1;
      return !0
    }
    const cO = 1e4,
      JO = 10,
      BO = 120,
      mO = 128,
      FO = 5e3,
      tO = 1e4,
      oO = 5e3,
      vO = 200,
      VO = 333,
      bO = 180,
      GO = 64,
      nO = 6e5,
      OD = 64,
      DD = 128,
      MD = 360,
      TD = 90,
      SD = 1e6,
      HD = 1e-6,
      ID = -1,
      uD = 2,
      kD = "#000000";
    var aD = MO(42397);

    function QD(OO, DO, MO, TO) {
      if (!(TO > 0)) return DO;
      const SO = DO > OO ? Math.min(DO, OO + MO / TO) : Math.max(DO, OO - MO / TO);
      return Math.abs(DO - SO) < 1e-9 ? DO : SO
    }
    class LD {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: kD,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(OO) {
        !this.isGoingOut() && this.sinceTurnMs < VO ? this.waiting = {
          turn: "out",
          transition: OO
        } : (this.waiting = null, this.startOut(OO))
      }
      fadeIn(OO) {
        this.isGoingOut() ? this.sinceTurnMs < VO ? this.waiting = {
          turn: "in",
          minMs: OO
        } : (this.waiting = null, this.startIn(OO)) : this.waiting = null
      }
      advance(OO) {
        const DO = this.waiting;
        if (null === DO) return this.step(OO);
        const MO = VO - this.sinceTurnMs;
        if (MO > OO) return this.step(OO);
        const TO = this.step(MO);
        return this.waiting = null, "out" === DO.turn ? this.startOut(DO.transition) : this.startIn(DO.minMs), this.step(OO - MO) || TO
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(OO) {
        ("in" === this.phase || null === this.phase && this.clearMs < VO) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = OO.colour), this.outMs = OO.outMs, this.holdMs = OO.holdMs, this.inMs = OO.inMs
      }
      startIn(OO) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(OO, this.inMs)
      }
      step(OO) {
        const DO = this.screen;
        this.sinceTurnMs += OO, null === this.phase && (this.clearMs += OO);
        let MO = !1,
          TO = OO;
        if ("out" === this.phase) {
          const SO = (1 - DO.alpha) * this.outMs;
          if (DO.alpha = QD(DO.alpha, 1, OO, this.outMs), DO.alpha < 1) return !1;
          this.phase = "hold", this.vY = 0, TO = Math.max(0, OO - SO), MO = !0
        }
        let SO = OO;
        if ("hold" === this.phase) {
          this.vY += TO;
          const OO = Math.min(this.vY - this.holdMs, this.sinceTurnMs - VO);
          if (OO < 0 || MO) return MO;
          this.phase = "in", this.sinceTurnMs = OO, SO = OO
        }
        return "in" === this.phase && (DO.alpha = QD(DO.alpha, 0, SO, this.inMs), DO.alpha <= 0 && (this.phase = null, this.clearMs = 0)), MO
      }
    }
    const gD = {
      mY: 0,
      FY: 0
    };

    function zD(OO, DO) {
      return DO[0] = OO[0], DO[1] = OO[1], DO[2] = OO[2], DO
    }

    function ED(OO, DO) {
      return zD(OO.position, DO.position), DO.heading = OO.heading, DO.pitch = OO.pitch, DO.fov = OO.fov, DO
    }

    function PD(OO, DO) {
      return Array.isArray(OO) && OO.length === DO && OO.every(Number.isFinite)
    }

    function xD(OO) {
      return PD(OO.position, 3) && Number.isFinite(OO.heading) && Number.isFinite(OO.pitch) && Number.isFinite(OO.fov)
    }
    const XD = lO,
      pD = qO,
      wD = dO;

    function CD(OO, DO, MO, TO) {
      return Number.isFinite(OO) ? Math.min(MO, Math.max(DO, OO)) : TO
    }

    function ZD(OO, DO, MO) {
      return void 0 !== OO && Number.isFinite(OO) ? Math.min(MO, Math.max(DO, OO)) : void 0
    }

    function KD(OO) {
      const DO = SD;
      return [Math.min(DO, Math.max(-DO, OO[0])), Math.min(DO, Math.max(-DO, OO[1])), Math.min(DO, Math.max(-DO, OO[2]))]
    }

    function UD(OO) {
      return "string" === typeof OO ? OO : PD(OO, 3) ? KD(OO) : void 0
    }
    const sD = new RegExp("^-[1-9][0-9]*$");

    function AD(OO) {
      return "string" === typeof OO && sD.test(OO)
    }

    function RD(OO) {
      const DO = [];
      if (!Array.isArray(OO)) return DO;
      for (const MO of OO.slice(0, OD)) {
        const OO = UD(MO);
        void 0 === OO || "string" === typeof OO && !AD(OO) || DO.push(OO)
      }
      return DO
    }

    function jD(OO) {
      if (!PD(OO, 3)) return;
      const DO = Math.max(Math.abs(OO[0]), Math.abs(OO[1]), Math.abs(OO[2])),
        MO = Math.hypot(OO[0] / DO, OO[1] / DO, OO[2] / DO);
      return 0 === DO || DO * MO < HD ? void 0 : [OO[0] / DO / MO, OO[1] / DO / MO, OO[2] / DO / MO]
    }

    function eD(OO) {
      if (void 0 !== OO) return "string" === typeof OO ? XD.includes(OO) ? OO : void 0 : PD(OO, 4) ? [CD(OO[0], 0, 1, 0), CD(OO[1], ID, uD, 0), CD(OO[2], 0, 1, 1), CD(OO[3], ID, uD, 1)] : "linear"
    }

    function yD(OO) {
      if (OO) return {
        maxYaw: CD(OO.maxYaw, 0, bO, 0),
        maxPitch: CD(OO.maxPitch, 0, bO, 0),
        returnMs: ZD(OO.returnMs, 0, tO)
      }
    }
    const iD = new RegExp("^#[0-9a-fA-F]{6}$");

    function YD(OO) {
      var DO;
      if ("object" !== typeof OO || null === OO) return;
      const MO = oO,
        TO = vO;
      return {
        colour: "string" === typeof OO.colour && iD.test(OO.colour) ? OO.colour : kD,
        outMs: CD(OO.outMs, TO, MO, TO),
        holdMs: CD(null !== (DO = OO.holdMs) && void 0 !== DO ? DO : 0, 0, MO, 0),
        inMs: CD(OO.inMs, TO, MO, TO)
      }
    }

    function WD(OO) {
      return !0 === OO || void 0
    }

    function fD(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const DO = OO.lookAt;
      return Number.isFinite(OO.timeMs) && PD(OO.position, 3) && (void 0 === DO || "string" === typeof DO || PD(DO, 3))
    }

    function ND(OO) {
      return {
        ...OO,
        timeMs: CD(OO.timeMs, 0, nO, 0),
        position: KD(OO.position),
        lookAt: UD(OO.lookAt),
        lookDirection: jD(OO.lookDirection),
        fov: ZD(OO.fov, JO, BO),
        easing: eD(OO.easing)
      }
    }

    function lD(OO) {
      const DO = [];
      if (!Array.isArray(OO)) return DO;
      for (const MO of OO.slice(0, GO)) {
        if (!fD(MO)) continue;
        const OO = ND(MO);
        (0 === DO.length || OO.timeMs > DO[DO.length - 1].timeMs) && DO.push(OO)
      }
      return DO
    }
    var dD = MO(42403),
      qD = MO(41927);

    function hD(OO, DO) {
      for (let MO = 0; MO < DO.length; MO++) DO[MO] = OO[MO]
    }

    function rD(OO, DO) {
      var MO;
      return null !== (MO = OO.fov) && void 0 !== MO ? MO : DO.getDefaultFov()
    }

    function cD(OO, DO, MO, TO, SO) {
      const HO = 2 / TO,
        IO = Math.exp(-HO * SO);
      for (let uO = 0; uO < OO.length; uO++) {
        const TO = OO[uO] - MO[uO],
          kO = (DO[uO] + HO * TO) * SO;
        OO[uO] = MO[uO] + (TO + kO) * IO, DO[uO] = (DO[uO] - HO * kO) * IO
      }
    }
    class JD {
      constructor(OO, DO, MO, TO) {
        var SO, HO, IO, uO, kO;
        this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Tx = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, NO.t)((0, fO.j)(null !== (SO = OO.viewHeading) && void 0 !== SO ? SO : 0)),
          pitch: (0, NO.i)((0, fO.j)(null !== (HO = OO.viewElevation) && void 0 !== HO ? HO : 45))
        }, this.closestDistance = null !== (IO = OO.closestDistance) && void 0 !== IO ? IO : Math.min(6, null !== (uO = OO.furthestDistance) && void 0 !== uO ? uO : 1 / 0), this.furthestDistance = null !== (kO = OO.furthestDistance) && void 0 !== kO ? kO : Math.max(64, this.closestDistance);
        const aO = (0, NO.g)(this.base.heading, this.base.pitch, this.forward),
          QO = TO.position,
          LO = this.closestDistance;
        this.goal = [QO[0] + aO[0] * LO, QO[1] + aO[1] * LO, QO[2] + aO[2] * LO, LO, this.base.heading, this.base.pitch]
      }
      update(OO, DO, MO) {
        var TO, SO;
        this.placeGoal(null !== (TO = this.settings.fov) && void 0 !== TO ? TO : this.qL.getBaseFov()), this.goal[4] = (0, NO.y)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const HO = null !== (SO = this.settings.smoothMs) && void 0 !== SO ? SO : 400;
        !this.started || HO < 1 ? (hD(this.goal, this.smoothed), this.Tx.fill(0), this.started = !0) : cD(this.smoothed, this.Tx, this.goal, HO, OO), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, NO.i)(this.smoothed[5]), DO.apply(this.angles, MO);
        const IO = (0, NO.g)(MO.heading, MO.pitch, this.forward);
        for (let uO = 0; uO < 3; uO++) MO.position[uO] = this.smoothed[uO] - IO[uO] * this.smoothed[3];
        MO.fov = rD(this.settings, this.qL)
      }
      continueFrom(OO) {
        OO instanceof JD && (hD(OO.goal, this.goal), hD(OO.smoothed, this.smoothed), hD(OO.Tx, this.Tx), this.framedTargets = OO.framedTargets, this.started = OO.started)
      }
      reset() {
        this.Tx.fill(0), this.started = !1
      }
      placeGoal(OO) {
        var DO;
        let MO = 0;
        for (const aO of this.settings.targets) {
          const OO = this.targets.currentAimPoint(aO);
          OO && zD(OO, this.pointAt(MO++))
        }
        if (MO > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const OO = this.targets.aimPoint(this.qL.localPlayerId);
          OO && zD(OO, this.pointAt(MO++))
        }
        const TO = this.goal;
        if (0 === MO) return void(TO[3] = this.withinDistances(TO[3]));
        for (let aO = 0; aO < 3; aO++) {
          let OO = 1 / 0,
            DO = -1 / 0;
          for (let TO = 0; TO < MO; TO++) OO = Math.min(OO, this.points[TO][aO]), DO = Math.max(DO, this.points[TO][aO]);
          TO[aO] = (OO + DO) / 2
        }
        let SO = 0;
        for (let aO = 0; aO < MO; aO++) {
          const OO = this.points[aO];
          SO = Math.max(SO, Math.hypot(OO[0] - TO[0], OO[1] - TO[1], OO[2] - TO[2]))
        }
        const HO = Math.tan((0, fO.j)(OO) / 2),
          IO = Math.atan(HO * (!0 === this.settings.letterbox ? qD.d : 1)),
          uO = Math.atan(HO * this.qL.getAspectRatio()),
          kO = (SO + (null !== (DO = this.settings.padding) && void 0 !== DO ? DO : 2)) / Math.sin(Math.min(IO, uO));
        TO[3] = this.withinDistances(kO)
      }
      withinDistances(OO) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, OO))
      }
      pointAt(OO) {
        return OO === this.points.length && this.points.push([0, 0, 0]), this.points[OO]
      }
    }
    class BD {
      constructor(OO) {
        this.limits = OO, this.yawOffset = 0, this.pitchOffset = 0, this.Lz = 0, this.pointedAt = null
      }
      continueFrom(OO) {
        this.limits && (this.yawOffset = OO.yawOffset, this.pitchOffset = OO.pitchOffset, this.Lz = OO.Lz)
      }
      update(OO, DO) {
        const MO = this.limits;
        if (!MO) return;
        const TO = Number.isFinite(DO.mY) ? DO.mY : 0,
          SO = Number.isFinite(DO.FY) ? DO.FY : 0;
        if (DO.pointedAt) this.Lz = 0, this.pointedAt = {
          heading: DO.pointedAt.heading,
          pitch: DO.pointedAt.pitch
        };
        else if (0 !== TO || 0 !== SO) this.Lz = 0, this.yawOffset += TO, this.pitchOffset += SO;
        else {
          const DO = Math.max(0, this.Lz + OO - 200) - Math.max(0, this.Lz - 200);
          if (this.Lz += OO, void 0 !== MO.returnMs && DO > 0) {
            const OO = MO.returnMs > 0 ? Math.exp(-3 * DO / MO.returnMs) : 0;
            this.yawOffset *= OO, this.pitchOffset *= OO
          }
        }
        this.clampOffsets(MO)
      }
      clampOffsets(OO) {
        if (OO.maxYaw >= 180) this.yawOffset = (0, NO.x)(0, this.yawOffset);
        else {
          const DO = (0, fO.j)(OO.maxYaw);
          this.yawOffset = Math.max(-DO, Math.min(DO, this.yawOffset))
        }
        const DO = (0, fO.j)(OO.maxPitch);
        this.pitchOffset = Math.max(-DO, Math.min(DO, this.pitchOffset))
      }
      apply(OO, DO) {
        this.pointedAt && this.limits && (this.yawOffset = (0, NO.x)(OO.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - OO.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const MO = (0, NO.i)(OO.pitch + this.pitchOffset);
        this.pitchOffset = MO - OO.pitch, DO.heading = (0, NO.t)(OO.heading + this.yawOffset), DO.pitch = MO
      }
      unapply(OO, DO) {
        DO.heading = (0, NO.t)(OO.heading - this.yawOffset), DO.pitch = (0, NO.i)(OO.pitch - this.pitchOffset)
      }
    }
    const mD = 1e-6;

    function FD(OO) {
      return Math.sqrt(OO[0] * OO[0] + OO[1] * OO[1] + OO[2] * OO[2])
    }

    function tD(OO, DO, MO, TO, SO) {
      const HO = SO * SO,
        IO = HO * SO;
      return (2 * IO - 3 * HO + 1) * OO + (IO - 2 * HO + SO) * DO + (-2 * IO + 3 * HO) * MO + (IO - HO) * TO
    }

    function oD(OO, DO, MO, TO, SO) {
      const HO = SO * SO;
      return (6 * HO - 6 * SO) * OO + (3 * HO - 4 * SO + 1) * DO + (-6 * HO + 6 * SO) * MO + (3 * HO - 2 * SO) * TO
    }

    function vD(OO, DO) {
      const MO = DO[0] - OO[0],
        TO = DO[1] - OO[1],
        SO = DO[2] - OO[2];
      return Math.sqrt(MO * MO + TO * TO + SO * SO)
    }

    function VD(OO, DO, MO, TO, SO, HO) {
      for (let IO = 0; IO < 3; IO++) HO[IO] = SO ? OO[IO] * TO : MO[IO] - DO[IO];
      return SO && function(OO, DO) {
        const MO = FD(OO);
        if (MO > DO) {
          const TO = DO / MO;
          OO[0] *= TO, OO[1] *= TO, OO[2] *= TO
        }
      }(HO, 3 * vD(DO, MO)), HO
    }

    function bD(OO, DO, MO, TO) {
      for (let SO = 0; SO < 3; SO++) TO[SO] = 6 * (DO[SO] - OO[SO]) - 2 * MO[SO];
      if (FD(TO) < mD)
        for (let SO = 0; SO < 3; SO++) TO[SO] = DO[SO] - OO[SO];
      return TO
    }

    function GD(OO, DO) {
      return [2 * DO[0] - OO[0], 2 * DO[1] - OO[1], 2 * DO[2] - OO[2]]
    }

    function nD(OO, DO, MO, TO, SO, HO, IO) {
      if (!HO && !IO) return 0;
      const uO = HO ? OO : 2 * DO - MO,
        kO = IO ? MO : 2 * DO - OO,
        aO = HO ? TO : SO,
        QO = IO ? SO : TO,
        LO = (DO - uO) / aO,
        gO = (kO - DO) / QO;
      if (LO * gO <= 0) return 0;
      const zO = (kO - uO) / (aO + QO),
        EO = 3 * Math.min(Math.abs(LO), Math.abs(gO));
      return Math.max(-EO, Math.min(EO, zO))
    }

    function OM(OO, DO, MO, TO, SO, HO, IO) {
      const {
        u: uO,
        segmentMs: kO
      } = OO;
      if (!OO.curved) return MO + (TO - MO) * uO;
      return tD(MO, nD(DO, MO, TO, OO.beforeMs, kO, HO, !0) * kO, TO, nD(MO, TO, SO, kO, OO.afterMs, !0, IO) * kO, uO)
    }

    function DM(OO) {
      return Math.abs(OO.pitch) >= NO.c
    }
    class MM {
      constructor(OO, DO, MO, TO, SO) {
        this.nodes = OO, this.prevNodes = MO, this.nextNodes = TO, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = OO.map(((OO, MO) => this.nodeTangent(DO, SO, MO)))
      }
      sample(OO, DO, MO) {
        const {
          index: TO,
          toIndex: SO,
          segmentMs: HO,
          curved: IO
        } = OO, uO = this.fromAngles, kO = this.toAngles, aO = this.nodeAngles(TO, MO.position, DO, uO), QO = this.nodeAngles(SO, MO.position, DO, kO);
        if (HO > 0 && "aim" !== aO && "aim" !== QO && this.liveTangent(OO, uO)) return MO.heading = (0, NO.t)(uO.heading), void(MO.pitch = uO.pitch);
        if ("none" === aO && "none" === QO) return;
        !IO && HO > 0 && ("tangent" === aO && this.liveTangent(OO, uO), "tangent" === QO && this.liveTangent(OO, kO)), "none" === aO ? (0, NO.l)(kO, uO) : "none" === QO && (0, NO.l)(uO, kO);
        const LO = IO && OO.beforeIndex >= 0 && "none" !== this.nodeAngles(OO.beforeIndex, MO.position, DO, this.beforeAngles),
          gO = IO && OO.afterIndex >= 0 && "none" !== this.nodeAngles(OO.afterIndex, MO.position, DO, this.afterAngles),
          zO = (0, NO.y)(uO.heading, kO.heading),
          EO = OM(OO, LO ? (0, NO.y)(uO.heading, this.beforeAngles.heading) : 0, uO.heading, zO, gO ? (0, NO.y)(zO, this.afterAngles.heading) : 0, LO, gO);
        MO.heading = (0, NO.t)(EO), MO.pitch = (0, NO.i)(OM(OO, this.beforeAngles.pitch, uO.pitch, kO.pitch, this.afterAngles.pitch, LO, gO))
      }
      nodeAngles(OO, DO, MO, TO) {
        const SO = this.rawNodeAngles(OO, DO, MO, TO);
        return "none" !== SO && DM(TO) && !this.borrowHeading(this.prevNodes[OO], DO, MO, TO) && this.borrowHeading(this.nextNodes[OO], DO, MO, TO), SO
      }
      borrowHeading(OO, DO, MO, TO) {
        const SO = this.borrowedAngles;
        return !(OO < 0 || "none" === this.rawNodeAngles(OO, DO, MO, SO) || DM(SO)) && (TO.heading = SO.heading, !0)
      }
      rawNodeAngles(OO, DO, MO, TO) {
        const SO = this.nodes[OO].keyframe;
        if (SO.lookDirection) return (0, NO.o)(SO.lookDirection, TO), "aim";
        if (void 0 !== SO.lookAt) {
          const OO = MO(SO.lookAt);
          if (OO) return (0, NO.r)(DO, OO, TO), "aim"
        }
        const HO = this.tangents[OO];
        return HO ? ((0, NO.l)(HO, TO), "tangent") : "none"
      }
      liveTangent(OO, DO) {
        const MO = this.nodes[OO.index].position,
          TO = this.nodes[OO.toIndex].position,
          SO = this.derivative;
        for (let HO = 0; HO < 3; HO++) SO[HO] = oD(MO[HO], OO.fromTangent[HO], TO[HO], OO.toTangent[HO], OO.u);
        return FD(SO) > 1e-9 ? ((0, NO.o)(SO, DO), !0) : !(vD(MO, TO) < mD) && ((0, NO.o)(bD(MO, TO, OO.u < .5 ? OO.toTangent : OO.fromTangent, SO), DO), !0)
      }
      nodeTangent(OO, DO, MO) {
        var TO;
        const SO = OO[MO];
        if (FD(SO) > 1e-9) return (0, NO.o)(SO, {
          heading: 0,
          pitch: 0
        });
        const HO = null !== (TO = this.restDirectionTo(MO, MO + 1, OO, DO)) && void 0 !== TO ? TO : this.restDirectionTo(MO, MO - 1, OO, DO);
        return HO ? (0, NO.o)(HO, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(OO, DO, MO, TO) {
        const SO = this.nodes[OO],
          HO = this.nodes[DO];
        if (!HO || vD(SO.position, HO.position) < mD) return null;
        const [IO, uO] = DO > OO ? [SO, HO] : [HO, SO], kO = VD(MO[DO], IO.position, uO.position, uO.timeMs - IO.timeMs, TO, [0, 0, 0]);
        return bD(IO.position, uO.position, kO, [0, 0, 0])
      }
    }

    function TM(OO, DO) {
      const MO = OO.lookDirection || DO.lookDirection ? function(OO, DO) {
        if (!OO || !DO) return OO === DO;
        const MO = FD(OO),
          TO = FD(DO);
        return Math.hypot(OO[0] / MO - DO[0] / TO, OO[1] / MO - DO[1] / TO, OO[2] / MO - DO[2] / TO) < mD
      }(OO.lookDirection, DO.lookDirection) : (TO = OO.lookAt, SO = DO.lookAt, "object" !== typeof TO || "object" !== typeof SO ? TO === SO : vD(TO, SO) < mD);
      var TO, SO;
      return vD(OO.position, DO.position) < mD && OO.fov === DO.fov && MO
    }
    class SM {
      constructor(OO, DO, MO) {
        if (this.smooth = DO, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === OO.length) throw new Error("A camera path needs at least one keyframe");
        for (let IO = 1; IO < OO.length; IO++)
          if (!(OO[IO].timeMs > OO[IO - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = OO.map((OO => {
          var DO;
          return {
            timeMs: OO.timeMs,
            position: [...OO.position],
            keyframe: OO,
            easing: (0, aD.r)(null !== (DO = OO.easing) && void 0 !== DO ? DO : "linear")
          }
        }));
        const TO = this.nodes[0],
          SO = this.nodes[this.nodes.length - 1],
          HO = MO && this.nodes.length > 1;
        HO && !TM(TO.keyframe, SO.keyframe) && this.nodes.push({
          ...TO,
          timeMs: SO.timeMs + (SO.timeMs - TO.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = HO ? this.nodes[this.nodes.length - 1].timeMs - TO.timeMs : 0, this.prevNodes = this.nodes.map(((OO, DO) => this.neighbour(DO, -1))), this.nextNodes = this.nodes.map(((OO, DO) => this.neighbour(DO, 1))), this.prevGaps = this.prevNodes.map(((OO, DO) => OO >= 0 ? this.gapMs(DO, -1) : 0)), this.nextGaps = this.nextNodes.map(((OO, DO) => OO >= 0 ? this.gapMs(DO, 1) : 0)), this.velocities = this.nodes.map(((OO, DO) => {
          const MO = this.prevNodes[DO],
            TO = this.nextNodes[DO];
          return function(OO, DO, MO, TO, SO, HO) {
            if (HO[0] = 0, HO[1] = 0, HO[2] = 0, !OO && !MO) return HO;
            const IO = null !== OO && void 0 !== OO ? OO : GD(null !== MO && void 0 !== MO ? MO : DO, DO),
              uO = null !== MO && void 0 !== MO ? MO : GD(null !== OO && void 0 !== OO ? OO : DO, DO),
              kO = OO ? TO : SO,
              aO = MO ? SO : TO,
              QO = vD(IO, DO),
              LO = vD(DO, uO);
            if (QO < mD || LO < mD) return HO;
            const gO = Math.sqrt(QO),
              zO = Math.sqrt(LO),
              EO = (gO + zO) / (kO + aO);
            for (let PO = 0; PO < 3; PO++) {
              const OO = (DO[PO] - IO[PO]) / gO - (uO[PO] - IO[PO]) / (gO + zO) + (uO[PO] - DO[PO]) / zO;
              HO[PO] = OO * EO
            }
            return HO
          }(MO >= 0 ? this.nodes[MO].position : null, OO.position, TO >= 0 ? this.nodes[TO].position : null, this.prevGaps[DO], this.nextGaps[DO], [0, 0, 0])
        })), this.aim = new MM(this.nodes, this.velocities, this.prevNodes, this.nextNodes, DO)
      }
      sample(OO, DO, MO, TO) {
        const SO = this.findSegment(this.pathTime(OO));
        this.samplePosition(SO, TO.position), this.aim.sample(SO, DO, TO);
        const {
          beforeIndex: HO,
          afterIndex: IO
        } = SO;
        TO.fov = OM(SO, HO >= 0 ? this.fovAt(HO, MO) : 0, this.fovAt(SO.index, MO), this.fovAt(SO.toIndex, MO), IO >= 0 ? this.fovAt(IO, MO) : 0, HO >= 0, IO >= 0)
      }
      pathTime(OO) {
        const DO = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || OO <= DO) return OO;
        const MO = OO - DO;
        return DO + MO - this.loopMs * Math.floor(MO / this.loopMs)
      }
      findSegment(OO) {
        const DO = this.nodes,
          MO = this.segment;
        let TO = MO.index;
        for (OO < DO[TO].timeMs && (TO = 0); TO < DO.length - 2 && DO[TO + 1].timeMs <= OO;) TO++;
        const SO = Math.min(TO + 1, DO.length - 1),
          HO = DO[SO].timeMs - DO[TO].timeMs;
        return MO.index = TO, MO.toIndex = SO, MO.segmentMs = HO, MO.u = HO > 0 ? (0, aD.q)((OO - DO[TO].timeMs) / HO, DO[TO].easing) : 1, MO.curved = this.smooth && HO > 0, MO.beforeIndex = this.prevNodes[TO], MO.afterIndex = this.nextNodes[SO], MO.beforeMs = this.prevGaps[TO], MO.afterMs = this.nextGaps[SO], MO
      }
      samplePosition(OO, DO) {
        const {
          fromTangent: MO,
          toTangent: TO,
          curved: SO
        } = OO, HO = this.nodes[OO.index].position, IO = this.nodes[OO.toIndex].position;
        VD(this.velocities[OO.index], HO, IO, OO.segmentMs, SO, MO), VD(this.velocities[OO.toIndex], HO, IO, OO.segmentMs, SO, TO);
        const uO = OO.u;
        for (let kO = 0; kO < 3; kO++) DO[kO] = SO ? tD(HO[kO], MO[kO], IO[kO], TO[kO], uO) : HO[kO] + (IO[kO] - HO[kO]) * uO
      }
      fovAt(OO, DO) {
        var MO;
        return null !== (MO = this.nodes[OO].keyframe.fov) && void 0 !== MO ? MO : DO
      }
      neighbour(OO, DO) {
        const MO = this.nodes.length - 1,
          TO = OO + DO;
        return TO >= 0 && TO <= MO ? TO : this.loopMs <= 0 || MO < 2 ? -1 : TO < 0 ? MO - 1 : 1
      }
      gapMs(OO, DO) {
        const MO = this.nodes.length - 1;
        if (1 === DO) {
          const DO = OO === MO ? 0 : OO;
          return this.nodes[DO + 1].timeMs - this.nodes[DO].timeMs
        }
        const TO = 0 === OO ? MO : OO;
        return this.nodes[TO].timeMs - this.nodes[TO - 1].timeMs
      }
    }

    function HM(OO, DO, MO) {
      return null !== MO && Number.isFinite(MO) ? (OO.set(DO, MO), MO) : OO.get(DO)
    }
    class IM {
      constructor(OO) {
        this.qL = OO, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = DO => OO.getEntityPosition(DO), this.readAimPoint = DO => OO.getEntityAimPoint(DO)
      }
      aimPoint(OO) {
        return "string" !== typeof OO ? PD(OO, 3) ? OO : null : this.resolve(OO, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(OO) {
        const DO = "string" === typeof OO ? this.qL.getEntityAimPoint(OO) : OO;
        return DO && PD(DO, 3) ? DO : null
      }
      feetPosition(OO) {
        return this.resolve(OO, this.readFeet, this.lastFeet)
      }
      heading(OO) {
        const DO = HM(this.lastHeadings, OO, this.qL.getEntityHeading(OO));
        return void 0 !== DO ? DO : OO === this.qL.localPlayerId ? 0 : this.heading(this.qL.localPlayerId)
      }
      pitch(OO) {
        var DO;
        return null !== (DO = HM(this.lastPitches, OO, this.qL.getEntityPitch(OO))) && void 0 !== DO ? DO : 0
      }
      lookHeading(OO) {
        var DO;
        return null !== (DO = HM(this.lastLookHeadings, OO, this.qL.getEntityLookHeading(OO))) && void 0 !== DO ? DO : this.heading(OO)
      }
      resolve(OO, DO, MO) {
        const TO = DO(OO);
        let SO = MO.get(OO);
        return TO && PD(TO, 3) ? (SO || (SO = [0, 0, 0], MO.set(OO, SO)), SO[0] = TO[0], SO[1] = TO[1], SO[2] = TO[2], SO) : SO || (OO === this.qL.localPlayerId ? null : this.resolve(this.qL.localPlayerId, DO, MO))
      }
    }
    const uM = 20 * Math.PI / 180,
      kM = Math.cos(uM);
    class aM {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(OO, DO, MO, TO) {
        this.advance(TO);
        const SO = this.slice;
        OO < DO && (OO < this.nearest[SO] || !this.holdsAlong(SO, MO)) && (this.nearest[SO] = OO, this.nearestDir.set(MO, 3 * SO));
        let HO = Math.min(OO, DO);
        for (let kO = 0; kO < 8; kO++) this.nearest[kO] < HO && this.holdsAlong(kO, MO) && (HO = this.nearest[kO]);
        const IO = this.distance,
          uO = IO < 0 || HO <= IO ? HO : HO + (IO - HO) * Math.exp(-TO / 150);
        return DO - uO < .001 ? (this.reset(), DO) : (this.distance = uO, uO)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      lF(OO) {
        this.distance = OO.distance, this.nearest.set(OO.nearest), this.nearestDir.set(OO.nearestDir), this.slice = OO.slice, this.sliceLeftMs = OO.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(OO, DO) {
        const MO = 3 * OO;
        return DO[0] * this.nearestDir[MO] + DO[1] * this.nearestDir[MO + 1] + DO[2] * this.nearestDir[MO + 2] >= kM
      }
      advance(OO) {
        if (OO >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= OO; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function QM(OO) {
      return {
        heading: OO.heading,
        pitch: OO.pitch
      }
    }

    function LM(OO, DO) {
      Number.isFinite(OO.heading) && Number.isFinite(OO.pitch) || (0, NO.l)(DO, OO)
    }

    function gM(OO, DO, MO, TO, SO) {
      if (DO) return void(0, NO.o)(DO, SO);
      const HO = TO.aimPoint(MO);
      HO && (0, NO.r)(OO, HO, SO)
    }
    class zM {
      constructor(OO, DO, MO, TO) {
        this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.base = QM(TO)
      }
      update(OO, DO, MO) {
        var TO;
        const SO = this.settings;
        zD(SO.position, MO.position), gM(SO.position, SO.lookDirection, null !== (TO = SO.lookAt) && void 0 !== TO ? TO : this.qL.localPlayerId, this.targets, this.base), DO.apply(this.base, MO), MO.fov = rD(SO, this.qL)
      }
      continueFrom(OO) {
        OO instanceof zM && (0, NO.l)(OO.base, this.base)
      }
      reset(OO) {
        LM(this.base, OO)
      }
    }
    class EM {
      constructor(OO, DO, MO, TO) {
        this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Tx = [0, 0, 0], this.started = !1, this.pull = new aM, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new dD.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = QM(TO), this.goal = [...TO.position]
      }
      update(OO, DO, MO, TO) {
        var SO, HO;
        const IO = this.settings,
          uO = null !== (SO = IO.target) && void 0 !== SO ? SO : this.qL.localPlayerId,
          kO = this.targets.feetPosition(uO),
          aO = "eye" === IO.anchor,
          QO = aO && !IO.lookDirection && void 0 === IO.lookAt;
        this.drag.update(TO);
        let LO = !1;
        var gO, zO;
        kO && (LO = this.foundFeet && vD(this.lastFeet, kO) > 32 + .1 * OO, zD(kO, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (gO = aO ? this.targets.aimPoint(uO) : null) && void 0 !== gO ? gO : kO, uO), QO || this.drag.orbit(this.goal, null !== (zO = this.targets.aimPoint(uO)) && void 0 !== zO ? zO : kO));
        const EO = null !== (HO = IO.smoothMs) && void 0 !== HO ? HO : 0;
        !this.started || EO < 1 || LO ? (zD(this.goal, this.smoothed), this.Tx.fill(0), this.started = !0) : cD(this.smoothed, this.Tx, this.goal, EO, OO), LO && this.pull.reset(), zD(this.smoothed, MO.position);
        const PO = !0 === IO.avoidTerrain ? this.pullIn(uO, OO, MO) : 1;
        let xO = this.goal;
        if ("target" === IO.offsetSpace) xO = MO.position;
        else if (PO < 1) {
          xO = this.aimOrigin;
          for (let OO = 0; OO < 3; OO++) xO[OO] = MO.position[OO] + (this.goal[OO] - this.smoothed[OO]) * PO
        }
        if (QO) {
          const DO = this.targets.lookHeading(uO),
            MO = this.targets.pitch(uO),
            TO = 1 - Math.exp(-OO / 50),
            SO = (0, NO.t)(this.eyeHeading + (0, NO.x)(this.eyeHeading, DO) * TO),
            HO = this.eyePitch + (MO - this.eyePitch) * TO,
            IO = uO !== this.qL.localPlayerId && Number.isFinite(SO) && Number.isFinite(HO) && !LO;
          this.eyeHeading = IO ? SO : (0, NO.t)(DO), this.eyePitch = IO ? HO : MO, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var XO;
          this.eyeHeading = NaN, this.eyePitch = NaN, gM(xO, IO.lookDirection, null !== (XO = IO.lookAt) && void 0 !== XO ? XO : uO, this.targets, this.base)
        }
        DO.apply(QO && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, MO), MO.fov = rD(IO, this.qL)
      }
      continueFrom(OO) {
        OO instanceof EM && rO(OO.settings.target, this.settings.target) && ((0, NO.l)(OO.base, this.base), zD(OO.goal, this.goal), zD(OO.lastFeet, this.lastFeet), this.foundFeet = OO.foundFeet, zD(OO.smoothed, this.smoothed), zD(OO.Tx, this.Tx), this.started = OO.started, this.eyeHeading = OO.eyeHeading, this.eyePitch = OO.eyePitch, OO.settings.anchor === this.settings.anchor && this.drag.lF(OO.drag), !0 === OO.settings.avoidTerrain && this.pull.lF(OO.pull))
      }
      reset(OO) {
        LM(this.base, OO), this.Tx.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(OO, DO, MO) {
        const TO = this.targets.aimPoint(OO),
          SO = MO.position,
          HO = TO ? vD(TO, SO) : NaN;
        if (!TO || !(HO > 0)) return this.pull.reset(), 1;
        const IO = this.toCamera;
        for (let kO = 0; kO < 3; kO++) IO[kO] = (SO[kO] - TO[kO]) / HO;
        const uO = this.pull.update(function(OO, DO, MO, TO) {
          const SO = OO.raycastTerrain(DO, MO, TO);
          return null !== SO && Number.isFinite(SO) ? Math.min(TO, Math.max(0, SO - .2)) : TO
        }(this.qL, TO, IO, HO), HO, IO, DO);
        if (uO >= HO) return 1;
        for (let kO = 0; kO < 3; kO++) SO[kO] = TO[kO] + IO[kO] * uO;
        return uO / HO
      }
      placeGoal(OO, DO) {
        const MO = this.settings.offset;
        let TO = MO[0],
          SO = MO[2];
        if ("target" === this.settings.offsetSpace) {
          const OO = this.targets.heading(DO),
            HO = Math.cos(OO),
            IO = Math.sin(OO);
          TO = MO[0] * HO + MO[2] * IO, SO = -MO[0] * IO + MO[2] * HO
        }
        this.goal[0] = OO[0] + TO, this.goal[1] = OO[1] + MO[1], this.goal[2] = OO[2] + SO
      }
    }
    class PM {
      constructor(OO, DO, MO, TO) {
        var SO, HO;
        this.settings = OO, this.qL = DO, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = OO.keyframes.length > 0 ? new SM(OO.keyframes, null === (SO = OO.smooth) || void 0 === SO || SO, null !== (HO = OO.loop) && void 0 !== HO && HO) : null, this.base = ED(TO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = OO => MO.aimPoint(OO)
      }
      update(OO, DO, MO) {
        this.elapsedMs += OO;
        const TO = rD(this.settings, this.qL);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, TO, this.base) : this.base.fov = TO, zD(this.base.position, MO.position), MO.fov = this.base.fov, DO.apply(this.base, MO)
      }
      continueFrom(OO) {
        OO instanceof PM && rO(OO.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = OO.elapsedMs, ED(OO.base, this.base))
      }
      reset(OO) {
        LM(this.base, OO), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function xM(OO, DO) {
      return function(OO, DO) {
        return rO(OO, DO, hO)
      }(OO, DO)
    }
    class XM {
      constructor(OO, DO, MO) {
        var TO;
        this.settings = OO, this.qL = DO, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const SO = null !== MO && MO.settings.mode === OO.mode,
          HO = SO ? MO.pose : DO.getDefaultPose();
        this.pose = ED(HO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = ED(SO ? MO.lastGoodPose : HO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new BD(OO.playerLook), this.targets = null !== (TO = null === MO || void 0 === MO ? void 0 : MO.targets) && void 0 !== TO ? TO : new IM(DO);
        const IO = ED(HO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        SO && MO.look.unapply(IO, IO), this.mode = function(OO, DO, MO, TO) {
          switch (OO.mode) {
            case "fixed":
              return new zM(OO, DO, MO, TO);
            case "follow":
              return new EM(OO, DO, MO, TO);
            case "path":
              return new PM(OO, DO, MO, TO);
            case "frame":
              return new JD(OO, DO, MO, TO)
          }
        }(OO, DO, this.targets, IO), SO && (this.look.continueFrom(MO.look), this.mode.continueFrom(MO.mode))
      }
      update(OO, DO) {
        return this.look.update(OO, DO), this.mode.update(OO, this.look, this.pose, DO), xD(this.pose) ? ED(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), ED(this.lastGoodPose, this.pose), this.mode.reset(xD(this.lastGoodPose) ? this.lastGoodPose : this.qL.getDefaultPose())), this.pose
      }
    }

    function pM(OO) {
      return [0, 0, OO[2], OO[3]]
    }
    class wM {
      constructor(OO) {
        this.qL = OO, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new LD, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(OO) {
        const DO = function(OO) {
          if ("object" !== typeof OO || null === OO) return {
            mode: "default"
          };
          const DO = {
              blendInMs: ZD(OO.blendInMs, 0, cO),
              blendEasing: eD(OO.blendEasing),
              transition: YD(OO.transition),
              letterbox: WD(OO.letterbox),
              hideHud: WD(OO.hideHud)
            },
            MO = {
              mode: "default",
              ...DO
            };
          if ("default" === OO.mode || "fixed" === OO.mode && !PD(OO.position, 3)) return MO;
          const TO = {
            ...DO,
            fov: ZD(OO.fov, JO, BO),
            playerFacing: (SO = OO.playerFacing, pD.includes(SO) ? SO : void 0),
            playerLook: yD(OO.playerLook)
          };
          var SO, HO, IO;
          switch (OO.mode) {
            case "fixed":
              return {
                ...OO, ...TO, position: KD(OO.position), lookAt: UD(OO.lookAt), lookDirection: jD(OO.lookDirection)
              };
            case "follow":
              return {
                ...OO, ...TO, target: "string" === typeof OO.target ? OO.target : void 0, anchor: (IO = OO.anchor, wD.includes(IO) ? IO : void 0), lookAt: UD(OO.lookAt), offset: (HO = OO.offset, Array.isArray(HO) ? [CD(HO[0], -mO, mO, 0), CD(HO[1], -mO, mO, 0), CD(HO[2], -mO, mO, 0)] : [0, 0, 0]), lookDirection: jD(OO.lookDirection), smoothMs: ZD(OO.smoothMs, 0, FO)
              };
            case "path":
              return {
                ...OO, ...TO, keyframes: lD(OO.keyframes)
              };
            case "frame":
              return {
                ...OO, ...TO, targets: RD(OO.targets), viewHeading: ZD(OO.viewHeading, -MD, MD), viewElevation: ZD(OO.viewElevation, 0, TD), padding: ZD(OO.padding, 0, DD), closestDistance: ZD(OO.closestDistance, 0, DD), furthestDistance: ZD(OO.furthestDistance, 0, DD), smoothMs: ZD(OO.smoothMs, 0, FO)
              };
            default:
              return MO
          }
        }(OO);
        if (rO(DO, this.pending ? this.pending.settings : this.settings)) return;
        const MO = xM(this.settings, DO);
        if (void 0 !== DO.transition && !MO) return this.pending = {
          settings: DO,
          shot: "default" === DO.mode ? null : new XM(DO, this.qL, null)
        }, void this.fade.fadeOut(DO.transition);
        const TO = null !== this.pending;
        this.pending = null, !TO && MO || this.fade.fadeIn(vO), this.show(DO, !1)
      }
      show(OO, DO) {
        var MO, TO;
        if (rO(OO, this.settings)) return;
        const SO = !DO && xM(this.settings, OO);
        this.settings = OO;
        const HO = null !== this.blend && this.blend.elapsedMs > 0,
          IO = ED(this.hasOutput ? this.output : this.qL.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === OO.mode ? null : new XM(OO, this.qL, DO ? null : this.shot), SO) return;
        const uO = DO || !this.shot && !this.hasOutput ? 0 : null !== (MO = OO.blendInMs) && void 0 !== MO ? MO : 0;
        if (uO <= 0) return void(this.blend = null);
        const kO = (0, aD.r)(null !== (TO = OO.blendEasing) && void 0 !== TO ? TO : "easeInOut");
        this.blend = {
          from: IO,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: uO,
          easing: HO ? pM(kO) : kO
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
      update(OO, DO) {
        const MO = Number.isFinite(OO) && OO > 0 ? OO : 0;
        if (this.fade.advance(MO) && null !== this.pending) {
          const {
            settings: OO
          } = this.pending;
          this.pending = null, this.show(OO, !0)
        }
        this.loadingPositions.length = 0;
        const TO = this.pending;
        if (null !== TO && void 0 !== TO && TO.shot) {
          const OO = "path" === TO.settings.mode ? 0 : MO;
          this.noteLoadingPosition(TO.shot.update(OO, gD).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const SO = this.shot ? this.shot.update(MO, DO) : this.qL.getDefaultPose();
        this.shot && this.noteLoadingPosition(SO.position);
        const HO = this.blend;
        if (!HO) return this.writeOutput(SO);
        HO.elapsedMs += MO;
        const IO = Math.min(1, HO.elapsedMs / HO.durationMs);
        if (HO.headingDelta = Number.isFinite(HO.headingDelta) ? (0, NO.y)(HO.headingDelta, SO.heading - HO.from.heading) : (0, NO.x)(HO.from.heading, SO.heading), function(OO, DO, MO, TO, SO) {
            for (let HO = 0; HO < 3; HO++) SO.position[HO] = OO.position[HO] + (DO.position[HO] - OO.position[HO]) * TO;
            SO.heading = (0, NO.t)(OO.heading + MO * TO), SO.pitch = OO.pitch + (DO.pitch - OO.pitch) * TO, SO.fov = OO.fov + (DO.fov - OO.fov) * TO
          }(HO.from, SO, HO.headingDelta, (0, aD.q)(IO, HO.easing), this.mixed), IO >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else HO.fromScripted && this.noteLoadingPosition(HO.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(OO) {
        if (OO.every(Number.isFinite)) {
          const DO = this.loadingPositions;
          DO.push(zD(OO, this.loadingSlots[DO.length]))
        }
      }
      writeOutput(OO) {
        const DO = this.output;
        xD(OO) ? ED(OO, DO) : this.hasOutput || ED(this.qL.getDefaultPose(), DO), DO.pitch = (0, NO.i)(DO.pitch);
        const MO = this.qL.getDefaultFov(),
          TO = Number.isFinite(MO) && MO > 0 && MO < 180,
          SO = TO ? Math.min(JO, MO) : JO,
          HO = TO ? Math.max(BO, MO) : BO;
        return DO.fov = Number.isFinite(DO.fov) ? Math.min(HO, Math.max(SO, DO.fov)) : HO, this.hasOutput = !0, DO
      }
    }
    var CM = MO(43816),
      ZM = MO(4209);

    function KM(OO) {
      if (!AD(OO)) return null;
      const DO = Number(OO);
      return (0 | DO) === DO ? DO : null
    }
    class UM {
      constructor(OO) {
        this.api = OO, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.OT = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = PO.Tc, this.localName = String(PO.Tc)
      }
      readView() {
        this.defaultPoseRead = !1, this.OT = null;
        const OO = this.api.queries.directorView() >= PO.rb.BYTES ? this.api.scratchData(PO.rb.BYTES, "the director's view") : null;
        null !== OO && (this.defaultFov = (0, fO.B)(PO.rb.fov(OO, 0)), this.baseFov = (0, fO.B)(PO.rb.baseFov(OO, 0)), this.aspect = PO.rb.aspect(OO, 0), this.bodyHeading = PO.rb.bodyHeading(OO, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(OO) {
        this.viewHeading = OO
      }
      get localPlayerId() {
        const OO = PO.q.localId(this.api.apiView, 0);
        return OO !== this.localId && (this.localId = OO, this.localName = String(OO)), this.localName
      }
      getEntityPosition(OO) {
        return this.readEntity(OO) ? this.entityFeet : null
      }
      getEntityAimPoint(OO) {
        return this.readEntity(OO) ? this.entityAim : null
      }
      getEntityHeading(OO) {
        const DO = KM(OO);
        if (null === DO) return null;
        const MO = PO.q.localId(this.api.apiView, 0);
        return DO === MO && MO !== PO.Tc ? this.viewHeading : this.readEntity(OO) ? this.entityHeading : null
      }
      getEntityPitch(OO) {
        return this.readEntity(OO) ? this.entityPitch : null
      }
      getEntityLookHeading(OO) {
        return this.readEntity(OO) ? this.entityLookHeading : null
      }
      raycastTerrain(OO, DO, MO) {
        const TO = this.api.queries.cameraSweep(OO[0], OO[1], OO[2], DO[0], DO[1], DO[2], MO);
        return TO < MO - 1e-6 ? TO : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const OO = this.defaultPose;
        OO.fov = this.defaultFov;
        const DO = this.api.queries.directorDefaultPose() >= PO.ib.BYTES ? this.api.scratchData(PO.ib.BYTES, "the director's default pose") : null;
        if (null === DO) return OO;
        for (let MO = 0; MO < 3; MO++) OO.position[MO] = PO.ib.eye(DO, 0, MO);
        return OO.heading = PO.ib.heading(DO, 0), OO.pitch = PO.ib.pitch(DO, 0), OO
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
      readEntity(OO) {
        const DO = KM(OO);
        if (null === DO) return !1;
        if (DO === this.OT) return this.entityLive;
        this.OT = DO;
        const MO = this.api.queries.directorEntity(DO) >= PO.kb.BYTES ? this.api.scratchData(PO.kb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== MO, null === MO) return !1;
        for (let HO = 0; HO < 3; HO++) this.entityFeet[HO] = PO.kb.feet(MO, 0, HO), this.entityAim[HO] = this.entityFeet[HO];
        this.entityAim[1] += PO.kb.eyeHeight(MO, 0), this.entityHeading = PO.kb.heading(MO, 0);
        const TO = PO.kb.pitch(MO, 0);
        this.entityPitch = Number.isNaN(TO) ? null : TO;
        const SO = PO.kb.lookHeading(MO, 0);
        return this.entityLookHeading = Number.isNaN(SO) ? null : SO, !0
      }
    }
    const sM = {
        mode: "default"
      },
      AM = {
        show: () => {},
        clear: () => {}
      };

    function RM() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class jM {
      constructor(OO) {
        this.options = OO, this.qL = void 0, this.director = void 0, this.latest = sM, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          mY: 0,
          FY: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = PO.gb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Qz = new Int32Array(3 * PO.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * PO.Rd), this.qL = new UM(OO.api), this.director = new wM(this.qL)
      }
      settingsChanged(OO) {
        let DO = sM;
        if (OO.length > 0) try {
          DO = (0, CM.d)(OO)
        } catch {}
        this.latest = DO, this.pending = DO
      }
      call(OO, DO, MO, TO, SO, HO) {
        var IO, uO;
        this.holding = !1;
        const kO = this.answeredPose && 0 === (TO & PO.nb.Held);
        let aO;
        try {
          aO = this.answer(OO, DO, MO, TO, SO, HO), this.threw = !1
        } catch (QO) {
          this.options.reportError(QO);
          aO = !this.threw && this.answeredPose && !kO ? this.sendLastPose() : PO.gb.None, this.threw = !0
        }
        return this.answeredPose = aO !== PO.gb.None, this.holding = this.answeredPose && !kO, null === (IO = (uO = this.options).showFacing) || void 0 === IO || IO.call(uO, this.holding ? this.facing : null), aO
      }
      holdsView() {
        return this.holding
      }
      answer(OO, DO, MO, TO, SO, HO) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          qL: IO
        } = this;
        IO.readView();
        if (0 !== (TO & PO.nb.Held) || IO.setViewHeading((0, NO.t)(IO.bodyHeading)), void 0 !== this.pending) {
          const OO = this.pending;
          this.pending = void 0, this.director.setSettings(OO), this.syncShownSettings()
        }
        this.readLook((0, ZM.e)(DO), (0, ZM.e)(MO), TO, (0, ZM.e)(SO), (0, ZM.e)(HO));
        const uO = this.director.update(OO / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !uO) return PO.gb.None;
        const kO = this.lastPose;
        return zD(uO.position, kO.position), kO.heading = (0, NO.t)(uO.heading), kO.pitch = (0, NO.i)(uO.pitch), kO.fovRadians = (0, fO.j)(uO.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return PO.gb.Pose;
        switch (this.facing) {
          case "camera":
            return PO.gb.FaceCamera;
          case "cursor":
            return PO.gb.FaceCursor;
          default:
            return PO.gb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: OO,
          heading: DO,
          pitch: MO,
          fovRadians: TO
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(OO[0], OO[1], OO[2], DO, MO, TO) ? PO.gb.None : this.lastAnswer
      }
      afterFrame(OO) {
        OO ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = sM, this.idle()
      }
      restart() {
        const OO = this.holding;
        this.idle(), this.holding = OO
      }
      idle() {
        var OO, DO;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new wM(this.qL), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (OO = (DO = this.options).showFacing) || void 0 === OO || OO.call(DO, null), this.setCentres(0)
      }
      syncShownSettings() {
        const OO = this.director.getSettings();
        if (OO === this.shownSettings) return;
        this.shownSettings = OO;
        const DO = function(OO) {
          var DO;
          const MO = "default" === OO.mode ? "movement" : null !== (DO = OO.playerFacing) && void 0 !== DO ? DO : "movement";
          return "cursor" === MO ? {
            facing: MO,
            mouseTurns: null
          } : {
            facing: MO,
            mouseTurns: "default" !== OO.mode && void 0 !== OO.playerLook ? "look" : "view"
          }
        }(OO);
        this.facing = DO.facing, this.mouseTurns = DO.mouseTurns
      }
      readLook(OO, DO, MO, TO, SO) {
        const HO = this.look;
        (0, dD.h)(HO);
        const IO = 0 !== (MO & PO.nb.LookPointed);
        if (null === this.mouseTurns && !IO) return HO.mY = 0, HO.FY = 0, void(HO.pointedAt = void 0);
        let uO;
        IO && (this.pointedAt.heading = TO, this.pointedAt.pitch = SO, uO = this.pointedAt);
        const {
          qL: kO
        } = this;
        kO.setViewHeading(function(OO, DO, MO, TO, SO, HO) {
          return HO.mY = 0, HO.FY = 0, HO.pointedAt = void 0, void 0 !== TO ? SO ? (HO.pointedAt = TO, OO) : (0, NO.t)(TO.heading) : SO ? (HO.mY = DO, HO.FY = MO, OO) : (0, NO.t)(OO + DO)
        }(kO.getViewHeading(), OO, DO, uO, "look" === this.mouseTurns, HO))
      }
      writeCentres(OO) {
        const DO = this.next,
          MO = Math.min(OO.length, PO.Rd);
        for (let TO = 0; TO < MO; TO++)
          for (let MO = 0; MO < 3; MO++) DO[3 * TO + MO] = Math.floor(OO[TO][MO] / PO.A);
        this.setCentres(MO)
      }
      setCentres(OO) {
        const {
          Qz: DO,
          next: MO
        } = this;
        let TO = OO === this.centresLen;
        for (let SO = 0; TO && SO < 3 * OO; SO++) TO = DO[SO] === MO[SO];
        TO || (DO.fill(0), DO.set(MO.subarray(0, 3 * OO)), this.centresLen = OO, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const OO = this.options.cmd();
        null !== OO && (0, PO.Nf)(OO, 0, this.Qz, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = (MO = this.options).screen) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : AM
      }
      hidden() {
        var OO;
        return (null !== (OO = this.options.isPageHidden) && void 0 !== OO ? OO : RM)()
      }
      now() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = (MO = this.options).now) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : performance.now()
      }
    }
    var eM = MO(861);
    var yM = MO(41504);
    const iM = PO.A * PO.A * PO.A,
      YM = Math.log2(PO.A),
      WM = PO.A - 1,
      fM = 65535,
      NM = PO.L.BYTES / 4,
      lM = new Uint16Array(iM);

    function dM(OO, DO, MO) {
      return OO * PO.A * PO.A + DO * PO.A + MO
    }
    class qM {
      constructor(OO) {
        this.chunk = OO
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(OO, DO, MO) {
        return dM(OO, DO, MO)
      }
    }
    class hM {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class rM {
      constructor(OO, DO, MO, TO) {
        this.table = OO, this.slot = DO, this.generation = MO, this.epoch = TO, this.wg = new qM(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = lM, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get ADO() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get iP() {
        const OO = this.gameVoxels(),
          DO = this.layers ??= new Uint16Array(PO.A);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let MO = 0; 0 !== this.staleLayers; MO++) {
          const TO = 1 << MO;
          0 !== (this.staleLayers & TO) && (this.staleLayers &= ~TO, DO[MO] = cM(OO, MO))
        }
        return DO
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const OO = this.voxelData(),
          DO = this.writes;
        if (null === DO || 0 === DO.ids.size) return OO;
        if (DO.from !== OO) {
          const MO = DO.patched ??= new Uint16Array(iM);
          MO.set(OO);
          for (const [OO, TO] of DO.ids) MO[OO] = TO;
          DO.from = OO
        }
        return DO.patched
      }
      written(OO) {
        var DO;
        return null === (DO = this.writes) || void 0 === DO ? void 0 : DO.ids.get(OO)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(OO, DO, MO) {
        const TO = this.writes ??= new hM;
        TO.ids.set(OO, DO), MO && TO.cleared.add(OO), null !== TO.from && (TO.patched[OO] = DO);
        const SO = 1 << (OO >> YM & WM);
        TO.layers |= SO, this.staleLayers |= SO, this.writeCount++
      }
      clearWrites() {
        const OO = this.writes;
        null !== OO && (this.staleLayers |= OO.layers, OO.ids.clear(), OO.cleared.clear(), OO.layers = 0, OO.from = null)
      }
      dataCleared(OO) {
        var DO;
        return !0 === (null === (DO = this.writes) || void 0 === DO ? void 0 : DO.cleared.has(OO))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const OO = this.table.slotWords(),
          DO = this.slot * NM;
        if (this.epoch !== this.table.epoch || DO + NM > OO.length || 0 === OO[DO + 3] || OO[DO + 2] !== this.generation) return this.data = lM, this.dataPtr = 0, lM;
        this.version = OO[DO + 1];
        const MO = OO[DO + 0],
          TO = OO.buffer;
        return MO === this.dataPtr && TO === this.dataBuffer || (this.dataPtr = MO, this.dataBuffer = TO, this.data = this.table.voxelsAt(TO, MO)), this.data
      }
    }

    function cM(OO, DO) {
      const MO = OO[DO * PO.A];
      for (let TO = 0; TO < PO.A; TO++) {
        const SO = dM(TO, DO, 0);
        for (let DO = 0; DO < PO.A; DO++)
          if (OO[SO + DO] !== MO) return fM
      }
      return MO
    }
    const JM = new Uint32Array(0);

    function BM(OO, DO, MO) {
      return dM(OO & WM, DO & WM, MO & WM)
    }
    class mM {
      constructor(OO, DO) {
        this.memory = OO, this.apiView = DO, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = JM, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = JM, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(OO, DO, MO, TO, SO, HO) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, HO === PO.P.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (HO !== PO.P.Stored && HO !== PO.P.Unloaded) throw new EO.d(`ChunkSlot flags ${HO}`);
        const IO = (0, yM.c)(OO, DO, MO);
        if (IO < 0) return;
        if (HO === PO.P.Unloaded) return void this.chunks.delete(IO);
        const uO = this.chunks.get(IO);
        (null === uO || void 0 === uO ? void 0 : uO.slot) === TO && uO.generation === SO || this.chunks.set(IO, new rM(this, TO, SO, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const OO = this.apiView(),
          DO = PO.q.chunkSlotsPtr(OO, 0),
          MO = PO.q.chunkSlotsLen(OO, 0);
        DO === this.slotsPtr && MO === this.slotsLen || (this.slotsPtr = DO, this.slotsLen = MO, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const OO = this.apiView(),
          DO = PO.q.walkThroughPtr(OO, 0),
          MO = PO.q.walkThroughLen(OO, 0);
        DO === this.walkPtr && MO === this.walkLen || (this.walkPtr = DO, this.walkLen = MO, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const OO of this.written) OO.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const OO = this.memory().buffer;
        var DO;
        OO !== this.slotsBuffer && (this.slotsBuffer = OO, this.slots = null !== (DO = (0, EO.r)(Uint32Array, OO, this.slotsPtr, this.slotsLen * NM, "the chunk directory")) && void 0 !== DO ? DO : JM);
        return this.slots
      }
      voxelsAt(OO, DO) {
        try {
          var MO;
          return null !== (MO = (0, EO.r)(Uint16Array, OO, DO, iM, "a chunk's voxels")) && void 0 !== MO ? MO : lM
        } catch (TO) {
          if (!(TO instanceof EO.d)) throw TO;
          return this.corruption ??= TO, lM
        }
      }
      chunk(OO, DO, MO) {
        var TO;
        return null !== (TO = this.chunks.get((0, yM.c)(OO, DO, MO))) && void 0 !== TO ? TO : null
      }
      isLoaded(OO, DO, MO) {
        return void 0 !== this.chunkAt(Math.floor(OO), Math.floor(DO), Math.floor(MO))
      }
      dQ(OO, DO, MO) {
        var TO;
        const SO = Math.floor(OO),
          HO = Math.floor(DO),
          IO = Math.floor(MO),
          uO = this.chunkAt(SO, HO, IO);
        if (!uO) return 0;
        const kO = BM(SO, HO, IO);
        return null !== (TO = uO.written(kO)) && void 0 !== TO ? TO : uO.voxelData()[kO]
      }
      setOverlay(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const HO = this.chunkAt(OO, DO, MO);
        return !!HO && (HO.hasWrites() || this.written.push(HO), HO.write(BM(OO, DO, MO), TO, SO), !0)
      }
      version(OO, DO, MO) {
        var TO, SO;
        return null !== (TO = null === (SO = this.chunks.get((0, yM.c)(OO, DO, MO))) || void 0 === SO ? void 0 : SO.ADO) && void 0 !== TO ? TO : null
      }
      scan(OO, DO, MO, TO, SO, HO, IO, uO) {
        const kO = PO.A;
        let aO = 0;
        for (let QO = Math.floor(DO / kO); QO * kO < SO; QO++) {
          const LO = QO * kO,
            gO = Math.min(SO - LO, kO);
          for (let SO = Math.floor(OO / kO); SO * kO < TO; SO++) {
            const zO = SO * kO,
              EO = Math.min(TO - zO, kO);
            for (let TO = Math.floor(MO / kO); TO * kO < HO; TO++) {
              const PO = this.chunks.get((0, yM.c)(SO, QO, TO));
              if (!PO) continue;
              const xO = TO * kO,
                XO = Math.max(MO - xO, 0),
                pO = Math.min(HO - xO, kO),
                wO = PO.iP,
                CO = PO.gameVoxels();
              for (let MO = Math.max(DO - LO, 0); MO < gO; MO++) {
                const DO = wO[MO];
                if (DO === fM || 0 !== IO[DO]) {
                  aO++;
                  for (let DO = Math.max(OO - zO, 0); DO < EO; DO++) {
                    const OO = dM(DO, MO, 0);
                    for (let TO = XO; TO < pO; TO++) {
                      const SO = CO[OO + TO];
                      0 !== IO[SO] && uO.push(zO + DO, LO + MO, xO + TO, SO)
                    }
                  }
                }
              }
            }
          }
        }
        return aO
      }
      columnTops(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        ! function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
          const LO = eM.g.UL,
            gO = SO - MO;
          let zO = gO * (HO - TO);
          aO.fill(0, 0, zO);
          for (let EO = Math.floor((uO - 1) / LO);
            (EO + 1) * LO > IO; EO--) {
            const PO = EO * LO;
            for (let xO = Math.floor(MO / LO); xO * LO < SO; xO++) {
              const XO = xO * LO,
                pO = Math.max(MO - XO, 0),
                wO = Math.min(SO - XO, LO);
              for (let SO = Math.floor(TO / LO); SO * LO < HO; SO++) {
                const CO = OO(xO, EO, SO);
                if (!CO) continue;
                const ZO = SO * LO,
                  KO = Math.max(TO - ZO, 0),
                  UO = Math.min(HO - ZO, LO),
                  sO = CO.iP,
                  AO = CO.wg,
                  RO = AO.data;
                for (let OO = Math.min(uO - 1 - PO, LO - 1); OO >= Math.max(IO - PO, 0); OO--) {
                  const SO = sO[OO],
                    HO = SO === DO;
                  if (HO || 0 !== kO[SO]) {
                    for (let DO = pO; DO < wO; DO++)
                      for (let IO = KO; IO < UO; IO++) {
                        const uO = (ZO + IO - TO) * gO + XO + DO - MO;
                        if (0 !== aO[uO]) continue;
                        const LO = HO ? RO[AO.index(DO, OO, IO)] : SO;
                        0 !== kO[LO] && (aO[uO] = LO, QO[uO] = PO + OO, zO--)
                      }
                    if (0 === zO) return
                  }
                }
              }
            }
          }
        }(((OO, DO, MO) => {
          var TO;
          return null !== (TO = this.chunks.get((0, yM.c)(OO, DO, MO))) && void 0 !== TO ? TO : null
        }), fM, OO, DO, MO, TO, SO, HO, IO, uO, kO)
      }
      dataCleared(OO, DO, MO) {
        var TO;
        const SO = Math.floor(OO),
          HO = Math.floor(DO),
          IO = Math.floor(MO);
        return !0 === (null === (TO = this.chunkAt(SO, HO, IO)) || void 0 === TO ? void 0 : TO.dataCleared(BM(SO, HO, IO)))
      }
      isWalkThrough(OO) {
        if (!Number.isInteger(OO) || OO < 0 || OO > 65535) return !1;
        const DO = this.walkWords(),
          MO = OO >>> 5;
        return MO < DO.length && 1 === (DO[MO] >>> (31 & OO) & 1)
      }
      walkWords() {
        const OO = this.memory().buffer;
        var DO;
        OO !== this.walkBuffer && (this.walkBuffer = OO, this.walk = null !== (DO = (0, EO.r)(Uint32Array, OO, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== DO ? DO : JM);
        return this.walk
      }
      chunkAt(OO, DO, MO) {
        if ((0 | OO) !== OO || (0 | DO) !== DO || (0 | MO) !== MO) return;
        const TO = (0, yM.c)(OO >> YM, DO >> YM, MO >> YM);
        return TO !== this.lastKey && (this.lastKey = TO, this.lastChunk = this.chunks.get(TO)), this.lastChunk
      }
    }
    var FM = MO(46434),
      tM = MO(45267),
      oM = MO(45423),
      vM = MO(38582),
      VM = MO(13),
      bM = MO(46437),
      GM = MO(42088),
      nM = MO(38897),
      OT = MO(46444);
    const DT = {
        now: () => performance.now(),
        after: (OO, DO) => {
          const MO = setTimeout(DO, OO);
          return () => {
            clearTimeout(MO)
          }
        }
      },
      MT = OT.g / OT.m * 1e3 + 200;
    class TT {
      constructor(OO, DO, MO) {
        this.send = OO, this.isSuspended = DO, this.clock = MO, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(OO, DO) {
        const MO = (0, OT.p)(OO, DO);
        null !== MO && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(OO)}: 100 are already waiting to be sent`) : (this.held.push({
          message: MO,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(MO))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < OT.g || this.clock.now() - this.sentAt[0] >= MT
      }
      sendNow(OO) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > OT.g && this.sentAt.shift(), this.send(OO)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= OT.j) return;
        const OO = this.held.map((OO => {
          let {
            message: DO
          } = OO;
          return DO.gQ
        }));
        this.held.length = 0, console.warn(`Dropping ${OO.length} game messages, the oldest held over ${OT.j} ms: ${JSON.stringify(OO)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const OO = this.isSuspended() ? 250 : this.sentAt[0] + MT - this.clock.now();
        this.cancelFlush = this.clock.after(OO, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const OO = this.held[0];
            this.held.shift(), this.sendNow(OO.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var ST = MO(4294),
      HT = MO.n(ST);
    const IT = [1, 1, 1];

    function uT(OO) {
      if (!OO) return [...IT];
      try {
        const [DO, MO, TO] = HT()(OO).rgb().array();
        return [DO / 255, MO / 255, TO / 255]
      } catch (DO) {
        return console.warn(`Invalid groundArrowPath colour "${OO}":`, DO), [...IT]
      }
    }
    var kT = MO(38579),
      aT = MO(38565);
    const QT = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      LT = [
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
      gT = LT.map((OO => {
        let [DO] = OO;
        return DO
      })),
      zT = Uint8Array.from(LT, (OO => {
        let [, DO] = OO;
        return DO
      })),
      ET = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      PT = 8,
      xT = [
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
    var XT = MO(13258),
      pT = MO(38543),
      wT = MO(1687),
      CT = MO(38572);
    const ZT = "waterEnter",
      KT = "waterDive",
      UT = "waterSwim",
      sT = "waterUnder",
      AT = "waterMove",
      RT = "waterBubble",
      jT = [sT, AT],
      eT = [ZT, KT, UT, RT, ...jT];
    var yT = MO(38538),
      iT = MO(888);
    class YT {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iT.d;
        this.sound = OO, this.onError = DO, this.idle = MO, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = OO => {
          this.cancelIdle = null;
          try {
            if (OO.timeRemaining() >= 1) {
              let OO = this.queue.shift();
              for (; void 0 !== OO && !this.load(OO);) OO = this.queue.shift()
            }
          } catch (DO) {
            this.onError(DO)
          } finally {
            this.schedule()
          }
        }
      }
      preload(OO) {
        const DO = [...OO].sort(((OO, DO) => OO - DO));
        for (const MO of DO) this.asked.has(MO) || (this.asked.add(MO), this.queue.push(MO));
        this.schedule()
      }
      cancel() {
        var OO;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(OO) {
        const DO = this.sound(OO, !1),
          MO = this.sound(OO, !0),
          [TO, SO] = "unloaded" === DO.state() && "unloaded" !== MO.state() ? [MO, DO] : [DO, MO],
          HO = this.gen,
          IO = () => {
            try {
              HO === this.gen && "unloaded" === SO.state() && SO.load()
            } catch (OO) {
              this.onError(OO)
            }
          },
          uO = TO.state();
        return "unloaded" === uO ? (TO.once("load", IO), TO.load(), !0) : "unloaded" === SO.state() && ("loading" === uO ? (TO.once("load", IO), !1) : (SO.load(), !0))
      }
    }
    var WT = MO(43978);

    function fT(OO) {
      var DO;
      const MO = function(OO) {
        let DO = 0,
          MO = gT.length;
        for (; DO < MO;) {
          const TO = DO + MO >>> 1;
          gT[TO] < OO ? DO = TO + 1 : MO = TO
        }
        return DO
      }(OO);
      if ("" === OO || null === (DO = gT[MO]) || void 0 === DO || !DO.startsWith(OO)) return null;
      if (gT[MO] === OO) return [MO, 1];
      let TO = MO + 1;
      for (; TO < gT.length && gT[TO].startsWith(OO);) TO++;
      return [MO, TO - MO]
    }

    function NT(OO) {
      let [DO, MO] = OO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === MO ? DO : DO + Math.floor(TO() * MO)
    }

    function lT(OO) {
      for (const DO of xT)
        if (DO[0] <= OO && OO < DO[0] + DO[1]) return DO;
      return null
    }

    function dT(OO) {
      const DO = [];
      for (const MO of OO) {
        const OO = fT(MO);
        if (null !== OO)
          for (let MO = OO[0]; MO < OO[0] + OO[1]; MO++) DO.push(MO)
      }
      return DO
    }

    function qT(OO) {
      const DO = [];
      for (let MO = 0; MO < zT.length; MO++) zT[MO] === OO && DO.push(MO);
      return DO
    }
    const hT = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      rT = eM.g.mg * eM.g.playerEyeToHeightRatio,
      cT = [0, 0, -1, 0, 1, 0],
      JT = QT.indexOf("note");

    function BT(OO) {
      return OO >= 0 ? Math.min(1, OO) : 0
    }
    class mT {
      constructor(OO, DO, MO, TO, SO) {
        this.group = OO, this.loudness = DO, this.startMs = MO, this.howl = TO, this.host = SO, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const OO = this.host.alive(this.id);
        return OO ? 1e3 * this.howl.duration(this.id) / OO.rate : 0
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
    class FT {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          TO = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = OO, this.listener = DO, this.now = MO, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new yT.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: OO => this.aliveVoice(OO),
          started: OO => this.started.has(OO),
          drop: OO => {
            var DO;
            null === (DO = this.live.get(OO)) || void 0 === DO || DO.howl.stop(OO), this.forget(OO)
          }
        }, this.handlers = {
          playSound: (OO, DO, MO, TO, SO, HO, IO, uO, kO) => {
            if (TO >= gT.length) return;
            const aO = 0 !== (SO & PO.fe.Loop);
            (0, wT.k)("audio") && gT[TO].startsWith("water") && (0, wT.f)("audio", `water: play ${gT[TO]} volume ${IO.toFixed(2)}${aO?" loop":""}${SO&PO.fe.TwoD?"":" spatial (not the local player's)"}`), SO & PO.fe.TwoD ? this.start(TO, !1, IO, HO, uO, aO, lT(TO)) : this.startSpatial(TO, IO, HO, uO, aO, OO, DO, MO, kO, this.earDistSq(OO, DO, MO), lT(TO))
          },
          soundPos: (OO, DO, MO, TO) => {
            const SO = this.core.get(TO);
            var HO;
            void 0 !== SO && (null === (HO = this.live.get(SO)) || void 0 === HO || HO.howl.pos(MO, DO, OO, SO))
          },
          soundSet: (OO, DO, MO, TO) => {
            const SO = this.core.get(OO),
              HO = void 0 === SO ? void 0 : this.live.get(SO);
            void 0 !== SO && HO && (this.setRel(SO, DO), HO.rate = MO, HO.howl.rate(MO, SO), HO.spatial && HO.howl.pannerAttr({
              refDistance: TO
            }, SO))
          },
          soundFade: (OO, DO, MO, TO) => {
            const SO = this.core.get(OO);
            void 0 !== SO && this.fade(SO, DO, MO, 0 !== (TO & PO.be.StopAfter))
          },
          soundStop: OO => {
            const DO = this.core.get(OO);
            var MO;
            void 0 !== DO && (null === (MO = this.live.get(DO)) || void 0 === MO || MO.howl.stop(DO), this.forget(DO))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new YT(((OO, DO) => this.howl(OO, DO)), (OO => {
          this.errors++, console.error("Audio preload failed", OO)
        }), TO)
      }
      preload(OO) {
        this.loader.preload(OO)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let OO = 0; OO < gT.length; OO++) {
          if (pT.c.has(QT[zT[OO]])) continue;
          const DO = [];
          for (const MO of [!1, !0]) {
            const TO = tT(OO, MO),
              SO = this.howls.get(TO);
            void 0 !== SO && "loading" !== SO.state() && DO.push({
              key: TO,
              howl: SO
            })
          }
          if (DO.some((OO => {
              let {
                howl: DO
              } = OO;
              return "loaded" === DO.state()
            })))
            for (const {
                key: OO,
                howl: MO
              }
              of DO) this.howls.delete(OO), "loaded" === MO.state() ? (0, XT.k)(MO) : MO.unload()
        }
      }
      onAudioEvent(OO, DO, MO, TO) {
        if (OO < PO.m.PlaySound || OO > PO.m.SoundReset) return !1;
        try {
          return (0, PO.pe)(OO, DO, MO, TO, this.handlers)
        } catch (SO) {
          return this.errors++, console.error("Audio event failed", SO), !0
        }
      }
      applyListener(OO) {
        const DO = 0 !== PO.s.underwater(OO, 0);
        DO !== this.underwater && (this.underwater = DO, this.listener.muffle(DO));
        const MO = 0 !== PO.s.waterNear(OO, 0);
        if (MO !== this.waterNear && (this.waterNear = MO, MO)) try {
          for (const OO of dT(jT)) {
            const DO = this.howl(OO, !1);
            "unloaded" === DO.state() && DO.load()
          }
        } catch (HO) {
          this.errors++, console.error("Audio preload failed", HO)
        }
        const TO = this.nextPose;
        for (let IO = 0; IO < 3; IO++) TO[2 - IO] = PO.s.listener(OO, 0, IO), TO[5 - IO] = PO.s.forward(OO, 0, IO), TO[8 - IO] = PO.s.up(OO, 0, IO);
        0 === TO[3] && 0 === TO[4] && 0 === TO[5] && TO.set(this.posed ? this.pose.subarray(3) : cT, 3);
        for (let IO = 0; IO < 9; IO++)
          if (!Number.isFinite(TO[IO])) return;
        const SO = this.pose;
        if (this.posed) {
          let OO = !0;
          for (let DO = 0; DO < 9 && OO; DO++) OO = TO[DO] === SO[DO];
          if (OO) return
        }
        this.listener.apply(TO) && (SO.set(TO), this.posed = !0)
      }
      playGame(OO, DO, MO, TO, SO, HO, IO) {
        const uO = fT(OO);
        if (null === uO) return WT.e;
        const kO = NT(uO),
          aO = uO[1] > 1 ? uO : null;
        if (!MO) {
          const {
            howl: OO,
            id: MO
          } = this.start(kO, !1, DO, 0, 1, IO, aO);
          return this.gameSound(OO, MO, !1)
        }
        const QO = MO[0],
          LO = MO[1] + rT,
          gO = MO[2];
        if (!Number.isFinite(QO) || !Number.isFinite(LO) || !Number.isFinite(gO)) return WT.e;
        let zO;
        if (TO) {
          const OO = QO - TO[0],
            DO = LO - TO[1],
            MO = gO - TO[2];
          if (zO = OO * OO + DO * DO + MO * MO, zO > SO * SO) return WT.e
        } else zO = this.earDistSq(QO, LO, gO);
        const EO = this.startSpatial(kO, DO, 0, 1, IO, QO, LO, gO, HO, zO, aO);
        return EO ? this.gameSound(EO.howl, EO.id, !0) : WT.e
      }
      setMaster(OO, DO) {
        this.level = BT(OO);
        const MO = DO ? this.level : 0;
        if (MO !== this.master) {
          this.master = MO;
          for (const [OO, DO] of this.live) DO.fadeMs = 0, DO.gain = DO.rel * this.master, (0, XT.h)(DO.howl, DO.gain, OO)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const DO of [...this.core.values()]) {
          var OO;
          null === (OO = this.live.get(DO)) || void 0 === OO || OO.howl.stop(DO)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [OO, DO] of [...this.live]) DO.howl.stop(OO), this.forget(OO);
        this.core.clear()
      }
      gameSound(OO, DO, MO) {
        const TO = {
          stop: () => (this.live.has(DO) && OO.stop(DO), TO),
          fade: (OO, MO, SO) => {
            var HO, IO;
            const uO = this.level > 0 ? MO / this.level : MO > 0 && null !== (HO = null === (IO = this.live.get(DO)) || void 0 === IO ? void 0 : IO.rel) && void 0 !== HO ? HO : 0;
            return this.fade(DO, uO, SO, !1), TO
          },
          rate: MO => {
            const SO = this.live.get(DO);
            return SO && (SO.rate = function(OO) {
              return OO > 0 && OO < 1 / 0 ? OO : 1
            }(MO), OO.rate(SO.rate, DO)), TO
          },
          getVolume: () => {
            var OO, MO;
            return (null !== (OO = null === (MO = this.live.get(DO)) || void 0 === MO ? void 0 : MO.rel) && void 0 !== OO ? OO : 0) * this.level
          },
          getRelativeVolume: () => {
            var OO, MO;
            return null !== (OO = null === (MO = this.live.get(DO)) || void 0 === MO ? void 0 : MO.rel) && void 0 !== OO ? OO : 0
          },
          setRelativeVolume: OO => (this.setRel(DO, OO), TO),
          setPannerAttr: SO => {
            if (MO && this.live.has(DO)) {
              const MO = {
                ...hT,
                refDistance: vM.h
              };
              for (const [OO, DO] of Object.entries(SO)) "number" !== typeof DO && "string" !== typeof DO || (MO[OO] = DO);
              OO.pannerAttr({
                coneOuterAngle: MO.coneOuterAngle
              }, DO), OO.pannerAttr(MO, DO)
            }
            return TO
          },
          setPosition: SO => (MO && this.live.has(DO) && Number.isFinite(SO[0] + SO[1] + SO[2]) && OO.pos(SO[2], SO[1], SO[0], DO), TO),
          setMuffle: MO => (this.live.has(DO) && this.listener.muffleSound(OO, DO, MO), TO)
        };
        return TO
      }
      startSpatial(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
        const LO = this.howl(OO, !0);
        let gO = null;
        if (!SO) {
          if (this.failed.has(LO)) return null;
          const MO = zT[OO] === JT ? null : (0, yT.j)(gT[OO]),
            TO = (0, yT.g)(BT(DO), Math.sqrt(aO), kO);
          if (gO = new mT(MO, TO, this.now(), LO, this.voiceHost), !this.voices.admit(gO)) return null
        }
        this.loadOnFirstPlay(LO, QO, !0);
        const zO = function(OO, DO, MO, TO, SO) {
          if ("loaded" !== OO.state() || 0 !== OO._queue.length || !Number.isFinite(DO + MO + TO)) return SO();
          OO._pos = [TO, MO, DO];
          try {
            return SO()
          } finally {
            OO._pos = null
          }
        }(LO, HO, IO, uO, (() => this.start(OO, !0, DO, MO, TO, SO, QO)));
        return gO && (gO.id = zO.id, gO.direct = "loaded" === LO.state() && !LO._playLock), LO.pannerAttr({
          coneOuterAngle: 360
        }, zO.id), LO.pannerAttr({
          ...hT,
          refDistance: kO
        }, zO.id), LO.pos(uO, IO, HO, zO.id), !SO && this.posed && (0, CT.j)() && (0, CT.f)(QT[zT[OO]], gT[OO], HO - this.pose[2], uO - this.pose[0]), zO
      }
      aliveVoice(OO) {
        const DO = this.live.get(OO);
        if (!DO) return;
        const MO = DO.howl._soundById(OO);
        if (MO && !MO._ended) return DO;
        this.forget(OO)
      }
      earDistSq(OO, DO, MO) {
        if (!this.posed) return 0;
        const TO = OO - this.pose[2],
          SO = DO - this.pose[1],
          HO = MO - this.pose[0];
        return TO * TO + SO * SO + HO * HO
      }
      start(OO, DO, MO, TO, SO, HO, IO) {
        const uO = BT(MO),
          kO = this.howl(OO, DO);
        this.loadOnFirstPlay(kO, IO, DO);
        const aO = kO.play(XT.e),
          QO = uO * this.master;
        return (0, XT.h)(kO, QO, aO), this.live.set(aO, {
          howl: kO,
          rel: uO,
          gain: QO,
          fadeFrom: QO,
          fadeAt: 0,
          fadeMs: 0,
          rate: SO,
          handle: TO,
          spatial: DO,
          stopTimer: void 0
        }), 0 !== TO && this.core.set(TO, aO), 1 !== SO && kO.rate(SO, aO), HO && kO.loop(!0, aO), {
          howl: kO,
          id: aO
        }
      }
      loadOnFirstPlay(OO, DO, MO) {
        "unloaded" === OO.state() && (OO.load(), null !== DO && this.loadPick(DO, MO))
      }
      loadPick(OO, DO) {
        let [MO, TO] = OO;
        for (let HO = MO; HO < MO + TO; HO++) {
          var SO;
          const OO = this.howl(HO, DO);
          "unloaded" === OO.state() && "loading" !== (null === (SO = this.howls.get(tT(HO, !DO))) || void 0 === SO ? void 0 : SO.state()) && OO.load()
        }
      }
      howl(OO, DO) {
        const MO = tT(OO, DO);
        let TO = this.howls.get(MO);
        if (!TO) {
          const SO = this.createHowl(gT[OO], DO);
          SO.on("end", (OO => {
            SO.loop(OO) || this.forget(OO)
          })), SO.on("stop", (OO => {
            this.forget(OO)
          })), SO.on("play", (OO => {
            this.live.has(OO) && this.started.add(OO)
          })), SO.on("loaderror", (OO => {
            if ("loaded" !== SO.state()) {
              this.failed.add(SO);
              for (const [OO, DO] of this.live) DO.howl === SO && this.forget(OO)
            } else "number" === typeof OO && this.forget(OO)
          })), this.howls.set(MO, SO), TO = SO
        }
        return TO
      }
      setRel(OO, DO) {
        const MO = this.live.get(OO);
        MO && (oT(MO), MO.fadeMs = 0, MO.rel = BT(DO), MO.gain = MO.rel * this.master, (0, XT.h)(MO.howl, MO.gain, OO))
      }
      fade(OO, DO, MO, TO) {
        const SO = this.live.get(OO);
        if (!SO) return;
        oT(SO);
        const {
          howl: HO
        } = SO, IO = this.gainNow(SO);
        SO.rel = BT(DO), SO.gain = SO.rel * this.master;
        const uO = MO > 0 ? Math.min(MO, 65535) : 0,
          kO = "loaded" !== HO.state() || HO._playLock,
          aO = 0 === uO || IO === SO.gain || kO && HO._queue.some((OO => "fade" === OO.event));
        SO.fadeMs = aO ? 0 : uO, aO ? (0, XT.h)(HO, SO.gain, OO) : (SO.fadeFrom = IO, SO.fadeAt = this.now(), HO.fade(IO, SO.gain, uO, OO)), TO && (aO ? HO.stop(OO) : SO.stopTimer = setTimeout((() => {
          SO.stopTimer = void 0, HO.stop(OO)
        }), uO))
      }
      gainNow(OO) {
        if (OO.fadeMs > 0) {
          const DO = (this.now() - OO.fadeAt) / OO.fadeMs;
          if (DO < 1) return OO.fadeFrom + (OO.gain - OO.fadeFrom) * Math.max(0, DO);
          OO.fadeMs = 0
        }
        return OO.gain
      }
      forget(OO) {
        this.started.delete(OO);
        const DO = this.live.get(OO);
        DO && (oT(DO), this.live.delete(OO), 0 !== DO.handle && this.core.get(DO.handle) === OO && this.core.delete(DO.handle))
      }
    }

    function tT(OO, DO) {
      return 2 * OO + (DO ? 1 : 0)
    }

    function oT(OO) {
      void 0 !== OO.stopTimer && (clearTimeout(OO.stopTimer), OO.stopTimer = void 0)
    }
    var vT = MO(43800);

    function VT(OO, DO) {
      return DO.set(OO), DO
    }
    class bT {
      constructor(OO, DO, MO, TO) {
        this.key = OO, this.model = DO, this.host = TO, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.uB = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Vg = !1, this.capacity = Math.max(1, Math.ceil(MO)), this.records = new Float32Array(this.capacity * FM.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * PO.mc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(TO.cmd())
      }
      setOrigin(OO, DO, MO) {
        this.origin[0] = OO, this.origin[1] = DO, this.origin[2] = MO
      }
      markDirty(OO) {
        !this.Vg && OO >= 0 && OO < this.capacity && OO < PO.mc.Max && this.Fy(OO, OO + 1)
      }
      commit(OO) {
        if (this.Vg) return;
        (OO = Math.min(Math.max(Math.floor(OO), 0), this.capacity, PO.mc.Max)) > this.count && this.Fy(this.count, OO), this.count = OO;
        const {
          origin: DO,
          sentOrigin: MO,
          dirtyList: TO
        } = this, SO = this.uB !== OO, HO = MO[0] !== DO[0] || MO[1] !== DO[1] || MO[2] !== DO[2];
        if (0 === TO.length && !SO && !HO) return;
        const IO = this.host.cmd();
        if (!IO || !this.make(IO)) return;
        const uO = TO.length,
          {
            records: kO,
            tailView: aO
          } = this;
        for (let QO = 0; QO < uO; QO++) {
          const OO = TO[QO],
            DO = OO * FM.e,
            MO = QO * PO.mc.Bytes,
            SO = 0 !== kO[DO + FM.f] ? PO.mc.Hidden : 0;
          aO.setUint32(MO, (OO | SO) >>> 0, !0), aO.setFloat32(MO + 4, kO[DO], !0), aO.setFloat32(MO + 8, kO[DO + 1], !0), aO.setFloat32(MO + 12, kO[DO + 2], !0)
        }
        if ((0, PO.Ye)(IO, 0, this.key, OO, DO, uO, this.tailOf(uO))) {
          for (let OO = 0; OO < uO; OO++) this.isDirty[TO[OO]] = 0;
          TO.length = 0, this.uB = OO, MO[0] = DO[0], MO[1] = DO[1], MO[2] = DO[2]
        }
      }
      grow(OO) {
        (OO = Math.ceil(OO)) <= this.capacity || this.Vg || (this.records = VT(this.records, new Float32Array(OO * FM.e)), this.isDirty = VT(this.isDirty, new Uint8Array(OO)), this.tail = new Uint8Array(OO * PO.mc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = OO)
      }
      dispose() {
        this.Vg || (this.Vg = !0, this.host.Vg(this, this.made ? this.key : null))
      }
      make(OO) {
        if (!this.made && OO) {
          const {
            item: DO,
            scale: MO,
            yaw: TO
          } = this.model;
          this.made = (0, PO.af)(OO, 0, this.key, DO, MO, TO)
        }
        return this.made
      }
      tailOf(OO) {
        const DO = OO * PO.mc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === DO || (this.tailCut = this.tail.subarray(0, DO)), this.tailCut
      }
      Fy(OO, DO) {
        const {
          dirtyList: MO,
          isDirty: TO
        } = this;
        for (let SO = OO; SO < DO; SO++) 0 === TO[SO] && (TO[SO] = 1, MO.push(SO))
      }
    }
    var GT = MO(672),
      nT = MO(46452);
    const OS = new TextEncoder,
      DS = new Uint8Array(0),
      MS = [0, 0, 0];
    class TS {
      constructor(OO, DO) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: OO,
          serverId: DO,
          owes: OO => {
            this.owing.add(OO)
          },
          settled: (OO, DO) => {
            this.owing.delete(OO), DO && this.live.delete(OO)
          }
        }
      }
      create(OO, DO) {
        return MO = OO, GT.n.includes(MO) ? this.add({
          lifeform: LO.j.indexOf(OO)
        }, DO) : null;
        var MO
      }
      createCosmetic(OO, DO) {
        const MO = nT.COSMETIC_MODEL_KEYS.get(OO);
        return void 0 === MO ? null : this.add({
          attachment: MO
        }, DO)
      }
      add(OO, DO) {
        const MO = new SS(++this.keys, OO, DO, this.host);
        return this.live.add(MO), MO
      }
      disposeAll() {
        for (const OO of [...this.live]) OO.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const OO = this.host.cmd();
        for (const DO of this.owing)
          if (!DO.sync(OO)) return
      }
    }
    class SS {
      constructor(OO, DO, MO, TO) {
        this.key = OO, this.source = DO, this.scale = MO, this.host = TO, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = DS, this.perch = null, this.owed = 1, this.Vg = !1, this.sync()
      }
      setPose(OO, DO) {
        this.Vg || (this.feet[0] = OO[0], this.feet[1] = OO[1], this.feet[2] = OO[2], this.yaw = DO, this.owed |= 2, this.sync())
      }
      setVisible(OO) {
        this.Vg || OO === this.visible || (this.visible = OO, this.owed |= 4, this.sync())
      }
      setClip(OO) {
        this.Vg || OO === this.clip || (this.clip = OO, this.clipBytes = null === OO ? DS : OS.encode(OO), this.owed |= 16, this.sync())
      }
      setPerch(OO) {
        this.Vg || (this.perch = OO, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Vg || (this.Vg = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(OO) ? (this.host.settled(this, this.Vg), !0) : (this.host.owes(this), !1)
      }
      write(OO) {
        if (!OO) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, PO.ef)(OO, 0, this.key, this.source.lifeform, this.scale) : (0, PO.Fe)(OO, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: DO,
          perch: MO
        } = this, TO = (2 & DO ? PO.Mc.Pose : 0) | (4 & DO ? PO.Mc.Visible : 0) | (16 & DO ? PO.Mc.Clip : 0) | (32 & DO ? PO.Mc.Perch : 0);
        if (0 !== TO) {
          var SO, HO;
          if (!(0, PO.df)(OO, 0, this.key, TO, this.visible ? 1 : 0, MO ? 1 : 0, this.feet, this.yaw, MO ? this.host.serverId(MO.OT) : 0, null !== (SO = null === MO || void 0 === MO ? void 0 : MO.offset) && void 0 !== SO ? SO : MS, null !== (HO = null === MO || void 0 === MO ? void 0 : MO.yaw) && void 0 !== HO ? HO : 0, 16 & DO ? this.clipBytes : DS)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, PO.cf)(OO, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var HS = MO(44111);

    function IS(OO, DO, MO, TO) {
      return (0, HS.c)(), (0, PO.Rf)(OO, DO, MO, TO)
    }
    var uS = MO(43789),
      kS = MO(44133);
    const aS = [0, 0, 0],
      QS = [0, 0, 0],
      LS = [0, 0, 0],
      gS = [0, 0, 0],
      zS = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      ES = [0, 0, 0],
      PS = [0, 0],
      xS = [1, 1, 1],
      XS = 1 / 3;
    const pS = tM.h;

    function wS(OO) {
      const DO = tM.d[OO],
        MO = DO && tM.h[DO.mainMultiblock];
      return MO && {
        main: MO,
        x: DO.compX,
        y: DO.compY,
        z: DO.compZ
      }
    }

    function CS(OO) {
      if (null === OO || void 0 === OO) return PO.Tc;
      const DO = +OO;
      return Number.isInteger(DO) && DO >= -2147483648 && DO <= 2147483647 && String(DO) === String(OO) ? DO : PO.Tc
    }

    function ZS(OO, DO, MO) {
      return (0, PO.$f)(OO, 0, DO, null !== MO && void 0 !== MO ? MO : Number.NaN)
    }
    class KS {
      constructor(OO) {
        this.deps = OO, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new TS((() => this.deps.cmd()), CS), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * FM.j), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new TT((OO => {
          const DO = this.deps.sendCmd();
          null !== DO && IS(DO, 0, uS.d.GameCodeMessage, (0, CM.h)((0, uS.B)(OO)))
        }), (() => this.deps.connectionSuspended()), DT), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Vg: (OO, DO) => {
            this.livePools.delete(OO), null !== DO && (this.owedFrees.push(DO), this.flushOwed())
          }
        }, this.api = OO.api, this.live = OO.live, this.chunks = OO.chunks, this.items = OO.items, this.tables = OO.tables
      }
      isLocal(OO) {
        return null !== OO && void 0 !== OO && +OO === this.api.localId
      }
      assertLocal(OO, DO) {
        if (!this.isLocal(OO)) throw new Error(`Attempted to ${DO} for a player that is not the local player`)
      }
      gC(OO) {
        const DO = this.api.gC(OO);
        if (!DO) throw new Error(`Entity ${OO} has no replicated position`);
        return DO
      }
      checkValid(OO) {
        return !!this.deps.isSessionLive() && (null === OO || void 0 === OO || this.api.checkValid(OO))
      }
      isAlive(OO) {
        return !1 !== this.api.isAlive(OO)
      }
      getItemStat(OO, DO, MO) {
        return this.isLocal(OO) || null !== OO && "Player" === this.api.getEntityType(OO) ? this.tables.getItemStat(DO, MO) : this.tables.getDefaultItemStat(DO, MO)
      }
      getClientOption(OO, DO) {
        return this.assertLocal(OO, "get a client option"), this.tables.getClientOption(DO)
      }
      openShop(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(OO, "open shop"), uO.k.kL("showShopFromServer", {
          toggle: DO,
          xD: MO
        }, !0)
      }
      sendMessage(OO, DO, MO) {
        this.assertLocal(OO, "send a message");
        const TO = "string" === typeof DO ? [{
          str: DO,
          style: MO
        }] : DO;
        uO.k.kL("chat", {
          content: TO
        }, !0)
      }
      getEntityType(OO) {
        return this.api.getEntityType(OO)
      }
      getEntityName(OO) {
        const DO = CS(OO);
        return DO === PO.Tc ? void 0 : (0, vT.i)(this.api, DO)
      }
      hasEffect(OO, DO) {
        const MO = CS(OO);
        return MO !== PO.Tc && (0, vT.e)(this.api, MO, DO)
      }
      getMetaInfo(OO) {
        return this.tables.getMetaInfo(OO)
      }
      getPlayerDbId(OO) {
        return this.assertLocal(OO, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(OO, DO, MO) {
        if (!this.chunks.dataCleared(OO, DO, MO)) return (0, vT.d)(this.api, OO, DO, MO)
      }
      Tg(OO, DO, MO, TO) {
        this.setBlockId(OO, DO, MO, this.tables.getItemId(TO))
      }
      setOtherEntitySetting(OO, DO, MO, TO) {
        if (!this.isLocal(OO)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(PO.fd, MO)) throw new Error(`Unknown other-entity setting ${MO}`);
        const SO = PO.fd[MO],
          HO = CS(DO);
        if (HO === PO.Tc || !this.deps.beforeWrite()) return;
        const IO = (0, CM.h)(TO);
        if (IO.length > 16384) throw new Error(`The other-entity setting ${MO}'s value is over 16384 bytes`);
        const uO = this.api.memoryView(Uint8Array, this.api.scratch(), IO.length, "set_other_entity_setting's value");
        uO && (uO.set(IO), this.api.queries.setOtherEntitySetting(HO, SO, IO.length))
      }
      getPositionView(OO) {
        return this.live.position(+OO)
      }
      readDrawnPosition(OO, DO) {
        return this.api.readDrawnPosition(CS(OO), DO)
      }
      getDrawnHeading(OO) {
        const DO = this.drawnEntity(OO);
        if (!DO) return null;
        if (1 === PO.kb.headingIsDrawn(DO, 0)) return PO.kb.heading(DO, 0);
        const MO = this.api.apiView;
        return this.isLocal(OO) && 0 === (PO.q.playerFlags(MO, 0) & PO.Fd.FreeCam) ? PO.q.heading(MO, 0) : null
      }
      getDrawnEyeHeight(OO) {
        const DO = this.drawnEntity(OO),
          MO = DO ? PO.kb.eyeHeight(DO, 0) : 0;
        return MO > 0 ? MO : null
      }
      isArmourPartWorn(OO, DO) {
        const MO = this.drawnEntity(OO);
        return null !== MO && 0 !== (PO.kb.armourWorn(MO, 0) & 1 << LO.e.indexOf(DO))
      }
      drawnEntity(OO) {
        const DO = CS(OO);
        return DO === PO.Tc || this.api.queries.directorEntity(DO) < PO.kb.BYTES ? null : this.api.scratchData(PO.kb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(OO) {
        const DO = CS(OO);
        return DO !== PO.Tc && 1 === this.api.queries.entityDrawn(DO)
      }
      getPlayerIds() {
        return kS.g.ids()
      }
      getPlayerCosmetics(OO) {
        var DO;
        return null !== (DO = (0, kS.j)(OO)) && void 0 !== DO ? DO : null
      }
      getLocalPlayerMovement() {
        const OO = PO.q.playerFlags(this.api.apiView, 0);
        return 0 === (OO & PO.Fd.Replay) && this.api.readDrawnPosition(this.api.localId, LS) ? {
          onGround: 0 !== (OO & PO.Fd.OnGround),
          jumpHeld: 0 !== (OO & PO.Fd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, oM.l)(this.deps.localPhysicsType())
      }
      lN(OO) {
        return this.isLocal(OO) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var OO, DO;
        return "Gun" === (null === (OO = this.aliveHeld()) || void 0 === OO || null === (DO = OO.typeObj) || void 0 === DO ? void 0 : DO.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var OO, DO;
        const MO = (0, GM.b)(VM.e.get("crosshairGameView"), VM.e.get("crosshairShownOverride"));
        if (null !== MO) return MO;
        const TO = null === (OO = this.aliveHeld()) || void 0 === OO ? void 0 : OO.typeObj,
          SO = "Gun" === (null === TO || void 0 === TO ? void 0 : TO.type),
          HO = SO || !0 === (null === TO || void 0 === TO ? void 0 : TO.showsAimingUi),
          IO = 0 === (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.ZoomFirstPerson),
          uO = null !== (DO = this.tables.getClientOption("gunshotOrigin")) && void 0 !== DO ? DO : null;
        return (0, GM.g)({
          gun: SO,
          aimable: HO
        }, IO, (0, nM.c)(), uO)
      }
      setCrosshairShown(OO) {
        VM.e.set({
          crosshairShownOverride: OO
        })
      }
      getInventoryFreeSlotCount(OO) {
        return this.isLocal(OO) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(OO) {
        return this.isLocal(OO) ? this.items.selectedSlot : null
      }
      getItemSlot(OO, DO) {
        return this.isLocal(OO) ? this.items.slot(DO) : null
      }
      swapInventorySlots(OO, DO) {
        return this.items.swap(OO, DO)
      }
      isPlayerCrouching(OO) {
        if (this.isLocal(OO)) return 0 !== (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.Crouching);
        const DO = CS(OO);
        return DO !== PO.Tc && 1 === this.api.queries.entityCrouching(DO)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.hN()
      }
      getActionRay() {
        const OO = this.api.apiView;
        for (let DO = 0; DO < 3; DO++) zS.origin[DO] = PO.q.jDO(OO, 0, DO), zS.direction[DO] = PO.q.actionDir(OO, 0, DO);
        return zS
      }
      canModifyBlockAt(OO, DO, MO) {
        return 1 === this.api.queries.canModify(OO, DO, MO)
      }
      isSolidToPlayerBlockId(OO) {
        return this.tables.isSolidBlockId(OO) && !this.chunks.isWalkThrough(OO)
      }
      blockNameToBlockId(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(OO, DO)
      }
      blockIdToBlockName(OO) {
        return this.tables.nameOfId(OO)
      }
      eDO(OO, DO, MO, TO, SO) {
        return 1 === this.api.queries.terrainBlocked(TO, OO, DO, MO, CS(null !== SO && void 0 !== SO ? SO : null))
      }
      getChunkVersion(OO, DO, MO) {
        return this.chunks.version(OO, DO, MO)
      }
      scanBlocks(OO, DO, MO, TO, SO, HO, IO, uO) {
        return this.chunks.scan(OO, DO, MO, TO, SO, HO, IO, uO)
      }
      readColumnTops(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        this.chunks.columnTops(OO, DO, MO, TO, SO, HO, IO, uO, kO)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(OO, DO, MO) {
        return this.chunks.isLoaded(OO, DO, MO)
      }
      getBlockId(OO, DO, MO) {
        return this.chunks.dQ(OO, DO, MO)
      }
      playSound(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(OO)) return null;
        const IO = this.playSoundFrom(DO, MO, SO, HO);
        return 1 === TO ? IO : IO.rate(TO)
      }
      preloadSounds(OO) {
        var DO, MO;
        null === (DO = (MO = this.deps).preloadSounds) || void 0 === DO || DO.call(MO, OO)
      }
      prepareSoundMuffle(OO) {
        (0, kT.f)(OO)
      }
      setLavaMuffle(OO) {
        (0, aT.c)(OO)
      }
      playSoundFrom(OO, DO, MO, TO) {
        var SO, HO;
        const IO = this.deps.playSound;
        if (!IO) return WT.e;
        const uO = null === MO || void 0 === MO ? void 0 : MO.mD,
          kO = null !== (SO = null === MO || void 0 === MO ? void 0 : MO.maxHearDist) && void 0 !== SO ? SO : vM.e,
          aO = null !== (HO = null === MO || void 0 === MO ? void 0 : MO.refDistance) && void 0 !== HO ? HO : vM.h;
        let QO = null;
        if (Array.isArray(uO)) aS[0] = uO[0], aS[1] = uO[1], aS[2] = uO[2], QO = aS;
        else if (void 0 !== uO && null !== uO) {
          const OO = CS(uO);
          if (!this.api.isLocal(OO)) {
            if (!this.api.readPosition(OO, aS)) return WT.e;
            QO = aS
          }
        }
        return IO(OO, DO, QO, QO && this.ear(), kO, aO, TO)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, QS)) QS[1] += rT;
        else {
          const OO = this.api.apiView;
          if (0 === PO.q.viewProj(OO, 0, 3) && 0 === PO.q.viewProj(OO, 0, 7) && 0 === PO.q.viewProj(OO, 0, 11)) return null;
          for (let DO = 0; DO < 3; DO++) QS[DO] = PO.q.eye(OO, 0, DO)
        }
        return Number.isFinite(QS[0] + QS[1] + QS[2]) ? QS : null
      }
      setBlockId(OO, DO, MO, TO) {
        if (!Number.isInteger(TO) || TO < 0 || TO > 65535) throw new Error(`Invalid block id ${TO}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(OO, DO, MO)) return;
        const SO = Math.floor(OO),
          HO = Math.floor(DO),
          IO = Math.floor(MO),
          uO = this.predictedCells(SO, HO, IO, TO);
        if (1 === this.api.queries.Tg(SO, HO, IO, TO)) {
          for (let OO = 0; OO < uO.length; OO += 5) this.chunks.setOverlay(uO[OO], uO[OO + 1], uO[OO + 2], uO[OO + 3], 1 === uO[OO + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(OO) {
        return (0, bM.h)(VM.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, OO)
      }
      createParticles(OO, DO) {
        return this.deps.particles.create(OO, DO)
      }
      playParticleEffect(OO) {
        this.deps.particles.playEffect(OO)
      }
      burstParticlePreset(OO, DO, MO) {
        this.deps.particles.burstPreset(OO, DO, MO)
      }
      createGameMesh(OO, DO, MO) {
        const TO = ++this.meshKeys,
          SO = this.deps.cmd();
        if (!SO) return TO;
        const {
          look: HO,
          colour: IO
        } = function(OO) {
          switch (OO.kind) {
            case void 0:
            case "flatEmissive":
              return OO.onTop ? {
                look: PO.Tb.FlatOnTop,
                colour: [...OO.rgb, OO.alpha]
              } : OO.opaque ? {
                look: PO.Tb.FlatOpaque,
                colour: [...OO.rgb, 1]
              } : {
                look: PO.Tb.Flat,
                colour: [...OO.rgb, OO.alpha]
              };
            case "chevronPath":
              return {
                look: PO.Tb.Chevrons, colour: [...uT(OO.colour), OO.alpha]
              };
            case "furnaceFire":
              return {
                look: PO.Tb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(DO), uO = Math.floor(OO.positions.length / 3), kO = function(OO, DO) {
          const MO = Math.floor(OO.positions.length / 3),
            TO = OO.indices.length,
            SO = MO * (DO ? 5 : 3),
            HO = new Uint8Array(4 * (SO + TO)),
            IO = new DataView(HO.buffer);
          for (let aO = 0; aO < 3 * MO; aO++) IO.setFloat32(4 * aO, OO.positions[aO], !0);
          if (DO) {
            var uO;
            const DO = null !== (uO = OO.uvs) && void 0 !== uO ? uO : [];
            for (let OO = 0; OO < 2 * MO; OO++) {
              var kO;
              IO.setFloat32(4 * (3 * MO + OO), null !== (kO = DO[OO]) && void 0 !== kO ? kO : 0, !0)
            }
          }
          for (let aO = 0; aO < TO; aO++) IO.setUint32(4 * (SO + aO), OO.indices[aO], !0);
          return HO
        }(OO, (0, FM.l)(DO));
        return (0, PO.Oe)(SO, 0, TO, HO, IO, MO, uO, OO.indices.length, kO) && this.liveMeshes.add(TO), TO
      }
      setGameMesh(OO, DO) {
        var MO;
        const TO = this.deps.cmd();
        if (!TO) return;
        let SO = 0;
        DO.anchor && (SO |= PO.Xb.Anchor, ES[0] = DO.anchor[0], ES[1] = DO.anchor[1], ES[2] = DO.anchor[2]), void 0 !== DO.visible && (SO |= PO.Xb.Visible), DO.uvOffset && (SO |= PO.Xb.UvOffset, PS[0] = DO.uvOffset[0], PS[1] = DO.uvOffset[1]);
        const HO = null !== (MO = DO.visibility) && void 0 !== MO ? MO : 1;
        void 0 !== DO.visibility && (SO |= PO.Xb.Visibility), DO.scale && (SO |= PO.Xb.Scale, xS[0] = DO.scale[0], xS[1] = DO.scale[1], xS[2] = DO.scale[2]), 0 !== SO && (0, PO.Ue)(TO, 0, OO, SO, DO.visible ? 1 : 0, ES, PS, HO, xS)
      }
      disposeGameMesh(OO) {
        const DO = this.deps.cmd();
        DO && !(0, PO.Qe)(DO, 0, OO) || this.liveMeshes.delete(OO)
      }
      hasPackModel(OO) {
        var DO, MO, TO;
        return null !== (DO = null === (MO = (TO = this.deps).hasPackModel) || void 0 === MO ? void 0 : MO.call(TO, OO)) && void 0 !== DO && DO
      }
      disposeGameOutput() {
        const OO = OO => {
          try {
            OO()
          } catch (DO) {
            console.error("Error freeing client game output", DO)
          }
        };
        for (const DO of [...this.liveMeshes]) OO((() => {
          this.disposeGameMesh(DO)
        }));
        for (const DO of [...this.livePools]) OO((() => {
          DO.dispose()
        }));
        OO((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), OO((() => {
          this.setGroundArrowStyle(null)
        })), OO((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), OO((() => {
          this.setCrosshairShown(null)
        })), OO((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), OO((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(OO, DO) {
        const MO = this.tables.idOf(OO.item);
        if (void 0 === MO) return null;
        const TO = new bT(++this.poolKeys, {
          item: MO,
          scale: OO.scale,
          yaw: OO.yaw
        }, DO, this.poolHost);
        return this.livePools.add(TO), TO
      }
      createMobModel(OO, DO) {
        return this.mobModels.create(OO, DO)
      }
      createCosmeticModel(OO, DO) {
        return this.mobModels.createCosmetic(OO, DO)
      }
      setRouteChevrons(OO) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !OO || 0 === OO.cells.length) return;
        const DO = `${OO.colour} ${OO.alpha}`;
        DO !== this.routeLook && (this.routeLook = DO, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(OO) {
          const [DO, MO, TO] = OO[0].pos, SO = [], HO = [], IO = [];
          return OO.forEach(((OO, uO) => {
            let {
              pos: kO,
              way: [aO, QO]
            } = OO;
            const LO = kO[0] - DO + .5,
              gO = kO[1] - MO + .04,
              zO = kO[2] - TO + .5,
              [EO, PO] = [.35 * -QO, .35 * aO],
              [xO, XO] = [uO * XS, (uO + 1) * XS],
              pO = SO.length / 3;
            SO.push(LO - .5 * aO + EO, gO, zO - .5 * QO + PO), SO.push(LO - .5 * aO - EO, gO, zO - .5 * QO - PO), SO.push(LO + .5 * aO + EO, gO, zO + .5 * QO + PO), SO.push(LO + .5 * aO - EO, gO, zO + .5 * QO - PO), HO.push(0, xO, 1, xO, 0, XO, 1, XO), IO.push(pO, pO + 1, pO + 2, pO + 1, pO + 3, pO + 2)
          })), {
            positions: SO,
            uvs: HO,
            indices: IO
          }
        }(OO.cells), {
          kind: "chevronPath",
          colour: OO.colour,
          alpha: OO.alpha
        }, OO.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(OO) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(OO, 250) / 1e3 * 1.2 * XS) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(OO) {
        this.pendingStyle = OO, this.flushOwed()
      }
      setLavaLights(OO, DO) {
        const MO = 4 * Math.max(0, Math.min(DO, FM.j));
        for (let TO = 0; TO < this.pendingLava.length; TO++) this.pendingLava[TO] = TO < MO ? OO[TO] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const OO = this.owedFrees;
        if (0 === OO.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const DO = this.deps.cmd();
        if (!DO) return OO.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let MO = 0;
        for (; MO < OO.length && (0, PO.$e)(DO, 0, OO[MO]);) MO++;
        OO.splice(0, MO);
        const TO = this.pendingStyle;
        if (void 0 !== TO) {
          (TO ? (0, PO.bg)(DO, 0, TO.width, TO.alpha, 1, TO.endAtSolidFace ? 1 : 0) : (0, PO.bg)(DO, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const SO = this.pendingFar;
        void 0 !== SO && (0, PO.Yf)(DO, 0, null !== SO && void 0 !== SO ? SO : 0, null === SO ? 1 : 0) && (this.pendingFar = void 0);
        const HO = this.pendingTurn;
        void 0 !== HO && (0, PO.ve)(DO, 0, HO.direction, HO.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, PO.eg)(DO, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(OO, DO) {
        const MO = this.deps.cmd(),
          TO = CS(OO);
        MO && TO !== PO.Tc && (0, PO.lg)(MO, 0, TO, DO)
      }
      setFacingTolerance(OO, DO) {
        const MO = this.deps.cmd(),
          TO = CS(OO);
        MO && TO !== PO.Tc && ZS(MO, TO, DO)
      }
      forEachEntity(OO) {
        const {
          api: DO
        } = this;
        for (let MO = 0; MO < DO.idStr.length; MO++) {
          const TO = DO.idStr[MO];
          null === TO || KO(DO.kinds[MO]) || OO(TO)
        }
      }
      getEntityInfo(OO) {
        return this.deps.entityInfo.get(OO)
      }
      isEntityInteractable(OO) {
        const DO = CS(OO);
        return DO !== PO.Tc && 1 === this.api.queries.entityInteractable(DO)
      }
      isLocalPlayer(OO) {
        return this.isLocal(OO)
      }
      getLineOwner(OO) {
        var DO;
        const MO = null === (DO = this.deps.entityInfo.get(OO)) || void 0 === DO ? void 0 : DO.meshOpts;
        if (!MO) return null;
        try {
          const {
            lineToEId: OO
          } = JSON.parse(MO);
          return null !== OO && void 0 !== OO ? OO : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const OO = this.api.apiView;
        return gS[0] = PO.q.eye(OO, 0, 0), gS[1] = PO.q.eye(OO, 0, 1), gS[2] = PO.q.eye(OO, 0, 2), gS
      }
      getCameraFar() {
        return PO.q.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(OO) {
        null !== OO && (this.farSet = !0), this.pendingFar = OO, this.flushOwed()
      }
      turnCamera(OO, DO) {
        this.writeTurn({
          direction: [OO[0], OO[1], OO[2]],
          ms: DO
        })
      }
      writeTurn(OO) {
        const DO = this.deps.cmd();
        this.pendingTurn = DO && !(0, PO.ve)(DO, 0, OO.direction, OO.ms) ? OO : void 0
      }
      clearPickupDelay(OO) {
        const DO = this.deps.cmd(),
          MO = CS(OO);
        DO && MO !== PO.Tc && (0, PO.ze)(DO, 0, MO)
      }
      sendChat(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const MO = this.deps.sendCmd();
        return null !== MO && IS(MO, 0, uS.d.Chat, (0, CM.h)((0, uS.l)({
          xu: OO,
          Xu: DO
        })))
      }
      sendMessageToServer(OO, DO) {
        this.gameMessages.push(OO, DO)
      }
      predictedCells(OO, DO, MO, TO) {
        const SO = this.chunks,
          HO = [],
          IO = (OO, DO, MO, TO, SO) => {
            HO.push(OO, DO, MO, TO, this.tables.blockRootId(SO) === this.tables.blockRootId(TO) ? 0 : 1)
          },
          uO = SO.dQ(OO, DO, MO),
          kO = wS(uO);
        if (kO) {
          const [TO, HO, aO] = [OO - kO.x, DO - kO.y, MO - kO.z], QO = pS[SO.dQ(TO, HO, aO)], LO = null === QO || void 0 === QO ? void 0 : QO.positions.some((OO => OO.id === uO && OO.x === kO.x && OO.y === kO.y && OO.z === kO.z));
          for (const OO of (LO && QO ? QO : kO.main).positions) SO.dQ(TO + OO.x, HO + OO.y, aO + OO.z) === OO.id && IO(TO + OO.x, HO + OO.y, aO + OO.z, 0, OO.id)
        }
        const aO = wS(TO);
        if (aO)
          for (const LO of aO.main.positions) {
            const [TO, HO, uO] = [OO + LO.x - aO.x, DO + LO.y - aO.y, MO + LO.z - aO.z];
            IO(TO, HO, uO, LO.id, SO.dQ(TO, HO, uO))
          } else IO(OO, DO, MO, TO, uO);
        const QO = this.tables;
        if ((0 !== QO.attachedTopOf(uO) || 0 !== QO.attachedTopOf(TO)) && SO.isLoaded(OO, DO + 1, MO)) {
          let kO = SO.dQ(OO, DO + 1, MO);
          for (let TO = 0; TO < HO.length; TO += 5) HO[TO] === OO && HO[TO + 1] === DO + 1 && HO[TO + 2] === MO && (kO = HO[TO + 3]);
          const aO = this.attachedTopWrite(uO, TO, kO);
          void 0 !== aO && IO(OO, DO + 1, MO, aO, kO)
        }
        return HO
      }
      attachedTopWrite(OO, DO, MO) {
        const TO = this.tables,
          SO = TO.attachedTopOf(OO),
          HO = TO.attachedTopOf(DO),
          IO = 0 !== SO && 0 !== MO && TO.blockRootId(MO) === TO.blockRootId(SO);
        return 0 !== SO && 0 !== HO && TO.blockRootId(OO) === TO.blockRootId(DO) ? IO && MO !== HO ? HO : void 0 : 0 === HO || !IO && 0 !== MO ? IO ? 0 : void 0 : HO
      }
    }
    const US = PO.hc + PO.kc * PO.qc.BYTES,
      sS = 2147483647,
      AS = new TextDecoder,
      RS = new TextEncoder,
      jS = Object.freeze({
        mI: 0,
        ca: null,
        amountAddedToSlot: 0
      }),
      eS = new Proxy({}, {
        get: () => () => PO.cd
      });

    function yS(OO) {
      return Number.isInteger(OO) && OO >= 0 && OO <= 65535
    }

    function iS(OO) {
      return Number.isInteger(OO) && OO >= 0 && OO <= 4294967295
    }
    class YS {
      constructor(OO) {
        this.deps = OO, this.WM = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(PO.kc), this.ids = new Uint16Array(PO.kc), this.amounts = new Uint16Array(PO.kc), this.attrRead = new Float64Array(PO.kc).fill(-1), this.stale = new Uint16Array(PO.kc), this.staleVersion = new Uint32Array(PO.kc), this.instances = new Uint32Array(PO.kc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(OO) {
        var DO;
        return Number.isInteger(OO) && OO >= 0 && OO < this.len && 0 !== this.ids[OO] && null !== (DO = this.facades[OO]) && void 0 !== DO ? DO : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const OO = [];
        for (let DO = 0; DO < Math.min(PO.qd, this.len); DO++) OO.push(this.slot(DO));
        return OO
      }
      freeSlots() {
        let OO = 0;
        for (let DO = 0; DO < Math.min(PO.qd - PO.j, this.len); DO++) 0 === this.ids[DO] && OO++;
        return OO
      }
      amountOf(OO) {
        let DO = 0;
        for (let TO = 0; TO < Math.min(PO.qd, this.len); TO++) {
          const SO = this.slot(TO);
          var MO;
          if ((null === SO || void 0 === SO ? void 0 : SO.name) === OO) DO += null !== (MO = SO.amount) && void 0 !== MO ? MO : 1
        }
        return DO
      }
      instance(OO) {
        var DO;
        return null !== (DO = this.instances[OO]) && void 0 !== DO ? DO : 0
      }
      watch(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      touch() {
        this.version++
      }
      flush(OO) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const MO of [...this.listeners]) try {
            MO()
          } catch (DO) {
            OO(DO)
          }
        }
      }
      chestOpened(OO, DO, MO) {
        this.WM[0] = OO, this.WM[1] = DO, this.WM[2] = MO, this.version++
      }
      refresh() {
        const OO = this.deps.api.apiView,
          DO = PO.q.inventoryViewPtr(OO, 0),
          MO = PO.q.inventoryVersion(OO, 0),
          TO = PO.q.selectedSlot(OO, 0);
        TO !== this.selected && (this.selected = TO, this.version++);
        const SO = PO.q.slotIcon(OO, 0);
        if (SO !== this.slotIconId && (this.slotIconId = SO, this.iconChanged = !0), DO === this.viewPtr && MO === this.viewVersion) return;
        this.viewPtr = DO, this.viewVersion = MO;
        const HO = this.deps.api.memoryData(DO, US, 4, "the inventory view"),
          IO = HO ? Math.min(HO.getUint32(0, !0), PO.kc) : 0;
        IO !== this.len && (this.len = IO, this.version++);
        let uO = 0;
        for (let kO = 0; kO < PO.kc; kO++) {
          const OO = PO.hc + kO * PO.qc.BYTES,
            DO = null !== HO && kO < IO ? PO.qc.item(HO, OO) : 0;
          if (0 === DO || null === HO) {
            0 !== this.ids[kO] && (this.ids[kO] = 0, this.attrRead[kO] = -1, this.instances[kO]++, this.version++);
            continue
          }
          const MO = PO.qc.amount(HO, OO),
            TO = PO.qc.attrVersion(HO, OO);
          DO === this.ids[kO] && MO === this.amounts[kO] || this.fill(kO, DO, MO), TO !== this.attrRead[kO] && (this.stale[uO] = kO, this.staleVersion[uO] = TO, uO++)
        }
        uO > 0 && this.fetchAttributes(uO)
      }
      fill(OO, DO, MO) {
        const {
          tables: TO
        } = this.deps, SO = DO !== this.ids[OO];
        let HO = this.facades[OO];
        HO || (HO = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[OO] = HO), SO && (HO.name = TO.nameOfId(DO), HO.typeObj = TO.itemType(DO), HO.attributes = {
          customAttributes: {}
        }, this.attrRead[OO] = -1, this.instances[OO]++), HO.amount = 0 === MO ? null : MO, this.ids[OO] = DO, this.amounts[OO] = MO, this.version++
      }
      fetchAttributes(OO) {
        const {
          api: DO,
          onError: MO
        } = this.deps, TO = DO.memoryView(Uint16Array, DO.scratch(), OO, "item_attributes_batch's slots");
        if (!TO) return void this.markRead(OO);
        TO.set(this.stale.subarray(0, OO));
        const SO = DO.queries.itemAttributesBatch(OO),
          HO = 4294967295 === SO ? null : DO.memoryData(DO.scratch(), SO, 4, "item_attributes_batch's answer");
        if (!HO) return void this.markRead(OO);
        const IO = new Uint8Array(HO.buffer, HO.byteOffset, SO);
        for (let kO = 0; kO + 8 <= SO;) {
          const OO = HO.getUint16(kO, !0),
            DO = HO.getUint32(kO + 4, !0),
            TO = IO.subarray(kO + 8, kO + 8 + DO);
          kO += 8 + (0, zO.re)(DO);
          const SO = this.facades[OO];
          if (SO && 0 !== this.ids[OO] && 0 !== DO) {
            try {
              SO.attributes = JSON.parse(AS.decode(TO))
            } catch (uO) {
              MO(uO)
            }
            this.version++
          }
        }
        this.markRead(OO)
      }
      markRead(OO) {
        for (let DO = 0; DO < OO; DO++) this.attrRead[this.stale[DO]] = this.staleVersion[DO]
      }
      swap(OO, DO) {
        return yS(OO) && yS(DO) && this.settle(this.queries().invSwap(OO, DO))
      }
      move(OO, DO, MO) {
        return yS(OO) && yS(DO) && iS(MO) && this.settle(this.queries().invMove(OO, DO, MO))
      }
      quickMove(OO, DO, MO, TO) {
        var SO, HO;
        if (!yS(OO) || !yS(DO) || !yS(MO) || null !== TO && !iS(TO)) return null;
        const IO = this.queries().invQuickMove(OO, DO, MO, null === TO ? -1 : Math.min(TO, sS)),
          uO = IO === PO.cd ? PO.Gb : null !== (SO = null === (HO = this.extras()) || void 0 === HO ? void 0 : HO[1]) && void 0 !== SO ? SO : PO.Gb;
        return this.settle(IO), uO === PO.Gb ? null : uO
      }
      remove(OO, DO, MO) {
        return yS(OO) && iS(DO) && this.settle(this.queries().invRemove(OO, DO, MO ? 1 : 0))
      }
      selectSlot(OO) {
        return yS(OO) && this.settle(this.queries().selectSlot(OO))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(OO, DO, MO) {
        if (!yS(OO) || !Number.isInteger(DO)) return !1;
        const [TO, SO, HO] = MO;
        return this.settle(this.queries().invEnchant(OO, DO, Math.floor(TO), Math.floor(SO), Math.floor(HO)))
      }
      craft(OO, DO, MO) {
        let TO;
        try {
          TO = this.deps.tables.getItemId(OO)
        } catch {
          return jS
        }
        if (!yS(DO) || null !== MO && (Number.isNaN(MO) || MO < 0)) return jS;
        const SO = null === MO || MO > sS ? -1 : Math.floor(MO),
          HO = this.queries().craft(TO, DO, SO);
        let IO = jS;
        const uO = HO === PO.cd ? null : this.extras();
        if (uO) {
          const [OO, DO, MO] = uO;
          IO = {
            mI: OO,
            ca: DO === PO.Gb ? null : DO,
            amountAddedToSlot: MO
          }
        }
        return this.settle(HO), IO
      }
      salvage(OO, DO, MO) {
        let TO;
        try {
          TO = this.deps.tables.getItemId(DO)
        } catch {
          return !1
        }
        return yS(OO) && Number.isInteger(MO) && this.settle(this.queries().salvage(OO, TO, Math.max(Math.min(MO, sS), -sS)))
      }
      craftingView(OO, DO, MO) {
        var TO;
        if (this.stopped) return null;
        const {
          api: SO,
          onError: HO
        } = this.deps, IO = OO ? RS.encode(OO) : null;
        if (null !== IO) {
          if (IO.length > 1024) return HO(new Error(`The crafting station ${OO}'s name is over 1024 bytes`)), null;
          const DO = SO.memoryView(Uint8Array, SO.scratch(), IO.length, "crafting_view's station");
          if (!DO) return null;
          DO.set(IO)
        }
        const uO = yS(DO) && yS(MO),
          kO = SO.queries.craftingView(null !== (TO = null === IO || void 0 === IO ? void 0 : IO.length) && void 0 !== TO ? TO : 0, uO ? DO : 0, uO ? MO : 0);
        return kO < PO.cb.BYTES ? (SO.reportCorruption(`crafting_view's answer of ${kO} bytes`), null) : SO.memoryData(SO.scratch(), kO, 1, "crafting_view's answer")
      }
      queries() {
        var OO, DO;
        return !1 === (null === (OO = (DO = this.deps).beforeOp) || void 0 === OO ? void 0 : OO.call(DO)) ? (this.stopped = !0, eS) : this.deps.api.queries
      }
      extras() {
        const {
          api: OO
        } = this.deps;
        return OO.memoryView(Uint32Array, OO.scratch(), 3, "a sync query's extra words")
      }
      settle(OO) {
        if (OO === PO._c)(0, HS.c)();
        else if (OO !== PO.cd) {
          const DO = this.deps.cmd();
          DO && function(OO, DO, MO) {
            return (0, HS.c)(), (0, PO.zg)(OO, DO, MO)
          }(DO, 0, OO) || this.deps.onError(new Error(`Sync op ${OO}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), OO !== PO.cd
      }
    }
    const WS = 1 / .6,
      fS = [0, 1, 0],
      NS = [0, 0, 0],
      lS = new Uint8Array(0),
      dS = 1.2 * eM.g.Bg,
      qS = new TextEncoder,
      hS = [0, 0, 0],
      rS = [0, 0, 0],
      cS = new Map;

    function JS(OO) {
      let DO = cS.get(OO);
      return DO || (cS.size >= 64 && cS.clear(), DO = qS.encode(`{"emitRate":${OO}}`), cS.set(OO, DO)), DO
    }

    function BS(OO) {
      return Number.isFinite(OO) && OO > 0 ? OO : 0
    }

    function mS(OO, DO) {
      for (let MO = 0; MO < 3; MO++) {
        const TO = Math.abs(DO[MO]);
        hS[MO] = OO[MO] - TO, rS[MO] = 2 * TO
      }
      return Number.isFinite(hS[0] + hS[1] + hS[2] + rS[0] + rS[1] + rS[2])
    }

    function FS(OO, DO) {
      return "pos1" === OO || "pos2" === OO ? void 0 : DO
    }

    function tS(OO, DO, MO) {
      return OO.length > PO.Ed.MaxOpts ? (MO(new Error(`${DO}'s particle opts are over ${PO.Ed.MaxOpts} bytes of JSON`)), null) : OO
    }
    const oS = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class vS {
      constructor(OO) {
        this.deps = OO, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(OO, DO) {
        var MO;
        const TO = this.sink(),
          SO = null !== (MO = DO.half) && void 0 !== MO ? MO : NS;
        if (!TO || this.live >= PO.Ed.MaxLiveKeys || this.nextKey > PO.Ed.MaxKey || !mS(DO.pos, SO)) return oS;
        const HO = this.nextKey,
          IO = tS(function(OO) {
            var DO, MO, TO;
            const SO = JSON.stringify({
              texture: "string" === typeof OO.texture ? OO.texture : "smokePuff",
              capacity: OO.capacity,
              minLifeTime: OO.minLifeTime,
              maxLifeTime: OO.maxLifeTime,
              minSize: OO.minSize,
              maxSize: OO.maxSize,
              minEmitPower: OO.minEmitPower,
              maxEmitPower: OO.maxEmitPower,
              emitRate: BS(OO.emitRate),
              gravity: null !== (DO = OO.gravity) && void 0 !== DO ? DO : NS,
              dir1: null !== (MO = OO.dir1) && void 0 !== MO ? MO : fS,
              dir2: null !== (TO = OO.dir2) && void 0 !== TO ? TO : fS,
              colorGradients: OO.colorGradients,
              blendMode: OO.blendMode
            });
            return qS.encode(SO)
          }(OO), "createParticles", this.deps.onError),
          uO = OO.isLocal ? PO.Ed.Local : 0;
        return IO && (0, PO.nf)(TO, 0, HO, 0, PO.Ed.PresetNone, uO, hS, rS, IO) ? (this.nextKey++, this.live++, this.started = !0, new VS(this, this.session, HO, OO, SO)) : oS
      }
      playEffect(OO) {
        const DO = this.sink(),
          {
            pos1: MO,
            pos2: TO
          } = OO;
        if (!DO || !MO || !TO) return;
        for (let HO = 0; HO < 3; HO++) hS[HO] = Math.min(MO[HO], TO[HO]), rS[HO] = Math.abs(TO[HO] - MO[HO]);
        if (!Number.isFinite(hS[0] + hS[1] + hS[2] + rS[0] + rS[1] + rS[2])) return;
        const SO = tS(qS.encode(JSON.stringify(OO, FS)), "playParticleEffect", this.deps.onError);
        SO && (0, PO.hf)(DO, 0, 0, PO.Ed.PresetNone, PO.Ed.HasBox, 0, hS, rS, SO)
      }
      burstPreset(OO, DO, MO) {
        const TO = this.sink(),
          SO = Math.min(Math.floor(MO), PO.Ed.MaxBurst);
        if (!TO || !Object.hasOwn(PO.Yb, OO) || !(SO > 0)) return;
        const HO = dS;
        for (let IO = 0; IO < 3; IO++) hS[IO] = DO[IO] - HO / 2, rS[IO] = HO;
        Number.isFinite(hS[0] + hS[1] + hS[2]) && (0, PO.hf)(TO, 0, 0, PO.Yb[OO], PO.Ed.HasBox, SO, hS, rS, lS)
      }
      sessionEnded() {
        this.session++;
        const OO = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !OO || (0, PO.qf)(OO, 0)
      }
      isSession(OO) {
        return OO === this.session
      }
      sinkFor(OO) {
        return this.isSession(OO) ? this.deps.cmd() : null
      }
      stop(OO, DO) {
        const MO = this.sinkFor(OO);
        MO && (0, PO.tf)(MO, 0, DO) && this.live--
      }
    }
    class VS {
      constructor(OO, DO, MO, TO, SO) {
        this.owner = OO, this.session = DO, this.key = MO, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(SO[0]), Math.abs(SO[1]), Math.abs(SO[2])], this.rate = BS(TO.emitRate), this.emitted = this.rate > 0;
        const HO = TO.maxLifeTime * WS * 1e3 + 250;
        this.stopDelayMs = HO >= 0 ? Math.min(HO, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(OO, DO) {
        const MO = this.sink();
        if (MO) {
          if (DO)
            for (let OO = 0; OO < 3; OO++) this.half[OO] = Math.abs(DO[OO]);
          mS(OO, this.half) && (0, PO.vf)(MO, 0, this.key, PO.Ed.HasBox, hS, rS, lS)
        }
      }
      setEmitRate(OO) {
        const DO = this.sink(),
          MO = BS(OO);
        DO && MO !== this.rate && (0, PO.vf)(DO, 0, this.key, 0, NS, NS, JS(MO)) && (this.rate = MO, this.emitted ||= MO > 0)
      }
      emit(OO) {
        const DO = this.sink(),
          MO = Math.min(Math.floor(OO), PO.Ed.MaxBurst);
        DO && MO > 0 && (0, PO.hf)(DO, 0, this.key, PO.Ed.PresetNone, 0, MO, NS, NS, lS) && (this.emitted = !0)
      }
      emitPoints(OO, DO, MO) {
        const TO = this.sink(),
          SO = Math.min(Math.floor(MO), PO.Ed.MaxPoints, Math.floor(DO.length / 4));
        if (!TO || !(SO > 0) || !Number.isFinite(OO[0] + OO[1] + OO[2])) return;
        const HO = new Uint8Array(DO.buffer, DO.byteOffset, SO * PO.Ed.PointBytes);
        (0, PO.lf)(TO, 0, this.key, SO, OO, HO) && (this.emitted = !0)
      }
      setDirections(OO, DO) {
        const MO = this.sink();
        if (!MO || !Number.isFinite(OO[0] + OO[1] + OO[2] + DO[0] + DO[1] + DO[2])) return;
        const TO = qS.encode(JSON.stringify({
          dir1: [OO[0], OO[1], OO[2]],
          dir2: [DO[0], DO[1], DO[2]]
        }));
        (0, PO.vf)(MO, 0, this.key, 0, NS, NS, TO)
      }
      stop() {
        const OO = this.sink();
        this.stopped = !0, OO && (this.emitted ? (this.rate > 0 && (0, PO.vf)(OO, 0, this.key, 0, NS, NS, JS(0)), setTimeout((() => {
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
    const bS = GT.r,
      GS = new TextDecoder;

    function nS(OO, DO) {
      const {
        serverIds: MO,
        kinds: TO
      } = OO;
      let SO = 0;
      for (let HO = 0; HO < MO.length; HO++) {
        const OO = MO[HO];
        if (OO !== PO.Tc && !KO(TO[HO])) {
          if (SO === DO.length) {
            const OO = new Int32Array(Math.max(64, 2 * SO));
            OO.set(DO), DO = OO
          }
          DO[SO++] = OO
        }
      }
      return {
        ids: DO,
        count: SO
      }
    }

    function OH(OO, DO) {
      return OO.length >= DO ? OO : new Int32Array(Math.max(DO, 2 * OO.length))
    }

    function DH(OO, DO, MO, TO) {
      for (let SO = 0; SO < MO; SO += 4096) {
        const HO = Math.min(4096, MO - SO),
          IO = OO.memoryView(Int32Array, OO.scratch(), HO, "entity_info_batch's ids");
        if (!IO) return !1;
        IO.set(DO.subarray(SO, SO + HO));
        const uO = OO.queries.entityInfoBatch(HO),
          kO = 4294967295 === uO ? null : OO.memoryData(OO.scratch(), uO, 4, "entity_info_batch's records");
        if (!kO) return !1;
        for (let OO = 0; OO + PO.Nb.BYTES <= uO;) {
          const DO = PO.Nb.len(kO, OO);
          TO(PO.Nb.serverId(kO, OO), MH(kO, OO, DO)), OO += PO.Nb.BYTES + (0, zO.re)(DO)
        }
      }
      return !0
    }

    function MH(OO, DO, MO) {
      var TO, SO, HO;
      const IO = PO.Nb.kind(OO, DO),
        uO = 0 === IO ? null : UO(IO);
      if (null === uO) return null;
      const kO = PO.Nb.variation(OO, DO),
        aO = PO.Nb.pose(OO, DO),
        QO = PO.Nb.meta(OO, DO),
        LO = PO.Nb.mesh(OO, DO),
        gO = 0 !== (PO.Nb.flags(OO, DO) & PO.Kb.HasOpts),
        zO = bS[uO];
      return Object.freeze({
        type: uO,
        variation: kO === PO.Xc ? void 0 : null !== (TO = null !== (SO = null === zO || void 0 === zO ? void 0 : zO[kO]) && void 0 !== SO ? SO : null === zO || void 0 === zO ? void 0 : zO[0]) && void 0 !== TO ? TO : "default",
        pose: aO === PO.ec ? void 0 : null !== (HO = PO.Bb[aO]) && void 0 !== HO ? HO : PO.Bb[0],
        metaInfo: QO === PO.ec ? void 0 : PO.Lc[QO],
        meshKind: LO === PO.ec ? void 0 : PO.Ic[LO],
        meshOpts: gO ? GS.decode(new Uint8Array(OO.buffer, OO.byteOffset + DO + PO.Nb.BYTES, MO)) : void 0
      })
    }
    const TH = 1,
      SH = 2;
    class HH {
      constructor(OO) {
        this.deps = OO, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(OO, DO) {
        this.wanted = DO ? this.wanted | OO : this.wanted & ~OO;
        const MO = 0 !== this.wanted;
        if (MO === this.held) return;
        const TO = this.deps.cmd();
        null !== TO ? (0, PO.Fg)(TO, 0, MO ? 1 : 0) ? (this.held = MO, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class IH {
      constructor(OO) {
        this.deps = OO, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(OO) {
        var DO;
        return this.complete || this.fill(), null !== (DO = this.entries.get("string" === typeof OO ? OO : String(OO))) && void 0 !== DO ? DO : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(OO) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const OO = new Int32Array(2 * this.pending.length);
            OO.set(this.pending), this.pending = OO
          }
          this.pending[this.pendingCount++] = OO
        }
      }
      removed(OO) {
        this.entries.size > 0 && this.entries.delete(String(OO))
      }
      refresh() {
        const OO = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (OO > 0 && this.complete) {
          const {
            api: DO
          } = this.deps;
          let MO = 0;
          const TO = this.ids = OH(this.ids, OO);
          for (let SO = 0; SO < OO; SO++) {
            const OO = this.pending[SO],
              HO = DO.indexById.get(OO);
            void 0 === HO || KO(DO.kinds[HO]) ? this.entries.delete(String(OO)) : TO[MO++] = OO
          }
          MO > 0 && !this.batch(TO, MO) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(TH, !1)
      }
      fill() {
        const {
          api: OO
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: OO
          } = this.deps, DO = OO.on;
          OO.want(TH, !0), !DO && OO.on && (this.refill = this.midFrame)
        }
        const {
          ids: DO,
          count: MO
        } = nS(OO, this.ids);
        this.ids = DO, MO > 0 && !this.batch(DO, MO) && (this.refill = !0)
      }
      batch(OO, DO) {
        return DH(this.deps.api, OO, DO, ((OO, DO) => {
          null === DO ? this.entries.delete(String(OO)) : this.entries.set(String(OO), DO)
        }))
      }
    }
    var uH = MO(7740);

    function kH(OO) {
      if ("message" !== OO.type || OO.xu !== uH.ic.NewClientOptions || OO.payloadKind !== zO.hc.Msgpack) return null;
      const DO = (0, CM.d)(OO.payload);
      if (null === DO || "object" !== typeof DO || Array.isArray(DO)) throw new Error("NewClientOptions whose body isn't an object of options");
      return DO
    }
    var aH = MO(706),
      QH = MO(42095);

    function LH(OO, DO, MO, SO, HO, IO, kO) {
      var aO, QO, LO;
      switch (OO) {
        case PO.ge.ToggleMenu: {
          const OO = PO.F[DO];
          TO.i.toggleDialog("inventory", null !== OO && void 0 !== OO ? OO : null);
          break
        }
        case PO.ge.EditBoard:
          uO.k.kL("EditBoard", {
            pos: 0 === DO ? null : MO
          });
          break;
        case PO.ge.EditCodeBlock:
        case PO.ge.ViewCodeBlock:
          uO.k.kL("EditCodeBlock", {
            pos: MO,
            canChangePos: OO === PO.ge.EditCodeBlock,
            source: "code_block"
          });
          break;
        case PO.ge.EditCustomLobbyBlock:
          uO.k.kL("EditCustomLobbyBlock", {
            pos: MO
          });
          break;
        case PO.ge.OpenIronChest:
          uO.k.kL("OpenIronChest", {
            pos: MO
          });
          break;
        case PO.ge.EditNameTag:
          uO.k.kL("EditNameTag", null !== (aO = null === (QO = HO.held()) || void 0 === QO || null === (LO = QO.attributes.customAttributes) || void 0 === LO ? void 0 : LO.text) && void 0 !== aO ? aO : "");
          break;
        case PO.ge.EditBook: {
          var gO, zO, xO;
          const OO = null === (gO = HO.held()) || void 0 === gO ? void 0 : gO.attributes;
          uO.k.kL("EditBook", {
            pages: (0, aH.W)(null === OO || void 0 === OO || null === (zO = OO.customAttributes) || void 0 === zO ? void 0 : zO.pages),
            title: null !== (xO = null === OO || void 0 === OO ? void 0 : OO.customDisplayName) && void 0 !== xO ? xO : "Title",
            isPublished: !(null === OO || void 0 === OO || !OO.customDescription)
          });
          break
        }
        case PO.ge.CantChangeBlock:
          ! function(OO, DO) {
            const MO = DO.getClientOption("cantChangeError"),
              TO = DO.getClientOption(OO ? "cantBuildError" : "cantBreakError"),
              SO = OO ? MO : TO;
            (DO.getClientOption("canChange") || SO || "You cannot modify this block" !== MO) && uO.k.kL("showBottomMessage", {
              message: TO || MO,
              type: "Error"
            })
          }(1 === DO, IO);
          break;
        case PO.ge.MiddleBarStart:
          uO.k.kL("middleScreenBarInitiate", {
            duration: SO,
            WH: 1 === MO[0],
            horizBarRemOffset: DO
          });
          break;
        case PO.ge.MiddleBarStop:
          uO.k.kL("middleScreenBarRemove");
          break;
        case PO.ge.Hitmarker:
          uO.k.kL("localGunHitmarker", {
            SO: 1 === DO
          });
          break;
        case PO.ge.ShotsLeft:
          uO.k.kL("localPlayerNewShotsLeft", SO);
          break;
        case PO.ge.AimingOverlay:
          uO.k.kL("aimingOverlay", 3 === (3 & DO) ? "sniper" : "none");
          break;
        case PO.ge.BottomMessage:
          uO.k.kL("showBottomMessage", JSON.parse(kO()));
          break;
        case PO.ge.Crosshair:
          HO.inaccuracy = (0, ZM.e)(SO), (0, QH.d)().crosshairAccuracy(HO.inaccuracy);
          break;
        case PO.ge.ChargeStage:
          break;
        case PO.ge.EmoteWheelClose:
          uO.k.kL("requestEmoteWheelClose");
          break;
        case PO.ge.BlockMined:
          uO.k.kL("localBlockMined");
          break;
        default:
          throw new EO.d(`UiEvent of no kind: what ${OO}`)
      }
    }
    var gH = MO(45410),
      zH = MO(38950),
      EH = MO(2634),
      PH = MO(42182),
      xH = MO(38979),
      XH = MO(7725);
    const pH = 10,
      wH = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      CH = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      ZH = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function KH(OO, DO) {
      let MO, TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const HO = () => (MO = (0, EH.l)(MO, DO()), MO);
      return {
        current: HO,
        watch(DO) {
          const MO = () => {
              DO(HO())
            },
            IO = [OO.watch(MO)];
          return null !== TO && IO.push((0, EH.m)((OO => {
            OO.some(TO) && MO()
          }))), null !== SO && IO.push(SO(MO)), () => {
            for (const OO of IO) OO()
          }
        }
      }
    }

    function UH(OO) {
      return OO && {
        name: OO.name,
        amount: OO.amount,
        attributes: OO.attributes
      }
    }
    const sH = new WeakMap;

    function AH(OO) {
      let DO = sH.get(OO);
      return void 0 === DO && (DO = (0, xH.creativeItemIds)().map((DO => ({
        name: OO.nameOfId(DO),
        amount: OO.isStackableId(DO) ? 1 : null,
        attributes: (0, gH.d)("Gun" === (0, xH.itemTypeOf)(DO) ? {
          type: "Gun",
          clipSize: (0, xH.clipSizeOf)(DO)
        } : void 0)
      }))), sH.set(OO, DO)), DO
    }

    function RH(OO, DO, MO, TO) {
      const SO = DO => (OO.flush(TO), DO),
        HO = MO => {
          var TO, SO, HO, IO, uO, kO, aO;
          const QO = OO.slot(MO);
          if (!QO) return null;
          const {
            rootName: LO,
            metaStr: gO
          } = DO.getMetaInfo(QO.name);
          return {
            name: QO.name,
            amount: QO.amount,
            attributes: QO.attributes,
            instance: OO.instance(MO),
            displayName: null !== (TO = QO.attributes.customDisplayName) && void 0 !== TO ? TO : DO.getDisplayName(LO),
            requiresAmmo: "RequiresAmmo" === gO,
            clipSize: null !== (SO = null !== (HO = null === (IO = QO.attributes.customAttributes) || void 0 === IO || null === (uO = IO.gunStats) || void 0 === uO ? void 0 : uO.clipSize) && void 0 !== HO ? HO : null === (kO = DO.getGunStats(LO)) || void 0 === kO ? void 0 : kO.clipSize) && void 0 !== SO ? SO : null === (aO = QO.typeObj) || void 0 === aO ? void 0 : aO.clipSize
          }
        },
        IO = function(OO, DO) {
          let MO = null,
            TO = {
              focus: null,
              recipes: [],
              detail: null
            },
            SO = -1;
          const HO = new Set;
          return {
            read() {
              var HO, IO;
              if (null === MO) return null !== TO.focus && (TO = {
                ...TO,
                focus: null
              }), TO;
              if (TO.focus === MO && SO === OO.changes) return TO;
              if (SO = OO.changes, 0 === OO.length) return TO = {
                focus: MO,
                recipes: [],
                detail: null
              }, TO;
              let uO = 0;
              if (null !== MO.recipe) try {
                uO = DO.getItemId(MO.recipe.name)
              } catch {}
              const kO = OO.craftingView(MO.station, uO, null !== (HO = null === (IO = MO.recipe) || void 0 === IO ? void 0 : IO.BI) && void 0 !== HO ? HO : 0);
              return TO = null === kO ? {
                focus: MO,
                recipes: [],
                detail: null
              } : function(OO, DO, MO) {
                let TO = PO.cb.BYTES;
                const SO = [];
                for (let QO = PO.cb.recipes(OO, 0); QO > 0; QO--) {
                  const MO = PO.X.flags(OO, TO),
                    HO = {
                      name: DO.nameOfId(PO.X.item(OO, TO)),
                      BI: PO.X.recipe(OO, TO),
                      requires: [],
                      produces: PO.X.produces(OO, TO),
                      haveIngredients: 0 !== (MO & PO.W.HaveIngredients),
                      listed: 0 !== (MO & PO.W.Listed)
                    };
                  let IO = PO.X.requires(OO, TO);
                  for (TO += PO.X.BYTES; IO > 0; IO--) {
                    const MO = PO.Y.items(OO, TO);
                    HO.requires.push({
                      items: yH(OO, TO + PO.Y.BYTES, MO, DO),
                      amt: PO.Y.amount(OO, TO)
                    }), TO += PO.Y.BYTES + 2 * MO
                  }
                  SO.push(HO)
                }
                const HO = PO.cb.flags(OO, 0);
                if (null === MO.recipe || 0 === (HO & PO._.Detail)) return {
                  focus: MO,
                  recipes: SO,
                  detail: null
                };
                const IO = {},
                  uO = {};
                for (let QO = PO.cb.ingredients(OO, 0); QO > 0; QO--) {
                  const MO = PO.V.item(OO, TO),
                    SO = PO.V.from(OO, TO),
                    HO = PO.V.amount(OO, TO);
                  TO += PO.V.BYTES;
                  const kO = SO === PO.D ? null : yH(OO, TO, SO, DO);
                  if (null !== kO && (TO += 2 * SO), 0 === MO) continue;
                  const aO = DO.nameOfId(MO);
                  IO[aO] = HO, null !== kO && (uO[aO] = kO)
                }
                const {
                  name: kO,
                  BI: aO
                } = MO.recipe;
                return {
                  focus: MO,
                  recipes: SO,
                  detail: {
                    name: kO,
                    BI: aO,
                    craftAllTimes: PO.cb.craftAllTimes(OO, 0),
                    roomForOne: 0 !== (HO & PO._.RoomForOne),
                    resultStackable: Boolean(DO.getItemStat(kO, "stackable")),
                    amounts: IO,
                    ingredientsCraftedFrom: uO
                  }
                }
              }(kO, DO, MO), TO
            },
            setFocus(OO) {
              MO = OO;
              for (const DO of [...HO]) DO()
            },
            watchFocus: OO => (HO.add(OO), () => {
              HO.delete(OO)
            })
          }
        }(OO, DO);
      return {
        states: {
          inventory: KH(OO, (() => {
            const MO = OO.length;
            if (0 === MO) return wH;
            const TO = [];
            for (let DO = 0; DO < PO.qd; DO++) TO.push(UH(OO.slot(DO)));
            const SO = OO.slotIcon,
              HO = TO[OO.selectedSlot];
            0 !== SO && HO && (TO[OO.selectedSlot] = {
              ...HO,
              icon: DO.nameOfId(SO)
            });
            const IO = !0 === DO.getClientOption("creative");
            let uO = [],
              kO = null;
            if (MO > PO.qd) {
              for (let DO = PO.qd; DO < MO; DO++) uO.push(UH(OO.slot(DO)));
              kO = {
                type: null,
                pos: [...OO.WM],
                numSlots: MO - PO.qd,
                ironChest: null
              }
            } else IO && (uO = AH(DO));
            return {
              player: TO,
              chestOrCreative: uO,
              chest: kO,
              creative: IO,
              selectedSlot: OO.selectedSlot,
              freeSlots: OO.freeSlots()
            }
          }), (0, EH.i)("creative")),
          hotbar: KH(OO, (() => {
            if (0 === OO.length) return CH;
            const DO = [];
            for (let OO = 0; OO < pH; OO++) DO.push(HO(OO));
            return {
              items: DO,
              ammo: OO.amountOf("Ammo"),
              selectedSlot: OO.selectedSlot
            }
          }), (0, EH.e)("DisplayName", "GunStats")),
          crafting: KH(OO, IO.read, null, IO.watchFocus),
          heldItemAim: KH(OO, (() => {
            var TO;
            if (!MO()) return ZH;
            const SO = null === (TO = OO.held()) || void 0 === TO ? void 0 : TO.typeObj,
              HO = "Gun" === (null === SO || void 0 === SO ? void 0 : SO.type),
              IO = void 0 !== SO && void 0 !== DO.getItemStat(SO.name, "dashImpulse");
            return {
              gun: HO,
              aimable: HO || !0 === (null === SO || void 0 === SO ? void 0 : SO.showsAimingUi),
              chargeName: "Chargeable" === (null === SO || void 0 === SO ? void 0 : SO.type) ? SO.name : null,
              dashName: IO ? SO.name : null
            }
          }), null, (OO => function(OO, DO) {
            let MO = OO();
            return (0, XH.r)((() => {
              const TO = OO();
              TO !== MO && (MO = TO, DO(TO))
            }))
          }(MO, OO)))
        },
        events: {
          hotbarSlotRequested: (0, EH.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, EH.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, EH.b)("numkeyPressed"),
          inventoryDropRequested: (0, EH.b)("DropInvenItem"),
          chestToggled: (0, EH.b)("chestToggleFromServer"),
          chestRefreshed: (0, EH.b)("chestRefreshedFromServer", eH),
          inventorySynced: (0, EH.b)("syncedInvenFromServer", eH),
          enchantingTableOpened: (0, EH.b)("enchantingTable", (OO => {
            let {
              position: MO,
              dQ: TO
            } = OO;
            return {
              position: [...MO],
              blockName: DO.getMetaInfo(TO).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(DO) {
            OO.selectSlot(DO), OO.flush(TO)
          },
          removeInventoryItem(DO) {
            let {
              slot: MO,
              amount: TO,
              drop: HO
            } = DO;
            return SO(OO.remove(MO, TO, HO))
          },
          swapInventorySlots(DO) {
            let {
              a: MO,
              b: TO
            } = DO;
            return SO(OO.swap(MO, TO))
          },
          moveInventoryItem(DO) {
            let {
              from: MO,
              to: TO,
              amount: HO
            } = DO;
            return SO(OO.move(MO, TO, HO))
          },
          quickMoveInventoryItem(DO) {
            let {
              slot: MO,
              start: TO,
              end: HO,
              amount: IO
            } = DO;
            return SO(OO.quickMove(MO, TO, HO, IO))
          },
          closeChest() {
            OO.closeChest(), OO.flush(TO), uO.k.kL("chestClosedByPlayer")
          },
          focusCrafting(OO) {
            IO.setFocus(OO)
          },
          craftRecipe(DO) {
            let {
              name: MO,
              BI: TO,
              times: HO
            } = DO;
            return SO(OO.craft(MO, TO, HO))
          },
          salvageItem(DO) {
            let {
              slot: MO,
              name: TO,
              amount: HO
            } = DO;
            return SO(OO.salvage(MO, TO, HO))
          },
          enchantItem(DO) {
            let {
              slot: MO,
              level: TO,
              tablePos: SO
            } = DO;
            OO.enchant(MO, TO, SO)
          }
        },
        queries: {
          enchantingOffer(MO) {
            let {
              slot: TO,
              blockName: SO
            } = MO;
            return function(OO, DO, MO, TO) {
              const SO = OO.slot(MO);
              if (!SO || !DO.getClientOption("canCraft") || !(0, zH.l)(TO) || (0, zH.k)(SO.attributes)) return jH;
              const HO = (0, xH.enchantmentPerksOf)(DO.getItemId(SO.name));
              if (0 === HO.length) return jH;
              const IO = [];
              for (let uO = 0; uO < PH.c; uO++) {
                const {
                  commonProb: OO,
                  uncommonProb: DO,
                  rareProb: MO,
                  epicProb: SO,
                  legendaryProb: HO,
                  level: kO
                } = (0, zH.e)(TO, uO);
                IO.push({
                  level: kO,
                  odds: [OO, DO, MO, SO, HO].map((OO => 100 * OO))
                })
              }
              return {
                perks: [...HO],
                options: IO
              }
            }(OO, DO, TO, SO)
          }
        }
      }
    }
    const jH = Object.freeze({
      perks: [],
      options: []
    });

    function eH() {
      return null
    }

    function yH(OO, DO, MO, TO) {
      const SO = [];
      for (let HO = 0; HO < MO; HO++) {
        const MO = OO.getUint16(DO + 2 * HO, !0);
        0 !== MO && SO.push(TO.nameOfId(MO))
      }
      return SO
    }
    class iH {
      constructor(OO) {
        this.api = OO, this.positions = new Map, this.targeted = {
          wq: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Ez: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(OO) {
        let DO = this.positions.get(OO);
        return DO || (this.api.checkValid(OO) || this.api.isLocal(OO) ? (DO = [NaN, NaN, NaN], this.api.readPosition(OO, DO), this.positions.set(OO, DO), DO) : null)
      }
      hN() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [DO, MO] of this.positions) this.api.readPosition(DO, MO) || this.api.checkValid(DO) || this.api.isLocal(DO) || this.positions.delete(DO);
        const OO = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (PO.q.playerFlags(OO, 0) & PO.Fd.Breaking) && PO.q.breakingProgress(OO, 0) >= 0, this.isBreaking)
          for (let DO = 0; DO < 3; DO++) this.breaking[DO] = PO.q.breakingPos(OO, 0, DO)
      }
      refreshTarget() {
        const OO = this.api.apiView,
          DO = PO.q.targetBlockId(OO, 0);
        if (this.hasTarget = DO !== PO.Uc, this.hasTarget) {
          const MO = this.targeted;
          MO.wq = DO;
          for (let DO = 0; DO < 3; DO++) MO.position[DO] = PO.q.targetBlock(OO, 0, DO), MO.normal[DO] = PO.q.targetNormal(OO, 0, DO), MO.Ez[DO] = PO.q.targetAdjacent(OO, 0, DO)
        }
      }
      despawned(OO) {
        const DO = this.positions.get(OO);
        DO && !this.api.isLocal(OO) && (DO.fill(NaN), this.positions.delete(OO))
      }
    }
    var YH = MO(43824),
      WH = MO(43807),
      fH = MO(41688),
      NH = MO(38587);
    const lH = 1,
      dH = 2;
    class qH {
      constructor() {
        this.game = new NH.e, this.client = new NH.e, this.held = 0, this.movesFly = null
      }
      setGame(OO) {
        if (null === OO || "object" !== typeof OO) return !1;
        const {
          key: DO,
          value: MO
        } = OO;
        return "string" === typeof DO && (this.game.setBooleanType(DO, Boolean(MO)), !0)
      }
      setClient(OO, DO) {
        this.client.setBooleanType(OO, DO)
      }
      clearGame() {
        this.game = new NH.e, this.movesFly = null
      }
      setMovesFly(OO) {
        this.movesFly = OO
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? lH : 0) | (this.client._getTotalBooleanVal() ? dH : 0)
      }
      write(OO) {
        const DO = this.perms(),
          {
            movesFly: MO
          } = this;
        if (DO === this.held && null === MO) return !0;
        let TO = PO.Pb.Keep;
        return null !== MO && (TO = MO ? PO.Pb.On : PO.Pb.Off), !(!OO || !(0, PO.Ie)(OO, 0, TO, DO, MO ? 1 : 0)) && (this.held = DO, this.movesFly = null, !0)
      }
    }
    var hH = MO(44006);
    class rH {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = OO, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: kO.d,
          get y() {
            return DO()
          }
        }
      }
      get hasView() {
        const OO = this.api.apiView,
          DO = PO.q.viewProj;
        return 0 !== DO(OO, 0, 3) || 0 !== DO(OO, 0, 7) || 0 !== DO(OO, 0, 11) || 0 !== DO(OO, 0, 15)
      }
      get cameraPosition() {
        const OO = this.api.apiView,
          {
            eye: DO
          } = this;
        for (let MO = 0; MO < 3; MO++) DO[MO] = PO.q.eye(OO, 0, MO);
        return DO
      }
      get cameraDirection() {
        const OO = this.api.apiView,
          DO = PO.q.viewProj,
          MO = DO(OO, 0, 3),
          TO = DO(OO, 0, 7),
          SO = DO(OO, 0, 11),
          HO = Math.hypot(MO, TO, SO),
          {
            forward: IO
          } = this;
        return HO > 0 && (IO[0] = MO / HO, IO[1] = TO / HO, IO[2] = SO / HO), IO
      }
      get cameraHeading() {
        return PO.q.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return PO.q.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return PO.q.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return PO.q.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(OO) {
        return this.screenPos(OO, !0)
      }
      screenPos(OO, DO) {
        this.clip(OO, DO);
        const {
          clipX: MO,
          clipY: TO,
          clipW: SO
        } = this;
        if (SO > 0) {
          const OO = MO / SO * 50,
            DO = -TO / SO * 50;
          return Math.abs(OO) <= this.screenBandPct.x && Math.abs(DO) <= this.screenBandPct.y ? {
            x: 50 + OO,
            y: 50 + DO
          } : this.clampToBand(OO, DO)
        }
        const HO = this.cameraPosition,
          IO = Math.hypot(OO[0] - HO[0], OO[1] - HO[1], OO[2] - HO[2]),
          uO = this.api.apiView,
          kO = PO.q.viewProj,
          aO = IO > 0 ? MO / IO : 0,
          QO = IO > 0 ? -TO / IO : 0,
          LO = Math.hypot(kO(uO, 0, 1), kO(uO, 0, 5), kO(uO, 0, 9)),
          gO = aO / Math.hypot(kO(uO, 0, 0), kO(uO, 0, 4), kO(uO, 0, 8)),
          zO = QO / LO,
          EO = !(Math.abs(gO) >= .001 || Math.abs(zO) >= .001);
        return this.clampToBand(aO, EO ? -(LO || 1) : QO)
      }
      projectDirectionToScreenPos(OO) {
        if (!this.hasView) return;
        const DO = this.cameraPosition,
          MO = this.along;
        for (let TO = 0; TO < 3; TO++) MO[TO] = DO[TO] + 10 * OO[TO];
        return this.screenPos(MO, !1)
      }
      projectWorldPosToViewport(OO) {
        this.clip(OO, !0);
        const {
          clipX: DO,
          clipY: MO,
          clipW: TO
        } = this;
        return TO > 0 ? {
          x: 50 + DO / TO * 50,
          y: 50 - MO / TO * 50
        } : null
      }
      clip(OO, DO) {
        DO && (0, hH.e)();
        const MO = this.api.apiView,
          TO = OO[0] - PO.q.origin(MO, 0, 0),
          SO = OO[1] - PO.q.origin(MO, 0, 1),
          HO = OO[2] - PO.q.origin(MO, 0, 2),
          IO = PO.q.viewProj;
        this.clipX = IO(MO, 0, 0) * TO + IO(MO, 0, 4) * SO + IO(MO, 0, 8) * HO + IO(MO, 0, 12), this.clipY = IO(MO, 0, 1) * TO + IO(MO, 0, 5) * SO + IO(MO, 0, 9) * HO + IO(MO, 0, 13), this.clipW = IO(MO, 0, 3) * TO + IO(MO, 0, 7) * SO + IO(MO, 0, 11) * HO + IO(MO, 0, 15)
      }
      clampToBand(OO, DO) {
        return (0, kO.h)(OO, DO, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var cH = MO(7749);
    const JH = new TextEncoder,
      BH = new Uint8Array(PO.I * PO.G);
    class mH {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(OO) {
        this.buttons = OO, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(OO) {
        if (this.held) return;
        const DO = new Uint8Array(PO.I),
          MO = new Uint8Array(PO.I);
        let TO = 0,
          SO = 0;
        for (const {
            id: HO,
            keycode: IO
          }
          of this.buttons) {
          if (TO === PO.I) break;
          const {
            read: OO,
            written: uO
          } = JH.encodeInto(HO, BH.subarray(SO, SO + PO.G));
          if (OO < HO.length) continue;
          const kO = cH.i[IO];
          DO[TO] = "number" === typeof kO ? kO : 0, MO[TO] = uO, TO++, SO += uO
        }
        this.held = (0, PO.re)(OO, 0, TO, DO, MO, BH.subarray(0, SO))
      }
    }

    function FH(OO, DO, MO) {
      const TO = JH.encode(DO);
      return TO.length <= PO.G && function(OO, DO, MO, TO) {
        return (0, HS.c)(), (0, PO.yf)(OO, DO, MO, TO)
      }(OO, 0, MO ? 1 : 0, TO)
    }
    const tH = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      oH = new TextDecoder,
      vH = new TextEncoder,
      VH = new Uint8Array(0),
      bH = [0, 0, 0],
      GH = {
        off: PO.Hd.Off,
        key: PO.Hd.Key,
        touch: PO.Hd.Touch
      };
    class nH {
      constructor(OO) {
        var DO;
        this.options = OO, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new mH, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = jO.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new qH, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.xL = OO => {
          if ((0, EO.k)(OO)) throw OO;
          this.onError(OO)
        }, this.api = OO.api, this.tables = OO.tables, this.onError = null !== (DO = OO.onError) && void 0 !== DO ? DO : OO => {
          console.error("Error in client game callback", OO)
        }, this.renderFrame = new rH(this.api, OO.screenBandY), this.live = new iH(this.api), this.chunks = new mM(this.api.memory, (() => this.api.apiView)), this.items = new YS({
          api: this.api,
          tables: OO.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: OO.beforeOp
        });
        const MO = () => this.stopped() ? null : this.cmd,
          TO = () => this.sessionLive;
        this.entityInfoWatch = new HH({
          cmd: MO,
          onError: this.onError
        }), this.entityInfo = new IH({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: TO
        }), this.particles = new vS({
          cmd: MO,
          isSessionLive: TO,
          onError: this.onError
        }), this.clientApi = new KS({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: OO.tables,
          cmd: MO,
          sendCmd: () => this.sendCmd(),
          isSessionLive: TO,
          beforeWrite: () => {
            var DO;
            if (this.stopped()) return !1;
            const MO = this.generation;
            return !1 !== (null === (DO = OO.beforeWrite) || void 0 === DO ? void 0 : DO.call(OO)) && MO === this.generation
          },
          playerDbId: () => {
            const OO = this.session;
            if (null === OO) throw new Error("No game session has started, so the local player has no DB id");
            return OO.playerDbId
          },
          playSound: OO.playSound,
          preloadSounds: OO.preloadSounds,
          hasPackModel: OO.hasPackModel,
          connectionSuspended: OO.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new jM({
          api: this.api,
          reportError: DO => {
            var MO;
            this.xL(DO), null === (MO = OO.reportCameraFault) || void 0 === MO || MO.call(OO, DO)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: OO.cameraScreen,
          showFacing: OO.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= RH(this.items, this.tables, (() => this.localPlayerAlive()), this.xL), this.itemSources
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
      clickCodeBlock(OO) {
        const DO = this.sessionLive ? this.sendCmd() : null;
        return null !== DO && (MO = DO, TO = 0, SO = OO[0], HO = OO[1], IO = OO[2], (0, HS.c)(), (0, PO.Be)(MO, TO, SO, HO, IO));
        var MO, TO, SO, HO, IO
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(OO) {
        const DO = this.liveCmd();
        return null === DO ? (this.pendingZoom = OO, !1) : (this.pendingZoom = null, (0, PO.wg)(DO, 0, OO, 1))
      }
      EY(OO) {
        const DO = this.stopped() ? null : this.cmd;
        return null !== DO && (0, PO.pg)(DO, 0, OO ? 1 : 0)
      }
      respawn() {
        const OO = this.sessionLive ? this.sendCmd() : null;
        return null !== OO && (DO = OO, MO = 0, (0, HS.c)(), (0, PO.Kf)(DO, MO));
        var DO, MO
      }
      bindCustomButtonKeys(OO) {
        this.customButtons.set(OO)
      }
      pressCustomButton(OO, DO) {
        const MO = this.sessionLive ? this.sendCmd() : null;
        return null !== MO && FH(MO, OO, DO)
      }
      padMove(OO, DO, MO, TO, SO, HO) {
        const IO = this.liveCmd();
        return null !== IO && (0, PO.gf)(IO, 0, OO, DO, MO, TO, SO, HO)
      }
      thirdPersonFor(OO) {
        const DO = this.liveCmd();
        return null !== DO && (0, PO.Bg)(DO, 0, null !== OO && void 0 !== OO ? OO : 1 / 0)
      }
      send(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== TO && IS(TO, MO ? zO.qd : 0, OO, (0, CM.h)(DO))
      }
      socketAttached(OO) {
        this.openSocket = OO, this.socketLeftSinceAttach = !1
      }
      socketDetached(OO) {
        this.openSocket === OO && (this.openSocket = 0)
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
      attach(OO) {
        const DO = () => OO.isStopped;
        this.stopped = DO, this.cmd = OO.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const MO = this.api.apiView;
        this.overflowGen = PO.q.eventOverflowGen(MO, 0), this.resyncOwed = 0 !== PO.q.eventOverflowMask(MO, 0), OO.setGameHost(this), OO.setEventWalker((OO => {
          this.api.walk(OO, this, DO)
        }))
      }
      watchPromptPick(OO) {
        this.promptWatch = OO, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : OI(PO.q.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? PO.nc.None : PO.q.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : PO.q.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === OO || OO >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, OO, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(OO) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(OO)
      }
      netEvent(OO) {
        "connection" === OO.type ? OO.phase === zO.D.Activated && OO.conn !== this.activeConn && OO.conn > this.closedThrough ? (this.endSession(), this.activeConn = OO.conn, this.endGameGrants(), this.dropGameCamera()) : OO.phase !== zO.D.Left && OO.phase !== zO.D.Closed || OO.conn !== this.activeConn ? OO.phase === zO.D.Resumed && 0 !== this.activeConn && OO.conn > this.closedThrough && (this.activeConn = OO.conn) : this.closeGame() : OO.conn === this.activeConn && 0 !== OO.conn && (OO.xu === WH.s ? this.gunHit(OO.payload) : OO.xu === uH.ic.EditItemCraftingRecipes || OO.xu === WH.O ? this.items.touch() : (this.serverOptions(OO), this.gameMessage(OO)));
        const DO = this.options.onNetEvent;
        DO && this.guard((() => {
          DO(OO)
        }))
      }
      serverOptions(OO) {
        const DO = this.options.serverOptions,
          MO = DO ? this.decoded(kH, OO) : null;
        if (DO && MO) {
          this.guard((() => {
            DO.applyNewClientOptions(MO)
          }));
          const OO = MO.holdThirdPerson;
          void 0 !== OO && (this.thirdPersonWanted = OO, this.writeOwedThirdPerson())
        }
      }
      gameMessage(OO) {
        let DO = null;
        try {
          DO = function(OO) {
            if ("message" !== OO.type || OO.xu !== uH.ic.GameCodeMessage || OO.payloadKind !== zO.hc.Msgpack) return null;
            const DO = (0, CM.d)(OO.payload);
            if (null === DO || "object" !== typeof DO || "string" !== typeof DO.messageType) throw new Error("GameCodeMessage without a messageType");
            return DO
          }(OO)
        } catch (MO) {
          this.sessionLive && this.onError(MO)
        }
        if (DO) {
          const {
            messageType: OO,
            data: MO
          } = DO;
          if ((0, yO.i)(OO)) return void this.guard((() => {
            (0, yO.e)(OO, MO)
          }));
          "freeCamPerms" === OO && this.freeCam.setGame(MO) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (DO => {
            DO.onReceivedMessageFromServer(OO, MO)
          }))
        }
      }
      decoded(OO, DO) {
        try {
          return OO(DO)
        } catch (MO) {
          return this.onError(MO), null
        }
      }
      setClientFreeCameraGrant(OO, DO) {
        this.freeCam.setClient(OO, DO), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(OO) {
        this.freeCam.setMovesFly(OO), this.writeFreeCam()
      }
      setBlockHighlight(OO) {
        this.highlight = OO, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const OO = this.thirdPersonWanted;
        OO !== this.thirdPersonHeld && this.thirdPersonFor(OO ? void 0 : 0) && (this.thirdPersonHeld = OO)
      }
      writeOwedHighlight() {
        const OO = this.liveCmd();
        if (null === OO || !this.highlightOwed) return;
        const DO = this.highlight;
        this.highlightOwed = null === DO ? !(0, PO.Ve)(OO, 0, bH, bH, 0) : !(0, PO.Ve)(OO, 0, DO.pos, DO.normal, 1)
      }
      localPlayerBound(OO) {
        var DO, MO;
        if (0 === this.activeConn || this.sessionLive && OO === this.boundId) return;
        const TO = this.sessionLive;
        let SO, IO, uO, kO;
        this.endSession(), TO && this.restartGameCamera();
        try {
          var aO;
          this.session = null;
          const OO = this.options.sessionInfo(this.activeConn);
          if (this.session = OO, !OO) return;
          SO = OO.gameNameWithVariation, IO = null !== (aO = (0, HO.Rb)(SO)) && void 0 !== aO ? aO : void 0, uO = (0, eO.q)(OO.lobbyName), kO = (0, eO.H)(OO.lobbyName)
        } catch (wO) {
          return void this.onError(wO)
        }
        const QO = {
          localPlayerId: String(OO)
        };
        let LO = {},
          gO = [];
        try {
          var zO, EO;
          LO = null !== (zO = null === (EO = this.options.gameFactory((0, HO.Xb)(SO))) || void 0 === EO ? void 0 : EO(kO, uO, IO, QO)) && void 0 !== zO ? zO : {}
        } catch (wO) {
          this.xL(wO)
        }
        try {
          var PO, xO;
          gO = function(OO, DO) {
            return Object.values({
              ...OO,
              ...DO
            }).filter((OO => null !== OO))
          }(null === (PO = (xO = this.options).defaultPlugins) || void 0 === PO ? void 0 : PO.call(xO, kO, uO, IO, QO), LO.plugins)
        } catch (wO) {
          this.xL(wO)
        }
        const XO = [LO, ...gO];
        this.owners = XO, this.tickers = XO.filter((OO => void 0 !== OO.fL)), this.renderers = XO.filter((OO => void 0 !== OO.onAfterRender)), this.receivers = XO.filter((OO => void 0 !== OO.onReceivedMessageFromServer)), this.writeAltVeto(XO), this.writeHooks(XO), this.writePublicLobby(kO), this.writeLocalDbId(null !== (DO = null === (MO = this.session) || void 0 === MO ? void 0 : MO.playerDbId) && void 0 !== DO ? DO : null), this.boundId = OO, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(XO, (OO => {
          var DO;
          null === (DO = OO.onCreate) || void 0 === DO || DO.call(OO, this.clientApi)
        }));
        const pO = this.generation;
        setTimeout((() => {
          pO === this.generation && !0 === this.tables.getClientOption("creative") && AH(this.tables)
        }), 0)
      }
      chunkSlot(OO, DO, MO, TO, SO, HO) {
        this.chunks.apply(OO, DO, MO, TO, SO, HO)
      }
      entityAdded(OO) {
        var DO;
        this.entityInfo.stale(OO), null === (DO = this.options.replayEntities) || void 0 === DO || DO.entityAdded(OO)
      }
      entityInfoChanged(OO) {
        var DO;
        this.entityInfo.stale(OO), null === (DO = this.options.replayEntities) || void 0 === DO || DO.entityInfoChanged(OO)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const OO = performance.now();
          this.round(this.tickers, DI), (0, XH.c)(performance.now() - OO)
        }
      }
      afterWalk(OO) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const DO = this.options.replayEntities;
        DO && this.guard((() => {
          this.entityInfoWatch.want(SH, DO.wantsWatch), DO.flush(this.entityInfoWatch.on)
        }));
        const MO = this.api.apiView,
          TO = PO.q.frameMs(MO, 0);
        fH.i.frame(TO, PO.q.heading(MO, 0), PO.q.pitch(MO, 0), fH.f[OO]);
        const SO = (0, XH.g)(OO, TO);
        if (null !== SO) {
          const OO = this.renderFrame;
          this.guard((() => {
            (0, QH.d)().turnDamageIndicators(OO.cameraHeading), (0, QH.d)().turnSoundCues(OO.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(SO)
          })), this.round(this.renderers, (DO => {
            DO.onAfterRender(SO, OO)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== SO)
        } catch (IO) {
          this.xL(IO)
        }
        this.showZoom(), this.items.flush(this.xL), this.writePromptWatch(), this.writeCustomButtons();
        const HO = this.ticks;
        this.ticks = 0, (0, XH.f)(HO, OO, SO, this.xL)
      }
      entityRemoved(OO) {
        this.live.despawned(OO), this.entityInfo.removed(OO)
      }
      ackEventOverflow() {
        const OO = this.api.apiView,
          DO = PO.q.eventOverflowGen(OO, 0),
          MO = DO - this.overflowGen >>> 0;
        if (0 === MO && !this.resyncOwed) return;
        this.overflowGen = DO;
        const TO = PO.q.eventOverflowMask(OO, 0),
          SO = this.cmd;
        0 === TO || null === SO || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, PO.Ge)(SO, 0, TO);
        const HO = this.options.onEventOverflow;
        0 !== MO && HO && this.guard((() => {
          HO(TO, MO)
        }))
      }
      gameCall(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        if (OO === PO.ac.Director) try {
          return this.scriptedCamera.call(DO, MO, TO, SO, HO, IO)
        } catch (aO) {
          return this.xL(aO), PO.gb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return OO === PO.ac.AltVeto ? PO.k.Allow : 0;
        try {
          return this.callGames(OO, DO, MO, TO, SO, HO, IO, uO)
        } catch (aO) {
          throw (0, EO.k)(aO) && (this.fault = aO), aO
        }
      }
      takeFault() {
        const OO = this.fault;
        return this.fault = void 0, OO
      }
      callGames(OO, DO, MO, TO, SO, HO, IO, uO) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: kO
        } = this.options, aO = String(this.boundId);
        switch (OO) {
          case PO.ac.AltVeto:
          case PO.ac.AltAction: {
            const uO = 0 !== IO,
              [QO, LO, gO] = uO ? [DO, MO, TO] : [void 0, void 0, void 0],
              zO = uO ? kO.nameOfId(SO) : "Air",
              EO = OI(HO);
            if (OO === PO.ac.AltAction) return this.first((OO => {
              var DO;
              return null === (DO = OO.onPlayerAltAction) || void 0 === DO ? void 0 : DO.call(OO, aO, QO, LO, gO, zO, EO)
            })), 0;
            const xO = this.first((OO => {
              var DO;
              return null === (DO = OO.onPlayerAttemptAltAction) || void 0 === DO ? void 0 : DO.call(OO, aO, QO, LO, gO, zO, EO)
            }));
            return "preventAction" === xO ? PO.k.Prevent : "preventPlacement" === xO ? PO.k.PreventPlacement : PO.k.Allow
          }
          case PO.ac.Click: {
            const OO = uO,
              QO = 0 !== (OO & PO.S.Alt),
              LO = 0 !== (OO & PO.S.HasPos),
              gO = LO ? kO.nameOfId(SO) : "Air",
              [zO, EO, xO] = LO ? [DO, MO, TO] : [null, null, null],
              XO = OI(HO),
              pO = 0 !== (OO & PO.S.Up),
              wO = OI(IO);
            if (0 === (OO & PO.S.AttackOnly) && this.first((OO => {
                var DO, MO;
                return pO ? null === (DO = OO.onPlayerClickUp) || void 0 === DO ? void 0 : DO.call(OO, aO, QO, zO, EO, xO, gO, XO) : null === (MO = OO.onPlayerClick) || void 0 === MO ? void 0 : MO.call(OO, aO, QO, zO, EO, xO, gO, XO)
              })), !pO && !QO && null !== wO) {
              const OO = this.clientApi.getPositionView(wO),
                DO = OO ? [OO[0], OO[1], OO[2]] : [0, 0, 0];
              this.first((OO => {
                var MO;
                return null === (MO = OO.onPlayerAttackEntity) || void 0 === MO ? void 0 : MO.call(OO, aO, wO, DO)
              }))
            }
            return 0
          }
          case PO.ac.ChangeBlock: {
            const OO = kO.nameOfId(SO),
              IO = kO.nameOfId(HO);
            return this.first((SO => {
              var HO;
              return null === (HO = SO.onPlayerChangeBlock) || void 0 === HO ? void 0 : HO.call(SO, aO, DO, MO, TO, OO, IO)
            })), 0
          }
          case PO.ac.DropItem: {
            const OO = kO.nameOfId(DO);
            return this.first((DO => {
              var SO;
              return null === (SO = DO.onPlayerDropItem) || void 0 === SO ? void 0 : SO.call(DO, aO, OO, MO, TO)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${OO}`)), 0
        }
      }
      changeBlockFail(OO, DO, MO, TO, SO, HO, IO) {
        const uO = SO === PO.Nc ? null : oH.decode(this.api.eventBytes(HO, Math.min(SO, IO)));
        this.failures.push({
          sO: [OO, DO, MO],
          AO: TO,
          RO: uO
        })
      }
      changeBlockFailEnd() {
        const OO = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (DO => {
          var MO;
          null === (MO = DO.onChangeBlockFail) || void 0 === MO || MO.call(DO, OO)
        })), this.kL("blockChangeRefused", null), this.kL("EditBoard", {
          pos: null
        }), this.kL("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(OO, DO, MO, TO, SO, HO) {
        OO === PO.tc.ChestOpened ? this.items.chestOpened(MO, TO, SO) : OO !== PO.tc.Synced && OO !== PO.tc.ChestClosed && OO !== PO.tc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(OO, DO, MO, TO) {
            switch (OO) {
              case PO.tc.Synced:
                uO.k.kL("syncedInvenFromServer");
                break;
              case PO.tc.ChestOpened:
              case PO.tc.ChestClosed:
                uO.k.kL("chestToggleFromServer", OO === PO.tc.ChestOpened, !0);
                break;
              case PO.tc.ChestRefreshed:
                uO.k.kL("chestRefreshedFromServer");
                break;
              case PO.tc.EnchantingTable:
                uO.k.kL("enchantingTable", {
                  dQ: TO,
                  position: MO
                });
                break;
              case PO.tc.HotbarRequest:
                uO.k.kL("setSelectedInventorySlotI", DO, !0);
                break;
              case PO.tc.Scrolled:
                uO.k.kL("ScrollInventorySlot", DO);
                break;
              case PO.tc.NumberKey:
                uO.k.kL("numkeyPressed", DO + 1);
                break;
              case PO.tc.DropRequested:
                uO.k.kL("DropInvenItem", 0 !== DO);
                break;
              default:
                throw new EO.d(`InventoryEvent of no kind: what ${OO}`)
            }
          }(OO, DO, [MO, TO, SO], HO)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(OO, DO, MO, TO) {
        this.kL("shotPlayer", {
          playerId: String(OO),
          damage: DO,
          wasCrit: 0 !== TO,
          distance: MO
        })
      }
      localHurt(OO, DO, MO) {
        if (0 === (MO & zO.Kb.Watched)) this.kL("closeShopOnDamaged", null);
        else if (!(0, YO.f)()) return;
        this.guard((() => {
          uO.k.kL("damagedByOtherPlayer", {
            pD: null,
            direction: Number.isNaN(DO) ? null : DO,
            tM: OO
          })
        }))
      }
      attackHit(OO, DO, MO, TO, SO) {
        this.guard((() => {
          uO.k.kL("yourAttackHit", {
            SO: TO,
            screenPos: this.renderFrame.projectDirectionToScreenPos([OO, DO, MO]),
            hitSelf: SO
          })
        }))
      }
      physicsType(OO) {
        this.localPhysicsType = OO, this.kL("PlayerPhysicsTypeUpdate", OO)
      }
      vehicleEffect(OO, DO, MO, TO, SO) {
        this.guard((() => {
          OO === zO.Ed.UPDATE ? (0, WO.k)(DO, {
            icon: MO,
            level: TO,
            displayName: null,
            durationMs: SO
          }) : iO.c.remove(DO)
        }))
      }
      zoomChanged(OO) {
        this.zoom = OO, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.kL("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.kL("showBottomMessage", tH)
      }
      showZoom() {
        const OO = this.scriptedCamera.holdsView();
        !this.zoomUnshown || OO && this.zoomHeld || (this.zoomUnshown = !1, this.kL("cameraZoomSet", this.zoom)), this.zoomHeld = OO
      }
      gunHit(OO) {
        this.guard((() => {
          const {
            pD: DO,
            wD: MO
          } = (0, YH.e)(WH.s, OO);
          uO.k.kL("damagedByOtherPlayer", {
            pD: DO,
            direction: MO
          })
        }))
      }
      uiEvent(OO, DO, MO, TO, SO, HO, IO, uO) {
        this.guard((() => {
          LH(OO, DO, [MO, TO, SO], HO, this.items, this.options.tables, (() => oH.decode(this.api.eventBytes(IO, uO))))
        }))
      }
      writeAltVeto(OO) {
        const DO = this.cmd;
        if (!DO) return;
        let MO;
        try {
          MO = function(OO, DO) {
            const MO = new Set;
            let TO = !1;
            for (const SO of OO)
              if (SO.onPlayerAttemptAltAction) {
                if (TO = !0, !SO.altVetoBlocks) return {
                  mode: PO.ie.All,
                  roots: []
                };
                for (const OO of SO.altVetoBlocks) MO.add(DO.getMetaInfo(OO).rootId)
              } return TO ? MO.size > PO.Gc ? {
              mode: PO.ie.All,
              roots: []
            } : {
              mode: PO.ie.Filter,
              roots: [...MO]
            } : {
              mode: PO.ie.Off,
              roots: []
            }
          }(OO, this.options.tables)
        } catch (SO) {
          this.onError(SO), MO = {
            mode: PO.ie.All,
            roots: []
          }
        }
        if (MO.mode === PO.ie.Off && !this.vetoSet) return;
        const TO = new Uint8Array(new Uint32Array(MO.roots).buffer);
        (0, PO.Vf)(DO, 0, MO.mode, MO.roots.length, TO) ? this.vetoSet = MO.mode !== PO.ie.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(OO) {
        const DO = this.cmd;
        if (!DO) return;
        const MO = function(OO) {
          let DO = 0;
          for (const MO of OO) MO.onPlayerAltAction && (DO |= 1 << PO.ac.AltAction), (MO.onPlayerClick || MO.onPlayerClickUp || MO.onPlayerAttackEntity) && (DO |= 1 << PO.ac.Click), MO.onPlayerChangeBlock && (DO |= 1 << PO.ac.ChangeBlock), MO.onPlayerDropItem && (DO |= 1 << PO.ac.DropItem);
          return DO
        }(OO);
        (0 !== MO || this.hooksSet) && ((0, PO.cg)(DO, 0, MO) ? this.hooksSet = 0 !== MO : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const OO = this.cmd;
        OO && !this.stopped() && this.customButtons.write(OO)
      }
      writePromptWatch() {
        const OO = this.cmd,
          DO = this.promptWatch;
        DO !== this.promptWatchSent && OO && !this.stopped() && (0, PO.Jg)(OO, 0, GH[DO]) && (this.promptWatchSent = DO)
      }
      writePublicLobby(OO) {
        const DO = this.cmd;
        DO && OO !== this.writtenPublicLobby && ((0, PO.sg)(DO, 0, OO ? 1 : 0) ? this.writtenPublicLobby = OO : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(OO) {
        const DO = this.cmd;
        DO && ((0, PO.ig)(DO, 0, null === OO ? 0 : 1, null === OO ? VH : vH.encode(OO)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(OO) {
        const DO = this.generation;
        for (const TO of this.owners) {
          if (DO !== this.generation) break;
          try {
            const DO = OO(TO);
            if (void 0 !== DO) return DO
          } catch (MO) {
            this.xL(MO)
          }
        }
      }
      kL(OO, DO) {
        this.guard((() => {
          uO.k.kL(OO, DO)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (OO) {
          this.xL(OO)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (OO) {
          this.xL(OO)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = jO.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const OO = this.owners;
        let DO;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (TO) {
          DO = TO
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (TO) {
          DO ??= TO
        }
        this.round(OO, MI, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (TO) {
          DO ??= TO
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (TO) {
          DO ??= TO
        }
        const MO = this.options.onSessionEnd;
        if (MO) try {
          MO()
        } catch (TO) {
          this.onError(TO)
        }
        void 0 !== DO && this.xL(DO)
      }
      round(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = this.generation;
        for (const HO of OO) {
          if (TO !== this.generation) break;
          try {
            DO(HO)
          } catch (SO) {
            MO ? this.onError(SO) : this.xL(SO)
          }
        }
      }
      guard(OO) {
        try {
          OO()
        } catch (DO) {
          this.xL(DO)
        }
      }
    }

    function OI(OO) {
      return OO === PO.Rc ? null : String(OO)
    }

    function DI(OO) {
      OO.fL(zO.yd)
    }

    function MI(OO) {
      var DO;
      null === (DO = OO.onClose) || void 0 === DO || DO.call(OO)
    }

    function TI(OO, DO) {
      OO.watch((() => {
        const MO = function(OO) {
          const DO = [],
            MO = Math.min(pH, OO.length);
          for (let SO = 0; SO < MO; SO++) {
            var TO;
            const MO = null === (TO = OO.slot(SO)) || void 0 === TO ? void 0 : TO.typeObj,
              HO = MO ? (0, xH.gunTypeOf)(MO.id) : void 0;
            void 0 !== HO && DO.push(ET[HO])
          }
          return DO
        }(OO);
        MO.length > 0 && (DO.preload(MO.flatMap((OO => qT(OO)))), DO.preload(qT(PT)))
      }))
    }
    const SI = "lavaEnter",
      HI = "lavaExit",
      II = "lavaPop",
      uI = [SI, HI, II];
    const kI = [...uI, ...eT];
    var aI = MO(38528),
      QI = MO(7799),
      LI = MO(13260),
      gI = MO(38559);

    function zI(OO) {
      const DO = (0, aI.countDecodesAs)(new QI.Howl({
          src: [...(0, LI.x)(OO).src],
          pool: 15,
          preload: !1
        }), "sound"),
        MO = DO.load.bind(DO);
      return DO.load = () => (DO._preload = !0, (0, gI.e)(OO), MO()), DO
    }

    function EI(OO, DO, MO) {
      const TO = OO.listener;
      if (TO.positionX) PI(TO.positionX, DO, MO, 0), PI(TO.positionY, DO, MO, 1), PI(TO.positionZ, DO, MO, 2), PI(TO.forwardX, DO, MO, 3), PI(TO.forwardY, DO, MO, 4), PI(TO.forwardZ, DO, MO, 5), PI(TO.upX, DO, MO, 6), PI(TO.upY, DO, MO, 7), PI(TO.upZ, DO, MO, 8);
      else {
        let OO = !1;
        for (let TO = 0; TO < 9; TO++) OO ||= DO[TO] !== MO[TO];
        OO && (TO.setPosition(DO[0], DO[1], DO[2]), TO.setOrientation(DO[3], DO[4], DO[5], DO[6], DO[7], DO[8]), MO.set(DO))
      }
    }

    function PI(OO, DO, MO, TO) {
      DO[TO] !== MO[TO] && (OO.value = DO[TO], MO[TO] = DO[TO])
    }
    class xI {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(OO) {
        this.pose.set(OO);
        const DO = QI.Howler.ctx;
        return !!DO && (DO !== this.watchedCtx && (this.watchedCtx = DO, this.written.fill(Number.NaN), DO.addEventListener("statechange", (() => {
          "running" === DO.state && EI(DO, this.pose, this.written)
        }))), "running" === DO.state && EI(DO, OO, this.written), !0)
      }
      muffle(OO) {
        (0, aT.e)(OO)
      }
      muffleSound(OO, DO, MO) {
        (0, kT.e)(OO, DO, MO)
      }
    }
    var XI = MO(41918);
    class pI {
      constructor(OO) {
        this.screen = OO, this.hidesHud = !1
      }
      show(OO, DO) {
        this.screen.setFade(OO.colour, OO.alpha), this.screen.setLetterbox(!0 === DO.letterbox, OO.alpha < 1), this.setHudHidden(!0 === DO.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(OO) {
        this.hidesHud !== OO && (this.hidesHud = OO, VM.e.set({
          isUiHiddenByCamera: OO
        }))
      }
    }
    let wI = null,
      CI = null;

    function ZI() {
      return null === wI && (wI = document.createElement("div"), wI.className = "WasmCameraLayer", wI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(wI)), wI
    }

    function KI() {
      return CI ??= new pI(new XI.g(ZI)), CI
    }

    function UI() {
      var OO;
      null === (OO = CI) || void 0 === OO || OO.clear(), sI(null)
    }

    function sI(OO) {
      VM.e.get("scriptedCameraFacing") !== OO && VM.e.set({
        scriptedCameraFacing: OO
      })
    }
    var AI = MO(9713),
      RI = MO(9620),
      jI = MO(43848),
      eI = MO(44190),
      yI = MO(6199);
    const iI = Object.entries(PO.$b).reduce(((OO, DO) => {
      let [MO, TO] = DO;
      return OO[TO] = MO, OO
    }), []);

    function YI(OO, DO) {
      var MO;
      return 0 !== ((null !== (MO = OO.itemFlags[DO]) && void 0 !== MO ? MO : 0) & PO.vc.Stackable)
    }
    const WI = /^(0|[1-9][0-9]*)$/,
      fI = {
        displayName: (OO, DO) => (0, xH.displayNameOf)(DO),
        description: (OO, DO) => (0, xH.descriptionOf)(DO),
        type: (OO, DO) => (0, xH.itemTypeOf)(DO),
        clipSize: (OO, DO) => (0, xH.clipSizeOf)(DO),
        armourReduction: (OO, DO) => (0, xH.armourReductionOf)(DO),
        dashImpulse: (OO, DO) => (0, xH.dashImpulseOf)(DO),
        scopeType: (OO, DO) => (0, xH.scopeTypeOf)(DO),
        stackable: YI,
        harvestType: (OO, DO) => iI[OO.blockHarvestTypes[DO]],
        harvestLevel: (OO, DO) => {
          const MO = OO.blockHarvestLevels[DO];
          return MO === PO.Ac ? void 0 : MO
        },
        harvests: (OO, DO) => {
          var MO;
          const TO = null !== (MO = OO.itemHarvests[DO]) && void 0 !== MO ? MO : 0;
          return 0 !== TO ? iI[TO] : void 0 === (0, xH.harvestsNullLevelOf)(DO) ? void 0 : null
        },
        level: (OO, DO) => {
          var MO, TO;
          const SO = null !== (MO = OO.itemLevels[DO]) && void 0 !== MO ? MO : PO.Ac;
          return SO !== PO.Ac ? SO : null !== (TO = (0, xH.harvestsNullLevelOf)(DO)) && void 0 !== TO ? TO : void 0
        }
      };

    function NI(OO, DO, MO) {
      return dI(new Uint8Array(Math.floor(OO.length / DO)), OO, DO, MO)
    }

    function lI(OO, DO, MO) {
      return dI(new Uint16Array(Math.floor(OO.length / DO)), OO, DO, MO)
    }

    function dI(OO, DO, MO, TO) {
      const SO = new DataView(DO.buffer, DO.byteOffset, DO.byteLength);
      for (let HO = 0; HO < OO.length; HO++) OO[HO] = TO(SO, HO * MO);
      return OO
    }
    class qI {
      constructor(OO, DO) {
        this.options = DO, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = OO => {
          const DO = this.idOf(OO);
          if (void 0 === DO) throw new Error(`No item is named ${OO}, an item's root`);
          return DO
        };
        const MO = DO => {
            const MO = DO();
            return new Uint8Array(OO.memory().buffer, OO.scratch(), MO).slice()
          },
          TO = (new TextDecoder).decode(MO((() => OO.queries.itemNames()))).split("\n"),
          SO = MO((() => OO.queries.blockProps())),
          HO = MO((() => OO.queries.itemProps()));
        this.props = {
          blockFlags: NI(SO, PO.x.BYTES, PO.x.flags),
          blockHarvestTypes: NI(SO, PO.x.BYTES, PO.x.harvestType),
          blockHarvestLevels: NI(SO, PO.x.BYTES, PO.x.harvestLevel),
          blockAttachedTops: lI(SO, PO.x.BYTES, PO.x.attachedTop),
          itemFlags: NI(HO, PO.yc.BYTES, PO.yc.flags),
          itemHarvests: NI(HO, PO.yc.BYTES, PO.yc.harvests),
          itemLevels: NI(HO, PO.yc.BYTES, PO.yc.level)
        }, (0, yI.n)(Object.freeze(TO)), (0, eI.e)()
      }
      idOf(OO) {
        if ("number" === typeof OO) return void 0 === (0, yI.i)(OO) ? void 0 : OO;
        const DO = (0, yI.e)(OO);
        return void 0 === DO && WI.test(OO) ? void 0 === (0, yI.i)(+OO) ? void 0 : +OO : DO
      }
      getMetaInfo(OO) {
        if (!OO || OO === AI.d) return AI.h;
        const DO = this.idOf(OO);
        if (void 0 === DO) throw new Error(`Item ${OO} not found in registry`);
        return this.metaOf(DO)
      }
      blockRootId(OO) {
        return 0 !== OO && void 0 !== (0, yI.i)(OO) ? this.metaOf(OO).rootId : OO
      }
      metaOf(OO) {
        return this.metas[OO] ??= (0, RI.k)((0, yI.i)(OO), OO, this.rootIdOf, (0, xH.rootMetaDescOf)(OO))
      }
      getItemId(OO) {
        if (!OO || OO === AI.d) return 0;
        const DO = this.idOf(OO);
        if (void 0 === DO) throw new Error(`Invalid block name. You sent ${OO}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return DO
      }
      getItemName(OO) {
        if (!OO || OO === AI.d) return AI.d;
        const DO = this.idOf(OO);
        if (void 0 === DO) throw new Error(`Item ${OO} not found in registry`);
        return (0, yI.i)(DO)
      }
      blockNameToBlockId(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (OO === AI.d) return 0;
        let MO = this.idOf(OO);
        if (void 0 === MO || !this.isBlockId(MO)) {
          const DO = OO.indexOf("|"),
            TO = DO > 0 ? (0, yI.e)(OO.slice(0, DO)) : void 0;
          MO = void 0 !== TO && this.isBlockId(TO) && (0, xH.rootMetaDescOf)(TO) === OO ? TO : void 0
        }
        if (void 0 !== MO) return MO;
        if (!DO) throw new Error(`Invalid block name. You sent ${OO}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(OO) {
        return OO > 0 && OO < this.props.blockFlags.length
      }
      nameOfId(OO) {
        return 0 !== OO && (0, yI.i)(OO) || AI.d
      }
      itemType(OO) {
        const DO = OO ? this.idOf(OO) : void 0;
        if (!DO) return null;
        let MO = this.types.get(DO);
        return void 0 === MO && (MO = Object.freeze({
          id: DO,
          name: (0, yI.i)(DO),
          meta: this.getMetaInfo(DO),
          stackable: YI(this.props, DO),
          type: (0, xH.itemTypeNameOf)(DO),
          clipSize: (0, xH.clipSizeOf)(DO),
          scopeType: (0, xH.scopeTypeOf)(DO),
          showsAimingUi: (0, xH.showsAimingUi)(DO)
        }), this.types.set(DO, MO)), MO
      }
      getItemStat(OO, DO) {
        if (jI.c.has(DO)) {
          const MO = "minChargeStateToUse" === DO ? this.getMetaInfo(OO).rootName : this.getItemName(OO),
            TO = this.options.get((0, jI.g)(MO, DO));
          if (null !== TO && void 0 !== TO) return TO
        }
        return this.defaultStat(OO, DO, this.statOf(DO))
      }
      getDisplayName(OO) {
        return this.getItemStat(OO, "displayName")
      }
      getDefaultItemStat(OO, DO) {
        return this.defaultStat(OO, DO, this.statOf(DO))
      }
      statOf(OO) {
        const DO = fI[OO];
        return void 0 === DO && function(OO, DO) {
          throw new Error(`ClientApi.${OO} is not available yet in the wasm client (${DO})`)
        }(`getItemStat("${OO}")`, `a table of the stat: the wasm client answers ${Object.keys(fI).join(", ")}`), DO
      }
      defaultStat(OO, DO, MO) {
        const TO = this.idOf(OO),
          SO = void 0 === TO ? void 0 : MO(this.props, TO);
        return null !== SO && void 0 !== SO || "displayName" !== DO ? SO : this.getItemName(OO)
      }
      getClientOption(OO) {
        return this.options.get(OO)
      }
      getGunStats(OO) {
        return this.getClientOption(`${OO}GunStats`)
      }
      watchClientOption(OO, DO) {
        return this.options.subscribe(OO, DO)
      }
      isSolidBlockId(OO) {
        var DO;
        return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.Solid)
      }
      isStackableId(OO) {
        return YI(this.props, OO)
      }
      isFluidBlockId(OO) {
        var DO;
        return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.Fluid)
      }
      canPlaceOverBlockId(OO) {
        var DO;
        return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.PlaceOver)
      }
      attachedTopOf(OO) {
        var DO;
        return null !== (DO = this.props.blockAttachedTops[OO]) && void 0 !== DO ? DO : 0
      }
      isDroplessBlockId(OO) {
        return (0, xH.dropsNothing)(OO)
      }
    }

    function hI(OO, DO) {
      const MO = new Map;
      return (TO, SO) => {
        const HO = DO.idOf(TO),
          IO = void 0 === HO ? null : (TO => {
            let SO = MO.get(TO);
            if (void 0 === SO) {
              const HO = OO.queries.salvageRecipe(TO),
                IO = new DataView(OO.memory().buffer, OO.scratch(), HO),
                uO = [];
              for (let OO = 0; OO + PO.Wd.BYTES <= HO; OO += PO.Wd.BYTES) uO.push(Object.freeze({
                item: DO.nameOfId(PO.Wd.item(IO, OO)),
                amt: PO.Wd.amount(IO, OO)
              }));
              SO = 0 === uO.length ? null : Object.freeze(uO), MO.set(TO, SO)
            }
            return SO
          })(HO);
        if (null === IO || void 0 === SO) return IO;
        const uO = SO <= 0 ? 1 : SO;
        return IO.map((OO => {
          let {
            item: DO,
            amt: MO
          } = OO;
          return {
            item: DO,
            amt: MO * uO
          }
        }))
      }
    }
    var rI = MO(41490),
      cI = MO(38938),
      JI = MO(39177),
      BI = MO(12899),
      mI = MO(41819),
      FI = MO(1170),
      tI = MO(42557),
      oI = MO(55411);
    const vI = -1,
      VI = new Uint8Array(0),
      bI = new TextEncoder;

    function GI(OO) {
      if (null === OO) return null;
      const DO = bI.encode(OO);
      return DO.byteLength < zO.Dc ? DO : DO.subarray(0, zO.Dc - 1)
    }
    class nI {
      constructor(OO) {
        this.deps = OO, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = vI, this.keyframesSettled = !1, this.reloadFrom = vI
      }
      reloadKeyframes() {
        var OO, DO;
        this.keyframesVersion = vI, this.reloadFrom = null !== (OO = null === (DO = this.view()) || void 0 === DO ? void 0 : DO.version) && void 0 !== OO ? OO : vI
      }
      setPlayback(OO) {
        const DO = 1 === this.deps.core.WOO(OO);
        return DO && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = vI, this.reloadFrom = vI), DO
      }
      async open(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const TO = await this.deps.replay.open(OO, DO, MO);
        return "opening" === TO && (this.reloadKeyframes(), this.deps.recorder.prefetch()), TO
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(OO)), DO)
      }
      setSpeed(OO) {
        this.deps.replay.setSpeed(OO)
      }
      setCameraMode(OO) {
        this.deps.replay.setCameraMode(oI.d.indexOf(OO))
      }
      view() {
        var OO;
        const DO = PO.q.replayViewPtr(this.deps.apiView(), 0);
        if (0 === DO) return this.lastView = null, null;
        const MO = new DataView(this.deps.buffer(), DO, PO.Nd.BYTES),
          TO = PO.Nd.version(MO, 0),
          SO = this.lastView;
        if (null !== SO && SO.version === TO) return SO;
        const HO = PO.Nd.markIn(MO, 0),
          IO = {
            version: TO,
            state: PO.Nd.state(MO, 0),
            cameraMode: null !== (OO = oI.d[PO.Nd.cameraMode(MO, 0)]) && void 0 !== OO ? OO : "recording",
            fL: PO.Nd.fL(MO, 0),
            totalTicks: PO.Nd.totalTicks(MO, 0),
            speed: PO.Nd.speed(MO, 0),
            mark: HO === PO.Jd ? null : {
              inTick: HO,
              outTick: PO.Nd.markOut(MO, 0)
            },
            editVersion: PO.Nd.editVersion(MO, 0)
          };
        return this.lastView = IO, IO
      }
      keyframes() {
        const OO = this.view();
        if (null === OO) return [];
        OO.version !== this.reloadFrom && (this.reloadFrom = vI);
        const DO = this.reloadFrom === vI && OO.state !== zO.jd.Cropping && OO.state !== zO.jd.None,
          MO = DO ? OO.editVersion : OO.version;
        if (MO === this.keyframesVersion && DO === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: TO
        } = this.deps, SO = TO.POO(), HO = TO.Ng(), IO = [];
        if (0 !== HO && SO > 0) {
          const OO = new DataView(this.deps.buffer(), HO, SO * zO.pc);
          for (let DO = 0; DO < SO; DO++) {
            const MO = DO * zO.pc,
              TO = DO => OO.getFloat64(MO + DO, !0);
            IO.push({
              fL: OO.getUint32(MO + zO.zc, !0),
              position: [TO(zO.vc), TO(zO.vc + 8), TO(zO.vc + 16)],
              direction: [TO(zO.tc), TO(zO.tc + 8), TO(zO.tc + 16)],
              easing: [TO(zO.uc), TO(zO.uc + 8), TO(zO.uc + 16), TO(zO.uc + 24)]
            })
          }
        }
        return this.keyframesVersion = MO, this.keyframesSettled = DO, this.lastKeyframes = IO, IO
      }
      addKeyframe() {
        const OO = this.deps.apiView(),
          DO = [PO.q.eye(OO, 0, 0), PO.q.eye(OO, 0, 1), PO.q.eye(OO, 0, 2)];
        return this.deps.replay.addKeyframe(DO, function(OO, DO) {
          const MO = Math.cos(DO);
          return [MO * Math.sin(OO), -Math.sin(DO), MO * Math.cos(OO)]
        }(PO.q.heading(OO, 0), PO.q.pitch(OO, 0)))
      }
      setKeyframe(OO) {
        return this.deps.replay.setKeyframe(OO.fL, Float64Array.from([...OO.position, ...OO.direction, ...OO.easing]))
      }
      moveKeyframe(OO, DO) {
        return this.deps.replay.moveKeyframe(OO, DO)
      }
      deleteKeyframes(OO, DO) {
        return this.deps.replay.deleteKeyframes(OO, DO)
      }
      setMark(OO) {
        var DO, MO;
        return this.deps.replay.setMark(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.inTick) && void 0 !== DO ? DO : -1, null !== (MO = null === OO || void 0 === OO ? void 0 : OO.outTick) && void 0 !== MO ? MO : -1)
      }
      crop(OO, DO) {
        const MO = this.deps.replay.crop(OO, DO);
        return MO && this.reloadKeyframes(), MO
      }
      save(OO) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(OO)
      }
      recorderControl(OO) {
        this.deps.recorder.control(OO)
      }
      recorderPrefs(OO, DO) {
        this.deps.recorder.prefs(OO, DO)
      }
      recorderOption(OO, DO) {
        const MO = this.deps.cmd();
        return null !== MO && (0, PO.Df)(MO, 0, OO, null === DO ? VI : bI.encode(DO))
      }
      recordFlyingText(OO, DO, MO, TO) {
        const SO = this.deps.cmd(),
          HO = Math.max(0, Math.min(4294967295, Math.round(TO)));
        return null !== SO && (0, PO.zf)(SO, 0, DO, MO, HO, bI.encode(OO))
      }
      recordPlayerKilled(OO, DO, MO, TO) {
        const SO = this.deps.cmd();
        return null !== SO && (0, PO.Gf)(SO, 0, OO, DO, Math.max(0, MO), bI.encode(TO))
      }
      recordKillfeed(OO, DO, MO) {
        var TO, SO;
        const HO = this.deps.cmd(),
          IO = function(OO) {
            const DO = OO.reduce(((OO, DO) => {
                var MO;
                return OO + uH.xb + (null !== (MO = null === DO || void 0 === DO ? void 0 : DO.byteLength) && void 0 !== MO ? MO : 0)
              }), 0),
              MO = new Uint8Array(DO),
              TO = new DataView(MO.buffer);
            let SO = 0;
            for (const IO of OO) {
              var HO;
              TO.setUint16(SO, null !== (HO = null === IO || void 0 === IO ? void 0 : IO.byteLength) && void 0 !== HO ? HO : zO.Dc, !0), SO += uH.xb, null !== IO && (MO.set(IO, SO), SO += IO.byteLength)
            }
            return MO
          }([GI(OO.name), GI(OO.colour), GI(DO.name), GI(DO.colour), GI(MO)]);
        return null !== HO && (0, PO.Cf)(HO, 0, null !== (TO = OO.id) && void 0 !== TO ? TO : PO.Tc, null !== (SO = DO.id) && void 0 !== SO ? SO : PO.Tc, IO)
      }
      recorderSession(OO, DO) {
        this.deps.recorder.session({
          session: DO,
          lobbyType: OO.lobbyType,
          game: OO.gameNameWithVariation,
          lobby: OO.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.aOO()
      }
      filePartDone(OO, DO) {
        this.deps.recorder.filePartDone(OO, DO)
      }
      fileDone(OO) {
        this.deps.recorder.fileDone(OO)
      }
    }
    const Ou = -2147483648;
    class Du {
      constructor(OO) {
        var DO;
        this.deps = OO, this.state = PH.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (DO = OO.now) && void 0 !== DO ? DO : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var OO, DO, MO;
        return null === (OO = null === (DO = (MO = this.deps).live) || void 0 === DO ? void 0 : DO.call(MO)) || void 0 === OO || OO
      }
      activated(OO) {
        var DO, MO;
        this.live && (this.viewerShown(!0 === (null === (DO = (MO = this.deps).viewerOpen) || void 0 === DO ? void 0 : DO.call(MO))), this.deps.client.recorderSession(OO, (0, oI.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var OO, DO;
        this.live && (this.state.recording || !0 !== (null === (OO = (DO = this.deps).viewerOpen) || void 0 === OO ? void 0 : OO.call(DO))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(zO.Vc.ToggleRecording)) : this.deps.notify(BI.e.appCantSave) : this.deps.notify(BI.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(zO.Vc.SaveClip) : this.deps.notify(BI.e.appCantSave) : this.deps.notify(BI.e.clippingNotOn)
      }
      viewerShown(OO) {
        this.live && this.deps.client.recorderControl(OO ? zO.Vc.ViewerOpened : zO.Vc.ViewerClosed)
      }
      setPrefs(OO, DO) {
        if (this.live) {
          const MO = OO && this.deps.canDownload();
          MO && this.releaseOptions(), this.deps.client.recorderPrefs(MO, DO)
        }
      }
      setAllOptions(OO) {
        var DO;
        this.live && (null === (DO = this.heldOptions) || void 0 === DO || DO.clear(), OO.forEach(((OO, DO) => {
          this.sendOption(DO, OO)
        })))
      }
      setOption(OO, DO) {
        this.live && (this.heldOptions ? this.heldOptions.set(OO, DO) : this.sendOption(OO, DO))
      }
      releaseOptions() {
        const OO = this.heldOptions;
        if (OO) {
          this.heldOptions = null;
          for (const [DO, MO] of OO) this.sendOption(DO, MO)
        }
      }
      sendOption(OO, DO) {
        var MO;
        this.deps.client.recorderOption(OO, void 0 === DO || null === DO ? null : null !== (MO = JSON.stringify(DO)) && void 0 !== MO ? MO : null)
      }
      recordFlyingText(OO, DO, MO, TO) {
        this.live && this.deps.client.recordFlyingText(OO, DO, MO, TO)
      }
      recordPlayerKilled(OO, DO, MO, TO) {
        this.live && this.deps.client.recordPlayerKilled(OO, DO, MO, TO)
      }
      recordKillfeed(OO, DO, MO) {
        this.live && this.deps.client.recordKillfeed(OO, DO, MO)
      }
      fL() {
        let OO = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, OO = {
            ...OO,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const DO = Math.floor((this.now() - this.recordingSince) / 1e3);
          DO !== OO.seconds && (OO = {
            ...OO,
            seconds: DO
          })
        }
        this.set(OO)
      }
      onEvent(OO) {
        var DO, MO;
        const {
          notify: TO
        } = this.deps, SO = BI.e;
        switch (OO.what) {
          case zO.Tc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), TO(SO.recordingStarted);
            break;
          case zO.Tc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && TO(SO.recordingStopped), this.saveState(zO.ad.Recording, "saving");
            break;
          case zO.Tc.RecordingDiscarded:
            this.stopRecording(), TO(SO.recordingDiscarded);
            break;
          case zO.Tc.RecordingTurnedOff:
            this.stopRecording(), TO(SO.recordingTurnedOff);
            break;
          case zO.Tc.LimitReached:
            this.deps.canDownload() && TO(SO.limitReached);
            break;
          case zO.Tc.ClipSaved:
            this.saveState(zO.ad.Clip, "saving");
            break;
          case zO.Tc.ClipEmpty:
            TO(SO.clipEmpty);
            break;
          case zO.Tc.ClippingNotOn:
            TO(SO.clippingNotOn);
            break;
          case zO.Tc.Disallowed:
            TO(SO.disallowed);
            break;
          case zO.Tc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case zO.Tc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case zO.Tc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case zO.Tc.SaveBusy:
            null === (DO = (MO = this.deps).onSaveState) || void 0 === DO || DO.call(MO, OO.kind, "busy"), TO(SO.saveBusy);
            break;
          case zO.Tc.CloseViewerFirst:
            TO(SO.closeViewerFirst)
        }
      }
      fileReady(OO, DO) {
        if (!this.deps.canDownload()) return this.saveState(OO, "failed"), void this.deps.notify(BI.e.appCantSave);
        this.deps.download(DO), this.saveState(OO, "done"), this.deps.notify(OO === zO.ad.Clip ? BI.e.clipSaved : BI.e.recordingSaved)
      }
      failed(OO) {
        this.saveState(OO, "failed"), this.deps.notify(OO === zO.ad.Clip ? BI.e.clipFailed : BI.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(PH.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(OO, DO) {
        var MO, TO;
        null === (MO = (TO = this.deps).onSaveState) || void 0 === MO || MO.call(TO, OO, DO)
      }
      set(OO) {
        OO !== this.state && (this.state = OO, this.deps.onState(OO))
      }
    }
    const Mu = new TextDecoder;

    function Tu(OO, DO, MO, TO) {
      const SO = [];
      for (let HO = 0; HO < TO; HO++) {
        if (DO + uH.xb > MO) return null;
        const TO = OO.getUint16(DO, !0);
        if (DO += uH.xb, TO !== zO.Dc) {
          if (DO + TO > MO) return null;
          SO.push(Mu.decode(new Uint8Array(OO.buffer, OO.byteOffset + DO, TO))), DO += TO
        } else SO.push(null)
      }
      return DO === MO ? SO : null
    }

    function Su(OO, DO) {
      let MO = new DataView(new ArrayBuffer(0)),
        TO = !0;
      const SO = {
        replayFailed: (DO, MO, TO) => {
          OO.replayFailed({
            reason: DO,
            code: MO,
            version: TO
          })
        },
        replayOption: (DO, SO, HO, IO) => {
          const uO = function(OO, DO, MO, TO) {
            switch (DO) {
              case zO.ed.Cleared:
                return 0 === TO ? null : void 0;
              case zO.ed.Text:
                return Mu.decode(new Uint8Array(OO.buffer, OO.byteOffset + MO, TO));
              case zO.ed.Int:
                return TO === Int32Array.BYTES_PER_ELEMENT ? OO.getInt32(MO, !0) : void 0;
              case zO.ed.Double:
                return TO === Float64Array.BYTES_PER_ELEMENT ? OO.getFloat64(MO, !0) : void 0;
              default:
                return
            }
          }(MO, SO, HO, IO);
          void 0 !== uO ? OO.replayOption({
            key: DO,
            value: uO
          }) : TO = !1
        },
        replayUiEvent: (DO, SO, HO, IO, uO, kO) => {
          const aO = function(OO, DO, MO, TO, SO, HO, IO) {
            const uO = HO + IO;
            switch (DO) {
              case zO.id.FlyingText: {
                const IO = Tu(OO, HO, uO, 1);
                return null !== IO && null !== IO[0] ? {
                  what: DO,
                  nD: MO,
                  GD: TO,
                  angle: SO,
                  contentJson: IO[0]
                } : null
              }
              case zO.id.PlayerKilled: {
                const TO = Tu(OO, HO, uO, 3);
                return TO ? {
                  what: DO,
                  killstreak: MO,
                  dead: TO[0],
                  killer: TO[1],
                  withItem: TO[2]
                } : null
              }
              case zO.id.Killfeed: {
                const MO = Tu(OO, HO, uO, 7);
                return MO ? {
                  what: DO,
                  killerId: MO[0],
                  killerName: MO[1],
                  killerColour: MO[2],
                  victimId: MO[3],
                  victimName: MO[4],
                  victimColour: MO[5],
                  withItem: MO[6]
                } : null
              }
              default:
                return null
            }
          }(MO, DO, SO, HO, IO, uO, kO);
          null !== aO ? OO.replayUiEvent(aO) : TO = !1
        },
        replayFilePart: (MO, SO, HO, IO) => {
          const uO = DO();
          HO + IO > uO.byteLength ? TO = !1 : OO.filePart(MO, SO, new Uint8Array(uO, HO, IO).slice())
        },
        replayFileReady: (DO, MO, TO, SO) => {
          OO.fileReady({
            save: DO,
            kind: MO,
            parts: TO,
            bytes: SO
          })
        },
        recorderEvent: (DO, MO, TO) => {
          OO.recorderEvent({
            what: DO,
            kind: MO,
            save: TO
          })
        },
        replayOpened: (DO, TO, SO) => {
          OO.replayOpened(Mu.decode(new Uint8Array(MO.buffer, MO.byteOffset + TO, SO)))
        }
      };
      return (OO, DO, HO, IO) => !(OO < zO.Y.ReplayFailed || OO > zO.Y.RecorderEvent) && (MO = DO, TO = !0, (0, PO.pe)(OO, DO, HO, IO, SO) && TO)
    }

    function Hu(OO) {
      let DO = null;
      const MO = Su(OO, (() => {
        if (null === DO) throw new Error("a recorder event read outside recorderEventReader's call");
        return DO.buffer
      }));
      return (OO, TO) => {
        DO = TO;
        try {
          ! function(OO, DO) {
            const MO = OO.slice(),
              TO = new DataView(MO.buffer);
            for (let SO = 0; SO < MO.byteLength;) {
              if (SO + zO.W > MO.byteLength) throw new Error(`the recorder module's events end mid-head at ${SO}`);
              const OO = TO.getUint32(SO, !0),
                HO = 65535 & OO,
                IO = OO >>> 16,
                uO = SO + zO.W;
              if (uO + IO > MO.byteLength || !DO(HO, TO, uO, IO)) throw new Error(`the recorder module wrote a malformed event ${HO} (${IO} bytes) at ${SO}`);
              SO = uO + (0, zO.re)(IO)
            }
          }(OO, MO)
        } finally {
          DO = null
        }
      }
    }
    class Iu {
      constructor(OO, DO) {
        this.acks = OO, this.handlers = DO, this.parts = new Map
      }
      onPart(OO, DO, MO) {
        let TO = this.parts.get(OO);
        TO || (TO = [], this.parts.set(OO, TO)), TO[DO] = MO, this.acks.filePartDone(OO, DO)
      }
      onReady(OO) {
        var DO;
        const MO = null !== (DO = this.parts.get(OO.save)) && void 0 !== DO ? DO : [];
        this.parts.delete(OO.save);
        const TO = function(OO, DO, MO) {
          if (OO.length !== DO) return null;
          let TO = 0;
          for (let IO = 0; IO < DO; IO++) {
            if (void 0 === OO[IO]) return null;
            TO += OO[IO].byteLength
          }
          if (TO !== MO) return null;
          if (1 === DO) return OO[0];
          const SO = new Uint8Array(MO);
          let HO = 0;
          for (const IO of OO) SO.set(IO, HO), HO += IO.byteLength;
          return SO
        }(MO, OO.parts, OO.bytes);
        this.acks.fileDone(OO.save), null === TO ? this.handlers.fileIncomplete(OO.save, OO.kind) : this.handlers.fileReady(OO.save, OO.kind, TO)
      }
      onDiscarded(OO) {
        this.parts.delete(OO)
      }
    }

    function uu() {
      return MO.e(88).then((() => MO(66290)))
    }
    class ku {
      constructor(OO) {
        var DO;
        this.deps = OO, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: MO
        } = OO;
        this.recorder = new Du({
          client: MO,
          live: () => {
            var OO;
            return !0 !== (null === (OO = this.viewer) || void 0 === OO ? void 0 : OO.inPlayback)
          },
          viewerOpen: OO.viewerOpen,
          notify: OO.notify,
          download: DO => {
            var MO;
            null === (MO = OO.download) || void 0 === MO || MO.call(OO, DO)
          },
          canDownload: null !== (DO = OO.canDownload) && void 0 !== DO ? DO : () => !0,
          onState: OO.onRecorderState,
          onSaveState: OO.onSaveState
        }), this.parts = new Iu(MO, {
          fileReady: (OO, DO, MO) => {
            var TO;
            DO === zO.ad.Edited ? null === (TO = this.viewer) || void 0 === TO || TO.saveDone(MO) : this.recorder.fileReady(DO, MO)
          },
          fileIncomplete: (OO, DO) => {
            this.saveFailed(DO)
          }
        });
        const TO = {
          replayFailed: OO => {
            var DO;
            null === (DO = this.viewer) || void 0 === DO || DO.onFailed(OO)
          },
          replayOption: DO => {
            var MO;
            null === (MO = OO.onReplayOption) || void 0 === MO || MO.call(OO, DO)
          },
          replayUiEvent: DO => {
            var MO;
            null === (MO = OO.onReplayUiEvent) || void 0 === MO || MO.call(OO, DO)
          },
          filePart: (OO, DO, MO) => {
            this.parts.onPart(OO, DO, MO)
          },
          fileReady: OO => {
            this.parts.onReady(OO)
          },
          replayOpened: DO => {
            var MO;
            null === (MO = OO.onReplayOpened) || void 0 === MO || MO.call(OO, DO)
          },
          recorderEvent: OO => {
            var DO;
            switch (OO.what) {
              case zO.Tc.FileDiscarded:
                this.parts.onDiscarded(OO.save);
                break;
              case zO.Tc.SaveFailed:
                this.saveFailed(OO.kind);
                break;
              case zO.Tc.SaveBusy:
                if (null !== (DO = this.viewer) && void 0 !== DO && DO.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(OO);
                break;
              default:
                this.recorder.onEvent(OO)
            }
          }
        };
        this.sink = function(OO, DO) {
          return {
            onReplayEvent: Su(OO, DO)
          }
        }(TO, OO.buffer), this.recorderEvents = Hu(TO)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var OO;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (OO = this.deps.loadViewer) && void 0 !== OO ? OO : uu)().catch((OO => {
          throw this.viewerChunk = null, OO
        })), this.viewerChunk.then((OO => (this.viewer ??= new OO.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var OO, DO;
            null === (OO = (DO = this.deps).onViewerChange) || void 0 === OO || OO.call(DO)
          }
        }), this.viewer))))
      }
      activated(OO) {
        this.recorder.activated(OO)
      }
      afterFrame(OO) {
        try {
          OO > 0 && this.recorder.fL()
        } finally {
          var DO;
          null === (DO = this.viewer) || void 0 === DO || DO.afterFrame()
        }
      }
      end() {
        var OO;
        null === (OO = this.viewer) || void 0 === OO || OO.end()
      }
      saveFailed(OO) {
        var DO;
        OO === zO.ad.Edited ? null === (DO = this.viewer) || void 0 === DO || DO.saveFailed(!1) : this.recorder.failed(OO)
      }
    }
    var au = MO(43813),
      Qu = MO(43830),
      Lu = MO(7744),
      gu = MO(44009);
    class zu {
      constructor(OO) {
        this.deps = OO, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(OO, DO) {
        if (!this.deps.live() || 0 === OO && 0 === DO) return;
        const MO = (0, ZM.m)(0, performance.now()),
          TO = this.deps.dragScale();
        (0, gu.g)((() => {
          (0, ZM.r)(zO.rb.MouseDown, 0, 0, 0, MO), (0, ZM.r)(zO.rb.MouseMove, 0, OO * TO, DO * TO, 0), (0, ZM.r)(zO.rb.MouseUp, 0, 0, 0, MO)
        }))
      }
      move(OO) {
        var DO, MO;
        this.analogue[0] = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.x) && void 0 !== DO ? DO : 0, this.analogue[1] = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.y) && void 0 !== MO ? MO : 0, this.send()
      }
      holdVertical(OO, DO) {
        const MO = "freeCamUp" === OO ? PO.Qb.Up : PO.Qb.Down;
        this.keys = DO ? this.keys | MO : this.keys & ~MO, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const OO = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== OO && !(0, PO.Me)(OO, 0, this.analogue, this.keys)
      }
    }
    var Eu = MO(6546),
      Pu = MO(1105),
      xu = MO(96),
      Xu = MO(12941),
      pu = MO(38877),
      wu = MO(12768),
      Cu = MO(5733);

    function Zu() {
      const OO = VM.e.get("clientEscMenuOptions"),
        DO = (0, Pu.l)(OO);
      return {
        mouse: (0, xu.isMobile)() ? DO : OO.mouseSensitivity,
        touch: DO,
        fovPercent: (0, Pu.h)(OO)
      }
    }

    function Ku() {
      const OO = (0, Xu.e)(),
        DO = Zu().mouse;
      return DO > 0 ? OO / DO : 1
    }

    function Uu(OO) {
      const DO = () => {
        OO.setSoundPrefs(VM.e.get("soundVolume"), VM.e.get("soundOnFromAd"))
      };
      let MO = null;
      const TO = () => {
        const {
          showFog: DO,
          enableLighting: TO,
          fogChunkDistance: SO,
          chunkFadeIn: HO
        } = VM.e.get("clientEscMenuOptions"), IO = {
          showFog: DO,
          lighting: TO,
          fogChunks: SO,
          chunkFade: HO,
          cellLight: (0, Eu.n)("cellLight") ? (0, Eu.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        MO && (0, zO.ce)(MO) === (0, zO.ce)(IO) && MO.fogChunks === SO || (MO = IO, OO.setEnvPrefs(MO))
      };
      let SO = null;
      const IO = () => {
        const DO = function() {
          const OO = VM.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: VM.e.get("areNametagsHidden"),
            crouchToggle: OO.crouchIsToggle,
            bhopDisabled: OO.disableBunnyHopping,
            disableBobbing: OO.disableBobbing,
            ezTowering: OO.ezTowering,
            ezBridging: OO.ezBridging,
            showChunkBorders: OO.showChunkBorders,
            touchWalk: !(0, wu.d)(),
            edgeGuard: OO.touchEdgeGuard,
            nametagCutDistance: (0, pu.c)(),
            plainOthers: (0, Cu.m)()
          }
        }();
        (0, HO.Ad)(SO, DO) || (SO = DO, OO.setUiPrefs(DO))
      };
      let kO = null;
      const aO = () => {
        const DO = Zu();
        (0, HO.Ad)(kO, DO) || (kO = DO, OO.setLookPrefs(DO))
      };
      DO(), TO(), IO(), aO();
      const QO = [(0, uO.o)("appManagerUpdated|soundVolume", DO), (0, uO.o)("appManagerUpdated|soundOnFromAd", DO), (0, uO.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        TO(), IO(), aO()
      })), (0, uO.o)(wu.b, IO), (0, uO.o)("appManagerUpdated|enabledDebugFeatures", TO), (0, uO.o)("appManagerUpdated|areNametagsHidden", IO), (0, uO.o)("appManagerUpdated|showDistantNametags", IO), (0, Pu.p)(aO)];
      return () => {
        for (const OO of QO) OO()
      }
    }
    var su = MO(43985),
      Au = MO(43989);
    var Ru = (0, Au.c)("lend"),
      ju = (0, Au.c)("starting"),
      eu = (0, Au.c)("generation"),
      yu = (0, Au.c)("end");
    class iu {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, yu, {
          value: Yu
        }), Object.defineProperty(this, Ru, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ju, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eu, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, su.b)(this, Ru)[Ru] || (0, su.b)(this, ju)[ju]
      }
      async start(OO) {
        if (this.active) return "busy";
        const DO = (0, su.b)(this, eu)[eu];
        (0, su.b)(this, ju)[ju] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, su.b)(this, ju)[ju] = !1
        }
        if (DO !== (0, su.b)(this, eu)[eu]) return "refused";
        const MO = this.deps.beginSave();
        if (!MO) return "refused";
        const TO = Number(BigInt.asUintN(32, OO)),
          SO = Number(BigInt.asUintN(32, OO >> 32n));
        let HO = "refused";
        return this.deps.recorderCall(((OO, DO) => {
          const IO = MO.editState,
            uO = OO.stage(IO.length);
          0 !== uO ? (new Uint8Array(DO.buffer, uO, IO.length).set(IO), OO.YDO(MO.headLen, TO, SO) && (HO = "sealing")) : HO = "tooLarge"
        }), !0), "sealing" !== HO ? (MO.end(), HO) : ((0, su.b)(this, Ru)[Ru] = MO, "sealing")
      }
      beforeRecorderStep() {
        const OO = (0, su.b)(this, Ru)[Ru];
        if (!OO) return null;
        let DO = -1,
          MO = 0;
        if (!this.deps.recorderCall((OO => {
            DO = OO.WDO(), DO > 0 && (MO = OO.fDO())
          }))) return (0, su.b)(this, yu)[yu](OO, "stopped");
        if (DO < 0) return (0, su.b)(this, yu)[yu](OO, "read");
        if (0 === DO) return null;
        const TO = OO.head(MO, DO);
        let SO = !1;
        if (TO && this.deps.recorderCall(((OO, MO) => {
            const HO = OO.stage(DO);
            0 !== HO && (new Uint8Array(MO.buffer, HO, DO).set(TO), SO = !0)
          }), !0), SO) return null;
        const HO = OO.givenUp();
        this.deps.recorderCall((OO => {
          OO.NDO()
        }));
        const IO = (0, su.b)(this, yu)[yu](OO, HO ? "givenUp" : "stopped");
        return HO && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), IO
      }
      stop() {
        (0, su.b)(this, eu)[eu]++;
        const OO = (0, su.b)(this, Ru)[Ru];
        OO && (this.deps.recorderCall((OO => {
          OO.NDO()
        })), (0, su.b)(this, yu)[yu](OO, "stopped"))
      }
    }

    function Yu(OO, DO) {
      return (0, su.b)(this, Ru)[Ru] = null, OO.end(), DO
    }

    function Wu(OO, DO) {
      const MO = new Uint8Array(4),
        TO = new DataView(MO.buffer);
      return TO.setUint8(0, OO ? 1 : 0), TO.setUint16(2, Math.max(0, Math.min(65535, Math.round(DO))), !0), MO
    }

    function fu(OO, DO) {
      return OO > function(OO) {
        return 16777216 + 314572.8 * Math.max(0, OO)
      }(DO) + 33554432
    }
    let Nu = null;

    function lu(OO) {
      return Nu ??= async function(OO) {
        const DO = OO.loadInFlight();
        DO && await DO.catch((() => {}));
        if (OO.trapped()) return "trapped";
        if (OO.busy() || !fu(OO.memoryBytes(), OO.clipSeconds())) return "LL";
        OO.unload();
        let MO = !1;
        try {
          MO = await OO.load()
        } catch {
          MO = !1
        }
        if (!MO) return OO.trapped() ? "trapped" : OO.Vg() ? "Vg" : "failed";
        return "recycled"
      }(OO).finally((() => {
        Nu = null
      })), Nu
    }
    const du = "Replay recording couldn't load, so try again.",
      qu = "Replay recording stopped working, so reload the page to record replays again.",
      hu = new Set([zO.Vc.ToggleRecording, zO.Vc.SaveClip]);
    var ru = (0, Au.c)("bindings"),
      cu = (0, Au.c)("module"),
      Ju = (0, Au.c)("memory"),
      Bu = (0, Au.c)("trapped"),
      mu = (0, Au.c)("busyAtStep"),
      Fu = (0, Au.c)("Vg"),
      tu = (0, Au.c)("recycleDue"),
      ou = (0, Au.c)("loading"),
      vu = (0, Au.c)("generation"),
      Vu = (0, Au.c)("viewDrawn"),
      bu = (0, Au.c)("refusedByGame"),
      Gu = (0, Au.c)("clip"),
      nu = (0, Au.c)("session"),
      Ok = (0, Au.c)("control"),
      Dk = (0, Au.c)("deferred"),
      Mk = (0, Au.c)("coreU8"),
      Tk = (0, Au.c)("coreU32"),
      Sk = (0, Au.c)("moduleU8"),
      Hk = (0, Au.c)("edited"),
      Ik = (0, Au.c)("sendSession"),
      uk = (0, Au.c)("checkNotInEvents"),
      kk = (0, Au.c)("clipping"),
      ak = (0, Au.c)("busy"),
      Qk = (0, Au.c)("useHeldClipping"),
      Lk = (0, Au.c)("use"),
      gk = (0, Au.c)("ensureLoaded"),
      zk = (0, Au.c)("loadOnce"),
      Ek = (0, Au.c)("recycleAfterStep"),
      Pk = (0, Au.c)("settleRecycle"),
      xk = (0, Au.c)("load"),
      Xk = (0, Au.c)("attach"),
      pk = (0, Au.c)("resendHeld"),
      wk = (0, Au.c)("recycle"),
      Ck = (0, Au.c)("send"),
      Zk = (0, Au.c)("unload"),
      Kk = (0, Au.c)("moduleGone"),
      Uk = (0, Au.c)("dropModule"),
      sk = (0, Au.c)("coreBytes"),
      Ak = (0, Au.c)("coreWords"),
      Rk = (0, Au.c)("moduleBytes"),
      jk = (0, Au.c)("loadFailed"),
      ek = (0, Au.c)("call"),
      yk = (0, Au.c)("guard"),
      ik = (0, Au.c)("trapOn");
    class Yk {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, ik, {
          value: Ha
        }), Object.defineProperty(this, yk, {
          value: Sa
        }), Object.defineProperty(this, ek, {
          value: Ta
        }), Object.defineProperty(this, jk, {
          value: Ma
        }), Object.defineProperty(this, Rk, {
          value: Da
        }), Object.defineProperty(this, Ak, {
          value: Oa
        }), Object.defineProperty(this, sk, {
          value: nk
        }), Object.defineProperty(this, Uk, {
          value: Gk
        }), Object.defineProperty(this, Kk, {
          value: bk
        }), Object.defineProperty(this, Zk, {
          value: Vk
        }), Object.defineProperty(this, Ck, {
          value: vk
        }), Object.defineProperty(this, wk, {
          value: tk
        }), Object.defineProperty(this, pk, {
          value: Fk
        }), Object.defineProperty(this, Xk, {
          value: mk
        }), Object.defineProperty(this, xk, {
          value: Bk
        }), Object.defineProperty(this, Pk, {
          value: Jk
        }), Object.defineProperty(this, Ek, {
          value: ck
        }), Object.defineProperty(this, zk, {
          value: rk
        }), Object.defineProperty(this, gk, {
          value: hk
        }), Object.defineProperty(this, Lk, {
          value: qk
        }), Object.defineProperty(this, Qk, {
          value: dk
        }), Object.defineProperty(this, ak, {
          value: lk
        }), Object.defineProperty(this, kk, {
          value: Nk
        }), Object.defineProperty(this, uk, {
          value: fk
        }), Object.defineProperty(this, Ik, {
          value: Wk
        }), Object.defineProperty(this, ru, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ju, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Bu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Fu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ou, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vu, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Vu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Gu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ok, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dk, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Mk, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Tk, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Sk, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hk, {
          writable: !0,
          value: void 0
        }), (0, su.b)(this, Hk)[Hk] = new iu({
          ensureLoaded: () => (0, su.b)(this, gk)[gk](),
          recorderCall: (OO, DO) => {
            DO && (0, su.b)(this, uk)[uk]("an edited save's stage");
            const MO = (0, su.b)(this, ek)[ek](((DO, MO) => (OO(DO, MO), !0)));
            return null !== MO && void 0 !== MO && MO
          },
          beginSave: OO.beginSave,
          givenUp: OO.givenUp
        })
      }
      get active() {
        return null !== (0, su.b)(this, cu)[cu]
      }
      get trapped() {
        return (0, su.b)(this, Bu)[Bu]
      }
      get busy() {
        return (0, su.b)(this, mu)[mu]
      }
      get loading() {
        return null !== (0, su.b)(this, ou)[ou]
      }
      prefetch() {
        (0, su.b)(this, Fu)[Fu] || (0, su.b)(this, Bu)[Bu] || (0, su.b)(this, cu)[cu] || (0, su.b)(this, ou)[ou] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, su.b)(this, Vu)[Vu] = !0, (0, su.b)(this, Qk)[Qk]()
      }
      gateOpened() {
        (0, su.b)(this, bu)[bu] && (0, su.b)(this, Qk)[Qk]()
      }
      prefs(OO, DO) {
        (0, su.b)(this, Gu)[Gu] = {
          on: OO,
          seconds: DO
        }, (0, su.b)(this, Ck)[Ck](zO.Pc.Prefs, Wu(OO, DO)), (0, su.b)(this, Qk)[Qk]()
      }
      control(OO) {
        const DO = function(OO) {
          return new Uint8Array([OO, 0, 0, 0])
        }(OO);
        if (hu.has(OO)) {
          if (!(0, su.b)(this, Bu)[Bu]) return (0, su.b)(this, cu)[cu] ? void(0, su.b)(this, Ck)[Ck](zO.Pc.Control, DO) : ((0, su.b)(this, Ok)[Ok] = DO, void(0, su.b)(this, Lk)[Lk]());
          this.deps.failed(qu)
        } else(0, su.b)(this, Fu)[Fu] || this.deps.coreCommand(zO.Pc.Control, DO)
      }
      session(OO) {
        (0, su.b)(this, nu)[nu] = OO, (0, su.b)(this, Ik)[Ik](OO)
      }
      filePartDone(OO, DO) {
        (0, su.b)(this, Ck)[Ck](zO.Pc.FilePartDone, function(OO, DO) {
          const MO = new Uint8Array(8),
            TO = new DataView(MO.buffer);
          return TO.setUint32(0, OO, !0), TO.setUint32(4, DO, !0), MO
        }(OO, DO))
      }
      fileDone(OO) {
        return (0, su.b)(this, Ck)[Ck](zO.Pc.FileDone, function(OO) {
          const DO = new Uint8Array(4);
          return new DataView(DO.buffer).setUint32(0, OO, !0), DO
        }(OO)), (0, su.b)(this, Ek)[Ek]()
      }
      saveEdited(OO) {
        return (0, su.b)(this, uk)[uk]("saveEdited"), (0, su.b)(this, Hk)[Hk].start(OO)
      }
      afterFrame() {
        if (!(0, su.b)(this, cu)[cu]) return;
        "read" === (0, su.b)(this, Hk)[Hk].beforeRecorderStep() && (0, su.b)(this, Ek)[Ek]();
        const OO = (0, su.b)(this, tu)[tu];
        (0, su.b)(this, tu)[tu] = null;
        const DO = (0, su.b)(this, cu)[cu],
          MO = (0, su.b)(this, Ju)[Ju];
        if (!DO || !MO) return void(null === OO || void 0 === OO || OO.resolve((0, su.b)(this, Bu)[Bu] ? "trapped" : "LL"));
        const {
          core: TO
        } = this.deps, SO = TO.uOO(2);
        let HO, IO, uO, kO, aO = 0,
          QO = 0;
        if (0 !== SO) {
          var LO, gO;
          const OO = (0, su.b)(this, Ak)[Ak]();
          aO = null !== (LO = OO[SO >>> 2]) && void 0 !== LO ? LO : 0, QO = null !== (gO = OO[1 + (SO >>> 2)]) && void 0 !== gO ? gO : 0
        }
        try {
          if (QO > 0) {
            const OO = DO.feed(QO);
            0 !== OO && (0, su.b)(this, Rk)[Rk](MO).set((0, su.b)(this, sk)[sk]().subarray(aO, aO + QO), OO)
          }
          HO = DO.step(), IO = DO.qDO(), uO = DO.hDO(), kO = DO.rDO()
        } catch (EO) {
          if (!(0, su.b)(this, ik)[ik](EO)) throw null === OO || void 0 === OO || OO.resolve("LL"), EO;
          return void(null === OO || void 0 === OO || OO.resolve("trapped"))
        }
        if (HO > 0) {
          const OO = TO.SOO(2, HO);
          0 !== OO && (0, su.b)(this, sk)[sk]().set((0, su.b)(this, Rk)[Rk](MO).subarray(IO, IO + HO), OO)
        }
        if (uO > 0) {
          (0, su.b)(this, Dk)[Dk] = [];
          try {
            this.deps.events(new Uint8Array(MO.buffer, kO, uO), MO)
          } catch (EO) {
            throw null === OO || void 0 === OO || OO.resolve("LL"), EO
          } finally {
            const OO = (0, su.b)(this, Dk)[Dk];
            (0, su.b)(this, Dk)[Dk] = null;
            for (const [DO, MO] of OO)(0, su.b)(this, Ck)[Ck](DO, MO)
          }
        }
        const zO = (0, su.b)(this, ak)[ak]();
        if (!(0, su.b)(this, kk)[kk]() && !zO) return (0, su.b)(this, Zk)[Zk](), void(null === OO || void 0 === OO || OO.resolve("LL"));
        zO !== (0, su.b)(this, mu)[mu] && null !== (0, su.b)(this, cu)[cu] && ((0, su.b)(this, mu)[mu] = zO, this.deps.busyOrModuleChanged()), null === OO || void 0 === OO || OO.resolve((0, su.b)(this, wk)[wk]())
      }
      dispose() {
        (0, su.b)(this, Fu)[Fu] = !0, (0, su.b)(this, Zk)[Zk]()
      }
    }

    function Wk(OO) {
      (0, su.b)(this, Ck)[Ck](zO.Pc.Session, function(OO) {
        const DO = new TextEncoder,
          MO = DO.encode(OO.game).subarray(0, 65535),
          TO = DO.encode(OO.lobby).subarray(0, 65535),
          SO = new Uint8Array(22 + MO.length + 2 + TO.length),
          HO = new DataView(SO.buffer);
        HO.setFloat64(0, OO.unixMs, !0), HO.setBigUint64(8, BigInt.asUintN(64, OO.session), !0), HO.setUint8(16, OO.lobbyType);
        let IO = 20;
        for (const uO of [MO, TO]) HO.setUint16(IO, uO.length, !0), SO.set(uO, IO + 2), IO += 2 + uO.length;
        return SO
      }({
        ...OO,
        unixMs: this.deps.unixNow()
      }))
    }

    function fk(OO) {
      false
    }

    function Nk() {
      var OO, DO;
      return null !== (OO = null === (DO = (0, su.b)(this, Gu)[Gu]) || void 0 === DO ? void 0 : DO.on) && void 0 !== OO && OO
    }

    function lk() {
      const OO = (0, su.b)(this, cu)[cu];
      let DO = !0;
      if (OO) try {
        DO = OO.busy()
      } catch (MO) {
        if (!(0, su.b)(this, ik)[ik](MO)) throw MO
      }
      return DO || (0, su.b)(this, Hk)[Hk].active
    }

    function dk() {
      (0, su.b)(this, Vu)[Vu] && (0, su.b)(this, kk)[kk]() && (0, su.b)(this, Lk)[Lk]()
    }
    async function qk() {
      if (!(0, su.b)(this, Fu)[Fu]) return this.deps.allowed() ? void await (0, su.b)(this, gk)[gk]() : ((0, su.b)(this, Ok)[Ok] = null, void((0, su.b)(this, bu)[bu] = !0));
      (0, su.b)(this, Ok)[Ok] = null
    }

    function hk() {
      return (0, su.b)(this, Bu)[Bu] || (0, su.b)(this, Fu)[Fu] ? Promise.resolve(!1) : (0, su.b)(this, cu)[cu] ? Promise.resolve(!0) : ((0, su.b)(this, bu)[bu] = !1, (0, su.b)(this, ou)[ou] ??= (0, su.b)(this, zk)[zk](), (0, su.b)(this, ou)[ou])
    }
    async function rk() {
      let OO = !1;
      try {
        return OO = await (0, su.b)(this, xk)[xk](), OO
      } finally {
        OO || ((0, su.b)(this, Ok)[Ok] = null), (0, su.b)(this, ou)[ou] = null
      }
    }

    function ck() {
      if (!(0, su.b)(this, cu)[cu]) return Promise.resolve((0, su.b)(this, Bu)[Bu] ? "trapped" : "LL");
      if (!(0, su.b)(this, tu)[tu]) {
        let OO = () => {};
        const DO = new Promise((DO => {
          OO = DO
        }));
        (0, su.b)(this, tu)[tu] = {
          promise: DO,
          resolve: OO
        }
      }
      return (0, su.b)(this, tu)[tu].promise
    }

    function Jk(OO) {
      const DO = (0, su.b)(this, tu)[tu];
      (0, su.b)(this, tu)[tu] = null, null === DO || void 0 === DO || DO.resolve(OO)
    }
    async function Bk() {
      let OO = (0, su.b)(this, ru)[ru];
      if (!OO) {
        const DO = (0, su.b)(this, vu)[vu];
        try {
          OO = await this.deps.load()
        } catch (MO) {
          return DO === (0, su.b)(this, vu)[vu] && await (0, su.b)(this, jk)[jk](MO), !1
        }
        if (DO !== (0, su.b)(this, vu)[vu]) return this.deps.unload(), !1;
        const TO = OO,
          SO = (0, su.b)(this, yk)[yk]((() => TO.xOO()));
        if (void 0 === SO) return !1;
        const HO = this.deps.core.XOO();
        if (SO !== HO) return await (0, su.b)(this, jk)[jk](new Error(`recorder port version ${SO}, the core's ${HO}`)), !1;
        (0, su.b)(this, ru)[ru] = OO
      }
      const DO = OO;
      try {
        if (!(0, su.b)(this, yk)[yk]((() => ((0, su.b)(this, cu)[cu] = new DO.cDO, (0, su.b)(this, Ju)[Ju] = DO.lDO(), !0)))) return !1;
        (0, su.b)(this, pk)[pk]();
        const OO = (0, su.b)(this, Ok)[Ok];
        return (0, su.b)(this, Ok)[Ok] = null, OO && (0, su.b)(this, Ck)[Ck](zO.Pc.Control, OO), (0, su.b)(this, Xk)[Xk]()
      } catch (MO) {
        return (0, su.b)(this, Zk)[Zk](), await (0, su.b)(this, jk)[jk](MO), !1
      }
    }

    function mk() {
      return this.deps.core.HOO(0), 1 === this.deps.core.HOO(1) || ((0, su.b)(this, Zk)[Zk](), this.deps.failed(du), !1)
    }

    function Fk() {
      (0, su.b)(this, Gu)[Gu] && (0, su.b)(this, Ck)[Ck](zO.Pc.Prefs, Wu((0, su.b)(this, Gu)[Gu].on, (0, su.b)(this, Gu)[Gu].seconds)), (0, su.b)(this, nu)[nu] && (0, su.b)(this, Ik)[Ik]((0, su.b)(this, nu)[nu])
    }

    function tk() {
      return lu({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var OO, DO;
          return null !== (OO = null === (DO = (0, su.b)(this, Gu)[Gu]) || void 0 === DO ? void 0 : DO.seconds) && void 0 !== OO ? OO : 0
        },
        trapped: () => (0, su.b)(this, Bu)[Bu],
        busy: () => (0, su.b)(this, ak)[ak](),
        loadInFlight: () => (0, su.b)(this, ou)[ou],
        Vg: () => (0, su.b)(this, Fu)[Fu],
        unload: () => {
          (0, su.b)(this, Zk)[Zk]()
        },
        load: () => (0, su.b)(this, gk)[gk]()
      })
    }

    function vk(OO, DO) {
      (0, su.b)(this, Dk)[Dk] ? (0, su.b)(this, Dk)[Dk].push([OO, DO]): (0, su.b)(this, ek)[ek](((MO, TO) => {
        const SO = MO.dDO(DO.length);
        0 !== SO && (new Uint8Array(TO.buffer, SO, DO.length).set(DO), MO.command(OO, DO.length))
      }))
    }

    function Vk() {
      (0, su.b)(this, vu)[vu]++, (0, su.b)(this, Pk)[Pk]("LL"), (0, su.b)(this, Hk)[Hk].stop(), this.deps.core.HOO(0), (0, su.b)(this, Uk)[Uk](), (0, su.b)(this, Bu)[Bu] || ((0, su.b)(this, ru)[ru] = null, this.deps.unload()), (0, su.b)(this, Kk)[Kk]()
    }

    function bk() {
      (0, su.b)(this, mu)[mu] = !1, this.deps.busyOrModuleChanged()
    }

    function Gk() {
      (0, su.b)(this, ek)[ek]((OO => {
        OO.free()
      })), (0, su.b)(this, cu)[cu] = null, (0, su.b)(this, Ju)[Ju] = null, (0, su.b)(this, Sk)[Sk] = null
    }

    function nk() {
      var OO;
      const DO = this.deps.coreBuffer();
      return (null === (OO = (0, su.b)(this, Mk)[Mk]) || void 0 === OO ? void 0 : OO.buffer) !== DO && ((0, su.b)(this, Mk)[Mk] = new Uint8Array(DO)), (0, su.b)(this, Mk)[Mk]
    }

    function Oa() {
      var OO;
      const DO = this.deps.coreBuffer();
      return (null === (OO = (0, su.b)(this, Tk)[Tk]) || void 0 === OO ? void 0 : OO.buffer) !== DO && ((0, su.b)(this, Tk)[Tk] = new Uint32Array(DO, 0, DO.byteLength >>> 2)), (0, su.b)(this, Tk)[Tk]
    }

    function Da(OO) {
      var DO;
      const MO = OO.buffer;
      return (null === (DO = (0, su.b)(this, Sk)[Sk]) || void 0 === DO ? void 0 : DO.buffer) !== MO && ((0, su.b)(this, Sk)[Sk] = new Uint8Array(MO)), (0, su.b)(this, Sk)[Sk]
    }
    async function Ma(OO) {
      await this.deps.staleOr(OO, (() => {
        this.deps.failed(du)
      }))
    }

    function Ta(OO) {
      const DO = (0, su.b)(this, cu)[cu],
        MO = (0, su.b)(this, Ju)[Ju];
      if (DO && MO) return (0, su.b)(this, yk)[yk]((() => OO(DO, MO)))
    }

    function Sa(OO) {
      if (!(0, su.b)(this, Bu)[Bu]) try {
        return OO()
      } catch (DO) {
        if (!(0, su.b)(this, ik)[ik](DO)) throw DO;
        return
      }
    }

    function Ha(OO) {
      return OO instanceof WebAssembly.RuntimeError && ((0, su.b)(this, Bu)[Bu] = !0, (0, su.b)(this, cu)[cu] = null, (0, su.b)(this, Ju)[Ju] = null, (0, su.b)(this, Sk)[Sk] = null, (0, su.b)(this, ru)[ru] = null, (0, su.b)(this, Ok)[Ok] = null, (0, su.b)(this, Kk)[Kk](), (0, su.b)(this, Pk)[Pk]("trapped"), this.deps.core.HOO(0), (0, su.b)(this, Hk)[Hk].stop(), this.deps.crash(this.deps.markTrapped(OO)), this.deps.failed(qu), !0)
    }
    var Ia = MO(55414);
    const ua = new Map([
      ["skyblock", () => MO.e(72).then((() => MO(66467)))]
    ]);

    function ka(OO) {
      const DO = ua.get(OO);
      return DO ? DO().then((() => {
        const DO = (0, Ia.b)(OO);
        if (!DO) throw new Error(`${OO}'s replay hook module registered no hook`);
        return DO
      })) : null
    }
    class aa {
      constructor(OO) {
        this.deps = OO, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(OO) {
        if (this.pending.clear(), OO === this.game && null !== this.hook) return void(this.all = !0);
        const DO = ++this.generation;
        this.game = OO, this.hook = null, this.all = !1;
        const MO = this.deps.loadHook(OO);
        null === MO || void 0 === MO || MO.then((OO => {
          DO === this.generation && (this.hook = OO, this.all = !0)
        }), (OO => {
          DO === this.generation && this.deps.onError(OO)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(OO) {
        null === this.hook || this.all || this.pending.set(OO, !0)
      }
      entityInfoChanged(OO) {
        null === this.hook || this.all || this.pending.has(OO) || this.pending.set(OO, !1)
      }
      flush(OO) {
        const {
          hook: DO
        } = this;
        if (null === DO || !OO || !this.all && 0 === this.pending.size) return;
        const MO = this.deps.cmd();
        if (null === MO) return;
        const {
          api: TO
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: OO,
            count: DO
          } = nS(TO, this.ids);
          this.ids = OO;
          for (let MO = 0; MO < DO; MO++) this.pending.set(OO[MO], !0)
        }
        const SO = this.ids = OH(this.ids, this.pending.size);
        let HO = 0;
        for (const aO of this.pending.keys()) SO[HO++] = aO;
        const IO = [],
          uO = DH(TO, SO, HO, ((OO, DO) => {
            null !== DO && IO.push({
              serverId: OO,
              info: DO,
              spawned: !0 === this.pending.get(OO)
            })
          }));
        if (uO) {
          this.pending.clear();
          for (const {
              serverId: OO,
              info: TO,
              spawned: SO
            }
            of IO) try {
            DO(TO, {
              setFacingTolerance: DO => {
                null === DO && SO || ZS(MO, OO, DO) || this.pending.set(OO, SO)
              }
            })
          } catch (kO) {
            this.deps.onError(kO)
          }
        }
      }
    }
    var Qa = (0, Au.c)("bindings"),
      La = (0, Au.c)("module"),
      ga = (0, Au.c)("memory"),
      za = (0, Au.c)("trapped"),
      Ea = (0, Au.c)("generation"),
      Pa = (0, Au.c)("loading"),
      xa = (0, Au.c)("lend"),
      Xa = (0, Au.c)("givenUp"),
      pa = (0, Au.c)("afterSave"),
      wa = (0, Au.c)("opens"),
      Ca = (0, Au.c)("saveAskedAt"),
      Za = (0, Au.c)("unload"),
      Ka = (0, Au.c)("dropModule"),
      Ua = (0, Au.c)("loadFailed"),
      sa = (0, Au.c)("saveReadsBody"),
      Aa = (0, Au.c)("command"),
      Ra = (0, Au.c)("call"),
      ja = (0, Au.c)("guard"),
      ea = (0, Au.c)("trapOn");
    class ya {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, ea, {
          value: qa
        }), Object.defineProperty(this, ja, {
          value: da
        }), Object.defineProperty(this, Ra, {
          value: la
        }), Object.defineProperty(this, Aa, {
          value: Na
        }), Object.defineProperty(this, sa, {
          get: fa,
          set: void 0
        }), Object.defineProperty(this, Ua, {
          value: Wa
        }), Object.defineProperty(this, Ka, {
          value: Ya
        }), Object.defineProperty(this, Za, {
          value: ia
        }), Object.defineProperty(this, Qa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, La, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ga, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, za, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Ea, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Pa, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, xa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wa, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ca, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, su.b)(this, La)[La] && null === (0, su.b)(this, pa)[pa]
      }
      async open(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, su.b)(this, za)[za]) return zO._c.ModuleTrap;
        let TO = (0, su.b)(this, Qa)[Qa];
        if (!TO) {
          const OO = (0, su.b)(this, Ea)[Ea];
          (0, su.b)(this, Pa)[Pa]++;
          try {
            TO = await this.deps.load()
          } catch (HO) {
            return (0, su.b)(this, Pa)[Pa]--, OO !== (0, su.b)(this, Ea)[Ea] ? "stopped" : (0, su.b)(this, Ua)[Ua](HO, DO)
          }
          if ((0, su.b)(this, Pa)[Pa]--, OO !== (0, su.b)(this, Ea)[Ea]) return (0, su.b)(this, Qa)[Qa] || 0 !== (0, su.b)(this, Pa)[Pa] || (0, su.b)(this, za)[za] || this.deps.unload(), "stopped";
          if ((0, su.b)(this, za)[za]) return zO._c.ModuleTrap;
          const MO = TO.xOO(),
            SO = this.deps.core.XOO();
          if (MO !== SO) return (0, su.b)(this, Ua)[Ua](new Error(`replay port version ${MO}, the core's ${SO}`), DO);
          (0, su.b)(this, Qa)[Qa] = TO
        }
        if (!(0, su.b)(this, La)[La]) {
          const OO = TO;
          if (!(0, su.b)(this, ja)[ja]((() => {
              (0, su.b)(this, La)[La] = new OO.JDO, (0, su.b)(this, ga)[ga] = OO.BDO()
            }))) return zO._c.ModuleTrap
        }
        let SO = !1;
        return (0, su.b)(this, Ra)[Ra](((DO, TO) => {
          null !== (0, su.b)(this, pa)[pa] && DO.step(0, 0);
          const HO = DO.stage(OO.length);
          0 !== HO && (new Uint8Array(TO.buffer, HO, OO.length).set(OO), DO.open(), null !== MO && DO.mDO(MO), (0, su.b)(this, Xa)[Xa] = (0, su.b)(this, xa)[xa], (0, su.b)(this, pa)[pa] = null, (0, su.b)(this, wa)[wa]++, SO = !0)
        })) ? SO ? "opening" : zO._c.TooLarge : zO._c.ModuleTrap
      }
      beforeFrame(OO) {
        const DO = (0, su.b)(this, La)[La],
          MO = (0, su.b)(this, ga)[ga];
        if (!DO || !MO || null !== (0, su.b)(this, pa)[pa]) return;
        const {
          core: TO
        } = this.deps, SO = TO.zOO(OO);
        if (SO < 0) return;
        const HO = Math.floor(SO);
        let IO, uO;
        try {
          IO = DO.step(HO, SO - HO), uO = DO.qDO()
        } catch (aO) {
          return void(0, su.b)(this, ea)[ea](aO)
        }
        const kO = TO.SOO(1, IO);
        if (0 === kO) {
          const OO = (0, su.b)(this, Ra)[Ra]((OO => {
            OO.close()
          }));
          if (!OO) return;
          return (0, su.b)(this, sa)[sa] ? (0, su.b)(this, pa)[pa] = "drop" : (0, su.b)(this, Ka)[Ka](), void TO.LOO(zO._c.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), kO, IO).set(new Uint8Array(MO.buffer, uO, IO))
      }
      play() {
        (0, su.b)(this, Aa)[Aa]((OO => {
          OO.play()
        }))
      }
      pause() {
        (0, su.b)(this, Aa)[Aa]((OO => {
          OO.pause()
        }))
      }
      seek(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, su.b)(this, Aa)[Aa]((MO => {
          MO.seek(OO, DO)
        }))
      }
      setMark(OO, DO) {
        return (0, su.b)(this, Aa)[Aa]((MO => {
          MO.FDO(OO, DO)
        }))
      }
      addKeyframe(OO, DO) {
        return (0, su.b)(this, Aa)[Aa]((MO => {
          MO.tDO(OO[0], OO[1], OO[2], DO[0], DO[1], DO[2])
        }))
      }
      setKeyframe(OO, DO) {
        return (0, su.b)(this, Aa)[Aa]((MO => {
          MO.oDO(OO, DO)
        }))
      }
      moveKeyframe(OO, DO) {
        return (0, su.b)(this, Aa)[Aa]((MO => {
          MO.vDO(OO, DO)
        }))
      }
      deleteKeyframes(OO, DO) {
        return (0, su.b)(this, Aa)[Aa]((MO => {
          MO.VDO(OO, DO)
        }))
      }
      crop(OO, DO) {
        return null === (0, su.b)(this, xa)[xa] && (0, su.b)(this, Aa)[Aa]((MO => {
          MO.crop(OO, DO)
        }))
      }
      beginSave() {
        const OO = (0, su.b)(this, Ca)[Ca];
        if ((0, su.b)(this, Ca)[Ca] = null, null !== OO && OO !== (0, su.b)(this, wa)[wa]) return null;
        let DO = 0,
          MO = null;
        if ((0, su.b)(this, Ra)[Ra](((OO, TO) => {
            DO = OO.save(), 0 !== DO && (MO = new Uint8Array(TO.buffer, OO.bDO(), OO.GDO()).slice())
          })), 0 === DO || !MO) return null;
        const TO = {
          headLen: DO,
          editState: MO,
          givenUp: () => (0, su.b)(this, Xa)[Xa] === TO,
          head: (OO, DO) => {
            if ((0, su.b)(this, xa)[xa] !== TO || !(0, su.b)(this, sa)[sa]) return null;
            let MO = null;
            return (0, su.b)(this, Ra)[Ra](((TO, SO) => {
              const HO = TO.nDO();
              0 !== HO && OO >= 0 && DO >= 0 && OO + DO <= HO && (MO = new Uint8Array(SO.buffer, TO.OMO() + OO, DO))
            })), MO
          },
          end: () => {
            if ((0, su.b)(this, xa)[xa] !== TO) return;
            (0, su.b)(this, xa)[xa] = null, (0, su.b)(this, Xa)[Xa] = null, (0, su.b)(this, Ra)[Ra]((OO => {
              OO.DMO()
            }));
            const OO = (0, su.b)(this, pa)[pa];
            (0, su.b)(this, pa)[pa] = null, "unload" === OO ? (0, su.b)(this, Za)[Za]() : "drop" === OO && (0, su.b)(this, Ka)[Ka]()
          }
        };
        return (0, su.b)(this, xa)[xa] = TO, TO
      }
      askSave() {
        (0, su.b)(this, Ca)[Ca] = (0, su.b)(this, wa)[wa]
      }
      setSpeed(OO) {
        (0, su.b)(this, Aa)[Aa]((DO => {
          DO.MMO(OO)
        }))
      }
      setCameraMode(OO) {
        (0, su.b)(this, Aa)[Aa]((DO => {
          DO.TMO(OO)
        }))
      }
      close() {
        (0, su.b)(this, Aa)[Aa]((OO => {
          OO.close()
        }))
      }
      stop() {
        (0, su.b)(this, Ea)[Ea]++, (0, su.b)(this, sa)[sa] && ((0, su.b)(this, Ra)[Ra]((OO => {
          OO.close()
        })), (0, su.b)(this, La)[La]) ? (0, su.b)(this, pa)[pa] = "unload" : (0, su.b)(this, Za)[Za]()
      }
    }

    function ia() {
      (0, su.b)(this, Ka)[Ka](), (0, su.b)(this, za)[za] || ((0, su.b)(this, Qa)[Qa] = null, this.deps.unload())
    }

    function Ya() {
      (0, su.b)(this, Ra)[Ra]((OO => {
        OO.free()
      })), (0, su.b)(this, La)[La] = null, (0, su.b)(this, ga)[ga] = null
    }
    async function Wa(OO, DO) {
      return await this.deps.staleOr(OO, (() => {}), {
        beforeReload: DO
      }) ? "reloading" : zO._c.ModuleLoad
    }

    function fa() {
      return null !== (0, su.b)(this, xa)[xa] && (0, su.b)(this, Xa)[Xa] !== (0, su.b)(this, xa)[xa]
    }

    function Na(OO) {
      return null === (0, su.b)(this, pa)[pa] && (0, su.b)(this, Ra)[Ra](OO)
    }

    function la(OO) {
      const DO = (0, su.b)(this, La)[La],
        MO = (0, su.b)(this, ga)[ga];
      return !(!DO || !MO) && (0, su.b)(this, ja)[ja]((() => {
        OO(DO, MO)
      }))
    }

    function da(OO) {
      if ((0, su.b)(this, za)[za]) return !1;
      try {
        return OO(), !0
      } catch (DO) {
        return (0, su.b)(this, ea)[ea](DO), !1
      }
    }

    function qa(OO) {
      if (!(OO instanceof WebAssembly.RuntimeError)) throw OO;
      (0, su.b)(this, za)[za] = !0, (0, su.b)(this, La)[La] = null, (0, su.b)(this, ga)[ga] = null, (0, su.b)(this, Qa)[Qa] = null, this.deps.crash(this.deps.markTrapped(OO)), this.deps.core.LOO(zO._c.ModuleTrap)
    }
    var ha = MO(9430),
      ra = MO(44169);
    const ca = "[bloxd-wasm-client]";
    const Ja = String(Ou);

    function Ba(OO) {
      return null === OO || OO === Ja ? void 0 : OO
    }

    function ma(OO) {
      var DO, MO, TO, SO, HO, IO, kO;
      switch (OO.what) {
        case zO.id.FlyingText: {
          let DO;
          try {
            DO = JSON.parse(OO.contentJson)
          } catch (aO) {
            return void console.warn(`${ca} a replay's flying text isn't JSON`, aO)
          }
          uO.k.kL("forceFlyingMiddleMessage", {
            content: DO,
            GD: OO.GD,
            angle: OO.angle,
            nD: OO.nD
          });
          break
        }
        case zO.id.PlayerKilled:
          (0, ra.g)({
            kind: "killed",
            body: {
              deadEId: null !== (DO = Ba(OO.dead)) && void 0 !== DO ? DO : "",
              killerEId: Ba(OO.killer),
              withItem: null !== (MO = OO.withItem) && void 0 !== MO ? MO : "",
              killstreak: OO.killstreak
            }
          });
          break;
        case zO.id.Killfeed:
          (0, ra.g)({
            kind: "custom",
            body: {
              killer: {
                eId: Ba(OO.killerId),
                name: null !== (TO = OO.killerName) && void 0 !== TO ? TO : void 0,
                colour: null !== (SO = OO.killerColour) && void 0 !== SO ? SO : void 0
              },
              victim: {
                eId: Ba(OO.victimId),
                name: null !== (HO = OO.victimName) && void 0 !== HO ? HO : void 0,
                colour: null !== (IO = OO.victimColour) && void 0 !== IO ? IO : void 0
              },
              withItem: null !== (kO = OO.withItem) && void 0 !== kO ? kO : ""
            }
          })
      }
    }
    const Fa = "[bloxd-wasm-client]";

    function ta(OO) {
      if (void 0 === OO || null === OO || "" === OO) return null;
      const DO = Number(OO);
      return Number.isInteger(DO) && DO > Ou && DO <= 2147483647 ? DO : null
    }

    function oa(OO) {
      return {
        id: ta(OO.eId),
        name: "string" === typeof OO.name ? OO.name : null,
        colour: "string" === typeof OO.colour ? OO.colour : null
      }
    }

    function va(OO) {
      const DO = (0, Qu.n)(uH.ic.PlayerKilled, (DO => {
          var MO, TO;
          const SO = (0, au.e)(DO);
          if (!(0, au.c)(SO)) return;
          const {
            deadEId: HO,
            killerEId: IO,
            withItem: uO,
            killstreak: kO
          } = SO;
          OO.recordPlayerKilled(null !== (MO = ta(HO)) && void 0 !== MO ? MO : Ou, null !== (TO = ta(IO)) && void 0 !== TO ? TO : Ou, "number" === typeof kO ? kO : 0, "string" === typeof uO ? uO : "")
        })),
        MO = (0, Qu.n)(uH.ic.CustomKillfeed, (DO => {
          const MO = (0, au.e)(DO);
          if (!(0, au.c)(MO) || !(0, au.c)(MO.killer) || !(0, au.c)(MO.victim)) return;
          const {
            killer: TO,
            victim: SO,
            withItem: HO
          } = MO;
          OO.recordKillfeed(oa(TO), oa(SO), "string" === typeof HO ? HO : null)
        }));
      return () => {
        DO(), MO()
      }
    }

    function Va(OO) {
      let DO = null;
      const MO = () => {
        const {
          enableClipping: MO,
          clipDurationSeconds: TO
        } = VM.e.get("clientEscMenuOptions"), SO = `${MO}:${TO}`;
        SO !== DO && (DO = SO, OO.recorder.setPrefs(MO, TO))
      };
      return MO(), (0, uO.o)("appManagerUpdated|clientEscMenuOptions", MO)
    }

    function ba(OO) {
      return !0 === OO.get("canRecordReplays")
    }
    const Ga = "replayModule",
      na = "recorderModule",
      OQ = 64 << 20;

    function DQ(OO, DO, MO) {
      return function() {
        return OO.isStopped ? MO : DO(...arguments)
      }
    }
    const MQ = {
      open: () => Promise.reject(new Error(BI.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function TQ() {
      return MO.e(94).then((() => MO(66449)))
    }

    function SQ(OO) {
      (0, BI.l)({
        text: OO,
        type: "Error"
      })
    }
    class HQ {
      constructor(OO) {
        this.deps = OO, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: DO,
          api: TO,
          core: SO
        } = OO, IO = () => OO.memory().buffer, uO = () => DO.isStopped ? null : DO.rings.cmd, kO = DQ(DO, ((OO, DO) => SO.SOO(OO, DO)), 0), aO = () => SO.XOO();
        let QO = null;
        this.replay = new ya({
          core: {
            zOO: DQ(DO, (OO => SO.zOO(OO)), -1),
            SOO: kO,
            XOO: aO,
            LOO: DQ(DO, (OO => {
              SO.LOO(OO)
            }), void 0)
          },
          coreBuffer: IO,
          load: async () => (QO = await MO.e(95).then((() => MO(66457))), QO.loadReplayModule()),
          unload: () => {
            var OO;
            null === (OO = QO) || void 0 === OO || OO.unloadReplayModule()
          },
          markTrapped: OO => QO ? QO.markReplayTrapped(OO) : new Error(String(OO)),
          staleOr: (DO, MO, TO) => OO.staleOr(Ga, DO, MO, TO),
          crash: DO => {
            OO.reportFault(Ga, DO)
          }
        });
        let LO = null;
        const gO = () => {
          var OO, DO;
          return null !== (OO = null === (DO = LO) || void 0 === DO ? void 0 : DO.recorderMemoryBytes()) && void 0 !== OO ? OO : 0
        };
        this.recorder = new Yk({
          core: {
            HOO: DQ(DO, (OO => SO.HOO(OO)), 0),
            uOO: DQ(DO, (OO => SO.uOO(OO)), 0),
            SOO: kO,
            XOO: aO
          },
          coreCommand: (OO, DO) => {
            var MO, TO;
            return null !== (MO = null === (TO = uO()) || void 0 === TO ? void 0 : TO.writeCmd(OO, 0, DO)) && void 0 !== MO && MO
          },
          coreBuffer: IO,
          load: async () => (LO = await TQ(), LO.loadRecorderModule()),
          prefetch: () => {
            TQ().then((OO => OO.prefetchRecorderModule())).catch((OO => {
              console.warn(`${Fa} the recorder module didn't prefetch, so a save loads it:`, OO)
            }))
          },
          unload: () => {
            var OO;
            null === (OO = LO) || void 0 === OO || OO.unloadRecorderModule()
          },
          markTrapped: OO => LO ? LO.markRecorderTrapped(OO) : new Error(String(OO)),
          memoryBytes: gO,
          staleOr: (DO, MO) => OO.staleOr(na, DO, MO),
          crash: DO => {
            OO.reportFault(na, DO)
          },
          allowed: () => ba(OO.options),
          failed: OO => {
            this.runtime.recorder.stopped(), SQ(OO)
          },
          events: (OO, DO) => {
            this.runtime.recorderEvents(OO, DO)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: SQ,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            PO()
          }
        });
        const zO = new nI({
          core: {
            WOO: DQ(DO, (OO => SO.WOO(OO)), 0),
            aOO: DQ(DO, (() => {
              SO.aOO()
            }), void 0),
            Ng: DQ(DO, (() => SO.Ng()), 0),
            POO: DQ(DO, (() => SO.POO()), 0)
          },
          buffer: IO,
          apiView: () => TO.apiView,
          cmd: uO,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new aa({
          api: TO,
          cmd: uO,
          loadHook: ka,
          onError: OO => {
            console.warn(`${Fa} the recorded game's replay hooks:`, OO)
          }
        });
        let EO = null;
        const PO = () => {
            var OO;
            const DO = (0, tI.c)(xO.recorder.current, this.recorder.busy, gO()),
              MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.recState) && void 0 !== OO ? OO : null;
            MO !== EO && (EO = MO, (0, FI._)())
          },
          xO = new ku({
            client: zO,
            buffer: IO,
            setHoldDraws: OO => {
              DO.setHoldDraws(OO)
            },
            notify: BI.l,
            onRecorderState: () => {
              var OO;
              null === (OO = (0, tI.j)()) || void 0 === OO || OO.recorderChanged(), PO()
            },
            onViewerChange: () => {
              var OO;
              null === (OO = (0, tI.j)()) || void 0 === OO || OO.viewerChanged()
            },
            onReplayOption: DO => {
              ! function(OO, DO) {
                var MO, TO;
                const SO = uH.tb[DO.key];
                if (void 0 === SO) return;
                let HO = null !== (MO = DO.value) && void 0 !== MO ? MO : JSON.parse(JSON.stringify(null !== (TO = ha.d[SO]) && void 0 !== TO ? TO : null));
                if (null !== DO.value && DO.key < uH.Wb.Environment && "string" === typeof HO) try {
                  HO = JSON.parse(HO)
                } catch (IO) {
                  return void console.warn(`${ca} a replay's ${SO} isn't JSON`, IO)
                }
                OO.applyNewClientOptions({
                  [SO]: HO
                })
              }(OO.options, DO)
            },
            onReplayUiEvent: ma,
            onReplayOpened: DO => {
              this.entityHooks.opened((0, HO.Xb)(DO)), OO.replayShaderPack(DO)
            },
            meshPending: () => {
              var OO, MO;
              return null !== (OO = null === (MO = DO.lastHeader) || void 0 === MO ? void 0 : MO.renderPending) && void 0 !== OO ? OO : 0
            },
            viewerOpen: mI.e,
            download: OO => {
              (0, cI.k)(OO)
            },
            canDownload: cI.h
          });
        this.runtime = xO, TO.replay = xO.sink, (0, tI.x)(xO, {
          memoryBytes: gO,
          busy: () => this.recorder.busy
        });
        const XO = new zu({
          live: () => {
            var OO;
            return !DO.isStopped && !0 === (null === (OO = xO.currentViewer) || void 0 === OO ? void 0 : OO.inPlayback)
          },
          cmd: uO,
          dragScale: Ku
        });
        var pO, wO;
        this.freecam = XO, (0, tI.u)(XO), this.recordedOptions = function(OO, DO) {
          const MO = uH.tb,
            TO = MO.map(((MO, TO) => DO.subscribe(MO, (DO => {
              OO.setOption(TO, DO)
            }))));
          return {
            sendAll() {
              OO.setAllOptions(MO.map((OO => DO.get(OO))))
            },
            stop() {
              for (const OO of TO) OO()
            }
          }
        }(xO.recorder, OO.options), this.stops = [(0, XH.h)((OO => {
          XO.flush();
          try {
            this.replay.beforeFrame(OO)
          } catch (DO) {
            this.deps.reportFault("replayFrame", DO)
          }
        })), (0, XH.v)(((OO, DO) => {
          try {
            this.recorder.afterFrame(), DO && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (MO) {
            this.deps.reportFault("recorderFrame", MO)
          }
          try {
            xO.afterFrame(OO)
          } catch (MO) {
            this.deps.reportFault("replayRuntime", MO)
          }
        })), Va(xO), (pO = OO.options, wO = () => {
          this.recorder.gateOpened()
        }, pO.subscribe("canRecordReplays", (() => {
          ba(pO) && wO()
        }))), () => {
          this.recordedOptions.stop()
        }, va(xO.recorder), (0, Lu.g)((OO => {
          let {
            action: DO,
            down: MO
          } = OO;
          var TO;
          MO && (null === (TO = (0, tI.j)()) || void 0 === TO || TO.keyDown(DO))
        }))];
        const CO = () => {
          const OO = xO.currentViewer;
          return !0 === (null === OO || void 0 === OO ? void 0 : OO.isOpen) ? OO : null
        };
        (0, JI.f)({
          open: (OO, DO) => this.open(OO, DO),
          replayKey: () => {
            var OO, DO;
            return null !== (OO = null === (DO = CO()) || void 0 === DO ? void 0 : DO.id) && void 0 !== OO ? OO : null
          },
          maxBytes: OQ,
          saveRefusal: () => {
            var OO, DO;
            return null !== (OO = null === (DO = CO()) || void 0 === DO ? void 0 : DO.saveRefusal) && void 0 !== OO ? OO : null
          },
          encode: () => {
            var OO, DO;
            return null !== (OO = null === (DO = CO()) || void 0 === DO ? void 0 : DO.save()) && void 0 !== OO ? OO : Promise.resolve(null)
          },
          fileHandle: () => {
            var OO, DO;
            return null !== (OO = null === (DO = xO.currentViewer) || void 0 === DO ? void 0 : DO.fileHandle) && void 0 !== OO ? OO : null
          },
          markSaved: (OO, DO) => {
            var MO;
            null === (MO = xO.currentViewer) || void 0 === MO || MO.markSaved(OO, DO)
          }
        })
      }
      netEvent(OO) {
        if ("connection" === OO.type)
          if (OO.phase === zO.D.Activated) {
            this.activeConn = OO.conn;
            const DO = this.deps.sessionInfo(OO.conn);
            null !== DO && (this.runtime.activated({
              lobbyType: (0, eO.q)(DO.lobbyName),
              gameNameWithVariation: DO.gameNameWithVariation,
              lobbyName: DO.lobbyName
            }), this.recordedOptions.sendAll())
          } else OO.phase !== zO.D.Left && OO.phase !== zO.D.Closed || OO.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const OO of this.stops) OO();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, tI.p)() === this.runtime && (0, tI.x)(null), (0, tI.l)() === this.freecam && (0, tI.u)(null), (0, JI.f)(MQ), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(OO, DO) {
        const {
          running: MO
        } = this.deps;
        if (MO.isStopped) throw new Error(BI.e.coreStopped.text);
        if (OO.byteLength > OQ) throw new Error(BI.e.cantOpen.text);
        let TO;
        try {
          TO = await async function(OO) {
            const DO = await OO.loadViewer();
            return DO.inPlayback || (0, XH.F)().leaveGame(null), DO
          }(this.runtime)
        } catch (SO) {
          throw console.warn(`${Fa} the replay viewer didn't load`, SO), new Error(BI.e.viewerLoadFailed.text)
        }
        if (MO.isStopped) throw new Error(BI.e.coreStopped.text);
        await TO.open(OO, DO)
      }
    }
    var IQ = MO(41225),
      uQ = MO(41316),
      kQ = MO(44046),
      aQ = MO(44103),
      QQ = MO(3338);

    function LQ(OO) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const DO = URL.createObjectURL(new Blob([OO], {
        type: "text/javascript"
      }));
      let MO;
      try {
        MO = new Worker(DO)
      } catch (TO) {
        throw URL.revokeObjectURL(DO), TO
      }
      return {
        worker: MO,
        stop: () => {
          MO.terminate(), URL.revokeObjectURL(DO)
        }
      }
    }
    const gQ = new class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LQ;
          this.start = OO, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(OO, DO) {
          return new Promise(((MO, TO) => {
            let SO;
            try {
              var HO;
              SO = null !== (HO = this.running) && void 0 !== HO ? HO : this.started()
            } catch (kO) {
              return void TO(kO)
            }
            const IO = this.nextJob++;
            this.jobs.set(IO, {
              resolve: MO,
              reject: TO
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const uO = OO.slice();
            SO.worker.postMessage({
              job: IO,
              png: uO.buffer,
              maxSide: DO
            }, [uO.buffer])
          }))
        }
        started() {
          const OO = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return OO.worker.onmessage = OO => {
            this.answered(OO.data)
          }, OO.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, OO.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = OO, OO
        }
        answered(OO) {
          const DO = null !== OO && void 0 !== OO ? OO : {},
            MO = "number" === typeof DO.job ? this.jobs.get(DO.job) : void 0;
          if (void 0 === MO) return;
          this.jobs.delete(DO.job);
          const {
            width: TO,
            height: SO,
            texels: HO
          } = DO;
          "number" === typeof TO && "number" === typeof SO && HO instanceof Uint8Array && HO.length === TO * SO && TO > 0 ? MO.resolve({
            texels: HO,
            width: TO,
            height: SO
          }) : MO.reject(new Error("string" === typeof DO.error ? DO.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(OO) {
          const DO = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const MO = [...this.jobs.values()];
          this.jobs.clear();
          for (const TO of MO) TO.reject(null !== OO && void 0 !== OO ? OO : new Error("the R8 texels worker stopped"));
          null === DO || void 0 === DO || DO.stop()
        }
      },
      zQ = {
        takes: kQ.u,
        decode: (OO, DO) => gQ.decode(OO, DO),
        register: OO => {
          let {
            texels: DO,
            width: MO,
            height: TO
          } = OO;
          return (0, kQ.m)(DO, MO, TO)
        }
      },
      EQ = new Set;

    function PQ(OO, DO) {
      const MO = DO instanceof Error ? DO.message : String(DO);
      !EQ.has(MO) && EQ.size < 4 && (EQ.add(MO), console.warn(`skyTexels: ${OO} didn't decode to R8 texels; the stars load as bitmaps`, DO))
    }
    const xQ = [1e3, 3e3, 9e3],
      XQ = 1024;
    class pQ {
      constructor(OO) {
        this.host = OO, this.sets = new Map, this.table = [], this.generation = 0, this.Vg = !1
      }
      onEvent(OO) {
        const DO = function(OO) {
          if (OO.byteLength !== zO.sd) return null;
          const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
          return {
            want: DO.getUint16(0, !0),
            release: DO.getUint16(2, !0)
          }
        }(OO);
        DO && !this.Vg && (DO.release !== zO.vd && this.release(DO.release), DO.want !== zO.vd && this.want(DO.want))
      }
      reset(OO) {
        if (!this.Vg) {
          for (const [OO, DO] of this.sets) "ready" === DO.state && this.releaseAll(DO.distinct), this.sets.delete(OO);
          this.table = OO, this.generation++
        }
      }
      dispose() {
        if (this.Vg) return;
        this.Vg = !0, this.generation++, this.table = [];
        const OO = [...this.sets.values()];
        this.sets.clear();
        let DO = null;
        for (const TO of OO)
          for (const OO of "ready" === TO.state ? TO.distinct : []) try {
            this.host.G9(OO)
          } catch (MO) {
            DO ??= {
              error: MO
            }
          }
        if (DO) throw DO.error
      }
      isReady(OO) {
        var DO;
        return "ready" === (null === (DO = this.sets.get(OO)) || void 0 === DO ? void 0 : DO.state)
      }
      want(OO) {
        const DO = this.sets.get(OO);
        if ("loading" === (null === DO || void 0 === DO ? void 0 : DO.state)) return DO.wanted = !0, void this.capAnswer(OO, DO);
        if ("ready" === (null === DO || void 0 === DO ? void 0 : DO.state)) return void this.host.sendReady(CQ(OO, DO.images, DO.size));
        const MO = this.table[OO];
        if (!MO || 1 !== MO.urls.length && MO.urls.length !== uH.dc.CubeFaces) return this.host.sendReady(ZQ(OO)), void this.host.onLoadFailed(OO, "", new Error(`no image set ${OO}`));
        const TO = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(OO, TO), this.load(OO, MO, TO, this.generation, 0), this.capAnswer(OO, TO)
      }
      capAnswer(OO, DO) {
        this.host.wait(4e3, (() => {
          this.sets.get(OO) === DO && DO.wanted && this.host.sendReady(ZQ(OO))
        }))
      }
      load(OO, DO, MO, TO, SO) {
        const HO = [...new Set(DO.urls)];
        Promise.allSettled(HO.map((OO => this.host.loadImage(OO, DO)))).then((IO => {
          const uO = IO.flatMap((OO => "fulfilled" === OO.status ? [OO.value] : [])),
            kO = TO === this.generation && this.sets.get(OO) === MO,
            aO = IO.findIndex((OO => "rejected" === OO.status));
          if (!kO || !MO.wanted) return this.Vg ? void this.releaseAfterDispose(uO.map(wQ)) : (this.releaseAll(uO.map(wQ)), void(kO && this.sets.delete(OO)));
          aO < 0 ? this.loaded(OO, DO, HO, uO) : (this.releaseAll(uO.map(wQ)), this.host.sendReady(ZQ(OO)), SO < xQ.length ? this.host.wait(xQ[SO], (() => {
            TO === this.generation && this.sets.get(OO) === MO && (MO.wanted ? this.load(OO, DO, MO, TO, SO + 1) : this.sets.delete(OO))
          })) : (this.sets.delete(OO), this.host.onLoadFailed(OO, HO[aO], IO[aO].reason)))
        }))
      }
      loaded(OO, DO, MO, TO) {
        const [SO] = TO, HO = [SO.width, SO.height], IO = TO.every((OO => OO.width === HO[0] && OO.height === HO[1])), uO = DO.urls.length === uH.dc.CubeFaces;
        if (!IO || HO[0] <= 0 || HO[1] <= 0 || HO[0] > 65535 || HO[1] > 65535 || uO && HO[0] !== HO[1]) {
          this.releaseAll(TO.map(wQ)), this.sets.delete(OO), this.host.sendReady(ZQ(OO));
          const MO = TO.map((OO => `${OO.width}x${OO.height}`));
          return void this.host.onLoadFailed(OO, DO.urls[0], new Error(`set ${OO}'s images can't make its texture: ${MO.join(", ")}`))
        }
        const kO = DO.urls.map((OO => TO[MO.indexOf(OO)].id)),
          aO = TO.map(wQ);
        this.sets.set(OO, {
          state: "ready",
          images: kO,
          distinct: aO,
          size: HO
        }), this.host.sendReady(CQ(OO, kO, HO))
      }
      release(OO) {
        const DO = this.sets.get(OO);
        "loading" === (null === DO || void 0 === DO ? void 0 : DO.state) ? DO.wanted = !1: "ready" === (null === DO || void 0 === DO ? void 0 : DO.state) && (this.releaseAll(DO.distinct), this.sets.delete(OO))
      }
      releaseAll(OO) {
        for (const DO of OO) this.host.G9(DO)
      }
      releaseAfterDispose(OO) {
        for (const DO of OO) try {
          this.host.G9(DO)
        } catch {}
      }
    }

    function wQ(OO) {
      return OO.id
    }

    function CQ(OO, DO, MO) {
      const TO = new Uint8Array(uH.dc.SkyImagesReadyBytes),
        SO = new DataView(TO.buffer);
      return SO.setUint16(0, OO, !0), SO.setUint16(2, DO.length, !0), SO.setUint16(4, MO[0], !0), SO.setUint16(6, MO[1], !0), DO.slice(0, uH.dc.CubeFaces).forEach(((OO, DO) => {
        SO.setUint32(8 + 4 * DO, OO, !0)
      })), TO
    }

    function ZQ(OO) {
      const DO = new Uint8Array(uH.dc.SkyImagesReadyBytes),
        MO = new DataView(DO.buffer);
      return MO.setUint16(0, OO, !0), MO.setUint16(2, uH.dc.Failed, !0), DO
    }
    let KQ = Promise.resolve();
    async function UQ(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zQ;
      const {
        orientation: TO
      } = DO;
      let SO;
      try {
        SO = await (0, QQ.F)(OO)
      } catch (uO) {
        throw new kQ.c("fetch", OO, {
          cause: uO
        })
      }
      if (!0 === DO.r8 && "none" === TO && MO.takes()) {
        const DO = await async function(OO, DO, MO, TO) {
          let SO;
          try {
            SO = await TO.decode(OO, MO)
          } catch (IO) {
            return PQ(DO, IO), null
          }
          const HO = TO.register(SO);
          return null === HO ? (PQ(DO, new Error("the renderer no longer takes R8 texels")), null) : {
            id: HO,
            width: SO.width,
            height: SO.height
          }
        }(SO, OO, 1024, MO);
        if (null !== DO) return DO
      }
      const HO = KQ.then((() => async function(OO, DO) {
        const MO = new Blob([OO.slice()]);
        let TO = await createImageBitmap(MO, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: DO
        });
        const SO = XQ / Math.max(TO.width, TO.height);
        if (SO < 1) {
          const OO = TO;
          try {
            TO = await createImageBitmap(OO, {
              resizeWidth: Math.max(1, Math.round(OO.width * SO)),
              resizeHeight: Math.max(1, Math.round(OO.height * SO)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            OO.close()
          }
        }
        return TO
      }(SO, TO)));
      let IO;
      KQ = HO.catch((() => {}));
      try {
        IO = await HO
      } catch (uO) {
        throw new kQ.c("decode", OO, {
          cause: uO
        })
      }
      return {
        id: (0, kQ.k)(IO),
        width: IO.width,
        height: IO.height
      }
    }
    var sQ = MO(2988),
      AQ = MO(38386),
      RQ = (MO(919), MO(5782));
    const jQ = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function eQ(OO) {
      return OO.map((OO => OO.replace(jQ, "/textures/skyBoxes/$1/1024/$2")))
    }
    const yQ = sQ.g.length,
      iQ = new Set([...sQ.g, "earth"]);

    function YQ(OO) {
      const DO = [],
        MO = [],
        TO = (OO, TO) => {
          if ("custom" === TO.type) {
            MO.push({
              id: OO,
              kind: uH.dc.KindCustom,
              set: DO.length,
              earth: null
            });
            const SO = [TO.px, TO.py, TO.pz, TO.nx, TO.ny, TO.nz];
            DO.push({
              urls: eQ(SO),
              orientation: "none"
            })
          } else MO.push({
            id: OO,
            kind: uH.dc.KindEarth,
            set: 0,
            earth: TO
          })
        };
      sQ.g.forEach(((DO, MO) => {
        var SO;
        TO(MO, null !== (SO = WQ(OO[DO])) && void 0 !== SO ? SO : AQ.n[DO])
      }));
      const SO = WQ(OO.earth);
      "earth" === (null === SO || void 0 === SO ? void 0 : SO.type) && TO(yQ, SO);
      const HO = new TextEncoder,
        IO = [],
        uO = [];
      for (const [zO, EO] of Object.entries(OO)) {
        const OO = iQ.has(zO) ? null : WQ(EO);
        if (null === OO) continue;
        const DO = HO.encode(zO);
        DO.length > 255 ? uO.push(`Ignoring texture pack skybox ${zO}, whose name is over 255 bytes`) : IO.length === uH.dc.MaxAdded ? uO.push(`Ignoring texture pack skybox ${zO}, past the ${uH.dc.MaxAdded} skies a pack can add`) : (IO.push(DO), TO(uH.dc.AddedId, OO))
      }
      const kO = DO.length;
      DO.push({
        urls: AQ.g.map((OO => AQ.j + OO)),
        orientation: "none",
        r8: !0
      }), DO.push({
        urls: [AQ.l],
        orientation: "flipY"
      }), DO.push({
        urls: [AQ.e],
        orientation: "flipY"
      });
      const aO = uH.dc.SkyTableHeaderBytes + MO.length * uH.dc.SkyTableEntryBytes,
        QO = new Uint8Array(aO + IO.reduce(((OO, DO) => OO + 1 + DO.length), 0)),
        LO = new DataView(QO.buffer);
      LO.setUint16(0, kO, !0), LO.setUint16(2, kO + 1, !0), LO.setUint16(4, kO + 2, !0), LO.setUint16(6, MO.length, !0), MO.forEach(((OO, DO) => {
        const MO = uH.dc.SkyTableHeaderBytes + DO * uH.dc.SkyTableEntryBytes;
        LO.setUint16(MO, OO.id, !0), LO.setUint8(MO + 2, OO.kind);
        const TO = MO + 4;
        OO.earth ? function(OO, DO, MO) {
          const TO = OO;
          let SO = 0,
            HO = 0;
          for (const [IO, uO] of fQ) {
            const OO = TO[IO];
            "number" === typeof OO && Number.isFinite(OO) && (DO.setFloat32(MO + 4 * uO, OO, !0), SO |= 1 << uO)
          }
          for (const [IO, uO, kO] of NQ) {
            const OO = TO[IO];
            Array.isArray(OO) && 3 === OO.length && OO.every((OO => "number" === typeof OO && Number.isFinite(OO))) && (OO.forEach(((OO, TO) => {
              DO.setFloat32(MO + kO + 4 * TO, OO, !0)
            })), SO |= uO)
          }
          lQ.forEach(((OO, HO) => {
            let [IO, uO] = OO;
            const kO = TO[IO];
            "number" === typeof kO && Number.isFinite(kO) && (DO.setFloat32(MO + uH.r.CameraOffsetAt + 4 * HO, kO, !0), SO |= uO)
          }));
          for (const [IO, uO] of dQ) {
            const OO = TO[IO];
            null !== OO && void 0 !== OO && (SO |= uO, OO && (HO |= uO >>> 14))
          }
          DO.setUint32(MO + uH.r.PresentAt, SO, !0), DO.setUint8(MO + uH.r.FlagsAt, HO)
        }(OO.earth, LO, TO) : LO.setUint16(TO, OO.set, !0)
      }));
      let gO = aO;
      for (const zO of IO) QO[gO] = zO.length, QO.set(zO, gO + 1), gO += 1 + zO.length;
      return {
        payload: QO,
        sets: DO,
        leftOut: uO
      }
    }

    function WQ(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const DO = OO;
      if ("earth" === DO.type) return OO;
      return "custom" === DO.type && ["px", "py", "pz", "nx", "ny", "nz"].every((OO => {
        const MO = DO[OO];
        return "string" === typeof MO && MO.length > 0
      })) ? OO : null
    }
    const fQ = [
        ["inclination", uH.r.Inclination],
        ["turbidity", uH.r.Turbidity],
        ["luminance", uH.r.Luminance],
        ["rayleigh", uH.r.Rayleigh],
        ["mieCoefficient", uH.r.MieCoefficient],
        ["mieDirectionalG", uH.r.MieDirectionalG],
        ["distance", uH.r.Distance],
        ["azimuth", uH.r.Azimuth]
      ],
      NQ = [
        ["sunPosition", uH.r.SunPosition, uH.r.SunPositionAt],
        ["up", uH.r.Up, uH.r.UpAt],
        ["vertexTint", uH.r.VertexTint, uH.r.VertexTintAt]
      ],
      lQ = [
        ["xCameraOffset", uH.r.CameraOffsetX],
        ["yCameraOffset", uH.r.CameraOffsetY],
        ["zCameraOffset", uH.r.CameraOffsetZ]
      ],
      dQ = [
        ["useSunPosition", uH.r.UseSunPosition],
        ["dithering", uH.r.Dithering],
        ["infiniteDistance", uH.r.InfiniteDistance]
      ];

    function qQ(OO, DO, MO) {
      const TO = new rQ({
        writeCmd: OO,
        warn: DO,
        followPack: hQ(MO, DO)
      });
      return TO.start(), TO
    }

    function hQ(OO, DO) {
      return MO => {
        let TO = () => {};
        const SO = OO((OO => {
          TO(), TO = () => {}, null !== OO ? TO = OO.subscribe((OO => {
            MO(function(OO, DO, MO) {
              if ("object" !== typeof OO || null === OO) return null;
              const TO = OO.skyBoxes;
              if ("object" !== typeof TO || null === TO) return null;
              if ("player" === DO) return TO;
              return Object.fromEntries(Object.entries(TO).filter((OO => {
                let [DO, TO] = OO;
                return !! function(OO) {
                  if ("object" !== typeof OO || null === OO) return !1;
                  return "earth" === OO.type || Object.entries(OO).every((OO => {
                    let [DO, MO] = OO;
                    return "type" === DO || ("" === (TO = MO) || null !== function(OO) {
                      var DO, MO, TO;
                      return "string" !== typeof OO ? null : null !== (DO = null === (MO = cQ.exec(OO)) || void 0 === MO || null === (TO = MO.groups) || void 0 === TO ? void 0 : TO.base64) && void 0 !== DO ? DO : null
                    }(TO));
                    var TO
                  }))
                }(TO) || (MO(`Ignoring texture pack skybox ${DO}, whose faces are not all data URLs`, null), !1)
              })))
            }(OO.pack, null === OO.gameSource ? "player" : "customGame", DO))
          })) : MO(null)
        }));
        return () => {
          SO(), TO()
        }
      }
    }
    class rQ {
      constructor(OO) {
        var DO, MO, TO;
        this.host = OO, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Vg = !1, this.wait = null !== (DO = OO.wait) && void 0 !== DO ? DO : (OO, DO) => {
          setTimeout(DO, OO)
        }, this.loader = new pQ({
          loadImage: null !== (MO = OO.loadImage) && void 0 !== MO ? MO : UQ,
          G9: null !== (TO = OO.G9) && void 0 !== TO ? TO : kQ.t,
          sendReady: OO => {
            this.queue.push({
              kind: uH.dc.SkyImagesReady,
              payload: OO
            })
          },
          onLoadFailed: (DO, MO, TO) => {
            OO.warn(`sky image set ${DO} (${MO}) didn't load: the last sky stays`, TO)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(aQ.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((OO => {
          this.write(null !== OO && void 0 !== OO ? OO : {})
        }))
      }
      onEvent(OO) {
        this.loader.onEvent(OO)
      }
      drain() {
        if (0 === this.queue.length) return;
        let OO = 0;
        for (; OO < this.queue.length && this.host.writeCmd(this.queue[OO].kind, 0, this.queue[OO].payload);) OO++;
        OO > 0 && this.queue.splice(0, OO)
      }
      dispose() {
        this.Vg = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(OO) {
        if (this.Vg) return;
        const DO = YQ(OO);
        if (!(this.written && (MO = this.written, TO = DO, MO.payload.length === TO.payload.length && MO.payload.every(((OO, DO) => OO === TO.payload[DO])) && MO.sets.length === TO.sets.length && MO.sets.every(((OO, DO) => {
            const MO = TO.sets[DO];
            return OO.orientation === MO.orientation && OO.urls.length === MO.urls.length && OO.urls.every(((OO, DO) => OO === MO.urls[DO]))
          }))))) {
          var MO, TO;
          for (const OO of DO.leftOut) this.host.warn(OO, null);
          this.written = DO, this.loader.reset(DO.sets), this.queue = this.queue.filter((OO => OO.kind !== uH.dc.SkyImagesReady)), this.queue.push({
            kind: uH.dc.SkyTable,
            payload: DO.payload
          })
        }
      }
    }
    const cQ = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var JQ = MO(3889),
      BQ = MO(3881),
      mQ = MO(754),
      FQ = MO(850),
      tQ = MO(5724),
      oQ = MO(5741),
      vQ = MO(897),
      VQ = MO(901),
      bQ = MO(5780),
      GQ = MO(5805),
      nQ = MO(5827),
      OL = MO(5974),
      DL = MO(718),
      ML = MO(5649),
      TL = MO(5966),
      SL = MO(964),
      HL = MO(5637),
      IL = MO(5818),
      uL = MO(41627),
      kL = MO(41574),
      aL = MO(1785);
    class QL {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Qu.n)(WH.G, (OO => {
          this.onReply((0, au.d)(WH.G, OO), performance.now())
        }))
      }
      onFrame(OO, DO) {
        null === this.id ? this.id = OO : OO !== this.id && (this.id = OO, this.sentMs = document.hidden ? null : DO)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(OO, DO) {
        OO === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(DO - this.sentMs), (0, aL.k)(this.roundTripMs, DO), this.sentMs = null)
      }
      take() {
        const OO = this.roundTripMs;
        return this.roundTripMs = null, OO
      }
      stop() {
        this.stopReplies()
      }
    }
    class LL {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(OO, DO, MO, TO) {
        const SO = OO - this.sampled >>> 0,
          HO = DO - this.timed >>> 0,
          IO = MO - this.frameUs >>> 0,
          uO = this.primed;
        return this.sampled = OO, this.timed = DO, this.frameUs = MO, this.primed = !0, !(!uO || SO > 64 || HO > 64) && (TO && IO <= 1e6 * HO && (this.windowTimed += HO, this.windowUs += IO), TO && SO > 0)
      }
      reset() {}
      snapshotAndReset() {
        const OO = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: OO,
          submitToDoneMs: null
        }
      }
    }
    const gL = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class zL {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(OO, DO) {
        const MO = Math.min(4096, this.count + DO);
        this.samples.fill(OO, this.count, MO), this.count = MO
      }
      clear() {
        this.count = 0
      }
      take() {
        const OO = this.count;
        if (this.count = 0, OO < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const DO = this.samples.subarray(0, OO).sort(),
          MO = MO => DO[Math.min(OO - 1, Math.floor(MO * OO))];
        return {
          lagP50Ms: MO(.5),
          lagP90Ms: MO(.9)
        }
      }
    }
    class EL {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(OO) {
        "held" === OO ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const OO = this.held + this.drawn,
          DO = OO >= 60 ? this.held / OO : null;
        return this.clear(), DO
      }
    }
    class PL {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new zL, this.frames = new EL
      }
      onFrame(OO, DO, MO) {
        const TO = OO.headerWord(uH.K.Pacing),
          SO = OO.headerWord(uH.K.PacingLagUs),
          HO = (TO >>> uH._.LagsShift) - (this.word >>> uH._.LagsShift) & uH._.CountMask,
          IO = HO > 0 ? (SO - this.lagUs >>> 0) / HO / 1e3 : 0,
          uO = this.primed && HO <= 64 && IO <= 6e4;
        this.word = TO, this.lagUs = SO, this.primed = !0, DO && this.atDefault() && (uO && HO > 0 && this.lags.add(IO, HO), "paced" === MO ? this.frames.add("held") : "drawn" === MO && this.frames.add("drawn"))
      }
      onPeekHeld(OO) {
        OO && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & uH._.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(OO) {
        return OO ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), gL)
      }
    }
    var xL = MO(5767),
      XL = MO(5719),
      pL = MO(1627),
      wL = MO(2146),
      CL = MO(7729),
      ZL = MO(44160);
    const KL = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class UL {
      constructor(OO) {
        this.deps = OO, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = OO.startedHiddenAtMs, this.hiddenFromStart = OO.startedHiddenAtMs >= 0
      }
      visibilityChanged(OO, DO) {
        if (OO) return this.end(DO, !0), this.hiddenAtMs = DO, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const MO = DO - this.hiddenAtMs,
          TO = this.hiddenFromStart,
          SO = TO ? ZL.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(DO);
        const HO = this.deps.menuOpen(),
          IO = HO && !this.menuSeen;
        this.menuSeen ||= HO, !this.deps.sampled || MO < 1e3 || this.sent >= 5 || (this.show = {
          showMs: DO,
          hiddenMs: MO,
          showIndex: this.shows,
          hideCause: SO,
          startedHidden: TO,
          menuOpen: HO,
          firstMenuShow: IO,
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
      animationFrame(OO) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const DO = this.show;
        if (null !== DO) {
          if (DO.firstRafMs < 0) DO.firstRafMs = OO;
          else {
            const MO = OO - DO.lastRafMs;
            DO.firstGapMs < 0 && (DO.firstGapMs = MO), DO.longestGapMs = Math.max(DO.longestGapMs, MO)
          }
          DO.lastRafMs = OO, OO - DO.showMs >= 2e3 && this.end(OO, !1)
        }
      }
      frameRan(OO, DO) {
        const MO = this.show;
        null !== MO && ("skipped" === DO ? MO.frameSkipped = !0 : (0, CL.d)(DO) && MO.coreRenderUs < 0 && (MO.coreRenderUs = OO.headerWord(uH.K.RenderUs)))
      }
      stop() {
        var OO, DO;
        null === (OO = this.show) || void 0 === OO || null === (DO = OO.longFrames) || void 0 === DO || DO.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(OO, DO) {
        const MO = this.show;
        if (null === MO) return;
        this.show = null, this.sent++;
        const TO = {
          hidden_ms: Math.round(MO.hiddenMs),
          window_ms: Math.round(OO - MO.showMs),
          show_index: MO.showIndex
        };
        Number.isNaN(MO.hideCause.blurToHideMs) || (TO.blur_to_hide_ms = Math.round(MO.hideCause.blurToHideMs)), Number.isNaN(MO.hideCause.lockLossToHideMs) || (TO.lock_loss_to_hide_ms = Math.round(MO.hideCause.lockLossToHideMs)), MO.firstRafMs >= 0 && (TO.show_to_first_raf_ms = Math.round(Math.max(0, MO.firstRafMs - MO.showMs))), MO.firstGapMs >= 0 && (TO.first_gap_ms = Math.round(MO.firstGapMs), TO.longest_gap_2s_ms = Math.round(MO.longestGapMs)), null !== MO.longFrames && (TO.loaf_blocking_2s_ms = Math.round(MO.longFrames.blockingBetween(MO.showMs, Math.min(OO, MO.showMs + 2e3))), MO.longFrames.stop()), MO.coreRenderUs >= 0 && (TO.core_render_us = MO.coreRenderUs), this.deps.send({
          values: TO,
          context: {
            client: "wasm",
            renderer: KL[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== MO.lossesAtShow),
            frame_skipped: String(MO.frameSkipped),
            menu_open_at_show: String(MO.menuOpen),
            first_menu_show_this_page: String(MO.firstMenuShow),
            in_game: String(MO.inGame),
            rehid: String(DO),
            started_hidden: String(MO.startedHidden),
            hide_reason: MO.hideCause.reason
          }
        })
      }
    }

    function sL() {
      var OO, DO;
      if ("undefined" === typeof PerformanceObserver || null === (OO = null === (DO = PerformanceObserver.supportedEntryTypes) || void 0 === DO ? void 0 : DO.includes("long-animation-frame")) || void 0 === OO || !OO) return null;
      const MO = [],
        TO = OO => {
          MO.push(...OO)
        },
        SO = new PerformanceObserver((OO => {
          TO(OO.getEntries())
        }));
      return SO.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(OO, DO) {
          TO(SO.takeRecords());
          let HO = 0;
          for (const TO of MO) TO.startTime + TO.duration > OO && TO.startTime < DO && (HO += TO.blockingDuration);
          return HO
        },
        stop() {
          SO.disconnect()
        }
      }
    }
    var AL = MO(38872),
      RL = MO(43970),
      jL = MO(38863),
      eL = MO(5749),
      yL = MO(5788);
    const iL = {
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

    function YL(OO) {
      return new WL(OO)
    }
    class WL {
      constructor(OO) {
        this.shell = OO, this.tracker = new oQ.b, this.gpu = new LL, this.pacing = new PL, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new QL, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new xL.c(this.tracker, ((OO, DO, MO, TO) => {
          this.shell.mainStalled(OO, DO, MO, TO)
        }), (OO => this.shell.Py(OO))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = OO => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, OO.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(OO) {
          const DO = pL.thisPageLoadSampled;
          let MO = 0;
          DO && "webgpu" !== OO.backend && OO.canvas.addEventListener("webglcontextlost", (() => {
            MO++
          }));
          const TO = new ZL.e,
            SO = new UL({
              sampled: DO,
              backend: OO.backend,
              menuOpen: wL.v,
              inGame: () => OO.inGame(),
              renderLosses: () => MO + SL.J.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: sL,
              hideCauses: TO,
              send: OO => {
                let {
                  values: DO,
                  context: MO
                } = OO;
                (0, pL.logClientMeasurement)("tab_show_frames", DO, MO)
              }
            });
          return DO && TO.listen(), SO
        }(OO), (0, AL.b)(OO.backend, OO.canvas, OO.adapterVendor), this.tracker.start((() => !OO.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, eL.e)("wasm", (() => {
          const {
            n: DO,
            sampleCount: MO
          } = (0, RL.e)();
          return `${OO.backend}, quality steps aim at up to ${yL.c.target.maxFps} fps, pixel n ${DO}, msaa ${MO}`
        }), (DO => {
          DO.setLoadCounts(OO.readLoadCounts), this.frameDebug = DO
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(OO) {
        var DO;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(OO), this.tracker.onAnimationFrame(OO), null === (DO = this.frameDebug) || void 0 === DO || DO.animationFrame()
      }
      sendsWent(OO, DO, MO) {
        this.ping.onFrame(OO.headerWord(uH.K.PingSent), DO), this.sendsStartMs = DO, this.sendsEndMs = MO
      }
      frameRan(OO, DO, MO, TO) {
        var SO;
        this.ping.onFrame(OO.headerWord(uH.K.PingSent), MO);
        const HO = this.tracker;
        this.pacing.onFrame(OO, HO.isSampling(), TO);
        const IO = OO.headerWord(uH.K.TickUs) / 1e3 + (0, XH.J)();
        var uO;
        (HO.Gw(IO), this.showFrames.frameRan(OO, TO), null === (SO = this.frameDebug) || void 0 === SO || SO.wasmFrame(OO, DO, MO, TO, HO.isSampling(), IO), null !== this.game) && (null === (uO = this.frameDebug) || void 0 === uO || uO.inGame());
        const kO = this.sendsStartMs >= DO ? this.sendsEndMs - this.sendsStartMs : 0,
          aO = Math.max(0, MO - DO - IO - kO);
        if ("drawn" !== TO) return void("paced" === TO ? (this.pacedCpuMs += aO, this.mainStall.paced()) : "skipped" === TO && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(DO), HO.onFrameStart(DO);
        this.gpu.onFrame(OO.headerWord(uH.K.GpuSampled), OO.headerWord(uH.K.GpuTimed), OO.headerWord(uH.K.GpuFrameUs), HO.isSampling()) && HO.onGpuSampleStarted(), HO.onFrameCpu(aO + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(DO)
      }
      framePaced() {
        var OO;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (OO = this.frameDebug) || void 0 === OO || OO.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const OO = this.shell.joinedGame();
        if (OO !== this.game) {
          const MO = null === this.game;
          var DO;
          if (this.game = OO, null !== OO) null === (DO = this.frameDebug) || void 0 === DO || DO.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, MO ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== OO
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(OO) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = OO
        }
        this.fpsFrames++;
        const DO = OO - this.fpsSpanStartMs;
        if (!(DO < nQ.e)) {
          if (!document.hidden) {
            const MO = 1e3 * this.fpsFrames / DO;
            this.firstSpanFps ??= MO, this.initialFps = this.firstSpanFps, this.fpsOverTime = MO, (0, aL.j)(MO, OO)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = OO
        }
      }
      flush() {
        const OO = this.followGame(),
          {
            cpuFrameMs: DO,
            refreshHz: MO,
            cpuBottleneck: TO,
            frameIntervalCv: SO,
            ...HO
          } = this.tracker.snapshotAndReset(),
          IO = this.shell.inGame(),
          uO = IO && this.inGameAtLastFlush,
          kO = uO ? HO : (0, tQ.e)(HO),
          aO = this.pacing.snapshotAndReset(uO),
          QO = (0, XL.m)();
        this.inGameAtLastFlush = IO, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const LO = this.shell.shaderPackSpotFrames(),
          gO = this.spotFramesAtLastFlush,
          EO = null !== LO && null !== gO && LO !== gO && LO > 0;
        if (this.spotFramesAtLastFlush = LO, !OO || !this.shell.canSend()) return;
        const xO = performance.now(),
          XO = (0, GQ.v)((0, GQ.t)(xO), this.unsentPage),
          pO = function(OO, DO, MO, TO, SO, HO, IO, uO) {
            var kO, aO, QO, LO, gO;
            let zO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              EO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : XL.h;
            const PO = {},
              {
                canvas: xO
              } = OO,
              XO = (0, bQ.f)({
                refreshHz: DO.refreshHz,
                msaa: OO.msaa(),
                autoMsaaOff: (0, jL.c)()
              });
            for (const pO of (0, BQ.g)()) {
              const wO = pO.name;
              let CO;
              if ((0, mQ.Eb)(wO)) CO = (0, GQ.d)(wO);
              else if ((0, GQ.j)(wO)) CO = uO[wO];
              else if ((0, bQ.h)(wO)) CO = XO[wO];
              else switch (wO) {
                case "fps":
                  CO = TO;
                  break;
                case "su":
                  CO = SO;
                  break;
                case "yu":
                  CO = (0, RQ.B)((0, RL.e)().n);
                  break;
                case "iu":
                  CO = Math.max(xO.width, xO.height);
                  break;
                case "Yu":
                  CO = Math.min(xO.width, xO.height);
                  break;
                case "Wu":
                  CO = navigator.hardwareConcurrency || null;
                  break;
                case "fu":
                  CO = (0, xu.getWebGpuSupported)();
                  break;
                case "lu":
                  CO = null === OO.fallbackReason ? null : iL[OO.fallbackReason];
                  break;
                case "du":
                  CO = DO.cpuFrameMs;
                  break;
                case "qu":
                  CO = DO.refreshHz;
                  break;
                case "hu":
                  CO = DO.cpuBottleneck;
                  break;
                case "ru":
                  CO = DO.frameIntervalCv;
                  break;
                case "cu":
                  CO = DO.frameMs;
                  break;
                case "Ju":
                  CO = DO.tickMs;
                  break;
                case "vu":
                  CO = DO.mainBusyShare;
                  break;
                case "Vu":
                  CO = DO.mainProbeDelayMs;
                  break;
                case "Bu":
                  CO = DO.longAnimationFramesPerMin;
                  break;
                case "mu":
                  CO = DO.longAnimationFrameTimeShare;
                  break;
                case "Fu":
                  CO = DO.longAnimationFrameScriptShare;
                  break;
                case "tu":
                  CO = DO.framesOver50msPerMin;
                  break;
                case "ou":
                  CO = DO.framesOver100msPerMin;
                  break;
                case "bu":
                  CO = DO.gpuPassMs;
                  break;
                case "Gu":
                  CO = DO.gpuSubmitToDoneMs;
                  break;
                case "nu":
                  CO = MO.lagP50Ms;
                  break;
                case "Ok":
                  CO = MO.lagP90Ms;
                  break;
                case "Dk":
                  CO = MO.heldShare;
                  break;
                case "zk":
                  CO = (0, JQ.k)(HO);
                  break;
                case "eu":
                  CO = IO;
                  break;
                case "Mk":
                case "Tk":
                case "Sk":
                case "Hk":
                case "Ik":
                case "uk":
                case "kk":
                case "ak":
                case "Qk":
                case "Lk":
                case "gk":
                case "Ek":
                case "Pk":
                case "xk":
                case "Xk":
                  CO = null;
                  break;
                case "pk":
                  CO = EO.wearers;
                  break;
                case "dk":
                  CO = (0, xu.getPlatformType)();
                  break;
                case "qk":
                  CO = (0, xu.getGpuVendor)();
                  break;
                case "hk":
                  CO = uL.d[OO.backend];
                  break;
                case "rk":
                  CO = (0, DL.c)();
                  break;
                case "ck":
                  CO = (0, xu.getOperatingSystem)();
                  break;
                case "Jk":
                  CO = (0, xu.getTrafficSource)();
                  break;
                case "Bk":
                  CO = null !== (kO = VM.e.get("gameEntrySource")) && void 0 !== kO ? kO : FQ.e;
                  break;
                case "mk":
                  CO = null !== (aO = DO.frameLimiter) && void 0 !== aO ? aO : FQ.e;
                  break;
                case "Fk":
                  CO = (0, vQ.g)();
                  break;
                case "tk":
                  CO = null !== (QO = (0, VQ.d)()) && void 0 !== QO ? QO : FQ.e;
                  break;
                case "vk":
                  CO = (0, vQ.c)(xO.width, xO.height);
                  break;
                case "Vk":
                  CO = (0, BQ.k)(-(new Date).getTimezoneOffset());
                  break;
                case "Sa":
                  CO = null !== (LO = OO.fallbackReason) && void 0 !== LO ? LO : FQ.e;
                  break;
                case "ua":
                  CO = "ready";
                  break;
                case "ka":
                  CO = (0, xu.getSoftwareRenderer)();
                  break;
                case "Gk":
                  CO = (0, ML.e)();
                  break;
                case "nk":
                  CO = (0, TL.g)().replayState;
                  break;
                case "Oa":
                  CO = (0, TL.g)().replaySelection;
                  break;
                case "Da":
                  CO = null !== OO.shaderPackReach() ? "true" : "false";
                  break;
                case "Ma":
                  CO = HL.shaderPackPage.presetLabel(null !== OO.shaderPackReach());
                  break;
                case "Ta": {
                  const DO = OO.shaderPackImpl();
                  CO = null === DO ? "none" : (0, kL.i)(DO, zO);
                  break
                }
                case "aa":
                  CO = null !== (gO = OO.shaderPackReach()) && void 0 !== gO && gO.sceneDepth ? "true" : "false";
                  break;
                case "Qa": {
                  const DO = OO.shaderPackReach();
                  CO = null !== DO && void 0 !== DO && DO.sunShadow ? "all" : null !== DO && void 0 !== DO && DO.airShadow ? "air" : "none";
                  break
                }
                case "La":
                  CO = (0, IL.d)();
                  break;
                case "ga":
                  CO = SL.I;
                  break;
                case "wa":
                  CO = (0, GQ.m)();
                  break;
                case "Ca":
                  CO = OL.b;
                  break;
                case "Ka":
                  CO = EO.shownBand;
                  break;
                case "Ua":
                  CO = EO.nearBand;
                  break;
                case "bk": {
                  const DO = OO.jR();
                  CO = null === DO ? FQ.e : String(DO);
                  break
                }
                case "Ha":
                case "Ia":
                  CO = FQ.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${wO}`)
              }
              if (void 0 === CO) throw new Error(`Metric ${wO} has no value`);
              PO[wO] = CO
            }
            return PO
          }(this.shell, {
            cpuFrameMs: DO,
            refreshHz: MO,
            cpuBottleneck: TO,
            frameIntervalCv: SO,
            ...kO
          }, aO, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), XO, EO, QO);
        if (wO = this.shell.writeCmd, CO = zO.qd, ZO = function(OO) {
            const DO = (0, CM.h)((0, uS.g)(OO)),
              MO = new Uint8Array(PO._d.BYTES + DO.length);
            return new DataView(MO.buffer).setUint16(0, uS.d.AnalyticsUpdate, !0), MO.set(DO, PO._d.BYTES), MO
          }(pO), (0, HS.c)(), !wO(PO.l.Send, CO, ZO)) return this.unsentPage = XO, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var wO, CO, ZO;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, JQ.h), (0, GQ.s)(pO, "wasm", xO)
      }
    }
    var fL = MO(50),
      NL = MO(1856),
      lL = MO(1885),
      dL = MO(1186),
      qL = MO(761),
      hL = MO(42042),
      rL = MO(7615);
    const cL = new Set(["forward", "backward", "left", "right"].flatMap((OO => fL.j[OO]))),
      JL = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class BL {
      constructor(OO) {
        this.deps = OO, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(OO, DO, MO) {
        const TO = mL(OO, DO);
        !this.reported && null !== TO && this.deps.inTouchLayout() && (this.held.add(TO), this.keys.add(`${OO||"none"}/${DO}`), this.since ??= MO)
      }
      keyUp(OO, DO) {
        const MO = mL(OO, DO);
        null !== MO && this.held.delete(MO), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(OO) {
        if (this.reported || null === this.since) return;
        const DO = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === DO) return void this.releaseAll();
        if (OO - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, DO)), this.padInHold ||= this.deps.padActive(), OO - this.since < 1500) return;
        const MO = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, MO || this.stillHolds++, (MO || this.stillHolds >= 3) && (this.reported = !0, this.deps.xL({
          moved: MO,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (MO ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function mL(OO, DO) {
      if ("" !== OO) return cL.has(OO) ? OO : null;
      const MO = DO.toLowerCase();
      return JL.has(MO) ? MO : null
    }

    function FL() {
      const OO = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((OO => OO ? [OO.id.slice(0, 60)] : []));
      return OO.length > 0 ? OO.join(" | ") : "none"
    }

    function tL(OO) {
      const DO = OO.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, pL.logClientLineFromEveryPage)(DO, {
        ...(0, dL.b)(),
        client: "wasm",
        keys: OO.keys.slice(0, 120),
        holds: String(OO.holds),
        max_speed: OO.maxSpeed.toFixed(2),
        active_device: VM.e.get("activeInputDevice"),
        pads: FL().slice(0, 160),
        pad_holds: String(OO.padHolds),
        focused: String(document.hasFocus()),
        site: qL.siteUsed,
        mobile: String((0, xu.isMobile)()),
        rk: (0, DL.c)(),
        android: String((0, lL.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, lL.i)(navigator.userAgent))
      })
    }

    function oL(OO) {
      const DO = new BL({
        speed: () => function(OO) {
          if (null === OO || void 0 === OO || !OO.isCoreRunning || !OO.localPlayerAlive()) return null;
          const DO = OO.api.apiView;
          return Math.hypot(PO.q.localVel(DO, 0, 0), PO.q.localVel(DO, 0, 2))
        }(OO()),
        inTouchLayout: () => VM.e.get("isTouchScreen") && "inGame" === VM.e.get("gameState") && !(0, wL.v)(),
        joystickPushed: hL.g,
        padActive: NL.m,
        xL: tL
      });
      let MO = 0;
      const TO = () => {
          window.clearInterval(MO), MO = 0
        },
        SO = OO => {
          OO.repeat || (0, rL.h)(OO.target) || (DO.keyDown(OO.code, OO.key, performance.now()), DO.timing && 0 === MO && (MO = window.setInterval((() => {
            DO.sample(performance.now()), DO.done ? uO() : DO.timing || TO()
          }), 100)))
        },
        HO = OO => {
          DO.keyUp(OO.code, OO.key)
        },
        IO = () => {
          DO.releaseAll()
        };
      window.addEventListener("keydown", SO, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", HO, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", IO);
      const uO = () => {
        TO(), window.removeEventListener("keydown", SO, {
          capture: !0
        }), window.removeEventListener("keyup", HO, {
          capture: !0
        }), window.removeEventListener("blur", IO)
      };
      return uO
    }
    var vL = MO(45428);

    function VL(OO, DO, MO) {
      const TO = new Map;
      return function(OO, DO, MO) {
        var TO, SO, HO, IO, uO, kO, aO;
        const QO = (0, vL.d)(OO, DO, MO[0], MO[1], MO[2]),
          LO = QO ? null !== (TO = QO.textCell) && void 0 !== TO ? TO : QO.rect.anchor : MO,
          gO = DO(LO[0], LO[1], LO[2]);
        return {
          pos: [MO[0], MO[1], MO[2]],
          noticeboardSpan: QO && {
            width: QO.rect.width,
            height: QO.rect.height
          },
          text: null !== (SO = null === gO || void 0 === gO || null === (HO = gO.persisted) || void 0 === HO || null === (IO = HO.shared) || void 0 === IO ? void 0 : IO.text) && void 0 !== SO ? SO : "",
          textSize: null !== (uO = null === gO || void 0 === gO || null === (kO = gO.persisted) || void 0 === kO || null === (aO = kO.shared) || void 0 === aO ? void 0 : aO.textSize) && void 0 !== uO ? uO : null
        }
      }(((OO, MO, TO) => DO.dQ(OO, MO, TO)), ((DO, MO, SO) => {
        const HO = `${DO},${MO},${SO}`;
        return TO.has(HO) || TO.set(HO, (0, vT.d)(OO, DO, MO, SO)), TO.get(HO)
      }), MO)
    }

    function bL(OO) {
      if (OO === AI.d) return 0;
      const DO = (0, yI.e)(OO);
      if (void 0 !== DO && DO <= xH.MAX_BLOCK_ID) return DO;
      const MO = (0, yI.e)(OO.split("|")[0]);
      if (void 0 !== MO && MO <= xH.MAX_BLOCK_ID && (0, xH.rootMetaDescOf)(MO) === OO) return MO;
      throw new Error(`Invalid block name. You sent ${OO}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var GL = MO(43962);

    function nL(OO) {
      const DO = null !== OO && 0 !== (PO.q.playerFlags(OO.api.apiView, 0) & PO.Fd.CursorAim);
      DO !== (0, GL.t)() && (0, GL.U)(DO, null !== OO)
    }

    function Og(OO) {
      return (0, YH.e)(WH.z, OO)
    }
    var Dg = MO(44181);
    const Mg = new class {
      constructor(OO) {
        this.importGame = OO, this.loads = new Map, this.loaded = new Map
      }
      load(OO) {
        const DO = (0, HO.Xb)(OO);
        if (!IO.has(DO)) return Promise.resolve(void 0);
        let MO = this.loads.get(DO);
        return MO || (MO = this.importGame(DO).then((OO => {
          const MO = OO.default;
          if ("function" !== typeof MO) throw new Error(`${DO}'s client code has no default-exported factory`);
          return this.loaded.set(DO, MO), MO
        })).catch((OO => {
          throw this.loads.delete(DO), OO
        })), this.loads.set(DO, MO)), MO
      }
      loadedFactory(OO) {
        const DO = (0, HO.Xb)(OO);
        if (!IO.has(DO)) return;
        const MO = this.loaded.get(DO);
        if (!MO) throw new Error(`${DO}'s client code started before it loaded`);
        return MO
      }
    }((OO => MO(55417)(`./${OO}/${OO}Client`)));
    let Tg = null,
      Sg = null;
    async function Hg(OO) {
      Tg ??= Promise.all([MO.e(363), MO.e(133), MO.e(37)]).then((() => MO(66425))).then((OO => {
        Sg = OO.createDefaultClientPlugins
      }), (OO => {
        throw Tg = null, OO
      })), await Promise.all([Mg.load(OO), Tg])
    }

    function Ig(OO) {
      OO.load(new FT(zI, new xI))
    }
    let ug = !1;
    const kg = new WeakMap;

    function ag(OO) {
      try {
        OO()
      } catch (DO) {
        console.error("[bloxd-wasm-client] a session-end step failed", DO)
      }
    }

    function Qg(OO, DO) {
      ! function() {
        var OO, DO;
        QI.Howler.volume();
        const MO = QI.Howler;
        null === (OO = MO._autoResume) || void 0 === OO || OO.call(MO), null === (DO = MO._autoSuspend) || void 0 === DO || DO.call(MO)
      }();
      const MO = new ZO(DO.core, DO.memory, DO.audio);
      let HO;
      try {
        HO = new qI(MO, DO.options)
      } catch (gO) {
        return OO.crash(rI.t, gO), null
      }(0, aO.f)(hI(MO, HO));
      const IO = new HQ({
        running: OO,
        api: MO,
        core: DO.core,
        memory: DO.memory,
        staleOr: DO.staleOr,
        reportFault: DO.reportReplayFault,
        options: DO.options,
        sessionInfo: DO.sessionInfo,
        replayShaderPack: DO.replayShaderPack
      });
      (0, XH.z)();
      const LO = new nH({
        api: MO,
        tables: HO,
        sessionInfo: DO.sessionInfo,
        gameFactory: OO => Mg.loadedFactory(OO),
        defaultPlugins: (OO, DO, MO, TO) => {
          if (null === Sg) throw new Error("The default plugins started before they loaded");
          return Sg(OO, DO, MO, TO)
        },
        serverOptions: DO.options,
        onNetEvent: OO => {
          IO.netEvent(OO), DO.onNetEvent(OO)
        },
        playSound: (OO, MO, TO, SO, HO, IO, uO) => DO.audio.playGame(OO, MO, TO, SO, HO, IO, uO),
        preloadSounds: OO => {
          DO.audio.preload(dT(OO))
        },
        onSessionEnd: () => {
          ag(SO.l), ag(UI), ag((() => {
            TO.i.closeDialog()
          })), ag((() => {
            DO.audio.endSession()
          }))
        },
        beforeWrite: DO.beforeWrite,
        beforeOp: DO.beforeOp,
        cameraScreen: KI,
        showCameraFacing: sI,
        reportCameraFault: DO.reportCameraFault,
        onEventOverflow: DO.onEventOverflow,
        screenBandY: kO.m,
        replayEntities: IO.entityHooks,
        hasPackModel: DO.hasPackModel,
        connectionSuspended: DO.connectionSuspended
      });
      return LO.attach(OO), kg.set(LO, IO), TI(LO.items, DO.audio), DO.audio.preload(dT(kI)),
        function(OO) {
          OO.setClientFreeCameraGrant("isDev", !1);
          const DO = DO => {
            OO.setClientFreeCameraGrant("hasDeveloperRank", DO.playerHasRank("developer"))
          };
          gg.set(OO, (0, uO.o)("userContextUpdated", DO))
        }(LO), ug || (ug = !0, (0, uO.o)("appManagerUpdated|menuStack", (OO => {
          0 === OO.length && (0, QO.o)().includes(QO.f) && (0, QO.p)(QO.f)
        }))), LO
    }

    function Lg(OO) {
      try {
        OO.closeGame()
      } finally {
        var DO, MO;
        null === (DO = kg.get(OO)) || void 0 === DO || DO.stop(), kg.delete(OO), null === (MO = gg.get(OO)) || void 0 === MO || MO(), gg.delete(OO)
      }
    }
    const gg = new WeakMap
  },
  43970: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO,
      e: () => gO,
      f: () => wO,
      h: () => ZO,
      k: () => CO,
      m: () => UO
    });
    var TO = MO(838),
      SO = MO(13),
      HO = MO(18),
      IO = MO(5782),
      uO = MO(1624),
      kO = MO(38863),
      aO = MO(919),
      QO = MO(96),
      LO = MO(829);

    function gO() {
      var OO;
      const DO = (0, IO.J)(),
        MO = function(OO, DO) {
          return {
            sampleCount: OO.antiAliasing ? 4 : 1,
            n: (0, IO.A)(OO.pixelScale, DO),
            pixelated: (0, IO.z)(OO.pixelSmoothing)
          }
        }(SO.e.get("clientEscMenuOptions"), DO);
      return MO.sampleCount > 1 && (0, kO.c)() && (MO.sampleCount = 1), MO.n = null !== (OO = (0, kO.q)()) && void 0 !== OO ? OO : MO.n, TO.l.includes((0, QO.getSoftwareRenderer)()) && (MO.sampleCount = 1, MO.n = Math.max(MO.n, (0, IO.A)(LO.t.pixelScale, DO))), MO
    }
    let zO = null,
      EO = null;
    const PO = new Set;
    let xO = null;

    function XO() {
      for (const OO of PO) OO()
    }

    function pO() {
      if (null === zO) {
        const OO = document.createElement("div");
        OO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", OO.setAttribute("aria-hidden", "true"), document.body.append(OO), EO = OO, zO = new IO.e(OO, XO)
      }
      return zO
    }

    function wO(OO) {
      const DO = (0, IO.q)(),
        [MO, TO] = pO().size(DO);
      return (0, IO.m)(MO, TO, DO, OO.n)
    }

    function CO(OO) {
      var DO, MO, TO, SO;
      const HO = (0, IO.q)(),
        [kO, aO] = pO().size(HO);
      if (kO <= 0 || aO <= 0) return null;
      const QO = (0, IO.m)(kO, aO, HO, gO().n);
      return (0, IO.i)(OO, QO), OO.style.left = `${null!==(DO=null===(MO=xO)||void 0===MO?void 0:MO.rect.left)&&void 0!==DO?DO:0}px`, OO.style.top = `${null!==(TO=null===(SO=xO)||void 0===SO?void 0:SO.rect.top)&&void 0!==TO?TO:0}px`, (0, uO.tb)(OO.style, xO), QO
    }

    function ZO(OO) {
      xO = OO, pO(), (0, uO.jb)(EO.style, OO, ""), XO()
    }

    function KO(OO, DO) {
      OO.style.imageRendering = (0, IO.K)(DO.pixelated)
    }

    function UO(OO, DO) {
      const MO = (0, HO.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          KO(OO, gO()), DO()
        })),
        TO = (0, kO.F)(DO),
        SO = (0, aO.r)(DO);
      return pO(), PO.add(DO), () => {
        MO(), TO(), SO(), PO.delete(DO)
      }
    }
  },
  44046: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      d: () => KO,
      e: () => QO,
      g: () => yO,
      j: () => zO,
      k: () => eO,
      m: () => jO,
      p: () => YO,
      t: () => WO,
      u: () => RO
    });
    var TO = MO(3338),
      SO = MO(5733);
    const HO = 8388608,
      IO = 65536;
    const uO = 1e3,
      kO = 3e4;
    class aO extends Error {
      constructor(OO, DO, MO) {
        super(`${"fetch"===OO?"fetching":"decoding"} ${DO} failed`, MO), this.stage = OO, this.source = DO, this.name = "ShellImageError"
      }
    }
    async function QO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.F,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return EO(await LO(OO, DO), "string" === typeof OO ? OO : null, MO)
    }
    async function LO(OO, DO) {
      if ("string" !== typeof OO) return OO;
      try {
        return await DO(OO)
      } catch (MO) {
        throw new aO("fetch", OO, {
          cause: MO
        })
      }
    }
    let gO = null;

    function zO(OO) {
      gO = OO
    }
    async function EO(OO, DO, MO) {
      const TO = gO,
        SO = null === TO ? 0 : performance.now();
      let HO, IO = 0;
      try {
        const DO = new Blob([OO.slice()], {
            type: "image/png"
          }),
          SO = createImageBitmap(DO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: MO
          });
        IO = null === TO ? 0 : performance.now(), HO = await SO
      } catch (uO) {
        throw new aO("decode", null !== DO && void 0 !== DO ? DO : `${OO.byteLength} bytes`, {
          cause: uO
        })
      }
      if (null !== TO) try {
        TO({
          url: DO,
          bytes: OO.byteLength,
          width: HO.width,
          height: HO.height,
          startMs: SO,
          returnedMs: IO,
          resolvedMs: performance.now()
        })
      } catch (kO) {
        console.warn("an image decode listener threw", kO)
      }
      return HO
    }
    let PO = null;
    const xO = new Map;
    let XO = 1;
    const pO = new Map,
      wO = new Map,
      CO = new Map;
    let ZO = null;

    function KO(OO) {
      var DO;
      if (PO = OO, null !== OO) {
        null === (DO = OO.K3) || void 0 === DO || DO.call(OO, AO);
        for (const [DO, MO] of xO) UO(OO, DO, MO);
        xO.clear()
      }
    }

    function UO(OO, DO, MO) {
      pO.has(DO) && void 0 !== OO.i9 ? OO.i9(DO, MO) : OO.J3(DO, MO)
    }

    function sO(OO, DO) {
      PO ? UO(PO, OO, DO) : xO.set(OO, DO)
    }

    function AO(OO) {
      const DO = pO.get(OO);
      void 0 === DO || DO.decoding || (DO.decoding = !0, EO(DO.bytes, DO.url, DO.orientation).then((MO => {
        DO.decoding = !1, pO.get(OO) === DO ? (DO.failures = 0, sO(OO, MO)) : MO.close()
      }), (MO => {
        DO.decoding = !1, DO.failures++, 1 === DO.failures && console.warn(`shellImages: decoding image ${OO} again failed; trying again until it decodes`, MO), setTimeout((() => {
          AO(OO)
        }), Math.min(uO * 2 ** (DO.failures - 1), kO))
      })))
    }

    function RO() {
      var OO;
      return "function" === typeof(null === (OO = PO) || void 0 === OO ? void 0 : OO.pDO)
    }

    function jO(OO, DO, MO) {
      const TO = PO;
      if (void 0 === (null === TO || void 0 === TO ? void 0 : TO.pDO)) return null;
      const SO = XO++;
      return TO.pDO(SO, DO, MO, OO), SO
    }

    function eO(OO) {
      const DO = XO++;
      return sO(DO, OO), DO
    }
    async function yO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.F,
        SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (HO && "string" === typeof DO && function() {
          if (null === ZO) {
            if ("undefined" === typeof window) return !1;
            let OO = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === OO) try {
              OO = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ZO = "off" !== OO
          }
          return ZO
        }()) {
        const TO = function(OO, DO, MO, TO) {
          const SO = `${MO} ${OO}`,
            HO = wO.get(SO);
          if (void 0 === HO) {
            const HO = {
              key: SO,
              holders: new Set([TO]),
              loaded: iO(OO, DO, MO, !0)
            };
            return wO.set(SO, HO), HO.loaded.then((OO => {
              CO.set(OO.id, HO)
            }), (() => {
              wO.get(SO) === HO && wO.delete(SO)
            })), HO.loaded
          }
          if (HO.holders.has(TO)) return null;
          return HO.holders.add(TO), HO.loaded.catch((() => iO(OO, DO, MO, !0)))
        }(DO, MO, SO, OO);
        if (null !== TO) return TO
      }
      return iO(DO, MO, SO, HO)
    }
    async function iO(OO, DO, MO, TO) {
      const uO = "string" === typeof OO ? OO : null,
        kO = await LO(OO, DO),
        aO = await EO(kO, uO, MO),
        {
          width: QO,
          height: gO
        } = aO,
        zO = XO++;
      return TO && QO * gO * 4 >= ((0, SO.k)() ? IO : HO) && pO.set(zO, {
        bytes: kO.slice(),
        url: uO,
        orientation: MO,
        decoding: !1,
        failures: 0
      }), sO(zO, aO), {
        id: zO,
        width: QO,
        height: gO
      }
    }

    function YO(OO, DO) {
      const MO = CO.get(DO);
      void 0 !== MO && (!MO.holders.delete(OO) || MO.holders.size > 0) || fO(DO)
    }

    function WO(OO) {
      const DO = CO.get(OO);
      void 0 !== DO && DO.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${OO} is shared: releaseHeldImage releases it once its last holder does`) : fO(OO)
    }

    function fO(OO) {
      var DO;
      const MO = CO.get(OO);
      void 0 !== MO && (CO.delete(OO), wO.get(MO.key) === MO && wO.delete(MO.key)), pO.delete(OO);
      const TO = xO.get(OO);
      if (TO) return TO.close(), void xO.delete(OO);
      null === (DO = PO) || void 0 === DO || DO.G9(OO)
    }
  },
  38386: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => uO,
      j: () => IO,
      l: () => SO,
      n: () => TO
    });
    const TO = {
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
      SO = "/textures/dayNight/sun.png",
      HO = "/textures/dayNight/moon.png",
      IO = "/textures/dayNight/stars",
      uO = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38950: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => IO,
      k: () => aO,
      l: () => kO
    });
    var TO = MO(390);
    const SO = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      HO = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function IO(OO) {
      var DO;
      return null !== (DO = HO[OO]) && void 0 !== DO ? DO : {
        translationKey: ""
      }
    }
    const uO = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function kO(OO) {
      return SO.includes(OO)
    }

    function aO(OO) {
      var DO;
      return !0 === (null === OO || void 0 === OO || null === (DO = OO.customAttributes) || void 0 === DO ? void 0 : DO.cannotEnchant)
    }

    function QO(OO) {
      const DO = Math.sin(OO / 80),
        MO = OO => {
          if (OO <= 0) return 0;
          if (OO > 1) return 1;
          let DO = 0;
          const MO = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let TO = 0; TO < MO.length; TO++) {
            DO += (TO % 2 === 0 ? 1 : -1) * MO[TO] * Math.pow(OO, 2 + TO) / (2 + TO)
          }
          return 72 * DO
        },
        TO = .3 - .78 * DO,
        SO = .5 - .78 * DO,
        HO = .6 - .7 * DO,
        IO = .8 - .6 * DO;
      let uO = MO(TO),
        kO = MO(SO) - uO,
        aO = MO(HO) - kO - uO,
        QO = MO(IO) - aO - kO - uO;
      TO < .041 && (kO /= 1 - uO, aO /= 1 - uO, QO /= 1 - uO, uO = 0), SO < .041 && (uO /= 1 - kO, aO /= 1 - kO, QO /= 1 - kO, kO = 0), HO < .041 && (uO /= 1 - aO, kO /= 1 - aO, QO /= 1 - aO, aO = 0), IO < .041 && (uO /= 1 - QO, kO /= 1 - QO, aO /= 1 - QO, QO = 0);
      return {
        commonProb: uO,
        uncommonProb: kO,
        rareProb: aO,
        epicProb: QO,
        legendaryProb: 1 - (QO + aO + kO + uO)
      }
    }

    function LO(OO, DO) {
      const {
        min: MO,
        max: SO
      } = uO[OO][DO], HO = TO.e.sampleUniformIntDistribution(MO, SO, "includeMax");
      return {
        ...QO(HO),
        level: HO
      }
    }
  },
  46444: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => HO,
      j: () => uO,
      m: () => IO,
      p: () => aO
    });
    const TO = 64,
      SO = 8e3,
      HO = 20,
      IO = 10,
      uO = 5e3,
      kO = uO + 3e3;

    function aO(OO, DO) {
      const MO = JSON.stringify(DO);
      return 0 === OO.length || OO.length > TO || MO.length > SO ? (console.error(`Not sending game message ${JSON.stringify(OO.slice(0,TO))}: its type must be 1-${TO} characters and its data's JSON at most ${SO} (${MO.length})`), null) : {
        gQ: OO,
        zQ: MO
      }
    }
  },
  43848: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => uO
    });
    var TO = MO(390),
      SO = MO(9668);
    const HO = new Set(SO.k),
      IO = new Map;

    function uO(OO, DO) {
      let MO = IO.get(DO);
      void 0 === MO && (MO = new Map, IO.set(DO, MO));
      let SO = MO.get(OO);
      return void 0 === SO && (SO = `${OO}${(0,TO.C)(DO)}`, MO.set(OO, SO)), SO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);