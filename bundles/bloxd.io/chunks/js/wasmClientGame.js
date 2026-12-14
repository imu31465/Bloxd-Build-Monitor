export const id = 79;
export const ids = [79];
export const modules = {
  54227: (pp, op, gp) => {
    var Zp = {
      "./bedwars/bedwarsClient": [65331, 138, 139, 207, 11],
      "./bridgeBattle/bridgeBattleClient": [65430, 12],
      "./buildAFactory2/buildAFactory2Client": [65438, 98, 101, 100, 102, 99, 203, 13],
      "./carDash/carDashClient": [65473, 102, 14],
      "./classic/classicClient": [65481, 15],
      "./classic/smp2/smp2Client": [65484, 16],
      "./clutch/clutchClient": [65502, 17],
      "./containmentBreach/containmentBreachClient": [65508, 18],
      "./cooking/cookingClient": [65639, 19],
      "./defusal/defusalClient": [65647, 20],
      "./frontline/frontlineClient": [65651, 98, 101, 100, 102, 99, 272, 21],
      "./goalRush/goalRushClient": [65679, 22],
      "./greenville/greenvilleClient": [65688, 202, 250, 23],
      "./hideseek/hideseekClient": [65777, 24],
      "./luckyBedwars/luckyBedwarsClient": [65784, 138, 139, 207, 25],
      "./murderMystery/murderMysteryClient": [65787, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [65792, 27],
      "./oneBlock/oneBlockClient": [65799, 28],
      "./plots/plotsClient": [65819, 343, 203, 29],
      "./pvpCiv/pvpCivClient": [65891, 30],
      "./secretSanta/secretSantaClient": [65896, 202, 31],
      "./shooting/shootingClient": [65919, 139, 272, 32],
      "./skyIslands/skyIslandsClient": [65922, 33],
      "./skyblock/skyblockClient": [65927, 101, 308, 126, 250, 34],
      "./snowballForts/snowballFortsClient": [66022, 202, 35],
      "./tsunami/tsunamiClient": [66029, 36]
    };

    function Tp(pp) {
      if (!gp.o(Zp, pp)) return Promise.resolve().then((() => {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }));
      var op = Zp[pp],
        Tp = op[0];
      return Promise.all(op.slice(1).map(gp.e)).then((() => gp(Tp)))
    }
    Tp.keys = () => Object.keys(Zp), Tp.id = 54227, pp.exports = Tp
  },
  41531: (pp, op, gp) => {
    function Zp(pp, op, gp, Zp) {
      return !(gp && !pp.aimable) && (!op || pp.gun && "head" !== Zp)
    }

    function Tp(pp) {
      return Math.max(.1 * pp, 1)
    }

    function zp(pp, op) {
      return !pp && op
    }
    gp.d(op, {
      d: () => zp,
      h: () => Tp,
      i: () => Zp
    })
  },
  41537: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      e: () => Op
    });
    let Zp = null;
    const Tp = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      zp = {
        crosshairAccuracy: pp => {
          const op = Tp.crosshairAccuracy.at(-1);
          op ? op.hook(pp) : Zp = pp
        },
        turnDamageIndicators: pp => {
          var op;
          null === (op = Tp.turnDamageIndicators.at(-1)) || void 0 === op || op.hook(pp)
        },
        turnSoundCues: pp => {
          var op;
          null === (op = Tp.turnSoundCues.at(-1)) || void 0 === op || op.hook(pp)
        }
      };

    function Op(pp, op) {
      const gp = {
          hook: op
        },
        Op = Tp[pp];
      if (Op.push(gp), "crosshairAccuracy" === pp && null !== Zp) {
        const pp = Zp;
        Zp = null, zp.crosshairAccuracy(pp)
      }
      return () => {
        const pp = Op.indexOf(gp); - 1 !== pp && Op.splice(pp, 1)
      }
    }

    function Dp() {
      return zp
    }
  },
  38154: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op,
      i: () => ap,
      k: () => Bp,
      m: () => Dp
    });
    var Zp = gp(106),
      Tp = gp(2360);
    const zp = ".bloxdreplay",
      Op = "application/octet-stream";

    function Dp() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zp}`
    }

    function ap() {
      return !(0, Zp.isMobileApp)()
    }

    function Bp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp();
      return (0, Tp.b)(new Blob([pp], {
        type: Op
      }), op), op
    }
  },
  38556: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      f: () => zp
    });
    var Zp = gp(11990);
    let Tp = {
      open: async () => {
        throw new Error(Zp.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function zp(pp) {
      Tp = pp
    }

    function Op() {
      return Tp
    }
  },
  54225: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Tp
    });
    const Zp = new Map;

    function Tp(pp, op) {
      Zp.set(pp, op)
    }

    function zp(pp) {
      return pp ? Zp.get(pp) : void 0
    }
  },
  11990: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => Bp,
      h: () => Ip,
      k: () => ap
    });
    var Zp = gp(20);
    const Tp = 1500,
      zp = 1e3,
      Op = {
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
      Dp = new Set(Object.values(Op).filter((pp => "Error" === pp.type)).map((pp => pp.text)));

    function ap(pp) {
      return pp instanceof Error && Dp.has(pp.message) ? pp.message : void 0
    }

    function Bp(pp) {
      Zp.e.Zl("hideBottomMessage", pp.text)
    }

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.timeoutMs) && void 0 !== op ? op : "Error" === pp.type ? Tp : zp;
      Zp.e.Zl("showBottomMessage", {
        message: pp.text,
        timeoutLength: gp,
        type: pp.type
      })
    }
  },
  41118: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      d: () => Dp,
      g: () => Bp,
      h: () => ap,
      j: () => dp
    });
    var Zp = gp(784),
      Tp = gp(2360),
      zp = gp(7419);
    class Op {
      constructor(pp, op) {
        this.width = pp, this.capacity = op, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(pp * op)
      }
      push(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = this.data,
          Zp = this.next * this.width;
        for (let Tp = 0; Tp < this.width; Tp++) gp[Zp + Tp] = pp[op + Tp];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const gp = [],
          Zp = (this.next - this.size + this.capacity) % this.capacity;
        for (let Tp = 0; Tp < this.size; Tp++) {
          const zp = (Zp + Tp) % this.capacity * this.width;
          this.data[zp + pp] >= op && gp.push(Array.from(this.data.subarray(zp, zp + this.width)))
        }
        return gp
      }
      lines() {
        return this.rows().map((pp => pp.join(",")))
      }
    }
    const Dp = 16,
      ap = {
        idle: 0,
        Ol: 1,
        jop: 2,
        qop: 3,
        wb: 4
      },
      Bp = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ip = {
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
      lp = 12e3,
      bp = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      jp = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      qp = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Cp = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ip = ["nowMs", "change", "count"];

    function Up(pp) {
      return "js" === pp ? Ip.jsClient : Ip.wasmClient
    }
    class rp {
      constructor() {
        this.steps = new Op(Dp, lp), this.events = new Op(jp.length, lp), this.frames = new Op(qp.length, lp), this.cameraSets = new Op(zp.e, 256), this.changes = new Op(ip.length, 256)
      }
    }
    const dp = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(jp.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(pp, op) {
        this.startedClient = pp, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Up(pp)) : op && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ip.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new rp, null !== this.startedClient && this.changeAt(this.startedAtMs, Up(this.startedClient), 1))
      }
      step(pp, op) {
        var gp;
        pp[op + 6] !== ap.wb && (null === (gp = this.rings) || void 0 === gp || gp.steps.push(pp, op))
      }
      cameraSet(pp, op) {
        var gp;
        null === (gp = this.rings) || void 0 === gp || gp.cameraSets.push(pp, op)
      }
      mouseMove(pp, op) {
        const gp = this.rings;
        if (null === gp) return;
        const Zp = this.sample;
        Zp[0] = pp.timeStamp, Zp[1] = performance.now(), Zp[2] = pp.movementX, Zp[3] = pp.movementY, Zp[4] = op ? 1 : 0, gp.events.push(Zp)
      }
      frame(pp, op, gp, Zp) {
        const Tp = this.rings;
        if (null === Tp || Zp === Bp.none) return;
        const zp = this.sample;
        zp[0] = performance.now(), zp[1] = pp, zp[2] = op, zp[3] = gp, zp[4] = Zp, Tp.frames.push(zp)
      }
      change(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), pp, op)
      }
      changeAt(pp, op, gp) {
        const Zp = this.rings;
        if (null === Zp) return;
        const Tp = this.sample;
        Tp[0] = pp, Tp[1] = op, Tp[2] = gp, Zp.changes.push(Tp)
      }
      dumpText() {
        var pp, op;
        const gp = this.rings;
        return [`look records (${this.startedClient}): ${bp.join(",")}`, ...null !== (pp = null === gp || void 0 === gp ? void 0 : gp.steps.lines()) && void 0 !== pp ? pp : [], `mousemove events: ${jp.join(",")}`, ...null !== (op = null === gp || void 0 === gp ? void 0 : gp.events.lines()) && void 0 !== op ? op : []].join("\n")
      }
      toJson(pp, op) {
        var gp;
        const Tp = pp - 6e4,
          zp = this.rings,
          Op = function(pp, op) {
            var gp;
            let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.rows(Zp, Tp)) && void 0 !== gp ? gp : [];
            return {
              columns: op,
              fromMs: 0 === zp.length ? null : zp[0][Zp],
              rows: zp
            }
          };
        return {
          version: Zp.e,
          client: null !== (gp = this.startedClient) && void 0 !== gp ? gp : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: pp,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          mb: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...op,
          outcomes: ap,
          frameKinds: Bp,
          changes: Ip,
          lookSteps: Op(null === zp || void 0 === zp ? void 0 : zp.steps, bp),
          mouseMoves: Op(null === zp || void 0 === zp ? void 0 : zp.events, jp, 1),
          frames: Op(null === zp || void 0 === zp ? void 0 : zp.frames, qp),
          cameraSets: Op(null === zp || void 0 === zp ? void 0 : zp.cameraSets, Cp),
          pageChanges: Op(null === zp || void 0 === zp ? void 0 : zp.changes, ip)
        }
      }
      save(pp) {
        const op = JSON.stringify(this.toJson(performance.now(), pp));
        (0, Tp.b)(new Blob([op], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45341: (pp, op, gp) => {
    function Zp(pp) {
      switch (pp.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    gp.d(op, {
      c: () => Tp,
      e: () => zp,
      g: () => Zp
    });
    const Tp = 4,
      zp = 3
  },
  12030: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(18),
      Tp = gp(1198),
      zp = gp(106);

    function Op() {
      const pp = Zp.b.get("clientEscMenuOptions");
      return Zp.b.get("isTouchScreen") || (0, zp.isMobile)() ? (0, Tp.r)(pp) : pp.mouseSensitivity
    }
  },
  45351: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      d: () => Bp,
      g: () => Ip
    });
    const Zp = "waterEnter",
      Tp = "waterDive",
      zp = "waterSwim",
      Op = "waterUnder",
      Dp = "waterMove",
      ap = "waterBubble",
      Bp = [Op, Dp],
      Ip = [Zp, Tp, zp, ap, ...Bp];
    class lp {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(pp, op, gp) {
        return pp ? (this.outSinceMs = -1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = gp), gp - this.inSinceMs >= 200 && (this.held = !0, !0))) : (this.inSinceMs = 1 / 0, !!this.held && (this.outSinceMs === -1 / 0 && (this.outSinceMs = gp), gp - this.outSinceMs >= (op ? 1e3 : 150) && (this.held = !1, !0)))
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
    }
  },
  54222: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      h: () => Tp
    });
    const Zp = ["recording", "freecam", "keyframe"];

    function Tp() {
      const pp = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(pp[1]) << 32n | BigInt(pp[0])
    }
  },
  38057: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      e: () => ap
    });
    var Zp = gp(18);
    const Tp = 24,
      zp = "farNametags",
      Op = 1e5;

    function Dp() {
      var pp;
      return null === (pp = Zp.b.get("showDistantNametags")) || void 0 === pp || pp
    }

    function ap() {
      var pp;
      return null !== (pp = function() {
        const pp = new URLSearchParams(window.location.search).get(zp),
          op = null === pp || "" === pp ? NaN : Number(pp);
        return Number.isFinite(op) && op >= 0 ? Math.min(op, Op) : null
      }()) && void 0 !== pp ? pp : Dp() ? 0 : Tp
    }
  },
  45335: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      blockIdOf: () => nl,
      clearWasmCameraScreen: () => UO,
      creativeItemIds: () => lz.creativeItemIds,
      decodeMapSettings: () => Wl,
      drainTextRerasters: () => EB.c,
      enchantmentPerksOf: () => lz.enchantmentPerksOf,
      endGameHost: () => hl,
      followCursorAim: () => ml,
      followMenuPrefs: () => UD,
      loadAudio: () => ul,
      loadClientGame: () => Hl,
      loadTextIcons: () => EB.d,
      rasterText: () => QB.b,
      readBoardToEdit: () => Ml,
      readDrawCensus: () => cl.g,
      setTextHost: () => EB.k,
      setTextLocalPlayer: () => EB.l,
      showInCreativeInvenOf: () => lz.showInCreativeInvenOf,
      startGameHost: () => El,
      startShellAnalytics: () => ql,
      startSkyFeed: () => RI,
      textChanged: () => EB.p,
      warmText: () => QB.e,
      wasmCameraScreen: () => iO,
      watchTouchWalkKeys: () => Ll
    });
    gp(41279);
    var Zp = gp(1401),
      Tp = gp(41616),
      zp = gp(441);
    const Op = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Dp = gp(20),
      ap = gp(6163),
      Bp = gp(41613),
      Ip = gp(1662),
      lp = gp(767),
      bp = gp(44254),
      jp = gp(7417),
      qp = gp(40894),
      Cp = gp(42882);
    const ip = Cp.Db / 4,
      Up = Cp.p.PlaySound,
      rp = Cp.p.SoundReset,
      dp = jp.ab.ReplayFailed,
      Vp = jp.ab.RecorderEvent;
    class vp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = pp, this.memory = op, this.audio = gp, this.serverIds = new Int32Array(256).fill(Cp.Sc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Cp.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Cp.Y(pp, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Cpp(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(pp, op) {
        const gp = this.eventView();
        return new Uint8Array(gp.buffer, gp.byteOffset + pp, op)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Cp.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return Cp.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const pp = this.apiView,
          op = Cp.u.entRenderPtr(pp, 0),
          gp = Cp.u.entVisPtr(pp, 0),
          Zp = Cp.u.entCapacity(pp, 0);
        if (op !== this.renderPtr || gp !== this.visPtr || Zp !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = op, this.visPtr = gp, this.capacity = Zp, this.renderBuffer = this.buffer;
          const pp = this.memoryView(Float32Array, op, Zp * ip, "the render array"),
            Tp = this.memoryView(Uint8Array, gp, Zp, "the visibility array");
          this.renderCapacity = pp && Tp ? Zp : 0, this.render = pp && Tp ? pp : new Float32Array(0), this.vis = pp && Tp ? Tp : new Uint8Array(0)
        }
      }
      memoryView(pp, op, gp, Zp) {
        try {
          return (0, qp.q)(pp, this.memory().buffer, op, gp, Zp)
        } catch (Tp) {
          return this.keepCorruption(Tp), null
        }
      }
      memoryData(pp, op, gp, Zp) {
        try {
          return (0, qp.g)(this.memory().buffer, pp, op, gp, Zp)
        } catch (Tp) {
          return this.keepCorruption(Tp), null
        }
      }
      scratchData(pp, op) {
        const gp = this.scratch(),
          Zp = this.scratchView;
        return (null === Zp || void 0 === Zp ? void 0 : Zp.buffer) === this.memory().buffer && Zp.byteOffset === gp && Zp.byteLength >= pp ? Zp : (this.scratchView = this.memoryData(gp, pp, 8, op), this.scratchView)
      }
      reportCorruption(pp) {
        this.keepCorruption(new qp.d(pp))
      }
      keepCorruption(pp) {
        if (!(pp instanceof qp.d)) throw pp;
        this.corruption ??= pp
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(pp, op, gp) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Zp,
          len: Tp
        } = pp;
        this.eventsPtr = Zp, this.eventsLen = Tp, this.eventsBuffer = null;
        const zp = this.eventView();
        for (let Bp = 0; Bp < Tp;) {
          const pp = zp.getUint32(Bp, !0),
            gp = 65535 & pp,
            Zp = pp >>> 16,
            Tp = Bp + jp.Z;
          if (gp === Cp.p.EntitySpawned) {
            var Op;
            if (Zp !== Cp.Ib.BYTES) throw yp(gp, Bp, Zp);
            const pp = Cp.Ib.serverId(zp, Tp);
            this.spawned(pp, Cp.Ib.index(zp, Tp), Cp.Ib.kind(zp, Tp)), null === (Op = op.entityAdded) || void 0 === Op || Op.call(op, pp)
          } else if ((gp === Cp.p.ChunkSlot || gp === Cp.p.EntityInfoChanged) && !(0, Cp._d)(gp, zp, Tp, Zp, op)) throw yp(gp, Bp, Zp);
          Bp = Tp + (0, jp.Fe)(Zp)
        }
        try {
          var Dp;
          null === (Dp = op.afterPrescan) || void 0 === Dp || Dp.call(op), this.throwCorruption(), !gp() && this.dispatch(pp, op, gp) && (this.throwCorruption(), this.applyListener(), op.afterWalk(pp.kind)), this.throwCorruption()
        } catch (ap) {
          throw ap instanceof qp.d && (this.corruption ??= ap), ap
        } finally {
          gp() || null !== this.corruption || this.applyDespawns(Tp, op)
        }
      }
      applyDespawns(pp, op) {
        const gp = this.eventView();
        for (let Tp = 0; Tp < pp;) {
          const pp = gp.getUint32(Tp, !0),
            zp = Tp + jp.Z;
          if ((65535 & pp) === Cp.p.EntityDespawned && pp >>> 16 === Cp.Ib.BYTES) {
            const pp = Cp.Ib.serverId(gp, zp);
            var Zp;
            if (this.despawned(pp, Cp.Ib.index(gp, zp))) null === (Zp = op.entityRemoved) || void 0 === Zp || Zp.call(op, pp)
          }
          Tp = zp + (0, jp.Fe)(pp >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(pp, op, gp) {
        const {
          len: Zp,
          net: Tp,
          netOffsets: zp
        } = pp;
        let Op = this.eventView(),
          Dp = 0;
        for (let Rp = 0; Rp < Zp;) {
          const pp = Op.getUint32(Rp, !0),
            Zp = 65535 & pp,
            Fp = pp >>> 16,
            sp = Rp + jp.Z;
          let Jp = !1;
          if (Dp < Tp.length && zp[Dp] === Rp) op.netEvent(Tp[Dp]), Dp++, Jp = !0;
          else if (Zp === jp.ab.LocalPlayerBound) {
            var ap;
            if (Fp !== jp.Qb) throw yp(Zp, Rp, Fp);
            null === (ap = op.localPlayerBound) || void 0 === ap || ap.call(op, Op.getInt32(sp, !0)), Jp = !0
          } else if (Zp === jp.ab.LocalHurt) {
            var Bp;
            if (Fp !== jp.Nb) throw yp(Zp, Rp, Fp);
            null === (Bp = op.localHurt) || void 0 === Bp || Bp.call(op, Op.getInt32(sp, !0), Op.getFloat32(sp + 4, !0), Op.getUint32(sp + 8, !0)), Jp = !0
          } else if (Zp === jp.ab.AttackHit) {
            var Ip;
            if (Fp !== jp.b) throw yp(Zp, Rp, Fp);
            const pp = Op.getFloat32(sp, !0),
              gp = Op.getFloat32(sp + 4, !0),
              Tp = Op.getFloat32(sp + 8, !0),
              zp = Op.getUint32(sp + 12, !0);
            null === (Ip = op.attackHit) || void 0 === Ip || Ip.call(op, pp, gp, Tp, 0 !== (zp & jp.m.Crit), 0 !== (zp & jp.m.HitSelf))
          } else if (Zp === jp.ab.PhysicsType) {
            var lp;
            if (Fp !== jp.xc) throw yp(Zp, Rp, Fp);
            null === (lp = op.physicsType) || void 0 === lp || lp.call(op, Op.getUint32(sp, !0), Op.getInt32(sp + 4, !0)), Jp = !0
          } else if (Zp === jp.ab.VehicleEffect) {
            var bp;
            const pp = Ap(Op, sp, Fp);
            if (null === pp) throw yp(Zp, Rp, Fp);
            null === (bp = op.vehicleEffect) || void 0 === bp || bp.call(op, pp.op, pp.name, pp.icon, pp.level, pp.durationMs), Jp = !0
          } else if (Zp === jp.ab.ZoomChanged) {
            var qp;
            if (Fp !== jp.re) throw yp(Zp, Rp, Fp);
            null === (qp = op.zoomChanged) || void 0 === qp || qp.call(op, Op.getFloat32(sp, !0), Op.getUint8(sp + 4)), Jp = !0
          } else if (Zp === jp.ab.ZoomDisabled) {
            var ip;
            if (0 !== Fp) throw yp(Zp, Rp, Fp);
            null === (ip = op.zoomDisabled) || void 0 === ip || ip.call(op), Jp = !0
          } else if (Zp === jp.ab.BhopDisabled) {
            var vp;
            if (0 !== Fp) throw yp(Zp, Rp, Fp);
            null === (vp = op.bhopDisabled) || void 0 === vp || vp.call(op), Jp = !0
          } else if (Zp === jp.ab.GameCamera) {
            var Sp;
            null === (Sp = op.gameCamera) || void 0 === Sp || Sp.call(op, new Uint8Array(Op.buffer, Op.byteOffset + sp, Fp).slice()), Jp = !0
          } else if (Zp === Cp.p.ChunkSlot || Zp === Cp.p.EntityInfoChanged);
          else if (Zp >= Up && Zp <= rp) {
            if (this.audio && !this.audio.onAudioEvent(Zp, Op, sp, Fp)) throw yp(Zp, Rp, Fp)
          } else if (Zp >= dp && Zp <= Vp) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Zp, Op, sp, Fp)) throw yp(Zp, Rp, Fp);
              Jp = !0
            }
          } else if (Zp >= Cp.ed && Zp <= Cp.fd && Zp !== jp.ab.EnvLighting) {
            if (!(0, Cp._d)(Zp, Op, sp, Fp, op)) throw yp(Zp, Rp, Fp);
            Jp = !0
          }
          if (Jp) {
            if (gp()) return !1;
            Op = this.eventView()
          }
          Rp = sp + (0, jp.Fe)(Fp)
        }
        return !gp()
      }
      applyListener() {
        var pp;
        if (!this.audio) return;
        const op = Cp.u.audioViewPtr(this.apiView, 0),
          gp = this.memory().buffer;
        let Zp = this.audioView;
        (null === (pp = Zp) || void 0 === pp ? void 0 : pp.buffer) === gp && Zp.byteOffset === op || (Zp = (0, qp.g)(gp, op, Cp.w.BYTES, 8, "the audio view"), this.audioView = Zp), Zp && this.audio.applyListener(Zp)
      }
      indexOf(pp) {
        return this.indexById.get("number" === typeof pp ? pp : +pp)
      }
      isLocal(pp) {
        return pp !== Cp.Sc && pp === Cp.u.localId(this.apiView, 0)
      }
      kS(pp) {
        const op = [0, 0, 0];
        return this.readPosition("number" === typeof pp ? pp : +pp, op) ? op : null
      }
      readPosition(pp, op) {
        const gp = this.apiView;
        if (void 0 !== this.indexById.get(pp) && this.isLocal(pp)) {
          for (let pp = 0; pp < 3; pp++) op[pp] = Cp.u.localPos(gp, 0, pp);
          return !0
        }
        return this.readDrawnPosition(pp, op)
      }
      readDrawnPosition(pp, op) {
        const gp = this.apiView,
          Zp = this.indexById.get(pp);
        if (void 0 === Zp || Zp >= this.renderCapacity) return op[0] = op[1] = op[2] = NaN, !1;
        const Tp = Zp * ip;
        for (let zp = 0; zp < 3; zp++) op[zp] = this.render[Tp + zp] + Cp.u.origin(gp, 0, zp);
        return !0
      }
      checkValid(pp) {
        return void 0 !== this.indexOf(pp)
      }
      isAlive(pp) {
        const op = this.indexOf(pp);
        if (void 0 === op) return null;
        if (this.ensureViews(), op >= this.renderCapacity) return null;
        const gp = this.vis[op];
        return 0 === gp ? null : 0 !== (gp & Cp.Xd.Alive)
      }
      getEntityType(pp) {
        const op = this.indexOf(pp);
        return void 0 === op ? this.isLocal("number" === typeof pp ? pp : +pp) ? "Player" : null : Rp(this.kinds[op])
      }
      spawned(pp, op, gp) {
        if (op >= 1048576) throw new qp.d(`entity ${pp} spawned at index ${op}`);
        this.ensureIndex(op), this.serverIds[op] === pp && null !== this.idStr[op] || (this.idStr[op] = String(pp)), this.serverIds[op] = pp, this.kinds[op] = gp, this.indexById.set(pp, op)
      }
      despawned(pp, op) {
        let gp = !1;
        return this.indexById.get(pp) === op && (this.indexById.delete(pp), gp = !0), op < this.serverIds.length && this.serverIds[op] === pp && (this.serverIds[op] = Cp.Sc, this.kinds[op] = 0, this.idStr[op] = null), gp
      }
      ensureIndex(pp) {
        const op = this.serverIds.length;
        if (pp < op) return;
        let gp = 2 * op;
        for (; gp <= pp;) gp *= 2;
        const Zp = new Int32Array(gp).fill(Cp.Sc);
        Zp.set(this.serverIds), this.serverIds = Zp;
        const Tp = new Uint16Array(gp);
        Tp.set(this.kinds), this.kinds = Tp;
        for (let zp = op; zp < gp; zp++) this.idStr.push(null)
      }
      eventView() {
        const pp = this.memory().buffer;
        return pp !== this.eventsBuffer && (this.eventsBuffer = pp, this.events = new DataView(pp, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const pp = this.memory().buffer;
        this.buffer = pp, this.viewPtr < 0 && (this.viewPtr = this.core.q_()), this.view = new DataView(pp, this.viewPtr, Cp.u.BYTES), this.rereadDirectory()
      }
    }

    function Sp(pp) {
      return pp >>> Cp.d === Cp.t.Item
    }

    function Rp(pp) {
      var op, gp;
      const Zp = pp & Cp.h;
      switch (pp >>> Cp.d) {
        case Cp.t.Lifeform:
          return null !== (op = lp.i[Zp]) && void 0 !== op ? op : null;
        case Cp.t.Throwable:
          return null !== (gp = bp.k[Zp]) && void 0 !== gp ? gp : null;
        case Cp.t.Mesh:
          return "Mesh";
        case Cp.t.Audio:
          return "AudioEntity";
        case Cp.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const Fp = new TextDecoder;

    function Ap(pp, op, gp) {
      if (gp < jp.Wd.HEAD_BYTES) return null;
      const Zp = pp.getUint32(op, !0),
        Tp = pp.getUint32(op + 20, !0),
        zp = pp.getUint32(op + 24, !0),
        Op = jp.Wd.HEAD_BYTES + (0, jp.Fe)(Tp);
      if (Zp !== jp.Wd.UPDATE && Zp !== jp.Wd.REMOVE || Tp > gp || Op + zp > gp) return null;
      const Dp = (gp, Zp) => Fp.decode(new Uint8Array(pp.buffer, pp.byteOffset + op + gp, Zp)),
        ap = pp.getFloat64(op + 12, !0);
      return {
        op: Zp,
        level: pp.getFloat64(op + 4, !0),
        durationMs: Number.isNaN(ap) ? null : ap,
        name: Dp(jp.Wd.HEAD_BYTES, Tp),
        icon: Dp(Op, zp)
      }
    }

    function yp(pp, op, gp) {
      return new qp.d(`event ${pp} at ${op} of ${gp} bytes`)
    }
    var sp = gp(9068),
      Jp = gp(421);
    var Lp = gp(41652),
      kp = gp(2627),
      Mp = gp(11669),
      np = gp(43225),
      Xp = gp(2550),
      mp = gp(41542);
    const Wp = ["linear", "easeIn", "easeOut", "easeInOut"],
      cp = ["feet", "eye"],
      Gp = ["movement", "camera", "cursor"],
      wp = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Pp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (pp === op || Number.isNaN(pp) && Number.isNaN(op)) return !0;
      if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
      const Zp = pp,
        Tp = op;
      for (const zp of new Set([...Object.keys(Zp), ...Object.keys(Tp)]))
        if (!gp.includes(zp) && !Pp(Zp[zp], Tp[zp])) return !1;
      return !0
    }
    const Hp = 1e4,
      Yp = 10,
      xp = 120,
      Qp = 128,
      Ep = 5e3,
      hp = 1e4,
      tp = 5e3,
      ep = 200,
      fp = 333,
      Kp = 180,
      Np = 64,
      po = 6e5,
      oo = 64,
      go = 128,
      Zo = 360,
      To = 90,
      zo = 1e6,
      Oo = 1e-6,
      Do = -1,
      ao = 2,
      Bo = "#000000";
    var Io = gp(41765);

    function bo(pp, op, gp, Zp) {
      if (!(Zp > 0)) return op;
      const Tp = op > pp ? Math.min(op, pp + gp / Zp) : Math.max(op, pp - gp / Zp);
      return Math.abs(op - Tp) < 1e-9 ? op : Tp
    }
    class jo {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Rm = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Bo,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(pp) {
        !this.isGoingOut() && this.sinceTurnMs < fp ? this.waiting = {
          turn: "out",
          transition: pp
        } : (this.waiting = null, this.startOut(pp))
      }
      fadeIn(pp) {
        this.isGoingOut() ? this.sinceTurnMs < fp ? this.waiting = {
          turn: "in",
          minMs: pp
        } : (this.waiting = null, this.startIn(pp)) : this.waiting = null
      }
      advance(pp) {
        const op = this.waiting;
        if (null === op) return this.step(pp);
        const gp = fp - this.sinceTurnMs;
        if (gp > pp) return this.step(pp);
        const Zp = this.step(gp);
        return this.waiting = null, "out" === op.turn ? this.startOut(op.transition) : this.startIn(op.minMs), this.step(pp - gp) || Zp
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(pp) {
        ("in" === this.phase || null === this.phase && this.clearMs < fp) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = pp.colour), this.outMs = pp.outMs, this.holdMs = pp.holdMs, this.inMs = pp.inMs
      }
      startIn(pp) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(pp, this.inMs)
      }
      step(pp) {
        const op = this.screen;
        this.sinceTurnMs += pp, null === this.phase && (this.clearMs += pp);
        let gp = !1,
          Zp = pp;
        if ("out" === this.phase) {
          const Tp = (1 - op.alpha) * this.outMs;
          if (op.alpha = bo(op.alpha, 1, pp, this.outMs), op.alpha < 1) return !1;
          this.phase = "hold", this.Rm = 0, Zp = Math.max(0, pp - Tp), gp = !0
        }
        let Tp = pp;
        if ("hold" === this.phase) {
          this.Rm += Zp;
          const pp = Math.min(this.Rm - this.holdMs, this.sinceTurnMs - fp);
          if (pp < 0 || gp) return gp;
          this.phase = "in", this.sinceTurnMs = pp, Tp = pp
        }
        return "in" === this.phase && (op.alpha = bo(op.alpha, 0, Tp, this.inMs), op.alpha <= 0 && (this.phase = null, this.clearMs = 0)), gp
      }
    }
    const qo = {
      qm: 0,
      Um: 0
    };

    function Co(pp, op) {
      return op[0] = pp[0], op[1] = pp[1], op[2] = pp[2], op
    }

    function io(pp, op) {
      return Co(pp.position, op.position), op.heading = pp.heading, op.pitch = pp.pitch, op.fov = pp.fov, op
    }

    function Uo(pp, op) {
      return Array.isArray(pp) && pp.length === op && pp.every(Number.isFinite)
    }

    function ro(pp) {
      return Uo(pp.position, 3) && Number.isFinite(pp.heading) && Number.isFinite(pp.pitch) && Number.isFinite(pp.fov)
    }
    const Vo = Wp,
      vo = Gp,
      So = cp;

    function Ro(pp, op, gp, Zp) {
      return Number.isFinite(pp) ? Math.min(gp, Math.max(op, pp)) : Zp
    }

    function Fo(pp, op, gp) {
      return void 0 !== pp && Number.isFinite(pp) ? Math.min(gp, Math.max(op, pp)) : void 0
    }

    function Ao(pp) {
      const op = zo;
      return [Math.min(op, Math.max(-op, pp[0])), Math.min(op, Math.max(-op, pp[1])), Math.min(op, Math.max(-op, pp[2]))]
    }

    function yo(pp) {
      return "string" === typeof pp ? pp : Uo(pp, 3) ? Ao(pp) : void 0
    }
    const so = new RegExp("^-[1-9][0-9]*$");

    function Jo(pp) {
      return "string" === typeof pp && so.test(pp)
    }

    function Lo(pp) {
      const op = [];
      if (!Array.isArray(pp)) return op;
      for (const gp of pp.slice(0, oo)) {
        const pp = yo(gp);
        void 0 === pp || "string" === typeof pp && !Jo(pp) || op.push(pp)
      }
      return op
    }

    function ko(pp) {
      if (!Uo(pp, 3)) return;
      const op = Math.max(Math.abs(pp[0]), Math.abs(pp[1]), Math.abs(pp[2])),
        gp = Math.hypot(pp[0] / op, pp[1] / op, pp[2] / op);
      return 0 === op || op * gp < Oo ? void 0 : [pp[0] / op / gp, pp[1] / op / gp, pp[2] / op / gp]
    }

    function Mo(pp) {
      if (void 0 !== pp) return "string" === typeof pp ? Vo.includes(pp) ? pp : void 0 : Uo(pp, 4) ? [Ro(pp[0], 0, 1, 0), Ro(pp[1], Do, ao, 0), Ro(pp[2], 0, 1, 1), Ro(pp[3], Do, ao, 1)] : "linear"
    }

    function no(pp) {
      if (pp) return {
        maxYaw: Ro(pp.maxYaw, 0, Kp, 0),
        maxPitch: Ro(pp.maxPitch, 0, Kp, 0),
        returnMs: Fo(pp.returnMs, 0, hp)
      }
    }
    const Xo = new RegExp("^#[0-9a-fA-F]{6}$");

    function mo(pp) {
      var op;
      if ("object" !== typeof pp || null === pp) return;
      const gp = tp,
        Zp = ep;
      return {
        colour: "string" === typeof pp.colour && Xo.test(pp.colour) ? pp.colour : Bo,
        outMs: Ro(pp.outMs, Zp, gp, Zp),
        holdMs: Ro(null !== (op = pp.holdMs) && void 0 !== op ? op : 0, 0, gp, 0),
        inMs: Ro(pp.inMs, Zp, gp, Zp)
      }
    }

    function Wo(pp) {
      return !0 === pp || void 0
    }

    function co(pp) {
      if ("object" !== typeof pp || null === pp) return !1;
      const op = pp.lookAt;
      return Number.isFinite(pp.timeMs) && Uo(pp.position, 3) && (void 0 === op || "string" === typeof op || Uo(op, 3))
    }

    function Go(pp) {
      return {
        ...pp,
        timeMs: Ro(pp.timeMs, 0, po, 0),
        position: Ao(pp.position),
        lookAt: yo(pp.lookAt),
        lookDirection: ko(pp.lookDirection),
        fov: Fo(pp.fov, Yp, xp),
        easing: Mo(pp.easing)
      }
    }

    function wo(pp) {
      const op = [];
      if (!Array.isArray(pp)) return op;
      for (const gp of pp.slice(0, Np)) {
        if (!co(gp)) continue;
        const pp = Go(gp);
        (0 === op.length || pp.timeMs > op[op.length - 1].timeMs) && op.push(pp)
      }
      return op
    }
    var Po = gp(41768),
      Ho = gp(41347);

    function uo(pp, op) {
      for (let gp = 0; gp < op.length; gp++) op[gp] = pp[gp]
    }

    function Yo(pp, op) {
      var gp;
      return null !== (gp = pp.fov) && void 0 !== gp ? gp : op.getDefaultFov()
    }

    function xo(pp, op, gp, Zp, Tp) {
      const zp = 2 / Zp,
        Op = Math.exp(-zp * Tp);
      for (let Dp = 0; Dp < pp.length; Dp++) {
        const Zp = pp[Dp] - gp[Dp],
          ap = (op[Dp] + zp * Zp) * Tp;
        pp[Dp] = gp[Dp] + (Zp + ap) * Op, op[Dp] = (op[Dp] - zp * ap) * Op
      }
    }
    class Qo {
      constructor(pp, op, gp, Zp) {
        var Tp, zp, Op, Dp, ap;
        this.settings = pp, this.Xl = op, this.targets = gp, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.wC = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, mp.A)((0, Xp.e)(null !== (Tp = pp.viewHeading) && void 0 !== Tp ? Tp : 0)),
          pitch: (0, mp.n)((0, Xp.e)(null !== (zp = pp.viewElevation) && void 0 !== zp ? zp : 45))
        }, this.closestDistance = null !== (Op = pp.closestDistance) && void 0 !== Op ? Op : Math.min(6, null !== (Dp = pp.furthestDistance) && void 0 !== Dp ? Dp : 1 / 0), this.furthestDistance = null !== (ap = pp.furthestDistance) && void 0 !== ap ? ap : Math.max(64, this.closestDistance);
        const Bp = (0, mp.l)(this.base.heading, this.base.pitch, this.forward),
          Ip = Zp.position,
          lp = this.closestDistance;
        this.goal = [Ip[0] + Bp[0] * lp, Ip[1] + Bp[1] * lp, Ip[2] + Bp[2] * lp, lp, this.base.heading, this.base.pitch]
      }
      update(pp, op, gp) {
        var Zp, Tp;
        this.placeGoal(null !== (Zp = this.settings.fov) && void 0 !== Zp ? Zp : this.Xl.getBaseFov()), this.goal[4] = (0, mp.C)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const zp = null !== (Tp = this.settings.smoothMs) && void 0 !== Tp ? Tp : 400;
        !this.started || zp < 1 ? (uo(this.goal, this.smoothed), this.wC.fill(0), this.started = !0) : xo(this.smoothed, this.wC, this.goal, zp, pp), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, mp.n)(this.smoothed[5]), op.apply(this.angles, gp);
        const Op = (0, mp.l)(gp.heading, gp.pitch, this.forward);
        for (let Dp = 0; Dp < 3; Dp++) gp.position[Dp] = this.smoothed[Dp] - Op[Dp] * this.smoothed[3];
        gp.fov = Yo(this.settings, this.Xl)
      }
      continueFrom(pp) {
        pp instanceof Qo && (uo(pp.goal, this.goal), uo(pp.smoothed, this.smoothed), uo(pp.wC, this.wC), this.framedTargets = pp.framedTargets, this.started = pp.started)
      }
      reset() {
        this.wC.fill(0), this.started = !1
      }
      placeGoal(pp) {
        var op;
        let gp = 0;
        for (const Bp of this.settings.targets) {
          const pp = this.targets.currentAimPoint(Bp);
          pp && Co(pp, this.pointAt(gp++))
        }
        if (gp > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const pp = this.targets.aimPoint(this.Xl.localPlayerId);
          pp && Co(pp, this.pointAt(gp++))
        }
        const Zp = this.goal;
        if (0 === gp) return void(Zp[3] = this.withinDistances(Zp[3]));
        for (let Bp = 0; Bp < 3; Bp++) {
          let pp = 1 / 0,
            op = -1 / 0;
          for (let Zp = 0; Zp < gp; Zp++) pp = Math.min(pp, this.points[Zp][Bp]), op = Math.max(op, this.points[Zp][Bp]);
          Zp[Bp] = (pp + op) / 2
        }
        let Tp = 0;
        for (let Bp = 0; Bp < gp; Bp++) {
          const pp = this.points[Bp];
          Tp = Math.max(Tp, Math.hypot(pp[0] - Zp[0], pp[1] - Zp[1], pp[2] - Zp[2]))
        }
        const zp = Math.tan((0, Xp.e)(pp) / 2),
          Op = Math.atan(zp * (!0 === this.settings.letterbox ? Ho.e : 1)),
          Dp = Math.atan(zp * this.Xl.getAspectRatio()),
          ap = (Tp + (null !== (op = this.settings.padding) && void 0 !== op ? op : 2)) / Math.sin(Math.min(Op, Dp));
        Zp[3] = this.withinDistances(ap)
      }
      withinDistances(pp) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, pp))
      }
      pointAt(pp) {
        return pp === this.points.length && this.points.push([0, 0, 0]), this.points[pp]
      }
    }
    class Eo {
      constructor(pp) {
        this.limits = pp, this.yawOffset = 0, this.pitchOffset = 0, this.zj = 0, this.pointedAt = null
      }
      continueFrom(pp) {
        this.limits && (this.yawOffset = pp.yawOffset, this.pitchOffset = pp.pitchOffset, this.zj = pp.zj)
      }
      update(pp, op) {
        const gp = this.limits;
        if (!gp) return;
        const Zp = Number.isFinite(op.qm) ? op.qm : 0,
          Tp = Number.isFinite(op.Um) ? op.Um : 0;
        if (op.pointedAt) this.zj = 0, this.pointedAt = {
          heading: op.pointedAt.heading,
          pitch: op.pointedAt.pitch
        };
        else if (0 !== Zp || 0 !== Tp) this.zj = 0, this.yawOffset += Zp, this.pitchOffset += Tp;
        else {
          const op = Math.max(0, this.zj + pp - 200) - Math.max(0, this.zj - 200);
          if (this.zj += pp, void 0 !== gp.returnMs && op > 0) {
            const pp = gp.returnMs > 0 ? Math.exp(-3 * op / gp.returnMs) : 0;
            this.yawOffset *= pp, this.pitchOffset *= pp
          }
        }
        this.clampOffsets(gp)
      }
      clampOffsets(pp) {
        if (pp.maxYaw >= 180) this.yawOffset = (0, mp.B)(0, this.yawOffset);
        else {
          const op = (0, Xp.e)(pp.maxYaw);
          this.yawOffset = Math.max(-op, Math.min(op, this.yawOffset))
        }
        const op = (0, Xp.e)(pp.maxPitch);
        this.pitchOffset = Math.max(-op, Math.min(op, this.pitchOffset))
      }
      apply(pp, op) {
        this.pointedAt && this.limits && (this.yawOffset = (0, mp.B)(pp.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - pp.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const gp = (0, mp.n)(pp.pitch + this.pitchOffset);
        this.pitchOffset = gp - pp.pitch, op.heading = (0, mp.A)(pp.heading + this.yawOffset), op.pitch = gp
      }
      unapply(pp, op) {
        op.heading = (0, mp.A)(pp.heading - this.yawOffset), op.pitch = (0, mp.n)(pp.pitch - this.pitchOffset)
      }
    }
    const ho = 1e-6;

    function to(pp) {
      return Math.sqrt(pp[0] * pp[0] + pp[1] * pp[1] + pp[2] * pp[2])
    }

    function eo(pp, op, gp, Zp, Tp) {
      const zp = Tp * Tp,
        Op = zp * Tp;
      return (2 * Op - 3 * zp + 1) * pp + (Op - 2 * zp + Tp) * op + (-2 * Op + 3 * zp) * gp + (Op - zp) * Zp
    }

    function fo(pp, op, gp, Zp, Tp) {
      const zp = Tp * Tp;
      return (6 * zp - 6 * Tp) * pp + (3 * zp - 4 * Tp + 1) * op + (-6 * zp + 6 * Tp) * gp + (3 * zp - 2 * Tp) * Zp
    }

    function Ko(pp, op) {
      const gp = op[0] - pp[0],
        Zp = op[1] - pp[1],
        Tp = op[2] - pp[2];
      return Math.sqrt(gp * gp + Zp * Zp + Tp * Tp)
    }

    function No(pp, op, gp, Zp, Tp, zp) {
      for (let Op = 0; Op < 3; Op++) zp[Op] = Tp ? pp[Op] * Zp : gp[Op] - op[Op];
      return Tp && function(pp, op) {
        const gp = to(pp);
        if (gp > op) {
          const Zp = op / gp;
          pp[0] *= Zp, pp[1] *= Zp, pp[2] *= Zp
        }
      }(zp, 3 * Ko(op, gp)), zp
    }

    function pg(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < 3; Tp++) Zp[Tp] = 6 * (op[Tp] - pp[Tp]) - 2 * gp[Tp];
      if (to(Zp) < ho)
        for (let Tp = 0; Tp < 3; Tp++) Zp[Tp] = op[Tp] - pp[Tp];
      return Zp
    }

    function og(pp, op) {
      return [2 * op[0] - pp[0], 2 * op[1] - pp[1], 2 * op[2] - pp[2]]
    }

    function gg(pp, op, gp, Zp, Tp, zp, Op) {
      if (!zp && !Op) return 0;
      const Dp = zp ? pp : 2 * op - gp,
        ap = Op ? gp : 2 * op - pp,
        Bp = zp ? Zp : Tp,
        Ip = Op ? Tp : Zp,
        lp = (op - Dp) / Bp,
        bp = (ap - op) / Ip;
      if (lp * bp <= 0) return 0;
      const jp = (ap - Dp) / (Bp + Ip),
        qp = 3 * Math.min(Math.abs(lp), Math.abs(bp));
      return Math.max(-qp, Math.min(qp, jp))
    }

    function Zg(pp, op, gp, Zp, Tp, zp, Op) {
      const {
        u: Dp,
        segmentMs: ap
      } = pp;
      if (!pp.curved) return gp + (Zp - gp) * Dp;
      return eo(gp, gg(op, gp, Zp, pp.beforeMs, ap, zp, !0) * ap, Zp, gg(gp, Zp, Tp, ap, pp.afterMs, !0, Op) * ap, Dp)
    }

    function Tg(pp) {
      return Math.abs(pp.pitch) >= mp.e
    }
    class zg {
      constructor(pp, op, gp, Zp, Tp) {
        this.nodes = pp, this.prevNodes = gp, this.nextNodes = Zp, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = pp.map(((pp, gp) => this.nodeTangent(op, Tp, gp)))
      }
      sample(pp, op, gp) {
        const {
          index: Zp,
          toIndex: Tp,
          segmentMs: zp,
          curved: Op
        } = pp, Dp = this.fromAngles, ap = this.toAngles, Bp = this.nodeAngles(Zp, gp.position, op, Dp), Ip = this.nodeAngles(Tp, gp.position, op, ap);
        if (zp > 0 && "aim" !== Bp && "aim" !== Ip && this.liveTangent(pp, Dp)) return gp.heading = (0, mp.A)(Dp.heading), void(gp.pitch = Dp.pitch);
        if ("none" === Bp && "none" === Ip) return;
        !Op && zp > 0 && ("tangent" === Bp && this.liveTangent(pp, Dp), "tangent" === Ip && this.liveTangent(pp, ap)), "none" === Bp ? (0, mp.r)(ap, Dp) : "none" === Ip && (0, mp.r)(Dp, ap);
        const lp = Op && pp.beforeIndex >= 0 && "none" !== this.nodeAngles(pp.beforeIndex, gp.position, op, this.beforeAngles),
          bp = Op && pp.afterIndex >= 0 && "none" !== this.nodeAngles(pp.afterIndex, gp.position, op, this.afterAngles),
          jp = (0, mp.C)(Dp.heading, ap.heading),
          qp = Zg(pp, lp ? (0, mp.C)(Dp.heading, this.beforeAngles.heading) : 0, Dp.heading, jp, bp ? (0, mp.C)(jp, this.afterAngles.heading) : 0, lp, bp);
        gp.heading = (0, mp.A)(qp), gp.pitch = (0, mp.n)(Zg(pp, this.beforeAngles.pitch, Dp.pitch, ap.pitch, this.afterAngles.pitch, lp, bp))
      }
      nodeAngles(pp, op, gp, Zp) {
        const Tp = this.rawNodeAngles(pp, op, gp, Zp);
        return "none" !== Tp && Tg(Zp) && !this.borrowHeading(this.prevNodes[pp], op, gp, Zp) && this.borrowHeading(this.nextNodes[pp], op, gp, Zp), Tp
      }
      borrowHeading(pp, op, gp, Zp) {
        const Tp = this.borrowedAngles;
        return !(pp < 0 || "none" === this.rawNodeAngles(pp, op, gp, Tp) || Tg(Tp)) && (Zp.heading = Tp.heading, !0)
      }
      rawNodeAngles(pp, op, gp, Zp) {
        const Tp = this.nodes[pp].keyframe;
        if (Tp.lookDirection) return (0, mp.t)(Tp.lookDirection, Zp), "aim";
        if (void 0 !== Tp.lookAt) {
          const pp = gp(Tp.lookAt);
          if (pp) return (0, mp.w)(op, pp, Zp), "aim"
        }
        const zp = this.tangents[pp];
        return zp ? ((0, mp.r)(zp, Zp), "tangent") : "none"
      }
      liveTangent(pp, op) {
        const gp = this.nodes[pp.index].position,
          Zp = this.nodes[pp.toIndex].position,
          Tp = this.derivative;
        for (let zp = 0; zp < 3; zp++) Tp[zp] = fo(gp[zp], pp.fromTangent[zp], Zp[zp], pp.toTangent[zp], pp.u);
        return to(Tp) > 1e-9 ? ((0, mp.t)(Tp, op), !0) : !(Ko(gp, Zp) < ho) && ((0, mp.t)(pg(gp, Zp, pp.u < .5 ? pp.toTangent : pp.fromTangent, Tp), op), !0)
      }
      nodeTangent(pp, op, gp) {
        var Zp;
        const Tp = pp[gp];
        if (to(Tp) > 1e-9) return (0, mp.t)(Tp, {
          heading: 0,
          pitch: 0
        });
        const zp = null !== (Zp = this.restDirectionTo(gp, gp + 1, pp, op)) && void 0 !== Zp ? Zp : this.restDirectionTo(gp, gp - 1, pp, op);
        return zp ? (0, mp.t)(zp, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(pp, op, gp, Zp) {
        const Tp = this.nodes[pp],
          zp = this.nodes[op];
        if (!zp || Ko(Tp.position, zp.position) < ho) return null;
        const [Op, Dp] = op > pp ? [Tp, zp] : [zp, Tp], ap = No(gp[op], Op.position, Dp.position, Dp.timeMs - Op.timeMs, Zp, [0, 0, 0]);
        return pg(Op.position, Dp.position, ap, [0, 0, 0])
      }
    }

    function Og(pp, op) {
      const gp = pp.lookDirection || op.lookDirection ? function(pp, op) {
        if (!pp || !op) return pp === op;
        const gp = to(pp),
          Zp = to(op);
        return Math.hypot(pp[0] / gp - op[0] / Zp, pp[1] / gp - op[1] / Zp, pp[2] / gp - op[2] / Zp) < ho
      }(pp.lookDirection, op.lookDirection) : (Zp = pp.lookAt, Tp = op.lookAt, "object" !== typeof Zp || "object" !== typeof Tp ? Zp === Tp : Ko(Zp, Tp) < ho);
      var Zp, Tp;
      return Ko(pp.position, op.position) < ho && pp.fov === op.fov && gp
    }
    class Dg {
      constructor(pp, op, gp) {
        if (this.smooth = op, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === pp.length) throw new Error("A camera path needs at least one keyframe");
        for (let Op = 1; Op < pp.length; Op++)
          if (!(pp[Op].timeMs > pp[Op - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = pp.map((pp => {
          var op;
          return {
            timeMs: pp.timeMs,
            position: [...pp.position],
            keyframe: pp,
            easing: (0, Io.n)(null !== (op = pp.easing) && void 0 !== op ? op : "linear")
          }
        }));
        const Zp = this.nodes[0],
          Tp = this.nodes[this.nodes.length - 1],
          zp = gp && this.nodes.length > 1;
        zp && !Og(Zp.keyframe, Tp.keyframe) && this.nodes.push({
          ...Zp,
          timeMs: Tp.timeMs + (Tp.timeMs - Zp.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = zp ? this.nodes[this.nodes.length - 1].timeMs - Zp.timeMs : 0, this.prevNodes = this.nodes.map(((pp, op) => this.neighbour(op, -1))), this.nextNodes = this.nodes.map(((pp, op) => this.neighbour(op, 1))), this.prevGaps = this.prevNodes.map(((pp, op) => pp >= 0 ? this.gapMs(op, -1) : 0)), this.nextGaps = this.nextNodes.map(((pp, op) => pp >= 0 ? this.gapMs(op, 1) : 0)), this.velocities = this.nodes.map(((pp, op) => {
          const gp = this.prevNodes[op],
            Zp = this.nextNodes[op];
          return function(pp, op, gp, Zp, Tp, zp) {
            if (zp[0] = 0, zp[1] = 0, zp[2] = 0, !pp && !gp) return zp;
            const Op = null !== pp && void 0 !== pp ? pp : og(null !== gp && void 0 !== gp ? gp : op, op),
              Dp = null !== gp && void 0 !== gp ? gp : og(null !== pp && void 0 !== pp ? pp : op, op),
              ap = pp ? Zp : Tp,
              Bp = gp ? Tp : Zp,
              Ip = Ko(Op, op),
              lp = Ko(op, Dp);
            if (Ip < ho || lp < ho) return zp;
            const bp = Math.sqrt(Ip),
              jp = Math.sqrt(lp),
              qp = (bp + jp) / (ap + Bp);
            for (let Cp = 0; Cp < 3; Cp++) {
              const pp = (op[Cp] - Op[Cp]) / bp - (Dp[Cp] - Op[Cp]) / (bp + jp) + (Dp[Cp] - op[Cp]) / jp;
              zp[Cp] = pp * qp
            }
            return zp
          }(gp >= 0 ? this.nodes[gp].position : null, pp.position, Zp >= 0 ? this.nodes[Zp].position : null, this.prevGaps[op], this.nextGaps[op], [0, 0, 0])
        })), this.aim = new zg(this.nodes, this.velocities, this.prevNodes, this.nextNodes, op)
      }
      sample(pp, op, gp, Zp) {
        const Tp = this.findSegment(this.pathTime(pp));
        this.samplePosition(Tp, Zp.position), this.aim.sample(Tp, op, Zp);
        const {
          beforeIndex: zp,
          afterIndex: Op
        } = Tp;
        Zp.fov = Zg(Tp, zp >= 0 ? this.fovAt(zp, gp) : 0, this.fovAt(Tp.index, gp), this.fovAt(Tp.toIndex, gp), Op >= 0 ? this.fovAt(Op, gp) : 0, zp >= 0, Op >= 0)
      }
      pathTime(pp) {
        const op = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || pp <= op) return pp;
        const gp = pp - op;
        return op + gp - this.loopMs * Math.floor(gp / this.loopMs)
      }
      findSegment(pp) {
        const op = this.nodes,
          gp = this.segment;
        let Zp = gp.index;
        for (pp < op[Zp].timeMs && (Zp = 0); Zp < op.length - 2 && op[Zp + 1].timeMs <= pp;) Zp++;
        const Tp = Math.min(Zp + 1, op.length - 1),
          zp = op[Tp].timeMs - op[Zp].timeMs;
        return gp.index = Zp, gp.toIndex = Tp, gp.segmentMs = zp, gp.u = zp > 0 ? (0, Io.k)((pp - op[Zp].timeMs) / zp, op[Zp].easing) : 1, gp.curved = this.smooth && zp > 0, gp.beforeIndex = this.prevNodes[Zp], gp.afterIndex = this.nextNodes[Tp], gp.beforeMs = this.prevGaps[Zp], gp.afterMs = this.nextGaps[Tp], gp
      }
      samplePosition(pp, op) {
        const {
          fromTangent: gp,
          toTangent: Zp,
          curved: Tp
        } = pp, zp = this.nodes[pp.index].position, Op = this.nodes[pp.toIndex].position;
        No(this.velocities[pp.index], zp, Op, pp.segmentMs, Tp, gp), No(this.velocities[pp.toIndex], zp, Op, pp.segmentMs, Tp, Zp);
        const Dp = pp.u;
        for (let ap = 0; ap < 3; ap++) op[ap] = Tp ? eo(zp[ap], gp[ap], Op[ap], Zp[ap], Dp) : zp[ap] + (Op[ap] - zp[ap]) * Dp
      }
      fovAt(pp, op) {
        var gp;
        return null !== (gp = this.nodes[pp].keyframe.fov) && void 0 !== gp ? gp : op
      }
      neighbour(pp, op) {
        const gp = this.nodes.length - 1,
          Zp = pp + op;
        return Zp >= 0 && Zp <= gp ? Zp : this.loopMs <= 0 || gp < 2 ? -1 : Zp < 0 ? gp - 1 : 1
      }
      gapMs(pp, op) {
        const gp = this.nodes.length - 1;
        if (1 === op) {
          const op = pp === gp ? 0 : pp;
          return this.nodes[op + 1].timeMs - this.nodes[op].timeMs
        }
        const Zp = 0 === pp ? gp : pp;
        return this.nodes[Zp].timeMs - this.nodes[Zp - 1].timeMs
      }
    }

    function ag(pp, op, gp) {
      return null !== gp && Number.isFinite(gp) ? (pp.set(op, gp), gp) : pp.get(op)
    }
    class Bg {
      constructor(pp) {
        this.Xl = pp, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = op => pp.getEntityPosition(op), this.readAimPoint = op => pp.getEntityAimPoint(op)
      }
      aimPoint(pp) {
        return "string" !== typeof pp ? Uo(pp, 3) ? pp : null : this.resolve(pp, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(pp) {
        const op = "string" === typeof pp ? this.Xl.getEntityAimPoint(pp) : pp;
        return op && Uo(op, 3) ? op : null
      }
      feetPosition(pp) {
        return this.resolve(pp, this.readFeet, this.lastFeet)
      }
      heading(pp) {
        const op = ag(this.lastHeadings, pp, this.Xl.getEntityHeading(pp));
        return void 0 !== op ? op : pp === this.Xl.localPlayerId ? 0 : this.heading(this.Xl.localPlayerId)
      }
      pitch(pp) {
        var op;
        return null !== (op = ag(this.lastPitches, pp, this.Xl.getEntityPitch(pp))) && void 0 !== op ? op : 0
      }
      lookHeading(pp) {
        var op;
        return null !== (op = ag(this.lastLookHeadings, pp, this.Xl.getEntityLookHeading(pp))) && void 0 !== op ? op : this.heading(pp)
      }
      resolve(pp, op, gp) {
        const Zp = op(pp);
        let Tp = gp.get(pp);
        return Zp && Uo(Zp, 3) ? (Tp || (Tp = [0, 0, 0], gp.set(pp, Tp)), Tp[0] = Zp[0], Tp[1] = Zp[1], Tp[2] = Zp[2], Tp) : Tp || (pp === this.Xl.localPlayerId ? null : this.resolve(this.Xl.localPlayerId, op, gp))
      }
    }
    const Ig = 20 * Math.PI / 180,
      lg = Math.cos(Ig);
    class bg {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(pp, op, gp, Zp) {
        this.advance(Zp);
        const Tp = this.slice;
        pp < op && (pp < this.nearest[Tp] || !this.holdsAlong(Tp, gp)) && (this.nearest[Tp] = pp, this.nearestDir.set(gp, 3 * Tp));
        let zp = Math.min(pp, op);
        for (let ap = 0; ap < 8; ap++) this.nearest[ap] < zp && this.holdsAlong(ap, gp) && (zp = this.nearest[ap]);
        const Op = this.distance,
          Dp = Op < 0 || zp <= Op ? zp : zp + (Op - zp) * Math.exp(-Zp / 150);
        return op - Dp < .001 ? (this.reset(), op) : (this.distance = Dp, Dp)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Ix(pp) {
        this.distance = pp.distance, this.nearest.set(pp.nearest), this.nearestDir.set(pp.nearestDir), this.slice = pp.slice, this.sliceLeftMs = pp.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(pp, op) {
        const gp = 3 * pp;
        return op[0] * this.nearestDir[gp] + op[1] * this.nearestDir[gp + 1] + op[2] * this.nearestDir[gp + 2] >= lg
      }
      advance(pp) {
        if (pp >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= pp; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function jg(pp) {
      return {
        heading: pp.heading,
        pitch: pp.pitch
      }
    }

    function qg(pp, op) {
      Number.isFinite(pp.heading) && Number.isFinite(pp.pitch) || (0, mp.r)(op, pp)
    }

    function Cg(pp, op, gp, Zp, Tp) {
      if (op) return void(0, mp.t)(op, Tp);
      const zp = Zp.aimPoint(gp);
      zp && (0, mp.w)(pp, zp, Tp)
    }
    class ig {
      constructor(pp, op, gp, Zp) {
        this.settings = pp, this.Xl = op, this.targets = gp, this.base = void 0, this.base = jg(Zp)
      }
      update(pp, op, gp) {
        var Zp;
        const Tp = this.settings;
        Co(Tp.position, gp.position), Cg(Tp.position, Tp.lookDirection, null !== (Zp = Tp.lookAt) && void 0 !== Zp ? Zp : this.Xl.localPlayerId, this.targets, this.base), op.apply(this.base, gp), gp.fov = Yo(Tp, this.Xl)
      }
      continueFrom(pp) {
        pp instanceof ig && (0, mp.r)(pp.base, this.base)
      }
      reset(pp) {
        qg(this.base, pp)
      }
    }
    class Ug {
      constructor(pp, op, gp, Zp) {
        this.settings = pp, this.Xl = op, this.targets = gp, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.wC = [0, 0, 0], this.started = !1, this.pull = new bg, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Po.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = jg(Zp), this.goal = [...Zp.position]
      }
      update(pp, op, gp, Zp) {
        var Tp, zp;
        const Op = this.settings,
          Dp = null !== (Tp = Op.target) && void 0 !== Tp ? Tp : this.Xl.localPlayerId,
          ap = this.targets.feetPosition(Dp),
          Bp = "eye" === Op.anchor,
          Ip = Bp && !Op.lookDirection && void 0 === Op.lookAt;
        this.drag.update(Zp);
        let lp = !1;
        var bp, jp;
        ap && (lp = this.foundFeet && Ko(this.lastFeet, ap) > 32 + .1 * pp, Co(ap, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (bp = Bp ? this.targets.aimPoint(Dp) : null) && void 0 !== bp ? bp : ap, Dp), Ip || this.drag.orbit(this.goal, null !== (jp = this.targets.aimPoint(Dp)) && void 0 !== jp ? jp : ap));
        const qp = null !== (zp = Op.smoothMs) && void 0 !== zp ? zp : 0;
        !this.started || qp < 1 || lp ? (Co(this.goal, this.smoothed), this.wC.fill(0), this.started = !0) : xo(this.smoothed, this.wC, this.goal, qp, pp), lp && this.pull.reset(), Co(this.smoothed, gp.position);
        const Cp = !0 === Op.avoidTerrain ? this.pullIn(Dp, pp, gp) : 1;
        let ip = this.goal;
        if ("target" === Op.offsetSpace) ip = gp.position;
        else if (Cp < 1) {
          ip = this.aimOrigin;
          for (let pp = 0; pp < 3; pp++) ip[pp] = gp.position[pp] + (this.goal[pp] - this.smoothed[pp]) * Cp
        }
        if (Ip) {
          const op = this.targets.lookHeading(Dp),
            gp = this.targets.pitch(Dp),
            Zp = 1 - Math.exp(-pp / 50),
            Tp = (0, mp.A)(this.eyeHeading + (0, mp.B)(this.eyeHeading, op) * Zp),
            zp = this.eyePitch + (gp - this.eyePitch) * Zp,
            Op = Dp !== this.Xl.localPlayerId && Number.isFinite(Tp) && Number.isFinite(zp) && !lp;
          this.eyeHeading = Op ? Tp : (0, mp.A)(op), this.eyePitch = Op ? zp : gp, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Up;
          this.eyeHeading = NaN, this.eyePitch = NaN, Cg(ip, Op.lookDirection, null !== (Up = Op.lookAt) && void 0 !== Up ? Up : Dp, this.targets, this.base)
        }
        op.apply(Ip && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, gp), gp.fov = Yo(Op, this.Xl)
      }
      continueFrom(pp) {
        pp instanceof Ug && Pp(pp.settings.target, this.settings.target) && ((0, mp.r)(pp.base, this.base), Co(pp.goal, this.goal), Co(pp.lastFeet, this.lastFeet), this.foundFeet = pp.foundFeet, Co(pp.smoothed, this.smoothed), Co(pp.wC, this.wC), this.started = pp.started, this.eyeHeading = pp.eyeHeading, this.eyePitch = pp.eyePitch, pp.settings.anchor === this.settings.anchor && this.drag.Ix(pp.drag), !0 === pp.settings.avoidTerrain && this.pull.Ix(pp.pull))
      }
      reset(pp) {
        qg(this.base, pp), this.wC.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(pp, op, gp) {
        const Zp = this.targets.aimPoint(pp),
          Tp = gp.position,
          zp = Zp ? Ko(Zp, Tp) : NaN;
        if (!Zp || !(zp > 0)) return this.pull.reset(), 1;
        const Op = this.toCamera;
        for (let ap = 0; ap < 3; ap++) Op[ap] = (Tp[ap] - Zp[ap]) / zp;
        const Dp = this.pull.update(function(pp, op, gp, Zp) {
          const Tp = pp.raycastTerrain(op, gp, Zp);
          return null !== Tp && Number.isFinite(Tp) ? Math.min(Zp, Math.max(0, Tp - .2)) : Zp
        }(this.Xl, Zp, Op, zp), zp, Op, op);
        if (Dp >= zp) return 1;
        for (let ap = 0; ap < 3; ap++) Tp[ap] = Zp[ap] + Op[ap] * Dp;
        return Dp / zp
      }
      placeGoal(pp, op) {
        const gp = this.settings.offset;
        let Zp = gp[0],
          Tp = gp[2];
        if ("target" === this.settings.offsetSpace) {
          const pp = this.targets.heading(op),
            zp = Math.cos(pp),
            Op = Math.sin(pp);
          Zp = gp[0] * zp + gp[2] * Op, Tp = -gp[0] * Op + gp[2] * zp
        }
        this.goal[0] = pp[0] + Zp, this.goal[1] = pp[1] + gp[1], this.goal[2] = pp[2] + Tp
      }
    }
    class rg {
      constructor(pp, op, gp, Zp) {
        var Tp, zp;
        this.settings = pp, this.Xl = op, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = pp.keyframes.length > 0 ? new Dg(pp.keyframes, null === (Tp = pp.smooth) || void 0 === Tp || Tp, null !== (zp = pp.loop) && void 0 !== zp && zp) : null, this.base = io(Zp, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = pp => gp.aimPoint(pp)
      }
      update(pp, op, gp) {
        this.elapsedMs += pp;
        const Zp = Yo(this.settings, this.Xl);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Zp, this.base) : this.base.fov = Zp, Co(this.base.position, gp.position), gp.fov = this.base.fov, op.apply(this.base, gp)
      }
      continueFrom(pp) {
        pp instanceof rg && Pp(pp.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = pp.elapsedMs, io(pp.base, this.base))
      }
      reset(pp) {
        qg(this.base, pp), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function dg(pp, op) {
      return function(pp, op) {
        return Pp(pp, op, wp)
      }(pp, op)
    }
    class Vg {
      constructor(pp, op, gp) {
        var Zp;
        this.settings = pp, this.Xl = op, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Tp = null !== gp && gp.settings.mode === pp.mode,
          zp = Tp ? gp.pose : op.getDefaultPose();
        this.pose = io(zp, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = io(Tp ? gp.lastGoodPose : zp, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Eo(pp.playerLook), this.targets = null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.targets) && void 0 !== Zp ? Zp : new Bg(op);
        const Op = io(zp, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Tp && gp.look.unapply(Op, Op), this.mode = function(pp, op, gp, Zp) {
          switch (pp.mode) {
            case "fixed":
              return new ig(pp, op, gp, Zp);
            case "follow":
              return new Ug(pp, op, gp, Zp);
            case "path":
              return new rg(pp, op, gp, Zp);
            case "frame":
              return new Qo(pp, op, gp, Zp)
          }
        }(pp, op, this.targets, Op), Tp && (this.look.continueFrom(gp.look), this.mode.continueFrom(gp.mode))
      }
      update(pp, op) {
        return this.look.update(pp, op), this.mode.update(pp, this.look, this.pose, op), ro(this.pose) ? io(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), io(this.lastGoodPose, this.pose), this.mode.reset(ro(this.lastGoodPose) ? this.lastGoodPose : this.Xl.getDefaultPose())), this.pose
      }
    }

    function vg(pp) {
      return [0, 0, pp[2], pp[3]]
    }
    class Sg {
      constructor(pp) {
        this.Xl = pp, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new jo, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(pp) {
        const op = function(pp) {
          if ("object" !== typeof pp || null === pp) return {
            mode: "default"
          };
          const op = {
              blendInMs: Fo(pp.blendInMs, 0, Hp),
              blendEasing: Mo(pp.blendEasing),
              transition: mo(pp.transition),
              letterbox: Wo(pp.letterbox),
              hideHud: Wo(pp.hideHud)
            },
            gp = {
              mode: "default",
              ...op
            };
          if ("default" === pp.mode || "fixed" === pp.mode && !Uo(pp.position, 3)) return gp;
          const Zp = {
            ...op,
            fov: Fo(pp.fov, Yp, xp),
            playerFacing: (Tp = pp.playerFacing, vo.includes(Tp) ? Tp : void 0),
            playerLook: no(pp.playerLook)
          };
          var Tp, zp, Op;
          switch (pp.mode) {
            case "fixed":
              return {
                ...pp, ...Zp, position: Ao(pp.position), lookAt: yo(pp.lookAt), lookDirection: ko(pp.lookDirection)
              };
            case "follow":
              return {
                ...pp, ...Zp, target: "string" === typeof pp.target ? pp.target : void 0, anchor: (Op = pp.anchor, So.includes(Op) ? Op : void 0), lookAt: yo(pp.lookAt), offset: (zp = pp.offset, Array.isArray(zp) ? [Ro(zp[0], -Qp, Qp, 0), Ro(zp[1], -Qp, Qp, 0), Ro(zp[2], -Qp, Qp, 0)] : [0, 0, 0]), lookDirection: ko(pp.lookDirection), smoothMs: Fo(pp.smoothMs, 0, Ep)
              };
            case "path":
              return {
                ...pp, ...Zp, keyframes: wo(pp.keyframes)
              };
            case "frame":
              return {
                ...pp, ...Zp, targets: Lo(pp.targets), viewHeading: Fo(pp.viewHeading, -Zo, Zo), viewElevation: Fo(pp.viewElevation, 0, To), padding: Fo(pp.padding, 0, go), closestDistance: Fo(pp.closestDistance, 0, go), furthestDistance: Fo(pp.furthestDistance, 0, go), smoothMs: Fo(pp.smoothMs, 0, Ep)
              };
            default:
              return gp
          }
        }(pp);
        if (Pp(op, this.pending ? this.pending.settings : this.settings)) return;
        const gp = dg(this.settings, op);
        if (void 0 !== op.transition && !gp) return this.pending = {
          settings: op,
          shot: "default" === op.mode ? null : new Vg(op, this.Xl, null)
        }, void this.fade.fadeOut(op.transition);
        const Zp = null !== this.pending;
        this.pending = null, !Zp && gp || this.fade.fadeIn(ep), this.show(op, !1)
      }
      show(pp, op) {
        var gp, Zp;
        if (Pp(pp, this.settings)) return;
        const Tp = !op && dg(this.settings, pp);
        this.settings = pp;
        const zp = null !== this.blend && this.blend.elapsedMs > 0,
          Op = io(this.hasOutput ? this.output : this.Xl.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === pp.mode ? null : new Vg(pp, this.Xl, op ? null : this.shot), Tp) return;
        const Dp = op || !this.shot && !this.hasOutput ? 0 : null !== (gp = pp.blendInMs) && void 0 !== gp ? gp : 0;
        if (Dp <= 0) return void(this.blend = null);
        const ap = (0, Io.n)(null !== (Zp = pp.blendEasing) && void 0 !== Zp ? Zp : "easeInOut");
        this.blend = {
          from: Op,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Dp,
          easing: zp ? vg(ap) : ap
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
      update(pp, op) {
        const gp = Number.isFinite(pp) && pp > 0 ? pp : 0;
        if (this.fade.advance(gp) && null !== this.pending) {
          const {
            settings: pp
          } = this.pending;
          this.pending = null, this.show(pp, !0)
        }
        this.loadingPositions.length = 0;
        const Zp = this.pending;
        if (null !== Zp && void 0 !== Zp && Zp.shot) {
          const pp = "path" === Zp.settings.mode ? 0 : gp;
          this.noteLoadingPosition(Zp.shot.update(pp, qo).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Tp = this.shot ? this.shot.update(gp, op) : this.Xl.getDefaultPose();
        this.shot && this.noteLoadingPosition(Tp.position);
        const zp = this.blend;
        if (!zp) return this.writeOutput(Tp);
        zp.elapsedMs += gp;
        const Op = Math.min(1, zp.elapsedMs / zp.durationMs);
        if (zp.headingDelta = Number.isFinite(zp.headingDelta) ? (0, mp.C)(zp.headingDelta, Tp.heading - zp.from.heading) : (0, mp.B)(zp.from.heading, Tp.heading), function(pp, op, gp, Zp, Tp) {
            for (let zp = 0; zp < 3; zp++) Tp.position[zp] = pp.position[zp] + (op.position[zp] - pp.position[zp]) * Zp;
            Tp.heading = (0, mp.A)(pp.heading + gp * Zp), Tp.pitch = pp.pitch + (op.pitch - pp.pitch) * Zp, Tp.fov = pp.fov + (op.fov - pp.fov) * Zp
          }(zp.from, Tp, zp.headingDelta, (0, Io.k)(Op, zp.easing), this.mixed), Op >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else zp.fromScripted && this.noteLoadingPosition(zp.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(pp) {
        if (pp.every(Number.isFinite)) {
          const op = this.loadingPositions;
          op.push(Co(pp, this.loadingSlots[op.length]))
        }
      }
      writeOutput(pp) {
        const op = this.output;
        ro(pp) ? io(pp, op) : this.hasOutput || io(this.Xl.getDefaultPose(), op), op.pitch = (0, mp.n)(op.pitch);
        const gp = this.Xl.getDefaultFov(),
          Zp = Number.isFinite(gp) && gp > 0 && gp < 180,
          Tp = Zp ? Math.min(Yp, gp) : Yp,
          zp = Zp ? Math.max(xp, gp) : xp;
        return op.fov = Number.isFinite(op.fov) ? Math.min(zp, Math.max(Tp, op.fov)) : zp, this.hasOutput = !0, op
      }
    }
    var Rg = gp(42929),
      Fg = gp(4220);

    function Ag(pp) {
      if (!Jo(pp)) return null;
      const op = Number(pp);
      return (0 | op) === op ? op : null
    }
    class yg {
      constructor(pp) {
        this.api = pp, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.uz = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Cp.Sc, this.localName = String(Cp.Sc)
      }
      readView() {
        this.defaultPoseRead = !1, this.uz = null;
        const pp = this.api.queries.directorView() >= Cp.ub.BYTES ? this.api.scratchData(Cp.ub.BYTES, "the director's view") : null;
        null !== pp && (this.defaultFov = (0, Xp.p)(Cp.ub.fov(pp, 0)), this.baseFov = (0, Xp.p)(Cp.ub.baseFov(pp, 0)), this.aspect = Cp.ub.aspect(pp, 0), this.bodyHeading = Cp.ub.bodyHeading(pp, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(pp) {
        this.viewHeading = pp
      }
      get localPlayerId() {
        const pp = Cp.u.localId(this.api.apiView, 0);
        return pp !== this.localId && (this.localId = pp, this.localName = String(pp)), this.localName
      }
      getEntityPosition(pp) {
        return this.readEntity(pp) ? this.entityFeet : null
      }
      getEntityAimPoint(pp) {
        return this.readEntity(pp) ? this.entityAim : null
      }
      getEntityHeading(pp) {
        const op = Ag(pp);
        if (null === op) return null;
        const gp = Cp.u.localId(this.api.apiView, 0);
        return op === gp && gp !== Cp.Sc ? this.viewHeading : this.readEntity(pp) ? this.entityHeading : null
      }
      getEntityPitch(pp) {
        return this.readEntity(pp) ? this.entityPitch : null
      }
      getEntityLookHeading(pp) {
        return this.readEntity(pp) ? this.entityLookHeading : null
      }
      raycastTerrain(pp, op, gp) {
        const Zp = this.api.queries.cameraSweep(pp[0], pp[1], pp[2], op[0], op[1], op[2], gp);
        return Zp < gp - 1e-6 ? Zp : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const pp = this.defaultPose;
        pp.fov = this.defaultFov;
        const op = this.api.queries.directorDefaultPose() >= Cp.nb.BYTES ? this.api.scratchData(Cp.nb.BYTES, "the director's default pose") : null;
        if (null === op) return pp;
        for (let gp = 0; gp < 3; gp++) pp.position[gp] = Cp.nb.eye(op, 0, gp);
        return pp.heading = Cp.nb.heading(op, 0), pp.pitch = Cp.nb.pitch(op, 0), pp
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
      readEntity(pp) {
        const op = Ag(pp);
        if (null === op) return !1;
        if (op === this.uz) return this.entityLive;
        this.uz = op;
        const gp = this.api.queries.directorEntity(op) >= Cp.ob.BYTES ? this.api.scratchData(Cp.ob.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== gp, null === gp) return !1;
        for (let zp = 0; zp < 3; zp++) this.entityFeet[zp] = Cp.ob.feet(gp, 0, zp), this.entityAim[zp] = this.entityFeet[zp];
        this.entityAim[1] += Cp.ob.eyeHeight(gp, 0), this.entityHeading = Cp.ob.heading(gp, 0);
        const Zp = Cp.ob.pitch(gp, 0);
        this.entityPitch = Number.isNaN(Zp) ? null : Zp;
        const Tp = Cp.ob.lookHeading(gp, 0);
        return this.entityLookHeading = Number.isNaN(Tp) ? null : Tp, !0
      }
    }
    const sg = {
        mode: "default"
      },
      Jg = {
        show: () => {},
        clear: () => {}
      };

    function Lg() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class kg {
      constructor(pp) {
        this.options = pp, this.Xl = void 0, this.director = void 0, this.latest = sg, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          qm: 0,
          Um: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Cp.mb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Tj = new Int32Array(3 * Cp.Fd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Cp.Fd), this.Xl = new yg(pp.api), this.director = new Sg(this.Xl)
      }
      settingsChanged(pp) {
        let op = sg;
        if (pp.length > 0) try {
          op = (0, Rg.e)(pp)
        } catch {}
        this.latest = op, this.pending = op
      }
      call(pp, op, gp, Zp, Tp, zp) {
        var Op, Dp;
        this.holding = !1;
        const ap = this.answeredPose && 0 === (Zp & Cp.qb.Held);
        let Bp;
        try {
          Bp = this.answer(pp, op, gp, Zp, Tp, zp), this.threw = !1
        } catch (Ip) {
          this.options.reportError(Ip);
          Bp = !this.threw && this.answeredPose && !ap ? this.sendLastPose() : Cp.mb.None, this.threw = !0
        }
        return this.answeredPose = Bp !== Cp.mb.None, this.holding = this.answeredPose && !ap, null === (Op = (Dp = this.options).showFacing) || void 0 === Op || Op.call(Dp, this.holding ? this.facing : null), Bp
      }
      holdsView() {
        return this.holding
      }
      answer(pp, op, gp, Zp, Tp, zp) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Xl: Op
        } = this;
        Op.readView();
        if (0 !== (Zp & Cp.qb.Held) || Op.setViewHeading((0, mp.A)(Op.bodyHeading)), void 0 !== this.pending) {
          const pp = this.pending;
          this.pending = void 0, this.director.setSettings(pp), this.syncShownSettings()
        }
        this.readLook((0, Fg.c)(op), (0, Fg.c)(gp), Zp, (0, Fg.c)(Tp), (0, Fg.c)(zp));
        const Dp = this.director.update(pp / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Dp) return Cp.mb.None;
        const ap = this.lastPose;
        return Co(Dp.position, ap.position), ap.heading = (0, mp.A)(Dp.heading), ap.pitch = (0, mp.n)(Dp.pitch), ap.fovRadians = (0, Xp.e)(Dp.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Cp.mb.Pose;
        switch (this.facing) {
          case "camera":
            return Cp.mb.FaceCamera;
          case "cursor":
            return Cp.mb.FaceCursor;
          default:
            return Cp.mb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: pp,
          heading: op,
          pitch: gp,
          fovRadians: Zp
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(pp[0], pp[1], pp[2], op, gp, Zp) ? Cp.mb.None : this.lastAnswer
      }
      afterFrame(pp) {
        pp ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = sg, this.idle()
      }
      restart() {
        const pp = this.holding;
        this.idle(), this.holding = pp
      }
      idle() {
        var pp, op;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Sg(this.Xl), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (pp = (op = this.options).showFacing) || void 0 === pp || pp.call(op, null), this.setCentres(0)
      }
      syncShownSettings() {
        const pp = this.director.getSettings();
        if (pp === this.shownSettings) return;
        this.shownSettings = pp;
        const op = function(pp) {
          var op;
          const gp = "default" === pp.mode ? "movement" : null !== (op = pp.playerFacing) && void 0 !== op ? op : "movement";
          return "cursor" === gp ? {
            facing: gp,
            mouseTurns: null
          } : {
            facing: gp,
            mouseTurns: "default" !== pp.mode && void 0 !== pp.playerLook ? "look" : "view"
          }
        }(pp);
        this.facing = op.facing, this.mouseTurns = op.mouseTurns
      }
      readLook(pp, op, gp, Zp, Tp) {
        const zp = this.look;
        (0, Po.j)(zp);
        const Op = 0 !== (gp & Cp.qb.LookPointed);
        if (null === this.mouseTurns && !Op) return zp.qm = 0, zp.Um = 0, void(zp.pointedAt = void 0);
        let Dp;
        Op && (this.pointedAt.heading = Zp, this.pointedAt.pitch = Tp, Dp = this.pointedAt);
        const {
          Xl: ap
        } = this;
        ap.setViewHeading(function(pp, op, gp, Zp, Tp, zp) {
          return zp.qm = 0, zp.Um = 0, zp.pointedAt = void 0, void 0 !== Zp ? Tp ? (zp.pointedAt = Zp, pp) : (0, mp.A)(Zp.heading) : Tp ? (zp.qm = op, zp.Um = gp, pp) : (0, mp.A)(pp + op)
        }(ap.getViewHeading(), pp, op, Dp, "look" === this.mouseTurns, zp))
      }
      writeCentres(pp) {
        const op = this.next,
          gp = Math.min(pp.length, Cp.Fd);
        for (let Zp = 0; Zp < gp; Zp++)
          for (let gp = 0; gp < 3; gp++) op[3 * Zp + gp] = Math.floor(pp[Zp][gp] / Cp.D);
        this.setCentres(gp)
      }
      setCentres(pp) {
        const {
          Tj: op,
          next: gp
        } = this;
        let Zp = pp === this.centresLen;
        for (let Tp = 0; Zp && Tp < 3 * pp; Tp++) Zp = op[Tp] === gp[Tp];
        Zp || (op.fill(0), op.set(gp.subarray(0, 3 * pp)), this.centresLen = pp, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const pp = this.options.cmd();
        null !== pp && (0, Cp.Cf)(pp, 0, this.Tj, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var pp, op, gp;
        return null !== (pp = null === (op = (gp = this.options).screen) || void 0 === op ? void 0 : op.call(gp)) && void 0 !== pp ? pp : Jg
      }
      hidden() {
        var pp;
        return (null !== (pp = this.options.isPageHidden) && void 0 !== pp ? pp : Lg)()
      }
      now() {
        var pp, op, gp;
        return null !== (pp = null === (op = (gp = this.options).now) || void 0 === op ? void 0 : op.call(gp)) && void 0 !== pp ? pp : performance.now()
      }
    }
    var Mg = gp(937);
    var ng = gp(40900);
    const Xg = Cp.D * Cp.D * Cp.D,
      mg = Math.log2(Cp.D),
      Wg = Cp.D - 1,
      cg = 65535,
      Gg = Cp.Q.BYTES / 4,
      wg = new Uint16Array(Xg);

    function Pg(pp, op, gp) {
      return pp * Cp.D * Cp.D + op * Cp.D + gp
    }
    class Hg {
      constructor(pp) {
        this.chunk = pp
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(pp, op, gp) {
        return Pg(pp, op, gp)
      }
    }
    class ug {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Yg {
      constructor(pp, op, gp, Zp) {
        this.table = pp, this.slot = op, this.generation = gp, this.epoch = Zp, this.Cb = new Hg(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wg, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Uop() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get lC() {
        const pp = this.gameVoxels(),
          op = this.layers ??= new Uint16Array(Cp.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let gp = 0; 0 !== this.staleLayers; gp++) {
          const Zp = 1 << gp;
          0 !== (this.staleLayers & Zp) && (this.staleLayers &= ~Zp, op[gp] = xg(pp, gp))
        }
        return op
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const pp = this.voxelData(),
          op = this.writes;
        if (null === op || 0 === op.ids.size) return pp;
        if (op.from !== pp) {
          const gp = op.patched ??= new Uint16Array(Xg);
          gp.set(pp);
          for (const [pp, Zp] of op.ids) gp[pp] = Zp;
          op.from = pp
        }
        return op.patched
      }
      written(pp) {
        var op;
        return null === (op = this.writes) || void 0 === op ? void 0 : op.ids.get(pp)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(pp, op, gp) {
        const Zp = this.writes ??= new ug;
        Zp.ids.set(pp, op), gp && Zp.cleared.add(pp), null !== Zp.from && (Zp.patched[pp] = op);
        const Tp = 1 << (pp >> mg & Wg);
        Zp.layers |= Tp, this.staleLayers |= Tp, this.writeCount++
      }
      clearWrites() {
        const pp = this.writes;
        null !== pp && (this.staleLayers |= pp.layers, pp.ids.clear(), pp.cleared.clear(), pp.layers = 0, pp.from = null)
      }
      dataCleared(pp) {
        var op;
        return !0 === (null === (op = this.writes) || void 0 === op ? void 0 : op.cleared.has(pp))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const pp = this.table.slotWords(),
          op = this.slot * Gg;
        if (this.epoch !== this.table.epoch || op + Gg > pp.length || 0 === pp[op + 3] || pp[op + 2] !== this.generation) return this.data = wg, this.dataPtr = 0, wg;
        this.version = pp[op + 1];
        const gp = pp[op + 0],
          Zp = pp.buffer;
        return gp === this.dataPtr && Zp === this.dataBuffer || (this.dataPtr = gp, this.dataBuffer = Zp, this.data = this.table.voxelsAt(Zp, gp)), this.data
      }
    }

    function xg(pp, op) {
      const gp = pp[op * Cp.D];
      for (let Zp = 0; Zp < Cp.D; Zp++) {
        const Tp = Pg(Zp, op, 0);
        for (let op = 0; op < Cp.D; op++)
          if (pp[Tp + op] !== gp) return cg
      }
      return gp
    }
    const Qg = new Uint32Array(0);

    function Eg(pp, op, gp) {
      return Pg(pp & Wg, op & Wg, gp & Wg)
    }
    class hg {
      constructor(pp, op) {
        this.memory = pp, this.apiView = op, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Qg, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Qg, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(pp, op, gp, Zp, Tp, zp) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, zp === Cp.S.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (zp !== Cp.S.Stored && zp !== Cp.S.Unloaded) throw new qp.d(`ChunkSlot flags ${zp}`);
        const Op = (0, ng.d)(pp, op, gp);
        if (Op < 0) return;
        if (zp === Cp.S.Unloaded) return void this.chunks.delete(Op);
        const Dp = this.chunks.get(Op);
        (null === Dp || void 0 === Dp ? void 0 : Dp.slot) === Zp && Dp.generation === Tp || this.chunks.set(Op, new Yg(this, Zp, Tp, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const pp = this.apiView(),
          op = Cp.u.chunkSlotsPtr(pp, 0),
          gp = Cp.u.chunkSlotsLen(pp, 0);
        op === this.slotsPtr && gp === this.slotsLen || (this.slotsPtr = op, this.slotsLen = gp, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const pp = this.apiView(),
          op = Cp.u.walkThroughPtr(pp, 0),
          gp = Cp.u.walkThroughLen(pp, 0);
        op === this.walkPtr && gp === this.walkLen || (this.walkPtr = op, this.walkLen = gp, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const pp of this.written) pp.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const pp = this.memory().buffer;
        var op;
        pp !== this.slotsBuffer && (this.slotsBuffer = pp, this.slots = null !== (op = (0, qp.q)(Uint32Array, pp, this.slotsPtr, this.slotsLen * Gg, "the chunk directory")) && void 0 !== op ? op : Qg);
        return this.slots
      }
      voxelsAt(pp, op) {
        try {
          var gp;
          return null !== (gp = (0, qp.q)(Uint16Array, pp, op, Xg, "a chunk's voxels")) && void 0 !== gp ? gp : wg
        } catch (Zp) {
          if (!(Zp instanceof qp.d)) throw Zp;
          return this.corruption ??= Zp, wg
        }
      }
      chunk(pp, op, gp) {
        var Zp;
        return null !== (Zp = this.chunks.get((0, ng.d)(pp, op, gp))) && void 0 !== Zp ? Zp : null
      }
      isLoaded(pp, op, gp) {
        return void 0 !== this.chunkAt(Math.floor(pp), Math.floor(op), Math.floor(gp))
      }
      SO(pp, op, gp) {
        var Zp;
        const Tp = Math.floor(pp),
          zp = Math.floor(op),
          Op = Math.floor(gp),
          Dp = this.chunkAt(Tp, zp, Op);
        if (!Dp) return 0;
        const ap = Eg(Tp, zp, Op);
        return null !== (Zp = Dp.written(ap)) && void 0 !== Zp ? Zp : Dp.voxelData()[ap]
      }
      setOverlay(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const zp = this.chunkAt(pp, op, gp);
        return !!zp && (zp.hasWrites() || this.written.push(zp), zp.write(Eg(pp, op, gp), Zp, Tp), !0)
      }
      version(pp, op, gp) {
        var Zp, Tp;
        return null !== (Zp = null === (Tp = this.chunks.get((0, ng.d)(pp, op, gp))) || void 0 === Tp ? void 0 : Tp.Uop) && void 0 !== Zp ? Zp : null
      }
      scan(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        const ap = Cp.D;
        let Bp = 0;
        for (let Ip = Math.floor(op / ap); Ip * ap < Tp; Ip++) {
          const lp = Ip * ap,
            bp = Math.min(Tp - lp, ap);
          for (let Tp = Math.floor(pp / ap); Tp * ap < Zp; Tp++) {
            const jp = Tp * ap,
              qp = Math.min(Zp - jp, ap);
            for (let Zp = Math.floor(gp / ap); Zp * ap < zp; Zp++) {
              const Cp = this.chunks.get((0, ng.d)(Tp, Ip, Zp));
              if (!Cp) continue;
              const ip = Zp * ap,
                Up = Math.max(gp - ip, 0),
                rp = Math.min(zp - ip, ap),
                dp = Cp.lC,
                Vp = Cp.gameVoxels();
              for (let gp = Math.max(op - lp, 0); gp < bp; gp++) {
                const op = dp[gp];
                if (op === cg || 0 !== Op[op]) {
                  Bp++;
                  for (let op = Math.max(pp - jp, 0); op < qp; op++) {
                    const pp = Pg(op, gp, 0);
                    for (let Zp = Up; Zp < rp; Zp++) {
                      const Tp = Vp[pp + Zp];
                      0 !== Op[Tp] && Dp.push(jp + op, lp + gp, ip + Zp, Tp)
                    }
                  }
                }
              }
            }
          }
        }
        return Bp
      }
      columnTops(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        ! function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
          const lp = Mg.e.dl,
            bp = Tp - gp;
          let jp = bp * (zp - Zp);
          Bp.fill(0, 0, jp);
          for (let qp = Math.floor((Dp - 1) / lp);
            (qp + 1) * lp > Op; qp--) {
            const Cp = qp * lp;
            for (let ip = Math.floor(gp / lp); ip * lp < Tp; ip++) {
              const Up = ip * lp,
                rp = Math.max(gp - Up, 0),
                dp = Math.min(Tp - Up, lp);
              for (let Tp = Math.floor(Zp / lp); Tp * lp < zp; Tp++) {
                const Vp = pp(ip, qp, Tp);
                if (!Vp) continue;
                const vp = Tp * lp,
                  Sp = Math.max(Zp - vp, 0),
                  Rp = Math.min(zp - vp, lp),
                  Fp = Vp.lC,
                  Ap = Vp.Cb,
                  yp = Ap.data;
                for (let pp = Math.min(Dp - 1 - Cp, lp - 1); pp >= Math.max(Op - Cp, 0); pp--) {
                  const Tp = Fp[pp],
                    zp = Tp === op;
                  if (zp || 0 !== ap[Tp]) {
                    for (let op = rp; op < dp; op++)
                      for (let Op = Sp; Op < Rp; Op++) {
                        const Dp = (vp + Op - Zp) * bp + Up + op - gp;
                        if (0 !== Bp[Dp]) continue;
                        const lp = zp ? yp[Ap.index(op, pp, Op)] : Tp;
                        0 !== ap[lp] && (Bp[Dp] = lp, Ip[Dp] = Cp + pp, jp--)
                      }
                    if (0 === jp) return
                  }
                }
              }
            }
          }
        }(((pp, op, gp) => {
          var Zp;
          return null !== (Zp = this.chunks.get((0, ng.d)(pp, op, gp))) && void 0 !== Zp ? Zp : null
        }), cg, pp, op, gp, Zp, Tp, zp, Op, Dp, ap)
      }
      dataCleared(pp, op, gp) {
        var Zp;
        const Tp = Math.floor(pp),
          zp = Math.floor(op),
          Op = Math.floor(gp);
        return !0 === (null === (Zp = this.chunkAt(Tp, zp, Op)) || void 0 === Zp ? void 0 : Zp.dataCleared(Eg(Tp, zp, Op)))
      }
      isWalkThrough(pp) {
        if (!Number.isInteger(pp) || pp < 0 || pp > 65535) return !1;
        const op = this.walkWords(),
          gp = pp >>> 5;
        return gp < op.length && 1 === (op[gp] >>> (31 & pp) & 1)
      }
      walkWords() {
        const pp = this.memory().buffer;
        var op;
        pp !== this.walkBuffer && (this.walkBuffer = pp, this.walk = null !== (op = (0, qp.q)(Uint32Array, pp, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== op ? op : Qg);
        return this.walk
      }
      chunkAt(pp, op, gp) {
        if ((0 | pp) !== pp || (0 | op) !== op || (0 | gp) !== gp) return;
        const Zp = (0, ng.d)(pp >> mg, op >> mg, gp >> mg);
        return Zp !== this.lastKey && (this.lastKey = Zp, this.lastChunk = this.chunks.get(Zp)), this.lastChunk
      }
    }
    var tg = gp(45341),
      eg = gp(44092),
      fg = gp(44229),
      Kg = gp(37686),
      Ng = gp(18),
      pZ = gp(41531),
      oZ = gp(38078),
      gZ = gp(45343);
    const ZZ = {
        now: () => performance.now(),
        after: (pp, op) => {
          const gp = setTimeout(op, pp);
          return () => {
            clearTimeout(gp)
          }
        }
      },
      TZ = gZ.f / gZ.k * 1e3 + 200;
    class zZ {
      constructor(pp, op, gp) {
        this.send = pp, this.isSuspended = op, this.clock = gp, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(pp, op) {
        const gp = (0, gZ.o)(pp, op);
        null !== gp && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(pp)}: 100 are already waiting to be sent`) : (this.held.push({
          message: gp,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(gp))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < gZ.f || this.clock.now() - this.sentAt[0] >= TZ
      }
      sendNow(pp) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > gZ.f && this.sentAt.shift(), this.send(pp)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= gZ.i) return;
        const pp = this.held.map((pp => {
          let {
            message: op
          } = pp;
          return op.Ea
        }));
        this.held.length = 0, console.warn(`Dropping ${pp.length} game messages, the oldest held over ${gZ.i} ms: ${JSON.stringify(pp)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const pp = this.isSuspended() ? 250 : this.sentAt[0] + TZ - this.clock.now();
        this.cancelFlush = this.clock.after(pp, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const pp = this.held[0];
            this.held.shift(), this.sendNow(pp.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var OZ = gp(4303),
      DZ = gp.n(OZ);
    const aZ = [1, 1, 1];

    function BZ(pp) {
      if (!pp) return [...aZ];
      try {
        const [op, gp, Zp] = DZ()(pp).rgb().array();
        return [op / 255, gp / 255, Zp / 255]
      } catch (op) {
        return console.warn(`Invalid groundArrowPath colour "${pp}":`, op), [...aZ]
      }
    }
    var IZ = gp(37680),
      lZ = gp(37664);
    const bZ = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      jZ = [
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
      qZ = jZ.map((pp => {
        let [op] = pp;
        return op
      })),
      CZ = Uint8Array.from(jZ, (pp => {
        let [, op] = pp;
        return op
      })),
      iZ = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      UZ = 8,
      rZ = [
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
    var dZ = gp(12316),
      VZ = gp(37651),
      vZ = gp(1735),
      SZ = gp(37671),
      RZ = gp(45351),
      FZ = gp(37648),
      AZ = gp(961);
    class yZ {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AZ.d;
        this.sound = pp, this.onError = op, this.idle = gp, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = pp => {
          this.cancelIdle = null;
          try {
            if (pp.timeRemaining() >= 1) {
              let pp = this.queue.shift();
              for (; void 0 !== pp && !this.load(pp);) pp = this.queue.shift()
            }
          } catch (op) {
            this.onError(op)
          } finally {
            this.schedule()
          }
        }
      }
      preload(pp) {
        const op = [...pp].sort(((pp, op) => pp - op));
        for (const gp of op) this.asked.has(gp) || (this.asked.add(gp), this.queue.push(gp));
        this.schedule()
      }
      cancel() {
        var pp;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (pp = this.cancelIdle) || void 0 === pp || pp.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(pp) {
        const op = this.sound(pp, !1),
          gp = this.sound(pp, !0),
          [Zp, Tp] = "unloaded" === op.state() && "unloaded" !== gp.state() ? [gp, op] : [op, gp],
          zp = this.gen,
          Op = () => {
            try {
              zp === this.gen && "unloaded" === Tp.state() && Tp.load()
            } catch (pp) {
              this.onError(pp)
            }
          },
          Dp = Zp.state();
        return "unloaded" === Dp ? (Zp.once("load", Op), Zp.load(), !0) : "unloaded" === Tp.state() && ("loading" === Dp ? (Zp.once("load", Op), !1) : (Tp.load(), !0))
      }
    }
    var sZ = gp(43077);

    function JZ(pp) {
      var op;
      const gp = function(pp) {
        let op = 0,
          gp = qZ.length;
        for (; op < gp;) {
          const Zp = op + gp >>> 1;
          qZ[Zp] < pp ? op = Zp + 1 : gp = Zp
        }
        return op
      }(pp);
      if ("" === pp || null === (op = qZ[gp]) || void 0 === op || !op.startsWith(pp)) return null;
      if (qZ[gp] === pp) return [gp, 1];
      let Zp = gp + 1;
      for (; Zp < qZ.length && qZ[Zp].startsWith(pp);) Zp++;
      return [gp, Zp - gp]
    }

    function LZ(pp) {
      let [op, gp] = pp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === gp ? op : op + Math.floor(Zp() * gp)
    }

    function kZ(pp) {
      for (const op of rZ)
        if (op[0] <= pp && pp < op[0] + op[1]) return op;
      return null
    }

    function MZ(pp) {
      const op = [];
      for (const gp of pp) {
        const pp = JZ(gp);
        if (null !== pp)
          for (let gp = pp[0]; gp < pp[0] + pp[1]; gp++) op.push(gp)
      }
      return op
    }

    function nZ(pp) {
      const op = [];
      for (let gp = 0; gp < CZ.length; gp++) CZ[gp] === pp && op.push(gp);
      return op
    }
    const XZ = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      mZ = Mg.e.Hb * Mg.e.playerEyeToHeightRatio,
      WZ = [0, 0, -1, 0, 1, 0],
      cZ = bZ.indexOf("note");

    function GZ(pp) {
      return pp >= 0 ? Math.min(1, pp) : 0
    }
    class wZ {
      constructor(pp, op, gp, Zp, Tp) {
        this.group = pp, this.loudness = op, this.startMs = gp, this.howl = Zp, this.host = Tp, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const pp = this.host.alive(this.id);
        return pp ? 1e3 * this.howl.duration(this.id) / pp.rate : 0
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
    class PZ {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = pp, this.listener = op, this.now = gp, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new FZ.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: pp => this.aliveVoice(pp),
          started: pp => this.started.has(pp),
          drop: pp => {
            var op;
            null === (op = this.live.get(pp)) || void 0 === op || op.howl.stop(pp), this.forget(pp)
          }
        }, this.handlers = {
          playSound: (pp, op, gp, Zp, Tp, zp, Op, Dp, ap) => {
            if (Zp >= qZ.length) return;
            const Bp = 0 !== (Tp & Cp.Pd.Loop);
            (0, vZ.o)("audio") && qZ[Zp].startsWith("water") && (0, vZ.l)("audio", `water: play ${qZ[Zp]} volume ${Op.toFixed(2)}${Bp?" loop":""}${Tp&Cp.Pd.TwoD?"":" spatial (not the local player's)"}`), Tp & Cp.Pd.TwoD ? this.start(Zp, !1, Op, zp, Dp, Bp, kZ(Zp)) : this.startSpatial(Zp, Op, zp, Dp, Bp, pp, op, gp, ap, this.earDistSq(pp, op, gp), kZ(Zp))
          },
          soundPos: (pp, op, gp, Zp) => {
            const Tp = this.core.get(Zp);
            var zp;
            void 0 !== Tp && (null === (zp = this.live.get(Tp)) || void 0 === zp || zp.howl.pos(gp, op, pp, Tp))
          },
          soundSet: (pp, op, gp, Zp) => {
            const Tp = this.core.get(pp),
              zp = void 0 === Tp ? void 0 : this.live.get(Tp);
            void 0 !== Tp && zp && (this.setRel(Tp, op), zp.rate = gp, zp.howl.rate(gp, Tp), zp.spatial && zp.howl.pannerAttr({
              refDistance: Zp
            }, Tp))
          },
          soundFade: (pp, op, gp, Zp) => {
            const Tp = this.core.get(pp);
            void 0 !== Tp && this.fade(Tp, op, gp, 0 !== (Zp & Cp.Od.StopAfter))
          },
          soundStop: pp => {
            const op = this.core.get(pp);
            var gp;
            void 0 !== op && (null === (gp = this.live.get(op)) || void 0 === gp || gp.howl.stop(op), this.forget(op))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new yZ(((pp, op) => this.howl(pp, op)), (pp => {
          this.errors++, console.error("Audio preload failed", pp)
        }), Zp)
      }
      preload(pp) {
        this.loader.preload(pp)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let pp = 0; pp < qZ.length; pp++) {
          if (VZ.b.has(bZ[CZ[pp]])) continue;
          const op = [];
          for (const gp of [!1, !0]) {
            const Zp = HZ(pp, gp),
              Tp = this.howls.get(Zp);
            void 0 !== Tp && "loading" !== Tp.state() && op.push({
              key: Zp,
              howl: Tp
            })
          }
          if (op.some((pp => {
              let {
                howl: op
              } = pp;
              return "loaded" === op.state()
            })))
            for (const {
                key: pp,
                howl: gp
              }
              of op) this.howls.delete(pp), "loaded" === gp.state() ? (0, dZ.l)(gp) : gp.unload()
        }
      }
      onAudioEvent(pp, op, gp, Zp) {
        if (pp < Cp.p.PlaySound || pp > Cp.p.SoundReset) return !1;
        try {
          return (0, Cp._d)(pp, op, gp, Zp, this.handlers)
        } catch (Tp) {
          return this.errors++, console.error("Audio event failed", Tp), !0
        }
      }
      applyListener(pp) {
        const op = 0 !== Cp.w.underwater(pp, 0);
        op !== this.underwater && (this.underwater = op, this.listener.muffle(op));
        const gp = 0 !== Cp.w.waterNear(pp, 0);
        if (gp !== this.waterNear && (this.waterNear = gp, gp)) try {
          for (const pp of MZ(RZ.d)) {
            const op = this.howl(pp, !1);
            "unloaded" === op.state() && op.load()
          }
        } catch (zp) {
          this.errors++, console.error("Audio preload failed", zp)
        }
        const Zp = this.nextPose;
        for (let Op = 0; Op < 3; Op++) Zp[2 - Op] = Cp.w.listener(pp, 0, Op), Zp[5 - Op] = Cp.w.forward(pp, 0, Op), Zp[8 - Op] = Cp.w.up(pp, 0, Op);
        0 === Zp[3] && 0 === Zp[4] && 0 === Zp[5] && Zp.set(this.posed ? this.pose.subarray(3) : WZ, 3);
        for (let Op = 0; Op < 9; Op++)
          if (!Number.isFinite(Zp[Op])) return;
        const Tp = this.pose;
        if (this.posed) {
          let pp = !0;
          for (let op = 0; op < 9 && pp; op++) pp = Zp[op] === Tp[op];
          if (pp) return
        }
        this.listener.apply(Zp) && (Tp.set(Zp), this.posed = !0)
      }
      playGame(pp, op, gp, Zp, Tp, zp, Op) {
        const Dp = JZ(pp);
        if (null === Dp) return sZ.e;
        const ap = LZ(Dp),
          Bp = Dp[1] > 1 ? Dp : null;
        if (!gp) {
          const {
            howl: pp,
            id: gp
          } = this.start(ap, !1, op, 0, 1, Op, Bp);
          return this.gameSound(pp, gp, !1)
        }
        const Ip = gp[0],
          lp = gp[1] + mZ,
          bp = gp[2];
        if (!Number.isFinite(Ip) || !Number.isFinite(lp) || !Number.isFinite(bp)) return sZ.e;
        let jp;
        if (Zp) {
          const pp = Ip - Zp[0],
            op = lp - Zp[1],
            gp = bp - Zp[2];
          if (jp = pp * pp + op * op + gp * gp, jp > Tp * Tp) return sZ.e
        } else jp = this.earDistSq(Ip, lp, bp);
        const qp = this.startSpatial(ap, op, 0, 1, Op, Ip, lp, bp, zp, jp, Bp);
        return qp ? this.gameSound(qp.howl, qp.id, !0) : sZ.e
      }
      setMaster(pp, op) {
        this.level = GZ(pp);
        const gp = op ? this.level : 0;
        if (gp !== this.master) {
          this.master = gp;
          for (const [pp, op] of this.live) op.fadeMs = 0, op.gain = op.rel * this.master, (0, dZ.h)(op.howl, op.gain, pp)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const op of [...this.core.values()]) {
          var pp;
          null === (pp = this.live.get(op)) || void 0 === pp || pp.howl.stop(op)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [pp, op] of [...this.live]) op.howl.stop(pp), this.forget(pp);
        this.core.clear()
      }
      gameSound(pp, op, gp) {
        const Zp = {
          stop: () => (this.live.has(op) && pp.stop(op), Zp),
          fade: (pp, gp, Tp) => {
            var zp, Op;
            const Dp = this.level > 0 ? gp / this.level : gp > 0 && null !== (zp = null === (Op = this.live.get(op)) || void 0 === Op ? void 0 : Op.rel) && void 0 !== zp ? zp : 0;
            return this.fade(op, Dp, Tp, !1), Zp
          },
          rate: gp => {
            const Tp = this.live.get(op);
            return Tp && (Tp.rate = function(pp) {
              return pp > 0 && pp < 1 / 0 ? pp : 1
            }(gp), pp.rate(Tp.rate, op)), Zp
          },
          getVolume: () => {
            var pp, gp;
            return (null !== (pp = null === (gp = this.live.get(op)) || void 0 === gp ? void 0 : gp.rel) && void 0 !== pp ? pp : 0) * this.level
          },
          getRelativeVolume: () => {
            var pp, gp;
            return null !== (pp = null === (gp = this.live.get(op)) || void 0 === gp ? void 0 : gp.rel) && void 0 !== pp ? pp : 0
          },
          setRelativeVolume: pp => (this.setRel(op, pp), Zp),
          setPannerAttr: Tp => {
            if (gp && this.live.has(op)) {
              const gp = {
                ...XZ,
                refDistance: Kg.g
              };
              for (const [pp, op] of Object.entries(Tp)) "number" !== typeof op && "string" !== typeof op || (gp[pp] = op);
              pp.pannerAttr({
                coneOuterAngle: gp.coneOuterAngle
              }, op), pp.pannerAttr(gp, op)
            }
            return Zp
          },
          setPosition: Tp => (gp && this.live.has(op) && Number.isFinite(Tp[0] + Tp[1] + Tp[2]) && pp.pos(Tp[2], Tp[1], Tp[0], op), Zp),
          setMuffle: gp => (this.live.has(op) && this.listener.muffleSound(pp, op, gp), Zp)
        };
        return Zp
      }
      startSpatial(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
        const lp = this.howl(pp, !0);
        let bp = null;
        if (!Tp) {
          if (this.failed.has(lp)) return null;
          const gp = CZ[pp] === cZ ? null : (0, FZ.i)(qZ[pp]),
            Zp = (0, FZ.f)(GZ(op), Math.sqrt(Bp), ap);
          if (bp = new wZ(gp, Zp, this.now(), lp, this.voiceHost), !this.voices.admit(bp)) return null
        }
        this.loadOnFirstPlay(lp, Ip, !0);
        const jp = function(pp, op, gp, Zp, Tp) {
          if ("loaded" !== pp.state() || 0 !== pp._queue.length || !Number.isFinite(op + gp + Zp)) return Tp();
          pp._pos = [Zp, gp, op];
          try {
            return Tp()
          } finally {
            pp._pos = null
          }
        }(lp, zp, Op, Dp, (() => this.start(pp, !0, op, gp, Zp, Tp, Ip)));
        return bp && (bp.id = jp.id, bp.direct = "loaded" === lp.state() && !lp._playLock), lp.pannerAttr({
          coneOuterAngle: 360
        }, jp.id), lp.pannerAttr({
          ...XZ,
          refDistance: ap
        }, jp.id), lp.pos(Dp, Op, zp, jp.id), !Tp && this.posed && (0, SZ.l)() && (0, SZ.i)(bZ[CZ[pp]], qZ[pp], zp - this.pose[2], Dp - this.pose[0]), jp
      }
      aliveVoice(pp) {
        const op = this.live.get(pp);
        if (!op) return;
        const gp = op.howl._soundById(pp);
        if (gp && !gp._ended) return op;
        this.forget(pp)
      }
      earDistSq(pp, op, gp) {
        if (!this.posed) return 0;
        const Zp = pp - this.pose[2],
          Tp = op - this.pose[1],
          zp = gp - this.pose[0];
        return Zp * Zp + Tp * Tp + zp * zp
      }
      start(pp, op, gp, Zp, Tp, zp, Op) {
        const Dp = GZ(gp),
          ap = this.howl(pp, op);
        this.loadOnFirstPlay(ap, Op, op);
        const Bp = ap.play(dZ.e),
          Ip = Dp * this.master;
        return (0, dZ.h)(ap, Ip, Bp), this.live.set(Bp, {
          howl: ap,
          rel: Dp,
          gain: Ip,
          fadeFrom: Ip,
          fadeAt: 0,
          fadeMs: 0,
          rate: Tp,
          handle: Zp,
          spatial: op,
          stopTimer: void 0
        }), 0 !== Zp && this.core.set(Zp, Bp), 1 !== Tp && ap.rate(Tp, Bp), zp && ap.loop(!0, Bp), {
          howl: ap,
          id: Bp
        }
      }
      loadOnFirstPlay(pp, op, gp) {
        "unloaded" === pp.state() && (pp.load(), null !== op && this.loadPick(op, gp))
      }
      loadPick(pp, op) {
        let [gp, Zp] = pp;
        for (let zp = gp; zp < gp + Zp; zp++) {
          var Tp;
          const pp = this.howl(zp, op);
          "unloaded" === pp.state() && "loading" !== (null === (Tp = this.howls.get(HZ(zp, !op))) || void 0 === Tp ? void 0 : Tp.state()) && pp.load()
        }
      }
      howl(pp, op) {
        const gp = HZ(pp, op);
        let Zp = this.howls.get(gp);
        if (!Zp) {
          const Tp = this.createHowl(qZ[pp], op);
          Tp.on("end", (pp => {
            Tp.loop(pp) || this.forget(pp)
          })), Tp.on("stop", (pp => {
            this.forget(pp)
          })), Tp.on("play", (pp => {
            this.live.has(pp) && this.started.add(pp)
          })), Tp.on("loaderror", (pp => {
            if ("loaded" !== Tp.state()) {
              this.failed.add(Tp);
              for (const [pp, op] of this.live) op.howl === Tp && this.forget(pp)
            } else "number" === typeof pp && this.forget(pp)
          })), this.howls.set(gp, Tp), Zp = Tp
        }
        return Zp
      }
      setRel(pp, op) {
        const gp = this.live.get(pp);
        gp && (uZ(gp), gp.fadeMs = 0, gp.rel = GZ(op), gp.gain = gp.rel * this.master, (0, dZ.h)(gp.howl, gp.gain, pp))
      }
      fade(pp, op, gp, Zp) {
        const Tp = this.live.get(pp);
        if (!Tp) return;
        uZ(Tp);
        const {
          howl: zp
        } = Tp, Op = this.gainNow(Tp);
        Tp.rel = GZ(op), Tp.gain = Tp.rel * this.master;
        const Dp = gp > 0 ? Math.min(gp, 65535) : 0,
          ap = "loaded" !== zp.state() || zp._playLock,
          Bp = 0 === Dp || Op === Tp.gain || ap && zp._queue.some((pp => "fade" === pp.event));
        Tp.fadeMs = Bp ? 0 : Dp, Bp ? (0, dZ.h)(zp, Tp.gain, pp) : (Tp.fadeFrom = Op, Tp.fadeAt = this.now(), zp.fade(Op, Tp.gain, Dp, pp)), Zp && (Bp ? zp.stop(pp) : Tp.stopTimer = setTimeout((() => {
          Tp.stopTimer = void 0, zp.stop(pp)
        }), Dp))
      }
      gainNow(pp) {
        if (pp.fadeMs > 0) {
          const op = (this.now() - pp.fadeAt) / pp.fadeMs;
          if (op < 1) return pp.fadeFrom + (pp.gain - pp.fadeFrom) * Math.max(0, op);
          pp.fadeMs = 0
        }
        return pp.gain
      }
      forget(pp) {
        this.started.delete(pp);
        const op = this.live.get(pp);
        op && (uZ(op), this.live.delete(pp), 0 !== op.handle && this.core.get(op.handle) === pp && this.core.delete(op.handle))
      }
    }

    function HZ(pp, op) {
      return 2 * pp + (op ? 1 : 0)
    }

    function uZ(pp) {
      void 0 !== pp.stopTimer && (clearTimeout(pp.stopTimer), pp.stopTimer = void 0)
    }
    var YZ = gp(42906);

    function xZ(pp, op) {
      return op.set(pp), op
    }
    class QZ {
      constructor(pp, op, gp, Zp) {
        this.key = pp, this.model = op, this.host = Zp, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.pG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Eb = !1, this.capacity = Math.max(1, Math.ceil(gp)), this.records = new Float32Array(this.capacity * tg.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Cp.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Zp.cmd())
      }
      setOrigin(pp, op, gp) {
        this.origin[0] = pp, this.origin[1] = op, this.origin[2] = gp
      }
      markDirty(pp) {
        !this.Eb && pp >= 0 && pp < this.capacity && pp < Cp.qc.Max && this.pM(pp, pp + 1)
      }
      commit(pp) {
        if (this.Eb) return;
        (pp = Math.min(Math.max(Math.floor(pp), 0), this.capacity, Cp.qc.Max)) > this.count && this.pM(this.count, pp), this.count = pp;
        const {
          origin: op,
          sentOrigin: gp,
          dirtyList: Zp
        } = this, Tp = this.pG !== pp, zp = gp[0] !== op[0] || gp[1] !== op[1] || gp[2] !== op[2];
        if (0 === Zp.length && !Tp && !zp) return;
        const Op = this.host.cmd();
        if (!Op || !this.make(Op)) return;
        const Dp = Zp.length,
          {
            records: ap,
            tailView: Bp
          } = this;
        for (let Ip = 0; Ip < Dp; Ip++) {
          const pp = Zp[Ip],
            op = pp * tg.c,
            gp = Ip * Cp.qc.Bytes,
            Tp = 0 !== ap[op + tg.e] ? Cp.qc.Hidden : 0;
          Bp.setUint32(gp, (pp | Tp) >>> 0, !0), Bp.setFloat32(gp + 4, ap[op], !0), Bp.setFloat32(gp + 8, ap[op + 1], !0), Bp.setFloat32(gp + 12, ap[op + 2], !0)
        }
        if ((0, Cp.Ie)(Op, 0, this.key, pp, op, Dp, this.tailOf(Dp))) {
          for (let pp = 0; pp < Dp; pp++) this.isDirty[Zp[pp]] = 0;
          Zp.length = 0, this.pG = pp, gp[0] = op[0], gp[1] = op[1], gp[2] = op[2]
        }
      }
      grow(pp) {
        (pp = Math.ceil(pp)) <= this.capacity || this.Eb || (this.records = xZ(this.records, new Float32Array(pp * tg.c)), this.isDirty = xZ(this.isDirty, new Uint8Array(pp)), this.tail = new Uint8Array(pp * Cp.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = pp)
      }
      dispose() {
        this.Eb || (this.Eb = !0, this.host.Eb(this, this.made ? this.key : null))
      }
      make(pp) {
        if (!this.made && pp) {
          const {
            item: op,
            scale: gp,
            yaw: Zp
          } = this.model;
          this.made = (0, Cp.Oe)(pp, 0, this.key, op, gp, Zp)
        }
        return this.made
      }
      tailOf(pp) {
        const op = pp * Cp.qc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === op || (this.tailCut = this.tail.subarray(0, op)), this.tailCut
      }
      pM(pp, op) {
        const {
          dirtyList: gp,
          isDirty: Zp
        } = this;
        for (let Tp = pp; Tp < op; Tp++) 0 === Zp[Tp] && (Zp[Tp] = 1, gp.push(Tp))
      }
    }
    var EZ = gp(773),
      hZ = gp(45358);
    const tZ = new TextEncoder,
      eZ = new Uint8Array(0),
      fZ = [0, 0, 0];
    class KZ {
      constructor(pp, op) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: pp,
          serverId: op,
          owes: pp => {
            this.owing.add(pp)
          },
          settled: (pp, op) => {
            this.owing.delete(pp), op && this.live.delete(pp)
          }
        }
      }
      create(pp, op) {
        return gp = pp, EZ.r.includes(gp) ? this.add({
          lifeform: lp.i.indexOf(pp)
        }, op) : null;
        var gp
      }
      createCosmetic(pp, op) {
        const gp = hZ.COSMETIC_MODEL_KEYS.get(pp);
        return void 0 === gp ? null : this.add({
          attachment: gp
        }, op)
      }
      add(pp, op) {
        const gp = new NZ(++this.keys, pp, op, this.host);
        return this.live.add(gp), gp
      }
      disposeAll() {
        for (const pp of [...this.live]) pp.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const pp = this.host.cmd();
        for (const op of this.owing)
          if (!op.sync(pp)) return
      }
    }
    class NZ {
      constructor(pp, op, gp, Zp) {
        this.key = pp, this.source = op, this.scale = gp, this.host = Zp, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = eZ, this.perch = null, this.owed = 1, this.Eb = !1, this.sync()
      }
      setPose(pp, op) {
        this.Eb || (this.feet[0] = pp[0], this.feet[1] = pp[1], this.feet[2] = pp[2], this.yaw = op, this.owed |= 2, this.sync())
      }
      setVisible(pp) {
        this.Eb || pp === this.visible || (this.visible = pp, this.owed |= 4, this.sync())
      }
      setClip(pp) {
        this.Eb || pp === this.clip || (this.clip = pp, this.clipBytes = null === pp ? eZ : tZ.encode(pp), this.owed |= 16, this.sync())
      }
      setPerch(pp) {
        this.Eb || (this.perch = pp, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Eb || (this.Eb = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(pp) ? (this.host.settled(this, this.Eb), !0) : (this.host.owes(this), !1)
      }
      write(pp) {
        if (!pp) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Cp.We)(pp, 0, this.key, this.source.lifeform, this.scale) : (0, Cp.ke)(pp, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: op,
          perch: gp
        } = this, Zp = (2 & op ? Cp.Mc.Pose : 0) | (4 & op ? Cp.Mc.Visible : 0) | (16 & op ? Cp.Mc.Clip : 0) | (32 & op ? Cp.Mc.Perch : 0);
        if (0 !== Zp) {
          var Tp, zp;
          if (!(0, Cp.Ve)(pp, 0, this.key, Zp, this.visible ? 1 : 0, gp ? 1 : 0, this.feet, this.yaw, gp ? this.host.serverId(gp.uz) : 0, null !== (Tp = null === gp || void 0 === gp ? void 0 : gp.offset) && void 0 !== Tp ? Tp : fZ, null !== (zp = null === gp || void 0 === gp ? void 0 : gp.yaw) && void 0 !== zp ? zp : 0, 16 & op ? this.clipBytes : eZ)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Cp.Re)(pp, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var pT = gp(43202);

    function oT(pp, op, gp, Zp) {
      return (0, pT.b)(), (0, Cp.Gf)(pp, op, gp, Zp)
    }
    var gT = gp(42892),
      ZT = gp(43219);
    const TT = [0, 0, 0],
      zT = [0, 0, 0],
      OT = [0, 0, 0],
      DT = [0, 0, 0],
      aT = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      BT = [0, 0, 0],
      IT = [0, 0],
      lT = [1, 1, 1],
      bT = 1 / 3;
    const jT = eg.g;

    function qT(pp) {
      const op = eg.c[pp],
        gp = op && eg.g[op.mainMultiblock];
      return gp && {
        main: gp,
        x: op.compX,
        y: op.compY,
        z: op.compZ
      }
    }

    function CT(pp) {
      if (null === pp || void 0 === pp) return Cp.Sc;
      const op = +pp;
      return Number.isInteger(op) && op >= -2147483648 && op <= 2147483647 && String(op) === String(pp) ? op : Cp.Sc
    }

    function iT(pp, op, gp) {
      return (0, Cp.Qf)(pp, 0, op, null !== gp && void 0 !== gp ? gp : Number.NaN)
    }
    class UT {
      constructor(pp) {
        this.deps = pp, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new KZ((() => this.deps.cmd()), CT), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new zZ((pp => {
          const op = this.deps.sendCmd();
          null !== op && oT(op, 0, gT.c.GameCodeMessage, (0, Rg.i)((0, gT.s)(pp)))
        }), (() => this.deps.connectionSuspended()), ZZ), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Eb: (pp, op) => {
            this.livePools.delete(pp), null !== op && (this.owedFrees.push(op), this.flushOwed())
          }
        }, this.api = pp.api, this.live = pp.live, this.chunks = pp.chunks, this.items = pp.items, this.tables = pp.tables
      }
      isLocal(pp) {
        return null !== pp && void 0 !== pp && +pp === this.api.localId
      }
      assertLocal(pp, op) {
        if (!this.isLocal(pp)) throw new Error(`Attempted to ${op} for a player that is not the local player`)
      }
      kS(pp) {
        const op = this.api.kS(pp);
        if (!op) throw new Error(`Entity ${pp} has no replicated position`);
        return op
      }
      checkValid(pp) {
        return !!this.deps.isSessionLive() && (null === pp || void 0 === pp || this.api.checkValid(pp))
      }
      isAlive(pp) {
        return !1 !== this.api.isAlive(pp)
      }
      getItemStat(pp, op, gp) {
        return this.isLocal(pp) || null !== pp && "Player" === this.api.getEntityType(pp) ? this.tables.getItemStat(op, gp) : this.tables.getDefaultItemStat(op, gp)
      }
      getClientOption(pp, op) {
        return this.assertLocal(pp, "get a client option"), this.tables.getClientOption(op)
      }
      openShop(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(pp, "open shop"), Dp.e.Zl("showShopFromServer", {
          toggle: op,
          Tz: gp
        }, !0)
      }
      sendMessage(pp, op, gp) {
        this.assertLocal(pp, "send a message");
        const Zp = "string" === typeof op ? [{
          str: op,
          style: gp
        }] : op;
        Dp.e.Zl("chat", {
          content: Zp
        }, !0)
      }
      getEntityType(pp) {
        return this.api.getEntityType(pp)
      }
      getEntityName(pp) {
        const op = CT(pp);
        return op === Cp.Sc ? void 0 : (0, YZ.f)(this.api, op)
      }
      hasEffect(pp, op) {
        const gp = CT(pp);
        return gp !== Cp.Sc && (0, YZ.e)(this.api, gp, op)
      }
      getMetaInfo(pp) {
        return this.tables.getMetaInfo(pp)
      }
      getPlayerDbId(pp) {
        return this.assertLocal(pp, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(pp, op, gp) {
        if (!this.chunks.dataCleared(pp, op, gp)) return (0, YZ.b)(this.api, pp, op, gp)
      }
      Nl(pp, op, gp, Zp) {
        this.setBlockId(pp, op, gp, this.tables.getItemId(Zp))
      }
      setOtherEntitySetting(pp, op, gp, Zp) {
        if (!this.isLocal(pp)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Cp.ad, gp)) throw new Error(`Unknown other-entity setting ${gp}`);
        const Tp = Cp.ad[gp],
          zp = CT(op);
        if (zp === Cp.Sc || !this.deps.beforeWrite()) return;
        const Op = (0, Rg.i)(Zp);
        if (Op.length > 16384) throw new Error(`The other-entity setting ${gp}'s value is over 16384 bytes`);
        const Dp = this.api.memoryView(Uint8Array, this.api.scratch(), Op.length, "set_other_entity_setting's value");
        Dp && (Dp.set(Op), this.api.queries.setOtherEntitySetting(zp, Tp, Op.length))
      }
      getPositionView(pp) {
        return this.live.position(+pp)
      }
      readDrawnPosition(pp, op) {
        return this.api.readDrawnPosition(CT(pp), op)
      }
      getDrawnHeading(pp) {
        const op = this.drawnEntity(pp);
        if (!op) return null;
        if (1 === Cp.ob.headingIsDrawn(op, 0)) return Cp.ob.heading(op, 0);
        const gp = this.api.apiView;
        return this.isLocal(pp) && 0 === (Cp.u.playerFlags(gp, 0) & Cp.td.FreeCam) ? Cp.u.heading(gp, 0) : null
      }
      getDrawnEyeHeight(pp) {
        const op = this.drawnEntity(pp),
          gp = op ? Cp.ob.eyeHeight(op, 0) : 0;
        return gp > 0 ? gp : null
      }
      isArmourPartWorn(pp, op) {
        const gp = this.drawnEntity(pp);
        return null !== gp && 0 !== (Cp.ob.armourWorn(gp, 0) & 1 << lp.d.indexOf(op))
      }
      drawnEntity(pp) {
        const op = CT(pp);
        return op === Cp.Sc || this.api.queries.directorEntity(op) < Cp.ob.BYTES ? null : this.api.scratchData(Cp.ob.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(pp) {
        const op = CT(pp);
        return op !== Cp.Sc && 1 === this.api.queries.entityDrawn(op)
      }
      getPlayerIds() {
        return ZT.h.ids()
      }
      getPlayerCosmetics(pp) {
        var op;
        return null !== (op = (0, ZT.k)(pp)) && void 0 !== op ? op : null
      }
      getLocalPlayerMovement() {
        const pp = Cp.u.playerFlags(this.api.apiView, 0);
        return 0 === (pp & Cp.td.Replay) && this.api.readDrawnPosition(this.api.localId, OT) ? {
          onGround: 0 !== (pp & Cp.td.OnGround),
          jumpHeld: 0 !== (pp & Cp.td.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, fg.l)(this.deps.localPhysicsType())
      }
      xG(pp) {
        return this.isLocal(pp) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var pp, op;
        return "Gun" === (null === (pp = this.aliveHeld()) || void 0 === pp || null === (op = pp.typeObj) || void 0 === op ? void 0 : op.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var pp, op;
        const gp = (0, pZ.d)(Ng.b.get("crosshairGameView"), Ng.b.get("crosshairShownOverride"));
        if (null !== gp) return gp;
        const Zp = null === (pp = this.aliveHeld()) || void 0 === pp ? void 0 : pp.typeObj,
          Tp = "Gun" === (null === Zp || void 0 === Zp ? void 0 : Zp.type),
          zp = Tp || !0 === (null === Zp || void 0 === Zp ? void 0 : Zp.showsAimingUi),
          Op = 0 === (Cp.u.playerFlags(this.api.apiView, 0) & Cp.td.ZoomFirstPerson),
          Dp = null !== (op = this.tables.getClientOption("gunshotOrigin")) && void 0 !== op ? op : null;
        return (0, pZ.i)({
          gun: Tp,
          aimable: zp
        }, Op, (0, oZ.c)(), Dp)
      }
      setCrosshairShown(pp) {
        Ng.b.set({
          crosshairShownOverride: pp
        })
      }
      getInventoryFreeSlotCount(pp) {
        return this.isLocal(pp) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(pp) {
        return this.isLocal(pp) ? this.items.selectedSlot : null
      }
      getItemSlot(pp, op) {
        return this.isLocal(pp) ? this.items.slot(op) : null
      }
      swapInventorySlots(pp, op) {
        return this.items.swap(pp, op)
      }
      isPlayerCrouching(pp) {
        if (this.isLocal(pp)) return 0 !== (Cp.u.playerFlags(this.api.apiView, 0) & Cp.td.Crouching);
        const op = CT(pp);
        return op !== Cp.Sc && 1 === this.api.queries.entityCrouching(op)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Cp.u.playerFlags(this.api.apiView, 0) & Cp.td.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Jw()
      }
      getActionRay() {
        const pp = this.api.apiView;
        for (let op = 0; op < 3; op++) aT.origin[op] = Cp.u.Vop(pp, 0, op), aT.direction[op] = Cp.u.actionDir(pp, 0, op);
        return aT
      }
      canModifyBlockAt(pp, op, gp) {
        return 1 === this.api.queries.canModify(pp, op, gp)
      }
      isSolidToPlayerBlockId(pp) {
        return this.tables.isSolidBlockId(pp) && !this.chunks.isWalkThrough(pp)
      }
      blockNameToBlockId(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(pp, op)
      }
      blockIdToBlockName(pp) {
        return this.tables.nameOfId(pp)
      }
      vop(pp, op, gp, Zp, Tp) {
        return 1 === this.api.queries.terrainBlocked(Zp, pp, op, gp, CT(null !== Tp && void 0 !== Tp ? Tp : null))
      }
      getChunkVersion(pp, op, gp) {
        return this.chunks.version(pp, op, gp)
      }
      scanBlocks(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        return this.chunks.scan(pp, op, gp, Zp, Tp, zp, Op, Dp)
      }
      readColumnTops(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        this.chunks.columnTops(pp, op, gp, Zp, Tp, zp, Op, Dp, ap)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(pp, op, gp) {
        return this.chunks.isLoaded(pp, op, gp)
      }
      getBlockId(pp, op, gp) {
        return this.chunks.SO(pp, op, gp)
      }
      playSound(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(pp)) return null;
        const Op = this.playSoundFrom(op, gp, Tp, zp);
        return 1 === Zp ? Op : Op.rate(Zp)
      }
      preloadSounds(pp) {
        var op, gp;
        null === (op = (gp = this.deps).preloadSounds) || void 0 === op || op.call(gp, pp)
      }
      prepareSoundMuffle(pp) {
        (0, IZ.g)(pp)
      }
      setLavaMuffle(pp) {
        (0, lZ.e)(pp)
      }
      playSoundFrom(pp, op, gp, Zp) {
        var Tp, zp;
        const Op = this.deps.playSound;
        if (!Op) return sZ.e;
        const Dp = null === gp || void 0 === gp ? void 0 : gp.wp,
          ap = null !== (Tp = null === gp || void 0 === gp ? void 0 : gp.maxHearDist) && void 0 !== Tp ? Tp : Kg.e,
          Bp = null !== (zp = null === gp || void 0 === gp ? void 0 : gp.refDistance) && void 0 !== zp ? zp : Kg.g;
        let Ip = null;
        if (Array.isArray(Dp)) TT[0] = Dp[0], TT[1] = Dp[1], TT[2] = Dp[2], Ip = TT;
        else if (void 0 !== Dp && null !== Dp) {
          const pp = CT(Dp);
          if (!this.api.isLocal(pp)) {
            if (!this.api.readPosition(pp, TT)) return sZ.e;
            Ip = TT
          }
        }
        return Op(pp, op, Ip, Ip && this.ear(), ap, Bp, Zp)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, zT)) zT[1] += mZ;
        else {
          const pp = this.api.apiView;
          if (0 === Cp.u.viewProj(pp, 0, 3) && 0 === Cp.u.viewProj(pp, 0, 7) && 0 === Cp.u.viewProj(pp, 0, 11)) return null;
          for (let op = 0; op < 3; op++) zT[op] = Cp.u.eye(pp, 0, op)
        }
        return Number.isFinite(zT[0] + zT[1] + zT[2]) ? zT : null
      }
      setBlockId(pp, op, gp, Zp) {
        if (!Number.isInteger(Zp) || Zp < 0 || Zp > 65535) throw new Error(`Invalid block id ${Zp}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(pp, op, gp)) return;
        const Tp = Math.floor(pp),
          zp = Math.floor(op),
          Op = Math.floor(gp),
          Dp = this.predictedCells(Tp, zp, Op, Zp);
        if (1 === this.api.queries.Nl(Tp, zp, Op, Zp)) {
          for (let pp = 0; pp < Dp.length; pp += 5) this.chunks.setOverlay(Dp[pp], Dp[pp + 1], Dp[pp + 2], Dp[pp + 3], 1 === Dp[pp + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(pp, op) {
        return this.deps.particles.create(pp, op)
      }
      playParticleEffect(pp) {
        this.deps.particles.playEffect(pp)
      }
      burstParticlePreset(pp, op, gp) {
        this.deps.particles.burstPreset(pp, op, gp)
      }
      createGameMesh(pp, op, gp) {
        const Zp = ++this.meshKeys,
          Tp = this.deps.cmd();
        if (!Tp) return Zp;
        const {
          look: zp,
          colour: Op
        } = function(pp) {
          switch (pp.kind) {
            case void 0:
            case "flatEmissive":
              return pp.onTop ? {
                look: Cp.Vb.FlatOnTop,
                colour: [...pp.rgb, pp.alpha]
              } : pp.opaque ? {
                look: Cp.Vb.FlatOpaque,
                colour: [...pp.rgb, 1]
              } : {
                look: Cp.Vb.Flat,
                colour: [...pp.rgb, pp.alpha]
              };
            case "chevronPath":
              return {
                look: Cp.Vb.Chevrons, colour: [...BZ(pp.colour), pp.alpha]
              };
            case "furnaceFire":
              return {
                look: Cp.Vb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(op), Dp = Math.floor(pp.positions.length / 3), ap = function(pp, op) {
          const gp = Math.floor(pp.positions.length / 3),
            Zp = pp.indices.length,
            Tp = gp * (op ? 5 : 3),
            zp = new Uint8Array(4 * (Tp + Zp)),
            Op = new DataView(zp.buffer);
          for (let Bp = 0; Bp < 3 * gp; Bp++) Op.setFloat32(4 * Bp, pp.positions[Bp], !0);
          if (op) {
            var Dp;
            const op = null !== (Dp = pp.uvs) && void 0 !== Dp ? Dp : [];
            for (let pp = 0; pp < 2 * gp; pp++) {
              var ap;
              Op.setFloat32(4 * (3 * gp + pp), null !== (ap = op[pp]) && void 0 !== ap ? ap : 0, !0)
            }
          }
          for (let Bp = 0; Bp < Zp; Bp++) Op.setUint32(4 * (Tp + Bp), pp.indices[Bp], !0);
          return zp
        }(pp, (0, tg.g)(op));
        return (0, Cp.ye)(Tp, 0, Zp, zp, Op, gp, Dp, pp.indices.length, ap) && this.liveMeshes.add(Zp), Zp
      }
      setGameMesh(pp, op) {
        var gp;
        const Zp = this.deps.cmd();
        if (!Zp) return;
        let Tp = 0;
        op.anchor && (Tp |= Cp.Xb.Anchor, BT[0] = op.anchor[0], BT[1] = op.anchor[1], BT[2] = op.anchor[2]), void 0 !== op.visible && (Tp |= Cp.Xb.Visible), op.uvOffset && (Tp |= Cp.Xb.UvOffset, IT[0] = op.uvOffset[0], IT[1] = op.uvOffset[1]);
        const zp = null !== (gp = op.visibility) && void 0 !== gp ? gp : 1;
        void 0 !== op.visibility && (Tp |= Cp.Xb.Visibility), op.scale && (Tp |= Cp.Xb.Scale, lT[0] = op.scale[0], lT[1] = op.scale[1], lT[2] = op.scale[2]), 0 !== Tp && (0, Cp.Be)(Zp, 0, pp, Tp, op.visible ? 1 : 0, BT, IT, zp, lT)
      }
      disposeGameMesh(pp) {
        const op = this.deps.cmd();
        op && !(0, Cp.ze)(op, 0, pp) || this.liveMeshes.delete(pp)
      }
      hasPackModel(pp) {
        var op, gp, Zp;
        return null !== (op = null === (gp = (Zp = this.deps).hasPackModel) || void 0 === gp ? void 0 : gp.call(Zp, pp)) && void 0 !== op && op
      }
      disposeGameOutput() {
        const pp = pp => {
          try {
            pp()
          } catch (op) {
            console.error("Error freeing client game output", op)
          }
        };
        for (const op of [...this.liveMeshes]) pp((() => {
          this.disposeGameMesh(op)
        }));
        for (const op of [...this.livePools]) pp((() => {
          op.dispose()
        }));
        pp((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), pp((() => {
          this.setGroundArrowStyle(null)
        })), pp((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), pp((() => {
          this.setCrosshairShown(null)
        })), pp((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), pp((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(pp, op) {
        const gp = this.tables.idOf(pp.item);
        if (void 0 === gp) return null;
        const Zp = new QZ(++this.poolKeys, {
          item: gp,
          scale: pp.scale,
          yaw: pp.yaw
        }, op, this.poolHost);
        return this.livePools.add(Zp), Zp
      }
      createMobModel(pp, op) {
        return this.mobModels.create(pp, op)
      }
      createCosmeticModel(pp, op) {
        return this.mobModels.createCosmetic(pp, op)
      }
      setRouteChevrons(pp) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !pp || 0 === pp.cells.length) return;
        const op = `${pp.colour} ${pp.alpha}`;
        op !== this.routeLook && (this.routeLook = op, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(pp) {
          const [op, gp, Zp] = pp[0].pos, Tp = [], zp = [], Op = [];
          return pp.forEach(((pp, Dp) => {
            let {
              pos: ap,
              way: [Bp, Ip]
            } = pp;
            const lp = ap[0] - op + .5,
              bp = ap[1] - gp + .04,
              jp = ap[2] - Zp + .5,
              [qp, Cp] = [.35 * -Ip, .35 * Bp],
              [ip, Up] = [Dp * bT, (Dp + 1) * bT],
              rp = Tp.length / 3;
            Tp.push(lp - .5 * Bp + qp, bp, jp - .5 * Ip + Cp), Tp.push(lp - .5 * Bp - qp, bp, jp - .5 * Ip - Cp), Tp.push(lp + .5 * Bp + qp, bp, jp + .5 * Ip + Cp), Tp.push(lp + .5 * Bp - qp, bp, jp + .5 * Ip - Cp), zp.push(0, ip, 1, ip, 0, Up, 1, Up), Op.push(rp, rp + 1, rp + 2, rp + 1, rp + 3, rp + 2)
          })), {
            positions: Tp,
            uvs: zp,
            indices: Op
          }
        }(pp.cells), {
          kind: "chevronPath",
          colour: pp.colour,
          alpha: pp.alpha
        }, pp.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(pp) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(pp, 250) / 1e3 * 1.2 * bT) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(pp) {
        this.pendingStyle = pp, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const pp = this.owedFrees;
        if (0 === pp.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const op = this.deps.cmd();
        if (!op) return pp.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let gp = 0;
        for (; gp < pp.length && (0, Cp.Me)(op, 0, pp[gp]);) gp++;
        pp.splice(0, gp);
        const Zp = this.pendingStyle;
        if (void 0 !== Zp) {
          (Zp ? (0, Cp.Uf)(op, 0, Zp.width, Zp.alpha, 1, Zp.endAtSolidFace ? 1 : 0) : (0, Cp.Uf)(op, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Tp = this.pendingFar;
        void 0 !== Tp && (0, Cp.Mf)(op, 0, null !== Tp && void 0 !== Tp ? Tp : 0, null === Tp ? 1 : 0) && (this.pendingFar = void 0);
        const zp = this.pendingTurn;
        void 0 !== zp && (0, Cp.be)(op, 0, zp.direction, zp.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(pp, op) {
        const gp = this.deps.cmd(),
          Zp = CT(pp);
        gp && Zp !== Cp.Sc && (0, Cp.ag)(gp, 0, Zp, op)
      }
      setFacingTolerance(pp, op) {
        const gp = this.deps.cmd(),
          Zp = CT(pp);
        gp && Zp !== Cp.Sc && iT(gp, Zp, op)
      }
      forEachEntity(pp) {
        const {
          api: op
        } = this;
        for (let gp = 0; gp < op.idStr.length; gp++) {
          const Zp = op.idStr[gp];
          null === Zp || Sp(op.kinds[gp]) || pp(Zp)
        }
      }
      getEntityInfo(pp) {
        return this.deps.entityInfo.get(pp)
      }
      isEntityInteractable(pp) {
        const op = CT(pp);
        return op !== Cp.Sc && 1 === this.api.queries.entityInteractable(op)
      }
      isLocalPlayer(pp) {
        return this.isLocal(pp)
      }
      getLineOwner(pp) {
        var op;
        const gp = null === (op = this.deps.entityInfo.get(pp)) || void 0 === op ? void 0 : op.meshOpts;
        if (!gp) return null;
        try {
          const {
            lineToEId: pp
          } = JSON.parse(gp);
          return null !== pp && void 0 !== pp ? pp : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const pp = this.api.apiView;
        return DT[0] = Cp.u.eye(pp, 0, 0), DT[1] = Cp.u.eye(pp, 0, 1), DT[2] = Cp.u.eye(pp, 0, 2), DT
      }
      getCameraFar() {
        return Cp.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(pp) {
        null !== pp && (this.farSet = !0), this.pendingFar = pp, this.flushOwed()
      }
      turnCamera(pp, op) {
        this.writeTurn({
          direction: [pp[0], pp[1], pp[2]],
          ms: op
        })
      }
      writeTurn(pp) {
        const op = this.deps.cmd();
        this.pendingTurn = op && !(0, Cp.be)(op, 0, pp.direction, pp.ms) ? pp : void 0
      }
      clearPickupDelay(pp) {
        const op = this.deps.cmd(),
          gp = CT(pp);
        op && gp !== Cp.Sc && (0, Cp.ee)(op, 0, gp)
      }
      sendChat(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gp = this.deps.sendCmd();
        return null !== gp && oT(gp, 0, gT.c.Chat, (0, Rg.i)((0, gT.l)({
          dD: pp,
          VD: op
        })))
      }
      sendMessageToServer(pp, op) {
        this.gameMessages.push(pp, op)
      }
      predictedCells(pp, op, gp, Zp) {
        const Tp = this.chunks,
          zp = [],
          Op = (pp, op, gp, Zp, Tp) => {
            zp.push(pp, op, gp, Zp, this.tables.blockRootId(Tp) === this.tables.blockRootId(Zp) ? 0 : 1)
          },
          Dp = Tp.SO(pp, op, gp),
          ap = qT(Dp);
        if (ap) {
          const [Zp, zp, Bp] = [pp - ap.x, op - ap.y, gp - ap.z], Ip = jT[Tp.SO(Zp, zp, Bp)], lp = null === Ip || void 0 === Ip ? void 0 : Ip.positions.some((pp => pp.id === Dp && pp.x === ap.x && pp.y === ap.y && pp.z === ap.z));
          for (const pp of (lp && Ip ? Ip : ap.main).positions) Tp.SO(Zp + pp.x, zp + pp.y, Bp + pp.z) === pp.id && Op(Zp + pp.x, zp + pp.y, Bp + pp.z, 0, pp.id)
        }
        const Bp = qT(Zp);
        if (Bp)
          for (const lp of Bp.main.positions) {
            const [Zp, zp, Dp] = [pp + lp.x - Bp.x, op + lp.y - Bp.y, gp + lp.z - Bp.z];
            Op(Zp, zp, Dp, lp.id, Tp.SO(Zp, zp, Dp))
          } else Op(pp, op, gp, Zp, Dp);
        const Ip = this.tables;
        if ((0 !== Ip.attachedTopOf(Dp) || 0 !== Ip.attachedTopOf(Zp)) && Tp.isLoaded(pp, op + 1, gp)) {
          let ap = Tp.SO(pp, op + 1, gp);
          for (let Zp = 0; Zp < zp.length; Zp += 5) zp[Zp] === pp && zp[Zp + 1] === op + 1 && zp[Zp + 2] === gp && (ap = zp[Zp + 3]);
          const Bp = this.attachedTopWrite(Dp, Zp, ap);
          void 0 !== Bp && Op(pp, op + 1, gp, Bp, ap)
        }
        return zp
      }
      attachedTopWrite(pp, op, gp) {
        const Zp = this.tables,
          Tp = Zp.attachedTopOf(pp),
          zp = Zp.attachedTopOf(op),
          Op = 0 !== Tp && 0 !== gp && Zp.blockRootId(gp) === Zp.blockRootId(Tp);
        return 0 !== Tp && 0 !== zp && Zp.blockRootId(pp) === Zp.blockRootId(op) ? Op && gp !== zp ? zp : void 0 : 0 === zp || !Op && 0 !== gp ? Op ? 0 : void 0 : zp
      }
    }
    const rT = Cp.oc + Cp.pc * Cp.sc.BYTES,
      dT = 2147483647,
      VT = new TextDecoder,
      vT = new TextEncoder,
      ST = Object.freeze({
        xD: 0,
        kO: null,
        amountAddedToSlot: 0
      }),
      RT = new Proxy({}, {
        get: () => () => Cp._c
      });

    function FT(pp) {
      return Number.isInteger(pp) && pp >= 0 && pp <= 65535
    }

    function AT(pp) {
      return Number.isInteger(pp) && pp >= 0 && pp <= 4294967295
    }
    class yT {
      constructor(pp) {
        this.deps = pp, this.Fg = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Cp.pc), this.ids = new Uint16Array(Cp.pc), this.amounts = new Uint16Array(Cp.pc), this.attrRead = new Float64Array(Cp.pc).fill(-1), this.stale = new Uint16Array(Cp.pc), this.staleVersion = new Uint32Array(Cp.pc), this.instances = new Uint32Array(Cp.pc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(pp) {
        var op;
        return Number.isInteger(pp) && pp >= 0 && pp < this.len && 0 !== this.ids[pp] && null !== (op = this.facades[pp]) && void 0 !== op ? op : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const pp = [];
        for (let op = 0; op < Math.min(Cp.hd, this.len); op++) pp.push(this.slot(op));
        return pp
      }
      freeSlots() {
        let pp = 0;
        for (let op = 0; op < Math.min(Cp.hd - Cp.l, this.len); op++) 0 === this.ids[op] && pp++;
        return pp
      }
      amountOf(pp) {
        let op = 0;
        for (let Zp = 0; Zp < Math.min(Cp.hd, this.len); Zp++) {
          const Tp = this.slot(Zp);
          var gp;
          if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === pp) op += null !== (gp = Tp.amount) && void 0 !== gp ? gp : 1
        }
        return op
      }
      instance(pp) {
        var op;
        return null !== (op = this.instances[pp]) && void 0 !== op ? op : 0
      }
      watch(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      touch() {
        this.version++
      }
      flush(pp) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const gp of [...this.listeners]) try {
            gp()
          } catch (op) {
            pp(op)
          }
        }
      }
      chestOpened(pp, op, gp) {
        this.Fg[0] = pp, this.Fg[1] = op, this.Fg[2] = gp, this.version++
      }
      refresh() {
        const pp = this.deps.api.apiView,
          op = Cp.u.inventoryViewPtr(pp, 0),
          gp = Cp.u.inventoryVersion(pp, 0),
          Zp = Cp.u.selectedSlot(pp, 0);
        Zp !== this.selected && (this.selected = Zp, this.version++);
        const Tp = Cp.u.slotIcon(pp, 0);
        if (Tp !== this.slotIconId && (this.slotIconId = Tp, this.iconChanged = !0), op === this.viewPtr && gp === this.viewVersion) return;
        this.viewPtr = op, this.viewVersion = gp;
        const zp = this.deps.api.memoryData(op, rT, 4, "the inventory view"),
          Op = zp ? Math.min(zp.getUint32(0, !0), Cp.pc) : 0;
        Op !== this.len && (this.len = Op, this.version++);
        let Dp = 0;
        for (let ap = 0; ap < Cp.pc; ap++) {
          const pp = Cp.oc + ap * Cp.sc.BYTES,
            op = null !== zp && ap < Op ? Cp.sc.item(zp, pp) : 0;
          if (0 === op || null === zp) {
            0 !== this.ids[ap] && (this.ids[ap] = 0, this.attrRead[ap] = -1, this.instances[ap]++, this.version++);
            continue
          }
          const gp = Cp.sc.amount(zp, pp),
            Zp = Cp.sc.attrVersion(zp, pp);
          op === this.ids[ap] && gp === this.amounts[ap] || this.fill(ap, op, gp), Zp !== this.attrRead[ap] && (this.stale[Dp] = ap, this.staleVersion[Dp] = Zp, Dp++)
        }
        Dp > 0 && this.fetchAttributes(Dp)
      }
      fill(pp, op, gp) {
        const {
          tables: Zp
        } = this.deps, Tp = op !== this.ids[pp];
        let zp = this.facades[pp];
        zp || (zp = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[pp] = zp), Tp && (zp.name = Zp.nameOfId(op), zp.typeObj = Zp.itemType(op), zp.attributes = {
          customAttributes: {}
        }, this.attrRead[pp] = -1, this.instances[pp]++), zp.amount = 0 === gp ? null : gp, this.ids[pp] = op, this.amounts[pp] = gp, this.version++
      }
      fetchAttributes(pp) {
        const {
          api: op,
          onError: gp
        } = this.deps, Zp = op.memoryView(Uint16Array, op.scratch(), pp, "item_attributes_batch's slots");
        if (!Zp) return void this.markRead(pp);
        Zp.set(this.stale.subarray(0, pp));
        const Tp = op.queries.itemAttributesBatch(pp),
          zp = 4294967295 === Tp ? null : op.memoryData(op.scratch(), Tp, 4, "item_attributes_batch's answer");
        if (!zp) return void this.markRead(pp);
        const Op = new Uint8Array(zp.buffer, zp.byteOffset, Tp);
        for (let ap = 0; ap + 8 <= Tp;) {
          const pp = zp.getUint16(ap, !0),
            op = zp.getUint32(ap + 4, !0),
            Zp = Op.subarray(ap + 8, ap + 8 + op);
          ap += 8 + (0, jp.Fe)(op);
          const Tp = this.facades[pp];
          if (Tp && 0 !== this.ids[pp] && 0 !== op) {
            try {
              Tp.attributes = JSON.parse(VT.decode(Zp))
            } catch (Dp) {
              gp(Dp)
            }
            this.version++
          }
        }
        this.markRead(pp)
      }
      markRead(pp) {
        for (let op = 0; op < pp; op++) this.attrRead[this.stale[op]] = this.staleVersion[op]
      }
      swap(pp, op) {
        return FT(pp) && FT(op) && this.settle(this.queries().invSwap(pp, op))
      }
      move(pp, op, gp) {
        return FT(pp) && FT(op) && AT(gp) && this.settle(this.queries().invMove(pp, op, gp))
      }
      quickMove(pp, op, gp, Zp) {
        var Tp, zp;
        if (!FT(pp) || !FT(op) || !FT(gp) || null !== Zp && !AT(Zp)) return null;
        const Op = this.queries().invQuickMove(pp, op, gp, null === Zp ? -1 : Math.min(Zp, dT)),
          Dp = Op === Cp._c ? Cp.Eb : null !== (Tp = null === (zp = this.extras()) || void 0 === zp ? void 0 : zp[1]) && void 0 !== Tp ? Tp : Cp.Eb;
        return this.settle(Op), Dp === Cp.Eb ? null : Dp
      }
      remove(pp, op, gp) {
        return FT(pp) && AT(op) && this.settle(this.queries().invRemove(pp, op, gp ? 1 : 0))
      }
      selectSlot(pp) {
        return FT(pp) && this.settle(this.queries().selectSlot(pp))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(pp, op, gp) {
        if (!FT(pp) || !Number.isInteger(op)) return !1;
        const [Zp, Tp, zp] = gp;
        return this.settle(this.queries().invEnchant(pp, op, Math.floor(Zp), Math.floor(Tp), Math.floor(zp)))
      }
      craft(pp, op, gp) {
        let Zp;
        try {
          Zp = this.deps.tables.getItemId(pp)
        } catch {
          return ST
        }
        if (!FT(op) || null !== gp && (Number.isNaN(gp) || gp < 0)) return ST;
        const Tp = null === gp || gp > dT ? -1 : Math.floor(gp),
          zp = this.queries().craft(Zp, op, Tp);
        let Op = ST;
        const Dp = zp === Cp._c ? null : this.extras();
        if (Dp) {
          const [pp, op, gp] = Dp;
          Op = {
            xD: pp,
            kO: op === Cp.Eb ? null : op,
            amountAddedToSlot: gp
          }
        }
        return this.settle(zp), Op
      }
      salvage(pp, op, gp) {
        let Zp;
        try {
          Zp = this.deps.tables.getItemId(op)
        } catch {
          return !1
        }
        return FT(pp) && Number.isInteger(gp) && this.settle(this.queries().salvage(pp, Zp, Math.max(Math.min(gp, dT), -dT)))
      }
      craftingView(pp, op, gp) {
        var Zp;
        if (this.stopped) return null;
        const {
          api: Tp,
          onError: zp
        } = this.deps, Op = pp ? vT.encode(pp) : null;
        if (null !== Op) {
          if (Op.length > 1024) return zp(new Error(`The crafting station ${pp}'s name is over 1024 bytes`)), null;
          const op = Tp.memoryView(Uint8Array, Tp.scratch(), Op.length, "crafting_view's station");
          if (!op) return null;
          op.set(Op)
        }
        const Dp = FT(op) && FT(gp),
          ap = Tp.queries.craftingView(null !== (Zp = null === Op || void 0 === Op ? void 0 : Op.length) && void 0 !== Zp ? Zp : 0, Dp ? op : 0, Dp ? gp : 0);
        return ap < Cp.ib.BYTES ? (Tp.reportCorruption(`crafting_view's answer of ${ap} bytes`), null) : Tp.memoryData(Tp.scratch(), ap, 1, "crafting_view's answer")
      }
      queries() {
        var pp, op;
        return !1 === (null === (pp = (op = this.deps).beforeOp) || void 0 === pp ? void 0 : pp.call(op)) ? (this.stopped = !0, RT) : this.deps.api.queries
      }
      extras() {
        const {
          api: pp
        } = this.deps;
        return pp.memoryView(Uint32Array, pp.scratch(), 3, "a sync query's extra words")
      }
      settle(pp) {
        if (pp === Cp.Zc)(0, pT.b)();
        else if (pp !== Cp._c) {
          const op = this.deps.cmd();
          op && function(pp, op, gp) {
            return (0, pT.b)(), (0, Cp.jg)(pp, op, gp)
          }(op, 0, pp) || this.deps.onError(new Error(`Sync op ${pp}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), pp !== Cp._c
      }
    }
    const sT = 1 / .6,
      JT = [0, 1, 0],
      LT = [0, 0, 0],
      kT = new Uint8Array(0),
      MT = 1.2 * Mg.e.Pb,
      nT = new TextEncoder,
      XT = [0, 0, 0],
      mT = [0, 0, 0],
      WT = new Map;

    function cT(pp) {
      let op = WT.get(pp);
      return op || (WT.size >= 64 && WT.clear(), op = nT.encode(`{"emitRate":${pp}}`), WT.set(pp, op)), op
    }

    function GT(pp) {
      return Number.isFinite(pp) && pp > 0 ? pp : 0
    }

    function wT(pp, op) {
      for (let gp = 0; gp < 3; gp++) {
        const Zp = Math.abs(op[gp]);
        XT[gp] = pp[gp] - Zp, mT[gp] = 2 * Zp
      }
      return Number.isFinite(XT[0] + XT[1] + XT[2] + mT[0] + mT[1] + mT[2])
    }

    function PT(pp, op) {
      return "pos1" === pp || "pos2" === pp ? void 0 : op
    }

    function HT(pp, op, gp) {
      return pp.length > Cp.sd.MaxOpts ? (gp(new Error(`${op}'s particle opts are over ${Cp.sd.MaxOpts} bytes of JSON`)), null) : pp
    }
    const uT = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class YT {
      constructor(pp) {
        this.deps = pp, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(pp, op) {
        var gp;
        const Zp = this.sink(),
          Tp = null !== (gp = op.half) && void 0 !== gp ? gp : LT;
        if (!Zp || this.live >= Cp.sd.MaxLiveKeys || this.nextKey > Cp.sd.MaxKey || !wT(op.pos, Tp)) return uT;
        const zp = this.nextKey,
          Op = HT(function(pp) {
            var op, gp, Zp;
            const Tp = JSON.stringify({
              texture: "string" === typeof pp.texture ? pp.texture : "smokePuff",
              capacity: pp.capacity,
              minLifeTime: pp.minLifeTime,
              maxLifeTime: pp.maxLifeTime,
              minSize: pp.minSize,
              maxSize: pp.maxSize,
              minEmitPower: pp.minEmitPower,
              maxEmitPower: pp.maxEmitPower,
              emitRate: GT(pp.emitRate),
              gravity: null !== (op = pp.gravity) && void 0 !== op ? op : LT,
              dir1: null !== (gp = pp.dir1) && void 0 !== gp ? gp : JT,
              dir2: null !== (Zp = pp.dir2) && void 0 !== Zp ? Zp : JT,
              colorGradients: pp.colorGradients,
              blendMode: pp.blendMode
            });
            return nT.encode(Tp)
          }(pp), "createParticles", this.deps.onError),
          Dp = pp.isLocal ? Cp.sd.Local : 0;
        return Op && (0, Cp.df)(Zp, 0, zp, 0, Cp.sd.PresetNone, Dp, XT, mT, Op) ? (this.nextKey++, this.live++, this.started = !0, new xT(this, this.session, zp, pp, Tp)) : uT
      }
      playEffect(pp) {
        const op = this.sink(),
          {
            pos1: gp,
            pos2: Zp
          } = pp;
        if (!op || !gp || !Zp) return;
        for (let zp = 0; zp < 3; zp++) XT[zp] = Math.min(gp[zp], Zp[zp]), mT[zp] = Math.abs(Zp[zp] - gp[zp]);
        if (!Number.isFinite(XT[0] + XT[1] + XT[2] + mT[0] + mT[1] + mT[2])) return;
        const Tp = HT(nT.encode(JSON.stringify(pp, PT)), "playParticleEffect", this.deps.onError);
        Tp && (0, Cp.$e)(op, 0, 0, Cp.sd.PresetNone, Cp.sd.HasBox, 0, XT, mT, Tp)
      }
      burstPreset(pp, op, gp) {
        const Zp = this.sink(),
          Tp = Math.min(Math.floor(gp), Cp.sd.MaxBurst);
        if (!Zp || !Object.hasOwn(Cp.$b, pp) || !(Tp > 0)) return;
        const zp = MT;
        for (let Op = 0; Op < 3; Op++) XT[Op] = op[Op] - zp / 2, mT[Op] = zp;
        Number.isFinite(XT[0] + XT[1] + XT[2]) && (0, Cp.$e)(Zp, 0, 0, Cp.$b[pp], Cp.sd.HasBox, Tp, XT, mT, kT)
      }
      sessionEnded() {
        this.session++;
        const pp = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !pp || (0, Cp.ef)(pp, 0)
      }
      isSession(pp) {
        return pp === this.session
      }
      sinkFor(pp) {
        return this.isSession(pp) ? this.deps.cmd() : null
      }
      stop(pp, op) {
        const gp = this.sinkFor(pp);
        gp && (0, Cp.ff)(gp, 0, op) && this.live--
      }
    }
    class xT {
      constructor(pp, op, gp, Zp, Tp) {
        this.owner = pp, this.session = op, this.key = gp, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Tp[0]), Math.abs(Tp[1]), Math.abs(Tp[2])], this.rate = GT(Zp.emitRate), this.emitted = this.rate > 0;
        const zp = Zp.maxLifeTime * sT * 1e3 + 250;
        this.stopDelayMs = zp >= 0 ? Math.min(zp, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(pp, op) {
        const gp = this.sink();
        if (gp) {
          if (op)
            for (let pp = 0; pp < 3; pp++) this.half[pp] = Math.abs(op[pp]);
          wT(pp, this.half) && (0, Cp.gf)(gp, 0, this.key, Cp.sd.HasBox, XT, mT, kT)
        }
      }
      setEmitRate(pp) {
        const op = this.sink(),
          gp = GT(pp);
        op && gp !== this.rate && (0, Cp.gf)(op, 0, this.key, 0, LT, LT, cT(gp)) && (this.rate = gp, this.emitted ||= gp > 0)
      }
      emit(pp) {
        const op = this.sink(),
          gp = Math.min(Math.floor(pp), Cp.sd.MaxBurst);
        op && gp > 0 && (0, Cp.$e)(op, 0, this.key, Cp.sd.PresetNone, 0, gp, LT, LT, kT) && (this.emitted = !0)
      }
      emitPoints(pp, op, gp) {
        const Zp = this.sink(),
          Tp = Math.min(Math.floor(gp), Cp.sd.MaxPoints, Math.floor(op.length / 4));
        if (!Zp || !(Tp > 0) || !Number.isFinite(pp[0] + pp[1] + pp[2])) return;
        const zp = new Uint8Array(op.buffer, op.byteOffset, Tp * Cp.sd.PointBytes);
        (0, Cp.af)(Zp, 0, this.key, Tp, pp, zp) && (this.emitted = !0)
      }
      setDirections(pp, op) {
        const gp = this.sink();
        if (!gp || !Number.isFinite(pp[0] + pp[1] + pp[2] + op[0] + op[1] + op[2])) return;
        const Zp = nT.encode(JSON.stringify({
          dir1: [pp[0], pp[1], pp[2]],
          dir2: [op[0], op[1], op[2]]
        }));
        (0, Cp.gf)(gp, 0, this.key, 0, LT, LT, Zp)
      }
      stop() {
        const pp = this.sink();
        this.stopped = !0, pp && (this.emitted ? (this.rate > 0 && (0, Cp.gf)(pp, 0, this.key, 0, LT, LT, cT(0)), setTimeout((() => {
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
    const QT = EZ.v,
      ET = new TextDecoder;

    function hT(pp, op) {
      const {
        serverIds: gp,
        kinds: Zp
      } = pp;
      let Tp = 0;
      for (let zp = 0; zp < gp.length; zp++) {
        const pp = gp[zp];
        if (pp !== Cp.Sc && !Sp(Zp[zp])) {
          if (Tp === op.length) {
            const pp = new Int32Array(Math.max(64, 2 * Tp));
            pp.set(op), op = pp
          }
          op[Tp++] = pp
        }
      }
      return {
        ids: op,
        count: Tp
      }
    }

    function tT(pp, op) {
      return pp.length >= op ? pp : new Int32Array(Math.max(op, 2 * pp.length))
    }

    function eT(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < gp; Tp += 4096) {
        const zp = Math.min(4096, gp - Tp),
          Op = pp.memoryView(Int32Array, pp.scratch(), zp, "entity_info_batch's ids");
        if (!Op) return !1;
        Op.set(op.subarray(Tp, Tp + zp));
        const Dp = pp.queries.entityInfoBatch(zp),
          ap = 4294967295 === Dp ? null : pp.memoryData(pp.scratch(), Dp, 4, "entity_info_batch's records");
        if (!ap) return !1;
        for (let pp = 0; pp + Cp.Mb.BYTES <= Dp;) {
          const op = Cp.Mb.len(ap, pp);
          Zp(Cp.Mb.serverId(ap, pp), fT(ap, pp, op)), pp += Cp.Mb.BYTES + (0, jp.Fe)(op)
        }
      }
      return !0
    }

    function fT(pp, op, gp) {
      var Zp, Tp, zp;
      const Op = Cp.Mb.kind(pp, op),
        Dp = 0 === Op ? null : Rp(Op);
      if (null === Dp) return null;
      const ap = Cp.Mb.variation(pp, op),
        Bp = Cp.Mb.pose(pp, op),
        Ip = Cp.Mb.meta(pp, op),
        lp = Cp.Mb.mesh(pp, op),
        bp = 0 !== (Cp.Mb.flags(pp, op) & Cp.Lb.HasOpts),
        jp = QT[Dp];
      return Object.freeze({
        type: Dp,
        variation: ap === Cp.Xc ? void 0 : null !== (Zp = null !== (Tp = null === jp || void 0 === jp ? void 0 : jp[ap]) && void 0 !== Tp ? Tp : null === jp || void 0 === jp ? void 0 : jp[0]) && void 0 !== Zp ? Zp : "default",
        pose: Bp === Cp.kc ? void 0 : null !== (zp = Cp.Ab[Bp]) && void 0 !== zp ? zp : Cp.Ab[0],
        metaInfo: Ip === Cp.kc ? void 0 : Cp.Jc[Ip],
        meshKind: lp === Cp.kc ? void 0 : Cp.Ic[lp],
        meshOpts: bp ? ET.decode(new Uint8Array(pp.buffer, pp.byteOffset + op + Cp.Mb.BYTES, gp)) : void 0
      })
    }
    const KT = 1,
      NT = 2;
    class pz {
      constructor(pp) {
        this.deps = pp, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(pp, op) {
        this.wanted = op ? this.wanted | pp : this.wanted & ~pp;
        const gp = 0 !== this.wanted;
        if (gp === this.held) return;
        const Zp = this.deps.cmd();
        null !== Zp ? (0, Cp.ng)(Zp, 0, gp ? 1 : 0) ? (this.held = gp, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class oz {
      constructor(pp) {
        this.deps = pp, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(pp) {
        var op;
        return this.complete || this.fill(), null !== (op = this.entries.get("string" === typeof pp ? pp : String(pp))) && void 0 !== op ? op : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(pp) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const pp = new Int32Array(2 * this.pending.length);
            pp.set(this.pending), this.pending = pp
          }
          this.pending[this.pendingCount++] = pp
        }
      }
      removed(pp) {
        this.entries.size > 0 && this.entries.delete(String(pp))
      }
      refresh() {
        const pp = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (pp > 0 && this.complete) {
          const {
            api: op
          } = this.deps;
          let gp = 0;
          const Zp = this.ids = tT(this.ids, pp);
          for (let Tp = 0; Tp < pp; Tp++) {
            const pp = this.pending[Tp],
              zp = op.indexById.get(pp);
            void 0 === zp || Sp(op.kinds[zp]) ? this.entries.delete(String(pp)) : Zp[gp++] = pp
          }
          gp > 0 && !this.batch(Zp, gp) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(KT, !1)
      }
      fill() {
        const {
          api: pp
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: pp
          } = this.deps, op = pp.on;
          pp.want(KT, !0), !op && pp.on && (this.refill = this.midFrame)
        }
        const {
          ids: op,
          count: gp
        } = hT(pp, this.ids);
        this.ids = op, gp > 0 && !this.batch(op, gp) && (this.refill = !0)
      }
      batch(pp, op) {
        return eT(this.deps.api, pp, op, ((pp, op) => {
          null === op ? this.entries.delete(String(pp)) : this.entries.set(String(pp), op)
        }))
      }
    }
    var gz = gp(7419);

    function Zz(pp) {
      if ("message" !== pp.type || pp.dD !== gz.yc.NewClientOptions || pp.payloadKind !== jp.Cc.Msgpack) return null;
      const op = (0, Rg.e)(pp.payload);
      if (null === op || "object" !== typeof op || Array.isArray(op)) throw new Error("NewClientOptions whose body isn't an object of options");
      return op
    }
    var Tz = gp(812),
      zz = gp(41537);

    function Oz(pp, op, gp, Tp, zp, Op, ap) {
      var Bp, Ip, lp;
      switch (pp) {
        case Cp.Rd.ToggleMenu: {
          const pp = Cp.I[op];
          Zp.b.toggleDialog("inventory", null !== pp && void 0 !== pp ? pp : null);
          break
        }
        case Cp.Rd.EditBoard:
          Dp.e.Zl("EditBoard", {
            pos: 0 === op ? null : gp
          });
          break;
        case Cp.Rd.EditCodeBlock:
        case Cp.Rd.ViewCodeBlock:
          Dp.e.Zl("EditCodeBlock", {
            pos: gp,
            canChangePos: pp === Cp.Rd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Cp.Rd.EditCustomLobbyBlock:
          Dp.e.Zl("EditCustomLobbyBlock", {
            pos: gp
          });
          break;
        case Cp.Rd.OpenIronChest:
          Dp.e.Zl("OpenIronChest", {
            pos: gp
          });
          break;
        case Cp.Rd.EditNameTag:
          Dp.e.Zl("EditNameTag", null !== (Bp = null === (Ip = zp.held()) || void 0 === Ip || null === (lp = Ip.attributes.customAttributes) || void 0 === lp ? void 0 : lp.text) && void 0 !== Bp ? Bp : "");
          break;
        case Cp.Rd.EditBook: {
          var bp, jp, ip;
          const pp = null === (bp = zp.held()) || void 0 === bp ? void 0 : bp.attributes;
          Dp.e.Zl("EditBook", {
            pages: (0, Tz.R)(null === pp || void 0 === pp || null === (jp = pp.customAttributes) || void 0 === jp ? void 0 : jp.pages),
            title: null !== (ip = null === pp || void 0 === pp ? void 0 : pp.customDisplayName) && void 0 !== ip ? ip : "Title",
            isPublished: !(null === pp || void 0 === pp || !pp.customDescription)
          });
          break
        }
        case Cp.Rd.CantChangeBlock:
          ! function(pp, op) {
            const gp = op.getClientOption("cantChangeError"),
              Zp = op.getClientOption(pp ? "cantBuildError" : "cantBreakError"),
              Tp = pp ? gp : Zp;
            (op.getClientOption("canChange") || Tp || "You cannot modify this block" !== gp) && Dp.e.Zl("showBottomMessage", {
              message: Zp || gp,
              type: "Error"
            })
          }(1 === op, Op);
          break;
        case Cp.Rd.MiddleBarStart:
          Dp.e.Zl("middleScreenBarInitiate", {
            duration: Tp,
            Io: 1 === gp[0],
            horizBarRemOffset: op
          });
          break;
        case Cp.Rd.MiddleBarStop:
          Dp.e.Zl("middleScreenBarRemove");
          break;
        case Cp.Rd.Hitmarker:
          Dp.e.Zl("localGunHitmarker", {
            Yp: 1 === op
          });
          break;
        case Cp.Rd.ShotsLeft:
          Dp.e.Zl("localPlayerNewShotsLeft", Tp);
          break;
        case Cp.Rd.AimingOverlay:
          Dp.e.Zl("aimingOverlay", 3 === (3 & op) ? "sniper" : "none");
          break;
        case Cp.Rd.BottomMessage:
          Dp.e.Zl("showBottomMessage", JSON.parse(ap()));
          break;
        case Cp.Rd.Crosshair:
          zp.inaccuracy = (0, Fg.c)(Tp), (0, zz.b)().crosshairAccuracy(zp.inaccuracy);
          break;
        case Cp.Rd.ChargeStage:
          break;
        case Cp.Rd.EmoteWheelClose:
          Dp.e.Zl("requestEmoteWheelClose");
          break;
        case Cp.Rd.BlockMined:
          Dp.e.Zl("localBlockMined");
          break;
        default:
          throw new qp.d(`UiEvent of no kind: what ${pp}`)
      }
    }
    var Dz = gp(44212),
      az = gp(38223),
      Bz = gp(2652),
      Iz = gp(41605),
      lz = gp(38252),
      bz = gp(7407);
    const jz = 10,
      qz = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Cz = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      iz = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Uz(pp, op) {
      let gp, Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zp = () => (gp = (0, Bz.r)(gp, op()), gp);
      return {
        current: zp,
        watch(op) {
          const gp = () => {
              op(zp())
            },
            Op = [pp.watch(gp)];
          return null !== Zp && Op.push((0, Bz.t)((pp => {
            pp.some(Zp) && gp()
          }))), null !== Tp && Op.push(Tp(gp)), () => {
            for (const pp of Op) pp()
          }
        }
      }
    }

    function rz(pp) {
      return pp && {
        name: pp.name,
        amount: pp.amount,
        attributes: pp.attributes
      }
    }
    const dz = new WeakMap;

    function Vz(pp) {
      let op = dz.get(pp);
      return void 0 === op && (op = (0, lz.creativeItemIds)().map((op => ({
        name: pp.nameOfId(op),
        amount: pp.isStackableId(op) ? 1 : null,
        attributes: (0, Dz.e)("Gun" === (0, lz.itemTypeOf)(op) ? {
          type: "Gun",
          clipSize: (0, lz.clipSizeOf)(op)
        } : void 0)
      }))), dz.set(pp, op)), op
    }

    function vz(pp, op, gp, Zp) {
      const Tp = op => (pp.flush(Zp), op),
        zp = gp => {
          var Zp, Tp, zp, Op, Dp, ap, Bp;
          const Ip = pp.slot(gp);
          if (!Ip) return null;
          const {
            rootName: lp,
            metaStr: bp
          } = op.getMetaInfo(Ip.name);
          return {
            name: Ip.name,
            amount: Ip.amount,
            attributes: Ip.attributes,
            instance: pp.instance(gp),
            displayName: null !== (Zp = Ip.attributes.customDisplayName) && void 0 !== Zp ? Zp : op.getDisplayName(lp),
            requiresAmmo: "RequiresAmmo" === bp,
            clipSize: null !== (Tp = null !== (zp = null === (Op = Ip.attributes.customAttributes) || void 0 === Op || null === (Dp = Op.gunStats) || void 0 === Dp ? void 0 : Dp.clipSize) && void 0 !== zp ? zp : null === (ap = op.getGunStats(lp)) || void 0 === ap ? void 0 : ap.clipSize) && void 0 !== Tp ? Tp : null === (Bp = Ip.typeObj) || void 0 === Bp ? void 0 : Bp.clipSize
          }
        },
        Op = function(pp, op) {
          let gp = null,
            Zp = {
              focus: null,
              recipes: [],
              detail: null
            },
            Tp = -1;
          const zp = new Set;
          return {
            read() {
              var zp, Op;
              if (null === gp) return null !== Zp.focus && (Zp = {
                ...Zp,
                focus: null
              }), Zp;
              if (Zp.focus === gp && Tp === pp.changes) return Zp;
              if (Tp = pp.changes, 0 === pp.length) return Zp = {
                focus: gp,
                recipes: [],
                detail: null
              }, Zp;
              let Dp = 0;
              if (null !== gp.recipe) try {
                Dp = op.getItemId(gp.recipe.name)
              } catch {}
              const ap = pp.craftingView(gp.station, Dp, null !== (zp = null === (Op = gp.recipe) || void 0 === Op ? void 0 : Op.YD) && void 0 !== zp ? zp : 0);
              return Zp = null === ap ? {
                focus: gp,
                recipes: [],
                detail: null
              } : function(pp, op, gp) {
                let Zp = Cp.ib.BYTES;
                const Tp = [];
                for (let Ip = Cp.ib.recipes(pp, 0); Ip > 0; Ip--) {
                  const gp = Cp.db.flags(pp, Zp),
                    zp = {
                      name: op.nameOfId(Cp.db.item(pp, Zp)),
                      YD: Cp.db.recipe(pp, Zp),
                      requires: [],
                      produces: Cp.db.produces(pp, Zp),
                      haveIngredients: 0 !== (gp & Cp.bb.HaveIngredients),
                      listed: 0 !== (gp & Cp.bb.Listed)
                    };
                  let Op = Cp.db.requires(pp, Zp);
                  for (Zp += Cp.db.BYTES; Op > 0; Op--) {
                    const gp = Cp.gb.items(pp, Zp);
                    zp.requires.push({
                      items: Fz(pp, Zp + Cp.gb.BYTES, gp, op),
                      amt: Cp.gb.amount(pp, Zp)
                    }), Zp += Cp.gb.BYTES + 2 * gp
                  }
                  Tp.push(zp)
                }
                const zp = Cp.ib.flags(pp, 0);
                if (null === gp.recipe || 0 === (zp & Cp.hb.Detail)) return {
                  focus: gp,
                  recipes: Tp,
                  detail: null
                };
                const Op = {},
                  Dp = {};
                for (let Ip = Cp.ib.ingredients(pp, 0); Ip > 0; Ip--) {
                  const gp = Cp.Z.item(pp, Zp),
                    Tp = Cp.Z.from(pp, Zp),
                    zp = Cp.Z.amount(pp, Zp);
                  Zp += Cp.Z.BYTES;
                  const ap = Tp === Cp.G ? null : Fz(pp, Zp, Tp, op);
                  if (null !== ap && (Zp += 2 * Tp), 0 === gp) continue;
                  const Bp = op.nameOfId(gp);
                  Op[Bp] = zp, null !== ap && (Dp[Bp] = ap)
                }
                const {
                  name: ap,
                  YD: Bp
                } = gp.recipe;
                return {
                  focus: gp,
                  recipes: Tp,
                  detail: {
                    name: ap,
                    YD: Bp,
                    craftAllTimes: Cp.ib.craftAllTimes(pp, 0),
                    roomForOne: 0 !== (zp & Cp.hb.RoomForOne),
                    resultStackable: Boolean(op.getItemStat(ap, "stackable")),
                    amounts: Op,
                    ingredientsCraftedFrom: Dp
                  }
                }
              }(ap, op, gp), Zp
            },
            setFocus(pp) {
              gp = pp;
              for (const op of [...zp]) op()
            },
            watchFocus: pp => (zp.add(pp), () => {
              zp.delete(pp)
            })
          }
        }(pp, op);
      return {
        states: {
          inventory: Uz(pp, (() => {
            const gp = pp.length;
            if (0 === gp) return qz;
            const Zp = [];
            for (let op = 0; op < Cp.hd; op++) Zp.push(rz(pp.slot(op)));
            const Tp = pp.slotIcon,
              zp = Zp[pp.selectedSlot];
            0 !== Tp && zp && (Zp[pp.selectedSlot] = {
              ...zp,
              icon: op.nameOfId(Tp)
            });
            const Op = !0 === op.getClientOption("creative");
            let Dp = [],
              ap = null;
            if (gp > Cp.hd) {
              for (let op = Cp.hd; op < gp; op++) Dp.push(rz(pp.slot(op)));
              ap = {
                type: null,
                pos: [...pp.Fg],
                numSlots: gp - Cp.hd,
                ironChest: null
              }
            } else Op && (Dp = Vz(op));
            return {
              player: Zp,
              chestOrCreative: Dp,
              chest: ap,
              creative: Op,
              selectedSlot: pp.selectedSlot,
              freeSlots: pp.freeSlots()
            }
          }), (0, Bz.j)("creative")),
          hotbar: Uz(pp, (() => {
            if (0 === pp.length) return Cz;
            const op = [];
            for (let pp = 0; pp < jz; pp++) op.push(zp(pp));
            return {
              items: op,
              ammo: pp.amountOf("Ammo"),
              selectedSlot: pp.selectedSlot
            }
          }), (0, Bz.f)("DisplayName", "GunStats")),
          crafting: Uz(pp, Op.read, null, Op.watchFocus),
          heldItemAim: Uz(pp, (() => {
            var Zp;
            if (!gp()) return iz;
            const Tp = null === (Zp = pp.held()) || void 0 === Zp ? void 0 : Zp.typeObj,
              zp = "Gun" === (null === Tp || void 0 === Tp ? void 0 : Tp.type),
              Op = void 0 !== Tp && void 0 !== op.getItemStat(Tp.name, "dashImpulse");
            return {
              gun: zp,
              aimable: zp || !0 === (null === Tp || void 0 === Tp ? void 0 : Tp.showsAimingUi),
              chargeName: "Chargeable" === (null === Tp || void 0 === Tp ? void 0 : Tp.type) ? Tp.name : null,
              dashName: Op ? Tp.name : null
            }
          }), null, (pp => function(pp, op) {
            let gp = pp();
            return (0, bz.z)((() => {
              const Zp = pp();
              Zp !== gp && (gp = Zp, op(Zp))
            }))
          }(gp, pp)))
        },
        events: {
          hotbarSlotRequested: (0, Bz.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Bz.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, Bz.b)("numkeyPressed"),
          inventoryDropRequested: (0, Bz.b)("DropInvenItem"),
          chestToggled: (0, Bz.b)("chestToggleFromServer"),
          chestRefreshed: (0, Bz.b)("chestRefreshedFromServer", Rz),
          inventorySynced: (0, Bz.b)("syncedInvenFromServer", Rz),
          enchantingTableOpened: (0, Bz.b)("enchantingTable", (pp => {
            let {
              position: gp,
              SO: Zp
            } = pp;
            return {
              position: [...gp],
              blockName: op.getMetaInfo(Zp).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(op) {
            pp.selectSlot(op), pp.flush(Zp)
          },
          removeInventoryItem(op) {
            let {
              slot: gp,
              amount: Zp,
              drop: zp
            } = op;
            return Tp(pp.remove(gp, Zp, zp))
          },
          swapInventorySlots(op) {
            let {
              a: gp,
              b: Zp
            } = op;
            return Tp(pp.swap(gp, Zp))
          },
          moveInventoryItem(op) {
            let {
              from: gp,
              to: Zp,
              amount: zp
            } = op;
            return Tp(pp.move(gp, Zp, zp))
          },
          quickMoveInventoryItem(op) {
            let {
              slot: gp,
              start: Zp,
              end: zp,
              amount: Op
            } = op;
            return Tp(pp.quickMove(gp, Zp, zp, Op))
          },
          closeChest() {
            pp.closeChest(), pp.flush(Zp), Dp.e.Zl("chestClosedByPlayer")
          },
          focusCrafting(pp) {
            Op.setFocus(pp)
          },
          craftRecipe(op) {
            let {
              name: gp,
              YD: Zp,
              times: zp
            } = op;
            return Tp(pp.craft(gp, Zp, zp))
          },
          salvageItem(op) {
            let {
              slot: gp,
              name: Zp,
              amount: zp
            } = op;
            return Tp(pp.salvage(gp, Zp, zp))
          },
          enchantItem(op) {
            let {
              slot: gp,
              level: Zp,
              tablePos: Tp
            } = op;
            pp.enchant(gp, Zp, Tp)
          }
        },
        queries: {
          enchantingOffer(gp) {
            let {
              slot: Zp,
              blockName: Tp
            } = gp;
            return function(pp, op, gp, Zp) {
              const Tp = pp.slot(gp);
              if (!Tp || !op.getClientOption("canCraft") || !(0, az.n)(Zp) || (0, az.j)(Tp.attributes)) return Sz;
              const zp = (0, lz.enchantmentPerksOf)(op.getItemId(Tp.name));
              if (0 === zp.length) return Sz;
              const Op = [];
              for (let Dp = 0; Dp < Iz.e; Dp++) {
                const {
                  commonProb: pp,
                  uncommonProb: op,
                  rareProb: gp,
                  epicProb: Tp,
                  legendaryProb: zp,
                  level: ap
                } = (0, az.e)(Zp, Dp);
                Op.push({
                  level: ap,
                  odds: [pp, op, gp, Tp, zp].map((pp => 100 * pp))
                })
              }
              return {
                perks: [...zp],
                options: Op
              }
            }(pp, op, Zp, Tp)
          }
        }
      }
    }
    const Sz = Object.freeze({
      perks: [],
      options: []
    });

    function Rz() {
      return null
    }

    function Fz(pp, op, gp, Zp) {
      const Tp = [];
      for (let zp = 0; zp < gp; zp++) {
        const gp = pp.getUint16(op + 2 * zp, !0);
        0 !== gp && Tp.push(Zp.nameOfId(gp))
      }
      return Tp
    }
    class Az {
      constructor(pp) {
        this.api = pp, this.positions = new Map, this.targeted = {
          Gw: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          aj: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(pp) {
        let op = this.positions.get(pp);
        return op || (this.api.checkValid(pp) || this.api.isLocal(pp) ? (op = [NaN, NaN, NaN], this.api.readPosition(pp, op), this.positions.set(pp, op), op) : null)
      }
      Jw() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [op, gp] of this.positions) this.api.readPosition(op, gp) || this.api.checkValid(op) || this.api.isLocal(op) || this.positions.delete(op);
        const pp = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Cp.u.playerFlags(pp, 0) & Cp.td.Breaking) && Cp.u.breakingProgress(pp, 0) >= 0, this.isBreaking)
          for (let op = 0; op < 3; op++) this.breaking[op] = Cp.u.breakingPos(pp, 0, op)
      }
      refreshTarget() {
        const pp = this.api.apiView,
          op = Cp.u.targetBlockId(pp, 0);
        if (this.hasTarget = op !== Cp.Tc, this.hasTarget) {
          const gp = this.targeted;
          gp.Gw = op;
          for (let op = 0; op < 3; op++) gp.position[op] = Cp.u.targetBlock(pp, 0, op), gp.normal[op] = Cp.u.targetNormal(pp, 0, op), gp.aj[op] = Cp.u.targetAdjacent(pp, 0, op)
        }
      }
      despawned(pp) {
        const op = this.positions.get(pp);
        op && !this.api.isLocal(pp) && (op.fill(NaN), this.positions.delete(pp))
      }
    }
    var yz = gp(42932),
      sz = gp(42912),
      Jz = gp(41118),
      Lz = gp(37691);
    const kz = 1,
      Mz = 2;
    class nz {
      constructor() {
        this.game = new Lz.e, this.client = new Lz.e, this.held = 0, this.movesFly = null
      }
      setGame(pp) {
        if (null === pp || "object" !== typeof pp) return !1;
        const {
          key: op,
          value: gp
        } = pp;
        return "string" === typeof op && (this.game.setBooleanType(op, Boolean(gp)), !0)
      }
      setClient(pp, op) {
        this.client.setBooleanType(pp, op)
      }
      clearGame() {
        this.game = new Lz.e, this.movesFly = null
      }
      setMovesFly(pp) {
        this.movesFly = pp
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? kz : 0) | (this.client._getTotalBooleanVal() ? Mz : 0)
      }
      write(pp) {
        const op = this.perms(),
          {
            movesFly: gp
          } = this;
        if (op === this.held && null === gp) return !0;
        let Zp = Cp.Pb.Keep;
        return null !== gp && (Zp = gp ? Cp.Pb.On : Cp.Pb.Off), !(!pp || !(0, Cp.se)(pp, 0, Zp, op, gp ? 1 : 0)) && (this.held = op, this.movesFly = null, !0)
      }
    }
    var Xz = gp(43097);
    class mz {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = pp, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: ap.b,
          get y() {
            return op()
          }
        }
      }
      get hasView() {
        const pp = this.api.apiView,
          op = Cp.u.viewProj;
        return 0 !== op(pp, 0, 3) || 0 !== op(pp, 0, 7) || 0 !== op(pp, 0, 11) || 0 !== op(pp, 0, 15)
      }
      get cameraPosition() {
        const pp = this.api.apiView,
          {
            eye: op
          } = this;
        for (let gp = 0; gp < 3; gp++) op[gp] = Cp.u.eye(pp, 0, gp);
        return op
      }
      get cameraDirection() {
        const pp = this.api.apiView,
          op = Cp.u.viewProj,
          gp = op(pp, 0, 3),
          Zp = op(pp, 0, 7),
          Tp = op(pp, 0, 11),
          zp = Math.hypot(gp, Zp, Tp),
          {
            forward: Op
          } = this;
        return zp > 0 && (Op[0] = gp / zp, Op[1] = Zp / zp, Op[2] = Tp / zp), Op
      }
      get cameraHeading() {
        return Cp.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Cp.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Cp.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Cp.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(pp) {
        return this.screenPos(pp, !0)
      }
      screenPos(pp, op) {
        this.clip(pp, op);
        const {
          clipX: gp,
          clipY: Zp,
          clipW: Tp
        } = this;
        if (Tp > 0) {
          const pp = gp / Tp * 50,
            op = -Zp / Tp * 50;
          return Math.abs(pp) <= this.screenBandPct.x && Math.abs(op) <= this.screenBandPct.y ? {
            x: 50 + pp,
            y: 50 + op
          } : this.clampToBand(pp, op)
        }
        const zp = this.cameraPosition,
          Op = Math.hypot(pp[0] - zp[0], pp[1] - zp[1], pp[2] - zp[2]),
          Dp = this.api.apiView,
          ap = Cp.u.viewProj,
          Bp = Op > 0 ? gp / Op : 0,
          Ip = Op > 0 ? -Zp / Op : 0,
          lp = Math.hypot(ap(Dp, 0, 1), ap(Dp, 0, 5), ap(Dp, 0, 9)),
          bp = Bp / Math.hypot(ap(Dp, 0, 0), ap(Dp, 0, 4), ap(Dp, 0, 8)),
          jp = Ip / lp,
          qp = !(Math.abs(bp) >= .001 || Math.abs(jp) >= .001);
        return this.clampToBand(Bp, qp ? -(lp || 1) : Ip)
      }
      projectDirectionToScreenPos(pp) {
        if (!this.hasView) return;
        const op = this.cameraPosition,
          gp = this.along;
        for (let Zp = 0; Zp < 3; Zp++) gp[Zp] = op[Zp] + 10 * pp[Zp];
        return this.screenPos(gp, !1)
      }
      projectWorldPosToViewport(pp) {
        this.clip(pp, !0);
        const {
          clipX: op,
          clipY: gp,
          clipW: Zp
        } = this;
        return Zp > 0 ? {
          x: 50 + op / Zp * 50,
          y: 50 - gp / Zp * 50
        } : null
      }
      clip(pp, op) {
        op && (0, Xz.b)();
        const gp = this.api.apiView,
          Zp = pp[0] - Cp.u.origin(gp, 0, 0),
          Tp = pp[1] - Cp.u.origin(gp, 0, 1),
          zp = pp[2] - Cp.u.origin(gp, 0, 2),
          Op = Cp.u.viewProj;
        this.clipX = Op(gp, 0, 0) * Zp + Op(gp, 0, 4) * Tp + Op(gp, 0, 8) * zp + Op(gp, 0, 12), this.clipY = Op(gp, 0, 1) * Zp + Op(gp, 0, 5) * Tp + Op(gp, 0, 9) * zp + Op(gp, 0, 13), this.clipW = Op(gp, 0, 3) * Zp + Op(gp, 0, 7) * Tp + Op(gp, 0, 11) * zp + Op(gp, 0, 15)
      }
      clampToBand(pp, op) {
        return (0, ap.f)(pp, op, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Wz = gp(7435);
    const cz = new TextEncoder,
      Gz = new Uint8Array(Cp.N * Cp.M);
    class wz {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(pp) {
        this.buttons = pp, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(pp) {
        if (this.held) return;
        const op = new Uint8Array(Cp.N),
          gp = new Uint8Array(Cp.N);
        let Zp = 0,
          Tp = 0;
        for (const {
            id: zp,
            keycode: Op
          }
          of this.buttons) {
          if (Zp === Cp.N) break;
          const {
            read: pp,
            written: Dp
          } = cz.encodeInto(zp, Gz.subarray(Tp, Tp + Cp.M));
          if (pp < zp.length) continue;
          const ap = Wz.i[Op];
          op[Zp] = "number" === typeof ap ? ap : 0, gp[Zp] = Dp, Zp++, Tp += Dp
        }
        this.held = (0, Cp.$d)(pp, 0, Zp, op, gp, Gz.subarray(0, Tp))
      }
    }

    function Pz(pp, op, gp) {
      const Zp = cz.encode(op);
      return Zp.length <= Cp.M && function(pp, op, gp, Zp) {
        return (0, pT.b)(), (0, Cp.hf)(pp, op, gp, Zp)
      }(pp, 0, gp ? 1 : 0, Zp)
    }
    const Hz = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      uz = new TextDecoder,
      Yz = new TextEncoder,
      xz = new Uint8Array(0),
      Qz = [0, 0, 0],
      Ez = {
        off: Cp.xd.Off,
        key: Cp.xd.Key,
        touch: Cp.xd.Touch
      };
    class hz {
      constructor(pp) {
        var op;
        this.options = pp, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new wz, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = sp.l.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new nz, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.bl = pp => {
          if ((0, qp.i)(pp)) throw pp;
          this.onError(pp)
        }, this.api = pp.api, this.tables = pp.tables, this.onError = null !== (op = pp.onError) && void 0 !== op ? op : pp => {
          console.error("Error in client game callback", pp)
        }, this.renderFrame = new mz(this.api, pp.screenBandY), this.live = new Az(this.api), this.chunks = new hg(this.api.memory, (() => this.api.apiView)), this.items = new yT({
          api: this.api,
          tables: pp.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: pp.beforeOp
        });
        const gp = () => this.stopped() ? null : this.cmd,
          Zp = () => this.sessionLive;
        this.entityInfoWatch = new pz({
          cmd: gp,
          onError: this.onError
        }), this.entityInfo = new oz({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Zp
        }), this.particles = new YT({
          cmd: gp,
          isSessionLive: Zp,
          onError: this.onError
        }), this.clientApi = new UT({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: pp.tables,
          cmd: gp,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Zp,
          beforeWrite: () => {
            var op;
            if (this.stopped()) return !1;
            const gp = this.generation;
            return !1 !== (null === (op = pp.beforeWrite) || void 0 === op ? void 0 : op.call(pp)) && gp === this.generation
          },
          playerDbId: () => {
            const pp = this.session;
            if (null === pp) throw new Error("No game session has started, so the local player has no DB id");
            return pp.playerDbId
          },
          playSound: pp.playSound,
          preloadSounds: pp.preloadSounds,
          hasPackModel: pp.hasPackModel,
          connectionSuspended: pp.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new kg({
          api: this.api,
          reportError: op => {
            var gp;
            this.bl(op), null === (gp = pp.reportCameraFault) || void 0 === gp || gp.call(pp, op)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: pp.cameraScreen,
          showFacing: pp.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= vz(this.items, this.tables, (() => this.localPlayerAlive()), this.bl), this.itemSources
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
      clickCodeBlock(pp) {
        const op = this.sessionLive ? this.sendCmd() : null;
        return null !== op && (gp = op, Zp = 0, Tp = pp[0], zp = pp[1], Op = pp[2], (0, pT.b)(), (0, Cp.he)(gp, Zp, Tp, zp, Op));
        var gp, Zp, Tp, zp, Op
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(pp) {
        const op = this.liveCmd();
        return null === op ? (this.pendingZoom = pp, !1) : (this.pendingZoom = null, (0, Cp.ig)(op, 0, pp, 1))
      }
      fn(pp) {
        const op = this.stopped() ? null : this.cmd;
        return null !== op && (0, Cp.dg)(op, 0, pp ? 1 : 0)
      }
      respawn() {
        const pp = this.sessionLive ? this.sendCmd() : null;
        return null !== pp && (op = pp, gp = 0, (0, pT.b)(), (0, Cp.yf)(op, gp));
        var op, gp
      }
      bindCustomButtonKeys(pp) {
        this.customButtons.set(pp)
      }
      pressCustomButton(pp, op) {
        const gp = this.sessionLive ? this.sendCmd() : null;
        return null !== gp && Pz(gp, pp, op)
      }
      padMove(pp, op, gp, Zp, Tp, zp) {
        const Op = this.liveCmd();
        return null !== Op && (0, Cp.Ye)(Op, 0, pp, op, gp, Zp, Tp, zp)
      }
      thirdPersonFor(pp) {
        const op = this.liveCmd();
        return null !== op && (0, Cp.kg)(op, 0, null !== pp && void 0 !== pp ? pp : 1 / 0)
      }
      send(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Zp && oT(Zp, gp ? jp.Hd : 0, pp, (0, Rg.i)(op))
      }
      socketAttached(pp) {
        this.openSocket = pp, this.socketLeftSinceAttach = !1
      }
      socketDetached(pp) {
        this.openSocket === pp && (this.openSocket = 0)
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
      attach(pp) {
        const op = () => pp.isStopped;
        this.stopped = op, this.cmd = pp.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const gp = this.api.apiView;
        this.overflowGen = Cp.u.eventOverflowGen(gp, 0), this.resyncOwed = 0 !== Cp.u.eventOverflowMask(gp, 0), pp.setGameHost(this), pp.setEventWalker((pp => {
          this.api.walk(pp, this, op)
        }))
      }
      watchPromptPick(pp) {
        this.promptWatch = pp, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : tz(Cp.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Cp.rc.None : Cp.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Cp.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === pp || pp >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, pp, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(pp) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(pp)
      }
      netEvent(pp) {
        "connection" === pp.type ? pp.phase === jp.G.Activated && pp.conn !== this.activeConn && pp.conn > this.closedThrough ? (this.endSession(), this.activeConn = pp.conn, this.endGameGrants(), this.dropGameCamera()) : pp.phase !== jp.G.Left && pp.phase !== jp.G.Closed || pp.conn !== this.activeConn ? pp.phase === jp.G.Resumed && 0 !== this.activeConn && pp.conn > this.closedThrough && (this.activeConn = pp.conn) : this.closeGame() : pp.conn === this.activeConn && 0 !== pp.conn && (pp.dD === sz.u ? this.gunHit(pp.payload) : pp.dD === gz.yc.EditItemCraftingRecipes || pp.dD === sz.N ? this.items.touch() : (this.serverOptions(pp), this.gameMessage(pp)));
        const op = this.options.onNetEvent;
        op && this.guard((() => {
          op(pp)
        }))
      }
      serverOptions(pp) {
        const op = this.options.serverOptions,
          gp = op ? this.decoded(Zz, pp) : null;
        if (op && gp) {
          this.guard((() => {
            op.applyNewClientOptions(gp)
          }));
          const pp = gp.holdThirdPerson;
          void 0 !== pp && (this.thirdPersonWanted = pp, this.writeOwedThirdPerson())
        }
      }
      gameMessage(pp) {
        let op = null;
        try {
          op = function(pp) {
            if ("message" !== pp.type || pp.dD !== gz.yc.GameCodeMessage || pp.payloadKind !== jp.Cc.Msgpack) return null;
            const op = (0, Rg.e)(pp.payload);
            if (null === op || "object" !== typeof op || "string" !== typeof op.messageType) throw new Error("GameCodeMessage without a messageType");
            return op
          }(pp)
        } catch (gp) {
          this.sessionLive && this.onError(gp)
        }
        if (op) {
          const {
            messageType: pp,
            data: gp
          } = op;
          if ((0, Lp.f)(pp)) return void this.guard((() => {
            (0, Lp.b)(pp, gp)
          }));
          "freeCamPerms" === pp && this.freeCam.setGame(gp) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (op => {
            op.onReceivedMessageFromServer(pp, gp)
          }))
        }
      }
      decoded(pp, op) {
        try {
          return pp(op)
        } catch (gp) {
          return this.onError(gp), null
        }
      }
      setClientFreeCameraGrant(pp, op) {
        this.freeCam.setClient(pp, op), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(pp) {
        this.freeCam.setMovesFly(pp), this.writeFreeCam()
      }
      setBlockHighlight(pp) {
        this.highlight = pp, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const pp = this.thirdPersonWanted;
        pp !== this.thirdPersonHeld && this.thirdPersonFor(pp ? void 0 : 0) && (this.thirdPersonHeld = pp)
      }
      writeOwedHighlight() {
        const pp = this.liveCmd();
        if (null === pp || !this.highlightOwed) return;
        const op = this.highlight;
        this.highlightOwed = null === op ? !(0, Cp.Fe)(pp, 0, Qz, Qz, 0) : !(0, Cp.Fe)(pp, 0, op.pos, op.normal, 1)
      }
      localPlayerBound(pp) {
        var op, gp;
        if (0 === this.activeConn || this.sessionLive && pp === this.boundId) return;
        const Zp = this.sessionLive;
        let Tp, Op, Dp, ap;
        this.endSession(), Zp && this.restartGameCamera();
        try {
          var Bp;
          this.session = null;
          const pp = this.options.sessionInfo(this.activeConn);
          if (this.session = pp, !pp) return;
          Tp = pp.gameNameWithVariation, Op = null !== (Bp = (0, zp.Lb)(Tp)) && void 0 !== Bp ? Bp : void 0, Dp = (0, Jp.k)(pp.lobbyName), ap = (0, Jp.y)(pp.lobbyName)
        } catch (dp) {
          return void this.onError(dp)
        }
        const Ip = {
          localPlayerId: String(pp)
        };
        let lp = {},
          bp = [];
        try {
          var jp, qp;
          lp = null !== (jp = null === (qp = this.options.gameFactory((0, zp.Ob)(Tp))) || void 0 === qp ? void 0 : qp(ap, Dp, Op, Ip)) && void 0 !== jp ? jp : {}
        } catch (dp) {
          this.bl(dp)
        }
        try {
          var Cp, ip;
          bp = function(pp, op) {
            return Object.values({
              ...pp,
              ...op
            }).filter((pp => null !== pp))
          }(null === (Cp = (ip = this.options).defaultPlugins) || void 0 === Cp ? void 0 : Cp.call(ip, ap, Dp, Op, Ip), lp.plugins)
        } catch (dp) {
          this.bl(dp)
        }
        const Up = [lp, ...bp];
        this.owners = Up, this.tickers = Up.filter((pp => void 0 !== pp.Ll)), this.renderers = Up.filter((pp => void 0 !== pp.onAfterRender)), this.receivers = Up.filter((pp => void 0 !== pp.onReceivedMessageFromServer)), this.writeAltVeto(Up), this.writeHooks(Up), this.writePublicLobby(ap), this.writeLocalDbId(null !== (op = null === (gp = this.session) || void 0 === gp ? void 0 : gp.playerDbId) && void 0 !== op ? op : null), this.boundId = pp, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Up, (pp => {
          var op;
          null === (op = pp.onCreate) || void 0 === op || op.call(pp, this.clientApi)
        }));
        const rp = this.generation;
        setTimeout((() => {
          rp === this.generation && !0 === this.tables.getClientOption("creative") && Vz(this.tables)
        }), 0)
      }
      chunkSlot(pp, op, gp, Zp, Tp, zp) {
        this.chunks.apply(pp, op, gp, Zp, Tp, zp)
      }
      entityAdded(pp) {
        var op;
        this.entityInfo.stale(pp), null === (op = this.options.replayEntities) || void 0 === op || op.entityAdded(pp)
      }
      entityInfoChanged(pp) {
        var op;
        this.entityInfo.stale(pp), null === (op = this.options.replayEntities) || void 0 === op || op.entityInfoChanged(pp)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const pp = performance.now();
          this.round(this.tickers, ez), (0, bz.c)(performance.now() - pp)
        }
      }
      afterWalk(pp) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const op = this.options.replayEntities;
        op && this.guard((() => {
          this.entityInfoWatch.want(NT, op.wantsWatch), op.flush(this.entityInfoWatch.on)
        }));
        const gp = this.api.apiView,
          Zp = Cp.u.frameMs(gp, 0);
        Jz.j.frame(Zp, Cp.u.heading(gp, 0), Cp.u.pitch(gp, 0), Jz.g[pp]);
        const Tp = (0, bz.k)(pp, Zp);
        if (null !== Tp) {
          const pp = this.renderFrame;
          this.guard((() => {
            (0, zz.b)().turnDamageIndicators(pp.cameraHeading), (0, zz.b)().turnSoundCues(pp.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Tp)
          })), this.round(this.renderers, (op => {
            op.onAfterRender(Tp, pp)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Tp)
        } catch (Op) {
          this.bl(Op)
        }
        this.showZoom(), this.items.flush(this.bl), this.writePromptWatch(), this.writeCustomButtons();
        const zp = this.ticks;
        this.ticks = 0, (0, bz.g)(zp, pp, Tp, this.bl)
      }
      entityRemoved(pp) {
        this.live.despawned(pp), this.entityInfo.removed(pp)
      }
      ackEventOverflow() {
        const pp = this.api.apiView,
          op = Cp.u.eventOverflowGen(pp, 0),
          gp = op - this.overflowGen >>> 0;
        if (0 === gp && !this.resyncOwed) return;
        this.overflowGen = op;
        const Zp = Cp.u.eventOverflowMask(pp, 0),
          Tp = this.cmd;
        0 === Zp || null === Tp || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Cp.oe)(Tp, 0, Zp);
        const zp = this.options.onEventOverflow;
        0 !== gp && zp && this.guard((() => {
          zp(Zp, gp)
        }))
      }
      gameCall(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        if (pp === Cp.gc.Director) try {
          return this.scriptedCamera.call(op, gp, Zp, Tp, zp, Op)
        } catch (Bp) {
          return this.bl(Bp), Cp.mb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return pp === Cp.gc.AltVeto ? Cp.m.Allow : 0;
        try {
          return this.callGames(pp, op, gp, Zp, Tp, zp, Op, Dp)
        } catch (Bp) {
          throw (0, qp.i)(Bp) && (this.fault = Bp), Bp
        }
      }
      takeFault() {
        const pp = this.fault;
        return this.fault = void 0, pp
      }
      callGames(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: ap
        } = this.options, Bp = String(this.boundId);
        switch (pp) {
          case Cp.gc.AltVeto:
          case Cp.gc.AltAction: {
            const Dp = 0 !== Op,
              [Ip, lp, bp] = Dp ? [op, gp, Zp] : [void 0, void 0, void 0],
              jp = Dp ? ap.nameOfId(Tp) : "Air",
              qp = tz(zp);
            if (pp === Cp.gc.AltAction) return this.first((pp => {
              var op;
              return null === (op = pp.onPlayerAltAction) || void 0 === op ? void 0 : op.call(pp, Bp, Ip, lp, bp, jp, qp)
            })), 0;
            const ip = this.first((pp => {
              var op;
              return null === (op = pp.onPlayerAttemptAltAction) || void 0 === op ? void 0 : op.call(pp, Bp, Ip, lp, bp, jp, qp)
            }));
            return "preventAction" === ip ? Cp.m.Prevent : "preventPlacement" === ip ? Cp.m.PreventPlacement : Cp.m.Allow
          }
          case Cp.gc.Click: {
            const pp = Dp,
              Ip = 0 !== (pp & Cp.W.Alt),
              lp = 0 !== (pp & Cp.W.HasPos),
              bp = lp ? ap.nameOfId(Tp) : "Air",
              [jp, qp, ip] = lp ? [op, gp, Zp] : [null, null, null],
              Up = tz(zp),
              rp = 0 !== (pp & Cp.W.Up),
              dp = tz(Op);
            if (0 === (pp & Cp.W.AttackOnly) && this.first((pp => {
                var op, gp;
                return rp ? null === (op = pp.onPlayerClickUp) || void 0 === op ? void 0 : op.call(pp, Bp, Ip, jp, qp, ip, bp, Up) : null === (gp = pp.onPlayerClick) || void 0 === gp ? void 0 : gp.call(pp, Bp, Ip, jp, qp, ip, bp, Up)
              })), !rp && !Ip && null !== dp) {
              const pp = this.clientApi.getPositionView(dp),
                op = pp ? [pp[0], pp[1], pp[2]] : [0, 0, 0];
              this.first((pp => {
                var gp;
                return null === (gp = pp.onPlayerAttackEntity) || void 0 === gp ? void 0 : gp.call(pp, Bp, dp, op)
              }))
            }
            return 0
          }
          case Cp.gc.ChangeBlock: {
            const pp = ap.nameOfId(Tp),
              Op = ap.nameOfId(zp);
            return this.first((Tp => {
              var zp;
              return null === (zp = Tp.onPlayerChangeBlock) || void 0 === zp ? void 0 : zp.call(Tp, Bp, op, gp, Zp, pp, Op)
            })), 0
          }
          case Cp.gc.DropItem: {
            const pp = ap.nameOfId(op);
            return this.first((op => {
              var Tp;
              return null === (Tp = op.onPlayerDropItem) || void 0 === Tp ? void 0 : Tp.call(op, Bp, pp, gp, Zp)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${pp}`)), 0
        }
      }
      changeBlockFail(pp, op, gp, Zp, Tp, zp, Op) {
        const Dp = Tp === Cp.Nc ? null : uz.decode(this.api.eventBytes(zp, Math.min(Tp, Op)));
        this.failures.push({
          Zp: [pp, op, gp],
          Tp: Zp,
          zp: Dp
        })
      }
      changeBlockFailEnd() {
        const pp = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (op => {
          var gp;
          null === (gp = op.onChangeBlockFail) || void 0 === gp || gp.call(op, pp)
        })), this.Zl("blockChangeRefused", null), this.Zl("EditBoard", {
          pos: null
        }), this.Zl("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(pp, op, gp, Zp, Tp, zp) {
        pp === Cp.uc.ChestOpened ? this.items.chestOpened(gp, Zp, Tp) : pp !== Cp.uc.Synced && pp !== Cp.uc.ChestClosed && pp !== Cp.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(pp, op, gp, Zp) {
            switch (pp) {
              case Cp.uc.Synced:
                Dp.e.Zl("syncedInvenFromServer");
                break;
              case Cp.uc.ChestOpened:
              case Cp.uc.ChestClosed:
                Dp.e.Zl("chestToggleFromServer", pp === Cp.uc.ChestOpened, !0);
                break;
              case Cp.uc.ChestRefreshed:
                Dp.e.Zl("chestRefreshedFromServer");
                break;
              case Cp.uc.EnchantingTable:
                Dp.e.Zl("enchantingTable", {
                  SO: Zp,
                  position: gp
                });
                break;
              case Cp.uc.HotbarRequest:
                Dp.e.Zl("setSelectedInventorySlotI", op, !0);
                break;
              case Cp.uc.Scrolled:
                Dp.e.Zl("ScrollInventorySlot", op);
                break;
              case Cp.uc.NumberKey:
                Dp.e.Zl("numkeyPressed", op + 1);
                break;
              case Cp.uc.DropRequested:
                Dp.e.Zl("DropInvenItem", 0 !== op);
                break;
              default:
                throw new qp.d(`InventoryEvent of no kind: what ${pp}`)
            }
          }(pp, op, [gp, Zp, Tp], zp)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(pp, op, gp, Zp) {
        this.Zl("shotPlayer", {
          playerId: String(pp),
          damage: op,
          wasCrit: 0 !== Zp,
          distance: gp
        })
      }
      localHurt(pp, op, gp) {
        if (0 === (gp & jp.Wb.Watched)) this.Zl("closeShopOnDamaged", null);
        else if (!(0, Mp.e)()) return;
        this.guard((() => {
          Dp.e.Zl("damagedByOtherPlayer", {
            JT: null,
            direction: Number.isNaN(op) ? null : op,
            Go: pp
          })
        }))
      }
      attackHit(pp, op, gp, Zp, Tp) {
        this.guard((() => {
          Dp.e.Zl("yourAttackHit", {
            Yp: Zp,
            screenPos: this.renderFrame.projectDirectionToScreenPos([pp, op, gp]),
            hitSelf: Tp
          })
        }))
      }
      physicsType(pp) {
        this.localPhysicsType = pp, this.Zl("PlayerPhysicsTypeUpdate", pp)
      }
      vehicleEffect(pp, op, gp, Zp, Tp) {
        this.guard((() => {
          pp === jp.Wd.UPDATE ? (0, np.g)(op, {
            icon: gp,
            level: Zp,
            displayName: null,
            durationMs: Tp
          }) : kp.d.remove(op)
        }))
      }
      zoomChanged(pp) {
        this.zoom = pp, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Zl("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Zl("showBottomMessage", Hz)
      }
      showZoom() {
        const pp = this.scriptedCamera.holdsView();
        !this.zoomUnshown || pp && this.zoomHeld || (this.zoomUnshown = !1, this.Zl("cameraZoomSet", this.zoom)), this.zoomHeld = pp
      }
      gunHit(pp) {
        this.guard((() => {
          const {
            JT: op,
            kT: gp
          } = (0, yz.c)(sz.u, pp);
          Dp.e.Zl("damagedByOtherPlayer", {
            JT: op,
            direction: gp
          })
        }))
      }
      uiEvent(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        this.guard((() => {
          Oz(pp, op, [gp, Zp, Tp], zp, this.items, this.options.tables, (() => uz.decode(this.api.eventBytes(Op, Dp))))
        }))
      }
      writeAltVeto(pp) {
        const op = this.cmd;
        if (!op) return;
        let gp;
        try {
          gp = function(pp, op) {
            const gp = new Set;
            let Zp = !1;
            for (const Tp of pp)
              if (Tp.onPlayerAttemptAltAction) {
                if (Zp = !0, !Tp.altVetoBlocks) return {
                  mode: Cp.Td.All,
                  roots: []
                };
                for (const pp of Tp.altVetoBlocks) gp.add(op.getMetaInfo(pp).rootId)
              } return Zp ? gp.size > Cp.Hc ? {
              mode: Cp.Td.All,
              roots: []
            } : {
              mode: Cp.Td.Filter,
              roots: [...gp]
            } : {
              mode: Cp.Td.Off,
              roots: []
            }
          }(pp, this.options.tables)
        } catch (Tp) {
          this.onError(Tp), gp = {
            mode: Cp.Td.All,
            roots: []
          }
        }
        if (gp.mode === Cp.Td.Off && !this.vetoSet) return;
        const Zp = new Uint8Array(new Uint32Array(gp.roots).buffer);
        (0, Cp.Jf)(op, 0, gp.mode, gp.roots.length, Zp) ? this.vetoSet = gp.mode !== Cp.Td.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(pp) {
        const op = this.cmd;
        if (!op) return;
        const gp = function(pp) {
          let op = 0;
          for (const gp of pp) gp.onPlayerAltAction && (op |= 1 << Cp.gc.AltAction), (gp.onPlayerClick || gp.onPlayerClickUp || gp.onPlayerAttackEntity) && (op |= 1 << Cp.gc.Click), gp.onPlayerChangeBlock && (op |= 1 << Cp.gc.ChangeBlock), gp.onPlayerDropItem && (op |= 1 << Cp.gc.DropItem);
          return op
        }(pp);
        (0 !== gp || this.hooksSet) && ((0, Cp.Wf)(op, 0, gp) ? this.hooksSet = 0 !== gp : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const pp = this.cmd;
        pp && !this.stopped() && this.customButtons.write(pp)
      }
      writePromptWatch() {
        const pp = this.cmd,
          op = this.promptWatch;
        op !== this.promptWatchSent && pp && !this.stopped() && (0, Cp.qg)(pp, 0, Ez[op]) && (this.promptWatchSent = op)
      }
      writePublicLobby(pp) {
        const op = this.cmd;
        op && pp !== this.writtenPublicLobby && ((0, Cp.hg)(op, 0, pp ? 1 : 0) ? this.writtenPublicLobby = pp : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(pp) {
        const op = this.cmd;
        op && ((0, Cp.Yf)(op, 0, null === pp ? 0 : 1, null === pp ? xz : Yz.encode(pp)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(pp) {
        const op = this.generation;
        for (const Zp of this.owners) {
          if (op !== this.generation) break;
          try {
            const op = pp(Zp);
            if (void 0 !== op) return op
          } catch (gp) {
            this.bl(gp)
          }
        }
      }
      Zl(pp, op) {
        this.guard((() => {
          Dp.e.Zl(pp, op)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (pp) {
          this.bl(pp)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (pp) {
          this.bl(pp)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = sp.l.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const pp = this.owners;
        let op;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Zp) {
          op = Zp
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Zp) {
          op ??= Zp
        }
        this.round(pp, fz, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Zp) {
          op ??= Zp
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Zp) {
          op ??= Zp
        }
        const gp = this.options.onSessionEnd;
        if (gp) try {
          gp()
        } catch (Zp) {
          this.onError(Zp)
        }
        void 0 !== op && this.bl(op)
      }
      round(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = this.generation;
        for (const zp of pp) {
          if (Zp !== this.generation) break;
          try {
            op(zp)
          } catch (Tp) {
            gp ? this.onError(Tp) : this.bl(Tp)
          }
        }
      }
      guard(pp) {
        try {
          pp()
        } catch (op) {
          this.bl(op)
        }
      }
    }

    function tz(pp) {
      return pp === Cp.Qc ? null : String(pp)
    }

    function ez(pp) {
      pp.Ll(jp.Pd)
    }

    function fz(pp) {
      var op;
      null === (op = pp.onClose) || void 0 === op || op.call(pp)
    }

    function Kz(pp, op) {
      pp.watch((() => {
        const gp = function(pp) {
          const op = [],
            gp = Math.min(jz, pp.length);
          for (let Tp = 0; Tp < gp; Tp++) {
            var Zp;
            const gp = null === (Zp = pp.slot(Tp)) || void 0 === Zp ? void 0 : Zp.typeObj,
              zp = gp ? (0, lz.gunTypeOf)(gp.id) : void 0;
            void 0 !== zp && op.push(iZ[zp])
          }
          return op
        }(pp);
        gp.length > 0 && (op.preload(gp.flatMap((pp => nZ(pp)))), op.preload(nZ(UZ)))
      }))
    }
    const Nz = "lavaEnter",
      pO = "lavaExit",
      oO = [Nz, pO];
    const gO = [...oO, ...RZ.g];
    var ZO = gp(37639),
      TO = gp(7501),
      zO = gp(12324),
      OO = gp(37658);

    function DO(pp) {
      const op = (0, ZO.countDecodesAs)(new TO.Howl({
          src: [...(0, zO.u)(pp).src],
          pool: 15,
          preload: !1
        }), "sound"),
        gp = op.load.bind(op);
      return op.load = () => (op._preload = !0, (0, OO.g)(pp), gp()), op
    }

    function aO(pp, op, gp) {
      const Zp = pp.listener;
      if (Zp.positionX) BO(Zp.positionX, op, gp, 0), BO(Zp.positionY, op, gp, 1), BO(Zp.positionZ, op, gp, 2), BO(Zp.forwardX, op, gp, 3), BO(Zp.forwardY, op, gp, 4), BO(Zp.forwardZ, op, gp, 5), BO(Zp.upX, op, gp, 6), BO(Zp.upY, op, gp, 7), BO(Zp.upZ, op, gp, 8);
      else {
        let pp = !1;
        for (let Zp = 0; Zp < 9; Zp++) pp ||= op[Zp] !== gp[Zp];
        pp && (Zp.setPosition(op[0], op[1], op[2]), Zp.setOrientation(op[3], op[4], op[5], op[6], op[7], op[8]), gp.set(op))
      }
    }

    function BO(pp, op, gp, Zp) {
      op[Zp] !== gp[Zp] && (pp.value = op[Zp], gp[Zp] = op[Zp])
    }
    class IO {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(pp) {
        this.pose.set(pp);
        const op = TO.Howler.ctx;
        return !!op && (op !== this.watchedCtx && (this.watchedCtx = op, this.written.fill(Number.NaN), op.addEventListener("statechange", (() => {
          "running" === op.state && aO(op, this.pose, this.written)
        }))), "running" === op.state && aO(op, pp, this.written), !0)
      }
      muffle(pp) {
        (0, lZ.h)(pp)
      }
      muffleSound(pp, op, gp) {
        (0, IZ.e)(pp, op, gp)
      }
    }
    var lO = gp(41344);
    class bO {
      constructor(pp) {
        this.screen = pp, this.hidesHud = !1
      }
      show(pp, op) {
        this.screen.setFade(pp.colour, pp.alpha), this.screen.setLetterbox(!0 === op.letterbox, pp.alpha < 1), this.setHudHidden(!0 === op.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(pp) {
        this.hidesHud !== pp && (this.hidesHud = pp, Ng.b.set({
          isUiHiddenByCamera: pp
        }))
      }
    }
    let jO = null,
      qO = null;

    function CO() {
      return null === jO && (jO = document.createElement("div"), jO.className = "WasmCameraLayer", jO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(jO)), jO
    }

    function iO() {
      return qO ??= new bO(new lO.g(CO)), qO
    }

    function UO() {
      var pp;
      null === (pp = qO) || void 0 === pp || pp.clear(), rO(null)
    }

    function rO(pp) {
      Ng.b.get("scriptedCameraFacing") !== pp && Ng.b.set({
        scriptedCameraFacing: pp
      })
    }
    var dO = gp(12488),
      VO = gp(12404),
      vO = gp(42964),
      SO = gp(43269),
      RO = gp(6047);
    const FO = Object.entries(Cp.dc).reduce(((pp, op) => {
      let [gp, Zp] = op;
      return pp[Zp] = gp, pp
    }), []);

    function AO(pp, op) {
      var gp;
      return 0 !== ((null !== (gp = pp.itemFlags[op]) && void 0 !== gp ? gp : 0) & Cp.yc.Stackable)
    }
    const yO = /^(0|[1-9][0-9]*)$/,
      sO = {
        displayName: (pp, op) => (0, lz.displayNameOf)(op),
        description: (pp, op) => (0, lz.descriptionOf)(op),
        type: (pp, op) => (0, lz.itemTypeOf)(op),
        clipSize: (pp, op) => (0, lz.clipSizeOf)(op),
        armourReduction: (pp, op) => (0, lz.armourReductionOf)(op),
        dashImpulse: (pp, op) => (0, lz.dashImpulseOf)(op),
        scopeType: (pp, op) => (0, lz.scopeTypeOf)(op),
        stackable: AO,
        harvestType: (pp, op) => FO[pp.blockHarvestTypes[op]],
        harvestLevel: (pp, op) => {
          const gp = pp.blockHarvestLevels[op];
          return gp === Cp.Dc ? void 0 : gp
        },
        harvests: (pp, op) => {
          var gp;
          const Zp = null !== (gp = pp.itemHarvests[op]) && void 0 !== gp ? gp : 0;
          return 0 !== Zp ? FO[Zp] : void 0 === (0, lz.harvestsNullLevelOf)(op) ? void 0 : null
        },
        level: (pp, op) => {
          var gp, Zp;
          const Tp = null !== (gp = pp.itemLevels[op]) && void 0 !== gp ? gp : Cp.Dc;
          return Tp !== Cp.Dc ? Tp : null !== (Zp = (0, lz.harvestsNullLevelOf)(op)) && void 0 !== Zp ? Zp : void 0
        }
      };

    function JO(pp, op, gp) {
      return kO(new Uint8Array(Math.floor(pp.length / op)), pp, op, gp)
    }

    function LO(pp, op, gp) {
      return kO(new Uint16Array(Math.floor(pp.length / op)), pp, op, gp)
    }

    function kO(pp, op, gp, Zp) {
      const Tp = new DataView(op.buffer, op.byteOffset, op.byteLength);
      for (let zp = 0; zp < pp.length; zp++) pp[zp] = Zp(Tp, zp * gp);
      return pp
    }
    class MO {
      constructor(pp, op) {
        this.options = op, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = pp => {
          const op = this.idOf(pp);
          if (void 0 === op) throw new Error(`No item is named ${pp}, an item's root`);
          return op
        };
        const gp = op => {
            const gp = op();
            return new Uint8Array(pp.memory().buffer, pp.scratch(), gp).slice()
          },
          Zp = (new TextDecoder).decode(gp((() => pp.queries.itemNames()))).split("\n"),
          Tp = gp((() => pp.queries.blockProps())),
          zp = gp((() => pp.queries.itemProps()));
        this.props = {
          blockFlags: JO(Tp, Cp.C.BYTES, Cp.C.flags),
          blockHarvestTypes: JO(Tp, Cp.C.BYTES, Cp.C.harvestType),
          blockHarvestLevels: JO(Tp, Cp.C.BYTES, Cp.C.harvestLevel),
          blockAttachedTops: LO(Tp, Cp.C.BYTES, Cp.C.attachedTop),
          itemFlags: JO(zp, Cp.zc.BYTES, Cp.zc.flags),
          itemHarvests: JO(zp, Cp.zc.BYTES, Cp.zc.harvests),
          itemLevels: JO(zp, Cp.zc.BYTES, Cp.zc.level)
        }, (0, RO.k)(Object.freeze(Zp)), (0, SO.g)()
      }
      idOf(pp) {
        if ("number" === typeof pp) return void 0 === (0, RO.f)(pp) ? void 0 : pp;
        const op = (0, RO.d)(pp);
        return void 0 === op && yO.test(pp) ? void 0 === (0, RO.f)(+pp) ? void 0 : +pp : op
      }
      getMetaInfo(pp) {
        if (!pp || pp === dO.c) return dO.g;
        const op = this.idOf(pp);
        if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
        return this.metaOf(op)
      }
      blockRootId(pp) {
        return 0 !== pp && void 0 !== (0, RO.f)(pp) ? this.metaOf(pp).rootId : pp
      }
      metaOf(pp) {
        return this.metas[pp] ??= (0, VO.j)((0, RO.f)(pp), pp, this.rootIdOf, (0, lz.rootMetaDescOf)(pp))
      }
      getItemId(pp) {
        if (!pp || pp === dO.c) return 0;
        const op = this.idOf(pp);
        if (void 0 === op) throw new Error(`Invalid block name. You sent ${pp}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return op
      }
      getItemName(pp) {
        if (!pp || pp === dO.c) return dO.c;
        const op = this.idOf(pp);
        if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
        return (0, RO.f)(op)
      }
      blockNameToBlockId(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (pp === dO.c) return 0;
        let gp = this.idOf(pp);
        if (void 0 === gp || !this.isBlockId(gp)) {
          const op = pp.indexOf("|"),
            Zp = op > 0 ? (0, RO.d)(pp.slice(0, op)) : void 0;
          gp = void 0 !== Zp && this.isBlockId(Zp) && (0, lz.rootMetaDescOf)(Zp) === pp ? Zp : void 0
        }
        if (void 0 !== gp) return gp;
        if (!op) throw new Error(`Invalid block name. You sent ${pp}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(pp) {
        return pp > 0 && pp < this.props.blockFlags.length
      }
      nameOfId(pp) {
        return 0 !== pp && (0, RO.f)(pp) || dO.c
      }
      itemType(pp) {
        const op = pp ? this.idOf(pp) : void 0;
        if (!op) return null;
        let gp = this.types.get(op);
        return void 0 === gp && (gp = Object.freeze({
          id: op,
          name: (0, RO.f)(op),
          meta: this.getMetaInfo(op),
          stackable: AO(this.props, op),
          type: (0, lz.itemTypeNameOf)(op),
          clipSize: (0, lz.clipSizeOf)(op),
          scopeType: (0, lz.scopeTypeOf)(op),
          showsAimingUi: (0, lz.showsAimingUi)(op)
        }), this.types.set(op, gp)), gp
      }
      getItemStat(pp, op) {
        if (vO.d.has(op)) {
          const gp = "minChargeStateToUse" === op ? this.getMetaInfo(pp).rootName : this.getItemName(pp),
            Zp = this.options.get((0, vO.e)(gp, op));
          if (null !== Zp && void 0 !== Zp) return Zp
        }
        return this.defaultStat(pp, op, this.statOf(op))
      }
      getDisplayName(pp) {
        return this.getItemStat(pp, "displayName")
      }
      getDefaultItemStat(pp, op) {
        return this.defaultStat(pp, op, this.statOf(op))
      }
      statOf(pp) {
        const op = sO[pp];
        return void 0 === op && function(pp, op) {
          throw new Error(`ClientApi.${pp} is not available yet in the wasm client (${op})`)
        }(`getItemStat("${pp}")`, `a table of the stat: the wasm client answers ${Object.keys(sO).join(", ")}`), op
      }
      defaultStat(pp, op, gp) {
        const Zp = this.idOf(pp),
          Tp = void 0 === Zp ? void 0 : gp(this.props, Zp);
        return null !== Tp && void 0 !== Tp || "displayName" !== op ? Tp : this.getItemName(pp)
      }
      getClientOption(pp) {
        return this.options.get(pp)
      }
      getGunStats(pp) {
        return this.getClientOption(`${pp}GunStats`)
      }
      watchClientOption(pp, op) {
        return this.options.subscribe(pp, op)
      }
      isSolidBlockId(pp) {
        var op;
        return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Solid)
      }
      isStackableId(pp) {
        return AO(this.props, pp)
      }
      isFluidBlockId(pp) {
        var op;
        return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Fluid)
      }
      canPlaceOverBlockId(pp) {
        var op;
        return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.PlaceOver)
      }
      attachedTopOf(pp) {
        var op;
        return null !== (op = this.props.blockAttachedTops[pp]) && void 0 !== op ? op : 0
      }
      isDroplessBlockId(pp) {
        return (0, lz.dropsNothing)(pp)
      }
    }

    function nO(pp, op) {
      const gp = new Map;
      return (Zp, Tp) => {
        const zp = op.idOf(Zp),
          Op = void 0 === zp ? null : (Zp => {
            let Tp = gp.get(Zp);
            if (void 0 === Tp) {
              const zp = pp.queries.salvageRecipe(Zp),
                Op = new DataView(pp.memory().buffer, pp.scratch(), zp),
                Dp = [];
              for (let pp = 0; pp + Cp.Jd.BYTES <= zp; pp += Cp.Jd.BYTES) Dp.push(Object.freeze({
                item: op.nameOfId(Cp.Jd.item(Op, pp)),
                amt: Cp.Jd.amount(Op, pp)
              }));
              Tp = 0 === Dp.length ? null : Object.freeze(Dp), gp.set(Zp, Tp)
            }
            return Tp
          })(zp);
        if (null === Op || void 0 === Tp) return Op;
        const Dp = Tp <= 0 ? 1 : Tp;
        return Op.map((pp => {
          let {
            item: op,
            amt: gp
          } = pp;
          return {
            item: op,
            amt: gp * Dp
          }
        }))
      }
    }
    var XO = gp(40889),
      mO = gp(38154),
      WO = gp(38556),
      cO = gp(11990),
      GO = gp(41261),
      wO = gp(41886),
      PO = gp(54222);
    const HO = -1,
      uO = new Uint8Array(0),
      YO = new TextEncoder;

    function xO(pp) {
      if (null === pp) return null;
      const op = YO.encode(pp);
      return op.byteLength < jp.Zc ? op : op.subarray(0, jp.Zc - 1)
    }
    class QO {
      constructor(pp) {
        this.deps = pp, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = HO, this.keyframesSettled = !1, this.reloadFrom = HO
      }
      reloadKeyframes() {
        var pp, op;
        this.keyframesVersion = HO, this.reloadFrom = null !== (pp = null === (op = this.view()) || void 0 === op ? void 0 : op.version) && void 0 !== pp ? pp : HO
      }
      setPlayback(pp) {
        const op = 1 === this.deps.core.Fpp(pp);
        return op && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = HO, this.reloadFrom = HO), op
      }
      async open(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Zp = await this.deps.replay.open(pp, op, gp);
        return "opening" === Zp && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Zp
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(pp)), op)
      }
      setSpeed(pp) {
        this.deps.replay.setSpeed(pp)
      }
      setCameraMode(pp) {
        this.deps.replay.setCameraMode(PO.e.indexOf(pp))
      }
      view() {
        var pp;
        const op = Cp.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === op) return this.lastView = null, null;
        const gp = new DataView(this.deps.buffer(), op, Cp.Dd.BYTES),
          Zp = Cp.Dd.version(gp, 0),
          Tp = this.lastView;
        if (null !== Tp && Tp.version === Zp) return Tp;
        const zp = Cp.Dd.markIn(gp, 0),
          Op = {
            version: Zp,
            state: Cp.Dd.state(gp, 0),
            cameraMode: null !== (pp = PO.e[Cp.Dd.cameraMode(gp, 0)]) && void 0 !== pp ? pp : "recording",
            Ll: Cp.Dd.Ll(gp, 0),
            totalTicks: Cp.Dd.totalTicks(gp, 0),
            speed: Cp.Dd.speed(gp, 0),
            mark: zp === Cp.Ad ? null : {
              inTick: zp,
              outTick: Cp.Dd.markOut(gp, 0)
            },
            editVersion: Cp.Dd.editVersion(gp, 0)
          };
        return this.lastView = Op, Op
      }
      keyframes() {
        const pp = this.view();
        if (null === pp) return [];
        pp.version !== this.reloadFrom && (this.reloadFrom = HO);
        const op = this.reloadFrom === HO && pp.state !== jp.Bd.Cropping && pp.state !== jp.Bd.None,
          gp = op ? pp.editVersion : pp.version;
        if (gp === this.keyframesVersion && op === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Zp
        } = this.deps, Tp = Zp.Opp(), zp = Zp.nb(), Op = [];
        if (0 !== zp && Tp > 0) {
          const pp = new DataView(this.deps.buffer(), zp, Tp * jp.Oc);
          for (let op = 0; op < Tp; op++) {
            const gp = op * jp.Oc,
              Zp = op => pp.getFloat64(gp + op, !0);
            Op.push({
              Ll: pp.getUint32(gp + jp.Vc, !0),
              position: [Zp(jp.Rc), Zp(jp.Rc + 8), Zp(jp.Rc + 16)],
              direction: [Zp(jp.Pc), Zp(jp.Pc + 8), Zp(jp.Pc + 16)],
              easing: [Zp(jp.Qc), Zp(jp.Qc + 8), Zp(jp.Qc + 16), Zp(jp.Qc + 24)]
            })
          }
        }
        return this.keyframesVersion = gp, this.keyframesSettled = op, this.lastKeyframes = Op, Op
      }
      addKeyframe() {
        const pp = this.deps.apiView(),
          op = [Cp.u.eye(pp, 0, 0), Cp.u.eye(pp, 0, 1), Cp.u.eye(pp, 0, 2)];
        return this.deps.replay.addKeyframe(op, function(pp, op) {
          const gp = Math.cos(op);
          return [gp * Math.sin(pp), -Math.sin(op), gp * Math.cos(pp)]
        }(Cp.u.heading(pp, 0), Cp.u.pitch(pp, 0)))
      }
      setKeyframe(pp) {
        return this.deps.replay.setKeyframe(pp.Ll, Float64Array.from([...pp.position, ...pp.direction, ...pp.easing]))
      }
      moveKeyframe(pp, op) {
        return this.deps.replay.moveKeyframe(pp, op)
      }
      deleteKeyframes(pp, op) {
        return this.deps.replay.deleteKeyframes(pp, op)
      }
      setMark(pp) {
        var op, gp;
        return this.deps.replay.setMark(null !== (op = null === pp || void 0 === pp ? void 0 : pp.inTick) && void 0 !== op ? op : -1, null !== (gp = null === pp || void 0 === pp ? void 0 : pp.outTick) && void 0 !== gp ? gp : -1)
      }
      crop(pp, op) {
        const gp = this.deps.replay.crop(pp, op);
        return gp && this.reloadKeyframes(), gp
      }
      save(pp) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(pp)
      }
      recorderControl(pp) {
        this.deps.recorder.control(pp)
      }
      recorderPrefs(pp, op) {
        this.deps.recorder.prefs(pp, op)
      }
      recorderOption(pp, op) {
        const gp = this.deps.cmd();
        return null !== gp && (0, Cp.rf)(gp, 0, pp, null === op ? uO : YO.encode(op))
      }
      recordFlyingText(pp, op, gp, Zp) {
        const Tp = this.deps.cmd(),
          zp = Math.max(0, Math.min(4294967295, Math.round(Zp)));
        return null !== Tp && (0, Cp.lf)(Tp, 0, op, gp, zp, YO.encode(pp))
      }
      recordPlayerKilled(pp, op, gp, Zp) {
        const Tp = this.deps.cmd();
        return null !== Tp && (0, Cp.uf)(Tp, 0, pp, op, Math.max(0, gp), YO.encode(Zp))
      }
      recordKillfeed(pp, op, gp) {
        var Zp, Tp;
        const zp = this.deps.cmd(),
          Op = function(pp) {
            const op = pp.reduce(((pp, op) => {
                var gp;
                return pp + gz.xb + (null !== (gp = null === op || void 0 === op ? void 0 : op.byteLength) && void 0 !== gp ? gp : 0)
              }), 0),
              gp = new Uint8Array(op),
              Zp = new DataView(gp.buffer);
            let Tp = 0;
            for (const Op of pp) {
              var zp;
              Zp.setUint16(Tp, null !== (zp = null === Op || void 0 === Op ? void 0 : Op.byteLength) && void 0 !== zp ? zp : jp.Zc, !0), Tp += gz.xb, null !== Op && (gp.set(Op, Tp), Tp += Op.byteLength)
            }
            return gp
          }([xO(pp.name), xO(pp.colour), xO(op.name), xO(op.colour), xO(gp)]);
        return null !== zp && (0, Cp.of)(zp, 0, null !== (Zp = pp.id) && void 0 !== Zp ? Zp : Cp.Sc, null !== (Tp = op.id) && void 0 !== Tp ? Tp : Cp.Sc, Op)
      }
      recorderSession(pp, op) {
        this.deps.recorder.session({
          session: op,
          lobbyType: pp.lobbyType,
          game: pp.gameNameWithVariation,
          lobby: pp.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.gpp()
      }
      filePartDone(pp, op) {
        this.deps.recorder.filePartDone(pp, op)
      }
      fileDone(pp) {
        this.deps.recorder.fileDone(pp)
      }
    }
    const EO = -2147483648;
    class hO {
      constructor(pp) {
        var op;
        this.deps = pp, this.state = Iz.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (op = pp.now) && void 0 !== op ? op : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var pp, op, gp;
        return null === (pp = null === (op = (gp = this.deps).live) || void 0 === op ? void 0 : op.call(gp)) || void 0 === pp || pp
      }
      activated(pp) {
        var op, gp;
        this.live && (this.viewerShown(!0 === (null === (op = (gp = this.deps).viewerOpen) || void 0 === op ? void 0 : op.call(gp))), this.deps.client.recorderSession(pp, (0, PO.h)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var pp, op;
        this.live && (this.state.recording || !0 !== (null === (pp = (op = this.deps).viewerOpen) || void 0 === pp ? void 0 : pp.call(op))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(jp.md.ToggleRecording)) : this.deps.notify(cO.c.appCantSave) : this.deps.notify(cO.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jp.md.SaveClip) : this.deps.notify(cO.c.appCantSave) : this.deps.notify(cO.c.clippingNotOn)
      }
      viewerShown(pp) {
        this.live && this.deps.client.recorderControl(pp ? jp.md.ViewerOpened : jp.md.ViewerClosed)
      }
      setPrefs(pp, op) {
        if (this.live) {
          const gp = pp && this.deps.canDownload();
          gp && this.releaseOptions(), this.deps.client.recorderPrefs(gp, op)
        }
      }
      setAllOptions(pp) {
        var op;
        this.live && (null === (op = this.heldOptions) || void 0 === op || op.clear(), pp.forEach(((pp, op) => {
          this.sendOption(op, pp)
        })))
      }
      setOption(pp, op) {
        this.live && (this.heldOptions ? this.heldOptions.set(pp, op) : this.sendOption(pp, op))
      }
      releaseOptions() {
        const pp = this.heldOptions;
        if (pp) {
          this.heldOptions = null;
          for (const [op, gp] of pp) this.sendOption(op, gp)
        }
      }
      sendOption(pp, op) {
        var gp;
        this.deps.client.recorderOption(pp, void 0 === op || null === op ? null : null !== (gp = JSON.stringify(op)) && void 0 !== gp ? gp : null)
      }
      recordFlyingText(pp, op, gp, Zp) {
        this.live && this.deps.client.recordFlyingText(pp, op, gp, Zp)
      }
      recordPlayerKilled(pp, op, gp, Zp) {
        this.live && this.deps.client.recordPlayerKilled(pp, op, gp, Zp)
      }
      recordKillfeed(pp, op, gp) {
        this.live && this.deps.client.recordKillfeed(pp, op, gp)
      }
      Ll() {
        let pp = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, pp = {
            ...pp,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const op = Math.floor((this.now() - this.recordingSince) / 1e3);
          op !== pp.seconds && (pp = {
            ...pp,
            seconds: op
          })
        }
        this.set(pp)
      }
      onEvent(pp) {
        var op, gp;
        const {
          notify: Zp
        } = this.deps, Tp = cO.c;
        switch (pp.what) {
          case jp.ld.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Zp(Tp.recordingStarted);
            break;
          case jp.ld.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Zp(Tp.recordingStopped), this.saveState(jp.td.Recording, "saving");
            break;
          case jp.ld.RecordingDiscarded:
            this.stopRecording(), Zp(Tp.recordingDiscarded);
            break;
          case jp.ld.RecordingTurnedOff:
            this.stopRecording(), Zp(Tp.recordingTurnedOff);
            break;
          case jp.ld.LimitReached:
            this.deps.canDownload() && Zp(Tp.limitReached);
            break;
          case jp.ld.ClipSaved:
            this.saveState(jp.td.Clip, "saving");
            break;
          case jp.ld.ClipEmpty:
            Zp(Tp.clipEmpty);
            break;
          case jp.ld.ClippingNotOn:
            Zp(Tp.clippingNotOn);
            break;
          case jp.ld.Disallowed:
            Zp(Tp.disallowed);
            break;
          case jp.ld.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case jp.ld.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case jp.ld.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case jp.ld.SaveBusy:
            null === (op = (gp = this.deps).onSaveState) || void 0 === op || op.call(gp, pp.kind, "busy"), Zp(Tp.saveBusy);
            break;
          case jp.ld.CloseViewerFirst:
            Zp(Tp.closeViewerFirst)
        }
      }
      fileReady(pp, op) {
        if (!this.deps.canDownload()) return this.saveState(pp, "failed"), void this.deps.notify(cO.c.appCantSave);
        this.deps.download(op), this.saveState(pp, "done"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipSaved : cO.c.recordingSaved)
      }
      failed(pp) {
        this.saveState(pp, "failed"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipFailed : cO.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Iz.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(pp, op) {
        var gp, Zp;
        null === (gp = (Zp = this.deps).onSaveState) || void 0 === gp || gp.call(Zp, pp, op)
      }
      set(pp) {
        pp !== this.state && (this.state = pp, this.deps.onState(pp))
      }
    }
    const tO = new TextDecoder;

    function eO(pp, op, gp, Zp) {
      const Tp = [];
      for (let zp = 0; zp < Zp; zp++) {
        if (op + gz.xb > gp) return null;
        const Zp = pp.getUint16(op, !0);
        if (op += gz.xb, Zp !== jp.Zc) {
          if (op + Zp > gp) return null;
          Tp.push(tO.decode(new Uint8Array(pp.buffer, pp.byteOffset + op, Zp))), op += Zp
        } else Tp.push(null)
      }
      return op === gp ? Tp : null
    }

    function fO(pp, op) {
      let gp = new DataView(new ArrayBuffer(0)),
        Zp = !0;
      const Tp = {
        replayFailed: (op, gp, Zp) => {
          pp.replayFailed({
            reason: op,
            code: gp,
            version: Zp
          })
        },
        replayOption: (op, Tp, zp, Op) => {
          const Dp = function(pp, op, gp, Zp) {
            switch (op) {
              case jp.ud.Cleared:
                return 0 === Zp ? null : void 0;
              case jp.ud.Text:
                return tO.decode(new Uint8Array(pp.buffer, pp.byteOffset + gp, Zp));
              case jp.ud.Int:
                return Zp === Int32Array.BYTES_PER_ELEMENT ? pp.getInt32(gp, !0) : void 0;
              case jp.ud.Double:
                return Zp === Float64Array.BYTES_PER_ELEMENT ? pp.getFloat64(gp, !0) : void 0;
              default:
                return
            }
          }(gp, Tp, zp, Op);
          void 0 !== Dp ? pp.replayOption({
            key: op,
            value: Dp
          }) : Zp = !1
        },
        replayUiEvent: (op, Tp, zp, Op, Dp, ap) => {
          const Bp = function(pp, op, gp, Zp, Tp, zp, Op) {
            const Dp = zp + Op;
            switch (op) {
              case jp.yd.FlyingText: {
                const Op = eO(pp, zp, Dp, 1);
                return null !== Op && null !== Op[0] ? {
                  what: op,
                  Xp: gp,
                  np: Zp,
                  angle: Tp,
                  contentJson: Op[0]
                } : null
              }
              case jp.yd.PlayerKilled: {
                const Zp = eO(pp, zp, Dp, 3);
                return Zp ? {
                  what: op,
                  killstreak: gp,
                  dead: Zp[0],
                  killer: Zp[1],
                  withItem: Zp[2]
                } : null
              }
              case jp.yd.Killfeed: {
                const gp = eO(pp, zp, Dp, 7);
                return gp ? {
                  what: op,
                  killerId: gp[0],
                  killerName: gp[1],
                  killerColour: gp[2],
                  victimId: gp[3],
                  victimName: gp[4],
                  victimColour: gp[5],
                  withItem: gp[6]
                } : null
              }
              default:
                return null
            }
          }(gp, op, Tp, zp, Op, Dp, ap);
          null !== Bp ? pp.replayUiEvent(Bp) : Zp = !1
        },
        replayFilePart: (gp, Tp, zp, Op) => {
          const Dp = op();
          zp + Op > Dp.byteLength ? Zp = !1 : pp.filePart(gp, Tp, new Uint8Array(Dp, zp, Op).slice())
        },
        replayFileReady: (op, gp, Zp, Tp) => {
          pp.fileReady({
            save: op,
            kind: gp,
            parts: Zp,
            bytes: Tp
          })
        },
        recorderEvent: (op, gp, Zp) => {
          pp.recorderEvent({
            what: op,
            kind: gp,
            save: Zp
          })
        },
        replayOpened: (op, Zp, Tp) => {
          pp.replayOpened(tO.decode(new Uint8Array(gp.buffer, gp.byteOffset + Zp, Tp)))
        }
      };
      return (pp, op, zp, Op) => !(pp < jp.ab.ReplayFailed || pp > jp.ab.RecorderEvent) && (gp = op, Zp = !0, (0, Cp._d)(pp, op, zp, Op, Tp) && Zp)
    }

    function KO(pp) {
      let op = null;
      const gp = fO(pp, (() => {
        if (null === op) throw new Error("a recorder event read outside recorderEventReader's call");
        return op.buffer
      }));
      return (pp, Zp) => {
        op = Zp;
        try {
          ! function(pp, op) {
            const gp = pp.slice(),
              Zp = new DataView(gp.buffer);
            for (let Tp = 0; Tp < gp.byteLength;) {
              if (Tp + jp.Z > gp.byteLength) throw new Error(`the recorder module's events end mid-head at ${Tp}`);
              const pp = Zp.getUint32(Tp, !0),
                zp = 65535 & pp,
                Op = pp >>> 16,
                Dp = Tp + jp.Z;
              if (Dp + Op > gp.byteLength || !op(zp, Zp, Dp, Op)) throw new Error(`the recorder module wrote a malformed event ${zp} (${Op} bytes) at ${Tp}`);
              Tp = Dp + (0, jp.Fe)(Op)
            }
          }(pp, gp)
        } finally {
          op = null
        }
      }
    }
    class NO {
      constructor(pp, op) {
        this.acks = pp, this.handlers = op, this.parts = new Map
      }
      onPart(pp, op, gp) {
        let Zp = this.parts.get(pp);
        Zp || (Zp = [], this.parts.set(pp, Zp)), Zp[op] = gp, this.acks.filePartDone(pp, op)
      }
      onReady(pp) {
        var op;
        const gp = null !== (op = this.parts.get(pp.save)) && void 0 !== op ? op : [];
        this.parts.delete(pp.save);
        const Zp = function(pp, op, gp) {
          if (pp.length !== op) return null;
          let Zp = 0;
          for (let Op = 0; Op < op; Op++) {
            if (void 0 === pp[Op]) return null;
            Zp += pp[Op].byteLength
          }
          if (Zp !== gp) return null;
          if (1 === op) return pp[0];
          const Tp = new Uint8Array(gp);
          let zp = 0;
          for (const Op of pp) Tp.set(Op, zp), zp += Op.byteLength;
          return Tp
        }(gp, pp.parts, pp.bytes);
        this.acks.fileDone(pp.save), null === Zp ? this.handlers.fileIncomplete(pp.save, pp.kind) : this.handlers.fileReady(pp.save, pp.kind, Zp)
      }
      onDiscarded(pp) {
        this.parts.delete(pp)
      }
    }

    function pD() {
      return gp.e(83).then((() => gp(65156)))
    }
    class oD {
      constructor(pp) {
        var op;
        this.deps = pp, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: gp
        } = pp;
        this.recorder = new hO({
          client: gp,
          live: () => {
            var pp;
            return !0 !== (null === (pp = this.viewer) || void 0 === pp ? void 0 : pp.inPlayback)
          },
          viewerOpen: pp.viewerOpen,
          notify: pp.notify,
          download: op => {
            var gp;
            null === (gp = pp.download) || void 0 === gp || gp.call(pp, op)
          },
          canDownload: null !== (op = pp.canDownload) && void 0 !== op ? op : () => !0,
          onState: pp.onRecorderState,
          onSaveState: pp.onSaveState
        }), this.parts = new NO(gp, {
          fileReady: (pp, op, gp) => {
            var Zp;
            op === jp.td.Edited ? null === (Zp = this.viewer) || void 0 === Zp || Zp.saveDone(gp) : this.recorder.fileReady(op, gp)
          },
          fileIncomplete: (pp, op) => {
            this.saveFailed(op)
          }
        });
        const Zp = {
          replayFailed: pp => {
            var op;
            null === (op = this.viewer) || void 0 === op || op.onFailed(pp)
          },
          replayOption: op => {
            var gp;
            null === (gp = pp.onReplayOption) || void 0 === gp || gp.call(pp, op)
          },
          replayUiEvent: op => {
            var gp;
            null === (gp = pp.onReplayUiEvent) || void 0 === gp || gp.call(pp, op)
          },
          filePart: (pp, op, gp) => {
            this.parts.onPart(pp, op, gp)
          },
          fileReady: pp => {
            this.parts.onReady(pp)
          },
          replayOpened: op => {
            var gp;
            null === (gp = pp.onReplayOpened) || void 0 === gp || gp.call(pp, op)
          },
          recorderEvent: pp => {
            var op;
            switch (pp.what) {
              case jp.ld.FileDiscarded:
                this.parts.onDiscarded(pp.save);
                break;
              case jp.ld.SaveFailed:
                this.saveFailed(pp.kind);
                break;
              case jp.ld.SaveBusy:
                if (null !== (op = this.viewer) && void 0 !== op && op.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(pp);
                break;
              default:
                this.recorder.onEvent(pp)
            }
          }
        };
        this.sink = function(pp, op) {
          return {
            onReplayEvent: fO(pp, op)
          }
        }(Zp, pp.buffer), this.recorderEvents = KO(Zp)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var pp;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (pp = this.deps.loadViewer) && void 0 !== pp ? pp : pD)().catch((pp => {
          throw this.viewerChunk = null, pp
        })), this.viewerChunk.then((pp => (this.viewer ??= new pp.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var pp, op;
            null === (pp = (op = this.deps).onViewerChange) || void 0 === pp || pp.call(op)
          }
        }), this.viewer))))
      }
      activated(pp) {
        this.recorder.activated(pp)
      }
      afterFrame(pp) {
        try {
          pp > 0 && this.recorder.Ll()
        } finally {
          var op;
          null === (op = this.viewer) || void 0 === op || op.afterFrame()
        }
      }
      end() {
        var pp;
        null === (pp = this.viewer) || void 0 === pp || pp.end()
      }
      saveFailed(pp) {
        var op;
        pp === jp.td.Edited ? null === (op = this.viewer) || void 0 === op || op.saveFailed(!1) : this.recorder.failed(pp)
      }
    }
    var gD = gp(42921),
      ZD = gp(42936),
      TD = gp(7427),
      zD = gp(43105);
    class OD {
      constructor(pp) {
        this.deps = pp, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(pp, op) {
        if (!this.deps.live() || 0 === pp && 0 === op) return;
        const gp = (0, Fg.n)(0, performance.now()),
          Zp = this.deps.dragScale();
        (0, zD.k)((() => {
          (0, Fg.u)(jp.Cb.MouseDown, 0, 0, 0, gp), (0, Fg.u)(jp.Cb.MouseMove, 0, pp * Zp, op * Zp, 0), (0, Fg.u)(jp.Cb.MouseUp, 0, 0, 0, gp)
        }))
      }
      move(pp) {
        var op, gp;
        this.analogue[0] = null !== (op = null === pp || void 0 === pp ? void 0 : pp.x) && void 0 !== op ? op : 0, this.analogue[1] = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.y) && void 0 !== gp ? gp : 0, this.send()
      }
      holdVertical(pp, op) {
        const gp = "freeCamUp" === pp ? Cp.Tb.Up : Cp.Tb.Down;
        this.keys = op ? this.keys | gp : this.keys & ~gp, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const pp = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== pp && !(0, Cp.ue)(pp, 0, this.analogue, this.keys)
      }
    }
    var DD = gp(6319),
      aD = gp(1198),
      BD = gp(988),
      ID = gp(106),
      lD = gp(12030),
      bD = gp(38057),
      jD = gp(11867),
      qD = gp(5657);

    function CD() {
      const pp = Ng.b.get("clientEscMenuOptions"),
        op = (0, aD.r)(pp);
      return {
        mouse: (0, ID.isMobile)() ? op : pp.mouseSensitivity,
        touch: op,
        fovPercent: (0, aD.l)(pp)
      }
    }

    function iD() {
      const pp = (0, lD.e)(),
        op = CD().mouse;
      return op > 0 ? pp / op : 1
    }

    function UD(pp) {
      const op = () => {
        pp.setSoundPrefs(Ng.b.get("soundVolume"), Ng.b.get("soundOnFromAd"))
      };
      let gp = null;
      const Zp = () => {
        const {
          showFog: op,
          enableLighting: Zp,
          fogChunkDistance: Tp,
          chunkFadeIn: zp
        } = Ng.b.get("clientEscMenuOptions"), Op = {
          showFog: op,
          lighting: Zp,
          fogChunks: Tp,
          chunkFade: zp,
          cellLight: (0, DD.h)("cellLight") ? (0, DD.h)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        gp && (0, jp.ve)(gp) === (0, jp.ve)(Op) && gp.fogChunks === Tp || (gp = Op, pp.setEnvPrefs(gp))
      };
      let Tp = null;
      const Op = () => {
        const op = function() {
          const pp = Ng.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: Ng.b.get("areNametagsHidden"),
            crouchToggle: pp.crouchIsToggle,
            bhopDisabled: pp.disableBunnyHopping,
            disableBobbing: pp.disableBobbing,
            ezTowering: pp.ezTowering ? (0, BD.e)() : null,
            ezBridging: pp.ezBridging,
            showChunkBorders: pp.showChunkBorders,
            touchWalk: !(0, jD.i)(),
            edgeGuard: pp.touchEdgeGuard,
            nametagCutDistance: (0, bD.e)(),
            plainOthers: (0, qD.l)()
          }
        }();
        (0, zp.wd)(Tp, op) || (Tp = op, pp.setUiPrefs(op))
      };
      let ap = null;
      const Bp = () => {
        const op = CD();
        (0, zp.wd)(ap, op) || (ap = op, pp.setLookPrefs(op))
      };
      op(), Zp(), Op(), Bp();
      const Ip = [(0, Dp.f)("appManagerUpdated|soundVolume", op), (0, Dp.f)("appManagerUpdated|soundOnFromAd", op), (0, Dp.f)("appManagerUpdated|clientEscMenuOptions", (() => {
        Zp(), Op(), Bp()
      })), (0, Dp.f)(jD.e, Op), (0, Dp.f)("appManagerUpdated|enabledDebugFeatures", Zp), (0, Dp.f)("appManagerUpdated|areNametagsHidden", Op), (0, Dp.f)("appManagerUpdated|showDistantNametags", Op), (0, aD.t)(Bp)];
      return () => {
        for (const pp of Ip) pp()
      }
    }
    var rD = gp(43080),
      dD = gp(43084);
    var VD = (0, dD.d)("lend"),
      vD = (0, dD.d)("starting"),
      SD = (0, dD.d)("generation"),
      RD = (0, dD.d)("end");
    class FD {
      constructor(pp) {
        this.deps = pp, Object.defineProperty(this, RD, {
          value: AD
        }), Object.defineProperty(this, VD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, SD, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, rD.e)(this, VD)[VD] || (0, rD.e)(this, vD)[vD]
      }
      async start(pp) {
        if (this.active) return "busy";
        const op = (0, rD.e)(this, SD)[SD];
        (0, rD.e)(this, vD)[vD] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, rD.e)(this, vD)[vD] = !1
        }
        if (op !== (0, rD.e)(this, SD)[SD]) return "refused";
        const gp = this.deps.beginSave();
        if (!gp) return "refused";
        const Zp = Number(BigInt.asUintN(32, pp)),
          Tp = Number(BigInt.asUintN(32, pp >> 32n));
        let zp = "refused";
        return this.deps.recorderCall(((pp, op) => {
          const Op = gp.editState,
            Dp = pp.stage(Op.length);
          0 !== Dp ? (new Uint8Array(op.buffer, Dp, Op.length).set(Op), pp.Fop(gp.headLen, Zp, Tp) && (zp = "sealing")) : zp = "tooLarge"
        }), !0), "sealing" !== zp ? (gp.end(), zp) : ((0, rD.e)(this, VD)[VD] = gp, "sealing")
      }
      beforeRecorderStep() {
        const pp = (0, rD.e)(this, VD)[VD];
        if (!pp) return null;
        let op = -1,
          gp = 0;
        if (!this.deps.recorderCall((pp => {
            op = pp.Aop(), op > 0 && (gp = pp.yop())
          }))) return (0, rD.e)(this, RD)[RD](pp, "stopped");
        if (op < 0) return (0, rD.e)(this, RD)[RD](pp, "read");
        if (0 === op) return null;
        const Zp = pp.head(gp, op);
        let Tp = !1;
        if (Zp && this.deps.recorderCall(((pp, gp) => {
            const zp = pp.stage(op);
            0 !== zp && (new Uint8Array(gp.buffer, zp, op).set(Zp), Tp = !0)
          }), !0), Tp) return null;
        const zp = pp.givenUp();
        this.deps.recorderCall((pp => {
          pp.sop()
        }));
        const Op = (0, rD.e)(this, RD)[RD](pp, zp ? "givenUp" : "stopped");
        return zp && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Op
      }
      stop() {
        (0, rD.e)(this, SD)[SD]++;
        const pp = (0, rD.e)(this, VD)[VD];
        pp && (this.deps.recorderCall((pp => {
          pp.sop()
        })), (0, rD.e)(this, RD)[RD](pp, "stopped"))
      }
    }

    function AD(pp, op) {
      return (0, rD.e)(this, VD)[VD] = null, pp.end(), op
    }

    function yD(pp, op) {
      const gp = new Uint8Array(4),
        Zp = new DataView(gp.buffer);
      return Zp.setUint8(0, pp ? 1 : 0), Zp.setUint16(2, Math.max(0, Math.min(65535, Math.round(op))), !0), gp
    }

    function sD(pp, op) {
      return pp > function(pp) {
        return 16777216 + 314572.8 * Math.max(0, pp)
      }(op) + 33554432
    }
    let JD = null;

    function LD(pp) {
      return JD ??= async function(pp) {
        const op = pp.loadInFlight();
        op && await op.catch((() => {}));
        if (pp.trapped()) return "trapped";
        if (pp.busy() || !sD(pp.memoryBytes(), pp.clipSeconds())) return "Ol";
        pp.unload();
        let gp = !1;
        try {
          gp = await pp.load()
        } catch {
          gp = !1
        }
        if (!gp) return pp.trapped() ? "trapped" : pp.Eb() ? "Eb" : "failed";
        return "recycled"
      }(pp).finally((() => {
        JD = null
      })), JD
    }
    const kD = "Replay recording couldn't load, so try again.",
      MD = "Replay recording stopped working, so reload the page to record replays again.",
      nD = new Set([jp.md.ToggleRecording, jp.md.SaveClip]);
    var XD = (0, dD.d)("bindings"),
      mD = (0, dD.d)("module"),
      WD = (0, dD.d)("memory"),
      cD = (0, dD.d)("trapped"),
      GD = (0, dD.d)("Eb"),
      wD = (0, dD.d)("recycleDue"),
      PD = (0, dD.d)("loading"),
      HD = (0, dD.d)("generation"),
      uD = (0, dD.d)("viewDrawn"),
      YD = (0, dD.d)("clip"),
      xD = (0, dD.d)("session"),
      QD = (0, dD.d)("control"),
      ED = (0, dD.d)("deferred"),
      hD = (0, dD.d)("coreU8"),
      tD = (0, dD.d)("coreU32"),
      eD = (0, dD.d)("moduleU8"),
      fD = (0, dD.d)("edited"),
      KD = (0, dD.d)("sendSession"),
      ND = (0, dD.d)("checkNotInEvents"),
      pa = (0, dD.d)("clipping"),
      oa = (0, dD.d)("busy"),
      ga = (0, dD.d)("use"),
      Za = (0, dD.d)("ensureLoaded"),
      Ta = (0, dD.d)("loadOnce"),
      za = (0, dD.d)("recycleAfterStep"),
      Oa = (0, dD.d)("settleRecycle"),
      Da = (0, dD.d)("load"),
      aa = (0, dD.d)("attach"),
      Ba = (0, dD.d)("resendHeld"),
      Ia = (0, dD.d)("recycle"),
      la = (0, dD.d)("send"),
      ba = (0, dD.d)("unload"),
      ja = (0, dD.d)("dropModule"),
      qa = (0, dD.d)("coreBytes"),
      Ca = (0, dD.d)("coreWords"),
      ia = (0, dD.d)("moduleBytes"),
      Ua = (0, dD.d)("loadFailed"),
      ra = (0, dD.d)("call"),
      da = (0, dD.d)("guard"),
      Va = (0, dD.d)("trapOn");
    class va {
      constructor(pp) {
        this.deps = pp, Object.defineProperty(this, Va, {
          value: Qa
        }), Object.defineProperty(this, da, {
          value: xa
        }), Object.defineProperty(this, ra, {
          value: Ya
        }), Object.defineProperty(this, Ua, {
          value: ua
        }), Object.defineProperty(this, ia, {
          value: Ha
        }), Object.defineProperty(this, Ca, {
          value: Pa
        }), Object.defineProperty(this, qa, {
          value: wa
        }), Object.defineProperty(this, ja, {
          value: Ga
        }), Object.defineProperty(this, ba, {
          value: ca
        }), Object.defineProperty(this, la, {
          value: Wa
        }), Object.defineProperty(this, Ia, {
          value: ma
        }), Object.defineProperty(this, Ba, {
          value: Xa
        }), Object.defineProperty(this, aa, {
          value: na
        }), Object.defineProperty(this, Da, {
          value: Ma
        }), Object.defineProperty(this, Oa, {
          value: ka
        }), Object.defineProperty(this, za, {
          value: La
        }), Object.defineProperty(this, Ta, {
          value: Ja
        }), Object.defineProperty(this, Za, {
          value: sa
        }), Object.defineProperty(this, ga, {
          value: ya
        }), Object.defineProperty(this, oa, {
          value: Aa
        }), Object.defineProperty(this, pa, {
          value: Fa
        }), Object.defineProperty(this, ND, {
          value: Ra
        }), Object.defineProperty(this, KD, {
          value: Sa
        }), Object.defineProperty(this, XD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, GD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, wD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, uD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ED, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fD, {
          writable: !0,
          value: void 0
        }), (0, rD.e)(this, fD)[fD] = new FD({
          ensureLoaded: () => (0, rD.e)(this, Za)[Za](),
          recorderCall: (pp, op) => {
            op && (0, rD.e)(this, ND)[ND]("an edited save's stage");
            const gp = (0, rD.e)(this, ra)[ra](((op, gp) => (pp(op, gp), !0)));
            return null !== gp && void 0 !== gp && gp
          },
          beginSave: pp.beginSave,
          givenUp: pp.givenUp
        })
      }
      get active() {
        return null !== (0, rD.e)(this, mD)[mD]
      }
      get trapped() {
        return (0, rD.e)(this, cD)[cD]
      }
      get loading() {
        return null !== (0, rD.e)(this, PD)[PD]
      }
      prefetch() {
        (0, rD.e)(this, GD)[GD] || (0, rD.e)(this, cD)[cD] || (0, rD.e)(this, mD)[mD] || (0, rD.e)(this, PD)[PD] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, rD.e)(this, uD)[uD] = !0, (0, rD.e)(this, pa)[pa]() && (0, rD.e)(this, ga)[ga]()
      }
      prefs(pp, op) {
        (0, rD.e)(this, YD)[YD] = {
          on: pp,
          seconds: op
        }, (0, rD.e)(this, la)[la](jp.kd.Prefs, yD(pp, op)), pp && (0, rD.e)(this, uD)[uD] && (0, rD.e)(this, ga)[ga]()
      }
      control(pp) {
        const op = function(pp) {
          return new Uint8Array([pp, 0, 0, 0])
        }(pp);
        if (nD.has(pp)) {
          if (!(0, rD.e)(this, cD)[cD]) return (0, rD.e)(this, mD)[mD] ? void(0, rD.e)(this, la)[la](jp.kd.Control, op) : ((0, rD.e)(this, QD)[QD] = op, void(0, rD.e)(this, ga)[ga]());
          this.deps.failed(MD)
        } else(0, rD.e)(this, GD)[GD] || this.deps.coreCommand(jp.kd.Control, op)
      }
      session(pp) {
        (0, rD.e)(this, xD)[xD] = pp, (0, rD.e)(this, KD)[KD](pp)
      }
      filePartDone(pp, op) {
        (0, rD.e)(this, la)[la](jp.kd.FilePartDone, function(pp, op) {
          const gp = new Uint8Array(8),
            Zp = new DataView(gp.buffer);
          return Zp.setUint32(0, pp, !0), Zp.setUint32(4, op, !0), gp
        }(pp, op))
      }
      fileDone(pp) {
        return (0, rD.e)(this, la)[la](jp.kd.FileDone, function(pp) {
          const op = new Uint8Array(4);
          return new DataView(op.buffer).setUint32(0, pp, !0), op
        }(pp)), (0, rD.e)(this, za)[za]()
      }
      saveEdited(pp) {
        return (0, rD.e)(this, ND)[ND]("saveEdited"), (0, rD.e)(this, fD)[fD].start(pp)
      }
      afterFrame() {
        if (!(0, rD.e)(this, mD)[mD]) return;
        "read" === (0, rD.e)(this, fD)[fD].beforeRecorderStep() && (0, rD.e)(this, za)[za]();
        const pp = (0, rD.e)(this, wD)[wD];
        (0, rD.e)(this, wD)[wD] = null;
        const op = (0, rD.e)(this, mD)[mD],
          gp = (0, rD.e)(this, WD)[WD];
        if (!op || !gp) return void(null === pp || void 0 === pp || pp.resolve((0, rD.e)(this, cD)[cD] ? "trapped" : "Ol"));
        const {
          core: Zp
        } = this.deps, Tp = Zp.ppp(2);
        let zp, Op, Dp, ap, Bp = 0,
          Ip = 0;
        if (0 !== Tp) {
          var lp, bp;
          const pp = (0, rD.e)(this, Ca)[Ca]();
          Bp = null !== (lp = pp[Tp >>> 2]) && void 0 !== lp ? lp : 0, Ip = null !== (bp = pp[1 + (Tp >>> 2)]) && void 0 !== bp ? bp : 0
        }
        try {
          if (Ip > 0) {
            const pp = op.feed(Ip);
            0 !== pp && (0, rD.e)(this, ia)[ia](gp).set((0, rD.e)(this, qa)[qa]().subarray(Bp, Bp + Ip), pp)
          }
          zp = op.step(), Op = op.kop(), Dp = op.Mop(), ap = op.Xop()
        } catch (jp) {
          if (!(0, rD.e)(this, Va)[Va](jp)) throw null === pp || void 0 === pp || pp.resolve("Ol"), jp;
          return void(null === pp || void 0 === pp || pp.resolve("trapped"))
        }
        if (zp > 0) {
          const pp = Zp.H6(2, zp);
          0 !== pp && (0, rD.e)(this, qa)[qa]().set((0, rD.e)(this, ia)[ia](gp).subarray(Op, Op + zp), pp)
        }
        if (Dp > 0) {
          (0, rD.e)(this, ED)[ED] = [];
          try {
            this.deps.events(new Uint8Array(gp.buffer, ap, Dp), gp)
          } catch (jp) {
            throw null === pp || void 0 === pp || pp.resolve("Ol"), jp
          } finally {
            const pp = (0, rD.e)(this, ED)[ED];
            (0, rD.e)(this, ED)[ED] = null;
            for (const [op, gp] of pp)(0, rD.e)(this, la)[la](op, gp)
          }
        }
        if (!(0, rD.e)(this, pa)[pa]() && !(0, rD.e)(this, oa)[oa]()) return (0, rD.e)(this, ba)[ba](), void(null === pp || void 0 === pp || pp.resolve("Ol"));
        null === pp || void 0 === pp || pp.resolve((0, rD.e)(this, Ia)[Ia]())
      }
      dispose() {
        (0, rD.e)(this, GD)[GD] = !0, (0, rD.e)(this, ba)[ba]()
      }
    }

    function Sa(pp) {
      (0, rD.e)(this, la)[la](jp.kd.Session, function(pp) {
        const op = new TextEncoder,
          gp = op.encode(pp.game).subarray(0, 65535),
          Zp = op.encode(pp.lobby).subarray(0, 65535),
          Tp = new Uint8Array(22 + gp.length + 2 + Zp.length),
          zp = new DataView(Tp.buffer);
        zp.setFloat64(0, pp.unixMs, !0), zp.setBigUint64(8, BigInt.asUintN(64, pp.session), !0), zp.setUint8(16, pp.lobbyType);
        let Op = 20;
        for (const Dp of [gp, Zp]) zp.setUint16(Op, Dp.length, !0), Tp.set(Dp, Op + 2), Op += 2 + Dp.length;
        return Tp
      }({
        ...pp,
        unixMs: this.deps.unixNow()
      }))
    }

    function Ra(pp) {
      false
    }

    function Fa() {
      var pp, op;
      return null !== (pp = null === (op = (0, rD.e)(this, YD)[YD]) || void 0 === op ? void 0 : op.on) && void 0 !== pp && pp
    }

    function Aa() {
      const pp = (0, rD.e)(this, mD)[mD];
      let op = !0;
      if (pp) try {
        op = pp.busy()
      } catch (gp) {
        if (!(0, rD.e)(this, Va)[Va](gp)) throw gp
      }
      return op || (0, rD.e)(this, fD)[fD].active
    }
    async function ya() {
      !(0, rD.e)(this, GD)[GD] && this.deps.allowed() ? await (0, rD.e)(this, Za)[Za]() : (0, rD.e)(this, QD)[QD] = null
    }

    function sa() {
      return (0, rD.e)(this, cD)[cD] || (0, rD.e)(this, GD)[GD] ? Promise.resolve(!1) : (0, rD.e)(this, mD)[mD] ? Promise.resolve(!0) : ((0, rD.e)(this, PD)[PD] ??= (0, rD.e)(this, Ta)[Ta](), (0, rD.e)(this, PD)[PD])
    }
    async function Ja() {
      let pp = !1;
      try {
        return pp = await (0, rD.e)(this, Da)[Da](), pp
      } finally {
        pp || ((0, rD.e)(this, QD)[QD] = null), (0, rD.e)(this, PD)[PD] = null
      }
    }

    function La() {
      if (!(0, rD.e)(this, mD)[mD]) return Promise.resolve((0, rD.e)(this, cD)[cD] ? "trapped" : "Ol");
      if (!(0, rD.e)(this, wD)[wD]) {
        let pp = () => {};
        const op = new Promise((op => {
          pp = op
        }));
        (0, rD.e)(this, wD)[wD] = {
          promise: op,
          resolve: pp
        }
      }
      return (0, rD.e)(this, wD)[wD].promise
    }

    function ka(pp) {
      const op = (0, rD.e)(this, wD)[wD];
      (0, rD.e)(this, wD)[wD] = null, null === op || void 0 === op || op.resolve(pp)
    }
    async function Ma() {
      let pp = (0, rD.e)(this, XD)[XD];
      if (!pp) {
        const op = (0, rD.e)(this, HD)[HD];
        try {
          pp = await this.deps.load()
        } catch (gp) {
          return op === (0, rD.e)(this, HD)[HD] && await (0, rD.e)(this, Ua)[Ua](gp), !1
        }
        if (op !== (0, rD.e)(this, HD)[HD]) return this.deps.unload(), !1;
        const Zp = pp,
          Tp = (0, rD.e)(this, da)[da]((() => Zp.Dpp()));
        if (void 0 === Tp) return !1;
        const zp = this.deps.core.Bpp();
        if (Tp !== zp) return await (0, rD.e)(this, Ua)[Ua](new Error(`recorder port version ${Tp}, the core's ${zp}`)), !1;
        (0, rD.e)(this, XD)[XD] = pp
      }
      const op = pp;
      try {
        if (!(0, rD.e)(this, da)[da]((() => ((0, rD.e)(this, mD)[mD] = new op.Wop, (0, rD.e)(this, WD)[WD] = op.Jop(), !0)))) return !1;
        (0, rD.e)(this, Ba)[Ba]();
        const pp = (0, rD.e)(this, QD)[QD];
        return (0, rD.e)(this, QD)[QD] = null, pp && (0, rD.e)(this, la)[la](jp.kd.Control, pp), (0, rD.e)(this, aa)[aa]()
      } catch (gp) {
        return (0, rD.e)(this, ba)[ba](), await (0, rD.e)(this, Ua)[Ua](gp), !1
      }
    }

    function na() {
      return this.deps.core.E1(0), 1 === this.deps.core.E1(1) || ((0, rD.e)(this, ba)[ba](), this.deps.failed(kD), !1)
    }

    function Xa() {
      (0, rD.e)(this, YD)[YD] && (0, rD.e)(this, la)[la](jp.kd.Prefs, yD((0, rD.e)(this, YD)[YD].on, (0, rD.e)(this, YD)[YD].seconds)), (0, rD.e)(this, xD)[xD] && (0, rD.e)(this, KD)[KD]((0, rD.e)(this, xD)[xD])
    }

    function ma() {
      return LD({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var pp, op;
          return null !== (pp = null === (op = (0, rD.e)(this, YD)[YD]) || void 0 === op ? void 0 : op.seconds) && void 0 !== pp ? pp : 0
        },
        trapped: () => (0, rD.e)(this, cD)[cD],
        busy: () => (0, rD.e)(this, oa)[oa](),
        loadInFlight: () => (0, rD.e)(this, PD)[PD],
        Eb: () => (0, rD.e)(this, GD)[GD],
        unload: () => {
          (0, rD.e)(this, ba)[ba]()
        },
        load: () => (0, rD.e)(this, Za)[Za]()
      })
    }

    function Wa(pp, op) {
      (0, rD.e)(this, ED)[ED] ? (0, rD.e)(this, ED)[ED].push([pp, op]): (0, rD.e)(this, ra)[ra](((gp, Zp) => {
        const Tp = gp.Lop(op.length);
        0 !== Tp && (new Uint8Array(Zp.buffer, Tp, op.length).set(op), gp.command(pp, op.length))
      }))
    }

    function ca() {
      (0, rD.e)(this, HD)[HD]++, (0, rD.e)(this, Oa)[Oa]("Ol"), (0, rD.e)(this, fD)[fD].stop(), this.deps.core.E1(0), (0, rD.e)(this, ja)[ja](), (0, rD.e)(this, cD)[cD] || ((0, rD.e)(this, XD)[XD] = null, this.deps.unload())
    }

    function Ga() {
      (0, rD.e)(this, ra)[ra]((pp => {
        pp.free()
      })), (0, rD.e)(this, mD)[mD] = null, (0, rD.e)(this, WD)[WD] = null, (0, rD.e)(this, eD)[eD] = null
    }

    function wa() {
      var pp;
      const op = this.deps.coreBuffer();
      return (null === (pp = (0, rD.e)(this, hD)[hD]) || void 0 === pp ? void 0 : pp.buffer) !== op && ((0, rD.e)(this, hD)[hD] = new Uint8Array(op)), (0, rD.e)(this, hD)[hD]
    }

    function Pa() {
      var pp;
      const op = this.deps.coreBuffer();
      return (null === (pp = (0, rD.e)(this, tD)[tD]) || void 0 === pp ? void 0 : pp.buffer) !== op && ((0, rD.e)(this, tD)[tD] = new Uint32Array(op, 0, op.byteLength >>> 2)), (0, rD.e)(this, tD)[tD]
    }

    function Ha(pp) {
      var op;
      const gp = pp.buffer;
      return (null === (op = (0, rD.e)(this, eD)[eD]) || void 0 === op ? void 0 : op.buffer) !== gp && ((0, rD.e)(this, eD)[eD] = new Uint8Array(gp)), (0, rD.e)(this, eD)[eD]
    }
    async function ua(pp) {
      await this.deps.staleOr(pp, (() => {
        this.deps.failed(kD)
      }))
    }

    function Ya(pp) {
      const op = (0, rD.e)(this, mD)[mD],
        gp = (0, rD.e)(this, WD)[WD];
      if (op && gp) return (0, rD.e)(this, da)[da]((() => pp(op, gp)))
    }

    function xa(pp) {
      if (!(0, rD.e)(this, cD)[cD]) try {
        return pp()
      } catch (op) {
        if (!(0, rD.e)(this, Va)[Va](op)) throw op;
        return
      }
    }

    function Qa(pp) {
      return pp instanceof WebAssembly.RuntimeError && ((0, rD.e)(this, cD)[cD] = !0, (0, rD.e)(this, mD)[mD] = null, (0, rD.e)(this, WD)[WD] = null, (0, rD.e)(this, eD)[eD] = null, (0, rD.e)(this, XD)[XD] = null, (0, rD.e)(this, QD)[QD] = null, (0, rD.e)(this, Oa)[Oa]("trapped"), this.deps.core.E1(0), (0, rD.e)(this, fD)[fD].stop(), this.deps.crash(this.deps.markTrapped(pp)), this.deps.failed(MD), !0)
    }
    var Ea = gp(54225);
    const ha = new Map([
      ["skyblock", () => gp.e(67).then((() => gp(65323)))]
    ]);

    function ta(pp) {
      const op = ha.get(pp);
      return op ? op().then((() => {
        const op = (0, Ea.d)(pp);
        if (!op) throw new Error(`${pp}'s replay hook module registered no hook`);
        return op
      })) : null
    }
    class ea {
      constructor(pp) {
        this.deps = pp, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(pp) {
        if (this.pending.clear(), pp === this.game && null !== this.hook) return void(this.all = !0);
        const op = ++this.generation;
        this.game = pp, this.hook = null, this.all = !1;
        const gp = this.deps.loadHook(pp);
        null === gp || void 0 === gp || gp.then((pp => {
          op === this.generation && (this.hook = pp, this.all = !0)
        }), (pp => {
          op === this.generation && this.deps.onError(pp)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(pp) {
        null === this.hook || this.all || this.pending.set(pp, !0)
      }
      entityInfoChanged(pp) {
        null === this.hook || this.all || this.pending.has(pp) || this.pending.set(pp, !1)
      }
      flush(pp) {
        const {
          hook: op
        } = this;
        if (null === op || !pp || !this.all && 0 === this.pending.size) return;
        const gp = this.deps.cmd();
        if (null === gp) return;
        const {
          api: Zp
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: pp,
            count: op
          } = hT(Zp, this.ids);
          this.ids = pp;
          for (let gp = 0; gp < op; gp++) this.pending.set(pp[gp], !0)
        }
        const Tp = this.ids = tT(this.ids, this.pending.size);
        let zp = 0;
        for (const Bp of this.pending.keys()) Tp[zp++] = Bp;
        const Op = [],
          Dp = eT(Zp, Tp, zp, ((pp, op) => {
            null !== op && Op.push({
              serverId: pp,
              info: op,
              spawned: !0 === this.pending.get(pp)
            })
          }));
        if (Dp) {
          this.pending.clear();
          for (const {
              serverId: pp,
              info: Zp,
              spawned: Tp
            }
            of Op) try {
            op(Zp, {
              setFacingTolerance: op => {
                null === op && Tp || iT(gp, pp, op) || this.pending.set(pp, Tp)
              }
            })
          } catch (ap) {
            this.deps.onError(ap)
          }
        }
      }
    }
    var fa = (0, dD.d)("bindings"),
      Ka = (0, dD.d)("module"),
      Na = (0, dD.d)("memory"),
      pB = (0, dD.d)("trapped"),
      oB = (0, dD.d)("generation"),
      gB = (0, dD.d)("loading"),
      ZB = (0, dD.d)("lend"),
      TB = (0, dD.d)("givenUp"),
      zB = (0, dD.d)("afterSave"),
      OB = (0, dD.d)("opens"),
      DB = (0, dD.d)("saveAskedAt"),
      aB = (0, dD.d)("unload"),
      BB = (0, dD.d)("dropModule"),
      IB = (0, dD.d)("loadFailed"),
      lB = (0, dD.d)("saveReadsBody"),
      bB = (0, dD.d)("command"),
      jB = (0, dD.d)("call"),
      qB = (0, dD.d)("guard"),
      CB = (0, dD.d)("trapOn");
    class iB {
      constructor(pp) {
        this.deps = pp, Object.defineProperty(this, CB, {
          value: FB
        }), Object.defineProperty(this, qB, {
          value: RB
        }), Object.defineProperty(this, jB, {
          value: SB
        }), Object.defineProperty(this, bB, {
          value: vB
        }), Object.defineProperty(this, lB, {
          get: VB,
          set: void 0
        }), Object.defineProperty(this, IB, {
          value: dB
        }), Object.defineProperty(this, BB, {
          value: rB
        }), Object.defineProperty(this, aB, {
          value: UB
        }), Object.defineProperty(this, fa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ka, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Na, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oB, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, gB, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ZB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OB, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, DB, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, rD.e)(this, Ka)[Ka] && null === (0, rD.e)(this, zB)[zB]
      }
      async open(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, rD.e)(this, pB)[pB]) return jp.sd.ModuleTrap;
        let Zp = (0, rD.e)(this, fa)[fa];
        if (!Zp) {
          const pp = (0, rD.e)(this, oB)[oB];
          (0, rD.e)(this, gB)[gB]++;
          try {
            Zp = await this.deps.load()
          } catch (zp) {
            return (0, rD.e)(this, gB)[gB]--, pp !== (0, rD.e)(this, oB)[oB] ? "stopped" : (0, rD.e)(this, IB)[IB](zp, op)
          }
          if ((0, rD.e)(this, gB)[gB]--, pp !== (0, rD.e)(this, oB)[oB]) return (0, rD.e)(this, fa)[fa] || 0 !== (0, rD.e)(this, gB)[gB] || (0, rD.e)(this, pB)[pB] || this.deps.unload(), "stopped";
          if ((0, rD.e)(this, pB)[pB]) return jp.sd.ModuleTrap;
          const gp = Zp.Dpp(),
            Tp = this.deps.core.Bpp();
          if (gp !== Tp) return (0, rD.e)(this, IB)[IB](new Error(`replay port version ${gp}, the core's ${Tp}`), op);
          (0, rD.e)(this, fa)[fa] = Zp
        }
        if (!(0, rD.e)(this, Ka)[Ka]) {
          const pp = Zp;
          if (!(0, rD.e)(this, qB)[qB]((() => {
              (0, rD.e)(this, Ka)[Ka] = new pp.Gop, (0, rD.e)(this, Na)[Na] = pp.wop()
            }))) return jp.sd.ModuleTrap
        }
        let Tp = !1;
        return (0, rD.e)(this, jB)[jB](((op, Zp) => {
          null !== (0, rD.e)(this, zB)[zB] && op.step(0, 0);
          const zp = op.stage(pp.length);
          0 !== zp && (new Uint8Array(Zp.buffer, zp, pp.length).set(pp), op.open(), null !== gp && op.uop(gp), (0, rD.e)(this, TB)[TB] = (0, rD.e)(this, ZB)[ZB], (0, rD.e)(this, zB)[zB] = null, (0, rD.e)(this, OB)[OB]++, Tp = !0)
        })) ? Tp ? "opening" : jp.sd.TooLarge : jp.sd.ModuleTrap
      }
      beforeFrame(pp) {
        const op = (0, rD.e)(this, Ka)[Ka],
          gp = (0, rD.e)(this, Na)[Na];
        if (!op || !gp || null !== (0, rD.e)(this, zB)[zB]) return;
        const {
          core: Zp
        } = this.deps, Tp = Zp.zpp(pp);
        if (Tp < 0) return;
        const zp = Math.floor(Tp);
        let Op, Dp;
        try {
          Op = op.step(zp, Tp - zp), Dp = op.kop()
        } catch (Bp) {
          return void(0, rD.e)(this, CB)[CB](Bp)
        }
        const ap = Zp.H6(1, Op);
        if (0 === ap) {
          const pp = (0, rD.e)(this, jB)[jB]((pp => {
            pp.close()
          }));
          if (!pp) return;
          return (0, rD.e)(this, lB)[lB] ? (0, rD.e)(this, zB)[zB] = "drop" : (0, rD.e)(this, BB)[BB](), void Zp.Tpp(jp.sd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), ap, Op).set(new Uint8Array(gp.buffer, Dp, Op))
      }
      play() {
        (0, rD.e)(this, bB)[bB]((pp => {
          pp.play()
        }))
      }
      pause() {
        (0, rD.e)(this, bB)[bB]((pp => {
          pp.pause()
        }))
      }
      seek(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, rD.e)(this, bB)[bB]((gp => {
          gp.seek(pp, op)
        }))
      }
      setMark(pp, op) {
        return (0, rD.e)(this, bB)[bB]((gp => {
          gp.Yop(pp, op)
        }))
      }
      addKeyframe(pp, op) {
        return (0, rD.e)(this, bB)[bB]((gp => {
          gp.xop(pp[0], pp[1], pp[2], op[0], op[1], op[2])
        }))
      }
      setKeyframe(pp, op) {
        return (0, rD.e)(this, bB)[bB]((gp => {
          gp.Qop(pp, op)
        }))
      }
      moveKeyframe(pp, op) {
        return (0, rD.e)(this, bB)[bB]((gp => {
          gp.Eop(pp, op)
        }))
      }
      deleteKeyframes(pp, op) {
        return (0, rD.e)(this, bB)[bB]((gp => {
          gp.eop(pp, op)
        }))
      }
      crop(pp, op) {
        return null === (0, rD.e)(this, ZB)[ZB] && (0, rD.e)(this, bB)[bB]((gp => {
          gp.crop(pp, op)
        }))
      }
      beginSave() {
        const pp = (0, rD.e)(this, DB)[DB];
        if ((0, rD.e)(this, DB)[DB] = null, null !== pp && pp !== (0, rD.e)(this, OB)[OB]) return null;
        let op = 0,
          gp = null;
        if ((0, rD.e)(this, jB)[jB](((pp, Zp) => {
            op = pp.save(), 0 !== op && (gp = new Uint8Array(Zp.buffer, pp.fop(), pp.Kop()).slice())
          })), 0 === op || !gp) return null;
        const Zp = {
          headLen: op,
          editState: gp,
          givenUp: () => (0, rD.e)(this, TB)[TB] === Zp,
          head: (pp, op) => {
            if ((0, rD.e)(this, ZB)[ZB] !== Zp || !(0, rD.e)(this, lB)[lB]) return null;
            let gp = null;
            return (0, rD.e)(this, jB)[jB](((Zp, Tp) => {
              const zp = Zp.pgp();
              0 !== zp && pp >= 0 && op >= 0 && pp + op <= zp && (gp = new Uint8Array(Tp.buffer, Zp.ogp() + pp, op))
            })), gp
          },
          end: () => {
            if ((0, rD.e)(this, ZB)[ZB] !== Zp) return;
            (0, rD.e)(this, ZB)[ZB] = null, (0, rD.e)(this, TB)[TB] = null, (0, rD.e)(this, jB)[jB]((pp => {
              pp.ggp()
            }));
            const pp = (0, rD.e)(this, zB)[zB];
            (0, rD.e)(this, zB)[zB] = null, "unload" === pp ? (0, rD.e)(this, aB)[aB]() : "drop" === pp && (0, rD.e)(this, BB)[BB]()
          }
        };
        return (0, rD.e)(this, ZB)[ZB] = Zp, Zp
      }
      askSave() {
        (0, rD.e)(this, DB)[DB] = (0, rD.e)(this, OB)[OB]
      }
      setSpeed(pp) {
        (0, rD.e)(this, bB)[bB]((op => {
          op.Zgp(pp)
        }))
      }
      setCameraMode(pp) {
        (0, rD.e)(this, bB)[bB]((op => {
          op.Tgp(pp)
        }))
      }
      close() {
        (0, rD.e)(this, bB)[bB]((pp => {
          pp.close()
        }))
      }
      stop() {
        (0, rD.e)(this, oB)[oB]++, (0, rD.e)(this, lB)[lB] && ((0, rD.e)(this, jB)[jB]((pp => {
          pp.close()
        })), (0, rD.e)(this, Ka)[Ka]) ? (0, rD.e)(this, zB)[zB] = "unload" : (0, rD.e)(this, aB)[aB]()
      }
    }

    function UB() {
      (0, rD.e)(this, BB)[BB](), (0, rD.e)(this, pB)[pB] || ((0, rD.e)(this, fa)[fa] = null, this.deps.unload())
    }

    function rB() {
      (0, rD.e)(this, jB)[jB]((pp => {
        pp.free()
      })), (0, rD.e)(this, Ka)[Ka] = null, (0, rD.e)(this, Na)[Na] = null
    }
    async function dB(pp, op) {
      return await this.deps.staleOr(pp, (() => {}), {
        beforeReload: op
      }) ? "reloading" : jp.sd.ModuleLoad
    }

    function VB() {
      return null !== (0, rD.e)(this, ZB)[ZB] && (0, rD.e)(this, TB)[TB] !== (0, rD.e)(this, ZB)[ZB]
    }

    function vB(pp) {
      return null === (0, rD.e)(this, zB)[zB] && (0, rD.e)(this, jB)[jB](pp)
    }

    function SB(pp) {
      const op = (0, rD.e)(this, Ka)[Ka],
        gp = (0, rD.e)(this, Na)[Na];
      return !(!op || !gp) && (0, rD.e)(this, qB)[qB]((() => {
        pp(op, gp)
      }))
    }

    function RB(pp) {
      if ((0, rD.e)(this, pB)[pB]) return !1;
      try {
        return pp(), !0
      } catch (op) {
        return (0, rD.e)(this, CB)[CB](op), !1
      }
    }

    function FB(pp) {
      if (!(pp instanceof WebAssembly.RuntimeError)) throw pp;
      (0, rD.e)(this, pB)[pB] = !0, (0, rD.e)(this, Ka)[Ka] = null, (0, rD.e)(this, Na)[Na] = null, (0, rD.e)(this, fa)[fa] = null, this.deps.crash(this.deps.markTrapped(pp)), this.deps.core.Tpp(jp.sd.ModuleTrap)
    }
    var AB = gp(9074),
      yB = gp(43245);
    const sB = "[bloxd-wasm-client]";
    const JB = String(EO);

    function LB(pp) {
      return null === pp || pp === JB ? void 0 : pp
    }

    function kB(pp) {
      var op, gp, Zp, Tp, zp, Op, ap;
      switch (pp.what) {
        case jp.yd.FlyingText: {
          let op;
          try {
            op = JSON.parse(pp.contentJson)
          } catch (Bp) {
            return void console.warn(`${sB} a replay's flying text isn't JSON`, Bp)
          }
          Dp.e.Zl("forceFlyingMiddleMessage", {
            content: op,
            np: pp.np,
            angle: pp.angle,
            Xp: pp.Xp
          });
          break
        }
        case jp.yd.PlayerKilled:
          (0, yB.e)({
            kind: "killed",
            body: {
              deadEId: null !== (op = LB(pp.dead)) && void 0 !== op ? op : "",
              killerEId: LB(pp.killer),
              withItem: null !== (gp = pp.withItem) && void 0 !== gp ? gp : "",
              killstreak: pp.killstreak
            }
          });
          break;
        case jp.yd.Killfeed:
          (0, yB.e)({
            kind: "custom",
            body: {
              killer: {
                eId: LB(pp.killerId),
                name: null !== (Zp = pp.killerName) && void 0 !== Zp ? Zp : void 0,
                colour: null !== (Tp = pp.killerColour) && void 0 !== Tp ? Tp : void 0
              },
              victim: {
                eId: LB(pp.victimId),
                name: null !== (zp = pp.victimName) && void 0 !== zp ? zp : void 0,
                colour: null !== (Op = pp.victimColour) && void 0 !== Op ? Op : void 0
              },
              withItem: null !== (ap = pp.withItem) && void 0 !== ap ? ap : ""
            }
          })
      }
    }
    const MB = "[bloxd-wasm-client]";

    function nB(pp) {
      if (void 0 === pp || null === pp || "" === pp) return null;
      const op = Number(pp);
      return Number.isInteger(op) && op > EO && op <= 2147483647 ? op : null
    }

    function XB(pp) {
      return {
        id: nB(pp.eId),
        name: "string" === typeof pp.name ? pp.name : null,
        colour: "string" === typeof pp.colour ? pp.colour : null
      }
    }

    function mB(pp) {
      const op = (0, ZD.l)(gz.yc.PlayerKilled, (op => {
          var gp, Zp;
          const Tp = (0, gD.i)(op);
          if (!(0, gD.e)(Tp)) return;
          const {
            deadEId: zp,
            killerEId: Op,
            withItem: Dp,
            killstreak: ap
          } = Tp;
          pp.recordPlayerKilled(null !== (gp = nB(zp)) && void 0 !== gp ? gp : EO, null !== (Zp = nB(Op)) && void 0 !== Zp ? Zp : EO, "number" === typeof ap ? ap : 0, "string" === typeof Dp ? Dp : "")
        })),
        gp = (0, ZD.l)(gz.yc.CustomKillfeed, (op => {
          const gp = (0, gD.i)(op);
          if (!(0, gD.e)(gp) || !(0, gD.e)(gp.killer) || !(0, gD.e)(gp.victim)) return;
          const {
            killer: Zp,
            victim: Tp,
            withItem: zp
          } = gp;
          pp.recordKillfeed(XB(Zp), XB(Tp), "string" === typeof zp ? zp : null)
        }));
      return () => {
        op(), gp()
      }
    }

    function WB(pp) {
      let op = null;
      const gp = () => {
        const {
          enableClipping: gp,
          clipDurationSeconds: Zp
        } = Ng.b.get("clientEscMenuOptions"), Tp = `${gp}:${Zp}`;
        Tp !== op && (op = Tp, pp.recorder.setPrefs(gp, Zp))
      };
      return gp(), (0, Dp.f)("appManagerUpdated|clientEscMenuOptions", gp)
    }
    const cB = "replayModule",
      GB = "recorderModule",
      wB = 64 << 20;

    function PB(pp, op, gp) {
      return function() {
        return pp.isStopped ? gp : op(...arguments)
      }
    }
    const HB = {
      open: () => Promise.reject(new Error(cO.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function uB() {
      return gp.e(89).then((() => gp(65303)))
    }

    function YB(pp) {
      (0, cO.h)({
        text: pp,
        type: "Error"
      })
    }
    class xB {
      constructor(pp) {
        this.deps = pp, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: op,
          api: Zp,
          core: Tp
        } = pp, Op = () => pp.memory().buffer, Dp = () => op.isStopped ? null : op.rings.cmd, ap = PB(op, ((pp, op) => Tp.H6(pp, op)), 0), Bp = () => Tp.Bpp();
        let Ip = null;
        this.replay = new iB({
          core: {
            zpp: PB(op, (pp => Tp.zpp(pp)), -1),
            H6: ap,
            Bpp: Bp,
            Tpp: PB(op, (pp => {
              Tp.Tpp(pp)
            }), void 0)
          },
          coreBuffer: Op,
          load: async () => (Ip = await gp.e(90).then((() => gp(65313))), Ip.loadReplayModule()),
          unload: () => {
            var pp;
            null === (pp = Ip) || void 0 === pp || pp.unloadReplayModule()
          },
          markTrapped: pp => Ip ? Ip.markReplayTrapped(pp) : new Error(String(pp)),
          staleOr: (op, gp, Zp) => pp.staleOr(cB, op, gp, Zp),
          crash: op => {
            pp.reportFault(cB, op)
          }
        });
        let lp = null;
        this.recorder = new va({
          core: {
            E1: PB(op, (pp => Tp.E1(pp)), 0),
            ppp: PB(op, (pp => Tp.ppp(pp)), 0),
            H6: ap,
            Bpp: Bp
          },
          coreCommand: (pp, op) => {
            var gp, Zp;
            return null !== (gp = null === (Zp = Dp()) || void 0 === Zp ? void 0 : Zp.writeCmd(pp, 0, op)) && void 0 !== gp && gp
          },
          coreBuffer: Op,
          load: async () => (lp = await uB(), lp.loadRecorderModule()),
          prefetch: () => {
            uB().then((pp => pp.prefetchRecorderModule())).catch((pp => {
              console.warn(`${MB} the recorder module didn't prefetch, so a save loads it:`, pp)
            }))
          },
          unload: () => {
            var pp;
            null === (pp = lp) || void 0 === pp || pp.unloadRecorderModule()
          },
          markTrapped: pp => lp ? lp.markRecorderTrapped(pp) : new Error(String(pp)),
          memoryBytes: () => {
            var pp, op;
            return null !== (pp = null === (op = lp) || void 0 === op ? void 0 : op.recorderMemoryBytes()) && void 0 !== pp ? pp : 0
          },
          staleOr: (op, gp) => pp.staleOr(GB, op, gp),
          crash: op => {
            pp.reportFault(GB, op)
          },
          allowed: () => !0 === pp.options.get("canRecordReplays"),
          failed: pp => {
            this.runtime.recorder.stopped(), YB(pp)
          },
          events: (pp, op) => {
            this.runtime.recorderEvents(pp, op)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: YB,
          unixNow: () => Date.now()
        });
        const bp = new QO({
          core: {
            Fpp: PB(op, (pp => Tp.Fpp(pp)), 0),
            gpp: PB(op, (() => {
              Tp.gpp()
            }), void 0),
            nb: PB(op, (() => Tp.nb()), 0),
            Opp: PB(op, (() => Tp.Opp()), 0)
          },
          buffer: Op,
          apiView: () => Zp.apiView,
          cmd: Dp,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new ea({
          api: Zp,
          cmd: Dp,
          loadHook: ta,
          onError: pp => {
            console.warn(`${MB} the recorded game's replay hooks:`, pp)
          }
        });
        const jp = new oD({
          client: bp,
          buffer: Op,
          setHoldDraws: pp => {
            op.setHoldDraws(pp)
          },
          notify: cO.h,
          onRecorderState: () => {
            var pp;
            null === (pp = (0, wO.d)()) || void 0 === pp || pp.recorderChanged()
          },
          onViewerChange: () => {
            var pp;
            null === (pp = (0, wO.d)()) || void 0 === pp || pp.viewerChanged()
          },
          onReplayOption: op => {
            ! function(pp, op) {
              var gp, Zp;
              const Tp = gz.vb[op.key];
              if (void 0 === Tp) return;
              let zp = null !== (gp = op.value) && void 0 !== gp ? gp : JSON.parse(JSON.stringify(null !== (Zp = AB.e[Tp]) && void 0 !== Zp ? Zp : null));
              if (null !== op.value && op.key < gz.ac.Environment && "string" === typeof zp) try {
                zp = JSON.parse(zp)
              } catch (Op) {
                return void console.warn(`${sB} a replay's ${Tp} isn't JSON`, Op)
              }
              pp.applyNewClientOptions({
                [Tp]: zp
              })
            }(pp.options, op)
          },
          onReplayUiEvent: kB,
          onReplayOpened: op => {
            this.entityHooks.opened((0, zp.Ob)(op)), pp.replayShaderPack(op)
          },
          meshPending: () => {
            var pp, gp;
            return null !== (pp = null === (gp = op.lastHeader) || void 0 === gp ? void 0 : gp.renderPending) && void 0 !== pp ? pp : 0
          },
          viewerOpen: GO.e,
          download: pp => {
            (0, mO.k)(pp)
          },
          canDownload: mO.i
        });
        this.runtime = jp, Zp.replay = jp.sink, (0, wO.o)(jp);
        const qp = new OD({
          live: () => {
            var pp;
            return !op.isStopped && !0 === (null === (pp = jp.currentViewer) || void 0 === pp ? void 0 : pp.inPlayback)
          },
          cmd: Dp,
          dragScale: iD
        });
        this.freecam = qp, (0, wO.k)(qp), this.recordedOptions = function(pp, op) {
          const gp = gz.vb,
            Zp = gp.map(((gp, Zp) => op.subscribe(gp, (op => {
              pp.setOption(Zp, op)
            }))));
          return {
            sendAll() {
              pp.setAllOptions(gp.map((pp => op.get(pp))))
            },
            stop() {
              for (const pp of Zp) pp()
            }
          }
        }(jp.recorder, pp.options), this.stops = [(0, bz.m)((pp => {
          qp.flush();
          try {
            this.replay.beforeFrame(pp)
          } catch (op) {
            this.deps.reportFault("replayFrame", op)
          }
        })), (0, bz.D)(((pp, op) => {
          try {
            this.recorder.afterFrame(), op && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (gp) {
            this.deps.reportFault("recorderFrame", gp)
          }
          try {
            jp.afterFrame(pp)
          } catch (gp) {
            this.deps.reportFault("replayRuntime", gp)
          }
        })), WB(jp), () => {
          this.recordedOptions.stop()
        }, mB(jp.recorder), (0, TD.f)((pp => {
          let {
            action: op,
            down: gp
          } = pp;
          var Zp;
          gp && (null === (Zp = (0, wO.d)()) || void 0 === Zp || Zp.keyDown(op))
        }))];
        const Cp = () => {
          const pp = jp.currentViewer;
          return !0 === (null === pp || void 0 === pp ? void 0 : pp.isOpen) ? pp : null
        };
        (0, WO.f)({
          open: (pp, op) => this.open(pp, op),
          replayKey: () => {
            var pp, op;
            return null !== (pp = null === (op = Cp()) || void 0 === op ? void 0 : op.id) && void 0 !== pp ? pp : null
          },
          maxBytes: wB,
          saveRefusal: () => {
            var pp, op;
            return null !== (pp = null === (op = Cp()) || void 0 === op ? void 0 : op.saveRefusal) && void 0 !== pp ? pp : null
          },
          encode: () => {
            var pp, op;
            return null !== (pp = null === (op = Cp()) || void 0 === op ? void 0 : op.save()) && void 0 !== pp ? pp : Promise.resolve(null)
          },
          fileHandle: () => {
            var pp, op;
            return null !== (pp = null === (op = jp.currentViewer) || void 0 === op ? void 0 : op.fileHandle) && void 0 !== pp ? pp : null
          },
          markSaved: (pp, op) => {
            var gp;
            null === (gp = jp.currentViewer) || void 0 === gp || gp.markSaved(pp, op)
          }
        })
      }
      netEvent(pp) {
        if ("connection" === pp.type)
          if (pp.phase === jp.G.Activated) {
            this.activeConn = pp.conn;
            const op = this.deps.sessionInfo(pp.conn);
            null !== op && (this.runtime.activated({
              lobbyType: (0, Jp.k)(op.lobbyName),
              gameNameWithVariation: op.gameNameWithVariation,
              lobbyName: op.lobbyName
            }), this.recordedOptions.sendAll())
          } else pp.phase !== jp.G.Left && pp.phase !== jp.G.Closed || pp.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const pp of this.stops) pp();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, wO.h)() === this.runtime && (0, wO.o)(null), (0, wO.e)() === this.freecam && (0, wO.k)(null), (0, WO.f)(HB), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(pp, op) {
        const {
          running: gp
        } = this.deps;
        if (gp.isStopped) throw new Error(cO.c.coreStopped.text);
        if (pp.byteLength > wB) throw new Error(cO.c.cantOpen.text);
        let Zp;
        try {
          Zp = await async function(pp) {
            const op = await pp.loadViewer();
            return op.inPlayback || (0, bz.L)().leaveGame(null), op
          }(this.runtime)
        } catch (Tp) {
          throw console.warn(`${MB} the replay viewer didn't load`, Tp), new Error(cO.c.viewerLoadFailed.text)
        }
        if (gp.isStopped) throw new Error(cO.c.coreStopped.text);
        await Zp.open(pp, op)
      }
    }
    var QB = gp(40642),
      EB = gp(40728),
      hB = gp(43132),
      tB = gp(43193),
      eB = gp(3341);

    function fB(pp) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const op = URL.createObjectURL(new Blob([pp], {
        type: "text/javascript"
      }));
      let gp;
      try {
        gp = new Worker(op)
      } catch (Zp) {
        throw URL.revokeObjectURL(op), Zp
      }
      return {
        worker: gp,
        stop: () => {
          gp.terminate(), URL.revokeObjectURL(op)
        }
      }
    }
    const KB = new class {
        constructor() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fB;
          this.start = pp, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(pp, op) {
          return new Promise(((gp, Zp) => {
            let Tp;
            try {
              var zp;
              Tp = null !== (zp = this.running) && void 0 !== zp ? zp : this.started()
            } catch (ap) {
              return void Zp(ap)
            }
            const Op = this.nextJob++;
            this.jobs.set(Op, {
              resolve: gp,
              reject: Zp
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Dp = pp.slice();
            Tp.worker.postMessage({
              job: Op,
              png: Dp.buffer,
              maxSide: op
            }, [Dp.buffer])
          }))
        }
        started() {
          const pp = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return pp.worker.onmessage = pp => {
            this.answered(pp.data)
          }, pp.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, pp.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = pp, pp
        }
        answered(pp) {
          const op = null !== pp && void 0 !== pp ? pp : {},
            gp = "number" === typeof op.job ? this.jobs.get(op.job) : void 0;
          if (void 0 === gp) return;
          this.jobs.delete(op.job);
          const {
            width: Zp,
            height: Tp,
            texels: zp
          } = op;
          "number" === typeof Zp && "number" === typeof Tp && zp instanceof Uint8Array && zp.length === Zp * Tp && Zp > 0 ? gp.resolve({
            texels: zp,
            width: Zp,
            height: Tp
          }) : gp.reject(new Error("string" === typeof op.error ? op.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(pp) {
          const op = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const gp = [...this.jobs.values()];
          this.jobs.clear();
          for (const Zp of gp) Zp.reject(null !== pp && void 0 !== pp ? pp : new Error("the R8 texels worker stopped"));
          null === op || void 0 === op || op.stop()
        }
      },
      NB = {
        takes: hB.w,
        decode: (pp, op) => KB.decode(pp, op),
        register: pp => {
          let {
            texels: op,
            width: gp,
            height: Zp
          } = pp;
          return (0, hB.n)(op, gp, Zp)
        }
      },
      pI = new Set;

    function oI(pp, op) {
      const gp = op instanceof Error ? op.message : String(op);
      !pI.has(gp) && pI.size < 4 && (pI.add(gp), console.warn(`skyTexels: ${pp} didn't decode to R8 texels; the stars load as bitmaps`, op))
    }
    const gI = [1e3, 3e3, 9e3],
      ZI = 1024;
    class TI {
      constructor(pp) {
        this.host = pp, this.sets = new Map, this.table = [], this.generation = 0, this.Eb = !1
      }
      onEvent(pp) {
        const op = function(pp) {
          if (pp.byteLength !== jp.Kd) return null;
          const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
          return {
            want: op.getUint16(0, !0),
            release: op.getUint16(2, !0)
          }
        }(pp);
        op && !this.Eb && (op.release !== jp.Md && this.release(op.release), op.want !== jp.Md && this.want(op.want))
      }
      reset(pp) {
        if (!this.Eb) {
          for (const [pp, op] of this.sets) "ready" === op.state && this.releaseAll(op.distinct), this.sets.delete(pp);
          this.table = pp, this.generation++
        }
      }
      dispose() {
        if (this.Eb) return;
        this.Eb = !0, this.generation++, this.table = [];
        const pp = [...this.sets.values()];
        this.sets.clear();
        let op = null;
        for (const Zp of pp)
          for (const pp of "ready" === Zp.state ? Zp.distinct : []) try {
            this.host.p_(pp)
          } catch (gp) {
            op ??= {
              error: gp
            }
          }
        if (op) throw op.error
      }
      isReady(pp) {
        var op;
        return "ready" === (null === (op = this.sets.get(pp)) || void 0 === op ? void 0 : op.state)
      }
      want(pp) {
        const op = this.sets.get(pp);
        if ("loading" === (null === op || void 0 === op ? void 0 : op.state)) return op.wanted = !0, void this.capAnswer(pp, op);
        if ("ready" === (null === op || void 0 === op ? void 0 : op.state)) return void this.host.sendReady(OI(pp, op.images, op.size));
        const gp = this.table[pp];
        if (!gp || 1 !== gp.urls.length && gp.urls.length !== gz.rc.CubeFaces) return this.host.sendReady(DI(pp)), void this.host.onLoadFailed(pp, "", new Error(`no image set ${pp}`));
        const Zp = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(pp, Zp), this.load(pp, gp, Zp, this.generation, 0), this.capAnswer(pp, Zp)
      }
      capAnswer(pp, op) {
        this.host.wait(4e3, (() => {
          this.sets.get(pp) === op && op.wanted && this.host.sendReady(DI(pp))
        }))
      }
      load(pp, op, gp, Zp, Tp) {
        const zp = [...new Set(op.urls)];
        Promise.allSettled(zp.map((pp => this.host.loadImage(pp, op)))).then((Op => {
          const Dp = Op.flatMap((pp => "fulfilled" === pp.status ? [pp.value] : [])),
            ap = Zp === this.generation && this.sets.get(pp) === gp,
            Bp = Op.findIndex((pp => "rejected" === pp.status));
          if (!ap || !gp.wanted) return this.Eb ? void this.releaseAfterDispose(Dp.map(zI)) : (this.releaseAll(Dp.map(zI)), void(ap && this.sets.delete(pp)));
          Bp < 0 ? this.loaded(pp, op, zp, Dp) : (this.releaseAll(Dp.map(zI)), this.host.sendReady(DI(pp)), Tp < gI.length ? this.host.wait(gI[Tp], (() => {
            Zp === this.generation && this.sets.get(pp) === gp && (gp.wanted ? this.load(pp, op, gp, Zp, Tp + 1) : this.sets.delete(pp))
          })) : (this.sets.delete(pp), this.host.onLoadFailed(pp, zp[Bp], Op[Bp].reason)))
        }))
      }
      loaded(pp, op, gp, Zp) {
        const [Tp] = Zp, zp = [Tp.width, Tp.height], Op = Zp.every((pp => pp.width === zp[0] && pp.height === zp[1])), Dp = op.urls.length === gz.rc.CubeFaces;
        if (!Op || zp[0] <= 0 || zp[1] <= 0 || zp[0] > 65535 || zp[1] > 65535 || Dp && zp[0] !== zp[1]) {
          this.releaseAll(Zp.map(zI)), this.sets.delete(pp), this.host.sendReady(DI(pp));
          const gp = Zp.map((pp => `${pp.width}x${pp.height}`));
          return void this.host.onLoadFailed(pp, op.urls[0], new Error(`set ${pp}'s images can't make its texture: ${gp.join(", ")}`))
        }
        const ap = op.urls.map((pp => Zp[gp.indexOf(pp)].id)),
          Bp = Zp.map(zI);
        this.sets.set(pp, {
          state: "ready",
          images: ap,
          distinct: Bp,
          size: zp
        }), this.host.sendReady(OI(pp, ap, zp))
      }
      release(pp) {
        const op = this.sets.get(pp);
        "loading" === (null === op || void 0 === op ? void 0 : op.state) ? op.wanted = !1: "ready" === (null === op || void 0 === op ? void 0 : op.state) && (this.releaseAll(op.distinct), this.sets.delete(pp))
      }
      releaseAll(pp) {
        for (const op of pp) this.host.p_(op)
      }
      releaseAfterDispose(pp) {
        for (const op of pp) try {
          this.host.p_(op)
        } catch {}
      }
    }

    function zI(pp) {
      return pp.id
    }

    function OI(pp, op, gp) {
      const Zp = new Uint8Array(gz.rc.SkyImagesReadyBytes),
        Tp = new DataView(Zp.buffer);
      return Tp.setUint16(0, pp, !0), Tp.setUint16(2, op.length, !0), Tp.setUint16(4, gp[0], !0), Tp.setUint16(6, gp[1], !0), op.slice(0, gz.rc.CubeFaces).forEach(((pp, op) => {
        Tp.setUint32(8 + 4 * op, pp, !0)
      })), Zp
    }

    function DI(pp) {
      const op = new Uint8Array(gz.rc.SkyImagesReadyBytes),
        gp = new DataView(op.buffer);
      return gp.setUint16(0, pp, !0), gp.setUint16(2, gz.rc.Failed, !0), op
    }
    let aI = Promise.resolve();
    async function BI(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NB;
      const {
        orientation: Zp
      } = op;
      let Tp;
      try {
        Tp = await (0, eB.E)(pp)
      } catch (Dp) {
        throw new hB.d("fetch", pp, {
          cause: Dp
        })
      }
      if (!0 === op.r8 && "none" === Zp && gp.takes()) {
        const op = await async function(pp, op, gp, Zp) {
          let Tp;
          try {
            Tp = await Zp.decode(pp, gp)
          } catch (Op) {
            return oI(op, Op), null
          }
          const zp = Zp.register(Tp);
          return null === zp ? (oI(op, new Error("the renderer no longer takes R8 texels")), null) : {
            id: zp,
            width: Tp.width,
            height: Tp.height
          }
        }(Tp, pp, 1024, gp);
        if (null !== op) return op
      }
      const zp = aI.then((() => async function(pp, op) {
        const gp = new Blob([pp.slice()]);
        let Zp = await createImageBitmap(gp, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: op
        });
        const Tp = ZI / Math.max(Zp.width, Zp.height);
        if (Tp < 1) {
          const pp = Zp;
          try {
            Zp = await createImageBitmap(pp, {
              resizeWidth: Math.max(1, Math.round(pp.width * Tp)),
              resizeHeight: Math.max(1, Math.round(pp.height * Tp)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            pp.close()
          }
        }
        return Zp
      }(Tp, Zp)));
      let Op;
      aI = zp.catch((() => {}));
      try {
        Op = await zp
      } catch (Dp) {
        throw new hB.d("decode", pp, {
          cause: Dp
        })
      }
      return {
        id: (0, hB.m)(Op),
        width: Op.width,
        height: Op.height
      }
    }
    var II = gp(2994),
      lI = gp(37594),
      bI = (gp(1017), gp(5707));
    const jI = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function qI(pp) {
      return pp.map((pp => pp.replace(jI, "/textures/skyBoxes/$1/1024/$2")))
    }
    const CI = II.f.length,
      iI = new Set([...II.f, "earth"]);

    function UI(pp) {
      const op = [],
        gp = [],
        Zp = (pp, Zp) => {
          if ("custom" === Zp.type) {
            gp.push({
              id: pp,
              kind: gz.rc.KindCustom,
              set: op.length,
              earth: null
            });
            const Tp = [Zp.px, Zp.py, Zp.pz, Zp.nx, Zp.ny, Zp.nz];
            op.push({
              urls: qI(Tp),
              orientation: "none"
            })
          } else gp.push({
            id: pp,
            kind: gz.rc.KindEarth,
            set: 0,
            earth: Zp
          })
        };
      II.f.forEach(((op, gp) => {
        var Tp;
        Zp(gp, null !== (Tp = rI(pp[op])) && void 0 !== Tp ? Tp : lI.q[op])
      }));
      const Tp = rI(pp.earth);
      "earth" === (null === Tp || void 0 === Tp ? void 0 : Tp.type) && Zp(CI, Tp);
      const zp = new TextEncoder,
        Op = [],
        Dp = [];
      for (const [jp, qp] of Object.entries(pp)) {
        const pp = iI.has(jp) ? null : rI(qp);
        if (null === pp) continue;
        const op = zp.encode(jp);
        op.length > 255 ? Dp.push(`Ignoring texture pack skybox ${jp}, whose name is over 255 bytes`) : Op.length === gz.rc.MaxAdded ? Dp.push(`Ignoring texture pack skybox ${jp}, past the ${gz.rc.MaxAdded} skies a pack can add`) : (Op.push(op), Zp(gz.rc.AddedId, pp))
      }
      const ap = op.length;
      op.push({
        urls: lI.h.map((pp => lI.l + pp)),
        orientation: "none",
        r8: !0
      }), op.push({
        urls: [lI.p],
        orientation: "flipY"
      }), op.push({
        urls: [lI.e],
        orientation: "flipY"
      });
      const Bp = gz.rc.SkyTableHeaderBytes + gp.length * gz.rc.SkyTableEntryBytes,
        Ip = new Uint8Array(Bp + Op.reduce(((pp, op) => pp + 1 + op.length), 0)),
        lp = new DataView(Ip.buffer);
      lp.setUint16(0, ap, !0), lp.setUint16(2, ap + 1, !0), lp.setUint16(4, ap + 2, !0), lp.setUint16(6, gp.length, !0), gp.forEach(((pp, op) => {
        const gp = gz.rc.SkyTableHeaderBytes + op * gz.rc.SkyTableEntryBytes;
        lp.setUint16(gp, pp.id, !0), lp.setUint8(gp + 2, pp.kind);
        const Zp = gp + 4;
        pp.earth ? function(pp, op, gp) {
          const Zp = pp;
          let Tp = 0,
            zp = 0;
          for (const [Op, Dp] of dI) {
            const pp = Zp[Op];
            "number" === typeof pp && Number.isFinite(pp) && (op.setFloat32(gp + 4 * Dp, pp, !0), Tp |= 1 << Dp)
          }
          for (const [Op, Dp, ap] of VI) {
            const pp = Zp[Op];
            Array.isArray(pp) && 3 === pp.length && pp.every((pp => "number" === typeof pp && Number.isFinite(pp))) && (pp.forEach(((pp, Zp) => {
              op.setFloat32(gp + ap + 4 * Zp, pp, !0)
            })), Tp |= Dp)
          }
          vI.forEach(((pp, zp) => {
            let [Op, Dp] = pp;
            const ap = Zp[Op];
            "number" === typeof ap && Number.isFinite(ap) && (op.setFloat32(gp + gz.u.CameraOffsetAt + 4 * zp, ap, !0), Tp |= Dp)
          }));
          for (const [Op, Dp] of SI) {
            const pp = Zp[Op];
            null !== pp && void 0 !== pp && (Tp |= Dp, pp && (zp |= Dp >>> 14))
          }
          op.setUint32(gp + gz.u.PresentAt, Tp, !0), op.setUint8(gp + gz.u.FlagsAt, zp)
        }(pp.earth, lp, Zp) : lp.setUint16(Zp, pp.set, !0)
      }));
      let bp = Bp;
      for (const jp of Op) Ip[bp] = jp.length, Ip.set(jp, bp + 1), bp += 1 + jp.length;
      return {
        payload: Ip,
        sets: op,
        leftOut: Dp
      }
    }

    function rI(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const op = pp;
      if ("earth" === op.type) return pp;
      return "custom" === op.type && ["px", "py", "pz", "nx", "ny", "nz"].every((pp => {
        const gp = op[pp];
        return "string" === typeof gp && gp.length > 0
      })) ? pp : null
    }
    const dI = [
        ["inclination", gz.u.Inclination],
        ["turbidity", gz.u.Turbidity],
        ["luminance", gz.u.Luminance],
        ["rayleigh", gz.u.Rayleigh],
        ["mieCoefficient", gz.u.MieCoefficient],
        ["mieDirectionalG", gz.u.MieDirectionalG],
        ["distance", gz.u.Distance],
        ["azimuth", gz.u.Azimuth]
      ],
      VI = [
        ["sunPosition", gz.u.SunPosition, gz.u.SunPositionAt],
        ["up", gz.u.Up, gz.u.UpAt],
        ["vertexTint", gz.u.VertexTint, gz.u.VertexTintAt]
      ],
      vI = [
        ["xCameraOffset", gz.u.CameraOffsetX],
        ["yCameraOffset", gz.u.CameraOffsetY],
        ["zCameraOffset", gz.u.CameraOffsetZ]
      ],
      SI = [
        ["useSunPosition", gz.u.UseSunPosition],
        ["dithering", gz.u.Dithering],
        ["infiniteDistance", gz.u.InfiniteDistance]
      ];

    function RI(pp, op, gp) {
      const Zp = new AI({
        writeCmd: pp,
        warn: op,
        followPack: FI(gp, op)
      });
      return Zp.start(), Zp
    }

    function FI(pp, op) {
      return gp => {
        let Zp = () => {};
        const Tp = pp((pp => {
          Zp(), Zp = () => {}, null !== pp ? Zp = pp.subscribe((pp => {
            gp(function(pp, op, gp) {
              if ("object" !== typeof pp || null === pp) return null;
              const Zp = pp.skyBoxes;
              if ("object" !== typeof Zp || null === Zp) return null;
              if ("player" === op) return Zp;
              return Object.fromEntries(Object.entries(Zp).filter((pp => {
                let [op, Zp] = pp;
                return !! function(pp) {
                  if ("object" !== typeof pp || null === pp) return !1;
                  return "earth" === pp.type || Object.entries(pp).every((pp => {
                    let [op, gp] = pp;
                    return "type" === op || ("" === (Zp = gp) || null !== function(pp) {
                      var op, gp, Zp;
                      return "string" !== typeof pp ? null : null !== (op = null === (gp = yI.exec(pp)) || void 0 === gp || null === (Zp = gp.groups) || void 0 === Zp ? void 0 : Zp.base64) && void 0 !== op ? op : null
                    }(Zp));
                    var Zp
                  }))
                }(Zp) || (gp(`Ignoring texture pack skybox ${op}, whose faces are not all data URLs`, null), !1)
              })))
            }(pp.pack, null === pp.gameSource ? "player" : "customGame", op))
          })) : gp(null)
        }));
        return () => {
          Tp(), Zp()
        }
      }
    }
    class AI {
      constructor(pp) {
        var op, gp, Zp;
        this.host = pp, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Eb = !1, this.wait = null !== (op = pp.wait) && void 0 !== op ? op : (pp, op) => {
          setTimeout(op, pp)
        }, this.loader = new TI({
          loadImage: null !== (gp = pp.loadImage) && void 0 !== gp ? gp : BI,
          p_: null !== (Zp = pp.p_) && void 0 !== Zp ? Zp : hB.t,
          sendReady: pp => {
            this.queue.push({
              kind: gz.rc.SkyImagesReady,
              payload: pp
            })
          },
          onLoadFailed: (op, gp, Zp) => {
            pp.warn(`sky image set ${op} (${gp}) didn't load: the last sky stays`, Zp)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(tB.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((pp => {
          this.write(null !== pp && void 0 !== pp ? pp : {})
        }))
      }
      onEvent(pp) {
        this.loader.onEvent(pp)
      }
      drain() {
        if (0 === this.queue.length) return;
        let pp = 0;
        for (; pp < this.queue.length && this.host.writeCmd(this.queue[pp].kind, 0, this.queue[pp].payload);) pp++;
        pp > 0 && this.queue.splice(0, pp)
      }
      dispose() {
        this.Eb = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(pp) {
        if (this.Eb) return;
        const op = UI(pp);
        if (!(this.written && (gp = this.written, Zp = op, gp.payload.length === Zp.payload.length && gp.payload.every(((pp, op) => pp === Zp.payload[op])) && gp.sets.length === Zp.sets.length && gp.sets.every(((pp, op) => {
            const gp = Zp.sets[op];
            return pp.orientation === gp.orientation && pp.urls.length === gp.urls.length && pp.urls.every(((pp, op) => pp === gp.urls[op]))
          }))))) {
          var gp, Zp;
          for (const pp of op.leftOut) this.host.warn(pp, null);
          this.written = op, this.loader.reset(op.sets), this.queue = this.queue.filter((pp => pp.kind !== gz.rc.SkyImagesReady)), this.queue.push({
            kind: gz.rc.SkyTable,
            payload: op.payload
          })
        }
      }
    }
    const yI = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var sI = gp(3909),
      JI = gp(3905),
      LI = gp(1001),
      kI = gp(914),
      MI = gp(5641),
      nI = gp(5666),
      XI = gp(973),
      mI = gp(976),
      WI = gp(5704),
      cI = gp(5732),
      GI = gp(5749),
      wI = gp(5856),
      PI = gp(828),
      HI = gp(5590),
      uI = gp(5847),
      YI = gp(1064),
      xI = gp(5574),
      QI = gp(41012),
      EI = gp(40963),
      hI = gp(1826);
    class tI {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, ZD.l)(sz.K, (pp => {
          this.onReply((0, gD.f)(sz.K, pp), performance.now())
        }))
      }
      onFrame(pp, op) {
        null === this.id ? this.id = pp : pp !== this.id && (this.id = pp, this.sentMs = document.hidden ? null : op)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(pp, op) {
        pp === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(op - this.sentMs), (0, hI.k)(this.roundTripMs, op), this.sentMs = null)
      }
      take() {
        const pp = this.roundTripMs;
        return this.roundTripMs = null, pp
      }
      stop() {
        this.stopReplies()
      }
    }
    class eI {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(pp, op, gp, Zp) {
        const Tp = pp - this.sampled >>> 0,
          zp = op - this.timed >>> 0,
          Op = gp - this.frameUs >>> 0,
          Dp = this.primed;
        return this.sampled = pp, this.timed = op, this.frameUs = gp, this.primed = !0, !(!Dp || Tp > 64 || zp > 64) && (Zp && Op <= 1e6 * zp && (this.windowTimed += zp, this.windowUs += Op), Zp && Tp > 0)
      }
      reset() {}
      snapshotAndReset() {
        const pp = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: pp,
          submitToDoneMs: null
        }
      }
    }
    const fI = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class KI {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(pp, op) {
        const gp = Math.min(4096, this.count + op);
        this.samples.fill(pp, this.count, gp), this.count = gp
      }
      clear() {
        this.count = 0
      }
      take() {
        const pp = this.count;
        if (this.count = 0, pp < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const op = this.samples.subarray(0, pp).sort(),
          gp = gp => op[Math.min(pp - 1, Math.floor(gp * pp))];
        return {
          lagP50Ms: gp(.5),
          lagP90Ms: gp(.9)
        }
      }
    }
    class NI {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(pp) {
        "held" === pp ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const pp = this.held + this.drawn,
          op = pp >= 60 ? this.held / pp : null;
        return this.clear(), op
      }
    }
    class pl {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new KI, this.frames = new NI
      }
      onFrame(pp, op, gp) {
        const Zp = pp.headerWord(gz.J.Pacing),
          Tp = pp.headerWord(gz.J.PacingLagUs),
          zp = (Zp >>> gz.ab.LagsShift) - (this.word >>> gz.ab.LagsShift) & gz.ab.CountMask,
          Op = zp > 0 ? (Tp - this.lagUs >>> 0) / zp / 1e3 : 0,
          Dp = this.primed && zp <= 64 && Op <= 6e4;
        this.word = Zp, this.lagUs = Tp, this.primed = !0, op && this.atDefault() && (Dp && zp > 0 && this.lags.add(Op, zp), "paced" === gp ? this.frames.add("held") : "drawn" === gp && this.frames.add("drawn"))
      }
      onPeekHeld(pp) {
        pp && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & gz.ab.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(pp) {
        return pp ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), fI)
      }
    }
    var ol = gp(5694),
      gl = gp(1682),
      Zl = gp(2147),
      Tl = gp(7411);
    const zl = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Ol {
      constructor(pp) {
        this.deps = pp, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.hiddenAtMs = pp.startedHiddenAtMs, this.hiddenFromStart = pp.startedHiddenAtMs >= 0
      }
      visibilityChanged(pp, op) {
        if (pp) return this.end(op, !0), this.hiddenAtMs = op, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const gp = op - this.hiddenAtMs,
          Zp = this.hiddenFromStart;
        this.hiddenAtMs = -1, this.hiddenFromStart = !1;
        const Tp = this.deps.menuOpen(),
          zp = Tp && !this.menuSeen;
        this.menuSeen ||= Tp, !this.deps.sampled || gp < 1e3 || this.sent >= 5 || (this.show = {
          showMs: op,
          hiddenMs: gp,
          startedHidden: Zp,
          menuOpen: Tp,
          firstMenuShow: zp,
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
      animationFrame(pp) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const op = this.show;
        if (null !== op) {
          if (op.firstRafMs < 0) op.firstRafMs = pp;
          else {
            const gp = pp - op.lastRafMs;
            op.firstGapMs < 0 && (op.firstGapMs = gp), op.longestGapMs = Math.max(op.longestGapMs, gp)
          }
          op.lastRafMs = pp, pp - op.showMs >= 2e3 && this.end(pp, !1)
        }
      }
      frameRan(pp, op) {
        const gp = this.show;
        null !== gp && ("skipped" === op ? gp.frameSkipped = !0 : (0, Tl.b)(op) && gp.coreRenderUs < 0 && (gp.coreRenderUs = pp.headerWord(gz.J.RenderUs)))
      }
      stop() {
        var pp, op;
        null === (pp = this.show) || void 0 === pp || null === (op = pp.longFrames) || void 0 === op || op.stop(), this.show = null
      }
      end(pp, op) {
        const gp = this.show;
        if (null === gp) return;
        this.show = null, this.sent++;
        const Zp = {
          hidden_ms: Math.round(gp.hiddenMs),
          window_ms: Math.round(pp - gp.showMs)
        };
        gp.firstRafMs >= 0 && (Zp.show_to_first_raf_ms = Math.round(Math.max(0, gp.firstRafMs - gp.showMs))), gp.firstGapMs >= 0 && (Zp.first_gap_ms = Math.round(gp.firstGapMs), Zp.longest_gap_2s_ms = Math.round(gp.longestGapMs)), null !== gp.longFrames && (Zp.loaf_blocking_2s_ms = Math.round(gp.longFrames.blockingBetween(gp.showMs, Math.min(pp, gp.showMs + 2e3))), gp.longFrames.stop()), gp.coreRenderUs >= 0 && (Zp.core_render_us = gp.coreRenderUs), this.deps.send({
          values: Zp,
          context: {
            client: "wasm",
            renderer: zl[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== gp.lossesAtShow),
            frame_skipped: String(gp.frameSkipped),
            menu_open_at_show: String(gp.menuOpen),
            first_menu_show_this_page: String(gp.firstMenuShow),
            in_game: String(gp.inGame),
            rehid: String(op),
            started_hidden: String(gp.startedHidden)
          }
        })
      }
    }

    function Dl() {
      var pp, op;
      if ("undefined" === typeof PerformanceObserver || null === (pp = null === (op = PerformanceObserver.supportedEntryTypes) || void 0 === op ? void 0 : op.includes("long-animation-frame")) || void 0 === pp || !pp) return null;
      const gp = [],
        Zp = pp => {
          gp.push(...pp)
        },
        Tp = new PerformanceObserver((pp => {
          Zp(pp.getEntries())
        }));
      return Tp.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(pp, op) {
          Zp(Tp.takeRecords());
          let zp = 0;
          for (const Zp of gp) Zp.startTime + Zp.duration > pp && Zp.startTime < op && (zp += Zp.blockingDuration);
          return zp
        },
        stop() {
          Tp.disconnect()
        }
      }
    }
    var al = gp(38054),
      Bl = gp(43072),
      Il = gp(38046),
      ll = gp(5668),
      bl = gp(5716);
    const jl = {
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

    function ql(pp) {
      return new Cl(pp)
    }
    class Cl {
      constructor(pp) {
        this.shell = pp, this.tracker = new nI.b, this.gpu = new eI, this.pacing = new pl, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new tI, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new ol.b(this.tracker, ((pp, op, gp, Zp) => {
          this.shell.mainStalled(pp, op, gp, Zp)
        }), (pp => this.shell.Gk(pp))), this.showFrames = void 0, this.onVisibility = pp => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, pp.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(pp) {
          const op = gl.thisPageLoadSampled;
          let gp = 0;
          op && "webgpu" !== pp.backend && pp.canvas.addEventListener("webglcontextlost", (() => {
            gp++
          }));
          return new Ol({
            sampled: op,
            backend: pp.backend,
            menuOpen: Zl.r,
            inGame: () => pp.inGame(),
            renderLosses: () => gp + YI.O.inPage(),
            startedHiddenAtMs: document.hidden ? performance.now() : -1,
            longFrames: Dl,
            send: pp => {
              let {
                values: op,
                context: gp
              } = pp;
              (0, gl.logClientMeasurement)("tab_show_frames", op, gp)
            }
          })
        }(pp), (0, al.c)(pp.backend, pp.canvas, pp.adapterVendor), this.tracker.start((() => !pp.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, ll.e)("wasm", (() => {
          const {
            n: op,
            sampleCount: gp
          } = (0, Bl.d)();
          return `${pp.backend}, quality steps aim at up to ${bl.d.target.maxFps} fps, pixel n ${op}, msaa ${gp}`
        }), (op => {
          op.setLoadCounts(pp.readLoadCounts), this.frameDebug = op
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(pp) {
        var op;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(pp), this.tracker.onAnimationFrame(pp), null === (op = this.frameDebug) || void 0 === op || op.animationFrame()
      }
      sendsWent(pp, op, gp) {
        this.ping.onFrame(pp.headerWord(gz.J.PingSent), op), this.sendsStartMs = op, this.sendsEndMs = gp
      }
      frameRan(pp, op, gp, Zp) {
        var Tp;
        this.ping.onFrame(pp.headerWord(gz.J.PingSent), gp);
        const zp = this.tracker;
        this.pacing.onFrame(pp, zp.isSampling(), Zp);
        const Op = pp.headerWord(gz.J.TickUs) / 1e3 + (0, bz.M)();
        var Dp;
        (zp.Qv(Op), this.showFrames.frameRan(pp, Zp), null === (Tp = this.frameDebug) || void 0 === Tp || Tp.wasmFrame(pp, op, gp, Zp, zp.isSampling(), Op), null !== this.game) && (null === (Dp = this.frameDebug) || void 0 === Dp || Dp.inGame());
        const ap = this.sendsStartMs >= op ? this.sendsEndMs - this.sendsStartMs : 0,
          Bp = Math.max(0, gp - op - Op - ap);
        if ("drawn" !== Zp) return void("paced" === Zp ? (this.pacedCpuMs += Bp, this.mainStall.paced()) : "skipped" === Zp && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(op), zp.onFrameStart(op);
        this.gpu.onFrame(pp.headerWord(gz.J.GpuSampled), pp.headerWord(gz.J.GpuTimed), pp.headerWord(gz.J.GpuFrameUs), zp.isSampling()) && zp.onGpuSampleStarted(), zp.onFrameCpu(Bp + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(op)
      }
      framePaced() {
        var pp;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (pp = this.frameDebug) || void 0 === pp || pp.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const pp of this.timers) clearInterval(pp);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const pp = this.shell.joinedGame();
        if (pp !== this.game) {
          const gp = null === this.game;
          var op;
          if (this.game = pp, null !== pp) null === (op = this.frameDebug) || void 0 === op || op.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, gp ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== pp
      }
      countFpsFrame(pp) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = pp
        }
        this.fpsFrames++;
        const op = pp - this.fpsSpanStartMs;
        if (!(op < GI.c)) {
          if (!document.hidden) {
            const gp = 1e3 * this.fpsFrames / op;
            this.firstSpanFps ??= gp, this.initialFps = this.firstSpanFps, this.fpsOverTime = gp, (0, hI.g)(gp, pp)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = pp
        }
      }
      flush() {
        const pp = this.followGame(),
          {
            cpuFrameMs: op,
            refreshHz: gp,
            cpuBottleneck: Zp,
            frameIntervalCv: Tp,
            ...zp
          } = this.tracker.snapshotAndReset(),
          Op = this.shell.inGame(),
          Dp = Op && this.inGameAtLastFlush,
          ap = Dp ? zp : (0, MI.f)(zp),
          Bp = this.pacing.snapshotAndReset(Dp);
        this.inGameAtLastFlush = Op, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Ip = this.shell.shaderPackSpotFrames(),
          lp = this.spotFramesAtLastFlush,
          bp = null !== Ip && null !== lp && Ip !== lp && Ip > 0;
        if (this.spotFramesAtLastFlush = Ip, !pp || !this.shell.canSend()) return;
        const qp = performance.now(),
          ip = (0, cI.u)((0, cI.t)(qp), this.unsentPage),
          Up = function(pp, op, gp, Zp, Tp, zp, Op, Dp) {
            var ap, Bp, Ip, lp, bp;
            let jp = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
            const qp = {},
              {
                canvas: Cp
              } = pp,
              ip = (0, WI.e)({
                refreshHz: op.refreshHz,
                msaa: pp.msaa(),
                autoMsaaOff: (0, Il.d)()
              });
            for (const Up of (0, JI.d)()) {
              const rp = Up.name;
              let dp;
              if ((0, LI.ub)(rp)) dp = (0, cI.e)(rp);
              else if ((0, cI.g)(rp)) dp = Dp[rp];
              else if ((0, WI.h)(rp)) dp = ip[rp];
              else switch (rp) {
                case "fps":
                  dp = Zp;
                  break;
                case "DB":
                  dp = Tp;
                  break;
                case "bB":
                  dp = (0, bI.w)((0, Bl.d)().n);
                  break;
                case "jB":
                  dp = Math.max(Cp.width, Cp.height);
                  break;
                case "qB":
                  dp = Math.min(Cp.width, Cp.height);
                  break;
                case "CB":
                  dp = navigator.hardwareConcurrency || null;
                  break;
                case "iB":
                  dp = (0, ID.getWebGpuSupported)();
                  break;
                case "UB":
                  dp = null === pp.fallbackReason ? null : jl[pp.fallbackReason];
                  break;
                case "rB":
                  dp = op.cpuFrameMs;
                  break;
                case "dB":
                  dp = op.refreshHz;
                  break;
                case "VB":
                  dp = op.cpuBottleneck;
                  break;
                case "vB":
                  dp = op.frameIntervalCv;
                  break;
                case "SB":
                  dp = op.frameMs;
                  break;
                case "RB":
                  dp = op.tickMs;
                  break;
                case "LB":
                  dp = op.mainBusyShare;
                  break;
                case "kB":
                  dp = op.mainProbeDelayMs;
                  break;
                case "FB":
                  dp = op.longAnimationFramesPerMin;
                  break;
                case "AB":
                  dp = op.longAnimationFrameTimeShare;
                  break;
                case "yB":
                  dp = op.longAnimationFrameScriptShare;
                  break;
                case "sB":
                  dp = op.framesOver50msPerMin;
                  break;
                case "JB":
                  dp = op.framesOver100msPerMin;
                  break;
                case "nB":
                  dp = op.gpuPassMs;
                  break;
                case "XB":
                  dp = op.gpuSubmitToDoneMs;
                  break;
                case "mB":
                  dp = gp.lagP50Ms;
                  break;
                case "WB":
                  dp = gp.lagP90Ms;
                  break;
                case "cB":
                  dp = gp.heldShare;
                  break;
                case "eB":
                  dp = (0, sI.i)(zp);
                  break;
                case "lB":
                  dp = Op;
                  break;
                case "GB":
                case "wB":
                case "PB":
                case "HB":
                case "uB":
                case "YB":
                case "xB":
                case "QB":
                case "EB":
                case "hB":
                case "tB":
                case "fB":
                case "NB":
                case "pI":
                case "oI":
                  dp = null;
                  break;
                case "CI":
                  dp = (0, ID.getPlatformType)();
                  break;
                case "iI":
                  dp = (0, ID.getGpuVendor)();
                  break;
                case "UI":
                  dp = QI.b[pp.backend];
                  break;
                case "rI":
                  dp = (0, PI.e)();
                  break;
                case "dI":
                  dp = (0, ID.getOperatingSystem)();
                  break;
                case "VI":
                  dp = (0, ID.getTrafficSource)();
                  break;
                case "vI":
                  dp = null !== (ap = Ng.b.get("gameEntrySource")) && void 0 !== ap ? ap : kI.j;
                  break;
                case "SI":
                  dp = null !== (Bp = op.frameLimiter) && void 0 !== Bp ? Bp : kI.j;
                  break;
                case "RI":
                  dp = (0, XI.m)();
                  break;
                case "FI":
                  dp = null !== (Ip = (0, mI.i)()) && void 0 !== Ip ? Ip : kI.j;
                  break;
                case "AI":
                  dp = (0, XI.e)(Cp.width, Cp.height);
                  break;
                case "yI":
                  dp = (0, JI.e)(-(new Date).getTimezoneOffset());
                  break;
                case "mI":
                  dp = null !== (lp = pp.fallbackReason) && void 0 !== lp ? lp : kI.j;
                  break;
                case "GI":
                  dp = "ready";
                  break;
                case "wI":
                  dp = (0, ID.getSoftwareRenderer)();
                  break;
                case "JI":
                  dp = (0, HI.e)();
                  break;
                case "LI":
                  dp = (0, uI.g)().replayState;
                  break;
                case "kI":
                  dp = (0, uI.g)().replaySelection;
                  break;
                case "MI":
                  dp = null !== pp.shaderPackReach() ? "true" : "false";
                  break;
                case "nI":
                  dp = xI.shaderPackPage.presetLabel(null !== pp.shaderPackReach());
                  break;
                case "XI": {
                  const op = pp.shaderPackImpl();
                  dp = null === op ? "none" : (0, EI.g)(op, jp);
                  break
                }
                case "HI":
                  dp = null !== (bp = pp.shaderPackReach()) && void 0 !== bp && bp.sceneDepth ? "true" : "false";
                  break;
                case "uI": {
                  const op = pp.shaderPackReach();
                  dp = null !== op && void 0 !== op && op.sunShadow ? "all" : null !== op && void 0 !== op && op.airShadow ? "air" : "none";
                  break
                }
                case "YI":
                  dp = YI.K;
                  break;
                case "fI":
                  dp = (0, cI.k)();
                  break;
                case "KI":
                  dp = wI.e;
                  break;
                case "sI": {
                  const op = pp.KJ();
                  dp = null === op ? kI.j : String(op);
                  break
                }
                case "WI":
                case "cI":
                  dp = kI.j;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${rp}`)
              }
              if (void 0 === dp) throw new Error(`Metric ${rp} has no value`);
              qp[rp] = dp
            }
            return qp
          }(this.shell, {
            cpuFrameMs: op,
            refreshHz: gp,
            cpuBottleneck: Zp,
            frameIntervalCv: Tp,
            ...ap
          }, Bp, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), ip, bp);
        if (rp = this.shell.writeCmd, dp = jp.Hd, Vp = function(pp) {
            const op = (0, Rg.i)((0, gT.f)(pp)),
              gp = new Uint8Array(Cp.Md.BYTES + op.length);
            return new DataView(gp.buffer).setUint16(0, gT.c.AnalyticsUpdate, !0), gp.set(op, Cp.Md.BYTES), gp
          }(Up), (0, pT.b)(), !rp(Cp.n.Send, dp, Vp)) return this.unsentPage = ip, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var rp, dp, Vp;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, sI.f), (0, cI.q)(Up, "wasm", qp)
      }
    }
    var il = gp(55),
      Ul = gp(1894),
      rl = gp(4709),
      dl = gp(1281),
      Vl = gp(848),
      vl = gp(41474),
      Sl = gp(7443);
    const Rl = new Set(["forward", "backward", "left", "right"].flatMap((pp => il.j[pp]))),
      Fl = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Al {
      constructor(pp) {
        this.deps = pp, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(pp, op, gp) {
        const Zp = yl(pp, op);
        !this.reported && null !== Zp && this.deps.inTouchLayout() && (this.held.add(Zp), this.keys.add(`${pp||"none"}/${op}`), this.since ??= gp)
      }
      keyUp(pp, op) {
        const gp = yl(pp, op);
        null !== gp && this.held.delete(gp), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(pp) {
        if (this.reported || null === this.since) return;
        const op = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === op) return void this.releaseAll();
        if (pp - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, op)), this.padInHold ||= this.deps.padActive(), pp - this.since < 1500) return;
        const gp = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, gp || this.stillHolds++, (gp || this.stillHolds >= 3) && (this.reported = !0, this.deps.bl({
          moved: gp,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (gp ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function yl(pp, op) {
      if ("" !== pp) return Rl.has(pp) ? pp : null;
      const gp = op.toLowerCase();
      return Fl.has(gp) ? gp : null
    }

    function sl() {
      const pp = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((pp => pp ? [pp.id.slice(0, 60)] : []));
      return pp.length > 0 ? pp.join(" | ") : "none"
    }

    function Jl(pp) {
      const op = pp.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, gl.logClientLineFromEveryPage)(op, {
        ...(0, dl.c)(),
        client: "wasm",
        keys: pp.keys.slice(0, 120),
        holds: String(pp.holds),
        max_speed: pp.maxSpeed.toFixed(2),
        active_device: Ng.b.get("activeInputDevice"),
        pads: sl().slice(0, 160),
        pad_holds: String(pp.padHolds),
        focused: String(document.hasFocus()),
        site: Vl.siteUsed,
        mobile: String((0, ID.isMobile)()),
        rI: (0, PI.e)(),
        android: String((0, rl.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, rl.d)(navigator.userAgent))
      })
    }

    function Ll(pp) {
      const op = new Al({
        speed: () => function(pp) {
          if (null === pp || void 0 === pp || !pp.isCoreRunning || !pp.localPlayerAlive()) return null;
          const op = pp.api.apiView;
          return Math.hypot(Cp.u.localVel(op, 0, 0), Cp.u.localVel(op, 0, 2))
        }(pp()),
        inTouchLayout: () => Ng.b.get("isTouchScreen") && "inGame" === Ng.b.get("gameState") && !(0, Zl.r)(),
        joystickPushed: vl.g,
        padActive: Ul.j,
        bl: Jl
      });
      let gp = 0;
      const Zp = () => {
          window.clearInterval(gp), gp = 0
        },
        Tp = pp => {
          pp.repeat || (0, Sl.g)(pp.target) || (op.keyDown(pp.code, pp.key, performance.now()), op.timing && 0 === gp && (gp = window.setInterval((() => {
            op.sample(performance.now()), op.done ? Dp() : op.timing || Zp()
          }), 100)))
        },
        zp = pp => {
          op.keyUp(pp.code, pp.key)
        },
        Op = () => {
          op.releaseAll()
        };
      window.addEventListener("keydown", Tp, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", zp, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", Op);
      const Dp = () => {
        Zp(), window.removeEventListener("keydown", Tp, {
          capture: !0
        }), window.removeEventListener("keyup", zp, {
          capture: !0
        }), window.removeEventListener("blur", Op)
      };
      return Dp
    }
    var kl = gp(44237);

    function Ml(pp, op, gp) {
      const Zp = new Map;
      return function(pp, op, gp) {
        var Zp, Tp, zp, Op, Dp, ap, Bp;
        const Ip = (0, kl.d)(pp, op, gp[0], gp[1], gp[2]),
          lp = Ip ? null !== (Zp = Ip.textCell) && void 0 !== Zp ? Zp : Ip.rect.anchor : gp,
          bp = op(lp[0], lp[1], lp[2]);
        return {
          pos: [gp[0], gp[1], gp[2]],
          noticeboardSpan: Ip && {
            width: Ip.rect.width,
            height: Ip.rect.height
          },
          text: null !== (Tp = null === bp || void 0 === bp || null === (zp = bp.persisted) || void 0 === zp || null === (Op = zp.shared) || void 0 === Op ? void 0 : Op.text) && void 0 !== Tp ? Tp : "",
          textSize: null !== (Dp = null === bp || void 0 === bp || null === (ap = bp.persisted) || void 0 === ap || null === (Bp = ap.shared) || void 0 === Bp ? void 0 : Bp.textSize) && void 0 !== Dp ? Dp : null
        }
      }(((pp, gp, Zp) => op.SO(pp, gp, Zp)), ((op, gp, Tp) => {
        const zp = `${op},${gp},${Tp}`;
        return Zp.has(zp) || Zp.set(zp, (0, YZ.b)(pp, op, gp, Tp)), Zp.get(zp)
      }), gp)
    }

    function nl(pp) {
      if (pp === dO.c) return 0;
      const op = (0, RO.d)(pp);
      if (void 0 !== op && op <= lz.MAX_BLOCK_ID) return op;
      const gp = (0, RO.d)(pp.split("|")[0]);
      if (void 0 !== gp && gp <= lz.MAX_BLOCK_ID && (0, lz.rootMetaDescOf)(gp) === pp) return gp;
      throw new Error(`Invalid block name. You sent ${pp}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Xl = gp(43068);

    function ml(pp) {
      const op = null !== pp && 0 !== (Cp.u.playerFlags(pp.api.apiView, 0) & Cp.td.CursorAim);
      op !== (0, Xl.p)() && (0, Xl.C)(op, null !== pp)
    }

    function Wl(pp) {
      return (0, yz.c)(sz.D, pp)
    }
    var cl = gp(43258);
    const Gl = new class {
      constructor(pp) {
        this.importGame = pp, this.loads = new Map, this.loaded = new Map
      }
      load(pp) {
        const op = (0, zp.Ob)(pp);
        if (!Op.has(op)) return Promise.resolve(void 0);
        let gp = this.loads.get(op);
        return gp || (gp = this.importGame(op).then((pp => {
          const gp = pp.default;
          if ("function" !== typeof gp) throw new Error(`${op}'s client code has no default-exported factory`);
          return this.loaded.set(op, gp), gp
        })).catch((pp => {
          throw this.loads.delete(op), pp
        })), this.loads.set(op, gp)), gp
      }
      loadedFactory(pp) {
        const op = (0, zp.Ob)(pp);
        if (!Op.has(op)) return;
        const gp = this.loaded.get(op);
        if (!gp) throw new Error(`${op}'s client code started before it loaded`);
        return gp
      }
    }((pp => gp(54227)(`./${pp}/${pp}Client`)));
    let wl = null,
      Pl = null;
    async function Hl(pp) {
      wl ??= Promise.all([gp.e(126), gp.e(37)]).then((() => gp(65275))).then((pp => {
        Pl = pp.createDefaultClientPlugins
      }), (pp => {
        throw wl = null, pp
      })), await Promise.all([Gl.load(pp), wl])
    }

    function ul(pp) {
      pp.load(new PZ(DO, new IO))
    }
    let Yl = !1;
    const xl = new WeakMap;

    function Ql(pp) {
      try {
        pp()
      } catch (op) {
        console.error("[bloxd-wasm-client] a session-end step failed", op)
      }
    }

    function El(pp, op) {
      ! function() {
        var pp, op;
        TO.Howler.volume();
        const gp = TO.Howler;
        null === (pp = gp._autoResume) || void 0 === pp || pp.call(gp), null === (op = gp._autoSuspend) || void 0 === op || op.call(gp)
      }();
      const gp = new vp(op.core, op.memory, op.audio);
      let zp;
      try {
        zp = new MO(gp, op.options)
      } catch (bp) {
        return pp.crash(XO.G, bp), null
      }(0, Bp.i)(nO(gp, zp));
      const Op = new xB({
        running: pp,
        api: gp,
        core: op.core,
        memory: op.memory,
        staleOr: op.staleOr,
        reportFault: op.reportReplayFault,
        options: op.options,
        sessionInfo: op.sessionInfo,
        replayShaderPack: op.replayShaderPack
      });
      (0, bz.H)();
      const lp = new hz({
        api: gp,
        tables: zp,
        sessionInfo: op.sessionInfo,
        gameFactory: pp => Gl.loadedFactory(pp),
        defaultPlugins: (pp, op, gp, Zp) => {
          if (null === Pl) throw new Error("The default plugins started before they loaded");
          return Pl(pp, op, gp, Zp)
        },
        serverOptions: op.options,
        onNetEvent: pp => {
          Op.netEvent(pp), op.onNetEvent(pp)
        },
        playSound: (pp, gp, Zp, Tp, zp, Op, Dp) => op.audio.playGame(pp, gp, Zp, Tp, zp, Op, Dp),
        preloadSounds: pp => {
          op.audio.preload(MZ(pp))
        },
        onSessionEnd: () => {
          Ql(Tp.m), Ql(UO), Ql((() => {
            Zp.b.closeDialog()
          })), Ql((() => {
            op.audio.endSession()
          }))
        },
        beforeWrite: op.beforeWrite,
        beforeOp: op.beforeOp,
        cameraScreen: iO,
        showCameraFacing: rO,
        reportCameraFault: op.reportCameraFault,
        onEventOverflow: op.onEventOverflow,
        screenBandY: ap.j,
        replayEntities: Op.entityHooks,
        hasPackModel: op.hasPackModel,
        connectionSuspended: op.connectionSuspended
      });
      return lp.attach(pp), xl.set(lp, Op), Kz(lp.items, op.audio), op.audio.preload(MZ(gO)),
        function(pp) {
          pp.setClientFreeCameraGrant("isDev", !1);
          const op = op => {
            pp.setClientFreeCameraGrant("hasDeveloperRank", op.playerHasRank("developer"))
          };
          tl.set(pp, (0, Dp.f)("userContextUpdated", op))
        }(lp), Yl || (Yl = !0, (0, Dp.f)("appManagerUpdated|menuStack", (pp => {
          0 === pp.length && (0, Ip.w)().includes(Ip.f) && (0, Ip.x)(Ip.f)
        }))), lp
    }

    function hl(pp) {
      try {
        pp.closeGame()
      } finally {
        var op, gp;
        null === (op = xl.get(pp)) || void 0 === op || op.stop(), xl.delete(pp), null === (gp = tl.get(pp)) || void 0 === gp || gp(), tl.delete(pp)
      }
    }
    const tl = new WeakMap
  },
  43072: (pp, op, gp) => {
    gp.d(op, {
      b: () => Sp,
      d: () => bp,
      f: () => dp,
      h: () => vp,
      j: () => Vp,
      n: () => Rp
    });
    var Zp = gp(897),
      Tp = gp(18),
      zp = gp(20),
      Op = gp(5707),
      Dp = gp(1678),
      ap = gp(38046),
      Bp = gp(1017),
      Ip = gp(106),
      lp = gp(890);

    function bp() {
      var pp;
      const op = (0, Op.F)(),
        gp = function(pp, op) {
          return {
            sampleCount: pp.antiAliasing ? 4 : 1,
            n: (0, Op.s)(pp.pixelScale, op),
            pixelated: (0, Op.r)(pp.pixelSmoothing)
          }
        }(Tp.b.get("clientEscMenuOptions"), op);
      return gp.sampleCount > 1 && (0, ap.d)() && (gp.sampleCount = 1), gp.n = null !== (pp = (0, ap.p)()) && void 0 !== pp ? pp : gp.n, Zp.i.includes((0, Ip.getSoftwareRenderer)()) && (gp.sampleCount = 1, gp.n = Math.max(gp.n, (0, Op.s)(lp.s.pixelScale, op))), gp
    }
    let jp = null,
      qp = null;
    const Cp = new Set;
    let ip = null;

    function Up() {
      for (const pp of Cp) pp()
    }

    function rp() {
      if (null === jp) {
        const pp = document.createElement("div");
        pp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", pp.setAttribute("aria-hidden", "true"), document.body.append(pp), qp = pp, jp = new Op.e(pp, Up)
      }
      return jp
    }

    function dp(pp) {
      const op = (0, Op.k)(),
        [gp, Zp] = rp().size(op);
      return (0, Op.j)(gp, Zp, op, pp.n)
    }

    function Vp(pp) {
      var op, gp, Zp, Tp;
      const zp = (0, Op.k)(),
        [ap, Bp] = rp().size(zp);
      if (ap <= 0 || Bp <= 0) return null;
      const Ip = (0, Op.j)(ap, Bp, zp, bp().n);
      return (0, Op.i)(pp, Ip), pp.style.left = `${null!==(op=null===(gp=ip)||void 0===gp?void 0:gp.rect.left)&&void 0!==op?op:0}px`, pp.style.top = `${null!==(Zp=null===(Tp=ip)||void 0===Tp?void 0:Tp.rect.top)&&void 0!==Zp?Zp:0}px`, (0, Dp._)(pp.style, ip), Ip
    }

    function vp(pp) {
      ip = pp, rp(), (0, Dp.Q)(qp.style, pp, ""), Up()
    }

    function Sp(pp, op) {
      pp.style.imageRendering = (0, Op.G)(op.pixelated)
    }

    function Rp(pp, op) {
      const gp = (0, zp.f)("appManagerUpdated|clientEscMenuOptions", (() => {
          Sp(pp, bp()), op()
        })),
        Zp = (0, ap.C)(op),
        Tp = (0, Bp.s)(op);
      return rp(), Cp.add(op), () => {
        gp(), Zp(), Tp(), Cp.delete(op)
      }
    }
  },
  43132: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp,
      e: () => Sp,
      h: () => Ip,
      i: () => Lp,
      j: () => jp,
      m: () => Jp,
      n: () => sp,
      p: () => Mp,
      t: () => np,
      w: () => yp
    });
    var Zp = gp(3341),
      Tp = gp(5657);
    const zp = 8388608,
      Op = 65536;
    const Dp = 1e3,
      ap = 3e4;
    class Bp extends Error {
      constructor(pp, op, gp) {
        super(`${"fetch"===pp?"fetching":"decoding"} ${op} failed`, gp), this.stage = pp, this.source = op, this.name = "ShellImageError"
      }
    }
    async function Ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.E,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return qp(await lp(pp, op), "string" === typeof pp ? pp : null, gp)
    }
    async function lp(pp, op) {
      if ("string" !== typeof pp) return pp;
      try {
        return await op(pp)
      } catch (gp) {
        throw new Bp("fetch", pp, {
          cause: gp
        })
      }
    }
    let bp = null;

    function jp(pp) {
      bp = pp
    }
    async function qp(pp, op, gp) {
      const Zp = bp,
        Tp = null === Zp ? 0 : performance.now();
      let zp, Op = 0;
      try {
        const op = new Blob([pp.slice()], {
            type: "image/png"
          }),
          Tp = createImageBitmap(op, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: gp
          });
        Op = null === Zp ? 0 : performance.now(), zp = await Tp
      } catch (Dp) {
        throw new Bp("decode", null !== op && void 0 !== op ? op : `${pp.byteLength} bytes`, {
          cause: Dp
        })
      }
      if (null !== Zp) try {
        Zp({
          url: op,
          bytes: pp.byteLength,
          width: zp.width,
          height: zp.height,
          startMs: Tp,
          returnedMs: Op,
          resolvedMs: performance.now()
        })
      } catch (ap) {
        console.warn("an image decode listener threw", ap)
      }
      return zp
    }
    let Cp = null;
    const ip = new Map;
    let Up = 1;
    const rp = new Map,
      dp = new Map,
      Vp = new Map;
    let vp = null;

    function Sp(pp) {
      var op;
      if (Cp = pp, null !== pp) {
        null === (op = pp.f4) || void 0 === op || op.call(pp, Ap);
        for (const [op, gp] of ip) Rp(pp, op, gp);
        ip.clear()
      }
    }

    function Rp(pp, op, gp) {
      rp.has(op) && void 0 !== pp.N7 ? pp.N7(op, gp) : pp.K4(op, gp)
    }

    function Fp(pp, op) {
      Cp ? Rp(Cp, pp, op) : ip.set(pp, op)
    }

    function Ap(pp) {
      const op = rp.get(pp);
      void 0 === op || op.decoding || (op.decoding = !0, qp(op.bytes, op.url, op.orientation).then((gp => {
        op.decoding = !1, rp.get(pp) === op ? (op.failures = 0, Fp(pp, gp)) : gp.close()
      }), (gp => {
        op.decoding = !1, op.failures++, 1 === op.failures && console.warn(`shellImages: decoding image ${pp} again failed; trying again until it decodes`, gp), setTimeout((() => {
          Ap(pp)
        }), Math.min(Dp * 2 ** (op.failures - 1), ap))
      })))
    }

    function yp() {
      var pp;
      return "function" === typeof(null === (pp = Cp) || void 0 === pp ? void 0 : pp.aop)
    }

    function sp(pp, op, gp) {
      const Zp = Cp;
      if (void 0 === (null === Zp || void 0 === Zp ? void 0 : Zp.aop)) return null;
      const Tp = Up++;
      return Zp.aop(Tp, op, gp, pp), Tp
    }

    function Jp(pp) {
      const op = Up++;
      return Fp(op, pp), op
    }
    async function Lp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp.E,
        Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (zp && "string" === typeof op && function() {
          if (null === vp) {
            if ("undefined" === typeof window) return !1;
            let pp = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === pp) try {
              pp = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            vp = "off" !== pp
          }
          return vp
        }()) {
        const Zp = function(pp, op, gp, Zp) {
          const Tp = `${gp} ${pp}`,
            zp = dp.get(Tp);
          if (void 0 === zp) {
            const zp = {
              key: Tp,
              holders: new Set([Zp]),
              loaded: kp(pp, op, gp, !0)
            };
            return dp.set(Tp, zp), zp.loaded.then((pp => {
              Vp.set(pp.id, zp)
            }), (() => {
              dp.get(Tp) === zp && dp.delete(Tp)
            })), zp.loaded
          }
          if (zp.holders.has(Zp)) return null;
          return zp.holders.add(Zp), zp.loaded.catch((() => kp(pp, op, gp, !0)))
        }(op, gp, Tp, pp);
        if (null !== Zp) return Zp
      }
      return kp(op, gp, Tp, zp)
    }
    async function kp(pp, op, gp, Zp) {
      const Dp = "string" === typeof pp ? pp : null,
        ap = await lp(pp, op),
        Bp = await qp(ap, Dp, gp),
        {
          width: Ip,
          height: bp
        } = Bp,
        jp = Up++;
      return Zp && Ip * bp * 4 >= ((0, Tp.k)() ? Op : zp) && rp.set(jp, {
        bytes: ap.slice(),
        url: Dp,
        orientation: gp,
        decoding: !1,
        failures: 0
      }), Fp(jp, Bp), {
        id: jp,
        width: Ip,
        height: bp
      }
    }

    function Mp(pp, op) {
      const gp = Vp.get(op);
      void 0 !== gp && (!gp.holders.delete(pp) || gp.holders.size > 0) || Xp(op)
    }

    function np(pp) {
      const op = Vp.get(pp);
      void 0 !== op && op.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${pp} is shared: releaseHeldImage releases it once its last holder does`) : Xp(pp)
    }

    function Xp(pp) {
      var op;
      const gp = Vp.get(pp);
      void 0 !== gp && (Vp.delete(pp), dp.get(gp.key) === gp && dp.delete(gp.key)), rp.delete(pp);
      const Zp = ip.get(pp);
      if (Zp) return Zp.close(), void ip.delete(pp);
      null === (op = Cp) || void 0 === op || op.p_(pp)
    }
  },
  37594: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Dp,
      l: () => Op,
      p: () => Tp,
      q: () => Zp
    });
    const Zp = {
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
      Tp = "/textures/dayNight/sun.png",
      zp = "/textures/dayNight/moon.png",
      Op = "/textures/dayNight/stars",
      Dp = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38223: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      g: () => Op,
      j: () => Bp,
      n: () => ap
    });
    var Zp = gp(441);
    const Tp = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      zp = {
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

    function Op(pp) {
      var op;
      return null !== (op = zp[pp]) && void 0 !== op ? op : {
        translationKey: ""
      }
    }
    const Dp = {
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

    function ap(pp) {
      return Tp.includes(pp)
    }

    function Bp(pp) {
      var op;
      return !0 === (null === pp || void 0 === pp || null === (op = pp.customAttributes) || void 0 === op ? void 0 : op.cannotEnchant)
    }

    function Ip(pp) {
      const op = Math.sin(pp / 80),
        gp = pp => {
          if (pp <= 0) return 0;
          if (pp > 1) return 1;
          let op = 0;
          const gp = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Zp = 0; Zp < gp.length; Zp++) {
            op += (Zp % 2 === 0 ? 1 : -1) * gp[Zp] * Math.pow(pp, 2 + Zp) / (2 + Zp)
          }
          return 72 * op
        },
        Zp = .3 - .78 * op,
        Tp = .5 - .78 * op,
        zp = .6 - .7 * op,
        Op = .8 - .6 * op;
      let Dp = gp(Zp),
        ap = gp(Tp) - Dp,
        Bp = gp(zp) - ap - Dp,
        Ip = gp(Op) - Bp - ap - Dp;
      Zp < .041 && (ap /= 1 - Dp, Bp /= 1 - Dp, Ip /= 1 - Dp, Dp = 0), Tp < .041 && (Dp /= 1 - ap, Bp /= 1 - ap, Ip /= 1 - ap, ap = 0), zp < .041 && (Dp /= 1 - Bp, ap /= 1 - Bp, Ip /= 1 - Bp, Bp = 0), Op < .041 && (Dp /= 1 - Ip, ap /= 1 - Ip, Bp /= 1 - Ip, Ip = 0);
      return {
        commonProb: Dp,
        uncommonProb: ap,
        rareProb: Bp,
        epicProb: Ip,
        legendaryProb: 1 - (Ip + Bp + ap + Dp)
      }
    }

    function lp(pp, op) {
      const {
        min: gp,
        max: Tp
      } = Dp[pp][op], zp = Zp.d.sampleUniformIntDistribution(gp, Tp, "includeMax");
      return {
        ...Ip(zp),
        level: zp
      }
    }
  },
  45343: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      f: () => zp,
      i: () => Dp,
      k: () => Op,
      o: () => Bp
    });
    const Zp = 64,
      Tp = 8e3,
      zp = 20,
      Op = 10,
      Dp = 5e3,
      ap = Dp + 3e3;

    function Bp(pp, op) {
      const gp = JSON.stringify(op);
      return 0 === pp.length || pp.length > Zp || gp.length > Tp ? (console.error(`Not sending game message ${JSON.stringify(pp.slice(0,Zp))}: its type must be 1-${Zp} characters and its data's JSON at most ${Tp} (${gp.length})`), null) : {
        Ea: pp,
        ha: gp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);