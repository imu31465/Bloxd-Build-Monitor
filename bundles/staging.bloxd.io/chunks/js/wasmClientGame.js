export const id = 79;
export const ids = [79];
export const modules = {
  41737: (YY, QY, bY) => {
    function lY(YY, QY, bY, lY) {
      return !(bY && !YY.aimable) && (!QY || YY.gun && "head" !== lY)
    }

    function HY(YY) {
      return Math.max(.1 * YY, 1)
    }

    function vY(YY, QY) {
      return !YY && QY
    }
    bY.d(QY, {
      c: () => vY,
      f: () => HY,
      h: () => lY
    })
  },
  41744: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => qY
    });
    let lY = null;
    const HY = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      vY = {
        crosshairAccuracy: YY => {
          const QY = HY.crosshairAccuracy.at(-1);
          QY ? QY.hook(YY) : lY = YY
        },
        turnDamageIndicators: YY => {
          var QY;
          null === (QY = HY.turnDamageIndicators.at(-1)) || void 0 === QY || QY.hook(YY)
        },
        turnSoundCues: YY => {
          var QY;
          null === (QY = HY.turnSoundCues.at(-1)) || void 0 === QY || QY.hook(YY)
        }
      };

    function qY(YY, QY) {
      const bY = {
          hook: QY
        },
        qY = HY[YY];
      if (qY.push(bY), "crosshairAccuracy" === YY && null !== lY) {
        const YY = lY;
        lY = null, vY.crosshairAccuracy(YY)
      }
      return () => {
        const YY = qY.indexOf(bY); - 1 !== YY && qY.splice(YY, 1)
      }
    }

    function BY() {
      return vY
    }
  },
  38313: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => qY,
      j: () => VY,
      n: () => yY,
      q: () => BY
    });
    var lY = bY(105),
      HY = bY(2310);
    const vY = ".bloxdreplay",
      qY = "application/octet-stream";

    function BY() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vY}`
    }

    function VY() {
      return !(0, lY.isMobileApp)()
    }

    function yY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY();
      return (0, HY.b)(new Blob([YY], {
        type: qY
      }), QY), QY
    }
  },
  38686: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY
    });
    var lY = bY(12191);
    let HY = {
      open: async () => {
        throw new Error(lY.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function vY(YY) {
      HY = YY
    }

    function qY() {
      return HY
    }
  },
  54398: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => HY
    });
    const lY = new Map;

    function HY(YY, QY) {
      lY.set(YY, QY)
    }

    function vY(YY) {
      return YY ? lY.get(YY) : void 0
    }
  },
  12191: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => yY,
      k: () => pY,
      l: () => VY
    });
    var lY = bY(18);
    const HY = 1500,
      vY = 1e3,
      qY = {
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
      BY = new Set(Object.values(qY).filter((YY => "Error" === YY.type)).map((YY => YY.text)));

    function VY(YY) {
      return YY instanceof Error && BY.has(YY.message) ? YY.message : void 0
    }

    function yY(YY) {
      lY.n.Rp("hideBottomMessage", YY.text)
    }

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.timeoutMs) && void 0 !== QY ? QY : "Error" === YY.type ? HY : vY;
      lY.n.Rp("showBottomMessage", {
        message: YY.text,
        timeoutLength: bY,
        type: YY.type
      })
    }
  },
  41328: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => BY,
      j: () => yY,
      m: () => VY,
      q: () => DY
    });
    var lY = bY(745),
      HY = bY(2310),
      vY = bY(7463);
    class qY {
      constructor(YY, QY) {
        this.width = YY, this.capacity = QY, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(YY * QY)
      }
      push(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = this.data,
          lY = this.next * this.width;
        for (let HY = 0; HY < this.width; HY++) bY[lY + HY] = YY[QY + HY];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const bY = [],
          lY = (this.next - this.size + this.capacity) % this.capacity;
        for (let HY = 0; HY < this.size; HY++) {
          const vY = (lY + HY) % this.capacity * this.width;
          this.data[vY + YY] >= QY && bY.push(Array.from(this.data.subarray(vY, vY + this.width)))
        }
        return bY
      }
      lines() {
        return this.rows().map((YY => YY.join(",")))
      }
    }
    const BY = 16,
      VY = {
        idle: 0,
        kp: 1,
        qbY: 2,
        BbY: 3,
        sf: 4
      },
      yY = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      pY = {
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
      ZY = 12e3,
      fY = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      CY = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      oY = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FY = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      xY = ["nowMs", "change", "count"];

    function KY(YY) {
      return "js" === YY ? pY.jsClient : pY.wasmClient
    }
    class eY {
      constructor() {
        this.steps = new qY(BY, ZY), this.events = new qY(CY.length, ZY), this.frames = new qY(oY.length, ZY), this.cameraSets = new qY(vY.d, 256), this.changes = new qY(xY.length, 256)
      }
    }
    const DY = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(CY.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(YY, QY) {
        this.startedClient = YY, this.startedAtMs = performance.now(), null !== this.rings ? this.change(KY(YY)) : QY && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(pY.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eY, null !== this.startedClient && this.changeAt(this.startedAtMs, KY(this.startedClient), 1))
      }
      step(YY, QY) {
        var bY;
        YY[QY + 6] !== VY.sf && (null === (bY = this.rings) || void 0 === bY || bY.steps.push(YY, QY))
      }
      cameraSet(YY, QY) {
        var bY;
        null === (bY = this.rings) || void 0 === bY || bY.cameraSets.push(YY, QY)
      }
      mouseMove(YY, QY) {
        const bY = this.rings;
        if (null === bY) return;
        const lY = this.sample;
        lY[0] = YY.timeStamp, lY[1] = performance.now(), lY[2] = YY.movementX, lY[3] = YY.movementY, lY[4] = QY ? 1 : 0, bY.events.push(lY)
      }
      frame(YY, QY, bY, lY) {
        const HY = this.rings;
        if (null === HY || lY === yY.none) return;
        const vY = this.sample;
        vY[0] = performance.now(), vY[1] = YY, vY[2] = QY, vY[3] = bY, vY[4] = lY, HY.frames.push(vY)
      }
      change(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), YY, QY)
      }
      changeAt(YY, QY, bY) {
        const lY = this.rings;
        if (null === lY) return;
        const HY = this.sample;
        HY[0] = YY, HY[1] = QY, HY[2] = bY, lY.changes.push(HY)
      }
      dumpText() {
        var YY, QY;
        const bY = this.rings;
        return [`look records (${this.startedClient}): ${fY.join(",")}`, ...null !== (YY = null === bY || void 0 === bY ? void 0 : bY.steps.lines()) && void 0 !== YY ? YY : [], `mousemove events: ${CY.join(",")}`, ...null !== (QY = null === bY || void 0 === bY ? void 0 : bY.events.lines()) && void 0 !== QY ? QY : []].join("\n")
      }
      toJson(YY, QY) {
        var bY;
        const HY = YY - 6e4,
          vY = this.rings,
          qY = function(YY, QY) {
            var bY;
            let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.rows(lY, HY)) && void 0 !== bY ? bY : [];
            return {
              columns: QY,
              fromMs: 0 === vY.length ? null : vY[0][lY],
              rows: vY
            }
          };
        return {
          version: lY.e,
          client: null !== (bY = this.startedClient) && void 0 !== bY ? bY : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: YY,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tf: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...QY,
          outcomes: VY,
          frameKinds: yY,
          changes: pY,
          lookSteps: qY(null === vY || void 0 === vY ? void 0 : vY.steps, fY),
          mouseMoves: qY(null === vY || void 0 === vY ? void 0 : vY.events, CY, 1),
          frames: qY(null === vY || void 0 === vY ? void 0 : vY.frames, oY),
          cameraSets: qY(null === vY || void 0 === vY ? void 0 : vY.cameraSets, FY),
          pageChanges: qY(null === vY || void 0 === vY ? void 0 : vY.changes, xY)
        }
      }
      save(YY) {
        const QY = JSON.stringify(this.toJson(performance.now(), YY));
        (0, HY.b)(new Blob([QY], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45537: (YY, QY, bY) => {
    function lY(YY) {
      switch (YY.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    bY.d(QY, {
      b: () => HY,
      f: () => vY,
      j: () => lY
    });
    const HY = 4,
      vY = 3
  },
  12235: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(16),
      HY = bY(1192),
      vY = bY(105);

    function qY() {
      const YY = lY.d.get("clientEscMenuOptions");
      return lY.d.get("isTouchScreen") || (0, vY.isMobile)() ? (0, HY.v)(YY) : YY.mouseSensitivity
    }
  },
  45546: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      g: () => yY,
      j: () => pY
    });
    const lY = "waterEnter",
      HY = "waterDive",
      vY = "waterSwim",
      qY = "waterUnder",
      BY = "waterMove",
      VY = "waterBubble",
      yY = [qY, BY],
      pY = [lY, HY, vY, VY, ...yY];
    class ZY {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(YY, QY, bY) {
        return YY ? (this.outSinceMs = -1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = bY), bY - this.inSinceMs >= 200 && (this.held = !0, !0))) : (this.inSinceMs = 1 / 0, !!this.held && (this.outSinceMs === -1 / 0 && (this.outSinceMs = bY), bY - this.outSinceMs >= (QY ? 1e3 : 150) && (this.held = !1, !0)))
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
    }
  },
  54395: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      e: () => HY
    });
    const lY = ["recording", "freecam", "keyframe"];

    function HY() {
      const YY = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(YY[1]) << 32n | BigInt(YY[0])
    }
  },
  38225: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => VY
    });
    var lY = bY(16);
    const HY = 24,
      vY = "farNametags",
      qY = 1e5;

    function BY() {
      var YY;
      return null === (YY = lY.d.get("showDistantNametags")) || void 0 === YY || YY
    }

    function VY() {
      var YY;
      return null !== (YY = function() {
        const YY = new URLSearchParams(window.location.search).get(vY),
          QY = null === YY || "" === YY ? NaN : Number(YY);
        return Number.isFinite(QY) && QY >= 0 ? Math.min(QY, qY) : null
      }()) && void 0 !== YY ? YY : BY() ? 0 : HY
    }
  },
  45533: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      blockIdOf: () => dZ,
      clearWasmCameraScreen: () => oq,
      creativeItemIds: () => Vv.creativeItemIds,
      decodeMapSettings: () => iZ,
      drainTextRerasters: () => sy.c,
      enchantmentPerksOf: () => Vv.enchantmentPerksOf,
      endGameHost: () => MZ,
      followCursorAim: () => zZ,
      followMenuPrefs: () => oB,
      loadAudio: () => UZ,
      loadClientGame: () => EZ,
      loadTextIcons: () => sy.e,
      rasterText: () => Iy.b,
      readBoardToEdit: () => wZ,
      readDrawCensus: () => uZ.d,
      setTextHost: () => sy.l,
      setTextLocalPlayer: () => sy.m,
      showInCreativeInvenOf: () => Vv.showInCreativeInvenOf,
      startGameHost: () => nZ,
      startShellAnalytics: () => fZ,
      startSkyFeed: () => Gp,
      textChanged: () => sy.r,
      warmText: () => Iy.f,
      wasmCameraScreen: () => Cq,
      watchTouchWalkKeys: () => cZ
    });
    bY(41491);
    var lY = bY(1393),
      HY = bY(41834),
      vY = bY(446);
    const qY = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var BY = bY(18),
      VY = bY(6037),
      yY = bY(41825),
      pY = bY(1626),
      ZY = bY(722),
      fY = bY(44516),
      CY = bY(7455),
      oY = bY(41092),
      FY = bY(43147);
    const xY = FY.Jb / 4,
      KY = FY.p.PlaySound,
      eY = FY.p.SoundReset,
      DY = CY.Q.ReplayFailed,
      GY = CY.Q.RecorderEvent;
    class AY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = YY, this.memory = QY, this.audio = bY, this.serverIds = new Int32Array(256).fill(FY.gd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(FY.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new FY.bb(YY, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.CQY(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(YY, QY) {
        const bY = this.eventView();
        return new Uint8Array(bY.buffer, bY.byteOffset + YY, QY)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return FY.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return FY.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const YY = this.apiView,
          QY = FY.v.entRenderPtr(YY, 0),
          bY = FY.v.entVisPtr(YY, 0),
          lY = FY.v.entCapacity(YY, 0);
        if (QY !== this.renderPtr || bY !== this.visPtr || lY !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = QY, this.visPtr = bY, this.capacity = lY, this.renderBuffer = this.buffer;
          const YY = this.memoryView(Float32Array, QY, lY * xY, "the render array"),
            HY = this.memoryView(Uint8Array, bY, lY, "the visibility array");
          this.renderCapacity = YY && HY ? lY : 0, this.render = YY && HY ? YY : new Float32Array(0), this.vis = YY && HY ? HY : new Uint8Array(0)
        }
      }
      memoryView(YY, QY, bY, lY) {
        try {
          return (0, oY.p)(YY, this.memory().buffer, QY, bY, lY)
        } catch (HY) {
          return this.keepCorruption(HY), null
        }
      }
      memoryData(YY, QY, bY, lY) {
        try {
          return (0, oY.f)(this.memory().buffer, YY, QY, bY, lY)
        } catch (HY) {
          return this.keepCorruption(HY), null
        }
      }
      scratchData(YY, QY) {
        const bY = this.scratch(),
          lY = this.scratchView;
        return (null === lY || void 0 === lY ? void 0 : lY.buffer) === this.memory().buffer && lY.byteOffset === bY && lY.byteLength >= YY ? lY : (this.scratchView = this.memoryData(bY, YY, 8, QY), this.scratchView)
      }
      reportCorruption(YY) {
        this.keepCorruption(new oY.b(YY))
      }
      keepCorruption(YY) {
        if (!(YY instanceof oY.b)) throw YY;
        this.corruption ??= YY
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(YY, QY, bY) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: lY,
          len: HY
        } = YY;
        this.eventsPtr = lY, this.eventsLen = HY, this.eventsBuffer = null;
        const vY = this.eventView();
        for (let yY = 0; yY < HY;) {
          const YY = vY.getUint32(yY, !0),
            bY = 65535 & YY,
            lY = YY >>> 16,
            HY = yY + CY.P;
          if (bY === FY.p.EntitySpawned) {
            var qY;
            if (lY !== FY.Ob.BYTES) throw jY(bY, yY, lY);
            const YY = FY.Ob.serverId(vY, HY);
            this.spawned(YY, FY.Ob.index(vY, HY), FY.Ob.kind(vY, HY)), null === (qY = QY.entityAdded) || void 0 === qY || qY.call(QY, YY)
          } else if ((bY === FY.p.ChunkSlot || bY === FY.p.EntityInfoChanged) && !(0, FY.qe)(bY, vY, HY, lY, QY)) throw jY(bY, yY, lY);
          yY = HY + (0, CY.Be)(lY)
        }
        try {
          var BY;
          null === (BY = QY.afterPrescan) || void 0 === BY || BY.call(QY), this.throwCorruption(), !bY() && this.dispatch(YY, QY, bY) && (this.throwCorruption(), this.applyListener(), QY.afterWalk(YY.kind)), this.throwCorruption()
        } catch (VY) {
          throw VY instanceof oY.b && (this.corruption ??= VY), VY
        } finally {
          bY() || null !== this.corruption || this.applyDespawns(HY, QY)
        }
      }
      applyDespawns(YY, QY) {
        const bY = this.eventView();
        for (let HY = 0; HY < YY;) {
          const YY = bY.getUint32(HY, !0),
            vY = HY + CY.P;
          if ((65535 & YY) === FY.p.EntityDespawned && YY >>> 16 === FY.Ob.BYTES) {
            const YY = FY.Ob.serverId(bY, vY);
            var lY;
            if (this.despawned(YY, FY.Ob.index(bY, vY))) null === (lY = QY.entityRemoved) || void 0 === lY || lY.call(QY, YY)
          }
          HY = vY + (0, CY.Be)(YY >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(YY, QY, bY) {
        const {
          len: lY,
          net: HY,
          netOffsets: vY
        } = YY;
        let qY = this.eventView(),
          BY = 0;
        for (let mY = 0; mY < lY;) {
          const YY = qY.getUint32(mY, !0),
            lY = 65535 & YY,
            PY = YY >>> 16,
            cY = mY + CY.P;
          let hY = !1;
          if (BY < HY.length && vY[BY] === mY) QY.netEvent(HY[BY]), BY++, hY = !0;
          else if (lY === CY.Q.LocalPlayerBound) {
            var VY;
            if (PY !== CY.Eb) throw jY(lY, mY, PY);
            null === (VY = QY.localPlayerBound) || void 0 === VY || VY.call(QY, qY.getInt32(cY, !0)), hY = !0
          } else if (lY === CY.Q.LocalHurt) {
            var yY;
            if (PY !== CY.Ab) throw jY(lY, mY, PY);
            null === (yY = QY.localHurt) || void 0 === yY || yY.call(QY, qY.getInt32(cY, !0), qY.getFloat32(cY + 4, !0), qY.getUint32(cY + 8, !0)), hY = !0
          } else if (lY === CY.Q.AttackHit) {
            var pY;
            if (PY !== CY.b) throw jY(lY, mY, PY);
            const YY = qY.getFloat32(cY, !0),
              bY = qY.getFloat32(cY + 4, !0),
              HY = qY.getFloat32(cY + 8, !0),
              vY = qY.getUint32(cY + 12, !0);
            null === (pY = QY.attackHit) || void 0 === pY || pY.call(QY, YY, bY, HY, 0 !== (vY & CY.k.Crit), 0 !== (vY & CY.k.HitSelf))
          } else if (lY === CY.Q.PhysicsType) {
            var ZY;
            if (PY !== CY.ic) throw jY(lY, mY, PY);
            null === (ZY = QY.physicsType) || void 0 === ZY || ZY.call(QY, qY.getUint32(cY, !0), qY.getInt32(cY + 4, !0)), hY = !0
          } else if (lY === CY.Q.VehicleEffect) {
            var fY;
            const YY = rY(qY, cY, PY);
            if (null === YY) throw jY(lY, mY, PY);
            null === (fY = QY.vehicleEffect) || void 0 === fY || fY.call(QY, YY.op, YY.name, YY.icon, YY.level, YY.durationMs), hY = !0
          } else if (lY === CY.Q.ZoomChanged) {
            var oY;
            if (PY !== CY.ie) throw jY(lY, mY, PY);
            null === (oY = QY.zoomChanged) || void 0 === oY || oY.call(QY, qY.getFloat32(cY, !0), qY.getUint8(cY + 4)), hY = !0
          } else if (lY === CY.Q.ZoomDisabled) {
            var xY;
            if (0 !== PY) throw jY(lY, mY, PY);
            null === (xY = QY.zoomDisabled) || void 0 === xY || xY.call(QY), hY = !0
          } else if (lY === CY.Q.BhopDisabled) {
            var AY;
            if (0 !== PY) throw jY(lY, mY, PY);
            null === (AY = QY.bhopDisabled) || void 0 === AY || AY.call(QY), hY = !0
          } else if (lY === CY.Q.GameCamera) {
            var LY;
            null === (LY = QY.gameCamera) || void 0 === LY || LY.call(QY, new Uint8Array(qY.buffer, qY.byteOffset + cY, PY).slice()), hY = !0
          } else if (lY === FY.p.ChunkSlot || lY === FY.p.EntityInfoChanged);
          else if (lY >= KY && lY <= eY) {
            if (this.audio && !this.audio.onAudioEvent(lY, qY, cY, PY)) throw jY(lY, mY, PY)
          } else if (lY >= DY && lY <= GY) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(lY, qY, cY, PY)) throw jY(lY, mY, PY);
              hY = !0
            }
          } else if (lY >= FY.yd && lY <= FY.zd && lY !== CY.Q.EnvLighting) {
            if (!(0, FY.qe)(lY, qY, cY, PY, QY)) throw jY(lY, mY, PY);
            hY = !0
          }
          if (hY) {
            if (bY()) return !1;
            qY = this.eventView()
          }
          mY = cY + (0, CY.Be)(PY)
        }
        return !bY()
      }
      applyListener() {
        var YY;
        if (!this.audio) return;
        const QY = FY.v.audioViewPtr(this.apiView, 0),
          bY = this.memory().buffer;
        let lY = this.audioView;
        (null === (YY = lY) || void 0 === YY ? void 0 : YY.buffer) === bY && lY.byteOffset === QY || (lY = (0, oY.f)(bY, QY, FY.y.BYTES, 8, "the audio view"), this.audioView = lY), lY && this.audio.applyListener(lY)
      }
      indexOf(YY) {
        return this.indexById.get("number" === typeof YY ? YY : +YY)
      }
      isLocal(YY) {
        return YY !== FY.gd && YY === FY.v.localId(this.apiView, 0)
      }
      PD(YY) {
        const QY = [0, 0, 0];
        return this.readPosition("number" === typeof YY ? YY : +YY, QY) ? QY : null
      }
      readPosition(YY, QY) {
        const bY = this.apiView;
        if (void 0 !== this.indexById.get(YY) && this.isLocal(YY)) {
          for (let YY = 0; YY < 3; YY++) QY[YY] = FY.v.localPos(bY, 0, YY);
          return !0
        }
        return this.readDrawnPosition(YY, QY)
      }
      readDrawnPosition(YY, QY) {
        const bY = this.apiView,
          lY = this.indexById.get(YY);
        if (void 0 === lY || lY >= this.renderCapacity) return QY[0] = QY[1] = QY[2] = NaN, !1;
        const HY = lY * xY;
        for (let vY = 0; vY < 3; vY++) QY[vY] = this.render[HY + vY] + FY.v.origin(bY, 0, vY);
        return !0
      }
      checkValid(YY) {
        return void 0 !== this.indexOf(YY)
      }
      isAlive(YY) {
        const QY = this.indexOf(YY);
        if (void 0 === QY) return null;
        if (this.ensureViews(), QY >= this.renderCapacity) return null;
        const bY = this.vis[QY];
        return 0 === bY ? null : 0 !== (bY & FY.pe.Alive)
      }
      getEntityType(YY) {
        const QY = this.indexOf(YY);
        return void 0 === QY ? this.isLocal("number" === typeof YY ? YY : +YY) ? "Player" : null : mY(this.kinds[QY])
      }
      spawned(YY, QY, bY) {
        if (QY >= 1048576) throw new oY.b(`entity ${YY} spawned at index ${QY}`);
        this.ensureIndex(QY), this.serverIds[QY] === YY && null !== this.idStr[QY] || (this.idStr[QY] = String(YY)), this.serverIds[QY] = YY, this.kinds[QY] = bY, this.indexById.set(YY, QY)
      }
      despawned(YY, QY) {
        let bY = !1;
        return this.indexById.get(YY) === QY && (this.indexById.delete(YY), bY = !0), QY < this.serverIds.length && this.serverIds[QY] === YY && (this.serverIds[QY] = FY.gd, this.kinds[QY] = 0, this.idStr[QY] = null), bY
      }
      ensureIndex(YY) {
        const QY = this.serverIds.length;
        if (YY < QY) return;
        let bY = 2 * QY;
        for (; bY <= YY;) bY *= 2;
        const lY = new Int32Array(bY).fill(FY.gd);
        lY.set(this.serverIds), this.serverIds = lY;
        const HY = new Uint16Array(bY);
        HY.set(this.kinds), this.kinds = HY;
        for (let vY = QY; vY < bY; vY++) this.idStr.push(null)
      }
      eventView() {
        const YY = this.memory().buffer;
        return YY !== this.eventsBuffer && (this.eventsBuffer = YY, this.events = new DataView(YY, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const YY = this.memory().buffer;
        this.buffer = YY, this.viewPtr < 0 && (this.viewPtr = this.core.CYY()), this.view = new DataView(YY, this.viewPtr, FY.v.BYTES), this.rereadDirectory()
      }
    }

    function LY(YY) {
      return YY >>> FY.e === FY.s.Item
    }

    function mY(YY) {
      var QY, bY;
      const lY = YY & FY.f;
      switch (YY >>> FY.e) {
        case FY.s.Lifeform:
          return null !== (QY = ZY.g[lY]) && void 0 !== QY ? QY : null;
        case FY.s.Throwable:
          return null !== (bY = fY.l[lY]) && void 0 !== bY ? bY : null;
        case FY.s.Mesh:
          return "Mesh";
        case FY.s.Audio:
          return "AudioEntity";
        case FY.s.Item:
          return "Item";
        default:
          return null
      }
    }
    const PY = new TextDecoder;

    function rY(YY, QY, bY) {
      if (bY < CY.Ld.HEAD_BYTES) return null;
      const lY = YY.getUint32(QY, !0),
        HY = YY.getUint32(QY + 20, !0),
        vY = YY.getUint32(QY + 24, !0),
        qY = CY.Ld.HEAD_BYTES + (0, CY.Be)(HY);
      if (lY !== CY.Ld.UPDATE && lY !== CY.Ld.REMOVE || HY > bY || qY + vY > bY) return null;
      const BY = (bY, lY) => PY.decode(new Uint8Array(YY.buffer, YY.byteOffset + QY + bY, lY)),
        VY = YY.getFloat64(QY + 12, !0);
      return {
        op: lY,
        level: YY.getFloat64(QY + 4, !0),
        durationMs: Number.isNaN(VY) ? null : VY,
        name: BY(CY.Ld.HEAD_BYTES, HY),
        icon: BY(qY, vY)
      }
    }

    function jY(YY, QY, bY) {
      return new oY.b(`event ${YY} at ${QY} of ${bY} bytes`)
    }
    var cY = bY(9232),
      hY = bY(425);
    var wY = bY(41874),
      dY = bY(2563),
      gY = bY(11855),
      zY = bY(43481),
      iY = bY(2494),
      uY = bY(41752);
    const OY = ["linear", "easeIn", "easeOut", "easeInOut"],
      WY = ["feet", "eye"],
      tY = ["movement", "camera", "cursor"],
      EY = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function UY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (YY === QY || Number.isNaN(YY) && Number.isNaN(QY)) return !0;
      if ("object" !== typeof YY || "object" !== typeof QY || null === YY || null === QY || Array.isArray(YY) !== Array.isArray(QY)) return !1;
      const lY = YY,
        HY = QY;
      for (const vY of new Set([...Object.keys(lY), ...Object.keys(HY)]))
        if (!bY.includes(vY) && !UY(lY[vY], HY[vY])) return !1;
      return !0
    }
    const NY = 1e4,
      IY = 10,
      sY = 120,
      nY = 128,
      MY = 5e3,
      aY = 1e4,
      XY = 5e3,
      TY = 200,
      RY = 333,
      SY = 180,
      JY = 64,
      kY = 6e5,
      YQ = 64,
      QQ = 128,
      bQ = 360,
      lQ = 90,
      HQ = 1e6,
      vQ = 1e-6,
      qQ = -1,
      BQ = 2,
      VQ = "#000000";
    var yQ = bY(42016);

    function pQ(YY, QY, bY, lY) {
      if (!(lY > 0)) return QY;
      const HY = QY > YY ? Math.min(QY, YY + bY / lY) : Math.max(QY, YY - bY / lY);
      return Math.abs(QY - HY) < 1e-9 ? QY : HY
    }
    class ZQ {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.kN = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: VQ,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(YY) {
        !this.isGoingOut() && this.sinceTurnMs < RY ? this.waiting = {
          turn: "out",
          transition: YY
        } : (this.waiting = null, this.startOut(YY))
      }
      fadeIn(YY) {
        this.isGoingOut() ? this.sinceTurnMs < RY ? this.waiting = {
          turn: "in",
          minMs: YY
        } : (this.waiting = null, this.startIn(YY)) : this.waiting = null
      }
      advance(YY) {
        const QY = this.waiting;
        if (null === QY) return this.step(YY);
        const bY = RY - this.sinceTurnMs;
        if (bY > YY) return this.step(YY);
        const lY = this.step(bY);
        return this.waiting = null, "out" === QY.turn ? this.startOut(QY.transition) : this.startIn(QY.minMs), this.step(YY - bY) || lY
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(YY) {
        ("in" === this.phase || null === this.phase && this.clearMs < RY) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = YY.colour), this.outMs = YY.outMs, this.holdMs = YY.holdMs, this.inMs = YY.inMs
      }
      startIn(YY) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(YY, this.inMs)
      }
      step(YY) {
        const QY = this.screen;
        this.sinceTurnMs += YY, null === this.phase && (this.clearMs += YY);
        let bY = !1,
          lY = YY;
        if ("out" === this.phase) {
          const HY = (1 - QY.alpha) * this.outMs;
          if (QY.alpha = pQ(QY.alpha, 1, YY, this.outMs), QY.alpha < 1) return !1;
          this.phase = "hold", this.kN = 0, lY = Math.max(0, YY - HY), bY = !0
        }
        let HY = YY;
        if ("hold" === this.phase) {
          this.kN += lY;
          const YY = Math.min(this.kN - this.holdMs, this.sinceTurnMs - RY);
          if (YY < 0 || bY) return bY;
          this.phase = "in", this.sinceTurnMs = YY, HY = YY
        }
        return "in" === this.phase && (QY.alpha = pQ(QY.alpha, 0, HY, this.inMs), QY.alpha <= 0 && (this.phase = null, this.clearMs = 0)), bY
      }
    }
    const fQ = {
      iN: 0,
      JN: 0
    };

    function CQ(YY, QY) {
      return QY[0] = YY[0], QY[1] = YY[1], QY[2] = YY[2], QY
    }

    function oQ(YY, QY) {
      return CQ(YY.position, QY.position), QY.heading = YY.heading, QY.pitch = YY.pitch, QY.fov = YY.fov, QY
    }

    function FQ(YY, QY) {
      return Array.isArray(YY) && YY.length === QY && YY.every(Number.isFinite)
    }

    function xQ(YY) {
      return FQ(YY.position, 3) && Number.isFinite(YY.heading) && Number.isFinite(YY.pitch) && Number.isFinite(YY.fov)
    }
    const KQ = OY,
      eQ = tY,
      DQ = WY;

    function GQ(YY, QY, bY, lY) {
      return Number.isFinite(YY) ? Math.min(bY, Math.max(QY, YY)) : lY
    }

    function AQ(YY, QY, bY) {
      return void 0 !== YY && Number.isFinite(YY) ? Math.min(bY, Math.max(QY, YY)) : void 0
    }

    function LQ(YY) {
      const QY = HQ;
      return [Math.min(QY, Math.max(-QY, YY[0])), Math.min(QY, Math.max(-QY, YY[1])), Math.min(QY, Math.max(-QY, YY[2]))]
    }

    function mQ(YY) {
      return "string" === typeof YY ? YY : FQ(YY, 3) ? LQ(YY) : void 0
    }
    const PQ = new RegExp("^-[1-9][0-9]*$");

    function rQ(YY) {
      return "string" === typeof YY && PQ.test(YY)
    }

    function jQ(YY) {
      const QY = [];
      if (!Array.isArray(YY)) return QY;
      for (const bY of YY.slice(0, YQ)) {
        const YY = mQ(bY);
        void 0 === YY || "string" === typeof YY && !rQ(YY) || QY.push(YY)
      }
      return QY
    }

    function cQ(YY) {
      if (!FQ(YY, 3)) return;
      const QY = Math.max(Math.abs(YY[0]), Math.abs(YY[1]), Math.abs(YY[2])),
        bY = Math.hypot(YY[0] / QY, YY[1] / QY, YY[2] / QY);
      return 0 === QY || QY * bY < vQ ? void 0 : [YY[0] / QY / bY, YY[1] / QY / bY, YY[2] / QY / bY]
    }

    function hQ(YY) {
      if (void 0 !== YY) return "string" === typeof YY ? KQ.includes(YY) ? YY : void 0 : FQ(YY, 4) ? [GQ(YY[0], 0, 1, 0), GQ(YY[1], qQ, BQ, 0), GQ(YY[2], 0, 1, 1), GQ(YY[3], qQ, BQ, 1)] : "linear"
    }

    function wQ(YY) {
      if (YY) return {
        maxYaw: GQ(YY.maxYaw, 0, SY, 0),
        maxPitch: GQ(YY.maxPitch, 0, SY, 0),
        returnMs: AQ(YY.returnMs, 0, aY)
      }
    }
    const dQ = new RegExp("^#[0-9a-fA-F]{6}$");

    function gQ(YY) {
      var QY;
      if ("object" !== typeof YY || null === YY) return;
      const bY = XY,
        lY = TY;
      return {
        colour: "string" === typeof YY.colour && dQ.test(YY.colour) ? YY.colour : VQ,
        outMs: GQ(YY.outMs, lY, bY, lY),
        holdMs: GQ(null !== (QY = YY.holdMs) && void 0 !== QY ? QY : 0, 0, bY, 0),
        inMs: GQ(YY.inMs, lY, bY, lY)
      }
    }

    function zQ(YY) {
      return !0 === YY || void 0
    }

    function iQ(YY) {
      if ("object" !== typeof YY || null === YY) return !1;
      const QY = YY.lookAt;
      return Number.isFinite(YY.timeMs) && FQ(YY.position, 3) && (void 0 === QY || "string" === typeof QY || FQ(QY, 3))
    }

    function uQ(YY) {
      return {
        ...YY,
        timeMs: GQ(YY.timeMs, 0, kY, 0),
        position: LQ(YY.position),
        lookAt: mQ(YY.lookAt),
        lookDirection: cQ(YY.lookDirection),
        fov: AQ(YY.fov, IY, sY),
        easing: hQ(YY.easing)
      }
    }

    function OQ(YY) {
      const QY = [];
      if (!Array.isArray(YY)) return QY;
      for (const bY of YY.slice(0, JY)) {
        if (!iQ(bY)) continue;
        const YY = uQ(bY);
        (0 === QY.length || YY.timeMs > QY[QY.length - 1].timeMs) && QY.push(YY)
      }
      return QY
    }
    var WQ = bY(42019),
      tQ = bY(41562);

    function EQ(YY, QY) {
      for (let bY = 0; bY < QY.length; bY++) QY[bY] = YY[bY]
    }

    function UQ(YY, QY) {
      var bY;
      return null !== (bY = YY.fov) && void 0 !== bY ? bY : QY.getDefaultFov()
    }

    function NQ(YY, QY, bY, lY, HY) {
      const vY = 2 / lY,
        qY = Math.exp(-vY * HY);
      for (let BY = 0; BY < YY.length; BY++) {
        const lY = YY[BY] - bY[BY],
          VY = (QY[BY] + vY * lY) * HY;
        YY[BY] = bY[BY] + (lY + VY) * qY, QY[BY] = (QY[BY] - vY * VY) * qY
      }
    }
    class IQ {
      constructor(YY, QY, bY, lY) {
        var HY, vY, qY, BY, VY;
        this.settings = YY, this.rZ = QY, this.targets = bY, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.kF = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, uY.x)((0, iY.j)(null !== (HY = YY.viewHeading) && void 0 !== HY ? HY : 0)),
          pitch: (0, uY.m)((0, iY.j)(null !== (vY = YY.viewElevation) && void 0 !== vY ? vY : 45))
        }, this.closestDistance = null !== (qY = YY.closestDistance) && void 0 !== qY ? qY : Math.min(6, null !== (BY = YY.furthestDistance) && void 0 !== BY ? BY : 1 / 0), this.furthestDistance = null !== (VY = YY.furthestDistance) && void 0 !== VY ? VY : Math.max(64, this.closestDistance);
        const yY = (0, uY.l)(this.base.heading, this.base.pitch, this.forward),
          pY = lY.position,
          ZY = this.closestDistance;
        this.goal = [pY[0] + yY[0] * ZY, pY[1] + yY[1] * ZY, pY[2] + yY[2] * ZY, ZY, this.base.heading, this.base.pitch]
      }
      update(YY, QY, bY) {
        var lY, HY;
        this.placeGoal(null !== (lY = this.settings.fov) && void 0 !== lY ? lY : this.rZ.getBaseFov()), this.goal[4] = (0, uY.C)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const vY = null !== (HY = this.settings.smoothMs) && void 0 !== HY ? HY : 400;
        !this.started || vY < 1 ? (EQ(this.goal, this.smoothed), this.kF.fill(0), this.started = !0) : NQ(this.smoothed, this.kF, this.goal, vY, YY), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, uY.m)(this.smoothed[5]), QY.apply(this.angles, bY);
        const qY = (0, uY.l)(bY.heading, bY.pitch, this.forward);
        for (let BY = 0; BY < 3; BY++) bY.position[BY] = this.smoothed[BY] - qY[BY] * this.smoothed[3];
        bY.fov = UQ(this.settings, this.rZ)
      }
      continueFrom(YY) {
        YY instanceof IQ && (EQ(YY.goal, this.goal), EQ(YY.smoothed, this.smoothed), EQ(YY.kF, this.kF), this.framedTargets = YY.framedTargets, this.started = YY.started)
      }
      reset() {
        this.kF.fill(0), this.started = !1
      }
      placeGoal(YY) {
        var QY;
        let bY = 0;
        for (const yY of this.settings.targets) {
          const YY = this.targets.currentAimPoint(yY);
          YY && CQ(YY, this.pointAt(bY++))
        }
        if (bY > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const YY = this.targets.aimPoint(this.rZ.localPlayerId);
          YY && CQ(YY, this.pointAt(bY++))
        }
        const lY = this.goal;
        if (0 === bY) return void(lY[3] = this.withinDistances(lY[3]));
        for (let yY = 0; yY < 3; yY++) {
          let YY = 1 / 0,
            QY = -1 / 0;
          for (let lY = 0; lY < bY; lY++) YY = Math.min(YY, this.points[lY][yY]), QY = Math.max(QY, this.points[lY][yY]);
          lY[yY] = (YY + QY) / 2
        }
        let HY = 0;
        for (let yY = 0; yY < bY; yY++) {
          const YY = this.points[yY];
          HY = Math.max(HY, Math.hypot(YY[0] - lY[0], YY[1] - lY[1], YY[2] - lY[2]))
        }
        const vY = Math.tan((0, iY.j)(YY) / 2),
          qY = Math.atan(vY * (!0 === this.settings.letterbox ? tQ.f : 1)),
          BY = Math.atan(vY * this.rZ.getAspectRatio()),
          VY = (HY + (null !== (QY = this.settings.padding) && void 0 !== QY ? QY : 2)) / Math.sin(Math.min(qY, BY));
        lY[3] = this.withinDistances(VY)
      }
      withinDistances(YY) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, YY))
      }
      pointAt(YY) {
        return YY === this.points.length && this.points.push([0, 0, 0]), this.points[YY]
      }
    }
    class sQ {
      constructor(YY) {
        this.limits = YY, this.yawOffset = 0, this.pitchOffset = 0, this.BC = 0, this.pointedAt = null
      }
      continueFrom(YY) {
        this.limits && (this.yawOffset = YY.yawOffset, this.pitchOffset = YY.pitchOffset, this.BC = YY.BC)
      }
      update(YY, QY) {
        const bY = this.limits;
        if (!bY) return;
        const lY = Number.isFinite(QY.iN) ? QY.iN : 0,
          HY = Number.isFinite(QY.JN) ? QY.JN : 0;
        if (QY.pointedAt) this.BC = 0, this.pointedAt = {
          heading: QY.pointedAt.heading,
          pitch: QY.pointedAt.pitch
        };
        else if (0 !== lY || 0 !== HY) this.BC = 0, this.yawOffset += lY, this.pitchOffset += HY;
        else {
          const QY = Math.max(0, this.BC + YY - 200) - Math.max(0, this.BC - 200);
          if (this.BC += YY, void 0 !== bY.returnMs && QY > 0) {
            const YY = bY.returnMs > 0 ? Math.exp(-3 * QY / bY.returnMs) : 0;
            this.yawOffset *= YY, this.pitchOffset *= YY
          }
        }
        this.clampOffsets(bY)
      }
      clampOffsets(YY) {
        if (YY.maxYaw >= 180) this.yawOffset = (0, uY.y)(0, this.yawOffset);
        else {
          const QY = (0, iY.j)(YY.maxYaw);
          this.yawOffset = Math.max(-QY, Math.min(QY, this.yawOffset))
        }
        const QY = (0, iY.j)(YY.maxPitch);
        this.pitchOffset = Math.max(-QY, Math.min(QY, this.pitchOffset))
      }
      apply(YY, QY) {
        this.pointedAt && this.limits && (this.yawOffset = (0, uY.y)(YY.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - YY.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const bY = (0, uY.m)(YY.pitch + this.pitchOffset);
        this.pitchOffset = bY - YY.pitch, QY.heading = (0, uY.x)(YY.heading + this.yawOffset), QY.pitch = bY
      }
      unapply(YY, QY) {
        QY.heading = (0, uY.x)(YY.heading - this.yawOffset), QY.pitch = (0, uY.m)(YY.pitch - this.pitchOffset)
      }
    }
    const nQ = 1e-6;

    function MQ(YY) {
      return Math.sqrt(YY[0] * YY[0] + YY[1] * YY[1] + YY[2] * YY[2])
    }

    function aQ(YY, QY, bY, lY, HY) {
      const vY = HY * HY,
        qY = vY * HY;
      return (2 * qY - 3 * vY + 1) * YY + (qY - 2 * vY + HY) * QY + (-2 * qY + 3 * vY) * bY + (qY - vY) * lY
    }

    function XQ(YY, QY, bY, lY, HY) {
      const vY = HY * HY;
      return (6 * vY - 6 * HY) * YY + (3 * vY - 4 * HY + 1) * QY + (-6 * vY + 6 * HY) * bY + (3 * vY - 2 * HY) * lY
    }

    function TQ(YY, QY) {
      const bY = QY[0] - YY[0],
        lY = QY[1] - YY[1],
        HY = QY[2] - YY[2];
      return Math.sqrt(bY * bY + lY * lY + HY * HY)
    }

    function RQ(YY, QY, bY, lY, HY, vY) {
      for (let qY = 0; qY < 3; qY++) vY[qY] = HY ? YY[qY] * lY : bY[qY] - QY[qY];
      return HY && function(YY, QY) {
        const bY = MQ(YY);
        if (bY > QY) {
          const lY = QY / bY;
          YY[0] *= lY, YY[1] *= lY, YY[2] *= lY
        }
      }(vY, 3 * TQ(QY, bY)), vY
    }

    function SQ(YY, QY, bY, lY) {
      for (let HY = 0; HY < 3; HY++) lY[HY] = 6 * (QY[HY] - YY[HY]) - 2 * bY[HY];
      if (MQ(lY) < nQ)
        for (let HY = 0; HY < 3; HY++) lY[HY] = QY[HY] - YY[HY];
      return lY
    }

    function JQ(YY, QY) {
      return [2 * QY[0] - YY[0], 2 * QY[1] - YY[1], 2 * QY[2] - YY[2]]
    }

    function kQ(YY, QY, bY, lY, HY, vY, qY) {
      if (!vY && !qY) return 0;
      const BY = vY ? YY : 2 * QY - bY,
        VY = qY ? bY : 2 * QY - YY,
        yY = vY ? lY : HY,
        pY = qY ? HY : lY,
        ZY = (QY - BY) / yY,
        fY = (VY - QY) / pY;
      if (ZY * fY <= 0) return 0;
      const CY = (VY - BY) / (yY + pY),
        oY = 3 * Math.min(Math.abs(ZY), Math.abs(fY));
      return Math.max(-oY, Math.min(oY, CY))
    }

    function Yb(YY, QY, bY, lY, HY, vY, qY) {
      const {
        u: BY,
        segmentMs: VY
      } = YY;
      if (!YY.curved) return bY + (lY - bY) * BY;
      return aQ(bY, kQ(QY, bY, lY, YY.beforeMs, VY, vY, !0) * VY, lY, kQ(bY, lY, HY, VY, YY.afterMs, !0, qY) * VY, BY)
    }

    function Qb(YY) {
      return Math.abs(YY.pitch) >= uY.e
    }
    class bb {
      constructor(YY, QY, bY, lY, HY) {
        this.nodes = YY, this.prevNodes = bY, this.nextNodes = lY, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = YY.map(((YY, bY) => this.nodeTangent(QY, HY, bY)))
      }
      sample(YY, QY, bY) {
        const {
          index: lY,
          toIndex: HY,
          segmentMs: vY,
          curved: qY
        } = YY, BY = this.fromAngles, VY = this.toAngles, yY = this.nodeAngles(lY, bY.position, QY, BY), pY = this.nodeAngles(HY, bY.position, QY, VY);
        if (vY > 0 && "aim" !== yY && "aim" !== pY && this.liveTangent(YY, BY)) return bY.heading = (0, uY.x)(BY.heading), void(bY.pitch = BY.pitch);
        if ("none" === yY && "none" === pY) return;
        !qY && vY > 0 && ("tangent" === yY && this.liveTangent(YY, BY), "tangent" === pY && this.liveTangent(YY, VY)), "none" === yY ? (0, uY.o)(VY, BY) : "none" === pY && (0, uY.o)(BY, VY);
        const ZY = qY && YY.beforeIndex >= 0 && "none" !== this.nodeAngles(YY.beforeIndex, bY.position, QY, this.beforeAngles),
          fY = qY && YY.afterIndex >= 0 && "none" !== this.nodeAngles(YY.afterIndex, bY.position, QY, this.afterAngles),
          CY = (0, uY.C)(BY.heading, VY.heading),
          oY = Yb(YY, ZY ? (0, uY.C)(BY.heading, this.beforeAngles.heading) : 0, BY.heading, CY, fY ? (0, uY.C)(CY, this.afterAngles.heading) : 0, ZY, fY);
        bY.heading = (0, uY.x)(oY), bY.pitch = (0, uY.m)(Yb(YY, this.beforeAngles.pitch, BY.pitch, VY.pitch, this.afterAngles.pitch, ZY, fY))
      }
      nodeAngles(YY, QY, bY, lY) {
        const HY = this.rawNodeAngles(YY, QY, bY, lY);
        return "none" !== HY && Qb(lY) && !this.borrowHeading(this.prevNodes[YY], QY, bY, lY) && this.borrowHeading(this.nextNodes[YY], QY, bY, lY), HY
      }
      borrowHeading(YY, QY, bY, lY) {
        const HY = this.borrowedAngles;
        return !(YY < 0 || "none" === this.rawNodeAngles(YY, QY, bY, HY) || Qb(HY)) && (lY.heading = HY.heading, !0)
      }
      rawNodeAngles(YY, QY, bY, lY) {
        const HY = this.nodes[YY].keyframe;
        if (HY.lookDirection) return (0, uY.p)(HY.lookDirection, lY), "aim";
        if (void 0 !== HY.lookAt) {
          const YY = bY(HY.lookAt);
          if (YY) return (0, uY.t)(QY, YY, lY), "aim"
        }
        const vY = this.tangents[YY];
        return vY ? ((0, uY.o)(vY, lY), "tangent") : "none"
      }
      liveTangent(YY, QY) {
        const bY = this.nodes[YY.index].position,
          lY = this.nodes[YY.toIndex].position,
          HY = this.derivative;
        for (let vY = 0; vY < 3; vY++) HY[vY] = XQ(bY[vY], YY.fromTangent[vY], lY[vY], YY.toTangent[vY], YY.u);
        return MQ(HY) > 1e-9 ? ((0, uY.p)(HY, QY), !0) : !(TQ(bY, lY) < nQ) && ((0, uY.p)(SQ(bY, lY, YY.u < .5 ? YY.toTangent : YY.fromTangent, HY), QY), !0)
      }
      nodeTangent(YY, QY, bY) {
        var lY;
        const HY = YY[bY];
        if (MQ(HY) > 1e-9) return (0, uY.p)(HY, {
          heading: 0,
          pitch: 0
        });
        const vY = null !== (lY = this.restDirectionTo(bY, bY + 1, YY, QY)) && void 0 !== lY ? lY : this.restDirectionTo(bY, bY - 1, YY, QY);
        return vY ? (0, uY.p)(vY, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(YY, QY, bY, lY) {
        const HY = this.nodes[YY],
          vY = this.nodes[QY];
        if (!vY || TQ(HY.position, vY.position) < nQ) return null;
        const [qY, BY] = QY > YY ? [HY, vY] : [vY, HY], VY = RQ(bY[QY], qY.position, BY.position, BY.timeMs - qY.timeMs, lY, [0, 0, 0]);
        return SQ(qY.position, BY.position, VY, [0, 0, 0])
      }
    }

    function lb(YY, QY) {
      const bY = YY.lookDirection || QY.lookDirection ? function(YY, QY) {
        if (!YY || !QY) return YY === QY;
        const bY = MQ(YY),
          lY = MQ(QY);
        return Math.hypot(YY[0] / bY - QY[0] / lY, YY[1] / bY - QY[1] / lY, YY[2] / bY - QY[2] / lY) < nQ
      }(YY.lookDirection, QY.lookDirection) : (lY = YY.lookAt, HY = QY.lookAt, "object" !== typeof lY || "object" !== typeof HY ? lY === HY : TQ(lY, HY) < nQ);
      var lY, HY;
      return TQ(YY.position, QY.position) < nQ && YY.fov === QY.fov && bY
    }
    class Hb {
      constructor(YY, QY, bY) {
        if (this.smooth = QY, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === YY.length) throw new Error("A camera path needs at least one keyframe");
        for (let qY = 1; qY < YY.length; qY++)
          if (!(YY[qY].timeMs > YY[qY - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = YY.map((YY => {
          var QY;
          return {
            timeMs: YY.timeMs,
            position: [...YY.position],
            keyframe: YY,
            easing: (0, yQ.o)(null !== (QY = YY.easing) && void 0 !== QY ? QY : "linear")
          }
        }));
        const lY = this.nodes[0],
          HY = this.nodes[this.nodes.length - 1],
          vY = bY && this.nodes.length > 1;
        vY && !lb(lY.keyframe, HY.keyframe) && this.nodes.push({
          ...lY,
          timeMs: HY.timeMs + (HY.timeMs - lY.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = vY ? this.nodes[this.nodes.length - 1].timeMs - lY.timeMs : 0, this.prevNodes = this.nodes.map(((YY, QY) => this.neighbour(QY, -1))), this.nextNodes = this.nodes.map(((YY, QY) => this.neighbour(QY, 1))), this.prevGaps = this.prevNodes.map(((YY, QY) => YY >= 0 ? this.gapMs(QY, -1) : 0)), this.nextGaps = this.nextNodes.map(((YY, QY) => YY >= 0 ? this.gapMs(QY, 1) : 0)), this.velocities = this.nodes.map(((YY, QY) => {
          const bY = this.prevNodes[QY],
            lY = this.nextNodes[QY];
          return function(YY, QY, bY, lY, HY, vY) {
            if (vY[0] = 0, vY[1] = 0, vY[2] = 0, !YY && !bY) return vY;
            const qY = null !== YY && void 0 !== YY ? YY : JQ(null !== bY && void 0 !== bY ? bY : QY, QY),
              BY = null !== bY && void 0 !== bY ? bY : JQ(null !== YY && void 0 !== YY ? YY : QY, QY),
              VY = YY ? lY : HY,
              yY = bY ? HY : lY,
              pY = TQ(qY, QY),
              ZY = TQ(QY, BY);
            if (pY < nQ || ZY < nQ) return vY;
            const fY = Math.sqrt(pY),
              CY = Math.sqrt(ZY),
              oY = (fY + CY) / (VY + yY);
            for (let FY = 0; FY < 3; FY++) {
              const YY = (QY[FY] - qY[FY]) / fY - (BY[FY] - qY[FY]) / (fY + CY) + (BY[FY] - QY[FY]) / CY;
              vY[FY] = YY * oY
            }
            return vY
          }(bY >= 0 ? this.nodes[bY].position : null, YY.position, lY >= 0 ? this.nodes[lY].position : null, this.prevGaps[QY], this.nextGaps[QY], [0, 0, 0])
        })), this.aim = new bb(this.nodes, this.velocities, this.prevNodes, this.nextNodes, QY)
      }
      sample(YY, QY, bY, lY) {
        const HY = this.findSegment(this.pathTime(YY));
        this.samplePosition(HY, lY.position), this.aim.sample(HY, QY, lY);
        const {
          beforeIndex: vY,
          afterIndex: qY
        } = HY;
        lY.fov = Yb(HY, vY >= 0 ? this.fovAt(vY, bY) : 0, this.fovAt(HY.index, bY), this.fovAt(HY.toIndex, bY), qY >= 0 ? this.fovAt(qY, bY) : 0, vY >= 0, qY >= 0)
      }
      pathTime(YY) {
        const QY = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || YY <= QY) return YY;
        const bY = YY - QY;
        return QY + bY - this.loopMs * Math.floor(bY / this.loopMs)
      }
      findSegment(YY) {
        const QY = this.nodes,
          bY = this.segment;
        let lY = bY.index;
        for (YY < QY[lY].timeMs && (lY = 0); lY < QY.length - 2 && QY[lY + 1].timeMs <= YY;) lY++;
        const HY = Math.min(lY + 1, QY.length - 1),
          vY = QY[HY].timeMs - QY[lY].timeMs;
        return bY.index = lY, bY.toIndex = HY, bY.segmentMs = vY, bY.u = vY > 0 ? (0, yQ.k)((YY - QY[lY].timeMs) / vY, QY[lY].easing) : 1, bY.curved = this.smooth && vY > 0, bY.beforeIndex = this.prevNodes[lY], bY.afterIndex = this.nextNodes[HY], bY.beforeMs = this.prevGaps[lY], bY.afterMs = this.nextGaps[HY], bY
      }
      samplePosition(YY, QY) {
        const {
          fromTangent: bY,
          toTangent: lY,
          curved: HY
        } = YY, vY = this.nodes[YY.index].position, qY = this.nodes[YY.toIndex].position;
        RQ(this.velocities[YY.index], vY, qY, YY.segmentMs, HY, bY), RQ(this.velocities[YY.toIndex], vY, qY, YY.segmentMs, HY, lY);
        const BY = YY.u;
        for (let VY = 0; VY < 3; VY++) QY[VY] = HY ? aQ(vY[VY], bY[VY], qY[VY], lY[VY], BY) : vY[VY] + (qY[VY] - vY[VY]) * BY
      }
      fovAt(YY, QY) {
        var bY;
        return null !== (bY = this.nodes[YY].keyframe.fov) && void 0 !== bY ? bY : QY
      }
      neighbour(YY, QY) {
        const bY = this.nodes.length - 1,
          lY = YY + QY;
        return lY >= 0 && lY <= bY ? lY : this.loopMs <= 0 || bY < 2 ? -1 : lY < 0 ? bY - 1 : 1
      }
      gapMs(YY, QY) {
        const bY = this.nodes.length - 1;
        if (1 === QY) {
          const QY = YY === bY ? 0 : YY;
          return this.nodes[QY + 1].timeMs - this.nodes[QY].timeMs
        }
        const lY = 0 === YY ? bY : YY;
        return this.nodes[lY].timeMs - this.nodes[lY - 1].timeMs
      }
    }

    function vb(YY, QY, bY) {
      return null !== bY && Number.isFinite(bY) ? (YY.set(QY, bY), bY) : YY.get(QY)
    }
    class qb {
      constructor(YY) {
        this.rZ = YY, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = QY => YY.getEntityPosition(QY), this.readAimPoint = QY => YY.getEntityAimPoint(QY)
      }
      aimPoint(YY) {
        return "string" !== typeof YY ? FQ(YY, 3) ? YY : null : this.resolve(YY, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(YY) {
        const QY = "string" === typeof YY ? this.rZ.getEntityAimPoint(YY) : YY;
        return QY && FQ(QY, 3) ? QY : null
      }
      feetPosition(YY) {
        return this.resolve(YY, this.readFeet, this.lastFeet)
      }
      heading(YY) {
        const QY = vb(this.lastHeadings, YY, this.rZ.getEntityHeading(YY));
        return void 0 !== QY ? QY : YY === this.rZ.localPlayerId ? 0 : this.heading(this.rZ.localPlayerId)
      }
      pitch(YY) {
        var QY;
        return null !== (QY = vb(this.lastPitches, YY, this.rZ.getEntityPitch(YY))) && void 0 !== QY ? QY : 0
      }
      lookHeading(YY) {
        var QY;
        return null !== (QY = vb(this.lastLookHeadings, YY, this.rZ.getEntityLookHeading(YY))) && void 0 !== QY ? QY : this.heading(YY)
      }
      resolve(YY, QY, bY) {
        const lY = QY(YY);
        let HY = bY.get(YY);
        return lY && FQ(lY, 3) ? (HY || (HY = [0, 0, 0], bY.set(YY, HY)), HY[0] = lY[0], HY[1] = lY[1], HY[2] = lY[2], HY) : HY || (YY === this.rZ.localPlayerId ? null : this.resolve(this.rZ.localPlayerId, QY, bY))
      }
    }
    const Bb = 20 * Math.PI / 180,
      Vb = Math.cos(Bb);
    class yb {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(YY, QY, bY, lY) {
        this.advance(lY);
        const HY = this.slice;
        YY < QY && (YY < this.nearest[HY] || !this.holdsAlong(HY, bY)) && (this.nearest[HY] = YY, this.nearestDir.set(bY, 3 * HY));
        let vY = Math.min(YY, QY);
        for (let VY = 0; VY < 8; VY++) this.nearest[VY] < vY && this.holdsAlong(VY, bY) && (vY = this.nearest[VY]);
        const qY = this.distance,
          BY = qY < 0 || vY <= qY ? vY : vY + (qY - vY) * Math.exp(-lY / 150);
        return QY - BY < .001 ? (this.reset(), QY) : (this.distance = BY, BY)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      K3(YY) {
        this.distance = YY.distance, this.nearest.set(YY.nearest), this.nearestDir.set(YY.nearestDir), this.slice = YY.slice, this.sliceLeftMs = YY.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(YY, QY) {
        const bY = 3 * YY;
        return QY[0] * this.nearestDir[bY] + QY[1] * this.nearestDir[bY + 1] + QY[2] * this.nearestDir[bY + 2] >= Vb
      }
      advance(YY) {
        if (YY >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= YY; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function pb(YY) {
      return {
        heading: YY.heading,
        pitch: YY.pitch
      }
    }

    function Zb(YY, QY) {
      Number.isFinite(YY.heading) && Number.isFinite(YY.pitch) || (0, uY.o)(QY, YY)
    }

    function fb(YY, QY, bY, lY, HY) {
      if (QY) return void(0, uY.p)(QY, HY);
      const vY = lY.aimPoint(bY);
      vY && (0, uY.t)(YY, vY, HY)
    }
    class Cb {
      constructor(YY, QY, bY, lY) {
        this.settings = YY, this.rZ = QY, this.targets = bY, this.base = void 0, this.base = pb(lY)
      }
      update(YY, QY, bY) {
        var lY;
        const HY = this.settings;
        CQ(HY.position, bY.position), fb(HY.position, HY.lookDirection, null !== (lY = HY.lookAt) && void 0 !== lY ? lY : this.rZ.localPlayerId, this.targets, this.base), QY.apply(this.base, bY), bY.fov = UQ(HY, this.rZ)
      }
      continueFrom(YY) {
        YY instanceof Cb && (0, uY.o)(YY.base, this.base)
      }
      reset(YY) {
        Zb(this.base, YY)
      }
    }
    class ob {
      constructor(YY, QY, bY, lY) {
        this.settings = YY, this.rZ = QY, this.targets = bY, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.kF = [0, 0, 0], this.started = !1, this.pull = new yb, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new WQ.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = pb(lY), this.goal = [...lY.position]
      }
      update(YY, QY, bY, lY) {
        var HY, vY;
        const qY = this.settings,
          BY = null !== (HY = qY.target) && void 0 !== HY ? HY : this.rZ.localPlayerId,
          VY = this.targets.feetPosition(BY),
          yY = "eye" === qY.anchor,
          pY = yY && !qY.lookDirection && void 0 === qY.lookAt;
        this.drag.update(lY);
        let ZY = !1;
        var fY, CY;
        VY && (ZY = this.foundFeet && TQ(this.lastFeet, VY) > 32 + .1 * YY, CQ(VY, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (fY = yY ? this.targets.aimPoint(BY) : null) && void 0 !== fY ? fY : VY, BY), pY || this.drag.orbit(this.goal, null !== (CY = this.targets.aimPoint(BY)) && void 0 !== CY ? CY : VY));
        const oY = null !== (vY = qY.smoothMs) && void 0 !== vY ? vY : 0;
        !this.started || oY < 1 || ZY ? (CQ(this.goal, this.smoothed), this.kF.fill(0), this.started = !0) : NQ(this.smoothed, this.kF, this.goal, oY, YY), ZY && this.pull.reset(), CQ(this.smoothed, bY.position);
        const FY = !0 === qY.avoidTerrain ? this.pullIn(BY, YY, bY) : 1;
        let xY = this.goal;
        if ("target" === qY.offsetSpace) xY = bY.position;
        else if (FY < 1) {
          xY = this.aimOrigin;
          for (let YY = 0; YY < 3; YY++) xY[YY] = bY.position[YY] + (this.goal[YY] - this.smoothed[YY]) * FY
        }
        if (pY) {
          const QY = this.targets.lookHeading(BY),
            bY = this.targets.pitch(BY),
            lY = 1 - Math.exp(-YY / 50),
            HY = (0, uY.x)(this.eyeHeading + (0, uY.y)(this.eyeHeading, QY) * lY),
            vY = this.eyePitch + (bY - this.eyePitch) * lY,
            qY = BY !== this.rZ.localPlayerId && Number.isFinite(HY) && Number.isFinite(vY) && !ZY;
          this.eyeHeading = qY ? HY : (0, uY.x)(QY), this.eyePitch = qY ? vY : bY, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var KY;
          this.eyeHeading = NaN, this.eyePitch = NaN, fb(xY, qY.lookDirection, null !== (KY = qY.lookAt) && void 0 !== KY ? KY : BY, this.targets, this.base)
        }
        QY.apply(pY && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, bY), bY.fov = UQ(qY, this.rZ)
      }
      continueFrom(YY) {
        YY instanceof ob && UY(YY.settings.target, this.settings.target) && ((0, uY.o)(YY.base, this.base), CQ(YY.goal, this.goal), CQ(YY.lastFeet, this.lastFeet), this.foundFeet = YY.foundFeet, CQ(YY.smoothed, this.smoothed), CQ(YY.kF, this.kF), this.started = YY.started, this.eyeHeading = YY.eyeHeading, this.eyePitch = YY.eyePitch, YY.settings.anchor === this.settings.anchor && this.drag.K3(YY.drag), !0 === YY.settings.avoidTerrain && this.pull.K3(YY.pull))
      }
      reset(YY) {
        Zb(this.base, YY), this.kF.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(YY, QY, bY) {
        const lY = this.targets.aimPoint(YY),
          HY = bY.position,
          vY = lY ? TQ(lY, HY) : NaN;
        if (!lY || !(vY > 0)) return this.pull.reset(), 1;
        const qY = this.toCamera;
        for (let VY = 0; VY < 3; VY++) qY[VY] = (HY[VY] - lY[VY]) / vY;
        const BY = this.pull.update(function(YY, QY, bY, lY) {
          const HY = YY.raycastTerrain(QY, bY, lY);
          return null !== HY && Number.isFinite(HY) ? Math.min(lY, Math.max(0, HY - .2)) : lY
        }(this.rZ, lY, qY, vY), vY, qY, QY);
        if (BY >= vY) return 1;
        for (let VY = 0; VY < 3; VY++) HY[VY] = lY[VY] + qY[VY] * BY;
        return BY / vY
      }
      placeGoal(YY, QY) {
        const bY = this.settings.offset;
        let lY = bY[0],
          HY = bY[2];
        if ("target" === this.settings.offsetSpace) {
          const YY = this.targets.heading(QY),
            vY = Math.cos(YY),
            qY = Math.sin(YY);
          lY = bY[0] * vY + bY[2] * qY, HY = -bY[0] * qY + bY[2] * vY
        }
        this.goal[0] = YY[0] + lY, this.goal[1] = YY[1] + bY[1], this.goal[2] = YY[2] + HY
      }
    }
    class Fb {
      constructor(YY, QY, bY, lY) {
        var HY, vY;
        this.settings = YY, this.rZ = QY, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = YY.keyframes.length > 0 ? new Hb(YY.keyframes, null === (HY = YY.smooth) || void 0 === HY || HY, null !== (vY = YY.loop) && void 0 !== vY && vY) : null, this.base = oQ(lY, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = YY => bY.aimPoint(YY)
      }
      update(YY, QY, bY) {
        this.elapsedMs += YY;
        const lY = UQ(this.settings, this.rZ);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, lY, this.base) : this.base.fov = lY, CQ(this.base.position, bY.position), bY.fov = this.base.fov, QY.apply(this.base, bY)
      }
      continueFrom(YY) {
        YY instanceof Fb && UY(YY.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = YY.elapsedMs, oQ(YY.base, this.base))
      }
      reset(YY) {
        Zb(this.base, YY), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function xb(YY, QY) {
      return function(YY, QY) {
        return UY(YY, QY, EY)
      }(YY, QY)
    }
    class Kb {
      constructor(YY, QY, bY) {
        var lY;
        this.settings = YY, this.rZ = QY, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const HY = null !== bY && bY.settings.mode === YY.mode,
          vY = HY ? bY.pose : QY.getDefaultPose();
        this.pose = oQ(vY, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = oQ(HY ? bY.lastGoodPose : vY, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new sQ(YY.playerLook), this.targets = null !== (lY = null === bY || void 0 === bY ? void 0 : bY.targets) && void 0 !== lY ? lY : new qb(QY);
        const qY = oQ(vY, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        HY && bY.look.unapply(qY, qY), this.mode = function(YY, QY, bY, lY) {
          switch (YY.mode) {
            case "fixed":
              return new Cb(YY, QY, bY, lY);
            case "follow":
              return new ob(YY, QY, bY, lY);
            case "path":
              return new Fb(YY, QY, bY, lY);
            case "frame":
              return new IQ(YY, QY, bY, lY)
          }
        }(YY, QY, this.targets, qY), HY && (this.look.continueFrom(bY.look), this.mode.continueFrom(bY.mode))
      }
      update(YY, QY) {
        return this.look.update(YY, QY), this.mode.update(YY, this.look, this.pose, QY), xQ(this.pose) ? oQ(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), oQ(this.lastGoodPose, this.pose), this.mode.reset(xQ(this.lastGoodPose) ? this.lastGoodPose : this.rZ.getDefaultPose())), this.pose
      }
    }

    function eb(YY) {
      return [0, 0, YY[2], YY[3]]
    }
    class Db {
      constructor(YY) {
        this.rZ = YY, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new ZQ, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(YY) {
        const QY = function(YY) {
          if ("object" !== typeof YY || null === YY) return {
            mode: "default"
          };
          const QY = {
              blendInMs: AQ(YY.blendInMs, 0, NY),
              blendEasing: hQ(YY.blendEasing),
              transition: gQ(YY.transition),
              letterbox: zQ(YY.letterbox),
              hideHud: zQ(YY.hideHud)
            },
            bY = {
              mode: "default",
              ...QY
            };
          if ("default" === YY.mode || "fixed" === YY.mode && !FQ(YY.position, 3)) return bY;
          const lY = {
            ...QY,
            fov: AQ(YY.fov, IY, sY),
            playerFacing: (HY = YY.playerFacing, eQ.includes(HY) ? HY : void 0),
            playerLook: wQ(YY.playerLook)
          };
          var HY, vY, qY;
          switch (YY.mode) {
            case "fixed":
              return {
                ...YY, ...lY, position: LQ(YY.position), lookAt: mQ(YY.lookAt), lookDirection: cQ(YY.lookDirection)
              };
            case "follow":
              return {
                ...YY, ...lY, target: "string" === typeof YY.target ? YY.target : void 0, anchor: (qY = YY.anchor, DQ.includes(qY) ? qY : void 0), lookAt: mQ(YY.lookAt), offset: (vY = YY.offset, Array.isArray(vY) ? [GQ(vY[0], -nY, nY, 0), GQ(vY[1], -nY, nY, 0), GQ(vY[2], -nY, nY, 0)] : [0, 0, 0]), lookDirection: cQ(YY.lookDirection), smoothMs: AQ(YY.smoothMs, 0, MY)
              };
            case "path":
              return {
                ...YY, ...lY, keyframes: OQ(YY.keyframes)
              };
            case "frame":
              return {
                ...YY, ...lY, targets: jQ(YY.targets), viewHeading: AQ(YY.viewHeading, -bQ, bQ), viewElevation: AQ(YY.viewElevation, 0, lQ), padding: AQ(YY.padding, 0, QQ), closestDistance: AQ(YY.closestDistance, 0, QQ), furthestDistance: AQ(YY.furthestDistance, 0, QQ), smoothMs: AQ(YY.smoothMs, 0, MY)
              };
            default:
              return bY
          }
        }(YY);
        if (UY(QY, this.pending ? this.pending.settings : this.settings)) return;
        const bY = xb(this.settings, QY);
        if (void 0 !== QY.transition && !bY) return this.pending = {
          settings: QY,
          shot: "default" === QY.mode ? null : new Kb(QY, this.rZ, null)
        }, void this.fade.fadeOut(QY.transition);
        const lY = null !== this.pending;
        this.pending = null, !lY && bY || this.fade.fadeIn(TY), this.show(QY, !1)
      }
      show(YY, QY) {
        var bY, lY;
        if (UY(YY, this.settings)) return;
        const HY = !QY && xb(this.settings, YY);
        this.settings = YY;
        const vY = null !== this.blend && this.blend.elapsedMs > 0,
          qY = oQ(this.hasOutput ? this.output : this.rZ.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === YY.mode ? null : new Kb(YY, this.rZ, QY ? null : this.shot), HY) return;
        const BY = QY || !this.shot && !this.hasOutput ? 0 : null !== (bY = YY.blendInMs) && void 0 !== bY ? bY : 0;
        if (BY <= 0) return void(this.blend = null);
        const VY = (0, yQ.o)(null !== (lY = YY.blendEasing) && void 0 !== lY ? lY : "easeInOut");
        this.blend = {
          from: qY,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: BY,
          easing: vY ? eb(VY) : VY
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
      update(YY, QY) {
        const bY = Number.isFinite(YY) && YY > 0 ? YY : 0;
        if (this.fade.advance(bY) && null !== this.pending) {
          const {
            settings: YY
          } = this.pending;
          this.pending = null, this.show(YY, !0)
        }
        this.loadingPositions.length = 0;
        const lY = this.pending;
        if (null !== lY && void 0 !== lY && lY.shot) {
          const YY = "path" === lY.settings.mode ? 0 : bY;
          this.noteLoadingPosition(lY.shot.update(YY, fQ).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const HY = this.shot ? this.shot.update(bY, QY) : this.rZ.getDefaultPose();
        this.shot && this.noteLoadingPosition(HY.position);
        const vY = this.blend;
        if (!vY) return this.writeOutput(HY);
        vY.elapsedMs += bY;
        const qY = Math.min(1, vY.elapsedMs / vY.durationMs);
        if (vY.headingDelta = Number.isFinite(vY.headingDelta) ? (0, uY.C)(vY.headingDelta, HY.heading - vY.from.heading) : (0, uY.y)(vY.from.heading, HY.heading), function(YY, QY, bY, lY, HY) {
            for (let vY = 0; vY < 3; vY++) HY.position[vY] = YY.position[vY] + (QY.position[vY] - YY.position[vY]) * lY;
            HY.heading = (0, uY.x)(YY.heading + bY * lY), HY.pitch = YY.pitch + (QY.pitch - YY.pitch) * lY, HY.fov = YY.fov + (QY.fov - YY.fov) * lY
          }(vY.from, HY, vY.headingDelta, (0, yQ.k)(qY, vY.easing), this.mixed), qY >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else vY.fromScripted && this.noteLoadingPosition(vY.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(YY) {
        if (YY.every(Number.isFinite)) {
          const QY = this.loadingPositions;
          QY.push(CQ(YY, this.loadingSlots[QY.length]))
        }
      }
      writeOutput(YY) {
        const QY = this.output;
        xQ(YY) ? oQ(YY, QY) : this.hasOutput || oQ(this.rZ.getDefaultPose(), QY), QY.pitch = (0, uY.m)(QY.pitch);
        const bY = this.rZ.getDefaultFov(),
          lY = Number.isFinite(bY) && bY > 0 && bY < 180,
          HY = lY ? Math.min(IY, bY) : IY,
          vY = lY ? Math.max(sY, bY) : sY;
        return QY.fov = Number.isFinite(QY.fov) ? Math.min(vY, Math.max(HY, QY.fov)) : vY, this.hasOutput = !0, QY
      }
    }
    var Gb = bY(43179),
      Ab = bY(4133);

    function Lb(YY) {
      if (!rQ(YY)) return null;
      const QY = Number(YY);
      return (0 | QY) === QY ? QY : null
    }
    class mb {
      constructor(YY) {
        this.api = YY, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wv = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = FY.gd, this.localName = String(FY.gd)
      }
      readView() {
        this.defaultPoseRead = !1, this.wv = null;
        const YY = this.api.queries.directorView() >= FY.yb.BYTES ? this.api.scratchData(FY.yb.BYTES, "the director's view") : null;
        null !== YY && (this.defaultFov = (0, iY.t)(FY.yb.fov(YY, 0)), this.baseFov = (0, iY.t)(FY.yb.baseFov(YY, 0)), this.aspect = FY.yb.aspect(YY, 0), this.bodyHeading = FY.yb.bodyHeading(YY, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(YY) {
        this.viewHeading = YY
      }
      get localPlayerId() {
        const YY = FY.v.localId(this.api.apiView, 0);
        return YY !== this.localId && (this.localId = YY, this.localName = String(YY)), this.localName
      }
      getEntityPosition(YY) {
        return this.readEntity(YY) ? this.entityFeet : null
      }
      getEntityAimPoint(YY) {
        return this.readEntity(YY) ? this.entityAim : null
      }
      getEntityHeading(YY) {
        const QY = Lb(YY);
        if (null === QY) return null;
        const bY = FY.v.localId(this.api.apiView, 0);
        return QY === bY && bY !== FY.gd ? this.viewHeading : this.readEntity(YY) ? this.entityHeading : null
      }
      getEntityPitch(YY) {
        return this.readEntity(YY) ? this.entityPitch : null
      }
      getEntityLookHeading(YY) {
        return this.readEntity(YY) ? this.entityLookHeading : null
      }
      raycastTerrain(YY, QY, bY) {
        const lY = this.api.queries.cameraSweep(YY[0], YY[1], YY[2], QY[0], QY[1], QY[2], bY);
        return lY < bY - 1e-6 ? lY : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const YY = this.defaultPose;
        YY.fov = this.defaultFov;
        const QY = this.api.queries.directorDefaultPose() >= FY.sb.BYTES ? this.api.scratchData(FY.sb.BYTES, "the director's default pose") : null;
        if (null === QY) return YY;
        for (let bY = 0; bY < 3; bY++) YY.position[bY] = FY.sb.eye(QY, 0, bY);
        return YY.heading = FY.sb.heading(QY, 0), YY.pitch = FY.sb.pitch(QY, 0), YY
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
      readEntity(YY) {
        const QY = Lb(YY);
        if (null === QY) return !1;
        if (QY === this.wv) return this.entityLive;
        this.wv = QY;
        const bY = this.api.queries.directorEntity(QY) >= FY.ub.BYTES ? this.api.scratchData(FY.ub.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== bY, null === bY) return !1;
        for (let vY = 0; vY < 3; vY++) this.entityFeet[vY] = FY.ub.feet(bY, 0, vY), this.entityAim[vY] = this.entityFeet[vY];
        this.entityAim[1] += FY.ub.eyeHeight(bY, 0), this.entityHeading = FY.ub.heading(bY, 0);
        const lY = FY.ub.pitch(bY, 0);
        this.entityPitch = Number.isNaN(lY) ? null : lY;
        const HY = FY.ub.lookHeading(bY, 0);
        return this.entityLookHeading = Number.isNaN(HY) ? null : HY, !0
      }
    }
    const Pb = {
        mode: "default"
      },
      rb = {
        show: () => {},
        clear: () => {}
      };

    function jb() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class cb {
      constructor(YY) {
        this.options = YY, this.rZ = void 0, this.director = void 0, this.latest = Pb, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          iN: 0,
          JN: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = FY.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.qC = new Int32Array(3 * FY.Zd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * FY.Zd), this.rZ = new mb(YY.api), this.director = new Db(this.rZ)
      }
      settingsChanged(YY) {
        let QY = Pb;
        if (YY.length > 0) try {
          QY = (0, Gb.b)(YY)
        } catch {}
        this.latest = QY, this.pending = QY
      }
      call(YY, QY, bY, lY, HY, vY) {
        var qY, BY;
        this.holding = !1;
        const VY = this.answeredPose && 0 === (lY & FY.vb.Held);
        let yY;
        try {
          yY = this.answer(YY, QY, bY, lY, HY, vY), this.threw = !1
        } catch (pY) {
          this.options.reportError(pY);
          yY = !this.threw && this.answeredPose && !VY ? this.sendLastPose() : FY.ob.None, this.threw = !0
        }
        return this.answeredPose = yY !== FY.ob.None, this.holding = this.answeredPose && !VY, null === (qY = (BY = this.options).showFacing) || void 0 === qY || qY.call(BY, this.holding ? this.facing : null), yY
      }
      holdsView() {
        return this.holding
      }
      answer(YY, QY, bY, lY, HY, vY) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          rZ: qY
        } = this;
        qY.readView();
        if (0 !== (lY & FY.vb.Held) || qY.setViewHeading((0, uY.x)(qY.bodyHeading)), void 0 !== this.pending) {
          const YY = this.pending;
          this.pending = void 0, this.director.setSettings(YY), this.syncShownSettings()
        }
        this.readLook((0, Ab.d)(QY), (0, Ab.d)(bY), lY, (0, Ab.d)(HY), (0, Ab.d)(vY));
        const BY = this.director.update(YY / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !BY) return FY.ob.None;
        const VY = this.lastPose;
        return CQ(BY.position, VY.position), VY.heading = (0, uY.x)(BY.heading), VY.pitch = (0, uY.m)(BY.pitch), VY.fovRadians = (0, iY.j)(BY.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return FY.ob.Pose;
        switch (this.facing) {
          case "camera":
            return FY.ob.FaceCamera;
          case "cursor":
            return FY.ob.FaceCursor;
          default:
            return FY.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: YY,
          heading: QY,
          pitch: bY,
          fovRadians: lY
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(YY[0], YY[1], YY[2], QY, bY, lY) ? FY.ob.None : this.lastAnswer
      }
      afterFrame(YY) {
        YY ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Pb, this.idle()
      }
      restart() {
        const YY = this.holding;
        this.idle(), this.holding = YY
      }
      idle() {
        var YY, QY;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Db(this.rZ), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (YY = (QY = this.options).showFacing) || void 0 === YY || YY.call(QY, null), this.setCentres(0)
      }
      syncShownSettings() {
        const YY = this.director.getSettings();
        if (YY === this.shownSettings) return;
        this.shownSettings = YY;
        const QY = function(YY) {
          var QY;
          const bY = "default" === YY.mode ? "movement" : null !== (QY = YY.playerFacing) && void 0 !== QY ? QY : "movement";
          return "cursor" === bY ? {
            facing: bY,
            mouseTurns: null
          } : {
            facing: bY,
            mouseTurns: "default" !== YY.mode && void 0 !== YY.playerLook ? "look" : "view"
          }
        }(YY);
        this.facing = QY.facing, this.mouseTurns = QY.mouseTurns
      }
      readLook(YY, QY, bY, lY, HY) {
        const vY = this.look;
        (0, WQ.j)(vY);
        const qY = 0 !== (bY & FY.vb.LookPointed);
        if (null === this.mouseTurns && !qY) return vY.iN = 0, vY.JN = 0, void(vY.pointedAt = void 0);
        let BY;
        qY && (this.pointedAt.heading = lY, this.pointedAt.pitch = HY, BY = this.pointedAt);
        const {
          rZ: VY
        } = this;
        VY.setViewHeading(function(YY, QY, bY, lY, HY, vY) {
          return vY.iN = 0, vY.JN = 0, vY.pointedAt = void 0, void 0 !== lY ? HY ? (vY.pointedAt = lY, YY) : (0, uY.x)(lY.heading) : HY ? (vY.iN = QY, vY.JN = bY, YY) : (0, uY.x)(YY + QY)
        }(VY.getViewHeading(), YY, QY, BY, "look" === this.mouseTurns, vY))
      }
      writeCentres(YY) {
        const QY = this.next,
          bY = Math.min(YY.length, FY.Zd);
        for (let lY = 0; lY < bY; lY++)
          for (let bY = 0; bY < 3; bY++) QY[3 * lY + bY] = Math.floor(YY[lY][bY] / FY.F);
        this.setCentres(bY)
      }
      setCentres(YY) {
        const {
          qC: QY,
          next: bY
        } = this;
        let lY = YY === this.centresLen;
        for (let HY = 0; lY && HY < 3 * YY; HY++) lY = QY[HY] === bY[HY];
        lY || (QY.fill(0), QY.set(bY.subarray(0, 3 * YY)), this.centresLen = YY, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const YY = this.options.cmd();
        null !== YY && (0, FY.Zf)(YY, 0, this.qC, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var YY, QY, bY;
        return null !== (YY = null === (QY = (bY = this.options).screen) || void 0 === QY ? void 0 : QY.call(bY)) && void 0 !== YY ? YY : rb
      }
      hidden() {
        var YY;
        return (null !== (YY = this.options.isPageHidden) && void 0 !== YY ? YY : jb)()
      }
      now() {
        var YY, QY, bY;
        return null !== (YY = null === (QY = (bY = this.options).now) || void 0 === QY ? void 0 : QY.call(bY)) && void 0 !== YY ? YY : performance.now()
      }
    }
    var hb = bY(912);
    var wb = bY(41103);
    const db = FY.F * FY.F * FY.F,
      gb = Math.log2(FY.F),
      zb = FY.F - 1,
      ib = 65535,
      ub = FY.S.BYTES / 4,
      Ob = new Uint16Array(db);

    function Wb(YY, QY, bY) {
      return YY * FY.F * FY.F + QY * FY.F + bY
    }
    class tb {
      constructor(YY) {
        this.chunk = YY
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(YY, QY, bY) {
        return Wb(YY, QY, bY)
      }
    }
    class Eb {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Ub {
      constructor(YY, QY, bY, lY) {
        this.table = YY, this.slot = QY, this.generation = bY, this.epoch = lY, this.Kf = new tb(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ob, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get ybY() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get rF() {
        const YY = this.gameVoxels(),
          QY = this.layers ??= new Uint16Array(FY.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let bY = 0; 0 !== this.staleLayers; bY++) {
          const lY = 1 << bY;
          0 !== (this.staleLayers & lY) && (this.staleLayers &= ~lY, QY[bY] = Nb(YY, bY))
        }
        return QY
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const YY = this.voxelData(),
          QY = this.writes;
        if (null === QY || 0 === QY.ids.size) return YY;
        if (QY.from !== YY) {
          const bY = QY.patched ??= new Uint16Array(db);
          bY.set(YY);
          for (const [YY, lY] of QY.ids) bY[YY] = lY;
          QY.from = YY
        }
        return QY.patched
      }
      written(YY) {
        var QY;
        return null === (QY = this.writes) || void 0 === QY ? void 0 : QY.ids.get(YY)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(YY, QY, bY) {
        const lY = this.writes ??= new Eb;
        lY.ids.set(YY, QY), bY && lY.cleared.add(YY), null !== lY.from && (lY.patched[YY] = QY);
        const HY = 1 << (YY >> gb & zb);
        lY.layers |= HY, this.staleLayers |= HY, this.writeCount++
      }
      clearWrites() {
        const YY = this.writes;
        null !== YY && (this.staleLayers |= YY.layers, YY.ids.clear(), YY.cleared.clear(), YY.layers = 0, YY.from = null)
      }
      dataCleared(YY) {
        var QY;
        return !0 === (null === (QY = this.writes) || void 0 === QY ? void 0 : QY.cleared.has(YY))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const YY = this.table.slotWords(),
          QY = this.slot * ub;
        if (this.epoch !== this.table.epoch || QY + ub > YY.length || 0 === YY[QY + 3] || YY[QY + 2] !== this.generation) return this.data = Ob, this.dataPtr = 0, Ob;
        this.version = YY[QY + 1];
        const bY = YY[QY + 0],
          lY = YY.buffer;
        return bY === this.dataPtr && lY === this.dataBuffer || (this.dataPtr = bY, this.dataBuffer = lY, this.data = this.table.voxelsAt(lY, bY)), this.data
      }
    }

    function Nb(YY, QY) {
      const bY = YY[QY * FY.F];
      for (let lY = 0; lY < FY.F; lY++) {
        const HY = Wb(lY, QY, 0);
        for (let QY = 0; QY < FY.F; QY++)
          if (YY[HY + QY] !== bY) return ib
      }
      return bY
    }
    const Ib = new Uint32Array(0);

    function sb(YY, QY, bY) {
      return Wb(YY & zb, QY & zb, bY & zb)
    }
    class nb {
      constructor(YY, QY) {
        this.memory = YY, this.apiView = QY, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Ib, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Ib, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(YY, QY, bY, lY, HY, vY) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, vY === FY.W.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (vY !== FY.W.Stored && vY !== FY.W.Unloaded) throw new oY.b(`ChunkSlot flags ${vY}`);
        const qY = (0, wb.b)(YY, QY, bY);
        if (qY < 0) return;
        if (vY === FY.W.Unloaded) return void this.chunks.delete(qY);
        const BY = this.chunks.get(qY);
        (null === BY || void 0 === BY ? void 0 : BY.slot) === lY && BY.generation === HY || this.chunks.set(qY, new Ub(this, lY, HY, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const YY = this.apiView(),
          QY = FY.v.chunkSlotsPtr(YY, 0),
          bY = FY.v.chunkSlotsLen(YY, 0);
        QY === this.slotsPtr && bY === this.slotsLen || (this.slotsPtr = QY, this.slotsLen = bY, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const YY = this.apiView(),
          QY = FY.v.walkThroughPtr(YY, 0),
          bY = FY.v.walkThroughLen(YY, 0);
        QY === this.walkPtr && bY === this.walkLen || (this.walkPtr = QY, this.walkLen = bY, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const YY of this.written) YY.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const YY = this.memory().buffer;
        var QY;
        YY !== this.slotsBuffer && (this.slotsBuffer = YY, this.slots = null !== (QY = (0, oY.p)(Uint32Array, YY, this.slotsPtr, this.slotsLen * ub, "the chunk directory")) && void 0 !== QY ? QY : Ib);
        return this.slots
      }
      voxelsAt(YY, QY) {
        try {
          var bY;
          return null !== (bY = (0, oY.p)(Uint16Array, YY, QY, db, "a chunk's voxels")) && void 0 !== bY ? bY : Ob
        } catch (lY) {
          if (!(lY instanceof oY.b)) throw lY;
          return this.corruption ??= lY, Ob
        }
      }
      chunk(YY, QY, bY) {
        var lY;
        return null !== (lY = this.chunks.get((0, wb.b)(YY, QY, bY))) && void 0 !== lY ? lY : null
      }
      isLoaded(YY, QY, bY) {
        return void 0 !== this.chunkAt(Math.floor(YY), Math.floor(QY), Math.floor(bY))
      }
      yq(YY, QY, bY) {
        var lY;
        const HY = Math.floor(YY),
          vY = Math.floor(QY),
          qY = Math.floor(bY),
          BY = this.chunkAt(HY, vY, qY);
        if (!BY) return 0;
        const VY = sb(HY, vY, qY);
        return null !== (lY = BY.written(VY)) && void 0 !== lY ? lY : BY.voxelData()[VY]
      }
      setOverlay(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vY = this.chunkAt(YY, QY, bY);
        return !!vY && (vY.hasWrites() || this.written.push(vY), vY.write(sb(YY, QY, bY), lY, HY), !0)
      }
      version(YY, QY, bY) {
        var lY, HY;
        return null !== (lY = null === (HY = this.chunks.get((0, wb.b)(YY, QY, bY))) || void 0 === HY ? void 0 : HY.ybY) && void 0 !== lY ? lY : null
      }
      scan(YY, QY, bY, lY, HY, vY, qY, BY) {
        const VY = FY.F;
        let yY = 0;
        for (let pY = Math.floor(QY / VY); pY * VY < HY; pY++) {
          const ZY = pY * VY,
            fY = Math.min(HY - ZY, VY);
          for (let HY = Math.floor(YY / VY); HY * VY < lY; HY++) {
            const CY = HY * VY,
              oY = Math.min(lY - CY, VY);
            for (let lY = Math.floor(bY / VY); lY * VY < vY; lY++) {
              const FY = this.chunks.get((0, wb.b)(HY, pY, lY));
              if (!FY) continue;
              const xY = lY * VY,
                KY = Math.max(bY - xY, 0),
                eY = Math.min(vY - xY, VY),
                DY = FY.rF,
                GY = FY.gameVoxels();
              for (let bY = Math.max(QY - ZY, 0); bY < fY; bY++) {
                const QY = DY[bY];
                if (QY === ib || 0 !== qY[QY]) {
                  yY++;
                  for (let QY = Math.max(YY - CY, 0); QY < oY; QY++) {
                    const YY = Wb(QY, bY, 0);
                    for (let lY = KY; lY < eY; lY++) {
                      const HY = GY[YY + lY];
                      0 !== qY[HY] && BY.push(CY + QY, ZY + bY, xY + lY, HY)
                    }
                  }
                }
              }
            }
          }
        }
        return yY
      }
      columnTops(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        ! function(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
          const ZY = hb.f.ZZ,
            fY = HY - bY;
          let CY = fY * (vY - lY);
          yY.fill(0, 0, CY);
          for (let oY = Math.floor((BY - 1) / ZY);
            (oY + 1) * ZY > qY; oY--) {
            const FY = oY * ZY;
            for (let xY = Math.floor(bY / ZY); xY * ZY < HY; xY++) {
              const KY = xY * ZY,
                eY = Math.max(bY - KY, 0),
                DY = Math.min(HY - KY, ZY);
              for (let HY = Math.floor(lY / ZY); HY * ZY < vY; HY++) {
                const GY = YY(xY, oY, HY);
                if (!GY) continue;
                const AY = HY * ZY,
                  LY = Math.max(lY - AY, 0),
                  mY = Math.min(vY - AY, ZY),
                  PY = GY.rF,
                  rY = GY.Kf,
                  jY = rY.data;
                for (let YY = Math.min(BY - 1 - FY, ZY - 1); YY >= Math.max(qY - FY, 0); YY--) {
                  const HY = PY[YY],
                    vY = HY === QY;
                  if (vY || 0 !== VY[HY]) {
                    for (let QY = eY; QY < DY; QY++)
                      for (let qY = LY; qY < mY; qY++) {
                        const BY = (AY + qY - lY) * fY + KY + QY - bY;
                        if (0 !== yY[BY]) continue;
                        const ZY = vY ? jY[rY.index(QY, YY, qY)] : HY;
                        0 !== VY[ZY] && (yY[BY] = ZY, pY[BY] = FY + YY, CY--)
                      }
                    if (0 === CY) return
                  }
                }
              }
            }
          }
        }(((YY, QY, bY) => {
          var lY;
          return null !== (lY = this.chunks.get((0, wb.b)(YY, QY, bY))) && void 0 !== lY ? lY : null
        }), ib, YY, QY, bY, lY, HY, vY, qY, BY, VY)
      }
      dataCleared(YY, QY, bY) {
        var lY;
        const HY = Math.floor(YY),
          vY = Math.floor(QY),
          qY = Math.floor(bY);
        return !0 === (null === (lY = this.chunkAt(HY, vY, qY)) || void 0 === lY ? void 0 : lY.dataCleared(sb(HY, vY, qY)))
      }
      isWalkThrough(YY) {
        if (!Number.isInteger(YY) || YY < 0 || YY > 65535) return !1;
        const QY = this.walkWords(),
          bY = YY >>> 5;
        return bY < QY.length && 1 === (QY[bY] >>> (31 & YY) & 1)
      }
      walkWords() {
        const YY = this.memory().buffer;
        var QY;
        YY !== this.walkBuffer && (this.walkBuffer = YY, this.walk = null !== (QY = (0, oY.p)(Uint32Array, YY, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== QY ? QY : Ib);
        return this.walk
      }
      chunkAt(YY, QY, bY) {
        if ((0 | YY) !== YY || (0 | QY) !== QY || (0 | bY) !== bY) return;
        const lY = (0, wb.b)(YY >> gb, QY >> gb, bY >> gb);
        return lY !== this.lastKey && (this.lastKey = lY, this.lastChunk = this.chunks.get(lY)), this.lastChunk
      }
    }
    var Mb = bY(45537),
      ab = bY(44354),
      Xb = bY(44500),
      Tb = bY(37887),
      Rb = bY(16),
      Sb = bY(41737),
      Jb = bY(38244),
      kb = bY(45544);
    const Yl = {
        now: () => performance.now(),
        after: (YY, QY) => {
          const bY = setTimeout(QY, YY);
          return () => {
            clearTimeout(bY)
          }
        }
      },
      Ql = kb.e / kb.h * 1e3 + 200;
    class bl {
      constructor(YY, QY, bY) {
        this.send = YY, this.isSuspended = QY, this.clock = bY, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(YY, QY) {
        const bY = (0, kb.i)(YY, QY);
        null !== bY && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(YY)}: 100 are already waiting to be sent`) : (this.held.push({
          message: bY,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(bY))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < kb.e || this.clock.now() - this.sentAt[0] >= Ql
      }
      sendNow(YY) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > kb.e && this.sentAt.shift(), this.send(YY)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= kb.f) return;
        const YY = this.held.map((YY => {
          let {
            message: QY
          } = YY;
          return QY.dV
        }));
        this.held.length = 0, console.warn(`Dropping ${YY.length} game messages, the oldest held over ${kb.f} ms: ${JSON.stringify(YY)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const YY = this.isSuspended() ? 250 : this.sentAt[0] + Ql - this.clock.now();
        this.cancelFlush = this.clock.after(YY, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const YY = this.held[0];
            this.held.shift(), this.sendNow(YY.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var ll = bY(4229),
      Hl = bY.n(ll);
    const vl = [1, 1, 1];

    function ql(YY) {
      if (!YY) return [...vl];
      try {
        const [QY, bY, lY] = Hl()(YY).rgb().array();
        return [QY / 255, bY / 255, lY / 255]
      } catch (QY) {
        return console.warn(`Invalid groundArrowPath colour "${YY}":`, QY), [...vl]
      }
    }
    var Bl = bY(37882),
      Vl = bY(37868);
    const yl = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      pl = [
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
      Zl = pl.map((YY => {
        let [QY] = YY;
        return QY
      })),
      fl = Uint8Array.from(pl, (YY => {
        let [, QY] = YY;
        return QY
      })),
      Cl = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      ol = 8,
      Fl = [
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
    var xl = bY(12510),
      Kl = bY(37839),
      el = bY(1688),
      Dl = bY(37873),
      Gl = bY(45546),
      Al = bY(37837),
      Ll = bY(945);
    class ml {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ll.d;
        this.sound = YY, this.onError = QY, this.idle = bY, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = YY => {
          this.cancelIdle = null;
          try {
            if (YY.timeRemaining() >= 1) {
              let YY = this.queue.shift();
              for (; void 0 !== YY && !this.load(YY);) YY = this.queue.shift()
            }
          } catch (QY) {
            this.onError(QY)
          } finally {
            this.schedule()
          }
        }
      }
      preload(YY) {
        const QY = [...YY].sort(((YY, QY) => YY - QY));
        for (const bY of QY) this.asked.has(bY) || (this.asked.add(bY), this.queue.push(bY));
        this.schedule()
      }
      cancel() {
        var YY;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (YY = this.cancelIdle) || void 0 === YY || YY.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(YY) {
        const QY = this.sound(YY, !1),
          bY = this.sound(YY, !0),
          [lY, HY] = "unloaded" === QY.state() && "unloaded" !== bY.state() ? [bY, QY] : [QY, bY],
          vY = this.gen,
          qY = () => {
            try {
              vY === this.gen && "unloaded" === HY.state() && HY.load()
            } catch (YY) {
              this.onError(YY)
            }
          },
          BY = lY.state();
        return "unloaded" === BY ? (lY.once("load", qY), lY.load(), !0) : "unloaded" === HY.state() && ("loading" === BY ? (lY.once("load", qY), !1) : (HY.load(), !0))
      }
    }
    var Pl = bY(43310);

    function rl(YY) {
      var QY;
      const bY = function(YY) {
        let QY = 0,
          bY = Zl.length;
        for (; QY < bY;) {
          const lY = QY + bY >>> 1;
          Zl[lY] < YY ? QY = lY + 1 : bY = lY
        }
        return QY
      }(YY);
      if ("" === YY || null === (QY = Zl[bY]) || void 0 === QY || !QY.startsWith(YY)) return null;
      if (Zl[bY] === YY) return [bY, 1];
      let lY = bY + 1;
      for (; lY < Zl.length && Zl[lY].startsWith(YY);) lY++;
      return [bY, lY - bY]
    }

    function jl(YY) {
      let [QY, bY] = YY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === bY ? QY : QY + Math.floor(lY() * bY)
    }

    function cl(YY) {
      for (const QY of Fl)
        if (QY[0] <= YY && YY < QY[0] + QY[1]) return QY;
      return null
    }

    function hl(YY) {
      const QY = [];
      for (const bY of YY) {
        const YY = rl(bY);
        if (null !== YY)
          for (let bY = YY[0]; bY < YY[0] + YY[1]; bY++) QY.push(bY)
      }
      return QY
    }

    function wl(YY) {
      const QY = [];
      for (let bY = 0; bY < fl.length; bY++) fl[bY] === YY && QY.push(bY);
      return QY
    }
    const dl = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      gl = hb.f.Mf * hb.f.playerEyeToHeightRatio,
      zl = [0, 0, -1, 0, 1, 0],
      il = yl.indexOf("note");

    function ul(YY) {
      return YY >= 0 ? Math.min(1, YY) : 0
    }
    class Ol {
      constructor(YY, QY, bY, lY, HY) {
        this.group = YY, this.loudness = QY, this.startMs = bY, this.howl = lY, this.host = HY, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const YY = this.host.alive(this.id);
        return YY ? 1e3 * this.howl.duration(this.id) / YY.rate : 0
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
    class Wl {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          lY = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = YY, this.listener = QY, this.now = bY, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Al.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: YY => this.aliveVoice(YY),
          started: YY => this.started.has(YY),
          drop: YY => {
            var QY;
            null === (QY = this.live.get(YY)) || void 0 === QY || QY.howl.stop(YY), this.forget(YY)
          }
        }, this.handlers = {
          playSound: (YY, QY, bY, lY, HY, vY, qY, BY, VY) => {
            if (lY >= Zl.length) return;
            const yY = 0 !== (HY & FY.je.Loop);
            (0, el.p)("audio") && Zl[lY].startsWith("water") && (0, el.j)("audio", `water: play ${Zl[lY]} volume ${qY.toFixed(2)}${yY?" loop":""}${HY&FY.je.TwoD?"":" spatial (not the local player's)"}`), HY & FY.je.TwoD ? this.start(lY, !1, qY, vY, BY, yY, cl(lY)) : this.startSpatial(lY, qY, vY, BY, yY, YY, QY, bY, VY, this.earDistSq(YY, QY, bY), cl(lY))
          },
          soundPos: (YY, QY, bY, lY) => {
            const HY = this.core.get(lY);
            var vY;
            void 0 !== HY && (null === (vY = this.live.get(HY)) || void 0 === vY || vY.howl.pos(bY, QY, YY, HY))
          },
          soundSet: (YY, QY, bY, lY) => {
            const HY = this.core.get(YY),
              vY = void 0 === HY ? void 0 : this.live.get(HY);
            void 0 !== HY && vY && (this.setRel(HY, QY), vY.rate = bY, vY.howl.rate(bY, HY), vY.spatial && vY.howl.pannerAttr({
              refDistance: lY
            }, HY))
          },
          soundFade: (YY, QY, bY, lY) => {
            const HY = this.core.get(YY);
            void 0 !== HY && this.fade(HY, QY, bY, 0 !== (lY & FY.ie.StopAfter))
          },
          soundStop: YY => {
            const QY = this.core.get(YY);
            var bY;
            void 0 !== QY && (null === (bY = this.live.get(QY)) || void 0 === bY || bY.howl.stop(QY), this.forget(QY))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new ml(((YY, QY) => this.howl(YY, QY)), (YY => {
          this.errors++, console.error("Audio preload failed", YY)
        }), lY)
      }
      preload(YY) {
        this.loader.preload(YY)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let YY = 0; YY < Zl.length; YY++) {
          if (Kl.e.has(yl[fl[YY]])) continue;
          const QY = [];
          for (const bY of [!1, !0]) {
            const lY = tl(YY, bY),
              HY = this.howls.get(lY);
            void 0 !== HY && "loading" !== HY.state() && QY.push({
              key: lY,
              howl: HY
            })
          }
          if (QY.some((YY => {
              let {
                howl: QY
              } = YY;
              return "loaded" === QY.state()
            })))
            for (const {
                key: YY,
                howl: bY
              }
              of QY) this.howls.delete(YY), "loaded" === bY.state() ? (0, xl.e)(bY) : bY.unload()
        }
      }
      onAudioEvent(YY, QY, bY, lY) {
        if (YY < FY.p.PlaySound || YY > FY.p.SoundReset) return !1;
        try {
          return (0, FY.qe)(YY, QY, bY, lY, this.handlers)
        } catch (HY) {
          return this.errors++, console.error("Audio event failed", HY), !0
        }
      }
      applyListener(YY) {
        const QY = 0 !== FY.y.underwater(YY, 0);
        QY !== this.underwater && (this.underwater = QY, this.listener.muffle(QY));
        const bY = 0 !== FY.y.waterNear(YY, 0);
        if (bY !== this.waterNear && (this.waterNear = bY, bY)) try {
          for (const YY of hl(Gl.g)) {
            const QY = this.howl(YY, !1);
            "unloaded" === QY.state() && QY.load()
          }
        } catch (vY) {
          this.errors++, console.error("Audio preload failed", vY)
        }
        const lY = this.nextPose;
        for (let qY = 0; qY < 3; qY++) lY[2 - qY] = FY.y.listener(YY, 0, qY), lY[5 - qY] = FY.y.forward(YY, 0, qY), lY[8 - qY] = FY.y.up(YY, 0, qY);
        0 === lY[3] && 0 === lY[4] && 0 === lY[5] && lY.set(this.posed ? this.pose.subarray(3) : zl, 3);
        for (let qY = 0; qY < 9; qY++)
          if (!Number.isFinite(lY[qY])) return;
        const HY = this.pose;
        if (this.posed) {
          let YY = !0;
          for (let QY = 0; QY < 9 && YY; QY++) YY = lY[QY] === HY[QY];
          if (YY) return
        }
        this.listener.apply(lY) && (HY.set(lY), this.posed = !0)
      }
      playGame(YY, QY, bY, lY, HY, vY, qY) {
        const BY = rl(YY);
        if (null === BY) return Pl.c;
        const VY = jl(BY),
          yY = BY[1] > 1 ? BY : null;
        if (!bY) {
          const {
            howl: YY,
            id: bY
          } = this.start(VY, !1, QY, 0, 1, qY, yY);
          return this.gameSound(YY, bY, !1)
        }
        const pY = bY[0],
          ZY = bY[1] + gl,
          fY = bY[2];
        if (!Number.isFinite(pY) || !Number.isFinite(ZY) || !Number.isFinite(fY)) return Pl.c;
        let CY;
        if (lY) {
          const YY = pY - lY[0],
            QY = ZY - lY[1],
            bY = fY - lY[2];
          if (CY = YY * YY + QY * QY + bY * bY, CY > HY * HY) return Pl.c
        } else CY = this.earDistSq(pY, ZY, fY);
        const oY = this.startSpatial(VY, QY, 0, 1, qY, pY, ZY, fY, vY, CY, yY);
        return oY ? this.gameSound(oY.howl, oY.id, !0) : Pl.c
      }
      setMaster(YY, QY) {
        this.level = ul(YY);
        const bY = QY ? this.level : 0;
        if (bY !== this.master) {
          this.master = bY;
          for (const [YY, QY] of this.live) QY.fadeMs = 0, QY.gain = QY.rel * this.master, (0, xl.d)(QY.howl, QY.gain, YY)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const QY of [...this.core.values()]) {
          var YY;
          null === (YY = this.live.get(QY)) || void 0 === YY || YY.howl.stop(QY)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [YY, QY] of [...this.live]) QY.howl.stop(YY), this.forget(YY);
        this.core.clear()
      }
      gameSound(YY, QY, bY) {
        const lY = {
          stop: () => (this.live.has(QY) && YY.stop(QY), lY),
          fade: (YY, bY, HY) => {
            var vY, qY;
            const BY = this.level > 0 ? bY / this.level : bY > 0 && null !== (vY = null === (qY = this.live.get(QY)) || void 0 === qY ? void 0 : qY.rel) && void 0 !== vY ? vY : 0;
            return this.fade(QY, BY, HY, !1), lY
          },
          rate: bY => {
            const HY = this.live.get(QY);
            return HY && (HY.rate = function(YY) {
              return YY > 0 && YY < 1 / 0 ? YY : 1
            }(bY), YY.rate(HY.rate, QY)), lY
          },
          getVolume: () => {
            var YY, bY;
            return (null !== (YY = null === (bY = this.live.get(QY)) || void 0 === bY ? void 0 : bY.rel) && void 0 !== YY ? YY : 0) * this.level
          },
          getRelativeVolume: () => {
            var YY, bY;
            return null !== (YY = null === (bY = this.live.get(QY)) || void 0 === bY ? void 0 : bY.rel) && void 0 !== YY ? YY : 0
          },
          setRelativeVolume: YY => (this.setRel(QY, YY), lY),
          setPannerAttr: HY => {
            if (bY && this.live.has(QY)) {
              const bY = {
                ...dl,
                refDistance: Tb.f
              };
              for (const [YY, QY] of Object.entries(HY)) "number" !== typeof QY && "string" !== typeof QY || (bY[YY] = QY);
              YY.pannerAttr({
                coneOuterAngle: bY.coneOuterAngle
              }, QY), YY.pannerAttr(bY, QY)
            }
            return lY
          },
          setPosition: HY => (bY && this.live.has(QY) && Number.isFinite(HY[0] + HY[1] + HY[2]) && YY.pos(HY[2], HY[1], HY[0], QY), lY),
          setMuffle: bY => (this.live.has(QY) && this.listener.muffleSound(YY, QY, bY), lY)
        };
        return lY
      }
      startSpatial(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
        const ZY = this.howl(YY, !0);
        let fY = null;
        if (!HY) {
          if (this.failed.has(ZY)) return null;
          const bY = fl[YY] === il ? null : (0, Al.j)(Zl[YY]),
            lY = (0, Al.g)(ul(QY), Math.sqrt(yY), VY);
          if (fY = new Ol(bY, lY, this.now(), ZY, this.voiceHost), !this.voices.admit(fY)) return null
        }
        this.loadOnFirstPlay(ZY, pY, !0);
        const CY = function(YY, QY, bY, lY, HY) {
          if ("loaded" !== YY.state() || 0 !== YY._queue.length || !Number.isFinite(QY + bY + lY)) return HY();
          YY._pos = [lY, bY, QY];
          try {
            return HY()
          } finally {
            YY._pos = null
          }
        }(ZY, vY, qY, BY, (() => this.start(YY, !0, QY, bY, lY, HY, pY)));
        return fY && (fY.id = CY.id, fY.direct = "loaded" === ZY.state() && !ZY._playLock), ZY.pannerAttr({
          coneOuterAngle: 360
        }, CY.id), ZY.pannerAttr({
          ...dl,
          refDistance: VY
        }, CY.id), ZY.pos(BY, qY, vY, CY.id), !HY && this.posed && (0, Dl.j)() && (0, Dl.g)(yl[fl[YY]], Zl[YY], vY - this.pose[2], BY - this.pose[0]), CY
      }
      aliveVoice(YY) {
        const QY = this.live.get(YY);
        if (!QY) return;
        const bY = QY.howl._soundById(YY);
        if (bY && !bY._ended) return QY;
        this.forget(YY)
      }
      earDistSq(YY, QY, bY) {
        if (!this.posed) return 0;
        const lY = YY - this.pose[2],
          HY = QY - this.pose[1],
          vY = bY - this.pose[0];
        return lY * lY + HY * HY + vY * vY
      }
      start(YY, QY, bY, lY, HY, vY, qY) {
        const BY = ul(bY),
          VY = this.howl(YY, QY);
        this.loadOnFirstPlay(VY, qY, QY);
        const yY = VY.play(xl.c),
          pY = BY * this.master;
        return (0, xl.d)(VY, pY, yY), this.live.set(yY, {
          howl: VY,
          rel: BY,
          gain: pY,
          fadeFrom: pY,
          fadeAt: 0,
          fadeMs: 0,
          rate: HY,
          handle: lY,
          spatial: QY,
          stopTimer: void 0
        }), 0 !== lY && this.core.set(lY, yY), 1 !== HY && VY.rate(HY, yY), vY && VY.loop(!0, yY), {
          howl: VY,
          id: yY
        }
      }
      loadOnFirstPlay(YY, QY, bY) {
        "unloaded" === YY.state() && (YY.load(), null !== QY && this.loadPick(QY, bY))
      }
      loadPick(YY, QY) {
        let [bY, lY] = YY;
        for (let vY = bY; vY < bY + lY; vY++) {
          var HY;
          const YY = this.howl(vY, QY);
          "unloaded" === YY.state() && "loading" !== (null === (HY = this.howls.get(tl(vY, !QY))) || void 0 === HY ? void 0 : HY.state()) && YY.load()
        }
      }
      howl(YY, QY) {
        const bY = tl(YY, QY);
        let lY = this.howls.get(bY);
        if (!lY) {
          const HY = this.createHowl(Zl[YY], QY);
          HY.on("end", (YY => {
            HY.loop(YY) || this.forget(YY)
          })), HY.on("stop", (YY => {
            this.forget(YY)
          })), HY.on("play", (YY => {
            this.live.has(YY) && this.started.add(YY)
          })), HY.on("loaderror", (YY => {
            if ("loaded" !== HY.state()) {
              this.failed.add(HY);
              for (const [YY, QY] of this.live) QY.howl === HY && this.forget(YY)
            } else "number" === typeof YY && this.forget(YY)
          })), this.howls.set(bY, HY), lY = HY
        }
        return lY
      }
      setRel(YY, QY) {
        const bY = this.live.get(YY);
        bY && (El(bY), bY.fadeMs = 0, bY.rel = ul(QY), bY.gain = bY.rel * this.master, (0, xl.d)(bY.howl, bY.gain, YY))
      }
      fade(YY, QY, bY, lY) {
        const HY = this.live.get(YY);
        if (!HY) return;
        El(HY);
        const {
          howl: vY
        } = HY, qY = this.gainNow(HY);
        HY.rel = ul(QY), HY.gain = HY.rel * this.master;
        const BY = bY > 0 ? Math.min(bY, 65535) : 0,
          VY = "loaded" !== vY.state() || vY._playLock,
          yY = 0 === BY || qY === HY.gain || VY && vY._queue.some((YY => "fade" === YY.event));
        HY.fadeMs = yY ? 0 : BY, yY ? (0, xl.d)(vY, HY.gain, YY) : (HY.fadeFrom = qY, HY.fadeAt = this.now(), vY.fade(qY, HY.gain, BY, YY)), lY && (yY ? vY.stop(YY) : HY.stopTimer = setTimeout((() => {
          HY.stopTimer = void 0, vY.stop(YY)
        }), BY))
      }
      gainNow(YY) {
        if (YY.fadeMs > 0) {
          const QY = (this.now() - YY.fadeAt) / YY.fadeMs;
          if (QY < 1) return YY.fadeFrom + (YY.gain - YY.fadeFrom) * Math.max(0, QY);
          YY.fadeMs = 0
        }
        return YY.gain
      }
      forget(YY) {
        this.started.delete(YY);
        const QY = this.live.get(YY);
        QY && (El(QY), this.live.delete(YY), 0 !== QY.handle && this.core.get(QY.handle) === YY && this.core.delete(QY.handle))
      }
    }

    function tl(YY, QY) {
      return 2 * YY + (QY ? 1 : 0)
    }

    function El(YY) {
      void 0 !== YY.stopTimer && (clearTimeout(YY.stopTimer), YY.stopTimer = void 0)
    }
    var Ul = bY(43167);

    function Nl(YY, QY) {
      return QY.set(YY), QY
    }
    class Il {
      constructor(YY, QY, bY, lY) {
        this.key = YY, this.model = QY, this.host = lY, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.cX = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Sf = !1, this.capacity = Math.max(1, Math.ceil(bY)), this.records = new Float32Array(this.capacity * Mb.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * FY.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(lY.cmd())
      }
      setOrigin(YY, QY, bY) {
        this.origin[0] = YY, this.origin[1] = QY, this.origin[2] = bY
      }
      markDirty(YY) {
        !this.Sf && YY >= 0 && YY < this.capacity && YY < FY.vc.Max && this.IU(YY, YY + 1)
      }
      commit(YY) {
        if (this.Sf) return;
        (YY = Math.min(Math.max(Math.floor(YY), 0), this.capacity, FY.vc.Max)) > this.count && this.IU(this.count, YY), this.count = YY;
        const {
          origin: QY,
          sentOrigin: bY,
          dirtyList: lY
        } = this, HY = this.cX !== YY, vY = bY[0] !== QY[0] || bY[1] !== QY[1] || bY[2] !== QY[2];
        if (0 === lY.length && !HY && !vY) return;
        const qY = this.host.cmd();
        if (!qY || !this.make(qY)) return;
        const BY = lY.length,
          {
            records: VY,
            tailView: yY
          } = this;
        for (let pY = 0; pY < BY; pY++) {
          const YY = lY[pY],
            QY = YY * Mb.b,
            bY = pY * FY.vc.Bytes,
            HY = 0 !== VY[QY + Mb.f] ? FY.vc.Hidden : 0;
          yY.setUint32(bY, (YY | HY) >>> 0, !0), yY.setFloat32(bY + 4, VY[QY], !0), yY.setFloat32(bY + 8, VY[QY + 1], !0), yY.setFloat32(bY + 12, VY[QY + 2], !0)
        }
        if ((0, FY.cf)(qY, 0, this.key, YY, QY, BY, this.tailOf(BY))) {
          for (let YY = 0; YY < BY; YY++) this.isDirty[lY[YY]] = 0;
          lY.length = 0, this.cX = YY, bY[0] = QY[0], bY[1] = QY[1], bY[2] = QY[2]
        }
      }
      grow(YY) {
        (YY = Math.ceil(YY)) <= this.capacity || this.Sf || (this.records = Nl(this.records, new Float32Array(YY * Mb.b)), this.isDirty = Nl(this.isDirty, new Uint8Array(YY)), this.tail = new Uint8Array(YY * FY.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = YY)
      }
      dispose() {
        this.Sf || (this.Sf = !0, this.host.Sf(this, this.made ? this.key : null))
      }
      make(YY) {
        if (!this.made && YY) {
          const {
            item: QY,
            scale: bY,
            yaw: lY
          } = this.model;
          this.made = (0, FY.ff)(YY, 0, this.key, QY, bY, lY)
        }
        return this.made
      }
      tailOf(YY) {
        const QY = YY * FY.vc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === QY || (this.tailCut = this.tail.subarray(0, QY)), this.tailCut
      }
      IU(YY, QY) {
        const {
          dirtyList: bY,
          isDirty: lY
        } = this;
        for (let HY = YY; HY < QY; HY++) 0 === lY[HY] && (lY[HY] = 1, bY.push(HY))
      }
    }
    var sl = bY(731),
      nl = bY(45550);
    const Ml = new TextEncoder,
      al = new Uint8Array(0),
      Xl = [0, 0, 0];
    class Tl {
      constructor(YY, QY) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: YY,
          serverId: QY,
          owes: YY => {
            this.owing.add(YY)
          },
          settled: (YY, QY) => {
            this.owing.delete(YY), QY && this.live.delete(YY)
          }
        }
      }
      create(YY, QY) {
        return bY = YY, sl.r.includes(bY) ? this.add({
          lifeform: ZY.g.indexOf(YY)
        }, QY) : null;
        var bY
      }
      createCosmetic(YY, QY) {
        const bY = nl.COSMETIC_MODEL_KEYS.get(YY);
        return void 0 === bY ? null : this.add({
          attachment: bY
        }, QY)
      }
      add(YY, QY) {
        const bY = new Rl(++this.keys, YY, QY, this.host);
        return this.live.add(bY), bY
      }
      disposeAll() {
        for (const YY of [...this.live]) YY.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const YY = this.host.cmd();
        for (const QY of this.owing)
          if (!QY.sync(YY)) return
      }
    }
    class Rl {
      constructor(YY, QY, bY, lY) {
        this.key = YY, this.source = QY, this.scale = bY, this.host = lY, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = al, this.perch = null, this.owed = 1, this.Sf = !1, this.sync()
      }
      setPose(YY, QY) {
        this.Sf || (this.feet[0] = YY[0], this.feet[1] = YY[1], this.feet[2] = YY[2], this.yaw = QY, this.owed |= 2, this.sync())
      }
      setVisible(YY) {
        this.Sf || YY === this.visible || (this.visible = YY, this.owed |= 4, this.sync())
      }
      setClip(YY) {
        this.Sf || YY === this.clip || (this.clip = YY, this.clipBytes = null === YY ? al : Ml.encode(YY), this.owed |= 16, this.sync())
      }
      setPerch(YY) {
        this.Sf || (this.perch = YY, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Sf || (this.Sf = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(YY) ? (this.host.settled(this, this.Sf), !0) : (this.host.owes(this), !1)
      }
      write(YY) {
        if (!YY) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, FY.of)(YY, 0, this.key, this.source.lifeform, this.scale) : (0, FY.Ge)(YY, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: QY,
          perch: bY
        } = this, lY = (2 & QY ? FY._c.Pose : 0) | (4 & QY ? FY._c.Visible : 0) | (16 & QY ? FY._c.Clip : 0) | (32 & QY ? FY._c.Perch : 0);
        if (0 !== lY) {
          var HY, vY;
          if (!(0, FY.lf)(YY, 0, this.key, lY, this.visible ? 1 : 0, bY ? 1 : 0, this.feet, this.yaw, bY ? this.host.serverId(bY.wv) : 0, null !== (HY = null === bY || void 0 === bY ? void 0 : bY.offset) && void 0 !== HY ? HY : Xl, null !== (vY = null === bY || void 0 === bY ? void 0 : bY.yaw) && void 0 !== vY ? vY : 0, 16 & QY ? this.clipBytes : al)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, FY.hf)(YY, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Sl = bY(43458);

    function Jl(YY, QY, bY, lY) {
      return (0, Sl.e)(), (0, FY.ag)(YY, QY, bY, lY)
    }
    var kl = bY(43156),
      YH = bY(43477);
    const QH = [0, 0, 0],
      bH = [0, 0, 0],
      lH = [0, 0, 0],
      HH = [0, 0, 0],
      vH = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      qH = [0, 0, 0],
      BH = [0, 0],
      VH = [1, 1, 1],
      yH = 1 / 3;
    const pH = ab.e;

    function ZH(YY) {
      const QY = ab.b[YY],
        bY = QY && ab.e[QY.mainMultiblock];
      return bY && {
        main: bY,
        x: QY.compX,
        y: QY.compY,
        z: QY.compZ
      }
    }

    function fH(YY) {
      if (null === YY || void 0 === YY) return FY.gd;
      const QY = +YY;
      return Number.isInteger(QY) && QY >= -2147483648 && QY <= 2147483647 && String(QY) === String(YY) ? QY : FY.gd
    }

    function CH(YY, QY, bY) {
      return (0, FY.gg)(YY, 0, QY, null !== bY && void 0 !== bY ? bY : Number.NaN)
    }
    class oH {
      constructor(YY) {
        this.deps = YY, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Tl((() => this.deps.cmd()), fH), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new bl((YY => {
          const QY = this.deps.sendCmd();
          null !== QY && Jl(QY, 0, kl.c.GameCodeMessage, (0, Gb.d)((0, kl.t)(YY)))
        }), (() => this.deps.connectionSuspended()), Yl), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Sf: (YY, QY) => {
            this.livePools.delete(YY), null !== QY && (this.owedFrees.push(QY), this.flushOwed())
          }
        }, this.api = YY.api, this.live = YY.live, this.chunks = YY.chunks, this.items = YY.items, this.tables = YY.tables
      }
      isLocal(YY) {
        return null !== YY && void 0 !== YY && +YY === this.api.localId
      }
      assertLocal(YY, QY) {
        if (!this.isLocal(YY)) throw new Error(`Attempted to ${QY} for a player that is not the local player`)
      }
      PD(YY) {
        const QY = this.api.PD(YY);
        if (!QY) throw new Error(`Entity ${YY} has no replicated position`);
        return QY
      }
      checkValid(YY) {
        return !!this.deps.isSessionLive() && (null === YY || void 0 === YY || this.api.checkValid(YY))
      }
      isAlive(YY) {
        return !1 !== this.api.isAlive(YY)
      }
      getItemStat(YY, QY, bY) {
        return this.isLocal(YY) || null !== YY && "Player" === this.api.getEntityType(YY) ? this.tables.getItemStat(QY, bY) : this.tables.getDefaultItemStat(QY, bY)
      }
      getClientOption(YY, QY) {
        return this.assertLocal(YY, "get a client option"), this.tables.getClientOption(QY)
      }
      openShop(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(YY, "open shop"), BY.n.Rp("showShopFromServer", {
          toggle: QY,
          aH: bY
        }, !0)
      }
      sendMessage(YY, QY, bY) {
        this.assertLocal(YY, "send a message");
        const lY = "string" === typeof QY ? [{
          str: QY,
          style: bY
        }] : QY;
        BY.n.Rp("chat", {
          content: lY
        }, !0)
      }
      getEntityType(YY) {
        return this.api.getEntityType(YY)
      }
      getEntityName(YY) {
        const QY = fH(YY);
        return QY === FY.gd ? void 0 : (0, Ul.h)(this.api, QY)
      }
      hasEffect(YY, QY) {
        const bY = fH(YY);
        return bY !== FY.gd && (0, Ul.g)(this.api, bY, QY)
      }
      getMetaInfo(YY) {
        return this.tables.getMetaInfo(YY)
      }
      getPlayerDbId(YY) {
        return this.assertLocal(YY, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(YY, QY, bY) {
        if (!this.chunks.dataCleared(YY, QY, bY)) return (0, Ul.d)(this.api, YY, QY, bY)
      }
      kZ(YY, QY, bY, lY) {
        this.setBlockId(YY, QY, bY, this.tables.getItemId(lY))
      }
      setOtherEntitySetting(YY, QY, bY, lY) {
        if (!this.isLocal(YY)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(FY.ud, bY)) throw new Error(`Unknown other-entity setting ${bY}`);
        const HY = FY.ud[bY],
          vY = fH(QY);
        if (vY === FY.gd || !this.deps.beforeWrite()) return;
        const qY = (0, Gb.d)(lY);
        if (qY.length > 16384) throw new Error(`The other-entity setting ${bY}'s value is over 16384 bytes`);
        const BY = this.api.memoryView(Uint8Array, this.api.scratch(), qY.length, "set_other_entity_setting's value");
        BY && (BY.set(qY), this.api.queries.setOtherEntitySetting(vY, HY, qY.length))
      }
      getPositionView(YY) {
        return this.live.position(+YY)
      }
      readDrawnPosition(YY, QY) {
        return this.api.readDrawnPosition(fH(YY), QY)
      }
      getDrawnHeading(YY) {
        const QY = this.drawnEntity(YY);
        if (!QY) return null;
        if (1 === FY.ub.headingIsDrawn(QY, 0)) return FY.ub.heading(QY, 0);
        const bY = this.api.apiView;
        return this.isLocal(YY) && 0 === (FY.v.playerFlags(bY, 0) & FY.Od.FreeCam) ? FY.v.heading(bY, 0) : null
      }
      getDrawnEyeHeight(YY) {
        const QY = this.drawnEntity(YY),
          bY = QY ? FY.ub.eyeHeight(QY, 0) : 0;
        return bY > 0 ? bY : null
      }
      isArmourPartWorn(YY, QY) {
        const bY = this.drawnEntity(YY);
        return null !== bY && 0 !== (FY.ub.armourWorn(bY, 0) & 1 << ZY.b.indexOf(QY))
      }
      drawnEntity(YY) {
        const QY = fH(YY);
        return QY === FY.gd || this.api.queries.directorEntity(QY) < FY.ub.BYTES ? null : this.api.scratchData(FY.ub.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(YY) {
        const QY = fH(YY);
        return QY !== FY.gd && 1 === this.api.queries.entityDrawn(QY)
      }
      getPlayerIds() {
        return YH.f.ids()
      }
      getPlayerCosmetics(YY) {
        var QY;
        return null !== (QY = (0, YH.i)(YY)) && void 0 !== QY ? QY : null
      }
      getLocalPlayerMovement() {
        const YY = FY.v.playerFlags(this.api.apiView, 0);
        return 0 === (YY & FY.Od.Replay) && this.api.readDrawnPosition(this.api.localId, lH) ? {
          onGround: 0 !== (YY & FY.Od.OnGround),
          jumpHeld: 0 !== (YY & FY.Od.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Xb.n)(this.deps.localPhysicsType())
      }
      wR(YY) {
        return this.isLocal(YY) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var YY, QY;
        return "Gun" === (null === (YY = this.aliveHeld()) || void 0 === YY || null === (QY = YY.typeObj) || void 0 === QY ? void 0 : QY.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var YY, QY;
        const bY = (0, Sb.c)(Rb.d.get("crosshairGameView"), Rb.d.get("crosshairShownOverride"));
        if (null !== bY) return bY;
        const lY = null === (YY = this.aliveHeld()) || void 0 === YY ? void 0 : YY.typeObj,
          HY = "Gun" === (null === lY || void 0 === lY ? void 0 : lY.type),
          vY = HY || !0 === (null === lY || void 0 === lY ? void 0 : lY.showsAimingUi),
          qY = 0 === (FY.v.playerFlags(this.api.apiView, 0) & FY.Od.ZoomFirstPerson),
          BY = null !== (QY = this.tables.getClientOption("gunshotOrigin")) && void 0 !== QY ? QY : null;
        return (0, Sb.h)({
          gun: HY,
          aimable: vY
        }, qY, (0, Jb.c)(), BY)
      }
      setCrosshairShown(YY) {
        Rb.d.set({
          crosshairShownOverride: YY
        })
      }
      getInventoryFreeSlotCount(YY) {
        return this.isLocal(YY) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(YY) {
        return this.isLocal(YY) ? this.items.selectedSlot : null
      }
      getItemSlot(YY, QY) {
        return this.isLocal(YY) ? this.items.slot(QY) : null
      }
      swapInventorySlots(YY, QY) {
        return this.items.swap(YY, QY)
      }
      isPlayerCrouching(YY) {
        if (this.isLocal(YY)) return 0 !== (FY.v.playerFlags(this.api.apiView, 0) & FY.Od.Crouching);
        const QY = fH(YY);
        return QY !== FY.gd && 1 === this.api.queries.entityCrouching(QY)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (FY.v.playerFlags(this.api.apiView, 0) & FY.Od.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.JR()
      }
      getActionRay() {
        const YY = this.api.apiView;
        for (let QY = 0; QY < 3; QY++) vH.origin[QY] = FY.v.ZbY(YY, 0, QY), vH.direction[QY] = FY.v.actionDir(YY, 0, QY);
        return vH
      }
      canModifyBlockAt(YY, QY, bY) {
        return 1 === this.api.queries.canModify(YY, QY, bY)
      }
      isSolidToPlayerBlockId(YY) {
        return this.tables.isSolidBlockId(YY) && !this.chunks.isWalkThrough(YY)
      }
      blockNameToBlockId(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(YY, QY)
      }
      blockIdToBlockName(YY) {
        return this.tables.nameOfId(YY)
      }
      fbY(YY, QY, bY, lY, HY) {
        return 1 === this.api.queries.terrainBlocked(lY, YY, QY, bY, fH(null !== HY && void 0 !== HY ? HY : null))
      }
      getChunkVersion(YY, QY, bY) {
        return this.chunks.version(YY, QY, bY)
      }
      scanBlocks(YY, QY, bY, lY, HY, vY, qY, BY) {
        return this.chunks.scan(YY, QY, bY, lY, HY, vY, qY, BY)
      }
      readColumnTops(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        this.chunks.columnTops(YY, QY, bY, lY, HY, vY, qY, BY, VY)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(YY, QY, bY) {
        return this.chunks.isLoaded(YY, QY, bY)
      }
      getBlockId(YY, QY, bY) {
        return this.chunks.yq(YY, QY, bY)
      }
      playSound(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(YY)) return null;
        const qY = this.playSoundFrom(QY, bY, HY, vY);
        return 1 === lY ? qY : qY.rate(lY)
      }
      preloadSounds(YY) {
        var QY, bY;
        null === (QY = (bY = this.deps).preloadSounds) || void 0 === QY || QY.call(bY, YY)
      }
      prepareSoundMuffle(YY) {
        (0, Bl.e)(YY)
      }
      setLavaMuffle(YY) {
        (0, Vl.f)(YY)
      }
      playSoundFrom(YY, QY, bY, lY) {
        var HY, vY;
        const qY = this.deps.playSound;
        if (!qY) return Pl.c;
        const BY = null === bY || void 0 === bY ? void 0 : bY.WY,
          VY = null !== (HY = null === bY || void 0 === bY ? void 0 : bY.maxHearDist) && void 0 !== HY ? HY : Tb.c,
          yY = null !== (vY = null === bY || void 0 === bY ? void 0 : bY.refDistance) && void 0 !== vY ? vY : Tb.f;
        let pY = null;
        if (Array.isArray(BY)) QH[0] = BY[0], QH[1] = BY[1], QH[2] = BY[2], pY = QH;
        else if (void 0 !== BY && null !== BY) {
          const YY = fH(BY);
          if (!this.api.isLocal(YY)) {
            if (!this.api.readPosition(YY, QH)) return Pl.c;
            pY = QH
          }
        }
        return qY(YY, QY, pY, pY && this.ear(), VY, yY, lY)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, bH)) bH[1] += gl;
        else {
          const YY = this.api.apiView;
          if (0 === FY.v.viewProj(YY, 0, 3) && 0 === FY.v.viewProj(YY, 0, 7) && 0 === FY.v.viewProj(YY, 0, 11)) return null;
          for (let QY = 0; QY < 3; QY++) bH[QY] = FY.v.eye(YY, 0, QY)
        }
        return Number.isFinite(bH[0] + bH[1] + bH[2]) ? bH : null
      }
      setBlockId(YY, QY, bY, lY) {
        if (!Number.isInteger(lY) || lY < 0 || lY > 65535) throw new Error(`Invalid block id ${lY}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(YY, QY, bY)) return;
        const HY = Math.floor(YY),
          vY = Math.floor(QY),
          qY = Math.floor(bY),
          BY = this.predictedCells(HY, vY, qY, lY);
        if (1 === this.api.queries.kZ(HY, vY, qY, lY)) {
          for (let YY = 0; YY < BY.length; YY += 5) this.chunks.setOverlay(BY[YY], BY[YY + 1], BY[YY + 2], BY[YY + 3], 1 === BY[YY + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(YY, QY) {
        return this.deps.particles.create(YY, QY)
      }
      playParticleEffect(YY) {
        this.deps.particles.playEffect(YY)
      }
      burstParticlePreset(YY, QY, bY) {
        this.deps.particles.burstPreset(YY, QY, bY)
      }
      createGameMesh(YY, QY, bY) {
        const lY = ++this.meshKeys,
          HY = this.deps.cmd();
        if (!HY) return lY;
        const {
          look: vY,
          colour: qY
        } = function(YY) {
          switch (YY.kind) {
            case void 0:
            case "flatEmissive":
              return YY.onTop ? {
                look: FY._b.FlatOnTop,
                colour: [...YY.rgb, YY.alpha]
              } : YY.opaque ? {
                look: FY._b.FlatOpaque,
                colour: [...YY.rgb, 1]
              } : {
                look: FY._b.Flat,
                colour: [...YY.rgb, YY.alpha]
              };
            case "chevronPath":
              return {
                look: FY._b.Chevrons, colour: [...ql(YY.colour), YY.alpha]
              };
            case "furnaceFire":
              return {
                look: FY._b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(QY), BY = Math.floor(YY.positions.length / 3), VY = function(YY, QY) {
          const bY = Math.floor(YY.positions.length / 3),
            lY = YY.indices.length,
            HY = bY * (QY ? 5 : 3),
            vY = new Uint8Array(4 * (HY + lY)),
            qY = new DataView(vY.buffer);
          for (let yY = 0; yY < 3 * bY; yY++) qY.setFloat32(4 * yY, YY.positions[yY], !0);
          if (QY) {
            var BY;
            const QY = null !== (BY = YY.uvs) && void 0 !== BY ? BY : [];
            for (let YY = 0; YY < 2 * bY; YY++) {
              var VY;
              qY.setFloat32(4 * (3 * bY + YY), null !== (VY = QY[YY]) && void 0 !== VY ? VY : 0, !0)
            }
          }
          for (let yY = 0; yY < lY; yY++) qY.setUint32(4 * (HY + yY), YY.indices[yY], !0);
          return vY
        }(YY, (0, Mb.j)(QY));
        return (0, FY.Pe)(HY, 0, lY, vY, qY, bY, BY, YY.indices.length, VY) && this.liveMeshes.add(lY), lY
      }
      setGameMesh(YY, QY) {
        var bY;
        const lY = this.deps.cmd();
        if (!lY) return;
        let HY = 0;
        QY.anchor && (HY |= FY.bc.Anchor, qH[0] = QY.anchor[0], qH[1] = QY.anchor[1], qH[2] = QY.anchor[2]), void 0 !== QY.visible && (HY |= FY.bc.Visible), QY.uvOffset && (HY |= FY.bc.UvOffset, BH[0] = QY.uvOffset[0], BH[1] = QY.uvOffset[1]);
        const vY = null !== (bY = QY.visibility) && void 0 !== bY ? bY : 1;
        void 0 !== QY.visibility && (HY |= FY.bc.Visibility), QY.scale && (HY |= FY.bc.Scale, VH[0] = QY.scale[0], VH[1] = QY.scale[1], VH[2] = QY.scale[2]), 0 !== HY && (0, FY.We)(lY, 0, YY, HY, QY.visible ? 1 : 0, qH, BH, vY, VH)
      }
      disposeGameMesh(YY) {
        const QY = this.deps.cmd();
        QY && !(0, FY.Se)(QY, 0, YY) || this.liveMeshes.delete(YY)
      }
      hasPackModel(YY) {
        var QY, bY, lY;
        return null !== (QY = null === (bY = (lY = this.deps).hasPackModel) || void 0 === bY ? void 0 : bY.call(lY, YY)) && void 0 !== QY && QY
      }
      disposeGameOutput() {
        const YY = YY => {
          try {
            YY()
          } catch (QY) {
            console.error("Error freeing client game output", QY)
          }
        };
        for (const QY of [...this.liveMeshes]) YY((() => {
          this.disposeGameMesh(QY)
        }));
        for (const QY of [...this.livePools]) YY((() => {
          QY.dispose()
        }));
        YY((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), YY((() => {
          this.setGroundArrowStyle(null)
        })), YY((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), YY((() => {
          this.setCrosshairShown(null)
        })), YY((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), YY((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(YY, QY) {
        const bY = this.tables.idOf(YY.item);
        if (void 0 === bY) return null;
        const lY = new Il(++this.poolKeys, {
          item: bY,
          scale: YY.scale,
          yaw: YY.yaw
        }, QY, this.poolHost);
        return this.livePools.add(lY), lY
      }
      createMobModel(YY, QY) {
        return this.mobModels.create(YY, QY)
      }
      createCosmeticModel(YY, QY) {
        return this.mobModels.createCosmetic(YY, QY)
      }
      setRouteChevrons(YY) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !YY || 0 === YY.cells.length) return;
        const QY = `${YY.colour} ${YY.alpha}`;
        QY !== this.routeLook && (this.routeLook = QY, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(YY) {
          const [QY, bY, lY] = YY[0].pos, HY = [], vY = [], qY = [];
          return YY.forEach(((YY, BY) => {
            let {
              pos: VY,
              way: [yY, pY]
            } = YY;
            const ZY = VY[0] - QY + .5,
              fY = VY[1] - bY + .04,
              CY = VY[2] - lY + .5,
              [oY, FY] = [.35 * -pY, .35 * yY],
              [xY, KY] = [BY * yH, (BY + 1) * yH],
              eY = HY.length / 3;
            HY.push(ZY - .5 * yY + oY, fY, CY - .5 * pY + FY), HY.push(ZY - .5 * yY - oY, fY, CY - .5 * pY - FY), HY.push(ZY + .5 * yY + oY, fY, CY + .5 * pY + FY), HY.push(ZY + .5 * yY - oY, fY, CY + .5 * pY - FY), vY.push(0, xY, 1, xY, 0, KY, 1, KY), qY.push(eY, eY + 1, eY + 2, eY + 1, eY + 3, eY + 2)
          })), {
            positions: HY,
            uvs: vY,
            indices: qY
          }
        }(YY.cells), {
          kind: "chevronPath",
          colour: YY.colour,
          alpha: YY.alpha
        }, YY.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(YY) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(YY, 250) / 1e3 * 1.2 * yH) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(YY) {
        this.pendingStyle = YY, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const YY = this.owedFrees;
        if (0 === YY.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const QY = this.deps.cmd();
        if (!QY) return YY.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let bY = 0;
        for (; bY < YY.length && (0, FY.df)(QY, 0, YY[bY]);) bY++;
        YY.splice(0, bY);
        const lY = this.pendingStyle;
        if (void 0 !== lY) {
          (lY ? (0, FY.jg)(QY, 0, lY.width, lY.alpha, 1, lY.endAtSolidFace ? 1 : 0) : (0, FY.jg)(QY, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const HY = this.pendingFar;
        void 0 !== HY && (0, FY.cg)(QY, 0, null !== HY && void 0 !== HY ? HY : 0, null === HY ? 1 : 0) && (this.pendingFar = void 0);
        const vY = this.pendingTurn;
        void 0 !== vY && (0, FY.ye)(QY, 0, vY.direction, vY.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(YY, QY) {
        const bY = this.deps.cmd(),
          lY = fH(YY);
        bY && lY !== FY.gd && (0, FY.rg)(bY, 0, lY, QY)
      }
      setFacingTolerance(YY, QY) {
        const bY = this.deps.cmd(),
          lY = fH(YY);
        bY && lY !== FY.gd && CH(bY, lY, QY)
      }
      forEachEntity(YY) {
        const {
          api: QY
        } = this;
        for (let bY = 0; bY < QY.idStr.length; bY++) {
          const lY = QY.idStr[bY];
          null === lY || LY(QY.kinds[bY]) || YY(lY)
        }
      }
      getEntityInfo(YY) {
        return this.deps.entityInfo.get(YY)
      }
      isEntityInteractable(YY) {
        const QY = fH(YY);
        return QY !== FY.gd && 1 === this.api.queries.entityInteractable(QY)
      }
      isLocalPlayer(YY) {
        return this.isLocal(YY)
      }
      getLineOwner(YY) {
        var QY;
        const bY = null === (QY = this.deps.entityInfo.get(YY)) || void 0 === QY ? void 0 : QY.meshOpts;
        if (!bY) return null;
        try {
          const {
            lineToEId: YY
          } = JSON.parse(bY);
          return null !== YY && void 0 !== YY ? YY : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const YY = this.api.apiView;
        return HH[0] = FY.v.eye(YY, 0, 0), HH[1] = FY.v.eye(YY, 0, 1), HH[2] = FY.v.eye(YY, 0, 2), HH
      }
      getCameraFar() {
        return FY.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(YY) {
        null !== YY && (this.farSet = !0), this.pendingFar = YY, this.flushOwed()
      }
      turnCamera(YY, QY) {
        this.writeTurn({
          direction: [YY[0], YY[1], YY[2]],
          ms: QY
        })
      }
      writeTurn(YY) {
        const QY = this.deps.cmd();
        this.pendingTurn = QY && !(0, FY.ye)(QY, 0, YY.direction, YY.ms) ? YY : void 0
      }
      clearPickupDelay(YY) {
        const QY = this.deps.cmd(),
          bY = fH(YY);
        QY && bY !== FY.gd && (0, FY.ze)(QY, 0, bY)
      }
      sendChat(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = this.deps.sendCmd();
        return null !== bY && Jl(bY, 0, kl.c.Chat, (0, Gb.d)((0, kl.m)({
          vB: YY,
          qB: QY
        })))
      }
      sendMessageToServer(YY, QY) {
        this.gameMessages.push(YY, QY)
      }
      predictedCells(YY, QY, bY, lY) {
        const HY = this.chunks,
          vY = [],
          qY = (YY, QY, bY, lY, HY) => {
            vY.push(YY, QY, bY, lY, this.tables.blockRootId(HY) === this.tables.blockRootId(lY) ? 0 : 1)
          },
          BY = HY.yq(YY, QY, bY),
          VY = ZH(BY);
        if (VY) {
          const [lY, vY, yY] = [YY - VY.x, QY - VY.y, bY - VY.z], pY = pH[HY.yq(lY, vY, yY)], ZY = null === pY || void 0 === pY ? void 0 : pY.positions.some((YY => YY.id === BY && YY.x === VY.x && YY.y === VY.y && YY.z === VY.z));
          for (const YY of (ZY && pY ? pY : VY.main).positions) HY.yq(lY + YY.x, vY + YY.y, yY + YY.z) === YY.id && qY(lY + YY.x, vY + YY.y, yY + YY.z, 0, YY.id)
        }
        const yY = ZH(lY);
        if (yY)
          for (const ZY of yY.main.positions) {
            const [lY, vY, BY] = [YY + ZY.x - yY.x, QY + ZY.y - yY.y, bY + ZY.z - yY.z];
            qY(lY, vY, BY, ZY.id, HY.yq(lY, vY, BY))
          } else qY(YY, QY, bY, lY, BY);
        const pY = this.tables;
        if ((0 !== pY.attachedTopOf(BY) || 0 !== pY.attachedTopOf(lY)) && HY.isLoaded(YY, QY + 1, bY)) {
          let VY = HY.yq(YY, QY + 1, bY);
          for (let lY = 0; lY < vY.length; lY += 5) vY[lY] === YY && vY[lY + 1] === QY + 1 && vY[lY + 2] === bY && (VY = vY[lY + 3]);
          const yY = this.attachedTopWrite(BY, lY, VY);
          void 0 !== yY && qY(YY, QY + 1, bY, yY, VY)
        }
        return vY
      }
      attachedTopWrite(YY, QY, bY) {
        const lY = this.tables,
          HY = lY.attachedTopOf(YY),
          vY = lY.attachedTopOf(QY),
          qY = 0 !== HY && 0 !== bY && lY.blockRootId(bY) === lY.blockRootId(HY);
        return 0 !== HY && 0 !== vY && lY.blockRootId(YY) === lY.blockRootId(QY) ? qY && bY !== vY ? vY : void 0 : 0 === vY || !qY && 0 !== bY ? qY ? 0 : void 0 : vY
      }
    }
    const FH = FY.rc + FY.sc * FY.Ac.BYTES,
      xH = 2147483647,
      KH = new TextDecoder,
      eH = new TextEncoder,
      DH = Object.freeze({
        hB: 0,
        eq: null,
        amountAddedToSlot: 0
      }),
      GH = new Proxy({}, {
        get: () => () => FY.td
      });

    function AH(YY) {
      return Number.isInteger(YY) && YY >= 0 && YY <= 65535
    }

    function LH(YY) {
      return Number.isInteger(YY) && YY >= 0 && YY <= 4294967295
    }
    class mH {
      constructor(YY) {
        this.deps = YY, this.Cb = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(FY.sc), this.ids = new Uint16Array(FY.sc), this.amounts = new Uint16Array(FY.sc), this.attrRead = new Float64Array(FY.sc).fill(-1), this.stale = new Uint16Array(FY.sc), this.staleVersion = new Uint32Array(FY.sc), this.instances = new Uint32Array(FY.sc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(YY) {
        var QY;
        return Number.isInteger(YY) && YY >= 0 && YY < this.len && 0 !== this.ids[YY] && null !== (QY = this.facades[YY]) && void 0 !== QY ? QY : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const YY = [];
        for (let QY = 0; QY < Math.min(FY.Ad, this.len); QY++) YY.push(this.slot(QY));
        return YY
      }
      freeSlots() {
        let YY = 0;
        for (let QY = 0; QY < Math.min(FY.Ad - FY.g, this.len); QY++) 0 === this.ids[QY] && YY++;
        return YY
      }
      amountOf(YY) {
        let QY = 0;
        for (let lY = 0; lY < Math.min(FY.Ad, this.len); lY++) {
          const HY = this.slot(lY);
          var bY;
          if ((null === HY || void 0 === HY ? void 0 : HY.name) === YY) QY += null !== (bY = HY.amount) && void 0 !== bY ? bY : 1
        }
        return QY
      }
      instance(YY) {
        var QY;
        return null !== (QY = this.instances[YY]) && void 0 !== QY ? QY : 0
      }
      watch(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      touch() {
        this.version++
      }
      flush(YY) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const bY of [...this.listeners]) try {
            bY()
          } catch (QY) {
            YY(QY)
          }
        }
      }
      chestOpened(YY, QY, bY) {
        this.Cb[0] = YY, this.Cb[1] = QY, this.Cb[2] = bY, this.version++
      }
      refresh() {
        const YY = this.deps.api.apiView,
          QY = FY.v.inventoryViewPtr(YY, 0),
          bY = FY.v.inventoryVersion(YY, 0),
          lY = FY.v.selectedSlot(YY, 0);
        lY !== this.selected && (this.selected = lY, this.version++);
        const HY = FY.v.slotIcon(YY, 0);
        if (HY !== this.slotIconId && (this.slotIconId = HY, this.iconChanged = !0), QY === this.viewPtr && bY === this.viewVersion) return;
        this.viewPtr = QY, this.viewVersion = bY;
        const vY = this.deps.api.memoryData(QY, FH, 4, "the inventory view"),
          qY = vY ? Math.min(vY.getUint32(0, !0), FY.sc) : 0;
        qY !== this.len && (this.len = qY, this.version++);
        let BY = 0;
        for (let VY = 0; VY < FY.sc; VY++) {
          const YY = FY.rc + VY * FY.Ac.BYTES,
            QY = null !== vY && VY < qY ? FY.Ac.item(vY, YY) : 0;
          if (0 === QY || null === vY) {
            0 !== this.ids[VY] && (this.ids[VY] = 0, this.attrRead[VY] = -1, this.instances[VY]++, this.version++);
            continue
          }
          const bY = FY.Ac.amount(vY, YY),
            lY = FY.Ac.attrVersion(vY, YY);
          QY === this.ids[VY] && bY === this.amounts[VY] || this.fill(VY, QY, bY), lY !== this.attrRead[VY] && (this.stale[BY] = VY, this.staleVersion[BY] = lY, BY++)
        }
        BY > 0 && this.fetchAttributes(BY)
      }
      fill(YY, QY, bY) {
        const {
          tables: lY
        } = this.deps, HY = QY !== this.ids[YY];
        let vY = this.facades[YY];
        vY || (vY = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[YY] = vY), HY && (vY.name = lY.nameOfId(QY), vY.typeObj = lY.itemType(QY), vY.attributes = {
          customAttributes: {}
        }, this.attrRead[YY] = -1, this.instances[YY]++), vY.amount = 0 === bY ? null : bY, this.ids[YY] = QY, this.amounts[YY] = bY, this.version++
      }
      fetchAttributes(YY) {
        const {
          api: QY,
          onError: bY
        } = this.deps, lY = QY.memoryView(Uint16Array, QY.scratch(), YY, "item_attributes_batch's slots");
        if (!lY) return void this.markRead(YY);
        lY.set(this.stale.subarray(0, YY));
        const HY = QY.queries.itemAttributesBatch(YY),
          vY = 4294967295 === HY ? null : QY.memoryData(QY.scratch(), HY, 4, "item_attributes_batch's answer");
        if (!vY) return void this.markRead(YY);
        const qY = new Uint8Array(vY.buffer, vY.byteOffset, HY);
        for (let VY = 0; VY + 8 <= HY;) {
          const YY = vY.getUint16(VY, !0),
            QY = vY.getUint32(VY + 4, !0),
            lY = qY.subarray(VY + 8, VY + 8 + QY);
          VY += 8 + (0, CY.Be)(QY);
          const HY = this.facades[YY];
          if (HY && 0 !== this.ids[YY] && 0 !== QY) {
            try {
              HY.attributes = JSON.parse(KH.decode(lY))
            } catch (BY) {
              bY(BY)
            }
            this.version++
          }
        }
        this.markRead(YY)
      }
      markRead(YY) {
        for (let QY = 0; QY < YY; QY++) this.attrRead[this.stale[QY]] = this.staleVersion[QY]
      }
      swap(YY, QY) {
        return AH(YY) && AH(QY) && this.settle(this.queries().invSwap(YY, QY))
      }
      move(YY, QY, bY) {
        return AH(YY) && AH(QY) && LH(bY) && this.settle(this.queries().invMove(YY, QY, bY))
      }
      quickMove(YY, QY, bY, lY) {
        var HY, vY;
        if (!AH(YY) || !AH(QY) || !AH(bY) || null !== lY && !LH(lY)) return null;
        const qY = this.queries().invQuickMove(YY, QY, bY, null === lY ? -1 : Math.min(lY, xH)),
          BY = qY === FY.td ? FY.Mb : null !== (HY = null === (vY = this.extras()) || void 0 === vY ? void 0 : vY[1]) && void 0 !== HY ? HY : FY.Mb;
        return this.settle(qY), BY === FY.Mb ? null : BY
      }
      remove(YY, QY, bY) {
        return AH(YY) && LH(QY) && this.settle(this.queries().invRemove(YY, QY, bY ? 1 : 0))
      }
      selectSlot(YY) {
        return AH(YY) && this.settle(this.queries().selectSlot(YY))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(YY, QY, bY) {
        if (!AH(YY) || !Number.isInteger(QY)) return !1;
        const [lY, HY, vY] = bY;
        return this.settle(this.queries().invEnchant(YY, QY, Math.floor(lY), Math.floor(HY), Math.floor(vY)))
      }
      craft(YY, QY, bY) {
        let lY;
        try {
          lY = this.deps.tables.getItemId(YY)
        } catch {
          return DH
        }
        if (!AH(QY) || null !== bY && (Number.isNaN(bY) || bY < 0)) return DH;
        const HY = null === bY || bY > xH ? -1 : Math.floor(bY),
          vY = this.queries().craft(lY, QY, HY);
        let qY = DH;
        const BY = vY === FY.td ? null : this.extras();
        if (BY) {
          const [YY, QY, bY] = BY;
          qY = {
            hB: YY,
            eq: QY === FY.Mb ? null : QY,
            amountAddedToSlot: bY
          }
        }
        return this.settle(vY), qY
      }
      salvage(YY, QY, bY) {
        let lY;
        try {
          lY = this.deps.tables.getItemId(QY)
        } catch {
          return !1
        }
        return AH(YY) && Number.isInteger(bY) && this.settle(this.queries().salvage(YY, lY, Math.max(Math.min(bY, xH), -xH)))
      }
      craftingView(YY, QY, bY) {
        var lY;
        if (this.stopped) return null;
        const {
          api: HY,
          onError: vY
        } = this.deps, qY = YY ? eH.encode(YY) : null;
        if (null !== qY) {
          if (qY.length > 1024) return vY(new Error(`The crafting station ${YY}'s name is over 1024 bytes`)), null;
          const QY = HY.memoryView(Uint8Array, HY.scratch(), qY.length, "crafting_view's station");
          if (!QY) return null;
          QY.set(qY)
        }
        const BY = AH(QY) && AH(bY),
          VY = HY.queries.craftingView(null !== (lY = null === qY || void 0 === qY ? void 0 : qY.length) && void 0 !== lY ? lY : 0, BY ? QY : 0, BY ? bY : 0);
        return VY < FY.mb.BYTES ? (HY.reportCorruption(`crafting_view's answer of ${VY} bytes`), null) : HY.memoryData(HY.scratch(), VY, 1, "crafting_view's answer")
      }
      queries() {
        var YY, QY;
        return !1 === (null === (YY = (QY = this.deps).beforeOp) || void 0 === YY ? void 0 : YY.call(QY)) ? (this.stopped = !0, GH) : this.deps.api.queries
      }
      extras() {
        const {
          api: YY
        } = this.deps;
        return YY.memoryView(Uint32Array, YY.scratch(), 3, "a sync query's extra words")
      }
      settle(YY) {
        if (YY === FY.pd)(0, Sl.e)();
        else if (YY !== FY.td) {
          const QY = this.deps.cmd();
          QY && function(YY, QY, bY) {
            return (0, Sl.e)(), (0, FY.xg)(YY, QY, bY)
          }(QY, 0, YY) || this.deps.onError(new Error(`Sync op ${YY}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), YY !== FY.td
      }
    }
    const PH = 1 / .6,
      rH = [0, 1, 0],
      jH = [0, 0, 0],
      cH = new Uint8Array(0),
      hH = 1.2 * hb.f.nf,
      wH = new TextEncoder,
      dH = [0, 0, 0],
      gH = [0, 0, 0],
      zH = new Map;

    function iH(YY) {
      let QY = zH.get(YY);
      return QY || (zH.size >= 64 && zH.clear(), QY = wH.encode(`{"emitRate":${YY}}`), zH.set(YY, QY)), QY
    }

    function uH(YY) {
      return Number.isFinite(YY) && YY > 0 ? YY : 0
    }

    function OH(YY, QY) {
      for (let bY = 0; bY < 3; bY++) {
        const lY = Math.abs(QY[bY]);
        dH[bY] = YY[bY] - lY, gH[bY] = 2 * lY
      }
      return Number.isFinite(dH[0] + dH[1] + dH[2] + gH[0] + gH[1] + gH[2])
    }

    function WH(YY, QY) {
      return "pos1" === YY || "pos2" === YY ? void 0 : QY
    }

    function tH(YY, QY, bY) {
      return YY.length > FY.Nd.MaxOpts ? (bY(new Error(`${QY}'s particle opts are over ${FY.Nd.MaxOpts} bytes of JSON`)), null) : YY
    }
    const EH = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class UH {
      constructor(YY) {
        this.deps = YY, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(YY, QY) {
        var bY;
        const lY = this.sink(),
          HY = null !== (bY = QY.half) && void 0 !== bY ? bY : jH;
        if (!lY || this.live >= FY.Nd.MaxLiveKeys || this.nextKey > FY.Nd.MaxKey || !OH(QY.pos, HY)) return EH;
        const vY = this.nextKey,
          qY = tH(function(YY) {
            var QY, bY, lY;
            const HY = JSON.stringify({
              texture: "string" === typeof YY.texture ? YY.texture : "smokePuff",
              capacity: YY.capacity,
              minLifeTime: YY.minLifeTime,
              maxLifeTime: YY.maxLifeTime,
              minSize: YY.minSize,
              maxSize: YY.maxSize,
              minEmitPower: YY.minEmitPower,
              maxEmitPower: YY.maxEmitPower,
              emitRate: uH(YY.emitRate),
              gravity: null !== (QY = YY.gravity) && void 0 !== QY ? QY : jH,
              dir1: null !== (bY = YY.dir1) && void 0 !== bY ? bY : rH,
              dir2: null !== (lY = YY.dir2) && void 0 !== lY ? lY : rH,
              colorGradients: YY.colorGradients,
              blendMode: YY.blendMode
            });
            return wH.encode(HY)
          }(YY), "createParticles", this.deps.onError),
          BY = YY.isLocal ? FY.Nd.Local : 0;
        return qY && (0, FY.yf)(lY, 0, vY, 0, FY.Nd.PresetNone, BY, dH, gH, qY) ? (this.nextKey++, this.live++, this.started = !0, new NH(this, this.session, vY, YY, HY)) : EH
      }
      playEffect(YY) {
        const QY = this.sink(),
          {
            pos1: bY,
            pos2: lY
          } = YY;
        if (!QY || !bY || !lY) return;
        for (let vY = 0; vY < 3; vY++) dH[vY] = Math.min(bY[vY], lY[vY]), gH[vY] = Math.abs(lY[vY] - bY[vY]);
        if (!Number.isFinite(dH[0] + dH[1] + dH[2] + gH[0] + gH[1] + gH[2])) return;
        const HY = tH(wH.encode(JSON.stringify(YY, WH)), "playParticleEffect", this.deps.onError);
        HY && (0, FY.tf)(QY, 0, 0, FY.Nd.PresetNone, FY.Nd.HasBox, 0, dH, gH, HY)
      }
      burstPreset(YY, QY, bY) {
        const lY = this.sink(),
          HY = Math.min(Math.floor(bY), FY.Nd.MaxBurst);
        if (!lY || !Object.hasOwn(FY.fc, YY) || !(HY > 0)) return;
        const vY = hH;
        for (let qY = 0; qY < 3; qY++) dH[qY] = QY[qY] - vY / 2, gH[qY] = vY;
        Number.isFinite(dH[0] + dH[1] + dH[2]) && (0, FY.tf)(lY, 0, 0, FY.fc[YY], FY.Nd.HasBox, HY, dH, gH, cH)
      }
      sessionEnded() {
        this.session++;
        const YY = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !YY || (0, FY.zf)(YY, 0)
      }
      isSession(YY) {
        return YY === this.session
      }
      sinkFor(YY) {
        return this.isSession(YY) ? this.deps.cmd() : null
      }
      stop(YY, QY) {
        const bY = this.sinkFor(YY);
        bY && (0, FY.Df)(bY, 0, QY) && this.live--
      }
    }
    class NH {
      constructor(YY, QY, bY, lY, HY) {
        this.owner = YY, this.session = QY, this.key = bY, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(HY[0]), Math.abs(HY[1]), Math.abs(HY[2])], this.rate = uH(lY.emitRate), this.emitted = this.rate > 0;
        const vY = lY.maxLifeTime * PH * 1e3 + 250;
        this.stopDelayMs = vY >= 0 ? Math.min(vY, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(YY, QY) {
        const bY = this.sink();
        if (bY) {
          if (QY)
            for (let YY = 0; YY < 3; YY++) this.half[YY] = Math.abs(QY[YY]);
          OH(YY, this.half) && (0, FY.Gf)(bY, 0, this.key, FY.Nd.HasBox, dH, gH, cH)
        }
      }
      setEmitRate(YY) {
        const QY = this.sink(),
          bY = uH(YY);
        QY && bY !== this.rate && (0, FY.Gf)(QY, 0, this.key, 0, jH, jH, iH(bY)) && (this.rate = bY, this.emitted ||= bY > 0)
      }
      emit(YY) {
        const QY = this.sink(),
          bY = Math.min(Math.floor(YY), FY.Nd.MaxBurst);
        QY && bY > 0 && (0, FY.tf)(QY, 0, this.key, FY.Nd.PresetNone, 0, bY, jH, jH, cH) && (this.emitted = !0)
      }
      emitPoints(YY, QY, bY) {
        const lY = this.sink(),
          HY = Math.min(Math.floor(bY), FY.Nd.MaxPoints, Math.floor(QY.length / 4));
        if (!lY || !(HY > 0) || !Number.isFinite(YY[0] + YY[1] + YY[2])) return;
        const vY = new Uint8Array(QY.buffer, QY.byteOffset, HY * FY.Nd.PointBytes);
        (0, FY.xf)(lY, 0, this.key, HY, YY, vY) && (this.emitted = !0)
      }
      setDirections(YY, QY) {
        const bY = this.sink();
        if (!bY || !Number.isFinite(YY[0] + YY[1] + YY[2] + QY[0] + QY[1] + QY[2])) return;
        const lY = wH.encode(JSON.stringify({
          dir1: [YY[0], YY[1], YY[2]],
          dir2: [QY[0], QY[1], QY[2]]
        }));
        (0, FY.Gf)(bY, 0, this.key, 0, jH, jH, lY)
      }
      stop() {
        const YY = this.sink();
        this.stopped = !0, YY && (this.emitted ? (this.rate > 0 && (0, FY.Gf)(YY, 0, this.key, 0, jH, jH, iH(0)), setTimeout((() => {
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
    const IH = sl.s,
      sH = new TextDecoder;

    function nH(YY, QY) {
      const {
        serverIds: bY,
        kinds: lY
      } = YY;
      let HY = 0;
      for (let vY = 0; vY < bY.length; vY++) {
        const YY = bY[vY];
        if (YY !== FY.gd && !LY(lY[vY])) {
          if (HY === QY.length) {
            const YY = new Int32Array(Math.max(64, 2 * HY));
            YY.set(QY), QY = YY
          }
          QY[HY++] = YY
        }
      }
      return {
        ids: QY,
        count: HY
      }
    }

    function MH(YY, QY) {
      return YY.length >= QY ? YY : new Int32Array(Math.max(QY, 2 * YY.length))
    }

    function aH(YY, QY, bY, lY) {
      for (let HY = 0; HY < bY; HY += 4096) {
        const vY = Math.min(4096, bY - HY),
          qY = YY.memoryView(Int32Array, YY.scratch(), vY, "entity_info_batch's ids");
        if (!qY) return !1;
        qY.set(QY.subarray(HY, HY + vY));
        const BY = YY.queries.entityInfoBatch(vY),
          VY = 4294967295 === BY ? null : YY.memoryData(YY.scratch(), BY, 4, "entity_info_batch's records");
        if (!VY) return !1;
        for (let YY = 0; YY + FY.Vb.BYTES <= BY;) {
          const QY = FY.Vb.len(VY, YY);
          lY(FY.Vb.serverId(VY, YY), XH(VY, YY, QY)), YY += FY.Vb.BYTES + (0, CY.Be)(QY)
        }
      }
      return !0
    }

    function XH(YY, QY, bY) {
      var lY, HY, vY;
      const qY = FY.Vb.kind(YY, QY),
        BY = 0 === qY ? null : mY(qY);
      if (null === BY) return null;
      const VY = FY.Vb.variation(YY, QY),
        yY = FY.Vb.pose(YY, QY),
        pY = FY.Vb.meta(YY, QY),
        ZY = FY.Vb.mesh(YY, QY),
        fY = 0 !== (FY.Vb.flags(YY, QY) & FY.Sb.HasOpts),
        CY = IH[BY];
      return Object.freeze({
        type: BY,
        variation: VY === FY.od ? void 0 : null !== (lY = null !== (HY = null === CY || void 0 === CY ? void 0 : CY[VY]) && void 0 !== HY ? HY : null === CY || void 0 === CY ? void 0 : CY[0]) && void 0 !== lY ? lY : "default",
        pose: yY === FY.pc ? void 0 : null !== (vY = FY.Gb[yY]) && void 0 !== vY ? vY : FY.Gb[0],
        metaInfo: pY === FY.pc ? void 0 : FY.Xc[pY],
        meshKind: ZY === FY.pc ? void 0 : FY.Tc[ZY],
        meshOpts: fY ? sH.decode(new Uint8Array(YY.buffer, YY.byteOffset + QY + FY.Vb.BYTES, bY)) : void 0
      })
    }
    const TH = 1,
      RH = 2;
    class SH {
      constructor(YY) {
        this.deps = YY, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(YY, QY) {
        this.wanted = QY ? this.wanted | YY : this.wanted & ~YY;
        const bY = 0 !== this.wanted;
        if (bY === this.held) return;
        const lY = this.deps.cmd();
        null !== lY ? (0, FY.Dg)(lY, 0, bY ? 1 : 0) ? (this.held = bY, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class JH {
      constructor(YY) {
        this.deps = YY, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(YY) {
        var QY;
        return this.complete || this.fill(), null !== (QY = this.entries.get("string" === typeof YY ? YY : String(YY))) && void 0 !== QY ? QY : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(YY) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const YY = new Int32Array(2 * this.pending.length);
            YY.set(this.pending), this.pending = YY
          }
          this.pending[this.pendingCount++] = YY
        }
      }
      removed(YY) {
        this.entries.size > 0 && this.entries.delete(String(YY))
      }
      refresh() {
        const YY = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (YY > 0 && this.complete) {
          const {
            api: QY
          } = this.deps;
          let bY = 0;
          const lY = this.ids = MH(this.ids, YY);
          for (let HY = 0; HY < YY; HY++) {
            const YY = this.pending[HY],
              vY = QY.indexById.get(YY);
            void 0 === vY || LY(QY.kinds[vY]) ? this.entries.delete(String(YY)) : lY[bY++] = YY
          }
          bY > 0 && !this.batch(lY, bY) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(TH, !1)
      }
      fill() {
        const {
          api: YY
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: YY
          } = this.deps, QY = YY.on;
          YY.want(TH, !0), !QY && YY.on && (this.refill = this.midFrame)
        }
        const {
          ids: QY,
          count: bY
        } = nH(YY, this.ids);
        this.ids = QY, bY > 0 && !this.batch(QY, bY) && (this.refill = !0)
      }
      batch(YY, QY) {
        return aH(this.deps.api, YY, QY, ((YY, QY) => {
          null === QY ? this.entries.delete(String(YY)) : this.entries.set(String(YY), QY)
        }))
      }
    }
    var kH = bY(7463);

    function Yv(YY) {
      if ("message" !== YY.type || YY.vB !== kH.gc.NewClientOptions || YY.payloadKind !== CY.mc.Msgpack) return null;
      const QY = (0, Gb.b)(YY.payload);
      if (null === QY || "object" !== typeof QY || Array.isArray(QY)) throw new Error("NewClientOptions whose body isn't an object of options");
      return QY
    }
    var Qv = bY(769),
      bv = bY(41744);

    function lv(YY, QY, bY, HY, vY, qY, VY) {
      var yY, pY, ZY;
      switch (YY) {
        case FY.ne.ToggleMenu: {
          const YY = FY.M[QY];
          lY.c.toggleDialog("inventory", null !== YY && void 0 !== YY ? YY : null);
          break
        }
        case FY.ne.EditBoard:
          BY.n.Rp("EditBoard", {
            pos: 0 === QY ? null : bY
          });
          break;
        case FY.ne.EditCodeBlock:
        case FY.ne.ViewCodeBlock:
          BY.n.Rp("EditCodeBlock", {
            pos: bY,
            canChangePos: YY === FY.ne.EditCodeBlock,
            source: "code_block"
          });
          break;
        case FY.ne.EditCustomLobbyBlock:
          BY.n.Rp("EditCustomLobbyBlock", {
            pos: bY
          });
          break;
        case FY.ne.OpenIronChest:
          BY.n.Rp("OpenIronChest", {
            pos: bY
          });
          break;
        case FY.ne.EditNameTag:
          BY.n.Rp("EditNameTag", null !== (yY = null === (pY = vY.held()) || void 0 === pY || null === (ZY = pY.attributes.customAttributes) || void 0 === ZY ? void 0 : ZY.text) && void 0 !== yY ? yY : "");
          break;
        case FY.ne.EditBook: {
          var fY, CY, xY;
          const YY = null === (fY = vY.held()) || void 0 === fY ? void 0 : fY.attributes;
          BY.n.Rp("EditBook", {
            pages: (0, Qv.O)(null === YY || void 0 === YY || null === (CY = YY.customAttributes) || void 0 === CY ? void 0 : CY.pages),
            title: null !== (xY = null === YY || void 0 === YY ? void 0 : YY.customDisplayName) && void 0 !== xY ? xY : "Title",
            isPublished: !(null === YY || void 0 === YY || !YY.customDescription)
          });
          break
        }
        case FY.ne.CantChangeBlock:
          ! function(YY, QY) {
            const bY = QY.getClientOption("cantChangeError"),
              lY = QY.getClientOption(YY ? "cantBuildError" : "cantBreakError"),
              HY = YY ? bY : lY;
            (QY.getClientOption("canChange") || HY || "You cannot modify this block" !== bY) && BY.n.Rp("showBottomMessage", {
              message: lY || bY,
              type: "Error"
            })
          }(1 === QY, qY);
          break;
        case FY.ne.MiddleBarStart:
          BY.n.Rp("middleScreenBarInitiate", {
            duration: HY,
            vQ: 1 === bY[0],
            horizBarRemOffset: QY
          });
          break;
        case FY.ne.MiddleBarStop:
          BY.n.Rp("middleScreenBarRemove");
          break;
        case FY.ne.Hitmarker:
          BY.n.Rp("localGunHitmarker", {
            UY: 1 === QY
          });
          break;
        case FY.ne.ShotsLeft:
          BY.n.Rp("localPlayerNewShotsLeft", HY);
          break;
        case FY.ne.AimingOverlay:
          BY.n.Rp("aimingOverlay", 3 === (3 & QY) ? "sniper" : "none");
          break;
        case FY.ne.BottomMessage:
          BY.n.Rp("showBottomMessage", JSON.parse(VY()));
          break;
        case FY.ne.Crosshair:
          vY.inaccuracy = (0, Ab.d)(HY), (0, bv.b)().crosshairAccuracy(vY.inaccuracy);
          break;
        case FY.ne.ChargeStage:
          break;
        case FY.ne.EmoteWheelClose:
          BY.n.Rp("requestEmoteWheelClose");
          break;
        case FY.ne.BlockMined:
          BY.n.Rp("localBlockMined");
          break;
        default:
          throw new oY.b(`UiEvent of no kind: what ${YY}`)
      }
    }
    var Hv = bY(44491),
      vv = bY(38385),
      qv = bY(2579),
      Bv = bY(41818),
      Vv = bY(38412),
      yv = bY(7443);
    const pv = 10,
      Zv = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      fv = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Cv = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function ov(YY, QY) {
      let bY, lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vY = () => (bY = (0, qv.l)(bY, QY()), bY);
      return {
        current: vY,
        watch(QY) {
          const bY = () => {
              QY(vY())
            },
            qY = [YY.watch(bY)];
          return null !== lY && qY.push((0, qv.n)((YY => {
            YY.some(lY) && bY()
          }))), null !== HY && qY.push(HY(bY)), () => {
            for (const YY of qY) YY()
          }
        }
      }
    }

    function Fv(YY) {
      return YY && {
        name: YY.name,
        amount: YY.amount,
        attributes: YY.attributes
      }
    }
    const xv = new WeakMap;

    function Kv(YY) {
      let QY = xv.get(YY);
      return void 0 === QY && (QY = (0, Vv.creativeItemIds)().map((QY => ({
        name: YY.nameOfId(QY),
        amount: YY.isStackableId(QY) ? 1 : null,
        attributes: (0, Hv.c)("Gun" === (0, Vv.itemTypeOf)(QY) ? {
          type: "Gun",
          clipSize: (0, Vv.clipSizeOf)(QY)
        } : void 0)
      }))), xv.set(YY, QY)), QY
    }

    function ev(YY, QY, bY, lY) {
      const HY = QY => (YY.flush(lY), QY),
        vY = bY => {
          var lY, HY, vY, qY, BY, VY, yY;
          const pY = YY.slot(bY);
          if (!pY) return null;
          const {
            rootName: ZY,
            metaStr: fY
          } = QY.getMetaInfo(pY.name);
          return {
            name: pY.name,
            amount: pY.amount,
            attributes: pY.attributes,
            instance: YY.instance(bY),
            displayName: null !== (lY = pY.attributes.customDisplayName) && void 0 !== lY ? lY : QY.getDisplayName(ZY),
            requiresAmmo: "RequiresAmmo" === fY,
            clipSize: null !== (HY = null !== (vY = null === (qY = pY.attributes.customAttributes) || void 0 === qY || null === (BY = qY.gunStats) || void 0 === BY ? void 0 : BY.clipSize) && void 0 !== vY ? vY : null === (VY = QY.getGunStats(ZY)) || void 0 === VY ? void 0 : VY.clipSize) && void 0 !== HY ? HY : null === (yY = pY.typeObj) || void 0 === yY ? void 0 : yY.clipSize
          }
        },
        qY = function(YY, QY) {
          let bY = null,
            lY = {
              focus: null,
              recipes: [],
              detail: null
            },
            HY = -1;
          const vY = new Set;
          return {
            read() {
              var vY, qY;
              if (null === bY) return null !== lY.focus && (lY = {
                ...lY,
                focus: null
              }), lY;
              if (lY.focus === bY && HY === YY.changes) return lY;
              if (HY = YY.changes, 0 === YY.length) return lY = {
                focus: bY,
                recipes: [],
                detail: null
              }, lY;
              let BY = 0;
              if (null !== bY.recipe) try {
                BY = QY.getItemId(bY.recipe.name)
              } catch {}
              const VY = YY.craftingView(bY.station, BY, null !== (vY = null === (qY = bY.recipe) || void 0 === qY ? void 0 : qY.cB) && void 0 !== vY ? vY : 0);
              return lY = null === VY ? {
                focus: bY,
                recipes: [],
                detail: null
              } : function(YY, QY, bY) {
                let lY = FY.mb.BYTES;
                const HY = [];
                for (let pY = FY.mb.recipes(YY, 0); pY > 0; pY--) {
                  const bY = FY.hb.flags(YY, lY),
                    vY = {
                      name: QY.nameOfId(FY.hb.item(YY, lY)),
                      cB: FY.hb.recipe(YY, lY),
                      requires: [],
                      produces: FY.hb.produces(YY, lY),
                      haveIngredients: 0 !== (bY & FY.db.HaveIngredients),
                      listed: 0 !== (bY & FY.db.Listed)
                    };
                  let qY = FY.hb.requires(YY, lY);
                  for (lY += FY.hb.BYTES; qY > 0; qY--) {
                    const bY = FY.ib.items(YY, lY);
                    vY.requires.push({
                      items: Av(YY, lY + FY.ib.BYTES, bY, QY),
                      amt: FY.ib.amount(YY, lY)
                    }), lY += FY.ib.BYTES + 2 * bY
                  }
                  HY.push(vY)
                }
                const vY = FY.mb.flags(YY, 0);
                if (null === bY.recipe || 0 === (vY & FY.lb.Detail)) return {
                  focus: bY,
                  recipes: HY,
                  detail: null
                };
                const qY = {},
                  BY = {};
                for (let pY = FY.mb.ingredients(YY, 0); pY > 0; pY--) {
                  const bY = FY.cb.item(YY, lY),
                    HY = FY.cb.from(YY, lY),
                    vY = FY.cb.amount(YY, lY);
                  lY += FY.cb.BYTES;
                  const VY = HY === FY.I ? null : Av(YY, lY, HY, QY);
                  if (null !== VY && (lY += 2 * HY), 0 === bY) continue;
                  const yY = QY.nameOfId(bY);
                  qY[yY] = vY, null !== VY && (BY[yY] = VY)
                }
                const {
                  name: VY,
                  cB: yY
                } = bY.recipe;
                return {
                  focus: bY,
                  recipes: HY,
                  detail: {
                    name: VY,
                    cB: yY,
                    craftAllTimes: FY.mb.craftAllTimes(YY, 0),
                    roomForOne: 0 !== (vY & FY.lb.RoomForOne),
                    resultStackable: Boolean(QY.getItemStat(VY, "stackable")),
                    amounts: qY,
                    ingredientsCraftedFrom: BY
                  }
                }
              }(VY, QY, bY), lY
            },
            setFocus(YY) {
              bY = YY;
              for (const QY of [...vY]) QY()
            },
            watchFocus: YY => (vY.add(YY), () => {
              vY.delete(YY)
            })
          }
        }(YY, QY);
      return {
        states: {
          inventory: ov(YY, (() => {
            const bY = YY.length;
            if (0 === bY) return Zv;
            const lY = [];
            for (let QY = 0; QY < FY.Ad; QY++) lY.push(Fv(YY.slot(QY)));
            const HY = YY.slotIcon,
              vY = lY[YY.selectedSlot];
            0 !== HY && vY && (lY[YY.selectedSlot] = {
              ...vY,
              icon: QY.nameOfId(HY)
            });
            const qY = !0 === QY.getClientOption("creative");
            let BY = [],
              VY = null;
            if (bY > FY.Ad) {
              for (let QY = FY.Ad; QY < bY; QY++) BY.push(Fv(YY.slot(QY)));
              VY = {
                type: null,
                pos: [...YY.Cb],
                numSlots: bY - FY.Ad,
                ironChest: null
              }
            } else qY && (BY = Kv(QY));
            return {
              player: lY,
              chestOrCreative: BY,
              chest: VY,
              creative: qY,
              selectedSlot: YY.selectedSlot,
              freeSlots: YY.freeSlots()
            }
          }), (0, qv.g)("creative")),
          hotbar: ov(YY, (() => {
            if (0 === YY.length) return fv;
            const QY = [];
            for (let YY = 0; YY < pv; YY++) QY.push(vY(YY));
            return {
              items: QY,
              ammo: YY.amountOf("Ammo"),
              selectedSlot: YY.selectedSlot
            }
          }), (0, qv.f)("DisplayName", "GunStats")),
          crafting: ov(YY, qY.read, null, qY.watchFocus),
          heldItemAim: ov(YY, (() => {
            var lY;
            if (!bY()) return Cv;
            const HY = null === (lY = YY.held()) || void 0 === lY ? void 0 : lY.typeObj,
              vY = "Gun" === (null === HY || void 0 === HY ? void 0 : HY.type),
              qY = void 0 !== HY && void 0 !== QY.getItemStat(HY.name, "dashImpulse");
            return {
              gun: vY,
              aimable: vY || !0 === (null === HY || void 0 === HY ? void 0 : HY.showsAimingUi),
              chargeName: "Chargeable" === (null === HY || void 0 === HY ? void 0 : HY.type) ? HY.name : null,
              dashName: qY ? HY.name : null
            }
          }), null, (YY => function(YY, QY) {
            let bY = YY();
            return (0, yv.x)((() => {
              const lY = YY();
              lY !== bY && (bY = lY, QY(lY))
            }))
          }(bY, YY)))
        },
        events: {
          hotbarSlotRequested: (0, qv.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, qv.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, qv.c)("numkeyPressed"),
          inventoryDropRequested: (0, qv.c)("DropInvenItem"),
          chestToggled: (0, qv.c)("chestToggleFromServer"),
          chestRefreshed: (0, qv.c)("chestRefreshedFromServer", Gv),
          inventorySynced: (0, qv.c)("syncedInvenFromServer", Gv),
          enchantingTableOpened: (0, qv.c)("enchantingTable", (YY => {
            let {
              position: bY,
              yq: lY
            } = YY;
            return {
              position: [...bY],
              blockName: QY.getMetaInfo(lY).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(QY) {
            YY.selectSlot(QY), YY.flush(lY)
          },
          removeInventoryItem(QY) {
            let {
              slot: bY,
              amount: lY,
              drop: vY
            } = QY;
            return HY(YY.remove(bY, lY, vY))
          },
          swapInventorySlots(QY) {
            let {
              a: bY,
              b: lY
            } = QY;
            return HY(YY.swap(bY, lY))
          },
          moveInventoryItem(QY) {
            let {
              from: bY,
              to: lY,
              amount: vY
            } = QY;
            return HY(YY.move(bY, lY, vY))
          },
          quickMoveInventoryItem(QY) {
            let {
              slot: bY,
              start: lY,
              end: vY,
              amount: qY
            } = QY;
            return HY(YY.quickMove(bY, lY, vY, qY))
          },
          closeChest() {
            YY.closeChest(), YY.flush(lY), BY.n.Rp("chestClosedByPlayer")
          },
          focusCrafting(YY) {
            qY.setFocus(YY)
          },
          craftRecipe(QY) {
            let {
              name: bY,
              cB: lY,
              times: vY
            } = QY;
            return HY(YY.craft(bY, lY, vY))
          },
          salvageItem(QY) {
            let {
              slot: bY,
              name: lY,
              amount: vY
            } = QY;
            return HY(YY.salvage(bY, lY, vY))
          },
          enchantItem(QY) {
            let {
              slot: bY,
              level: lY,
              tablePos: HY
            } = QY;
            YY.enchant(bY, lY, HY)
          }
        },
        queries: {
          enchantingOffer(bY) {
            let {
              slot: lY,
              blockName: HY
            } = bY;
            return function(YY, QY, bY, lY) {
              const HY = YY.slot(bY);
              if (!HY || !QY.getClientOption("canCraft") || !(0, vv.p)(lY) || (0, vv.m)(HY.attributes)) return Dv;
              const vY = (0, Vv.enchantmentPerksOf)(QY.getItemId(HY.name));
              if (0 === vY.length) return Dv;
              const qY = [];
              for (let BY = 0; BY < Bv.g; BY++) {
                const {
                  commonProb: YY,
                  uncommonProb: QY,
                  rareProb: bY,
                  epicProb: HY,
                  legendaryProb: vY,
                  level: VY
                } = (0, vv.e)(lY, BY);
                qY.push({
                  level: VY,
                  odds: [YY, QY, bY, HY, vY].map((YY => 100 * YY))
                })
              }
              return {
                perks: [...vY],
                options: qY
              }
            }(YY, QY, lY, HY)
          }
        }
      }
    }
    const Dv = Object.freeze({
      perks: [],
      options: []
    });

    function Gv() {
      return null
    }

    function Av(YY, QY, bY, lY) {
      const HY = [];
      for (let vY = 0; vY < bY; vY++) {
        const bY = YY.getUint16(QY + 2 * vY, !0);
        0 !== bY && HY.push(lY.nameOfId(bY))
      }
      return HY
    }
    class Lv {
      constructor(YY) {
        this.api = YY, this.positions = new Map, this.targeted = {
          bJ: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          pC: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(YY) {
        let QY = this.positions.get(YY);
        return QY || (this.api.checkValid(YY) || this.api.isLocal(YY) ? (QY = [NaN, NaN, NaN], this.api.readPosition(YY, QY), this.positions.set(YY, QY), QY) : null)
      }
      JR() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [QY, bY] of this.positions) this.api.readPosition(QY, bY) || this.api.checkValid(QY) || this.api.isLocal(QY) || this.positions.delete(QY);
        const YY = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (FY.v.playerFlags(YY, 0) & FY.Od.Breaking) && FY.v.breakingProgress(YY, 0) >= 0, this.isBreaking)
          for (let QY = 0; QY < 3; QY++) this.breaking[QY] = FY.v.breakingPos(YY, 0, QY)
      }
      refreshTarget() {
        const YY = this.api.apiView,
          QY = FY.v.targetBlockId(YY, 0);
        if (this.hasTarget = QY !== FY.kd, this.hasTarget) {
          const bY = this.targeted;
          bY.bJ = QY;
          for (let QY = 0; QY < 3; QY++) bY.position[QY] = FY.v.targetBlock(YY, 0, QY), bY.normal[QY] = FY.v.targetNormal(YY, 0, QY), bY.pC[QY] = FY.v.targetAdjacent(YY, 0, QY)
        }
      }
      despawned(YY) {
        const QY = this.positions.get(YY);
        QY && !this.api.isLocal(YY) && (QY.fill(NaN), this.positions.delete(YY))
      }
    }
    var mv = bY(43182),
      Pv = bY(43171),
      rv = bY(41328),
      jv = bY(37895);
    const cv = 1,
      hv = 2;
    class wv {
      constructor() {
        this.game = new jv.c, this.client = new jv.c, this.held = 0, this.movesFly = null
      }
      setGame(YY) {
        if (null === YY || "object" !== typeof YY) return !1;
        const {
          key: QY,
          value: bY
        } = YY;
        return "string" === typeof QY && (this.game.setBooleanType(QY, Boolean(bY)), !0)
      }
      setClient(YY, QY) {
        this.client.setBooleanType(YY, QY)
      }
      clearGame() {
        this.game = new jv.c, this.movesFly = null
      }
      setMovesFly(YY) {
        this.movesFly = YY
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? cv : 0) | (this.client._getTotalBooleanVal() ? hv : 0)
      }
      write(YY) {
        const QY = this.perms(),
          {
            movesFly: bY
          } = this;
        if (QY === this.held && null === bY) return !0;
        let lY = FY.Wb.Keep;
        return null !== bY && (lY = bY ? FY.Wb.On : FY.Wb.Off), !(!YY || !(0, FY.Le)(YY, 0, lY, QY, bY ? 1 : 0)) && (this.held = QY, this.movesFly = null, !0)
      }
    }
    var dv = bY(43343);
    class gv {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = YY, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: VY.b,
          get y() {
            return QY()
          }
        }
      }
      get hasView() {
        const YY = this.api.apiView,
          QY = FY.v.viewProj;
        return 0 !== QY(YY, 0, 3) || 0 !== QY(YY, 0, 7) || 0 !== QY(YY, 0, 11) || 0 !== QY(YY, 0, 15)
      }
      get cameraPosition() {
        const YY = this.api.apiView,
          {
            eye: QY
          } = this;
        for (let bY = 0; bY < 3; bY++) QY[bY] = FY.v.eye(YY, 0, bY);
        return QY
      }
      get cameraDirection() {
        const YY = this.api.apiView,
          QY = FY.v.viewProj,
          bY = QY(YY, 0, 3),
          lY = QY(YY, 0, 7),
          HY = QY(YY, 0, 11),
          vY = Math.hypot(bY, lY, HY),
          {
            forward: qY
          } = this;
        return vY > 0 && (qY[0] = bY / vY, qY[1] = lY / vY, qY[2] = HY / vY), qY
      }
      get cameraHeading() {
        return FY.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return FY.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return FY.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return FY.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(YY) {
        return this.screenPos(YY, !0)
      }
      screenPos(YY, QY) {
        this.clip(YY, QY);
        const {
          clipX: bY,
          clipY: lY,
          clipW: HY
        } = this;
        if (HY > 0) {
          const YY = bY / HY * 50,
            QY = -lY / HY * 50;
          return Math.abs(YY) <= this.screenBandPct.x && Math.abs(QY) <= this.screenBandPct.y ? {
            x: 50 + YY,
            y: 50 + QY
          } : this.clampToBand(YY, QY)
        }
        const vY = this.cameraPosition,
          qY = Math.hypot(YY[0] - vY[0], YY[1] - vY[1], YY[2] - vY[2]),
          BY = this.api.apiView,
          VY = FY.v.viewProj,
          yY = qY > 0 ? bY / qY : 0,
          pY = qY > 0 ? -lY / qY : 0,
          ZY = Math.hypot(VY(BY, 0, 1), VY(BY, 0, 5), VY(BY, 0, 9)),
          fY = yY / Math.hypot(VY(BY, 0, 0), VY(BY, 0, 4), VY(BY, 0, 8)),
          CY = pY / ZY,
          oY = !(Math.abs(fY) >= .001 || Math.abs(CY) >= .001);
        return this.clampToBand(yY, oY ? -(ZY || 1) : pY)
      }
      projectDirectionToScreenPos(YY) {
        if (!this.hasView) return;
        const QY = this.cameraPosition,
          bY = this.along;
        for (let lY = 0; lY < 3; lY++) bY[lY] = QY[lY] + 10 * YY[lY];
        return this.screenPos(bY, !1)
      }
      projectWorldPosToViewport(YY) {
        this.clip(YY, !0);
        const {
          clipX: QY,
          clipY: bY,
          clipW: lY
        } = this;
        return lY > 0 ? {
          x: 50 + QY / lY * 50,
          y: 50 - bY / lY * 50
        } : null
      }
      clip(YY, QY) {
        QY && (0, dv.b)();
        const bY = this.api.apiView,
          lY = YY[0] - FY.v.origin(bY, 0, 0),
          HY = YY[1] - FY.v.origin(bY, 0, 1),
          vY = YY[2] - FY.v.origin(bY, 0, 2),
          qY = FY.v.viewProj;
        this.clipX = qY(bY, 0, 0) * lY + qY(bY, 0, 4) * HY + qY(bY, 0, 8) * vY + qY(bY, 0, 12), this.clipY = qY(bY, 0, 1) * lY + qY(bY, 0, 5) * HY + qY(bY, 0, 9) * vY + qY(bY, 0, 13), this.clipW = qY(bY, 0, 3) * lY + qY(bY, 0, 7) * HY + qY(bY, 0, 11) * vY + qY(bY, 0, 15)
      }
      clampToBand(YY, QY) {
        return (0, VY.d)(YY, QY, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var zv = bY(7479);
    const iv = new TextEncoder,
      uv = new Uint8Array(FY.P * FY.O);
    class Ov {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(YY) {
        this.buttons = YY, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(YY) {
        if (this.held) return;
        const QY = new Uint8Array(FY.P),
          bY = new Uint8Array(FY.P);
        let lY = 0,
          HY = 0;
        for (const {
            id: vY,
            keycode: qY
          }
          of this.buttons) {
          if (lY === FY.P) break;
          const {
            read: YY,
            written: BY
          } = iv.encodeInto(vY, uv.subarray(HY, HY + FY.O));
          if (YY < vY.length) continue;
          const VY = zv.h[qY];
          QY[lY] = "number" === typeof VY ? VY : 0, bY[lY] = BY, lY++, HY += BY
        }
        this.held = (0, FY.ue)(YY, 0, lY, QY, bY, uv.subarray(0, HY))
      }
    }

    function Wv(YY, QY, bY) {
      const lY = iv.encode(QY);
      return lY.length <= FY.O && function(YY, QY, bY, lY) {
        return (0, Sl.e)(), (0, FY.If)(YY, QY, bY, lY)
      }(YY, 0, bY ? 1 : 0, lY)
    }
    const tv = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Ev = new TextDecoder,
      Uv = new TextEncoder,
      Nv = new Uint8Array(0),
      Iv = [0, 0, 0],
      sv = {
        off: FY.Pd.Off,
        key: FY.Pd.Key,
        touch: FY.Pd.Touch
      };
    class nv {
      constructor(YY) {
        var QY;
        this.options = YY, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Ov, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = cY.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new wv, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.HZ = YY => {
          if ((0, oY.i)(YY)) throw YY;
          this.onError(YY)
        }, this.api = YY.api, this.tables = YY.tables, this.onError = null !== (QY = YY.onError) && void 0 !== QY ? QY : YY => {
          console.error("Error in client game callback", YY)
        }, this.renderFrame = new gv(this.api, YY.screenBandY), this.live = new Lv(this.api), this.chunks = new nb(this.api.memory, (() => this.api.apiView)), this.items = new mH({
          api: this.api,
          tables: YY.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: YY.beforeOp
        });
        const bY = () => this.stopped() ? null : this.cmd,
          lY = () => this.sessionLive;
        this.entityInfoWatch = new SH({
          cmd: bY,
          onError: this.onError
        }), this.entityInfo = new JH({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: lY
        }), this.particles = new UH({
          cmd: bY,
          isSessionLive: lY,
          onError: this.onError
        }), this.clientApi = new oH({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: YY.tables,
          cmd: bY,
          sendCmd: () => this.sendCmd(),
          isSessionLive: lY,
          beforeWrite: () => {
            var QY;
            if (this.stopped()) return !1;
            const bY = this.generation;
            return !1 !== (null === (QY = YY.beforeWrite) || void 0 === QY ? void 0 : QY.call(YY)) && bY === this.generation
          },
          playerDbId: () => {
            const YY = this.session;
            if (null === YY) throw new Error("No game session has started, so the local player has no DB id");
            return YY.playerDbId
          },
          playSound: YY.playSound,
          preloadSounds: YY.preloadSounds,
          hasPackModel: YY.hasPackModel,
          connectionSuspended: YY.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new cb({
          api: this.api,
          reportError: QY => {
            var bY;
            this.HZ(QY), null === (bY = YY.reportCameraFault) || void 0 === bY || bY.call(YY, QY)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: YY.cameraScreen,
          showFacing: YY.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= ev(this.items, this.tables, (() => this.localPlayerAlive()), this.HZ), this.itemSources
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
      clickCodeBlock(YY) {
        const QY = this.sessionLive ? this.sendCmd() : null;
        return null !== QY && (bY = QY, lY = 0, HY = YY[0], vY = YY[1], qY = YY[2], (0, Sl.e)(), (0, FY.Ce)(bY, lY, HY, vY, qY));
        var bY, lY, HY, vY, qY
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(YY) {
        const QY = this.liveCmd();
        return null === QY ? (this.pendingZoom = YY, !1) : (this.pendingZoom = null, (0, FY.wg)(QY, 0, YY, 1))
      }
      pN(YY) {
        const QY = this.stopped() ? null : this.cmd;
        return null !== QY && (0, FY.ug)(QY, 0, YY ? 1 : 0)
      }
      respawn() {
        const YY = this.sessionLive ? this.sendCmd() : null;
        return null !== YY && (QY = YY, bY = 0, (0, Sl.e)(), (0, FY.Vf)(QY, bY));
        var QY, bY
      }
      bindCustomButtonKeys(YY) {
        this.customButtons.set(YY)
      }
      pressCustomButton(YY, QY) {
        const bY = this.sessionLive ? this.sendCmd() : null;
        return null !== bY && Wv(bY, YY, QY)
      }
      padMove(YY, QY, bY, lY, HY, vY) {
        const qY = this.liveCmd();
        return null !== qY && (0, FY.rf)(qY, 0, YY, QY, bY, lY, HY, vY)
      }
      thirdPersonFor(YY) {
        const QY = this.liveCmd();
        return null !== QY && (0, FY.Bg)(QY, 0, null !== YY && void 0 !== YY ? YY : 1 / 0)
      }
      send(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== lY && Jl(lY, bY ? CY.yd : 0, YY, (0, Gb.d)(QY))
      }
      socketAttached(YY) {
        this.openSocket = YY, this.socketLeftSinceAttach = !1
      }
      socketDetached(YY) {
        this.openSocket === YY && (this.openSocket = 0)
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
      attach(YY) {
        const QY = () => YY.isStopped;
        this.stopped = QY, this.cmd = YY.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const bY = this.api.apiView;
        this.overflowGen = FY.v.eventOverflowGen(bY, 0), this.resyncOwed = 0 !== FY.v.eventOverflowMask(bY, 0), YY.setGameHost(this), YY.setEventWalker((YY => {
          this.api.walk(YY, this, QY)
        }))
      }
      watchPromptPick(YY) {
        this.promptWatch = YY, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Mv(FY.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? FY.xc.None : FY.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : FY.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === YY || YY >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, YY, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(YY) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(YY)
      }
      netEvent(YY) {
        "connection" === YY.type ? YY.phase === CY.D.Activated && YY.conn !== this.activeConn && YY.conn > this.closedThrough ? (this.endSession(), this.activeConn = YY.conn, this.endGameGrants(), this.dropGameCamera()) : YY.phase !== CY.D.Left && YY.phase !== CY.D.Closed || YY.conn !== this.activeConn ? YY.phase === CY.D.Resumed && 0 !== this.activeConn && YY.conn > this.closedThrough && (this.activeConn = YY.conn) : this.closeGame() : YY.conn === this.activeConn && 0 !== YY.conn && (YY.vB === Pv.t ? this.gunHit(YY.payload) : YY.vB === kH.gc.EditItemCraftingRecipes || YY.vB === Pv.R ? this.items.touch() : (this.serverOptions(YY), this.gameMessage(YY)));
        const QY = this.options.onNetEvent;
        QY && this.guard((() => {
          QY(YY)
        }))
      }
      serverOptions(YY) {
        const QY = this.options.serverOptions,
          bY = QY ? this.decoded(Yv, YY) : null;
        if (QY && bY) {
          this.guard((() => {
            QY.applyNewClientOptions(bY)
          }));
          const YY = bY.holdThirdPerson;
          void 0 !== YY && (this.thirdPersonWanted = YY, this.writeOwedThirdPerson())
        }
      }
      gameMessage(YY) {
        let QY = null;
        try {
          QY = function(YY) {
            if ("message" !== YY.type || YY.vB !== kH.gc.GameCodeMessage || YY.payloadKind !== CY.mc.Msgpack) return null;
            const QY = (0, Gb.b)(YY.payload);
            if (null === QY || "object" !== typeof QY || "string" !== typeof QY.messageType) throw new Error("GameCodeMessage without a messageType");
            return QY
          }(YY)
        } catch (bY) {
          this.sessionLive && this.onError(bY)
        }
        if (QY) {
          const {
            messageType: YY,
            data: bY
          } = QY;
          if ((0, wY.h)(YY)) return void this.guard((() => {
            (0, wY.e)(YY, bY)
          }));
          "freeCamPerms" === YY && this.freeCam.setGame(bY) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (QY => {
            QY.onReceivedMessageFromServer(YY, bY)
          }))
        }
      }
      decoded(YY, QY) {
        try {
          return YY(QY)
        } catch (bY) {
          return this.onError(bY), null
        }
      }
      setClientFreeCameraGrant(YY, QY) {
        this.freeCam.setClient(YY, QY), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(YY) {
        this.freeCam.setMovesFly(YY), this.writeFreeCam()
      }
      setBlockHighlight(YY) {
        this.highlight = YY, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const YY = this.thirdPersonWanted;
        YY !== this.thirdPersonHeld && this.thirdPersonFor(YY ? void 0 : 0) && (this.thirdPersonHeld = YY)
      }
      writeOwedHighlight() {
        const YY = this.liveCmd();
        if (null === YY || !this.highlightOwed) return;
        const QY = this.highlight;
        this.highlightOwed = null === QY ? !(0, FY._e)(YY, 0, Iv, Iv, 0) : !(0, FY._e)(YY, 0, QY.pos, QY.normal, 1)
      }
      localPlayerBound(YY) {
        var QY, bY;
        if (0 === this.activeConn || this.sessionLive && YY === this.boundId) return;
        const lY = this.sessionLive;
        let HY, qY, BY, VY;
        this.endSession(), lY && this.restartGameCamera();
        try {
          var yY;
          this.session = null;
          const YY = this.options.sessionInfo(this.activeConn);
          if (this.session = YY, !YY) return;
          HY = YY.gameNameWithVariation, qY = null !== (yY = (0, vY.Pb)(HY)) && void 0 !== yY ? yY : void 0, BY = (0, hY.m)(YY.lobbyName), VY = (0, hY.B)(YY.lobbyName)
        } catch (DY) {
          return void this.onError(DY)
        }
        const pY = {
          localPlayerId: String(YY)
        };
        let ZY = {},
          fY = [];
        try {
          var CY, oY;
          ZY = null !== (CY = null === (oY = this.options.gameFactory((0, vY.Wb)(HY))) || void 0 === oY ? void 0 : oY(VY, BY, qY, pY)) && void 0 !== CY ? CY : {}
        } catch (DY) {
          this.HZ(DY)
        }
        try {
          var FY, xY;
          fY = function(YY, QY) {
            return Object.values({
              ...YY,
              ...QY
            }).filter((YY => null !== YY))
          }(null === (FY = (xY = this.options).defaultPlugins) || void 0 === FY ? void 0 : FY.call(xY, VY, BY, qY, pY), ZY.plugins)
        } catch (DY) {
          this.HZ(DY)
        }
        const KY = [ZY, ...fY];
        this.owners = KY, this.tickers = KY.filter((YY => void 0 !== YY.AZ)), this.renderers = KY.filter((YY => void 0 !== YY.onAfterRender)), this.receivers = KY.filter((YY => void 0 !== YY.onReceivedMessageFromServer)), this.writeAltVeto(KY), this.writeHooks(KY), this.writePublicLobby(VY), this.writeLocalDbId(null !== (QY = null === (bY = this.session) || void 0 === bY ? void 0 : bY.playerDbId) && void 0 !== QY ? QY : null), this.boundId = YY, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(KY, (YY => {
          var QY;
          null === (QY = YY.onCreate) || void 0 === QY || QY.call(YY, this.clientApi)
        }));
        const eY = this.generation;
        setTimeout((() => {
          eY === this.generation && !0 === this.tables.getClientOption("creative") && Kv(this.tables)
        }), 0)
      }
      chunkSlot(YY, QY, bY, lY, HY, vY) {
        this.chunks.apply(YY, QY, bY, lY, HY, vY)
      }
      entityAdded(YY) {
        var QY;
        this.entityInfo.stale(YY), null === (QY = this.options.replayEntities) || void 0 === QY || QY.entityAdded(YY)
      }
      entityInfoChanged(YY) {
        var QY;
        this.entityInfo.stale(YY), null === (QY = this.options.replayEntities) || void 0 === QY || QY.entityInfoChanged(YY)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const YY = performance.now();
          this.round(this.tickers, av), (0, yv.c)(performance.now() - YY)
        }
      }
      afterWalk(YY) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const QY = this.options.replayEntities;
        QY && this.guard((() => {
          this.entityInfoWatch.want(RH, QY.wantsWatch), QY.flush(this.entityInfoWatch.on)
        }));
        const bY = this.api.apiView,
          lY = FY.v.frameMs(bY, 0);
        rv.q.frame(lY, FY.v.heading(bY, 0), FY.v.pitch(bY, 0), rv.j[YY]);
        const HY = (0, yv.i)(YY, lY);
        if (null !== HY) {
          const YY = this.renderFrame;
          this.guard((() => {
            (0, bv.b)().turnDamageIndicators(YY.cameraHeading), (0, bv.b)().turnSoundCues(YY.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(HY)
          })), this.round(this.renderers, (QY => {
            QY.onAfterRender(HY, YY)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== HY)
        } catch (qY) {
          this.HZ(qY)
        }
        this.showZoom(), this.items.flush(this.HZ), this.writePromptWatch(), this.writeCustomButtons();
        const vY = this.ticks;
        this.ticks = 0, (0, yv.e)(vY, YY, HY, this.HZ)
      }
      entityRemoved(YY) {
        this.live.despawned(YY), this.entityInfo.removed(YY)
      }
      ackEventOverflow() {
        const YY = this.api.apiView,
          QY = FY.v.eventOverflowGen(YY, 0),
          bY = QY - this.overflowGen >>> 0;
        if (0 === bY && !this.resyncOwed) return;
        this.overflowGen = QY;
        const lY = FY.v.eventOverflowMask(YY, 0),
          HY = this.cmd;
        0 === lY || null === HY || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, FY.Je)(HY, 0, lY);
        const vY = this.options.onEventOverflow;
        0 !== bY && vY && this.guard((() => {
          vY(lY, bY)
        }))
      }
      gameCall(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        if (YY === FY.mc.Director) try {
          return this.scriptedCamera.call(QY, bY, lY, HY, vY, qY)
        } catch (yY) {
          return this.HZ(yY), FY.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return YY === FY.mc.AltVeto ? FY.k.Allow : 0;
        try {
          return this.callGames(YY, QY, bY, lY, HY, vY, qY, BY)
        } catch (yY) {
          throw (0, oY.i)(yY) && (this.fault = yY), yY
        }
      }
      takeFault() {
        const YY = this.fault;
        return this.fault = void 0, YY
      }
      callGames(YY, QY, bY, lY, HY, vY, qY, BY) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: VY
        } = this.options, yY = String(this.boundId);
        switch (YY) {
          case FY.mc.AltVeto:
          case FY.mc.AltAction: {
            const BY = 0 !== qY,
              [pY, ZY, fY] = BY ? [QY, bY, lY] : [void 0, void 0, void 0],
              CY = BY ? VY.nameOfId(HY) : "Air",
              oY = Mv(vY);
            if (YY === FY.mc.AltAction) return this.first((YY => {
              var QY;
              return null === (QY = YY.onPlayerAltAction) || void 0 === QY ? void 0 : QY.call(YY, yY, pY, ZY, fY, CY, oY)
            })), 0;
            const xY = this.first((YY => {
              var QY;
              return null === (QY = YY.onPlayerAttemptAltAction) || void 0 === QY ? void 0 : QY.call(YY, yY, pY, ZY, fY, CY, oY)
            }));
            return "preventAction" === xY ? FY.k.Prevent : "preventPlacement" === xY ? FY.k.PreventPlacement : FY.k.Allow
          }
          case FY.mc.Click: {
            const YY = BY,
              pY = 0 !== (YY & FY.Z.Alt),
              ZY = 0 !== (YY & FY.Z.HasPos),
              fY = ZY ? VY.nameOfId(HY) : "Air",
              [CY, oY, xY] = ZY ? [QY, bY, lY] : [null, null, null],
              KY = Mv(vY),
              eY = 0 !== (YY & FY.Z.Up),
              DY = Mv(qY);
            if (0 === (YY & FY.Z.AttackOnly) && this.first((YY => {
                var QY, bY;
                return eY ? null === (QY = YY.onPlayerClickUp) || void 0 === QY ? void 0 : QY.call(YY, yY, pY, CY, oY, xY, fY, KY) : null === (bY = YY.onPlayerClick) || void 0 === bY ? void 0 : bY.call(YY, yY, pY, CY, oY, xY, fY, KY)
              })), !eY && !pY && null !== DY) {
              const YY = this.clientApi.getPositionView(DY),
                QY = YY ? [YY[0], YY[1], YY[2]] : [0, 0, 0];
              this.first((YY => {
                var bY;
                return null === (bY = YY.onPlayerAttackEntity) || void 0 === bY ? void 0 : bY.call(YY, yY, DY, QY)
              }))
            }
            return 0
          }
          case FY.mc.ChangeBlock: {
            const YY = VY.nameOfId(HY),
              qY = VY.nameOfId(vY);
            return this.first((HY => {
              var vY;
              return null === (vY = HY.onPlayerChangeBlock) || void 0 === vY ? void 0 : vY.call(HY, yY, QY, bY, lY, YY, qY)
            })), 0
          }
          case FY.mc.DropItem: {
            const YY = VY.nameOfId(QY);
            return this.first((QY => {
              var HY;
              return null === (HY = QY.onPlayerDropItem) || void 0 === HY ? void 0 : HY.call(QY, yY, YY, bY, lY)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${YY}`)), 0
        }
      }
      changeBlockFail(YY, QY, bY, lY, HY, vY, qY) {
        const BY = HY === FY.bd ? null : Ev.decode(this.api.eventBytes(vY, Math.min(HY, qY)));
        this.failures.push({
          bY: [YY, QY, bY],
          lY: lY,
          HY: BY
        })
      }
      changeBlockFailEnd() {
        const YY = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (QY => {
          var bY;
          null === (bY = QY.onChangeBlockFail) || void 0 === bY || bY.call(QY, YY)
        })), this.Rp("blockChangeRefused", null), this.Rp("EditBoard", {
          pos: null
        }), this.Rp("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(YY, QY, bY, lY, HY, vY) {
        YY === FY.Bc.ChestOpened ? this.items.chestOpened(bY, lY, HY) : YY !== FY.Bc.Synced && YY !== FY.Bc.ChestClosed && YY !== FY.Bc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(YY, QY, bY, lY) {
            switch (YY) {
              case FY.Bc.Synced:
                BY.n.Rp("syncedInvenFromServer");
                break;
              case FY.Bc.ChestOpened:
              case FY.Bc.ChestClosed:
                BY.n.Rp("chestToggleFromServer", YY === FY.Bc.ChestOpened, !0);
                break;
              case FY.Bc.ChestRefreshed:
                BY.n.Rp("chestRefreshedFromServer");
                break;
              case FY.Bc.EnchantingTable:
                BY.n.Rp("enchantingTable", {
                  yq: lY,
                  position: bY
                });
                break;
              case FY.Bc.HotbarRequest:
                BY.n.Rp("setSelectedInventorySlotI", QY, !0);
                break;
              case FY.Bc.Scrolled:
                BY.n.Rp("ScrollInventorySlot", QY);
                break;
              case FY.Bc.NumberKey:
                BY.n.Rp("numkeyPressed", QY + 1);
                break;
              case FY.Bc.DropRequested:
                BY.n.Rp("DropInvenItem", 0 !== QY);
                break;
              default:
                throw new oY.b(`InventoryEvent of no kind: what ${YY}`)
            }
          }(YY, QY, [bY, lY, HY], vY)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(YY, QY, bY, lY) {
        this.Rp("shotPlayer", {
          playerId: String(YY),
          damage: QY,
          wasCrit: 0 !== lY,
          distance: bY
        })
      }
      localHurt(YY, QY, bY) {
        if (0 === (bY & CY.Lb.Watched)) this.Rp("closeShopOnDamaged", null);
        else if (!(0, gY.f)()) return;
        this.guard((() => {
          BY.n.Rp("damagedByOtherPlayer", {
            xH: null,
            direction: Number.isNaN(QY) ? null : QY,
            jQ: YY
          })
        }))
      }
      attackHit(YY, QY, bY, lY, HY) {
        this.guard((() => {
          BY.n.Rp("yourAttackHit", {
            UY: lY,
            screenPos: this.renderFrame.projectDirectionToScreenPos([YY, QY, bY]),
            hitSelf: HY
          })
        }))
      }
      physicsType(YY) {
        this.localPhysicsType = YY, this.Rp("PlayerPhysicsTypeUpdate", YY)
      }
      vehicleEffect(YY, QY, bY, lY, HY) {
        this.guard((() => {
          YY === CY.Ld.UPDATE ? (0, zY.i)(QY, {
            icon: bY,
            level: lY,
            displayName: null,
            durationMs: HY
          }) : dY.c.remove(QY)
        }))
      }
      zoomChanged(YY) {
        this.zoom = YY, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Rp("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Rp("showBottomMessage", tv)
      }
      showZoom() {
        const YY = this.scriptedCamera.holdsView();
        !this.zoomUnshown || YY && this.zoomHeld || (this.zoomUnshown = !1, this.Rp("cameraZoomSet", this.zoom)), this.zoomHeld = YY
      }
      gunHit(YY) {
        this.guard((() => {
          const {
            xH: QY,
            KH: bY
          } = (0, mv.e)(Pv.t, YY);
          BY.n.Rp("damagedByOtherPlayer", {
            xH: QY,
            direction: bY
          })
        }))
      }
      uiEvent(YY, QY, bY, lY, HY, vY, qY, BY) {
        this.guard((() => {
          lv(YY, QY, [bY, lY, HY], vY, this.items, this.options.tables, (() => Ev.decode(this.api.eventBytes(qY, BY))))
        }))
      }
      writeAltVeto(YY) {
        const QY = this.cmd;
        if (!QY) return;
        let bY;
        try {
          bY = function(YY, QY) {
            const bY = new Set;
            let lY = !1;
            for (const HY of YY)
              if (HY.onPlayerAttemptAltAction) {
                if (lY = !0, !HY.altVetoBlocks) return {
                  mode: FY.oe.All,
                  roots: []
                };
                for (const YY of HY.altVetoBlocks) bY.add(QY.getMetaInfo(YY).rootId)
              } return lY ? bY.size > FY.Pc ? {
              mode: FY.oe.All,
              roots: []
            } : {
              mode: FY.oe.Filter,
              roots: [...bY]
            } : {
              mode: FY.oe.Off,
              roots: []
            }
          }(YY, this.options.tables)
        } catch (HY) {
          this.onError(HY), bY = {
            mode: FY.oe.All,
            roots: []
          }
        }
        if (bY.mode === FY.oe.Off && !this.vetoSet) return;
        const lY = new Uint8Array(new Uint32Array(bY.roots).buffer);
        (0, FY.bg)(QY, 0, bY.mode, bY.roots.length, lY) ? this.vetoSet = bY.mode !== FY.oe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(YY) {
        const QY = this.cmd;
        if (!QY) return;
        const bY = function(YY) {
          let QY = 0;
          for (const bY of YY) bY.onPlayerAltAction && (QY |= 1 << FY.mc.AltAction), (bY.onPlayerClick || bY.onPlayerClickUp || bY.onPlayerAttackEntity) && (QY |= 1 << FY.mc.Click), bY.onPlayerChangeBlock && (QY |= 1 << FY.mc.ChangeBlock), bY.onPlayerDropItem && (QY |= 1 << FY.mc.DropItem);
          return QY
        }(YY);
        (0 !== bY || this.hooksSet) && ((0, FY.ng)(QY, 0, bY) ? this.hooksSet = 0 !== bY : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const YY = this.cmd;
        YY && !this.stopped() && this.customButtons.write(YY)
      }
      writePromptWatch() {
        const YY = this.cmd,
          QY = this.promptWatch;
        QY !== this.promptWatchSent && YY && !this.stopped() && (0, FY.Hg)(YY, 0, sv[QY]) && (this.promptWatchSent = QY)
      }
      writePublicLobby(YY) {
        const QY = this.cmd;
        QY && YY !== this.writtenPublicLobby && ((0, FY.vg)(QY, 0, YY ? 1 : 0) ? this.writtenPublicLobby = YY : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(YY) {
        const QY = this.cmd;
        QY && ((0, FY.qg)(QY, 0, null === YY ? 0 : 1, null === YY ? Nv : Uv.encode(YY)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(YY) {
        const QY = this.generation;
        for (const lY of this.owners) {
          if (QY !== this.generation) break;
          try {
            const QY = YY(lY);
            if (void 0 !== QY) return QY
          } catch (bY) {
            this.HZ(bY)
          }
        }
      }
      Rp(YY, QY) {
        this.guard((() => {
          BY.n.Rp(YY, QY)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (YY) {
          this.HZ(YY)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (YY) {
          this.HZ(YY)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = cY.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const YY = this.owners;
        let QY;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (lY) {
          QY = lY
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (lY) {
          QY ??= lY
        }
        this.round(YY, Xv, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (lY) {
          QY ??= lY
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (lY) {
          QY ??= lY
        }
        const bY = this.options.onSessionEnd;
        if (bY) try {
          bY()
        } catch (lY) {
          this.onError(lY)
        }
        void 0 !== QY && this.HZ(QY)
      }
      round(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = this.generation;
        for (const vY of YY) {
          if (lY !== this.generation) break;
          try {
            QY(vY)
          } catch (HY) {
            bY ? this.onError(HY) : this.HZ(HY)
          }
        }
      }
      guard(YY) {
        try {
          YY()
        } catch (QY) {
          this.HZ(QY)
        }
      }
    }

    function Mv(YY) {
      return YY === FY.fd ? null : String(YY)
    }

    function av(YY) {
      YY.AZ(CY.Gd)
    }

    function Xv(YY) {
      var QY;
      null === (QY = YY.onClose) || void 0 === QY || QY.call(YY)
    }

    function Tv(YY, QY) {
      YY.watch((() => {
        const bY = function(YY) {
          const QY = [],
            bY = Math.min(pv, YY.length);
          for (let HY = 0; HY < bY; HY++) {
            var lY;
            const bY = null === (lY = YY.slot(HY)) || void 0 === lY ? void 0 : lY.typeObj,
              vY = bY ? (0, Vv.gunTypeOf)(bY.id) : void 0;
            void 0 !== vY && QY.push(Cl[vY])
          }
          return QY
        }(YY);
        bY.length > 0 && (QY.preload(bY.flatMap((YY => wl(YY)))), QY.preload(wl(ol)))
      }))
    }
    const Rv = "lavaEnter",
      Sv = "lavaExit",
      Jv = [Rv, Sv];
    const kv = [...Jv, ...Gl.j];
    var Yq = bY(37822),
      Qq = bY(7544),
      bq = bY(12515),
      lq = bY(37855);

    function Hq(YY) {
      const QY = (0, Yq.countDecodesAs)(new Qq.Howl({
          src: [...(0, bq.s)(YY).src],
          pool: 15,
          preload: !1
        }), "sound"),
        bY = QY.load.bind(QY);
      return QY.load = () => (QY._preload = !0, (0, lq.e)(YY), bY()), QY
    }

    function vq(YY, QY, bY) {
      const lY = YY.listener;
      if (lY.positionX) qq(lY.positionX, QY, bY, 0), qq(lY.positionY, QY, bY, 1), qq(lY.positionZ, QY, bY, 2), qq(lY.forwardX, QY, bY, 3), qq(lY.forwardY, QY, bY, 4), qq(lY.forwardZ, QY, bY, 5), qq(lY.upX, QY, bY, 6), qq(lY.upY, QY, bY, 7), qq(lY.upZ, QY, bY, 8);
      else {
        let YY = !1;
        for (let lY = 0; lY < 9; lY++) YY ||= QY[lY] !== bY[lY];
        YY && (lY.setPosition(QY[0], QY[1], QY[2]), lY.setOrientation(QY[3], QY[4], QY[5], QY[6], QY[7], QY[8]), bY.set(QY))
      }
    }

    function qq(YY, QY, bY, lY) {
      QY[lY] !== bY[lY] && (YY.value = QY[lY], bY[lY] = QY[lY])
    }
    class Bq {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(YY) {
        this.pose.set(YY);
        const QY = Qq.Howler.ctx;
        return !!QY && (QY !== this.watchedCtx && (this.watchedCtx = QY, this.written.fill(Number.NaN), QY.addEventListener("statechange", (() => {
          "running" === QY.state && vq(QY, this.pose, this.written)
        }))), "running" === QY.state && vq(QY, YY, this.written), !0)
      }
      muffle(YY) {
        (0, Vl.g)(YY)
      }
      muffleSound(YY, QY, bY) {
        (0, Bl.c)(YY, QY, bY)
      }
    }
    var Vq = bY(41558);
    class yq {
      constructor(YY) {
        this.screen = YY, this.hidesHud = !1
      }
      show(YY, QY) {
        this.screen.setFade(YY.colour, YY.alpha), this.screen.setLetterbox(!0 === QY.letterbox, YY.alpha < 1), this.setHudHidden(!0 === QY.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(YY) {
        this.hidesHud !== YY && (this.hidesHud = YY, Rb.d.set({
          isUiHiddenByCamera: YY
        }))
      }
    }
    let pq = null,
      Zq = null;

    function fq() {
      return null === pq && (pq = document.createElement("div"), pq.className = "WasmCameraLayer", pq.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(pq)), pq
    }

    function Cq() {
      return Zq ??= new yq(new Vq.g(fq)), Zq
    }

    function oq() {
      var YY;
      null === (YY = Zq) || void 0 === YY || YY.clear(), Fq(null)
    }

    function Fq(YY) {
      Rb.d.get("scriptedCameraFacing") !== YY && Rb.d.set({
        scriptedCameraFacing: YY
      })
    }
    var xq = bY(12684),
      Kq = bY(12597),
      eq = bY(43208),
      Dq = bY(43515),
      Gq = bY(5916);
    const Aq = Object.entries(FY.ic).reduce(((YY, QY) => {
      let [bY, lY] = QY;
      return YY[lY] = bY, YY
    }), []);

    function Lq(YY, QY) {
      var bY;
      return 0 !== ((null !== (bY = YY.itemFlags[QY]) && void 0 !== bY ? bY : 0) & FY.Dc.Stackable)
    }
    const mq = /^(0|[1-9][0-9]*)$/,
      Pq = {
        displayName: (YY, QY) => (0, Vv.displayNameOf)(QY),
        description: (YY, QY) => (0, Vv.descriptionOf)(QY),
        type: (YY, QY) => (0, Vv.itemTypeOf)(QY),
        clipSize: (YY, QY) => (0, Vv.clipSizeOf)(QY),
        armourReduction: (YY, QY) => (0, Vv.armourReductionOf)(QY),
        dashImpulse: (YY, QY) => (0, Vv.dashImpulseOf)(QY),
        scopeType: (YY, QY) => (0, Vv.scopeTypeOf)(QY),
        stackable: Lq,
        harvestType: (YY, QY) => Aq[YY.blockHarvestTypes[QY]],
        harvestLevel: (YY, QY) => {
          const bY = YY.blockHarvestLevels[QY];
          return bY === FY.Ic ? void 0 : bY
        },
        harvests: (YY, QY) => {
          var bY;
          const lY = null !== (bY = YY.itemHarvests[QY]) && void 0 !== bY ? bY : 0;
          return 0 !== lY ? Aq[lY] : void 0 === (0, Vv.harvestsNullLevelOf)(QY) ? void 0 : null
        },
        level: (YY, QY) => {
          var bY, lY;
          const HY = null !== (bY = YY.itemLevels[QY]) && void 0 !== bY ? bY : FY.Ic;
          return HY !== FY.Ic ? HY : null !== (lY = (0, Vv.harvestsNullLevelOf)(QY)) && void 0 !== lY ? lY : void 0
        }
      };

    function rq(YY, QY, bY) {
      return cq(new Uint8Array(Math.floor(YY.length / QY)), YY, QY, bY)
    }

    function jq(YY, QY, bY) {
      return cq(new Uint16Array(Math.floor(YY.length / QY)), YY, QY, bY)
    }

    function cq(YY, QY, bY, lY) {
      const HY = new DataView(QY.buffer, QY.byteOffset, QY.byteLength);
      for (let vY = 0; vY < YY.length; vY++) YY[vY] = lY(HY, vY * bY);
      return YY
    }
    class hq {
      constructor(YY, QY) {
        this.options = QY, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = YY => {
          const QY = this.idOf(YY);
          if (void 0 === QY) throw new Error(`No item is named ${YY}, an item's root`);
          return QY
        };
        const bY = QY => {
            const bY = QY();
            return new Uint8Array(YY.memory().buffer, YY.scratch(), bY).slice()
          },
          lY = (new TextDecoder).decode(bY((() => YY.queries.itemNames()))).split("\n"),
          HY = bY((() => YY.queries.blockProps())),
          vY = bY((() => YY.queries.itemProps()));
        this.props = {
          blockFlags: rq(HY, FY.D.BYTES, FY.D.flags),
          blockHarvestTypes: rq(HY, FY.D.BYTES, FY.D.harvestType),
          blockHarvestLevels: rq(HY, FY.D.BYTES, FY.D.harvestLevel),
          blockAttachedTops: jq(HY, FY.D.BYTES, FY.D.attachedTop),
          itemFlags: rq(vY, FY.Hc.BYTES, FY.Hc.flags),
          itemHarvests: rq(vY, FY.Hc.BYTES, FY.Hc.harvests),
          itemLevels: rq(vY, FY.Hc.BYTES, FY.Hc.level)
        }, (0, Gq.j)(Object.freeze(lY)), (0, Dq.h)()
      }
      idOf(YY) {
        if ("number" === typeof YY) return void 0 === (0, Gq.g)(YY) ? void 0 : YY;
        const QY = (0, Gq.c)(YY);
        return void 0 === QY && mq.test(YY) ? void 0 === (0, Gq.g)(+YY) ? void 0 : +YY : QY
      }
      getMetaInfo(YY) {
        if (!YY || YY === xq.d) return xq.e;
        const QY = this.idOf(YY);
        if (void 0 === QY) throw new Error(`Item ${YY} not found in registry`);
        return this.metaOf(QY)
      }
      blockRootId(YY) {
        return 0 !== YY && void 0 !== (0, Gq.g)(YY) ? this.metaOf(YY).rootId : YY
      }
      metaOf(YY) {
        return this.metas[YY] ??= (0, Kq.l)((0, Gq.g)(YY), YY, this.rootIdOf, (0, Vv.rootMetaDescOf)(YY))
      }
      getItemId(YY) {
        if (!YY || YY === xq.d) return 0;
        const QY = this.idOf(YY);
        if (void 0 === QY) throw new Error(`Invalid block name. You sent ${YY}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return QY
      }
      getItemName(YY) {
        if (!YY || YY === xq.d) return xq.d;
        const QY = this.idOf(YY);
        if (void 0 === QY) throw new Error(`Item ${YY} not found in registry`);
        return (0, Gq.g)(QY)
      }
      blockNameToBlockId(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (YY === xq.d) return 0;
        let bY = this.idOf(YY);
        if (void 0 === bY || !this.isBlockId(bY)) {
          const QY = YY.indexOf("|"),
            lY = QY > 0 ? (0, Gq.c)(YY.slice(0, QY)) : void 0;
          bY = void 0 !== lY && this.isBlockId(lY) && (0, Vv.rootMetaDescOf)(lY) === YY ? lY : void 0
        }
        if (void 0 !== bY) return bY;
        if (!QY) throw new Error(`Invalid block name. You sent ${YY}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(YY) {
        return YY > 0 && YY < this.props.blockFlags.length
      }
      nameOfId(YY) {
        return 0 !== YY && (0, Gq.g)(YY) || xq.d
      }
      itemType(YY) {
        const QY = YY ? this.idOf(YY) : void 0;
        if (!QY) return null;
        let bY = this.types.get(QY);
        return void 0 === bY && (bY = Object.freeze({
          id: QY,
          name: (0, Gq.g)(QY),
          meta: this.getMetaInfo(QY),
          stackable: Lq(this.props, QY),
          type: (0, Vv.itemTypeNameOf)(QY),
          clipSize: (0, Vv.clipSizeOf)(QY),
          scopeType: (0, Vv.scopeTypeOf)(QY),
          showsAimingUi: (0, Vv.showsAimingUi)(QY)
        }), this.types.set(QY, bY)), bY
      }
      getItemStat(YY, QY) {
        if (eq.c.has(QY)) {
          const bY = "minChargeStateToUse" === QY ? this.getMetaInfo(YY).rootName : this.getItemName(YY),
            lY = this.options.get((0, eq.d)(bY, QY));
          if (null !== lY && void 0 !== lY) return lY
        }
        return this.defaultStat(YY, QY, this.statOf(QY))
      }
      getDisplayName(YY) {
        return this.getItemStat(YY, "displayName")
      }
      getDefaultItemStat(YY, QY) {
        return this.defaultStat(YY, QY, this.statOf(QY))
      }
      statOf(YY) {
        const QY = Pq[YY];
        return void 0 === QY && function(YY, QY) {
          throw new Error(`ClientApi.${YY} is not available yet in the wasm client (${QY})`)
        }(`getItemStat("${YY}")`, `a table of the stat: the wasm client answers ${Object.keys(Pq).join(", ")}`), QY
      }
      defaultStat(YY, QY, bY) {
        const lY = this.idOf(YY),
          HY = void 0 === lY ? void 0 : bY(this.props, lY);
        return null !== HY && void 0 !== HY || "displayName" !== QY ? HY : this.getItemName(YY)
      }
      getClientOption(YY) {
        return this.options.get(YY)
      }
      getGunStats(YY) {
        return this.getClientOption(`${YY}GunStats`)
      }
      watchClientOption(YY, QY) {
        return this.options.subscribe(YY, QY)
      }
      isSolidBlockId(YY) {
        var QY;
        return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.Solid)
      }
      isStackableId(YY) {
        return Lq(this.props, YY)
      }
      isFluidBlockId(YY) {
        var QY;
        return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.Fluid)
      }
      canPlaceOverBlockId(YY) {
        var QY;
        return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.PlaceOver)
      }
      attachedTopOf(YY) {
        var QY;
        return null !== (QY = this.props.blockAttachedTops[YY]) && void 0 !== QY ? QY : 0
      }
      isDroplessBlockId(YY) {
        return (0, Vv.dropsNothing)(YY)
      }
    }

    function wq(YY, QY) {
      const bY = new Map;
      return (lY, HY) => {
        const vY = QY.idOf(lY),
          qY = void 0 === vY ? null : (lY => {
            let HY = bY.get(lY);
            if (void 0 === HY) {
              const vY = YY.queries.salvageRecipe(lY),
                qY = new DataView(YY.memory().buffer, YY.scratch(), vY),
                BY = [];
              for (let YY = 0; YY + FY.de.BYTES <= vY; YY += FY.de.BYTES) BY.push(Object.freeze({
                item: QY.nameOfId(FY.de.item(qY, YY)),
                amt: FY.de.amount(qY, YY)
              }));
              HY = 0 === BY.length ? null : Object.freeze(BY), bY.set(lY, HY)
            }
            return HY
          })(vY);
        if (null === qY || void 0 === HY) return qY;
        const BY = HY <= 0 ? 1 : HY;
        return qY.map((YY => {
          let {
            item: QY,
            amt: bY
          } = YY;
          return {
            item: QY,
            amt: bY * BY
          }
        }))
      }
    }
    var dq = bY(41085),
      gq = bY(38313),
      zq = bY(38686),
      iq = bY(12191),
      uq = bY(41476),
      Oq = bY(42157),
      Wq = bY(54395);
    const tq = -1,
      Eq = new Uint8Array(0),
      Uq = new TextEncoder;

    function Nq(YY) {
      if (null === YY) return null;
      const QY = Uq.encode(YY);
      return QY.byteLength < CY.Kc ? QY : QY.subarray(0, CY.Kc - 1)
    }
    class Iq {
      constructor(YY) {
        this.deps = YY, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = tq, this.keyframesSettled = !1, this.reloadFrom = tq
      }
      reloadKeyframes() {
        var YY, QY;
        this.keyframesVersion = tq, this.reloadFrom = null !== (YY = null === (QY = this.view()) || void 0 === QY ? void 0 : QY.version) && void 0 !== YY ? YY : tq
      }
      setPlayback(YY) {
        const QY = 1 === this.deps.core.LQY(YY);
        return QY && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = tq, this.reloadFrom = tq), QY
      }
      async open(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const lY = await this.deps.replay.open(YY, QY, bY);
        return "opening" === lY && (this.reloadKeyframes(), this.deps.recorder.prefetch()), lY
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(YY)), QY)
      }
      setSpeed(YY) {
        this.deps.replay.setSpeed(YY)
      }
      setCameraMode(YY) {
        this.deps.replay.setCameraMode(Wq.b.indexOf(YY))
      }
      view() {
        var YY;
        const QY = FY.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === QY) return this.lastView = null, null;
        const bY = new DataView(this.deps.buffer(), QY, FY.Vd.BYTES),
          lY = FY.Vd.version(bY, 0),
          HY = this.lastView;
        if (null !== HY && HY.version === lY) return HY;
        const vY = FY.Vd.markIn(bY, 0),
          qY = {
            version: lY,
            state: FY.Vd.state(bY, 0),
            cameraMode: null !== (YY = Wq.b[FY.Vd.cameraMode(bY, 0)]) && void 0 !== YY ? YY : "recording",
            AZ: FY.Vd.AZ(bY, 0),
            totalTicks: FY.Vd.totalTicks(bY, 0),
            speed: FY.Vd.speed(bY, 0),
            mark: vY === FY.Rd ? null : {
              inTick: vY,
              outTick: FY.Vd.markOut(bY, 0)
            },
            editVersion: FY.Vd.editVersion(bY, 0)
          };
        return this.lastView = qY, qY
      }
      keyframes() {
        const YY = this.view();
        if (null === YY) return [];
        YY.version !== this.reloadFrom && (this.reloadFrom = tq);
        const QY = this.reloadFrom === tq && YY.state !== CY.qd.Cropping && YY.state !== CY.qd.None,
          bY = QY ? YY.editVersion : YY.version;
        if (bY === this.keyframesVersion && QY === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: lY
        } = this.deps, HY = lY.qQY(), vY = lY.uf(), qY = [];
        if (0 !== vY && HY > 0) {
          const YY = new DataView(this.deps.buffer(), vY, HY * CY.vc);
          for (let QY = 0; QY < HY; QY++) {
            const bY = QY * CY.vc,
              lY = QY => YY.getFloat64(bY + QY, !0);
            qY.push({
              AZ: YY.getUint32(bY + CY.Ic, !0),
              position: [lY(CY.Ec), lY(CY.Ec + 8), lY(CY.Ec + 16)],
              direction: [lY(CY.xc), lY(CY.xc + 8), lY(CY.xc + 16)],
              easing: [lY(CY.Bc), lY(CY.Bc + 8), lY(CY.Bc + 16), lY(CY.Bc + 24)]
            })
          }
        }
        return this.keyframesVersion = bY, this.keyframesSettled = QY, this.lastKeyframes = qY, qY
      }
      addKeyframe() {
        const YY = this.deps.apiView(),
          QY = [FY.v.eye(YY, 0, 0), FY.v.eye(YY, 0, 1), FY.v.eye(YY, 0, 2)];
        return this.deps.replay.addKeyframe(QY, function(YY, QY) {
          const bY = Math.cos(QY);
          return [bY * Math.sin(YY), -Math.sin(QY), bY * Math.cos(YY)]
        }(FY.v.heading(YY, 0), FY.v.pitch(YY, 0)))
      }
      setKeyframe(YY) {
        return this.deps.replay.setKeyframe(YY.AZ, Float64Array.from([...YY.position, ...YY.direction, ...YY.easing]))
      }
      moveKeyframe(YY, QY) {
        return this.deps.replay.moveKeyframe(YY, QY)
      }
      deleteKeyframes(YY, QY) {
        return this.deps.replay.deleteKeyframes(YY, QY)
      }
      setMark(YY) {
        var QY, bY;
        return this.deps.replay.setMark(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.inTick) && void 0 !== QY ? QY : -1, null !== (bY = null === YY || void 0 === YY ? void 0 : YY.outTick) && void 0 !== bY ? bY : -1)
      }
      crop(YY, QY) {
        const bY = this.deps.replay.crop(YY, QY);
        return bY && this.reloadKeyframes(), bY
      }
      save(YY) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(YY)
      }
      recorderControl(YY) {
        this.deps.recorder.control(YY)
      }
      recorderPrefs(YY, QY) {
        this.deps.recorder.prefs(YY, QY)
      }
      recorderOption(YY, QY) {
        const bY = this.deps.cmd();
        return null !== bY && (0, FY.Of)(bY, 0, YY, null === QY ? Eq : Uq.encode(QY))
      }
      recordFlyingText(YY, QY, bY, lY) {
        const HY = this.deps.cmd(),
          vY = Math.max(0, Math.min(4294967295, Math.round(lY)));
        return null !== HY && (0, FY.Lf)(HY, 0, QY, bY, vY, Uq.encode(YY))
      }
      recordPlayerKilled(YY, QY, bY, lY) {
        const HY = this.deps.cmd();
        return null !== HY && (0, FY.Rf)(HY, 0, YY, QY, Math.max(0, bY), Uq.encode(lY))
      }
      recordKillfeed(YY, QY, bY) {
        var lY, HY;
        const vY = this.deps.cmd(),
          qY = function(YY) {
            const QY = YY.reduce(((YY, QY) => {
                var bY;
                return YY + kH.Cb + (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.byteLength) && void 0 !== bY ? bY : 0)
              }), 0),
              bY = new Uint8Array(QY),
              lY = new DataView(bY.buffer);
            let HY = 0;
            for (const qY of YY) {
              var vY;
              lY.setUint16(HY, null !== (vY = null === qY || void 0 === qY ? void 0 : qY.byteLength) && void 0 !== vY ? vY : CY.Kc, !0), HY += kH.Cb, null !== qY && (bY.set(qY, HY), HY += qY.byteLength)
            }
            return bY
          }([Nq(YY.name), Nq(YY.colour), Nq(QY.name), Nq(QY.colour), Nq(bY)]);
        return null !== vY && (0, FY.Mf)(vY, 0, null !== (lY = YY.id) && void 0 !== lY ? lY : FY.gd, null !== (HY = QY.id) && void 0 !== HY ? HY : FY.gd, qY)
      }
      recorderSession(YY, QY) {
        this.deps.recorder.session({
          session: QY,
          lobbyType: YY.lobbyType,
          game: YY.gameNameWithVariation,
          lobby: YY.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.bQY()
      }
      filePartDone(YY, QY) {
        this.deps.recorder.filePartDone(YY, QY)
      }
      fileDone(YY) {
        this.deps.recorder.fileDone(YY)
      }
    }
    const sq = -2147483648;
    class nq {
      constructor(YY) {
        var QY;
        this.deps = YY, this.state = Bv.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (QY = YY.now) && void 0 !== QY ? QY : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var YY, QY, bY;
        return null === (YY = null === (QY = (bY = this.deps).live) || void 0 === QY ? void 0 : QY.call(bY)) || void 0 === YY || YY
      }
      activated(YY) {
        var QY, bY;
        this.live && (this.viewerShown(!0 === (null === (QY = (bY = this.deps).viewerOpen) || void 0 === QY ? void 0 : QY.call(bY))), this.deps.client.recorderSession(YY, (0, Wq.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var YY, QY;
        this.live && (this.state.recording || !0 !== (null === (YY = (QY = this.deps).viewerOpen) || void 0 === YY ? void 0 : YY.call(QY))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(CY.Zc.ToggleRecording)) : this.deps.notify(iq.e.appCantSave) : this.deps.notify(iq.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(CY.Zc.SaveClip) : this.deps.notify(iq.e.appCantSave) : this.deps.notify(iq.e.clippingNotOn)
      }
      viewerShown(YY) {
        this.live && this.deps.client.recorderControl(YY ? CY.Zc.ViewerOpened : CY.Zc.ViewerClosed)
      }
      setPrefs(YY, QY) {
        if (this.live) {
          const bY = YY && this.deps.canDownload();
          bY && this.releaseOptions(), this.deps.client.recorderPrefs(bY, QY)
        }
      }
      setAllOptions(YY) {
        var QY;
        this.live && (null === (QY = this.heldOptions) || void 0 === QY || QY.clear(), YY.forEach(((YY, QY) => {
          this.sendOption(QY, YY)
        })))
      }
      setOption(YY, QY) {
        this.live && (this.heldOptions ? this.heldOptions.set(YY, QY) : this.sendOption(YY, QY))
      }
      releaseOptions() {
        const YY = this.heldOptions;
        if (YY) {
          this.heldOptions = null;
          for (const [QY, bY] of YY) this.sendOption(QY, bY)
        }
      }
      sendOption(YY, QY) {
        var bY;
        this.deps.client.recorderOption(YY, void 0 === QY || null === QY ? null : null !== (bY = JSON.stringify(QY)) && void 0 !== bY ? bY : null)
      }
      recordFlyingText(YY, QY, bY, lY) {
        this.live && this.deps.client.recordFlyingText(YY, QY, bY, lY)
      }
      recordPlayerKilled(YY, QY, bY, lY) {
        this.live && this.deps.client.recordPlayerKilled(YY, QY, bY, lY)
      }
      recordKillfeed(YY, QY, bY) {
        this.live && this.deps.client.recordKillfeed(YY, QY, bY)
      }
      AZ() {
        let YY = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, YY = {
            ...YY,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const QY = Math.floor((this.now() - this.recordingSince) / 1e3);
          QY !== YY.seconds && (YY = {
            ...YY,
            seconds: QY
          })
        }
        this.set(YY)
      }
      onEvent(YY) {
        var QY, bY;
        const {
          notify: lY
        } = this.deps, HY = iq.e;
        switch (YY.what) {
          case CY.Wc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), lY(HY.recordingStarted);
            break;
          case CY.Wc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && lY(HY.recordingStopped), this.saveState(CY.hd.Recording, "saving");
            break;
          case CY.Wc.RecordingDiscarded:
            this.stopRecording(), lY(HY.recordingDiscarded);
            break;
          case CY.Wc.RecordingTurnedOff:
            this.stopRecording(), lY(HY.recordingTurnedOff);
            break;
          case CY.Wc.LimitReached:
            this.deps.canDownload() && lY(HY.limitReached);
            break;
          case CY.Wc.ClipSaved:
            this.saveState(CY.hd.Clip, "saving");
            break;
          case CY.Wc.ClipEmpty:
            lY(HY.clipEmpty);
            break;
          case CY.Wc.ClippingNotOn:
            lY(HY.clippingNotOn);
            break;
          case CY.Wc.Disallowed:
            lY(HY.disallowed);
            break;
          case CY.Wc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case CY.Wc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case CY.Wc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case CY.Wc.SaveBusy:
            null === (QY = (bY = this.deps).onSaveState) || void 0 === QY || QY.call(bY, YY.kind, "busy"), lY(HY.saveBusy);
            break;
          case CY.Wc.CloseViewerFirst:
            lY(HY.closeViewerFirst)
        }
      }
      fileReady(YY, QY) {
        if (!this.deps.canDownload()) return this.saveState(YY, "failed"), void this.deps.notify(iq.e.appCantSave);
        this.deps.download(QY), this.saveState(YY, "done"), this.deps.notify(YY === CY.hd.Clip ? iq.e.clipSaved : iq.e.recordingSaved)
      }
      failed(YY) {
        this.saveState(YY, "failed"), this.deps.notify(YY === CY.hd.Clip ? iq.e.clipFailed : iq.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Bv.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(YY, QY) {
        var bY, lY;
        null === (bY = (lY = this.deps).onSaveState) || void 0 === bY || bY.call(lY, YY, QY)
      }
      set(YY) {
        YY !== this.state && (this.state = YY, this.deps.onState(YY))
      }
    }
    const Mq = new TextDecoder;

    function aq(YY, QY, bY, lY) {
      const HY = [];
      for (let vY = 0; vY < lY; vY++) {
        if (QY + kH.Cb > bY) return null;
        const lY = YY.getUint16(QY, !0);
        if (QY += kH.Cb, lY !== CY.Kc) {
          if (QY + lY > bY) return null;
          HY.push(Mq.decode(new Uint8Array(YY.buffer, YY.byteOffset + QY, lY))), QY += lY
        } else HY.push(null)
      }
      return QY === bY ? HY : null
    }

    function Xq(YY, QY) {
      let bY = new DataView(new ArrayBuffer(0)),
        lY = !0;
      const HY = {
        replayFailed: (QY, bY, lY) => {
          YY.replayFailed({
            reason: QY,
            code: bY,
            version: lY
          })
        },
        replayOption: (QY, HY, vY, qY) => {
          const BY = function(YY, QY, bY, lY) {
            switch (QY) {
              case CY.id.Cleared:
                return 0 === lY ? null : void 0;
              case CY.id.Text:
                return Mq.decode(new Uint8Array(YY.buffer, YY.byteOffset + bY, lY));
              case CY.id.Int:
                return lY === Int32Array.BYTES_PER_ELEMENT ? YY.getInt32(bY, !0) : void 0;
              case CY.id.Double:
                return lY === Float64Array.BYTES_PER_ELEMENT ? YY.getFloat64(bY, !0) : void 0;
              default:
                return
            }
          }(bY, HY, vY, qY);
          void 0 !== BY ? YY.replayOption({
            key: QY,
            value: BY
          }) : lY = !1
        },
        replayUiEvent: (QY, HY, vY, qY, BY, VY) => {
          const yY = function(YY, QY, bY, lY, HY, vY, qY) {
            const BY = vY + qY;
            switch (QY) {
              case CY.md.FlyingText: {
                const qY = aq(YY, vY, BY, 1);
                return null !== qY && null !== qY[0] ? {
                  what: QY,
                  gY: bY,
                  dY: lY,
                  angle: HY,
                  contentJson: qY[0]
                } : null
              }
              case CY.md.PlayerKilled: {
                const lY = aq(YY, vY, BY, 3);
                return lY ? {
                  what: QY,
                  killstreak: bY,
                  dead: lY[0],
                  killer: lY[1],
                  withItem: lY[2]
                } : null
              }
              case CY.md.Killfeed: {
                const bY = aq(YY, vY, BY, 7);
                return bY ? {
                  what: QY,
                  killerId: bY[0],
                  killerName: bY[1],
                  killerColour: bY[2],
                  victimId: bY[3],
                  victimName: bY[4],
                  victimColour: bY[5],
                  withItem: bY[6]
                } : null
              }
              default:
                return null
            }
          }(bY, QY, HY, vY, qY, BY, VY);
          null !== yY ? YY.replayUiEvent(yY) : lY = !1
        },
        replayFilePart: (bY, HY, vY, qY) => {
          const BY = QY();
          vY + qY > BY.byteLength ? lY = !1 : YY.filePart(bY, HY, new Uint8Array(BY, vY, qY).slice())
        },
        replayFileReady: (QY, bY, lY, HY) => {
          YY.fileReady({
            save: QY,
            kind: bY,
            parts: lY,
            bytes: HY
          })
        },
        recorderEvent: (QY, bY, lY) => {
          YY.recorderEvent({
            what: QY,
            kind: bY,
            save: lY
          })
        },
        replayOpened: (QY, lY, HY) => {
          YY.replayOpened(Mq.decode(new Uint8Array(bY.buffer, bY.byteOffset + lY, HY)))
        }
      };
      return (YY, QY, vY, qY) => !(YY < CY.Q.ReplayFailed || YY > CY.Q.RecorderEvent) && (bY = QY, lY = !0, (0, FY.qe)(YY, QY, vY, qY, HY) && lY)
    }

    function Tq(YY) {
      let QY = null;
      const bY = Xq(YY, (() => {
        if (null === QY) throw new Error("a recorder event read outside recorderEventReader's call");
        return QY.buffer
      }));
      return (YY, lY) => {
        QY = lY;
        try {
          ! function(YY, QY) {
            const bY = YY.slice(),
              lY = new DataView(bY.buffer);
            for (let HY = 0; HY < bY.byteLength;) {
              if (HY + CY.P > bY.byteLength) throw new Error(`the recorder module's events end mid-head at ${HY}`);
              const YY = lY.getUint32(HY, !0),
                vY = 65535 & YY,
                qY = YY >>> 16,
                BY = HY + CY.P;
              if (BY + qY > bY.byteLength || !QY(vY, lY, BY, qY)) throw new Error(`the recorder module wrote a malformed event ${vY} (${qY} bytes) at ${HY}`);
              HY = BY + (0, CY.Be)(qY)
            }
          }(YY, bY)
        } finally {
          QY = null
        }
      }
    }
    class Rq {
      constructor(YY, QY) {
        this.acks = YY, this.handlers = QY, this.parts = new Map
      }
      onPart(YY, QY, bY) {
        let lY = this.parts.get(YY);
        lY || (lY = [], this.parts.set(YY, lY)), lY[QY] = bY, this.acks.filePartDone(YY, QY)
      }
      onReady(YY) {
        var QY;
        const bY = null !== (QY = this.parts.get(YY.save)) && void 0 !== QY ? QY : [];
        this.parts.delete(YY.save);
        const lY = function(YY, QY, bY) {
          if (YY.length !== QY) return null;
          let lY = 0;
          for (let qY = 0; qY < QY; qY++) {
            if (void 0 === YY[qY]) return null;
            lY += YY[qY].byteLength
          }
          if (lY !== bY) return null;
          if (1 === QY) return YY[0];
          const HY = new Uint8Array(bY);
          let vY = 0;
          for (const qY of YY) HY.set(qY, vY), vY += qY.byteLength;
          return HY
        }(bY, YY.parts, YY.bytes);
        this.acks.fileDone(YY.save), null === lY ? this.handlers.fileIncomplete(YY.save, YY.kind) : this.handlers.fileReady(YY.save, YY.kind, lY)
      }
      onDiscarded(YY) {
        this.parts.delete(YY)
      }
    }

    function Sq() {
      return bY.e(83).then((() => bY(65434)))
    }
    class Jq {
      constructor(YY) {
        var QY;
        this.deps = YY, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: bY
        } = YY;
        this.recorder = new nq({
          client: bY,
          live: () => {
            var YY;
            return !0 !== (null === (YY = this.viewer) || void 0 === YY ? void 0 : YY.inPlayback)
          },
          viewerOpen: YY.viewerOpen,
          notify: YY.notify,
          download: QY => {
            var bY;
            null === (bY = YY.download) || void 0 === bY || bY.call(YY, QY)
          },
          canDownload: null !== (QY = YY.canDownload) && void 0 !== QY ? QY : () => !0,
          onState: YY.onRecorderState,
          onSaveState: YY.onSaveState
        }), this.parts = new Rq(bY, {
          fileReady: (YY, QY, bY) => {
            var lY;
            QY === CY.hd.Edited ? null === (lY = this.viewer) || void 0 === lY || lY.saveDone(bY) : this.recorder.fileReady(QY, bY)
          },
          fileIncomplete: (YY, QY) => {
            this.saveFailed(QY)
          }
        });
        const lY = {
          replayFailed: YY => {
            var QY;
            null === (QY = this.viewer) || void 0 === QY || QY.onFailed(YY)
          },
          replayOption: QY => {
            var bY;
            null === (bY = YY.onReplayOption) || void 0 === bY || bY.call(YY, QY)
          },
          replayUiEvent: QY => {
            var bY;
            null === (bY = YY.onReplayUiEvent) || void 0 === bY || bY.call(YY, QY)
          },
          filePart: (YY, QY, bY) => {
            this.parts.onPart(YY, QY, bY)
          },
          fileReady: YY => {
            this.parts.onReady(YY)
          },
          replayOpened: QY => {
            var bY;
            null === (bY = YY.onReplayOpened) || void 0 === bY || bY.call(YY, QY)
          },
          recorderEvent: YY => {
            var QY;
            switch (YY.what) {
              case CY.Wc.FileDiscarded:
                this.parts.onDiscarded(YY.save);
                break;
              case CY.Wc.SaveFailed:
                this.saveFailed(YY.kind);
                break;
              case CY.Wc.SaveBusy:
                if (null !== (QY = this.viewer) && void 0 !== QY && QY.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(YY);
                break;
              default:
                this.recorder.onEvent(YY)
            }
          }
        };
        this.sink = function(YY, QY) {
          return {
            onReplayEvent: Xq(YY, QY)
          }
        }(lY, YY.buffer), this.recorderEvents = Tq(lY)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var YY;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (YY = this.deps.loadViewer) && void 0 !== YY ? YY : Sq)().catch((YY => {
          throw this.viewerChunk = null, YY
        })), this.viewerChunk.then((YY => (this.viewer ??= new YY.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var YY, QY;
            null === (YY = (QY = this.deps).onViewerChange) || void 0 === YY || YY.call(QY)
          }
        }), this.viewer))))
      }
      activated(YY) {
        this.recorder.activated(YY)
      }
      afterFrame(YY) {
        try {
          YY > 0 && this.recorder.AZ()
        } finally {
          var QY;
          null === (QY = this.viewer) || void 0 === QY || QY.afterFrame()
        }
      }
      end() {
        var YY;
        null === (YY = this.viewer) || void 0 === YY || YY.end()
      }
      saveFailed(YY) {
        var QY;
        YY === CY.hd.Edited ? null === (QY = this.viewer) || void 0 === QY || QY.saveFailed(!1) : this.recorder.failed(YY)
      }
    }
    var kq = bY(43175),
      YB = bY(43187),
      QB = bY(7471),
      bB = bY(43352);
    class lB {
      constructor(YY) {
        this.deps = YY, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(YY, QY) {
        if (!this.deps.live() || 0 === YY && 0 === QY) return;
        const bY = (0, Ab.k)(0, performance.now()),
          lY = this.deps.dragScale();
        (0, bB.i)((() => {
          (0, Ab.q)(CY.lb.MouseDown, 0, 0, 0, bY), (0, Ab.q)(CY.lb.MouseMove, 0, YY * lY, QY * lY, 0), (0, Ab.q)(CY.lb.MouseUp, 0, 0, 0, bY)
        }))
      }
      move(YY) {
        var QY, bY;
        this.analogue[0] = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.x) && void 0 !== QY ? QY : 0, this.analogue[1] = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.y) && void 0 !== bY ? bY : 0, this.send()
      }
      holdVertical(YY, QY) {
        const bY = "freeCamUp" === YY ? FY.Xb.Up : FY.Xb.Down;
        this.keys = QY ? this.keys | bY : this.keys & ~bY, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const YY = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== YY && !(0, FY.Oe)(YY, 0, this.analogue, this.keys)
      }
    }
    var HB = bY(6257),
      vB = bY(1192),
      qB = bY(978),
      BB = bY(105),
      VB = bY(12235),
      yB = bY(38225),
      pB = bY(12052),
      ZB = bY(5570);

    function fB() {
      const YY = Rb.d.get("clientEscMenuOptions"),
        QY = (0, vB.v)(YY);
      return {
        mouse: (0, BB.isMobile)() ? QY : YY.mouseSensitivity,
        touch: QY,
        fovPercent: (0, vB.l)(YY)
      }
    }

    function CB() {
      const YY = (0, VB.c)(),
        QY = fB().mouse;
      return QY > 0 ? YY / QY : 1
    }

    function oB(YY) {
      const QY = () => {
        YY.setSoundPrefs(Rb.d.get("soundVolume"), Rb.d.get("soundOnFromAd"))
      };
      let bY = null;
      const lY = () => {
        const {
          showFog: QY,
          enableLighting: lY,
          fogChunkDistance: HY,
          chunkFadeIn: vY
        } = Rb.d.get("clientEscMenuOptions"), qY = {
          showFog: QY,
          lighting: lY,
          fogChunks: HY,
          chunkFade: vY,
          cellLight: (0, HB.m)("cellLight") ? (0, HB.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        bY && (0, CY.me)(bY) === (0, CY.me)(qY) && bY.fogChunks === HY || (bY = qY, YY.setEnvPrefs(bY))
      };
      let HY = null;
      const qY = () => {
        const QY = function() {
          const YY = Rb.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Rb.d.get("areNametagsHidden"),
            crouchToggle: YY.crouchIsToggle,
            bhopDisabled: YY.disableBunnyHopping,
            disableBobbing: YY.disableBobbing,
            ezTowering: YY.ezTowering ? (0, qB.f)() : null,
            ezBridging: YY.ezBridging,
            showChunkBorders: YY.showChunkBorders,
            touchWalk: !(0, pB.h)(),
            edgeGuard: YY.touchEdgeGuard,
            nametagCutDistance: (0, yB.d)(),
            plainOthers: (0, ZB.k)()
          }
        }();
        (0, vY.Cd)(HY, QY) || (HY = QY, YY.setUiPrefs(QY))
      };
      let VY = null;
      const yY = () => {
        const QY = fB();
        (0, vY.Cd)(VY, QY) || (VY = QY, YY.setLookPrefs(QY))
      };
      QY(), lY(), qY(), yY();
      const pY = [(0, BY.p)("appManagerUpdated|soundVolume", QY), (0, BY.p)("appManagerUpdated|soundOnFromAd", QY), (0, BY.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        lY(), qY(), yY()
      })), (0, BY.p)(pB.e, qY), (0, BY.p)("appManagerUpdated|enabledDebugFeatures", lY), (0, BY.p)("appManagerUpdated|areNametagsHidden", qY), (0, BY.p)("appManagerUpdated|showDistantNametags", qY), (0, vB.z)(yY)];
      return () => {
        for (const YY of pY) YY()
      }
    }
    var FB = bY(43319),
      xB = bY(43327);
    var KB = (0, xB.e)("lend"),
      eB = (0, xB.e)("starting"),
      DB = (0, xB.e)("generation"),
      GB = (0, xB.e)("end");
    class AB {
      constructor(YY) {
        this.deps = YY, Object.defineProperty(this, GB, {
          value: LB
        }), Object.defineProperty(this, KB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, DB, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, FB.e)(this, KB)[KB] || (0, FB.e)(this, eB)[eB]
      }
      async start(YY) {
        if (this.active) return "busy";
        const QY = (0, FB.e)(this, DB)[DB];
        (0, FB.e)(this, eB)[eB] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, FB.e)(this, eB)[eB] = !1
        }
        if (QY !== (0, FB.e)(this, DB)[DB]) return "refused";
        const bY = this.deps.beginSave();
        if (!bY) return "refused";
        const lY = Number(BigInt.asUintN(32, YY)),
          HY = Number(BigInt.asUintN(32, YY >> 32n));
        let vY = "refused";
        return this.deps.recorderCall(((YY, QY) => {
          const qY = bY.editState,
            BY = YY.stage(qY.length);
          0 !== BY ? (new Uint8Array(QY.buffer, BY, qY.length).set(qY), YY.FbY(bY.headLen, lY, HY) && (vY = "sealing")) : vY = "tooLarge"
        }), !0), "sealing" !== vY ? (bY.end(), vY) : ((0, FB.e)(this, KB)[KB] = bY, "sealing")
      }
      beforeRecorderStep() {
        const YY = (0, FB.e)(this, KB)[KB];
        if (!YY) return null;
        let QY = -1,
          bY = 0;
        if (!this.deps.recorderCall((YY => {
            QY = YY.xbY(), QY > 0 && (bY = YY.KbY())
          }))) return (0, FB.e)(this, GB)[GB](YY, "stopped");
        if (QY < 0) return (0, FB.e)(this, GB)[GB](YY, "read");
        if (0 === QY) return null;
        const lY = YY.head(bY, QY);
        let HY = !1;
        if (lY && this.deps.recorderCall(((YY, bY) => {
            const vY = YY.stage(QY);
            0 !== vY && (new Uint8Array(bY.buffer, vY, QY).set(lY), HY = !0)
          }), !0), HY) return null;
        const vY = YY.givenUp();
        this.deps.recorderCall((YY => {
          YY.ebY()
        }));
        const qY = (0, FB.e)(this, GB)[GB](YY, vY ? "givenUp" : "stopped");
        return vY && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), qY
      }
      stop() {
        (0, FB.e)(this, DB)[DB]++;
        const YY = (0, FB.e)(this, KB)[KB];
        YY && (this.deps.recorderCall((YY => {
          YY.ebY()
        })), (0, FB.e)(this, GB)[GB](YY, "stopped"))
      }
    }

    function LB(YY, QY) {
      return (0, FB.e)(this, KB)[KB] = null, YY.end(), QY
    }

    function mB(YY, QY) {
      const bY = new Uint8Array(4),
        lY = new DataView(bY.buffer);
      return lY.setUint8(0, YY ? 1 : 0), lY.setUint16(2, Math.max(0, Math.min(65535, Math.round(QY))), !0), bY
    }

    function PB(YY, QY) {
      return YY > function(YY) {
        return 16777216 + 314572.8 * Math.max(0, YY)
      }(QY) + 33554432
    }
    let rB = null;

    function jB(YY) {
      return rB ??= async function(YY) {
        const QY = YY.loadInFlight();
        QY && await QY.catch((() => {}));
        if (YY.trapped()) return "trapped";
        if (YY.busy() || !PB(YY.memoryBytes(), YY.clipSeconds())) return "kp";
        YY.unload();
        let bY = !1;
        try {
          bY = await YY.load()
        } catch {
          bY = !1
        }
        if (!bY) return YY.trapped() ? "trapped" : YY.Sf() ? "Sf" : "failed";
        return "recycled"
      }(YY).finally((() => {
        rB = null
      })), rB
    }
    const cB = "Replay recording couldn't load, so try again.",
      hB = "Replay recording stopped working, so reload the page to record replays again.",
      wB = new Set([CY.Zc.ToggleRecording, CY.Zc.SaveClip]);
    var dB = (0, xB.e)("bindings"),
      gB = (0, xB.e)("module"),
      zB = (0, xB.e)("memory"),
      iB = (0, xB.e)("trapped"),
      uB = (0, xB.e)("Sf"),
      OB = (0, xB.e)("recycleDue"),
      WB = (0, xB.e)("loading"),
      tB = (0, xB.e)("generation"),
      EB = (0, xB.e)("viewDrawn"),
      UB = (0, xB.e)("clip"),
      NB = (0, xB.e)("session"),
      IB = (0, xB.e)("control"),
      sB = (0, xB.e)("deferred"),
      nB = (0, xB.e)("coreU8"),
      MB = (0, xB.e)("coreU32"),
      aB = (0, xB.e)("moduleU8"),
      XB = (0, xB.e)("edited"),
      TB = (0, xB.e)("sendSession"),
      RB = (0, xB.e)("checkNotInEvents"),
      SB = (0, xB.e)("clipping"),
      JB = (0, xB.e)("busy"),
      kB = (0, xB.e)("use"),
      YV = (0, xB.e)("ensureLoaded"),
      QV = (0, xB.e)("loadOnce"),
      bV = (0, xB.e)("recycleAfterStep"),
      lV = (0, xB.e)("settleRecycle"),
      HV = (0, xB.e)("load"),
      vV = (0, xB.e)("attach"),
      qV = (0, xB.e)("resendHeld"),
      BV = (0, xB.e)("recycle"),
      VV = (0, xB.e)("send"),
      yV = (0, xB.e)("unload"),
      pV = (0, xB.e)("dropModule"),
      ZV = (0, xB.e)("coreBytes"),
      fV = (0, xB.e)("coreWords"),
      CV = (0, xB.e)("moduleBytes"),
      oV = (0, xB.e)("loadFailed"),
      FV = (0, xB.e)("call"),
      xV = (0, xB.e)("guard"),
      KV = (0, xB.e)("trapOn");
    class eV {
      constructor(YY) {
        this.deps = YY, Object.defineProperty(this, KV, {
          value: IV
        }), Object.defineProperty(this, xV, {
          value: NV
        }), Object.defineProperty(this, FV, {
          value: UV
        }), Object.defineProperty(this, oV, {
          value: EV
        }), Object.defineProperty(this, CV, {
          value: tV
        }), Object.defineProperty(this, fV, {
          value: WV
        }), Object.defineProperty(this, ZV, {
          value: OV
        }), Object.defineProperty(this, pV, {
          value: uV
        }), Object.defineProperty(this, yV, {
          value: iV
        }), Object.defineProperty(this, VV, {
          value: zV
        }), Object.defineProperty(this, BV, {
          value: gV
        }), Object.defineProperty(this, qV, {
          value: dV
        }), Object.defineProperty(this, vV, {
          value: wV
        }), Object.defineProperty(this, HV, {
          value: hV
        }), Object.defineProperty(this, lV, {
          value: cV
        }), Object.defineProperty(this, bV, {
          value: jV
        }), Object.defineProperty(this, QV, {
          value: rV
        }), Object.defineProperty(this, YV, {
          value: PV
        }), Object.defineProperty(this, kB, {
          value: mV
        }), Object.defineProperty(this, JB, {
          value: LV
        }), Object.defineProperty(this, SB, {
          value: AV
        }), Object.defineProperty(this, RB, {
          value: GV
        }), Object.defineProperty(this, TB, {
          value: DV
        }), Object.defineProperty(this, dB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, uB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, OB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tB, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, EB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, UB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XB, {
          writable: !0,
          value: void 0
        }), (0, FB.e)(this, XB)[XB] = new AB({
          ensureLoaded: () => (0, FB.e)(this, YV)[YV](),
          recorderCall: (YY, QY) => {
            QY && (0, FB.e)(this, RB)[RB]("an edited save's stage");
            const bY = (0, FB.e)(this, FV)[FV](((QY, bY) => (YY(QY, bY), !0)));
            return null !== bY && void 0 !== bY && bY
          },
          beginSave: YY.beginSave,
          givenUp: YY.givenUp
        })
      }
      get active() {
        return null !== (0, FB.e)(this, gB)[gB]
      }
      get trapped() {
        return (0, FB.e)(this, iB)[iB]
      }
      get loading() {
        return null !== (0, FB.e)(this, WB)[WB]
      }
      prefetch() {
        (0, FB.e)(this, uB)[uB] || (0, FB.e)(this, iB)[iB] || (0, FB.e)(this, gB)[gB] || (0, FB.e)(this, WB)[WB] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, FB.e)(this, EB)[EB] = !0, (0, FB.e)(this, SB)[SB]() && (0, FB.e)(this, kB)[kB]()
      }
      prefs(YY, QY) {
        (0, FB.e)(this, UB)[UB] = {
          on: YY,
          seconds: QY
        }, (0, FB.e)(this, VV)[VV](CY.Uc.Prefs, mB(YY, QY)), YY && (0, FB.e)(this, EB)[EB] && (0, FB.e)(this, kB)[kB]()
      }
      control(YY) {
        const QY = function(YY) {
          return new Uint8Array([YY, 0, 0, 0])
        }(YY);
        if (wB.has(YY)) {
          if (!(0, FB.e)(this, iB)[iB]) return (0, FB.e)(this, gB)[gB] ? void(0, FB.e)(this, VV)[VV](CY.Uc.Control, QY) : ((0, FB.e)(this, IB)[IB] = QY, void(0, FB.e)(this, kB)[kB]());
          this.deps.failed(hB)
        } else(0, FB.e)(this, uB)[uB] || this.deps.coreCommand(CY.Uc.Control, QY)
      }
      session(YY) {
        (0, FB.e)(this, NB)[NB] = YY, (0, FB.e)(this, TB)[TB](YY)
      }
      filePartDone(YY, QY) {
        (0, FB.e)(this, VV)[VV](CY.Uc.FilePartDone, function(YY, QY) {
          const bY = new Uint8Array(8),
            lY = new DataView(bY.buffer);
          return lY.setUint32(0, YY, !0), lY.setUint32(4, QY, !0), bY
        }(YY, QY))
      }
      fileDone(YY) {
        return (0, FB.e)(this, VV)[VV](CY.Uc.FileDone, function(YY) {
          const QY = new Uint8Array(4);
          return new DataView(QY.buffer).setUint32(0, YY, !0), QY
        }(YY)), (0, FB.e)(this, bV)[bV]()
      }
      saveEdited(YY) {
        return (0, FB.e)(this, RB)[RB]("saveEdited"), (0, FB.e)(this, XB)[XB].start(YY)
      }
      afterFrame() {
        if (!(0, FB.e)(this, gB)[gB]) return;
        "read" === (0, FB.e)(this, XB)[XB].beforeRecorderStep() && (0, FB.e)(this, bV)[bV]();
        const YY = (0, FB.e)(this, OB)[OB];
        (0, FB.e)(this, OB)[OB] = null;
        const QY = (0, FB.e)(this, gB)[gB],
          bY = (0, FB.e)(this, zB)[zB];
        if (!QY || !bY) return void(null === YY || void 0 === YY || YY.resolve((0, FB.e)(this, iB)[iB] ? "trapped" : "kp"));
        const {
          core: lY
        } = this.deps, HY = lY.YQY(2);
        let vY, qY, BY, VY, yY = 0,
          pY = 0;
        if (0 !== HY) {
          var ZY, fY;
          const YY = (0, FB.e)(this, fV)[fV]();
          yY = null !== (ZY = YY[HY >>> 2]) && void 0 !== ZY ? ZY : 0, pY = null !== (fY = YY[1 + (HY >>> 2)]) && void 0 !== fY ? fY : 0
        }
        try {
          if (pY > 0) {
            const YY = QY.feed(pY);
            0 !== YY && (0, FB.e)(this, CV)[CV](bY).set((0, FB.e)(this, ZV)[ZV]().subarray(yY, yY + pY), YY)
          }
          vY = QY.step(), qY = QY.AbY(), BY = QY.LbY(), VY = QY.mbY()
        } catch (CY) {
          if (!(0, FB.e)(this, KV)[KV](CY)) throw null === YY || void 0 === YY || YY.resolve("kp"), CY;
          return void(null === YY || void 0 === YY || YY.resolve("trapped"))
        }
        if (vY > 0) {
          const YY = lY.JYY(2, vY);
          0 !== YY && (0, FB.e)(this, ZV)[ZV]().set((0, FB.e)(this, CV)[CV](bY).subarray(qY, qY + vY), YY)
        }
        if (BY > 0) {
          (0, FB.e)(this, sB)[sB] = [];
          try {
            this.deps.events(new Uint8Array(bY.buffer, VY, BY), bY)
          } catch (CY) {
            throw null === YY || void 0 === YY || YY.resolve("kp"), CY
          } finally {
            const YY = (0, FB.e)(this, sB)[sB];
            (0, FB.e)(this, sB)[sB] = null;
            for (const [QY, bY] of YY)(0, FB.e)(this, VV)[VV](QY, bY)
          }
        }
        if (!(0, FB.e)(this, SB)[SB]() && !(0, FB.e)(this, JB)[JB]()) return (0, FB.e)(this, yV)[yV](), void(null === YY || void 0 === YY || YY.resolve("kp"));
        null === YY || void 0 === YY || YY.resolve((0, FB.e)(this, BV)[BV]())
      }
      dispose() {
        (0, FB.e)(this, uB)[uB] = !0, (0, FB.e)(this, yV)[yV]()
      }
    }

    function DV(YY) {
      (0, FB.e)(this, VV)[VV](CY.Uc.Session, function(YY) {
        const QY = new TextEncoder,
          bY = QY.encode(YY.game).subarray(0, 65535),
          lY = QY.encode(YY.lobby).subarray(0, 65535),
          HY = new Uint8Array(22 + bY.length + 2 + lY.length),
          vY = new DataView(HY.buffer);
        vY.setFloat64(0, YY.unixMs, !0), vY.setBigUint64(8, BigInt.asUintN(64, YY.session), !0), vY.setUint8(16, YY.lobbyType);
        let qY = 20;
        for (const BY of [bY, lY]) vY.setUint16(qY, BY.length, !0), HY.set(BY, qY + 2), qY += 2 + BY.length;
        return HY
      }({
        ...YY,
        unixMs: this.deps.unixNow()
      }))
    }

    function GV(YY) {
      false
    }

    function AV() {
      var YY, QY;
      return null !== (YY = null === (QY = (0, FB.e)(this, UB)[UB]) || void 0 === QY ? void 0 : QY.on) && void 0 !== YY && YY
    }

    function LV() {
      const YY = (0, FB.e)(this, gB)[gB];
      let QY = !0;
      if (YY) try {
        QY = YY.busy()
      } catch (bY) {
        if (!(0, FB.e)(this, KV)[KV](bY)) throw bY
      }
      return QY || (0, FB.e)(this, XB)[XB].active
    }
    async function mV() {
      !(0, FB.e)(this, uB)[uB] && this.deps.allowed() ? await (0, FB.e)(this, YV)[YV]() : (0, FB.e)(this, IB)[IB] = null
    }

    function PV() {
      return (0, FB.e)(this, iB)[iB] || (0, FB.e)(this, uB)[uB] ? Promise.resolve(!1) : (0, FB.e)(this, gB)[gB] ? Promise.resolve(!0) : ((0, FB.e)(this, WB)[WB] ??= (0, FB.e)(this, QV)[QV](), (0, FB.e)(this, WB)[WB])
    }
    async function rV() {
      let YY = !1;
      try {
        return YY = await (0, FB.e)(this, HV)[HV](), YY
      } finally {
        YY || ((0, FB.e)(this, IB)[IB] = null), (0, FB.e)(this, WB)[WB] = null
      }
    }

    function jV() {
      if (!(0, FB.e)(this, gB)[gB]) return Promise.resolve((0, FB.e)(this, iB)[iB] ? "trapped" : "kp");
      if (!(0, FB.e)(this, OB)[OB]) {
        let YY = () => {};
        const QY = new Promise((QY => {
          YY = QY
        }));
        (0, FB.e)(this, OB)[OB] = {
          promise: QY,
          resolve: YY
        }
      }
      return (0, FB.e)(this, OB)[OB].promise
    }

    function cV(YY) {
      const QY = (0, FB.e)(this, OB)[OB];
      (0, FB.e)(this, OB)[OB] = null, null === QY || void 0 === QY || QY.resolve(YY)
    }
    async function hV() {
      let YY = (0, FB.e)(this, dB)[dB];
      if (!YY) {
        const QY = (0, FB.e)(this, tB)[tB];
        try {
          YY = await this.deps.load()
        } catch (bY) {
          return QY === (0, FB.e)(this, tB)[tB] && await (0, FB.e)(this, oV)[oV](bY), !1
        }
        if (QY !== (0, FB.e)(this, tB)[tB]) return this.deps.unload(), !1;
        const lY = YY,
          HY = (0, FB.e)(this, xV)[xV]((() => lY.BQY()));
        if (void 0 === HY) return !1;
        const vY = this.deps.core.VQY();
        if (HY !== vY) return await (0, FB.e)(this, oV)[oV](new Error(`recorder port version ${HY}, the core's ${vY}`)), !1;
        (0, FB.e)(this, dB)[dB] = YY
      }
      const QY = YY;
      try {
        if (!(0, FB.e)(this, xV)[xV]((() => ((0, FB.e)(this, gB)[gB] = new QY.PbY, (0, FB.e)(this, zB)[zB] = QY.DbY(), !0)))) return !1;
        (0, FB.e)(this, qV)[qV]();
        const YY = (0, FB.e)(this, IB)[IB];
        return (0, FB.e)(this, IB)[IB] = null, YY && (0, FB.e)(this, VV)[VV](CY.Uc.Control, YY), (0, FB.e)(this, vV)[vV]()
      } catch (bY) {
        return (0, FB.e)(this, yV)[yV](), await (0, FB.e)(this, oV)[oV](bY), !1
      }
    }

    function wV() {
      return this.deps.core.kYY(0), 1 === this.deps.core.kYY(1) || ((0, FB.e)(this, yV)[yV](), this.deps.failed(cB), !1)
    }

    function dV() {
      (0, FB.e)(this, UB)[UB] && (0, FB.e)(this, VV)[VV](CY.Uc.Prefs, mB((0, FB.e)(this, UB)[UB].on, (0, FB.e)(this, UB)[UB].seconds)), (0, FB.e)(this, NB)[NB] && (0, FB.e)(this, TB)[TB]((0, FB.e)(this, NB)[NB])
    }

    function gV() {
      return jB({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var YY, QY;
          return null !== (YY = null === (QY = (0, FB.e)(this, UB)[UB]) || void 0 === QY ? void 0 : QY.seconds) && void 0 !== YY ? YY : 0
        },
        trapped: () => (0, FB.e)(this, iB)[iB],
        busy: () => (0, FB.e)(this, JB)[JB](),
        loadInFlight: () => (0, FB.e)(this, WB)[WB],
        Sf: () => (0, FB.e)(this, uB)[uB],
        unload: () => {
          (0, FB.e)(this, yV)[yV]()
        },
        load: () => (0, FB.e)(this, YV)[YV]()
      })
    }

    function zV(YY, QY) {
      (0, FB.e)(this, sB)[sB] ? (0, FB.e)(this, sB)[sB].push([YY, QY]): (0, FB.e)(this, FV)[FV](((bY, lY) => {
        const HY = bY.GbY(QY.length);
        0 !== HY && (new Uint8Array(lY.buffer, HY, QY.length).set(QY), bY.command(YY, QY.length))
      }))
    }

    function iV() {
      (0, FB.e)(this, tB)[tB]++, (0, FB.e)(this, lV)[lV]("kp"), (0, FB.e)(this, XB)[XB].stop(), this.deps.core.kYY(0), (0, FB.e)(this, pV)[pV](), (0, FB.e)(this, iB)[iB] || ((0, FB.e)(this, dB)[dB] = null, this.deps.unload())
    }

    function uV() {
      (0, FB.e)(this, FV)[FV]((YY => {
        YY.free()
      })), (0, FB.e)(this, gB)[gB] = null, (0, FB.e)(this, zB)[zB] = null, (0, FB.e)(this, aB)[aB] = null
    }

    function OV() {
      var YY;
      const QY = this.deps.coreBuffer();
      return (null === (YY = (0, FB.e)(this, nB)[nB]) || void 0 === YY ? void 0 : YY.buffer) !== QY && ((0, FB.e)(this, nB)[nB] = new Uint8Array(QY)), (0, FB.e)(this, nB)[nB]
    }

    function WV() {
      var YY;
      const QY = this.deps.coreBuffer();
      return (null === (YY = (0, FB.e)(this, MB)[MB]) || void 0 === YY ? void 0 : YY.buffer) !== QY && ((0, FB.e)(this, MB)[MB] = new Uint32Array(QY, 0, QY.byteLength >>> 2)), (0, FB.e)(this, MB)[MB]
    }

    function tV(YY) {
      var QY;
      const bY = YY.buffer;
      return (null === (QY = (0, FB.e)(this, aB)[aB]) || void 0 === QY ? void 0 : QY.buffer) !== bY && ((0, FB.e)(this, aB)[aB] = new Uint8Array(bY)), (0, FB.e)(this, aB)[aB]
    }
    async function EV(YY) {
      await this.deps.staleOr(YY, (() => {
        this.deps.failed(cB)
      }))
    }

    function UV(YY) {
      const QY = (0, FB.e)(this, gB)[gB],
        bY = (0, FB.e)(this, zB)[zB];
      if (QY && bY) return (0, FB.e)(this, xV)[xV]((() => YY(QY, bY)))
    }

    function NV(YY) {
      if (!(0, FB.e)(this, iB)[iB]) try {
        return YY()
      } catch (QY) {
        if (!(0, FB.e)(this, KV)[KV](QY)) throw QY;
        return
      }
    }

    function IV(YY) {
      return YY instanceof WebAssembly.RuntimeError && ((0, FB.e)(this, iB)[iB] = !0, (0, FB.e)(this, gB)[gB] = null, (0, FB.e)(this, zB)[zB] = null, (0, FB.e)(this, aB)[aB] = null, (0, FB.e)(this, dB)[dB] = null, (0, FB.e)(this, IB)[IB] = null, (0, FB.e)(this, lV)[lV]("trapped"), this.deps.core.kYY(0), (0, FB.e)(this, XB)[XB].stop(), this.deps.crash(this.deps.markTrapped(YY)), this.deps.failed(hB), !0)
    }
    var sV = bY(54398);
    const nV = new Map([
      ["skyblock", () => bY.e(67).then((() => bY(65608)))]
    ]);

    function MV(YY) {
      const QY = nV.get(YY);
      return QY ? QY().then((() => {
        const QY = (0, sV.e)(YY);
        if (!QY) throw new Error(`${YY}'s replay hook module registered no hook`);
        return QY
      })) : null
    }
    class aV {
      constructor(YY) {
        this.deps = YY, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(YY) {
        if (this.pending.clear(), YY === this.game && null !== this.hook) return void(this.all = !0);
        const QY = ++this.generation;
        this.game = YY, this.hook = null, this.all = !1;
        const bY = this.deps.loadHook(YY);
        null === bY || void 0 === bY || bY.then((YY => {
          QY === this.generation && (this.hook = YY, this.all = !0)
        }), (YY => {
          QY === this.generation && this.deps.onError(YY)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(YY) {
        null === this.hook || this.all || this.pending.set(YY, !0)
      }
      entityInfoChanged(YY) {
        null === this.hook || this.all || this.pending.has(YY) || this.pending.set(YY, !1)
      }
      flush(YY) {
        const {
          hook: QY
        } = this;
        if (null === QY || !YY || !this.all && 0 === this.pending.size) return;
        const bY = this.deps.cmd();
        if (null === bY) return;
        const {
          api: lY
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: YY,
            count: QY
          } = nH(lY, this.ids);
          this.ids = YY;
          for (let bY = 0; bY < QY; bY++) this.pending.set(YY[bY], !0)
        }
        const HY = this.ids = MH(this.ids, this.pending.size);
        let vY = 0;
        for (const yY of this.pending.keys()) HY[vY++] = yY;
        const qY = [],
          BY = aH(lY, HY, vY, ((YY, QY) => {
            null !== QY && qY.push({
              serverId: YY,
              info: QY,
              spawned: !0 === this.pending.get(YY)
            })
          }));
        if (BY) {
          this.pending.clear();
          for (const {
              serverId: YY,
              info: lY,
              spawned: HY
            }
            of qY) try {
            QY(lY, {
              setFacingTolerance: QY => {
                null === QY && HY || CH(bY, YY, QY) || this.pending.set(YY, HY)
              }
            })
          } catch (VY) {
            this.deps.onError(VY)
          }
        }
      }
    }
    var XV = (0, xB.e)("bindings"),
      TV = (0, xB.e)("module"),
      RV = (0, xB.e)("memory"),
      SV = (0, xB.e)("trapped"),
      JV = (0, xB.e)("generation"),
      kV = (0, xB.e)("loading"),
      Yy = (0, xB.e)("lend"),
      Qy = (0, xB.e)("givenUp"),
      by = (0, xB.e)("afterSave"),
      ly = (0, xB.e)("opens"),
      Hy = (0, xB.e)("saveAskedAt"),
      vy = (0, xB.e)("unload"),
      qy = (0, xB.e)("dropModule"),
      By = (0, xB.e)("loadFailed"),
      Vy = (0, xB.e)("saveReadsBody"),
      yy = (0, xB.e)("command"),
      py = (0, xB.e)("call"),
      Zy = (0, xB.e)("guard"),
      fy = (0, xB.e)("trapOn");
    class Cy {
      constructor(YY) {
        this.deps = YY, Object.defineProperty(this, fy, {
          value: Ay
        }), Object.defineProperty(this, Zy, {
          value: Gy
        }), Object.defineProperty(this, py, {
          value: Dy
        }), Object.defineProperty(this, yy, {
          value: ey
        }), Object.defineProperty(this, Vy, {
          get: Ky,
          set: void 0
        }), Object.defineProperty(this, By, {
          value: xy
        }), Object.defineProperty(this, qy, {
          value: Fy
        }), Object.defineProperty(this, vy, {
          value: oy
        }), Object.defineProperty(this, XV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SV, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, JV, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kV, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Yy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Qy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, by, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ly, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Hy, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, FB.e)(this, TV)[TV] && null === (0, FB.e)(this, by)[by]
      }
      async open(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, FB.e)(this, SV)[SV]) return CY.ed.ModuleTrap;
        let lY = (0, FB.e)(this, XV)[XV];
        if (!lY) {
          const YY = (0, FB.e)(this, JV)[JV];
          (0, FB.e)(this, kV)[kV]++;
          try {
            lY = await this.deps.load()
          } catch (vY) {
            return (0, FB.e)(this, kV)[kV]--, YY !== (0, FB.e)(this, JV)[JV] ? "stopped" : (0, FB.e)(this, By)[By](vY, QY)
          }
          if ((0, FB.e)(this, kV)[kV]--, YY !== (0, FB.e)(this, JV)[JV]) return (0, FB.e)(this, XV)[XV] || 0 !== (0, FB.e)(this, kV)[kV] || (0, FB.e)(this, SV)[SV] || this.deps.unload(), "stopped";
          if ((0, FB.e)(this, SV)[SV]) return CY.ed.ModuleTrap;
          const bY = lY.BQY(),
            HY = this.deps.core.VQY();
          if (bY !== HY) return (0, FB.e)(this, By)[By](new Error(`replay port version ${bY}, the core's ${HY}`), QY);
          (0, FB.e)(this, XV)[XV] = lY
        }
        if (!(0, FB.e)(this, TV)[TV]) {
          const YY = lY;
          if (!(0, FB.e)(this, Zy)[Zy]((() => {
              (0, FB.e)(this, TV)[TV] = new YY.rbY, (0, FB.e)(this, RV)[RV] = YY.jbY()
            }))) return CY.ed.ModuleTrap
        }
        let HY = !1;
        return (0, FB.e)(this, py)[py](((QY, lY) => {
          null !== (0, FB.e)(this, by)[by] && QY.step(0, 0);
          const vY = QY.stage(YY.length);
          0 !== vY && (new Uint8Array(lY.buffer, vY, YY.length).set(YY), QY.open(), null !== bY && QY.cbY(bY), (0, FB.e)(this, Qy)[Qy] = (0, FB.e)(this, Yy)[Yy], (0, FB.e)(this, by)[by] = null, (0, FB.e)(this, ly)[ly]++, HY = !0)
        })) ? HY ? "opening" : CY.ed.TooLarge : CY.ed.ModuleTrap
      }
      beforeFrame(YY) {
        const QY = (0, FB.e)(this, TV)[TV],
          bY = (0, FB.e)(this, RV)[RV];
        if (!QY || !bY || null !== (0, FB.e)(this, by)[by]) return;
        const {
          core: lY
        } = this.deps, HY = lY.vQY(YY);
        if (HY < 0) return;
        const vY = Math.floor(HY);
        let qY, BY;
        try {
          qY = QY.step(vY, HY - vY), BY = QY.AbY()
        } catch (yY) {
          return void(0, FB.e)(this, fy)[fy](yY)
        }
        const VY = lY.JYY(1, qY);
        if (0 === VY) {
          const YY = (0, FB.e)(this, py)[py]((YY => {
            YY.close()
          }));
          if (!YY) return;
          return (0, FB.e)(this, Vy)[Vy] ? (0, FB.e)(this, by)[by] = "drop" : (0, FB.e)(this, qy)[qy](), void lY.HQY(CY.ed.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), VY, qY).set(new Uint8Array(bY.buffer, BY, qY))
      }
      play() {
        (0, FB.e)(this, yy)[yy]((YY => {
          YY.play()
        }))
      }
      pause() {
        (0, FB.e)(this, yy)[yy]((YY => {
          YY.pause()
        }))
      }
      seek(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, FB.e)(this, yy)[yy]((bY => {
          bY.seek(YY, QY)
        }))
      }
      setMark(YY, QY) {
        return (0, FB.e)(this, yy)[yy]((bY => {
          bY.hbY(YY, QY)
        }))
      }
      addKeyframe(YY, QY) {
        return (0, FB.e)(this, yy)[yy]((bY => {
          bY.wbY(YY[0], YY[1], YY[2], QY[0], QY[1], QY[2])
        }))
      }
      setKeyframe(YY, QY) {
        return (0, FB.e)(this, yy)[yy]((bY => {
          bY.dbY(YY, QY)
        }))
      }
      moveKeyframe(YY, QY) {
        return (0, FB.e)(this, yy)[yy]((bY => {
          bY.gbY(YY, QY)
        }))
      }
      deleteKeyframes(YY, QY) {
        return (0, FB.e)(this, yy)[yy]((bY => {
          bY.zbY(YY, QY)
        }))
      }
      crop(YY, QY) {
        return null === (0, FB.e)(this, Yy)[Yy] && (0, FB.e)(this, yy)[yy]((bY => {
          bY.crop(YY, QY)
        }))
      }
      beginSave() {
        const YY = (0, FB.e)(this, Hy)[Hy];
        if ((0, FB.e)(this, Hy)[Hy] = null, null !== YY && YY !== (0, FB.e)(this, ly)[ly]) return null;
        let QY = 0,
          bY = null;
        if ((0, FB.e)(this, py)[py](((YY, lY) => {
            QY = YY.save(), 0 !== QY && (bY = new Uint8Array(lY.buffer, YY.ibY(), YY.ubY()).slice())
          })), 0 === QY || !bY) return null;
        const lY = {
          headLen: QY,
          editState: bY,
          givenUp: () => (0, FB.e)(this, Qy)[Qy] === lY,
          head: (YY, QY) => {
            if ((0, FB.e)(this, Yy)[Yy] !== lY || !(0, FB.e)(this, Vy)[Vy]) return null;
            let bY = null;
            return (0, FB.e)(this, py)[py](((lY, HY) => {
              const vY = lY.ObY();
              0 !== vY && YY >= 0 && QY >= 0 && YY + QY <= vY && (bY = new Uint8Array(HY.buffer, lY.WbY() + YY, QY))
            })), bY
          },
          end: () => {
            if ((0, FB.e)(this, Yy)[Yy] !== lY) return;
            (0, FB.e)(this, Yy)[Yy] = null, (0, FB.e)(this, Qy)[Qy] = null, (0, FB.e)(this, py)[py]((YY => {
              YY.tbY()
            }));
            const YY = (0, FB.e)(this, by)[by];
            (0, FB.e)(this, by)[by] = null, "unload" === YY ? (0, FB.e)(this, vy)[vy]() : "drop" === YY && (0, FB.e)(this, qy)[qy]()
          }
        };
        return (0, FB.e)(this, Yy)[Yy] = lY, lY
      }
      askSave() {
        (0, FB.e)(this, Hy)[Hy] = (0, FB.e)(this, ly)[ly]
      }
      setSpeed(YY) {
        (0, FB.e)(this, yy)[yy]((QY => {
          QY.EbY(YY)
        }))
      }
      setCameraMode(YY) {
        (0, FB.e)(this, yy)[yy]((QY => {
          QY.UbY(YY)
        }))
      }
      close() {
        (0, FB.e)(this, yy)[yy]((YY => {
          YY.close()
        }))
      }
      stop() {
        (0, FB.e)(this, JV)[JV]++, (0, FB.e)(this, Vy)[Vy] && ((0, FB.e)(this, py)[py]((YY => {
          YY.close()
        })), (0, FB.e)(this, TV)[TV]) ? (0, FB.e)(this, by)[by] = "unload" : (0, FB.e)(this, vy)[vy]()
      }
    }

    function oy() {
      (0, FB.e)(this, qy)[qy](), (0, FB.e)(this, SV)[SV] || ((0, FB.e)(this, XV)[XV] = null, this.deps.unload())
    }

    function Fy() {
      (0, FB.e)(this, py)[py]((YY => {
        YY.free()
      })), (0, FB.e)(this, TV)[TV] = null, (0, FB.e)(this, RV)[RV] = null
    }
    async function xy(YY, QY) {
      return await this.deps.staleOr(YY, (() => {}), {
        beforeReload: QY
      }) ? "reloading" : CY.ed.ModuleLoad
    }

    function Ky() {
      return null !== (0, FB.e)(this, Yy)[Yy] && (0, FB.e)(this, Qy)[Qy] !== (0, FB.e)(this, Yy)[Yy]
    }

    function ey(YY) {
      return null === (0, FB.e)(this, by)[by] && (0, FB.e)(this, py)[py](YY)
    }

    function Dy(YY) {
      const QY = (0, FB.e)(this, TV)[TV],
        bY = (0, FB.e)(this, RV)[RV];
      return !(!QY || !bY) && (0, FB.e)(this, Zy)[Zy]((() => {
        YY(QY, bY)
      }))
    }

    function Gy(YY) {
      if ((0, FB.e)(this, SV)[SV]) return !1;
      try {
        return YY(), !0
      } catch (QY) {
        return (0, FB.e)(this, fy)[fy](QY), !1
      }
    }

    function Ay(YY) {
      if (!(YY instanceof WebAssembly.RuntimeError)) throw YY;
      (0, FB.e)(this, SV)[SV] = !0, (0, FB.e)(this, TV)[TV] = null, (0, FB.e)(this, RV)[RV] = null, (0, FB.e)(this, XV)[XV] = null, this.deps.crash(this.deps.markTrapped(YY)), this.deps.core.HQY(CY.ed.ModuleTrap)
    }
    var Ly = bY(9241),
      my = bY(43493);
    const Py = "[bloxd-wasm-client]";
    const ry = String(sq);

    function jy(YY) {
      return null === YY || YY === ry ? void 0 : YY
    }

    function cy(YY) {
      var QY, bY, lY, HY, vY, qY, VY;
      switch (YY.what) {
        case CY.md.FlyingText: {
          let QY;
          try {
            QY = JSON.parse(YY.contentJson)
          } catch (yY) {
            return void console.warn(`${Py} a replay's flying text isn't JSON`, yY)
          }
          BY.n.Rp("forceFlyingMiddleMessage", {
            content: QY,
            dY: YY.dY,
            angle: YY.angle,
            gY: YY.gY
          });
          break
        }
        case CY.md.PlayerKilled:
          (0, my.e)({
            kind: "killed",
            body: {
              deadEId: null !== (QY = jy(YY.dead)) && void 0 !== QY ? QY : "",
              killerEId: jy(YY.killer),
              withItem: null !== (bY = YY.withItem) && void 0 !== bY ? bY : "",
              killstreak: YY.killstreak
            }
          });
          break;
        case CY.md.Killfeed:
          (0, my.e)({
            kind: "custom",
            body: {
              killer: {
                eId: jy(YY.killerId),
                name: null !== (lY = YY.killerName) && void 0 !== lY ? lY : void 0,
                colour: null !== (HY = YY.killerColour) && void 0 !== HY ? HY : void 0
              },
              victim: {
                eId: jy(YY.victimId),
                name: null !== (vY = YY.victimName) && void 0 !== vY ? vY : void 0,
                colour: null !== (qY = YY.victimColour) && void 0 !== qY ? qY : void 0
              },
              withItem: null !== (VY = YY.withItem) && void 0 !== VY ? VY : ""
            }
          })
      }
    }
    const hy = "[bloxd-wasm-client]";

    function wy(YY) {
      if (void 0 === YY || null === YY || "" === YY) return null;
      const QY = Number(YY);
      return Number.isInteger(QY) && QY > sq && QY <= 2147483647 ? QY : null
    }

    function dy(YY) {
      return {
        id: wy(YY.eId),
        name: "string" === typeof YY.name ? YY.name : null,
        colour: "string" === typeof YY.colour ? YY.colour : null
      }
    }

    function gy(YY) {
      const QY = (0, YB.k)(kH.gc.PlayerKilled, (QY => {
          var bY, lY;
          const HY = (0, kq.f)(QY);
          if (!(0, kq.b)(HY)) return;
          const {
            deadEId: vY,
            killerEId: qY,
            withItem: BY,
            killstreak: VY
          } = HY;
          YY.recordPlayerKilled(null !== (bY = wy(vY)) && void 0 !== bY ? bY : sq, null !== (lY = wy(qY)) && void 0 !== lY ? lY : sq, "number" === typeof VY ? VY : 0, "string" === typeof BY ? BY : "")
        })),
        bY = (0, YB.k)(kH.gc.CustomKillfeed, (QY => {
          const bY = (0, kq.f)(QY);
          if (!(0, kq.b)(bY) || !(0, kq.b)(bY.killer) || !(0, kq.b)(bY.victim)) return;
          const {
            killer: lY,
            victim: HY,
            withItem: vY
          } = bY;
          YY.recordKillfeed(dy(lY), dy(HY), "string" === typeof vY ? vY : null)
        }));
      return () => {
        QY(), bY()
      }
    }

    function zy(YY) {
      let QY = null;
      const bY = () => {
        const {
          enableClipping: bY,
          clipDurationSeconds: lY
        } = Rb.d.get("clientEscMenuOptions"), HY = `${bY}:${lY}`;
        HY !== QY && (QY = HY, YY.recorder.setPrefs(bY, lY))
      };
      return bY(), (0, BY.p)("appManagerUpdated|clientEscMenuOptions", bY)
    }
    const iy = "replayModule",
      uy = "recorderModule",
      Oy = 64 << 20;

    function Wy(YY, QY, bY) {
      return function() {
        return YY.isStopped ? bY : QY(...arguments)
      }
    }
    const ty = {
      open: () => Promise.reject(new Error(iq.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ey() {
      return bY.e(89).then((() => bY(65595)))
    }

    function Uy(YY) {
      (0, iq.k)({
        text: YY,
        type: "Error"
      })
    }
    class Ny {
      constructor(YY) {
        this.deps = YY, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: QY,
          api: lY,
          core: HY
        } = YY, qY = () => YY.memory().buffer, BY = () => QY.isStopped ? null : QY.rings.cmd, VY = Wy(QY, ((YY, QY) => HY.JYY(YY, QY)), 0), yY = () => HY.VQY();
        let pY = null;
        this.replay = new Cy({
          core: {
            vQY: Wy(QY, (YY => HY.vQY(YY)), -1),
            JYY: VY,
            VQY: yY,
            HQY: Wy(QY, (YY => {
              HY.HQY(YY)
            }), void 0)
          },
          coreBuffer: qY,
          load: async () => (pY = await bY.e(90).then((() => bY(65600))), pY.loadReplayModule()),
          unload: () => {
            var YY;
            null === (YY = pY) || void 0 === YY || YY.unloadReplayModule()
          },
          markTrapped: YY => pY ? pY.markReplayTrapped(YY) : new Error(String(YY)),
          staleOr: (QY, bY, lY) => YY.staleOr(iy, QY, bY, lY),
          crash: QY => {
            YY.reportFault(iy, QY)
          }
        });
        let ZY = null;
        this.recorder = new eV({
          core: {
            kYY: Wy(QY, (YY => HY.kYY(YY)), 0),
            YQY: Wy(QY, (YY => HY.YQY(YY)), 0),
            JYY: VY,
            VQY: yY
          },
          coreCommand: (YY, QY) => {
            var bY, lY;
            return null !== (bY = null === (lY = BY()) || void 0 === lY ? void 0 : lY.writeCmd(YY, 0, QY)) && void 0 !== bY && bY
          },
          coreBuffer: qY,
          load: async () => (ZY = await Ey(), ZY.loadRecorderModule()),
          prefetch: () => {
            Ey().then((YY => YY.prefetchRecorderModule())).catch((YY => {
              console.warn(`${hy} the recorder module didn't prefetch, so a save loads it:`, YY)
            }))
          },
          unload: () => {
            var YY;
            null === (YY = ZY) || void 0 === YY || YY.unloadRecorderModule()
          },
          markTrapped: YY => ZY ? ZY.markRecorderTrapped(YY) : new Error(String(YY)),
          memoryBytes: () => {
            var YY, QY;
            return null !== (YY = null === (QY = ZY) || void 0 === QY ? void 0 : QY.recorderMemoryBytes()) && void 0 !== YY ? YY : 0
          },
          staleOr: (QY, bY) => YY.staleOr(uy, QY, bY),
          crash: QY => {
            YY.reportFault(uy, QY)
          },
          allowed: () => !0 === YY.options.get("canRecordReplays"),
          failed: YY => {
            this.runtime.recorder.stopped(), Uy(YY)
          },
          events: (YY, QY) => {
            this.runtime.recorderEvents(YY, QY)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Uy,
          unixNow: () => Date.now()
        });
        const fY = new Iq({
          core: {
            LQY: Wy(QY, (YY => HY.LQY(YY)), 0),
            bQY: Wy(QY, (() => {
              HY.bQY()
            }), void 0),
            uf: Wy(QY, (() => HY.uf()), 0),
            qQY: Wy(QY, (() => HY.qQY()), 0)
          },
          buffer: qY,
          apiView: () => lY.apiView,
          cmd: BY,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new aV({
          api: lY,
          cmd: BY,
          loadHook: MV,
          onError: YY => {
            console.warn(`${hy} the recorded game's replay hooks:`, YY)
          }
        });
        const CY = new Jq({
          client: fY,
          buffer: qY,
          setHoldDraws: YY => {
            QY.setHoldDraws(YY)
          },
          notify: iq.k,
          onRecorderState: () => {
            var YY;
            null === (YY = (0, Oq.f)()) || void 0 === YY || YY.recorderChanged()
          },
          onViewerChange: () => {
            var YY;
            null === (YY = (0, Oq.f)()) || void 0 === YY || YY.viewerChanged()
          },
          onReplayOption: QY => {
            ! function(YY, QY) {
              var bY, lY;
              const HY = kH.zb[QY.key];
              if (void 0 === HY) return;
              let vY = null !== (bY = QY.value) && void 0 !== bY ? bY : JSON.parse(JSON.stringify(null !== (lY = Ly.e[HY]) && void 0 !== lY ? lY : null));
              if (null !== QY.value && QY.key < kH.Ub.Environment && "string" === typeof vY) try {
                vY = JSON.parse(vY)
              } catch (qY) {
                return void console.warn(`${Py} a replay's ${HY} isn't JSON`, qY)
              }
              YY.applyNewClientOptions({
                [HY]: vY
              })
            }(YY.options, QY)
          },
          onReplayUiEvent: cy,
          onReplayOpened: QY => {
            this.entityHooks.opened((0, vY.Wb)(QY)), YY.replayShaderPack(QY)
          },
          meshPending: () => {
            var YY, bY;
            return null !== (YY = null === (bY = QY.lastHeader) || void 0 === bY ? void 0 : bY.renderPending) && void 0 !== YY ? YY : 0
          },
          viewerOpen: uq.e,
          download: YY => {
            (0, gq.n)(YY)
          },
          canDownload: gq.j
        });
        this.runtime = CY, lY.replay = CY.sink, (0, Oq.p)(CY);
        const oY = new lB({
          live: () => {
            var YY;
            return !QY.isStopped && !0 === (null === (YY = CY.currentViewer) || void 0 === YY ? void 0 : YY.inPlayback)
          },
          cmd: BY,
          dragScale: CB
        });
        this.freecam = oY, (0, Oq.o)(oY), this.recordedOptions = function(YY, QY) {
          const bY = kH.zb,
            lY = bY.map(((bY, lY) => QY.subscribe(bY, (QY => {
              YY.setOption(lY, QY)
            }))));
          return {
            sendAll() {
              YY.setAllOptions(bY.map((YY => QY.get(YY))))
            },
            stop() {
              for (const YY of lY) YY()
            }
          }
        }(CY.recorder, YY.options), this.stops = [(0, yv.k)((YY => {
          oY.flush();
          try {
            this.replay.beforeFrame(YY)
          } catch (QY) {
            this.deps.reportFault("replayFrame", QY)
          }
        })), (0, yv.A)(((YY, QY) => {
          try {
            this.recorder.afterFrame(), QY && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (bY) {
            this.deps.reportFault("recorderFrame", bY)
          }
          try {
            CY.afterFrame(YY)
          } catch (bY) {
            this.deps.reportFault("replayRuntime", bY)
          }
        })), zy(CY), () => {
          this.recordedOptions.stop()
        }, gy(CY.recorder), (0, QB.h)((YY => {
          let {
            action: QY,
            down: bY
          } = YY;
          var lY;
          bY && (null === (lY = (0, Oq.f)()) || void 0 === lY || lY.keyDown(QY))
        }))];
        const FY = () => {
          const YY = CY.currentViewer;
          return !0 === (null === YY || void 0 === YY ? void 0 : YY.isOpen) ? YY : null
        };
        (0, zq.g)({
          open: (YY, QY) => this.open(YY, QY),
          replayKey: () => {
            var YY, QY;
            return null !== (YY = null === (QY = FY()) || void 0 === QY ? void 0 : QY.id) && void 0 !== YY ? YY : null
          },
          maxBytes: Oy,
          saveRefusal: () => {
            var YY, QY;
            return null !== (YY = null === (QY = FY()) || void 0 === QY ? void 0 : QY.saveRefusal) && void 0 !== YY ? YY : null
          },
          encode: () => {
            var YY, QY;
            return null !== (YY = null === (QY = FY()) || void 0 === QY ? void 0 : QY.save()) && void 0 !== YY ? YY : Promise.resolve(null)
          },
          fileHandle: () => {
            var YY, QY;
            return null !== (YY = null === (QY = CY.currentViewer) || void 0 === QY ? void 0 : QY.fileHandle) && void 0 !== YY ? YY : null
          },
          markSaved: (YY, QY) => {
            var bY;
            null === (bY = CY.currentViewer) || void 0 === bY || bY.markSaved(YY, QY)
          }
        })
      }
      netEvent(YY) {
        if ("connection" === YY.type)
          if (YY.phase === CY.D.Activated) {
            this.activeConn = YY.conn;
            const QY = this.deps.sessionInfo(YY.conn);
            null !== QY && (this.runtime.activated({
              lobbyType: (0, hY.m)(QY.lobbyName),
              gameNameWithVariation: QY.gameNameWithVariation,
              lobbyName: QY.lobbyName
            }), this.recordedOptions.sendAll())
          } else YY.phase !== CY.D.Left && YY.phase !== CY.D.Closed || YY.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const YY of this.stops) YY();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Oq.i)() === this.runtime && (0, Oq.p)(null), (0, Oq.h)() === this.freecam && (0, Oq.o)(null), (0, zq.g)(ty), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(YY, QY) {
        const {
          running: bY
        } = this.deps;
        if (bY.isStopped) throw new Error(iq.e.coreStopped.text);
        if (YY.byteLength > Oy) throw new Error(iq.e.cantOpen.text);
        let lY;
        try {
          lY = await async function(YY) {
            const QY = await YY.loadViewer();
            return QY.inPlayback || (0, yv.H)().leaveGame(null), QY
          }(this.runtime)
        } catch (HY) {
          throw console.warn(`${hy} the replay viewer didn't load`, HY), new Error(iq.e.viewerLoadFailed.text)
        }
        if (bY.isStopped) throw new Error(iq.e.coreStopped.text);
        await lY.open(YY, QY)
      }
    }
    var Iy = bY(40878),
      sy = bY(40951),
      ny = bY(43383),
      My = bY(43447),
      ay = bY(3230);

    function Xy(YY) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const QY = URL.createObjectURL(new Blob([YY], {
        type: "text/javascript"
      }));
      let bY;
      try {
        bY = new Worker(QY)
      } catch (lY) {
        throw URL.revokeObjectURL(QY), lY
      }
      return {
        worker: bY,
        stop: () => {
          bY.terminate(), URL.revokeObjectURL(QY)
        }
      }
    }
    const Ty = new class {
        constructor() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xy;
          this.start = YY, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(YY, QY) {
          return new Promise(((bY, lY) => {
            let HY;
            try {
              var vY;
              HY = null !== (vY = this.running) && void 0 !== vY ? vY : this.started()
            } catch (VY) {
              return void lY(VY)
            }
            const qY = this.nextJob++;
            this.jobs.set(qY, {
              resolve: bY,
              reject: lY
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const BY = YY.slice();
            HY.worker.postMessage({
              job: qY,
              png: BY.buffer,
              maxSide: QY
            }, [BY.buffer])
          }))
        }
        started() {
          const YY = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return YY.worker.onmessage = YY => {
            this.answered(YY.data)
          }, YY.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, YY.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = YY, YY
        }
        answered(YY) {
          const QY = null !== YY && void 0 !== YY ? YY : {},
            bY = "number" === typeof QY.job ? this.jobs.get(QY.job) : void 0;
          if (void 0 === bY) return;
          this.jobs.delete(QY.job);
          const {
            width: lY,
            height: HY,
            texels: vY
          } = QY;
          "number" === typeof lY && "number" === typeof HY && vY instanceof Uint8Array && vY.length === lY * HY && lY > 0 ? bY.resolve({
            texels: vY,
            width: lY,
            height: HY
          }) : bY.reject(new Error("string" === typeof QY.error ? QY.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(YY) {
          const QY = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const bY = [...this.jobs.values()];
          this.jobs.clear();
          for (const lY of bY) lY.reject(null !== YY && void 0 !== YY ? YY : new Error("the R8 texels worker stopped"));
          null === QY || void 0 === QY || QY.stop()
        }
      },
      Ry = {
        takes: ny.u,
        decode: (YY, QY) => Ty.decode(YY, QY),
        register: YY => {
          let {
            texels: QY,
            width: bY,
            height: lY
          } = YY;
          return (0, ny.n)(QY, bY, lY)
        }
      },
      Sy = new Set;

    function Jy(YY, QY) {
      const bY = QY instanceof Error ? QY.message : String(QY);
      !Sy.has(bY) && Sy.size < 4 && (Sy.add(bY), console.warn(`skyTexels: ${YY} didn't decode to R8 texels; the stars load as bitmaps`, QY))
    }
    const ky = [1e3, 3e3, 9e3],
      Yp = 1024;
    class Qp {
      constructor(YY) {
        this.host = YY, this.sets = new Map, this.table = [], this.generation = 0, this.Sf = !1
      }
      onEvent(YY) {
        const QY = function(YY) {
          if (YY.byteLength !== CY.Cd) return null;
          const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
          return {
            want: QY.getUint16(0, !0),
            release: QY.getUint16(2, !0)
          }
        }(YY);
        QY && !this.Sf && (QY.release !== CY.Dd && this.release(QY.release), QY.want !== CY.Dd && this.want(QY.want))
      }
      reset(YY) {
        if (!this.Sf) {
          for (const [YY, QY] of this.sets) "ready" === QY.state && this.releaseAll(QY.distinct), this.sets.delete(YY);
          this.table = YY, this.generation++
        }
      }
      dispose() {
        if (this.Sf) return;
        this.Sf = !0, this.generation++, this.table = [];
        const YY = [...this.sets.values()];
        this.sets.clear();
        let QY = null;
        for (const lY of YY)
          for (const YY of "ready" === lY.state ? lY.distinct : []) try {
            this.host.qYY(YY)
          } catch (bY) {
            QY ??= {
              error: bY
            }
          }
        if (QY) throw QY.error
      }
      isReady(YY) {
        var QY;
        return "ready" === (null === (QY = this.sets.get(YY)) || void 0 === QY ? void 0 : QY.state)
      }
      want(YY) {
        const QY = this.sets.get(YY);
        if ("loading" === (null === QY || void 0 === QY ? void 0 : QY.state)) return QY.wanted = !0, void this.capAnswer(YY, QY);
        if ("ready" === (null === QY || void 0 === QY ? void 0 : QY.state)) return void this.host.sendReady(lp(YY, QY.images, QY.size));
        const bY = this.table[YY];
        if (!bY || 1 !== bY.urls.length && bY.urls.length !== kH.dc.CubeFaces) return this.host.sendReady(Hp(YY)), void this.host.onLoadFailed(YY, "", new Error(`no image set ${YY}`));
        const lY = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(YY, lY), this.load(YY, bY, lY, this.generation, 0), this.capAnswer(YY, lY)
      }
      capAnswer(YY, QY) {
        this.host.wait(4e3, (() => {
          this.sets.get(YY) === QY && QY.wanted && this.host.sendReady(Hp(YY))
        }))
      }
      load(YY, QY, bY, lY, HY) {
        const vY = [...new Set(QY.urls)];
        Promise.allSettled(vY.map((YY => this.host.loadImage(YY, QY)))).then((qY => {
          const BY = qY.flatMap((YY => "fulfilled" === YY.status ? [YY.value] : [])),
            VY = lY === this.generation && this.sets.get(YY) === bY,
            yY = qY.findIndex((YY => "rejected" === YY.status));
          if (!VY || !bY.wanted) return this.Sf ? void this.releaseAfterDispose(BY.map(bp)) : (this.releaseAll(BY.map(bp)), void(VY && this.sets.delete(YY)));
          yY < 0 ? this.loaded(YY, QY, vY, BY) : (this.releaseAll(BY.map(bp)), this.host.sendReady(Hp(YY)), HY < ky.length ? this.host.wait(ky[HY], (() => {
            lY === this.generation && this.sets.get(YY) === bY && (bY.wanted ? this.load(YY, QY, bY, lY, HY + 1) : this.sets.delete(YY))
          })) : (this.sets.delete(YY), this.host.onLoadFailed(YY, vY[yY], qY[yY].reason)))
        }))
      }
      loaded(YY, QY, bY, lY) {
        const [HY] = lY, vY = [HY.width, HY.height], qY = lY.every((YY => YY.width === vY[0] && YY.height === vY[1])), BY = QY.urls.length === kH.dc.CubeFaces;
        if (!qY || vY[0] <= 0 || vY[1] <= 0 || vY[0] > 65535 || vY[1] > 65535 || BY && vY[0] !== vY[1]) {
          this.releaseAll(lY.map(bp)), this.sets.delete(YY), this.host.sendReady(Hp(YY));
          const bY = lY.map((YY => `${YY.width}x${YY.height}`));
          return void this.host.onLoadFailed(YY, QY.urls[0], new Error(`set ${YY}'s images can't make its texture: ${bY.join(", ")}`))
        }
        const VY = QY.urls.map((YY => lY[bY.indexOf(YY)].id)),
          yY = lY.map(bp);
        this.sets.set(YY, {
          state: "ready",
          images: VY,
          distinct: yY,
          size: vY
        }), this.host.sendReady(lp(YY, VY, vY))
      }
      release(YY) {
        const QY = this.sets.get(YY);
        "loading" === (null === QY || void 0 === QY ? void 0 : QY.state) ? QY.wanted = !1: "ready" === (null === QY || void 0 === QY ? void 0 : QY.state) && (this.releaseAll(QY.distinct), this.sets.delete(YY))
      }
      releaseAll(YY) {
        for (const QY of YY) this.host.qYY(QY)
      }
      releaseAfterDispose(YY) {
        for (const QY of YY) try {
          this.host.qYY(QY)
        } catch {}
      }
    }

    function bp(YY) {
      return YY.id
    }

    function lp(YY, QY, bY) {
      const lY = new Uint8Array(kH.dc.SkyImagesReadyBytes),
        HY = new DataView(lY.buffer);
      return HY.setUint16(0, YY, !0), HY.setUint16(2, QY.length, !0), HY.setUint16(4, bY[0], !0), HY.setUint16(6, bY[1], !0), QY.slice(0, kH.dc.CubeFaces).forEach(((YY, QY) => {
        HY.setUint32(8 + 4 * QY, YY, !0)
      })), lY
    }

    function Hp(YY) {
      const QY = new Uint8Array(kH.dc.SkyImagesReadyBytes),
        bY = new DataView(QY.buffer);
      return bY.setUint16(0, YY, !0), bY.setUint16(2, kH.dc.Failed, !0), QY
    }
    let vp = Promise.resolve();
    async function qp(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ry;
      const {
        orientation: lY
      } = QY;
      let HY;
      try {
        HY = await (0, ay.E)(YY)
      } catch (BY) {
        throw new ny.b("fetch", YY, {
          cause: BY
        })
      }
      if (!0 === QY.r8 && "none" === lY && bY.takes()) {
        const QY = await async function(YY, QY, bY, lY) {
          let HY;
          try {
            HY = await lY.decode(YY, bY)
          } catch (qY) {
            return Jy(QY, qY), null
          }
          const vY = lY.register(HY);
          return null === vY ? (Jy(QY, new Error("the renderer no longer takes R8 texels")), null) : {
            id: vY,
            width: HY.width,
            height: HY.height
          }
        }(HY, YY, 1024, bY);
        if (null !== QY) return QY
      }
      const vY = vp.then((() => async function(YY, QY) {
        const bY = new Blob([YY.slice()]);
        let lY = await createImageBitmap(bY, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: QY
        });
        const HY = Yp / Math.max(lY.width, lY.height);
        if (HY < 1) {
          const YY = lY;
          try {
            lY = await createImageBitmap(YY, {
              resizeWidth: Math.max(1, Math.round(YY.width * HY)),
              resizeHeight: Math.max(1, Math.round(YY.height * HY)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            YY.close()
          }
        }
        return lY
      }(HY, lY)));
      let qY;
      vp = vY.catch((() => {}));
      try {
        qY = await vY
      } catch (BY) {
        throw new ny.b("decode", YY, {
          cause: BY
        })
      }
      return {
        id: (0, ny.l)(qY),
        width: qY.width,
        height: qY.height
      }
    }
    var Bp = bY(2900),
      Vp = bY(37777),
      yp = (bY(997), bY(5615));
    const pp = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function Zp(YY) {
      return YY.map((YY => YY.replace(pp, "/textures/skyBoxes/$1/1024/$2")))
    }
    const fp = Bp.e.length,
      Cp = new Set([...Bp.e, "earth"]);

    function op(YY) {
      const QY = [],
        bY = [],
        lY = (YY, lY) => {
          if ("custom" === lY.type) {
            bY.push({
              id: YY,
              kind: kH.dc.KindCustom,
              set: QY.length,
              earth: null
            });
            const HY = [lY.px, lY.py, lY.pz, lY.nx, lY.ny, lY.nz];
            QY.push({
              urls: Zp(HY),
              orientation: "none"
            })
          } else bY.push({
            id: YY,
            kind: kH.dc.KindEarth,
            set: 0,
            earth: lY
          })
        };
      Bp.e.forEach(((QY, bY) => {
        var HY;
        lY(bY, null !== (HY = Fp(YY[QY])) && void 0 !== HY ? HY : Vp.p[QY])
      }));
      const HY = Fp(YY.earth);
      "earth" === (null === HY || void 0 === HY ? void 0 : HY.type) && lY(fp, HY);
      const vY = new TextEncoder,
        qY = [],
        BY = [];
      for (const [CY, oY] of Object.entries(YY)) {
        const YY = Cp.has(CY) ? null : Fp(oY);
        if (null === YY) continue;
        const QY = vY.encode(CY);
        QY.length > 255 ? BY.push(`Ignoring texture pack skybox ${CY}, whose name is over 255 bytes`) : qY.length === kH.dc.MaxAdded ? BY.push(`Ignoring texture pack skybox ${CY}, past the ${kH.dc.MaxAdded} skies a pack can add`) : (qY.push(QY), lY(kH.dc.AddedId, YY))
      }
      const VY = QY.length;
      QY.push({
        urls: Vp.h.map((YY => Vp.k + YY)),
        orientation: "none",
        r8: !0
      }), QY.push({
        urls: [Vp.l],
        orientation: "flipY"
      }), QY.push({
        urls: [Vp.d],
        orientation: "flipY"
      });
      const yY = kH.dc.SkyTableHeaderBytes + bY.length * kH.dc.SkyTableEntryBytes,
        pY = new Uint8Array(yY + qY.reduce(((YY, QY) => YY + 1 + QY.length), 0)),
        ZY = new DataView(pY.buffer);
      ZY.setUint16(0, VY, !0), ZY.setUint16(2, VY + 1, !0), ZY.setUint16(4, VY + 2, !0), ZY.setUint16(6, bY.length, !0), bY.forEach(((YY, QY) => {
        const bY = kH.dc.SkyTableHeaderBytes + QY * kH.dc.SkyTableEntryBytes;
        ZY.setUint16(bY, YY.id, !0), ZY.setUint8(bY + 2, YY.kind);
        const lY = bY + 4;
        YY.earth ? function(YY, QY, bY) {
          const lY = YY;
          let HY = 0,
            vY = 0;
          for (const [qY, BY] of xp) {
            const YY = lY[qY];
            "number" === typeof YY && Number.isFinite(YY) && (QY.setFloat32(bY + 4 * BY, YY, !0), HY |= 1 << BY)
          }
          for (const [qY, BY, VY] of Kp) {
            const YY = lY[qY];
            Array.isArray(YY) && 3 === YY.length && YY.every((YY => "number" === typeof YY && Number.isFinite(YY))) && (YY.forEach(((YY, lY) => {
              QY.setFloat32(bY + VY + 4 * lY, YY, !0)
            })), HY |= BY)
          }
          ep.forEach(((YY, vY) => {
            let [qY, BY] = YY;
            const VY = lY[qY];
            "number" === typeof VY && Number.isFinite(VY) && (QY.setFloat32(bY + kH.r.CameraOffsetAt + 4 * vY, VY, !0), HY |= BY)
          }));
          for (const [qY, BY] of Dp) {
            const YY = lY[qY];
            null !== YY && void 0 !== YY && (HY |= BY, YY && (vY |= BY >>> 14))
          }
          QY.setUint32(bY + kH.r.PresentAt, HY, !0), QY.setUint8(bY + kH.r.FlagsAt, vY)
        }(YY.earth, ZY, lY) : ZY.setUint16(lY, YY.set, !0)
      }));
      let fY = yY;
      for (const CY of qY) pY[fY] = CY.length, pY.set(CY, fY + 1), fY += 1 + CY.length;
      return {
        payload: pY,
        sets: QY,
        leftOut: BY
      }
    }

    function Fp(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const QY = YY;
      if ("earth" === QY.type) return YY;
      return "custom" === QY.type && ["px", "py", "pz", "nx", "ny", "nz"].every((YY => {
        const bY = QY[YY];
        return "string" === typeof bY && bY.length > 0
      })) ? YY : null
    }
    const xp = [
        ["inclination", kH.r.Inclination],
        ["turbidity", kH.r.Turbidity],
        ["luminance", kH.r.Luminance],
        ["rayleigh", kH.r.Rayleigh],
        ["mieCoefficient", kH.r.MieCoefficient],
        ["mieDirectionalG", kH.r.MieDirectionalG],
        ["distance", kH.r.Distance],
        ["azimuth", kH.r.Azimuth]
      ],
      Kp = [
        ["sunPosition", kH.r.SunPosition, kH.r.SunPositionAt],
        ["up", kH.r.Up, kH.r.UpAt],
        ["vertexTint", kH.r.VertexTint, kH.r.VertexTintAt]
      ],
      ep = [
        ["xCameraOffset", kH.r.CameraOffsetX],
        ["yCameraOffset", kH.r.CameraOffsetY],
        ["zCameraOffset", kH.r.CameraOffsetZ]
      ],
      Dp = [
        ["useSunPosition", kH.r.UseSunPosition],
        ["dithering", kH.r.Dithering],
        ["infiniteDistance", kH.r.InfiniteDistance]
      ];

    function Gp(YY, QY, bY) {
      const lY = new Lp({
        writeCmd: YY,
        warn: QY,
        followPack: Ap(bY, QY)
      });
      return lY.start(), lY
    }

    function Ap(YY, QY) {
      return bY => {
        let lY = () => {};
        const HY = YY((YY => {
          lY(), lY = () => {}, null !== YY ? lY = YY.subscribe((YY => {
            bY(function(YY, QY, bY) {
              if ("object" !== typeof YY || null === YY) return null;
              const lY = YY.skyBoxes;
              if ("object" !== typeof lY || null === lY) return null;
              if ("player" === QY) return lY;
              return Object.fromEntries(Object.entries(lY).filter((YY => {
                let [QY, lY] = YY;
                return !! function(YY) {
                  if ("object" !== typeof YY || null === YY) return !1;
                  return "earth" === YY.type || Object.entries(YY).every((YY => {
                    let [QY, bY] = YY;
                    return "type" === QY || ("" === (lY = bY) || null !== function(YY) {
                      var QY, bY, lY;
                      return "string" !== typeof YY ? null : null !== (QY = null === (bY = mp.exec(YY)) || void 0 === bY || null === (lY = bY.groups) || void 0 === lY ? void 0 : lY.base64) && void 0 !== QY ? QY : null
                    }(lY));
                    var lY
                  }))
                }(lY) || (bY(`Ignoring texture pack skybox ${QY}, whose faces are not all data URLs`, null), !1)
              })))
            }(YY.pack, null === YY.gameSource ? "player" : "customGame", QY))
          })) : bY(null)
        }));
        return () => {
          HY(), lY()
        }
      }
    }
    class Lp {
      constructor(YY) {
        var QY, bY, lY;
        this.host = YY, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Sf = !1, this.wait = null !== (QY = YY.wait) && void 0 !== QY ? QY : (YY, QY) => {
          setTimeout(QY, YY)
        }, this.loader = new Qp({
          loadImage: null !== (bY = YY.loadImage) && void 0 !== bY ? bY : qp,
          qYY: null !== (lY = YY.qYY) && void 0 !== lY ? lY : ny.s,
          sendReady: YY => {
            this.queue.push({
              kind: kH.dc.SkyImagesReady,
              payload: YY
            })
          },
          onLoadFailed: (QY, bY, lY) => {
            YY.warn(`sky image set ${QY} (${bY}) didn't load: the last sky stays`, lY)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(My.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((YY => {
          this.write(null !== YY && void 0 !== YY ? YY : {})
        }))
      }
      onEvent(YY) {
        this.loader.onEvent(YY)
      }
      drain() {
        if (0 === this.queue.length) return;
        let YY = 0;
        for (; YY < this.queue.length && this.host.writeCmd(this.queue[YY].kind, 0, this.queue[YY].payload);) YY++;
        YY > 0 && this.queue.splice(0, YY)
      }
      dispose() {
        this.Sf = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(YY) {
        if (this.Sf) return;
        const QY = op(YY);
        if (!(this.written && (bY = this.written, lY = QY, bY.payload.length === lY.payload.length && bY.payload.every(((YY, QY) => YY === lY.payload[QY])) && bY.sets.length === lY.sets.length && bY.sets.every(((YY, QY) => {
            const bY = lY.sets[QY];
            return YY.orientation === bY.orientation && YY.urls.length === bY.urls.length && YY.urls.every(((YY, QY) => YY === bY.urls[QY]))
          }))))) {
          var bY, lY;
          for (const YY of QY.leftOut) this.host.warn(YY, null);
          this.written = QY, this.loader.reset(QY.sets), this.queue = this.queue.filter((YY => YY.kind !== kH.dc.SkyImagesReady)), this.queue.push({
            kind: kH.dc.SkyTable,
            payload: QY.payload
          })
        }
      }
    }
    const mp = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Pp = bY(3825),
      rp = bY(3817),
      jp = bY(986),
      cp = bY(892),
      hp = bY(5561),
      wp = bY(5574),
      dp = bY(955),
      gp = bY(962),
      zp = bY(5613),
      ip = bY(5638),
      Op = bY(5652),
      Wp = bY(5746),
      tp = bY(781),
      Ep = bY(5488),
      Up = bY(5742),
      Np = bY(1033),
      Ip = bY(5470),
      sp = bY(41216),
      np = bY(41180),
      Mp = bY(1767);
    class ap {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, YB.k)(Pv.K, (YY => {
          this.onReply((0, kq.d)(Pv.K, YY), performance.now())
        }))
      }
      onFrame(YY, QY) {
        null === this.id ? this.id = YY : YY !== this.id && (this.id = YY, this.sentMs = document.hidden ? null : QY)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(YY, QY) {
        YY === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(QY - this.sentMs), (0, Mp.h)(this.roundTripMs, QY), this.sentMs = null)
      }
      take() {
        const YY = this.roundTripMs;
        return this.roundTripMs = null, YY
      }
      stop() {
        this.stopReplies()
      }
    }
    class Xp {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(YY, QY, bY, lY) {
        const HY = YY - this.sampled >>> 0,
          vY = QY - this.timed >>> 0,
          qY = bY - this.frameUs >>> 0,
          BY = this.primed;
        return this.sampled = YY, this.timed = QY, this.frameUs = bY, this.primed = !0, !(!BY || HY > 64 || vY > 64) && (lY && qY <= 1e6 * vY && (this.windowTimed += vY, this.windowUs += qY), lY && HY > 0)
      }
      reset() {}
      snapshotAndReset() {
        const YY = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: YY,
          submitToDoneMs: null
        }
      }
    }
    const Tp = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Rp {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(YY, QY) {
        const bY = Math.min(4096, this.count + QY);
        this.samples.fill(YY, this.count, bY), this.count = bY
      }
      clear() {
        this.count = 0
      }
      take() {
        const YY = this.count;
        if (this.count = 0, YY < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const QY = this.samples.subarray(0, YY).sort(),
          bY = bY => QY[Math.min(YY - 1, Math.floor(bY * YY))];
        return {
          lagP50Ms: bY(.5),
          lagP90Ms: bY(.9)
        }
      }
    }
    class Sp {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(YY) {
        "held" === YY ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const YY = this.held + this.drawn,
          QY = YY >= 60 ? this.held / YY : null;
        return this.clear(), QY
      }
    }
    class Jp {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Rp, this.frames = new Sp
      }
      onFrame(YY, QY, bY) {
        const lY = YY.headerWord(kH.H.Pacing),
          HY = YY.headerWord(kH.H.PacingLagUs),
          vY = (lY >>> kH.cb.LagsShift) - (this.word >>> kH.cb.LagsShift) & kH.cb.CountMask,
          qY = vY > 0 ? (HY - this.lagUs >>> 0) / vY / 1e3 : 0,
          BY = this.primed && vY <= 64 && qY <= 6e4;
        this.word = lY, this.lagUs = HY, this.primed = !0, QY && this.atDefault() && (BY && vY > 0 && this.lags.add(qY, vY), "paced" === bY ? this.frames.add("held") : "drawn" === bY && this.frames.add("drawn"))
      }
      onPeekHeld(YY) {
        YY && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & kH.cb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(YY) {
        return YY ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Tp)
      }
    }
    var kp = bY(5602),
      YZ = bY(1644),
      QZ = bY(2092),
      bZ = bY(7450);
    const lZ = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class HZ {
      constructor(YY) {
        this.deps = YY, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.hiddenAtMs = YY.startedHiddenAtMs, this.hiddenFromStart = YY.startedHiddenAtMs >= 0
      }
      visibilityChanged(YY, QY) {
        if (YY) return this.end(QY, !0), this.hiddenAtMs = QY, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const bY = QY - this.hiddenAtMs,
          lY = this.hiddenFromStart;
        this.hiddenAtMs = -1, this.hiddenFromStart = !1;
        const HY = this.deps.menuOpen(),
          vY = HY && !this.menuSeen;
        this.menuSeen ||= HY, !this.deps.sampled || bY < 1e3 || this.sent >= 5 || (this.show = {
          showMs: QY,
          hiddenMs: bY,
          startedHidden: lY,
          menuOpen: HY,
          firstMenuShow: vY,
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
      animationFrame(YY) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const QY = this.show;
        if (null !== QY) {
          if (QY.firstRafMs < 0) QY.firstRafMs = YY;
          else {
            const bY = YY - QY.lastRafMs;
            QY.firstGapMs < 0 && (QY.firstGapMs = bY), QY.longestGapMs = Math.max(QY.longestGapMs, bY)
          }
          QY.lastRafMs = YY, YY - QY.showMs >= 2e3 && this.end(YY, !1)
        }
      }
      frameRan(YY, QY) {
        const bY = this.show;
        null !== bY && ("skipped" === QY ? bY.frameSkipped = !0 : (0, bZ.d)(QY) && bY.coreRenderUs < 0 && (bY.coreRenderUs = YY.headerWord(kH.H.RenderUs)))
      }
      stop() {
        var YY, QY;
        null === (YY = this.show) || void 0 === YY || null === (QY = YY.longFrames) || void 0 === QY || QY.stop(), this.show = null
      }
      end(YY, QY) {
        const bY = this.show;
        if (null === bY) return;
        this.show = null, this.sent++;
        const lY = {
          hidden_ms: Math.round(bY.hiddenMs),
          window_ms: Math.round(YY - bY.showMs)
        };
        bY.firstRafMs >= 0 && (lY.show_to_first_raf_ms = Math.round(Math.max(0, bY.firstRafMs - bY.showMs))), bY.firstGapMs >= 0 && (lY.first_gap_ms = Math.round(bY.firstGapMs), lY.longest_gap_2s_ms = Math.round(bY.longestGapMs)), null !== bY.longFrames && (lY.loaf_blocking_2s_ms = Math.round(bY.longFrames.blockingBetween(bY.showMs, Math.min(YY, bY.showMs + 2e3))), bY.longFrames.stop()), bY.coreRenderUs >= 0 && (lY.core_render_us = bY.coreRenderUs), this.deps.send({
          values: lY,
          context: {
            client: "wasm",
            renderer: lZ[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== bY.lossesAtShow),
            frame_skipped: String(bY.frameSkipped),
            menu_open_at_show: String(bY.menuOpen),
            first_menu_show_this_page: String(bY.firstMenuShow),
            in_game: String(bY.inGame),
            rehid: String(QY),
            started_hidden: String(bY.startedHidden)
          }
        })
      }
    }

    function vZ() {
      var YY, QY;
      if ("undefined" === typeof PerformanceObserver || null === (YY = null === (QY = PerformanceObserver.supportedEntryTypes) || void 0 === QY ? void 0 : QY.includes("long-animation-frame")) || void 0 === YY || !YY) return null;
      const bY = [],
        lY = YY => {
          bY.push(...YY)
        },
        HY = new PerformanceObserver((YY => {
          lY(YY.getEntries())
        }));
      return HY.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(YY, QY) {
          lY(HY.takeRecords());
          let vY = 0;
          for (const lY of bY) lY.startTime + lY.duration > YY && lY.startTime < QY && (vY += lY.blockingDuration);
          return vY
        },
        stop() {
          HY.disconnect()
        }
      }
    }
    var qZ = bY(38217),
      BZ = bY(43302),
      VZ = bY(38210),
      yZ = bY(5576),
      pZ = bY(5619);
    const ZZ = {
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

    function fZ(YY) {
      return new CZ(YY)
    }
    class CZ {
      constructor(YY) {
        this.shell = YY, this.tracker = new wp.d, this.gpu = new Xp, this.pacing = new Jp, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new ap, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new kp.e(this.tracker, ((YY, QY, bY, lY) => {
          this.shell.mainStalled(YY, QY, bY, lY)
        }), (YY => this.shell.jU(YY))), this.showFrames = void 0, this.onVisibility = YY => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, YY.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(YY) {
          const QY = YZ.thisPageLoadSampled;
          let bY = 0;
          QY && "webgpu" !== YY.backend && YY.canvas.addEventListener("webglcontextlost", (() => {
            bY++
          }));
          return new HZ({
            sampled: QY,
            backend: YY.backend,
            menuOpen: QZ.w,
            inGame: () => YY.inGame(),
            renderLosses: () => bY + Np.I.inPage(),
            startedHiddenAtMs: document.hidden ? performance.now() : -1,
            longFrames: vZ,
            send: YY => {
              let {
                values: QY,
                context: bY
              } = YY;
              (0, YZ.logClientMeasurement)("tab_show_frames", QY, bY)
            }
          })
        }(YY), (0, qZ.d)(YY.backend, YY.canvas, YY.adapterVendor), this.tracker.start((() => !YY.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, yZ.d)("wasm", (() => {
          const {
            n: QY,
            sampleCount: bY
          } = (0, BZ.g)();
          return `${YY.backend}, quality steps aim at up to ${pZ.e.target.maxFps} fps, pixel n ${QY}, msaa ${bY}`
        }), (QY => {
          QY.setLoadCounts(YY.readLoadCounts), this.frameDebug = QY
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(YY) {
        var QY;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(YY), this.tracker.onAnimationFrame(YY), null === (QY = this.frameDebug) || void 0 === QY || QY.animationFrame()
      }
      sendsWent(YY, QY, bY) {
        this.ping.onFrame(YY.headerWord(kH.H.PingSent), QY), this.sendsStartMs = QY, this.sendsEndMs = bY
      }
      frameRan(YY, QY, bY, lY) {
        var HY;
        this.ping.onFrame(YY.headerWord(kH.H.PingSent), bY);
        const vY = this.tracker;
        this.pacing.onFrame(YY, vY.isSampling(), lY);
        const qY = YY.headerWord(kH.H.TickUs) / 1e3 + (0, yv.L)();
        var BY;
        (vY.eD(qY), this.showFrames.frameRan(YY, lY), null === (HY = this.frameDebug) || void 0 === HY || HY.wasmFrame(YY, QY, bY, lY, vY.isSampling(), qY), null !== this.game) && (null === (BY = this.frameDebug) || void 0 === BY || BY.inGame());
        const VY = this.sendsStartMs >= QY ? this.sendsEndMs - this.sendsStartMs : 0,
          yY = Math.max(0, bY - QY - qY - VY);
        if ("drawn" !== lY) return void("paced" === lY ? (this.pacedCpuMs += yY, this.mainStall.paced()) : "skipped" === lY && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(QY), vY.onFrameStart(QY);
        this.gpu.onFrame(YY.headerWord(kH.H.GpuSampled), YY.headerWord(kH.H.GpuTimed), YY.headerWord(kH.H.GpuFrameUs), vY.isSampling()) && vY.onGpuSampleStarted(), vY.onFrameCpu(yY + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(QY)
      }
      framePaced() {
        var YY;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (YY = this.frameDebug) || void 0 === YY || YY.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const YY of this.timers) clearInterval(YY);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const YY = this.shell.joinedGame();
        if (YY !== this.game) {
          const bY = null === this.game;
          var QY;
          if (this.game = YY, null !== YY) null === (QY = this.frameDebug) || void 0 === QY || QY.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, bY ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== YY
      }
      countFpsFrame(YY) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = YY
        }
        this.fpsFrames++;
        const QY = YY - this.fpsSpanStartMs;
        if (!(QY < Op.d)) {
          if (!document.hidden) {
            const bY = 1e3 * this.fpsFrames / QY;
            this.firstSpanFps ??= bY, this.initialFps = this.firstSpanFps, this.fpsOverTime = bY, (0, Mp.g)(bY, YY)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = YY
        }
      }
      flush() {
        const YY = this.followGame(),
          {
            cpuFrameMs: QY,
            refreshHz: bY,
            cpuBottleneck: lY,
            frameIntervalCv: HY,
            ...vY
          } = this.tracker.snapshotAndReset(),
          qY = this.shell.inGame(),
          BY = qY && this.inGameAtLastFlush,
          VY = BY ? vY : (0, hp.i)(vY),
          yY = this.pacing.snapshotAndReset(BY);
        this.inGameAtLastFlush = qY, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const pY = this.shell.shaderPackSpotFrames(),
          ZY = this.spotFramesAtLastFlush,
          fY = null !== pY && null !== ZY && pY !== ZY && pY > 0;
        if (this.spotFramesAtLastFlush = pY, !YY || !this.shell.canSend()) return;
        const oY = performance.now(),
          xY = (0, ip.u)((0, ip.q)(oY), this.unsentPage),
          KY = function(YY, QY, bY, lY, HY, vY, qY, BY) {
            var VY, yY, pY, ZY, fY;
            let CY = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
            const oY = {},
              {
                canvas: FY
              } = YY,
              xY = (0, zp.e)({
                refreshHz: QY.refreshHz,
                msaa: YY.msaa(),
                autoMsaaOff: (0, VZ.b)()
              });
            for (const KY of (0, rp.g)()) {
              const eY = KY.name;
              let DY;
              if ((0, jp.hb)(eY)) DY = (0, ip.c)(eY);
              else if ((0, ip.f)(eY)) DY = BY[eY];
              else if ((0, zp.i)(eY)) DY = xY[eY];
              else switch (eY) {
                case "fps":
                  DY = lY;
                  break;
                case "aV":
                  DY = HY;
                  break;
                case "JV":
                  DY = (0, yp.s)((0, BZ.g)().n);
                  break;
                case "kV":
                  DY = Math.max(FY.width, FY.height);
                  break;
                case "Yy":
                  DY = Math.min(FY.width, FY.height);
                  break;
                case "Qy":
                  DY = navigator.hardwareConcurrency || null;
                  break;
                case "ly":
                  DY = (0, BB.getWebGpuSupported)();
                  break;
                case "Hy":
                  DY = null === YY.fallbackReason ? null : ZZ[YY.fallbackReason];
                  break;
                case "vy":
                  DY = QY.cpuFrameMs;
                  break;
                case "qy":
                  DY = QY.refreshHz;
                  break;
                case "By":
                  DY = QY.cpuBottleneck;
                  break;
                case "Vy":
                  DY = QY.frameIntervalCv;
                  break;
                case "yy":
                  DY = QY.frameMs;
                  break;
                case "py":
                  DY = QY.tickMs;
                  break;
                case "Ky":
                  DY = QY.mainBusyShare;
                  break;
                case "ey":
                  DY = QY.mainProbeDelayMs;
                  break;
                case "Zy":
                  DY = QY.longAnimationFramesPerMin;
                  break;
                case "Cy":
                  DY = QY.longAnimationFrameTimeShare;
                  break;
                case "oy":
                  DY = QY.longAnimationFrameScriptShare;
                  break;
                case "Fy":
                  DY = QY.framesOver50msPerMin;
                  break;
                case "xy":
                  DY = QY.framesOver100msPerMin;
                  break;
                case "Dy":
                  DY = QY.gpuPassMs;
                  break;
                case "Gy":
                  DY = QY.gpuSubmitToDoneMs;
                  break;
                case "Ay":
                  DY = bY.lagP50Ms;
                  break;
                case "Ly":
                  DY = bY.lagP90Ms;
                  break;
                case "my":
                  DY = bY.heldShare;
                  break;
                case "Ey":
                  DY = (0, Pp.l)(vY);
                  break;
                case "SV":
                  DY = qY;
                  break;
                case "Py":
                case "jy":
                case "hy":
                case "wy":
                case "gy":
                case "zy":
                case "iy":
                case "uy":
                case "Oy":
                case "Wy":
                case "ty":
                case "Uy":
                case "Ny":
                case "Iy":
                case "ny":
                  DY = null;
                  break;
                case "qp":
                  DY = (0, BB.getPlatformType)();
                  break;
                case "Bp":
                  DY = (0, BB.getGpuVendor)();
                  break;
                case "Vp":
                  DY = sp.c[YY.backend];
                  break;
                case "yp":
                  DY = (0, tp.c)();
                  break;
                case "pp":
                  DY = (0, BB.getOperatingSystem)();
                  break;
                case "Zp":
                  DY = (0, BB.getTrafficSource)();
                  break;
                case "fp":
                  DY = null !== (VY = Rb.d.get("gameEntrySource")) && void 0 !== VY ? VY : cp.j;
                  break;
                case "Cp":
                  DY = null !== (yY = QY.frameLimiter) && void 0 !== yY ? yY : cp.j;
                  break;
                case "Fp":
                  DY = (0, dp.j)();
                  break;
                case "xp":
                  DY = null !== (pY = (0, gp.g)()) && void 0 !== pY ? pY : cp.j;
                  break;
                case "Kp":
                  DY = (0, dp.c)(FY.width, FY.height);
                  break;
                case "ep":
                  DY = (0, rp.k)(-(new Date).getTimezoneOffset());
                  break;
                case "jp":
                  DY = null !== (ZY = YY.fallbackReason) && void 0 !== ZY ? ZY : cp.j;
                  break;
                case "wp":
                  DY = "ready";
                  break;
                case "dp":
                  DY = (0, BB.getSoftwareRenderer)();
                  break;
                case "Gp":
                  DY = (0, Ep.d)();
                  break;
                case "Ap":
                  DY = (0, Up.g)().replayState;
                  break;
                case "Lp":
                  DY = (0, Up.g)().replaySelection;
                  break;
                case "mp":
                  DY = null !== YY.shaderPackReach() ? "true" : "false";
                  break;
                case "Pp":
                  DY = Ip.shaderPackPage.presetLabel(null !== YY.shaderPackReach());
                  break;
                case "rp": {
                  const QY = YY.shaderPackImpl();
                  DY = null === QY ? "none" : (0, np.g)(QY, CY);
                  break
                }
                case "gp":
                  DY = null !== (fY = YY.shaderPackReach()) && void 0 !== fY && fY.sceneDepth ? "true" : "false";
                  break;
                case "zp": {
                  const QY = YY.shaderPackReach();
                  DY = null !== QY && void 0 !== QY && QY.sunShadow ? "all" : null !== QY && void 0 !== QY && QY.airShadow ? "air" : "none";
                  break
                }
                case "Op":
                  DY = Np.F;
                  break;
                case "sp":
                  DY = (0, ip.h)();
                  break;
                case "np":
                  DY = Wp.d;
                  break;
                case "Dp": {
                  const QY = YY.wW();
                  DY = null === QY ? cp.j : String(QY);
                  break
                }
                case "cp":
                case "hp":
                  DY = cp.j;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${eY}`)
              }
              if (void 0 === DY) throw new Error(`Metric ${eY} has no value`);
              oY[eY] = DY
            }
            return oY
          }(this.shell, {
            cpuFrameMs: QY,
            refreshHz: bY,
            cpuBottleneck: lY,
            frameIntervalCv: HY,
            ...VY
          }, yY, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), xY, fY);
        if (eY = this.shell.writeCmd, DY = CY.yd, GY = function(YY) {
            const QY = (0, Gb.d)((0, kl.g)(YY)),
              bY = new Uint8Array(FY.ee.BYTES + QY.length);
            return new DataView(bY.buffer).setUint16(0, kl.c.AnalyticsUpdate, !0), bY.set(QY, FY.ee.BYTES), bY
          }(KY), (0, Sl.e)(), !eY(FY.o.Send, DY, GY)) return this.unsentPage = xY, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var eY, DY, GY;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Pp.h), (0, ip.p)(KY, "wasm", oY)
      }
    }
    var oZ = bY(55),
      FZ = bY(1843),
      xZ = bY(4665),
      KZ = bY(1273),
      eZ = bY(802),
      DZ = bY(41691),
      GZ = bY(7484);
    const AZ = new Set(["forward", "backward", "left", "right"].flatMap((YY => oZ.j[YY]))),
      LZ = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class mZ {
      constructor(YY) {
        this.deps = YY, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(YY, QY, bY) {
        const lY = PZ(YY, QY);
        !this.reported && null !== lY && this.deps.inTouchLayout() && (this.held.add(lY), this.keys.add(`${YY||"none"}/${QY}`), this.since ??= bY)
      }
      keyUp(YY, QY) {
        const bY = PZ(YY, QY);
        null !== bY && this.held.delete(bY), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(YY) {
        if (this.reported || null === this.since) return;
        const QY = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === QY) return void this.releaseAll();
        if (YY - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, QY)), this.padInHold ||= this.deps.padActive(), YY - this.since < 1500) return;
        const bY = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, bY || this.stillHolds++, (bY || this.stillHolds >= 3) && (this.reported = !0, this.deps.HZ({
          moved: bY,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (bY ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function PZ(YY, QY) {
      if ("" !== YY) return AZ.has(YY) ? YY : null;
      const bY = QY.toLowerCase();
      return LZ.has(bY) ? bY : null
    }

    function rZ() {
      const YY = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((YY => YY ? [YY.id.slice(0, 60)] : []));
      return YY.length > 0 ? YY.join(" | ") : "none"
    }

    function jZ(YY) {
      const QY = YY.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, YZ.logClientLineFromEveryPage)(QY, {
        ...(0, KZ.b)(),
        client: "wasm",
        keys: YY.keys.slice(0, 120),
        holds: String(YY.holds),
        max_speed: YY.maxSpeed.toFixed(2),
        active_device: Rb.d.get("activeInputDevice"),
        pads: rZ().slice(0, 160),
        pad_holds: String(YY.padHolds),
        focused: String(document.hasFocus()),
        site: eZ.siteUsed,
        mobile: String((0, BB.isMobile)()),
        yp: (0, tp.c)(),
        android: String((0, xZ.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, xZ.f)(navigator.userAgent))
      })
    }

    function cZ(YY) {
      const QY = new mZ({
        speed: () => function(YY) {
          if (null === YY || void 0 === YY || !YY.isCoreRunning || !YY.localPlayerAlive()) return null;
          const QY = YY.api.apiView;
          return Math.hypot(FY.v.localVel(QY, 0, 0), FY.v.localVel(QY, 0, 2))
        }(YY()),
        inTouchLayout: () => Rb.d.get("isTouchScreen") && "inGame" === Rb.d.get("gameState") && !(0, QZ.w)(),
        joystickPushed: DZ.i,
        padActive: FZ.k,
        HZ: jZ
      });
      let bY = 0;
      const lY = () => {
          window.clearInterval(bY), bY = 0
        },
        HY = YY => {
          YY.repeat || (0, GZ.d)(YY.target) || (QY.keyDown(YY.code, YY.key, performance.now()), QY.timing && 0 === bY && (bY = window.setInterval((() => {
            QY.sample(performance.now()), QY.done ? BY() : QY.timing || lY()
          }), 100)))
        },
        vY = YY => {
          QY.keyUp(YY.code, YY.key)
        },
        qY = () => {
          QY.releaseAll()
        };
      window.addEventListener("keydown", HY, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", vY, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", qY);
      const BY = () => {
        lY(), window.removeEventListener("keydown", HY, {
          capture: !0
        }), window.removeEventListener("keyup", vY, {
          capture: !0
        }), window.removeEventListener("blur", qY)
      };
      return BY
    }
    var hZ = bY(44509);

    function wZ(YY, QY, bY) {
      const lY = new Map;
      return function(YY, QY, bY) {
        var lY, HY, vY, qY, BY, VY, yY;
        const pY = (0, hZ.e)(YY, QY, bY[0], bY[1], bY[2]),
          ZY = pY ? null !== (lY = pY.textCell) && void 0 !== lY ? lY : pY.rect.anchor : bY,
          fY = QY(ZY[0], ZY[1], ZY[2]);
        return {
          pos: [bY[0], bY[1], bY[2]],
          noticeboardSpan: pY && {
            width: pY.rect.width,
            height: pY.rect.height
          },
          text: null !== (HY = null === fY || void 0 === fY || null === (vY = fY.persisted) || void 0 === vY || null === (qY = vY.shared) || void 0 === qY ? void 0 : qY.text) && void 0 !== HY ? HY : "",
          textSize: null !== (BY = null === fY || void 0 === fY || null === (VY = fY.persisted) || void 0 === VY || null === (yY = VY.shared) || void 0 === yY ? void 0 : yY.textSize) && void 0 !== BY ? BY : null
        }
      }(((YY, bY, lY) => QY.yq(YY, bY, lY)), ((QY, bY, HY) => {
        const vY = `${QY},${bY},${HY}`;
        return lY.has(vY) || lY.set(vY, (0, Ul.d)(YY, QY, bY, HY)), lY.get(vY)
      }), bY)
    }

    function dZ(YY) {
      if (YY === xq.d) return 0;
      const QY = (0, Gq.c)(YY);
      if (void 0 !== QY && QY <= Vv.MAX_BLOCK_ID) return QY;
      const bY = (0, Gq.c)(YY.split("|")[0]);
      if (void 0 !== bY && bY <= Vv.MAX_BLOCK_ID && (0, Vv.rootMetaDescOf)(bY) === YY) return bY;
      throw new Error(`Invalid block name. You sent ${YY}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var gZ = bY(43296);

    function zZ(YY) {
      const QY = null !== YY && 0 !== (FY.v.playerFlags(YY.api.apiView, 0) & FY.Od.CursorAim);
      QY !== (0, gZ.f)() && (0, gZ.t)(QY, null !== YY)
    }

    function iZ(YY) {
      return (0, mv.e)(Pv.E, YY)
    }
    var uZ = bY(43506);
    const OZ = new class {
      constructor(YY) {
        this.importGame = YY, this.loads = new Map, this.loaded = new Map
      }
      load(YY) {
        const QY = (0, vY.Wb)(YY);
        if (!qY.has(QY)) return Promise.resolve(void 0);
        let bY = this.loads.get(QY);
        return bY || (bY = this.importGame(QY).then((YY => {
          const bY = YY.default;
          if ("function" !== typeof bY) throw new Error(`${QY}'s client code has no default-exported factory`);
          return this.loaded.set(QY, bY), bY
        })).catch((YY => {
          throw this.loads.delete(QY), YY
        })), this.loads.set(QY, bY)), bY
      }
      loadedFactory(YY) {
        const QY = (0, vY.Wb)(YY);
        if (!qY.has(QY)) return;
        const bY = this.loaded.get(QY);
        if (!bY) throw new Error(`${QY}'s client code started before it loaded`);
        return bY
      }
    }((YY => bY(54405)(`./${YY}/${YY}Client`)));
    let WZ = null,
      tZ = null;
    async function EZ(YY) {
      WZ ??= Promise.all([bY.e(126), bY.e(37)]).then((() => bY(65574))).then((YY => {
        tZ = YY.createDefaultClientPlugins
      }), (YY => {
        throw WZ = null, YY
      })), await Promise.all([OZ.load(YY), WZ])
    }

    function UZ(YY) {
      YY.load(new Wl(Hq, new Bq))
    }
    let NZ = !1;
    const IZ = new WeakMap;

    function sZ(YY) {
      try {
        YY()
      } catch (QY) {
        console.error("[bloxd-wasm-client] a session-end step failed", QY)
      }
    }

    function nZ(YY, QY) {
      ! function() {
        var YY, QY;
        Qq.Howler.volume();
        const bY = Qq.Howler;
        null === (YY = bY._autoResume) || void 0 === YY || YY.call(bY), null === (QY = bY._autoSuspend) || void 0 === QY || QY.call(bY)
      }();
      const bY = new AY(QY.core, QY.memory, QY.audio);
      let vY;
      try {
        vY = new hq(bY, QY.options)
      } catch (fY) {
        return YY.crash(dq.F, fY), null
      }(0, yY.c)(wq(bY, vY));
      const qY = new Ny({
        running: YY,
        api: bY,
        core: QY.core,
        memory: QY.memory,
        staleOr: QY.staleOr,
        reportFault: QY.reportReplayFault,
        options: QY.options,
        sessionInfo: QY.sessionInfo,
        replayShaderPack: QY.replayShaderPack
      });
      (0, yv.B)();
      const ZY = new nv({
        api: bY,
        tables: vY,
        sessionInfo: QY.sessionInfo,
        gameFactory: YY => OZ.loadedFactory(YY),
        defaultPlugins: (YY, QY, bY, lY) => {
          if (null === tZ) throw new Error("The default plugins started before they loaded");
          return tZ(YY, QY, bY, lY)
        },
        serverOptions: QY.options,
        onNetEvent: YY => {
          qY.netEvent(YY), QY.onNetEvent(YY)
        },
        playSound: (YY, bY, lY, HY, vY, qY, BY) => QY.audio.playGame(YY, bY, lY, HY, vY, qY, BY),
        preloadSounds: YY => {
          QY.audio.preload(hl(YY))
        },
        onSessionEnd: () => {
          sZ(HY.o), sZ(oq), sZ((() => {
            lY.c.closeDialog()
          })), sZ((() => {
            QY.audio.endSession()
          }))
        },
        beforeWrite: QY.beforeWrite,
        beforeOp: QY.beforeOp,
        cameraScreen: Cq,
        showCameraFacing: Fq,
        reportCameraFault: QY.reportCameraFault,
        onEventOverflow: QY.onEventOverflow,
        screenBandY: VY.j,
        replayEntities: qY.entityHooks,
        hasPackModel: QY.hasPackModel,
        connectionSuspended: QY.connectionSuspended
      });
      return ZY.attach(YY), IZ.set(ZY, qY), Tv(ZY.items, QY.audio), QY.audio.preload(hl(kv)),
        function(YY) {
          YY.setClientFreeCameraGrant("isDev", !1);
          const QY = QY => {
            YY.setClientFreeCameraGrant("hasDeveloperRank", QY.playerHasRank("developer"))
          };
          aZ.set(YY, (0, BY.p)("userContextUpdated", QY))
        }(ZY), NZ || (NZ = !0, (0, BY.p)("appManagerUpdated|menuStack", (YY => {
          0 === YY.length && (0, pY.r)().includes(pY.h) && (0, pY.u)(pY.h)
        }))), ZY
    }

    function MZ(YY) {
      try {
        YY.closeGame()
      } finally {
        var QY, bY;
        null === (QY = IZ.get(YY)) || void 0 === QY || QY.stop(), IZ.delete(YY), null === (bY = aZ.get(YY)) || void 0 === bY || bY(), aZ.delete(YY)
      }
    }
    const aZ = new WeakMap
  },
  43302: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => LY,
      g: () => fY,
      j: () => DY,
      l: () => AY,
      p: () => GY,
      s: () => mY
    });
    var lY = bY(878),
      HY = bY(16),
      vY = bY(18),
      qY = bY(5615),
      BY = bY(1636),
      VY = bY(38210),
      yY = bY(997),
      pY = bY(105),
      ZY = bY(869);

    function fY() {
      var YY;
      const QY = (0, qY.z)(),
        bY = function(YY, QY) {
          return {
            sampleCount: YY.antiAliasing ? 4 : 1,
            n: (0, qY.q)(YY.pixelScale, QY),
            pixelated: (0, qY.o)(YY.pixelSmoothing)
          }
        }(HY.d.get("clientEscMenuOptions"), QY);
      return bY.sampleCount > 1 && (0, VY.b)() && (bY.sampleCount = 1), bY.n = null !== (YY = (0, VY.s)()) && void 0 !== YY ? YY : bY.n, lY.k.includes((0, pY.getSoftwareRenderer)()) && (bY.sampleCount = 1, bY.n = Math.max(bY.n, (0, qY.q)(ZY.o.pixelScale, QY))), bY
    }
    let CY = null,
      oY = null;
    const FY = new Set;
    let xY = null;

    function KY() {
      for (const YY of FY) YY()
    }

    function eY() {
      if (null === CY) {
        const YY = document.createElement("div");
        YY.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", YY.setAttribute("aria-hidden", "true"), document.body.append(YY), oY = YY, CY = new qY.b(YY, KY)
      }
      return CY
    }

    function DY(YY) {
      const QY = (0, qY.k)(),
        [bY, lY] = eY().size(QY);
      return (0, qY.h)(bY, lY, QY, YY.n)
    }

    function GY(YY) {
      var QY, bY, lY, HY;
      const vY = (0, qY.k)(),
        [VY, yY] = eY().size(vY);
      if (VY <= 0 || yY <= 0) return null;
      const pY = (0, qY.h)(VY, yY, vY, fY().n);
      return (0, qY.d)(YY, pY), YY.style.left = `${null!==(QY=null===(bY=xY)||void 0===bY?void 0:bY.rect.left)&&void 0!==QY?QY:0}px`, YY.style.top = `${null!==(lY=null===(HY=xY)||void 0===HY?void 0:HY.rect.top)&&void 0!==lY?lY:0}px`, (0, BY.jb)(YY.style, xY), pY
    }

    function AY(YY) {
      xY = YY, eY(), (0, BY.ab)(oY.style, YY, ""), KY()
    }

    function LY(YY, QY) {
      YY.style.imageRendering = (0, qY.C)(QY.pixelated)
    }

    function mY(YY, QY) {
      const bY = (0, vY.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          LY(YY, fY()), QY()
        })),
        lY = (0, VY.A)(QY),
        HY = (0, yY.q)(QY);
      return eY(), FY.add(QY), () => {
        bY(), lY(), HY(), FY.delete(QY)
      }
    }
  },
  43383: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY,
      c: () => LY,
      e: () => pY,
      g: () => wY,
      k: () => CY,
      l: () => hY,
      n: () => cY,
      q: () => gY,
      s: () => zY,
      u: () => jY
    });
    var lY = bY(3230),
      HY = bY(5570);
    const vY = 8388608,
      qY = 65536;
    const BY = 1e3,
      VY = 3e4;
    class yY extends Error {
      constructor(YY, QY, bY) {
        super(`${"fetch"===YY?"fetching":"decoding"} ${QY} failed`, bY), this.stage = YY, this.source = QY, this.name = "ShellImageError"
      }
    }
    async function pY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.E,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return oY(await ZY(YY, QY), "string" === typeof YY ? YY : null, bY)
    }
    async function ZY(YY, QY) {
      if ("string" !== typeof YY) return YY;
      try {
        return await QY(YY)
      } catch (bY) {
        throw new yY("fetch", YY, {
          cause: bY
        })
      }
    }
    let fY = null;

    function CY(YY) {
      fY = YY
    }
    async function oY(YY, QY, bY) {
      const lY = fY,
        HY = null === lY ? 0 : performance.now();
      let vY, qY = 0;
      try {
        const QY = new Blob([YY.slice()], {
            type: "image/png"
          }),
          HY = createImageBitmap(QY, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: bY
          });
        qY = null === lY ? 0 : performance.now(), vY = await HY
      } catch (BY) {
        throw new yY("decode", null !== QY && void 0 !== QY ? QY : `${YY.byteLength} bytes`, {
          cause: BY
        })
      }
      if (null !== lY) try {
        lY({
          url: QY,
          bytes: YY.byteLength,
          width: vY.width,
          height: vY.height,
          startMs: HY,
          returnedMs: qY,
          resolvedMs: performance.now()
        })
      } catch (VY) {
        console.warn("an image decode listener threw", VY)
      }
      return vY
    }
    let FY = null;
    const xY = new Map;
    let KY = 1;
    const eY = new Map,
      DY = new Map,
      GY = new Map;
    let AY = null;

    function LY(YY) {
      var QY;
      if (FY = YY, null !== YY) {
        null === (QY = YY.bYY) || void 0 === QY || QY.call(YY, rY);
        for (const [QY, bY] of xY) mY(YY, QY, bY);
        xY.clear()
      }
    }

    function mY(YY, QY, bY) {
      eY.has(QY) && void 0 !== YY.vYY ? YY.vYY(QY, bY) : YY.lYY(QY, bY)
    }

    function PY(YY, QY) {
      FY ? mY(FY, YY, QY) : xY.set(YY, QY)
    }

    function rY(YY) {
      const QY = eY.get(YY);
      void 0 === QY || QY.decoding || (QY.decoding = !0, oY(QY.bytes, QY.url, QY.orientation).then((bY => {
        QY.decoding = !1, eY.get(YY) === QY ? (QY.failures = 0, PY(YY, bY)) : bY.close()
      }), (bY => {
        QY.decoding = !1, QY.failures++, 1 === QY.failures && console.warn(`shellImages: decoding image ${YY} again failed; trying again until it decodes`, bY), setTimeout((() => {
          rY(YY)
        }), Math.min(BY * 2 ** (QY.failures - 1), VY))
      })))
    }

    function jY() {
      var YY;
      return "function" === typeof(null === (YY = FY) || void 0 === YY ? void 0 : YY.bbY)
    }

    function cY(YY, QY, bY) {
      const lY = FY;
      if (void 0 === (null === lY || void 0 === lY ? void 0 : lY.bbY)) return null;
      const HY = KY++;
      return lY.bbY(HY, QY, bY, YY), HY
    }

    function hY(YY) {
      const QY = KY++;
      return PY(QY, YY), QY
    }
    async function wY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY.E,
        HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (vY && "string" === typeof QY && function() {
          if (null === AY) {
            if ("undefined" === typeof window) return !1;
            let YY = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === YY) try {
              YY = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            AY = "off" !== YY
          }
          return AY
        }()) {
        const lY = function(YY, QY, bY, lY) {
          const HY = `${bY} ${YY}`,
            vY = DY.get(HY);
          if (void 0 === vY) {
            const vY = {
              key: HY,
              holders: new Set([lY]),
              loaded: dY(YY, QY, bY, !0)
            };
            return DY.set(HY, vY), vY.loaded.then((YY => {
              GY.set(YY.id, vY)
            }), (() => {
              DY.get(HY) === vY && DY.delete(HY)
            })), vY.loaded
          }
          if (vY.holders.has(lY)) return null;
          return vY.holders.add(lY), vY.loaded.catch((() => dY(YY, QY, bY, !0)))
        }(QY, bY, HY, YY);
        if (null !== lY) return lY
      }
      return dY(QY, bY, HY, vY)
    }
    async function dY(YY, QY, bY, lY) {
      const BY = "string" === typeof YY ? YY : null,
        VY = await ZY(YY, QY),
        yY = await oY(VY, BY, bY),
        {
          width: pY,
          height: fY
        } = yY,
        CY = KY++;
      return lY && pY * fY * 4 >= ((0, HY.g)() ? qY : vY) && eY.set(CY, {
        bytes: VY.slice(),
        url: BY,
        orientation: bY,
        decoding: !1,
        failures: 0
      }), PY(CY, yY), {
        id: CY,
        width: pY,
        height: fY
      }
    }

    function gY(YY, QY) {
      const bY = GY.get(QY);
      void 0 !== bY && (!bY.holders.delete(YY) || bY.holders.size > 0) || iY(QY)
    }

    function zY(YY) {
      const QY = GY.get(YY);
      void 0 !== QY && QY.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${YY} is shared: releaseHeldImage releases it once its last holder does`) : iY(YY)
    }

    function iY(YY) {
      var QY;
      const bY = GY.get(YY);
      void 0 !== bY && (GY.delete(YY), DY.get(bY.key) === bY && DY.delete(bY.key)), eY.delete(YY);
      const lY = xY.get(YY);
      if (lY) return lY.close(), void xY.delete(YY);
      null === (QY = FY) || void 0 === QY || QY.qYY(YY)
    }
  },
  37777: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      h: () => BY,
      k: () => qY,
      l: () => HY,
      p: () => lY
    });
    const lY = {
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
      HY = "/textures/dayNight/sun.png",
      vY = "/textures/dayNight/moon.png",
      qY = "/textures/dayNight/stars",
      BY = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38385: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      i: () => qY,
      m: () => yY,
      p: () => VY
    });
    var lY = bY(446);
    const HY = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      vY = {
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

    function qY(YY) {
      var QY;
      return null !== (QY = vY[YY]) && void 0 !== QY ? QY : {
        translationKey: ""
      }
    }
    const BY = {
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

    function VY(YY) {
      return HY.includes(YY)
    }

    function yY(YY) {
      var QY;
      return !0 === (null === YY || void 0 === YY || null === (QY = YY.customAttributes) || void 0 === QY ? void 0 : QY.cannotEnchant)
    }

    function pY(YY) {
      const QY = Math.sin(YY / 80),
        bY = YY => {
          if (YY <= 0) return 0;
          if (YY > 1) return 1;
          let QY = 0;
          const bY = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let lY = 0; lY < bY.length; lY++) {
            QY += (lY % 2 === 0 ? 1 : -1) * bY[lY] * Math.pow(YY, 2 + lY) / (2 + lY)
          }
          return 72 * QY
        },
        lY = .3 - .78 * QY,
        HY = .5 - .78 * QY,
        vY = .6 - .7 * QY,
        qY = .8 - .6 * QY;
      let BY = bY(lY),
        VY = bY(HY) - BY,
        yY = bY(vY) - VY - BY,
        pY = bY(qY) - yY - VY - BY;
      lY < .041 && (VY /= 1 - BY, yY /= 1 - BY, pY /= 1 - BY, BY = 0), HY < .041 && (BY /= 1 - VY, yY /= 1 - VY, pY /= 1 - VY, VY = 0), vY < .041 && (BY /= 1 - yY, VY /= 1 - yY, pY /= 1 - yY, yY = 0), qY < .041 && (BY /= 1 - pY, VY /= 1 - pY, yY /= 1 - pY, pY = 0);
      return {
        commonProb: BY,
        uncommonProb: VY,
        rareProb: yY,
        epicProb: pY,
        legendaryProb: 1 - (pY + yY + VY + BY)
      }
    }

    function ZY(YY, QY) {
      const {
        min: bY,
        max: HY
      } = BY[YY][QY], vY = lY.d.sampleUniformIntDistribution(bY, HY, "includeMax");
      return {
        ...pY(vY),
        level: vY
      }
    }
  },
  45544: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      e: () => vY,
      f: () => BY,
      h: () => qY,
      i: () => yY
    });
    const lY = 64,
      HY = 8e3,
      vY = 20,
      qY = 10,
      BY = 5e3,
      VY = BY + 3e3;

    function yY(YY, QY) {
      const bY = JSON.stringify(QY);
      return 0 === YY.length || YY.length > lY || bY.length > HY ? (console.error(`Not sending game message ${JSON.stringify(YY.slice(0,lY))}: its type must be 1-${lY} characters and its data's JSON at most ${HY} (${bY.length})`), null) : {
        dV: YY,
        gV: bY
      }
    }
  },
  54405: (YY, QY, bY) => {
    var lY = {
      "./bedwars/bedwarsClient": [65614, 138, 139, 207, 11],
      "./bridgeBattle/bridgeBattleClient": [65712, 12],
      "./buildAFactory2/buildAFactory2Client": [65717, 98, 101, 100, 102, 99, 203, 13],
      "./carDash/carDashClient": [65761, 102, 14],
      "./classic/classicClient": [65770, 15],
      "./classic/smp2/smp2Client": [65777, 16],
      "./clutch/clutchClient": [65797, 17],
      "./containmentBreach/containmentBreachClient": [65799, 18],
      "./cooking/cookingClient": [65952, 19],
      "./defusal/defusalClient": [65957, 20],
      "./frontline/frontlineClient": [65960, 98, 101, 100, 102, 99, 272, 21],
      "./goalRush/goalRushClient": [65984, 22],
      "./greenville/greenvilleClient": [65988, 202, 250, 23],
      "./hideseek/hideseekClient": [66080, 24],
      "./luckyBedwars/luckyBedwarsClient": [66089, 138, 139, 207, 25],
      "./murderMystery/murderMysteryClient": [66093, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66097, 27],
      "./oneBlock/oneBlockClient": [66102, 28],
      "./plots/plotsClient": [66120, 343, 203, 29],
      "./pvpCiv/pvpCivClient": [66193, 30],
      "./secretSanta/secretSantaClient": [66200, 202, 31],
      "./shooting/shootingClient": [66213, 139, 272, 32],
      "./skyIslands/skyIslandsClient": [66219, 33],
      "./skyblock/skyblockClient": [66221, 101, 308, 126, 250, 34],
      "./snowballForts/snowballFortsClient": [66318, 202, 35],
      "./tsunami/tsunamiClient": [66325, 36]
    };

    function HY(YY) {
      if (!bY.o(lY, YY)) return Promise.resolve().then((() => {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }));
      var QY = lY[YY],
        HY = QY[0];
      return Promise.all(QY.slice(1).map(bY.e)).then((() => bY(HY)))
    }
    HY.keys = () => Object.keys(lY), HY.id = 54405, YY.exports = HY
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);