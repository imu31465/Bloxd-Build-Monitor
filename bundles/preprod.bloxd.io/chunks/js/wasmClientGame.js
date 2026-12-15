export const id = 82;
export const ids = [82];
export const modules = {
  55334: (DD, JD, FD) => {
    var kD = {
      "./bedwars/bedwarsClient": [66305, 145, 146, 288, 11],
      "./bridgeBattle/bridgeBattleClient": [66419, 12],
      "./buildAFactory2/buildAFactory2Client": [66428, 101, 104, 103, 105, 102, 210, 13],
      "./carDash/carDashClient": [66457, 105, 14],
      "./classic/classicClient": [66462, 15],
      "./classic/smp2/smp2Client": [66470, 16],
      "./clutch/clutchClient": [66490, 17],
      "./containmentBreach/containmentBreachClient": [66497, 18],
      "./cooking/cookingClient": [66649, 19],
      "./defusal/defusalClient": [66656, 20],
      "./frontline/frontlineClient": [66662, 101, 104, 103, 105, 102, 286, 21],
      "./goalRush/goalRushClient": [66687, 22],
      "./greenville/greenvilleClient": [66690, 209, 260, 23],
      "./hideseek/hideseekClient": [66800, 24],
      "./luckyBedwars/luckyBedwarsClient": [66804, 145, 146, 288, 25],
      "./murderMystery/murderMysteryClient": [66809, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66814, 27],
      "./oneBlock/oneBlockClient": [66822, 28],
      "./plots/plotsClient": [66836, 357, 210, 29],
      "./pvpCiv/pvpCivClient": [66910, 30],
      "./secretSanta/secretSantaClient": [66918, 209, 31],
      "./shooting/shootingClient": [66935, 146, 286, 32],
      "./skyIslands/skyIslandsClient": [66940, 33],
      "./skyblock/skyblockClient": [66947, 104, 319, 358, 128, 260, 34],
      "./snowballForts/snowballFortsClient": [67022, 209, 35],
      "./tsunami/tsunamiClient": [67024, 36]
    };

    function sD(DD) {
      if (!FD.o(kD, DD)) return Promise.resolve().then((() => {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }));
      var JD = kD[DD],
        sD = JD[0];
      return Promise.all(JD.slice(1).map(FD.e)).then((() => FD(sD)))
    }
    sD.keys = () => Object.keys(kD), sD.id = 55334, DD.exports = sD
  },
  46524: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      e: () => xD
    });
    var kD = FD(132),
      sD = FD(44955);

    function UD(DD, JD) {
      return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
    }

    function xD(DD, JD) {
      var FD, UD, xD;
      return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
    }
  },
  42157: (DD, JD, FD) => {
    function kD(DD, JD, FD, kD) {
      return !(FD && !DD.aimable) && (!JD || DD.gun && "head" !== kD)
    }

    function sD(DD) {
      return Math.max(.1 * DD, 1)
    }

    function UD(DD, JD) {
      return !DD && JD
    }
    FD.d(JD, {
      d: () => UD,
      f: () => sD,
      j: () => kD
    })
  },
  42159: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => xD
    });
    let kD = null;
    const sD = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      UD = {
        crosshairAccuracy: DD => {
          const JD = sD.crosshairAccuracy.at(-1);
          JD ? JD.hook(DD) : kD = DD
        },
        turnDamageIndicators: DD => {
          var JD;
          null === (JD = sD.turnDamageIndicators.at(-1)) || void 0 === JD || JD.hook(DD)
        },
        turnSoundCues: DD => {
          var JD;
          null === (JD = sD.turnSoundCues.at(-1)) || void 0 === JD || JD.hook(DD)
        }
      };

    function xD(DD, JD) {
      const FD = {
          hook: JD
        },
        xD = sD[DD];
      if (xD.push(FD), "crosshairAccuracy" === DD && null !== kD) {
        const DD = kD;
        kD = null, UD.crosshairAccuracy(DD)
      }
      return () => {
        const DD = xD.indexOf(FD); - 1 !== DD && xD.splice(DD, 1)
      }
    }

    function dD() {
      return UD
    }
  },
  38665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => xD,
      m: () => uD,
      n: () => pD,
      r: () => dD
    });
    var kD = FD(105),
      sD = FD(2493);
    const UD = ".bloxdreplay",
      xD = "application/octet-stream";

    function dD() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UD}`
    }

    function uD() {
      return !(0, kD.isMobileApp)()
    }

    function pD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD();
      return (0, sD.c)(new Blob([DD], {
        type: xD
      }), JD), JD
    }
  },
  39038: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      d: () => UD
    });
    var kD = FD(12289);
    let sD = {
      open: async () => {
        throw new Error(kD.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function UD(DD) {
      sD = DD
    }

    function xD() {
      return sD
    }
  },
  55330: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      e: () => sD
    });
    const kD = new Map;

    function sD(DD, JD) {
      kD.set(DD, JD)
    }

    function UD(DD) {
      return DD ? kD.get(DD) : void 0
    }
  },
  12289: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => pD,
      i: () => zD,
      m: () => uD
    });
    var kD = FD(22);
    const sD = 1500,
      UD = 1e3,
      xD = {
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
      dD = new Set(Object.values(xD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function uD(DD) {
      return DD instanceof Error && dD.has(DD.message) ? DD.message : void 0
    }

    function pD(DD) {
      kD.h.zj("hideBottomMessage", DD.text)
    }

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.timeoutMs) && void 0 !== JD ? JD : "Error" === DD.type ? sD : UD;
      kD.h.zj("showBottomMessage", {
        message: DD.text,
        timeoutLength: FD,
        type: DD.type
      })
    }
  },
  41718: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      e: () => dD,
      h: () => pD,
      j: () => uD,
      n: () => LD
    });
    var kD = FD(730),
      sD = FD(2493),
      UD = FD(7546);
    class xD {
      constructor(DD, JD) {
        this.width = DD, this.capacity = JD, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * JD)
      }
      push(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = this.data,
          kD = this.next * this.width;
        for (let sD = 0; sD < this.width; sD++) FD[kD + sD] = DD[JD + sD];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FD = [],
          kD = (this.next - this.size + this.capacity) % this.capacity;
        for (let sD = 0; sD < this.size; sD++) {
          const UD = (kD + sD) % this.capacity * this.width;
          this.data[UD + DD] >= JD && FD.push(Array.from(this.data.subarray(UD, UD + this.width)))
        }
        return FD
      }
      lines() {
        return this.rows().map((DD => DD.join(",")))
      }
    }
    const dD = 16,
      uD = {
        idle: 0,
        ej: 1,
        VJD: 2,
        bJD: 3,
        Je: 4
      },
      pD = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      zD = {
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
      jD = 12e3,
      tD = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      eD = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      yD = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      hD = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      rD = ["nowMs", "change", "count"];

    function GD(DD) {
      return "js" === DD ? zD.jsClient : zD.wasmClient
    }
    class BD {
      constructor() {
        this.steps = new xD(dD, jD), this.events = new xD(eD.length, jD), this.frames = new xD(yD.length, jD), this.cameraSets = new xD(UD.h, 256), this.changes = new xD(rD.length, 256)
      }
    }
    const LD = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(eD.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(DD, JD) {
        this.startedClient = DD, this.startedAtMs = performance.now(), null !== this.rings ? this.change(GD(DD)) : JD && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(zD.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new BD, null !== this.startedClient && this.changeAt(this.startedAtMs, GD(this.startedClient), 1))
      }
      step(DD, JD) {
        var FD;
        DD[JD + 6] !== uD.Je && (null === (FD = this.rings) || void 0 === FD || FD.steps.push(DD, JD))
      }
      cameraSet(DD, JD) {
        var FD;
        null === (FD = this.rings) || void 0 === FD || FD.cameraSets.push(DD, JD)
      }
      mouseMove(DD, JD) {
        const FD = this.rings;
        if (null === FD) return;
        const kD = this.sample;
        kD[0] = DD.timeStamp, kD[1] = performance.now(), kD[2] = DD.movementX, kD[3] = DD.movementY, kD[4] = JD ? 1 : 0, FD.events.push(kD)
      }
      frame(DD, JD, FD, kD) {
        const sD = this.rings;
        if (null === sD || kD === pD.none) return;
        const UD = this.sample;
        UD[0] = performance.now(), UD[1] = DD, UD[2] = JD, UD[3] = FD, UD[4] = kD, sD.frames.push(UD)
      }
      change(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), DD, JD)
      }
      changeAt(DD, JD, FD) {
        const kD = this.rings;
        if (null === kD) return;
        const sD = this.sample;
        sD[0] = DD, sD[1] = JD, sD[2] = FD, kD.changes.push(sD)
      }
      dumpText() {
        var DD, JD;
        const FD = this.rings;
        return [`look records (${this.startedClient}): ${tD.join(",")}`, ...null !== (DD = null === FD || void 0 === FD ? void 0 : FD.steps.lines()) && void 0 !== DD ? DD : [], `mousemove events: ${eD.join(",")}`, ...null !== (JD = null === FD || void 0 === FD ? void 0 : FD.events.lines()) && void 0 !== JD ? JD : []].join("\n")
      }
      toJson(DD, JD) {
        var FD;
        const sD = DD - 6e4,
          UD = this.rings,
          xD = function(DD, JD) {
            var FD;
            let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const UD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.rows(kD, sD)) && void 0 !== FD ? FD : [];
            return {
              columns: JD,
              fromMs: 0 === UD.length ? null : UD[0][kD],
              rows: UD
            }
          };
        return {
          version: kD.e,
          client: null !== (FD = this.startedClient) && void 0 !== FD ? FD : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: DD,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Xt: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JD,
          outcomes: uD,
          frameKinds: pD,
          changes: zD,
          lookSteps: xD(null === UD || void 0 === UD ? void 0 : UD.steps, tD),
          mouseMoves: xD(null === UD || void 0 === UD ? void 0 : UD.events, eD, 1),
          frames: xD(null === UD || void 0 === UD ? void 0 : UD.frames, yD),
          cameraSets: xD(null === UD || void 0 === UD ? void 0 : UD.cameraSets, hD),
          pageChanges: xD(null === UD || void 0 === UD ? void 0 : UD.changes, rD)
        }
      }
      save(DD) {
        const JD = JSON.stringify(this.toJson(performance.now(), DD));
        (0, sD.c)(new Blob([JD], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46516: (DD, JD, FD) => {
    function kD(DD) {
      switch (DD.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    FD.d(JD, {
      b: () => UD,
      e: () => xD,
      f: () => sD,
      j: () => kD
    });
    const sD = 8,
      UD = 4,
      xD = 3
  },
  12324: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(18),
      sD = FD(1119),
      UD = FD(105);

    function xD() {
      const DD = kD.e.get("clientEscMenuOptions");
      return kD.e.get("isTouchScreen") || (0, UD.isMobile)() ? (0, sD.u)(DD) : DD.mouseSensitivity
    }
  },
  55327: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => sD
    });
    const kD = ["recording", "freecam", "keyframe"];

    function sD() {
      const DD = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(DD[1]) << 32n | BigInt(DD[0])
    }
  },
  43848: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      d: () => uD,
      e: () => dD
    });
    var kD = FD(1517),
      sD = FD(43822);
    const UD = new TextDecoder,
      xD = new TextEncoder;

    function dD(DD, JD) {
      const FD = DD.queries.entityName(JD);
      if (FD === sD.$c) return;
      const xD = DD.memoryData(DD.scratch(), 4 + FD, 4, "entity_name's answer");
      if (!xD) return;
      const dD = xD.getUint32(0, !0),
        uD = UD.decode(new Uint8Array(xD.buffer, xD.byteOffset + 4, FD));
      return (0, kD.d)(uD, !1, dD === sD.ae ? null : dD)
    }

    function uD(DD, JD, FD) {
      const kD = xD.encode(FD);
      if (kD.length > sD.Lb) return !1;
      const UD = DD.memoryView(Uint8Array, DD.scratch(), kD.length, "has_effect's name");
      return !!UD && (UD.set(kD), 1 === DD.queries.hasEffect(JD, kD.length))
    }

    function pD(DD, JD, FD, kD) {
      const xD = DD.queries.blockData(JD, FD, kD);
      if (xD === sD.$c) return;
      const dD = DD.memoryView(Uint8Array, DD.scratch(), xD, "block_data's answer");
      return dD ? JSON.parse(UD.decode(dD)) : void 0
    }
  },
  38566: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      h: () => uD
    });
    var kD = FD(18);
    const sD = 24,
      UD = "farNametags",
      xD = 1e5;

    function dD() {
      var DD;
      return null === (DD = kD.e.get("showDistantNametags")) || void 0 === DD || DD
    }

    function uD() {
      var DD;
      return null !== (DD = function() {
        const DD = new URLSearchParams(window.location.search).get(UD),
          JD = null === DD || "" === DD ? NaN : Number(DD);
        return Number.isFinite(JD) && JD >= 0 ? Math.min(JD, xD) : null
      }()) && void 0 !== DD ? DD : dD() ? 0 : sD
    }
  },
  46513: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      blockIdOf: () => Pj,
      clearWasmCameraScreen: () => Cx,
      creativeItemIds: () => LU.creativeItemIds,
      decodeMapSettings: () => Qj,
      drainTextRerasters: () => sz.b,
      enchantmentPerksOf: () => LU.enchantmentPerksOf,
      endGameHost: () => xt,
      followCursorAim: () => Oj,
      followMenuPrefs: () => cd,
      loadAudio: () => Jt,
      loadClientGame: () => Dt,
      loadTextIcons: () => sz.f,
      rasterText: () => kz.c,
      readBoardToEdit: () => vj,
      readDrawCensus: () => Xj.g,
      setTextHost: () => sz.m,
      setTextLocalPlayer: () => sz.o,
      showInCreativeInvenOf: () => LU.showInCreativeInvenOf,
      startGameHost: () => Ut,
      startShellAnalytics: () => Cj,
      startSkyFeed: () => Ez,
      textChanged: () => sz.u,
      warmText: () => kz.i,
      wasmCameraScreen: () => cx,
      watchTouchWalkKeys: () => oj
    });
    FD(41887);
    var kD = FD(1324),
      sD = FD(42225),
      UD = FD(424);
    const xD = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var dD = FD(22),
      uD = FD(6144),
      pD = FD(42221),
      zD = FD(1564),
      jD = FD(715),
      tD = FD(45439),
      eD = FD(7543),
      yD = FD(41507),
      hD = FD(43822);
    const rD = hD.Pb / 4,
      GD = hD.q.PlaySound,
      BD = hD.q.SoundReset,
      LD = eD.cb.ReplayFailed,
      SD = eD.cb.RecorderEvent;
    class fD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = DD, this.memory = JD, this.audio = FD, this.serverIds = new Int32Array(256).fill(hD.pd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(hD.y.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new hD.gb(DD, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.KDD(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(DD, JD) {
        const FD = this.eventView();
        return new Uint8Array(FD.buffer, FD.byteOffset + DD, JD)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return hD.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return hD.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const DD = this.apiView,
          JD = hD.y.entRenderPtr(DD, 0),
          FD = hD.y.entVisPtr(DD, 0),
          kD = hD.y.entCapacity(DD, 0);
        if (JD !== this.renderPtr || FD !== this.visPtr || kD !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = JD, this.visPtr = FD, this.capacity = kD, this.renderBuffer = this.buffer;
          const DD = this.memoryView(Float32Array, JD, kD * rD, "the render array"),
            sD = this.memoryView(Uint8Array, FD, kD, "the visibility array");
          this.renderCapacity = DD && sD ? kD : 0, this.render = DD && sD ? DD : new Float32Array(0), this.vis = DD && sD ? sD : new Uint8Array(0)
        }
      }
      memoryView(DD, JD, FD, kD) {
        try {
          return (0, yD.r)(DD, this.memory().buffer, JD, FD, kD)
        } catch (sD) {
          return this.keepCorruption(sD), null
        }
      }
      memoryData(DD, JD, FD, kD) {
        try {
          return (0, yD.f)(this.memory().buffer, DD, JD, FD, kD)
        } catch (sD) {
          return this.keepCorruption(sD), null
        }
      }
      scratchData(DD, JD) {
        const FD = this.scratch(),
          kD = this.scratchView;
        return (null === kD || void 0 === kD ? void 0 : kD.buffer) === this.memory().buffer && kD.byteOffset === FD && kD.byteLength >= DD ? kD : (this.scratchView = this.memoryData(FD, DD, 8, JD), this.scratchView)
      }
      reportCorruption(DD) {
        this.keepCorruption(new yD.e(DD))
      }
      keepCorruption(DD) {
        if (!(DD instanceof yD.e)) throw DD;
        this.corruption ??= DD
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(DD, JD, FD) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: kD,
          len: sD
        } = DD;
        this.eventsPtr = kD, this.eventsLen = sD, this.eventsBuffer = null;
        const UD = this.eventView();
        for (let pD = 0; pD < sD;) {
          const DD = UD.getUint32(pD, !0),
            FD = 65535 & DD,
            kD = DD >>> 16,
            sD = pD + eD._;
          if (FD === hD.q.EntitySpawned) {
            var xD;
            if (kD !== hD.Vb.BYTES) throw CD(FD, pD, kD);
            const DD = hD.Vb.serverId(UD, sD);
            this.spawned(DD, hD.Vb.index(UD, sD), hD.Vb.kind(UD, sD)), null === (xD = JD.entityAdded) || void 0 === xD || xD.call(JD, DD)
          } else if ((FD === hD.q.ChunkSlot || FD === hD.q.EntityInfoChanged) && !(0, hD.ye)(FD, UD, sD, kD, JD)) throw CD(FD, pD, kD);
          pD = sD + (0, eD.ve)(kD)
        }
        try {
          var dD;
          null === (dD = JD.afterPrescan) || void 0 === dD || dD.call(JD), this.throwCorruption(), !FD() && this.dispatch(DD, JD, FD) && (this.throwCorruption(), this.applyListener(), JD.afterWalk(DD.kind)), this.throwCorruption()
        } catch (uD) {
          throw uD instanceof yD.e && (this.corruption ??= uD), uD
        } finally {
          FD() || null !== this.corruption || this.applyDespawns(sD, JD)
        }
      }
      applyDespawns(DD, JD) {
        const FD = this.eventView();
        for (let sD = 0; sD < DD;) {
          const DD = FD.getUint32(sD, !0),
            UD = sD + eD._;
          if ((65535 & DD) === hD.q.EntityDespawned && DD >>> 16 === hD.Vb.BYTES) {
            const DD = hD.Vb.serverId(FD, UD);
            var kD;
            if (this.despawned(DD, hD.Vb.index(FD, UD))) null === (kD = JD.entityRemoved) || void 0 === kD || kD.call(JD, DD)
          }
          sD = UD + (0, eD.ve)(DD >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(DD, JD, FD) {
        const {
          len: kD,
          net: sD,
          netOffsets: UD
        } = DD;
        let xD = this.eventView(),
          dD = 0;
        for (let qD = 0; qD < kD;) {
          const DD = xD.getUint32(qD, !0),
            kD = 65535 & DD,
            ID = DD >>> 16,
            ZD = qD + eD._;
          let VD = !1;
          if (dD < sD.length && UD[dD] === qD) JD.netEvent(sD[dD]), dD++, VD = !0;
          else if (kD === eD.cb.LocalPlayerBound) {
            var uD;
            if (ID !== eD.Pb) throw CD(kD, qD, ID);
            null === (uD = JD.localPlayerBound) || void 0 === uD || uD.call(JD, xD.getInt32(ZD, !0)), VD = !0
          } else if (kD === eD.cb.LocalHurt) {
            var pD;
            if (ID !== eD.Ob) throw CD(kD, qD, ID);
            null === (pD = JD.localHurt) || void 0 === pD || pD.call(JD, xD.getInt32(ZD, !0), xD.getFloat32(ZD + 4, !0), xD.getUint32(ZD + 8, !0)), VD = !0
          } else if (kD === eD.cb.AttackHit) {
            var zD;
            if (ID !== eD.c) throw CD(kD, qD, ID);
            const DD = xD.getFloat32(ZD, !0),
              FD = xD.getFloat32(ZD + 4, !0),
              sD = xD.getFloat32(ZD + 8, !0),
              UD = xD.getUint32(ZD + 12, !0);
            null === (zD = JD.attackHit) || void 0 === zD || zD.call(JD, DD, FD, sD, 0 !== (UD & eD.i.Crit), 0 !== (UD & eD.i.HitSelf))
          } else if (kD === eD.cb.PhysicsType) {
            var jD;
            if (ID !== eD.tc) throw CD(kD, qD, ID);
            null === (jD = JD.physicsType) || void 0 === jD || jD.call(JD, xD.getUint32(ZD, !0), xD.getInt32(ZD + 4, !0)), VD = !0
          } else if (kD === eD.cb.VehicleEffect) {
            var tD;
            const DD = cD(xD, ZD, ID);
            if (null === DD) throw CD(kD, qD, ID);
            null === (tD = JD.vehicleEffect) || void 0 === tD || tD.call(JD, DD.op, DD.name, DD.icon, DD.level, DD.durationMs), VD = !0
          } else if (kD === eD.cb.ZoomChanged) {
            var yD;
            if (ID !== eD.be) throw CD(kD, qD, ID);
            null === (yD = JD.zoomChanged) || void 0 === yD || yD.call(JD, xD.getFloat32(ZD, !0), xD.getUint8(ZD + 4)), VD = !0
          } else if (kD === eD.cb.ZoomDisabled) {
            var rD;
            if (0 !== ID) throw CD(kD, qD, ID);
            null === (rD = JD.zoomDisabled) || void 0 === rD || rD.call(JD), VD = !0
          } else if (kD === eD.cb.BhopDisabled) {
            var fD;
            if (0 !== ID) throw CD(kD, qD, ID);
            null === (fD = JD.bhopDisabled) || void 0 === fD || fD.call(JD), VD = !0
          } else if (kD === eD.cb.GameCamera) {
            var nD;
            null === (nD = JD.gameCamera) || void 0 === nD || nD.call(JD, new Uint8Array(xD.buffer, xD.byteOffset + ZD, ID).slice()), VD = !0
          } else if (kD === hD.q.ChunkSlot || kD === hD.q.EntityInfoChanged);
          else if (kD >= GD && kD <= BD) {
            if (this.audio && !this.audio.onAudioEvent(kD, xD, ZD, ID)) throw CD(kD, qD, ID)
          } else if (kD >= LD && kD <= SD) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(kD, xD, ZD, ID)) throw CD(kD, qD, ID);
              VD = !0
            }
          } else if (kD >= hD.Bd && kD <= hD.Cd && kD !== eD.cb.EnvLighting) {
            if (!(0, hD.ye)(kD, xD, ZD, ID, JD)) throw CD(kD, qD, ID);
            VD = !0
          }
          if (VD) {
            if (FD()) return !1;
            xD = this.eventView()
          }
          qD = ZD + (0, eD.ve)(ID)
        }
        return !FD()
      }
      applyListener() {
        var DD;
        if (!this.audio) return;
        const JD = hD.y.audioViewPtr(this.apiView, 0),
          FD = this.memory().buffer;
        let kD = this.audioView;
        (null === (DD = kD) || void 0 === DD ? void 0 : DD.buffer) === FD && kD.byteOffset === JD || (kD = (0, yD.f)(FD, JD, hD.B.BYTES, 8, "the audio view"), this.audioView = kD), kD && this.audio.applyListener(kD)
      }
      indexOf(DD) {
        return this.indexById.get("number" === typeof DD ? DD : +DD)
      }
      isLocal(DD) {
        return DD !== hD.pd && DD === hD.y.localId(this.apiView, 0)
      }
      PB(DD) {
        const JD = [0, 0, 0];
        return this.readPosition("number" === typeof DD ? DD : +DD, JD) ? JD : null
      }
      readPosition(DD, JD) {
        const FD = this.apiView;
        if (void 0 !== this.indexById.get(DD) && this.isLocal(DD)) {
          for (let DD = 0; DD < 3; DD++) JD[DD] = hD.y.localPos(FD, 0, DD);
          return !0
        }
        return this.readDrawnPosition(DD, JD)
      }
      readDrawnPosition(DD, JD) {
        const FD = this.apiView,
          kD = this.indexById.get(DD);
        if (void 0 === kD || kD >= this.renderCapacity) return JD[0] = JD[1] = JD[2] = NaN, !1;
        const sD = kD * rD;
        for (let UD = 0; UD < 3; UD++) JD[UD] = this.render[sD + UD] + hD.y.origin(FD, 0, UD);
        return !0
      }
      checkValid(DD) {
        return void 0 !== this.indexOf(DD)
      }
      isAlive(DD) {
        const JD = this.indexOf(DD);
        if (void 0 === JD) return null;
        if (this.ensureViews(), JD >= this.renderCapacity) return null;
        const FD = this.vis[JD];
        return 0 === FD ? null : 0 !== (FD & hD.xe.Alive)
      }
      getEntityType(DD) {
        const JD = this.indexOf(DD);
        return void 0 === JD ? this.isLocal("number" === typeof DD ? DD : +DD) ? "Player" : null : qD(this.kinds[JD])
      }
      spawned(DD, JD, FD) {
        if (JD >= 1048576) throw new yD.e(`entity ${DD} spawned at index ${JD}`);
        this.ensureIndex(JD), this.serverIds[JD] === DD && null !== this.idStr[JD] || (this.idStr[JD] = String(DD)), this.serverIds[JD] = DD, this.kinds[JD] = FD, this.indexById.set(DD, JD)
      }
      despawned(DD, JD) {
        let FD = !1;
        return this.indexById.get(DD) === JD && (this.indexById.delete(DD), FD = !0), JD < this.serverIds.length && this.serverIds[JD] === DD && (this.serverIds[JD] = hD.pd, this.kinds[JD] = 0, this.idStr[JD] = null), FD
      }
      ensureIndex(DD) {
        const JD = this.serverIds.length;
        if (DD < JD) return;
        let FD = 2 * JD;
        for (; FD <= DD;) FD *= 2;
        const kD = new Int32Array(FD).fill(hD.pd);
        kD.set(this.serverIds), this.serverIds = kD;
        const sD = new Uint16Array(FD);
        sD.set(this.kinds), this.kinds = sD;
        for (let UD = JD; UD < FD; UD++) this.idStr.push(null)
      }
      eventView() {
        const DD = this.memory().buffer;
        return DD !== this.eventsBuffer && (this.eventsBuffer = DD, this.events = new DataView(DD, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const DD = this.memory().buffer;
        this.buffer = DD, this.viewPtr < 0 && (this.viewPtr = this.core.n_()), this.view = new DataView(DD, this.viewPtr, hD.y.BYTES), this.rereadDirectory()
      }
    }

    function nD(DD) {
      return DD >>> hD.d === hD.u.Item
    }

    function qD(DD) {
      var JD, FD;
      const kD = DD & hD.g;
      switch (DD >>> hD.d) {
        case hD.u.Lifeform:
          return null !== (JD = jD.f[kD]) && void 0 !== JD ? JD : null;
        case hD.u.Throwable:
          return null !== (FD = tD.o[kD]) && void 0 !== FD ? FD : null;
        case hD.u.Mesh:
          return "Mesh";
        case hD.u.Audio:
          return "AudioEntity";
        case hD.u.Item:
          return "Item";
        default:
          return null
      }
    }
    const ID = new TextDecoder;

    function cD(DD, JD, FD) {
      if (FD < eD.Cd.HEAD_BYTES) return null;
      const kD = DD.getUint32(JD, !0),
        sD = DD.getUint32(JD + 20, !0),
        UD = DD.getUint32(JD + 24, !0),
        xD = eD.Cd.HEAD_BYTES + (0, eD.ve)(sD);
      if (kD !== eD.Cd.UPDATE && kD !== eD.Cd.REMOVE || sD > FD || xD + UD > FD) return null;
      const dD = (FD, kD) => ID.decode(new Uint8Array(DD.buffer, DD.byteOffset + JD + FD, kD)),
        uD = DD.getFloat64(JD + 12, !0);
      return {
        op: kD,
        level: DD.getFloat64(JD + 4, !0),
        durationMs: Number.isNaN(uD) ? null : uD,
        name: dD(eD.Cd.HEAD_BYTES, sD),
        icon: dD(xD, UD)
      }
    }

    function CD(DD, JD, FD) {
      return new yD.e(`event ${DD} at ${JD} of ${FD} bytes`)
    }
    var ZD = FD(9259),
      VD = FD(409);
    var bD = FD(42261),
      TD = FD(2727),
      iD = FD(11944),
      mD = FD(44161),
      KD = FD(2673),
      ED = FD(42161);
    const YD = ["linear", "easeIn", "easeOut", "easeInOut"],
      MD = ["feet", "eye"],
      ND = ["movement", "camera", "cursor"],
      aD = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function RD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (DD === JD || Number.isNaN(DD) && Number.isNaN(JD)) return !0;
      if ("object" !== typeof DD || "object" !== typeof JD || null === DD || null === JD || Array.isArray(DD) !== Array.isArray(JD)) return !1;
      const kD = DD,
        sD = JD;
      for (const UD of new Set([...Object.keys(kD), ...Object.keys(sD)]))
        if (!FD.includes(UD) && !RD(kD[UD], sD[UD])) return !1;
      return !0
    }
    const HD = 1e4,
      oD = 10,
      gD = 120,
      vD = 128,
      PD = 5e3,
      lD = 1e4,
      OD = 5e3,
      QD = 200,
      XD = 333,
      wD = 180,
      WD = 64,
      AD = 6e5,
      DJ = 64,
      JJ = 128,
      FJ = 360,
      kJ = 90,
      sJ = 1e6,
      UJ = 1e-6,
      xJ = -1,
      dJ = 2,
      uJ = "#000000";
    var pJ = FD(42430);

    function zJ(DD, JD, FD, kD) {
      if (!(kD > 0)) return JD;
      const sD = JD > DD ? Math.min(JD, DD + FD / kD) : Math.max(JD, DD - FD / kD);
      return Math.abs(JD - sD) < 1e-9 ? JD : sD
    }
    class jJ {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pE = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: uJ,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(DD) {
        !this.isGoingOut() && this.sinceTurnMs < XD ? this.waiting = {
          turn: "out",
          transition: DD
        } : (this.waiting = null, this.startOut(DD))
      }
      fadeIn(DD) {
        this.isGoingOut() ? this.sinceTurnMs < XD ? this.waiting = {
          turn: "in",
          minMs: DD
        } : (this.waiting = null, this.startIn(DD)) : this.waiting = null
      }
      advance(DD) {
        const JD = this.waiting;
        if (null === JD) return this.step(DD);
        const FD = XD - this.sinceTurnMs;
        if (FD > DD) return this.step(DD);
        const kD = this.step(FD);
        return this.waiting = null, "out" === JD.turn ? this.startOut(JD.transition) : this.startIn(JD.minMs), this.step(DD - FD) || kD
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(DD) {
        ("in" === this.phase || null === this.phase && this.clearMs < XD) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = DD.colour), this.outMs = DD.outMs, this.holdMs = DD.holdMs, this.inMs = DD.inMs
      }
      startIn(DD) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(DD, this.inMs)
      }
      step(DD) {
        const JD = this.screen;
        this.sinceTurnMs += DD, null === this.phase && (this.clearMs += DD);
        let FD = !1,
          kD = DD;
        if ("out" === this.phase) {
          const sD = (1 - JD.alpha) * this.outMs;
          if (JD.alpha = zJ(JD.alpha, 1, DD, this.outMs), JD.alpha < 1) return !1;
          this.phase = "hold", this.pE = 0, kD = Math.max(0, DD - sD), FD = !0
        }
        let sD = DD;
        if ("hold" === this.phase) {
          this.pE += kD;
          const DD = Math.min(this.pE - this.holdMs, this.sinceTurnMs - XD);
          if (DD < 0 || FD) return FD;
          this.phase = "in", this.sinceTurnMs = DD, sD = DD
        }
        return "in" === this.phase && (JD.alpha = zJ(JD.alpha, 0, sD, this.inMs), JD.alpha <= 0 && (this.phase = null, this.clearMs = 0)), FD
      }
    }
    const tJ = {
      sE: 0,
      uE: 0
    };

    function eJ(DD, JD) {
      return JD[0] = DD[0], JD[1] = DD[1], JD[2] = DD[2], JD
    }

    function yJ(DD, JD) {
      return eJ(DD.position, JD.position), JD.heading = DD.heading, JD.pitch = DD.pitch, JD.fov = DD.fov, JD
    }

    function hJ(DD, JD) {
      return Array.isArray(DD) && DD.length === JD && DD.every(Number.isFinite)
    }

    function rJ(DD) {
      return hJ(DD.position, 3) && Number.isFinite(DD.heading) && Number.isFinite(DD.pitch) && Number.isFinite(DD.fov)
    }
    const GJ = YD,
      BJ = ND,
      LJ = MD;

    function SJ(DD, JD, FD, kD) {
      return Number.isFinite(DD) ? Math.min(FD, Math.max(JD, DD)) : kD
    }

    function fJ(DD, JD, FD) {
      return void 0 !== DD && Number.isFinite(DD) ? Math.min(FD, Math.max(JD, DD)) : void 0
    }

    function nJ(DD) {
      const JD = sJ;
      return [Math.min(JD, Math.max(-JD, DD[0])), Math.min(JD, Math.max(-JD, DD[1])), Math.min(JD, Math.max(-JD, DD[2]))]
    }

    function qJ(DD) {
      return "string" === typeof DD ? DD : hJ(DD, 3) ? nJ(DD) : void 0
    }
    const IJ = new RegExp("^-[1-9][0-9]*$");

    function cJ(DD) {
      return "string" === typeof DD && IJ.test(DD)
    }

    function CJ(DD) {
      const JD = [];
      if (!Array.isArray(DD)) return JD;
      for (const FD of DD.slice(0, DJ)) {
        const DD = qJ(FD);
        void 0 === DD || "string" === typeof DD && !cJ(DD) || JD.push(DD)
      }
      return JD
    }

    function ZJ(DD) {
      if (!hJ(DD, 3)) return;
      const JD = Math.max(Math.abs(DD[0]), Math.abs(DD[1]), Math.abs(DD[2])),
        FD = Math.hypot(DD[0] / JD, DD[1] / JD, DD[2] / JD);
      return 0 === JD || JD * FD < UJ ? void 0 : [DD[0] / JD / FD, DD[1] / JD / FD, DD[2] / JD / FD]
    }

    function VJ(DD) {
      if (void 0 !== DD) return "string" === typeof DD ? GJ.includes(DD) ? DD : void 0 : hJ(DD, 4) ? [SJ(DD[0], 0, 1, 0), SJ(DD[1], xJ, dJ, 0), SJ(DD[2], 0, 1, 1), SJ(DD[3], xJ, dJ, 1)] : "linear"
    }

    function bJ(DD) {
      if (DD) return {
        maxYaw: SJ(DD.maxYaw, 0, wD, 0),
        maxPitch: SJ(DD.maxPitch, 0, wD, 0),
        returnMs: fJ(DD.returnMs, 0, lD)
      }
    }
    const TJ = new RegExp("^#[0-9a-fA-F]{6}$");

    function iJ(DD) {
      var JD;
      if ("object" !== typeof DD || null === DD) return;
      const FD = OD,
        kD = QD;
      return {
        colour: "string" === typeof DD.colour && TJ.test(DD.colour) ? DD.colour : uJ,
        outMs: SJ(DD.outMs, kD, FD, kD),
        holdMs: SJ(null !== (JD = DD.holdMs) && void 0 !== JD ? JD : 0, 0, FD, 0),
        inMs: SJ(DD.inMs, kD, FD, kD)
      }
    }

    function mJ(DD) {
      return !0 === DD || void 0
    }

    function KJ(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const JD = DD.lookAt;
      return Number.isFinite(DD.timeMs) && hJ(DD.position, 3) && (void 0 === JD || "string" === typeof JD || hJ(JD, 3))
    }

    function EJ(DD) {
      return {
        ...DD,
        timeMs: SJ(DD.timeMs, 0, AD, 0),
        position: nJ(DD.position),
        lookAt: qJ(DD.lookAt),
        lookDirection: ZJ(DD.lookDirection),
        fov: fJ(DD.fov, oD, gD),
        easing: VJ(DD.easing)
      }
    }

    function YJ(DD) {
      const JD = [];
      if (!Array.isArray(DD)) return JD;
      for (const FD of DD.slice(0, WD)) {
        if (!KJ(FD)) continue;
        const DD = EJ(FD);
        (0 === JD.length || DD.timeMs > JD[JD.length - 1].timeMs) && JD.push(DD)
      }
      return JD
    }
    var MJ = FD(42436),
      NJ = FD(41981);

    function aJ(DD, JD) {
      for (let FD = 0; FD < JD.length; FD++) JD[FD] = DD[FD]
    }

    function RJ(DD, JD) {
      var FD;
      return null !== (FD = DD.fov) && void 0 !== FD ? FD : JD.getDefaultFov()
    }

    function HJ(DD, JD, FD, kD, sD) {
      const UD = 2 / kD,
        xD = Math.exp(-UD * sD);
      for (let dD = 0; dD < DD.length; dD++) {
        const kD = DD[dD] - FD[dD],
          uD = (JD[dD] + UD * kD) * sD;
        DD[dD] = FD[dD] + (kD + uD) * xD, JD[dD] = (JD[dD] - UD * uD) * xD
      }
    }
    class oJ {
      constructor(DD, JD, FD, kD) {
        var sD, UD, xD, dD, uD;
        this.settings = DD, this.Rj = JD, this.targets = FD, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Tr = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ED.q)((0, KD.n)(null !== (sD = DD.viewHeading) && void 0 !== sD ? sD : 0)),
          pitch: (0, ED.j)((0, KD.n)(null !== (UD = DD.viewElevation) && void 0 !== UD ? UD : 45))
        }, this.closestDistance = null !== (xD = DD.closestDistance) && void 0 !== xD ? xD : Math.min(6, null !== (dD = DD.furthestDistance) && void 0 !== dD ? dD : 1 / 0), this.furthestDistance = null !== (uD = DD.furthestDistance) && void 0 !== uD ? uD : Math.max(64, this.closestDistance);
        const pD = (0, ED.i)(this.base.heading, this.base.pitch, this.forward),
          zD = kD.position,
          jD = this.closestDistance;
        this.goal = [zD[0] + pD[0] * jD, zD[1] + pD[1] * jD, zD[2] + pD[2] * jD, jD, this.base.heading, this.base.pitch]
      }
      update(DD, JD, FD) {
        var kD, sD;
        this.placeGoal(null !== (kD = this.settings.fov) && void 0 !== kD ? kD : this.Rj.getBaseFov()), this.goal[4] = (0, ED.u)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const UD = null !== (sD = this.settings.smoothMs) && void 0 !== sD ? sD : 400;
        !this.started || UD < 1 ? (aJ(this.goal, this.smoothed), this.Tr.fill(0), this.started = !0) : HJ(this.smoothed, this.Tr, this.goal, UD, DD), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ED.j)(this.smoothed[5]), JD.apply(this.angles, FD);
        const xD = (0, ED.i)(FD.heading, FD.pitch, this.forward);
        for (let dD = 0; dD < 3; dD++) FD.position[dD] = this.smoothed[dD] - xD[dD] * this.smoothed[3];
        FD.fov = RJ(this.settings, this.Rj)
      }
      continueFrom(DD) {
        DD instanceof oJ && (aJ(DD.goal, this.goal), aJ(DD.smoothed, this.smoothed), aJ(DD.Tr, this.Tr), this.framedTargets = DD.framedTargets, this.started = DD.started)
      }
      reset() {
        this.Tr.fill(0), this.started = !1
      }
      placeGoal(DD) {
        var JD;
        let FD = 0;
        for (const pD of this.settings.targets) {
          const DD = this.targets.currentAimPoint(pD);
          DD && eJ(DD, this.pointAt(FD++))
        }
        if (FD > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const DD = this.targets.aimPoint(this.Rj.localPlayerId);
          DD && eJ(DD, this.pointAt(FD++))
        }
        const kD = this.goal;
        if (0 === FD) return void(kD[3] = this.withinDistances(kD[3]));
        for (let pD = 0; pD < 3; pD++) {
          let DD = 1 / 0,
            JD = -1 / 0;
          for (let kD = 0; kD < FD; kD++) DD = Math.min(DD, this.points[kD][pD]), JD = Math.max(JD, this.points[kD][pD]);
          kD[pD] = (DD + JD) / 2
        }
        let sD = 0;
        for (let pD = 0; pD < FD; pD++) {
          const DD = this.points[pD];
          sD = Math.max(sD, Math.hypot(DD[0] - kD[0], DD[1] - kD[1], DD[2] - kD[2]))
        }
        const UD = Math.tan((0, KD.n)(DD) / 2),
          xD = Math.atan(UD * (!0 === this.settings.letterbox ? NJ.f : 1)),
          dD = Math.atan(UD * this.Rj.getAspectRatio()),
          uD = (sD + (null !== (JD = this.settings.padding) && void 0 !== JD ? JD : 2)) / Math.sin(Math.min(xD, dD));
        kD[3] = this.withinDistances(uD)
      }
      withinDistances(DD) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, DD))
      }
      pointAt(DD) {
        return DD === this.points.length && this.points.push([0, 0, 0]), this.points[DD]
      }
    }
    class gJ {
      constructor(DD) {
        this.limits = DD, this.yawOffset = 0, this.pitchOffset = 0, this.fe = 0, this.pointedAt = null
      }
      continueFrom(DD) {
        this.limits && (this.yawOffset = DD.yawOffset, this.pitchOffset = DD.pitchOffset, this.fe = DD.fe)
      }
      update(DD, JD) {
        const FD = this.limits;
        if (!FD) return;
        const kD = Number.isFinite(JD.sE) ? JD.sE : 0,
          sD = Number.isFinite(JD.uE) ? JD.uE : 0;
        if (JD.pointedAt) this.fe = 0, this.pointedAt = {
          heading: JD.pointedAt.heading,
          pitch: JD.pointedAt.pitch
        };
        else if (0 !== kD || 0 !== sD) this.fe = 0, this.yawOffset += kD, this.pitchOffset += sD;
        else {
          const JD = Math.max(0, this.fe + DD - 200) - Math.max(0, this.fe - 200);
          if (this.fe += DD, void 0 !== FD.returnMs && JD > 0) {
            const DD = FD.returnMs > 0 ? Math.exp(-3 * JD / FD.returnMs) : 0;
            this.yawOffset *= DD, this.pitchOffset *= DD
          }
        }
        this.clampOffsets(FD)
      }
      clampOffsets(DD) {
        if (DD.maxYaw >= 180) this.yawOffset = (0, ED.t)(0, this.yawOffset);
        else {
          const JD = (0, KD.n)(DD.maxYaw);
          this.yawOffset = Math.max(-JD, Math.min(JD, this.yawOffset))
        }
        const JD = (0, KD.n)(DD.maxPitch);
        this.pitchOffset = Math.max(-JD, Math.min(JD, this.pitchOffset))
      }
      apply(DD, JD) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ED.t)(DD.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - DD.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const FD = (0, ED.j)(DD.pitch + this.pitchOffset);
        this.pitchOffset = FD - DD.pitch, JD.heading = (0, ED.q)(DD.heading + this.yawOffset), JD.pitch = FD
      }
      unapply(DD, JD) {
        JD.heading = (0, ED.q)(DD.heading - this.yawOffset), JD.pitch = (0, ED.j)(DD.pitch - this.pitchOffset)
      }
    }
    const vJ = 1e-6;

    function PJ(DD) {
      return Math.sqrt(DD[0] * DD[0] + DD[1] * DD[1] + DD[2] * DD[2])
    }

    function lJ(DD, JD, FD, kD, sD) {
      const UD = sD * sD,
        xD = UD * sD;
      return (2 * xD - 3 * UD + 1) * DD + (xD - 2 * UD + sD) * JD + (-2 * xD + 3 * UD) * FD + (xD - UD) * kD
    }

    function OJ(DD, JD, FD, kD, sD) {
      const UD = sD * sD;
      return (6 * UD - 6 * sD) * DD + (3 * UD - 4 * sD + 1) * JD + (-6 * UD + 6 * sD) * FD + (3 * UD - 2 * sD) * kD
    }

    function QJ(DD, JD) {
      const FD = JD[0] - DD[0],
        kD = JD[1] - DD[1],
        sD = JD[2] - DD[2];
      return Math.sqrt(FD * FD + kD * kD + sD * sD)
    }

    function XJ(DD, JD, FD, kD, sD, UD) {
      for (let xD = 0; xD < 3; xD++) UD[xD] = sD ? DD[xD] * kD : FD[xD] - JD[xD];
      return sD && function(DD, JD) {
        const FD = PJ(DD);
        if (FD > JD) {
          const kD = JD / FD;
          DD[0] *= kD, DD[1] *= kD, DD[2] *= kD
        }
      }(UD, 3 * QJ(JD, FD)), UD
    }

    function wJ(DD, JD, FD, kD) {
      for (let sD = 0; sD < 3; sD++) kD[sD] = 6 * (JD[sD] - DD[sD]) - 2 * FD[sD];
      if (PJ(kD) < vJ)
        for (let sD = 0; sD < 3; sD++) kD[sD] = JD[sD] - DD[sD];
      return kD
    }

    function WJ(DD, JD) {
      return [2 * JD[0] - DD[0], 2 * JD[1] - DD[1], 2 * JD[2] - DD[2]]
    }

    function AJ(DD, JD, FD, kD, sD, UD, xD) {
      if (!UD && !xD) return 0;
      const dD = UD ? DD : 2 * JD - FD,
        uD = xD ? FD : 2 * JD - DD,
        pD = UD ? kD : sD,
        zD = xD ? sD : kD,
        jD = (JD - dD) / pD,
        tD = (uD - JD) / zD;
      if (jD * tD <= 0) return 0;
      const eD = (uD - dD) / (pD + zD),
        yD = 3 * Math.min(Math.abs(jD), Math.abs(tD));
      return Math.max(-yD, Math.min(yD, eD))
    }

    function DF(DD, JD, FD, kD, sD, UD, xD) {
      const {
        u: dD,
        segmentMs: uD
      } = DD;
      if (!DD.curved) return FD + (kD - FD) * dD;
      return lJ(FD, AJ(JD, FD, kD, DD.beforeMs, uD, UD, !0) * uD, kD, AJ(FD, kD, sD, uD, DD.afterMs, !0, xD) * uD, dD)
    }

    function JF(DD) {
      return Math.abs(DD.pitch) >= ED.b
    }
    class FF {
      constructor(DD, JD, FD, kD, sD) {
        this.nodes = DD, this.prevNodes = FD, this.nextNodes = kD, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = DD.map(((DD, FD) => this.nodeTangent(JD, sD, FD)))
      }
      sample(DD, JD, FD) {
        const {
          index: kD,
          toIndex: sD,
          segmentMs: UD,
          curved: xD
        } = DD, dD = this.fromAngles, uD = this.toAngles, pD = this.nodeAngles(kD, FD.position, JD, dD), zD = this.nodeAngles(sD, FD.position, JD, uD);
        if (UD > 0 && "aim" !== pD && "aim" !== zD && this.liveTangent(DD, dD)) return FD.heading = (0, ED.q)(dD.heading), void(FD.pitch = dD.pitch);
        if ("none" === pD && "none" === zD) return;
        !xD && UD > 0 && ("tangent" === pD && this.liveTangent(DD, dD), "tangent" === zD && this.liveTangent(DD, uD)), "none" === pD ? (0, ED.l)(uD, dD) : "none" === zD && (0, ED.l)(dD, uD);
        const jD = xD && DD.beforeIndex >= 0 && "none" !== this.nodeAngles(DD.beforeIndex, FD.position, JD, this.beforeAngles),
          tD = xD && DD.afterIndex >= 0 && "none" !== this.nodeAngles(DD.afterIndex, FD.position, JD, this.afterAngles),
          eD = (0, ED.u)(dD.heading, uD.heading),
          yD = DF(DD, jD ? (0, ED.u)(dD.heading, this.beforeAngles.heading) : 0, dD.heading, eD, tD ? (0, ED.u)(eD, this.afterAngles.heading) : 0, jD, tD);
        FD.heading = (0, ED.q)(yD), FD.pitch = (0, ED.j)(DF(DD, this.beforeAngles.pitch, dD.pitch, uD.pitch, this.afterAngles.pitch, jD, tD))
      }
      nodeAngles(DD, JD, FD, kD) {
        const sD = this.rawNodeAngles(DD, JD, FD, kD);
        return "none" !== sD && JF(kD) && !this.borrowHeading(this.prevNodes[DD], JD, FD, kD) && this.borrowHeading(this.nextNodes[DD], JD, FD, kD), sD
      }
      borrowHeading(DD, JD, FD, kD) {
        const sD = this.borrowedAngles;
        return !(DD < 0 || "none" === this.rawNodeAngles(DD, JD, FD, sD) || JF(sD)) && (kD.heading = sD.heading, !0)
      }
      rawNodeAngles(DD, JD, FD, kD) {
        const sD = this.nodes[DD].keyframe;
        if (sD.lookDirection) return (0, ED.o)(sD.lookDirection, kD), "aim";
        if (void 0 !== sD.lookAt) {
          const DD = FD(sD.lookAt);
          if (DD) return (0, ED.p)(JD, DD, kD), "aim"
        }
        const UD = this.tangents[DD];
        return UD ? ((0, ED.l)(UD, kD), "tangent") : "none"
      }
      liveTangent(DD, JD) {
        const FD = this.nodes[DD.index].position,
          kD = this.nodes[DD.toIndex].position,
          sD = this.derivative;
        for (let UD = 0; UD < 3; UD++) sD[UD] = OJ(FD[UD], DD.fromTangent[UD], kD[UD], DD.toTangent[UD], DD.u);
        return PJ(sD) > 1e-9 ? ((0, ED.o)(sD, JD), !0) : !(QJ(FD, kD) < vJ) && ((0, ED.o)(wJ(FD, kD, DD.u < .5 ? DD.toTangent : DD.fromTangent, sD), JD), !0)
      }
      nodeTangent(DD, JD, FD) {
        var kD;
        const sD = DD[FD];
        if (PJ(sD) > 1e-9) return (0, ED.o)(sD, {
          heading: 0,
          pitch: 0
        });
        const UD = null !== (kD = this.restDirectionTo(FD, FD + 1, DD, JD)) && void 0 !== kD ? kD : this.restDirectionTo(FD, FD - 1, DD, JD);
        return UD ? (0, ED.o)(UD, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(DD, JD, FD, kD) {
        const sD = this.nodes[DD],
          UD = this.nodes[JD];
        if (!UD || QJ(sD.position, UD.position) < vJ) return null;
        const [xD, dD] = JD > DD ? [sD, UD] : [UD, sD], uD = XJ(FD[JD], xD.position, dD.position, dD.timeMs - xD.timeMs, kD, [0, 0, 0]);
        return wJ(xD.position, dD.position, uD, [0, 0, 0])
      }
    }

    function kF(DD, JD) {
      const FD = DD.lookDirection || JD.lookDirection ? function(DD, JD) {
        if (!DD || !JD) return DD === JD;
        const FD = PJ(DD),
          kD = PJ(JD);
        return Math.hypot(DD[0] / FD - JD[0] / kD, DD[1] / FD - JD[1] / kD, DD[2] / FD - JD[2] / kD) < vJ
      }(DD.lookDirection, JD.lookDirection) : (kD = DD.lookAt, sD = JD.lookAt, "object" !== typeof kD || "object" !== typeof sD ? kD === sD : QJ(kD, sD) < vJ);
      var kD, sD;
      return QJ(DD.position, JD.position) < vJ && DD.fov === JD.fov && FD
    }
    class sF {
      constructor(DD, JD, FD) {
        if (this.smooth = JD, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === DD.length) throw new Error("A camera path needs at least one keyframe");
        for (let xD = 1; xD < DD.length; xD++)
          if (!(DD[xD].timeMs > DD[xD - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = DD.map((DD => {
          var JD;
          return {
            timeMs: DD.timeMs,
            position: [...DD.position],
            keyframe: DD,
            easing: (0, pJ.o)(null !== (JD = DD.easing) && void 0 !== JD ? JD : "linear")
          }
        }));
        const kD = this.nodes[0],
          sD = this.nodes[this.nodes.length - 1],
          UD = FD && this.nodes.length > 1;
        UD && !kF(kD.keyframe, sD.keyframe) && this.nodes.push({
          ...kD,
          timeMs: sD.timeMs + (sD.timeMs - kD.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = UD ? this.nodes[this.nodes.length - 1].timeMs - kD.timeMs : 0, this.prevNodes = this.nodes.map(((DD, JD) => this.neighbour(JD, -1))), this.nextNodes = this.nodes.map(((DD, JD) => this.neighbour(JD, 1))), this.prevGaps = this.prevNodes.map(((DD, JD) => DD >= 0 ? this.gapMs(JD, -1) : 0)), this.nextGaps = this.nextNodes.map(((DD, JD) => DD >= 0 ? this.gapMs(JD, 1) : 0)), this.velocities = this.nodes.map(((DD, JD) => {
          const FD = this.prevNodes[JD],
            kD = this.nextNodes[JD];
          return function(DD, JD, FD, kD, sD, UD) {
            if (UD[0] = 0, UD[1] = 0, UD[2] = 0, !DD && !FD) return UD;
            const xD = null !== DD && void 0 !== DD ? DD : WJ(null !== FD && void 0 !== FD ? FD : JD, JD),
              dD = null !== FD && void 0 !== FD ? FD : WJ(null !== DD && void 0 !== DD ? DD : JD, JD),
              uD = DD ? kD : sD,
              pD = FD ? sD : kD,
              zD = QJ(xD, JD),
              jD = QJ(JD, dD);
            if (zD < vJ || jD < vJ) return UD;
            const tD = Math.sqrt(zD),
              eD = Math.sqrt(jD),
              yD = (tD + eD) / (uD + pD);
            for (let hD = 0; hD < 3; hD++) {
              const DD = (JD[hD] - xD[hD]) / tD - (dD[hD] - xD[hD]) / (tD + eD) + (dD[hD] - JD[hD]) / eD;
              UD[hD] = DD * yD
            }
            return UD
          }(FD >= 0 ? this.nodes[FD].position : null, DD.position, kD >= 0 ? this.nodes[kD].position : null, this.prevGaps[JD], this.nextGaps[JD], [0, 0, 0])
        })), this.aim = new FF(this.nodes, this.velocities, this.prevNodes, this.nextNodes, JD)
      }
      sample(DD, JD, FD, kD) {
        const sD = this.findSegment(this.pathTime(DD));
        this.samplePosition(sD, kD.position), this.aim.sample(sD, JD, kD);
        const {
          beforeIndex: UD,
          afterIndex: xD
        } = sD;
        kD.fov = DF(sD, UD >= 0 ? this.fovAt(UD, FD) : 0, this.fovAt(sD.index, FD), this.fovAt(sD.toIndex, FD), xD >= 0 ? this.fovAt(xD, FD) : 0, UD >= 0, xD >= 0)
      }
      pathTime(DD) {
        const JD = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || DD <= JD) return DD;
        const FD = DD - JD;
        return JD + FD - this.loopMs * Math.floor(FD / this.loopMs)
      }
      findSegment(DD) {
        const JD = this.nodes,
          FD = this.segment;
        let kD = FD.index;
        for (DD < JD[kD].timeMs && (kD = 0); kD < JD.length - 2 && JD[kD + 1].timeMs <= DD;) kD++;
        const sD = Math.min(kD + 1, JD.length - 1),
          UD = JD[sD].timeMs - JD[kD].timeMs;
        return FD.index = kD, FD.toIndex = sD, FD.segmentMs = UD, FD.u = UD > 0 ? (0, pJ.m)((DD - JD[kD].timeMs) / UD, JD[kD].easing) : 1, FD.curved = this.smooth && UD > 0, FD.beforeIndex = this.prevNodes[kD], FD.afterIndex = this.nextNodes[sD], FD.beforeMs = this.prevGaps[kD], FD.afterMs = this.nextGaps[sD], FD
      }
      samplePosition(DD, JD) {
        const {
          fromTangent: FD,
          toTangent: kD,
          curved: sD
        } = DD, UD = this.nodes[DD.index].position, xD = this.nodes[DD.toIndex].position;
        XJ(this.velocities[DD.index], UD, xD, DD.segmentMs, sD, FD), XJ(this.velocities[DD.toIndex], UD, xD, DD.segmentMs, sD, kD);
        const dD = DD.u;
        for (let uD = 0; uD < 3; uD++) JD[uD] = sD ? lJ(UD[uD], FD[uD], xD[uD], kD[uD], dD) : UD[uD] + (xD[uD] - UD[uD]) * dD
      }
      fovAt(DD, JD) {
        var FD;
        return null !== (FD = this.nodes[DD].keyframe.fov) && void 0 !== FD ? FD : JD
      }
      neighbour(DD, JD) {
        const FD = this.nodes.length - 1,
          kD = DD + JD;
        return kD >= 0 && kD <= FD ? kD : this.loopMs <= 0 || FD < 2 ? -1 : kD < 0 ? FD - 1 : 1
      }
      gapMs(DD, JD) {
        const FD = this.nodes.length - 1;
        if (1 === JD) {
          const JD = DD === FD ? 0 : DD;
          return this.nodes[JD + 1].timeMs - this.nodes[JD].timeMs
        }
        const kD = 0 === DD ? FD : DD;
        return this.nodes[kD].timeMs - this.nodes[kD - 1].timeMs
      }
    }

    function UF(DD, JD, FD) {
      return null !== FD && Number.isFinite(FD) ? (DD.set(JD, FD), FD) : DD.get(JD)
    }
    class xF {
      constructor(DD) {
        this.Rj = DD, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = JD => DD.getEntityPosition(JD), this.readAimPoint = JD => DD.getEntityAimPoint(JD)
      }
      aimPoint(DD) {
        return "string" !== typeof DD ? hJ(DD, 3) ? DD : null : this.resolve(DD, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(DD) {
        const JD = "string" === typeof DD ? this.Rj.getEntityAimPoint(DD) : DD;
        return JD && hJ(JD, 3) ? JD : null
      }
      feetPosition(DD) {
        return this.resolve(DD, this.readFeet, this.lastFeet)
      }
      heading(DD) {
        const JD = UF(this.lastHeadings, DD, this.Rj.getEntityHeading(DD));
        return void 0 !== JD ? JD : DD === this.Rj.localPlayerId ? 0 : this.heading(this.Rj.localPlayerId)
      }
      pitch(DD) {
        var JD;
        return null !== (JD = UF(this.lastPitches, DD, this.Rj.getEntityPitch(DD))) && void 0 !== JD ? JD : 0
      }
      lookHeading(DD) {
        var JD;
        return null !== (JD = UF(this.lastLookHeadings, DD, this.Rj.getEntityLookHeading(DD))) && void 0 !== JD ? JD : this.heading(DD)
      }
      resolve(DD, JD, FD) {
        const kD = JD(DD);
        let sD = FD.get(DD);
        return kD && hJ(kD, 3) ? (sD || (sD = [0, 0, 0], FD.set(DD, sD)), sD[0] = kD[0], sD[1] = kD[1], sD[2] = kD[2], sD) : sD || (DD === this.Rj.localPlayerId ? null : this.resolve(this.Rj.localPlayerId, JD, FD))
      }
    }
    const dF = 20 * Math.PI / 180,
      uF = Math.cos(dF);
    class pF {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(DD, JD, FD, kD) {
        this.advance(kD);
        const sD = this.slice;
        DD < JD && (DD < this.nearest[sD] || !this.holdsAlong(sD, FD)) && (this.nearest[sD] = DD, this.nearestDir.set(FD, 3 * sD));
        let UD = Math.min(DD, JD);
        for (let uD = 0; uD < 8; uD++) this.nearest[uD] < UD && this.holdsAlong(uD, FD) && (UD = this.nearest[uD]);
        const xD = this.distance,
          dD = xD < 0 || UD <= xD ? UD : UD + (xD - UD) * Math.exp(-kD / 150);
        return JD - dD < .001 ? (this.reset(), JD) : (this.distance = dD, dD)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      lH(DD) {
        this.distance = DD.distance, this.nearest.set(DD.nearest), this.nearestDir.set(DD.nearestDir), this.slice = DD.slice, this.sliceLeftMs = DD.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(DD, JD) {
        const FD = 3 * DD;
        return JD[0] * this.nearestDir[FD] + JD[1] * this.nearestDir[FD + 1] + JD[2] * this.nearestDir[FD + 2] >= uF
      }
      advance(DD) {
        if (DD >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= DD; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function zF(DD) {
      return {
        heading: DD.heading,
        pitch: DD.pitch
      }
    }

    function jF(DD, JD) {
      Number.isFinite(DD.heading) && Number.isFinite(DD.pitch) || (0, ED.l)(JD, DD)
    }

    function tF(DD, JD, FD, kD, sD) {
      if (JD) return void(0, ED.o)(JD, sD);
      const UD = kD.aimPoint(FD);
      UD && (0, ED.p)(DD, UD, sD)
    }
    class eF {
      constructor(DD, JD, FD, kD) {
        this.settings = DD, this.Rj = JD, this.targets = FD, this.base = void 0, this.base = zF(kD)
      }
      update(DD, JD, FD) {
        var kD;
        const sD = this.settings;
        eJ(sD.position, FD.position), tF(sD.position, sD.lookDirection, null !== (kD = sD.lookAt) && void 0 !== kD ? kD : this.Rj.localPlayerId, this.targets, this.base), JD.apply(this.base, FD), FD.fov = RJ(sD, this.Rj)
      }
      continueFrom(DD) {
        DD instanceof eF && (0, ED.l)(DD.base, this.base)
      }
      reset(DD) {
        jF(this.base, DD)
      }
    }
    class yF {
      constructor(DD, JD, FD, kD) {
        this.settings = DD, this.Rj = JD, this.targets = FD, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Tr = [0, 0, 0], this.started = !1, this.pull = new pF, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new MJ.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = zF(kD), this.goal = [...kD.position]
      }
      update(DD, JD, FD, kD) {
        var sD, UD;
        const xD = this.settings,
          dD = null !== (sD = xD.target) && void 0 !== sD ? sD : this.Rj.localPlayerId,
          uD = this.targets.feetPosition(dD),
          pD = "eye" === xD.anchor,
          zD = pD && !xD.lookDirection && void 0 === xD.lookAt;
        this.drag.update(kD);
        let jD = !1;
        var tD, eD;
        uD && (jD = this.foundFeet && QJ(this.lastFeet, uD) > 32 + .1 * DD, eJ(uD, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (tD = pD ? this.targets.aimPoint(dD) : null) && void 0 !== tD ? tD : uD, dD), zD || this.drag.orbit(this.goal, null !== (eD = this.targets.aimPoint(dD)) && void 0 !== eD ? eD : uD));
        const yD = null !== (UD = xD.smoothMs) && void 0 !== UD ? UD : 0;
        !this.started || yD < 1 || jD ? (eJ(this.goal, this.smoothed), this.Tr.fill(0), this.started = !0) : HJ(this.smoothed, this.Tr, this.goal, yD, DD), jD && this.pull.reset(), eJ(this.smoothed, FD.position);
        const hD = !0 === xD.avoidTerrain ? this.pullIn(dD, DD, FD) : 1;
        let rD = this.goal;
        if ("target" === xD.offsetSpace) rD = FD.position;
        else if (hD < 1) {
          rD = this.aimOrigin;
          for (let DD = 0; DD < 3; DD++) rD[DD] = FD.position[DD] + (this.goal[DD] - this.smoothed[DD]) * hD
        }
        if (zD) {
          const JD = this.targets.lookHeading(dD),
            FD = this.targets.pitch(dD),
            kD = 1 - Math.exp(-DD / 50),
            sD = (0, ED.q)(this.eyeHeading + (0, ED.t)(this.eyeHeading, JD) * kD),
            UD = this.eyePitch + (FD - this.eyePitch) * kD,
            xD = dD !== this.Rj.localPlayerId && Number.isFinite(sD) && Number.isFinite(UD) && !jD;
          this.eyeHeading = xD ? sD : (0, ED.q)(JD), this.eyePitch = xD ? UD : FD, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var GD;
          this.eyeHeading = NaN, this.eyePitch = NaN, tF(rD, xD.lookDirection, null !== (GD = xD.lookAt) && void 0 !== GD ? GD : dD, this.targets, this.base)
        }
        JD.apply(zD && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, FD), FD.fov = RJ(xD, this.Rj)
      }
      continueFrom(DD) {
        DD instanceof yF && RD(DD.settings.target, this.settings.target) && ((0, ED.l)(DD.base, this.base), eJ(DD.goal, this.goal), eJ(DD.lastFeet, this.lastFeet), this.foundFeet = DD.foundFeet, eJ(DD.smoothed, this.smoothed), eJ(DD.Tr, this.Tr), this.started = DD.started, this.eyeHeading = DD.eyeHeading, this.eyePitch = DD.eyePitch, DD.settings.anchor === this.settings.anchor && this.drag.lH(DD.drag), !0 === DD.settings.avoidTerrain && this.pull.lH(DD.pull))
      }
      reset(DD) {
        jF(this.base, DD), this.Tr.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(DD, JD, FD) {
        const kD = this.targets.aimPoint(DD),
          sD = FD.position,
          UD = kD ? QJ(kD, sD) : NaN;
        if (!kD || !(UD > 0)) return this.pull.reset(), 1;
        const xD = this.toCamera;
        for (let uD = 0; uD < 3; uD++) xD[uD] = (sD[uD] - kD[uD]) / UD;
        const dD = this.pull.update(function(DD, JD, FD, kD) {
          const sD = DD.raycastTerrain(JD, FD, kD);
          return null !== sD && Number.isFinite(sD) ? Math.min(kD, Math.max(0, sD - .2)) : kD
        }(this.Rj, kD, xD, UD), UD, xD, JD);
        if (dD >= UD) return 1;
        for (let uD = 0; uD < 3; uD++) sD[uD] = kD[uD] + xD[uD] * dD;
        return dD / UD
      }
      placeGoal(DD, JD) {
        const FD = this.settings.offset;
        let kD = FD[0],
          sD = FD[2];
        if ("target" === this.settings.offsetSpace) {
          const DD = this.targets.heading(JD),
            UD = Math.cos(DD),
            xD = Math.sin(DD);
          kD = FD[0] * UD + FD[2] * xD, sD = -FD[0] * xD + FD[2] * UD
        }
        this.goal[0] = DD[0] + kD, this.goal[1] = DD[1] + FD[1], this.goal[2] = DD[2] + sD
      }
    }
    class hF {
      constructor(DD, JD, FD, kD) {
        var sD, UD;
        this.settings = DD, this.Rj = JD, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = DD.keyframes.length > 0 ? new sF(DD.keyframes, null === (sD = DD.smooth) || void 0 === sD || sD, null !== (UD = DD.loop) && void 0 !== UD && UD) : null, this.base = yJ(kD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = DD => FD.aimPoint(DD)
      }
      update(DD, JD, FD) {
        this.elapsedMs += DD;
        const kD = RJ(this.settings, this.Rj);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, kD, this.base) : this.base.fov = kD, eJ(this.base.position, FD.position), FD.fov = this.base.fov, JD.apply(this.base, FD)
      }
      continueFrom(DD) {
        DD instanceof hF && RD(DD.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = DD.elapsedMs, yJ(DD.base, this.base))
      }
      reset(DD) {
        jF(this.base, DD), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function rF(DD, JD) {
      return function(DD, JD) {
        return RD(DD, JD, aD)
      }(DD, JD)
    }
    class GF {
      constructor(DD, JD, FD) {
        var kD;
        this.settings = DD, this.Rj = JD, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const sD = null !== FD && FD.settings.mode === DD.mode,
          UD = sD ? FD.pose : JD.getDefaultPose();
        this.pose = yJ(UD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = yJ(sD ? FD.lastGoodPose : UD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new gJ(DD.playerLook), this.targets = null !== (kD = null === FD || void 0 === FD ? void 0 : FD.targets) && void 0 !== kD ? kD : new xF(JD);
        const xD = yJ(UD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        sD && FD.look.unapply(xD, xD), this.mode = function(DD, JD, FD, kD) {
          switch (DD.mode) {
            case "fixed":
              return new eF(DD, JD, FD, kD);
            case "follow":
              return new yF(DD, JD, FD, kD);
            case "path":
              return new hF(DD, JD, FD, kD);
            case "frame":
              return new oJ(DD, JD, FD, kD)
          }
        }(DD, JD, this.targets, xD), sD && (this.look.continueFrom(FD.look), this.mode.continueFrom(FD.mode))
      }
      update(DD, JD) {
        return this.look.update(DD, JD), this.mode.update(DD, this.look, this.pose, JD), rJ(this.pose) ? yJ(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), yJ(this.lastGoodPose, this.pose), this.mode.reset(rJ(this.lastGoodPose) ? this.lastGoodPose : this.Rj.getDefaultPose())), this.pose
      }
    }

    function BF(DD) {
      return [0, 0, DD[2], DD[3]]
    }
    class LF {
      constructor(DD) {
        this.Rj = DD, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new jJ, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(DD) {
        const JD = function(DD) {
          if ("object" !== typeof DD || null === DD) return {
            mode: "default"
          };
          const JD = {
              blendInMs: fJ(DD.blendInMs, 0, HD),
              blendEasing: VJ(DD.blendEasing),
              transition: iJ(DD.transition),
              letterbox: mJ(DD.letterbox),
              hideHud: mJ(DD.hideHud)
            },
            FD = {
              mode: "default",
              ...JD
            };
          if ("default" === DD.mode || "fixed" === DD.mode && !hJ(DD.position, 3)) return FD;
          const kD = {
            ...JD,
            fov: fJ(DD.fov, oD, gD),
            playerFacing: (sD = DD.playerFacing, BJ.includes(sD) ? sD : void 0),
            playerLook: bJ(DD.playerLook)
          };
          var sD, UD, xD;
          switch (DD.mode) {
            case "fixed":
              return {
                ...DD, ...kD, position: nJ(DD.position), lookAt: qJ(DD.lookAt), lookDirection: ZJ(DD.lookDirection)
              };
            case "follow":
              return {
                ...DD, ...kD, target: "string" === typeof DD.target ? DD.target : void 0, anchor: (xD = DD.anchor, LJ.includes(xD) ? xD : void 0), lookAt: qJ(DD.lookAt), offset: (UD = DD.offset, Array.isArray(UD) ? [SJ(UD[0], -vD, vD, 0), SJ(UD[1], -vD, vD, 0), SJ(UD[2], -vD, vD, 0)] : [0, 0, 0]), lookDirection: ZJ(DD.lookDirection), smoothMs: fJ(DD.smoothMs, 0, PD)
              };
            case "path":
              return {
                ...DD, ...kD, keyframes: YJ(DD.keyframes)
              };
            case "frame":
              return {
                ...DD, ...kD, targets: CJ(DD.targets), viewHeading: fJ(DD.viewHeading, -FJ, FJ), viewElevation: fJ(DD.viewElevation, 0, kJ), padding: fJ(DD.padding, 0, JJ), closestDistance: fJ(DD.closestDistance, 0, JJ), furthestDistance: fJ(DD.furthestDistance, 0, JJ), smoothMs: fJ(DD.smoothMs, 0, PD)
              };
            default:
              return FD
          }
        }(DD);
        if (RD(JD, this.pending ? this.pending.settings : this.settings)) return;
        const FD = rF(this.settings, JD);
        if (void 0 !== JD.transition && !FD) return this.pending = {
          settings: JD,
          shot: "default" === JD.mode ? null : new GF(JD, this.Rj, null)
        }, void this.fade.fadeOut(JD.transition);
        const kD = null !== this.pending;
        this.pending = null, !kD && FD || this.fade.fadeIn(QD), this.show(JD, !1)
      }
      show(DD, JD) {
        var FD, kD;
        if (RD(DD, this.settings)) return;
        const sD = !JD && rF(this.settings, DD);
        this.settings = DD;
        const UD = null !== this.blend && this.blend.elapsedMs > 0,
          xD = yJ(this.hasOutput ? this.output : this.Rj.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === DD.mode ? null : new GF(DD, this.Rj, JD ? null : this.shot), sD) return;
        const dD = JD || !this.shot && !this.hasOutput ? 0 : null !== (FD = DD.blendInMs) && void 0 !== FD ? FD : 0;
        if (dD <= 0) return void(this.blend = null);
        const uD = (0, pJ.o)(null !== (kD = DD.blendEasing) && void 0 !== kD ? kD : "easeInOut");
        this.blend = {
          from: xD,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: dD,
          easing: UD ? BF(uD) : uD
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
      update(DD, JD) {
        const FD = Number.isFinite(DD) && DD > 0 ? DD : 0;
        if (this.fade.advance(FD) && null !== this.pending) {
          const {
            settings: DD
          } = this.pending;
          this.pending = null, this.show(DD, !0)
        }
        this.loadingPositions.length = 0;
        const kD = this.pending;
        if (null !== kD && void 0 !== kD && kD.shot) {
          const DD = "path" === kD.settings.mode ? 0 : FD;
          this.noteLoadingPosition(kD.shot.update(DD, tJ).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const sD = this.shot ? this.shot.update(FD, JD) : this.Rj.getDefaultPose();
        this.shot && this.noteLoadingPosition(sD.position);
        const UD = this.blend;
        if (!UD) return this.writeOutput(sD);
        UD.elapsedMs += FD;
        const xD = Math.min(1, UD.elapsedMs / UD.durationMs);
        if (UD.headingDelta = Number.isFinite(UD.headingDelta) ? (0, ED.u)(UD.headingDelta, sD.heading - UD.from.heading) : (0, ED.t)(UD.from.heading, sD.heading), function(DD, JD, FD, kD, sD) {
            for (let UD = 0; UD < 3; UD++) sD.position[UD] = DD.position[UD] + (JD.position[UD] - DD.position[UD]) * kD;
            sD.heading = (0, ED.q)(DD.heading + FD * kD), sD.pitch = DD.pitch + (JD.pitch - DD.pitch) * kD, sD.fov = DD.fov + (JD.fov - DD.fov) * kD
          }(UD.from, sD, UD.headingDelta, (0, pJ.m)(xD, UD.easing), this.mixed), xD >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else UD.fromScripted && this.noteLoadingPosition(UD.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(DD) {
        if (DD.every(Number.isFinite)) {
          const JD = this.loadingPositions;
          JD.push(eJ(DD, this.loadingSlots[JD.length]))
        }
      }
      writeOutput(DD) {
        const JD = this.output;
        rJ(DD) ? yJ(DD, JD) : this.hasOutput || yJ(this.Rj.getDefaultPose(), JD), JD.pitch = (0, ED.j)(JD.pitch);
        const FD = this.Rj.getDefaultFov(),
          kD = Number.isFinite(FD) && FD > 0 && FD < 180,
          sD = kD ? Math.min(oD, FD) : oD,
          UD = kD ? Math.max(gD, FD) : gD;
        return JD.fov = Number.isFinite(JD.fov) ? Math.min(UD, Math.max(sD, JD.fov)) : UD, this.hasOutput = !0, JD
      }
    }
    var SF = FD(43861),
      fF = FD(4129);

    function nF(DD) {
      if (!cJ(DD)) return null;
      const JD = Number(DD);
      return (0 | JD) === JD ? JD : null
    }
    class qF {
      constructor(DD) {
        this.api = DD, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.bJ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = hD.pd, this.localName = String(hD.pd)
      }
      readView() {
        this.defaultPoseRead = !1, this.bJ = null;
        const DD = this.api.queries.directorView() >= hD.Hb.BYTES ? this.api.scratchData(hD.Hb.BYTES, "the director's view") : null;
        null !== DD && (this.defaultFov = (0, KD.A)(hD.Hb.fov(DD, 0)), this.baseFov = (0, KD.A)(hD.Hb.baseFov(DD, 0)), this.aspect = hD.Hb.aspect(DD, 0), this.bodyHeading = hD.Hb.bodyHeading(DD, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(DD) {
        this.viewHeading = DD
      }
      get localPlayerId() {
        const DD = hD.y.localId(this.api.apiView, 0);
        return DD !== this.localId && (this.localId = DD, this.localName = String(DD)), this.localName
      }
      getEntityPosition(DD) {
        return this.readEntity(DD) ? this.entityFeet : null
      }
      getEntityAimPoint(DD) {
        return this.readEntity(DD) ? this.entityAim : null
      }
      getEntityHeading(DD) {
        const JD = nF(DD);
        if (null === JD) return null;
        const FD = hD.y.localId(this.api.apiView, 0);
        return JD === FD && FD !== hD.pd ? this.viewHeading : this.readEntity(DD) ? this.entityHeading : null
      }
      getEntityPitch(DD) {
        return this.readEntity(DD) ? this.entityPitch : null
      }
      getEntityLookHeading(DD) {
        return this.readEntity(DD) ? this.entityLookHeading : null
      }
      raycastTerrain(DD, JD, FD) {
        const kD = this.api.queries.cameraSweep(DD[0], DD[1], DD[2], JD[0], JD[1], JD[2], FD);
        return kD < FD - 1e-6 ? kD : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const DD = this.defaultPose;
        DD.fov = this.defaultFov;
        const JD = this.api.queries.directorDefaultPose() >= hD.xb.BYTES ? this.api.scratchData(hD.xb.BYTES, "the director's default pose") : null;
        if (null === JD) return DD;
        for (let FD = 0; FD < 3; FD++) DD.position[FD] = hD.xb.eye(JD, 0, FD);
        return DD.heading = hD.xb.heading(JD, 0), DD.pitch = hD.xb.pitch(JD, 0), DD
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
      readEntity(DD) {
        const JD = nF(DD);
        if (null === JD) return !1;
        if (JD === this.bJ) return this.entityLive;
        this.bJ = JD;
        const FD = this.api.queries.directorEntity(JD) >= hD.Ab.BYTES ? this.api.scratchData(hD.Ab.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== FD, null === FD) return !1;
        for (let UD = 0; UD < 3; UD++) this.entityFeet[UD] = hD.Ab.feet(FD, 0, UD), this.entityAim[UD] = this.entityFeet[UD];
        this.entityAim[1] += hD.Ab.eyeHeight(FD, 0), this.entityHeading = hD.Ab.heading(FD, 0);
        const kD = hD.Ab.pitch(FD, 0);
        this.entityPitch = Number.isNaN(kD) ? null : kD;
        const sD = hD.Ab.lookHeading(FD, 0);
        return this.entityLookHeading = Number.isNaN(sD) ? null : sD, !0
      }
    }
    const IF = {
        mode: "default"
      },
      cF = {
        show: () => {},
        clear: () => {}
      };

    function CF() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class ZF {
      constructor(DD) {
        this.options = DD, this.Rj = void 0, this.director = void 0, this.latest = IF, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          sE: 0,
          uE: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = hD.vb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Se = new Int32Array(3 * hD.Zd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * hD.Zd), this.Rj = new qF(DD.api), this.director = new LF(this.Rj)
      }
      settingsChanged(DD) {
        let JD = IF;
        if (DD.length > 0) try {
          JD = (0, SF.e)(DD)
        } catch {}
        this.latest = JD, this.pending = JD
      }
      call(DD, JD, FD, kD, sD, UD) {
        var xD, dD;
        this.holding = !1;
        const uD = this.answeredPose && 0 === (kD & hD.Db.Held);
        let pD;
        try {
          pD = this.answer(DD, JD, FD, kD, sD, UD), this.threw = !1
        } catch (zD) {
          this.options.reportError(zD);
          pD = !this.threw && this.answeredPose && !uD ? this.sendLastPose() : hD.vb.None, this.threw = !0
        }
        return this.answeredPose = pD !== hD.vb.None, this.holding = this.answeredPose && !uD, null === (xD = (dD = this.options).showFacing) || void 0 === xD || xD.call(dD, this.holding ? this.facing : null), pD
      }
      holdsView() {
        return this.holding
      }
      answer(DD, JD, FD, kD, sD, UD) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Rj: xD
        } = this;
        xD.readView();
        if (0 !== (kD & hD.Db.Held) || xD.setViewHeading((0, ED.q)(xD.bodyHeading)), void 0 !== this.pending) {
          const DD = this.pending;
          this.pending = void 0, this.director.setSettings(DD), this.syncShownSettings()
        }
        this.readLook((0, fF.d)(JD), (0, fF.d)(FD), kD, (0, fF.d)(sD), (0, fF.d)(UD));
        const dD = this.director.update(DD / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !dD) return hD.vb.None;
        const uD = this.lastPose;
        return eJ(dD.position, uD.position), uD.heading = (0, ED.q)(dD.heading), uD.pitch = (0, ED.j)(dD.pitch), uD.fovRadians = (0, KD.n)(dD.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return hD.vb.Pose;
        switch (this.facing) {
          case "camera":
            return hD.vb.FaceCamera;
          case "cursor":
            return hD.vb.FaceCursor;
          default:
            return hD.vb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: DD,
          heading: JD,
          pitch: FD,
          fovRadians: kD
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(DD[0], DD[1], DD[2], JD, FD, kD) ? hD.vb.None : this.lastAnswer
      }
      afterFrame(DD) {
        DD ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = IF, this.idle()
      }
      restart() {
        const DD = this.holding;
        this.idle(), this.holding = DD
      }
      idle() {
        var DD, JD;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new LF(this.Rj), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (DD = (JD = this.options).showFacing) || void 0 === DD || DD.call(JD, null), this.setCentres(0)
      }
      syncShownSettings() {
        const DD = this.director.getSettings();
        if (DD === this.shownSettings) return;
        this.shownSettings = DD;
        const JD = function(DD) {
          var JD;
          const FD = "default" === DD.mode ? "movement" : null !== (JD = DD.playerFacing) && void 0 !== JD ? JD : "movement";
          return "cursor" === FD ? {
            facing: FD,
            mouseTurns: null
          } : {
            facing: FD,
            mouseTurns: "default" !== DD.mode && void 0 !== DD.playerLook ? "look" : "view"
          }
        }(DD);
        this.facing = JD.facing, this.mouseTurns = JD.mouseTurns
      }
      readLook(DD, JD, FD, kD, sD) {
        const UD = this.look;
        (0, MJ.g)(UD);
        const xD = 0 !== (FD & hD.Db.LookPointed);
        if (null === this.mouseTurns && !xD) return UD.sE = 0, UD.uE = 0, void(UD.pointedAt = void 0);
        let dD;
        xD && (this.pointedAt.heading = kD, this.pointedAt.pitch = sD, dD = this.pointedAt);
        const {
          Rj: uD
        } = this;
        uD.setViewHeading(function(DD, JD, FD, kD, sD, UD) {
          return UD.sE = 0, UD.uE = 0, UD.pointedAt = void 0, void 0 !== kD ? sD ? (UD.pointedAt = kD, DD) : (0, ED.q)(kD.heading) : sD ? (UD.sE = JD, UD.uE = FD, DD) : (0, ED.q)(DD + JD)
        }(uD.getViewHeading(), DD, JD, dD, "look" === this.mouseTurns, UD))
      }
      writeCentres(DD) {
        const JD = this.next,
          FD = Math.min(DD.length, hD.Zd);
        for (let kD = 0; kD < FD; kD++)
          for (let FD = 0; FD < 3; FD++) JD[3 * kD + FD] = Math.floor(DD[kD][FD] / hD.L);
        this.setCentres(FD)
      }
      setCentres(DD) {
        const {
          Se: JD,
          next: FD
        } = this;
        let kD = DD === this.centresLen;
        for (let sD = 0; kD && sD < 3 * DD; sD++) kD = JD[sD] === FD[sD];
        kD || (JD.fill(0), JD.set(FD.subarray(0, 3 * DD)), this.centresLen = DD, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const DD = this.options.cmd();
        null !== DD && (0, hD.Uf)(DD, 0, this.Se, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = (FD = this.options).screen) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : cF
      }
      hidden() {
        var DD;
        return (null !== (DD = this.options.isPageHidden) && void 0 !== DD ? DD : CF)()
      }
      now() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = (FD = this.options).now) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : performance.now()
      }
    }
    var VF = FD(870);
    var bF = FD(41519);
    const TF = hD.L * hD.L * hD.L,
      iF = Math.log2(hD.L),
      mF = hD.L - 1,
      KF = 65535,
      EF = hD._.BYTES / 4,
      YF = new Uint16Array(TF);

    function MF(DD, JD, FD) {
      return DD * hD.L * hD.L + JD * hD.L + FD
    }
    class NF {
      constructor(DD) {
        this.chunk = DD
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(DD, JD, FD) {
        return MF(DD, JD, FD)
      }
    }
    class aF {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class RF {
      constructor(DD, JD, FD, kD) {
        this.table = DD, this.slot = JD, this.generation = FD, this.epoch = kD, this.Vt = new NF(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = YF, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get iJD() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Jr() {
        const DD = this.gameVoxels(),
          JD = this.layers ??= new Uint16Array(hD.L);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let FD = 0; 0 !== this.staleLayers; FD++) {
          const kD = 1 << FD;
          0 !== (this.staleLayers & kD) && (this.staleLayers &= ~kD, JD[FD] = HF(DD, FD))
        }
        return JD
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const DD = this.voxelData(),
          JD = this.writes;
        if (null === JD || 0 === JD.ids.size) return DD;
        if (JD.from !== DD) {
          const FD = JD.patched ??= new Uint16Array(TF);
          FD.set(DD);
          for (const [DD, kD] of JD.ids) FD[DD] = kD;
          JD.from = DD
        }
        return JD.patched
      }
      written(DD) {
        var JD;
        return null === (JD = this.writes) || void 0 === JD ? void 0 : JD.ids.get(DD)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(DD, JD, FD) {
        const kD = this.writes ??= new aF;
        kD.ids.set(DD, JD), FD && kD.cleared.add(DD), null !== kD.from && (kD.patched[DD] = JD);
        const sD = 1 << (DD >> iF & mF);
        kD.layers |= sD, this.staleLayers |= sD, this.writeCount++
      }
      clearWrites() {
        const DD = this.writes;
        null !== DD && (this.staleLayers |= DD.layers, DD.ids.clear(), DD.cleared.clear(), DD.layers = 0, DD.from = null)
      }
      dataCleared(DD) {
        var JD;
        return !0 === (null === (JD = this.writes) || void 0 === JD ? void 0 : JD.cleared.has(DD))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const DD = this.table.slotWords(),
          JD = this.slot * EF;
        if (this.epoch !== this.table.epoch || JD + EF > DD.length || 0 === DD[JD + 3] || DD[JD + 2] !== this.generation) return this.data = YF, this.dataPtr = 0, YF;
        this.version = DD[JD + 1];
        const FD = DD[JD + 0],
          kD = DD.buffer;
        return FD === this.dataPtr && kD === this.dataBuffer || (this.dataPtr = FD, this.dataBuffer = kD, this.data = this.table.voxelsAt(kD, FD)), this.data
      }
    }

    function HF(DD, JD) {
      const FD = DD[JD * hD.L];
      for (let kD = 0; kD < hD.L; kD++) {
        const sD = MF(kD, JD, 0);
        for (let JD = 0; JD < hD.L; JD++)
          if (DD[sD + JD] !== FD) return KF
      }
      return FD
    }
    const oF = new Uint32Array(0);

    function gF(DD, JD, FD) {
      return MF(DD & mF, JD & mF, FD & mF)
    }
    class vF {
      constructor(DD, JD) {
        this.memory = DD, this.apiView = JD, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = oF, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = oF, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(DD, JD, FD, kD, sD, UD) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, UD === hD.bb.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (UD !== hD.bb.Stored && UD !== hD.bb.Unloaded) throw new yD.e(`ChunkSlot flags ${UD}`);
        const xD = (0, bF.d)(DD, JD, FD);
        if (xD < 0) return;
        if (UD === hD.bb.Unloaded) return void this.chunks.delete(xD);
        const dD = this.chunks.get(xD);
        (null === dD || void 0 === dD ? void 0 : dD.slot) === kD && dD.generation === sD || this.chunks.set(xD, new RF(this, kD, sD, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const DD = this.apiView(),
          JD = hD.y.chunkSlotsPtr(DD, 0),
          FD = hD.y.chunkSlotsLen(DD, 0);
        JD === this.slotsPtr && FD === this.slotsLen || (this.slotsPtr = JD, this.slotsLen = FD, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const DD = this.apiView(),
          JD = hD.y.walkThroughPtr(DD, 0),
          FD = hD.y.walkThroughLen(DD, 0);
        JD === this.walkPtr && FD === this.walkLen || (this.walkPtr = JD, this.walkLen = FD, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const DD of this.written) DD.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const DD = this.memory().buffer;
        var JD;
        DD !== this.slotsBuffer && (this.slotsBuffer = DD, this.slots = null !== (JD = (0, yD.r)(Uint32Array, DD, this.slotsPtr, this.slotsLen * EF, "the chunk directory")) && void 0 !== JD ? JD : oF);
        return this.slots
      }
      voxelsAt(DD, JD) {
        try {
          var FD;
          return null !== (FD = (0, yD.r)(Uint16Array, DD, JD, TF, "a chunk's voxels")) && void 0 !== FD ? FD : YF
        } catch (kD) {
          if (!(kD instanceof yD.e)) throw kD;
          return this.corruption ??= kD, YF
        }
      }
      chunk(DD, JD, FD) {
        var kD;
        return null !== (kD = this.chunks.get((0, bF.d)(DD, JD, FD))) && void 0 !== kD ? kD : null
      }
      isLoaded(DD, JD, FD) {
        return void 0 !== this.chunkAt(Math.floor(DD), Math.floor(JD), Math.floor(FD))
      }
      az(DD, JD, FD) {
        var kD;
        const sD = Math.floor(DD),
          UD = Math.floor(JD),
          xD = Math.floor(FD),
          dD = this.chunkAt(sD, UD, xD);
        if (!dD) return 0;
        const uD = gF(sD, UD, xD);
        return null !== (kD = dD.written(uD)) && void 0 !== kD ? kD : dD.voxelData()[uD]
      }
      setOverlay(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const UD = this.chunkAt(DD, JD, FD);
        return !!UD && (UD.hasWrites() || this.written.push(UD), UD.write(gF(DD, JD, FD), kD, sD), !0)
      }
      version(DD, JD, FD) {
        var kD, sD;
        return null !== (kD = null === (sD = this.chunks.get((0, bF.d)(DD, JD, FD))) || void 0 === sD ? void 0 : sD.iJD) && void 0 !== kD ? kD : null
      }
      scan(DD, JD, FD, kD, sD, UD, xD, dD) {
        const uD = hD.L;
        let pD = 0;
        for (let zD = Math.floor(JD / uD); zD * uD < sD; zD++) {
          const jD = zD * uD,
            tD = Math.min(sD - jD, uD);
          for (let sD = Math.floor(DD / uD); sD * uD < kD; sD++) {
            const eD = sD * uD,
              yD = Math.min(kD - eD, uD);
            for (let kD = Math.floor(FD / uD); kD * uD < UD; kD++) {
              const hD = this.chunks.get((0, bF.d)(sD, zD, kD));
              if (!hD) continue;
              const rD = kD * uD,
                GD = Math.max(FD - rD, 0),
                BD = Math.min(UD - rD, uD),
                LD = hD.Jr,
                SD = hD.gameVoxels();
              for (let FD = Math.max(JD - jD, 0); FD < tD; FD++) {
                const JD = LD[FD];
                if (JD === KF || 0 !== xD[JD]) {
                  pD++;
                  for (let JD = Math.max(DD - eD, 0); JD < yD; JD++) {
                    const DD = MF(JD, FD, 0);
                    for (let kD = GD; kD < BD; kD++) {
                      const sD = SD[DD + kD];
                      0 !== xD[sD] && dD.push(eD + JD, jD + FD, rD + kD, sD)
                    }
                  }
                }
              }
            }
          }
        }
        return pD
      }
      columnTops(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        ! function(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
          const jD = VF.g.cj,
            tD = sD - FD;
          let eD = tD * (UD - kD);
          pD.fill(0, 0, eD);
          for (let yD = Math.floor((dD - 1) / jD);
            (yD + 1) * jD > xD; yD--) {
            const hD = yD * jD;
            for (let rD = Math.floor(FD / jD); rD * jD < sD; rD++) {
              const GD = rD * jD,
                BD = Math.max(FD - GD, 0),
                LD = Math.min(sD - GD, jD);
              for (let sD = Math.floor(kD / jD); sD * jD < UD; sD++) {
                const SD = DD(rD, yD, sD);
                if (!SD) continue;
                const fD = sD * jD,
                  nD = Math.max(kD - fD, 0),
                  qD = Math.min(UD - fD, jD),
                  ID = SD.Jr,
                  cD = SD.Vt,
                  CD = cD.data;
                for (let DD = Math.min(dD - 1 - hD, jD - 1); DD >= Math.max(xD - hD, 0); DD--) {
                  const sD = ID[DD],
                    UD = sD === JD;
                  if (UD || 0 !== uD[sD]) {
                    for (let JD = BD; JD < LD; JD++)
                      for (let xD = nD; xD < qD; xD++) {
                        const dD = (fD + xD - kD) * tD + GD + JD - FD;
                        if (0 !== pD[dD]) continue;
                        const jD = UD ? CD[cD.index(JD, DD, xD)] : sD;
                        0 !== uD[jD] && (pD[dD] = jD, zD[dD] = hD + DD, eD--)
                      }
                    if (0 === eD) return
                  }
                }
              }
            }
          }
        }(((DD, JD, FD) => {
          var kD;
          return null !== (kD = this.chunks.get((0, bF.d)(DD, JD, FD))) && void 0 !== kD ? kD : null
        }), KF, DD, JD, FD, kD, sD, UD, xD, dD, uD)
      }
      dataCleared(DD, JD, FD) {
        var kD;
        const sD = Math.floor(DD),
          UD = Math.floor(JD),
          xD = Math.floor(FD);
        return !0 === (null === (kD = this.chunkAt(sD, UD, xD)) || void 0 === kD ? void 0 : kD.dataCleared(gF(sD, UD, xD)))
      }
      isWalkThrough(DD) {
        if (!Number.isInteger(DD) || DD < 0 || DD > 65535) return !1;
        const JD = this.walkWords(),
          FD = DD >>> 5;
        return FD < JD.length && 1 === (JD[FD] >>> (31 & DD) & 1)
      }
      walkWords() {
        const DD = this.memory().buffer;
        var JD;
        DD !== this.walkBuffer && (this.walkBuffer = DD, this.walk = null !== (JD = (0, yD.r)(Uint32Array, DD, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== JD ? JD : oF);
        return this.walk
      }
      chunkAt(DD, JD, FD) {
        if ((0 | DD) !== DD || (0 | JD) !== JD || (0 | FD) !== FD) return;
        const kD = (0, bF.d)(DD >> iF, JD >> iF, FD >> iF);
        return kD !== this.lastKey && (this.lastKey = kD, this.lastChunk = this.chunks.get(kD)), this.lastChunk
      }
    }
    var PF = FD(46516),
      lF = FD(45299),
      OF = FD(45415),
      QF = FD(38087),
      XF = FD(18),
      wF = FD(46524),
      WF = FD(42157),
      AF = FD(38585),
      Dk = FD(46533);
    const Jk = {
        now: () => performance.now(),
        after: (DD, JD) => {
          const FD = setTimeout(JD, DD);
          return () => {
            clearTimeout(FD)
          }
        }
      },
      Fk = Dk.f / Dk.l * 1e3 + 200;
    class kk {
      constructor(DD, JD, FD) {
        this.send = DD, this.isSuspended = JD, this.clock = FD, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(DD, JD) {
        const FD = (0, Dk.n)(DD, JD);
        null !== FD && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(DD)}: 100 are already waiting to be sent`) : (this.held.push({
          message: FD,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(FD))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Dk.f || this.clock.now() - this.sentAt[0] >= Fk
      }
      sendNow(DD) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Dk.f && this.sentAt.shift(), this.send(DD)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Dk.i) return;
        const DD = this.held.map((DD => {
          let {
            message: JD
          } = DD;
          return JD.Uz
        }));
        this.held.length = 0, console.warn(`Dropping ${DD.length} game messages, the oldest held over ${Dk.i} ms: ${JSON.stringify(DD)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const DD = this.isSuspended() ? 250 : this.sentAt[0] + Fk - this.clock.now();
        this.cancelFlush = this.clock.after(DD, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const DD = this.held[0];
            this.held.shift(), this.sendNow(DD.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var sk = FD(4208),
      Uk = FD.n(sk);
    const xk = [1, 1, 1];

    function dk(DD) {
      if (!DD) return [...xk];
      try {
        const [JD, FD, kD] = Uk()(DD).rgb().array();
        return [JD / 255, FD / 255, kD / 255]
      } catch (JD) {
        return console.warn(`Invalid groundArrowPath colour "${DD}":`, JD), [...xk]
      }
    }
    var uk = FD(38084),
      pk = FD(38075);
    const zk = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      jk = [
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
      tk = jk.map((DD => {
        let [JD] = DD;
        return JD
      })),
      ek = Uint8Array.from(jk, (DD => {
        let [, JD] = DD;
        return JD
      })),
      yk = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      hk = 8,
      rk = [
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
    var Gk = FD(12612),
      Bk = FD(38054),
      Lk = FD(1633),
      Sk = FD(38077);
    const fk = "waterEnter",
      nk = "waterDive",
      qk = "waterSwim",
      Ik = "waterUnder",
      ck = "waterMove",
      Ck = "waterBubble",
      Zk = [Ik, ck],
      Vk = [fk, nk, qk, Ck, ...Zk];
    var bk = FD(38047),
      Tk = FD(892);
    class ik {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tk.d;
        this.sound = DD, this.onError = JD, this.idle = FD, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = DD => {
          this.cancelIdle = null;
          try {
            if (DD.timeRemaining() >= 1) {
              let DD = this.queue.shift();
              for (; void 0 !== DD && !this.load(DD);) DD = this.queue.shift()
            }
          } catch (JD) {
            this.onError(JD)
          } finally {
            this.schedule()
          }
        }
      }
      preload(DD) {
        const JD = [...DD].sort(((DD, JD) => DD - JD));
        for (const FD of JD) this.asked.has(FD) || (this.asked.add(FD), this.queue.push(FD));
        this.schedule()
      }
      cancel() {
        var DD;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(DD) {
        const JD = this.sound(DD, !1),
          FD = this.sound(DD, !0),
          [kD, sD] = "unloaded" === JD.state() && "unloaded" !== FD.state() ? [FD, JD] : [JD, FD],
          UD = this.gen,
          xD = () => {
            try {
              UD === this.gen && "unloaded" === sD.state() && sD.load()
            } catch (DD) {
              this.onError(DD)
            }
          },
          dD = kD.state();
        return "unloaded" === dD ? (kD.once("load", xD), kD.load(), !0) : "unloaded" === sD.state() && ("loading" === dD ? (kD.once("load", xD), !1) : (sD.load(), !0))
      }
    }
    var mk = FD(44009);

    function Kk(DD) {
      var JD;
      const FD = function(DD) {
        let JD = 0,
          FD = tk.length;
        for (; JD < FD;) {
          const kD = JD + FD >>> 1;
          tk[kD] < DD ? JD = kD + 1 : FD = kD
        }
        return JD
      }(DD);
      if ("" === DD || null === (JD = tk[FD]) || void 0 === JD || !JD.startsWith(DD)) return null;
      if (tk[FD] === DD) return [FD, 1];
      let kD = FD + 1;
      for (; kD < tk.length && tk[kD].startsWith(DD);) kD++;
      return [FD, kD - FD]
    }

    function Ek(DD) {
      let [JD, FD] = DD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === FD ? JD : JD + Math.floor(kD() * FD)
    }

    function Yk(DD) {
      for (const JD of rk)
        if (JD[0] <= DD && DD < JD[0] + JD[1]) return JD;
      return null
    }

    function Mk(DD) {
      const JD = [];
      for (const FD of DD) {
        const DD = Kk(FD);
        if (null !== DD)
          for (let FD = DD[0]; FD < DD[0] + DD[1]; FD++) JD.push(FD)
      }
      return JD
    }

    function Nk(DD) {
      const JD = [];
      for (let FD = 0; FD < ek.length; FD++) ek[FD] === DD && JD.push(FD);
      return JD
    }
    const ak = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Rk = VF.g.ke * VF.g.playerEyeToHeightRatio,
      Hk = [0, 0, -1, 0, 1, 0],
      gk = zk.indexOf("note");

    function vk(DD) {
      return DD >= 0 ? Math.min(1, DD) : 0
    }
    class Pk {
      constructor(DD, JD, FD, kD, sD) {
        this.group = DD, this.loudness = JD, this.startMs = FD, this.howl = kD, this.host = sD, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const DD = this.host.alive(this.id);
        return DD ? 1e3 * this.howl.duration(this.id) / DD.rate : 0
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
    class lk {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kD = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = DD, this.listener = JD, this.now = FD, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new bk.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: DD => this.aliveVoice(DD),
          started: DD => this.started.has(DD),
          drop: DD => {
            var JD;
            null === (JD = this.live.get(DD)) || void 0 === JD || JD.howl.stop(DD), this.forget(DD)
          }
        }, this.handlers = {
          playSound: (DD, JD, FD, kD, sD, UD, xD, dD, uD) => {
            if (kD >= tk.length) return;
            const pD = 0 !== (sD & hD.oe.Loop);
            (0, Lk.n)("audio") && tk[kD].startsWith("water") && (0, Lk.h)("audio", `water: play ${tk[kD]} volume ${xD.toFixed(2)}${pD?" loop":""}${sD&hD.oe.TwoD?"":" spatial (not the local player's)"}`), sD & hD.oe.TwoD ? this.start(kD, !1, xD, UD, dD, pD, Yk(kD)) : this.startSpatial(kD, xD, UD, dD, pD, DD, JD, FD, uD, this.earDistSq(DD, JD, FD), Yk(kD))
          },
          soundPos: (DD, JD, FD, kD) => {
            const sD = this.core.get(kD);
            var UD;
            void 0 !== sD && (null === (UD = this.live.get(sD)) || void 0 === UD || UD.howl.pos(FD, JD, DD, sD))
          },
          soundSet: (DD, JD, FD, kD) => {
            const sD = this.core.get(DD),
              UD = void 0 === sD ? void 0 : this.live.get(sD);
            void 0 !== sD && UD && (this.setRel(sD, JD), UD.rate = FD, UD.howl.rate(FD, sD), UD.spatial && UD.howl.pannerAttr({
              refDistance: kD
            }, sD))
          },
          soundFade: (DD, JD, FD, kD) => {
            const sD = this.core.get(DD);
            void 0 !== sD && this.fade(sD, JD, FD, 0 !== (kD & hD.le.StopAfter))
          },
          soundStop: DD => {
            const JD = this.core.get(DD);
            var FD;
            void 0 !== JD && (null === (FD = this.live.get(JD)) || void 0 === FD || FD.howl.stop(JD), this.forget(JD))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new ik(((DD, JD) => this.howl(DD, JD)), (DD => {
          this.errors++, console.error("Audio preload failed", DD)
        }), kD)
      }
      preload(DD) {
        this.loader.preload(DD)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let DD = 0; DD < tk.length; DD++) {
          if (Bk.c.has(zk[ek[DD]])) continue;
          const JD = [];
          for (const FD of [!1, !0]) {
            const kD = Ok(DD, FD),
              sD = this.howls.get(kD);
            void 0 !== sD && "loading" !== sD.state() && JD.push({
              key: kD,
              howl: sD
            })
          }
          if (JD.some((DD => {
              let {
                howl: JD
              } = DD;
              return "loaded" === JD.state()
            })))
            for (const {
                key: DD,
                howl: FD
              }
              of JD) this.howls.delete(DD), "loaded" === FD.state() ? (0, Gk.i)(FD) : FD.unload()
        }
      }
      onAudioEvent(DD, JD, FD, kD) {
        if (DD < hD.q.PlaySound || DD > hD.q.SoundReset) return !1;
        try {
          return (0, hD.ye)(DD, JD, FD, kD, this.handlers)
        } catch (sD) {
          return this.errors++, console.error("Audio event failed", sD), !0
        }
      }
      applyListener(DD) {
        const JD = 0 !== hD.B.underwater(DD, 0);
        JD !== this.underwater && (this.underwater = JD, this.listener.muffle(JD));
        const FD = 0 !== hD.B.waterNear(DD, 0);
        if (FD !== this.waterNear && (this.waterNear = FD, FD)) try {
          for (const DD of Mk(Zk)) {
            const JD = this.howl(DD, !1);
            "unloaded" === JD.state() && JD.load()
          }
        } catch (UD) {
          this.errors++, console.error("Audio preload failed", UD)
        }
        const kD = this.nextPose;
        for (let xD = 0; xD < 3; xD++) kD[2 - xD] = hD.B.listener(DD, 0, xD), kD[5 - xD] = hD.B.forward(DD, 0, xD), kD[8 - xD] = hD.B.up(DD, 0, xD);
        0 === kD[3] && 0 === kD[4] && 0 === kD[5] && kD.set(this.posed ? this.pose.subarray(3) : Hk, 3);
        for (let xD = 0; xD < 9; xD++)
          if (!Number.isFinite(kD[xD])) return;
        const sD = this.pose;
        if (this.posed) {
          let DD = !0;
          for (let JD = 0; JD < 9 && DD; JD++) DD = kD[JD] === sD[JD];
          if (DD) return
        }
        this.listener.apply(kD) && (sD.set(kD), this.posed = !0)
      }
      playGame(DD, JD, FD, kD, sD, UD, xD) {
        const dD = Kk(DD);
        if (null === dD) return mk.c;
        const uD = Ek(dD),
          pD = dD[1] > 1 ? dD : null;
        if (!FD) {
          const {
            howl: DD,
            id: FD
          } = this.start(uD, !1, JD, 0, 1, xD, pD);
          return this.gameSound(DD, FD, !1)
        }
        const zD = FD[0],
          jD = FD[1] + Rk,
          tD = FD[2];
        if (!Number.isFinite(zD) || !Number.isFinite(jD) || !Number.isFinite(tD)) return mk.c;
        let eD;
        if (kD) {
          const DD = zD - kD[0],
            JD = jD - kD[1],
            FD = tD - kD[2];
          if (eD = DD * DD + JD * JD + FD * FD, eD > sD * sD) return mk.c
        } else eD = this.earDistSq(zD, jD, tD);
        const yD = this.startSpatial(uD, JD, 0, 1, xD, zD, jD, tD, UD, eD, pD);
        return yD ? this.gameSound(yD.howl, yD.id, !0) : mk.c
      }
      setMaster(DD, JD) {
        this.level = vk(DD);
        const FD = JD ? this.level : 0;
        if (FD !== this.master) {
          this.master = FD;
          for (const [DD, JD] of this.live) JD.fadeMs = 0, JD.gain = JD.rel * this.master, (0, Gk.e)(JD.howl, JD.gain, DD)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const JD of [...this.core.values()]) {
          var DD;
          null === (DD = this.live.get(JD)) || void 0 === DD || DD.howl.stop(JD)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [DD, JD] of [...this.live]) JD.howl.stop(DD), this.forget(DD);
        this.core.clear()
      }
      gameSound(DD, JD, FD) {
        const kD = {
          stop: () => (this.live.has(JD) && DD.stop(JD), kD),
          fade: (DD, FD, sD) => {
            var UD, xD;
            const dD = this.level > 0 ? FD / this.level : FD > 0 && null !== (UD = null === (xD = this.live.get(JD)) || void 0 === xD ? void 0 : xD.rel) && void 0 !== UD ? UD : 0;
            return this.fade(JD, dD, sD, !1), kD
          },
          rate: FD => {
            const sD = this.live.get(JD);
            return sD && (sD.rate = function(DD) {
              return DD > 0 && DD < 1 / 0 ? DD : 1
            }(FD), DD.rate(sD.rate, JD)), kD
          },
          getVolume: () => {
            var DD, FD;
            return (null !== (DD = null === (FD = this.live.get(JD)) || void 0 === FD ? void 0 : FD.rel) && void 0 !== DD ? DD : 0) * this.level
          },
          getRelativeVolume: () => {
            var DD, FD;
            return null !== (DD = null === (FD = this.live.get(JD)) || void 0 === FD ? void 0 : FD.rel) && void 0 !== DD ? DD : 0
          },
          setRelativeVolume: DD => (this.setRel(JD, DD), kD),
          setPannerAttr: sD => {
            if (FD && this.live.has(JD)) {
              const FD = {
                ...ak,
                refDistance: QF.e
              };
              for (const [DD, JD] of Object.entries(sD)) "number" !== typeof JD && "string" !== typeof JD || (FD[DD] = JD);
              DD.pannerAttr({
                coneOuterAngle: FD.coneOuterAngle
              }, JD), DD.pannerAttr(FD, JD)
            }
            return kD
          },
          setPosition: sD => (FD && this.live.has(JD) && Number.isFinite(sD[0] + sD[1] + sD[2]) && DD.pos(sD[2], sD[1], sD[0], JD), kD),
          setMuffle: FD => (this.live.has(JD) && this.listener.muffleSound(DD, JD, FD), kD)
        };
        return kD
      }
      startSpatial(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
        const jD = this.howl(DD, !0);
        let tD = null;
        if (!sD) {
          if (this.failed.has(jD)) return null;
          const FD = ek[DD] === gk ? null : (0, bk.j)(tk[DD]),
            kD = (0, bk.g)(vk(JD), Math.sqrt(pD), uD);
          if (tD = new Pk(FD, kD, this.now(), jD, this.voiceHost), !this.voices.admit(tD)) return null
        }
        this.loadOnFirstPlay(jD, zD, !0);
        const eD = function(DD, JD, FD, kD, sD) {
          if ("loaded" !== DD.state() || 0 !== DD._queue.length || !Number.isFinite(JD + FD + kD)) return sD();
          DD._pos = [kD, FD, JD];
          try {
            return sD()
          } finally {
            DD._pos = null
          }
        }(jD, UD, xD, dD, (() => this.start(DD, !0, JD, FD, kD, sD, zD)));
        return tD && (tD.id = eD.id, tD.direct = "loaded" === jD.state() && !jD._playLock), jD.pannerAttr({
          coneOuterAngle: 360
        }, eD.id), jD.pannerAttr({
          ...ak,
          refDistance: uD
        }, eD.id), jD.pos(dD, xD, UD, eD.id), !sD && this.posed && (0, Sk.k)() && (0, Sk.h)(zk[ek[DD]], tk[DD], UD - this.pose[2], dD - this.pose[0]), eD
      }
      aliveVoice(DD) {
        const JD = this.live.get(DD);
        if (!JD) return;
        const FD = JD.howl._soundById(DD);
        if (FD && !FD._ended) return JD;
        this.forget(DD)
      }
      earDistSq(DD, JD, FD) {
        if (!this.posed) return 0;
        const kD = DD - this.pose[2],
          sD = JD - this.pose[1],
          UD = FD - this.pose[0];
        return kD * kD + sD * sD + UD * UD
      }
      start(DD, JD, FD, kD, sD, UD, xD) {
        const dD = vk(FD),
          uD = this.howl(DD, JD);
        this.loadOnFirstPlay(uD, xD, JD);
        const pD = uD.play(Gk.c),
          zD = dD * this.master;
        return (0, Gk.e)(uD, zD, pD), this.live.set(pD, {
          howl: uD,
          rel: dD,
          gain: zD,
          fadeFrom: zD,
          fadeAt: 0,
          fadeMs: 0,
          rate: sD,
          handle: kD,
          spatial: JD,
          stopTimer: void 0
        }), 0 !== kD && this.core.set(kD, pD), 1 !== sD && uD.rate(sD, pD), UD && uD.loop(!0, pD), {
          howl: uD,
          id: pD
        }
      }
      loadOnFirstPlay(DD, JD, FD) {
        "unloaded" === DD.state() && (DD.load(), null !== JD && this.loadPick(JD, FD))
      }
      loadPick(DD, JD) {
        let [FD, kD] = DD;
        for (let UD = FD; UD < FD + kD; UD++) {
          var sD;
          const DD = this.howl(UD, JD);
          "unloaded" === DD.state() && "loading" !== (null === (sD = this.howls.get(Ok(UD, !JD))) || void 0 === sD ? void 0 : sD.state()) && DD.load()
        }
      }
      howl(DD, JD) {
        const FD = Ok(DD, JD);
        let kD = this.howls.get(FD);
        if (!kD) {
          const sD = this.createHowl(tk[DD], JD);
          sD.on("end", (DD => {
            sD.loop(DD) || this.forget(DD)
          })), sD.on("stop", (DD => {
            this.forget(DD)
          })), sD.on("play", (DD => {
            this.live.has(DD) && this.started.add(DD)
          })), sD.on("loaderror", (DD => {
            if ("loaded" !== sD.state()) {
              this.failed.add(sD);
              for (const [DD, JD] of this.live) JD.howl === sD && this.forget(DD)
            } else "number" === typeof DD && this.forget(DD)
          })), this.howls.set(FD, sD), kD = sD
        }
        return kD
      }
      setRel(DD, JD) {
        const FD = this.live.get(DD);
        FD && (Qk(FD), FD.fadeMs = 0, FD.rel = vk(JD), FD.gain = FD.rel * this.master, (0, Gk.e)(FD.howl, FD.gain, DD))
      }
      fade(DD, JD, FD, kD) {
        const sD = this.live.get(DD);
        if (!sD) return;
        Qk(sD);
        const {
          howl: UD
        } = sD, xD = this.gainNow(sD);
        sD.rel = vk(JD), sD.gain = sD.rel * this.master;
        const dD = FD > 0 ? Math.min(FD, 65535) : 0,
          uD = "loaded" !== UD.state() || UD._playLock,
          pD = 0 === dD || xD === sD.gain || uD && UD._queue.some((DD => "fade" === DD.event));
        sD.fadeMs = pD ? 0 : dD, pD ? (0, Gk.e)(UD, sD.gain, DD) : (sD.fadeFrom = xD, sD.fadeAt = this.now(), UD.fade(xD, sD.gain, dD, DD)), kD && (pD ? UD.stop(DD) : sD.stopTimer = setTimeout((() => {
          sD.stopTimer = void 0, UD.stop(DD)
        }), dD))
      }
      gainNow(DD) {
        if (DD.fadeMs > 0) {
          const JD = (this.now() - DD.fadeAt) / DD.fadeMs;
          if (JD < 1) return DD.fadeFrom + (DD.gain - DD.fadeFrom) * Math.max(0, JD);
          DD.fadeMs = 0
        }
        return DD.gain
      }
      forget(DD) {
        this.started.delete(DD);
        const JD = this.live.get(DD);
        JD && (Qk(JD), this.live.delete(DD), 0 !== JD.handle && this.core.get(JD.handle) === DD && this.core.delete(JD.handle))
      }
    }

    function Ok(DD, JD) {
      return 2 * DD + (JD ? 1 : 0)
    }

    function Qk(DD) {
      void 0 !== DD.stopTimer && (clearTimeout(DD.stopTimer), DD.stopTimer = void 0)
    }
    var Xk = FD(43848);

    function wk(DD, JD) {
      return JD.set(DD), JD
    }
    class Wk {
      constructor(DD, JD, FD, kD) {
        this.key = DD, this.model = JD, this.host = kD, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.aY = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.ue = !1, this.capacity = Math.max(1, Math.ceil(FD)), this.records = new Float32Array(this.capacity * PF.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * hD.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(kD.cmd())
      }
      setOrigin(DD, JD, FD) {
        this.origin[0] = DD, this.origin[1] = JD, this.origin[2] = FD
      }
      markDirty(DD) {
        !this.ue && DD >= 0 && DD < this.capacity && DD < hD.Cc.Max && this.rK(DD, DD + 1)
      }
      commit(DD) {
        if (this.ue) return;
        (DD = Math.min(Math.max(Math.floor(DD), 0), this.capacity, hD.Cc.Max)) > this.count && this.rK(this.count, DD), this.count = DD;
        const {
          origin: JD,
          sentOrigin: FD,
          dirtyList: kD
        } = this, sD = this.aY !== DD, UD = FD[0] !== JD[0] || FD[1] !== JD[1] || FD[2] !== JD[2];
        if (0 === kD.length && !sD && !UD) return;
        const xD = this.host.cmd();
        if (!xD || !this.make(xD)) return;
        const dD = kD.length,
          {
            records: uD,
            tailView: pD
          } = this;
        for (let zD = 0; zD < dD; zD++) {
          const DD = kD[zD],
            JD = DD * PF.b,
            FD = zD * hD.Cc.Bytes,
            sD = 0 !== uD[JD + PF.e] ? hD.Cc.Hidden : 0;
          pD.setUint32(FD, (DD | sD) >>> 0, !0), pD.setFloat32(FD + 4, uD[JD], !0), pD.setFloat32(FD + 8, uD[JD + 1], !0), pD.setFloat32(FD + 12, uD[JD + 2], !0)
        }
        if ((0, hD.ef)(xD, 0, this.key, DD, JD, dD, this.tailOf(dD))) {
          for (let DD = 0; DD < dD; DD++) this.isDirty[kD[DD]] = 0;
          kD.length = 0, this.aY = DD, FD[0] = JD[0], FD[1] = JD[1], FD[2] = JD[2]
        }
      }
      grow(DD) {
        (DD = Math.ceil(DD)) <= this.capacity || this.ue || (this.records = wk(this.records, new Float32Array(DD * PF.b)), this.isDirty = wk(this.isDirty, new Uint8Array(DD)), this.tail = new Uint8Array(DD * hD.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = DD)
      }
      dispose() {
        this.ue || (this.ue = !0, this.host.ue(this, this.made ? this.key : null))
      }
      make(DD) {
        if (!this.made && DD) {
          const {
            item: JD,
            scale: FD,
            yaw: kD
          } = this.model;
          this.made = (0, hD.kf)(DD, 0, this.key, JD, FD, kD)
        }
        return this.made
      }
      tailOf(DD) {
        const JD = DD * hD.Cc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === JD || (this.tailCut = this.tail.subarray(0, JD)), this.tailCut
      }
      rK(DD, JD) {
        const {
          dirtyList: FD,
          isDirty: kD
        } = this;
        for (let sD = DD; sD < JD; sD++) 0 === kD[sD] && (kD[sD] = 1, FD.push(sD))
      }
    }
    var Ak = FD(719),
      Ds = FD(46539);
    const Fs = new TextEncoder,
      ks = new Uint8Array(0),
      ss = [0, 0, 0];
    class Us {
      constructor(DD, JD) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: DD,
          serverId: JD,
          owes: DD => {
            this.owing.add(DD)
          },
          settled: (DD, JD) => {
            this.owing.delete(DD), JD && this.live.delete(DD)
          }
        }
      }
      create(DD, JD) {
        return FD = DD, Ak.h.includes(FD) ? this.add({
          lifeform: jD.f.indexOf(DD)
        }, JD) : null;
        var FD
      }
      createCosmetic(DD, JD) {
        const FD = Ds.COSMETIC_MODEL_KEYS.get(DD);
        return void 0 === FD ? null : this.add({
          attachment: FD
        }, JD)
      }
      add(DD, JD) {
        const FD = new xs(++this.keys, DD, JD, this.host);
        return this.live.add(FD), FD
      }
      disposeAll() {
        for (const DD of [...this.live]) DD.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const DD = this.host.cmd();
        for (const JD of this.owing)
          if (!JD.sync(DD)) return
      }
    }
    class xs {
      constructor(DD, JD, FD, kD) {
        this.key = DD, this.source = JD, this.scale = FD, this.host = kD, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = ks, this.perch = null, this.owed = 1, this.ue = !1, this.sync()
      }
      setPose(DD, JD) {
        this.ue || (this.feet[0] = DD[0], this.feet[1] = DD[1], this.feet[2] = DD[2], this.yaw = JD, this.owed |= 2, this.sync())
      }
      setVisible(DD) {
        this.ue || DD === this.visible || (this.visible = DD, this.owed |= 4, this.sync())
      }
      setClip(DD) {
        this.ue || DD === this.clip || (this.clip = DD, this.clipBytes = null === DD ? ks : Fs.encode(DD), this.owed |= 16, this.sync())
      }
      setPerch(DD) {
        this.ue || (this.perch = DD, this.owed |= 32, this.sync())
      }
      dispose() {
        this.ue || (this.ue = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(DD) ? (this.host.settled(this, this.ue), !0) : (this.host.owes(this), !1)
      }
      write(DD) {
        if (!DD) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, hD.rf)(DD, 0, this.key, this.source.lifeform, this.scale) : (0, hD.Ke)(DD, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: JD,
          perch: FD
        } = this, kD = (2 & JD ? hD.jd.Pose : 0) | (4 & JD ? hD.jd.Visible : 0) | (16 & JD ? hD.jd.Clip : 0) | (32 & JD ? hD.jd.Perch : 0);
        if (0 !== kD) {
          var sD, UD;
          if (!(0, hD.of)(DD, 0, this.key, kD, this.visible ? 1 : 0, FD ? 1 : 0, this.feet, this.yaw, FD ? this.host.serverId(FD.bJ) : 0, null !== (sD = null === FD || void 0 === FD ? void 0 : FD.offset) && void 0 !== sD ? sD : ss, null !== (UD = null === FD || void 0 === FD ? void 0 : FD.yaw) && void 0 !== UD ? UD : 0, 16 & JD ? this.clipBytes : ks)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, hD.lf)(DD, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var ds = FD(44131);

    function us(DD, JD, FD, kD) {
      return (0, ds.c)(), (0, hD.Vf)(DD, JD, FD, kD)
    }
    var ps = FD(43835),
      zs = FD(44158);
    const ts = [0, 0, 0],
      es = [0, 0, 0],
      ys = [0, 0, 0],
      hs = [0, 0, 0],
      rs = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Gs = [0, 0, 0],
      Bs = [0, 0],
      Ls = [1, 1, 1],
      Ss = 1 / 3;
    const fs = lF.f;

    function ns(DD) {
      const JD = lF.d[DD],
        FD = JD && lF.f[JD.mainMultiblock];
      return FD && {
        main: FD,
        x: JD.compX,
        y: JD.compY,
        z: JD.compZ
      }
    }

    function qs(DD) {
      if (null === DD || void 0 === DD) return hD.pd;
      const JD = +DD;
      return Number.isInteger(JD) && JD >= -2147483648 && JD <= 2147483647 && String(JD) === String(DD) ? JD : hD.pd
    }

    function Is(DD, JD, FD) {
      return (0, hD.ag)(DD, 0, JD, null !== FD && void 0 !== FD ? FD : Number.NaN)
    }
    class cs {
      constructor(DD) {
        this.deps = DD, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Us((() => this.deps.cmd()), qs), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * PF.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new kk((DD => {
          const JD = this.deps.sendCmd();
          null !== JD && us(JD, 0, ps.d.GameCodeMessage, (0, SF.f)((0, ps.u)(DD)))
        }), (() => this.deps.connectionSuspended()), Jk), this.poolHost = {
          cmd: () => this.deps.cmd(),
          ue: (DD, JD) => {
            this.livePools.delete(DD), null !== JD && (this.owedFrees.push(JD), this.flushOwed())
          }
        }, this.api = DD.api, this.live = DD.live, this.chunks = DD.chunks, this.items = DD.items, this.tables = DD.tables
      }
      isLocal(DD) {
        return null !== DD && void 0 !== DD && +DD === this.api.localId
      }
      assertLocal(DD, JD) {
        if (!this.isLocal(DD)) throw new Error(`Attempted to ${JD} for a player that is not the local player`)
      }
      PB(DD) {
        const JD = this.api.PB(DD);
        if (!JD) throw new Error(`Entity ${DD} has no replicated position`);
        return JD
      }
      checkValid(DD) {
        return !!this.deps.isSessionLive() && (null === DD || void 0 === DD || this.api.checkValid(DD))
      }
      isAlive(DD) {
        return !1 !== this.api.isAlive(DD)
      }
      getItemStat(DD, JD, FD) {
        return this.isLocal(DD) || null !== DD && "Player" === this.api.getEntityType(DD) ? this.tables.getItemStat(JD, FD) : this.tables.getDefaultItemStat(JD, FD)
      }
      getClientOption(DD, JD) {
        return this.assertLocal(DD, "get a client option"), this.tables.getClientOption(JD)
      }
      openShop(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(DD, "open shop"), dD.h.zj("showShopFromServer", {
          toggle: JD,
          zF: FD
        }, !0)
      }
      sendMessage(DD, JD, FD) {
        this.assertLocal(DD, "send a message");
        const kD = "string" === typeof JD ? [{
          str: JD,
          style: FD
        }] : JD;
        dD.h.zj("chat", {
          content: kD
        }, !0)
      }
      getEntityType(DD) {
        return this.api.getEntityType(DD)
      }
      getEntityName(DD) {
        const JD = qs(DD);
        return JD === hD.pd ? void 0 : (0, Xk.e)(this.api, JD)
      }
      hasEffect(DD, JD) {
        const FD = qs(DD);
        return FD !== hD.pd && (0, Xk.d)(this.api, FD, JD)
      }
      getMetaInfo(DD) {
        return this.tables.getMetaInfo(DD)
      }
      getPlayerDbId(DD) {
        return this.assertLocal(DD, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(DD, JD, FD) {
        if (!this.chunks.dataCleared(DD, JD, FD)) return (0, Xk.b)(this.api, DD, JD, FD)
      }
      jt(DD, JD, FD, kD) {
        this.setBlockId(DD, JD, FD, this.tables.getItemId(kD))
      }
      setOtherEntitySetting(DD, JD, FD, kD) {
        if (!this.isLocal(DD)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(hD.zd, FD)) throw new Error(`Unknown other-entity setting ${FD}`);
        const sD = hD.zd[FD],
          UD = qs(JD);
        if (UD === hD.pd || !this.deps.beforeWrite()) return;
        const xD = (0, SF.f)(kD);
        if (xD.length > 16384) throw new Error(`The other-entity setting ${FD}'s value is over 16384 bytes`);
        const dD = this.api.memoryView(Uint8Array, this.api.scratch(), xD.length, "set_other_entity_setting's value");
        dD && (dD.set(xD), this.api.queries.setOtherEntitySetting(UD, sD, xD.length))
      }
      getPositionView(DD) {
        return this.live.position(+DD)
      }
      readDrawnPosition(DD, JD) {
        return this.api.readDrawnPosition(qs(DD), JD)
      }
      getDrawnHeading(DD) {
        const JD = this.drawnEntity(DD);
        if (!JD) return null;
        if (1 === hD.Ab.headingIsDrawn(JD, 0)) return hD.Ab.heading(JD, 0);
        const FD = this.api.apiView;
        return this.isLocal(DD) && 0 === (hD.y.playerFlags(FD, 0) & hD.Sd.FreeCam) ? hD.y.heading(FD, 0) : null
      }
      getDrawnEyeHeight(DD) {
        const JD = this.drawnEntity(DD),
          FD = JD ? hD.Ab.eyeHeight(JD, 0) : 0;
        return FD > 0 ? FD : null
      }
      isArmourPartWorn(DD, JD) {
        const FD = this.drawnEntity(DD);
        return null !== FD && 0 !== (hD.Ab.armourWorn(FD, 0) & 1 << jD.b.indexOf(JD))
      }
      drawnEntity(DD) {
        const JD = qs(DD);
        return JD === hD.pd || this.api.queries.directorEntity(JD) < hD.Ab.BYTES ? null : this.api.scratchData(hD.Ab.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(DD) {
        const JD = qs(DD);
        return JD !== hD.pd && 1 === this.api.queries.entityDrawn(JD)
      }
      getPlayerIds() {
        return zs.h.ids()
      }
      getPlayerCosmetics(DD) {
        var JD;
        return null !== (JD = (0, zs.l)(DD)) && void 0 !== JD ? JD : null
      }
      getLocalPlayerMovement() {
        const DD = hD.y.playerFlags(this.api.apiView, 0);
        return 0 === (DD & hD.Sd.Replay) && this.api.readDrawnPosition(this.api.localId, ys) ? {
          onGround: 0 !== (DD & hD.Sd.OnGround),
          jumpHeld: 0 !== (DD & hD.Sd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, OF.n)(this.deps.localPhysicsType())
      }
      dN(DD) {
        return this.isLocal(DD) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var DD, JD;
        return "Gun" === (null === (DD = this.aliveHeld()) || void 0 === DD || null === (JD = DD.typeObj) || void 0 === JD ? void 0 : JD.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var DD, JD;
        const FD = (0, WF.d)(XF.e.get("crosshairGameView"), XF.e.get("crosshairShownOverride"));
        if (null !== FD) return FD;
        const kD = null === (DD = this.aliveHeld()) || void 0 === DD ? void 0 : DD.typeObj,
          sD = "Gun" === (null === kD || void 0 === kD ? void 0 : kD.type),
          UD = sD || !0 === (null === kD || void 0 === kD ? void 0 : kD.showsAimingUi),
          xD = 0 === (hD.y.playerFlags(this.api.apiView, 0) & hD.Sd.ZoomFirstPerson),
          dD = null !== (JD = this.tables.getClientOption("gunshotOrigin")) && void 0 !== JD ? JD : null;
        return (0, WF.j)({
          gun: sD,
          aimable: UD
        }, xD, (0, AF.b)(), dD)
      }
      setCrosshairShown(DD) {
        XF.e.set({
          crosshairShownOverride: DD
        })
      }
      getInventoryFreeSlotCount(DD) {
        return this.isLocal(DD) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(DD) {
        return this.isLocal(DD) ? this.items.selectedSlot : null
      }
      getItemSlot(DD, JD) {
        return this.isLocal(DD) ? this.items.slot(JD) : null
      }
      swapInventorySlots(DD, JD) {
        return this.items.swap(DD, JD)
      }
      isPlayerCrouching(DD) {
        if (this.isLocal(DD)) return 0 !== (hD.y.playerFlags(this.api.apiView, 0) & hD.Sd.Crouching);
        const JD = qs(DD);
        return JD !== hD.pd && 1 === this.api.queries.entityCrouching(JD)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (hD.y.playerFlags(this.api.apiView, 0) & hD.Sd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.yN()
      }
      getActionRay() {
        const DD = this.api.apiView;
        for (let JD = 0; JD < 3; JD++) rs.origin[JD] = hD.y.KJD(DD, 0, JD), rs.direction[JD] = hD.y.actionDir(DD, 0, JD);
        return rs
      }
      canModifyBlockAt(DD, JD, FD) {
        return 1 === this.api.queries.canModify(DD, JD, FD)
      }
      isSolidToPlayerBlockId(DD) {
        return this.tables.isSolidBlockId(DD) && !this.chunks.isWalkThrough(DD)
      }
      blockNameToBlockId(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(DD, JD)
      }
      blockIdToBlockName(DD) {
        return this.tables.nameOfId(DD)
      }
      EJD(DD, JD, FD, kD, sD) {
        return 1 === this.api.queries.terrainBlocked(kD, DD, JD, FD, qs(null !== sD && void 0 !== sD ? sD : null))
      }
      getChunkVersion(DD, JD, FD) {
        return this.chunks.version(DD, JD, FD)
      }
      scanBlocks(DD, JD, FD, kD, sD, UD, xD, dD) {
        return this.chunks.scan(DD, JD, FD, kD, sD, UD, xD, dD)
      }
      readColumnTops(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        this.chunks.columnTops(DD, JD, FD, kD, sD, UD, xD, dD, uD)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(DD, JD, FD) {
        return this.chunks.isLoaded(DD, JD, FD)
      }
      getBlockId(DD, JD, FD) {
        return this.chunks.az(DD, JD, FD)
      }
      playSound(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(DD)) return null;
        const xD = this.playSoundFrom(JD, FD, sD, UD);
        return 1 === kD ? xD : xD.rate(kD)
      }
      preloadSounds(DD) {
        var JD, FD;
        null === (JD = (FD = this.deps).preloadSounds) || void 0 === JD || JD.call(FD, DD)
      }
      prepareSoundMuffle(DD) {
        (0, uk.f)(DD)
      }
      setLavaMuffle(DD) {
        (0, pk.d)(DD)
      }
      playSoundFrom(DD, JD, FD, kD) {
        var sD, UD;
        const xD = this.deps.playSound;
        if (!xD) return mk.c;
        const dD = null === FD || void 0 === FD ? void 0 : FD.ss,
          uD = null !== (sD = null === FD || void 0 === FD ? void 0 : FD.maxHearDist) && void 0 !== sD ? sD : QF.c,
          pD = null !== (UD = null === FD || void 0 === FD ? void 0 : FD.refDistance) && void 0 !== UD ? UD : QF.e;
        let zD = null;
        if (Array.isArray(dD)) ts[0] = dD[0], ts[1] = dD[1], ts[2] = dD[2], zD = ts;
        else if (void 0 !== dD && null !== dD) {
          const DD = qs(dD);
          if (!this.api.isLocal(DD)) {
            if (!this.api.readPosition(DD, ts)) return mk.c;
            zD = ts
          }
        }
        return xD(DD, JD, zD, zD && this.ear(), uD, pD, kD)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, es)) es[1] += Rk;
        else {
          const DD = this.api.apiView;
          if (0 === hD.y.viewProj(DD, 0, 3) && 0 === hD.y.viewProj(DD, 0, 7) && 0 === hD.y.viewProj(DD, 0, 11)) return null;
          for (let JD = 0; JD < 3; JD++) es[JD] = hD.y.eye(DD, 0, JD)
        }
        return Number.isFinite(es[0] + es[1] + es[2]) ? es : null
      }
      setBlockId(DD, JD, FD, kD) {
        if (!Number.isInteger(kD) || kD < 0 || kD > 65535) throw new Error(`Invalid block id ${kD}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(DD, JD, FD)) return;
        const sD = Math.floor(DD),
          UD = Math.floor(JD),
          xD = Math.floor(FD),
          dD = this.predictedCells(sD, UD, xD, kD);
        if (1 === this.api.queries.jt(sD, UD, xD, kD)) {
          for (let DD = 0; DD < dD.length; DD += 5) this.chunks.setOverlay(dD[DD], dD[DD + 1], dD[DD + 2], dD[DD + 3], 1 === dD[DD + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(DD) {
        return (0, wF.e)(XF.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, DD)
      }
      createParticles(DD, JD) {
        return this.deps.particles.create(DD, JD)
      }
      playParticleEffect(DD) {
        this.deps.particles.playEffect(DD)
      }
      burstParticlePreset(DD, JD, FD) {
        this.deps.particles.burstPreset(DD, JD, FD)
      }
      createGameMesh(DD, JD, FD) {
        const kD = ++this.meshKeys,
          sD = this.deps.cmd();
        if (!sD) return kD;
        const {
          look: UD,
          colour: xD
        } = function(DD) {
          switch (DD.kind) {
            case void 0:
            case "flatEmissive":
              return DD.onTop ? {
                look: hD.dc.FlatOnTop,
                colour: [...DD.rgb, DD.alpha]
              } : DD.opaque ? {
                look: hD.dc.FlatOpaque,
                colour: [...DD.rgb, 1]
              } : {
                look: hD.dc.Flat,
                colour: [...DD.rgb, DD.alpha]
              };
            case "chevronPath":
              return {
                look: hD.dc.Chevrons, colour: [...dk(DD.colour), DD.alpha]
              };
            case "furnaceFire":
              return {
                look: hD.dc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(JD), dD = Math.floor(DD.positions.length / 3), uD = function(DD, JD) {
          const FD = Math.floor(DD.positions.length / 3),
            kD = DD.indices.length,
            sD = FD * (JD ? 5 : 3),
            UD = new Uint8Array(4 * (sD + kD)),
            xD = new DataView(UD.buffer);
          for (let pD = 0; pD < 3 * FD; pD++) xD.setFloat32(4 * pD, DD.positions[pD], !0);
          if (JD) {
            var dD;
            const JD = null !== (dD = DD.uvs) && void 0 !== dD ? dD : [];
            for (let DD = 0; DD < 2 * FD; DD++) {
              var uD;
              xD.setFloat32(4 * (3 * FD + DD), null !== (uD = JD[DD]) && void 0 !== uD ? uD : 0, !0)
            }
          }
          for (let pD = 0; pD < kD; pD++) xD.setUint32(4 * (sD + pD), DD.indices[pD], !0);
          return UD
        }(DD, (0, PF.j)(JD));
        return (0, hD.Ve)(sD, 0, kD, UD, xD, FD, dD, DD.indices.length, uD) && this.liveMeshes.add(kD), kD
      }
      setGameMesh(DD, JD) {
        var FD;
        const kD = this.deps.cmd();
        if (!kD) return;
        let sD = 0;
        JD.anchor && (sD |= hD.gc.Anchor, Gs[0] = JD.anchor[0], Gs[1] = JD.anchor[1], Gs[2] = JD.anchor[2]), void 0 !== JD.visible && (sD |= hD.gc.Visible), JD.uvOffset && (sD |= hD.gc.UvOffset, Bs[0] = JD.uvOffset[0], Bs[1] = JD.uvOffset[1]);
        const UD = null !== (FD = JD.visibility) && void 0 !== FD ? FD : 1;
        void 0 !== JD.visibility && (sD |= hD.gc.Visibility), JD.scale && (sD |= hD.gc.Scale, Ls[0] = JD.scale[0], Ls[1] = JD.scale[1], Ls[2] = JD.scale[2]), 0 !== sD && (0, hD.$e)(kD, 0, DD, sD, JD.visible ? 1 : 0, Gs, Bs, UD, Ls)
      }
      disposeGameMesh(DD) {
        const JD = this.deps.cmd();
        JD && !(0, hD.Xe)(JD, 0, DD) || this.liveMeshes.delete(DD)
      }
      hasPackModel(DD) {
        var JD, FD, kD;
        return null !== (JD = null === (FD = (kD = this.deps).hasPackModel) || void 0 === FD ? void 0 : FD.call(kD, DD)) && void 0 !== JD && JD
      }
      disposeGameOutput() {
        const DD = DD => {
          try {
            DD()
          } catch (JD) {
            console.error("Error freeing client game output", JD)
          }
        };
        for (const JD of [...this.liveMeshes]) DD((() => {
          this.disposeGameMesh(JD)
        }));
        for (const JD of [...this.livePools]) DD((() => {
          JD.dispose()
        }));
        DD((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), DD((() => {
          this.setGroundArrowStyle(null)
        })), DD((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), DD((() => {
          this.setCrosshairShown(null)
        })), DD((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), DD((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(DD, JD) {
        const FD = this.tables.idOf(DD.item);
        if (void 0 === FD) return null;
        const kD = new Wk(++this.poolKeys, {
          item: FD,
          scale: DD.scale,
          yaw: DD.yaw
        }, JD, this.poolHost);
        return this.livePools.add(kD), kD
      }
      createMobModel(DD, JD) {
        return this.mobModels.create(DD, JD)
      }
      createCosmeticModel(DD, JD) {
        return this.mobModels.createCosmetic(DD, JD)
      }
      setRouteChevrons(DD) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !DD || 0 === DD.cells.length) return;
        const JD = `${DD.colour} ${DD.alpha}`;
        JD !== this.routeLook && (this.routeLook = JD, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(DD) {
          const [JD, FD, kD] = DD[0].pos, sD = [], UD = [], xD = [];
          return DD.forEach(((DD, dD) => {
            let {
              pos: uD,
              way: [pD, zD]
            } = DD;
            const jD = uD[0] - JD + .5,
              tD = uD[1] - FD + .04,
              eD = uD[2] - kD + .5,
              [yD, hD] = [.35 * -zD, .35 * pD],
              [rD, GD] = [dD * Ss, (dD + 1) * Ss],
              BD = sD.length / 3;
            sD.push(jD - .5 * pD + yD, tD, eD - .5 * zD + hD), sD.push(jD - .5 * pD - yD, tD, eD - .5 * zD - hD), sD.push(jD + .5 * pD + yD, tD, eD + .5 * zD + hD), sD.push(jD + .5 * pD - yD, tD, eD + .5 * zD - hD), UD.push(0, rD, 1, rD, 0, GD, 1, GD), xD.push(BD, BD + 1, BD + 2, BD + 1, BD + 3, BD + 2)
          })), {
            positions: sD,
            uvs: UD,
            indices: xD
          }
        }(DD.cells), {
          kind: "chevronPath",
          colour: DD.colour,
          alpha: DD.alpha
        }, DD.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(DD) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(DD, 250) / 1e3 * 1.2 * Ss) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(DD) {
        this.pendingStyle = DD, this.flushOwed()
      }
      setLavaLights(DD, JD) {
        const FD = 4 * Math.max(0, Math.min(JD, PF.f));
        for (let kD = 0; kD < this.pendingLava.length; kD++) this.pendingLava[kD] = kD < FD ? DD[kD] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const DD = this.owedFrees;
        if (0 === DD.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const JD = this.deps.cmd();
        if (!JD) return DD.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let FD = 0;
        for (; FD < DD.length && (0, hD.if)(JD, 0, DD[FD]);) FD++;
        DD.splice(0, FD);
        const kD = this.pendingStyle;
        if (void 0 !== kD) {
          (kD ? (0, hD.dg)(JD, 0, kD.width, kD.alpha, 1, kD.endAtSolidFace ? 1 : 0) : (0, hD.dg)(JD, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const sD = this.pendingFar;
        void 0 !== sD && (0, hD.Yf)(JD, 0, null !== sD && void 0 !== sD ? sD : 0, null === sD ? 1 : 0) && (this.pendingFar = void 0);
        const UD = this.pendingTurn;
        void 0 !== UD && (0, hD.Be)(JD, 0, UD.direction, UD.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hD.hg)(JD, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(DD, JD) {
        const FD = this.deps.cmd(),
          kD = qs(DD);
        FD && kD !== hD.pd && (0, hD.jg)(FD, 0, kD, JD)
      }
      setFacingTolerance(DD, JD) {
        const FD = this.deps.cmd(),
          kD = qs(DD);
        FD && kD !== hD.pd && Is(FD, kD, JD)
      }
      forEachEntity(DD) {
        const {
          api: JD
        } = this;
        for (let FD = 0; FD < JD.idStr.length; FD++) {
          const kD = JD.idStr[FD];
          null === kD || nD(JD.kinds[FD]) || DD(kD)
        }
      }
      getEntityInfo(DD) {
        return this.deps.entityInfo.get(DD)
      }
      isEntityInteractable(DD) {
        const JD = qs(DD);
        return JD !== hD.pd && 1 === this.api.queries.entityInteractable(JD)
      }
      isLocalPlayer(DD) {
        return this.isLocal(DD)
      }
      getLineOwner(DD) {
        var JD;
        const FD = null === (JD = this.deps.entityInfo.get(DD)) || void 0 === JD ? void 0 : JD.meshOpts;
        if (!FD) return null;
        try {
          const {
            lineToEId: DD
          } = JSON.parse(FD);
          return null !== DD && void 0 !== DD ? DD : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const DD = this.api.apiView;
        return hs[0] = hD.y.eye(DD, 0, 0), hs[1] = hD.y.eye(DD, 0, 1), hs[2] = hD.y.eye(DD, 0, 2), hs
      }
      getCameraFar() {
        return hD.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(DD) {
        null !== DD && (this.farSet = !0), this.pendingFar = DD, this.flushOwed()
      }
      turnCamera(DD, JD) {
        this.writeTurn({
          direction: [DD[0], DD[1], DD[2]],
          ms: JD
        })
      }
      writeTurn(DD) {
        const JD = this.deps.cmd();
        this.pendingTurn = JD && !(0, hD.Be)(JD, 0, DD.direction, DD.ms) ? DD : void 0
      }
      clearPickupDelay(DD) {
        const JD = this.deps.cmd(),
          FD = qs(DD);
        JD && FD !== hD.pd && (0, hD.Fe)(JD, 0, FD)
      }
      sendChat(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = this.deps.sendCmd();
        return null !== FD && us(FD, 0, ps.d.Chat, (0, SF.f)((0, ps.k)({
          au: DD,
          Ru: JD
        })))
      }
      sendMessageToServer(DD, JD) {
        this.gameMessages.push(DD, JD)
      }
      predictedCells(DD, JD, FD, kD) {
        const sD = this.chunks,
          UD = [],
          xD = (DD, JD, FD, kD, sD) => {
            UD.push(DD, JD, FD, kD, this.tables.blockRootId(sD) === this.tables.blockRootId(kD) ? 0 : 1)
          },
          dD = sD.az(DD, JD, FD),
          uD = ns(dD);
        if (uD) {
          const [kD, UD, pD] = [DD - uD.x, JD - uD.y, FD - uD.z], zD = fs[sD.az(kD, UD, pD)], jD = null === zD || void 0 === zD ? void 0 : zD.positions.some((DD => DD.id === dD && DD.x === uD.x && DD.y === uD.y && DD.z === uD.z));
          for (const DD of (jD && zD ? zD : uD.main).positions) sD.az(kD + DD.x, UD + DD.y, pD + DD.z) === DD.id && xD(kD + DD.x, UD + DD.y, pD + DD.z, 0, DD.id)
        }
        const pD = ns(kD);
        if (pD)
          for (const jD of pD.main.positions) {
            const [kD, UD, dD] = [DD + jD.x - pD.x, JD + jD.y - pD.y, FD + jD.z - pD.z];
            xD(kD, UD, dD, jD.id, sD.az(kD, UD, dD))
          } else xD(DD, JD, FD, kD, dD);
        const zD = this.tables;
        if ((0 !== zD.attachedTopOf(dD) || 0 !== zD.attachedTopOf(kD)) && sD.isLoaded(DD, JD + 1, FD)) {
          let uD = sD.az(DD, JD + 1, FD);
          for (let kD = 0; kD < UD.length; kD += 5) UD[kD] === DD && UD[kD + 1] === JD + 1 && UD[kD + 2] === FD && (uD = UD[kD + 3]);
          const pD = this.attachedTopWrite(dD, kD, uD);
          void 0 !== pD && xD(DD, JD + 1, FD, pD, uD)
        }
        return UD
      }
      attachedTopWrite(DD, JD, FD) {
        const kD = this.tables,
          sD = kD.attachedTopOf(DD),
          UD = kD.attachedTopOf(JD),
          xD = 0 !== sD && 0 !== FD && kD.blockRootId(FD) === kD.blockRootId(sD);
        return 0 !== sD && 0 !== UD && kD.blockRootId(DD) === kD.blockRootId(JD) ? xD && FD !== UD ? UD : void 0 : 0 === UD || !xD && 0 !== FD ? xD ? 0 : void 0 : UD
      }
    }
    const Cs = hD.xc + hD.yc * hD.Jc.BYTES,
      Zs = 2147483647,
      Vs = new TextDecoder,
      bs = new TextEncoder,
      Ts = Object.freeze({
        xp: 0,
        Bz: null,
        amountAddedToSlot: 0
      }),
      is = new Proxy({}, {
        get: () => () => hD.wd
      });

    function ms(DD) {
      return Number.isInteger(DD) && DD >= 0 && DD <= 65535
    }

    function Ks(DD) {
      return Number.isInteger(DD) && DD >= 0 && DD <= 4294967295
    }
    class Es {
      constructor(DD) {
        this.deps = DD, this.Ys = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hD.yc), this.ids = new Uint16Array(hD.yc), this.amounts = new Uint16Array(hD.yc), this.attrRead = new Float64Array(hD.yc).fill(-1), this.stale = new Uint16Array(hD.yc), this.staleVersion = new Uint32Array(hD.yc), this.instances = new Uint32Array(hD.yc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(DD) {
        var JD;
        return Number.isInteger(DD) && DD >= 0 && DD < this.len && 0 !== this.ids[DD] && null !== (JD = this.facades[DD]) && void 0 !== JD ? JD : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const DD = [];
        for (let JD = 0; JD < Math.min(hD.Gd, this.len); JD++) DD.push(this.slot(JD));
        return DD
      }
      freeSlots() {
        let DD = 0;
        for (let JD = 0; JD < Math.min(hD.Gd - hD.i, this.len); JD++) 0 === this.ids[JD] && DD++;
        return DD
      }
      amountOf(DD) {
        let JD = 0;
        for (let kD = 0; kD < Math.min(hD.Gd, this.len); kD++) {
          const sD = this.slot(kD);
          var FD;
          if ((null === sD || void 0 === sD ? void 0 : sD.name) === DD) JD += null !== (FD = sD.amount) && void 0 !== FD ? FD : 1
        }
        return JD
      }
      instance(DD) {
        var JD;
        return null !== (JD = this.instances[DD]) && void 0 !== JD ? JD : 0
      }
      watch(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      touch() {
        this.version++
      }
      flush(DD) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const FD of [...this.listeners]) try {
            FD()
          } catch (JD) {
            DD(JD)
          }
        }
      }
      chestOpened(DD, JD, FD) {
        this.Ys[0] = DD, this.Ys[1] = JD, this.Ys[2] = FD, this.version++
      }
      refresh() {
        const DD = this.deps.api.apiView,
          JD = hD.y.inventoryViewPtr(DD, 0),
          FD = hD.y.inventoryVersion(DD, 0),
          kD = hD.y.selectedSlot(DD, 0);
        kD !== this.selected && (this.selected = kD, this.version++);
        const sD = hD.y.slotIcon(DD, 0);
        if (sD !== this.slotIconId && (this.slotIconId = sD, this.iconChanged = !0), JD === this.viewPtr && FD === this.viewVersion) return;
        this.viewPtr = JD, this.viewVersion = FD;
        const UD = this.deps.api.memoryData(JD, Cs, 4, "the inventory view"),
          xD = UD ? Math.min(UD.getUint32(0, !0), hD.yc) : 0;
        xD !== this.len && (this.len = xD, this.version++);
        let dD = 0;
        for (let uD = 0; uD < hD.yc; uD++) {
          const DD = hD.xc + uD * hD.Jc.BYTES,
            JD = null !== UD && uD < xD ? hD.Jc.item(UD, DD) : 0;
          if (0 === JD || null === UD) {
            0 !== this.ids[uD] && (this.ids[uD] = 0, this.attrRead[uD] = -1, this.instances[uD]++, this.version++);
            continue
          }
          const FD = hD.Jc.amount(UD, DD),
            kD = hD.Jc.attrVersion(UD, DD);
          JD === this.ids[uD] && FD === this.amounts[uD] || this.fill(uD, JD, FD), kD !== this.attrRead[uD] && (this.stale[dD] = uD, this.staleVersion[dD] = kD, dD++)
        }
        dD > 0 && this.fetchAttributes(dD)
      }
      fill(DD, JD, FD) {
        const {
          tables: kD
        } = this.deps, sD = JD !== this.ids[DD];
        let UD = this.facades[DD];
        UD || (UD = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[DD] = UD), sD && (UD.name = kD.nameOfId(JD), UD.typeObj = kD.itemType(JD), UD.attributes = {
          customAttributes: {}
        }, this.attrRead[DD] = -1, this.instances[DD]++), UD.amount = 0 === FD ? null : FD, this.ids[DD] = JD, this.amounts[DD] = FD, this.version++
      }
      fetchAttributes(DD) {
        const {
          api: JD,
          onError: FD
        } = this.deps, kD = JD.memoryView(Uint16Array, JD.scratch(), DD, "item_attributes_batch's slots");
        if (!kD) return void this.markRead(DD);
        kD.set(this.stale.subarray(0, DD));
        const sD = JD.queries.itemAttributesBatch(DD),
          UD = 4294967295 === sD ? null : JD.memoryData(JD.scratch(), sD, 4, "item_attributes_batch's answer");
        if (!UD) return void this.markRead(DD);
        const xD = new Uint8Array(UD.buffer, UD.byteOffset, sD);
        for (let uD = 0; uD + 8 <= sD;) {
          const DD = UD.getUint16(uD, !0),
            JD = UD.getUint32(uD + 4, !0),
            kD = xD.subarray(uD + 8, uD + 8 + JD);
          uD += 8 + (0, eD.ve)(JD);
          const sD = this.facades[DD];
          if (sD && 0 !== this.ids[DD] && 0 !== JD) {
            try {
              sD.attributes = JSON.parse(Vs.decode(kD))
            } catch (dD) {
              FD(dD)
            }
            this.version++
          }
        }
        this.markRead(DD)
      }
      markRead(DD) {
        for (let JD = 0; JD < DD; JD++) this.attrRead[this.stale[JD]] = this.staleVersion[JD]
      }
      swap(DD, JD) {
        return ms(DD) && ms(JD) && this.settle(this.queries().invSwap(DD, JD))
      }
      move(DD, JD, FD) {
        return ms(DD) && ms(JD) && Ks(FD) && this.settle(this.queries().invMove(DD, JD, FD))
      }
      quickMove(DD, JD, FD, kD) {
        var sD, UD;
        if (!ms(DD) || !ms(JD) || !ms(FD) || null !== kD && !Ks(kD)) return null;
        const xD = this.queries().invQuickMove(DD, JD, FD, null === kD ? -1 : Math.min(kD, Zs)),
          dD = xD === hD.wd ? hD.Tb : null !== (sD = null === (UD = this.extras()) || void 0 === UD ? void 0 : UD[1]) && void 0 !== sD ? sD : hD.Tb;
        return this.settle(xD), dD === hD.Tb ? null : dD
      }
      remove(DD, JD, FD) {
        return ms(DD) && Ks(JD) && this.settle(this.queries().invRemove(DD, JD, FD ? 1 : 0))
      }
      selectSlot(DD) {
        return ms(DD) && this.settle(this.queries().selectSlot(DD))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(DD, JD, FD) {
        if (!ms(DD) || !Number.isInteger(JD)) return !1;
        const [kD, sD, UD] = FD;
        return this.settle(this.queries().invEnchant(DD, JD, Math.floor(kD), Math.floor(sD), Math.floor(UD)))
      }
      craft(DD, JD, FD) {
        let kD;
        try {
          kD = this.deps.tables.getItemId(DD)
        } catch {
          return Ts
        }
        if (!ms(JD) || null !== FD && (Number.isNaN(FD) || FD < 0)) return Ts;
        const sD = null === FD || FD > Zs ? -1 : Math.floor(FD),
          UD = this.queries().craft(kD, JD, sD);
        let xD = Ts;
        const dD = UD === hD.wd ? null : this.extras();
        if (dD) {
          const [DD, JD, FD] = dD;
          xD = {
            xp: DD,
            Bz: JD === hD.Tb ? null : JD,
            amountAddedToSlot: FD
          }
        }
        return this.settle(UD), xD
      }
      salvage(DD, JD, FD) {
        let kD;
        try {
          kD = this.deps.tables.getItemId(JD)
        } catch {
          return !1
        }
        return ms(DD) && Number.isInteger(FD) && this.settle(this.queries().salvage(DD, kD, Math.max(Math.min(FD, Zs), -Zs)))
      }
      craftingView(DD, JD, FD) {
        var kD;
        if (this.stopped) return null;
        const {
          api: sD,
          onError: UD
        } = this.deps, xD = DD ? bs.encode(DD) : null;
        if (null !== xD) {
          if (xD.length > 1024) return UD(new Error(`The crafting station ${DD}'s name is over 1024 bytes`)), null;
          const JD = sD.memoryView(Uint8Array, sD.scratch(), xD.length, "crafting_view's station");
          if (!JD) return null;
          JD.set(xD)
        }
        const dD = ms(JD) && ms(FD),
          uD = sD.queries.craftingView(null !== (kD = null === xD || void 0 === xD ? void 0 : xD.length) && void 0 !== kD ? kD : 0, dD ? JD : 0, dD ? FD : 0);
        return uD < hD.tb.BYTES ? (sD.reportCorruption(`crafting_view's answer of ${uD} bytes`), null) : sD.memoryData(sD.scratch(), uD, 1, "crafting_view's answer")
      }
      queries() {
        var DD, JD;
        return !1 === (null === (DD = (JD = this.deps).beforeOp) || void 0 === DD ? void 0 : DD.call(JD)) ? (this.stopped = !0, is) : this.deps.api.queries
      }
      extras() {
        const {
          api: DD
        } = this.deps;
        return DD.memoryView(Uint32Array, DD.scratch(), 3, "a sync query's extra words")
      }
      settle(DD) {
        if (DD === hD.vd)(0, ds.c)();
        else if (DD !== hD.wd) {
          const JD = this.deps.cmd();
          JD && function(DD, JD, FD) {
            return (0, ds.c)(), (0, hD.vg)(DD, JD, FD)
          }(JD, 0, DD) || this.deps.onError(new Error(`Sync op ${DD}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), DD !== hD.wd
      }
    }
    const Ys = 1 / .6,
      Ms = [0, 1, 0],
      Ns = [0, 0, 0],
      as = new Uint8Array(0),
      Rs = 1.2 * VF.g.Fe,
      Hs = new TextEncoder,
      os = [0, 0, 0],
      gs = [0, 0, 0],
      vs = new Map;

    function Ps(DD) {
      let JD = vs.get(DD);
      return JD || (vs.size >= 64 && vs.clear(), JD = Hs.encode(`{"emitRate":${DD}}`), vs.set(DD, JD)), JD
    }

    function ls(DD) {
      return Number.isFinite(DD) && DD > 0 ? DD : 0
    }

    function Os(DD, JD) {
      for (let FD = 0; FD < 3; FD++) {
        const kD = Math.abs(JD[FD]);
        os[FD] = DD[FD] - kD, gs[FD] = 2 * kD
      }
      return Number.isFinite(os[0] + os[1] + os[2] + gs[0] + gs[1] + gs[2])
    }

    function Qs(DD, JD) {
      return "pos1" === DD || "pos2" === DD ? void 0 : JD
    }

    function Xs(DD, JD, FD) {
      return DD.length > hD.Rd.MaxOpts ? (FD(new Error(`${JD}'s particle opts are over ${hD.Rd.MaxOpts} bytes of JSON`)), null) : DD
    }
    const ws = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Ws {
      constructor(DD) {
        this.deps = DD, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(DD, JD) {
        var FD;
        const kD = this.sink(),
          sD = null !== (FD = JD.half) && void 0 !== FD ? FD : Ns;
        if (!kD || this.live >= hD.Rd.MaxLiveKeys || this.nextKey > hD.Rd.MaxKey || !Os(JD.pos, sD)) return ws;
        const UD = this.nextKey,
          xD = Xs(function(DD) {
            var JD, FD, kD;
            const sD = JSON.stringify({
              texture: "string" === typeof DD.texture ? DD.texture : "smokePuff",
              capacity: DD.capacity,
              minLifeTime: DD.minLifeTime,
              maxLifeTime: DD.maxLifeTime,
              minSize: DD.minSize,
              maxSize: DD.maxSize,
              minEmitPower: DD.minEmitPower,
              maxEmitPower: DD.maxEmitPower,
              emitRate: ls(DD.emitRate),
              gravity: null !== (JD = DD.gravity) && void 0 !== JD ? JD : Ns,
              dir1: null !== (FD = DD.dir1) && void 0 !== FD ? FD : Ms,
              dir2: null !== (kD = DD.dir2) && void 0 !== kD ? kD : Ms,
              colorGradients: DD.colorGradients,
              blendMode: DD.blendMode
            });
            return Hs.encode(sD)
          }(DD), "createParticles", this.deps.onError),
          dD = DD.isLocal ? hD.Rd.Local : 0;
        return xD && (0, hD.Af)(kD, 0, UD, 0, hD.Rd.PresetNone, dD, os, gs, xD) ? (this.nextKey++, this.live++, this.started = !0, new As(this, this.session, UD, DD, sD)) : ws
      }
      playEffect(DD) {
        const JD = this.sink(),
          {
            pos1: FD,
            pos2: kD
          } = DD;
        if (!JD || !FD || !kD) return;
        for (let UD = 0; UD < 3; UD++) os[UD] = Math.min(FD[UD], kD[UD]), gs[UD] = Math.abs(kD[UD] - FD[UD]);
        if (!Number.isFinite(os[0] + os[1] + os[2] + gs[0] + gs[1] + gs[2])) return;
        const sD = Xs(Hs.encode(JSON.stringify(DD, Qs)), "playParticleEffect", this.deps.onError);
        sD && (0, hD.vf)(JD, 0, 0, hD.Rd.PresetNone, hD.Rd.HasBox, 0, os, gs, sD)
      }
      burstPreset(DD, JD, FD) {
        const kD = this.sink(),
          sD = Math.min(Math.floor(FD), hD.Rd.MaxBurst);
        if (!kD || !Object.hasOwn(hD.jc, DD) || !(sD > 0)) return;
        const UD = Rs;
        for (let xD = 0; xD < 3; xD++) os[xD] = JD[xD] - UD / 2, gs[xD] = UD;
        Number.isFinite(os[0] + os[1] + os[2]) && (0, hD.vf)(kD, 0, 0, hD.jc[DD], hD.Rd.HasBox, sD, os, gs, as)
      }
      sessionEnded() {
        this.session++;
        const DD = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !DD || (0, hD.Bf)(DD, 0)
      }
      isSession(DD) {
        return DD === this.session
      }
      sinkFor(DD) {
        return this.isSession(DD) ? this.deps.cmd() : null
      }
      stop(DD, JD) {
        const FD = this.sinkFor(DD);
        FD && (0, hD.Df)(FD, 0, JD) && this.live--
      }
    }
    class As {
      constructor(DD, JD, FD, kD, sD) {
        this.owner = DD, this.session = JD, this.key = FD, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(sD[0]), Math.abs(sD[1]), Math.abs(sD[2])], this.rate = ls(kD.emitRate), this.emitted = this.rate > 0;
        const UD = kD.maxLifeTime * Ys * 1e3 + 250;
        this.stopDelayMs = UD >= 0 ? Math.min(UD, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(DD, JD) {
        const FD = this.sink();
        if (FD) {
          if (JD)
            for (let DD = 0; DD < 3; DD++) this.half[DD] = Math.abs(JD[DD]);
          Os(DD, this.half) && (0, hD.Gf)(FD, 0, this.key, hD.Rd.HasBox, os, gs, as)
        }
      }
      setEmitRate(DD) {
        const JD = this.sink(),
          FD = ls(DD);
        JD && FD !== this.rate && (0, hD.Gf)(JD, 0, this.key, 0, Ns, Ns, Ps(FD)) && (this.rate = FD, this.emitted ||= FD > 0)
      }
      emit(DD) {
        const JD = this.sink(),
          FD = Math.min(Math.floor(DD), hD.Rd.MaxBurst);
        JD && FD > 0 && (0, hD.vf)(JD, 0, this.key, hD.Rd.PresetNone, 0, FD, Ns, Ns, as) && (this.emitted = !0)
      }
      emitPoints(DD, JD, FD) {
        const kD = this.sink(),
          sD = Math.min(Math.floor(FD), hD.Rd.MaxPoints, Math.floor(JD.length / 4));
        if (!kD || !(sD > 0) || !Number.isFinite(DD[0] + DD[1] + DD[2])) return;
        const UD = new Uint8Array(JD.buffer, JD.byteOffset, sD * hD.Rd.PointBytes);
        (0, hD.wf)(kD, 0, this.key, sD, DD, UD) && (this.emitted = !0)
      }
      setDirections(DD, JD) {
        const FD = this.sink();
        if (!FD || !Number.isFinite(DD[0] + DD[1] + DD[2] + JD[0] + JD[1] + JD[2])) return;
        const kD = Hs.encode(JSON.stringify({
          dir1: [DD[0], DD[1], DD[2]],
          dir2: [JD[0], JD[1], JD[2]]
        }));
        (0, hD.Gf)(FD, 0, this.key, 0, Ns, Ns, kD)
      }
      stop() {
        const DD = this.sink();
        this.stopped = !0, DD && (this.emitted ? (this.rate > 0 && (0, hD.Gf)(DD, 0, this.key, 0, Ns, Ns, Ps(0)), setTimeout((() => {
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
    const DU = Ak.k,
      JU = new TextDecoder;

    function FU(DD, JD) {
      const {
        serverIds: FD,
        kinds: kD
      } = DD;
      let sD = 0;
      for (let UD = 0; UD < FD.length; UD++) {
        const DD = FD[UD];
        if (DD !== hD.pd && !nD(kD[UD])) {
          if (sD === JD.length) {
            const DD = new Int32Array(Math.max(64, 2 * sD));
            DD.set(JD), JD = DD
          }
          JD[sD++] = DD
        }
      }
      return {
        ids: JD,
        count: sD
      }
    }

    function kU(DD, JD) {
      return DD.length >= JD ? DD : new Int32Array(Math.max(JD, 2 * DD.length))
    }

    function sU(DD, JD, FD, kD) {
      for (let sD = 0; sD < FD; sD += 4096) {
        const UD = Math.min(4096, FD - sD),
          xD = DD.memoryView(Int32Array, DD.scratch(), UD, "entity_info_batch's ids");
        if (!xD) return !1;
        xD.set(JD.subarray(sD, sD + UD));
        const dD = DD.queries.entityInfoBatch(UD),
          uD = 4294967295 === dD ? null : DD.memoryData(DD.scratch(), dD, 4, "entity_info_batch's records");
        if (!uD) return !1;
        for (let DD = 0; DD + hD._b.BYTES <= dD;) {
          const JD = hD._b.len(uD, DD);
          kD(hD._b.serverId(uD, DD), UU(uD, DD, JD)), DD += hD._b.BYTES + (0, eD.ve)(JD)
        }
      }
      return !0
    }

    function UU(DD, JD, FD) {
      var kD, sD, UD;
      const xD = hD._b.kind(DD, JD),
        dD = 0 === xD ? null : qD(xD);
      if (null === dD) return null;
      const uD = hD._b.variation(DD, JD),
        pD = hD._b.pose(DD, JD),
        zD = hD._b.meta(DD, JD),
        jD = hD._b.mesh(DD, JD),
        tD = 0 !== (hD._b.flags(DD, JD) & hD.Wb.HasOpts),
        eD = DU[dD];
      return Object.freeze({
        type: dD,
        variation: uD === hD.td ? void 0 : null !== (kD = null !== (sD = null === eD || void 0 === eD ? void 0 : eD[uD]) && void 0 !== sD ? sD : null === eD || void 0 === eD ? void 0 : eD[0]) && void 0 !== kD ? kD : "default",
        pose: pD === hD.uc ? void 0 : null !== (UD = hD.Ob[pD]) && void 0 !== UD ? UD : hD.Ob[0],
        metaInfo: zD === hD.uc ? void 0 : hD.hd[zD],
        meshKind: jD === hD.uc ? void 0 : hD.ed[jD],
        meshOpts: tD ? JU.decode(new Uint8Array(DD.buffer, DD.byteOffset + JD + hD._b.BYTES, FD)) : void 0
      })
    }
    const xU = 1,
      dU = 2;
    class uU {
      constructor(DD) {
        this.deps = DD, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(DD, JD) {
        this.wanted = JD ? this.wanted | DD : this.wanted & ~DD;
        const FD = 0 !== this.wanted;
        if (FD === this.held) return;
        const kD = this.deps.cmd();
        null !== kD ? (0, hD.zg)(kD, 0, FD ? 1 : 0) ? (this.held = FD, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class pU {
      constructor(DD) {
        this.deps = DD, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(DD) {
        var JD;
        return this.complete || this.fill(), null !== (JD = this.entries.get("string" === typeof DD ? DD : String(DD))) && void 0 !== JD ? JD : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(DD) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const DD = new Int32Array(2 * this.pending.length);
            DD.set(this.pending), this.pending = DD
          }
          this.pending[this.pendingCount++] = DD
        }
      }
      removed(DD) {
        this.entries.size > 0 && this.entries.delete(String(DD))
      }
      refresh() {
        const DD = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (DD > 0 && this.complete) {
          const {
            api: JD
          } = this.deps;
          let FD = 0;
          const kD = this.ids = kU(this.ids, DD);
          for (let sD = 0; sD < DD; sD++) {
            const DD = this.pending[sD],
              UD = JD.indexById.get(DD);
            void 0 === UD || nD(JD.kinds[UD]) ? this.entries.delete(String(DD)) : kD[FD++] = DD
          }
          FD > 0 && !this.batch(kD, FD) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(xU, !1)
      }
      fill() {
        const {
          api: DD
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: DD
          } = this.deps, JD = DD.on;
          DD.want(xU, !0), !JD && DD.on && (this.refill = this.midFrame)
        }
        const {
          ids: JD,
          count: FD
        } = FU(DD, this.ids);
        this.ids = JD, FD > 0 && !this.batch(JD, FD) && (this.refill = !0)
      }
      batch(DD, JD) {
        return sU(this.deps.api, DD, JD, ((DD, JD) => {
          null === JD ? this.entries.delete(String(DD)) : this.entries.set(String(DD), JD)
        }))
      }
    }
    var zU = FD(7546);

    function jU(DD) {
      if ("message" !== DD.type || DD.au !== zU.tc.NewClientOptions || DD.payloadKind !== eD.xc.Msgpack) return null;
      const JD = (0, SF.e)(DD.payload);
      if (null === JD || "object" !== typeof JD || Array.isArray(JD)) throw new Error("NewClientOptions whose body isn't an object of options");
      return JD
    }
    var tU = FD(757),
      eU = FD(42159);

    function yU(DD, JD, FD, sD, UD, xD, uD) {
      var pD, zD, jD;
      switch (DD) {
        case hD.re.ToggleMenu: {
          const DD = hD.O[JD];
          kD.d.toggleDialog("inventory", null !== DD && void 0 !== DD ? DD : null);
          break
        }
        case hD.re.EditBoard:
          dD.h.zj("EditBoard", {
            pos: 0 === JD ? null : FD
          });
          break;
        case hD.re.EditCodeBlock:
        case hD.re.ViewCodeBlock:
          dD.h.zj("EditCodeBlock", {
            pos: FD,
            canChangePos: DD === hD.re.EditCodeBlock,
            source: "code_block"
          });
          break;
        case hD.re.EditCustomLobbyBlock:
          dD.h.zj("EditCustomLobbyBlock", {
            pos: FD
          });
          break;
        case hD.re.OpenIronChest:
          dD.h.zj("OpenIronChest", {
            pos: FD
          });
          break;
        case hD.re.EditNameTag:
          dD.h.zj("EditNameTag", null !== (pD = null === (zD = UD.held()) || void 0 === zD || null === (jD = zD.attributes.customAttributes) || void 0 === jD ? void 0 : jD.text) && void 0 !== pD ? pD : "");
          break;
        case hD.re.EditBook: {
          var tD, eD, rD;
          const DD = null === (tD = UD.held()) || void 0 === tD ? void 0 : tD.attributes;
          dD.h.zj("EditBook", {
            pages: (0, tU.Y)(null === DD || void 0 === DD || null === (eD = DD.customAttributes) || void 0 === eD ? void 0 : eD.pages),
            title: null !== (rD = null === DD || void 0 === DD ? void 0 : DD.customDisplayName) && void 0 !== rD ? rD : "Title",
            isPublished: !(null === DD || void 0 === DD || !DD.customDescription)
          });
          break
        }
        case hD.re.CantChangeBlock:
          ! function(DD, JD) {
            const FD = JD.getClientOption("cantChangeError"),
              kD = JD.getClientOption(DD ? "cantBuildError" : "cantBreakError"),
              sD = DD ? FD : kD;
            (JD.getClientOption("canChange") || sD || "You cannot modify this block" !== FD) && dD.h.zj("showBottomMessage", {
              message: kD || FD,
              type: "Error"
            })
          }(1 === JD, xD);
          break;
        case hD.re.MiddleBarStart:
          dD.h.zj("middleScreenBarInitiate", {
            duration: sD,
            kx: 1 === FD[0],
            horizBarRemOffset: JD
          });
          break;
        case hD.re.MiddleBarStop:
          dD.h.zj("middleScreenBarRemove");
          break;
        case hD.re.Hitmarker:
          dD.h.zj("localGunHitmarker", {
            cF: 1 === JD
          });
          break;
        case hD.re.ShotsLeft:
          dD.h.zj("localPlayerNewShotsLeft", sD);
          break;
        case hD.re.AimingOverlay:
          dD.h.zj("aimingOverlay", 3 === (3 & JD) ? "sniper" : "none");
          break;
        case hD.re.BottomMessage:
          dD.h.zj("showBottomMessage", JSON.parse(uD()));
          break;
        case hD.re.Crosshair:
          UD.inaccuracy = (0, fF.d)(sD), (0, eU.b)().crosshairAccuracy(UD.inaccuracy);
          break;
        case hD.re.ChargeStage:
          break;
        case hD.re.EmoteWheelClose:
          dD.h.zj("requestEmoteWheelClose");
          break;
        case hD.re.BlockMined:
          dD.h.zj("localBlockMined");
          break;
        default:
          throw new yD.e(`UiEvent of no kind: what ${DD}`)
      }
    }
    var hU = FD(45397),
      rU = FD(38720),
      GU = FD(2759),
      BU = FD(42215),
      LU = FD(38742),
      SU = FD(7532);
    const fU = 10,
      nU = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      qU = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      IU = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function cU(DD, JD) {
      let FD, kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const UD = () => (FD = (0, GU.p)(FD, JD()), FD);
      return {
        current: UD,
        watch(JD) {
          const FD = () => {
              JD(UD())
            },
            xD = [DD.watch(FD)];
          return null !== kD && xD.push((0, GU.q)((DD => {
            DD.some(kD) && FD()
          }))), null !== sD && xD.push(sD(FD)), () => {
            for (const DD of xD) DD()
          }
        }
      }
    }

    function CU(DD) {
      return DD && {
        name: DD.name,
        amount: DD.amount,
        attributes: DD.attributes
      }
    }
    const ZU = new WeakMap;

    function VU(DD) {
      let JD = ZU.get(DD);
      return void 0 === JD && (JD = (0, LU.creativeItemIds)().map((JD => ({
        name: DD.nameOfId(JD),
        amount: DD.isStackableId(JD) ? 1 : null,
        attributes: (0, hU.b)("Gun" === (0, LU.itemTypeOf)(JD) ? {
          type: "Gun",
          clipSize: (0, LU.clipSizeOf)(JD)
        } : void 0)
      }))), ZU.set(DD, JD)), JD
    }

    function bU(DD, JD, FD, kD) {
      const sD = JD => (DD.flush(kD), JD),
        UD = FD => {
          var kD, sD, UD, xD, dD, uD, pD;
          const zD = DD.slot(FD);
          if (!zD) return null;
          const {
            rootName: jD,
            metaStr: tD
          } = JD.getMetaInfo(zD.name);
          return {
            name: zD.name,
            amount: zD.amount,
            attributes: zD.attributes,
            instance: DD.instance(FD),
            displayName: null !== (kD = zD.attributes.customDisplayName) && void 0 !== kD ? kD : JD.getDisplayName(jD),
            requiresAmmo: "RequiresAmmo" === tD,
            clipSize: null !== (sD = null !== (UD = null === (xD = zD.attributes.customAttributes) || void 0 === xD || null === (dD = xD.gunStats) || void 0 === dD ? void 0 : dD.clipSize) && void 0 !== UD ? UD : null === (uD = JD.getGunStats(jD)) || void 0 === uD ? void 0 : uD.clipSize) && void 0 !== sD ? sD : null === (pD = zD.typeObj) || void 0 === pD ? void 0 : pD.clipSize
          }
        },
        xD = function(DD, JD) {
          let FD = null,
            kD = {
              focus: null,
              recipes: [],
              detail: null
            },
            sD = -1;
          const UD = new Set;
          return {
            read() {
              var UD, xD;
              if (null === FD) return null !== kD.focus && (kD = {
                ...kD,
                focus: null
              }), kD;
              if (kD.focus === FD && sD === DD.changes) return kD;
              if (sD = DD.changes, 0 === DD.length) return kD = {
                focus: FD,
                recipes: [],
                detail: null
              }, kD;
              let dD = 0;
              if (null !== FD.recipe) try {
                dD = JD.getItemId(FD.recipe.name)
              } catch {}
              const uD = DD.craftingView(FD.station, dD, null !== (UD = null === (xD = FD.recipe) || void 0 === xD ? void 0 : xD.Up) && void 0 !== UD ? UD : 0);
              return kD = null === uD ? {
                focus: FD,
                recipes: [],
                detail: null
              } : function(DD, JD, FD) {
                let kD = hD.tb.BYTES;
                const sD = [];
                for (let zD = hD.tb.recipes(DD, 0); zD > 0; zD--) {
                  const FD = hD.mb.flags(DD, kD),
                    UD = {
                      name: JD.nameOfId(hD.mb.item(DD, kD)),
                      Up: hD.mb.recipe(DD, kD),
                      requires: [],
                      produces: hD.mb.produces(DD, kD),
                      haveIngredients: 0 !== (FD & hD.jb.HaveIngredients),
                      listed: 0 !== (FD & hD.jb.Listed)
                    };
                  let xD = hD.mb.requires(DD, kD);
                  for (kD += hD.mb.BYTES; xD > 0; xD--) {
                    const FD = hD.nb.items(DD, kD);
                    UD.requires.push({
                      items: mU(DD, kD + hD.nb.BYTES, FD, JD),
                      amt: hD.nb.amount(DD, kD)
                    }), kD += hD.nb.BYTES + 2 * FD
                  }
                  sD.push(UD)
                }
                const UD = hD.tb.flags(DD, 0);
                if (null === FD.recipe || 0 === (UD & hD.pb.Detail)) return {
                  focus: FD,
                  recipes: sD,
                  detail: null
                };
                const xD = {},
                  dD = {};
                for (let zD = hD.tb.ingredients(DD, 0); zD > 0; zD--) {
                  const FD = hD.hb.item(DD, kD),
                    sD = hD.hb.from(DD, kD),
                    UD = hD.hb.amount(DD, kD);
                  kD += hD.hb.BYTES;
                  const uD = sD === hD.M ? null : mU(DD, kD, sD, JD);
                  if (null !== uD && (kD += 2 * sD), 0 === FD) continue;
                  const pD = JD.nameOfId(FD);
                  xD[pD] = UD, null !== uD && (dD[pD] = uD)
                }
                const {
                  name: uD,
                  Up: pD
                } = FD.recipe;
                return {
                  focus: FD,
                  recipes: sD,
                  detail: {
                    name: uD,
                    Up: pD,
                    craftAllTimes: hD.tb.craftAllTimes(DD, 0),
                    roomForOne: 0 !== (UD & hD.pb.RoomForOne),
                    resultStackable: Boolean(JD.getItemStat(uD, "stackable")),
                    amounts: xD,
                    ingredientsCraftedFrom: dD
                  }
                }
              }(uD, JD, FD), kD
            },
            setFocus(DD) {
              FD = DD;
              for (const JD of [...UD]) JD()
            },
            watchFocus: DD => (UD.add(DD), () => {
              UD.delete(DD)
            })
          }
        }(DD, JD);
      return {
        states: {
          inventory: cU(DD, (() => {
            const FD = DD.length;
            if (0 === FD) return nU;
            const kD = [];
            for (let JD = 0; JD < hD.Gd; JD++) kD.push(CU(DD.slot(JD)));
            const sD = DD.slotIcon,
              UD = kD[DD.selectedSlot];
            0 !== sD && UD && (kD[DD.selectedSlot] = {
              ...UD,
              icon: JD.nameOfId(sD)
            });
            const xD = !0 === JD.getClientOption("creative");
            let dD = [],
              uD = null;
            if (FD > hD.Gd) {
              for (let JD = hD.Gd; JD < FD; JD++) dD.push(CU(DD.slot(JD)));
              uD = {
                type: null,
                pos: [...DD.Ys],
                numSlots: FD - hD.Gd,
                ironChest: null
              }
            } else xD && (dD = VU(JD));
            return {
              player: kD,
              chestOrCreative: dD,
              chest: uD,
              creative: xD,
              selectedSlot: DD.selectedSlot,
              freeSlots: DD.freeSlots()
            }
          }), (0, GU.j)("creative")),
          hotbar: cU(DD, (() => {
            if (0 === DD.length) return qU;
            const JD = [];
            for (let DD = 0; DD < fU; DD++) JD.push(UD(DD));
            return {
              items: JD,
              ammo: DD.amountOf("Ammo"),
              selectedSlot: DD.selectedSlot
            }
          }), (0, GU.f)("DisplayName", "GunStats")),
          crafting: cU(DD, xD.read, null, xD.watchFocus),
          heldItemAim: cU(DD, (() => {
            var kD;
            if (!FD()) return IU;
            const sD = null === (kD = DD.held()) || void 0 === kD ? void 0 : kD.typeObj,
              UD = "Gun" === (null === sD || void 0 === sD ? void 0 : sD.type),
              xD = void 0 !== sD && void 0 !== JD.getItemStat(sD.name, "dashImpulse");
            return {
              gun: UD,
              aimable: UD || !0 === (null === sD || void 0 === sD ? void 0 : sD.showsAimingUi),
              chargeName: "Chargeable" === (null === sD || void 0 === sD ? void 0 : sD.type) ? sD.name : null,
              dashName: xD ? sD.name : null
            }
          }), null, (DD => function(DD, JD) {
            let FD = DD();
            return (0, SU.x)((() => {
              const kD = DD();
              kD !== FD && (FD = kD, JD(kD))
            }))
          }(FD, DD)))
        },
        events: {
          hotbarSlotRequested: (0, GU.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, GU.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, GU.d)("numkeyPressed"),
          inventoryDropRequested: (0, GU.d)("DropInvenItem"),
          chestToggled: (0, GU.d)("chestToggleFromServer"),
          chestRefreshed: (0, GU.d)("chestRefreshedFromServer", iU),
          inventorySynced: (0, GU.d)("syncedInvenFromServer", iU),
          enchantingTableOpened: (0, GU.d)("enchantingTable", (DD => {
            let {
              position: FD,
              az: kD
            } = DD;
            return {
              position: [...FD],
              blockName: JD.getMetaInfo(kD).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(JD) {
            DD.selectSlot(JD), DD.flush(kD)
          },
          removeInventoryItem(JD) {
            let {
              slot: FD,
              amount: kD,
              drop: UD
            } = JD;
            return sD(DD.remove(FD, kD, UD))
          },
          swapInventorySlots(JD) {
            let {
              a: FD,
              b: kD
            } = JD;
            return sD(DD.swap(FD, kD))
          },
          moveInventoryItem(JD) {
            let {
              from: FD,
              to: kD,
              amount: UD
            } = JD;
            return sD(DD.move(FD, kD, UD))
          },
          quickMoveInventoryItem(JD) {
            let {
              slot: FD,
              start: kD,
              end: UD,
              amount: xD
            } = JD;
            return sD(DD.quickMove(FD, kD, UD, xD))
          },
          closeChest() {
            DD.closeChest(), DD.flush(kD), dD.h.zj("chestClosedByPlayer")
          },
          focusCrafting(DD) {
            xD.setFocus(DD)
          },
          craftRecipe(JD) {
            let {
              name: FD,
              Up: kD,
              times: UD
            } = JD;
            return sD(DD.craft(FD, kD, UD))
          },
          salvageItem(JD) {
            let {
              slot: FD,
              name: kD,
              amount: UD
            } = JD;
            return sD(DD.salvage(FD, kD, UD))
          },
          enchantItem(JD) {
            let {
              slot: FD,
              level: kD,
              tablePos: sD
            } = JD;
            DD.enchant(FD, kD, sD)
          }
        },
        queries: {
          enchantingOffer(FD) {
            let {
              slot: kD,
              blockName: sD
            } = FD;
            return function(DD, JD, FD, kD) {
              const sD = DD.slot(FD);
              if (!sD || !JD.getClientOption("canCraft") || !(0, rU.k)(kD) || (0, rU.i)(sD.attributes)) return TU;
              const UD = (0, LU.enchantmentPerksOf)(JD.getItemId(sD.name));
              if (0 === UD.length) return TU;
              const xD = [];
              for (let dD = 0; dD < BU.g; dD++) {
                const {
                  commonProb: DD,
                  uncommonProb: JD,
                  rareProb: FD,
                  epicProb: sD,
                  legendaryProb: UD,
                  level: uD
                } = (0, rU.e)(kD, dD);
                xD.push({
                  level: uD,
                  odds: [DD, JD, FD, sD, UD].map((DD => 100 * DD))
                })
              }
              return {
                perks: [...UD],
                options: xD
              }
            }(DD, JD, kD, sD)
          }
        }
      }
    }
    const TU = Object.freeze({
      perks: [],
      options: []
    });

    function iU() {
      return null
    }

    function mU(DD, JD, FD, kD) {
      const sD = [];
      for (let UD = 0; UD < FD; UD++) {
        const FD = DD.getUint16(JD + 2 * UD, !0);
        0 !== FD && sD.push(kD.nameOfId(FD))
      }
      return sD
    }
    class KU {
      constructor(DD) {
        this.api = DD, this.positions = new Map, this.targeted = {
          iN: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Ie: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(DD) {
        let JD = this.positions.get(DD);
        return JD || (this.api.checkValid(DD) || this.api.isLocal(DD) ? (JD = [NaN, NaN, NaN], this.api.readPosition(DD, JD), this.positions.set(DD, JD), JD) : null)
      }
      yN() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [JD, FD] of this.positions) this.api.readPosition(JD, FD) || this.api.checkValid(JD) || this.api.isLocal(JD) || this.positions.delete(JD);
        const DD = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (hD.y.playerFlags(DD, 0) & hD.Sd.Breaking) && hD.y.breakingProgress(DD, 0) >= 0, this.isBreaking)
          for (let JD = 0; JD < 3; JD++) this.breaking[JD] = hD.y.breakingPos(DD, 0, JD)
      }
      refreshTarget() {
        const DD = this.api.apiView,
          JD = hD.y.targetBlockId(DD, 0);
        if (this.hasTarget = JD !== hD.sd, this.hasTarget) {
          const FD = this.targeted;
          FD.iN = JD;
          for (let JD = 0; JD < 3; JD++) FD.position[JD] = hD.y.targetBlock(DD, 0, JD), FD.normal[JD] = hD.y.targetNormal(DD, 0, JD), FD.Ie[JD] = hD.y.targetAdjacent(DD, 0, JD)
        }
      }
      despawned(DD) {
        const JD = this.positions.get(DD);
        JD && !this.api.isLocal(DD) && (JD.fill(NaN), this.positions.delete(DD))
      }
    }
    var EU = FD(43868),
      YU = FD(43852),
      MU = FD(41718),
      NU = FD(38095);
    const aU = 1,
      RU = 2;
    class HU {
      constructor() {
        this.game = new NU.e, this.client = new NU.e, this.held = 0, this.movesFly = null
      }
      setGame(DD) {
        if (null === DD || "object" !== typeof DD) return !1;
        const {
          key: JD,
          value: FD
        } = DD;
        return "string" === typeof JD && (this.game.setBooleanType(JD, Boolean(FD)), !0)
      }
      setClient(DD, JD) {
        this.client.setBooleanType(DD, JD)
      }
      clearGame() {
        this.game = new NU.e, this.movesFly = null
      }
      setMovesFly(DD) {
        this.movesFly = DD
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? aU : 0) | (this.client._getTotalBooleanVal() ? RU : 0)
      }
      write(DD) {
        const JD = this.perms(),
          {
            movesFly: FD
          } = this;
        if (JD === this.held && null === FD) return !0;
        let kD = hD.ac.Keep;
        return null !== FD && (kD = FD ? hD.ac.On : hD.ac.Off), !(!DD || !(0, hD.Pe)(DD, 0, kD, JD, FD ? 1 : 0)) && (this.held = JD, this.movesFly = null, !0)
      }
    }
    var oU = FD(44033);
    class gU {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = DD, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: uD.e,
          get y() {
            return JD()
          }
        }
      }
      get hasView() {
        const DD = this.api.apiView,
          JD = hD.y.viewProj;
        return 0 !== JD(DD, 0, 3) || 0 !== JD(DD, 0, 7) || 0 !== JD(DD, 0, 11) || 0 !== JD(DD, 0, 15)
      }
      get cameraPosition() {
        const DD = this.api.apiView,
          {
            eye: JD
          } = this;
        for (let FD = 0; FD < 3; FD++) JD[FD] = hD.y.eye(DD, 0, FD);
        return JD
      }
      get cameraDirection() {
        const DD = this.api.apiView,
          JD = hD.y.viewProj,
          FD = JD(DD, 0, 3),
          kD = JD(DD, 0, 7),
          sD = JD(DD, 0, 11),
          UD = Math.hypot(FD, kD, sD),
          {
            forward: xD
          } = this;
        return UD > 0 && (xD[0] = FD / UD, xD[1] = kD / UD, xD[2] = sD / UD), xD
      }
      get cameraHeading() {
        return hD.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return hD.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return hD.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return hD.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(DD) {
        return this.screenPos(DD, !0)
      }
      screenPos(DD, JD) {
        this.clip(DD, JD);
        const {
          clipX: FD,
          clipY: kD,
          clipW: sD
        } = this;
        if (sD > 0) {
          const DD = FD / sD * 50,
            JD = -kD / sD * 50;
          return Math.abs(DD) <= this.screenBandPct.x && Math.abs(JD) <= this.screenBandPct.y ? {
            x: 50 + DD,
            y: 50 + JD
          } : this.clampToBand(DD, JD)
        }
        const UD = this.cameraPosition,
          xD = Math.hypot(DD[0] - UD[0], DD[1] - UD[1], DD[2] - UD[2]),
          dD = this.api.apiView,
          uD = hD.y.viewProj,
          pD = xD > 0 ? FD / xD : 0,
          zD = xD > 0 ? -kD / xD : 0,
          jD = Math.hypot(uD(dD, 0, 1), uD(dD, 0, 5), uD(dD, 0, 9)),
          tD = pD / Math.hypot(uD(dD, 0, 0), uD(dD, 0, 4), uD(dD, 0, 8)),
          eD = zD / jD,
          yD = !(Math.abs(tD) >= .001 || Math.abs(eD) >= .001);
        return this.clampToBand(pD, yD ? -(jD || 1) : zD)
      }
      projectDirectionToScreenPos(DD) {
        if (!this.hasView) return;
        const JD = this.cameraPosition,
          FD = this.along;
        for (let kD = 0; kD < 3; kD++) FD[kD] = JD[kD] + 10 * DD[kD];
        return this.screenPos(FD, !1)
      }
      projectWorldPosToViewport(DD) {
        this.clip(DD, !0);
        const {
          clipX: JD,
          clipY: FD,
          clipW: kD
        } = this;
        return kD > 0 ? {
          x: 50 + JD / kD * 50,
          y: 50 - FD / kD * 50
        } : null
      }
      clip(DD, JD) {
        JD && (0, oU.b)();
        const FD = this.api.apiView,
          kD = DD[0] - hD.y.origin(FD, 0, 0),
          sD = DD[1] - hD.y.origin(FD, 0, 1),
          UD = DD[2] - hD.y.origin(FD, 0, 2),
          xD = hD.y.viewProj;
        this.clipX = xD(FD, 0, 0) * kD + xD(FD, 0, 4) * sD + xD(FD, 0, 8) * UD + xD(FD, 0, 12), this.clipY = xD(FD, 0, 1) * kD + xD(FD, 0, 5) * sD + xD(FD, 0, 9) * UD + xD(FD, 0, 13), this.clipW = xD(FD, 0, 3) * kD + xD(FD, 0, 7) * sD + xD(FD, 0, 11) * UD + xD(FD, 0, 15)
      }
      clampToBand(DD, JD) {
        return (0, uD.i)(DD, JD, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var vU = FD(7559);
    const PU = new TextEncoder,
      lU = new Uint8Array(hD.W * hD.S);
    class OU {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(DD) {
        this.buttons = DD, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(DD) {
        if (this.held) return;
        const JD = new Uint8Array(hD.W),
          FD = new Uint8Array(hD.W);
        let kD = 0,
          sD = 0;
        for (const {
            id: UD,
            keycode: xD
          }
          of this.buttons) {
          if (kD === hD.W) break;
          const {
            read: DD,
            written: dD
          } = PU.encodeInto(UD, lU.subarray(sD, sD + hD.S));
          if (DD < UD.length) continue;
          const uD = vU.j[xD];
          JD[kD] = "number" === typeof uD ? uD : 0, FD[kD] = dD, kD++, sD += dD
        }
        this.held = (0, hD.ze)(DD, 0, kD, JD, FD, lU.subarray(0, sD))
      }
    }

    function QU(DD, JD, FD) {
      const kD = PU.encode(JD);
      return kD.length <= hD.S && function(DD, JD, FD, kD) {
        return (0, ds.c)(), (0, hD.Hf)(DD, JD, FD, kD)
      }(DD, 0, FD ? 1 : 0, kD)
    }
    const XU = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      wU = new TextDecoder,
      WU = new TextEncoder,
      AU = new Uint8Array(0),
      Dx = [0, 0, 0],
      Jx = {
        off: hD.Vd.Off,
        key: hD.Vd.Key,
        touch: hD.Vd.Touch
      };
    class Fx {
      constructor(DD) {
        var JD;
        this.options = DD, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new OU, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ZD.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new HU, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Bj = DD => {
          if ((0, yD.g)(DD)) throw DD;
          this.onError(DD)
        }, this.api = DD.api, this.tables = DD.tables, this.onError = null !== (JD = DD.onError) && void 0 !== JD ? JD : DD => {
          console.error("Error in client game callback", DD)
        }, this.renderFrame = new gU(this.api, DD.screenBandY), this.live = new KU(this.api), this.chunks = new vF(this.api.memory, (() => this.api.apiView)), this.items = new Es({
          api: this.api,
          tables: DD.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: DD.beforeOp
        });
        const FD = () => this.stopped() ? null : this.cmd,
          kD = () => this.sessionLive;
        this.entityInfoWatch = new uU({
          cmd: FD,
          onError: this.onError
        }), this.entityInfo = new pU({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: kD
        }), this.particles = new Ws({
          cmd: FD,
          isSessionLive: kD,
          onError: this.onError
        }), this.clientApi = new cs({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: DD.tables,
          cmd: FD,
          sendCmd: () => this.sendCmd(),
          isSessionLive: kD,
          beforeWrite: () => {
            var JD;
            if (this.stopped()) return !1;
            const FD = this.generation;
            return !1 !== (null === (JD = DD.beforeWrite) || void 0 === JD ? void 0 : JD.call(DD)) && FD === this.generation
          },
          playerDbId: () => {
            const DD = this.session;
            if (null === DD) throw new Error("No game session has started, so the local player has no DB id");
            return DD.playerDbId
          },
          playSound: DD.playSound,
          preloadSounds: DD.preloadSounds,
          hasPackModel: DD.hasPackModel,
          connectionSuspended: DD.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new ZF({
          api: this.api,
          reportError: JD => {
            var FD;
            this.Bj(JD), null === (FD = DD.reportCameraFault) || void 0 === FD || FD.call(DD, JD)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: DD.cameraScreen,
          showFacing: DD.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= bU(this.items, this.tables, (() => this.localPlayerAlive()), this.Bj), this.itemSources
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
      clickCodeBlock(DD) {
        const JD = this.sessionLive ? this.sendCmd() : null;
        return null !== JD && (FD = JD, kD = 0, sD = DD[0], UD = DD[1], xD = DD[2], (0, ds.c)(), (0, hD.Ie)(FD, kD, sD, UD, xD));
        var FD, kD, sD, UD, xD
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(DD) {
        const JD = this.liveCmd();
        return null === JD ? (this.pendingZoom = DD, !1) : (this.pendingZoom = null, (0, hD.rg)(JD, 0, DD, 1))
      }
      iK(DD) {
        const JD = this.stopped() ? null : this.cmd;
        return null !== JD && (0, hD.mg)(JD, 0, DD ? 1 : 0)
      }
      respawn() {
        const DD = this.sessionLive ? this.sendCmd() : null;
        return null !== DD && (JD = DD, FD = 0, (0, ds.c)(), (0, hD.Qf)(JD, FD));
        var JD, FD
      }
      bindCustomButtonKeys(DD) {
        this.customButtons.set(DD)
      }
      pressCustomButton(DD, JD) {
        const FD = this.sessionLive ? this.sendCmd() : null;
        return null !== FD && QU(FD, DD, JD)
      }
      padMove(DD, JD, FD, kD, sD, UD) {
        const xD = this.liveCmd();
        return null !== xD && (0, hD.sf)(xD, 0, DD, JD, FD, kD, sD, UD)
      }
      thirdPersonFor(DD) {
        const JD = this.liveCmd();
        return null !== JD && (0, hD.wg)(JD, 0, null !== DD && void 0 !== DD ? DD : 1 / 0)
      }
      send(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== kD && us(kD, FD ? eD.pd : 0, DD, (0, SF.f)(JD))
      }
      socketAttached(DD) {
        this.openSocket = DD, this.socketLeftSinceAttach = !1
      }
      socketDetached(DD) {
        this.openSocket === DD && (this.openSocket = 0)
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
      attach(DD) {
        const JD = () => DD.isStopped;
        this.stopped = JD, this.cmd = DD.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const FD = this.api.apiView;
        this.overflowGen = hD.y.eventOverflowGen(FD, 0), this.resyncOwed = 0 !== hD.y.eventOverflowMask(FD, 0), DD.setGameHost(this), DD.setEventWalker((DD => {
          this.api.walk(DD, this, JD)
        }))
      }
      watchPromptPick(DD) {
        this.promptWatch = DD, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : kx(hD.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? hD.Fc.None : hD.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : hD.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === DD || DD >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, DD, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(DD) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(DD)
      }
      netEvent(DD) {
        "connection" === DD.type ? DD.phase === eD.F.Activated && DD.conn !== this.activeConn && DD.conn > this.closedThrough ? (this.endSession(), this.activeConn = DD.conn, this.endGameGrants(), this.dropGameCamera()) : DD.phase !== eD.F.Left && DD.phase !== eD.F.Closed || DD.conn !== this.activeConn ? DD.phase === eD.F.Resumed && 0 !== this.activeConn && DD.conn > this.closedThrough && (this.activeConn = DD.conn) : this.closeGame() : DD.conn === this.activeConn && 0 !== DD.conn && (DD.au === YU.t ? this.gunHit(DD.payload) : DD.au === zU.tc.EditItemCraftingRecipes || DD.au === YU.V ? this.items.touch() : (this.serverOptions(DD), this.gameMessage(DD)));
        const JD = this.options.onNetEvent;
        JD && this.guard((() => {
          JD(DD)
        }))
      }
      serverOptions(DD) {
        const JD = this.options.serverOptions,
          FD = JD ? this.decoded(jU, DD) : null;
        if (JD && FD) {
          this.guard((() => {
            JD.applyNewClientOptions(FD)
          }));
          const DD = FD.holdThirdPerson;
          void 0 !== DD && (this.thirdPersonWanted = DD, this.writeOwedThirdPerson())
        }
      }
      gameMessage(DD) {
        let JD = null;
        try {
          JD = function(DD) {
            if ("message" !== DD.type || DD.au !== zU.tc.GameCodeMessage || DD.payloadKind !== eD.xc.Msgpack) return null;
            const JD = (0, SF.e)(DD.payload);
            if (null === JD || "object" !== typeof JD || "string" !== typeof JD.messageType) throw new Error("GameCodeMessage without a messageType");
            return JD
          }(DD)
        } catch (FD) {
          this.sessionLive && this.onError(FD)
        }
        if (JD) {
          const {
            messageType: DD,
            data: FD
          } = JD;
          if ((0, bD.f)(DD)) return void this.guard((() => {
            (0, bD.d)(DD, FD)
          }));
          "freeCamPerms" === DD && this.freeCam.setGame(FD) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (JD => {
            JD.onReceivedMessageFromServer(DD, FD)
          }))
        }
      }
      decoded(DD, JD) {
        try {
          return DD(JD)
        } catch (FD) {
          return this.onError(FD), null
        }
      }
      setClientFreeCameraGrant(DD, JD) {
        this.freeCam.setClient(DD, JD), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(DD) {
        this.freeCam.setMovesFly(DD), this.writeFreeCam()
      }
      setBlockHighlight(DD) {
        this.highlight = DD, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const DD = this.thirdPersonWanted;
        DD !== this.thirdPersonHeld && this.thirdPersonFor(DD ? void 0 : 0) && (this.thirdPersonHeld = DD)
      }
      writeOwedHighlight() {
        const DD = this.liveCmd();
        if (null === DD || !this.highlightOwed) return;
        const JD = this.highlight;
        this.highlightOwed = null === JD ? !(0, hD.bf)(DD, 0, Dx, Dx, 0) : !(0, hD.bf)(DD, 0, JD.pos, JD.normal, 1)
      }
      localPlayerBound(DD) {
        var JD, FD;
        if (0 === this.activeConn || this.sessionLive && DD === this.boundId) return;
        const kD = this.sessionLive;
        let sD, xD, dD, uD;
        this.endSession(), kD && this.restartGameCamera();
        try {
          var pD;
          this.session = null;
          const DD = this.options.sessionInfo(this.activeConn);
          if (this.session = DD, !DD) return;
          sD = DD.gameNameWithVariation, xD = null !== (pD = (0, UD.Zb)(sD)) && void 0 !== pD ? pD : void 0, dD = (0, VD.q)(DD.lobbyName), uD = (0, VD.F)(DD.lobbyName)
        } catch (LD) {
          return void this.onError(LD)
        }
        const zD = {
          localPlayerId: String(DD)
        };
        let jD = {},
          tD = [];
        try {
          var eD, yD;
          jD = null !== (eD = null === (yD = this.options.gameFactory((0, UD.cc)(sD))) || void 0 === yD ? void 0 : yD(uD, dD, xD, zD)) && void 0 !== eD ? eD : {}
        } catch (LD) {
          this.Bj(LD)
        }
        try {
          var hD, rD;
          tD = function(DD, JD) {
            return Object.values({
              ...DD,
              ...JD
            }).filter((DD => null !== DD))
          }(null === (hD = (rD = this.options).defaultPlugins) || void 0 === hD ? void 0 : hD.call(rD, uD, dD, xD, zD), jD.plugins)
        } catch (LD) {
          this.Bj(LD)
        }
        const GD = [jD, ...tD];
        this.owners = GD, this.tickers = GD.filter((DD => void 0 !== DD.Yj)), this.renderers = GD.filter((DD => void 0 !== DD.onAfterRender)), this.receivers = GD.filter((DD => void 0 !== DD.onReceivedMessageFromServer)), this.writeAltVeto(GD), this.writeHooks(GD), this.writePublicLobby(uD), this.writeLocalDbId(null !== (JD = null === (FD = this.session) || void 0 === FD ? void 0 : FD.playerDbId) && void 0 !== JD ? JD : null), this.boundId = DD, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(GD, (DD => {
          var JD;
          null === (JD = DD.onCreate) || void 0 === JD || JD.call(DD, this.clientApi)
        }));
        const BD = this.generation;
        setTimeout((() => {
          BD === this.generation && !0 === this.tables.getClientOption("creative") && VU(this.tables)
        }), 0)
      }
      chunkSlot(DD, JD, FD, kD, sD, UD) {
        this.chunks.apply(DD, JD, FD, kD, sD, UD)
      }
      entityAdded(DD) {
        var JD;
        this.entityInfo.stale(DD), null === (JD = this.options.replayEntities) || void 0 === JD || JD.entityAdded(DD)
      }
      entityInfoChanged(DD) {
        var JD;
        this.entityInfo.stale(DD), null === (JD = this.options.replayEntities) || void 0 === JD || JD.entityInfoChanged(DD)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const DD = performance.now();
          this.round(this.tickers, sx), (0, SU.e)(performance.now() - DD)
        }
      }
      afterWalk(DD) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const JD = this.options.replayEntities;
        JD && this.guard((() => {
          this.entityInfoWatch.want(dU, JD.wantsWatch), JD.flush(this.entityInfoWatch.on)
        }));
        const FD = this.api.apiView,
          kD = hD.y.frameMs(FD, 0);
        MU.n.frame(kD, hD.y.heading(FD, 0), hD.y.pitch(FD, 0), MU.h[DD]);
        const sD = (0, SU.k)(DD, kD);
        if (null !== sD) {
          const DD = this.renderFrame;
          this.guard((() => {
            (0, eU.b)().turnDamageIndicators(DD.cameraHeading), (0, eU.b)().turnSoundCues(DD.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(sD)
          })), this.round(this.renderers, (JD => {
            JD.onAfterRender(sD, DD)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== sD)
        } catch (xD) {
          this.Bj(xD)
        }
        this.showZoom(), this.items.flush(this.Bj), this.writePromptWatch(), this.writeCustomButtons();
        const UD = this.ticks;
        this.ticks = 0, (0, SU.j)(UD, DD, sD, this.Bj)
      }
      entityRemoved(DD) {
        this.live.despawned(DD), this.entityInfo.removed(DD)
      }
      ackEventOverflow() {
        const DD = this.api.apiView,
          JD = hD.y.eventOverflowGen(DD, 0),
          FD = JD - this.overflowGen >>> 0;
        if (0 === FD && !this.resyncOwed) return;
        this.overflowGen = JD;
        const kD = hD.y.eventOverflowMask(DD, 0),
          sD = this.cmd;
        0 === kD || null === sD || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, hD.Me)(sD, 0, kD);
        const UD = this.options.onEventOverflow;
        0 !== FD && UD && this.guard((() => {
          UD(kD, FD)
        }))
      }
      gameCall(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        if (DD === hD.rc.Director) try {
          return this.scriptedCamera.call(JD, FD, kD, sD, UD, xD)
        } catch (pD) {
          return this.Bj(pD), hD.vb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return DD === hD.rc.AltVeto ? hD.j.Allow : 0;
        try {
          return this.callGames(DD, JD, FD, kD, sD, UD, xD, dD)
        } catch (pD) {
          throw (0, yD.g)(pD) && (this.fault = pD), pD
        }
      }
      takeFault() {
        const DD = this.fault;
        return this.fault = void 0, DD
      }
      callGames(DD, JD, FD, kD, sD, UD, xD, dD) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: uD
        } = this.options, pD = String(this.boundId);
        switch (DD) {
          case hD.rc.AltVeto:
          case hD.rc.AltAction: {
            const dD = 0 !== xD,
              [zD, jD, tD] = dD ? [JD, FD, kD] : [void 0, void 0, void 0],
              eD = dD ? uD.nameOfId(sD) : "Air",
              yD = kx(UD);
            if (DD === hD.rc.AltAction) return this.first((DD => {
              var JD;
              return null === (JD = DD.onPlayerAltAction) || void 0 === JD ? void 0 : JD.call(DD, pD, zD, jD, tD, eD, yD)
            })), 0;
            const rD = this.first((DD => {
              var JD;
              return null === (JD = DD.onPlayerAttemptAltAction) || void 0 === JD ? void 0 : JD.call(DD, pD, zD, jD, tD, eD, yD)
            }));
            return "preventAction" === rD ? hD.j.Prevent : "preventPlacement" === rD ? hD.j.PreventPlacement : hD.j.Allow
          }
          case hD.rc.Click: {
            const DD = dD,
              zD = 0 !== (DD & hD.fb.Alt),
              jD = 0 !== (DD & hD.fb.HasPos),
              tD = jD ? uD.nameOfId(sD) : "Air",
              [eD, yD, rD] = jD ? [JD, FD, kD] : [null, null, null],
              GD = kx(UD),
              BD = 0 !== (DD & hD.fb.Up),
              LD = kx(xD);
            if (0 === (DD & hD.fb.AttackOnly) && this.first((DD => {
                var JD, FD;
                return BD ? null === (JD = DD.onPlayerClickUp) || void 0 === JD ? void 0 : JD.call(DD, pD, zD, eD, yD, rD, tD, GD) : null === (FD = DD.onPlayerClick) || void 0 === FD ? void 0 : FD.call(DD, pD, zD, eD, yD, rD, tD, GD)
              })), !BD && !zD && null !== LD) {
              const DD = this.clientApi.getPositionView(LD),
                JD = DD ? [DD[0], DD[1], DD[2]] : [0, 0, 0];
              this.first((DD => {
                var FD;
                return null === (FD = DD.onPlayerAttackEntity) || void 0 === FD ? void 0 : FD.call(DD, pD, LD, JD)
              }))
            }
            return 0
          }
          case hD.rc.ChangeBlock: {
            const DD = uD.nameOfId(sD),
              xD = uD.nameOfId(UD);
            return this.first((sD => {
              var UD;
              return null === (UD = sD.onPlayerChangeBlock) || void 0 === UD ? void 0 : UD.call(sD, pD, JD, FD, kD, DD, xD)
            })), 0
          }
          case hD.rc.DropItem: {
            const DD = uD.nameOfId(JD);
            return this.first((JD => {
              var sD;
              return null === (sD = JD.onPlayerDropItem) || void 0 === sD ? void 0 : sD.call(JD, pD, DD, FD, kD)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${DD}`)), 0
        }
      }
      changeBlockFail(DD, JD, FD, kD, sD, UD, xD) {
        const dD = sD === hD.ld ? null : wU.decode(this.api.eventBytes(UD, Math.min(sD, xD)));
        this.failures.push({
          DD: [DD, JD, FD],
          JD: kD,
          kD: dD
        })
      }
      changeBlockFailEnd() {
        const DD = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (JD => {
          var FD;
          null === (FD = JD.onChangeBlockFail) || void 0 === FD || FD.call(JD, DD)
        })), this.zj("blockChangeRefused", null), this.zj("EditBoard", {
          pos: null
        }), this.zj("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(DD, JD, FD, kD, sD, UD) {
        DD === hD.Mc.ChestOpened ? this.items.chestOpened(FD, kD, sD) : DD !== hD.Mc.Synced && DD !== hD.Mc.ChestClosed && DD !== hD.Mc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(DD, JD, FD, kD) {
            switch (DD) {
              case hD.Mc.Synced:
                dD.h.zj("syncedInvenFromServer");
                break;
              case hD.Mc.ChestOpened:
              case hD.Mc.ChestClosed:
                dD.h.zj("chestToggleFromServer", DD === hD.Mc.ChestOpened, !0);
                break;
              case hD.Mc.ChestRefreshed:
                dD.h.zj("chestRefreshedFromServer");
                break;
              case hD.Mc.EnchantingTable:
                dD.h.zj("enchantingTable", {
                  az: kD,
                  position: FD
                });
                break;
              case hD.Mc.HotbarRequest:
                dD.h.zj("setSelectedInventorySlotI", JD, !0);
                break;
              case hD.Mc.Scrolled:
                dD.h.zj("ScrollInventorySlot", JD);
                break;
              case hD.Mc.NumberKey:
                dD.h.zj("numkeyPressed", JD + 1);
                break;
              case hD.Mc.DropRequested:
                dD.h.zj("DropInvenItem", 0 !== JD);
                break;
              default:
                throw new yD.e(`InventoryEvent of no kind: what ${DD}`)
            }
          }(DD, JD, [FD, kD, sD], UD)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(DD, JD, FD, kD) {
        this.zj("shotPlayer", {
          playerId: String(DD),
          damage: JD,
          wasCrit: 0 !== kD,
          distance: FD
        })
      }
      localHurt(DD, JD, FD) {
        if (0 === (FD & eD.Wb.Watched)) this.zj("closeShopOnDamaged", null);
        else if (!(0, iD.h)()) return;
        this.guard((() => {
          dD.h.zj("damagedByOtherPlayer", {
            UD: null,
            direction: Number.isNaN(JD) ? null : JD,
            Ls: DD
          })
        }))
      }
      attackHit(DD, JD, FD, kD, sD) {
        this.guard((() => {
          dD.h.zj("yourAttackHit", {
            cF: kD,
            screenPos: this.renderFrame.projectDirectionToScreenPos([DD, JD, FD]),
            hitSelf: sD
          })
        }))
      }
      physicsType(DD) {
        this.localPhysicsType = DD, this.zj("PlayerPhysicsTypeUpdate", DD)
      }
      vehicleEffect(DD, JD, FD, kD, sD) {
        this.guard((() => {
          DD === eD.Cd.UPDATE ? (0, mD.g)(JD, {
            icon: FD,
            level: kD,
            displayName: null,
            durationMs: sD
          }) : TD.e.remove(JD)
        }))
      }
      zoomChanged(DD) {
        this.zoom = DD, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.zj("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.zj("showBottomMessage", XU)
      }
      showZoom() {
        const DD = this.scriptedCamera.holdsView();
        !this.zoomUnshown || DD && this.zoomHeld || (this.zoomUnshown = !1, this.zj("cameraZoomSet", this.zoom)), this.zoomHeld = DD
      }
      gunHit(DD) {
        this.guard((() => {
          const {
            UD: JD,
            xD: FD
          } = (0, EU.c)(YU.t, DD);
          dD.h.zj("damagedByOtherPlayer", {
            UD: JD,
            direction: FD
          })
        }))
      }
      uiEvent(DD, JD, FD, kD, sD, UD, xD, dD) {
        this.guard((() => {
          yU(DD, JD, [FD, kD, sD], UD, this.items, this.options.tables, (() => wU.decode(this.api.eventBytes(xD, dD))))
        }))
      }
      writeAltVeto(DD) {
        const JD = this.cmd;
        if (!JD) return;
        let FD;
        try {
          FD = function(DD, JD) {
            const FD = new Set;
            let kD = !1;
            for (const sD of DD)
              if (sD.onPlayerAttemptAltAction) {
                if (kD = !0, !sD.altVetoBlocks) return {
                  mode: hD.ue.All,
                  roots: []
                };
                for (const DD of sD.altVetoBlocks) FD.add(JD.getMetaInfo(DD).rootId)
              } return kD ? FD.size > hD.bd ? {
              mode: hD.ue.All,
              roots: []
            } : {
              mode: hD.ue.Filter,
              roots: [...FD]
            } : {
              mode: hD.ue.Off,
              roots: []
            }
          }(DD, this.options.tables)
        } catch (sD) {
          this.onError(sD), FD = {
            mode: hD.ue.All,
            roots: []
          }
        }
        if (FD.mode === hD.ue.Off && !this.vetoSet) return;
        const kD = new Uint8Array(new Uint32Array(FD.roots).buffer);
        (0, hD.Wf)(JD, 0, FD.mode, FD.roots.length, kD) ? this.vetoSet = FD.mode !== hD.ue.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(DD) {
        const JD = this.cmd;
        if (!JD) return;
        const FD = function(DD) {
          let JD = 0;
          for (const FD of DD) FD.onPlayerAltAction && (JD |= 1 << hD.rc.AltAction), (FD.onPlayerClick || FD.onPlayerClickUp || FD.onPlayerAttackEntity) && (JD |= 1 << hD.rc.Click), FD.onPlayerChangeBlock && (JD |= 1 << hD.rc.ChangeBlock), FD.onPlayerDropItem && (JD |= 1 << hD.rc.DropItem);
          return JD
        }(DD);
        (0 !== FD || this.hooksSet) && ((0, hD.gg)(JD, 0, FD) ? this.hooksSet = 0 !== FD : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const DD = this.cmd;
        DD && !this.stopped() && this.customButtons.write(DD)
      }
      writePromptWatch() {
        const DD = this.cmd,
          JD = this.promptWatch;
        JD !== this.promptWatchSent && DD && !this.stopped() && (0, hD.Ag)(DD, 0, Jx[JD]) && (this.promptWatchSent = JD)
      }
      writePublicLobby(DD) {
        const JD = this.cmd;
        JD && DD !== this.writtenPublicLobby && ((0, hD.og)(JD, 0, DD ? 1 : 0) ? this.writtenPublicLobby = DD : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(DD) {
        const JD = this.cmd;
        JD && ((0, hD.ig)(JD, 0, null === DD ? 0 : 1, null === DD ? AU : WU.encode(DD)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(DD) {
        const JD = this.generation;
        for (const kD of this.owners) {
          if (JD !== this.generation) break;
          try {
            const JD = DD(kD);
            if (void 0 !== JD) return JD
          } catch (FD) {
            this.Bj(FD)
          }
        }
      }
      zj(DD, JD) {
        this.guard((() => {
          dD.h.zj(DD, JD)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (DD) {
          this.Bj(DD)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (DD) {
          this.Bj(DD)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ZD.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const DD = this.owners;
        let JD;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (kD) {
          JD = kD
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (kD) {
          JD ??= kD
        }
        this.round(DD, Ux, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (kD) {
          JD ??= kD
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (kD) {
          JD ??= kD
        }
        const FD = this.options.onSessionEnd;
        if (FD) try {
          FD()
        } catch (kD) {
          this.onError(kD)
        }
        void 0 !== JD && this.Bj(JD)
      }
      round(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = this.generation;
        for (const UD of DD) {
          if (kD !== this.generation) break;
          try {
            JD(UD)
          } catch (sD) {
            FD ? this.onError(sD) : this.Bj(sD)
          }
        }
      }
      guard(DD) {
        try {
          DD()
        } catch (JD) {
          this.Bj(JD)
        }
      }
    }

    function kx(DD) {
      return DD === hD.md ? null : String(DD)
    }

    function sx(DD) {
      DD.Yj(eD.vd)
    }

    function Ux(DD) {
      var JD;
      null === (JD = DD.onClose) || void 0 === JD || JD.call(DD)
    }

    function xx(DD, JD) {
      DD.watch((() => {
        const FD = function(DD) {
          const JD = [],
            FD = Math.min(fU, DD.length);
          for (let sD = 0; sD < FD; sD++) {
            var kD;
            const FD = null === (kD = DD.slot(sD)) || void 0 === kD ? void 0 : kD.typeObj,
              UD = FD ? (0, LU.gunTypeOf)(FD.id) : void 0;
            void 0 !== UD && JD.push(yk[UD])
          }
          return JD
        }(DD);
        FD.length > 0 && (JD.preload(FD.flatMap((DD => Nk(DD)))), JD.preload(Nk(hk)))
      }))
    }
    const dx = "lavaEnter",
      ux = "lavaExit",
      px = "lavaPop",
      zx = [dx, ux, px];
    const jx = [...zx, ...Vk];
    var tx = FD(38040),
      ex = FD(7616),
      yx = FD(12619),
      hx = FD(38062);

    function rx(DD) {
      const JD = (0, tx.countDecodesAs)(new ex.Howl({
          src: [...(0, yx.z)(DD).src],
          pool: 15,
          preload: !1
        }), "sound"),
        FD = JD.load.bind(JD);
      return JD.load = () => (JD._preload = !0, (0, hx.g)(DD), FD()), JD
    }

    function Gx(DD, JD, FD) {
      const kD = DD.listener;
      if (kD.positionX) Bx(kD.positionX, JD, FD, 0), Bx(kD.positionY, JD, FD, 1), Bx(kD.positionZ, JD, FD, 2), Bx(kD.forwardX, JD, FD, 3), Bx(kD.forwardY, JD, FD, 4), Bx(kD.forwardZ, JD, FD, 5), Bx(kD.upX, JD, FD, 6), Bx(kD.upY, JD, FD, 7), Bx(kD.upZ, JD, FD, 8);
      else {
        let DD = !1;
        for (let kD = 0; kD < 9; kD++) DD ||= JD[kD] !== FD[kD];
        DD && (kD.setPosition(JD[0], JD[1], JD[2]), kD.setOrientation(JD[3], JD[4], JD[5], JD[6], JD[7], JD[8]), FD.set(JD))
      }
    }

    function Bx(DD, JD, FD, kD) {
      JD[kD] !== FD[kD] && (DD.value = JD[kD], FD[kD] = JD[kD])
    }
    class Lx {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(DD) {
        this.pose.set(DD);
        const JD = ex.Howler.ctx;
        return !!JD && (JD !== this.watchedCtx && (this.watchedCtx = JD, this.written.fill(Number.NaN), JD.addEventListener("statechange", (() => {
          "running" === JD.state && Gx(JD, this.pose, this.written)
        }))), "running" === JD.state && Gx(JD, DD, this.written), !0)
      }
      muffle(DD) {
        (0, pk.h)(DD)
      }
      muffleSound(DD, JD, FD) {
        (0, uk.d)(DD, JD, FD)
      }
    }
    var Sx = FD(41976);
    class fx {
      constructor(DD) {
        this.screen = DD, this.hidesHud = !1
      }
      show(DD, JD) {
        this.screen.setFade(DD.colour, DD.alpha), this.screen.setLetterbox(!0 === JD.letterbox, DD.alpha < 1), this.setHudHidden(!0 === JD.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(DD) {
        this.hidesHud !== DD && (this.hidesHud = DD, XF.e.set({
          isUiHiddenByCamera: DD
        }))
      }
    }
    let nx = null,
      qx = null;

    function Ix() {
      return null === nx && (nx = document.createElement("div"), nx.className = "WasmCameraLayer", nx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(nx)), nx
    }

    function cx() {
      return qx ??= new fx(new Sx.e(Ix)), qx
    }

    function Cx() {
      var DD;
      null === (DD = qx) || void 0 === DD || DD.clear(), Zx(null)
    }

    function Zx(DD) {
      XF.e.get("scriptedCameraFacing") !== DD && XF.e.set({
        scriptedCameraFacing: DD
      })
    }
    var Vx = FD(12805),
      bx = FD(12728),
      Tx = FD(43895),
      ix = FD(44211),
      mx = FD(6027);
    const Kx = Object.entries(hD.nc).reduce(((DD, JD) => {
      let [FD, kD] = JD;
      return DD[kD] = FD, DD
    }), []);

    function Ex(DD, JD) {
      var FD;
      return 0 !== ((null !== (FD = DD.itemFlags[JD]) && void 0 !== FD ? FD : 0) & hD.Qc.Stackable)
    }
    const Yx = /^(0|[1-9][0-9]*)$/,
      Mx = {
        displayName: (DD, JD) => (0, LU.displayNameOf)(JD),
        description: (DD, JD) => (0, LU.descriptionOf)(JD),
        type: (DD, JD) => (0, LU.itemTypeOf)(JD),
        clipSize: (DD, JD) => (0, LU.clipSizeOf)(JD),
        armourReduction: (DD, JD) => (0, LU.armourReductionOf)(JD),
        dashImpulse: (DD, JD) => (0, LU.dashImpulseOf)(JD),
        scopeType: (DD, JD) => (0, LU.scopeTypeOf)(JD),
        stackable: Ex,
        harvestType: (DD, JD) => Kx[DD.blockHarvestTypes[JD]],
        harvestLevel: (DD, JD) => {
          const FD = DD.blockHarvestLevels[JD];
          return FD === hD.Xc ? void 0 : FD
        },
        harvests: (DD, JD) => {
          var FD;
          const kD = null !== (FD = DD.itemHarvests[JD]) && void 0 !== FD ? FD : 0;
          return 0 !== kD ? Kx[kD] : void 0 === (0, LU.harvestsNullLevelOf)(JD) ? void 0 : null
        },
        level: (DD, JD) => {
          var FD, kD;
          const sD = null !== (FD = DD.itemLevels[JD]) && void 0 !== FD ? FD : hD.Xc;
          return sD !== hD.Xc ? sD : null !== (kD = (0, LU.harvestsNullLevelOf)(JD)) && void 0 !== kD ? kD : void 0
        }
      };

    function Nx(DD, JD, FD) {
      return Rx(new Uint8Array(Math.floor(DD.length / JD)), DD, JD, FD)
    }

    function ax(DD, JD, FD) {
      return Rx(new Uint16Array(Math.floor(DD.length / JD)), DD, JD, FD)
    }

    function Rx(DD, JD, FD, kD) {
      const sD = new DataView(JD.buffer, JD.byteOffset, JD.byteLength);
      for (let UD = 0; UD < DD.length; UD++) DD[UD] = kD(sD, UD * FD);
      return DD
    }
    class Hx {
      constructor(DD, JD) {
        this.options = JD, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = DD => {
          const JD = this.idOf(DD);
          if (void 0 === JD) throw new Error(`No item is named ${DD}, an item's root`);
          return JD
        };
        const FD = JD => {
            const FD = JD();
            return new Uint8Array(DD.memory().buffer, DD.scratch(), FD).slice()
          },
          kD = (new TextDecoder).decode(FD((() => DD.queries.itemNames()))).split("\n"),
          sD = FD((() => DD.queries.blockProps())),
          UD = FD((() => DD.queries.itemProps()));
        this.props = {
          blockFlags: Nx(sD, hD.H.BYTES, hD.H.flags),
          blockHarvestTypes: Nx(sD, hD.H.BYTES, hD.H.harvestType),
          blockHarvestLevels: Nx(sD, hD.H.BYTES, hD.H.harvestLevel),
          blockAttachedTops: ax(sD, hD.H.BYTES, hD.H.attachedTop),
          itemFlags: Nx(UD, hD.Tc.BYTES, hD.Tc.flags),
          itemHarvests: Nx(UD, hD.Tc.BYTES, hD.Tc.harvests),
          itemLevels: Nx(UD, hD.Tc.BYTES, hD.Tc.level)
        }, (0, mx.l)(Object.freeze(kD)), (0, ix.g)()
      }
      idOf(DD) {
        if ("number" === typeof DD) return void 0 === (0, mx.g)(DD) ? void 0 : DD;
        const JD = (0, mx.e)(DD);
        return void 0 === JD && Yx.test(DD) ? void 0 === (0, mx.g)(+DD) ? void 0 : +DD : JD
      }
      getMetaInfo(DD) {
        if (!DD || DD === Vx.e) return Vx.f;
        const JD = this.idOf(DD);
        if (void 0 === JD) throw new Error(`Item ${DD} not found in registry`);
        return this.metaOf(JD)
      }
      blockRootId(DD) {
        return 0 !== DD && void 0 !== (0, mx.g)(DD) ? this.metaOf(DD).rootId : DD
      }
      metaOf(DD) {
        return this.metas[DD] ??= (0, bx.n)((0, mx.g)(DD), DD, this.rootIdOf, (0, LU.rootMetaDescOf)(DD))
      }
      getItemId(DD) {
        if (!DD || DD === Vx.e) return 0;
        const JD = this.idOf(DD);
        if (void 0 === JD) throw new Error(`Invalid block name. You sent ${DD}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return JD
      }
      getItemName(DD) {
        if (!DD || DD === Vx.e) return Vx.e;
        const JD = this.idOf(DD);
        if (void 0 === JD) throw new Error(`Item ${DD} not found in registry`);
        return (0, mx.g)(JD)
      }
      blockNameToBlockId(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (DD === Vx.e) return 0;
        let FD = this.idOf(DD);
        if (void 0 === FD || !this.isBlockId(FD)) {
          const JD = DD.indexOf("|"),
            kD = JD > 0 ? (0, mx.e)(DD.slice(0, JD)) : void 0;
          FD = void 0 !== kD && this.isBlockId(kD) && (0, LU.rootMetaDescOf)(kD) === DD ? kD : void 0
        }
        if (void 0 !== FD) return FD;
        if (!JD) throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(DD) {
        return DD > 0 && DD < this.props.blockFlags.length
      }
      nameOfId(DD) {
        return 0 !== DD && (0, mx.g)(DD) || Vx.e
      }
      itemType(DD) {
        const JD = DD ? this.idOf(DD) : void 0;
        if (!JD) return null;
        let FD = this.types.get(JD);
        return void 0 === FD && (FD = Object.freeze({
          id: JD,
          name: (0, mx.g)(JD),
          meta: this.getMetaInfo(JD),
          stackable: Ex(this.props, JD),
          type: (0, LU.itemTypeNameOf)(JD),
          clipSize: (0, LU.clipSizeOf)(JD),
          scopeType: (0, LU.scopeTypeOf)(JD),
          showsAimingUi: (0, LU.showsAimingUi)(JD)
        }), this.types.set(JD, FD)), FD
      }
      getItemStat(DD, JD) {
        if (Tx.e.has(JD)) {
          const FD = "minChargeStateToUse" === JD ? this.getMetaInfo(DD).rootName : this.getItemName(DD),
            kD = this.options.get((0, Tx.h)(FD, JD));
          if (null !== kD && void 0 !== kD) return kD
        }
        return this.defaultStat(DD, JD, this.statOf(JD))
      }
      getDisplayName(DD) {
        return this.getItemStat(DD, "displayName")
      }
      getDefaultItemStat(DD, JD) {
        return this.defaultStat(DD, JD, this.statOf(JD))
      }
      statOf(DD) {
        const JD = Mx[DD];
        return void 0 === JD && function(DD, JD) {
          throw new Error(`ClientApi.${DD} is not available yet in the wasm client (${JD})`)
        }(`getItemStat("${DD}")`, `a table of the stat: the wasm client answers ${Object.keys(Mx).join(", ")}`), JD
      }
      defaultStat(DD, JD, FD) {
        const kD = this.idOf(DD),
          sD = void 0 === kD ? void 0 : FD(this.props, kD);
        return null !== sD && void 0 !== sD || "displayName" !== JD ? sD : this.getItemName(DD)
      }
      getClientOption(DD) {
        return this.options.get(DD)
      }
      getGunStats(DD) {
        return this.getClientOption(`${DD}GunStats`)
      }
      watchClientOption(DD, JD) {
        return this.options.subscribe(DD, JD)
      }
      isSolidBlockId(DD) {
        var JD;
        return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.Solid)
      }
      isStackableId(DD) {
        return Ex(this.props, DD)
      }
      isFluidBlockId(DD) {
        var JD;
        return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.Fluid)
      }
      canPlaceOverBlockId(DD) {
        var JD;
        return 0 !== ((null !== (JD = this.props.blockFlags[DD]) && void 0 !== JD ? JD : 0) & hD.E.PlaceOver)
      }
      attachedTopOf(DD) {
        var JD;
        return null !== (JD = this.props.blockAttachedTops[DD]) && void 0 !== JD ? JD : 0
      }
      isDroplessBlockId(DD) {
        return (0, LU.dropsNothing)(DD)
      }
    }

    function ox(DD, JD) {
      const FD = new Map;
      return (kD, sD) => {
        const UD = JD.idOf(kD),
          xD = void 0 === UD ? null : (kD => {
            let sD = FD.get(kD);
            if (void 0 === sD) {
              const UD = DD.queries.salvageRecipe(kD),
                xD = new DataView(DD.memory().buffer, DD.scratch(), UD),
                dD = [];
              for (let DD = 0; DD + hD.ee.BYTES <= UD; DD += hD.ee.BYTES) dD.push(Object.freeze({
                item: JD.nameOfId(hD.ee.item(xD, DD)),
                amt: hD.ee.amount(xD, DD)
              }));
              sD = 0 === dD.length ? null : Object.freeze(dD), FD.set(kD, sD)
            }
            return sD
          })(UD);
        if (null === xD || void 0 === sD) return xD;
        const dD = sD <= 0 ? 1 : sD;
        return xD.map((DD => {
          let {
            item: JD,
            amt: FD
          } = DD;
          return {
            item: JD,
            amt: FD * dD
          }
        }))
      }
    }
    var gx = FD(41505),
      vx = FD(38665),
      Px = FD(39038),
      lx = FD(12289),
      Ox = FD(41869),
      Qx = FD(42593),
      Xx = FD(55327);
    const wx = -1,
      Wx = new Uint8Array(0),
      Ax = new TextEncoder;

    function Dd(DD) {
      if (null === DD) return null;
      const JD = Ax.encode(DD);
      return JD.byteLength < eD.Oc ? JD : JD.subarray(0, eD.Oc - 1)
    }
    class Jd {
      constructor(DD) {
        this.deps = DD, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wx, this.keyframesSettled = !1, this.reloadFrom = wx
      }
      reloadKeyframes() {
        var DD, JD;
        this.keyframesVersion = wx, this.reloadFrom = null !== (DD = null === (JD = this.view()) || void 0 === JD ? void 0 : JD.version) && void 0 !== DD ? DD : wx
      }
      setPlayback(DD) {
        const JD = 1 === this.deps.core.gDD(DD);
        return JD && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wx, this.reloadFrom = wx), JD
      }
      async open(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kD = await this.deps.replay.open(DD, JD, FD);
        return "opening" === kD && (this.reloadKeyframes(), this.deps.recorder.prefetch()), kD
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(DD)), JD)
      }
      setSpeed(DD) {
        this.deps.replay.setSpeed(DD)
      }
      setCameraMode(DD) {
        this.deps.replay.setCameraMode(Xx.c.indexOf(DD))
      }
      view() {
        var DD;
        const JD = hD.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === JD) return this.lastView = null, null;
        const FD = new DataView(this.deps.buffer(), JD, hD.Yd.BYTES),
          kD = hD.Yd.version(FD, 0),
          sD = this.lastView;
        if (null !== sD && sD.version === kD) return sD;
        const UD = hD.Yd.markIn(FD, 0),
          xD = {
            version: kD,
            state: hD.Yd.state(FD, 0),
            cameraMode: null !== (DD = Xx.c[hD.Yd.cameraMode(FD, 0)]) && void 0 !== DD ? DD : "recording",
            Yj: hD.Yd.Yj(FD, 0),
            totalTicks: hD.Yd.totalTicks(FD, 0),
            speed: hD.Yd.speed(FD, 0),
            mark: UD === hD.Xd ? null : {
              inTick: UD,
              outTick: hD.Yd.markOut(FD, 0)
            },
            editVersion: hD.Yd.editVersion(FD, 0)
          };
        return this.lastView = xD, xD
      }
      keyframes() {
        const DD = this.view();
        if (null === DD) return [];
        DD.version !== this.reloadFrom && (this.reloadFrom = wx);
        const JD = this.reloadFrom === wx && DD.state !== eD.md.Cropping && DD.state !== eD.md.None,
          FD = JD ? DD.editVersion : DD.version;
        if (FD === this.keyframesVersion && JD === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: kD
        } = this.deps, sD = kD.CDD(), UD = kD.Ot(), xD = [];
        if (0 !== UD && sD > 0) {
          const DD = new DataView(this.deps.buffer(), UD, sD * eD.Fc);
          for (let JD = 0; JD < sD; JD++) {
            const FD = JD * eD.Fc,
              kD = JD => DD.getFloat64(FD + JD, !0);
            xD.push({
              Yj: DD.getUint32(FD + eD.Nc, !0),
              position: [kD(eD.Kc), kD(eD.Kc + 8), kD(eD.Kc + 16)],
              direction: [kD(eD.Hc), kD(eD.Hc + 8), kD(eD.Hc + 16)],
              easing: [kD(eD.Jc), kD(eD.Jc + 8), kD(eD.Jc + 16), kD(eD.Jc + 24)]
            })
          }
        }
        return this.keyframesVersion = FD, this.keyframesSettled = JD, this.lastKeyframes = xD, xD
      }
      addKeyframe() {
        const DD = this.deps.apiView(),
          JD = [hD.y.eye(DD, 0, 0), hD.y.eye(DD, 0, 1), hD.y.eye(DD, 0, 2)];
        return this.deps.replay.addKeyframe(JD, function(DD, JD) {
          const FD = Math.cos(JD);
          return [FD * Math.sin(DD), -Math.sin(JD), FD * Math.cos(DD)]
        }(hD.y.heading(DD, 0), hD.y.pitch(DD, 0)))
      }
      setKeyframe(DD) {
        return this.deps.replay.setKeyframe(DD.Yj, Float64Array.from([...DD.position, ...DD.direction, ...DD.easing]))
      }
      moveKeyframe(DD, JD) {
        return this.deps.replay.moveKeyframe(DD, JD)
      }
      deleteKeyframes(DD, JD) {
        return this.deps.replay.deleteKeyframes(DD, JD)
      }
      setMark(DD) {
        var JD, FD;
        return this.deps.replay.setMark(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.inTick) && void 0 !== JD ? JD : -1, null !== (FD = null === DD || void 0 === DD ? void 0 : DD.outTick) && void 0 !== FD ? FD : -1)
      }
      crop(DD, JD) {
        const FD = this.deps.replay.crop(DD, JD);
        return FD && this.reloadKeyframes(), FD
      }
      save(DD) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(DD)
      }
      recorderControl(DD) {
        this.deps.recorder.control(DD)
      }
      recorderPrefs(DD, JD) {
        this.deps.recorder.prefs(DD, JD)
      }
      recorderOption(DD, JD) {
        const FD = this.deps.cmd();
        return null !== FD && (0, hD.Of)(FD, 0, DD, null === JD ? Wx : Ax.encode(JD))
      }
      recordFlyingText(DD, JD, FD, kD) {
        const sD = this.deps.cmd(),
          UD = Math.max(0, Math.min(4294967295, Math.round(kD)));
        return null !== sD && (0, hD.Kf)(sD, 0, JD, FD, UD, Ax.encode(DD))
      }
      recordPlayerKilled(DD, JD, FD, kD) {
        const sD = this.deps.cmd();
        return null !== sD && (0, hD.Pf)(sD, 0, DD, JD, Math.max(0, FD), Ax.encode(kD))
      }
      recordKillfeed(DD, JD, FD) {
        var kD, sD;
        const UD = this.deps.cmd(),
          xD = function(DD) {
            const JD = DD.reduce(((DD, JD) => {
                var FD;
                return DD + zU.Fb + (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.byteLength) && void 0 !== FD ? FD : 0)
              }), 0),
              FD = new Uint8Array(JD),
              kD = new DataView(FD.buffer);
            let sD = 0;
            for (const xD of DD) {
              var UD;
              kD.setUint16(sD, null !== (UD = null === xD || void 0 === xD ? void 0 : xD.byteLength) && void 0 !== UD ? UD : eD.Oc, !0), sD += zU.Fb, null !== xD && (FD.set(xD, sD), sD += xD.byteLength)
            }
            return FD
          }([Dd(DD.name), Dd(DD.colour), Dd(JD.name), Dd(JD.colour), Dd(FD)]);
        return null !== UD && (0, hD.Nf)(UD, 0, null !== (kD = DD.id) && void 0 !== kD ? kD : hD.pd, null !== (sD = JD.id) && void 0 !== sD ? sD : hD.pd, xD)
      }
      recorderSession(DD, JD) {
        this.deps.recorder.session({
          session: JD,
          lobbyType: DD.lobbyType,
          game: DD.gameNameWithVariation,
          lobby: DD.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.nDD()
      }
      filePartDone(DD, JD) {
        this.deps.recorder.filePartDone(DD, JD)
      }
      fileDone(DD) {
        this.deps.recorder.fileDone(DD)
      }
    }
    const Fd = -2147483648;
    class kd {
      constructor(DD) {
        var JD;
        this.deps = DD, this.state = BU.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (JD = DD.now) && void 0 !== JD ? JD : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var DD, JD, FD;
        return null === (DD = null === (JD = (FD = this.deps).live) || void 0 === JD ? void 0 : JD.call(FD)) || void 0 === DD || DD
      }
      activated(DD) {
        var JD, FD;
        this.live && (this.viewerShown(!0 === (null === (JD = (FD = this.deps).viewerOpen) || void 0 === JD ? void 0 : JD.call(FD))), this.deps.client.recorderSession(DD, (0, Xx.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var DD, JD;
        this.live && (this.state.recording || !0 !== (null === (DD = (JD = this.deps).viewerOpen) || void 0 === DD ? void 0 : DD.call(JD))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eD.bd.ToggleRecording)) : this.deps.notify(lx.e.appCantSave) : this.deps.notify(lx.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eD.bd.SaveClip) : this.deps.notify(lx.e.appCantSave) : this.deps.notify(lx.e.clippingNotOn)
      }
      viewerShown(DD) {
        this.live && this.deps.client.recorderControl(DD ? eD.bd.ViewerOpened : eD.bd.ViewerClosed)
      }
      setPrefs(DD, JD) {
        if (this.live) {
          const FD = DD && this.deps.canDownload();
          FD && this.releaseOptions(), this.deps.client.recorderPrefs(FD, JD)
        }
      }
      setAllOptions(DD) {
        var JD;
        this.live && (null === (JD = this.heldOptions) || void 0 === JD || JD.clear(), DD.forEach(((DD, JD) => {
          this.sendOption(JD, DD)
        })))
      }
      setOption(DD, JD) {
        this.live && (this.heldOptions ? this.heldOptions.set(DD, JD) : this.sendOption(DD, JD))
      }
      releaseOptions() {
        const DD = this.heldOptions;
        if (DD) {
          this.heldOptions = null;
          for (const [JD, FD] of DD) this.sendOption(JD, FD)
        }
      }
      sendOption(DD, JD) {
        var FD;
        this.deps.client.recorderOption(DD, void 0 === JD || null === JD ? null : null !== (FD = JSON.stringify(JD)) && void 0 !== FD ? FD : null)
      }
      recordFlyingText(DD, JD, FD, kD) {
        this.live && this.deps.client.recordFlyingText(DD, JD, FD, kD)
      }
      recordPlayerKilled(DD, JD, FD, kD) {
        this.live && this.deps.client.recordPlayerKilled(DD, JD, FD, kD)
      }
      recordKillfeed(DD, JD, FD) {
        this.live && this.deps.client.recordKillfeed(DD, JD, FD)
      }
      Yj() {
        let DD = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, DD = {
            ...DD,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const JD = Math.floor((this.now() - this.recordingSince) / 1e3);
          JD !== DD.seconds && (DD = {
            ...DD,
            seconds: JD
          })
        }
        this.set(DD)
      }
      onEvent(DD) {
        var JD, FD;
        const {
          notify: kD
        } = this.deps, sD = lx.e;
        switch (DD.what) {
          case eD.Zc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), kD(sD.recordingStarted);
            break;
          case eD.Zc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && kD(sD.recordingStopped), this.saveState(eD.gd.Recording, "saving");
            break;
          case eD.Zc.RecordingDiscarded:
            this.stopRecording(), kD(sD.recordingDiscarded);
            break;
          case eD.Zc.RecordingTurnedOff:
            this.stopRecording(), kD(sD.recordingTurnedOff);
            break;
          case eD.Zc.LimitReached:
            this.deps.canDownload() && kD(sD.limitReached);
            break;
          case eD.Zc.ClipSaved:
            this.saveState(eD.gd.Clip, "saving");
            break;
          case eD.Zc.ClipEmpty:
            kD(sD.clipEmpty);
            break;
          case eD.Zc.ClippingNotOn:
            kD(sD.clippingNotOn);
            break;
          case eD.Zc.Disallowed:
            kD(sD.disallowed);
            break;
          case eD.Zc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case eD.Zc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case eD.Zc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case eD.Zc.SaveBusy:
            null === (JD = (FD = this.deps).onSaveState) || void 0 === JD || JD.call(FD, DD.kind, "busy"), kD(sD.saveBusy);
            break;
          case eD.Zc.CloseViewerFirst:
            kD(sD.closeViewerFirst)
        }
      }
      fileReady(DD, JD) {
        if (!this.deps.canDownload()) return this.saveState(DD, "failed"), void this.deps.notify(lx.e.appCantSave);
        this.deps.download(JD), this.saveState(DD, "done"), this.deps.notify(DD === eD.gd.Clip ? lx.e.clipSaved : lx.e.recordingSaved)
      }
      failed(DD) {
        this.saveState(DD, "failed"), this.deps.notify(DD === eD.gd.Clip ? lx.e.clipFailed : lx.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(BU.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(DD, JD) {
        var FD, kD;
        null === (FD = (kD = this.deps).onSaveState) || void 0 === FD || FD.call(kD, DD, JD)
      }
      set(DD) {
        DD !== this.state && (this.state = DD, this.deps.onState(DD))
      }
    }
    const sd = new TextDecoder;

    function Ud(DD, JD, FD, kD) {
      const sD = [];
      for (let UD = 0; UD < kD; UD++) {
        if (JD + zU.Fb > FD) return null;
        const kD = DD.getUint16(JD, !0);
        if (JD += zU.Fb, kD !== eD.Oc) {
          if (JD + kD > FD) return null;
          sD.push(sd.decode(new Uint8Array(DD.buffer, DD.byteOffset + JD, kD))), JD += kD
        } else sD.push(null)
      }
      return JD === FD ? sD : null
    }

    function xd(DD, JD) {
      let FD = new DataView(new ArrayBuffer(0)),
        kD = !0;
      const sD = {
        replayFailed: (JD, FD, kD) => {
          DD.replayFailed({
            reason: JD,
            code: FD,
            version: kD
          })
        },
        replayOption: (JD, sD, UD, xD) => {
          const dD = function(DD, JD, FD, kD) {
            switch (JD) {
              case eD.kd.Cleared:
                return 0 === kD ? null : void 0;
              case eD.kd.Text:
                return sd.decode(new Uint8Array(DD.buffer, DD.byteOffset + FD, kD));
              case eD.kd.Int:
                return kD === Int32Array.BYTES_PER_ELEMENT ? DD.getInt32(FD, !0) : void 0;
              case eD.kd.Double:
                return kD === Float64Array.BYTES_PER_ELEMENT ? DD.getFloat64(FD, !0) : void 0;
              default:
                return
            }
          }(FD, sD, UD, xD);
          void 0 !== dD ? DD.replayOption({
            key: JD,
            value: dD
          }) : kD = !1
        },
        replayUiEvent: (JD, sD, UD, xD, dD, uD) => {
          const pD = function(DD, JD, FD, kD, sD, UD, xD) {
            const dD = UD + xD;
            switch (JD) {
              case eD.ld.FlyingText: {
                const xD = Ud(DD, UD, dD, 1);
                return null !== xD && null !== xD[0] ? {
                  what: JD,
                  Ok: FD,
                  lk: kD,
                  angle: sD,
                  contentJson: xD[0]
                } : null
              }
              case eD.ld.PlayerKilled: {
                const kD = Ud(DD, UD, dD, 3);
                return kD ? {
                  what: JD,
                  killstreak: FD,
                  dead: kD[0],
                  killer: kD[1],
                  withItem: kD[2]
                } : null
              }
              case eD.ld.Killfeed: {
                const FD = Ud(DD, UD, dD, 7);
                return FD ? {
                  what: JD,
                  killerId: FD[0],
                  killerName: FD[1],
                  killerColour: FD[2],
                  victimId: FD[3],
                  victimName: FD[4],
                  victimColour: FD[5],
                  withItem: FD[6]
                } : null
              }
              default:
                return null
            }
          }(FD, JD, sD, UD, xD, dD, uD);
          null !== pD ? DD.replayUiEvent(pD) : kD = !1
        },
        replayFilePart: (FD, sD, UD, xD) => {
          const dD = JD();
          UD + xD > dD.byteLength ? kD = !1 : DD.filePart(FD, sD, new Uint8Array(dD, UD, xD).slice())
        },
        replayFileReady: (JD, FD, kD, sD) => {
          DD.fileReady({
            save: JD,
            kind: FD,
            parts: kD,
            bytes: sD
          })
        },
        recorderEvent: (JD, FD, kD) => {
          DD.recorderEvent({
            what: JD,
            kind: FD,
            save: kD
          })
        },
        replayOpened: (JD, kD, sD) => {
          DD.replayOpened(sd.decode(new Uint8Array(FD.buffer, FD.byteOffset + kD, sD)))
        }
      };
      return (DD, JD, UD, xD) => !(DD < eD.cb.ReplayFailed || DD > eD.cb.RecorderEvent) && (FD = JD, kD = !0, (0, hD.ye)(DD, JD, UD, xD, sD) && kD)
    }

    function dd(DD) {
      let JD = null;
      const FD = xd(DD, (() => {
        if (null === JD) throw new Error("a recorder event read outside recorderEventReader's call");
        return JD.buffer
      }));
      return (DD, kD) => {
        JD = kD;
        try {
          ! function(DD, JD) {
            const FD = DD.slice(),
              kD = new DataView(FD.buffer);
            for (let sD = 0; sD < FD.byteLength;) {
              if (sD + eD._ > FD.byteLength) throw new Error(`the recorder module's events end mid-head at ${sD}`);
              const DD = kD.getUint32(sD, !0),
                UD = 65535 & DD,
                xD = DD >>> 16,
                dD = sD + eD._;
              if (dD + xD > FD.byteLength || !JD(UD, kD, dD, xD)) throw new Error(`the recorder module wrote a malformed event ${UD} (${xD} bytes) at ${sD}`);
              sD = dD + (0, eD.ve)(xD)
            }
          }(DD, FD)
        } finally {
          JD = null
        }
      }
    }
    class ud {
      constructor(DD, JD) {
        this.acks = DD, this.handlers = JD, this.parts = new Map
      }
      onPart(DD, JD, FD) {
        let kD = this.parts.get(DD);
        kD || (kD = [], this.parts.set(DD, kD)), kD[JD] = FD, this.acks.filePartDone(DD, JD)
      }
      onReady(DD) {
        var JD;
        const FD = null !== (JD = this.parts.get(DD.save)) && void 0 !== JD ? JD : [];
        this.parts.delete(DD.save);
        const kD = function(DD, JD, FD) {
          if (DD.length !== JD) return null;
          let kD = 0;
          for (let xD = 0; xD < JD; xD++) {
            if (void 0 === DD[xD]) return null;
            kD += DD[xD].byteLength
          }
          if (kD !== FD) return null;
          if (1 === JD) return DD[0];
          const sD = new Uint8Array(FD);
          let UD = 0;
          for (const xD of DD) sD.set(xD, UD), UD += xD.byteLength;
          return sD
        }(FD, DD.parts, DD.bytes);
        this.acks.fileDone(DD.save), null === kD ? this.handlers.fileIncomplete(DD.save, DD.kind) : this.handlers.fileReady(DD.save, DD.kind, kD)
      }
      onDiscarded(DD) {
        this.parts.delete(DD)
      }
    }

    function pd() {
      return FD.e(86).then((() => FD(66135)))
    }
    class zd {
      constructor(DD) {
        var JD;
        this.deps = DD, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: FD
        } = DD;
        this.recorder = new kd({
          client: FD,
          live: () => {
            var DD;
            return !0 !== (null === (DD = this.viewer) || void 0 === DD ? void 0 : DD.inPlayback)
          },
          viewerOpen: DD.viewerOpen,
          notify: DD.notify,
          download: JD => {
            var FD;
            null === (FD = DD.download) || void 0 === FD || FD.call(DD, JD)
          },
          canDownload: null !== (JD = DD.canDownload) && void 0 !== JD ? JD : () => !0,
          onState: DD.onRecorderState,
          onSaveState: DD.onSaveState
        }), this.parts = new ud(FD, {
          fileReady: (DD, JD, FD) => {
            var kD;
            JD === eD.gd.Edited ? null === (kD = this.viewer) || void 0 === kD || kD.saveDone(FD) : this.recorder.fileReady(JD, FD)
          },
          fileIncomplete: (DD, JD) => {
            this.saveFailed(JD)
          }
        });
        const kD = {
          replayFailed: DD => {
            var JD;
            null === (JD = this.viewer) || void 0 === JD || JD.onFailed(DD)
          },
          replayOption: JD => {
            var FD;
            null === (FD = DD.onReplayOption) || void 0 === FD || FD.call(DD, JD)
          },
          replayUiEvent: JD => {
            var FD;
            null === (FD = DD.onReplayUiEvent) || void 0 === FD || FD.call(DD, JD)
          },
          filePart: (DD, JD, FD) => {
            this.parts.onPart(DD, JD, FD)
          },
          fileReady: DD => {
            this.parts.onReady(DD)
          },
          replayOpened: JD => {
            var FD;
            null === (FD = DD.onReplayOpened) || void 0 === FD || FD.call(DD, JD)
          },
          recorderEvent: DD => {
            var JD;
            switch (DD.what) {
              case eD.Zc.FileDiscarded:
                this.parts.onDiscarded(DD.save);
                break;
              case eD.Zc.SaveFailed:
                this.saveFailed(DD.kind);
                break;
              case eD.Zc.SaveBusy:
                if (null !== (JD = this.viewer) && void 0 !== JD && JD.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(DD);
                break;
              default:
                this.recorder.onEvent(DD)
            }
          }
        };
        this.sink = function(DD, JD) {
          return {
            onReplayEvent: xd(DD, JD)
          }
        }(kD, DD.buffer), this.recorderEvents = dd(kD)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var DD;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (DD = this.deps.loadViewer) && void 0 !== DD ? DD : pd)().catch((DD => {
          throw this.viewerChunk = null, DD
        })), this.viewerChunk.then((DD => (this.viewer ??= new DD.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var DD, JD;
            null === (DD = (JD = this.deps).onViewerChange) || void 0 === DD || DD.call(JD)
          }
        }), this.viewer))))
      }
      activated(DD) {
        this.recorder.activated(DD)
      }
      afterFrame(DD) {
        try {
          DD > 0 && this.recorder.Yj()
        } finally {
          var JD;
          null === (JD = this.viewer) || void 0 === JD || JD.afterFrame()
        }
      }
      end() {
        var DD;
        null === (DD = this.viewer) || void 0 === DD || DD.end()
      }
      saveFailed(DD) {
        var JD;
        DD === eD.gd.Edited ? null === (JD = this.viewer) || void 0 === JD || JD.saveFailed(!1) : this.recorder.failed(DD)
      }
    }
    var jd = FD(43855),
      td = FD(43873),
      ed = FD(7553),
      yd = FD(44037);
    class hd {
      constructor(DD) {
        this.deps = DD, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(DD, JD) {
        if (!this.deps.live() || 0 === DD && 0 === JD) return;
        const FD = (0, fF.l)(0, performance.now()),
          kD = this.deps.dragScale();
        (0, yd.i)((() => {
          (0, fF.s)(eD.zb.MouseDown, 0, 0, 0, FD), (0, fF.s)(eD.zb.MouseMove, 0, DD * kD, JD * kD, 0), (0, fF.s)(eD.zb.MouseUp, 0, 0, 0, FD)
        }))
      }
      move(DD) {
        var JD, FD;
        this.analogue[0] = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.x) && void 0 !== JD ? JD : 0, this.analogue[1] = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.y) && void 0 !== FD ? FD : 0, this.send()
      }
      holdVertical(DD, JD) {
        const FD = "freeCamUp" === DD ? hD.bc.Up : hD.bc.Down;
        this.keys = JD ? this.keys | FD : this.keys & ~FD, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const DD = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== DD && !(0, hD.Re)(DD, 0, this.analogue, this.keys)
      }
    }
    var rd = FD(6343),
      Gd = FD(1119),
      Bd = FD(105),
      Ld = FD(12324),
      Sd = FD(38566),
      fd = FD(12156),
      nd = FD(5625);

    function qd() {
      const DD = XF.e.get("clientEscMenuOptions"),
        JD = (0, Gd.u)(DD);
      return {
        mouse: (0, Bd.isMobile)() ? JD : DD.mouseSensitivity,
        touch: JD,
        fovPercent: (0, Gd.m)(DD)
      }
    }

    function Id() {
      const DD = (0, Ld.d)(),
        JD = qd().mouse;
      return JD > 0 ? DD / JD : 1
    }

    function cd(DD) {
      const JD = () => {
        DD.setSoundPrefs(XF.e.get("soundVolume"), XF.e.get("soundOnFromAd"))
      };
      let FD = null;
      const kD = () => {
        const {
          showFog: JD,
          enableLighting: kD,
          fogChunkDistance: sD,
          chunkFadeIn: UD
        } = XF.e.get("clientEscMenuOptions"), xD = {
          showFog: JD,
          lighting: kD,
          fogChunks: sD,
          chunkFade: UD,
          cellLight: (0, rd.l)("cellLight") ? (0, rd.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        FD && (0, eD.he)(FD) === (0, eD.he)(xD) && FD.fogChunks === sD || (FD = xD, DD.setEnvPrefs(FD))
      };
      let sD = null;
      const xD = () => {
        const JD = function() {
          const DD = XF.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: XF.e.get("areNametagsHidden"),
            crouchToggle: DD.crouchIsToggle,
            bhopDisabled: DD.disableBunnyHopping,
            disableBobbing: DD.disableBobbing,
            ezTowering: DD.ezTowering,
            ezBridging: DD.ezBridging,
            showChunkBorders: DD.showChunkBorders,
            touchWalk: !(0, fd.f)(),
            edgeGuard: DD.touchEdgeGuard,
            nametagCutDistance: (0, Sd.h)(),
            plainOthers: (0, nd.o)()
          }
        }();
        (0, UD.Ed)(sD, JD) || (sD = JD, DD.setUiPrefs(JD))
      };
      let uD = null;
      const pD = () => {
        const JD = qd();
        (0, UD.Ed)(uD, JD) || (uD = JD, DD.setLookPrefs(JD))
      };
      JD(), kD(), xD(), pD();
      const zD = [(0, dD.j)("appManagerUpdated|soundVolume", JD), (0, dD.j)("appManagerUpdated|soundOnFromAd", JD), (0, dD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        kD(), xD(), pD()
      })), (0, dD.j)(fd.d, xD), (0, dD.j)("appManagerUpdated|enabledDebugFeatures", kD), (0, dD.j)("appManagerUpdated|areNametagsHidden", xD), (0, dD.j)("appManagerUpdated|showDistantNametags", xD), (0, Gd.v)(pD)];
      return () => {
        for (const DD of zD) DD()
      }
    }
    var Cd = FD(44015),
      Zd = FD(44018);
    var Vd = (0, Zd.d)("lend"),
      bd = (0, Zd.d)("starting"),
      Td = (0, Zd.d)("generation"),
      md = (0, Zd.d)("end");
    class Kd {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, md, {
          value: Ed
        }), Object.defineProperty(this, Vd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Td, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Cd.e)(this, Vd)[Vd] || (0, Cd.e)(this, bd)[bd]
      }
      async start(DD) {
        if (this.active) return "busy";
        const JD = (0, Cd.e)(this, Td)[Td];
        (0, Cd.e)(this, bd)[bd] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Cd.e)(this, bd)[bd] = !1
        }
        if (JD !== (0, Cd.e)(this, Td)[Td]) return "refused";
        const FD = this.deps.beginSave();
        if (!FD) return "refused";
        const kD = Number(BigInt.asUintN(32, DD)),
          sD = Number(BigInt.asUintN(32, DD >> 32n));
        let UD = "refused";
        return this.deps.recorderCall(((DD, JD) => {
          const xD = FD.editState,
            dD = DD.stage(xD.length);
          0 !== dD ? (new Uint8Array(JD.buffer, dD, xD.length).set(xD), DD.NJD(FD.headLen, kD, sD) && (UD = "sealing")) : UD = "tooLarge"
        }), !0), "sealing" !== UD ? (FD.end(), UD) : ((0, Cd.e)(this, Vd)[Vd] = FD, "sealing")
      }
      beforeRecorderStep() {
        const DD = (0, Cd.e)(this, Vd)[Vd];
        if (!DD) return null;
        let JD = -1,
          FD = 0;
        if (!this.deps.recorderCall((DD => {
            JD = DD.aJD(), JD > 0 && (FD = DD.RJD())
          }))) return (0, Cd.e)(this, md)[md](DD, "stopped");
        if (JD < 0) return (0, Cd.e)(this, md)[md](DD, "read");
        if (0 === JD) return null;
        const kD = DD.head(FD, JD);
        let sD = !1;
        if (kD && this.deps.recorderCall(((DD, FD) => {
            const UD = DD.stage(JD);
            0 !== UD && (new Uint8Array(FD.buffer, UD, JD).set(kD), sD = !0)
          }), !0), sD) return null;
        const UD = DD.givenUp();
        this.deps.recorderCall((DD => {
          DD.HJD()
        }));
        const xD = (0, Cd.e)(this, md)[md](DD, UD ? "givenUp" : "stopped");
        return UD && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), xD
      }
      stop() {
        (0, Cd.e)(this, Td)[Td]++;
        const DD = (0, Cd.e)(this, Vd)[Vd];
        DD && (this.deps.recorderCall((DD => {
          DD.HJD()
        })), (0, Cd.e)(this, md)[md](DD, "stopped"))
      }
    }

    function Ed(DD, JD) {
      return (0, Cd.e)(this, Vd)[Vd] = null, DD.end(), JD
    }

    function Yd(DD, JD) {
      const FD = new Uint8Array(4),
        kD = new DataView(FD.buffer);
      return kD.setUint8(0, DD ? 1 : 0), kD.setUint16(2, Math.max(0, Math.min(65535, Math.round(JD))), !0), FD
    }

    function Md(DD, JD) {
      return DD > function(DD) {
        return 16777216 + 314572.8 * Math.max(0, DD)
      }(JD) + 33554432
    }
    let Nd = null;

    function Rd(DD) {
      return Nd ??= async function(DD) {
        const JD = DD.loadInFlight();
        JD && await JD.catch((() => {}));
        if (DD.trapped()) return "trapped";
        if (DD.busy() || !Md(DD.memoryBytes(), DD.clipSeconds())) return "ej";
        DD.unload();
        let FD = !1;
        try {
          FD = await DD.load()
        } catch {
          FD = !1
        }
        if (!FD) return DD.trapped() ? "trapped" : DD.ue() ? "ue" : "failed";
        return "recycled"
      }(DD).finally((() => {
        Nd = null
      })), Nd
    }
    const Hd = "Replay recording couldn't load, so try again.",
      od = "Replay recording stopped working, so reload the page to record replays again.",
      gd = new Set([eD.bd.ToggleRecording, eD.bd.SaveClip]);
    var vd = (0, Zd.d)("bindings"),
      Pd = (0, Zd.d)("module"),
      ld = (0, Zd.d)("memory"),
      Od = (0, Zd.d)("trapped"),
      Qd = (0, Zd.d)("ue"),
      Xd = (0, Zd.d)("recycleDue"),
      wd = (0, Zd.d)("loading"),
      Wd = (0, Zd.d)("generation"),
      Ad = (0, Zd.d)("viewDrawn"),
      Du = (0, Zd.d)("clip"),
      Ju = (0, Zd.d)("session"),
      Fu = (0, Zd.d)("control"),
      ku = (0, Zd.d)("deferred"),
      su = (0, Zd.d)("coreU8"),
      Uu = (0, Zd.d)("coreU32"),
      xu = (0, Zd.d)("moduleU8"),
      du = (0, Zd.d)("edited"),
      uu = (0, Zd.d)("sendSession"),
      pu = (0, Zd.d)("checkNotInEvents"),
      zu = (0, Zd.d)("clipping"),
      ju = (0, Zd.d)("busy"),
      tu = (0, Zd.d)("use"),
      eu = (0, Zd.d)("ensureLoaded"),
      yu = (0, Zd.d)("loadOnce"),
      hu = (0, Zd.d)("recycleAfterStep"),
      ru = (0, Zd.d)("settleRecycle"),
      Gu = (0, Zd.d)("load"),
      Bu = (0, Zd.d)("attach"),
      Lu = (0, Zd.d)("resendHeld"),
      Su = (0, Zd.d)("recycle"),
      fu = (0, Zd.d)("send"),
      nu = (0, Zd.d)("unload"),
      qu = (0, Zd.d)("dropModule"),
      Iu = (0, Zd.d)("coreBytes"),
      cu = (0, Zd.d)("coreWords"),
      Cu = (0, Zd.d)("moduleBytes"),
      Zu = (0, Zd.d)("loadFailed"),
      Vu = (0, Zd.d)("call"),
      bu = (0, Zd.d)("guard"),
      Tu = (0, Zd.d)("trapOn");
    class iu {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, Tu, {
          value: Fp
        }), Object.defineProperty(this, bu, {
          value: Jp
        }), Object.defineProperty(this, Vu, {
          value: Dp
        }), Object.defineProperty(this, Zu, {
          value: Au
        }), Object.defineProperty(this, Cu, {
          value: Wu
        }), Object.defineProperty(this, cu, {
          value: wu
        }), Object.defineProperty(this, Iu, {
          value: Xu
        }), Object.defineProperty(this, qu, {
          value: Qu
        }), Object.defineProperty(this, nu, {
          value: Ou
        }), Object.defineProperty(this, fu, {
          value: lu
        }), Object.defineProperty(this, Su, {
          value: Pu
        }), Object.defineProperty(this, Lu, {
          value: vu
        }), Object.defineProperty(this, Bu, {
          value: gu
        }), Object.defineProperty(this, Gu, {
          value: ou
        }), Object.defineProperty(this, ru, {
          value: Hu
        }), Object.defineProperty(this, hu, {
          value: Ru
        }), Object.defineProperty(this, yu, {
          value: au
        }), Object.defineProperty(this, eu, {
          value: Nu
        }), Object.defineProperty(this, tu, {
          value: Mu
        }), Object.defineProperty(this, ju, {
          value: Yu
        }), Object.defineProperty(this, zu, {
          value: Eu
        }), Object.defineProperty(this, pu, {
          value: Ku
        }), Object.defineProperty(this, uu, {
          value: mu
        }), Object.defineProperty(this, vd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ld, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Od, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Qd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Xd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ad, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Du, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ju, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ku, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, su, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, du, {
          writable: !0,
          value: void 0
        }), (0, Cd.e)(this, du)[du] = new Kd({
          ensureLoaded: () => (0, Cd.e)(this, eu)[eu](),
          recorderCall: (DD, JD) => {
            JD && (0, Cd.e)(this, pu)[pu]("an edited save's stage");
            const FD = (0, Cd.e)(this, Vu)[Vu](((JD, FD) => (DD(JD, FD), !0)));
            return null !== FD && void 0 !== FD && FD
          },
          beginSave: DD.beginSave,
          givenUp: DD.givenUp
        })
      }
      get active() {
        return null !== (0, Cd.e)(this, Pd)[Pd]
      }
      get trapped() {
        return (0, Cd.e)(this, Od)[Od]
      }
      get loading() {
        return null !== (0, Cd.e)(this, wd)[wd]
      }
      prefetch() {
        (0, Cd.e)(this, Qd)[Qd] || (0, Cd.e)(this, Od)[Od] || (0, Cd.e)(this, Pd)[Pd] || (0, Cd.e)(this, wd)[wd] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Cd.e)(this, Ad)[Ad] = !0, (0, Cd.e)(this, zu)[zu]() && (0, Cd.e)(this, tu)[tu]()
      }
      prefs(DD, JD) {
        (0, Cd.e)(this, Du)[Du] = {
          on: DD,
          seconds: JD
        }, (0, Cd.e)(this, fu)[fu](eD.Yc.Prefs, Yd(DD, JD)), DD && (0, Cd.e)(this, Ad)[Ad] && (0, Cd.e)(this, tu)[tu]()
      }
      control(DD) {
        const JD = function(DD) {
          return new Uint8Array([DD, 0, 0, 0])
        }(DD);
        if (gd.has(DD)) {
          if (!(0, Cd.e)(this, Od)[Od]) return (0, Cd.e)(this, Pd)[Pd] ? void(0, Cd.e)(this, fu)[fu](eD.Yc.Control, JD) : ((0, Cd.e)(this, Fu)[Fu] = JD, void(0, Cd.e)(this, tu)[tu]());
          this.deps.failed(od)
        } else(0, Cd.e)(this, Qd)[Qd] || this.deps.coreCommand(eD.Yc.Control, JD)
      }
      session(DD) {
        (0, Cd.e)(this, Ju)[Ju] = DD, (0, Cd.e)(this, uu)[uu](DD)
      }
      filePartDone(DD, JD) {
        (0, Cd.e)(this, fu)[fu](eD.Yc.FilePartDone, function(DD, JD) {
          const FD = new Uint8Array(8),
            kD = new DataView(FD.buffer);
          return kD.setUint32(0, DD, !0), kD.setUint32(4, JD, !0), FD
        }(DD, JD))
      }
      fileDone(DD) {
        return (0, Cd.e)(this, fu)[fu](eD.Yc.FileDone, function(DD) {
          const JD = new Uint8Array(4);
          return new DataView(JD.buffer).setUint32(0, DD, !0), JD
        }(DD)), (0, Cd.e)(this, hu)[hu]()
      }
      saveEdited(DD) {
        return (0, Cd.e)(this, pu)[pu]("saveEdited"), (0, Cd.e)(this, du)[du].start(DD)
      }
      afterFrame() {
        if (!(0, Cd.e)(this, Pd)[Pd]) return;
        "read" === (0, Cd.e)(this, du)[du].beforeRecorderStep() && (0, Cd.e)(this, hu)[hu]();
        const DD = (0, Cd.e)(this, Xd)[Xd];
        (0, Cd.e)(this, Xd)[Xd] = null;
        const JD = (0, Cd.e)(this, Pd)[Pd],
          FD = (0, Cd.e)(this, ld)[ld];
        if (!JD || !FD) return void(null === DD || void 0 === DD || DD.resolve((0, Cd.e)(this, Od)[Od] ? "trapped" : "ej"));
        const {
          core: kD
        } = this.deps, sD = kD.SDD(2);
        let UD, xD, dD, uD, pD = 0,
          zD = 0;
        if (0 !== sD) {
          var jD, tD;
          const DD = (0, Cd.e)(this, cu)[cu]();
          pD = null !== (jD = DD[sD >>> 2]) && void 0 !== jD ? jD : 0, zD = null !== (tD = DD[1 + (sD >>> 2)]) && void 0 !== tD ? tD : 0
        }
        try {
          if (zD > 0) {
            const DD = JD.feed(zD);
            0 !== DD && (0, Cd.e)(this, Cu)[Cu](FD).set((0, Cd.e)(this, Iu)[Iu]().subarray(pD, pD + zD), DD)
          }
          UD = JD.step(), xD = JD.vJD(), dD = JD.PJD(), uD = JD.lJD()
        } catch (eD) {
          if (!(0, Cd.e)(this, Tu)[Tu](eD)) throw null === DD || void 0 === DD || DD.resolve("ej"), eD;
          return void(null === DD || void 0 === DD || DD.resolve("trapped"))
        }
        if (UD > 0) {
          const DD = kD.BDD(2, UD);
          0 !== DD && (0, Cd.e)(this, Iu)[Iu]().set((0, Cd.e)(this, Cu)[Cu](FD).subarray(xD, xD + UD), DD)
        }
        if (dD > 0) {
          (0, Cd.e)(this, ku)[ku] = [];
          try {
            this.deps.events(new Uint8Array(FD.buffer, uD, dD), FD)
          } catch (eD) {
            throw null === DD || void 0 === DD || DD.resolve("ej"), eD
          } finally {
            const DD = (0, Cd.e)(this, ku)[ku];
            (0, Cd.e)(this, ku)[ku] = null;
            for (const [JD, FD] of DD)(0, Cd.e)(this, fu)[fu](JD, FD)
          }
        }
        if (!(0, Cd.e)(this, zu)[zu]() && !(0, Cd.e)(this, ju)[ju]()) return (0, Cd.e)(this, nu)[nu](), void(null === DD || void 0 === DD || DD.resolve("ej"));
        null === DD || void 0 === DD || DD.resolve((0, Cd.e)(this, Su)[Su]())
      }
      dispose() {
        (0, Cd.e)(this, Qd)[Qd] = !0, (0, Cd.e)(this, nu)[nu]()
      }
    }

    function mu(DD) {
      (0, Cd.e)(this, fu)[fu](eD.Yc.Session, function(DD) {
        const JD = new TextEncoder,
          FD = JD.encode(DD.game).subarray(0, 65535),
          kD = JD.encode(DD.lobby).subarray(0, 65535),
          sD = new Uint8Array(22 + FD.length + 2 + kD.length),
          UD = new DataView(sD.buffer);
        UD.setFloat64(0, DD.unixMs, !0), UD.setBigUint64(8, BigInt.asUintN(64, DD.session), !0), UD.setUint8(16, DD.lobbyType);
        let xD = 20;
        for (const dD of [FD, kD]) UD.setUint16(xD, dD.length, !0), sD.set(dD, xD + 2), xD += 2 + dD.length;
        return sD
      }({
        ...DD,
        unixMs: this.deps.unixNow()
      }))
    }

    function Ku(DD) {
      false
    }

    function Eu() {
      var DD, JD;
      return null !== (DD = null === (JD = (0, Cd.e)(this, Du)[Du]) || void 0 === JD ? void 0 : JD.on) && void 0 !== DD && DD
    }

    function Yu() {
      const DD = (0, Cd.e)(this, Pd)[Pd];
      let JD = !0;
      if (DD) try {
        JD = DD.busy()
      } catch (FD) {
        if (!(0, Cd.e)(this, Tu)[Tu](FD)) throw FD
      }
      return JD || (0, Cd.e)(this, du)[du].active
    }
    async function Mu() {
      !(0, Cd.e)(this, Qd)[Qd] && this.deps.allowed() ? await (0, Cd.e)(this, eu)[eu]() : (0, Cd.e)(this, Fu)[Fu] = null
    }

    function Nu() {
      return (0, Cd.e)(this, Od)[Od] || (0, Cd.e)(this, Qd)[Qd] ? Promise.resolve(!1) : (0, Cd.e)(this, Pd)[Pd] ? Promise.resolve(!0) : ((0, Cd.e)(this, wd)[wd] ??= (0, Cd.e)(this, yu)[yu](), (0, Cd.e)(this, wd)[wd])
    }
    async function au() {
      let DD = !1;
      try {
        return DD = await (0, Cd.e)(this, Gu)[Gu](), DD
      } finally {
        DD || ((0, Cd.e)(this, Fu)[Fu] = null), (0, Cd.e)(this, wd)[wd] = null
      }
    }

    function Ru() {
      if (!(0, Cd.e)(this, Pd)[Pd]) return Promise.resolve((0, Cd.e)(this, Od)[Od] ? "trapped" : "ej");
      if (!(0, Cd.e)(this, Xd)[Xd]) {
        let DD = () => {};
        const JD = new Promise((JD => {
          DD = JD
        }));
        (0, Cd.e)(this, Xd)[Xd] = {
          promise: JD,
          resolve: DD
        }
      }
      return (0, Cd.e)(this, Xd)[Xd].promise
    }

    function Hu(DD) {
      const JD = (0, Cd.e)(this, Xd)[Xd];
      (0, Cd.e)(this, Xd)[Xd] = null, null === JD || void 0 === JD || JD.resolve(DD)
    }
    async function ou() {
      let DD = (0, Cd.e)(this, vd)[vd];
      if (!DD) {
        const JD = (0, Cd.e)(this, Wd)[Wd];
        try {
          DD = await this.deps.load()
        } catch (FD) {
          return JD === (0, Cd.e)(this, Wd)[Wd] && await (0, Cd.e)(this, Zu)[Zu](FD), !1
        }
        if (JD !== (0, Cd.e)(this, Wd)[Wd]) return this.deps.unload(), !1;
        const kD = DD,
          sD = (0, Cd.e)(this, bu)[bu]((() => kD.ZDD()));
        if (void 0 === sD) return !1;
        const UD = this.deps.core.VDD();
        if (sD !== UD) return await (0, Cd.e)(this, Zu)[Zu](new Error(`recorder port version ${sD}, the core's ${UD}`)), !1;
        (0, Cd.e)(this, vd)[vd] = DD
      }
      const JD = DD;
      try {
        if (!(0, Cd.e)(this, bu)[bu]((() => ((0, Cd.e)(this, Pd)[Pd] = new JD.OJD, (0, Cd.e)(this, ld)[ld] = JD.oJD(), !0)))) return !1;
        (0, Cd.e)(this, Lu)[Lu]();
        const DD = (0, Cd.e)(this, Fu)[Fu];
        return (0, Cd.e)(this, Fu)[Fu] = null, DD && (0, Cd.e)(this, fu)[fu](eD.Yc.Control, DD), (0, Cd.e)(this, Bu)[Bu]()
      } catch (FD) {
        return (0, Cd.e)(this, nu)[nu](), await (0, Cd.e)(this, Zu)[Zu](FD), !1
      }
    }

    function gu() {
      return this.deps.core.LDD(0), 1 === this.deps.core.LDD(1) || ((0, Cd.e)(this, nu)[nu](), this.deps.failed(Hd), !1)
    }

    function vu() {
      (0, Cd.e)(this, Du)[Du] && (0, Cd.e)(this, fu)[fu](eD.Yc.Prefs, Yd((0, Cd.e)(this, Du)[Du].on, (0, Cd.e)(this, Du)[Du].seconds)), (0, Cd.e)(this, Ju)[Ju] && (0, Cd.e)(this, uu)[uu]((0, Cd.e)(this, Ju)[Ju])
    }

    function Pu() {
      return Rd({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var DD, JD;
          return null !== (DD = null === (JD = (0, Cd.e)(this, Du)[Du]) || void 0 === JD ? void 0 : JD.seconds) && void 0 !== DD ? DD : 0
        },
        trapped: () => (0, Cd.e)(this, Od)[Od],
        busy: () => (0, Cd.e)(this, ju)[ju](),
        loadInFlight: () => (0, Cd.e)(this, wd)[wd],
        ue: () => (0, Cd.e)(this, Qd)[Qd],
        unload: () => {
          (0, Cd.e)(this, nu)[nu]()
        },
        load: () => (0, Cd.e)(this, eu)[eu]()
      })
    }

    function lu(DD, JD) {
      (0, Cd.e)(this, ku)[ku] ? (0, Cd.e)(this, ku)[ku].push([DD, JD]): (0, Cd.e)(this, Vu)[Vu](((FD, kD) => {
        const sD = FD.gJD(JD.length);
        0 !== sD && (new Uint8Array(kD.buffer, sD, JD.length).set(JD), FD.command(DD, JD.length))
      }))
    }

    function Ou() {
      (0, Cd.e)(this, Wd)[Wd]++, (0, Cd.e)(this, ru)[ru]("ej"), (0, Cd.e)(this, du)[du].stop(), this.deps.core.LDD(0), (0, Cd.e)(this, qu)[qu](), (0, Cd.e)(this, Od)[Od] || ((0, Cd.e)(this, vd)[vd] = null, this.deps.unload())
    }

    function Qu() {
      (0, Cd.e)(this, Vu)[Vu]((DD => {
        DD.free()
      })), (0, Cd.e)(this, Pd)[Pd] = null, (0, Cd.e)(this, ld)[ld] = null, (0, Cd.e)(this, xu)[xu] = null
    }

    function Xu() {
      var DD;
      const JD = this.deps.coreBuffer();
      return (null === (DD = (0, Cd.e)(this, su)[su]) || void 0 === DD ? void 0 : DD.buffer) !== JD && ((0, Cd.e)(this, su)[su] = new Uint8Array(JD)), (0, Cd.e)(this, su)[su]
    }

    function wu() {
      var DD;
      const JD = this.deps.coreBuffer();
      return (null === (DD = (0, Cd.e)(this, Uu)[Uu]) || void 0 === DD ? void 0 : DD.buffer) !== JD && ((0, Cd.e)(this, Uu)[Uu] = new Uint32Array(JD, 0, JD.byteLength >>> 2)), (0, Cd.e)(this, Uu)[Uu]
    }

    function Wu(DD) {
      var JD;
      const FD = DD.buffer;
      return (null === (JD = (0, Cd.e)(this, xu)[xu]) || void 0 === JD ? void 0 : JD.buffer) !== FD && ((0, Cd.e)(this, xu)[xu] = new Uint8Array(FD)), (0, Cd.e)(this, xu)[xu]
    }
    async function Au(DD) {
      await this.deps.staleOr(DD, (() => {
        this.deps.failed(Hd)
      }))
    }

    function Dp(DD) {
      const JD = (0, Cd.e)(this, Pd)[Pd],
        FD = (0, Cd.e)(this, ld)[ld];
      if (JD && FD) return (0, Cd.e)(this, bu)[bu]((() => DD(JD, FD)))
    }

    function Jp(DD) {
      if (!(0, Cd.e)(this, Od)[Od]) try {
        return DD()
      } catch (JD) {
        if (!(0, Cd.e)(this, Tu)[Tu](JD)) throw JD;
        return
      }
    }

    function Fp(DD) {
      return DD instanceof WebAssembly.RuntimeError && ((0, Cd.e)(this, Od)[Od] = !0, (0, Cd.e)(this, Pd)[Pd] = null, (0, Cd.e)(this, ld)[ld] = null, (0, Cd.e)(this, xu)[xu] = null, (0, Cd.e)(this, vd)[vd] = null, (0, Cd.e)(this, Fu)[Fu] = null, (0, Cd.e)(this, ru)[ru]("trapped"), this.deps.core.LDD(0), (0, Cd.e)(this, du)[du].stop(), this.deps.crash(this.deps.markTrapped(DD)), this.deps.failed(od), !0)
    }
    var kp = FD(55330);
    const sp = new Map([
      ["skyblock", () => FD.e(70).then((() => FD(66303)))]
    ]);

    function Up(DD) {
      const JD = sp.get(DD);
      return JD ? JD().then((() => {
        const JD = (0, kp.d)(DD);
        if (!JD) throw new Error(`${DD}'s replay hook module registered no hook`);
        return JD
      })) : null
    }
    class xp {
      constructor(DD) {
        this.deps = DD, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(DD) {
        if (this.pending.clear(), DD === this.game && null !== this.hook) return void(this.all = !0);
        const JD = ++this.generation;
        this.game = DD, this.hook = null, this.all = !1;
        const FD = this.deps.loadHook(DD);
        null === FD || void 0 === FD || FD.then((DD => {
          JD === this.generation && (this.hook = DD, this.all = !0)
        }), (DD => {
          JD === this.generation && this.deps.onError(DD)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(DD) {
        null === this.hook || this.all || this.pending.set(DD, !0)
      }
      entityInfoChanged(DD) {
        null === this.hook || this.all || this.pending.has(DD) || this.pending.set(DD, !1)
      }
      flush(DD) {
        const {
          hook: JD
        } = this;
        if (null === JD || !DD || !this.all && 0 === this.pending.size) return;
        const FD = this.deps.cmd();
        if (null === FD) return;
        const {
          api: kD
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: DD,
            count: JD
          } = FU(kD, this.ids);
          this.ids = DD;
          for (let FD = 0; FD < JD; FD++) this.pending.set(DD[FD], !0)
        }
        const sD = this.ids = kU(this.ids, this.pending.size);
        let UD = 0;
        for (const pD of this.pending.keys()) sD[UD++] = pD;
        const xD = [],
          dD = sU(kD, sD, UD, ((DD, JD) => {
            null !== JD && xD.push({
              serverId: DD,
              info: JD,
              spawned: !0 === this.pending.get(DD)
            })
          }));
        if (dD) {
          this.pending.clear();
          for (const {
              serverId: DD,
              info: kD,
              spawned: sD
            }
            of xD) try {
            JD(kD, {
              setFacingTolerance: JD => {
                null === JD && sD || Is(FD, DD, JD) || this.pending.set(DD, sD)
              }
            })
          } catch (uD) {
            this.deps.onError(uD)
          }
        }
      }
    }
    var dp = (0, Zd.d)("bindings"),
      pp = (0, Zd.d)("module"),
      zp = (0, Zd.d)("memory"),
      jp = (0, Zd.d)("trapped"),
      tp = (0, Zd.d)("generation"),
      ep = (0, Zd.d)("loading"),
      yp = (0, Zd.d)("lend"),
      hp = (0, Zd.d)("givenUp"),
      rp = (0, Zd.d)("afterSave"),
      Gp = (0, Zd.d)("opens"),
      Bp = (0, Zd.d)("saveAskedAt"),
      Lp = (0, Zd.d)("unload"),
      Sp = (0, Zd.d)("dropModule"),
      fp = (0, Zd.d)("loadFailed"),
      np = (0, Zd.d)("saveReadsBody"),
      qp = (0, Zd.d)("command"),
      Ip = (0, Zd.d)("call"),
      cp = (0, Zd.d)("guard"),
      Cp = (0, Zd.d)("trapOn");
    class Zp {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, Cp, {
          value: Yp
        }), Object.defineProperty(this, cp, {
          value: Ep
        }), Object.defineProperty(this, Ip, {
          value: Kp
        }), Object.defineProperty(this, qp, {
          value: mp
        }), Object.defineProperty(this, np, {
          get: ip,
          set: void 0
        }), Object.defineProperty(this, fp, {
          value: Tp
        }), Object.defineProperty(this, Sp, {
          value: bp
        }), Object.defineProperty(this, Lp, {
          value: Vp
        }), Object.defineProperty(this, dp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jp, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tp, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ep, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, yp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gp, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Bp, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Cd.e)(this, pp)[pp] && null === (0, Cd.e)(this, rp)[rp]
      }
      async open(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Cd.e)(this, jp)[jp]) return eD.fd.ModuleTrap;
        let kD = (0, Cd.e)(this, dp)[dp];
        if (!kD) {
          const DD = (0, Cd.e)(this, tp)[tp];
          (0, Cd.e)(this, ep)[ep]++;
          try {
            kD = await this.deps.load()
          } catch (UD) {
            return (0, Cd.e)(this, ep)[ep]--, DD !== (0, Cd.e)(this, tp)[tp] ? "stopped" : (0, Cd.e)(this, fp)[fp](UD, JD)
          }
          if ((0, Cd.e)(this, ep)[ep]--, DD !== (0, Cd.e)(this, tp)[tp]) return (0, Cd.e)(this, dp)[dp] || 0 !== (0, Cd.e)(this, ep)[ep] || (0, Cd.e)(this, jp)[jp] || this.deps.unload(), "stopped";
          if ((0, Cd.e)(this, jp)[jp]) return eD.fd.ModuleTrap;
          const FD = kD.ZDD(),
            sD = this.deps.core.VDD();
          if (FD !== sD) return (0, Cd.e)(this, fp)[fp](new Error(`replay port version ${FD}, the core's ${sD}`), JD);
          (0, Cd.e)(this, dp)[dp] = kD
        }
        if (!(0, Cd.e)(this, pp)[pp]) {
          const DD = kD;
          if (!(0, Cd.e)(this, cp)[cp]((() => {
              (0, Cd.e)(this, pp)[pp] = new DD.QJD, (0, Cd.e)(this, zp)[zp] = DD.XJD()
            }))) return eD.fd.ModuleTrap
        }
        let sD = !1;
        return (0, Cd.e)(this, Ip)[Ip](((JD, kD) => {
          null !== (0, Cd.e)(this, rp)[rp] && JD.step(0, 0);
          const UD = JD.stage(DD.length);
          0 !== UD && (new Uint8Array(kD.buffer, UD, DD.length).set(DD), JD.open(), null !== FD && JD.wJD(FD), (0, Cd.e)(this, hp)[hp] = (0, Cd.e)(this, yp)[yp], (0, Cd.e)(this, rp)[rp] = null, (0, Cd.e)(this, Gp)[Gp]++, sD = !0)
        })) ? sD ? "opening" : eD.fd.TooLarge : eD.fd.ModuleTrap
      }
      beforeFrame(DD) {
        const JD = (0, Cd.e)(this, pp)[pp],
          FD = (0, Cd.e)(this, zp)[zp];
        if (!JD || !FD || null !== (0, Cd.e)(this, rp)[rp]) return;
        const {
          core: kD
        } = this.deps, sD = kD.cDD(DD);
        if (sD < 0) return;
        const UD = Math.floor(sD);
        let xD, dD;
        try {
          xD = JD.step(UD, sD - UD), dD = JD.vJD()
        } catch (pD) {
          return void(0, Cd.e)(this, Cp)[Cp](pD)
        }
        const uD = kD.BDD(1, xD);
        if (0 === uD) {
          const DD = (0, Cd.e)(this, Ip)[Ip]((DD => {
            DD.close()
          }));
          if (!DD) return;
          return (0, Cd.e)(this, np)[np] ? (0, Cd.e)(this, rp)[rp] = "drop" : (0, Cd.e)(this, Sp)[Sp](), void kD.IDD(eD.fd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), uD, xD).set(new Uint8Array(FD.buffer, dD, xD))
      }
      play() {
        (0, Cd.e)(this, qp)[qp]((DD => {
          DD.play()
        }))
      }
      pause() {
        (0, Cd.e)(this, qp)[qp]((DD => {
          DD.pause()
        }))
      }
      seek(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Cd.e)(this, qp)[qp]((FD => {
          FD.seek(DD, JD)
        }))
      }
      setMark(DD, JD) {
        return (0, Cd.e)(this, qp)[qp]((FD => {
          FD.WJD(DD, JD)
        }))
      }
      addKeyframe(DD, JD) {
        return (0, Cd.e)(this, qp)[qp]((FD => {
          FD.AJD(DD[0], DD[1], DD[2], JD[0], JD[1], JD[2])
        }))
      }
      setKeyframe(DD, JD) {
        return (0, Cd.e)(this, qp)[qp]((FD => {
          FD.DFD(DD, JD)
        }))
      }
      moveKeyframe(DD, JD) {
        return (0, Cd.e)(this, qp)[qp]((FD => {
          FD.JFD(DD, JD)
        }))
      }
      deleteKeyframes(DD, JD) {
        return (0, Cd.e)(this, qp)[qp]((FD => {
          FD.kFD(DD, JD)
        }))
      }
      crop(DD, JD) {
        return null === (0, Cd.e)(this, yp)[yp] && (0, Cd.e)(this, qp)[qp]((FD => {
          FD.crop(DD, JD)
        }))
      }
      beginSave() {
        const DD = (0, Cd.e)(this, Bp)[Bp];
        if ((0, Cd.e)(this, Bp)[Bp] = null, null !== DD && DD !== (0, Cd.e)(this, Gp)[Gp]) return null;
        let JD = 0,
          FD = null;
        if ((0, Cd.e)(this, Ip)[Ip](((DD, kD) => {
            JD = DD.save(), 0 !== JD && (FD = new Uint8Array(kD.buffer, DD.sFD(), DD.xFD()).slice())
          })), 0 === JD || !FD) return null;
        const kD = {
          headLen: JD,
          editState: FD,
          givenUp: () => (0, Cd.e)(this, hp)[hp] === kD,
          head: (DD, JD) => {
            if ((0, Cd.e)(this, yp)[yp] !== kD || !(0, Cd.e)(this, np)[np]) return null;
            let FD = null;
            return (0, Cd.e)(this, Ip)[Ip](((kD, sD) => {
              const UD = kD.dFD();
              0 !== UD && DD >= 0 && JD >= 0 && DD + JD <= UD && (FD = new Uint8Array(sD.buffer, kD.uFD() + DD, JD))
            })), FD
          },
          end: () => {
            if ((0, Cd.e)(this, yp)[yp] !== kD) return;
            (0, Cd.e)(this, yp)[yp] = null, (0, Cd.e)(this, hp)[hp] = null, (0, Cd.e)(this, Ip)[Ip]((DD => {
              DD.pFD()
            }));
            const DD = (0, Cd.e)(this, rp)[rp];
            (0, Cd.e)(this, rp)[rp] = null, "unload" === DD ? (0, Cd.e)(this, Lp)[Lp]() : "drop" === DD && (0, Cd.e)(this, Sp)[Sp]()
          }
        };
        return (0, Cd.e)(this, yp)[yp] = kD, kD
      }
      askSave() {
        (0, Cd.e)(this, Bp)[Bp] = (0, Cd.e)(this, Gp)[Gp]
      }
      setSpeed(DD) {
        (0, Cd.e)(this, qp)[qp]((JD => {
          JD.zFD(DD)
        }))
      }
      setCameraMode(DD) {
        (0, Cd.e)(this, qp)[qp]((JD => {
          JD.jFD(DD)
        }))
      }
      close() {
        (0, Cd.e)(this, qp)[qp]((DD => {
          DD.close()
        }))
      }
      stop() {
        (0, Cd.e)(this, tp)[tp]++, (0, Cd.e)(this, np)[np] && ((0, Cd.e)(this, Ip)[Ip]((DD => {
          DD.close()
        })), (0, Cd.e)(this, pp)[pp]) ? (0, Cd.e)(this, rp)[rp] = "unload" : (0, Cd.e)(this, Lp)[Lp]()
      }
    }

    function Vp() {
      (0, Cd.e)(this, Sp)[Sp](), (0, Cd.e)(this, jp)[jp] || ((0, Cd.e)(this, dp)[dp] = null, this.deps.unload())
    }

    function bp() {
      (0, Cd.e)(this, Ip)[Ip]((DD => {
        DD.free()
      })), (0, Cd.e)(this, pp)[pp] = null, (0, Cd.e)(this, zp)[zp] = null
    }
    async function Tp(DD, JD) {
      return await this.deps.staleOr(DD, (() => {}), {
        beforeReload: JD
      }) ? "reloading" : eD.fd.ModuleLoad
    }

    function ip() {
      return null !== (0, Cd.e)(this, yp)[yp] && (0, Cd.e)(this, hp)[hp] !== (0, Cd.e)(this, yp)[yp]
    }

    function mp(DD) {
      return null === (0, Cd.e)(this, rp)[rp] && (0, Cd.e)(this, Ip)[Ip](DD)
    }

    function Kp(DD) {
      const JD = (0, Cd.e)(this, pp)[pp],
        FD = (0, Cd.e)(this, zp)[zp];
      return !(!JD || !FD) && (0, Cd.e)(this, cp)[cp]((() => {
        DD(JD, FD)
      }))
    }

    function Ep(DD) {
      if ((0, Cd.e)(this, jp)[jp]) return !1;
      try {
        return DD(), !0
      } catch (JD) {
        return (0, Cd.e)(this, Cp)[Cp](JD), !1
      }
    }

    function Yp(DD) {
      if (!(DD instanceof WebAssembly.RuntimeError)) throw DD;
      (0, Cd.e)(this, jp)[jp] = !0, (0, Cd.e)(this, pp)[pp] = null, (0, Cd.e)(this, zp)[zp] = null, (0, Cd.e)(this, dp)[dp] = null, this.deps.crash(this.deps.markTrapped(DD)), this.deps.core.IDD(eD.fd.ModuleTrap)
    }
    var Mp = FD(9263),
      Np = FD(44184);
    const ap = "[bloxd-wasm-client]";
    const Rp = String(Fd);

    function Hp(DD) {
      return null === DD || DD === Rp ? void 0 : DD
    }

    function op(DD) {
      var JD, FD, kD, sD, UD, xD, uD;
      switch (DD.what) {
        case eD.ld.FlyingText: {
          let JD;
          try {
            JD = JSON.parse(DD.contentJson)
          } catch (pD) {
            return void console.warn(`${ap} a replay's flying text isn't JSON`, pD)
          }
          dD.h.zj("forceFlyingMiddleMessage", {
            content: JD,
            lk: DD.lk,
            angle: DD.angle,
            Ok: DD.Ok
          });
          break
        }
        case eD.ld.PlayerKilled:
          (0, Np.f)({
            kind: "killed",
            body: {
              deadEId: null !== (JD = Hp(DD.dead)) && void 0 !== JD ? JD : "",
              killerEId: Hp(DD.killer),
              withItem: null !== (FD = DD.withItem) && void 0 !== FD ? FD : "",
              killstreak: DD.killstreak
            }
          });
          break;
        case eD.ld.Killfeed:
          (0, Np.f)({
            kind: "custom",
            body: {
              killer: {
                eId: Hp(DD.killerId),
                name: null !== (kD = DD.killerName) && void 0 !== kD ? kD : void 0,
                colour: null !== (sD = DD.killerColour) && void 0 !== sD ? sD : void 0
              },
              victim: {
                eId: Hp(DD.victimId),
                name: null !== (UD = DD.victimName) && void 0 !== UD ? UD : void 0,
                colour: null !== (xD = DD.victimColour) && void 0 !== xD ? xD : void 0
              },
              withItem: null !== (uD = DD.withItem) && void 0 !== uD ? uD : ""
            }
          })
      }
    }
    const gp = "[bloxd-wasm-client]";

    function vp(DD) {
      if (void 0 === DD || null === DD || "" === DD) return null;
      const JD = Number(DD);
      return Number.isInteger(JD) && JD > Fd && JD <= 2147483647 ? JD : null
    }

    function Pp(DD) {
      return {
        id: vp(DD.eId),
        name: "string" === typeof DD.name ? DD.name : null,
        colour: "string" === typeof DD.colour ? DD.colour : null
      }
    }

    function lp(DD) {
      const JD = (0, td.l)(zU.tc.PlayerKilled, (JD => {
          var FD, kD;
          const sD = (0, jd.e)(JD);
          if (!(0, jd.b)(sD)) return;
          const {
            deadEId: UD,
            killerEId: xD,
            withItem: dD,
            killstreak: uD
          } = sD;
          DD.recordPlayerKilled(null !== (FD = vp(UD)) && void 0 !== FD ? FD : Fd, null !== (kD = vp(xD)) && void 0 !== kD ? kD : Fd, "number" === typeof uD ? uD : 0, "string" === typeof dD ? dD : "")
        })),
        FD = (0, td.l)(zU.tc.CustomKillfeed, (JD => {
          const FD = (0, jd.e)(JD);
          if (!(0, jd.b)(FD) || !(0, jd.b)(FD.killer) || !(0, jd.b)(FD.victim)) return;
          const {
            killer: kD,
            victim: sD,
            withItem: UD
          } = FD;
          DD.recordKillfeed(Pp(kD), Pp(sD), "string" === typeof UD ? UD : null)
        }));
      return () => {
        JD(), FD()
      }
    }

    function Op(DD) {
      let JD = null;
      const FD = () => {
        const {
          enableClipping: FD,
          clipDurationSeconds: kD
        } = XF.e.get("clientEscMenuOptions"), sD = `${FD}:${kD}`;
        sD !== JD && (JD = sD, DD.recorder.setPrefs(FD, kD))
      };
      return FD(), (0, dD.j)("appManagerUpdated|clientEscMenuOptions", FD)
    }
    const Qp = "replayModule",
      Xp = "recorderModule",
      wp = 64 << 20;

    function Wp(DD, JD, FD) {
      return function() {
        return DD.isStopped ? FD : JD(...arguments)
      }
    }
    const Ap = {
      open: () => Promise.reject(new Error(lx.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Dz() {
      return FD.e(92).then((() => FD(66288)))
    }

    function Jz(DD) {
      (0, lx.i)({
        text: DD,
        type: "Error"
      })
    }
    class Fz {
      constructor(DD) {
        this.deps = DD, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: JD,
          api: kD,
          core: sD
        } = DD, xD = () => DD.memory().buffer, dD = () => JD.isStopped ? null : JD.rings.cmd, uD = Wp(JD, ((DD, JD) => sD.BDD(DD, JD)), 0), pD = () => sD.VDD();
        let zD = null;
        this.replay = new Zp({
          core: {
            cDD: Wp(JD, (DD => sD.cDD(DD)), -1),
            BDD: uD,
            VDD: pD,
            IDD: Wp(JD, (DD => {
              sD.IDD(DD)
            }), void 0)
          },
          coreBuffer: xD,
          load: async () => (zD = await FD.e(93).then((() => FD(66296))), zD.loadReplayModule()),
          unload: () => {
            var DD;
            null === (DD = zD) || void 0 === DD || DD.unloadReplayModule()
          },
          markTrapped: DD => zD ? zD.markReplayTrapped(DD) : new Error(String(DD)),
          staleOr: (JD, FD, kD) => DD.staleOr(Qp, JD, FD, kD),
          crash: JD => {
            DD.reportFault(Qp, JD)
          }
        });
        let jD = null;
        this.recorder = new iu({
          core: {
            LDD: Wp(JD, (DD => sD.LDD(DD)), 0),
            SDD: Wp(JD, (DD => sD.SDD(DD)), 0),
            BDD: uD,
            VDD: pD
          },
          coreCommand: (DD, JD) => {
            var FD, kD;
            return null !== (FD = null === (kD = dD()) || void 0 === kD ? void 0 : kD.writeCmd(DD, 0, JD)) && void 0 !== FD && FD
          },
          coreBuffer: xD,
          load: async () => (jD = await Dz(), jD.loadRecorderModule()),
          prefetch: () => {
            Dz().then((DD => DD.prefetchRecorderModule())).catch((DD => {
              console.warn(`${gp} the recorder module didn't prefetch, so a save loads it:`, DD)
            }))
          },
          unload: () => {
            var DD;
            null === (DD = jD) || void 0 === DD || DD.unloadRecorderModule()
          },
          markTrapped: DD => jD ? jD.markRecorderTrapped(DD) : new Error(String(DD)),
          memoryBytes: () => {
            var DD, JD;
            return null !== (DD = null === (JD = jD) || void 0 === JD ? void 0 : JD.recorderMemoryBytes()) && void 0 !== DD ? DD : 0
          },
          staleOr: (JD, FD) => DD.staleOr(Xp, JD, FD),
          crash: JD => {
            DD.reportFault(Xp, JD)
          },
          allowed: () => !0 === DD.options.get("canRecordReplays"),
          failed: DD => {
            this.runtime.recorder.stopped(), Jz(DD)
          },
          events: (DD, JD) => {
            this.runtime.recorderEvents(DD, JD)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Jz,
          unixNow: () => Date.now()
        });
        const tD = new Jd({
          core: {
            gDD: Wp(JD, (DD => sD.gDD(DD)), 0),
            nDD: Wp(JD, (() => {
              sD.nDD()
            }), void 0),
            Ot: Wp(JD, (() => sD.Ot()), 0),
            CDD: Wp(JD, (() => sD.CDD()), 0)
          },
          buffer: xD,
          apiView: () => kD.apiView,
          cmd: dD,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new xp({
          api: kD,
          cmd: dD,
          loadHook: Up,
          onError: DD => {
            console.warn(`${gp} the recorded game's replay hooks:`, DD)
          }
        });
        const eD = new zd({
          client: tD,
          buffer: xD,
          setHoldDraws: DD => {
            JD.setHoldDraws(DD)
          },
          notify: lx.i,
          onRecorderState: () => {
            var DD;
            null === (DD = (0, Qx.e)()) || void 0 === DD || DD.recorderChanged()
          },
          onViewerChange: () => {
            var DD;
            null === (DD = (0, Qx.e)()) || void 0 === DD || DD.viewerChanged()
          },
          onReplayOption: JD => {
            ! function(DD, JD) {
              var FD, kD;
              const sD = zU.Bb[JD.key];
              if (void 0 === sD) return;
              let UD = null !== (FD = JD.value) && void 0 !== FD ? FD : JSON.parse(JSON.stringify(null !== (kD = Mp.d[sD]) && void 0 !== kD ? kD : null));
              if (null !== JD.value && JD.key < zU.cc.Environment && "string" === typeof UD) try {
                UD = JSON.parse(UD)
              } catch (xD) {
                return void console.warn(`${ap} a replay's ${sD} isn't JSON`, xD)
              }
              DD.applyNewClientOptions({
                [sD]: UD
              })
            }(DD.options, JD)
          },
          onReplayUiEvent: op,
          onReplayOpened: JD => {
            this.entityHooks.opened((0, UD.cc)(JD)), DD.replayShaderPack(JD)
          },
          meshPending: () => {
            var DD, FD;
            return null !== (DD = null === (FD = JD.lastHeader) || void 0 === FD ? void 0 : FD.renderPending) && void 0 !== DD ? DD : 0
          },
          viewerOpen: Ox.b,
          download: DD => {
            (0, vx.n)(DD)
          },
          canDownload: vx.m
        });
        this.runtime = eD, kD.replay = eD.sink, (0, Qx.t)(eD);
        const yD = new hd({
          live: () => {
            var DD;
            return !JD.isStopped && !0 === (null === (DD = eD.currentViewer) || void 0 === DD ? void 0 : DD.inPlayback)
          },
          cmd: dD,
          dragScale: Id
        });
        this.freecam = yD, (0, Qx.q)(yD), this.recordedOptions = function(DD, JD) {
          const FD = zU.Bb,
            kD = FD.map(((FD, kD) => JD.subscribe(FD, (JD => {
              DD.setOption(kD, JD)
            }))));
          return {
            sendAll() {
              DD.setAllOptions(FD.map((DD => JD.get(DD))))
            },
            stop() {
              for (const DD of kD) DD()
            }
          }
        }(eD.recorder, DD.options), this.stops = [(0, SU.n)((DD => {
          yD.flush();
          try {
            this.replay.beforeFrame(DD)
          } catch (JD) {
            this.deps.reportFault("replayFrame", JD)
          }
        })), (0, SU.y)(((DD, JD) => {
          try {
            this.recorder.afterFrame(), JD && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (FD) {
            this.deps.reportFault("recorderFrame", FD)
          }
          try {
            eD.afterFrame(DD)
          } catch (FD) {
            this.deps.reportFault("replayRuntime", FD)
          }
        })), Op(eD), () => {
          this.recordedOptions.stop()
        }, lp(eD.recorder), (0, ed.k)((DD => {
          let {
            action: JD,
            down: FD
          } = DD;
          var kD;
          FD && (null === (kD = (0, Qx.e)()) || void 0 === kD || kD.keyDown(JD))
        }))];
        const hD = () => {
          const DD = eD.currentViewer;
          return !0 === (null === DD || void 0 === DD ? void 0 : DD.isOpen) ? DD : null
        };
        (0, Px.d)({
          open: (DD, JD) => this.open(DD, JD),
          replayKey: () => {
            var DD, JD;
            return null !== (DD = null === (JD = hD()) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : null
          },
          maxBytes: wp,
          saveRefusal: () => {
            var DD, JD;
            return null !== (DD = null === (JD = hD()) || void 0 === JD ? void 0 : JD.saveRefusal) && void 0 !== DD ? DD : null
          },
          encode: () => {
            var DD, JD;
            return null !== (DD = null === (JD = hD()) || void 0 === JD ? void 0 : JD.save()) && void 0 !== DD ? DD : Promise.resolve(null)
          },
          fileHandle: () => {
            var DD, JD;
            return null !== (DD = null === (JD = eD.currentViewer) || void 0 === JD ? void 0 : JD.fileHandle) && void 0 !== DD ? DD : null
          },
          markSaved: (DD, JD) => {
            var FD;
            null === (FD = eD.currentViewer) || void 0 === FD || FD.markSaved(DD, JD)
          }
        })
      }
      netEvent(DD) {
        if ("connection" === DD.type)
          if (DD.phase === eD.F.Activated) {
            this.activeConn = DD.conn;
            const JD = this.deps.sessionInfo(DD.conn);
            null !== JD && (this.runtime.activated({
              lobbyType: (0, VD.q)(JD.lobbyName),
              gameNameWithVariation: JD.gameNameWithVariation,
              lobbyName: JD.lobbyName
            }), this.recordedOptions.sendAll())
          } else DD.phase !== eD.F.Left && DD.phase !== eD.F.Closed || DD.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const DD of this.stops) DD();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Qx.k)() === this.runtime && (0, Qx.t)(null), (0, Qx.h)() === this.freecam && (0, Qx.q)(null), (0, Px.d)(Ap), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(DD, JD) {
        const {
          running: FD
        } = this.deps;
        if (FD.isStopped) throw new Error(lx.e.coreStopped.text);
        if (DD.byteLength > wp) throw new Error(lx.e.cantOpen.text);
        let kD;
        try {
          kD = await async function(DD) {
            const JD = await DD.loadViewer();
            return JD.inPlayback || (0, SU.I)().leaveGame(null), JD
          }(this.runtime)
        } catch (sD) {
          throw console.warn(`${gp} the replay viewer didn't load`, sD), new Error(lx.e.viewerLoadFailed.text)
        }
        if (FD.isStopped) throw new Error(lx.e.coreStopped.text);
        await kD.open(DD, JD)
      }
    }
    var kz = FD(41231),
      sz = FD(41337),
      Uz = FD(44068),
      xz = FD(44120),
      dz = FD(3297);

    function uz(DD) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const JD = URL.createObjectURL(new Blob([DD], {
        type: "text/javascript"
      }));
      let FD;
      try {
        FD = new Worker(JD)
      } catch (kD) {
        throw URL.revokeObjectURL(JD), kD
      }
      return {
        worker: FD,
        stop: () => {
          FD.terminate(), URL.revokeObjectURL(JD)
        }
      }
    }
    const pz = new class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uz;
          this.start = DD, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(DD, JD) {
          return new Promise(((FD, kD) => {
            let sD;
            try {
              var UD;
              sD = null !== (UD = this.running) && void 0 !== UD ? UD : this.started()
            } catch (uD) {
              return void kD(uD)
            }
            const xD = this.nextJob++;
            this.jobs.set(xD, {
              resolve: FD,
              reject: kD
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const dD = DD.slice();
            sD.worker.postMessage({
              job: xD,
              png: dD.buffer,
              maxSide: JD
            }, [dD.buffer])
          }))
        }
        started() {
          const DD = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return DD.worker.onmessage = DD => {
            this.answered(DD.data)
          }, DD.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, DD.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = DD, DD
        }
        answered(DD) {
          const JD = null !== DD && void 0 !== DD ? DD : {},
            FD = "number" === typeof JD.job ? this.jobs.get(JD.job) : void 0;
          if (void 0 === FD) return;
          this.jobs.delete(JD.job);
          const {
            width: kD,
            height: sD,
            texels: UD
          } = JD;
          "number" === typeof kD && "number" === typeof sD && UD instanceof Uint8Array && UD.length === kD * sD && kD > 0 ? FD.resolve({
            texels: UD,
            width: kD,
            height: sD
          }) : FD.reject(new Error("string" === typeof JD.error ? JD.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(DD) {
          const JD = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const FD = [...this.jobs.values()];
          this.jobs.clear();
          for (const kD of FD) kD.reject(null !== DD && void 0 !== DD ? DD : new Error("the R8 texels worker stopped"));
          null === JD || void 0 === JD || JD.stop()
        }
      },
      zz = {
        takes: Uz.x,
        decode: (DD, JD) => pz.decode(DD, JD),
        register: DD => {
          let {
            texels: JD,
            width: FD,
            height: kD
          } = DD;
          return (0, Uz.p)(JD, FD, kD)
        }
      },
      jz = new Set;

    function tz(DD, JD) {
      const FD = JD instanceof Error ? JD.message : String(JD);
      !jz.has(FD) && jz.size < 4 && (jz.add(FD), console.warn(`skyTexels: ${DD} didn't decode to R8 texels; the stars load as bitmaps`, JD))
    }
    const ez = [1e3, 3e3, 9e3],
      yz = 1024;
    class hz {
      constructor(DD) {
        this.host = DD, this.sets = new Map, this.table = [], this.generation = 0, this.ue = !1
      }
      onEvent(DD) {
        const JD = function(DD) {
          if (DD.byteLength !== eD.sd) return null;
          const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
          return {
            want: JD.getUint16(0, !0),
            release: JD.getUint16(2, !0)
          }
        }(DD);
        JD && !this.ue && (JD.release !== eD.td && this.release(JD.release), JD.want !== eD.td && this.want(JD.want))
      }
      reset(DD) {
        if (!this.ue) {
          for (const [DD, JD] of this.sets) "ready" === JD.state && this.releaseAll(JD.distinct), this.sets.delete(DD);
          this.table = DD, this.generation++
        }
      }
      dispose() {
        if (this.ue) return;
        this.ue = !0, this.generation++, this.table = [];
        const DD = [...this.sets.values()];
        this.sets.clear();
        let JD = null;
        for (const kD of DD)
          for (const DD of "ready" === kD.state ? kD.distinct : []) try {
            this.host.F_(DD)
          } catch (FD) {
            JD ??= {
              error: FD
            }
          }
        if (JD) throw JD.error
      }
      isReady(DD) {
        var JD;
        return "ready" === (null === (JD = this.sets.get(DD)) || void 0 === JD ? void 0 : JD.state)
      }
      want(DD) {
        const JD = this.sets.get(DD);
        if ("loading" === (null === JD || void 0 === JD ? void 0 : JD.state)) return JD.wanted = !0, void this.capAnswer(DD, JD);
        if ("ready" === (null === JD || void 0 === JD ? void 0 : JD.state)) return void this.host.sendReady(Gz(DD, JD.images, JD.size));
        const FD = this.table[DD];
        if (!FD || 1 !== FD.urls.length && FD.urls.length !== zU.oc.CubeFaces) return this.host.sendReady(Bz(DD)), void this.host.onLoadFailed(DD, "", new Error(`no image set ${DD}`));
        const kD = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(DD, kD), this.load(DD, FD, kD, this.generation, 0), this.capAnswer(DD, kD)
      }
      capAnswer(DD, JD) {
        this.host.wait(4e3, (() => {
          this.sets.get(DD) === JD && JD.wanted && this.host.sendReady(Bz(DD))
        }))
      }
      load(DD, JD, FD, kD, sD) {
        const UD = [...new Set(JD.urls)];
        Promise.allSettled(UD.map((DD => this.host.loadImage(DD, JD)))).then((xD => {
          const dD = xD.flatMap((DD => "fulfilled" === DD.status ? [DD.value] : [])),
            uD = kD === this.generation && this.sets.get(DD) === FD,
            pD = xD.findIndex((DD => "rejected" === DD.status));
          if (!uD || !FD.wanted) return this.ue ? void this.releaseAfterDispose(dD.map(rz)) : (this.releaseAll(dD.map(rz)), void(uD && this.sets.delete(DD)));
          pD < 0 ? this.loaded(DD, JD, UD, dD) : (this.releaseAll(dD.map(rz)), this.host.sendReady(Bz(DD)), sD < ez.length ? this.host.wait(ez[sD], (() => {
            kD === this.generation && this.sets.get(DD) === FD && (FD.wanted ? this.load(DD, JD, FD, kD, sD + 1) : this.sets.delete(DD))
          })) : (this.sets.delete(DD), this.host.onLoadFailed(DD, UD[pD], xD[pD].reason)))
        }))
      }
      loaded(DD, JD, FD, kD) {
        const [sD] = kD, UD = [sD.width, sD.height], xD = kD.every((DD => DD.width === UD[0] && DD.height === UD[1])), dD = JD.urls.length === zU.oc.CubeFaces;
        if (!xD || UD[0] <= 0 || UD[1] <= 0 || UD[0] > 65535 || UD[1] > 65535 || dD && UD[0] !== UD[1]) {
          this.releaseAll(kD.map(rz)), this.sets.delete(DD), this.host.sendReady(Bz(DD));
          const FD = kD.map((DD => `${DD.width}x${DD.height}`));
          return void this.host.onLoadFailed(DD, JD.urls[0], new Error(`set ${DD}'s images can't make its texture: ${FD.join(", ")}`))
        }
        const uD = JD.urls.map((DD => kD[FD.indexOf(DD)].id)),
          pD = kD.map(rz);
        this.sets.set(DD, {
          state: "ready",
          images: uD,
          distinct: pD,
          size: UD
        }), this.host.sendReady(Gz(DD, uD, UD))
      }
      release(DD) {
        const JD = this.sets.get(DD);
        "loading" === (null === JD || void 0 === JD ? void 0 : JD.state) ? JD.wanted = !1: "ready" === (null === JD || void 0 === JD ? void 0 : JD.state) && (this.releaseAll(JD.distinct), this.sets.delete(DD))
      }
      releaseAll(DD) {
        for (const JD of DD) this.host.F_(JD)
      }
      releaseAfterDispose(DD) {
        for (const JD of DD) try {
          this.host.F_(JD)
        } catch {}
      }
    }

    function rz(DD) {
      return DD.id
    }

    function Gz(DD, JD, FD) {
      const kD = new Uint8Array(zU.oc.SkyImagesReadyBytes),
        sD = new DataView(kD.buffer);
      return sD.setUint16(0, DD, !0), sD.setUint16(2, JD.length, !0), sD.setUint16(4, FD[0], !0), sD.setUint16(6, FD[1], !0), JD.slice(0, zU.oc.CubeFaces).forEach(((DD, JD) => {
        sD.setUint32(8 + 4 * JD, DD, !0)
      })), kD
    }

    function Bz(DD) {
      const JD = new Uint8Array(zU.oc.SkyImagesReadyBytes),
        FD = new DataView(JD.buffer);
      return FD.setUint16(0, DD, !0), FD.setUint16(2, zU.oc.Failed, !0), JD
    }
    let Lz = Promise.resolve();
    async function Sz(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zz;
      const {
        orientation: kD
      } = JD;
      let sD;
      try {
        sD = await (0, dz.y)(DD)
      } catch (dD) {
        throw new Uz.b("fetch", DD, {
          cause: dD
        })
      }
      if (!0 === JD.r8 && "none" === kD && FD.takes()) {
        const JD = await async function(DD, JD, FD, kD) {
          let sD;
          try {
            sD = await kD.decode(DD, FD)
          } catch (xD) {
            return tz(JD, xD), null
          }
          const UD = kD.register(sD);
          return null === UD ? (tz(JD, new Error("the renderer no longer takes R8 texels")), null) : {
            id: UD,
            width: sD.width,
            height: sD.height
          }
        }(sD, DD, 1024, FD);
        if (null !== JD) return JD
      }
      const UD = Lz.then((() => async function(DD, JD) {
        const FD = new Blob([DD.slice()]);
        let kD = await createImageBitmap(FD, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: JD
        });
        const sD = yz / Math.max(kD.width, kD.height);
        if (sD < 1) {
          const DD = kD;
          try {
            kD = await createImageBitmap(DD, {
              resizeWidth: Math.max(1, Math.round(DD.width * sD)),
              resizeHeight: Math.max(1, Math.round(DD.height * sD)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            DD.close()
          }
        }
        return kD
      }(sD, kD)));
      let xD;
      Lz = UD.catch((() => {}));
      try {
        xD = await UD
      } catch (dD) {
        throw new Uz.b("decode", DD, {
          cause: dD
        })
      }
      return {
        id: (0, Uz.n)(xD),
        width: xD.width,
        height: xD.height
      }
    }
    var fz = FD(3047),
      nz = FD(37980),
      qz = (FD(944), FD(5689));
    const Iz = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function cz(DD) {
      return DD.map((DD => DD.replace(Iz, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Cz = fz.d.length,
      Zz = new Set([...fz.d, "earth"]);

    function Vz(DD) {
      const JD = [],
        FD = [],
        kD = (DD, kD) => {
          if ("custom" === kD.type) {
            FD.push({
              id: DD,
              kind: zU.oc.KindCustom,
              set: JD.length,
              earth: null
            });
            const sD = [kD.px, kD.py, kD.pz, kD.nx, kD.ny, kD.nz];
            JD.push({
              urls: cz(sD),
              orientation: "none"
            })
          } else FD.push({
            id: DD,
            kind: zU.oc.KindEarth,
            set: 0,
            earth: kD
          })
        };
      fz.d.forEach(((JD, FD) => {
        var sD;
        kD(FD, null !== (sD = bz(DD[JD])) && void 0 !== sD ? sD : nz.m[JD])
      }));
      const sD = bz(DD.earth);
      "earth" === (null === sD || void 0 === sD ? void 0 : sD.type) && kD(Cz, sD);
      const UD = new TextEncoder,
        xD = [],
        dD = [];
      for (const [eD, yD] of Object.entries(DD)) {
        const DD = Zz.has(eD) ? null : bz(yD);
        if (null === DD) continue;
        const JD = UD.encode(eD);
        JD.length > 255 ? dD.push(`Ignoring texture pack skybox ${eD}, whose name is over 255 bytes`) : xD.length === zU.oc.MaxAdded ? dD.push(`Ignoring texture pack skybox ${eD}, past the ${zU.oc.MaxAdded} skies a pack can add`) : (xD.push(JD), kD(zU.oc.AddedId, DD))
      }
      const uD = JD.length;
      JD.push({
        urls: nz.g.map((DD => nz.h + DD)),
        orientation: "none",
        r8: !0
      }), JD.push({
        urls: [nz.k],
        orientation: "flipY"
      }), JD.push({
        urls: [nz.d],
        orientation: "flipY"
      });
      const pD = zU.oc.SkyTableHeaderBytes + FD.length * zU.oc.SkyTableEntryBytes,
        zD = new Uint8Array(pD + xD.reduce(((DD, JD) => DD + 1 + JD.length), 0)),
        jD = new DataView(zD.buffer);
      jD.setUint16(0, uD, !0), jD.setUint16(2, uD + 1, !0), jD.setUint16(4, uD + 2, !0), jD.setUint16(6, FD.length, !0), FD.forEach(((DD, JD) => {
        const FD = zU.oc.SkyTableHeaderBytes + JD * zU.oc.SkyTableEntryBytes;
        jD.setUint16(FD, DD.id, !0), jD.setUint8(FD + 2, DD.kind);
        const kD = FD + 4;
        DD.earth ? function(DD, JD, FD) {
          const kD = DD;
          let sD = 0,
            UD = 0;
          for (const [xD, dD] of Tz) {
            const DD = kD[xD];
            "number" === typeof DD && Number.isFinite(DD) && (JD.setFloat32(FD + 4 * dD, DD, !0), sD |= 1 << dD)
          }
          for (const [xD, dD, uD] of iz) {
            const DD = kD[xD];
            Array.isArray(DD) && 3 === DD.length && DD.every((DD => "number" === typeof DD && Number.isFinite(DD))) && (DD.forEach(((DD, kD) => {
              JD.setFloat32(FD + uD + 4 * kD, DD, !0)
            })), sD |= dD)
          }
          mz.forEach(((DD, UD) => {
            let [xD, dD] = DD;
            const uD = kD[xD];
            "number" === typeof uD && Number.isFinite(uD) && (JD.setFloat32(FD + zU.y.CameraOffsetAt + 4 * UD, uD, !0), sD |= dD)
          }));
          for (const [xD, dD] of Kz) {
            const DD = kD[xD];
            null !== DD && void 0 !== DD && (sD |= dD, DD && (UD |= dD >>> 14))
          }
          JD.setUint32(FD + zU.y.PresentAt, sD, !0), JD.setUint8(FD + zU.y.FlagsAt, UD)
        }(DD.earth, jD, kD) : jD.setUint16(kD, DD.set, !0)
      }));
      let tD = pD;
      for (const eD of xD) zD[tD] = eD.length, zD.set(eD, tD + 1), tD += 1 + eD.length;
      return {
        payload: zD,
        sets: JD,
        leftOut: dD
      }
    }

    function bz(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const JD = DD;
      if ("earth" === JD.type) return DD;
      return "custom" === JD.type && ["px", "py", "pz", "nx", "ny", "nz"].every((DD => {
        const FD = JD[DD];
        return "string" === typeof FD && FD.length > 0
      })) ? DD : null
    }
    const Tz = [
        ["inclination", zU.y.Inclination],
        ["turbidity", zU.y.Turbidity],
        ["luminance", zU.y.Luminance],
        ["rayleigh", zU.y.Rayleigh],
        ["mieCoefficient", zU.y.MieCoefficient],
        ["mieDirectionalG", zU.y.MieDirectionalG],
        ["distance", zU.y.Distance],
        ["azimuth", zU.y.Azimuth]
      ],
      iz = [
        ["sunPosition", zU.y.SunPosition, zU.y.SunPositionAt],
        ["up", zU.y.Up, zU.y.UpAt],
        ["vertexTint", zU.y.VertexTint, zU.y.VertexTintAt]
      ],
      mz = [
        ["xCameraOffset", zU.y.CameraOffsetX],
        ["yCameraOffset", zU.y.CameraOffsetY],
        ["zCameraOffset", zU.y.CameraOffsetZ]
      ],
      Kz = [
        ["useSunPosition", zU.y.UseSunPosition],
        ["dithering", zU.y.Dithering],
        ["infiniteDistance", zU.y.InfiniteDistance]
      ];

    function Ez(DD, JD, FD) {
      const kD = new Mz({
        writeCmd: DD,
        warn: JD,
        followPack: Yz(FD, JD)
      });
      return kD.start(), kD
    }

    function Yz(DD, JD) {
      return FD => {
        let kD = () => {};
        const sD = DD((DD => {
          kD(), kD = () => {}, null !== DD ? kD = DD.subscribe((DD => {
            FD(function(DD, JD, FD) {
              if ("object" !== typeof DD || null === DD) return null;
              const kD = DD.skyBoxes;
              if ("object" !== typeof kD || null === kD) return null;
              if ("player" === JD) return kD;
              return Object.fromEntries(Object.entries(kD).filter((DD => {
                let [JD, kD] = DD;
                return !! function(DD) {
                  if ("object" !== typeof DD || null === DD) return !1;
                  return "earth" === DD.type || Object.entries(DD).every((DD => {
                    let [JD, FD] = DD;
                    return "type" === JD || ("" === (kD = FD) || null !== function(DD) {
                      var JD, FD, kD;
                      return "string" !== typeof DD ? null : null !== (JD = null === (FD = Nz.exec(DD)) || void 0 === FD || null === (kD = FD.groups) || void 0 === kD ? void 0 : kD.base64) && void 0 !== JD ? JD : null
                    }(kD));
                    var kD
                  }))
                }(kD) || (FD(`Ignoring texture pack skybox ${JD}, whose faces are not all data URLs`, null), !1)
              })))
            }(DD.pack, null === DD.gameSource ? "player" : "customGame", JD))
          })) : FD(null)
        }));
        return () => {
          sD(), kD()
        }
      }
    }
    class Mz {
      constructor(DD) {
        var JD, FD, kD;
        this.host = DD, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.ue = !1, this.wait = null !== (JD = DD.wait) && void 0 !== JD ? JD : (DD, JD) => {
          setTimeout(JD, DD)
        }, this.loader = new hz({
          loadImage: null !== (FD = DD.loadImage) && void 0 !== FD ? FD : Sz,
          F_: null !== (kD = DD.F_) && void 0 !== kD ? kD : Uz.u,
          sendReady: DD => {
            this.queue.push({
              kind: zU.oc.SkyImagesReady,
              payload: DD
            })
          },
          onLoadFailed: (JD, FD, kD) => {
            DD.warn(`sky image set ${JD} (${FD}) didn't load: the last sky stays`, kD)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(xz.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((DD => {
          this.write(null !== DD && void 0 !== DD ? DD : {})
        }))
      }
      onEvent(DD) {
        this.loader.onEvent(DD)
      }
      drain() {
        if (0 === this.queue.length) return;
        let DD = 0;
        for (; DD < this.queue.length && this.host.writeCmd(this.queue[DD].kind, 0, this.queue[DD].payload);) DD++;
        DD > 0 && this.queue.splice(0, DD)
      }
      dispose() {
        this.ue = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(DD) {
        if (this.ue) return;
        const JD = Vz(DD);
        if (!(this.written && (FD = this.written, kD = JD, FD.payload.length === kD.payload.length && FD.payload.every(((DD, JD) => DD === kD.payload[JD])) && FD.sets.length === kD.sets.length && FD.sets.every(((DD, JD) => {
            const FD = kD.sets[JD];
            return DD.orientation === FD.orientation && DD.urls.length === FD.urls.length && DD.urls.every(((DD, JD) => DD === FD.urls[JD]))
          }))))) {
          var FD, kD;
          for (const DD of JD.leftOut) this.host.warn(DD, null);
          this.written = JD, this.loader.reset(JD.sets), this.queue = this.queue.filter((DD => DD.kind !== zU.oc.SkyImagesReady)), this.queue.push({
            kind: zU.oc.SkyTable,
            payload: JD.payload
          })
        }
      }
    }
    const Nz = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var az = FD(3820),
      Rz = FD(3816),
      Hz = FD(929),
      oz = FD(856),
      gz = FD(5611),
      vz = FD(5630),
      Pz = FD(898),
      lz = FD(905),
      Oz = FD(5680),
      Qz = FD(5714),
      Xz = FD(5727),
      wz = FD(5834),
      Wz = FD(770),
      Az = FD(5566),
      Dj = FD(5830),
      Jj = FD(987),
      Fj = FD(5551),
      kj = FD(41630),
      sj = FD(41578),
      Uj = FD(1730);
    class xj {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, td.l)(YU.O, (DD => {
          this.onReply((0, jd.d)(YU.O, DD), performance.now())
        }))
      }
      onFrame(DD, JD) {
        null === this.id ? this.id = DD : DD !== this.id && (this.id = DD, this.sentMs = document.hidden ? null : JD)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(DD, JD) {
        DD === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(JD - this.sentMs), (0, Uj.j)(this.roundTripMs, JD), this.sentMs = null)
      }
      take() {
        const DD = this.roundTripMs;
        return this.roundTripMs = null, DD
      }
      stop() {
        this.stopReplies()
      }
    }
    class dj {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(DD, JD, FD, kD) {
        const sD = DD - this.sampled >>> 0,
          UD = JD - this.timed >>> 0,
          xD = FD - this.frameUs >>> 0,
          dD = this.primed;
        return this.sampled = DD, this.timed = JD, this.frameUs = FD, this.primed = !0, !(!dD || sD > 64 || UD > 64) && (kD && xD <= 1e6 * UD && (this.windowTimed += UD, this.windowUs += xD), kD && sD > 0)
      }
      reset() {}
      snapshotAndReset() {
        const DD = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: DD,
          submitToDoneMs: null
        }
      }
    }
    const uj = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class pj {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(DD, JD) {
        const FD = Math.min(4096, this.count + JD);
        this.samples.fill(DD, this.count, FD), this.count = FD
      }
      clear() {
        this.count = 0
      }
      take() {
        const DD = this.count;
        if (this.count = 0, DD < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const JD = this.samples.subarray(0, DD).sort(),
          FD = FD => JD[Math.min(DD - 1, Math.floor(FD * DD))];
        return {
          lagP50Ms: FD(.5),
          lagP90Ms: FD(.9)
        }
      }
    }
    class zj {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(DD) {
        "held" === DD ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const DD = this.held + this.drawn,
          JD = DD >= 60 ? this.held / DD : null;
        return this.clear(), JD
      }
    }
    class jj {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new pj, this.frames = new zj
      }
      onFrame(DD, JD, FD) {
        const kD = DD.headerWord(zU.M.Pacing),
          sD = DD.headerWord(zU.M.PacingLagUs),
          UD = (kD >>> zU.hb.LagsShift) - (this.word >>> zU.hb.LagsShift) & zU.hb.CountMask,
          xD = UD > 0 ? (sD - this.lagUs >>> 0) / UD / 1e3 : 0,
          dD = this.primed && UD <= 64 && xD <= 6e4;
        this.word = kD, this.lagUs = sD, this.primed = !0, JD && this.atDefault() && (dD && UD > 0 && this.lags.add(xD, UD), "paced" === FD ? this.frames.add("held") : "drawn" === FD && this.frames.add("drawn"))
      }
      onPeekHeld(DD) {
        DD && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & zU.hb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(DD) {
        return DD ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), uj)
      }
    }
    var tj = FD(5667),
      ej = FD(1585),
      yj = FD(2088),
      hj = FD(7537),
      rj = FD(44180);
    const Gj = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Bj {
      constructor(DD) {
        this.deps = DD, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = DD.startedHiddenAtMs, this.hiddenFromStart = DD.startedHiddenAtMs >= 0
      }
      visibilityChanged(DD, JD) {
        if (DD) return this.end(JD, !0), this.hiddenAtMs = JD, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const FD = JD - this.hiddenAtMs,
          kD = this.hiddenFromStart,
          sD = kD ? rj.i : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(JD);
        const UD = this.deps.menuOpen(),
          xD = UD && !this.menuSeen;
        this.menuSeen ||= UD, !this.deps.sampled || FD < 1e3 || this.sent >= 5 || (this.show = {
          showMs: JD,
          hiddenMs: FD,
          showIndex: this.shows,
          hideCause: sD,
          startedHidden: kD,
          menuOpen: UD,
          firstMenuShow: xD,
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
      animationFrame(DD) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const JD = this.show;
        if (null !== JD) {
          if (JD.firstRafMs < 0) JD.firstRafMs = DD;
          else {
            const FD = DD - JD.lastRafMs;
            JD.firstGapMs < 0 && (JD.firstGapMs = FD), JD.longestGapMs = Math.max(JD.longestGapMs, FD)
          }
          JD.lastRafMs = DD, DD - JD.showMs >= 2e3 && this.end(DD, !1)
        }
      }
      frameRan(DD, JD) {
        const FD = this.show;
        null !== FD && ("skipped" === JD ? FD.frameSkipped = !0 : (0, hj.d)(JD) && FD.coreRenderUs < 0 && (FD.coreRenderUs = DD.headerWord(zU.M.RenderUs)))
      }
      stop() {
        var DD, JD;
        null === (DD = this.show) || void 0 === DD || null === (JD = DD.longFrames) || void 0 === JD || JD.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(DD, JD) {
        const FD = this.show;
        if (null === FD) return;
        this.show = null, this.sent++;
        const kD = {
          hidden_ms: Math.round(FD.hiddenMs),
          window_ms: Math.round(DD - FD.showMs),
          show_index: FD.showIndex
        };
        Number.isNaN(FD.hideCause.blurToHideMs) || (kD.blur_to_hide_ms = Math.round(FD.hideCause.blurToHideMs)), Number.isNaN(FD.hideCause.lockLossToHideMs) || (kD.lock_loss_to_hide_ms = Math.round(FD.hideCause.lockLossToHideMs)), FD.firstRafMs >= 0 && (kD.show_to_first_raf_ms = Math.round(Math.max(0, FD.firstRafMs - FD.showMs))), FD.firstGapMs >= 0 && (kD.first_gap_ms = Math.round(FD.firstGapMs), kD.longest_gap_2s_ms = Math.round(FD.longestGapMs)), null !== FD.longFrames && (kD.loaf_blocking_2s_ms = Math.round(FD.longFrames.blockingBetween(FD.showMs, Math.min(DD, FD.showMs + 2e3))), FD.longFrames.stop()), FD.coreRenderUs >= 0 && (kD.core_render_us = FD.coreRenderUs), this.deps.send({
          values: kD,
          context: {
            client: "wasm",
            renderer: Gj[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== FD.lossesAtShow),
            frame_skipped: String(FD.frameSkipped),
            menu_open_at_show: String(FD.menuOpen),
            first_menu_show_this_page: String(FD.firstMenuShow),
            in_game: String(FD.inGame),
            rehid: String(JD),
            started_hidden: String(FD.startedHidden),
            hide_reason: FD.hideCause.reason
          }
        })
      }
    }

    function Lj() {
      var DD, JD;
      if ("undefined" === typeof PerformanceObserver || null === (DD = null === (JD = PerformanceObserver.supportedEntryTypes) || void 0 === JD ? void 0 : JD.includes("long-animation-frame")) || void 0 === DD || !DD) return null;
      const FD = [],
        kD = DD => {
          FD.push(...DD)
        },
        sD = new PerformanceObserver((DD => {
          kD(DD.getEntries())
        }));
      return sD.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(DD, JD) {
          kD(sD.takeRecords());
          let UD = 0;
          for (const kD of FD) kD.startTime + kD.duration > DD && kD.startTime < JD && (UD += kD.blockingDuration);
          return UD
        },
        stop() {
          sD.disconnect()
        }
      }
    }
    var Sj = FD(38557),
      fj = FD(44005),
      nj = FD(38553),
      qj = FD(5639),
      Ij = FD(5692);
    const cj = {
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

    function Cj(DD) {
      return new Zj(DD)
    }
    class Zj {
      constructor(DD) {
        this.shell = DD, this.tracker = new vz.d, this.gpu = new dj, this.pacing = new jj, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new xj, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new tj.b(this.tracker, ((DD, JD, FD, kD) => {
          this.shell.mainStalled(DD, JD, FD, kD)
        }), (DD => this.shell.zK(DD))), this.showFrames = void 0, this.onVisibility = DD => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, DD.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(DD) {
          const JD = ej.thisPageLoadSampled;
          let FD = 0;
          JD && "webgpu" !== DD.backend && DD.canvas.addEventListener("webglcontextlost", (() => {
            FD++
          }));
          const kD = new rj.e,
            sD = new Bj({
              sampled: JD,
              backend: DD.backend,
              menuOpen: yj.t,
              inGame: () => DD.inGame(),
              renderLosses: () => FD + Jj.L.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: Lj,
              hideCauses: kD,
              send: DD => {
                let {
                  values: JD,
                  context: FD
                } = DD;
                (0, ej.logClientMeasurement)("tab_show_frames", JD, FD)
              }
            });
          return JD && kD.listen(), sD
        }(DD), (0, Sj.e)(DD.backend, DD.canvas, DD.adapterVendor), this.tracker.start((() => !DD.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, qj.e)("wasm", (() => {
          const {
            n: JD,
            sampleCount: FD
          } = (0, fj.h)();
          return `${DD.backend}, quality steps aim at up to ${Ij.b.target.maxFps} fps, pixel n ${JD}, msaa ${FD}`
        }), (JD => {
          JD.setLoadCounts(DD.readLoadCounts), this.frameDebug = JD
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(DD) {
        var JD;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(DD), this.tracker.onAnimationFrame(DD), null === (JD = this.frameDebug) || void 0 === JD || JD.animationFrame()
      }
      sendsWent(DD, JD, FD) {
        this.ping.onFrame(DD.headerWord(zU.M.PingSent), JD), this.sendsStartMs = JD, this.sendsEndMs = FD
      }
      frameRan(DD, JD, FD, kD) {
        var sD;
        this.ping.onFrame(DD.headerWord(zU.M.PingSent), FD);
        const UD = this.tracker;
        this.pacing.onFrame(DD, UD.isSampling(), kD);
        const xD = DD.headerWord(zU.M.TickUs) / 1e3 + (0, SU.M)();
        var dD;
        (UD.nB(xD), this.showFrames.frameRan(DD, kD), null === (sD = this.frameDebug) || void 0 === sD || sD.wasmFrame(DD, JD, FD, kD, UD.isSampling(), xD), null !== this.game) && (null === (dD = this.frameDebug) || void 0 === dD || dD.inGame());
        const uD = this.sendsStartMs >= JD ? this.sendsEndMs - this.sendsStartMs : 0,
          pD = Math.max(0, FD - JD - xD - uD);
        if ("drawn" !== kD) return void("paced" === kD ? (this.pacedCpuMs += pD, this.mainStall.paced()) : "skipped" === kD && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(JD), UD.onFrameStart(JD);
        this.gpu.onFrame(DD.headerWord(zU.M.GpuSampled), DD.headerWord(zU.M.GpuTimed), DD.headerWord(zU.M.GpuFrameUs), UD.isSampling()) && UD.onGpuSampleStarted(), UD.onFrameCpu(pD + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(JD)
      }
      framePaced() {
        var DD;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (DD = this.frameDebug) || void 0 === DD || DD.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const DD of this.timers) clearInterval(DD);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const DD = this.shell.joinedGame();
        if (DD !== this.game) {
          const FD = null === this.game;
          var JD;
          if (this.game = DD, null !== DD) null === (JD = this.frameDebug) || void 0 === JD || JD.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, FD ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== DD
      }
      countFpsFrame(DD) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = DD
        }
        this.fpsFrames++;
        const JD = DD - this.fpsSpanStartMs;
        if (!(JD < Xz.b)) {
          if (!document.hidden) {
            const FD = 1e3 * this.fpsFrames / JD;
            this.firstSpanFps ??= FD, this.initialFps = this.firstSpanFps, this.fpsOverTime = FD, (0, Uj.i)(FD, DD)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = DD
        }
      }
      flush() {
        const DD = this.followGame(),
          {
            cpuFrameMs: JD,
            refreshHz: FD,
            cpuBottleneck: kD,
            frameIntervalCv: sD,
            ...UD
          } = this.tracker.snapshotAndReset(),
          xD = this.shell.inGame(),
          dD = xD && this.inGameAtLastFlush,
          uD = dD ? UD : (0, gz.g)(UD),
          pD = this.pacing.snapshotAndReset(dD);
        this.inGameAtLastFlush = xD, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const zD = this.shell.shaderPackSpotFrames(),
          jD = this.spotFramesAtLastFlush,
          tD = null !== zD && null !== jD && zD !== jD && zD > 0;
        if (this.spotFramesAtLastFlush = zD, !DD || !this.shell.canSend()) return;
        const yD = performance.now(),
          rD = (0, Qz.s)((0, Qz.r)(yD), this.unsentPage),
          GD = function(DD, JD, FD, kD, sD, UD, xD, dD) {
            var uD, pD, zD, jD, tD;
            let eD = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
            const yD = {},
              {
                canvas: hD
              } = DD,
              rD = (0, Oz.c)({
                refreshHz: JD.refreshHz,
                msaa: DD.msaa(),
                autoMsaaOff: (0, nj.b)()
              });
            for (const GD of (0, Rz.g)()) {
              const BD = GD.name;
              let LD;
              if ((0, Hz.Ab)(BD)) LD = (0, Qz.d)(BD);
              else if ((0, Qz.i)(BD)) LD = dD[BD];
              else if ((0, Oz.d)(BD)) LD = rD[BD];
              else switch (BD) {
                case "fps":
                  LD = kD;
                  break;
                case "Kx":
                  LD = sD;
                  break;
                case "Rx":
                  LD = (0, qz.v)((0, fj.h)().n);
                  break;
                case "Hx":
                  LD = Math.max(hD.width, hD.height);
                  break;
                case "ox":
                  LD = Math.min(hD.width, hD.height);
                  break;
                case "gx":
                  LD = navigator.hardwareConcurrency || null;
                  break;
                case "vx":
                  LD = (0, Bd.getWebGpuSupported)();
                  break;
                case "Px":
                  LD = null === DD.fallbackReason ? null : cj[DD.fallbackReason];
                  break;
                case "lx":
                  LD = JD.cpuFrameMs;
                  break;
                case "Ox":
                  LD = JD.refreshHz;
                  break;
                case "Qx":
                  LD = JD.cpuBottleneck;
                  break;
                case "Xx":
                  LD = JD.frameIntervalCv;
                  break;
                case "wx":
                  LD = JD.frameMs;
                  break;
                case "Wx":
                  LD = JD.tickMs;
                  break;
                case "sd":
                  LD = JD.mainBusyShare;
                  break;
                case "Ud":
                  LD = JD.mainProbeDelayMs;
                  break;
                case "Ax":
                  LD = JD.longAnimationFramesPerMin;
                  break;
                case "Dd":
                  LD = JD.longAnimationFrameTimeShare;
                  break;
                case "Jd":
                  LD = JD.longAnimationFrameScriptShare;
                  break;
                case "Fd":
                  LD = JD.framesOver50msPerMin;
                  break;
                case "kd":
                  LD = JD.framesOver100msPerMin;
                  break;
                case "xd":
                  LD = JD.gpuPassMs;
                  break;
                case "dd":
                  LD = JD.gpuSubmitToDoneMs;
                  break;
                case "ud":
                  LD = FD.lagP50Ms;
                  break;
                case "pd":
                  LD = FD.lagP90Ms;
                  break;
                case "zd":
                  LD = FD.heldShare;
                  break;
                case "qd":
                  LD = (0, az.g)(UD);
                  break;
                case "Nx":
                  LD = xD;
                  break;
                case "jd":
                case "ed":
                case "yd":
                case "hd":
                case "rd":
                case "Gd":
                case "Bd":
                case "Ld":
                case "Sd":
                case "fd":
                case "nd":
                case "Id":
                case "Cd":
                case "Zd":
                case "Vd":
                  LD = null;
                  break;
                case "ld":
                  LD = (0, Bd.getPlatformType)();
                  break;
                case "Od":
                  LD = (0, Bd.getGpuVendor)();
                  break;
                case "Qd":
                  LD = kj.c[DD.backend];
                  break;
                case "Xd":
                  LD = (0, Wz.b)();
                  break;
                case "wd":
                  LD = (0, Bd.getOperatingSystem)();
                  break;
                case "Wd":
                  LD = (0, Bd.getTrafficSource)();
                  break;
                case "Ad":
                  LD = null !== (uD = XF.e.get("gameEntrySource")) && void 0 !== uD ? uD : oz.i;
                  break;
                case "Du":
                  LD = null !== (pD = JD.frameLimiter) && void 0 !== pD ? pD : oz.i;
                  break;
                case "Ju":
                  LD = (0, Pz.d)();
                  break;
                case "Fu":
                  LD = null !== (zD = (0, lz.e)()) && void 0 !== zD ? zD : oz.i;
                  break;
                case "ku":
                  LD = (0, Pz.b)(hD.width, hD.height);
                  break;
                case "su":
                  LD = (0, Rz.h)(-(new Date).getTimezoneOffset());
                  break;
                case "tu":
                  LD = null !== (jD = DD.fallbackReason) && void 0 !== jD ? jD : oz.i;
                  break;
                case "hu":
                  LD = "ready";
                  break;
                case "ru":
                  LD = (0, Bd.getSoftwareRenderer)();
                  break;
                case "xu":
                  LD = (0, Az.d)();
                  break;
                case "du":
                  LD = (0, Dj.e)().replayState;
                  break;
                case "uu":
                  LD = (0, Dj.e)().replaySelection;
                  break;
                case "pu":
                  LD = null !== DD.shaderPackReach() ? "true" : "false";
                  break;
                case "zu":
                  LD = Fj.shaderPackPage.presetLabel(null !== DD.shaderPackReach());
                  break;
                case "ju": {
                  const JD = DD.shaderPackImpl();
                  LD = null === JD ? "none" : (0, sj.h)(JD, eD);
                  break
                }
                case "Gu":
                  LD = null !== (tD = DD.shaderPackReach()) && void 0 !== tD && tD.sceneDepth ? "true" : "false";
                  break;
                case "Bu": {
                  const JD = DD.shaderPackReach();
                  LD = null !== JD && void 0 !== JD && JD.sunShadow ? "all" : null !== JD && void 0 !== JD && JD.airShadow ? "air" : "none";
                  break
                }
                case "Lu":
                  LD = Jj.I;
                  break;
                case "Cu":
                  LD = (0, Qz.j)();
                  break;
                case "Zu":
                  LD = wz.c;
                  break;
                case "Uu": {
                  const JD = DD.RV();
                  LD = null === JD ? oz.i : String(JD);
                  break
                }
                case "eu":
                case "yu":
                  LD = oz.i;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${BD}`)
              }
              if (void 0 === LD) throw new Error(`Metric ${BD} has no value`);
              yD[BD] = LD
            }
            return yD
          }(this.shell, {
            cpuFrameMs: JD,
            refreshHz: FD,
            cpuBottleneck: kD,
            frameIntervalCv: sD,
            ...uD
          }, pD, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), rD, tD);
        if (BD = this.shell.writeCmd, LD = eD.pd, SD = function(DD) {
            const JD = (0, SF.f)((0, ps.f)(DD)),
              FD = new Uint8Array(hD.he.BYTES + JD.length);
            return new DataView(FD.buffer).setUint16(0, ps.d.AnalyticsUpdate, !0), FD.set(JD, hD.he.BYTES), FD
          }(GD), (0, ds.c)(), !BD(hD.n.Send, LD, SD)) return this.unsentPage = rD, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var BD, LD, SD;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, az.f), (0, Qz.o)(GD, "wasm", yD)
      }
    }
    var Vj = FD(48),
      bj = FD(1812),
      Tj = FD(4614),
      ij = FD(1200),
      mj = FD(791),
      Kj = FD(42108),
      Ej = FD(7563);
    const Yj = new Set(["forward", "backward", "left", "right"].flatMap((DD => Vj.n[DD]))),
      Mj = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Nj {
      constructor(DD) {
        this.deps = DD, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(DD, JD, FD) {
        const kD = aj(DD, JD);
        !this.reported && null !== kD && this.deps.inTouchLayout() && (this.held.add(kD), this.keys.add(`${DD||"none"}/${JD}`), this.since ??= FD)
      }
      keyUp(DD, JD) {
        const FD = aj(DD, JD);
        null !== FD && this.held.delete(FD), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(DD) {
        if (this.reported || null === this.since) return;
        const JD = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === JD) return void this.releaseAll();
        if (DD - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, JD)), this.padInHold ||= this.deps.padActive(), DD - this.since < 1500) return;
        const FD = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, FD || this.stillHolds++, (FD || this.stillHolds >= 3) && (this.reported = !0, this.deps.Bj({
          moved: FD,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (FD ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function aj(DD, JD) {
      if ("" !== DD) return Yj.has(DD) ? DD : null;
      const FD = JD.toLowerCase();
      return Mj.has(FD) ? FD : null
    }

    function Rj() {
      const DD = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((DD => DD ? [DD.id.slice(0, 60)] : []));
      return DD.length > 0 ? DD.join(" | ") : "none"
    }

    function Hj(DD) {
      const JD = DD.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, ej.logClientLineFromEveryPage)(JD, {
        ...(0, ij.b)(),
        client: "wasm",
        keys: DD.keys.slice(0, 120),
        holds: String(DD.holds),
        max_speed: DD.maxSpeed.toFixed(2),
        active_device: XF.e.get("activeInputDevice"),
        pads: Rj().slice(0, 160),
        pad_holds: String(DD.padHolds),
        focused: String(document.hasFocus()),
        site: mj.siteUsed,
        mobile: String((0, Bd.isMobile)()),
        Xd: (0, Wz.b)(),
        android: String((0, Tj.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Tj.e)(navigator.userAgent))
      })
    }

    function oj(DD) {
      const JD = new Nj({
        speed: () => function(DD) {
          if (null === DD || void 0 === DD || !DD.isCoreRunning || !DD.localPlayerAlive()) return null;
          const JD = DD.api.apiView;
          return Math.hypot(hD.y.localVel(JD, 0, 0), hD.y.localVel(JD, 0, 2))
        }(DD()),
        inTouchLayout: () => XF.e.get("isTouchScreen") && "inGame" === XF.e.get("gameState") && !(0, yj.t)(),
        joystickPushed: Kj.h,
        padActive: bj.j,
        Bj: Hj
      });
      let FD = 0;
      const kD = () => {
          window.clearInterval(FD), FD = 0
        },
        sD = DD => {
          DD.repeat || (0, Ej.d)(DD.target) || (JD.keyDown(DD.code, DD.key, performance.now()), JD.timing && 0 === FD && (FD = window.setInterval((() => {
            JD.sample(performance.now()), JD.done ? dD() : JD.timing || kD()
          }), 100)))
        },
        UD = DD => {
          JD.keyUp(DD.code, DD.key)
        },
        xD = () => {
          JD.releaseAll()
        };
      window.addEventListener("keydown", sD, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", UD, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", xD);
      const dD = () => {
        kD(), window.removeEventListener("keydown", sD, {
          capture: !0
        }), window.removeEventListener("keyup", UD, {
          capture: !0
        }), window.removeEventListener("blur", xD)
      };
      return dD
    }
    var gj = FD(45427);

    function vj(DD, JD, FD) {
      const kD = new Map;
      return function(DD, JD, FD) {
        var kD, sD, UD, xD, dD, uD, pD;
        const zD = (0, gj.b)(DD, JD, FD[0], FD[1], FD[2]),
          jD = zD ? null !== (kD = zD.textCell) && void 0 !== kD ? kD : zD.rect.anchor : FD,
          tD = JD(jD[0], jD[1], jD[2]);
        return {
          pos: [FD[0], FD[1], FD[2]],
          noticeboardSpan: zD && {
            width: zD.rect.width,
            height: zD.rect.height
          },
          text: null !== (sD = null === tD || void 0 === tD || null === (UD = tD.persisted) || void 0 === UD || null === (xD = UD.shared) || void 0 === xD ? void 0 : xD.text) && void 0 !== sD ? sD : "",
          textSize: null !== (dD = null === tD || void 0 === tD || null === (uD = tD.persisted) || void 0 === uD || null === (pD = uD.shared) || void 0 === pD ? void 0 : pD.textSize) && void 0 !== dD ? dD : null
        }
      }(((DD, FD, kD) => JD.az(DD, FD, kD)), ((JD, FD, sD) => {
        const UD = `${JD},${FD},${sD}`;
        return kD.has(UD) || kD.set(UD, (0, Xk.b)(DD, JD, FD, sD)), kD.get(UD)
      }), FD)
    }

    function Pj(DD) {
      if (DD === Vx.e) return 0;
      const JD = (0, mx.e)(DD);
      if (void 0 !== JD && JD <= LU.MAX_BLOCK_ID) return JD;
      const FD = (0, mx.e)(DD.split("|")[0]);
      if (void 0 !== FD && FD <= LU.MAX_BLOCK_ID && (0, LU.rootMetaDescOf)(FD) === DD) return FD;
      throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var lj = FD(43995);

    function Oj(DD) {
      const JD = null !== DD && 0 !== (hD.y.playerFlags(DD.api.apiView, 0) & hD.Sd.CursorAim);
      JD !== (0, lj.p)() && (0, lj.N)(JD, null !== DD)
    }

    function Qj(DD) {
      return (0, EU.c)(YU.G, DD)
    }
    var Xj = FD(44195);
    const wj = new class {
      constructor(DD) {
        this.importGame = DD, this.loads = new Map, this.loaded = new Map
      }
      load(DD) {
        const JD = (0, UD.cc)(DD);
        if (!xD.has(JD)) return Promise.resolve(void 0);
        let FD = this.loads.get(JD);
        return FD || (FD = this.importGame(JD).then((DD => {
          const FD = DD.default;
          if ("function" !== typeof FD) throw new Error(`${JD}'s client code has no default-exported factory`);
          return this.loaded.set(JD, FD), FD
        })).catch((DD => {
          throw this.loads.delete(JD), DD
        })), this.loads.set(JD, FD)), FD
      }
      loadedFactory(DD) {
        const JD = (0, UD.cc)(DD);
        if (!xD.has(JD)) return;
        const FD = this.loaded.get(JD);
        if (!FD) throw new Error(`${JD}'s client code started before it loaded`);
        return FD
      }
    }((DD => FD(55334)(`./${DD}/${DD}Client`)));
    let Wj = null,
      Aj = null;
    async function Dt(DD) {
      Wj ??= Promise.all([FD.e(358), FD.e(128), FD.e(37)]).then((() => FD(66269))).then((DD => {
        Aj = DD.createDefaultClientPlugins
      }), (DD => {
        throw Wj = null, DD
      })), await Promise.all([wj.load(DD), Wj])
    }

    function Jt(DD) {
      DD.load(new lk(rx, new Lx))
    }
    let Ft = !1;
    const kt = new WeakMap;

    function st(DD) {
      try {
        DD()
      } catch (JD) {
        console.error("[bloxd-wasm-client] a session-end step failed", JD)
      }
    }

    function Ut(DD, JD) {
      ! function() {
        var DD, JD;
        ex.Howler.volume();
        const FD = ex.Howler;
        null === (DD = FD._autoResume) || void 0 === DD || DD.call(FD), null === (JD = FD._autoSuspend) || void 0 === JD || JD.call(FD)
      }();
      const FD = new fD(JD.core, JD.memory, JD.audio);
      let UD;
      try {
        UD = new Hx(FD, JD.options)
      } catch (tD) {
        return DD.crash(gx.H, tD), null
      }(0, pD.h)(ox(FD, UD));
      const xD = new Fz({
        running: DD,
        api: FD,
        core: JD.core,
        memory: JD.memory,
        staleOr: JD.staleOr,
        reportFault: JD.reportReplayFault,
        options: JD.options,
        sessionInfo: JD.sessionInfo,
        replayShaderPack: JD.replayShaderPack
      });
      (0, SU.C)();
      const jD = new Fx({
        api: FD,
        tables: UD,
        sessionInfo: JD.sessionInfo,
        gameFactory: DD => wj.loadedFactory(DD),
        defaultPlugins: (DD, JD, FD, kD) => {
          if (null === Aj) throw new Error("The default plugins started before they loaded");
          return Aj(DD, JD, FD, kD)
        },
        serverOptions: JD.options,
        onNetEvent: DD => {
          xD.netEvent(DD), JD.onNetEvent(DD)
        },
        playSound: (DD, FD, kD, sD, UD, xD, dD) => JD.audio.playGame(DD, FD, kD, sD, UD, xD, dD),
        preloadSounds: DD => {
          JD.audio.preload(Mk(DD))
        },
        onSessionEnd: () => {
          st(sD.k), st(Cx), st((() => {
            kD.d.closeDialog()
          })), st((() => {
            JD.audio.endSession()
          }))
        },
        beforeWrite: JD.beforeWrite,
        beforeOp: JD.beforeOp,
        cameraScreen: cx,
        showCameraFacing: Zx,
        reportCameraFault: JD.reportCameraFault,
        onEventOverflow: JD.onEventOverflow,
        screenBandY: uD.o,
        replayEntities: xD.entityHooks,
        hasPackModel: JD.hasPackModel,
        connectionSuspended: JD.connectionSuspended
      });
      return jD.attach(DD), kt.set(jD, xD), xx(jD.items, JD.audio), JD.audio.preload(Mk(jx)),
        function(DD) {
          DD.setClientFreeCameraGrant("isDev", !1);
          const JD = JD => {
            DD.setClientFreeCameraGrant("hasDeveloperRank", JD.playerHasRank("developer"))
          };
          dt.set(DD, (0, dD.j)("userContextUpdated", JD))
        }(jD), Ft || (Ft = !0, (0, dD.j)("appManagerUpdated|menuStack", (DD => {
          0 === DD.length && (0, zD.w)().includes(zD.g) && (0, zD.z)(zD.g)
        }))), jD
    }

    function xt(DD) {
      try {
        DD.closeGame()
      } finally {
        var JD, FD;
        null === (JD = kt.get(DD)) || void 0 === JD || JD.stop(), kt.delete(DD), null === (FD = dt.get(DD)) || void 0 === FD || FD(), dt.delete(DD)
      }
    }
    const dt = new WeakMap
  },
  44005: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => nD,
      h: () => tD,
      i: () => LD,
      l: () => fD,
      n: () => SD,
      q: () => qD
    });
    var kD = FD(850),
      sD = FD(18),
      UD = FD(22),
      xD = FD(5689),
      dD = FD(1578),
      uD = FD(38553),
      pD = FD(944),
      zD = FD(105),
      jD = FD(848);

    function tD() {
      var DD;
      const JD = (0, xD.C)(),
        FD = function(DD, JD) {
          return {
            sampleCount: DD.antiAliasing ? 4 : 1,
            n: (0, xD.s)(DD.pixelScale, JD),
            pixelated: (0, xD.p)(DD.pixelSmoothing)
          }
        }(sD.e.get("clientEscMenuOptions"), JD);
      return FD.sampleCount > 1 && (0, uD.b)() && (FD.sampleCount = 1), FD.n = null !== (DD = (0, uD.m)()) && void 0 !== DD ? DD : FD.n, kD.j.includes((0, zD.getSoftwareRenderer)()) && (FD.sampleCount = 1, FD.n = Math.max(FD.n, (0, xD.s)(jD.t.pixelScale, JD))), FD
    }
    let eD = null,
      yD = null;
    const hD = new Set;
    let rD = null;

    function GD() {
      for (const DD of hD) DD()
    }

    function BD() {
      if (null === eD) {
        const DD = document.createElement("div");
        DD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", DD.setAttribute("aria-hidden", "true"), document.body.append(DD), yD = DD, eD = new xD.c(DD, GD)
      }
      return eD
    }

    function LD(DD) {
      const JD = (0, xD.l)(),
        [FD, kD] = BD().size(JD);
      return (0, xD.k)(FD, kD, JD, DD.n)
    }

    function SD(DD) {
      var JD, FD, kD, sD;
      const UD = (0, xD.l)(),
        [uD, pD] = BD().size(UD);
      if (uD <= 0 || pD <= 0) return null;
      const zD = (0, xD.k)(uD, pD, UD, tD().n);
      return (0, xD.g)(DD, zD), DD.style.left = `${null!==(JD=null===(FD=rD)||void 0===FD?void 0:FD.rect.left)&&void 0!==JD?JD:0}px`, DD.style.top = `${null!==(kD=null===(sD=rD)||void 0===sD?void 0:sD.rect.top)&&void 0!==kD?kD:0}px`, (0, dD.nb)(DD.style, rD), zD
    }

    function fD(DD) {
      rD = DD, BD(), (0, dD.db)(yD.style, DD, ""), GD()
    }

    function nD(DD, JD) {
      DD.style.imageRendering = (0, xD.E)(JD.pixelated)
    }

    function qD(DD, JD) {
      const FD = (0, UD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          nD(DD, tD()), JD()
        })),
        kD = (0, uD.B)(JD),
        sD = (0, pD.u)(JD);
      return BD(), hD.add(JD), () => {
        FD(), kD(), sD(), hD.delete(JD)
      }
    }
  },
  44068: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      f: () => nD,
      g: () => zD,
      j: () => bD,
      k: () => eD,
      n: () => VD,
      p: () => ZD,
      r: () => iD,
      u: () => mD,
      x: () => CD
    });
    var kD = FD(3297),
      sD = FD(5625);
    const UD = 8388608,
      xD = 65536;
    const dD = 1e3,
      uD = 3e4;
    class pD extends Error {
      constructor(DD, JD, FD) {
        super(`${"fetch"===DD?"fetching":"decoding"} ${JD} failed`, FD), this.stage = DD, this.source = JD, this.name = "ShellImageError"
      }
    }
    async function zD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.y,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return yD(await jD(DD, JD), "string" === typeof DD ? DD : null, FD)
    }
    async function jD(DD, JD) {
      if ("string" !== typeof DD) return DD;
      try {
        return await JD(DD)
      } catch (FD) {
        throw new pD("fetch", DD, {
          cause: FD
        })
      }
    }
    let tD = null;

    function eD(DD) {
      tD = DD
    }
    async function yD(DD, JD, FD) {
      const kD = tD,
        sD = null === kD ? 0 : performance.now();
      let UD, xD = 0;
      try {
        const JD = new Blob([DD.slice()], {
            type: "image/png"
          }),
          sD = createImageBitmap(JD, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: FD
          });
        xD = null === kD ? 0 : performance.now(), UD = await sD
      } catch (dD) {
        throw new pD("decode", null !== JD && void 0 !== JD ? JD : `${DD.byteLength} bytes`, {
          cause: dD
        })
      }
      if (null !== kD) try {
        kD({
          url: JD,
          bytes: DD.byteLength,
          width: UD.width,
          height: UD.height,
          startMs: sD,
          returnedMs: xD,
          resolvedMs: performance.now()
        })
      } catch (uD) {
        console.warn("an image decode listener threw", uD)
      }
      return UD
    }
    let hD = null;
    const rD = new Map;
    let GD = 1;
    const BD = new Map,
      LD = new Map,
      SD = new Map;
    let fD = null;

    function nD(DD) {
      var JD;
      if (hD = DD, null !== DD) {
        null === (JD = DD.o4) || void 0 === JD || JD.call(DD, cD);
        for (const [JD, FD] of rD) qD(DD, JD, FD);
        rD.clear()
      }
    }

    function qD(DD, JD, FD) {
      BD.has(JD) && void 0 !== DD.J_ ? DD.J_(JD, FD) : DD.O4(JD, FD)
    }

    function ID(DD, JD) {
      hD ? qD(hD, DD, JD) : rD.set(DD, JD)
    }

    function cD(DD) {
      const JD = BD.get(DD);
      void 0 === JD || JD.decoding || (JD.decoding = !0, yD(JD.bytes, JD.url, JD.orientation).then((FD => {
        JD.decoding = !1, BD.get(DD) === JD ? (JD.failures = 0, ID(DD, FD)) : FD.close()
      }), (FD => {
        JD.decoding = !1, JD.failures++, 1 === JD.failures && console.warn(`shellImages: decoding image ${DD} again failed; trying again until it decodes`, FD), setTimeout((() => {
          cD(DD)
        }), Math.min(dD * 2 ** (JD.failures - 1), uD))
      })))
    }

    function CD() {
      var DD;
      return "function" === typeof(null === (DD = hD) || void 0 === DD ? void 0 : DD.IJD)
    }

    function ZD(DD, JD, FD) {
      const kD = hD;
      if (void 0 === (null === kD || void 0 === kD ? void 0 : kD.IJD)) return null;
      const sD = GD++;
      return kD.IJD(sD, JD, FD, DD), sD
    }

    function VD(DD) {
      const JD = GD++;
      return ID(JD, DD), JD
    }
    async function bD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.y,
        sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (UD && "string" === typeof JD && function() {
          if (null === fD) {
            if ("undefined" === typeof window) return !1;
            let DD = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === DD) try {
              DD = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            fD = "off" !== DD
          }
          return fD
        }()) {
        const kD = function(DD, JD, FD, kD) {
          const sD = `${FD} ${DD}`,
            UD = LD.get(sD);
          if (void 0 === UD) {
            const UD = {
              key: sD,
              holders: new Set([kD]),
              loaded: TD(DD, JD, FD, !0)
            };
            return LD.set(sD, UD), UD.loaded.then((DD => {
              SD.set(DD.id, UD)
            }), (() => {
              LD.get(sD) === UD && LD.delete(sD)
            })), UD.loaded
          }
          if (UD.holders.has(kD)) return null;
          return UD.holders.add(kD), UD.loaded.catch((() => TD(DD, JD, FD, !0)))
        }(JD, FD, sD, DD);
        if (null !== kD) return kD
      }
      return TD(JD, FD, sD, UD)
    }
    async function TD(DD, JD, FD, kD) {
      const dD = "string" === typeof DD ? DD : null,
        uD = await jD(DD, JD),
        pD = await yD(uD, dD, FD),
        {
          width: zD,
          height: tD
        } = pD,
        eD = GD++;
      return kD && zD * tD * 4 >= ((0, sD.m)() ? xD : UD) && BD.set(eD, {
        bytes: uD.slice(),
        url: dD,
        orientation: FD,
        decoding: !1,
        failures: 0
      }), ID(eD, pD), {
        id: eD,
        width: zD,
        height: tD
      }
    }

    function iD(DD, JD) {
      const FD = SD.get(JD);
      void 0 !== FD && (!FD.holders.delete(DD) || FD.holders.size > 0) || KD(JD)
    }

    function mD(DD) {
      const JD = SD.get(DD);
      void 0 !== JD && JD.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : KD(DD)
    }

    function KD(DD) {
      var JD;
      const FD = SD.get(DD);
      void 0 !== FD && (SD.delete(DD), LD.get(FD.key) === FD && LD.delete(FD.key)), BD.delete(DD);
      const kD = rD.get(DD);
      if (kD) return kD.close(), void rD.delete(DD);
      null === (JD = hD) || void 0 === JD || JD.F_(DD)
    }
  },
  37980: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      g: () => dD,
      h: () => xD,
      k: () => sD,
      m: () => kD
    });
    const kD = {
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
      sD = "/textures/dayNight/sun.png",
      UD = "/textures/dayNight/moon.png",
      xD = "/textures/dayNight/stars",
      dD = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38720: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      f: () => xD,
      i: () => pD,
      k: () => uD
    });
    var kD = FD(424);
    const sD = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      UD = {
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

    function xD(DD) {
      var JD;
      return null !== (JD = UD[DD]) && void 0 !== JD ? JD : {
        translationKey: ""
      }
    }
    const dD = {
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

    function uD(DD) {
      return sD.includes(DD)
    }

    function pD(DD) {
      var JD;
      return !0 === (null === DD || void 0 === DD || null === (JD = DD.customAttributes) || void 0 === JD ? void 0 : JD.cannotEnchant)
    }

    function zD(DD) {
      const JD = Math.sin(DD / 80),
        FD = DD => {
          if (DD <= 0) return 0;
          if (DD > 1) return 1;
          let JD = 0;
          const FD = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kD = 0; kD < FD.length; kD++) {
            JD += (kD % 2 === 0 ? 1 : -1) * FD[kD] * Math.pow(DD, 2 + kD) / (2 + kD)
          }
          return 72 * JD
        },
        kD = .3 - .78 * JD,
        sD = .5 - .78 * JD,
        UD = .6 - .7 * JD,
        xD = .8 - .6 * JD;
      let dD = FD(kD),
        uD = FD(sD) - dD,
        pD = FD(UD) - uD - dD,
        zD = FD(xD) - pD - uD - dD;
      kD < .041 && (uD /= 1 - dD, pD /= 1 - dD, zD /= 1 - dD, dD = 0), sD < .041 && (dD /= 1 - uD, pD /= 1 - uD, zD /= 1 - uD, uD = 0), UD < .041 && (dD /= 1 - pD, uD /= 1 - pD, zD /= 1 - pD, pD = 0), xD < .041 && (dD /= 1 - zD, uD /= 1 - zD, pD /= 1 - zD, zD = 0);
      return {
        commonProb: dD,
        uncommonProb: uD,
        rareProb: pD,
        epicProb: zD,
        legendaryProb: 1 - (zD + pD + uD + dD)
      }
    }

    function jD(DD, JD) {
      const {
        min: FD,
        max: sD
      } = dD[DD][JD], UD = kD.d.sampleUniformIntDistribution(FD, sD, "includeMax");
      return {
        ...zD(UD),
        level: UD
      }
    }
  },
  46533: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      f: () => UD,
      i: () => dD,
      l: () => xD,
      n: () => pD
    });
    const kD = 64,
      sD = 8e3,
      UD = 20,
      xD = 10,
      dD = 5e3,
      uD = dD + 3e3;

    function pD(DD, JD) {
      const FD = JSON.stringify(JD);
      return 0 === DD.length || DD.length > kD || FD.length > sD ? (console.error(`Not sending game message ${JSON.stringify(DD.slice(0,kD))}: its type must be 1-${kD} characters and its data's JSON at most ${sD} (${FD.length})`), null) : {
        Uz: DD,
        xz: FD
      }
    }
  },
  43895: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => dD
    });
    var kD = FD(424),
      sD = FD(12758);
    const UD = new Set(sD.l),
      xD = new Map;

    function dD(DD, JD) {
      let FD = xD.get(JD);
      void 0 === FD && (FD = new Map, xD.set(JD, FD));
      let sD = FD.get(DD);
      return void 0 === sD && (sD = `${DD}${(0,kD.y)(JD)}`, FD.set(DD, sD)), sD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);