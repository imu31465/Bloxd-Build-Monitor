export const id = 79;
export const ids = [79];
export const modules = {
  54010: (OO, yO, EO) => {
    var kO = {
      "./bedwars/bedwarsClient": [65178, 138, 139, 207, 11],
      "./bridgeBattle/bridgeBattleClient": [65288, 12],
      "./buildAFactory2/buildAFactory2Client": [65297, 98, 101, 100, 102, 99, 203, 13],
      "./carDash/carDashClient": [65334, 102, 14],
      "./classic/classicClient": [65343, 15],
      "./classic/smp2/smp2Client": [65348, 16],
      "./clutch/clutchClient": [65366, 17],
      "./containmentBreach/containmentBreachClient": [65373, 18],
      "./cooking/cookingClient": [65519, 19],
      "./defusal/defusalClient": [65522, 20],
      "./frontline/frontlineClient": [65529, 98, 101, 100, 102, 99, 272, 21],
      "./goalRush/goalRushClient": [65559, 22],
      "./greenville/greenvilleClient": [65565, 202, 250, 23],
      "./hideseek/hideseekClient": [65657, 24],
      "./luckyBedwars/luckyBedwarsClient": [65665, 138, 139, 207, 25],
      "./murderMystery/murderMysteryClient": [65673, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [65681, 27],
      "./oneBlock/oneBlockClient": [65683, 28],
      "./plots/plotsClient": [65701, 343, 203, 29],
      "./pvpCiv/pvpCivClient": [65782, 30],
      "./secretSanta/secretSantaClient": [65787, 202, 31],
      "./shooting/shootingClient": [65800, 139, 272, 32],
      "./skyIslands/skyIslandsClient": [65809, 33],
      "./skyblock/skyblockClient": [65811, 101, 308, 126, 250, 34],
      "./snowballForts/snowballFortsClient": [65885, 202, 35],
      "./tsunami/tsunamiClient": [65890, 36]
    };

    function LO(OO) {
      if (!EO.o(kO, OO)) return Promise.resolve().then((() => {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }));
      var yO = kO[OO],
        LO = yO[0];
      return Promise.all(yO.slice(1).map(EO.e)).then((() => EO(LO)))
    }
    LO.keys = () => Object.keys(kO), LO.id = 54010, OO.exports = LO
  },
  41413: (OO, yO, EO) => {
    function kO(OO, yO, EO, kO) {
      return !(EO && !OO.aimable) && (!yO || OO.gun && "head" !== kO)
    }

    function LO(OO) {
      return Math.max(.1 * OO, 1)
    }

    function zO(OO, yO) {
      return !OO && yO
    }
    EO.d(yO, {
      d: () => zO,
      h: () => LO,
      l: () => kO
    })
  },
  41421: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => nO
    });
    let kO = null;
    const LO = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      zO = {
        crosshairAccuracy: OO => {
          const yO = LO.crosshairAccuracy.at(-1);
          yO ? yO.hook(OO) : kO = OO
        },
        turnDamageIndicators: OO => {
          var yO;
          null === (yO = LO.turnDamageIndicators.at(-1)) || void 0 === yO || yO.hook(OO)
        },
        turnSoundCues: OO => {
          var yO;
          null === (yO = LO.turnSoundCues.at(-1)) || void 0 === yO || yO.hook(OO)
        }
      };

    function nO(OO, yO) {
      const EO = {
          hook: yO
        },
        nO = LO[OO];
      if (nO.push(EO), "crosshairAccuracy" === OO && null !== kO) {
        const OO = kO;
        kO = null, zO.crosshairAccuracy(OO)
      }
      return () => {
        const OO = nO.indexOf(EO); - 1 !== OO && nO.splice(OO, 1)
      }
    }

    function dO() {
      return zO
    }
  },
  38027: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => nO,
      j: () => BO,
      k: () => HO,
      l: () => dO
    });
    var kO = EO(92),
      LO = EO(2175);
    const zO = ".bloxdreplay",
      nO = "application/octet-stream";

    function dO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zO}`
    }

    function BO() {
      return !(0, kO.isMobileApp)()
    }

    function HO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO();
      return (0, LO.e)(new Blob([OO], {
        type: nO
      }), yO), yO
    }
  },
  38398: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    var kO = EO(11939);
    let LO = {
      open: async () => {
        throw new Error(kO.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function zO(OO) {
      LO = OO
    }

    function nO() {
      return LO
    }
  },
  54005: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => LO
    });
    const kO = new Map;

    function LO(OO, yO) {
      kO.set(OO, yO)
    }

    function zO(OO) {
      return OO ? kO.get(OO) : void 0
    }
  },
  11939: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => HO,
      i: () => QO,
      k: () => BO
    });
    var kO = EO(24);
    const LO = 1500,
      zO = 1e3,
      nO = {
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
      dO = new Set(Object.values(nO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function BO(OO) {
      return OO instanceof Error && dO.has(OO.message) ? OO.message : void 0
    }

    function HO(OO) {
      kO.l.Bh("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.timeoutMs) && void 0 !== yO ? yO : "Error" === OO.type ? LO : zO;
      kO.l.Bh("showBottomMessage", {
        message: OO.text,
        timeoutLength: EO,
        type: OO.type
      })
    }
  },
  41004: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => dO,
      j: () => HO,
      m: () => BO,
      q: () => RO
    });
    var kO = EO(696),
      LO = EO(2175),
      zO = EO(7271);
    class nO {
      constructor(OO, yO) {
        this.width = OO, this.capacity = yO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * yO)
      }
      push(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = this.data,
          kO = this.next * this.width;
        for (let LO = 0; LO < this.width; LO++) EO[kO + LO] = OO[yO + LO];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const EO = [],
          kO = (this.next - this.size + this.capacity) % this.capacity;
        for (let LO = 0; LO < this.size; LO++) {
          const zO = (kO + LO) % this.capacity * this.width;
          this.data[zO + OO] >= yO && EO.push(Array.from(this.data.subarray(zO, zO + this.width)))
        }
        return EO
      }
      lines() {
        return this.rows().map((OO => OO.join(",")))
      }
    }
    const dO = 16,
      BO = {
        idle: 0,
        hh: 1,
        AyO: 2,
        eyO: 3,
        AV: 4
      },
      HO = {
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
      hO = 12e3,
      VO = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      tO = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      gO = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      wO = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      bO = ["nowMs", "change", "count"];

    function DO(OO) {
      return "js" === OO ? QO.jsClient : QO.wasmClient
    }
    class UO {
      constructor() {
        this.steps = new nO(dO, hO), this.events = new nO(tO.length, hO), this.frames = new nO(gO.length, hO), this.cameraSets = new nO(zO.e, 256), this.changes = new nO(bO.length, 256)
      }
    }
    const RO = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(tO.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(OO, yO) {
        this.startedClient = OO, this.startedAtMs = performance.now(), null !== this.rings ? this.change(DO(OO)) : yO && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(QO.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new UO, null !== this.startedClient && this.changeAt(this.startedAtMs, DO(this.startedClient), 1))
      }
      step(OO, yO) {
        var EO;
        OO[yO + 6] !== BO.AV && (null === (EO = this.rings) || void 0 === EO || EO.steps.push(OO, yO))
      }
      cameraSet(OO, yO) {
        var EO;
        null === (EO = this.rings) || void 0 === EO || EO.cameraSets.push(OO, yO)
      }
      mouseMove(OO, yO) {
        const EO = this.rings;
        if (null === EO) return;
        const kO = this.sample;
        kO[0] = OO.timeStamp, kO[1] = performance.now(), kO[2] = OO.movementX, kO[3] = OO.movementY, kO[4] = yO ? 1 : 0, EO.events.push(kO)
      }
      frame(OO, yO, EO, kO) {
        const LO = this.rings;
        if (null === LO || kO === HO.none) return;
        const zO = this.sample;
        zO[0] = performance.now(), zO[1] = OO, zO[2] = yO, zO[3] = EO, zO[4] = kO, LO.frames.push(zO)
      }
      change(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), OO, yO)
      }
      changeAt(OO, yO, EO) {
        const kO = this.rings;
        if (null === kO) return;
        const LO = this.sample;
        LO[0] = OO, LO[1] = yO, LO[2] = EO, kO.changes.push(LO)
      }
      dumpText() {
        var OO, yO;
        const EO = this.rings;
        return [`look records (${this.startedClient}): ${VO.join(",")}`, ...null !== (OO = null === EO || void 0 === EO ? void 0 : EO.steps.lines()) && void 0 !== OO ? OO : [], `mousemove events: ${tO.join(",")}`, ...null !== (yO = null === EO || void 0 === EO ? void 0 : EO.events.lines()) && void 0 !== yO ? yO : []].join("\n")
      }
      toJson(OO, yO) {
        var EO;
        const LO = OO - 6e4,
          zO = this.rings,
          nO = function(OO, yO) {
            var EO;
            let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.rows(kO, LO)) && void 0 !== EO ? EO : [];
            return {
              columns: yO,
              fromMs: 0 === zO.length ? null : zO[0][kO],
              rows: zO
            }
          };
        return {
          version: kO.b,
          client: null !== (EO = this.startedClient) && void 0 !== EO ? EO : "not started",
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
          aV: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...yO,
          outcomes: BO,
          frameKinds: HO,
          changes: QO,
          lookSteps: nO(null === zO || void 0 === zO ? void 0 : zO.steps, VO),
          mouseMoves: nO(null === zO || void 0 === zO ? void 0 : zO.events, tO, 1),
          frames: nO(null === zO || void 0 === zO ? void 0 : zO.frames, gO),
          cameraSets: nO(null === zO || void 0 === zO ? void 0 : zO.cameraSets, wO),
          pageChanges: nO(null === zO || void 0 === zO ? void 0 : zO.changes, bO)
        }
      }
      save(OO) {
        const yO = JSON.stringify(this.toJson(performance.now(), OO));
        (0, LO.e)(new Blob([yO], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45168: (OO, yO, EO) => {
    function kO(OO) {
      switch (OO.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    EO.d(yO, {
      b: () => LO,
      e: () => zO,
      h: () => kO
    });
    const LO = 4,
      zO = 3
  },
  11985: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(21),
      LO = EO(1069),
      zO = EO(92);

    function nO() {
      const OO = kO.e.get("clientEscMenuOptions");
      return kO.e.get("isTouchScreen") || (0, zO.isMobile)() ? (0, LO.n)(OO) : OO.mouseSensitivity
    }
  },
  45175: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      c: () => HO,
      g: () => QO
    });
    const kO = "waterEnter",
      LO = "waterDive",
      zO = "waterSwim",
      nO = "waterUnder",
      dO = "waterMove",
      BO = "waterBubble",
      HO = [nO, dO],
      QO = [kO, LO, zO, BO, ...HO];
    class hO {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(OO, yO, EO) {
        return OO ? (this.outSinceMs = -1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = EO), EO - this.inSinceMs >= 200 && (this.held = !0, !0))) : (this.inSinceMs = 1 / 0, !!this.held && (this.outSinceMs === -1 / 0 && (this.outSinceMs = EO), EO - this.outSinceMs >= (yO ? 1e3 : 150) && (this.held = !1, !0)))
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
    }
  },
  53999: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => LO
    });
    const kO = ["recording", "freecam", "keyframe"];

    function LO() {
      const OO = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(OO[1]) << 32n | BigInt(OO[0])
    }
  },
  37916: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => BO
    });
    var kO = EO(21);
    const LO = 24,
      zO = "farNametags",
      nO = 1e5;

    function dO() {
      var OO;
      return null === (OO = kO.e.get("showDistantNametags")) || void 0 === OO || OO
    }

    function BO() {
      var OO;
      return null !== (OO = function() {
        const OO = new URLSearchParams(window.location.search).get(zO),
          yO = null === OO || "" === OO ? NaN : Number(OO);
        return Number.isFinite(yO) && yO >= 0 ? Math.min(yO, nO) : null
      }()) && void 0 !== OO ? OO : dO() ? 0 : LO
    }
  },
  45165: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      blockIdOf: () => Th,
      clearWasmCameraScreen: () => wn,
      creativeItemIds: () => Hz.creativeItemIds,
      decodeMapSettings: () => xh,
      drainTextRerasters: () => AH.c,
      enchantmentPerksOf: () => Hz.enchantmentPerksOf,
      endGameHost: () => eh,
      followCursorAim: () => qh,
      followMenuPrefs: () => Ud,
      loadAudio: () => Ch,
      loadClientGame: () => ah,
      loadTextIcons: () => AH.f,
      rasterText: () => WH.e,
      readBoardToEdit: () => lh,
      readDrawCensus: () => Nh.g,
      setTextHost: () => AH.m,
      setTextLocalPlayer: () => AH.q,
      showInCreativeInvenOf: () => Hz.showInCreativeInvenOf,
      startGameHost: () => Ah,
      startShellAnalytics: () => Dh,
      startSkyFeed: () => vQ,
      textChanged: () => AH.x,
      warmText: () => WH.k,
      wasmCameraScreen: () => gn,
      watchTouchWalkKeys: () => oh
    });
    EO(41158);
    var kO = EO(1235),
      LO = EO(41487),
      zO = EO(404);
    const nO = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var dO = EO(24),
      BO = EO(5908),
      HO = EO(41483),
      QO = EO(1468),
      hO = EO(687),
      VO = EO(44180),
      tO = EO(7266),
      gO = EO(40767),
      wO = EO(42791);
    const bO = wO.Eb / 4,
      DO = wO.n.PlaySound,
      UO = wO.n.SoundReset,
      RO = tO.V.ReplayFailed,
      KO = tO.V.RecorderEvent;
    class cO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = OO, this.memory = yO, this.audio = EO, this.serverIds = new Int32Array(256).fill(wO.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(wO.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new wO.R(OO, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.SOO(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(OO, yO) {
        const EO = this.eventView();
        return new Uint8Array(EO.buffer, EO.byteOffset + OO, yO)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return wO.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return wO.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const OO = this.apiView,
          yO = wO.r.entRenderPtr(OO, 0),
          EO = wO.r.entVisPtr(OO, 0),
          kO = wO.r.entCapacity(OO, 0);
        if (yO !== this.renderPtr || EO !== this.visPtr || kO !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = yO, this.visPtr = EO, this.capacity = kO, this.renderBuffer = this.buffer;
          const OO = this.memoryView(Float32Array, yO, kO * bO, "the render array"),
            LO = this.memoryView(Uint8Array, EO, kO, "the visibility array");
          this.renderCapacity = OO && LO ? kO : 0, this.render = OO && LO ? OO : new Float32Array(0), this.vis = OO && LO ? LO : new Uint8Array(0)
        }
      }
      memoryView(OO, yO, EO, kO) {
        try {
          return (0, gO.n)(OO, this.memory().buffer, yO, EO, kO)
        } catch (LO) {
          return this.keepCorruption(LO), null
        }
      }
      memoryData(OO, yO, EO, kO) {
        try {
          return (0, gO.e)(this.memory().buffer, OO, yO, EO, kO)
        } catch (LO) {
          return this.keepCorruption(LO), null
        }
      }
      scratchData(OO, yO) {
        const EO = this.scratch(),
          kO = this.scratchView;
        return (null === kO || void 0 === kO ? void 0 : kO.buffer) === this.memory().buffer && kO.byteOffset === EO && kO.byteLength >= OO ? kO : (this.scratchView = this.memoryData(EO, OO, 8, yO), this.scratchView)
      }
      reportCorruption(OO) {
        this.keepCorruption(new gO.b(OO))
      }
      keepCorruption(OO) {
        if (!(OO instanceof gO.b)) throw OO;
        this.corruption ??= OO
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(OO, yO, EO) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: kO,
          len: LO
        } = OO;
        this.eventsPtr = kO, this.eventsLen = LO, this.eventsBuffer = null;
        const zO = this.eventView();
        for (let HO = 0; HO < LO;) {
          const OO = zO.getUint32(HO, !0),
            EO = 65535 & OO,
            kO = OO >>> 16,
            LO = HO + tO.T;
          if (EO === wO.n.EntitySpawned) {
            var nO;
            if (kO !== wO.Jb.BYTES) throw vO(EO, HO, kO);
            const OO = wO.Jb.serverId(zO, LO);
            this.spawned(OO, wO.Jb.index(zO, LO), wO.Jb.kind(zO, LO)), null === (nO = yO.entityAdded) || void 0 === nO || nO.call(yO, OO)
          } else if ((EO === wO.n.ChunkSlot || EO === wO.n.EntityInfoChanged) && !(0, wO.ee)(EO, zO, LO, kO, yO)) throw vO(EO, HO, kO);
          HO = LO + (0, tO.Ge)(kO)
        }
        try {
          var dO;
          null === (dO = yO.afterPrescan) || void 0 === dO || dO.call(yO), this.throwCorruption(), !EO() && this.dispatch(OO, yO, EO) && (this.throwCorruption(), this.applyListener(), yO.afterWalk(OO.kind)), this.throwCorruption()
        } catch (BO) {
          throw BO instanceof gO.b && (this.corruption ??= BO), BO
        } finally {
          EO() || null !== this.corruption || this.applyDespawns(LO, yO)
        }
      }
      applyDespawns(OO, yO) {
        const EO = this.eventView();
        for (let LO = 0; LO < OO;) {
          const OO = EO.getUint32(LO, !0),
            zO = LO + tO.T;
          if ((65535 & OO) === wO.n.EntityDespawned && OO >>> 16 === wO.Jb.BYTES) {
            const OO = wO.Jb.serverId(EO, zO);
            var kO;
            if (this.despawned(OO, wO.Jb.index(EO, zO))) null === (kO = yO.entityRemoved) || void 0 === kO || kO.call(yO, OO)
          }
          LO = zO + (0, tO.Ge)(OO >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(OO, yO, EO) {
        const {
          len: kO,
          net: LO,
          netOffsets: zO
        } = OO;
        let nO = this.eventView(),
          dO = 0;
        for (let fO = 0; fO < kO;) {
          const OO = nO.getUint32(fO, !0),
            kO = 65535 & OO,
            GO = OO >>> 16,
            JO = fO + tO.T;
          let pO = !1;
          if (dO < LO.length && zO[dO] === fO) yO.netEvent(LO[dO]), dO++, pO = !0;
          else if (kO === tO.V.LocalPlayerBound) {
            var BO;
            if (GO !== tO.Jb) throw vO(kO, fO, GO);
            null === (BO = yO.localPlayerBound) || void 0 === BO || BO.call(yO, nO.getInt32(JO, !0)), pO = !0
          } else if (kO === tO.V.LocalHurt) {
            var HO;
            if (GO !== tO.Hb) throw vO(kO, fO, GO);
            null === (HO = yO.localHurt) || void 0 === HO || HO.call(yO, nO.getInt32(JO, !0), nO.getFloat32(JO + 4, !0), nO.getUint32(JO + 8, !0)), pO = !0
          } else if (kO === tO.V.AttackHit) {
            var QO;
            if (GO !== tO.c) throw vO(kO, fO, GO);
            const OO = nO.getFloat32(JO, !0),
              EO = nO.getFloat32(JO + 4, !0),
              LO = nO.getFloat32(JO + 8, !0),
              zO = nO.getUint32(JO + 12, !0);
            null === (QO = yO.attackHit) || void 0 === QO || QO.call(yO, OO, EO, LO, 0 !== (zO & tO.l.Crit), 0 !== (zO & tO.l.HitSelf))
          } else if (kO === tO.V.PhysicsType) {
            var hO;
            if (GO !== tO.pc) throw vO(kO, fO, GO);
            null === (hO = yO.physicsType) || void 0 === hO || hO.call(yO, nO.getUint32(JO, !0), nO.getInt32(JO + 4, !0)), pO = !0
          } else if (kO === tO.V.VehicleEffect) {
            var VO;
            const OO = ZO(nO, JO, GO);
            if (null === OO) throw vO(kO, fO, GO);
            null === (VO = yO.vehicleEffect) || void 0 === VO || VO.call(yO, OO.op, OO.name, OO.icon, OO.level, OO.durationMs), pO = !0
          } else if (kO === tO.V.ZoomChanged) {
            var gO;
            if (GO !== tO.ne) throw vO(kO, fO, GO);
            null === (gO = yO.zoomChanged) || void 0 === gO || gO.call(yO, nO.getFloat32(JO, !0), nO.getUint8(JO + 4)), pO = !0
          } else if (kO === tO.V.ZoomDisabled) {
            var bO;
            if (0 !== GO) throw vO(kO, fO, GO);
            null === (bO = yO.zoomDisabled) || void 0 === bO || bO.call(yO), pO = !0
          } else if (kO === tO.V.BhopDisabled) {
            var cO;
            if (0 !== GO) throw vO(kO, fO, GO);
            null === (cO = yO.bhopDisabled) || void 0 === cO || cO.call(yO), pO = !0
          } else if (kO === tO.V.GameCamera) {
            var FO;
            null === (FO = yO.gameCamera) || void 0 === FO || FO.call(yO, new Uint8Array(nO.buffer, nO.byteOffset + JO, GO).slice()), pO = !0
          } else if (kO === wO.n.ChunkSlot || kO === wO.n.EntityInfoChanged);
          else if (kO >= DO && kO <= UO) {
            if (this.audio && !this.audio.onAudioEvent(kO, nO, JO, GO)) throw vO(kO, fO, GO)
          } else if (kO >= RO && kO <= KO) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(kO, nO, JO, GO)) throw vO(kO, fO, GO);
              pO = !0
            }
          } else if (kO >= wO.hd && kO <= wO.id && kO !== tO.V.EnvLighting) {
            if (!(0, wO.ee)(kO, nO, JO, GO, yO)) throw vO(kO, fO, GO);
            pO = !0
          }
          if (pO) {
            if (EO()) return !1;
            nO = this.eventView()
          }
          fO = JO + (0, tO.Ge)(GO)
        }
        return !EO()
      }
      applyListener() {
        var OO;
        if (!this.audio) return;
        const yO = wO.r.audioViewPtr(this.apiView, 0),
          EO = this.memory().buffer;
        let kO = this.audioView;
        (null === (OO = kO) || void 0 === OO ? void 0 : OO.buffer) === EO && kO.byteOffset === yO || (kO = (0, gO.e)(EO, yO, wO.s.BYTES, 8, "the audio view"), this.audioView = kO), kO && this.audio.applyListener(kO)
      }
      indexOf(OO) {
        return this.indexById.get("number" === typeof OO ? OO : +OO)
      }
      isLocal(OO) {
        return OO !== wO.Qc && OO === wO.r.localId(this.apiView, 0)
      }
      oR(OO) {
        const yO = [0, 0, 0];
        return this.readPosition("number" === typeof OO ? OO : +OO, yO) ? yO : null
      }
      readPosition(OO, yO) {
        const EO = this.apiView;
        if (void 0 !== this.indexById.get(OO) && this.isLocal(OO)) {
          for (let OO = 0; OO < 3; OO++) yO[OO] = wO.r.localPos(EO, 0, OO);
          return !0
        }
        return this.readDrawnPosition(OO, yO)
      }
      readDrawnPosition(OO, yO) {
        const EO = this.apiView,
          kO = this.indexById.get(OO);
        if (void 0 === kO || kO >= this.renderCapacity) return yO[0] = yO[1] = yO[2] = NaN, !1;
        const LO = kO * bO;
        for (let zO = 0; zO < 3; zO++) yO[zO] = this.render[LO + zO] + wO.r.origin(EO, 0, zO);
        return !0
      }
      checkValid(OO) {
        return void 0 !== this.indexOf(OO)
      }
      isAlive(OO) {
        const yO = this.indexOf(OO);
        if (void 0 === yO) return null;
        if (this.ensureViews(), yO >= this.renderCapacity) return null;
        const EO = this.vis[yO];
        return 0 === EO ? null : 0 !== (EO & wO.ae.Alive)
      }
      getEntityType(OO) {
        const yO = this.indexOf(OO);
        return void 0 === yO ? this.isLocal("number" === typeof OO ? OO : +OO) ? "Player" : null : fO(this.kinds[yO])
      }
      spawned(OO, yO, EO) {
        if (yO >= 1048576) throw new gO.b(`entity ${OO} spawned at index ${yO}`);
        this.ensureIndex(yO), this.serverIds[yO] === OO && null !== this.idStr[yO] || (this.idStr[yO] = String(OO)), this.serverIds[yO] = OO, this.kinds[yO] = EO, this.indexById.set(OO, yO)
      }
      despawned(OO, yO) {
        let EO = !1;
        return this.indexById.get(OO) === yO && (this.indexById.delete(OO), EO = !0), yO < this.serverIds.length && this.serverIds[yO] === OO && (this.serverIds[yO] = wO.Qc, this.kinds[yO] = 0, this.idStr[yO] = null), EO
      }
      ensureIndex(OO) {
        const yO = this.serverIds.length;
        if (OO < yO) return;
        let EO = 2 * yO;
        for (; EO <= OO;) EO *= 2;
        const kO = new Int32Array(EO).fill(wO.Qc);
        kO.set(this.serverIds), this.serverIds = kO;
        const LO = new Uint16Array(EO);
        LO.set(this.kinds), this.kinds = LO;
        for (let zO = yO; zO < EO; zO++) this.idStr.push(null)
      }
      eventView() {
        const OO = this.memory().buffer;
        return OO !== this.eventsBuffer && (this.eventsBuffer = OO, this.events = new DataView(OO, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const OO = this.memory().buffer;
        this.buffer = OO, this.viewPtr < 0 && (this.viewPtr = this.core.Z2()), this.view = new DataView(OO, this.viewPtr, wO.r.BYTES), this.rereadDirectory()
      }
    }

    function FO(OO) {
      return OO >>> wO.b === wO.o.Item
    }

    function fO(OO) {
      var yO, EO;
      const kO = OO & wO.d;
      switch (OO >>> wO.b) {
        case wO.o.Lifeform:
          return null !== (yO = hO.j[kO]) && void 0 !== yO ? yO : null;
        case wO.o.Throwable:
          return null !== (EO = VO.i[kO]) && void 0 !== EO ? EO : null;
        case wO.o.Mesh:
          return "Mesh";
        case wO.o.Audio:
          return "AudioEntity";
        case wO.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const GO = new TextDecoder;

    function ZO(OO, yO, EO) {
      if (EO < tO.Qd.HEAD_BYTES) return null;
      const kO = OO.getUint32(yO, !0),
        LO = OO.getUint32(yO + 20, !0),
        zO = OO.getUint32(yO + 24, !0),
        nO = tO.Qd.HEAD_BYTES + (0, tO.Ge)(LO);
      if (kO !== tO.Qd.UPDATE && kO !== tO.Qd.REMOVE || LO > EO || nO + zO > EO) return null;
      const dO = (EO, kO) => GO.decode(new Uint8Array(OO.buffer, OO.byteOffset + yO + EO, kO)),
        BO = OO.getFloat64(yO + 12, !0);
      return {
        op: kO,
        level: OO.getFloat64(yO + 4, !0),
        durationMs: Number.isNaN(BO) ? null : BO,
        name: dO(tO.Qd.HEAD_BYTES, LO),
        icon: dO(nO, zO)
      }
    }

    function vO(OO, yO, EO) {
      return new gO.b(`event ${OO} at ${yO} of ${EO} bytes`)
    }
    var JO = EO(8955),
      pO = EO(393);
    var mO = EO(41522),
      jO = EO(2454),
      sO = EO(11602),
      oO = EO(43176),
      iO = EO(2382),
      lO = EO(41423);
    const TO = ["linear", "easeIn", "easeOut", "easeInOut"],
      uO = ["feet", "eye"],
      qO = ["movement", "camera", "cursor"],
      xO = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function NO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (OO === yO || Number.isNaN(OO) && Number.isNaN(yO)) return !0;
      if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
      const kO = OO,
        LO = yO;
      for (const zO of new Set([...Object.keys(kO), ...Object.keys(LO)]))
        if (!EO.includes(zO) && !NO(kO[zO], LO[zO])) return !1;
      return !0
    }
    const IO = 1e4,
      YO = 10,
      XO = 120,
      aO = 128,
      CO = 5e3,
      PO = 1e4,
      rO = 5e3,
      WO = 200,
      AO = 333,
      eO = 180,
      SO = 64,
      MO = 6e5,
      Oy = 64,
      yy = 128,
      Ey = 360,
      ky = 90,
      Ly = 1e6,
      zy = 1e-6,
      ny = -1,
      dy = 2,
      By = "#000000";
    var Hy = EO(41662);

    function Qy(OO, yO, EO, kO) {
      if (!(kO > 0)) return yO;
      const LO = yO > OO ? Math.min(yO, OO + EO / kO) : Math.max(yO, OO - EO / kO);
      return Math.abs(yO - LO) < 1e-9 ? yO : LO
    }
    class hy {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.oq = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: By,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(OO) {
        !this.isGoingOut() && this.sinceTurnMs < AO ? this.waiting = {
          turn: "out",
          transition: OO
        } : (this.waiting = null, this.startOut(OO))
      }
      fadeIn(OO) {
        this.isGoingOut() ? this.sinceTurnMs < AO ? this.waiting = {
          turn: "in",
          minMs: OO
        } : (this.waiting = null, this.startIn(OO)) : this.waiting = null
      }
      advance(OO) {
        const yO = this.waiting;
        if (null === yO) return this.step(OO);
        const EO = AO - this.sinceTurnMs;
        if (EO > OO) return this.step(OO);
        const kO = this.step(EO);
        return this.waiting = null, "out" === yO.turn ? this.startOut(yO.transition) : this.startIn(yO.minMs), this.step(OO - EO) || kO
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(OO) {
        ("in" === this.phase || null === this.phase && this.clearMs < AO) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = OO.colour), this.outMs = OO.outMs, this.holdMs = OO.holdMs, this.inMs = OO.inMs
      }
      startIn(OO) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(OO, this.inMs)
      }
      step(OO) {
        const yO = this.screen;
        this.sinceTurnMs += OO, null === this.phase && (this.clearMs += OO);
        let EO = !1,
          kO = OO;
        if ("out" === this.phase) {
          const LO = (1 - yO.alpha) * this.outMs;
          if (yO.alpha = Qy(yO.alpha, 1, OO, this.outMs), yO.alpha < 1) return !1;
          this.phase = "hold", this.oq = 0, kO = Math.max(0, OO - LO), EO = !0
        }
        let LO = OO;
        if ("hold" === this.phase) {
          this.oq += kO;
          const OO = Math.min(this.oq - this.holdMs, this.sinceTurnMs - AO);
          if (OO < 0 || EO) return EO;
          this.phase = "in", this.sinceTurnMs = OO, LO = OO
        }
        return "in" === this.phase && (yO.alpha = Qy(yO.alpha, 0, LO, this.inMs), yO.alpha <= 0 && (this.phase = null, this.clearMs = 0)), EO
      }
    }
    const Vy = {
      eT: 0,
      wq: 0
    };

    function ty(OO, yO) {
      return yO[0] = OO[0], yO[1] = OO[1], yO[2] = OO[2], yO
    }

    function gy(OO, yO) {
      return ty(OO.position, yO.position), yO.heading = OO.heading, yO.pitch = OO.pitch, yO.fov = OO.fov, yO
    }

    function wy(OO, yO) {
      return Array.isArray(OO) && OO.length === yO && OO.every(Number.isFinite)
    }

    function by(OO) {
      return wy(OO.position, 3) && Number.isFinite(OO.heading) && Number.isFinite(OO.pitch) && Number.isFinite(OO.fov)
    }
    const Dy = TO,
      Uy = qO,
      Ry = uO;

    function Ky(OO, yO, EO, kO) {
      return Number.isFinite(OO) ? Math.min(EO, Math.max(yO, OO)) : kO
    }

    function cy(OO, yO, EO) {
      return void 0 !== OO && Number.isFinite(OO) ? Math.min(EO, Math.max(yO, OO)) : void 0
    }

    function Fy(OO) {
      const yO = Ly;
      return [Math.min(yO, Math.max(-yO, OO[0])), Math.min(yO, Math.max(-yO, OO[1])), Math.min(yO, Math.max(-yO, OO[2]))]
    }

    function fy(OO) {
      return "string" === typeof OO ? OO : wy(OO, 3) ? Fy(OO) : void 0
    }
    const Gy = new RegExp("^-[1-9][0-9]*$");

    function Zy(OO) {
      return "string" === typeof OO && Gy.test(OO)
    }

    function vy(OO) {
      const yO = [];
      if (!Array.isArray(OO)) return yO;
      for (const EO of OO.slice(0, Oy)) {
        const OO = fy(EO);
        void 0 === OO || "string" === typeof OO && !Zy(OO) || yO.push(OO)
      }
      return yO
    }

    function Jy(OO) {
      if (!wy(OO, 3)) return;
      const yO = Math.max(Math.abs(OO[0]), Math.abs(OO[1]), Math.abs(OO[2])),
        EO = Math.hypot(OO[0] / yO, OO[1] / yO, OO[2] / yO);
      return 0 === yO || yO * EO < zy ? void 0 : [OO[0] / yO / EO, OO[1] / yO / EO, OO[2] / yO / EO]
    }

    function py(OO) {
      if (void 0 !== OO) return "string" === typeof OO ? Dy.includes(OO) ? OO : void 0 : wy(OO, 4) ? [Ky(OO[0], 0, 1, 0), Ky(OO[1], ny, dy, 0), Ky(OO[2], 0, 1, 1), Ky(OO[3], ny, dy, 1)] : "linear"
    }

    function my(OO) {
      if (OO) return {
        maxYaw: Ky(OO.maxYaw, 0, eO, 0),
        maxPitch: Ky(OO.maxPitch, 0, eO, 0),
        returnMs: cy(OO.returnMs, 0, PO)
      }
    }
    const jy = new RegExp("^#[0-9a-fA-F]{6}$");

    function sy(OO) {
      var yO;
      if ("object" !== typeof OO || null === OO) return;
      const EO = rO,
        kO = WO;
      return {
        colour: "string" === typeof OO.colour && jy.test(OO.colour) ? OO.colour : By,
        outMs: Ky(OO.outMs, kO, EO, kO),
        holdMs: Ky(null !== (yO = OO.holdMs) && void 0 !== yO ? yO : 0, 0, EO, 0),
        inMs: Ky(OO.inMs, kO, EO, kO)
      }
    }

    function oy(OO) {
      return !0 === OO || void 0
    }

    function iy(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const yO = OO.lookAt;
      return Number.isFinite(OO.timeMs) && wy(OO.position, 3) && (void 0 === yO || "string" === typeof yO || wy(yO, 3))
    }

    function ly(OO) {
      return {
        ...OO,
        timeMs: Ky(OO.timeMs, 0, MO, 0),
        position: Fy(OO.position),
        lookAt: fy(OO.lookAt),
        lookDirection: Jy(OO.lookDirection),
        fov: cy(OO.fov, YO, XO),
        easing: py(OO.easing)
      }
    }

    function Ty(OO) {
      const yO = [];
      if (!Array.isArray(OO)) return yO;
      for (const EO of OO.slice(0, SO)) {
        if (!iy(EO)) continue;
        const OO = ly(EO);
        (0 === yO.length || OO.timeMs > yO[yO.length - 1].timeMs) && yO.push(OO)
      }
      return yO
    }
    var uy = EO(41670),
      qy = EO(41229);

    function xy(OO, yO) {
      for (let EO = 0; EO < yO.length; EO++) yO[EO] = OO[EO]
    }

    function Ny(OO, yO) {
      var EO;
      return null !== (EO = OO.fov) && void 0 !== EO ? EO : yO.getDefaultFov()
    }

    function Iy(OO, yO, EO, kO, LO) {
      const zO = 2 / kO,
        nO = Math.exp(-zO * LO);
      for (let dO = 0; dO < OO.length; dO++) {
        const kO = OO[dO] - EO[dO],
          BO = (yO[dO] + zO * kO) * LO;
        OO[dO] = EO[dO] + (kO + BO) * nO, yO[dO] = (yO[dO] - zO * BO) * nO
      }
    }
    class Yy {
      constructor(OO, yO, EO, kO) {
        var LO, zO, nO, dO, BO;
        this.settings = OO, this.Xh = yO, this.targets = EO, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Lb = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, lO.v)((0, iO.h)(null !== (LO = OO.viewHeading) && void 0 !== LO ? LO : 0)),
          pitch: (0, lO.k)((0, iO.h)(null !== (zO = OO.viewElevation) && void 0 !== zO ? zO : 45))
        }, this.closestDistance = null !== (nO = OO.closestDistance) && void 0 !== nO ? nO : Math.min(6, null !== (dO = OO.furthestDistance) && void 0 !== dO ? dO : 1 / 0), this.furthestDistance = null !== (BO = OO.furthestDistance) && void 0 !== BO ? BO : Math.max(64, this.closestDistance);
        const HO = (0, lO.j)(this.base.heading, this.base.pitch, this.forward),
          QO = kO.position,
          hO = this.closestDistance;
        this.goal = [QO[0] + HO[0] * hO, QO[1] + HO[1] * hO, QO[2] + HO[2] * hO, hO, this.base.heading, this.base.pitch]
      }
      update(OO, yO, EO) {
        var kO, LO;
        this.placeGoal(null !== (kO = this.settings.fov) && void 0 !== kO ? kO : this.Xh.getBaseFov()), this.goal[4] = (0, lO.D)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const zO = null !== (LO = this.settings.smoothMs) && void 0 !== LO ? LO : 400;
        !this.started || zO < 1 ? (xy(this.goal, this.smoothed), this.Lb.fill(0), this.started = !0) : Iy(this.smoothed, this.Lb, this.goal, zO, OO), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, lO.k)(this.smoothed[5]), yO.apply(this.angles, EO);
        const nO = (0, lO.j)(EO.heading, EO.pitch, this.forward);
        for (let dO = 0; dO < 3; dO++) EO.position[dO] = this.smoothed[dO] - nO[dO] * this.smoothed[3];
        EO.fov = Ny(this.settings, this.Xh)
      }
      continueFrom(OO) {
        OO instanceof Yy && (xy(OO.goal, this.goal), xy(OO.smoothed, this.smoothed), xy(OO.Lb, this.Lb), this.framedTargets = OO.framedTargets, this.started = OO.started)
      }
      reset() {
        this.Lb.fill(0), this.started = !1
      }
      placeGoal(OO) {
        var yO;
        let EO = 0;
        for (const HO of this.settings.targets) {
          const OO = this.targets.currentAimPoint(HO);
          OO && ty(OO, this.pointAt(EO++))
        }
        if (EO > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const OO = this.targets.aimPoint(this.Xh.localPlayerId);
          OO && ty(OO, this.pointAt(EO++))
        }
        const kO = this.goal;
        if (0 === EO) return void(kO[3] = this.withinDistances(kO[3]));
        for (let HO = 0; HO < 3; HO++) {
          let OO = 1 / 0,
            yO = -1 / 0;
          for (let kO = 0; kO < EO; kO++) OO = Math.min(OO, this.points[kO][HO]), yO = Math.max(yO, this.points[kO][HO]);
          kO[HO] = (OO + yO) / 2
        }
        let LO = 0;
        for (let HO = 0; HO < EO; HO++) {
          const OO = this.points[HO];
          LO = Math.max(LO, Math.hypot(OO[0] - kO[0], OO[1] - kO[1], OO[2] - kO[2]))
        }
        const zO = Math.tan((0, iO.h)(OO) / 2),
          nO = Math.atan(zO * (!0 === this.settings.letterbox ? qy.f : 1)),
          dO = Math.atan(zO * this.Xh.getAspectRatio()),
          BO = (LO + (null !== (yO = this.settings.padding) && void 0 !== yO ? yO : 2)) / Math.sin(Math.min(nO, dO));
        kO[3] = this.withinDistances(BO)
      }
      withinDistances(OO) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, OO))
      }
      pointAt(OO) {
        return OO === this.points.length && this.points.push([0, 0, 0]), this.points[OO]
      }
    }
    class Xy {
      constructor(OO) {
        this.limits = OO, this.yawOffset = 0, this.pitchOffset = 0, this.tt = 0, this.pointedAt = null
      }
      continueFrom(OO) {
        this.limits && (this.yawOffset = OO.yawOffset, this.pitchOffset = OO.pitchOffset, this.tt = OO.tt)
      }
      update(OO, yO) {
        const EO = this.limits;
        if (!EO) return;
        const kO = Number.isFinite(yO.eT) ? yO.eT : 0,
          LO = Number.isFinite(yO.wq) ? yO.wq : 0;
        if (yO.pointedAt) this.tt = 0, this.pointedAt = {
          heading: yO.pointedAt.heading,
          pitch: yO.pointedAt.pitch
        };
        else if (0 !== kO || 0 !== LO) this.tt = 0, this.yawOffset += kO, this.pitchOffset += LO;
        else {
          const yO = Math.max(0, this.tt + OO - 200) - Math.max(0, this.tt - 200);
          if (this.tt += OO, void 0 !== EO.returnMs && yO > 0) {
            const OO = EO.returnMs > 0 ? Math.exp(-3 * yO / EO.returnMs) : 0;
            this.yawOffset *= OO, this.pitchOffset *= OO
          }
        }
        this.clampOffsets(EO)
      }
      clampOffsets(OO) {
        if (OO.maxYaw >= 180) this.yawOffset = (0, lO.z)(0, this.yawOffset);
        else {
          const yO = (0, iO.h)(OO.maxYaw);
          this.yawOffset = Math.max(-yO, Math.min(yO, this.yawOffset))
        }
        const yO = (0, iO.h)(OO.maxPitch);
        this.pitchOffset = Math.max(-yO, Math.min(yO, this.pitchOffset))
      }
      apply(OO, yO) {
        this.pointedAt && this.limits && (this.yawOffset = (0, lO.z)(OO.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - OO.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const EO = (0, lO.k)(OO.pitch + this.pitchOffset);
        this.pitchOffset = EO - OO.pitch, yO.heading = (0, lO.v)(OO.heading + this.yawOffset), yO.pitch = EO
      }
      unapply(OO, yO) {
        yO.heading = (0, lO.v)(OO.heading - this.yawOffset), yO.pitch = (0, lO.k)(OO.pitch - this.pitchOffset)
      }
    }
    const ay = 1e-6;

    function Cy(OO) {
      return Math.sqrt(OO[0] * OO[0] + OO[1] * OO[1] + OO[2] * OO[2])
    }

    function Py(OO, yO, EO, kO, LO) {
      const zO = LO * LO,
        nO = zO * LO;
      return (2 * nO - 3 * zO + 1) * OO + (nO - 2 * zO + LO) * yO + (-2 * nO + 3 * zO) * EO + (nO - zO) * kO
    }

    function ry(OO, yO, EO, kO, LO) {
      const zO = LO * LO;
      return (6 * zO - 6 * LO) * OO + (3 * zO - 4 * LO + 1) * yO + (-6 * zO + 6 * LO) * EO + (3 * zO - 2 * LO) * kO
    }

    function Wy(OO, yO) {
      const EO = yO[0] - OO[0],
        kO = yO[1] - OO[1],
        LO = yO[2] - OO[2];
      return Math.sqrt(EO * EO + kO * kO + LO * LO)
    }

    function Ay(OO, yO, EO, kO, LO, zO) {
      for (let nO = 0; nO < 3; nO++) zO[nO] = LO ? OO[nO] * kO : EO[nO] - yO[nO];
      return LO && function(OO, yO) {
        const EO = Cy(OO);
        if (EO > yO) {
          const kO = yO / EO;
          OO[0] *= kO, OO[1] *= kO, OO[2] *= kO
        }
      }(zO, 3 * Wy(yO, EO)), zO
    }

    function ey(OO, yO, EO, kO) {
      for (let LO = 0; LO < 3; LO++) kO[LO] = 6 * (yO[LO] - OO[LO]) - 2 * EO[LO];
      if (Cy(kO) < ay)
        for (let LO = 0; LO < 3; LO++) kO[LO] = yO[LO] - OO[LO];
      return kO
    }

    function Sy(OO, yO) {
      return [2 * yO[0] - OO[0], 2 * yO[1] - OO[1], 2 * yO[2] - OO[2]]
    }

    function My(OO, yO, EO, kO, LO, zO, nO) {
      if (!zO && !nO) return 0;
      const dO = zO ? OO : 2 * yO - EO,
        BO = nO ? EO : 2 * yO - OO,
        HO = zO ? kO : LO,
        QO = nO ? LO : kO,
        hO = (yO - dO) / HO,
        VO = (BO - yO) / QO;
      if (hO * VO <= 0) return 0;
      const tO = (BO - dO) / (HO + QO),
        gO = 3 * Math.min(Math.abs(hO), Math.abs(VO));
      return Math.max(-gO, Math.min(gO, tO))
    }

    function OE(OO, yO, EO, kO, LO, zO, nO) {
      const {
        u: dO,
        segmentMs: BO
      } = OO;
      if (!OO.curved) return EO + (kO - EO) * dO;
      return Py(EO, My(yO, EO, kO, OO.beforeMs, BO, zO, !0) * BO, kO, My(EO, kO, LO, BO, OO.afterMs, !0, nO) * BO, dO)
    }

    function yE(OO) {
      return Math.abs(OO.pitch) >= lO.c
    }
    class EE {
      constructor(OO, yO, EO, kO, LO) {
        this.nodes = OO, this.prevNodes = EO, this.nextNodes = kO, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = OO.map(((OO, EO) => this.nodeTangent(yO, LO, EO)))
      }
      sample(OO, yO, EO) {
        const {
          index: kO,
          toIndex: LO,
          segmentMs: zO,
          curved: nO
        } = OO, dO = this.fromAngles, BO = this.toAngles, HO = this.nodeAngles(kO, EO.position, yO, dO), QO = this.nodeAngles(LO, EO.position, yO, BO);
        if (zO > 0 && "aim" !== HO && "aim" !== QO && this.liveTangent(OO, dO)) return EO.heading = (0, lO.v)(dO.heading), void(EO.pitch = dO.pitch);
        if ("none" === HO && "none" === QO) return;
        !nO && zO > 0 && ("tangent" === HO && this.liveTangent(OO, dO), "tangent" === QO && this.liveTangent(OO, BO)), "none" === HO ? (0, lO.o)(BO, dO) : "none" === QO && (0, lO.o)(dO, BO);
        const hO = nO && OO.beforeIndex >= 0 && "none" !== this.nodeAngles(OO.beforeIndex, EO.position, yO, this.beforeAngles),
          VO = nO && OO.afterIndex >= 0 && "none" !== this.nodeAngles(OO.afterIndex, EO.position, yO, this.afterAngles),
          tO = (0, lO.D)(dO.heading, BO.heading),
          gO = OE(OO, hO ? (0, lO.D)(dO.heading, this.beforeAngles.heading) : 0, dO.heading, tO, VO ? (0, lO.D)(tO, this.afterAngles.heading) : 0, hO, VO);
        EO.heading = (0, lO.v)(gO), EO.pitch = (0, lO.k)(OE(OO, this.beforeAngles.pitch, dO.pitch, BO.pitch, this.afterAngles.pitch, hO, VO))
      }
      nodeAngles(OO, yO, EO, kO) {
        const LO = this.rawNodeAngles(OO, yO, EO, kO);
        return "none" !== LO && yE(kO) && !this.borrowHeading(this.prevNodes[OO], yO, EO, kO) && this.borrowHeading(this.nextNodes[OO], yO, EO, kO), LO
      }
      borrowHeading(OO, yO, EO, kO) {
        const LO = this.borrowedAngles;
        return !(OO < 0 || "none" === this.rawNodeAngles(OO, yO, EO, LO) || yE(LO)) && (kO.heading = LO.heading, !0)
      }
      rawNodeAngles(OO, yO, EO, kO) {
        const LO = this.nodes[OO].keyframe;
        if (LO.lookDirection) return (0, lO.r)(LO.lookDirection, kO), "aim";
        if (void 0 !== LO.lookAt) {
          const OO = EO(LO.lookAt);
          if (OO) return (0, lO.t)(yO, OO, kO), "aim"
        }
        const zO = this.tangents[OO];
        return zO ? ((0, lO.o)(zO, kO), "tangent") : "none"
      }
      liveTangent(OO, yO) {
        const EO = this.nodes[OO.index].position,
          kO = this.nodes[OO.toIndex].position,
          LO = this.derivative;
        for (let zO = 0; zO < 3; zO++) LO[zO] = ry(EO[zO], OO.fromTangent[zO], kO[zO], OO.toTangent[zO], OO.u);
        return Cy(LO) > 1e-9 ? ((0, lO.r)(LO, yO), !0) : !(Wy(EO, kO) < ay) && ((0, lO.r)(ey(EO, kO, OO.u < .5 ? OO.toTangent : OO.fromTangent, LO), yO), !0)
      }
      nodeTangent(OO, yO, EO) {
        var kO;
        const LO = OO[EO];
        if (Cy(LO) > 1e-9) return (0, lO.r)(LO, {
          heading: 0,
          pitch: 0
        });
        const zO = null !== (kO = this.restDirectionTo(EO, EO + 1, OO, yO)) && void 0 !== kO ? kO : this.restDirectionTo(EO, EO - 1, OO, yO);
        return zO ? (0, lO.r)(zO, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(OO, yO, EO, kO) {
        const LO = this.nodes[OO],
          zO = this.nodes[yO];
        if (!zO || Wy(LO.position, zO.position) < ay) return null;
        const [nO, dO] = yO > OO ? [LO, zO] : [zO, LO], BO = Ay(EO[yO], nO.position, dO.position, dO.timeMs - nO.timeMs, kO, [0, 0, 0]);
        return ey(nO.position, dO.position, BO, [0, 0, 0])
      }
    }

    function kE(OO, yO) {
      const EO = OO.lookDirection || yO.lookDirection ? function(OO, yO) {
        if (!OO || !yO) return OO === yO;
        const EO = Cy(OO),
          kO = Cy(yO);
        return Math.hypot(OO[0] / EO - yO[0] / kO, OO[1] / EO - yO[1] / kO, OO[2] / EO - yO[2] / kO) < ay
      }(OO.lookDirection, yO.lookDirection) : (kO = OO.lookAt, LO = yO.lookAt, "object" !== typeof kO || "object" !== typeof LO ? kO === LO : Wy(kO, LO) < ay);
      var kO, LO;
      return Wy(OO.position, yO.position) < ay && OO.fov === yO.fov && EO
    }
    class LE {
      constructor(OO, yO, EO) {
        if (this.smooth = yO, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let nO = 1; nO < OO.length; nO++)
          if (!(OO[nO].timeMs > OO[nO - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = OO.map((OO => {
          var yO;
          return {
            timeMs: OO.timeMs,
            position: [...OO.position],
            keyframe: OO,
            easing: (0, Hy.p)(null !== (yO = OO.easing) && void 0 !== yO ? yO : "linear")
          }
        }));
        const kO = this.nodes[0],
          LO = this.nodes[this.nodes.length - 1],
          zO = EO && this.nodes.length > 1;
        zO && !kE(kO.keyframe, LO.keyframe) && this.nodes.push({
          ...kO,
          timeMs: LO.timeMs + (LO.timeMs - kO.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = zO ? this.nodes[this.nodes.length - 1].timeMs - kO.timeMs : 0, this.prevNodes = this.nodes.map(((OO, yO) => this.neighbour(yO, -1))), this.nextNodes = this.nodes.map(((OO, yO) => this.neighbour(yO, 1))), this.prevGaps = this.prevNodes.map(((OO, yO) => OO >= 0 ? this.gapMs(yO, -1) : 0)), this.nextGaps = this.nextNodes.map(((OO, yO) => OO >= 0 ? this.gapMs(yO, 1) : 0)), this.velocities = this.nodes.map(((OO, yO) => {
          const EO = this.prevNodes[yO],
            kO = this.nextNodes[yO];
          return function(OO, yO, EO, kO, LO, zO) {
            if (zO[0] = 0, zO[1] = 0, zO[2] = 0, !OO && !EO) return zO;
            const nO = null !== OO && void 0 !== OO ? OO : Sy(null !== EO && void 0 !== EO ? EO : yO, yO),
              dO = null !== EO && void 0 !== EO ? EO : Sy(null !== OO && void 0 !== OO ? OO : yO, yO),
              BO = OO ? kO : LO,
              HO = EO ? LO : kO,
              QO = Wy(nO, yO),
              hO = Wy(yO, dO);
            if (QO < ay || hO < ay) return zO;
            const VO = Math.sqrt(QO),
              tO = Math.sqrt(hO),
              gO = (VO + tO) / (BO + HO);
            for (let wO = 0; wO < 3; wO++) {
              const OO = (yO[wO] - nO[wO]) / VO - (dO[wO] - nO[wO]) / (VO + tO) + (dO[wO] - yO[wO]) / tO;
              zO[wO] = OO * gO
            }
            return zO
          }(EO >= 0 ? this.nodes[EO].position : null, OO.position, kO >= 0 ? this.nodes[kO].position : null, this.prevGaps[yO], this.nextGaps[yO], [0, 0, 0])
        })), this.aim = new EE(this.nodes, this.velocities, this.prevNodes, this.nextNodes, yO)
      }
      sample(OO, yO, EO, kO) {
        const LO = this.findSegment(this.pathTime(OO));
        this.samplePosition(LO, kO.position), this.aim.sample(LO, yO, kO);
        const {
          beforeIndex: zO,
          afterIndex: nO
        } = LO;
        kO.fov = OE(LO, zO >= 0 ? this.fovAt(zO, EO) : 0, this.fovAt(LO.index, EO), this.fovAt(LO.toIndex, EO), nO >= 0 ? this.fovAt(nO, EO) : 0, zO >= 0, nO >= 0)
      }
      pathTime(OO) {
        const yO = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || OO <= yO) return OO;
        const EO = OO - yO;
        return yO + EO - this.loopMs * Math.floor(EO / this.loopMs)
      }
      findSegment(OO) {
        const yO = this.nodes,
          EO = this.segment;
        let kO = EO.index;
        for (OO < yO[kO].timeMs && (kO = 0); kO < yO.length - 2 && yO[kO + 1].timeMs <= OO;) kO++;
        const LO = Math.min(kO + 1, yO.length - 1),
          zO = yO[LO].timeMs - yO[kO].timeMs;
        return EO.index = kO, EO.toIndex = LO, EO.segmentMs = zO, EO.u = zO > 0 ? (0, Hy.m)((OO - yO[kO].timeMs) / zO, yO[kO].easing) : 1, EO.curved = this.smooth && zO > 0, EO.beforeIndex = this.prevNodes[kO], EO.afterIndex = this.nextNodes[LO], EO.beforeMs = this.prevGaps[kO], EO.afterMs = this.nextGaps[LO], EO
      }
      samplePosition(OO, yO) {
        const {
          fromTangent: EO,
          toTangent: kO,
          curved: LO
        } = OO, zO = this.nodes[OO.index].position, nO = this.nodes[OO.toIndex].position;
        Ay(this.velocities[OO.index], zO, nO, OO.segmentMs, LO, EO), Ay(this.velocities[OO.toIndex], zO, nO, OO.segmentMs, LO, kO);
        const dO = OO.u;
        for (let BO = 0; BO < 3; BO++) yO[BO] = LO ? Py(zO[BO], EO[BO], nO[BO], kO[BO], dO) : zO[BO] + (nO[BO] - zO[BO]) * dO
      }
      fovAt(OO, yO) {
        var EO;
        return null !== (EO = this.nodes[OO].keyframe.fov) && void 0 !== EO ? EO : yO
      }
      neighbour(OO, yO) {
        const EO = this.nodes.length - 1,
          kO = OO + yO;
        return kO >= 0 && kO <= EO ? kO : this.loopMs <= 0 || EO < 2 ? -1 : kO < 0 ? EO - 1 : 1
      }
      gapMs(OO, yO) {
        const EO = this.nodes.length - 1;
        if (1 === yO) {
          const yO = OO === EO ? 0 : OO;
          return this.nodes[yO + 1].timeMs - this.nodes[yO].timeMs
        }
        const kO = 0 === OO ? EO : OO;
        return this.nodes[kO].timeMs - this.nodes[kO - 1].timeMs
      }
    }

    function zE(OO, yO, EO) {
      return null !== EO && Number.isFinite(EO) ? (OO.set(yO, EO), EO) : OO.get(yO)
    }
    class nE {
      constructor(OO) {
        this.Xh = OO, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = yO => OO.getEntityPosition(yO), this.readAimPoint = yO => OO.getEntityAimPoint(yO)
      }
      aimPoint(OO) {
        return "string" !== typeof OO ? wy(OO, 3) ? OO : null : this.resolve(OO, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(OO) {
        const yO = "string" === typeof OO ? this.Xh.getEntityAimPoint(OO) : OO;
        return yO && wy(yO, 3) ? yO : null
      }
      feetPosition(OO) {
        return this.resolve(OO, this.readFeet, this.lastFeet)
      }
      heading(OO) {
        const yO = zE(this.lastHeadings, OO, this.Xh.getEntityHeading(OO));
        return void 0 !== yO ? yO : OO === this.Xh.localPlayerId ? 0 : this.heading(this.Xh.localPlayerId)
      }
      pitch(OO) {
        var yO;
        return null !== (yO = zE(this.lastPitches, OO, this.Xh.getEntityPitch(OO))) && void 0 !== yO ? yO : 0
      }
      lookHeading(OO) {
        var yO;
        return null !== (yO = zE(this.lastLookHeadings, OO, this.Xh.getEntityLookHeading(OO))) && void 0 !== yO ? yO : this.heading(OO)
      }
      resolve(OO, yO, EO) {
        const kO = yO(OO);
        let LO = EO.get(OO);
        return kO && wy(kO, 3) ? (LO || (LO = [0, 0, 0], EO.set(OO, LO)), LO[0] = kO[0], LO[1] = kO[1], LO[2] = kO[2], LO) : LO || (OO === this.Xh.localPlayerId ? null : this.resolve(this.Xh.localPlayerId, yO, EO))
      }
    }
    const dE = 20 * Math.PI / 180,
      BE = Math.cos(dE);
    class HE {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(OO, yO, EO, kO) {
        this.advance(kO);
        const LO = this.slice;
        OO < yO && (OO < this.nearest[LO] || !this.holdsAlong(LO, EO)) && (this.nearest[LO] = OO, this.nearestDir.set(EO, 3 * LO));
        let zO = Math.min(OO, yO);
        for (let BO = 0; BO < 8; BO++) this.nearest[BO] < zO && this.holdsAlong(BO, EO) && (zO = this.nearest[BO]);
        const nO = this.distance,
          dO = nO < 0 || zO <= nO ? zO : zO + (nO - zO) * Math.exp(-kO / 150);
        return yO - dO < .001 ? (this.reset(), yO) : (this.distance = dO, dO)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      bS(OO) {
        this.distance = OO.distance, this.nearest.set(OO.nearest), this.nearestDir.set(OO.nearestDir), this.slice = OO.slice, this.sliceLeftMs = OO.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(OO, yO) {
        const EO = 3 * OO;
        return yO[0] * this.nearestDir[EO] + yO[1] * this.nearestDir[EO + 1] + yO[2] * this.nearestDir[EO + 2] >= BE
      }
      advance(OO) {
        if (OO >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= OO; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function QE(OO) {
      return {
        heading: OO.heading,
        pitch: OO.pitch
      }
    }

    function hE(OO, yO) {
      Number.isFinite(OO.heading) && Number.isFinite(OO.pitch) || (0, lO.o)(yO, OO)
    }

    function VE(OO, yO, EO, kO, LO) {
      if (yO) return void(0, lO.r)(yO, LO);
      const zO = kO.aimPoint(EO);
      zO && (0, lO.t)(OO, zO, LO)
    }
    class tE {
      constructor(OO, yO, EO, kO) {
        this.settings = OO, this.Xh = yO, this.targets = EO, this.base = void 0, this.base = QE(kO)
      }
      update(OO, yO, EO) {
        var kO;
        const LO = this.settings;
        ty(LO.position, EO.position), VE(LO.position, LO.lookDirection, null !== (kO = LO.lookAt) && void 0 !== kO ? kO : this.Xh.localPlayerId, this.targets, this.base), yO.apply(this.base, EO), EO.fov = Ny(LO, this.Xh)
      }
      continueFrom(OO) {
        OO instanceof tE && (0, lO.o)(OO.base, this.base)
      }
      reset(OO) {
        hE(this.base, OO)
      }
    }
    class gE {
      constructor(OO, yO, EO, kO) {
        this.settings = OO, this.Xh = yO, this.targets = EO, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Lb = [0, 0, 0], this.started = !1, this.pull = new HE, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new uy.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = QE(kO), this.goal = [...kO.position]
      }
      update(OO, yO, EO, kO) {
        var LO, zO;
        const nO = this.settings,
          dO = null !== (LO = nO.target) && void 0 !== LO ? LO : this.Xh.localPlayerId,
          BO = this.targets.feetPosition(dO),
          HO = "eye" === nO.anchor,
          QO = HO && !nO.lookDirection && void 0 === nO.lookAt;
        this.drag.update(kO);
        let hO = !1;
        var VO, tO;
        BO && (hO = this.foundFeet && Wy(this.lastFeet, BO) > 32 + .1 * OO, ty(BO, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (VO = HO ? this.targets.aimPoint(dO) : null) && void 0 !== VO ? VO : BO, dO), QO || this.drag.orbit(this.goal, null !== (tO = this.targets.aimPoint(dO)) && void 0 !== tO ? tO : BO));
        const gO = null !== (zO = nO.smoothMs) && void 0 !== zO ? zO : 0;
        !this.started || gO < 1 || hO ? (ty(this.goal, this.smoothed), this.Lb.fill(0), this.started = !0) : Iy(this.smoothed, this.Lb, this.goal, gO, OO), hO && this.pull.reset(), ty(this.smoothed, EO.position);
        const wO = !0 === nO.avoidTerrain ? this.pullIn(dO, OO, EO) : 1;
        let bO = this.goal;
        if ("target" === nO.offsetSpace) bO = EO.position;
        else if (wO < 1) {
          bO = this.aimOrigin;
          for (let OO = 0; OO < 3; OO++) bO[OO] = EO.position[OO] + (this.goal[OO] - this.smoothed[OO]) * wO
        }
        if (QO) {
          const yO = this.targets.lookHeading(dO),
            EO = this.targets.pitch(dO),
            kO = 1 - Math.exp(-OO / 50),
            LO = (0, lO.v)(this.eyeHeading + (0, lO.z)(this.eyeHeading, yO) * kO),
            zO = this.eyePitch + (EO - this.eyePitch) * kO,
            nO = dO !== this.Xh.localPlayerId && Number.isFinite(LO) && Number.isFinite(zO) && !hO;
          this.eyeHeading = nO ? LO : (0, lO.v)(yO), this.eyePitch = nO ? zO : EO, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var DO;
          this.eyeHeading = NaN, this.eyePitch = NaN, VE(bO, nO.lookDirection, null !== (DO = nO.lookAt) && void 0 !== DO ? DO : dO, this.targets, this.base)
        }
        yO.apply(QO && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, EO), EO.fov = Ny(nO, this.Xh)
      }
      continueFrom(OO) {
        OO instanceof gE && NO(OO.settings.target, this.settings.target) && ((0, lO.o)(OO.base, this.base), ty(OO.goal, this.goal), ty(OO.lastFeet, this.lastFeet), this.foundFeet = OO.foundFeet, ty(OO.smoothed, this.smoothed), ty(OO.Lb, this.Lb), this.started = OO.started, this.eyeHeading = OO.eyeHeading, this.eyePitch = OO.eyePitch, OO.settings.anchor === this.settings.anchor && this.drag.bS(OO.drag), !0 === OO.settings.avoidTerrain && this.pull.bS(OO.pull))
      }
      reset(OO) {
        hE(this.base, OO), this.Lb.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(OO, yO, EO) {
        const kO = this.targets.aimPoint(OO),
          LO = EO.position,
          zO = kO ? Wy(kO, LO) : NaN;
        if (!kO || !(zO > 0)) return this.pull.reset(), 1;
        const nO = this.toCamera;
        for (let BO = 0; BO < 3; BO++) nO[BO] = (LO[BO] - kO[BO]) / zO;
        const dO = this.pull.update(function(OO, yO, EO, kO) {
          const LO = OO.raycastTerrain(yO, EO, kO);
          return null !== LO && Number.isFinite(LO) ? Math.min(kO, Math.max(0, LO - .2)) : kO
        }(this.Xh, kO, nO, zO), zO, nO, yO);
        if (dO >= zO) return 1;
        for (let BO = 0; BO < 3; BO++) LO[BO] = kO[BO] + nO[BO] * dO;
        return dO / zO
      }
      placeGoal(OO, yO) {
        const EO = this.settings.offset;
        let kO = EO[0],
          LO = EO[2];
        if ("target" === this.settings.offsetSpace) {
          const OO = this.targets.heading(yO),
            zO = Math.cos(OO),
            nO = Math.sin(OO);
          kO = EO[0] * zO + EO[2] * nO, LO = -EO[0] * nO + EO[2] * zO
        }
        this.goal[0] = OO[0] + kO, this.goal[1] = OO[1] + EO[1], this.goal[2] = OO[2] + LO
      }
    }
    class wE {
      constructor(OO, yO, EO, kO) {
        var LO, zO;
        this.settings = OO, this.Xh = yO, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = OO.keyframes.length > 0 ? new LE(OO.keyframes, null === (LO = OO.smooth) || void 0 === LO || LO, null !== (zO = OO.loop) && void 0 !== zO && zO) : null, this.base = gy(kO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = OO => EO.aimPoint(OO)
      }
      update(OO, yO, EO) {
        this.elapsedMs += OO;
        const kO = Ny(this.settings, this.Xh);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, kO, this.base) : this.base.fov = kO, ty(this.base.position, EO.position), EO.fov = this.base.fov, yO.apply(this.base, EO)
      }
      continueFrom(OO) {
        OO instanceof wE && NO(OO.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = OO.elapsedMs, gy(OO.base, this.base))
      }
      reset(OO) {
        hE(this.base, OO), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function bE(OO, yO) {
      return function(OO, yO) {
        return NO(OO, yO, xO)
      }(OO, yO)
    }
    class DE {
      constructor(OO, yO, EO) {
        var kO;
        this.settings = OO, this.Xh = yO, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const LO = null !== EO && EO.settings.mode === OO.mode,
          zO = LO ? EO.pose : yO.getDefaultPose();
        this.pose = gy(zO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = gy(LO ? EO.lastGoodPose : zO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Xy(OO.playerLook), this.targets = null !== (kO = null === EO || void 0 === EO ? void 0 : EO.targets) && void 0 !== kO ? kO : new nE(yO);
        const nO = gy(zO, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        LO && EO.look.unapply(nO, nO), this.mode = function(OO, yO, EO, kO) {
          switch (OO.mode) {
            case "fixed":
              return new tE(OO, yO, EO, kO);
            case "follow":
              return new gE(OO, yO, EO, kO);
            case "path":
              return new wE(OO, yO, EO, kO);
            case "frame":
              return new Yy(OO, yO, EO, kO)
          }
        }(OO, yO, this.targets, nO), LO && (this.look.continueFrom(EO.look), this.mode.continueFrom(EO.mode))
      }
      update(OO, yO) {
        return this.look.update(OO, yO), this.mode.update(OO, this.look, this.pose, yO), by(this.pose) ? gy(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), gy(this.lastGoodPose, this.pose), this.mode.reset(by(this.lastGoodPose) ? this.lastGoodPose : this.Xh.getDefaultPose())), this.pose
      }
    }

    function UE(OO) {
      return [0, 0, OO[2], OO[3]]
    }
    class RE {
      constructor(OO) {
        this.Xh = OO, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new hy, this.shot = null, this.blend = null, this.mixed = {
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
        const yO = function(OO) {
          if ("object" !== typeof OO || null === OO) return {
            mode: "default"
          };
          const yO = {
              blendInMs: cy(OO.blendInMs, 0, IO),
              blendEasing: py(OO.blendEasing),
              transition: sy(OO.transition),
              letterbox: oy(OO.letterbox),
              hideHud: oy(OO.hideHud)
            },
            EO = {
              mode: "default",
              ...yO
            };
          if ("default" === OO.mode || "fixed" === OO.mode && !wy(OO.position, 3)) return EO;
          const kO = {
            ...yO,
            fov: cy(OO.fov, YO, XO),
            playerFacing: (LO = OO.playerFacing, Uy.includes(LO) ? LO : void 0),
            playerLook: my(OO.playerLook)
          };
          var LO, zO, nO;
          switch (OO.mode) {
            case "fixed":
              return {
                ...OO, ...kO, position: Fy(OO.position), lookAt: fy(OO.lookAt), lookDirection: Jy(OO.lookDirection)
              };
            case "follow":
              return {
                ...OO, ...kO, target: "string" === typeof OO.target ? OO.target : void 0, anchor: (nO = OO.anchor, Ry.includes(nO) ? nO : void 0), lookAt: fy(OO.lookAt), offset: (zO = OO.offset, Array.isArray(zO) ? [Ky(zO[0], -aO, aO, 0), Ky(zO[1], -aO, aO, 0), Ky(zO[2], -aO, aO, 0)] : [0, 0, 0]), lookDirection: Jy(OO.lookDirection), smoothMs: cy(OO.smoothMs, 0, CO)
              };
            case "path":
              return {
                ...OO, ...kO, keyframes: Ty(OO.keyframes)
              };
            case "frame":
              return {
                ...OO, ...kO, targets: vy(OO.targets), viewHeading: cy(OO.viewHeading, -Ey, Ey), viewElevation: cy(OO.viewElevation, 0, ky), padding: cy(OO.padding, 0, yy), closestDistance: cy(OO.closestDistance, 0, yy), furthestDistance: cy(OO.furthestDistance, 0, yy), smoothMs: cy(OO.smoothMs, 0, CO)
              };
            default:
              return EO
          }
        }(OO);
        if (NO(yO, this.pending ? this.pending.settings : this.settings)) return;
        const EO = bE(this.settings, yO);
        if (void 0 !== yO.transition && !EO) return this.pending = {
          settings: yO,
          shot: "default" === yO.mode ? null : new DE(yO, this.Xh, null)
        }, void this.fade.fadeOut(yO.transition);
        const kO = null !== this.pending;
        this.pending = null, !kO && EO || this.fade.fadeIn(WO), this.show(yO, !1)
      }
      show(OO, yO) {
        var EO, kO;
        if (NO(OO, this.settings)) return;
        const LO = !yO && bE(this.settings, OO);
        this.settings = OO;
        const zO = null !== this.blend && this.blend.elapsedMs > 0,
          nO = gy(this.hasOutput ? this.output : this.Xh.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === OO.mode ? null : new DE(OO, this.Xh, yO ? null : this.shot), LO) return;
        const dO = yO || !this.shot && !this.hasOutput ? 0 : null !== (EO = OO.blendInMs) && void 0 !== EO ? EO : 0;
        if (dO <= 0) return void(this.blend = null);
        const BO = (0, Hy.p)(null !== (kO = OO.blendEasing) && void 0 !== kO ? kO : "easeInOut");
        this.blend = {
          from: nO,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: dO,
          easing: zO ? UE(BO) : BO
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
      update(OO, yO) {
        const EO = Number.isFinite(OO) && OO > 0 ? OO : 0;
        if (this.fade.advance(EO) && null !== this.pending) {
          const {
            settings: OO
          } = this.pending;
          this.pending = null, this.show(OO, !0)
        }
        this.loadingPositions.length = 0;
        const kO = this.pending;
        if (null !== kO && void 0 !== kO && kO.shot) {
          const OO = "path" === kO.settings.mode ? 0 : EO;
          this.noteLoadingPosition(kO.shot.update(OO, Vy).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const LO = this.shot ? this.shot.update(EO, yO) : this.Xh.getDefaultPose();
        this.shot && this.noteLoadingPosition(LO.position);
        const zO = this.blend;
        if (!zO) return this.writeOutput(LO);
        zO.elapsedMs += EO;
        const nO = Math.min(1, zO.elapsedMs / zO.durationMs);
        if (zO.headingDelta = Number.isFinite(zO.headingDelta) ? (0, lO.D)(zO.headingDelta, LO.heading - zO.from.heading) : (0, lO.z)(zO.from.heading, LO.heading), function(OO, yO, EO, kO, LO) {
            for (let zO = 0; zO < 3; zO++) LO.position[zO] = OO.position[zO] + (yO.position[zO] - OO.position[zO]) * kO;
            LO.heading = (0, lO.v)(OO.heading + EO * kO), LO.pitch = OO.pitch + (yO.pitch - OO.pitch) * kO, LO.fov = OO.fov + (yO.fov - OO.fov) * kO
          }(zO.from, LO, zO.headingDelta, (0, Hy.m)(nO, zO.easing), this.mixed), nO >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else zO.fromScripted && this.noteLoadingPosition(zO.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(OO) {
        if (OO.every(Number.isFinite)) {
          const yO = this.loadingPositions;
          yO.push(ty(OO, this.loadingSlots[yO.length]))
        }
      }
      writeOutput(OO) {
        const yO = this.output;
        by(OO) ? gy(OO, yO) : this.hasOutput || gy(this.Xh.getDefaultPose(), yO), yO.pitch = (0, lO.k)(yO.pitch);
        const EO = this.Xh.getDefaultFov(),
          kO = Number.isFinite(EO) && EO > 0 && EO < 180,
          LO = kO ? Math.min(YO, EO) : YO,
          zO = kO ? Math.max(XO, EO) : XO;
        return yO.fov = Number.isFinite(yO.fov) ? Math.min(zO, Math.max(LO, yO.fov)) : zO, this.hasOutput = !0, yO
      }
    }
    var KE = EO(42833),
      cE = EO(4050);

    function FE(OO) {
      if (!Zy(OO)) return null;
      const yO = Number(OO);
      return (0 | yO) === yO ? yO : null
    }
    class fE {
      constructor(OO) {
        this.api = OO, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Tz = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = wO.Qc, this.localName = String(wO.Qc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Tz = null;
        const OO = this.api.queries.directorView() >= wO.ub.BYTES ? this.api.scratchData(wO.ub.BYTES, "the director's view") : null;
        null !== OO && (this.defaultFov = (0, iO.w)(wO.ub.fov(OO, 0)), this.baseFov = (0, iO.w)(wO.ub.baseFov(OO, 0)), this.aspect = wO.ub.aspect(OO, 0), this.bodyHeading = wO.ub.bodyHeading(OO, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(OO) {
        this.viewHeading = OO
      }
      get localPlayerId() {
        const OO = wO.r.localId(this.api.apiView, 0);
        return OO !== this.localId && (this.localId = OO, this.localName = String(OO)), this.localName
      }
      getEntityPosition(OO) {
        return this.readEntity(OO) ? this.entityFeet : null
      }
      getEntityAimPoint(OO) {
        return this.readEntity(OO) ? this.entityAim : null
      }
      getEntityHeading(OO) {
        const yO = FE(OO);
        if (null === yO) return null;
        const EO = wO.r.localId(this.api.apiView, 0);
        return yO === EO && EO !== wO.Qc ? this.viewHeading : this.readEntity(OO) ? this.entityHeading : null
      }
      getEntityPitch(OO) {
        return this.readEntity(OO) ? this.entityPitch : null
      }
      getEntityLookHeading(OO) {
        return this.readEntity(OO) ? this.entityLookHeading : null
      }
      raycastTerrain(OO, yO, EO) {
        const kO = this.api.queries.cameraSweep(OO[0], OO[1], OO[2], yO[0], yO[1], yO[2], EO);
        return kO < EO - 1e-6 ? kO : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const OO = this.defaultPose;
        OO.fov = this.defaultFov;
        const yO = this.api.queries.directorDefaultPose() >= wO.kb.BYTES ? this.api.scratchData(wO.kb.BYTES, "the director's default pose") : null;
        if (null === yO) return OO;
        for (let EO = 0; EO < 3; EO++) OO.position[EO] = wO.kb.eye(yO, 0, EO);
        return OO.heading = wO.kb.heading(yO, 0), OO.pitch = wO.kb.pitch(yO, 0), OO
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
        const yO = FE(OO);
        if (null === yO) return !1;
        if (yO === this.Tz) return this.entityLive;
        this.Tz = yO;
        const EO = this.api.queries.directorEntity(yO) >= wO.nb.BYTES ? this.api.scratchData(wO.nb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== EO, null === EO) return !1;
        for (let zO = 0; zO < 3; zO++) this.entityFeet[zO] = wO.nb.feet(EO, 0, zO), this.entityAim[zO] = this.entityFeet[zO];
        this.entityAim[1] += wO.nb.eyeHeight(EO, 0), this.entityHeading = wO.nb.heading(EO, 0);
        const kO = wO.nb.pitch(EO, 0);
        this.entityPitch = Number.isNaN(kO) ? null : kO;
        const LO = wO.nb.lookHeading(EO, 0);
        return this.entityLookHeading = Number.isNaN(LO) ? null : LO, !0
      }
    }
    const GE = {
        mode: "default"
      },
      ZE = {
        show: () => {},
        clear: () => {}
      };

    function vE() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class JE {
      constructor(OO) {
        this.options = OO, this.Xh = void 0, this.director = void 0, this.latest = GE, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          eT: 0,
          wq: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = wO.gb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Vt = new Int32Array(3 * wO.Jd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * wO.Jd), this.Xh = new fE(OO.api), this.director = new RE(this.Xh)
      }
      settingsChanged(OO) {
        let yO = GE;
        if (OO.length > 0) try {
          yO = (0, KE.b)(OO)
        } catch {}
        this.latest = yO, this.pending = yO
      }
      call(OO, yO, EO, kO, LO, zO) {
        var nO, dO;
        this.holding = !1;
        const BO = this.answeredPose && 0 === (kO & wO.qb.Held);
        let HO;
        try {
          HO = this.answer(OO, yO, EO, kO, LO, zO), this.threw = !1
        } catch (QO) {
          this.options.reportError(QO);
          HO = !this.threw && this.answeredPose && !BO ? this.sendLastPose() : wO.gb.None, this.threw = !0
        }
        return this.answeredPose = HO !== wO.gb.None, this.holding = this.answeredPose && !BO, null === (nO = (dO = this.options).showFacing) || void 0 === nO || nO.call(dO, this.holding ? this.facing : null), HO
      }
      holdsView() {
        return this.holding
      }
      answer(OO, yO, EO, kO, LO, zO) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Xh: nO
        } = this;
        nO.readView();
        if (0 !== (kO & wO.qb.Held) || nO.setViewHeading((0, lO.v)(nO.bodyHeading)), void 0 !== this.pending) {
          const OO = this.pending;
          this.pending = void 0, this.director.setSettings(OO), this.syncShownSettings()
        }
        this.readLook((0, cE.e)(yO), (0, cE.e)(EO), kO, (0, cE.e)(LO), (0, cE.e)(zO));
        const dO = this.director.update(OO / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !dO) return wO.gb.None;
        const BO = this.lastPose;
        return ty(dO.position, BO.position), BO.heading = (0, lO.v)(dO.heading), BO.pitch = (0, lO.k)(dO.pitch), BO.fovRadians = (0, iO.h)(dO.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return wO.gb.Pose;
        switch (this.facing) {
          case "camera":
            return wO.gb.FaceCamera;
          case "cursor":
            return wO.gb.FaceCursor;
          default:
            return wO.gb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: OO,
          heading: yO,
          pitch: EO,
          fovRadians: kO
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(OO[0], OO[1], OO[2], yO, EO, kO) ? wO.gb.None : this.lastAnswer
      }
      afterFrame(OO) {
        OO ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = GE, this.idle()
      }
      restart() {
        const OO = this.holding;
        this.idle(), this.holding = OO
      }
      idle() {
        var OO, yO;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new RE(this.Xh), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (OO = (yO = this.options).showFacing) || void 0 === OO || OO.call(yO, null), this.setCentres(0)
      }
      syncShownSettings() {
        const OO = this.director.getSettings();
        if (OO === this.shownSettings) return;
        this.shownSettings = OO;
        const yO = function(OO) {
          var yO;
          const EO = "default" === OO.mode ? "movement" : null !== (yO = OO.playerFacing) && void 0 !== yO ? yO : "movement";
          return "cursor" === EO ? {
            facing: EO,
            mouseTurns: null
          } : {
            facing: EO,
            mouseTurns: "default" !== OO.mode && void 0 !== OO.playerLook ? "look" : "view"
          }
        }(OO);
        this.facing = yO.facing, this.mouseTurns = yO.mouseTurns
      }
      readLook(OO, yO, EO, kO, LO) {
        const zO = this.look;
        (0, uy.k)(zO);
        const nO = 0 !== (EO & wO.qb.LookPointed);
        if (null === this.mouseTurns && !nO) return zO.eT = 0, zO.wq = 0, void(zO.pointedAt = void 0);
        let dO;
        nO && (this.pointedAt.heading = kO, this.pointedAt.pitch = LO, dO = this.pointedAt);
        const {
          Xh: BO
        } = this;
        BO.setViewHeading(function(OO, yO, EO, kO, LO, zO) {
          return zO.eT = 0, zO.wq = 0, zO.pointedAt = void 0, void 0 !== kO ? LO ? (zO.pointedAt = kO, OO) : (0, lO.v)(kO.heading) : LO ? (zO.eT = yO, zO.wq = EO, OO) : (0, lO.v)(OO + yO)
        }(BO.getViewHeading(), OO, yO, dO, "look" === this.mouseTurns, zO))
      }
      writeCentres(OO) {
        const yO = this.next,
          EO = Math.min(OO.length, wO.Jd);
        for (let kO = 0; kO < EO; kO++)
          for (let EO = 0; EO < 3; EO++) yO[3 * kO + EO] = Math.floor(OO[kO][EO] / wO.x);
        this.setCentres(EO)
      }
      setCentres(OO) {
        const {
          Vt: yO,
          next: EO
        } = this;
        let kO = OO === this.centresLen;
        for (let LO = 0; kO && LO < 3 * OO; LO++) kO = yO[LO] === EO[LO];
        kO || (yO.fill(0), yO.set(EO.subarray(0, 3 * OO)), this.centresLen = OO, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const OO = this.options.cmd();
        null !== OO && (0, wO.Gf)(OO, 0, this.Vt, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var OO, yO, EO;
        return null !== (OO = null === (yO = (EO = this.options).screen) || void 0 === yO ? void 0 : yO.call(EO)) && void 0 !== OO ? OO : ZE
      }
      hidden() {
        var OO;
        return (null !== (OO = this.options.isPageHidden) && void 0 !== OO ? OO : vE)()
      }
      now() {
        var OO, yO, EO;
        return null !== (OO = null === (yO = (EO = this.options).now) || void 0 === yO ? void 0 : yO.call(EO)) && void 0 !== OO ? OO : performance.now()
      }
    }
    var pE = EO(809);
    var mE = EO(40777);
    const jE = wO.x * wO.x * wO.x,
      sE = Math.log2(wO.x),
      oE = wO.x - 1,
      iE = 65535,
      lE = wO.L.BYTES / 4,
      TE = new Uint16Array(jE);

    function uE(OO, yO, EO) {
      return OO * wO.x * wO.x + yO * wO.x + EO
    }
    class qE {
      constructor(OO) {
        this.chunk = OO
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(OO, yO, EO) {
        return uE(OO, yO, EO)
      }
    }
    class xE {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class NE {
      constructor(OO, yO, EO, kO) {
        this.table = OO, this.slot = yO, this.generation = EO, this.epoch = kO, this.ZV = new qE(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = TE, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get MyO() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get pw() {
        const OO = this.gameVoxels(),
          yO = this.layers ??= new Uint16Array(wO.x);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let EO = 0; 0 !== this.staleLayers; EO++) {
          const kO = 1 << EO;
          0 !== (this.staleLayers & kO) && (this.staleLayers &= ~kO, yO[EO] = IE(OO, EO))
        }
        return yO
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const OO = this.voxelData(),
          yO = this.writes;
        if (null === yO || 0 === yO.ids.size) return OO;
        if (yO.from !== OO) {
          const EO = yO.patched ??= new Uint16Array(jE);
          EO.set(OO);
          for (const [OO, kO] of yO.ids) EO[OO] = kO;
          yO.from = OO
        }
        return yO.patched
      }
      written(OO) {
        var yO;
        return null === (yO = this.writes) || void 0 === yO ? void 0 : yO.ids.get(OO)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(OO, yO, EO) {
        const kO = this.writes ??= new xE;
        kO.ids.set(OO, yO), EO && kO.cleared.add(OO), null !== kO.from && (kO.patched[OO] = yO);
        const LO = 1 << (OO >> sE & oE);
        kO.layers |= LO, this.staleLayers |= LO, this.writeCount++
      }
      clearWrites() {
        const OO = this.writes;
        null !== OO && (this.staleLayers |= OO.layers, OO.ids.clear(), OO.cleared.clear(), OO.layers = 0, OO.from = null)
      }
      dataCleared(OO) {
        var yO;
        return !0 === (null === (yO = this.writes) || void 0 === yO ? void 0 : yO.cleared.has(OO))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const OO = this.table.slotWords(),
          yO = this.slot * lE;
        if (this.epoch !== this.table.epoch || yO + lE > OO.length || 0 === OO[yO + 3] || OO[yO + 2] !== this.generation) return this.data = TE, this.dataPtr = 0, TE;
        this.version = OO[yO + 1];
        const EO = OO[yO + 0],
          kO = OO.buffer;
        return EO === this.dataPtr && kO === this.dataBuffer || (this.dataPtr = EO, this.dataBuffer = kO, this.data = this.table.voxelsAt(kO, EO)), this.data
      }
    }

    function IE(OO, yO) {
      const EO = OO[yO * wO.x];
      for (let kO = 0; kO < wO.x; kO++) {
        const LO = uE(kO, yO, 0);
        for (let yO = 0; yO < wO.x; yO++)
          if (OO[LO + yO] !== EO) return iE
      }
      return EO
    }
    const YE = new Uint32Array(0);

    function XE(OO, yO, EO) {
      return uE(OO & oE, yO & oE, EO & oE)
    }
    class aE {
      constructor(OO, yO) {
        this.memory = OO, this.apiView = yO, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = YE, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = YE, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(OO, yO, EO, kO, LO, zO) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, zO === wO.O.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (zO !== wO.O.Stored && zO !== wO.O.Unloaded) throw new gO.b(`ChunkSlot flags ${zO}`);
        const nO = (0, mE.d)(OO, yO, EO);
        if (nO < 0) return;
        if (zO === wO.O.Unloaded) return void this.chunks.delete(nO);
        const dO = this.chunks.get(nO);
        (null === dO || void 0 === dO ? void 0 : dO.slot) === kO && dO.generation === LO || this.chunks.set(nO, new NE(this, kO, LO, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const OO = this.apiView(),
          yO = wO.r.chunkSlotsPtr(OO, 0),
          EO = wO.r.chunkSlotsLen(OO, 0);
        yO === this.slotsPtr && EO === this.slotsLen || (this.slotsPtr = yO, this.slotsLen = EO, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const OO = this.apiView(),
          yO = wO.r.walkThroughPtr(OO, 0),
          EO = wO.r.walkThroughLen(OO, 0);
        yO === this.walkPtr && EO === this.walkLen || (this.walkPtr = yO, this.walkLen = EO, this.walkBuffer = null, this.walkWords())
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
        var yO;
        OO !== this.slotsBuffer && (this.slotsBuffer = OO, this.slots = null !== (yO = (0, gO.n)(Uint32Array, OO, this.slotsPtr, this.slotsLen * lE, "the chunk directory")) && void 0 !== yO ? yO : YE);
        return this.slots
      }
      voxelsAt(OO, yO) {
        try {
          var EO;
          return null !== (EO = (0, gO.n)(Uint16Array, OO, yO, jE, "a chunk's voxels")) && void 0 !== EO ? EO : TE
        } catch (kO) {
          if (!(kO instanceof gO.b)) throw kO;
          return this.corruption ??= kO, TE
        }
      }
      chunk(OO, yO, EO) {
        var kO;
        return null !== (kO = this.chunks.get((0, mE.d)(OO, yO, EO))) && void 0 !== kO ? kO : null
      }
      isLoaded(OO, yO, EO) {
        return void 0 !== this.chunkAt(Math.floor(OO), Math.floor(yO), Math.floor(EO))
      }
      bn(OO, yO, EO) {
        var kO;
        const LO = Math.floor(OO),
          zO = Math.floor(yO),
          nO = Math.floor(EO),
          dO = this.chunkAt(LO, zO, nO);
        if (!dO) return 0;
        const BO = XE(LO, zO, nO);
        return null !== (kO = dO.written(BO)) && void 0 !== kO ? kO : dO.voxelData()[BO]
      }
      setOverlay(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const zO = this.chunkAt(OO, yO, EO);
        return !!zO && (zO.hasWrites() || this.written.push(zO), zO.write(XE(OO, yO, EO), kO, LO), !0)
      }
      version(OO, yO, EO) {
        var kO, LO;
        return null !== (kO = null === (LO = this.chunks.get((0, mE.d)(OO, yO, EO))) || void 0 === LO ? void 0 : LO.MyO) && void 0 !== kO ? kO : null
      }
      scan(OO, yO, EO, kO, LO, zO, nO, dO) {
        const BO = wO.x;
        let HO = 0;
        for (let QO = Math.floor(yO / BO); QO * BO < LO; QO++) {
          const hO = QO * BO,
            VO = Math.min(LO - hO, BO);
          for (let LO = Math.floor(OO / BO); LO * BO < kO; LO++) {
            const tO = LO * BO,
              gO = Math.min(kO - tO, BO);
            for (let kO = Math.floor(EO / BO); kO * BO < zO; kO++) {
              const wO = this.chunks.get((0, mE.d)(LO, QO, kO));
              if (!wO) continue;
              const bO = kO * BO,
                DO = Math.max(EO - bO, 0),
                UO = Math.min(zO - bO, BO),
                RO = wO.pw,
                KO = wO.gameVoxels();
              for (let EO = Math.max(yO - hO, 0); EO < VO; EO++) {
                const yO = RO[EO];
                if (yO === iE || 0 !== nO[yO]) {
                  HO++;
                  for (let yO = Math.max(OO - tO, 0); yO < gO; yO++) {
                    const OO = uE(yO, EO, 0);
                    for (let kO = DO; kO < UO; kO++) {
                      const LO = KO[OO + kO];
                      0 !== nO[LO] && dO.push(tO + yO, hO + EO, bO + kO, LO)
                    }
                  }
                }
              }
            }
          }
        }
        return HO
      }
      columnTops(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        ! function(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
          const hO = pE.i.Zh,
            VO = LO - EO;
          let tO = VO * (zO - kO);
          HO.fill(0, 0, tO);
          for (let gO = Math.floor((dO - 1) / hO);
            (gO + 1) * hO > nO; gO--) {
            const wO = gO * hO;
            for (let bO = Math.floor(EO / hO); bO * hO < LO; bO++) {
              const DO = bO * hO,
                UO = Math.max(EO - DO, 0),
                RO = Math.min(LO - DO, hO);
              for (let LO = Math.floor(kO / hO); LO * hO < zO; LO++) {
                const KO = OO(bO, gO, LO);
                if (!KO) continue;
                const cO = LO * hO,
                  FO = Math.max(kO - cO, 0),
                  fO = Math.min(zO - cO, hO),
                  GO = KO.pw,
                  ZO = KO.ZV,
                  vO = ZO.data;
                for (let OO = Math.min(dO - 1 - wO, hO - 1); OO >= Math.max(nO - wO, 0); OO--) {
                  const LO = GO[OO],
                    zO = LO === yO;
                  if (zO || 0 !== BO[LO]) {
                    for (let yO = UO; yO < RO; yO++)
                      for (let nO = FO; nO < fO; nO++) {
                        const dO = (cO + nO - kO) * VO + DO + yO - EO;
                        if (0 !== HO[dO]) continue;
                        const hO = zO ? vO[ZO.index(yO, OO, nO)] : LO;
                        0 !== BO[hO] && (HO[dO] = hO, QO[dO] = wO + OO, tO--)
                      }
                    if (0 === tO) return
                  }
                }
              }
            }
          }
        }(((OO, yO, EO) => {
          var kO;
          return null !== (kO = this.chunks.get((0, mE.d)(OO, yO, EO))) && void 0 !== kO ? kO : null
        }), iE, OO, yO, EO, kO, LO, zO, nO, dO, BO)
      }
      dataCleared(OO, yO, EO) {
        var kO;
        const LO = Math.floor(OO),
          zO = Math.floor(yO),
          nO = Math.floor(EO);
        return !0 === (null === (kO = this.chunkAt(LO, zO, nO)) || void 0 === kO ? void 0 : kO.dataCleared(XE(LO, zO, nO)))
      }
      isWalkThrough(OO) {
        if (!Number.isInteger(OO) || OO < 0 || OO > 65535) return !1;
        const yO = this.walkWords(),
          EO = OO >>> 5;
        return EO < yO.length && 1 === (yO[EO] >>> (31 & OO) & 1)
      }
      walkWords() {
        const OO = this.memory().buffer;
        var yO;
        OO !== this.walkBuffer && (this.walkBuffer = OO, this.walk = null !== (yO = (0, gO.n)(Uint32Array, OO, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== yO ? yO : YE);
        return this.walk
      }
      chunkAt(OO, yO, EO) {
        if ((0 | OO) !== OO || (0 | yO) !== yO || (0 | EO) !== EO) return;
        const kO = (0, mE.d)(OO >> sE, yO >> sE, EO >> sE);
        return kO !== this.lastKey && (this.lastKey = kO, this.lastChunk = this.chunks.get(kO)), this.lastChunk
      }
    }
    var CE = EO(45168),
      PE = EO(44031),
      rE = EO(44158),
      WE = EO(37566),
      AE = EO(21),
      eE = EO(41413),
      SE = EO(37946),
      ME = EO(45172);
    const Ok = {
        now: () => performance.now(),
        after: (OO, yO) => {
          const EO = setTimeout(yO, OO);
          return () => {
            clearTimeout(EO)
          }
        }
      },
      yk = ME.h / ME.p * 1e3 + 200;
    class Ek {
      constructor(OO, yO, EO) {
        this.send = OO, this.isSuspended = yO, this.clock = EO, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(OO, yO) {
        const EO = (0, ME.q)(OO, yO);
        null !== EO && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(OO)}: 100 are already waiting to be sent`) : (this.held.push({
          message: EO,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(EO))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < ME.h || this.clock.now() - this.sentAt[0] >= yk
      }
      sendNow(OO) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > ME.h && this.sentAt.shift(), this.send(OO)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= ME.l) return;
        const OO = this.held.map((OO => {
          let {
            message: yO
          } = OO;
          return yO.WB
        }));
        this.held.length = 0, console.warn(`Dropping ${OO.length} game messages, the oldest held over ${ME.l} ms: ${JSON.stringify(OO)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const OO = this.isSuspended() ? 250 : this.sentAt[0] + yk - this.clock.now();
        this.cancelFlush = this.clock.after(OO, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const OO = this.held[0];
            this.held.shift(), this.sendNow(OO.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var kk = EO(4142),
      Lk = EO.n(kk);
    const zk = [1, 1, 1];

    function nk(OO) {
      if (!OO) return [...zk];
      try {
        const [yO, EO, kO] = Lk()(OO).rgb().array();
        return [yO / 255, EO / 255, kO / 255]
      } catch (yO) {
        return console.warn(`Invalid groundArrowPath colour "${OO}":`, yO), [...zk]
      }
    }
    var dk = EO(37559),
      Bk = EO(37546);
    const Hk = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Qk = [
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
      hk = Qk.map((OO => {
        let [yO] = OO;
        return yO
      })),
      Vk = Uint8Array.from(Qk, (OO => {
        let [, yO] = OO;
        return yO
      })),
      tk = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      gk = 8,
      wk = [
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
    var bk = EO(12273),
      Dk = EO(37520),
      Uk = EO(1527),
      Rk = EO(37552),
      Kk = EO(45175),
      ck = EO(37517),
      Fk = EO(834);
    class fk {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fk.b;
        this.sound = OO, this.onError = yO, this.idle = EO, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = OO => {
          this.cancelIdle = null;
          try {
            if (OO.timeRemaining() >= 1) {
              let OO = this.queue.shift();
              for (; void 0 !== OO && !this.load(OO);) OO = this.queue.shift()
            }
          } catch (yO) {
            this.onError(yO)
          } finally {
            this.schedule()
          }
        }
      }
      preload(OO) {
        const yO = [...OO].sort(((OO, yO) => OO - yO));
        for (const EO of yO) this.asked.has(EO) || (this.asked.add(EO), this.queue.push(EO));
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
        const yO = this.sound(OO, !1),
          EO = this.sound(OO, !0),
          [kO, LO] = "unloaded" === yO.state() && "unloaded" !== EO.state() ? [EO, yO] : [yO, EO],
          zO = this.gen,
          nO = () => {
            try {
              zO === this.gen && "unloaded" === LO.state() && LO.load()
            } catch (OO) {
              this.onError(OO)
            }
          },
          dO = kO.state();
        return "unloaded" === dO ? (kO.once("load", nO), kO.load(), !0) : "unloaded" === LO.state() && ("loading" === dO ? (kO.once("load", nO), !1) : (LO.load(), !0))
      }
    }
    var Gk = EO(43009);

    function Zk(OO) {
      var yO;
      const EO = function(OO) {
        let yO = 0,
          EO = hk.length;
        for (; yO < EO;) {
          const kO = yO + EO >>> 1;
          hk[kO] < OO ? yO = kO + 1 : EO = kO
        }
        return yO
      }(OO);
      if ("" === OO || null === (yO = hk[EO]) || void 0 === yO || !yO.startsWith(OO)) return null;
      if (hk[EO] === OO) return [EO, 1];
      let kO = EO + 1;
      for (; kO < hk.length && hk[kO].startsWith(OO);) kO++;
      return [EO, kO - EO]
    }

    function vk(OO) {
      let [yO, EO] = OO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === EO ? yO : yO + Math.floor(kO() * EO)
    }

    function Jk(OO) {
      for (const yO of wk)
        if (yO[0] <= OO && OO < yO[0] + yO[1]) return yO;
      return null
    }

    function pk(OO) {
      const yO = [];
      for (const EO of OO) {
        const OO = Zk(EO);
        if (null !== OO)
          for (let EO = OO[0]; EO < OO[0] + OO[1]; EO++) yO.push(EO)
      }
      return yO
    }

    function mk(OO) {
      const yO = [];
      for (let EO = 0; EO < Vk.length; EO++) Vk[EO] === OO && yO.push(EO);
      return yO
    }
    const jk = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      sk = pE.i.Ot * pE.i.playerEyeToHeightRatio,
      ik = [0, 0, -1, 0, 1, 0],
      lk = Hk.indexOf("note");

    function Tk(OO) {
      return OO >= 0 ? Math.min(1, OO) : 0
    }
    class uk {
      constructor(OO, yO, EO, kO, LO) {
        this.group = OO, this.loudness = yO, this.startMs = EO, this.howl = kO, this.host = LO, this.id = 0, this.direct = !1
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
    class qk {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kO = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = OO, this.listener = yO, this.now = EO, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new ck.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: OO => this.aliveVoice(OO),
          started: OO => this.started.has(OO),
          drop: OO => {
            var yO;
            null === (yO = this.live.get(OO)) || void 0 === yO || yO.howl.stop(OO), this.forget(OO)
          }
        }, this.handlers = {
          playSound: (OO, yO, EO, kO, LO, zO, nO, dO, BO) => {
            if (kO >= hk.length) return;
            const HO = 0 !== (LO & wO.Ud.Loop);
            (0, Uk.n)("audio") && hk[kO].startsWith("water") && (0, Uk.j)("audio", `water: play ${hk[kO]} volume ${nO.toFixed(2)}${HO?" loop":""}${LO&wO.Ud.TwoD?"":" spatial (not the local player's)"}`), LO & wO.Ud.TwoD ? this.start(kO, !1, nO, zO, dO, HO, Jk(kO)) : this.startSpatial(kO, nO, zO, dO, HO, OO, yO, EO, BO, this.earDistSq(OO, yO, EO), Jk(kO))
          },
          soundPos: (OO, yO, EO, kO) => {
            const LO = this.core.get(kO);
            var zO;
            void 0 !== LO && (null === (zO = this.live.get(LO)) || void 0 === zO || zO.howl.pos(EO, yO, OO, LO))
          },
          soundSet: (OO, yO, EO, kO) => {
            const LO = this.core.get(OO),
              zO = void 0 === LO ? void 0 : this.live.get(LO);
            void 0 !== LO && zO && (this.setRel(LO, yO), zO.rate = EO, zO.howl.rate(EO, LO), zO.spatial && zO.howl.pannerAttr({
              refDistance: kO
            }, LO))
          },
          soundFade: (OO, yO, EO, kO) => {
            const LO = this.core.get(OO);
            void 0 !== LO && this.fade(LO, yO, EO, 0 !== (kO & wO.Rd.StopAfter))
          },
          soundStop: OO => {
            const yO = this.core.get(OO);
            var EO;
            void 0 !== yO && (null === (EO = this.live.get(yO)) || void 0 === EO || EO.howl.stop(yO), this.forget(yO))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new fk(((OO, yO) => this.howl(OO, yO)), (OO => {
          this.errors++, console.error("Audio preload failed", OO)
        }), kO)
      }
      preload(OO) {
        this.loader.preload(OO)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let OO = 0; OO < hk.length; OO++) {
          if (Dk.b.has(Hk[Vk[OO]])) continue;
          const yO = [];
          for (const EO of [!1, !0]) {
            const kO = xk(OO, EO),
              LO = this.howls.get(kO);
            void 0 !== LO && "loading" !== LO.state() && yO.push({
              key: kO,
              howl: LO
            })
          }
          if (yO.some((OO => {
              let {
                howl: yO
              } = OO;
              return "loaded" === yO.state()
            })))
            for (const {
                key: OO,
                howl: EO
              }
              of yO) this.howls.delete(OO), "loaded" === EO.state() ? (0, bk.i)(EO) : EO.unload()
        }
      }
      onAudioEvent(OO, yO, EO, kO) {
        if (OO < wO.n.PlaySound || OO > wO.n.SoundReset) return !1;
        try {
          return (0, wO.ee)(OO, yO, EO, kO, this.handlers)
        } catch (LO) {
          return this.errors++, console.error("Audio event failed", LO), !0
        }
      }
      applyListener(OO) {
        const yO = 0 !== wO.s.underwater(OO, 0);
        yO !== this.underwater && (this.underwater = yO, this.listener.muffle(yO));
        const EO = 0 !== wO.s.waterNear(OO, 0);
        if (EO !== this.waterNear && (this.waterNear = EO, EO)) try {
          for (const OO of pk(Kk.c)) {
            const yO = this.howl(OO, !1);
            "unloaded" === yO.state() && yO.load()
          }
        } catch (zO) {
          this.errors++, console.error("Audio preload failed", zO)
        }
        const kO = this.nextPose;
        for (let nO = 0; nO < 3; nO++) kO[2 - nO] = wO.s.listener(OO, 0, nO), kO[5 - nO] = wO.s.forward(OO, 0, nO), kO[8 - nO] = wO.s.up(OO, 0, nO);
        0 === kO[3] && 0 === kO[4] && 0 === kO[5] && kO.set(this.posed ? this.pose.subarray(3) : ik, 3);
        for (let nO = 0; nO < 9; nO++)
          if (!Number.isFinite(kO[nO])) return;
        const LO = this.pose;
        if (this.posed) {
          let OO = !0;
          for (let yO = 0; yO < 9 && OO; yO++) OO = kO[yO] === LO[yO];
          if (OO) return
        }
        this.listener.apply(kO) && (LO.set(kO), this.posed = !0)
      }
      playGame(OO, yO, EO, kO, LO, zO, nO) {
        const dO = Zk(OO);
        if (null === dO) return Gk.c;
        const BO = vk(dO),
          HO = dO[1] > 1 ? dO : null;
        if (!EO) {
          const {
            howl: OO,
            id: EO
          } = this.start(BO, !1, yO, 0, 1, nO, HO);
          return this.gameSound(OO, EO, !1)
        }
        const QO = EO[0],
          hO = EO[1] + sk,
          VO = EO[2];
        if (!Number.isFinite(QO) || !Number.isFinite(hO) || !Number.isFinite(VO)) return Gk.c;
        let tO;
        if (kO) {
          const OO = QO - kO[0],
            yO = hO - kO[1],
            EO = VO - kO[2];
          if (tO = OO * OO + yO * yO + EO * EO, tO > LO * LO) return Gk.c
        } else tO = this.earDistSq(QO, hO, VO);
        const gO = this.startSpatial(BO, yO, 0, 1, nO, QO, hO, VO, zO, tO, HO);
        return gO ? this.gameSound(gO.howl, gO.id, !0) : Gk.c
      }
      setMaster(OO, yO) {
        this.level = Tk(OO);
        const EO = yO ? this.level : 0;
        if (EO !== this.master) {
          this.master = EO;
          for (const [OO, yO] of this.live) yO.fadeMs = 0, yO.gain = yO.rel * this.master, (0, bk.g)(yO.howl, yO.gain, OO)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const yO of [...this.core.values()]) {
          var OO;
          null === (OO = this.live.get(yO)) || void 0 === OO || OO.howl.stop(yO)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [OO, yO] of [...this.live]) yO.howl.stop(OO), this.forget(OO);
        this.core.clear()
      }
      gameSound(OO, yO, EO) {
        const kO = {
          stop: () => (this.live.has(yO) && OO.stop(yO), kO),
          fade: (OO, EO, LO) => {
            var zO, nO;
            const dO = this.level > 0 ? EO / this.level : EO > 0 && null !== (zO = null === (nO = this.live.get(yO)) || void 0 === nO ? void 0 : nO.rel) && void 0 !== zO ? zO : 0;
            return this.fade(yO, dO, LO, !1), kO
          },
          rate: EO => {
            const LO = this.live.get(yO);
            return LO && (LO.rate = function(OO) {
              return OO > 0 && OO < 1 / 0 ? OO : 1
            }(EO), OO.rate(LO.rate, yO)), kO
          },
          getVolume: () => {
            var OO, EO;
            return (null !== (OO = null === (EO = this.live.get(yO)) || void 0 === EO ? void 0 : EO.rel) && void 0 !== OO ? OO : 0) * this.level
          },
          getRelativeVolume: () => {
            var OO, EO;
            return null !== (OO = null === (EO = this.live.get(yO)) || void 0 === EO ? void 0 : EO.rel) && void 0 !== OO ? OO : 0
          },
          setRelativeVolume: OO => (this.setRel(yO, OO), kO),
          setPannerAttr: LO => {
            if (EO && this.live.has(yO)) {
              const EO = {
                ...jk,
                refDistance: WE.e
              };
              for (const [OO, yO] of Object.entries(LO)) "number" !== typeof yO && "string" !== typeof yO || (EO[OO] = yO);
              OO.pannerAttr({
                coneOuterAngle: EO.coneOuterAngle
              }, yO), OO.pannerAttr(EO, yO)
            }
            return kO
          },
          setPosition: LO => (EO && this.live.has(yO) && Number.isFinite(LO[0] + LO[1] + LO[2]) && OO.pos(LO[2], LO[1], LO[0], yO), kO),
          setMuffle: EO => (this.live.has(yO) && this.listener.muffleSound(OO, yO, EO), kO)
        };
        return kO
      }
      startSpatial(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
        const hO = this.howl(OO, !0);
        let VO = null;
        if (!LO) {
          if (this.failed.has(hO)) return null;
          const EO = Vk[OO] === lk ? null : (0, ck.i)(hk[OO]),
            kO = (0, ck.f)(Tk(yO), Math.sqrt(HO), BO);
          if (VO = new uk(EO, kO, this.now(), hO, this.voiceHost), !this.voices.admit(VO)) return null
        }
        this.loadOnFirstPlay(hO, QO, !0);
        const tO = function(OO, yO, EO, kO, LO) {
          if ("loaded" !== OO.state() || 0 !== OO._queue.length || !Number.isFinite(yO + EO + kO)) return LO();
          OO._pos = [kO, EO, yO];
          try {
            return LO()
          } finally {
            OO._pos = null
          }
        }(hO, zO, nO, dO, (() => this.start(OO, !0, yO, EO, kO, LO, QO)));
        return VO && (VO.id = tO.id, VO.direct = "loaded" === hO.state() && !hO._playLock), hO.pannerAttr({
          coneOuterAngle: 360
        }, tO.id), hO.pannerAttr({
          ...jk,
          refDistance: BO
        }, tO.id), hO.pos(dO, nO, zO, tO.id), !LO && this.posed && (0, Rk.g)() && (0, Rk.e)(Hk[Vk[OO]], hk[OO], zO - this.pose[2], dO - this.pose[0]), tO
      }
      aliveVoice(OO) {
        const yO = this.live.get(OO);
        if (!yO) return;
        const EO = yO.howl._soundById(OO);
        if (EO && !EO._ended) return yO;
        this.forget(OO)
      }
      earDistSq(OO, yO, EO) {
        if (!this.posed) return 0;
        const kO = OO - this.pose[2],
          LO = yO - this.pose[1],
          zO = EO - this.pose[0];
        return kO * kO + LO * LO + zO * zO
      }
      start(OO, yO, EO, kO, LO, zO, nO) {
        const dO = Tk(EO),
          BO = this.howl(OO, yO);
        this.loadOnFirstPlay(BO, nO, yO);
        const HO = BO.play(bk.e),
          QO = dO * this.master;
        return (0, bk.g)(BO, QO, HO), this.live.set(HO, {
          howl: BO,
          rel: dO,
          gain: QO,
          fadeFrom: QO,
          fadeAt: 0,
          fadeMs: 0,
          rate: LO,
          handle: kO,
          spatial: yO,
          stopTimer: void 0
        }), 0 !== kO && this.core.set(kO, HO), 1 !== LO && BO.rate(LO, HO), zO && BO.loop(!0, HO), {
          howl: BO,
          id: HO
        }
      }
      loadOnFirstPlay(OO, yO, EO) {
        "unloaded" === OO.state() && (OO.load(), null !== yO && this.loadPick(yO, EO))
      }
      loadPick(OO, yO) {
        let [EO, kO] = OO;
        for (let zO = EO; zO < EO + kO; zO++) {
          var LO;
          const OO = this.howl(zO, yO);
          "unloaded" === OO.state() && "loading" !== (null === (LO = this.howls.get(xk(zO, !yO))) || void 0 === LO ? void 0 : LO.state()) && OO.load()
        }
      }
      howl(OO, yO) {
        const EO = xk(OO, yO);
        let kO = this.howls.get(EO);
        if (!kO) {
          const LO = this.createHowl(hk[OO], yO);
          LO.on("end", (OO => {
            LO.loop(OO) || this.forget(OO)
          })), LO.on("stop", (OO => {
            this.forget(OO)
          })), LO.on("play", (OO => {
            this.live.has(OO) && this.started.add(OO)
          })), LO.on("loaderror", (OO => {
            if ("loaded" !== LO.state()) {
              this.failed.add(LO);
              for (const [OO, yO] of this.live) yO.howl === LO && this.forget(OO)
            } else "number" === typeof OO && this.forget(OO)
          })), this.howls.set(EO, LO), kO = LO
        }
        return kO
      }
      setRel(OO, yO) {
        const EO = this.live.get(OO);
        EO && (Nk(EO), EO.fadeMs = 0, EO.rel = Tk(yO), EO.gain = EO.rel * this.master, (0, bk.g)(EO.howl, EO.gain, OO))
      }
      fade(OO, yO, EO, kO) {
        const LO = this.live.get(OO);
        if (!LO) return;
        Nk(LO);
        const {
          howl: zO
        } = LO, nO = this.gainNow(LO);
        LO.rel = Tk(yO), LO.gain = LO.rel * this.master;
        const dO = EO > 0 ? Math.min(EO, 65535) : 0,
          BO = "loaded" !== zO.state() || zO._playLock,
          HO = 0 === dO || nO === LO.gain || BO && zO._queue.some((OO => "fade" === OO.event));
        LO.fadeMs = HO ? 0 : dO, HO ? (0, bk.g)(zO, LO.gain, OO) : (LO.fadeFrom = nO, LO.fadeAt = this.now(), zO.fade(nO, LO.gain, dO, OO)), kO && (HO ? zO.stop(OO) : LO.stopTimer = setTimeout((() => {
          LO.stopTimer = void 0, zO.stop(OO)
        }), dO))
      }
      gainNow(OO) {
        if (OO.fadeMs > 0) {
          const yO = (this.now() - OO.fadeAt) / OO.fadeMs;
          if (yO < 1) return OO.fadeFrom + (OO.gain - OO.fadeFrom) * Math.max(0, yO);
          OO.fadeMs = 0
        }
        return OO.gain
      }
      forget(OO) {
        this.started.delete(OO);
        const yO = this.live.get(OO);
        yO && (Nk(yO), this.live.delete(OO), 0 !== yO.handle && this.core.get(yO.handle) === OO && this.core.delete(yO.handle))
      }
    }

    function xk(OO, yO) {
      return 2 * OO + (yO ? 1 : 0)
    }

    function Nk(OO) {
      void 0 !== OO.stopTimer && (clearTimeout(OO.stopTimer), OO.stopTimer = void 0)
    }
    var Ik = EO(42816);

    function Yk(OO, yO) {
      return yO.set(OO), yO
    }
    class Xk {
      constructor(OO, yO, EO, kO) {
        this.key = OO, this.model = yO, this.host = kO, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.hN = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.zt = !1, this.capacity = Math.max(1, Math.ceil(EO)), this.records = new Float32Array(this.capacity * CE.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * wO.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(kO.cmd())
      }
      setOrigin(OO, yO, EO) {
        this.origin[0] = OO, this.origin[1] = yO, this.origin[2] = EO
      }
      markDirty(OO) {
        !this.zt && OO >= 0 && OO < this.capacity && OO < wO.kc.Max && this.Rm(OO, OO + 1)
      }
      commit(OO) {
        if (this.zt) return;
        (OO = Math.min(Math.max(Math.floor(OO), 0), this.capacity, wO.kc.Max)) > this.count && this.Rm(this.count, OO), this.count = OO;
        const {
          origin: yO,
          sentOrigin: EO,
          dirtyList: kO
        } = this, LO = this.hN !== OO, zO = EO[0] !== yO[0] || EO[1] !== yO[1] || EO[2] !== yO[2];
        if (0 === kO.length && !LO && !zO) return;
        const nO = this.host.cmd();
        if (!nO || !this.make(nO)) return;
        const dO = kO.length,
          {
            records: BO,
            tailView: HO
          } = this;
        for (let QO = 0; QO < dO; QO++) {
          const OO = kO[QO],
            yO = OO * CE.b,
            EO = QO * wO.kc.Bytes,
            LO = 0 !== BO[yO + CE.e] ? wO.kc.Hidden : 0;
          HO.setUint32(EO, (OO | LO) >>> 0, !0), HO.setFloat32(EO + 4, BO[yO], !0), HO.setFloat32(EO + 8, BO[yO + 1], !0), HO.setFloat32(EO + 12, BO[yO + 2], !0)
        }
        if ((0, wO.Qe)(nO, 0, this.key, OO, yO, dO, this.tailOf(dO))) {
          for (let OO = 0; OO < dO; OO++) this.isDirty[kO[OO]] = 0;
          kO.length = 0, this.hN = OO, EO[0] = yO[0], EO[1] = yO[1], EO[2] = yO[2]
        }
      }
      grow(OO) {
        (OO = Math.ceil(OO)) <= this.capacity || this.zt || (this.records = Yk(this.records, new Float32Array(OO * CE.b)), this.isDirty = Yk(this.isDirty, new Uint8Array(OO)), this.tail = new Uint8Array(OO * wO.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = OO)
      }
      dispose() {
        this.zt || (this.zt = !0, this.host.zt(this, this.made ? this.key : null))
      }
      make(OO) {
        if (!this.made && OO) {
          const {
            item: yO,
            scale: EO,
            yaw: kO
          } = this.model;
          this.made = (0, wO.Te)(OO, 0, this.key, yO, EO, kO)
        }
        return this.made
      }
      tailOf(OO) {
        const yO = OO * wO.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === yO || (this.tailCut = this.tail.subarray(0, yO)), this.tailCut
      }
      Rm(OO, yO) {
        const {
          dirtyList: EO,
          isDirty: kO
        } = this;
        for (let LO = OO; LO < yO; LO++) 0 === kO[LO] && (kO[LO] = 1, EO.push(LO))
      }
    }
    var ak = EO(690),
      Ck = EO(45177);
    const Pk = new TextEncoder,
      rk = new Uint8Array(0),
      Wk = [0, 0, 0];
    class Ak {
      constructor(OO, yO) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: OO,
          serverId: yO,
          owes: OO => {
            this.owing.add(OO)
          },
          settled: (OO, yO) => {
            this.owing.delete(OO), yO && this.live.delete(OO)
          }
        }
      }
      create(OO, yO) {
        return EO = OO, ak.p.includes(EO) ? this.add({
          lifeform: hO.j.indexOf(OO)
        }, yO) : null;
        var EO
      }
      createCosmetic(OO, yO) {
        const EO = Ck.COSMETIC_MODEL_KEYS.get(OO);
        return void 0 === EO ? null : this.add({
          attachment: EO
        }, yO)
      }
      add(OO, yO) {
        const EO = new ek(++this.keys, OO, yO, this.host);
        return this.live.add(EO), EO
      }
      disposeAll() {
        for (const OO of [...this.live]) OO.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const OO = this.host.cmd();
        for (const yO of this.owing)
          if (!yO.sync(OO)) return
      }
    }
    class ek {
      constructor(OO, yO, EO, kO) {
        this.key = OO, this.source = yO, this.scale = EO, this.host = kO, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rk, this.perch = null, this.owed = 1, this.zt = !1, this.sync()
      }
      setPose(OO, yO) {
        this.zt || (this.feet[0] = OO[0], this.feet[1] = OO[1], this.feet[2] = OO[2], this.yaw = yO, this.owed |= 2, this.sync())
      }
      setVisible(OO) {
        this.zt || OO === this.visible || (this.visible = OO, this.owed |= 4, this.sync())
      }
      setClip(OO) {
        this.zt || OO === this.clip || (this.clip = OO, this.clipBytes = null === OO ? rk : Pk.encode(OO), this.owed |= 16, this.sync())
      }
      setPerch(OO) {
        this.zt || (this.perch = OO, this.owed |= 32, this.sync())
      }
      dispose() {
        this.zt || (this.zt = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(OO) ? (this.host.settled(this, this.zt), !0) : (this.host.owes(this), !1)
      }
      write(OO) {
        if (!OO) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, wO.af)(OO, 0, this.key, this.source.lifeform, this.scale) : (0, wO.qe)(OO, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: yO,
          perch: EO
        } = this, kO = (2 & yO ? wO.Jc.Pose : 0) | (4 & yO ? wO.Jc.Visible : 0) | (16 & yO ? wO.Jc.Clip : 0) | (32 & yO ? wO.Jc.Perch : 0);
        if (0 !== kO) {
          var LO, zO;
          if (!(0, wO.$e)(OO, 0, this.key, kO, this.visible ? 1 : 0, EO ? 1 : 0, this.feet, this.yaw, EO ? this.host.serverId(EO.Tz) : 0, null !== (LO = null === EO || void 0 === EO ? void 0 : EO.offset) && void 0 !== LO ? LO : Wk, null !== (zO = null === EO || void 0 === EO ? void 0 : EO.yaw) && void 0 !== zO ? zO : 0, 16 & yO ? this.clipBytes : rk)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, wO.Xe)(OO, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Sk = EO(43152);

    function Mk(OO, yO, EO, kO) {
      return (0, Sk.b)(), (0, wO.If)(OO, yO, EO, kO)
    }
    var OL = EO(42804),
      yL = EO(43171);
    const EL = [0, 0, 0],
      kL = [0, 0, 0],
      LL = [0, 0, 0],
      zL = [0, 0, 0],
      nL = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      dL = [0, 0, 0],
      BL = [0, 0],
      HL = [1, 1, 1],
      QL = 1 / 3;
    const hL = PE.f;

    function VL(OO) {
      const yO = PE.b[OO],
        EO = yO && PE.f[yO.mainMultiblock];
      return EO && {
        main: EO,
        x: yO.compX,
        y: yO.compY,
        z: yO.compZ
      }
    }

    function tL(OO) {
      if (null === OO || void 0 === OO) return wO.Qc;
      const yO = +OO;
      return Number.isInteger(yO) && yO >= -2147483648 && yO <= 2147483647 && String(yO) === String(OO) ? yO : wO.Qc
    }

    function gL(OO, yO, EO) {
      return (0, wO.Rf)(OO, 0, yO, null !== EO && void 0 !== EO ? EO : Number.NaN)
    }
    class wL {
      constructor(OO) {
        this.deps = OO, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Ak((() => this.deps.cmd()), tL), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Ek((OO => {
          const yO = this.deps.sendCmd();
          null !== yO && Mk(yO, 0, OL.e.GameCodeMessage, (0, KE.e)((0, OL.x)(OO)))
        }), (() => this.deps.connectionSuspended()), Ok), this.poolHost = {
          cmd: () => this.deps.cmd(),
          zt: (OO, yO) => {
            this.livePools.delete(OO), null !== yO && (this.owedFrees.push(yO), this.flushOwed())
          }
        }, this.api = OO.api, this.live = OO.live, this.chunks = OO.chunks, this.items = OO.items, this.tables = OO.tables
      }
      isLocal(OO) {
        return null !== OO && void 0 !== OO && +OO === this.api.localId
      }
      assertLocal(OO, yO) {
        if (!this.isLocal(OO)) throw new Error(`Attempted to ${yO} for a player that is not the local player`)
      }
      oR(OO) {
        const yO = this.api.oR(OO);
        if (!yO) throw new Error(`Entity ${OO} has no replicated position`);
        return yO
      }
      checkValid(OO) {
        return !!this.deps.isSessionLive() && (null === OO || void 0 === OO || this.api.checkValid(OO))
      }
      isAlive(OO) {
        return !1 !== this.api.isAlive(OO)
      }
      getItemStat(OO, yO, EO) {
        return this.isLocal(OO) || null !== OO && "Player" === this.api.getEntityType(OO) ? this.tables.getItemStat(yO, EO) : this.tables.getDefaultItemStat(yO, EO)
      }
      getClientOption(OO, yO) {
        return this.assertLocal(OO, "get a client option"), this.tables.getClientOption(yO)
      }
      openShop(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(OO, "open shop"), dO.l.Bh("showShopFromServer", {
          toggle: yO,
          eL: EO
        }, !0)
      }
      sendMessage(OO, yO, EO) {
        this.assertLocal(OO, "send a message");
        const kO = "string" === typeof yO ? [{
          str: yO,
          style: EO
        }] : yO;
        dO.l.Bh("chat", {
          content: kO
        }, !0)
      }
      getEntityType(OO) {
        return this.api.getEntityType(OO)
      }
      getEntityName(OO) {
        const yO = tL(OO);
        return yO === wO.Qc ? void 0 : (0, Ik.i)(this.api, yO)
      }
      hasEffect(OO, yO) {
        const EO = tL(OO);
        return EO !== wO.Qc && (0, Ik.g)(this.api, EO, yO)
      }
      getMetaInfo(OO) {
        return this.tables.getMetaInfo(OO)
      }
      getPlayerDbId(OO) {
        return this.assertLocal(OO, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(OO, yO, EO) {
        if (!this.chunks.dataCleared(OO, yO, EO)) return (0, Ik.c)(this.api, OO, yO, EO)
      }
      HV(OO, yO, EO, kO) {
        this.setBlockId(OO, yO, EO, this.tables.getItemId(kO))
      }
      setOtherEntitySetting(OO, yO, EO, kO) {
        if (!this.isLocal(OO)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(wO.dd, EO)) throw new Error(`Unknown other-entity setting ${EO}`);
        const LO = wO.dd[EO],
          zO = tL(yO);
        if (zO === wO.Qc || !this.deps.beforeWrite()) return;
        const nO = (0, KE.e)(kO);
        if (nO.length > 16384) throw new Error(`The other-entity setting ${EO}'s value is over 16384 bytes`);
        const dO = this.api.memoryView(Uint8Array, this.api.scratch(), nO.length, "set_other_entity_setting's value");
        dO && (dO.set(nO), this.api.queries.setOtherEntitySetting(zO, LO, nO.length))
      }
      getPositionView(OO) {
        return this.live.position(+OO)
      }
      readDrawnPosition(OO, yO) {
        return this.api.readDrawnPosition(tL(OO), yO)
      }
      getDrawnHeading(OO) {
        const yO = this.drawnEntity(OO);
        if (!yO) return null;
        if (1 === wO.nb.headingIsDrawn(yO, 0)) return wO.nb.heading(yO, 0);
        const EO = this.api.apiView;
        return this.isLocal(OO) && 0 === (wO.r.playerFlags(EO, 0) & wO.zd.FreeCam) ? wO.r.heading(EO, 0) : null
      }
      getDrawnEyeHeight(OO) {
        const yO = this.drawnEntity(OO),
          EO = yO ? wO.nb.eyeHeight(yO, 0) : 0;
        return EO > 0 ? EO : null
      }
      isArmourPartWorn(OO, yO) {
        const EO = this.drawnEntity(OO);
        return null !== EO && 0 !== (wO.nb.armourWorn(EO, 0) & 1 << hO.c.indexOf(yO))
      }
      drawnEntity(OO) {
        const yO = tL(OO);
        return yO === wO.Qc || this.api.queries.directorEntity(yO) < wO.nb.BYTES ? null : this.api.scratchData(wO.nb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(OO) {
        const yO = tL(OO);
        return yO !== wO.Qc && 1 === this.api.queries.entityDrawn(yO)
      }
      getPlayerIds() {
        return yL.f.ids()
      }
      getPlayerCosmetics(OO) {
        var yO;
        return null !== (yO = (0, yL.g)(OO)) && void 0 !== yO ? yO : null
      }
      getLocalPlayerMovement() {
        const OO = wO.r.playerFlags(this.api.apiView, 0);
        return 0 === (OO & wO.zd.Replay) && this.api.readDrawnPosition(this.api.localId, LL) ? {
          onGround: 0 !== (OO & wO.zd.OnGround),
          jumpHeld: 0 !== (OO & wO.zd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, rE.k)(this.deps.localPhysicsType())
      }
      fY(OO) {
        return this.isLocal(OO) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var OO, yO;
        return "Gun" === (null === (OO = this.aliveHeld()) || void 0 === OO || null === (yO = OO.typeObj) || void 0 === yO ? void 0 : yO.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var OO, yO;
        const EO = (0, eE.d)(AE.e.get("crosshairGameView"), AE.e.get("crosshairShownOverride"));
        if (null !== EO) return EO;
        const kO = null === (OO = this.aliveHeld()) || void 0 === OO ? void 0 : OO.typeObj,
          LO = "Gun" === (null === kO || void 0 === kO ? void 0 : kO.type),
          zO = LO || !0 === (null === kO || void 0 === kO ? void 0 : kO.showsAimingUi),
          nO = 0 === (wO.r.playerFlags(this.api.apiView, 0) & wO.zd.ZoomFirstPerson),
          dO = null !== (yO = this.tables.getClientOption("gunshotOrigin")) && void 0 !== yO ? yO : null;
        return (0, eE.l)({
          gun: LO,
          aimable: zO
        }, nO, (0, SE.d)(), dO)
      }
      setCrosshairShown(OO) {
        AE.e.set({
          crosshairShownOverride: OO
        })
      }
      getInventoryFreeSlotCount(OO) {
        return this.isLocal(OO) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(OO) {
        return this.isLocal(OO) ? this.items.selectedSlot : null
      }
      getItemSlot(OO, yO) {
        return this.isLocal(OO) ? this.items.slot(yO) : null
      }
      swapInventorySlots(OO, yO) {
        return this.items.swap(OO, yO)
      }
      isPlayerCrouching(OO) {
        if (this.isLocal(OO)) return 0 !== (wO.r.playerFlags(this.api.apiView, 0) & wO.zd.Crouching);
        const yO = tL(OO);
        return yO !== wO.Qc && 1 === this.api.queries.entityCrouching(yO)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (wO.r.playerFlags(this.api.apiView, 0) & wO.zd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.pY()
      }
      getActionRay() {
        const OO = this.api.apiView;
        for (let yO = 0; yO < 3; yO++) nL.origin[yO] = wO.r.yEO(OO, 0, yO), nL.direction[yO] = wO.r.actionDir(OO, 0, yO);
        return nL
      }
      canModifyBlockAt(OO, yO, EO) {
        return 1 === this.api.queries.canModify(OO, yO, EO)
      }
      isSolidToPlayerBlockId(OO) {
        return this.tables.isSolidBlockId(OO) && !this.chunks.isWalkThrough(OO)
      }
      blockNameToBlockId(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(OO, yO)
      }
      blockIdToBlockName(OO) {
        return this.tables.nameOfId(OO)
      }
      EEO(OO, yO, EO, kO, LO) {
        return 1 === this.api.queries.terrainBlocked(kO, OO, yO, EO, tL(null !== LO && void 0 !== LO ? LO : null))
      }
      getChunkVersion(OO, yO, EO) {
        return this.chunks.version(OO, yO, EO)
      }
      scanBlocks(OO, yO, EO, kO, LO, zO, nO, dO) {
        return this.chunks.scan(OO, yO, EO, kO, LO, zO, nO, dO)
      }
      readColumnTops(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        this.chunks.columnTops(OO, yO, EO, kO, LO, zO, nO, dO, BO)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(OO, yO, EO) {
        return this.chunks.isLoaded(OO, yO, EO)
      }
      getBlockId(OO, yO, EO) {
        return this.chunks.bn(OO, yO, EO)
      }
      playSound(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(OO)) return null;
        const nO = this.playSoundFrom(yO, EO, LO, zO);
        return 1 === kO ? nO : nO.rate(kO)
      }
      preloadSounds(OO) {
        var yO, EO;
        null === (yO = (EO = this.deps).preloadSounds) || void 0 === yO || yO.call(EO, OO)
      }
      prepareSoundMuffle(OO) {
        (0, dk.e)(OO)
      }
      setLavaMuffle(OO) {
        (0, Bk.d)(OO)
      }
      playSoundFrom(OO, yO, EO, kO) {
        var LO, zO;
        const nO = this.deps.playSound;
        if (!nO) return Gk.c;
        const dO = null === EO || void 0 === EO ? void 0 : EO.qO,
          BO = null !== (LO = null === EO || void 0 === EO ? void 0 : EO.maxHearDist) && void 0 !== LO ? LO : WE.b,
          HO = null !== (zO = null === EO || void 0 === EO ? void 0 : EO.refDistance) && void 0 !== zO ? zO : WE.e;
        let QO = null;
        if (Array.isArray(dO)) EL[0] = dO[0], EL[1] = dO[1], EL[2] = dO[2], QO = EL;
        else if (void 0 !== dO && null !== dO) {
          const OO = tL(dO);
          if (!this.api.isLocal(OO)) {
            if (!this.api.readPosition(OO, EL)) return Gk.c;
            QO = EL
          }
        }
        return nO(OO, yO, QO, QO && this.ear(), BO, HO, kO)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, kL)) kL[1] += sk;
        else {
          const OO = this.api.apiView;
          if (0 === wO.r.viewProj(OO, 0, 3) && 0 === wO.r.viewProj(OO, 0, 7) && 0 === wO.r.viewProj(OO, 0, 11)) return null;
          for (let yO = 0; yO < 3; yO++) kL[yO] = wO.r.eye(OO, 0, yO)
        }
        return Number.isFinite(kL[0] + kL[1] + kL[2]) ? kL : null
      }
      setBlockId(OO, yO, EO, kO) {
        if (!Number.isInteger(kO) || kO < 0 || kO > 65535) throw new Error(`Invalid block id ${kO}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(OO, yO, EO)) return;
        const LO = Math.floor(OO),
          zO = Math.floor(yO),
          nO = Math.floor(EO),
          dO = this.predictedCells(LO, zO, nO, kO);
        if (1 === this.api.queries.HV(LO, zO, nO, kO)) {
          for (let OO = 0; OO < dO.length; OO += 5) this.chunks.setOverlay(dO[OO], dO[OO + 1], dO[OO + 2], dO[OO + 3], 1 === dO[OO + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(OO, yO) {
        return this.deps.particles.create(OO, yO)
      }
      playParticleEffect(OO) {
        this.deps.particles.playEffect(OO)
      }
      burstParticlePreset(OO, yO, EO) {
        this.deps.particles.burstPreset(OO, yO, EO)
      }
      createGameMesh(OO, yO, EO) {
        const kO = ++this.meshKeys,
          LO = this.deps.cmd();
        if (!LO) return kO;
        const {
          look: zO,
          colour: nO
        } = function(OO) {
          switch (OO.kind) {
            case void 0:
            case "flatEmissive":
              return OO.onTop ? {
                look: wO.Wb.FlatOnTop,
                colour: [...OO.rgb, OO.alpha]
              } : OO.opaque ? {
                look: wO.Wb.FlatOpaque,
                colour: [...OO.rgb, 1]
              } : {
                look: wO.Wb.Flat,
                colour: [...OO.rgb, OO.alpha]
              };
            case "chevronPath":
              return {
                look: wO.Wb.Chevrons, colour: [...nk(OO.colour), OO.alpha]
              };
            case "furnaceFire":
              return {
                look: wO.Wb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(yO), dO = Math.floor(OO.positions.length / 3), BO = function(OO, yO) {
          const EO = Math.floor(OO.positions.length / 3),
            kO = OO.indices.length,
            LO = EO * (yO ? 5 : 3),
            zO = new Uint8Array(4 * (LO + kO)),
            nO = new DataView(zO.buffer);
          for (let HO = 0; HO < 3 * EO; HO++) nO.setFloat32(4 * HO, OO.positions[HO], !0);
          if (yO) {
            var dO;
            const yO = null !== (dO = OO.uvs) && void 0 !== dO ? dO : [];
            for (let OO = 0; OO < 2 * EO; OO++) {
              var BO;
              nO.setFloat32(4 * (3 * EO + OO), null !== (BO = yO[OO]) && void 0 !== BO ? BO : 0, !0)
            }
          }
          for (let HO = 0; HO < kO; HO++) nO.setUint32(4 * (LO + HO), OO.indices[HO], !0);
          return zO
        }(OO, (0, CE.h)(yO));
        return (0, wO.Ee)(LO, 0, kO, zO, nO, EO, dO, OO.indices.length, BO) && this.liveMeshes.add(kO), kO
      }
      setGameMesh(OO, yO) {
        var EO;
        const kO = this.deps.cmd();
        if (!kO) return;
        let LO = 0;
        yO.anchor && (LO |= wO.Yb.Anchor, dL[0] = yO.anchor[0], dL[1] = yO.anchor[1], dL[2] = yO.anchor[2]), void 0 !== yO.visible && (LO |= wO.Yb.Visible), yO.uvOffset && (LO |= wO.Yb.UvOffset, BL[0] = yO.uvOffset[0], BL[1] = yO.uvOffset[1]);
        const zO = null !== (EO = yO.visibility) && void 0 !== EO ? EO : 1;
        void 0 !== yO.visibility && (LO |= wO.Yb.Visibility), yO.scale && (LO |= wO.Yb.Scale, HL[0] = yO.scale[0], HL[1] = yO.scale[1], HL[2] = yO.scale[2]), 0 !== LO && (0, wO.Ie)(kO, 0, OO, LO, yO.visible ? 1 : 0, dL, BL, zO, HL)
      }
      disposeGameMesh(OO) {
        const yO = this.deps.cmd();
        yO && !(0, wO.Fe)(yO, 0, OO) || this.liveMeshes.delete(OO)
      }
      hasPackModel(OO) {
        var yO, EO, kO;
        return null !== (yO = null === (EO = (kO = this.deps).hasPackModel) || void 0 === EO ? void 0 : EO.call(kO, OO)) && void 0 !== yO && yO
      }
      disposeGameOutput() {
        const OO = OO => {
          try {
            OO()
          } catch (yO) {
            console.error("Error freeing client game output", yO)
          }
        };
        for (const yO of [...this.liveMeshes]) OO((() => {
          this.disposeGameMesh(yO)
        }));
        for (const yO of [...this.livePools]) OO((() => {
          yO.dispose()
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
      createInstancePool(OO, yO) {
        const EO = this.tables.idOf(OO.item);
        if (void 0 === EO) return null;
        const kO = new Xk(++this.poolKeys, {
          item: EO,
          scale: OO.scale,
          yaw: OO.yaw
        }, yO, this.poolHost);
        return this.livePools.add(kO), kO
      }
      createMobModel(OO, yO) {
        return this.mobModels.create(OO, yO)
      }
      createCosmeticModel(OO, yO) {
        return this.mobModels.createCosmetic(OO, yO)
      }
      setRouteChevrons(OO) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !OO || 0 === OO.cells.length) return;
        const yO = `${OO.colour} ${OO.alpha}`;
        yO !== this.routeLook && (this.routeLook = yO, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(OO) {
          const [yO, EO, kO] = OO[0].pos, LO = [], zO = [], nO = [];
          return OO.forEach(((OO, dO) => {
            let {
              pos: BO,
              way: [HO, QO]
            } = OO;
            const hO = BO[0] - yO + .5,
              VO = BO[1] - EO + .04,
              tO = BO[2] - kO + .5,
              [gO, wO] = [.35 * -QO, .35 * HO],
              [bO, DO] = [dO * QL, (dO + 1) * QL],
              UO = LO.length / 3;
            LO.push(hO - .5 * HO + gO, VO, tO - .5 * QO + wO), LO.push(hO - .5 * HO - gO, VO, tO - .5 * QO - wO), LO.push(hO + .5 * HO + gO, VO, tO + .5 * QO + wO), LO.push(hO + .5 * HO - gO, VO, tO + .5 * QO - wO), zO.push(0, bO, 1, bO, 0, DO, 1, DO), nO.push(UO, UO + 1, UO + 2, UO + 1, UO + 3, UO + 2)
          })), {
            positions: LO,
            uvs: zO,
            indices: nO
          }
        }(OO.cells), {
          kind: "chevronPath",
          colour: OO.colour,
          alpha: OO.alpha
        }, OO.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(OO) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(OO, 250) / 1e3 * 1.2 * QL) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(OO) {
        this.pendingStyle = OO, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const OO = this.owedFrees;
        if (0 === OO.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const yO = this.deps.cmd();
        if (!yO) return OO.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let EO = 0;
        for (; EO < OO.length && (0, wO.Re)(yO, 0, OO[EO]);) EO++;
        OO.splice(0, EO);
        const kO = this.pendingStyle;
        if (void 0 !== kO) {
          (kO ? (0, wO.Sf)(yO, 0, kO.width, kO.alpha, 1, kO.endAtSolidFace ? 1 : 0) : (0, wO.Sf)(yO, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const LO = this.pendingFar;
        void 0 !== LO && (0, wO.Pf)(yO, 0, null !== LO && void 0 !== LO ? LO : 0, null === LO ? 1 : 0) && (this.pendingFar = void 0);
        const zO = this.pendingTurn;
        void 0 !== zO && (0, wO.ke)(yO, 0, zO.direction, zO.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(OO, yO) {
        const EO = this.deps.cmd(),
          kO = tL(OO);
        EO && kO !== wO.Qc && (0, wO.ag)(EO, 0, kO, yO)
      }
      setFacingTolerance(OO, yO) {
        const EO = this.deps.cmd(),
          kO = tL(OO);
        EO && kO !== wO.Qc && gL(EO, kO, yO)
      }
      forEachEntity(OO) {
        const {
          api: yO
        } = this;
        for (let EO = 0; EO < yO.idStr.length; EO++) {
          const kO = yO.idStr[EO];
          null === kO || FO(yO.kinds[EO]) || OO(kO)
        }
      }
      getEntityInfo(OO) {
        return this.deps.entityInfo.get(OO)
      }
      isEntityInteractable(OO) {
        const yO = tL(OO);
        return yO !== wO.Qc && 1 === this.api.queries.entityInteractable(yO)
      }
      isLocalPlayer(OO) {
        return this.isLocal(OO)
      }
      getLineOwner(OO) {
        var yO;
        const EO = null === (yO = this.deps.entityInfo.get(OO)) || void 0 === yO ? void 0 : yO.meshOpts;
        if (!EO) return null;
        try {
          const {
            lineToEId: OO
          } = JSON.parse(EO);
          return null !== OO && void 0 !== OO ? OO : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const OO = this.api.apiView;
        return zL[0] = wO.r.eye(OO, 0, 0), zL[1] = wO.r.eye(OO, 0, 1), zL[2] = wO.r.eye(OO, 0, 2), zL
      }
      getCameraFar() {
        return wO.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(OO) {
        null !== OO && (this.farSet = !0), this.pendingFar = OO, this.flushOwed()
      }
      turnCamera(OO, yO) {
        this.writeTurn({
          direction: [OO[0], OO[1], OO[2]],
          ms: yO
        })
      }
      writeTurn(OO) {
        const yO = this.deps.cmd();
        this.pendingTurn = yO && !(0, wO.ke)(yO, 0, OO.direction, OO.ms) ? OO : void 0
      }
      clearPickupDelay(OO) {
        const yO = this.deps.cmd(),
          EO = tL(OO);
        yO && EO !== wO.Qc && (0, wO.me)(yO, 0, EO)
      }
      sendChat(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = this.deps.sendCmd();
        return null !== EO && Mk(EO, 0, OL.e.Chat, (0, KE.e)((0, OL.p)({
          Rd: OO,
          Kd: yO
        })))
      }
      sendMessageToServer(OO, yO) {
        this.gameMessages.push(OO, yO)
      }
      predictedCells(OO, yO, EO, kO) {
        const LO = this.chunks,
          zO = [],
          nO = (OO, yO, EO, kO, LO) => {
            zO.push(OO, yO, EO, kO, this.tables.blockRootId(LO) === this.tables.blockRootId(kO) ? 0 : 1)
          },
          dO = LO.bn(OO, yO, EO),
          BO = VL(dO);
        if (BO) {
          const [kO, zO, HO] = [OO - BO.x, yO - BO.y, EO - BO.z], QO = hL[LO.bn(kO, zO, HO)], hO = null === QO || void 0 === QO ? void 0 : QO.positions.some((OO => OO.id === dO && OO.x === BO.x && OO.y === BO.y && OO.z === BO.z));
          for (const OO of (hO && QO ? QO : BO.main).positions) LO.bn(kO + OO.x, zO + OO.y, HO + OO.z) === OO.id && nO(kO + OO.x, zO + OO.y, HO + OO.z, 0, OO.id)
        }
        const HO = VL(kO);
        if (HO)
          for (const hO of HO.main.positions) {
            const [kO, zO, dO] = [OO + hO.x - HO.x, yO + hO.y - HO.y, EO + hO.z - HO.z];
            nO(kO, zO, dO, hO.id, LO.bn(kO, zO, dO))
          } else nO(OO, yO, EO, kO, dO);
        const QO = this.tables;
        if ((0 !== QO.attachedTopOf(dO) || 0 !== QO.attachedTopOf(kO)) && LO.isLoaded(OO, yO + 1, EO)) {
          let BO = LO.bn(OO, yO + 1, EO);
          for (let kO = 0; kO < zO.length; kO += 5) zO[kO] === OO && zO[kO + 1] === yO + 1 && zO[kO + 2] === EO && (BO = zO[kO + 3]);
          const HO = this.attachedTopWrite(dO, kO, BO);
          void 0 !== HO && nO(OO, yO + 1, EO, HO, BO)
        }
        return zO
      }
      attachedTopWrite(OO, yO, EO) {
        const kO = this.tables,
          LO = kO.attachedTopOf(OO),
          zO = kO.attachedTopOf(yO),
          nO = 0 !== LO && 0 !== EO && kO.blockRootId(EO) === kO.blockRootId(LO);
        return 0 !== LO && 0 !== zO && kO.blockRootId(OO) === kO.blockRootId(yO) ? nO && EO !== zO ? zO : void 0 : 0 === zO || !nO && 0 !== EO ? nO ? 0 : void 0 : zO
      }
    }
    const bL = wO.hc + wO.jc * wO.oc.BYTES,
      DL = 2147483647,
      UL = new TextDecoder,
      RL = new TextEncoder,
      KL = Object.freeze({
        Pd: 0,
        Gn: null,
        amountAddedToSlot: 0
      }),
      cL = new Proxy({}, {
        get: () => () => wO.$c
      });

    function FL(OO) {
      return Number.isInteger(OO) && OO >= 0 && OO <= 65535
    }

    function fL(OO) {
      return Number.isInteger(OO) && OO >= 0 && OO <= 4294967295
    }
    class GL {
      constructor(OO) {
        this.deps = OO, this.KE = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(wO.jc), this.ids = new Uint16Array(wO.jc), this.amounts = new Uint16Array(wO.jc), this.attrRead = new Float64Array(wO.jc).fill(-1), this.stale = new Uint16Array(wO.jc), this.staleVersion = new Uint32Array(wO.jc), this.instances = new Uint32Array(wO.jc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var yO;
        return Number.isInteger(OO) && OO >= 0 && OO < this.len && 0 !== this.ids[OO] && null !== (yO = this.facades[OO]) && void 0 !== yO ? yO : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const OO = [];
        for (let yO = 0; yO < Math.min(wO.kd, this.len); yO++) OO.push(this.slot(yO));
        return OO
      }
      freeSlots() {
        let OO = 0;
        for (let yO = 0; yO < Math.min(wO.kd - wO.e, this.len); yO++) 0 === this.ids[yO] && OO++;
        return OO
      }
      amountOf(OO) {
        let yO = 0;
        for (let kO = 0; kO < Math.min(wO.kd, this.len); kO++) {
          const LO = this.slot(kO);
          var EO;
          if ((null === LO || void 0 === LO ? void 0 : LO.name) === OO) yO += null !== (EO = LO.amount) && void 0 !== EO ? EO : 1
        }
        return yO
      }
      instance(OO) {
        var yO;
        return null !== (yO = this.instances[OO]) && void 0 !== yO ? yO : 0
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
          for (const EO of [...this.listeners]) try {
            EO()
          } catch (yO) {
            OO(yO)
          }
        }
      }
      chestOpened(OO, yO, EO) {
        this.KE[0] = OO, this.KE[1] = yO, this.KE[2] = EO, this.version++
      }
      refresh() {
        const OO = this.deps.api.apiView,
          yO = wO.r.inventoryViewPtr(OO, 0),
          EO = wO.r.inventoryVersion(OO, 0),
          kO = wO.r.selectedSlot(OO, 0);
        kO !== this.selected && (this.selected = kO, this.version++);
        const LO = wO.r.slotIcon(OO, 0);
        if (LO !== this.slotIconId && (this.slotIconId = LO, this.iconChanged = !0), yO === this.viewPtr && EO === this.viewVersion) return;
        this.viewPtr = yO, this.viewVersion = EO;
        const zO = this.deps.api.memoryData(yO, bL, 4, "the inventory view"),
          nO = zO ? Math.min(zO.getUint32(0, !0), wO.jc) : 0;
        nO !== this.len && (this.len = nO, this.version++);
        let dO = 0;
        for (let BO = 0; BO < wO.jc; BO++) {
          const OO = wO.hc + BO * wO.oc.BYTES,
            yO = null !== zO && BO < nO ? wO.oc.item(zO, OO) : 0;
          if (0 === yO || null === zO) {
            0 !== this.ids[BO] && (this.ids[BO] = 0, this.attrRead[BO] = -1, this.instances[BO]++, this.version++);
            continue
          }
          const EO = wO.oc.amount(zO, OO),
            kO = wO.oc.attrVersion(zO, OO);
          yO === this.ids[BO] && EO === this.amounts[BO] || this.fill(BO, yO, EO), kO !== this.attrRead[BO] && (this.stale[dO] = BO, this.staleVersion[dO] = kO, dO++)
        }
        dO > 0 && this.fetchAttributes(dO)
      }
      fill(OO, yO, EO) {
        const {
          tables: kO
        } = this.deps, LO = yO !== this.ids[OO];
        let zO = this.facades[OO];
        zO || (zO = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[OO] = zO), LO && (zO.name = kO.nameOfId(yO), zO.typeObj = kO.itemType(yO), zO.attributes = {
          customAttributes: {}
        }, this.attrRead[OO] = -1, this.instances[OO]++), zO.amount = 0 === EO ? null : EO, this.ids[OO] = yO, this.amounts[OO] = EO, this.version++
      }
      fetchAttributes(OO) {
        const {
          api: yO,
          onError: EO
        } = this.deps, kO = yO.memoryView(Uint16Array, yO.scratch(), OO, "item_attributes_batch's slots");
        if (!kO) return void this.markRead(OO);
        kO.set(this.stale.subarray(0, OO));
        const LO = yO.queries.itemAttributesBatch(OO),
          zO = 4294967295 === LO ? null : yO.memoryData(yO.scratch(), LO, 4, "item_attributes_batch's answer");
        if (!zO) return void this.markRead(OO);
        const nO = new Uint8Array(zO.buffer, zO.byteOffset, LO);
        for (let BO = 0; BO + 8 <= LO;) {
          const OO = zO.getUint16(BO, !0),
            yO = zO.getUint32(BO + 4, !0),
            kO = nO.subarray(BO + 8, BO + 8 + yO);
          BO += 8 + (0, tO.Ge)(yO);
          const LO = this.facades[OO];
          if (LO && 0 !== this.ids[OO] && 0 !== yO) {
            try {
              LO.attributes = JSON.parse(UL.decode(kO))
            } catch (dO) {
              EO(dO)
            }
            this.version++
          }
        }
        this.markRead(OO)
      }
      markRead(OO) {
        for (let yO = 0; yO < OO; yO++) this.attrRead[this.stale[yO]] = this.staleVersion[yO]
      }
      swap(OO, yO) {
        return FL(OO) && FL(yO) && this.settle(this.queries().invSwap(OO, yO))
      }
      move(OO, yO, EO) {
        return FL(OO) && FL(yO) && fL(EO) && this.settle(this.queries().invMove(OO, yO, EO))
      }
      quickMove(OO, yO, EO, kO) {
        var LO, zO;
        if (!FL(OO) || !FL(yO) || !FL(EO) || null !== kO && !fL(kO)) return null;
        const nO = this.queries().invQuickMove(OO, yO, EO, null === kO ? -1 : Math.min(kO, DL)),
          dO = nO === wO.$c ? wO.Hb : null !== (LO = null === (zO = this.extras()) || void 0 === zO ? void 0 : zO[1]) && void 0 !== LO ? LO : wO.Hb;
        return this.settle(nO), dO === wO.Hb ? null : dO
      }
      remove(OO, yO, EO) {
        return FL(OO) && fL(yO) && this.settle(this.queries().invRemove(OO, yO, EO ? 1 : 0))
      }
      selectSlot(OO) {
        return FL(OO) && this.settle(this.queries().selectSlot(OO))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(OO, yO, EO) {
        if (!FL(OO) || !Number.isInteger(yO)) return !1;
        const [kO, LO, zO] = EO;
        return this.settle(this.queries().invEnchant(OO, yO, Math.floor(kO), Math.floor(LO), Math.floor(zO)))
      }
      craft(OO, yO, EO) {
        let kO;
        try {
          kO = this.deps.tables.getItemId(OO)
        } catch {
          return KL
        }
        if (!FL(yO) || null !== EO && (Number.isNaN(EO) || EO < 0)) return KL;
        const LO = null === EO || EO > DL ? -1 : Math.floor(EO),
          zO = this.queries().craft(kO, yO, LO);
        let nO = KL;
        const dO = zO === wO.$c ? null : this.extras();
        if (dO) {
          const [OO, yO, EO] = dO;
          nO = {
            Pd: OO,
            Gn: yO === wO.Hb ? null : yO,
            amountAddedToSlot: EO
          }
        }
        return this.settle(zO), nO
      }
      salvage(OO, yO, EO) {
        let kO;
        try {
          kO = this.deps.tables.getItemId(yO)
        } catch {
          return !1
        }
        return FL(OO) && Number.isInteger(EO) && this.settle(this.queries().salvage(OO, kO, Math.max(Math.min(EO, DL), -DL)))
      }
      craftingView(OO, yO, EO) {
        var kO;
        if (this.stopped) return null;
        const {
          api: LO,
          onError: zO
        } = this.deps, nO = OO ? RL.encode(OO) : null;
        if (null !== nO) {
          if (nO.length > 1024) return zO(new Error(`The crafting station ${OO}'s name is over 1024 bytes`)), null;
          const yO = LO.memoryView(Uint8Array, LO.scratch(), nO.length, "crafting_view's station");
          if (!yO) return null;
          yO.set(nO)
        }
        const dO = FL(yO) && FL(EO),
          BO = LO.queries.craftingView(null !== (kO = null === nO || void 0 === nO ? void 0 : nO.length) && void 0 !== kO ? kO : 0, dO ? yO : 0, dO ? EO : 0);
        return BO < wO.db.BYTES ? (LO.reportCorruption(`crafting_view's answer of ${BO} bytes`), null) : LO.memoryData(LO.scratch(), BO, 1, "crafting_view's answer")
      }
      queries() {
        var OO, yO;
        return !1 === (null === (OO = (yO = this.deps).beforeOp) || void 0 === OO ? void 0 : OO.call(yO)) ? (this.stopped = !0, cL) : this.deps.api.queries
      }
      extras() {
        const {
          api: OO
        } = this.deps;
        return OO.memoryView(Uint32Array, OO.scratch(), 3, "a sync query's extra words")
      }
      settle(OO) {
        if (OO === wO.Xc)(0, Sk.b)();
        else if (OO !== wO.$c) {
          const yO = this.deps.cmd();
          yO && function(OO, yO, EO) {
            return (0, Sk.b)(), (0, wO.pg)(OO, yO, EO)
          }(yO, 0, OO) || this.deps.onError(new Error(`Sync op ${OO}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), OO !== wO.$c
      }
    }
    const ZL = 1 / .6,
      vL = [0, 1, 0],
      JL = [0, 0, 0],
      pL = new Uint8Array(0),
      mL = 1.2 * pE.i.eV,
      jL = new TextEncoder,
      sL = [0, 0, 0],
      oL = [0, 0, 0],
      iL = new Map;

    function lL(OO) {
      let yO = iL.get(OO);
      return yO || (iL.size >= 64 && iL.clear(), yO = jL.encode(`{"emitRate":${OO}}`), iL.set(OO, yO)), yO
    }

    function TL(OO) {
      return Number.isFinite(OO) && OO > 0 ? OO : 0
    }

    function uL(OO, yO) {
      for (let EO = 0; EO < 3; EO++) {
        const kO = Math.abs(yO[EO]);
        sL[EO] = OO[EO] - kO, oL[EO] = 2 * kO
      }
      return Number.isFinite(sL[0] + sL[1] + sL[2] + oL[0] + oL[1] + oL[2])
    }

    function qL(OO, yO) {
      return "pos1" === OO || "pos2" === OO ? void 0 : yO
    }

    function xL(OO, yO, EO) {
      return OO.length > wO.yd.MaxOpts ? (EO(new Error(`${yO}'s particle opts are over ${wO.yd.MaxOpts} bytes of JSON`)), null) : OO
    }
    const NL = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class IL {
      constructor(OO) {
        this.deps = OO, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(OO, yO) {
        var EO;
        const kO = this.sink(),
          LO = null !== (EO = yO.half) && void 0 !== EO ? EO : JL;
        if (!kO || this.live >= wO.yd.MaxLiveKeys || this.nextKey > wO.yd.MaxKey || !uL(yO.pos, LO)) return NL;
        const zO = this.nextKey,
          nO = xL(function(OO) {
            var yO, EO, kO;
            const LO = JSON.stringify({
              texture: "string" === typeof OO.texture ? OO.texture : "smokePuff",
              capacity: OO.capacity,
              minLifeTime: OO.minLifeTime,
              maxLifeTime: OO.maxLifeTime,
              minSize: OO.minSize,
              maxSize: OO.maxSize,
              minEmitPower: OO.minEmitPower,
              maxEmitPower: OO.maxEmitPower,
              emitRate: TL(OO.emitRate),
              gravity: null !== (yO = OO.gravity) && void 0 !== yO ? yO : JL,
              dir1: null !== (EO = OO.dir1) && void 0 !== EO ? EO : vL,
              dir2: null !== (kO = OO.dir2) && void 0 !== kO ? kO : vL,
              colorGradients: OO.colorGradients,
              blendMode: OO.blendMode
            });
            return jL.encode(LO)
          }(OO), "createParticles", this.deps.onError),
          dO = OO.isLocal ? wO.yd.Local : 0;
        return nO && (0, wO.if)(kO, 0, zO, 0, wO.yd.PresetNone, dO, sL, oL, nO) ? (this.nextKey++, this.live++, this.started = !0, new YL(this, this.session, zO, OO, LO)) : NL
      }
      playEffect(OO) {
        const yO = this.sink(),
          {
            pos1: EO,
            pos2: kO
          } = OO;
        if (!yO || !EO || !kO) return;
        for (let zO = 0; zO < 3; zO++) sL[zO] = Math.min(EO[zO], kO[zO]), oL[zO] = Math.abs(kO[zO] - EO[zO]);
        if (!Number.isFinite(sL[0] + sL[1] + sL[2] + oL[0] + oL[1] + oL[2])) return;
        const LO = xL(jL.encode(JSON.stringify(OO, qL)), "playParticleEffect", this.deps.onError);
        LO && (0, wO.ef)(yO, 0, 0, wO.yd.PresetNone, wO.yd.HasBox, 0, sL, oL, LO)
      }
      burstPreset(OO, yO, EO) {
        const kO = this.sink(),
          LO = Math.min(Math.floor(EO), wO.yd.MaxBurst);
        if (!kO || !Object.hasOwn(wO.ac, OO) || !(LO > 0)) return;
        const zO = mL;
        for (let nO = 0; nO < 3; nO++) sL[nO] = yO[nO] - zO / 2, oL[nO] = zO;
        Number.isFinite(sL[0] + sL[1] + sL[2]) && (0, wO.ef)(kO, 0, 0, wO.ac[OO], wO.yd.HasBox, LO, sL, oL, pL)
      }
      sessionEnded() {
        this.session++;
        const OO = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !OO || (0, wO.mf)(OO, 0)
      }
      isSession(OO) {
        return OO === this.session
      }
      sinkFor(OO) {
        return this.isSession(OO) ? this.deps.cmd() : null
      }
      stop(OO, yO) {
        const EO = this.sinkFor(OO);
        EO && (0, wO.pf)(EO, 0, yO) && this.live--
      }
    }
    class YL {
      constructor(OO, yO, EO, kO, LO) {
        this.owner = OO, this.session = yO, this.key = EO, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(LO[0]), Math.abs(LO[1]), Math.abs(LO[2])], this.rate = TL(kO.emitRate), this.emitted = this.rate > 0;
        const zO = kO.maxLifeTime * ZL * 1e3 + 250;
        this.stopDelayMs = zO >= 0 ? Math.min(zO, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(OO, yO) {
        const EO = this.sink();
        if (EO) {
          if (yO)
            for (let OO = 0; OO < 3; OO++) this.half[OO] = Math.abs(yO[OO]);
          uL(OO, this.half) && (0, wO.rf)(EO, 0, this.key, wO.yd.HasBox, sL, oL, pL)
        }
      }
      setEmitRate(OO) {
        const yO = this.sink(),
          EO = TL(OO);
        yO && EO !== this.rate && (0, wO.rf)(yO, 0, this.key, 0, JL, JL, lL(EO)) && (this.rate = EO, this.emitted ||= EO > 0)
      }
      emit(OO) {
        const yO = this.sink(),
          EO = Math.min(Math.floor(OO), wO.yd.MaxBurst);
        yO && EO > 0 && (0, wO.ef)(yO, 0, this.key, wO.yd.PresetNone, 0, EO, JL, JL, pL) && (this.emitted = !0)
      }
      emitPoints(OO, yO, EO) {
        const kO = this.sink(),
          LO = Math.min(Math.floor(EO), wO.yd.MaxPoints, Math.floor(yO.length / 4));
        if (!kO || !(LO > 0) || !Number.isFinite(OO[0] + OO[1] + OO[2])) return;
        const zO = new Uint8Array(yO.buffer, yO.byteOffset, LO * wO.yd.PointBytes);
        (0, wO.hf)(kO, 0, this.key, LO, OO, zO) && (this.emitted = !0)
      }
      setDirections(OO, yO) {
        const EO = this.sink();
        if (!EO || !Number.isFinite(OO[0] + OO[1] + OO[2] + yO[0] + yO[1] + yO[2])) return;
        const kO = jL.encode(JSON.stringify({
          dir1: [OO[0], OO[1], OO[2]],
          dir2: [yO[0], yO[1], yO[2]]
        }));
        (0, wO.rf)(EO, 0, this.key, 0, JL, JL, kO)
      }
      stop() {
        const OO = this.sink();
        this.stopped = !0, OO && (this.emitted ? (this.rate > 0 && (0, wO.rf)(OO, 0, this.key, 0, JL, JL, lL(0)), setTimeout((() => {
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
    const XL = ak.r,
      aL = new TextDecoder;

    function CL(OO, yO) {
      const {
        serverIds: EO,
        kinds: kO
      } = OO;
      let LO = 0;
      for (let zO = 0; zO < EO.length; zO++) {
        const OO = EO[zO];
        if (OO !== wO.Qc && !FO(kO[zO])) {
          if (LO === yO.length) {
            const OO = new Int32Array(Math.max(64, 2 * LO));
            OO.set(yO), yO = OO
          }
          yO[LO++] = OO
        }
      }
      return {
        ids: yO,
        count: LO
      }
    }

    function PL(OO, yO) {
      return OO.length >= yO ? OO : new Int32Array(Math.max(yO, 2 * OO.length))
    }

    function rL(OO, yO, EO, kO) {
      for (let LO = 0; LO < EO; LO += 4096) {
        const zO = Math.min(4096, EO - LO),
          nO = OO.memoryView(Int32Array, OO.scratch(), zO, "entity_info_batch's ids");
        if (!nO) return !1;
        nO.set(yO.subarray(LO, LO + zO));
        const dO = OO.queries.entityInfoBatch(zO),
          BO = 4294967295 === dO ? null : OO.memoryData(OO.scratch(), dO, 4, "entity_info_batch's records");
        if (!BO) return !1;
        for (let OO = 0; OO + wO.Ob.BYTES <= dO;) {
          const yO = wO.Ob.len(BO, OO);
          kO(wO.Ob.serverId(BO, OO), WL(BO, OO, yO)), OO += wO.Ob.BYTES + (0, tO.Ge)(yO)
        }
      }
      return !0
    }

    function WL(OO, yO, EO) {
      var kO, LO, zO;
      const nO = wO.Ob.kind(OO, yO),
        dO = 0 === nO ? null : fO(nO);
      if (null === dO) return null;
      const BO = wO.Ob.variation(OO, yO),
        HO = wO.Ob.pose(OO, yO),
        QO = wO.Ob.meta(OO, yO),
        hO = wO.Ob.mesh(OO, yO),
        VO = 0 !== (wO.Ob.flags(OO, yO) & wO.Kb.HasOpts),
        tO = XL[dO];
      return Object.freeze({
        type: dO,
        variation: BO === wO.Uc ? void 0 : null !== (kO = null !== (LO = null === tO || void 0 === tO ? void 0 : tO[BO]) && void 0 !== LO ? LO : null === tO || void 0 === tO ? void 0 : tO[0]) && void 0 !== kO ? kO : "default",
        pose: HO === wO.gc ? void 0 : null !== (zO = wO.Cb[HO]) && void 0 !== zO ? zO : wO.Cb[0],
        metaInfo: QO === wO.gc ? void 0 : wO.Ic[QO],
        meshKind: hO === wO.gc ? void 0 : wO.Gc[hO],
        meshOpts: VO ? aL.decode(new Uint8Array(OO.buffer, OO.byteOffset + yO + wO.Ob.BYTES, EO)) : void 0
      })
    }
    const AL = 1,
      eL = 2;
    class SL {
      constructor(OO) {
        this.deps = OO, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(OO, yO) {
        this.wanted = yO ? this.wanted | OO : this.wanted & ~OO;
        const EO = 0 !== this.wanted;
        if (EO === this.held) return;
        const kO = this.deps.cmd();
        null !== kO ? (0, wO.ug)(kO, 0, EO ? 1 : 0) ? (this.held = EO, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class ML {
      constructor(OO) {
        this.deps = OO, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(OO) {
        var yO;
        return this.complete || this.fill(), null !== (yO = this.entries.get("string" === typeof OO ? OO : String(OO))) && void 0 !== yO ? yO : null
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
            api: yO
          } = this.deps;
          let EO = 0;
          const kO = this.ids = PL(this.ids, OO);
          for (let LO = 0; LO < OO; LO++) {
            const OO = this.pending[LO],
              zO = yO.indexById.get(OO);
            void 0 === zO || FO(yO.kinds[zO]) ? this.entries.delete(String(OO)) : kO[EO++] = OO
          }
          EO > 0 && !this.batch(kO, EO) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(AL, !1)
      }
      fill() {
        const {
          api: OO
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: OO
          } = this.deps, yO = OO.on;
          OO.want(AL, !0), !yO && OO.on && (this.refill = this.midFrame)
        }
        const {
          ids: yO,
          count: EO
        } = CL(OO, this.ids);
        this.ids = yO, EO > 0 && !this.batch(yO, EO) && (this.refill = !0)
      }
      batch(OO, yO) {
        return rL(this.deps.api, OO, yO, ((OO, yO) => {
          null === yO ? this.entries.delete(String(OO)) : this.entries.set(String(OO), yO)
        }))
      }
    }
    var Oz = EO(7271);

    function yz(OO) {
      if ("message" !== OO.type || OO.Rd !== Oz.vc.NewClientOptions || OO.payloadKind !== tO.sc.Msgpack) return null;
      const yO = (0, KE.b)(OO.payload);
      if (null === yO || "object" !== typeof yO || Array.isArray(yO)) throw new Error("NewClientOptions whose body isn't an object of options");
      return yO
    }
    var Ez = EO(709),
      kz = EO(41421);

    function Lz(OO, yO, EO, LO, zO, nO, BO) {
      var HO, QO, hO;
      switch (OO) {
        case wO.Yd.ToggleMenu: {
          const OO = wO.C[yO];
          kO.c.toggleDialog("inventory", null !== OO && void 0 !== OO ? OO : null);
          break
        }
        case wO.Yd.EditBoard:
          dO.l.Bh("EditBoard", {
            pos: 0 === yO ? null : EO
          });
          break;
        case wO.Yd.EditCodeBlock:
        case wO.Yd.ViewCodeBlock:
          dO.l.Bh("EditCodeBlock", {
            pos: EO,
            canChangePos: OO === wO.Yd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case wO.Yd.EditCustomLobbyBlock:
          dO.l.Bh("EditCustomLobbyBlock", {
            pos: EO
          });
          break;
        case wO.Yd.OpenIronChest:
          dO.l.Bh("OpenIronChest", {
            pos: EO
          });
          break;
        case wO.Yd.EditNameTag:
          dO.l.Bh("EditNameTag", null !== (HO = null === (QO = zO.held()) || void 0 === QO || null === (hO = QO.attributes.customAttributes) || void 0 === hO ? void 0 : hO.text) && void 0 !== HO ? HO : "");
          break;
        case wO.Yd.EditBook: {
          var VO, tO, bO;
          const OO = null === (VO = zO.held()) || void 0 === VO ? void 0 : VO.attributes;
          dO.l.Bh("EditBook", {
            pages: (0, Ez.P)(null === OO || void 0 === OO || null === (tO = OO.customAttributes) || void 0 === tO ? void 0 : tO.pages),
            title: null !== (bO = null === OO || void 0 === OO ? void 0 : OO.customDisplayName) && void 0 !== bO ? bO : "Title",
            isPublished: !(null === OO || void 0 === OO || !OO.customDescription)
          });
          break
        }
        case wO.Yd.CantChangeBlock:
          ! function(OO, yO) {
            const EO = yO.getClientOption("cantChangeError"),
              kO = yO.getClientOption(OO ? "cantBuildError" : "cantBreakError"),
              LO = OO ? EO : kO;
            (yO.getClientOption("canChange") || LO || "You cannot modify this block" !== EO) && dO.l.Bh("showBottomMessage", {
              message: kO || EO,
              type: "Error"
            })
          }(1 === yO, nO);
          break;
        case wO.Yd.MiddleBarStart:
          dO.l.Bh("middleScreenBarInitiate", {
            duration: LO,
            ny: 1 === EO[0],
            horizBarRemOffset: yO
          });
          break;
        case wO.Yd.MiddleBarStop:
          dO.l.Bh("middleScreenBarRemove");
          break;
        case wO.Yd.Hitmarker:
          dO.l.Bh("localGunHitmarker", {
            YO: 1 === yO
          });
          break;
        case wO.Yd.ShotsLeft:
          dO.l.Bh("localPlayerNewShotsLeft", LO);
          break;
        case wO.Yd.AimingOverlay:
          dO.l.Bh("aimingOverlay", 3 === (3 & yO) ? "sniper" : "none");
          break;
        case wO.Yd.BottomMessage:
          dO.l.Bh("showBottomMessage", JSON.parse(BO()));
          break;
        case wO.Yd.Crosshair:
          zO.inaccuracy = (0, cE.e)(LO), (0, kz.d)().crosshairAccuracy(zO.inaccuracy);
          break;
        case wO.Yd.ChargeStage:
          break;
        case wO.Yd.EmoteWheelClose:
          dO.l.Bh("requestEmoteWheelClose");
          break;
        case wO.Yd.BlockMined:
          dO.l.Bh("localBlockMined");
          break;
        default:
          throw new gO.b(`UiEvent of no kind: what ${OO}`)
      }
    }
    var zz = EO(44149),
      nz = EO(38079),
      dz = EO(2477),
      Bz = EO(41478),
      Hz = EO(38100),
      Qz = EO(7253);
    const hz = 10,
      Vz = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      tz = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      gz = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function wz(OO, yO) {
      let EO, kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zO = () => (EO = (0, dz.p)(EO, yO()), EO);
      return {
        current: zO,
        watch(yO) {
          const EO = () => {
              yO(zO())
            },
            nO = [OO.watch(EO)];
          return null !== kO && nO.push((0, dz.q)((OO => {
            OO.some(kO) && EO()
          }))), null !== LO && nO.push(LO(EO)), () => {
            for (const OO of nO) OO()
          }
        }
      }
    }

    function bz(OO) {
      return OO && {
        name: OO.name,
        amount: OO.amount,
        attributes: OO.attributes
      }
    }
    const Dz = new WeakMap;

    function Uz(OO) {
      let yO = Dz.get(OO);
      return void 0 === yO && (yO = (0, Hz.creativeItemIds)().map((yO => ({
        name: OO.nameOfId(yO),
        amount: OO.isStackableId(yO) ? 1 : null,
        attributes: (0, zz.e)("Gun" === (0, Hz.itemTypeOf)(yO) ? {
          type: "Gun",
          clipSize: (0, Hz.clipSizeOf)(yO)
        } : void 0)
      }))), Dz.set(OO, yO)), yO
    }

    function Rz(OO, yO, EO, kO) {
      const LO = yO => (OO.flush(kO), yO),
        zO = EO => {
          var kO, LO, zO, nO, dO, BO, HO;
          const QO = OO.slot(EO);
          if (!QO) return null;
          const {
            rootName: hO,
            metaStr: VO
          } = yO.getMetaInfo(QO.name);
          return {
            name: QO.name,
            amount: QO.amount,
            attributes: QO.attributes,
            instance: OO.instance(EO),
            displayName: null !== (kO = QO.attributes.customDisplayName) && void 0 !== kO ? kO : yO.getDisplayName(hO),
            requiresAmmo: "RequiresAmmo" === VO,
            clipSize: null !== (LO = null !== (zO = null === (nO = QO.attributes.customAttributes) || void 0 === nO || null === (dO = nO.gunStats) || void 0 === dO ? void 0 : dO.clipSize) && void 0 !== zO ? zO : null === (BO = yO.getGunStats(hO)) || void 0 === BO ? void 0 : BO.clipSize) && void 0 !== LO ? LO : null === (HO = QO.typeObj) || void 0 === HO ? void 0 : HO.clipSize
          }
        },
        nO = function(OO, yO) {
          let EO = null,
            kO = {
              focus: null,
              recipes: [],
              detail: null
            },
            LO = -1;
          const zO = new Set;
          return {
            read() {
              var zO, nO;
              if (null === EO) return null !== kO.focus && (kO = {
                ...kO,
                focus: null
              }), kO;
              if (kO.focus === EO && LO === OO.changes) return kO;
              if (LO = OO.changes, 0 === OO.length) return kO = {
                focus: EO,
                recipes: [],
                detail: null
              }, kO;
              let dO = 0;
              if (null !== EO.recipe) try {
                dO = yO.getItemId(EO.recipe.name)
              } catch {}
              const BO = OO.craftingView(EO.station, dO, null !== (zO = null === (nO = EO.recipe) || void 0 === nO ? void 0 : nO.Cd) && void 0 !== zO ? zO : 0);
              return kO = null === BO ? {
                focus: EO,
                recipes: [],
                detail: null
              } : function(OO, yO, EO) {
                let kO = wO.db.BYTES;
                const LO = [];
                for (let QO = wO.db.recipes(OO, 0); QO > 0; QO--) {
                  const EO = wO.Y.flags(OO, kO),
                    zO = {
                      name: yO.nameOfId(wO.Y.item(OO, kO)),
                      Cd: wO.Y.recipe(OO, kO),
                      requires: [],
                      produces: wO.Y.produces(OO, kO),
                      haveIngredients: 0 !== (EO & wO.W.HaveIngredients),
                      listed: 0 !== (EO & wO.W.Listed)
                    };
                  let nO = wO.Y.requires(OO, kO);
                  for (kO += wO.Y.BYTES; nO > 0; nO--) {
                    const EO = wO.Z.items(OO, kO);
                    zO.requires.push({
                      items: Fz(OO, kO + wO.Z.BYTES, EO, yO),
                      amt: wO.Z.amount(OO, kO)
                    }), kO += wO.Z.BYTES + 2 * EO
                  }
                  LO.push(zO)
                }
                const zO = wO.db.flags(OO, 0);
                if (null === EO.recipe || 0 === (zO & wO.bb.Detail)) return {
                  focus: EO,
                  recipes: LO,
                  detail: null
                };
                const nO = {},
                  dO = {};
                for (let QO = wO.db.ingredients(OO, 0); QO > 0; QO--) {
                  const EO = wO.V.item(OO, kO),
                    LO = wO.V.from(OO, kO),
                    zO = wO.V.amount(OO, kO);
                  kO += wO.V.BYTES;
                  const BO = LO === wO.z ? null : Fz(OO, kO, LO, yO);
                  if (null !== BO && (kO += 2 * LO), 0 === EO) continue;
                  const HO = yO.nameOfId(EO);
                  nO[HO] = zO, null !== BO && (dO[HO] = BO)
                }
                const {
                  name: BO,
                  Cd: HO
                } = EO.recipe;
                return {
                  focus: EO,
                  recipes: LO,
                  detail: {
                    name: BO,
                    Cd: HO,
                    craftAllTimes: wO.db.craftAllTimes(OO, 0),
                    roomForOne: 0 !== (zO & wO.bb.RoomForOne),
                    resultStackable: Boolean(yO.getItemStat(BO, "stackable")),
                    amounts: nO,
                    ingredientsCraftedFrom: dO
                  }
                }
              }(BO, yO, EO), kO
            },
            setFocus(OO) {
              EO = OO;
              for (const yO of [...zO]) yO()
            },
            watchFocus: OO => (zO.add(OO), () => {
              zO.delete(OO)
            })
          }
        }(OO, yO);
      return {
        states: {
          inventory: wz(OO, (() => {
            const EO = OO.length;
            if (0 === EO) return Vz;
            const kO = [];
            for (let yO = 0; yO < wO.kd; yO++) kO.push(bz(OO.slot(yO)));
            const LO = OO.slotIcon,
              zO = kO[OO.selectedSlot];
            0 !== LO && zO && (kO[OO.selectedSlot] = {
              ...zO,
              icon: yO.nameOfId(LO)
            });
            const nO = !0 === yO.getClientOption("creative");
            let dO = [],
              BO = null;
            if (EO > wO.kd) {
              for (let yO = wO.kd; yO < EO; yO++) dO.push(bz(OO.slot(yO)));
              BO = {
                type: null,
                pos: [...OO.KE],
                numSlots: EO - wO.kd,
                ironChest: null
              }
            } else nO && (dO = Uz(yO));
            return {
              player: kO,
              chestOrCreative: dO,
              chest: BO,
              creative: nO,
              selectedSlot: OO.selectedSlot,
              freeSlots: OO.freeSlots()
            }
          }), (0, dz.k)("creative")),
          hotbar: wz(OO, (() => {
            if (0 === OO.length) return tz;
            const yO = [];
            for (let OO = 0; OO < hz; OO++) yO.push(zO(OO));
            return {
              items: yO,
              ammo: OO.amountOf("Ammo"),
              selectedSlot: OO.selectedSlot
            }
          }), (0, dz.h)("DisplayName", "GunStats")),
          crafting: wz(OO, nO.read, null, nO.watchFocus),
          heldItemAim: wz(OO, (() => {
            var kO;
            if (!EO()) return gz;
            const LO = null === (kO = OO.held()) || void 0 === kO ? void 0 : kO.typeObj,
              zO = "Gun" === (null === LO || void 0 === LO ? void 0 : LO.type),
              nO = void 0 !== LO && void 0 !== yO.getItemStat(LO.name, "dashImpulse");
            return {
              gun: zO,
              aimable: zO || !0 === (null === LO || void 0 === LO ? void 0 : LO.showsAimingUi),
              chargeName: "Chargeable" === (null === LO || void 0 === LO ? void 0 : LO.type) ? LO.name : null,
              dashName: nO ? LO.name : null
            }
          }), null, (OO => function(OO, yO) {
            let EO = OO();
            return (0, Qz.C)((() => {
              const kO = OO();
              kO !== EO && (EO = kO, yO(kO))
            }))
          }(EO, OO)))
        },
        events: {
          hotbarSlotRequested: (0, dz.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, dz.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, dz.d)("numkeyPressed"),
          inventoryDropRequested: (0, dz.d)("DropInvenItem"),
          chestToggled: (0, dz.d)("chestToggleFromServer"),
          chestRefreshed: (0, dz.d)("chestRefreshedFromServer", cz),
          inventorySynced: (0, dz.d)("syncedInvenFromServer", cz),
          enchantingTableOpened: (0, dz.d)("enchantingTable", (OO => {
            let {
              position: EO,
              bn: kO
            } = OO;
            return {
              position: [...EO],
              blockName: yO.getMetaInfo(kO).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(yO) {
            OO.selectSlot(yO), OO.flush(kO)
          },
          removeInventoryItem(yO) {
            let {
              slot: EO,
              amount: kO,
              drop: zO
            } = yO;
            return LO(OO.remove(EO, kO, zO))
          },
          swapInventorySlots(yO) {
            let {
              a: EO,
              b: kO
            } = yO;
            return LO(OO.swap(EO, kO))
          },
          moveInventoryItem(yO) {
            let {
              from: EO,
              to: kO,
              amount: zO
            } = yO;
            return LO(OO.move(EO, kO, zO))
          },
          quickMoveInventoryItem(yO) {
            let {
              slot: EO,
              start: kO,
              end: zO,
              amount: nO
            } = yO;
            return LO(OO.quickMove(EO, kO, zO, nO))
          },
          closeChest() {
            OO.closeChest(), OO.flush(kO), dO.l.Bh("chestClosedByPlayer")
          },
          focusCrafting(OO) {
            nO.setFocus(OO)
          },
          craftRecipe(yO) {
            let {
              name: EO,
              Cd: kO,
              times: zO
            } = yO;
            return LO(OO.craft(EO, kO, zO))
          },
          salvageItem(yO) {
            let {
              slot: EO,
              name: kO,
              amount: zO
            } = yO;
            return LO(OO.salvage(EO, kO, zO))
          },
          enchantItem(yO) {
            let {
              slot: EO,
              level: kO,
              tablePos: LO
            } = yO;
            OO.enchant(EO, kO, LO)
          }
        },
        queries: {
          enchantingOffer(EO) {
            let {
              slot: kO,
              blockName: LO
            } = EO;
            return function(OO, yO, EO, kO) {
              const LO = OO.slot(EO);
              if (!LO || !yO.getClientOption("canCraft") || !(0, nz.l)(kO) || (0, nz.j)(LO.attributes)) return Kz;
              const zO = (0, Hz.enchantmentPerksOf)(yO.getItemId(LO.name));
              if (0 === zO.length) return Kz;
              const nO = [];
              for (let dO = 0; dO < Bz.f; dO++) {
                const {
                  commonProb: OO,
                  uncommonProb: yO,
                  rareProb: EO,
                  epicProb: LO,
                  legendaryProb: zO,
                  level: BO
                } = (0, nz.c)(kO, dO);
                nO.push({
                  level: BO,
                  odds: [OO, yO, EO, LO, zO].map((OO => 100 * OO))
                })
              }
              return {
                perks: [...zO],
                options: nO
              }
            }(OO, yO, kO, LO)
          }
        }
      }
    }
    const Kz = Object.freeze({
      perks: [],
      options: []
    });

    function cz() {
      return null
    }

    function Fz(OO, yO, EO, kO) {
      const LO = [];
      for (let zO = 0; zO < EO; zO++) {
        const EO = OO.getUint16(yO + 2 * zO, !0);
        0 !== EO && LO.push(kO.nameOfId(EO))
      }
      return LO
    }
    class fz {
      constructor(OO) {
        this.api = OO, this.positions = new Map, this.targeted = {
          BX: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          bt: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(OO) {
        let yO = this.positions.get(OO);
        return yO || (this.api.checkValid(OO) || this.api.isLocal(OO) ? (yO = [NaN, NaN, NaN], this.api.readPosition(OO, yO), this.positions.set(OO, yO), yO) : null)
      }
      pY() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [yO, EO] of this.positions) this.api.readPosition(yO, EO) || this.api.checkValid(yO) || this.api.isLocal(yO) || this.positions.delete(yO);
        const OO = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (wO.r.playerFlags(OO, 0) & wO.zd.Breaking) && wO.r.breakingProgress(OO, 0) >= 0, this.isBreaking)
          for (let yO = 0; yO < 3; yO++) this.breaking[yO] = wO.r.breakingPos(OO, 0, yO)
      }
      refreshTarget() {
        const OO = this.api.apiView,
          yO = wO.r.targetBlockId(OO, 0);
        if (this.hasTarget = yO !== wO.Sc, this.hasTarget) {
          const EO = this.targeted;
          EO.BX = yO;
          for (let yO = 0; yO < 3; yO++) EO.position[yO] = wO.r.targetBlock(OO, 0, yO), EO.normal[yO] = wO.r.targetNormal(OO, 0, yO), EO.bt[yO] = wO.r.targetAdjacent(OO, 0, yO)
        }
      }
      despawned(OO) {
        const yO = this.positions.get(OO);
        yO && !this.api.isLocal(OO) && (yO.fill(NaN), this.positions.delete(OO))
      }
    }
    var Gz = EO(42842),
      Zz = EO(42822),
      vz = EO(41004),
      Jz = EO(37571);
    const pz = 1,
      mz = 2;
    class jz {
      constructor() {
        this.game = new Jz.e, this.client = new Jz.e, this.held = 0, this.movesFly = null
      }
      setGame(OO) {
        if (null === OO || "object" !== typeof OO) return !1;
        const {
          key: yO,
          value: EO
        } = OO;
        return "string" === typeof yO && (this.game.setBooleanType(yO, Boolean(EO)), !0)
      }
      setClient(OO, yO) {
        this.client.setBooleanType(OO, yO)
      }
      clearGame() {
        this.game = new Jz.e, this.movesFly = null
      }
      setMovesFly(OO) {
        this.movesFly = OO
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? pz : 0) | (this.client._getTotalBooleanVal() ? mz : 0)
      }
      write(OO) {
        const yO = this.perms(),
          {
            movesFly: EO
          } = this;
        if (yO === this.held && null === EO) return !0;
        let kO = wO.Rb.Keep;
        return null !== EO && (kO = EO ? wO.Rb.On : wO.Rb.Off), !(!OO || !(0, wO.we)(OO, 0, kO, yO, EO ? 1 : 0)) && (this.held = yO, this.movesFly = null, !0)
      }
    }
    var sz = EO(43038);
    class oz {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = OO, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: BO.e,
          get y() {
            return yO()
          }
        }
      }
      get hasView() {
        const OO = this.api.apiView,
          yO = wO.r.viewProj;
        return 0 !== yO(OO, 0, 3) || 0 !== yO(OO, 0, 7) || 0 !== yO(OO, 0, 11) || 0 !== yO(OO, 0, 15)
      }
      get cameraPosition() {
        const OO = this.api.apiView,
          {
            eye: yO
          } = this;
        for (let EO = 0; EO < 3; EO++) yO[EO] = wO.r.eye(OO, 0, EO);
        return yO
      }
      get cameraDirection() {
        const OO = this.api.apiView,
          yO = wO.r.viewProj,
          EO = yO(OO, 0, 3),
          kO = yO(OO, 0, 7),
          LO = yO(OO, 0, 11),
          zO = Math.hypot(EO, kO, LO),
          {
            forward: nO
          } = this;
        return zO > 0 && (nO[0] = EO / zO, nO[1] = kO / zO, nO[2] = LO / zO), nO
      }
      get cameraHeading() {
        return wO.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return wO.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return wO.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return wO.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(OO) {
        return this.screenPos(OO, !0)
      }
      screenPos(OO, yO) {
        this.clip(OO, yO);
        const {
          clipX: EO,
          clipY: kO,
          clipW: LO
        } = this;
        if (LO > 0) {
          const OO = EO / LO * 50,
            yO = -kO / LO * 50;
          return Math.abs(OO) <= this.screenBandPct.x && Math.abs(yO) <= this.screenBandPct.y ? {
            x: 50 + OO,
            y: 50 + yO
          } : this.clampToBand(OO, yO)
        }
        const zO = this.cameraPosition,
          nO = Math.hypot(OO[0] - zO[0], OO[1] - zO[1], OO[2] - zO[2]),
          dO = this.api.apiView,
          BO = wO.r.viewProj,
          HO = nO > 0 ? EO / nO : 0,
          QO = nO > 0 ? -kO / nO : 0,
          hO = Math.hypot(BO(dO, 0, 1), BO(dO, 0, 5), BO(dO, 0, 9)),
          VO = HO / Math.hypot(BO(dO, 0, 0), BO(dO, 0, 4), BO(dO, 0, 8)),
          tO = QO / hO,
          gO = !(Math.abs(VO) >= .001 || Math.abs(tO) >= .001);
        return this.clampToBand(HO, gO ? -(hO || 1) : QO)
      }
      projectDirectionToScreenPos(OO) {
        if (!this.hasView) return;
        const yO = this.cameraPosition,
          EO = this.along;
        for (let kO = 0; kO < 3; kO++) EO[kO] = yO[kO] + 10 * OO[kO];
        return this.screenPos(EO, !1)
      }
      projectWorldPosToViewport(OO) {
        this.clip(OO, !0);
        const {
          clipX: yO,
          clipY: EO,
          clipW: kO
        } = this;
        return kO > 0 ? {
          x: 50 + yO / kO * 50,
          y: 50 - EO / kO * 50
        } : null
      }
      clip(OO, yO) {
        yO && (0, sz.e)();
        const EO = this.api.apiView,
          kO = OO[0] - wO.r.origin(EO, 0, 0),
          LO = OO[1] - wO.r.origin(EO, 0, 1),
          zO = OO[2] - wO.r.origin(EO, 0, 2),
          nO = wO.r.viewProj;
        this.clipX = nO(EO, 0, 0) * kO + nO(EO, 0, 4) * LO + nO(EO, 0, 8) * zO + nO(EO, 0, 12), this.clipY = nO(EO, 0, 1) * kO + nO(EO, 0, 5) * LO + nO(EO, 0, 9) * zO + nO(EO, 0, 13), this.clipW = nO(EO, 0, 3) * kO + nO(EO, 0, 7) * LO + nO(EO, 0, 11) * zO + nO(EO, 0, 15)
      }
      clampToBand(OO, yO) {
        return (0, BO.h)(OO, yO, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var iz = EO(7279);
    const lz = new TextEncoder,
      Tz = new Uint8Array(wO.I * wO.G);
    class uz {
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
        const yO = new Uint8Array(wO.I),
          EO = new Uint8Array(wO.I);
        let kO = 0,
          LO = 0;
        for (const {
            id: zO,
            keycode: nO
          }
          of this.buttons) {
          if (kO === wO.I) break;
          const {
            read: OO,
            written: dO
          } = lz.encodeInto(zO, Tz.subarray(LO, LO + wO.G));
          if (OO < zO.length) continue;
          const BO = iz.k[nO];
          yO[kO] = "number" === typeof BO ? BO : 0, EO[kO] = dO, kO++, LO += dO
        }
        this.held = (0, wO.ge)(OO, 0, kO, yO, EO, Tz.subarray(0, LO))
      }
    }

    function qz(OO, yO, EO) {
      const kO = lz.encode(yO);
      return kO.length <= wO.G && function(OO, yO, EO, kO) {
        return (0, Sk.b)(), (0, wO.tf)(OO, yO, EO, kO)
      }(OO, 0, EO ? 1 : 0, kO)
    }
    const xz = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Nz = new TextDecoder,
      Iz = new TextEncoder,
      Yz = new Uint8Array(0),
      Xz = [0, 0, 0],
      az = {
        off: wO.Cd.Off,
        key: wO.Cd.Key,
        touch: wO.Cd.Touch
      };
    class Cz {
      constructor(OO) {
        var yO;
        this.options = OO, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new uz, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = JO.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new jz, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Dh = OO => {
          if ((0, gO.h)(OO)) throw OO;
          this.onError(OO)
        }, this.api = OO.api, this.tables = OO.tables, this.onError = null !== (yO = OO.onError) && void 0 !== yO ? yO : OO => {
          console.error("Error in client game callback", OO)
        }, this.renderFrame = new oz(this.api, OO.screenBandY), this.live = new fz(this.api), this.chunks = new aE(this.api.memory, (() => this.api.apiView)), this.items = new GL({
          api: this.api,
          tables: OO.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: OO.beforeOp
        });
        const EO = () => this.stopped() ? null : this.cmd,
          kO = () => this.sessionLive;
        this.entityInfoWatch = new SL({
          cmd: EO,
          onError: this.onError
        }), this.entityInfo = new ML({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: kO
        }), this.particles = new IL({
          cmd: EO,
          isSessionLive: kO,
          onError: this.onError
        }), this.clientApi = new wL({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: OO.tables,
          cmd: EO,
          sendCmd: () => this.sendCmd(),
          isSessionLive: kO,
          beforeWrite: () => {
            var yO;
            if (this.stopped()) return !1;
            const EO = this.generation;
            return !1 !== (null === (yO = OO.beforeWrite) || void 0 === yO ? void 0 : yO.call(OO)) && EO === this.generation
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
        }), this.scriptedCamera = new JE({
          api: this.api,
          reportError: yO => {
            var EO;
            this.Dh(yO), null === (EO = OO.reportCameraFault) || void 0 === EO || EO.call(OO, yO)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: OO.cameraScreen,
          showFacing: OO.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Rz(this.items, this.tables, (() => this.localPlayerAlive()), this.Dh), this.itemSources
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
        const yO = this.sessionLive ? this.sendCmd() : null;
        return null !== yO && (EO = yO, kO = 0, LO = OO[0], zO = OO[1], nO = OO[2], (0, Sk.b)(), (0, wO.ne)(EO, kO, LO, zO, nO));
        var EO, kO, LO, zO, nO
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(OO) {
        const yO = this.liveCmd();
        return null === yO ? (this.pendingZoom = OO, !1) : (this.pendingZoom = null, (0, wO.lg)(yO, 0, OO, 1))
      }
      fT(OO) {
        const yO = this.stopped() ? null : this.cmd;
        return null !== yO && (0, wO.dg)(yO, 0, OO ? 1 : 0)
      }
      respawn() {
        const OO = this.sessionLive ? this.sendCmd() : null;
        return null !== OO && (yO = OO, EO = 0, (0, Sk.b)(), (0, wO.Ef)(yO, EO));
        var yO, EO
      }
      bindCustomButtonKeys(OO) {
        this.customButtons.set(OO)
      }
      pressCustomButton(OO, yO) {
        const EO = this.sessionLive ? this.sendCmd() : null;
        return null !== EO && qz(EO, OO, yO)
      }
      padMove(OO, yO, EO, kO, LO, zO) {
        const nO = this.liveCmd();
        return null !== nO && (0, wO.df)(nO, 0, OO, yO, EO, kO, LO, zO)
      }
      thirdPersonFor(OO) {
        const yO = this.liveCmd();
        return null !== yO && (0, wO.sg)(yO, 0, null !== OO && void 0 !== OO ? OO : 1 / 0)
      }
      send(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== kO && Mk(kO, EO ? tO.Ad : 0, OO, (0, KE.e)(yO))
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
        const yO = () => OO.isStopped;
        this.stopped = yO, this.cmd = OO.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const EO = this.api.apiView;
        this.overflowGen = wO.r.eventOverflowGen(EO, 0), this.resyncOwed = 0 !== wO.r.eventOverflowMask(EO, 0), OO.setGameHost(this), OO.setEventWalker((OO => {
          this.api.walk(OO, this, yO)
        }))
      }
      watchPromptPick(OO) {
        this.promptWatch = OO, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Pz(wO.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? wO.lc.None : wO.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : wO.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === OO || OO >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, OO, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(OO) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(OO)
      }
      netEvent(OO) {
        "connection" === OO.type ? OO.phase === tO.C.Activated && OO.conn !== this.activeConn && OO.conn > this.closedThrough ? (this.endSession(), this.activeConn = OO.conn, this.endGameGrants(), this.dropGameCamera()) : OO.phase !== tO.C.Left && OO.phase !== tO.C.Closed || OO.conn !== this.activeConn ? OO.phase === tO.C.Resumed && 0 !== this.activeConn && OO.conn > this.closedThrough && (this.activeConn = OO.conn) : this.closeGame() : OO.conn === this.activeConn && 0 !== OO.conn && (OO.Rd === Zz.u ? this.gunHit(OO.payload) : OO.Rd === Oz.vc.EditItemCraftingRecipes || OO.Rd === Zz.Y ? this.items.touch() : (this.serverOptions(OO), this.gameMessage(OO)));
        const yO = this.options.onNetEvent;
        yO && this.guard((() => {
          yO(OO)
        }))
      }
      serverOptions(OO) {
        const yO = this.options.serverOptions,
          EO = yO ? this.decoded(yz, OO) : null;
        if (yO && EO) {
          this.guard((() => {
            yO.applyNewClientOptions(EO)
          }));
          const OO = EO.holdThirdPerson;
          void 0 !== OO && (this.thirdPersonWanted = OO, this.writeOwedThirdPerson())
        }
      }
      gameMessage(OO) {
        let yO = null;
        try {
          yO = function(OO) {
            if ("message" !== OO.type || OO.Rd !== Oz.vc.GameCodeMessage || OO.payloadKind !== tO.sc.Msgpack) return null;
            const yO = (0, KE.b)(OO.payload);
            if (null === yO || "object" !== typeof yO || "string" !== typeof yO.messageType) throw new Error("GameCodeMessage without a messageType");
            return yO
          }(OO)
        } catch (EO) {
          this.sessionLive && this.onError(EO)
        }
        if (yO) {
          const {
            messageType: OO,
            data: EO
          } = yO;
          if ((0, mO.g)(OO)) return void this.guard((() => {
            (0, mO.d)(OO, EO)
          }));
          "freeCamPerms" === OO && this.freeCam.setGame(EO) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (yO => {
            yO.onReceivedMessageFromServer(OO, EO)
          }))
        }
      }
      decoded(OO, yO) {
        try {
          return OO(yO)
        } catch (EO) {
          return this.onError(EO), null
        }
      }
      setClientFreeCameraGrant(OO, yO) {
        this.freeCam.setClient(OO, yO), this.writeFreeCam()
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
        const yO = this.highlight;
        this.highlightOwed = null === yO ? !(0, wO.Me)(OO, 0, Xz, Xz, 0) : !(0, wO.Me)(OO, 0, yO.pos, yO.normal, 1)
      }
      localPlayerBound(OO) {
        var yO, EO;
        if (0 === this.activeConn || this.sessionLive && OO === this.boundId) return;
        const kO = this.sessionLive;
        let LO, nO, dO, BO;
        this.endSession(), kO && this.restartGameCamera();
        try {
          var HO;
          this.session = null;
          const OO = this.options.sessionInfo(this.activeConn);
          if (this.session = OO, !OO) return;
          LO = OO.gameNameWithVariation, nO = null !== (HO = (0, zO.Ab)(LO)) && void 0 !== HO ? HO : void 0, dO = (0, pO.n)(OO.lobbyName), BO = (0, pO.E)(OO.lobbyName)
        } catch (RO) {
          return void this.onError(RO)
        }
        const QO = {
          localPlayerId: String(OO)
        };
        let hO = {},
          VO = [];
        try {
          var tO, gO;
          hO = null !== (tO = null === (gO = this.options.gameFactory((0, zO.Cb)(LO))) || void 0 === gO ? void 0 : gO(BO, dO, nO, QO)) && void 0 !== tO ? tO : {}
        } catch (RO) {
          this.Dh(RO)
        }
        try {
          var wO, bO;
          VO = function(OO, yO) {
            return Object.values({
              ...OO,
              ...yO
            }).filter((OO => null !== OO))
          }(null === (wO = (bO = this.options).defaultPlugins) || void 0 === wO ? void 0 : wO.call(bO, BO, dO, nO, QO), hO.plugins)
        } catch (RO) {
          this.Dh(RO)
        }
        const DO = [hO, ...VO];
        this.owners = DO, this.tickers = DO.filter((OO => void 0 !== OO.xh)), this.renderers = DO.filter((OO => void 0 !== OO.onAfterRender)), this.receivers = DO.filter((OO => void 0 !== OO.onReceivedMessageFromServer)), this.writeAltVeto(DO), this.writeHooks(DO), this.writePublicLobby(BO), this.writeLocalDbId(null !== (yO = null === (EO = this.session) || void 0 === EO ? void 0 : EO.playerDbId) && void 0 !== yO ? yO : null), this.boundId = OO, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(DO, (OO => {
          var yO;
          null === (yO = OO.onCreate) || void 0 === yO || yO.call(OO, this.clientApi)
        }));
        const UO = this.generation;
        setTimeout((() => {
          UO === this.generation && !0 === this.tables.getClientOption("creative") && Uz(this.tables)
        }), 0)
      }
      chunkSlot(OO, yO, EO, kO, LO, zO) {
        this.chunks.apply(OO, yO, EO, kO, LO, zO)
      }
      entityAdded(OO) {
        var yO;
        this.entityInfo.stale(OO), null === (yO = this.options.replayEntities) || void 0 === yO || yO.entityAdded(OO)
      }
      entityInfoChanged(OO) {
        var yO;
        this.entityInfo.stale(OO), null === (yO = this.options.replayEntities) || void 0 === yO || yO.entityInfoChanged(OO)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const OO = performance.now();
          this.round(this.tickers, rz), (0, Qz.b)(performance.now() - OO)
        }
      }
      afterWalk(OO) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const yO = this.options.replayEntities;
        yO && this.guard((() => {
          this.entityInfoWatch.want(eL, yO.wantsWatch), yO.flush(this.entityInfoWatch.on)
        }));
        const EO = this.api.apiView,
          kO = wO.r.frameMs(EO, 0);
        vz.q.frame(kO, wO.r.heading(EO, 0), wO.r.pitch(EO, 0), vz.j[OO]);
        const LO = (0, Qz.l)(OO, kO);
        if (null !== LO) {
          const OO = this.renderFrame;
          this.guard((() => {
            (0, kz.d)().turnDamageIndicators(OO.cameraHeading), (0, kz.d)().turnSoundCues(OO.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(LO)
          })), this.round(this.renderers, (yO => {
            yO.onAfterRender(LO, OO)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== LO)
        } catch (nO) {
          this.Dh(nO)
        }
        this.showZoom(), this.items.flush(this.Dh), this.writePromptWatch(), this.writeCustomButtons();
        const zO = this.ticks;
        this.ticks = 0, (0, Qz.j)(zO, OO, LO, this.Dh)
      }
      entityRemoved(OO) {
        this.live.despawned(OO), this.entityInfo.removed(OO)
      }
      ackEventOverflow() {
        const OO = this.api.apiView,
          yO = wO.r.eventOverflowGen(OO, 0),
          EO = yO - this.overflowGen >>> 0;
        if (0 === EO && !this.resyncOwed) return;
        this.overflowGen = yO;
        const kO = wO.r.eventOverflowMask(OO, 0),
          LO = this.cmd;
        0 === kO || null === LO || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, wO.ue)(LO, 0, kO);
        const zO = this.options.onEventOverflow;
        0 !== EO && zO && this.guard((() => {
          zO(kO, EO)
        }))
      }
      gameCall(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        if (OO === wO.ec.Director) try {
          return this.scriptedCamera.call(yO, EO, kO, LO, zO, nO)
        } catch (HO) {
          return this.Dh(HO), wO.gb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return OO === wO.ec.AltVeto ? wO.i.Allow : 0;
        try {
          return this.callGames(OO, yO, EO, kO, LO, zO, nO, dO)
        } catch (HO) {
          throw (0, gO.h)(HO) && (this.fault = HO), HO
        }
      }
      takeFault() {
        const OO = this.fault;
        return this.fault = void 0, OO
      }
      callGames(OO, yO, EO, kO, LO, zO, nO, dO) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: BO
        } = this.options, HO = String(this.boundId);
        switch (OO) {
          case wO.ec.AltVeto:
          case wO.ec.AltAction: {
            const dO = 0 !== nO,
              [QO, hO, VO] = dO ? [yO, EO, kO] : [void 0, void 0, void 0],
              tO = dO ? BO.nameOfId(LO) : "Air",
              gO = Pz(zO);
            if (OO === wO.ec.AltAction) return this.first((OO => {
              var yO;
              return null === (yO = OO.onPlayerAltAction) || void 0 === yO ? void 0 : yO.call(OO, HO, QO, hO, VO, tO, gO)
            })), 0;
            const bO = this.first((OO => {
              var yO;
              return null === (yO = OO.onPlayerAttemptAltAction) || void 0 === yO ? void 0 : yO.call(OO, HO, QO, hO, VO, tO, gO)
            }));
            return "preventAction" === bO ? wO.i.Prevent : "preventPlacement" === bO ? wO.i.PreventPlacement : wO.i.Allow
          }
          case wO.ec.Click: {
            const OO = dO,
              QO = 0 !== (OO & wO.Q.Alt),
              hO = 0 !== (OO & wO.Q.HasPos),
              VO = hO ? BO.nameOfId(LO) : "Air",
              [tO, gO, bO] = hO ? [yO, EO, kO] : [null, null, null],
              DO = Pz(zO),
              UO = 0 !== (OO & wO.Q.Up),
              RO = Pz(nO);
            if (0 === (OO & wO.Q.AttackOnly) && this.first((OO => {
                var yO, EO;
                return UO ? null === (yO = OO.onPlayerClickUp) || void 0 === yO ? void 0 : yO.call(OO, HO, QO, tO, gO, bO, VO, DO) : null === (EO = OO.onPlayerClick) || void 0 === EO ? void 0 : EO.call(OO, HO, QO, tO, gO, bO, VO, DO)
              })), !UO && !QO && null !== RO) {
              const OO = this.clientApi.getPositionView(RO),
                yO = OO ? [OO[0], OO[1], OO[2]] : [0, 0, 0];
              this.first((OO => {
                var EO;
                return null === (EO = OO.onPlayerAttackEntity) || void 0 === EO ? void 0 : EO.call(OO, HO, RO, yO)
              }))
            }
            return 0
          }
          case wO.ec.ChangeBlock: {
            const OO = BO.nameOfId(LO),
              nO = BO.nameOfId(zO);
            return this.first((LO => {
              var zO;
              return null === (zO = LO.onPlayerChangeBlock) || void 0 === zO ? void 0 : zO.call(LO, HO, yO, EO, kO, OO, nO)
            })), 0
          }
          case wO.ec.DropItem: {
            const OO = BO.nameOfId(yO);
            return this.first((yO => {
              var LO;
              return null === (LO = yO.onPlayerDropItem) || void 0 === LO ? void 0 : LO.call(yO, HO, OO, EO, kO)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${OO}`)), 0
        }
      }
      changeBlockFail(OO, yO, EO, kO, LO, zO, nO) {
        const dO = LO === wO.Lc ? null : Nz.decode(this.api.eventBytes(zO, Math.min(LO, nO)));
        this.failures.push({
          EO: [OO, yO, EO],
          kO: kO,
          LO: dO
        })
      }
      changeBlockFailEnd() {
        const OO = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (yO => {
          var EO;
          null === (EO = yO.onChangeBlockFail) || void 0 === EO || EO.call(yO, OO)
        })), this.Bh("blockChangeRefused", null), this.Bh("EditBoard", {
          pos: null
        }), this.Bh("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(OO, yO, EO, kO, LO, zO) {
        OO === wO.pc.ChestOpened ? this.items.chestOpened(EO, kO, LO) : OO !== wO.pc.Synced && OO !== wO.pc.ChestClosed && OO !== wO.pc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(OO, yO, EO, kO) {
            switch (OO) {
              case wO.pc.Synced:
                dO.l.Bh("syncedInvenFromServer");
                break;
              case wO.pc.ChestOpened:
              case wO.pc.ChestClosed:
                dO.l.Bh("chestToggleFromServer", OO === wO.pc.ChestOpened, !0);
                break;
              case wO.pc.ChestRefreshed:
                dO.l.Bh("chestRefreshedFromServer");
                break;
              case wO.pc.EnchantingTable:
                dO.l.Bh("enchantingTable", {
                  bn: kO,
                  position: EO
                });
                break;
              case wO.pc.HotbarRequest:
                dO.l.Bh("setSelectedInventorySlotI", yO, !0);
                break;
              case wO.pc.Scrolled:
                dO.l.Bh("ScrollInventorySlot", yO);
                break;
              case wO.pc.NumberKey:
                dO.l.Bh("numkeyPressed", yO + 1);
                break;
              case wO.pc.DropRequested:
                dO.l.Bh("DropInvenItem", 0 !== yO);
                break;
              default:
                throw new gO.b(`InventoryEvent of no kind: what ${OO}`)
            }
          }(OO, yO, [EO, kO, LO], zO)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(OO, yO, EO, kO) {
        this.Bh("shotPlayer", {
          playerId: String(OO),
          damage: yO,
          wasCrit: 0 !== kO,
          distance: EO
        })
      }
      localHurt(OO, yO, EO) {
        if (0 === (EO & tO.Rb.Watched)) this.Bh("closeShopOnDamaged", null);
        else if (!(0, sO.f)()) return;
        this.guard((() => {
          dO.l.Bh("damagedByOtherPlayer", {
            FL: null,
            direction: Number.isNaN(yO) ? null : yO,
            jy: OO
          })
        }))
      }
      attackHit(OO, yO, EO, kO, LO) {
        this.guard((() => {
          dO.l.Bh("yourAttackHit", {
            YO: kO,
            screenPos: this.renderFrame.projectDirectionToScreenPos([OO, yO, EO]),
            hitSelf: LO
          })
        }))
      }
      physicsType(OO) {
        this.localPhysicsType = OO, this.Bh("PlayerPhysicsTypeUpdate", OO)
      }
      vehicleEffect(OO, yO, EO, kO, LO) {
        this.guard((() => {
          OO === tO.Qd.UPDATE ? (0, oO.d)(yO, {
            icon: EO,
            level: kO,
            displayName: null,
            durationMs: LO
          }) : jO.e.remove(yO)
        }))
      }
      zoomChanged(OO) {
        this.zoom = OO, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Bh("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Bh("showBottomMessage", xz)
      }
      showZoom() {
        const OO = this.scriptedCamera.holdsView();
        !this.zoomUnshown || OO && this.zoomHeld || (this.zoomUnshown = !1, this.Bh("cameraZoomSet", this.zoom)), this.zoomHeld = OO
      }
      gunHit(OO) {
        this.guard((() => {
          const {
            FL: yO,
            fL: EO
          } = (0, Gz.b)(Zz.u, OO);
          dO.l.Bh("damagedByOtherPlayer", {
            FL: yO,
            direction: EO
          })
        }))
      }
      uiEvent(OO, yO, EO, kO, LO, zO, nO, dO) {
        this.guard((() => {
          Lz(OO, yO, [EO, kO, LO], zO, this.items, this.options.tables, (() => Nz.decode(this.api.eventBytes(nO, dO))))
        }))
      }
      writeAltVeto(OO) {
        const yO = this.cmd;
        if (!yO) return;
        let EO;
        try {
          EO = function(OO, yO) {
            const EO = new Set;
            let kO = !1;
            for (const LO of OO)
              if (LO.onPlayerAttemptAltAction) {
                if (kO = !0, !LO.altVetoBlocks) return {
                  mode: wO._d.All,
                  roots: []
                };
                for (const OO of LO.altVetoBlocks) EO.add(yO.getMetaInfo(OO).rootId)
              } return kO ? EO.size > wO.Dc ? {
              mode: wO._d.All,
              roots: []
            } : {
              mode: wO._d.Filter,
              roots: [...EO]
            } : {
              mode: wO._d.Off,
              roots: []
            }
          }(OO, this.options.tables)
        } catch (LO) {
          this.onError(LO), EO = {
            mode: wO._d.All,
            roots: []
          }
        }
        if (EO.mode === wO._d.Off && !this.vetoSet) return;
        const kO = new Uint8Array(new Uint32Array(EO.roots).buffer);
        (0, wO.Mf)(yO, 0, EO.mode, EO.roots.length, kO) ? this.vetoSet = EO.mode !== wO._d.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(OO) {
        const yO = this.cmd;
        if (!yO) return;
        const EO = function(OO) {
          let yO = 0;
          for (const EO of OO) EO.onPlayerAltAction && (yO |= 1 << wO.ec.AltAction), (EO.onPlayerClick || EO.onPlayerClickUp || EO.onPlayerAttackEntity) && (yO |= 1 << wO.ec.Click), EO.onPlayerChangeBlock && (yO |= 1 << wO.ec.ChangeBlock), EO.onPlayerDropItem && (yO |= 1 << wO.ec.DropItem);
          return yO
        }(OO);
        (0 !== EO || this.hooksSet) && ((0, wO.Wf)(yO, 0, EO) ? this.hooksSet = 0 !== EO : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const OO = this.cmd;
        OO && !this.stopped() && this.customButtons.write(OO)
      }
      writePromptWatch() {
        const OO = this.cmd,
          yO = this.promptWatch;
        yO !== this.promptWatchSent && OO && !this.stopped() && (0, wO.xg)(OO, 0, az[yO]) && (this.promptWatchSent = yO)
      }
      writePublicLobby(OO) {
        const yO = this.cmd;
        yO && OO !== this.writtenPublicLobby && ((0, wO.hg)(yO, 0, OO ? 1 : 0) ? this.writtenPublicLobby = OO : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(OO) {
        const yO = this.cmd;
        yO && ((0, wO.Zf)(yO, 0, null === OO ? 0 : 1, null === OO ? Yz : Iz.encode(OO)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(OO) {
        const yO = this.generation;
        for (const kO of this.owners) {
          if (yO !== this.generation) break;
          try {
            const yO = OO(kO);
            if (void 0 !== yO) return yO
          } catch (EO) {
            this.Dh(EO)
          }
        }
      }
      Bh(OO, yO) {
        this.guard((() => {
          dO.l.Bh(OO, yO)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (OO) {
          this.Dh(OO)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (OO) {
          this.Dh(OO)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = JO.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const OO = this.owners;
        let yO;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (kO) {
          yO = kO
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (kO) {
          yO ??= kO
        }
        this.round(OO, Wz, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (kO) {
          yO ??= kO
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (kO) {
          yO ??= kO
        }
        const EO = this.options.onSessionEnd;
        if (EO) try {
          EO()
        } catch (kO) {
          this.onError(kO)
        }
        void 0 !== yO && this.Dh(yO)
      }
      round(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = this.generation;
        for (const zO of OO) {
          if (kO !== this.generation) break;
          try {
            yO(zO)
          } catch (LO) {
            EO ? this.onError(LO) : this.Dh(LO)
          }
        }
      }
      guard(OO) {
        try {
          OO()
        } catch (yO) {
          this.Dh(yO)
        }
      }
    }

    function Pz(OO) {
      return OO === wO.Nc ? null : String(OO)
    }

    function rz(OO) {
      OO.xh(tO.Kd)
    }

    function Wz(OO) {
      var yO;
      null === (yO = OO.onClose) || void 0 === yO || yO.call(OO)
    }

    function Az(OO, yO) {
      OO.watch((() => {
        const EO = function(OO) {
          const yO = [],
            EO = Math.min(hz, OO.length);
          for (let LO = 0; LO < EO; LO++) {
            var kO;
            const EO = null === (kO = OO.slot(LO)) || void 0 === kO ? void 0 : kO.typeObj,
              zO = EO ? (0, Hz.gunTypeOf)(EO.id) : void 0;
            void 0 !== zO && yO.push(tk[zO])
          }
          return yO
        }(OO);
        EO.length > 0 && (yO.preload(EO.flatMap((OO => mk(OO)))), yO.preload(mk(gk)))
      }))
    }
    const ez = "lavaEnter",
      Sz = "lavaExit",
      Mz = [ez, Sz];
    const On = [...Mz, ...Kk.g];
    var yn = EO(37510),
      En = EO(7338),
      kn = EO(12277),
      Ln = EO(37535);

    function zn(OO) {
      const yO = (0, yn.countDecodesAs)(new En.Howl({
          src: [...(0, kn.x)(OO).src],
          pool: 15,
          preload: !1
        }), "sound"),
        EO = yO.load.bind(yO);
      return yO.load = () => (yO._preload = !0, (0, Ln.g)(OO), EO()), yO
    }

    function nn(OO, yO, EO) {
      const kO = OO.listener;
      if (kO.positionX) dn(kO.positionX, yO, EO, 0), dn(kO.positionY, yO, EO, 1), dn(kO.positionZ, yO, EO, 2), dn(kO.forwardX, yO, EO, 3), dn(kO.forwardY, yO, EO, 4), dn(kO.forwardZ, yO, EO, 5), dn(kO.upX, yO, EO, 6), dn(kO.upY, yO, EO, 7), dn(kO.upZ, yO, EO, 8);
      else {
        let OO = !1;
        for (let kO = 0; kO < 9; kO++) OO ||= yO[kO] !== EO[kO];
        OO && (kO.setPosition(yO[0], yO[1], yO[2]), kO.setOrientation(yO[3], yO[4], yO[5], yO[6], yO[7], yO[8]), EO.set(yO))
      }
    }

    function dn(OO, yO, EO, kO) {
      yO[kO] !== EO[kO] && (OO.value = yO[kO], EO[kO] = yO[kO])
    }
    class Bn {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(OO) {
        this.pose.set(OO);
        const yO = En.Howler.ctx;
        return !!yO && (yO !== this.watchedCtx && (this.watchedCtx = yO, this.written.fill(Number.NaN), yO.addEventListener("statechange", (() => {
          "running" === yO.state && nn(yO, this.pose, this.written)
        }))), "running" === yO.state && nn(yO, OO, this.written), !0)
      }
      muffle(OO) {
        (0, Bk.f)(OO)
      }
      muffleSound(OO, yO, EO) {
        (0, dk.b)(OO, yO, EO)
      }
    }
    var Hn = EO(41225);
    class Qn {
      constructor(OO) {
        this.screen = OO, this.hidesHud = !1
      }
      show(OO, yO) {
        this.screen.setFade(OO.colour, OO.alpha), this.screen.setLetterbox(!0 === yO.letterbox, OO.alpha < 1), this.setHudHidden(!0 === yO.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(OO) {
        this.hidesHud !== OO && (this.hidesHud = OO, AE.e.set({
          isUiHiddenByCamera: OO
        }))
      }
    }
    let hn = null,
      Vn = null;

    function tn() {
      return null === hn && (hn = document.createElement("div"), hn.className = "WasmCameraLayer", hn.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(hn)), hn
    }

    function gn() {
      return Vn ??= new Qn(new Hn.f(tn)), Vn
    }

    function wn() {
      var OO;
      null === (OO = Vn) || void 0 === OO || OO.clear(), bn(null)
    }

    function bn(OO) {
      AE.e.get("scriptedCameraFacing") !== OO && AE.e.set({
        scriptedCameraFacing: OO
      })
    }
    var Dn = EO(12428),
      Un = EO(12338),
      Rn = EO(42875),
      Kn = EO(43217),
      cn = EO(5807);
    const Fn = Object.entries(wO.dc).reduce(((OO, yO) => {
      let [EO, kO] = yO;
      return OO[kO] = EO, OO
    }), []);

    function fn(OO, yO) {
      var EO;
      return 0 !== ((null !== (EO = OO.itemFlags[yO]) && void 0 !== EO ? EO : 0) & wO.tc.Stackable)
    }
    const Gn = /^(0|[1-9][0-9]*)$/,
      Zn = {
        displayName: (OO, yO) => (0, Hz.displayNameOf)(yO),
        description: (OO, yO) => (0, Hz.descriptionOf)(yO),
        type: (OO, yO) => (0, Hz.itemTypeOf)(yO),
        clipSize: (OO, yO) => (0, Hz.clipSizeOf)(yO),
        armourReduction: (OO, yO) => (0, Hz.armourReductionOf)(yO),
        dashImpulse: (OO, yO) => (0, Hz.dashImpulseOf)(yO),
        scopeType: (OO, yO) => (0, Hz.scopeTypeOf)(yO),
        stackable: fn,
        harvestType: (OO, yO) => Fn[OO.blockHarvestTypes[yO]],
        harvestLevel: (OO, yO) => {
          const EO = OO.blockHarvestLevels[yO];
          return EO === wO.vc ? void 0 : EO
        },
        harvests: (OO, yO) => {
          var EO;
          const kO = null !== (EO = OO.itemHarvests[yO]) && void 0 !== EO ? EO : 0;
          return 0 !== kO ? Fn[kO] : void 0 === (0, Hz.harvestsNullLevelOf)(yO) ? void 0 : null
        },
        level: (OO, yO) => {
          var EO, kO;
          const LO = null !== (EO = OO.itemLevels[yO]) && void 0 !== EO ? EO : wO.vc;
          return LO !== wO.vc ? LO : null !== (kO = (0, Hz.harvestsNullLevelOf)(yO)) && void 0 !== kO ? kO : void 0
        }
      };

    function vn(OO, yO, EO) {
      return pn(new Uint8Array(Math.floor(OO.length / yO)), OO, yO, EO)
    }

    function Jn(OO, yO, EO) {
      return pn(new Uint16Array(Math.floor(OO.length / yO)), OO, yO, EO)
    }

    function pn(OO, yO, EO, kO) {
      const LO = new DataView(yO.buffer, yO.byteOffset, yO.byteLength);
      for (let zO = 0; zO < OO.length; zO++) OO[zO] = kO(LO, zO * EO);
      return OO
    }
    class mn {
      constructor(OO, yO) {
        this.options = yO, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = OO => {
          const yO = this.idOf(OO);
          if (void 0 === yO) throw new Error(`No item is named ${OO}, an item's root`);
          return yO
        };
        const EO = yO => {
            const EO = yO();
            return new Uint8Array(OO.memory().buffer, OO.scratch(), EO).slice()
          },
          kO = (new TextDecoder).decode(EO((() => OO.queries.itemNames()))).split("\n"),
          LO = EO((() => OO.queries.blockProps())),
          zO = EO((() => OO.queries.itemProps()));
        this.props = {
          blockFlags: vn(LO, wO.v.BYTES, wO.v.flags),
          blockHarvestTypes: vn(LO, wO.v.BYTES, wO.v.harvestType),
          blockHarvestLevels: vn(LO, wO.v.BYTES, wO.v.harvestLevel),
          blockAttachedTops: Jn(LO, wO.v.BYTES, wO.v.attachedTop),
          itemFlags: vn(zO, wO.uc.BYTES, wO.uc.flags),
          itemHarvests: vn(zO, wO.uc.BYTES, wO.uc.harvests),
          itemLevels: vn(zO, wO.uc.BYTES, wO.uc.level)
        }, (0, cn.i)(Object.freeze(kO)), (0, Kn.f)()
      }
      idOf(OO) {
        if ("number" === typeof OO) return void 0 === (0, cn.d)(OO) ? void 0 : OO;
        const yO = (0, cn.b)(OO);
        return void 0 === yO && Gn.test(OO) ? void 0 === (0, cn.d)(+OO) ? void 0 : +OO : yO
      }
      getMetaInfo(OO) {
        if (!OO || OO === Dn.e) return Dn.h;
        const yO = this.idOf(OO);
        if (void 0 === yO) throw new Error(`Item ${OO} not found in registry`);
        return this.metaOf(yO)
      }
      blockRootId(OO) {
        return 0 !== OO && void 0 !== (0, cn.d)(OO) ? this.metaOf(OO).rootId : OO
      }
      metaOf(OO) {
        return this.metas[OO] ??= (0, Un.o)((0, cn.d)(OO), OO, this.rootIdOf, (0, Hz.rootMetaDescOf)(OO))
      }
      getItemId(OO) {
        if (!OO || OO === Dn.e) return 0;
        const yO = this.idOf(OO);
        if (void 0 === yO) throw new Error(`Invalid block name. You sent ${OO}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return yO
      }
      getItemName(OO) {
        if (!OO || OO === Dn.e) return Dn.e;
        const yO = this.idOf(OO);
        if (void 0 === yO) throw new Error(`Item ${OO} not found in registry`);
        return (0, cn.d)(yO)
      }
      blockNameToBlockId(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (OO === Dn.e) return 0;
        let EO = this.idOf(OO);
        if (void 0 === EO || !this.isBlockId(EO)) {
          const yO = OO.indexOf("|"),
            kO = yO > 0 ? (0, cn.b)(OO.slice(0, yO)) : void 0;
          EO = void 0 !== kO && this.isBlockId(kO) && (0, Hz.rootMetaDescOf)(kO) === OO ? kO : void 0
        }
        if (void 0 !== EO) return EO;
        if (!yO) throw new Error(`Invalid block name. You sent ${OO}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(OO) {
        return OO > 0 && OO < this.props.blockFlags.length
      }
      nameOfId(OO) {
        return 0 !== OO && (0, cn.d)(OO) || Dn.e
      }
      itemType(OO) {
        const yO = OO ? this.idOf(OO) : void 0;
        if (!yO) return null;
        let EO = this.types.get(yO);
        return void 0 === EO && (EO = Object.freeze({
          id: yO,
          name: (0, cn.d)(yO),
          meta: this.getMetaInfo(yO),
          stackable: fn(this.props, yO),
          type: (0, Hz.itemTypeNameOf)(yO),
          clipSize: (0, Hz.clipSizeOf)(yO),
          scopeType: (0, Hz.scopeTypeOf)(yO),
          showsAimingUi: (0, Hz.showsAimingUi)(yO)
        }), this.types.set(yO, EO)), EO
      }
      getItemStat(OO, yO) {
        if (Rn.e.has(yO)) {
          const EO = "minChargeStateToUse" === yO ? this.getMetaInfo(OO).rootName : this.getItemName(OO),
            kO = this.options.get((0, Rn.i)(EO, yO));
          if (null !== kO && void 0 !== kO) return kO
        }
        return this.defaultStat(OO, yO, this.statOf(yO))
      }
      getDisplayName(OO) {
        return this.getItemStat(OO, "displayName")
      }
      getDefaultItemStat(OO, yO) {
        return this.defaultStat(OO, yO, this.statOf(yO))
      }
      statOf(OO) {
        const yO = Zn[OO];
        return void 0 === yO && function(OO, yO) {
          throw new Error(`ClientApi.${OO} is not available yet in the wasm client (${yO})`)
        }(`getItemStat("${OO}")`, `a table of the stat: the wasm client answers ${Object.keys(Zn).join(", ")}`), yO
      }
      defaultStat(OO, yO, EO) {
        const kO = this.idOf(OO),
          LO = void 0 === kO ? void 0 : EO(this.props, kO);
        return null !== LO && void 0 !== LO || "displayName" !== yO ? LO : this.getItemName(OO)
      }
      getClientOption(OO) {
        return this.options.get(OO)
      }
      getGunStats(OO) {
        return this.getClientOption(`${OO}GunStats`)
      }
      watchClientOption(OO, yO) {
        return this.options.subscribe(OO, yO)
      }
      isSolidBlockId(OO) {
        var yO;
        return 0 !== ((null !== (yO = this.props.blockFlags[OO]) && void 0 !== yO ? yO : 0) & wO.t.Solid)
      }
      isStackableId(OO) {
        return fn(this.props, OO)
      }
      isFluidBlockId(OO) {
        var yO;
        return 0 !== ((null !== (yO = this.props.blockFlags[OO]) && void 0 !== yO ? yO : 0) & wO.t.Fluid)
      }
      canPlaceOverBlockId(OO) {
        var yO;
        return 0 !== ((null !== (yO = this.props.blockFlags[OO]) && void 0 !== yO ? yO : 0) & wO.t.PlaceOver)
      }
      attachedTopOf(OO) {
        var yO;
        return null !== (yO = this.props.blockAttachedTops[OO]) && void 0 !== yO ? yO : 0
      }
      isDroplessBlockId(OO) {
        return (0, Hz.dropsNothing)(OO)
      }
    }

    function jn(OO, yO) {
      const EO = new Map;
      return (kO, LO) => {
        const zO = yO.idOf(kO),
          nO = void 0 === zO ? null : (kO => {
            let LO = EO.get(kO);
            if (void 0 === LO) {
              const zO = OO.queries.salvageRecipe(kO),
                nO = new DataView(OO.memory().buffer, OO.scratch(), zO),
                dO = [];
              for (let OO = 0; OO + wO.Od.BYTES <= zO; OO += wO.Od.BYTES) dO.push(Object.freeze({
                item: yO.nameOfId(wO.Od.item(nO, OO)),
                amt: wO.Od.amount(nO, OO)
              }));
              LO = 0 === dO.length ? null : Object.freeze(dO), EO.set(kO, LO)
            }
            return LO
          })(zO);
        if (null === nO || void 0 === LO) return nO;
        const dO = LO <= 0 ? 1 : LO;
        return nO.map((OO => {
          let {
            item: yO,
            amt: EO
          } = OO;
          return {
            item: yO,
            amt: EO * dO
          }
        }))
      }
    }
    var sn = EO(40759),
      Tn = EO(38027),
      un = EO(38398),
      qn = EO(11939),
      xn = EO(41137),
      Nn = EO(41804),
      In = EO(53999);
    const Yn = -1,
      Xn = new Uint8Array(0),
      an = new TextEncoder;

    function Cn(OO) {
      if (null === OO) return null;
      const yO = an.encode(OO);
      return yO.byteLength < tO.Qc ? yO : yO.subarray(0, tO.Qc - 1)
    }
    class Pn {
      constructor(OO) {
        this.deps = OO, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Yn, this.keyframesSettled = !1, this.reloadFrom = Yn
      }
      reloadKeyframes() {
        var OO, yO;
        this.keyframesVersion = Yn, this.reloadFrom = null !== (OO = null === (yO = this.view()) || void 0 === yO ? void 0 : yO.version) && void 0 !== OO ? OO : Yn
      }
      setPlayback(OO) {
        const yO = 1 === this.deps.core.ByO(OO);
        return yO && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Yn, this.reloadFrom = Yn), yO
      }
      async open(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kO = await this.deps.replay.open(OO, yO, EO);
        return "opening" === kO && (this.reloadKeyframes(), this.deps.recorder.prefetch()), kO
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(OO)), yO)
      }
      setSpeed(OO) {
        this.deps.replay.setSpeed(OO)
      }
      setCameraMode(OO) {
        this.deps.replay.setCameraMode(In.d.indexOf(OO))
      }
      view() {
        var OO;
        const yO = wO.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === yO) return this.lastView = null, null;
        const EO = new DataView(this.deps.buffer(), yO, wO.Fd.BYTES),
          kO = wO.Fd.version(EO, 0),
          LO = this.lastView;
        if (null !== LO && LO.version === kO) return LO;
        const zO = wO.Fd.markIn(EO, 0),
          nO = {
            version: kO,
            state: wO.Fd.state(EO, 0),
            cameraMode: null !== (OO = In.d[wO.Fd.cameraMode(EO, 0)]) && void 0 !== OO ? OO : "recording",
            xh: wO.Fd.xh(EO, 0),
            totalTicks: wO.Fd.totalTicks(EO, 0),
            speed: wO.Fd.speed(EO, 0),
            mark: zO === wO.Dd ? null : {
              inTick: zO,
              outTick: wO.Fd.markOut(EO, 0)
            },
            editVersion: wO.Fd.editVersion(EO, 0)
          };
        return this.lastView = nO, nO
      }
      keyframes() {
        const OO = this.view();
        if (null === OO) return [];
        OO.version !== this.reloadFrom && (this.reloadFrom = Yn);
        const yO = this.reloadFrom === Yn && OO.state !== tO.sd.Cropping && OO.state !== tO.sd.None,
          EO = yO ? OO.editVersion : OO.version;
        if (EO === this.keyframesVersion && yO === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: kO
        } = this.deps, LO = kO.XOO(), zO = kO.YV(), nO = [];
        if (0 !== zO && LO > 0) {
          const OO = new DataView(this.deps.buffer(), zO, LO * tO.Bc);
          for (let yO = 0; yO < LO; yO++) {
            const EO = yO * tO.Bc,
              kO = yO => OO.getFloat64(EO + yO, !0);
            nO.push({
              xh: OO.getUint32(EO + tO.Mc, !0),
              position: [kO(tO.Ic), kO(tO.Ic + 8), kO(tO.Ic + 16)],
              direction: [kO(tO.Fc), kO(tO.Fc + 8), kO(tO.Fc + 16)],
              easing: [kO(tO.Gc), kO(tO.Gc + 8), kO(tO.Gc + 16), kO(tO.Gc + 24)]
            })
          }
        }
        return this.keyframesVersion = EO, this.keyframesSettled = yO, this.lastKeyframes = nO, nO
      }
      addKeyframe() {
        const OO = this.deps.apiView(),
          yO = [wO.r.eye(OO, 0, 0), wO.r.eye(OO, 0, 1), wO.r.eye(OO, 0, 2)];
        return this.deps.replay.addKeyframe(yO, function(OO, yO) {
          const EO = Math.cos(yO);
          return [EO * Math.sin(OO), -Math.sin(yO), EO * Math.cos(OO)]
        }(wO.r.heading(OO, 0), wO.r.pitch(OO, 0)))
      }
      setKeyframe(OO) {
        return this.deps.replay.setKeyframe(OO.xh, Float64Array.from([...OO.position, ...OO.direction, ...OO.easing]))
      }
      moveKeyframe(OO, yO) {
        return this.deps.replay.moveKeyframe(OO, yO)
      }
      deleteKeyframes(OO, yO) {
        return this.deps.replay.deleteKeyframes(OO, yO)
      }
      setMark(OO) {
        var yO, EO;
        return this.deps.replay.setMark(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.inTick) && void 0 !== yO ? yO : -1, null !== (EO = null === OO || void 0 === OO ? void 0 : OO.outTick) && void 0 !== EO ? EO : -1)
      }
      crop(OO, yO) {
        const EO = this.deps.replay.crop(OO, yO);
        return EO && this.reloadKeyframes(), EO
      }
      save(OO) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(OO)
      }
      recorderControl(OO) {
        this.deps.recorder.control(OO)
      }
      recorderPrefs(OO, yO) {
        this.deps.recorder.prefs(OO, yO)
      }
      recorderOption(OO, yO) {
        const EO = this.deps.cmd();
        return null !== EO && (0, wO.Bf)(EO, 0, OO, null === yO ? Xn : an.encode(yO))
      }
      recordFlyingText(OO, yO, EO, kO) {
        const LO = this.deps.cmd(),
          zO = Math.max(0, Math.min(4294967295, Math.round(kO)));
        return null !== LO && (0, wO.wf)(LO, 0, yO, EO, zO, an.encode(OO))
      }
      recordPlayerKilled(OO, yO, EO, kO) {
        const LO = this.deps.cmd();
        return null !== LO && (0, wO.Df)(LO, 0, OO, yO, Math.max(0, EO), an.encode(kO))
      }
      recordKillfeed(OO, yO, EO) {
        var kO, LO;
        const zO = this.deps.cmd(),
          nO = function(OO) {
            const yO = OO.reduce(((OO, yO) => {
                var EO;
                return OO + Oz.Gb + (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.byteLength) && void 0 !== EO ? EO : 0)
              }), 0),
              EO = new Uint8Array(yO),
              kO = new DataView(EO.buffer);
            let LO = 0;
            for (const nO of OO) {
              var zO;
              kO.setUint16(LO, null !== (zO = null === nO || void 0 === nO ? void 0 : nO.byteLength) && void 0 !== zO ? zO : tO.Qc, !0), LO += Oz.Gb, null !== nO && (EO.set(nO, LO), LO += nO.byteLength)
            }
            return EO
          }([Cn(OO.name), Cn(OO.colour), Cn(yO.name), Cn(yO.colour), Cn(EO)]);
        return null !== zO && (0, wO.yf)(zO, 0, null !== (kO = OO.id) && void 0 !== kO ? kO : wO.Qc, null !== (LO = yO.id) && void 0 !== LO ? LO : wO.Qc, nO)
      }
      recorderSession(OO, yO) {
        this.deps.recorder.session({
          session: yO,
          lobbyType: OO.lobbyType,
          game: OO.gameNameWithVariation,
          lobby: OO.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.qOO()
      }
      filePartDone(OO, yO) {
        this.deps.recorder.filePartDone(OO, yO)
      }
      fileDone(OO) {
        this.deps.recorder.fileDone(OO)
      }
    }
    const rn = -2147483648;
    class Wn {
      constructor(OO) {
        var yO;
        this.deps = OO, this.state = Bz.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (yO = OO.now) && void 0 !== yO ? yO : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var OO, yO, EO;
        return null === (OO = null === (yO = (EO = this.deps).live) || void 0 === yO ? void 0 : yO.call(EO)) || void 0 === OO || OO
      }
      activated(OO) {
        var yO, EO;
        this.live && (this.viewerShown(!0 === (null === (yO = (EO = this.deps).viewerOpen) || void 0 === yO ? void 0 : yO.call(EO))), this.deps.client.recorderSession(OO, (0, In.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var OO, yO;
        this.live && (this.state.recording || !0 !== (null === (OO = (yO = this.deps).viewerOpen) || void 0 === OO ? void 0 : OO.call(yO))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(tO.cd.ToggleRecording)) : this.deps.notify(qn.c.appCantSave) : this.deps.notify(qn.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(tO.cd.SaveClip) : this.deps.notify(qn.c.appCantSave) : this.deps.notify(qn.c.clippingNotOn)
      }
      viewerShown(OO) {
        this.live && this.deps.client.recorderControl(OO ? tO.cd.ViewerOpened : tO.cd.ViewerClosed)
      }
      setPrefs(OO, yO) {
        if (this.live) {
          const EO = OO && this.deps.canDownload();
          EO && this.releaseOptions(), this.deps.client.recorderPrefs(EO, yO)
        }
      }
      setAllOptions(OO) {
        var yO;
        this.live && (null === (yO = this.heldOptions) || void 0 === yO || yO.clear(), OO.forEach(((OO, yO) => {
          this.sendOption(yO, OO)
        })))
      }
      setOption(OO, yO) {
        this.live && (this.heldOptions ? this.heldOptions.set(OO, yO) : this.sendOption(OO, yO))
      }
      releaseOptions() {
        const OO = this.heldOptions;
        if (OO) {
          this.heldOptions = null;
          for (const [yO, EO] of OO) this.sendOption(yO, EO)
        }
      }
      sendOption(OO, yO) {
        var EO;
        this.deps.client.recorderOption(OO, void 0 === yO || null === yO ? null : null !== (EO = JSON.stringify(yO)) && void 0 !== EO ? EO : null)
      }
      recordFlyingText(OO, yO, EO, kO) {
        this.live && this.deps.client.recordFlyingText(OO, yO, EO, kO)
      }
      recordPlayerKilled(OO, yO, EO, kO) {
        this.live && this.deps.client.recordPlayerKilled(OO, yO, EO, kO)
      }
      recordKillfeed(OO, yO, EO) {
        this.live && this.deps.client.recordKillfeed(OO, yO, EO)
      }
      xh() {
        let OO = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, OO = {
            ...OO,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const yO = Math.floor((this.now() - this.recordingSince) / 1e3);
          yO !== OO.seconds && (OO = {
            ...OO,
            seconds: yO
          })
        }
        this.set(OO)
      }
      onEvent(OO) {
        var yO, EO;
        const {
          notify: kO
        } = this.deps, LO = qn.c;
        switch (OO.what) {
          case tO._c.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), kO(LO.recordingStarted);
            break;
          case tO._c.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && kO(LO.recordingStopped), this.saveState(tO.kd.Recording, "saving");
            break;
          case tO._c.RecordingDiscarded:
            this.stopRecording(), kO(LO.recordingDiscarded);
            break;
          case tO._c.RecordingTurnedOff:
            this.stopRecording(), kO(LO.recordingTurnedOff);
            break;
          case tO._c.LimitReached:
            this.deps.canDownload() && kO(LO.limitReached);
            break;
          case tO._c.ClipSaved:
            this.saveState(tO.kd.Clip, "saving");
            break;
          case tO._c.ClipEmpty:
            kO(LO.clipEmpty);
            break;
          case tO._c.ClippingNotOn:
            kO(LO.clippingNotOn);
            break;
          case tO._c.Disallowed:
            kO(LO.disallowed);
            break;
          case tO._c.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case tO._c.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case tO._c.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case tO._c.SaveBusy:
            null === (yO = (EO = this.deps).onSaveState) || void 0 === yO || yO.call(EO, OO.kind, "busy"), kO(LO.saveBusy);
            break;
          case tO._c.CloseViewerFirst:
            kO(LO.closeViewerFirst)
        }
      }
      fileReady(OO, yO) {
        if (!this.deps.canDownload()) return this.saveState(OO, "failed"), void this.deps.notify(qn.c.appCantSave);
        this.deps.download(yO), this.saveState(OO, "done"), this.deps.notify(OO === tO.kd.Clip ? qn.c.clipSaved : qn.c.recordingSaved)
      }
      failed(OO) {
        this.saveState(OO, "failed"), this.deps.notify(OO === tO.kd.Clip ? qn.c.clipFailed : qn.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Bz.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(OO, yO) {
        var EO, kO;
        null === (EO = (kO = this.deps).onSaveState) || void 0 === EO || EO.call(kO, OO, yO)
      }
      set(OO) {
        OO !== this.state && (this.state = OO, this.deps.onState(OO))
      }
    }
    const An = new TextDecoder;

    function en(OO, yO, EO, kO) {
      const LO = [];
      for (let zO = 0; zO < kO; zO++) {
        if (yO + Oz.Gb > EO) return null;
        const kO = OO.getUint16(yO, !0);
        if (yO += Oz.Gb, kO !== tO.Qc) {
          if (yO + kO > EO) return null;
          LO.push(An.decode(new Uint8Array(OO.buffer, OO.byteOffset + yO, kO))), yO += kO
        } else LO.push(null)
      }
      return yO === EO ? LO : null
    }

    function Sn(OO, yO) {
      let EO = new DataView(new ArrayBuffer(0)),
        kO = !0;
      const LO = {
        replayFailed: (yO, EO, kO) => {
          OO.replayFailed({
            reason: yO,
            code: EO,
            version: kO
          })
        },
        replayOption: (yO, LO, zO, nO) => {
          const dO = function(OO, yO, EO, kO) {
            switch (yO) {
              case tO.nd.Cleared:
                return 0 === kO ? null : void 0;
              case tO.nd.Text:
                return An.decode(new Uint8Array(OO.buffer, OO.byteOffset + EO, kO));
              case tO.nd.Int:
                return kO === Int32Array.BYTES_PER_ELEMENT ? OO.getInt32(EO, !0) : void 0;
              case tO.nd.Double:
                return kO === Float64Array.BYTES_PER_ELEMENT ? OO.getFloat64(EO, !0) : void 0;
              default:
                return
            }
          }(EO, LO, zO, nO);
          void 0 !== dO ? OO.replayOption({
            key: yO,
            value: dO
          }) : kO = !1
        },
        replayUiEvent: (yO, LO, zO, nO, dO, BO) => {
          const HO = function(OO, yO, EO, kO, LO, zO, nO) {
            const dO = zO + nO;
            switch (yO) {
              case tO.od.FlyingText: {
                const nO = en(OO, zO, dO, 1);
                return null !== nO && null !== nO[0] ? {
                  what: yO,
                  sO: EO,
                  jO: kO,
                  angle: LO,
                  contentJson: nO[0]
                } : null
              }
              case tO.od.PlayerKilled: {
                const kO = en(OO, zO, dO, 3);
                return kO ? {
                  what: yO,
                  killstreak: EO,
                  dead: kO[0],
                  killer: kO[1],
                  withItem: kO[2]
                } : null
              }
              case tO.od.Killfeed: {
                const EO = en(OO, zO, dO, 7);
                return EO ? {
                  what: yO,
                  killerId: EO[0],
                  killerName: EO[1],
                  killerColour: EO[2],
                  victimId: EO[3],
                  victimName: EO[4],
                  victimColour: EO[5],
                  withItem: EO[6]
                } : null
              }
              default:
                return null
            }
          }(EO, yO, LO, zO, nO, dO, BO);
          null !== HO ? OO.replayUiEvent(HO) : kO = !1
        },
        replayFilePart: (EO, LO, zO, nO) => {
          const dO = yO();
          zO + nO > dO.byteLength ? kO = !1 : OO.filePart(EO, LO, new Uint8Array(dO, zO, nO).slice())
        },
        replayFileReady: (yO, EO, kO, LO) => {
          OO.fileReady({
            save: yO,
            kind: EO,
            parts: kO,
            bytes: LO
          })
        },
        recorderEvent: (yO, EO, kO) => {
          OO.recorderEvent({
            what: yO,
            kind: EO,
            save: kO
          })
        },
        replayOpened: (yO, kO, LO) => {
          OO.replayOpened(An.decode(new Uint8Array(EO.buffer, EO.byteOffset + kO, LO)))
        }
      };
      return (OO, yO, zO, nO) => !(OO < tO.V.ReplayFailed || OO > tO.V.RecorderEvent) && (EO = yO, kO = !0, (0, wO.ee)(OO, yO, zO, nO, LO) && kO)
    }

    function Mn(OO) {
      let yO = null;
      const EO = Sn(OO, (() => {
        if (null === yO) throw new Error("a recorder event read outside recorderEventReader's call");
        return yO.buffer
      }));
      return (OO, kO) => {
        yO = kO;
        try {
          ! function(OO, yO) {
            const EO = OO.slice(),
              kO = new DataView(EO.buffer);
            for (let LO = 0; LO < EO.byteLength;) {
              if (LO + tO.T > EO.byteLength) throw new Error(`the recorder module's events end mid-head at ${LO}`);
              const OO = kO.getUint32(LO, !0),
                zO = 65535 & OO,
                nO = OO >>> 16,
                dO = LO + tO.T;
              if (dO + nO > EO.byteLength || !yO(zO, kO, dO, nO)) throw new Error(`the recorder module wrote a malformed event ${zO} (${nO} bytes) at ${LO}`);
              LO = dO + (0, tO.Ge)(nO)
            }
          }(OO, EO)
        } finally {
          yO = null
        }
      }
    }
    class Od {
      constructor(OO, yO) {
        this.acks = OO, this.handlers = yO, this.parts = new Map
      }
      onPart(OO, yO, EO) {
        let kO = this.parts.get(OO);
        kO || (kO = [], this.parts.set(OO, kO)), kO[yO] = EO, this.acks.filePartDone(OO, yO)
      }
      onReady(OO) {
        var yO;
        const EO = null !== (yO = this.parts.get(OO.save)) && void 0 !== yO ? yO : [];
        this.parts.delete(OO.save);
        const kO = function(OO, yO, EO) {
          if (OO.length !== yO) return null;
          let kO = 0;
          for (let nO = 0; nO < yO; nO++) {
            if (void 0 === OO[nO]) return null;
            kO += OO[nO].byteLength
          }
          if (kO !== EO) return null;
          if (1 === yO) return OO[0];
          const LO = new Uint8Array(EO);
          let zO = 0;
          for (const nO of OO) LO.set(nO, zO), zO += nO.byteLength;
          return LO
        }(EO, OO.parts, OO.bytes);
        this.acks.fileDone(OO.save), null === kO ? this.handlers.fileIncomplete(OO.save, OO.kind) : this.handlers.fileReady(OO.save, OO.kind, kO)
      }
      onDiscarded(OO) {
        this.parts.delete(OO)
      }
    }

    function yd() {
      return EO.e(83).then((() => EO(64987)))
    }
    class Ed {
      constructor(OO) {
        var yO;
        this.deps = OO, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: EO
        } = OO;
        this.recorder = new Wn({
          client: EO,
          live: () => {
            var OO;
            return !0 !== (null === (OO = this.viewer) || void 0 === OO ? void 0 : OO.inPlayback)
          },
          viewerOpen: OO.viewerOpen,
          notify: OO.notify,
          download: yO => {
            var EO;
            null === (EO = OO.download) || void 0 === EO || EO.call(OO, yO)
          },
          canDownload: null !== (yO = OO.canDownload) && void 0 !== yO ? yO : () => !0,
          onState: OO.onRecorderState,
          onSaveState: OO.onSaveState
        }), this.parts = new Od(EO, {
          fileReady: (OO, yO, EO) => {
            var kO;
            yO === tO.kd.Edited ? null === (kO = this.viewer) || void 0 === kO || kO.saveDone(EO) : this.recorder.fileReady(yO, EO)
          },
          fileIncomplete: (OO, yO) => {
            this.saveFailed(yO)
          }
        });
        const kO = {
          replayFailed: OO => {
            var yO;
            null === (yO = this.viewer) || void 0 === yO || yO.onFailed(OO)
          },
          replayOption: yO => {
            var EO;
            null === (EO = OO.onReplayOption) || void 0 === EO || EO.call(OO, yO)
          },
          replayUiEvent: yO => {
            var EO;
            null === (EO = OO.onReplayUiEvent) || void 0 === EO || EO.call(OO, yO)
          },
          filePart: (OO, yO, EO) => {
            this.parts.onPart(OO, yO, EO)
          },
          fileReady: OO => {
            this.parts.onReady(OO)
          },
          replayOpened: yO => {
            var EO;
            null === (EO = OO.onReplayOpened) || void 0 === EO || EO.call(OO, yO)
          },
          recorderEvent: OO => {
            var yO;
            switch (OO.what) {
              case tO._c.FileDiscarded:
                this.parts.onDiscarded(OO.save);
                break;
              case tO._c.SaveFailed:
                this.saveFailed(OO.kind);
                break;
              case tO._c.SaveBusy:
                if (null !== (yO = this.viewer) && void 0 !== yO && yO.savePending) {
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
        this.sink = function(OO, yO) {
          return {
            onReplayEvent: Sn(OO, yO)
          }
        }(kO, OO.buffer), this.recorderEvents = Mn(kO)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var OO;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (OO = this.deps.loadViewer) && void 0 !== OO ? OO : yd)().catch((OO => {
          throw this.viewerChunk = null, OO
        })), this.viewerChunk.then((OO => (this.viewer ??= new OO.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var OO, yO;
            null === (OO = (yO = this.deps).onViewerChange) || void 0 === OO || OO.call(yO)
          }
        }), this.viewer))))
      }
      activated(OO) {
        this.recorder.activated(OO)
      }
      afterFrame(OO) {
        try {
          OO > 0 && this.recorder.xh()
        } finally {
          var yO;
          null === (yO = this.viewer) || void 0 === yO || yO.afterFrame()
        }
      }
      end() {
        var OO;
        null === (OO = this.viewer) || void 0 === OO || OO.end()
      }
      saveFailed(OO) {
        var yO;
        OO === tO.kd.Edited ? null === (yO = this.viewer) || void 0 === yO || yO.saveFailed(!1) : this.recorder.failed(OO)
      }
    }
    var kd = EO(42824),
      Ld = EO(42847),
      zd = EO(7275),
      nd = EO(43046);
    class dd {
      constructor(OO) {
        this.deps = OO, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(OO, yO) {
        if (!this.deps.live() || 0 === OO && 0 === yO) return;
        const EO = (0, cE.q)(0, performance.now()),
          kO = this.deps.dragScale();
        (0, nd.i)((() => {
          (0, cE.u)(tO.zb.MouseDown, 0, 0, 0, EO), (0, cE.u)(tO.zb.MouseMove, 0, OO * kO, yO * kO, 0), (0, cE.u)(tO.zb.MouseUp, 0, 0, 0, EO)
        }))
      }
      move(OO) {
        var yO, EO;
        this.analogue[0] = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.x) && void 0 !== yO ? yO : 0, this.analogue[1] = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.y) && void 0 !== EO ? EO : 0, this.send()
      }
      holdVertical(OO, yO) {
        const EO = "freeCamUp" === OO ? wO.Vb.Up : wO.Vb.Down;
        this.keys = yO ? this.keys | EO : this.keys & ~EO, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const OO = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== OO && !(0, wO.Ae)(OO, 0, this.analogue, this.keys)
      }
    }
    var Bd = EO(6112),
      Hd = EO(1069),
      Qd = EO(860),
      hd = EO(92),
      Vd = EO(11985),
      td = EO(37916),
      gd = EO(11812),
      wd = EO(5445);

    function bd() {
      const OO = AE.e.get("clientEscMenuOptions"),
        yO = (0, Hd.n)(OO);
      return {
        mouse: (0, hd.isMobile)() ? yO : OO.mouseSensitivity,
        touch: yO,
        fovPercent: (0, Hd.e)(OO)
      }
    }

    function Dd() {
      const OO = (0, Vd.e)(),
        yO = bd().mouse;
      return yO > 0 ? OO / yO : 1
    }

    function Ud(OO) {
      const yO = () => {
        OO.setSoundPrefs(AE.e.get("soundVolume"), AE.e.get("soundOnFromAd"))
      };
      let EO = null;
      const kO = () => {
        const {
          showFog: yO,
          enableLighting: kO,
          fogChunkDistance: LO,
          chunkFadeIn: zO
        } = AE.e.get("clientEscMenuOptions"), nO = {
          showFog: yO,
          lighting: kO,
          fogChunks: LO,
          chunkFade: zO,
          cellLight: (0, Bd.m)("cellLight") ? (0, Bd.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        EO && (0, tO.re)(EO) === (0, tO.re)(nO) && EO.fogChunks === LO || (EO = nO, OO.setEnvPrefs(EO))
      };
      let LO = null;
      const nO = () => {
        const yO = function() {
          const OO = AE.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: AE.e.get("areNametagsHidden"),
            crouchToggle: OO.crouchIsToggle,
            bhopDisabled: OO.disableBunnyHopping,
            disableBobbing: OO.disableBobbing,
            ezTowering: OO.ezTowering ? (0, Qd.g)() : null,
            ezBridging: OO.ezBridging,
            showChunkBorders: OO.showChunkBorders,
            touchWalk: !(0, gd.g)(),
            edgeGuard: OO.touchEdgeGuard,
            nametagCutDistance: (0, td.e)(),
            plainOthers: (0, wd.k)()
          }
        }();
        (0, zO.dd)(LO, yO) || (LO = yO, OO.setUiPrefs(yO))
      };
      let BO = null;
      const HO = () => {
        const yO = bd();
        (0, zO.dd)(BO, yO) || (BO = yO, OO.setLookPrefs(yO))
      };
      yO(), kO(), nO(), HO();
      const QO = [(0, dO.n)("appManagerUpdated|soundVolume", yO), (0, dO.n)("appManagerUpdated|soundOnFromAd", yO), (0, dO.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        kO(), nO(), HO()
      })), (0, dO.n)(gd.c, nO), (0, dO.n)("appManagerUpdated|enabledDebugFeatures", kO), (0, dO.n)("appManagerUpdated|areNametagsHidden", nO), (0, dO.n)("appManagerUpdated|showDistantNametags", nO), (0, Hd.p)(HO)];
      return () => {
        for (const OO of QO) OO()
      }
    }
    var Rd = EO(43015),
      Kd = EO(43021);
    var cd = (0, Kd.c)("lend"),
      Fd = (0, Kd.c)("starting"),
      fd = (0, Kd.c)("generation"),
      Gd = (0, Kd.c)("end");
    class Zd {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, Gd, {
          value: vd
        }), Object.defineProperty(this, cd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fd, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Rd.e)(this, cd)[cd] || (0, Rd.e)(this, Fd)[Fd]
      }
      async start(OO) {
        if (this.active) return "busy";
        const yO = (0, Rd.e)(this, fd)[fd];
        (0, Rd.e)(this, Fd)[Fd] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Rd.e)(this, Fd)[Fd] = !1
        }
        if (yO !== (0, Rd.e)(this, fd)[fd]) return "refused";
        const EO = this.deps.beginSave();
        if (!EO) return "refused";
        const kO = Number(BigInt.asUintN(32, OO)),
          LO = Number(BigInt.asUintN(32, OO >> 32n));
        let zO = "refused";
        return this.deps.recorderCall(((OO, yO) => {
          const nO = EO.editState,
            dO = OO.stage(nO.length);
          0 !== dO ? (new Uint8Array(yO.buffer, dO, nO.length).set(nO), OO.zEO(EO.headLen, kO, LO) && (zO = "sealing")) : zO = "tooLarge"
        }), !0), "sealing" !== zO ? (EO.end(), zO) : ((0, Rd.e)(this, cd)[cd] = EO, "sealing")
      }
      beforeRecorderStep() {
        const OO = (0, Rd.e)(this, cd)[cd];
        if (!OO) return null;
        let yO = -1,
          EO = 0;
        if (!this.deps.recorderCall((OO => {
            yO = OO.nEO(), yO > 0 && (EO = OO.dEO())
          }))) return (0, Rd.e)(this, Gd)[Gd](OO, "stopped");
        if (yO < 0) return (0, Rd.e)(this, Gd)[Gd](OO, "read");
        if (0 === yO) return null;
        const kO = OO.head(EO, yO);
        let LO = !1;
        if (kO && this.deps.recorderCall(((OO, EO) => {
            const zO = OO.stage(yO);
            0 !== zO && (new Uint8Array(EO.buffer, zO, yO).set(kO), LO = !0)
          }), !0), LO) return null;
        const zO = OO.givenUp();
        this.deps.recorderCall((OO => {
          OO.BEO()
        }));
        const nO = (0, Rd.e)(this, Gd)[Gd](OO, zO ? "givenUp" : "stopped");
        return zO && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), nO
      }
      stop() {
        (0, Rd.e)(this, fd)[fd]++;
        const OO = (0, Rd.e)(this, cd)[cd];
        OO && (this.deps.recorderCall((OO => {
          OO.BEO()
        })), (0, Rd.e)(this, Gd)[Gd](OO, "stopped"))
      }
    }

    function vd(OO, yO) {
      return (0, Rd.e)(this, cd)[cd] = null, OO.end(), yO
    }

    function Jd(OO, yO) {
      const EO = new Uint8Array(4),
        kO = new DataView(EO.buffer);
      return kO.setUint8(0, OO ? 1 : 0), kO.setUint16(2, Math.max(0, Math.min(65535, Math.round(yO))), !0), EO
    }

    function pd(OO, yO) {
      return OO > function(OO) {
        return 16777216 + 314572.8 * Math.max(0, OO)
      }(yO) + 33554432
    }
    let md = null;

    function jd(OO) {
      return md ??= async function(OO) {
        const yO = OO.loadInFlight();
        yO && await yO.catch((() => {}));
        if (OO.trapped()) return "trapped";
        if (OO.busy() || !pd(OO.memoryBytes(), OO.clipSeconds())) return "hh";
        OO.unload();
        let EO = !1;
        try {
          EO = await OO.load()
        } catch {
          EO = !1
        }
        if (!EO) return OO.trapped() ? "trapped" : OO.zt() ? "zt" : "failed";
        return "recycled"
      }(OO).finally((() => {
        md = null
      })), md
    }
    const sd = "Replay recording couldn't load, so try again.",
      od = "Replay recording stopped working, so reload the page to record replays again.",
      ld = new Set([tO.cd.ToggleRecording, tO.cd.SaveClip]);
    var Td = (0, Kd.c)("bindings"),
      ud = (0, Kd.c)("module"),
      qd = (0, Kd.c)("memory"),
      xd = (0, Kd.c)("trapped"),
      Nd = (0, Kd.c)("zt"),
      Id = (0, Kd.c)("recycleDue"),
      Yd = (0, Kd.c)("loading"),
      Xd = (0, Kd.c)("generation"),
      Cd = (0, Kd.c)("viewDrawn"),
      Pd = (0, Kd.c)("clip"),
      rd = (0, Kd.c)("session"),
      Wd = (0, Kd.c)("control"),
      Ad = (0, Kd.c)("deferred"),
      ed = (0, Kd.c)("coreU8"),
      Sd = (0, Kd.c)("coreU32"),
      Md = (0, Kd.c)("moduleU8"),
      OB = (0, Kd.c)("edited"),
      yB = (0, Kd.c)("sendSession"),
      EB = (0, Kd.c)("checkNotInEvents"),
      kB = (0, Kd.c)("clipping"),
      LB = (0, Kd.c)("busy"),
      zB = (0, Kd.c)("use"),
      nB = (0, Kd.c)("ensureLoaded"),
      dB = (0, Kd.c)("loadOnce"),
      BB = (0, Kd.c)("recycleAfterStep"),
      HB = (0, Kd.c)("settleRecycle"),
      QB = (0, Kd.c)("load"),
      hB = (0, Kd.c)("attach"),
      VB = (0, Kd.c)("resendHeld"),
      tB = (0, Kd.c)("recycle"),
      gB = (0, Kd.c)("send"),
      wB = (0, Kd.c)("unload"),
      bB = (0, Kd.c)("dropModule"),
      DB = (0, Kd.c)("coreBytes"),
      UB = (0, Kd.c)("coreWords"),
      RB = (0, Kd.c)("moduleBytes"),
      KB = (0, Kd.c)("loadFailed"),
      cB = (0, Kd.c)("call"),
      FB = (0, Kd.c)("guard"),
      fB = (0, Kd.c)("trapOn");
    class GB {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, fB, {
          value: WB
        }), Object.defineProperty(this, FB, {
          value: rB
        }), Object.defineProperty(this, cB, {
          value: PB
        }), Object.defineProperty(this, KB, {
          value: CB
        }), Object.defineProperty(this, RB, {
          value: aB
        }), Object.defineProperty(this, UB, {
          value: XB
        }), Object.defineProperty(this, DB, {
          value: YB
        }), Object.defineProperty(this, bB, {
          value: IB
        }), Object.defineProperty(this, wB, {
          value: NB
        }), Object.defineProperty(this, gB, {
          value: xB
        }), Object.defineProperty(this, tB, {
          value: qB
        }), Object.defineProperty(this, VB, {
          value: uB
        }), Object.defineProperty(this, hB, {
          value: TB
        }), Object.defineProperty(this, QB, {
          value: lB
        }), Object.defineProperty(this, HB, {
          value: iB
        }), Object.defineProperty(this, BB, {
          value: oB
        }), Object.defineProperty(this, dB, {
          value: sB
        }), Object.defineProperty(this, nB, {
          value: jB
        }), Object.defineProperty(this, zB, {
          value: mB
        }), Object.defineProperty(this, LB, {
          value: pB
        }), Object.defineProperty(this, kB, {
          value: JB
        }), Object.defineProperty(this, EB, {
          value: vB
        }), Object.defineProperty(this, yB, {
          value: ZB
        }), Object.defineProperty(this, Td, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ud, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Nd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Id, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Cd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ad, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ed, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Sd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Md, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OB, {
          writable: !0,
          value: void 0
        }), (0, Rd.e)(this, OB)[OB] = new Zd({
          ensureLoaded: () => (0, Rd.e)(this, nB)[nB](),
          recorderCall: (OO, yO) => {
            yO && (0, Rd.e)(this, EB)[EB]("an edited save's stage");
            const EO = (0, Rd.e)(this, cB)[cB](((yO, EO) => (OO(yO, EO), !0)));
            return null !== EO && void 0 !== EO && EO
          },
          beginSave: OO.beginSave,
          givenUp: OO.givenUp
        })
      }
      get active() {
        return null !== (0, Rd.e)(this, ud)[ud]
      }
      get trapped() {
        return (0, Rd.e)(this, xd)[xd]
      }
      get loading() {
        return null !== (0, Rd.e)(this, Yd)[Yd]
      }
      prefetch() {
        (0, Rd.e)(this, Nd)[Nd] || (0, Rd.e)(this, xd)[xd] || (0, Rd.e)(this, ud)[ud] || (0, Rd.e)(this, Yd)[Yd] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Rd.e)(this, Cd)[Cd] = !0, (0, Rd.e)(this, kB)[kB]() && (0, Rd.e)(this, zB)[zB]()
      }
      prefs(OO, yO) {
        (0, Rd.e)(this, Pd)[Pd] = {
          on: OO,
          seconds: yO
        }, (0, Rd.e)(this, gB)[gB](tO.Zc.Prefs, Jd(OO, yO)), OO && (0, Rd.e)(this, Cd)[Cd] && (0, Rd.e)(this, zB)[zB]()
      }
      control(OO) {
        const yO = function(OO) {
          return new Uint8Array([OO, 0, 0, 0])
        }(OO);
        if (ld.has(OO)) {
          if (!(0, Rd.e)(this, xd)[xd]) return (0, Rd.e)(this, ud)[ud] ? void(0, Rd.e)(this, gB)[gB](tO.Zc.Control, yO) : ((0, Rd.e)(this, Wd)[Wd] = yO, void(0, Rd.e)(this, zB)[zB]());
          this.deps.failed(od)
        } else(0, Rd.e)(this, Nd)[Nd] || this.deps.coreCommand(tO.Zc.Control, yO)
      }
      session(OO) {
        (0, Rd.e)(this, rd)[rd] = OO, (0, Rd.e)(this, yB)[yB](OO)
      }
      filePartDone(OO, yO) {
        (0, Rd.e)(this, gB)[gB](tO.Zc.FilePartDone, function(OO, yO) {
          const EO = new Uint8Array(8),
            kO = new DataView(EO.buffer);
          return kO.setUint32(0, OO, !0), kO.setUint32(4, yO, !0), EO
        }(OO, yO))
      }
      fileDone(OO) {
        return (0, Rd.e)(this, gB)[gB](tO.Zc.FileDone, function(OO) {
          const yO = new Uint8Array(4);
          return new DataView(yO.buffer).setUint32(0, OO, !0), yO
        }(OO)), (0, Rd.e)(this, BB)[BB]()
      }
      saveEdited(OO) {
        return (0, Rd.e)(this, EB)[EB]("saveEdited"), (0, Rd.e)(this, OB)[OB].start(OO)
      }
      afterFrame() {
        if (!(0, Rd.e)(this, ud)[ud]) return;
        "read" === (0, Rd.e)(this, OB)[OB].beforeRecorderStep() && (0, Rd.e)(this, BB)[BB]();
        const OO = (0, Rd.e)(this, Id)[Id];
        (0, Rd.e)(this, Id)[Id] = null;
        const yO = (0, Rd.e)(this, ud)[ud],
          EO = (0, Rd.e)(this, qd)[qd];
        if (!yO || !EO) return void(null === OO || void 0 === OO || OO.resolve((0, Rd.e)(this, xd)[xd] ? "trapped" : "hh"));
        const {
          core: kO
        } = this.deps, LO = kO.lOO(2);
        let zO, nO, dO, BO, HO = 0,
          QO = 0;
        if (0 !== LO) {
          var hO, VO;
          const OO = (0, Rd.e)(this, UB)[UB]();
          HO = null !== (hO = OO[LO >>> 2]) && void 0 !== hO ? hO : 0, QO = null !== (VO = OO[1 + (LO >>> 2)]) && void 0 !== VO ? VO : 0
        }
        try {
          if (QO > 0) {
            const OO = yO.feed(QO);
            0 !== OO && (0, Rd.e)(this, RB)[RB](EO).set((0, Rd.e)(this, DB)[DB]().subarray(HO, HO + QO), OO)
          }
          zO = yO.step(), nO = yO.hEO(), dO = yO.VEO(), BO = yO.tEO()
        } catch (tO) {
          if (!(0, Rd.e)(this, fB)[fB](tO)) throw null === OO || void 0 === OO || OO.resolve("hh"), tO;
          return void(null === OO || void 0 === OO || OO.resolve("trapped"))
        }
        if (zO > 0) {
          const OO = kO.oOO(2, zO);
          0 !== OO && (0, Rd.e)(this, DB)[DB]().set((0, Rd.e)(this, RB)[RB](EO).subarray(nO, nO + zO), OO)
        }
        if (dO > 0) {
          (0, Rd.e)(this, Ad)[Ad] = [];
          try {
            this.deps.events(new Uint8Array(EO.buffer, BO, dO), EO)
          } catch (tO) {
            throw null === OO || void 0 === OO || OO.resolve("hh"), tO
          } finally {
            const OO = (0, Rd.e)(this, Ad)[Ad];
            (0, Rd.e)(this, Ad)[Ad] = null;
            for (const [yO, EO] of OO)(0, Rd.e)(this, gB)[gB](yO, EO)
          }
        }
        if (!(0, Rd.e)(this, kB)[kB]() && !(0, Rd.e)(this, LB)[LB]()) return (0, Rd.e)(this, wB)[wB](), void(null === OO || void 0 === OO || OO.resolve("hh"));
        null === OO || void 0 === OO || OO.resolve((0, Rd.e)(this, tB)[tB]())
      }
      dispose() {
        (0, Rd.e)(this, Nd)[Nd] = !0, (0, Rd.e)(this, wB)[wB]()
      }
    }

    function ZB(OO) {
      (0, Rd.e)(this, gB)[gB](tO.Zc.Session, function(OO) {
        const yO = new TextEncoder,
          EO = yO.encode(OO.game).subarray(0, 65535),
          kO = yO.encode(OO.lobby).subarray(0, 65535),
          LO = new Uint8Array(22 + EO.length + 2 + kO.length),
          zO = new DataView(LO.buffer);
        zO.setFloat64(0, OO.unixMs, !0), zO.setBigUint64(8, BigInt.asUintN(64, OO.session), !0), zO.setUint8(16, OO.lobbyType);
        let nO = 20;
        for (const dO of [EO, kO]) zO.setUint16(nO, dO.length, !0), LO.set(dO, nO + 2), nO += 2 + dO.length;
        return LO
      }({
        ...OO,
        unixMs: this.deps.unixNow()
      }))
    }

    function vB(OO) {
      false
    }

    function JB() {
      var OO, yO;
      return null !== (OO = null === (yO = (0, Rd.e)(this, Pd)[Pd]) || void 0 === yO ? void 0 : yO.on) && void 0 !== OO && OO
    }

    function pB() {
      const OO = (0, Rd.e)(this, ud)[ud];
      let yO = !0;
      if (OO) try {
        yO = OO.busy()
      } catch (EO) {
        if (!(0, Rd.e)(this, fB)[fB](EO)) throw EO
      }
      return yO || (0, Rd.e)(this, OB)[OB].active
    }
    async function mB() {
      !(0, Rd.e)(this, Nd)[Nd] && this.deps.allowed() ? await (0, Rd.e)(this, nB)[nB]() : (0, Rd.e)(this, Wd)[Wd] = null
    }

    function jB() {
      return (0, Rd.e)(this, xd)[xd] || (0, Rd.e)(this, Nd)[Nd] ? Promise.resolve(!1) : (0, Rd.e)(this, ud)[ud] ? Promise.resolve(!0) : ((0, Rd.e)(this, Yd)[Yd] ??= (0, Rd.e)(this, dB)[dB](), (0, Rd.e)(this, Yd)[Yd])
    }
    async function sB() {
      let OO = !1;
      try {
        return OO = await (0, Rd.e)(this, QB)[QB](), OO
      } finally {
        OO || ((0, Rd.e)(this, Wd)[Wd] = null), (0, Rd.e)(this, Yd)[Yd] = null
      }
    }

    function oB() {
      if (!(0, Rd.e)(this, ud)[ud]) return Promise.resolve((0, Rd.e)(this, xd)[xd] ? "trapped" : "hh");
      if (!(0, Rd.e)(this, Id)[Id]) {
        let OO = () => {};
        const yO = new Promise((yO => {
          OO = yO
        }));
        (0, Rd.e)(this, Id)[Id] = {
          promise: yO,
          resolve: OO
        }
      }
      return (0, Rd.e)(this, Id)[Id].promise
    }

    function iB(OO) {
      const yO = (0, Rd.e)(this, Id)[Id];
      (0, Rd.e)(this, Id)[Id] = null, null === yO || void 0 === yO || yO.resolve(OO)
    }
    async function lB() {
      let OO = (0, Rd.e)(this, Td)[Td];
      if (!OO) {
        const yO = (0, Rd.e)(this, Xd)[Xd];
        try {
          OO = await this.deps.load()
        } catch (EO) {
          return yO === (0, Rd.e)(this, Xd)[Xd] && await (0, Rd.e)(this, KB)[KB](EO), !1
        }
        if (yO !== (0, Rd.e)(this, Xd)[Xd]) return this.deps.unload(), !1;
        const kO = OO,
          LO = (0, Rd.e)(this, FB)[FB]((() => kO.aOO()));
        if (void 0 === LO) return !1;
        const zO = this.deps.core.POO();
        if (LO !== zO) return await (0, Rd.e)(this, KB)[KB](new Error(`recorder port version ${LO}, the core's ${zO}`)), !1;
        (0, Rd.e)(this, Td)[Td] = OO
      }
      const yO = OO;
      try {
        if (!(0, Rd.e)(this, FB)[FB]((() => ((0, Rd.e)(this, ud)[ud] = new yO.wEO, (0, Rd.e)(this, qd)[qd] = yO.HEO(), !0)))) return !1;
        (0, Rd.e)(this, VB)[VB]();
        const OO = (0, Rd.e)(this, Wd)[Wd];
        return (0, Rd.e)(this, Wd)[Wd] = null, OO && (0, Rd.e)(this, gB)[gB](tO.Zc.Control, OO), (0, Rd.e)(this, hB)[hB]()
      } catch (EO) {
        return (0, Rd.e)(this, wB)[wB](), await (0, Rd.e)(this, KB)[KB](EO), !1
      }
    }

    function TB() {
      return this.deps.core.iOO(0), 1 === this.deps.core.iOO(1) || ((0, Rd.e)(this, wB)[wB](), this.deps.failed(sd), !1)
    }

    function uB() {
      (0, Rd.e)(this, Pd)[Pd] && (0, Rd.e)(this, gB)[gB](tO.Zc.Prefs, Jd((0, Rd.e)(this, Pd)[Pd].on, (0, Rd.e)(this, Pd)[Pd].seconds)), (0, Rd.e)(this, rd)[rd] && (0, Rd.e)(this, yB)[yB]((0, Rd.e)(this, rd)[rd])
    }

    function qB() {
      return jd({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var OO, yO;
          return null !== (OO = null === (yO = (0, Rd.e)(this, Pd)[Pd]) || void 0 === yO ? void 0 : yO.seconds) && void 0 !== OO ? OO : 0
        },
        trapped: () => (0, Rd.e)(this, xd)[xd],
        busy: () => (0, Rd.e)(this, LB)[LB](),
        loadInFlight: () => (0, Rd.e)(this, Yd)[Yd],
        zt: () => (0, Rd.e)(this, Nd)[Nd],
        unload: () => {
          (0, Rd.e)(this, wB)[wB]()
        },
        load: () => (0, Rd.e)(this, nB)[nB]()
      })
    }

    function xB(OO, yO) {
      (0, Rd.e)(this, Ad)[Ad] ? (0, Rd.e)(this, Ad)[Ad].push([OO, yO]): (0, Rd.e)(this, cB)[cB](((EO, kO) => {
        const LO = EO.QEO(yO.length);
        0 !== LO && (new Uint8Array(kO.buffer, LO, yO.length).set(yO), EO.command(OO, yO.length))
      }))
    }

    function NB() {
      (0, Rd.e)(this, Xd)[Xd]++, (0, Rd.e)(this, HB)[HB]("hh"), (0, Rd.e)(this, OB)[OB].stop(), this.deps.core.iOO(0), (0, Rd.e)(this, bB)[bB](), (0, Rd.e)(this, xd)[xd] || ((0, Rd.e)(this, Td)[Td] = null, this.deps.unload())
    }

    function IB() {
      (0, Rd.e)(this, cB)[cB]((OO => {
        OO.free()
      })), (0, Rd.e)(this, ud)[ud] = null, (0, Rd.e)(this, qd)[qd] = null, (0, Rd.e)(this, Md)[Md] = null
    }

    function YB() {
      var OO;
      const yO = this.deps.coreBuffer();
      return (null === (OO = (0, Rd.e)(this, ed)[ed]) || void 0 === OO ? void 0 : OO.buffer) !== yO && ((0, Rd.e)(this, ed)[ed] = new Uint8Array(yO)), (0, Rd.e)(this, ed)[ed]
    }

    function XB() {
      var OO;
      const yO = this.deps.coreBuffer();
      return (null === (OO = (0, Rd.e)(this, Sd)[Sd]) || void 0 === OO ? void 0 : OO.buffer) !== yO && ((0, Rd.e)(this, Sd)[Sd] = new Uint32Array(yO, 0, yO.byteLength >>> 2)), (0, Rd.e)(this, Sd)[Sd]
    }

    function aB(OO) {
      var yO;
      const EO = OO.buffer;
      return (null === (yO = (0, Rd.e)(this, Md)[Md]) || void 0 === yO ? void 0 : yO.buffer) !== EO && ((0, Rd.e)(this, Md)[Md] = new Uint8Array(EO)), (0, Rd.e)(this, Md)[Md]
    }
    async function CB(OO) {
      await this.deps.staleOr(OO, (() => {
        this.deps.failed(sd)
      }))
    }

    function PB(OO) {
      const yO = (0, Rd.e)(this, ud)[ud],
        EO = (0, Rd.e)(this, qd)[qd];
      if (yO && EO) return (0, Rd.e)(this, FB)[FB]((() => OO(yO, EO)))
    }

    function rB(OO) {
      if (!(0, Rd.e)(this, xd)[xd]) try {
        return OO()
      } catch (yO) {
        if (!(0, Rd.e)(this, fB)[fB](yO)) throw yO;
        return
      }
    }

    function WB(OO) {
      return OO instanceof WebAssembly.RuntimeError && ((0, Rd.e)(this, xd)[xd] = !0, (0, Rd.e)(this, ud)[ud] = null, (0, Rd.e)(this, qd)[qd] = null, (0, Rd.e)(this, Md)[Md] = null, (0, Rd.e)(this, Td)[Td] = null, (0, Rd.e)(this, Wd)[Wd] = null, (0, Rd.e)(this, HB)[HB]("trapped"), this.deps.core.iOO(0), (0, Rd.e)(this, OB)[OB].stop(), this.deps.crash(this.deps.markTrapped(OO)), this.deps.failed(od), !0)
    }
    var AB = EO(54005);
    const eB = new Map([
      ["skyblock", () => EO.e(67).then((() => EO(65174)))]
    ]);

    function SB(OO) {
      const yO = eB.get(OO);
      return yO ? yO().then((() => {
        const yO = (0, AB.c)(OO);
        if (!yO) throw new Error(`${OO}'s replay hook module registered no hook`);
        return yO
      })) : null
    }
    class MB {
      constructor(OO) {
        this.deps = OO, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(OO) {
        if (this.pending.clear(), OO === this.game && null !== this.hook) return void(this.all = !0);
        const yO = ++this.generation;
        this.game = OO, this.hook = null, this.all = !1;
        const EO = this.deps.loadHook(OO);
        null === EO || void 0 === EO || EO.then((OO => {
          yO === this.generation && (this.hook = OO, this.all = !0)
        }), (OO => {
          yO === this.generation && this.deps.onError(OO)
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
          hook: yO
        } = this;
        if (null === yO || !OO || !this.all && 0 === this.pending.size) return;
        const EO = this.deps.cmd();
        if (null === EO) return;
        const {
          api: kO
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: OO,
            count: yO
          } = CL(kO, this.ids);
          this.ids = OO;
          for (let EO = 0; EO < yO; EO++) this.pending.set(OO[EO], !0)
        }
        const LO = this.ids = PL(this.ids, this.pending.size);
        let zO = 0;
        for (const HO of this.pending.keys()) LO[zO++] = HO;
        const nO = [],
          dO = rL(kO, LO, zO, ((OO, yO) => {
            null !== yO && nO.push({
              serverId: OO,
              info: yO,
              spawned: !0 === this.pending.get(OO)
            })
          }));
        if (dO) {
          this.pending.clear();
          for (const {
              serverId: OO,
              info: kO,
              spawned: LO
            }
            of nO) try {
            yO(kO, {
              setFacingTolerance: yO => {
                null === yO && LO || gL(EO, OO, yO) || this.pending.set(OO, LO)
              }
            })
          } catch (BO) {
            this.deps.onError(BO)
          }
        }
      }
    }
    var OH = (0, Kd.c)("bindings"),
      yH = (0, Kd.c)("module"),
      EH = (0, Kd.c)("memory"),
      kH = (0, Kd.c)("trapped"),
      LH = (0, Kd.c)("generation"),
      zH = (0, Kd.c)("loading"),
      nH = (0, Kd.c)("lend"),
      dH = (0, Kd.c)("givenUp"),
      BH = (0, Kd.c)("afterSave"),
      HH = (0, Kd.c)("opens"),
      QH = (0, Kd.c)("saveAskedAt"),
      hH = (0, Kd.c)("unload"),
      VH = (0, Kd.c)("dropModule"),
      tH = (0, Kd.c)("loadFailed"),
      gH = (0, Kd.c)("saveReadsBody"),
      wH = (0, Kd.c)("command"),
      bH = (0, Kd.c)("call"),
      DH = (0, Kd.c)("guard"),
      UH = (0, Kd.c)("trapOn");
    class RH {
      constructor(OO) {
        this.deps = OO, Object.defineProperty(this, UH, {
          value: JH
        }), Object.defineProperty(this, DH, {
          value: vH
        }), Object.defineProperty(this, bH, {
          value: ZH
        }), Object.defineProperty(this, wH, {
          value: GH
        }), Object.defineProperty(this, gH, {
          get: fH,
          set: void 0
        }), Object.defineProperty(this, tH, {
          value: FH
        }), Object.defineProperty(this, VH, {
          value: cH
        }), Object.defineProperty(this, hH, {
          value: KH
        }), Object.defineProperty(this, OH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LH, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zH, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, nH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HH, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, QH, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Rd.e)(this, yH)[yH] && null === (0, Rd.e)(this, BH)[BH]
      }
      async open(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Rd.e)(this, kH)[kH]) return tO.id.ModuleTrap;
        let kO = (0, Rd.e)(this, OH)[OH];
        if (!kO) {
          const OO = (0, Rd.e)(this, LH)[LH];
          (0, Rd.e)(this, zH)[zH]++;
          try {
            kO = await this.deps.load()
          } catch (zO) {
            return (0, Rd.e)(this, zH)[zH]--, OO !== (0, Rd.e)(this, LH)[LH] ? "stopped" : (0, Rd.e)(this, tH)[tH](zO, yO)
          }
          if ((0, Rd.e)(this, zH)[zH]--, OO !== (0, Rd.e)(this, LH)[LH]) return (0, Rd.e)(this, OH)[OH] || 0 !== (0, Rd.e)(this, zH)[zH] || (0, Rd.e)(this, kH)[kH] || this.deps.unload(), "stopped";
          if ((0, Rd.e)(this, kH)[kH]) return tO.id.ModuleTrap;
          const EO = kO.aOO(),
            LO = this.deps.core.POO();
          if (EO !== LO) return (0, Rd.e)(this, tH)[tH](new Error(`replay port version ${EO}, the core's ${LO}`), yO);
          (0, Rd.e)(this, OH)[OH] = kO
        }
        if (!(0, Rd.e)(this, yH)[yH]) {
          const OO = kO;
          if (!(0, Rd.e)(this, DH)[DH]((() => {
              (0, Rd.e)(this, yH)[yH] = new OO.bEO, (0, Rd.e)(this, EH)[EH] = OO.DEO()
            }))) return tO.id.ModuleTrap
        }
        let LO = !1;
        return (0, Rd.e)(this, bH)[bH](((yO, kO) => {
          null !== (0, Rd.e)(this, BH)[BH] && yO.step(0, 0);
          const zO = yO.stage(OO.length);
          0 !== zO && (new Uint8Array(kO.buffer, zO, OO.length).set(OO), yO.open(), null !== EO && yO.UEO(EO), (0, Rd.e)(this, dH)[dH] = (0, Rd.e)(this, nH)[nH], (0, Rd.e)(this, BH)[BH] = null, (0, Rd.e)(this, HH)[HH]++, LO = !0)
        })) ? LO ? "opening" : tO.id.TooLarge : tO.id.ModuleTrap
      }
      beforeFrame(OO) {
        const yO = (0, Rd.e)(this, yH)[yH],
          EO = (0, Rd.e)(this, EH)[EH];
        if (!yO || !EO || null !== (0, Rd.e)(this, BH)[BH]) return;
        const {
          core: kO
        } = this.deps, LO = kO.YOO(OO);
        if (LO < 0) return;
        const zO = Math.floor(LO);
        let nO, dO;
        try {
          nO = yO.step(zO, LO - zO), dO = yO.hEO()
        } catch (HO) {
          return void(0, Rd.e)(this, UH)[UH](HO)
        }
        const BO = kO.oOO(1, nO);
        if (0 === BO) {
          const OO = (0, Rd.e)(this, bH)[bH]((OO => {
            OO.close()
          }));
          if (!OO) return;
          return (0, Rd.e)(this, gH)[gH] ? (0, Rd.e)(this, BH)[BH] = "drop" : (0, Rd.e)(this, VH)[VH](), void kO.NOO(tO.id.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), BO, nO).set(new Uint8Array(EO.buffer, dO, nO))
      }
      play() {
        (0, Rd.e)(this, wH)[wH]((OO => {
          OO.play()
        }))
      }
      pause() {
        (0, Rd.e)(this, wH)[wH]((OO => {
          OO.pause()
        }))
      }
      seek(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Rd.e)(this, wH)[wH]((EO => {
          EO.seek(OO, yO)
        }))
      }
      setMark(OO, yO) {
        return (0, Rd.e)(this, wH)[wH]((EO => {
          EO.REO(OO, yO)
        }))
      }
      addKeyframe(OO, yO) {
        return (0, Rd.e)(this, wH)[wH]((EO => {
          EO.KEO(OO[0], OO[1], OO[2], yO[0], yO[1], yO[2])
        }))
      }
      setKeyframe(OO, yO) {
        return (0, Rd.e)(this, wH)[wH]((EO => {
          EO.cEO(OO, yO)
        }))
      }
      moveKeyframe(OO, yO) {
        return (0, Rd.e)(this, wH)[wH]((EO => {
          EO.FEO(OO, yO)
        }))
      }
      deleteKeyframes(OO, yO) {
        return (0, Rd.e)(this, wH)[wH]((EO => {
          EO.fEO(OO, yO)
        }))
      }
      crop(OO, yO) {
        return null === (0, Rd.e)(this, nH)[nH] && (0, Rd.e)(this, wH)[wH]((EO => {
          EO.crop(OO, yO)
        }))
      }
      beginSave() {
        const OO = (0, Rd.e)(this, QH)[QH];
        if ((0, Rd.e)(this, QH)[QH] = null, null !== OO && OO !== (0, Rd.e)(this, HH)[HH]) return null;
        let yO = 0,
          EO = null;
        if ((0, Rd.e)(this, bH)[bH](((OO, kO) => {
            yO = OO.save(), 0 !== yO && (EO = new Uint8Array(kO.buffer, OO.GEO(), OO.ZEO()).slice())
          })), 0 === yO || !EO) return null;
        const kO = {
          headLen: yO,
          editState: EO,
          givenUp: () => (0, Rd.e)(this, dH)[dH] === kO,
          head: (OO, yO) => {
            if ((0, Rd.e)(this, nH)[nH] !== kO || !(0, Rd.e)(this, gH)[gH]) return null;
            let EO = null;
            return (0, Rd.e)(this, bH)[bH](((kO, LO) => {
              const zO = kO.vEO();
              0 !== zO && OO >= 0 && yO >= 0 && OO + yO <= zO && (EO = new Uint8Array(LO.buffer, kO.JEO() + OO, yO))
            })), EO
          },
          end: () => {
            if ((0, Rd.e)(this, nH)[nH] !== kO) return;
            (0, Rd.e)(this, nH)[nH] = null, (0, Rd.e)(this, dH)[dH] = null, (0, Rd.e)(this, bH)[bH]((OO => {
              OO.pEO()
            }));
            const OO = (0, Rd.e)(this, BH)[BH];
            (0, Rd.e)(this, BH)[BH] = null, "unload" === OO ? (0, Rd.e)(this, hH)[hH]() : "drop" === OO && (0, Rd.e)(this, VH)[VH]()
          }
        };
        return (0, Rd.e)(this, nH)[nH] = kO, kO
      }
      askSave() {
        (0, Rd.e)(this, QH)[QH] = (0, Rd.e)(this, HH)[HH]
      }
      setSpeed(OO) {
        (0, Rd.e)(this, wH)[wH]((yO => {
          yO.jEO(OO)
        }))
      }
      setCameraMode(OO) {
        (0, Rd.e)(this, wH)[wH]((yO => {
          yO.sEO(OO)
        }))
      }
      close() {
        (0, Rd.e)(this, wH)[wH]((OO => {
          OO.close()
        }))
      }
      stop() {
        (0, Rd.e)(this, LH)[LH]++, (0, Rd.e)(this, gH)[gH] && ((0, Rd.e)(this, bH)[bH]((OO => {
          OO.close()
        })), (0, Rd.e)(this, yH)[yH]) ? (0, Rd.e)(this, BH)[BH] = "unload" : (0, Rd.e)(this, hH)[hH]()
      }
    }

    function KH() {
      (0, Rd.e)(this, VH)[VH](), (0, Rd.e)(this, kH)[kH] || ((0, Rd.e)(this, OH)[OH] = null, this.deps.unload())
    }

    function cH() {
      (0, Rd.e)(this, bH)[bH]((OO => {
        OO.free()
      })), (0, Rd.e)(this, yH)[yH] = null, (0, Rd.e)(this, EH)[EH] = null
    }
    async function FH(OO, yO) {
      return await this.deps.staleOr(OO, (() => {}), {
        beforeReload: yO
      }) ? "reloading" : tO.id.ModuleLoad
    }

    function fH() {
      return null !== (0, Rd.e)(this, nH)[nH] && (0, Rd.e)(this, dH)[dH] !== (0, Rd.e)(this, nH)[nH]
    }

    function GH(OO) {
      return null === (0, Rd.e)(this, BH)[BH] && (0, Rd.e)(this, bH)[bH](OO)
    }

    function ZH(OO) {
      const yO = (0, Rd.e)(this, yH)[yH],
        EO = (0, Rd.e)(this, EH)[EH];
      return !(!yO || !EO) && (0, Rd.e)(this, DH)[DH]((() => {
        OO(yO, EO)
      }))
    }

    function vH(OO) {
      if ((0, Rd.e)(this, kH)[kH]) return !1;
      try {
        return OO(), !0
      } catch (yO) {
        return (0, Rd.e)(this, UH)[UH](yO), !1
      }
    }

    function JH(OO) {
      if (!(OO instanceof WebAssembly.RuntimeError)) throw OO;
      (0, Rd.e)(this, kH)[kH] = !0, (0, Rd.e)(this, yH)[yH] = null, (0, Rd.e)(this, EH)[EH] = null, (0, Rd.e)(this, OH)[OH] = null, this.deps.crash(this.deps.markTrapped(OO)), this.deps.core.NOO(tO.id.ModuleTrap)
    }
    var pH = EO(8962),
      mH = EO(43194);
    const jH = "[bloxd-wasm-client]";
    const sH = String(rn);

    function oH(OO) {
      return null === OO || OO === sH ? void 0 : OO
    }

    function iH(OO) {
      var yO, EO, kO, LO, zO, nO, BO;
      switch (OO.what) {
        case tO.od.FlyingText: {
          let yO;
          try {
            yO = JSON.parse(OO.contentJson)
          } catch (HO) {
            return void console.warn(`${jH} a replay's flying text isn't JSON`, HO)
          }
          dO.l.Bh("forceFlyingMiddleMessage", {
            content: yO,
            jO: OO.jO,
            angle: OO.angle,
            sO: OO.sO
          });
          break
        }
        case tO.od.PlayerKilled:
          (0, mH.f)({
            kind: "killed",
            body: {
              deadEId: null !== (yO = oH(OO.dead)) && void 0 !== yO ? yO : "",
              killerEId: oH(OO.killer),
              withItem: null !== (EO = OO.withItem) && void 0 !== EO ? EO : "",
              killstreak: OO.killstreak
            }
          });
          break;
        case tO.od.Killfeed:
          (0, mH.f)({
            kind: "custom",
            body: {
              killer: {
                eId: oH(OO.killerId),
                name: null !== (kO = OO.killerName) && void 0 !== kO ? kO : void 0,
                colour: null !== (LO = OO.killerColour) && void 0 !== LO ? LO : void 0
              },
              victim: {
                eId: oH(OO.victimId),
                name: null !== (zO = OO.victimName) && void 0 !== zO ? zO : void 0,
                colour: null !== (nO = OO.victimColour) && void 0 !== nO ? nO : void 0
              },
              withItem: null !== (BO = OO.withItem) && void 0 !== BO ? BO : ""
            }
          })
      }
    }
    const lH = "[bloxd-wasm-client]";

    function TH(OO) {
      if (void 0 === OO || null === OO || "" === OO) return null;
      const yO = Number(OO);
      return Number.isInteger(yO) && yO > rn && yO <= 2147483647 ? yO : null
    }

    function uH(OO) {
      return {
        id: TH(OO.eId),
        name: "string" === typeof OO.name ? OO.name : null,
        colour: "string" === typeof OO.colour ? OO.colour : null
      }
    }

    function qH(OO) {
      const yO = (0, Ld.j)(Oz.vc.PlayerKilled, (yO => {
          var EO, kO;
          const LO = (0, kd.i)(yO);
          if (!(0, kd.e)(LO)) return;
          const {
            deadEId: zO,
            killerEId: nO,
            withItem: dO,
            killstreak: BO
          } = LO;
          OO.recordPlayerKilled(null !== (EO = TH(zO)) && void 0 !== EO ? EO : rn, null !== (kO = TH(nO)) && void 0 !== kO ? kO : rn, "number" === typeof BO ? BO : 0, "string" === typeof dO ? dO : "")
        })),
        EO = (0, Ld.j)(Oz.vc.CustomKillfeed, (yO => {
          const EO = (0, kd.i)(yO);
          if (!(0, kd.e)(EO) || !(0, kd.e)(EO.killer) || !(0, kd.e)(EO.victim)) return;
          const {
            killer: kO,
            victim: LO,
            withItem: zO
          } = EO;
          OO.recordKillfeed(uH(kO), uH(LO), "string" === typeof zO ? zO : null)
        }));
      return () => {
        yO(), EO()
      }
    }

    function xH(OO) {
      let yO = null;
      const EO = () => {
        const {
          enableClipping: EO,
          clipDurationSeconds: kO
        } = AE.e.get("clientEscMenuOptions"), LO = `${EO}:${kO}`;
        LO !== yO && (yO = LO, OO.recorder.setPrefs(EO, kO))
      };
      return EO(), (0, dO.n)("appManagerUpdated|clientEscMenuOptions", EO)
    }
    const NH = "replayModule",
      IH = "recorderModule",
      YH = 64 << 20;

    function XH(OO, yO, EO) {
      return function() {
        return OO.isStopped ? EO : yO(...arguments)
      }
    }
    const aH = {
      open: () => Promise.reject(new Error(qn.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function CH() {
      return EO.e(89).then((() => EO(65145)))
    }

    function PH(OO) {
      (0, qn.i)({
        text: OO,
        type: "Error"
      })
    }
    class rH {
      constructor(OO) {
        this.deps = OO, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: yO,
          api: kO,
          core: LO
        } = OO, nO = () => OO.memory().buffer, dO = () => yO.isStopped ? null : yO.rings.cmd, BO = XH(yO, ((OO, yO) => LO.oOO(OO, yO)), 0), HO = () => LO.POO();
        let QO = null;
        this.replay = new RH({
          core: {
            YOO: XH(yO, (OO => LO.YOO(OO)), -1),
            oOO: BO,
            POO: HO,
            NOO: XH(yO, (OO => {
              LO.NOO(OO)
            }), void 0)
          },
          coreBuffer: nO,
          load: async () => (QO = await EO.e(90).then((() => EO(65157))), QO.loadReplayModule()),
          unload: () => {
            var OO;
            null === (OO = QO) || void 0 === OO || OO.unloadReplayModule()
          },
          markTrapped: OO => QO ? QO.markReplayTrapped(OO) : new Error(String(OO)),
          staleOr: (yO, EO, kO) => OO.staleOr(NH, yO, EO, kO),
          crash: yO => {
            OO.reportFault(NH, yO)
          }
        });
        let hO = null;
        this.recorder = new GB({
          core: {
            iOO: XH(yO, (OO => LO.iOO(OO)), 0),
            lOO: XH(yO, (OO => LO.lOO(OO)), 0),
            oOO: BO,
            POO: HO
          },
          coreCommand: (OO, yO) => {
            var EO, kO;
            return null !== (EO = null === (kO = dO()) || void 0 === kO ? void 0 : kO.writeCmd(OO, 0, yO)) && void 0 !== EO && EO
          },
          coreBuffer: nO,
          load: async () => (hO = await CH(), hO.loadRecorderModule()),
          prefetch: () => {
            CH().then((OO => OO.prefetchRecorderModule())).catch((OO => {
              console.warn(`${lH} the recorder module didn't prefetch, so a save loads it:`, OO)
            }))
          },
          unload: () => {
            var OO;
            null === (OO = hO) || void 0 === OO || OO.unloadRecorderModule()
          },
          markTrapped: OO => hO ? hO.markRecorderTrapped(OO) : new Error(String(OO)),
          memoryBytes: () => {
            var OO, yO;
            return null !== (OO = null === (yO = hO) || void 0 === yO ? void 0 : yO.recorderMemoryBytes()) && void 0 !== OO ? OO : 0
          },
          staleOr: (yO, EO) => OO.staleOr(IH, yO, EO),
          crash: yO => {
            OO.reportFault(IH, yO)
          },
          allowed: () => !0 === OO.options.get("canRecordReplays"),
          failed: OO => {
            this.runtime.recorder.stopped(), PH(OO)
          },
          events: (OO, yO) => {
            this.runtime.recorderEvents(OO, yO)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: PH,
          unixNow: () => Date.now()
        });
        const VO = new Pn({
          core: {
            ByO: XH(yO, (OO => LO.ByO(OO)), 0),
            qOO: XH(yO, (() => {
              LO.qOO()
            }), void 0),
            YV: XH(yO, (() => LO.YV()), 0),
            XOO: XH(yO, (() => LO.XOO()), 0)
          },
          buffer: nO,
          apiView: () => kO.apiView,
          cmd: dO,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new MB({
          api: kO,
          cmd: dO,
          loadHook: SB,
          onError: OO => {
            console.warn(`${lH} the recorded game's replay hooks:`, OO)
          }
        });
        const tO = new Ed({
          client: VO,
          buffer: nO,
          setHoldDraws: OO => {
            yO.setHoldDraws(OO)
          },
          notify: qn.i,
          onRecorderState: () => {
            var OO;
            null === (OO = (0, Nn.d)()) || void 0 === OO || OO.recorderChanged()
          },
          onViewerChange: () => {
            var OO;
            null === (OO = (0, Nn.d)()) || void 0 === OO || OO.viewerChanged()
          },
          onReplayOption: yO => {
            ! function(OO, yO) {
              var EO, kO;
              const LO = Oz.Eb[yO.key];
              if (void 0 === LO) return;
              let zO = null !== (EO = yO.value) && void 0 !== EO ? EO : JSON.parse(JSON.stringify(null !== (kO = pH.b[LO]) && void 0 !== kO ? kO : null));
              if (null !== yO.value && yO.key < Oz.$b.Environment && "string" === typeof zO) try {
                zO = JSON.parse(zO)
              } catch (nO) {
                return void console.warn(`${jH} a replay's ${LO} isn't JSON`, nO)
              }
              OO.applyNewClientOptions({
                [LO]: zO
              })
            }(OO.options, yO)
          },
          onReplayUiEvent: iH,
          onReplayOpened: yO => {
            this.entityHooks.opened((0, zO.Cb)(yO)), OO.replayShaderPack(yO)
          },
          meshPending: () => {
            var OO, EO;
            return null !== (OO = null === (EO = yO.lastHeader) || void 0 === EO ? void 0 : EO.renderPending) && void 0 !== OO ? OO : 0
          },
          viewerOpen: xn.c,
          download: OO => {
            (0, Tn.k)(OO)
          },
          canDownload: Tn.j
        });
        this.runtime = tO, kO.replay = tO.sink, (0, Nn.r)(tO);
        const gO = new dd({
          live: () => {
            var OO;
            return !yO.isStopped && !0 === (null === (OO = tO.currentViewer) || void 0 === OO ? void 0 : OO.inPlayback)
          },
          cmd: dO,
          dragScale: Dd
        });
        this.freecam = gO, (0, Nn.o)(gO), this.recordedOptions = function(OO, yO) {
          const EO = Oz.Eb,
            kO = EO.map(((EO, kO) => yO.subscribe(EO, (yO => {
              OO.setOption(kO, yO)
            }))));
          return {
            sendAll() {
              OO.setAllOptions(EO.map((OO => yO.get(OO))))
            },
            stop() {
              for (const OO of kO) OO()
            }
          }
        }(tO.recorder, OO.options), this.stops = [(0, Qz.p)((OO => {
          gO.flush();
          try {
            this.replay.beforeFrame(OO)
          } catch (yO) {
            this.deps.reportFault("replayFrame", yO)
          }
        })), (0, Qz.D)(((OO, yO) => {
          try {
            this.recorder.afterFrame(), yO && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (EO) {
            this.deps.reportFault("recorderFrame", EO)
          }
          try {
            tO.afterFrame(OO)
          } catch (EO) {
            this.deps.reportFault("replayRuntime", EO)
          }
        })), xH(tO), () => {
          this.recordedOptions.stop()
        }, qH(tO.recorder), (0, zd.f)((OO => {
          let {
            action: yO,
            down: EO
          } = OO;
          var kO;
          EO && (null === (kO = (0, Nn.d)()) || void 0 === kO || kO.keyDown(yO))
        }))];
        const wO = () => {
          const OO = tO.currentViewer;
          return !0 === (null === OO || void 0 === OO ? void 0 : OO.isOpen) ? OO : null
        };
        (0, un.g)({
          open: (OO, yO) => this.open(OO, yO),
          replayKey: () => {
            var OO, yO;
            return null !== (OO = null === (yO = wO()) || void 0 === yO ? void 0 : yO.id) && void 0 !== OO ? OO : null
          },
          maxBytes: YH,
          saveRefusal: () => {
            var OO, yO;
            return null !== (OO = null === (yO = wO()) || void 0 === yO ? void 0 : yO.saveRefusal) && void 0 !== OO ? OO : null
          },
          encode: () => {
            var OO, yO;
            return null !== (OO = null === (yO = wO()) || void 0 === yO ? void 0 : yO.save()) && void 0 !== OO ? OO : Promise.resolve(null)
          },
          fileHandle: () => {
            var OO, yO;
            return null !== (OO = null === (yO = tO.currentViewer) || void 0 === yO ? void 0 : yO.fileHandle) && void 0 !== OO ? OO : null
          },
          markSaved: (OO, yO) => {
            var EO;
            null === (EO = tO.currentViewer) || void 0 === EO || EO.markSaved(OO, yO)
          }
        })
      }
      netEvent(OO) {
        if ("connection" === OO.type)
          if (OO.phase === tO.C.Activated) {
            this.activeConn = OO.conn;
            const yO = this.deps.sessionInfo(OO.conn);
            null !== yO && (this.runtime.activated({
              lobbyType: (0, pO.n)(yO.lobbyName),
              gameNameWithVariation: yO.gameNameWithVariation,
              lobbyName: yO.lobbyName
            }), this.recordedOptions.sendAll())
          } else OO.phase !== tO.C.Left && OO.phase !== tO.C.Closed || OO.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const OO of this.stops) OO();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Nn.h)() === this.runtime && (0, Nn.r)(null), (0, Nn.g)() === this.freecam && (0, Nn.o)(null), (0, un.g)(aH), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(OO, yO) {
        const {
          running: EO
        } = this.deps;
        if (EO.isStopped) throw new Error(qn.c.coreStopped.text);
        if (OO.byteLength > YH) throw new Error(qn.c.cantOpen.text);
        let kO;
        try {
          kO = await async function(OO) {
            const yO = await OO.loadViewer();
            return yO.inPlayback || (0, Qz.O)().leaveGame(null), yO
          }(this.runtime)
        } catch (LO) {
          throw console.warn(`${lH} the replay viewer didn't load`, LO), new Error(qn.c.viewerLoadFailed.text)
        }
        if (EO.isStopped) throw new Error(qn.c.coreStopped.text);
        await kO.open(OO, yO)
      }
    }
    var WH = EO(40519),
      AH = EO(40606),
      eH = EO(43073),
      SH = EO(43138),
      MH = EO(3174);

    function OQ(OO) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const yO = URL.createObjectURL(new Blob([OO], {
        type: "text/javascript"
      }));
      let EO;
      try {
        EO = new Worker(yO)
      } catch (kO) {
        throw URL.revokeObjectURL(yO), kO
      }
      return {
        worker: EO,
        stop: () => {
          EO.terminate(), URL.revokeObjectURL(yO)
        }
      }
    }
    const yQ = new class {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OQ;
          this.start = OO, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(OO, yO) {
          return new Promise(((EO, kO) => {
            let LO;
            try {
              var zO;
              LO = null !== (zO = this.running) && void 0 !== zO ? zO : this.started()
            } catch (BO) {
              return void kO(BO)
            }
            const nO = this.nextJob++;
            this.jobs.set(nO, {
              resolve: EO,
              reject: kO
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const dO = OO.slice();
            LO.worker.postMessage({
              job: nO,
              png: dO.buffer,
              maxSide: yO
            }, [dO.buffer])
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
          const yO = null !== OO && void 0 !== OO ? OO : {},
            EO = "number" === typeof yO.job ? this.jobs.get(yO.job) : void 0;
          if (void 0 === EO) return;
          this.jobs.delete(yO.job);
          const {
            width: kO,
            height: LO,
            texels: zO
          } = yO;
          "number" === typeof kO && "number" === typeof LO && zO instanceof Uint8Array && zO.length === kO * LO && kO > 0 ? EO.resolve({
            texels: zO,
            width: kO,
            height: LO
          }) : EO.reject(new Error("string" === typeof yO.error ? yO.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(OO) {
          const yO = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const EO = [...this.jobs.values()];
          this.jobs.clear();
          for (const kO of EO) kO.reject(null !== OO && void 0 !== OO ? OO : new Error("the R8 texels worker stopped"));
          null === yO || void 0 === yO || yO.stop()
        }
      },
      EQ = {
        takes: eH.v,
        decode: (OO, yO) => yQ.decode(OO, yO),
        register: OO => {
          let {
            texels: yO,
            width: EO,
            height: kO
          } = OO;
          return (0, eH.o)(yO, EO, kO)
        }
      },
      kQ = new Set;

    function LQ(OO, yO) {
      const EO = yO instanceof Error ? yO.message : String(yO);
      !kQ.has(EO) && kQ.size < 4 && (kQ.add(EO), console.warn(`skyTexels: ${OO} didn't decode to R8 texels; the stars load as bitmaps`, yO))
    }
    const zQ = [1e3, 3e3, 9e3],
      nQ = 1024;
    class dQ {
      constructor(OO) {
        this.host = OO, this.sets = new Map, this.table = [], this.generation = 0, this.zt = !1
      }
      onEvent(OO) {
        const yO = function(OO) {
          if (OO.byteLength !== tO.Dd) return null;
          const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
          return {
            want: yO.getUint16(0, !0),
            release: yO.getUint16(2, !0)
          }
        }(OO);
        yO && !this.zt && (yO.release !== tO.Gd && this.release(yO.release), yO.want !== tO.Gd && this.want(yO.want))
      }
      reset(OO) {
        if (!this.zt) {
          for (const [OO, yO] of this.sets) "ready" === yO.state && this.releaseAll(yO.distinct), this.sets.delete(OO);
          this.table = OO, this.generation++
        }
      }
      dispose() {
        if (this.zt) return;
        this.zt = !0, this.generation++, this.table = [];
        const OO = [...this.sets.values()];
        this.sets.clear();
        let yO = null;
        for (const kO of OO)
          for (const OO of "ready" === kO.state ? kO.distinct : []) try {
            this.host.o4(OO)
          } catch (EO) {
            yO ??= {
              error: EO
            }
          }
        if (yO) throw yO.error
      }
      isReady(OO) {
        var yO;
        return "ready" === (null === (yO = this.sets.get(OO)) || void 0 === yO ? void 0 : yO.state)
      }
      want(OO) {
        const yO = this.sets.get(OO);
        if ("loading" === (null === yO || void 0 === yO ? void 0 : yO.state)) return yO.wanted = !0, void this.capAnswer(OO, yO);
        if ("ready" === (null === yO || void 0 === yO ? void 0 : yO.state)) return void this.host.sendReady(HQ(OO, yO.images, yO.size));
        const EO = this.table[OO];
        if (!EO || 1 !== EO.urls.length && EO.urls.length !== Oz.qc.CubeFaces) return this.host.sendReady(QQ(OO)), void this.host.onLoadFailed(OO, "", new Error(`no image set ${OO}`));
        const kO = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(OO, kO), this.load(OO, EO, kO, this.generation, 0), this.capAnswer(OO, kO)
      }
      capAnswer(OO, yO) {
        this.host.wait(4e3, (() => {
          this.sets.get(OO) === yO && yO.wanted && this.host.sendReady(QQ(OO))
        }))
      }
      load(OO, yO, EO, kO, LO) {
        const zO = [...new Set(yO.urls)];
        Promise.allSettled(zO.map((OO => this.host.loadImage(OO, yO)))).then((nO => {
          const dO = nO.flatMap((OO => "fulfilled" === OO.status ? [OO.value] : [])),
            BO = kO === this.generation && this.sets.get(OO) === EO,
            HO = nO.findIndex((OO => "rejected" === OO.status));
          if (!BO || !EO.wanted) return this.zt ? void this.releaseAfterDispose(dO.map(BQ)) : (this.releaseAll(dO.map(BQ)), void(BO && this.sets.delete(OO)));
          HO < 0 ? this.loaded(OO, yO, zO, dO) : (this.releaseAll(dO.map(BQ)), this.host.sendReady(QQ(OO)), LO < zQ.length ? this.host.wait(zQ[LO], (() => {
            kO === this.generation && this.sets.get(OO) === EO && (EO.wanted ? this.load(OO, yO, EO, kO, LO + 1) : this.sets.delete(OO))
          })) : (this.sets.delete(OO), this.host.onLoadFailed(OO, zO[HO], nO[HO].reason)))
        }))
      }
      loaded(OO, yO, EO, kO) {
        const [LO] = kO, zO = [LO.width, LO.height], nO = kO.every((OO => OO.width === zO[0] && OO.height === zO[1])), dO = yO.urls.length === Oz.qc.CubeFaces;
        if (!nO || zO[0] <= 0 || zO[1] <= 0 || zO[0] > 65535 || zO[1] > 65535 || dO && zO[0] !== zO[1]) {
          this.releaseAll(kO.map(BQ)), this.sets.delete(OO), this.host.sendReady(QQ(OO));
          const EO = kO.map((OO => `${OO.width}x${OO.height}`));
          return void this.host.onLoadFailed(OO, yO.urls[0], new Error(`set ${OO}'s images can't make its texture: ${EO.join(", ")}`))
        }
        const BO = yO.urls.map((OO => kO[EO.indexOf(OO)].id)),
          HO = kO.map(BQ);
        this.sets.set(OO, {
          state: "ready",
          images: BO,
          distinct: HO,
          size: zO
        }), this.host.sendReady(HQ(OO, BO, zO))
      }
      release(OO) {
        const yO = this.sets.get(OO);
        "loading" === (null === yO || void 0 === yO ? void 0 : yO.state) ? yO.wanted = !1: "ready" === (null === yO || void 0 === yO ? void 0 : yO.state) && (this.releaseAll(yO.distinct), this.sets.delete(OO))
      }
      releaseAll(OO) {
        for (const yO of OO) this.host.o4(yO)
      }
      releaseAfterDispose(OO) {
        for (const yO of OO) try {
          this.host.o4(yO)
        } catch {}
      }
    }

    function BQ(OO) {
      return OO.id
    }

    function HQ(OO, yO, EO) {
      const kO = new Uint8Array(Oz.qc.SkyImagesReadyBytes),
        LO = new DataView(kO.buffer);
      return LO.setUint16(0, OO, !0), LO.setUint16(2, yO.length, !0), LO.setUint16(4, EO[0], !0), LO.setUint16(6, EO[1], !0), yO.slice(0, Oz.qc.CubeFaces).forEach(((OO, yO) => {
        LO.setUint32(8 + 4 * yO, OO, !0)
      })), kO
    }

    function QQ(OO) {
      const yO = new Uint8Array(Oz.qc.SkyImagesReadyBytes),
        EO = new DataView(yO.buffer);
      return EO.setUint16(0, OO, !0), EO.setUint16(2, Oz.qc.Failed, !0), yO
    }
    let hQ = Promise.resolve();
    async function VQ(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EQ;
      const {
        orientation: kO
      } = yO;
      let LO;
      try {
        LO = await (0, MH.z)(OO)
      } catch (dO) {
        throw new eH.c("fetch", OO, {
          cause: dO
        })
      }
      if (!0 === yO.r8 && "none" === kO && EO.takes()) {
        const yO = await async function(OO, yO, EO, kO) {
          let LO;
          try {
            LO = await kO.decode(OO, EO)
          } catch (nO) {
            return LQ(yO, nO), null
          }
          const zO = kO.register(LO);
          return null === zO ? (LQ(yO, new Error("the renderer no longer takes R8 texels")), null) : {
            id: zO,
            width: LO.width,
            height: LO.height
          }
        }(LO, OO, 1024, EO);
        if (null !== yO) return yO
      }
      const zO = hQ.then((() => async function(OO, yO) {
        const EO = new Blob([OO.slice()]);
        let kO = await createImageBitmap(EO, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: yO
        });
        const LO = nQ / Math.max(kO.width, kO.height);
        if (LO < 1) {
          const OO = kO;
          try {
            kO = await createImageBitmap(OO, {
              resizeWidth: Math.max(1, Math.round(OO.width * LO)),
              resizeHeight: Math.max(1, Math.round(OO.height * LO)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            OO.close()
          }
        }
        return kO
      }(LO, kO)));
      let nO;
      hQ = zO.catch((() => {}));
      try {
        nO = await zO
      } catch (dO) {
        throw new eH.c("decode", OO, {
          cause: dO
        })
      }
      return {
        id: (0, eH.l)(nO),
        width: nO.width,
        height: nO.height
      }
    }
    var tQ = EO(2799),
      gQ = EO(37461),
      wQ = (EO(877), EO(5498));
    const bQ = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function DQ(OO) {
      return OO.map((OO => OO.replace(bQ, "/textures/skyBoxes/$1/1024/$2")))
    }
    const UQ = tQ.c.length,
      RQ = new Set([...tQ.c, "earth"]);

    function KQ(OO) {
      const yO = [],
        EO = [],
        kO = (OO, kO) => {
          if ("custom" === kO.type) {
            EO.push({
              id: OO,
              kind: Oz.qc.KindCustom,
              set: yO.length,
              earth: null
            });
            const LO = [kO.px, kO.py, kO.pz, kO.nx, kO.ny, kO.nz];
            yO.push({
              urls: DQ(LO),
              orientation: "none"
            })
          } else EO.push({
            id: OO,
            kind: Oz.qc.KindEarth,
            set: 0,
            earth: kO
          })
        };
      tQ.c.forEach(((yO, EO) => {
        var LO;
        kO(EO, null !== (LO = cQ(OO[yO])) && void 0 !== LO ? LO : gQ.n[yO])
      }));
      const LO = cQ(OO.earth);
      "earth" === (null === LO || void 0 === LO ? void 0 : LO.type) && kO(UQ, LO);
      const zO = new TextEncoder,
        nO = [],
        dO = [];
      for (const [tO, gO] of Object.entries(OO)) {
        const OO = RQ.has(tO) ? null : cQ(gO);
        if (null === OO) continue;
        const yO = zO.encode(tO);
        yO.length > 255 ? dO.push(`Ignoring texture pack skybox ${tO}, whose name is over 255 bytes`) : nO.length === Oz.qc.MaxAdded ? dO.push(`Ignoring texture pack skybox ${tO}, past the ${Oz.qc.MaxAdded} skies a pack can add`) : (nO.push(yO), kO(Oz.qc.AddedId, OO))
      }
      const BO = yO.length;
      yO.push({
        urls: gQ.h.map((OO => gQ.j + OO)),
        orientation: "none",
        r8: !0
      }), yO.push({
        urls: [gQ.l],
        orientation: "flipY"
      }), yO.push({
        urls: [gQ.e],
        orientation: "flipY"
      });
      const HO = Oz.qc.SkyTableHeaderBytes + EO.length * Oz.qc.SkyTableEntryBytes,
        QO = new Uint8Array(HO + nO.reduce(((OO, yO) => OO + 1 + yO.length), 0)),
        hO = new DataView(QO.buffer);
      hO.setUint16(0, BO, !0), hO.setUint16(2, BO + 1, !0), hO.setUint16(4, BO + 2, !0), hO.setUint16(6, EO.length, !0), EO.forEach(((OO, yO) => {
        const EO = Oz.qc.SkyTableHeaderBytes + yO * Oz.qc.SkyTableEntryBytes;
        hO.setUint16(EO, OO.id, !0), hO.setUint8(EO + 2, OO.kind);
        const kO = EO + 4;
        OO.earth ? function(OO, yO, EO) {
          const kO = OO;
          let LO = 0,
            zO = 0;
          for (const [nO, dO] of FQ) {
            const OO = kO[nO];
            "number" === typeof OO && Number.isFinite(OO) && (yO.setFloat32(EO + 4 * dO, OO, !0), LO |= 1 << dO)
          }
          for (const [nO, dO, BO] of fQ) {
            const OO = kO[nO];
            Array.isArray(OO) && 3 === OO.length && OO.every((OO => "number" === typeof OO && Number.isFinite(OO))) && (OO.forEach(((OO, kO) => {
              yO.setFloat32(EO + BO + 4 * kO, OO, !0)
            })), LO |= dO)
          }
          GQ.forEach(((OO, zO) => {
            let [nO, dO] = OO;
            const BO = kO[nO];
            "number" === typeof BO && Number.isFinite(BO) && (yO.setFloat32(EO + Oz.w.CameraOffsetAt + 4 * zO, BO, !0), LO |= dO)
          }));
          for (const [nO, dO] of ZQ) {
            const OO = kO[nO];
            null !== OO && void 0 !== OO && (LO |= dO, OO && (zO |= dO >>> 14))
          }
          yO.setUint32(EO + Oz.w.PresentAt, LO, !0), yO.setUint8(EO + Oz.w.FlagsAt, zO)
        }(OO.earth, hO, kO) : hO.setUint16(kO, OO.set, !0)
      }));
      let VO = HO;
      for (const tO of nO) QO[VO] = tO.length, QO.set(tO, VO + 1), VO += 1 + tO.length;
      return {
        payload: QO,
        sets: yO,
        leftOut: dO
      }
    }

    function cQ(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const yO = OO;
      if ("earth" === yO.type) return OO;
      return "custom" === yO.type && ["px", "py", "pz", "nx", "ny", "nz"].every((OO => {
        const EO = yO[OO];
        return "string" === typeof EO && EO.length > 0
      })) ? OO : null
    }
    const FQ = [
        ["inclination", Oz.w.Inclination],
        ["turbidity", Oz.w.Turbidity],
        ["luminance", Oz.w.Luminance],
        ["rayleigh", Oz.w.Rayleigh],
        ["mieCoefficient", Oz.w.MieCoefficient],
        ["mieDirectionalG", Oz.w.MieDirectionalG],
        ["distance", Oz.w.Distance],
        ["azimuth", Oz.w.Azimuth]
      ],
      fQ = [
        ["sunPosition", Oz.w.SunPosition, Oz.w.SunPositionAt],
        ["up", Oz.w.Up, Oz.w.UpAt],
        ["vertexTint", Oz.w.VertexTint, Oz.w.VertexTintAt]
      ],
      GQ = [
        ["xCameraOffset", Oz.w.CameraOffsetX],
        ["yCameraOffset", Oz.w.CameraOffsetY],
        ["zCameraOffset", Oz.w.CameraOffsetZ]
      ],
      ZQ = [
        ["useSunPosition", Oz.w.UseSunPosition],
        ["dithering", Oz.w.Dithering],
        ["infiniteDistance", Oz.w.InfiniteDistance]
      ];

    function vQ(OO, yO, EO) {
      const kO = new pQ({
        writeCmd: OO,
        warn: yO,
        followPack: JQ(EO, yO)
      });
      return kO.start(), kO
    }

    function JQ(OO, yO) {
      return EO => {
        let kO = () => {};
        const LO = OO((OO => {
          kO(), kO = () => {}, null !== OO ? kO = OO.subscribe((OO => {
            EO(function(OO, yO, EO) {
              if ("object" !== typeof OO || null === OO) return null;
              const kO = OO.skyBoxes;
              if ("object" !== typeof kO || null === kO) return null;
              if ("player" === yO) return kO;
              return Object.fromEntries(Object.entries(kO).filter((OO => {
                let [yO, kO] = OO;
                return !! function(OO) {
                  if ("object" !== typeof OO || null === OO) return !1;
                  return "earth" === OO.type || Object.entries(OO).every((OO => {
                    let [yO, EO] = OO;
                    return "type" === yO || ("" === (kO = EO) || null !== function(OO) {
                      var yO, EO, kO;
                      return "string" !== typeof OO ? null : null !== (yO = null === (EO = mQ.exec(OO)) || void 0 === EO || null === (kO = EO.groups) || void 0 === kO ? void 0 : kO.base64) && void 0 !== yO ? yO : null
                    }(kO));
                    var kO
                  }))
                }(kO) || (EO(`Ignoring texture pack skybox ${yO}, whose faces are not all data URLs`, null), !1)
              })))
            }(OO.pack, null === OO.gameSource ? "player" : "customGame", yO))
          })) : EO(null)
        }));
        return () => {
          LO(), kO()
        }
      }
    }
    class pQ {
      constructor(OO) {
        var yO, EO, kO;
        this.host = OO, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.zt = !1, this.wait = null !== (yO = OO.wait) && void 0 !== yO ? yO : (OO, yO) => {
          setTimeout(yO, OO)
        }, this.loader = new dQ({
          loadImage: null !== (EO = OO.loadImage) && void 0 !== EO ? EO : VQ,
          o4: null !== (kO = OO.o4) && void 0 !== kO ? kO : eH.r,
          sendReady: OO => {
            this.queue.push({
              kind: Oz.qc.SkyImagesReady,
              payload: OO
            })
          },
          onLoadFailed: (yO, EO, kO) => {
            OO.warn(`sky image set ${yO} (${EO}) didn't load: the last sky stays`, kO)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(SH.b, (() => {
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
        this.zt = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(OO) {
        if (this.zt) return;
        const yO = KQ(OO);
        if (!(this.written && (EO = this.written, kO = yO, EO.payload.length === kO.payload.length && EO.payload.every(((OO, yO) => OO === kO.payload[yO])) && EO.sets.length === kO.sets.length && EO.sets.every(((OO, yO) => {
            const EO = kO.sets[yO];
            return OO.orientation === EO.orientation && OO.urls.length === EO.urls.length && OO.urls.every(((OO, yO) => OO === EO.urls[yO]))
          }))))) {
          var EO, kO;
          for (const OO of yO.leftOut) this.host.warn(OO, null);
          this.written = yO, this.loader.reset(yO.sets), this.queue = this.queue.filter((OO => OO.kind !== Oz.qc.SkyImagesReady)), this.queue.push({
            kind: Oz.qc.SkyTable,
            payload: yO.payload
          })
        }
      }
    }
    const mQ = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var jQ = EO(3751),
      sQ = EO(3745),
      oQ = EO(872),
      iQ = EO(797),
      lQ = EO(5432),
      TQ = EO(5453),
      uQ = EO(846),
      qQ = EO(849),
      xQ = EO(5493),
      NQ = EO(5519),
      IQ = EO(5531),
      YQ = EO(5622),
      XQ = EO(718),
      aQ = EO(5361),
      CQ = EO(5619),
      PQ = EO(922),
      rQ = EO(5341),
      WQ = EO(40896),
      AQ = EO(40845),
      eQ = EO(1618);
    class SQ {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Ld.j)(Zz.P, (OO => {
          this.onReply((0, kd.f)(Zz.P, OO), performance.now())
        }))
      }
      onFrame(OO, yO) {
        null === this.id ? this.id = OO : OO !== this.id && (this.id = OO, this.sentMs = document.hidden ? null : yO)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(OO, yO) {
        OO === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(yO - this.sentMs), (0, eQ.l)(this.roundTripMs, yO), this.sentMs = null)
      }
      take() {
        const OO = this.roundTripMs;
        return this.roundTripMs = null, OO
      }
      stop() {
        this.stopReplies()
      }
    }
    class MQ {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(OO, yO, EO, kO) {
        const LO = OO - this.sampled >>> 0,
          zO = yO - this.timed >>> 0,
          nO = EO - this.frameUs >>> 0,
          dO = this.primed;
        return this.sampled = OO, this.timed = yO, this.frameUs = EO, this.primed = !0, !(!dO || LO > 64 || zO > 64) && (kO && nO <= 1e6 * zO && (this.windowTimed += zO, this.windowUs += nO), kO && LO > 0)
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
    const Oh = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class yh {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(OO, yO) {
        const EO = Math.min(4096, this.count + yO);
        this.samples.fill(OO, this.count, EO), this.count = EO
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
        const yO = this.samples.subarray(0, OO).sort(),
          EO = EO => yO[Math.min(OO - 1, Math.floor(EO * OO))];
        return {
          lagP50Ms: EO(.5),
          lagP90Ms: EO(.9)
        }
      }
    }
    class Eh {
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
          yO = OO >= 60 ? this.held / OO : null;
        return this.clear(), yO
      }
    }
    class kh {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new yh, this.frames = new Eh
      }
      onFrame(OO, yO, EO) {
        const kO = OO.headerWord(Oz.I.Pacing),
          LO = OO.headerWord(Oz.I.PacingLagUs),
          zO = (kO >>> Oz.gb.LagsShift) - (this.word >>> Oz.gb.LagsShift) & Oz.gb.CountMask,
          nO = zO > 0 ? (LO - this.lagUs >>> 0) / zO / 1e3 : 0,
          dO = this.primed && zO <= 64 && nO <= 6e4;
        this.word = kO, this.lagUs = LO, this.primed = !0, yO && this.atDefault() && (dO && zO > 0 && this.lags.add(nO, zO), "paced" === EO ? this.frames.add("held") : "drawn" === EO && this.frames.add("drawn"))
      }
      onPeekHeld(OO) {
        OO && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & Oz.gb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(OO) {
        return OO ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Oh)
      }
    }
    var Lh = EO(5480),
      zh = EO(1484),
      nh = EO(1962),
      dh = EO(7262);
    const Bh = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Hh {
      constructor(OO) {
        this.deps = OO, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.hiddenAtMs = OO.startedHiddenAtMs, this.hiddenFromStart = OO.startedHiddenAtMs >= 0
      }
      visibilityChanged(OO, yO) {
        if (OO) return this.end(yO, !0), this.hiddenAtMs = yO, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const EO = yO - this.hiddenAtMs,
          kO = this.hiddenFromStart;
        this.hiddenAtMs = -1, this.hiddenFromStart = !1;
        const LO = this.deps.menuOpen(),
          zO = LO && !this.menuSeen;
        this.menuSeen ||= LO, !this.deps.sampled || EO < 1e3 || this.sent >= 5 || (this.show = {
          showMs: yO,
          hiddenMs: EO,
          startedHidden: kO,
          menuOpen: LO,
          firstMenuShow: zO,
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
        const yO = this.show;
        if (null !== yO) {
          if (yO.firstRafMs < 0) yO.firstRafMs = OO;
          else {
            const EO = OO - yO.lastRafMs;
            yO.firstGapMs < 0 && (yO.firstGapMs = EO), yO.longestGapMs = Math.max(yO.longestGapMs, EO)
          }
          yO.lastRafMs = OO, OO - yO.showMs >= 2e3 && this.end(OO, !1)
        }
      }
      frameRan(OO, yO) {
        const EO = this.show;
        null !== EO && ("skipped" === yO ? EO.frameSkipped = !0 : (0, dh.e)(yO) && EO.coreRenderUs < 0 && (EO.coreRenderUs = OO.headerWord(Oz.I.RenderUs)))
      }
      stop() {
        var OO, yO;
        null === (OO = this.show) || void 0 === OO || null === (yO = OO.longFrames) || void 0 === yO || yO.stop(), this.show = null
      }
      end(OO, yO) {
        const EO = this.show;
        if (null === EO) return;
        this.show = null, this.sent++;
        const kO = {
          hidden_ms: Math.round(EO.hiddenMs),
          window_ms: Math.round(OO - EO.showMs)
        };
        EO.firstRafMs >= 0 && (kO.show_to_first_raf_ms = Math.round(Math.max(0, EO.firstRafMs - EO.showMs))), EO.firstGapMs >= 0 && (kO.first_gap_ms = Math.round(EO.firstGapMs), kO.longest_gap_2s_ms = Math.round(EO.longestGapMs)), null !== EO.longFrames && (kO.loaf_blocking_2s_ms = Math.round(EO.longFrames.blockingBetween(EO.showMs, Math.min(OO, EO.showMs + 2e3))), EO.longFrames.stop()), EO.coreRenderUs >= 0 && (kO.core_render_us = EO.coreRenderUs), this.deps.send({
          values: kO,
          context: {
            client: "wasm",
            renderer: Bh[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== EO.lossesAtShow),
            frame_skipped: String(EO.frameSkipped),
            menu_open_at_show: String(EO.menuOpen),
            first_menu_show_this_page: String(EO.firstMenuShow),
            in_game: String(EO.inGame),
            rehid: String(yO),
            started_hidden: String(EO.startedHidden)
          }
        })
      }
    }

    function Qh() {
      var OO, yO;
      if ("undefined" === typeof PerformanceObserver || null === (OO = null === (yO = PerformanceObserver.supportedEntryTypes) || void 0 === yO ? void 0 : yO.includes("long-animation-frame")) || void 0 === OO || !OO) return null;
      const EO = [],
        kO = OO => {
          EO.push(...OO)
        },
        LO = new PerformanceObserver((OO => {
          kO(OO.getEntries())
        }));
      return LO.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(OO, yO) {
          kO(LO.takeRecords());
          let zO = 0;
          for (const kO of EO) kO.startTime + kO.duration > OO && kO.startTime < yO && (zO += kO.blockingDuration);
          return zO
        },
        stop() {
          LO.disconnect()
        }
      }
    }
    var hh = EO(37913),
      Vh = EO(43003),
      th = EO(37905),
      gh = EO(5455),
      wh = EO(5504);
    const bh = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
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

    function Dh(OO) {
      return new Uh(OO)
    }
    class Uh {
      constructor(OO) {
        this.shell = OO, this.tracker = new TQ.b, this.gpu = new MQ, this.pacing = new kh, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new SQ, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Lh.b(this.tracker, ((OO, yO, EO, kO) => {
          this.shell.mainStalled(OO, yO, EO, kO)
        }), (OO => this.shell.Cp(OO))), this.showFrames = void 0, this.onVisibility = OO => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, OO.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(OO) {
          const yO = zh.thisPageLoadSampled;
          let EO = 0;
          yO && "webgpu" !== OO.backend && OO.canvas.addEventListener("webglcontextlost", (() => {
            EO++
          }));
          return new Hh({
            sampled: yO,
            backend: OO.backend,
            menuOpen: nh.o,
            inGame: () => OO.inGame(),
            renderLosses: () => EO + PQ.F.inPage(),
            startedHiddenAtMs: document.hidden ? performance.now() : -1,
            longFrames: Qh,
            send: OO => {
              let {
                values: yO,
                context: EO
              } = OO;
              (0, zh.logClientMeasurement)("tab_show_frames", yO, EO)
            }
          })
        }(OO), (0, hh.c)(OO.backend, OO.canvas, OO.adapterVendor), this.tracker.start((() => !OO.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, gh.c)("wasm", (() => {
          const {
            n: yO,
            sampleCount: EO
          } = (0, Vh.f)();
          return `${OO.backend}, quality steps aim at up to ${wh.d.target.maxFps} fps, pixel n ${yO}, msaa ${EO}`
        }), (yO => {
          yO.setLoadCounts(OO.readLoadCounts), this.frameDebug = yO
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(OO) {
        var yO;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(OO), this.tracker.onAnimationFrame(OO), null === (yO = this.frameDebug) || void 0 === yO || yO.animationFrame()
      }
      sendsWent(OO, yO, EO) {
        this.ping.onFrame(OO.headerWord(Oz.I.PingSent), yO), this.sendsStartMs = yO, this.sendsEndMs = EO
      }
      frameRan(OO, yO, EO, kO) {
        var LO;
        this.ping.onFrame(OO.headerWord(Oz.I.PingSent), EO);
        const zO = this.tracker;
        this.pacing.onFrame(OO, zO.isSampling(), kO);
        const nO = OO.headerWord(Oz.I.TickUs) / 1e3 + (0, Qz.R)();
        var dO;
        (zO.pR(nO), this.showFrames.frameRan(OO, kO), null === (LO = this.frameDebug) || void 0 === LO || LO.wasmFrame(OO, yO, EO, kO, zO.isSampling(), nO), null !== this.game) && (null === (dO = this.frameDebug) || void 0 === dO || dO.inGame());
        const BO = this.sendsStartMs >= yO ? this.sendsEndMs - this.sendsStartMs : 0,
          HO = Math.max(0, EO - yO - nO - BO);
        if ("drawn" !== kO) return void("paced" === kO ? (this.pacedCpuMs += HO, this.mainStall.paced()) : "skipped" === kO && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(yO), zO.onFrameStart(yO);
        this.gpu.onFrame(OO.headerWord(Oz.I.GpuSampled), OO.headerWord(Oz.I.GpuTimed), OO.headerWord(Oz.I.GpuFrameUs), zO.isSampling()) && zO.onGpuSampleStarted(), zO.onFrameCpu(HO + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(yO)
      }
      framePaced() {
        var OO;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (OO = this.frameDebug) || void 0 === OO || OO.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const OO of this.timers) clearInterval(OO);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const OO = this.shell.joinedGame();
        if (OO !== this.game) {
          const EO = null === this.game;
          var yO;
          if (this.game = OO, null !== OO) null === (yO = this.frameDebug) || void 0 === yO || yO.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, EO ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== OO
      }
      countFpsFrame(OO) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = OO
        }
        this.fpsFrames++;
        const yO = OO - this.fpsSpanStartMs;
        if (!(yO < IQ.b)) {
          if (!document.hidden) {
            const EO = 1e3 * this.fpsFrames / yO;
            this.firstSpanFps ??= EO, this.initialFps = this.firstSpanFps, this.fpsOverTime = EO, (0, eQ.k)(EO, OO)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = OO
        }
      }
      flush() {
        const OO = this.followGame(),
          {
            cpuFrameMs: yO,
            refreshHz: EO,
            cpuBottleneck: kO,
            frameIntervalCv: LO,
            ...zO
          } = this.tracker.snapshotAndReset(),
          nO = this.shell.inGame(),
          dO = nO && this.inGameAtLastFlush,
          BO = dO ? zO : (0, lQ.e)(zO),
          HO = this.pacing.snapshotAndReset(dO);
        this.inGameAtLastFlush = nO, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const QO = this.shell.shaderPackSpotFrames(),
          hO = this.spotFramesAtLastFlush,
          VO = null !== QO && null !== hO && QO !== hO && QO > 0;
        if (this.spotFramesAtLastFlush = QO, !OO || !this.shell.canSend()) return;
        const gO = performance.now(),
          bO = (0, NQ.w)((0, NQ.t)(gO), this.unsentPage),
          DO = function(OO, yO, EO, kO, LO, zO, nO, dO) {
            var BO, HO, QO, hO, VO;
            let tO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
            const gO = {},
              {
                canvas: wO
              } = OO,
              bO = (0, xQ.f)({
                refreshHz: yO.refreshHz,
                msaa: OO.msaa(),
                autoMsaaOff: (0, th.b)()
              });
            for (const DO of (0, sQ.c)()) {
              const UO = DO.name;
              let RO;
              if ((0, oQ.pb)(UO)) RO = (0, NQ.d)(UO);
              else if ((0, NQ.j)(UO)) RO = dO[UO];
              else if ((0, xQ.j)(UO)) RO = bO[UO];
              else switch (UO) {
                case "fps":
                  RO = kO;
                  break;
                case "hH":
                  RO = LO;
                  break;
                case "bH":
                  RO = (0, wQ.u)((0, Vh.f)().n);
                  break;
                case "DH":
                  RO = Math.max(wO.width, wO.height);
                  break;
                case "UH":
                  RO = Math.min(wO.width, wO.height);
                  break;
                case "RH":
                  RO = navigator.hardwareConcurrency || null;
                  break;
                case "KH":
                  RO = (0, hd.getWebGpuSupported)();
                  break;
                case "cH":
                  RO = null === OO.fallbackReason ? null : bh[OO.fallbackReason];
                  break;
                case "FH":
                  RO = yO.cpuFrameMs;
                  break;
                case "fH":
                  RO = yO.refreshHz;
                  break;
                case "GH":
                  RO = yO.cpuBottleneck;
                  break;
                case "ZH":
                  RO = yO.frameIntervalCv;
                  break;
                case "vH":
                  RO = yO.frameMs;
                  break;
                case "JH":
                  RO = yO.tickMs;
                  break;
                case "iH":
                  RO = yO.mainBusyShare;
                  break;
                case "lH":
                  RO = yO.mainProbeDelayMs;
                  break;
                case "pH":
                  RO = yO.longAnimationFramesPerMin;
                  break;
                case "mH":
                  RO = yO.longAnimationFrameTimeShare;
                  break;
                case "jH":
                  RO = yO.longAnimationFrameScriptShare;
                  break;
                case "sH":
                  RO = yO.framesOver50msPerMin;
                  break;
                case "oH":
                  RO = yO.framesOver100msPerMin;
                  break;
                case "TH":
                  RO = yO.gpuPassMs;
                  break;
                case "uH":
                  RO = yO.gpuSubmitToDoneMs;
                  break;
                case "qH":
                  RO = EO.lagP50Ms;
                  break;
                case "xH":
                  RO = EO.lagP90Ms;
                  break;
                case "NH":
                  RO = EO.heldShare;
                  break;
                case "OQ":
                  RO = (0, jQ.h)(zO);
                  break;
                case "wH":
                  RO = nO;
                  break;
                case "IH":
                case "YH":
                case "XH":
                case "aH":
                case "CH":
                case "PH":
                case "rH":
                case "WH":
                case "AH":
                case "eH":
                case "SH":
                case "yQ":
                case "EQ":
                case "kQ":
                case "LQ":
                  RO = null;
                  break;
                case "RQ":
                  RO = (0, hd.getPlatformType)();
                  break;
                case "KQ":
                  RO = (0, hd.getGpuVendor)();
                  break;
                case "cQ":
                  RO = WQ.b[OO.backend];
                  break;
                case "FQ":
                  RO = (0, XQ.d)();
                  break;
                case "fQ":
                  RO = (0, hd.getOperatingSystem)();
                  break;
                case "GQ":
                  RO = (0, hd.getTrafficSource)();
                  break;
                case "ZQ":
                  RO = null !== (BO = AE.e.get("gameEntrySource")) && void 0 !== BO ? BO : iQ.h;
                  break;
                case "vQ":
                  RO = null !== (HO = yO.frameLimiter) && void 0 !== HO ? HO : iQ.h;
                  break;
                case "JQ":
                  RO = (0, uQ.h)();
                  break;
                case "pQ":
                  RO = null !== (QO = (0, qQ.f)()) && void 0 !== QO ? QO : iQ.h;
                  break;
                case "mQ":
                  RO = (0, uQ.b)(wO.width, wO.height);
                  break;
                case "jQ":
                  RO = (0, sQ.g)(-(new Date).getTimezoneOffset());
                  break;
                case "xQ":
                  RO = null !== (hO = OO.fallbackReason) && void 0 !== hO ? hO : iQ.h;
                  break;
                case "YQ":
                  RO = "ready";
                  break;
                case "aQ":
                  RO = (0, hd.getSoftwareRenderer)();
                  break;
                case "oQ":
                  RO = (0, aQ.c)();
                  break;
                case "iQ":
                  RO = (0, CQ.g)().replayState;
                  break;
                case "lQ":
                  RO = (0, CQ.g)().replaySelection;
                  break;
                case "TQ":
                  RO = null !== OO.shaderPackReach() ? "true" : "false";
                  break;
                case "uQ":
                  RO = rQ.shaderPackPage.presetLabel(null !== OO.shaderPackReach());
                  break;
                case "qQ": {
                  const yO = OO.shaderPackImpl();
                  RO = null === yO ? "none" : (0, AQ.j)(yO, tO);
                  break
                }
                case "CQ":
                  RO = null !== (VO = OO.shaderPackReach()) && void 0 !== VO && VO.sceneDepth ? "true" : "false";
                  break;
                case "rQ": {
                  const yO = OO.shaderPackReach();
                  RO = null !== yO && void 0 !== yO && yO.sunShadow ? "all" : null !== yO && void 0 !== yO && yO.airShadow ? "air" : "none";
                  break
                }
                case "WQ":
                  RO = PQ.B;
                  break;
                case "Eh":
                  RO = (0, NQ.l)();
                  break;
                case "kh":
                  RO = YQ.c;
                  break;
                case "sQ": {
                  const yO = OO.HJ();
                  RO = null === yO ? iQ.h : String(yO);
                  break
                }
                case "NQ":
                case "IQ":
                  RO = iQ.h;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${UO}`)
              }
              if (void 0 === RO) throw new Error(`Metric ${UO} has no value`);
              gO[UO] = RO
            }
            return gO
          }(this.shell, {
            cpuFrameMs: yO,
            refreshHz: EO,
            cpuBottleneck: kO,
            frameIntervalCv: LO,
            ...BO
          }, HO, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), bO, VO);
        if (UO = this.shell.writeCmd, RO = tO.Ad, KO = function(OO) {
            const yO = (0, KE.e)((0, OL.k)(OO)),
              EO = new Uint8Array(wO.Qd.BYTES + yO.length);
            return new DataView(EO.buffer).setUint16(0, OL.e.AnalyticsUpdate, !0), EO.set(yO, wO.Qd.BYTES), EO
          }(DO), (0, Sk.b)(), !UO(wO.k.Send, RO, KO)) return this.unsentPage = bO, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var UO, RO, KO;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, jQ.g), (0, NQ.q)(DO, "wasm", gO)
      }
    }
    var Rh = EO(50),
      Kh = EO(1693),
      ch = EO(4561),
      Fh = EO(1144),
      fh = EO(741),
      Gh = EO(41350),
      Zh = EO(7286);
    const vh = new Set(["forward", "backward", "left", "right"].flatMap((OO => Rh.l[OO]))),
      Jh = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class ph {
      constructor(OO) {
        this.deps = OO, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(OO, yO, EO) {
        const kO = mh(OO, yO);
        !this.reported && null !== kO && this.deps.inTouchLayout() && (this.held.add(kO), this.keys.add(`${OO||"none"}/${yO}`), this.since ??= EO)
      }
      keyUp(OO, yO) {
        const EO = mh(OO, yO);
        null !== EO && this.held.delete(EO), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(OO) {
        if (this.reported || null === this.since) return;
        const yO = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === yO) return void this.releaseAll();
        if (OO - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, yO)), this.padInHold ||= this.deps.padActive(), OO - this.since < 1500) return;
        const EO = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, EO || this.stillHolds++, (EO || this.stillHolds >= 3) && (this.reported = !0, this.deps.Dh({
          moved: EO,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (EO ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function mh(OO, yO) {
      if ("" !== OO) return vh.has(OO) ? OO : null;
      const EO = yO.toLowerCase();
      return Jh.has(EO) ? EO : null
    }

    function jh() {
      const OO = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((OO => OO ? [OO.id.slice(0, 60)] : []));
      return OO.length > 0 ? OO.join(" | ") : "none"
    }

    function sh(OO) {
      const yO = OO.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, zh.logClientLineFromEveryPage)(yO, {
        ...(0, Fh.e)(),
        client: "wasm",
        keys: OO.keys.slice(0, 120),
        holds: String(OO.holds),
        max_speed: OO.maxSpeed.toFixed(2),
        active_device: AE.e.get("activeInputDevice"),
        pads: jh().slice(0, 160),
        pad_holds: String(OO.padHolds),
        focused: String(document.hasFocus()),
        site: fh.siteUsed,
        mobile: String((0, hd.isMobile)()),
        FQ: (0, XQ.d)(),
        android: String((0, ch.c)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, ch.e)(navigator.userAgent))
      })
    }

    function oh(OO) {
      const yO = new ph({
        speed: () => function(OO) {
          if (null === OO || void 0 === OO || !OO.isCoreRunning || !OO.localPlayerAlive()) return null;
          const yO = OO.api.apiView;
          return Math.hypot(wO.r.localVel(yO, 0, 0), wO.r.localVel(yO, 0, 2))
        }(OO()),
        inTouchLayout: () => AE.e.get("isTouchScreen") && "inGame" === AE.e.get("gameState") && !(0, nh.o)(),
        joystickPushed: Gh.f,
        padActive: Kh.k,
        Dh: sh
      });
      let EO = 0;
      const kO = () => {
          window.clearInterval(EO), EO = 0
        },
        LO = OO => {
          OO.repeat || (0, Zh.e)(OO.target) || (yO.keyDown(OO.code, OO.key, performance.now()), yO.timing && 0 === EO && (EO = window.setInterval((() => {
            yO.sample(performance.now()), yO.done ? dO() : yO.timing || kO()
          }), 100)))
        },
        zO = OO => {
          yO.keyUp(OO.code, OO.key)
        },
        nO = () => {
          yO.releaseAll()
        };
      window.addEventListener("keydown", LO, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", zO, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", nO);
      const dO = () => {
        kO(), window.removeEventListener("keydown", LO, {
          capture: !0
        }), window.removeEventListener("keyup", zO, {
          capture: !0
        }), window.removeEventListener("blur", nO)
      };
      return dO
    }
    var ih = EO(44168);

    function lh(OO, yO, EO) {
      const kO = new Map;
      return function(OO, yO, EO) {
        var kO, LO, zO, nO, dO, BO, HO;
        const QO = (0, ih.e)(OO, yO, EO[0], EO[1], EO[2]),
          hO = QO ? null !== (kO = QO.textCell) && void 0 !== kO ? kO : QO.rect.anchor : EO,
          VO = yO(hO[0], hO[1], hO[2]);
        return {
          pos: [EO[0], EO[1], EO[2]],
          noticeboardSpan: QO && {
            width: QO.rect.width,
            height: QO.rect.height
          },
          text: null !== (LO = null === VO || void 0 === VO || null === (zO = VO.persisted) || void 0 === zO || null === (nO = zO.shared) || void 0 === nO ? void 0 : nO.text) && void 0 !== LO ? LO : "",
          textSize: null !== (dO = null === VO || void 0 === VO || null === (BO = VO.persisted) || void 0 === BO || null === (HO = BO.shared) || void 0 === HO ? void 0 : HO.textSize) && void 0 !== dO ? dO : null
        }
      }(((OO, EO, kO) => yO.bn(OO, EO, kO)), ((yO, EO, LO) => {
        const zO = `${yO},${EO},${LO}`;
        return kO.has(zO) || kO.set(zO, (0, Ik.c)(OO, yO, EO, LO)), kO.get(zO)
      }), EO)
    }

    function Th(OO) {
      if (OO === Dn.e) return 0;
      const yO = (0, cn.b)(OO);
      if (void 0 !== yO && yO <= Hz.MAX_BLOCK_ID) return yO;
      const EO = (0, cn.b)(OO.split("|")[0]);
      if (void 0 !== EO && EO <= Hz.MAX_BLOCK_ID && (0, Hz.rootMetaDescOf)(EO) === OO) return EO;
      throw new Error(`Invalid block name. You sent ${OO}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var uh = EO(42994);

    function qh(OO) {
      const yO = null !== OO && 0 !== (wO.r.playerFlags(OO.api.apiView, 0) & wO.zd.CursorAim);
      yO !== (0, uh.j)() && (0, uh.z)(yO, null !== OO)
    }

    function xh(OO) {
      return (0, Gz.b)(Zz.F, OO)
    }
    var Nh = EO(43206);
    const Ih = new class {
      constructor(OO) {
        this.importGame = OO, this.loads = new Map, this.loaded = new Map
      }
      load(OO) {
        const yO = (0, zO.Cb)(OO);
        if (!nO.has(yO)) return Promise.resolve(void 0);
        let EO = this.loads.get(yO);
        return EO || (EO = this.importGame(yO).then((OO => {
          const EO = OO.default;
          if ("function" !== typeof EO) throw new Error(`${yO}'s client code has no default-exported factory`);
          return this.loaded.set(yO, EO), EO
        })).catch((OO => {
          throw this.loads.delete(yO), OO
        })), this.loads.set(yO, EO)), EO
      }
      loadedFactory(OO) {
        const yO = (0, zO.Cb)(OO);
        if (!nO.has(yO)) return;
        const EO = this.loaded.get(yO);
        if (!EO) throw new Error(`${yO}'s client code started before it loaded`);
        return EO
      }
    }((OO => EO(54010)(`./${OO}/${OO}Client`)));
    let Yh = null,
      Xh = null;
    async function ah(OO) {
      Yh ??= Promise.all([EO.e(126), EO.e(37)]).then((() => EO(65123))).then((OO => {
        Xh = OO.createDefaultClientPlugins
      }), (OO => {
        throw Yh = null, OO
      })), await Promise.all([Ih.load(OO), Yh])
    }

    function Ch(OO) {
      OO.load(new qk(zn, new Bn))
    }
    let Ph = !1;
    const rh = new WeakMap;

    function Wh(OO) {
      try {
        OO()
      } catch (yO) {
        console.error("[bloxd-wasm-client] a session-end step failed", yO)
      }
    }

    function Ah(OO, yO) {
      ! function() {
        var OO, yO;
        En.Howler.volume();
        const EO = En.Howler;
        null === (OO = EO._autoResume) || void 0 === OO || OO.call(EO), null === (yO = EO._autoSuspend) || void 0 === yO || yO.call(EO)
      }();
      const EO = new cO(yO.core, yO.memory, yO.audio);
      let zO;
      try {
        zO = new mn(EO, yO.options)
      } catch (VO) {
        return OO.crash(sn.D, VO), null
      }(0, HO.f)(jn(EO, zO));
      const nO = new rH({
        running: OO,
        api: EO,
        core: yO.core,
        memory: yO.memory,
        staleOr: yO.staleOr,
        reportFault: yO.reportReplayFault,
        options: yO.options,
        sessionInfo: yO.sessionInfo,
        replayShaderPack: yO.replayShaderPack
      });
      (0, Qz.H)();
      const hO = new Cz({
        api: EO,
        tables: zO,
        sessionInfo: yO.sessionInfo,
        gameFactory: OO => Ih.loadedFactory(OO),
        defaultPlugins: (OO, yO, EO, kO) => {
          if (null === Xh) throw new Error("The default plugins started before they loaded");
          return Xh(OO, yO, EO, kO)
        },
        serverOptions: yO.options,
        onNetEvent: OO => {
          nO.netEvent(OO), yO.onNetEvent(OO)
        },
        playSound: (OO, EO, kO, LO, zO, nO, dO) => yO.audio.playGame(OO, EO, kO, LO, zO, nO, dO),
        preloadSounds: OO => {
          yO.audio.preload(pk(OO))
        },
        onSessionEnd: () => {
          Wh(LO.o), Wh(wn), Wh((() => {
            kO.c.closeDialog()
          })), Wh((() => {
            yO.audio.endSession()
          }))
        },
        beforeWrite: yO.beforeWrite,
        beforeOp: yO.beforeOp,
        cameraScreen: gn,
        showCameraFacing: bn,
        reportCameraFault: yO.reportCameraFault,
        onEventOverflow: yO.onEventOverflow,
        screenBandY: BO.k,
        replayEntities: nO.entityHooks,
        hasPackModel: yO.hasPackModel,
        connectionSuspended: yO.connectionSuspended
      });
      return hO.attach(OO), rh.set(hO, nO), Az(hO.items, yO.audio), yO.audio.preload(pk(On)),
        function(OO) {
          OO.setClientFreeCameraGrant("isDev", !1);
          const yO = yO => {
            OO.setClientFreeCameraGrant("hasDeveloperRank", yO.playerHasRank("developer"))
          };
          Sh.set(OO, (0, dO.n)("userContextUpdated", yO))
        }(hO), Ph || (Ph = !0, (0, dO.n)("appManagerUpdated|menuStack", (OO => {
          0 === OO.length && (0, QO.u)().includes(QO.f) && (0, QO.y)(QO.f)
        }))), hO
    }

    function eh(OO) {
      try {
        OO.closeGame()
      } finally {
        var yO, EO;
        null === (yO = rh.get(OO)) || void 0 === yO || yO.stop(), rh.delete(OO), null === (EO = Sh.get(OO)) || void 0 === EO || EO(), Sh.delete(OO)
      }
    }
    const Sh = new WeakMap
  },
  43003: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => FO,
      f: () => VO,
      h: () => RO,
      i: () => cO,
      k: () => KO,
      m: () => fO
    });
    var kO = EO(791),
      LO = EO(21),
      zO = EO(24),
      nO = EO(5498),
      dO = EO(1478),
      BO = EO(37905),
      HO = EO(877),
      QO = EO(92),
      hO = EO(784);

    function VO() {
      var OO;
      const yO = (0, nO.D)(),
        EO = function(OO, yO) {
          return {
            sampleCount: OO.antiAliasing ? 4 : 1,
            n: (0, nO.r)(OO.pixelScale, yO),
            pixelated: (0, nO.o)(OO.pixelSmoothing)
          }
        }(LO.e.get("clientEscMenuOptions"), yO);
      return EO.sampleCount > 1 && (0, BO.b)() && (EO.sampleCount = 1), EO.n = null !== (OO = (0, BO.n)()) && void 0 !== OO ? OO : EO.n, kO.k.includes((0, QO.getSoftwareRenderer)()) && (EO.sampleCount = 1, EO.n = Math.max(EO.n, (0, nO.r)(hO.t.pixelScale, yO))), EO
    }
    let tO = null,
      gO = null;
    const wO = new Set;
    let bO = null;

    function DO() {
      for (const OO of wO) OO()
    }

    function UO() {
      if (null === tO) {
        const OO = document.createElement("div");
        OO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", OO.setAttribute("aria-hidden", "true"), document.body.append(OO), gO = OO, tO = new nO.e(OO, DO)
      }
      return tO
    }

    function RO(OO) {
      const yO = (0, nO.j)(),
        [EO, kO] = UO().size(yO);
      return (0, nO.h)(EO, kO, yO, OO.n)
    }

    function KO(OO) {
      var yO, EO, kO, LO;
      const zO = (0, nO.j)(),
        [BO, HO] = UO().size(zO);
      if (BO <= 0 || HO <= 0) return null;
      const QO = (0, nO.h)(BO, HO, zO, VO().n);
      return (0, nO.f)(OO, QO), OO.style.left = `${null!==(yO=null===(EO=bO)||void 0===EO?void 0:EO.rect.left)&&void 0!==yO?yO:0}px`, OO.style.top = `${null!==(kO=null===(LO=bO)||void 0===LO?void 0:LO.rect.top)&&void 0!==kO?kO:0}px`, (0, dO.ab)(OO.style, bO), QO
    }

    function cO(OO) {
      bO = OO, UO(), (0, dO.U)(gO.style, OO, ""), DO()
    }

    function FO(OO, yO) {
      OO.style.imageRendering = (0, nO.G)(yO.pixelated)
    }

    function fO(OO, yO) {
      const EO = (0, zO.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          FO(OO, VO()), yO()
        })),
        kO = (0, BO.E)(yO),
        LO = (0, HO.q)(yO);
      return UO(), wO.add(yO), () => {
        EO(), kO(), LO(), wO.delete(yO)
      }
    }
  },
  43073: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      d: () => FO,
      e: () => QO,
      h: () => mO,
      j: () => tO,
      l: () => pO,
      o: () => JO,
      p: () => sO,
      r: () => oO,
      v: () => vO
    });
    var kO = EO(3174),
      LO = EO(5445);
    const zO = 8388608,
      nO = 65536;
    const dO = 1e3,
      BO = 3e4;
    class HO extends Error {
      constructor(OO, yO, EO) {
        super(`${"fetch"===OO?"fetching":"decoding"} ${yO} failed`, EO), this.stage = OO, this.source = yO, this.name = "ShellImageError"
      }
    }
    async function QO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.z,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return gO(await hO(OO, yO), "string" === typeof OO ? OO : null, EO)
    }
    async function hO(OO, yO) {
      if ("string" !== typeof OO) return OO;
      try {
        return await yO(OO)
      } catch (EO) {
        throw new HO("fetch", OO, {
          cause: EO
        })
      }
    }
    let VO = null;

    function tO(OO) {
      VO = OO
    }
    async function gO(OO, yO, EO) {
      const kO = VO,
        LO = null === kO ? 0 : performance.now();
      let zO, nO = 0;
      try {
        const yO = new Blob([OO.slice()], {
            type: "image/png"
          }),
          LO = createImageBitmap(yO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: EO
          });
        nO = null === kO ? 0 : performance.now(), zO = await LO
      } catch (dO) {
        throw new HO("decode", null !== yO && void 0 !== yO ? yO : `${OO.byteLength} bytes`, {
          cause: dO
        })
      }
      if (null !== kO) try {
        kO({
          url: yO,
          bytes: OO.byteLength,
          width: zO.width,
          height: zO.height,
          startMs: LO,
          returnedMs: nO,
          resolvedMs: performance.now()
        })
      } catch (BO) {
        console.warn("an image decode listener threw", BO)
      }
      return zO
    }
    let wO = null;
    const bO = new Map;
    let DO = 1;
    const UO = new Map,
      RO = new Map,
      KO = new Map;
    let cO = null;

    function FO(OO) {
      var yO;
      if (wO = OO, null !== OO) {
        null === (yO = OO.J9) || void 0 === yO || yO.call(OO, ZO);
        for (const [yO, EO] of bO) fO(OO, yO, EO);
        bO.clear()
      }
    }

    function fO(OO, yO, EO) {
      UO.has(yO) && void 0 !== OO.K4 ? OO.K4(yO, EO) : OO.i9(yO, EO)
    }

    function GO(OO, yO) {
      wO ? fO(wO, OO, yO) : bO.set(OO, yO)
    }

    function ZO(OO) {
      const yO = UO.get(OO);
      void 0 === yO || yO.decoding || (yO.decoding = !0, gO(yO.bytes, yO.url, yO.orientation).then((EO => {
        yO.decoding = !1, UO.get(OO) === yO ? (yO.failures = 0, GO(OO, EO)) : EO.close()
      }), (EO => {
        yO.decoding = !1, yO.failures++, 1 === yO.failures && console.warn(`shellImages: decoding image ${OO} again failed; trying again until it decodes`, EO), setTimeout((() => {
          ZO(OO)
        }), Math.min(dO * 2 ** (yO.failures - 1), BO))
      })))
    }

    function vO() {
      var OO;
      return "function" === typeof(null === (OO = wO) || void 0 === OO ? void 0 : OO.ayO)
    }

    function JO(OO, yO, EO) {
      const kO = wO;
      if (void 0 === (null === kO || void 0 === kO ? void 0 : kO.ayO)) return null;
      const LO = DO++;
      return kO.ayO(LO, yO, EO, OO), LO
    }

    function pO(OO) {
      const yO = DO++;
      return GO(yO, OO), yO
    }
    async function mO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO.z,
        LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (zO && "string" === typeof yO && function() {
          if (null === cO) {
            if ("undefined" === typeof window) return !1;
            let OO = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === OO) try {
              OO = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            cO = "off" !== OO
          }
          return cO
        }()) {
        const kO = function(OO, yO, EO, kO) {
          const LO = `${EO} ${OO}`,
            zO = RO.get(LO);
          if (void 0 === zO) {
            const zO = {
              key: LO,
              holders: new Set([kO]),
              loaded: jO(OO, yO, EO, !0)
            };
            return RO.set(LO, zO), zO.loaded.then((OO => {
              KO.set(OO.id, zO)
            }), (() => {
              RO.get(LO) === zO && RO.delete(LO)
            })), zO.loaded
          }
          if (zO.holders.has(kO)) return null;
          return zO.holders.add(kO), zO.loaded.catch((() => jO(OO, yO, EO, !0)))
        }(yO, EO, LO, OO);
        if (null !== kO) return kO
      }
      return jO(yO, EO, LO, zO)
    }
    async function jO(OO, yO, EO, kO) {
      const dO = "string" === typeof OO ? OO : null,
        BO = await hO(OO, yO),
        HO = await gO(BO, dO, EO),
        {
          width: QO,
          height: VO
        } = HO,
        tO = DO++;
      return kO && QO * VO * 4 >= ((0, LO.h)() ? nO : zO) && UO.set(tO, {
        bytes: BO.slice(),
        url: dO,
        orientation: EO,
        decoding: !1,
        failures: 0
      }), GO(tO, HO), {
        id: tO,
        width: QO,
        height: VO
      }
    }

    function sO(OO, yO) {
      const EO = KO.get(yO);
      void 0 !== EO && (!EO.holders.delete(OO) || EO.holders.size > 0) || iO(yO)
    }

    function oO(OO) {
      const yO = KO.get(OO);
      void 0 !== yO && yO.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${OO} is shared: releaseHeldImage releases it once its last holder does`) : iO(OO)
    }

    function iO(OO) {
      var yO;
      const EO = KO.get(OO);
      void 0 !== EO && (KO.delete(OO), RO.get(EO.key) === EO && RO.delete(EO.key)), UO.delete(OO);
      const kO = bO.get(OO);
      if (kO) return kO.close(), void bO.delete(OO);
      null === (yO = wO) || void 0 === yO || yO.o4(OO)
    }
  },
  37461: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => dO,
      j: () => nO,
      l: () => LO,
      n: () => kO
    });
    const kO = {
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
      LO = "/textures/dayNight/sun.png",
      zO = "/textures/dayNight/moon.png",
      nO = "/textures/dayNight/stars",
      dO = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38079: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      f: () => nO,
      j: () => HO,
      l: () => BO
    });
    var kO = EO(404);
    const LO = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      zO = {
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

    function nO(OO) {
      var yO;
      return null !== (yO = zO[OO]) && void 0 !== yO ? yO : {
        translationKey: ""
      }
    }
    const dO = {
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

    function BO(OO) {
      return LO.includes(OO)
    }

    function HO(OO) {
      var yO;
      return !0 === (null === OO || void 0 === OO || null === (yO = OO.customAttributes) || void 0 === yO ? void 0 : yO.cannotEnchant)
    }

    function QO(OO) {
      const yO = Math.sin(OO / 80),
        EO = OO => {
          if (OO <= 0) return 0;
          if (OO > 1) return 1;
          let yO = 0;
          const EO = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kO = 0; kO < EO.length; kO++) {
            yO += (kO % 2 === 0 ? 1 : -1) * EO[kO] * Math.pow(OO, 2 + kO) / (2 + kO)
          }
          return 72 * yO
        },
        kO = .3 - .78 * yO,
        LO = .5 - .78 * yO,
        zO = .6 - .7 * yO,
        nO = .8 - .6 * yO;
      let dO = EO(kO),
        BO = EO(LO) - dO,
        HO = EO(zO) - BO - dO,
        QO = EO(nO) - HO - BO - dO;
      kO < .041 && (BO /= 1 - dO, HO /= 1 - dO, QO /= 1 - dO, dO = 0), LO < .041 && (dO /= 1 - BO, HO /= 1 - BO, QO /= 1 - BO, BO = 0), zO < .041 && (dO /= 1 - HO, BO /= 1 - HO, QO /= 1 - HO, HO = 0), nO < .041 && (dO /= 1 - QO, BO /= 1 - QO, HO /= 1 - QO, QO = 0);
      return {
        commonProb: dO,
        uncommonProb: BO,
        rareProb: HO,
        epicProb: QO,
        legendaryProb: 1 - (QO + HO + BO + dO)
      }
    }

    function hO(OO, yO) {
      const {
        min: EO,
        max: LO
      } = dO[OO][yO], zO = kO.c.sampleUniformIntDistribution(EO, LO, "includeMax");
      return {
        ...QO(zO),
        level: zO
      }
    }
  },
  45172: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => zO,
      l: () => dO,
      p: () => nO,
      q: () => HO
    });
    const kO = 64,
      LO = 8e3,
      zO = 20,
      nO = 10,
      dO = 5e3,
      BO = dO + 3e3;

    function HO(OO, yO) {
      const EO = JSON.stringify(yO);
      return 0 === OO.length || OO.length > kO || EO.length > LO ? (console.error(`Not sending game message ${JSON.stringify(OO.slice(0,kO))}: its type must be 1-${kO} characters and its data's JSON at most ${LO} (${EO.length})`), null) : {
        WB: OO,
        AB: EO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);