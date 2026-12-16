export const id = 84;
export const ids = [84];
export const modules = {
  46422: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw
    });
    var Fw = Uw(166),
      Dw = Uw(44838);

    function uw(ww, Pw) {
      return "pet" === ww || "aura" === ww ? (0, Dw.d)(Pw, ww) : null
    }

    function jw(ww, Pw) {
      var Uw, uw, jw;
      return null !== (Uw = null !== (uw = (0, Fw.e)(ww, Pw)) && void 0 !== uw ? uw : null === (jw = (0, Dw.f)(Pw)) || void 0 === jw ? void 0 : jw.ownInFirstPerson) && void 0 !== Uw && Uw
    }
  },
  42031: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw, Fw) {
      return !(Uw && !ww.aimable) && (!Pw || ww.gun && "head" !== Fw)
    }

    function Dw(ww) {
      return Math.max(.1 * ww, 1)
    }

    function uw(ww, Pw) {
      return !ww && Pw
    }
    Uw.d(Pw, {
      d: () => uw,
      f: () => Dw,
      g: () => Fw
    })
  },
  42033: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => jw
    });
    let Fw = null;
    const Dw = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      uw = {
        crosshairAccuracy: ww => {
          const Pw = Dw.crosshairAccuracy.at(-1);
          Pw ? Pw.hook(ww) : Fw = ww
        },
        turnDamageIndicators: ww => {
          var Pw;
          null === (Pw = Dw.turnDamageIndicators.at(-1)) || void 0 === Pw || Pw.hook(ww)
        },
        turnSoundCues: ww => {
          var Pw;
          null === (Pw = Dw.turnSoundCues.at(-1)) || void 0 === Pw || Pw.hook(ww)
        }
      };

    function jw(ww, Pw) {
      const Uw = {
          hook: Pw
        },
        jw = Dw[ww];
      if (jw.push(Uw), "crosshairAccuracy" === ww && null !== Fw) {
        const ww = Fw;
        Fw = null, uw.crosshairAccuracy(ww)
      }
      return () => {
        const ww = jw.indexOf(Uw); - 1 !== ww && jw.splice(ww, 1)
      }
    }

    function pw() {
      return uw
    }
  },
  38617: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => ow,
      j: () => Lw,
      l: () => pw
    });
    var Fw = Uw(127),
      Dw = Uw(2372);
    const uw = ".bloxdreplay",
      jw = "application/octet-stream";

    function pw() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${uw}`
    }

    function ow() {
      return !(0, Fw.isMobileApp)()
    }

    function Lw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw();
      return (0, Dw.d)(new Blob([ww], {
        type: jw
      }), Pw), Pw
    }
  },
  39051: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => uw
    });
    var Fw = Uw(12450);
    let Dw = {
      open: async () => {
        throw new Error(Fw.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function uw(ww) {
      Dw = ww
    }

    function jw() {
      return Dw
    }
  },
  55275: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => Dw
    });
    const Fw = new Map;

    function Dw(ww, Pw) {
      Fw.set(ww, Pw)
    }

    function uw(ww) {
      return ww ? Fw.get(ww) : void 0
    }
  },
  12450: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => Lw,
      j: () => Kw,
      m: () => ow
    });
    var Fw = Uw(25);
    const Dw = 1500,
      uw = 1e3,
      jw = {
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
      pw = new Set(Object.values(jw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function ow(ww) {
      return ww instanceof Error && pw.has(ww.message) ? ww.message : void 0
    }

    function Lw(ww) {
      Fw.l.Kt("hideBottomMessage", ww.text)
    }

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
      Fw.l.Kt("showBottomMessage", {
        message: ww.text,
        timeoutLength: Uw,
        type: ww.type
      })
    }
  },
  41640: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      f: () => pw,
      g: () => Lw,
      h: () => ow,
      j: () => nw
    });
    var Fw = Uw(802),
      Dw = Uw(2372),
      uw = Uw(7782);
    class jw {
      constructor(ww, Pw) {
        this.width = ww, this.capacity = Pw, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ww * Pw)
      }
      push(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = this.data,
          Fw = this.next * this.width;
        for (let Dw = 0; Dw < this.width; Dw++) Uw[Fw + Dw] = ww[Pw + Dw];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Uw = [],
          Fw = (this.next - this.size + this.capacity) % this.capacity;
        for (let Dw = 0; Dw < this.size; Dw++) {
          const uw = (Fw + Dw) % this.capacity * this.width;
          this.data[uw + ww] >= Pw && Uw.push(Array.from(this.data.subarray(uw, uw + this.width)))
        }
        return Uw
      }
      lines() {
        return this.rows().map((ww => ww.join(",")))
      }
    }
    const pw = 16,
      ow = {
        idle: 0,
        Qt: 1,
        kPw: 2,
        xPw: 3,
        PQ: 4
      },
      Lw = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Kw = {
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
      tw = 12e3,
      ew = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Qw = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      hw = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Ew = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Zw = ["nowMs", "change", "count"];

    function gw(ww) {
      return "js" === ww ? Kw.jsClient : Kw.wasmClient
    }
    class Ww {
      constructor() {
        this.steps = new jw(pw, tw), this.events = new jw(Qw.length, tw), this.frames = new jw(hw.length, tw), this.cameraSets = new jw(uw.g, 256), this.changes = new jw(Zw.length, 256)
      }
    }
    const nw = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Qw.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ww, Pw) {
        this.startedClient = ww, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gw(ww)) : Pw && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Kw.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Ww, null !== this.startedClient && this.changeAt(this.startedAtMs, gw(this.startedClient), 1))
      }
      step(ww, Pw) {
        var Uw;
        ww[Pw + 6] !== ow.PQ && (null === (Uw = this.rings) || void 0 === Uw || Uw.steps.push(ww, Pw))
      }
      cameraSet(ww, Pw) {
        var Uw;
        null === (Uw = this.rings) || void 0 === Uw || Uw.cameraSets.push(ww, Pw)
      }
      mouseMove(ww, Pw) {
        const Uw = this.rings;
        if (null === Uw) return;
        const Fw = this.sample;
        Fw[0] = ww.timeStamp, Fw[1] = performance.now(), Fw[2] = ww.movementX, Fw[3] = ww.movementY, Fw[4] = Pw ? 1 : 0, Uw.events.push(Fw)
      }
      frame(ww, Pw, Uw, Fw) {
        const Dw = this.rings;
        if (null === Dw || Fw === Lw.none) return;
        const uw = this.sample;
        uw[0] = performance.now(), uw[1] = ww, uw[2] = Pw, uw[3] = Uw, uw[4] = Fw, Dw.frames.push(uw)
      }
      change(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ww, Pw)
      }
      changeAt(ww, Pw, Uw) {
        const Fw = this.rings;
        if (null === Fw) return;
        const Dw = this.sample;
        Dw[0] = ww, Dw[1] = Pw, Dw[2] = Uw, Fw.changes.push(Dw)
      }
      dumpText() {
        var ww, Pw;
        const Uw = this.rings;
        return [`look records (${this.startedClient}): ${ew.join(",")}`, ...null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.steps.lines()) && void 0 !== ww ? ww : [], `mousemove events: ${Qw.join(",")}`, ...null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.events.lines()) && void 0 !== Pw ? Pw : []].join("\n")
      }
      toJson(ww, Pw) {
        var Uw;
        const Dw = ww - 6e4,
          uw = this.rings,
          jw = function(ww, Pw) {
            var Uw;
            let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const uw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.rows(Fw, Dw)) && void 0 !== Uw ? Uw : [];
            return {
              columns: Pw,
              fromMs: 0 === uw.length ? null : uw[0][Fw],
              rows: uw
            }
          };
        return {
          version: Fw.d,
          client: null !== (Uw = this.startedClient) && void 0 !== Uw ? Uw : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ww,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Ie: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Pw,
          outcomes: ow,
          frameKinds: Lw,
          changes: Kw,
          lookSteps: jw(null === uw || void 0 === uw ? void 0 : uw.steps, ew),
          mouseMoves: jw(null === uw || void 0 === uw ? void 0 : uw.events, Qw, 1),
          frames: jw(null === uw || void 0 === uw ? void 0 : uw.frames, hw),
          cameraSets: jw(null === uw || void 0 === uw ? void 0 : uw.cameraSets, Ew),
          pageChanges: jw(null === uw || void 0 === uw ? void 0 : uw.changes, Zw)
        }
      }
      save(ww) {
        const Pw = JSON.stringify(this.toJson(performance.now(), ww));
        (0, Dw.d)(new Blob([Pw], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46418: (ww, Pw, Uw) => {
    function Fw(ww) {
      switch (ww.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Uw.d(Pw, {
      d: () => uw,
      e: () => jw,
      h: () => Dw,
      j: () => Fw
    });
    const Dw = 8,
      uw = 4,
      jw = 3
  },
  12488: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(18),
      Dw = Uw(1177),
      uw = Uw(127);

    function jw() {
      const ww = Fw.d.get("clientEscMenuOptions");
      return Fw.d.get("isTouchScreen") || (0, uw.isMobile)() ? (0, Dw.s)(ww) : ww.mouseSensitivity
    }
  },
  55270: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      f: () => Dw
    });
    const Fw = ["recording", "freecam", "keyframe"];

    function Dw() {
      const ww = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ww[1]) << 32n | BigInt(ww[0])
    }
  },
  43677: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      f: () => ow,
      h: () => pw
    });
    var Fw = Uw(1591),
      Dw = Uw(43663);
    const uw = new TextDecoder,
      jw = new TextEncoder;

    function pw(ww, Pw) {
      const Uw = ww.queries.entityName(Pw);
      if (Uw === Dw.uc) return;
      const jw = ww.memoryData(ww.scratch(), 4 + Uw, 4, "entity_name's answer");
      if (!jw) return;
      const pw = jw.getUint32(0, !0),
        ow = uw.decode(new Uint8Array(jw.buffer, jw.byteOffset + 4, Uw));
      return (0, Fw.d)(ow, !1, pw === Dw.wd ? null : pw)
    }

    function ow(ww, Pw, Uw) {
      const Fw = jw.encode(Uw);
      if (Fw.length > Dw.Cb) return !1;
      const uw = ww.memoryView(Uint8Array, ww.scratch(), Fw.length, "has_effect's name");
      return !!uw && (uw.set(Fw), 1 === ww.queries.hasEffect(Pw, Fw.length))
    }

    function Lw(ww, Pw, Uw, Fw) {
      const jw = ww.queries.blockData(Pw, Uw, Fw);
      if (jw === Dw.uc) return;
      const pw = ww.memoryView(Uint8Array, ww.scratch(), jw, "block_data's answer");
      return pw ? JSON.parse(uw.decode(pw)) : void 0
    }
  },
  38521: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      f: () => ow
    });
    var Fw = Uw(18);
    const Dw = 24,
      uw = "farNametags",
      jw = 1e5;

    function pw() {
      var ww;
      return null === (ww = Fw.d.get("showDistantNametags")) || void 0 === ww || ww
    }

    function ow() {
      var ww;
      return null !== (ww = function() {
        const ww = new URLSearchParams(window.location.search).get(uw),
          Pw = null === ww || "" === ww ? NaN : Number(ww);
        return Number.isFinite(Pw) && Pw >= 0 ? Math.min(Pw, jw) : null
      }()) && void 0 !== ww ? ww : pw() ? 0 : Dw
    }
  },
  46416: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      blockIdOf: () => Jt,
      clearWasmCameraScreen: () => dj,
      creativeItemIds: () => gu.creativeItemIds,
      decodeMapSettings: () => It,
      drainTextRerasters: () => UK.b,
      enchantmentPerksOf: () => gu.enchantmentPerksOf,
      endGameHost: () => pe,
      followCursorAim: () => rt,
      followMenuPrefs: () => dp,
      loadAudio: () => Ue,
      loadClientGame: () => Pe,
      loadTextIcons: () => UK.f,
      rasterText: () => PK.d,
      readBoardToEdit: () => Tt,
      readDrawCensus: () => Xt.h,
      setTextHost: () => UK.o,
      setTextLocalPlayer: () => UK.q,
      showInCreativeInvenOf: () => gu.showInCreativeInvenOf,
      startGameHost: () => je,
      startShellAnalytics: () => Mt,
      startSkyFeed: () => YK,
      textChanged: () => UK.v,
      warmText: () => PK.f,
      wasmCameraScreen: () => lj,
      watchTouchWalkKeys: () => Ot
    });
    Uw(41778);
    var Fw = Uw(1392),
      Dw = Uw(42109),
      uw = Uw(472);
    const jw = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var pw = Uw(25),
      ow = Uw(6304),
      Lw = Uw(42102),
      Kw = Uw(1632),
      tw = Uw(785),
      ew = Uw(45369),
      Qw = Uw(7773),
      hw = Uw(41417),
      Ew = Uw(43663);
    const Zw = Ew.Gb / 4,
      gw = Ew.w.PlaySound,
      Ww = Ew.w.SoundReset,
      nw = Qw.U.ReplayFailed,
      sw = Qw.U.RecorderEvent;
    class aw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ww, this.memory = Pw, this.audio = Uw, this.serverIds = new Int32Array(256).fill(Ew.Ic), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Ew.y.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Ew.Y(ww, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.vww(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ww, Pw) {
        const Uw = this.eventView();
        return new Uint8Array(Uw.buffer, Uw.byteOffset + ww, Pw)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Ew.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return Ew.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ww = this.apiView,
          Pw = Ew.y.entRenderPtr(ww, 0),
          Uw = Ew.y.entVisPtr(ww, 0),
          Fw = Ew.y.entCapacity(ww, 0);
        if (Pw !== this.renderPtr || Uw !== this.visPtr || Fw !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Pw, this.visPtr = Uw, this.capacity = Fw, this.renderBuffer = this.buffer;
          const ww = this.memoryView(Float32Array, Pw, Fw * Zw, "the render array"),
            Dw = this.memoryView(Uint8Array, Uw, Fw, "the visibility array");
          this.renderCapacity = ww && Dw ? Fw : 0, this.render = ww && Dw ? ww : new Float32Array(0), this.vis = ww && Dw ? Dw : new Uint8Array(0)
        }
      }
      memoryView(ww, Pw, Uw, Fw) {
        try {
          return (0, hw.p)(ww, this.memory().buffer, Pw, Uw, Fw)
        } catch (Dw) {
          return this.keepCorruption(Dw), null
        }
      }
      memoryData(ww, Pw, Uw, Fw) {
        try {
          return (0, hw.f)(this.memory().buffer, ww, Pw, Uw, Fw)
        } catch (Dw) {
          return this.keepCorruption(Dw), null
        }
      }
      scratchData(ww, Pw) {
        const Uw = this.scratch(),
          Fw = this.scratchView;
        return (null === Fw || void 0 === Fw ? void 0 : Fw.buffer) === this.memory().buffer && Fw.byteOffset === Uw && Fw.byteLength >= ww ? Fw : (this.scratchView = this.memoryData(Uw, ww, 8, Pw), this.scratchView)
      }
      reportCorruption(ww) {
        this.keepCorruption(new hw.e(ww))
      }
      keepCorruption(ww) {
        if (!(ww instanceof hw.e)) throw ww;
        this.corruption ??= ww
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ww, Pw, Uw) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Fw,
          len: Dw
        } = ww;
        this.eventsPtr = Fw, this.eventsLen = Dw, this.eventsBuffer = null;
        const uw = this.eventView();
        for (let Lw = 0; Lw < Dw;) {
          const ww = uw.getUint32(Lw, !0),
            Uw = 65535 & ww,
            Fw = ww >>> 16,
            Dw = Lw + Qw.T;
          if (Uw === Ew.w.EntitySpawned) {
            var jw;
            if (Fw !== Ew.Kb.BYTES) throw qw(Uw, Lw, Fw);
            const ww = Ew.Kb.serverId(uw, Dw);
            this.spawned(ww, Ew.Kb.index(uw, Dw), Ew.Kb.kind(uw, Dw)), null === (jw = Pw.entityAdded) || void 0 === jw || jw.call(Pw, ww)
          } else if ((Uw === Ew.w.ChunkSlot || Uw === Ew.w.EntityInfoChanged) && !(0, Ew.Wd)(Uw, uw, Dw, Fw, Pw)) throw qw(Uw, Lw, Fw);
          Lw = Dw + (0, Qw.we)(Fw)
        }
        try {
          var pw;
          null === (pw = Pw.afterPrescan) || void 0 === pw || pw.call(Pw), this.throwCorruption(), !Uw() && this.dispatch(ww, Pw, Uw) && (this.throwCorruption(), this.applyListener(), Pw.afterWalk(ww.kind)), this.throwCorruption()
        } catch (ow) {
          throw ow instanceof hw.e && (this.corruption ??= ow), ow
        } finally {
          Uw() || null !== this.corruption || this.applyDespawns(Dw, Pw)
        }
      }
      applyDespawns(ww, Pw) {
        const Uw = this.eventView();
        for (let Dw = 0; Dw < ww;) {
          const ww = Uw.getUint32(Dw, !0),
            uw = Dw + Qw.T;
          if ((65535 & ww) === Ew.w.EntityDespawned && ww >>> 16 === Ew.Kb.BYTES) {
            const ww = Ew.Kb.serverId(Uw, uw);
            var Fw;
            if (this.despawned(ww, Ew.Kb.index(Uw, uw))) null === (Fw = Pw.entityRemoved) || void 0 === Fw || Fw.call(Pw, ww)
          }
          Dw = uw + (0, Qw.we)(ww >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ww, Pw, Uw) {
        const {
          len: Fw,
          net: Dw,
          netOffsets: uw
        } = ww;
        let jw = this.eventView(),
          pw = 0;
        for (let lw = 0; lw < Fw;) {
          const ww = jw.getUint32(lw, !0),
            Fw = 65535 & ww,
            dw = ww >>> 16,
            Mw = lw + Qw.T;
          let mw = !1;
          if (pw < Dw.length && uw[pw] === lw) Pw.netEvent(Dw[pw]), pw++, mw = !0;
          else if (Fw === Qw.U.LocalPlayerBound) {
            var ow;
            if (dw !== Qw.Db) throw qw(Fw, lw, dw);
            null === (ow = Pw.localPlayerBound) || void 0 === ow || ow.call(Pw, jw.getInt32(Mw, !0)), mw = !0
          } else if (Fw === Qw.U.LocalHurt) {
            var Lw;
            if (dw !== Qw.zb) throw qw(Fw, lw, dw);
            null === (Lw = Pw.localHurt) || void 0 === Lw || Lw.call(Pw, jw.getInt32(Mw, !0), jw.getFloat32(Mw + 4, !0), jw.getUint32(Mw + 8, !0)), mw = !0
          } else if (Fw === Qw.U.AttackHit) {
            var Kw;
            if (dw !== Qw.d) throw qw(Fw, lw, dw);
            const ww = jw.getFloat32(Mw, !0),
              Uw = jw.getFloat32(Mw + 4, !0),
              Dw = jw.getFloat32(Mw + 8, !0),
              uw = jw.getUint32(Mw + 12, !0);
            null === (Kw = Pw.attackHit) || void 0 === Kw || Kw.call(Pw, ww, Uw, Dw, 0 !== (uw & Qw.k.Crit), 0 !== (uw & Qw.k.HitSelf))
          } else if (Fw === Qw.U.PhysicsType) {
            var tw;
            if (dw !== Qw.gc) throw qw(Fw, lw, dw);
            null === (tw = Pw.physicsType) || void 0 === tw || tw.call(Pw, jw.getUint32(Mw, !0), jw.getInt32(Mw + 4, !0)), mw = !0
          } else if (Fw === Qw.U.VehicleEffect) {
            var ew;
            const ww = Hw(jw, Mw, dw);
            if (null === ww) throw qw(Fw, lw, dw);
            null === (ew = Pw.vehicleEffect) || void 0 === ew || ew.call(Pw, ww.op, ww.name, ww.icon, ww.level, ww.durationMs), mw = !0
          } else if (Fw === Qw.U.ZoomChanged) {
            var hw;
            if (dw !== Qw._d) throw qw(Fw, lw, dw);
            null === (hw = Pw.zoomChanged) || void 0 === hw || hw.call(Pw, jw.getFloat32(Mw, !0), jw.getUint8(Mw + 4)), mw = !0
          } else if (Fw === Qw.U.ZoomDisabled) {
            var Zw;
            if (0 !== dw) throw qw(Fw, lw, dw);
            null === (Zw = Pw.zoomDisabled) || void 0 === Zw || Zw.call(Pw), mw = !0
          } else if (Fw === Qw.U.BhopDisabled) {
            var aw;
            if (0 !== dw) throw qw(Fw, lw, dw);
            null === (aw = Pw.bhopDisabled) || void 0 === aw || aw.call(Pw), mw = !0
          } else if (Fw === Qw.U.GameCamera) {
            var Aw;
            null === (Aw = Pw.gameCamera) || void 0 === Aw || Aw.call(Pw, new Uint8Array(jw.buffer, jw.byteOffset + Mw, dw).slice()), mw = !0
          } else if (Fw === Ew.w.ChunkSlot || Fw === Ew.w.EntityInfoChanged);
          else if (Fw >= gw && Fw <= Ww) {
            if (this.audio && !this.audio.onAudioEvent(Fw, jw, Mw, dw)) throw qw(Fw, lw, dw)
          } else if (Fw >= nw && Fw <= sw) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Fw, jw, Mw, dw)) throw qw(Fw, lw, dw);
              mw = !0
            }
          } else if (Fw >= Ew.Vc && Fw <= Ew.Xc && Fw !== Qw.U.EnvLighting) {
            if (!(0, Ew.Wd)(Fw, jw, Mw, dw, Pw)) throw qw(Fw, lw, dw);
            mw = !0
          }
          if (mw) {
            if (Uw()) return !1;
            jw = this.eventView()
          }
          lw = Mw + (0, Qw.we)(dw)
        }
        return !Uw()
      }
      applyListener() {
        var ww;
        if (!this.audio) return;
        const Pw = Ew.y.audioViewPtr(this.apiView, 0),
          Uw = this.memory().buffer;
        let Fw = this.audioView;
        (null === (ww = Fw) || void 0 === ww ? void 0 : ww.buffer) === Uw && Fw.byteOffset === Pw || (Fw = (0, hw.f)(Uw, Pw, Ew.B.BYTES, 8, "the audio view"), this.audioView = Fw), Fw && this.audio.applyListener(Fw)
      }
      indexOf(ww) {
        return this.indexById.get("number" === typeof ww ? ww : +ww)
      }
      isLocal(ww) {
        return ww !== Ew.Ic && ww === Ew.y.localId(this.apiView, 0)
      }
      pH(ww) {
        const Pw = [0, 0, 0];
        return this.readPosition("number" === typeof ww ? ww : +ww, Pw) ? Pw : null
      }
      readPosition(ww, Pw) {
        const Uw = this.apiView;
        if (void 0 !== this.indexById.get(ww) && this.isLocal(ww)) {
          for (let ww = 0; ww < 3; ww++) Pw[ww] = Ew.y.localPos(Uw, 0, ww);
          return !0
        }
        return this.readDrawnPosition(ww, Pw)
      }
      readDrawnPosition(ww, Pw) {
        const Uw = this.apiView,
          Fw = this.indexById.get(ww);
        if (void 0 === Fw || Fw >= this.renderCapacity) return Pw[0] = Pw[1] = Pw[2] = NaN, !1;
        const Dw = Fw * Zw;
        for (let uw = 0; uw < 3; uw++) Pw[uw] = this.render[Dw + uw] + Ew.y.origin(Uw, 0, uw);
        return !0
      }
      checkValid(ww) {
        return void 0 !== this.indexOf(ww)
      }
      isAlive(ww) {
        const Pw = this.indexOf(ww);
        if (void 0 === Pw) return null;
        if (this.ensureViews(), Pw >= this.renderCapacity) return null;
        const Uw = this.vis[Pw];
        return 0 === Uw ? null : 0 !== (Uw & Ew.Td.Alive)
      }
      getEntityType(ww) {
        const Pw = this.indexOf(ww);
        return void 0 === Pw ? this.isLocal("number" === typeof ww ? ww : +ww) ? "Player" : null : lw(this.kinds[Pw])
      }
      spawned(ww, Pw, Uw) {
        if (Pw >= 1048576) throw new hw.e(`entity ${ww} spawned at index ${Pw}`);
        this.ensureIndex(Pw), this.serverIds[Pw] === ww && null !== this.idStr[Pw] || (this.idStr[Pw] = String(ww)), this.serverIds[Pw] = ww, this.kinds[Pw] = Uw, this.indexById.set(ww, Pw)
      }
      despawned(ww, Pw) {
        let Uw = !1;
        return this.indexById.get(ww) === Pw && (this.indexById.delete(ww), Uw = !0), Pw < this.serverIds.length && this.serverIds[Pw] === ww && (this.serverIds[Pw] = Ew.Ic, this.kinds[Pw] = 0, this.idStr[Pw] = null), Uw
      }
      ensureIndex(ww) {
        const Pw = this.serverIds.length;
        if (ww < Pw) return;
        let Uw = 2 * Pw;
        for (; Uw <= ww;) Uw *= 2;
        const Fw = new Int32Array(Uw).fill(Ew.Ic);
        Fw.set(this.serverIds), this.serverIds = Fw;
        const Dw = new Uint16Array(Uw);
        Dw.set(this.kinds), this.kinds = Dw;
        for (let uw = Pw; uw < Uw; uw++) this.idStr.push(null)
      }
      eventView() {
        const ww = this.memory().buffer;
        return ww !== this.eventsBuffer && (this.eventsBuffer = ww, this.events = new DataView(ww, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ww = this.memory().buffer;
        this.buffer = ww, this.viewPtr < 0 && (this.viewPtr = this.core.x_()), this.view = new DataView(ww, this.viewPtr, Ew.y.BYTES), this.rereadDirectory()
      }
    }

    function Aw(ww) {
      return ww >>> Ew.e === Ew.x.Item
    }

    function lw(ww) {
      var Pw, Uw;
      const Fw = ww & Ew.h;
      switch (ww >>> Ew.e) {
        case Ew.x.Lifeform:
          return null !== (Pw = tw.d[Fw]) && void 0 !== Pw ? Pw : null;
        case Ew.x.Throwable:
          return null !== (Uw = ew.l[Fw]) && void 0 !== Uw ? Uw : null;
        case Ew.x.Mesh:
          return "Mesh";
        case Ew.x.Audio:
          return "AudioEntity";
        case Ew.x.Item:
          return "Item";
        default:
          return null
      }
    }
    const dw = new TextDecoder;

    function Hw(ww, Pw, Uw) {
      if (Uw < Qw.Bd.HEAD_BYTES) return null;
      const Fw = ww.getUint32(Pw, !0),
        Dw = ww.getUint32(Pw + 20, !0),
        uw = ww.getUint32(Pw + 24, !0),
        jw = Qw.Bd.HEAD_BYTES + (0, Qw.we)(Dw);
      if (Fw !== Qw.Bd.UPDATE && Fw !== Qw.Bd.REMOVE || Dw > Uw || jw + uw > Uw) return null;
      const pw = (Uw, Fw) => dw.decode(new Uint8Array(ww.buffer, ww.byteOffset + Pw + Uw, Fw)),
        ow = ww.getFloat64(Pw + 12, !0);
      return {
        op: Fw,
        level: ww.getFloat64(Pw + 4, !0),
        durationMs: Number.isNaN(ow) ? null : ow,
        name: pw(Qw.Bd.HEAD_BYTES, Dw),
        icon: pw(jw, uw)
      }
    }

    function qw(ww, Pw, Uw) {
      return new hw.e(`event ${ww} at ${Pw} of ${Uw} bytes`)
    }
    var Mw = Uw(9371),
      mw = Uw(448);
    var fw = Uw(42141),
      Bw = Uw(2647),
      zw = Uw(12080),
      Yw = Uw(44032),
      Sw = Uw(2577),
      iw = Uw(42044);
    const kw = ["linear", "easeIn", "easeOut", "easeInOut"],
      xw = ["feet", "eye"],
      Gw = ["movement", "camera", "cursor"],
      vw = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Cw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ww === Pw || Number.isNaN(ww) && Number.isNaN(Pw)) return !0;
      if ("object" !== typeof ww || "object" !== typeof Pw || null === ww || null === Pw || Array.isArray(ww) !== Array.isArray(Pw)) return !1;
      const Fw = ww,
        Dw = Pw;
      for (const uw of new Set([...Object.keys(Fw), ...Object.keys(Dw)]))
        if (!Uw.includes(uw) && !Cw(Fw[uw], Dw[uw])) return !1;
      return !0
    }
    const yw = 1e4,
      Rw = 10,
      Ow = 120,
      Tw = 128,
      Jw = 5e3,
      Vw = 1e4,
      rw = 5e3,
      Iw = 200,
      Xw = 333,
      Nw = 180,
      bw = 64,
      wP = 6e5,
      PP = 64,
      UP = 128,
      FP = 360,
      DP = 90,
      uP = 1e6,
      jP = 1e-6,
      pP = -1,
      oP = 2,
      LP = "#000000";
    var KP = Uw(42322);

    function tP(ww, Pw, Uw, Fw) {
      if (!(Fw > 0)) return Pw;
      const Dw = Pw > ww ? Math.min(Pw, ww + Uw / Fw) : Math.max(Pw, ww - Uw / Fw);
      return Math.abs(Pw - Dw) < 1e-9 ? Pw : Dw
    }
    class eP {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Qv = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: LP,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ww) {
        !this.isGoingOut() && this.sinceTurnMs < Xw ? this.waiting = {
          turn: "out",
          transition: ww
        } : (this.waiting = null, this.startOut(ww))
      }
      fadeIn(ww) {
        this.isGoingOut() ? this.sinceTurnMs < Xw ? this.waiting = {
          turn: "in",
          minMs: ww
        } : (this.waiting = null, this.startIn(ww)) : this.waiting = null
      }
      advance(ww) {
        const Pw = this.waiting;
        if (null === Pw) return this.step(ww);
        const Uw = Xw - this.sinceTurnMs;
        if (Uw > ww) return this.step(ww);
        const Fw = this.step(Uw);
        return this.waiting = null, "out" === Pw.turn ? this.startOut(Pw.transition) : this.startIn(Pw.minMs), this.step(ww - Uw) || Fw
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ww) {
        ("in" === this.phase || null === this.phase && this.clearMs < Xw) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ww.colour), this.outMs = ww.outMs, this.holdMs = ww.holdMs, this.inMs = ww.inMs
      }
      startIn(ww) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ww, this.inMs)
      }
      step(ww) {
        const Pw = this.screen;
        this.sinceTurnMs += ww, null === this.phase && (this.clearMs += ww);
        let Uw = !1,
          Fw = ww;
        if ("out" === this.phase) {
          const Dw = (1 - Pw.alpha) * this.outMs;
          if (Pw.alpha = tP(Pw.alpha, 1, ww, this.outMs), Pw.alpha < 1) return !1;
          this.phase = "hold", this.Qv = 0, Fw = Math.max(0, ww - Dw), Uw = !0
        }
        let Dw = ww;
        if ("hold" === this.phase) {
          this.Qv += Fw;
          const ww = Math.min(this.Qv - this.holdMs, this.sinceTurnMs - Xw);
          if (ww < 0 || Uw) return Uw;
          this.phase = "in", this.sinceTurnMs = ww, Dw = ww
        }
        return "in" === this.phase && (Pw.alpha = tP(Pw.alpha, 0, Dw, this.inMs), Pw.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Uw
      }
    }
    const QP = {
      rG: 0,
      IG: 0
    };

    function hP(ww, Pw) {
      return Pw[0] = ww[0], Pw[1] = ww[1], Pw[2] = ww[2], Pw
    }

    function EP(ww, Pw) {
      return hP(ww.position, Pw.position), Pw.heading = ww.heading, Pw.pitch = ww.pitch, Pw.fov = ww.fov, Pw
    }

    function ZP(ww, Pw) {
      return Array.isArray(ww) && ww.length === Pw && ww.every(Number.isFinite)
    }

    function gP(ww) {
      return ZP(ww.position, 3) && Number.isFinite(ww.heading) && Number.isFinite(ww.pitch) && Number.isFinite(ww.fov)
    }
    const WP = kw,
      nP = Gw,
      sP = xw;

    function aP(ww, Pw, Uw, Fw) {
      return Number.isFinite(ww) ? Math.min(Uw, Math.max(Pw, ww)) : Fw
    }

    function AP(ww, Pw, Uw) {
      return void 0 !== ww && Number.isFinite(ww) ? Math.min(Uw, Math.max(Pw, ww)) : void 0
    }

    function lP(ww) {
      const Pw = uP;
      return [Math.min(Pw, Math.max(-Pw, ww[0])), Math.min(Pw, Math.max(-Pw, ww[1])), Math.min(Pw, Math.max(-Pw, ww[2]))]
    }

    function dP(ww) {
      return "string" === typeof ww ? ww : ZP(ww, 3) ? lP(ww) : void 0
    }
    const HP = new RegExp("^-[1-9][0-9]*$");

    function qP(ww) {
      return "string" === typeof ww && HP.test(ww)
    }

    function MP(ww) {
      const Pw = [];
      if (!Array.isArray(ww)) return Pw;
      for (const Uw of ww.slice(0, PP)) {
        const ww = dP(Uw);
        void 0 === ww || "string" === typeof ww && !qP(ww) || Pw.push(ww)
      }
      return Pw
    }

    function mP(ww) {
      if (!ZP(ww, 3)) return;
      const Pw = Math.max(Math.abs(ww[0]), Math.abs(ww[1]), Math.abs(ww[2])),
        Uw = Math.hypot(ww[0] / Pw, ww[1] / Pw, ww[2] / Pw);
      return 0 === Pw || Pw * Uw < jP ? void 0 : [ww[0] / Pw / Uw, ww[1] / Pw / Uw, ww[2] / Pw / Uw]
    }

    function fP(ww) {
      if (void 0 !== ww) return "string" === typeof ww ? WP.includes(ww) ? ww : void 0 : ZP(ww, 4) ? [aP(ww[0], 0, 1, 0), aP(ww[1], pP, oP, 0), aP(ww[2], 0, 1, 1), aP(ww[3], pP, oP, 1)] : "linear"
    }

    function BP(ww) {
      if (ww) return {
        maxYaw: aP(ww.maxYaw, 0, Nw, 0),
        maxPitch: aP(ww.maxPitch, 0, Nw, 0),
        returnMs: AP(ww.returnMs, 0, Vw)
      }
    }
    const zP = new RegExp("^#[0-9a-fA-F]{6}$");

    function YP(ww) {
      var Pw;
      if ("object" !== typeof ww || null === ww) return;
      const Uw = rw,
        Fw = Iw;
      return {
        colour: "string" === typeof ww.colour && zP.test(ww.colour) ? ww.colour : LP,
        outMs: aP(ww.outMs, Fw, Uw, Fw),
        holdMs: aP(null !== (Pw = ww.holdMs) && void 0 !== Pw ? Pw : 0, 0, Uw, 0),
        inMs: aP(ww.inMs, Fw, Uw, Fw)
      }
    }

    function SP(ww) {
      return !0 === ww || void 0
    }

    function iP(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const Pw = ww.lookAt;
      return Number.isFinite(ww.timeMs) && ZP(ww.position, 3) && (void 0 === Pw || "string" === typeof Pw || ZP(Pw, 3))
    }

    function kP(ww) {
      return {
        ...ww,
        timeMs: aP(ww.timeMs, 0, wP, 0),
        position: lP(ww.position),
        lookAt: dP(ww.lookAt),
        lookDirection: mP(ww.lookDirection),
        fov: AP(ww.fov, Rw, Ow),
        easing: fP(ww.easing)
      }
    }

    function xP(ww) {
      const Pw = [];
      if (!Array.isArray(ww)) return Pw;
      for (const Uw of ww.slice(0, bw)) {
        if (!iP(Uw)) continue;
        const ww = kP(Uw);
        (0 === Pw.length || ww.timeMs > Pw[Pw.length - 1].timeMs) && Pw.push(ww)
      }
      return Pw
    }
    var GP = Uw(42329),
      vP = Uw(41853);

    function CP(ww, Pw) {
      for (let Uw = 0; Uw < Pw.length; Uw++) Pw[Uw] = ww[Uw]
    }

    function yP(ww, Pw) {
      var Uw;
      return null !== (Uw = ww.fov) && void 0 !== Uw ? Uw : Pw.getDefaultFov()
    }

    function RP(ww, Pw, Uw, Fw, Dw) {
      const uw = 2 / Fw,
        jw = Math.exp(-uw * Dw);
      for (let pw = 0; pw < ww.length; pw++) {
        const Fw = ww[pw] - Uw[pw],
          ow = (Pw[pw] + uw * Fw) * Dw;
        ww[pw] = Uw[pw] + (Fw + ow) * jw, Pw[pw] = (Pw[pw] - uw * ow) * jw
      }
    }
    class OP {
      constructor(ww, Pw, Uw, Fw) {
        var Dw, uw, jw, pw, ow;
        this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.jZ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, iw.r)((0, Sw.j)(null !== (Dw = ww.viewHeading) && void 0 !== Dw ? Dw : 0)),
          pitch: (0, iw.j)((0, Sw.j)(null !== (uw = ww.viewElevation) && void 0 !== uw ? uw : 45))
        }, this.closestDistance = null !== (jw = ww.closestDistance) && void 0 !== jw ? jw : Math.min(6, null !== (pw = ww.furthestDistance) && void 0 !== pw ? pw : 1 / 0), this.furthestDistance = null !== (ow = ww.furthestDistance) && void 0 !== ow ? ow : Math.max(64, this.closestDistance);
        const Lw = (0, iw.i)(this.base.heading, this.base.pitch, this.forward),
          Kw = Fw.position,
          tw = this.closestDistance;
        this.goal = [Kw[0] + Lw[0] * tw, Kw[1] + Lw[1] * tw, Kw[2] + Lw[2] * tw, tw, this.base.heading, this.base.pitch]
      }
      update(ww, Pw, Uw) {
        var Fw, Dw;
        this.placeGoal(null !== (Fw = this.settings.fov) && void 0 !== Fw ? Fw : this.Tt.getBaseFov()), this.goal[4] = (0, iw.t)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const uw = null !== (Dw = this.settings.smoothMs) && void 0 !== Dw ? Dw : 400;
        !this.started || uw < 1 ? (CP(this.goal, this.smoothed), this.jZ.fill(0), this.started = !0) : RP(this.smoothed, this.jZ, this.goal, uw, ww), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, iw.j)(this.smoothed[5]), Pw.apply(this.angles, Uw);
        const jw = (0, iw.i)(Uw.heading, Uw.pitch, this.forward);
        for (let pw = 0; pw < 3; pw++) Uw.position[pw] = this.smoothed[pw] - jw[pw] * this.smoothed[3];
        Uw.fov = yP(this.settings, this.Tt)
      }
      continueFrom(ww) {
        ww instanceof OP && (CP(ww.goal, this.goal), CP(ww.smoothed, this.smoothed), CP(ww.jZ, this.jZ), this.framedTargets = ww.framedTargets, this.started = ww.started)
      }
      reset() {
        this.jZ.fill(0), this.started = !1
      }
      placeGoal(ww) {
        var Pw;
        let Uw = 0;
        for (const Lw of this.settings.targets) {
          const ww = this.targets.currentAimPoint(Lw);
          ww && hP(ww, this.pointAt(Uw++))
        }
        if (Uw > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ww = this.targets.aimPoint(this.Tt.localPlayerId);
          ww && hP(ww, this.pointAt(Uw++))
        }
        const Fw = this.goal;
        if (0 === Uw) return void(Fw[3] = this.withinDistances(Fw[3]));
        for (let Lw = 0; Lw < 3; Lw++) {
          let ww = 1 / 0,
            Pw = -1 / 0;
          for (let Fw = 0; Fw < Uw; Fw++) ww = Math.min(ww, this.points[Fw][Lw]), Pw = Math.max(Pw, this.points[Fw][Lw]);
          Fw[Lw] = (ww + Pw) / 2
        }
        let Dw = 0;
        for (let Lw = 0; Lw < Uw; Lw++) {
          const ww = this.points[Lw];
          Dw = Math.max(Dw, Math.hypot(ww[0] - Fw[0], ww[1] - Fw[1], ww[2] - Fw[2]))
        }
        const uw = Math.tan((0, Sw.j)(ww) / 2),
          jw = Math.atan(uw * (!0 === this.settings.letterbox ? vP.e : 1)),
          pw = Math.atan(uw * this.Tt.getAspectRatio()),
          ow = (Dw + (null !== (Pw = this.settings.padding) && void 0 !== Pw ? Pw : 2)) / Math.sin(Math.min(jw, pw));
        Fw[3] = this.withinDistances(ow)
      }
      withinDistances(ww) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ww))
      }
      pointAt(ww) {
        return ww === this.points.length && this.points.push([0, 0, 0]), this.points[ww]
      }
    }
    class cP {
      constructor(ww) {
        this.limits = ww, this.yawOffset = 0, this.pitchOffset = 0, this.sQ = 0, this.pointedAt = null
      }
      continueFrom(ww) {
        this.limits && (this.yawOffset = ww.yawOffset, this.pitchOffset = ww.pitchOffset, this.sQ = ww.sQ)
      }
      update(ww, Pw) {
        const Uw = this.limits;
        if (!Uw) return;
        const Fw = Number.isFinite(Pw.rG) ? Pw.rG : 0,
          Dw = Number.isFinite(Pw.IG) ? Pw.IG : 0;
        if (Pw.pointedAt) this.sQ = 0, this.pointedAt = {
          heading: Pw.pointedAt.heading,
          pitch: Pw.pointedAt.pitch
        };
        else if (0 !== Fw || 0 !== Dw) this.sQ = 0, this.yawOffset += Fw, this.pitchOffset += Dw;
        else {
          const Pw = Math.max(0, this.sQ + ww - 200) - Math.max(0, this.sQ - 200);
          if (this.sQ += ww, void 0 !== Uw.returnMs && Pw > 0) {
            const ww = Uw.returnMs > 0 ? Math.exp(-3 * Pw / Uw.returnMs) : 0;
            this.yawOffset *= ww, this.pitchOffset *= ww
          }
        }
        this.clampOffsets(Uw)
      }
      clampOffsets(ww) {
        if (ww.maxYaw >= 180) this.yawOffset = (0, iw.s)(0, this.yawOffset);
        else {
          const Pw = (0, Sw.j)(ww.maxYaw);
          this.yawOffset = Math.max(-Pw, Math.min(Pw, this.yawOffset))
        }
        const Pw = (0, Sw.j)(ww.maxPitch);
        this.pitchOffset = Math.max(-Pw, Math.min(Pw, this.pitchOffset))
      }
      apply(ww, Pw) {
        this.pointedAt && this.limits && (this.yawOffset = (0, iw.s)(ww.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ww.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Uw = (0, iw.j)(ww.pitch + this.pitchOffset);
        this.pitchOffset = Uw - ww.pitch, Pw.heading = (0, iw.r)(ww.heading + this.yawOffset), Pw.pitch = Uw
      }
      unapply(ww, Pw) {
        Pw.heading = (0, iw.r)(ww.heading - this.yawOffset), Pw.pitch = (0, iw.j)(ww.pitch - this.pitchOffset)
      }
    }
    const TP = 1e-6;

    function JP(ww) {
      return Math.sqrt(ww[0] * ww[0] + ww[1] * ww[1] + ww[2] * ww[2])
    }

    function VP(ww, Pw, Uw, Fw, Dw) {
      const uw = Dw * Dw,
        jw = uw * Dw;
      return (2 * jw - 3 * uw + 1) * ww + (jw - 2 * uw + Dw) * Pw + (-2 * jw + 3 * uw) * Uw + (jw - uw) * Fw
    }

    function rP(ww, Pw, Uw, Fw, Dw) {
      const uw = Dw * Dw;
      return (6 * uw - 6 * Dw) * ww + (3 * uw - 4 * Dw + 1) * Pw + (-6 * uw + 6 * Dw) * Uw + (3 * uw - 2 * Dw) * Fw
    }

    function IP(ww, Pw) {
      const Uw = Pw[0] - ww[0],
        Fw = Pw[1] - ww[1],
        Dw = Pw[2] - ww[2];
      return Math.sqrt(Uw * Uw + Fw * Fw + Dw * Dw)
    }

    function XP(ww, Pw, Uw, Fw, Dw, uw) {
      for (let jw = 0; jw < 3; jw++) uw[jw] = Dw ? ww[jw] * Fw : Uw[jw] - Pw[jw];
      return Dw && function(ww, Pw) {
        const Uw = JP(ww);
        if (Uw > Pw) {
          const Fw = Pw / Uw;
          ww[0] *= Fw, ww[1] *= Fw, ww[2] *= Fw
        }
      }(uw, 3 * IP(Pw, Uw)), uw
    }

    function NP(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < 3; Dw++) Fw[Dw] = 6 * (Pw[Dw] - ww[Dw]) - 2 * Uw[Dw];
      if (JP(Fw) < TP)
        for (let Dw = 0; Dw < 3; Dw++) Fw[Dw] = Pw[Dw] - ww[Dw];
      return Fw
    }

    function bP(ww, Pw) {
      return [2 * Pw[0] - ww[0], 2 * Pw[1] - ww[1], 2 * Pw[2] - ww[2]]
    }

    function wU(ww, Pw, Uw, Fw, Dw, uw, jw) {
      if (!uw && !jw) return 0;
      const pw = uw ? ww : 2 * Pw - Uw,
        ow = jw ? Uw : 2 * Pw - ww,
        Lw = uw ? Fw : Dw,
        Kw = jw ? Dw : Fw,
        tw = (Pw - pw) / Lw,
        ew = (ow - Pw) / Kw;
      if (tw * ew <= 0) return 0;
      const Qw = (ow - pw) / (Lw + Kw),
        hw = 3 * Math.min(Math.abs(tw), Math.abs(ew));
      return Math.max(-hw, Math.min(hw, Qw))
    }

    function PU(ww, Pw, Uw, Fw, Dw, uw, jw) {
      const {
        u: pw,
        segmentMs: ow
      } = ww;
      if (!ww.curved) return Uw + (Fw - Uw) * pw;
      return VP(Uw, wU(Pw, Uw, Fw, ww.beforeMs, ow, uw, !0) * ow, Fw, wU(Uw, Fw, Dw, ow, ww.afterMs, !0, jw) * ow, pw)
    }

    function UU(ww) {
      return Math.abs(ww.pitch) >= iw.e
    }
    class FU {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.nodes = ww, this.prevNodes = Uw, this.nextNodes = Fw, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ww.map(((ww, Uw) => this.nodeTangent(Pw, Dw, Uw)))
      }
      sample(ww, Pw, Uw) {
        const {
          index: Fw,
          toIndex: Dw,
          segmentMs: uw,
          curved: jw
        } = ww, pw = this.fromAngles, ow = this.toAngles, Lw = this.nodeAngles(Fw, Uw.position, Pw, pw), Kw = this.nodeAngles(Dw, Uw.position, Pw, ow);
        if (uw > 0 && "aim" !== Lw && "aim" !== Kw && this.liveTangent(ww, pw)) return Uw.heading = (0, iw.r)(pw.heading), void(Uw.pitch = pw.pitch);
        if ("none" === Lw && "none" === Kw) return;
        !jw && uw > 0 && ("tangent" === Lw && this.liveTangent(ww, pw), "tangent" === Kw && this.liveTangent(ww, ow)), "none" === Lw ? (0, iw.l)(ow, pw) : "none" === Kw && (0, iw.l)(pw, ow);
        const tw = jw && ww.beforeIndex >= 0 && "none" !== this.nodeAngles(ww.beforeIndex, Uw.position, Pw, this.beforeAngles),
          ew = jw && ww.afterIndex >= 0 && "none" !== this.nodeAngles(ww.afterIndex, Uw.position, Pw, this.afterAngles),
          Qw = (0, iw.t)(pw.heading, ow.heading),
          hw = PU(ww, tw ? (0, iw.t)(pw.heading, this.beforeAngles.heading) : 0, pw.heading, Qw, ew ? (0, iw.t)(Qw, this.afterAngles.heading) : 0, tw, ew);
        Uw.heading = (0, iw.r)(hw), Uw.pitch = (0, iw.j)(PU(ww, this.beforeAngles.pitch, pw.pitch, ow.pitch, this.afterAngles.pitch, tw, ew))
      }
      nodeAngles(ww, Pw, Uw, Fw) {
        const Dw = this.rawNodeAngles(ww, Pw, Uw, Fw);
        return "none" !== Dw && UU(Fw) && !this.borrowHeading(this.prevNodes[ww], Pw, Uw, Fw) && this.borrowHeading(this.nextNodes[ww], Pw, Uw, Fw), Dw
      }
      borrowHeading(ww, Pw, Uw, Fw) {
        const Dw = this.borrowedAngles;
        return !(ww < 0 || "none" === this.rawNodeAngles(ww, Pw, Uw, Dw) || UU(Dw)) && (Fw.heading = Dw.heading, !0)
      }
      rawNodeAngles(ww, Pw, Uw, Fw) {
        const Dw = this.nodes[ww].keyframe;
        if (Dw.lookDirection) return (0, iw.m)(Dw.lookDirection, Fw), "aim";
        if (void 0 !== Dw.lookAt) {
          const ww = Uw(Dw.lookAt);
          if (ww) return (0, iw.q)(Pw, ww, Fw), "aim"
        }
        const uw = this.tangents[ww];
        return uw ? ((0, iw.l)(uw, Fw), "tangent") : "none"
      }
      liveTangent(ww, Pw) {
        const Uw = this.nodes[ww.index].position,
          Fw = this.nodes[ww.toIndex].position,
          Dw = this.derivative;
        for (let uw = 0; uw < 3; uw++) Dw[uw] = rP(Uw[uw], ww.fromTangent[uw], Fw[uw], ww.toTangent[uw], ww.u);
        return JP(Dw) > 1e-9 ? ((0, iw.m)(Dw, Pw), !0) : !(IP(Uw, Fw) < TP) && ((0, iw.m)(NP(Uw, Fw, ww.u < .5 ? ww.toTangent : ww.fromTangent, Dw), Pw), !0)
      }
      nodeTangent(ww, Pw, Uw) {
        var Fw;
        const Dw = ww[Uw];
        if (JP(Dw) > 1e-9) return (0, iw.m)(Dw, {
          heading: 0,
          pitch: 0
        });
        const uw = null !== (Fw = this.restDirectionTo(Uw, Uw + 1, ww, Pw)) && void 0 !== Fw ? Fw : this.restDirectionTo(Uw, Uw - 1, ww, Pw);
        return uw ? (0, iw.m)(uw, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ww, Pw, Uw, Fw) {
        const Dw = this.nodes[ww],
          uw = this.nodes[Pw];
        if (!uw || IP(Dw.position, uw.position) < TP) return null;
        const [jw, pw] = Pw > ww ? [Dw, uw] : [uw, Dw], ow = XP(Uw[Pw], jw.position, pw.position, pw.timeMs - jw.timeMs, Fw, [0, 0, 0]);
        return NP(jw.position, pw.position, ow, [0, 0, 0])
      }
    }

    function DU(ww, Pw) {
      const Uw = ww.lookDirection || Pw.lookDirection ? function(ww, Pw) {
        if (!ww || !Pw) return ww === Pw;
        const Uw = JP(ww),
          Fw = JP(Pw);
        return Math.hypot(ww[0] / Uw - Pw[0] / Fw, ww[1] / Uw - Pw[1] / Fw, ww[2] / Uw - Pw[2] / Fw) < TP
      }(ww.lookDirection, Pw.lookDirection) : (Fw = ww.lookAt, Dw = Pw.lookAt, "object" !== typeof Fw || "object" !== typeof Dw ? Fw === Dw : IP(Fw, Dw) < TP);
      var Fw, Dw;
      return IP(ww.position, Pw.position) < TP && ww.fov === Pw.fov && Uw
    }
    class uU {
      constructor(ww, Pw, Uw) {
        if (this.smooth = Pw, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ww.length) throw new Error("A camera path needs at least one keyframe");
        for (let jw = 1; jw < ww.length; jw++)
          if (!(ww[jw].timeMs > ww[jw - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ww.map((ww => {
          var Pw;
          return {
            timeMs: ww.timeMs,
            position: [...ww.position],
            keyframe: ww,
            easing: (0, KP.m)(null !== (Pw = ww.easing) && void 0 !== Pw ? Pw : "linear")
          }
        }));
        const Fw = this.nodes[0],
          Dw = this.nodes[this.nodes.length - 1],
          uw = Uw && this.nodes.length > 1;
        uw && !DU(Fw.keyframe, Dw.keyframe) && this.nodes.push({
          ...Fw,
          timeMs: Dw.timeMs + (Dw.timeMs - Fw.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = uw ? this.nodes[this.nodes.length - 1].timeMs - Fw.timeMs : 0, this.prevNodes = this.nodes.map(((ww, Pw) => this.neighbour(Pw, -1))), this.nextNodes = this.nodes.map(((ww, Pw) => this.neighbour(Pw, 1))), this.prevGaps = this.prevNodes.map(((ww, Pw) => ww >= 0 ? this.gapMs(Pw, -1) : 0)), this.nextGaps = this.nextNodes.map(((ww, Pw) => ww >= 0 ? this.gapMs(Pw, 1) : 0)), this.velocities = this.nodes.map(((ww, Pw) => {
          const Uw = this.prevNodes[Pw],
            Fw = this.nextNodes[Pw];
          return function(ww, Pw, Uw, Fw, Dw, uw) {
            if (uw[0] = 0, uw[1] = 0, uw[2] = 0, !ww && !Uw) return uw;
            const jw = null !== ww && void 0 !== ww ? ww : bP(null !== Uw && void 0 !== Uw ? Uw : Pw, Pw),
              pw = null !== Uw && void 0 !== Uw ? Uw : bP(null !== ww && void 0 !== ww ? ww : Pw, Pw),
              ow = ww ? Fw : Dw,
              Lw = Uw ? Dw : Fw,
              Kw = IP(jw, Pw),
              tw = IP(Pw, pw);
            if (Kw < TP || tw < TP) return uw;
            const ew = Math.sqrt(Kw),
              Qw = Math.sqrt(tw),
              hw = (ew + Qw) / (ow + Lw);
            for (let Ew = 0; Ew < 3; Ew++) {
              const ww = (Pw[Ew] - jw[Ew]) / ew - (pw[Ew] - jw[Ew]) / (ew + Qw) + (pw[Ew] - Pw[Ew]) / Qw;
              uw[Ew] = ww * hw
            }
            return uw
          }(Uw >= 0 ? this.nodes[Uw].position : null, ww.position, Fw >= 0 ? this.nodes[Fw].position : null, this.prevGaps[Pw], this.nextGaps[Pw], [0, 0, 0])
        })), this.aim = new FU(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Pw)
      }
      sample(ww, Pw, Uw, Fw) {
        const Dw = this.findSegment(this.pathTime(ww));
        this.samplePosition(Dw, Fw.position), this.aim.sample(Dw, Pw, Fw);
        const {
          beforeIndex: uw,
          afterIndex: jw
        } = Dw;
        Fw.fov = PU(Dw, uw >= 0 ? this.fovAt(uw, Uw) : 0, this.fovAt(Dw.index, Uw), this.fovAt(Dw.toIndex, Uw), jw >= 0 ? this.fovAt(jw, Uw) : 0, uw >= 0, jw >= 0)
      }
      pathTime(ww) {
        const Pw = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ww <= Pw) return ww;
        const Uw = ww - Pw;
        return Pw + Uw - this.loopMs * Math.floor(Uw / this.loopMs)
      }
      findSegment(ww) {
        const Pw = this.nodes,
          Uw = this.segment;
        let Fw = Uw.index;
        for (ww < Pw[Fw].timeMs && (Fw = 0); Fw < Pw.length - 2 && Pw[Fw + 1].timeMs <= ww;) Fw++;
        const Dw = Math.min(Fw + 1, Pw.length - 1),
          uw = Pw[Dw].timeMs - Pw[Fw].timeMs;
        return Uw.index = Fw, Uw.toIndex = Dw, Uw.segmentMs = uw, Uw.u = uw > 0 ? (0, KP.k)((ww - Pw[Fw].timeMs) / uw, Pw[Fw].easing) : 1, Uw.curved = this.smooth && uw > 0, Uw.beforeIndex = this.prevNodes[Fw], Uw.afterIndex = this.nextNodes[Dw], Uw.beforeMs = this.prevGaps[Fw], Uw.afterMs = this.nextGaps[Dw], Uw
      }
      samplePosition(ww, Pw) {
        const {
          fromTangent: Uw,
          toTangent: Fw,
          curved: Dw
        } = ww, uw = this.nodes[ww.index].position, jw = this.nodes[ww.toIndex].position;
        XP(this.velocities[ww.index], uw, jw, ww.segmentMs, Dw, Uw), XP(this.velocities[ww.toIndex], uw, jw, ww.segmentMs, Dw, Fw);
        const pw = ww.u;
        for (let ow = 0; ow < 3; ow++) Pw[ow] = Dw ? VP(uw[ow], Uw[ow], jw[ow], Fw[ow], pw) : uw[ow] + (jw[ow] - uw[ow]) * pw
      }
      fovAt(ww, Pw) {
        var Uw;
        return null !== (Uw = this.nodes[ww].keyframe.fov) && void 0 !== Uw ? Uw : Pw
      }
      neighbour(ww, Pw) {
        const Uw = this.nodes.length - 1,
          Fw = ww + Pw;
        return Fw >= 0 && Fw <= Uw ? Fw : this.loopMs <= 0 || Uw < 2 ? -1 : Fw < 0 ? Uw - 1 : 1
      }
      gapMs(ww, Pw) {
        const Uw = this.nodes.length - 1;
        if (1 === Pw) {
          const Pw = ww === Uw ? 0 : ww;
          return this.nodes[Pw + 1].timeMs - this.nodes[Pw].timeMs
        }
        const Fw = 0 === ww ? Uw : ww;
        return this.nodes[Fw].timeMs - this.nodes[Fw - 1].timeMs
      }
    }

    function jU(ww, Pw, Uw) {
      return null !== Uw && Number.isFinite(Uw) ? (ww.set(Pw, Uw), Uw) : ww.get(Pw)
    }
    class pU {
      constructor(ww) {
        this.Tt = ww, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Pw => ww.getEntityPosition(Pw), this.readAimPoint = Pw => ww.getEntityAimPoint(Pw)
      }
      aimPoint(ww) {
        return "string" !== typeof ww ? ZP(ww, 3) ? ww : null : this.resolve(ww, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ww) {
        const Pw = "string" === typeof ww ? this.Tt.getEntityAimPoint(ww) : ww;
        return Pw && ZP(Pw, 3) ? Pw : null
      }
      feetPosition(ww) {
        return this.resolve(ww, this.readFeet, this.lastFeet)
      }
      heading(ww) {
        const Pw = jU(this.lastHeadings, ww, this.Tt.getEntityHeading(ww));
        return void 0 !== Pw ? Pw : ww === this.Tt.localPlayerId ? 0 : this.heading(this.Tt.localPlayerId)
      }
      pitch(ww) {
        var Pw;
        return null !== (Pw = jU(this.lastPitches, ww, this.Tt.getEntityPitch(ww))) && void 0 !== Pw ? Pw : 0
      }
      lookHeading(ww) {
        var Pw;
        return null !== (Pw = jU(this.lastLookHeadings, ww, this.Tt.getEntityLookHeading(ww))) && void 0 !== Pw ? Pw : this.heading(ww)
      }
      resolve(ww, Pw, Uw) {
        const Fw = Pw(ww);
        let Dw = Uw.get(ww);
        return Fw && ZP(Fw, 3) ? (Dw || (Dw = [0, 0, 0], Uw.set(ww, Dw)), Dw[0] = Fw[0], Dw[1] = Fw[1], Dw[2] = Fw[2], Dw) : Dw || (ww === this.Tt.localPlayerId ? null : this.resolve(this.Tt.localPlayerId, Pw, Uw))
      }
    }
    const oU = 20 * Math.PI / 180,
      LU = Math.cos(oU);
    class KU {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ww, Pw, Uw, Fw) {
        this.advance(Fw);
        const Dw = this.slice;
        ww < Pw && (ww < this.nearest[Dw] || !this.holdsAlong(Dw, Uw)) && (this.nearest[Dw] = ww, this.nearestDir.set(Uw, 3 * Dw));
        let uw = Math.min(ww, Pw);
        for (let ow = 0; ow < 8; ow++) this.nearest[ow] < uw && this.holdsAlong(ow, Uw) && (uw = this.nearest[ow]);
        const jw = this.distance,
          pw = jw < 0 || uw <= jw ? uw : uw + (jw - uw) * Math.exp(-Fw / 150);
        return Pw - pw < .001 ? (this.reset(), Pw) : (this.distance = pw, pw)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      cV(ww) {
        this.distance = ww.distance, this.nearest.set(ww.nearest), this.nearestDir.set(ww.nearestDir), this.slice = ww.slice, this.sliceLeftMs = ww.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ww, Pw) {
        const Uw = 3 * ww;
        return Pw[0] * this.nearestDir[Uw] + Pw[1] * this.nearestDir[Uw + 1] + Pw[2] * this.nearestDir[Uw + 2] >= LU
      }
      advance(ww) {
        if (ww >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ww; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function tU(ww) {
      return {
        heading: ww.heading,
        pitch: ww.pitch
      }
    }

    function eU(ww, Pw) {
      Number.isFinite(ww.heading) && Number.isFinite(ww.pitch) || (0, iw.l)(Pw, ww)
    }

    function QU(ww, Pw, Uw, Fw, Dw) {
      if (Pw) return void(0, iw.m)(Pw, Dw);
      const uw = Fw.aimPoint(Uw);
      uw && (0, iw.q)(ww, uw, Dw)
    }
    class hU {
      constructor(ww, Pw, Uw, Fw) {
        this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.base = tU(Fw)
      }
      update(ww, Pw, Uw) {
        var Fw;
        const Dw = this.settings;
        hP(Dw.position, Uw.position), QU(Dw.position, Dw.lookDirection, null !== (Fw = Dw.lookAt) && void 0 !== Fw ? Fw : this.Tt.localPlayerId, this.targets, this.base), Pw.apply(this.base, Uw), Uw.fov = yP(Dw, this.Tt)
      }
      continueFrom(ww) {
        ww instanceof hU && (0, iw.l)(ww.base, this.base)
      }
      reset(ww) {
        eU(this.base, ww)
      }
    }
    class EU {
      constructor(ww, Pw, Uw, Fw) {
        this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.jZ = [0, 0, 0], this.started = !1, this.pull = new KU, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new GP.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = tU(Fw), this.goal = [...Fw.position]
      }
      update(ww, Pw, Uw, Fw) {
        var Dw, uw;
        const jw = this.settings,
          pw = null !== (Dw = jw.target) && void 0 !== Dw ? Dw : this.Tt.localPlayerId,
          ow = this.targets.feetPosition(pw),
          Lw = "eye" === jw.anchor,
          Kw = Lw && !jw.lookDirection && void 0 === jw.lookAt;
        this.drag.update(Fw);
        let tw = !1;
        var ew, Qw;
        ow && (tw = this.foundFeet && IP(this.lastFeet, ow) > 32 + .1 * ww, hP(ow, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (ew = Lw ? this.targets.aimPoint(pw) : null) && void 0 !== ew ? ew : ow, pw), Kw || this.drag.orbit(this.goal, null !== (Qw = this.targets.aimPoint(pw)) && void 0 !== Qw ? Qw : ow));
        const hw = null !== (uw = jw.smoothMs) && void 0 !== uw ? uw : 0;
        !this.started || hw < 1 || tw ? (hP(this.goal, this.smoothed), this.jZ.fill(0), this.started = !0) : RP(this.smoothed, this.jZ, this.goal, hw, ww), tw && this.pull.reset(), hP(this.smoothed, Uw.position);
        const Ew = !0 === jw.avoidTerrain ? this.pullIn(pw, ww, Uw) : 1;
        let Zw = this.goal;
        if ("target" === jw.offsetSpace) Zw = Uw.position;
        else if (Ew < 1) {
          Zw = this.aimOrigin;
          for (let ww = 0; ww < 3; ww++) Zw[ww] = Uw.position[ww] + (this.goal[ww] - this.smoothed[ww]) * Ew
        }
        if (Kw) {
          const Pw = this.targets.lookHeading(pw),
            Uw = this.targets.pitch(pw),
            Fw = 1 - Math.exp(-ww / 50),
            Dw = (0, iw.r)(this.eyeHeading + (0, iw.s)(this.eyeHeading, Pw) * Fw),
            uw = this.eyePitch + (Uw - this.eyePitch) * Fw,
            jw = pw !== this.Tt.localPlayerId && Number.isFinite(Dw) && Number.isFinite(uw) && !tw;
          this.eyeHeading = jw ? Dw : (0, iw.r)(Pw), this.eyePitch = jw ? uw : Uw, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var gw;
          this.eyeHeading = NaN, this.eyePitch = NaN, QU(Zw, jw.lookDirection, null !== (gw = jw.lookAt) && void 0 !== gw ? gw : pw, this.targets, this.base)
        }
        Pw.apply(Kw && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Uw), Uw.fov = yP(jw, this.Tt)
      }
      continueFrom(ww) {
        ww instanceof EU && Cw(ww.settings.target, this.settings.target) && ((0, iw.l)(ww.base, this.base), hP(ww.goal, this.goal), hP(ww.lastFeet, this.lastFeet), this.foundFeet = ww.foundFeet, hP(ww.smoothed, this.smoothed), hP(ww.jZ, this.jZ), this.started = ww.started, this.eyeHeading = ww.eyeHeading, this.eyePitch = ww.eyePitch, ww.settings.anchor === this.settings.anchor && this.drag.cV(ww.drag), !0 === ww.settings.avoidTerrain && this.pull.cV(ww.pull))
      }
      reset(ww) {
        eU(this.base, ww), this.jZ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ww, Pw, Uw) {
        const Fw = this.targets.aimPoint(ww),
          Dw = Uw.position,
          uw = Fw ? IP(Fw, Dw) : NaN;
        if (!Fw || !(uw > 0)) return this.pull.reset(), 1;
        const jw = this.toCamera;
        for (let ow = 0; ow < 3; ow++) jw[ow] = (Dw[ow] - Fw[ow]) / uw;
        const pw = this.pull.update(function(ww, Pw, Uw, Fw) {
          const Dw = ww.raycastTerrain(Pw, Uw, Fw);
          return null !== Dw && Number.isFinite(Dw) ? Math.min(Fw, Math.max(0, Dw - .2)) : Fw
        }(this.Tt, Fw, jw, uw), uw, jw, Pw);
        if (pw >= uw) return 1;
        for (let ow = 0; ow < 3; ow++) Dw[ow] = Fw[ow] + jw[ow] * pw;
        return pw / uw
      }
      placeGoal(ww, Pw) {
        const Uw = this.settings.offset;
        let Fw = Uw[0],
          Dw = Uw[2];
        if ("target" === this.settings.offsetSpace) {
          const ww = this.targets.heading(Pw),
            uw = Math.cos(ww),
            jw = Math.sin(ww);
          Fw = Uw[0] * uw + Uw[2] * jw, Dw = -Uw[0] * jw + Uw[2] * uw
        }
        this.goal[0] = ww[0] + Fw, this.goal[1] = ww[1] + Uw[1], this.goal[2] = ww[2] + Dw
      }
    }
    class ZU {
      constructor(ww, Pw, Uw, Fw) {
        var Dw, uw;
        this.settings = ww, this.Tt = Pw, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ww.keyframes.length > 0 ? new uU(ww.keyframes, null === (Dw = ww.smooth) || void 0 === Dw || Dw, null !== (uw = ww.loop) && void 0 !== uw && uw) : null, this.base = EP(Fw, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ww => Uw.aimPoint(ww)
      }
      update(ww, Pw, Uw) {
        this.elapsedMs += ww;
        const Fw = yP(this.settings, this.Tt);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Fw, this.base) : this.base.fov = Fw, hP(this.base.position, Uw.position), Uw.fov = this.base.fov, Pw.apply(this.base, Uw)
      }
      continueFrom(ww) {
        ww instanceof ZU && Cw(ww.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ww.elapsedMs, EP(ww.base, this.base))
      }
      reset(ww) {
        eU(this.base, ww), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function gU(ww, Pw) {
      return function(ww, Pw) {
        return Cw(ww, Pw, vw)
      }(ww, Pw)
    }
    class WU {
      constructor(ww, Pw, Uw) {
        var Fw;
        this.settings = ww, this.Tt = Pw, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Dw = null !== Uw && Uw.settings.mode === ww.mode,
          uw = Dw ? Uw.pose : Pw.getDefaultPose();
        this.pose = EP(uw, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = EP(Dw ? Uw.lastGoodPose : uw, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new cP(ww.playerLook), this.targets = null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.targets) && void 0 !== Fw ? Fw : new pU(Pw);
        const jw = EP(uw, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Dw && Uw.look.unapply(jw, jw), this.mode = function(ww, Pw, Uw, Fw) {
          switch (ww.mode) {
            case "fixed":
              return new hU(ww, Pw, Uw, Fw);
            case "follow":
              return new EU(ww, Pw, Uw, Fw);
            case "path":
              return new ZU(ww, Pw, Uw, Fw);
            case "frame":
              return new OP(ww, Pw, Uw, Fw)
          }
        }(ww, Pw, this.targets, jw), Dw && (this.look.continueFrom(Uw.look), this.mode.continueFrom(Uw.mode))
      }
      update(ww, Pw) {
        return this.look.update(ww, Pw), this.mode.update(ww, this.look, this.pose, Pw), gP(this.pose) ? EP(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), EP(this.lastGoodPose, this.pose), this.mode.reset(gP(this.lastGoodPose) ? this.lastGoodPose : this.Tt.getDefaultPose())), this.pose
      }
    }

    function nU(ww) {
      return [0, 0, ww[2], ww[3]]
    }
    class sU {
      constructor(ww) {
        this.Tt = ww, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new eP, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(ww) {
        const Pw = function(ww) {
          if ("object" !== typeof ww || null === ww) return {
            mode: "default"
          };
          const Pw = {
              blendInMs: AP(ww.blendInMs, 0, yw),
              blendEasing: fP(ww.blendEasing),
              transition: YP(ww.transition),
              letterbox: SP(ww.letterbox),
              hideHud: SP(ww.hideHud)
            },
            Uw = {
              mode: "default",
              ...Pw
            };
          if ("default" === ww.mode || "fixed" === ww.mode && !ZP(ww.position, 3)) return Uw;
          const Fw = {
            ...Pw,
            fov: AP(ww.fov, Rw, Ow),
            playerFacing: (Dw = ww.playerFacing, nP.includes(Dw) ? Dw : void 0),
            playerLook: BP(ww.playerLook)
          };
          var Dw, uw, jw;
          switch (ww.mode) {
            case "fixed":
              return {
                ...ww, ...Fw, position: lP(ww.position), lookAt: dP(ww.lookAt), lookDirection: mP(ww.lookDirection)
              };
            case "follow":
              return {
                ...ww, ...Fw, target: "string" === typeof ww.target ? ww.target : void 0, anchor: (jw = ww.anchor, sP.includes(jw) ? jw : void 0), lookAt: dP(ww.lookAt), offset: (uw = ww.offset, Array.isArray(uw) ? [aP(uw[0], -Tw, Tw, 0), aP(uw[1], -Tw, Tw, 0), aP(uw[2], -Tw, Tw, 0)] : [0, 0, 0]), lookDirection: mP(ww.lookDirection), smoothMs: AP(ww.smoothMs, 0, Jw)
              };
            case "path":
              return {
                ...ww, ...Fw, keyframes: xP(ww.keyframes)
              };
            case "frame":
              return {
                ...ww, ...Fw, targets: MP(ww.targets), viewHeading: AP(ww.viewHeading, -FP, FP), viewElevation: AP(ww.viewElevation, 0, DP), padding: AP(ww.padding, 0, UP), closestDistance: AP(ww.closestDistance, 0, UP), furthestDistance: AP(ww.furthestDistance, 0, UP), smoothMs: AP(ww.smoothMs, 0, Jw)
              };
            default:
              return Uw
          }
        }(ww);
        if (Cw(Pw, this.pending ? this.pending.settings : this.settings)) return;
        const Uw = gU(this.settings, Pw);
        if (void 0 !== Pw.transition && !Uw) return this.pending = {
          settings: Pw,
          shot: "default" === Pw.mode ? null : new WU(Pw, this.Tt, null)
        }, void this.fade.fadeOut(Pw.transition);
        const Fw = null !== this.pending;
        this.pending = null, !Fw && Uw || this.fade.fadeIn(Iw), this.show(Pw, !1)
      }
      show(ww, Pw) {
        var Uw, Fw;
        if (Cw(ww, this.settings)) return;
        const Dw = !Pw && gU(this.settings, ww);
        this.settings = ww;
        const uw = null !== this.blend && this.blend.elapsedMs > 0,
          jw = EP(this.hasOutput ? this.output : this.Tt.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ww.mode ? null : new WU(ww, this.Tt, Pw ? null : this.shot), Dw) return;
        const pw = Pw || !this.shot && !this.hasOutput ? 0 : null !== (Uw = ww.blendInMs) && void 0 !== Uw ? Uw : 0;
        if (pw <= 0) return void(this.blend = null);
        const ow = (0, KP.m)(null !== (Fw = ww.blendEasing) && void 0 !== Fw ? Fw : "easeInOut");
        this.blend = {
          from: jw,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: pw,
          easing: uw ? nU(ow) : ow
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
      update(ww, Pw) {
        const Uw = Number.isFinite(ww) && ww > 0 ? ww : 0;
        if (this.fade.advance(Uw) && null !== this.pending) {
          const {
            settings: ww
          } = this.pending;
          this.pending = null, this.show(ww, !0)
        }
        this.loadingPositions.length = 0;
        const Fw = this.pending;
        if (null !== Fw && void 0 !== Fw && Fw.shot) {
          const ww = "path" === Fw.settings.mode ? 0 : Uw;
          this.noteLoadingPosition(Fw.shot.update(ww, QP).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Dw = this.shot ? this.shot.update(Uw, Pw) : this.Tt.getDefaultPose();
        this.shot && this.noteLoadingPosition(Dw.position);
        const uw = this.blend;
        if (!uw) return this.writeOutput(Dw);
        uw.elapsedMs += Uw;
        const jw = Math.min(1, uw.elapsedMs / uw.durationMs);
        if (uw.headingDelta = Number.isFinite(uw.headingDelta) ? (0, iw.t)(uw.headingDelta, Dw.heading - uw.from.heading) : (0, iw.s)(uw.from.heading, Dw.heading), function(ww, Pw, Uw, Fw, Dw) {
            for (let uw = 0; uw < 3; uw++) Dw.position[uw] = ww.position[uw] + (Pw.position[uw] - ww.position[uw]) * Fw;
            Dw.heading = (0, iw.r)(ww.heading + Uw * Fw), Dw.pitch = ww.pitch + (Pw.pitch - ww.pitch) * Fw, Dw.fov = ww.fov + (Pw.fov - ww.fov) * Fw
          }(uw.from, Dw, uw.headingDelta, (0, KP.k)(jw, uw.easing), this.mixed), jw >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else uw.fromScripted && this.noteLoadingPosition(uw.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ww) {
        if (ww.every(Number.isFinite)) {
          const Pw = this.loadingPositions;
          Pw.push(hP(ww, this.loadingSlots[Pw.length]))
        }
      }
      writeOutput(ww) {
        const Pw = this.output;
        gP(ww) ? EP(ww, Pw) : this.hasOutput || EP(this.Tt.getDefaultPose(), Pw), Pw.pitch = (0, iw.j)(Pw.pitch);
        const Uw = this.Tt.getDefaultFov(),
          Fw = Number.isFinite(Uw) && Uw > 0 && Uw < 180,
          Dw = Fw ? Math.min(Rw, Uw) : Rw,
          uw = Fw ? Math.max(Ow, Uw) : Ow;
        return Pw.fov = Number.isFinite(Pw.fov) ? Math.min(uw, Math.max(Dw, Pw.fov)) : uw, this.hasOutput = !0, Pw
      }
    }
    var aU = Uw(43701),
      AU = Uw(4308);

    function lU(ww) {
      if (!qP(ww)) return null;
      const Pw = Number(ww);
      return (0 | Pw) === Pw ? Pw : null
    }
    class dU {
      constructor(ww) {
        this.api = ww, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.QU = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Ew.Ic, this.localName = String(Ew.Ic)
      }
      readView() {
        this.defaultPoseRead = !1, this.QU = null;
        const ww = this.api.queries.directorView() >= Ew.yb.BYTES ? this.api.scratchData(Ew.yb.BYTES, "the director's view") : null;
        null !== ww && (this.defaultFov = (0, Sw.v)(Ew.yb.fov(ww, 0)), this.baseFov = (0, Sw.v)(Ew.yb.baseFov(ww, 0)), this.aspect = Ew.yb.aspect(ww, 0), this.bodyHeading = Ew.yb.bodyHeading(ww, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ww) {
        this.viewHeading = ww
      }
      get localPlayerId() {
        const ww = Ew.y.localId(this.api.apiView, 0);
        return ww !== this.localId && (this.localId = ww, this.localName = String(ww)), this.localName
      }
      getEntityPosition(ww) {
        return this.readEntity(ww) ? this.entityFeet : null
      }
      getEntityAimPoint(ww) {
        return this.readEntity(ww) ? this.entityAim : null
      }
      getEntityHeading(ww) {
        const Pw = lU(ww);
        if (null === Pw) return null;
        const Uw = Ew.y.localId(this.api.apiView, 0);
        return Pw === Uw && Uw !== Ew.Ic ? this.viewHeading : this.readEntity(ww) ? this.entityHeading : null
      }
      getEntityPitch(ww) {
        return this.readEntity(ww) ? this.entityPitch : null
      }
      getEntityLookHeading(ww) {
        return this.readEntity(ww) ? this.entityLookHeading : null
      }
      raycastTerrain(ww, Pw, Uw) {
        const Fw = this.api.queries.cameraSweep(ww[0], ww[1], ww[2], Pw[0], Pw[1], Pw[2], Uw);
        return Fw < Uw - 1e-6 ? Fw : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ww = this.defaultPose;
        ww.fov = this.defaultFov;
        const Pw = this.api.queries.directorDefaultPose() >= Ew.qb.BYTES ? this.api.scratchData(Ew.qb.BYTES, "the director's default pose") : null;
        if (null === Pw) return ww;
        for (let Uw = 0; Uw < 3; Uw++) ww.position[Uw] = Ew.qb.eye(Pw, 0, Uw);
        return ww.heading = Ew.qb.heading(Pw, 0), ww.pitch = Ew.qb.pitch(Pw, 0), ww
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
      readEntity(ww) {
        const Pw = lU(ww);
        if (null === Pw) return !1;
        if (Pw === this.QU) return this.entityLive;
        this.QU = Pw;
        const Uw = this.api.queries.directorEntity(Pw) >= Ew.sb.BYTES ? this.api.scratchData(Ew.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Uw, null === Uw) return !1;
        for (let uw = 0; uw < 3; uw++) this.entityFeet[uw] = Ew.sb.feet(Uw, 0, uw), this.entityAim[uw] = this.entityFeet[uw];
        this.entityAim[1] += Ew.sb.eyeHeight(Uw, 0), this.entityHeading = Ew.sb.heading(Uw, 0);
        const Fw = Ew.sb.pitch(Uw, 0);
        this.entityPitch = Number.isNaN(Fw) ? null : Fw;
        const Dw = Ew.sb.lookHeading(Uw, 0);
        return this.entityLookHeading = Number.isNaN(Dw) ? null : Dw, !0
      }
    }
    const HU = {
        mode: "default"
      },
      qU = {
        show: () => {},
        clear: () => {}
      };

    function MU() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class mU {
      constructor(ww) {
        this.options = ww, this.Tt = void 0, this.director = void 0, this.latest = HU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          rG: 0,
          IG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Ew.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.nQ = new Int32Array(3 * Ew.vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ew.vd), this.Tt = new dU(ww.api), this.director = new sU(this.Tt)
      }
      settingsChanged(ww) {
        let Pw = HU;
        if (ww.length > 0) try {
          Pw = (0, aU.b)(ww)
        } catch {}
        this.latest = Pw, this.pending = Pw
      }
      call(ww, Pw, Uw, Fw, Dw, uw) {
        var jw, pw;
        this.holding = !1;
        const ow = this.answeredPose && 0 === (Fw & Ew.ub.Held);
        let Lw;
        try {
          Lw = this.answer(ww, Pw, Uw, Fw, Dw, uw), this.threw = !1
        } catch (Kw) {
          this.options.reportError(Kw);
          Lw = !this.threw && this.answeredPose && !ow ? this.sendLastPose() : Ew.nb.None, this.threw = !0
        }
        return this.answeredPose = Lw !== Ew.nb.None, this.holding = this.answeredPose && !ow, null === (jw = (pw = this.options).showFacing) || void 0 === jw || jw.call(pw, this.holding ? this.facing : null), Lw
      }
      holdsView() {
        return this.holding
      }
      answer(ww, Pw, Uw, Fw, Dw, uw) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Tt: jw
        } = this;
        jw.readView();
        if (0 !== (Fw & Ew.ub.Held) || jw.setViewHeading((0, iw.r)(jw.bodyHeading)), void 0 !== this.pending) {
          const ww = this.pending;
          this.pending = void 0, this.director.setSettings(ww), this.syncShownSettings()
        }
        this.readLook((0, AU.c)(Pw), (0, AU.c)(Uw), Fw, (0, AU.c)(Dw), (0, AU.c)(uw));
        const pw = this.director.update(ww / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !pw) return Ew.nb.None;
        const ow = this.lastPose;
        return hP(pw.position, ow.position), ow.heading = (0, iw.r)(pw.heading), ow.pitch = (0, iw.j)(pw.pitch), ow.fovRadians = (0, Sw.j)(pw.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Ew.nb.Pose;
        switch (this.facing) {
          case "camera":
            return Ew.nb.FaceCamera;
          case "cursor":
            return Ew.nb.FaceCursor;
          default:
            return Ew.nb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ww,
          heading: Pw,
          pitch: Uw,
          fovRadians: Fw
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ww[0], ww[1], ww[2], Pw, Uw, Fw) ? Ew.nb.None : this.lastAnswer
      }
      afterFrame(ww) {
        ww ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = HU, this.idle()
      }
      restart() {
        const ww = this.holding;
        this.idle(), this.holding = ww
      }
      idle() {
        var ww, Pw;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new sU(this.Tt), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ww = (Pw = this.options).showFacing) || void 0 === ww || ww.call(Pw, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ww = this.director.getSettings();
        if (ww === this.shownSettings) return;
        this.shownSettings = ww;
        const Pw = function(ww) {
          var Pw;
          const Uw = "default" === ww.mode ? "movement" : null !== (Pw = ww.playerFacing) && void 0 !== Pw ? Pw : "movement";
          return "cursor" === Uw ? {
            facing: Uw,
            mouseTurns: null
          } : {
            facing: Uw,
            mouseTurns: "default" !== ww.mode && void 0 !== ww.playerLook ? "look" : "view"
          }
        }(ww);
        this.facing = Pw.facing, this.mouseTurns = Pw.mouseTurns
      }
      readLook(ww, Pw, Uw, Fw, Dw) {
        const uw = this.look;
        (0, GP.h)(uw);
        const jw = 0 !== (Uw & Ew.ub.LookPointed);
        if (null === this.mouseTurns && !jw) return uw.rG = 0, uw.IG = 0, void(uw.pointedAt = void 0);
        let pw;
        jw && (this.pointedAt.heading = Fw, this.pointedAt.pitch = Dw, pw = this.pointedAt);
        const {
          Tt: ow
        } = this;
        ow.setViewHeading(function(ww, Pw, Uw, Fw, Dw, uw) {
          return uw.rG = 0, uw.IG = 0, uw.pointedAt = void 0, void 0 !== Fw ? Dw ? (uw.pointedAt = Fw, ww) : (0, iw.r)(Fw.heading) : Dw ? (uw.rG = Pw, uw.IG = Uw, ww) : (0, iw.r)(ww + Pw)
        }(ow.getViewHeading(), ww, Pw, pw, "look" === this.mouseTurns, uw))
      }
      writeCentres(ww) {
        const Pw = this.next,
          Uw = Math.min(ww.length, Ew.vd);
        for (let Fw = 0; Fw < Uw; Fw++)
          for (let Uw = 0; Uw < 3; Uw++) Pw[3 * Fw + Uw] = Math.floor(ww[Fw][Uw] / Ew.J);
        this.setCentres(Uw)
      }
      setCentres(ww) {
        const {
          nQ: Pw,
          next: Uw
        } = this;
        let Fw = ww === this.centresLen;
        for (let Dw = 0; Fw && Dw < 3 * ww; Dw++) Fw = Pw[Dw] === Uw[Dw];
        Fw || (Pw.fill(0), Pw.set(Uw.subarray(0, 3 * ww)), this.centresLen = ww, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ww = this.options.cmd();
        null !== ww && (0, Ew.tf)(ww, 0, this.nQ, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = (Uw = this.options).screen) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : qU
      }
      hidden() {
        var ww;
        return (null !== (ww = this.options.isPageHidden) && void 0 !== ww ? ww : MU)()
      }
      now() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = (Uw = this.options).now) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : performance.now()
      }
    }
    var fU = Uw(958);
    var BU = Uw(41429);
    const zU = Ew.J * Ew.J * Ew.J,
      YU = Math.log2(Ew.J),
      SU = Ew.J - 1,
      iU = 65535,
      kU = Ew.T.BYTES / 4,
      xU = new Uint16Array(zU);

    function GU(ww, Pw, Uw) {
      return ww * Ew.J * Ew.J + Pw * Ew.J + Uw
    }
    class vU {
      constructor(ww) {
        this.chunk = ww
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ww, Pw, Uw) {
        return GU(ww, Pw, Uw)
      }
    }
    class CU {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class yU {
      constructor(ww, Pw, Uw, Fw) {
        this.table = ww, this.slot = Pw, this.generation = Uw, this.epoch = Fw, this.Be = new vU(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = xU, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get vPw() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get zE() {
        const ww = this.gameVoxels(),
          Pw = this.layers ??= new Uint16Array(Ew.J);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Uw = 0; 0 !== this.staleLayers; Uw++) {
          const Fw = 1 << Uw;
          0 !== (this.staleLayers & Fw) && (this.staleLayers &= ~Fw, Pw[Uw] = RU(ww, Uw))
        }
        return Pw
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ww = this.voxelData(),
          Pw = this.writes;
        if (null === Pw || 0 === Pw.ids.size) return ww;
        if (Pw.from !== ww) {
          const Uw = Pw.patched ??= new Uint16Array(zU);
          Uw.set(ww);
          for (const [ww, Fw] of Pw.ids) Uw[ww] = Fw;
          Pw.from = ww
        }
        return Pw.patched
      }
      written(ww) {
        var Pw;
        return null === (Pw = this.writes) || void 0 === Pw ? void 0 : Pw.ids.get(ww)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ww, Pw, Uw) {
        const Fw = this.writes ??= new CU;
        Fw.ids.set(ww, Pw), Uw && Fw.cleared.add(ww), null !== Fw.from && (Fw.patched[ww] = Pw);
        const Dw = 1 << (ww >> YU & SU);
        Fw.layers |= Dw, this.staleLayers |= Dw, this.writeCount++
      }
      clearWrites() {
        const ww = this.writes;
        null !== ww && (this.staleLayers |= ww.layers, ww.ids.clear(), ww.cleared.clear(), ww.layers = 0, ww.from = null)
      }
      dataCleared(ww) {
        var Pw;
        return !0 === (null === (Pw = this.writes) || void 0 === Pw ? void 0 : Pw.cleared.has(ww))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ww = this.table.slotWords(),
          Pw = this.slot * kU;
        if (this.epoch !== this.table.epoch || Pw + kU > ww.length || 0 === ww[Pw + 3] || ww[Pw + 2] !== this.generation) return this.data = xU, this.dataPtr = 0, xU;
        this.version = ww[Pw + 1];
        const Uw = ww[Pw + 0],
          Fw = ww.buffer;
        return Uw === this.dataPtr && Fw === this.dataBuffer || (this.dataPtr = Uw, this.dataBuffer = Fw, this.data = this.table.voxelsAt(Fw, Uw)), this.data
      }
    }

    function RU(ww, Pw) {
      const Uw = ww[Pw * Ew.J];
      for (let Fw = 0; Fw < Ew.J; Fw++) {
        const Dw = GU(Fw, Pw, 0);
        for (let Pw = 0; Pw < Ew.J; Pw++)
          if (ww[Dw + Pw] !== Uw) return iU
      }
      return Uw
    }
    const OU = new Uint32Array(0);

    function cU(ww, Pw, Uw) {
      return GU(ww & SU, Pw & SU, Uw & SU)
    }
    class TU {
      constructor(ww, Pw) {
        this.memory = ww, this.apiView = Pw, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = OU, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = OU, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ww, Pw, Uw, Fw, Dw, uw) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, uw === Ew.W.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (uw !== Ew.W.Stored && uw !== Ew.W.Unloaded) throw new hw.e(`ChunkSlot flags ${uw}`);
        const jw = (0, BU.e)(ww, Pw, Uw);
        if (jw < 0) return;
        if (uw === Ew.W.Unloaded) return void this.chunks.delete(jw);
        const pw = this.chunks.get(jw);
        (null === pw || void 0 === pw ? void 0 : pw.slot) === Fw && pw.generation === Dw || this.chunks.set(jw, new yU(this, Fw, Dw, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ww = this.apiView(),
          Pw = Ew.y.chunkSlotsPtr(ww, 0),
          Uw = Ew.y.chunkSlotsLen(ww, 0);
        Pw === this.slotsPtr && Uw === this.slotsLen || (this.slotsPtr = Pw, this.slotsLen = Uw, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ww = this.apiView(),
          Pw = Ew.y.walkThroughPtr(ww, 0),
          Uw = Ew.y.walkThroughLen(ww, 0);
        Pw === this.walkPtr && Uw === this.walkLen || (this.walkPtr = Pw, this.walkLen = Uw, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ww of this.written) ww.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ww = this.memory().buffer;
        var Pw;
        ww !== this.slotsBuffer && (this.slotsBuffer = ww, this.slots = null !== (Pw = (0, hw.p)(Uint32Array, ww, this.slotsPtr, this.slotsLen * kU, "the chunk directory")) && void 0 !== Pw ? Pw : OU);
        return this.slots
      }
      voxelsAt(ww, Pw) {
        try {
          var Uw;
          return null !== (Uw = (0, hw.p)(Uint16Array, ww, Pw, zU, "a chunk's voxels")) && void 0 !== Uw ? Uw : xU
        } catch (Fw) {
          if (!(Fw instanceof hw.e)) throw Fw;
          return this.corruption ??= Fw, xU
        }
      }
      chunk(ww, Pw, Uw) {
        var Fw;
        return null !== (Fw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) && void 0 !== Fw ? Fw : null
      }
      isLoaded(ww, Pw, Uw) {
        return void 0 !== this.chunkAt(Math.floor(ww), Math.floor(Pw), Math.floor(Uw))
      }
      Kj(ww, Pw, Uw) {
        var Fw;
        const Dw = Math.floor(ww),
          uw = Math.floor(Pw),
          jw = Math.floor(Uw),
          pw = this.chunkAt(Dw, uw, jw);
        if (!pw) return 0;
        const ow = cU(Dw, uw, jw);
        return null !== (Fw = pw.written(ow)) && void 0 !== Fw ? Fw : pw.voxelData()[ow]
      }
      setOverlay(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const uw = this.chunkAt(ww, Pw, Uw);
        return !!uw && (uw.hasWrites() || this.written.push(uw), uw.write(cU(ww, Pw, Uw), Fw, Dw), !0)
      }
      version(ww, Pw, Uw) {
        var Fw, Dw;
        return null !== (Fw = null === (Dw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) || void 0 === Dw ? void 0 : Dw.vPw) && void 0 !== Fw ? Fw : null
      }
      scan(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        const ow = Ew.J;
        let Lw = 0;
        for (let Kw = Math.floor(Pw / ow); Kw * ow < Dw; Kw++) {
          const tw = Kw * ow,
            ew = Math.min(Dw - tw, ow);
          for (let Dw = Math.floor(ww / ow); Dw * ow < Fw; Dw++) {
            const Qw = Dw * ow,
              hw = Math.min(Fw - Qw, ow);
            for (let Fw = Math.floor(Uw / ow); Fw * ow < uw; Fw++) {
              const Ew = this.chunks.get((0, BU.e)(Dw, Kw, Fw));
              if (!Ew) continue;
              const Zw = Fw * ow,
                gw = Math.max(Uw - Zw, 0),
                Ww = Math.min(uw - Zw, ow),
                nw = Ew.zE,
                sw = Ew.gameVoxels();
              for (let Uw = Math.max(Pw - tw, 0); Uw < ew; Uw++) {
                const Pw = nw[Uw];
                if (Pw === iU || 0 !== jw[Pw]) {
                  Lw++;
                  for (let Pw = Math.max(ww - Qw, 0); Pw < hw; Pw++) {
                    const ww = GU(Pw, Uw, 0);
                    for (let Fw = gw; Fw < Ww; Fw++) {
                      const Dw = sw[ww + Fw];
                      0 !== jw[Dw] && pw.push(Qw + Pw, tw + Uw, Zw + Fw, Dw)
                    }
                  }
                }
              }
            }
          }
        }
        return Lw
      }
      columnTops(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        ! function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
          const tw = fU.h.ft,
            ew = Dw - Uw;
          let Qw = ew * (uw - Fw);
          Lw.fill(0, 0, Qw);
          for (let hw = Math.floor((pw - 1) / tw);
            (hw + 1) * tw > jw; hw--) {
            const Ew = hw * tw;
            for (let Zw = Math.floor(Uw / tw); Zw * tw < Dw; Zw++) {
              const gw = Zw * tw,
                Ww = Math.max(Uw - gw, 0),
                nw = Math.min(Dw - gw, tw);
              for (let Dw = Math.floor(Fw / tw); Dw * tw < uw; Dw++) {
                const sw = ww(Zw, hw, Dw);
                if (!sw) continue;
                const aw = Dw * tw,
                  Aw = Math.max(Fw - aw, 0),
                  lw = Math.min(uw - aw, tw),
                  dw = sw.zE,
                  Hw = sw.Be,
                  qw = Hw.data;
                for (let ww = Math.min(pw - 1 - Ew, tw - 1); ww >= Math.max(jw - Ew, 0); ww--) {
                  const Dw = dw[ww],
                    uw = Dw === Pw;
                  if (uw || 0 !== ow[Dw]) {
                    for (let Pw = Ww; Pw < nw; Pw++)
                      for (let jw = Aw; jw < lw; jw++) {
                        const pw = (aw + jw - Fw) * ew + gw + Pw - Uw;
                        if (0 !== Lw[pw]) continue;
                        const tw = uw ? qw[Hw.index(Pw, ww, jw)] : Dw;
                        0 !== ow[tw] && (Lw[pw] = tw, Kw[pw] = Ew + ww, Qw--)
                      }
                    if (0 === Qw) return
                  }
                }
              }
            }
          }
        }(((ww, Pw, Uw) => {
          var Fw;
          return null !== (Fw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) && void 0 !== Fw ? Fw : null
        }), iU, ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow)
      }
      dataCleared(ww, Pw, Uw) {
        var Fw;
        const Dw = Math.floor(ww),
          uw = Math.floor(Pw),
          jw = Math.floor(Uw);
        return !0 === (null === (Fw = this.chunkAt(Dw, uw, jw)) || void 0 === Fw ? void 0 : Fw.dataCleared(cU(Dw, uw, jw)))
      }
      isWalkThrough(ww) {
        if (!Number.isInteger(ww) || ww < 0 || ww > 65535) return !1;
        const Pw = this.walkWords(),
          Uw = ww >>> 5;
        return Uw < Pw.length && 1 === (Pw[Uw] >>> (31 & ww) & 1)
      }
      walkWords() {
        const ww = this.memory().buffer;
        var Pw;
        ww !== this.walkBuffer && (this.walkBuffer = ww, this.walk = null !== (Pw = (0, hw.p)(Uint32Array, ww, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Pw ? Pw : OU);
        return this.walk
      }
      chunkAt(ww, Pw, Uw) {
        if ((0 | ww) !== ww || (0 | Pw) !== Pw || (0 | Uw) !== Uw) return;
        const Fw = (0, BU.e)(ww >> YU, Pw >> YU, Uw >> YU);
        return Fw !== this.lastKey && (this.lastKey = Fw, this.lastChunk = this.chunks.get(Fw)), this.lastChunk
      }
    }
    var JU = Uw(46418),
      VU = Uw(45234),
      rU = Uw(45350),
      IU = Uw(38132),
      XU = Uw(18),
      NU = Uw(46422),
      bU = Uw(42031),
      wF = Uw(38538),
      PF = Uw(46428);
    const UF = {
        now: () => performance.now(),
        after: (ww, Pw) => {
          const Uw = setTimeout(Pw, ww);
          return () => {
            clearTimeout(Uw)
          }
        }
      },
      FF = PF.c / PF.j * 1e3 + 200;
    class DF {
      constructor(ww, Pw, Uw) {
        this.send = ww, this.isSuspended = Pw, this.clock = Uw, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ww, Pw) {
        const Uw = (0, PF.m)(ww, Pw);
        null !== Uw && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ww)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Uw,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Uw))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < PF.c || this.clock.now() - this.sentAt[0] >= FF
      }
      sendNow(ww) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > PF.c && this.sentAt.shift(), this.send(ww)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= PF.g) return;
        const ww = this.held.map((ww => {
          let {
            message: Pw
          } = ww;
          return Pw.hj
        }));
        this.held.length = 0, console.warn(`Dropping ${ww.length} game messages, the oldest held over ${PF.g} ms: ${JSON.stringify(ww)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ww = this.isSuspended() ? 250 : this.sentAt[0] + FF - this.clock.now();
        this.cancelFlush = this.clock.after(ww, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ww = this.held[0];
            this.held.shift(), this.sendNow(ww.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var uF = Uw(4378),
      jF = Uw.n(uF);
    const pF = [1, 1, 1];

    function oF(ww) {
      if (!ww) return [...pF];
      try {
        const [Pw, Uw, Fw] = jF()(ww).rgb().array();
        return [Pw / 255, Uw / 255, Fw / 255]
      } catch (Pw) {
        return console.warn(`Invalid groundArrowPath colour "${ww}":`, Pw), [...pF]
      }
    }
    var LF = Uw(38123),
      KF = Uw(38113);
    const tF = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      eF = [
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
      QF = eF.map((ww => {
        let [Pw] = ww;
        return Pw
      })),
      hF = Uint8Array.from(eF, (ww => {
        let [, Pw] = ww;
        return Pw
      })),
      EF = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      ZF = 8,
      gF = [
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
    var WF = Uw(12773),
      nF = Uw(38091),
      sF = Uw(1691),
      aF = Uw(38115);
    const AF = "waterEnter",
      lF = "waterDive",
      dF = "waterSwim",
      HF = "waterUnder",
      qF = "waterMove",
      MF = "waterBubble",
      mF = [HF, qF],
      fF = [AF, lF, dF, MF, ...mF];
    var BF = Uw(38086),
      zF = Uw(978);
    class YF {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zF.d;
        this.sound = ww, this.onError = Pw, this.idle = Uw, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ww => {
          this.cancelIdle = null;
          try {
            if (ww.timeRemaining() >= 1) {
              let ww = this.queue.shift();
              for (; void 0 !== ww && !this.load(ww);) ww = this.queue.shift()
            }
          } catch (Pw) {
            this.onError(Pw)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ww) {
        const Pw = [...ww].sort(((ww, Pw) => ww - Pw));
        for (const Uw of Pw) this.asked.has(Uw) || (this.asked.add(Uw), this.queue.push(Uw));
        this.schedule()
      }
      cancel() {
        var ww;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ww) {
        const Pw = this.sound(ww, !1),
          Uw = this.sound(ww, !0),
          [Fw, Dw] = "unloaded" === Pw.state() && "unloaded" !== Uw.state() ? [Uw, Pw] : [Pw, Uw],
          uw = this.gen,
          jw = () => {
            try {
              uw === this.gen && "unloaded" === Dw.state() && Dw.load()
            } catch (ww) {
              this.onError(ww)
            }
          },
          pw = Fw.state();
        return "unloaded" === pw ? (Fw.once("load", jw), Fw.load(), !0) : "unloaded" === Dw.state() && ("loading" === pw ? (Fw.once("load", jw), !1) : (Dw.load(), !0))
      }
    }
    var SF = Uw(43858);

    function iF(ww) {
      var Pw;
      const Uw = function(ww) {
        let Pw = 0,
          Uw = QF.length;
        for (; Pw < Uw;) {
          const Fw = Pw + Uw >>> 1;
          QF[Fw] < ww ? Pw = Fw + 1 : Uw = Fw
        }
        return Pw
      }(ww);
      if ("" === ww || null === (Pw = QF[Uw]) || void 0 === Pw || !Pw.startsWith(ww)) return null;
      if (QF[Uw] === ww) return [Uw, 1];
      let Fw = Uw + 1;
      for (; Fw < QF.length && QF[Fw].startsWith(ww);) Fw++;
      return [Uw, Fw - Uw]
    }

    function kF(ww) {
      let [Pw, Uw] = ww, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Uw ? Pw : Pw + Math.floor(Fw() * Uw)
    }

    function xF(ww) {
      for (const Pw of gF)
        if (Pw[0] <= ww && ww < Pw[0] + Pw[1]) return Pw;
      return null
    }

    function GF(ww) {
      const Pw = [];
      for (const Uw of ww) {
        const ww = iF(Uw);
        if (null !== ww)
          for (let Uw = ww[0]; Uw < ww[0] + ww[1]; Uw++) Pw.push(Uw)
      }
      return Pw
    }

    function vF(ww) {
      const Pw = [];
      for (let Uw = 0; Uw < hF.length; Uw++) hF[Uw] === ww && Pw.push(Uw);
      return Pw
    }
    const CF = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      yF = fU.h.FQ * fU.h.playerEyeToHeightRatio,
      RF = [0, 0, -1, 0, 1, 0],
      OF = tF.indexOf("note");

    function cF(ww) {
      return ww >= 0 ? Math.min(1, ww) : 0
    }
    class TF {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.group = ww, this.loudness = Pw, this.startMs = Uw, this.howl = Fw, this.host = Dw, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ww = this.host.alive(this.id);
        return ww ? 1e3 * this.howl.duration(this.id) / ww.rate : 0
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
    class JF {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ww, this.listener = Pw, this.now = Uw, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new BF.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ww => this.aliveVoice(ww),
          started: ww => this.started.has(ww),
          drop: ww => {
            var Pw;
            null === (Pw = this.live.get(ww)) || void 0 === Pw || Pw.howl.stop(ww), this.forget(ww)
          }
        }, this.handlers = {
          playSound: (ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) => {
            if (Fw >= QF.length) return;
            const Lw = 0 !== (Dw & Ew.Kd.Loop);
            (0, sF.l)("audio") && QF[Fw].startsWith("water") && (0, sF.i)("audio", `water: play ${QF[Fw]} volume ${jw.toFixed(2)}${Lw?" loop":""}${Dw&Ew.Kd.TwoD?"":" spatial (not the local player's)"}`), Dw & Ew.Kd.TwoD ? this.start(Fw, !1, jw, uw, pw, Lw, xF(Fw)) : this.startSpatial(Fw, jw, uw, pw, Lw, ww, Pw, Uw, ow, this.earDistSq(ww, Pw, Uw), xF(Fw))
          },
          soundPos: (ww, Pw, Uw, Fw) => {
            const Dw = this.core.get(Fw);
            var uw;
            void 0 !== Dw && (null === (uw = this.live.get(Dw)) || void 0 === uw || uw.howl.pos(Uw, Pw, ww, Dw))
          },
          soundSet: (ww, Pw, Uw, Fw) => {
            const Dw = this.core.get(ww),
              uw = void 0 === Dw ? void 0 : this.live.get(Dw);
            void 0 !== Dw && uw && (this.setRel(Dw, Pw), uw.rate = Uw, uw.howl.rate(Uw, Dw), uw.spatial && uw.howl.pannerAttr({
              refDistance: Fw
            }, Dw))
          },
          soundFade: (ww, Pw, Uw, Fw) => {
            const Dw = this.core.get(ww);
            void 0 !== Dw && this.fade(Dw, Pw, Uw, 0 !== (Fw & Ew.Gd.StopAfter))
          },
          soundStop: ww => {
            const Pw = this.core.get(ww);
            var Uw;
            void 0 !== Pw && (null === (Uw = this.live.get(Pw)) || void 0 === Uw || Uw.howl.stop(Pw), this.forget(Pw))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new YF(((ww, Pw) => this.howl(ww, Pw)), (ww => {
          this.errors++, console.error("Audio preload failed", ww)
        }), Fw)
      }
      preload(ww) {
        this.loader.preload(ww)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ww = 0; ww < QF.length; ww++) {
          if (nF.b.has(tF[hF[ww]])) continue;
          const Pw = [];
          for (const Uw of [!1, !0]) {
            const Fw = VF(ww, Uw),
              Dw = this.howls.get(Fw);
            void 0 !== Dw && "loading" !== Dw.state() && Pw.push({
              key: Fw,
              howl: Dw
            })
          }
          if (Pw.some((ww => {
              let {
                howl: Pw
              } = ww;
              return "loaded" === Pw.state()
            })))
            for (const {
                key: ww,
                howl: Uw
              }
              of Pw) this.howls.delete(ww), "loaded" === Uw.state() ? (0, WF.i)(Uw) : Uw.unload()
        }
      }
      onAudioEvent(ww, Pw, Uw, Fw) {
        if (ww < Ew.w.PlaySound || ww > Ew.w.SoundReset) return !1;
        try {
          return (0, Ew.Wd)(ww, Pw, Uw, Fw, this.handlers)
        } catch (Dw) {
          return this.errors++, console.error("Audio event failed", Dw), !0
        }
      }
      applyListener(ww) {
        const Pw = 0 !== Ew.B.underwater(ww, 0);
        Pw !== this.underwater && (this.underwater = Pw, this.listener.muffle(Pw));
        const Uw = 0 !== Ew.B.waterNear(ww, 0);
        if (Uw !== this.waterNear && (this.waterNear = Uw, Uw)) try {
          for (const ww of GF(mF)) {
            const Pw = this.howl(ww, !1);
            "unloaded" === Pw.state() && Pw.load()
          }
        } catch (uw) {
          this.errors++, console.error("Audio preload failed", uw)
        }
        const Fw = this.nextPose;
        for (let jw = 0; jw < 3; jw++) Fw[2 - jw] = Ew.B.listener(ww, 0, jw), Fw[5 - jw] = Ew.B.forward(ww, 0, jw), Fw[8 - jw] = Ew.B.up(ww, 0, jw);
        0 === Fw[3] && 0 === Fw[4] && 0 === Fw[5] && Fw.set(this.posed ? this.pose.subarray(3) : RF, 3);
        for (let jw = 0; jw < 9; jw++)
          if (!Number.isFinite(Fw[jw])) return;
        const Dw = this.pose;
        if (this.posed) {
          let ww = !0;
          for (let Pw = 0; Pw < 9 && ww; Pw++) ww = Fw[Pw] === Dw[Pw];
          if (ww) return
        }
        this.listener.apply(Fw) && (Dw.set(Fw), this.posed = !0)
      }
      playGame(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const pw = iF(ww);
        if (null === pw) return SF.c;
        const ow = kF(pw),
          Lw = pw[1] > 1 ? pw : null;
        if (!Uw) {
          const {
            howl: ww,
            id: Uw
          } = this.start(ow, !1, Pw, 0, 1, jw, Lw);
          return this.gameSound(ww, Uw, !1)
        }
        const Kw = Uw[0],
          tw = Uw[1] + yF,
          ew = Uw[2];
        if (!Number.isFinite(Kw) || !Number.isFinite(tw) || !Number.isFinite(ew)) return SF.c;
        let Qw;
        if (Fw) {
          const ww = Kw - Fw[0],
            Pw = tw - Fw[1],
            Uw = ew - Fw[2];
          if (Qw = ww * ww + Pw * Pw + Uw * Uw, Qw > Dw * Dw) return SF.c
        } else Qw = this.earDistSq(Kw, tw, ew);
        const hw = this.startSpatial(ow, Pw, 0, 1, jw, Kw, tw, ew, uw, Qw, Lw);
        return hw ? this.gameSound(hw.howl, hw.id, !0) : SF.c
      }
      setMaster(ww, Pw) {
        this.level = cF(ww);
        const Uw = Pw ? this.level : 0;
        if (Uw !== this.master) {
          this.master = Uw;
          for (const [ww, Pw] of this.live) Pw.fadeMs = 0, Pw.gain = Pw.rel * this.master, (0, WF.g)(Pw.howl, Pw.gain, ww)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Pw of [...this.core.values()]) {
          var ww;
          null === (ww = this.live.get(Pw)) || void 0 === ww || ww.howl.stop(Pw)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ww, Pw] of [...this.live]) Pw.howl.stop(ww), this.forget(ww);
        this.core.clear()
      }
      gameSound(ww, Pw, Uw) {
        const Fw = {
          stop: () => (this.live.has(Pw) && ww.stop(Pw), Fw),
          fade: (ww, Uw, Dw) => {
            var uw, jw;
            const pw = this.level > 0 ? Uw / this.level : Uw > 0 && null !== (uw = null === (jw = this.live.get(Pw)) || void 0 === jw ? void 0 : jw.rel) && void 0 !== uw ? uw : 0;
            return this.fade(Pw, pw, Dw, !1), Fw
          },
          rate: Uw => {
            const Dw = this.live.get(Pw);
            return Dw && (Dw.rate = function(ww) {
              return ww > 0 && ww < 1 / 0 ? ww : 1
            }(Uw), ww.rate(Dw.rate, Pw)), Fw
          },
          getVolume: () => {
            var ww, Uw;
            return (null !== (ww = null === (Uw = this.live.get(Pw)) || void 0 === Uw ? void 0 : Uw.rel) && void 0 !== ww ? ww : 0) * this.level
          },
          getRelativeVolume: () => {
            var ww, Uw;
            return null !== (ww = null === (Uw = this.live.get(Pw)) || void 0 === Uw ? void 0 : Uw.rel) && void 0 !== ww ? ww : 0
          },
          setRelativeVolume: ww => (this.setRel(Pw, ww), Fw),
          setPannerAttr: Dw => {
            if (Uw && this.live.has(Pw)) {
              const Uw = {
                ...CF,
                refDistance: IU.f
              };
              for (const [ww, Pw] of Object.entries(Dw)) "number" !== typeof Pw && "string" !== typeof Pw || (Uw[ww] = Pw);
              ww.pannerAttr({
                coneOuterAngle: Uw.coneOuterAngle
              }, Pw), ww.pannerAttr(Uw, Pw)
            }
            return Fw
          },
          setPosition: Dw => (Uw && this.live.has(Pw) && Number.isFinite(Dw[0] + Dw[1] + Dw[2]) && ww.pos(Dw[2], Dw[1], Dw[0], Pw), Fw),
          setMuffle: Uw => (this.live.has(Pw) && this.listener.muffleSound(ww, Pw, Uw), Fw)
        };
        return Fw
      }
      startSpatial(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
        const tw = this.howl(ww, !0);
        let ew = null;
        if (!Dw) {
          if (this.failed.has(tw)) return null;
          const Uw = hF[ww] === OF ? null : (0, BF.j)(QF[ww]),
            Fw = (0, BF.g)(cF(Pw), Math.sqrt(Lw), ow);
          if (ew = new TF(Uw, Fw, this.now(), tw, this.voiceHost), !this.voices.admit(ew)) return null
        }
        this.loadOnFirstPlay(tw, Kw, !0);
        const Qw = function(ww, Pw, Uw, Fw, Dw) {
          if ("loaded" !== ww.state() || 0 !== ww._queue.length || !Number.isFinite(Pw + Uw + Fw)) return Dw();
          ww._pos = [Fw, Uw, Pw];
          try {
            return Dw()
          } finally {
            ww._pos = null
          }
        }(tw, uw, jw, pw, (() => this.start(ww, !0, Pw, Uw, Fw, Dw, Kw)));
        return ew && (ew.id = Qw.id, ew.direct = "loaded" === tw.state() && !tw._playLock), tw.pannerAttr({
          coneOuterAngle: 360
        }, Qw.id), tw.pannerAttr({
          ...CF,
          refDistance: ow
        }, Qw.id), tw.pos(pw, jw, uw, Qw.id), !Dw && this.posed && (0, aF.h)() && (0, aF.f)(tF[hF[ww]], QF[ww], uw - this.pose[2], pw - this.pose[0]), Qw
      }
      aliveVoice(ww) {
        const Pw = this.live.get(ww);
        if (!Pw) return;
        const Uw = Pw.howl._soundById(ww);
        if (Uw && !Uw._ended) return Pw;
        this.forget(ww)
      }
      earDistSq(ww, Pw, Uw) {
        if (!this.posed) return 0;
        const Fw = ww - this.pose[2],
          Dw = Pw - this.pose[1],
          uw = Uw - this.pose[0];
        return Fw * Fw + Dw * Dw + uw * uw
      }
      start(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const pw = cF(Uw),
          ow = this.howl(ww, Pw);
        this.loadOnFirstPlay(ow, jw, Pw);
        const Lw = ow.play(WF.c),
          Kw = pw * this.master;
        return (0, WF.g)(ow, Kw, Lw), this.live.set(Lw, {
          howl: ow,
          rel: pw,
          gain: Kw,
          fadeFrom: Kw,
          fadeAt: 0,
          fadeMs: 0,
          rate: Dw,
          handle: Fw,
          spatial: Pw,
          stopTimer: void 0
        }), 0 !== Fw && this.core.set(Fw, Lw), 1 !== Dw && ow.rate(Dw, Lw), uw && ow.loop(!0, Lw), {
          howl: ow,
          id: Lw
        }
      }
      loadOnFirstPlay(ww, Pw, Uw) {
        "unloaded" === ww.state() && (ww.load(), null !== Pw && this.loadPick(Pw, Uw))
      }
      loadPick(ww, Pw) {
        let [Uw, Fw] = ww;
        for (let uw = Uw; uw < Uw + Fw; uw++) {
          var Dw;
          const ww = this.howl(uw, Pw);
          "unloaded" === ww.state() && "loading" !== (null === (Dw = this.howls.get(VF(uw, !Pw))) || void 0 === Dw ? void 0 : Dw.state()) && ww.load()
        }
      }
      howl(ww, Pw) {
        const Uw = VF(ww, Pw);
        let Fw = this.howls.get(Uw);
        if (!Fw) {
          const Dw = this.createHowl(QF[ww], Pw);
          Dw.on("end", (ww => {
            Dw.loop(ww) || this.forget(ww)
          })), Dw.on("stop", (ww => {
            this.forget(ww)
          })), Dw.on("play", (ww => {
            this.live.has(ww) && this.started.add(ww)
          })), Dw.on("loaderror", (ww => {
            if ("loaded" !== Dw.state()) {
              this.failed.add(Dw);
              for (const [ww, Pw] of this.live) Pw.howl === Dw && this.forget(ww)
            } else "number" === typeof ww && this.forget(ww)
          })), this.howls.set(Uw, Dw), Fw = Dw
        }
        return Fw
      }
      setRel(ww, Pw) {
        const Uw = this.live.get(ww);
        Uw && (rF(Uw), Uw.fadeMs = 0, Uw.rel = cF(Pw), Uw.gain = Uw.rel * this.master, (0, WF.g)(Uw.howl, Uw.gain, ww))
      }
      fade(ww, Pw, Uw, Fw) {
        const Dw = this.live.get(ww);
        if (!Dw) return;
        rF(Dw);
        const {
          howl: uw
        } = Dw, jw = this.gainNow(Dw);
        Dw.rel = cF(Pw), Dw.gain = Dw.rel * this.master;
        const pw = Uw > 0 ? Math.min(Uw, 65535) : 0,
          ow = "loaded" !== uw.state() || uw._playLock,
          Lw = 0 === pw || jw === Dw.gain || ow && uw._queue.some((ww => "fade" === ww.event));
        Dw.fadeMs = Lw ? 0 : pw, Lw ? (0, WF.g)(uw, Dw.gain, ww) : (Dw.fadeFrom = jw, Dw.fadeAt = this.now(), uw.fade(jw, Dw.gain, pw, ww)), Fw && (Lw ? uw.stop(ww) : Dw.stopTimer = setTimeout((() => {
          Dw.stopTimer = void 0, uw.stop(ww)
        }), pw))
      }
      gainNow(ww) {
        if (ww.fadeMs > 0) {
          const Pw = (this.now() - ww.fadeAt) / ww.fadeMs;
          if (Pw < 1) return ww.fadeFrom + (ww.gain - ww.fadeFrom) * Math.max(0, Pw);
          ww.fadeMs = 0
        }
        return ww.gain
      }
      forget(ww) {
        this.started.delete(ww);
        const Pw = this.live.get(ww);
        Pw && (rF(Pw), this.live.delete(ww), 0 !== Pw.handle && this.core.get(Pw.handle) === ww && this.core.delete(Pw.handle))
      }
    }

    function VF(ww, Pw) {
      return 2 * ww + (Pw ? 1 : 0)
    }

    function rF(ww) {
      void 0 !== ww.stopTimer && (clearTimeout(ww.stopTimer), ww.stopTimer = void 0)
    }
    var IF = Uw(43677);

    function XF(ww, Pw) {
      return Pw.set(ww), Pw
    }
    class NF {
      constructor(ww, Pw, Uw, Fw) {
        this.key = ww, this.model = Pw, this.host = Fw, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Uy = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.oQ = !1, this.capacity = Math.max(1, Math.ceil(Uw)), this.records = new Float32Array(this.capacity * JU.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Ew.cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Fw.cmd())
      }
      setOrigin(ww, Pw, Uw) {
        this.origin[0] = ww, this.origin[1] = Pw, this.origin[2] = Uw
      }
      markDirty(ww) {
        !this.oQ && ww >= 0 && ww < this.capacity && ww < Ew.cc.Max && this.uG(ww, ww + 1)
      }
      commit(ww) {
        if (this.oQ) return;
        (ww = Math.min(Math.max(Math.floor(ww), 0), this.capacity, Ew.cc.Max)) > this.count && this.uG(this.count, ww), this.count = ww;
        const {
          origin: Pw,
          sentOrigin: Uw,
          dirtyList: Fw
        } = this, Dw = this.Uy !== ww, uw = Uw[0] !== Pw[0] || Uw[1] !== Pw[1] || Uw[2] !== Pw[2];
        if (0 === Fw.length && !Dw && !uw) return;
        const jw = this.host.cmd();
        if (!jw || !this.make(jw)) return;
        const pw = Fw.length,
          {
            records: ow,
            tailView: Lw
          } = this;
        for (let Kw = 0; Kw < pw; Kw++) {
          const ww = Fw[Kw],
            Pw = ww * JU.d,
            Uw = Kw * Ew.cc.Bytes,
            Dw = 0 !== ow[Pw + JU.e] ? Ew.cc.Hidden : 0;
          Lw.setUint32(Uw, (ww | Dw) >>> 0, !0), Lw.setFloat32(Uw + 4, ow[Pw], !0), Lw.setFloat32(Uw + 8, ow[Pw + 1], !0), Lw.setFloat32(Uw + 12, ow[Pw + 2], !0)
        }
        if ((0, Ew.Ce)(jw, 0, this.key, ww, Pw, pw, this.tailOf(pw))) {
          for (let ww = 0; ww < pw; ww++) this.isDirty[Fw[ww]] = 0;
          Fw.length = 0, this.Uy = ww, Uw[0] = Pw[0], Uw[1] = Pw[1], Uw[2] = Pw[2]
        }
      }
      grow(ww) {
        (ww = Math.ceil(ww)) <= this.capacity || this.oQ || (this.records = XF(this.records, new Float32Array(ww * JU.d)), this.isDirty = XF(this.isDirty, new Uint8Array(ww)), this.tail = new Uint8Array(ww * Ew.cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ww)
      }
      dispose() {
        this.oQ || (this.oQ = !0, this.host.oQ(this, this.made ? this.key : null))
      }
      make(ww) {
        if (!this.made && ww) {
          const {
            item: Pw,
            scale: Uw,
            yaw: Fw
          } = this.model;
          this.made = (0, Ew.Ge)(ww, 0, this.key, Pw, Uw, Fw)
        }
        return this.made
      }
      tailOf(ww) {
        const Pw = ww * Ew.cc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Pw || (this.tailCut = this.tail.subarray(0, Pw)), this.tailCut
      }
      uG(ww, Pw) {
        const {
          dirtyList: Uw,
          isDirty: Fw
        } = this;
        for (let Dw = ww; Dw < Pw; Dw++) 0 === Fw[Dw] && (Fw[Dw] = 1, Uw.push(Dw))
      }
    }
    var bF = Uw(789),
      wD = Uw(46434);
    const PD = new TextEncoder,
      UD = new Uint8Array(0),
      FD = [0, 0, 0];
    class DD {
      constructor(ww, Pw) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ww,
          serverId: Pw,
          owes: ww => {
            this.owing.add(ww)
          },
          settled: (ww, Pw) => {
            this.owing.delete(ww), Pw && this.live.delete(ww)
          }
        }
      }
      create(ww, Pw) {
        return Uw = ww, bF.p.includes(Uw) ? this.add({
          lifeform: tw.d.indexOf(ww)
        }, Pw) : null;
        var Uw
      }
      createCosmetic(ww, Pw) {
        const Uw = wD.COSMETIC_MODEL_KEYS.get(ww);
        return void 0 === Uw ? null : this.add({
          attachment: Uw
        }, Pw)
      }
      add(ww, Pw) {
        const Uw = new uD(++this.keys, ww, Pw, this.host);
        return this.live.add(Uw), Uw
      }
      disposeAll() {
        for (const ww of [...this.live]) ww.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ww = this.host.cmd();
        for (const Pw of this.owing)
          if (!Pw.sync(ww)) return
      }
    }
    class uD {
      constructor(ww, Pw, Uw, Fw) {
        this.key = ww, this.source = Pw, this.scale = Uw, this.host = Fw, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = UD, this.perch = null, this.owed = 1, this.oQ = !1, this.sync()
      }
      setPose(ww, Pw) {
        this.oQ || (this.feet[0] = ww[0], this.feet[1] = ww[1], this.feet[2] = ww[2], this.yaw = Pw, this.owed |= 2, this.sync())
      }
      setVisible(ww) {
        this.oQ || ww === this.visible || (this.visible = ww, this.owed |= 4, this.sync())
      }
      setClip(ww) {
        this.oQ || ww === this.clip || (this.clip = ww, this.clipBytes = null === ww ? UD : PD.encode(ww), this.owed |= 16, this.sync())
      }
      setPerch(ww) {
        this.oQ || (this.perch = ww, this.owed |= 32, this.sync())
      }
      dispose() {
        this.oQ || (this.oQ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ww) ? (this.host.settled(this, this.oQ), !0) : (this.host.owes(this), !1)
      }
      write(ww) {
        if (!ww) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Ew.Me)(ww, 0, this.key, this.source.lifeform, this.scale) : (0, Ew.he)(ww, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Pw,
          perch: Uw
        } = this, Fw = (2 & Pw ? Ew.Dc.Pose : 0) | (4 & Pw ? Ew.Dc.Visible : 0) | (16 & Pw ? Ew.Dc.Clip : 0) | (32 & Pw ? Ew.Dc.Perch : 0);
        if (0 !== Fw) {
          var Dw, uw;
          if (!(0, Ew.Le)(ww, 0, this.key, Fw, this.visible ? 1 : 0, Uw ? 1 : 0, this.feet, this.yaw, Uw ? this.host.serverId(Uw.QU) : 0, null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.offset) && void 0 !== Dw ? Dw : FD, null !== (uw = null === Uw || void 0 === Uw ? void 0 : Uw.yaw) && void 0 !== uw ? uw : 0, 16 & Pw ? this.clipBytes : UD)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Ew.He)(ww, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var jD = Uw(44009);

    function pD(ww, Pw, Uw, Fw) {
      return (0, jD.b)(), (0, Ew.xf)(ww, Pw, Uw, Fw)
    }
    var oD = Uw(43668),
      LD = Uw(44029);
    const KD = [0, 0, 0],
      tD = [0, 0, 0],
      eD = [0, 0, 0],
      QD = [0, 0, 0],
      hD = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      ED = [0, 0, 0],
      ZD = [0, 0],
      gD = [1, 1, 1],
      WD = 1 / 3;
    const nD = VU.g;

    function sD(ww) {
      const Pw = VU.d[ww],
        Uw = Pw && VU.g[Pw.mainMultiblock];
      return Uw && {
        main: Uw,
        x: Pw.compX,
        y: Pw.compY,
        z: Pw.compZ
      }
    }

    function aD(ww) {
      if (null === ww || void 0 === ww) return Ew.Ic;
      const Pw = +ww;
      return Number.isInteger(Pw) && Pw >= -2147483648 && Pw <= 2147483647 && String(Pw) === String(ww) ? Pw : Ew.Ic
    }

    function AD(ww, Pw, Uw) {
      return (0, Ew.Gf)(ww, 0, Pw, null !== Uw && void 0 !== Uw ? Uw : Number.NaN)
    }
    class lD {
      constructor(ww) {
        this.deps = ww, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new DD((() => this.deps.cmd()), aD), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * JU.h), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new DF((ww => {
          const Pw = this.deps.sendCmd();
          null !== Pw && pD(Pw, 0, oD.b.GameCodeMessage, (0, aU.c)((0, oD.v)(ww)))
        }), (() => this.deps.connectionSuspended()), UF), this.poolHost = {
          cmd: () => this.deps.cmd(),
          oQ: (ww, Pw) => {
            this.livePools.delete(ww), null !== Pw && (this.owedFrees.push(Pw), this.flushOwed())
          }
        }, this.api = ww.api, this.live = ww.live, this.chunks = ww.chunks, this.items = ww.items, this.tables = ww.tables
      }
      isLocal(ww) {
        return null !== ww && void 0 !== ww && +ww === this.api.localId
      }
      assertLocal(ww, Pw) {
        if (!this.isLocal(ww)) throw new Error(`Attempted to ${Pw} for a player that is not the local player`)
      }
      pH(ww) {
        const Pw = this.api.pH(ww);
        if (!Pw) throw new Error(`Entity ${ww} has no replicated position`);
        return Pw
      }
      checkValid(ww) {
        return !!this.deps.isSessionLive() && (null === ww || void 0 === ww || this.api.checkValid(ww))
      }
      isAlive(ww) {
        return !1 !== this.api.isAlive(ww)
      }
      getItemStat(ww, Pw, Uw) {
        return this.isLocal(ww) || null !== ww && "Player" === this.api.getEntityType(ww) ? this.tables.getItemStat(Pw, Uw) : this.tables.getDefaultItemStat(Pw, Uw)
      }
      getClientOption(ww, Pw) {
        return this.assertLocal(ww, "get a client option"), this.tables.getClientOption(Pw)
      }
      openShop(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ww, "open shop"), pw.l.Kt("showShopFromServer", {
          toggle: Pw,
          Xu: Uw
        }, !0)
      }
      sendMessage(ww, Pw, Uw) {
        this.assertLocal(ww, "send a message");
        const Fw = "string" === typeof Pw ? [{
          str: Pw,
          style: Uw
        }] : Pw;
        pw.l.Kt("chat", {
          content: Fw
        }, !0)
      }
      getEntityType(ww) {
        return this.api.getEntityType(ww)
      }
      getEntityName(ww) {
        const Pw = aD(ww);
        return Pw === Ew.Ic ? void 0 : (0, IF.h)(this.api, Pw)
      }
      hasEffect(ww, Pw) {
        const Uw = aD(ww);
        return Uw !== Ew.Ic && (0, IF.f)(this.api, Uw, Pw)
      }
      getMetaInfo(ww) {
        return this.tables.getMetaInfo(ww)
      }
      getPlayerDbId(ww) {
        return this.assertLocal(ww, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ww, Pw, Uw) {
        if (!this.chunks.dataCleared(ww, Pw, Uw)) return (0, IF.d)(this.api, ww, Pw, Uw)
      }
      Qe(ww, Pw, Uw, Fw) {
        this.setBlockId(ww, Pw, Uw, this.tables.getItemId(Fw))
      }
      setOtherEntitySetting(ww, Pw, Uw, Fw) {
        if (!this.isLocal(ww)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Ew.Uc, Uw)) throw new Error(`Unknown other-entity setting ${Uw}`);
        const Dw = Ew.Uc[Uw],
          uw = aD(Pw);
        if (uw === Ew.Ic || !this.deps.beforeWrite()) return;
        const jw = (0, aU.c)(Fw);
        if (jw.length > 16384) throw new Error(`The other-entity setting ${Uw}'s value is over 16384 bytes`);
        const pw = this.api.memoryView(Uint8Array, this.api.scratch(), jw.length, "set_other_entity_setting's value");
        pw && (pw.set(jw), this.api.queries.setOtherEntitySetting(uw, Dw, jw.length))
      }
      getPositionView(ww) {
        return this.live.position(+ww)
      }
      readDrawnPosition(ww, Pw) {
        return this.api.readDrawnPosition(aD(ww), Pw)
      }
      getDrawnHeading(ww) {
        const Pw = this.drawnEntity(ww);
        if (!Pw) return null;
        if (1 === Ew.sb.headingIsDrawn(Pw, 0)) return Ew.sb.heading(Pw, 0);
        const Uw = this.api.apiView;
        return this.isLocal(ww) && 0 === (Ew.y.playerFlags(Uw, 0) & Ew.pd.FreeCam) ? Ew.y.heading(Uw, 0) : null
      }
      getDrawnEyeHeight(ww) {
        const Pw = this.drawnEntity(ww),
          Uw = Pw ? Ew.sb.eyeHeight(Pw, 0) : 0;
        return Uw > 0 ? Uw : null
      }
      isArmourPartWorn(ww, Pw) {
        const Uw = this.drawnEntity(ww);
        return null !== Uw && 0 !== (Ew.sb.armourWorn(Uw, 0) & 1 << tw.b.indexOf(Pw))
      }
      drawnEntity(ww) {
        const Pw = aD(ww);
        return Pw === Ew.Ic || this.api.queries.directorEntity(Pw) < Ew.sb.BYTES ? null : this.api.scratchData(Ew.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ww) {
        const Pw = aD(ww);
        return Pw !== Ew.Ic && 1 === this.api.queries.entityDrawn(Pw)
      }
      getPlayerIds() {
        return LD.f.ids()
      }
      getPlayerCosmetics(ww) {
        var Pw;
        return null !== (Pw = (0, LD.i)(ww)) && void 0 !== Pw ? Pw : null
      }
      getLocalPlayerMovement() {
        const ww = Ew.y.playerFlags(this.api.apiView, 0);
        return 0 === (ww & Ew.pd.Replay) && this.api.readDrawnPosition(this.api.localId, eD) ? {
          onGround: 0 !== (ww & Ew.pd.OnGround),
          jumpHeld: 0 !== (ww & Ew.pd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, rU.l)(this.deps.localPhysicsType())
      }
      oR(ww) {
        return this.isLocal(ww) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ww, Pw;
        return "Gun" === (null === (ww = this.aliveHeld()) || void 0 === ww || null === (Pw = ww.typeObj) || void 0 === Pw ? void 0 : Pw.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ww, Pw;
        const Uw = (0, bU.d)(XU.d.get("crosshairGameView"), XU.d.get("crosshairShownOverride"));
        if (null !== Uw) return Uw;
        const Fw = null === (ww = this.aliveHeld()) || void 0 === ww ? void 0 : ww.typeObj,
          Dw = "Gun" === (null === Fw || void 0 === Fw ? void 0 : Fw.type),
          uw = Dw || !0 === (null === Fw || void 0 === Fw ? void 0 : Fw.showsAimingUi),
          jw = 0 === (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.ZoomFirstPerson),
          pw = null !== (Pw = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Pw ? Pw : null;
        return (0, bU.g)({
          gun: Dw,
          aimable: uw
        }, jw, (0, wF.e)(), pw)
      }
      setCrosshairShown(ww) {
        XU.d.set({
          crosshairShownOverride: ww
        })
      }
      getInventoryFreeSlotCount(ww) {
        return this.isLocal(ww) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ww) {
        return this.isLocal(ww) ? this.items.selectedSlot : null
      }
      getItemSlot(ww, Pw) {
        return this.isLocal(ww) ? this.items.slot(Pw) : null
      }
      swapInventorySlots(ww, Pw) {
        return this.items.swap(ww, Pw)
      }
      isPlayerCrouching(ww) {
        if (this.isLocal(ww)) return 0 !== (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.Crouching);
        const Pw = aD(ww);
        return Pw !== Ew.Ic && 1 === this.api.queries.entityCrouching(Pw)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.fR()
      }
      getActionRay() {
        const ww = this.api.apiView;
        for (let Pw = 0; Pw < 3; Pw++) hD.origin[Pw] = Ew.y.yPw(ww, 0, Pw), hD.direction[Pw] = Ew.y.actionDir(ww, 0, Pw);
        return hD
      }
      canModifyBlockAt(ww, Pw, Uw) {
        return 1 === this.api.queries.canModify(ww, Pw, Uw)
      }
      isSolidToPlayerBlockId(ww) {
        return this.tables.isSolidBlockId(ww) && !this.chunks.isWalkThrough(ww)
      }
      blockNameToBlockId(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ww, Pw)
      }
      blockIdToBlockName(ww) {
        return this.tables.nameOfId(ww)
      }
      RPw(ww, Pw, Uw, Fw, Dw) {
        return 1 === this.api.queries.terrainBlocked(Fw, ww, Pw, Uw, aD(null !== Dw && void 0 !== Dw ? Dw : null))
      }
      getChunkVersion(ww, Pw, Uw) {
        return this.chunks.version(ww, Pw, Uw)
      }
      scanBlocks(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        return this.chunks.scan(ww, Pw, Uw, Fw, Dw, uw, jw, pw)
      }
      readColumnTops(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        this.chunks.columnTops(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ww, Pw, Uw) {
        return this.chunks.isLoaded(ww, Pw, Uw)
      }
      getBlockId(ww, Pw, Uw) {
        return this.chunks.Kj(ww, Pw, Uw)
      }
      playSound(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ww)) return null;
        const jw = this.playSoundFrom(Pw, Uw, Dw, uw);
        return 1 === Fw ? jw : jw.rate(Fw)
      }
      preloadSounds(ww) {
        var Pw, Uw;
        null === (Pw = (Uw = this.deps).preloadSounds) || void 0 === Pw || Pw.call(Uw, ww)
      }
      prepareSoundMuffle(ww) {
        (0, LF.f)(ww)
      }
      setLavaMuffle(ww) {
        (0, KF.i)(ww)
      }
      playSoundFrom(ww, Pw, Uw, Fw) {
        var Dw, uw;
        const jw = this.deps.playSound;
        if (!jw) return SF.c;
        const pw = null === Uw || void 0 === Uw ? void 0 : Uw.TF,
          ow = null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.maxHearDist) && void 0 !== Dw ? Dw : IU.b,
          Lw = null !== (uw = null === Uw || void 0 === Uw ? void 0 : Uw.refDistance) && void 0 !== uw ? uw : IU.f;
        let Kw = null;
        if (Array.isArray(pw)) KD[0] = pw[0], KD[1] = pw[1], KD[2] = pw[2], Kw = KD;
        else if (void 0 !== pw && null !== pw) {
          const ww = aD(pw);
          if (!this.api.isLocal(ww)) {
            if (!this.api.readPosition(ww, KD)) return SF.c;
            Kw = KD
          }
        }
        return jw(ww, Pw, Kw, Kw && this.ear(), ow, Lw, Fw)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, tD)) tD[1] += yF;
        else {
          const ww = this.api.apiView;
          if (0 === Ew.y.viewProj(ww, 0, 3) && 0 === Ew.y.viewProj(ww, 0, 7) && 0 === Ew.y.viewProj(ww, 0, 11)) return null;
          for (let Pw = 0; Pw < 3; Pw++) tD[Pw] = Ew.y.eye(ww, 0, Pw)
        }
        return Number.isFinite(tD[0] + tD[1] + tD[2]) ? tD : null
      }
      setBlockId(ww, Pw, Uw, Fw) {
        if (!Number.isInteger(Fw) || Fw < 0 || Fw > 65535) throw new Error(`Invalid block id ${Fw}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ww, Pw, Uw)) return;
        const Dw = Math.floor(ww),
          uw = Math.floor(Pw),
          jw = Math.floor(Uw),
          pw = this.predictedCells(Dw, uw, jw, Fw);
        if (1 === this.api.queries.Qe(Dw, uw, jw, Fw)) {
          for (let ww = 0; ww < pw.length; ww += 5) this.chunks.setOverlay(pw[ww], pw[ww + 1], pw[ww + 2], pw[ww + 3], 1 === pw[ww + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(ww) {
        return (0, NU.f)(XU.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ww)
      }
      createParticles(ww, Pw) {
        return this.deps.particles.create(ww, Pw)
      }
      playParticleEffect(ww) {
        this.deps.particles.playEffect(ww)
      }
      burstParticlePreset(ww, Pw, Uw) {
        this.deps.particles.burstPreset(ww, Pw, Uw)
      }
      createGameMesh(ww, Pw, Uw) {
        const Fw = ++this.meshKeys,
          Dw = this.deps.cmd();
        if (!Dw) return Fw;
        const {
          look: uw,
          colour: jw
        } = function(ww) {
          switch (ww.kind) {
            case void 0:
            case "flatEmissive":
              return ww.onTop ? {
                look: Ew.Qb.FlatOnTop,
                colour: [...ww.rgb, ww.alpha]
              } : ww.opaque ? {
                look: Ew.Qb.FlatOpaque,
                colour: [...ww.rgb, 1]
              } : {
                look: Ew.Qb.Flat,
                colour: [...ww.rgb, ww.alpha]
              };
            case "chevronPath":
              return {
                look: Ew.Qb.Chevrons, colour: [...oF(ww.colour), ww.alpha]
              };
            case "furnaceFire":
              return {
                look: Ew.Qb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Pw), pw = Math.floor(ww.positions.length / 3), ow = function(ww, Pw) {
          const Uw = Math.floor(ww.positions.length / 3),
            Fw = ww.indices.length,
            Dw = Uw * (Pw ? 5 : 3),
            uw = new Uint8Array(4 * (Dw + Fw)),
            jw = new DataView(uw.buffer);
          for (let Lw = 0; Lw < 3 * Uw; Lw++) jw.setFloat32(4 * Lw, ww.positions[Lw], !0);
          if (Pw) {
            var pw;
            const Pw = null !== (pw = ww.uvs) && void 0 !== pw ? pw : [];
            for (let ww = 0; ww < 2 * Uw; ww++) {
              var ow;
              jw.setFloat32(4 * (3 * Uw + ww), null !== (ow = Pw[ww]) && void 0 !== ow ? ow : 0, !0)
            }
          }
          for (let Lw = 0; Lw < Fw; Lw++) jw.setUint32(4 * (Dw + Lw), ww.indices[Lw], !0);
          return uw
        }(ww, (0, JU.j)(Pw));
        return (0, Ew.re)(Dw, 0, Fw, uw, jw, Uw, pw, ww.indices.length, ow) && this.liveMeshes.add(Fw), Fw
      }
      setGameMesh(ww, Pw) {
        var Uw;
        const Fw = this.deps.cmd();
        if (!Fw) return;
        let Dw = 0;
        Pw.anchor && (Dw |= Ew.Sb.Anchor, ED[0] = Pw.anchor[0], ED[1] = Pw.anchor[1], ED[2] = Pw.anchor[2]), void 0 !== Pw.visible && (Dw |= Ew.Sb.Visible), Pw.uvOffset && (Dw |= Ew.Sb.UvOffset, ZD[0] = Pw.uvOffset[0], ZD[1] = Pw.uvOffset[1]);
        const uw = null !== (Uw = Pw.visibility) && void 0 !== Uw ? Uw : 1;
        void 0 !== Pw.visibility && (Dw |= Ew.Sb.Visibility), Pw.scale && (Dw |= Ew.Sb.Scale, gD[0] = Pw.scale[0], gD[1] = Pw.scale[1], gD[2] = Pw.scale[2]), 0 !== Dw && (0, Ew.ze)(Fw, 0, ww, Dw, Pw.visible ? 1 : 0, ED, ZD, uw, gD)
      }
      disposeGameMesh(ww) {
        const Pw = this.deps.cmd();
        Pw && !(0, Ew.ve)(Pw, 0, ww) || this.liveMeshes.delete(ww)
      }
      hasPackModel(ww) {
        var Pw, Uw, Fw;
        return null !== (Pw = null === (Uw = (Fw = this.deps).hasPackModel) || void 0 === Uw ? void 0 : Uw.call(Fw, ww)) && void 0 !== Pw && Pw
      }
      disposeGameOutput() {
        const ww = ww => {
          try {
            ww()
          } catch (Pw) {
            console.error("Error freeing client game output", Pw)
          }
        };
        for (const Pw of [...this.liveMeshes]) ww((() => {
          this.disposeGameMesh(Pw)
        }));
        for (const Pw of [...this.livePools]) ww((() => {
          Pw.dispose()
        }));
        ww((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ww((() => {
          this.setGroundArrowStyle(null)
        })), ww((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ww((() => {
          this.setCrosshairShown(null)
        })), ww((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ww((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ww, Pw) {
        const Uw = this.tables.idOf(ww.item);
        if (void 0 === Uw) return null;
        const Fw = new NF(++this.poolKeys, {
          item: Uw,
          scale: ww.scale,
          yaw: ww.yaw
        }, Pw, this.poolHost);
        return this.livePools.add(Fw), Fw
      }
      createMobModel(ww, Pw) {
        return this.mobModels.create(ww, Pw)
      }
      createCosmeticModel(ww, Pw) {
        return this.mobModels.createCosmetic(ww, Pw)
      }
      setRouteChevrons(ww) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ww || 0 === ww.cells.length) return;
        const Pw = `${ww.colour} ${ww.alpha}`;
        Pw !== this.routeLook && (this.routeLook = Pw, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ww) {
          const [Pw, Uw, Fw] = ww[0].pos, Dw = [], uw = [], jw = [];
          return ww.forEach(((ww, pw) => {
            let {
              pos: ow,
              way: [Lw, Kw]
            } = ww;
            const tw = ow[0] - Pw + .5,
              ew = ow[1] - Uw + .04,
              Qw = ow[2] - Fw + .5,
              [hw, Ew] = [.35 * -Kw, .35 * Lw],
              [Zw, gw] = [pw * WD, (pw + 1) * WD],
              Ww = Dw.length / 3;
            Dw.push(tw - .5 * Lw + hw, ew, Qw - .5 * Kw + Ew), Dw.push(tw - .5 * Lw - hw, ew, Qw - .5 * Kw - Ew), Dw.push(tw + .5 * Lw + hw, ew, Qw + .5 * Kw + Ew), Dw.push(tw + .5 * Lw - hw, ew, Qw + .5 * Kw - Ew), uw.push(0, Zw, 1, Zw, 0, gw, 1, gw), jw.push(Ww, Ww + 1, Ww + 2, Ww + 1, Ww + 3, Ww + 2)
          })), {
            positions: Dw,
            uvs: uw,
            indices: jw
          }
        }(ww.cells), {
          kind: "chevronPath",
          colour: ww.colour,
          alpha: ww.alpha
        }, ww.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ww) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ww, 250) / 1e3 * 1.2 * WD) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ww) {
        this.pendingStyle = ww, this.flushOwed()
      }
      setLavaLights(ww, Pw) {
        const Uw = 4 * Math.max(0, Math.min(Pw, JU.h));
        for (let Fw = 0; Fw < this.pendingLava.length; Fw++) this.pendingLava[Fw] = Fw < Uw ? ww[Fw] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ww = this.owedFrees;
        if (0 === ww.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const Pw = this.deps.cmd();
        if (!Pw) return ww.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Uw = 0;
        for (; Uw < ww.length && (0, Ew.De)(Pw, 0, ww[Uw]);) Uw++;
        ww.splice(0, Uw);
        const Fw = this.pendingStyle;
        if (void 0 !== Fw) {
          (Fw ? (0, Ew.Hf)(Pw, 0, Fw.width, Fw.alpha, 1, Fw.endAtSolidFace ? 1 : 0) : (0, Ew.Hf)(Pw, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Dw = this.pendingFar;
        void 0 !== Dw && (0, Ew.Cf)(Pw, 0, null !== Dw && void 0 !== Dw ? Dw : 0, null === Dw ? 1 : 0) && (this.pendingFar = void 0);
        const uw = this.pendingTurn;
        void 0 !== uw && (0, Ew.ae)(Pw, 0, uw.direction, uw.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Ew.Pf)(Pw, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(ww, Pw) {
        const Uw = this.deps.cmd(),
          Fw = aD(ww);
        Uw && Fw !== Ew.Ic && (0, Ew.Sf)(Uw, 0, Fw, Pw)
      }
      setFacingTolerance(ww, Pw) {
        const Uw = this.deps.cmd(),
          Fw = aD(ww);
        Uw && Fw !== Ew.Ic && AD(Uw, Fw, Pw)
      }
      forEachEntity(ww) {
        const {
          api: Pw
        } = this;
        for (let Uw = 0; Uw < Pw.idStr.length; Uw++) {
          const Fw = Pw.idStr[Uw];
          null === Fw || Aw(Pw.kinds[Uw]) || ww(Fw)
        }
      }
      getEntityInfo(ww) {
        return this.deps.entityInfo.get(ww)
      }
      isEntityInteractable(ww) {
        const Pw = aD(ww);
        return Pw !== Ew.Ic && 1 === this.api.queries.entityInteractable(Pw)
      }
      isLocalPlayer(ww) {
        return this.isLocal(ww)
      }
      getLineOwner(ww) {
        var Pw;
        const Uw = null === (Pw = this.deps.entityInfo.get(ww)) || void 0 === Pw ? void 0 : Pw.meshOpts;
        if (!Uw) return null;
        try {
          const {
            lineToEId: ww
          } = JSON.parse(Uw);
          return null !== ww && void 0 !== ww ? ww : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ww = this.api.apiView;
        return QD[0] = Ew.y.eye(ww, 0, 0), QD[1] = Ew.y.eye(ww, 0, 1), QD[2] = Ew.y.eye(ww, 0, 2), QD
      }
      getCameraFar() {
        return Ew.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ww) {
        null !== ww && (this.farSet = !0), this.pendingFar = ww, this.flushOwed()
      }
      turnCamera(ww, Pw) {
        this.writeTurn({
          direction: [ww[0], ww[1], ww[2]],
          ms: Pw
        })
      }
      writeTurn(ww) {
        const Pw = this.deps.cmd();
        this.pendingTurn = Pw && !(0, Ew.ae)(Pw, 0, ww.direction, ww.ms) ? ww : void 0
      }
      clearPickupDelay(ww) {
        const Pw = this.deps.cmd(),
          Uw = aD(ww);
        Pw && Uw !== Ew.Ic && (0, Ew.ee)(Pw, 0, Uw)
      }
      sendChat(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = this.deps.sendCmd();
        return null !== Uw && pD(Uw, 0, oD.b.Chat, (0, aU.c)((0, oD.l)({
          Uj: ww,
          Fj: Pw
        })))
      }
      sendMessageToServer(ww, Pw) {
        this.gameMessages.push(ww, Pw)
      }
      predictedCells(ww, Pw, Uw, Fw) {
        const Dw = this.chunks,
          uw = [],
          jw = (ww, Pw, Uw, Fw, Dw) => {
            uw.push(ww, Pw, Uw, Fw, this.tables.blockRootId(Dw) === this.tables.blockRootId(Fw) ? 0 : 1)
          },
          pw = Dw.Kj(ww, Pw, Uw),
          ow = sD(pw);
        if (ow) {
          const [Fw, uw, Lw] = [ww - ow.x, Pw - ow.y, Uw - ow.z], Kw = nD[Dw.Kj(Fw, uw, Lw)], tw = null === Kw || void 0 === Kw ? void 0 : Kw.positions.some((ww => ww.id === pw && ww.x === ow.x && ww.y === ow.y && ww.z === ow.z));
          for (const ww of (tw && Kw ? Kw : ow.main).positions) Dw.Kj(Fw + ww.x, uw + ww.y, Lw + ww.z) === ww.id && jw(Fw + ww.x, uw + ww.y, Lw + ww.z, 0, ww.id)
        }
        const Lw = sD(Fw);
        if (Lw)
          for (const tw of Lw.main.positions) {
            const [Fw, uw, pw] = [ww + tw.x - Lw.x, Pw + tw.y - Lw.y, Uw + tw.z - Lw.z];
            jw(Fw, uw, pw, tw.id, Dw.Kj(Fw, uw, pw))
          } else jw(ww, Pw, Uw, Fw, pw);
        const Kw = this.tables;
        if ((0 !== Kw.attachedTopOf(pw) || 0 !== Kw.attachedTopOf(Fw)) && Dw.isLoaded(ww, Pw + 1, Uw)) {
          let ow = Dw.Kj(ww, Pw + 1, Uw);
          for (let Fw = 0; Fw < uw.length; Fw += 5) uw[Fw] === ww && uw[Fw + 1] === Pw + 1 && uw[Fw + 2] === Uw && (ow = uw[Fw + 3]);
          const Lw = this.attachedTopWrite(pw, Fw, ow);
          void 0 !== Lw && jw(ww, Pw + 1, Uw, Lw, ow)
        }
        return uw
      }
      attachedTopWrite(ww, Pw, Uw) {
        const Fw = this.tables,
          Dw = Fw.attachedTopOf(ww),
          uw = Fw.attachedTopOf(Pw),
          jw = 0 !== Dw && 0 !== Uw && Fw.blockRootId(Uw) === Fw.blockRootId(Dw);
        return 0 !== Dw && 0 !== uw && Fw.blockRootId(ww) === Fw.blockRootId(Pw) ? jw && Uw !== uw ? uw : void 0 : 0 === uw || !jw && 0 !== Uw ? jw ? 0 : void 0 : uw
      }
    }
    const dD = Ew.$b + Ew.bc * Ew.ic.BYTES,
      HD = 2147483647,
      qD = new TextDecoder,
      MD = new TextEncoder,
      mD = Object.freeze({
        kj: 0,
        gK: null,
        amountAddedToSlot: 0
      }),
      fD = new Proxy({}, {
        get: () => () => Ew.Sc
      });

    function BD(ww) {
      return Number.isInteger(ww) && ww >= 0 && ww <= 65535
    }

    function zD(ww) {
      return Number.isInteger(ww) && ww >= 0 && ww <= 4294967295
    }
    class YD {
      constructor(ww) {
        this.deps = ww, this.Ew = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Ew.bc), this.ids = new Uint16Array(Ew.bc), this.amounts = new Uint16Array(Ew.bc), this.attrRead = new Float64Array(Ew.bc).fill(-1), this.stale = new Uint16Array(Ew.bc), this.staleVersion = new Uint32Array(Ew.bc), this.instances = new Uint32Array(Ew.bc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ww) {
        var Pw;
        return Number.isInteger(ww) && ww >= 0 && ww < this.len && 0 !== this.ids[ww] && null !== (Pw = this.facades[ww]) && void 0 !== Pw ? Pw : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ww = [];
        for (let Pw = 0; Pw < Math.min(Ew._c, this.len); Pw++) ww.push(this.slot(Pw));
        return ww
      }
      freeSlots() {
        let ww = 0;
        for (let Pw = 0; Pw < Math.min(Ew._c - Ew.l, this.len); Pw++) 0 === this.ids[Pw] && ww++;
        return ww
      }
      amountOf(ww) {
        let Pw = 0;
        for (let Fw = 0; Fw < Math.min(Ew._c, this.len); Fw++) {
          const Dw = this.slot(Fw);
          var Uw;
          if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) === ww) Pw += null !== (Uw = Dw.amount) && void 0 !== Uw ? Uw : 1
        }
        return Pw
      }
      instance(ww) {
        var Pw;
        return null !== (Pw = this.instances[ww]) && void 0 !== Pw ? Pw : 0
      }
      watch(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      touch() {
        this.version++
      }
      flush(ww) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Uw of [...this.listeners]) try {
            Uw()
          } catch (Pw) {
            ww(Pw)
          }
        }
      }
      chestOpened(ww, Pw, Uw) {
        this.Ew[0] = ww, this.Ew[1] = Pw, this.Ew[2] = Uw, this.version++
      }
      refresh() {
        const ww = this.deps.api.apiView,
          Pw = Ew.y.inventoryViewPtr(ww, 0),
          Uw = Ew.y.inventoryVersion(ww, 0),
          Fw = Ew.y.selectedSlot(ww, 0);
        Fw !== this.selected && (this.selected = Fw, this.version++);
        const Dw = Ew.y.slotIcon(ww, 0);
        if (Dw !== this.slotIconId && (this.slotIconId = Dw, this.iconChanged = !0), Pw === this.viewPtr && Uw === this.viewVersion) return;
        this.viewPtr = Pw, this.viewVersion = Uw;
        const uw = this.deps.api.memoryData(Pw, dD, 4, "the inventory view"),
          jw = uw ? Math.min(uw.getUint32(0, !0), Ew.bc) : 0;
        jw !== this.len && (this.len = jw, this.version++);
        let pw = 0;
        for (let ow = 0; ow < Ew.bc; ow++) {
          const ww = Ew.$b + ow * Ew.ic.BYTES,
            Pw = null !== uw && ow < jw ? Ew.ic.item(uw, ww) : 0;
          if (0 === Pw || null === uw) {
            0 !== this.ids[ow] && (this.ids[ow] = 0, this.attrRead[ow] = -1, this.instances[ow]++, this.version++);
            continue
          }
          const Uw = Ew.ic.amount(uw, ww),
            Fw = Ew.ic.attrVersion(uw, ww);
          Pw === this.ids[ow] && Uw === this.amounts[ow] || this.fill(ow, Pw, Uw), Fw !== this.attrRead[ow] && (this.stale[pw] = ow, this.staleVersion[pw] = Fw, pw++)
        }
        pw > 0 && this.fetchAttributes(pw)
      }
      fill(ww, Pw, Uw) {
        const {
          tables: Fw
        } = this.deps, Dw = Pw !== this.ids[ww];
        let uw = this.facades[ww];
        uw || (uw = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ww] = uw), Dw && (uw.name = Fw.nameOfId(Pw), uw.typeObj = Fw.itemType(Pw), uw.attributes = {
          customAttributes: {}
        }, this.attrRead[ww] = -1, this.instances[ww]++), uw.amount = 0 === Uw ? null : Uw, this.ids[ww] = Pw, this.amounts[ww] = Uw, this.version++
      }
      fetchAttributes(ww) {
        const {
          api: Pw,
          onError: Uw
        } = this.deps, Fw = Pw.memoryView(Uint16Array, Pw.scratch(), ww, "item_attributes_batch's slots");
        if (!Fw) return void this.markRead(ww);
        Fw.set(this.stale.subarray(0, ww));
        const Dw = Pw.queries.itemAttributesBatch(ww),
          uw = 4294967295 === Dw ? null : Pw.memoryData(Pw.scratch(), Dw, 4, "item_attributes_batch's answer");
        if (!uw) return void this.markRead(ww);
        const jw = new Uint8Array(uw.buffer, uw.byteOffset, Dw);
        for (let ow = 0; ow + 8 <= Dw;) {
          const ww = uw.getUint16(ow, !0),
            Pw = uw.getUint32(ow + 4, !0),
            Fw = jw.subarray(ow + 8, ow + 8 + Pw);
          ow += 8 + (0, Qw.we)(Pw);
          const Dw = this.facades[ww];
          if (Dw && 0 !== this.ids[ww] && 0 !== Pw) {
            try {
              Dw.attributes = JSON.parse(qD.decode(Fw))
            } catch (pw) {
              Uw(pw)
            }
            this.version++
          }
        }
        this.markRead(ww)
      }
      markRead(ww) {
        for (let Pw = 0; Pw < ww; Pw++) this.attrRead[this.stale[Pw]] = this.staleVersion[Pw]
      }
      swap(ww, Pw) {
        return BD(ww) && BD(Pw) && this.settle(this.queries().invSwap(ww, Pw))
      }
      move(ww, Pw, Uw) {
        return BD(ww) && BD(Pw) && zD(Uw) && this.settle(this.queries().invMove(ww, Pw, Uw))
      }
      quickMove(ww, Pw, Uw, Fw) {
        var Dw, uw;
        if (!BD(ww) || !BD(Pw) || !BD(Uw) || null !== Fw && !zD(Fw)) return null;
        const jw = this.queries().invQuickMove(ww, Pw, Uw, null === Fw ? -1 : Math.min(Fw, HD)),
          pw = jw === Ew.Sc ? Ew.Hb : null !== (Dw = null === (uw = this.extras()) || void 0 === uw ? void 0 : uw[1]) && void 0 !== Dw ? Dw : Ew.Hb;
        return this.settle(jw), pw === Ew.Hb ? null : pw
      }
      remove(ww, Pw, Uw) {
        return BD(ww) && zD(Pw) && this.settle(this.queries().invRemove(ww, Pw, Uw ? 1 : 0))
      }
      selectSlot(ww) {
        return BD(ww) && this.settle(this.queries().selectSlot(ww))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ww, Pw, Uw) {
        if (!BD(ww) || !Number.isInteger(Pw)) return !1;
        const [Fw, Dw, uw] = Uw;
        return this.settle(this.queries().invEnchant(ww, Pw, Math.floor(Fw), Math.floor(Dw), Math.floor(uw)))
      }
      craft(ww, Pw, Uw) {
        let Fw;
        try {
          Fw = this.deps.tables.getItemId(ww)
        } catch {
          return mD
        }
        if (!BD(Pw) || null !== Uw && (Number.isNaN(Uw) || Uw < 0)) return mD;
        const Dw = null === Uw || Uw > HD ? -1 : Math.floor(Uw),
          uw = this.queries().craft(Fw, Pw, Dw);
        let jw = mD;
        const pw = uw === Ew.Sc ? null : this.extras();
        if (pw) {
          const [ww, Pw, Uw] = pw;
          jw = {
            kj: ww,
            gK: Pw === Ew.Hb ? null : Pw,
            amountAddedToSlot: Uw
          }
        }
        return this.settle(uw), jw
      }
      salvage(ww, Pw, Uw) {
        let Fw;
        try {
          Fw = this.deps.tables.getItemId(Pw)
        } catch {
          return !1
        }
        return BD(ww) && Number.isInteger(Uw) && this.settle(this.queries().salvage(ww, Fw, Math.max(Math.min(Uw, HD), -HD)))
      }
      craftingView(ww, Pw, Uw) {
        var Fw;
        if (this.stopped) return null;
        const {
          api: Dw,
          onError: uw
        } = this.deps, jw = ww ? MD.encode(ww) : null;
        if (null !== jw) {
          if (jw.length > 1024) return uw(new Error(`The crafting station ${ww}'s name is over 1024 bytes`)), null;
          const Pw = Dw.memoryView(Uint8Array, Dw.scratch(), jw.length, "crafting_view's station");
          if (!Pw) return null;
          Pw.set(jw)
        }
        const pw = BD(Pw) && BD(Uw),
          ow = Dw.queries.craftingView(null !== (Fw = null === jw || void 0 === jw ? void 0 : jw.length) && void 0 !== Fw ? Fw : 0, pw ? Pw : 0, pw ? Uw : 0);
        return ow < Ew.lb.BYTES ? (Dw.reportCorruption(`crafting_view's answer of ${ow} bytes`), null) : Dw.memoryData(Dw.scratch(), ow, 1, "crafting_view's answer")
      }
      queries() {
        var ww, Pw;
        return !1 === (null === (ww = (Pw = this.deps).beforeOp) || void 0 === ww ? void 0 : ww.call(Pw)) ? (this.stopped = !0, fD) : this.deps.api.queries
      }
      extras() {
        const {
          api: ww
        } = this.deps;
        return ww.memoryView(Uint32Array, ww.scratch(), 3, "a sync query's extra words")
      }
      settle(ww) {
        if (ww === Ew.Rc)(0, jD.b)();
        else if (ww !== Ew.Sc) {
          const Pw = this.deps.cmd();
          Pw && function(ww, Pw, Uw) {
            return (0, jD.b)(), (0, Ew.dg)(ww, Pw, Uw)
          }(Pw, 0, ww) || this.deps.onError(new Error(`Sync op ${ww}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ww !== Ew.Sc
      }
    }
    const SD = 1 / .6,
      iD = [0, 1, 0],
      kD = [0, 0, 0],
      xD = new Uint8Array(0),
      GD = 1.2 * fU.h.UQ,
      vD = new TextEncoder,
      CD = [0, 0, 0],
      yD = [0, 0, 0],
      RD = new Map;

    function OD(ww) {
      let Pw = RD.get(ww);
      return Pw || (RD.size >= 64 && RD.clear(), Pw = vD.encode(`{"emitRate":${ww}}`), RD.set(ww, Pw)), Pw
    }

    function cD(ww) {
      return Number.isFinite(ww) && ww > 0 ? ww : 0
    }

    function TD(ww, Pw) {
      for (let Uw = 0; Uw < 3; Uw++) {
        const Fw = Math.abs(Pw[Uw]);
        CD[Uw] = ww[Uw] - Fw, yD[Uw] = 2 * Fw
      }
      return Number.isFinite(CD[0] + CD[1] + CD[2] + yD[0] + yD[1] + yD[2])
    }

    function JD(ww, Pw) {
      return "pos1" === ww || "pos2" === ww ? void 0 : Pw
    }

    function VD(ww, Pw, Uw) {
      return ww.length > Ew.ld.MaxOpts ? (Uw(new Error(`${Pw}'s particle opts are over ${Ew.ld.MaxOpts} bytes of JSON`)), null) : ww
    }
    const rD = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class ID {
      constructor(ww) {
        this.deps = ww, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ww, Pw) {
        var Uw;
        const Fw = this.sink(),
          Dw = null !== (Uw = Pw.half) && void 0 !== Uw ? Uw : kD;
        if (!Fw || this.live >= Ew.ld.MaxLiveKeys || this.nextKey > Ew.ld.MaxKey || !TD(Pw.pos, Dw)) return rD;
        const uw = this.nextKey,
          jw = VD(function(ww) {
            var Pw, Uw, Fw;
            const Dw = JSON.stringify({
              texture: "string" === typeof ww.texture ? ww.texture : "smokePuff",
              capacity: ww.capacity,
              minLifeTime: ww.minLifeTime,
              maxLifeTime: ww.maxLifeTime,
              minSize: ww.minSize,
              maxSize: ww.maxSize,
              minEmitPower: ww.minEmitPower,
              maxEmitPower: ww.maxEmitPower,
              emitRate: cD(ww.emitRate),
              gravity: null !== (Pw = ww.gravity) && void 0 !== Pw ? Pw : kD,
              dir1: null !== (Uw = ww.dir1) && void 0 !== Uw ? Uw : iD,
              dir2: null !== (Fw = ww.dir2) && void 0 !== Fw ? Fw : iD,
              colorGradients: ww.colorGradients,
              blendMode: ww.blendMode
            });
            return vD.encode(Dw)
          }(ww), "createParticles", this.deps.onError),
          pw = ww.isLocal ? Ew.ld.Local : 0;
        return jw && (0, Ew.We)(Fw, 0, uw, 0, Ew.ld.PresetNone, pw, CD, yD, jw) ? (this.nextKey++, this.live++, this.started = !0, new XD(this, this.session, uw, ww, Dw)) : rD
      }
      playEffect(ww) {
        const Pw = this.sink(),
          {
            pos1: Uw,
            pos2: Fw
          } = ww;
        if (!Pw || !Uw || !Fw) return;
        for (let uw = 0; uw < 3; uw++) CD[uw] = Math.min(Uw[uw], Fw[uw]), yD[uw] = Math.abs(Fw[uw] - Uw[uw]);
        if (!Number.isFinite(CD[0] + CD[1] + CD[2] + yD[0] + yD[1] + yD[2])) return;
        const Dw = VD(vD.encode(JSON.stringify(ww, JD)), "playParticleEffect", this.deps.onError);
        Dw && (0, Ew.Re)(Pw, 0, 0, Ew.ld.PresetNone, Ew.ld.HasBox, 0, CD, yD, Dw)
      }
      burstPreset(ww, Pw, Uw) {
        const Fw = this.sink(),
          Dw = Math.min(Math.floor(Uw), Ew.ld.MaxBurst);
        if (!Fw || !Object.hasOwn(Ew.Ub, ww) || !(Dw > 0)) return;
        const uw = GD;
        for (let jw = 0; jw < 3; jw++) CD[jw] = Pw[jw] - uw / 2, yD[jw] = uw;
        Number.isFinite(CD[0] + CD[1] + CD[2]) && (0, Ew.Re)(Fw, 0, 0, Ew.Ub[ww], Ew.ld.HasBox, Dw, CD, yD, xD)
      }
      sessionEnded() {
        this.session++;
        const ww = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ww || (0, Ew.Ye)(ww, 0)
      }
      isSession(ww) {
        return ww === this.session
      }
      sinkFor(ww) {
        return this.isSession(ww) ? this.deps.cmd() : null
      }
      stop(ww, Pw) {
        const Uw = this.sinkFor(ww);
        Uw && (0, Ew.$e)(Uw, 0, Pw) && this.live--
      }
    }
    class XD {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.owner = ww, this.session = Pw, this.key = Uw, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Dw[0]), Math.abs(Dw[1]), Math.abs(Dw[2])], this.rate = cD(Fw.emitRate), this.emitted = this.rate > 0;
        const uw = Fw.maxLifeTime * SD * 1e3 + 250;
        this.stopDelayMs = uw >= 0 ? Math.min(uw, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ww, Pw) {
        const Uw = this.sink();
        if (Uw) {
          if (Pw)
            for (let ww = 0; ww < 3; ww++) this.half[ww] = Math.abs(Pw[ww]);
          TD(ww, this.half) && (0, Ew.df)(Uw, 0, this.key, Ew.ld.HasBox, CD, yD, xD)
        }
      }
      setEmitRate(ww) {
        const Pw = this.sink(),
          Uw = cD(ww);
        Pw && Uw !== this.rate && (0, Ew.df)(Pw, 0, this.key, 0, kD, kD, OD(Uw)) && (this.rate = Uw, this.emitted ||= Uw > 0)
      }
      emit(ww) {
        const Pw = this.sink(),
          Uw = Math.min(Math.floor(ww), Ew.ld.MaxBurst);
        Pw && Uw > 0 && (0, Ew.Re)(Pw, 0, this.key, Ew.ld.PresetNone, 0, Uw, kD, kD, xD) && (this.emitted = !0)
      }
      emitPoints(ww, Pw, Uw) {
        const Fw = this.sink(),
          Dw = Math.min(Math.floor(Uw), Ew.ld.MaxPoints, Math.floor(Pw.length / 4));
        if (!Fw || !(Dw > 0) || !Number.isFinite(ww[0] + ww[1] + ww[2])) return;
        const uw = new Uint8Array(Pw.buffer, Pw.byteOffset, Dw * Ew.ld.PointBytes);
        (0, Ew.Ue)(Fw, 0, this.key, Dw, ww, uw) && (this.emitted = !0)
      }
      setDirections(ww, Pw) {
        const Uw = this.sink();
        if (!Uw || !Number.isFinite(ww[0] + ww[1] + ww[2] + Pw[0] + Pw[1] + Pw[2])) return;
        const Fw = vD.encode(JSON.stringify({
          dir1: [ww[0], ww[1], ww[2]],
          dir2: [Pw[0], Pw[1], Pw[2]]
        }));
        (0, Ew.df)(Uw, 0, this.key, 0, kD, kD, Fw)
      }
      stop() {
        const ww = this.sink();
        this.stopped = !0, ww && (this.emitted ? (this.rate > 0 && (0, Ew.df)(ww, 0, this.key, 0, kD, kD, OD(0)), setTimeout((() => {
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
    const ND = bF.s,
      bD = new TextDecoder;

    function wu(ww, Pw) {
      const {
        serverIds: Uw,
        kinds: Fw
      } = ww;
      let Dw = 0;
      for (let uw = 0; uw < Uw.length; uw++) {
        const ww = Uw[uw];
        if (ww !== Ew.Ic && !Aw(Fw[uw])) {
          if (Dw === Pw.length) {
            const ww = new Int32Array(Math.max(64, 2 * Dw));
            ww.set(Pw), Pw = ww
          }
          Pw[Dw++] = ww
        }
      }
      return {
        ids: Pw,
        count: Dw
      }
    }

    function Pu(ww, Pw) {
      return ww.length >= Pw ? ww : new Int32Array(Math.max(Pw, 2 * ww.length))
    }

    function Uu(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < Uw; Dw += 4096) {
        const uw = Math.min(4096, Uw - Dw),
          jw = ww.memoryView(Int32Array, ww.scratch(), uw, "entity_info_batch's ids");
        if (!jw) return !1;
        jw.set(Pw.subarray(Dw, Dw + uw));
        const pw = ww.queries.entityInfoBatch(uw),
          ow = 4294967295 === pw ? null : ww.memoryData(ww.scratch(), pw, 4, "entity_info_batch's records");
        if (!ow) return !1;
        for (let ww = 0; ww + Ew.Nb.BYTES <= pw;) {
          const Pw = Ew.Nb.len(ow, ww);
          Fw(Ew.Nb.serverId(ow, ww), Fu(ow, ww, Pw)), ww += Ew.Nb.BYTES + (0, Qw.we)(Pw)
        }
      }
      return !0
    }

    function Fu(ww, Pw, Uw) {
      var Fw, Dw, uw;
      const jw = Ew.Nb.kind(ww, Pw),
        pw = 0 === jw ? null : lw(jw);
      if (null === pw) return null;
      const ow = Ew.Nb.variation(ww, Pw),
        Lw = Ew.Nb.pose(ww, Pw),
        Kw = Ew.Nb.meta(ww, Pw),
        tw = Ew.Nb.mesh(ww, Pw),
        ew = 0 !== (Ew.Nb.flags(ww, Pw) & Ew.Lb.HasOpts),
        Qw = ND[pw];
      return Object.freeze({
        type: pw,
        variation: ow === Ew.Oc ? void 0 : null !== (Fw = null !== (Dw = null === Qw || void 0 === Qw ? void 0 : Qw[ow]) && void 0 !== Dw ? Dw : null === Qw || void 0 === Qw ? void 0 : Qw[0]) && void 0 !== Fw ? Fw : "default",
        pose: Lw === Ew._b ? void 0 : null !== (uw = Ew.Eb[Lw]) && void 0 !== uw ? uw : Ew.Eb[0],
        metaInfo: Kw === Ew._b ? void 0 : Ew.Ac[Kw],
        meshKind: tw === Ew._b ? void 0 : Ew.yc[tw],
        meshOpts: ew ? bD.decode(new Uint8Array(ww.buffer, ww.byteOffset + Pw + Ew.Nb.BYTES, Uw)) : void 0
      })
    }
    const Du = 1,
      uu = 2;
    class ju {
      constructor(ww) {
        this.deps = ww, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ww, Pw) {
        this.wanted = Pw ? this.wanted | ww : this.wanted & ~ww;
        const Uw = 0 !== this.wanted;
        if (Uw === this.held) return;
        const Fw = this.deps.cmd();
        null !== Fw ? (0, Ew.jg)(Fw, 0, Uw ? 1 : 0) ? (this.held = Uw, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class pu {
      constructor(ww) {
        this.deps = ww, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ww) {
        var Pw;
        return this.complete || this.fill(), null !== (Pw = this.entries.get("string" === typeof ww ? ww : String(ww))) && void 0 !== Pw ? Pw : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ww) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ww = new Int32Array(2 * this.pending.length);
            ww.set(this.pending), this.pending = ww
          }
          this.pending[this.pendingCount++] = ww
        }
      }
      removed(ww) {
        this.entries.size > 0 && this.entries.delete(String(ww))
      }
      refresh() {
        const ww = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ww > 0 && this.complete) {
          const {
            api: Pw
          } = this.deps;
          let Uw = 0;
          const Fw = this.ids = Pu(this.ids, ww);
          for (let Dw = 0; Dw < ww; Dw++) {
            const ww = this.pending[Dw],
              uw = Pw.indexById.get(ww);
            void 0 === uw || Aw(Pw.kinds[uw]) ? this.entries.delete(String(ww)) : Fw[Uw++] = ww
          }
          Uw > 0 && !this.batch(Fw, Uw) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Du, !1)
      }
      fill() {
        const {
          api: ww
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ww
          } = this.deps, Pw = ww.on;
          ww.want(Du, !0), !Pw && ww.on && (this.refill = this.midFrame)
        }
        const {
          ids: Pw,
          count: Uw
        } = wu(ww, this.ids);
        this.ids = Pw, Uw > 0 && !this.batch(Pw, Uw) && (this.refill = !0)
      }
      batch(ww, Pw) {
        return Uu(this.deps.api, ww, Pw, ((ww, Pw) => {
          null === Pw ? this.entries.delete(String(ww)) : this.entries.set(String(ww), Pw)
        }))
      }
    }
    var ou = Uw(7782);

    function Lu(ww) {
      if ("message" !== ww.type || ww.Uj !== ou.xc.NewClientOptions || ww.payloadKind !== Qw.kc.Msgpack) return null;
      const Pw = (0, aU.b)(ww.payload);
      if (null === Pw || "object" !== typeof Pw || Array.isArray(Pw)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Pw
    }
    var Ku = Uw(824),
      tu = Uw(42033);

    function eu(ww, Pw, Uw, Dw, uw, jw, ow) {
      var Lw, Kw, tw;
      switch (ww) {
        case Ew.Od.ToggleMenu: {
          const ww = Ew.P[Pw];
          Fw.b.toggleDialog("inventory", null !== ww && void 0 !== ww ? ww : null);
          break
        }
        case Ew.Od.EditBoard:
          pw.l.Kt("EditBoard", {
            pos: 0 === Pw ? null : Uw
          });
          break;
        case Ew.Od.EditCodeBlock:
        case Ew.Od.ViewCodeBlock:
          pw.l.Kt("EditCodeBlock", {
            pos: Uw,
            canChangePos: ww === Ew.Od.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Ew.Od.EditCustomLobbyBlock:
          pw.l.Kt("EditCustomLobbyBlock", {
            pos: Uw
          });
          break;
        case Ew.Od.OpenIronChest:
          pw.l.Kt("OpenIronChest", {
            pos: Uw
          });
          break;
        case Ew.Od.EditNameTag:
          pw.l.Kt("EditNameTag", null !== (Lw = null === (Kw = uw.held()) || void 0 === Kw || null === (tw = Kw.attributes.customAttributes) || void 0 === tw ? void 0 : tw.text) && void 0 !== Lw ? Lw : "");
          break;
        case Ew.Od.EditBook: {
          var ew, Qw, Zw;
          const ww = null === (ew = uw.held()) || void 0 === ew ? void 0 : ew.attributes;
          pw.l.Kt("EditBook", {
            pages: (0, Ku.K)(null === ww || void 0 === ww || null === (Qw = ww.customAttributes) || void 0 === Qw ? void 0 : Qw.pages),
            title: null !== (Zw = null === ww || void 0 === ww ? void 0 : ww.customDisplayName) && void 0 !== Zw ? Zw : "Title",
            isPublished: !(null === ww || void 0 === ww || !ww.customDescription)
          });
          break
        }
        case Ew.Od.CantChangeBlock:
          ! function(ww, Pw) {
            const Uw = Pw.getClientOption("cantChangeError"),
              Fw = Pw.getClientOption(ww ? "cantBuildError" : "cantBreakError"),
              Dw = ww ? Uw : Fw;
            (Pw.getClientOption("canChange") || Dw || "You cannot modify this block" !== Uw) && pw.l.Kt("showBottomMessage", {
              message: Fw || Uw,
              type: "Error"
            })
          }(1 === Pw, jw);
          break;
        case Ew.Od.MiddleBarStart:
          pw.l.Kt("middleScreenBarInitiate", {
            duration: Dw,
            WF: 1 === Uw[0],
            horizBarRemOffset: Pw
          });
          break;
        case Ew.Od.MiddleBarStop:
          pw.l.Kt("middleScreenBarRemove");
          break;
        case Ew.Od.Hitmarker:
          pw.l.Kt("localGunHitmarker", {
            DD: 1 === Pw
          });
          break;
        case Ew.Od.ShotsLeft:
          pw.l.Kt("localPlayerNewShotsLeft", Dw);
          break;
        case Ew.Od.AimingOverlay:
          pw.l.Kt("aimingOverlay", 3 === (3 & Pw) ? "sniper" : "none");
          break;
        case Ew.Od.BottomMessage:
          pw.l.Kt("showBottomMessage", JSON.parse(ow()));
          break;
        case Ew.Od.Crosshair:
          uw.inaccuracy = (0, AU.c)(Dw), (0, tu.d)().crosshairAccuracy(uw.inaccuracy);
          break;
        case Ew.Od.ChargeStage:
          break;
        case Ew.Od.EmoteWheelClose:
          pw.l.Kt("requestEmoteWheelClose");
          break;
        case Ew.Od.BlockMined:
          pw.l.Kt("localBlockMined");
          break;
        default:
          throw new hw.e(`UiEvent of no kind: what ${ww}`)
      }
    }
    var Qu = Uw(45344),
      hu = Uw(38686),
      Eu = Uw(2662),
      Zu = Uw(42097),
      gu = Uw(38707),
      Wu = Uw(7761);
    const nu = 10,
      su = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      au = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Au = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function lu(ww, Pw) {
      let Uw, Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const uw = () => (Uw = (0, Eu.p)(Uw, Pw()), Uw);
      return {
        current: uw,
        watch(Pw) {
          const Uw = () => {
              Pw(uw())
            },
            jw = [ww.watch(Uw)];
          return null !== Fw && jw.push((0, Eu.r)((ww => {
            ww.some(Fw) && Uw()
          }))), null !== Dw && jw.push(Dw(Uw)), () => {
            for (const ww of jw) ww()
          }
        }
      }
    }

    function du(ww) {
      return ww && {
        name: ww.name,
        amount: ww.amount,
        attributes: ww.attributes
      }
    }
    const Hu = new WeakMap;

    function qu(ww) {
      let Pw = Hu.get(ww);
      return void 0 === Pw && (Pw = (0, gu.creativeItemIds)().map((Pw => ({
        name: ww.nameOfId(Pw),
        amount: ww.isStackableId(Pw) ? 1 : null,
        attributes: (0, Qu.e)("Gun" === (0, gu.itemTypeOf)(Pw) ? {
          type: "Gun",
          clipSize: (0, gu.clipSizeOf)(Pw)
        } : void 0)
      }))), Hu.set(ww, Pw)), Pw
    }

    function Mu(ww, Pw, Uw, Fw) {
      const Dw = Pw => (ww.flush(Fw), Pw),
        uw = Uw => {
          var Fw, Dw, uw, jw, pw, ow, Lw;
          const Kw = ww.slot(Uw);
          if (!Kw) return null;
          const {
            rootName: tw,
            metaStr: ew
          } = Pw.getMetaInfo(Kw.name);
          return {
            name: Kw.name,
            amount: Kw.amount,
            attributes: Kw.attributes,
            instance: ww.instance(Uw),
            displayName: null !== (Fw = Kw.attributes.customDisplayName) && void 0 !== Fw ? Fw : Pw.getDisplayName(tw),
            requiresAmmo: "RequiresAmmo" === ew,
            clipSize: null !== (Dw = null !== (uw = null === (jw = Kw.attributes.customAttributes) || void 0 === jw || null === (pw = jw.gunStats) || void 0 === pw ? void 0 : pw.clipSize) && void 0 !== uw ? uw : null === (ow = Pw.getGunStats(tw)) || void 0 === ow ? void 0 : ow.clipSize) && void 0 !== Dw ? Dw : null === (Lw = Kw.typeObj) || void 0 === Lw ? void 0 : Lw.clipSize
          }
        },
        jw = function(ww, Pw) {
          let Uw = null,
            Fw = {
              focus: null,
              recipes: [],
              detail: null
            },
            Dw = -1;
          const uw = new Set;
          return {
            read() {
              var uw, jw;
              if (null === Uw) return null !== Fw.focus && (Fw = {
                ...Fw,
                focus: null
              }), Fw;
              if (Fw.focus === Uw && Dw === ww.changes) return Fw;
              if (Dw = ww.changes, 0 === ww.length) return Fw = {
                focus: Uw,
                recipes: [],
                detail: null
              }, Fw;
              let pw = 0;
              if (null !== Uw.recipe) try {
                pw = Pw.getItemId(Uw.recipe.name)
              } catch {}
              const ow = ww.craftingView(Uw.station, pw, null !== (uw = null === (jw = Uw.recipe) || void 0 === jw ? void 0 : jw.ij) && void 0 !== uw ? uw : 0);
              return Fw = null === ow ? {
                focus: Uw,
                recipes: [],
                detail: null
              } : function(ww, Pw, Uw) {
                let Fw = Ew.lb.BYTES;
                const Dw = [];
                for (let Kw = Ew.lb.recipes(ww, 0); Kw > 0; Kw--) {
                  const Uw = Ew.fb.flags(ww, Fw),
                    uw = {
                      name: Pw.nameOfId(Ew.fb.item(ww, Fw)),
                      ij: Ew.fb.recipe(ww, Fw),
                      requires: [],
                      produces: Ew.fb.produces(ww, Fw),
                      haveIngredients: 0 !== (Uw & Ew.cb.HaveIngredients),
                      listed: 0 !== (Uw & Ew.cb.Listed)
                    };
                  let jw = Ew.fb.requires(ww, Fw);
                  for (Fw += Ew.fb.BYTES; jw > 0; jw--) {
                    const Uw = Ew.gb.items(ww, Fw);
                    uw.requires.push({
                      items: Bu(ww, Fw + Ew.gb.BYTES, Uw, Pw),
                      amt: Ew.gb.amount(ww, Fw)
                    }), Fw += Ew.gb.BYTES + 2 * Uw
                  }
                  Dw.push(uw)
                }
                const uw = Ew.lb.flags(ww, 0);
                if (null === Uw.recipe || 0 === (uw & Ew.hb.Detail)) return {
                  focus: Uw,
                  recipes: Dw,
                  detail: null
                };
                const jw = {},
                  pw = {};
                for (let Kw = Ew.lb.ingredients(ww, 0); Kw > 0; Kw--) {
                  const Uw = Ew.$.item(ww, Fw),
                    Dw = Ew.$.from(ww, Fw),
                    uw = Ew.$.amount(ww, Fw);
                  Fw += Ew.$.BYTES;
                  const ow = Dw === Ew.L ? null : Bu(ww, Fw, Dw, Pw);
                  if (null !== ow && (Fw += 2 * Dw), 0 === Uw) continue;
                  const Lw = Pw.nameOfId(Uw);
                  jw[Lw] = uw, null !== ow && (pw[Lw] = ow)
                }
                const {
                  name: ow,
                  ij: Lw
                } = Uw.recipe;
                return {
                  focus: Uw,
                  recipes: Dw,
                  detail: {
                    name: ow,
                    ij: Lw,
                    craftAllTimes: Ew.lb.craftAllTimes(ww, 0),
                    roomForOne: 0 !== (uw & Ew.hb.RoomForOne),
                    resultStackable: Boolean(Pw.getItemStat(ow, "stackable")),
                    amounts: jw,
                    ingredientsCraftedFrom: pw
                  }
                }
              }(ow, Pw, Uw), Fw
            },
            setFocus(ww) {
              Uw = ww;
              for (const Pw of [...uw]) Pw()
            },
            watchFocus: ww => (uw.add(ww), () => {
              uw.delete(ww)
            })
          }
        }(ww, Pw);
      return {
        states: {
          inventory: lu(ww, (() => {
            const Uw = ww.length;
            if (0 === Uw) return su;
            const Fw = [];
            for (let Pw = 0; Pw < Ew._c; Pw++) Fw.push(du(ww.slot(Pw)));
            const Dw = ww.slotIcon,
              uw = Fw[ww.selectedSlot];
            0 !== Dw && uw && (Fw[ww.selectedSlot] = {
              ...uw,
              icon: Pw.nameOfId(Dw)
            });
            const jw = !0 === Pw.getClientOption("creative");
            let pw = [],
              ow = null;
            if (Uw > Ew._c) {
              for (let Pw = Ew._c; Pw < Uw; Pw++) pw.push(du(ww.slot(Pw)));
              ow = {
                type: null,
                pos: [...ww.Ew],
                numSlots: Uw - Ew._c,
                ironChest: null
              }
            } else jw && (pw = qu(Pw));
            return {
              player: Fw,
              chestOrCreative: pw,
              chest: ow,
              creative: jw,
              selectedSlot: ww.selectedSlot,
              freeSlots: ww.freeSlots()
            }
          }), (0, Eu.h)("creative")),
          hotbar: lu(ww, (() => {
            if (0 === ww.length) return au;
            const Pw = [];
            for (let ww = 0; ww < nu; ww++) Pw.push(uw(ww));
            return {
              items: Pw,
              ammo: ww.amountOf("Ammo"),
              selectedSlot: ww.selectedSlot
            }
          }), (0, Eu.g)("DisplayName", "GunStats")),
          crafting: lu(ww, jw.read, null, jw.watchFocus),
          heldItemAim: lu(ww, (() => {
            var Fw;
            if (!Uw()) return Au;
            const Dw = null === (Fw = ww.held()) || void 0 === Fw ? void 0 : Fw.typeObj,
              uw = "Gun" === (null === Dw || void 0 === Dw ? void 0 : Dw.type),
              jw = void 0 !== Dw && void 0 !== Pw.getItemStat(Dw.name, "dashImpulse");
            return {
              gun: uw,
              aimable: uw || !0 === (null === Dw || void 0 === Dw ? void 0 : Dw.showsAimingUi),
              chargeName: "Chargeable" === (null === Dw || void 0 === Dw ? void 0 : Dw.type) ? Dw.name : null,
              dashName: jw ? Dw.name : null
            }
          }), null, (ww => function(ww, Pw) {
            let Uw = ww();
            return (0, Wu.s)((() => {
              const Fw = ww();
              Fw !== Uw && (Uw = Fw, Pw(Fw))
            }))
          }(Uw, ww)))
        },
        events: {
          hotbarSlotRequested: (0, Eu.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Eu.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Eu.d)("numkeyPressed"),
          inventoryDropRequested: (0, Eu.d)("DropInvenItem"),
          chestToggled: (0, Eu.d)("chestToggleFromServer"),
          chestRefreshed: (0, Eu.d)("chestRefreshedFromServer", fu),
          inventorySynced: (0, Eu.d)("syncedInvenFromServer", fu),
          enchantingTableOpened: (0, Eu.d)("enchantingTable", (ww => {
            let {
              position: Uw,
              Kj: Fw
            } = ww;
            return {
              position: [...Uw],
              blockName: Pw.getMetaInfo(Fw).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Pw) {
            ww.selectSlot(Pw), ww.flush(Fw)
          },
          removeInventoryItem(Pw) {
            let {
              slot: Uw,
              amount: Fw,
              drop: uw
            } = Pw;
            return Dw(ww.remove(Uw, Fw, uw))
          },
          swapInventorySlots(Pw) {
            let {
              a: Uw,
              b: Fw
            } = Pw;
            return Dw(ww.swap(Uw, Fw))
          },
          moveInventoryItem(Pw) {
            let {
              from: Uw,
              to: Fw,
              amount: uw
            } = Pw;
            return Dw(ww.move(Uw, Fw, uw))
          },
          quickMoveInventoryItem(Pw) {
            let {
              slot: Uw,
              start: Fw,
              end: uw,
              amount: jw
            } = Pw;
            return Dw(ww.quickMove(Uw, Fw, uw, jw))
          },
          closeChest() {
            ww.closeChest(), ww.flush(Fw), pw.l.Kt("chestClosedByPlayer")
          },
          focusCrafting(ww) {
            jw.setFocus(ww)
          },
          craftRecipe(Pw) {
            let {
              name: Uw,
              ij: Fw,
              times: uw
            } = Pw;
            return Dw(ww.craft(Uw, Fw, uw))
          },
          salvageItem(Pw) {
            let {
              slot: Uw,
              name: Fw,
              amount: uw
            } = Pw;
            return Dw(ww.salvage(Uw, Fw, uw))
          },
          enchantItem(Pw) {
            let {
              slot: Uw,
              level: Fw,
              tablePos: Dw
            } = Pw;
            ww.enchant(Uw, Fw, Dw)
          }
        },
        queries: {
          enchantingOffer(Uw) {
            let {
              slot: Fw,
              blockName: Dw
            } = Uw;
            return function(ww, Pw, Uw, Fw) {
              const Dw = ww.slot(Uw);
              if (!Dw || !Pw.getClientOption("canCraft") || !(0, hu.m)(Fw) || (0, hu.j)(Dw.attributes)) return mu;
              const uw = (0, gu.enchantmentPerksOf)(Pw.getItemId(Dw.name));
              if (0 === uw.length) return mu;
              const jw = [];
              for (let pw = 0; pw < Zu.f; pw++) {
                const {
                  commonProb: ww,
                  uncommonProb: Pw,
                  rareProb: Uw,
                  epicProb: Dw,
                  legendaryProb: uw,
                  level: ow
                } = (0, hu.e)(Fw, pw);
                jw.push({
                  level: ow,
                  odds: [ww, Pw, Uw, Dw, uw].map((ww => 100 * ww))
                })
              }
              return {
                perks: [...uw],
                options: jw
              }
            }(ww, Pw, Fw, Dw)
          }
        }
      }
    }
    const mu = Object.freeze({
      perks: [],
      options: []
    });

    function fu() {
      return null
    }

    function Bu(ww, Pw, Uw, Fw) {
      const Dw = [];
      for (let uw = 0; uw < Uw; uw++) {
        const Uw = ww.getUint16(Pw + 2 * uw, !0);
        0 !== Uw && Dw.push(Fw.nameOfId(Uw))
      }
      return Dw
    }
    class zu {
      constructor(ww) {
        this.api = ww, this.positions = new Map, this.targeted = {
          JR: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          lQ: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ww) {
        let Pw = this.positions.get(ww);
        return Pw || (this.api.checkValid(ww) || this.api.isLocal(ww) ? (Pw = [NaN, NaN, NaN], this.api.readPosition(ww, Pw), this.positions.set(ww, Pw), Pw) : null)
      }
      fR() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Pw, Uw] of this.positions) this.api.readPosition(Pw, Uw) || this.api.checkValid(Pw) || this.api.isLocal(Pw) || this.positions.delete(Pw);
        const ww = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Ew.y.playerFlags(ww, 0) & Ew.pd.Breaking) && Ew.y.breakingProgress(ww, 0) >= 0, this.isBreaking)
          for (let Pw = 0; Pw < 3; Pw++) this.breaking[Pw] = Ew.y.breakingPos(ww, 0, Pw)
      }
      refreshTarget() {
        const ww = this.api.apiView,
          Pw = Ew.y.targetBlockId(ww, 0);
        if (this.hasTarget = Pw !== Ew.Mc, this.hasTarget) {
          const Uw = this.targeted;
          Uw.JR = Pw;
          for (let Pw = 0; Pw < 3; Pw++) Uw.position[Pw] = Ew.y.targetBlock(ww, 0, Pw), Uw.normal[Pw] = Ew.y.targetNormal(ww, 0, Pw), Uw.lQ[Pw] = Ew.y.targetAdjacent(ww, 0, Pw)
        }
      }
      despawned(ww) {
        const Pw = this.positions.get(ww);
        Pw && !this.api.isLocal(ww) && (Pw.fill(NaN), this.positions.delete(ww))
      }
    }
    var Yu = Uw(43710),
      Su = Uw(43685),
      iu = Uw(41640),
      ku = Uw(38136);
    const xu = 1,
      Gu = 2;
    class vu {
      constructor() {
        this.game = new ku.e, this.client = new ku.e, this.held = 0, this.movesFly = null
      }
      setGame(ww) {
        if (null === ww || "object" !== typeof ww) return !1;
        const {
          key: Pw,
          value: Uw
        } = ww;
        return "string" === typeof Pw && (this.game.setBooleanType(Pw, Boolean(Uw)), !0)
      }
      setClient(ww, Pw) {
        this.client.setBooleanType(ww, Pw)
      }
      clearGame() {
        this.game = new ku.e, this.movesFly = null
      }
      setMovesFly(ww) {
        this.movesFly = ww
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? xu : 0) | (this.client._getTotalBooleanVal() ? Gu : 0)
      }
      write(ww) {
        const Pw = this.perms(),
          {
            movesFly: Uw
          } = this;
        if (Pw === this.held && null === Uw) return !0;
        let Fw = Ew.Ob.Keep;
        return null !== Uw && (Fw = Uw ? Ew.Ob.On : Ew.Ob.Off), !(!ww || !(0, Ew.le)(ww, 0, Fw, Pw, Uw ? 1 : 0)) && (this.held = Pw, this.movesFly = null, !0)
      }
    }
    var Cu = Uw(43891);
    class yu {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ww, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: ow.c,
          get y() {
            return Pw()
          }
        }
      }
      get hasView() {
        const ww = this.api.apiView,
          Pw = Ew.y.viewProj;
        return 0 !== Pw(ww, 0, 3) || 0 !== Pw(ww, 0, 7) || 0 !== Pw(ww, 0, 11) || 0 !== Pw(ww, 0, 15)
      }
      get cameraPosition() {
        const ww = this.api.apiView,
          {
            eye: Pw
          } = this;
        for (let Uw = 0; Uw < 3; Uw++) Pw[Uw] = Ew.y.eye(ww, 0, Uw);
        return Pw
      }
      get cameraDirection() {
        const ww = this.api.apiView,
          Pw = Ew.y.viewProj,
          Uw = Pw(ww, 0, 3),
          Fw = Pw(ww, 0, 7),
          Dw = Pw(ww, 0, 11),
          uw = Math.hypot(Uw, Fw, Dw),
          {
            forward: jw
          } = this;
        return uw > 0 && (jw[0] = Uw / uw, jw[1] = Fw / uw, jw[2] = Dw / uw), jw
      }
      get cameraHeading() {
        return Ew.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Ew.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Ew.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Ew.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ww) {
        return this.screenPos(ww, !0)
      }
      screenPos(ww, Pw) {
        this.clip(ww, Pw);
        const {
          clipX: Uw,
          clipY: Fw,
          clipW: Dw
        } = this;
        if (Dw > 0) {
          const ww = Uw / Dw * 50,
            Pw = -Fw / Dw * 50;
          return Math.abs(ww) <= this.screenBandPct.x && Math.abs(Pw) <= this.screenBandPct.y ? {
            x: 50 + ww,
            y: 50 + Pw
          } : this.clampToBand(ww, Pw)
        }
        const uw = this.cameraPosition,
          jw = Math.hypot(ww[0] - uw[0], ww[1] - uw[1], ww[2] - uw[2]),
          pw = this.api.apiView,
          ow = Ew.y.viewProj,
          Lw = jw > 0 ? Uw / jw : 0,
          Kw = jw > 0 ? -Fw / jw : 0,
          tw = Math.hypot(ow(pw, 0, 1), ow(pw, 0, 5), ow(pw, 0, 9)),
          ew = Lw / Math.hypot(ow(pw, 0, 0), ow(pw, 0, 4), ow(pw, 0, 8)),
          Qw = Kw / tw,
          hw = !(Math.abs(ew) >= .001 || Math.abs(Qw) >= .001);
        return this.clampToBand(Lw, hw ? -(tw || 1) : Kw)
      }
      projectDirectionToScreenPos(ww) {
        if (!this.hasView) return;
        const Pw = this.cameraPosition,
          Uw = this.along;
        for (let Fw = 0; Fw < 3; Fw++) Uw[Fw] = Pw[Fw] + 10 * ww[Fw];
        return this.screenPos(Uw, !1)
      }
      projectWorldPosToViewport(ww) {
        this.clip(ww, !0);
        const {
          clipX: Pw,
          clipY: Uw,
          clipW: Fw
        } = this;
        return Fw > 0 ? {
          x: 50 + Pw / Fw * 50,
          y: 50 - Uw / Fw * 50
        } : null
      }
      clip(ww, Pw) {
        Pw && (0, Cu.b)();
        const Uw = this.api.apiView,
          Fw = ww[0] - Ew.y.origin(Uw, 0, 0),
          Dw = ww[1] - Ew.y.origin(Uw, 0, 1),
          uw = ww[2] - Ew.y.origin(Uw, 0, 2),
          jw = Ew.y.viewProj;
        this.clipX = jw(Uw, 0, 0) * Fw + jw(Uw, 0, 4) * Dw + jw(Uw, 0, 8) * uw + jw(Uw, 0, 12), this.clipY = jw(Uw, 0, 1) * Fw + jw(Uw, 0, 5) * Dw + jw(Uw, 0, 9) * uw + jw(Uw, 0, 13), this.clipW = jw(Uw, 0, 3) * Fw + jw(Uw, 0, 7) * Dw + jw(Uw, 0, 11) * uw + jw(Uw, 0, 15)
      }
      clampToBand(ww, Pw) {
        return (0, ow.g)(ww, Pw, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Ru = Uw(7800);
    const Ou = new TextEncoder,
      cu = new Uint8Array(Ew.S * Ew.R);
    class Tu {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ww) {
        this.buttons = ww, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ww) {
        if (this.held) return;
        const Pw = new Uint8Array(Ew.S),
          Uw = new Uint8Array(Ew.S);
        let Fw = 0,
          Dw = 0;
        for (const {
            id: uw,
            keycode: jw
          }
          of this.buttons) {
          if (Fw === Ew.S) break;
          const {
            read: ww,
            written: pw
          } = Ou.encodeInto(uw, cu.subarray(Dw, Dw + Ew.R));
          if (ww < uw.length) continue;
          const ow = Ru.m[jw];
          Pw[Fw] = "number" === typeof ow ? ow : 0, Uw[Fw] = pw, Fw++, Dw += pw
        }
        this.held = (0, Ew.Yd)(ww, 0, Fw, Pw, Uw, cu.subarray(0, Dw))
      }
    }

    function Ju(ww, Pw, Uw) {
      const Fw = Ou.encode(Pw);
      return Fw.length <= Ew.R && function(ww, Pw, Uw, Fw) {
        return (0, jD.b)(), (0, Ew.ff)(ww, Pw, Uw, Fw)
      }(ww, 0, Uw ? 1 : 0, Fw)
    }
    const Vu = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      ru = new TextDecoder,
      Iu = new TextEncoder,
      Xu = new Uint8Array(0),
      Nu = [0, 0, 0],
      bu = {
        off: Ew.qd.Off,
        key: Ew.qd.Key,
        touch: Ew.qd.Touch
      };
    class wj {
      constructor(ww) {
        var Pw;
        this.options = ww, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Tu, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Mw.k.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new vu, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Wt = ww => {
          if ((0, hw.i)(ww)) throw ww;
          this.onError(ww)
        }, this.api = ww.api, this.tables = ww.tables, this.onError = null !== (Pw = ww.onError) && void 0 !== Pw ? Pw : ww => {
          console.error("Error in client game callback", ww)
        }, this.renderFrame = new yu(this.api, ww.screenBandY), this.live = new zu(this.api), this.chunks = new TU(this.api.memory, (() => this.api.apiView)), this.items = new YD({
          api: this.api,
          tables: ww.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ww.beforeOp
        });
        const Uw = () => this.stopped() ? null : this.cmd,
          Fw = () => this.sessionLive;
        this.entityInfoWatch = new ju({
          cmd: Uw,
          onError: this.onError
        }), this.entityInfo = new pu({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Fw
        }), this.particles = new ID({
          cmd: Uw,
          isSessionLive: Fw,
          onError: this.onError
        }), this.clientApi = new lD({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ww.tables,
          cmd: Uw,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Fw,
          beforeWrite: () => {
            var Pw;
            if (this.stopped()) return !1;
            const Uw = this.generation;
            return !1 !== (null === (Pw = ww.beforeWrite) || void 0 === Pw ? void 0 : Pw.call(ww)) && Uw === this.generation
          },
          playerDbId: () => {
            const ww = this.session;
            if (null === ww) throw new Error("No game session has started, so the local player has no DB id");
            return ww.playerDbId
          },
          playSound: ww.playSound,
          preloadSounds: ww.preloadSounds,
          hasPackModel: ww.hasPackModel,
          connectionSuspended: ww.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new mU({
          api: this.api,
          reportError: Pw => {
            var Uw;
            this.Wt(Pw), null === (Uw = ww.reportCameraFault) || void 0 === Uw || Uw.call(ww, Pw)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ww.cameraScreen,
          showFacing: ww.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Mu(this.items, this.tables, (() => this.localPlayerAlive()), this.Wt), this.itemSources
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
      clickCodeBlock(ww) {
        const Pw = this.sessionLive ? this.sendCmd() : null;
        return null !== Pw && (Uw = Pw, Fw = 0, Dw = ww[0], uw = ww[1], jw = ww[2], (0, jD.b)(), (0, Ew.ge)(Uw, Fw, Dw, uw, jw));
        var Uw, Fw, Dw, uw, jw
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ww) {
        const Pw = this.liveCmd();
        return null === Pw ? (this.pendingZoom = ww, !1) : (this.pendingZoom = null, (0, Ew.$f)(Pw, 0, ww, 1))
      }
      sG(ww) {
        const Pw = this.stopped() ? null : this.cmd;
        return null !== Pw && (0, Ew.Vf)(Pw, 0, ww ? 1 : 0)
      }
      respawn() {
        const ww = this.sessionLive ? this.sendCmd() : null;
        return null !== ww && (Pw = ww, Uw = 0, (0, jD.b)(), (0, Ew.sf)(Pw, Uw));
        var Pw, Uw
      }
      bindCustomButtonKeys(ww) {
        this.customButtons.set(ww)
      }
      pressCustomButton(ww, Pw) {
        const Uw = this.sessionLive ? this.sendCmd() : null;
        return null !== Uw && Ju(Uw, ww, Pw)
      }
      padMove(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = this.liveCmd();
        return null !== jw && (0, Ew.Qe)(jw, 0, ww, Pw, Uw, Fw, Dw, uw)
      }
      thirdPersonFor(ww) {
        const Pw = this.liveCmd();
        return null !== Pw && (0, Ew.hg)(Pw, 0, null !== ww && void 0 !== ww ? ww : 1 / 0)
      }
      send(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Fw && pD(Fw, Uw ? Qw.md : 0, ww, (0, aU.c)(Pw))
      }
      socketAttached(ww) {
        this.openSocket = ww, this.socketLeftSinceAttach = !1
      }
      socketDetached(ww) {
        this.openSocket === ww && (this.openSocket = 0)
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
      attach(ww) {
        const Pw = () => ww.isStopped;
        this.stopped = Pw, this.cmd = ww.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Uw = this.api.apiView;
        this.overflowGen = Ew.y.eventOverflowGen(Uw, 0), this.resyncOwed = 0 !== Ew.y.eventOverflowMask(Uw, 0), ww.setGameHost(this), ww.setEventWalker((ww => {
          this.api.walk(ww, this, Pw)
        }))
      }
      watchPromptPick(ww) {
        this.promptWatch = ww, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Pj(Ew.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Ew.ec.None : Ew.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Ew.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ww || ww >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ww, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ww) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ww)
      }
      netEvent(ww) {
        "connection" === ww.type ? ww.phase === Qw.C.Activated && ww.conn !== this.activeConn && ww.conn > this.closedThrough ? (this.endSession(), this.activeConn = ww.conn, this.endGameGrants(), this.dropGameCamera()) : ww.phase !== Qw.C.Left && ww.phase !== Qw.C.Closed || ww.conn !== this.activeConn ? ww.phase === Qw.C.Resumed && 0 !== this.activeConn && ww.conn > this.closedThrough && (this.activeConn = ww.conn) : this.closeGame() : ww.conn === this.activeConn && 0 !== ww.conn && (ww.Uj === Su.t ? this.gunHit(ww.payload) : ww.Uj === ou.xc.EditItemCraftingRecipes || ww.Uj === Su.O ? this.items.touch() : (this.serverOptions(ww), this.gameMessage(ww)));
        const Pw = this.options.onNetEvent;
        Pw && this.guard((() => {
          Pw(ww)
        }))
      }
      serverOptions(ww) {
        const Pw = this.options.serverOptions,
          Uw = Pw ? this.decoded(Lu, ww) : null;
        if (Pw && Uw) {
          this.guard((() => {
            Pw.applyNewClientOptions(Uw)
          }));
          const ww = Uw.holdThirdPerson;
          void 0 !== ww && (this.thirdPersonWanted = ww, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ww) {
        let Pw = null;
        try {
          Pw = function(ww) {
            if ("message" !== ww.type || ww.Uj !== ou.xc.GameCodeMessage || ww.payloadKind !== Qw.kc.Msgpack) return null;
            const Pw = (0, aU.b)(ww.payload);
            if (null === Pw || "object" !== typeof Pw || "string" !== typeof Pw.messageType) throw new Error("GameCodeMessage without a messageType");
            return Pw
          }(ww)
        } catch (Uw) {
          this.sessionLive && this.onError(Uw)
        }
        if (Pw) {
          const {
            messageType: ww,
            data: Uw
          } = Pw;
          if ((0, fw.f)(ww)) return void this.guard((() => {
            (0, fw.d)(ww, Uw)
          }));
          "freeCamPerms" === ww && this.freeCam.setGame(Uw) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Pw => {
            Pw.onReceivedMessageFromServer(ww, Uw)
          }))
        }
      }
      decoded(ww, Pw) {
        try {
          return ww(Pw)
        } catch (Uw) {
          return this.onError(Uw), null
        }
      }
      setClientFreeCameraGrant(ww, Pw) {
        this.freeCam.setClient(ww, Pw), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ww) {
        this.freeCam.setMovesFly(ww), this.writeFreeCam()
      }
      setBlockHighlight(ww) {
        this.highlight = ww, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ww = this.thirdPersonWanted;
        ww !== this.thirdPersonHeld && this.thirdPersonFor(ww ? void 0 : 0) && (this.thirdPersonHeld = ww)
      }
      writeOwedHighlight() {
        const ww = this.liveCmd();
        if (null === ww || !this.highlightOwed) return;
        const Pw = this.highlight;
        this.highlightOwed = null === Pw ? !(0, Ew.Ae)(ww, 0, Nu, Nu, 0) : !(0, Ew.Ae)(ww, 0, Pw.pos, Pw.normal, 1)
      }
      localPlayerBound(ww) {
        var Pw, Uw;
        if (0 === this.activeConn || this.sessionLive && ww === this.boundId) return;
        const Fw = this.sessionLive;
        let Dw, jw, pw, ow;
        this.endSession(), Fw && this.restartGameCamera();
        try {
          var Lw;
          this.session = null;
          const ww = this.options.sessionInfo(this.activeConn);
          if (this.session = ww, !ww) return;
          Dw = ww.gameNameWithVariation, jw = null !== (Lw = (0, uw.Tb)(Dw)) && void 0 !== Lw ? Lw : void 0, pw = (0, mw.s)(ww.lobbyName), ow = (0, mw.I)(ww.lobbyName)
        } catch (nw) {
          return void this.onError(nw)
        }
        const Kw = {
          localPlayerId: String(ww)
        };
        let tw = {},
          ew = [];
        try {
          var Qw, hw;
          tw = null !== (Qw = null === (hw = this.options.gameFactory((0, uw.Wb)(Dw))) || void 0 === hw ? void 0 : hw(ow, pw, jw, Kw)) && void 0 !== Qw ? Qw : {}
        } catch (nw) {
          this.Wt(nw)
        }
        try {
          var Ew, Zw;
          ew = function(ww, Pw) {
            return Object.values({
              ...ww,
              ...Pw
            }).filter((ww => null !== ww))
          }(null === (Ew = (Zw = this.options).defaultPlugins) || void 0 === Ew ? void 0 : Ew.call(Zw, ow, pw, jw, Kw), tw.plugins)
        } catch (nw) {
          this.Wt(nw)
        }
        const gw = [tw, ...ew];
        this.owners = gw, this.tickers = gw.filter((ww => void 0 !== ww.yt)), this.renderers = gw.filter((ww => void 0 !== ww.onAfterRender)), this.receivers = gw.filter((ww => void 0 !== ww.onReceivedMessageFromServer)), this.writeAltVeto(gw), this.writeHooks(gw), this.writePublicLobby(ow), this.writeLocalDbId(null !== (Pw = null === (Uw = this.session) || void 0 === Uw ? void 0 : Uw.playerDbId) && void 0 !== Pw ? Pw : null), this.boundId = ww, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(gw, (ww => {
          var Pw;
          null === (Pw = ww.onCreate) || void 0 === Pw || Pw.call(ww, this.clientApi)
        }));
        const Ww = this.generation;
        setTimeout((() => {
          Ww === this.generation && !0 === this.tables.getClientOption("creative") && qu(this.tables)
        }), 0)
      }
      chunkSlot(ww, Pw, Uw, Fw, Dw, uw) {
        this.chunks.apply(ww, Pw, Uw, Fw, Dw, uw)
      }
      entityAdded(ww) {
        var Pw;
        this.entityInfo.stale(ww), null === (Pw = this.options.replayEntities) || void 0 === Pw || Pw.entityAdded(ww)
      }
      entityInfoChanged(ww) {
        var Pw;
        this.entityInfo.stale(ww), null === (Pw = this.options.replayEntities) || void 0 === Pw || Pw.entityInfoChanged(ww)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ww = performance.now();
          this.round(this.tickers, Uj), (0, Wu.b)(performance.now() - ww)
        }
      }
      afterWalk(ww) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Pw = this.options.replayEntities;
        Pw && this.guard((() => {
          this.entityInfoWatch.want(uu, Pw.wantsWatch), Pw.flush(this.entityInfoWatch.on)
        }));
        const Uw = this.api.apiView,
          Fw = Ew.y.frameMs(Uw, 0);
        iu.j.frame(Fw, Ew.y.heading(Uw, 0), Ew.y.pitch(Uw, 0), iu.g[ww]);
        const Dw = (0, Wu.l)(ww, Fw);
        if (null !== Dw) {
          const ww = this.renderFrame;
          this.guard((() => {
            (0, tu.d)().turnDamageIndicators(ww.cameraHeading), (0, tu.d)().turnSoundCues(ww.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Dw)
          })), this.round(this.renderers, (Pw => {
            Pw.onAfterRender(Dw, ww)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Dw)
        } catch (jw) {
          this.Wt(jw)
        }
        this.showZoom(), this.items.flush(this.Wt), this.writePromptWatch(), this.writeCustomButtons();
        const uw = this.ticks;
        this.ticks = 0, (0, Wu.h)(uw, ww, Dw, this.Wt)
      }
      entityRemoved(ww) {
        this.live.despawned(ww), this.entityInfo.removed(ww)
      }
      ackEventOverflow() {
        const ww = this.api.apiView,
          Pw = Ew.y.eventOverflowGen(ww, 0),
          Uw = Pw - this.overflowGen >>> 0;
        if (0 === Uw && !this.resyncOwed) return;
        this.overflowGen = Pw;
        const Fw = Ew.y.eventOverflowMask(ww, 0),
          Dw = this.cmd;
        0 === Fw || null === Dw || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Ew.ke)(Dw, 0, Fw);
        const uw = this.options.onEventOverflow;
        0 !== Uw && uw && this.guard((() => {
          uw(Fw, Uw)
        }))
      }
      gameCall(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        if (ww === Ew.Zb.Director) try {
          return this.scriptedCamera.call(Pw, Uw, Fw, Dw, uw, jw)
        } catch (Lw) {
          return this.Wt(Lw), Ew.nb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ww === Ew.Zb.AltVeto ? Ew.p.Allow : 0;
        try {
          return this.callGames(ww, Pw, Uw, Fw, Dw, uw, jw, pw)
        } catch (Lw) {
          throw (0, hw.i)(Lw) && (this.fault = Lw), Lw
        }
      }
      takeFault() {
        const ww = this.fault;
        return this.fault = void 0, ww
      }
      callGames(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: ow
        } = this.options, Lw = String(this.boundId);
        switch (ww) {
          case Ew.Zb.AltVeto:
          case Ew.Zb.AltAction: {
            const pw = 0 !== jw,
              [Kw, tw, ew] = pw ? [Pw, Uw, Fw] : [void 0, void 0, void 0],
              Qw = pw ? ow.nameOfId(Dw) : "Air",
              hw = Pj(uw);
            if (ww === Ew.Zb.AltAction) return this.first((ww => {
              var Pw;
              return null === (Pw = ww.onPlayerAltAction) || void 0 === Pw ? void 0 : Pw.call(ww, Lw, Kw, tw, ew, Qw, hw)
            })), 0;
            const Zw = this.first((ww => {
              var Pw;
              return null === (Pw = ww.onPlayerAttemptAltAction) || void 0 === Pw ? void 0 : Pw.call(ww, Lw, Kw, tw, ew, Qw, hw)
            }));
            return "preventAction" === Zw ? Ew.p.Prevent : "preventPlacement" === Zw ? Ew.p.PreventPlacement : Ew.p.Allow
          }
          case Ew.Zb.Click: {
            const ww = pw,
              Kw = 0 !== (ww & Ew.X.Alt),
              tw = 0 !== (ww & Ew.X.HasPos),
              ew = tw ? ow.nameOfId(Dw) : "Air",
              [Qw, hw, Zw] = tw ? [Pw, Uw, Fw] : [null, null, null],
              gw = Pj(uw),
              Ww = 0 !== (ww & Ew.X.Up),
              nw = Pj(jw);
            if (0 === (ww & Ew.X.AttackOnly) && this.first((ww => {
                var Pw, Uw;
                return Ww ? null === (Pw = ww.onPlayerClickUp) || void 0 === Pw ? void 0 : Pw.call(ww, Lw, Kw, Qw, hw, Zw, ew, gw) : null === (Uw = ww.onPlayerClick) || void 0 === Uw ? void 0 : Uw.call(ww, Lw, Kw, Qw, hw, Zw, ew, gw)
              })), !Ww && !Kw && null !== nw) {
              const ww = this.clientApi.getPositionView(nw),
                Pw = ww ? [ww[0], ww[1], ww[2]] : [0, 0, 0];
              this.first((ww => {
                var Uw;
                return null === (Uw = ww.onPlayerAttackEntity) || void 0 === Uw ? void 0 : Uw.call(ww, Lw, nw, Pw)
              }))
            }
            return 0
          }
          case Ew.Zb.ChangeBlock: {
            const ww = ow.nameOfId(Dw),
              jw = ow.nameOfId(uw);
            return this.first((Dw => {
              var uw;
              return null === (uw = Dw.onPlayerChangeBlock) || void 0 === uw ? void 0 : uw.call(Dw, Lw, Pw, Uw, Fw, ww, jw)
            })), 0
          }
          case Ew.Zb.DropItem: {
            const ww = ow.nameOfId(Pw);
            return this.first((Pw => {
              var Dw;
              return null === (Dw = Pw.onPlayerDropItem) || void 0 === Dw ? void 0 : Dw.call(Pw, Lw, ww, Uw, Fw)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ww}`)), 0
        }
      }
      changeBlockFail(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const pw = Dw === Ew.Fc ? null : ru.decode(this.api.eventBytes(uw, Math.min(Dw, jw)));
        this.failures.push({
          OP: [ww, Pw, Uw],
          cP: Fw,
          TP: pw
        })
      }
      changeBlockFailEnd() {
        const ww = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Pw => {
          var Uw;
          null === (Uw = Pw.onChangeBlockFail) || void 0 === Uw || Uw.call(Pw, ww)
        })), this.Kt("blockChangeRefused", null), this.Kt("EditBoard", {
          pos: null
        }), this.Kt("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ww, Pw, Uw, Fw, Dw, uw) {
        ww === Ew.jc.ChestOpened ? this.items.chestOpened(Uw, Fw, Dw) : ww !== Ew.jc.Synced && ww !== Ew.jc.ChestClosed && ww !== Ew.jc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ww, Pw, Uw, Fw) {
            switch (ww) {
              case Ew.jc.Synced:
                pw.l.Kt("syncedInvenFromServer");
                break;
              case Ew.jc.ChestOpened:
              case Ew.jc.ChestClosed:
                pw.l.Kt("chestToggleFromServer", ww === Ew.jc.ChestOpened, !0);
                break;
              case Ew.jc.ChestRefreshed:
                pw.l.Kt("chestRefreshedFromServer");
                break;
              case Ew.jc.EnchantingTable:
                pw.l.Kt("enchantingTable", {
                  Kj: Fw,
                  position: Uw
                });
                break;
              case Ew.jc.HotbarRequest:
                pw.l.Kt("setSelectedInventorySlotI", Pw, !0);
                break;
              case Ew.jc.Scrolled:
                pw.l.Kt("ScrollInventorySlot", Pw);
                break;
              case Ew.jc.NumberKey:
                pw.l.Kt("numkeyPressed", Pw + 1);
                break;
              case Ew.jc.DropRequested:
                pw.l.Kt("DropInvenItem", 0 !== Pw);
                break;
              default:
                throw new hw.e(`InventoryEvent of no kind: what ${ww}`)
            }
          }(ww, Pw, [Uw, Fw, Dw], uw)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ww, Pw, Uw, Fw) {
        this.Kt("shotPlayer", {
          playerId: String(ww),
          damage: Pw,
          wasCrit: 0 !== Fw,
          distance: Uw
        })
      }
      localHurt(ww, Pw, Uw) {
        if (0 === (Uw & Qw.Hb.Watched)) this.Kt("closeShopOnDamaged", null);
        else if (!(0, zw.f)()) return;
        this.guard((() => {
          pw.l.Kt("damagedByOtherPlayer", {
            GF: null,
            direction: Number.isNaN(Pw) ? null : Pw,
            Su: ww
          })
        }))
      }
      attackHit(ww, Pw, Uw, Fw, Dw) {
        this.guard((() => {
          pw.l.Kt("yourAttackHit", {
            DD: Fw,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ww, Pw, Uw]),
            hitSelf: Dw
          })
        }))
      }
      physicsType(ww) {
        this.localPhysicsType = ww, this.Kt("PlayerPhysicsTypeUpdate", ww)
      }
      vehicleEffect(ww, Pw, Uw, Fw, Dw) {
        this.guard((() => {
          ww === Qw.Bd.UPDATE ? (0, Yw.i)(Pw, {
            icon: Uw,
            level: Fw,
            displayName: null,
            durationMs: Dw
          }) : Bw.e.remove(Pw)
        }))
      }
      zoomChanged(ww) {
        this.zoom = ww, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Kt("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Kt("showBottomMessage", Vu)
      }
      showZoom() {
        const ww = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ww && this.zoomHeld || (this.zoomUnshown = !1, this.Kt("cameraZoomSet", this.zoom)), this.zoomHeld = ww
      }
      gunHit(ww) {
        this.guard((() => {
          const {
            GF: Pw,
            vF: Uw
          } = (0, Yu.e)(Su.t, ww);
          pw.l.Kt("damagedByOtherPlayer", {
            GF: Pw,
            direction: Uw
          })
        }))
      }
      uiEvent(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        this.guard((() => {
          eu(ww, Pw, [Uw, Fw, Dw], uw, this.items, this.options.tables, (() => ru.decode(this.api.eventBytes(jw, pw))))
        }))
      }
      writeAltVeto(ww) {
        const Pw = this.cmd;
        if (!Pw) return;
        let Uw;
        try {
          Uw = function(ww, Pw) {
            const Uw = new Set;
            let Fw = !1;
            for (const Dw of ww)
              if (Dw.onPlayerAttemptAltAction) {
                if (Fw = !0, !Dw.altVetoBlocks) return {
                  mode: Ew.Pd.All,
                  roots: []
                };
                for (const ww of Dw.altVetoBlocks) Uw.add(Pw.getMetaInfo(ww).rootId)
              } return Fw ? Uw.size > Ew.vc ? {
              mode: Ew.Pd.All,
              roots: []
            } : {
              mode: Ew.Pd.Filter,
              roots: [...Uw]
            } : {
              mode: Ew.Pd.Off,
              roots: []
            }
          }(ww, this.options.tables)
        } catch (Dw) {
          this.onError(Dw), Uw = {
            mode: Ew.Pd.All,
            roots: []
          }
        }
        if (Uw.mode === Ew.Pd.Off && !this.vetoSet) return;
        const Fw = new Uint8Array(new Uint32Array(Uw.roots).buffer);
        (0, Ew.Bf)(Pw, 0, Uw.mode, Uw.roots.length, Fw) ? this.vetoSet = Uw.mode !== Ew.Pd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ww) {
        const Pw = this.cmd;
        if (!Pw) return;
        const Uw = function(ww) {
          let Pw = 0;
          for (const Uw of ww) Uw.onPlayerAltAction && (Pw |= 1 << Ew.Zb.AltAction), (Uw.onPlayerClick || Uw.onPlayerClickUp || Uw.onPlayerAttackEntity) && (Pw |= 1 << Ew.Zb.Click), Uw.onPlayerChangeBlock && (Pw |= 1 << Ew.Zb.ChangeBlock), Uw.onPlayerDropItem && (Pw |= 1 << Ew.Zb.DropItem);
          return Pw
        }(ww);
        (0 !== Uw || this.hooksSet) && ((0, Ew.Lf)(Pw, 0, Uw) ? this.hooksSet = 0 !== Uw : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ww = this.cmd;
        ww && !this.stopped() && this.customButtons.write(ww)
      }
      writePromptWatch() {
        const ww = this.cmd,
          Pw = this.promptWatch;
        Pw !== this.promptWatchSent && ww && !this.stopped() && (0, Ew.ng)(ww, 0, bu[Pw]) && (this.promptWatchSent = Pw)
      }
      writePublicLobby(ww) {
        const Pw = this.cmd;
        Pw && ww !== this.writtenPublicLobby && ((0, Ew.Zf)(Pw, 0, ww ? 1 : 0) ? this.writtenPublicLobby = ww : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ww) {
        const Pw = this.cmd;
        Pw && ((0, Ew.Qf)(Pw, 0, null === ww ? 0 : 1, null === ww ? Xu : Iu.encode(ww)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ww) {
        const Pw = this.generation;
        for (const Fw of this.owners) {
          if (Pw !== this.generation) break;
          try {
            const Pw = ww(Fw);
            if (void 0 !== Pw) return Pw
          } catch (Uw) {
            this.Wt(Uw)
          }
        }
      }
      Kt(ww, Pw) {
        this.guard((() => {
          pw.l.Kt(ww, Pw)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ww) {
          this.Wt(ww)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ww) {
          this.Wt(ww)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Mw.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ww = this.owners;
        let Pw;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Fw) {
          Pw = Fw
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Fw) {
          Pw ??= Fw
        }
        this.round(ww, Fj, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Fw) {
          Pw ??= Fw
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Fw) {
          Pw ??= Fw
        }
        const Uw = this.options.onSessionEnd;
        if (Uw) try {
          Uw()
        } catch (Fw) {
          this.onError(Fw)
        }
        void 0 !== Pw && this.Wt(Pw)
      }
      round(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = this.generation;
        for (const uw of ww) {
          if (Fw !== this.generation) break;
          try {
            Pw(uw)
          } catch (Dw) {
            Uw ? this.onError(Dw) : this.Wt(Dw)
          }
        }
      }
      guard(ww) {
        try {
          ww()
        } catch (Pw) {
          this.Wt(Pw)
        }
      }
    }

    function Pj(ww) {
      return ww === Ew.Gc ? null : String(ww)
    }

    function Uj(ww) {
      ww.yt(Qw.rd)
    }

    function Fj(ww) {
      var Pw;
      null === (Pw = ww.onClose) || void 0 === Pw || Pw.call(ww)
    }

    function Dj(ww, Pw) {
      ww.watch((() => {
        const Uw = function(ww) {
          const Pw = [],
            Uw = Math.min(nu, ww.length);
          for (let Dw = 0; Dw < Uw; Dw++) {
            var Fw;
            const Uw = null === (Fw = ww.slot(Dw)) || void 0 === Fw ? void 0 : Fw.typeObj,
              uw = Uw ? (0, gu.gunTypeOf)(Uw.id) : void 0;
            void 0 !== uw && Pw.push(EF[uw])
          }
          return Pw
        }(ww);
        Uw.length > 0 && (Pw.preload(Uw.flatMap((ww => vF(ww)))), Pw.preload(vF(ZF)))
      }))
    }
    const uj = "lavaEnter",
      jj = "lavaExit",
      pj = "lavaPop",
      oj = [uj, jj, pj];
    const Lj = [...oj, ...fF];
    var Kj = Uw(38075),
      tj = Uw(7858),
      ej = Uw(12782),
      Qj = Uw(38098);

    function hj(ww) {
      const Pw = (0, Kj.countDecodesAs)(new tj.Howl({
          src: [...(0, ej.r)(ww).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Uw = Pw.load.bind(Pw);
      return Pw.load = () => (Pw._preload = !0, (0, Qj.g)(ww), Uw()), Pw
    }

    function Ej(ww, Pw, Uw) {
      const Fw = ww.listener;
      if (Fw.positionX) Zj(Fw.positionX, Pw, Uw, 0), Zj(Fw.positionY, Pw, Uw, 1), Zj(Fw.positionZ, Pw, Uw, 2), Zj(Fw.forwardX, Pw, Uw, 3), Zj(Fw.forwardY, Pw, Uw, 4), Zj(Fw.forwardZ, Pw, Uw, 5), Zj(Fw.upX, Pw, Uw, 6), Zj(Fw.upY, Pw, Uw, 7), Zj(Fw.upZ, Pw, Uw, 8);
      else {
        let ww = !1;
        for (let Fw = 0; Fw < 9; Fw++) ww ||= Pw[Fw] !== Uw[Fw];
        ww && (Fw.setPosition(Pw[0], Pw[1], Pw[2]), Fw.setOrientation(Pw[3], Pw[4], Pw[5], Pw[6], Pw[7], Pw[8]), Uw.set(Pw))
      }
    }

    function Zj(ww, Pw, Uw, Fw) {
      Pw[Fw] !== Uw[Fw] && (ww.value = Pw[Fw], Uw[Fw] = Pw[Fw])
    }
    class gj {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ww) {
        this.pose.set(ww);
        const Pw = tj.Howler.ctx;
        return !!Pw && (Pw !== this.watchedCtx && (this.watchedCtx = Pw, this.written.fill(Number.NaN), Pw.addEventListener("statechange", (() => {
          "running" === Pw.state && Ej(Pw, this.pose, this.written)
        }))), "running" === Pw.state && Ej(Pw, ww, this.written), !0)
      }
      muffle(ww) {
        (0, KF.k)(ww)
      }
      muffleSound(ww, Pw, Uw) {
        (0, LF.b)(ww, Pw, Uw)
      }
    }
    var Wj = Uw(41848);
    class nj {
      constructor(ww) {
        this.screen = ww, this.hidesHud = !1
      }
      show(ww, Pw) {
        this.screen.setFade(ww.colour, ww.alpha), this.screen.setLetterbox(!0 === Pw.letterbox, ww.alpha < 1), this.setHudHidden(!0 === Pw.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ww) {
        this.hidesHud !== ww && (this.hidesHud = ww, XU.d.set({
          isUiHiddenByCamera: ww
        }))
      }
    }
    let sj = null,
      aj = null;

    function Aj() {
      return null === sj && (sj = document.createElement("div"), sj.className = "WasmCameraLayer", sj.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(sj)), sj
    }

    function lj() {
      return aj ??= new nj(new Wj.d(Aj)), aj
    }

    function dj() {
      var ww;
      null === (ww = aj) || void 0 === ww || ww.clear(), Hj(null)
    }

    function Hj(ww) {
      XU.d.get("scriptedCameraFacing") !== ww && XU.d.set({
        scriptedCameraFacing: ww
      })
    }
    var qj = Uw(12933),
      Mj = Uw(12857),
      mj = Uw(43730),
      fj = Uw(44078),
      Bj = Uw(6183);
    const zj = Object.entries(Ew.Xb).reduce(((ww, Pw) => {
      let [Uw, Fw] = Pw;
      return ww[Fw] = Uw, ww
    }), []);

    function Yj(ww, Pw) {
      var Uw;
      return 0 !== ((null !== (Uw = ww.itemFlags[Pw]) && void 0 !== Uw ? Uw : 0) & Ew.mc.Stackable)
    }
    const Sj = /^(0|[1-9][0-9]*)$/,
      ij = {
        displayName: (ww, Pw) => (0, gu.displayNameOf)(Pw),
        description: (ww, Pw) => (0, gu.descriptionOf)(Pw),
        type: (ww, Pw) => (0, gu.itemTypeOf)(Pw),
        clipSize: (ww, Pw) => (0, gu.clipSizeOf)(Pw),
        armourReduction: (ww, Pw) => (0, gu.armourReductionOf)(Pw),
        dashImpulse: (ww, Pw) => (0, gu.dashImpulseOf)(Pw),
        scopeType: (ww, Pw) => (0, gu.scopeTypeOf)(Pw),
        stackable: Yj,
        harvestType: (ww, Pw) => zj[ww.blockHarvestTypes[Pw]],
        harvestLevel: (ww, Pw) => {
          const Uw = ww.blockHarvestLevels[Pw];
          return Uw === Ew.sc ? void 0 : Uw
        },
        harvests: (ww, Pw) => {
          var Uw;
          const Fw = null !== (Uw = ww.itemHarvests[Pw]) && void 0 !== Uw ? Uw : 0;
          return 0 !== Fw ? zj[Fw] : void 0 === (0, gu.harvestsNullLevelOf)(Pw) ? void 0 : null
        },
        level: (ww, Pw) => {
          var Uw, Fw;
          const Dw = null !== (Uw = ww.itemLevels[Pw]) && void 0 !== Uw ? Uw : Ew.sc;
          return Dw !== Ew.sc ? Dw : null !== (Fw = (0, gu.harvestsNullLevelOf)(Pw)) && void 0 !== Fw ? Fw : void 0
        }
      };

    function kj(ww, Pw, Uw) {
      return Gj(new Uint8Array(Math.floor(ww.length / Pw)), ww, Pw, Uw)
    }

    function xj(ww, Pw, Uw) {
      return Gj(new Uint16Array(Math.floor(ww.length / Pw)), ww, Pw, Uw)
    }

    function Gj(ww, Pw, Uw, Fw) {
      const Dw = new DataView(Pw.buffer, Pw.byteOffset, Pw.byteLength);
      for (let uw = 0; uw < ww.length; uw++) ww[uw] = Fw(Dw, uw * Uw);
      return ww
    }
    class vj {
      constructor(ww, Pw) {
        this.options = Pw, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ww => {
          const Pw = this.idOf(ww);
          if (void 0 === Pw) throw new Error(`No item is named ${ww}, an item's root`);
          return Pw
        };
        const Uw = Pw => {
            const Uw = Pw();
            return new Uint8Array(ww.memory().buffer, ww.scratch(), Uw).slice()
          },
          Fw = (new TextDecoder).decode(Uw((() => ww.queries.itemNames()))).split("\n"),
          Dw = Uw((() => ww.queries.blockProps())),
          uw = Uw((() => ww.queries.itemProps()));
        this.props = {
          blockFlags: kj(Dw, Ew.I.BYTES, Ew.I.flags),
          blockHarvestTypes: kj(Dw, Ew.I.BYTES, Ew.I.harvestType),
          blockHarvestLevels: kj(Dw, Ew.I.BYTES, Ew.I.harvestLevel),
          blockAttachedTops: xj(Dw, Ew.I.BYTES, Ew.I.attachedTop),
          itemFlags: kj(uw, Ew.qc.BYTES, Ew.qc.flags),
          itemHarvests: kj(uw, Ew.qc.BYTES, Ew.qc.harvests),
          itemLevels: kj(uw, Ew.qc.BYTES, Ew.qc.level)
        }, (0, Bj.k)(Object.freeze(Fw)), (0, fj.f)()
      }
      idOf(ww) {
        if ("number" === typeof ww) return void 0 === (0, Bj.f)(ww) ? void 0 : ww;
        const Pw = (0, Bj.d)(ww);
        return void 0 === Pw && Sj.test(ww) ? void 0 === (0, Bj.f)(+ww) ? void 0 : +ww : Pw
      }
      getMetaInfo(ww) {
        if (!ww || ww === qj.b) return qj.c;
        const Pw = this.idOf(ww);
        if (void 0 === Pw) throw new Error(`Item ${ww} not found in registry`);
        return this.metaOf(Pw)
      }
      blockRootId(ww) {
        return 0 !== ww && void 0 !== (0, Bj.f)(ww) ? this.metaOf(ww).rootId : ww
      }
      metaOf(ww) {
        return this.metas[ww] ??= (0, Mj.i)((0, Bj.f)(ww), ww, this.rootIdOf, (0, gu.rootMetaDescOf)(ww))
      }
      getItemId(ww) {
        if (!ww || ww === qj.b) return 0;
        const Pw = this.idOf(ww);
        if (void 0 === Pw) throw new Error(`Invalid block name. You sent ${ww}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Pw
      }
      getItemName(ww) {
        if (!ww || ww === qj.b) return qj.b;
        const Pw = this.idOf(ww);
        if (void 0 === Pw) throw new Error(`Item ${ww} not found in registry`);
        return (0, Bj.f)(Pw)
      }
      blockNameToBlockId(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ww === qj.b) return 0;
        let Uw = this.idOf(ww);
        if (void 0 === Uw || !this.isBlockId(Uw)) {
          const Pw = ww.indexOf("|"),
            Fw = Pw > 0 ? (0, Bj.d)(ww.slice(0, Pw)) : void 0;
          Uw = void 0 !== Fw && this.isBlockId(Fw) && (0, gu.rootMetaDescOf)(Fw) === ww ? Fw : void 0
        }
        if (void 0 !== Uw) return Uw;
        if (!Pw) throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ww) {
        return ww > 0 && ww < this.props.blockFlags.length
      }
      nameOfId(ww) {
        return 0 !== ww && (0, Bj.f)(ww) || qj.b
      }
      itemType(ww) {
        const Pw = ww ? this.idOf(ww) : void 0;
        if (!Pw) return null;
        let Uw = this.types.get(Pw);
        return void 0 === Uw && (Uw = Object.freeze({
          id: Pw,
          name: (0, Bj.f)(Pw),
          meta: this.getMetaInfo(Pw),
          stackable: Yj(this.props, Pw),
          type: (0, gu.itemTypeNameOf)(Pw),
          clipSize: (0, gu.clipSizeOf)(Pw),
          scopeType: (0, gu.scopeTypeOf)(Pw),
          showsAimingUi: (0, gu.showsAimingUi)(Pw)
        }), this.types.set(Pw, Uw)), Uw
      }
      getItemStat(ww, Pw) {
        if (mj.e.has(Pw)) {
          const Uw = "minChargeStateToUse" === Pw ? this.getMetaInfo(ww).rootName : this.getItemName(ww),
            Fw = this.options.get((0, mj.g)(Uw, Pw));
          if (null !== Fw && void 0 !== Fw) return Fw
        }
        return this.defaultStat(ww, Pw, this.statOf(Pw))
      }
      getDisplayName(ww) {
        return this.getItemStat(ww, "displayName")
      }
      getDefaultItemStat(ww, Pw) {
        return this.defaultStat(ww, Pw, this.statOf(Pw))
      }
      statOf(ww) {
        const Pw = ij[ww];
        return void 0 === Pw && function(ww, Pw) {
          throw new Error(`ClientApi.${ww} is not available yet in the wasm client (${Pw})`)
        }(`getItemStat("${ww}")`, `a table of the stat: the wasm client answers ${Object.keys(ij).join(", ")}`), Pw
      }
      defaultStat(ww, Pw, Uw) {
        const Fw = this.idOf(ww),
          Dw = void 0 === Fw ? void 0 : Uw(this.props, Fw);
        return null !== Dw && void 0 !== Dw || "displayName" !== Pw ? Dw : this.getItemName(ww)
      }
      getClientOption(ww) {
        return this.options.get(ww)
      }
      getGunStats(ww) {
        return this.getClientOption(`${ww}GunStats`)
      }
      watchClientOption(ww, Pw) {
        return this.options.subscribe(ww, Pw)
      }
      isSolidBlockId(ww) {
        var Pw;
        return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.Solid)
      }
      isStackableId(ww) {
        return Yj(this.props, ww)
      }
      isFluidBlockId(ww) {
        var Pw;
        return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.Fluid)
      }
      canPlaceOverBlockId(ww) {
        var Pw;
        return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.PlaceOver)
      }
      attachedTopOf(ww) {
        var Pw;
        return null !== (Pw = this.props.blockAttachedTops[ww]) && void 0 !== Pw ? Pw : 0
      }
      isDroplessBlockId(ww) {
        return (0, gu.dropsNothing)(ww)
      }
    }

    function Cj(ww, Pw) {
      const Uw = new Map;
      return (Fw, Dw) => {
        const uw = Pw.idOf(Fw),
          jw = void 0 === uw ? null : (Fw => {
            let Dw = Uw.get(Fw);
            if (void 0 === Dw) {
              const uw = ww.queries.salvageRecipe(Fw),
                jw = new DataView(ww.memory().buffer, ww.scratch(), uw),
                pw = [];
              for (let ww = 0; ww + Ew.Ad.BYTES <= uw; ww += Ew.Ad.BYTES) pw.push(Object.freeze({
                item: Pw.nameOfId(Ew.Ad.item(jw, ww)),
                amt: Ew.Ad.amount(jw, ww)
              }));
              Dw = 0 === pw.length ? null : Object.freeze(pw), Uw.set(Fw, Dw)
            }
            return Dw
          })(uw);
        if (null === jw || void 0 === Dw) return jw;
        const pw = Dw <= 0 ? 1 : Dw;
        return jw.map((ww => {
          let {
            item: Pw,
            amt: Uw
          } = ww;
          return {
            item: Pw,
            amt: Uw * pw
          }
        }))
      }
    }
    var yj = Uw(41411),
      Rj = Uw(38617),
      Oj = Uw(39051),
      cj = Uw(12450),
      Tj = Uw(41767),
      Jj = Uw(42466),
      Vj = Uw(55270);
    const rj = -1,
      Ij = new Uint8Array(0),
      Xj = new TextEncoder;

    function Nj(ww) {
      if (null === ww) return null;
      const Pw = Xj.encode(ww);
      return Pw.byteLength < Qw.Ec ? Pw : Pw.subarray(0, Qw.Ec - 1)
    }
    class bj {
      constructor(ww) {
        this.deps = ww, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = rj, this.keyframesSettled = !1, this.reloadFrom = rj
      }
      reloadKeyframes() {
        var ww, Pw;
        this.keyframesVersion = rj, this.reloadFrom = null !== (ww = null === (Pw = this.view()) || void 0 === Pw ? void 0 : Pw.version) && void 0 !== ww ? ww : rj
      }
      setPlayback(ww) {
        const Pw = 1 === this.deps.core.rww(ww);
        return Pw && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = rj, this.reloadFrom = rj), Pw
      }
      async open(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Fw = await this.deps.replay.open(ww, Pw, Uw);
        return "opening" === Fw && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Fw
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ww)), Pw)
      }
      setSpeed(ww) {
        this.deps.replay.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.replay.setCameraMode(Vj.b.indexOf(ww))
      }
      view() {
        var ww;
        const Pw = Ew.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Pw) return this.lastView = null, null;
        const Uw = new DataView(this.deps.buffer(), Pw, Ew.ud.BYTES),
          Fw = Ew.ud.version(Uw, 0),
          Dw = this.lastView;
        if (null !== Dw && Dw.version === Fw) return Dw;
        const uw = Ew.ud.markIn(Uw, 0),
          jw = {
            version: Fw,
            state: Ew.ud.state(Uw, 0),
            cameraMode: null !== (ww = Vj.b[Ew.ud.cameraMode(Uw, 0)]) && void 0 !== ww ? ww : "recording",
            yt: Ew.ud.yt(Uw, 0),
            totalTicks: Ew.ud.totalTicks(Uw, 0),
            speed: Ew.ud.speed(Uw, 0),
            mark: uw === Ew.td ? null : {
              inTick: uw,
              outTick: Ew.ud.markOut(Uw, 0)
            },
            editVersion: Ew.ud.editVersion(Uw, 0)
          };
        return this.lastView = jw, jw
      }
      keyframes() {
        const ww = this.view();
        if (null === ww) return [];
        ww.version !== this.reloadFrom && (this.reloadFrom = rj);
        const Pw = this.reloadFrom === rj && ww.state !== Qw.ed.Cropping && ww.state !== Qw.ed.None,
          Uw = Pw ? ww.editVersion : ww.version;
        if (Uw === this.keyframesVersion && Pw === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Fw
        } = this.deps, Dw = Fw.Bww(), uw = Fw.Je(), jw = [];
        if (0 !== uw && Dw > 0) {
          const ww = new DataView(this.deps.buffer(), uw, Dw * Qw.sc);
          for (let Pw = 0; Pw < Dw; Pw++) {
            const Uw = Pw * Qw.sc,
              Fw = Pw => ww.getFloat64(Uw + Pw, !0);
            jw.push({
              yt: ww.getUint32(Uw + Qw.Dc, !0),
              position: [Fw(Qw.Ac), Fw(Qw.Ac + 8), Fw(Qw.Ac + 16)],
              direction: [Fw(Qw.vc), Fw(Qw.vc + 8), Fw(Qw.vc + 16)],
              easing: [Fw(Qw.wc), Fw(Qw.wc + 8), Fw(Qw.wc + 16), Fw(Qw.wc + 24)]
            })
          }
        }
        return this.keyframesVersion = Uw, this.keyframesSettled = Pw, this.lastKeyframes = jw, jw
      }
      addKeyframe() {
        const ww = this.deps.apiView(),
          Pw = [Ew.y.eye(ww, 0, 0), Ew.y.eye(ww, 0, 1), Ew.y.eye(ww, 0, 2)];
        return this.deps.replay.addKeyframe(Pw, function(ww, Pw) {
          const Uw = Math.cos(Pw);
          return [Uw * Math.sin(ww), -Math.sin(Pw), Uw * Math.cos(ww)]
        }(Ew.y.heading(ww, 0), Ew.y.pitch(ww, 0)))
      }
      setKeyframe(ww) {
        return this.deps.replay.setKeyframe(ww.yt, Float64Array.from([...ww.position, ...ww.direction, ...ww.easing]))
      }
      moveKeyframe(ww, Pw) {
        return this.deps.replay.moveKeyframe(ww, Pw)
      }
      deleteKeyframes(ww, Pw) {
        return this.deps.replay.deleteKeyframes(ww, Pw)
      }
      setMark(ww) {
        var Pw, Uw;
        return this.deps.replay.setMark(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.inTick) && void 0 !== Pw ? Pw : -1, null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.outTick) && void 0 !== Uw ? Uw : -1)
      }
      crop(ww, Pw) {
        const Uw = this.deps.replay.crop(ww, Pw);
        return Uw && this.reloadKeyframes(), Uw
      }
      save(ww) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ww)
      }
      recorderControl(ww) {
        this.deps.recorder.control(ww)
      }
      recorderPrefs(ww, Pw) {
        this.deps.recorder.prefs(ww, Pw)
      }
      recorderOption(ww, Pw) {
        const Uw = this.deps.cmd();
        return null !== Uw && (0, Ew.lf)(Uw, 0, ww, null === Pw ? Ij : Xj.encode(Pw))
      }
      recordFlyingText(ww, Pw, Uw, Fw) {
        const Dw = this.deps.cmd(),
          uw = Math.max(0, Math.min(4294967295, Math.round(Fw)));
        return null !== Dw && (0, Ew.hf)(Dw, 0, Pw, Uw, uw, Xj.encode(ww))
      }
      recordPlayerKilled(ww, Pw, Uw, Fw) {
        const Dw = this.deps.cmd();
        return null !== Dw && (0, Ew.of)(Dw, 0, ww, Pw, Math.max(0, Uw), Xj.encode(Fw))
      }
      recordKillfeed(ww, Pw, Uw) {
        var Fw, Dw;
        const uw = this.deps.cmd(),
          jw = function(ww) {
            const Pw = ww.reduce(((ww, Pw) => {
                var Uw;
                return ww + ou.Gb + (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.byteLength) && void 0 !== Uw ? Uw : 0)
              }), 0),
              Uw = new Uint8Array(Pw),
              Fw = new DataView(Uw.buffer);
            let Dw = 0;
            for (const jw of ww) {
              var uw;
              Fw.setUint16(Dw, null !== (uw = null === jw || void 0 === jw ? void 0 : jw.byteLength) && void 0 !== uw ? uw : Qw.Ec, !0), Dw += ou.Gb, null !== jw && (Uw.set(jw, Dw), Dw += jw.byteLength)
            }
            return Uw
          }([Nj(ww.name), Nj(ww.colour), Nj(Pw.name), Nj(Pw.colour), Nj(Uw)]);
        return null !== uw && (0, Ew.if)(uw, 0, null !== (Fw = ww.id) && void 0 !== Fw ? Fw : Ew.Ic, null !== (Dw = Pw.id) && void 0 !== Dw ? Dw : Ew.Ic, jw)
      }
      recorderSession(ww, Pw) {
        this.deps.recorder.session({
          session: Pw,
          lobbyType: ww.lobbyType,
          game: ww.gameNameWithVariation,
          lobby: ww.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.qww()
      }
      filePartDone(ww, Pw) {
        this.deps.recorder.filePartDone(ww, Pw)
      }
      fileDone(ww) {
        this.deps.recorder.fileDone(ww)
      }
    }
    const wp = -2147483648;
    class Pp {
      constructor(ww) {
        var Pw;
        this.deps = ww, this.state = Zu.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Pw = ww.now) && void 0 !== Pw ? Pw : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ww, Pw, Uw;
        return null === (ww = null === (Pw = (Uw = this.deps).live) || void 0 === Pw ? void 0 : Pw.call(Uw)) || void 0 === ww || ww
      }
      activated(ww) {
        var Pw, Uw;
        this.live && (this.viewerShown(!0 === (null === (Pw = (Uw = this.deps).viewerOpen) || void 0 === Pw ? void 0 : Pw.call(Uw))), this.deps.client.recorderSession(ww, (0, Vj.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ww, Pw;
        this.live && (this.state.recording || !0 !== (null === (ww = (Pw = this.deps).viewerOpen) || void 0 === ww ? void 0 : ww.call(Pw))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Qw.Qc.ToggleRecording)) : this.deps.notify(cj.d.appCantSave) : this.deps.notify(cj.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Qw.Qc.SaveClip) : this.deps.notify(cj.d.appCantSave) : this.deps.notify(cj.d.clippingNotOn)
      }
      viewerShown(ww) {
        this.live && this.deps.client.recorderControl(ww ? Qw.Qc.ViewerOpened : Qw.Qc.ViewerClosed)
      }
      setPrefs(ww, Pw) {
        if (this.live) {
          const Uw = ww && this.deps.canDownload();
          Uw && this.releaseOptions(), this.deps.client.recorderPrefs(Uw, Pw)
        }
      }
      setAllOptions(ww) {
        var Pw;
        this.live && (null === (Pw = this.heldOptions) || void 0 === Pw || Pw.clear(), ww.forEach(((ww, Pw) => {
          this.sendOption(Pw, ww)
        })))
      }
      setOption(ww, Pw) {
        this.live && (this.heldOptions ? this.heldOptions.set(ww, Pw) : this.sendOption(ww, Pw))
      }
      releaseOptions() {
        const ww = this.heldOptions;
        if (ww) {
          this.heldOptions = null;
          for (const [Pw, Uw] of ww) this.sendOption(Pw, Uw)
        }
      }
      sendOption(ww, Pw) {
        var Uw;
        this.deps.client.recorderOption(ww, void 0 === Pw || null === Pw ? null : null !== (Uw = JSON.stringify(Pw)) && void 0 !== Uw ? Uw : null)
      }
      recordFlyingText(ww, Pw, Uw, Fw) {
        this.live && this.deps.client.recordFlyingText(ww, Pw, Uw, Fw)
      }
      recordPlayerKilled(ww, Pw, Uw, Fw) {
        this.live && this.deps.client.recordPlayerKilled(ww, Pw, Uw, Fw)
      }
      recordKillfeed(ww, Pw, Uw) {
        this.live && this.deps.client.recordKillfeed(ww, Pw, Uw)
      }
      yt() {
        let ww = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ww = {
            ...ww,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Pw = Math.floor((this.now() - this.recordingSince) / 1e3);
          Pw !== ww.seconds && (ww = {
            ...ww,
            seconds: Pw
          })
        }
        this.set(ww)
      }
      onEvent(ww) {
        var Pw, Uw;
        const {
          notify: Fw
        } = this.deps, Dw = cj.d;
        switch (ww.what) {
          case Qw.Oc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Fw(Dw.recordingStarted);
            break;
          case Qw.Oc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Fw(Dw.recordingStopped), this.saveState(Qw.Yc.Recording, "saving");
            break;
          case Qw.Oc.RecordingDiscarded:
            this.stopRecording(), Fw(Dw.recordingDiscarded);
            break;
          case Qw.Oc.RecordingTurnedOff:
            this.stopRecording(), Fw(Dw.recordingTurnedOff);
            break;
          case Qw.Oc.LimitReached:
            this.deps.canDownload() && Fw(Dw.limitReached);
            break;
          case Qw.Oc.ClipSaved:
            this.saveState(Qw.Yc.Clip, "saving");
            break;
          case Qw.Oc.ClipEmpty:
            Fw(Dw.clipEmpty);
            break;
          case Qw.Oc.ClippingNotOn:
            Fw(Dw.clippingNotOn);
            break;
          case Qw.Oc.Disallowed:
            Fw(Dw.disallowed);
            break;
          case Qw.Oc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Qw.Oc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Qw.Oc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Qw.Oc.SaveBusy:
            null === (Pw = (Uw = this.deps).onSaveState) || void 0 === Pw || Pw.call(Uw, ww.kind, "busy"), Fw(Dw.saveBusy);
            break;
          case Qw.Oc.CloseViewerFirst:
            Fw(Dw.closeViewerFirst)
        }
      }
      fileReady(ww, Pw) {
        if (!this.deps.canDownload()) return this.saveState(ww, "failed"), void this.deps.notify(cj.d.appCantSave);
        this.deps.download(Pw), this.saveState(ww, "done"), this.deps.notify(ww === Qw.Yc.Clip ? cj.d.clipSaved : cj.d.recordingSaved)
      }
      failed(ww) {
        this.saveState(ww, "failed"), this.deps.notify(ww === Qw.Yc.Clip ? cj.d.clipFailed : cj.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Zu.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ww, Pw) {
        var Uw, Fw;
        null === (Uw = (Fw = this.deps).onSaveState) || void 0 === Uw || Uw.call(Fw, ww, Pw)
      }
      set(ww) {
        ww !== this.state && (this.state = ww, this.deps.onState(ww))
      }
    }
    const Up = new TextDecoder;

    function Fp(ww, Pw, Uw, Fw) {
      const Dw = [];
      for (let uw = 0; uw < Fw; uw++) {
        if (Pw + ou.Gb > Uw) return null;
        const Fw = ww.getUint16(Pw, !0);
        if (Pw += ou.Gb, Fw !== Qw.Ec) {
          if (Pw + Fw > Uw) return null;
          Dw.push(Up.decode(new Uint8Array(ww.buffer, ww.byteOffset + Pw, Fw))), Pw += Fw
        } else Dw.push(null)
      }
      return Pw === Uw ? Dw : null
    }

    function Dp(ww, Pw) {
      let Uw = new DataView(new ArrayBuffer(0)),
        Fw = !0;
      const Dw = {
        replayFailed: (Pw, Uw, Fw) => {
          ww.replayFailed({
            reason: Pw,
            code: Uw,
            version: Fw
          })
        },
        replayOption: (Pw, Dw, uw, jw) => {
          const pw = function(ww, Pw, Uw, Fw) {
            switch (Pw) {
              case Qw.$c.Cleared:
                return 0 === Fw ? null : void 0;
              case Qw.$c.Text:
                return Up.decode(new Uint8Array(ww.buffer, ww.byteOffset + Uw, Fw));
              case Qw.$c.Int:
                return Fw === Int32Array.BYTES_PER_ELEMENT ? ww.getInt32(Uw, !0) : void 0;
              case Qw.$c.Double:
                return Fw === Float64Array.BYTES_PER_ELEMENT ? ww.getFloat64(Uw, !0) : void 0;
              default:
                return
            }
          }(Uw, Dw, uw, jw);
          void 0 !== pw ? ww.replayOption({
            key: Pw,
            value: pw
          }) : Fw = !1
        },
        replayUiEvent: (Pw, Dw, uw, jw, pw, ow) => {
          const Lw = function(ww, Pw, Uw, Fw, Dw, uw, jw) {
            const pw = uw + jw;
            switch (Pw) {
              case Qw.ad.FlyingText: {
                const jw = Fp(ww, uw, pw, 1);
                return null !== jw && null !== jw[0] ? {
                  what: Pw,
                  Dw: Uw,
                  Fw: Fw,
                  angle: Dw,
                  contentJson: jw[0]
                } : null
              }
              case Qw.ad.PlayerKilled: {
                const Fw = Fp(ww, uw, pw, 3);
                return Fw ? {
                  what: Pw,
                  killstreak: Uw,
                  dead: Fw[0],
                  killer: Fw[1],
                  withItem: Fw[2]
                } : null
              }
              case Qw.ad.Killfeed: {
                const Uw = Fp(ww, uw, pw, 7);
                return Uw ? {
                  what: Pw,
                  killerId: Uw[0],
                  killerName: Uw[1],
                  killerColour: Uw[2],
                  victimId: Uw[3],
                  victimName: Uw[4],
                  victimColour: Uw[5],
                  withItem: Uw[6]
                } : null
              }
              default:
                return null
            }
          }(Uw, Pw, Dw, uw, jw, pw, ow);
          null !== Lw ? ww.replayUiEvent(Lw) : Fw = !1
        },
        replayFilePart: (Uw, Dw, uw, jw) => {
          const pw = Pw();
          uw + jw > pw.byteLength ? Fw = !1 : ww.filePart(Uw, Dw, new Uint8Array(pw, uw, jw).slice())
        },
        replayFileReady: (Pw, Uw, Fw, Dw) => {
          ww.fileReady({
            save: Pw,
            kind: Uw,
            parts: Fw,
            bytes: Dw
          })
        },
        recorderEvent: (Pw, Uw, Fw) => {
          ww.recorderEvent({
            what: Pw,
            kind: Uw,
            save: Fw
          })
        },
        replayOpened: (Pw, Fw, Dw) => {
          ww.replayOpened(Up.decode(new Uint8Array(Uw.buffer, Uw.byteOffset + Fw, Dw)))
        }
      };
      return (ww, Pw, uw, jw) => !(ww < Qw.U.ReplayFailed || ww > Qw.U.RecorderEvent) && (Uw = Pw, Fw = !0, (0, Ew.Wd)(ww, Pw, uw, jw, Dw) && Fw)
    }

    function jp(ww) {
      let Pw = null;
      const Uw = Dp(ww, (() => {
        if (null === Pw) throw new Error("a recorder event read outside recorderEventReader's call");
        return Pw.buffer
      }));
      return (ww, Fw) => {
        Pw = Fw;
        try {
          ! function(ww, Pw) {
            const Uw = ww.slice(),
              Fw = new DataView(Uw.buffer);
            for (let Dw = 0; Dw < Uw.byteLength;) {
              if (Dw + Qw.T > Uw.byteLength) throw new Error(`the recorder module's events end mid-head at ${Dw}`);
              const ww = Fw.getUint32(Dw, !0),
                uw = 65535 & ww,
                jw = ww >>> 16,
                pw = Dw + Qw.T;
              if (pw + jw > Uw.byteLength || !Pw(uw, Fw, pw, jw)) throw new Error(`the recorder module wrote a malformed event ${uw} (${jw} bytes) at ${Dw}`);
              Dw = pw + (0, Qw.we)(jw)
            }
          }(ww, Uw)
        } finally {
          Pw = null
        }
      }
    }
    class pp {
      constructor(ww, Pw) {
        this.acks = ww, this.handlers = Pw, this.parts = new Map
      }
      onPart(ww, Pw, Uw) {
        let Fw = this.parts.get(ww);
        Fw || (Fw = [], this.parts.set(ww, Fw)), Fw[Pw] = Uw, this.acks.filePartDone(ww, Pw)
      }
      onReady(ww) {
        var Pw;
        const Uw = null !== (Pw = this.parts.get(ww.save)) && void 0 !== Pw ? Pw : [];
        this.parts.delete(ww.save);
        const Fw = function(ww, Pw, Uw) {
          if (ww.length !== Pw) return null;
          let Fw = 0;
          for (let jw = 0; jw < Pw; jw++) {
            if (void 0 === ww[jw]) return null;
            Fw += ww[jw].byteLength
          }
          if (Fw !== Uw) return null;
          if (1 === Pw) return ww[0];
          const Dw = new Uint8Array(Uw);
          let uw = 0;
          for (const jw of ww) Dw.set(jw, uw), uw += jw.byteLength;
          return Dw
        }(Uw, ww.parts, ww.bytes);
        this.acks.fileDone(ww.save), null === Fw ? this.handlers.fileIncomplete(ww.save, ww.kind) : this.handlers.fileReady(ww.save, ww.kind, Fw)
      }
      onDiscarded(ww) {
        this.parts.delete(ww)
      }
    }

    function op() {
      return Uw.e(88).then((() => Uw(66043)))
    }
    class Lp {
      constructor(ww) {
        var Pw;
        this.deps = ww, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Uw
        } = ww;
        this.recorder = new Pp({
          client: Uw,
          live: () => {
            var ww;
            return !0 !== (null === (ww = this.viewer) || void 0 === ww ? void 0 : ww.inPlayback)
          },
          viewerOpen: ww.viewerOpen,
          notify: ww.notify,
          download: Pw => {
            var Uw;
            null === (Uw = ww.download) || void 0 === Uw || Uw.call(ww, Pw)
          },
          canDownload: null !== (Pw = ww.canDownload) && void 0 !== Pw ? Pw : () => !0,
          onState: ww.onRecorderState,
          onSaveState: ww.onSaveState
        }), this.parts = new pp(Uw, {
          fileReady: (ww, Pw, Uw) => {
            var Fw;
            Pw === Qw.Yc.Edited ? null === (Fw = this.viewer) || void 0 === Fw || Fw.saveDone(Uw) : this.recorder.fileReady(Pw, Uw)
          },
          fileIncomplete: (ww, Pw) => {
            this.saveFailed(Pw)
          }
        });
        const Fw = {
          replayFailed: ww => {
            var Pw;
            null === (Pw = this.viewer) || void 0 === Pw || Pw.onFailed(ww)
          },
          replayOption: Pw => {
            var Uw;
            null === (Uw = ww.onReplayOption) || void 0 === Uw || Uw.call(ww, Pw)
          },
          replayUiEvent: Pw => {
            var Uw;
            null === (Uw = ww.onReplayUiEvent) || void 0 === Uw || Uw.call(ww, Pw)
          },
          filePart: (ww, Pw, Uw) => {
            this.parts.onPart(ww, Pw, Uw)
          },
          fileReady: ww => {
            this.parts.onReady(ww)
          },
          replayOpened: Pw => {
            var Uw;
            null === (Uw = ww.onReplayOpened) || void 0 === Uw || Uw.call(ww, Pw)
          },
          recorderEvent: ww => {
            var Pw;
            switch (ww.what) {
              case Qw.Oc.FileDiscarded:
                this.parts.onDiscarded(ww.save);
                break;
              case Qw.Oc.SaveFailed:
                this.saveFailed(ww.kind);
                break;
              case Qw.Oc.SaveBusy:
                if (null !== (Pw = this.viewer) && void 0 !== Pw && Pw.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ww);
                break;
              default:
                this.recorder.onEvent(ww)
            }
          }
        };
        this.sink = function(ww, Pw) {
          return {
            onReplayEvent: Dp(ww, Pw)
          }
        }(Fw, ww.buffer), this.recorderEvents = jp(Fw)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ww;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ww = this.deps.loadViewer) && void 0 !== ww ? ww : op)().catch((ww => {
          throw this.viewerChunk = null, ww
        })), this.viewerChunk.then((ww => (this.viewer ??= new ww.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ww, Pw;
            null === (ww = (Pw = this.deps).onViewerChange) || void 0 === ww || ww.call(Pw)
          }
        }), this.viewer))))
      }
      activated(ww) {
        this.recorder.activated(ww)
      }
      afterFrame(ww) {
        try {
          ww > 0 && this.recorder.yt()
        } finally {
          var Pw;
          null === (Pw = this.viewer) || void 0 === Pw || Pw.afterFrame()
        }
      }
      end() {
        var ww;
        null === (ww = this.viewer) || void 0 === ww || ww.end()
      }
      saveFailed(ww) {
        var Pw;
        ww === Qw.Yc.Edited ? null === (Pw = this.viewer) || void 0 === Pw || Pw.saveFailed(!1) : this.recorder.failed(ww)
      }
    }
    var Kp = Uw(43694),
      tp = Uw(43718),
      ep = Uw(7791),
      Qp = Uw(43897);
    class hp {
      constructor(ww) {
        this.deps = ww, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ww, Pw) {
        if (!this.deps.live() || 0 === ww && 0 === Pw) return;
        const Uw = (0, AU.i)(0, performance.now()),
          Fw = this.deps.dragScale();
        (0, Qp.k)((() => {
          (0, AU.k)(Qw.qb.MouseDown, 0, 0, 0, Uw), (0, AU.k)(Qw.qb.MouseMove, 0, ww * Fw, Pw * Fw, 0), (0, AU.k)(Qw.qb.MouseUp, 0, 0, 0, Uw)
        }))
      }
      move(ww) {
        var Pw, Uw;
        this.analogue[0] = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.x) && void 0 !== Pw ? Pw : 0, this.analogue[1] = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.y) && void 0 !== Uw ? Uw : 0, this.send()
      }
      holdVertical(ww, Pw) {
        const Uw = "freeCamUp" === ww ? Ew.Pb.Up : Ew.Pb.Down;
        this.keys = Pw ? this.keys | Uw : this.keys & ~Uw, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ww = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ww && !(0, Ew.pe)(ww, 0, this.analogue, this.keys)
      }
    }
    var Ep = Uw(6499),
      Zp = Uw(1177),
      gp = Uw(127),
      Wp = Uw(12488),
      np = Uw(38521),
      sp = Uw(12307),
      ap = Uw(5790);

    function Ap() {
      const ww = XU.d.get("clientEscMenuOptions"),
        Pw = (0, Zp.s)(ww);
      return {
        mouse: (0, gp.isMobile)() ? Pw : ww.mouseSensitivity,
        touch: Pw,
        fovPercent: (0, Zp.m)(ww)
      }
    }

    function lp() {
      const ww = (0, Wp.b)(),
        Pw = Ap().mouse;
      return Pw > 0 ? ww / Pw : 1
    }

    function dp(ww) {
      const Pw = () => {
        ww.setSoundPrefs(XU.d.get("soundVolume"), XU.d.get("soundOnFromAd"))
      };
      let Uw = null;
      const Fw = () => {
        const {
          showFog: Pw,
          enableLighting: Fw,
          fogChunkDistance: Dw,
          chunkFadeIn: uw
        } = XU.d.get("clientEscMenuOptions"), jw = {
          showFog: Pw,
          lighting: Fw,
          fogChunks: Dw,
          chunkFade: uw,
          cellLight: (0, Ep.n)("cellLight") ? (0, Ep.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Uw && (0, Qw.de)(Uw) === (0, Qw.de)(jw) && Uw.fogChunks === Dw || (Uw = jw, ww.setEnvPrefs(Uw))
      };
      let Dw = null;
      const jw = () => {
        const Pw = function() {
          const ww = XU.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: XU.d.get("areNametagsHidden"),
            crouchToggle: ww.crouchIsToggle,
            bhopDisabled: ww.disableBunnyHopping,
            disableBobbing: ww.disableBobbing,
            ezTowering: ww.ezTowering,
            ezBridging: ww.ezBridging,
            showChunkBorders: ww.showChunkBorders,
            touchWalk: !(0, sp.f)(),
            edgeGuard: ww.touchEdgeGuard,
            nametagCutDistance: (0, np.f)(),
            plainOthers: (0, ap.i)()
          }
        }();
        (0, uw.rd)(Dw, Pw) || (Dw = Pw, ww.setUiPrefs(Pw))
      };
      let ow = null;
      const Lw = () => {
        const Pw = Ap();
        (0, uw.rd)(ow, Pw) || (ow = Pw, ww.setLookPrefs(Pw))
      };
      Pw(), Fw(), jw(), Lw();
      const Kw = [(0, pw.o)("appManagerUpdated|soundVolume", Pw), (0, pw.o)("appManagerUpdated|soundOnFromAd", Pw), (0, pw.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        Fw(), jw(), Lw()
      })), (0, pw.o)(sp.c, jw), (0, pw.o)("appManagerUpdated|enabledDebugFeatures", Fw), (0, pw.o)("appManagerUpdated|areNametagsHidden", jw), (0, pw.o)("appManagerUpdated|showDistantNametags", jw), (0, Zp.u)(Lw)];
      return () => {
        for (const ww of Kw) ww()
      }
    }
    var Hp = Uw(43864),
      qp = Uw(43868);
    var Mp = (0, qp.d)("lend"),
      mp = (0, qp.d)("starting"),
      fp = (0, qp.d)("generation"),
      Bp = (0, qp.d)("end");
    class zp {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, Bp, {
          value: Yp
        }), Object.defineProperty(this, Mp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mp, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fp, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Hp.b)(this, Mp)[Mp] || (0, Hp.b)(this, mp)[mp]
      }
      async start(ww) {
        if (this.active) return "busy";
        const Pw = (0, Hp.b)(this, fp)[fp];
        (0, Hp.b)(this, mp)[mp] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Hp.b)(this, mp)[mp] = !1
        }
        if (Pw !== (0, Hp.b)(this, fp)[fp]) return "refused";
        const Uw = this.deps.beginSave();
        if (!Uw) return "refused";
        const Fw = Number(BigInt.asUintN(32, ww)),
          Dw = Number(BigInt.asUintN(32, ww >> 32n));
        let uw = "refused";
        return this.deps.recorderCall(((ww, Pw) => {
          const jw = Uw.editState,
            pw = ww.stage(jw.length);
          0 !== pw ? (new Uint8Array(Pw.buffer, pw, jw.length).set(jw), ww.TPw(Uw.headLen, Fw, Dw) && (uw = "sealing")) : uw = "tooLarge"
        }), !0), "sealing" !== uw ? (Uw.end(), uw) : ((0, Hp.b)(this, Mp)[Mp] = Uw, "sealing")
      }
      beforeRecorderStep() {
        const ww = (0, Hp.b)(this, Mp)[Mp];
        if (!ww) return null;
        let Pw = -1,
          Uw = 0;
        if (!this.deps.recorderCall((ww => {
            Pw = ww.JPw(), Pw > 0 && (Uw = ww.VPw())
          }))) return (0, Hp.b)(this, Bp)[Bp](ww, "stopped");
        if (Pw < 0) return (0, Hp.b)(this, Bp)[Bp](ww, "read");
        if (0 === Pw) return null;
        const Fw = ww.head(Uw, Pw);
        let Dw = !1;
        if (Fw && this.deps.recorderCall(((ww, Uw) => {
            const uw = ww.stage(Pw);
            0 !== uw && (new Uint8Array(Uw.buffer, uw, Pw).set(Fw), Dw = !0)
          }), !0), Dw) return null;
        const uw = ww.givenUp();
        this.deps.recorderCall((ww => {
          ww.rPw()
        }));
        const jw = (0, Hp.b)(this, Bp)[Bp](ww, uw ? "givenUp" : "stopped");
        return uw && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), jw
      }
      stop() {
        (0, Hp.b)(this, fp)[fp]++;
        const ww = (0, Hp.b)(this, Mp)[Mp];
        ww && (this.deps.recorderCall((ww => {
          ww.rPw()
        })), (0, Hp.b)(this, Bp)[Bp](ww, "stopped"))
      }
    }

    function Yp(ww, Pw) {
      return (0, Hp.b)(this, Mp)[Mp] = null, ww.end(), Pw
    }

    function Sp(ww, Pw) {
      const Uw = new Uint8Array(4),
        Fw = new DataView(Uw.buffer);
      return Fw.setUint8(0, ww ? 1 : 0), Fw.setUint16(2, Math.max(0, Math.min(65535, Math.round(Pw))), !0), Uw
    }

    function ip(ww, Pw) {
      return ww > function(ww) {
        return 16777216 + 314572.8 * Math.max(0, ww)
      }(Pw) + 33554432
    }
    let kp = null;

    function xp(ww) {
      return kp ??= async function(ww) {
        const Pw = ww.loadInFlight();
        Pw && await Pw.catch((() => {}));
        if (ww.trapped()) return "trapped";
        if (ww.busy() || !ip(ww.memoryBytes(), ww.clipSeconds())) return "Qt";
        ww.unload();
        let Uw = !1;
        try {
          Uw = await ww.load()
        } catch {
          Uw = !1
        }
        if (!Uw) return ww.trapped() ? "trapped" : ww.oQ() ? "oQ" : "failed";
        return "recycled"
      }(ww).finally((() => {
        kp = null
      })), kp
    }
    const Gp = "Replay recording couldn't load, so try again.",
      vp = "Replay recording stopped working, so reload the page to record replays again.",
      Cp = new Set([Qw.Qc.ToggleRecording, Qw.Qc.SaveClip]);
    var yp = (0, qp.d)("bindings"),
      Rp = (0, qp.d)("module"),
      Op = (0, qp.d)("memory"),
      cp = (0, qp.d)("trapped"),
      Tp = (0, qp.d)("oQ"),
      Jp = (0, qp.d)("recycleDue"),
      Vp = (0, qp.d)("loading"),
      rp = (0, qp.d)("generation"),
      Ip = (0, qp.d)("viewDrawn"),
      Xp = (0, qp.d)("clip"),
      Np = (0, qp.d)("session"),
      bp = (0, qp.d)("control"),
      wo = (0, qp.d)("deferred"),
      Po = (0, qp.d)("coreU8"),
      Uo = (0, qp.d)("coreU32"),
      Fo = (0, qp.d)("moduleU8"),
      Do = (0, qp.d)("edited"),
      uo = (0, qp.d)("sendSession"),
      jo = (0, qp.d)("checkNotInEvents"),
      po = (0, qp.d)("clipping"),
      oo = (0, qp.d)("busy"),
      Lo = (0, qp.d)("use"),
      Ko = (0, qp.d)("ensureLoaded"),
      to = (0, qp.d)("loadOnce"),
      eo = (0, qp.d)("recycleAfterStep"),
      Qo = (0, qp.d)("settleRecycle"),
      ho = (0, qp.d)("load"),
      Eo = (0, qp.d)("attach"),
      Zo = (0, qp.d)("resendHeld"),
      go = (0, qp.d)("recycle"),
      Wo = (0, qp.d)("send"),
      no = (0, qp.d)("unload"),
      so = (0, qp.d)("dropModule"),
      ao = (0, qp.d)("coreBytes"),
      Ao = (0, qp.d)("coreWords"),
      Ho = (0, qp.d)("moduleBytes"),
      qo = (0, qp.d)("loadFailed"),
      Mo = (0, qp.d)("call"),
      mo = (0, qp.d)("guard"),
      fo = (0, qp.d)("trapOn");
    class Bo {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, fo, {
          value: PL
        }), Object.defineProperty(this, mo, {
          value: wL
        }), Object.defineProperty(this, Mo, {
          value: bo
        }), Object.defineProperty(this, qo, {
          value: No
        }), Object.defineProperty(this, Ho, {
          value: Xo
        }), Object.defineProperty(this, Ao, {
          value: Io
        }), Object.defineProperty(this, ao, {
          value: ro
        }), Object.defineProperty(this, so, {
          value: Vo
        }), Object.defineProperty(this, no, {
          value: Jo
        }), Object.defineProperty(this, Wo, {
          value: To
        }), Object.defineProperty(this, go, {
          value: co
        }), Object.defineProperty(this, Zo, {
          value: Oo
        }), Object.defineProperty(this, Eo, {
          value: Ro
        }), Object.defineProperty(this, ho, {
          value: yo
        }), Object.defineProperty(this, Qo, {
          value: Co
        }), Object.defineProperty(this, eo, {
          value: vo
        }), Object.defineProperty(this, to, {
          value: Go
        }), Object.defineProperty(this, Ko, {
          value: xo
        }), Object.defineProperty(this, Lo, {
          value: ko
        }), Object.defineProperty(this, oo, {
          value: io
        }), Object.defineProperty(this, po, {
          value: So
        }), Object.defineProperty(this, jo, {
          value: Yo
        }), Object.defineProperty(this, uo, {
          value: zo
        }), Object.defineProperty(this, yp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Op, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cp, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Tp, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Jp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rp, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ip, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Xp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Np, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Po, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Do, {
          writable: !0,
          value: void 0
        }), (0, Hp.b)(this, Do)[Do] = new zp({
          ensureLoaded: () => (0, Hp.b)(this, Ko)[Ko](),
          recorderCall: (ww, Pw) => {
            Pw && (0, Hp.b)(this, jo)[jo]("an edited save's stage");
            const Uw = (0, Hp.b)(this, Mo)[Mo](((Pw, Uw) => (ww(Pw, Uw), !0)));
            return null !== Uw && void 0 !== Uw && Uw
          },
          beginSave: ww.beginSave,
          givenUp: ww.givenUp
        })
      }
      get active() {
        return null !== (0, Hp.b)(this, Rp)[Rp]
      }
      get trapped() {
        return (0, Hp.b)(this, cp)[cp]
      }
      get loading() {
        return null !== (0, Hp.b)(this, Vp)[Vp]
      }
      prefetch() {
        (0, Hp.b)(this, Tp)[Tp] || (0, Hp.b)(this, cp)[cp] || (0, Hp.b)(this, Rp)[Rp] || (0, Hp.b)(this, Vp)[Vp] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Hp.b)(this, Ip)[Ip] = !0, (0, Hp.b)(this, po)[po]() && (0, Hp.b)(this, Lo)[Lo]()
      }
      prefs(ww, Pw) {
        (0, Hp.b)(this, Xp)[Xp] = {
          on: ww,
          seconds: Pw
        }, (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Prefs, Sp(ww, Pw)), ww && (0, Hp.b)(this, Ip)[Ip] && (0, Hp.b)(this, Lo)[Lo]()
      }
      control(ww) {
        const Pw = function(ww) {
          return new Uint8Array([ww, 0, 0, 0])
        }(ww);
        if (Cp.has(ww)) {
          if (!(0, Hp.b)(this, cp)[cp]) return (0, Hp.b)(this, Rp)[Rp] ? void(0, Hp.b)(this, Wo)[Wo](Qw.Nc.Control, Pw) : ((0, Hp.b)(this, bp)[bp] = Pw, void(0, Hp.b)(this, Lo)[Lo]());
          this.deps.failed(vp)
        } else(0, Hp.b)(this, Tp)[Tp] || this.deps.coreCommand(Qw.Nc.Control, Pw)
      }
      session(ww) {
        (0, Hp.b)(this, Np)[Np] = ww, (0, Hp.b)(this, uo)[uo](ww)
      }
      filePartDone(ww, Pw) {
        (0, Hp.b)(this, Wo)[Wo](Qw.Nc.FilePartDone, function(ww, Pw) {
          const Uw = new Uint8Array(8),
            Fw = new DataView(Uw.buffer);
          return Fw.setUint32(0, ww, !0), Fw.setUint32(4, Pw, !0), Uw
        }(ww, Pw))
      }
      fileDone(ww) {
        return (0, Hp.b)(this, Wo)[Wo](Qw.Nc.FileDone, function(ww) {
          const Pw = new Uint8Array(4);
          return new DataView(Pw.buffer).setUint32(0, ww, !0), Pw
        }(ww)), (0, Hp.b)(this, eo)[eo]()
      }
      saveEdited(ww) {
        return (0, Hp.b)(this, jo)[jo]("saveEdited"), (0, Hp.b)(this, Do)[Do].start(ww)
      }
      afterFrame() {
        if (!(0, Hp.b)(this, Rp)[Rp]) return;
        "read" === (0, Hp.b)(this, Do)[Do].beforeRecorderStep() && (0, Hp.b)(this, eo)[eo]();
        const ww = (0, Hp.b)(this, Jp)[Jp];
        (0, Hp.b)(this, Jp)[Jp] = null;
        const Pw = (0, Hp.b)(this, Rp)[Rp],
          Uw = (0, Hp.b)(this, Op)[Op];
        if (!Pw || !Uw) return void(null === ww || void 0 === ww || ww.resolve((0, Hp.b)(this, cp)[cp] ? "trapped" : "Qt"));
        const {
          core: Fw
        } = this.deps, Dw = Fw.dww(2);
        let uw, jw, pw, ow, Lw = 0,
          Kw = 0;
        if (0 !== Dw) {
          var tw, ew;
          const ww = (0, Hp.b)(this, Ao)[Ao]();
          Lw = null !== (tw = ww[Dw >>> 2]) && void 0 !== tw ? tw : 0, Kw = null !== (ew = ww[1 + (Dw >>> 2)]) && void 0 !== ew ? ew : 0
        }
        try {
          if (Kw > 0) {
            const ww = Pw.feed(Kw);
            0 !== ww && (0, Hp.b)(this, Ho)[Ho](Uw).set((0, Hp.b)(this, ao)[ao]().subarray(Lw, Lw + Kw), ww)
          }
          uw = Pw.step(), jw = Pw.NPw(), pw = Pw.bPw(), ow = Pw.wUw()
        } catch (Qw) {
          if (!(0, Hp.b)(this, fo)[fo](Qw)) throw null === ww || void 0 === ww || ww.resolve("Qt"), Qw;
          return void(null === ww || void 0 === ww || ww.resolve("trapped"))
        }
        if (uw > 0) {
          const ww = Fw.Aww(2, uw);
          0 !== ww && (0, Hp.b)(this, ao)[ao]().set((0, Hp.b)(this, Ho)[Ho](Uw).subarray(jw, jw + uw), ww)
        }
        if (pw > 0) {
          (0, Hp.b)(this, wo)[wo] = [];
          try {
            this.deps.events(new Uint8Array(Uw.buffer, ow, pw), Uw)
          } catch (Qw) {
            throw null === ww || void 0 === ww || ww.resolve("Qt"), Qw
          } finally {
            const ww = (0, Hp.b)(this, wo)[wo];
            (0, Hp.b)(this, wo)[wo] = null;
            for (const [Pw, Uw] of ww)(0, Hp.b)(this, Wo)[Wo](Pw, Uw)
          }
        }
        if (!(0, Hp.b)(this, po)[po]() && !(0, Hp.b)(this, oo)[oo]()) return (0, Hp.b)(this, no)[no](), void(null === ww || void 0 === ww || ww.resolve("Qt"));
        null === ww || void 0 === ww || ww.resolve((0, Hp.b)(this, go)[go]())
      }
      dispose() {
        (0, Hp.b)(this, Tp)[Tp] = !0, (0, Hp.b)(this, no)[no]()
      }
    }

    function zo(ww) {
      (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Session, function(ww) {
        const Pw = new TextEncoder,
          Uw = Pw.encode(ww.game).subarray(0, 65535),
          Fw = Pw.encode(ww.lobby).subarray(0, 65535),
          Dw = new Uint8Array(22 + Uw.length + 2 + Fw.length),
          uw = new DataView(Dw.buffer);
        uw.setFloat64(0, ww.unixMs, !0), uw.setBigUint64(8, BigInt.asUintN(64, ww.session), !0), uw.setUint8(16, ww.lobbyType);
        let jw = 20;
        for (const pw of [Uw, Fw]) uw.setUint16(jw, pw.length, !0), Dw.set(pw, jw + 2), jw += 2 + pw.length;
        return Dw
      }({
        ...ww,
        unixMs: this.deps.unixNow()
      }))
    }

    function Yo(ww) {
      false
    }

    function So() {
      var ww, Pw;
      return null !== (ww = null === (Pw = (0, Hp.b)(this, Xp)[Xp]) || void 0 === Pw ? void 0 : Pw.on) && void 0 !== ww && ww
    }

    function io() {
      const ww = (0, Hp.b)(this, Rp)[Rp];
      let Pw = !0;
      if (ww) try {
        Pw = ww.busy()
      } catch (Uw) {
        if (!(0, Hp.b)(this, fo)[fo](Uw)) throw Uw
      }
      return Pw || (0, Hp.b)(this, Do)[Do].active
    }
    async function ko() {
      !(0, Hp.b)(this, Tp)[Tp] && this.deps.allowed() ? await (0, Hp.b)(this, Ko)[Ko]() : (0, Hp.b)(this, bp)[bp] = null
    }

    function xo() {
      return (0, Hp.b)(this, cp)[cp] || (0, Hp.b)(this, Tp)[Tp] ? Promise.resolve(!1) : (0, Hp.b)(this, Rp)[Rp] ? Promise.resolve(!0) : ((0, Hp.b)(this, Vp)[Vp] ??= (0, Hp.b)(this, to)[to](), (0, Hp.b)(this, Vp)[Vp])
    }
    async function Go() {
      let ww = !1;
      try {
        return ww = await (0, Hp.b)(this, ho)[ho](), ww
      } finally {
        ww || ((0, Hp.b)(this, bp)[bp] = null), (0, Hp.b)(this, Vp)[Vp] = null
      }
    }

    function vo() {
      if (!(0, Hp.b)(this, Rp)[Rp]) return Promise.resolve((0, Hp.b)(this, cp)[cp] ? "trapped" : "Qt");
      if (!(0, Hp.b)(this, Jp)[Jp]) {
        let ww = () => {};
        const Pw = new Promise((Pw => {
          ww = Pw
        }));
        (0, Hp.b)(this, Jp)[Jp] = {
          promise: Pw,
          resolve: ww
        }
      }
      return (0, Hp.b)(this, Jp)[Jp].promise
    }

    function Co(ww) {
      const Pw = (0, Hp.b)(this, Jp)[Jp];
      (0, Hp.b)(this, Jp)[Jp] = null, null === Pw || void 0 === Pw || Pw.resolve(ww)
    }
    async function yo() {
      let ww = (0, Hp.b)(this, yp)[yp];
      if (!ww) {
        const Pw = (0, Hp.b)(this, rp)[rp];
        try {
          ww = await this.deps.load()
        } catch (Uw) {
          return Pw === (0, Hp.b)(this, rp)[rp] && await (0, Hp.b)(this, qo)[qo](Uw), !1
        }
        if (Pw !== (0, Hp.b)(this, rp)[rp]) return this.deps.unload(), !1;
        const Fw = ww,
          Dw = (0, Hp.b)(this, mo)[mo]((() => Fw.Yww()));
        if (void 0 === Dw) return !1;
        const uw = this.deps.core.Sww();
        if (Dw !== uw) return await (0, Hp.b)(this, qo)[qo](new Error(`recorder port version ${Dw}, the core's ${uw}`)), !1;
        (0, Hp.b)(this, yp)[yp] = ww
      }
      const Pw = ww;
      try {
        if (!(0, Hp.b)(this, mo)[mo]((() => ((0, Hp.b)(this, Rp)[Rp] = new Pw.PUw, (0, Hp.b)(this, Op)[Op] = Pw.IPw(), !0)))) return !1;
        (0, Hp.b)(this, Zo)[Zo]();
        const ww = (0, Hp.b)(this, bp)[bp];
        return (0, Hp.b)(this, bp)[bp] = null, ww && (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Control, ww), (0, Hp.b)(this, Eo)[Eo]()
      } catch (Uw) {
        return (0, Hp.b)(this, no)[no](), await (0, Hp.b)(this, qo)[qo](Uw), !1
      }
    }

    function Ro() {
      return this.deps.core.lww(0), 1 === this.deps.core.lww(1) || ((0, Hp.b)(this, no)[no](), this.deps.failed(Gp), !1)
    }

    function Oo() {
      (0, Hp.b)(this, Xp)[Xp] && (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Prefs, Sp((0, Hp.b)(this, Xp)[Xp].on, (0, Hp.b)(this, Xp)[Xp].seconds)), (0, Hp.b)(this, Np)[Np] && (0, Hp.b)(this, uo)[uo]((0, Hp.b)(this, Np)[Np])
    }

    function co() {
      return xp({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ww, Pw;
          return null !== (ww = null === (Pw = (0, Hp.b)(this, Xp)[Xp]) || void 0 === Pw ? void 0 : Pw.seconds) && void 0 !== ww ? ww : 0
        },
        trapped: () => (0, Hp.b)(this, cp)[cp],
        busy: () => (0, Hp.b)(this, oo)[oo](),
        loadInFlight: () => (0, Hp.b)(this, Vp)[Vp],
        oQ: () => (0, Hp.b)(this, Tp)[Tp],
        unload: () => {
          (0, Hp.b)(this, no)[no]()
        },
        load: () => (0, Hp.b)(this, Ko)[Ko]()
      })
    }

    function To(ww, Pw) {
      (0, Hp.b)(this, wo)[wo] ? (0, Hp.b)(this, wo)[wo].push([ww, Pw]): (0, Hp.b)(this, Mo)[Mo](((Uw, Fw) => {
        const Dw = Uw.XPw(Pw.length);
        0 !== Dw && (new Uint8Array(Fw.buffer, Dw, Pw.length).set(Pw), Uw.command(ww, Pw.length))
      }))
    }

    function Jo() {
      (0, Hp.b)(this, rp)[rp]++, (0, Hp.b)(this, Qo)[Qo]("Qt"), (0, Hp.b)(this, Do)[Do].stop(), this.deps.core.lww(0), (0, Hp.b)(this, so)[so](), (0, Hp.b)(this, cp)[cp] || ((0, Hp.b)(this, yp)[yp] = null, this.deps.unload())
    }

    function Vo() {
      (0, Hp.b)(this, Mo)[Mo]((ww => {
        ww.free()
      })), (0, Hp.b)(this, Rp)[Rp] = null, (0, Hp.b)(this, Op)[Op] = null, (0, Hp.b)(this, Fo)[Fo] = null
    }

    function ro() {
      var ww;
      const Pw = this.deps.coreBuffer();
      return (null === (ww = (0, Hp.b)(this, Po)[Po]) || void 0 === ww ? void 0 : ww.buffer) !== Pw && ((0, Hp.b)(this, Po)[Po] = new Uint8Array(Pw)), (0, Hp.b)(this, Po)[Po]
    }

    function Io() {
      var ww;
      const Pw = this.deps.coreBuffer();
      return (null === (ww = (0, Hp.b)(this, Uo)[Uo]) || void 0 === ww ? void 0 : ww.buffer) !== Pw && ((0, Hp.b)(this, Uo)[Uo] = new Uint32Array(Pw, 0, Pw.byteLength >>> 2)), (0, Hp.b)(this, Uo)[Uo]
    }

    function Xo(ww) {
      var Pw;
      const Uw = ww.buffer;
      return (null === (Pw = (0, Hp.b)(this, Fo)[Fo]) || void 0 === Pw ? void 0 : Pw.buffer) !== Uw && ((0, Hp.b)(this, Fo)[Fo] = new Uint8Array(Uw)), (0, Hp.b)(this, Fo)[Fo]
    }
    async function No(ww) {
      await this.deps.staleOr(ww, (() => {
        this.deps.failed(Gp)
      }))
    }

    function bo(ww) {
      const Pw = (0, Hp.b)(this, Rp)[Rp],
        Uw = (0, Hp.b)(this, Op)[Op];
      if (Pw && Uw) return (0, Hp.b)(this, mo)[mo]((() => ww(Pw, Uw)))
    }

    function wL(ww) {
      if (!(0, Hp.b)(this, cp)[cp]) try {
        return ww()
      } catch (Pw) {
        if (!(0, Hp.b)(this, fo)[fo](Pw)) throw Pw;
        return
      }
    }

    function PL(ww) {
      return ww instanceof WebAssembly.RuntimeError && ((0, Hp.b)(this, cp)[cp] = !0, (0, Hp.b)(this, Rp)[Rp] = null, (0, Hp.b)(this, Op)[Op] = null, (0, Hp.b)(this, Fo)[Fo] = null, (0, Hp.b)(this, yp)[yp] = null, (0, Hp.b)(this, bp)[bp] = null, (0, Hp.b)(this, Qo)[Qo]("trapped"), this.deps.core.lww(0), (0, Hp.b)(this, Do)[Do].stop(), this.deps.crash(this.deps.markTrapped(ww)), this.deps.failed(vp), !0)
    }
    var UL = Uw(55275);
    const FL = new Map([
      ["skyblock", () => Uw.e(72).then((() => Uw(66263)))]
    ]);

    function DL(ww) {
      const Pw = FL.get(ww);
      return Pw ? Pw().then((() => {
        const Pw = (0, UL.b)(ww);
        if (!Pw) throw new Error(`${ww}'s replay hook module registered no hook`);
        return Pw
      })) : null
    }
    class uL {
      constructor(ww) {
        this.deps = ww, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ww) {
        if (this.pending.clear(), ww === this.game && null !== this.hook) return void(this.all = !0);
        const Pw = ++this.generation;
        this.game = ww, this.hook = null, this.all = !1;
        const Uw = this.deps.loadHook(ww);
        null === Uw || void 0 === Uw || Uw.then((ww => {
          Pw === this.generation && (this.hook = ww, this.all = !0)
        }), (ww => {
          Pw === this.generation && this.deps.onError(ww)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ww) {
        null === this.hook || this.all || this.pending.set(ww, !0)
      }
      entityInfoChanged(ww) {
        null === this.hook || this.all || this.pending.has(ww) || this.pending.set(ww, !1)
      }
      flush(ww) {
        const {
          hook: Pw
        } = this;
        if (null === Pw || !ww || !this.all && 0 === this.pending.size) return;
        const Uw = this.deps.cmd();
        if (null === Uw) return;
        const {
          api: Fw
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ww,
            count: Pw
          } = wu(Fw, this.ids);
          this.ids = ww;
          for (let Uw = 0; Uw < Pw; Uw++) this.pending.set(ww[Uw], !0)
        }
        const Dw = this.ids = Pu(this.ids, this.pending.size);
        let uw = 0;
        for (const Lw of this.pending.keys()) Dw[uw++] = Lw;
        const jw = [],
          pw = Uu(Fw, Dw, uw, ((ww, Pw) => {
            null !== Pw && jw.push({
              serverId: ww,
              info: Pw,
              spawned: !0 === this.pending.get(ww)
            })
          }));
        if (pw) {
          this.pending.clear();
          for (const {
              serverId: ww,
              info: Fw,
              spawned: Dw
            }
            of jw) try {
            Pw(Fw, {
              setFacingTolerance: Pw => {
                null === Pw && Dw || AD(Uw, ww, Pw) || this.pending.set(ww, Dw)
              }
            })
          } catch (ow) {
            this.deps.onError(ow)
          }
        }
      }
    }
    var jL = (0, qp.d)("bindings"),
      pL = (0, qp.d)("module"),
      oL = (0, qp.d)("memory"),
      LL = (0, qp.d)("trapped"),
      KL = (0, qp.d)("generation"),
      tL = (0, qp.d)("loading"),
      eL = (0, qp.d)("lend"),
      QL = (0, qp.d)("givenUp"),
      hL = (0, qp.d)("afterSave"),
      EL = (0, qp.d)("opens"),
      ZL = (0, qp.d)("saveAskedAt"),
      gL = (0, qp.d)("unload"),
      WL = (0, qp.d)("dropModule"),
      nL = (0, qp.d)("loadFailed"),
      sL = (0, qp.d)("saveReadsBody"),
      aL = (0, qp.d)("command"),
      AL = (0, qp.d)("call"),
      lL = (0, qp.d)("guard"),
      dL = (0, qp.d)("trapOn");
    class HL {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, dL, {
          value: SL
        }), Object.defineProperty(this, lL, {
          value: YL
        }), Object.defineProperty(this, AL, {
          value: zL
        }), Object.defineProperty(this, aL, {
          value: BL
        }), Object.defineProperty(this, sL, {
          get: fL,
          set: void 0
        }), Object.defineProperty(this, nL, {
          value: mL
        }), Object.defineProperty(this, WL, {
          value: ML
        }), Object.defineProperty(this, gL, {
          value: qL
        }), Object.defineProperty(this, jL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, KL, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, tL, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, eL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EL, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ZL, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Hp.b)(this, pL)[pL] && null === (0, Hp.b)(this, hL)[hL]
      }
      async open(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Hp.b)(this, LL)[LL]) return Qw.Xc.ModuleTrap;
        let Fw = (0, Hp.b)(this, jL)[jL];
        if (!Fw) {
          const ww = (0, Hp.b)(this, KL)[KL];
          (0, Hp.b)(this, tL)[tL]++;
          try {
            Fw = await this.deps.load()
          } catch (uw) {
            return (0, Hp.b)(this, tL)[tL]--, ww !== (0, Hp.b)(this, KL)[KL] ? "stopped" : (0, Hp.b)(this, nL)[nL](uw, Pw)
          }
          if ((0, Hp.b)(this, tL)[tL]--, ww !== (0, Hp.b)(this, KL)[KL]) return (0, Hp.b)(this, jL)[jL] || 0 !== (0, Hp.b)(this, tL)[tL] || (0, Hp.b)(this, LL)[LL] || this.deps.unload(), "stopped";
          if ((0, Hp.b)(this, LL)[LL]) return Qw.Xc.ModuleTrap;
          const Uw = Fw.Yww(),
            Dw = this.deps.core.Sww();
          if (Uw !== Dw) return (0, Hp.b)(this, nL)[nL](new Error(`replay port version ${Uw}, the core's ${Dw}`), Pw);
          (0, Hp.b)(this, jL)[jL] = Fw
        }
        if (!(0, Hp.b)(this, pL)[pL]) {
          const ww = Fw;
          if (!(0, Hp.b)(this, lL)[lL]((() => {
              (0, Hp.b)(this, pL)[pL] = new ww.UUw, (0, Hp.b)(this, oL)[oL] = ww.FUw()
            }))) return Qw.Xc.ModuleTrap
        }
        let Dw = !1;
        return (0, Hp.b)(this, AL)[AL](((Pw, Fw) => {
          null !== (0, Hp.b)(this, hL)[hL] && Pw.step(0, 0);
          const uw = Pw.stage(ww.length);
          0 !== uw && (new Uint8Array(Fw.buffer, uw, ww.length).set(ww), Pw.open(), null !== Uw && Pw.DUw(Uw), (0, Hp.b)(this, QL)[QL] = (0, Hp.b)(this, eL)[eL], (0, Hp.b)(this, hL)[hL] = null, (0, Hp.b)(this, EL)[EL]++, Dw = !0)
        })) ? Dw ? "opening" : Qw.Xc.TooLarge : Qw.Xc.ModuleTrap
      }
      beforeFrame(ww) {
        const Pw = (0, Hp.b)(this, pL)[pL],
          Uw = (0, Hp.b)(this, oL)[oL];
        if (!Pw || !Uw || null !== (0, Hp.b)(this, hL)[hL]) return;
        const {
          core: Fw
        } = this.deps, Dw = Fw.fww(ww);
        if (Dw < 0) return;
        const uw = Math.floor(Dw);
        let jw, pw;
        try {
          jw = Pw.step(uw, Dw - uw), pw = Pw.NPw()
        } catch (Lw) {
          return void(0, Hp.b)(this, dL)[dL](Lw)
        }
        const ow = Fw.Aww(1, jw);
        if (0 === ow) {
          const ww = (0, Hp.b)(this, AL)[AL]((ww => {
            ww.close()
          }));
          if (!ww) return;
          return (0, Hp.b)(this, sL)[sL] ? (0, Hp.b)(this, hL)[hL] = "drop" : (0, Hp.b)(this, WL)[WL](), void Fw.mww(Qw.Xc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), ow, jw).set(new Uint8Array(Uw.buffer, pw, jw))
      }
      play() {
        (0, Hp.b)(this, aL)[aL]((ww => {
          ww.play()
        }))
      }
      pause() {
        (0, Hp.b)(this, aL)[aL]((ww => {
          ww.pause()
        }))
      }
      seek(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.seek(ww, Pw)
        }))
      }
      setMark(ww, Pw) {
        return (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.uUw(ww, Pw)
        }))
      }
      addKeyframe(ww, Pw) {
        return (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.jUw(ww[0], ww[1], ww[2], Pw[0], Pw[1], Pw[2])
        }))
      }
      setKeyframe(ww, Pw) {
        return (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.pUw(ww, Pw)
        }))
      }
      moveKeyframe(ww, Pw) {
        return (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.oUw(ww, Pw)
        }))
      }
      deleteKeyframes(ww, Pw) {
        return (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.LUw(ww, Pw)
        }))
      }
      crop(ww, Pw) {
        return null === (0, Hp.b)(this, eL)[eL] && (0, Hp.b)(this, aL)[aL]((Uw => {
          Uw.crop(ww, Pw)
        }))
      }
      beginSave() {
        const ww = (0, Hp.b)(this, ZL)[ZL];
        if ((0, Hp.b)(this, ZL)[ZL] = null, null !== ww && ww !== (0, Hp.b)(this, EL)[EL]) return null;
        let Pw = 0,
          Uw = null;
        if ((0, Hp.b)(this, AL)[AL](((ww, Fw) => {
            Pw = ww.save(), 0 !== Pw && (Uw = new Uint8Array(Fw.buffer, ww.KUw(), ww.tUw()).slice())
          })), 0 === Pw || !Uw) return null;
        const Fw = {
          headLen: Pw,
          editState: Uw,
          givenUp: () => (0, Hp.b)(this, QL)[QL] === Fw,
          head: (ww, Pw) => {
            if ((0, Hp.b)(this, eL)[eL] !== Fw || !(0, Hp.b)(this, sL)[sL]) return null;
            let Uw = null;
            return (0, Hp.b)(this, AL)[AL](((Fw, Dw) => {
              const uw = Fw.eUw();
              0 !== uw && ww >= 0 && Pw >= 0 && ww + Pw <= uw && (Uw = new Uint8Array(Dw.buffer, Fw.QUw() + ww, Pw))
            })), Uw
          },
          end: () => {
            if ((0, Hp.b)(this, eL)[eL] !== Fw) return;
            (0, Hp.b)(this, eL)[eL] = null, (0, Hp.b)(this, QL)[QL] = null, (0, Hp.b)(this, AL)[AL]((ww => {
              ww.hUw()
            }));
            const ww = (0, Hp.b)(this, hL)[hL];
            (0, Hp.b)(this, hL)[hL] = null, "unload" === ww ? (0, Hp.b)(this, gL)[gL]() : "drop" === ww && (0, Hp.b)(this, WL)[WL]()
          }
        };
        return (0, Hp.b)(this, eL)[eL] = Fw, Fw
      }
      askSave() {
        (0, Hp.b)(this, ZL)[ZL] = (0, Hp.b)(this, EL)[EL]
      }
      setSpeed(ww) {
        (0, Hp.b)(this, aL)[aL]((Pw => {
          Pw.EUw(ww)
        }))
      }
      setCameraMode(ww) {
        (0, Hp.b)(this, aL)[aL]((Pw => {
          Pw.ZUw(ww)
        }))
      }
      close() {
        (0, Hp.b)(this, aL)[aL]((ww => {
          ww.close()
        }))
      }
      stop() {
        (0, Hp.b)(this, KL)[KL]++, (0, Hp.b)(this, sL)[sL] && ((0, Hp.b)(this, AL)[AL]((ww => {
          ww.close()
        })), (0, Hp.b)(this, pL)[pL]) ? (0, Hp.b)(this, hL)[hL] = "unload" : (0, Hp.b)(this, gL)[gL]()
      }
    }

    function qL() {
      (0, Hp.b)(this, WL)[WL](), (0, Hp.b)(this, LL)[LL] || ((0, Hp.b)(this, jL)[jL] = null, this.deps.unload())
    }

    function ML() {
      (0, Hp.b)(this, AL)[AL]((ww => {
        ww.free()
      })), (0, Hp.b)(this, pL)[pL] = null, (0, Hp.b)(this, oL)[oL] = null
    }
    async function mL(ww, Pw) {
      return await this.deps.staleOr(ww, (() => {}), {
        beforeReload: Pw
      }) ? "reloading" : Qw.Xc.ModuleLoad
    }

    function fL() {
      return null !== (0, Hp.b)(this, eL)[eL] && (0, Hp.b)(this, QL)[QL] !== (0, Hp.b)(this, eL)[eL]
    }

    function BL(ww) {
      return null === (0, Hp.b)(this, hL)[hL] && (0, Hp.b)(this, AL)[AL](ww)
    }

    function zL(ww) {
      const Pw = (0, Hp.b)(this, pL)[pL],
        Uw = (0, Hp.b)(this, oL)[oL];
      return !(!Pw || !Uw) && (0, Hp.b)(this, lL)[lL]((() => {
        ww(Pw, Uw)
      }))
    }

    function YL(ww) {
      if ((0, Hp.b)(this, LL)[LL]) return !1;
      try {
        return ww(), !0
      } catch (Pw) {
        return (0, Hp.b)(this, dL)[dL](Pw), !1
      }
    }

    function SL(ww) {
      if (!(ww instanceof WebAssembly.RuntimeError)) throw ww;
      (0, Hp.b)(this, LL)[LL] = !0, (0, Hp.b)(this, pL)[pL] = null, (0, Hp.b)(this, oL)[oL] = null, (0, Hp.b)(this, jL)[jL] = null, this.deps.crash(this.deps.markTrapped(ww)), this.deps.core.mww(Qw.Xc.ModuleTrap)
    }
    var iL = Uw(9380),
      kL = Uw(44055);
    const xL = "[bloxd-wasm-client]";
    const GL = String(wp);

    function vL(ww) {
      return null === ww || ww === GL ? void 0 : ww
    }

    function CL(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, ow;
      switch (ww.what) {
        case Qw.ad.FlyingText: {
          let Pw;
          try {
            Pw = JSON.parse(ww.contentJson)
          } catch (Lw) {
            return void console.warn(`${xL} a replay's flying text isn't JSON`, Lw)
          }
          pw.l.Kt("forceFlyingMiddleMessage", {
            content: Pw,
            Fw: ww.Fw,
            angle: ww.angle,
            Dw: ww.Dw
          });
          break
        }
        case Qw.ad.PlayerKilled:
          (0, kL.d)({
            kind: "killed",
            body: {
              deadEId: null !== (Pw = vL(ww.dead)) && void 0 !== Pw ? Pw : "",
              killerEId: vL(ww.killer),
              withItem: null !== (Uw = ww.withItem) && void 0 !== Uw ? Uw : "",
              killstreak: ww.killstreak
            }
          });
          break;
        case Qw.ad.Killfeed:
          (0, kL.d)({
            kind: "custom",
            body: {
              killer: {
                eId: vL(ww.killerId),
                name: null !== (Fw = ww.killerName) && void 0 !== Fw ? Fw : void 0,
                colour: null !== (Dw = ww.killerColour) && void 0 !== Dw ? Dw : void 0
              },
              victim: {
                eId: vL(ww.victimId),
                name: null !== (uw = ww.victimName) && void 0 !== uw ? uw : void 0,
                colour: null !== (jw = ww.victimColour) && void 0 !== jw ? jw : void 0
              },
              withItem: null !== (ow = ww.withItem) && void 0 !== ow ? ow : ""
            }
          })
      }
    }
    const yL = "[bloxd-wasm-client]";

    function RL(ww) {
      if (void 0 === ww || null === ww || "" === ww) return null;
      const Pw = Number(ww);
      return Number.isInteger(Pw) && Pw > wp && Pw <= 2147483647 ? Pw : null
    }

    function OL(ww) {
      return {
        id: RL(ww.eId),
        name: "string" === typeof ww.name ? ww.name : null,
        colour: "string" === typeof ww.colour ? ww.colour : null
      }
    }

    function cL(ww) {
      const Pw = (0, tp.l)(ou.xc.PlayerKilled, (Pw => {
          var Uw, Fw;
          const Dw = (0, Kp.h)(Pw);
          if (!(0, Kp.c)(Dw)) return;
          const {
            deadEId: uw,
            killerEId: jw,
            withItem: pw,
            killstreak: ow
          } = Dw;
          ww.recordPlayerKilled(null !== (Uw = RL(uw)) && void 0 !== Uw ? Uw : wp, null !== (Fw = RL(jw)) && void 0 !== Fw ? Fw : wp, "number" === typeof ow ? ow : 0, "string" === typeof pw ? pw : "")
        })),
        Uw = (0, tp.l)(ou.xc.CustomKillfeed, (Pw => {
          const Uw = (0, Kp.h)(Pw);
          if (!(0, Kp.c)(Uw) || !(0, Kp.c)(Uw.killer) || !(0, Kp.c)(Uw.victim)) return;
          const {
            killer: Fw,
            victim: Dw,
            withItem: uw
          } = Uw;
          ww.recordKillfeed(OL(Fw), OL(Dw), "string" === typeof uw ? uw : null)
        }));
      return () => {
        Pw(), Uw()
      }
    }

    function TL(ww) {
      let Pw = null;
      const Uw = () => {
        const {
          enableClipping: Uw,
          clipDurationSeconds: Fw
        } = XU.d.get("clientEscMenuOptions"), Dw = `${Uw}:${Fw}`;
        Dw !== Pw && (Pw = Dw, ww.recorder.setPrefs(Uw, Fw))
      };
      return Uw(), (0, pw.o)("appManagerUpdated|clientEscMenuOptions", Uw)
    }
    const JL = "replayModule",
      VL = "recorderModule",
      rL = 64 << 20;

    function IL(ww, Pw, Uw) {
      return function() {
        return ww.isStopped ? Uw : Pw(...arguments)
      }
    }
    const XL = {
      open: () => Promise.reject(new Error(cj.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function NL() {
      return Uw.e(94).then((() => Uw(66232)))
    }

    function bL(ww) {
      (0, cj.j)({
        text: ww,
        type: "Error"
      })
    }
    class wK {
      constructor(ww) {
        this.deps = ww, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Pw,
          api: Fw,
          core: Dw
        } = ww, jw = () => ww.memory().buffer, pw = () => Pw.isStopped ? null : Pw.rings.cmd, ow = IL(Pw, ((ww, Pw) => Dw.Aww(ww, Pw)), 0), Lw = () => Dw.Sww();
        let Kw = null;
        this.replay = new HL({
          core: {
            fww: IL(Pw, (ww => Dw.fww(ww)), -1),
            Aww: ow,
            Sww: Lw,
            mww: IL(Pw, (ww => {
              Dw.mww(ww)
            }), void 0)
          },
          coreBuffer: jw,
          load: async () => (Kw = await Uw.e(95).then((() => Uw(66247))), Kw.loadReplayModule()),
          unload: () => {
            var ww;
            null === (ww = Kw) || void 0 === ww || ww.unloadReplayModule()
          },
          markTrapped: ww => Kw ? Kw.markReplayTrapped(ww) : new Error(String(ww)),
          staleOr: (Pw, Uw, Fw) => ww.staleOr(JL, Pw, Uw, Fw),
          crash: Pw => {
            ww.reportFault(JL, Pw)
          }
        });
        let tw = null;
        this.recorder = new Bo({
          core: {
            lww: IL(Pw, (ww => Dw.lww(ww)), 0),
            dww: IL(Pw, (ww => Dw.dww(ww)), 0),
            Aww: ow,
            Sww: Lw
          },
          coreCommand: (ww, Pw) => {
            var Uw, Fw;
            return null !== (Uw = null === (Fw = pw()) || void 0 === Fw ? void 0 : Fw.writeCmd(ww, 0, Pw)) && void 0 !== Uw && Uw
          },
          coreBuffer: jw,
          load: async () => (tw = await NL(), tw.loadRecorderModule()),
          prefetch: () => {
            NL().then((ww => ww.prefetchRecorderModule())).catch((ww => {
              console.warn(`${yL} the recorder module didn't prefetch, so a save loads it:`, ww)
            }))
          },
          unload: () => {
            var ww;
            null === (ww = tw) || void 0 === ww || ww.unloadRecorderModule()
          },
          markTrapped: ww => tw ? tw.markRecorderTrapped(ww) : new Error(String(ww)),
          memoryBytes: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = tw) || void 0 === Pw ? void 0 : Pw.recorderMemoryBytes()) && void 0 !== ww ? ww : 0
          },
          staleOr: (Pw, Uw) => ww.staleOr(VL, Pw, Uw),
          crash: Pw => {
            ww.reportFault(VL, Pw)
          },
          allowed: () => !0 === ww.options.get("canRecordReplays"),
          failed: ww => {
            this.runtime.recorder.stopped(), bL(ww)
          },
          events: (ww, Pw) => {
            this.runtime.recorderEvents(ww, Pw)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: bL,
          unixNow: () => Date.now()
        });
        const ew = new bj({
          core: {
            rww: IL(Pw, (ww => Dw.rww(ww)), 0),
            qww: IL(Pw, (() => {
              Dw.qww()
            }), void 0),
            Je: IL(Pw, (() => Dw.Je()), 0),
            Bww: IL(Pw, (() => Dw.Bww()), 0)
          },
          buffer: jw,
          apiView: () => Fw.apiView,
          cmd: pw,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new uL({
          api: Fw,
          cmd: pw,
          loadHook: DL,
          onError: ww => {
            console.warn(`${yL} the recorded game's replay hooks:`, ww)
          }
        });
        const Qw = new Lp({
          client: ew,
          buffer: jw,
          setHoldDraws: ww => {
            Pw.setHoldDraws(ww)
          },
          notify: cj.j,
          onRecorderState: () => {
            var ww;
            null === (ww = (0, Jj.g)()) || void 0 === ww || ww.recorderChanged()
          },
          onViewerChange: () => {
            var ww;
            null === (ww = (0, Jj.g)()) || void 0 === ww || ww.viewerChanged()
          },
          onReplayOption: Pw => {
            ! function(ww, Pw) {
              var Uw, Fw;
              const Dw = ou.Eb[Pw.key];
              if (void 0 === Dw) return;
              let uw = null !== (Uw = Pw.value) && void 0 !== Uw ? Uw : JSON.parse(JSON.stringify(null !== (Fw = iL.c[Dw]) && void 0 !== Fw ? Fw : null));
              if (null !== Pw.value && Pw.key < ou.fc.Environment && "string" === typeof uw) try {
                uw = JSON.parse(uw)
              } catch (jw) {
                return void console.warn(`${xL} a replay's ${Dw} isn't JSON`, jw)
              }
              ww.applyNewClientOptions({
                [Dw]: uw
              })
            }(ww.options, Pw)
          },
          onReplayUiEvent: CL,
          onReplayOpened: Pw => {
            this.entityHooks.opened((0, uw.Wb)(Pw)), ww.replayShaderPack(Pw)
          },
          meshPending: () => {
            var ww, Uw;
            return null !== (ww = null === (Uw = Pw.lastHeader) || void 0 === Uw ? void 0 : Uw.renderPending) && void 0 !== ww ? ww : 0
          },
          viewerOpen: Tj.b,
          download: ww => {
            (0, Rj.j)(ww)
          },
          canDownload: Rj.g
        });
        this.runtime = Qw, Fw.replay = Qw.sink, (0, Jj.u)(Qw);
        const hw = new hp({
          live: () => {
            var ww;
            return !Pw.isStopped && !0 === (null === (ww = Qw.currentViewer) || void 0 === ww ? void 0 : ww.inPlayback)
          },
          cmd: pw,
          dragScale: lp
        });
        this.freecam = hw, (0, Jj.r)(hw), this.recordedOptions = function(ww, Pw) {
          const Uw = ou.Eb,
            Fw = Uw.map(((Uw, Fw) => Pw.subscribe(Uw, (Pw => {
              ww.setOption(Fw, Pw)
            }))));
          return {
            sendAll() {
              ww.setAllOptions(Uw.map((ww => Pw.get(ww))))
            },
            stop() {
              for (const ww of Fw) ww()
            }
          }
        }(Qw.recorder, ww.options), this.stops = [(0, Wu.n)((ww => {
          hw.flush();
          try {
            this.replay.beforeFrame(ww)
          } catch (Pw) {
            this.deps.reportFault("replayFrame", Pw)
          }
        })), (0, Wu.u)(((ww, Pw) => {
          try {
            this.recorder.afterFrame(), Pw && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Uw) {
            this.deps.reportFault("recorderFrame", Uw)
          }
          try {
            Qw.afterFrame(ww)
          } catch (Uw) {
            this.deps.reportFault("replayRuntime", Uw)
          }
        })), TL(Qw), () => {
          this.recordedOptions.stop()
        }, cL(Qw.recorder), (0, ep.i)((ww => {
          let {
            action: Pw,
            down: Uw
          } = ww;
          var Fw;
          Uw && (null === (Fw = (0, Jj.g)()) || void 0 === Fw || Fw.keyDown(Pw))
        }))];
        const Ew = () => {
          const ww = Qw.currentViewer;
          return !0 === (null === ww || void 0 === ww ? void 0 : ww.isOpen) ? ww : null
        };
        (0, Oj.c)({
          open: (ww, Pw) => this.open(ww, Pw),
          replayKey: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = Ew()) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== ww ? ww : null
          },
          maxBytes: rL,
          saveRefusal: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = Ew()) || void 0 === Pw ? void 0 : Pw.saveRefusal) && void 0 !== ww ? ww : null
          },
          encode: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = Ew()) || void 0 === Pw ? void 0 : Pw.save()) && void 0 !== ww ? ww : Promise.resolve(null)
          },
          fileHandle: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = Qw.currentViewer) || void 0 === Pw ? void 0 : Pw.fileHandle) && void 0 !== ww ? ww : null
          },
          markSaved: (ww, Pw) => {
            var Uw;
            null === (Uw = Qw.currentViewer) || void 0 === Uw || Uw.markSaved(ww, Pw)
          }
        })
      }
      netEvent(ww) {
        if ("connection" === ww.type)
          if (ww.phase === Qw.C.Activated) {
            this.activeConn = ww.conn;
            const Pw = this.deps.sessionInfo(ww.conn);
            null !== Pw && (this.runtime.activated({
              lobbyType: (0, mw.s)(Pw.lobbyName),
              gameNameWithVariation: Pw.gameNameWithVariation,
              lobbyName: Pw.lobbyName
            }), this.recordedOptions.sendAll())
          } else ww.phase !== Qw.C.Left && ww.phase !== Qw.C.Closed || ww.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ww of this.stops) ww();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Jj.m)() === this.runtime && (0, Jj.u)(null), (0, Jj.k)() === this.freecam && (0, Jj.r)(null), (0, Oj.c)(XL), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ww, Pw) {
        const {
          running: Uw
        } = this.deps;
        if (Uw.isStopped) throw new Error(cj.d.coreStopped.text);
        if (ww.byteLength > rL) throw new Error(cj.d.cantOpen.text);
        let Fw;
        try {
          Fw = await async function(ww) {
            const Pw = await ww.loadViewer();
            return Pw.inPlayback || (0, Wu.E)().leaveGame(null), Pw
          }(this.runtime)
        } catch (Dw) {
          throw console.warn(`${yL} the replay viewer didn't load`, Dw), new Error(cj.d.viewerLoadFailed.text)
        }
        if (Uw.isStopped) throw new Error(cj.d.coreStopped.text);
        await Fw.open(ww, Pw)
      }
    }
    var PK = Uw(41175),
      UK = Uw(41250),
      FK = Uw(43931),
      DK = Uw(43996),
      uK = Uw(3395);

    function jK(ww) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const Pw = URL.createObjectURL(new Blob([ww], {
        type: "text/javascript"
      }));
      let Uw;
      try {
        Uw = new Worker(Pw)
      } catch (Fw) {
        throw URL.revokeObjectURL(Pw), Fw
      }
      return {
        worker: Uw,
        stop: () => {
          Uw.terminate(), URL.revokeObjectURL(Pw)
        }
      }
    }
    const pK = new class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jK;
          this.start = ww, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(ww, Pw) {
          return new Promise(((Uw, Fw) => {
            let Dw;
            try {
              var uw;
              Dw = null !== (uw = this.running) && void 0 !== uw ? uw : this.started()
            } catch (ow) {
              return void Fw(ow)
            }
            const jw = this.nextJob++;
            this.jobs.set(jw, {
              resolve: Uw,
              reject: Fw
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const pw = ww.slice();
            Dw.worker.postMessage({
              job: jw,
              png: pw.buffer,
              maxSide: Pw
            }, [pw.buffer])
          }))
        }
        started() {
          const ww = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return ww.worker.onmessage = ww => {
            this.answered(ww.data)
          }, ww.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, ww.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = ww, ww
        }
        answered(ww) {
          const Pw = null !== ww && void 0 !== ww ? ww : {},
            Uw = "number" === typeof Pw.job ? this.jobs.get(Pw.job) : void 0;
          if (void 0 === Uw) return;
          this.jobs.delete(Pw.job);
          const {
            width: Fw,
            height: Dw,
            texels: uw
          } = Pw;
          "number" === typeof Fw && "number" === typeof Dw && uw instanceof Uint8Array && uw.length === Fw * Dw && Fw > 0 ? Uw.resolve({
            texels: uw,
            width: Fw,
            height: Dw
          }) : Uw.reject(new Error("string" === typeof Pw.error ? Pw.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(ww) {
          const Pw = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Uw = [...this.jobs.values()];
          this.jobs.clear();
          for (const Fw of Uw) Fw.reject(null !== ww && void 0 !== ww ? ww : new Error("the R8 texels worker stopped"));
          null === Pw || void 0 === Pw || Pw.stop()
        }
      },
      oK = {
        takes: FK.A,
        decode: (ww, Pw) => pK.decode(ww, Pw),
        register: ww => {
          let {
            texels: Pw,
            width: Uw,
            height: Fw
          } = ww;
          return (0, FK.s)(Pw, Uw, Fw)
        }
      },
      LK = new Set;

    function KK(ww, Pw) {
      const Uw = Pw instanceof Error ? Pw.message : String(Pw);
      !LK.has(Uw) && LK.size < 4 && (LK.add(Uw), console.warn(`skyTexels: ${ww} didn't decode to R8 texels; the stars load as bitmaps`, Pw))
    }
    const tK = [1e3, 3e3, 9e3],
      eK = 1024;
    class QK {
      constructor(ww) {
        this.host = ww, this.sets = new Map, this.table = [], this.generation = 0, this.oQ = !1
      }
      onEvent(ww) {
        const Pw = function(ww) {
          if (ww.byteLength !== Qw.nd) return null;
          const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
          return {
            want: Pw.getUint16(0, !0),
            release: Pw.getUint16(2, !0)
          }
        }(ww);
        Pw && !this.oQ && (Pw.release !== Qw.qd && this.release(Pw.release), Pw.want !== Qw.qd && this.want(Pw.want))
      }
      reset(ww) {
        if (!this.oQ) {
          for (const [ww, Pw] of this.sets) "ready" === Pw.state && this.releaseAll(Pw.distinct), this.sets.delete(ww);
          this.table = ww, this.generation++
        }
      }
      dispose() {
        if (this.oQ) return;
        this.oQ = !0, this.generation++, this.table = [];
        const ww = [...this.sets.values()];
        this.sets.clear();
        let Pw = null;
        for (const Fw of ww)
          for (const ww of "ready" === Fw.state ? Fw.distinct : []) try {
            this.host.A_(ww)
          } catch (Uw) {
            Pw ??= {
              error: Uw
            }
          }
        if (Pw) throw Pw.error
      }
      isReady(ww) {
        var Pw;
        return "ready" === (null === (Pw = this.sets.get(ww)) || void 0 === Pw ? void 0 : Pw.state)
      }
      want(ww) {
        const Pw = this.sets.get(ww);
        if ("loading" === (null === Pw || void 0 === Pw ? void 0 : Pw.state)) return Pw.wanted = !0, void this.capAnswer(ww, Pw);
        if ("ready" === (null === Pw || void 0 === Pw ? void 0 : Pw.state)) return void this.host.sendReady(EK(ww, Pw.images, Pw.size));
        const Uw = this.table[ww];
        if (!Uw || 1 !== Uw.urls.length && Uw.urls.length !== ou.rc.CubeFaces) return this.host.sendReady(ZK(ww)), void this.host.onLoadFailed(ww, "", new Error(`no image set ${ww}`));
        const Fw = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ww, Fw), this.load(ww, Uw, Fw, this.generation, 0), this.capAnswer(ww, Fw)
      }
      capAnswer(ww, Pw) {
        this.host.wait(4e3, (() => {
          this.sets.get(ww) === Pw && Pw.wanted && this.host.sendReady(ZK(ww))
        }))
      }
      load(ww, Pw, Uw, Fw, Dw) {
        const uw = [...new Set(Pw.urls)];
        Promise.allSettled(uw.map((ww => this.host.loadImage(ww, Pw)))).then((jw => {
          const pw = jw.flatMap((ww => "fulfilled" === ww.status ? [ww.value] : [])),
            ow = Fw === this.generation && this.sets.get(ww) === Uw,
            Lw = jw.findIndex((ww => "rejected" === ww.status));
          if (!ow || !Uw.wanted) return this.oQ ? void this.releaseAfterDispose(pw.map(hK)) : (this.releaseAll(pw.map(hK)), void(ow && this.sets.delete(ww)));
          Lw < 0 ? this.loaded(ww, Pw, uw, pw) : (this.releaseAll(pw.map(hK)), this.host.sendReady(ZK(ww)), Dw < tK.length ? this.host.wait(tK[Dw], (() => {
            Fw === this.generation && this.sets.get(ww) === Uw && (Uw.wanted ? this.load(ww, Pw, Uw, Fw, Dw + 1) : this.sets.delete(ww))
          })) : (this.sets.delete(ww), this.host.onLoadFailed(ww, uw[Lw], jw[Lw].reason)))
        }))
      }
      loaded(ww, Pw, Uw, Fw) {
        const [Dw] = Fw, uw = [Dw.width, Dw.height], jw = Fw.every((ww => ww.width === uw[0] && ww.height === uw[1])), pw = Pw.urls.length === ou.rc.CubeFaces;
        if (!jw || uw[0] <= 0 || uw[1] <= 0 || uw[0] > 65535 || uw[1] > 65535 || pw && uw[0] !== uw[1]) {
          this.releaseAll(Fw.map(hK)), this.sets.delete(ww), this.host.sendReady(ZK(ww));
          const Uw = Fw.map((ww => `${ww.width}x${ww.height}`));
          return void this.host.onLoadFailed(ww, Pw.urls[0], new Error(`set ${ww}'s images can't make its texture: ${Uw.join(", ")}`))
        }
        const ow = Pw.urls.map((ww => Fw[Uw.indexOf(ww)].id)),
          Lw = Fw.map(hK);
        this.sets.set(ww, {
          state: "ready",
          images: ow,
          distinct: Lw,
          size: uw
        }), this.host.sendReady(EK(ww, ow, uw))
      }
      release(ww) {
        const Pw = this.sets.get(ww);
        "loading" === (null === Pw || void 0 === Pw ? void 0 : Pw.state) ? Pw.wanted = !1: "ready" === (null === Pw || void 0 === Pw ? void 0 : Pw.state) && (this.releaseAll(Pw.distinct), this.sets.delete(ww))
      }
      releaseAll(ww) {
        for (const Pw of ww) this.host.A_(Pw)
      }
      releaseAfterDispose(ww) {
        for (const Pw of ww) try {
          this.host.A_(Pw)
        } catch {}
      }
    }

    function hK(ww) {
      return ww.id
    }

    function EK(ww, Pw, Uw) {
      const Fw = new Uint8Array(ou.rc.SkyImagesReadyBytes),
        Dw = new DataView(Fw.buffer);
      return Dw.setUint16(0, ww, !0), Dw.setUint16(2, Pw.length, !0), Dw.setUint16(4, Uw[0], !0), Dw.setUint16(6, Uw[1], !0), Pw.slice(0, ou.rc.CubeFaces).forEach(((ww, Pw) => {
        Dw.setUint32(8 + 4 * Pw, ww, !0)
      })), Fw
    }

    function ZK(ww) {
      const Pw = new Uint8Array(ou.rc.SkyImagesReadyBytes),
        Uw = new DataView(Pw.buffer);
      return Uw.setUint16(0, ww, !0), Uw.setUint16(2, ou.rc.Failed, !0), Pw
    }
    let gK = Promise.resolve();
    async function WK(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oK;
      const {
        orientation: Fw
      } = Pw;
      let Dw;
      try {
        Dw = await (0, uK.z)(ww)
      } catch (pw) {
        throw new FK.e("fetch", ww, {
          cause: pw
        })
      }
      if (!0 === Pw.r8 && "none" === Fw && Uw.takes()) {
        const Pw = await async function(ww, Pw, Uw, Fw) {
          let Dw;
          try {
            Dw = await Fw.decode(ww, Uw)
          } catch (jw) {
            return KK(Pw, jw), null
          }
          const uw = Fw.register(Dw);
          return null === uw ? (KK(Pw, new Error("the renderer no longer takes R8 texels")), null) : {
            id: uw,
            width: Dw.width,
            height: Dw.height
          }
        }(Dw, ww, 1024, Uw);
        if (null !== Pw) return Pw
      }
      const uw = gK.then((() => async function(ww, Pw) {
        const Uw = new Blob([ww.slice()]);
        let Fw = await createImageBitmap(Uw, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Pw
        });
        const Dw = eK / Math.max(Fw.width, Fw.height);
        if (Dw < 1) {
          const ww = Fw;
          try {
            Fw = await createImageBitmap(ww, {
              resizeWidth: Math.max(1, Math.round(ww.width * Dw)),
              resizeHeight: Math.max(1, Math.round(ww.height * Dw)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ww.close()
          }
        }
        return Fw
      }(Dw, Fw)));
      let jw;
      gK = uw.catch((() => {}));
      try {
        jw = await uw
      } catch (pw) {
        throw new FK.e("decode", ww, {
          cause: pw
        })
      }
      return {
        id: (0, FK.q)(jw),
        width: jw.width,
        height: jw.height
      }
    }
    var nK = Uw(3040),
      sK = Uw(37938),
      aK = (Uw(1004), Uw(5836));
    const AK = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function lK(ww) {
      return ww.map((ww => ww.replace(AK, "/textures/skyBoxes/$1/1024/$2")))
    }
    const dK = nK.d.length,
      HK = new Set([...nK.d, "earth"]);

    function qK(ww) {
      const Pw = [],
        Uw = [],
        Fw = (ww, Fw) => {
          if ("custom" === Fw.type) {
            Uw.push({
              id: ww,
              kind: ou.rc.KindCustom,
              set: Pw.length,
              earth: null
            });
            const Dw = [Fw.px, Fw.py, Fw.pz, Fw.nx, Fw.ny, Fw.nz];
            Pw.push({
              urls: lK(Dw),
              orientation: "none"
            })
          } else Uw.push({
            id: ww,
            kind: ou.rc.KindEarth,
            set: 0,
            earth: Fw
          })
        };
      nK.d.forEach(((Pw, Uw) => {
        var Dw;
        Fw(Uw, null !== (Dw = MK(ww[Pw])) && void 0 !== Dw ? Dw : sK.p[Pw])
      }));
      const Dw = MK(ww.earth);
      "earth" === (null === Dw || void 0 === Dw ? void 0 : Dw.type) && Fw(dK, Dw);
      const uw = new TextEncoder,
        jw = [],
        pw = [];
      for (const [Qw, hw] of Object.entries(ww)) {
        const ww = HK.has(Qw) ? null : MK(hw);
        if (null === ww) continue;
        const Pw = uw.encode(Qw);
        Pw.length > 255 ? pw.push(`Ignoring texture pack skybox ${Qw}, whose name is over 255 bytes`) : jw.length === ou.rc.MaxAdded ? pw.push(`Ignoring texture pack skybox ${Qw}, past the ${ou.rc.MaxAdded} skies a pack can add`) : (jw.push(Pw), Fw(ou.rc.AddedId, ww))
      }
      const ow = Pw.length;
      Pw.push({
        urls: sK.h.map((ww => sK.k + ww)),
        orientation: "none",
        r8: !0
      }), Pw.push({
        urls: [sK.o],
        orientation: "flipY"
      }), Pw.push({
        urls: [sK.d],
        orientation: "flipY"
      });
      const Lw = ou.rc.SkyTableHeaderBytes + Uw.length * ou.rc.SkyTableEntryBytes,
        Kw = new Uint8Array(Lw + jw.reduce(((ww, Pw) => ww + 1 + Pw.length), 0)),
        tw = new DataView(Kw.buffer);
      tw.setUint16(0, ow, !0), tw.setUint16(2, ow + 1, !0), tw.setUint16(4, ow + 2, !0), tw.setUint16(6, Uw.length, !0), Uw.forEach(((ww, Pw) => {
        const Uw = ou.rc.SkyTableHeaderBytes + Pw * ou.rc.SkyTableEntryBytes;
        tw.setUint16(Uw, ww.id, !0), tw.setUint8(Uw + 2, ww.kind);
        const Fw = Uw + 4;
        ww.earth ? function(ww, Pw, Uw) {
          const Fw = ww;
          let Dw = 0,
            uw = 0;
          for (const [jw, pw] of mK) {
            const ww = Fw[jw];
            "number" === typeof ww && Number.isFinite(ww) && (Pw.setFloat32(Uw + 4 * pw, ww, !0), Dw |= 1 << pw)
          }
          for (const [jw, pw, ow] of fK) {
            const ww = Fw[jw];
            Array.isArray(ww) && 3 === ww.length && ww.every((ww => "number" === typeof ww && Number.isFinite(ww))) && (ww.forEach(((ww, Fw) => {
              Pw.setFloat32(Uw + ow + 4 * Fw, ww, !0)
            })), Dw |= pw)
          }
          BK.forEach(((ww, uw) => {
            let [jw, pw] = ww;
            const ow = Fw[jw];
            "number" === typeof ow && Number.isFinite(ow) && (Pw.setFloat32(Uw + ou.v.CameraOffsetAt + 4 * uw, ow, !0), Dw |= pw)
          }));
          for (const [jw, pw] of zK) {
            const ww = Fw[jw];
            null !== ww && void 0 !== ww && (Dw |= pw, ww && (uw |= pw >>> 14))
          }
          Pw.setUint32(Uw + ou.v.PresentAt, Dw, !0), Pw.setUint8(Uw + ou.v.FlagsAt, uw)
        }(ww.earth, tw, Fw) : tw.setUint16(Fw, ww.set, !0)
      }));
      let ew = Lw;
      for (const Qw of jw) Kw[ew] = Qw.length, Kw.set(Qw, ew + 1), ew += 1 + Qw.length;
      return {
        payload: Kw,
        sets: Pw,
        leftOut: pw
      }
    }

    function MK(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const Pw = ww;
      if ("earth" === Pw.type) return ww;
      return "custom" === Pw.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ww => {
        const Uw = Pw[ww];
        return "string" === typeof Uw && Uw.length > 0
      })) ? ww : null
    }
    const mK = [
        ["inclination", ou.v.Inclination],
        ["turbidity", ou.v.Turbidity],
        ["luminance", ou.v.Luminance],
        ["rayleigh", ou.v.Rayleigh],
        ["mieCoefficient", ou.v.MieCoefficient],
        ["mieDirectionalG", ou.v.MieDirectionalG],
        ["distance", ou.v.Distance],
        ["azimuth", ou.v.Azimuth]
      ],
      fK = [
        ["sunPosition", ou.v.SunPosition, ou.v.SunPositionAt],
        ["up", ou.v.Up, ou.v.UpAt],
        ["vertexTint", ou.v.VertexTint, ou.v.VertexTintAt]
      ],
      BK = [
        ["xCameraOffset", ou.v.CameraOffsetX],
        ["yCameraOffset", ou.v.CameraOffsetY],
        ["zCameraOffset", ou.v.CameraOffsetZ]
      ],
      zK = [
        ["useSunPosition", ou.v.UseSunPosition],
        ["dithering", ou.v.Dithering],
        ["infiniteDistance", ou.v.InfiniteDistance]
      ];

    function YK(ww, Pw, Uw) {
      const Fw = new iK({
        writeCmd: ww,
        warn: Pw,
        followPack: SK(Uw, Pw)
      });
      return Fw.start(), Fw
    }

    function SK(ww, Pw) {
      return Uw => {
        let Fw = () => {};
        const Dw = ww((ww => {
          Fw(), Fw = () => {}, null !== ww ? Fw = ww.subscribe((ww => {
            Uw(function(ww, Pw, Uw) {
              if ("object" !== typeof ww || null === ww) return null;
              const Fw = ww.skyBoxes;
              if ("object" !== typeof Fw || null === Fw) return null;
              if ("player" === Pw) return Fw;
              return Object.fromEntries(Object.entries(Fw).filter((ww => {
                let [Pw, Fw] = ww;
                return !! function(ww) {
                  if ("object" !== typeof ww || null === ww) return !1;
                  return "earth" === ww.type || Object.entries(ww).every((ww => {
                    let [Pw, Uw] = ww;
                    return "type" === Pw || ("" === (Fw = Uw) || null !== function(ww) {
                      var Pw, Uw, Fw;
                      return "string" !== typeof ww ? null : null !== (Pw = null === (Uw = kK.exec(ww)) || void 0 === Uw || null === (Fw = Uw.groups) || void 0 === Fw ? void 0 : Fw.base64) && void 0 !== Pw ? Pw : null
                    }(Fw));
                    var Fw
                  }))
                }(Fw) || (Uw(`Ignoring texture pack skybox ${Pw}, whose faces are not all data URLs`, null), !1)
              })))
            }(ww.pack, null === ww.gameSource ? "player" : "customGame", Pw))
          })) : Uw(null)
        }));
        return () => {
          Dw(), Fw()
        }
      }
    }
    class iK {
      constructor(ww) {
        var Pw, Uw, Fw;
        this.host = ww, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.oQ = !1, this.wait = null !== (Pw = ww.wait) && void 0 !== Pw ? Pw : (ww, Pw) => {
          setTimeout(Pw, ww)
        }, this.loader = new QK({
          loadImage: null !== (Uw = ww.loadImage) && void 0 !== Uw ? Uw : WK,
          A_: null !== (Fw = ww.A_) && void 0 !== Fw ? Fw : FK.w,
          sendReady: ww => {
            this.queue.push({
              kind: ou.rc.SkyImagesReady,
              payload: ww
            })
          },
          onLoadFailed: (Pw, Uw, Fw) => {
            ww.warn(`sky image set ${Pw} (${Uw}) didn't load: the last sky stays`, Fw)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(DK.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ww => {
          this.write(null !== ww && void 0 !== ww ? ww : {})
        }))
      }
      onEvent(ww) {
        this.loader.onEvent(ww)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ww = 0;
        for (; ww < this.queue.length && this.host.writeCmd(this.queue[ww].kind, 0, this.queue[ww].payload);) ww++;
        ww > 0 && this.queue.splice(0, ww)
      }
      dispose() {
        this.oQ = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ww) {
        if (this.oQ) return;
        const Pw = qK(ww);
        if (!(this.written && (Uw = this.written, Fw = Pw, Uw.payload.length === Fw.payload.length && Uw.payload.every(((ww, Pw) => ww === Fw.payload[Pw])) && Uw.sets.length === Fw.sets.length && Uw.sets.every(((ww, Pw) => {
            const Uw = Fw.sets[Pw];
            return ww.orientation === Uw.orientation && ww.urls.length === Uw.urls.length && ww.urls.every(((ww, Pw) => ww === Uw.urls[Pw]))
          }))))) {
          var Uw, Fw;
          for (const ww of Pw.leftOut) this.host.warn(ww, null);
          this.written = Pw, this.loader.reset(Pw.sets), this.queue = this.queue.filter((ww => ww.kind !== ou.rc.SkyImagesReady)), this.queue.push({
            kind: ou.rc.SkyTable,
            payload: Pw.payload
          })
        }
      }
    }
    const kK = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var xK = Uw(3985),
      GK = Uw(3976),
      vK = Uw(866),
      CK = Uw(941),
      yK = Uw(5779),
      RK = Uw(5793),
      OK = Uw(989),
      cK = Uw(997),
      TK = Uw(5834),
      JK = Uw(5854),
      VK = Uw(5877),
      rK = Uw(5979),
      IK = Uw(833),
      XK = Uw(5703),
      NK = Uw(5975),
      bK = Uw(1045),
      wt = Uw(5685),
      Pt = Uw(5872),
      Ut = Uw(41570),
      Ft = Uw(41510),
      Dt = Uw(1790);
    class ut {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, tp.l)(Su.G, (ww => {
          this.onReply((0, Kp.e)(Su.G, ww), performance.now())
        }))
      }
      onFrame(ww, Pw) {
        null === this.id ? this.id = ww : ww !== this.id && (this.id = ww, this.sentMs = document.hidden ? null : Pw)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ww, Pw) {
        ww === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Pw - this.sentMs), (0, Dt.j)(this.roundTripMs, Pw), this.sentMs = null)
      }
      take() {
        const ww = this.roundTripMs;
        return this.roundTripMs = null, ww
      }
      stop() {
        this.stopReplies()
      }
    }
    class jt {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ww, Pw, Uw, Fw) {
        const Dw = ww - this.sampled >>> 0,
          uw = Pw - this.timed >>> 0,
          jw = Uw - this.frameUs >>> 0,
          pw = this.primed;
        return this.sampled = ww, this.timed = Pw, this.frameUs = Uw, this.primed = !0, !(!pw || Dw > 64 || uw > 64) && (Fw && jw <= 1e6 * uw && (this.windowTimed += uw, this.windowUs += jw), Fw && Dw > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ww = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ww,
          submitToDoneMs: null
        }
      }
    }
    const pt = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class ot {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ww, Pw) {
        const Uw = Math.min(4096, this.count + Pw);
        this.samples.fill(ww, this.count, Uw), this.count = Uw
      }
      clear() {
        this.count = 0
      }
      take() {
        const ww = this.count;
        if (this.count = 0, ww < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const Pw = this.samples.subarray(0, ww).sort(),
          Uw = Uw => Pw[Math.min(ww - 1, Math.floor(Uw * ww))];
        return {
          lagP50Ms: Uw(.5),
          lagP90Ms: Uw(.9)
        }
      }
    }
    class Lt {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ww) {
        "held" === ww ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ww = this.held + this.drawn,
          Pw = ww >= 60 ? this.held / ww : null;
        return this.clear(), Pw
      }
    }
    class Kt {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new ot, this.frames = new Lt
      }
      onFrame(ww, Pw, Uw) {
        const Fw = ww.headerWord(ou.J.Pacing),
          Dw = ww.headerWord(ou.J.PacingLagUs),
          uw = (Fw >>> ou.hb.LagsShift) - (this.word >>> ou.hb.LagsShift) & ou.hb.CountMask,
          jw = uw > 0 ? (Dw - this.lagUs >>> 0) / uw / 1e3 : 0,
          pw = this.primed && uw <= 64 && jw <= 6e4;
        this.word = Fw, this.lagUs = Dw, this.primed = !0, Pw && this.atDefault() && (pw && uw > 0 && this.lags.add(jw, uw), "paced" === Uw ? this.frames.add("held") : "drawn" === Uw && this.frames.add("drawn"))
      }
      onPeekHeld(ww) {
        ww && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & ou.hb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ww) {
        return ww ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), pt)
      }
    }
    var tt = Uw(5818),
      et = Uw(5775),
      Qt = Uw(1647),
      ht = Uw(2162),
      Et = Uw(7767),
      Zt = Uw(44053);
    const gt = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Wt {
      constructor(ww) {
        this.deps = ww, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = ww.startedHiddenAtMs, this.hiddenFromStart = ww.startedHiddenAtMs >= 0
      }
      visibilityChanged(ww, Pw) {
        if (ww) return this.end(Pw, !0), this.hiddenAtMs = Pw, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Uw = Pw - this.hiddenAtMs,
          Fw = this.hiddenFromStart,
          Dw = Fw ? Zt.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(Pw);
        const uw = this.deps.menuOpen(),
          jw = uw && !this.menuSeen;
        this.menuSeen ||= uw, !this.deps.sampled || Uw < 1e3 || this.sent >= 5 || (this.show = {
          showMs: Pw,
          hiddenMs: Uw,
          showIndex: this.shows,
          hideCause: Dw,
          startedHidden: Fw,
          menuOpen: uw,
          firstMenuShow: jw,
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
      animationFrame(ww) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const Pw = this.show;
        if (null !== Pw) {
          if (Pw.firstRafMs < 0) Pw.firstRafMs = ww;
          else {
            const Uw = ww - Pw.lastRafMs;
            Pw.firstGapMs < 0 && (Pw.firstGapMs = Uw), Pw.longestGapMs = Math.max(Pw.longestGapMs, Uw)
          }
          Pw.lastRafMs = ww, ww - Pw.showMs >= 2e3 && this.end(ww, !1)
        }
      }
      frameRan(ww, Pw) {
        const Uw = this.show;
        null !== Uw && ("skipped" === Pw ? Uw.frameSkipped = !0 : (0, Et.e)(Pw) && Uw.coreRenderUs < 0 && (Uw.coreRenderUs = ww.headerWord(ou.J.RenderUs)))
      }
      stop() {
        var ww, Pw;
        null === (ww = this.show) || void 0 === ww || null === (Pw = ww.longFrames) || void 0 === Pw || Pw.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(ww, Pw) {
        const Uw = this.show;
        if (null === Uw) return;
        this.show = null, this.sent++;
        const Fw = {
          hidden_ms: Math.round(Uw.hiddenMs),
          window_ms: Math.round(ww - Uw.showMs),
          show_index: Uw.showIndex
        };
        Number.isNaN(Uw.hideCause.blurToHideMs) || (Fw.blur_to_hide_ms = Math.round(Uw.hideCause.blurToHideMs)), Number.isNaN(Uw.hideCause.lockLossToHideMs) || (Fw.lock_loss_to_hide_ms = Math.round(Uw.hideCause.lockLossToHideMs)), Uw.firstRafMs >= 0 && (Fw.show_to_first_raf_ms = Math.round(Math.max(0, Uw.firstRafMs - Uw.showMs))), Uw.firstGapMs >= 0 && (Fw.first_gap_ms = Math.round(Uw.firstGapMs), Fw.longest_gap_2s_ms = Math.round(Uw.longestGapMs)), null !== Uw.longFrames && (Fw.loaf_blocking_2s_ms = Math.round(Uw.longFrames.blockingBetween(Uw.showMs, Math.min(ww, Uw.showMs + 2e3))), Uw.longFrames.stop()), Uw.coreRenderUs >= 0 && (Fw.core_render_us = Uw.coreRenderUs), this.deps.send({
          values: Fw,
          context: {
            client: "wasm",
            renderer: gt[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Uw.lossesAtShow),
            frame_skipped: String(Uw.frameSkipped),
            menu_open_at_show: String(Uw.menuOpen),
            first_menu_show_this_page: String(Uw.firstMenuShow),
            in_game: String(Uw.inGame),
            rehid: String(Pw),
            started_hidden: String(Uw.startedHidden),
            hide_reason: Uw.hideCause.reason
          }
        })
      }
    }

    function nt() {
      var ww, Pw;
      if ("undefined" === typeof PerformanceObserver || null === (ww = null === (Pw = PerformanceObserver.supportedEntryTypes) || void 0 === Pw ? void 0 : Pw.includes("long-animation-frame")) || void 0 === ww || !ww) return null;
      const Uw = [],
        Fw = ww => {
          Uw.push(...ww)
        },
        Dw = new PerformanceObserver((ww => {
          Fw(ww.getEntries())
        }));
      return Dw.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(ww, Pw) {
          Fw(Dw.takeRecords());
          let uw = 0;
          for (const Fw of Uw) Fw.startTime + Fw.duration > ww && Fw.startTime < Pw && (uw += Fw.blockingDuration);
          return uw
        },
        stop() {
          Dw.disconnect()
        }
      }
    }
    var st = Uw(38517),
      At = Uw(43851),
      lt = Uw(38512),
      dt = Uw(5799),
      Ht = Uw(5841);
    const qt = {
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

    function Mt(ww) {
      return new mt(ww)
    }
    class mt {
      constructor(ww) {
        this.shell = ww, this.tracker = new RK.b, this.gpu = new jt, this.pacing = new Kt, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new ut, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new tt.d(this.tracker, ((ww, Pw, Uw, Fw) => {
          this.shell.mainStalled(ww, Pw, Uw, Fw)
        }), (ww => this.shell.Ix(ww))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = ww => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, ww.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(ww) {
          const Pw = Qt.thisPageLoadSampled;
          let Uw = 0;
          Pw && "webgpu" !== ww.backend && ww.canvas.addEventListener("webglcontextlost", (() => {
            Uw++
          }));
          const Fw = new Zt.d,
            Dw = new Wt({
              sampled: Pw,
              backend: ww.backend,
              menuOpen: ht.q,
              inGame: () => ww.inGame(),
              renderLosses: () => Uw + bK.N.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: nt,
              hideCauses: Fw,
              send: ww => {
                let {
                  values: Pw,
                  context: Uw
                } = ww;
                (0, Qt.logClientMeasurement)("tab_show_frames", Pw, Uw)
              }
            });
          return Pw && Fw.listen(), Dw
        }(ww), (0, st.d)(ww.backend, ww.canvas, ww.adapterVendor), this.tracker.start((() => !ww.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, dt.e)("wasm", (() => {
          const {
            n: Pw,
            sampleCount: Uw
          } = (0, At.e)();
          return `${ww.backend}, quality steps aim at up to ${Ht.b.target.maxFps} fps, pixel n ${Pw}, msaa ${Uw}`
        }), (Pw => {
          Pw.setLoadCounts(ww.readLoadCounts), this.frameDebug = Pw
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(ww) {
        var Pw;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(ww), this.tracker.onAnimationFrame(ww), null === (Pw = this.frameDebug) || void 0 === Pw || Pw.animationFrame()
      }
      sendsWent(ww, Pw, Uw) {
        this.ping.onFrame(ww.headerWord(ou.J.PingSent), Pw), this.sendsStartMs = Pw, this.sendsEndMs = Uw
      }
      frameRan(ww, Pw, Uw, Fw) {
        var Dw;
        this.ping.onFrame(ww.headerWord(ou.J.PingSent), Uw);
        const uw = this.tracker;
        this.pacing.onFrame(ww, uw.isSampling(), Fw);
        const jw = ww.headerWord(ou.J.TickUs) / 1e3 + (0, Wu.G)();
        var pw;
        (uw.uH(jw), this.showFrames.frameRan(ww, Fw), null === (Dw = this.frameDebug) || void 0 === Dw || Dw.wasmFrame(ww, Pw, Uw, Fw, uw.isSampling(), jw), null !== this.game) && (null === (pw = this.frameDebug) || void 0 === pw || pw.inGame());
        const ow = this.sendsStartMs >= Pw ? this.sendsEndMs - this.sendsStartMs : 0,
          Lw = Math.max(0, Uw - Pw - jw - ow);
        if ("drawn" !== Fw) return void("paced" === Fw ? (this.pacedCpuMs += Lw, this.mainStall.paced()) : "skipped" === Fw && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Pw), uw.onFrameStart(Pw);
        this.gpu.onFrame(ww.headerWord(ou.J.GpuSampled), ww.headerWord(ou.J.GpuTimed), ww.headerWord(ou.J.GpuFrameUs), uw.isSampling()) && uw.onGpuSampleStarted(), uw.onFrameCpu(Lw + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Pw)
      }
      framePaced() {
        var ww;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ww = this.frameDebug) || void 0 === ww || ww.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ww = this.shell.joinedGame();
        if (ww !== this.game) {
          const Uw = null === this.game;
          var Pw;
          if (this.game = ww, null !== ww) null === (Pw = this.frameDebug) || void 0 === Pw || Pw.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Uw ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ww
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(ww) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ww
        }
        this.fpsFrames++;
        const Pw = ww - this.fpsSpanStartMs;
        if (!(Pw < VK.d)) {
          if (!document.hidden) {
            const Uw = 1e3 * this.fpsFrames / Pw;
            this.firstSpanFps ??= Uw, this.initialFps = this.firstSpanFps, this.fpsOverTime = Uw, (0, Dt.f)(Uw, ww)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ww
        }
      }
      flush() {
        const ww = this.followGame(),
          {
            cpuFrameMs: Pw,
            refreshHz: Uw,
            cpuBottleneck: Fw,
            frameIntervalCv: Dw,
            ...uw
          } = this.tracker.snapshotAndReset(),
          jw = this.shell.inGame(),
          pw = jw && this.inGameAtLastFlush,
          ow = pw ? uw : (0, yK.f)(uw),
          Lw = this.pacing.snapshotAndReset(pw),
          Kw = (0, et.k)();
        this.inGameAtLastFlush = jw, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const tw = this.shell.shaderPackSpotFrames(),
          ew = this.spotFramesAtLastFlush,
          hw = null !== tw && null !== ew && tw !== ew && tw > 0;
        if (this.spotFramesAtLastFlush = tw, !ww || !this.shell.canSend()) return;
        const Zw = performance.now(),
          gw = (0, JK.x)((0, JK.t)(Zw), this.unsentPage),
          Ww = function(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
            var ow, Lw, Kw, tw, ew;
            let Qw = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              hw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : et.g;
            const Ew = {},
              {
                canvas: Zw
              } = ww,
              gw = (0, TK.f)({
                refreshHz: Pw.refreshHz,
                msaa: ww.msaa(),
                autoMsaaOff: (0, lt.e)()
              });
            for (const Ww of (0, GK.g)()) {
              const nw = Ww.name;
              let sw;
              if ((0, vK.mb)(nw)) sw = (0, JK.e)(nw);
              else if ((0, JK.i)(nw)) sw = pw[nw];
              else if ((0, TK.g)(nw)) sw = gw[nw];
              else switch (nw) {
                case "fps":
                  sw = Fw;
                  break;
                case "Rp":
                  sw = Dw;
                  break;
                case "Vp":
                  sw = (0, aK.t)((0, At.e)().n);
                  break;
                case "rp":
                  sw = Math.max(Zw.width, Zw.height);
                  break;
                case "Ip":
                  sw = Math.min(Zw.width, Zw.height);
                  break;
                case "Xp":
                  sw = navigator.hardwareConcurrency || null;
                  break;
                case "Np":
                  sw = (0, gp.getWebGpuSupported)();
                  break;
                case "bp":
                  sw = null === ww.fallbackReason ? null : qt[ww.fallbackReason];
                  break;
                case "wo":
                  sw = Pw.cpuFrameMs;
                  break;
                case "Po":
                  sw = Pw.refreshHz;
                  break;
                case "Uo":
                  sw = Pw.cpuBottleneck;
                  break;
                case "Fo":
                  sw = Pw.frameIntervalCv;
                  break;
                case "uo":
                  sw = Pw.frameMs;
                  break;
                case "jo":
                  sw = Pw.tickMs;
                  break;
                case "ho":
                  sw = Pw.mainBusyShare;
                  break;
                case "Eo":
                  sw = Pw.mainProbeDelayMs;
                  break;
                case "po":
                  sw = Pw.longAnimationFramesPerMin;
                  break;
                case "oo":
                  sw = Pw.longAnimationFrameTimeShare;
                  break;
                case "Ko":
                  sw = Pw.longAnimationFrameScriptShare;
                  break;
                case "eo":
                  sw = Pw.framesOver50msPerMin;
                  break;
                case "Qo":
                  sw = Pw.framesOver100msPerMin;
                  break;
                case "Zo":
                  sw = Pw.gpuPassMs;
                  break;
                case "Wo":
                  sw = Pw.gpuSubmitToDoneMs;
                  break;
                case "ao":
                  sw = Uw.lagP50Ms;
                  break;
                case "Ao":
                  sw = Uw.lagP90Ms;
                  break;
                case "Ho":
                  sw = Uw.heldShare;
                  break;
                case "Co":
                  sw = (0, xK.l)(uw);
                  break;
                case "Jp":
                  sw = jw;
                  break;
                case "qo":
                case "Mo":
                case "mo":
                case "fo":
                case "Bo":
                case "zo":
                case "Yo":
                case "ko":
                case "xo":
                case "Go":
                case "vo":
                case "yo":
                case "Ro":
                case "Oo":
                case "co":
                  sw = null;
                  break;
                case "Jo":
                  sw = hw.wearers;
                  break;
                case "eL":
                  sw = (0, gp.getPlatformType)();
                  break;
                case "QL":
                  sw = (0, gp.getGpuVendor)();
                  break;
                case "hL":
                  sw = Ut.c[ww.backend];
                  break;
                case "EL":
                  sw = (0, IK.d)();
                  break;
                case "ZL":
                  sw = (0, gp.getOperatingSystem)();
                  break;
                case "gL":
                  sw = (0, gp.getTrafficSource)();
                  break;
                case "WL":
                  sw = null !== (ow = XU.d.get("gameEntrySource")) && void 0 !== ow ? ow : CK.h;
                  break;
                case "nL":
                  sw = null !== (Lw = Pw.frameLimiter) && void 0 !== Lw ? Lw : CK.h;
                  break;
                case "sL":
                  sw = (0, OK.i)();
                  break;
                case "aL":
                  sw = null !== (Kw = (0, cK.d)()) && void 0 !== Kw ? Kw : CK.h;
                  break;
                case "AL":
                  sw = (0, OK.d)(Zw.width, Zw.height);
                  break;
                case "lL":
                  sw = (0, GK.h)(-(new Date).getTimezoneOffset());
                  break;
                case "zL":
                  sw = null !== (tw = ww.fallbackReason) && void 0 !== tw ? tw : CK.h;
                  break;
                case "kL":
                  sw = "ready";
                  break;
                case "xL":
                  sw = (0, gp.getSoftwareRenderer)();
                  break;
                case "HL":
                  sw = (0, XK.b)();
                  break;
                case "qL":
                  sw = (0, NK.g)().replayState;
                  break;
                case "ML":
                  sw = (0, NK.g)().replaySelection;
                  break;
                case "mL":
                  sw = null !== ww.shaderPackReach() ? "true" : "false";
                  break;
                case "fL":
                  sw = wt.shaderPackPage.presetLabel(null !== ww.shaderPackReach());
                  break;
                case "BL": {
                  const Pw = ww.shaderPackImpl();
                  sw = null === Pw ? "none" : (0, Ft.g)(Pw, Qw);
                  break
                }
                case "GL":
                  sw = null !== (ew = ww.shaderPackReach()) && void 0 !== ew && ew.sceneDepth ? "true" : "false";
                  break;
                case "vL": {
                  const Pw = ww.shaderPackReach();
                  sw = null !== Pw && void 0 !== Pw && Pw.sunShadow ? "all" : null !== Pw && void 0 !== Pw && Pw.airShadow ? "air" : "none";
                  break
                }
                case "CL":
                  sw = (0, Pt.c)();
                  break;
                case "yL":
                  sw = bK.L;
                  break;
                case "rL":
                  sw = (0, JK.m)();
                  break;
                case "IL":
                  sw = rK.c;
                  break;
                case "XL":
                  sw = hw.shownBand;
                  break;
                case "NL":
                  sw = hw.nearBand;
                  break;
                case "dL": {
                  const Pw = ww.Lk();
                  sw = null === Pw ? CK.h : String(Pw);
                  break
                }
                case "YL":
                case "iL":
                  sw = CK.h;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${nw}`)
              }
              if (void 0 === sw) throw new Error(`Metric ${nw} has no value`);
              Ew[nw] = sw
            }
            return Ew
          }(this.shell, {
            cpuFrameMs: Pw,
            refreshHz: Uw,
            cpuBottleneck: Fw,
            frameIntervalCv: Dw,
            ...ow
          }, Lw, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), gw, hw, Kw);
        if (nw = this.shell.writeCmd, sw = Qw.md, aw = function(ww) {
            const Pw = (0, aU.c)((0, oD.i)(ww)),
              Uw = new Uint8Array(Ew.Cd.BYTES + Pw.length);
            return new DataView(Uw.buffer).setUint16(0, oD.b.AnalyticsUpdate, !0), Uw.set(Pw, Ew.Cd.BYTES), Uw
          }(Ww), (0, jD.b)(), !nw(Ew.s.Send, sw, aw)) return this.unsentPage = gw, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var nw, sw, aw;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, xK.h), (0, JK.q)(Ww, "wasm", Zw)
      }
    }
    var ft = Uw(63),
      Bt = Uw(1869),
      zt = Uw(1894),
      Yt = Uw(1248),
      St = Uw(868),
      it = Uw(41976),
      kt = Uw(7651);
    const xt = new Set(["forward", "backward", "left", "right"].flatMap((ww => ft.h[ww]))),
      Gt = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class vt {
      constructor(ww) {
        this.deps = ww, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ww, Pw, Uw) {
        const Fw = Ct(ww, Pw);
        !this.reported && null !== Fw && this.deps.inTouchLayout() && (this.held.add(Fw), this.keys.add(`${ww||"none"}/${Pw}`), this.since ??= Uw)
      }
      keyUp(ww, Pw) {
        const Uw = Ct(ww, Pw);
        null !== Uw && this.held.delete(Uw), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ww) {
        if (this.reported || null === this.since) return;
        const Pw = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Pw) return void this.releaseAll();
        if (ww - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Pw)), this.padInHold ||= this.deps.padActive(), ww - this.since < 1500) return;
        const Uw = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Uw || this.stillHolds++, (Uw || this.stillHolds >= 3) && (this.reported = !0, this.deps.Wt({
          moved: Uw,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Uw ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Ct(ww, Pw) {
      if ("" !== ww) return xt.has(ww) ? ww : null;
      const Uw = Pw.toLowerCase();
      return Gt.has(Uw) ? Uw : null
    }

    function yt() {
      const ww = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ww => ww ? [ww.id.slice(0, 60)] : []));
      return ww.length > 0 ? ww.join(" | ") : "none"
    }

    function Rt(ww) {
      const Pw = ww.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Qt.logClientLineFromEveryPage)(Pw, {
        ...(0, Yt.d)(),
        client: "wasm",
        keys: ww.keys.slice(0, 120),
        holds: String(ww.holds),
        max_speed: ww.maxSpeed.toFixed(2),
        active_device: XU.d.get("activeInputDevice"),
        pads: yt().slice(0, 160),
        pad_holds: String(ww.padHolds),
        focused: String(document.hasFocus()),
        site: St.siteUsed,
        mobile: String((0, gp.isMobile)()),
        EL: (0, IK.d)(),
        android: String((0, zt.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, zt.h)(navigator.userAgent))
      })
    }

    function Ot(ww) {
      const Pw = new vt({
        speed: () => function(ww) {
          if (null === ww || void 0 === ww || !ww.isCoreRunning || !ww.localPlayerAlive()) return null;
          const Pw = ww.api.apiView;
          return Math.hypot(Ew.y.localVel(Pw, 0, 0), Ew.y.localVel(Pw, 0, 2))
        }(ww()),
        inTouchLayout: () => XU.d.get("isTouchScreen") && "inGame" === XU.d.get("gameState") && !(0, ht.q)(),
        joystickPushed: it.d,
        padActive: Bt.j,
        Wt: Rt
      });
      let Uw = 0;
      const Fw = () => {
          window.clearInterval(Uw), Uw = 0
        },
        Dw = ww => {
          ww.repeat || (0, kt.c)(ww.target) || (Pw.keyDown(ww.code, ww.key, performance.now()), Pw.timing && 0 === Uw && (Uw = window.setInterval((() => {
            Pw.sample(performance.now()), Pw.done ? pw() : Pw.timing || Fw()
          }), 100)))
        },
        uw = ww => {
          Pw.keyUp(ww.code, ww.key)
        },
        jw = () => {
          Pw.releaseAll()
        };
      window.addEventListener("keydown", Dw, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", uw, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", jw);
      const pw = () => {
        Fw(), window.removeEventListener("keydown", Dw, {
          capture: !0
        }), window.removeEventListener("keyup", uw, {
          capture: !0
        }), window.removeEventListener("blur", jw)
      };
      return pw
    }
    var ct = Uw(45361);

    function Tt(ww, Pw, Uw) {
      const Fw = new Map;
      return function(ww, Pw, Uw) {
        var Fw, Dw, uw, jw, pw, ow, Lw;
        const Kw = (0, ct.d)(ww, Pw, Uw[0], Uw[1], Uw[2]),
          tw = Kw ? null !== (Fw = Kw.textCell) && void 0 !== Fw ? Fw : Kw.rect.anchor : Uw,
          ew = Pw(tw[0], tw[1], tw[2]);
        return {
          pos: [Uw[0], Uw[1], Uw[2]],
          noticeboardSpan: Kw && {
            width: Kw.rect.width,
            height: Kw.rect.height
          },
          text: null !== (Dw = null === ew || void 0 === ew || null === (uw = ew.persisted) || void 0 === uw || null === (jw = uw.shared) || void 0 === jw ? void 0 : jw.text) && void 0 !== Dw ? Dw : "",
          textSize: null !== (pw = null === ew || void 0 === ew || null === (ow = ew.persisted) || void 0 === ow || null === (Lw = ow.shared) || void 0 === Lw ? void 0 : Lw.textSize) && void 0 !== pw ? pw : null
        }
      }(((ww, Uw, Fw) => Pw.Kj(ww, Uw, Fw)), ((Pw, Uw, Dw) => {
        const uw = `${Pw},${Uw},${Dw}`;
        return Fw.has(uw) || Fw.set(uw, (0, IF.d)(ww, Pw, Uw, Dw)), Fw.get(uw)
      }), Uw)
    }

    function Jt(ww) {
      if (ww === qj.b) return 0;
      const Pw = (0, Bj.d)(ww);
      if (void 0 !== Pw && Pw <= gu.MAX_BLOCK_ID) return Pw;
      const Uw = (0, Bj.d)(ww.split("|")[0]);
      if (void 0 !== Uw && Uw <= gu.MAX_BLOCK_ID && (0, gu.rootMetaDescOf)(Uw) === ww) return Uw;
      throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Vt = Uw(43840);

    function rt(ww) {
      const Pw = null !== ww && 0 !== (Ew.y.playerFlags(ww.api.apiView, 0) & Ew.pd.CursorAim);
      Pw !== (0, Vt.n)() && (0, Vt.J)(Pw, null !== ww)
    }

    function It(ww) {
      return (0, Yu.e)(Su.B, ww)
    }
    var Xt = Uw(44067);
    const Nt = new class {
      constructor(ww) {
        this.importGame = ww, this.loads = new Map, this.loaded = new Map
      }
      load(ww) {
        const Pw = (0, uw.Wb)(ww);
        if (!jw.has(Pw)) return Promise.resolve(void 0);
        let Uw = this.loads.get(Pw);
        return Uw || (Uw = this.importGame(Pw).then((ww => {
          const Uw = ww.default;
          if ("function" !== typeof Uw) throw new Error(`${Pw}'s client code has no default-exported factory`);
          return this.loaded.set(Pw, Uw), Uw
        })).catch((ww => {
          throw this.loads.delete(Pw), ww
        })), this.loads.set(Pw, Uw)), Uw
      }
      loadedFactory(ww) {
        const Pw = (0, uw.Wb)(ww);
        if (!jw.has(Pw)) return;
        const Uw = this.loaded.get(Pw);
        if (!Uw) throw new Error(`${Pw}'s client code started before it loaded`);
        return Uw
      }
    }((ww => Uw(55282)(`./${ww}/${ww}Client`)));
    let bt = null,
      we = null;
    async function Pe(ww) {
      bt ??= Promise.all([Uw.e(364), Uw.e(131), Uw.e(37)]).then((() => Uw(66210))).then((ww => {
        we = ww.createDefaultClientPlugins
      }), (ww => {
        throw bt = null, ww
      })), await Promise.all([Nt.load(ww), bt])
    }

    function Ue(ww) {
      ww.load(new JF(hj, new gj))
    }
    let Fe = !1;
    const De = new WeakMap;

    function ue(ww) {
      try {
        ww()
      } catch (Pw) {
        console.error("[bloxd-wasm-client] a session-end step failed", Pw)
      }
    }

    function je(ww, Pw) {
      ! function() {
        var ww, Pw;
        tj.Howler.volume();
        const Uw = tj.Howler;
        null === (ww = Uw._autoResume) || void 0 === ww || ww.call(Uw), null === (Pw = Uw._autoSuspend) || void 0 === Pw || Pw.call(Uw)
      }();
      const Uw = new aw(Pw.core, Pw.memory, Pw.audio);
      let uw;
      try {
        uw = new vj(Uw, Pw.options)
      } catch (ew) {
        return ww.crash(yj.v, ew), null
      }(0, Lw.g)(Cj(Uw, uw));
      const jw = new wK({
        running: ww,
        api: Uw,
        core: Pw.core,
        memory: Pw.memory,
        staleOr: Pw.staleOr,
        reportFault: Pw.reportReplayFault,
        options: Pw.options,
        sessionInfo: Pw.sessionInfo,
        replayShaderPack: Pw.replayShaderPack
      });
      (0, Wu.x)();
      const tw = new wj({
        api: Uw,
        tables: uw,
        sessionInfo: Pw.sessionInfo,
        gameFactory: ww => Nt.loadedFactory(ww),
        defaultPlugins: (ww, Pw, Uw, Fw) => {
          if (null === we) throw new Error("The default plugins started before they loaded");
          return we(ww, Pw, Uw, Fw)
        },
        serverOptions: Pw.options,
        onNetEvent: ww => {
          jw.netEvent(ww), Pw.onNetEvent(ww)
        },
        playSound: (ww, Uw, Fw, Dw, uw, jw, pw) => Pw.audio.playGame(ww, Uw, Fw, Dw, uw, jw, pw),
        preloadSounds: ww => {
          Pw.audio.preload(GF(ww))
        },
        onSessionEnd: () => {
          ue(Dw.l), ue(dj), ue((() => {
            Fw.b.closeDialog()
          })), ue((() => {
            Pw.audio.endSession()
          }))
        },
        beforeWrite: Pw.beforeWrite,
        beforeOp: Pw.beforeOp,
        cameraScreen: lj,
        showCameraFacing: Hj,
        reportCameraFault: Pw.reportCameraFault,
        onEventOverflow: Pw.onEventOverflow,
        screenBandY: ow.m,
        replayEntities: jw.entityHooks,
        hasPackModel: Pw.hasPackModel,
        connectionSuspended: Pw.connectionSuspended
      });
      return tw.attach(ww), De.set(tw, jw), Dj(tw.items, Pw.audio), Pw.audio.preload(GF(Lj)),
        function(ww) {
          ww.setClientFreeCameraGrant("isDev", !1);
          const Pw = Pw => {
            ww.setClientFreeCameraGrant("hasDeveloperRank", Pw.playerHasRank("developer"))
          };
          oe.set(ww, (0, pw.o)("userContextUpdated", Pw))
        }(tw), Fe || (Fe = !0, (0, pw.o)("appManagerUpdated|menuStack", (ww => {
          0 === ww.length && (0, Kw.s)().includes(Kw.f) && (0, Kw.w)(Kw.f)
        }))), tw
    }

    function pe(ww) {
      try {
        ww.closeGame()
      } finally {
        var Pw, Uw;
        null === (Pw = De.get(ww)) || void 0 === Pw || Pw.stop(), De.delete(ww), null === (Uw = oe.get(ww)) || void 0 === Uw || Uw(), oe.delete(ww)
      }
    }
    const oe = new WeakMap
  },
  43851: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Aw,
      e: () => ew,
      h: () => nw,
      k: () => aw,
      n: () => sw,
      q: () => lw
    });
    var Fw = Uw(929),
      Dw = Uw(18),
      uw = Uw(25),
      jw = Uw(5836),
      pw = Uw(1644),
      ow = Uw(38512),
      Lw = Uw(1004),
      Kw = Uw(127),
      tw = Uw(922);

    function ew() {
      var ww;
      const Pw = (0, jw.B)(),
        Uw = function(ww, Pw) {
          return {
            sampleCount: ww.antiAliasing ? 4 : 1,
            n: (0, jw.r)(ww.pixelScale, Pw),
            pixelated: (0, jw.o)(ww.pixelSmoothing)
          }
        }(Dw.d.get("clientEscMenuOptions"), Pw);
      return Uw.sampleCount > 1 && (0, ow.e)() && (Uw.sampleCount = 1), Uw.n = null !== (ww = (0, ow.o)()) && void 0 !== ww ? ww : Uw.n, Fw.k.includes((0, Kw.getSoftwareRenderer)()) && (Uw.sampleCount = 1, Uw.n = Math.max(Uw.n, (0, jw.r)(tw.q.pixelScale, Pw))), Uw
    }
    let Qw = null,
      hw = null;
    const Ew = new Set;
    let Zw = null;

    function gw() {
      for (const ww of Ew) ww()
    }

    function Ww() {
      if (null === Qw) {
        const ww = document.createElement("div");
        ww.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ww.setAttribute("aria-hidden", "true"), document.body.append(ww), hw = ww, Qw = new jw.e(ww, gw)
      }
      return Qw
    }

    function nw(ww) {
      const Pw = (0, jw.k)(),
        [Uw, Fw] = Ww().size(Pw);
      return (0, jw.g)(Uw, Fw, Pw, ww.n)
    }

    function sw(ww) {
      var Pw, Uw, Fw, Dw;
      const uw = (0, jw.k)(),
        [ow, Lw] = Ww().size(uw);
      if (ow <= 0 || Lw <= 0) return null;
      const Kw = (0, jw.g)(ow, Lw, uw, ew().n);
      return (0, jw.f)(ww, Kw), ww.style.left = `${null!==(Pw=null===(Uw=Zw)||void 0===Uw?void 0:Uw.rect.left)&&void 0!==Pw?Pw:0}px`, ww.style.top = `${null!==(Fw=null===(Dw=Zw)||void 0===Dw?void 0:Dw.rect.top)&&void 0!==Fw?Fw:0}px`, (0, pw.qb)(ww.style, Zw), Kw
    }

    function aw(ww) {
      Zw = ww, Ww(), (0, pw.hb)(hw.style, ww, ""), gw()
    }

    function Aw(ww, Pw) {
      ww.style.imageRendering = (0, jw.D)(Pw.pixelated)
    }

    function lw(ww, Pw) {
      const Uw = (0, uw.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Aw(ww, ew()), Pw()
        })),
        Fw = (0, ow.E)(Pw),
        Dw = (0, Lw.r)(Pw);
      return Ww(), Ew.add(Pw), () => {
        Uw(), Fw(), Dw(), Ew.delete(Pw)
      }
    }
  },
  43931: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => qw,
      e: () => Lw,
      f: () => Aw,
      g: () => Kw,
      k: () => fw,
      n: () => Qw,
      q: () => mw,
      s: () => Mw,
      v: () => zw,
      w: () => Yw
    });
    var Fw = Uw(3395),
      Dw = Uw(5790);
    const uw = 8388608,
      jw = 65536;
    const pw = 1e3,
      ow = 3e4;
    class Lw extends Error {
      constructor(ww, Pw, Uw) {
        super(`${"fetch"===ww?"fetching":"decoding"} ${Pw} failed`, Uw), this.stage = ww, this.source = Pw, this.name = "ShellImageError"
      }
    }
    async function Kw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw.z,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return hw(await tw(ww, Pw), "string" === typeof ww ? ww : null, Uw)
    }
    async function tw(ww, Pw) {
      if ("string" !== typeof ww) return ww;
      try {
        return await Pw(ww)
      } catch (Uw) {
        throw new Lw("fetch", ww, {
          cause: Uw
        })
      }
    }
    let ew = null;

    function Qw(ww) {
      ew = ww
    }
    async function hw(ww, Pw, Uw) {
      const Fw = ew,
        Dw = null === Fw ? 0 : performance.now();
      let uw, jw = 0;
      try {
        const Pw = new Blob([ww.slice()], {
            type: "image/png"
          }),
          Dw = createImageBitmap(Pw, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Uw
          });
        jw = null === Fw ? 0 : performance.now(), uw = await Dw
      } catch (pw) {
        throw new Lw("decode", null !== Pw && void 0 !== Pw ? Pw : `${ww.byteLength} bytes`, {
          cause: pw
        })
      }
      if (null !== Fw) try {
        Fw({
          url: Pw,
          bytes: ww.byteLength,
          width: uw.width,
          height: uw.height,
          startMs: Dw,
          returnedMs: jw,
          resolvedMs: performance.now()
        })
      } catch (ow) {
        console.warn("an image decode listener threw", ow)
      }
      return uw
    }
    let Ew = null;
    const Zw = new Map;
    let gw = 1;
    const Ww = new Map,
      nw = new Map,
      sw = new Map;
    let aw = null;

    function Aw(ww) {
      var Pw;
      if (Ew = ww, null !== ww) {
        null === (Pw = ww.Q_) || void 0 === Pw || Pw.call(ww, Hw);
        for (const [Pw, Uw] of Zw) lw(ww, Pw, Uw);
        Zw.clear()
      }
    }

    function lw(ww, Pw, Uw) {
      Ww.has(Pw) && void 0 !== ww.n_ ? ww.n_(Pw, Uw) : ww.h_(Pw, Uw)
    }

    function dw(ww, Pw) {
      Ew ? lw(Ew, ww, Pw) : Zw.set(ww, Pw)
    }

    function Hw(ww) {
      const Pw = Ww.get(ww);
      void 0 === Pw || Pw.decoding || (Pw.decoding = !0, hw(Pw.bytes, Pw.url, Pw.orientation).then((Uw => {
        Pw.decoding = !1, Ww.get(ww) === Pw ? (Pw.failures = 0, dw(ww, Uw)) : Uw.close()
      }), (Uw => {
        Pw.decoding = !1, Pw.failures++, 1 === Pw.failures && console.warn(`shellImages: decoding image ${ww} again failed; trying again until it decodes`, Uw), setTimeout((() => {
          Hw(ww)
        }), Math.min(pw * 2 ** (Pw.failures - 1), ow))
      })))
    }

    function qw() {
      var ww;
      return "function" === typeof(null === (ww = Ew) || void 0 === ww ? void 0 : ww.zPw)
    }

    function Mw(ww, Pw, Uw) {
      const Fw = Ew;
      if (void 0 === (null === Fw || void 0 === Fw ? void 0 : Fw.zPw)) return null;
      const Dw = gw++;
      return Fw.zPw(Dw, Pw, Uw, ww), Dw
    }

    function mw(ww) {
      const Pw = gw++;
      return dw(Pw, ww), Pw
    }
    async function fw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.z,
        Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (uw && "string" === typeof Pw && function() {
          if (null === aw) {
            if ("undefined" === typeof window) return !1;
            let ww = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ww) try {
              ww = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            aw = "off" !== ww
          }
          return aw
        }()) {
        const Fw = function(ww, Pw, Uw, Fw) {
          const Dw = `${Uw} ${ww}`,
            uw = nw.get(Dw);
          if (void 0 === uw) {
            const uw = {
              key: Dw,
              holders: new Set([Fw]),
              loaded: Bw(ww, Pw, Uw, !0)
            };
            return nw.set(Dw, uw), uw.loaded.then((ww => {
              sw.set(ww.id, uw)
            }), (() => {
              nw.get(Dw) === uw && nw.delete(Dw)
            })), uw.loaded
          }
          if (uw.holders.has(Fw)) return null;
          return uw.holders.add(Fw), uw.loaded.catch((() => Bw(ww, Pw, Uw, !0)))
        }(Pw, Uw, Dw, ww);
        if (null !== Fw) return Fw
      }
      return Bw(Pw, Uw, Dw, uw)
    }
    async function Bw(ww, Pw, Uw, Fw) {
      const pw = "string" === typeof ww ? ww : null,
        ow = await tw(ww, Pw),
        Lw = await hw(ow, pw, Uw),
        {
          width: Kw,
          height: ew
        } = Lw,
        Qw = gw++;
      return Fw && Kw * ew * 4 >= ((0, Dw.g)() ? jw : uw) && Ww.set(Qw, {
        bytes: ow.slice(),
        url: pw,
        orientation: Uw,
        decoding: !1,
        failures: 0
      }), dw(Qw, Lw), {
        id: Qw,
        width: Kw,
        height: ew
      }
    }

    function zw(ww, Pw) {
      const Uw = sw.get(Pw);
      void 0 !== Uw && (!Uw.holders.delete(ww) || Uw.holders.size > 0) || Sw(Pw)
    }

    function Yw(ww) {
      const Pw = sw.get(ww);
      void 0 !== Pw && Pw.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ww} is shared: releaseHeldImage releases it once its last holder does`) : Sw(ww)
    }

    function Sw(ww) {
      var Pw;
      const Uw = sw.get(ww);
      void 0 !== Uw && (sw.delete(ww), nw.get(Uw.key) === Uw && nw.delete(Uw.key)), Ww.delete(ww);
      const Fw = Zw.get(ww);
      if (Fw) return Fw.close(), void Zw.delete(ww);
      null === (Pw = Ew) || void 0 === Pw || Pw.A_(ww)
    }
  },
  37938: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => pw,
      k: () => jw,
      o: () => Dw,
      p: () => Fw
    });
    const Fw = {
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
      Dw = "/textures/dayNight/sun.png",
      uw = "/textures/dayNight/moon.png",
      jw = "/textures/dayNight/stars",
      pw = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38686: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      f: () => jw,
      j: () => Lw,
      m: () => ow
    });
    var Fw = Uw(472);
    const Dw = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      uw = {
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

    function jw(ww) {
      var Pw;
      return null !== (Pw = uw[ww]) && void 0 !== Pw ? Pw : {
        translationKey: ""
      }
    }
    const pw = {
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

    function ow(ww) {
      return Dw.includes(ww)
    }

    function Lw(ww) {
      var Pw;
      return !0 === (null === ww || void 0 === ww || null === (Pw = ww.customAttributes) || void 0 === Pw ? void 0 : Pw.cannotEnchant)
    }

    function Kw(ww) {
      const Pw = Math.sin(ww / 80),
        Uw = ww => {
          if (ww <= 0) return 0;
          if (ww > 1) return 1;
          let Pw = 0;
          const Uw = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Fw = 0; Fw < Uw.length; Fw++) {
            Pw += (Fw % 2 === 0 ? 1 : -1) * Uw[Fw] * Math.pow(ww, 2 + Fw) / (2 + Fw)
          }
          return 72 * Pw
        },
        Fw = .3 - .78 * Pw,
        Dw = .5 - .78 * Pw,
        uw = .6 - .7 * Pw,
        jw = .8 - .6 * Pw;
      let pw = Uw(Fw),
        ow = Uw(Dw) - pw,
        Lw = Uw(uw) - ow - pw,
        Kw = Uw(jw) - Lw - ow - pw;
      Fw < .041 && (ow /= 1 - pw, Lw /= 1 - pw, Kw /= 1 - pw, pw = 0), Dw < .041 && (pw /= 1 - ow, Lw /= 1 - ow, Kw /= 1 - ow, ow = 0), uw < .041 && (pw /= 1 - Lw, ow /= 1 - Lw, Kw /= 1 - Lw, Lw = 0), jw < .041 && (pw /= 1 - Kw, ow /= 1 - Kw, Lw /= 1 - Kw, Kw = 0);
      return {
        commonProb: pw,
        uncommonProb: ow,
        rareProb: Lw,
        epicProb: Kw,
        legendaryProb: 1 - (Kw + Lw + ow + pw)
      }
    }

    function tw(ww, Pw) {
      const {
        min: Uw,
        max: Dw
      } = pw[ww][Pw], uw = Fw.c.sampleUniformIntDistribution(Uw, Dw, "includeMax");
      return {
        ...Kw(uw),
        level: uw
      }
    }
  },
  46428: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      c: () => uw,
      g: () => pw,
      j: () => jw,
      m: () => Lw
    });
    const Fw = 64,
      Dw = 8e3,
      uw = 20,
      jw = 10,
      pw = 5e3,
      ow = pw + 3e3;

    function Lw(ww, Pw) {
      const Uw = JSON.stringify(Pw);
      return 0 === ww.length || ww.length > Fw || Uw.length > Dw ? (console.error(`Not sending game message ${JSON.stringify(ww.slice(0,Fw))}: its type must be 1-${Fw} characters and its data's JSON at most ${Dw} (${Uw.length})`), null) : {
        hj: ww,
        Ej: Uw
      }
    }
  },
  43730: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      g: () => pw
    });
    var Fw = Uw(472),
      Dw = Uw(12889);
    const uw = new Set(Dw.l),
      jw = new Map;

    function pw(ww, Pw) {
      let Uw = jw.get(Pw);
      void 0 === Uw && (Uw = new Map, jw.set(Pw, Uw));
      let Dw = Uw.get(ww);
      return void 0 === Dw && (Dw = `${ww}${(0,Fw.s)(Pw)}`, Uw.set(ww, Dw)), Dw
    }
  },
  55282: (ww, Pw, Uw) => {
    var Fw = {
      "./bedwars/bedwarsClient": [66272, 148, 217, 150, 293, 11],
      "./bridgeBattle/bridgeBattleClient": [66383, 12],
      "./buildAFactory2/buildAFactory2Client": [66391, 104, 107, 106, 108, 105, 215, 13],
      "./carDash/carDashClient": [66433, 108, 14],
      "./classic/classicClient": [66438, 15],
      "./classic/smp2/smp2Client": [66441, 16],
      "./clutch/clutchClient": [66456, 17],
      "./containmentBreach/containmentBreachClient": [66461, 18],
      "./cooking/cookingClient": [66605, 19],
      "./defusal/defusalClient": [66612, 20],
      "./frontline/frontlineClient": [66615, 104, 107, 106, 108, 105, 21],
      "./goalRush/goalRushClient": [66648, 22],
      "./greenville/greenvilleClient": [66656, 214, 23],
      "./hideseek/hideseekClient": [66757, 24],
      "./luckyBedwars/luckyBedwarsClient": [66761, 148, 217, 150, 293, 25],
      "./murderMystery/murderMysteryClient": [66763, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66769, 27],
      "./oneBlock/oneBlockClient": [66773, 28],
      "./plots/plotsClient": [66789, 363, 215, 29],
      "./pvpCiv/pvpCivClient": [66856, 30],
      "./secretSanta/secretSantaClient": [66859, 330, 31],
      "./shooting/shootingClient": [66876, 217, 150, 32],
      "./skyIslands/skyIslandsClient": [66882, 33],
      "./skyblock/skyblockClient": [66887, 107, 325, 364, 131, 214, 34],
      "./snowballForts/snowballFortsClient": [66992, 217, 35],
      "./tsunami/tsunamiClient": [67e3, 36]
    };

    function Dw(ww) {
      if (!Uw.o(Fw, ww)) return Promise.resolve().then((() => {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }));
      var Pw = Fw[ww],
        Dw = Pw[0];
      return Promise.all(Pw.slice(1).map(Uw.e)).then((() => Uw(Dw)))
    }
    Dw.keys = () => Object.keys(Fw), Dw.id = 55282, ww.exports = Dw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);