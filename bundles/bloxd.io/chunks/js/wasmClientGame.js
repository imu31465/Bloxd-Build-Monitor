export const id = 84;
export const ids = [84];
export const modules = {
  46759: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      f: () => pU
    });
    var nU = eU(144),
      FU = eU(45227);

    function OU(UU, jU) {
      return "pet" === UU || "aura" === UU ? (0, FU.c)(jU, UU) : null
    }

    function pU(UU, jU) {
      var eU, OU, pU;
      return null !== (eU = null !== (OU = (0, nU.c)(UU, jU)) && void 0 !== OU ? OU : null === (pU = (0, FU.f)(jU)) || void 0 === pU ? void 0 : pU.ownInFirstPerson) && void 0 !== eU && eU
    }
  },
  42474: (UU, jU, eU) => {
    function nU(UU, jU, eU, nU) {
      return !(eU && !UU.aimable) && (!jU || UU.gun && "head" !== nU)
    }

    function FU(UU) {
      return Math.max(.1 * UU, 1)
    }

    function OU(UU, jU) {
      return !UU && jU
    }
    eU.d(jU, {
      c: () => OU,
      f: () => FU,
      j: () => nU
    })
  },
  42482: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      f: () => pU
    });
    let nU = null;
    const FU = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      OU = {
        crosshairAccuracy: UU => {
          const jU = FU.crosshairAccuracy.at(-1);
          jU ? jU.hook(UU) : nU = UU
        },
        turnDamageIndicators: UU => {
          var jU;
          null === (jU = FU.turnDamageIndicators.at(-1)) || void 0 === jU || jU.hook(UU)
        },
        turnSoundCues: UU => {
          var jU;
          null === (jU = FU.turnSoundCues.at(-1)) || void 0 === jU || jU.hook(UU)
        }
      };

    function pU(UU, jU) {
      const eU = {
          hook: jU
        },
        pU = FU[UU];
      if (pU.push(eU), "crosshairAccuracy" === UU && null !== nU) {
        const UU = nU;
        nU = null, OU.crosshairAccuracy(UU)
      }
      return () => {
        const UU = pU.indexOf(eU); - 1 !== UU && pU.splice(UU, 1)
      }
    }

    function KU() {
      return OU
    }
  },
  39361: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      f: () => pU,
      g: () => TU,
      j: () => wU,
      k: () => KU
    });
    var nU = eU(113),
      FU = eU(2440);
    const OU = ".bloxdreplay",
      pU = "application/octet-stream";

    function KU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${OU}`
    }

    function TU() {
      return !(0, nU.isMobileApp)()
    }

    function wU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU();
      return (0, FU.e)(new Blob([UU], {
        type: pU
      }), jU), jU
    }
  },
  39615: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      g: () => OU
    });
    var nU = eU(13204);
    let FU = {
      open: async () => {
        throw new Error(nU.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function OU(UU) {
      FU = UU
    }

    function pU() {
      return FU
    }
  },
  55668: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      i: () => FU
    });
    const nU = new Map;

    function FU(UU, jU) {
      nU.set(UU, jU)
    }

    function OU(UU) {
      return UU ? nU.get(UU) : void 0
    }
  },
  13204: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => wU,
      f: () => qU,
      h: () => TU
    });
    var nU = eU(22);
    const FU = 1500,
      OU = 1e3,
      pU = {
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
      KU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function TU(UU) {
      return UU instanceof Error && KU.has(UU.message) ? UU.message : void 0
    }

    function wU(UU) {
      nU.m.Au("hideBottomMessage", UU.text)
    }

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.timeoutMs) && void 0 !== jU ? jU : "Error" === UU.type ? FU : OU;
      nU.m.Au("showBottomMessage", {
        message: UU.text,
        timeoutLength: eU,
        type: UU.type
      })
    }
  },
  39323: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => FU
    });
    var nU = eU(15);

    function FU(UU, jU) {
      return UU && !jU
    }

    function OU() {
      return FU(nU.e.get("isTouchScreen"), nU.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  42082: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => KU,
      g: () => wU,
      h: () => TU,
      i: () => tU
    });
    var nU = eU(785),
      FU = eU(2440),
      OU = eU(7970);
    class pU {
      constructor(UU, jU) {
        this.width = UU, this.capacity = jU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * jU)
      }
      push(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = this.data,
          nU = this.next * this.width;
        for (let FU = 0; FU < this.width; FU++) eU[nU + FU] = UU[jU + FU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eU = [],
          nU = (this.next - this.size + this.capacity) % this.capacity;
        for (let FU = 0; FU < this.size; FU++) {
          const OU = (nU + FU) % this.capacity * this.width;
          this.data[OU + UU] >= jU && eU.push(Array.from(this.data.subarray(OU, OU + this.width)))
        }
        return eU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const KU = 16,
      TU = {
        idle: 0,
        Wu: 1,
        IjU: 2,
        GjU: 3,
        pl: 4
      },
      wU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      qU = {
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
      uU = 12e3,
      AU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      lU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      WU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      aU = ["nowMs", "change", "count"];

    function zU(UU) {
      return "js" === UU ? qU.jsClient : qU.wasmClient
    }
    class fU {
      constructor() {
        this.steps = new pU(KU, uU), this.events = new pU(lU.length, uU), this.frames = new pU(JU.length, uU), this.cameraSets = new pU(OU.f, 256), this.changes = new pU(aU.length, 256)
      }
    }
    const tU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(lU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, jU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zU(UU)) : jU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(qU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fU, null !== this.startedClient && this.changeAt(this.startedAtMs, zU(this.startedClient), 1))
      }
      step(UU, jU) {
        var eU;
        UU[jU + 6] !== TU.pl && (null === (eU = this.rings) || void 0 === eU || eU.steps.push(UU, jU))
      }
      cameraSet(UU, jU) {
        var eU;
        null === (eU = this.rings) || void 0 === eU || eU.cameraSets.push(UU, jU)
      }
      mouseMove(UU, jU) {
        const eU = this.rings;
        if (null === eU) return;
        const nU = this.sample;
        nU[0] = UU.timeStamp, nU[1] = performance.now(), nU[2] = UU.movementX, nU[3] = UU.movementY, nU[4] = jU ? 1 : 0, eU.events.push(nU)
      }
      frame(UU, jU, eU, nU) {
        const FU = this.rings;
        if (null === FU || nU === wU.none) return;
        const OU = this.sample;
        OU[0] = performance.now(), OU[1] = UU, OU[2] = jU, OU[3] = eU, OU[4] = nU, FU.frames.push(OU)
      }
      change(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, jU)
      }
      changeAt(UU, jU, eU) {
        const nU = this.rings;
        if (null === nU) return;
        const FU = this.sample;
        FU[0] = UU, FU[1] = jU, FU[2] = eU, nU.changes.push(FU)
      }
      dumpText() {
        var UU, jU;
        const eU = this.rings;
        return [`look records (${this.startedClient}): ${AU.join(",")}`, ...null !== (UU = null === eU || void 0 === eU ? void 0 : eU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${lU.join(",")}`, ...null !== (jU = null === eU || void 0 === eU ? void 0 : eU.events.lines()) && void 0 !== jU ? jU : []].join("\n")
      }
      toJson(UU, jU) {
        var eU;
        const FU = UU - 6e4,
          OU = this.rings,
          pU = function(UU, jU) {
            var eU;
            let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const OU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.rows(nU, FU)) && void 0 !== eU ? eU : [];
            return {
              columns: jU,
              fromMs: 0 === OU.length ? null : OU[0][nU],
              rows: OU
            }
          };
        return {
          version: nU.b,
          client: null !== (eU = this.startedClient) && void 0 !== eU ? eU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          el: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jU,
          outcomes: TU,
          frameKinds: wU,
          changes: qU,
          lookSteps: pU(null === OU || void 0 === OU ? void 0 : OU.steps, AU),
          mouseMoves: pU(null === OU || void 0 === OU ? void 0 : OU.events, lU, 1),
          frames: pU(null === OU || void 0 === OU ? void 0 : OU.frames, JU),
          cameraSets: pU(null === OU || void 0 === OU ? void 0 : OU.cameraSets, WU),
          pageChanges: pU(null === OU || void 0 === OU ? void 0 : OU.changes, aU)
        }
      }
      save(UU) {
        const jU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, FU.e)(new Blob([jU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46753: (UU, jU, eU) => {
    function nU(UU) {
      switch (UU.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    eU.d(jU, {
      e: () => OU,
      g: () => pU,
      j: () => FU,
      m: () => nU
    });
    const FU = 8,
      OU = 4,
      pU = 3
  },
  13240: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(15),
      FU = eU(1171),
      OU = eU(113);

    function pU() {
      const UU = nU.e.get("clientEscMenuOptions");
      return nU.e.get("isTouchScreen") || (0, OU.isMobile)() ? (0, FU.p)(UU) : UU.mouseSensitivity
    }
  },
  13095: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => pU,
      k: () => KU,
      m: () => TU
    });
    var nU = eU(22);
    const FU = "touchSprintChanged";
    let OU = !0;

    function pU() {
      return OU
    }

    function KU(UU) {
      UU !== OU && (OU = UU, nU.m.Au(FU, UU))
    }

    function TU(UU, jU) {
      return null !== UU && null !== jU && UU > jU
    }
  },
  55659: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      e: () => FU
    });
    const nU = ["recording", "freecam", "keyframe"];

    function FU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  44149: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      e: () => TU,
      f: () => KU
    });
    var nU = eU(1609),
      FU = eU(44134);
    const OU = new TextDecoder,
      pU = new TextEncoder;

    function KU(UU, jU) {
      const eU = UU.queries.entityName(jU);
      if (eU === FU.Pc) return;
      const pU = UU.memoryData(UU.scratch(), 4 + eU, 4, "entity_name's answer");
      if (!pU) return;
      const KU = pU.getUint32(0, !0),
        TU = OU.decode(new Uint8Array(pU.buffer, pU.byteOffset + 4, eU));
      return (0, nU.d)(TU, !1, KU === FU.Ud ? null : KU)
    }

    function TU(UU, jU, eU) {
      const nU = pU.encode(eU);
      if (nU.length > FU.Cb) return !1;
      const OU = UU.memoryView(Uint8Array, UU.scratch(), nU.length, "has_effect's name");
      return !!OU && (OU.set(nU), 1 === UU.queries.hasEffect(jU, nU.length))
    }

    function wU(UU, jU, eU, nU) {
      const pU = UU.queries.blockData(jU, eU, nU);
      if (pU === FU.Pc) return;
      const KU = UU.memoryView(Uint8Array, UU.scratch(), pU, "block_data's answer");
      return KU ? JSON.parse(OU.decode(KU)) : void 0
    }
  },
  39300: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => TU
    });
    var nU = eU(15);
    const FU = 24,
      OU = "farNametags",
      pU = 1e5;

    function KU() {
      var UU;
      return null === (UU = nU.e.get("showDistantNametags")) || void 0 === UU || UU
    }

    function TU() {
      var UU;
      return null !== (UU = function() {
        const UU = new URLSearchParams(window.location.search).get(OU),
          jU = null === UU || "" === UU ? NaN : Number(UU);
        return Number.isFinite(jU) && jU >= 0 ? Math.min(jU, pU) : null
      }()) && void 0 !== UU ? UU : KU() ? 0 : FU
    }
  },
  46745: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      blockIdOf: () => jA,
      clearWasmCameraScreen: () => Xp,
      creativeItemIds: () => tO.creativeItemIds,
      decodeMapSettings: () => FA,
      drainTextRerasters: () => uq.d,
      enchantmentPerksOf: () => tO.enchantmentPerksOf,
      endGameHost: () => WA,
      followCursorAim: () => nA,
      followMenuPrefs: () => XK,
      loadAudio: () => qA,
      loadClientGame: () => wA,
      loadTextIcons: () => uq.g,
      rasterText: () => qq.d,
      readBoardToEdit: () => UA,
      readDrawCensus: () => OA.h,
      setTextHost: () => uq.p,
      setTextLocalPlayer: () => uq.r,
      showInCreativeInvenOf: () => tO.showInCreativeInvenOf,
      startGameHost: () => JA,
      startShellAnalytics: () => Gu,
      startSkyFeed: () => Qq,
      textChanged: () => uq.v,
      warmText: () => qq.i,
      wasmCameraScreen: () => Np,
      watchTouchWalkKeys: () => Pu
    });
    eU(42236);
    var nU = eU(1414),
      FU = eU(42556),
      OU = eU(474);
    const pU = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var KU = eU(22),
      TU = eU(6545),
      wU = eU(42551),
      qU = eU(1666),
      uU = eU(773),
      AU = eU(45737),
      lU = eU(7964),
      JU = eU(41925),
      WU = eU(44134);
    const aU = WU.Ib / 4,
      zU = WU.p.PlaySound,
      fU = WU.p.SoundReset,
      tU = lU._.ReplayFailed,
      HU = lU._.RecorderEvent;
    class DU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = UU, this.memory = jU, this.audio = eU, this.serverIds = new Int32Array(256).fill(WU.cd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(WU.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new WU.$(UU, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.hUU(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(UU, jU) {
        const eU = this.eventView();
        return new Uint8Array(eU.buffer, eU.byteOffset + UU, jU)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return WU.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return WU.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const UU = this.apiView,
          jU = WU.u.entRenderPtr(UU, 0),
          eU = WU.u.entVisPtr(UU, 0),
          nU = WU.u.entCapacity(UU, 0);
        if (jU !== this.renderPtr || eU !== this.visPtr || nU !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = jU, this.visPtr = eU, this.capacity = nU, this.renderBuffer = this.buffer;
          const UU = this.memoryView(Float32Array, jU, nU * aU, "the render array"),
            FU = this.memoryView(Uint8Array, eU, nU, "the visibility array");
          this.renderCapacity = UU && FU ? nU : 0, this.render = UU && FU ? UU : new Float32Array(0), this.vis = UU && FU ? FU : new Uint8Array(0)
        }
      }
      memoryView(UU, jU, eU, nU) {
        try {
          return (0, JU.m)(UU, this.memory().buffer, jU, eU, nU)
        } catch (FU) {
          return this.keepCorruption(FU), null
        }
      }
      memoryData(UU, jU, eU, nU) {
        try {
          return (0, JU.d)(this.memory().buffer, UU, jU, eU, nU)
        } catch (FU) {
          return this.keepCorruption(FU), null
        }
      }
      scratchData(UU, jU) {
        const eU = this.scratch(),
          nU = this.scratchView;
        return (null === nU || void 0 === nU ? void 0 : nU.buffer) === this.memory().buffer && nU.byteOffset === eU && nU.byteLength >= UU ? nU : (this.scratchView = this.memoryData(eU, UU, 8, jU), this.scratchView)
      }
      reportCorruption(UU) {
        this.keepCorruption(new JU.b(UU))
      }
      keepCorruption(UU) {
        if (!(UU instanceof JU.b)) throw UU;
        this.corruption ??= UU
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(UU, jU, eU) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: nU,
          len: FU
        } = UU;
        this.eventsPtr = nU, this.eventsLen = FU, this.eventsBuffer = null;
        const OU = this.eventView();
        for (let wU = 0; wU < FU;) {
          const UU = OU.getUint32(wU, !0),
            eU = 65535 & UU,
            nU = UU >>> 16,
            FU = wU + lU.Z;
          if (eU === WU.p.EntitySpawned) {
            var pU;
            if (nU !== WU.Nb.BYTES) throw NU(eU, wU, nU);
            const UU = WU.Nb.serverId(OU, FU);
            this.spawned(UU, WU.Nb.index(OU, FU), WU.Nb.kind(OU, FU)), null === (pU = jU.entityAdded) || void 0 === pU || pU.call(jU, UU)
          } else if ((eU === WU.p.ChunkSlot || eU === WU.p.EntityInfoChanged) && !(0, WU.ke)(eU, OU, FU, nU, jU)) throw NU(eU, wU, nU);
          wU = FU + (0, lU.Ge)(nU)
        }
        try {
          var KU;
          null === (KU = jU.afterPrescan) || void 0 === KU || KU.call(jU), this.throwCorruption(), !eU() && this.dispatch(UU, jU, eU) && (this.throwCorruption(), this.applyListener(), jU.afterWalk(UU.kind)), this.throwCorruption()
        } catch (TU) {
          throw TU instanceof JU.b && (this.corruption ??= TU), TU
        } finally {
          eU() || null !== this.corruption || this.applyDespawns(FU, jU)
        }
      }
      applyDespawns(UU, jU) {
        const eU = this.eventView();
        for (let FU = 0; FU < UU;) {
          const UU = eU.getUint32(FU, !0),
            OU = FU + lU.Z;
          if ((65535 & UU) === WU.p.EntityDespawned && UU >>> 16 === WU.Nb.BYTES) {
            const UU = WU.Nb.serverId(eU, OU);
            var nU;
            if (this.despawned(UU, WU.Nb.index(eU, OU))) null === (nU = jU.entityRemoved) || void 0 === nU || nU.call(jU, UU)
          }
          FU = OU + (0, lU.Ge)(UU >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(UU, jU, eU) {
        const {
          len: nU,
          net: FU,
          netOffsets: OU
        } = UU;
        let pU = this.eventView(),
          KU = 0;
        for (let LU = 0; LU < nU;) {
          const UU = pU.getUint32(LU, !0),
            nU = 65535 & UU,
            SU = UU >>> 16,
            XU = LU + lU.Z;
          let oU = !1;
          if (KU < FU.length && OU[KU] === LU) jU.netEvent(FU[KU]), KU++, oU = !0;
          else if (nU === lU._.LocalPlayerBound) {
            var TU;
            if (SU !== lU.Tb) throw NU(nU, LU, SU);
            null === (TU = jU.localPlayerBound) || void 0 === TU || TU.call(jU, pU.getInt32(XU, !0)), oU = !0
          } else if (nU === lU._.LocalHurt) {
            var wU;
            if (SU !== lU.Pb) throw NU(nU, LU, SU);
            null === (wU = jU.localHurt) || void 0 === wU || wU.call(jU, pU.getInt32(XU, !0), pU.getFloat32(XU + 4, !0), pU.getUint32(XU + 8, !0)), oU = !0
          } else if (nU === lU._.AttackHit) {
            var qU;
            if (SU !== lU.e) throw NU(nU, LU, SU);
            const UU = pU.getFloat32(XU, !0),
              eU = pU.getFloat32(XU + 4, !0),
              FU = pU.getFloat32(XU + 8, !0),
              OU = pU.getUint32(XU + 12, !0);
            null === (qU = jU.attackHit) || void 0 === qU || qU.call(jU, UU, eU, FU, 0 !== (OU & lU.o.Crit), 0 !== (OU & lU.o.HitSelf))
          } else if (nU === lU._.PhysicsType) {
            var uU;
            if (SU !== lU.vc) throw NU(nU, LU, SU);
            null === (uU = jU.physicsType) || void 0 === uU || uU.call(jU, pU.getUint32(XU, !0), pU.getInt32(XU + 4, !0)), oU = !0
          } else if (nU === lU._.VehicleEffect) {
            var AU;
            const UU = cU(pU, XU, SU);
            if (null === UU) throw NU(nU, LU, SU);
            null === (AU = jU.vehicleEffect) || void 0 === AU || AU.call(jU, UU.op, UU.name, UU.icon, UU.level, UU.durationMs), oU = !0
          } else if (nU === lU._.ZoomChanged) {
            var JU;
            if (SU !== lU.ne) throw NU(nU, LU, SU);
            null === (JU = jU.zoomChanged) || void 0 === JU || JU.call(jU, pU.getFloat32(XU, !0), pU.getUint8(XU + 4)), oU = !0
          } else if (nU === lU._.ZoomDisabled) {
            var aU;
            if (0 !== SU) throw NU(nU, LU, SU);
            null === (aU = jU.zoomDisabled) || void 0 === aU || aU.call(jU), oU = !0
          } else if (nU === lU._.BhopDisabled) {
            var DU;
            if (0 !== SU) throw NU(nU, LU, SU);
            null === (DU = jU.bhopDisabled) || void 0 === DU || DU.call(jU), oU = !0
          } else if (nU === lU._.GameCamera) {
            var RU;
            null === (RU = jU.gameCamera) || void 0 === RU || RU.call(jU, new Uint8Array(pU.buffer, pU.byteOffset + XU, SU).slice()), oU = !0
          } else if (nU === WU.p.ChunkSlot || nU === WU.p.EntityInfoChanged);
          else if (nU >= zU && nU <= fU) {
            if (this.audio && !this.audio.onAudioEvent(nU, pU, XU, SU)) throw NU(nU, LU, SU)
          } else if (nU >= tU && nU <= HU) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(nU, pU, XU, SU)) throw NU(nU, LU, SU);
              oU = !0
            }
          } else if (nU >= WU.xd && nU <= WU.yd && nU !== lU._.EnvLighting) {
            if (!(0, WU.ke)(nU, pU, XU, SU, jU)) throw NU(nU, LU, SU);
            oU = !0
          }
          if (oU) {
            if (eU()) return !1;
            pU = this.eventView()
          }
          LU = XU + (0, lU.Ge)(SU)
        }
        return !eU()
      }
      applyListener() {
        var UU;
        if (!this.audio) return;
        const jU = WU.u.audioViewPtr(this.apiView, 0),
          eU = this.memory().buffer;
        let nU = this.audioView;
        (null === (UU = nU) || void 0 === UU ? void 0 : UU.buffer) === eU && nU.byteOffset === jU || (nU = (0, JU.d)(eU, jU, WU.w.BYTES, 8, "the audio view"), this.audioView = nU), nU && this.audio.applyListener(nU)
      }
      indexOf(UU) {
        return this.indexById.get("number" === typeof UU ? UU : +UU)
      }
      isLocal(UU) {
        return UU !== WU.cd && UU === WU.u.localId(this.apiView, 0)
      }
      jR(UU) {
        const jU = [0, 0, 0];
        return this.readPosition("number" === typeof UU ? UU : +UU, jU) ? jU : null
      }
      readPosition(UU, jU) {
        const eU = this.apiView;
        if (void 0 !== this.indexById.get(UU) && this.isLocal(UU)) {
          for (let UU = 0; UU < 3; UU++) jU[UU] = WU.u.localPos(eU, 0, UU);
          return !0
        }
        return this.readDrawnPosition(UU, jU)
      }
      readDrawnPosition(UU, jU) {
        const eU = this.apiView,
          nU = this.indexById.get(UU);
        if (void 0 === nU || nU >= this.renderCapacity) return jU[0] = jU[1] = jU[2] = NaN, !1;
        const FU = nU * aU;
        for (let OU = 0; OU < 3; OU++) jU[OU] = this.render[FU + OU] + WU.u.origin(eU, 0, OU);
        return !0
      }
      checkValid(UU) {
        return void 0 !== this.indexOf(UU)
      }
      isAlive(UU) {
        const jU = this.indexOf(UU);
        if (void 0 === jU) return null;
        if (this.ensureViews(), jU >= this.renderCapacity) return null;
        const eU = this.vis[jU];
        return 0 === eU ? null : 0 !== (eU & WU.je.Alive)
      }
      getEntityType(UU) {
        const jU = this.indexOf(UU);
        return void 0 === jU ? this.isLocal("number" === typeof UU ? UU : +UU) ? "Player" : null : LU(this.kinds[jU])
      }
      spawned(UU, jU, eU) {
        if (jU >= 1048576) throw new JU.b(`entity ${UU} spawned at index ${jU}`);
        this.ensureIndex(jU), this.serverIds[jU] === UU && null !== this.idStr[jU] || (this.idStr[jU] = String(UU)), this.serverIds[jU] = UU, this.kinds[jU] = eU, this.indexById.set(UU, jU)
      }
      despawned(UU, jU) {
        let eU = !1;
        return this.indexById.get(UU) === jU && (this.indexById.delete(UU), eU = !0), jU < this.serverIds.length && this.serverIds[jU] === UU && (this.serverIds[jU] = WU.cd, this.kinds[jU] = 0, this.idStr[jU] = null), eU
      }
      ensureIndex(UU) {
        const jU = this.serverIds.length;
        if (UU < jU) return;
        let eU = 2 * jU;
        for (; eU <= UU;) eU *= 2;
        const nU = new Int32Array(eU).fill(WU.cd);
        nU.set(this.serverIds), this.serverIds = nU;
        const FU = new Uint16Array(eU);
        FU.set(this.kinds), this.kinds = FU;
        for (let OU = jU; OU < eU; OU++) this.idStr.push(null)
      }
      eventView() {
        const UU = this.memory().buffer;
        return UU !== this.eventsBuffer && (this.eventsBuffer = UU, this.events = new DataView(UU, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const UU = this.memory().buffer;
        this.buffer = UU, this.viewPtr < 0 && (this.viewPtr = this.core.k_()), this.view = new DataView(UU, this.viewPtr, WU.u.BYTES), this.rereadDirectory()
      }
    }

    function RU(UU) {
      return UU >>> WU.b === WU.r.Item
    }

    function LU(UU) {
      var jU, eU;
      const nU = UU & WU.e;
      switch (UU >>> WU.b) {
        case WU.r.Lifeform:
          return null !== (jU = uU.i[nU]) && void 0 !== jU ? jU : null;
        case WU.r.Throwable:
          return null !== (eU = AU.h[nU]) && void 0 !== eU ? eU : null;
        case WU.r.Mesh:
          return "Mesh";
        case WU.r.Audio:
          return "AudioEntity";
        case WU.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const SU = new TextDecoder;

    function cU(UU, jU, eU) {
      if (eU < lU.Td.HEAD_BYTES) return null;
      const nU = UU.getUint32(jU, !0),
        FU = UU.getUint32(jU + 20, !0),
        OU = UU.getUint32(jU + 24, !0),
        pU = lU.Td.HEAD_BYTES + (0, lU.Ge)(FU);
      if (nU !== lU.Td.UPDATE && nU !== lU.Td.REMOVE || FU > eU || pU + OU > eU) return null;
      const KU = (eU, nU) => SU.decode(new Uint8Array(UU.buffer, UU.byteOffset + jU + eU, nU)),
        TU = UU.getFloat64(jU + 12, !0);
      return {
        op: nU,
        level: UU.getFloat64(jU + 4, !0),
        durationMs: Number.isNaN(TU) ? null : TU,
        name: KU(lU.Td.HEAD_BYTES, FU),
        icon: KU(pU, OU)
      }
    }

    function NU(UU, jU, eU) {
      return new JU.b(`event ${UU} at ${jU} of ${eU} bytes`)
    }
    var XU = eU(9768),
      oU = eU(448);
    var EU = eU(42583),
      BU = eU(2704),
      ZU = eU(12896),
      rU = eU(44469),
      YU = eU(2641),
      IU = eU(42491);
    const GU = ["linear", "easeIn", "easeOut", "easeInOut"],
      hU = ["feet", "eye"],
      VU = ["movement", "camera", "cursor"],
      yU = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function iU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (UU === jU || Number.isNaN(UU) && Number.isNaN(jU)) return !0;
      if ("object" !== typeof UU || "object" !== typeof jU || null === UU || null === jU || Array.isArray(UU) !== Array.isArray(jU)) return !1;
      const nU = UU,
        FU = jU;
      for (const OU of new Set([...Object.keys(nU), ...Object.keys(FU)]))
        if (!eU.includes(OU) && !iU(nU[OU], FU[OU])) return !1;
      return !0
    }
    const gU = 1e4,
      QU = 10,
      CU = 120,
      mU = 128,
      kU = 5e3,
      sU = 1e4,
      bU = 5e3,
      MU = 200,
      xU = 333,
      vU = 180,
      PU = 64,
      dU = 6e5,
      Uj = 64,
      jj = 128,
      ej = 360,
      nj = 90,
      Fj = 1e6,
      Oj = 1e-6,
      pj = -1,
      Kj = 2,
      Tj = "#000000";
    var wj = eU(42762);

    function qj(UU, jU, eU, nU) {
      if (!(nU > 0)) return jU;
      const FU = jU > UU ? Math.min(jU, UU + eU / nU) : Math.max(jU, UU - eU / nU);
      return Math.abs(jU - FU) < 1e-9 ? jU : FU
    }
    class uj {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Tj,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(UU) {
        !this.isGoingOut() && this.sinceTurnMs < xU ? this.waiting = {
          turn: "out",
          transition: UU
        } : (this.waiting = null, this.startOut(UU))
      }
      fadeIn(UU) {
        this.isGoingOut() ? this.sinceTurnMs < xU ? this.waiting = {
          turn: "in",
          minMs: UU
        } : (this.waiting = null, this.startIn(UU)) : this.waiting = null
      }
      advance(UU) {
        const jU = this.waiting;
        if (null === jU) return this.step(UU);
        const eU = xU - this.sinceTurnMs;
        if (eU > UU) return this.step(UU);
        const nU = this.step(eU);
        return this.waiting = null, "out" === jU.turn ? this.startOut(jU.transition) : this.startIn(jU.minMs), this.step(UU - eU) || nU
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(UU) {
        ("in" === this.phase || null === this.phase && this.clearMs < xU) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = UU.colour), this.outMs = UU.outMs, this.holdMs = UU.holdMs, this.inMs = UU.inMs
      }
      startIn(UU) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(UU, this.inMs)
      }
      step(UU) {
        const jU = this.screen;
        this.sinceTurnMs += UU, null === this.phase && (this.clearMs += UU);
        let eU = !1,
          nU = UU;
        if ("out" === this.phase) {
          const FU = (1 - jU.alpha) * this.outMs;
          if (jU.alpha = qj(jU.alpha, 1, UU, this.outMs), jU.alpha < 1) return !1;
          this.phase = "hold", this.pG = 0, nU = Math.max(0, UU - FU), eU = !0
        }
        let FU = UU;
        if ("hold" === this.phase) {
          this.pG += nU;
          const UU = Math.min(this.pG - this.holdMs, this.sinceTurnMs - xU);
          if (UU < 0 || eU) return eU;
          this.phase = "in", this.sinceTurnMs = UU, FU = UU
        }
        return "in" === this.phase && (jU.alpha = qj(jU.alpha, 0, FU, this.inMs), jU.alpha <= 0 && (this.phase = null, this.clearMs = 0)), eU
      }
    }
    const Aj = {
      mI: 0,
      nG: 0
    };

    function lj(UU, jU) {
      return jU[0] = UU[0], jU[1] = UU[1], jU[2] = UU[2], jU
    }

    function Jj(UU, jU) {
      return lj(UU.position, jU.position), jU.heading = UU.heading, jU.pitch = UU.pitch, jU.fov = UU.fov, jU
    }

    function Wj(UU, jU) {
      return Array.isArray(UU) && UU.length === jU && UU.every(Number.isFinite)
    }

    function aj(UU) {
      return Wj(UU.position, 3) && Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) && Number.isFinite(UU.fov)
    }
    const zj = GU,
      fj = VU,
      tj = hU;

    function Hj(UU, jU, eU, nU) {
      return Number.isFinite(UU) ? Math.min(eU, Math.max(jU, UU)) : nU
    }

    function Dj(UU, jU, eU) {
      return void 0 !== UU && Number.isFinite(UU) ? Math.min(eU, Math.max(jU, UU)) : void 0
    }

    function Rj(UU) {
      const jU = Fj;
      return [Math.min(jU, Math.max(-jU, UU[0])), Math.min(jU, Math.max(-jU, UU[1])), Math.min(jU, Math.max(-jU, UU[2]))]
    }

    function Lj(UU) {
      return "string" === typeof UU ? UU : Wj(UU, 3) ? Rj(UU) : void 0
    }
    const Sj = new RegExp("^-[1-9][0-9]*$");

    function cj(UU) {
      return "string" === typeof UU && Sj.test(UU)
    }

    function Nj(UU) {
      const jU = [];
      if (!Array.isArray(UU)) return jU;
      for (const eU of UU.slice(0, Uj)) {
        const UU = Lj(eU);
        void 0 === UU || "string" === typeof UU && !cj(UU) || jU.push(UU)
      }
      return jU
    }

    function Xj(UU) {
      if (!Wj(UU, 3)) return;
      const jU = Math.max(Math.abs(UU[0]), Math.abs(UU[1]), Math.abs(UU[2])),
        eU = Math.hypot(UU[0] / jU, UU[1] / jU, UU[2] / jU);
      return 0 === jU || jU * eU < Oj ? void 0 : [UU[0] / jU / eU, UU[1] / jU / eU, UU[2] / jU / eU]
    }

    function oj(UU) {
      if (void 0 !== UU) return "string" === typeof UU ? zj.includes(UU) ? UU : void 0 : Wj(UU, 4) ? [Hj(UU[0], 0, 1, 0), Hj(UU[1], pj, Kj, 0), Hj(UU[2], 0, 1, 1), Hj(UU[3], pj, Kj, 1)] : "linear"
    }

    function Ej(UU) {
      if (UU) return {
        maxYaw: Hj(UU.maxYaw, 0, vU, 0),
        maxPitch: Hj(UU.maxPitch, 0, vU, 0),
        returnMs: Dj(UU.returnMs, 0, sU)
      }
    }
    const Bj = new RegExp("^#[0-9a-fA-F]{6}$");

    function Zj(UU) {
      var jU;
      if ("object" !== typeof UU || null === UU) return;
      const eU = bU,
        nU = MU;
      return {
        colour: "string" === typeof UU.colour && Bj.test(UU.colour) ? UU.colour : Tj,
        outMs: Hj(UU.outMs, nU, eU, nU),
        holdMs: Hj(null !== (jU = UU.holdMs) && void 0 !== jU ? jU : 0, 0, eU, 0),
        inMs: Hj(UU.inMs, nU, eU, nU)
      }
    }

    function rj(UU) {
      return !0 === UU || void 0
    }

    function Yj(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const jU = UU.lookAt;
      return Number.isFinite(UU.timeMs) && Wj(UU.position, 3) && (void 0 === jU || "string" === typeof jU || Wj(jU, 3))
    }

    function Ij(UU) {
      return {
        ...UU,
        timeMs: Hj(UU.timeMs, 0, dU, 0),
        position: Rj(UU.position),
        lookAt: Lj(UU.lookAt),
        lookDirection: Xj(UU.lookDirection),
        fov: Dj(UU.fov, QU, CU),
        easing: oj(UU.easing)
      }
    }

    function Gj(UU) {
      const jU = [];
      if (!Array.isArray(UU)) return jU;
      for (const eU of UU.slice(0, PU)) {
        if (!Yj(eU)) continue;
        const UU = Ij(eU);
        (0 === jU.length || UU.timeMs > jU[jU.length - 1].timeMs) && jU.push(UU)
      }
      return jU
    }
    var hj = eU(42771),
      Vj = eU(42306);

    function yj(UU, jU) {
      for (let eU = 0; eU < jU.length; eU++) jU[eU] = UU[eU]
    }

    function ij(UU, jU) {
      var eU;
      return null !== (eU = UU.fov) && void 0 !== eU ? eU : jU.getDefaultFov()
    }

    function gj(UU, jU, eU, nU, FU) {
      const OU = 2 / nU,
        pU = Math.exp(-OU * FU);
      for (let KU = 0; KU < UU.length; KU++) {
        const nU = UU[KU] - eU[KU],
          TU = (jU[KU] + OU * nU) * FU;
        UU[KU] = eU[KU] + (nU + TU) * pU, jU[KU] = (jU[KU] - OU * TU) * pU
      }
    }
    class Qj {
      constructor(UU, jU, eU, nU) {
        var FU, OU, pU, KU, TU;
        this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.xW = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, IU.w)((0, YU.g)(null !== (FU = UU.viewHeading) && void 0 !== FU ? FU : 0)),
          pitch: (0, IU.m)((0, YU.g)(null !== (OU = UU.viewElevation) && void 0 !== OU ? OU : 45))
        }, this.closestDistance = null !== (pU = UU.closestDistance) && void 0 !== pU ? pU : Math.min(6, null !== (KU = UU.furthestDistance) && void 0 !== KU ? KU : 1 / 0), this.furthestDistance = null !== (TU = UU.furthestDistance) && void 0 !== TU ? TU : Math.max(64, this.closestDistance);
        const wU = (0, IU.k)(this.base.heading, this.base.pitch, this.forward),
          qU = nU.position,
          uU = this.closestDistance;
        this.goal = [qU[0] + wU[0] * uU, qU[1] + wU[1] * uU, qU[2] + wU[2] * uU, uU, this.base.heading, this.base.pitch]
      }
      update(UU, jU, eU) {
        var nU, FU;
        this.placeGoal(null !== (nU = this.settings.fov) && void 0 !== nU ? nU : this.Cu.getBaseFov()), this.goal[4] = (0, IU.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const OU = null !== (FU = this.settings.smoothMs) && void 0 !== FU ? FU : 400;
        !this.started || OU < 1 ? (yj(this.goal, this.smoothed), this.xW.fill(0), this.started = !0) : gj(this.smoothed, this.xW, this.goal, OU, UU), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, IU.m)(this.smoothed[5]), jU.apply(this.angles, eU);
        const pU = (0, IU.k)(eU.heading, eU.pitch, this.forward);
        for (let KU = 0; KU < 3; KU++) eU.position[KU] = this.smoothed[KU] - pU[KU] * this.smoothed[3];
        eU.fov = ij(this.settings, this.Cu)
      }
      continueFrom(UU) {
        UU instanceof Qj && (yj(UU.goal, this.goal), yj(UU.smoothed, this.smoothed), yj(UU.xW, this.xW), this.framedTargets = UU.framedTargets, this.started = UU.started)
      }
      reset() {
        this.xW.fill(0), this.started = !1
      }
      placeGoal(UU) {
        var jU;
        let eU = 0;
        for (const wU of this.settings.targets) {
          const UU = this.targets.currentAimPoint(wU);
          UU && lj(UU, this.pointAt(eU++))
        }
        if (eU > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const UU = this.targets.aimPoint(this.Cu.localPlayerId);
          UU && lj(UU, this.pointAt(eU++))
        }
        const nU = this.goal;
        if (0 === eU) return void(nU[3] = this.withinDistances(nU[3]));
        for (let wU = 0; wU < 3; wU++) {
          let UU = 1 / 0,
            jU = -1 / 0;
          for (let nU = 0; nU < eU; nU++) UU = Math.min(UU, this.points[nU][wU]), jU = Math.max(jU, this.points[nU][wU]);
          nU[wU] = (UU + jU) / 2
        }
        let FU = 0;
        for (let wU = 0; wU < eU; wU++) {
          const UU = this.points[wU];
          FU = Math.max(FU, Math.hypot(UU[0] - nU[0], UU[1] - nU[1], UU[2] - nU[2]))
        }
        const OU = Math.tan((0, YU.g)(UU) / 2),
          pU = Math.atan(OU * (!0 === this.settings.letterbox ? Vj.h : 1)),
          KU = Math.atan(OU * this.Cu.getAspectRatio()),
          TU = (FU + (null !== (jU = this.settings.padding) && void 0 !== jU ? jU : 2)) / Math.sin(Math.min(pU, KU));
        nU[3] = this.withinDistances(TU)
      }
      withinDistances(UU) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, UU))
      }
      pointAt(UU) {
        return UU === this.points.length && this.points.push([0, 0, 0]), this.points[UU]
      }
    }
    class Cj {
      constructor(UU) {
        this.limits = UU, this.yawOffset = 0, this.pitchOffset = 0, this.CA = 0, this.pointedAt = null
      }
      continueFrom(UU) {
        this.limits && (this.yawOffset = UU.yawOffset, this.pitchOffset = UU.pitchOffset, this.CA = UU.CA)
      }
      update(UU, jU) {
        const eU = this.limits;
        if (!eU) return;
        const nU = Number.isFinite(jU.mI) ? jU.mI : 0,
          FU = Number.isFinite(jU.nG) ? jU.nG : 0;
        if (jU.pointedAt) this.CA = 0, this.pointedAt = {
          heading: jU.pointedAt.heading,
          pitch: jU.pointedAt.pitch
        };
        else if (0 !== nU || 0 !== FU) this.CA = 0, this.yawOffset += nU, this.pitchOffset += FU;
        else {
          const jU = Math.max(0, this.CA + UU - 200) - Math.max(0, this.CA - 200);
          if (this.CA += UU, void 0 !== eU.returnMs && jU > 0) {
            const UU = eU.returnMs > 0 ? Math.exp(-3 * jU / eU.returnMs) : 0;
            this.yawOffset *= UU, this.pitchOffset *= UU
          }
        }
        this.clampOffsets(eU)
      }
      clampOffsets(UU) {
        if (UU.maxYaw >= 180) this.yawOffset = (0, IU.z)(0, this.yawOffset);
        else {
          const jU = (0, YU.g)(UU.maxYaw);
          this.yawOffset = Math.max(-jU, Math.min(jU, this.yawOffset))
        }
        const jU = (0, YU.g)(UU.maxPitch);
        this.pitchOffset = Math.max(-jU, Math.min(jU, this.pitchOffset))
      }
      apply(UU, jU) {
        this.pointedAt && this.limits && (this.yawOffset = (0, IU.z)(UU.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - UU.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const eU = (0, IU.m)(UU.pitch + this.pitchOffset);
        this.pitchOffset = eU - UU.pitch, jU.heading = (0, IU.w)(UU.heading + this.yawOffset), jU.pitch = eU
      }
      unapply(UU, jU) {
        jU.heading = (0, IU.w)(UU.heading - this.yawOffset), jU.pitch = (0, IU.m)(UU.pitch - this.pitchOffset)
      }
    }
    const mj = 1e-6;

    function kj(UU) {
      return Math.sqrt(UU[0] * UU[0] + UU[1] * UU[1] + UU[2] * UU[2])
    }

    function sj(UU, jU, eU, nU, FU) {
      const OU = FU * FU,
        pU = OU * FU;
      return (2 * pU - 3 * OU + 1) * UU + (pU - 2 * OU + FU) * jU + (-2 * pU + 3 * OU) * eU + (pU - OU) * nU
    }

    function bj(UU, jU, eU, nU, FU) {
      const OU = FU * FU;
      return (6 * OU - 6 * FU) * UU + (3 * OU - 4 * FU + 1) * jU + (-6 * OU + 6 * FU) * eU + (3 * OU - 2 * FU) * nU
    }

    function Mj(UU, jU) {
      const eU = jU[0] - UU[0],
        nU = jU[1] - UU[1],
        FU = jU[2] - UU[2];
      return Math.sqrt(eU * eU + nU * nU + FU * FU)
    }

    function xj(UU, jU, eU, nU, FU, OU) {
      for (let pU = 0; pU < 3; pU++) OU[pU] = FU ? UU[pU] * nU : eU[pU] - jU[pU];
      return FU && function(UU, jU) {
        const eU = kj(UU);
        if (eU > jU) {
          const nU = jU / eU;
          UU[0] *= nU, UU[1] *= nU, UU[2] *= nU
        }
      }(OU, 3 * Mj(jU, eU)), OU
    }

    function vj(UU, jU, eU, nU) {
      for (let FU = 0; FU < 3; FU++) nU[FU] = 6 * (jU[FU] - UU[FU]) - 2 * eU[FU];
      if (kj(nU) < mj)
        for (let FU = 0; FU < 3; FU++) nU[FU] = jU[FU] - UU[FU];
      return nU
    }

    function Pj(UU, jU) {
      return [2 * jU[0] - UU[0], 2 * jU[1] - UU[1], 2 * jU[2] - UU[2]]
    }

    function dj(UU, jU, eU, nU, FU, OU, pU) {
      if (!OU && !pU) return 0;
      const KU = OU ? UU : 2 * jU - eU,
        TU = pU ? eU : 2 * jU - UU,
        wU = OU ? nU : FU,
        qU = pU ? FU : nU,
        uU = (jU - KU) / wU,
        AU = (TU - jU) / qU;
      if (uU * AU <= 0) return 0;
      const lU = (TU - KU) / (wU + qU),
        JU = 3 * Math.min(Math.abs(uU), Math.abs(AU));
      return Math.max(-JU, Math.min(JU, lU))
    }

    function Ue(UU, jU, eU, nU, FU, OU, pU) {
      const {
        u: KU,
        segmentMs: TU
      } = UU;
      if (!UU.curved) return eU + (nU - eU) * KU;
      return sj(eU, dj(jU, eU, nU, UU.beforeMs, TU, OU, !0) * TU, nU, dj(eU, nU, FU, TU, UU.afterMs, !0, pU) * TU, KU)
    }

    function je(UU) {
      return Math.abs(UU.pitch) >= IU.e
    }
    class ee {
      constructor(UU, jU, eU, nU, FU) {
        this.nodes = UU, this.prevNodes = eU, this.nextNodes = nU, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = UU.map(((UU, eU) => this.nodeTangent(jU, FU, eU)))
      }
      sample(UU, jU, eU) {
        const {
          index: nU,
          toIndex: FU,
          segmentMs: OU,
          curved: pU
        } = UU, KU = this.fromAngles, TU = this.toAngles, wU = this.nodeAngles(nU, eU.position, jU, KU), qU = this.nodeAngles(FU, eU.position, jU, TU);
        if (OU > 0 && "aim" !== wU && "aim" !== qU && this.liveTangent(UU, KU)) return eU.heading = (0, IU.w)(KU.heading), void(eU.pitch = KU.pitch);
        if ("none" === wU && "none" === qU) return;
        !pU && OU > 0 && ("tangent" === wU && this.liveTangent(UU, KU), "tangent" === qU && this.liveTangent(UU, TU)), "none" === wU ? (0, IU.n)(TU, KU) : "none" === qU && (0, IU.n)(KU, TU);
        const uU = pU && UU.beforeIndex >= 0 && "none" !== this.nodeAngles(UU.beforeIndex, eU.position, jU, this.beforeAngles),
          AU = pU && UU.afterIndex >= 0 && "none" !== this.nodeAngles(UU.afterIndex, eU.position, jU, this.afterAngles),
          lU = (0, IU.A)(KU.heading, TU.heading),
          JU = Ue(UU, uU ? (0, IU.A)(KU.heading, this.beforeAngles.heading) : 0, KU.heading, lU, AU ? (0, IU.A)(lU, this.afterAngles.heading) : 0, uU, AU);
        eU.heading = (0, IU.w)(JU), eU.pitch = (0, IU.m)(Ue(UU, this.beforeAngles.pitch, KU.pitch, TU.pitch, this.afterAngles.pitch, uU, AU))
      }
      nodeAngles(UU, jU, eU, nU) {
        const FU = this.rawNodeAngles(UU, jU, eU, nU);
        return "none" !== FU && je(nU) && !this.borrowHeading(this.prevNodes[UU], jU, eU, nU) && this.borrowHeading(this.nextNodes[UU], jU, eU, nU), FU
      }
      borrowHeading(UU, jU, eU, nU) {
        const FU = this.borrowedAngles;
        return !(UU < 0 || "none" === this.rawNodeAngles(UU, jU, eU, FU) || je(FU)) && (nU.heading = FU.heading, !0)
      }
      rawNodeAngles(UU, jU, eU, nU) {
        const FU = this.nodes[UU].keyframe;
        if (FU.lookDirection) return (0, IU.r)(FU.lookDirection, nU), "aim";
        if (void 0 !== FU.lookAt) {
          const UU = eU(FU.lookAt);
          if (UU) return (0, IU.v)(jU, UU, nU), "aim"
        }
        const OU = this.tangents[UU];
        return OU ? ((0, IU.n)(OU, nU), "tangent") : "none"
      }
      liveTangent(UU, jU) {
        const eU = this.nodes[UU.index].position,
          nU = this.nodes[UU.toIndex].position,
          FU = this.derivative;
        for (let OU = 0; OU < 3; OU++) FU[OU] = bj(eU[OU], UU.fromTangent[OU], nU[OU], UU.toTangent[OU], UU.u);
        return kj(FU) > 1e-9 ? ((0, IU.r)(FU, jU), !0) : !(Mj(eU, nU) < mj) && ((0, IU.r)(vj(eU, nU, UU.u < .5 ? UU.toTangent : UU.fromTangent, FU), jU), !0)
      }
      nodeTangent(UU, jU, eU) {
        var nU;
        const FU = UU[eU];
        if (kj(FU) > 1e-9) return (0, IU.r)(FU, {
          heading: 0,
          pitch: 0
        });
        const OU = null !== (nU = this.restDirectionTo(eU, eU + 1, UU, jU)) && void 0 !== nU ? nU : this.restDirectionTo(eU, eU - 1, UU, jU);
        return OU ? (0, IU.r)(OU, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(UU, jU, eU, nU) {
        const FU = this.nodes[UU],
          OU = this.nodes[jU];
        if (!OU || Mj(FU.position, OU.position) < mj) return null;
        const [pU, KU] = jU > UU ? [FU, OU] : [OU, FU], TU = xj(eU[jU], pU.position, KU.position, KU.timeMs - pU.timeMs, nU, [0, 0, 0]);
        return vj(pU.position, KU.position, TU, [0, 0, 0])
      }
    }

    function ne(UU, jU) {
      const eU = UU.lookDirection || jU.lookDirection ? function(UU, jU) {
        if (!UU || !jU) return UU === jU;
        const eU = kj(UU),
          nU = kj(jU);
        return Math.hypot(UU[0] / eU - jU[0] / nU, UU[1] / eU - jU[1] / nU, UU[2] / eU - jU[2] / nU) < mj
      }(UU.lookDirection, jU.lookDirection) : (nU = UU.lookAt, FU = jU.lookAt, "object" !== typeof nU || "object" !== typeof FU ? nU === FU : Mj(nU, FU) < mj);
      var nU, FU;
      return Mj(UU.position, jU.position) < mj && UU.fov === jU.fov && eU
    }
    class Fe {
      constructor(UU, jU, eU) {
        if (this.smooth = jU, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === UU.length) throw new Error("A camera path needs at least one keyframe");
        for (let pU = 1; pU < UU.length; pU++)
          if (!(UU[pU].timeMs > UU[pU - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = UU.map((UU => {
          var jU;
          return {
            timeMs: UU.timeMs,
            position: [...UU.position],
            keyframe: UU,
            easing: (0, wj.v)(null !== (jU = UU.easing) && void 0 !== jU ? jU : "linear")
          }
        }));
        const nU = this.nodes[0],
          FU = this.nodes[this.nodes.length - 1],
          OU = eU && this.nodes.length > 1;
        OU && !ne(nU.keyframe, FU.keyframe) && this.nodes.push({
          ...nU,
          timeMs: FU.timeMs + (FU.timeMs - nU.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = OU ? this.nodes[this.nodes.length - 1].timeMs - nU.timeMs : 0, this.prevNodes = this.nodes.map(((UU, jU) => this.neighbour(jU, -1))), this.nextNodes = this.nodes.map(((UU, jU) => this.neighbour(jU, 1))), this.prevGaps = this.prevNodes.map(((UU, jU) => UU >= 0 ? this.gapMs(jU, -1) : 0)), this.nextGaps = this.nextNodes.map(((UU, jU) => UU >= 0 ? this.gapMs(jU, 1) : 0)), this.velocities = this.nodes.map(((UU, jU) => {
          const eU = this.prevNodes[jU],
            nU = this.nextNodes[jU];
          return function(UU, jU, eU, nU, FU, OU) {
            if (OU[0] = 0, OU[1] = 0, OU[2] = 0, !UU && !eU) return OU;
            const pU = null !== UU && void 0 !== UU ? UU : Pj(null !== eU && void 0 !== eU ? eU : jU, jU),
              KU = null !== eU && void 0 !== eU ? eU : Pj(null !== UU && void 0 !== UU ? UU : jU, jU),
              TU = UU ? nU : FU,
              wU = eU ? FU : nU,
              qU = Mj(pU, jU),
              uU = Mj(jU, KU);
            if (qU < mj || uU < mj) return OU;
            const AU = Math.sqrt(qU),
              lU = Math.sqrt(uU),
              JU = (AU + lU) / (TU + wU);
            for (let WU = 0; WU < 3; WU++) {
              const UU = (jU[WU] - pU[WU]) / AU - (KU[WU] - pU[WU]) / (AU + lU) + (KU[WU] - jU[WU]) / lU;
              OU[WU] = UU * JU
            }
            return OU
          }(eU >= 0 ? this.nodes[eU].position : null, UU.position, nU >= 0 ? this.nodes[nU].position : null, this.prevGaps[jU], this.nextGaps[jU], [0, 0, 0])
        })), this.aim = new ee(this.nodes, this.velocities, this.prevNodes, this.nextNodes, jU)
      }
      sample(UU, jU, eU, nU) {
        const FU = this.findSegment(this.pathTime(UU));
        this.samplePosition(FU, nU.position), this.aim.sample(FU, jU, nU);
        const {
          beforeIndex: OU,
          afterIndex: pU
        } = FU;
        nU.fov = Ue(FU, OU >= 0 ? this.fovAt(OU, eU) : 0, this.fovAt(FU.index, eU), this.fovAt(FU.toIndex, eU), pU >= 0 ? this.fovAt(pU, eU) : 0, OU >= 0, pU >= 0)
      }
      pathTime(UU) {
        const jU = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || UU <= jU) return UU;
        const eU = UU - jU;
        return jU + eU - this.loopMs * Math.floor(eU / this.loopMs)
      }
      findSegment(UU) {
        const jU = this.nodes,
          eU = this.segment;
        let nU = eU.index;
        for (UU < jU[nU].timeMs && (nU = 0); nU < jU.length - 2 && jU[nU + 1].timeMs <= UU;) nU++;
        const FU = Math.min(nU + 1, jU.length - 1),
          OU = jU[FU].timeMs - jU[nU].timeMs;
        return eU.index = nU, eU.toIndex = FU, eU.segmentMs = OU, eU.u = OU > 0 ? (0, wj.r)((UU - jU[nU].timeMs) / OU, jU[nU].easing) : 1, eU.curved = this.smooth && OU > 0, eU.beforeIndex = this.prevNodes[nU], eU.afterIndex = this.nextNodes[FU], eU.beforeMs = this.prevGaps[nU], eU.afterMs = this.nextGaps[FU], eU
      }
      samplePosition(UU, jU) {
        const {
          fromTangent: eU,
          toTangent: nU,
          curved: FU
        } = UU, OU = this.nodes[UU.index].position, pU = this.nodes[UU.toIndex].position;
        xj(this.velocities[UU.index], OU, pU, UU.segmentMs, FU, eU), xj(this.velocities[UU.toIndex], OU, pU, UU.segmentMs, FU, nU);
        const KU = UU.u;
        for (let TU = 0; TU < 3; TU++) jU[TU] = FU ? sj(OU[TU], eU[TU], pU[TU], nU[TU], KU) : OU[TU] + (pU[TU] - OU[TU]) * KU
      }
      fovAt(UU, jU) {
        var eU;
        return null !== (eU = this.nodes[UU].keyframe.fov) && void 0 !== eU ? eU : jU
      }
      neighbour(UU, jU) {
        const eU = this.nodes.length - 1,
          nU = UU + jU;
        return nU >= 0 && nU <= eU ? nU : this.loopMs <= 0 || eU < 2 ? -1 : nU < 0 ? eU - 1 : 1
      }
      gapMs(UU, jU) {
        const eU = this.nodes.length - 1;
        if (1 === jU) {
          const jU = UU === eU ? 0 : UU;
          return this.nodes[jU + 1].timeMs - this.nodes[jU].timeMs
        }
        const nU = 0 === UU ? eU : UU;
        return this.nodes[nU].timeMs - this.nodes[nU - 1].timeMs
      }
    }

    function Oe(UU, jU, eU) {
      return null !== eU && Number.isFinite(eU) ? (UU.set(jU, eU), eU) : UU.get(jU)
    }
    class pe {
      constructor(UU) {
        this.Cu = UU, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = jU => UU.getEntityPosition(jU), this.readAimPoint = jU => UU.getEntityAimPoint(jU)
      }
      aimPoint(UU) {
        return "string" !== typeof UU ? Wj(UU, 3) ? UU : null : this.resolve(UU, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(UU) {
        const jU = "string" === typeof UU ? this.Cu.getEntityAimPoint(UU) : UU;
        return jU && Wj(jU, 3) ? jU : null
      }
      feetPosition(UU) {
        return this.resolve(UU, this.readFeet, this.lastFeet)
      }
      heading(UU) {
        const jU = Oe(this.lastHeadings, UU, this.Cu.getEntityHeading(UU));
        return void 0 !== jU ? jU : UU === this.Cu.localPlayerId ? 0 : this.heading(this.Cu.localPlayerId)
      }
      pitch(UU) {
        var jU;
        return null !== (jU = Oe(this.lastPitches, UU, this.Cu.getEntityPitch(UU))) && void 0 !== jU ? jU : 0
      }
      lookHeading(UU) {
        var jU;
        return null !== (jU = Oe(this.lastLookHeadings, UU, this.Cu.getEntityLookHeading(UU))) && void 0 !== jU ? jU : this.heading(UU)
      }
      resolve(UU, jU, eU) {
        const nU = jU(UU);
        let FU = eU.get(UU);
        return nU && Wj(nU, 3) ? (FU || (FU = [0, 0, 0], eU.set(UU, FU)), FU[0] = nU[0], FU[1] = nU[1], FU[2] = nU[2], FU) : FU || (UU === this.Cu.localPlayerId ? null : this.resolve(this.Cu.localPlayerId, jU, eU))
      }
    }
    const Ke = 20 * Math.PI / 180,
      Te = Math.cos(Ke);
    class we {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(UU, jU, eU, nU) {
        this.advance(nU);
        const FU = this.slice;
        UU < jU && (UU < this.nearest[FU] || !this.holdsAlong(FU, eU)) && (this.nearest[FU] = UU, this.nearestDir.set(eU, 3 * FU));
        let OU = Math.min(UU, jU);
        for (let TU = 0; TU < 8; TU++) this.nearest[TU] < OU && this.holdsAlong(TU, eU) && (OU = this.nearest[TU]);
        const pU = this.distance,
          KU = pU < 0 || OU <= pU ? OU : OU + (pU - OU) * Math.exp(-nU / 150);
        return jU - KU < .001 ? (this.reset(), jU) : (this.distance = KU, KU)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Ix(UU) {
        this.distance = UU.distance, this.nearest.set(UU.nearest), this.nearestDir.set(UU.nearestDir), this.slice = UU.slice, this.sliceLeftMs = UU.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(UU, jU) {
        const eU = 3 * UU;
        return jU[0] * this.nearestDir[eU] + jU[1] * this.nearestDir[eU + 1] + jU[2] * this.nearestDir[eU + 2] >= Te
      }
      advance(UU) {
        if (UU >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= UU; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function qe(UU) {
      return {
        heading: UU.heading,
        pitch: UU.pitch
      }
    }

    function ue(UU, jU) {
      Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) || (0, IU.n)(jU, UU)
    }

    function Ae(UU, jU, eU, nU, FU) {
      if (jU) return void(0, IU.r)(jU, FU);
      const OU = nU.aimPoint(eU);
      OU && (0, IU.v)(UU, OU, FU)
    }
    class le {
      constructor(UU, jU, eU, nU) {
        this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.base = qe(nU)
      }
      update(UU, jU, eU) {
        var nU;
        const FU = this.settings;
        lj(FU.position, eU.position), Ae(FU.position, FU.lookDirection, null !== (nU = FU.lookAt) && void 0 !== nU ? nU : this.Cu.localPlayerId, this.targets, this.base), jU.apply(this.base, eU), eU.fov = ij(FU, this.Cu)
      }
      continueFrom(UU) {
        UU instanceof le && (0, IU.n)(UU.base, this.base)
      }
      reset(UU) {
        ue(this.base, UU)
      }
    }
    class Je {
      constructor(UU, jU, eU, nU) {
        this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.xW = [0, 0, 0], this.started = !1, this.pull = new we, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new hj.c, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = qe(nU), this.goal = [...nU.position]
      }
      update(UU, jU, eU, nU) {
        var FU, OU;
        const pU = this.settings,
          KU = null !== (FU = pU.target) && void 0 !== FU ? FU : this.Cu.localPlayerId,
          TU = this.targets.feetPosition(KU),
          wU = "eye" === pU.anchor,
          qU = wU && !pU.lookDirection && void 0 === pU.lookAt;
        this.drag.update(nU);
        let uU = !1;
        var AU, lU;
        TU && (uU = this.foundFeet && Mj(this.lastFeet, TU) > 32 + .1 * UU, lj(TU, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (AU = wU ? this.targets.aimPoint(KU) : null) && void 0 !== AU ? AU : TU, KU), qU || this.drag.orbit(this.goal, null !== (lU = this.targets.aimPoint(KU)) && void 0 !== lU ? lU : TU));
        const JU = null !== (OU = pU.smoothMs) && void 0 !== OU ? OU : 0;
        !this.started || JU < 1 || uU ? (lj(this.goal, this.smoothed), this.xW.fill(0), this.started = !0) : gj(this.smoothed, this.xW, this.goal, JU, UU), uU && this.pull.reset(), lj(this.smoothed, eU.position);
        const WU = !0 === pU.avoidTerrain ? this.pullIn(KU, UU, eU) : 1;
        let aU = this.goal;
        if ("target" === pU.offsetSpace) aU = eU.position;
        else if (WU < 1) {
          aU = this.aimOrigin;
          for (let UU = 0; UU < 3; UU++) aU[UU] = eU.position[UU] + (this.goal[UU] - this.smoothed[UU]) * WU
        }
        if (qU) {
          const jU = this.targets.lookHeading(KU),
            eU = this.targets.pitch(KU),
            nU = 1 - Math.exp(-UU / 50),
            FU = (0, IU.w)(this.eyeHeading + (0, IU.z)(this.eyeHeading, jU) * nU),
            OU = this.eyePitch + (eU - this.eyePitch) * nU,
            pU = KU !== this.Cu.localPlayerId && Number.isFinite(FU) && Number.isFinite(OU) && !uU;
          this.eyeHeading = pU ? FU : (0, IU.w)(jU), this.eyePitch = pU ? OU : eU, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var zU;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ae(aU, pU.lookDirection, null !== (zU = pU.lookAt) && void 0 !== zU ? zU : KU, this.targets, this.base)
        }
        jU.apply(qU && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, eU), eU.fov = ij(pU, this.Cu)
      }
      continueFrom(UU) {
        UU instanceof Je && iU(UU.settings.target, this.settings.target) && ((0, IU.n)(UU.base, this.base), lj(UU.goal, this.goal), lj(UU.lastFeet, this.lastFeet), this.foundFeet = UU.foundFeet, lj(UU.smoothed, this.smoothed), lj(UU.xW, this.xW), this.started = UU.started, this.eyeHeading = UU.eyeHeading, this.eyePitch = UU.eyePitch, UU.settings.anchor === this.settings.anchor && this.drag.Ix(UU.drag), !0 === UU.settings.avoidTerrain && this.pull.Ix(UU.pull))
      }
      reset(UU) {
        ue(this.base, UU), this.xW.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(UU, jU, eU) {
        const nU = this.targets.aimPoint(UU),
          FU = eU.position,
          OU = nU ? Mj(nU, FU) : NaN;
        if (!nU || !(OU > 0)) return this.pull.reset(), 1;
        const pU = this.toCamera;
        for (let TU = 0; TU < 3; TU++) pU[TU] = (FU[TU] - nU[TU]) / OU;
        const KU = this.pull.update(function(UU, jU, eU, nU) {
          const FU = UU.raycastTerrain(jU, eU, nU);
          return null !== FU && Number.isFinite(FU) ? Math.min(nU, Math.max(0, FU - .2)) : nU
        }(this.Cu, nU, pU, OU), OU, pU, jU);
        if (KU >= OU) return 1;
        for (let TU = 0; TU < 3; TU++) FU[TU] = nU[TU] + pU[TU] * KU;
        return KU / OU
      }
      placeGoal(UU, jU) {
        const eU = this.settings.offset;
        let nU = eU[0],
          FU = eU[2];
        if ("target" === this.settings.offsetSpace) {
          const UU = this.targets.heading(jU),
            OU = Math.cos(UU),
            pU = Math.sin(UU);
          nU = eU[0] * OU + eU[2] * pU, FU = -eU[0] * pU + eU[2] * OU
        }
        this.goal[0] = UU[0] + nU, this.goal[1] = UU[1] + eU[1], this.goal[2] = UU[2] + FU
      }
    }
    class We {
      constructor(UU, jU, eU, nU) {
        var FU, OU;
        this.settings = UU, this.Cu = jU, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = UU.keyframes.length > 0 ? new Fe(UU.keyframes, null === (FU = UU.smooth) || void 0 === FU || FU, null !== (OU = UU.loop) && void 0 !== OU && OU) : null, this.base = Jj(nU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = UU => eU.aimPoint(UU)
      }
      update(UU, jU, eU) {
        this.elapsedMs += UU;
        const nU = ij(this.settings, this.Cu);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, nU, this.base) : this.base.fov = nU, lj(this.base.position, eU.position), eU.fov = this.base.fov, jU.apply(this.base, eU)
      }
      continueFrom(UU) {
        UU instanceof We && iU(UU.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = UU.elapsedMs, Jj(UU.base, this.base))
      }
      reset(UU) {
        ue(this.base, UU), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function ae(UU, jU) {
      return function(UU, jU) {
        return iU(UU, jU, yU)
      }(UU, jU)
    }
    class ze {
      constructor(UU, jU, eU) {
        var nU;
        this.settings = UU, this.Cu = jU, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const FU = null !== eU && eU.settings.mode === UU.mode,
          OU = FU ? eU.pose : jU.getDefaultPose();
        this.pose = Jj(OU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Jj(FU ? eU.lastGoodPose : OU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Cj(UU.playerLook), this.targets = null !== (nU = null === eU || void 0 === eU ? void 0 : eU.targets) && void 0 !== nU ? nU : new pe(jU);
        const pU = Jj(OU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        FU && eU.look.unapply(pU, pU), this.mode = function(UU, jU, eU, nU) {
          switch (UU.mode) {
            case "fixed":
              return new le(UU, jU, eU, nU);
            case "follow":
              return new Je(UU, jU, eU, nU);
            case "path":
              return new We(UU, jU, eU, nU);
            case "frame":
              return new Qj(UU, jU, eU, nU)
          }
        }(UU, jU, this.targets, pU), FU && (this.look.continueFrom(eU.look), this.mode.continueFrom(eU.mode))
      }
      update(UU, jU) {
        return this.look.update(UU, jU), this.mode.update(UU, this.look, this.pose, jU), aj(this.pose) ? Jj(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Jj(this.lastGoodPose, this.pose), this.mode.reset(aj(this.lastGoodPose) ? this.lastGoodPose : this.Cu.getDefaultPose())), this.pose
      }
    }

    function fe(UU) {
      return [0, 0, UU[2], UU[3]]
    }
    class te {
      constructor(UU) {
        this.Cu = UU, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new uj, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(UU) {
        const jU = function(UU) {
          if ("object" !== typeof UU || null === UU) return {
            mode: "default"
          };
          const jU = {
              blendInMs: Dj(UU.blendInMs, 0, gU),
              blendEasing: oj(UU.blendEasing),
              transition: Zj(UU.transition),
              letterbox: rj(UU.letterbox),
              hideHud: rj(UU.hideHud)
            },
            eU = {
              mode: "default",
              ...jU
            };
          if ("default" === UU.mode || "fixed" === UU.mode && !Wj(UU.position, 3)) return eU;
          const nU = {
            ...jU,
            fov: Dj(UU.fov, QU, CU),
            playerFacing: (FU = UU.playerFacing, fj.includes(FU) ? FU : void 0),
            playerLook: Ej(UU.playerLook)
          };
          var FU, OU, pU;
          switch (UU.mode) {
            case "fixed":
              return {
                ...UU, ...nU, position: Rj(UU.position), lookAt: Lj(UU.lookAt), lookDirection: Xj(UU.lookDirection)
              };
            case "follow":
              return {
                ...UU, ...nU, target: "string" === typeof UU.target ? UU.target : void 0, anchor: (pU = UU.anchor, tj.includes(pU) ? pU : void 0), lookAt: Lj(UU.lookAt), offset: (OU = UU.offset, Array.isArray(OU) ? [Hj(OU[0], -mU, mU, 0), Hj(OU[1], -mU, mU, 0), Hj(OU[2], -mU, mU, 0)] : [0, 0, 0]), lookDirection: Xj(UU.lookDirection), smoothMs: Dj(UU.smoothMs, 0, kU)
              };
            case "path":
              return {
                ...UU, ...nU, keyframes: Gj(UU.keyframes)
              };
            case "frame":
              return {
                ...UU, ...nU, targets: Nj(UU.targets), viewHeading: Dj(UU.viewHeading, -ej, ej), viewElevation: Dj(UU.viewElevation, 0, nj), padding: Dj(UU.padding, 0, jj), closestDistance: Dj(UU.closestDistance, 0, jj), furthestDistance: Dj(UU.furthestDistance, 0, jj), smoothMs: Dj(UU.smoothMs, 0, kU)
              };
            default:
              return eU
          }
        }(UU);
        if (iU(jU, this.pending ? this.pending.settings : this.settings)) return;
        const eU = ae(this.settings, jU);
        if (void 0 !== jU.transition && !eU) return this.pending = {
          settings: jU,
          shot: "default" === jU.mode ? null : new ze(jU, this.Cu, null)
        }, void this.fade.fadeOut(jU.transition);
        const nU = null !== this.pending;
        this.pending = null, !nU && eU || this.fade.fadeIn(MU), this.show(jU, !1)
      }
      show(UU, jU) {
        var eU, nU;
        if (iU(UU, this.settings)) return;
        const FU = !jU && ae(this.settings, UU);
        this.settings = UU;
        const OU = null !== this.blend && this.blend.elapsedMs > 0,
          pU = Jj(this.hasOutput ? this.output : this.Cu.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === UU.mode ? null : new ze(UU, this.Cu, jU ? null : this.shot), FU) return;
        const KU = jU || !this.shot && !this.hasOutput ? 0 : null !== (eU = UU.blendInMs) && void 0 !== eU ? eU : 0;
        if (KU <= 0) return void(this.blend = null);
        const TU = (0, wj.v)(null !== (nU = UU.blendEasing) && void 0 !== nU ? nU : "easeInOut");
        this.blend = {
          from: pU,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: KU,
          easing: OU ? fe(TU) : TU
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
      update(UU, jU) {
        const eU = Number.isFinite(UU) && UU > 0 ? UU : 0;
        if (this.fade.advance(eU) && null !== this.pending) {
          const {
            settings: UU
          } = this.pending;
          this.pending = null, this.show(UU, !0)
        }
        this.loadingPositions.length = 0;
        const nU = this.pending;
        if (null !== nU && void 0 !== nU && nU.shot) {
          const UU = "path" === nU.settings.mode ? 0 : eU;
          this.noteLoadingPosition(nU.shot.update(UU, Aj).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const FU = this.shot ? this.shot.update(eU, jU) : this.Cu.getDefaultPose();
        this.shot && this.noteLoadingPosition(FU.position);
        const OU = this.blend;
        if (!OU) return this.writeOutput(FU);
        OU.elapsedMs += eU;
        const pU = Math.min(1, OU.elapsedMs / OU.durationMs);
        if (OU.headingDelta = Number.isFinite(OU.headingDelta) ? (0, IU.A)(OU.headingDelta, FU.heading - OU.from.heading) : (0, IU.z)(OU.from.heading, FU.heading), function(UU, jU, eU, nU, FU) {
            for (let OU = 0; OU < 3; OU++) FU.position[OU] = UU.position[OU] + (jU.position[OU] - UU.position[OU]) * nU;
            FU.heading = (0, IU.w)(UU.heading + eU * nU), FU.pitch = UU.pitch + (jU.pitch - UU.pitch) * nU, FU.fov = UU.fov + (jU.fov - UU.fov) * nU
          }(OU.from, FU, OU.headingDelta, (0, wj.r)(pU, OU.easing), this.mixed), pU >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else OU.fromScripted && this.noteLoadingPosition(OU.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(UU) {
        if (UU.every(Number.isFinite)) {
          const jU = this.loadingPositions;
          jU.push(lj(UU, this.loadingSlots[jU.length]))
        }
      }
      writeOutput(UU) {
        const jU = this.output;
        aj(UU) ? Jj(UU, jU) : this.hasOutput || Jj(this.Cu.getDefaultPose(), jU), jU.pitch = (0, IU.m)(jU.pitch);
        const eU = this.Cu.getDefaultFov(),
          nU = Number.isFinite(eU) && eU > 0 && eU < 180,
          FU = nU ? Math.min(QU, eU) : QU,
          OU = nU ? Math.max(CU, eU) : CU;
        return jU.fov = Number.isFinite(jU.fov) ? Math.min(OU, Math.max(FU, jU.fov)) : OU, this.hasOutput = !0, jU
      }
    }
    var He = eU(44159),
      De = eU(4307);

    function Re(UU) {
      if (!cj(UU)) return null;
      const jU = Number(UU);
      return (0 | jU) === jU ? jU : null
    }
    class Le {
      constructor(UU) {
        this.api = UU, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.nn = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = WU.cd, this.localName = String(WU.cd)
      }
      readView() {
        this.defaultPoseRead = !1, this.nn = null;
        const UU = this.api.queries.directorView() >= WU.xb.BYTES ? this.api.scratchData(WU.xb.BYTES, "the director's view") : null;
        null !== UU && (this.defaultFov = (0, YU.s)(WU.xb.fov(UU, 0)), this.baseFov = (0, YU.s)(WU.xb.baseFov(UU, 0)), this.aspect = WU.xb.aspect(UU, 0), this.bodyHeading = WU.xb.bodyHeading(UU, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(UU) {
        this.viewHeading = UU
      }
      get localPlayerId() {
        const UU = WU.u.localId(this.api.apiView, 0);
        return UU !== this.localId && (this.localId = UU, this.localName = String(UU)), this.localName
      }
      getEntityPosition(UU) {
        return this.readEntity(UU) ? this.entityFeet : null
      }
      getEntityAimPoint(UU) {
        return this.readEntity(UU) ? this.entityAim : null
      }
      getEntityHeading(UU) {
        const jU = Re(UU);
        if (null === jU) return null;
        const eU = WU.u.localId(this.api.apiView, 0);
        return jU === eU && eU !== WU.cd ? this.viewHeading : this.readEntity(UU) ? this.entityHeading : null
      }
      getEntityPitch(UU) {
        return this.readEntity(UU) ? this.entityPitch : null
      }
      getEntityLookHeading(UU) {
        return this.readEntity(UU) ? this.entityLookHeading : null
      }
      raycastTerrain(UU, jU, eU) {
        const nU = this.api.queries.cameraSweep(UU[0], UU[1], UU[2], jU[0], jU[1], jU[2], eU);
        return nU < eU - 1e-6 ? nU : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const UU = this.defaultPose;
        UU.fov = this.defaultFov;
        const jU = this.api.queries.directorDefaultPose() >= WU.pb.BYTES ? this.api.scratchData(WU.pb.BYTES, "the director's default pose") : null;
        if (null === jU) return UU;
        for (let eU = 0; eU < 3; eU++) UU.position[eU] = WU.pb.eye(jU, 0, eU);
        return UU.heading = WU.pb.heading(jU, 0), UU.pitch = WU.pb.pitch(jU, 0), UU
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
      readEntity(UU) {
        const jU = Re(UU);
        if (null === jU) return !1;
        if (jU === this.nn) return this.entityLive;
        this.nn = jU;
        const eU = this.api.queries.directorEntity(jU) >= WU.rb.BYTES ? this.api.scratchData(WU.rb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== eU, null === eU) return !1;
        for (let OU = 0; OU < 3; OU++) this.entityFeet[OU] = WU.rb.feet(eU, 0, OU), this.entityAim[OU] = this.entityFeet[OU];
        this.entityAim[1] += WU.rb.eyeHeight(eU, 0), this.entityHeading = WU.rb.heading(eU, 0);
        const nU = WU.rb.pitch(eU, 0);
        this.entityPitch = Number.isNaN(nU) ? null : nU;
        const FU = WU.rb.lookHeading(eU, 0);
        return this.entityLookHeading = Number.isNaN(FU) ? null : FU, !0
      }
    }
    const Se = {
        mode: "default"
      },
      ce = {
        show: () => {},
        clear: () => {}
      };

    function Ne() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Xe {
      constructor(UU) {
        this.options = UU, this.Cu = void 0, this.director = void 0, this.latest = Se, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          mI: 0,
          nG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = WU.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.QA = new Int32Array(3 * WU.Td), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * WU.Td), this.Cu = new Le(UU.api), this.director = new te(this.Cu)
      }
      settingsChanged(UU) {
        let jU = Se;
        if (UU.length > 0) try {
          jU = (0, He.c)(UU)
        } catch {}
        this.latest = jU, this.pending = jU
      }
      call(UU, jU, eU, nU, FU, OU) {
        var pU, KU;
        this.holding = !1;
        const TU = this.answeredPose && 0 === (nU & WU.vb.Held);
        let wU;
        try {
          wU = this.answer(UU, jU, eU, nU, FU, OU), this.threw = !1
        } catch (qU) {
          this.options.reportError(qU);
          wU = !this.threw && this.answeredPose && !TU ? this.sendLastPose() : WU.nb.None, this.threw = !0
        }
        return this.answeredPose = wU !== WU.nb.None, this.holding = this.answeredPose && !TU, null === (pU = (KU = this.options).showFacing) || void 0 === pU || pU.call(KU, this.holding ? this.facing : null), wU
      }
      holdsView() {
        return this.holding
      }
      answer(UU, jU, eU, nU, FU, OU) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Cu: pU
        } = this;
        pU.readView();
        if (0 !== (nU & WU.vb.Held) || pU.setViewHeading((0, IU.w)(pU.bodyHeading)), void 0 !== this.pending) {
          const UU = this.pending;
          this.pending = void 0, this.director.setSettings(UU), this.syncShownSettings()
        }
        this.readLook((0, De.c)(jU), (0, De.c)(eU), nU, (0, De.c)(FU), (0, De.c)(OU));
        const KU = this.director.update(UU / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !KU) return WU.nb.None;
        const TU = this.lastPose;
        return lj(KU.position, TU.position), TU.heading = (0, IU.w)(KU.heading), TU.pitch = (0, IU.m)(KU.pitch), TU.fovRadians = (0, YU.g)(KU.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return WU.nb.Pose;
        switch (this.facing) {
          case "camera":
            return WU.nb.FaceCamera;
          case "cursor":
            return WU.nb.FaceCursor;
          default:
            return WU.nb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: UU,
          heading: jU,
          pitch: eU,
          fovRadians: nU
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(UU[0], UU[1], UU[2], jU, eU, nU) ? WU.nb.None : this.lastAnswer
      }
      afterFrame(UU) {
        UU ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Se, this.idle()
      }
      restart() {
        const UU = this.holding;
        this.idle(), this.holding = UU
      }
      idle() {
        var UU, jU;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new te(this.Cu), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (UU = (jU = this.options).showFacing) || void 0 === UU || UU.call(jU, null), this.setCentres(0)
      }
      syncShownSettings() {
        const UU = this.director.getSettings();
        if (UU === this.shownSettings) return;
        this.shownSettings = UU;
        const jU = function(UU) {
          var jU;
          const eU = "default" === UU.mode ? "movement" : null !== (jU = UU.playerFacing) && void 0 !== jU ? jU : "movement";
          return "cursor" === eU ? {
            facing: eU,
            mouseTurns: null
          } : {
            facing: eU,
            mouseTurns: "default" !== UU.mode && void 0 !== UU.playerLook ? "look" : "view"
          }
        }(UU);
        this.facing = jU.facing, this.mouseTurns = jU.mouseTurns
      }
      readLook(UU, jU, eU, nU, FU) {
        const OU = this.look;
        (0, hj.j)(OU);
        const pU = 0 !== (eU & WU.vb.LookPointed);
        if (null === this.mouseTurns && !pU) return OU.mI = 0, OU.nG = 0, void(OU.pointedAt = void 0);
        let KU;
        pU && (this.pointedAt.heading = nU, this.pointedAt.pitch = FU, KU = this.pointedAt);
        const {
          Cu: TU
        } = this;
        TU.setViewHeading(function(UU, jU, eU, nU, FU, OU) {
          return OU.mI = 0, OU.nG = 0, OU.pointedAt = void 0, void 0 !== nU ? FU ? (OU.pointedAt = nU, UU) : (0, IU.w)(nU.heading) : FU ? (OU.mI = jU, OU.nG = eU, UU) : (0, IU.w)(UU + jU)
        }(TU.getViewHeading(), UU, jU, KU, "look" === this.mouseTurns, OU))
      }
      writeCentres(UU) {
        const jU = this.next,
          eU = Math.min(UU.length, WU.Td);
        for (let nU = 0; nU < eU; nU++)
          for (let eU = 0; eU < 3; eU++) jU[3 * nU + eU] = Math.floor(UU[nU][eU] / WU.C);
        this.setCentres(eU)
      }
      setCentres(UU) {
        const {
          QA: jU,
          next: eU
        } = this;
        let nU = UU === this.centresLen;
        for (let FU = 0; nU && FU < 3 * UU; FU++) nU = jU[FU] === eU[FU];
        nU || (jU.fill(0), jU.set(eU.subarray(0, 3 * UU)), this.centresLen = UU, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const UU = this.options.cmd();
        null !== UU && (0, WU.Nf)(UU, 0, this.QA, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = (eU = this.options).screen) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : ce
      }
      hidden() {
        var UU;
        return (null !== (UU = this.options.isPageHidden) && void 0 !== UU ? UU : Ne)()
      }
      now() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = (eU = this.options).now) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : performance.now()
      }
    }
    var oe = eU(938);
    var Ee = eU(41934);
    const Be = WU.C * WU.C * WU.C,
      Ze = Math.log2(WU.C),
      re = WU.C - 1,
      Ye = 65535,
      Ie = WU.T.BYTES / 4,
      Ge = new Uint16Array(Be);

    function he(UU, jU, eU) {
      return UU * WU.C * WU.C + jU * WU.C + eU
    }
    class Ve {
      constructor(UU) {
        this.chunk = UU
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(UU, jU, eU) {
        return he(UU, jU, eU)
      }
    }
    class ye {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class ie {
      constructor(UU, jU, eU, nU) {
        this.table = UU, this.slot = jU, this.generation = eU, this.epoch = nU, this.EA = new Ve(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ge, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get VjU() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get HW() {
        const UU = this.gameVoxels(),
          jU = this.layers ??= new Uint16Array(WU.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let eU = 0; 0 !== this.staleLayers; eU++) {
          const nU = 1 << eU;
          0 !== (this.staleLayers & nU) && (this.staleLayers &= ~nU, jU[eU] = ge(UU, eU))
        }
        return jU
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const UU = this.voxelData(),
          jU = this.writes;
        if (null === jU || 0 === jU.ids.size) return UU;
        if (jU.from !== UU) {
          const eU = jU.patched ??= new Uint16Array(Be);
          eU.set(UU);
          for (const [UU, nU] of jU.ids) eU[UU] = nU;
          jU.from = UU
        }
        return jU.patched
      }
      written(UU) {
        var jU;
        return null === (jU = this.writes) || void 0 === jU ? void 0 : jU.ids.get(UU)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(UU, jU, eU) {
        const nU = this.writes ??= new ye;
        nU.ids.set(UU, jU), eU && nU.cleared.add(UU), null !== nU.from && (nU.patched[UU] = jU);
        const FU = 1 << (UU >> Ze & re);
        nU.layers |= FU, this.staleLayers |= FU, this.writeCount++
      }
      clearWrites() {
        const UU = this.writes;
        null !== UU && (this.staleLayers |= UU.layers, UU.ids.clear(), UU.cleared.clear(), UU.layers = 0, UU.from = null)
      }
      dataCleared(UU) {
        var jU;
        return !0 === (null === (jU = this.writes) || void 0 === jU ? void 0 : jU.cleared.has(UU))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const UU = this.table.slotWords(),
          jU = this.slot * Ie;
        if (this.epoch !== this.table.epoch || jU + Ie > UU.length || 0 === UU[jU + 3] || UU[jU + 2] !== this.generation) return this.data = Ge, this.dataPtr = 0, Ge;
        this.version = UU[jU + 1];
        const eU = UU[jU + 0],
          nU = UU.buffer;
        return eU === this.dataPtr && nU === this.dataBuffer || (this.dataPtr = eU, this.dataBuffer = nU, this.data = this.table.voxelsAt(nU, eU)), this.data
      }
    }

    function ge(UU, jU) {
      const eU = UU[jU * WU.C];
      for (let nU = 0; nU < WU.C; nU++) {
        const FU = he(nU, jU, 0);
        for (let jU = 0; jU < WU.C; jU++)
          if (UU[FU + jU] !== eU) return Ye
      }
      return eU
    }
    const Qe = new Uint32Array(0);

    function Ce(UU, jU, eU) {
      return he(UU & re, jU & re, eU & re)
    }
    class me {
      constructor(UU, jU) {
        this.memory = UU, this.apiView = jU, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Qe, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Qe, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(UU, jU, eU, nU, FU, OU) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, OU === WU.W.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (OU !== WU.W.Stored && OU !== WU.W.Unloaded) throw new JU.b(`ChunkSlot flags ${OU}`);
        const pU = (0, Ee.e)(UU, jU, eU);
        if (pU < 0) return;
        if (OU === WU.W.Unloaded) return void this.chunks.delete(pU);
        const KU = this.chunks.get(pU);
        (null === KU || void 0 === KU ? void 0 : KU.slot) === nU && KU.generation === FU || this.chunks.set(pU, new ie(this, nU, FU, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const UU = this.apiView(),
          jU = WU.u.chunkSlotsPtr(UU, 0),
          eU = WU.u.chunkSlotsLen(UU, 0);
        jU === this.slotsPtr && eU === this.slotsLen || (this.slotsPtr = jU, this.slotsLen = eU, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const UU = this.apiView(),
          jU = WU.u.walkThroughPtr(UU, 0),
          eU = WU.u.walkThroughLen(UU, 0);
        jU === this.walkPtr && eU === this.walkLen || (this.walkPtr = jU, this.walkLen = eU, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const UU of this.written) UU.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const UU = this.memory().buffer;
        var jU;
        UU !== this.slotsBuffer && (this.slotsBuffer = UU, this.slots = null !== (jU = (0, JU.m)(Uint32Array, UU, this.slotsPtr, this.slotsLen * Ie, "the chunk directory")) && void 0 !== jU ? jU : Qe);
        return this.slots
      }
      voxelsAt(UU, jU) {
        try {
          var eU;
          return null !== (eU = (0, JU.m)(Uint16Array, UU, jU, Be, "a chunk's voxels")) && void 0 !== eU ? eU : Ge
        } catch (nU) {
          if (!(nU instanceof JU.b)) throw nU;
          return this.corruption ??= nU, Ge
        }
      }
      chunk(UU, jU, eU) {
        var nU;
        return null !== (nU = this.chunks.get((0, Ee.e)(UU, jU, eU))) && void 0 !== nU ? nU : null
      }
      isLoaded(UU, jU, eU) {
        return void 0 !== this.chunkAt(Math.floor(UU), Math.floor(jU), Math.floor(eU))
      }
      Qq(UU, jU, eU) {
        var nU;
        const FU = Math.floor(UU),
          OU = Math.floor(jU),
          pU = Math.floor(eU),
          KU = this.chunkAt(FU, OU, pU);
        if (!KU) return 0;
        const TU = Ce(FU, OU, pU);
        return null !== (nU = KU.written(TU)) && void 0 !== nU ? nU : KU.voxelData()[TU]
      }
      setOverlay(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const OU = this.chunkAt(UU, jU, eU);
        return !!OU && (OU.hasWrites() || this.written.push(OU), OU.write(Ce(UU, jU, eU), nU, FU), !0)
      }
      version(UU, jU, eU) {
        var nU, FU;
        return null !== (nU = null === (FU = this.chunks.get((0, Ee.e)(UU, jU, eU))) || void 0 === FU ? void 0 : FU.VjU) && void 0 !== nU ? nU : null
      }
      scan(UU, jU, eU, nU, FU, OU, pU, KU) {
        const TU = WU.C;
        let wU = 0;
        for (let qU = Math.floor(jU / TU); qU * TU < FU; qU++) {
          const uU = qU * TU,
            AU = Math.min(FU - uU, TU);
          for (let FU = Math.floor(UU / TU); FU * TU < nU; FU++) {
            const lU = FU * TU,
              JU = Math.min(nU - lU, TU);
            for (let nU = Math.floor(eU / TU); nU * TU < OU; nU++) {
              const WU = this.chunks.get((0, Ee.e)(FU, qU, nU));
              if (!WU) continue;
              const aU = nU * TU,
                zU = Math.max(eU - aU, 0),
                fU = Math.min(OU - aU, TU),
                tU = WU.HW,
                HU = WU.gameVoxels();
              for (let eU = Math.max(jU - uU, 0); eU < AU; eU++) {
                const jU = tU[eU];
                if (jU === Ye || 0 !== pU[jU]) {
                  wU++;
                  for (let jU = Math.max(UU - lU, 0); jU < JU; jU++) {
                    const UU = he(jU, eU, 0);
                    for (let nU = zU; nU < fU; nU++) {
                      const FU = HU[UU + nU];
                      0 !== pU[FU] && KU.push(lU + jU, uU + eU, aU + nU, FU)
                    }
                  }
                }
              }
            }
          }
        }
        return wU
      }
      columnTops(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        ! function(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
          const uU = oe.g.ou,
            AU = FU - eU;
          let lU = AU * (OU - nU);
          wU.fill(0, 0, lU);
          for (let JU = Math.floor((KU - 1) / uU);
            (JU + 1) * uU > pU; JU--) {
            const WU = JU * uU;
            for (let aU = Math.floor(eU / uU); aU * uU < FU; aU++) {
              const zU = aU * uU,
                fU = Math.max(eU - zU, 0),
                tU = Math.min(FU - zU, uU);
              for (let FU = Math.floor(nU / uU); FU * uU < OU; FU++) {
                const HU = UU(aU, JU, FU);
                if (!HU) continue;
                const DU = FU * uU,
                  RU = Math.max(nU - DU, 0),
                  LU = Math.min(OU - DU, uU),
                  SU = HU.HW,
                  cU = HU.EA,
                  NU = cU.data;
                for (let UU = Math.min(KU - 1 - WU, uU - 1); UU >= Math.max(pU - WU, 0); UU--) {
                  const FU = SU[UU],
                    OU = FU === jU;
                  if (OU || 0 !== TU[FU]) {
                    for (let jU = fU; jU < tU; jU++)
                      for (let pU = RU; pU < LU; pU++) {
                        const KU = (DU + pU - nU) * AU + zU + jU - eU;
                        if (0 !== wU[KU]) continue;
                        const uU = OU ? NU[cU.index(jU, UU, pU)] : FU;
                        0 !== TU[uU] && (wU[KU] = uU, qU[KU] = WU + UU, lU--)
                      }
                    if (0 === lU) return
                  }
                }
              }
            }
          }
        }(((UU, jU, eU) => {
          var nU;
          return null !== (nU = this.chunks.get((0, Ee.e)(UU, jU, eU))) && void 0 !== nU ? nU : null
        }), Ye, UU, jU, eU, nU, FU, OU, pU, KU, TU)
      }
      dataCleared(UU, jU, eU) {
        var nU;
        const FU = Math.floor(UU),
          OU = Math.floor(jU),
          pU = Math.floor(eU);
        return !0 === (null === (nU = this.chunkAt(FU, OU, pU)) || void 0 === nU ? void 0 : nU.dataCleared(Ce(FU, OU, pU)))
      }
      isWalkThrough(UU) {
        if (!Number.isInteger(UU) || UU < 0 || UU > 65535) return !1;
        const jU = this.walkWords(),
          eU = UU >>> 5;
        return eU < jU.length && 1 === (jU[eU] >>> (31 & UU) & 1)
      }
      walkWords() {
        const UU = this.memory().buffer;
        var jU;
        UU !== this.walkBuffer && (this.walkBuffer = UU, this.walk = null !== (jU = (0, JU.m)(Uint32Array, UU, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== jU ? jU : Qe);
        return this.walk
      }
      chunkAt(UU, jU, eU) {
        if ((0 | UU) !== UU || (0 | jU) !== jU || (0 | eU) !== eU) return;
        const nU = (0, Ee.e)(UU >> Ze, jU >> Ze, eU >> Ze);
        return nU !== this.lastKey && (this.lastKey = nU, this.lastChunk = this.chunks.get(nU)), this.lastChunk
      }
    }
    var ke = eU(46753),
      se = eU(45605),
      be = eU(45716),
      Me = eU(38984),
      xe = eU(15),
      ve = eU(46759),
      Pe = eU(42474),
      de = eU(39323),
      Un = eU(46763);
    const jn = {
        now: () => performance.now(),
        after: (UU, jU) => {
          const eU = setTimeout(jU, UU);
          return () => {
            clearTimeout(eU)
          }
        }
      },
      en = Un.d / Un.g * 1e3 + 200;
    class nn {
      constructor(UU, jU, eU) {
        this.send = UU, this.isSuspended = jU, this.clock = eU, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(UU, jU) {
        const eU = (0, Un.k)(UU, jU);
        null !== eU && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(UU)}: 100 are already waiting to be sent`) : (this.held.push({
          message: eU,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(eU))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Un.d || this.clock.now() - this.sentAt[0] >= en
      }
      sendNow(UU) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Un.d && this.sentAt.shift(), this.send(UU)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Un.e) return;
        const UU = this.held.map((UU => {
          let {
            message: jU
          } = UU;
          return jU.tq
        }));
        this.held.length = 0, console.warn(`Dropping ${UU.length} game messages, the oldest held over ${Un.e} ms: ${JSON.stringify(UU)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const UU = this.isSuspended() ? 250 : this.sentAt[0] + en - this.clock.now();
        this.cancelFlush = this.clock.after(UU, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const UU = this.held[0];
            this.held.shift(), this.sendNow(UU.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Fn = eU(4409),
      On = eU.n(Fn);
    const pn = [1, 1, 1];

    function Kn(UU) {
      if (!UU) return [...pn];
      try {
        const [jU, eU, nU] = On()(UU).rgb().array();
        return [jU / 255, eU / 255, nU / 255]
      } catch (jU) {
        return console.warn(`Invalid groundArrowPath colour "${UU}":`, jU), [...pn]
      }
    }
    var Tn = eU(38980),
      wn = eU(38969);
    const qn = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      un = [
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
      An = un.map((UU => {
        let [jU] = UU;
        return jU
      })),
      Jn = Uint8Array.from(un, (UU => {
        let [, jU] = UU;
        return jU
      })),
      Wn = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      an = 8,
      zn = [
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
    var fn = eU(13538),
      tn = eU(38949),
      Hn = eU(1731),
      Dn = eU(38974);
    const Rn = "waterEnter",
      Ln = "waterDive",
      Sn = "waterSwim",
      cn = "waterUnder",
      Nn = "waterMove",
      Xn = "waterBubble",
      En = [cn, Nn],
      Bn = [Rn, Ln, Sn, Xn, ...En];
    var Zn = eU(38947),
      rn = eU(966);
    class Yn {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rn.c;
        this.sound = UU, this.onError = jU, this.idle = eU, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = UU => {
          this.cancelIdle = null;
          try {
            if (UU.timeRemaining() >= 1) {
              let UU = this.queue.shift();
              for (; void 0 !== UU && !this.load(UU);) UU = this.queue.shift()
            }
          } catch (jU) {
            this.onError(jU)
          } finally {
            this.schedule()
          }
        }
      }
      preload(UU) {
        const jU = [...UU].sort(((UU, jU) => UU - jU));
        for (const eU of jU) this.asked.has(eU) || (this.asked.add(eU), this.queue.push(eU));
        this.schedule()
      }
      cancel() {
        var UU;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(UU) {
        const jU = this.sound(UU, !1),
          eU = this.sound(UU, !0),
          [nU, FU] = "unloaded" === jU.state() && "unloaded" !== eU.state() ? [eU, jU] : [jU, eU],
          OU = this.gen,
          pU = () => {
            try {
              OU === this.gen && "unloaded" === FU.state() && FU.load()
            } catch (UU) {
              this.onError(UU)
            }
          },
          KU = nU.state();
        return "unloaded" === KU ? (nU.once("load", pU), nU.load(), !0) : "unloaded" === FU.state() && ("loading" === KU ? (nU.once("load", pU), !1) : (FU.load(), !0))
      }
    }
    var In = eU(44317);

    function Gn(UU) {
      var jU;
      const eU = function(UU) {
        let jU = 0,
          eU = An.length;
        for (; jU < eU;) {
          const nU = jU + eU >>> 1;
          An[nU] < UU ? jU = nU + 1 : eU = nU
        }
        return jU
      }(UU);
      if ("" === UU || null === (jU = An[eU]) || void 0 === jU || !jU.startsWith(UU)) return null;
      if (An[eU] === UU) return [eU, 1];
      let nU = eU + 1;
      for (; nU < An.length && An[nU].startsWith(UU);) nU++;
      return [eU, nU - eU]
    }

    function hn(UU) {
      let [jU, eU] = UU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === eU ? jU : jU + Math.floor(nU() * eU)
    }

    function Vn(UU) {
      for (const jU of zn)
        if (jU[0] <= UU && UU < jU[0] + jU[1]) return jU;
      return null
    }

    function yn(UU) {
      const jU = [];
      for (const eU of UU) {
        const UU = Gn(eU);
        if (null !== UU)
          for (let eU = UU[0]; eU < UU[0] + UU[1]; eU++) jU.push(eU)
      }
      return jU
    }

    function gn(UU) {
      const jU = [];
      for (let eU = 0; eU < Jn.length; eU++) Jn[eU] === UU && jU.push(eU);
      return jU
    }
    const Qn = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Cn = oe.g.Tl * oe.g.playerEyeToHeightRatio,
      mn = [0, 0, -1, 0, 1, 0],
      kn = qn.indexOf("note");

    function sn(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }
    class bn {
      constructor(UU, jU, eU, nU, FU) {
        this.group = UU, this.loudness = jU, this.startMs = eU, this.howl = nU, this.host = FU, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const UU = this.host.alive(this.id);
        return UU ? 1e3 * this.howl.duration(this.id) / UU.rate : 0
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
    class Mn {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          nU = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = UU, this.listener = jU, this.now = eU, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Zn.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: UU => this.aliveVoice(UU),
          started: UU => this.started.has(UU),
          drop: UU => {
            var jU;
            null === (jU = this.live.get(UU)) || void 0 === jU || jU.howl.stop(UU), this.forget(UU)
          }
        }, this.handlers = {
          playSound: (UU, jU, eU, nU, FU, OU, pU, KU, TU) => {
            if (nU >= An.length) return;
            const wU = 0 !== (FU & WU.be.Loop);
            (0, Hn.k)("audio") && An[nU].startsWith("water") && (0, Hn.h)("audio", `water: play ${An[nU]} volume ${pU.toFixed(2)}${wU?" loop":""}${FU&WU.be.TwoD?"":" spatial (not the local player's)"}`), FU & WU.be.TwoD ? this.start(nU, !1, pU, OU, KU, wU, Vn(nU)) : this.startSpatial(nU, pU, OU, KU, wU, UU, jU, eU, TU, this.earDistSq(UU, jU, eU), Vn(nU))
          },
          soundPos: (UU, jU, eU, nU) => {
            const FU = this.core.get(nU);
            var OU;
            void 0 !== FU && (null === (OU = this.live.get(FU)) || void 0 === OU || OU.howl.pos(eU, jU, UU, FU))
          },
          soundSet: (UU, jU, eU, nU) => {
            const FU = this.core.get(UU),
              OU = void 0 === FU ? void 0 : this.live.get(FU);
            void 0 !== FU && OU && (this.setRel(FU, jU), OU.rate = eU, OU.howl.rate(eU, FU), OU.spatial && OU.howl.pannerAttr({
              refDistance: nU
            }, FU))
          },
          soundFade: (UU, jU, eU, nU) => {
            const FU = this.core.get(UU);
            void 0 !== FU && this.fade(FU, jU, eU, 0 !== (nU & WU._d.StopAfter))
          },
          soundStop: UU => {
            const jU = this.core.get(UU);
            var eU;
            void 0 !== jU && (null === (eU = this.live.get(jU)) || void 0 === eU || eU.howl.stop(jU), this.forget(jU))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Yn(((UU, jU) => this.howl(UU, jU)), (UU => {
          this.errors++, console.error("Audio preload failed", UU)
        }), nU)
      }
      preload(UU) {
        this.loader.preload(UU)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let UU = 0; UU < An.length; UU++) {
          if (tn.d.has(qn[Jn[UU]])) continue;
          const jU = [];
          for (const eU of [!1, !0]) {
            const nU = xn(UU, eU),
              FU = this.howls.get(nU);
            void 0 !== FU && "loading" !== FU.state() && jU.push({
              key: nU,
              howl: FU
            })
          }
          if (jU.some((UU => {
              let {
                howl: jU
              } = UU;
              return "loaded" === jU.state()
            })))
            for (const {
                key: UU,
                howl: eU
              }
              of jU) this.howls.delete(UU), "loaded" === eU.state() ? (0, fn.f)(eU) : eU.unload()
        }
      }
      onAudioEvent(UU, jU, eU, nU) {
        if (UU < WU.p.PlaySound || UU > WU.p.SoundReset) return !1;
        try {
          return (0, WU.ke)(UU, jU, eU, nU, this.handlers)
        } catch (FU) {
          return this.errors++, console.error("Audio event failed", FU), !0
        }
      }
      applyListener(UU) {
        const jU = 0 !== WU.w.underwater(UU, 0);
        jU !== this.underwater && (this.underwater = jU, this.listener.muffle(jU));
        const eU = 0 !== WU.w.waterNear(UU, 0);
        if (eU !== this.waterNear && (this.waterNear = eU, eU)) try {
          for (const UU of yn(En)) {
            const jU = this.howl(UU, !1);
            "unloaded" === jU.state() && jU.load()
          }
        } catch (OU) {
          this.errors++, console.error("Audio preload failed", OU)
        }
        const nU = this.nextPose;
        for (let pU = 0; pU < 3; pU++) nU[2 - pU] = WU.w.listener(UU, 0, pU), nU[5 - pU] = WU.w.forward(UU, 0, pU), nU[8 - pU] = WU.w.up(UU, 0, pU);
        0 === nU[3] && 0 === nU[4] && 0 === nU[5] && nU.set(this.posed ? this.pose.subarray(3) : mn, 3);
        for (let pU = 0; pU < 9; pU++)
          if (!Number.isFinite(nU[pU])) return;
        const FU = this.pose;
        if (this.posed) {
          let UU = !0;
          for (let jU = 0; jU < 9 && UU; jU++) UU = nU[jU] === FU[jU];
          if (UU) return
        }
        this.listener.apply(nU) && (FU.set(nU), this.posed = !0)
      }
      playGame(UU, jU, eU, nU, FU, OU, pU) {
        const KU = Gn(UU);
        if (null === KU) return In.b;
        const TU = hn(KU),
          wU = KU[1] > 1 ? KU : null;
        if (!eU) {
          const {
            howl: UU,
            id: eU
          } = this.start(TU, !1, jU, 0, 1, pU, wU);
          return this.gameSound(UU, eU, !1)
        }
        const qU = eU[0],
          uU = eU[1] + Cn,
          AU = eU[2];
        if (!Number.isFinite(qU) || !Number.isFinite(uU) || !Number.isFinite(AU)) return In.b;
        let lU;
        if (nU) {
          const UU = qU - nU[0],
            jU = uU - nU[1],
            eU = AU - nU[2];
          if (lU = UU * UU + jU * jU + eU * eU, lU > FU * FU) return In.b
        } else lU = this.earDistSq(qU, uU, AU);
        const JU = this.startSpatial(TU, jU, 0, 1, pU, qU, uU, AU, OU, lU, wU);
        return JU ? this.gameSound(JU.howl, JU.id, !0) : In.b
      }
      setMaster(UU, jU) {
        this.level = sn(UU);
        const eU = jU ? this.level : 0;
        if (eU !== this.master) {
          this.master = eU;
          for (const [UU, jU] of this.live) jU.fadeMs = 0, jU.gain = jU.rel * this.master, (0, fn.c)(jU.howl, jU.gain, UU)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const jU of [...this.core.values()]) {
          var UU;
          null === (UU = this.live.get(jU)) || void 0 === UU || UU.howl.stop(jU)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [UU, jU] of [...this.live]) jU.howl.stop(UU), this.forget(UU);
        this.core.clear()
      }
      gameSound(UU, jU, eU) {
        const nU = {
          stop: () => (this.live.has(jU) && UU.stop(jU), nU),
          fade: (UU, eU, FU) => {
            var OU, pU;
            const KU = this.level > 0 ? eU / this.level : eU > 0 && null !== (OU = null === (pU = this.live.get(jU)) || void 0 === pU ? void 0 : pU.rel) && void 0 !== OU ? OU : 0;
            return this.fade(jU, KU, FU, !1), nU
          },
          rate: eU => {
            const FU = this.live.get(jU);
            return FU && (FU.rate = function(UU) {
              return UU > 0 && UU < 1 / 0 ? UU : 1
            }(eU), UU.rate(FU.rate, jU)), nU
          },
          getVolume: () => {
            var UU, eU;
            return (null !== (UU = null === (eU = this.live.get(jU)) || void 0 === eU ? void 0 : eU.rel) && void 0 !== UU ? UU : 0) * this.level
          },
          getRelativeVolume: () => {
            var UU, eU;
            return null !== (UU = null === (eU = this.live.get(jU)) || void 0 === eU ? void 0 : eU.rel) && void 0 !== UU ? UU : 0
          },
          setRelativeVolume: UU => (this.setRel(jU, UU), nU),
          setPannerAttr: FU => {
            if (eU && this.live.has(jU)) {
              const eU = {
                ...Qn,
                refDistance: Me.e
              };
              for (const [UU, jU] of Object.entries(FU)) "number" !== typeof jU && "string" !== typeof jU || (eU[UU] = jU);
              UU.pannerAttr({
                coneOuterAngle: eU.coneOuterAngle
              }, jU), UU.pannerAttr(eU, jU)
            }
            return nU
          },
          setPosition: FU => (eU && this.live.has(jU) && Number.isFinite(FU[0] + FU[1] + FU[2]) && UU.pos(FU[2], FU[1], FU[0], jU), nU),
          setMuffle: eU => (this.live.has(jU) && this.listener.muffleSound(UU, jU, eU), nU)
        };
        return nU
      }
      startSpatial(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
        const uU = this.howl(UU, !0);
        let AU = null;
        if (!FU) {
          if (this.failed.has(uU)) return null;
          const eU = Jn[UU] === kn ? null : (0, Zn.h)(An[UU]),
            nU = (0, Zn.f)(sn(jU), Math.sqrt(wU), TU);
          if (AU = new bn(eU, nU, this.now(), uU, this.voiceHost), !this.voices.admit(AU)) return null
        }
        this.loadOnFirstPlay(uU, qU, !0);
        const lU = function(UU, jU, eU, nU, FU) {
          if ("loaded" !== UU.state() || 0 !== UU._queue.length || !Number.isFinite(jU + eU + nU)) return FU();
          UU._pos = [nU, eU, jU];
          try {
            return FU()
          } finally {
            UU._pos = null
          }
        }(uU, OU, pU, KU, (() => this.start(UU, !0, jU, eU, nU, FU, qU)));
        return AU && (AU.id = lU.id, AU.direct = "loaded" === uU.state() && !uU._playLock), uU.pannerAttr({
          coneOuterAngle: 360
        }, lU.id), uU.pannerAttr({
          ...Qn,
          refDistance: TU
        }, lU.id), uU.pos(KU, pU, OU, lU.id), !FU && this.posed && (0, Dn.m)() && (0, Dn.i)(qn[Jn[UU]], An[UU], OU - this.pose[2], KU - this.pose[0]), lU
      }
      aliveVoice(UU) {
        const jU = this.live.get(UU);
        if (!jU) return;
        const eU = jU.howl._soundById(UU);
        if (eU && !eU._ended) return jU;
        this.forget(UU)
      }
      earDistSq(UU, jU, eU) {
        if (!this.posed) return 0;
        const nU = UU - this.pose[2],
          FU = jU - this.pose[1],
          OU = eU - this.pose[0];
        return nU * nU + FU * FU + OU * OU
      }
      start(UU, jU, eU, nU, FU, OU, pU) {
        const KU = sn(eU),
          TU = this.howl(UU, jU);
        this.loadOnFirstPlay(TU, pU, jU);
        const wU = TU.play(fn.b),
          qU = KU * this.master;
        return (0, fn.c)(TU, qU, wU), this.live.set(wU, {
          howl: TU,
          rel: KU,
          gain: qU,
          fadeFrom: qU,
          fadeAt: 0,
          fadeMs: 0,
          rate: FU,
          handle: nU,
          spatial: jU,
          stopTimer: void 0
        }), 0 !== nU && this.core.set(nU, wU), 1 !== FU && TU.rate(FU, wU), OU && TU.loop(!0, wU), {
          howl: TU,
          id: wU
        }
      }
      loadOnFirstPlay(UU, jU, eU) {
        "unloaded" === UU.state() && (UU.load(), null !== jU && this.loadPick(jU, eU))
      }
      loadPick(UU, jU) {
        let [eU, nU] = UU;
        for (let OU = eU; OU < eU + nU; OU++) {
          var FU;
          const UU = this.howl(OU, jU);
          "unloaded" === UU.state() && "loading" !== (null === (FU = this.howls.get(xn(OU, !jU))) || void 0 === FU ? void 0 : FU.state()) && UU.load()
        }
      }
      howl(UU, jU) {
        const eU = xn(UU, jU);
        let nU = this.howls.get(eU);
        if (!nU) {
          const FU = this.createHowl(An[UU], jU);
          FU.on("end", (UU => {
            FU.loop(UU) || this.forget(UU)
          })), FU.on("stop", (UU => {
            this.forget(UU)
          })), FU.on("play", (UU => {
            this.live.has(UU) && this.started.add(UU)
          })), FU.on("loaderror", (UU => {
            if ("loaded" !== FU.state()) {
              this.failed.add(FU);
              for (const [UU, jU] of this.live) jU.howl === FU && this.forget(UU)
            } else "number" === typeof UU && this.forget(UU)
          })), this.howls.set(eU, FU), nU = FU
        }
        return nU
      }
      setRel(UU, jU) {
        const eU = this.live.get(UU);
        eU && (vn(eU), eU.fadeMs = 0, eU.rel = sn(jU), eU.gain = eU.rel * this.master, (0, fn.c)(eU.howl, eU.gain, UU))
      }
      fade(UU, jU, eU, nU) {
        const FU = this.live.get(UU);
        if (!FU) return;
        vn(FU);
        const {
          howl: OU
        } = FU, pU = this.gainNow(FU);
        FU.rel = sn(jU), FU.gain = FU.rel * this.master;
        const KU = eU > 0 ? Math.min(eU, 65535) : 0,
          TU = "loaded" !== OU.state() || OU._playLock,
          wU = 0 === KU || pU === FU.gain || TU && OU._queue.some((UU => "fade" === UU.event));
        FU.fadeMs = wU ? 0 : KU, wU ? (0, fn.c)(OU, FU.gain, UU) : (FU.fadeFrom = pU, FU.fadeAt = this.now(), OU.fade(pU, FU.gain, KU, UU)), nU && (wU ? OU.stop(UU) : FU.stopTimer = setTimeout((() => {
          FU.stopTimer = void 0, OU.stop(UU)
        }), KU))
      }
      gainNow(UU) {
        if (UU.fadeMs > 0) {
          const jU = (this.now() - UU.fadeAt) / UU.fadeMs;
          if (jU < 1) return UU.fadeFrom + (UU.gain - UU.fadeFrom) * Math.max(0, jU);
          UU.fadeMs = 0
        }
        return UU.gain
      }
      forget(UU) {
        this.started.delete(UU);
        const jU = this.live.get(UU);
        jU && (vn(jU), this.live.delete(UU), 0 !== jU.handle && this.core.get(jU.handle) === UU && this.core.delete(jU.handle))
      }
    }

    function xn(UU, jU) {
      return 2 * UU + (jU ? 1 : 0)
    }

    function vn(UU) {
      void 0 !== UU.stopTimer && (clearTimeout(UU.stopTimer), UU.stopTimer = void 0)
    }
    var Pn = eU(44149);

    function dn(UU, jU) {
      return jU.set(UU), jU
    }
    class UF {
      constructor(UU, jU, eU, nU) {
        this.key = UU, this.model = jU, this.host = nU, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Rm = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.ll = !1, this.capacity = Math.max(1, Math.ceil(eU)), this.records = new Float32Array(this.capacity * ke.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * WU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(nU.cmd())
      }
      setOrigin(UU, jU, eU) {
        this.origin[0] = UU, this.origin[1] = jU, this.origin[2] = eU
      }
      markDirty(UU) {
        !this.ll && UU >= 0 && UU < this.capacity && UU < WU.wc.Max && this.aY(UU, UU + 1)
      }
      commit(UU) {
        if (this.ll) return;
        (UU = Math.min(Math.max(Math.floor(UU), 0), this.capacity, WU.wc.Max)) > this.count && this.aY(this.count, UU), this.count = UU;
        const {
          origin: jU,
          sentOrigin: eU,
          dirtyList: nU
        } = this, FU = this.Rm !== UU, OU = eU[0] !== jU[0] || eU[1] !== jU[1] || eU[2] !== jU[2];
        if (0 === nU.length && !FU && !OU) return;
        const pU = this.host.cmd();
        if (!pU || !this.make(pU)) return;
        const KU = nU.length,
          {
            records: TU,
            tailView: wU
          } = this;
        for (let qU = 0; qU < KU; qU++) {
          const UU = nU[qU],
            jU = UU * ke.e,
            eU = qU * WU.wc.Bytes,
            FU = 0 !== TU[jU + ke.g] ? WU.wc.Hidden : 0;
          wU.setUint32(eU, (UU | FU) >>> 0, !0), wU.setFloat32(eU + 4, TU[jU], !0), wU.setFloat32(eU + 8, TU[jU + 1], !0), wU.setFloat32(eU + 12, TU[jU + 2], !0)
        }
        if ((0, WU.We)(pU, 0, this.key, UU, jU, KU, this.tailOf(KU))) {
          for (let UU = 0; UU < KU; UU++) this.isDirty[nU[UU]] = 0;
          nU.length = 0, this.Rm = UU, eU[0] = jU[0], eU[1] = jU[1], eU[2] = jU[2]
        }
      }
      grow(UU) {
        (UU = Math.ceil(UU)) <= this.capacity || this.ll || (this.records = dn(this.records, new Float32Array(UU * ke.e)), this.isDirty = dn(this.isDirty, new Uint8Array(UU)), this.tail = new Uint8Array(UU * WU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = UU)
      }
      dispose() {
        this.ll || (this.ll = !0, this.host.ll(this, this.made ? this.key : null))
      }
      make(UU) {
        if (!this.made && UU) {
          const {
            item: jU,
            scale: eU,
            yaw: nU
          } = this.model;
          this.made = (0, WU.$e)(UU, 0, this.key, jU, eU, nU)
        }
        return this.made
      }
      tailOf(UU) {
        const jU = UU * WU.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === jU || (this.tailCut = this.tail.subarray(0, jU)), this.tailCut
      }
      aY(UU, jU) {
        const {
          dirtyList: eU,
          isDirty: nU
        } = this;
        for (let FU = UU; FU < jU; FU++) 0 === nU[FU] && (nU[FU] = 1, eU.push(FU))
      }
    }
    var jF = eU(778),
      eF = eU(46769);
    const nF = new TextEncoder,
      FF = new Uint8Array(0),
      OF = [0, 0, 0];
    class pF {
      constructor(UU, jU) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: UU,
          serverId: jU,
          owes: UU => {
            this.owing.add(UU)
          },
          settled: (UU, jU) => {
            this.owing.delete(UU), jU && this.live.delete(UU)
          }
        }
      }
      create(UU, jU) {
        return eU = UU, jF.o.includes(eU) ? this.add({
          lifeform: uU.i.indexOf(UU)
        }, jU) : null;
        var eU
      }
      createCosmetic(UU, jU) {
        const eU = eF.COSMETIC_MODEL_KEYS.get(UU);
        return void 0 === eU ? null : this.add({
          attachment: eU
        }, jU)
      }
      add(UU, jU) {
        const eU = new KF(++this.keys, UU, jU, this.host);
        return this.live.add(eU), eU
      }
      disposeAll() {
        for (const UU of [...this.live]) UU.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const UU = this.host.cmd();
        for (const jU of this.owing)
          if (!jU.sync(UU)) return
      }
    }
    class KF {
      constructor(UU, jU, eU, nU) {
        this.key = UU, this.source = jU, this.scale = eU, this.host = nU, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = FF, this.perch = null, this.owed = 1, this.ll = !1, this.sync()
      }
      setPose(UU, jU) {
        this.ll || (this.feet[0] = UU[0], this.feet[1] = UU[1], this.feet[2] = UU[2], this.yaw = jU, this.owed |= 2, this.sync())
      }
      setVisible(UU) {
        this.ll || UU === this.visible || (this.visible = UU, this.owed |= 4, this.sync())
      }
      setClip(UU) {
        this.ll || UU === this.clip || (this.clip = UU, this.clipBytes = null === UU ? FF : nF.encode(UU), this.owed |= 16, this.sync())
      }
      setPerch(UU) {
        this.ll || (this.perch = UU, this.owed |= 32, this.sync())
      }
      dispose() {
        this.ll || (this.ll = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(UU) ? (this.host.settled(this, this.ll), !0) : (this.host.owes(this), !1)
      }
      write(UU) {
        if (!UU) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, WU.hf)(UU, 0, this.key, this.source.lifeform, this.scale) : (0, WU.ve)(UU, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: jU,
          perch: eU
        } = this, nU = (2 & jU ? WU.Wc.Pose : 0) | (4 & jU ? WU.Wc.Visible : 0) | (16 & jU ? WU.Wc.Clip : 0) | (32 & jU ? WU.Wc.Perch : 0);
        if (0 !== nU) {
          var FU, OU;
          if (!(0, WU.ef)(UU, 0, this.key, nU, this.visible ? 1 : 0, eU ? 1 : 0, this.feet, this.yaw, eU ? this.host.serverId(eU.nn) : 0, null !== (FU = null === eU || void 0 === eU ? void 0 : eU.offset) && void 0 !== FU ? FU : OF, null !== (OU = null === eU || void 0 === eU ? void 0 : eU.yaw) && void 0 !== OU ? OU : 0, 16 & jU ? this.clipBytes : FF)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, WU.cf)(UU, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var TF = eU(44447);

    function wF(UU, jU, eU, nU) {
      return (0, TF.e)(), (0, WU.Pf)(UU, jU, eU, nU)
    }
    var qF = eU(44141),
      uF = eU(44465);
    const AF = [0, 0, 0],
      lF = [0, 0, 0],
      JF = [0, 0, 0],
      WF = [0, 0, 0],
      aF = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      zF = [0, 0, 0],
      fF = [0, 0],
      tF = [1, 1, 1],
      HF = 1 / 3;
    const DF = se.d;

    function RF(UU) {
      const jU = se.c[UU],
        eU = jU && se.d[jU.mainMultiblock];
      return eU && {
        main: eU,
        x: jU.compX,
        y: jU.compY,
        z: jU.compZ
      }
    }

    function LF(UU) {
      if (null === UU || void 0 === UU) return WU.cd;
      const jU = +UU;
      return Number.isInteger(jU) && jU >= -2147483648 && jU <= 2147483647 && String(jU) === String(UU) ? jU : WU.cd
    }

    function SF(UU, jU, eU) {
      return (0, WU.Vf)(UU, 0, jU, null !== eU && void 0 !== eU ? eU : Number.NaN)
    }
    class cF {
      constructor(UU) {
        this.deps = UU, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new pF((() => this.deps.cmd()), LF), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * ke.j), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new nn((UU => {
          const jU = this.deps.sendCmd();
          null !== jU && wF(jU, 0, qF.b.GameCodeMessage, (0, He.g)((0, qF.F)(UU)))
        }), (() => this.deps.connectionSuspended()), jn), this.poolHost = {
          cmd: () => this.deps.cmd(),
          ll: (UU, jU) => {
            this.livePools.delete(UU), null !== jU && (this.owedFrees.push(jU), this.flushOwed())
          }
        }, this.api = UU.api, this.live = UU.live, this.chunks = UU.chunks, this.items = UU.items, this.tables = UU.tables
      }
      isLocal(UU) {
        return null !== UU && void 0 !== UU && +UU === this.api.localId
      }
      assertLocal(UU, jU) {
        if (!this.isLocal(UU)) throw new Error(`Attempted to ${jU} for a player that is not the local player`)
      }
      jR(UU) {
        const jU = this.api.jR(UU);
        if (!jU) throw new Error(`Entity ${UU} has no replicated position`);
        return jU
      }
      checkValid(UU) {
        return !!this.deps.isSessionLive() && (null === UU || void 0 === UU || this.api.checkValid(UU))
      }
      isAlive(UU) {
        return !1 !== this.api.isAlive(UU)
      }
      getItemStat(UU, jU, eU) {
        return this.isLocal(UU) || null !== UU && "Player" === this.api.getEntityType(UU) ? this.tables.getItemStat(jU, eU) : this.tables.getDefaultItemStat(jU, eU)
      }
      getClientOption(UU, jU) {
        return this.assertLocal(UU, "get a client option"), this.tables.getClientOption(jU)
      }
      openShop(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(UU, "open shop"), KU.m.Au("showShopFromServer", {
          toggle: jU,
          Aj: eU
        }, !0)
      }
      sendMessage(UU, jU, eU) {
        this.assertLocal(UU, "send a message");
        const nU = "string" === typeof jU ? [{
          str: jU,
          style: eU
        }] : jU;
        KU.m.Au("chat", {
          content: nU
        }, !0)
      }
      getEntityType(UU) {
        return this.api.getEntityType(UU)
      }
      getEntityName(UU) {
        const jU = LF(UU);
        return jU === WU.cd ? void 0 : (0, Pn.f)(this.api, jU)
      }
      hasEffect(UU, jU) {
        const eU = LF(UU);
        return eU !== WU.cd && (0, Pn.e)(this.api, eU, jU)
      }
      getMetaInfo(UU) {
        return this.tables.getMetaInfo(UU)
      }
      getPlayerDbId(UU) {
        return this.assertLocal(UU, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(UU, jU, eU) {
        if (!this.chunks.dataCleared(UU, jU, eU)) return (0, Pn.b)(this.api, UU, jU, eU)
      }
      qA(UU, jU, eU, nU) {
        this.setBlockId(UU, jU, eU, this.tables.getItemId(nU))
      }
      setOtherEntitySetting(UU, jU, eU, nU) {
        if (!this.isLocal(UU)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(WU.td, eU)) throw new Error(`Unknown other-entity setting ${eU}`);
        const FU = WU.td[eU],
          OU = LF(jU);
        if (OU === WU.cd || !this.deps.beforeWrite()) return;
        const pU = (0, He.g)(nU);
        if (pU.length > 16384) throw new Error(`The other-entity setting ${eU}'s value is over 16384 bytes`);
        const KU = this.api.memoryView(Uint8Array, this.api.scratch(), pU.length, "set_other_entity_setting's value");
        KU && (KU.set(pU), this.api.queries.setOtherEntitySetting(OU, FU, pU.length))
      }
      getPositionView(UU) {
        return this.live.position(+UU)
      }
      readDrawnPosition(UU, jU) {
        return this.api.readDrawnPosition(LF(UU), jU)
      }
      getDrawnHeading(UU) {
        const jU = this.drawnEntity(UU);
        if (!jU) return null;
        if (1 === WU.rb.headingIsDrawn(jU, 0)) return WU.rb.heading(jU, 0);
        const eU = this.api.apiView;
        return this.isLocal(UU) && 0 === (WU.u.playerFlags(eU, 0) & WU.Ld.FreeCam) ? WU.u.heading(eU, 0) : null
      }
      getDrawnEyeHeight(UU) {
        const jU = this.drawnEntity(UU),
          eU = jU ? WU.rb.eyeHeight(jU, 0) : 0;
        return eU > 0 ? eU : null
      }
      isArmourPartWorn(UU, jU) {
        const eU = this.drawnEntity(UU);
        return null !== eU && 0 !== (WU.rb.armourWorn(eU, 0) & 1 << uU.c.indexOf(jU))
      }
      drawnEntity(UU) {
        const jU = LF(UU);
        return jU === WU.cd || this.api.queries.directorEntity(jU) < WU.rb.BYTES ? null : this.api.scratchData(WU.rb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(UU) {
        const jU = LF(UU);
        return jU !== WU.cd && 1 === this.api.queries.entityDrawn(jU)
      }
      getPlayerIds() {
        return uF.f.ids()
      }
      getPlayerCosmetics(UU) {
        var jU;
        return null !== (jU = (0, uF.g)(UU)) && void 0 !== jU ? jU : null
      }
      getLocalPlayerMovement() {
        const UU = WU.u.playerFlags(this.api.apiView, 0);
        return 0 === (UU & WU.Ld.Replay) && this.api.readDrawnPosition(this.api.localId, JF) ? {
          onGround: 0 !== (UU & WU.Ld.OnGround),
          jumpHeld: 0 !== (UU & WU.Ld.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, be.k)(this.deps.localPhysicsType())
      }
      yV(UU) {
        return this.isLocal(UU) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var UU, jU;
        return "Gun" === (null === (UU = this.aliveHeld()) || void 0 === UU || null === (jU = UU.typeObj) || void 0 === jU ? void 0 : jU.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var UU, jU;
        const eU = (0, Pe.c)(xe.e.get("crosshairGameView"), xe.e.get("crosshairShownOverride"));
        if (null !== eU) return eU;
        const nU = null === (UU = this.aliveHeld()) || void 0 === UU ? void 0 : UU.typeObj,
          FU = "Gun" === (null === nU || void 0 === nU ? void 0 : nU.type),
          OU = FU || !0 === (null === nU || void 0 === nU ? void 0 : nU.showsAimingUi),
          pU = 0 === (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.ZoomFirstPerson),
          KU = null !== (jU = this.tables.getClientOption("gunshotOrigin")) && void 0 !== jU ? jU : null;
        return (0, Pe.j)({
          gun: FU,
          aimable: OU
        }, pU, (0, de.d)(), KU)
      }
      setCrosshairShown(UU) {
        xe.e.set({
          crosshairShownOverride: UU
        })
      }
      getInventoryFreeSlotCount(UU) {
        return this.isLocal(UU) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(UU) {
        return this.isLocal(UU) ? this.items.selectedSlot : null
      }
      getItemSlot(UU, jU) {
        return this.isLocal(UU) ? this.items.slot(jU) : null
      }
      swapInventorySlots(UU, jU) {
        return this.items.swap(UU, jU)
      }
      isPlayerCrouching(UU) {
        if (this.isLocal(UU)) return 0 !== (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.Crouching);
        const jU = LF(UU);
        return jU !== WU.cd && 1 === this.api.queries.entityCrouching(jU)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (WU.u.playerFlags(this.api.apiView, 0) & WU.Ld.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Fy()
      }
      getActionRay() {
        const UU = this.api.apiView;
        for (let jU = 0; jU < 3; jU++) aF.origin[jU] = WU.u.ijU(UU, 0, jU), aF.direction[jU] = WU.u.actionDir(UU, 0, jU);
        return aF
      }
      canModifyBlockAt(UU, jU, eU) {
        return 1 === this.api.queries.canModify(UU, jU, eU)
      }
      isSolidToPlayerBlockId(UU) {
        return this.tables.isSolidBlockId(UU) && !this.chunks.isWalkThrough(UU)
      }
      blockNameToBlockId(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(UU, jU)
      }
      blockIdToBlockName(UU) {
        return this.tables.nameOfId(UU)
      }
      gjU(UU, jU, eU, nU, FU) {
        return 1 === this.api.queries.terrainBlocked(nU, UU, jU, eU, LF(null !== FU && void 0 !== FU ? FU : null))
      }
      getChunkVersion(UU, jU, eU) {
        return this.chunks.version(UU, jU, eU)
      }
      scanBlocks(UU, jU, eU, nU, FU, OU, pU, KU) {
        return this.chunks.scan(UU, jU, eU, nU, FU, OU, pU, KU)
      }
      readColumnTops(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        this.chunks.columnTops(UU, jU, eU, nU, FU, OU, pU, KU, TU)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(UU, jU, eU) {
        return this.chunks.isLoaded(UU, jU, eU)
      }
      getBlockId(UU, jU, eU) {
        return this.chunks.Qq(UU, jU, eU)
      }
      playSound(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(UU)) return null;
        const pU = this.playSoundFrom(jU, eU, FU, OU);
        return 1 === nU ? pU : pU.rate(nU)
      }
      preloadSounds(UU) {
        var jU, eU;
        null === (jU = (eU = this.deps).preloadSounds) || void 0 === jU || jU.call(eU, UU)
      }
      prepareSoundMuffle(UU) {
        (0, Tn.g)(UU)
      }
      setLavaMuffle(UU) {
        (0, wn.f)(UU)
      }
      playSoundFrom(UU, jU, eU, nU) {
        var FU, OU;
        const pU = this.deps.playSound;
        if (!pU) return In.b;
        const KU = null === eU || void 0 === eU ? void 0 : eU.ij,
          TU = null !== (FU = null === eU || void 0 === eU ? void 0 : eU.maxHearDist) && void 0 !== FU ? FU : Me.d,
          wU = null !== (OU = null === eU || void 0 === eU ? void 0 : eU.refDistance) && void 0 !== OU ? OU : Me.e;
        let qU = null;
        if (Array.isArray(KU)) AF[0] = KU[0], AF[1] = KU[1], AF[2] = KU[2], qU = AF;
        else if (void 0 !== KU && null !== KU) {
          const UU = LF(KU);
          if (!this.api.isLocal(UU)) {
            if (!this.api.readPosition(UU, AF)) return In.b;
            qU = AF
          }
        }
        return pU(UU, jU, qU, qU && this.ear(), TU, wU, nU)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, lF)) lF[1] += Cn;
        else {
          const UU = this.api.apiView;
          if (0 === WU.u.viewProj(UU, 0, 3) && 0 === WU.u.viewProj(UU, 0, 7) && 0 === WU.u.viewProj(UU, 0, 11)) return null;
          for (let jU = 0; jU < 3; jU++) lF[jU] = WU.u.eye(UU, 0, jU)
        }
        return Number.isFinite(lF[0] + lF[1] + lF[2]) ? lF : null
      }
      setBlockId(UU, jU, eU, nU) {
        if (!Number.isInteger(nU) || nU < 0 || nU > 65535) throw new Error(`Invalid block id ${nU}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(UU, jU, eU)) return;
        const FU = Math.floor(UU),
          OU = Math.floor(jU),
          pU = Math.floor(eU),
          KU = this.predictedCells(FU, OU, pU, nU);
        if (1 === this.api.queries.qA(FU, OU, pU, nU)) {
          for (let UU = 0; UU < KU.length; UU += 5) this.chunks.setOverlay(KU[UU], KU[UU + 1], KU[UU + 2], KU[UU + 3], 1 === KU[UU + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(UU) {
        return (0, ve.f)(xe.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, UU)
      }
      createParticles(UU, jU) {
        return this.deps.particles.create(UU, jU)
      }
      playParticleEffect(UU) {
        this.deps.particles.playEffect(UU)
      }
      burstParticlePreset(UU, jU, eU) {
        this.deps.particles.burstPreset(UU, jU, eU)
      }
      createGameMesh(UU, jU, eU) {
        const nU = ++this.meshKeys,
          FU = this.deps.cmd();
        if (!FU) return nU;
        const {
          look: OU,
          colour: pU
        } = function(UU) {
          switch (UU.kind) {
            case void 0:
            case "flatEmissive":
              return UU.onTop ? {
                look: WU._b.FlatOnTop,
                colour: [...UU.rgb, UU.alpha]
              } : UU.opaque ? {
                look: WU._b.FlatOpaque,
                colour: [...UU.rgb, 1]
              } : {
                look: WU._b.Flat,
                colour: [...UU.rgb, UU.alpha]
              };
            case "chevronPath":
              return {
                look: WU._b.Chevrons, colour: [...Kn(UU.colour), UU.alpha]
              };
            case "furnaceFire":
              return {
                look: WU._b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(jU), KU = Math.floor(UU.positions.length / 3), TU = function(UU, jU) {
          const eU = Math.floor(UU.positions.length / 3),
            nU = UU.indices.length,
            FU = eU * (jU ? 5 : 3),
            OU = new Uint8Array(4 * (FU + nU)),
            pU = new DataView(OU.buffer);
          for (let wU = 0; wU < 3 * eU; wU++) pU.setFloat32(4 * wU, UU.positions[wU], !0);
          if (jU) {
            var KU;
            const jU = null !== (KU = UU.uvs) && void 0 !== KU ? KU : [];
            for (let UU = 0; UU < 2 * eU; UU++) {
              var TU;
              pU.setFloat32(4 * (3 * eU + UU), null !== (TU = jU[UU]) && void 0 !== TU ? TU : 0, !0)
            }
          }
          for (let wU = 0; wU < nU; wU++) pU.setUint32(4 * (FU + wU), UU.indices[wU], !0);
          return OU
        }(UU, (0, ke.m)(jU));
        return (0, WU.Ie)(FU, 0, nU, OU, pU, eU, KU, UU.indices.length, TU) && this.liveMeshes.add(nU), nU
      }
      setGameMesh(UU, jU) {
        var eU;
        const nU = this.deps.cmd();
        if (!nU) return;
        let FU = 0;
        jU.anchor && (FU |= WU.ac.Anchor, zF[0] = jU.anchor[0], zF[1] = jU.anchor[1], zF[2] = jU.anchor[2]), void 0 !== jU.visible && (FU |= WU.ac.Visible), jU.uvOffset && (FU |= WU.ac.UvOffset, fF[0] = jU.uvOffset[0], fF[1] = jU.uvOffset[1]);
        const OU = null !== (eU = jU.visibility) && void 0 !== eU ? eU : 1;
        void 0 !== jU.visibility && (FU |= WU.ac.Visibility), jU.scale && (FU |= WU.ac.Scale, tF[0] = jU.scale[0], tF[1] = jU.scale[1], tF[2] = jU.scale[2]), 0 !== FU && (0, WU.Pe)(nU, 0, UU, FU, jU.visible ? 1 : 0, zF, fF, OU, tF)
      }
      disposeGameMesh(UU) {
        const jU = this.deps.cmd();
        jU && !(0, WU.Me)(jU, 0, UU) || this.liveMeshes.delete(UU)
      }
      hasPackModel(UU) {
        var jU, eU, nU;
        return null !== (jU = null === (eU = (nU = this.deps).hasPackModel) || void 0 === eU ? void 0 : eU.call(nU, UU)) && void 0 !== jU && jU
      }
      disposeGameOutput() {
        const UU = UU => {
          try {
            UU()
          } catch (jU) {
            console.error("Error freeing client game output", jU)
          }
        };
        for (const jU of [...this.liveMeshes]) UU((() => {
          this.disposeGameMesh(jU)
        }));
        for (const jU of [...this.livePools]) UU((() => {
          jU.dispose()
        }));
        UU((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), UU((() => {
          this.setGroundArrowStyle(null)
        })), UU((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), UU((() => {
          this.setCrosshairShown(null)
        })), UU((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), UU((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(UU, jU) {
        const eU = this.tables.idOf(UU.item);
        if (void 0 === eU) return null;
        const nU = new UF(++this.poolKeys, {
          item: eU,
          scale: UU.scale,
          yaw: UU.yaw
        }, jU, this.poolHost);
        return this.livePools.add(nU), nU
      }
      createMobModel(UU, jU) {
        return this.mobModels.create(UU, jU)
      }
      createCosmeticModel(UU, jU) {
        return this.mobModels.createCosmetic(UU, jU)
      }
      setRouteChevrons(UU) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !UU || 0 === UU.cells.length) return;
        const jU = `${UU.colour} ${UU.alpha}`;
        jU !== this.routeLook && (this.routeLook = jU, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(UU) {
          const [jU, eU, nU] = UU[0].pos, FU = [], OU = [], pU = [];
          return UU.forEach(((UU, KU) => {
            let {
              pos: TU,
              way: [wU, qU]
            } = UU;
            const uU = TU[0] - jU + .5,
              AU = TU[1] - eU + .04,
              lU = TU[2] - nU + .5,
              [JU, WU] = [.35 * -qU, .35 * wU],
              [aU, zU] = [KU * HF, (KU + 1) * HF],
              fU = FU.length / 3;
            FU.push(uU - .5 * wU + JU, AU, lU - .5 * qU + WU), FU.push(uU - .5 * wU - JU, AU, lU - .5 * qU - WU), FU.push(uU + .5 * wU + JU, AU, lU + .5 * qU + WU), FU.push(uU + .5 * wU - JU, AU, lU + .5 * qU - WU), OU.push(0, aU, 1, aU, 0, zU, 1, zU), pU.push(fU, fU + 1, fU + 2, fU + 1, fU + 3, fU + 2)
          })), {
            positions: FU,
            uvs: OU,
            indices: pU
          }
        }(UU.cells), {
          kind: "chevronPath",
          colour: UU.colour,
          alpha: UU.alpha
        }, UU.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(UU) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(UU, 250) / 1e3 * 1.2 * HF) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(UU) {
        this.pendingStyle = UU, this.flushOwed()
      }
      setLavaLights(UU, jU) {
        const eU = 4 * Math.max(0, Math.min(jU, ke.j));
        for (let nU = 0; nU < this.pendingLava.length; nU++) this.pendingLava[nU] = nU < eU ? UU[nU] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const UU = this.owedFrees;
        if (0 === UU.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const jU = this.deps.cmd();
        if (!jU) return UU.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let eU = 0;
        for (; eU < UU.length && (0, WU.Ye)(jU, 0, UU[eU]);) eU++;
        UU.splice(0, eU);
        const nU = this.pendingStyle;
        if (void 0 !== nU) {
          (nU ? (0, WU.Zf)(jU, 0, nU.width, nU.alpha, 1, nU.endAtSolidFace ? 1 : 0) : (0, WU.Zf)(jU, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const FU = this.pendingFar;
        void 0 !== FU && (0, WU.Tf)(jU, 0, null !== FU && void 0 !== FU ? FU : 0, null === FU ? 1 : 0) && (this.pendingFar = void 0);
        const OU = this.pendingTurn;
        void 0 !== OU && (0, WU.ne)(jU, 0, OU.direction, OU.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, WU.cg)(jU, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(UU, jU) {
        const eU = this.deps.cmd(),
          nU = LF(UU);
        eU && nU !== WU.cd && (0, WU.eg)(eU, 0, nU, jU)
      }
      setFacingTolerance(UU, jU) {
        const eU = this.deps.cmd(),
          nU = LF(UU);
        eU && nU !== WU.cd && SF(eU, nU, jU)
      }
      forEachEntity(UU) {
        const {
          api: jU
        } = this;
        for (let eU = 0; eU < jU.idStr.length; eU++) {
          const nU = jU.idStr[eU];
          null === nU || RU(jU.kinds[eU]) || UU(nU)
        }
      }
      getEntityInfo(UU) {
        return this.deps.entityInfo.get(UU)
      }
      isEntityInteractable(UU) {
        const jU = LF(UU);
        return jU !== WU.cd && 1 === this.api.queries.entityInteractable(jU)
      }
      isLocalPlayer(UU) {
        return this.isLocal(UU)
      }
      getLineOwner(UU) {
        var jU;
        const eU = null === (jU = this.deps.entityInfo.get(UU)) || void 0 === jU ? void 0 : jU.meshOpts;
        if (!eU) return null;
        try {
          const {
            lineToEId: UU
          } = JSON.parse(eU);
          return null !== UU && void 0 !== UU ? UU : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const UU = this.api.apiView;
        return WF[0] = WU.u.eye(UU, 0, 0), WF[1] = WU.u.eye(UU, 0, 1), WF[2] = WU.u.eye(UU, 0, 2), WF
      }
      getCameraFar() {
        return WU.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(UU) {
        null !== UU && (this.farSet = !0), this.pendingFar = UU, this.flushOwed()
      }
      turnCamera(UU, jU) {
        this.writeTurn({
          direction: [UU[0], UU[1], UU[2]],
          ms: jU
        })
      }
      writeTurn(UU) {
        const jU = this.deps.cmd();
        this.pendingTurn = jU && !(0, WU.ne)(jU, 0, UU.direction, UU.ms) ? UU : void 0
      }
      clearPickupDelay(UU) {
        const jU = this.deps.cmd(),
          eU = LF(UU);
        jU && eU !== WU.cd && (0, WU.oe)(jU, 0, eU)
      }
      sendChat(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = this.deps.sendCmd();
        return null !== eU && wF(eU, 0, qF.b.Chat, (0, He.g)((0, qF.n)({
          DK: UU,
          RK: jU
        })))
      }
      sendMessageToServer(UU, jU) {
        this.gameMessages.push(UU, jU)
      }
      predictedCells(UU, jU, eU, nU) {
        const FU = this.chunks,
          OU = [],
          pU = (UU, jU, eU, nU, FU) => {
            OU.push(UU, jU, eU, nU, this.tables.blockRootId(FU) === this.tables.blockRootId(nU) ? 0 : 1)
          },
          KU = FU.Qq(UU, jU, eU),
          TU = RF(KU);
        if (TU) {
          const [nU, OU, wU] = [UU - TU.x, jU - TU.y, eU - TU.z], qU = DF[FU.Qq(nU, OU, wU)], uU = null === qU || void 0 === qU ? void 0 : qU.positions.some((UU => UU.id === KU && UU.x === TU.x && UU.y === TU.y && UU.z === TU.z));
          for (const UU of (uU && qU ? qU : TU.main).positions) FU.Qq(nU + UU.x, OU + UU.y, wU + UU.z) === UU.id && pU(nU + UU.x, OU + UU.y, wU + UU.z, 0, UU.id)
        }
        const wU = RF(nU);
        if (wU)
          for (const uU of wU.main.positions) {
            const [nU, OU, KU] = [UU + uU.x - wU.x, jU + uU.y - wU.y, eU + uU.z - wU.z];
            pU(nU, OU, KU, uU.id, FU.Qq(nU, OU, KU))
          } else pU(UU, jU, eU, nU, KU);
        const qU = this.tables;
        if ((0 !== qU.attachedTopOf(KU) || 0 !== qU.attachedTopOf(nU)) && FU.isLoaded(UU, jU + 1, eU)) {
          let TU = FU.Qq(UU, jU + 1, eU);
          for (let nU = 0; nU < OU.length; nU += 5) OU[nU] === UU && OU[nU + 1] === jU + 1 && OU[nU + 2] === eU && (TU = OU[nU + 3]);
          const wU = this.attachedTopWrite(KU, nU, TU);
          void 0 !== wU && pU(UU, jU + 1, eU, wU, TU)
        }
        return OU
      }
      attachedTopWrite(UU, jU, eU) {
        const nU = this.tables,
          FU = nU.attachedTopOf(UU),
          OU = nU.attachedTopOf(jU),
          pU = 0 !== FU && 0 !== eU && nU.blockRootId(eU) === nU.blockRootId(FU);
        return 0 !== FU && 0 !== OU && nU.blockRootId(UU) === nU.blockRootId(jU) ? pU && eU !== OU ? OU : void 0 : 0 === OU || !pU && 0 !== eU ? pU ? 0 : void 0 : OU
      }
    }
    const NF = WU.pc + WU.tc * WU.Cc.BYTES,
      XF = 2147483647,
      oF = new TextDecoder,
      EF = new TextEncoder,
      BF = Object.freeze({
        Mp: 0,
        bw: null,
        amountAddedToSlot: 0
      }),
      ZF = new Proxy({}, {
        get: () => () => WU.pd
      });

    function rF(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 65535
    }

    function YF(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }
    class IF {
      constructor(UU) {
        this.deps = UU, this.Be = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(WU.tc), this.ids = new Uint16Array(WU.tc), this.amounts = new Uint16Array(WU.tc), this.attrRead = new Float64Array(WU.tc).fill(-1), this.stale = new Uint16Array(WU.tc), this.staleVersion = new Uint32Array(WU.tc), this.instances = new Uint32Array(WU.tc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(UU) {
        var jU;
        return Number.isInteger(UU) && UU >= 0 && UU < this.len && 0 !== this.ids[UU] && null !== (jU = this.facades[UU]) && void 0 !== jU ? jU : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const UU = [];
        for (let jU = 0; jU < Math.min(WU.Ad, this.len); jU++) UU.push(this.slot(jU));
        return UU
      }
      freeSlots() {
        let UU = 0;
        for (let jU = 0; jU < Math.min(WU.Ad - WU.h, this.len); jU++) 0 === this.ids[jU] && UU++;
        return UU
      }
      amountOf(UU) {
        let jU = 0;
        for (let nU = 0; nU < Math.min(WU.Ad, this.len); nU++) {
          const FU = this.slot(nU);
          var eU;
          if ((null === FU || void 0 === FU ? void 0 : FU.name) === UU) jU += null !== (eU = FU.amount) && void 0 !== eU ? eU : 1
        }
        return jU
      }
      instance(UU) {
        var jU;
        return null !== (jU = this.instances[UU]) && void 0 !== jU ? jU : 0
      }
      watch(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      touch() {
        this.version++
      }
      flush(UU) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const eU of [...this.listeners]) try {
            eU()
          } catch (jU) {
            UU(jU)
          }
        }
      }
      chestOpened(UU, jU, eU) {
        this.Be[0] = UU, this.Be[1] = jU, this.Be[2] = eU, this.version++
      }
      refresh() {
        const UU = this.deps.api.apiView,
          jU = WU.u.inventoryViewPtr(UU, 0),
          eU = WU.u.inventoryVersion(UU, 0),
          nU = WU.u.selectedSlot(UU, 0);
        nU !== this.selected && (this.selected = nU, this.version++);
        const FU = WU.u.slotIcon(UU, 0);
        if (FU !== this.slotIconId && (this.slotIconId = FU, this.iconChanged = !0), jU === this.viewPtr && eU === this.viewVersion) return;
        this.viewPtr = jU, this.viewVersion = eU;
        const OU = this.deps.api.memoryData(jU, NF, 4, "the inventory view"),
          pU = OU ? Math.min(OU.getUint32(0, !0), WU.tc) : 0;
        pU !== this.len && (this.len = pU, this.version++);
        let KU = 0;
        for (let TU = 0; TU < WU.tc; TU++) {
          const UU = WU.pc + TU * WU.Cc.BYTES,
            jU = null !== OU && TU < pU ? WU.Cc.item(OU, UU) : 0;
          if (0 === jU || null === OU) {
            0 !== this.ids[TU] && (this.ids[TU] = 0, this.attrRead[TU] = -1, this.instances[TU]++, this.version++);
            continue
          }
          const eU = WU.Cc.amount(OU, UU),
            nU = WU.Cc.attrVersion(OU, UU);
          jU === this.ids[TU] && eU === this.amounts[TU] || this.fill(TU, jU, eU), nU !== this.attrRead[TU] && (this.stale[KU] = TU, this.staleVersion[KU] = nU, KU++)
        }
        KU > 0 && this.fetchAttributes(KU)
      }
      fill(UU, jU, eU) {
        const {
          tables: nU
        } = this.deps, FU = jU !== this.ids[UU];
        let OU = this.facades[UU];
        OU || (OU = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[UU] = OU), FU && (OU.name = nU.nameOfId(jU), OU.typeObj = nU.itemType(jU), OU.attributes = {
          customAttributes: {}
        }, this.attrRead[UU] = -1, this.instances[UU]++), OU.amount = 0 === eU ? null : eU, this.ids[UU] = jU, this.amounts[UU] = eU, this.version++
      }
      fetchAttributes(UU) {
        const {
          api: jU,
          onError: eU
        } = this.deps, nU = jU.memoryView(Uint16Array, jU.scratch(), UU, "item_attributes_batch's slots");
        if (!nU) return void this.markRead(UU);
        nU.set(this.stale.subarray(0, UU));
        const FU = jU.queries.itemAttributesBatch(UU),
          OU = 4294967295 === FU ? null : jU.memoryData(jU.scratch(), FU, 4, "item_attributes_batch's answer");
        if (!OU) return void this.markRead(UU);
        const pU = new Uint8Array(OU.buffer, OU.byteOffset, FU);
        for (let TU = 0; TU + 8 <= FU;) {
          const UU = OU.getUint16(TU, !0),
            jU = OU.getUint32(TU + 4, !0),
            nU = pU.subarray(TU + 8, TU + 8 + jU);
          TU += 8 + (0, lU.Ge)(jU);
          const FU = this.facades[UU];
          if (FU && 0 !== this.ids[UU] && 0 !== jU) {
            try {
              FU.attributes = JSON.parse(oF.decode(nU))
            } catch (KU) {
              eU(KU)
            }
            this.version++
          }
        }
        this.markRead(UU)
      }
      markRead(UU) {
        for (let jU = 0; jU < UU; jU++) this.attrRead[this.stale[jU]] = this.staleVersion[jU]
      }
      swap(UU, jU) {
        return rF(UU) && rF(jU) && this.settle(this.queries().invSwap(UU, jU))
      }
      move(UU, jU, eU) {
        return rF(UU) && rF(jU) && YF(eU) && this.settle(this.queries().invMove(UU, jU, eU))
      }
      quickMove(UU, jU, eU, nU) {
        var FU, OU;
        if (!rF(UU) || !rF(jU) || !rF(eU) || null !== nU && !YF(nU)) return null;
        const pU = this.queries().invQuickMove(UU, jU, eU, null === nU ? -1 : Math.min(nU, XF)),
          KU = pU === WU.pd ? WU.Lb : null !== (FU = null === (OU = this.extras()) || void 0 === OU ? void 0 : OU[1]) && void 0 !== FU ? FU : WU.Lb;
        return this.settle(pU), KU === WU.Lb ? null : KU
      }
      remove(UU, jU, eU) {
        return rF(UU) && YF(jU) && this.settle(this.queries().invRemove(UU, jU, eU ? 1 : 0))
      }
      selectSlot(UU) {
        return rF(UU) && this.settle(this.queries().selectSlot(UU))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(UU, jU, eU) {
        if (!rF(UU) || !Number.isInteger(jU)) return !1;
        const [nU, FU, OU] = eU;
        return this.settle(this.queries().invEnchant(UU, jU, Math.floor(nU), Math.floor(FU), Math.floor(OU)))
      }
      craft(UU, jU, eU) {
        let nU;
        try {
          nU = this.deps.tables.getItemId(UU)
        } catch {
          return BF
        }
        if (!rF(jU) || null !== eU && (Number.isNaN(eU) || eU < 0)) return BF;
        const FU = null === eU || eU > XF ? -1 : Math.floor(eU),
          OU = this.queries().craft(nU, jU, FU);
        let pU = BF;
        const KU = OU === WU.pd ? null : this.extras();
        if (KU) {
          const [UU, jU, eU] = KU;
          pU = {
            Mp: UU,
            bw: jU === WU.Lb ? null : jU,
            amountAddedToSlot: eU
          }
        }
        return this.settle(OU), pU
      }
      salvage(UU, jU, eU) {
        let nU;
        try {
          nU = this.deps.tables.getItemId(jU)
        } catch {
          return !1
        }
        return rF(UU) && Number.isInteger(eU) && this.settle(this.queries().salvage(UU, nU, Math.max(Math.min(eU, XF), -XF)))
      }
      craftingView(UU, jU, eU) {
        var nU;
        if (this.stopped) return null;
        const {
          api: FU,
          onError: OU
        } = this.deps, pU = UU ? EF.encode(UU) : null;
        if (null !== pU) {
          if (pU.length > 1024) return OU(new Error(`The crafting station ${UU}'s name is over 1024 bytes`)), null;
          const jU = FU.memoryView(Uint8Array, FU.scratch(), pU.length, "crafting_view's station");
          if (!jU) return null;
          jU.set(pU)
        }
        const KU = rF(jU) && rF(eU),
          TU = FU.queries.craftingView(null !== (nU = null === pU || void 0 === pU ? void 0 : pU.length) && void 0 !== nU ? nU : 0, KU ? jU : 0, KU ? eU : 0);
        return TU < WU.kb.BYTES ? (FU.reportCorruption(`crafting_view's answer of ${TU} bytes`), null) : FU.memoryData(FU.scratch(), TU, 1, "crafting_view's answer")
      }
      queries() {
        var UU, jU;
        return !1 === (null === (UU = (jU = this.deps).beforeOp) || void 0 === UU ? void 0 : UU.call(jU)) ? (this.stopped = !0, ZF) : this.deps.api.queries
      }
      extras() {
        const {
          api: UU
        } = this.deps;
        return UU.memoryView(Uint32Array, UU.scratch(), 3, "a sync query's extra words")
      }
      settle(UU) {
        if (UU === WU.ld)(0, TF.e)();
        else if (UU !== WU.pd) {
          const jU = this.deps.cmd();
          jU && function(UU, jU, eU) {
            return (0, TF.e)(), (0, WU.qg)(UU, jU, eU)
          }(jU, 0, UU) || this.deps.onError(new Error(`Sync op ${UU}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), UU !== WU.pd
      }
    }
    const GF = 1 / .6,
      hF = [0, 1, 0],
      VF = [0, 0, 0],
      yF = new Uint8Array(0),
      iF = 1.2 * oe.g.Kl,
      gF = new TextEncoder,
      QF = [0, 0, 0],
      CF = [0, 0, 0],
      mF = new Map;

    function kF(UU) {
      let jU = mF.get(UU);
      return jU || (mF.size >= 64 && mF.clear(), jU = gF.encode(`{"emitRate":${UU}}`), mF.set(UU, jU)), jU
    }

    function sF(UU) {
      return Number.isFinite(UU) && UU > 0 ? UU : 0
    }

    function bF(UU, jU) {
      for (let eU = 0; eU < 3; eU++) {
        const nU = Math.abs(jU[eU]);
        QF[eU] = UU[eU] - nU, CF[eU] = 2 * nU
      }
      return Number.isFinite(QF[0] + QF[1] + QF[2] + CF[0] + CF[1] + CF[2])
    }

    function MF(UU, jU) {
      return "pos1" === UU || "pos2" === UU ? void 0 : jU
    }

    function xF(UU, jU, eU) {
      return UU.length > WU.Kd.MaxOpts ? (eU(new Error(`${jU}'s particle opts are over ${WU.Kd.MaxOpts} bytes of JSON`)), null) : UU
    }
    const vF = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class PF {
      constructor(UU) {
        this.deps = UU, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(UU, jU) {
        var eU;
        const nU = this.sink(),
          FU = null !== (eU = jU.half) && void 0 !== eU ? eU : VF;
        if (!nU || this.live >= WU.Kd.MaxLiveKeys || this.nextKey > WU.Kd.MaxKey || !bF(jU.pos, FU)) return vF;
        const OU = this.nextKey,
          pU = xF(function(UU) {
            var jU, eU, nU;
            const FU = JSON.stringify({
              texture: "string" === typeof UU.texture ? UU.texture : "smokePuff",
              capacity: UU.capacity,
              minLifeTime: UU.minLifeTime,
              maxLifeTime: UU.maxLifeTime,
              minSize: UU.minSize,
              maxSize: UU.maxSize,
              minEmitPower: UU.minEmitPower,
              maxEmitPower: UU.maxEmitPower,
              emitRate: sF(UU.emitRate),
              gravity: null !== (jU = UU.gravity) && void 0 !== jU ? jU : VF,
              dir1: null !== (eU = UU.dir1) && void 0 !== eU ? eU : hF,
              dir2: null !== (nU = UU.dir2) && void 0 !== nU ? nU : hF,
              colorGradients: UU.colorGradients,
              blendMode: UU.blendMode
            });
            return gF.encode(FU)
          }(UU), "createParticles", this.deps.onError),
          KU = UU.isLocal ? WU.Kd.Local : 0;
        return pU && (0, WU.uf)(nU, 0, OU, 0, WU.Kd.PresetNone, KU, QF, CF, pU) ? (this.nextKey++, this.live++, this.started = !0, new dF(this, this.session, OU, UU, FU)) : vF
      }
      playEffect(UU) {
        const jU = this.sink(),
          {
            pos1: eU,
            pos2: nU
          } = UU;
        if (!jU || !eU || !nU) return;
        for (let OU = 0; OU < 3; OU++) QF[OU] = Math.min(eU[OU], nU[OU]), CF[OU] = Math.abs(nU[OU] - eU[OU]);
        if (!Number.isFinite(QF[0] + QF[1] + QF[2] + CF[0] + CF[1] + CF[2])) return;
        const FU = xF(gF.encode(JSON.stringify(UU, MF)), "playParticleEffect", this.deps.onError);
        FU && (0, WU.nf)(jU, 0, 0, WU.Kd.PresetNone, WU.Kd.HasBox, 0, QF, CF, FU)
      }
      burstPreset(UU, jU, eU) {
        const nU = this.sink(),
          FU = Math.min(Math.floor(eU), WU.Kd.MaxBurst);
        if (!nU || !Object.hasOwn(WU.bc, UU) || !(FU > 0)) return;
        const OU = iF;
        for (let pU = 0; pU < 3; pU++) QF[pU] = jU[pU] - OU / 2, CF[pU] = OU;
        Number.isFinite(QF[0] + QF[1] + QF[2]) && (0, WU.nf)(nU, 0, 0, WU.bc[UU], WU.Kd.HasBox, FU, QF, CF, yF)
      }
      sessionEnded() {
        this.session++;
        const UU = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !UU || (0, WU.vf)(UU, 0)
      }
      isSession(UU) {
        return UU === this.session
      }
      sinkFor(UU) {
        return this.isSession(UU) ? this.deps.cmd() : null
      }
      stop(UU, jU) {
        const eU = this.sinkFor(UU);
        eU && (0, WU.xf)(eU, 0, jU) && this.live--
      }
    }
    class dF {
      constructor(UU, jU, eU, nU, FU) {
        this.owner = UU, this.session = jU, this.key = eU, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(FU[0]), Math.abs(FU[1]), Math.abs(FU[2])], this.rate = sF(nU.emitRate), this.emitted = this.rate > 0;
        const OU = nU.maxLifeTime * GF * 1e3 + 250;
        this.stopDelayMs = OU >= 0 ? Math.min(OU, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(UU, jU) {
        const eU = this.sink();
        if (eU) {
          if (jU)
            for (let UU = 0; UU < 3; UU++) this.half[UU] = Math.abs(jU[UU]);
          bF(UU, this.half) && (0, WU.zf)(eU, 0, this.key, WU.Kd.HasBox, QF, CF, yF)
        }
      }
      setEmitRate(UU) {
        const jU = this.sink(),
          eU = sF(UU);
        jU && eU !== this.rate && (0, WU.zf)(jU, 0, this.key, 0, VF, VF, kF(eU)) && (this.rate = eU, this.emitted ||= eU > 0)
      }
      emit(UU) {
        const jU = this.sink(),
          eU = Math.min(Math.floor(UU), WU.Kd.MaxBurst);
        jU && eU > 0 && (0, WU.nf)(jU, 0, this.key, WU.Kd.PresetNone, 0, eU, VF, VF, yF) && (this.emitted = !0)
      }
      emitPoints(UU, jU, eU) {
        const nU = this.sink(),
          FU = Math.min(Math.floor(eU), WU.Kd.MaxPoints, Math.floor(jU.length / 4));
        if (!nU || !(FU > 0) || !Number.isFinite(UU[0] + UU[1] + UU[2])) return;
        const OU = new Uint8Array(jU.buffer, jU.byteOffset, FU * WU.Kd.PointBytes);
        (0, WU.qf)(nU, 0, this.key, FU, UU, OU) && (this.emitted = !0)
      }
      setDirections(UU, jU) {
        const eU = this.sink();
        if (!eU || !Number.isFinite(UU[0] + UU[1] + UU[2] + jU[0] + jU[1] + jU[2])) return;
        const nU = gF.encode(JSON.stringify({
          dir1: [UU[0], UU[1], UU[2]],
          dir2: [jU[0], jU[1], jU[2]]
        }));
        (0, WU.zf)(eU, 0, this.key, 0, VF, VF, nU)
      }
      stop() {
        const UU = this.sink();
        this.stopped = !0, UU && (this.emitted ? (this.rate > 0 && (0, WU.zf)(UU, 0, this.key, 0, VF, VF, kF(0)), setTimeout((() => {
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
    const UO = jF.p,
      jO = new TextDecoder;

    function eO(UU, jU) {
      const {
        serverIds: eU,
        kinds: nU
      } = UU;
      let FU = 0;
      for (let OU = 0; OU < eU.length; OU++) {
        const UU = eU[OU];
        if (UU !== WU.cd && !RU(nU[OU])) {
          if (FU === jU.length) {
            const UU = new Int32Array(Math.max(64, 2 * FU));
            UU.set(jU), jU = UU
          }
          jU[FU++] = UU
        }
      }
      return {
        ids: jU,
        count: FU
      }
    }

    function nO(UU, jU) {
      return UU.length >= jU ? UU : new Int32Array(Math.max(jU, 2 * UU.length))
    }

    function FO(UU, jU, eU, nU) {
      for (let FU = 0; FU < eU; FU += 4096) {
        const OU = Math.min(4096, eU - FU),
          pU = UU.memoryView(Int32Array, UU.scratch(), OU, "entity_info_batch's ids");
        if (!pU) return !1;
        pU.set(jU.subarray(FU, FU + OU));
        const KU = UU.queries.entityInfoBatch(OU),
          TU = 4294967295 === KU ? null : UU.memoryData(UU.scratch(), KU, 4, "entity_info_batch's records");
        if (!TU) return !1;
        for (let UU = 0; UU + WU.Tb.BYTES <= KU;) {
          const jU = WU.Tb.len(TU, UU);
          nU(WU.Tb.serverId(TU, UU), OO(TU, UU, jU)), UU += WU.Tb.BYTES + (0, lU.Ge)(jU)
        }
      }
      return !0
    }

    function OO(UU, jU, eU) {
      var nU, FU, OU;
      const pU = WU.Tb.kind(UU, jU),
        KU = 0 === pU ? null : LU(pU);
      if (null === KU) return null;
      const TU = WU.Tb.variation(UU, jU),
        wU = WU.Tb.pose(UU, jU),
        qU = WU.Tb.meta(UU, jU),
        uU = WU.Tb.mesh(UU, jU),
        AU = 0 !== (WU.Tb.flags(UU, jU) & WU.Pb.HasOpts),
        lU = UO[KU];
      return Object.freeze({
        type: KU,
        variation: TU === WU.id ? void 0 : null !== (nU = null !== (FU = null === lU || void 0 === lU ? void 0 : lU[TU]) && void 0 !== FU ? FU : null === lU || void 0 === lU ? void 0 : lU[0]) && void 0 !== nU ? nU : "default",
        pose: wU === WU.lc ? void 0 : null !== (OU = WU.Fb[wU]) && void 0 !== OU ? OU : WU.Fb[0],
        metaInfo: qU === WU.lc ? void 0 : WU.Vc[qU],
        meshKind: uU === WU.lc ? void 0 : WU.Rc[uU],
        meshOpts: AU ? jO.decode(new Uint8Array(UU.buffer, UU.byteOffset + jU + WU.Tb.BYTES, eU)) : void 0
      })
    }
    const pO = 1,
      KO = 2;
    class TO {
      constructor(UU) {
        this.deps = UU, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(UU, jU) {
        this.wanted = jU ? this.wanted | UU : this.wanted & ~UU;
        const eU = 0 !== this.wanted;
        if (eU === this.held) return;
        const nU = this.deps.cmd();
        null !== nU ? (0, WU.wg)(nU, 0, eU ? 1 : 0) ? (this.held = eU, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class wO {
      constructor(UU) {
        this.deps = UU, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(UU) {
        var jU;
        return this.complete || this.fill(), null !== (jU = this.entries.get("string" === typeof UU ? UU : String(UU))) && void 0 !== jU ? jU : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(UU) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const UU = new Int32Array(2 * this.pending.length);
            UU.set(this.pending), this.pending = UU
          }
          this.pending[this.pendingCount++] = UU
        }
      }
      removed(UU) {
        this.entries.size > 0 && this.entries.delete(String(UU))
      }
      refresh() {
        const UU = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (UU > 0 && this.complete) {
          const {
            api: jU
          } = this.deps;
          let eU = 0;
          const nU = this.ids = nO(this.ids, UU);
          for (let FU = 0; FU < UU; FU++) {
            const UU = this.pending[FU],
              OU = jU.indexById.get(UU);
            void 0 === OU || RU(jU.kinds[OU]) ? this.entries.delete(String(UU)) : nU[eU++] = UU
          }
          eU > 0 && !this.batch(nU, eU) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(pO, !1)
      }
      fill() {
        const {
          api: UU
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: UU
          } = this.deps, jU = UU.on;
          UU.want(pO, !0), !jU && UU.on && (this.refill = this.midFrame)
        }
        const {
          ids: jU,
          count: eU
        } = eO(UU, this.ids);
        this.ids = jU, eU > 0 && !this.batch(jU, eU) && (this.refill = !0)
      }
      batch(UU, jU) {
        return FO(this.deps.api, UU, jU, ((UU, jU) => {
          null === jU ? this.entries.delete(String(UU)) : this.entries.set(String(UU), jU)
        }))
      }
    }
    var qO = eU(7970);

    function uO(UU) {
      if ("message" !== UU.type || UU.DK !== qO.oc.NewClientOptions || UU.payloadKind !== lU.Bc.Msgpack) return null;
      const jU = (0, He.c)(UU.payload);
      if (null === jU || "object" !== typeof jU || Array.isArray(jU)) throw new Error("NewClientOptions whose body isn't an object of options");
      return jU
    }
    var AO = eU(811),
      lO = eU(42482);

    function JO(UU, jU, eU, FU, OU, pU, TU) {
      var wU, qU, uU;
      switch (UU) {
        case WU.fe.ToggleMenu: {
          const UU = WU.I[jU];
          nU.d.toggleDialog("inventory", null !== UU && void 0 !== UU ? UU : null);
          break
        }
        case WU.fe.EditBoard:
          KU.m.Au("EditBoard", {
            pos: 0 === jU ? null : eU
          });
          break;
        case WU.fe.EditCodeBlock:
        case WU.fe.ViewCodeBlock:
          KU.m.Au("EditCodeBlock", {
            pos: eU,
            canChangePos: UU === WU.fe.EditCodeBlock,
            source: "code_block"
          });
          break;
        case WU.fe.EditCustomLobbyBlock:
          KU.m.Au("EditCustomLobbyBlock", {
            pos: eU
          });
          break;
        case WU.fe.OpenIronChest:
          KU.m.Au("OpenIronChest", {
            pos: eU
          });
          break;
        case WU.fe.EditNameTag:
          KU.m.Au("EditNameTag", null !== (wU = null === (qU = OU.held()) || void 0 === qU || null === (uU = qU.attributes.customAttributes) || void 0 === uU ? void 0 : uU.text) && void 0 !== wU ? wU : "");
          break;
        case WU.fe.EditBook: {
          var AU, lU, aU;
          const UU = null === (AU = OU.held()) || void 0 === AU ? void 0 : AU.attributes;
          KU.m.Au("EditBook", {
            pages: (0, AO.N)(null === UU || void 0 === UU || null === (lU = UU.customAttributes) || void 0 === lU ? void 0 : lU.pages),
            title: null !== (aU = null === UU || void 0 === UU ? void 0 : UU.customDisplayName) && void 0 !== aU ? aU : "Title",
            isPublished: !(null === UU || void 0 === UU || !UU.customDescription)
          });
          break
        }
        case WU.fe.CantChangeBlock:
          ! function(UU, jU) {
            const eU = jU.getClientOption("cantChangeError"),
              nU = jU.getClientOption(UU ? "cantBuildError" : "cantBreakError"),
              FU = UU ? eU : nU;
            (jU.getClientOption("canChange") || FU || "You cannot modify this block" !== eU) && KU.m.Au("showBottomMessage", {
              message: nU || eU,
              type: "Error"
            })
          }(1 === jU, pU);
          break;
        case WU.fe.MiddleBarStart:
          KU.m.Au("middleScreenBarInitiate", {
            duration: FU,
            IO: 1 === eU[0],
            horizBarRemOffset: jU
          });
          break;
        case WU.fe.MiddleBarStop:
          KU.m.Au("middleScreenBarRemove");
          break;
        case WU.fe.Hitmarker:
          KU.m.Au("localGunHitmarker", {
            nU: 1 === jU
          });
          break;
        case WU.fe.ShotsLeft:
          KU.m.Au("localPlayerNewShotsLeft", FU);
          break;
        case WU.fe.AimingOverlay:
          KU.m.Au("aimingOverlay", 3 === (3 & jU) ? "sniper" : "none");
          break;
        case WU.fe.BottomMessage:
          KU.m.Au("showBottomMessage", JSON.parse(TU()));
          break;
        case WU.fe.Crosshair:
          OU.inaccuracy = (0, De.c)(FU), (0, lO.d)().crosshairAccuracy(OU.inaccuracy);
          break;
        case WU.fe.ChargeStage:
          break;
        case WU.fe.EmoteWheelClose:
          KU.m.Au("requestEmoteWheelClose");
          break;
        case WU.fe.BlockMined:
          KU.m.Au("localBlockMined");
          break;
        default:
          throw new JU.b(`UiEvent of no kind: what ${UU}`)
      }
    }
    var WO = eU(45708),
      aO = eU(39383),
      zO = eU(2729),
      fO = eU(42548),
      tO = eU(39407),
      HO = eU(7950);
    const DO = 10,
      RO = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      LO = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      SO = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function cO(UU, jU) {
      let eU, nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const OU = () => (eU = (0, zO.n)(eU, jU()), eU);
      return {
        current: OU,
        watch(jU) {
          const eU = () => {
              jU(OU())
            },
            pU = [UU.watch(eU)];
          return null !== nU && pU.push((0, zO.o)((UU => {
            UU.some(nU) && eU()
          }))), null !== FU && pU.push(FU(eU)), () => {
            for (const UU of pU) UU()
          }
        }
      }
    }

    function NO(UU) {
      return UU && {
        name: UU.name,
        amount: UU.amount,
        attributes: UU.attributes
      }
    }
    const XO = new WeakMap;

    function oO(UU) {
      let jU = XO.get(UU);
      return void 0 === jU && (jU = (0, tO.creativeItemIds)().map((jU => ({
        name: UU.nameOfId(jU),
        amount: UU.isStackableId(jU) ? 1 : null,
        attributes: (0, WO.c)("Gun" === (0, tO.itemTypeOf)(jU) ? {
          type: "Gun",
          clipSize: (0, tO.clipSizeOf)(jU)
        } : void 0)
      }))), XO.set(UU, jU)), jU
    }

    function EO(UU, jU, eU, nU) {
      const FU = jU => (UU.flush(nU), jU),
        OU = eU => {
          var nU, FU, OU, pU, KU, TU, wU;
          const qU = UU.slot(eU);
          if (!qU) return null;
          const {
            rootName: uU,
            metaStr: AU
          } = jU.getMetaInfo(qU.name);
          return {
            name: qU.name,
            amount: qU.amount,
            attributes: qU.attributes,
            instance: UU.instance(eU),
            displayName: null !== (nU = qU.attributes.customDisplayName) && void 0 !== nU ? nU : jU.getDisplayName(uU),
            requiresAmmo: "RequiresAmmo" === AU,
            clipSize: null !== (FU = null !== (OU = null === (pU = qU.attributes.customAttributes) || void 0 === pU || null === (KU = pU.gunStats) || void 0 === KU ? void 0 : KU.clipSize) && void 0 !== OU ? OU : null === (TU = jU.getGunStats(uU)) || void 0 === TU ? void 0 : TU.clipSize) && void 0 !== FU ? FU : null === (wU = qU.typeObj) || void 0 === wU ? void 0 : wU.clipSize
          }
        },
        pU = function(UU, jU) {
          let eU = null,
            nU = {
              focus: null,
              recipes: [],
              detail: null
            },
            FU = -1;
          const OU = new Set;
          return {
            read() {
              var OU, pU;
              if (null === eU) return null !== nU.focus && (nU = {
                ...nU,
                focus: null
              }), nU;
              if (nU.focus === eU && FU === UU.changes) return nU;
              if (FU = UU.changes, 0 === UU.length) return nU = {
                focus: eU,
                recipes: [],
                detail: null
              }, nU;
              let KU = 0;
              if (null !== eU.recipe) try {
                KU = jU.getItemId(eU.recipe.name)
              } catch {}
              const TU = UU.craftingView(eU.station, KU, null !== (OU = null === (pU = eU.recipe) || void 0 === pU ? void 0 : pU.bp) && void 0 !== OU ? OU : 0);
              return nU = null === TU ? {
                focus: eU,
                recipes: [],
                detail: null
              } : function(UU, jU, eU) {
                let nU = WU.kb.BYTES;
                const FU = [];
                for (let qU = WU.kb.recipes(UU, 0); qU > 0; qU--) {
                  const eU = WU.fb.flags(UU, nU),
                    OU = {
                      name: jU.nameOfId(WU.fb.item(UU, nU)),
                      bp: WU.fb.recipe(UU, nU),
                      requires: [],
                      produces: WU.fb.produces(UU, nU),
                      haveIngredients: 0 !== (eU & WU.eb.HaveIngredients),
                      listed: 0 !== (eU & WU.eb.Listed)
                    };
                  let pU = WU.fb.requires(UU, nU);
                  for (nU += WU.fb.BYTES; pU > 0; pU--) {
                    const eU = WU.gb.items(UU, nU);
                    OU.requires.push({
                      items: rO(UU, nU + WU.gb.BYTES, eU, jU),
                      amt: WU.gb.amount(UU, nU)
                    }), nU += WU.gb.BYTES + 2 * eU
                  }
                  FU.push(OU)
                }
                const OU = WU.kb.flags(UU, 0);
                if (null === eU.recipe || 0 === (OU & WU.ib.Detail)) return {
                  focus: eU,
                  recipes: FU,
                  detail: null
                };
                const pU = {},
                  KU = {};
                for (let qU = WU.kb.ingredients(UU, 0); qU > 0; qU--) {
                  const eU = WU.ab.item(UU, nU),
                    FU = WU.ab.from(UU, nU),
                    OU = WU.ab.amount(UU, nU);
                  nU += WU.ab.BYTES;
                  const TU = FU === WU.E ? null : rO(UU, nU, FU, jU);
                  if (null !== TU && (nU += 2 * FU), 0 === eU) continue;
                  const wU = jU.nameOfId(eU);
                  pU[wU] = OU, null !== TU && (KU[wU] = TU)
                }
                const {
                  name: TU,
                  bp: wU
                } = eU.recipe;
                return {
                  focus: eU,
                  recipes: FU,
                  detail: {
                    name: TU,
                    bp: wU,
                    craftAllTimes: WU.kb.craftAllTimes(UU, 0),
                    roomForOne: 0 !== (OU & WU.ib.RoomForOne),
                    resultStackable: Boolean(jU.getItemStat(TU, "stackable")),
                    amounts: pU,
                    ingredientsCraftedFrom: KU
                  }
                }
              }(TU, jU, eU), nU
            },
            setFocus(UU) {
              eU = UU;
              for (const jU of [...OU]) jU()
            },
            watchFocus: UU => (OU.add(UU), () => {
              OU.delete(UU)
            })
          }
        }(UU, jU);
      return {
        states: {
          inventory: cO(UU, (() => {
            const eU = UU.length;
            if (0 === eU) return RO;
            const nU = [];
            for (let jU = 0; jU < WU.Ad; jU++) nU.push(NO(UU.slot(jU)));
            const FU = UU.slotIcon,
              OU = nU[UU.selectedSlot];
            0 !== FU && OU && (nU[UU.selectedSlot] = {
              ...OU,
              icon: jU.nameOfId(FU)
            });
            const pU = !0 === jU.getClientOption("creative");
            let KU = [],
              TU = null;
            if (eU > WU.Ad) {
              for (let jU = WU.Ad; jU < eU; jU++) KU.push(NO(UU.slot(jU)));
              TU = {
                type: null,
                pos: [...UU.Be],
                numSlots: eU - WU.Ad,
                ironChest: null
              }
            } else pU && (KU = oO(jU));
            return {
              player: nU,
              chestOrCreative: KU,
              chest: TU,
              creative: pU,
              selectedSlot: UU.selectedSlot,
              freeSlots: UU.freeSlots()
            }
          }), (0, zO.h)("creative")),
          hotbar: cO(UU, (() => {
            if (0 === UU.length) return LO;
            const jU = [];
            for (let UU = 0; UU < DO; UU++) jU.push(OU(UU));
            return {
              items: jU,
              ammo: UU.amountOf("Ammo"),
              selectedSlot: UU.selectedSlot
            }
          }), (0, zO.g)("DisplayName", "GunStats")),
          crafting: cO(UU, pU.read, null, pU.watchFocus),
          heldItemAim: cO(UU, (() => {
            var nU;
            if (!eU()) return SO;
            const FU = null === (nU = UU.held()) || void 0 === nU ? void 0 : nU.typeObj,
              OU = "Gun" === (null === FU || void 0 === FU ? void 0 : FU.type),
              pU = void 0 !== FU && void 0 !== jU.getItemStat(FU.name, "dashImpulse");
            return {
              gun: OU,
              aimable: OU || !0 === (null === FU || void 0 === FU ? void 0 : FU.showsAimingUi),
              chargeName: "Chargeable" === (null === FU || void 0 === FU ? void 0 : FU.type) ? FU.name : null,
              dashName: pU ? FU.name : null
            }
          }), null, (UU => function(UU, jU) {
            let eU = UU();
            return (0, HO.x)((() => {
              const nU = UU();
              nU !== eU && (eU = nU, jU(nU))
            }))
          }(eU, UU)))
        },
        events: {
          hotbarSlotRequested: (0, zO.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, zO.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, zO.d)("numkeyPressed"),
          inventoryDropRequested: (0, zO.d)("DropInvenItem"),
          chestToggled: (0, zO.d)("chestToggleFromServer"),
          chestRefreshed: (0, zO.d)("chestRefreshedFromServer", ZO),
          inventorySynced: (0, zO.d)("syncedInvenFromServer", ZO),
          enchantingTableOpened: (0, zO.d)("enchantingTable", (UU => {
            let {
              position: eU,
              Qq: nU
            } = UU;
            return {
              position: [...eU],
              blockName: jU.getMetaInfo(nU).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(jU) {
            UU.selectSlot(jU), UU.flush(nU)
          },
          removeInventoryItem(jU) {
            let {
              slot: eU,
              amount: nU,
              drop: OU
            } = jU;
            return FU(UU.remove(eU, nU, OU))
          },
          swapInventorySlots(jU) {
            let {
              a: eU,
              b: nU
            } = jU;
            return FU(UU.swap(eU, nU))
          },
          moveInventoryItem(jU) {
            let {
              from: eU,
              to: nU,
              amount: OU
            } = jU;
            return FU(UU.move(eU, nU, OU))
          },
          quickMoveInventoryItem(jU) {
            let {
              slot: eU,
              start: nU,
              end: OU,
              amount: pU
            } = jU;
            return FU(UU.quickMove(eU, nU, OU, pU))
          },
          closeChest() {
            UU.closeChest(), UU.flush(nU), KU.m.Au("chestClosedByPlayer")
          },
          focusCrafting(UU) {
            pU.setFocus(UU)
          },
          craftRecipe(jU) {
            let {
              name: eU,
              bp: nU,
              times: OU
            } = jU;
            return FU(UU.craft(eU, nU, OU))
          },
          salvageItem(jU) {
            let {
              slot: eU,
              name: nU,
              amount: OU
            } = jU;
            return FU(UU.salvage(eU, nU, OU))
          },
          enchantItem(jU) {
            let {
              slot: eU,
              level: nU,
              tablePos: FU
            } = jU;
            UU.enchant(eU, nU, FU)
          }
        },
        queries: {
          enchantingOffer(eU) {
            let {
              slot: nU,
              blockName: FU
            } = eU;
            return function(UU, jU, eU, nU) {
              const FU = UU.slot(eU);
              if (!FU || !jU.getClientOption("canCraft") || !(0, aO.m)(nU) || (0, aO.l)(FU.attributes)) return BO;
              const OU = (0, tO.enchantmentPerksOf)(jU.getItemId(FU.name));
              if (0 === OU.length) return BO;
              const pU = [];
              for (let KU = 0; KU < fO.g; KU++) {
                const {
                  commonProb: UU,
                  uncommonProb: jU,
                  rareProb: eU,
                  epicProb: FU,
                  legendaryProb: OU,
                  level: TU
                } = (0, aO.e)(nU, KU);
                pU.push({
                  level: TU,
                  odds: [UU, jU, eU, FU, OU].map((UU => 100 * UU))
                })
              }
              return {
                perks: [...OU],
                options: pU
              }
            }(UU, jU, nU, FU)
          }
        }
      }
    }
    const BO = Object.freeze({
      perks: [],
      options: []
    });

    function ZO() {
      return null
    }

    function rO(UU, jU, eU, nU) {
      const FU = [];
      for (let OU = 0; OU < eU; OU++) {
        const eU = UU.getUint16(jU + 2 * OU, !0);
        0 !== eU && FU.push(nU.nameOfId(eU))
      }
      return FU
    }
    class YO {
      constructor(UU) {
        this.api = UU, this.positions = new Map, this.targeted = {
          Gy: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          fl: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(UU) {
        let jU = this.positions.get(UU);
        return jU || (this.api.checkValid(UU) || this.api.isLocal(UU) ? (jU = [NaN, NaN, NaN], this.api.readPosition(UU, jU), this.positions.set(UU, jU), jU) : null)
      }
      Fy() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [jU, eU] of this.positions) this.api.readPosition(jU, eU) || this.api.checkValid(jU) || this.api.isLocal(jU) || this.positions.delete(jU);
        const UU = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (WU.u.playerFlags(UU, 0) & WU.Ld.Breaking) && WU.u.breakingProgress(UU, 0) >= 0, this.isBreaking)
          for (let jU = 0; jU < 3; jU++) this.breaking[jU] = WU.u.breakingPos(UU, 0, jU)
      }
      refreshTarget() {
        const UU = this.api.apiView,
          jU = WU.u.targetBlockId(UU, 0);
        if (this.hasTarget = jU !== WU.fd, this.hasTarget) {
          const eU = this.targeted;
          eU.Gy = jU;
          for (let jU = 0; jU < 3; jU++) eU.position[jU] = WU.u.targetBlock(UU, 0, jU), eU.normal[jU] = WU.u.targetNormal(UU, 0, jU), eU.fl[jU] = WU.u.targetAdjacent(UU, 0, jU)
        }
      }
      despawned(UU) {
        const jU = this.positions.get(UU);
        jU && !this.api.isLocal(UU) && (jU.fill(NaN), this.positions.delete(UU))
      }
    }
    var IO = eU(44166),
      GO = eU(44153),
      hO = eU(42082),
      VO = eU(38993);
    const yO = 1,
      iO = 2;
    class gO {
      constructor() {
        this.game = new VO.b, this.client = new VO.b, this.held = 0, this.movesFly = null
      }
      setGame(UU) {
        if (null === UU || "object" !== typeof UU) return !1;
        const {
          key: jU,
          value: eU
        } = UU;
        return "string" === typeof jU && (this.game.setBooleanType(jU, Boolean(eU)), !0)
      }
      setClient(UU, jU) {
        this.client.setBooleanType(UU, jU)
      }
      clearGame() {
        this.game = new VO.b, this.movesFly = null
      }
      setMovesFly(UU) {
        this.movesFly = UU
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? yO : 0) | (this.client._getTotalBooleanVal() ? iO : 0)
      }
      write(UU) {
        const jU = this.perms(),
          {
            movesFly: eU
          } = this;
        if (jU === this.held && null === eU) return !0;
        let nU = WU.Vb.Keep;
        return null !== eU && (nU = eU ? WU.Vb.On : WU.Vb.Off), !(!UU || !(0, WU.Ce)(UU, 0, nU, jU, eU ? 1 : 0)) && (this.held = jU, this.movesFly = null, !0)
      }
    }
    var QO = eU(44345);
    class CO {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = UU, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: TU.c,
          get y() {
            return jU()
          }
        }
      }
      get hasView() {
        const UU = this.api.apiView,
          jU = WU.u.viewProj;
        return 0 !== jU(UU, 0, 3) || 0 !== jU(UU, 0, 7) || 0 !== jU(UU, 0, 11) || 0 !== jU(UU, 0, 15)
      }
      get cameraPosition() {
        const UU = this.api.apiView,
          {
            eye: jU
          } = this;
        for (let eU = 0; eU < 3; eU++) jU[eU] = WU.u.eye(UU, 0, eU);
        return jU
      }
      get cameraDirection() {
        const UU = this.api.apiView,
          jU = WU.u.viewProj,
          eU = jU(UU, 0, 3),
          nU = jU(UU, 0, 7),
          FU = jU(UU, 0, 11),
          OU = Math.hypot(eU, nU, FU),
          {
            forward: pU
          } = this;
        return OU > 0 && (pU[0] = eU / OU, pU[1] = nU / OU, pU[2] = FU / OU), pU
      }
      get cameraHeading() {
        return WU.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return WU.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return WU.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return WU.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(UU) {
        return this.screenPos(UU, !0)
      }
      screenPos(UU, jU) {
        this.clip(UU, jU);
        const {
          clipX: eU,
          clipY: nU,
          clipW: FU
        } = this;
        if (FU > 0) {
          const UU = eU / FU * 50,
            jU = -nU / FU * 50;
          return Math.abs(UU) <= this.screenBandPct.x && Math.abs(jU) <= this.screenBandPct.y ? {
            x: 50 + UU,
            y: 50 + jU
          } : this.clampToBand(UU, jU)
        }
        const OU = this.cameraPosition,
          pU = Math.hypot(UU[0] - OU[0], UU[1] - OU[1], UU[2] - OU[2]),
          KU = this.api.apiView,
          TU = WU.u.viewProj,
          wU = pU > 0 ? eU / pU : 0,
          qU = pU > 0 ? -nU / pU : 0,
          uU = Math.hypot(TU(KU, 0, 1), TU(KU, 0, 5), TU(KU, 0, 9)),
          AU = wU / Math.hypot(TU(KU, 0, 0), TU(KU, 0, 4), TU(KU, 0, 8)),
          lU = qU / uU,
          JU = !(Math.abs(AU) >= .001 || Math.abs(lU) >= .001);
        return this.clampToBand(wU, JU ? -(uU || 1) : qU)
      }
      projectDirectionToScreenPos(UU) {
        if (!this.hasView) return;
        const jU = this.cameraPosition,
          eU = this.along;
        for (let nU = 0; nU < 3; nU++) eU[nU] = jU[nU] + 10 * UU[nU];
        return this.screenPos(eU, !1)
      }
      projectWorldPosToViewport(UU) {
        this.clip(UU, !0);
        const {
          clipX: jU,
          clipY: eU,
          clipW: nU
        } = this;
        return nU > 0 ? {
          x: 50 + jU / nU * 50,
          y: 50 - eU / nU * 50
        } : null
      }
      clip(UU, jU) {
        jU && (0, QO.b)();
        const eU = this.api.apiView,
          nU = UU[0] - WU.u.origin(eU, 0, 0),
          FU = UU[1] - WU.u.origin(eU, 0, 1),
          OU = UU[2] - WU.u.origin(eU, 0, 2),
          pU = WU.u.viewProj;
        this.clipX = pU(eU, 0, 0) * nU + pU(eU, 0, 4) * FU + pU(eU, 0, 8) * OU + pU(eU, 0, 12), this.clipY = pU(eU, 0, 1) * nU + pU(eU, 0, 5) * FU + pU(eU, 0, 9) * OU + pU(eU, 0, 13), this.clipW = pU(eU, 0, 3) * nU + pU(eU, 0, 7) * FU + pU(eU, 0, 11) * OU + pU(eU, 0, 15)
      }
      clampToBand(UU, jU) {
        return (0, TU.f)(UU, jU, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var mO = eU(7981);
    const kO = new TextEncoder,
      sO = new Uint8Array(WU.P * WU.M);
    class bO {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(UU) {
        this.buttons = UU, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(UU) {
        if (this.held) return;
        const jU = new Uint8Array(WU.P),
          eU = new Uint8Array(WU.P);
        let nU = 0,
          FU = 0;
        for (const {
            id: OU,
            keycode: pU
          }
          of this.buttons) {
          if (nU === WU.P) break;
          const {
            read: UU,
            written: KU
          } = kO.encodeInto(OU, sO.subarray(FU, FU + WU.M));
          if (UU < OU.length) continue;
          const TU = mO.m[pU];
          jU[nU] = "number" === typeof TU ? TU : 0, eU[nU] = KU, nU++, FU += KU
        }
        this.held = (0, WU.le)(UU, 0, nU, jU, eU, sO.subarray(0, FU))
      }
    }

    function MO(UU, jU, eU) {
      const nU = kO.encode(jU);
      return nU.length <= WU.M && function(UU, jU, eU, nU) {
        return (0, TF.e)(), (0, WU.Df)(UU, jU, eU, nU)
      }(UU, 0, eU ? 1 : 0, nU)
    }
    const xO = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      vO = new TextDecoder,
      PO = new TextEncoder,
      dO = new Uint8Array(0),
      Up = [0, 0, 0],
      jp = {
        off: WU.Md.Off,
        key: WU.Md.Key,
        touch: WU.Md.Touch
      };
    class ep {
      constructor(UU) {
        var jU;
        this.options = UU, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new bO, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = XU.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new gO, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Hu = UU => {
          if ((0, JU.f)(UU)) throw UU;
          this.onError(UU)
        }, this.api = UU.api, this.tables = UU.tables, this.onError = null !== (jU = UU.onError) && void 0 !== jU ? jU : UU => {
          console.error("Error in client game callback", UU)
        }, this.renderFrame = new CO(this.api, UU.screenBandY), this.live = new YO(this.api), this.chunks = new me(this.api.memory, (() => this.api.apiView)), this.items = new IF({
          api: this.api,
          tables: UU.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: UU.beforeOp
        });
        const eU = () => this.stopped() ? null : this.cmd,
          nU = () => this.sessionLive;
        this.entityInfoWatch = new TO({
          cmd: eU,
          onError: this.onError
        }), this.entityInfo = new wO({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: nU
        }), this.particles = new PF({
          cmd: eU,
          isSessionLive: nU,
          onError: this.onError
        }), this.clientApi = new cF({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: UU.tables,
          cmd: eU,
          sendCmd: () => this.sendCmd(),
          isSessionLive: nU,
          beforeWrite: () => {
            var jU;
            if (this.stopped()) return !1;
            const eU = this.generation;
            return !1 !== (null === (jU = UU.beforeWrite) || void 0 === jU ? void 0 : jU.call(UU)) && eU === this.generation
          },
          playerDbId: () => {
            const UU = this.session;
            if (null === UU) throw new Error("No game session has started, so the local player has no DB id");
            return UU.playerDbId
          },
          playSound: UU.playSound,
          preloadSounds: UU.preloadSounds,
          hasPackModel: UU.hasPackModel,
          connectionSuspended: UU.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Xe({
          api: this.api,
          reportError: jU => {
            var eU;
            this.Hu(jU), null === (eU = UU.reportCameraFault) || void 0 === eU || eU.call(UU, jU)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: UU.cameraScreen,
          showFacing: UU.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= EO(this.items, this.tables, (() => this.localPlayerAlive()), this.Hu), this.itemSources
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
      clickCodeBlock(UU) {
        const jU = this.sessionLive ? this.sendCmd() : null;
        return null !== jU && (eU = jU, nU = 0, FU = UU[0], OU = UU[1], pU = UU[2], (0, TF.e)(), (0, WU.re)(eU, nU, FU, OU, pU));
        var eU, nU, FU, OU, pU
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(UU) {
        const jU = this.liveCmd();
        return null === jU ? (this.pendingZoom = UU, !1) : (this.pendingZoom = null, (0, WU.mg)(jU, 0, UU, 1))
      }
      ZY(UU) {
        const jU = this.stopped() ? null : this.cmd;
        return null !== jU && (0, WU.hg)(jU, 0, UU ? 1 : 0)
      }
      respawn() {
        const UU = this.sessionLive ? this.sendCmd() : null;
        return null !== UU && (jU = UU, eU = 0, (0, TF.e)(), (0, WU.Mf)(jU, eU));
        var jU, eU
      }
      bindCustomButtonKeys(UU) {
        this.customButtons.set(UU)
      }
      pressCustomButton(UU, jU) {
        const eU = this.sessionLive ? this.sendCmd() : null;
        return null !== eU && MO(eU, UU, jU)
      }
      padMove(UU, jU, eU, nU, FU, OU) {
        const pU = this.liveCmd();
        return null !== pU && (0, WU.kf)(pU, 0, UU, jU, eU, nU, FU, OU)
      }
      thirdPersonFor(UU) {
        const jU = this.liveCmd();
        return null !== jU && (0, WU.sg)(jU, 0, null !== UU && void 0 !== UU ? UU : 1 / 0)
      }
      send(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== nU && wF(nU, eU ? lU.Bd : 0, UU, (0, He.g)(jU))
      }
      socketAttached(UU) {
        this.openSocket = UU, this.socketLeftSinceAttach = !1
      }
      socketDetached(UU) {
        this.openSocket === UU && (this.openSocket = 0)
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
      attach(UU) {
        const jU = () => UU.isStopped;
        this.stopped = jU, this.cmd = UU.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const eU = this.api.apiView;
        this.overflowGen = WU.u.eventOverflowGen(eU, 0), this.resyncOwed = 0 !== WU.u.eventOverflowMask(eU, 0), UU.setGameHost(this), UU.setEventWalker((UU => {
          this.api.walk(UU, this, jU)
        }))
      }
      watchPromptPick(UU) {
        this.promptWatch = UU, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : np(WU.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? WU.Ac.None : WU.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : WU.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === UU || UU >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, UU, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(UU) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(UU)
      }
      netEvent(UU) {
        "connection" === UU.type ? UU.phase === lU.H.Activated && UU.conn !== this.activeConn && UU.conn > this.closedThrough ? (this.endSession(), this.activeConn = UU.conn, this.endGameGrants(), this.dropGameCamera()) : UU.phase !== lU.H.Left && UU.phase !== lU.H.Closed || UU.conn !== this.activeConn ? UU.phase === lU.H.Resumed && 0 !== this.activeConn && UU.conn > this.closedThrough && (this.activeConn = UU.conn) : this.closeGame() : UU.conn === this.activeConn && 0 !== UU.conn && (UU.DK === GO.s ? this.gunHit(UU.payload) : UU.DK === qO.oc.EditItemCraftingRecipes || UU.DK === GO.L ? this.items.touch() : (this.serverOptions(UU), this.gameMessage(UU)));
        const jU = this.options.onNetEvent;
        jU && this.guard((() => {
          jU(UU)
        }))
      }
      serverOptions(UU) {
        const jU = this.options.serverOptions,
          eU = jU ? this.decoded(uO, UU) : null;
        if (jU && eU) {
          this.guard((() => {
            jU.applyNewClientOptions(eU)
          }));
          const UU = eU.holdThirdPerson;
          void 0 !== UU && (this.thirdPersonWanted = UU, this.writeOwedThirdPerson())
        }
      }
      gameMessage(UU) {
        let jU = null;
        try {
          jU = function(UU) {
            if ("message" !== UU.type || UU.DK !== qO.oc.GameCodeMessage || UU.payloadKind !== lU.Bc.Msgpack) return null;
            const jU = (0, He.c)(UU.payload);
            if (null === jU || "object" !== typeof jU || "string" !== typeof jU.messageType) throw new Error("GameCodeMessage without a messageType");
            return jU
          }(UU)
        } catch (eU) {
          this.sessionLive && this.onError(eU)
        }
        if (jU) {
          const {
            messageType: UU,
            data: eU
          } = jU;
          if ((0, EU.h)(UU)) return void this.guard((() => {
            (0, EU.e)(UU, eU)
          }));
          "freeCamPerms" === UU && this.freeCam.setGame(eU) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (jU => {
            jU.onReceivedMessageFromServer(UU, eU)
          }))
        }
      }
      decoded(UU, jU) {
        try {
          return UU(jU)
        } catch (eU) {
          return this.onError(eU), null
        }
      }
      setClientFreeCameraGrant(UU, jU) {
        this.freeCam.setClient(UU, jU), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(UU) {
        this.freeCam.setMovesFly(UU), this.writeFreeCam()
      }
      setBlockHighlight(UU) {
        this.highlight = UU, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const UU = this.thirdPersonWanted;
        UU !== this.thirdPersonHeld && this.thirdPersonFor(UU ? void 0 : 0) && (this.thirdPersonHeld = UU)
      }
      writeOwedHighlight() {
        const UU = this.liveCmd();
        if (null === UU || !this.highlightOwed) return;
        const jU = this.highlight;
        this.highlightOwed = null === jU ? !(0, WU.Te)(UU, 0, Up, Up, 0) : !(0, WU.Te)(UU, 0, jU.pos, jU.normal, 1)
      }
      localPlayerBound(UU) {
        var jU, eU;
        if (0 === this.activeConn || this.sessionLive && UU === this.boundId) return;
        const nU = this.sessionLive;
        let FU, pU, KU, TU;
        this.endSession(), nU && this.restartGameCamera();
        try {
          var wU;
          this.session = null;
          const UU = this.options.sessionInfo(this.activeConn);
          if (this.session = UU, !UU) return;
          FU = UU.gameNameWithVariation, pU = null !== (wU = (0, OU.Ib)(FU)) && void 0 !== wU ? wU : void 0, KU = (0, oU.j)(UU.lobbyName), TU = (0, oU.z)(UU.lobbyName)
        } catch (tU) {
          return void this.onError(tU)
        }
        const qU = {
          localPlayerId: String(UU)
        };
        let uU = {},
          AU = [];
        try {
          var lU, JU;
          uU = null !== (lU = null === (JU = this.options.gameFactory((0, OU.Nb)(FU))) || void 0 === JU ? void 0 : JU(TU, KU, pU, qU)) && void 0 !== lU ? lU : {}
        } catch (tU) {
          this.Hu(tU)
        }
        try {
          var WU, aU;
          AU = function(UU, jU) {
            return Object.values({
              ...UU,
              ...jU
            }).filter((UU => null !== UU))
          }(null === (WU = (aU = this.options).defaultPlugins) || void 0 === WU ? void 0 : WU.call(aU, TU, KU, pU, qU), uU.plugins)
        } catch (tU) {
          this.Hu(tU)
        }
        const zU = [uU, ...AU];
        this.owners = zU, this.tickers = zU.filter((UU => void 0 !== UU.yu)), this.renderers = zU.filter((UU => void 0 !== UU.onAfterRender)), this.receivers = zU.filter((UU => void 0 !== UU.onReceivedMessageFromServer)), this.writeAltVeto(zU), this.writeHooks(zU), this.writePublicLobby(TU), this.writeLocalDbId(null !== (jU = null === (eU = this.session) || void 0 === eU ? void 0 : eU.playerDbId) && void 0 !== jU ? jU : null), this.boundId = UU, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(zU, (UU => {
          var jU;
          null === (jU = UU.onCreate) || void 0 === jU || jU.call(UU, this.clientApi)
        }));
        const fU = this.generation;
        setTimeout((() => {
          fU === this.generation && !0 === this.tables.getClientOption("creative") && oO(this.tables)
        }), 0)
      }
      chunkSlot(UU, jU, eU, nU, FU, OU) {
        this.chunks.apply(UU, jU, eU, nU, FU, OU)
      }
      entityAdded(UU) {
        var jU;
        this.entityInfo.stale(UU), null === (jU = this.options.replayEntities) || void 0 === jU || jU.entityAdded(UU)
      }
      entityInfoChanged(UU) {
        var jU;
        this.entityInfo.stale(UU), null === (jU = this.options.replayEntities) || void 0 === jU || jU.entityInfoChanged(UU)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const UU = performance.now();
          this.round(this.tickers, Fp), (0, HO.c)(performance.now() - UU)
        }
      }
      afterWalk(UU) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const jU = this.options.replayEntities;
        jU && this.guard((() => {
          this.entityInfoWatch.want(KO, jU.wantsWatch), jU.flush(this.entityInfoWatch.on)
        }));
        const eU = this.api.apiView,
          nU = WU.u.frameMs(eU, 0);
        hO.i.frame(nU, WU.u.heading(eU, 0), WU.u.pitch(eU, 0), hO.g[UU]);
        const FU = (0, HO.k)(UU, nU);
        if (null !== FU) {
          const UU = this.renderFrame;
          this.guard((() => {
            (0, lO.d)().turnDamageIndicators(UU.cameraHeading), (0, lO.d)().turnSoundCues(UU.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(FU)
          })), this.round(this.renderers, (jU => {
            jU.onAfterRender(FU, UU)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== FU)
        } catch (pU) {
          this.Hu(pU)
        }
        this.showZoom(), this.items.flush(this.Hu), this.writePromptWatch(), this.writeCustomButtons();
        const OU = this.ticks;
        this.ticks = 0, (0, HO.h)(OU, UU, FU, this.Hu)
      }
      entityRemoved(UU) {
        this.live.despawned(UU), this.entityInfo.removed(UU)
      }
      ackEventOverflow() {
        const UU = this.api.apiView,
          jU = WU.u.eventOverflowGen(UU, 0),
          eU = jU - this.overflowGen >>> 0;
        if (0 === eU && !this.resyncOwed) return;
        this.overflowGen = jU;
        const nU = WU.u.eventOverflowMask(UU, 0),
          FU = this.cmd;
        0 === nU || null === FU || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, WU.ye)(FU, 0, nU);
        const OU = this.options.onEventOverflow;
        0 !== eU && OU && this.guard((() => {
          OU(nU, eU)
        }))
      }
      gameCall(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        if (UU === WU.jc.Director) try {
          return this.scriptedCamera.call(jU, eU, nU, FU, OU, pU)
        } catch (wU) {
          return this.Hu(wU), WU.nb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return UU === WU.jc.AltVeto ? WU.l.Allow : 0;
        try {
          return this.callGames(UU, jU, eU, nU, FU, OU, pU, KU)
        } catch (wU) {
          throw (0, JU.f)(wU) && (this.fault = wU), wU
        }
      }
      takeFault() {
        const UU = this.fault;
        return this.fault = void 0, UU
      }
      callGames(UU, jU, eU, nU, FU, OU, pU, KU) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: TU
        } = this.options, wU = String(this.boundId);
        switch (UU) {
          case WU.jc.AltVeto:
          case WU.jc.AltAction: {
            const KU = 0 !== pU,
              [qU, uU, AU] = KU ? [jU, eU, nU] : [void 0, void 0, void 0],
              lU = KU ? TU.nameOfId(FU) : "Air",
              JU = np(OU);
            if (UU === WU.jc.AltAction) return this.first((UU => {
              var jU;
              return null === (jU = UU.onPlayerAltAction) || void 0 === jU ? void 0 : jU.call(UU, wU, qU, uU, AU, lU, JU)
            })), 0;
            const aU = this.first((UU => {
              var jU;
              return null === (jU = UU.onPlayerAttemptAltAction) || void 0 === jU ? void 0 : jU.call(UU, wU, qU, uU, AU, lU, JU)
            }));
            return "preventAction" === aU ? WU.l.Prevent : "preventPlacement" === aU ? WU.l.PreventPlacement : WU.l.Allow
          }
          case WU.jc.Click: {
            const UU = KU,
              qU = 0 !== (UU & WU.Z.Alt),
              uU = 0 !== (UU & WU.Z.HasPos),
              AU = uU ? TU.nameOfId(FU) : "Air",
              [lU, JU, aU] = uU ? [jU, eU, nU] : [null, null, null],
              zU = np(OU),
              fU = 0 !== (UU & WU.Z.Up),
              tU = np(pU);
            if (0 === (UU & WU.Z.AttackOnly) && this.first((UU => {
                var jU, eU;
                return fU ? null === (jU = UU.onPlayerClickUp) || void 0 === jU ? void 0 : jU.call(UU, wU, qU, lU, JU, aU, AU, zU) : null === (eU = UU.onPlayerClick) || void 0 === eU ? void 0 : eU.call(UU, wU, qU, lU, JU, aU, AU, zU)
              })), !fU && !qU && null !== tU) {
              const UU = this.clientApi.getPositionView(tU),
                jU = UU ? [UU[0], UU[1], UU[2]] : [0, 0, 0];
              this.first((UU => {
                var eU;
                return null === (eU = UU.onPlayerAttackEntity) || void 0 === eU ? void 0 : eU.call(UU, wU, tU, jU)
              }))
            }
            return 0
          }
          case WU.jc.ChangeBlock: {
            const UU = TU.nameOfId(FU),
              pU = TU.nameOfId(OU);
            return this.first((FU => {
              var OU;
              return null === (OU = FU.onPlayerChangeBlock) || void 0 === OU ? void 0 : OU.call(FU, wU, jU, eU, nU, UU, pU)
            })), 0
          }
          case WU.jc.DropItem: {
            const UU = TU.nameOfId(jU);
            return this.first((jU => {
              var FU;
              return null === (FU = jU.onPlayerDropItem) || void 0 === FU ? void 0 : FU.call(jU, wU, UU, eU, nU)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${UU}`)), 0
        }
      }
      changeBlockFail(UU, jU, eU, nU, FU, OU, pU) {
        const KU = FU === WU.Xc ? null : vO.decode(this.api.eventBytes(OU, Math.min(FU, pU)));
        this.failures.push({
          LU: [UU, jU, eU],
          SU: nU,
          cU: KU
        })
      }
      changeBlockFailEnd() {
        const UU = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (jU => {
          var eU;
          null === (eU = jU.onChangeBlockFail) || void 0 === eU || eU.call(jU, UU)
        })), this.Au("blockChangeRefused", null), this.Au("EditBoard", {
          pos: null
        }), this.Au("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(UU, jU, eU, nU, FU, OU) {
        UU === WU.Ec.ChestOpened ? this.items.chestOpened(eU, nU, FU) : UU !== WU.Ec.Synced && UU !== WU.Ec.ChestClosed && UU !== WU.Ec.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(UU, jU, eU, nU) {
            switch (UU) {
              case WU.Ec.Synced:
                KU.m.Au("syncedInvenFromServer");
                break;
              case WU.Ec.ChestOpened:
              case WU.Ec.ChestClosed:
                KU.m.Au("chestToggleFromServer", UU === WU.Ec.ChestOpened, !0);
                break;
              case WU.Ec.ChestRefreshed:
                KU.m.Au("chestRefreshedFromServer");
                break;
              case WU.Ec.EnchantingTable:
                KU.m.Au("enchantingTable", {
                  Qq: nU,
                  position: eU
                });
                break;
              case WU.Ec.HotbarRequest:
                KU.m.Au("setSelectedInventorySlotI", jU, !0);
                break;
              case WU.Ec.Scrolled:
                KU.m.Au("ScrollInventorySlot", jU);
                break;
              case WU.Ec.NumberKey:
                KU.m.Au("numkeyPressed", jU + 1);
                break;
              case WU.Ec.DropRequested:
                KU.m.Au("DropInvenItem", 0 !== jU);
                break;
              default:
                throw new JU.b(`InventoryEvent of no kind: what ${UU}`)
            }
          }(UU, jU, [eU, nU, FU], OU)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(UU, jU, eU, nU) {
        this.Au("shotPlayer", {
          playerId: String(UU),
          damage: jU,
          wasCrit: 0 !== nU,
          distance: eU
        })
      }
      localHurt(UU, jU, eU) {
        if (0 === (eU & lU.Zb.Watched)) this.Au("closeShopOnDamaged", null);
        else if (!(0, ZU.f)()) return;
        this.guard((() => {
          KU.m.Au("damagedByOtherPlayer", {
            Jj: null,
            direction: Number.isNaN(jU) ? null : jU,
            se: UU
          })
        }))
      }
      attackHit(UU, jU, eU, nU, FU) {
        this.guard((() => {
          KU.m.Au("yourAttackHit", {
            nU: nU,
            screenPos: this.renderFrame.projectDirectionToScreenPos([UU, jU, eU]),
            hitSelf: FU
          })
        }))
      }
      physicsType(UU) {
        this.localPhysicsType = UU, this.Au("PlayerPhysicsTypeUpdate", UU)
      }
      vehicleEffect(UU, jU, eU, nU, FU) {
        this.guard((() => {
          UU === lU.Td.UPDATE ? (0, rU.f)(jU, {
            icon: eU,
            level: nU,
            displayName: null,
            durationMs: FU
          }) : BU.e.remove(jU)
        }))
      }
      zoomChanged(UU) {
        this.zoom = UU, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Au("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Au("showBottomMessage", xO)
      }
      showZoom() {
        const UU = this.scriptedCamera.holdsView();
        !this.zoomUnshown || UU && this.zoomHeld || (this.zoomUnshown = !1, this.Au("cameraZoomSet", this.zoom)), this.zoomHeld = UU
      }
      gunHit(UU) {
        this.guard((() => {
          const {
            Jj: jU,
            Wj: eU
          } = (0, IO.c)(GO.s, UU);
          KU.m.Au("damagedByOtherPlayer", {
            Jj: jU,
            direction: eU
          })
        }))
      }
      uiEvent(UU, jU, eU, nU, FU, OU, pU, KU) {
        this.guard((() => {
          JO(UU, jU, [eU, nU, FU], OU, this.items, this.options.tables, (() => vO.decode(this.api.eventBytes(pU, KU))))
        }))
      }
      writeAltVeto(UU) {
        const jU = this.cmd;
        if (!jU) return;
        let eU;
        try {
          eU = function(UU, jU) {
            const eU = new Set;
            let nU = !1;
            for (const FU of UU)
              if (FU.onPlayerAttemptAltAction) {
                if (nU = !0, !FU.altVetoBlocks) return {
                  mode: WU.ge.All,
                  roots: []
                };
                for (const UU of FU.altVetoBlocks) eU.add(jU.getMetaInfo(UU).rootId)
              } return nU ? eU.size > WU.Qc ? {
              mode: WU.ge.All,
              roots: []
            } : {
              mode: WU.ge.Filter,
              roots: [...eU]
            } : {
              mode: WU.ge.Off,
              roots: []
            }
          }(UU, this.options.tables)
        } catch (FU) {
          this.onError(FU), eU = {
            mode: WU.ge.All,
            roots: []
          }
        }
        if (eU.mode === WU.ge.Off && !this.vetoSet) return;
        const nU = new Uint8Array(new Uint32Array(eU.roots).buffer);
        (0, WU.Qf)(jU, 0, eU.mode, eU.roots.length, nU) ? this.vetoSet = eU.mode !== WU.ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(UU) {
        const jU = this.cmd;
        if (!jU) return;
        const eU = function(UU) {
          let jU = 0;
          for (const eU of UU) eU.onPlayerAltAction && (jU |= 1 << WU.jc.AltAction), (eU.onPlayerClick || eU.onPlayerClickUp || eU.onPlayerAttackEntity) && (jU |= 1 << WU.jc.Click), eU.onPlayerChangeBlock && (jU |= 1 << WU.jc.ChangeBlock), eU.onPlayerDropItem && (jU |= 1 << WU.jc.DropItem);
          return jU
        }(UU);
        (0 !== eU || this.hooksSet) && ((0, WU.$f)(jU, 0, eU) ? this.hooksSet = 0 !== eU : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const UU = this.cmd;
        UU && !this.stopped() && this.customButtons.write(UU)
      }
      writePromptWatch() {
        const UU = this.cmd,
          jU = this.promptWatch;
        jU !== this.promptWatchSent && UU && !this.stopped() && (0, WU.yg)(UU, 0, jp[jU]) && (this.promptWatchSent = jU)
      }
      writePublicLobby(UU) {
        const jU = this.cmd;
        jU && UU !== this.writtenPublicLobby && ((0, WU.kg)(jU, 0, UU ? 1 : 0) ? this.writtenPublicLobby = UU : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(UU) {
        const jU = this.cmd;
        jU && ((0, WU.dg)(jU, 0, null === UU ? 0 : 1, null === UU ? dO : PO.encode(UU)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(UU) {
        const jU = this.generation;
        for (const nU of this.owners) {
          if (jU !== this.generation) break;
          try {
            const jU = UU(nU);
            if (void 0 !== jU) return jU
          } catch (eU) {
            this.Hu(eU)
          }
        }
      }
      Au(UU, jU) {
        this.guard((() => {
          KU.m.Au(UU, jU)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (UU) {
          this.Hu(UU)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (UU) {
          this.Hu(UU)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = XU.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const UU = this.owners;
        let jU;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (nU) {
          jU = nU
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (nU) {
          jU ??= nU
        }
        this.round(UU, Op, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (nU) {
          jU ??= nU
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (nU) {
          jU ??= nU
        }
        const eU = this.options.onSessionEnd;
        if (eU) try {
          eU()
        } catch (nU) {
          this.onError(nU)
        }
        void 0 !== jU && this.Hu(jU)
      }
      round(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = this.generation;
        for (const OU of UU) {
          if (nU !== this.generation) break;
          try {
            jU(OU)
          } catch (FU) {
            eU ? this.onError(FU) : this.Hu(FU)
          }
        }
      }
      guard(UU) {
        try {
          UU()
        } catch (jU) {
          this.Hu(jU)
        }
      }
    }

    function np(UU) {
      return UU === WU.$c ? null : String(UU)
    }

    function Fp(UU) {
      UU.yu(lU.Kd)
    }

    function Op(UU) {
      var jU;
      null === (jU = UU.onClose) || void 0 === jU || jU.call(UU)
    }

    function pp(UU, jU) {
      UU.watch((() => {
        const eU = function(UU) {
          const jU = [],
            eU = Math.min(DO, UU.length);
          for (let FU = 0; FU < eU; FU++) {
            var nU;
            const eU = null === (nU = UU.slot(FU)) || void 0 === nU ? void 0 : nU.typeObj,
              OU = eU ? (0, tO.gunTypeOf)(eU.id) : void 0;
            void 0 !== OU && jU.push(Wn[OU])
          }
          return jU
        }(UU);
        eU.length > 0 && (jU.preload(eU.flatMap((UU => gn(UU)))), jU.preload(gn(an)))
      }))
    }
    const Kp = "lavaEnter",
      Tp = "lavaExit",
      wp = "lavaPop",
      qp = [Kp, Tp, wp];
    const Ap = [...qp, ...Bn];
    var lp = eU(38939),
      Jp = eU(8051),
      Wp = eU(13544),
      ap = eU(38959);

    function zp(UU) {
      const jU = (0, lp.countDecodesAs)(new Jp.Howl({
          src: [...(0, Wp.r)(UU).src],
          pool: 15,
          preload: !1
        }), "sound"),
        eU = jU.load.bind(jU);
      return jU.load = () => (jU._preload = !0, (0, ap.i)(UU), eU()), jU
    }

    function fp(UU, jU, eU) {
      const nU = UU.listener;
      if (nU.positionX) tp(nU.positionX, jU, eU, 0), tp(nU.positionY, jU, eU, 1), tp(nU.positionZ, jU, eU, 2), tp(nU.forwardX, jU, eU, 3), tp(nU.forwardY, jU, eU, 4), tp(nU.forwardZ, jU, eU, 5), tp(nU.upX, jU, eU, 6), tp(nU.upY, jU, eU, 7), tp(nU.upZ, jU, eU, 8);
      else {
        let UU = !1;
        for (let nU = 0; nU < 9; nU++) UU ||= jU[nU] !== eU[nU];
        UU && (nU.setPosition(jU[0], jU[1], jU[2]), nU.setOrientation(jU[3], jU[4], jU[5], jU[6], jU[7], jU[8]), eU.set(jU))
      }
    }

    function tp(UU, jU, eU, nU) {
      jU[nU] !== eU[nU] && (UU.value = jU[nU], eU[nU] = jU[nU])
    }
    class Hp {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(UU) {
        this.pose.set(UU);
        const jU = Jp.Howler.ctx;
        return !!jU && (jU !== this.watchedCtx && (this.watchedCtx = jU, this.written.fill(Number.NaN), jU.addEventListener("statechange", (() => {
          "running" === jU.state && fp(jU, this.pose, this.written)
        }))), "running" === jU.state && fp(jU, UU, this.written), !0)
      }
      muffle(UU) {
        (0, wn.i)(UU)
      }
      muffleSound(UU, jU, eU) {
        (0, Tn.c)(UU, jU, eU)
      }
    }
    var Dp = eU(42298);
    class Rp {
      constructor(UU) {
        this.screen = UU, this.hidesHud = !1
      }
      show(UU, jU) {
        this.screen.setFade(UU.colour, UU.alpha), this.screen.setLetterbox(!0 === jU.letterbox, UU.alpha < 1), this.setHudHidden(!0 === jU.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(UU) {
        this.hidesHud !== UU && (this.hidesHud = UU, xe.e.set({
          isUiHiddenByCamera: UU
        }))
      }
    }
    let Lp = null,
      Sp = null;

    function cp() {
      return null === Lp && (Lp = document.createElement("div"), Lp.className = "WasmCameraLayer", Lp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Lp)), Lp
    }

    function Np() {
      return Sp ??= new Rp(new Dp.h(cp)), Sp
    }

    function Xp() {
      var UU;
      null === (UU = Sp) || void 0 === UU || UU.clear(), op(null)
    }

    function op(UU) {
      xe.e.get("scriptedCameraFacing") !== UU && xe.e.set({
        scriptedCameraFacing: UU
      })
    }
    var Ep = eU(10072),
      Bp = eU(9986),
      Zp = eU(44195),
      rp = eU(44504),
      Yp = eU(6426);
    const Ip = Object.entries(WU.fc).reduce(((UU, jU) => {
      let [eU, nU] = jU;
      return UU[nU] = eU, UU
    }), []);

    function Gp(UU, jU) {
      var eU;
      return 0 !== ((null !== (eU = UU.itemFlags[jU]) && void 0 !== eU ? eU : 0) & WU.Gc.Stackable)
    }
    const hp = /^(0|[1-9][0-9]*)$/,
      Vp = {
        displayName: (UU, jU) => (0, tO.displayNameOf)(jU),
        description: (UU, jU) => (0, tO.descriptionOf)(jU),
        type: (UU, jU) => (0, tO.itemTypeOf)(jU),
        clipSize: (UU, jU) => (0, tO.clipSizeOf)(jU),
        armourReduction: (UU, jU) => (0, tO.armourReductionOf)(jU),
        dashImpulse: (UU, jU) => (0, tO.dashImpulseOf)(jU),
        scopeType: (UU, jU) => (0, tO.scopeTypeOf)(jU),
        stackable: Gp,
        harvestType: (UU, jU) => Ip[UU.blockHarvestTypes[jU]],
        harvestLevel: (UU, jU) => {
          const eU = UU.blockHarvestLevels[jU];
          return eU === WU.Lc ? void 0 : eU
        },
        harvests: (UU, jU) => {
          var eU;
          const nU = null !== (eU = UU.itemHarvests[jU]) && void 0 !== eU ? eU : 0;
          return 0 !== nU ? Ip[nU] : void 0 === (0, tO.harvestsNullLevelOf)(jU) ? void 0 : null
        },
        level: (UU, jU) => {
          var eU, nU;
          const FU = null !== (eU = UU.itemLevels[jU]) && void 0 !== eU ? eU : WU.Lc;
          return FU !== WU.Lc ? FU : null !== (nU = (0, tO.harvestsNullLevelOf)(jU)) && void 0 !== nU ? nU : void 0
        }
      };

    function yp(UU, jU, eU) {
      return gp(new Uint8Array(Math.floor(UU.length / jU)), UU, jU, eU)
    }

    function ip(UU, jU, eU) {
      return gp(new Uint16Array(Math.floor(UU.length / jU)), UU, jU, eU)
    }

    function gp(UU, jU, eU, nU) {
      const FU = new DataView(jU.buffer, jU.byteOffset, jU.byteLength);
      for (let OU = 0; OU < UU.length; OU++) UU[OU] = nU(FU, OU * eU);
      return UU
    }
    class Qp {
      constructor(UU, jU) {
        this.options = jU, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = UU => {
          const jU = this.idOf(UU);
          if (void 0 === jU) throw new Error(`No item is named ${UU}, an item's root`);
          return jU
        };
        const eU = jU => {
            const eU = jU();
            return new Uint8Array(UU.memory().buffer, UU.scratch(), eU).slice()
          },
          nU = (new TextDecoder).decode(eU((() => UU.queries.itemNames()))).split("\n"),
          FU = eU((() => UU.queries.blockProps())),
          OU = eU((() => UU.queries.itemProps()));
        this.props = {
          blockFlags: yp(FU, WU.A.BYTES, WU.A.flags),
          blockHarvestTypes: yp(FU, WU.A.BYTES, WU.A.harvestType),
          blockHarvestLevels: yp(FU, WU.A.BYTES, WU.A.harvestLevel),
          blockAttachedTops: ip(FU, WU.A.BYTES, WU.A.attachedTop),
          itemFlags: yp(OU, WU.Jc.BYTES, WU.Jc.flags),
          itemHarvests: yp(OU, WU.Jc.BYTES, WU.Jc.harvests),
          itemLevels: yp(OU, WU.Jc.BYTES, WU.Jc.level)
        }, (0, Yp.h)(Object.freeze(nU)), (0, rp.f)()
      }
      idOf(UU) {
        if ("number" === typeof UU) return void 0 === (0, Yp.e)(UU) ? void 0 : UU;
        const jU = (0, Yp.d)(UU);
        return void 0 === jU && hp.test(UU) ? void 0 === (0, Yp.e)(+UU) ? void 0 : +UU : jU
      }
      getMetaInfo(UU) {
        if (!UU || UU === Ep.b) return Ep.d;
        const jU = this.idOf(UU);
        if (void 0 === jU) throw new Error(`Item ${UU} not found in registry`);
        return this.metaOf(jU)
      }
      blockRootId(UU) {
        return 0 !== UU && void 0 !== (0, Yp.e)(UU) ? this.metaOf(UU).rootId : UU
      }
      metaOf(UU) {
        return this.metas[UU] ??= (0, Bp.k)((0, Yp.e)(UU), UU, this.rootIdOf, (0, tO.rootMetaDescOf)(UU))
      }
      getItemId(UU) {
        if (!UU || UU === Ep.b) return 0;
        const jU = this.idOf(UU);
        if (void 0 === jU) throw new Error(`Invalid block name. You sent ${UU}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return jU
      }
      getItemName(UU) {
        if (!UU || UU === Ep.b) return Ep.b;
        const jU = this.idOf(UU);
        if (void 0 === jU) throw new Error(`Item ${UU} not found in registry`);
        return (0, Yp.e)(jU)
      }
      blockNameToBlockId(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (UU === Ep.b) return 0;
        let eU = this.idOf(UU);
        if (void 0 === eU || !this.isBlockId(eU)) {
          const jU = UU.indexOf("|"),
            nU = jU > 0 ? (0, Yp.d)(UU.slice(0, jU)) : void 0;
          eU = void 0 !== nU && this.isBlockId(nU) && (0, tO.rootMetaDescOf)(nU) === UU ? nU : void 0
        }
        if (void 0 !== eU) return eU;
        if (!jU) throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(UU) {
        return UU > 0 && UU < this.props.blockFlags.length
      }
      nameOfId(UU) {
        return 0 !== UU && (0, Yp.e)(UU) || Ep.b
      }
      itemType(UU) {
        const jU = UU ? this.idOf(UU) : void 0;
        if (!jU) return null;
        let eU = this.types.get(jU);
        return void 0 === eU && (eU = Object.freeze({
          id: jU,
          name: (0, Yp.e)(jU),
          meta: this.getMetaInfo(jU),
          stackable: Gp(this.props, jU),
          type: (0, tO.itemTypeNameOf)(jU),
          clipSize: (0, tO.clipSizeOf)(jU),
          scopeType: (0, tO.scopeTypeOf)(jU),
          showsAimingUi: (0, tO.showsAimingUi)(jU)
        }), this.types.set(jU, eU)), eU
      }
      getItemStat(UU, jU) {
        if (Zp.b.has(jU)) {
          const eU = "minChargeStateToUse" === jU ? this.getMetaInfo(UU).rootName : this.getItemName(UU),
            nU = this.options.get((0, Zp.e)(eU, jU));
          if (null !== nU && void 0 !== nU) return nU
        }
        return this.defaultStat(UU, jU, this.statOf(jU))
      }
      getDisplayName(UU) {
        return this.getItemStat(UU, "displayName")
      }
      getDefaultItemStat(UU, jU) {
        return this.defaultStat(UU, jU, this.statOf(jU))
      }
      statOf(UU) {
        const jU = Vp[UU];
        return void 0 === jU && function(UU, jU) {
          throw new Error(`ClientApi.${UU} is not available yet in the wasm client (${jU})`)
        }(`getItemStat("${UU}")`, `a table of the stat: the wasm client answers ${Object.keys(Vp).join(", ")}`), jU
      }
      defaultStat(UU, jU, eU) {
        const nU = this.idOf(UU),
          FU = void 0 === nU ? void 0 : eU(this.props, nU);
        return null !== FU && void 0 !== FU || "displayName" !== jU ? FU : this.getItemName(UU)
      }
      getClientOption(UU) {
        return this.options.get(UU)
      }
      getGunStats(UU) {
        return this.getClientOption(`${UU}GunStats`)
      }
      watchClientOption(UU, jU) {
        return this.options.subscribe(UU, jU)
      }
      isSolidBlockId(UU) {
        var jU;
        return 0 !== ((null !== (jU = this.props.blockFlags[UU]) && void 0 !== jU ? jU : 0) & WU.z.Solid)
      }
      isStackableId(UU) {
        return Gp(this.props, UU)
      }
      isFluidBlockId(UU) {
        var jU;
        return 0 !== ((null !== (jU = this.props.blockFlags[UU]) && void 0 !== jU ? jU : 0) & WU.z.Fluid)
      }
      canPlaceOverBlockId(UU) {
        var jU;
        return 0 !== ((null !== (jU = this.props.blockFlags[UU]) && void 0 !== jU ? jU : 0) & WU.z.PlaceOver)
      }
      attachedTopOf(UU) {
        var jU;
        return null !== (jU = this.props.blockAttachedTops[UU]) && void 0 !== jU ? jU : 0
      }
      isDroplessBlockId(UU) {
        return (0, tO.dropsNothing)(UU)
      }
    }

    function Cp(UU, jU) {
      const eU = new Map;
      return (nU, FU) => {
        const OU = jU.idOf(nU),
          pU = void 0 === OU ? null : (nU => {
            let FU = eU.get(nU);
            if (void 0 === FU) {
              const OU = UU.queries.salvageRecipe(nU),
                pU = new DataView(UU.memory().buffer, UU.scratch(), OU),
                KU = [];
              for (let UU = 0; UU + WU.Wd.BYTES <= OU; UU += WU.Wd.BYTES) KU.push(Object.freeze({
                item: jU.nameOfId(WU.Wd.item(pU, UU)),
                amt: WU.Wd.amount(pU, UU)
              }));
              FU = 0 === KU.length ? null : Object.freeze(KU), eU.set(nU, FU)
            }
            return FU
          })(OU);
        if (null === pU || void 0 === FU) return pU;
        const KU = FU <= 0 ? 1 : FU;
        return pU.map((UU => {
          let {
            item: jU,
            amt: eU
          } = UU;
          return {
            item: jU,
            amt: eU * KU
          }
        }))
      }
    }
    var mp = eU(41922),
      kp = eU(39361),
      sp = eU(39615),
      bp = eU(13204),
      Mp = eU(42220),
      xp = eU(1243),
      vp = eU(42910),
      Pp = eU(55659);
    const dp = -1,
      UK = new Uint8Array(0),
      jK = new TextEncoder;

    function eK(UU) {
      if (null === UU) return null;
      const jU = jK.encode(UU);
      return jU.byteLength < lU.Uc ? jU : jU.subarray(0, lU.Uc - 1)
    }
    class nK {
      constructor(UU) {
        this.deps = UU, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = dp, this.keyframesSettled = !1, this.reloadFrom = dp
      }
      reloadKeyframes() {
        var UU, jU;
        this.keyframesVersion = dp, this.reloadFrom = null !== (UU = null === (jU = this.view()) || void 0 === jU ? void 0 : jU.version) && void 0 !== UU ? UU : dp
      }
      setPlayback(UU) {
        const jU = 1 === this.deps.core.sUU(UU);
        return jU && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = dp, this.reloadFrom = dp), jU
      }
      async open(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const nU = await this.deps.replay.open(UU, jU, eU);
        return "opening" === nU && (this.reloadKeyframes(), this.deps.recorder.prefetch()), nU
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(UU)), jU)
      }
      setSpeed(UU) {
        this.deps.replay.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.replay.setCameraMode(Pp.b.indexOf(UU))
      }
      view() {
        var UU;
        const jU = WU.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === jU) return this.lastView = null, null;
        const eU = new DataView(this.deps.buffer(), jU, WU.Qd.BYTES),
          nU = WU.Qd.version(eU, 0),
          FU = this.lastView;
        if (null !== FU && FU.version === nU) return FU;
        const OU = WU.Qd.markIn(eU, 0),
          pU = {
            version: nU,
            state: WU.Qd.state(eU, 0),
            cameraMode: null !== (UU = Pp.b[WU.Qd.cameraMode(eU, 0)]) && void 0 !== UU ? UU : "recording",
            yu: WU.Qd.yu(eU, 0),
            totalTicks: WU.Qd.totalTicks(eU, 0),
            speed: WU.Qd.speed(eU, 0),
            mark: OU === WU.Pd ? null : {
              inTick: OU,
              outTick: WU.Qd.markOut(eU, 0)
            },
            editVersion: WU.Qd.editVersion(eU, 0)
          };
        return this.lastView = pU, pU
      }
      keyframes() {
        const UU = this.view();
        if (null === UU) return [];
        UU.version !== this.reloadFrom && (this.reloadFrom = dp);
        const jU = this.reloadFrom === dp && UU.state !== lU.vd.Cropping && UU.state !== lU.vd.None,
          eU = jU ? UU.editVersion : UU.version;
        if (eU === this.keyframesVersion && jU === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: nU
        } = this.deps, FU = nU.EUU(), OU = nU.Ul(), pU = [];
        if (0 !== OU && FU > 0) {
          const UU = new DataView(this.deps.buffer(), OU, FU * lU.Nc);
          for (let jU = 0; jU < FU; jU++) {
            const eU = jU * lU.Nc,
              nU = jU => UU.getFloat64(eU + jU, !0);
            pU.push({
              yu: UU.getUint32(eU + lU.Tc, !0),
              position: [nU(lU.Sc), nU(lU.Sc + 8), nU(lU.Sc + 16)],
              direction: [nU(lU.Pc), nU(lU.Pc + 8), nU(lU.Pc + 16)],
              easing: [nU(lU.Qc), nU(lU.Qc + 8), nU(lU.Qc + 16), nU(lU.Qc + 24)]
            })
          }
        }
        return this.keyframesVersion = eU, this.keyframesSettled = jU, this.lastKeyframes = pU, pU
      }
      addKeyframe() {
        const UU = this.deps.apiView(),
          jU = [WU.u.eye(UU, 0, 0), WU.u.eye(UU, 0, 1), WU.u.eye(UU, 0, 2)];
        return this.deps.replay.addKeyframe(jU, function(UU, jU) {
          const eU = Math.cos(jU);
          return [eU * Math.sin(UU), -Math.sin(jU), eU * Math.cos(UU)]
        }(WU.u.heading(UU, 0), WU.u.pitch(UU, 0)))
      }
      setKeyframe(UU) {
        return this.deps.replay.setKeyframe(UU.yu, Float64Array.from([...UU.position, ...UU.direction, ...UU.easing]))
      }
      moveKeyframe(UU, jU) {
        return this.deps.replay.moveKeyframe(UU, jU)
      }
      deleteKeyframes(UU, jU) {
        return this.deps.replay.deleteKeyframes(UU, jU)
      }
      setMark(UU) {
        var jU, eU;
        return this.deps.replay.setMark(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.inTick) && void 0 !== jU ? jU : -1, null !== (eU = null === UU || void 0 === UU ? void 0 : UU.outTick) && void 0 !== eU ? eU : -1)
      }
      crop(UU, jU) {
        const eU = this.deps.replay.crop(UU, jU);
        return eU && this.reloadKeyframes(), eU
      }
      save(UU) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(UU)
      }
      recorderControl(UU) {
        this.deps.recorder.control(UU)
      }
      recorderPrefs(UU, jU) {
        this.deps.recorder.prefs(UU, jU)
      }
      recorderOption(UU, jU) {
        const eU = this.deps.cmd();
        return null !== eU && (0, WU.If)(eU, 0, UU, null === jU ? UK : jK.encode(jU))
      }
      recordFlyingText(UU, jU, eU, nU) {
        const FU = this.deps.cmd(),
          OU = Math.max(0, Math.min(4294967295, Math.round(nU)));
        return null !== FU && (0, WU.Ff)(FU, 0, jU, eU, OU, jK.encode(UU))
      }
      recordPlayerKilled(UU, jU, eU, nU) {
        const FU = this.deps.cmd();
        return null !== FU && (0, WU.Lf)(FU, 0, UU, jU, Math.max(0, eU), jK.encode(nU))
      }
      recordKillfeed(UU, jU, eU) {
        var nU, FU;
        const OU = this.deps.cmd(),
          pU = function(UU) {
            const jU = UU.reduce(((UU, jU) => {
                var eU;
                return UU + qO.Ab + (null !== (eU = null === jU || void 0 === jU ? void 0 : jU.byteLength) && void 0 !== eU ? eU : 0)
              }), 0),
              eU = new Uint8Array(jU),
              nU = new DataView(eU.buffer);
            let FU = 0;
            for (const pU of UU) {
              var OU;
              nU.setUint16(FU, null !== (OU = null === pU || void 0 === pU ? void 0 : pU.byteLength) && void 0 !== OU ? OU : lU.Uc, !0), FU += qO.Ab, null !== pU && (eU.set(pU, FU), FU += pU.byteLength)
            }
            return eU
          }([eK(UU.name), eK(UU.colour), eK(jU.name), eK(jU.colour), eK(eU)]);
        return null !== OU && (0, WU.Gf)(OU, 0, null !== (nU = UU.id) && void 0 !== nU ? nU : WU.cd, null !== (FU = jU.id) && void 0 !== FU ? FU : WU.cd, pU)
      }
      recorderSession(UU, jU) {
        this.deps.recorder.session({
          session: jU,
          lobbyType: UU.lobbyType,
          game: UU.gameNameWithVariation,
          lobby: UU.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.cUU()
      }
      filePartDone(UU, jU) {
        this.deps.recorder.filePartDone(UU, jU)
      }
      fileDone(UU) {
        this.deps.recorder.fileDone(UU)
      }
    }
    const FK = -2147483648;
    class OK {
      constructor(UU) {
        var jU;
        this.deps = UU, this.state = fO.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (jU = UU.now) && void 0 !== jU ? jU : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var UU, jU, eU;
        return null === (UU = null === (jU = (eU = this.deps).live) || void 0 === jU ? void 0 : jU.call(eU)) || void 0 === UU || UU
      }
      activated(UU) {
        var jU, eU;
        this.live && (this.viewerShown(!0 === (null === (jU = (eU = this.deps).viewerOpen) || void 0 === jU ? void 0 : jU.call(eU))), this.deps.client.recorderSession(UU, (0, Pp.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var UU, jU;
        this.live && (this.state.recording || !0 !== (null === (UU = (jU = this.deps).viewerOpen) || void 0 === UU ? void 0 : UU.call(jU))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(lU.hd.ToggleRecording)) : this.deps.notify(bp.c.appCantSave) : this.deps.notify(bp.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(lU.hd.SaveClip) : this.deps.notify(bp.c.appCantSave) : this.deps.notify(bp.c.clippingNotOn)
      }
      viewerShown(UU) {
        this.live && this.deps.client.recorderControl(UU ? lU.hd.ViewerOpened : lU.hd.ViewerClosed)
      }
      setPrefs(UU, jU) {
        if (this.live) {
          const eU = UU && this.deps.canDownload();
          eU && this.releaseOptions(), this.deps.client.recorderPrefs(eU, jU)
        }
      }
      setAllOptions(UU) {
        var jU;
        this.live && (null === (jU = this.heldOptions) || void 0 === jU || jU.clear(), UU.forEach(((UU, jU) => {
          this.sendOption(jU, UU)
        })))
      }
      setOption(UU, jU) {
        this.live && (this.heldOptions ? this.heldOptions.set(UU, jU) : this.sendOption(UU, jU))
      }
      releaseOptions() {
        const UU = this.heldOptions;
        if (UU) {
          this.heldOptions = null;
          for (const [jU, eU] of UU) this.sendOption(jU, eU)
        }
      }
      sendOption(UU, jU) {
        var eU;
        this.deps.client.recorderOption(UU, void 0 === jU || null === jU ? null : null !== (eU = JSON.stringify(jU)) && void 0 !== eU ? eU : null)
      }
      recordFlyingText(UU, jU, eU, nU) {
        this.live && this.deps.client.recordFlyingText(UU, jU, eU, nU)
      }
      recordPlayerKilled(UU, jU, eU, nU) {
        this.live && this.deps.client.recordPlayerKilled(UU, jU, eU, nU)
      }
      recordKillfeed(UU, jU, eU) {
        this.live && this.deps.client.recordKillfeed(UU, jU, eU)
      }
      yu() {
        let UU = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, UU = {
            ...UU,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const jU = Math.floor((this.now() - this.recordingSince) / 1e3);
          jU !== UU.seconds && (UU = {
            ...UU,
            seconds: jU
          })
        }
        this.set(UU)
      }
      onEvent(UU) {
        var jU, eU;
        const {
          notify: nU
        } = this.deps, FU = bp.c;
        switch (UU.what) {
          case lU.fd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), nU(FU.recordingStarted);
            break;
          case lU.fd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && nU(FU.recordingStopped), this.saveState(lU.rd.Recording, "saving");
            break;
          case lU.fd.RecordingDiscarded:
            this.stopRecording(), nU(FU.recordingDiscarded);
            break;
          case lU.fd.RecordingTurnedOff:
            this.stopRecording(), nU(FU.recordingTurnedOff);
            break;
          case lU.fd.LimitReached:
            this.deps.canDownload() && nU(FU.limitReached);
            break;
          case lU.fd.ClipSaved:
            this.saveState(lU.rd.Clip, "saving");
            break;
          case lU.fd.ClipEmpty:
            nU(FU.clipEmpty);
            break;
          case lU.fd.ClippingNotOn:
            nU(FU.clippingNotOn);
            break;
          case lU.fd.Disallowed:
            nU(FU.disallowed);
            break;
          case lU.fd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case lU.fd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case lU.fd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case lU.fd.SaveBusy:
            null === (jU = (eU = this.deps).onSaveState) || void 0 === jU || jU.call(eU, UU.kind, "busy"), nU(FU.saveBusy);
            break;
          case lU.fd.CloseViewerFirst:
            nU(FU.closeViewerFirst)
        }
      }
      fileReady(UU, jU) {
        if (!this.deps.canDownload()) return this.saveState(UU, "failed"), void this.deps.notify(bp.c.appCantSave);
        this.deps.download(jU), this.saveState(UU, "done"), this.deps.notify(UU === lU.rd.Clip ? bp.c.clipSaved : bp.c.recordingSaved)
      }
      failed(UU) {
        this.saveState(UU, "failed"), this.deps.notify(UU === lU.rd.Clip ? bp.c.clipFailed : bp.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(fO.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(UU, jU) {
        var eU, nU;
        null === (eU = (nU = this.deps).onSaveState) || void 0 === eU || eU.call(nU, UU, jU)
      }
      set(UU) {
        UU !== this.state && (this.state = UU, this.deps.onState(UU))
      }
    }
    const pK = new TextDecoder;

    function KK(UU, jU, eU, nU) {
      const FU = [];
      for (let OU = 0; OU < nU; OU++) {
        if (jU + qO.Ab > eU) return null;
        const nU = UU.getUint16(jU, !0);
        if (jU += qO.Ab, nU !== lU.Uc) {
          if (jU + nU > eU) return null;
          FU.push(pK.decode(new Uint8Array(UU.buffer, UU.byteOffset + jU, nU))), jU += nU
        } else FU.push(null)
      }
      return jU === eU ? FU : null
    }

    function TK(UU, jU) {
      let eU = new DataView(new ArrayBuffer(0)),
        nU = !0;
      const FU = {
        replayFailed: (jU, eU, nU) => {
          UU.replayFailed({
            reason: jU,
            code: eU,
            version: nU
          })
        },
        replayOption: (jU, FU, OU, pU) => {
          const KU = function(UU, jU, eU, nU) {
            switch (jU) {
              case lU.sd.Cleared:
                return 0 === nU ? null : void 0;
              case lU.sd.Text:
                return pK.decode(new Uint8Array(UU.buffer, UU.byteOffset + eU, nU));
              case lU.sd.Int:
                return nU === Int32Array.BYTES_PER_ELEMENT ? UU.getInt32(eU, !0) : void 0;
              case lU.sd.Double:
                return nU === Float64Array.BYTES_PER_ELEMENT ? UU.getFloat64(eU, !0) : void 0;
              default:
                return
            }
          }(eU, FU, OU, pU);
          void 0 !== KU ? UU.replayOption({
            key: jU,
            value: KU
          }) : nU = !1
        },
        replayUiEvent: (jU, FU, OU, pU, KU, TU) => {
          const wU = function(UU, jU, eU, nU, FU, OU, pU) {
            const KU = OU + pU;
            switch (jU) {
              case lU.td.FlyingText: {
                const pU = KK(UU, OU, KU, 1);
                return null !== pU && null !== pU[0] ? {
                  what: jU,
                  bj: eU,
                  sj: nU,
                  angle: FU,
                  contentJson: pU[0]
                } : null
              }
              case lU.td.PlayerKilled: {
                const nU = KK(UU, OU, KU, 3);
                return nU ? {
                  what: jU,
                  killstreak: eU,
                  dead: nU[0],
                  killer: nU[1],
                  withItem: nU[2]
                } : null
              }
              case lU.td.Killfeed: {
                const eU = KK(UU, OU, KU, 7);
                return eU ? {
                  what: jU,
                  killerId: eU[0],
                  killerName: eU[1],
                  killerColour: eU[2],
                  victimId: eU[3],
                  victimName: eU[4],
                  victimColour: eU[5],
                  withItem: eU[6]
                } : null
              }
              default:
                return null
            }
          }(eU, jU, FU, OU, pU, KU, TU);
          null !== wU ? UU.replayUiEvent(wU) : nU = !1
        },
        replayFilePart: (eU, FU, OU, pU) => {
          const KU = jU();
          OU + pU > KU.byteLength ? nU = !1 : UU.filePart(eU, FU, new Uint8Array(KU, OU, pU).slice())
        },
        replayFileReady: (jU, eU, nU, FU) => {
          UU.fileReady({
            save: jU,
            kind: eU,
            parts: nU,
            bytes: FU
          })
        },
        recorderEvent: (jU, eU, nU) => {
          UU.recorderEvent({
            what: jU,
            kind: eU,
            save: nU
          })
        },
        replayOpened: (jU, nU, FU) => {
          UU.replayOpened(pK.decode(new Uint8Array(eU.buffer, eU.byteOffset + nU, FU)))
        }
      };
      return (UU, jU, OU, pU) => !(UU < lU._.ReplayFailed || UU > lU._.RecorderEvent) && (eU = jU, nU = !0, (0, WU.ke)(UU, jU, OU, pU, FU) && nU)
    }

    function wK(UU) {
      let jU = null;
      const eU = TK(UU, (() => {
        if (null === jU) throw new Error("a recorder event read outside recorderEventReader's call");
        return jU.buffer
      }));
      return (UU, nU) => {
        jU = nU;
        try {
          ! function(UU, jU) {
            const eU = UU.slice(),
              nU = new DataView(eU.buffer);
            for (let FU = 0; FU < eU.byteLength;) {
              if (FU + lU.Z > eU.byteLength) throw new Error(`the recorder module's events end mid-head at ${FU}`);
              const UU = nU.getUint32(FU, !0),
                OU = 65535 & UU,
                pU = UU >>> 16,
                KU = FU + lU.Z;
              if (KU + pU > eU.byteLength || !jU(OU, nU, KU, pU)) throw new Error(`the recorder module wrote a malformed event ${OU} (${pU} bytes) at ${FU}`);
              FU = KU + (0, lU.Ge)(pU)
            }
          }(UU, eU)
        } finally {
          jU = null
        }
      }
    }
    class qK {
      constructor(UU, jU) {
        this.acks = UU, this.handlers = jU, this.parts = new Map
      }
      onPart(UU, jU, eU) {
        let nU = this.parts.get(UU);
        nU || (nU = [], this.parts.set(UU, nU)), nU[jU] = eU, this.acks.filePartDone(UU, jU)
      }
      onReady(UU) {
        var jU;
        const eU = null !== (jU = this.parts.get(UU.save)) && void 0 !== jU ? jU : [];
        this.parts.delete(UU.save);
        const nU = function(UU, jU, eU) {
          if (UU.length !== jU) return null;
          let nU = 0;
          for (let pU = 0; pU < jU; pU++) {
            if (void 0 === UU[pU]) return null;
            nU += UU[pU].byteLength
          }
          if (nU !== eU) return null;
          if (1 === jU) return UU[0];
          const FU = new Uint8Array(eU);
          let OU = 0;
          for (const pU of UU) FU.set(pU, OU), OU += pU.byteLength;
          return FU
        }(eU, UU.parts, UU.bytes);
        this.acks.fileDone(UU.save), null === nU ? this.handlers.fileIncomplete(UU.save, UU.kind) : this.handlers.fileReady(UU.save, UU.kind, nU)
      }
      onDiscarded(UU) {
        this.parts.delete(UU)
      }
    }

    function uK() {
      return eU.e(88).then((() => eU(66227)))
    }
    class AK {
      constructor(UU) {
        var jU;
        this.deps = UU, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: eU
        } = UU;
        this.recorder = new OK({
          client: eU,
          live: () => {
            var UU;
            return !0 !== (null === (UU = this.viewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          viewerOpen: UU.viewerOpen,
          notify: UU.notify,
          download: jU => {
            var eU;
            null === (eU = UU.download) || void 0 === eU || eU.call(UU, jU)
          },
          canDownload: null !== (jU = UU.canDownload) && void 0 !== jU ? jU : () => !0,
          onState: UU.onRecorderState,
          onSaveState: UU.onSaveState
        }), this.parts = new qK(eU, {
          fileReady: (UU, jU, eU) => {
            var nU;
            jU === lU.rd.Edited ? null === (nU = this.viewer) || void 0 === nU || nU.saveDone(eU) : this.recorder.fileReady(jU, eU)
          },
          fileIncomplete: (UU, jU) => {
            this.saveFailed(jU)
          }
        });
        const nU = {
          replayFailed: UU => {
            var jU;
            null === (jU = this.viewer) || void 0 === jU || jU.onFailed(UU)
          },
          replayOption: jU => {
            var eU;
            null === (eU = UU.onReplayOption) || void 0 === eU || eU.call(UU, jU)
          },
          replayUiEvent: jU => {
            var eU;
            null === (eU = UU.onReplayUiEvent) || void 0 === eU || eU.call(UU, jU)
          },
          filePart: (UU, jU, eU) => {
            this.parts.onPart(UU, jU, eU)
          },
          fileReady: UU => {
            this.parts.onReady(UU)
          },
          replayOpened: jU => {
            var eU;
            null === (eU = UU.onReplayOpened) || void 0 === eU || eU.call(UU, jU)
          },
          recorderEvent: UU => {
            var jU;
            switch (UU.what) {
              case lU.fd.FileDiscarded:
                this.parts.onDiscarded(UU.save);
                break;
              case lU.fd.SaveFailed:
                this.saveFailed(UU.kind);
                break;
              case lU.fd.SaveBusy:
                if (null !== (jU = this.viewer) && void 0 !== jU && jU.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(UU);
                break;
              default:
                this.recorder.onEvent(UU)
            }
          }
        };
        this.sink = function(UU, jU) {
          return {
            onReplayEvent: TK(UU, jU)
          }
        }(nU, UU.buffer), this.recorderEvents = wK(nU)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var UU;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : uK)().catch((UU => {
          throw this.viewerChunk = null, UU
        })), this.viewerChunk.then((UU => (this.viewer ??= new UU.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var UU, jU;
            null === (UU = (jU = this.deps).onViewerChange) || void 0 === UU || UU.call(jU)
          }
        }), this.viewer))))
      }
      activated(UU) {
        this.recorder.activated(UU)
      }
      afterFrame(UU) {
        try {
          UU > 0 && this.recorder.yu()
        } finally {
          var jU;
          null === (jU = this.viewer) || void 0 === jU || jU.afterFrame()
        }
      }
      end() {
        var UU;
        null === (UU = this.viewer) || void 0 === UU || UU.end()
      }
      saveFailed(UU) {
        var jU;
        UU === lU.rd.Edited ? null === (jU = this.viewer) || void 0 === jU || jU.saveFailed(!1) : this.recorder.failed(UU)
      }
    }
    var lK = eU(44155),
      JK = eU(44174),
      WK = eU(7974),
      aK = eU(44347);
    class zK {
      constructor(UU) {
        this.deps = UU, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(UU, jU) {
        if (!this.deps.live() || 0 === UU && 0 === jU) return;
        const eU = (0, De.m)(0, performance.now()),
          nU = this.deps.dragScale();
        (0, aK.g)((() => {
          (0, De.q)(lU.Cb.MouseDown, 0, 0, 0, eU), (0, De.q)(lU.Cb.MouseMove, 0, UU * nU, jU * nU, 0), (0, De.q)(lU.Cb.MouseUp, 0, 0, 0, eU)
        }))
      }
      move(UU) {
        var jU, eU;
        this.analogue[0] = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== jU ? jU : 0, this.analogue[1] = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== eU ? eU : 0, this.send()
      }
      holdVertical(UU, jU) {
        const eU = "freeCamUp" === UU ? WU.Yb.Up : WU.Yb.Down;
        this.keys = jU ? this.keys | eU : this.keys & ~eU, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const UU = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== UU && !(0, WU.Ee)(UU, 0, this.analogue, this.keys)
      }
    }
    var fK = eU(6722),
      tK = eU(1171),
      HK = eU(113),
      DK = eU(13240),
      RK = eU(39300),
      LK = eU(13095),
      SK = eU(5924);

    function cK() {
      const UU = xe.e.get("clientEscMenuOptions"),
        jU = (0, tK.p)(UU);
      return {
        mouse: (0, HK.isMobile)() ? jU : UU.mouseSensitivity,
        touch: jU,
        fovPercent: (0, tK.k)(UU)
      }
    }

    function NK() {
      const UU = (0, DK.b)(),
        jU = cK().mouse;
      return jU > 0 ? UU / jU : 1
    }

    function XK(UU) {
      const jU = () => {
        UU.setSoundPrefs(xe.e.get("soundVolume"), xe.e.get("soundOnFromAd"))
      };
      let eU = null;
      const nU = () => {
        const {
          showFog: jU,
          enableLighting: nU,
          fogChunkDistance: FU,
          chunkFadeIn: OU
        } = xe.e.get("clientEscMenuOptions"), pU = {
          showFog: jU,
          lighting: nU,
          fogChunks: FU,
          chunkFade: OU,
          cellLight: (0, fK.i)("cellLight") ? (0, fK.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        eU && (0, lU.pe)(eU) === (0, lU.pe)(pU) && eU.fogChunks === FU || (eU = pU, UU.setEnvPrefs(eU))
      };
      let FU = null;
      const pU = () => {
        const jU = function() {
          const UU = xe.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: xe.e.get("areNametagsHidden"),
            crouchToggle: UU.crouchIsToggle,
            bhopDisabled: UU.disableBunnyHopping,
            disableBobbing: UU.disableBobbing,
            ezTowering: UU.ezTowering,
            ezBridging: UU.ezBridging,
            showChunkBorders: UU.showChunkBorders,
            touchWalk: !(0, LK.g)(),
            edgeGuard: UU.touchEdgeGuard,
            nametagCutDistance: (0, RK.g)(),
            plainOthers: (0, SK.p)()
          }
        }();
        (0, OU.od)(FU, jU) || (FU = jU, UU.setUiPrefs(jU))
      };
      let TU = null;
      const wU = () => {
        const jU = cK();
        (0, OU.od)(TU, jU) || (TU = jU, UU.setLookPrefs(jU))
      };
      jU(), nU(), pU(), wU();
      const qU = [(0, KU.q)("appManagerUpdated|soundVolume", jU), (0, KU.q)("appManagerUpdated|soundOnFromAd", jU), (0, KU.q)("appManagerUpdated|clientEscMenuOptions", (() => {
        nU(), pU(), wU()
      })), (0, KU.q)(LK.e, pU), (0, KU.q)("appManagerUpdated|enabledDebugFeatures", nU), (0, KU.q)("appManagerUpdated|areNametagsHidden", pU), (0, KU.q)("appManagerUpdated|showDistantNametags", pU), (0, tK.s)(wU)];
      return () => {
        for (const UU of qU) UU()
      }
    }
    var oK = eU(44326),
      EK = eU(44330);
    var BK = (0, EK.e)("lend"),
      ZK = (0, EK.e)("starting"),
      rK = (0, EK.e)("generation"),
      YK = (0, EK.e)("end");
    class IK {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, YK, {
          value: GK
        }), Object.defineProperty(this, BK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rK, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, oK.d)(this, BK)[BK] || (0, oK.d)(this, ZK)[ZK]
      }
      async start(UU) {
        if (this.active) return "busy";
        const jU = (0, oK.d)(this, rK)[rK];
        (0, oK.d)(this, ZK)[ZK] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, oK.d)(this, ZK)[ZK] = !1
        }
        if (jU !== (0, oK.d)(this, rK)[rK]) return "refused";
        const eU = this.deps.beginSave();
        if (!eU) return "refused";
        const nU = Number(BigInt.asUintN(32, UU)),
          FU = Number(BigInt.asUintN(32, UU >> 32n));
        let OU = "refused";
        return this.deps.recorderCall(((UU, jU) => {
          const pU = eU.editState,
            KU = UU.stage(pU.length);
          0 !== KU ? (new Uint8Array(jU.buffer, KU, pU.length).set(pU), UU.mjU(eU.headLen, nU, FU) && (OU = "sealing")) : OU = "tooLarge"
        }), !0), "sealing" !== OU ? (eU.end(), OU) : ((0, oK.d)(this, BK)[BK] = eU, "sealing")
      }
      beforeRecorderStep() {
        const UU = (0, oK.d)(this, BK)[BK];
        if (!UU) return null;
        let jU = -1,
          eU = 0;
        if (!this.deps.recorderCall((UU => {
            jU = UU.kjU(), jU > 0 && (eU = UU.sjU())
          }))) return (0, oK.d)(this, YK)[YK](UU, "stopped");
        if (jU < 0) return (0, oK.d)(this, YK)[YK](UU, "read");
        if (0 === jU) return null;
        const nU = UU.head(eU, jU);
        let FU = !1;
        if (nU && this.deps.recorderCall(((UU, eU) => {
            const OU = UU.stage(jU);
            0 !== OU && (new Uint8Array(eU.buffer, OU, jU).set(nU), FU = !0)
          }), !0), FU) return null;
        const OU = UU.givenUp();
        this.deps.recorderCall((UU => {
          UU.bjU()
        }));
        const pU = (0, oK.d)(this, YK)[YK](UU, OU ? "givenUp" : "stopped");
        return OU && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), pU
      }
      stop() {
        (0, oK.d)(this, rK)[rK]++;
        const UU = (0, oK.d)(this, BK)[BK];
        UU && (this.deps.recorderCall((UU => {
          UU.bjU()
        })), (0, oK.d)(this, YK)[YK](UU, "stopped"))
      }
    }

    function GK(UU, jU) {
      return (0, oK.d)(this, BK)[BK] = null, UU.end(), jU
    }

    function hK(UU, jU) {
      const eU = new Uint8Array(4),
        nU = new DataView(eU.buffer);
      return nU.setUint8(0, UU ? 1 : 0), nU.setUint16(2, Math.max(0, Math.min(65535, Math.round(jU))), !0), eU
    }

    function VK(UU, jU) {
      return UU > function(UU) {
        return 16777216 + 314572.8 * Math.max(0, UU)
      }(jU) + 33554432
    }
    let yK = null;

    function iK(UU) {
      return yK ??= async function(UU) {
        const jU = UU.loadInFlight();
        jU && await jU.catch((() => {}));
        if (UU.trapped()) return "trapped";
        if (UU.busy() || !VK(UU.memoryBytes(), UU.clipSeconds())) return "Wu";
        UU.unload();
        let eU = !1;
        try {
          eU = await UU.load()
        } catch {
          eU = !1
        }
        if (!eU) return UU.trapped() ? "trapped" : UU.ll() ? "ll" : "failed";
        return "recycled"
      }(UU).finally((() => {
        yK = null
      })), yK
    }
    const gK = "Replay recording couldn't load, so try again.",
      QK = "Replay recording stopped working, so reload the page to record replays again.",
      CK = new Set([lU.hd.ToggleRecording, lU.hd.SaveClip]);
    var mK = (0, EK.e)("bindings"),
      kK = (0, EK.e)("module"),
      sK = (0, EK.e)("memory"),
      bK = (0, EK.e)("trapped"),
      MK = (0, EK.e)("busyAtStep"),
      xK = (0, EK.e)("ll"),
      vK = (0, EK.e)("recycleDue"),
      PK = (0, EK.e)("loading"),
      dK = (0, EK.e)("generation"),
      UT = (0, EK.e)("viewDrawn"),
      jT = (0, EK.e)("refusedByGame"),
      eT = (0, EK.e)("clip"),
      nT = (0, EK.e)("session"),
      FT = (0, EK.e)("control"),
      OT = (0, EK.e)("deferred"),
      pT = (0, EK.e)("coreU8"),
      KT = (0, EK.e)("coreU32"),
      TT = (0, EK.e)("moduleU8"),
      wT = (0, EK.e)("edited"),
      qT = (0, EK.e)("sendSession"),
      uT = (0, EK.e)("checkNotInEvents"),
      AT = (0, EK.e)("clipping"),
      lT = (0, EK.e)("busy"),
      JT = (0, EK.e)("useHeldClipping"),
      WT = (0, EK.e)("use"),
      aT = (0, EK.e)("ensureLoaded"),
      zT = (0, EK.e)("loadOnce"),
      fT = (0, EK.e)("recycleAfterStep"),
      tT = (0, EK.e)("settleRecycle"),
      HT = (0, EK.e)("load"),
      DT = (0, EK.e)("attach"),
      RT = (0, EK.e)("resendHeld"),
      LT = (0, EK.e)("recycle"),
      ST = (0, EK.e)("send"),
      cT = (0, EK.e)("unload"),
      NT = (0, EK.e)("moduleGone"),
      XT = (0, EK.e)("dropModule"),
      oT = (0, EK.e)("coreBytes"),
      ET = (0, EK.e)("coreWords"),
      BT = (0, EK.e)("moduleBytes"),
      ZT = (0, EK.e)("loadFailed"),
      rT = (0, EK.e)("call"),
      YT = (0, EK.e)("guard"),
      IT = (0, EK.e)("trapOn");
    class GT {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, IT, {
          value: Tw
        }), Object.defineProperty(this, YT, {
          value: Kw
        }), Object.defineProperty(this, rT, {
          value: pw
        }), Object.defineProperty(this, ZT, {
          value: Ow
        }), Object.defineProperty(this, BT, {
          value: Fw
        }), Object.defineProperty(this, ET, {
          value: nw
        }), Object.defineProperty(this, oT, {
          value: ew
        }), Object.defineProperty(this, XT, {
          value: jw
        }), Object.defineProperty(this, NT, {
          value: Uw
        }), Object.defineProperty(this, cT, {
          value: dT
        }), Object.defineProperty(this, ST, {
          value: PT
        }), Object.defineProperty(this, LT, {
          value: vT
        }), Object.defineProperty(this, RT, {
          value: xT
        }), Object.defineProperty(this, DT, {
          value: MT
        }), Object.defineProperty(this, HT, {
          value: bT
        }), Object.defineProperty(this, tT, {
          value: sT
        }), Object.defineProperty(this, fT, {
          value: kT
        }), Object.defineProperty(this, zT, {
          value: mT
        }), Object.defineProperty(this, aT, {
          value: CT
        }), Object.defineProperty(this, WT, {
          value: QT
        }), Object.defineProperty(this, JT, {
          value: gT
        }), Object.defineProperty(this, lT, {
          value: iT
        }), Object.defineProperty(this, AT, {
          value: yT
        }), Object.defineProperty(this, uT, {
          value: VT
        }), Object.defineProperty(this, qT, {
          value: hT
        }), Object.defineProperty(this, mK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, MK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, UT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wT, {
          writable: !0,
          value: void 0
        }), (0, oK.d)(this, wT)[wT] = new IK({
          ensureLoaded: () => (0, oK.d)(this, aT)[aT](),
          recorderCall: (UU, jU) => {
            jU && (0, oK.d)(this, uT)[uT]("an edited save's stage");
            const eU = (0, oK.d)(this, rT)[rT](((jU, eU) => (UU(jU, eU), !0)));
            return null !== eU && void 0 !== eU && eU
          },
          beginSave: UU.beginSave,
          givenUp: UU.givenUp
        })
      }
      get active() {
        return null !== (0, oK.d)(this, kK)[kK]
      }
      get trapped() {
        return (0, oK.d)(this, bK)[bK]
      }
      get busy() {
        return (0, oK.d)(this, MK)[MK]
      }
      get loading() {
        return null !== (0, oK.d)(this, PK)[PK]
      }
      prefetch() {
        (0, oK.d)(this, xK)[xK] || (0, oK.d)(this, bK)[bK] || (0, oK.d)(this, kK)[kK] || (0, oK.d)(this, PK)[PK] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, oK.d)(this, UT)[UT] = !0, (0, oK.d)(this, JT)[JT]()
      }
      gateOpened() {
        (0, oK.d)(this, jT)[jT] && (0, oK.d)(this, JT)[JT]()
      }
      prefs(UU, jU) {
        (0, oK.d)(this, eT)[eT] = {
          on: UU,
          seconds: jU
        }, (0, oK.d)(this, ST)[ST](lU.cd.Prefs, hK(UU, jU)), (0, oK.d)(this, JT)[JT]()
      }
      control(UU) {
        const jU = function(UU) {
          return new Uint8Array([UU, 0, 0, 0])
        }(UU);
        if (CK.has(UU)) {
          if (!(0, oK.d)(this, bK)[bK]) return (0, oK.d)(this, kK)[kK] ? void(0, oK.d)(this, ST)[ST](lU.cd.Control, jU) : ((0, oK.d)(this, FT)[FT] = jU, void(0, oK.d)(this, WT)[WT]());
          this.deps.failed(QK)
        } else(0, oK.d)(this, xK)[xK] || this.deps.coreCommand(lU.cd.Control, jU)
      }
      session(UU) {
        (0, oK.d)(this, nT)[nT] = UU, (0, oK.d)(this, qT)[qT](UU)
      }
      filePartDone(UU, jU) {
        (0, oK.d)(this, ST)[ST](lU.cd.FilePartDone, function(UU, jU) {
          const eU = new Uint8Array(8),
            nU = new DataView(eU.buffer);
          return nU.setUint32(0, UU, !0), nU.setUint32(4, jU, !0), eU
        }(UU, jU))
      }
      fileDone(UU) {
        return (0, oK.d)(this, ST)[ST](lU.cd.FileDone, function(UU) {
          const jU = new Uint8Array(4);
          return new DataView(jU.buffer).setUint32(0, UU, !0), jU
        }(UU)), (0, oK.d)(this, fT)[fT]()
      }
      saveEdited(UU) {
        return (0, oK.d)(this, uT)[uT]("saveEdited"), (0, oK.d)(this, wT)[wT].start(UU)
      }
      afterFrame() {
        if (!(0, oK.d)(this, kK)[kK]) return;
        "read" === (0, oK.d)(this, wT)[wT].beforeRecorderStep() && (0, oK.d)(this, fT)[fT]();
        const UU = (0, oK.d)(this, vK)[vK];
        (0, oK.d)(this, vK)[vK] = null;
        const jU = (0, oK.d)(this, kK)[kK],
          eU = (0, oK.d)(this, sK)[sK];
        if (!jU || !eU) return void(null === UU || void 0 === UU || UU.resolve((0, oK.d)(this, bK)[bK] ? "trapped" : "Wu"));
        const {
          core: nU
        } = this.deps, FU = nU.LUU(2);
        let OU, pU, KU, TU, wU = 0,
          qU = 0;
        if (0 !== FU) {
          var uU, AU;
          const UU = (0, oK.d)(this, ET)[ET]();
          wU = null !== (uU = UU[FU >>> 2]) && void 0 !== uU ? uU : 0, qU = null !== (AU = UU[1 + (FU >>> 2)]) && void 0 !== AU ? AU : 0
        }
        try {
          if (qU > 0) {
            const UU = jU.feed(qU);
            0 !== UU && (0, oK.d)(this, BT)[BT](eU).set((0, oK.d)(this, oT)[oT]().subarray(wU, wU + qU), UU)
          }
          OU = jU.step(), pU = jU.vjU(), KU = jU.PjU(), TU = jU.djU()
        } catch (JU) {
          if (!(0, oK.d)(this, IT)[IT](JU)) throw null === UU || void 0 === UU || UU.resolve("Wu"), JU;
          return void(null === UU || void 0 === UU || UU.resolve("trapped"))
        }
        if (OU > 0) {
          const UU = nU.DUU(2, OU);
          0 !== UU && (0, oK.d)(this, oT)[oT]().set((0, oK.d)(this, BT)[BT](eU).subarray(pU, pU + OU), UU)
        }
        if (KU > 0) {
          (0, oK.d)(this, OT)[OT] = [];
          try {
            this.deps.events(new Uint8Array(eU.buffer, TU, KU), eU)
          } catch (JU) {
            throw null === UU || void 0 === UU || UU.resolve("Wu"), JU
          } finally {
            const UU = (0, oK.d)(this, OT)[OT];
            (0, oK.d)(this, OT)[OT] = null;
            for (const [jU, eU] of UU)(0, oK.d)(this, ST)[ST](jU, eU)
          }
        }
        const lU = (0, oK.d)(this, lT)[lT]();
        if (!(0, oK.d)(this, AT)[AT]() && !lU) return (0, oK.d)(this, cT)[cT](), void(null === UU || void 0 === UU || UU.resolve("Wu"));
        lU !== (0, oK.d)(this, MK)[MK] && null !== (0, oK.d)(this, kK)[kK] && ((0, oK.d)(this, MK)[MK] = lU, this.deps.busyOrModuleChanged()), null === UU || void 0 === UU || UU.resolve((0, oK.d)(this, LT)[LT]())
      }
      dispose() {
        (0, oK.d)(this, xK)[xK] = !0, (0, oK.d)(this, cT)[cT]()
      }
    }

    function hT(UU) {
      (0, oK.d)(this, ST)[ST](lU.cd.Session, function(UU) {
        const jU = new TextEncoder,
          eU = jU.encode(UU.game).subarray(0, 65535),
          nU = jU.encode(UU.lobby).subarray(0, 65535),
          FU = new Uint8Array(22 + eU.length + 2 + nU.length),
          OU = new DataView(FU.buffer);
        OU.setFloat64(0, UU.unixMs, !0), OU.setBigUint64(8, BigInt.asUintN(64, UU.session), !0), OU.setUint8(16, UU.lobbyType);
        let pU = 20;
        for (const KU of [eU, nU]) OU.setUint16(pU, KU.length, !0), FU.set(KU, pU + 2), pU += 2 + KU.length;
        return FU
      }({
        ...UU,
        unixMs: this.deps.unixNow()
      }))
    }

    function VT(UU) {
      false
    }

    function yT() {
      var UU, jU;
      return null !== (UU = null === (jU = (0, oK.d)(this, eT)[eT]) || void 0 === jU ? void 0 : jU.on) && void 0 !== UU && UU
    }

    function iT() {
      const UU = (0, oK.d)(this, kK)[kK];
      let jU = !0;
      if (UU) try {
        jU = UU.busy()
      } catch (eU) {
        if (!(0, oK.d)(this, IT)[IT](eU)) throw eU
      }
      return jU || (0, oK.d)(this, wT)[wT].active
    }

    function gT() {
      (0, oK.d)(this, UT)[UT] && (0, oK.d)(this, AT)[AT]() && (0, oK.d)(this, WT)[WT]()
    }
    async function QT() {
      if (!(0, oK.d)(this, xK)[xK]) return this.deps.allowed() ? void await (0, oK.d)(this, aT)[aT]() : ((0, oK.d)(this, FT)[FT] = null, void((0, oK.d)(this, jT)[jT] = !0));
      (0, oK.d)(this, FT)[FT] = null
    }

    function CT() {
      return (0, oK.d)(this, bK)[bK] || (0, oK.d)(this, xK)[xK] ? Promise.resolve(!1) : (0, oK.d)(this, kK)[kK] ? Promise.resolve(!0) : ((0, oK.d)(this, jT)[jT] = !1, (0, oK.d)(this, PK)[PK] ??= (0, oK.d)(this, zT)[zT](), (0, oK.d)(this, PK)[PK])
    }
    async function mT() {
      let UU = !1;
      try {
        return UU = await (0, oK.d)(this, HT)[HT](), UU
      } finally {
        UU || ((0, oK.d)(this, FT)[FT] = null), (0, oK.d)(this, PK)[PK] = null
      }
    }

    function kT() {
      if (!(0, oK.d)(this, kK)[kK]) return Promise.resolve((0, oK.d)(this, bK)[bK] ? "trapped" : "Wu");
      if (!(0, oK.d)(this, vK)[vK]) {
        let UU = () => {};
        const jU = new Promise((jU => {
          UU = jU
        }));
        (0, oK.d)(this, vK)[vK] = {
          promise: jU,
          resolve: UU
        }
      }
      return (0, oK.d)(this, vK)[vK].promise
    }

    function sT(UU) {
      const jU = (0, oK.d)(this, vK)[vK];
      (0, oK.d)(this, vK)[vK] = null, null === jU || void 0 === jU || jU.resolve(UU)
    }
    async function bT() {
      let UU = (0, oK.d)(this, mK)[mK];
      if (!UU) {
        const jU = (0, oK.d)(this, dK)[dK];
        try {
          UU = await this.deps.load()
        } catch (eU) {
          return jU === (0, oK.d)(this, dK)[dK] && await (0, oK.d)(this, ZT)[ZT](eU), !1
        }
        if (jU !== (0, oK.d)(this, dK)[dK]) return this.deps.unload(), !1;
        const nU = UU,
          FU = (0, oK.d)(this, YT)[YT]((() => nU.BUU()));
        if (void 0 === FU) return !1;
        const OU = this.deps.core.ZUU();
        if (FU !== OU) return await (0, oK.d)(this, ZT)[ZT](new Error(`recorder port version ${FU}, the core's ${OU}`)), !1;
        (0, oK.d)(this, mK)[mK] = UU
      }
      const jU = UU;
      try {
        if (!(0, oK.d)(this, YT)[YT]((() => ((0, oK.d)(this, kK)[kK] = new jU.UeU, (0, oK.d)(this, sK)[sK] = jU.MjU(), !0)))) return !1;
        (0, oK.d)(this, RT)[RT]();
        const UU = (0, oK.d)(this, FT)[FT];
        return (0, oK.d)(this, FT)[FT] = null, UU && (0, oK.d)(this, ST)[ST](lU.cd.Control, UU), (0, oK.d)(this, DT)[DT]()
      } catch (eU) {
        return (0, oK.d)(this, cT)[cT](), await (0, oK.d)(this, ZT)[ZT](eU), !1
      }
    }

    function MT() {
      return this.deps.core.RUU(0), 1 === this.deps.core.RUU(1) || ((0, oK.d)(this, cT)[cT](), this.deps.failed(gK), !1)
    }

    function xT() {
      (0, oK.d)(this, eT)[eT] && (0, oK.d)(this, ST)[ST](lU.cd.Prefs, hK((0, oK.d)(this, eT)[eT].on, (0, oK.d)(this, eT)[eT].seconds)), (0, oK.d)(this, nT)[nT] && (0, oK.d)(this, qT)[qT]((0, oK.d)(this, nT)[nT])
    }

    function vT() {
      return iK({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var UU, jU;
          return null !== (UU = null === (jU = (0, oK.d)(this, eT)[eT]) || void 0 === jU ? void 0 : jU.seconds) && void 0 !== UU ? UU : 0
        },
        trapped: () => (0, oK.d)(this, bK)[bK],
        busy: () => (0, oK.d)(this, lT)[lT](),
        loadInFlight: () => (0, oK.d)(this, PK)[PK],
        ll: () => (0, oK.d)(this, xK)[xK],
        unload: () => {
          (0, oK.d)(this, cT)[cT]()
        },
        load: () => (0, oK.d)(this, aT)[aT]()
      })
    }

    function PT(UU, jU) {
      (0, oK.d)(this, OT)[OT] ? (0, oK.d)(this, OT)[OT].push([UU, jU]): (0, oK.d)(this, rT)[rT](((eU, nU) => {
        const FU = eU.xjU(jU.length);
        0 !== FU && (new Uint8Array(nU.buffer, FU, jU.length).set(jU), eU.command(UU, jU.length))
      }))
    }

    function dT() {
      (0, oK.d)(this, dK)[dK]++, (0, oK.d)(this, tT)[tT]("Wu"), (0, oK.d)(this, wT)[wT].stop(), this.deps.core.RUU(0), (0, oK.d)(this, XT)[XT](), (0, oK.d)(this, bK)[bK] || ((0, oK.d)(this, mK)[mK] = null, this.deps.unload()), (0, oK.d)(this, NT)[NT]()
    }

    function Uw() {
      (0, oK.d)(this, MK)[MK] = !1, this.deps.busyOrModuleChanged()
    }

    function jw() {
      (0, oK.d)(this, rT)[rT]((UU => {
        UU.free()
      })), (0, oK.d)(this, kK)[kK] = null, (0, oK.d)(this, sK)[sK] = null, (0, oK.d)(this, TT)[TT] = null
    }

    function ew() {
      var UU;
      const jU = this.deps.coreBuffer();
      return (null === (UU = (0, oK.d)(this, pT)[pT]) || void 0 === UU ? void 0 : UU.buffer) !== jU && ((0, oK.d)(this, pT)[pT] = new Uint8Array(jU)), (0, oK.d)(this, pT)[pT]
    }

    function nw() {
      var UU;
      const jU = this.deps.coreBuffer();
      return (null === (UU = (0, oK.d)(this, KT)[KT]) || void 0 === UU ? void 0 : UU.buffer) !== jU && ((0, oK.d)(this, KT)[KT] = new Uint32Array(jU, 0, jU.byteLength >>> 2)), (0, oK.d)(this, KT)[KT]
    }

    function Fw(UU) {
      var jU;
      const eU = UU.buffer;
      return (null === (jU = (0, oK.d)(this, TT)[TT]) || void 0 === jU ? void 0 : jU.buffer) !== eU && ((0, oK.d)(this, TT)[TT] = new Uint8Array(eU)), (0, oK.d)(this, TT)[TT]
    }
    async function Ow(UU) {
      await this.deps.staleOr(UU, (() => {
        this.deps.failed(gK)
      }))
    }

    function pw(UU) {
      const jU = (0, oK.d)(this, kK)[kK],
        eU = (0, oK.d)(this, sK)[sK];
      if (jU && eU) return (0, oK.d)(this, YT)[YT]((() => UU(jU, eU)))
    }

    function Kw(UU) {
      if (!(0, oK.d)(this, bK)[bK]) try {
        return UU()
      } catch (jU) {
        if (!(0, oK.d)(this, IT)[IT](jU)) throw jU;
        return
      }
    }

    function Tw(UU) {
      return UU instanceof WebAssembly.RuntimeError && ((0, oK.d)(this, bK)[bK] = !0, (0, oK.d)(this, kK)[kK] = null, (0, oK.d)(this, sK)[sK] = null, (0, oK.d)(this, TT)[TT] = null, (0, oK.d)(this, mK)[mK] = null, (0, oK.d)(this, FT)[FT] = null, (0, oK.d)(this, NT)[NT](), (0, oK.d)(this, tT)[tT]("trapped"), this.deps.core.RUU(0), (0, oK.d)(this, wT)[wT].stop(), this.deps.crash(this.deps.markTrapped(UU)), this.deps.failed(QK), !0)
    }
    var ww = eU(55668);
    const qw = new Map([
      ["skyblock", () => eU.e(72).then((() => eU(66421)))]
    ]);

    function uw(UU) {
      const jU = qw.get(UU);
      return jU ? jU().then((() => {
        const jU = (0, ww.e)(UU);
        if (!jU) throw new Error(`${UU}'s replay hook module registered no hook`);
        return jU
      })) : null
    }
    class Aw {
      constructor(UU) {
        this.deps = UU, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(UU) {
        if (this.pending.clear(), UU === this.game && null !== this.hook) return void(this.all = !0);
        const jU = ++this.generation;
        this.game = UU, this.hook = null, this.all = !1;
        const eU = this.deps.loadHook(UU);
        null === eU || void 0 === eU || eU.then((UU => {
          jU === this.generation && (this.hook = UU, this.all = !0)
        }), (UU => {
          jU === this.generation && this.deps.onError(UU)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(UU) {
        null === this.hook || this.all || this.pending.set(UU, !0)
      }
      entityInfoChanged(UU) {
        null === this.hook || this.all || this.pending.has(UU) || this.pending.set(UU, !1)
      }
      flush(UU) {
        const {
          hook: jU
        } = this;
        if (null === jU || !UU || !this.all && 0 === this.pending.size) return;
        const eU = this.deps.cmd();
        if (null === eU) return;
        const {
          api: nU
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: UU,
            count: jU
          } = eO(nU, this.ids);
          this.ids = UU;
          for (let eU = 0; eU < jU; eU++) this.pending.set(UU[eU], !0)
        }
        const FU = this.ids = nO(this.ids, this.pending.size);
        let OU = 0;
        for (const wU of this.pending.keys()) FU[OU++] = wU;
        const pU = [],
          KU = FO(nU, FU, OU, ((UU, jU) => {
            null !== jU && pU.push({
              serverId: UU,
              info: jU,
              spawned: !0 === this.pending.get(UU)
            })
          }));
        if (KU) {
          this.pending.clear();
          for (const {
              serverId: UU,
              info: nU,
              spawned: FU
            }
            of pU) try {
            jU(nU, {
              setFacingTolerance: jU => {
                null === jU && FU || SF(eU, UU, jU) || this.pending.set(UU, FU)
              }
            })
          } catch (TU) {
            this.deps.onError(TU)
          }
        }
      }
    }
    var lw = (0, EK.e)("bindings"),
      Jw = (0, EK.e)("module"),
      Ww = (0, EK.e)("memory"),
      aw = (0, EK.e)("trapped"),
      zw = (0, EK.e)("generation"),
      fw = (0, EK.e)("loading"),
      tw = (0, EK.e)("lend"),
      Hw = (0, EK.e)("givenUp"),
      Dw = (0, EK.e)("afterSave"),
      Rw = (0, EK.e)("opens"),
      Lw = (0, EK.e)("saveAskedAt"),
      Sw = (0, EK.e)("unload"),
      Nw = (0, EK.e)("dropModule"),
      Xw = (0, EK.e)("loadFailed"),
      ow = (0, EK.e)("saveReadsBody"),
      Ew = (0, EK.e)("command"),
      Bw = (0, EK.e)("call"),
      Zw = (0, EK.e)("guard"),
      rw = (0, EK.e)("trapOn");
    class Yw {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, rw, {
          value: Qw
        }), Object.defineProperty(this, Zw, {
          value: gw
        }), Object.defineProperty(this, Bw, {
          value: iw
        }), Object.defineProperty(this, Ew, {
          value: yw
        }), Object.defineProperty(this, ow, {
          get: Vw,
          set: void 0
        }), Object.defineProperty(this, Xw, {
          value: hw
        }), Object.defineProperty(this, Nw, {
          value: Gw
        }), Object.defineProperty(this, Sw, {
          value: Iw
        }), Object.defineProperty(this, lw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ww, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aw, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, zw, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, fw, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, tw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rw, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Lw, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, oK.d)(this, Jw)[Jw] && null === (0, oK.d)(this, Dw)[Dw]
      }
      async open(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, oK.d)(this, aw)[aw]) return lU.pd.ModuleTrap;
        let nU = (0, oK.d)(this, lw)[lw];
        if (!nU) {
          const UU = (0, oK.d)(this, zw)[zw];
          (0, oK.d)(this, fw)[fw]++;
          try {
            nU = await this.deps.load()
          } catch (OU) {
            return (0, oK.d)(this, fw)[fw]--, UU !== (0, oK.d)(this, zw)[zw] ? "stopped" : (0, oK.d)(this, Xw)[Xw](OU, jU)
          }
          if ((0, oK.d)(this, fw)[fw]--, UU !== (0, oK.d)(this, zw)[zw]) return (0, oK.d)(this, lw)[lw] || 0 !== (0, oK.d)(this, fw)[fw] || (0, oK.d)(this, aw)[aw] || this.deps.unload(), "stopped";
          if ((0, oK.d)(this, aw)[aw]) return lU.pd.ModuleTrap;
          const eU = nU.BUU(),
            FU = this.deps.core.ZUU();
          if (eU !== FU) return (0, oK.d)(this, Xw)[Xw](new Error(`replay port version ${eU}, the core's ${FU}`), jU);
          (0, oK.d)(this, lw)[lw] = nU
        }
        if (!(0, oK.d)(this, Jw)[Jw]) {
          const UU = nU;
          if (!(0, oK.d)(this, Zw)[Zw]((() => {
              (0, oK.d)(this, Jw)[Jw] = new UU.jeU, (0, oK.d)(this, Ww)[Ww] = UU.eeU()
            }))) return lU.pd.ModuleTrap
        }
        let FU = !1;
        return (0, oK.d)(this, Bw)[Bw](((jU, nU) => {
          null !== (0, oK.d)(this, Dw)[Dw] && jU.step(0, 0);
          const OU = jU.stage(UU.length);
          0 !== OU && (new Uint8Array(nU.buffer, OU, UU.length).set(UU), jU.open(), null !== eU && jU.neU(eU), (0, oK.d)(this, Hw)[Hw] = (0, oK.d)(this, tw)[tw], (0, oK.d)(this, Dw)[Dw] = null, (0, oK.d)(this, Rw)[Rw]++, FU = !0)
        })) ? FU ? "opening" : lU.pd.TooLarge : lU.pd.ModuleTrap
      }
      beforeFrame(UU) {
        const jU = (0, oK.d)(this, Jw)[Jw],
          eU = (0, oK.d)(this, Ww)[Ww];
        if (!jU || !eU || null !== (0, oK.d)(this, Dw)[Dw]) return;
        const {
          core: nU
        } = this.deps, FU = nU.oUU(UU);
        if (FU < 0) return;
        const OU = Math.floor(FU);
        let pU, KU;
        try {
          pU = jU.step(OU, FU - OU), KU = jU.vjU()
        } catch (wU) {
          return void(0, oK.d)(this, rw)[rw](wU)
        }
        const TU = nU.DUU(1, pU);
        if (0 === TU) {
          const UU = (0, oK.d)(this, Bw)[Bw]((UU => {
            UU.close()
          }));
          if (!UU) return;
          return (0, oK.d)(this, ow)[ow] ? (0, oK.d)(this, Dw)[Dw] = "drop" : (0, oK.d)(this, Nw)[Nw](), void nU.XUU(lU.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), TU, pU).set(new Uint8Array(eU.buffer, KU, pU))
      }
      play() {
        (0, oK.d)(this, Ew)[Ew]((UU => {
          UU.play()
        }))
      }
      pause() {
        (0, oK.d)(this, Ew)[Ew]((UU => {
          UU.pause()
        }))
      }
      seek(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.seek(UU, jU)
        }))
      }
      setMark(UU, jU) {
        return (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.FeU(UU, jU)
        }))
      }
      addKeyframe(UU, jU) {
        return (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.OeU(UU[0], UU[1], UU[2], jU[0], jU[1], jU[2])
        }))
      }
      setKeyframe(UU, jU) {
        return (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.peU(UU, jU)
        }))
      }
      moveKeyframe(UU, jU) {
        return (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.KeU(UU, jU)
        }))
      }
      deleteKeyframes(UU, jU) {
        return (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.TeU(UU, jU)
        }))
      }
      crop(UU, jU) {
        return null === (0, oK.d)(this, tw)[tw] && (0, oK.d)(this, Ew)[Ew]((eU => {
          eU.crop(UU, jU)
        }))
      }
      beginSave() {
        const UU = (0, oK.d)(this, Lw)[Lw];
        if ((0, oK.d)(this, Lw)[Lw] = null, null !== UU && UU !== (0, oK.d)(this, Rw)[Rw]) return null;
        let jU = 0,
          eU = null;
        if ((0, oK.d)(this, Bw)[Bw](((UU, nU) => {
            jU = UU.save(), 0 !== jU && (eU = new Uint8Array(nU.buffer, UU.weU(), UU.qeU()).slice())
          })), 0 === jU || !eU) return null;
        const nU = {
          headLen: jU,
          editState: eU,
          givenUp: () => (0, oK.d)(this, Hw)[Hw] === nU,
          head: (UU, jU) => {
            if ((0, oK.d)(this, tw)[tw] !== nU || !(0, oK.d)(this, ow)[ow]) return null;
            let eU = null;
            return (0, oK.d)(this, Bw)[Bw](((nU, FU) => {
              const OU = nU.ueU();
              0 !== OU && UU >= 0 && jU >= 0 && UU + jU <= OU && (eU = new Uint8Array(FU.buffer, nU.AeU() + UU, jU))
            })), eU
          },
          end: () => {
            if ((0, oK.d)(this, tw)[tw] !== nU) return;
            (0, oK.d)(this, tw)[tw] = null, (0, oK.d)(this, Hw)[Hw] = null, (0, oK.d)(this, Bw)[Bw]((UU => {
              UU.leU()
            }));
            const UU = (0, oK.d)(this, Dw)[Dw];
            (0, oK.d)(this, Dw)[Dw] = null, "unload" === UU ? (0, oK.d)(this, Sw)[Sw]() : "drop" === UU && (0, oK.d)(this, Nw)[Nw]()
          }
        };
        return (0, oK.d)(this, tw)[tw] = nU, nU
      }
      askSave() {
        (0, oK.d)(this, Lw)[Lw] = (0, oK.d)(this, Rw)[Rw]
      }
      setSpeed(UU) {
        (0, oK.d)(this, Ew)[Ew]((jU => {
          jU.JeU(UU)
        }))
      }
      setCameraMode(UU) {
        (0, oK.d)(this, Ew)[Ew]((jU => {
          jU.WeU(UU)
        }))
      }
      close() {
        (0, oK.d)(this, Ew)[Ew]((UU => {
          UU.close()
        }))
      }
      stop() {
        (0, oK.d)(this, zw)[zw]++, (0, oK.d)(this, ow)[ow] && ((0, oK.d)(this, Bw)[Bw]((UU => {
          UU.close()
        })), (0, oK.d)(this, Jw)[Jw]) ? (0, oK.d)(this, Dw)[Dw] = "unload" : (0, oK.d)(this, Sw)[Sw]()
      }
    }

    function Iw() {
      (0, oK.d)(this, Nw)[Nw](), (0, oK.d)(this, aw)[aw] || ((0, oK.d)(this, lw)[lw] = null, this.deps.unload())
    }

    function Gw() {
      (0, oK.d)(this, Bw)[Bw]((UU => {
        UU.free()
      })), (0, oK.d)(this, Jw)[Jw] = null, (0, oK.d)(this, Ww)[Ww] = null
    }
    async function hw(UU, jU) {
      return await this.deps.staleOr(UU, (() => {}), {
        beforeReload: jU
      }) ? "reloading" : lU.pd.ModuleLoad
    }

    function Vw() {
      return null !== (0, oK.d)(this, tw)[tw] && (0, oK.d)(this, Hw)[Hw] !== (0, oK.d)(this, tw)[tw]
    }

    function yw(UU) {
      return null === (0, oK.d)(this, Dw)[Dw] && (0, oK.d)(this, Bw)[Bw](UU)
    }

    function iw(UU) {
      const jU = (0, oK.d)(this, Jw)[Jw],
        eU = (0, oK.d)(this, Ww)[Ww];
      return !(!jU || !eU) && (0, oK.d)(this, Zw)[Zw]((() => {
        UU(jU, eU)
      }))
    }

    function gw(UU) {
      if ((0, oK.d)(this, aw)[aw]) return !1;
      try {
        return UU(), !0
      } catch (jU) {
        return (0, oK.d)(this, rw)[rw](jU), !1
      }
    }

    function Qw(UU) {
      if (!(UU instanceof WebAssembly.RuntimeError)) throw UU;
      (0, oK.d)(this, aw)[aw] = !0, (0, oK.d)(this, Jw)[Jw] = null, (0, oK.d)(this, Ww)[Ww] = null, (0, oK.d)(this, lw)[lw] = null, this.deps.crash(this.deps.markTrapped(UU)), this.deps.core.XUU(lU.pd.ModuleTrap)
    }
    var Cw = eU(9770),
      mw = eU(44483);
    const kw = "[bloxd-wasm-client]";
    const sw = String(FK);

    function bw(UU) {
      return null === UU || UU === sw ? void 0 : UU
    }

    function Mw(UU) {
      var jU, eU, nU, FU, OU, pU, TU;
      switch (UU.what) {
        case lU.td.FlyingText: {
          let jU;
          try {
            jU = JSON.parse(UU.contentJson)
          } catch (wU) {
            return void console.warn(`${kw} a replay's flying text isn't JSON`, wU)
          }
          KU.m.Au("forceFlyingMiddleMessage", {
            content: jU,
            sj: UU.sj,
            angle: UU.angle,
            bj: UU.bj
          });
          break
        }
        case lU.td.PlayerKilled:
          (0, mw.e)({
            kind: "killed",
            body: {
              deadEId: null !== (jU = bw(UU.dead)) && void 0 !== jU ? jU : "",
              killerEId: bw(UU.killer),
              withItem: null !== (eU = UU.withItem) && void 0 !== eU ? eU : "",
              killstreak: UU.killstreak
            }
          });
          break;
        case lU.td.Killfeed:
          (0, mw.e)({
            kind: "custom",
            body: {
              killer: {
                eId: bw(UU.killerId),
                name: null !== (nU = UU.killerName) && void 0 !== nU ? nU : void 0,
                colour: null !== (FU = UU.killerColour) && void 0 !== FU ? FU : void 0
              },
              victim: {
                eId: bw(UU.victimId),
                name: null !== (OU = UU.victimName) && void 0 !== OU ? OU : void 0,
                colour: null !== (pU = UU.victimColour) && void 0 !== pU ? pU : void 0
              },
              withItem: null !== (TU = UU.withItem) && void 0 !== TU ? TU : ""
            }
          })
      }
    }
    const xw = "[bloxd-wasm-client]";

    function vw(UU) {
      if (void 0 === UU || null === UU || "" === UU) return null;
      const jU = Number(UU);
      return Number.isInteger(jU) && jU > FK && jU <= 2147483647 ? jU : null
    }

    function Pw(UU) {
      return {
        id: vw(UU.eId),
        name: "string" === typeof UU.name ? UU.name : null,
        colour: "string" === typeof UU.colour ? UU.colour : null
      }
    }

    function dw(UU) {
      const jU = (0, JK.k)(qO.oc.PlayerKilled, (jU => {
          var eU, nU;
          const FU = (0, lK.g)(jU);
          if (!(0, lK.c)(FU)) return;
          const {
            deadEId: OU,
            killerEId: pU,
            withItem: KU,
            killstreak: TU
          } = FU;
          UU.recordPlayerKilled(null !== (eU = vw(OU)) && void 0 !== eU ? eU : FK, null !== (nU = vw(pU)) && void 0 !== nU ? nU : FK, "number" === typeof TU ? TU : 0, "string" === typeof KU ? KU : "")
        })),
        eU = (0, JK.k)(qO.oc.CustomKillfeed, (jU => {
          const eU = (0, lK.g)(jU);
          if (!(0, lK.c)(eU) || !(0, lK.c)(eU.killer) || !(0, lK.c)(eU.victim)) return;
          const {
            killer: nU,
            victim: FU,
            withItem: OU
          } = eU;
          UU.recordKillfeed(Pw(nU), Pw(FU), "string" === typeof OU ? OU : null)
        }));
      return () => {
        jU(), eU()
      }
    }

    function Uq(UU) {
      let jU = null;
      const eU = () => {
        const {
          enableClipping: eU,
          clipDurationSeconds: nU
        } = xe.e.get("clientEscMenuOptions"), FU = `${eU}:${nU}`;
        FU !== jU && (jU = FU, UU.recorder.setPrefs(eU, nU))
      };
      return eU(), (0, KU.q)("appManagerUpdated|clientEscMenuOptions", eU)
    }

    function jq(UU) {
      return !0 === UU.get("canRecordReplays")
    }
    const eq = "replayModule",
      nq = "recorderModule",
      Fq = 64 << 20;

    function Oq(UU, jU, eU) {
      return function() {
        return UU.isStopped ? eU : jU(...arguments)
      }
    }
    const pq = {
      open: () => Promise.reject(new Error(bp.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Kq() {
      return eU.e(94).then((() => eU(66391)))
    }

    function Tq(UU) {
      (0, bp.f)({
        text: UU,
        type: "Error"
      })
    }
    class wq {
      constructor(UU) {
        this.deps = UU, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: jU,
          api: nU,
          core: FU
        } = UU, pU = () => UU.memory().buffer, KU = () => jU.isStopped ? null : jU.rings.cmd, TU = Oq(jU, ((UU, jU) => FU.DUU(UU, jU)), 0), wU = () => FU.ZUU();
        let qU = null;
        this.replay = new Yw({
          core: {
            oUU: Oq(jU, (UU => FU.oUU(UU)), -1),
            DUU: TU,
            ZUU: wU,
            XUU: Oq(jU, (UU => {
              FU.XUU(UU)
            }), void 0)
          },
          coreBuffer: pU,
          load: async () => (qU = await eU.e(95).then((() => eU(66406))), qU.loadReplayModule()),
          unload: () => {
            var UU;
            null === (UU = qU) || void 0 === UU || UU.unloadReplayModule()
          },
          markTrapped: UU => qU ? qU.markReplayTrapped(UU) : new Error(String(UU)),
          staleOr: (jU, eU, nU) => UU.staleOr(eq, jU, eU, nU),
          crash: jU => {
            UU.reportFault(eq, jU)
          }
        });
        let uU = null;
        const AU = () => {
          var UU, jU;
          return null !== (UU = null === (jU = uU) || void 0 === jU ? void 0 : jU.recorderMemoryBytes()) && void 0 !== UU ? UU : 0
        };
        this.recorder = new GT({
          core: {
            RUU: Oq(jU, (UU => FU.RUU(UU)), 0),
            LUU: Oq(jU, (UU => FU.LUU(UU)), 0),
            DUU: TU,
            ZUU: wU
          },
          coreCommand: (UU, jU) => {
            var eU, nU;
            return null !== (eU = null === (nU = KU()) || void 0 === nU ? void 0 : nU.writeCmd(UU, 0, jU)) && void 0 !== eU && eU
          },
          coreBuffer: pU,
          load: async () => (uU = await Kq(), uU.loadRecorderModule()),
          prefetch: () => {
            Kq().then((UU => UU.prefetchRecorderModule())).catch((UU => {
              console.warn(`${xw} the recorder module didn't prefetch, so a save loads it:`, UU)
            }))
          },
          unload: () => {
            var UU;
            null === (UU = uU) || void 0 === UU || UU.unloadRecorderModule()
          },
          markTrapped: UU => uU ? uU.markRecorderTrapped(UU) : new Error(String(UU)),
          memoryBytes: AU,
          staleOr: (jU, eU) => UU.staleOr(nq, jU, eU),
          crash: jU => {
            UU.reportFault(nq, jU)
          },
          allowed: () => jq(UU.options),
          failed: UU => {
            this.runtime.recorder.stopped(), Tq(UU)
          },
          events: (UU, jU) => {
            this.runtime.recorderEvents(UU, jU)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Tq,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            WU()
          }
        });
        const lU = new nK({
          core: {
            sUU: Oq(jU, (UU => FU.sUU(UU)), 0),
            cUU: Oq(jU, (() => {
              FU.cUU()
            }), void 0),
            Ul: Oq(jU, (() => FU.Ul()), 0),
            EUU: Oq(jU, (() => FU.EUU()), 0)
          },
          buffer: pU,
          apiView: () => nU.apiView,
          cmd: KU,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Aw({
          api: nU,
          cmd: KU,
          loadHook: uw,
          onError: UU => {
            console.warn(`${xw} the recorded game's replay hooks:`, UU)
          }
        });
        let JU = null;
        const WU = () => {
            var UU;
            const jU = (0, vp.g)(aU.recorder.current, this.recorder.busy, AU()),
              eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.recState) && void 0 !== UU ? UU : null;
            eU !== JU && (JU = eU, (0, xp.U)())
          },
          aU = new AK({
            client: lU,
            buffer: pU,
            setHoldDraws: UU => {
              jU.setHoldDraws(UU)
            },
            notify: bp.f,
            onRecorderState: () => {
              var UU;
              null === (UU = (0, vp.m)()) || void 0 === UU || UU.recorderChanged(), WU()
            },
            onViewerChange: () => {
              var UU;
              null === (UU = (0, vp.m)()) || void 0 === UU || UU.viewerChanged()
            },
            onReplayOption: jU => {
              ! function(UU, jU) {
                var eU, nU;
                const FU = qO.xb[jU.key];
                if (void 0 === FU) return;
                let OU = null !== (eU = jU.value) && void 0 !== eU ? eU : JSON.parse(JSON.stringify(null !== (nU = Cw.b[FU]) && void 0 !== nU ? nU : null));
                if (null !== jU.value && jU.key < qO.Wb.Environment && "string" === typeof OU) try {
                  OU = JSON.parse(OU)
                } catch (pU) {
                  return void console.warn(`${kw} a replay's ${FU} isn't JSON`, pU)
                }
                UU.applyNewClientOptions({
                  [FU]: OU
                })
              }(UU.options, jU)
            },
            onReplayUiEvent: Mw,
            onReplayOpened: jU => {
              this.entityHooks.opened((0, OU.Nb)(jU)), UU.replayShaderPack(jU)
            },
            meshPending: () => {
              var UU, eU;
              return null !== (UU = null === (eU = jU.lastHeader) || void 0 === eU ? void 0 : eU.renderPending) && void 0 !== UU ? UU : 0
            },
            viewerOpen: Mp.d,
            download: UU => {
              (0, kp.j)(UU)
            },
            canDownload: kp.g
          });
        this.runtime = aU, nU.replay = aU.sink, (0, vp.x)(aU, {
          memoryBytes: AU,
          busy: () => this.recorder.busy
        });
        const zU = new zK({
          live: () => {
            var UU;
            return !jU.isStopped && !0 === (null === (UU = aU.currentViewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          cmd: KU,
          dragScale: NK
        });
        var fU, tU;
        this.freecam = zU, (0, vp.v)(zU), this.recordedOptions = function(UU, jU) {
          const eU = qO.xb,
            nU = eU.map(((eU, nU) => jU.subscribe(eU, (jU => {
              UU.setOption(nU, jU)
            }))));
          return {
            sendAll() {
              UU.setAllOptions(eU.map((UU => jU.get(UU))))
            },
            stop() {
              for (const UU of nU) UU()
            }
          }
        }(aU.recorder, UU.options), this.stops = [(0, HO.o)((UU => {
          zU.flush();
          try {
            this.replay.beforeFrame(UU)
          } catch (jU) {
            this.deps.reportFault("replayFrame", jU)
          }
        })), (0, HO.z)(((UU, jU) => {
          try {
            this.recorder.afterFrame(), jU && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (eU) {
            this.deps.reportFault("recorderFrame", eU)
          }
          try {
            aU.afterFrame(UU)
          } catch (eU) {
            this.deps.reportFault("replayRuntime", eU)
          }
        })), Uq(aU), (fU = UU.options, tU = () => {
          this.recorder.gateOpened()
        }, fU.subscribe("canRecordReplays", (() => {
          jq(fU) && tU()
        }))), () => {
          this.recordedOptions.stop()
        }, dw(aU.recorder), (0, WK.h)((UU => {
          let {
            action: jU,
            down: eU
          } = UU;
          var nU;
          eU && (null === (nU = (0, vp.m)()) || void 0 === nU || nU.keyDown(jU))
        }))];
        const HU = () => {
          const UU = aU.currentViewer;
          return !0 === (null === UU || void 0 === UU ? void 0 : UU.isOpen) ? UU : null
        };
        (0, sp.g)({
          open: (UU, jU) => this.open(UU, jU),
          replayKey: () => {
            var UU, jU;
            return null !== (UU = null === (jU = HU()) || void 0 === jU ? void 0 : jU.id) && void 0 !== UU ? UU : null
          },
          maxBytes: Fq,
          saveRefusal: () => {
            var UU, jU;
            return null !== (UU = null === (jU = HU()) || void 0 === jU ? void 0 : jU.saveRefusal) && void 0 !== UU ? UU : null
          },
          encode: () => {
            var UU, jU;
            return null !== (UU = null === (jU = HU()) || void 0 === jU ? void 0 : jU.save()) && void 0 !== UU ? UU : Promise.resolve(null)
          },
          fileHandle: () => {
            var UU, jU;
            return null !== (UU = null === (jU = aU.currentViewer) || void 0 === jU ? void 0 : jU.fileHandle) && void 0 !== UU ? UU : null
          },
          markSaved: (UU, jU) => {
            var eU;
            null === (eU = aU.currentViewer) || void 0 === eU || eU.markSaved(UU, jU)
          }
        })
      }
      netEvent(UU) {
        if ("connection" === UU.type)
          if (UU.phase === lU.H.Activated) {
            this.activeConn = UU.conn;
            const jU = this.deps.sessionInfo(UU.conn);
            null !== jU && (this.runtime.activated({
              lobbyType: (0, oU.j)(jU.lobbyName),
              gameNameWithVariation: jU.gameNameWithVariation,
              lobbyName: jU.lobbyName
            }), this.recordedOptions.sendAll())
          } else UU.phase !== lU.H.Left && UU.phase !== lU.H.Closed || UU.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const UU of this.stops) UU();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, vp.q)() === this.runtime && (0, vp.x)(null), (0, vp.p)() === this.freecam && (0, vp.v)(null), (0, sp.g)(pq), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(UU, jU) {
        const {
          running: eU
        } = this.deps;
        if (eU.isStopped) throw new Error(bp.c.coreStopped.text);
        if (UU.byteLength > Fq) throw new Error(bp.c.cantOpen.text);
        let nU;
        try {
          nU = await async function(UU) {
            const jU = await UU.loadViewer();
            return jU.inPlayback || (0, HO.J)().leaveGame(null), jU
          }(this.runtime)
        } catch (FU) {
          throw console.warn(`${xw} the replay viewer didn't load`, FU), new Error(bp.c.viewerLoadFailed.text)
        }
        if (eU.isStopped) throw new Error(bp.c.coreStopped.text);
        await nU.open(UU, jU)
      }
    }
    var qq = eU(41670),
      uq = eU(41756),
      Aq = eU(44370),
      lq = eU(44434),
      Jq = eU(3470);

    function Wq(UU) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const jU = URL.createObjectURL(new Blob([UU], {
        type: "text/javascript"
      }));
      let eU;
      try {
        eU = new Worker(jU)
      } catch (nU) {
        throw URL.revokeObjectURL(jU), nU
      }
      return {
        worker: eU,
        stop: () => {
          eU.terminate(), URL.revokeObjectURL(jU)
        }
      }
    }
    const aq = new class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wq;
          this.start = UU, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(UU, jU) {
          return new Promise(((eU, nU) => {
            let FU;
            try {
              var OU;
              FU = null !== (OU = this.running) && void 0 !== OU ? OU : this.started()
            } catch (TU) {
              return void nU(TU)
            }
            const pU = this.nextJob++;
            this.jobs.set(pU, {
              resolve: eU,
              reject: nU
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const KU = UU.slice();
            FU.worker.postMessage({
              job: pU,
              png: KU.buffer,
              maxSide: jU
            }, [KU.buffer])
          }))
        }
        started() {
          const UU = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return UU.worker.onmessage = UU => {
            this.answered(UU.data)
          }, UU.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, UU.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = UU, UU
        }
        answered(UU) {
          const jU = null !== UU && void 0 !== UU ? UU : {},
            eU = "number" === typeof jU.job ? this.jobs.get(jU.job) : void 0;
          if (void 0 === eU) return;
          this.jobs.delete(jU.job);
          const {
            width: nU,
            height: FU,
            texels: OU
          } = jU;
          "number" === typeof nU && "number" === typeof FU && OU instanceof Uint8Array && OU.length === nU * FU && nU > 0 ? eU.resolve({
            texels: OU,
            width: nU,
            height: FU
          }) : eU.reject(new Error("string" === typeof jU.error ? jU.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(UU) {
          const jU = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const eU = [...this.jobs.values()];
          this.jobs.clear();
          for (const nU of eU) nU.reject(null !== UU && void 0 !== UU ? UU : new Error("the R8 texels worker stopped"));
          null === jU || void 0 === jU || jU.stop()
        }
      },
      zq = {
        takes: Aq.B,
        decode: (UU, jU) => aq.decode(UU, jU),
        register: UU => {
          let {
            texels: jU,
            width: eU,
            height: nU
          } = UU;
          return (0, Aq.t)(jU, eU, nU)
        }
      },
      fq = new Set;

    function tq(UU, jU) {
      const eU = jU instanceof Error ? jU.message : String(jU);
      !fq.has(eU) && fq.size < 4 && (fq.add(eU), console.warn(`skyTexels: ${UU} didn't decode to R8 texels; the stars load as bitmaps`, jU))
    }
    const Hq = [1e3, 3e3, 9e3],
      Dq = 1024;
    class Rq {
      constructor(UU) {
        this.host = UU, this.sets = new Map, this.table = [], this.generation = 0, this.ll = !1
      }
      onEvent(UU) {
        const jU = function(UU) {
          if (UU.byteLength !== lU.Fd) return null;
          const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
          return {
            want: jU.getUint16(0, !0),
            release: jU.getUint16(2, !0)
          }
        }(UU);
        jU && !this.ll && (jU.release !== lU.Jd && this.release(jU.release), jU.want !== lU.Jd && this.want(jU.want))
      }
      reset(UU) {
        if (!this.ll) {
          for (const [UU, jU] of this.sets) "ready" === jU.state && this.releaseAll(jU.distinct), this.sets.delete(UU);
          this.table = UU, this.generation++
        }
      }
      dispose() {
        if (this.ll) return;
        this.ll = !0, this.generation++, this.table = [];
        const UU = [...this.sets.values()];
        this.sets.clear();
        let jU = null;
        for (const nU of UU)
          for (const UU of "ready" === nU.state ? nU.distinct : []) try {
            this.host.E_(UU)
          } catch (eU) {
            jU ??= {
              error: eU
            }
          }
        if (jU) throw jU.error
      }
      isReady(UU) {
        var jU;
        return "ready" === (null === (jU = this.sets.get(UU)) || void 0 === jU ? void 0 : jU.state)
      }
      want(UU) {
        const jU = this.sets.get(UU);
        if ("loading" === (null === jU || void 0 === jU ? void 0 : jU.state)) return jU.wanted = !0, void this.capAnswer(UU, jU);
        if ("ready" === (null === jU || void 0 === jU ? void 0 : jU.state)) return void this.host.sendReady(Sq(UU, jU.images, jU.size));
        const eU = this.table[UU];
        if (!eU || 1 !== eU.urls.length && eU.urls.length !== qO.ic.CubeFaces) return this.host.sendReady(cq(UU)), void this.host.onLoadFailed(UU, "", new Error(`no image set ${UU}`));
        const nU = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(UU, nU), this.load(UU, eU, nU, this.generation, 0), this.capAnswer(UU, nU)
      }
      capAnswer(UU, jU) {
        this.host.wait(4e3, (() => {
          this.sets.get(UU) === jU && jU.wanted && this.host.sendReady(cq(UU))
        }))
      }
      load(UU, jU, eU, nU, FU) {
        const OU = [...new Set(jU.urls)];
        Promise.allSettled(OU.map((UU => this.host.loadImage(UU, jU)))).then((pU => {
          const KU = pU.flatMap((UU => "fulfilled" === UU.status ? [UU.value] : [])),
            TU = nU === this.generation && this.sets.get(UU) === eU,
            wU = pU.findIndex((UU => "rejected" === UU.status));
          if (!TU || !eU.wanted) return this.ll ? void this.releaseAfterDispose(KU.map(Lq)) : (this.releaseAll(KU.map(Lq)), void(TU && this.sets.delete(UU)));
          wU < 0 ? this.loaded(UU, jU, OU, KU) : (this.releaseAll(KU.map(Lq)), this.host.sendReady(cq(UU)), FU < Hq.length ? this.host.wait(Hq[FU], (() => {
            nU === this.generation && this.sets.get(UU) === eU && (eU.wanted ? this.load(UU, jU, eU, nU, FU + 1) : this.sets.delete(UU))
          })) : (this.sets.delete(UU), this.host.onLoadFailed(UU, OU[wU], pU[wU].reason)))
        }))
      }
      loaded(UU, jU, eU, nU) {
        const [FU] = nU, OU = [FU.width, FU.height], pU = nU.every((UU => UU.width === OU[0] && UU.height === OU[1])), KU = jU.urls.length === qO.ic.CubeFaces;
        if (!pU || OU[0] <= 0 || OU[1] <= 0 || OU[0] > 65535 || OU[1] > 65535 || KU && OU[0] !== OU[1]) {
          this.releaseAll(nU.map(Lq)), this.sets.delete(UU), this.host.sendReady(cq(UU));
          const eU = nU.map((UU => `${UU.width}x${UU.height}`));
          return void this.host.onLoadFailed(UU, jU.urls[0], new Error(`set ${UU}'s images can't make its texture: ${eU.join(", ")}`))
        }
        const TU = jU.urls.map((UU => nU[eU.indexOf(UU)].id)),
          wU = nU.map(Lq);
        this.sets.set(UU, {
          state: "ready",
          images: TU,
          distinct: wU,
          size: OU
        }), this.host.sendReady(Sq(UU, TU, OU))
      }
      release(UU) {
        const jU = this.sets.get(UU);
        "loading" === (null === jU || void 0 === jU ? void 0 : jU.state) ? jU.wanted = !1: "ready" === (null === jU || void 0 === jU ? void 0 : jU.state) && (this.releaseAll(jU.distinct), this.sets.delete(UU))
      }
      releaseAll(UU) {
        for (const jU of UU) this.host.E_(jU)
      }
      releaseAfterDispose(UU) {
        for (const jU of UU) try {
          this.host.E_(jU)
        } catch {}
      }
    }

    function Lq(UU) {
      return UU.id
    }

    function Sq(UU, jU, eU) {
      const nU = new Uint8Array(qO.ic.SkyImagesReadyBytes),
        FU = new DataView(nU.buffer);
      return FU.setUint16(0, UU, !0), FU.setUint16(2, jU.length, !0), FU.setUint16(4, eU[0], !0), FU.setUint16(6, eU[1], !0), jU.slice(0, qO.ic.CubeFaces).forEach(((UU, jU) => {
        FU.setUint32(8 + 4 * jU, UU, !0)
      })), nU
    }

    function cq(UU) {
      const jU = new Uint8Array(qO.ic.SkyImagesReadyBytes),
        eU = new DataView(jU.buffer);
      return eU.setUint16(0, UU, !0), eU.setUint16(2, qO.ic.Failed, !0), jU
    }
    let Nq = Promise.resolve();
    async function Xq(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zq;
      const {
        orientation: nU
      } = jU;
      let FU;
      try {
        FU = await (0, Jq.x)(UU)
      } catch (KU) {
        throw new Aq.d("fetch", UU, {
          cause: KU
        })
      }
      if (!0 === jU.r8 && "none" === nU && eU.takes()) {
        const jU = await async function(UU, jU, eU, nU) {
          let FU;
          try {
            FU = await nU.decode(UU, eU)
          } catch (pU) {
            return tq(jU, pU), null
          }
          const OU = nU.register(FU);
          return null === OU ? (tq(jU, new Error("the renderer no longer takes R8 texels")), null) : {
            id: OU,
            width: FU.width,
            height: FU.height
          }
        }(FU, UU, 1024, eU);
        if (null !== jU) return jU
      }
      const OU = Nq.then((() => async function(UU, jU) {
        const eU = new Blob([UU.slice()]);
        let nU = await createImageBitmap(eU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: jU
        });
        const FU = Dq / Math.max(nU.width, nU.height);
        if (FU < 1) {
          const UU = nU;
          try {
            nU = await createImageBitmap(UU, {
              resizeWidth: Math.max(1, Math.round(UU.width * FU)),
              resizeHeight: Math.max(1, Math.round(UU.height * FU)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            UU.close()
          }
        }
        return nU
      }(FU, nU)));
      let pU;
      Nq = OU.catch((() => {}));
      try {
        pU = await OU
      } catch (KU) {
        throw new Aq.d("decode", UU, {
          cause: KU
        })
      }
      return {
        id: (0, Aq.p)(pU),
        width: pU.width,
        height: pU.height
      }
    }
    var oq = eU(3115),
      Eq = eU(38804),
      Bq = (eU(991), eU(5974));
    const Zq = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function rq(UU) {
      return UU.map((UU => UU.replace(Zq, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Yq = oq.i.length,
      Iq = new Set([...oq.i, "earth"]);

    function Gq(UU) {
      const jU = [],
        eU = [],
        nU = (UU, nU) => {
          if ("custom" === nU.type) {
            eU.push({
              id: UU,
              kind: qO.ic.KindCustom,
              set: jU.length,
              earth: null
            });
            const FU = [nU.px, nU.py, nU.pz, nU.nx, nU.ny, nU.nz];
            jU.push({
              urls: rq(FU),
              orientation: "none"
            })
          } else eU.push({
            id: UU,
            kind: qO.ic.KindEarth,
            set: 0,
            earth: nU
          })
        };
      oq.i.forEach(((jU, eU) => {
        var FU;
        nU(eU, null !== (FU = hq(UU[jU])) && void 0 !== FU ? FU : Eq.k[jU])
      }));
      const FU = hq(UU.earth);
      "earth" === (null === FU || void 0 === FU ? void 0 : FU.type) && nU(Yq, FU);
      const OU = new TextEncoder,
        pU = [],
        KU = [];
      for (const [lU, JU] of Object.entries(UU)) {
        const UU = Iq.has(lU) ? null : hq(JU);
        if (null === UU) continue;
        const jU = OU.encode(lU);
        jU.length > 255 ? KU.push(`Ignoring texture pack skybox ${lU}, whose name is over 255 bytes`) : pU.length === qO.ic.MaxAdded ? KU.push(`Ignoring texture pack skybox ${lU}, past the ${qO.ic.MaxAdded} skies a pack can add`) : (pU.push(jU), nU(qO.ic.AddedId, UU))
      }
      const TU = jU.length;
      jU.push({
        urls: Eq.d.map((UU => Eq.g + UU)),
        orientation: "none",
        r8: !0
      }), jU.push({
        urls: [Eq.i],
        orientation: "flipY"
      }), jU.push({
        urls: [Eq.b],
        orientation: "flipY"
      });
      const wU = qO.ic.SkyTableHeaderBytes + eU.length * qO.ic.SkyTableEntryBytes,
        qU = new Uint8Array(wU + pU.reduce(((UU, jU) => UU + 1 + jU.length), 0)),
        uU = new DataView(qU.buffer);
      uU.setUint16(0, TU, !0), uU.setUint16(2, TU + 1, !0), uU.setUint16(4, TU + 2, !0), uU.setUint16(6, eU.length, !0), eU.forEach(((UU, jU) => {
        const eU = qO.ic.SkyTableHeaderBytes + jU * qO.ic.SkyTableEntryBytes;
        uU.setUint16(eU, UU.id, !0), uU.setUint8(eU + 2, UU.kind);
        const nU = eU + 4;
        UU.earth ? function(UU, jU, eU) {
          const nU = UU;
          let FU = 0,
            OU = 0;
          for (const [pU, KU] of Vq) {
            const UU = nU[pU];
            "number" === typeof UU && Number.isFinite(UU) && (jU.setFloat32(eU + 4 * KU, UU, !0), FU |= 1 << KU)
          }
          for (const [pU, KU, TU] of yq) {
            const UU = nU[pU];
            Array.isArray(UU) && 3 === UU.length && UU.every((UU => "number" === typeof UU && Number.isFinite(UU))) && (UU.forEach(((UU, nU) => {
              jU.setFloat32(eU + TU + 4 * nU, UU, !0)
            })), FU |= KU)
          }
          iq.forEach(((UU, OU) => {
            let [pU, KU] = UU;
            const TU = nU[pU];
            "number" === typeof TU && Number.isFinite(TU) && (jU.setFloat32(eU + qO.w.CameraOffsetAt + 4 * OU, TU, !0), FU |= KU)
          }));
          for (const [pU, KU] of gq) {
            const UU = nU[pU];
            null !== UU && void 0 !== UU && (FU |= KU, UU && (OU |= KU >>> 14))
          }
          jU.setUint32(eU + qO.w.PresentAt, FU, !0), jU.setUint8(eU + qO.w.FlagsAt, OU)
        }(UU.earth, uU, nU) : uU.setUint16(nU, UU.set, !0)
      }));
      let AU = wU;
      for (const lU of pU) qU[AU] = lU.length, qU.set(lU, AU + 1), AU += 1 + lU.length;
      return {
        payload: qU,
        sets: jU,
        leftOut: KU
      }
    }

    function hq(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const jU = UU;
      if ("earth" === jU.type) return UU;
      return "custom" === jU.type && ["px", "py", "pz", "nx", "ny", "nz"].every((UU => {
        const eU = jU[UU];
        return "string" === typeof eU && eU.length > 0
      })) ? UU : null
    }
    const Vq = [
        ["inclination", qO.w.Inclination],
        ["turbidity", qO.w.Turbidity],
        ["luminance", qO.w.Luminance],
        ["rayleigh", qO.w.Rayleigh],
        ["mieCoefficient", qO.w.MieCoefficient],
        ["mieDirectionalG", qO.w.MieDirectionalG],
        ["distance", qO.w.Distance],
        ["azimuth", qO.w.Azimuth]
      ],
      yq = [
        ["sunPosition", qO.w.SunPosition, qO.w.SunPositionAt],
        ["up", qO.w.Up, qO.w.UpAt],
        ["vertexTint", qO.w.VertexTint, qO.w.VertexTintAt]
      ],
      iq = [
        ["xCameraOffset", qO.w.CameraOffsetX],
        ["yCameraOffset", qO.w.CameraOffsetY],
        ["zCameraOffset", qO.w.CameraOffsetZ]
      ],
      gq = [
        ["useSunPosition", qO.w.UseSunPosition],
        ["dithering", qO.w.Dithering],
        ["infiniteDistance", qO.w.InfiniteDistance]
      ];

    function Qq(UU, jU, eU) {
      const nU = new mq({
        writeCmd: UU,
        warn: jU,
        followPack: Cq(eU, jU)
      });
      return nU.start(), nU
    }

    function Cq(UU, jU) {
      return eU => {
        let nU = () => {};
        const FU = UU((UU => {
          nU(), nU = () => {}, null !== UU ? nU = UU.subscribe((UU => {
            eU(function(UU, jU, eU) {
              if ("object" !== typeof UU || null === UU) return null;
              const nU = UU.skyBoxes;
              if ("object" !== typeof nU || null === nU) return null;
              if ("player" === jU) return nU;
              return Object.fromEntries(Object.entries(nU).filter((UU => {
                let [jU, nU] = UU;
                return !! function(UU) {
                  if ("object" !== typeof UU || null === UU) return !1;
                  return "earth" === UU.type || Object.entries(UU).every((UU => {
                    let [jU, eU] = UU;
                    return "type" === jU || ("" === (nU = eU) || null !== function(UU) {
                      var jU, eU, nU;
                      return "string" !== typeof UU ? null : null !== (jU = null === (eU = kq.exec(UU)) || void 0 === eU || null === (nU = eU.groups) || void 0 === nU ? void 0 : nU.base64) && void 0 !== jU ? jU : null
                    }(nU));
                    var nU
                  }))
                }(nU) || (eU(`Ignoring texture pack skybox ${jU}, whose faces are not all data URLs`, null), !1)
              })))
            }(UU.pack, null === UU.gameSource ? "player" : "customGame", jU))
          })) : eU(null)
        }));
        return () => {
          FU(), nU()
        }
      }
    }
    class mq {
      constructor(UU) {
        var jU, eU, nU;
        this.host = UU, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.ll = !1, this.wait = null !== (jU = UU.wait) && void 0 !== jU ? jU : (UU, jU) => {
          setTimeout(jU, UU)
        }, this.loader = new Rq({
          loadImage: null !== (eU = UU.loadImage) && void 0 !== eU ? eU : Xq,
          E_: null !== (nU = UU.E_) && void 0 !== nU ? nU : Aq.z,
          sendReady: UU => {
            this.queue.push({
              kind: qO.ic.SkyImagesReady,
              payload: UU
            })
          },
          onLoadFailed: (jU, eU, nU) => {
            UU.warn(`sky image set ${jU} (${eU}) didn't load: the last sky stays`, nU)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(lq.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((UU => {
          this.write(null !== UU && void 0 !== UU ? UU : {})
        }))
      }
      onEvent(UU) {
        this.loader.onEvent(UU)
      }
      drain() {
        if (0 === this.queue.length) return;
        let UU = 0;
        for (; UU < this.queue.length && this.host.writeCmd(this.queue[UU].kind, 0, this.queue[UU].payload);) UU++;
        UU > 0 && this.queue.splice(0, UU)
      }
      dispose() {
        this.ll = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(UU) {
        if (this.ll) return;
        const jU = Gq(UU);
        if (!(this.written && (eU = this.written, nU = jU, eU.payload.length === nU.payload.length && eU.payload.every(((UU, jU) => UU === nU.payload[jU])) && eU.sets.length === nU.sets.length && eU.sets.every(((UU, jU) => {
            const eU = nU.sets[jU];
            return UU.orientation === eU.orientation && UU.urls.length === eU.urls.length && UU.urls.every(((UU, jU) => UU === eU.urls[jU]))
          }))))) {
          var eU, nU;
          for (const UU of jU.leftOut) this.host.warn(UU, null);
          this.written = jU, this.loader.reset(jU.sets), this.queue = this.queue.filter((UU => UU.kind !== qO.ic.SkyImagesReady)), this.queue.push({
            kind: qO.ic.SkyTable,
            payload: jU.payload
          })
        }
      }
    }
    const kq = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var sq = eU(3970),
      bq = eU(3965),
      Mq = eU(852),
      xq = eU(923),
      vq = eU(5912),
      Pq = eU(5930),
      dq = eU(974),
      Uu = eU(977),
      ju = eU(5969),
      eu = eU(6e3),
      nu = eU(6013),
      Fu = eU(6162),
      Ou = eU(819),
      pu = eU(5839),
      Ku = eU(6155),
      Tu = eU(1032),
      wu = eU(5825),
      qu = eU(6010),
      uu = eU(42025),
      Au = eU(41986),
      lu = eU(1836);
    class Ju {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, JK.k)(GO.G, (UU => {
          this.onReply((0, lK.f)(GO.G, UU), performance.now())
        }))
      }
      onFrame(UU, jU) {
        null === this.id ? this.id = UU : UU !== this.id && (this.id = UU, this.sentMs = document.hidden ? null : jU)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(UU, jU) {
        UU === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(jU - this.sentMs), (0, lu.m)(this.roundTripMs, jU), this.sentMs = null)
      }
      take() {
        const UU = this.roundTripMs;
        return this.roundTripMs = null, UU
      }
      stop() {
        this.stopReplies()
      }
    }
    class Wu {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(UU, jU, eU, nU) {
        const FU = UU - this.sampled >>> 0,
          OU = jU - this.timed >>> 0,
          pU = eU - this.frameUs >>> 0,
          KU = this.primed;
        return this.sampled = UU, this.timed = jU, this.frameUs = eU, this.primed = !0, !(!KU || FU > 64 || OU > 64) && (nU && pU <= 1e6 * OU && (this.windowTimed += OU, this.windowUs += pU), nU && FU > 0)
      }
      reset() {}
      snapshotAndReset() {
        const UU = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: UU,
          submitToDoneMs: null
        }
      }
    }
    const au = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class zu {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(UU, jU) {
        const eU = Math.min(4096, this.count + jU);
        this.samples.fill(UU, this.count, eU), this.count = eU
      }
      clear() {
        this.count = 0
      }
      take() {
        const UU = this.count;
        if (this.count = 0, UU < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const jU = this.samples.subarray(0, UU).sort(),
          eU = eU => jU[Math.min(UU - 1, Math.floor(eU * UU))];
        return {
          lagP50Ms: eU(.5),
          lagP90Ms: eU(.9)
        }
      }
    }
    class fu {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(UU) {
        "held" === UU ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const UU = this.held + this.drawn,
          jU = UU >= 60 ? this.held / UU : null;
        return this.clear(), jU
      }
    }
    class tu {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new zu, this.frames = new fu
      }
      onFrame(UU, jU, eU) {
        const nU = UU.headerWord(qO.N.Pacing),
          FU = UU.headerWord(qO.N.PacingLagUs),
          OU = (nU >>> qO.bb.LagsShift) - (this.word >>> qO.bb.LagsShift) & qO.bb.CountMask,
          pU = OU > 0 ? (FU - this.lagUs >>> 0) / OU / 1e3 : 0,
          KU = this.primed && OU <= 64 && pU <= 6e4;
        this.word = nU, this.lagUs = FU, this.primed = !0, jU && this.atDefault() && (KU && OU > 0 && this.lags.add(pU, OU), "paced" === eU ? this.frames.add("held") : "drawn" === eU && this.frames.add("drawn"))
      }
      onPeekHeld(UU) {
        UU && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & qO.bb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(UU) {
        return UU ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), au)
      }
    }
    var Hu = eU(5959),
      Du = eU(5907),
      Ru = eU(1686),
      Lu = eU(2228),
      Su = eU(7955),
      cu = eU(44476);
    const Nu = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Xu {
      constructor(UU) {
        this.deps = UU, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = UU.startedHiddenAtMs, this.hiddenFromStart = UU.startedHiddenAtMs >= 0
      }
      visibilityChanged(UU, jU) {
        if (UU) return this.end(jU, !0), this.hiddenAtMs = jU, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const eU = jU - this.hiddenAtMs,
          nU = this.hiddenFromStart,
          FU = nU ? cu.d : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(jU);
        const OU = this.deps.menuOpen(),
          pU = OU && !this.menuSeen;
        this.menuSeen ||= OU, !this.deps.sampled || eU < 1e3 || this.sent >= 5 || (this.show = {
          showMs: jU,
          hiddenMs: eU,
          showIndex: this.shows,
          hideCause: FU,
          startedHidden: nU,
          menuOpen: OU,
          firstMenuShow: pU,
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
      animationFrame(UU) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const jU = this.show;
        if (null !== jU) {
          if (jU.firstRafMs < 0) jU.firstRafMs = UU;
          else {
            const eU = UU - jU.lastRafMs;
            jU.firstGapMs < 0 && (jU.firstGapMs = eU), jU.longestGapMs = Math.max(jU.longestGapMs, eU)
          }
          jU.lastRafMs = UU, UU - jU.showMs >= 2e3 && this.end(UU, !1)
        }
      }
      frameRan(UU, jU) {
        const eU = this.show;
        null !== eU && ("skipped" === jU ? eU.frameSkipped = !0 : (0, Su.d)(jU) && eU.coreRenderUs < 0 && (eU.coreRenderUs = UU.headerWord(qO.N.RenderUs)))
      }
      stop() {
        var UU, jU;
        null === (UU = this.show) || void 0 === UU || null === (jU = UU.longFrames) || void 0 === jU || jU.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(UU, jU) {
        const eU = this.show;
        if (null === eU) return;
        this.show = null, this.sent++;
        const nU = {
          hidden_ms: Math.round(eU.hiddenMs),
          window_ms: Math.round(UU - eU.showMs),
          show_index: eU.showIndex
        };
        Number.isNaN(eU.hideCause.blurToHideMs) || (nU.blur_to_hide_ms = Math.round(eU.hideCause.blurToHideMs)), Number.isNaN(eU.hideCause.lockLossToHideMs) || (nU.lock_loss_to_hide_ms = Math.round(eU.hideCause.lockLossToHideMs)), eU.firstRafMs >= 0 && (nU.show_to_first_raf_ms = Math.round(Math.max(0, eU.firstRafMs - eU.showMs))), eU.firstGapMs >= 0 && (nU.first_gap_ms = Math.round(eU.firstGapMs), nU.longest_gap_2s_ms = Math.round(eU.longestGapMs)), null !== eU.longFrames && (nU.loaf_blocking_2s_ms = Math.round(eU.longFrames.blockingBetween(eU.showMs, Math.min(UU, eU.showMs + 2e3))), eU.longFrames.stop()), eU.coreRenderUs >= 0 && (nU.core_render_us = eU.coreRenderUs), this.deps.send({
          values: nU,
          context: {
            client: "wasm",
            renderer: Nu[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== eU.lossesAtShow),
            frame_skipped: String(eU.frameSkipped),
            menu_open_at_show: String(eU.menuOpen),
            first_menu_show_this_page: String(eU.firstMenuShow),
            in_game: String(eU.inGame),
            rehid: String(jU),
            started_hidden: String(eU.startedHidden),
            hide_reason: eU.hideCause.reason
          }
        })
      }
    }

    function ou() {
      var UU, jU;
      if ("undefined" === typeof PerformanceObserver || null === (UU = null === (jU = PerformanceObserver.supportedEntryTypes) || void 0 === jU ? void 0 : jU.includes("long-animation-frame")) || void 0 === UU || !UU) return null;
      const eU = [],
        nU = UU => {
          eU.push(...UU)
        },
        FU = new PerformanceObserver((UU => {
          nU(UU.getEntries())
        }));
      return FU.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(UU, jU) {
          nU(FU.takeRecords());
          let OU = 0;
          for (const nU of eU) nU.startTime + nU.duration > UU && nU.startTime < jU && (OU += nU.blockingDuration);
          return OU
        },
        stop() {
          FU.disconnect()
        }
      }
    }
    var Eu = eU(39291),
      Bu = eU(44312),
      Zu = eU(39287),
      ru = eU(5932),
      Yu = eU(5976);
    const Iu = {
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

    function Gu(UU) {
      return new hu(UU)
    }
    class hu {
      constructor(UU) {
        this.shell = UU, this.tracker = new Pq.b, this.gpu = new Wu, this.pacing = new tu, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Ju, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Hu.d(this.tracker, ((UU, jU, eU, nU) => {
          this.shell.mainStalled(UU, jU, eU, nU)
        }), (UU => this.shell.bZ(UU))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = UU => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, UU.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(UU) {
          const jU = Ru.thisPageLoadSampled;
          let eU = 0;
          jU && "webgpu" !== UU.backend && UU.canvas.addEventListener("webglcontextlost", (() => {
            eU++
          }));
          const nU = new cu.c,
            FU = new Xu({
              sampled: jU,
              backend: UU.backend,
              menuOpen: Lu.s,
              inGame: () => UU.inGame(),
              renderLosses: () => eU + Tu.O.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: ou,
              hideCauses: nU,
              send: UU => {
                let {
                  values: jU,
                  context: eU
                } = UU;
                (0, Ru.logClientMeasurement)("tab_show_frames", jU, eU)
              }
            });
          return jU && nU.listen(), FU
        }(UU), (0, Eu.b)(UU.backend, UU.canvas, UU.adapterVendor), this.tracker.start((() => !UU.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, ru.b)("wasm", (() => {
          const {
            n: jU,
            sampleCount: eU
          } = (0, Bu.d)();
          return `${UU.backend}, quality steps aim at up to ${Yu.d.target.maxFps} fps, pixel n ${jU}, msaa ${eU}`
        }), (jU => {
          jU.setLoadCounts(UU.readLoadCounts), this.frameDebug = jU
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(UU) {
        var jU;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(UU), this.tracker.onAnimationFrame(UU), null === (jU = this.frameDebug) || void 0 === jU || jU.animationFrame()
      }
      sendsWent(UU, jU, eU) {
        this.ping.onFrame(UU.headerWord(qO.N.PingSent), jU), this.sendsStartMs = jU, this.sendsEndMs = eU
      }
      frameRan(UU, jU, eU, nU) {
        var FU;
        this.ping.onFrame(UU.headerWord(qO.N.PingSent), eU);
        const OU = this.tracker;
        this.pacing.onFrame(UU, OU.isSampling(), nU);
        const pU = UU.headerWord(qO.N.TickUs) / 1e3 + (0, HO.K)();
        var KU;
        (OU.PD(pU), this.showFrames.frameRan(UU, nU), null === (FU = this.frameDebug) || void 0 === FU || FU.wasmFrame(UU, jU, eU, nU, OU.isSampling(), pU), null !== this.game) && (null === (KU = this.frameDebug) || void 0 === KU || KU.inGame());
        const TU = this.sendsStartMs >= jU ? this.sendsEndMs - this.sendsStartMs : 0,
          wU = Math.max(0, eU - jU - pU - TU);
        if ("drawn" !== nU) return void("paced" === nU ? (this.pacedCpuMs += wU, this.mainStall.paced()) : "skipped" === nU && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(jU), OU.onFrameStart(jU);
        this.gpu.onFrame(UU.headerWord(qO.N.GpuSampled), UU.headerWord(qO.N.GpuTimed), UU.headerWord(qO.N.GpuFrameUs), OU.isSampling()) && OU.onGpuSampleStarted(), OU.onFrameCpu(wU + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(jU)
      }
      framePaced() {
        var UU;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (UU = this.frameDebug) || void 0 === UU || UU.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const UU = this.shell.joinedGame();
        if (UU !== this.game) {
          const eU = null === this.game;
          var jU;
          if (this.game = UU, null !== UU) null === (jU = this.frameDebug) || void 0 === jU || jU.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, eU ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== UU
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(UU) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = UU
        }
        this.fpsFrames++;
        const jU = UU - this.fpsSpanStartMs;
        if (!(jU < nu.d)) {
          if (!document.hidden) {
            const eU = 1e3 * this.fpsFrames / jU;
            this.firstSpanFps ??= eU, this.initialFps = this.firstSpanFps, this.fpsOverTime = eU, (0, lu.l)(eU, UU)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = UU
        }
      }
      flush() {
        const UU = this.followGame(),
          {
            cpuFrameMs: jU,
            refreshHz: eU,
            cpuBottleneck: nU,
            frameIntervalCv: FU,
            ...OU
          } = this.tracker.snapshotAndReset(),
          pU = this.shell.inGame(),
          KU = pU && this.inGameAtLastFlush,
          TU = KU ? OU : (0, vq.e)(OU),
          wU = this.pacing.snapshotAndReset(KU),
          qU = (0, Du.m)();
        this.inGameAtLastFlush = pU, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const uU = this.shell.shaderPackSpotFrames(),
          AU = this.spotFramesAtLastFlush,
          JU = null !== uU && null !== AU && uU !== AU && uU > 0;
        if (this.spotFramesAtLastFlush = uU, !UU || !this.shell.canSend()) return;
        const aU = performance.now(),
          zU = (0, eu.s)((0, eu.r)(aU), this.unsentPage),
          fU = function(UU, jU, eU, nU, FU, OU, pU, KU) {
            var TU, wU, qU, uU, AU;
            let lU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              JU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : Du.h;
            const WU = {},
              {
                canvas: aU
              } = UU,
              zU = (0, ju.e)({
                refreshHz: jU.refreshHz,
                msaa: UU.msaa(),
                autoMsaaOff: (0, Zu.b)()
              });
            for (const fU of (0, bq.e)()) {
              const tU = fU.name;
              let HU;
              if ((0, Mq.Db)(tU)) HU = (0, eu.d)(tU);
              else if ((0, eu.i)(tU)) HU = KU[tU];
              else if ((0, ju.h)(tU)) HU = zU[tU];
              else switch (tU) {
                case "fps":
                  HU = nU;
                  break;
                case "EK":
                  HU = FU;
                  break;
                case "IK":
                  HU = (0, Bq.A)((0, Bu.d)().n);
                  break;
                case "GK":
                  HU = Math.max(aU.width, aU.height);
                  break;
                case "hK":
                  HU = Math.min(aU.width, aU.height);
                  break;
                case "VK":
                  HU = navigator.hardwareConcurrency || null;
                  break;
                case "yK":
                  HU = (0, HK.getWebGpuSupported)();
                  break;
                case "iK":
                  HU = null === UU.fallbackReason ? null : Iu[UU.fallbackReason];
                  break;
                case "gK":
                  HU = jU.cpuFrameMs;
                  break;
                case "QK":
                  HU = jU.refreshHz;
                  break;
                case "CK":
                  HU = jU.cpuBottleneck;
                  break;
                case "mK":
                  HU = jU.frameIntervalCv;
                  break;
                case "kK":
                  HU = jU.frameMs;
                  break;
                case "sK":
                  HU = jU.tickMs;
                  break;
                case "dK":
                  HU = jU.mainBusyShare;
                  break;
                case "UT":
                  HU = jU.mainProbeDelayMs;
                  break;
                case "bK":
                  HU = jU.longAnimationFramesPerMin;
                  break;
                case "MK":
                  HU = jU.longAnimationFrameTimeShare;
                  break;
                case "xK":
                  HU = jU.longAnimationFrameScriptShare;
                  break;
                case "vK":
                  HU = jU.framesOver50msPerMin;
                  break;
                case "PK":
                  HU = jU.framesOver100msPerMin;
                  break;
                case "jT":
                  HU = jU.gpuPassMs;
                  break;
                case "eT":
                  HU = jU.gpuSubmitToDoneMs;
                  break;
                case "nT":
                  HU = eU.lagP50Ms;
                  break;
                case "FT":
                  HU = eU.lagP90Ms;
                  break;
                case "OT":
                  HU = eU.heldShare;
                  break;
                case "zT":
                  HU = (0, sq.j)(OU);
                  break;
                case "YK":
                  HU = pU;
                  break;
                case "pT":
                case "KT":
                case "TT":
                case "wT":
                case "qT":
                case "uT":
                case "AT":
                case "lT":
                case "JT":
                case "WT":
                case "aT":
                case "fT":
                case "tT":
                case "HT":
                case "DT":
                  HU = null;
                  break;
                case "RT":
                  HU = JU.wearers;
                  break;
                case "CT":
                  HU = (0, HK.getPlatformType)();
                  break;
                case "mT":
                  HU = (0, HK.getGpuVendor)();
                  break;
                case "kT":
                  HU = uu.c[UU.backend];
                  break;
                case "sT":
                  HU = (0, Ou.d)();
                  break;
                case "bT":
                  HU = (0, HK.getOperatingSystem)();
                  break;
                case "MT":
                  HU = (0, HK.getTrafficSource)();
                  break;
                case "xT":
                  HU = null !== (TU = xe.e.get("gameEntrySource")) && void 0 !== TU ? TU : xq.g;
                  break;
                case "vT":
                  HU = null !== (wU = jU.frameLimiter) && void 0 !== wU ? wU : xq.g;
                  break;
                case "PT":
                  HU = (0, dq.g)();
                  break;
                case "dT":
                  HU = null !== (qU = (0, Uu.e)()) && void 0 !== qU ? qU : xq.g;
                  break;
                case "Uw":
                  HU = (0, dq.d)(aU.width, aU.height);
                  break;
                case "jw":
                  HU = (0, bq.h)(-(new Date).getTimezoneOffset());
                  break;
                case "ww":
                  HU = null !== (uU = UU.fallbackReason) && void 0 !== uU ? uU : xq.g;
                  break;
                case "Aw":
                  HU = "ready";
                  break;
                case "lw":
                  HU = (0, HK.getSoftwareRenderer)();
                  break;
                case "nw":
                  HU = (0, pu.c)();
                  break;
                case "Fw":
                  HU = (0, Ku.i)().replayState;
                  break;
                case "Ow":
                  HU = (0, Ku.i)().replaySelection;
                  break;
                case "pw":
                  HU = null !== UU.shaderPackReach() ? "true" : "false";
                  break;
                case "Kw":
                  HU = wu.shaderPackPage.presetLabel(null !== UU.shaderPackReach());
                  break;
                case "Tw": {
                  const jU = UU.shaderPackImpl();
                  HU = null === jU ? "none" : (0, Au.j)(jU, lU);
                  break
                }
                case "Jw":
                  HU = null !== (AU = UU.shaderPackReach()) && void 0 !== AU && AU.sceneDepth ? "true" : "false";
                  break;
                case "Ww": {
                  const jU = UU.shaderPackReach();
                  HU = null !== jU && void 0 !== jU && jU.sunShadow ? "all" : null !== jU && void 0 !== jU && jU.airShadow ? "air" : "none";
                  break
                }
                case "aw":
                  HU = (0, qu.d)();
                  break;
                case "zw":
                  HU = Tu.M;
                  break;
                case "Sw":
                  HU = (0, eu.j)();
                  break;
                case "Nw":
                  HU = Fu.c;
                  break;
                case "Xw":
                  HU = JU.shownBand;
                  break;
                case "ow":
                  HU = JU.nearBand;
                  break;
                case "ew": {
                  const jU = UU.kE();
                  HU = null === jU ? xq.g : String(jU);
                  break
                }
                case "qw":
                case "uw":
                  HU = xq.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${tU}`)
              }
              if (void 0 === HU) throw new Error(`Metric ${tU} has no value`);
              WU[tU] = HU
            }
            return WU
          }(this.shell, {
            cpuFrameMs: jU,
            refreshHz: eU,
            cpuBottleneck: nU,
            frameIntervalCv: FU,
            ...TU
          }, wU, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), zU, JU, qU);
        if (tU = this.shell.writeCmd, HU = lU.Bd, DU = function(UU) {
            const jU = (0, He.g)((0, qF.g)(UU)),
              eU = new Uint8Array(WU.Xd.BYTES + jU.length);
            return new DataView(eU.buffer).setUint16(0, qF.b.AnalyticsUpdate, !0), eU.set(jU, WU.Xd.BYTES), eU
          }(fU), (0, TF.e)(), !tU(WU.n.Send, HU, DU)) return this.unsentPage = zU, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var tU, HU, DU;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, sq.f), (0, eu.o)(fU, "wasm", aU)
      }
    }
    var Vu = eU(65),
      yu = eU(1908),
      iu = eU(1935),
      gu = eU(1254),
      Qu = eU(858),
      Cu = eU(42421),
      mu = eU(7849);
    const ku = new Set(["forward", "backward", "left", "right"].flatMap((UU => Vu.l[UU]))),
      su = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class bu {
      constructor(UU) {
        this.deps = UU, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(UU, jU, eU) {
        const nU = Mu(UU, jU);
        !this.reported && null !== nU && this.deps.inTouchLayout() && (this.held.add(nU), this.keys.add(`${UU||"none"}/${jU}`), this.since ??= eU)
      }
      keyUp(UU, jU) {
        const eU = Mu(UU, jU);
        null !== eU && this.held.delete(eU), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(UU) {
        if (this.reported || null === this.since) return;
        const jU = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === jU) return void this.releaseAll();
        if (UU - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, jU)), this.padInHold ||= this.deps.padActive(), UU - this.since < 1500) return;
        const eU = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, eU || this.stillHolds++, (eU || this.stillHolds >= 3) && (this.reported = !0, this.deps.Hu({
          moved: eU,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (eU ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Mu(UU, jU) {
      if ("" !== UU) return ku.has(UU) ? UU : null;
      const eU = jU.toLowerCase();
      return su.has(eU) ? eU : null
    }

    function xu() {
      const UU = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((UU => UU ? [UU.id.slice(0, 60)] : []));
      return UU.length > 0 ? UU.join(" | ") : "none"
    }

    function vu(UU) {
      const jU = UU.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Ru.logClientLineFromEveryPage)(jU, {
        ...(0, gu.b)(),
        client: "wasm",
        keys: UU.keys.slice(0, 120),
        holds: String(UU.holds),
        max_speed: UU.maxSpeed.toFixed(2),
        active_device: xe.e.get("activeInputDevice"),
        pads: xu().slice(0, 160),
        pad_holds: String(UU.padHolds),
        focused: String(document.hasFocus()),
        site: Qu.siteUsed,
        mobile: String((0, HK.isMobile)()),
        sT: (0, Ou.d)(),
        android: String((0, iu.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, iu.h)(navigator.userAgent))
      })
    }

    function Pu(UU) {
      const jU = new bu({
        speed: () => function(UU) {
          if (null === UU || void 0 === UU || !UU.isCoreRunning || !UU.localPlayerAlive()) return null;
          const jU = UU.api.apiView;
          return Math.hypot(WU.u.localVel(jU, 0, 0), WU.u.localVel(jU, 0, 2))
        }(UU()),
        inTouchLayout: () => xe.e.get("isTouchScreen") && "inGame" === xe.e.get("gameState") && !(0, Lu.s)(),
        joystickPushed: Cu.e,
        padActive: yu.m,
        Hu: vu
      });
      let eU = 0;
      const nU = () => {
          window.clearInterval(eU), eU = 0
        },
        FU = UU => {
          UU.repeat || (0, mu.f)(UU.target) || (jU.keyDown(UU.code, UU.key, performance.now()), jU.timing && 0 === eU && (eU = window.setInterval((() => {
            jU.sample(performance.now()), jU.done ? KU() : jU.timing || nU()
          }), 100)))
        },
        OU = UU => {
          jU.keyUp(UU.code, UU.key)
        },
        pU = () => {
          jU.releaseAll()
        };
      window.addEventListener("keydown", FU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", OU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", pU);
      const KU = () => {
        nU(), window.removeEventListener("keydown", FU, {
          capture: !0
        }), window.removeEventListener("keyup", OU, {
          capture: !0
        }), window.removeEventListener("blur", pU)
      };
      return KU
    }
    var du = eU(45731);

    function UA(UU, jU, eU) {
      const nU = new Map;
      return function(UU, jU, eU) {
        var nU, FU, OU, pU, KU, TU, wU;
        const qU = (0, du.e)(UU, jU, eU[0], eU[1], eU[2]),
          uU = qU ? null !== (nU = qU.textCell) && void 0 !== nU ? nU : qU.rect.anchor : eU,
          AU = jU(uU[0], uU[1], uU[2]);
        return {
          pos: [eU[0], eU[1], eU[2]],
          noticeboardSpan: qU && {
            width: qU.rect.width,
            height: qU.rect.height
          },
          text: null !== (FU = null === AU || void 0 === AU || null === (OU = AU.persisted) || void 0 === OU || null === (pU = OU.shared) || void 0 === pU ? void 0 : pU.text) && void 0 !== FU ? FU : "",
          textSize: null !== (KU = null === AU || void 0 === AU || null === (TU = AU.persisted) || void 0 === TU || null === (wU = TU.shared) || void 0 === wU ? void 0 : wU.textSize) && void 0 !== KU ? KU : null
        }
      }(((UU, eU, nU) => jU.Qq(UU, eU, nU)), ((jU, eU, FU) => {
        const OU = `${jU},${eU},${FU}`;
        return nU.has(OU) || nU.set(OU, (0, Pn.b)(UU, jU, eU, FU)), nU.get(OU)
      }), eU)
    }

    function jA(UU) {
      if (UU === Ep.b) return 0;
      const jU = (0, Yp.d)(UU);
      if (void 0 !== jU && jU <= tO.MAX_BLOCK_ID) return jU;
      const eU = (0, Yp.d)(UU.split("|")[0]);
      if (void 0 !== eU && eU <= tO.MAX_BLOCK_ID && (0, tO.rootMetaDescOf)(eU) === UU) return eU;
      throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var eA = eU(44302);

    function nA(UU) {
      const jU = null !== UU && 0 !== (WU.u.playerFlags(UU.api.apiView, 0) & WU.Ld.CursorAim);
      jU !== (0, eA.o)() && (0, eA.M)(jU, null !== UU)
    }

    function FA(UU) {
      return (0, IO.c)(GO.z, UU)
    }
    var OA = eU(44491);
    const pA = new class {
      constructor(UU) {
        this.importGame = UU, this.loads = new Map, this.loaded = new Map
      }
      load(UU) {
        const jU = (0, OU.Nb)(UU);
        if (!pU.has(jU)) return Promise.resolve(void 0);
        let eU = this.loads.get(jU);
        return eU || (eU = this.importGame(jU).then((UU => {
          const eU = UU.default;
          if ("function" !== typeof eU) throw new Error(`${jU}'s client code has no default-exported factory`);
          return this.loaded.set(jU, eU), eU
        })).catch((UU => {
          throw this.loads.delete(jU), UU
        })), this.loads.set(jU, eU)), eU
      }
      loadedFactory(UU) {
        const jU = (0, OU.Nb)(UU);
        if (!pU.has(jU)) return;
        const eU = this.loaded.get(jU);
        if (!eU) throw new Error(`${jU}'s client code started before it loaded`);
        return eU
      }
    }((UU => eU(55670)(`./${UU}/${UU}Client`)));
    let KA = null,
      TA = null;
    async function wA(UU) {
      KA ??= Promise.all([eU.e(363), eU.e(133), eU.e(37)]).then((() => eU(66374))).then((UU => {
        TA = UU.createDefaultClientPlugins
      }), (UU => {
        throw KA = null, UU
      })), await Promise.all([pA.load(UU), KA])
    }

    function qA(UU) {
      UU.load(new Mn(zp, new Hp))
    }
    let uA = !1;
    const AA = new WeakMap;

    function lA(UU) {
      try {
        UU()
      } catch (jU) {
        console.error("[bloxd-wasm-client] a session-end step failed", jU)
      }
    }

    function JA(UU, jU) {
      ! function() {
        var UU, jU;
        Jp.Howler.volume();
        const eU = Jp.Howler;
        null === (UU = eU._autoResume) || void 0 === UU || UU.call(eU), null === (jU = eU._autoSuspend) || void 0 === jU || jU.call(eU)
      }();
      const eU = new DU(jU.core, jU.memory, jU.audio);
      let OU;
      try {
        OU = new Qp(eU, jU.options)
      } catch (AU) {
        return UU.crash(mp.z, AU), null
      }(0, wU.f)(Cp(eU, OU));
      const pU = new wq({
        running: UU,
        api: eU,
        core: jU.core,
        memory: jU.memory,
        staleOr: jU.staleOr,
        reportFault: jU.reportReplayFault,
        options: jU.options,
        sessionInfo: jU.sessionInfo,
        replayShaderPack: jU.replayShaderPack
      });
      (0, HO.D)();
      const uU = new ep({
        api: eU,
        tables: OU,
        sessionInfo: jU.sessionInfo,
        gameFactory: UU => pA.loadedFactory(UU),
        defaultPlugins: (UU, jU, eU, nU) => {
          if (null === TA) throw new Error("The default plugins started before they loaded");
          return TA(UU, jU, eU, nU)
        },
        serverOptions: jU.options,
        onNetEvent: UU => {
          pU.netEvent(UU), jU.onNetEvent(UU)
        },
        playSound: (UU, eU, nU, FU, OU, pU, KU) => jU.audio.playGame(UU, eU, nU, FU, OU, pU, KU),
        preloadSounds: UU => {
          jU.audio.preload(yn(UU))
        },
        onSessionEnd: () => {
          lA(FU.o), lA(Xp), lA((() => {
            nU.d.closeDialog()
          })), lA((() => {
            jU.audio.endSession()
          }))
        },
        beforeWrite: jU.beforeWrite,
        beforeOp: jU.beforeOp,
        cameraScreen: Np,
        showCameraFacing: op,
        reportCameraFault: jU.reportCameraFault,
        onEventOverflow: jU.onEventOverflow,
        screenBandY: TU.l,
        replayEntities: pU.entityHooks,
        hasPackModel: jU.hasPackModel,
        connectionSuspended: jU.connectionSuspended
      });
      return uU.attach(UU), AA.set(uU, pU), pp(uU.items, jU.audio), jU.audio.preload(yn(Ap)),
        function(UU) {
          UU.setClientFreeCameraGrant("isDev", !1);
          const jU = jU => {
            UU.setClientFreeCameraGrant("hasDeveloperRank", jU.playerHasRank("developer"))
          };
          aA.set(UU, (0, KU.q)("userContextUpdated", jU))
        }(uU), uA || (uA = !0, (0, KU.q)("appManagerUpdated|menuStack", (UU => {
          0 === UU.length && (0, qU.w)().includes(qU.g) && (0, qU.z)(qU.g)
        }))), uU
    }

    function WA(UU) {
      try {
        UU.closeGame()
      } finally {
        var jU, eU;
        null === (jU = AA.get(UU)) || void 0 === jU || jU.stop(), AA.delete(UU), null === (eU = aA.get(UU)) || void 0 === eU || eU(), aA.delete(UU)
      }
    }
    const aA = new WeakMap
  },
  44312: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU,
      d: () => AU,
      h: () => tU,
      j: () => DU,
      n: () => HU,
      p: () => LU
    });
    var nU = eU(913),
      FU = eU(15),
      OU = eU(22),
      pU = eU(5974),
      KU = eU(1679),
      TU = eU(39287),
      wU = eU(991),
      qU = eU(113),
      uU = eU(906);

    function AU() {
      var UU;
      const jU = (0, pU.I)(),
        eU = function(UU, jU) {
          return {
            sampleCount: UU.antiAliasing ? 4 : 1,
            n: (0, pU.x)(UU.pixelScale, jU),
            pixelated: (0, pU.v)(UU.pixelSmoothing)
          }
        }(FU.e.get("clientEscMenuOptions"), jU);
      return eU.sampleCount > 1 && (0, TU.b)() && (eU.sampleCount = 1), eU.n = null !== (UU = (0, TU.k)()) && void 0 !== UU ? UU : eU.n, nU.l.includes((0, qU.getSoftwareRenderer)()) && (eU.sampleCount = 1, eU.n = Math.max(eU.n, (0, pU.x)(uU.q.pixelScale, jU))), eU
    }
    let lU = null,
      JU = null;
    const WU = new Set;
    let aU = null;

    function zU() {
      for (const UU of WU) UU()
    }

    function fU() {
      if (null === lU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), JU = UU, lU = new pU.b(UU, zU)
      }
      return lU
    }

    function tU(UU) {
      const jU = (0, pU.j)(),
        [eU, nU] = fU().size(jU);
      return (0, pU.i)(eU, nU, jU, UU.n)
    }

    function HU(UU) {
      var jU, eU, nU, FU;
      const OU = (0, pU.j)(),
        [TU, wU] = fU().size(OU);
      if (TU <= 0 || wU <= 0) return null;
      const qU = (0, pU.i)(TU, wU, OU, AU().n);
      return (0, pU.e)(UU, qU), UU.style.left = `${null!==(jU=null===(eU=aU)||void 0===eU?void 0:eU.rect.left)&&void 0!==jU?jU:0}px`, UU.style.top = `${null!==(nU=null===(FU=aU)||void 0===FU?void 0:FU.rect.top)&&void 0!==nU?nU:0}px`, (0, KU.jb)(UU.style, aU), qU
    }

    function DU(UU) {
      aU = UU, fU(), (0, KU.bb)(JU.style, UU, ""), zU()
    }

    function RU(UU, jU) {
      UU.style.imageRendering = (0, pU.L)(jU.pixelated)
    }

    function LU(UU, jU) {
      const eU = (0, OU.q)("appManagerUpdated|clientEscMenuOptions", (() => {
          RU(UU, AU()), jU()
        })),
        nU = (0, TU.s)(jU),
        FU = (0, wU.r)(jU);
      return fU(), WU.add(jU), () => {
        eU(), nU(), FU(), WU.delete(jU)
      }
    }
  },
  44370: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => NU,
      d: () => wU,
      f: () => RU,
      h: () => qU,
      l: () => EU,
      o: () => lU,
      p: () => oU,
      t: () => XU,
      x: () => ZU,
      z: () => rU
    });
    var nU = eU(3470),
      FU = eU(5924);
    const OU = 8388608,
      pU = 65536;
    const KU = 1e3,
      TU = 3e4;
    class wU extends Error {
      constructor(UU, jU, eU) {
        super(`${"fetch"===UU?"fetching":"decoding"} ${jU} failed`, eU), this.stage = UU, this.source = jU, this.name = "ShellImageError"
      }
    }
    async function qU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.x,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return JU(await uU(UU, jU), "string" === typeof UU ? UU : null, eU)
    }
    async function uU(UU, jU) {
      if ("string" !== typeof UU) return UU;
      try {
        return await jU(UU)
      } catch (eU) {
        throw new wU("fetch", UU, {
          cause: eU
        })
      }
    }
    let AU = null;

    function lU(UU) {
      AU = UU
    }
    async function JU(UU, jU, eU) {
      const nU = AU,
        FU = null === nU ? 0 : performance.now();
      let OU, pU = 0;
      try {
        const jU = new Blob([UU.slice()], {
            type: "image/png"
          }),
          FU = createImageBitmap(jU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: eU
          });
        pU = null === nU ? 0 : performance.now(), OU = await FU
      } catch (KU) {
        throw new wU("decode", null !== jU && void 0 !== jU ? jU : `${UU.byteLength} bytes`, {
          cause: KU
        })
      }
      if (null !== nU) try {
        nU({
          url: jU,
          bytes: UU.byteLength,
          width: OU.width,
          height: OU.height,
          startMs: FU,
          returnedMs: pU,
          resolvedMs: performance.now()
        })
      } catch (TU) {
        console.warn("an image decode listener threw", TU)
      }
      return OU
    }
    let WU = null;
    const aU = new Map;
    let zU = 1;
    const fU = new Map,
      tU = new Map,
      HU = new Map;
    let DU = null;

    function RU(UU) {
      var jU;
      if (WU = UU, null !== UU) {
        null === (jU = UU.L_) || void 0 === jU || jU.call(UU, cU);
        for (const [jU, eU] of aU) LU(UU, jU, eU);
        aU.clear()
      }
    }

    function LU(UU, jU, eU) {
      fU.has(jU) && void 0 !== UU.o_ ? UU.o_(jU, eU) : UU.S_(jU, eU)
    }

    function SU(UU, jU) {
      WU ? LU(WU, UU, jU) : aU.set(UU, jU)
    }

    function cU(UU) {
      const jU = fU.get(UU);
      void 0 === jU || jU.decoding || (jU.decoding = !0, JU(jU.bytes, jU.url, jU.orientation).then((eU => {
        jU.decoding = !1, fU.get(UU) === jU ? (jU.failures = 0, SU(UU, eU)) : eU.close()
      }), (eU => {
        jU.decoding = !1, jU.failures++, 1 === jU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, eU), setTimeout((() => {
          cU(UU)
        }), Math.min(KU * 2 ** (jU.failures - 1), TU))
      })))
    }

    function NU() {
      var UU;
      return "function" === typeof(null === (UU = WU) || void 0 === UU ? void 0 : UU.BjU)
    }

    function XU(UU, jU, eU) {
      const nU = WU;
      if (void 0 === (null === nU || void 0 === nU ? void 0 : nU.BjU)) return null;
      const FU = zU++;
      return nU.BjU(FU, jU, eU, UU), FU
    }

    function oU(UU) {
      const jU = zU++;
      return SU(jU, UU), jU
    }
    async function EU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.x,
        FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (OU && "string" === typeof jU && function() {
          if (null === DU) {
            if ("undefined" === typeof window) return !1;
            let UU = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === UU) try {
              UU = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            DU = "off" !== UU
          }
          return DU
        }()) {
        const nU = function(UU, jU, eU, nU) {
          const FU = `${eU} ${UU}`,
            OU = tU.get(FU);
          if (void 0 === OU) {
            const OU = {
              key: FU,
              holders: new Set([nU]),
              loaded: BU(UU, jU, eU, !0)
            };
            return tU.set(FU, OU), OU.loaded.then((UU => {
              HU.set(UU.id, OU)
            }), (() => {
              tU.get(FU) === OU && tU.delete(FU)
            })), OU.loaded
          }
          if (OU.holders.has(nU)) return null;
          return OU.holders.add(nU), OU.loaded.catch((() => BU(UU, jU, eU, !0)))
        }(jU, eU, FU, UU);
        if (null !== nU) return nU
      }
      return BU(jU, eU, FU, OU)
    }
    async function BU(UU, jU, eU, nU) {
      const KU = "string" === typeof UU ? UU : null,
        TU = await uU(UU, jU),
        wU = await JU(TU, KU, eU),
        {
          width: qU,
          height: AU
        } = wU,
        lU = zU++;
      return nU && qU * AU * 4 >= ((0, FU.m)() ? pU : OU) && fU.set(lU, {
        bytes: TU.slice(),
        url: KU,
        orientation: eU,
        decoding: !1,
        failures: 0
      }), SU(lU, wU), {
        id: lU,
        width: qU,
        height: AU
      }
    }

    function ZU(UU, jU) {
      const eU = HU.get(jU);
      void 0 !== eU && (!eU.holders.delete(UU) || eU.holders.size > 0) || YU(jU)
    }

    function rU(UU) {
      const jU = HU.get(UU);
      void 0 !== jU && jU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : YU(UU)
    }

    function YU(UU) {
      var jU;
      const eU = HU.get(UU);
      void 0 !== eU && (HU.delete(UU), tU.get(eU.key) === eU && tU.delete(eU.key)), fU.delete(UU);
      const nU = aU.get(UU);
      if (nU) return nU.close(), void aU.delete(UU);
      null === (jU = WU) || void 0 === jU || jU.E_(UU)
    }
  },
  38804: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => KU,
      g: () => pU,
      i: () => FU,
      k: () => nU
    });
    const nU = {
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
      FU = "/textures/dayNight/sun.png",
      OU = "/textures/dayNight/moon.png",
      pU = "/textures/dayNight/stars",
      KU = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  39383: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      i: () => pU,
      l: () => wU,
      m: () => TU
    });
    var nU = eU(474);
    const FU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      OU = {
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

    function pU(UU) {
      var jU;
      return null !== (jU = OU[UU]) && void 0 !== jU ? jU : {
        translationKey: ""
      }
    }
    const KU = {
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

    function TU(UU) {
      return FU.includes(UU)
    }

    function wU(UU) {
      var jU;
      return !0 === (null === UU || void 0 === UU || null === (jU = UU.customAttributes) || void 0 === jU ? void 0 : jU.cannotEnchant)
    }

    function qU(UU) {
      const jU = Math.sin(UU / 80),
        eU = UU => {
          if (UU <= 0) return 0;
          if (UU > 1) return 1;
          let jU = 0;
          const eU = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let nU = 0; nU < eU.length; nU++) {
            jU += (nU % 2 === 0 ? 1 : -1) * eU[nU] * Math.pow(UU, 2 + nU) / (2 + nU)
          }
          return 72 * jU
        },
        nU = .3 - .78 * jU,
        FU = .5 - .78 * jU,
        OU = .6 - .7 * jU,
        pU = .8 - .6 * jU;
      let KU = eU(nU),
        TU = eU(FU) - KU,
        wU = eU(OU) - TU - KU,
        qU = eU(pU) - wU - TU - KU;
      nU < .041 && (TU /= 1 - KU, wU /= 1 - KU, qU /= 1 - KU, KU = 0), FU < .041 && (KU /= 1 - TU, wU /= 1 - TU, qU /= 1 - TU, TU = 0), OU < .041 && (KU /= 1 - wU, TU /= 1 - wU, qU /= 1 - wU, wU = 0), pU < .041 && (KU /= 1 - qU, TU /= 1 - qU, wU /= 1 - qU, qU = 0);
      return {
        commonProb: KU,
        uncommonProb: TU,
        rareProb: wU,
        epicProb: qU,
        legendaryProb: 1 - (qU + wU + TU + KU)
      }
    }

    function uU(UU, jU) {
      const {
        min: eU,
        max: FU
      } = KU[UU][jU], OU = nU.e.sampleUniformIntDistribution(eU, FU, "includeMax");
      return {
        ...qU(OU),
        level: OU
      }
    }
  },
  46763: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      d: () => OU,
      e: () => KU,
      g: () => pU,
      k: () => wU
    });
    const nU = 64,
      FU = 8e3,
      OU = 20,
      pU = 10,
      KU = 5e3,
      TU = KU + 3e3;

    function wU(UU, jU) {
      const eU = JSON.stringify(jU);
      return 0 === UU.length || UU.length > nU || eU.length > FU ? (console.error(`Not sending game message ${JSON.stringify(UU.slice(0,nU))}: its type must be 1-${nU} characters and its data's JSON at most ${FU} (${eU.length})`), null) : {
        tq: UU,
        Hq: eU
      }
    }
  },
  44195: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => KU
    });
    var nU = eU(474),
      FU = eU(10022);
    const OU = new Set(FU.k),
      pU = new Map;

    function KU(UU, jU) {
      let eU = pU.get(jU);
      void 0 === eU && (eU = new Map, pU.set(jU, eU));
      let FU = eU.get(UU);
      return void 0 === FU && (FU = `${UU}${(0,nU.v)(jU)}`, eU.set(UU, FU)), FU
    }
  },
  55670: (UU, jU, eU) => {
    var nU = {
      "./bedwars/bedwarsClient": [66424, 152, 224, 154, 297, 11],
      "./bridgeBattle/bridgeBattleClient": [66547, 12],
      "./buildAFactory2/buildAFactory2Client": [66555, 105, 107, 106, 108, 103, 222, 13],
      "./carDash/carDashClient": [66609, 108, 14],
      "./classic/classicClient": [66611, 15],
      "./classic/smp2/smp2Client": [66620, 16],
      "./clutch/clutchClient": [66639, 17],
      "./containmentBreach/containmentBreachClient": [66641, 18],
      "./cooking/cookingClient": [66788, 19],
      "./defusal/defusalClient": [66796, 20],
      "./frontline/frontlineClient": [66805, 105, 107, 106, 108, 103, 21],
      "./goalRush/goalRushClient": [66829, 22],
      "./greenville/greenvilleClient": [66834, 221, 23],
      "./hideseek/hideseekClient": [66930, 24],
      "./luckyBedwars/luckyBedwarsClient": [66938, 152, 224, 154, 297, 25],
      "./murderMystery/murderMysteryClient": [66942, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66949, 27],
      "./oneBlock/oneBlockClient": [66957, 28],
      "./plots/plotsClient": [66977, 362, 222, 29],
      "./pvpCiv/pvpCivClient": [67065, 30],
      "./secretSanta/secretSantaClient": [67073, 332, 31],
      "./shooting/shootingClient": [67091, 224, 154, 32],
      "./skyIslands/skyIslandsClient": [67098, 33],
      "./skyblock/skyblockClient": [67103, 107, 328, 363, 133, 221, 34],
      "./snowballForts/snowballFortsClient": [67191, 224, 35],
      "./tsunami/tsunamiClient": [67195, 36]
    };

    function FU(UU) {
      if (!eU.o(nU, UU)) return Promise.resolve().then((() => {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }));
      var jU = nU[UU],
        FU = jU[0];
      return Promise.all(jU.slice(1).map(eU.e)).then((() => eU(FU)))
    }
    FU.keys = () => Object.keys(nU), FU.id = 55670, UU.exports = FU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);