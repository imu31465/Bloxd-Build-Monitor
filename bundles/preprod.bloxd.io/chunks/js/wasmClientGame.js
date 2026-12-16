export const id = 84;
export const ids = [84];
export const modules = {
  56037: (II, JI, iI) => {
    var pI = {
      "./bedwars/bedwarsClient": [66789, 148, 217, 150, 293, 11],
      "./bridgeBattle/bridgeBattleClient": [66888, 12],
      "./buildAFactory2/buildAFactory2Client": [66892, 104, 107, 106, 108, 105, 215, 13],
      "./carDash/carDashClient": [66931, 108, 14],
      "./classic/classicClient": [66939, 15],
      "./classic/smp2/smp2Client": [66943, 16],
      "./clutch/clutchClient": [66959, 17],
      "./containmentBreach/containmentBreachClient": [66962, 18],
      "./cooking/cookingClient": [67118, 19],
      "./defusal/defusalClient": [67126, 20],
      "./frontline/frontlineClient": [67135, 104, 107, 106, 108, 105, 21],
      "./goalRush/goalRushClient": [67157, 22],
      "./greenville/greenvilleClient": [67162, 214, 23],
      "./hideseek/hideseekClient": [67264, 24],
      "./luckyBedwars/luckyBedwarsClient": [67267, 148, 217, 150, 293, 25],
      "./murderMystery/murderMysteryClient": [67274, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [67282, 27],
      "./oneBlock/oneBlockClient": [67284, 28],
      "./plots/plotsClient": [67301, 363, 215, 29],
      "./pvpCiv/pvpCivClient": [67378, 30],
      "./secretSanta/secretSantaClient": [67384, 330, 31],
      "./shooting/shootingClient": [67402, 217, 150, 32],
      "./skyIslands/skyIslandsClient": [67408, 33],
      "./skyblock/skyblockClient": [67413, 107, 325, 364, 131, 214, 34],
      "./snowballForts/snowballFortsClient": [67500, 217, 35],
      "./tsunami/tsunamiClient": [67505, 36]
    };

    function rI(II) {
      if (!iI.o(pI, II)) return Promise.resolve().then((() => {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }));
      var JI = pI[II],
        rI = JI[0];
      return Promise.all(JI.slice(1).map(iI.e)).then((() => iI(rI)))
    }
    rI.keys = () => Object.keys(pI), rI.id = 56037, II.exports = rI
  },
  47006: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => EI
    });
    var pI = iI(139),
      rI = iI(45392);

    function mI(II, JI) {
      return "pet" === II || "aura" === II ? (0, rI.d)(JI, II) : null
    }

    function EI(II, JI) {
      var iI, mI, EI;
      return null !== (iI = null !== (mI = (0, pI.b)(II, JI)) && void 0 !== mI ? mI : null === (EI = (0, rI.h)(JI)) || void 0 === EI ? void 0 : EI.ownInFirstPerson) && void 0 !== iI && iI
    }
  },
  42491: (II, JI, iI) => {
    function pI(II, JI, iI, pI) {
      return !(iI && !II.aimable) && (!JI || II.gun && "head" !== pI)
    }

    function rI(II) {
      return Math.max(.1 * II, 1)
    }

    function mI(II, JI) {
      return !II && JI
    }
    iI.d(JI, {
      d: () => mI,
      g: () => rI,
      i: () => pI
    })
  },
  42500: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      h: () => EI
    });
    let pI = null;
    const rI = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      mI = {
        crosshairAccuracy: II => {
          const JI = rI.crosshairAccuracy.at(-1);
          JI ? JI.hook(II) : pI = II
        },
        turnDamageIndicators: II => {
          var JI;
          null === (JI = rI.turnDamageIndicators.at(-1)) || void 0 === JI || JI.hook(II)
        },
        turnSoundCues: II => {
          var JI;
          null === (JI = rI.turnSoundCues.at(-1)) || void 0 === JI || JI.hook(II)
        }
      };

    function EI(II, JI) {
      const iI = {
          hook: JI
        },
        EI = rI[II];
      if (EI.push(iI), "crosshairAccuracy" === II && null !== pI) {
        const II = pI;
        pI = null, mI.crosshairAccuracy(II)
      }
      return () => {
        const II = EI.indexOf(iI); - 1 !== II && EI.splice(II, 1)
      }
    }

    function gI() {
      return mI
    }
  },
  38988: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      l: () => wI,
      n: () => MI,
      o: () => gI
    });
    var pI = iI(114),
      rI = iI(2428);
    const mI = ".bloxdreplay",
      EI = "application/octet-stream";

    function gI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${mI}`
    }

    function wI() {
      return !(0, pI.isMobileApp)()
    }

    function MI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI();
      return (0, rI.e)(new Blob([II], {
        type: EI
      }), JI), JI
    }
  },
  39440: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      i: () => mI
    });
    var pI = iI(12644);
    let rI = {
      open: async () => {
        throw new Error(pI.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function mI(II) {
      rI = II
    }

    function EI() {
      return rI
    }
  },
  56031: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => rI
    });
    const pI = new Map;

    function rI(II, JI) {
      pI.set(II, JI)
    }

    function mI(II) {
      return II ? pI.get(II) : void 0
    }
  },
  12644: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => MI,
      i: () => uI,
      m: () => wI
    });
    var pI = iI(19);
    const rI = 1500,
      mI = 1e3,
      EI = {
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
      gI = new Set(Object.values(EI).filter((II => "Error" === II.type)).map((II => II.text)));

    function wI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function MI(II) {
      pI.p.Mx("hideBottomMessage", II.text)
    }

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.timeoutMs) && void 0 !== JI ? JI : "Error" === II.type ? rI : mI;
      pI.p.Mx("showBottomMessage", {
        message: II.text,
        timeoutLength: iI,
        type: II.type
      })
    }
  },
  42101: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => gI,
      l: () => MI,
      p: () => wI,
      t: () => qI
    });
    var pI = iI(789),
      rI = iI(2428),
      mI = iI(7864);
    class EI {
      constructor(II, JI) {
        this.width = II, this.capacity = JI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * JI)
      }
      push(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = this.data,
          pI = this.next * this.width;
        for (let rI = 0; rI < this.width; rI++) iI[pI + rI] = II[JI + rI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const iI = [],
          pI = (this.next - this.size + this.capacity) % this.capacity;
        for (let rI = 0; rI < this.size; rI++) {
          const mI = (pI + rI) % this.capacity * this.width;
          this.data[mI + II] >= JI && iI.push(Array.from(this.data.subarray(mI, mI + this.width)))
        }
        return iI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const gI = 16,
      wI = {
        idle: 0,
        Px: 1,
        aJI: 2,
        OJI: 3,
        we: 4
      },
      MI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      uI = {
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
      xI = 12e3,
      kI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      eI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      PI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      DI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      LI = ["nowMs", "change", "count"];

    function XI(II) {
      return "js" === II ? uI.jsClient : uI.wasmClient
    }
    class HI {
      constructor() {
        this.steps = new EI(gI, xI), this.events = new EI(eI.length, xI), this.frames = new EI(PI.length, xI), this.cameraSets = new EI(mI.e, 256), this.changes = new EI(LI.length, 256)
      }
    }
    const qI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(eI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, JI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(XI(II)) : JI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(uI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new HI, null !== this.startedClient && this.changeAt(this.startedAtMs, XI(this.startedClient), 1))
      }
      step(II, JI) {
        var iI;
        II[JI + 6] !== wI.we && (null === (iI = this.rings) || void 0 === iI || iI.steps.push(II, JI))
      }
      cameraSet(II, JI) {
        var iI;
        null === (iI = this.rings) || void 0 === iI || iI.cameraSets.push(II, JI)
      }
      mouseMove(II, JI) {
        const iI = this.rings;
        if (null === iI) return;
        const pI = this.sample;
        pI[0] = II.timeStamp, pI[1] = performance.now(), pI[2] = II.movementX, pI[3] = II.movementY, pI[4] = JI ? 1 : 0, iI.events.push(pI)
      }
      frame(II, JI, iI, pI) {
        const rI = this.rings;
        if (null === rI || pI === MI.none) return;
        const mI = this.sample;
        mI[0] = performance.now(), mI[1] = II, mI[2] = JI, mI[3] = iI, mI[4] = pI, rI.frames.push(mI)
      }
      change(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, JI)
      }
      changeAt(II, JI, iI) {
        const pI = this.rings;
        if (null === pI) return;
        const rI = this.sample;
        rI[0] = II, rI[1] = JI, rI[2] = iI, pI.changes.push(rI)
      }
      dumpText() {
        var II, JI;
        const iI = this.rings;
        return [`look records (${this.startedClient}): ${kI.join(",")}`, ...null !== (II = null === iI || void 0 === iI ? void 0 : iI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${eI.join(",")}`, ...null !== (JI = null === iI || void 0 === iI ? void 0 : iI.events.lines()) && void 0 !== JI ? JI : []].join("\n")
      }
      toJson(II, JI) {
        var iI;
        const rI = II - 6e4,
          mI = this.rings,
          EI = function(II, JI) {
            var iI;
            let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const mI = null !== (iI = null === II || void 0 === II ? void 0 : II.rows(pI, rI)) && void 0 !== iI ? iI : [];
            return {
              columns: JI,
              fromMs: 0 === mI.length ? null : mI[0][pI],
              rows: mI
            }
          };
        return {
          version: pI.c,
          client: null !== (iI = this.startedClient) && void 0 !== iI ? iI : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: II,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          pe: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JI,
          outcomes: wI,
          frameKinds: MI,
          changes: uI,
          lookSteps: EI(null === mI || void 0 === mI ? void 0 : mI.steps, kI),
          mouseMoves: EI(null === mI || void 0 === mI ? void 0 : mI.events, eI, 1),
          frames: EI(null === mI || void 0 === mI ? void 0 : mI.frames, PI),
          cameraSets: EI(null === mI || void 0 === mI ? void 0 : mI.cameraSets, DI),
          pageChanges: EI(null === mI || void 0 === mI ? void 0 : mI.changes, LI)
        }
      }
      save(II) {
        const JI = JSON.stringify(this.toJson(performance.now(), II));
        (0, rI.e)(new Blob([JI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  47002: (II, JI, iI) => {
    function pI(II) {
      switch (II.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    iI.d(JI, {
      c: () => mI,
      d: () => EI,
      f: () => rI,
      g: () => pI
    });
    const rI = 8,
      mI = 4,
      EI = 3
  },
  12679: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(12),
      rI = iI(1177),
      mI = iI(114);

    function EI() {
      const II = pI.d.get("clientEscMenuOptions");
      return pI.d.get("isTouchScreen") || (0, mI.isMobile)() ? (0, rI.u)(II) : II.mouseSensitivity
    }
  },
  56024: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => rI
    });
    const pI = ["recording", "freecam", "keyframe"];

    function rI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  44197: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      e: () => wI,
      f: () => gI
    });
    var pI = iI(1630),
      rI = iI(44180);
    const mI = new TextDecoder,
      EI = new TextEncoder;

    function gI(II, JI) {
      const iI = II.queries.entityName(JI);
      if (iI === rI.Ac) return;
      const EI = II.memoryData(II.scratch(), 4 + iI, 4, "entity_name's answer");
      if (!EI) return;
      const gI = EI.getUint32(0, !0),
        wI = mI.decode(new Uint8Array(EI.buffer, EI.byteOffset + 4, iI));
      return (0, pI.e)(wI, !1, gI === rI.Ld ? null : gI)
    }

    function wI(II, JI, iI) {
      const pI = EI.encode(iI);
      if (pI.length > rI.zb) return !1;
      const mI = II.memoryView(Uint8Array, II.scratch(), pI.length, "has_effect's name");
      return !!mI && (mI.set(pI), 1 === II.queries.hasEffect(JI, pI.length))
    }

    function MI(II, JI, iI, pI) {
      const EI = II.queries.blockData(JI, iI, pI);
      if (EI === rI.Ac) return;
      const gI = II.memoryView(Uint8Array, II.scratch(), EI, "block_data's answer");
      return gI ? JSON.parse(mI.decode(gI)) : void 0
    }
  },
  38894: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      f: () => wI
    });
    var pI = iI(12);
    const rI = 24,
      mI = "farNametags",
      EI = 1e5;

    function gI() {
      var II;
      return null === (II = pI.d.get("showDistantNametags")) || void 0 === II || II
    }

    function wI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(mI),
          JI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(JI) && JI >= 0 ? Math.min(JI, EI) : null
      }()) && void 0 !== II ? II : gI() ? 0 : rI
    }
  },
  46996: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      blockIdOf: () => Rx,
      clearWasmCameraScreen: () => FE,
      creativeItemIds: () => qm.creativeItemIds,
      decodeMapSettings: () => lx,
      drainTextRerasters: () => pu.c,
      enchantmentPerksOf: () => qm.enchantmentPerksOf,
      endGameHost: () => gk,
      followCursorAim: () => Ux,
      followMenuPrefs: () => Cg,
      loadAudio: () => ik,
      loadClientGame: () => Jk,
      loadTextIcons: () => pu.g,
      rasterText: () => iu.d,
      readBoardToEdit: () => Yx,
      readDrawCensus: () => vx.e,
      setTextHost: () => pu.p,
      setTextLocalPlayer: () => pu.q,
      showInCreativeInvenOf: () => qm.showInCreativeInvenOf,
      startGameHost: () => Ek,
      startShellAnalytics: () => Fx,
      startSkyFeed: () => Gu,
      textChanged: () => pu.w,
      warmText: () => iu.f,
      wasmCameraScreen: () => CE,
      watchTouchWalkKeys: () => ax
    });
    iI(42238);
    var pI = iI(1429),
      rI = iI(42578),
      mI = iI(468);
    const EI = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var gI = iI(19),
      wI = iI(6440),
      MI = iI(42570),
      uI = iI(1680),
      xI = iI(773),
      kI = iI(45955),
      eI = iI(7856),
      PI = iI(41896),
      DI = iI(44180);
    const LI = DI.Eb / 4,
      XI = DI.q.PlaySound,
      HI = DI.q.SoundReset,
      qI = eI.Q.ReplayFailed,
      hI = eI.Q.RecorderEvent;
    class ZI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = II, this.memory = JI, this.audio = iI, this.serverIds = new Int32Array(256).fill(DI.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(DI.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new DI.U(II, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.UII(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(II, JI) {
        const iI = this.eventView();
        return new Uint8Array(iI.buffer, iI.byteOffset + II, JI)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return DI.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return DI.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const II = this.apiView,
          JI = DI.v.entRenderPtr(II, 0),
          iI = DI.v.entVisPtr(II, 0),
          pI = DI.v.entCapacity(II, 0);
        if (JI !== this.renderPtr || iI !== this.visPtr || pI !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = JI, this.visPtr = iI, this.capacity = pI, this.renderBuffer = this.buffer;
          const II = this.memoryView(Float32Array, JI, pI * LI, "the render array"),
            rI = this.memoryView(Uint8Array, iI, pI, "the visibility array");
          this.renderCapacity = II && rI ? pI : 0, this.render = II && rI ? II : new Float32Array(0), this.vis = II && rI ? rI : new Uint8Array(0)
        }
      }
      memoryView(II, JI, iI, pI) {
        try {
          return (0, PI.u)(II, this.memory().buffer, JI, iI, pI)
        } catch (rI) {
          return this.keepCorruption(rI), null
        }
      }
      memoryData(II, JI, iI, pI) {
        try {
          return (0, PI.g)(this.memory().buffer, II, JI, iI, pI)
        } catch (rI) {
          return this.keepCorruption(rI), null
        }
      }
      scratchData(II, JI) {
        const iI = this.scratch(),
          pI = this.scratchView;
        return (null === pI || void 0 === pI ? void 0 : pI.buffer) === this.memory().buffer && pI.byteOffset === iI && pI.byteLength >= II ? pI : (this.scratchView = this.memoryData(iI, II, 8, JI), this.scratchView)
      }
      reportCorruption(II) {
        this.keepCorruption(new PI.d(II))
      }
      keepCorruption(II) {
        if (!(II instanceof PI.d)) throw II;
        this.corruption ??= II
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(II, JI, iI) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: pI,
          len: rI
        } = II;
        this.eventsPtr = pI, this.eventsLen = rI, this.eventsBuffer = null;
        const mI = this.eventView();
        for (let MI = 0; MI < rI;) {
          const II = mI.getUint32(MI, !0),
            iI = 65535 & II,
            pI = II >>> 16,
            rI = MI + eI.O;
          if (iI === DI.q.EntitySpawned) {
            var EI;
            if (pI !== DI.Kb.BYTES) throw CI(iI, MI, pI);
            const II = DI.Kb.serverId(mI, rI);
            this.spawned(II, DI.Kb.index(mI, rI), DI.Kb.kind(mI, rI)), null === (EI = JI.entityAdded) || void 0 === EI || EI.call(JI, II)
          } else if ((iI === DI.q.ChunkSlot || iI === DI.q.EntityInfoChanged) && !(0, DI.ee)(iI, mI, rI, pI, JI)) throw CI(iI, MI, pI);
          MI = rI + (0, eI.De)(pI)
        }
        try {
          var gI;
          null === (gI = JI.afterPrescan) || void 0 === gI || gI.call(JI), this.throwCorruption(), !iI() && this.dispatch(II, JI, iI) && (this.throwCorruption(), this.applyListener(), JI.afterWalk(II.kind)), this.throwCorruption()
        } catch (wI) {
          throw wI instanceof PI.d && (this.corruption ??= wI), wI
        } finally {
          iI() || null !== this.corruption || this.applyDespawns(rI, JI)
        }
      }
      applyDespawns(II, JI) {
        const iI = this.eventView();
        for (let rI = 0; rI < II;) {
          const II = iI.getUint32(rI, !0),
            mI = rI + eI.O;
          if ((65535 & II) === DI.q.EntityDespawned && II >>> 16 === DI.Kb.BYTES) {
            const II = DI.Kb.serverId(iI, mI);
            var pI;
            if (this.despawned(II, DI.Kb.index(iI, mI))) null === (pI = JI.entityRemoved) || void 0 === pI || pI.call(JI, II)
          }
          rI = mI + (0, eI.De)(II >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(II, JI, iI) {
        const {
          len: pI,
          net: rI,
          netOffsets: mI
        } = II;
        let EI = this.eventView(),
          gI = 0;
        for (let yI = 0; yI < pI;) {
          const II = EI.getUint32(yI, !0),
            pI = 65535 & II,
            cI = II >>> 16,
            FI = yI + eI.O;
          let NI = !1;
          if (gI < rI.length && mI[gI] === yI) JI.netEvent(rI[gI]), gI++, NI = !0;
          else if (pI === eI.Q.LocalPlayerBound) {
            var wI;
            if (cI !== eI.Mb) throw CI(pI, yI, cI);
            null === (wI = JI.localPlayerBound) || void 0 === wI || wI.call(JI, EI.getInt32(FI, !0)), NI = !0
          } else if (pI === eI.Q.LocalHurt) {
            var MI;
            if (cI !== eI.Jb) throw CI(pI, yI, cI);
            null === (MI = JI.localHurt) || void 0 === MI || MI.call(JI, EI.getInt32(FI, !0), EI.getFloat32(FI + 4, !0), EI.getUint32(FI + 8, !0)), NI = !0
          } else if (pI === eI.Q.AttackHit) {
            var uI;
            if (cI !== eI.e) throw CI(pI, yI, cI);
            const II = EI.getFloat32(FI, !0),
              iI = EI.getFloat32(FI + 4, !0),
              rI = EI.getFloat32(FI + 8, !0),
              mI = EI.getUint32(FI + 12, !0);
            null === (uI = JI.attackHit) || void 0 === uI || uI.call(JI, II, iI, rI, 0 !== (mI & eI.j.Crit), 0 !== (mI & eI.j.HitSelf))
          } else if (pI === eI.Q.PhysicsType) {
            var xI;
            if (cI !== eI.jc) throw CI(pI, yI, cI);
            null === (xI = JI.physicsType) || void 0 === xI || xI.call(JI, EI.getUint32(FI, !0), EI.getInt32(FI + 4, !0)), NI = !0
          } else if (pI === eI.Q.VehicleEffect) {
            var kI;
            const II = nI(EI, FI, cI);
            if (null === II) throw CI(pI, yI, cI);
            null === (kI = JI.vehicleEffect) || void 0 === kI || kI.call(JI, II.op, II.name, II.icon, II.level, II.durationMs), NI = !0
          } else if (pI === eI.Q.ZoomChanged) {
            var PI;
            if (cI !== eI.he) throw CI(pI, yI, cI);
            null === (PI = JI.zoomChanged) || void 0 === PI || PI.call(JI, EI.getFloat32(FI, !0), EI.getUint8(FI + 4)), NI = !0
          } else if (pI === eI.Q.ZoomDisabled) {
            var LI;
            if (0 !== cI) throw CI(pI, yI, cI);
            null === (LI = JI.zoomDisabled) || void 0 === LI || LI.call(JI), NI = !0
          } else if (pI === eI.Q.BhopDisabled) {
            var ZI;
            if (0 !== cI) throw CI(pI, yI, cI);
            null === (ZI = JI.bhopDisabled) || void 0 === ZI || ZI.call(JI), NI = !0
          } else if (pI === eI.Q.GameCamera) {
            var KI;
            null === (KI = JI.gameCamera) || void 0 === KI || KI.call(JI, new Uint8Array(EI.buffer, EI.byteOffset + FI, cI).slice()), NI = !0
          } else if (pI === DI.q.ChunkSlot || pI === DI.q.EntityInfoChanged);
          else if (pI >= XI && pI <= HI) {
            if (this.audio && !this.audio.onAudioEvent(pI, EI, FI, cI)) throw CI(pI, yI, cI)
          } else if (pI >= qI && pI <= hI) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(pI, EI, FI, cI)) throw CI(pI, yI, cI);
              NI = !0
            }
          } else if (pI >= DI.ed && pI <= DI.gd && pI !== eI.Q.EnvLighting) {
            if (!(0, DI.ee)(pI, EI, FI, cI, JI)) throw CI(pI, yI, cI);
            NI = !0
          }
          if (NI) {
            if (iI()) return !1;
            EI = this.eventView()
          }
          yI = FI + (0, eI.De)(cI)
        }
        return !iI()
      }
      applyListener() {
        var II;
        if (!this.audio) return;
        const JI = DI.v.audioViewPtr(this.apiView, 0),
          iI = this.memory().buffer;
        let pI = this.audioView;
        (null === (II = pI) || void 0 === II ? void 0 : II.buffer) === iI && pI.byteOffset === JI || (pI = (0, PI.g)(iI, JI, DI.w.BYTES, 8, "the audio view"), this.audioView = pI), pI && this.audio.applyListener(pI)
      }
      indexOf(II) {
        return this.indexById.get("number" === typeof II ? II : +II)
      }
      isLocal(II) {
        return II !== DI.Qc && II === DI.v.localId(this.apiView, 0)
      }
      wZ(II) {
        const JI = [0, 0, 0];
        return this.readPosition("number" === typeof II ? II : +II, JI) ? JI : null
      }
      readPosition(II, JI) {
        const iI = this.apiView;
        if (void 0 !== this.indexById.get(II) && this.isLocal(II)) {
          for (let II = 0; II < 3; II++) JI[II] = DI.v.localPos(iI, 0, II);
          return !0
        }
        return this.readDrawnPosition(II, JI)
      }
      readDrawnPosition(II, JI) {
        const iI = this.apiView,
          pI = this.indexById.get(II);
        if (void 0 === pI || pI >= this.renderCapacity) return JI[0] = JI[1] = JI[2] = NaN, !1;
        const rI = pI * LI;
        for (let mI = 0; mI < 3; mI++) JI[mI] = this.render[rI + mI] + DI.v.origin(iI, 0, mI);
        return !0
      }
      checkValid(II) {
        return void 0 !== this.indexOf(II)
      }
      isAlive(II) {
        const JI = this.indexOf(II);
        if (void 0 === JI) return null;
        if (this.ensureViews(), JI >= this.renderCapacity) return null;
        const iI = this.vis[JI];
        return 0 === iI ? null : 0 !== (iI & DI.de.Alive)
      }
      getEntityType(II) {
        const JI = this.indexOf(II);
        return void 0 === JI ? this.isLocal("number" === typeof II ? II : +II) ? "Player" : null : yI(this.kinds[JI])
      }
      spawned(II, JI, iI) {
        if (JI >= 1048576) throw new PI.d(`entity ${II} spawned at index ${JI}`);
        this.ensureIndex(JI), this.serverIds[JI] === II && null !== this.idStr[JI] || (this.idStr[JI] = String(II)), this.serverIds[JI] = II, this.kinds[JI] = iI, this.indexById.set(II, JI)
      }
      despawned(II, JI) {
        let iI = !1;
        return this.indexById.get(II) === JI && (this.indexById.delete(II), iI = !0), JI < this.serverIds.length && this.serverIds[JI] === II && (this.serverIds[JI] = DI.Qc, this.kinds[JI] = 0, this.idStr[JI] = null), iI
      }
      ensureIndex(II) {
        const JI = this.serverIds.length;
        if (II < JI) return;
        let iI = 2 * JI;
        for (; iI <= II;) iI *= 2;
        const pI = new Int32Array(iI).fill(DI.Qc);
        pI.set(this.serverIds), this.serverIds = pI;
        const rI = new Uint16Array(iI);
        rI.set(this.kinds), this.kinds = rI;
        for (let mI = JI; mI < iI; mI++) this.idStr.push(null)
      }
      eventView() {
        const II = this.memory().buffer;
        return II !== this.eventsBuffer && (this.eventsBuffer = II, this.events = new DataView(II, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const II = this.memory().buffer;
        this.buffer = II, this.viewPtr < 0 && (this.viewPtr = this.core.q4()), this.view = new DataView(II, this.viewPtr, DI.v.BYTES), this.rereadDirectory()
      }
    }

    function KI(II) {
      return II >>> DI.d === DI.t.Item
    }

    function yI(II) {
      var JI, iI;
      const pI = II & DI.g;
      switch (II >>> DI.d) {
        case DI.t.Lifeform:
          return null !== (JI = xI.g[pI]) && void 0 !== JI ? JI : null;
        case DI.t.Throwable:
          return null !== (iI = kI.n[pI]) && void 0 !== iI ? iI : null;
        case DI.t.Mesh:
          return "Mesh";
        case DI.t.Audio:
          return "AudioEntity";
        case DI.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const cI = new TextDecoder;

    function nI(II, JI, iI) {
      if (iI < eI.Nd.HEAD_BYTES) return null;
      const pI = II.getUint32(JI, !0),
        rI = II.getUint32(JI + 20, !0),
        mI = II.getUint32(JI + 24, !0),
        EI = eI.Nd.HEAD_BYTES + (0, eI.De)(rI);
      if (pI !== eI.Nd.UPDATE && pI !== eI.Nd.REMOVE || rI > iI || EI + mI > iI) return null;
      const gI = (iI, pI) => cI.decode(new Uint8Array(II.buffer, II.byteOffset + JI + iI, pI)),
        wI = II.getFloat64(JI + 12, !0);
      return {
        op: pI,
        level: II.getFloat64(JI + 4, !0),
        durationMs: Number.isNaN(wI) ? null : wI,
        name: gI(eI.Nd.HEAD_BYTES, rI),
        icon: gI(EI, mI)
      }
    }

    function CI(II, JI, iI) {
      return new PI.d(`event ${II} at ${JI} of ${iI} bytes`)
    }
    var FI = iI(9606),
      NI = iI(441);
    var AI = iI(42609),
      VI = iI(2700),
      bI = iI(12286),
      WI = iI(44538),
      GI = iI(2632),
      jI = iI(42509);
    const oI = ["linear", "easeIn", "easeOut", "easeInOut"],
      fI = ["feet", "eye"],
      sI = ["movement", "camera", "cursor"],
      tI = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function SI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (II === JI || Number.isNaN(II) && Number.isNaN(JI)) return !0;
      if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
      const pI = II,
        rI = JI;
      for (const mI of new Set([...Object.keys(pI), ...Object.keys(rI)]))
        if (!iI.includes(mI) && !SI(pI[mI], rI[mI])) return !1;
      return !0
    }
    const TI = 1e4,
      dI = 10,
      aI = 120,
      OI = 128,
      YI = 5e3,
      RI = 1e4,
      QI = 5e3,
      UI = 200,
      lI = 333,
      vI = 180,
      zI = 64,
      BI = 6e5,
      IJ = 64,
      JJ = 128,
      iJ = 360,
      pJ = 90,
      rJ = 1e6,
      mJ = 1e-6,
      EJ = -1,
      gJ = 2,
      wJ = "#000000";
    var MJ = iI(42772);

    function uJ(II, JI, iI, pI) {
      if (!(pI > 0)) return JI;
      const rI = JI > II ? Math.min(JI, II + iI / pI) : Math.max(JI, II - iI / pI);
      return Math.abs(JI - rI) < 1e-9 ? JI : rI
    }
    class xJ {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.jW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: wJ,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(II) {
        !this.isGoingOut() && this.sinceTurnMs < lI ? this.waiting = {
          turn: "out",
          transition: II
        } : (this.waiting = null, this.startOut(II))
      }
      fadeIn(II) {
        this.isGoingOut() ? this.sinceTurnMs < lI ? this.waiting = {
          turn: "in",
          minMs: II
        } : (this.waiting = null, this.startIn(II)) : this.waiting = null
      }
      advance(II) {
        const JI = this.waiting;
        if (null === JI) return this.step(II);
        const iI = lI - this.sinceTurnMs;
        if (iI > II) return this.step(II);
        const pI = this.step(iI);
        return this.waiting = null, "out" === JI.turn ? this.startOut(JI.transition) : this.startIn(JI.minMs), this.step(II - iI) || pI
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(II) {
        ("in" === this.phase || null === this.phase && this.clearMs < lI) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = II.colour), this.outMs = II.outMs, this.holdMs = II.holdMs, this.inMs = II.inMs
      }
      startIn(II) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(II, this.inMs)
      }
      step(II) {
        const JI = this.screen;
        this.sinceTurnMs += II, null === this.phase && (this.clearMs += II);
        let iI = !1,
          pI = II;
        if ("out" === this.phase) {
          const rI = (1 - JI.alpha) * this.outMs;
          if (JI.alpha = uJ(JI.alpha, 1, II, this.outMs), JI.alpha < 1) return !1;
          this.phase = "hold", this.jW = 0, pI = Math.max(0, II - rI), iI = !0
        }
        let rI = II;
        if ("hold" === this.phase) {
          this.jW += pI;
          const II = Math.min(this.jW - this.holdMs, this.sinceTurnMs - lI);
          if (II < 0 || iI) return iI;
          this.phase = "in", this.sinceTurnMs = II, rI = II
        }
        return "in" === this.phase && (JI.alpha = uJ(JI.alpha, 0, rI, this.inMs), JI.alpha <= 0 && (this.phase = null, this.clearMs = 0)), iI
      }
    }
    const kJ = {
      DW: 0,
      FW: 0
    };

    function eJ(II, JI) {
      return JI[0] = II[0], JI[1] = II[1], JI[2] = II[2], JI
    }

    function PJ(II, JI) {
      return eJ(II.position, JI.position), JI.heading = II.heading, JI.pitch = II.pitch, JI.fov = II.fov, JI
    }

    function DJ(II, JI) {
      return Array.isArray(II) && II.length === JI && II.every(Number.isFinite)
    }

    function LJ(II) {
      return DJ(II.position, 3) && Number.isFinite(II.heading) && Number.isFinite(II.pitch) && Number.isFinite(II.fov)
    }
    const XJ = oI,
      HJ = sI,
      qJ = fI;

    function hJ(II, JI, iI, pI) {
      return Number.isFinite(II) ? Math.min(iI, Math.max(JI, II)) : pI
    }

    function ZJ(II, JI, iI) {
      return void 0 !== II && Number.isFinite(II) ? Math.min(iI, Math.max(JI, II)) : void 0
    }

    function KJ(II) {
      const JI = rJ;
      return [Math.min(JI, Math.max(-JI, II[0])), Math.min(JI, Math.max(-JI, II[1])), Math.min(JI, Math.max(-JI, II[2]))]
    }

    function yJ(II) {
      return "string" === typeof II ? II : DJ(II, 3) ? KJ(II) : void 0
    }
    const cJ = new RegExp("^-[1-9][0-9]*$");

    function nJ(II) {
      return "string" === typeof II && cJ.test(II)
    }

    function CJ(II) {
      const JI = [];
      if (!Array.isArray(II)) return JI;
      for (const iI of II.slice(0, IJ)) {
        const II = yJ(iI);
        void 0 === II || "string" === typeof II && !nJ(II) || JI.push(II)
      }
      return JI
    }

    function FJ(II) {
      if (!DJ(II, 3)) return;
      const JI = Math.max(Math.abs(II[0]), Math.abs(II[1]), Math.abs(II[2])),
        iI = Math.hypot(II[0] / JI, II[1] / JI, II[2] / JI);
      return 0 === JI || JI * iI < mJ ? void 0 : [II[0] / JI / iI, II[1] / JI / iI, II[2] / JI / iI]
    }

    function NJ(II) {
      if (void 0 !== II) return "string" === typeof II ? XJ.includes(II) ? II : void 0 : DJ(II, 4) ? [hJ(II[0], 0, 1, 0), hJ(II[1], EJ, gJ, 0), hJ(II[2], 0, 1, 1), hJ(II[3], EJ, gJ, 1)] : "linear"
    }

    function AJ(II) {
      if (II) return {
        maxYaw: hJ(II.maxYaw, 0, vI, 0),
        maxPitch: hJ(II.maxPitch, 0, vI, 0),
        returnMs: ZJ(II.returnMs, 0, RI)
      }
    }
    const VJ = new RegExp("^#[0-9a-fA-F]{6}$");

    function bJ(II) {
      var JI;
      if ("object" !== typeof II || null === II) return;
      const iI = QI,
        pI = UI;
      return {
        colour: "string" === typeof II.colour && VJ.test(II.colour) ? II.colour : wJ,
        outMs: hJ(II.outMs, pI, iI, pI),
        holdMs: hJ(null !== (JI = II.holdMs) && void 0 !== JI ? JI : 0, 0, iI, 0),
        inMs: hJ(II.inMs, pI, iI, pI)
      }
    }

    function WJ(II) {
      return !0 === II || void 0
    }

    function GJ(II) {
      if ("object" !== typeof II || null === II) return !1;
      const JI = II.lookAt;
      return Number.isFinite(II.timeMs) && DJ(II.position, 3) && (void 0 === JI || "string" === typeof JI || DJ(JI, 3))
    }

    function jJ(II) {
      return {
        ...II,
        timeMs: hJ(II.timeMs, 0, BI, 0),
        position: KJ(II.position),
        lookAt: yJ(II.lookAt),
        lookDirection: FJ(II.lookDirection),
        fov: ZJ(II.fov, dI, aI),
        easing: NJ(II.easing)
      }
    }

    function oJ(II) {
      const JI = [];
      if (!Array.isArray(II)) return JI;
      for (const iI of II.slice(0, zI)) {
        if (!GJ(iI)) continue;
        const II = jJ(iI);
        (0 === JI.length || II.timeMs > JI[JI.length - 1].timeMs) && JI.push(II)
      }
      return JI
    }
    var fJ = iI(42780),
      sJ = iI(42324);

    function tJ(II, JI) {
      for (let iI = 0; iI < JI.length; iI++) JI[iI] = II[iI]
    }

    function SJ(II, JI) {
      var iI;
      return null !== (iI = II.fov) && void 0 !== iI ? iI : JI.getDefaultFov()
    }

    function TJ(II, JI, iI, pI, rI) {
      const mI = 2 / pI,
        EI = Math.exp(-mI * rI);
      for (let gI = 0; gI < II.length; gI++) {
        const pI = II[gI] - iI[gI],
          wI = (JI[gI] + mI * pI) * rI;
        II[gI] = iI[gI] + (pI + wI) * EI, JI[gI] = (JI[gI] - mI * wI) * EI
      }
    }
    class dJ {
      constructor(II, JI, iI, pI) {
        var rI, mI, EI, gI, wI;
        this.settings = II, this.Qx = JI, this.targets = iI, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.xL = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, jI.u)((0, GI.l)(null !== (rI = II.viewHeading) && void 0 !== rI ? rI : 0)),
          pitch: (0, jI.h)((0, GI.l)(null !== (mI = II.viewElevation) && void 0 !== mI ? mI : 45))
        }, this.closestDistance = null !== (EI = II.closestDistance) && void 0 !== EI ? EI : Math.min(6, null !== (gI = II.furthestDistance) && void 0 !== gI ? gI : 1 / 0), this.furthestDistance = null !== (wI = II.furthestDistance) && void 0 !== wI ? wI : Math.max(64, this.closestDistance);
        const MI = (0, jI.e)(this.base.heading, this.base.pitch, this.forward),
          uI = pI.position,
          xI = this.closestDistance;
        this.goal = [uI[0] + MI[0] * xI, uI[1] + MI[1] * xI, uI[2] + MI[2] * xI, xI, this.base.heading, this.base.pitch]
      }
      update(II, JI, iI) {
        var pI, rI;
        this.placeGoal(null !== (pI = this.settings.fov) && void 0 !== pI ? pI : this.Qx.getBaseFov()), this.goal[4] = (0, jI.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const mI = null !== (rI = this.settings.smoothMs) && void 0 !== rI ? rI : 400;
        !this.started || mI < 1 ? (tJ(this.goal, this.smoothed), this.xL.fill(0), this.started = !0) : TJ(this.smoothed, this.xL, this.goal, mI, II), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, jI.h)(this.smoothed[5]), JI.apply(this.angles, iI);
        const EI = (0, jI.e)(iI.heading, iI.pitch, this.forward);
        for (let gI = 0; gI < 3; gI++) iI.position[gI] = this.smoothed[gI] - EI[gI] * this.smoothed[3];
        iI.fov = SJ(this.settings, this.Qx)
      }
      continueFrom(II) {
        II instanceof dJ && (tJ(II.goal, this.goal), tJ(II.smoothed, this.smoothed), tJ(II.xL, this.xL), this.framedTargets = II.framedTargets, this.started = II.started)
      }
      reset() {
        this.xL.fill(0), this.started = !1
      }
      placeGoal(II) {
        var JI;
        let iI = 0;
        for (const MI of this.settings.targets) {
          const II = this.targets.currentAimPoint(MI);
          II && eJ(II, this.pointAt(iI++))
        }
        if (iI > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const II = this.targets.aimPoint(this.Qx.localPlayerId);
          II && eJ(II, this.pointAt(iI++))
        }
        const pI = this.goal;
        if (0 === iI) return void(pI[3] = this.withinDistances(pI[3]));
        for (let MI = 0; MI < 3; MI++) {
          let II = 1 / 0,
            JI = -1 / 0;
          for (let pI = 0; pI < iI; pI++) II = Math.min(II, this.points[pI][MI]), JI = Math.max(JI, this.points[pI][MI]);
          pI[MI] = (II + JI) / 2
        }
        let rI = 0;
        for (let MI = 0; MI < iI; MI++) {
          const II = this.points[MI];
          rI = Math.max(rI, Math.hypot(II[0] - pI[0], II[1] - pI[1], II[2] - pI[2]))
        }
        const mI = Math.tan((0, GI.l)(II) / 2),
          EI = Math.atan(mI * (!0 === this.settings.letterbox ? sJ.f : 1)),
          gI = Math.atan(mI * this.Qx.getAspectRatio()),
          wI = (rI + (null !== (JI = this.settings.padding) && void 0 !== JI ? JI : 2)) / Math.sin(Math.min(EI, gI));
        pI[3] = this.withinDistances(wI)
      }
      withinDistances(II) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, II))
      }
      pointAt(II) {
        return II === this.points.length && this.points.push([0, 0, 0]), this.points[II]
      }
    }
    class aJ {
      constructor(II) {
        this.limits = II, this.yawOffset = 0, this.pitchOffset = 0, this.Ce = 0, this.pointedAt = null
      }
      continueFrom(II) {
        this.limits && (this.yawOffset = II.yawOffset, this.pitchOffset = II.pitchOffset, this.Ce = II.Ce)
      }
      update(II, JI) {
        const iI = this.limits;
        if (!iI) return;
        const pI = Number.isFinite(JI.DW) ? JI.DW : 0,
          rI = Number.isFinite(JI.FW) ? JI.FW : 0;
        if (JI.pointedAt) this.Ce = 0, this.pointedAt = {
          heading: JI.pointedAt.heading,
          pitch: JI.pointedAt.pitch
        };
        else if (0 !== pI || 0 !== rI) this.Ce = 0, this.yawOffset += pI, this.pitchOffset += rI;
        else {
          const JI = Math.max(0, this.Ce + II - 200) - Math.max(0, this.Ce - 200);
          if (this.Ce += II, void 0 !== iI.returnMs && JI > 0) {
            const II = iI.returnMs > 0 ? Math.exp(-3 * JI / iI.returnMs) : 0;
            this.yawOffset *= II, this.pitchOffset *= II
          }
        }
        this.clampOffsets(iI)
      }
      clampOffsets(II) {
        if (II.maxYaw >= 180) this.yawOffset = (0, jI.y)(0, this.yawOffset);
        else {
          const JI = (0, GI.l)(II.maxYaw);
          this.yawOffset = Math.max(-JI, Math.min(JI, this.yawOffset))
        }
        const JI = (0, GI.l)(II.maxPitch);
        this.pitchOffset = Math.max(-JI, Math.min(JI, this.pitchOffset))
      }
      apply(II, JI) {
        this.pointedAt && this.limits && (this.yawOffset = (0, jI.y)(II.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - II.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const iI = (0, jI.h)(II.pitch + this.pitchOffset);
        this.pitchOffset = iI - II.pitch, JI.heading = (0, jI.u)(II.heading + this.yawOffset), JI.pitch = iI
      }
      unapply(II, JI) {
        JI.heading = (0, jI.u)(II.heading - this.yawOffset), JI.pitch = (0, jI.h)(II.pitch - this.pitchOffset)
      }
    }
    const OJ = 1e-6;

    function YJ(II) {
      return Math.sqrt(II[0] * II[0] + II[1] * II[1] + II[2] * II[2])
    }

    function RJ(II, JI, iI, pI, rI) {
      const mI = rI * rI,
        EI = mI * rI;
      return (2 * EI - 3 * mI + 1) * II + (EI - 2 * mI + rI) * JI + (-2 * EI + 3 * mI) * iI + (EI - mI) * pI
    }

    function QJ(II, JI, iI, pI, rI) {
      const mI = rI * rI;
      return (6 * mI - 6 * rI) * II + (3 * mI - 4 * rI + 1) * JI + (-6 * mI + 6 * rI) * iI + (3 * mI - 2 * rI) * pI
    }

    function UJ(II, JI) {
      const iI = JI[0] - II[0],
        pI = JI[1] - II[1],
        rI = JI[2] - II[2];
      return Math.sqrt(iI * iI + pI * pI + rI * rI)
    }

    function lJ(II, JI, iI, pI, rI, mI) {
      for (let EI = 0; EI < 3; EI++) mI[EI] = rI ? II[EI] * pI : iI[EI] - JI[EI];
      return rI && function(II, JI) {
        const iI = YJ(II);
        if (iI > JI) {
          const pI = JI / iI;
          II[0] *= pI, II[1] *= pI, II[2] *= pI
        }
      }(mI, 3 * UJ(JI, iI)), mI
    }

    function vJ(II, JI, iI, pI) {
      for (let rI = 0; rI < 3; rI++) pI[rI] = 6 * (JI[rI] - II[rI]) - 2 * iI[rI];
      if (YJ(pI) < OJ)
        for (let rI = 0; rI < 3; rI++) pI[rI] = JI[rI] - II[rI];
      return pI
    }

    function zJ(II, JI) {
      return [2 * JI[0] - II[0], 2 * JI[1] - II[1], 2 * JI[2] - II[2]]
    }

    function BJ(II, JI, iI, pI, rI, mI, EI) {
      if (!mI && !EI) return 0;
      const gI = mI ? II : 2 * JI - iI,
        wI = EI ? iI : 2 * JI - II,
        MI = mI ? pI : rI,
        uI = EI ? rI : pI,
        xI = (JI - gI) / MI,
        kI = (wI - JI) / uI;
      if (xI * kI <= 0) return 0;
      const eI = (wI - gI) / (MI + uI),
        PI = 3 * Math.min(Math.abs(xI), Math.abs(kI));
      return Math.max(-PI, Math.min(PI, eI))
    }

    function Ii(II, JI, iI, pI, rI, mI, EI) {
      const {
        u: gI,
        segmentMs: wI
      } = II;
      if (!II.curved) return iI + (pI - iI) * gI;
      return RJ(iI, BJ(JI, iI, pI, II.beforeMs, wI, mI, !0) * wI, pI, BJ(iI, pI, rI, wI, II.afterMs, !0, EI) * wI, gI)
    }

    function Ji(II) {
      return Math.abs(II.pitch) >= jI.b
    }
    class ii {
      constructor(II, JI, iI, pI, rI) {
        this.nodes = II, this.prevNodes = iI, this.nextNodes = pI, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = II.map(((II, iI) => this.nodeTangent(JI, rI, iI)))
      }
      sample(II, JI, iI) {
        const {
          index: pI,
          toIndex: rI,
          segmentMs: mI,
          curved: EI
        } = II, gI = this.fromAngles, wI = this.toAngles, MI = this.nodeAngles(pI, iI.position, JI, gI), uI = this.nodeAngles(rI, iI.position, JI, wI);
        if (mI > 0 && "aim" !== MI && "aim" !== uI && this.liveTangent(II, gI)) return iI.heading = (0, jI.u)(gI.heading), void(iI.pitch = gI.pitch);
        if ("none" === MI && "none" === uI) return;
        !EI && mI > 0 && ("tangent" === MI && this.liveTangent(II, gI), "tangent" === uI && this.liveTangent(II, wI)), "none" === MI ? (0, jI.k)(wI, gI) : "none" === uI && (0, jI.k)(gI, wI);
        const xI = EI && II.beforeIndex >= 0 && "none" !== this.nodeAngles(II.beforeIndex, iI.position, JI, this.beforeAngles),
          kI = EI && II.afterIndex >= 0 && "none" !== this.nodeAngles(II.afterIndex, iI.position, JI, this.afterAngles),
          eI = (0, jI.B)(gI.heading, wI.heading),
          PI = Ii(II, xI ? (0, jI.B)(gI.heading, this.beforeAngles.heading) : 0, gI.heading, eI, kI ? (0, jI.B)(eI, this.afterAngles.heading) : 0, xI, kI);
        iI.heading = (0, jI.u)(PI), iI.pitch = (0, jI.h)(Ii(II, this.beforeAngles.pitch, gI.pitch, wI.pitch, this.afterAngles.pitch, xI, kI))
      }
      nodeAngles(II, JI, iI, pI) {
        const rI = this.rawNodeAngles(II, JI, iI, pI);
        return "none" !== rI && Ji(pI) && !this.borrowHeading(this.prevNodes[II], JI, iI, pI) && this.borrowHeading(this.nextNodes[II], JI, iI, pI), rI
      }
      borrowHeading(II, JI, iI, pI) {
        const rI = this.borrowedAngles;
        return !(II < 0 || "none" === this.rawNodeAngles(II, JI, iI, rI) || Ji(rI)) && (pI.heading = rI.heading, !0)
      }
      rawNodeAngles(II, JI, iI, pI) {
        const rI = this.nodes[II].keyframe;
        if (rI.lookDirection) return (0, jI.n)(rI.lookDirection, pI), "aim";
        if (void 0 !== rI.lookAt) {
          const II = iI(rI.lookAt);
          if (II) return (0, jI.r)(JI, II, pI), "aim"
        }
        const mI = this.tangents[II];
        return mI ? ((0, jI.k)(mI, pI), "tangent") : "none"
      }
      liveTangent(II, JI) {
        const iI = this.nodes[II.index].position,
          pI = this.nodes[II.toIndex].position,
          rI = this.derivative;
        for (let mI = 0; mI < 3; mI++) rI[mI] = QJ(iI[mI], II.fromTangent[mI], pI[mI], II.toTangent[mI], II.u);
        return YJ(rI) > 1e-9 ? ((0, jI.n)(rI, JI), !0) : !(UJ(iI, pI) < OJ) && ((0, jI.n)(vJ(iI, pI, II.u < .5 ? II.toTangent : II.fromTangent, rI), JI), !0)
      }
      nodeTangent(II, JI, iI) {
        var pI;
        const rI = II[iI];
        if (YJ(rI) > 1e-9) return (0, jI.n)(rI, {
          heading: 0,
          pitch: 0
        });
        const mI = null !== (pI = this.restDirectionTo(iI, iI + 1, II, JI)) && void 0 !== pI ? pI : this.restDirectionTo(iI, iI - 1, II, JI);
        return mI ? (0, jI.n)(mI, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(II, JI, iI, pI) {
        const rI = this.nodes[II],
          mI = this.nodes[JI];
        if (!mI || UJ(rI.position, mI.position) < OJ) return null;
        const [EI, gI] = JI > II ? [rI, mI] : [mI, rI], wI = lJ(iI[JI], EI.position, gI.position, gI.timeMs - EI.timeMs, pI, [0, 0, 0]);
        return vJ(EI.position, gI.position, wI, [0, 0, 0])
      }
    }

    function ri(II, JI) {
      const iI = II.lookDirection || JI.lookDirection ? function(II, JI) {
        if (!II || !JI) return II === JI;
        const iI = YJ(II),
          pI = YJ(JI);
        return Math.hypot(II[0] / iI - JI[0] / pI, II[1] / iI - JI[1] / pI, II[2] / iI - JI[2] / pI) < OJ
      }(II.lookDirection, JI.lookDirection) : (pI = II.lookAt, rI = JI.lookAt, "object" !== typeof pI || "object" !== typeof rI ? pI === rI : UJ(pI, rI) < OJ);
      var pI, rI;
      return UJ(II.position, JI.position) < OJ && II.fov === JI.fov && iI
    }
    class mi {
      constructor(II, JI, iI) {
        if (this.smooth = JI, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === II.length) throw new Error("A camera path needs at least one keyframe");
        for (let EI = 1; EI < II.length; EI++)
          if (!(II[EI].timeMs > II[EI - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = II.map((II => {
          var JI;
          return {
            timeMs: II.timeMs,
            position: [...II.position],
            keyframe: II,
            easing: (0, MJ.n)(null !== (JI = II.easing) && void 0 !== JI ? JI : "linear")
          }
        }));
        const pI = this.nodes[0],
          rI = this.nodes[this.nodes.length - 1],
          mI = iI && this.nodes.length > 1;
        mI && !ri(pI.keyframe, rI.keyframe) && this.nodes.push({
          ...pI,
          timeMs: rI.timeMs + (rI.timeMs - pI.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = mI ? this.nodes[this.nodes.length - 1].timeMs - pI.timeMs : 0, this.prevNodes = this.nodes.map(((II, JI) => this.neighbour(JI, -1))), this.nextNodes = this.nodes.map(((II, JI) => this.neighbour(JI, 1))), this.prevGaps = this.prevNodes.map(((II, JI) => II >= 0 ? this.gapMs(JI, -1) : 0)), this.nextGaps = this.nextNodes.map(((II, JI) => II >= 0 ? this.gapMs(JI, 1) : 0)), this.velocities = this.nodes.map(((II, JI) => {
          const iI = this.prevNodes[JI],
            pI = this.nextNodes[JI];
          return function(II, JI, iI, pI, rI, mI) {
            if (mI[0] = 0, mI[1] = 0, mI[2] = 0, !II && !iI) return mI;
            const EI = null !== II && void 0 !== II ? II : zJ(null !== iI && void 0 !== iI ? iI : JI, JI),
              gI = null !== iI && void 0 !== iI ? iI : zJ(null !== II && void 0 !== II ? II : JI, JI),
              wI = II ? pI : rI,
              MI = iI ? rI : pI,
              uI = UJ(EI, JI),
              xI = UJ(JI, gI);
            if (uI < OJ || xI < OJ) return mI;
            const kI = Math.sqrt(uI),
              eI = Math.sqrt(xI),
              PI = (kI + eI) / (wI + MI);
            for (let DI = 0; DI < 3; DI++) {
              const II = (JI[DI] - EI[DI]) / kI - (gI[DI] - EI[DI]) / (kI + eI) + (gI[DI] - JI[DI]) / eI;
              mI[DI] = II * PI
            }
            return mI
          }(iI >= 0 ? this.nodes[iI].position : null, II.position, pI >= 0 ? this.nodes[pI].position : null, this.prevGaps[JI], this.nextGaps[JI], [0, 0, 0])
        })), this.aim = new ii(this.nodes, this.velocities, this.prevNodes, this.nextNodes, JI)
      }
      sample(II, JI, iI, pI) {
        const rI = this.findSegment(this.pathTime(II));
        this.samplePosition(rI, pI.position), this.aim.sample(rI, JI, pI);
        const {
          beforeIndex: mI,
          afterIndex: EI
        } = rI;
        pI.fov = Ii(rI, mI >= 0 ? this.fovAt(mI, iI) : 0, this.fovAt(rI.index, iI), this.fovAt(rI.toIndex, iI), EI >= 0 ? this.fovAt(EI, iI) : 0, mI >= 0, EI >= 0)
      }
      pathTime(II) {
        const JI = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || II <= JI) return II;
        const iI = II - JI;
        return JI + iI - this.loopMs * Math.floor(iI / this.loopMs)
      }
      findSegment(II) {
        const JI = this.nodes,
          iI = this.segment;
        let pI = iI.index;
        for (II < JI[pI].timeMs && (pI = 0); pI < JI.length - 2 && JI[pI + 1].timeMs <= II;) pI++;
        const rI = Math.min(pI + 1, JI.length - 1),
          mI = JI[rI].timeMs - JI[pI].timeMs;
        return iI.index = pI, iI.toIndex = rI, iI.segmentMs = mI, iI.u = mI > 0 ? (0, MJ.l)((II - JI[pI].timeMs) / mI, JI[pI].easing) : 1, iI.curved = this.smooth && mI > 0, iI.beforeIndex = this.prevNodes[pI], iI.afterIndex = this.nextNodes[rI], iI.beforeMs = this.prevGaps[pI], iI.afterMs = this.nextGaps[rI], iI
      }
      samplePosition(II, JI) {
        const {
          fromTangent: iI,
          toTangent: pI,
          curved: rI
        } = II, mI = this.nodes[II.index].position, EI = this.nodes[II.toIndex].position;
        lJ(this.velocities[II.index], mI, EI, II.segmentMs, rI, iI), lJ(this.velocities[II.toIndex], mI, EI, II.segmentMs, rI, pI);
        const gI = II.u;
        for (let wI = 0; wI < 3; wI++) JI[wI] = rI ? RJ(mI[wI], iI[wI], EI[wI], pI[wI], gI) : mI[wI] + (EI[wI] - mI[wI]) * gI
      }
      fovAt(II, JI) {
        var iI;
        return null !== (iI = this.nodes[II].keyframe.fov) && void 0 !== iI ? iI : JI
      }
      neighbour(II, JI) {
        const iI = this.nodes.length - 1,
          pI = II + JI;
        return pI >= 0 && pI <= iI ? pI : this.loopMs <= 0 || iI < 2 ? -1 : pI < 0 ? iI - 1 : 1
      }
      gapMs(II, JI) {
        const iI = this.nodes.length - 1;
        if (1 === JI) {
          const JI = II === iI ? 0 : II;
          return this.nodes[JI + 1].timeMs - this.nodes[JI].timeMs
        }
        const pI = 0 === II ? iI : II;
        return this.nodes[pI].timeMs - this.nodes[pI - 1].timeMs
      }
    }

    function Ei(II, JI, iI) {
      return null !== iI && Number.isFinite(iI) ? (II.set(JI, iI), iI) : II.get(JI)
    }
    class gi {
      constructor(II) {
        this.Qx = II, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = JI => II.getEntityPosition(JI), this.readAimPoint = JI => II.getEntityAimPoint(JI)
      }
      aimPoint(II) {
        return "string" !== typeof II ? DJ(II, 3) ? II : null : this.resolve(II, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(II) {
        const JI = "string" === typeof II ? this.Qx.getEntityAimPoint(II) : II;
        return JI && DJ(JI, 3) ? JI : null
      }
      feetPosition(II) {
        return this.resolve(II, this.readFeet, this.lastFeet)
      }
      heading(II) {
        const JI = Ei(this.lastHeadings, II, this.Qx.getEntityHeading(II));
        return void 0 !== JI ? JI : II === this.Qx.localPlayerId ? 0 : this.heading(this.Qx.localPlayerId)
      }
      pitch(II) {
        var JI;
        return null !== (JI = Ei(this.lastPitches, II, this.Qx.getEntityPitch(II))) && void 0 !== JI ? JI : 0
      }
      lookHeading(II) {
        var JI;
        return null !== (JI = Ei(this.lastLookHeadings, II, this.Qx.getEntityLookHeading(II))) && void 0 !== JI ? JI : this.heading(II)
      }
      resolve(II, JI, iI) {
        const pI = JI(II);
        let rI = iI.get(II);
        return pI && DJ(pI, 3) ? (rI || (rI = [0, 0, 0], iI.set(II, rI)), rI[0] = pI[0], rI[1] = pI[1], rI[2] = pI[2], rI) : rI || (II === this.Qx.localPlayerId ? null : this.resolve(this.Qx.localPlayerId, JI, iI))
      }
    }
    const wi = 20 * Math.PI / 180,
      Mi = Math.cos(wi);
    class ui {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(II, JI, iI, pI) {
        this.advance(pI);
        const rI = this.slice;
        II < JI && (II < this.nearest[rI] || !this.holdsAlong(rI, iI)) && (this.nearest[rI] = II, this.nearestDir.set(iI, 3 * rI));
        let mI = Math.min(II, JI);
        for (let wI = 0; wI < 8; wI++) this.nearest[wI] < mI && this.holdsAlong(wI, iI) && (mI = this.nearest[wI]);
        const EI = this.distance,
          gI = EI < 0 || mI <= EI ? mI : mI + (EI - mI) * Math.exp(-pI / 150);
        return JI - gI < .001 ? (this.reset(), JI) : (this.distance = gI, gI)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      WU(II) {
        this.distance = II.distance, this.nearest.set(II.nearest), this.nearestDir.set(II.nearestDir), this.slice = II.slice, this.sliceLeftMs = II.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(II, JI) {
        const iI = 3 * II;
        return JI[0] * this.nearestDir[iI] + JI[1] * this.nearestDir[iI + 1] + JI[2] * this.nearestDir[iI + 2] >= Mi
      }
      advance(II) {
        if (II >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= II; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function xi(II) {
      return {
        heading: II.heading,
        pitch: II.pitch
      }
    }

    function ki(II, JI) {
      Number.isFinite(II.heading) && Number.isFinite(II.pitch) || (0, jI.k)(JI, II)
    }

    function ei(II, JI, iI, pI, rI) {
      if (JI) return void(0, jI.n)(JI, rI);
      const mI = pI.aimPoint(iI);
      mI && (0, jI.r)(II, mI, rI)
    }
    class Pi {
      constructor(II, JI, iI, pI) {
        this.settings = II, this.Qx = JI, this.targets = iI, this.base = void 0, this.base = xi(pI)
      }
      update(II, JI, iI) {
        var pI;
        const rI = this.settings;
        eJ(rI.position, iI.position), ei(rI.position, rI.lookDirection, null !== (pI = rI.lookAt) && void 0 !== pI ? pI : this.Qx.localPlayerId, this.targets, this.base), JI.apply(this.base, iI), iI.fov = SJ(rI, this.Qx)
      }
      continueFrom(II) {
        II instanceof Pi && (0, jI.k)(II.base, this.base)
      }
      reset(II) {
        ki(this.base, II)
      }
    }
    class Di {
      constructor(II, JI, iI, pI) {
        this.settings = II, this.Qx = JI, this.targets = iI, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.xL = [0, 0, 0], this.started = !1, this.pull = new ui, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new fJ.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = xi(pI), this.goal = [...pI.position]
      }
      update(II, JI, iI, pI) {
        var rI, mI;
        const EI = this.settings,
          gI = null !== (rI = EI.target) && void 0 !== rI ? rI : this.Qx.localPlayerId,
          wI = this.targets.feetPosition(gI),
          MI = "eye" === EI.anchor,
          uI = MI && !EI.lookDirection && void 0 === EI.lookAt;
        this.drag.update(pI);
        let xI = !1;
        var kI, eI;
        wI && (xI = this.foundFeet && UJ(this.lastFeet, wI) > 32 + .1 * II, eJ(wI, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (kI = MI ? this.targets.aimPoint(gI) : null) && void 0 !== kI ? kI : wI, gI), uI || this.drag.orbit(this.goal, null !== (eI = this.targets.aimPoint(gI)) && void 0 !== eI ? eI : wI));
        const PI = null !== (mI = EI.smoothMs) && void 0 !== mI ? mI : 0;
        !this.started || PI < 1 || xI ? (eJ(this.goal, this.smoothed), this.xL.fill(0), this.started = !0) : TJ(this.smoothed, this.xL, this.goal, PI, II), xI && this.pull.reset(), eJ(this.smoothed, iI.position);
        const DI = !0 === EI.avoidTerrain ? this.pullIn(gI, II, iI) : 1;
        let LI = this.goal;
        if ("target" === EI.offsetSpace) LI = iI.position;
        else if (DI < 1) {
          LI = this.aimOrigin;
          for (let II = 0; II < 3; II++) LI[II] = iI.position[II] + (this.goal[II] - this.smoothed[II]) * DI
        }
        if (uI) {
          const JI = this.targets.lookHeading(gI),
            iI = this.targets.pitch(gI),
            pI = 1 - Math.exp(-II / 50),
            rI = (0, jI.u)(this.eyeHeading + (0, jI.y)(this.eyeHeading, JI) * pI),
            mI = this.eyePitch + (iI - this.eyePitch) * pI,
            EI = gI !== this.Qx.localPlayerId && Number.isFinite(rI) && Number.isFinite(mI) && !xI;
          this.eyeHeading = EI ? rI : (0, jI.u)(JI), this.eyePitch = EI ? mI : iI, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var XI;
          this.eyeHeading = NaN, this.eyePitch = NaN, ei(LI, EI.lookDirection, null !== (XI = EI.lookAt) && void 0 !== XI ? XI : gI, this.targets, this.base)
        }
        JI.apply(uI && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, iI), iI.fov = SJ(EI, this.Qx)
      }
      continueFrom(II) {
        II instanceof Di && SI(II.settings.target, this.settings.target) && ((0, jI.k)(II.base, this.base), eJ(II.goal, this.goal), eJ(II.lastFeet, this.lastFeet), this.foundFeet = II.foundFeet, eJ(II.smoothed, this.smoothed), eJ(II.xL, this.xL), this.started = II.started, this.eyeHeading = II.eyeHeading, this.eyePitch = II.eyePitch, II.settings.anchor === this.settings.anchor && this.drag.WU(II.drag), !0 === II.settings.avoidTerrain && this.pull.WU(II.pull))
      }
      reset(II) {
        ki(this.base, II), this.xL.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(II, JI, iI) {
        const pI = this.targets.aimPoint(II),
          rI = iI.position,
          mI = pI ? UJ(pI, rI) : NaN;
        if (!pI || !(mI > 0)) return this.pull.reset(), 1;
        const EI = this.toCamera;
        for (let wI = 0; wI < 3; wI++) EI[wI] = (rI[wI] - pI[wI]) / mI;
        const gI = this.pull.update(function(II, JI, iI, pI) {
          const rI = II.raycastTerrain(JI, iI, pI);
          return null !== rI && Number.isFinite(rI) ? Math.min(pI, Math.max(0, rI - .2)) : pI
        }(this.Qx, pI, EI, mI), mI, EI, JI);
        if (gI >= mI) return 1;
        for (let wI = 0; wI < 3; wI++) rI[wI] = pI[wI] + EI[wI] * gI;
        return gI / mI
      }
      placeGoal(II, JI) {
        const iI = this.settings.offset;
        let pI = iI[0],
          rI = iI[2];
        if ("target" === this.settings.offsetSpace) {
          const II = this.targets.heading(JI),
            mI = Math.cos(II),
            EI = Math.sin(II);
          pI = iI[0] * mI + iI[2] * EI, rI = -iI[0] * EI + iI[2] * mI
        }
        this.goal[0] = II[0] + pI, this.goal[1] = II[1] + iI[1], this.goal[2] = II[2] + rI
      }
    }
    class Li {
      constructor(II, JI, iI, pI) {
        var rI, mI;
        this.settings = II, this.Qx = JI, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = II.keyframes.length > 0 ? new mi(II.keyframes, null === (rI = II.smooth) || void 0 === rI || rI, null !== (mI = II.loop) && void 0 !== mI && mI) : null, this.base = PJ(pI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = II => iI.aimPoint(II)
      }
      update(II, JI, iI) {
        this.elapsedMs += II;
        const pI = SJ(this.settings, this.Qx);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, pI, this.base) : this.base.fov = pI, eJ(this.base.position, iI.position), iI.fov = this.base.fov, JI.apply(this.base, iI)
      }
      continueFrom(II) {
        II instanceof Li && SI(II.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = II.elapsedMs, PJ(II.base, this.base))
      }
      reset(II) {
        ki(this.base, II), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Xi(II, JI) {
      return function(II, JI) {
        return SI(II, JI, tI)
      }(II, JI)
    }
    class Hi {
      constructor(II, JI, iI) {
        var pI;
        this.settings = II, this.Qx = JI, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const rI = null !== iI && iI.settings.mode === II.mode,
          mI = rI ? iI.pose : JI.getDefaultPose();
        this.pose = PJ(mI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = PJ(rI ? iI.lastGoodPose : mI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new aJ(II.playerLook), this.targets = null !== (pI = null === iI || void 0 === iI ? void 0 : iI.targets) && void 0 !== pI ? pI : new gi(JI);
        const EI = PJ(mI, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        rI && iI.look.unapply(EI, EI), this.mode = function(II, JI, iI, pI) {
          switch (II.mode) {
            case "fixed":
              return new Pi(II, JI, iI, pI);
            case "follow":
              return new Di(II, JI, iI, pI);
            case "path":
              return new Li(II, JI, iI, pI);
            case "frame":
              return new dJ(II, JI, iI, pI)
          }
        }(II, JI, this.targets, EI), rI && (this.look.continueFrom(iI.look), this.mode.continueFrom(iI.mode))
      }
      update(II, JI) {
        return this.look.update(II, JI), this.mode.update(II, this.look, this.pose, JI), LJ(this.pose) ? PJ(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), PJ(this.lastGoodPose, this.pose), this.mode.reset(LJ(this.lastGoodPose) ? this.lastGoodPose : this.Qx.getDefaultPose())), this.pose
      }
    }

    function qi(II) {
      return [0, 0, II[2], II[3]]
    }
    class Zi {
      constructor(II) {
        this.Qx = II, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new xJ, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(II) {
        const JI = function(II) {
          if ("object" !== typeof II || null === II) return {
            mode: "default"
          };
          const JI = {
              blendInMs: ZJ(II.blendInMs, 0, TI),
              blendEasing: NJ(II.blendEasing),
              transition: bJ(II.transition),
              letterbox: WJ(II.letterbox),
              hideHud: WJ(II.hideHud)
            },
            iI = {
              mode: "default",
              ...JI
            };
          if ("default" === II.mode || "fixed" === II.mode && !DJ(II.position, 3)) return iI;
          const pI = {
            ...JI,
            fov: ZJ(II.fov, dI, aI),
            playerFacing: (rI = II.playerFacing, HJ.includes(rI) ? rI : void 0),
            playerLook: AJ(II.playerLook)
          };
          var rI, mI, EI;
          switch (II.mode) {
            case "fixed":
              return {
                ...II, ...pI, position: KJ(II.position), lookAt: yJ(II.lookAt), lookDirection: FJ(II.lookDirection)
              };
            case "follow":
              return {
                ...II, ...pI, target: "string" === typeof II.target ? II.target : void 0, anchor: (EI = II.anchor, qJ.includes(EI) ? EI : void 0), lookAt: yJ(II.lookAt), offset: (mI = II.offset, Array.isArray(mI) ? [hJ(mI[0], -OI, OI, 0), hJ(mI[1], -OI, OI, 0), hJ(mI[2], -OI, OI, 0)] : [0, 0, 0]), lookDirection: FJ(II.lookDirection), smoothMs: ZJ(II.smoothMs, 0, YI)
              };
            case "path":
              return {
                ...II, ...pI, keyframes: oJ(II.keyframes)
              };
            case "frame":
              return {
                ...II, ...pI, targets: CJ(II.targets), viewHeading: ZJ(II.viewHeading, -iJ, iJ), viewElevation: ZJ(II.viewElevation, 0, pJ), padding: ZJ(II.padding, 0, JJ), closestDistance: ZJ(II.closestDistance, 0, JJ), furthestDistance: ZJ(II.furthestDistance, 0, JJ), smoothMs: ZJ(II.smoothMs, 0, YI)
              };
            default:
              return iI
          }
        }(II);
        if (SI(JI, this.pending ? this.pending.settings : this.settings)) return;
        const iI = Xi(this.settings, JI);
        if (void 0 !== JI.transition && !iI) return this.pending = {
          settings: JI,
          shot: "default" === JI.mode ? null : new Hi(JI, this.Qx, null)
        }, void this.fade.fadeOut(JI.transition);
        const pI = null !== this.pending;
        this.pending = null, !pI && iI || this.fade.fadeIn(UI), this.show(JI, !1)
      }
      show(II, JI) {
        var iI, pI;
        if (SI(II, this.settings)) return;
        const rI = !JI && Xi(this.settings, II);
        this.settings = II;
        const mI = null !== this.blend && this.blend.elapsedMs > 0,
          EI = PJ(this.hasOutput ? this.output : this.Qx.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === II.mode ? null : new Hi(II, this.Qx, JI ? null : this.shot), rI) return;
        const gI = JI || !this.shot && !this.hasOutput ? 0 : null !== (iI = II.blendInMs) && void 0 !== iI ? iI : 0;
        if (gI <= 0) return void(this.blend = null);
        const wI = (0, MJ.n)(null !== (pI = II.blendEasing) && void 0 !== pI ? pI : "easeInOut");
        this.blend = {
          from: EI,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: gI,
          easing: mI ? qi(wI) : wI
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
      update(II, JI) {
        const iI = Number.isFinite(II) && II > 0 ? II : 0;
        if (this.fade.advance(iI) && null !== this.pending) {
          const {
            settings: II
          } = this.pending;
          this.pending = null, this.show(II, !0)
        }
        this.loadingPositions.length = 0;
        const pI = this.pending;
        if (null !== pI && void 0 !== pI && pI.shot) {
          const II = "path" === pI.settings.mode ? 0 : iI;
          this.noteLoadingPosition(pI.shot.update(II, kJ).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const rI = this.shot ? this.shot.update(iI, JI) : this.Qx.getDefaultPose();
        this.shot && this.noteLoadingPosition(rI.position);
        const mI = this.blend;
        if (!mI) return this.writeOutput(rI);
        mI.elapsedMs += iI;
        const EI = Math.min(1, mI.elapsedMs / mI.durationMs);
        if (mI.headingDelta = Number.isFinite(mI.headingDelta) ? (0, jI.B)(mI.headingDelta, rI.heading - mI.from.heading) : (0, jI.y)(mI.from.heading, rI.heading), function(II, JI, iI, pI, rI) {
            for (let mI = 0; mI < 3; mI++) rI.position[mI] = II.position[mI] + (JI.position[mI] - II.position[mI]) * pI;
            rI.heading = (0, jI.u)(II.heading + iI * pI), rI.pitch = II.pitch + (JI.pitch - II.pitch) * pI, rI.fov = II.fov + (JI.fov - II.fov) * pI
          }(mI.from, rI, mI.headingDelta, (0, MJ.l)(EI, mI.easing), this.mixed), EI >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else mI.fromScripted && this.noteLoadingPosition(mI.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(II) {
        if (II.every(Number.isFinite)) {
          const JI = this.loadingPositions;
          JI.push(eJ(II, this.loadingSlots[JI.length]))
        }
      }
      writeOutput(II) {
        const JI = this.output;
        LJ(II) ? PJ(II, JI) : this.hasOutput || PJ(this.Qx.getDefaultPose(), JI), JI.pitch = (0, jI.h)(JI.pitch);
        const iI = this.Qx.getDefaultFov(),
          pI = Number.isFinite(iI) && iI > 0 && iI < 180,
          rI = pI ? Math.min(dI, iI) : dI,
          mI = pI ? Math.max(aI, iI) : aI;
        return JI.fov = Number.isFinite(JI.fov) ? Math.min(mI, Math.max(rI, JI.fov)) : mI, this.hasOutput = !0, JI
      }
    }
    var Ki = iI(44212),
      yi = iI(4349);

    function ci(II) {
      if (!nJ(II)) return null;
      const JI = Number(II);
      return (0 | JI) === JI ? JI : null
    }
    class ni {
      constructor(II) {
        this.api = II, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.xi = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = DI.Qc, this.localName = String(DI.Qc)
      }
      readView() {
        this.defaultPoseRead = !1, this.xi = null;
        const II = this.api.queries.directorView() >= DI.rb.BYTES ? this.api.scratchData(DI.rb.BYTES, "the director's view") : null;
        null !== II && (this.defaultFov = (0, GI.y)(DI.rb.fov(II, 0)), this.baseFov = (0, GI.y)(DI.rb.baseFov(II, 0)), this.aspect = DI.rb.aspect(II, 0), this.bodyHeading = DI.rb.bodyHeading(II, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(II) {
        this.viewHeading = II
      }
      get localPlayerId() {
        const II = DI.v.localId(this.api.apiView, 0);
        return II !== this.localId && (this.localId = II, this.localName = String(II)), this.localName
      }
      getEntityPosition(II) {
        return this.readEntity(II) ? this.entityFeet : null
      }
      getEntityAimPoint(II) {
        return this.readEntity(II) ? this.entityAim : null
      }
      getEntityHeading(II) {
        const JI = ci(II);
        if (null === JI) return null;
        const iI = DI.v.localId(this.api.apiView, 0);
        return JI === iI && iI !== DI.Qc ? this.viewHeading : this.readEntity(II) ? this.entityHeading : null
      }
      getEntityPitch(II) {
        return this.readEntity(II) ? this.entityPitch : null
      }
      getEntityLookHeading(II) {
        return this.readEntity(II) ? this.entityLookHeading : null
      }
      raycastTerrain(II, JI, iI) {
        const pI = this.api.queries.cameraSweep(II[0], II[1], II[2], JI[0], JI[1], JI[2], iI);
        return pI < iI - 1e-6 ? pI : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const II = this.defaultPose;
        II.fov = this.defaultFov;
        const JI = this.api.queries.directorDefaultPose() >= DI.jb.BYTES ? this.api.scratchData(DI.jb.BYTES, "the director's default pose") : null;
        if (null === JI) return II;
        for (let iI = 0; iI < 3; iI++) II.position[iI] = DI.jb.eye(JI, 0, iI);
        return II.heading = DI.jb.heading(JI, 0), II.pitch = DI.jb.pitch(JI, 0), II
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
      readEntity(II) {
        const JI = ci(II);
        if (null === JI) return !1;
        if (JI === this.xi) return this.entityLive;
        this.xi = JI;
        const iI = this.api.queries.directorEntity(JI) >= DI.kb.BYTES ? this.api.scratchData(DI.kb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== iI, null === iI) return !1;
        for (let mI = 0; mI < 3; mI++) this.entityFeet[mI] = DI.kb.feet(iI, 0, mI), this.entityAim[mI] = this.entityFeet[mI];
        this.entityAim[1] += DI.kb.eyeHeight(iI, 0), this.entityHeading = DI.kb.heading(iI, 0);
        const pI = DI.kb.pitch(iI, 0);
        this.entityPitch = Number.isNaN(pI) ? null : pI;
        const rI = DI.kb.lookHeading(iI, 0);
        return this.entityLookHeading = Number.isNaN(rI) ? null : rI, !0
      }
    }
    const Ci = {
        mode: "default"
      },
      Fi = {
        show: () => {},
        clear: () => {}
      };

    function Ni() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Ai {
      constructor(II) {
        this.options = II, this.Qx = void 0, this.director = void 0, this.latest = Ci, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          DW: 0,
          FW: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = DI.fb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.ne = new Int32Array(3 * DI.Kd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * DI.Kd), this.Qx = new ni(II.api), this.director = new Zi(this.Qx)
      }
      settingsChanged(II) {
        let JI = Ci;
        if (II.length > 0) try {
          JI = (0, Ki.c)(II)
        } catch {}
        this.latest = JI, this.pending = JI
      }
      call(II, JI, iI, pI, rI, mI) {
        var EI, gI;
        this.holding = !1;
        const wI = this.answeredPose && 0 === (pI & DI.nb.Held);
        let MI;
        try {
          MI = this.answer(II, JI, iI, pI, rI, mI), this.threw = !1
        } catch (uI) {
          this.options.reportError(uI);
          MI = !this.threw && this.answeredPose && !wI ? this.sendLastPose() : DI.fb.None, this.threw = !0
        }
        return this.answeredPose = MI !== DI.fb.None, this.holding = this.answeredPose && !wI, null === (EI = (gI = this.options).showFacing) || void 0 === EI || EI.call(gI, this.holding ? this.facing : null), MI
      }
      holdsView() {
        return this.holding
      }
      answer(II, JI, iI, pI, rI, mI) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Qx: EI
        } = this;
        EI.readView();
        if (0 !== (pI & DI.nb.Held) || EI.setViewHeading((0, jI.u)(EI.bodyHeading)), void 0 !== this.pending) {
          const II = this.pending;
          this.pending = void 0, this.director.setSettings(II), this.syncShownSettings()
        }
        this.readLook((0, yi.c)(JI), (0, yi.c)(iI), pI, (0, yi.c)(rI), (0, yi.c)(mI));
        const gI = this.director.update(II / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gI) return DI.fb.None;
        const wI = this.lastPose;
        return eJ(gI.position, wI.position), wI.heading = (0, jI.u)(gI.heading), wI.pitch = (0, jI.h)(gI.pitch), wI.fovRadians = (0, GI.l)(gI.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return DI.fb.Pose;
        switch (this.facing) {
          case "camera":
            return DI.fb.FaceCamera;
          case "cursor":
            return DI.fb.FaceCursor;
          default:
            return DI.fb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: II,
          heading: JI,
          pitch: iI,
          fovRadians: pI
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(II[0], II[1], II[2], JI, iI, pI) ? DI.fb.None : this.lastAnswer
      }
      afterFrame(II) {
        II ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Ci, this.idle()
      }
      restart() {
        const II = this.holding;
        this.idle(), this.holding = II
      }
      idle() {
        var II, JI;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Zi(this.Qx), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (II = (JI = this.options).showFacing) || void 0 === II || II.call(JI, null), this.setCentres(0)
      }
      syncShownSettings() {
        const II = this.director.getSettings();
        if (II === this.shownSettings) return;
        this.shownSettings = II;
        const JI = function(II) {
          var JI;
          const iI = "default" === II.mode ? "movement" : null !== (JI = II.playerFacing) && void 0 !== JI ? JI : "movement";
          return "cursor" === iI ? {
            facing: iI,
            mouseTurns: null
          } : {
            facing: iI,
            mouseTurns: "default" !== II.mode && void 0 !== II.playerLook ? "look" : "view"
          }
        }(II);
        this.facing = JI.facing, this.mouseTurns = JI.mouseTurns
      }
      readLook(II, JI, iI, pI, rI) {
        const mI = this.look;
        (0, fJ.l)(mI);
        const EI = 0 !== (iI & DI.nb.LookPointed);
        if (null === this.mouseTurns && !EI) return mI.DW = 0, mI.FW = 0, void(mI.pointedAt = void 0);
        let gI;
        EI && (this.pointedAt.heading = pI, this.pointedAt.pitch = rI, gI = this.pointedAt);
        const {
          Qx: wI
        } = this;
        wI.setViewHeading(function(II, JI, iI, pI, rI, mI) {
          return mI.DW = 0, mI.FW = 0, mI.pointedAt = void 0, void 0 !== pI ? rI ? (mI.pointedAt = pI, II) : (0, jI.u)(pI.heading) : rI ? (mI.DW = JI, mI.FW = iI, II) : (0, jI.u)(II + JI)
        }(wI.getViewHeading(), II, JI, gI, "look" === this.mouseTurns, mI))
      }
      writeCentres(II) {
        const JI = this.next,
          iI = Math.min(II.length, DI.Kd);
        for (let pI = 0; pI < iI; pI++)
          for (let iI = 0; iI < 3; iI++) JI[3 * pI + iI] = Math.floor(II[pI][iI] / DI.G);
        this.setCentres(iI)
      }
      setCentres(II) {
        const {
          ne: JI,
          next: iI
        } = this;
        let pI = II === this.centresLen;
        for (let rI = 0; pI && rI < 3 * II; rI++) pI = JI[rI] === iI[rI];
        pI || (JI.fill(0), JI.set(iI.subarray(0, 3 * II)), this.centresLen = II, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const II = this.options.cmd();
        null !== II && (0, DI.Af)(II, 0, this.ne, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var II, JI, iI;
        return null !== (II = null === (JI = (iI = this.options).screen) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : Fi
      }
      hidden() {
        var II;
        return (null !== (II = this.options.isPageHidden) && void 0 !== II ? II : Ni)()
      }
      now() {
        var II, JI, iI;
        return null !== (II = null === (JI = (iI = this.options).now) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : performance.now()
      }
    }
    var Vi = iI(955);
    var bi = iI(41907);
    const Wi = DI.G * DI.G * DI.G,
      Gi = Math.log2(DI.G),
      ji = DI.G - 1,
      oi = 65535,
      fi = DI.O.BYTES / 4,
      si = new Uint16Array(Wi);

    function ti(II, JI, iI) {
      return II * DI.G * DI.G + JI * DI.G + iI
    }
    class Si {
      constructor(II) {
        this.chunk = II
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(II, JI, iI) {
        return ti(II, JI, iI)
      }
    }
    class Ti {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class di {
      constructor(II, JI, iI, pI) {
        this.table = II, this.slot = JI, this.generation = iI, this.epoch = pI, this.sk = new Si(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = si, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get RJI() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get tD() {
        const II = this.gameVoxels(),
          JI = this.layers ??= new Uint16Array(DI.G);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let iI = 0; 0 !== this.staleLayers; iI++) {
          const pI = 1 << iI;
          0 !== (this.staleLayers & pI) && (this.staleLayers &= ~pI, JI[iI] = ai(II, iI))
        }
        return JI
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const II = this.voxelData(),
          JI = this.writes;
        if (null === JI || 0 === JI.ids.size) return II;
        if (JI.from !== II) {
          const iI = JI.patched ??= new Uint16Array(Wi);
          iI.set(II);
          for (const [II, pI] of JI.ids) iI[II] = pI;
          JI.from = II
        }
        return JI.patched
      }
      written(II) {
        var JI;
        return null === (JI = this.writes) || void 0 === JI ? void 0 : JI.ids.get(II)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(II, JI, iI) {
        const pI = this.writes ??= new Ti;
        pI.ids.set(II, JI), iI && pI.cleared.add(II), null !== pI.from && (pI.patched[II] = JI);
        const rI = 1 << (II >> Gi & ji);
        pI.layers |= rI, this.staleLayers |= rI, this.writeCount++
      }
      clearWrites() {
        const II = this.writes;
        null !== II && (this.staleLayers |= II.layers, II.ids.clear(), II.cleared.clear(), II.layers = 0, II.from = null)
      }
      dataCleared(II) {
        var JI;
        return !0 === (null === (JI = this.writes) || void 0 === JI ? void 0 : JI.cleared.has(II))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const II = this.table.slotWords(),
          JI = this.slot * fi;
        if (this.epoch !== this.table.epoch || JI + fi > II.length || 0 === II[JI + 3] || II[JI + 2] !== this.generation) return this.data = si, this.dataPtr = 0, si;
        this.version = II[JI + 1];
        const iI = II[JI + 0],
          pI = II.buffer;
        return iI === this.dataPtr && pI === this.dataBuffer || (this.dataPtr = iI, this.dataBuffer = pI, this.data = this.table.voxelsAt(pI, iI)), this.data
      }
    }

    function ai(II, JI) {
      const iI = II[JI * DI.G];
      for (let pI = 0; pI < DI.G; pI++) {
        const rI = ti(pI, JI, 0);
        for (let JI = 0; JI < DI.G; JI++)
          if (II[rI + JI] !== iI) return oi
      }
      return iI
    }
    const Oi = new Uint32Array(0);

    function Yi(II, JI, iI) {
      return ti(II & ji, JI & ji, iI & ji)
    }
    class Ri {
      constructor(II, JI) {
        this.memory = II, this.apiView = JI, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Oi, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Oi, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(II, JI, iI, pI, rI, mI) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, mI === DI.P.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (mI !== DI.P.Stored && mI !== DI.P.Unloaded) throw new PI.d(`ChunkSlot flags ${mI}`);
        const EI = (0, bi.e)(II, JI, iI);
        if (EI < 0) return;
        if (mI === DI.P.Unloaded) return void this.chunks.delete(EI);
        const gI = this.chunks.get(EI);
        (null === gI || void 0 === gI ? void 0 : gI.slot) === pI && gI.generation === rI || this.chunks.set(EI, new di(this, pI, rI, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const II = this.apiView(),
          JI = DI.v.chunkSlotsPtr(II, 0),
          iI = DI.v.chunkSlotsLen(II, 0);
        JI === this.slotsPtr && iI === this.slotsLen || (this.slotsPtr = JI, this.slotsLen = iI, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const II = this.apiView(),
          JI = DI.v.walkThroughPtr(II, 0),
          iI = DI.v.walkThroughLen(II, 0);
        JI === this.walkPtr && iI === this.walkLen || (this.walkPtr = JI, this.walkLen = iI, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const II of this.written) II.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const II = this.memory().buffer;
        var JI;
        II !== this.slotsBuffer && (this.slotsBuffer = II, this.slots = null !== (JI = (0, PI.u)(Uint32Array, II, this.slotsPtr, this.slotsLen * fi, "the chunk directory")) && void 0 !== JI ? JI : Oi);
        return this.slots
      }
      voxelsAt(II, JI) {
        try {
          var iI;
          return null !== (iI = (0, PI.u)(Uint16Array, II, JI, Wi, "a chunk's voxels")) && void 0 !== iI ? iI : si
        } catch (pI) {
          if (!(pI instanceof PI.d)) throw pI;
          return this.corruption ??= pI, si
        }
      }
      chunk(II, JI, iI) {
        var pI;
        return null !== (pI = this.chunks.get((0, bi.e)(II, JI, iI))) && void 0 !== pI ? pI : null
      }
      isLoaded(II, JI, iI) {
        return void 0 !== this.chunkAt(Math.floor(II), Math.floor(JI), Math.floor(iI))
      }
      XE(II, JI, iI) {
        var pI;
        const rI = Math.floor(II),
          mI = Math.floor(JI),
          EI = Math.floor(iI),
          gI = this.chunkAt(rI, mI, EI);
        if (!gI) return 0;
        const wI = Yi(rI, mI, EI);
        return null !== (pI = gI.written(wI)) && void 0 !== pI ? pI : gI.voxelData()[wI]
      }
      setOverlay(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const mI = this.chunkAt(II, JI, iI);
        return !!mI && (mI.hasWrites() || this.written.push(mI), mI.write(Yi(II, JI, iI), pI, rI), !0)
      }
      version(II, JI, iI) {
        var pI, rI;
        return null !== (pI = null === (rI = this.chunks.get((0, bi.e)(II, JI, iI))) || void 0 === rI ? void 0 : rI.RJI) && void 0 !== pI ? pI : null
      }
      scan(II, JI, iI, pI, rI, mI, EI, gI) {
        const wI = DI.G;
        let MI = 0;
        for (let uI = Math.floor(JI / wI); uI * wI < rI; uI++) {
          const xI = uI * wI,
            kI = Math.min(rI - xI, wI);
          for (let rI = Math.floor(II / wI); rI * wI < pI; rI++) {
            const eI = rI * wI,
              PI = Math.min(pI - eI, wI);
            for (let pI = Math.floor(iI / wI); pI * wI < mI; pI++) {
              const DI = this.chunks.get((0, bi.e)(rI, uI, pI));
              if (!DI) continue;
              const LI = pI * wI,
                XI = Math.max(iI - LI, 0),
                HI = Math.min(mI - LI, wI),
                qI = DI.tD,
                hI = DI.gameVoxels();
              for (let iI = Math.max(JI - xI, 0); iI < kI; iI++) {
                const JI = qI[iI];
                if (JI === oi || 0 !== EI[JI]) {
                  MI++;
                  for (let JI = Math.max(II - eI, 0); JI < PI; JI++) {
                    const II = ti(JI, iI, 0);
                    for (let pI = XI; pI < HI; pI++) {
                      const rI = hI[II + pI];
                      0 !== EI[rI] && gI.push(eI + JI, xI + iI, LI + pI, rI)
                    }
                  }
                }
              }
            }
          }
        }
        return MI
      }
      columnTops(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        ! function(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
          const xI = Vi.g.Fx,
            kI = rI - iI;
          let eI = kI * (mI - pI);
          MI.fill(0, 0, eI);
          for (let PI = Math.floor((gI - 1) / xI);
            (PI + 1) * xI > EI; PI--) {
            const DI = PI * xI;
            for (let LI = Math.floor(iI / xI); LI * xI < rI; LI++) {
              const XI = LI * xI,
                HI = Math.max(iI - XI, 0),
                qI = Math.min(rI - XI, xI);
              for (let rI = Math.floor(pI / xI); rI * xI < mI; rI++) {
                const hI = II(LI, PI, rI);
                if (!hI) continue;
                const ZI = rI * xI,
                  KI = Math.max(pI - ZI, 0),
                  yI = Math.min(mI - ZI, xI),
                  cI = hI.tD,
                  nI = hI.sk,
                  CI = nI.data;
                for (let II = Math.min(gI - 1 - DI, xI - 1); II >= Math.max(EI - DI, 0); II--) {
                  const rI = cI[II],
                    mI = rI === JI;
                  if (mI || 0 !== wI[rI]) {
                    for (let JI = HI; JI < qI; JI++)
                      for (let EI = KI; EI < yI; EI++) {
                        const gI = (ZI + EI - pI) * kI + XI + JI - iI;
                        if (0 !== MI[gI]) continue;
                        const xI = mI ? CI[nI.index(JI, II, EI)] : rI;
                        0 !== wI[xI] && (MI[gI] = xI, uI[gI] = DI + II, eI--)
                      }
                    if (0 === eI) return
                  }
                }
              }
            }
          }
        }(((II, JI, iI) => {
          var pI;
          return null !== (pI = this.chunks.get((0, bi.e)(II, JI, iI))) && void 0 !== pI ? pI : null
        }), oi, II, JI, iI, pI, rI, mI, EI, gI, wI)
      }
      dataCleared(II, JI, iI) {
        var pI;
        const rI = Math.floor(II),
          mI = Math.floor(JI),
          EI = Math.floor(iI);
        return !0 === (null === (pI = this.chunkAt(rI, mI, EI)) || void 0 === pI ? void 0 : pI.dataCleared(Yi(rI, mI, EI)))
      }
      isWalkThrough(II) {
        if (!Number.isInteger(II) || II < 0 || II > 65535) return !1;
        const JI = this.walkWords(),
          iI = II >>> 5;
        return iI < JI.length && 1 === (JI[iI] >>> (31 & II) & 1)
      }
      walkWords() {
        const II = this.memory().buffer;
        var JI;
        II !== this.walkBuffer && (this.walkBuffer = II, this.walk = null !== (JI = (0, PI.u)(Uint32Array, II, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== JI ? JI : Oi);
        return this.walk
      }
      chunkAt(II, JI, iI) {
        if ((0 | II) !== II || (0 | JI) !== JI || (0 | iI) !== iI) return;
        const pI = (0, bi.e)(II >> Gi, JI >> Gi, iI >> Gi);
        return pI !== this.lastKey && (this.lastKey = pI, this.lastChunk = this.chunks.get(pI)), this.lastChunk
      }
    }
    var Qi = iI(47002),
      Ui = iI(45809),
      li = iI(45939),
      vi = iI(38461),
      zi = iI(12),
      Bi = iI(47006),
      Ip = iI(42491),
      Jp = iI(38920),
      ip = iI(47009);
    const pp = {
        now: () => performance.now(),
        after: (II, JI) => {
          const iI = setTimeout(JI, II);
          return () => {
            clearTimeout(iI)
          }
        }
      },
      rp = ip.d / ip.i * 1e3 + 200;
    class mp {
      constructor(II, JI, iI) {
        this.send = II, this.isSuspended = JI, this.clock = iI, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(II, JI) {
        const iI = (0, ip.j)(II, JI);
        null !== iI && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(II)}: 100 are already waiting to be sent`) : (this.held.push({
          message: iI,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(iI))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < ip.d || this.clock.now() - this.sentAt[0] >= rp
      }
      sendNow(II) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > ip.d && this.sentAt.shift(), this.send(II)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= ip.g) return;
        const II = this.held.map((II => {
          let {
            message: JI
          } = II;
          return JI.KE
        }));
        this.held.length = 0, console.warn(`Dropping ${II.length} game messages, the oldest held over ${ip.g} ms: ${JSON.stringify(II)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const II = this.isSuspended() ? 250 : this.sentAt[0] + rp - this.clock.now();
        this.cancelFlush = this.clock.after(II, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const II = this.held[0];
            this.held.shift(), this.sendNow(II.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Ep = iI(4448),
      gp = iI.n(Ep);
    const wp = [1, 1, 1];

    function Mp(II) {
      if (!II) return [...wp];
      try {
        const [JI, iI, pI] = gp()(II).rgb().array();
        return [JI / 255, iI / 255, pI / 255]
      } catch (JI) {
        return console.warn(`Invalid groundArrowPath colour "${II}":`, JI), [...wp]
      }
    }
    var xp = iI(38453),
      kp = iI(38443);
    const ep = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Pp = [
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
      Dp = Pp.map((II => {
        let [JI] = II;
        return JI
      })),
      Lp = Uint8Array.from(Pp, (II => {
        let [, JI] = II;
        return JI
      })),
      Xp = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Hp = 8,
      qp = [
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
    var hp = iI(12952),
      Zp = iI(38419),
      Kp = iI(1746),
      yp = iI(38449);
    const cp = "waterEnter",
      np = "waterDive",
      Cp = "waterSwim",
      Fp = "waterUnder",
      Np = "waterMove",
      Ap = "waterBubble",
      Vp = [Fp, Np],
      bp = [cp, np, Cp, Ap, ...Vp];
    var Wp = iI(38413),
      Gp = iI(976);
    class jp {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gp.b;
        this.sound = II, this.onError = JI, this.idle = iI, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = II => {
          this.cancelIdle = null;
          try {
            if (II.timeRemaining() >= 1) {
              let II = this.queue.shift();
              for (; void 0 !== II && !this.load(II);) II = this.queue.shift()
            }
          } catch (JI) {
            this.onError(JI)
          } finally {
            this.schedule()
          }
        }
      }
      preload(II) {
        const JI = [...II].sort(((II, JI) => II - JI));
        for (const iI of JI) this.asked.has(iI) || (this.asked.add(iI), this.queue.push(iI));
        this.schedule()
      }
      cancel() {
        var II;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(II) {
        const JI = this.sound(II, !1),
          iI = this.sound(II, !0),
          [pI, rI] = "unloaded" === JI.state() && "unloaded" !== iI.state() ? [iI, JI] : [JI, iI],
          mI = this.gen,
          EI = () => {
            try {
              mI === this.gen && "unloaded" === rI.state() && rI.load()
            } catch (II) {
              this.onError(II)
            }
          },
          gI = pI.state();
        return "unloaded" === gI ? (pI.once("load", EI), pI.load(), !0) : "unloaded" === rI.state() && ("loading" === gI ? (pI.once("load", EI), !1) : (rI.load(), !0))
      }
    }
    var op = iI(44385);

    function fp(II) {
      var JI;
      const iI = function(II) {
        let JI = 0,
          iI = Dp.length;
        for (; JI < iI;) {
          const pI = JI + iI >>> 1;
          Dp[pI] < II ? JI = pI + 1 : iI = pI
        }
        return JI
      }(II);
      if ("" === II || null === (JI = Dp[iI]) || void 0 === JI || !JI.startsWith(II)) return null;
      if (Dp[iI] === II) return [iI, 1];
      let pI = iI + 1;
      for (; pI < Dp.length && Dp[pI].startsWith(II);) pI++;
      return [iI, pI - iI]
    }

    function sp(II) {
      let [JI, iI] = II, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === iI ? JI : JI + Math.floor(pI() * iI)
    }

    function tp(II) {
      for (const JI of qp)
        if (JI[0] <= II && II < JI[0] + JI[1]) return JI;
      return null
    }

    function Sp(II) {
      const JI = [];
      for (const iI of II) {
        const II = fp(iI);
        if (null !== II)
          for (let iI = II[0]; iI < II[0] + II[1]; iI++) JI.push(iI)
      }
      return JI
    }

    function Tp(II) {
      const JI = [];
      for (let iI = 0; iI < Lp.length; iI++) Lp[iI] === II && JI.push(iI);
      return JI
    }
    const dp = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      ap = Vi.g.ue * Vi.g.playerEyeToHeightRatio,
      Op = [0, 0, -1, 0, 1, 0],
      Yp = ep.indexOf("note");

    function Rp(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }
    class Qp {
      constructor(II, JI, iI, pI, rI) {
        this.group = II, this.loudness = JI, this.startMs = iI, this.howl = pI, this.host = rI, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const II = this.host.alive(this.id);
        return II ? 1e3 * this.howl.duration(this.id) / II.rate : 0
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
    class Up {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pI = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = II, this.listener = JI, this.now = iI, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Wp.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: II => this.aliveVoice(II),
          started: II => this.started.has(II),
          drop: II => {
            var JI;
            null === (JI = this.live.get(II)) || void 0 === JI || JI.howl.stop(II), this.forget(II)
          }
        }, this.handlers = {
          playSound: (II, JI, iI, pI, rI, mI, EI, gI, wI) => {
            if (pI >= Dp.length) return;
            const MI = 0 !== (rI & DI.Wd.Loop);
            (0, Kp.r)("audio") && Dp[pI].startsWith("water") && (0, Kp.k)("audio", `water: play ${Dp[pI]} volume ${EI.toFixed(2)}${MI?" loop":""}${rI&DI.Wd.TwoD?"":" spatial (not the local player's)"}`), rI & DI.Wd.TwoD ? this.start(pI, !1, EI, mI, gI, MI, tp(pI)) : this.startSpatial(pI, EI, mI, gI, MI, II, JI, iI, wI, this.earDistSq(II, JI, iI), tp(pI))
          },
          soundPos: (II, JI, iI, pI) => {
            const rI = this.core.get(pI);
            var mI;
            void 0 !== rI && (null === (mI = this.live.get(rI)) || void 0 === mI || mI.howl.pos(iI, JI, II, rI))
          },
          soundSet: (II, JI, iI, pI) => {
            const rI = this.core.get(II),
              mI = void 0 === rI ? void 0 : this.live.get(rI);
            void 0 !== rI && mI && (this.setRel(rI, JI), mI.rate = iI, mI.howl.rate(iI, rI), mI.spatial && mI.howl.pannerAttr({
              refDistance: pI
            }, rI))
          },
          soundFade: (II, JI, iI, pI) => {
            const rI = this.core.get(II);
            void 0 !== rI && this.fade(rI, JI, iI, 0 !== (pI & DI.Sd.StopAfter))
          },
          soundStop: II => {
            const JI = this.core.get(II);
            var iI;
            void 0 !== JI && (null === (iI = this.live.get(JI)) || void 0 === iI || iI.howl.stop(JI), this.forget(JI))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new jp(((II, JI) => this.howl(II, JI)), (II => {
          this.errors++, console.error("Audio preload failed", II)
        }), pI)
      }
      preload(II) {
        this.loader.preload(II)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let II = 0; II < Dp.length; II++) {
          if (Zp.b.has(ep[Lp[II]])) continue;
          const JI = [];
          for (const iI of [!1, !0]) {
            const pI = lp(II, iI),
              rI = this.howls.get(pI);
            void 0 !== rI && "loading" !== rI.state() && JI.push({
              key: pI,
              howl: rI
            })
          }
          if (JI.some((II => {
              let {
                howl: JI
              } = II;
              return "loaded" === JI.state()
            })))
            for (const {
                key: II,
                howl: iI
              }
              of JI) this.howls.delete(II), "loaded" === iI.state() ? (0, hp.h)(iI) : iI.unload()
        }
      }
      onAudioEvent(II, JI, iI, pI) {
        if (II < DI.q.PlaySound || II > DI.q.SoundReset) return !1;
        try {
          return (0, DI.ee)(II, JI, iI, pI, this.handlers)
        } catch (rI) {
          return this.errors++, console.error("Audio event failed", rI), !0
        }
      }
      applyListener(II) {
        const JI = 0 !== DI.w.underwater(II, 0);
        JI !== this.underwater && (this.underwater = JI, this.listener.muffle(JI));
        const iI = 0 !== DI.w.waterNear(II, 0);
        if (iI !== this.waterNear && (this.waterNear = iI, iI)) try {
          for (const II of Sp(Vp)) {
            const JI = this.howl(II, !1);
            "unloaded" === JI.state() && JI.load()
          }
        } catch (mI) {
          this.errors++, console.error("Audio preload failed", mI)
        }
        const pI = this.nextPose;
        for (let EI = 0; EI < 3; EI++) pI[2 - EI] = DI.w.listener(II, 0, EI), pI[5 - EI] = DI.w.forward(II, 0, EI), pI[8 - EI] = DI.w.up(II, 0, EI);
        0 === pI[3] && 0 === pI[4] && 0 === pI[5] && pI.set(this.posed ? this.pose.subarray(3) : Op, 3);
        for (let EI = 0; EI < 9; EI++)
          if (!Number.isFinite(pI[EI])) return;
        const rI = this.pose;
        if (this.posed) {
          let II = !0;
          for (let JI = 0; JI < 9 && II; JI++) II = pI[JI] === rI[JI];
          if (II) return
        }
        this.listener.apply(pI) && (rI.set(pI), this.posed = !0)
      }
      playGame(II, JI, iI, pI, rI, mI, EI) {
        const gI = fp(II);
        if (null === gI) return op.b;
        const wI = sp(gI),
          MI = gI[1] > 1 ? gI : null;
        if (!iI) {
          const {
            howl: II,
            id: iI
          } = this.start(wI, !1, JI, 0, 1, EI, MI);
          return this.gameSound(II, iI, !1)
        }
        const uI = iI[0],
          xI = iI[1] + ap,
          kI = iI[2];
        if (!Number.isFinite(uI) || !Number.isFinite(xI) || !Number.isFinite(kI)) return op.b;
        let eI;
        if (pI) {
          const II = uI - pI[0],
            JI = xI - pI[1],
            iI = kI - pI[2];
          if (eI = II * II + JI * JI + iI * iI, eI > rI * rI) return op.b
        } else eI = this.earDistSq(uI, xI, kI);
        const PI = this.startSpatial(wI, JI, 0, 1, EI, uI, xI, kI, mI, eI, MI);
        return PI ? this.gameSound(PI.howl, PI.id, !0) : op.b
      }
      setMaster(II, JI) {
        this.level = Rp(II);
        const iI = JI ? this.level : 0;
        if (iI !== this.master) {
          this.master = iI;
          for (const [II, JI] of this.live) JI.fadeMs = 0, JI.gain = JI.rel * this.master, (0, hp.g)(JI.howl, JI.gain, II)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const JI of [...this.core.values()]) {
          var II;
          null === (II = this.live.get(JI)) || void 0 === II || II.howl.stop(JI)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [II, JI] of [...this.live]) JI.howl.stop(II), this.forget(II);
        this.core.clear()
      }
      gameSound(II, JI, iI) {
        const pI = {
          stop: () => (this.live.has(JI) && II.stop(JI), pI),
          fade: (II, iI, rI) => {
            var mI, EI;
            const gI = this.level > 0 ? iI / this.level : iI > 0 && null !== (mI = null === (EI = this.live.get(JI)) || void 0 === EI ? void 0 : EI.rel) && void 0 !== mI ? mI : 0;
            return this.fade(JI, gI, rI, !1), pI
          },
          rate: iI => {
            const rI = this.live.get(JI);
            return rI && (rI.rate = function(II) {
              return II > 0 && II < 1 / 0 ? II : 1
            }(iI), II.rate(rI.rate, JI)), pI
          },
          getVolume: () => {
            var II, iI;
            return (null !== (II = null === (iI = this.live.get(JI)) || void 0 === iI ? void 0 : iI.rel) && void 0 !== II ? II : 0) * this.level
          },
          getRelativeVolume: () => {
            var II, iI;
            return null !== (II = null === (iI = this.live.get(JI)) || void 0 === iI ? void 0 : iI.rel) && void 0 !== II ? II : 0
          },
          setRelativeVolume: II => (this.setRel(JI, II), pI),
          setPannerAttr: rI => {
            if (iI && this.live.has(JI)) {
              const iI = {
                ...dp,
                refDistance: vi.h
              };
              for (const [II, JI] of Object.entries(rI)) "number" !== typeof JI && "string" !== typeof JI || (iI[II] = JI);
              II.pannerAttr({
                coneOuterAngle: iI.coneOuterAngle
              }, JI), II.pannerAttr(iI, JI)
            }
            return pI
          },
          setPosition: rI => (iI && this.live.has(JI) && Number.isFinite(rI[0] + rI[1] + rI[2]) && II.pos(rI[2], rI[1], rI[0], JI), pI),
          setMuffle: iI => (this.live.has(JI) && this.listener.muffleSound(II, JI, iI), pI)
        };
        return pI
      }
      startSpatial(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
        const xI = this.howl(II, !0);
        let kI = null;
        if (!rI) {
          if (this.failed.has(xI)) return null;
          const iI = Lp[II] === Yp ? null : (0, Wp.l)(Dp[II]),
            pI = (0, Wp.h)(Rp(JI), Math.sqrt(MI), wI);
          if (kI = new Qp(iI, pI, this.now(), xI, this.voiceHost), !this.voices.admit(kI)) return null
        }
        this.loadOnFirstPlay(xI, uI, !0);
        const eI = function(II, JI, iI, pI, rI) {
          if ("loaded" !== II.state() || 0 !== II._queue.length || !Number.isFinite(JI + iI + pI)) return rI();
          II._pos = [pI, iI, JI];
          try {
            return rI()
          } finally {
            II._pos = null
          }
        }(xI, mI, EI, gI, (() => this.start(II, !0, JI, iI, pI, rI, uI)));
        return kI && (kI.id = eI.id, kI.direct = "loaded" === xI.state() && !xI._playLock), xI.pannerAttr({
          coneOuterAngle: 360
        }, eI.id), xI.pannerAttr({
          ...dp,
          refDistance: wI
        }, eI.id), xI.pos(gI, EI, mI, eI.id), !rI && this.posed && (0, yp.g)() && (0, yp.e)(ep[Lp[II]], Dp[II], mI - this.pose[2], gI - this.pose[0]), eI
      }
      aliveVoice(II) {
        const JI = this.live.get(II);
        if (!JI) return;
        const iI = JI.howl._soundById(II);
        if (iI && !iI._ended) return JI;
        this.forget(II)
      }
      earDistSq(II, JI, iI) {
        if (!this.posed) return 0;
        const pI = II - this.pose[2],
          rI = JI - this.pose[1],
          mI = iI - this.pose[0];
        return pI * pI + rI * rI + mI * mI
      }
      start(II, JI, iI, pI, rI, mI, EI) {
        const gI = Rp(iI),
          wI = this.howl(II, JI);
        this.loadOnFirstPlay(wI, EI, JI);
        const MI = wI.play(hp.c),
          uI = gI * this.master;
        return (0, hp.g)(wI, uI, MI), this.live.set(MI, {
          howl: wI,
          rel: gI,
          gain: uI,
          fadeFrom: uI,
          fadeAt: 0,
          fadeMs: 0,
          rate: rI,
          handle: pI,
          spatial: JI,
          stopTimer: void 0
        }), 0 !== pI && this.core.set(pI, MI), 1 !== rI && wI.rate(rI, MI), mI && wI.loop(!0, MI), {
          howl: wI,
          id: MI
        }
      }
      loadOnFirstPlay(II, JI, iI) {
        "unloaded" === II.state() && (II.load(), null !== JI && this.loadPick(JI, iI))
      }
      loadPick(II, JI) {
        let [iI, pI] = II;
        for (let mI = iI; mI < iI + pI; mI++) {
          var rI;
          const II = this.howl(mI, JI);
          "unloaded" === II.state() && "loading" !== (null === (rI = this.howls.get(lp(mI, !JI))) || void 0 === rI ? void 0 : rI.state()) && II.load()
        }
      }
      howl(II, JI) {
        const iI = lp(II, JI);
        let pI = this.howls.get(iI);
        if (!pI) {
          const rI = this.createHowl(Dp[II], JI);
          rI.on("end", (II => {
            rI.loop(II) || this.forget(II)
          })), rI.on("stop", (II => {
            this.forget(II)
          })), rI.on("play", (II => {
            this.live.has(II) && this.started.add(II)
          })), rI.on("loaderror", (II => {
            if ("loaded" !== rI.state()) {
              this.failed.add(rI);
              for (const [II, JI] of this.live) JI.howl === rI && this.forget(II)
            } else "number" === typeof II && this.forget(II)
          })), this.howls.set(iI, rI), pI = rI
        }
        return pI
      }
      setRel(II, JI) {
        const iI = this.live.get(II);
        iI && (vp(iI), iI.fadeMs = 0, iI.rel = Rp(JI), iI.gain = iI.rel * this.master, (0, hp.g)(iI.howl, iI.gain, II))
      }
      fade(II, JI, iI, pI) {
        const rI = this.live.get(II);
        if (!rI) return;
        vp(rI);
        const {
          howl: mI
        } = rI, EI = this.gainNow(rI);
        rI.rel = Rp(JI), rI.gain = rI.rel * this.master;
        const gI = iI > 0 ? Math.min(iI, 65535) : 0,
          wI = "loaded" !== mI.state() || mI._playLock,
          MI = 0 === gI || EI === rI.gain || wI && mI._queue.some((II => "fade" === II.event));
        rI.fadeMs = MI ? 0 : gI, MI ? (0, hp.g)(mI, rI.gain, II) : (rI.fadeFrom = EI, rI.fadeAt = this.now(), mI.fade(EI, rI.gain, gI, II)), pI && (MI ? mI.stop(II) : rI.stopTimer = setTimeout((() => {
          rI.stopTimer = void 0, mI.stop(II)
        }), gI))
      }
      gainNow(II) {
        if (II.fadeMs > 0) {
          const JI = (this.now() - II.fadeAt) / II.fadeMs;
          if (JI < 1) return II.fadeFrom + (II.gain - II.fadeFrom) * Math.max(0, JI);
          II.fadeMs = 0
        }
        return II.gain
      }
      forget(II) {
        this.started.delete(II);
        const JI = this.live.get(II);
        JI && (vp(JI), this.live.delete(II), 0 !== JI.handle && this.core.get(JI.handle) === II && this.core.delete(JI.handle))
      }
    }

    function lp(II, JI) {
      return 2 * II + (JI ? 1 : 0)
    }

    function vp(II) {
      void 0 !== II.stopTimer && (clearTimeout(II.stopTimer), II.stopTimer = void 0)
    }
    var zp = iI(44197);

    function Bp(II, JI) {
      return JI.set(II), JI
    }
    class Ir {
      constructor(II, JI, iI, pI) {
        this.key = II, this.model = JI, this.host = pI, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.nG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.De = !1, this.capacity = Math.max(1, Math.ceil(iI)), this.records = new Float32Array(this.capacity * Qi.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * DI.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(pI.cmd())
      }
      setOrigin(II, JI, iI) {
        this.origin[0] = II, this.origin[1] = JI, this.origin[2] = iI
      }
      markDirty(II) {
        !this.De && II >= 0 && II < this.capacity && II < DI.kc.Max && this.GV(II, II + 1)
      }
      commit(II) {
        if (this.De) return;
        (II = Math.min(Math.max(Math.floor(II), 0), this.capacity, DI.kc.Max)) > this.count && this.GV(this.count, II), this.count = II;
        const {
          origin: JI,
          sentOrigin: iI,
          dirtyList: pI
        } = this, rI = this.nG !== II, mI = iI[0] !== JI[0] || iI[1] !== JI[1] || iI[2] !== JI[2];
        if (0 === pI.length && !rI && !mI) return;
        const EI = this.host.cmd();
        if (!EI || !this.make(EI)) return;
        const gI = pI.length,
          {
            records: wI,
            tailView: MI
          } = this;
        for (let uI = 0; uI < gI; uI++) {
          const II = pI[uI],
            JI = II * Qi.c,
            iI = uI * DI.kc.Bytes,
            rI = 0 !== wI[JI + Qi.d] ? DI.kc.Hidden : 0;
          MI.setUint32(iI, (II | rI) >>> 0, !0), MI.setFloat32(iI + 4, wI[JI], !0), MI.setFloat32(iI + 8, wI[JI + 1], !0), MI.setFloat32(iI + 12, wI[JI + 2], !0)
        }
        if ((0, DI.Ie)(EI, 0, this.key, II, JI, gI, this.tailOf(gI))) {
          for (let II = 0; II < gI; II++) this.isDirty[pI[II]] = 0;
          pI.length = 0, this.nG = II, iI[0] = JI[0], iI[1] = JI[1], iI[2] = JI[2]
        }
      }
      grow(II) {
        (II = Math.ceil(II)) <= this.capacity || this.De || (this.records = Bp(this.records, new Float32Array(II * Qi.c)), this.isDirty = Bp(this.isDirty, new Uint8Array(II)), this.tail = new Uint8Array(II * DI.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = II)
      }
      dispose() {
        this.De || (this.De = !0, this.host.De(this, this.made ? this.key : null))
      }
      make(II) {
        if (!this.made && II) {
          const {
            item: JI,
            scale: iI,
            yaw: pI
          } = this.model;
          this.made = (0, DI.Ne)(II, 0, this.key, JI, iI, pI)
        }
        return this.made
      }
      tailOf(II) {
        const JI = II * DI.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === JI || (this.tailCut = this.tail.subarray(0, JI)), this.tailCut
      }
      GV(II, JI) {
        const {
          dirtyList: iI,
          isDirty: pI
        } = this;
        for (let rI = II; rI < JI; rI++) 0 === pI[rI] && (pI[rI] = 1, iI.push(rI))
      }
    }
    var Jr = iI(780),
      ir = iI(47015);
    const pr = new TextEncoder,
      rr = new Uint8Array(0),
      mr = [0, 0, 0];
    class Er {
      constructor(II, JI) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: II,
          serverId: JI,
          owes: II => {
            this.owing.add(II)
          },
          settled: (II, JI) => {
            this.owing.delete(II), JI && this.live.delete(II)
          }
        }
      }
      create(II, JI) {
        return iI = II, Jr.q.includes(iI) ? this.add({
          lifeform: xI.g.indexOf(II)
        }, JI) : null;
        var iI
      }
      createCosmetic(II, JI) {
        const iI = ir.COSMETIC_MODEL_KEYS.get(II);
        return void 0 === iI ? null : this.add({
          attachment: iI
        }, JI)
      }
      add(II, JI) {
        const iI = new gr(++this.keys, II, JI, this.host);
        return this.live.add(iI), iI
      }
      disposeAll() {
        for (const II of [...this.live]) II.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const II = this.host.cmd();
        for (const JI of this.owing)
          if (!JI.sync(II)) return
      }
    }
    class gr {
      constructor(II, JI, iI, pI) {
        this.key = II, this.source = JI, this.scale = iI, this.host = pI, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rr, this.perch = null, this.owed = 1, this.De = !1, this.sync()
      }
      setPose(II, JI) {
        this.De || (this.feet[0] = II[0], this.feet[1] = II[1], this.feet[2] = II[2], this.yaw = JI, this.owed |= 2, this.sync())
      }
      setVisible(II) {
        this.De || II === this.visible || (this.visible = II, this.owed |= 4, this.sync())
      }
      setClip(II) {
        this.De || II === this.clip || (this.clip = II, this.clipBytes = null === II ? rr : pr.encode(II), this.owed |= 16, this.sync())
      }
      setPerch(II) {
        this.De || (this.perch = II, this.owed |= 32, this.sync())
      }
      dispose() {
        this.De || (this.De = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(II) ? (this.host.settled(this, this.De), !0) : (this.host.owes(this), !1)
      }
      write(II) {
        if (!II) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, DI.Ue)(II, 0, this.key, this.source.lifeform, this.scale) : (0, DI.me)(II, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: JI,
          perch: iI
        } = this, pI = (2 & JI ? DI.Kc.Pose : 0) | (4 & JI ? DI.Kc.Visible : 0) | (16 & JI ? DI.Kc.Clip : 0) | (32 & JI ? DI.Kc.Perch : 0);
        if (0 !== pI) {
          var rI, mI;
          if (!(0, DI.Re)(II, 0, this.key, pI, this.visible ? 1 : 0, iI ? 1 : 0, this.feet, this.yaw, iI ? this.host.serverId(iI.xi) : 0, null !== (rI = null === iI || void 0 === iI ? void 0 : iI.offset) && void 0 !== rI ? rI : mr, null !== (mI = null === iI || void 0 === iI ? void 0 : iI.yaw) && void 0 !== mI ? mI : 0, 16 & JI ? this.clipBytes : rr)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, DI.Oe)(II, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var wr = iI(44501);

    function Mr(II, JI, iI, pI) {
      return (0, wr.b)(), (0, DI.Ef)(II, JI, iI, pI)
    }
    var ur = iI(44191),
      xr = iI(44530);
    const kr = [0, 0, 0],
      er = [0, 0, 0],
      Pr = [0, 0, 0],
      Dr = [0, 0, 0],
      Lr = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Xr = [0, 0, 0],
      Hr = [0, 0],
      qr = [1, 1, 1],
      hr = 1 / 3;
    const Zr = Ui.e;

    function Kr(II) {
      const JI = Ui.b[II],
        iI = JI && Ui.e[JI.mainMultiblock];
      return iI && {
        main: iI,
        x: JI.compX,
        y: JI.compY,
        z: JI.compZ
      }
    }

    function yr(II) {
      if (null === II || void 0 === II) return DI.Qc;
      const JI = +II;
      return Number.isInteger(JI) && JI >= -2147483648 && JI <= 2147483647 && String(JI) === String(II) ? JI : DI.Qc
    }

    function cr(II, JI, iI) {
      return (0, DI.If)(II, 0, JI, null !== iI && void 0 !== iI ? iI : Number.NaN)
    }
    class nr {
      constructor(II) {
        this.deps = II, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Er((() => this.deps.cmd()), yr), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Qi.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new mp((II => {
          const JI = this.deps.sendCmd();
          null !== JI && Mr(JI, 0, ur.c.GameCodeMessage, (0, Ki.f)((0, ur.x)(II)))
        }), (() => this.deps.connectionSuspended()), pp), this.poolHost = {
          cmd: () => this.deps.cmd(),
          De: (II, JI) => {
            this.livePools.delete(II), null !== JI && (this.owedFrees.push(JI), this.flushOwed())
          }
        }, this.api = II.api, this.live = II.live, this.chunks = II.chunks, this.items = II.items, this.tables = II.tables
      }
      isLocal(II) {
        return null !== II && void 0 !== II && +II === this.api.localId
      }
      assertLocal(II, JI) {
        if (!this.isLocal(II)) throw new Error(`Attempted to ${JI} for a player that is not the local player`)
      }
      wZ(II) {
        const JI = this.api.wZ(II);
        if (!JI) throw new Error(`Entity ${II} has no replicated position`);
        return JI
      }
      checkValid(II) {
        return !!this.deps.isSessionLive() && (null === II || void 0 === II || this.api.checkValid(II))
      }
      isAlive(II) {
        return !1 !== this.api.isAlive(II)
      }
      getItemStat(II, JI, iI) {
        return this.isLocal(II) || null !== II && "Player" === this.api.getEntityType(II) ? this.tables.getItemStat(JI, iI) : this.tables.getDefaultItemStat(JI, iI)
      }
      getClientOption(II, JI) {
        return this.assertLocal(II, "get a client option"), this.tables.getClientOption(JI)
      }
      openShop(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(II, "open shop"), gI.p.Mx("showShopFromServer", {
          toggle: JI,
          mE: iI
        }, !0)
      }
      sendMessage(II, JI, iI) {
        this.assertLocal(II, "send a message");
        const pI = "string" === typeof JI ? [{
          str: JI,
          style: iI
        }] : JI;
        gI.p.Mx("chat", {
          content: pI
        }, !0)
      }
      getEntityType(II) {
        return this.api.getEntityType(II)
      }
      getEntityName(II) {
        const JI = yr(II);
        return JI === DI.Qc ? void 0 : (0, zp.f)(this.api, JI)
      }
      hasEffect(II, JI) {
        const iI = yr(II);
        return iI !== DI.Qc && (0, zp.e)(this.api, iI, JI)
      }
      getMetaInfo(II) {
        return this.tables.getMetaInfo(II)
      }
      getPlayerDbId(II) {
        return this.assertLocal(II, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(II, JI, iI) {
        if (!this.chunks.dataCleared(II, JI, iI)) return (0, zp.b)(this.api, II, JI, iI)
      }
      hk(II, JI, iI, pI) {
        this.setBlockId(II, JI, iI, this.tables.getItemId(pI))
      }
      setOtherEntitySetting(II, JI, iI, pI) {
        if (!this.isLocal(II)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(DI.ad, iI)) throw new Error(`Unknown other-entity setting ${iI}`);
        const rI = DI.ad[iI],
          mI = yr(JI);
        if (mI === DI.Qc || !this.deps.beforeWrite()) return;
        const EI = (0, Ki.f)(pI);
        if (EI.length > 16384) throw new Error(`The other-entity setting ${iI}'s value is over 16384 bytes`);
        const gI = this.api.memoryView(Uint8Array, this.api.scratch(), EI.length, "set_other_entity_setting's value");
        gI && (gI.set(EI), this.api.queries.setOtherEntitySetting(mI, rI, EI.length))
      }
      getPositionView(II) {
        return this.live.position(+II)
      }
      readDrawnPosition(II, JI) {
        return this.api.readDrawnPosition(yr(II), JI)
      }
      getDrawnHeading(II) {
        const JI = this.drawnEntity(II);
        if (!JI) return null;
        if (1 === DI.kb.headingIsDrawn(JI, 0)) return DI.kb.heading(JI, 0);
        const iI = this.api.apiView;
        return this.isLocal(II) && 0 === (DI.v.playerFlags(iI, 0) & DI.Ad.FreeCam) ? DI.v.heading(iI, 0) : null
      }
      getDrawnEyeHeight(II) {
        const JI = this.drawnEntity(II),
          iI = JI ? DI.kb.eyeHeight(JI, 0) : 0;
        return iI > 0 ? iI : null
      }
      isArmourPartWorn(II, JI) {
        const iI = this.drawnEntity(II);
        return null !== iI && 0 !== (DI.kb.armourWorn(iI, 0) & 1 << xI.b.indexOf(JI))
      }
      drawnEntity(II) {
        const JI = yr(II);
        return JI === DI.Qc || this.api.queries.directorEntity(JI) < DI.kb.BYTES ? null : this.api.scratchData(DI.kb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(II) {
        const JI = yr(II);
        return JI !== DI.Qc && 1 === this.api.queries.entityDrawn(JI)
      }
      getPlayerIds() {
        return xr.e.ids()
      }
      getPlayerCosmetics(II) {
        var JI;
        return null !== (JI = (0, xr.i)(II)) && void 0 !== JI ? JI : null
      }
      getLocalPlayerMovement() {
        const II = DI.v.playerFlags(this.api.apiView, 0);
        return 0 === (II & DI.Ad.Replay) && this.api.readDrawnPosition(this.api.localId, Pr) ? {
          onGround: 0 !== (II & DI.Ad.OnGround),
          jumpHeld: 0 !== (II & DI.Ad.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, li.k)(this.deps.localPhysicsType())
      }
      eT(II) {
        return this.isLocal(II) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var II, JI;
        return "Gun" === (null === (II = this.aliveHeld()) || void 0 === II || null === (JI = II.typeObj) || void 0 === JI ? void 0 : JI.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var II, JI;
        const iI = (0, Ip.d)(zi.d.get("crosshairGameView"), zi.d.get("crosshairShownOverride"));
        if (null !== iI) return iI;
        const pI = null === (II = this.aliveHeld()) || void 0 === II ? void 0 : II.typeObj,
          rI = "Gun" === (null === pI || void 0 === pI ? void 0 : pI.type),
          mI = rI || !0 === (null === pI || void 0 === pI ? void 0 : pI.showsAimingUi),
          EI = 0 === (DI.v.playerFlags(this.api.apiView, 0) & DI.Ad.ZoomFirstPerson),
          gI = null !== (JI = this.tables.getClientOption("gunshotOrigin")) && void 0 !== JI ? JI : null;
        return (0, Ip.i)({
          gun: rI,
          aimable: mI
        }, EI, (0, Jp.c)(), gI)
      }
      setCrosshairShown(II) {
        zi.d.set({
          crosshairShownOverride: II
        })
      }
      getInventoryFreeSlotCount(II) {
        return this.isLocal(II) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(II) {
        return this.isLocal(II) ? this.items.selectedSlot : null
      }
      getItemSlot(II, JI) {
        return this.isLocal(II) ? this.items.slot(JI) : null
      }
      swapInventorySlots(II, JI) {
        return this.items.swap(II, JI)
      }
      isPlayerCrouching(II) {
        if (this.isLocal(II)) return 0 !== (DI.v.playerFlags(this.api.apiView, 0) & DI.Ad.Crouching);
        const JI = yr(II);
        return JI !== DI.Qc && 1 === this.api.queries.entityCrouching(JI)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (DI.v.playerFlags(this.api.apiView, 0) & DI.Ad.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.lT()
      }
      getActionRay() {
        const II = this.api.apiView;
        for (let JI = 0; JI < 3; JI++) Lr.origin[JI] = DI.v.UJI(II, 0, JI), Lr.direction[JI] = DI.v.actionDir(II, 0, JI);
        return Lr
      }
      canModifyBlockAt(II, JI, iI) {
        return 1 === this.api.queries.canModify(II, JI, iI)
      }
      isSolidToPlayerBlockId(II) {
        return this.tables.isSolidBlockId(II) && !this.chunks.isWalkThrough(II)
      }
      blockNameToBlockId(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(II, JI)
      }
      blockIdToBlockName(II) {
        return this.tables.nameOfId(II)
      }
      lJI(II, JI, iI, pI, rI) {
        return 1 === this.api.queries.terrainBlocked(pI, II, JI, iI, yr(null !== rI && void 0 !== rI ? rI : null))
      }
      getChunkVersion(II, JI, iI) {
        return this.chunks.version(II, JI, iI)
      }
      scanBlocks(II, JI, iI, pI, rI, mI, EI, gI) {
        return this.chunks.scan(II, JI, iI, pI, rI, mI, EI, gI)
      }
      readColumnTops(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        this.chunks.columnTops(II, JI, iI, pI, rI, mI, EI, gI, wI)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(II, JI, iI) {
        return this.chunks.isLoaded(II, JI, iI)
      }
      getBlockId(II, JI, iI) {
        return this.chunks.XE(II, JI, iI)
      }
      playSound(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(II)) return null;
        const EI = this.playSoundFrom(JI, iI, rI, mI);
        return 1 === pI ? EI : EI.rate(pI)
      }
      preloadSounds(II) {
        var JI, iI;
        null === (JI = (iI = this.deps).preloadSounds) || void 0 === JI || JI.call(iI, II)
      }
      prepareSoundMuffle(II) {
        (0, xp.f)(II)
      }
      setLavaMuffle(II) {
        (0, kp.h)(II)
      }
      playSoundFrom(II, JI, iI, pI) {
        var rI, mI;
        const EI = this.deps.playSound;
        if (!EI) return op.b;
        const gI = null === iI || void 0 === iI ? void 0 : iI.Up,
          wI = null !== (rI = null === iI || void 0 === iI ? void 0 : iI.maxHearDist) && void 0 !== rI ? rI : vi.e,
          MI = null !== (mI = null === iI || void 0 === iI ? void 0 : iI.refDistance) && void 0 !== mI ? mI : vi.h;
        let uI = null;
        if (Array.isArray(gI)) kr[0] = gI[0], kr[1] = gI[1], kr[2] = gI[2], uI = kr;
        else if (void 0 !== gI && null !== gI) {
          const II = yr(gI);
          if (!this.api.isLocal(II)) {
            if (!this.api.readPosition(II, kr)) return op.b;
            uI = kr
          }
        }
        return EI(II, JI, uI, uI && this.ear(), wI, MI, pI)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, er)) er[1] += ap;
        else {
          const II = this.api.apiView;
          if (0 === DI.v.viewProj(II, 0, 3) && 0 === DI.v.viewProj(II, 0, 7) && 0 === DI.v.viewProj(II, 0, 11)) return null;
          for (let JI = 0; JI < 3; JI++) er[JI] = DI.v.eye(II, 0, JI)
        }
        return Number.isFinite(er[0] + er[1] + er[2]) ? er : null
      }
      setBlockId(II, JI, iI, pI) {
        if (!Number.isInteger(pI) || pI < 0 || pI > 65535) throw new Error(`Invalid block id ${pI}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(II, JI, iI)) return;
        const rI = Math.floor(II),
          mI = Math.floor(JI),
          EI = Math.floor(iI),
          gI = this.predictedCells(rI, mI, EI, pI);
        if (1 === this.api.queries.hk(rI, mI, EI, pI)) {
          for (let II = 0; II < gI.length; II += 5) this.chunks.setOverlay(gI[II], gI[II + 1], gI[II + 2], gI[II + 3], 1 === gI[II + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(II) {
        return (0, Bi.h)(zi.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, II)
      }
      createParticles(II, JI) {
        return this.deps.particles.create(II, JI)
      }
      playParticleEffect(II) {
        this.deps.particles.playEffect(II)
      }
      burstParticlePreset(II, JI, iI) {
        this.deps.particles.burstPreset(II, JI, iI)
      }
      createGameMesh(II, JI, iI) {
        const pI = ++this.meshKeys,
          rI = this.deps.cmd();
        if (!rI) return pI;
        const {
          look: mI,
          colour: EI
        } = function(II) {
          switch (II.kind) {
            case void 0:
            case "flatEmissive":
              return II.onTop ? {
                look: DI.Tb.FlatOnTop,
                colour: [...II.rgb, II.alpha]
              } : II.opaque ? {
                look: DI.Tb.FlatOpaque,
                colour: [...II.rgb, 1]
              } : {
                look: DI.Tb.Flat,
                colour: [...II.rgb, II.alpha]
              };
            case "chevronPath":
              return {
                look: DI.Tb.Chevrons, colour: [...Mp(II.colour), II.alpha]
              };
            case "furnaceFire":
              return {
                look: DI.Tb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(JI), gI = Math.floor(II.positions.length / 3), wI = function(II, JI) {
          const iI = Math.floor(II.positions.length / 3),
            pI = II.indices.length,
            rI = iI * (JI ? 5 : 3),
            mI = new Uint8Array(4 * (rI + pI)),
            EI = new DataView(mI.buffer);
          for (let MI = 0; MI < 3 * iI; MI++) EI.setFloat32(4 * MI, II.positions[MI], !0);
          if (JI) {
            var gI;
            const JI = null !== (gI = II.uvs) && void 0 !== gI ? gI : [];
            for (let II = 0; II < 2 * iI; II++) {
              var wI;
              EI.setFloat32(4 * (3 * iI + II), null !== (wI = JI[II]) && void 0 !== wI ? wI : 0, !0)
            }
          }
          for (let MI = 0; MI < pI; MI++) EI.setUint32(4 * (rI + MI), II.indices[MI], !0);
          return mI
        }(II, (0, Qi.g)(JI));
        return (0, DI.Ae)(rI, 0, pI, mI, EI, iI, gI, II.indices.length, wI) && this.liveMeshes.add(pI), pI
      }
      setGameMesh(II, JI) {
        var iI;
        const pI = this.deps.cmd();
        if (!pI) return;
        let rI = 0;
        JI.anchor && (rI |= DI.Ub.Anchor, Xr[0] = JI.anchor[0], Xr[1] = JI.anchor[1], Xr[2] = JI.anchor[2]), void 0 !== JI.visible && (rI |= DI.Ub.Visible), JI.uvOffset && (rI |= DI.Ub.UvOffset, Hr[0] = JI.uvOffset[0], Hr[1] = JI.uvOffset[1]);
        const mI = null !== (iI = JI.visibility) && void 0 !== iI ? iI : 1;
        void 0 !== JI.visibility && (rI |= DI.Ub.Visibility), JI.scale && (rI |= DI.Ub.Scale, qr[0] = JI.scale[0], qr[1] = JI.scale[1], qr[2] = JI.scale[2]), 0 !== rI && (0, DI.Ee)(pI, 0, II, rI, JI.visible ? 1 : 0, Xr, Hr, mI, qr)
      }
      disposeGameMesh(II) {
        const JI = this.deps.cmd();
        JI && !(0, DI.De)(JI, 0, II) || this.liveMeshes.delete(II)
      }
      hasPackModel(II) {
        var JI, iI, pI;
        return null !== (JI = null === (iI = (pI = this.deps).hasPackModel) || void 0 === iI ? void 0 : iI.call(pI, II)) && void 0 !== JI && JI
      }
      disposeGameOutput() {
        const II = II => {
          try {
            II()
          } catch (JI) {
            console.error("Error freeing client game output", JI)
          }
        };
        for (const JI of [...this.liveMeshes]) II((() => {
          this.disposeGameMesh(JI)
        }));
        for (const JI of [...this.livePools]) II((() => {
          JI.dispose()
        }));
        II((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), II((() => {
          this.setGroundArrowStyle(null)
        })), II((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), II((() => {
          this.setCrosshairShown(null)
        })), II((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), II((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(II, JI) {
        const iI = this.tables.idOf(II.item);
        if (void 0 === iI) return null;
        const pI = new Ir(++this.poolKeys, {
          item: iI,
          scale: II.scale,
          yaw: II.yaw
        }, JI, this.poolHost);
        return this.livePools.add(pI), pI
      }
      createMobModel(II, JI) {
        return this.mobModels.create(II, JI)
      }
      createCosmeticModel(II, JI) {
        return this.mobModels.createCosmetic(II, JI)
      }
      setRouteChevrons(II) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !II || 0 === II.cells.length) return;
        const JI = `${II.colour} ${II.alpha}`;
        JI !== this.routeLook && (this.routeLook = JI, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(II) {
          const [JI, iI, pI] = II[0].pos, rI = [], mI = [], EI = [];
          return II.forEach(((II, gI) => {
            let {
              pos: wI,
              way: [MI, uI]
            } = II;
            const xI = wI[0] - JI + .5,
              kI = wI[1] - iI + .04,
              eI = wI[2] - pI + .5,
              [PI, DI] = [.35 * -uI, .35 * MI],
              [LI, XI] = [gI * hr, (gI + 1) * hr],
              HI = rI.length / 3;
            rI.push(xI - .5 * MI + PI, kI, eI - .5 * uI + DI), rI.push(xI - .5 * MI - PI, kI, eI - .5 * uI - DI), rI.push(xI + .5 * MI + PI, kI, eI + .5 * uI + DI), rI.push(xI + .5 * MI - PI, kI, eI + .5 * uI - DI), mI.push(0, LI, 1, LI, 0, XI, 1, XI), EI.push(HI, HI + 1, HI + 2, HI + 1, HI + 3, HI + 2)
          })), {
            positions: rI,
            uvs: mI,
            indices: EI
          }
        }(II.cells), {
          kind: "chevronPath",
          colour: II.colour,
          alpha: II.alpha
        }, II.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(II) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(II, 250) / 1e3 * 1.2 * hr) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(II) {
        this.pendingStyle = II, this.flushOwed()
      }
      setLavaLights(II, JI) {
        const iI = 4 * Math.max(0, Math.min(JI, Qi.f));
        for (let pI = 0; pI < this.pendingLava.length; pI++) this.pendingLava[pI] = pI < iI ? II[pI] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const II = this.owedFrees;
        if (0 === II.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const JI = this.deps.cmd();
        if (!JI) return II.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let iI = 0;
        for (; iI < II.length && (0, DI.Me)(JI, 0, II[iI]);) iI++;
        II.splice(0, iI);
        const pI = this.pendingStyle;
        if (void 0 !== pI) {
          (pI ? (0, DI.Jf)(JI, 0, pI.width, pI.alpha, 1, pI.endAtSolidFace ? 1 : 0) : (0, DI.Jf)(JI, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const rI = this.pendingFar;
        void 0 !== rI && (0, DI.Hf)(JI, 0, null !== rI && void 0 !== rI ? rI : 0, null === rI ? 1 : 0) && (this.pendingFar = void 0);
        const mI = this.pendingTurn;
        void 0 !== mI && (0, DI.he)(JI, 0, mI.direction, mI.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, DI.Mf)(JI, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(II, JI) {
        const iI = this.deps.cmd(),
          pI = yr(II);
        iI && pI !== DI.Qc && (0, DI.Uf)(iI, 0, pI, JI)
      }
      setFacingTolerance(II, JI) {
        const iI = this.deps.cmd(),
          pI = yr(II);
        iI && pI !== DI.Qc && cr(iI, pI, JI)
      }
      forEachEntity(II) {
        const {
          api: JI
        } = this;
        for (let iI = 0; iI < JI.idStr.length; iI++) {
          const pI = JI.idStr[iI];
          null === pI || KI(JI.kinds[iI]) || II(pI)
        }
      }
      getEntityInfo(II) {
        return this.deps.entityInfo.get(II)
      }
      isEntityInteractable(II) {
        const JI = yr(II);
        return JI !== DI.Qc && 1 === this.api.queries.entityInteractable(JI)
      }
      isLocalPlayer(II) {
        return this.isLocal(II)
      }
      getLineOwner(II) {
        var JI;
        const iI = null === (JI = this.deps.entityInfo.get(II)) || void 0 === JI ? void 0 : JI.meshOpts;
        if (!iI) return null;
        try {
          const {
            lineToEId: II
          } = JSON.parse(iI);
          return null !== II && void 0 !== II ? II : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const II = this.api.apiView;
        return Dr[0] = DI.v.eye(II, 0, 0), Dr[1] = DI.v.eye(II, 0, 1), Dr[2] = DI.v.eye(II, 0, 2), Dr
      }
      getCameraFar() {
        return DI.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(II) {
        null !== II && (this.farSet = !0), this.pendingFar = II, this.flushOwed()
      }
      turnCamera(II, JI) {
        this.writeTurn({
          direction: [II[0], II[1], II[2]],
          ms: JI
        })
      }
      writeTurn(II) {
        const JI = this.deps.cmd();
        this.pendingTurn = JI && !(0, DI.he)(JI, 0, II.direction, II.ms) ? II : void 0
      }
      clearPickupDelay(II) {
        const JI = this.deps.cmd(),
          iI = yr(II);
        JI && iI !== DI.Qc && (0, DI.je)(JI, 0, iI)
      }
      sendChat(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iI = this.deps.sendCmd();
        return null !== iI && Mr(iI, 0, ur.c.Chat, (0, Ki.f)((0, ur.o)({
          ME: II,
          uE: JI
        })))
      }
      sendMessageToServer(II, JI) {
        this.gameMessages.push(II, JI)
      }
      predictedCells(II, JI, iI, pI) {
        const rI = this.chunks,
          mI = [],
          EI = (II, JI, iI, pI, rI) => {
            mI.push(II, JI, iI, pI, this.tables.blockRootId(rI) === this.tables.blockRootId(pI) ? 0 : 1)
          },
          gI = rI.XE(II, JI, iI),
          wI = Kr(gI);
        if (wI) {
          const [pI, mI, MI] = [II - wI.x, JI - wI.y, iI - wI.z], uI = Zr[rI.XE(pI, mI, MI)], xI = null === uI || void 0 === uI ? void 0 : uI.positions.some((II => II.id === gI && II.x === wI.x && II.y === wI.y && II.z === wI.z));
          for (const II of (xI && uI ? uI : wI.main).positions) rI.XE(pI + II.x, mI + II.y, MI + II.z) === II.id && EI(pI + II.x, mI + II.y, MI + II.z, 0, II.id)
        }
        const MI = Kr(pI);
        if (MI)
          for (const xI of MI.main.positions) {
            const [pI, mI, gI] = [II + xI.x - MI.x, JI + xI.y - MI.y, iI + xI.z - MI.z];
            EI(pI, mI, gI, xI.id, rI.XE(pI, mI, gI))
          } else EI(II, JI, iI, pI, gI);
        const uI = this.tables;
        if ((0 !== uI.attachedTopOf(gI) || 0 !== uI.attachedTopOf(pI)) && rI.isLoaded(II, JI + 1, iI)) {
          let wI = rI.XE(II, JI + 1, iI);
          for (let pI = 0; pI < mI.length; pI += 5) mI[pI] === II && mI[pI + 1] === JI + 1 && mI[pI + 2] === iI && (wI = mI[pI + 3]);
          const MI = this.attachedTopWrite(gI, pI, wI);
          void 0 !== MI && EI(II, JI + 1, iI, MI, wI)
        }
        return mI
      }
      attachedTopWrite(II, JI, iI) {
        const pI = this.tables,
          rI = pI.attachedTopOf(II),
          mI = pI.attachedTopOf(JI),
          EI = 0 !== rI && 0 !== iI && pI.blockRootId(iI) === pI.blockRootId(rI);
        return 0 !== rI && 0 !== mI && pI.blockRootId(II) === pI.blockRootId(JI) ? EI && iI !== mI ? mI : void 0 : 0 === mI || !EI && 0 !== iI ? EI ? 0 : void 0 : mI
      }
    }
    const Cr = DI.gc + DI.jc * DI.nc.BYTES,
      Fr = 2147483647,
      Nr = new TextDecoder,
      Ar = new TextEncoder,
      Vr = Object.freeze({
        OE: 0,
        Du: null,
        amountAddedToSlot: 0
      }),
      br = new Proxy({}, {
        get: () => () => DI.Zc
      });

    function Wr(II) {
      return Number.isInteger(II) && II >= 0 && II <= 65535
    }

    function Gr(II) {
      return Number.isInteger(II) && II >= 0 && II <= 4294967295
    }
    class jr {
      constructor(II) {
        this.deps = II, this.LI = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(DI.jc), this.ids = new Uint16Array(DI.jc), this.amounts = new Uint16Array(DI.jc), this.attrRead = new Float64Array(DI.jc).fill(-1), this.stale = new Uint16Array(DI.jc), this.staleVersion = new Uint32Array(DI.jc), this.instances = new Uint32Array(DI.jc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(II) {
        var JI;
        return Number.isInteger(II) && II >= 0 && II < this.len && 0 !== this.ids[II] && null !== (JI = this.facades[II]) && void 0 !== JI ? JI : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const II = [];
        for (let JI = 0; JI < Math.min(DI.id, this.len); JI++) II.push(this.slot(JI));
        return II
      }
      freeSlots() {
        let II = 0;
        for (let JI = 0; JI < Math.min(DI.id - DI.h, this.len); JI++) 0 === this.ids[JI] && II++;
        return II
      }
      amountOf(II) {
        let JI = 0;
        for (let pI = 0; pI < Math.min(DI.id, this.len); pI++) {
          const rI = this.slot(pI);
          var iI;
          if ((null === rI || void 0 === rI ? void 0 : rI.name) === II) JI += null !== (iI = rI.amount) && void 0 !== iI ? iI : 1
        }
        return JI
      }
      instance(II) {
        var JI;
        return null !== (JI = this.instances[II]) && void 0 !== JI ? JI : 0
      }
      watch(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      touch() {
        this.version++
      }
      flush(II) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const iI of [...this.listeners]) try {
            iI()
          } catch (JI) {
            II(JI)
          }
        }
      }
      chestOpened(II, JI, iI) {
        this.LI[0] = II, this.LI[1] = JI, this.LI[2] = iI, this.version++
      }
      refresh() {
        const II = this.deps.api.apiView,
          JI = DI.v.inventoryViewPtr(II, 0),
          iI = DI.v.inventoryVersion(II, 0),
          pI = DI.v.selectedSlot(II, 0);
        pI !== this.selected && (this.selected = pI, this.version++);
        const rI = DI.v.slotIcon(II, 0);
        if (rI !== this.slotIconId && (this.slotIconId = rI, this.iconChanged = !0), JI === this.viewPtr && iI === this.viewVersion) return;
        this.viewPtr = JI, this.viewVersion = iI;
        const mI = this.deps.api.memoryData(JI, Cr, 4, "the inventory view"),
          EI = mI ? Math.min(mI.getUint32(0, !0), DI.jc) : 0;
        EI !== this.len && (this.len = EI, this.version++);
        let gI = 0;
        for (let wI = 0; wI < DI.jc; wI++) {
          const II = DI.gc + wI * DI.nc.BYTES,
            JI = null !== mI && wI < EI ? DI.nc.item(mI, II) : 0;
          if (0 === JI || null === mI) {
            0 !== this.ids[wI] && (this.ids[wI] = 0, this.attrRead[wI] = -1, this.instances[wI]++, this.version++);
            continue
          }
          const iI = DI.nc.amount(mI, II),
            pI = DI.nc.attrVersion(mI, II);
          JI === this.ids[wI] && iI === this.amounts[wI] || this.fill(wI, JI, iI), pI !== this.attrRead[wI] && (this.stale[gI] = wI, this.staleVersion[gI] = pI, gI++)
        }
        gI > 0 && this.fetchAttributes(gI)
      }
      fill(II, JI, iI) {
        const {
          tables: pI
        } = this.deps, rI = JI !== this.ids[II];
        let mI = this.facades[II];
        mI || (mI = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[II] = mI), rI && (mI.name = pI.nameOfId(JI), mI.typeObj = pI.itemType(JI), mI.attributes = {
          customAttributes: {}
        }, this.attrRead[II] = -1, this.instances[II]++), mI.amount = 0 === iI ? null : iI, this.ids[II] = JI, this.amounts[II] = iI, this.version++
      }
      fetchAttributes(II) {
        const {
          api: JI,
          onError: iI
        } = this.deps, pI = JI.memoryView(Uint16Array, JI.scratch(), II, "item_attributes_batch's slots");
        if (!pI) return void this.markRead(II);
        pI.set(this.stale.subarray(0, II));
        const rI = JI.queries.itemAttributesBatch(II),
          mI = 4294967295 === rI ? null : JI.memoryData(JI.scratch(), rI, 4, "item_attributes_batch's answer");
        if (!mI) return void this.markRead(II);
        const EI = new Uint8Array(mI.buffer, mI.byteOffset, rI);
        for (let wI = 0; wI + 8 <= rI;) {
          const II = mI.getUint16(wI, !0),
            JI = mI.getUint32(wI + 4, !0),
            pI = EI.subarray(wI + 8, wI + 8 + JI);
          wI += 8 + (0, eI.De)(JI);
          const rI = this.facades[II];
          if (rI && 0 !== this.ids[II] && 0 !== JI) {
            try {
              rI.attributes = JSON.parse(Nr.decode(pI))
            } catch (gI) {
              iI(gI)
            }
            this.version++
          }
        }
        this.markRead(II)
      }
      markRead(II) {
        for (let JI = 0; JI < II; JI++) this.attrRead[this.stale[JI]] = this.staleVersion[JI]
      }
      swap(II, JI) {
        return Wr(II) && Wr(JI) && this.settle(this.queries().invSwap(II, JI))
      }
      move(II, JI, iI) {
        return Wr(II) && Wr(JI) && Gr(iI) && this.settle(this.queries().invMove(II, JI, iI))
      }
      quickMove(II, JI, iI, pI) {
        var rI, mI;
        if (!Wr(II) || !Wr(JI) || !Wr(iI) || null !== pI && !Gr(pI)) return null;
        const EI = this.queries().invQuickMove(II, JI, iI, null === pI ? -1 : Math.min(pI, Fr)),
          gI = EI === DI.Zc ? DI.Hb : null !== (rI = null === (mI = this.extras()) || void 0 === mI ? void 0 : mI[1]) && void 0 !== rI ? rI : DI.Hb;
        return this.settle(EI), gI === DI.Hb ? null : gI
      }
      remove(II, JI, iI) {
        return Wr(II) && Gr(JI) && this.settle(this.queries().invRemove(II, JI, iI ? 1 : 0))
      }
      selectSlot(II) {
        return Wr(II) && this.settle(this.queries().selectSlot(II))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(II, JI, iI) {
        if (!Wr(II) || !Number.isInteger(JI)) return !1;
        const [pI, rI, mI] = iI;
        return this.settle(this.queries().invEnchant(II, JI, Math.floor(pI), Math.floor(rI), Math.floor(mI)))
      }
      craft(II, JI, iI) {
        let pI;
        try {
          pI = this.deps.tables.getItemId(II)
        } catch {
          return Vr
        }
        if (!Wr(JI) || null !== iI && (Number.isNaN(iI) || iI < 0)) return Vr;
        const rI = null === iI || iI > Fr ? -1 : Math.floor(iI),
          mI = this.queries().craft(pI, JI, rI);
        let EI = Vr;
        const gI = mI === DI.Zc ? null : this.extras();
        if (gI) {
          const [II, JI, iI] = gI;
          EI = {
            OE: II,
            Du: JI === DI.Hb ? null : JI,
            amountAddedToSlot: iI
          }
        }
        return this.settle(mI), EI
      }
      salvage(II, JI, iI) {
        let pI;
        try {
          pI = this.deps.tables.getItemId(JI)
        } catch {
          return !1
        }
        return Wr(II) && Number.isInteger(iI) && this.settle(this.queries().salvage(II, pI, Math.max(Math.min(iI, Fr), -Fr)))
      }
      craftingView(II, JI, iI) {
        var pI;
        if (this.stopped) return null;
        const {
          api: rI,
          onError: mI
        } = this.deps, EI = II ? Ar.encode(II) : null;
        if (null !== EI) {
          if (EI.length > 1024) return mI(new Error(`The crafting station ${II}'s name is over 1024 bytes`)), null;
          const JI = rI.memoryView(Uint8Array, rI.scratch(), EI.length, "crafting_view's station");
          if (!JI) return null;
          JI.set(EI)
        }
        const gI = Wr(JI) && Wr(iI),
          wI = rI.queries.craftingView(null !== (pI = null === EI || void 0 === EI ? void 0 : EI.length) && void 0 !== pI ? pI : 0, gI ? JI : 0, gI ? iI : 0);
        return wI < DI.eb.BYTES ? (rI.reportCorruption(`crafting_view's answer of ${wI} bytes`), null) : rI.memoryData(rI.scratch(), wI, 1, "crafting_view's answer")
      }
      queries() {
        var II, JI;
        return !1 === (null === (II = (JI = this.deps).beforeOp) || void 0 === II ? void 0 : II.call(JI)) ? (this.stopped = !0, br) : this.deps.api.queries
      }
      extras() {
        const {
          api: II
        } = this.deps;
        return II.memoryView(Uint32Array, II.scratch(), 3, "a sync query's extra words")
      }
      settle(II) {
        if (II === DI.Xc)(0, wr.b)();
        else if (II !== DI.Zc) {
          const JI = this.deps.cmd();
          JI && function(II, JI, iI) {
            return (0, wr.b)(), (0, DI.ag)(II, JI, iI)
          }(JI, 0, II) || this.deps.onError(new Error(`Sync op ${II}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), II !== DI.Zc
      }
    }
    const or = 1 / .6,
      fr = [0, 1, 0],
      sr = [0, 0, 0],
      tr = new Uint8Array(0),
      Sr = 1.2 * Vi.g.Me,
      Tr = new TextEncoder,
      dr = [0, 0, 0],
      ar = [0, 0, 0],
      Or = new Map;

    function Yr(II) {
      let JI = Or.get(II);
      return JI || (Or.size >= 64 && Or.clear(), JI = Tr.encode(`{"emitRate":${II}}`), Or.set(II, JI)), JI
    }

    function Rr(II) {
      return Number.isFinite(II) && II > 0 ? II : 0
    }

    function Qr(II, JI) {
      for (let iI = 0; iI < 3; iI++) {
        const pI = Math.abs(JI[iI]);
        dr[iI] = II[iI] - pI, ar[iI] = 2 * pI
      }
      return Number.isFinite(dr[0] + dr[1] + dr[2] + ar[0] + ar[1] + ar[2])
    }

    function Ur(II, JI) {
      return "pos1" === II || "pos2" === II ? void 0 : JI
    }

    function lr(II, JI, iI) {
      return II.length > DI.yd.MaxOpts ? (iI(new Error(`${JI}'s particle opts are over ${DI.yd.MaxOpts} bytes of JSON`)), null) : II
    }
    const vr = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class zr {
      constructor(II) {
        this.deps = II, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(II, JI) {
        var iI;
        const pI = this.sink(),
          rI = null !== (iI = JI.half) && void 0 !== iI ? iI : sr;
        if (!pI || this.live >= DI.yd.MaxLiveKeys || this.nextKey > DI.yd.MaxKey || !Qr(JI.pos, rI)) return vr;
        const mI = this.nextKey,
          EI = lr(function(II) {
            var JI, iI, pI;
            const rI = JSON.stringify({
              texture: "string" === typeof II.texture ? II.texture : "smokePuff",
              capacity: II.capacity,
              minLifeTime: II.minLifeTime,
              maxLifeTime: II.maxLifeTime,
              minSize: II.minSize,
              maxSize: II.maxSize,
              minEmitPower: II.minEmitPower,
              maxEmitPower: II.maxEmitPower,
              emitRate: Rr(II.emitRate),
              gravity: null !== (JI = II.gravity) && void 0 !== JI ? JI : sr,
              dir1: null !== (iI = II.dir1) && void 0 !== iI ? iI : fr,
              dir2: null !== (pI = II.dir2) && void 0 !== pI ? pI : fr,
              colorGradients: II.colorGradients,
              blendMode: II.blendMode
            });
            return Tr.encode(rI)
          }(II), "createParticles", this.deps.onError),
          gI = II.isLocal ? DI.yd.Local : 0;
        return EI && (0, DI.bf)(pI, 0, mI, 0, DI.yd.PresetNone, gI, dr, ar, EI) ? (this.nextKey++, this.live++, this.started = !0, new Br(this, this.session, mI, II, rI)) : vr
      }
      playEffect(II) {
        const JI = this.sink(),
          {
            pos1: iI,
            pos2: pI
          } = II;
        if (!JI || !iI || !pI) return;
        for (let mI = 0; mI < 3; mI++) dr[mI] = Math.min(iI[mI], pI[mI]), ar[mI] = Math.abs(pI[mI] - iI[mI]);
        if (!Number.isFinite(dr[0] + dr[1] + dr[2] + ar[0] + ar[1] + ar[2])) return;
        const rI = lr(Tr.encode(JSON.stringify(II, Ur)), "playParticleEffect", this.deps.onError);
        rI && (0, DI.Ye)(JI, 0, 0, DI.yd.PresetNone, DI.yd.HasBox, 0, dr, ar, rI)
      }
      burstPreset(II, JI, iI) {
        const pI = this.sink(),
          rI = Math.min(Math.floor(iI), DI.yd.MaxBurst);
        if (!pI || !Object.hasOwn(DI.Xb, II) || !(rI > 0)) return;
        const mI = Sr;
        for (let EI = 0; EI < 3; EI++) dr[EI] = JI[EI] - mI / 2, ar[EI] = mI;
        Number.isFinite(dr[0] + dr[1] + dr[2]) && (0, DI.Ye)(pI, 0, 0, DI.Xb[II], DI.yd.HasBox, rI, dr, ar, tr)
      }
      sessionEnded() {
        this.session++;
        const II = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !II || (0, DI.ef)(II, 0)
      }
      isSession(II) {
        return II === this.session
      }
      sinkFor(II) {
        return this.isSession(II) ? this.deps.cmd() : null
      }
      stop(II, JI) {
        const iI = this.sinkFor(II);
        iI && (0, DI.ff)(iI, 0, JI) && this.live--
      }
    }
    class Br {
      constructor(II, JI, iI, pI, rI) {
        this.owner = II, this.session = JI, this.key = iI, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(rI[0]), Math.abs(rI[1]), Math.abs(rI[2])], this.rate = Rr(pI.emitRate), this.emitted = this.rate > 0;
        const mI = pI.maxLifeTime * or * 1e3 + 250;
        this.stopDelayMs = mI >= 0 ? Math.min(mI, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(II, JI) {
        const iI = this.sink();
        if (iI) {
          if (JI)
            for (let II = 0; II < 3; II++) this.half[II] = Math.abs(JI[II]);
          Qr(II, this.half) && (0, DI.hf)(iI, 0, this.key, DI.yd.HasBox, dr, ar, tr)
        }
      }
      setEmitRate(II) {
        const JI = this.sink(),
          iI = Rr(II);
        JI && iI !== this.rate && (0, DI.hf)(JI, 0, this.key, 0, sr, sr, Yr(iI)) && (this.rate = iI, this.emitted ||= iI > 0)
      }
      emit(II) {
        const JI = this.sink(),
          iI = Math.min(Math.floor(II), DI.yd.MaxBurst);
        JI && iI > 0 && (0, DI.Ye)(JI, 0, this.key, DI.yd.PresetNone, 0, iI, sr, sr, tr) && (this.emitted = !0)
      }
      emitPoints(II, JI, iI) {
        const pI = this.sink(),
          rI = Math.min(Math.floor(iI), DI.yd.MaxPoints, Math.floor(JI.length / 4));
        if (!pI || !(rI > 0) || !Number.isFinite(II[0] + II[1] + II[2])) return;
        const mI = new Uint8Array(JI.buffer, JI.byteOffset, rI * DI.yd.PointBytes);
        (0, DI.$e)(pI, 0, this.key, rI, II, mI) && (this.emitted = !0)
      }
      setDirections(II, JI) {
        const iI = this.sink();
        if (!iI || !Number.isFinite(II[0] + II[1] + II[2] + JI[0] + JI[1] + JI[2])) return;
        const pI = Tr.encode(JSON.stringify({
          dir1: [II[0], II[1], II[2]],
          dir2: [JI[0], JI[1], JI[2]]
        }));
        (0, DI.hf)(iI, 0, this.key, 0, sr, sr, pI)
      }
      stop() {
        const II = this.sink();
        this.stopped = !0, II && (this.emitted ? (this.rate > 0 && (0, DI.hf)(II, 0, this.key, 0, sr, sr, Yr(0)), setTimeout((() => {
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
    const Im = Jr.u,
      Jm = new TextDecoder;

    function im(II, JI) {
      const {
        serverIds: iI,
        kinds: pI
      } = II;
      let rI = 0;
      for (let mI = 0; mI < iI.length; mI++) {
        const II = iI[mI];
        if (II !== DI.Qc && !KI(pI[mI])) {
          if (rI === JI.length) {
            const II = new Int32Array(Math.max(64, 2 * rI));
            II.set(JI), JI = II
          }
          JI[rI++] = II
        }
      }
      return {
        ids: JI,
        count: rI
      }
    }

    function pm(II, JI) {
      return II.length >= JI ? II : new Int32Array(Math.max(JI, 2 * II.length))
    }

    function rm(II, JI, iI, pI) {
      for (let rI = 0; rI < iI; rI += 4096) {
        const mI = Math.min(4096, iI - rI),
          EI = II.memoryView(Int32Array, II.scratch(), mI, "entity_info_batch's ids");
        if (!EI) return !1;
        EI.set(JI.subarray(rI, rI + mI));
        const gI = II.queries.entityInfoBatch(mI),
          wI = 4294967295 === gI ? null : II.memoryData(II.scratch(), gI, 4, "entity_info_batch's records");
        if (!wI) return !1;
        for (let II = 0; II + DI.Nb.BYTES <= gI;) {
          const JI = DI.Nb.len(wI, II);
          pI(DI.Nb.serverId(wI, II), mm(wI, II, JI)), II += DI.Nb.BYTES + (0, eI.De)(JI)
        }
      }
      return !0
    }

    function mm(II, JI, iI) {
      var pI, rI, mI;
      const EI = DI.Nb.kind(II, JI),
        gI = 0 === EI ? null : yI(EI);
      if (null === gI) return null;
      const wI = DI.Nb.variation(II, JI),
        MI = DI.Nb.pose(II, JI),
        uI = DI.Nb.meta(II, JI),
        xI = DI.Nb.mesh(II, JI),
        kI = 0 !== (DI.Nb.flags(II, JI) & DI.Mb.HasOpts),
        eI = Im[gI];
      return Object.freeze({
        type: gI,
        variation: wI === DI.Tc ? void 0 : null !== (pI = null !== (rI = null === eI || void 0 === eI ? void 0 : eI[wI]) && void 0 !== rI ? rI : null === eI || void 0 === eI ? void 0 : eI[0]) && void 0 !== pI ? pI : "default",
        pose: MI === DI.ec ? void 0 : null !== (mI = DI.Ab[MI]) && void 0 !== mI ? mI : DI.Ab[0],
        metaInfo: uI === DI.ec ? void 0 : DI.Hc[uI],
        meshKind: xI === DI.ec ? void 0 : DI.Ec[xI],
        meshOpts: kI ? Jm.decode(new Uint8Array(II.buffer, II.byteOffset + JI + DI.Nb.BYTES, iI)) : void 0
      })
    }
    const Em = 1,
      gm = 2;
    class wm {
      constructor(II) {
        this.deps = II, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(II, JI) {
        this.wanted = JI ? this.wanted | II : this.wanted & ~II;
        const iI = 0 !== this.wanted;
        if (iI === this.held) return;
        const pI = this.deps.cmd();
        null !== pI ? (0, DI.dg)(pI, 0, iI ? 1 : 0) ? (this.held = iI, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Mm {
      constructor(II) {
        this.deps = II, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(II) {
        var JI;
        return this.complete || this.fill(), null !== (JI = this.entries.get("string" === typeof II ? II : String(II))) && void 0 !== JI ? JI : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(II) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const II = new Int32Array(2 * this.pending.length);
            II.set(this.pending), this.pending = II
          }
          this.pending[this.pendingCount++] = II
        }
      }
      removed(II) {
        this.entries.size > 0 && this.entries.delete(String(II))
      }
      refresh() {
        const II = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (II > 0 && this.complete) {
          const {
            api: JI
          } = this.deps;
          let iI = 0;
          const pI = this.ids = pm(this.ids, II);
          for (let rI = 0; rI < II; rI++) {
            const II = this.pending[rI],
              mI = JI.indexById.get(II);
            void 0 === mI || KI(JI.kinds[mI]) ? this.entries.delete(String(II)) : pI[iI++] = II
          }
          iI > 0 && !this.batch(pI, iI) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Em, !1)
      }
      fill() {
        const {
          api: II
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: II
          } = this.deps, JI = II.on;
          II.want(Em, !0), !JI && II.on && (this.refill = this.midFrame)
        }
        const {
          ids: JI,
          count: iI
        } = im(II, this.ids);
        this.ids = JI, iI > 0 && !this.batch(JI, iI) && (this.refill = !0)
      }
      batch(II, JI) {
        return rm(this.deps.api, II, JI, ((II, JI) => {
          null === JI ? this.entries.delete(String(II)) : this.entries.set(String(II), JI)
        }))
      }
    }
    var um = iI(7864);

    function xm(II) {
      if ("message" !== II.type || II.ME !== um.lc.NewClientOptions || II.payloadKind !== eI.qc.Msgpack) return null;
      const JI = (0, Ki.c)(II.payload);
      if (null === JI || "object" !== typeof JI || Array.isArray(JI)) throw new Error("NewClientOptions whose body isn't an object of options");
      return JI
    }
    var km = iI(813),
      em = iI(42500);

    function Pm(II, JI, iI, rI, mI, EI, wI) {
      var MI, uI, xI;
      switch (II) {
        case DI.Xd.ToggleMenu: {
          const II = DI.K[JI];
          pI.b.toggleDialog("inventory", null !== II && void 0 !== II ? II : null);
          break
        }
        case DI.Xd.EditBoard:
          gI.p.Mx("EditBoard", {
            pos: 0 === JI ? null : iI
          });
          break;
        case DI.Xd.EditCodeBlock:
        case DI.Xd.ViewCodeBlock:
          gI.p.Mx("EditCodeBlock", {
            pos: iI,
            canChangePos: II === DI.Xd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case DI.Xd.EditCustomLobbyBlock:
          gI.p.Mx("EditCustomLobbyBlock", {
            pos: iI
          });
          break;
        case DI.Xd.OpenIronChest:
          gI.p.Mx("OpenIronChest", {
            pos: iI
          });
          break;
        case DI.Xd.EditNameTag:
          gI.p.Mx("EditNameTag", null !== (MI = null === (uI = mI.held()) || void 0 === uI || null === (xI = uI.attributes.customAttributes) || void 0 === xI ? void 0 : xI.text) && void 0 !== MI ? MI : "");
          break;
        case DI.Xd.EditBook: {
          var kI, eI, LI;
          const II = null === (kI = mI.held()) || void 0 === kI ? void 0 : kI.attributes;
          gI.p.Mx("EditBook", {
            pages: (0, km.Y)(null === II || void 0 === II || null === (eI = II.customAttributes) || void 0 === eI ? void 0 : eI.pages),
            title: null !== (LI = null === II || void 0 === II ? void 0 : II.customDisplayName) && void 0 !== LI ? LI : "Title",
            isPublished: !(null === II || void 0 === II || !II.customDescription)
          });
          break
        }
        case DI.Xd.CantChangeBlock:
          ! function(II, JI) {
            const iI = JI.getClientOption("cantChangeError"),
              pI = JI.getClientOption(II ? "cantBuildError" : "cantBreakError"),
              rI = II ? iI : pI;
            (JI.getClientOption("canChange") || rI || "You cannot modify this block" !== iI) && gI.p.Mx("showBottomMessage", {
              message: pI || iI,
              type: "Error"
            })
          }(1 === JI, EI);
          break;
        case DI.Xd.MiddleBarStart:
          gI.p.Mx("middleScreenBarInitiate", {
            duration: rI,
            Zp: 1 === iI[0],
            horizBarRemOffset: JI
          });
          break;
        case DI.Xd.MiddleBarStop:
          gI.p.Mx("middleScreenBarRemove");
          break;
        case DI.Xd.Hitmarker:
          gI.p.Mx("localGunHitmarker", {
            Er: 1 === JI
          });
          break;
        case DI.Xd.ShotsLeft:
          gI.p.Mx("localPlayerNewShotsLeft", rI);
          break;
        case DI.Xd.AimingOverlay:
          gI.p.Mx("aimingOverlay", 3 === (3 & JI) ? "sniper" : "none");
          break;
        case DI.Xd.BottomMessage:
          gI.p.Mx("showBottomMessage", JSON.parse(wI()));
          break;
        case DI.Xd.Crosshair:
          mI.inaccuracy = (0, yi.c)(rI), (0, em.e)().crosshairAccuracy(mI.inaccuracy);
          break;
        case DI.Xd.ChargeStage:
          break;
        case DI.Xd.EmoteWheelClose:
          gI.p.Mx("requestEmoteWheelClose");
          break;
        case DI.Xd.BlockMined:
          gI.p.Mx("localBlockMined");
          break;
        default:
          throw new PI.d(`UiEvent of no kind: what ${II}`)
      }
    }
    var Dm = iI(45930),
      Lm = iI(39057),
      Xm = iI(2717),
      Hm = iI(42566),
      qm = iI(39084),
      hm = iI(7844);
    const Zm = 10,
      Km = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      ym = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      cm = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function nm(II, JI) {
      let iI, pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const mI = () => (iI = (0, Xm.k)(iI, JI()), iI);
      return {
        current: mI,
        watch(JI) {
          const iI = () => {
              JI(mI())
            },
            EI = [II.watch(iI)];
          return null !== pI && EI.push((0, Xm.m)((II => {
            II.some(pI) && iI()
          }))), null !== rI && EI.push(rI(iI)), () => {
            for (const II of EI) II()
          }
        }
      }
    }

    function Cm(II) {
      return II && {
        name: II.name,
        amount: II.amount,
        attributes: II.attributes
      }
    }
    const Fm = new WeakMap;

    function Nm(II) {
      let JI = Fm.get(II);
      return void 0 === JI && (JI = (0, qm.creativeItemIds)().map((JI => ({
        name: II.nameOfId(JI),
        amount: II.isStackableId(JI) ? 1 : null,
        attributes: (0, Dm.b)("Gun" === (0, qm.itemTypeOf)(JI) ? {
          type: "Gun",
          clipSize: (0, qm.clipSizeOf)(JI)
        } : void 0)
      }))), Fm.set(II, JI)), JI
    }

    function Am(II, JI, iI, pI) {
      const rI = JI => (II.flush(pI), JI),
        mI = iI => {
          var pI, rI, mI, EI, gI, wI, MI;
          const uI = II.slot(iI);
          if (!uI) return null;
          const {
            rootName: xI,
            metaStr: kI
          } = JI.getMetaInfo(uI.name);
          return {
            name: uI.name,
            amount: uI.amount,
            attributes: uI.attributes,
            instance: II.instance(iI),
            displayName: null !== (pI = uI.attributes.customDisplayName) && void 0 !== pI ? pI : JI.getDisplayName(xI),
            requiresAmmo: "RequiresAmmo" === kI,
            clipSize: null !== (rI = null !== (mI = null === (EI = uI.attributes.customAttributes) || void 0 === EI || null === (gI = EI.gunStats) || void 0 === gI ? void 0 : gI.clipSize) && void 0 !== mI ? mI : null === (wI = JI.getGunStats(xI)) || void 0 === wI ? void 0 : wI.clipSize) && void 0 !== rI ? rI : null === (MI = uI.typeObj) || void 0 === MI ? void 0 : MI.clipSize
          }
        },
        EI = function(II, JI) {
          let iI = null,
            pI = {
              focus: null,
              recipes: [],
              detail: null
            },
            rI = -1;
          const mI = new Set;
          return {
            read() {
              var mI, EI;
              if (null === iI) return null !== pI.focus && (pI = {
                ...pI,
                focus: null
              }), pI;
              if (pI.focus === iI && rI === II.changes) return pI;
              if (rI = II.changes, 0 === II.length) return pI = {
                focus: iI,
                recipes: [],
                detail: null
              }, pI;
              let gI = 0;
              if (null !== iI.recipe) try {
                gI = JI.getItemId(iI.recipe.name)
              } catch {}
              const wI = II.craftingView(iI.station, gI, null !== (mI = null === (EI = iI.recipe) || void 0 === EI ? void 0 : EI.aE) && void 0 !== mI ? mI : 0);
              return pI = null === wI ? {
                focus: iI,
                recipes: [],
                detail: null
              } : function(II, JI, iI) {
                let pI = DI.eb.BYTES;
                const rI = [];
                for (let uI = DI.eb.recipes(II, 0); uI > 0; uI--) {
                  const iI = DI.$.flags(II, pI),
                    mI = {
                      name: JI.nameOfId(DI.$.item(II, pI)),
                      aE: DI.$.recipe(II, pI),
                      requires: [],
                      produces: DI.$.produces(II, pI),
                      haveIngredients: 0 !== (iI & DI.Y.HaveIngredients),
                      listed: 0 !== (iI & DI.Y.Listed)
                    };
                  let EI = DI.$.requires(II, pI);
                  for (pI += DI.$.BYTES; EI > 0; EI--) {
                    const iI = DI.ab.items(II, pI);
                    mI.requires.push({
                      items: Wm(II, pI + DI.ab.BYTES, iI, JI),
                      amt: DI.ab.amount(II, pI)
                    }), pI += DI.ab.BYTES + 2 * iI
                  }
                  rI.push(mI)
                }
                const mI = DI.eb.flags(II, 0);
                if (null === iI.recipe || 0 === (mI & DI.cb.Detail)) return {
                  focus: iI,
                  recipes: rI,
                  detail: null
                };
                const EI = {},
                  gI = {};
                for (let uI = DI.eb.ingredients(II, 0); uI > 0; uI--) {
                  const iI = DI.W.item(II, pI),
                    rI = DI.W.from(II, pI),
                    mI = DI.W.amount(II, pI);
                  pI += DI.W.BYTES;
                  const wI = rI === DI.J ? null : Wm(II, pI, rI, JI);
                  if (null !== wI && (pI += 2 * rI), 0 === iI) continue;
                  const MI = JI.nameOfId(iI);
                  EI[MI] = mI, null !== wI && (gI[MI] = wI)
                }
                const {
                  name: wI,
                  aE: MI
                } = iI.recipe;
                return {
                  focus: iI,
                  recipes: rI,
                  detail: {
                    name: wI,
                    aE: MI,
                    craftAllTimes: DI.eb.craftAllTimes(II, 0),
                    roomForOne: 0 !== (mI & DI.cb.RoomForOne),
                    resultStackable: Boolean(JI.getItemStat(wI, "stackable")),
                    amounts: EI,
                    ingredientsCraftedFrom: gI
                  }
                }
              }(wI, JI, iI), pI
            },
            setFocus(II) {
              iI = II;
              for (const JI of [...mI]) JI()
            },
            watchFocus: II => (mI.add(II), () => {
              mI.delete(II)
            })
          }
        }(II, JI);
      return {
        states: {
          inventory: nm(II, (() => {
            const iI = II.length;
            if (0 === iI) return Km;
            const pI = [];
            for (let JI = 0; JI < DI.id; JI++) pI.push(Cm(II.slot(JI)));
            const rI = II.slotIcon,
              mI = pI[II.selectedSlot];
            0 !== rI && mI && (pI[II.selectedSlot] = {
              ...mI,
              icon: JI.nameOfId(rI)
            });
            const EI = !0 === JI.getClientOption("creative");
            let gI = [],
              wI = null;
            if (iI > DI.id) {
              for (let JI = DI.id; JI < iI; JI++) gI.push(Cm(II.slot(JI)));
              wI = {
                type: null,
                pos: [...II.LI],
                numSlots: iI - DI.id,
                ironChest: null
              }
            } else EI && (gI = Nm(JI));
            return {
              player: pI,
              chestOrCreative: gI,
              chest: wI,
              creative: EI,
              selectedSlot: II.selectedSlot,
              freeSlots: II.freeSlots()
            }
          }), (0, Xm.h)("creative")),
          hotbar: nm(II, (() => {
            if (0 === II.length) return ym;
            const JI = [];
            for (let II = 0; II < Zm; II++) JI.push(mI(II));
            return {
              items: JI,
              ammo: II.amountOf("Ammo"),
              selectedSlot: II.selectedSlot
            }
          }), (0, Xm.f)("DisplayName", "GunStats")),
          crafting: nm(II, EI.read, null, EI.watchFocus),
          heldItemAim: nm(II, (() => {
            var pI;
            if (!iI()) return cm;
            const rI = null === (pI = II.held()) || void 0 === pI ? void 0 : pI.typeObj,
              mI = "Gun" === (null === rI || void 0 === rI ? void 0 : rI.type),
              EI = void 0 !== rI && void 0 !== JI.getItemStat(rI.name, "dashImpulse");
            return {
              gun: mI,
              aimable: mI || !0 === (null === rI || void 0 === rI ? void 0 : rI.showsAimingUi),
              chargeName: "Chargeable" === (null === rI || void 0 === rI ? void 0 : rI.type) ? rI.name : null,
              dashName: EI ? rI.name : null
            }
          }), null, (II => function(II, JI) {
            let iI = II();
            return (0, hm.x)((() => {
              const pI = II();
              pI !== iI && (iI = pI, JI(pI))
            }))
          }(iI, II)))
        },
        events: {
          hotbarSlotRequested: (0, Xm.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Xm.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, Xm.b)("numkeyPressed"),
          inventoryDropRequested: (0, Xm.b)("DropInvenItem"),
          chestToggled: (0, Xm.b)("chestToggleFromServer"),
          chestRefreshed: (0, Xm.b)("chestRefreshedFromServer", bm),
          inventorySynced: (0, Xm.b)("syncedInvenFromServer", bm),
          enchantingTableOpened: (0, Xm.b)("enchantingTable", (II => {
            let {
              position: iI,
              XE: pI
            } = II;
            return {
              position: [...iI],
              blockName: JI.getMetaInfo(pI).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(JI) {
            II.selectSlot(JI), II.flush(pI)
          },
          removeInventoryItem(JI) {
            let {
              slot: iI,
              amount: pI,
              drop: mI
            } = JI;
            return rI(II.remove(iI, pI, mI))
          },
          swapInventorySlots(JI) {
            let {
              a: iI,
              b: pI
            } = JI;
            return rI(II.swap(iI, pI))
          },
          moveInventoryItem(JI) {
            let {
              from: iI,
              to: pI,
              amount: mI
            } = JI;
            return rI(II.move(iI, pI, mI))
          },
          quickMoveInventoryItem(JI) {
            let {
              slot: iI,
              start: pI,
              end: mI,
              amount: EI
            } = JI;
            return rI(II.quickMove(iI, pI, mI, EI))
          },
          closeChest() {
            II.closeChest(), II.flush(pI), gI.p.Mx("chestClosedByPlayer")
          },
          focusCrafting(II) {
            EI.setFocus(II)
          },
          craftRecipe(JI) {
            let {
              name: iI,
              aE: pI,
              times: mI
            } = JI;
            return rI(II.craft(iI, pI, mI))
          },
          salvageItem(JI) {
            let {
              slot: iI,
              name: pI,
              amount: mI
            } = JI;
            return rI(II.salvage(iI, pI, mI))
          },
          enchantItem(JI) {
            let {
              slot: iI,
              level: pI,
              tablePos: rI
            } = JI;
            II.enchant(iI, pI, rI)
          }
        },
        queries: {
          enchantingOffer(iI) {
            let {
              slot: pI,
              blockName: rI
            } = iI;
            return function(II, JI, iI, pI) {
              const rI = II.slot(iI);
              if (!rI || !JI.getClientOption("canCraft") || !(0, Lm.j)(pI) || (0, Lm.g)(rI.attributes)) return Vm;
              const mI = (0, qm.enchantmentPerksOf)(JI.getItemId(rI.name));
              if (0 === mI.length) return Vm;
              const EI = [];
              for (let gI = 0; gI < Hm.h; gI++) {
                const {
                  commonProb: II,
                  uncommonProb: JI,
                  rareProb: iI,
                  epicProb: rI,
                  legendaryProb: mI,
                  level: wI
                } = (0, Lm.c)(pI, gI);
                EI.push({
                  level: wI,
                  odds: [II, JI, iI, rI, mI].map((II => 100 * II))
                })
              }
              return {
                perks: [...mI],
                options: EI
              }
            }(II, JI, pI, rI)
          }
        }
      }
    }
    const Vm = Object.freeze({
      perks: [],
      options: []
    });

    function bm() {
      return null
    }

    function Wm(II, JI, iI, pI) {
      const rI = [];
      for (let mI = 0; mI < iI; mI++) {
        const iI = II.getUint16(JI + 2 * mI, !0);
        0 !== iI && rI.push(pI.nameOfId(iI))
      }
      return rI
    }
    class Gm {
      constructor(II) {
        this.api = II, this.positions = new Map, this.targeted = {
          EY: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Ae: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(II) {
        let JI = this.positions.get(II);
        return JI || (this.api.checkValid(II) || this.api.isLocal(II) ? (JI = [NaN, NaN, NaN], this.api.readPosition(II, JI), this.positions.set(II, JI), JI) : null)
      }
      lT() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [JI, iI] of this.positions) this.api.readPosition(JI, iI) || this.api.checkValid(JI) || this.api.isLocal(JI) || this.positions.delete(JI);
        const II = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (DI.v.playerFlags(II, 0) & DI.Ad.Breaking) && DI.v.breakingProgress(II, 0) >= 0, this.isBreaking)
          for (let JI = 0; JI < 3; JI++) this.breaking[JI] = DI.v.breakingPos(II, 0, JI)
      }
      refreshTarget() {
        const II = this.api.apiView,
          JI = DI.v.targetBlockId(II, 0);
        if (this.hasTarget = JI !== DI.Sc, this.hasTarget) {
          const iI = this.targeted;
          iI.EY = JI;
          for (let JI = 0; JI < 3; JI++) iI.position[JI] = DI.v.targetBlock(II, 0, JI), iI.normal[JI] = DI.v.targetNormal(II, 0, JI), iI.Ae[JI] = DI.v.targetAdjacent(II, 0, JI)
        }
      }
      despawned(II) {
        const JI = this.positions.get(II);
        JI && !this.api.isLocal(II) && (JI.fill(NaN), this.positions.delete(II))
      }
    }
    var jm = iI(44220),
      om = iI(44199),
      fm = iI(42101),
      sm = iI(38469);
    const tm = 1,
      Sm = 2;
    class Tm {
      constructor() {
        this.game = new sm.d, this.client = new sm.d, this.held = 0, this.movesFly = null
      }
      setGame(II) {
        if (null === II || "object" !== typeof II) return !1;
        const {
          key: JI,
          value: iI
        } = II;
        return "string" === typeof JI && (this.game.setBooleanType(JI, Boolean(iI)), !0)
      }
      setClient(II, JI) {
        this.client.setBooleanType(II, JI)
      }
      clearGame() {
        this.game = new sm.d, this.movesFly = null
      }
      setMovesFly(II) {
        this.movesFly = II
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? tm : 0) | (this.client._getTotalBooleanVal() ? Sm : 0)
      }
      write(II) {
        const JI = this.perms(),
          {
            movesFly: iI
          } = this;
        if (JI === this.held && null === iI) return !0;
        let pI = DI.Ob.Keep;
        return null !== iI && (pI = iI ? DI.Ob.On : DI.Ob.Off), !(!II || !(0, DI.ue)(II, 0, pI, JI, iI ? 1 : 0)) && (this.held = JI, this.movesFly = null, !0)
      }
    }
    var dm = iI(44405);
    class am {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = II, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: wI.d,
          get y() {
            return JI()
          }
        }
      }
      get hasView() {
        const II = this.api.apiView,
          JI = DI.v.viewProj;
        return 0 !== JI(II, 0, 3) || 0 !== JI(II, 0, 7) || 0 !== JI(II, 0, 11) || 0 !== JI(II, 0, 15)
      }
      get cameraPosition() {
        const II = this.api.apiView,
          {
            eye: JI
          } = this;
        for (let iI = 0; iI < 3; iI++) JI[iI] = DI.v.eye(II, 0, iI);
        return JI
      }
      get cameraDirection() {
        const II = this.api.apiView,
          JI = DI.v.viewProj,
          iI = JI(II, 0, 3),
          pI = JI(II, 0, 7),
          rI = JI(II, 0, 11),
          mI = Math.hypot(iI, pI, rI),
          {
            forward: EI
          } = this;
        return mI > 0 && (EI[0] = iI / mI, EI[1] = pI / mI, EI[2] = rI / mI), EI
      }
      get cameraHeading() {
        return DI.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return DI.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return DI.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return DI.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(II) {
        return this.screenPos(II, !0)
      }
      screenPos(II, JI) {
        this.clip(II, JI);
        const {
          clipX: iI,
          clipY: pI,
          clipW: rI
        } = this;
        if (rI > 0) {
          const II = iI / rI * 50,
            JI = -pI / rI * 50;
          return Math.abs(II) <= this.screenBandPct.x && Math.abs(JI) <= this.screenBandPct.y ? {
            x: 50 + II,
            y: 50 + JI
          } : this.clampToBand(II, JI)
        }
        const mI = this.cameraPosition,
          EI = Math.hypot(II[0] - mI[0], II[1] - mI[1], II[2] - mI[2]),
          gI = this.api.apiView,
          wI = DI.v.viewProj,
          MI = EI > 0 ? iI / EI : 0,
          uI = EI > 0 ? -pI / EI : 0,
          xI = Math.hypot(wI(gI, 0, 1), wI(gI, 0, 5), wI(gI, 0, 9)),
          kI = MI / Math.hypot(wI(gI, 0, 0), wI(gI, 0, 4), wI(gI, 0, 8)),
          eI = uI / xI,
          PI = !(Math.abs(kI) >= .001 || Math.abs(eI) >= .001);
        return this.clampToBand(MI, PI ? -(xI || 1) : uI)
      }
      projectDirectionToScreenPos(II) {
        if (!this.hasView) return;
        const JI = this.cameraPosition,
          iI = this.along;
        for (let pI = 0; pI < 3; pI++) iI[pI] = JI[pI] + 10 * II[pI];
        return this.screenPos(iI, !1)
      }
      projectWorldPosToViewport(II) {
        this.clip(II, !0);
        const {
          clipX: JI,
          clipY: iI,
          clipW: pI
        } = this;
        return pI > 0 ? {
          x: 50 + JI / pI * 50,
          y: 50 - iI / pI * 50
        } : null
      }
      clip(II, JI) {
        JI && (0, dm.b)();
        const iI = this.api.apiView,
          pI = II[0] - DI.v.origin(iI, 0, 0),
          rI = II[1] - DI.v.origin(iI, 0, 1),
          mI = II[2] - DI.v.origin(iI, 0, 2),
          EI = DI.v.viewProj;
        this.clipX = EI(iI, 0, 0) * pI + EI(iI, 0, 4) * rI + EI(iI, 0, 8) * mI + EI(iI, 0, 12), this.clipY = EI(iI, 0, 1) * pI + EI(iI, 0, 5) * rI + EI(iI, 0, 9) * mI + EI(iI, 0, 13), this.clipW = EI(iI, 0, 3) * pI + EI(iI, 0, 7) * rI + EI(iI, 0, 11) * mI + EI(iI, 0, 15)
      }
      clampToBand(II, JI) {
        return (0, wI.e)(II, JI, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Om = iI(7873);
    const Ym = new TextEncoder,
      Rm = new Uint8Array(DI.N * DI.L);
    class Qm {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(II) {
        this.buttons = II, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(II) {
        if (this.held) return;
        const JI = new Uint8Array(DI.N),
          iI = new Uint8Array(DI.N);
        let pI = 0,
          rI = 0;
        for (const {
            id: mI,
            keycode: EI
          }
          of this.buttons) {
          if (pI === DI.N) break;
          const {
            read: II,
            written: gI
          } = Ym.encodeInto(mI, Rm.subarray(rI, rI + DI.L));
          if (II < mI.length) continue;
          const wI = Om.j[EI];
          JI[pI] = "number" === typeof wI ? wI : 0, iI[pI] = gI, pI++, rI += gI
        }
        this.held = (0, DI.ge)(II, 0, pI, JI, iI, Rm.subarray(0, rI))
      }
    }

    function Um(II, JI, iI) {
      const pI = Ym.encode(JI);
      return pI.length <= DI.L && function(II, JI, iI, pI) {
        return (0, wr.b)(), (0, DI.if)(II, JI, iI, pI)
      }(II, 0, iI ? 1 : 0, pI)
    }
    const lm = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      zm = new TextDecoder,
      Bm = new TextEncoder,
      IE = new Uint8Array(0),
      JE = [0, 0, 0],
      iE = {
        off: DI.Cd.Off,
        key: DI.Cd.Key,
        touch: DI.Cd.Touch
      };
    class pE {
      constructor(II) {
        var JI;
        this.options = II, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Qm, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = FI.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Tm, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.qx = II => {
          if ((0, PI.k)(II)) throw II;
          this.onError(II)
        }, this.api = II.api, this.tables = II.tables, this.onError = null !== (JI = II.onError) && void 0 !== JI ? JI : II => {
          console.error("Error in client game callback", II)
        }, this.renderFrame = new am(this.api, II.screenBandY), this.live = new Gm(this.api), this.chunks = new Ri(this.api.memory, (() => this.api.apiView)), this.items = new jr({
          api: this.api,
          tables: II.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: II.beforeOp
        });
        const iI = () => this.stopped() ? null : this.cmd,
          pI = () => this.sessionLive;
        this.entityInfoWatch = new wm({
          cmd: iI,
          onError: this.onError
        }), this.entityInfo = new Mm({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: pI
        }), this.particles = new zr({
          cmd: iI,
          isSessionLive: pI,
          onError: this.onError
        }), this.clientApi = new nr({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: II.tables,
          cmd: iI,
          sendCmd: () => this.sendCmd(),
          isSessionLive: pI,
          beforeWrite: () => {
            var JI;
            if (this.stopped()) return !1;
            const iI = this.generation;
            return !1 !== (null === (JI = II.beforeWrite) || void 0 === JI ? void 0 : JI.call(II)) && iI === this.generation
          },
          playerDbId: () => {
            const II = this.session;
            if (null === II) throw new Error("No game session has started, so the local player has no DB id");
            return II.playerDbId
          },
          playSound: II.playSound,
          preloadSounds: II.preloadSounds,
          hasPackModel: II.hasPackModel,
          connectionSuspended: II.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Ai({
          api: this.api,
          reportError: JI => {
            var iI;
            this.qx(JI), null === (iI = II.reportCameraFault) || void 0 === iI || iI.call(II, JI)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: II.cameraScreen,
          showFacing: II.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Am(this.items, this.tables, (() => this.localPlayerAlive()), this.qx), this.itemSources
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
      clickCodeBlock(II) {
        const JI = this.sessionLive ? this.sendCmd() : null;
        return null !== JI && (iI = JI, pI = 0, rI = II[0], mI = II[1], EI = II[2], (0, wr.b)(), (0, DI.le)(iI, pI, rI, mI, EI));
        var iI, pI, rI, mI, EI
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(II) {
        const JI = this.liveCmd();
        return null === JI ? (this.pendingZoom = II, !1) : (this.pendingZoom = null, (0, DI.$f)(JI, 0, II, 1))
      }
      RV(II) {
        const JI = this.stopped() ? null : this.cmd;
        return null !== JI && (0, DI.Yf)(JI, 0, II ? 1 : 0)
      }
      respawn() {
        const II = this.sessionLive ? this.sendCmd() : null;
        return null !== II && (JI = II, iI = 0, (0, wr.b)(), (0, DI.xf)(JI, iI));
        var JI, iI
      }
      bindCustomButtonKeys(II) {
        this.customButtons.set(II)
      }
      pressCustomButton(II, JI) {
        const iI = this.sessionLive ? this.sendCmd() : null;
        return null !== iI && Um(iI, II, JI)
      }
      padMove(II, JI, iI, pI, rI, mI) {
        const EI = this.liveCmd();
        return null !== EI && (0, DI.Ve)(EI, 0, II, JI, iI, pI, rI, mI)
      }
      thirdPersonFor(II) {
        const JI = this.liveCmd();
        return null !== JI && (0, DI.cg)(JI, 0, null !== II && void 0 !== II ? II : 1 / 0)
      }
      send(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== pI && Mr(pI, iI ? eI.yd : 0, II, (0, Ki.f)(JI))
      }
      socketAttached(II) {
        this.openSocket = II, this.socketLeftSinceAttach = !1
      }
      socketDetached(II) {
        this.openSocket === II && (this.openSocket = 0)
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
      attach(II) {
        const JI = () => II.isStopped;
        this.stopped = JI, this.cmd = II.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const iI = this.api.apiView;
        this.overflowGen = DI.v.eventOverflowGen(iI, 0), this.resyncOwed = 0 !== DI.v.eventOverflowMask(iI, 0), II.setGameHost(this), II.setEventWalker((II => {
          this.api.walk(II, this, JI)
        }))
      }
      watchPromptPick(II) {
        this.promptWatch = II, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : rE(DI.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? DI.mc.None : DI.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : DI.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === II || II >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, II, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(II) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(II)
      }
      netEvent(II) {
        "connection" === II.type ? II.phase === eI.E.Activated && II.conn !== this.activeConn && II.conn > this.closedThrough ? (this.endSession(), this.activeConn = II.conn, this.endGameGrants(), this.dropGameCamera()) : II.phase !== eI.E.Left && II.phase !== eI.E.Closed || II.conn !== this.activeConn ? II.phase === eI.E.Resumed && 0 !== this.activeConn && II.conn > this.closedThrough && (this.activeConn = II.conn) : this.closeGame() : II.conn === this.activeConn && 0 !== II.conn && (II.ME === om.x ? this.gunHit(II.payload) : II.ME === um.lc.EditItemCraftingRecipes || II.ME === om.V ? this.items.touch() : (this.serverOptions(II), this.gameMessage(II)));
        const JI = this.options.onNetEvent;
        JI && this.guard((() => {
          JI(II)
        }))
      }
      serverOptions(II) {
        const JI = this.options.serverOptions,
          iI = JI ? this.decoded(xm, II) : null;
        if (JI && iI) {
          this.guard((() => {
            JI.applyNewClientOptions(iI)
          }));
          const II = iI.holdThirdPerson;
          void 0 !== II && (this.thirdPersonWanted = II, this.writeOwedThirdPerson())
        }
      }
      gameMessage(II) {
        let JI = null;
        try {
          JI = function(II) {
            if ("message" !== II.type || II.ME !== um.lc.GameCodeMessage || II.payloadKind !== eI.qc.Msgpack) return null;
            const JI = (0, Ki.c)(II.payload);
            if (null === JI || "object" !== typeof JI || "string" !== typeof JI.messageType) throw new Error("GameCodeMessage without a messageType");
            return JI
          }(II)
        } catch (iI) {
          this.sessionLive && this.onError(iI)
        }
        if (JI) {
          const {
            messageType: II,
            data: iI
          } = JI;
          if ((0, AI.f)(II)) return void this.guard((() => {
            (0, AI.b)(II, iI)
          }));
          "freeCamPerms" === II && this.freeCam.setGame(iI) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (JI => {
            JI.onReceivedMessageFromServer(II, iI)
          }))
        }
      }
      decoded(II, JI) {
        try {
          return II(JI)
        } catch (iI) {
          return this.onError(iI), null
        }
      }
      setClientFreeCameraGrant(II, JI) {
        this.freeCam.setClient(II, JI), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(II) {
        this.freeCam.setMovesFly(II), this.writeFreeCam()
      }
      setBlockHighlight(II) {
        this.highlight = II, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const II = this.thirdPersonWanted;
        II !== this.thirdPersonHeld && this.thirdPersonFor(II ? void 0 : 0) && (this.thirdPersonHeld = II)
      }
      writeOwedHighlight() {
        const II = this.liveCmd();
        if (null === II || !this.highlightOwed) return;
        const JI = this.highlight;
        this.highlightOwed = null === JI ? !(0, DI.Ge)(II, 0, JE, JE, 0) : !(0, DI.Ge)(II, 0, JI.pos, JI.normal, 1)
      }
      localPlayerBound(II) {
        var JI, iI;
        if (0 === this.activeConn || this.sessionLive && II === this.boundId) return;
        const pI = this.sessionLive;
        let rI, EI, gI, wI;
        this.endSession(), pI && this.restartGameCamera();
        try {
          var MI;
          this.session = null;
          const II = this.options.sessionInfo(this.activeConn);
          if (this.session = II, !II) return;
          rI = II.gameNameWithVariation, EI = null !== (MI = (0, mI.Rb)(rI)) && void 0 !== MI ? MI : void 0, gI = (0, NI.m)(II.lobbyName), wI = (0, NI.w)(II.lobbyName)
        } catch (qI) {
          return void this.onError(qI)
        }
        const uI = {
          localPlayerId: String(II)
        };
        let xI = {},
          kI = [];
        try {
          var eI, PI;
          xI = null !== (eI = null === (PI = this.options.gameFactory((0, mI.Xb)(rI))) || void 0 === PI ? void 0 : PI(wI, gI, EI, uI)) && void 0 !== eI ? eI : {}
        } catch (qI) {
          this.qx(qI)
        }
        try {
          var DI, LI;
          kI = function(II, JI) {
            return Object.values({
              ...II,
              ...JI
            }).filter((II => null !== II))
          }(null === (DI = (LI = this.options).defaultPlugins) || void 0 === DI ? void 0 : DI.call(LI, wI, gI, EI, uI), xI.plugins)
        } catch (qI) {
          this.qx(qI)
        }
        const XI = [xI, ...kI];
        this.owners = XI, this.tickers = XI.filter((II => void 0 !== II.Tx)), this.renderers = XI.filter((II => void 0 !== II.onAfterRender)), this.receivers = XI.filter((II => void 0 !== II.onReceivedMessageFromServer)), this.writeAltVeto(XI), this.writeHooks(XI), this.writePublicLobby(wI), this.writeLocalDbId(null !== (JI = null === (iI = this.session) || void 0 === iI ? void 0 : iI.playerDbId) && void 0 !== JI ? JI : null), this.boundId = II, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(XI, (II => {
          var JI;
          null === (JI = II.onCreate) || void 0 === JI || JI.call(II, this.clientApi)
        }));
        const HI = this.generation;
        setTimeout((() => {
          HI === this.generation && !0 === this.tables.getClientOption("creative") && Nm(this.tables)
        }), 0)
      }
      chunkSlot(II, JI, iI, pI, rI, mI) {
        this.chunks.apply(II, JI, iI, pI, rI, mI)
      }
      entityAdded(II) {
        var JI;
        this.entityInfo.stale(II), null === (JI = this.options.replayEntities) || void 0 === JI || JI.entityAdded(II)
      }
      entityInfoChanged(II) {
        var JI;
        this.entityInfo.stale(II), null === (JI = this.options.replayEntities) || void 0 === JI || JI.entityInfoChanged(II)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const II = performance.now();
          this.round(this.tickers, mE), (0, hm.b)(performance.now() - II)
        }
      }
      afterWalk(II) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const JI = this.options.replayEntities;
        JI && this.guard((() => {
          this.entityInfoWatch.want(gm, JI.wantsWatch), JI.flush(this.entityInfoWatch.on)
        }));
        const iI = this.api.apiView,
          pI = DI.v.frameMs(iI, 0);
        fm.t.frame(pI, DI.v.heading(iI, 0), DI.v.pitch(iI, 0), fm.l[II]);
        const rI = (0, hm.k)(II, pI);
        if (null !== rI) {
          const II = this.renderFrame;
          this.guard((() => {
            (0, em.e)().turnDamageIndicators(II.cameraHeading), (0, em.e)().turnSoundCues(II.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(rI)
          })), this.round(this.renderers, (JI => {
            JI.onAfterRender(rI, II)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== rI)
        } catch (EI) {
          this.qx(EI)
        }
        this.showZoom(), this.items.flush(this.qx), this.writePromptWatch(), this.writeCustomButtons();
        const mI = this.ticks;
        this.ticks = 0, (0, hm.h)(mI, II, rI, this.qx)
      }
      entityRemoved(II) {
        this.live.despawned(II), this.entityInfo.removed(II)
      }
      ackEventOverflow() {
        const II = this.api.apiView,
          JI = DI.v.eventOverflowGen(II, 0),
          iI = JI - this.overflowGen >>> 0;
        if (0 === iI && !this.resyncOwed) return;
        this.overflowGen = JI;
        const pI = DI.v.eventOverflowMask(II, 0),
          rI = this.cmd;
        0 === pI || null === rI || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, DI.qe)(rI, 0, pI);
        const mI = this.options.onEventOverflow;
        0 !== iI && mI && this.guard((() => {
          mI(pI, iI)
        }))
      }
      gameCall(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        if (II === DI.cc.Director) try {
          return this.scriptedCamera.call(JI, iI, pI, rI, mI, EI)
        } catch (MI) {
          return this.qx(MI), DI.fb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return II === DI.cc.AltVeto ? DI.k.Allow : 0;
        try {
          return this.callGames(II, JI, iI, pI, rI, mI, EI, gI)
        } catch (MI) {
          throw (0, PI.k)(MI) && (this.fault = MI), MI
        }
      }
      takeFault() {
        const II = this.fault;
        return this.fault = void 0, II
      }
      callGames(II, JI, iI, pI, rI, mI, EI, gI) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: wI
        } = this.options, MI = String(this.boundId);
        switch (II) {
          case DI.cc.AltVeto:
          case DI.cc.AltAction: {
            const gI = 0 !== EI,
              [uI, xI, kI] = gI ? [JI, iI, pI] : [void 0, void 0, void 0],
              eI = gI ? wI.nameOfId(rI) : "Air",
              PI = rE(mI);
            if (II === DI.cc.AltAction) return this.first((II => {
              var JI;
              return null === (JI = II.onPlayerAltAction) || void 0 === JI ? void 0 : JI.call(II, MI, uI, xI, kI, eI, PI)
            })), 0;
            const LI = this.first((II => {
              var JI;
              return null === (JI = II.onPlayerAttemptAltAction) || void 0 === JI ? void 0 : JI.call(II, MI, uI, xI, kI, eI, PI)
            }));
            return "preventAction" === LI ? DI.k.Prevent : "preventPlacement" === LI ? DI.k.PreventPlacement : DI.k.Allow
          }
          case DI.cc.Click: {
            const II = gI,
              uI = 0 !== (II & DI.T.Alt),
              xI = 0 !== (II & DI.T.HasPos),
              kI = xI ? wI.nameOfId(rI) : "Air",
              [eI, PI, LI] = xI ? [JI, iI, pI] : [null, null, null],
              XI = rE(mI),
              HI = 0 !== (II & DI.T.Up),
              qI = rE(EI);
            if (0 === (II & DI.T.AttackOnly) && this.first((II => {
                var JI, iI;
                return HI ? null === (JI = II.onPlayerClickUp) || void 0 === JI ? void 0 : JI.call(II, MI, uI, eI, PI, LI, kI, XI) : null === (iI = II.onPlayerClick) || void 0 === iI ? void 0 : iI.call(II, MI, uI, eI, PI, LI, kI, XI)
              })), !HI && !uI && null !== qI) {
              const II = this.clientApi.getPositionView(qI),
                JI = II ? [II[0], II[1], II[2]] : [0, 0, 0];
              this.first((II => {
                var iI;
                return null === (iI = II.onPlayerAttackEntity) || void 0 === iI ? void 0 : iI.call(II, MI, qI, JI)
              }))
            }
            return 0
          }
          case DI.cc.ChangeBlock: {
            const II = wI.nameOfId(rI),
              EI = wI.nameOfId(mI);
            return this.first((rI => {
              var mI;
              return null === (mI = rI.onPlayerChangeBlock) || void 0 === mI ? void 0 : mI.call(rI, MI, JI, iI, pI, II, EI)
            })), 0
          }
          case DI.cc.DropItem: {
            const II = wI.nameOfId(JI);
            return this.first((JI => {
              var rI;
              return null === (rI = JI.onPlayerDropItem) || void 0 === rI ? void 0 : rI.call(JI, MI, II, iI, pI)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${II}`)), 0
        }
      }
      changeBlockFail(II, JI, iI, pI, rI, mI, EI) {
        const gI = rI === DI.Lc ? null : zm.decode(this.api.eventBytes(mI, Math.min(rI, EI)));
        this.failures.push({
          TJ: [II, JI, iI],
          dJ: pI,
          aJ: gI
        })
      }
      changeBlockFailEnd() {
        const II = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (JI => {
          var iI;
          null === (iI = JI.onChangeBlockFail) || void 0 === iI || iI.call(JI, II)
        })), this.Mx("blockChangeRefused", null), this.Mx("EditBoard", {
          pos: null
        }), this.Mx("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(II, JI, iI, pI, rI, mI) {
        II === DI.qc.ChestOpened ? this.items.chestOpened(iI, pI, rI) : II !== DI.qc.Synced && II !== DI.qc.ChestClosed && II !== DI.qc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(II, JI, iI, pI) {
            switch (II) {
              case DI.qc.Synced:
                gI.p.Mx("syncedInvenFromServer");
                break;
              case DI.qc.ChestOpened:
              case DI.qc.ChestClosed:
                gI.p.Mx("chestToggleFromServer", II === DI.qc.ChestOpened, !0);
                break;
              case DI.qc.ChestRefreshed:
                gI.p.Mx("chestRefreshedFromServer");
                break;
              case DI.qc.EnchantingTable:
                gI.p.Mx("enchantingTable", {
                  XE: pI,
                  position: iI
                });
                break;
              case DI.qc.HotbarRequest:
                gI.p.Mx("setSelectedInventorySlotI", JI, !0);
                break;
              case DI.qc.Scrolled:
                gI.p.Mx("ScrollInventorySlot", JI);
                break;
              case DI.qc.NumberKey:
                gI.p.Mx("numkeyPressed", JI + 1);
                break;
              case DI.qc.DropRequested:
                gI.p.Mx("DropInvenItem", 0 !== JI);
                break;
              default:
                throw new PI.d(`InventoryEvent of no kind: what ${II}`)
            }
          }(II, JI, [iI, pI, rI], mI)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(II, JI, iI, pI) {
        this.Mx("shotPlayer", {
          playerId: String(II),
          damage: JI,
          wasCrit: 0 !== pI,
          distance: iI
        })
      }
      localHurt(II, JI, iI) {
        if (0 === (iI & eI.Sb.Watched)) this.Mx("closeShopOnDamaged", null);
        else if (!(0, bI.f)()) return;
        this.guard((() => {
          gI.p.Mx("damagedByOtherPlayer", {
            dp: null,
            direction: Number.isNaN(JI) ? null : JI,
            Tm: II
          })
        }))
      }
      attackHit(II, JI, iI, pI, rI) {
        this.guard((() => {
          gI.p.Mx("yourAttackHit", {
            Er: pI,
            screenPos: this.renderFrame.projectDirectionToScreenPos([II, JI, iI]),
            hitSelf: rI
          })
        }))
      }
      physicsType(II) {
        this.localPhysicsType = II, this.Mx("PlayerPhysicsTypeUpdate", II)
      }
      vehicleEffect(II, JI, iI, pI, rI) {
        this.guard((() => {
          II === eI.Nd.UPDATE ? (0, WI.h)(JI, {
            icon: iI,
            level: pI,
            displayName: null,
            durationMs: rI
          }) : VI.c.remove(JI)
        }))
      }
      zoomChanged(II) {
        this.zoom = II, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Mx("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Mx("showBottomMessage", lm)
      }
      showZoom() {
        const II = this.scriptedCamera.holdsView();
        !this.zoomUnshown || II && this.zoomHeld || (this.zoomUnshown = !1, this.Mx("cameraZoomSet", this.zoom)), this.zoomHeld = II
      }
      gunHit(II) {
        this.guard((() => {
          const {
            dp: JI,
            ap: iI
          } = (0, jm.b)(om.x, II);
          gI.p.Mx("damagedByOtherPlayer", {
            dp: JI,
            direction: iI
          })
        }))
      }
      uiEvent(II, JI, iI, pI, rI, mI, EI, gI) {
        this.guard((() => {
          Pm(II, JI, [iI, pI, rI], mI, this.items, this.options.tables, (() => zm.decode(this.api.eventBytes(EI, gI))))
        }))
      }
      writeAltVeto(II) {
        const JI = this.cmd;
        if (!JI) return;
        let iI;
        try {
          iI = function(II, JI) {
            const iI = new Set;
            let pI = !1;
            for (const rI of II)
              if (rI.onPlayerAttemptAltAction) {
                if (pI = !0, !rI.altVetoBlocks) return {
                  mode: DI.$d.All,
                  roots: []
                };
                for (const II of rI.altVetoBlocks) iI.add(JI.getMetaInfo(II).rootId)
              } return pI ? iI.size > DI.Cc ? {
              mode: DI.$d.All,
              roots: []
            } : {
              mode: DI.$d.Filter,
              roots: [...iI]
            } : {
              mode: DI.$d.Off,
              roots: []
            }
          }(II, this.options.tables)
        } catch (rI) {
          this.onError(rI), iI = {
            mode: DI.$d.All,
            roots: []
          }
        }
        if (iI.mode === DI.$d.Off && !this.vetoSet) return;
        const pI = new Uint8Array(new Uint32Array(iI.roots).buffer);
        (0, DI.Ff)(JI, 0, iI.mode, iI.roots.length, pI) ? this.vetoSet = iI.mode !== DI.$d.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(II) {
        const JI = this.cmd;
        if (!JI) return;
        const iI = function(II) {
          let JI = 0;
          for (const iI of II) iI.onPlayerAltAction && (JI |= 1 << DI.cc.AltAction), (iI.onPlayerClick || iI.onPlayerClickUp || iI.onPlayerAttackEntity) && (JI |= 1 << DI.cc.Click), iI.onPlayerChangeBlock && (JI |= 1 << DI.cc.ChangeBlock), iI.onPlayerDropItem && (JI |= 1 << DI.cc.DropItem);
          return JI
        }(II);
        (0 !== iI || this.hooksSet) && ((0, DI.Lf)(JI, 0, iI) ? this.hooksSet = 0 !== iI : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const II = this.cmd;
        II && !this.stopped() && this.customButtons.write(II)
      }
      writePromptWatch() {
        const II = this.cmd,
          JI = this.promptWatch;
        JI !== this.promptWatchSent && II && !this.stopped() && (0, DI.gg)(II, 0, iE[JI]) && (this.promptWatchSent = JI)
      }
      writePublicLobby(II) {
        const JI = this.cmd;
        JI && II !== this.writtenPublicLobby && ((0, DI.Zf)(JI, 0, II ? 1 : 0) ? this.writtenPublicLobby = II : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(II) {
        const JI = this.cmd;
        JI && ((0, DI.Qf)(JI, 0, null === II ? 0 : 1, null === II ? IE : Bm.encode(II)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(II) {
        const JI = this.generation;
        for (const pI of this.owners) {
          if (JI !== this.generation) break;
          try {
            const JI = II(pI);
            if (void 0 !== JI) return JI
          } catch (iI) {
            this.qx(iI)
          }
        }
      }
      Mx(II, JI) {
        this.guard((() => {
          gI.p.Mx(II, JI)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (II) {
          this.qx(II)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (II) {
          this.qx(II)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = FI.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const II = this.owners;
        let JI;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (pI) {
          JI = pI
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (pI) {
          JI ??= pI
        }
        this.round(II, EE, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (pI) {
          JI ??= pI
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (pI) {
          JI ??= pI
        }
        const iI = this.options.onSessionEnd;
        if (iI) try {
          iI()
        } catch (pI) {
          this.onError(pI)
        }
        void 0 !== JI && this.qx(JI)
      }
      round(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = this.generation;
        for (const mI of II) {
          if (pI !== this.generation) break;
          try {
            JI(mI)
          } catch (rI) {
            iI ? this.onError(rI) : this.qx(rI)
          }
        }
      }
      guard(II) {
        try {
          II()
        } catch (JI) {
          this.qx(JI)
        }
      }
    }

    function rE(II) {
      return II === DI.Oc ? null : String(II)
    }

    function mE(II) {
      II.Tx(eI.Ed)
    }

    function EE(II) {
      var JI;
      null === (JI = II.onClose) || void 0 === JI || JI.call(II)
    }

    function gE(II, JI) {
      II.watch((() => {
        const iI = function(II) {
          const JI = [],
            iI = Math.min(Zm, II.length);
          for (let rI = 0; rI < iI; rI++) {
            var pI;
            const iI = null === (pI = II.slot(rI)) || void 0 === pI ? void 0 : pI.typeObj,
              mI = iI ? (0, qm.gunTypeOf)(iI.id) : void 0;
            void 0 !== mI && JI.push(Xp[mI])
          }
          return JI
        }(II);
        iI.length > 0 && (JI.preload(iI.flatMap((II => Tp(II)))), JI.preload(Tp(Hp)))
      }))
    }
    const wE = "lavaEnter",
      ME = "lavaExit",
      uE = "lavaPop",
      xE = [wE, ME, uE];
    const kE = [...xE, ...bp];
    var eE = iI(38402),
      PE = iI(7927),
      DE = iI(12961),
      LE = iI(38432);

    function XE(II) {
      const JI = (0, eE.countDecodesAs)(new PE.Howl({
          src: [...(0, DE.w)(II).src],
          pool: 15,
          preload: !1
        }), "sound"),
        iI = JI.load.bind(JI);
      return JI.load = () => (JI._preload = !0, (0, LE.f)(II), iI()), JI
    }

    function HE(II, JI, iI) {
      const pI = II.listener;
      if (pI.positionX) qE(pI.positionX, JI, iI, 0), qE(pI.positionY, JI, iI, 1), qE(pI.positionZ, JI, iI, 2), qE(pI.forwardX, JI, iI, 3), qE(pI.forwardY, JI, iI, 4), qE(pI.forwardZ, JI, iI, 5), qE(pI.upX, JI, iI, 6), qE(pI.upY, JI, iI, 7), qE(pI.upZ, JI, iI, 8);
      else {
        let II = !1;
        for (let pI = 0; pI < 9; pI++) II ||= JI[pI] !== iI[pI];
        II && (pI.setPosition(JI[0], JI[1], JI[2]), pI.setOrientation(JI[3], JI[4], JI[5], JI[6], JI[7], JI[8]), iI.set(JI))
      }
    }

    function qE(II, JI, iI, pI) {
      JI[pI] !== iI[pI] && (II.value = JI[pI], iI[pI] = JI[pI])
    }
    class hE {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(II) {
        this.pose.set(II);
        const JI = PE.Howler.ctx;
        return !!JI && (JI !== this.watchedCtx && (this.watchedCtx = JI, this.written.fill(Number.NaN), JI.addEventListener("statechange", (() => {
          "running" === JI.state && HE(JI, this.pose, this.written)
        }))), "running" === JI.state && HE(JI, II, this.written), !0)
      }
      muffle(II) {
        (0, kp.j)(II)
      }
      muffleSound(II, JI, iI) {
        (0, xp.b)(II, JI, iI)
      }
    }
    var ZE = iI(42316);
    class KE {
      constructor(II) {
        this.screen = II, this.hidesHud = !1
      }
      show(II, JI) {
        this.screen.setFade(II.colour, II.alpha), this.screen.setLetterbox(!0 === JI.letterbox, II.alpha < 1), this.setHudHidden(!0 === JI.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(II) {
        this.hidesHud !== II && (this.hidesHud = II, zi.d.set({
          isUiHiddenByCamera: II
        }))
      }
    }
    let yE = null,
      cE = null;

    function nE() {
      return null === yE && (yE = document.createElement("div"), yE.className = "WasmCameraLayer", yE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(yE)), yE
    }

    function CE() {
      return cE ??= new KE(new ZE.g(nE)), cE
    }

    function FE() {
      var II;
      null === (II = cE) || void 0 === II || II.clear(), NE(null)
    }

    function NE(II) {
      zi.d.get("scriptedCameraFacing") !== II && zi.d.set({
        scriptedCameraFacing: II
      })
    }
    var AE = iI(13119),
      VE = iI(13038),
      bE = iI(44257),
      WE = iI(44585),
      GE = iI(6334);
    const jE = Object.entries(DI.$b).reduce(((II, JI) => {
      let [iI, pI] = JI;
      return II[pI] = iI, II
    }), []);

    function oE(II, JI) {
      var iI;
      return 0 !== ((null !== (iI = II.itemFlags[JI]) && void 0 !== iI ? iI : 0) & DI.tc.Stackable)
    }
    const fE = /^(0|[1-9][0-9]*)$/,
      sE = {
        displayName: (II, JI) => (0, qm.displayNameOf)(JI),
        description: (II, JI) => (0, qm.descriptionOf)(JI),
        type: (II, JI) => (0, qm.itemTypeOf)(JI),
        clipSize: (II, JI) => (0, qm.clipSizeOf)(JI),
        armourReduction: (II, JI) => (0, qm.armourReductionOf)(JI),
        dashImpulse: (II, JI) => (0, qm.dashImpulseOf)(JI),
        scopeType: (II, JI) => (0, qm.scopeTypeOf)(JI),
        stackable: oE,
        harvestType: (II, JI) => jE[II.blockHarvestTypes[JI]],
        harvestLevel: (II, JI) => {
          const iI = II.blockHarvestLevels[JI];
          return iI === DI.xc ? void 0 : iI
        },
        harvests: (II, JI) => {
          var iI;
          const pI = null !== (iI = II.itemHarvests[JI]) && void 0 !== iI ? iI : 0;
          return 0 !== pI ? jE[pI] : void 0 === (0, qm.harvestsNullLevelOf)(JI) ? void 0 : null
        },
        level: (II, JI) => {
          var iI, pI;
          const rI = null !== (iI = II.itemLevels[JI]) && void 0 !== iI ? iI : DI.xc;
          return rI !== DI.xc ? rI : null !== (pI = (0, qm.harvestsNullLevelOf)(JI)) && void 0 !== pI ? pI : void 0
        }
      };

    function tE(II, JI, iI) {
      return TE(new Uint8Array(Math.floor(II.length / JI)), II, JI, iI)
    }

    function SE(II, JI, iI) {
      return TE(new Uint16Array(Math.floor(II.length / JI)), II, JI, iI)
    }

    function TE(II, JI, iI, pI) {
      const rI = new DataView(JI.buffer, JI.byteOffset, JI.byteLength);
      for (let mI = 0; mI < II.length; mI++) II[mI] = pI(rI, mI * iI);
      return II
    }
    class dE {
      constructor(II, JI) {
        this.options = JI, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = II => {
          const JI = this.idOf(II);
          if (void 0 === JI) throw new Error(`No item is named ${II}, an item's root`);
          return JI
        };
        const iI = JI => {
            const iI = JI();
            return new Uint8Array(II.memory().buffer, II.scratch(), iI).slice()
          },
          pI = (new TextDecoder).decode(iI((() => II.queries.itemNames()))).split("\n"),
          rI = iI((() => II.queries.blockProps())),
          mI = iI((() => II.queries.itemProps()));
        this.props = {
          blockFlags: tE(rI, DI.C.BYTES, DI.C.flags),
          blockHarvestTypes: tE(rI, DI.C.BYTES, DI.C.harvestType),
          blockHarvestLevels: tE(rI, DI.C.BYTES, DI.C.harvestLevel),
          blockAttachedTops: SE(rI, DI.C.BYTES, DI.C.attachedTop),
          itemFlags: tE(mI, DI.vc.BYTES, DI.vc.flags),
          itemHarvests: tE(mI, DI.vc.BYTES, DI.vc.harvests),
          itemLevels: tE(mI, DI.vc.BYTES, DI.vc.level)
        }, (0, GE.k)(Object.freeze(pI)), (0, WE.f)()
      }
      idOf(II) {
        if ("number" === typeof II) return void 0 === (0, GE.f)(II) ? void 0 : II;
        const JI = (0, GE.e)(II);
        return void 0 === JI && fE.test(II) ? void 0 === (0, GE.f)(+II) ? void 0 : +II : JI
      }
      getMetaInfo(II) {
        if (!II || II === AE.c) return AE.f;
        const JI = this.idOf(II);
        if (void 0 === JI) throw new Error(`Item ${II} not found in registry`);
        return this.metaOf(JI)
      }
      blockRootId(II) {
        return 0 !== II && void 0 !== (0, GE.f)(II) ? this.metaOf(II).rootId : II
      }
      metaOf(II) {
        return this.metas[II] ??= (0, VE.m)((0, GE.f)(II), II, this.rootIdOf, (0, qm.rootMetaDescOf)(II))
      }
      getItemId(II) {
        if (!II || II === AE.c) return 0;
        const JI = this.idOf(II);
        if (void 0 === JI) throw new Error(`Invalid block name. You sent ${II}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return JI
      }
      getItemName(II) {
        if (!II || II === AE.c) return AE.c;
        const JI = this.idOf(II);
        if (void 0 === JI) throw new Error(`Item ${II} not found in registry`);
        return (0, GE.f)(JI)
      }
      blockNameToBlockId(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (II === AE.c) return 0;
        let iI = this.idOf(II);
        if (void 0 === iI || !this.isBlockId(iI)) {
          const JI = II.indexOf("|"),
            pI = JI > 0 ? (0, GE.e)(II.slice(0, JI)) : void 0;
          iI = void 0 !== pI && this.isBlockId(pI) && (0, qm.rootMetaDescOf)(pI) === II ? pI : void 0
        }
        if (void 0 !== iI) return iI;
        if (!JI) throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(II) {
        return II > 0 && II < this.props.blockFlags.length
      }
      nameOfId(II) {
        return 0 !== II && (0, GE.f)(II) || AE.c
      }
      itemType(II) {
        const JI = II ? this.idOf(II) : void 0;
        if (!JI) return null;
        let iI = this.types.get(JI);
        return void 0 === iI && (iI = Object.freeze({
          id: JI,
          name: (0, GE.f)(JI),
          meta: this.getMetaInfo(JI),
          stackable: oE(this.props, JI),
          type: (0, qm.itemTypeNameOf)(JI),
          clipSize: (0, qm.clipSizeOf)(JI),
          scopeType: (0, qm.scopeTypeOf)(JI),
          showsAimingUi: (0, qm.showsAimingUi)(JI)
        }), this.types.set(JI, iI)), iI
      }
      getItemStat(II, JI) {
        if (bE.c.has(JI)) {
          const iI = "minChargeStateToUse" === JI ? this.getMetaInfo(II).rootName : this.getItemName(II),
            pI = this.options.get((0, bE.e)(iI, JI));
          if (null !== pI && void 0 !== pI) return pI
        }
        return this.defaultStat(II, JI, this.statOf(JI))
      }
      getDisplayName(II) {
        return this.getItemStat(II, "displayName")
      }
      getDefaultItemStat(II, JI) {
        return this.defaultStat(II, JI, this.statOf(JI))
      }
      statOf(II) {
        const JI = sE[II];
        return void 0 === JI && function(II, JI) {
          throw new Error(`ClientApi.${II} is not available yet in the wasm client (${JI})`)
        }(`getItemStat("${II}")`, `a table of the stat: the wasm client answers ${Object.keys(sE).join(", ")}`), JI
      }
      defaultStat(II, JI, iI) {
        const pI = this.idOf(II),
          rI = void 0 === pI ? void 0 : iI(this.props, pI);
        return null !== rI && void 0 !== rI || "displayName" !== JI ? rI : this.getItemName(II)
      }
      getClientOption(II) {
        return this.options.get(II)
      }
      getGunStats(II) {
        return this.getClientOption(`${II}GunStats`)
      }
      watchClientOption(II, JI) {
        return this.options.subscribe(II, JI)
      }
      isSolidBlockId(II) {
        var JI;
        return 0 !== ((null !== (JI = this.props.blockFlags[II]) && void 0 !== JI ? JI : 0) & DI.y.Solid)
      }
      isStackableId(II) {
        return oE(this.props, II)
      }
      isFluidBlockId(II) {
        var JI;
        return 0 !== ((null !== (JI = this.props.blockFlags[II]) && void 0 !== JI ? JI : 0) & DI.y.Fluid)
      }
      canPlaceOverBlockId(II) {
        var JI;
        return 0 !== ((null !== (JI = this.props.blockFlags[II]) && void 0 !== JI ? JI : 0) & DI.y.PlaceOver)
      }
      attachedTopOf(II) {
        var JI;
        return null !== (JI = this.props.blockAttachedTops[II]) && void 0 !== JI ? JI : 0
      }
      isDroplessBlockId(II) {
        return (0, qm.dropsNothing)(II)
      }
    }

    function aE(II, JI) {
      const iI = new Map;
      return (pI, rI) => {
        const mI = JI.idOf(pI),
          EI = void 0 === mI ? null : (pI => {
            let rI = iI.get(pI);
            if (void 0 === rI) {
              const mI = II.queries.salvageRecipe(pI),
                EI = new DataView(II.memory().buffer, II.scratch(), mI),
                gI = [];
              for (let II = 0; II + DI.Nd.BYTES <= mI; II += DI.Nd.BYTES) gI.push(Object.freeze({
                item: JI.nameOfId(DI.Nd.item(EI, II)),
                amt: DI.Nd.amount(EI, II)
              }));
              rI = 0 === gI.length ? null : Object.freeze(gI), iI.set(pI, rI)
            }
            return rI
          })(mI);
        if (null === EI || void 0 === rI) return EI;
        const gI = rI <= 0 ? 1 : rI;
        return EI.map((II => {
          let {
            item: JI,
            amt: iI
          } = II;
          return {
            item: JI,
            amt: iI * gI
          }
        }))
      }
    }
    var OE = iI(41890),
      YE = iI(38988),
      RE = iI(39440),
      QE = iI(12644),
      UE = iI(42223),
      lE = iI(42936),
      vE = iI(56024);
    const zE = -1,
      BE = new Uint8Array(0),
      Ig = new TextEncoder;

    function Jg(II) {
      if (null === II) return null;
      const JI = Ig.encode(II);
      return JI.byteLength < eI.Rc ? JI : JI.subarray(0, eI.Rc - 1)
    }
    class ig {
      constructor(II) {
        this.deps = II, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = zE, this.keyframesSettled = !1, this.reloadFrom = zE
      }
      reloadKeyframes() {
        var II, JI;
        this.keyframesVersion = zE, this.reloadFrom = null !== (II = null === (JI = this.view()) || void 0 === JI ? void 0 : JI.version) && void 0 !== II ? II : zE
      }
      setPlayback(II) {
        const JI = 1 === this.deps.core.rJI(II);
        return JI && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = zE, this.reloadFrom = zE), JI
      }
      async open(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const pI = await this.deps.replay.open(II, JI, iI);
        return "opening" === pI && (this.reloadKeyframes(), this.deps.recorder.prefetch()), pI
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(II)), JI)
      }
      setSpeed(II) {
        this.deps.replay.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.replay.setCameraMode(vE.d.indexOf(II))
      }
      view() {
        var II;
        const JI = DI.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === JI) return this.lastView = null, null;
        const iI = new DataView(this.deps.buffer(), JI, DI.Id.BYTES),
          pI = DI.Id.version(iI, 0),
          rI = this.lastView;
        if (null !== rI && rI.version === pI) return rI;
        const mI = DI.Id.markIn(iI, 0),
          EI = {
            version: pI,
            state: DI.Id.state(iI, 0),
            cameraMode: null !== (II = vE.d[DI.Id.cameraMode(iI, 0)]) && void 0 !== II ? II : "recording",
            Tx: DI.Id.Tx(iI, 0),
            totalTicks: DI.Id.totalTicks(iI, 0),
            speed: DI.Id.speed(iI, 0),
            mark: mI === DI.Ed ? null : {
              inTick: mI,
              outTick: DI.Id.markOut(iI, 0)
            },
            editVersion: DI.Id.editVersion(iI, 0)
          };
        return this.lastView = EI, EI
      }
      keyframes() {
        const II = this.view();
        if (null === II) return [];
        II.version !== this.reloadFrom && (this.reloadFrom = zE);
        const JI = this.reloadFrom === zE && II.state !== eI.vd.Cropping && II.state !== eI.vd.None,
          iI = JI ? II.editVersion : II.version;
        if (iI === this.keyframesVersion && JI === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: pI
        } = this.deps, rI = pI.TII(), mI = pI.Je(), EI = [];
        if (0 !== mI && rI > 0) {
          const II = new DataView(this.deps.buffer(), mI, rI * eI.Fc);
          for (let JI = 0; JI < rI; JI++) {
            const iI = JI * eI.Fc,
              pI = JI => II.getFloat64(iI + JI, !0);
            EI.push({
              Tx: II.getUint32(iI + eI.Nc, !0),
              position: [pI(eI.Lc), pI(eI.Lc + 8), pI(eI.Lc + 16)],
              direction: [pI(eI.Gc), pI(eI.Gc + 8), pI(eI.Gc + 16)],
              easing: [pI(eI.Hc), pI(eI.Hc + 8), pI(eI.Hc + 16), pI(eI.Hc + 24)]
            })
          }
        }
        return this.keyframesVersion = iI, this.keyframesSettled = JI, this.lastKeyframes = EI, EI
      }
      addKeyframe() {
        const II = this.deps.apiView(),
          JI = [DI.v.eye(II, 0, 0), DI.v.eye(II, 0, 1), DI.v.eye(II, 0, 2)];
        return this.deps.replay.addKeyframe(JI, function(II, JI) {
          const iI = Math.cos(JI);
          return [iI * Math.sin(II), -Math.sin(JI), iI * Math.cos(II)]
        }(DI.v.heading(II, 0), DI.v.pitch(II, 0)))
      }
      setKeyframe(II) {
        return this.deps.replay.setKeyframe(II.Tx, Float64Array.from([...II.position, ...II.direction, ...II.easing]))
      }
      moveKeyframe(II, JI) {
        return this.deps.replay.moveKeyframe(II, JI)
      }
      deleteKeyframes(II, JI) {
        return this.deps.replay.deleteKeyframes(II, JI)
      }
      setMark(II) {
        var JI, iI;
        return this.deps.replay.setMark(null !== (JI = null === II || void 0 === II ? void 0 : II.inTick) && void 0 !== JI ? JI : -1, null !== (iI = null === II || void 0 === II ? void 0 : II.outTick) && void 0 !== iI ? iI : -1)
      }
      crop(II, JI) {
        const iI = this.deps.replay.crop(II, JI);
        return iI && this.reloadKeyframes(), iI
      }
      save(II) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(II)
      }
      recorderControl(II) {
        this.deps.recorder.control(II)
      }
      recorderPrefs(II, JI) {
        this.deps.recorder.prefs(II, JI)
      }
      recorderOption(II, JI) {
        const iI = this.deps.cmd();
        return null !== iI && (0, DI.qf)(iI, 0, II, null === JI ? BE : Ig.encode(JI))
      }
      recordFlyingText(II, JI, iI, pI) {
        const rI = this.deps.cmd(),
          mI = Math.max(0, Math.min(4294967295, Math.round(pI)));
        return null !== rI && (0, DI.mf)(rI, 0, JI, iI, mI, Ig.encode(II))
      }
      recordPlayerKilled(II, JI, iI, pI) {
        const rI = this.deps.cmd();
        return null !== rI && (0, DI.tf)(rI, 0, II, JI, Math.max(0, iI), Ig.encode(pI))
      }
      recordKillfeed(II, JI, iI) {
        var pI, rI;
        const mI = this.deps.cmd(),
          EI = function(II) {
            const JI = II.reduce(((II, JI) => {
                var iI;
                return II + um.vb + (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.byteLength) && void 0 !== iI ? iI : 0)
              }), 0),
              iI = new Uint8Array(JI),
              pI = new DataView(iI.buffer);
            let rI = 0;
            for (const EI of II) {
              var mI;
              pI.setUint16(rI, null !== (mI = null === EI || void 0 === EI ? void 0 : EI.byteLength) && void 0 !== mI ? mI : eI.Rc, !0), rI += um.vb, null !== EI && (iI.set(EI, rI), rI += EI.byteLength)
            }
            return iI
          }([Jg(II.name), Jg(II.colour), Jg(JI.name), Jg(JI.colour), Jg(iI)]);
        return null !== mI && (0, DI.pf)(mI, 0, null !== (pI = II.id) && void 0 !== pI ? pI : DI.Qc, null !== (rI = JI.id) && void 0 !== rI ? rI : DI.Qc, EI)
      }
      recorderSession(II, JI) {
        this.deps.recorder.session({
          session: JI,
          lobbyType: II.lobbyType,
          game: II.gameNameWithVariation,
          lobby: II.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.fII()
      }
      filePartDone(II, JI) {
        this.deps.recorder.filePartDone(II, JI)
      }
      fileDone(II) {
        this.deps.recorder.fileDone(II)
      }
    }
    const pg = -2147483648;
    class rg {
      constructor(II) {
        var JI;
        this.deps = II, this.state = Hm.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (JI = II.now) && void 0 !== JI ? JI : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var II, JI, iI;
        return null === (II = null === (JI = (iI = this.deps).live) || void 0 === JI ? void 0 : JI.call(iI)) || void 0 === II || II
      }
      activated(II) {
        var JI, iI;
        this.live && (this.viewerShown(!0 === (null === (JI = (iI = this.deps).viewerOpen) || void 0 === JI ? void 0 : JI.call(iI))), this.deps.client.recorderSession(II, (0, vE.h)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var II, JI;
        this.live && (this.state.recording || !0 !== (null === (II = (JI = this.deps).viewerOpen) || void 0 === II ? void 0 : II.call(JI))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eI.hd.ToggleRecording)) : this.deps.notify(QE.b.appCantSave) : this.deps.notify(QE.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eI.hd.SaveClip) : this.deps.notify(QE.b.appCantSave) : this.deps.notify(QE.b.clippingNotOn)
      }
      viewerShown(II) {
        this.live && this.deps.client.recorderControl(II ? eI.hd.ViewerOpened : eI.hd.ViewerClosed)
      }
      setPrefs(II, JI) {
        if (this.live) {
          const iI = II && this.deps.canDownload();
          iI && this.releaseOptions(), this.deps.client.recorderPrefs(iI, JI)
        }
      }
      setAllOptions(II) {
        var JI;
        this.live && (null === (JI = this.heldOptions) || void 0 === JI || JI.clear(), II.forEach(((II, JI) => {
          this.sendOption(JI, II)
        })))
      }
      setOption(II, JI) {
        this.live && (this.heldOptions ? this.heldOptions.set(II, JI) : this.sendOption(II, JI))
      }
      releaseOptions() {
        const II = this.heldOptions;
        if (II) {
          this.heldOptions = null;
          for (const [JI, iI] of II) this.sendOption(JI, iI)
        }
      }
      sendOption(II, JI) {
        var iI;
        this.deps.client.recorderOption(II, void 0 === JI || null === JI ? null : null !== (iI = JSON.stringify(JI)) && void 0 !== iI ? iI : null)
      }
      recordFlyingText(II, JI, iI, pI) {
        this.live && this.deps.client.recordFlyingText(II, JI, iI, pI)
      }
      recordPlayerKilled(II, JI, iI, pI) {
        this.live && this.deps.client.recordPlayerKilled(II, JI, iI, pI)
      }
      recordKillfeed(II, JI, iI) {
        this.live && this.deps.client.recordKillfeed(II, JI, iI)
      }
      Tx() {
        let II = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, II = {
            ...II,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const JI = Math.floor((this.now() - this.recordingSince) / 1e3);
          JI !== II.seconds && (II = {
            ...II,
            seconds: JI
          })
        }
        this.set(II)
      }
      onEvent(II) {
        var JI, iI;
        const {
          notify: pI
        } = this.deps, rI = QE.b;
        switch (II.what) {
          case eI.ed.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), pI(rI.recordingStarted);
            break;
          case eI.ed.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && pI(rI.recordingStopped), this.saveState(eI.nd.Recording, "saving");
            break;
          case eI.ed.RecordingDiscarded:
            this.stopRecording(), pI(rI.recordingDiscarded);
            break;
          case eI.ed.RecordingTurnedOff:
            this.stopRecording(), pI(rI.recordingTurnedOff);
            break;
          case eI.ed.LimitReached:
            this.deps.canDownload() && pI(rI.limitReached);
            break;
          case eI.ed.ClipSaved:
            this.saveState(eI.nd.Clip, "saving");
            break;
          case eI.ed.ClipEmpty:
            pI(rI.clipEmpty);
            break;
          case eI.ed.ClippingNotOn:
            pI(rI.clippingNotOn);
            break;
          case eI.ed.Disallowed:
            pI(rI.disallowed);
            break;
          case eI.ed.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case eI.ed.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case eI.ed.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case eI.ed.SaveBusy:
            null === (JI = (iI = this.deps).onSaveState) || void 0 === JI || JI.call(iI, II.kind, "busy"), pI(rI.saveBusy);
            break;
          case eI.ed.CloseViewerFirst:
            pI(rI.closeViewerFirst)
        }
      }
      fileReady(II, JI) {
        if (!this.deps.canDownload()) return this.saveState(II, "failed"), void this.deps.notify(QE.b.appCantSave);
        this.deps.download(JI), this.saveState(II, "done"), this.deps.notify(II === eI.nd.Clip ? QE.b.clipSaved : QE.b.recordingSaved)
      }
      failed(II) {
        this.saveState(II, "failed"), this.deps.notify(II === eI.nd.Clip ? QE.b.clipFailed : QE.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Hm.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(II, JI) {
        var iI, pI;
        null === (iI = (pI = this.deps).onSaveState) || void 0 === iI || iI.call(pI, II, JI)
      }
      set(II) {
        II !== this.state && (this.state = II, this.deps.onState(II))
      }
    }
    const mg = new TextDecoder;

    function Eg(II, JI, iI, pI) {
      const rI = [];
      for (let mI = 0; mI < pI; mI++) {
        if (JI + um.vb > iI) return null;
        const pI = II.getUint16(JI, !0);
        if (JI += um.vb, pI !== eI.Rc) {
          if (JI + pI > iI) return null;
          rI.push(mg.decode(new Uint8Array(II.buffer, II.byteOffset + JI, pI))), JI += pI
        } else rI.push(null)
      }
      return JI === iI ? rI : null
    }

    function gg(II, JI) {
      let iI = new DataView(new ArrayBuffer(0)),
        pI = !0;
      const rI = {
        replayFailed: (JI, iI, pI) => {
          II.replayFailed({
            reason: JI,
            code: iI,
            version: pI
          })
        },
        replayOption: (JI, rI, mI, EI) => {
          const gI = function(II, JI, iI, pI) {
            switch (JI) {
              case eI.od.Cleared:
                return 0 === pI ? null : void 0;
              case eI.od.Text:
                return mg.decode(new Uint8Array(II.buffer, II.byteOffset + iI, pI));
              case eI.od.Int:
                return pI === Int32Array.BYTES_PER_ELEMENT ? II.getInt32(iI, !0) : void 0;
              case eI.od.Double:
                return pI === Float64Array.BYTES_PER_ELEMENT ? II.getFloat64(iI, !0) : void 0;
              default:
                return
            }
          }(iI, rI, mI, EI);
          void 0 !== gI ? II.replayOption({
            key: JI,
            value: gI
          }) : pI = !1
        },
        replayUiEvent: (JI, rI, mI, EI, gI, wI) => {
          const MI = function(II, JI, iI, pI, rI, mI, EI) {
            const gI = mI + EI;
            switch (JI) {
              case eI.rd.FlyingText: {
                const EI = Eg(II, mI, gI, 1);
                return null !== EI && null !== EI[0] ? {
                  what: JI,
                  rI: iI,
                  pI: pI,
                  angle: rI,
                  contentJson: EI[0]
                } : null
              }
              case eI.rd.PlayerKilled: {
                const pI = Eg(II, mI, gI, 3);
                return pI ? {
                  what: JI,
                  killstreak: iI,
                  dead: pI[0],
                  killer: pI[1],
                  withItem: pI[2]
                } : null
              }
              case eI.rd.Killfeed: {
                const iI = Eg(II, mI, gI, 7);
                return iI ? {
                  what: JI,
                  killerId: iI[0],
                  killerName: iI[1],
                  killerColour: iI[2],
                  victimId: iI[3],
                  victimName: iI[4],
                  victimColour: iI[5],
                  withItem: iI[6]
                } : null
              }
              default:
                return null
            }
          }(iI, JI, rI, mI, EI, gI, wI);
          null !== MI ? II.replayUiEvent(MI) : pI = !1
        },
        replayFilePart: (iI, rI, mI, EI) => {
          const gI = JI();
          mI + EI > gI.byteLength ? pI = !1 : II.filePart(iI, rI, new Uint8Array(gI, mI, EI).slice())
        },
        replayFileReady: (JI, iI, pI, rI) => {
          II.fileReady({
            save: JI,
            kind: iI,
            parts: pI,
            bytes: rI
          })
        },
        recorderEvent: (JI, iI, pI) => {
          II.recorderEvent({
            what: JI,
            kind: iI,
            save: pI
          })
        },
        replayOpened: (JI, pI, rI) => {
          II.replayOpened(mg.decode(new Uint8Array(iI.buffer, iI.byteOffset + pI, rI)))
        }
      };
      return (II, JI, mI, EI) => !(II < eI.Q.ReplayFailed || II > eI.Q.RecorderEvent) && (iI = JI, pI = !0, (0, DI.ee)(II, JI, mI, EI, rI) && pI)
    }

    function wg(II) {
      let JI = null;
      const iI = gg(II, (() => {
        if (null === JI) throw new Error("a recorder event read outside recorderEventReader's call");
        return JI.buffer
      }));
      return (II, pI) => {
        JI = pI;
        try {
          ! function(II, JI) {
            const iI = II.slice(),
              pI = new DataView(iI.buffer);
            for (let rI = 0; rI < iI.byteLength;) {
              if (rI + eI.O > iI.byteLength) throw new Error(`the recorder module's events end mid-head at ${rI}`);
              const II = pI.getUint32(rI, !0),
                mI = 65535 & II,
                EI = II >>> 16,
                gI = rI + eI.O;
              if (gI + EI > iI.byteLength || !JI(mI, pI, gI, EI)) throw new Error(`the recorder module wrote a malformed event ${mI} (${EI} bytes) at ${rI}`);
              rI = gI + (0, eI.De)(EI)
            }
          }(II, iI)
        } finally {
          JI = null
        }
      }
    }
    class Mg {
      constructor(II, JI) {
        this.acks = II, this.handlers = JI, this.parts = new Map
      }
      onPart(II, JI, iI) {
        let pI = this.parts.get(II);
        pI || (pI = [], this.parts.set(II, pI)), pI[JI] = iI, this.acks.filePartDone(II, JI)
      }
      onReady(II) {
        var JI;
        const iI = null !== (JI = this.parts.get(II.save)) && void 0 !== JI ? JI : [];
        this.parts.delete(II.save);
        const pI = function(II, JI, iI) {
          if (II.length !== JI) return null;
          let pI = 0;
          for (let EI = 0; EI < JI; EI++) {
            if (void 0 === II[EI]) return null;
            pI += II[EI].byteLength
          }
          if (pI !== iI) return null;
          if (1 === JI) return II[0];
          const rI = new Uint8Array(iI);
          let mI = 0;
          for (const EI of II) rI.set(EI, mI), mI += EI.byteLength;
          return rI
        }(iI, II.parts, II.bytes);
        this.acks.fileDone(II.save), null === pI ? this.handlers.fileIncomplete(II.save, II.kind) : this.handlers.fileReady(II.save, II.kind, pI)
      }
      onDiscarded(II) {
        this.parts.delete(II)
      }
    }

    function ug() {
      return iI.e(88).then((() => iI(66616)))
    }
    class xg {
      constructor(II) {
        var JI;
        this.deps = II, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: iI
        } = II;
        this.recorder = new rg({
          client: iI,
          live: () => {
            var II;
            return !0 !== (null === (II = this.viewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          viewerOpen: II.viewerOpen,
          notify: II.notify,
          download: JI => {
            var iI;
            null === (iI = II.download) || void 0 === iI || iI.call(II, JI)
          },
          canDownload: null !== (JI = II.canDownload) && void 0 !== JI ? JI : () => !0,
          onState: II.onRecorderState,
          onSaveState: II.onSaveState
        }), this.parts = new Mg(iI, {
          fileReady: (II, JI, iI) => {
            var pI;
            JI === eI.nd.Edited ? null === (pI = this.viewer) || void 0 === pI || pI.saveDone(iI) : this.recorder.fileReady(JI, iI)
          },
          fileIncomplete: (II, JI) => {
            this.saveFailed(JI)
          }
        });
        const pI = {
          replayFailed: II => {
            var JI;
            null === (JI = this.viewer) || void 0 === JI || JI.onFailed(II)
          },
          replayOption: JI => {
            var iI;
            null === (iI = II.onReplayOption) || void 0 === iI || iI.call(II, JI)
          },
          replayUiEvent: JI => {
            var iI;
            null === (iI = II.onReplayUiEvent) || void 0 === iI || iI.call(II, JI)
          },
          filePart: (II, JI, iI) => {
            this.parts.onPart(II, JI, iI)
          },
          fileReady: II => {
            this.parts.onReady(II)
          },
          replayOpened: JI => {
            var iI;
            null === (iI = II.onReplayOpened) || void 0 === iI || iI.call(II, JI)
          },
          recorderEvent: II => {
            var JI;
            switch (II.what) {
              case eI.ed.FileDiscarded:
                this.parts.onDiscarded(II.save);
                break;
              case eI.ed.SaveFailed:
                this.saveFailed(II.kind);
                break;
              case eI.ed.SaveBusy:
                if (null !== (JI = this.viewer) && void 0 !== JI && JI.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(II);
                break;
              default:
                this.recorder.onEvent(II)
            }
          }
        };
        this.sink = function(II, JI) {
          return {
            onReplayEvent: gg(II, JI)
          }
        }(pI, II.buffer), this.recorderEvents = wg(pI)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var II;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (II = this.deps.loadViewer) && void 0 !== II ? II : ug)().catch((II => {
          throw this.viewerChunk = null, II
        })), this.viewerChunk.then((II => (this.viewer ??= new II.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var II, JI;
            null === (II = (JI = this.deps).onViewerChange) || void 0 === II || II.call(JI)
          }
        }), this.viewer))))
      }
      activated(II) {
        this.recorder.activated(II)
      }
      afterFrame(II) {
        try {
          II > 0 && this.recorder.Tx()
        } finally {
          var JI;
          null === (JI = this.viewer) || void 0 === JI || JI.afterFrame()
        }
      }
      end() {
        var II;
        null === (II = this.viewer) || void 0 === II || II.end()
      }
      saveFailed(II) {
        var JI;
        II === eI.nd.Edited ? null === (JI = this.viewer) || void 0 === JI || JI.saveFailed(!1) : this.recorder.failed(II)
      }
    }
    var kg = iI(44207),
      eg = iI(44227),
      Pg = iI(7869),
      Dg = iI(44411);
    class Lg {
      constructor(II) {
        this.deps = II, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(II, JI) {
        if (!this.deps.live() || 0 === II && 0 === JI) return;
        const iI = (0, yi.r)(0, performance.now()),
          pI = this.deps.dragScale();
        (0, Dg.m)((() => {
          (0, yi.w)(eI.ub.MouseDown, 0, 0, 0, iI), (0, yi.w)(eI.ub.MouseMove, 0, II * pI, JI * pI, 0), (0, yi.w)(eI.ub.MouseUp, 0, 0, 0, iI)
        }))
      }
      move(II) {
        var JI, iI;
        this.analogue[0] = null !== (JI = null === II || void 0 === II ? void 0 : II.x) && void 0 !== JI ? JI : 0, this.analogue[1] = null !== (iI = null === II || void 0 === II ? void 0 : II.y) && void 0 !== iI ? iI : 0, this.send()
      }
      holdVertical(II, JI) {
        const iI = "freeCamUp" === II ? DI.Sb.Up : DI.Sb.Down;
        this.keys = JI ? this.keys | iI : this.keys & ~iI, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const II = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== II && !(0, DI.xe)(II, 0, this.analogue, this.keys)
      }
    }
    var Xg = iI(6623),
      Hg = iI(1177),
      qg = iI(114),
      hg = iI(12679),
      Zg = iI(38894),
      Kg = iI(12516),
      yg = iI(5879);

    function cg() {
      const II = zi.d.get("clientEscMenuOptions"),
        JI = (0, Hg.u)(II);
      return {
        mouse: (0, qg.isMobile)() ? JI : II.mouseSensitivity,
        touch: JI,
        fovPercent: (0, Hg.n)(II)
      }
    }

    function ng() {
      const II = (0, hg.e)(),
        JI = cg().mouse;
      return JI > 0 ? II / JI : 1
    }

    function Cg(II) {
      const JI = () => {
        II.setSoundPrefs(zi.d.get("soundVolume"), zi.d.get("soundOnFromAd"))
      };
      let iI = null;
      const pI = () => {
        const {
          showFog: JI,
          enableLighting: pI,
          fogChunkDistance: rI,
          chunkFadeIn: mI
        } = zi.d.get("clientEscMenuOptions"), EI = {
          showFog: JI,
          lighting: pI,
          fogChunks: rI,
          chunkFade: mI,
          cellLight: (0, Xg.f)("cellLight") ? (0, Xg.f)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        iI && (0, eI.le)(iI) === (0, eI.le)(EI) && iI.fogChunks === rI || (iI = EI, II.setEnvPrefs(iI))
      };
      let rI = null;
      const EI = () => {
        const JI = function() {
          const II = zi.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: zi.d.get("areNametagsHidden"),
            crouchToggle: II.crouchIsToggle,
            bhopDisabled: II.disableBunnyHopping,
            disableBobbing: II.disableBobbing,
            ezTowering: II.ezTowering,
            ezBridging: II.ezBridging,
            showChunkBorders: II.showChunkBorders,
            touchWalk: !(0, Kg.i)(),
            edgeGuard: II.touchEdgeGuard,
            nametagCutDistance: (0, Zg.f)(),
            plainOthers: (0, yg.m)()
          }
        }();
        (0, mI.yd)(rI, JI) || (rI = JI, II.setUiPrefs(JI))
      };
      let wI = null;
      const MI = () => {
        const JI = cg();
        (0, mI.yd)(wI, JI) || (wI = JI, II.setLookPrefs(JI))
      };
      JI(), pI(), EI(), MI();
      const uI = [(0, gI.r)("appManagerUpdated|soundVolume", JI), (0, gI.r)("appManagerUpdated|soundOnFromAd", JI), (0, gI.r)("appManagerUpdated|clientEscMenuOptions", (() => {
        pI(), EI(), MI()
      })), (0, gI.r)(Kg.e, EI), (0, gI.r)("appManagerUpdated|enabledDebugFeatures", pI), (0, gI.r)("appManagerUpdated|areNametagsHidden", EI), (0, gI.r)("appManagerUpdated|showDistantNametags", EI), (0, Hg.y)(MI)];
      return () => {
        for (const II of uI) II()
      }
    }
    var Fg = iI(44388),
      Ng = iI(44390);
    var Ag = (0, Ng.d)("lend"),
      Vg = (0, Ng.d)("starting"),
      bg = (0, Ng.d)("generation"),
      Wg = (0, Ng.d)("end");
    class Gg {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, Wg, {
          value: jg
        }), Object.defineProperty(this, Ag, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bg, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Fg.e)(this, Ag)[Ag] || (0, Fg.e)(this, Vg)[Vg]
      }
      async start(II) {
        if (this.active) return "busy";
        const JI = (0, Fg.e)(this, bg)[bg];
        (0, Fg.e)(this, Vg)[Vg] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Fg.e)(this, Vg)[Vg] = !1
        }
        if (JI !== (0, Fg.e)(this, bg)[bg]) return "refused";
        const iI = this.deps.beginSave();
        if (!iI) return "refused";
        const pI = Number(BigInt.asUintN(32, II)),
          rI = Number(BigInt.asUintN(32, II >> 32n));
        let mI = "refused";
        return this.deps.recorderCall(((II, JI) => {
          const EI = iI.editState,
            gI = II.stage(EI.length);
          0 !== gI ? (new Uint8Array(JI.buffer, gI, EI.length).set(EI), II.BJI(iI.headLen, pI, rI) && (mI = "sealing")) : mI = "tooLarge"
        }), !0), "sealing" !== mI ? (iI.end(), mI) : ((0, Fg.e)(this, Ag)[Ag] = iI, "sealing")
      }
      beforeRecorderStep() {
        const II = (0, Fg.e)(this, Ag)[Ag];
        if (!II) return null;
        let JI = -1,
          iI = 0;
        if (!this.deps.recorderCall((II => {
            JI = II.IiI(), JI > 0 && (iI = II.JiI())
          }))) return (0, Fg.e)(this, Wg)[Wg](II, "stopped");
        if (JI < 0) return (0, Fg.e)(this, Wg)[Wg](II, "read");
        if (0 === JI) return null;
        const pI = II.head(iI, JI);
        let rI = !1;
        if (pI && this.deps.recorderCall(((II, iI) => {
            const mI = II.stage(JI);
            0 !== mI && (new Uint8Array(iI.buffer, mI, JI).set(pI), rI = !0)
          }), !0), rI) return null;
        const mI = II.givenUp();
        this.deps.recorderCall((II => {
          II.iiI()
        }));
        const EI = (0, Fg.e)(this, Wg)[Wg](II, mI ? "givenUp" : "stopped");
        return mI && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), EI
      }
      stop() {
        (0, Fg.e)(this, bg)[bg]++;
        const II = (0, Fg.e)(this, Ag)[Ag];
        II && (this.deps.recorderCall((II => {
          II.iiI()
        })), (0, Fg.e)(this, Wg)[Wg](II, "stopped"))
      }
    }

    function jg(II, JI) {
      return (0, Fg.e)(this, Ag)[Ag] = null, II.end(), JI
    }

    function og(II, JI) {
      const iI = new Uint8Array(4),
        pI = new DataView(iI.buffer);
      return pI.setUint8(0, II ? 1 : 0), pI.setUint16(2, Math.max(0, Math.min(65535, Math.round(JI))), !0), iI
    }

    function fg(II, JI) {
      return II > function(II) {
        return 16777216 + 314572.8 * Math.max(0, II)
      }(JI) + 33554432
    }
    let sg = null;

    function tg(II) {
      return sg ??= async function(II) {
        const JI = II.loadInFlight();
        JI && await JI.catch((() => {}));
        if (II.trapped()) return "trapped";
        if (II.busy() || !fg(II.memoryBytes(), II.clipSeconds())) return "Px";
        II.unload();
        let iI = !1;
        try {
          iI = await II.load()
        } catch {
          iI = !1
        }
        if (!iI) return II.trapped() ? "trapped" : II.De() ? "De" : "failed";
        return "recycled"
      }(II).finally((() => {
        sg = null
      })), sg
    }
    const Sg = "Replay recording couldn't load, so try again.",
      Tg = "Replay recording stopped working, so reload the page to record replays again.",
      dg = new Set([eI.hd.ToggleRecording, eI.hd.SaveClip]);
    var ag = (0, Ng.d)("bindings"),
      Og = (0, Ng.d)("module"),
      Yg = (0, Ng.d)("memory"),
      Rg = (0, Ng.d)("trapped"),
      Qg = (0, Ng.d)("De"),
      Ug = (0, Ng.d)("recycleDue"),
      lg = (0, Ng.d)("loading"),
      vg = (0, Ng.d)("generation"),
      zg = (0, Ng.d)("viewDrawn"),
      Bg = (0, Ng.d)("clip"),
      Iw = (0, Ng.d)("session"),
      Jw = (0, Ng.d)("control"),
      iw = (0, Ng.d)("deferred"),
      pw = (0, Ng.d)("coreU8"),
      rw = (0, Ng.d)("coreU32"),
      mw = (0, Ng.d)("moduleU8"),
      Ew = (0, Ng.d)("edited"),
      gw = (0, Ng.d)("sendSession"),
      ww = (0, Ng.d)("checkNotInEvents"),
      Mw = (0, Ng.d)("clipping"),
      uw = (0, Ng.d)("busy"),
      xw = (0, Ng.d)("use"),
      kw = (0, Ng.d)("ensureLoaded"),
      ew = (0, Ng.d)("loadOnce"),
      Pw = (0, Ng.d)("recycleAfterStep"),
      Dw = (0, Ng.d)("settleRecycle"),
      Lw = (0, Ng.d)("load"),
      Xw = (0, Ng.d)("attach"),
      Hw = (0, Ng.d)("resendHeld"),
      qw = (0, Ng.d)("recycle"),
      hw = (0, Ng.d)("send"),
      Zw = (0, Ng.d)("unload"),
      Kw = (0, Ng.d)("dropModule"),
      yw = (0, Ng.d)("coreBytes"),
      nw = (0, Ng.d)("coreWords"),
      Cw = (0, Ng.d)("moduleBytes"),
      Fw = (0, Ng.d)("loadFailed"),
      Nw = (0, Ng.d)("call"),
      Aw = (0, Ng.d)("guard"),
      Vw = (0, Ng.d)("trapOn");
    class bw {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, Vw, {
          value: iM
        }), Object.defineProperty(this, Aw, {
          value: JM
        }), Object.defineProperty(this, Nw, {
          value: IM
        }), Object.defineProperty(this, Fw, {
          value: Bw
        }), Object.defineProperty(this, Cw, {
          value: zw
        }), Object.defineProperty(this, nw, {
          value: vw
        }), Object.defineProperty(this, yw, {
          value: lw
        }), Object.defineProperty(this, Kw, {
          value: Uw
        }), Object.defineProperty(this, Zw, {
          value: Qw
        }), Object.defineProperty(this, hw, {
          value: Rw
        }), Object.defineProperty(this, qw, {
          value: Yw
        }), Object.defineProperty(this, Hw, {
          value: Ow
        }), Object.defineProperty(this, Xw, {
          value: aw
        }), Object.defineProperty(this, Lw, {
          value: dw
        }), Object.defineProperty(this, Dw, {
          value: Tw
        }), Object.defineProperty(this, Pw, {
          value: Sw
        }), Object.defineProperty(this, ew, {
          value: tw
        }), Object.defineProperty(this, kw, {
          value: sw
        }), Object.defineProperty(this, xw, {
          value: fw
        }), Object.defineProperty(this, uw, {
          value: ow
        }), Object.defineProperty(this, Mw, {
          value: jw
        }), Object.defineProperty(this, ww, {
          value: Gw
        }), Object.defineProperty(this, gw, {
          value: Ww
        }), Object.defineProperty(this, ag, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Og, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Qg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Ug, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Bg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Iw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mw, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ew, {
          writable: !0,
          value: void 0
        }), (0, Fg.e)(this, Ew)[Ew] = new Gg({
          ensureLoaded: () => (0, Fg.e)(this, kw)[kw](),
          recorderCall: (II, JI) => {
            JI && (0, Fg.e)(this, ww)[ww]("an edited save's stage");
            const iI = (0, Fg.e)(this, Nw)[Nw](((JI, iI) => (II(JI, iI), !0)));
            return null !== iI && void 0 !== iI && iI
          },
          beginSave: II.beginSave,
          givenUp: II.givenUp
        })
      }
      get active() {
        return null !== (0, Fg.e)(this, Og)[Og]
      }
      get trapped() {
        return (0, Fg.e)(this, Rg)[Rg]
      }
      get loading() {
        return null !== (0, Fg.e)(this, lg)[lg]
      }
      prefetch() {
        (0, Fg.e)(this, Qg)[Qg] || (0, Fg.e)(this, Rg)[Rg] || (0, Fg.e)(this, Og)[Og] || (0, Fg.e)(this, lg)[lg] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Fg.e)(this, zg)[zg] = !0, (0, Fg.e)(this, Mw)[Mw]() && (0, Fg.e)(this, xw)[xw]()
      }
      prefs(II, JI) {
        (0, Fg.e)(this, Bg)[Bg] = {
          on: II,
          seconds: JI
        }, (0, Fg.e)(this, hw)[hw](eI.cd.Prefs, og(II, JI)), II && (0, Fg.e)(this, zg)[zg] && (0, Fg.e)(this, xw)[xw]()
      }
      control(II) {
        const JI = function(II) {
          return new Uint8Array([II, 0, 0, 0])
        }(II);
        if (dg.has(II)) {
          if (!(0, Fg.e)(this, Rg)[Rg]) return (0, Fg.e)(this, Og)[Og] ? void(0, Fg.e)(this, hw)[hw](eI.cd.Control, JI) : ((0, Fg.e)(this, Jw)[Jw] = JI, void(0, Fg.e)(this, xw)[xw]());
          this.deps.failed(Tg)
        } else(0, Fg.e)(this, Qg)[Qg] || this.deps.coreCommand(eI.cd.Control, JI)
      }
      session(II) {
        (0, Fg.e)(this, Iw)[Iw] = II, (0, Fg.e)(this, gw)[gw](II)
      }
      filePartDone(II, JI) {
        (0, Fg.e)(this, hw)[hw](eI.cd.FilePartDone, function(II, JI) {
          const iI = new Uint8Array(8),
            pI = new DataView(iI.buffer);
          return pI.setUint32(0, II, !0), pI.setUint32(4, JI, !0), iI
        }(II, JI))
      }
      fileDone(II) {
        return (0, Fg.e)(this, hw)[hw](eI.cd.FileDone, function(II) {
          const JI = new Uint8Array(4);
          return new DataView(JI.buffer).setUint32(0, II, !0), JI
        }(II)), (0, Fg.e)(this, Pw)[Pw]()
      }
      saveEdited(II) {
        return (0, Fg.e)(this, ww)[ww]("saveEdited"), (0, Fg.e)(this, Ew)[Ew].start(II)
      }
      afterFrame() {
        if (!(0, Fg.e)(this, Og)[Og]) return;
        "read" === (0, Fg.e)(this, Ew)[Ew].beforeRecorderStep() && (0, Fg.e)(this, Pw)[Pw]();
        const II = (0, Fg.e)(this, Ug)[Ug];
        (0, Fg.e)(this, Ug)[Ug] = null;
        const JI = (0, Fg.e)(this, Og)[Og],
          iI = (0, Fg.e)(this, Yg)[Yg];
        if (!JI || !iI) return void(null === II || void 0 === II || II.resolve((0, Fg.e)(this, Rg)[Rg] ? "trapped" : "Px"));
        const {
          core: pI
        } = this.deps, rI = pI.jII(2);
        let mI, EI, gI, wI, MI = 0,
          uI = 0;
        if (0 !== rI) {
          var xI, kI;
          const II = (0, Fg.e)(this, nw)[nw]();
          MI = null !== (xI = II[rI >>> 2]) && void 0 !== xI ? xI : 0, uI = null !== (kI = II[1 + (rI >>> 2)]) && void 0 !== kI ? kI : 0
        }
        try {
          if (uI > 0) {
            const II = JI.feed(uI);
            0 !== II && (0, Fg.e)(this, Cw)[Cw](iI).set((0, Fg.e)(this, yw)[yw]().subarray(MI, MI + uI), II)
          }
          mI = JI.step(), EI = JI.miI(), gI = JI.EiI(), wI = JI.giI()
        } catch (eI) {
          if (!(0, Fg.e)(this, Vw)[Vw](eI)) throw null === II || void 0 === II || II.resolve("Px"), eI;
          return void(null === II || void 0 === II || II.resolve("trapped"))
        }
        if (mI > 0) {
          const II = pI.WII(2, mI);
          0 !== II && (0, Fg.e)(this, yw)[yw]().set((0, Fg.e)(this, Cw)[Cw](iI).subarray(EI, EI + mI), II)
        }
        if (gI > 0) {
          (0, Fg.e)(this, iw)[iw] = [];
          try {
            this.deps.events(new Uint8Array(iI.buffer, wI, gI), iI)
          } catch (eI) {
            throw null === II || void 0 === II || II.resolve("Px"), eI
          } finally {
            const II = (0, Fg.e)(this, iw)[iw];
            (0, Fg.e)(this, iw)[iw] = null;
            for (const [JI, iI] of II)(0, Fg.e)(this, hw)[hw](JI, iI)
          }
        }
        if (!(0, Fg.e)(this, Mw)[Mw]() && !(0, Fg.e)(this, uw)[uw]()) return (0, Fg.e)(this, Zw)[Zw](), void(null === II || void 0 === II || II.resolve("Px"));
        null === II || void 0 === II || II.resolve((0, Fg.e)(this, qw)[qw]())
      }
      dispose() {
        (0, Fg.e)(this, Qg)[Qg] = !0, (0, Fg.e)(this, Zw)[Zw]()
      }
    }

    function Ww(II) {
      (0, Fg.e)(this, hw)[hw](eI.cd.Session, function(II) {
        const JI = new TextEncoder,
          iI = JI.encode(II.game).subarray(0, 65535),
          pI = JI.encode(II.lobby).subarray(0, 65535),
          rI = new Uint8Array(22 + iI.length + 2 + pI.length),
          mI = new DataView(rI.buffer);
        mI.setFloat64(0, II.unixMs, !0), mI.setBigUint64(8, BigInt.asUintN(64, II.session), !0), mI.setUint8(16, II.lobbyType);
        let EI = 20;
        for (const gI of [iI, pI]) mI.setUint16(EI, gI.length, !0), rI.set(gI, EI + 2), EI += 2 + gI.length;
        return rI
      }({
        ...II,
        unixMs: this.deps.unixNow()
      }))
    }

    function Gw(II) {
      false
    }

    function jw() {
      var II, JI;
      return null !== (II = null === (JI = (0, Fg.e)(this, Bg)[Bg]) || void 0 === JI ? void 0 : JI.on) && void 0 !== II && II
    }

    function ow() {
      const II = (0, Fg.e)(this, Og)[Og];
      let JI = !0;
      if (II) try {
        JI = II.busy()
      } catch (iI) {
        if (!(0, Fg.e)(this, Vw)[Vw](iI)) throw iI
      }
      return JI || (0, Fg.e)(this, Ew)[Ew].active
    }
    async function fw() {
      !(0, Fg.e)(this, Qg)[Qg] && this.deps.allowed() ? await (0, Fg.e)(this, kw)[kw]() : (0, Fg.e)(this, Jw)[Jw] = null
    }

    function sw() {
      return (0, Fg.e)(this, Rg)[Rg] || (0, Fg.e)(this, Qg)[Qg] ? Promise.resolve(!1) : (0, Fg.e)(this, Og)[Og] ? Promise.resolve(!0) : ((0, Fg.e)(this, lg)[lg] ??= (0, Fg.e)(this, ew)[ew](), (0, Fg.e)(this, lg)[lg])
    }
    async function tw() {
      let II = !1;
      try {
        return II = await (0, Fg.e)(this, Lw)[Lw](), II
      } finally {
        II || ((0, Fg.e)(this, Jw)[Jw] = null), (0, Fg.e)(this, lg)[lg] = null
      }
    }

    function Sw() {
      if (!(0, Fg.e)(this, Og)[Og]) return Promise.resolve((0, Fg.e)(this, Rg)[Rg] ? "trapped" : "Px");
      if (!(0, Fg.e)(this, Ug)[Ug]) {
        let II = () => {};
        const JI = new Promise((JI => {
          II = JI
        }));
        (0, Fg.e)(this, Ug)[Ug] = {
          promise: JI,
          resolve: II
        }
      }
      return (0, Fg.e)(this, Ug)[Ug].promise
    }

    function Tw(II) {
      const JI = (0, Fg.e)(this, Ug)[Ug];
      (0, Fg.e)(this, Ug)[Ug] = null, null === JI || void 0 === JI || JI.resolve(II)
    }
    async function dw() {
      let II = (0, Fg.e)(this, ag)[ag];
      if (!II) {
        const JI = (0, Fg.e)(this, vg)[vg];
        try {
          II = await this.deps.load()
        } catch (iI) {
          return JI === (0, Fg.e)(this, vg)[vg] && await (0, Fg.e)(this, Fw)[Fw](iI), !1
        }
        if (JI !== (0, Fg.e)(this, vg)[vg]) return this.deps.unload(), !1;
        const pI = II,
          rI = (0, Fg.e)(this, Aw)[Aw]((() => pI.dII()));
        if (void 0 === rI) return !1;
        const mI = this.deps.core.aII();
        if (rI !== mI) return await (0, Fg.e)(this, Fw)[Fw](new Error(`recorder port version ${rI}, the core's ${mI}`)), !1;
        (0, Fg.e)(this, ag)[ag] = II
      }
      const JI = II;
      try {
        if (!(0, Fg.e)(this, Aw)[Aw]((() => ((0, Fg.e)(this, Og)[Og] = new JI.wiI, (0, Fg.e)(this, Yg)[Yg] = JI.piI(), !0)))) return !1;
        (0, Fg.e)(this, Hw)[Hw]();
        const II = (0, Fg.e)(this, Jw)[Jw];
        return (0, Fg.e)(this, Jw)[Jw] = null, II && (0, Fg.e)(this, hw)[hw](eI.cd.Control, II), (0, Fg.e)(this, Xw)[Xw]()
      } catch (iI) {
        return (0, Fg.e)(this, Zw)[Zw](), await (0, Fg.e)(this, Fw)[Fw](iI), !1
      }
    }

    function aw() {
      return this.deps.core.GII(0), 1 === this.deps.core.GII(1) || ((0, Fg.e)(this, Zw)[Zw](), this.deps.failed(Sg), !1)
    }

    function Ow() {
      (0, Fg.e)(this, Bg)[Bg] && (0, Fg.e)(this, hw)[hw](eI.cd.Prefs, og((0, Fg.e)(this, Bg)[Bg].on, (0, Fg.e)(this, Bg)[Bg].seconds)), (0, Fg.e)(this, Iw)[Iw] && (0, Fg.e)(this, gw)[gw]((0, Fg.e)(this, Iw)[Iw])
    }

    function Yw() {
      return tg({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var II, JI;
          return null !== (II = null === (JI = (0, Fg.e)(this, Bg)[Bg]) || void 0 === JI ? void 0 : JI.seconds) && void 0 !== II ? II : 0
        },
        trapped: () => (0, Fg.e)(this, Rg)[Rg],
        busy: () => (0, Fg.e)(this, uw)[uw](),
        loadInFlight: () => (0, Fg.e)(this, lg)[lg],
        De: () => (0, Fg.e)(this, Qg)[Qg],
        unload: () => {
          (0, Fg.e)(this, Zw)[Zw]()
        },
        load: () => (0, Fg.e)(this, kw)[kw]()
      })
    }

    function Rw(II, JI) {
      (0, Fg.e)(this, iw)[iw] ? (0, Fg.e)(this, iw)[iw].push([II, JI]): (0, Fg.e)(this, Nw)[Nw](((iI, pI) => {
        const rI = iI.riI(JI.length);
        0 !== rI && (new Uint8Array(pI.buffer, rI, JI.length).set(JI), iI.command(II, JI.length))
      }))
    }

    function Qw() {
      (0, Fg.e)(this, vg)[vg]++, (0, Fg.e)(this, Dw)[Dw]("Px"), (0, Fg.e)(this, Ew)[Ew].stop(), this.deps.core.GII(0), (0, Fg.e)(this, Kw)[Kw](), (0, Fg.e)(this, Rg)[Rg] || ((0, Fg.e)(this, ag)[ag] = null, this.deps.unload())
    }

    function Uw() {
      (0, Fg.e)(this, Nw)[Nw]((II => {
        II.free()
      })), (0, Fg.e)(this, Og)[Og] = null, (0, Fg.e)(this, Yg)[Yg] = null, (0, Fg.e)(this, mw)[mw] = null
    }

    function lw() {
      var II;
      const JI = this.deps.coreBuffer();
      return (null === (II = (0, Fg.e)(this, pw)[pw]) || void 0 === II ? void 0 : II.buffer) !== JI && ((0, Fg.e)(this, pw)[pw] = new Uint8Array(JI)), (0, Fg.e)(this, pw)[pw]
    }

    function vw() {
      var II;
      const JI = this.deps.coreBuffer();
      return (null === (II = (0, Fg.e)(this, rw)[rw]) || void 0 === II ? void 0 : II.buffer) !== JI && ((0, Fg.e)(this, rw)[rw] = new Uint32Array(JI, 0, JI.byteLength >>> 2)), (0, Fg.e)(this, rw)[rw]
    }

    function zw(II) {
      var JI;
      const iI = II.buffer;
      return (null === (JI = (0, Fg.e)(this, mw)[mw]) || void 0 === JI ? void 0 : JI.buffer) !== iI && ((0, Fg.e)(this, mw)[mw] = new Uint8Array(iI)), (0, Fg.e)(this, mw)[mw]
    }
    async function Bw(II) {
      await this.deps.staleOr(II, (() => {
        this.deps.failed(Sg)
      }))
    }

    function IM(II) {
      const JI = (0, Fg.e)(this, Og)[Og],
        iI = (0, Fg.e)(this, Yg)[Yg];
      if (JI && iI) return (0, Fg.e)(this, Aw)[Aw]((() => II(JI, iI)))
    }

    function JM(II) {
      if (!(0, Fg.e)(this, Rg)[Rg]) try {
        return II()
      } catch (JI) {
        if (!(0, Fg.e)(this, Vw)[Vw](JI)) throw JI;
        return
      }
    }

    function iM(II) {
      return II instanceof WebAssembly.RuntimeError && ((0, Fg.e)(this, Rg)[Rg] = !0, (0, Fg.e)(this, Og)[Og] = null, (0, Fg.e)(this, Yg)[Yg] = null, (0, Fg.e)(this, mw)[mw] = null, (0, Fg.e)(this, ag)[ag] = null, (0, Fg.e)(this, Jw)[Jw] = null, (0, Fg.e)(this, Dw)[Dw]("trapped"), this.deps.core.GII(0), (0, Fg.e)(this, Ew)[Ew].stop(), this.deps.crash(this.deps.markTrapped(II)), this.deps.failed(Tg), !0)
    }
    var pM = iI(56031);
    const rM = new Map([
      ["skyblock", () => iI.e(72).then((() => iI(66787)))]
    ]);

    function mM(II) {
      const JI = rM.get(II);
      return JI ? JI().then((() => {
        const JI = (0, pM.b)(II);
        if (!JI) throw new Error(`${II}'s replay hook module registered no hook`);
        return JI
      })) : null
    }
    class EM {
      constructor(II) {
        this.deps = II, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(II) {
        if (this.pending.clear(), II === this.game && null !== this.hook) return void(this.all = !0);
        const JI = ++this.generation;
        this.game = II, this.hook = null, this.all = !1;
        const iI = this.deps.loadHook(II);
        null === iI || void 0 === iI || iI.then((II => {
          JI === this.generation && (this.hook = II, this.all = !0)
        }), (II => {
          JI === this.generation && this.deps.onError(II)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(II) {
        null === this.hook || this.all || this.pending.set(II, !0)
      }
      entityInfoChanged(II) {
        null === this.hook || this.all || this.pending.has(II) || this.pending.set(II, !1)
      }
      flush(II) {
        const {
          hook: JI
        } = this;
        if (null === JI || !II || !this.all && 0 === this.pending.size) return;
        const iI = this.deps.cmd();
        if (null === iI) return;
        const {
          api: pI
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: II,
            count: JI
          } = im(pI, this.ids);
          this.ids = II;
          for (let iI = 0; iI < JI; iI++) this.pending.set(II[iI], !0)
        }
        const rI = this.ids = pm(this.ids, this.pending.size);
        let mI = 0;
        for (const MI of this.pending.keys()) rI[mI++] = MI;
        const EI = [],
          gI = rm(pI, rI, mI, ((II, JI) => {
            null !== JI && EI.push({
              serverId: II,
              info: JI,
              spawned: !0 === this.pending.get(II)
            })
          }));
        if (gI) {
          this.pending.clear();
          for (const {
              serverId: II,
              info: pI,
              spawned: rI
            }
            of EI) try {
            JI(pI, {
              setFacingTolerance: JI => {
                null === JI && rI || cr(iI, II, JI) || this.pending.set(II, rI)
              }
            })
          } catch (wI) {
            this.deps.onError(wI)
          }
        }
      }
    }
    var gM = (0, Ng.d)("bindings"),
      wM = (0, Ng.d)("module"),
      MM = (0, Ng.d)("memory"),
      uM = (0, Ng.d)("trapped"),
      xM = (0, Ng.d)("generation"),
      kM = (0, Ng.d)("loading"),
      eM = (0, Ng.d)("lend"),
      PM = (0, Ng.d)("givenUp"),
      DM = (0, Ng.d)("afterSave"),
      LM = (0, Ng.d)("opens"),
      XM = (0, Ng.d)("saveAskedAt"),
      HM = (0, Ng.d)("unload"),
      qM = (0, Ng.d)("dropModule"),
      hM = (0, Ng.d)("loadFailed"),
      ZM = (0, Ng.d)("saveReadsBody"),
      KM = (0, Ng.d)("command"),
      yM = (0, Ng.d)("call"),
      cM = (0, Ng.d)("guard"),
      nM = (0, Ng.d)("trapOn");
    class CM {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, nM, {
          value: jM
        }), Object.defineProperty(this, cM, {
          value: GM
        }), Object.defineProperty(this, yM, {
          value: WM
        }), Object.defineProperty(this, KM, {
          value: bM
        }), Object.defineProperty(this, ZM, {
          get: VM,
          set: void 0
        }), Object.defineProperty(this, hM, {
          value: AM
        }), Object.defineProperty(this, qM, {
          value: NM
        }), Object.defineProperty(this, HM, {
          value: FM
        }), Object.defineProperty(this, gM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uM, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xM, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kM, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, eM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DM, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LM, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, XM, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Fg.e)(this, wM)[wM] && null === (0, Fg.e)(this, DM)[DM]
      }
      async open(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Fg.e)(this, uM)[uM]) return eI.md.ModuleTrap;
        let pI = (0, Fg.e)(this, gM)[gM];
        if (!pI) {
          const II = (0, Fg.e)(this, xM)[xM];
          (0, Fg.e)(this, kM)[kM]++;
          try {
            pI = await this.deps.load()
          } catch (mI) {
            return (0, Fg.e)(this, kM)[kM]--, II !== (0, Fg.e)(this, xM)[xM] ? "stopped" : (0, Fg.e)(this, hM)[hM](mI, JI)
          }
          if ((0, Fg.e)(this, kM)[kM]--, II !== (0, Fg.e)(this, xM)[xM]) return (0, Fg.e)(this, gM)[gM] || 0 !== (0, Fg.e)(this, kM)[kM] || (0, Fg.e)(this, uM)[uM] || this.deps.unload(), "stopped";
          if ((0, Fg.e)(this, uM)[uM]) return eI.md.ModuleTrap;
          const iI = pI.dII(),
            rI = this.deps.core.aII();
          if (iI !== rI) return (0, Fg.e)(this, hM)[hM](new Error(`replay port version ${iI}, the core's ${rI}`), JI);
          (0, Fg.e)(this, gM)[gM] = pI
        }
        if (!(0, Fg.e)(this, wM)[wM]) {
          const II = pI;
          if (!(0, Fg.e)(this, cM)[cM]((() => {
              (0, Fg.e)(this, wM)[wM] = new II.MiI, (0, Fg.e)(this, MM)[MM] = II.uiI()
            }))) return eI.md.ModuleTrap
        }
        let rI = !1;
        return (0, Fg.e)(this, yM)[yM](((JI, pI) => {
          null !== (0, Fg.e)(this, DM)[DM] && JI.step(0, 0);
          const mI = JI.stage(II.length);
          0 !== mI && (new Uint8Array(pI.buffer, mI, II.length).set(II), JI.open(), null !== iI && JI.xiI(iI), (0, Fg.e)(this, PM)[PM] = (0, Fg.e)(this, eM)[eM], (0, Fg.e)(this, DM)[DM] = null, (0, Fg.e)(this, LM)[LM]++, rI = !0)
        })) ? rI ? "opening" : eI.md.TooLarge : eI.md.ModuleTrap
      }
      beforeFrame(II) {
        const JI = (0, Fg.e)(this, wM)[wM],
          iI = (0, Fg.e)(this, MM)[MM];
        if (!JI || !iI || null !== (0, Fg.e)(this, DM)[DM]) return;
        const {
          core: pI
        } = this.deps, rI = pI.SII(II);
        if (rI < 0) return;
        const mI = Math.floor(rI);
        let EI, gI;
        try {
          EI = JI.step(mI, rI - mI), gI = JI.miI()
        } catch (MI) {
          return void(0, Fg.e)(this, nM)[nM](MI)
        }
        const wI = pI.WII(1, EI);
        if (0 === wI) {
          const II = (0, Fg.e)(this, yM)[yM]((II => {
            II.close()
          }));
          if (!II) return;
          return (0, Fg.e)(this, ZM)[ZM] ? (0, Fg.e)(this, DM)[DM] = "drop" : (0, Fg.e)(this, qM)[qM](), void pI.tII(eI.md.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), wI, EI).set(new Uint8Array(iI.buffer, gI, EI))
      }
      play() {
        (0, Fg.e)(this, KM)[KM]((II => {
          II.play()
        }))
      }
      pause() {
        (0, Fg.e)(this, KM)[KM]((II => {
          II.pause()
        }))
      }
      seek(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Fg.e)(this, KM)[KM]((iI => {
          iI.seek(II, JI)
        }))
      }
      setMark(II, JI) {
        return (0, Fg.e)(this, KM)[KM]((iI => {
          iI.kiI(II, JI)
        }))
      }
      addKeyframe(II, JI) {
        return (0, Fg.e)(this, KM)[KM]((iI => {
          iI.eiI(II[0], II[1], II[2], JI[0], JI[1], JI[2])
        }))
      }
      setKeyframe(II, JI) {
        return (0, Fg.e)(this, KM)[KM]((iI => {
          iI.PiI(II, JI)
        }))
      }
      moveKeyframe(II, JI) {
        return (0, Fg.e)(this, KM)[KM]((iI => {
          iI.DiI(II, JI)
        }))
      }
      deleteKeyframes(II, JI) {
        return (0, Fg.e)(this, KM)[KM]((iI => {
          iI.LiI(II, JI)
        }))
      }
      crop(II, JI) {
        return null === (0, Fg.e)(this, eM)[eM] && (0, Fg.e)(this, KM)[KM]((iI => {
          iI.crop(II, JI)
        }))
      }
      beginSave() {
        const II = (0, Fg.e)(this, XM)[XM];
        if ((0, Fg.e)(this, XM)[XM] = null, null !== II && II !== (0, Fg.e)(this, LM)[LM]) return null;
        let JI = 0,
          iI = null;
        if ((0, Fg.e)(this, yM)[yM](((II, pI) => {
            JI = II.save(), 0 !== JI && (iI = new Uint8Array(pI.buffer, II.XiI(), II.HiI()).slice())
          })), 0 === JI || !iI) return null;
        const pI = {
          headLen: JI,
          editState: iI,
          givenUp: () => (0, Fg.e)(this, PM)[PM] === pI,
          head: (II, JI) => {
            if ((0, Fg.e)(this, eM)[eM] !== pI || !(0, Fg.e)(this, ZM)[ZM]) return null;
            let iI = null;
            return (0, Fg.e)(this, yM)[yM](((pI, rI) => {
              const mI = pI.qiI();
              0 !== mI && II >= 0 && JI >= 0 && II + JI <= mI && (iI = new Uint8Array(rI.buffer, pI.hiI() + II, JI))
            })), iI
          },
          end: () => {
            if ((0, Fg.e)(this, eM)[eM] !== pI) return;
            (0, Fg.e)(this, eM)[eM] = null, (0, Fg.e)(this, PM)[PM] = null, (0, Fg.e)(this, yM)[yM]((II => {
              II.ZiI()
            }));
            const II = (0, Fg.e)(this, DM)[DM];
            (0, Fg.e)(this, DM)[DM] = null, "unload" === II ? (0, Fg.e)(this, HM)[HM]() : "drop" === II && (0, Fg.e)(this, qM)[qM]()
          }
        };
        return (0, Fg.e)(this, eM)[eM] = pI, pI
      }
      askSave() {
        (0, Fg.e)(this, XM)[XM] = (0, Fg.e)(this, LM)[LM]
      }
      setSpeed(II) {
        (0, Fg.e)(this, KM)[KM]((JI => {
          JI.KiI(II)
        }))
      }
      setCameraMode(II) {
        (0, Fg.e)(this, KM)[KM]((JI => {
          JI.yiI(II)
        }))
      }
      close() {
        (0, Fg.e)(this, KM)[KM]((II => {
          II.close()
        }))
      }
      stop() {
        (0, Fg.e)(this, xM)[xM]++, (0, Fg.e)(this, ZM)[ZM] && ((0, Fg.e)(this, yM)[yM]((II => {
          II.close()
        })), (0, Fg.e)(this, wM)[wM]) ? (0, Fg.e)(this, DM)[DM] = "unload" : (0, Fg.e)(this, HM)[HM]()
      }
    }

    function FM() {
      (0, Fg.e)(this, qM)[qM](), (0, Fg.e)(this, uM)[uM] || ((0, Fg.e)(this, gM)[gM] = null, this.deps.unload())
    }

    function NM() {
      (0, Fg.e)(this, yM)[yM]((II => {
        II.free()
      })), (0, Fg.e)(this, wM)[wM] = null, (0, Fg.e)(this, MM)[MM] = null
    }
    async function AM(II, JI) {
      return await this.deps.staleOr(II, (() => {}), {
        beforeReload: JI
      }) ? "reloading" : eI.md.ModuleLoad
    }

    function VM() {
      return null !== (0, Fg.e)(this, eM)[eM] && (0, Fg.e)(this, PM)[PM] !== (0, Fg.e)(this, eM)[eM]
    }

    function bM(II) {
      return null === (0, Fg.e)(this, DM)[DM] && (0, Fg.e)(this, yM)[yM](II)
    }

    function WM(II) {
      const JI = (0, Fg.e)(this, wM)[wM],
        iI = (0, Fg.e)(this, MM)[MM];
      return !(!JI || !iI) && (0, Fg.e)(this, cM)[cM]((() => {
        II(JI, iI)
      }))
    }

    function GM(II) {
      if ((0, Fg.e)(this, uM)[uM]) return !1;
      try {
        return II(), !0
      } catch (JI) {
        return (0, Fg.e)(this, nM)[nM](JI), !1
      }
    }

    function jM(II) {
      if (!(II instanceof WebAssembly.RuntimeError)) throw II;
      (0, Fg.e)(this, uM)[uM] = !0, (0, Fg.e)(this, wM)[wM] = null, (0, Fg.e)(this, MM)[MM] = null, (0, Fg.e)(this, gM)[gM] = null, this.deps.crash(this.deps.markTrapped(II)), this.deps.core.tII(eI.md.ModuleTrap)
    }
    var oM = iI(9612),
      fM = iI(44556);
    const sM = "[bloxd-wasm-client]";
    const tM = String(pg);

    function SM(II) {
      return null === II || II === tM ? void 0 : II
    }

    function TM(II) {
      var JI, iI, pI, rI, mI, EI, wI;
      switch (II.what) {
        case eI.rd.FlyingText: {
          let JI;
          try {
            JI = JSON.parse(II.contentJson)
          } catch (MI) {
            return void console.warn(`${sM} a replay's flying text isn't JSON`, MI)
          }
          gI.p.Mx("forceFlyingMiddleMessage", {
            content: JI,
            pI: II.pI,
            angle: II.angle,
            rI: II.rI
          });
          break
        }
        case eI.rd.PlayerKilled:
          (0, fM.i)({
            kind: "killed",
            body: {
              deadEId: null !== (JI = SM(II.dead)) && void 0 !== JI ? JI : "",
              killerEId: SM(II.killer),
              withItem: null !== (iI = II.withItem) && void 0 !== iI ? iI : "",
              killstreak: II.killstreak
            }
          });
          break;
        case eI.rd.Killfeed:
          (0, fM.i)({
            kind: "custom",
            body: {
              killer: {
                eId: SM(II.killerId),
                name: null !== (pI = II.killerName) && void 0 !== pI ? pI : void 0,
                colour: null !== (rI = II.killerColour) && void 0 !== rI ? rI : void 0
              },
              victim: {
                eId: SM(II.victimId),
                name: null !== (mI = II.victimName) && void 0 !== mI ? mI : void 0,
                colour: null !== (EI = II.victimColour) && void 0 !== EI ? EI : void 0
              },
              withItem: null !== (wI = II.withItem) && void 0 !== wI ? wI : ""
            }
          })
      }
    }
    const dM = "[bloxd-wasm-client]";

    function aM(II) {
      if (void 0 === II || null === II || "" === II) return null;
      const JI = Number(II);
      return Number.isInteger(JI) && JI > pg && JI <= 2147483647 ? JI : null
    }

    function OM(II) {
      return {
        id: aM(II.eId),
        name: "string" === typeof II.name ? II.name : null,
        colour: "string" === typeof II.colour ? II.colour : null
      }
    }

    function YM(II) {
      const JI = (0, eg.g)(um.lc.PlayerKilled, (JI => {
          var iI, pI;
          const rI = (0, kg.g)(JI);
          if (!(0, kg.b)(rI)) return;
          const {
            deadEId: mI,
            killerEId: EI,
            withItem: gI,
            killstreak: wI
          } = rI;
          II.recordPlayerKilled(null !== (iI = aM(mI)) && void 0 !== iI ? iI : pg, null !== (pI = aM(EI)) && void 0 !== pI ? pI : pg, "number" === typeof wI ? wI : 0, "string" === typeof gI ? gI : "")
        })),
        iI = (0, eg.g)(um.lc.CustomKillfeed, (JI => {
          const iI = (0, kg.g)(JI);
          if (!(0, kg.b)(iI) || !(0, kg.b)(iI.killer) || !(0, kg.b)(iI.victim)) return;
          const {
            killer: pI,
            victim: rI,
            withItem: mI
          } = iI;
          II.recordKillfeed(OM(pI), OM(rI), "string" === typeof mI ? mI : null)
        }));
      return () => {
        JI(), iI()
      }
    }

    function RM(II) {
      let JI = null;
      const iI = () => {
        const {
          enableClipping: iI,
          clipDurationSeconds: pI
        } = zi.d.get("clientEscMenuOptions"), rI = `${iI}:${pI}`;
        rI !== JI && (JI = rI, II.recorder.setPrefs(iI, pI))
      };
      return iI(), (0, gI.r)("appManagerUpdated|clientEscMenuOptions", iI)
    }
    const QM = "replayModule",
      UM = "recorderModule",
      lM = 64 << 20;

    function vM(II, JI, iI) {
      return function() {
        return II.isStopped ? iI : JI(...arguments)
      }
    }
    const zM = {
      open: () => Promise.reject(new Error(QE.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function BM() {
      return iI.e(94).then((() => iI(66769)))
    }

    function Iu(II) {
      (0, QE.i)({
        text: II,
        type: "Error"
      })
    }
    class Ju {
      constructor(II) {
        this.deps = II, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: JI,
          api: pI,
          core: rI
        } = II, EI = () => II.memory().buffer, gI = () => JI.isStopped ? null : JI.rings.cmd, wI = vM(JI, ((II, JI) => rI.WII(II, JI)), 0), MI = () => rI.aII();
        let uI = null;
        this.replay = new CM({
          core: {
            SII: vM(JI, (II => rI.SII(II)), -1),
            WII: wI,
            aII: MI,
            tII: vM(JI, (II => {
              rI.tII(II)
            }), void 0)
          },
          coreBuffer: EI,
          load: async () => (uI = await iI.e(95).then((() => iI(66782))), uI.loadReplayModule()),
          unload: () => {
            var II;
            null === (II = uI) || void 0 === II || II.unloadReplayModule()
          },
          markTrapped: II => uI ? uI.markReplayTrapped(II) : new Error(String(II)),
          staleOr: (JI, iI, pI) => II.staleOr(QM, JI, iI, pI),
          crash: JI => {
            II.reportFault(QM, JI)
          }
        });
        let xI = null;
        this.recorder = new bw({
          core: {
            GII: vM(JI, (II => rI.GII(II)), 0),
            jII: vM(JI, (II => rI.jII(II)), 0),
            WII: wI,
            aII: MI
          },
          coreCommand: (II, JI) => {
            var iI, pI;
            return null !== (iI = null === (pI = gI()) || void 0 === pI ? void 0 : pI.writeCmd(II, 0, JI)) && void 0 !== iI && iI
          },
          coreBuffer: EI,
          load: async () => (xI = await BM(), xI.loadRecorderModule()),
          prefetch: () => {
            BM().then((II => II.prefetchRecorderModule())).catch((II => {
              console.warn(`${dM} the recorder module didn't prefetch, so a save loads it:`, II)
            }))
          },
          unload: () => {
            var II;
            null === (II = xI) || void 0 === II || II.unloadRecorderModule()
          },
          markTrapped: II => xI ? xI.markRecorderTrapped(II) : new Error(String(II)),
          memoryBytes: () => {
            var II, JI;
            return null !== (II = null === (JI = xI) || void 0 === JI ? void 0 : JI.recorderMemoryBytes()) && void 0 !== II ? II : 0
          },
          staleOr: (JI, iI) => II.staleOr(UM, JI, iI),
          crash: JI => {
            II.reportFault(UM, JI)
          },
          allowed: () => !0 === II.options.get("canRecordReplays"),
          failed: II => {
            this.runtime.recorder.stopped(), Iu(II)
          },
          events: (II, JI) => {
            this.runtime.recorderEvents(II, JI)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Iu,
          unixNow: () => Date.now()
        });
        const kI = new ig({
          core: {
            rJI: vM(JI, (II => rI.rJI(II)), 0),
            fII: vM(JI, (() => {
              rI.fII()
            }), void 0),
            Je: vM(JI, (() => rI.Je()), 0),
            TII: vM(JI, (() => rI.TII()), 0)
          },
          buffer: EI,
          apiView: () => pI.apiView,
          cmd: gI,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new EM({
          api: pI,
          cmd: gI,
          loadHook: mM,
          onError: II => {
            console.warn(`${dM} the recorded game's replay hooks:`, II)
          }
        });
        const eI = new xg({
          client: kI,
          buffer: EI,
          setHoldDraws: II => {
            JI.setHoldDraws(II)
          },
          notify: QE.i,
          onRecorderState: () => {
            var II;
            null === (II = (0, lE.f)()) || void 0 === II || II.recorderChanged()
          },
          onViewerChange: () => {
            var II;
            null === (II = (0, lE.f)()) || void 0 === II || II.viewerChanged()
          },
          onReplayOption: JI => {
            ! function(II, JI) {
              var iI, pI;
              const rI = um.ub[JI.key];
              if (void 0 === rI) return;
              let mI = null !== (iI = JI.value) && void 0 !== iI ? iI : JSON.parse(JSON.stringify(null !== (pI = oM.e[rI]) && void 0 !== pI ? pI : null));
              if (null !== JI.value && JI.key < um.Qb.Environment && "string" === typeof mI) try {
                mI = JSON.parse(mI)
              } catch (EI) {
                return void console.warn(`${sM} a replay's ${rI} isn't JSON`, EI)
              }
              II.applyNewClientOptions({
                [rI]: mI
              })
            }(II.options, JI)
          },
          onReplayUiEvent: TM,
          onReplayOpened: JI => {
            this.entityHooks.opened((0, mI.Xb)(JI)), II.replayShaderPack(JI)
          },
          meshPending: () => {
            var II, iI;
            return null !== (II = null === (iI = JI.lastHeader) || void 0 === iI ? void 0 : iI.renderPending) && void 0 !== II ? II : 0
          },
          viewerOpen: UE.e,
          download: II => {
            (0, YE.n)(II)
          },
          canDownload: YE.l
        });
        this.runtime = eI, pI.replay = eI.sink, (0, lE.u)(eI);
        const PI = new Lg({
          live: () => {
            var II;
            return !JI.isStopped && !0 === (null === (II = eI.currentViewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          cmd: gI,
          dragScale: ng
        });
        this.freecam = PI, (0, lE.q)(PI), this.recordedOptions = function(II, JI) {
          const iI = um.ub,
            pI = iI.map(((iI, pI) => JI.subscribe(iI, (JI => {
              II.setOption(pI, JI)
            }))));
          return {
            sendAll() {
              II.setAllOptions(iI.map((II => JI.get(II))))
            },
            stop() {
              for (const II of pI) II()
            }
          }
        }(eI.recorder, II.options), this.stops = [(0, hm.l)((II => {
          PI.flush();
          try {
            this.replay.beforeFrame(II)
          } catch (JI) {
            this.deps.reportFault("replayFrame", JI)
          }
        })), (0, hm.B)(((II, JI) => {
          try {
            this.recorder.afterFrame(), JI && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (iI) {
            this.deps.reportFault("recorderFrame", iI)
          }
          try {
            eI.afterFrame(II)
          } catch (iI) {
            this.deps.reportFault("replayRuntime", iI)
          }
        })), RM(eI), () => {
          this.recordedOptions.stop()
        }, YM(eI.recorder), (0, Pg.f)((II => {
          let {
            action: JI,
            down: iI
          } = II;
          var pI;
          iI && (null === (pI = (0, lE.f)()) || void 0 === pI || pI.keyDown(JI))
        }))];
        const DI = () => {
          const II = eI.currentViewer;
          return !0 === (null === II || void 0 === II ? void 0 : II.isOpen) ? II : null
        };
        (0, RE.i)({
          open: (II, JI) => this.open(II, JI),
          replayKey: () => {
            var II, JI;
            return null !== (II = null === (JI = DI()) || void 0 === JI ? void 0 : JI.id) && void 0 !== II ? II : null
          },
          maxBytes: lM,
          saveRefusal: () => {
            var II, JI;
            return null !== (II = null === (JI = DI()) || void 0 === JI ? void 0 : JI.saveRefusal) && void 0 !== II ? II : null
          },
          encode: () => {
            var II, JI;
            return null !== (II = null === (JI = DI()) || void 0 === JI ? void 0 : JI.save()) && void 0 !== II ? II : Promise.resolve(null)
          },
          fileHandle: () => {
            var II, JI;
            return null !== (II = null === (JI = eI.currentViewer) || void 0 === JI ? void 0 : JI.fileHandle) && void 0 !== II ? II : null
          },
          markSaved: (II, JI) => {
            var iI;
            null === (iI = eI.currentViewer) || void 0 === iI || iI.markSaved(II, JI)
          }
        })
      }
      netEvent(II) {
        if ("connection" === II.type)
          if (II.phase === eI.E.Activated) {
            this.activeConn = II.conn;
            const JI = this.deps.sessionInfo(II.conn);
            null !== JI && (this.runtime.activated({
              lobbyType: (0, NI.m)(JI.lobbyName),
              gameNameWithVariation: JI.gameNameWithVariation,
              lobbyName: JI.lobbyName
            }), this.recordedOptions.sendAll())
          } else II.phase !== eI.E.Left && II.phase !== eI.E.Closed || II.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const II of this.stops) II();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, lE.k)() === this.runtime && (0, lE.u)(null), (0, lE.i)() === this.freecam && (0, lE.q)(null), (0, RE.i)(zM), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(II, JI) {
        const {
          running: iI
        } = this.deps;
        if (iI.isStopped) throw new Error(QE.b.coreStopped.text);
        if (II.byteLength > lM) throw new Error(QE.b.cantOpen.text);
        let pI;
        try {
          pI = await async function(II) {
            const JI = await II.loadViewer();
            return JI.inPlayback || (0, hm.J)().leaveGame(null), JI
          }(this.runtime)
        } catch (rI) {
          throw console.warn(`${dM} the replay viewer didn't load`, rI), new Error(QE.b.viewerLoadFailed.text)
        }
        if (iI.isStopped) throw new Error(QE.b.coreStopped.text);
        await pI.open(II, JI)
      }
    }
    var iu = iI(41638),
      pu = iI(41732),
      ru = iI(44437),
      mu = iI(44494),
      Eu = iI(3461);

    function gu(II) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const JI = URL.createObjectURL(new Blob([II], {
        type: "text/javascript"
      }));
      let iI;
      try {
        iI = new Worker(JI)
      } catch (pI) {
        throw URL.revokeObjectURL(JI), pI
      }
      return {
        worker: iI,
        stop: () => {
          iI.terminate(), URL.revokeObjectURL(JI)
        }
      }
    }
    const wu = new class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gu;
          this.start = II, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(II, JI) {
          return new Promise(((iI, pI) => {
            let rI;
            try {
              var mI;
              rI = null !== (mI = this.running) && void 0 !== mI ? mI : this.started()
            } catch (wI) {
              return void pI(wI)
            }
            const EI = this.nextJob++;
            this.jobs.set(EI, {
              resolve: iI,
              reject: pI
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const gI = II.slice();
            rI.worker.postMessage({
              job: EI,
              png: gI.buffer,
              maxSide: JI
            }, [gI.buffer])
          }))
        }
        started() {
          const II = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return II.worker.onmessage = II => {
            this.answered(II.data)
          }, II.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, II.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = II, II
        }
        answered(II) {
          const JI = null !== II && void 0 !== II ? II : {},
            iI = "number" === typeof JI.job ? this.jobs.get(JI.job) : void 0;
          if (void 0 === iI) return;
          this.jobs.delete(JI.job);
          const {
            width: pI,
            height: rI,
            texels: mI
          } = JI;
          "number" === typeof pI && "number" === typeof rI && mI instanceof Uint8Array && mI.length === pI * rI && pI > 0 ? iI.resolve({
            texels: mI,
            width: pI,
            height: rI
          }) : iI.reject(new Error("string" === typeof JI.error ? JI.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(II) {
          const JI = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const iI = [...this.jobs.values()];
          this.jobs.clear();
          for (const pI of iI) pI.reject(null !== II && void 0 !== II ? II : new Error("the R8 texels worker stopped"));
          null === JI || void 0 === JI || JI.stop()
        }
      },
      Mu = {
        takes: ru.u,
        decode: (II, JI) => wu.decode(II, JI),
        register: II => {
          let {
            texels: JI,
            width: iI,
            height: pI
          } = II;
          return (0, ru.l)(JI, iI, pI)
        }
      },
      uu = new Set;

    function xu(II, JI) {
      const iI = JI instanceof Error ? JI.message : String(JI);
      !uu.has(iI) && uu.size < 4 && (uu.add(iI), console.warn(`skyTexels: ${II} didn't decode to R8 texels; the stars load as bitmaps`, JI))
    }
    const ku = [1e3, 3e3, 9e3],
      eu = 1024;
    class Pu {
      constructor(II) {
        this.host = II, this.sets = new Map, this.table = [], this.generation = 0, this.De = !1
      }
      onEvent(II) {
        const JI = function(II) {
          if (II.byteLength !== eI.zd) return null;
          const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
          return {
            want: JI.getUint16(0, !0),
            release: JI.getUint16(2, !0)
          }
        }(II);
        JI && !this.De && (JI.release !== eI.Ad && this.release(JI.release), JI.want !== eI.Ad && this.want(JI.want))
      }
      reset(II) {
        if (!this.De) {
          for (const [II, JI] of this.sets) "ready" === JI.state && this.releaseAll(JI.distinct), this.sets.delete(II);
          this.table = II, this.generation++
        }
      }
      dispose() {
        if (this.De) return;
        this.De = !0, this.generation++, this.table = [];
        const II = [...this.sets.values()];
        this.sets.clear();
        let JI = null;
        for (const pI of II)
          for (const II of "ready" === pI.state ? pI.distinct : []) try {
            this.host.J9(II)
          } catch (iI) {
            JI ??= {
              error: iI
            }
          }
        if (JI) throw JI.error
      }
      isReady(II) {
        var JI;
        return "ready" === (null === (JI = this.sets.get(II)) || void 0 === JI ? void 0 : JI.state)
      }
      want(II) {
        const JI = this.sets.get(II);
        if ("loading" === (null === JI || void 0 === JI ? void 0 : JI.state)) return JI.wanted = !0, void this.capAnswer(II, JI);
        if ("ready" === (null === JI || void 0 === JI ? void 0 : JI.state)) return void this.host.sendReady(Lu(II, JI.images, JI.size));
        const iI = this.table[II];
        if (!iI || 1 !== iI.urls.length && iI.urls.length !== um.ic.CubeFaces) return this.host.sendReady(Xu(II)), void this.host.onLoadFailed(II, "", new Error(`no image set ${II}`));
        const pI = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(II, pI), this.load(II, iI, pI, this.generation, 0), this.capAnswer(II, pI)
      }
      capAnswer(II, JI) {
        this.host.wait(4e3, (() => {
          this.sets.get(II) === JI && JI.wanted && this.host.sendReady(Xu(II))
        }))
      }
      load(II, JI, iI, pI, rI) {
        const mI = [...new Set(JI.urls)];
        Promise.allSettled(mI.map((II => this.host.loadImage(II, JI)))).then((EI => {
          const gI = EI.flatMap((II => "fulfilled" === II.status ? [II.value] : [])),
            wI = pI === this.generation && this.sets.get(II) === iI,
            MI = EI.findIndex((II => "rejected" === II.status));
          if (!wI || !iI.wanted) return this.De ? void this.releaseAfterDispose(gI.map(Du)) : (this.releaseAll(gI.map(Du)), void(wI && this.sets.delete(II)));
          MI < 0 ? this.loaded(II, JI, mI, gI) : (this.releaseAll(gI.map(Du)), this.host.sendReady(Xu(II)), rI < ku.length ? this.host.wait(ku[rI], (() => {
            pI === this.generation && this.sets.get(II) === iI && (iI.wanted ? this.load(II, JI, iI, pI, rI + 1) : this.sets.delete(II))
          })) : (this.sets.delete(II), this.host.onLoadFailed(II, mI[MI], EI[MI].reason)))
        }))
      }
      loaded(II, JI, iI, pI) {
        const [rI] = pI, mI = [rI.width, rI.height], EI = pI.every((II => II.width === mI[0] && II.height === mI[1])), gI = JI.urls.length === um.ic.CubeFaces;
        if (!EI || mI[0] <= 0 || mI[1] <= 0 || mI[0] > 65535 || mI[1] > 65535 || gI && mI[0] !== mI[1]) {
          this.releaseAll(pI.map(Du)), this.sets.delete(II), this.host.sendReady(Xu(II));
          const iI = pI.map((II => `${II.width}x${II.height}`));
          return void this.host.onLoadFailed(II, JI.urls[0], new Error(`set ${II}'s images can't make its texture: ${iI.join(", ")}`))
        }
        const wI = JI.urls.map((II => pI[iI.indexOf(II)].id)),
          MI = pI.map(Du);
        this.sets.set(II, {
          state: "ready",
          images: wI,
          distinct: MI,
          size: mI
        }), this.host.sendReady(Lu(II, wI, mI))
      }
      release(II) {
        const JI = this.sets.get(II);
        "loading" === (null === JI || void 0 === JI ? void 0 : JI.state) ? JI.wanted = !1: "ready" === (null === JI || void 0 === JI ? void 0 : JI.state) && (this.releaseAll(JI.distinct), this.sets.delete(II))
      }
      releaseAll(II) {
        for (const JI of II) this.host.J9(JI)
      }
      releaseAfterDispose(II) {
        for (const JI of II) try {
          this.host.J9(JI)
        } catch {}
      }
    }

    function Du(II) {
      return II.id
    }

    function Lu(II, JI, iI) {
      const pI = new Uint8Array(um.ic.SkyImagesReadyBytes),
        rI = new DataView(pI.buffer);
      return rI.setUint16(0, II, !0), rI.setUint16(2, JI.length, !0), rI.setUint16(4, iI[0], !0), rI.setUint16(6, iI[1], !0), JI.slice(0, um.ic.CubeFaces).forEach(((II, JI) => {
        rI.setUint32(8 + 4 * JI, II, !0)
      })), pI
    }

    function Xu(II) {
      const JI = new Uint8Array(um.ic.SkyImagesReadyBytes),
        iI = new DataView(JI.buffer);
      return iI.setUint16(0, II, !0), iI.setUint16(2, um.ic.Failed, !0), JI
    }
    let Hu = Promise.resolve();
    async function qu(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mu;
      const {
        orientation: pI
      } = JI;
      let rI;
      try {
        rI = await (0, Eu.z)(II)
      } catch (gI) {
        throw new ru.c("fetch", II, {
          cause: gI
        })
      }
      if (!0 === JI.r8 && "none" === pI && iI.takes()) {
        const JI = await async function(II, JI, iI, pI) {
          let rI;
          try {
            rI = await pI.decode(II, iI)
          } catch (EI) {
            return xu(JI, EI), null
          }
          const mI = pI.register(rI);
          return null === mI ? (xu(JI, new Error("the renderer no longer takes R8 texels")), null) : {
            id: mI,
            width: rI.width,
            height: rI.height
          }
        }(rI, II, 1024, iI);
        if (null !== JI) return JI
      }
      const mI = Hu.then((() => async function(II, JI) {
        const iI = new Blob([II.slice()]);
        let pI = await createImageBitmap(iI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: JI
        });
        const rI = eu / Math.max(pI.width, pI.height);
        if (rI < 1) {
          const II = pI;
          try {
            pI = await createImageBitmap(II, {
              resizeWidth: Math.max(1, Math.round(II.width * rI)),
              resizeHeight: Math.max(1, Math.round(II.height * rI)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            II.close()
          }
        }
        return pI
      }(rI, pI)));
      let EI;
      Hu = mI.catch((() => {}));
      try {
        EI = await mI
      } catch (gI) {
        throw new ru.c("decode", II, {
          cause: gI
        })
      }
      return {
        id: (0, ru.j)(EI),
        width: EI.width,
        height: EI.height
      }
    }
    var hu = iI(3070),
      Zu = iI(38268),
      Ku = (iI(1005), iI(5931));
    const yu = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function cu(II) {
      return II.map((II => II.replace(yu, "/textures/skyBoxes/$1/1024/$2")))
    }
    const nu = hu.c.length,
      Cu = new Set([...hu.c, "earth"]);

    function Fu(II) {
      const JI = [],
        iI = [],
        pI = (II, pI) => {
          if ("custom" === pI.type) {
            iI.push({
              id: II,
              kind: um.ic.KindCustom,
              set: JI.length,
              earth: null
            });
            const rI = [pI.px, pI.py, pI.pz, pI.nx, pI.ny, pI.nz];
            JI.push({
              urls: cu(rI),
              orientation: "none"
            })
          } else iI.push({
            id: II,
            kind: um.ic.KindEarth,
            set: 0,
            earth: pI
          })
        };
      hu.c.forEach(((JI, iI) => {
        var rI;
        pI(iI, null !== (rI = Nu(II[JI])) && void 0 !== rI ? rI : Zu.p[JI])
      }));
      const rI = Nu(II.earth);
      "earth" === (null === rI || void 0 === rI ? void 0 : rI.type) && pI(nu, rI);
      const mI = new TextEncoder,
        EI = [],
        gI = [];
      for (const [eI, PI] of Object.entries(II)) {
        const II = Cu.has(eI) ? null : Nu(PI);
        if (null === II) continue;
        const JI = mI.encode(eI);
        JI.length > 255 ? gI.push(`Ignoring texture pack skybox ${eI}, whose name is over 255 bytes`) : EI.length === um.ic.MaxAdded ? gI.push(`Ignoring texture pack skybox ${eI}, past the ${um.ic.MaxAdded} skies a pack can add`) : (EI.push(JI), pI(um.ic.AddedId, II))
      }
      const wI = JI.length;
      JI.push({
        urls: Zu.e.map((II => Zu.i + II)),
        orientation: "none",
        r8: !0
      }), JI.push({
        urls: [Zu.l],
        orientation: "flipY"
      }), JI.push({
        urls: [Zu.c],
        orientation: "flipY"
      });
      const MI = um.ic.SkyTableHeaderBytes + iI.length * um.ic.SkyTableEntryBytes,
        uI = new Uint8Array(MI + EI.reduce(((II, JI) => II + 1 + JI.length), 0)),
        xI = new DataView(uI.buffer);
      xI.setUint16(0, wI, !0), xI.setUint16(2, wI + 1, !0), xI.setUint16(4, wI + 2, !0), xI.setUint16(6, iI.length, !0), iI.forEach(((II, JI) => {
        const iI = um.ic.SkyTableHeaderBytes + JI * um.ic.SkyTableEntryBytes;
        xI.setUint16(iI, II.id, !0), xI.setUint8(iI + 2, II.kind);
        const pI = iI + 4;
        II.earth ? function(II, JI, iI) {
          const pI = II;
          let rI = 0,
            mI = 0;
          for (const [EI, gI] of Au) {
            const II = pI[EI];
            "number" === typeof II && Number.isFinite(II) && (JI.setFloat32(iI + 4 * gI, II, !0), rI |= 1 << gI)
          }
          for (const [EI, gI, wI] of Vu) {
            const II = pI[EI];
            Array.isArray(II) && 3 === II.length && II.every((II => "number" === typeof II && Number.isFinite(II))) && (II.forEach(((II, pI) => {
              JI.setFloat32(iI + wI + 4 * pI, II, !0)
            })), rI |= gI)
          }
          bu.forEach(((II, mI) => {
            let [EI, gI] = II;
            const wI = pI[EI];
            "number" === typeof wI && Number.isFinite(wI) && (JI.setFloat32(iI + um.v.CameraOffsetAt + 4 * mI, wI, !0), rI |= gI)
          }));
          for (const [EI, gI] of Wu) {
            const II = pI[EI];
            null !== II && void 0 !== II && (rI |= gI, II && (mI |= gI >>> 14))
          }
          JI.setUint32(iI + um.v.PresentAt, rI, !0), JI.setUint8(iI + um.v.FlagsAt, mI)
        }(II.earth, xI, pI) : xI.setUint16(pI, II.set, !0)
      }));
      let kI = MI;
      for (const eI of EI) uI[kI] = eI.length, uI.set(eI, kI + 1), kI += 1 + eI.length;
      return {
        payload: uI,
        sets: JI,
        leftOut: gI
      }
    }

    function Nu(II) {
      if ("object" !== typeof II || null === II) return null;
      const JI = II;
      if ("earth" === JI.type) return II;
      return "custom" === JI.type && ["px", "py", "pz", "nx", "ny", "nz"].every((II => {
        const iI = JI[II];
        return "string" === typeof iI && iI.length > 0
      })) ? II : null
    }
    const Au = [
        ["inclination", um.v.Inclination],
        ["turbidity", um.v.Turbidity],
        ["luminance", um.v.Luminance],
        ["rayleigh", um.v.Rayleigh],
        ["mieCoefficient", um.v.MieCoefficient],
        ["mieDirectionalG", um.v.MieDirectionalG],
        ["distance", um.v.Distance],
        ["azimuth", um.v.Azimuth]
      ],
      Vu = [
        ["sunPosition", um.v.SunPosition, um.v.SunPositionAt],
        ["up", um.v.Up, um.v.UpAt],
        ["vertexTint", um.v.VertexTint, um.v.VertexTintAt]
      ],
      bu = [
        ["xCameraOffset", um.v.CameraOffsetX],
        ["yCameraOffset", um.v.CameraOffsetY],
        ["zCameraOffset", um.v.CameraOffsetZ]
      ],
      Wu = [
        ["useSunPosition", um.v.UseSunPosition],
        ["dithering", um.v.Dithering],
        ["infiniteDistance", um.v.InfiniteDistance]
      ];

    function Gu(II, JI, iI) {
      const pI = new ou({
        writeCmd: II,
        warn: JI,
        followPack: ju(iI, JI)
      });
      return pI.start(), pI
    }

    function ju(II, JI) {
      return iI => {
        let pI = () => {};
        const rI = II((II => {
          pI(), pI = () => {}, null !== II ? pI = II.subscribe((II => {
            iI(function(II, JI, iI) {
              if ("object" !== typeof II || null === II) return null;
              const pI = II.skyBoxes;
              if ("object" !== typeof pI || null === pI) return null;
              if ("player" === JI) return pI;
              return Object.fromEntries(Object.entries(pI).filter((II => {
                let [JI, pI] = II;
                return !! function(II) {
                  if ("object" !== typeof II || null === II) return !1;
                  return "earth" === II.type || Object.entries(II).every((II => {
                    let [JI, iI] = II;
                    return "type" === JI || ("" === (pI = iI) || null !== function(II) {
                      var JI, iI, pI;
                      return "string" !== typeof II ? null : null !== (JI = null === (iI = fu.exec(II)) || void 0 === iI || null === (pI = iI.groups) || void 0 === pI ? void 0 : pI.base64) && void 0 !== JI ? JI : null
                    }(pI));
                    var pI
                  }))
                }(pI) || (iI(`Ignoring texture pack skybox ${JI}, whose faces are not all data URLs`, null), !1)
              })))
            }(II.pack, null === II.gameSource ? "player" : "customGame", JI))
          })) : iI(null)
        }));
        return () => {
          rI(), pI()
        }
      }
    }
    class ou {
      constructor(II) {
        var JI, iI, pI;
        this.host = II, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.De = !1, this.wait = null !== (JI = II.wait) && void 0 !== JI ? JI : (II, JI) => {
          setTimeout(JI, II)
        }, this.loader = new Pu({
          loadImage: null !== (iI = II.loadImage) && void 0 !== iI ? iI : qu,
          J9: null !== (pI = II.J9) && void 0 !== pI ? pI : ru.q,
          sendReady: II => {
            this.queue.push({
              kind: um.ic.SkyImagesReady,
              payload: II
            })
          },
          onLoadFailed: (JI, iI, pI) => {
            II.warn(`sky image set ${JI} (${iI}) didn't load: the last sky stays`, pI)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(mu.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((II => {
          this.write(null !== II && void 0 !== II ? II : {})
        }))
      }
      onEvent(II) {
        this.loader.onEvent(II)
      }
      drain() {
        if (0 === this.queue.length) return;
        let II = 0;
        for (; II < this.queue.length && this.host.writeCmd(this.queue[II].kind, 0, this.queue[II].payload);) II++;
        II > 0 && this.queue.splice(0, II)
      }
      dispose() {
        this.De = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(II) {
        if (this.De) return;
        const JI = Fu(II);
        if (!(this.written && (iI = this.written, pI = JI, iI.payload.length === pI.payload.length && iI.payload.every(((II, JI) => II === pI.payload[JI])) && iI.sets.length === pI.sets.length && iI.sets.every(((II, JI) => {
            const iI = pI.sets[JI];
            return II.orientation === iI.orientation && II.urls.length === iI.urls.length && II.urls.every(((II, JI) => II === iI.urls[JI]))
          }))))) {
          var iI, pI;
          for (const II of JI.leftOut) this.host.warn(II, null);
          this.written = JI, this.loader.reset(JI.sets), this.queue = this.queue.filter((II => II.kind !== um.ic.SkyImagesReady)), this.queue.push({
            kind: um.ic.SkyTable,
            payload: JI.payload
          })
        }
      }
    }
    const fu = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var su = iI(4005),
      tu = iI(3996),
      Su = iI(866),
      Tu = iI(939),
      du = iI(5872),
      au = iI(5888),
      Ou = iI(986),
      Yu = iI(991),
      Ru = iI(5929),
      Qu = iI(5961),
      Uu = iI(5974),
      lu = iI(6102),
      vu = iI(822),
      zu = iI(5811),
      Bu = iI(6094),
      Ix = iI(1042),
      Jx = iI(5802),
      ix = iI(5971),
      px = iI(42033),
      rx = iI(41977),
      mx = iI(1836);
    class Ex {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, eg.g)(om.O, (II => {
          this.onReply((0, kg.f)(om.O, II), performance.now())
        }))
      }
      onFrame(II, JI) {
        null === this.id ? this.id = II : II !== this.id && (this.id = II, this.sentMs = document.hidden ? null : JI)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(II, JI) {
        II === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(JI - this.sentMs), (0, mx.i)(this.roundTripMs, JI), this.sentMs = null)
      }
      take() {
        const II = this.roundTripMs;
        return this.roundTripMs = null, II
      }
      stop() {
        this.stopReplies()
      }
    }
    class gx {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(II, JI, iI, pI) {
        const rI = II - this.sampled >>> 0,
          mI = JI - this.timed >>> 0,
          EI = iI - this.frameUs >>> 0,
          gI = this.primed;
        return this.sampled = II, this.timed = JI, this.frameUs = iI, this.primed = !0, !(!gI || rI > 64 || mI > 64) && (pI && EI <= 1e6 * mI && (this.windowTimed += mI, this.windowUs += EI), pI && rI > 0)
      }
      reset() {}
      snapshotAndReset() {
        const II = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: II,
          submitToDoneMs: null
        }
      }
    }
    const wx = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Mx {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(II, JI) {
        const iI = Math.min(4096, this.count + JI);
        this.samples.fill(II, this.count, iI), this.count = iI
      }
      clear() {
        this.count = 0
      }
      take() {
        const II = this.count;
        if (this.count = 0, II < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const JI = this.samples.subarray(0, II).sort(),
          iI = iI => JI[Math.min(II - 1, Math.floor(iI * II))];
        return {
          lagP50Ms: iI(.5),
          lagP90Ms: iI(.9)
        }
      }
    }
    class ux {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(II) {
        "held" === II ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const II = this.held + this.drawn,
          JI = II >= 60 ? this.held / II : null;
        return this.clear(), JI
      }
    }
    class xx {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Mx, this.frames = new ux
      }
      onFrame(II, JI, iI) {
        const pI = II.headerWord(um.I.Pacing),
          rI = II.headerWord(um.I.PacingLagUs),
          mI = (pI >>> um.fb.LagsShift) - (this.word >>> um.fb.LagsShift) & um.fb.CountMask,
          EI = mI > 0 ? (rI - this.lagUs >>> 0) / mI / 1e3 : 0,
          gI = this.primed && mI <= 64 && EI <= 6e4;
        this.word = pI, this.lagUs = rI, this.primed = !0, JI && this.atDefault() && (gI && mI > 0 && this.lags.add(EI, mI), "paced" === iI ? this.frames.add("held") : "drawn" === iI && this.frames.add("drawn"))
      }
      onPeekHeld(II) {
        II && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & um.fb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(II) {
        return II ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), wx)
      }
    }
    var kx = iI(5917),
      ex = iI(5867),
      Px = iI(1696),
      Dx = iI(2228),
      Lx = iI(7850),
      Xx = iI(44552);
    const Hx = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class qx {
      constructor(II) {
        this.deps = II, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = II.startedHiddenAtMs, this.hiddenFromStart = II.startedHiddenAtMs >= 0
      }
      visibilityChanged(II, JI) {
        if (II) return this.end(JI, !0), this.hiddenAtMs = JI, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const iI = JI - this.hiddenAtMs,
          pI = this.hiddenFromStart,
          rI = pI ? Xx.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(JI);
        const mI = this.deps.menuOpen(),
          EI = mI && !this.menuSeen;
        this.menuSeen ||= mI, !this.deps.sampled || iI < 1e3 || this.sent >= 5 || (this.show = {
          showMs: JI,
          hiddenMs: iI,
          showIndex: this.shows,
          hideCause: rI,
          startedHidden: pI,
          menuOpen: mI,
          firstMenuShow: EI,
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
      animationFrame(II) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const JI = this.show;
        if (null !== JI) {
          if (JI.firstRafMs < 0) JI.firstRafMs = II;
          else {
            const iI = II - JI.lastRafMs;
            JI.firstGapMs < 0 && (JI.firstGapMs = iI), JI.longestGapMs = Math.max(JI.longestGapMs, iI)
          }
          JI.lastRafMs = II, II - JI.showMs >= 2e3 && this.end(II, !1)
        }
      }
      frameRan(II, JI) {
        const iI = this.show;
        null !== iI && ("skipped" === JI ? iI.frameSkipped = !0 : (0, Lx.d)(JI) && iI.coreRenderUs < 0 && (iI.coreRenderUs = II.headerWord(um.I.RenderUs)))
      }
      stop() {
        var II, JI;
        null === (II = this.show) || void 0 === II || null === (JI = II.longFrames) || void 0 === JI || JI.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(II, JI) {
        const iI = this.show;
        if (null === iI) return;
        this.show = null, this.sent++;
        const pI = {
          hidden_ms: Math.round(iI.hiddenMs),
          window_ms: Math.round(II - iI.showMs),
          show_index: iI.showIndex
        };
        Number.isNaN(iI.hideCause.blurToHideMs) || (pI.blur_to_hide_ms = Math.round(iI.hideCause.blurToHideMs)), Number.isNaN(iI.hideCause.lockLossToHideMs) || (pI.lock_loss_to_hide_ms = Math.round(iI.hideCause.lockLossToHideMs)), iI.firstRafMs >= 0 && (pI.show_to_first_raf_ms = Math.round(Math.max(0, iI.firstRafMs - iI.showMs))), iI.firstGapMs >= 0 && (pI.first_gap_ms = Math.round(iI.firstGapMs), pI.longest_gap_2s_ms = Math.round(iI.longestGapMs)), null !== iI.longFrames && (pI.loaf_blocking_2s_ms = Math.round(iI.longFrames.blockingBetween(iI.showMs, Math.min(II, iI.showMs + 2e3))), iI.longFrames.stop()), iI.coreRenderUs >= 0 && (pI.core_render_us = iI.coreRenderUs), this.deps.send({
          values: pI,
          context: {
            client: "wasm",
            renderer: Hx[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== iI.lossesAtShow),
            frame_skipped: String(iI.frameSkipped),
            menu_open_at_show: String(iI.menuOpen),
            first_menu_show_this_page: String(iI.firstMenuShow),
            in_game: String(iI.inGame),
            rehid: String(JI),
            started_hidden: String(iI.startedHidden),
            hide_reason: iI.hideCause.reason
          }
        })
      }
    }

    function hx() {
      var II, JI;
      if ("undefined" === typeof PerformanceObserver || null === (II = null === (JI = PerformanceObserver.supportedEntryTypes) || void 0 === JI ? void 0 : JI.includes("long-animation-frame")) || void 0 === II || !II) return null;
      const iI = [],
        pI = II => {
          iI.push(...II)
        },
        rI = new PerformanceObserver((II => {
          pI(II.getEntries())
        }));
      return rI.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(II, JI) {
          pI(rI.takeRecords());
          let mI = 0;
          for (const pI of iI) pI.startTime + pI.duration > II && pI.startTime < JI && (mI += pI.blockingDuration);
          return mI
        },
        stop() {
          rI.disconnect()
        }
      }
    }
    var Zx = iI(38888),
      Kx = iI(44381),
      yx = iI(38882),
      cx = iI(5893),
      nx = iI(5939);
    const Cx = {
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

    function Fx(II) {
      return new Nx(II)
    }
    class Nx {
      constructor(II) {
        this.shell = II, this.tracker = new au.d, this.gpu = new gx, this.pacing = new xx, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Ex, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new kx.e(this.tracker, ((II, JI, iI, pI) => {
          this.shell.mainStalled(II, JI, iI, pI)
        }), (II => this.shell.zN(II))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = II => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, II.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(II) {
          const JI = Px.thisPageLoadSampled;
          let iI = 0;
          JI && "webgpu" !== II.backend && II.canvas.addEventListener("webglcontextlost", (() => {
            iI++
          }));
          const pI = new Xx.c,
            rI = new qx({
              sampled: JI,
              backend: II.backend,
              menuOpen: Dx.v,
              inGame: () => II.inGame(),
              renderLosses: () => iI + Ix.M.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: hx,
              hideCauses: pI,
              send: II => {
                let {
                  values: JI,
                  context: iI
                } = II;
                (0, Px.logClientMeasurement)("tab_show_frames", JI, iI)
              }
            });
          return JI && pI.listen(), rI
        }(II), (0, Zx.b)(II.backend, II.canvas, II.adapterVendor), this.tracker.start((() => !II.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, cx.c)("wasm", (() => {
          const {
            n: JI,
            sampleCount: iI
          } = (0, Kx.g)();
          return `${II.backend}, quality steps aim at up to ${nx.c.target.maxFps} fps, pixel n ${JI}, msaa ${iI}`
        }), (JI => {
          JI.setLoadCounts(II.readLoadCounts), this.frameDebug = JI
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(II) {
        var JI;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(II), this.tracker.onAnimationFrame(II), null === (JI = this.frameDebug) || void 0 === JI || JI.animationFrame()
      }
      sendsWent(II, JI, iI) {
        this.ping.onFrame(II.headerWord(um.I.PingSent), JI), this.sendsStartMs = JI, this.sendsEndMs = iI
      }
      frameRan(II, JI, iI, pI) {
        var rI;
        this.ping.onFrame(II.headerWord(um.I.PingSent), iI);
        const mI = this.tracker;
        this.pacing.onFrame(II, mI.isSampling(), pI);
        const EI = II.headerWord(um.I.TickUs) / 1e3 + (0, hm.M)();
        var gI;
        (mI.oq(EI), this.showFrames.frameRan(II, pI), null === (rI = this.frameDebug) || void 0 === rI || rI.wasmFrame(II, JI, iI, pI, mI.isSampling(), EI), null !== this.game) && (null === (gI = this.frameDebug) || void 0 === gI || gI.inGame());
        const wI = this.sendsStartMs >= JI ? this.sendsEndMs - this.sendsStartMs : 0,
          MI = Math.max(0, iI - JI - EI - wI);
        if ("drawn" !== pI) return void("paced" === pI ? (this.pacedCpuMs += MI, this.mainStall.paced()) : "skipped" === pI && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(JI), mI.onFrameStart(JI);
        this.gpu.onFrame(II.headerWord(um.I.GpuSampled), II.headerWord(um.I.GpuTimed), II.headerWord(um.I.GpuFrameUs), mI.isSampling()) && mI.onGpuSampleStarted(), mI.onFrameCpu(MI + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(JI)
      }
      framePaced() {
        var II;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (II = this.frameDebug) || void 0 === II || II.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const II = this.shell.joinedGame();
        if (II !== this.game) {
          const iI = null === this.game;
          var JI;
          if (this.game = II, null !== II) null === (JI = this.frameDebug) || void 0 === JI || JI.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, iI ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== II
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(II) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = II
        }
        this.fpsFrames++;
        const JI = II - this.fpsSpanStartMs;
        if (!(JI < Uu.e)) {
          if (!document.hidden) {
            const iI = 1e3 * this.fpsFrames / JI;
            this.firstSpanFps ??= iI, this.initialFps = this.firstSpanFps, this.fpsOverTime = iI, (0, mx.g)(iI, II)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = II
        }
      }
      flush() {
        const II = this.followGame(),
          {
            cpuFrameMs: JI,
            refreshHz: iI,
            cpuBottleneck: pI,
            frameIntervalCv: rI,
            ...mI
          } = this.tracker.snapshotAndReset(),
          EI = this.shell.inGame(),
          gI = EI && this.inGameAtLastFlush,
          wI = gI ? mI : (0, du.g)(mI),
          MI = this.pacing.snapshotAndReset(gI),
          uI = (0, ex.l)();
        this.inGameAtLastFlush = EI, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const xI = this.shell.shaderPackSpotFrames(),
          kI = this.spotFramesAtLastFlush,
          PI = null !== xI && null !== kI && xI !== kI && xI > 0;
        if (this.spotFramesAtLastFlush = xI, !II || !this.shell.canSend()) return;
        const LI = performance.now(),
          XI = (0, Qu.v)((0, Qu.r)(LI), this.unsentPage),
          HI = function(II, JI, iI, pI, rI, mI, EI, gI) {
            var wI, MI, uI, xI, kI;
            let eI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              PI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : ex.g;
            const DI = {},
              {
                canvas: LI
              } = II,
              XI = (0, Ru.e)({
                refreshHz: JI.refreshHz,
                msaa: II.msaa(),
                autoMsaaOff: (0, yx.c)()
              });
            for (const HI of (0, tu.h)()) {
              const qI = HI.name;
              let hI;
              if ((0, Su.xb)(qI)) hI = (0, Qu.b)(qI);
              else if ((0, Qu.f)(qI)) hI = gI[qI];
              else if ((0, Ru.f)(qI)) hI = XI[qI];
              else switch (qI) {
                case "fps":
                  hI = pI;
                  break;
                case "vg":
                  hI = rI;
                  break;
                case "iw":
                  hI = (0, Ku.y)((0, Kx.g)().n);
                  break;
                case "pw":
                  hI = Math.max(LI.width, LI.height);
                  break;
                case "rw":
                  hI = Math.min(LI.width, LI.height);
                  break;
                case "mw":
                  hI = navigator.hardwareConcurrency || null;
                  break;
                case "Ew":
                  hI = (0, qg.getWebGpuSupported)();
                  break;
                case "gw":
                  hI = null === II.fallbackReason ? null : Cx[II.fallbackReason];
                  break;
                case "ww":
                  hI = JI.cpuFrameMs;
                  break;
                case "Mw":
                  hI = JI.refreshHz;
                  break;
                case "uw":
                  hI = JI.cpuBottleneck;
                  break;
                case "xw":
                  hI = JI.frameIntervalCv;
                  break;
                case "kw":
                  hI = JI.frameMs;
                  break;
                case "ew":
                  hI = JI.tickMs;
                  break;
                case "qw":
                  hI = JI.mainBusyShare;
                  break;
                case "hw":
                  hI = JI.mainProbeDelayMs;
                  break;
                case "Pw":
                  hI = JI.longAnimationFramesPerMin;
                  break;
                case "Dw":
                  hI = JI.longAnimationFrameTimeShare;
                  break;
                case "Lw":
                  hI = JI.longAnimationFrameScriptShare;
                  break;
                case "Xw":
                  hI = JI.framesOver50msPerMin;
                  break;
                case "Hw":
                  hI = JI.framesOver100msPerMin;
                  break;
                case "Zw":
                  hI = JI.gpuPassMs;
                  break;
                case "Kw":
                  hI = JI.gpuSubmitToDoneMs;
                  break;
                case "yw":
                  hI = iI.lagP50Ms;
                  break;
                case "nw":
                  hI = iI.lagP90Ms;
                  break;
                case "Cw":
                  hI = iI.heldShare;
                  break;
                case "Sw":
                  hI = (0, su.g)(mI);
                  break;
                case "Jw":
                  hI = EI;
                  break;
                case "Fw":
                case "Nw":
                case "Aw":
                case "Vw":
                case "bw":
                case "Ww":
                case "Gw":
                case "jw":
                case "ow":
                case "fw":
                case "tw":
                case "Tw":
                case "dw":
                case "aw":
                case "Ow":
                  hI = null;
                  break;
                case "Yw":
                  hI = PI.wearers;
                  break;
                case "xM":
                  hI = (0, qg.getPlatformType)();
                  break;
                case "kM":
                  hI = (0, qg.getGpuVendor)();
                  break;
                case "eM":
                  hI = px.d[II.backend];
                  break;
                case "PM":
                  hI = (0, vu.b)();
                  break;
                case "DM":
                  hI = (0, qg.getOperatingSystem)();
                  break;
                case "LM":
                  hI = (0, qg.getTrafficSource)();
                  break;
                case "XM":
                  hI = null !== (wI = zi.d.get("gameEntrySource")) && void 0 !== wI ? wI : Tu.g;
                  break;
                case "HM":
                  hI = null !== (MI = JI.frameLimiter) && void 0 !== MI ? MI : Tu.g;
                  break;
                case "qM":
                  hI = (0, Ou.g)();
                  break;
                case "hM":
                  hI = null !== (uI = (0, Yu.g)()) && void 0 !== uI ? uI : Tu.g;
                  break;
                case "ZM":
                  hI = (0, Ou.e)(LI.width, LI.height);
                  break;
                case "KM":
                  hI = (0, tu.k)(-(new Date).getTimezoneOffset());
                  break;
                case "VM":
                  hI = null !== (xI = II.fallbackReason) && void 0 !== xI ? xI : Tu.g;
                  break;
                case "GM":
                  hI = "ready";
                  break;
                case "jM":
                  hI = (0, qg.getSoftwareRenderer)();
                  break;
                case "cM":
                  hI = (0, zu.c)();
                  break;
                case "nM":
                  hI = (0, Bu.c)().replayState;
                  break;
                case "CM":
                  hI = (0, Bu.c)().replaySelection;
                  break;
                case "FM":
                  hI = null !== II.shaderPackReach() ? "true" : "false";
                  break;
                case "NM":
                  hI = Jx.shaderPackPage.presetLabel(null !== II.shaderPackReach());
                  break;
                case "AM": {
                  const JI = II.shaderPackImpl();
                  hI = null === JI ? "none" : (0, rx.g)(JI, eI);
                  break
                }
                case "oM":
                  hI = null !== (kI = II.shaderPackReach()) && void 0 !== kI && kI.sceneDepth ? "true" : "false";
                  break;
                case "fM": {
                  const JI = II.shaderPackReach();
                  hI = null !== JI && void 0 !== JI && JI.sunShadow ? "all" : null !== JI && void 0 !== JI && JI.airShadow ? "air" : "none";
                  break
                }
                case "sM":
                  hI = (0, ix.c)();
                  break;
                case "tM":
                  hI = Ix.J;
                  break;
                case "RM":
                  hI = (0, Qu.i)();
                  break;
                case "QM":
                  hI = lu.c;
                  break;
                case "UM":
                  hI = PI.shownBand;
                  break;
                case "lM":
                  hI = PI.nearBand;
                  break;
                case "yM": {
                  const JI = II.dF();
                  hI = null === JI ? Tu.g : String(JI);
                  break
                }
                case "bM":
                case "WM":
                  hI = Tu.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${qI}`)
              }
              if (void 0 === hI) throw new Error(`Metric ${qI} has no value`);
              DI[qI] = hI
            }
            return DI
          }(this.shell, {
            cpuFrameMs: JI,
            refreshHz: iI,
            cpuBottleneck: pI,
            frameIntervalCv: rI,
            ...wI
          }, MI, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), XI, PI, uI);
        if (qI = this.shell.writeCmd, hI = eI.yd, ZI = function(II) {
            const JI = (0, Ki.f)((0, ur.j)(II)),
              iI = new Uint8Array(DI.Rd.BYTES + JI.length);
            return new DataView(iI.buffer).setUint16(0, ur.c.AnalyticsUpdate, !0), iI.set(JI, DI.Rd.BYTES), iI
          }(HI), (0, wr.b)(), !qI(DI.m.Send, hI, ZI)) return this.unsentPage = XI, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var qI, hI, ZI;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, su.f), (0, Qu.q)(HI, "wasm", LI)
      }
    }
    var Ax = iI(55),
      Vx = iI(1928),
      bx = iI(1955),
      Wx = iI(1270),
      Gx = iI(870),
      jx = iI(42437),
      ox = iI(7724);
    const fx = new Set(["forward", "backward", "left", "right"].flatMap((II => Ax.l[II]))),
      sx = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class tx {
      constructor(II) {
        this.deps = II, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(II, JI, iI) {
        const pI = Sx(II, JI);
        !this.reported && null !== pI && this.deps.inTouchLayout() && (this.held.add(pI), this.keys.add(`${II||"none"}/${JI}`), this.since ??= iI)
      }
      keyUp(II, JI) {
        const iI = Sx(II, JI);
        null !== iI && this.held.delete(iI), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(II) {
        if (this.reported || null === this.since) return;
        const JI = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === JI) return void this.releaseAll();
        if (II - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, JI)), this.padInHold ||= this.deps.padActive(), II - this.since < 1500) return;
        const iI = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, iI || this.stillHolds++, (iI || this.stillHolds >= 3) && (this.reported = !0, this.deps.qx({
          moved: iI,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (iI ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Sx(II, JI) {
      if ("" !== II) return fx.has(II) ? II : null;
      const iI = JI.toLowerCase();
      return sx.has(iI) ? iI : null
    }

    function Tx() {
      const II = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((II => II ? [II.id.slice(0, 60)] : []));
      return II.length > 0 ? II.join(" | ") : "none"
    }

    function dx(II) {
      const JI = II.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Px.logClientLineFromEveryPage)(JI, {
        ...(0, Wx.e)(),
        client: "wasm",
        keys: II.keys.slice(0, 120),
        holds: String(II.holds),
        max_speed: II.maxSpeed.toFixed(2),
        active_device: zi.d.get("activeInputDevice"),
        pads: Tx().slice(0, 160),
        pad_holds: String(II.padHolds),
        focused: String(document.hasFocus()),
        site: Gx.siteUsed,
        mobile: String((0, qg.isMobile)()),
        PM: (0, vu.b)(),
        android: String((0, bx.c)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, bx.i)(navigator.userAgent))
      })
    }

    function ax(II) {
      const JI = new tx({
        speed: () => function(II) {
          if (null === II || void 0 === II || !II.isCoreRunning || !II.localPlayerAlive()) return null;
          const JI = II.api.apiView;
          return Math.hypot(DI.v.localVel(JI, 0, 0), DI.v.localVel(JI, 0, 2))
        }(II()),
        inTouchLayout: () => zi.d.get("isTouchScreen") && "inGame" === zi.d.get("gameState") && !(0, Dx.v)(),
        joystickPushed: jx.h,
        padActive: Vx.l,
        qx: dx
      });
      let iI = 0;
      const pI = () => {
          window.clearInterval(iI), iI = 0
        },
        rI = II => {
          II.repeat || (0, ox.e)(II.target) || (JI.keyDown(II.code, II.key, performance.now()), JI.timing && 0 === iI && (iI = window.setInterval((() => {
            JI.sample(performance.now()), JI.done ? gI() : JI.timing || pI()
          }), 100)))
        },
        mI = II => {
          JI.keyUp(II.code, II.key)
        },
        EI = () => {
          JI.releaseAll()
        };
      window.addEventListener("keydown", rI, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", mI, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", EI);
      const gI = () => {
        pI(), window.removeEventListener("keydown", rI, {
          capture: !0
        }), window.removeEventListener("keyup", mI, {
          capture: !0
        }), window.removeEventListener("blur", EI)
      };
      return gI
    }
    var Ox = iI(45945);

    function Yx(II, JI, iI) {
      const pI = new Map;
      return function(II, JI, iI) {
        var pI, rI, mI, EI, gI, wI, MI;
        const uI = (0, Ox.b)(II, JI, iI[0], iI[1], iI[2]),
          xI = uI ? null !== (pI = uI.textCell) && void 0 !== pI ? pI : uI.rect.anchor : iI,
          kI = JI(xI[0], xI[1], xI[2]);
        return {
          pos: [iI[0], iI[1], iI[2]],
          noticeboardSpan: uI && {
            width: uI.rect.width,
            height: uI.rect.height
          },
          text: null !== (rI = null === kI || void 0 === kI || null === (mI = kI.persisted) || void 0 === mI || null === (EI = mI.shared) || void 0 === EI ? void 0 : EI.text) && void 0 !== rI ? rI : "",
          textSize: null !== (gI = null === kI || void 0 === kI || null === (wI = kI.persisted) || void 0 === wI || null === (MI = wI.shared) || void 0 === MI ? void 0 : MI.textSize) && void 0 !== gI ? gI : null
        }
      }(((II, iI, pI) => JI.XE(II, iI, pI)), ((JI, iI, rI) => {
        const mI = `${JI},${iI},${rI}`;
        return pI.has(mI) || pI.set(mI, (0, zp.b)(II, JI, iI, rI)), pI.get(mI)
      }), iI)
    }

    function Rx(II) {
      if (II === AE.c) return 0;
      const JI = (0, GE.e)(II);
      if (void 0 !== JI && JI <= qm.MAX_BLOCK_ID) return JI;
      const iI = (0, GE.e)(II.split("|")[0]);
      if (void 0 !== iI && iI <= qm.MAX_BLOCK_ID && (0, qm.rootMetaDescOf)(iI) === II) return iI;
      throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Qx = iI(44377);

    function Ux(II) {
      const JI = null !== II && 0 !== (DI.v.playerFlags(II.api.apiView, 0) & DI.Ad.CursorAim);
      JI !== (0, Qx.o)() && (0, Qx.N)(JI, null !== II)
    }

    function lx(II) {
      return (0, jm.b)(om.I, II)
    }
    var vx = iI(44568);
    const zx = new class {
      constructor(II) {
        this.importGame = II, this.loads = new Map, this.loaded = new Map
      }
      load(II) {
        const JI = (0, mI.Xb)(II);
        if (!EI.has(JI)) return Promise.resolve(void 0);
        let iI = this.loads.get(JI);
        return iI || (iI = this.importGame(JI).then((II => {
          const iI = II.default;
          if ("function" !== typeof iI) throw new Error(`${JI}'s client code has no default-exported factory`);
          return this.loaded.set(JI, iI), iI
        })).catch((II => {
          throw this.loads.delete(JI), II
        })), this.loads.set(JI, iI)), iI
      }
      loadedFactory(II) {
        const JI = (0, mI.Xb)(II);
        if (!EI.has(JI)) return;
        const iI = this.loaded.get(JI);
        if (!iI) throw new Error(`${JI}'s client code started before it loaded`);
        return iI
      }
    }((II => iI(56037)(`./${II}/${II}Client`)));
    let Bx = null,
      Ik = null;
    async function Jk(II) {
      Bx ??= Promise.all([iI.e(364), iI.e(131), iI.e(37)]).then((() => iI(66745))).then((II => {
        Ik = II.createDefaultClientPlugins
      }), (II => {
        throw Bx = null, II
      })), await Promise.all([zx.load(II), Bx])
    }

    function ik(II) {
      II.load(new Up(XE, new hE))
    }
    let pk = !1;
    const rk = new WeakMap;

    function mk(II) {
      try {
        II()
      } catch (JI) {
        console.error("[bloxd-wasm-client] a session-end step failed", JI)
      }
    }

    function Ek(II, JI) {
      ! function() {
        var II, JI;
        PE.Howler.volume();
        const iI = PE.Howler;
        null === (II = iI._autoResume) || void 0 === II || II.call(iI), null === (JI = iI._autoSuspend) || void 0 === JI || JI.call(iI)
      }();
      const iI = new ZI(JI.core, JI.memory, JI.audio);
      let mI;
      try {
        mI = new dE(iI, JI.options)
      } catch (kI) {
        return II.crash(OE.G, kI), null
      }(0, MI.f)(aE(iI, mI));
      const EI = new Ju({
        running: II,
        api: iI,
        core: JI.core,
        memory: JI.memory,
        staleOr: JI.staleOr,
        reportFault: JI.reportReplayFault,
        options: JI.options,
        sessionInfo: JI.sessionInfo,
        replayShaderPack: JI.replayShaderPack
      });
      (0, hm.C)();
      const xI = new pE({
        api: iI,
        tables: mI,
        sessionInfo: JI.sessionInfo,
        gameFactory: II => zx.loadedFactory(II),
        defaultPlugins: (II, JI, iI, pI) => {
          if (null === Ik) throw new Error("The default plugins started before they loaded");
          return Ik(II, JI, iI, pI)
        },
        serverOptions: JI.options,
        onNetEvent: II => {
          EI.netEvent(II), JI.onNetEvent(II)
        },
        playSound: (II, iI, pI, rI, mI, EI, gI) => JI.audio.playGame(II, iI, pI, rI, mI, EI, gI),
        preloadSounds: II => {
          JI.audio.preload(Sp(II))
        },
        onSessionEnd: () => {
          mk(rI.m), mk(FE), mk((() => {
            pI.b.closeDialog()
          })), mk((() => {
            JI.audio.endSession()
          }))
        },
        beforeWrite: JI.beforeWrite,
        beforeOp: JI.beforeOp,
        cameraScreen: CE,
        showCameraFacing: NE,
        reportCameraFault: JI.reportCameraFault,
        onEventOverflow: JI.onEventOverflow,
        screenBandY: wI.h,
        replayEntities: EI.entityHooks,
        hasPackModel: JI.hasPackModel,
        connectionSuspended: JI.connectionSuspended
      });
      return xI.attach(II), rk.set(xI, EI), gE(xI.items, JI.audio), JI.audio.preload(Sp(kE)),
        function(II) {
          II.setClientFreeCameraGrant("isDev", !1);
          const JI = JI => {
            II.setClientFreeCameraGrant("hasDeveloperRank", JI.playerHasRank("developer"))
          };
          wk.set(II, (0, gI.r)("userContextUpdated", JI))
        }(xI), pk || (pk = !0, (0, gI.r)("appManagerUpdated|menuStack", (II => {
          0 === II.length && (0, uI.p)().includes(uI.e) && (0, uI.r)(uI.e)
        }))), xI
    }

    function gk(II) {
      try {
        II.closeGame()
      } finally {
        var JI, iI;
        null === (JI = rk.get(II)) || void 0 === JI || JI.stop(), rk.delete(II), null === (iI = wk.get(II)) || void 0 === iI || iI(), wk.delete(II)
      }
    }
    const wk = new WeakMap
  },
  44381: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      g: () => kI,
      j: () => qI,
      m: () => ZI,
      q: () => hI,
      s: () => yI
    });
    var pI = iI(933),
      rI = iI(12),
      mI = iI(19),
      EI = iI(5931),
      gI = iI(1689),
      wI = iI(38882),
      MI = iI(1005),
      uI = iI(114),
      xI = iI(926);

    function kI() {
      var II;
      const JI = (0, EI.C)(),
        iI = function(II, JI) {
          return {
            sampleCount: II.antiAliasing ? 4 : 1,
            n: (0, EI.w)(II.pixelScale, JI),
            pixelated: (0, EI.t)(II.pixelSmoothing)
          }
        }(rI.d.get("clientEscMenuOptions"), JI);
      return iI.sampleCount > 1 && (0, wI.c)() && (iI.sampleCount = 1), iI.n = null !== (II = (0, wI.r)()) && void 0 !== II ? II : iI.n, pI.e.includes((0, uI.getSoftwareRenderer)()) && (iI.sampleCount = 1, iI.n = Math.max(iI.n, (0, EI.w)(xI.v.pixelScale, JI))), iI
    }
    let eI = null,
      PI = null;
    const DI = new Set;
    let LI = null;

    function XI() {
      for (const II of DI) II()
    }

    function HI() {
      if (null === eI) {
        const II = document.createElement("div");
        II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), PI = II, eI = new EI.e(II, XI)
      }
      return eI
    }

    function qI(II) {
      const JI = (0, EI.m)(),
        [iI, pI] = HI().size(JI);
      return (0, EI.i)(iI, pI, JI, II.n)
    }

    function hI(II) {
      var JI, iI, pI, rI;
      const mI = (0, EI.m)(),
        [wI, MI] = HI().size(mI);
      if (wI <= 0 || MI <= 0) return null;
      const uI = (0, EI.i)(wI, MI, mI, kI().n);
      return (0, EI.g)(II, uI), II.style.left = `${null!==(JI=null===(iI=LI)||void 0===iI?void 0:iI.rect.left)&&void 0!==JI?JI:0}px`, II.style.top = `${null!==(pI=null===(rI=LI)||void 0===rI?void 0:rI.rect.top)&&void 0!==pI?pI:0}px`, (0, gI.ib)(II.style, LI), uI
    }

    function ZI(II) {
      LI = II, HI(), (0, gI.db)(PI.style, II, ""), XI()
    }

    function KI(II, JI) {
      II.style.imageRendering = (0, EI.F)(JI.pixelated)
    }

    function yI(II, JI) {
      const iI = (0, mI.r)("appManagerUpdated|clientEscMenuOptions", (() => {
          KI(II, kI()), JI()
        })),
        pI = (0, wI.D)(JI),
        rI = (0, MI.u)(JI);
      return HI(), DI.add(JI), () => {
        iI(), pI(), rI(), DI.delete(JI)
      }
    }
  },
  44437: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI,
      e: () => KI,
      f: () => uI,
      h: () => AI,
      i: () => eI,
      j: () => NI,
      l: () => FI,
      o: () => bI,
      q: () => WI,
      u: () => CI
    });
    var pI = iI(3461),
      rI = iI(5879);
    const mI = 8388608,
      EI = 65536;
    const gI = 1e3,
      wI = 3e4;
    class MI extends Error {
      constructor(II, JI, iI) {
        super(`${"fetch"===II?"fetching":"decoding"} ${JI} failed`, iI), this.stage = II, this.source = JI, this.name = "ShellImageError"
      }
    }
    async function uI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.z,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return PI(await xI(II, JI), "string" === typeof II ? II : null, iI)
    }
    async function xI(II, JI) {
      if ("string" !== typeof II) return II;
      try {
        return await JI(II)
      } catch (iI) {
        throw new MI("fetch", II, {
          cause: iI
        })
      }
    }
    let kI = null;

    function eI(II) {
      kI = II
    }
    async function PI(II, JI, iI) {
      const pI = kI,
        rI = null === pI ? 0 : performance.now();
      let mI, EI = 0;
      try {
        const JI = new Blob([II.slice()], {
            type: "image/png"
          }),
          rI = createImageBitmap(JI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: iI
          });
        EI = null === pI ? 0 : performance.now(), mI = await rI
      } catch (gI) {
        throw new MI("decode", null !== JI && void 0 !== JI ? JI : `${II.byteLength} bytes`, {
          cause: gI
        })
      }
      if (null !== pI) try {
        pI({
          url: JI,
          bytes: II.byteLength,
          width: mI.width,
          height: mI.height,
          startMs: rI,
          returnedMs: EI,
          resolvedMs: performance.now()
        })
      } catch (wI) {
        console.warn("an image decode listener threw", wI)
      }
      return mI
    }
    let DI = null;
    const LI = new Map;
    let XI = 1;
    const HI = new Map,
      qI = new Map,
      hI = new Map;
    let ZI = null;

    function KI(II) {
      var JI;
      if (DI = II, null !== II) {
        null === (JI = II.N7) || void 0 === JI || JI.call(II, nI);
        for (const [JI, iI] of LI) yI(II, JI, iI);
        LI.clear()
      }
    }

    function yI(II, JI, iI) {
      HI.has(JI) && void 0 !== II.Y1 ? II.Y1(JI, iI) : II.R7(JI, iI)
    }

    function cI(II, JI) {
      DI ? yI(DI, II, JI) : LI.set(II, JI)
    }

    function nI(II) {
      const JI = HI.get(II);
      void 0 === JI || JI.decoding || (JI.decoding = !0, PI(JI.bytes, JI.url, JI.orientation).then((iI => {
        JI.decoding = !1, HI.get(II) === JI ? (JI.failures = 0, cI(II, iI)) : iI.close()
      }), (iI => {
        JI.decoding = !1, JI.failures++, 1 === JI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, iI), setTimeout((() => {
          nI(II)
        }), Math.min(gI * 2 ** (JI.failures - 1), wI))
      })))
    }

    function CI() {
      var II;
      return "function" === typeof(null === (II = DI) || void 0 === II ? void 0 : II.tJI)
    }

    function FI(II, JI, iI) {
      const pI = DI;
      if (void 0 === (null === pI || void 0 === pI ? void 0 : pI.tJI)) return null;
      const rI = XI++;
      return pI.tJI(rI, JI, iI, II), rI
    }

    function NI(II) {
      const JI = XI++;
      return cI(JI, II), JI
    }
    async function AI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.z,
        rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (mI && "string" === typeof JI && function() {
          if (null === ZI) {
            if ("undefined" === typeof window) return !1;
            let II = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === II) try {
              II = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ZI = "off" !== II
          }
          return ZI
        }()) {
        const pI = function(II, JI, iI, pI) {
          const rI = `${iI} ${II}`,
            mI = qI.get(rI);
          if (void 0 === mI) {
            const mI = {
              key: rI,
              holders: new Set([pI]),
              loaded: VI(II, JI, iI, !0)
            };
            return qI.set(rI, mI), mI.loaded.then((II => {
              hI.set(II.id, mI)
            }), (() => {
              qI.get(rI) === mI && qI.delete(rI)
            })), mI.loaded
          }
          if (mI.holders.has(pI)) return null;
          return mI.holders.add(pI), mI.loaded.catch((() => VI(II, JI, iI, !0)))
        }(JI, iI, rI, II);
        if (null !== pI) return pI
      }
      return VI(JI, iI, rI, mI)
    }
    async function VI(II, JI, iI, pI) {
      const gI = "string" === typeof II ? II : null,
        wI = await xI(II, JI),
        MI = await PI(wI, gI, iI),
        {
          width: uI,
          height: kI
        } = MI,
        eI = XI++;
      return pI && uI * kI * 4 >= ((0, rI.l)() ? EI : mI) && HI.set(eI, {
        bytes: wI.slice(),
        url: gI,
        orientation: iI,
        decoding: !1,
        failures: 0
      }), cI(eI, MI), {
        id: eI,
        width: uI,
        height: kI
      }
    }

    function bI(II, JI) {
      const iI = hI.get(JI);
      void 0 !== iI && (!iI.holders.delete(II) || iI.holders.size > 0) || GI(JI)
    }

    function WI(II) {
      const JI = hI.get(II);
      void 0 !== JI && JI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : GI(II)
    }

    function GI(II) {
      var JI;
      const iI = hI.get(II);
      void 0 !== iI && (hI.delete(II), qI.get(iI.key) === iI && qI.delete(iI.key)), HI.delete(II);
      const pI = LI.get(II);
      if (pI) return pI.close(), void LI.delete(II);
      null === (JI = DI) || void 0 === JI || JI.J9(II)
    }
  },
  38268: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => gI,
      i: () => EI,
      l: () => rI,
      p: () => pI
    });
    const pI = {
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
      rI = "/textures/dayNight/sun.png",
      mI = "/textures/dayNight/moon.png",
      EI = "/textures/dayNight/stars",
      gI = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  39057: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => EI,
      g: () => MI,
      j: () => wI
    });
    var pI = iI(468);
    const rI = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      mI = {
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

    function EI(II) {
      var JI;
      return null !== (JI = mI[II]) && void 0 !== JI ? JI : {
        translationKey: ""
      }
    }
    const gI = {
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

    function wI(II) {
      return rI.includes(II)
    }

    function MI(II) {
      var JI;
      return !0 === (null === II || void 0 === II || null === (JI = II.customAttributes) || void 0 === JI ? void 0 : JI.cannotEnchant)
    }

    function uI(II) {
      const JI = Math.sin(II / 80),
        iI = II => {
          if (II <= 0) return 0;
          if (II > 1) return 1;
          let JI = 0;
          const iI = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let pI = 0; pI < iI.length; pI++) {
            JI += (pI % 2 === 0 ? 1 : -1) * iI[pI] * Math.pow(II, 2 + pI) / (2 + pI)
          }
          return 72 * JI
        },
        pI = .3 - .78 * JI,
        rI = .5 - .78 * JI,
        mI = .6 - .7 * JI,
        EI = .8 - .6 * JI;
      let gI = iI(pI),
        wI = iI(rI) - gI,
        MI = iI(mI) - wI - gI,
        uI = iI(EI) - MI - wI - gI;
      pI < .041 && (wI /= 1 - gI, MI /= 1 - gI, uI /= 1 - gI, gI = 0), rI < .041 && (gI /= 1 - wI, MI /= 1 - wI, uI /= 1 - wI, wI = 0), mI < .041 && (gI /= 1 - MI, wI /= 1 - MI, uI /= 1 - MI, MI = 0), EI < .041 && (gI /= 1 - uI, wI /= 1 - uI, MI /= 1 - uI, uI = 0);
      return {
        commonProb: gI,
        uncommonProb: wI,
        rareProb: MI,
        epicProb: uI,
        legendaryProb: 1 - (uI + MI + wI + gI)
      }
    }

    function xI(II, JI) {
      const {
        min: iI,
        max: rI
      } = gI[II][JI], mI = pI.d.sampleUniformIntDistribution(iI, rI, "includeMax");
      return {
        ...uI(mI),
        level: mI
      }
    }
  },
  47009: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      d: () => mI,
      g: () => gI,
      i: () => EI,
      j: () => MI
    });
    const pI = 64,
      rI = 8e3,
      mI = 20,
      EI = 10,
      gI = 5e3,
      wI = gI + 3e3;

    function MI(II, JI) {
      const iI = JSON.stringify(JI);
      return 0 === II.length || II.length > pI || iI.length > rI ? (console.error(`Not sending game message ${JSON.stringify(II.slice(0,pI))}: its type must be 1-${pI} characters and its data's JSON at most ${rI} (${iI.length})`), null) : {
        KE: II,
        yE: iI
      }
    }
  },
  44257: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => gI
    });
    var pI = iI(468),
      rI = iI(13073);
    const mI = new Set(rI.l),
      EI = new Map;

    function gI(II, JI) {
      let iI = EI.get(JI);
      void 0 === iI && (iI = new Map, EI.set(JI, iI));
      let rI = iI.get(II);
      return void 0 === rI && (rI = `${II}${(0,pI.w)(JI)}`, iI.set(II, rI)), rI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);