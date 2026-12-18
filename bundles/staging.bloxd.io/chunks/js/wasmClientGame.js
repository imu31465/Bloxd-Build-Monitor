export const id = 84;
export const ids = [84];
export const modules = {
  54989: (ee, Pe, Ne) => {
    var Me = {
      "./bedwars/bedwarsClient": [65884, 152, 224, 154, 297, 11],
      "./bridgeBattle/bridgeBattleClient": [66005, 12],
      "./buildAFactory2/buildAFactory2Client": [66007, 105, 107, 106, 108, 103, 222, 13],
      "./carDash/carDashClient": [66054, 108, 14],
      "./classic/classicClient": [66062, 15],
      "./classic/smp2/smp2Client": [66067, 16],
      "./clutch/clutchClient": [66083, 17],
      "./containmentBreach/containmentBreachClient": [66092, 18],
      "./cooking/cookingClient": [66220, 19],
      "./defusal/defusalClient": [66229, 20],
      "./frontline/frontlineClient": [66236, 105, 107, 106, 108, 103, 21],
      "./goalRush/goalRushClient": [66265, 22],
      "./greenville/greenvilleClient": [66272, 221, 23],
      "./hideseek/hideseekClient": [66351, 24],
      "./luckyBedwars/luckyBedwarsClient": [66355, 152, 224, 154, 297, 25],
      "./murderMystery/murderMysteryClient": [66362, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66364, 27],
      "./oneBlock/oneBlockClient": [66371, 28],
      "./plots/plotsClient": [66389, 364, 222, 29],
      "./pvpCiv/pvpCivClient": [66465, 30],
      "./secretSanta/secretSantaClient": [66467, 332, 31],
      "./shooting/shootingClient": [66492, 224, 154, 32],
      "./skyIslands/skyIslandsClient": [66499, 33],
      "./skyblock/skyblockClient": [66503, 107, 328, 365, 133, 221, 34],
      "./snowballForts/snowballFortsClient": [66594, 224, 35],
      "./tsunami/tsunamiClient": [66600, 36]
    };

    function qe(ee) {
      if (!Ne.o(Me, ee)) return Promise.resolve().then((() => {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }));
      var Pe = Me[ee],
        qe = Pe[0];
      return Promise.all(Pe.slice(1).map(Ne.e)).then((() => Ne(qe)))
    }
    qe.keys = () => Object.keys(Me), qe.id = 54989, ee.exports = qe
  },
  38968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      d: () => le,
      g: () => te
    });
    var Me = Ne(141);
    const qe = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ye = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ye = qe;
    new Map, new Map, new Map;

    function te(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function le(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(Ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function se(ee, Pe) {
      const Ne = ee[Pe];
      return void 0 === Ne || null === ("pet" === Pe ? te(Ne) : le(Ne)) ? null : Ne
    }
  },
  46236: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      e: () => Ye
    });
    var Me = Ne(141),
      qe = Ne(38968);

    function ye(ee, Pe) {
      return "pet" === ee || "aura" === ee ? (0, qe.b)(Pe, ee) : null
    }

    function Ye(ee, Pe) {
      var Ne, ye, Ye;
      return null !== (Ne = null !== (ye = (0, Me.e)(ee, Pe)) && void 0 !== ye ? ye : null === (Ye = (0, qe.d)(Pe)) || void 0 === Ye ? void 0 : Ye.ownInFirstPerson) && void 0 !== Ne && Ne
    }
  },
  42023: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne, Me) {
      return !(Ne && !ee.aimable) && (!Pe || ee.gun && "head" !== Me)
    }

    function qe(ee) {
      return Math.max(.1 * ee, 1)
    }

    function ye(ee, Pe) {
      return !ee && Pe
    }
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe,
      j: () => Me
    })
  },
  42028: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => Ye
    });
    let Me = null;
    const qe = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      ye = {
        crosshairAccuracy: ee => {
          const Pe = qe.crosshairAccuracy.at(-1);
          Pe ? Pe.hook(ee) : Me = ee
        },
        turnDamageIndicators: ee => {
          var Pe;
          null === (Pe = qe.turnDamageIndicators.at(-1)) || void 0 === Pe || Pe.hook(ee)
        },
        turnSoundCues: ee => {
          var Pe;
          null === (Pe = qe.turnSoundCues.at(-1)) || void 0 === Pe || Pe.hook(ee)
        }
      };

    function Ye(ee, Pe) {
      const Ne = {
          hook: Pe
        },
        Ye = qe[ee];
      if (Ye.push(Ne), "crosshairAccuracy" === ee && null !== Me) {
        const ee = Me;
        Me = null, ye.crosshairAccuracy(ee)
      }
      return () => {
        const ee = Ye.indexOf(Ne); - 1 !== ee && Ye.splice(ee, 1)
      }
    }

    function te() {
      return ye
    }
  },
  38880: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => Ye,
      g: () => le,
      i: () => se,
      j: () => te
    });
    var Me = Ne(99),
      qe = Ne(2408);
    const ye = ".bloxdreplay",
      Ye = "application/octet-stream";

    function te() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ye}`
    }

    function le() {
      return !(0, Me.isMobileApp)()
    }

    function se(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te();
      return (0, qe.b)(new Blob([ee], {
        type: Ye
      }), Pe), Pe
    }
  },
  39121: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      e: () => ye
    });
    var Me = Ne(12995);
    let qe = {
      open: async () => {
        throw new Error(Me.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ye(ee) {
      qe = ee
    }

    function Ye() {
      return qe
    }
  },
  54983: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => qe
    });
    const Me = new Map;

    function qe(ee, Pe) {
      Me.set(ee, Pe)
    }

    function ye(ee) {
      return ee ? Me.get(ee) : void 0
    }
  },
  12995: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => se,
      k: () => Qe,
      m: () => le
    });
    var Me = Ne(29);
    const qe = 1500,
      ye = 1e3,
      Ye = {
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
      te = new Set(Object.values(Ye).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function le(ee) {
      return ee instanceof Error && te.has(ee.message) ? ee.message : void 0
    }

    function se(ee) {
      Me.l.Dx("hideBottomMessage", ee.text)
    }

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.timeoutMs) && void 0 !== Pe ? Pe : "Error" === ee.type ? qe : ye;
      Me.l.Dx("showBottomMessage", {
        message: ee.text,
        timeoutLength: Ne,
        type: ee.type
      })
    }
  },
  38843: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => qe
    });
    var Me = Ne(23);

    function qe(ee, Pe) {
      return ee && !Pe
    }

    function ye() {
      return qe(Me.d.get("isTouchScreen"), Me.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41647: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      h: () => te,
      k: () => se,
      n: () => le,
      q: () => de
    });
    var Me = Ne(760),
      qe = Ne(2408),
      ye = Ne(7850);
    class Ye {
      constructor(ee, Pe) {
        this.width = ee, this.capacity = Pe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Pe)
      }
      push(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = this.data,
          Me = this.next * this.width;
        for (let qe = 0; qe < this.width; qe++) Ne[Me + qe] = ee[Pe + qe];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ne = [],
          Me = (this.next - this.size + this.capacity) % this.capacity;
        for (let qe = 0; qe < this.size; qe++) {
          const ye = (Me + qe) % this.capacity * this.width;
          this.data[ye + ee] >= Pe && Ne.push(Array.from(this.data.subarray(ye, ye + this.width)))
        }
        return Ne
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const te = 16,
      le = {
        idle: 0,
        Ax: 1,
        cPe: 2,
        aPe: 3,
        FL: 4
      },
      se = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Qe = {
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
      xe = 12e3,
      Re = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Le = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      me = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      he = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ue = ["nowMs", "change", "count"];

    function He(ee) {
      return "js" === ee ? Qe.jsClient : Qe.wasmClient
    }
    class Xe {
      constructor() {
        this.steps = new Ye(te, xe), this.events = new Ye(Le.length, xe), this.frames = new Ye(me.length, xe), this.cameraSets = new Ye(ye.e, 256), this.changes = new Ye(ue.length, 256)
      }
    }
    const de = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Le.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Pe) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(He(ee)) : Pe && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Qe.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Xe, null !== this.startedClient && this.changeAt(this.startedAtMs, He(this.startedClient), 1))
      }
      step(ee, Pe) {
        var Ne;
        ee[Pe + 6] !== le.FL && (null === (Ne = this.rings) || void 0 === Ne || Ne.steps.push(ee, Pe))
      }
      cameraSet(ee, Pe) {
        var Ne;
        null === (Ne = this.rings) || void 0 === Ne || Ne.cameraSets.push(ee, Pe)
      }
      mouseMove(ee, Pe) {
        const Ne = this.rings;
        if (null === Ne) return;
        const Me = this.sample;
        Me[0] = ee.timeStamp, Me[1] = performance.now(), Me[2] = ee.movementX, Me[3] = ee.movementY, Me[4] = Pe ? 1 : 0, Ne.events.push(Me)
      }
      frame(ee, Pe, Ne, Me) {
        const qe = this.rings;
        if (null === qe || Me === se.none) return;
        const ye = this.sample;
        ye[0] = performance.now(), ye[1] = ee, ye[2] = Pe, ye[3] = Ne, ye[4] = Me, qe.frames.push(ye)
      }
      change(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Pe)
      }
      changeAt(ee, Pe, Ne) {
        const Me = this.rings;
        if (null === Me) return;
        const qe = this.sample;
        qe[0] = ee, qe[1] = Pe, qe[2] = Ne, Me.changes.push(qe)
      }
      dumpText() {
        var ee, Pe;
        const Ne = this.rings;
        return [`look records (${this.startedClient}): ${Re.join(",")}`, ...null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Le.join(",")}`, ...null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.events.lines()) && void 0 !== Pe ? Pe : []].join("\n")
      }
      toJson(ee, Pe) {
        var Ne;
        const qe = ee - 6e4,
          ye = this.rings,
          Ye = function(ee, Pe) {
            var Ne;
            let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ye = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.rows(Me, qe)) && void 0 !== Ne ? Ne : [];
            return {
              columns: Pe,
              fromMs: 0 === ye.length ? null : ye[0][Me],
              rows: ye
            }
          };
        return {
          version: Me.b,
          client: null !== (Ne = this.startedClient) && void 0 !== Ne ? Ne : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          HL: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Pe,
          outcomes: le,
          frameKinds: se,
          changes: Qe,
          lookSteps: Ye(null === ye || void 0 === ye ? void 0 : ye.steps, Re),
          mouseMoves: Ye(null === ye || void 0 === ye ? void 0 : ye.events, Le, 1),
          frames: Ye(null === ye || void 0 === ye ? void 0 : ye.frames, me),
          cameraSets: Ye(null === ye || void 0 === ye ? void 0 : ye.cameraSets, he),
          pageChanges: Ye(null === ye || void 0 === ye ? void 0 : ye.changes, ue)
        }
      }
      save(ee) {
        const Pe = JSON.stringify(this.toJson(performance.now(), ee));
        (0, qe.b)(new Blob([Pe], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46234: (ee, Pe, Ne) => {
    function Me(ee) {
      switch (ee.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Ye,
      k: () => qe,
      n: () => Me
    });
    const qe = 8,
      ye = 4,
      Ye = 3
  },
  13033: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(23),
      qe = Ne(1150),
      ye = Ne(99);

    function Ye() {
      const ee = Me.d.get("clientEscMenuOptions");
      return Me.d.get("isTouchScreen") || (0, ye.isMobile)() ? (0, qe.p)(ee) : ee.mouseSensitivity
    }
  },
  12884: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      d: () => Ye,
      e: () => te,
      h: () => le
    });
    var Me = Ne(29);
    const qe = "touchSprintChanged";
    let ye = !0;

    function Ye() {
      return ye
    }

    function te(ee) {
      ee !== ye && (ye = ee, Me.l.Dx(qe, ee))
    }

    function le(ee, Pe) {
      return null !== ee && null !== Pe && ee > Pe
    }
  },
  54975: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe
    });
    const Me = ["recording", "freecam", "keyframe"];

    function qe() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  43685: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      f: () => le,
      g: () => te
    });
    var Me = Ne(1609),
      qe = Ne(43666);
    const ye = new TextDecoder,
      Ye = new TextEncoder;

    function te(ee, Pe) {
      const Ne = ee.queries.entityName(Pe);
      if (Ne === qe.Mc) return;
      const Ye = ee.memoryData(ee.scratch(), 4 + Ne, 4, "entity_name's answer");
      if (!Ye) return;
      const te = Ye.getUint32(0, !0),
        le = ye.decode(new Uint8Array(Ye.buffer, Ye.byteOffset + 4, Ne));
      return (0, Me.d)(le, !1, te === qe.Qd ? null : te)
    }

    function le(ee, Pe, Ne) {
      const Me = Ye.encode(Ne);
      if (Me.length > qe.Fb) return !1;
      const ye = ee.memoryView(Uint8Array, ee.scratch(), Me.length, "has_effect's name");
      return !!ye && (ye.set(Me), 1 === ee.queries.hasEffect(Pe, Me.length))
    }

    function se(ee, Pe, Ne, Me) {
      const Ye = ee.queries.blockData(Pe, Ne, Me);
      if (Ye === qe.Mc) return;
      const te = ee.memoryView(Uint8Array, ee.scratch(), Ye, "block_data's answer");
      return te ? JSON.parse(ye.decode(te)) : void 0
    }
  },
  38824: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      d: () => le
    });
    var Me = Ne(23);
    const qe = 24,
      ye = "farNametags",
      Ye = 1e5;

    function te() {
      var ee;
      return null === (ee = Me.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function le() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(ye),
          Pe = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Pe) && Pe >= 0 ? Math.min(Pe, Ye) : null
      }()) && void 0 !== ee ? ee : te() ? 0 : qe
    }
  },
  46231: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      blockIdOf: () => HR,
      clearWasmCameraScreen: () => WY,
      creativeItemIds: () => Hy.creativeItemIds,
      decodeMapSettings: () => VR,
      drainTextRerasters: () => WQ.b,
      enchantmentPerksOf: () => Hy.enchantmentPerksOf,
      endGameHost: () => vR,
      followCursorAim: () => dR,
      followMenuPrefs: () => Dt,
      loadAudio: () => zR,
      loadClientGame: () => KR,
      loadTextIcons: () => WQ.f,
      rasterText: () => zQ.c,
      readBoardToEdit: () => uR,
      readDrawCensus: () => FR.d,
      setTextHost: () => WQ.l,
      setTextLocalPlayer: () => WQ.o,
      showInCreativeInvenOf: () => Hy.showInCreativeInvenOf,
      startGameHost: () => JR,
      startShellAnalytics: () => bx,
      startSkyFeed: () => yx,
      textChanged: () => WQ.q,
      warmText: () => zQ.i,
      wasmCameraScreen: () => zY,
      watchTouchWalkKeys: () => mR
    });
    Ne(41793);
    var Me = Ne(1381),
      qe = Ne(42124),
      ye = Ne(459);
    const Ye = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var te = Ne(29),
      le = Ne(6419),
      se = Ne(42122),
      Qe = Ne(1663),
      xe = Ne(746),
      Re = Ne(45251),
      Le = Ne(7847),
      me = Ne(41447),
      he = Ne(43666);
    const ue = he.Lb / 4,
      He = he.q.PlaySound,
      Xe = he.q.SoundReset,
      de = Le.Z.ReplayFailed,
      Ve = Le.Z.RecorderEvent;
    class Fe {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ee, this.memory = Pe, this.audio = Ne, this.serverIds = new Int32Array(256).fill(he.$c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(he.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new he.Z(ee, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.ree(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ee, Pe) {
        const Ne = this.eventView();
        return new Uint8Array(Ne.buffer, Ne.byteOffset + ee, Pe)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return he.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return he.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ee = this.apiView,
          Pe = he.u.entRenderPtr(ee, 0),
          Ne = he.u.entVisPtr(ee, 0),
          Me = he.u.entCapacity(ee, 0);
        if (Pe !== this.renderPtr || Ne !== this.visPtr || Me !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Pe, this.visPtr = Ne, this.capacity = Me, this.renderBuffer = this.buffer;
          const ee = this.memoryView(Float32Array, Pe, Me * ue, "the render array"),
            qe = this.memoryView(Uint8Array, Ne, Me, "the visibility array");
          this.renderCapacity = ee && qe ? Me : 0, this.render = ee && qe ? ee : new Float32Array(0), this.vis = ee && qe ? qe : new Uint8Array(0)
        }
      }
      memoryView(ee, Pe, Ne, Me) {
        try {
          return (0, me.m)(ee, this.memory().buffer, Pe, Ne, Me)
        } catch (qe) {
          return this.keepCorruption(qe), null
        }
      }
      memoryData(ee, Pe, Ne, Me) {
        try {
          return (0, me.c)(this.memory().buffer, ee, Pe, Ne, Me)
        } catch (qe) {
          return this.keepCorruption(qe), null
        }
      }
      scratchData(ee, Pe) {
        const Ne = this.scratch(),
          Me = this.scratchView;
        return (null === Me || void 0 === Me ? void 0 : Me.buffer) === this.memory().buffer && Me.byteOffset === Ne && Me.byteLength >= ee ? Me : (this.scratchView = this.memoryData(Ne, ee, 8, Pe), this.scratchView)
      }
      reportCorruption(ee) {
        this.keepCorruption(new me.b(ee))
      }
      keepCorruption(ee) {
        if (!(ee instanceof me.b)) throw ee;
        this.corruption ??= ee
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ee, Pe, Ne) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Me,
          len: qe
        } = ee;
        this.eventsPtr = Me, this.eventsLen = qe, this.eventsBuffer = null;
        const ye = this.eventView();
        for (let se = 0; se < qe;) {
          const ee = ye.getUint32(se, !0),
            Ne = 65535 & ee,
            Me = ee >>> 16,
            qe = se + Le.V;
          if (Ne === he.q.EntitySpawned) {
            var Ye;
            if (Me !== he.Qb.BYTES) throw ze(Ne, se, Me);
            const ee = he.Qb.serverId(ye, qe);
            this.spawned(ee, he.Qb.index(ye, qe), he.Qb.kind(ye, qe)), null === (Ye = Pe.entityAdded) || void 0 === Ye || Ye.call(Pe, ee)
          } else if ((Ne === he.q.ChunkSlot || Ne === he.q.EntityInfoChanged) && !(0, he.ie)(Ne, ye, qe, Me, Pe)) throw ze(Ne, se, Me);
          se = qe + (0, Le.Ge)(Me)
        }
        try {
          var te;
          null === (te = Pe.afterPrescan) || void 0 === te || te.call(Pe), this.throwCorruption(), !Ne() && this.dispatch(ee, Pe, Ne) && (this.throwCorruption(), this.applyListener(), Pe.afterWalk(ee.kind)), this.throwCorruption()
        } catch (le) {
          throw le instanceof me.b && (this.corruption ??= le), le
        } finally {
          Ne() || null !== this.corruption || this.applyDespawns(qe, Pe)
        }
      }
      applyDespawns(ee, Pe) {
        const Ne = this.eventView();
        for (let qe = 0; qe < ee;) {
          const ee = Ne.getUint32(qe, !0),
            ye = qe + Le.V;
          if ((65535 & ee) === he.q.EntityDespawned && ee >>> 16 === he.Qb.BYTES) {
            const ee = he.Qb.serverId(Ne, ye);
            var Me;
            if (this.despawned(ee, he.Qb.index(Ne, ye))) null === (Me = Pe.entityRemoved) || void 0 === Me || Me.call(Pe, ee)
          }
          qe = ye + (0, Le.Ge)(ee >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ee, Pe, Ne) {
        const {
          len: Me,
          net: qe,
          netOffsets: ye
        } = ee;
        let Ye = this.eventView(),
          te = 0;
        for (let Ze = 0; Ze < Me;) {
          const ee = Ye.getUint32(Ze, !0),
            Me = 65535 & ee,
            je = ee >>> 16,
            We = Ze + Le.V;
          let ke = !1;
          if (te < qe.length && ye[te] === Ze) Pe.netEvent(qe[te]), te++, ke = !0;
          else if (Me === Le.Z.LocalPlayerBound) {
            var le;
            if (je !== Le.Rb) throw ze(Me, Ze, je);
            null === (le = Pe.localPlayerBound) || void 0 === le || le.call(Pe, Ye.getInt32(We, !0)), ke = !0
          } else if (Me === Le.Z.LocalHurt) {
            var se;
            if (je !== Le.Nb) throw ze(Me, Ze, je);
            null === (se = Pe.localHurt) || void 0 === se || se.call(Pe, Ye.getInt32(We, !0), Ye.getFloat32(We + 4, !0), Ye.getUint32(We + 8, !0)), ke = !0
          } else if (Me === Le.Z.AttackHit) {
            var Qe;
            if (je !== Le.c) throw ze(Me, Ze, je);
            const ee = Ye.getFloat32(We, !0),
              Ne = Ye.getFloat32(We + 4, !0),
              qe = Ye.getFloat32(We + 8, !0),
              ye = Ye.getUint32(We + 12, !0);
            null === (Qe = Pe.attackHit) || void 0 === Qe || Qe.call(Pe, ee, Ne, qe, 0 !== (ye & Le.i.Crit), 0 !== (ye & Le.i.HitSelf))
          } else if (Me === Le.Z.PhysicsType) {
            var xe;
            if (je !== Le.uc) throw ze(Me, Ze, je);
            null === (xe = Pe.physicsType) || void 0 === xe || xe.call(Pe, Ye.getUint32(We, !0), Ye.getInt32(We + 4, !0)), ke = !0
          } else if (Me === Le.Z.VehicleEffect) {
            var Re;
            const ee = Ke(Ye, We, je);
            if (null === ee) throw ze(Me, Ze, je);
            null === (Re = Pe.vehicleEffect) || void 0 === Re || Re.call(Pe, ee.op, ee.name, ee.icon, ee.level, ee.durationMs), ke = !0
          } else if (Me === Le.Z.ZoomChanged) {
            var me;
            if (je !== Le.ke) throw ze(Me, Ze, je);
            null === (me = Pe.zoomChanged) || void 0 === me || me.call(Pe, Ye.getFloat32(We, !0), Ye.getUint8(We + 4)), ke = !0
          } else if (Me === Le.Z.ZoomDisabled) {
            var ue;
            if (0 !== je) throw ze(Me, Ze, je);
            null === (ue = Pe.zoomDisabled) || void 0 === ue || ue.call(Pe), ke = !0
          } else if (Me === Le.Z.BhopDisabled) {
            var Fe;
            if (0 !== je) throw ze(Me, Ze, je);
            null === (Fe = Pe.bhopDisabled) || void 0 === Fe || Fe.call(Pe), ke = !0
          } else if (Me === Le.Z.GameCamera) {
            var Se;
            null === (Se = Pe.gameCamera) || void 0 === Se || Se.call(Pe, new Uint8Array(Ye.buffer, Ye.byteOffset + We, je).slice()), ke = !0
          } else if (Me === he.q.ChunkSlot || Me === he.q.EntityInfoChanged);
          else if (Me >= He && Me <= Xe) {
            if (this.audio && !this.audio.onAudioEvent(Me, Ye, We, je)) throw ze(Me, Ze, je)
          } else if (Me >= de && Me <= Ve) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Me, Ye, We, je)) throw ze(Me, Ze, je);
              ke = !0
            }
          } else if (Me >= he.ld && Me <= he.nd && Me !== Le.Z.EnvLighting) {
            if (!(0, he.ie)(Me, Ye, We, je, Pe)) throw ze(Me, Ze, je);
            ke = !0
          }
          if (ke) {
            if (Ne()) return !1;
            Ye = this.eventView()
          }
          Ze = We + (0, Le.Ge)(je)
        }
        return !Ne()
      }
      applyListener() {
        var ee;
        if (!this.audio) return;
        const Pe = he.u.audioViewPtr(this.apiView, 0),
          Ne = this.memory().buffer;
        let Me = this.audioView;
        (null === (ee = Me) || void 0 === ee ? void 0 : ee.buffer) === Ne && Me.byteOffset === Pe || (Me = (0, me.c)(Ne, Pe, he.v.BYTES, 8, "the audio view"), this.audioView = Me), Me && this.audio.applyListener(Me)
      }
      indexOf(ee) {
        return this.indexById.get("number" === typeof ee ? ee : +ee)
      }
      isLocal(ee) {
        return ee !== he.$c && ee === he.u.localId(this.apiView, 0)
      }
      oV(ee) {
        const Pe = [0, 0, 0];
        return this.readPosition("number" === typeof ee ? ee : +ee, Pe) ? Pe : null
      }
      readPosition(ee, Pe) {
        const Ne = this.apiView;
        if (void 0 !== this.indexById.get(ee) && this.isLocal(ee)) {
          for (let ee = 0; ee < 3; ee++) Pe[ee] = he.u.localPos(Ne, 0, ee);
          return !0
        }
        return this.readDrawnPosition(ee, Pe)
      }
      readDrawnPosition(ee, Pe) {
        const Ne = this.apiView,
          Me = this.indexById.get(ee);
        if (void 0 === Me || Me >= this.renderCapacity) return Pe[0] = Pe[1] = Pe[2] = NaN, !1;
        const qe = Me * ue;
        for (let ye = 0; ye < 3; ye++) Pe[ye] = this.render[qe + ye] + he.u.origin(Ne, 0, ye);
        return !0
      }
      checkValid(ee) {
        return void 0 !== this.indexOf(ee)
      }
      isAlive(ee) {
        const Pe = this.indexOf(ee);
        if (void 0 === Pe) return null;
        if (this.ensureViews(), Pe >= this.renderCapacity) return null;
        const Ne = this.vis[Pe];
        return 0 === Ne ? null : 0 !== (Ne & he.ge.Alive)
      }
      getEntityType(ee) {
        const Pe = this.indexOf(ee);
        return void 0 === Pe ? this.isLocal("number" === typeof ee ? ee : +ee) ? "Player" : null : Ze(this.kinds[Pe])
      }
      spawned(ee, Pe, Ne) {
        if (Pe >= 1048576) throw new me.b(`entity ${ee} spawned at index ${Pe}`);
        this.ensureIndex(Pe), this.serverIds[Pe] === ee && null !== this.idStr[Pe] || (this.idStr[Pe] = String(ee)), this.serverIds[Pe] = ee, this.kinds[Pe] = Ne, this.indexById.set(ee, Pe)
      }
      despawned(ee, Pe) {
        let Ne = !1;
        return this.indexById.get(ee) === Pe && (this.indexById.delete(ee), Ne = !0), Pe < this.serverIds.length && this.serverIds[Pe] === ee && (this.serverIds[Pe] = he.$c, this.kinds[Pe] = 0, this.idStr[Pe] = null), Ne
      }
      ensureIndex(ee) {
        const Pe = this.serverIds.length;
        if (ee < Pe) return;
        let Ne = 2 * Pe;
        for (; Ne <= ee;) Ne *= 2;
        const Me = new Int32Array(Ne).fill(he.$c);
        Me.set(this.serverIds), this.serverIds = Me;
        const qe = new Uint16Array(Ne);
        qe.set(this.kinds), this.kinds = qe;
        for (let ye = Pe; ye < Ne; ye++) this.idStr.push(null)
      }
      eventView() {
        const ee = this.memory().buffer;
        return ee !== this.eventsBuffer && (this.eventsBuffer = ee, this.events = new DataView(ee, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ee = this.memory().buffer;
        this.buffer = ee, this.viewPtr < 0 && (this.viewPtr = this.core.J_()), this.view = new DataView(ee, this.viewPtr, he.u.BYTES), this.rereadDirectory()
      }
    }

    function Se(ee) {
      return ee >>> he.c === he.t.Item
    }

    function Ze(ee) {
      var Pe, Ne;
      const Me = ee & he.e;
      switch (ee >>> he.c) {
        case he.t.Lifeform:
          return null !== (Pe = xe.f[Me]) && void 0 !== Pe ? Pe : null;
        case he.t.Throwable:
          return null !== (Ne = Re.o[Me]) && void 0 !== Ne ? Ne : null;
        case he.t.Mesh:
          return "Mesh";
        case he.t.Audio:
          return "AudioEntity";
        case he.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const je = new TextDecoder;

    function Ke(ee, Pe, Ne) {
      if (Ne < Le.Id.HEAD_BYTES) return null;
      const Me = ee.getUint32(Pe, !0),
        qe = ee.getUint32(Pe + 20, !0),
        ye = ee.getUint32(Pe + 24, !0),
        Ye = Le.Id.HEAD_BYTES + (0, Le.Ge)(qe);
      if (Me !== Le.Id.UPDATE && Me !== Le.Id.REMOVE || qe > Ne || Ye + ye > Ne) return null;
      const te = (Ne, Me) => je.decode(new Uint8Array(ee.buffer, ee.byteOffset + Pe + Ne, Me)),
        le = ee.getFloat64(Pe + 12, !0);
      return {
        op: Me,
        level: ee.getFloat64(Pe + 4, !0),
        durationMs: Number.isNaN(le) ? null : le,
        name: te(Le.Id.HEAD_BYTES, qe),
        icon: te(Ye, ye)
      }
    }

    function ze(ee, Pe, Ne) {
      return new me.b(`event ${ee} at ${Pe} of ${Ne} bytes`)
    }
    var We = Ne(9560),
      ke = Ne(437);
    var De = Ne(5885),
      Je = Ne(42160),
      ve = Ne(2661),
      pe = Ne(12713),
      Ae = Ne(44058),
      ne = Ne(2608),
      Ue = Ne(42040);
    const we = ["linear", "easeIn", "easeOut", "easeInOut"],
      Ee = ["feet", "eye"],
      Te = ["movement", "camera", "cursor"],
      oe = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function ge(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ee === Pe || Number.isNaN(ee) && Number.isNaN(Pe)) return !0;
      if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
      const Me = ee,
        qe = Pe;
      for (const ye of new Set([...Object.keys(Me), ...Object.keys(qe)]))
        if (!Ne.includes(ye) && !ge(Me[ye], qe[ye])) return !1;
      return !0
    }
    const Ge = 1e4,
      re = 10,
      Be = 120,
      Ce = 128,
      fe = 5e3,
      Ie = 1e4,
      ie = 5e3,
      Oe = 200,
      ce = 333,
      ae = 180,
      be = 64,
      eP = 6e5,
      PP = 64,
      NP = 128,
      MP = 360,
      qP = 90,
      yP = 1e6,
      YP = 1e-6,
      tP = -1,
      lP = 2,
      sP = "#000000";
    var QP = Ne(42339);

    function xP(ee, Pe, Ne, Me) {
      if (!(Me > 0)) return Pe;
      const qe = Pe > ee ? Math.min(Pe, ee + Ne / Me) : Math.max(Pe, ee - Ne / Me);
      return Math.abs(Pe - qe) < 1e-9 ? Pe : qe
    }
    class RP {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Qv = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: sP,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ee) {
        !this.isGoingOut() && this.sinceTurnMs < ce ? this.waiting = {
          turn: "out",
          transition: ee
        } : (this.waiting = null, this.startOut(ee))
      }
      fadeIn(ee) {
        this.isGoingOut() ? this.sinceTurnMs < ce ? this.waiting = {
          turn: "in",
          minMs: ee
        } : (this.waiting = null, this.startIn(ee)) : this.waiting = null
      }
      advance(ee) {
        const Pe = this.waiting;
        if (null === Pe) return this.step(ee);
        const Ne = ce - this.sinceTurnMs;
        if (Ne > ee) return this.step(ee);
        const Me = this.step(Ne);
        return this.waiting = null, "out" === Pe.turn ? this.startOut(Pe.transition) : this.startIn(Pe.minMs), this.step(ee - Ne) || Me
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ee) {
        ("in" === this.phase || null === this.phase && this.clearMs < ce) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ee.colour), this.outMs = ee.outMs, this.holdMs = ee.holdMs, this.inMs = ee.inMs
      }
      startIn(ee) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ee, this.inMs)
      }
      step(ee) {
        const Pe = this.screen;
        this.sinceTurnMs += ee, null === this.phase && (this.clearMs += ee);
        let Ne = !1,
          Me = ee;
        if ("out" === this.phase) {
          const qe = (1 - Pe.alpha) * this.outMs;
          if (Pe.alpha = xP(Pe.alpha, 1, ee, this.outMs), Pe.alpha < 1) return !1;
          this.phase = "hold", this.Qv = 0, Me = Math.max(0, ee - qe), Ne = !0
        }
        let qe = ee;
        if ("hold" === this.phase) {
          this.Qv += Me;
          const ee = Math.min(this.Qv - this.holdMs, this.sinceTurnMs - ce);
          if (ee < 0 || Ne) return Ne;
          this.phase = "in", this.sinceTurnMs = ee, qe = ee
        }
        return "in" === this.phase && (Pe.alpha = xP(Pe.alpha, 0, qe, this.inMs), Pe.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Ne
      }
    }
    const LP = {
      gJ: 0,
      iJ: 0
    };

    function mP(ee, Pe) {
      return Pe[0] = ee[0], Pe[1] = ee[1], Pe[2] = ee[2], Pe
    }

    function hP(ee, Pe) {
      return mP(ee.position, Pe.position), Pe.heading = ee.heading, Pe.pitch = ee.pitch, Pe.fov = ee.fov, Pe
    }

    function uP(ee, Pe) {
      return Array.isArray(ee) && ee.length === Pe && ee.every(Number.isFinite)
    }

    function HP(ee) {
      return uP(ee.position, 3) && Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) && Number.isFinite(ee.fov)
    }
    const XP = we,
      dP = Te,
      VP = Ee;

    function FP(ee, Pe, Ne, Me) {
      return Number.isFinite(ee) ? Math.min(Ne, Math.max(Pe, ee)) : Me
    }

    function SP(ee, Pe, Ne) {
      return void 0 !== ee && Number.isFinite(ee) ? Math.min(Ne, Math.max(Pe, ee)) : void 0
    }

    function ZP(ee) {
      const Pe = yP;
      return [Math.min(Pe, Math.max(-Pe, ee[0])), Math.min(Pe, Math.max(-Pe, ee[1])), Math.min(Pe, Math.max(-Pe, ee[2]))]
    }

    function jP(ee) {
      return "string" === typeof ee ? ee : uP(ee, 3) ? ZP(ee) : void 0
    }
    const KP = new RegExp("^-[1-9][0-9]*$");

    function zP(ee) {
      return "string" === typeof ee && KP.test(ee)
    }

    function WP(ee) {
      const Pe = [];
      if (!Array.isArray(ee)) return Pe;
      for (const Ne of ee.slice(0, PP)) {
        const ee = jP(Ne);
        void 0 === ee || "string" === typeof ee && !zP(ee) || Pe.push(ee)
      }
      return Pe
    }

    function kP(ee) {
      if (!uP(ee, 3)) return;
      const Pe = Math.max(Math.abs(ee[0]), Math.abs(ee[1]), Math.abs(ee[2])),
        Ne = Math.hypot(ee[0] / Pe, ee[1] / Pe, ee[2] / Pe);
      return 0 === Pe || Pe * Ne < YP ? void 0 : [ee[0] / Pe / Ne, ee[1] / Pe / Ne, ee[2] / Pe / Ne]
    }

    function DP(ee) {
      if (void 0 !== ee) return "string" === typeof ee ? XP.includes(ee) ? ee : void 0 : uP(ee, 4) ? [FP(ee[0], 0, 1, 0), FP(ee[1], tP, lP, 0), FP(ee[2], 0, 1, 1), FP(ee[3], tP, lP, 1)] : "linear"
    }

    function JP(ee) {
      if (ee) return {
        maxYaw: FP(ee.maxYaw, 0, ae, 0),
        maxPitch: FP(ee.maxPitch, 0, ae, 0),
        returnMs: SP(ee.returnMs, 0, Ie)
      }
    }
    const vP = new RegExp("^#[0-9a-fA-F]{6}$");

    function pP(ee) {
      var Pe;
      if ("object" !== typeof ee || null === ee) return;
      const Ne = ie,
        Me = Oe;
      return {
        colour: "string" === typeof ee.colour && vP.test(ee.colour) ? ee.colour : sP,
        outMs: FP(ee.outMs, Me, Ne, Me),
        holdMs: FP(null !== (Pe = ee.holdMs) && void 0 !== Pe ? Pe : 0, 0, Ne, 0),
        inMs: FP(ee.inMs, Me, Ne, Me)
      }
    }

    function AP(ee) {
      return !0 === ee || void 0
    }

    function nP(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const Pe = ee.lookAt;
      return Number.isFinite(ee.timeMs) && uP(ee.position, 3) && (void 0 === Pe || "string" === typeof Pe || uP(Pe, 3))
    }

    function UP(ee) {
      return {
        ...ee,
        timeMs: FP(ee.timeMs, 0, eP, 0),
        position: ZP(ee.position),
        lookAt: jP(ee.lookAt),
        lookDirection: kP(ee.lookDirection),
        fov: SP(ee.fov, re, Be),
        easing: DP(ee.easing)
      }
    }

    function wP(ee) {
      const Pe = [];
      if (!Array.isArray(ee)) return Pe;
      for (const Ne of ee.slice(0, be)) {
        if (!nP(Ne)) continue;
        const ee = UP(Ne);
        (0 === Pe.length || ee.timeMs > Pe[Pe.length - 1].timeMs) && Pe.push(ee)
      }
      return Pe
    }
    var EP = Ne(42347),
      TP = Ne(41863);

    function oP(ee, Pe) {
      for (let Ne = 0; Ne < Pe.length; Ne++) Pe[Ne] = ee[Ne]
    }

    function gP(ee, Pe) {
      var Ne;
      return null !== (Ne = ee.fov) && void 0 !== Ne ? Ne : Pe.getDefaultFov()
    }

    function GP(ee, Pe, Ne, Me, qe) {
      const ye = 2 / Me,
        Ye = Math.exp(-ye * qe);
      for (let te = 0; te < ee.length; te++) {
        const Me = ee[te] - Ne[te],
          le = (Pe[te] + ye * Me) * qe;
        ee[te] = Ne[te] + (Me + le) * Ye, Pe[te] = (Pe[te] - ye * le) * Ye
      }
    }
    class rP {
      constructor(ee, Pe, Ne, Me) {
        var qe, ye, Ye, te, le;
        this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Hu = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Ue.x)((0, ne.m)(null !== (qe = ee.viewHeading) && void 0 !== qe ? qe : 0)),
          pitch: (0, Ue.j)((0, ne.m)(null !== (ye = ee.viewElevation) && void 0 !== ye ? ye : 45))
        }, this.closestDistance = null !== (Ye = ee.closestDistance) && void 0 !== Ye ? Ye : Math.min(6, null !== (te = ee.furthestDistance) && void 0 !== te ? te : 1 / 0), this.furthestDistance = null !== (le = ee.furthestDistance) && void 0 !== le ? le : Math.max(64, this.closestDistance);
        const se = (0, Ue.h)(this.base.heading, this.base.pitch, this.forward),
          Qe = Me.position,
          xe = this.closestDistance;
        this.goal = [Qe[0] + se[0] * xe, Qe[1] + se[1] * xe, Qe[2] + se[2] * xe, xe, this.base.heading, this.base.pitch]
      }
      update(ee, Pe, Ne) {
        var Me, qe;
        this.placeGoal(null !== (Me = this.settings.fov) && void 0 !== Me ? Me : this.xR.getBaseFov()), this.goal[4] = (0, Ue.D)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const ye = null !== (qe = this.settings.smoothMs) && void 0 !== qe ? qe : 400;
        !this.started || ye < 1 ? (oP(this.goal, this.smoothed), this.Hu.fill(0), this.started = !0) : GP(this.smoothed, this.Hu, this.goal, ye, ee), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Ue.j)(this.smoothed[5]), Pe.apply(this.angles, Ne);
        const Ye = (0, Ue.h)(Ne.heading, Ne.pitch, this.forward);
        for (let te = 0; te < 3; te++) Ne.position[te] = this.smoothed[te] - Ye[te] * this.smoothed[3];
        Ne.fov = gP(this.settings, this.xR)
      }
      continueFrom(ee) {
        ee instanceof rP && (oP(ee.goal, this.goal), oP(ee.smoothed, this.smoothed), oP(ee.Hu, this.Hu), this.framedTargets = ee.framedTargets, this.started = ee.started)
      }
      reset() {
        this.Hu.fill(0), this.started = !1
      }
      placeGoal(ee) {
        var Pe;
        let Ne = 0;
        for (const se of this.settings.targets) {
          const ee = this.targets.currentAimPoint(se);
          ee && mP(ee, this.pointAt(Ne++))
        }
        if (Ne > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ee = this.targets.aimPoint(this.xR.localPlayerId);
          ee && mP(ee, this.pointAt(Ne++))
        }
        const Me = this.goal;
        if (0 === Ne) return void(Me[3] = this.withinDistances(Me[3]));
        for (let se = 0; se < 3; se++) {
          let ee = 1 / 0,
            Pe = -1 / 0;
          for (let Me = 0; Me < Ne; Me++) ee = Math.min(ee, this.points[Me][se]), Pe = Math.max(Pe, this.points[Me][se]);
          Me[se] = (ee + Pe) / 2
        }
        let qe = 0;
        for (let se = 0; se < Ne; se++) {
          const ee = this.points[se];
          qe = Math.max(qe, Math.hypot(ee[0] - Me[0], ee[1] - Me[1], ee[2] - Me[2]))
        }
        const ye = Math.tan((0, ne.m)(ee) / 2),
          Ye = Math.atan(ye * (!0 === this.settings.letterbox ? TP.d : 1)),
          te = Math.atan(ye * this.xR.getAspectRatio()),
          le = (qe + (null !== (Pe = this.settings.padding) && void 0 !== Pe ? Pe : 2)) / Math.sin(Math.min(Ye, te));
        Me[3] = this.withinDistances(le)
      }
      withinDistances(ee) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ee))
      }
      pointAt(ee) {
        return ee === this.points.length && this.points.push([0, 0, 0]), this.points[ee]
      }
    }
    class BP {
      constructor(ee) {
        this.limits = ee, this.yawOffset = 0, this.pitchOffset = 0, this.NL = 0, this.pointedAt = null
      }
      continueFrom(ee) {
        this.limits && (this.yawOffset = ee.yawOffset, this.pitchOffset = ee.pitchOffset, this.NL = ee.NL)
      }
      update(ee, Pe) {
        const Ne = this.limits;
        if (!Ne) return;
        const Me = Number.isFinite(Pe.gJ) ? Pe.gJ : 0,
          qe = Number.isFinite(Pe.iJ) ? Pe.iJ : 0;
        if (Pe.pointedAt) this.NL = 0, this.pointedAt = {
          heading: Pe.pointedAt.heading,
          pitch: Pe.pointedAt.pitch
        };
        else if (0 !== Me || 0 !== qe) this.NL = 0, this.yawOffset += Me, this.pitchOffset += qe;
        else {
          const Pe = Math.max(0, this.NL + ee - 200) - Math.max(0, this.NL - 200);
          if (this.NL += ee, void 0 !== Ne.returnMs && Pe > 0) {
            const ee = Ne.returnMs > 0 ? Math.exp(-3 * Pe / Ne.returnMs) : 0;
            this.yawOffset *= ee, this.pitchOffset *= ee
          }
        }
        this.clampOffsets(Ne)
      }
      clampOffsets(ee) {
        if (ee.maxYaw >= 180) this.yawOffset = (0, Ue.A)(0, this.yawOffset);
        else {
          const Pe = (0, ne.m)(ee.maxYaw);
          this.yawOffset = Math.max(-Pe, Math.min(Pe, this.yawOffset))
        }
        const Pe = (0, ne.m)(ee.maxPitch);
        this.pitchOffset = Math.max(-Pe, Math.min(Pe, this.pitchOffset))
      }
      apply(ee, Pe) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Ue.A)(ee.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ee.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Ne = (0, Ue.j)(ee.pitch + this.pitchOffset);
        this.pitchOffset = Ne - ee.pitch, Pe.heading = (0, Ue.x)(ee.heading + this.yawOffset), Pe.pitch = Ne
      }
      unapply(ee, Pe) {
        Pe.heading = (0, Ue.x)(ee.heading - this.yawOffset), Pe.pitch = (0, Ue.j)(ee.pitch - this.pitchOffset)
      }
    }
    const CP = 1e-6;

    function fP(ee) {
      return Math.sqrt(ee[0] * ee[0] + ee[1] * ee[1] + ee[2] * ee[2])
    }

    function IP(ee, Pe, Ne, Me, qe) {
      const ye = qe * qe,
        Ye = ye * qe;
      return (2 * Ye - 3 * ye + 1) * ee + (Ye - 2 * ye + qe) * Pe + (-2 * Ye + 3 * ye) * Ne + (Ye - ye) * Me
    }

    function iP(ee, Pe, Ne, Me, qe) {
      const ye = qe * qe;
      return (6 * ye - 6 * qe) * ee + (3 * ye - 4 * qe + 1) * Pe + (-6 * ye + 6 * qe) * Ne + (3 * ye - 2 * qe) * Me
    }

    function OP(ee, Pe) {
      const Ne = Pe[0] - ee[0],
        Me = Pe[1] - ee[1],
        qe = Pe[2] - ee[2];
      return Math.sqrt(Ne * Ne + Me * Me + qe * qe)
    }

    function cP(ee, Pe, Ne, Me, qe, ye) {
      for (let Ye = 0; Ye < 3; Ye++) ye[Ye] = qe ? ee[Ye] * Me : Ne[Ye] - Pe[Ye];
      return qe && function(ee, Pe) {
        const Ne = fP(ee);
        if (Ne > Pe) {
          const Me = Pe / Ne;
          ee[0] *= Me, ee[1] *= Me, ee[2] *= Me
        }
      }(ye, 3 * OP(Pe, Ne)), ye
    }

    function aP(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < 3; qe++) Me[qe] = 6 * (Pe[qe] - ee[qe]) - 2 * Ne[qe];
      if (fP(Me) < CP)
        for (let qe = 0; qe < 3; qe++) Me[qe] = Pe[qe] - ee[qe];
      return Me
    }

    function bP(ee, Pe) {
      return [2 * Pe[0] - ee[0], 2 * Pe[1] - ee[1], 2 * Pe[2] - ee[2]]
    }

    function eN(ee, Pe, Ne, Me, qe, ye, Ye) {
      if (!ye && !Ye) return 0;
      const te = ye ? ee : 2 * Pe - Ne,
        le = Ye ? Ne : 2 * Pe - ee,
        se = ye ? Me : qe,
        Qe = Ye ? qe : Me,
        xe = (Pe - te) / se,
        Re = (le - Pe) / Qe;
      if (xe * Re <= 0) return 0;
      const Le = (le - te) / (se + Qe),
        me = 3 * Math.min(Math.abs(xe), Math.abs(Re));
      return Math.max(-me, Math.min(me, Le))
    }

    function PN(ee, Pe, Ne, Me, qe, ye, Ye) {
      const {
        u: te,
        segmentMs: le
      } = ee;
      if (!ee.curved) return Ne + (Me - Ne) * te;
      return IP(Ne, eN(Pe, Ne, Me, ee.beforeMs, le, ye, !0) * le, Me, eN(Ne, Me, qe, le, ee.afterMs, !0, Ye) * le, te)
    }

    function NN(ee) {
      return Math.abs(ee.pitch) >= Ue.c
    }
    class MN {
      constructor(ee, Pe, Ne, Me, qe) {
        this.nodes = ee, this.prevNodes = Ne, this.nextNodes = Me, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ee.map(((ee, Ne) => this.nodeTangent(Pe, qe, Ne)))
      }
      sample(ee, Pe, Ne) {
        const {
          index: Me,
          toIndex: qe,
          segmentMs: ye,
          curved: Ye
        } = ee, te = this.fromAngles, le = this.toAngles, se = this.nodeAngles(Me, Ne.position, Pe, te), Qe = this.nodeAngles(qe, Ne.position, Pe, le);
        if (ye > 0 && "aim" !== se && "aim" !== Qe && this.liveTangent(ee, te)) return Ne.heading = (0, Ue.x)(te.heading), void(Ne.pitch = te.pitch);
        if ("none" === se && "none" === Qe) return;
        !Ye && ye > 0 && ("tangent" === se && this.liveTangent(ee, te), "tangent" === Qe && this.liveTangent(ee, le)), "none" === se ? (0, Ue.n)(le, te) : "none" === Qe && (0, Ue.n)(te, le);
        const xe = Ye && ee.beforeIndex >= 0 && "none" !== this.nodeAngles(ee.beforeIndex, Ne.position, Pe, this.beforeAngles),
          Re = Ye && ee.afterIndex >= 0 && "none" !== this.nodeAngles(ee.afterIndex, Ne.position, Pe, this.afterAngles),
          Le = (0, Ue.D)(te.heading, le.heading),
          me = PN(ee, xe ? (0, Ue.D)(te.heading, this.beforeAngles.heading) : 0, te.heading, Le, Re ? (0, Ue.D)(Le, this.afterAngles.heading) : 0, xe, Re);
        Ne.heading = (0, Ue.x)(me), Ne.pitch = (0, Ue.j)(PN(ee, this.beforeAngles.pitch, te.pitch, le.pitch, this.afterAngles.pitch, xe, Re))
      }
      nodeAngles(ee, Pe, Ne, Me) {
        const qe = this.rawNodeAngles(ee, Pe, Ne, Me);
        return "none" !== qe && NN(Me) && !this.borrowHeading(this.prevNodes[ee], Pe, Ne, Me) && this.borrowHeading(this.nextNodes[ee], Pe, Ne, Me), qe
      }
      borrowHeading(ee, Pe, Ne, Me) {
        const qe = this.borrowedAngles;
        return !(ee < 0 || "none" === this.rawNodeAngles(ee, Pe, Ne, qe) || NN(qe)) && (Me.heading = qe.heading, !0)
      }
      rawNodeAngles(ee, Pe, Ne, Me) {
        const qe = this.nodes[ee].keyframe;
        if (qe.lookDirection) return (0, Ue.r)(qe.lookDirection, Me), "aim";
        if (void 0 !== qe.lookAt) {
          const ee = Ne(qe.lookAt);
          if (ee) return (0, Ue.u)(Pe, ee, Me), "aim"
        }
        const ye = this.tangents[ee];
        return ye ? ((0, Ue.n)(ye, Me), "tangent") : "none"
      }
      liveTangent(ee, Pe) {
        const Ne = this.nodes[ee.index].position,
          Me = this.nodes[ee.toIndex].position,
          qe = this.derivative;
        for (let ye = 0; ye < 3; ye++) qe[ye] = iP(Ne[ye], ee.fromTangent[ye], Me[ye], ee.toTangent[ye], ee.u);
        return fP(qe) > 1e-9 ? ((0, Ue.r)(qe, Pe), !0) : !(OP(Ne, Me) < CP) && ((0, Ue.r)(aP(Ne, Me, ee.u < .5 ? ee.toTangent : ee.fromTangent, qe), Pe), !0)
      }
      nodeTangent(ee, Pe, Ne) {
        var Me;
        const qe = ee[Ne];
        if (fP(qe) > 1e-9) return (0, Ue.r)(qe, {
          heading: 0,
          pitch: 0
        });
        const ye = null !== (Me = this.restDirectionTo(Ne, Ne + 1, ee, Pe)) && void 0 !== Me ? Me : this.restDirectionTo(Ne, Ne - 1, ee, Pe);
        return ye ? (0, Ue.r)(ye, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ee, Pe, Ne, Me) {
        const qe = this.nodes[ee],
          ye = this.nodes[Pe];
        if (!ye || OP(qe.position, ye.position) < CP) return null;
        const [Ye, te] = Pe > ee ? [qe, ye] : [ye, qe], le = cP(Ne[Pe], Ye.position, te.position, te.timeMs - Ye.timeMs, Me, [0, 0, 0]);
        return aP(Ye.position, te.position, le, [0, 0, 0])
      }
    }

    function qN(ee, Pe) {
      const Ne = ee.lookDirection || Pe.lookDirection ? function(ee, Pe) {
        if (!ee || !Pe) return ee === Pe;
        const Ne = fP(ee),
          Me = fP(Pe);
        return Math.hypot(ee[0] / Ne - Pe[0] / Me, ee[1] / Ne - Pe[1] / Me, ee[2] / Ne - Pe[2] / Me) < CP
      }(ee.lookDirection, Pe.lookDirection) : (Me = ee.lookAt, qe = Pe.lookAt, "object" !== typeof Me || "object" !== typeof qe ? Me === qe : OP(Me, qe) < CP);
      var Me, qe;
      return OP(ee.position, Pe.position) < CP && ee.fov === Pe.fov && Ne
    }
    class yN {
      constructor(ee, Pe, Ne) {
        if (this.smooth = Pe, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ee.length) throw new Error("A camera path needs at least one keyframe");
        for (let Ye = 1; Ye < ee.length; Ye++)
          if (!(ee[Ye].timeMs > ee[Ye - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ee.map((ee => {
          var Pe;
          return {
            timeMs: ee.timeMs,
            position: [...ee.position],
            keyframe: ee,
            easing: (0, QP.o)(null !== (Pe = ee.easing) && void 0 !== Pe ? Pe : "linear")
          }
        }));
        const Me = this.nodes[0],
          qe = this.nodes[this.nodes.length - 1],
          ye = Ne && this.nodes.length > 1;
        ye && !qN(Me.keyframe, qe.keyframe) && this.nodes.push({
          ...Me,
          timeMs: qe.timeMs + (qe.timeMs - Me.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = ye ? this.nodes[this.nodes.length - 1].timeMs - Me.timeMs : 0, this.prevNodes = this.nodes.map(((ee, Pe) => this.neighbour(Pe, -1))), this.nextNodes = this.nodes.map(((ee, Pe) => this.neighbour(Pe, 1))), this.prevGaps = this.prevNodes.map(((ee, Pe) => ee >= 0 ? this.gapMs(Pe, -1) : 0)), this.nextGaps = this.nextNodes.map(((ee, Pe) => ee >= 0 ? this.gapMs(Pe, 1) : 0)), this.velocities = this.nodes.map(((ee, Pe) => {
          const Ne = this.prevNodes[Pe],
            Me = this.nextNodes[Pe];
          return function(ee, Pe, Ne, Me, qe, ye) {
            if (ye[0] = 0, ye[1] = 0, ye[2] = 0, !ee && !Ne) return ye;
            const Ye = null !== ee && void 0 !== ee ? ee : bP(null !== Ne && void 0 !== Ne ? Ne : Pe, Pe),
              te = null !== Ne && void 0 !== Ne ? Ne : bP(null !== ee && void 0 !== ee ? ee : Pe, Pe),
              le = ee ? Me : qe,
              se = Ne ? qe : Me,
              Qe = OP(Ye, Pe),
              xe = OP(Pe, te);
            if (Qe < CP || xe < CP) return ye;
            const Re = Math.sqrt(Qe),
              Le = Math.sqrt(xe),
              me = (Re + Le) / (le + se);
            for (let he = 0; he < 3; he++) {
              const ee = (Pe[he] - Ye[he]) / Re - (te[he] - Ye[he]) / (Re + Le) + (te[he] - Pe[he]) / Le;
              ye[he] = ee * me
            }
            return ye
          }(Ne >= 0 ? this.nodes[Ne].position : null, ee.position, Me >= 0 ? this.nodes[Me].position : null, this.prevGaps[Pe], this.nextGaps[Pe], [0, 0, 0])
        })), this.aim = new MN(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Pe)
      }
      sample(ee, Pe, Ne, Me) {
        const qe = this.findSegment(this.pathTime(ee));
        this.samplePosition(qe, Me.position), this.aim.sample(qe, Pe, Me);
        const {
          beforeIndex: ye,
          afterIndex: Ye
        } = qe;
        Me.fov = PN(qe, ye >= 0 ? this.fovAt(ye, Ne) : 0, this.fovAt(qe.index, Ne), this.fovAt(qe.toIndex, Ne), Ye >= 0 ? this.fovAt(Ye, Ne) : 0, ye >= 0, Ye >= 0)
      }
      pathTime(ee) {
        const Pe = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ee <= Pe) return ee;
        const Ne = ee - Pe;
        return Pe + Ne - this.loopMs * Math.floor(Ne / this.loopMs)
      }
      findSegment(ee) {
        const Pe = this.nodes,
          Ne = this.segment;
        let Me = Ne.index;
        for (ee < Pe[Me].timeMs && (Me = 0); Me < Pe.length - 2 && Pe[Me + 1].timeMs <= ee;) Me++;
        const qe = Math.min(Me + 1, Pe.length - 1),
          ye = Pe[qe].timeMs - Pe[Me].timeMs;
        return Ne.index = Me, Ne.toIndex = qe, Ne.segmentMs = ye, Ne.u = ye > 0 ? (0, QP.m)((ee - Pe[Me].timeMs) / ye, Pe[Me].easing) : 1, Ne.curved = this.smooth && ye > 0, Ne.beforeIndex = this.prevNodes[Me], Ne.afterIndex = this.nextNodes[qe], Ne.beforeMs = this.prevGaps[Me], Ne.afterMs = this.nextGaps[qe], Ne
      }
      samplePosition(ee, Pe) {
        const {
          fromTangent: Ne,
          toTangent: Me,
          curved: qe
        } = ee, ye = this.nodes[ee.index].position, Ye = this.nodes[ee.toIndex].position;
        cP(this.velocities[ee.index], ye, Ye, ee.segmentMs, qe, Ne), cP(this.velocities[ee.toIndex], ye, Ye, ee.segmentMs, qe, Me);
        const te = ee.u;
        for (let le = 0; le < 3; le++) Pe[le] = qe ? IP(ye[le], Ne[le], Ye[le], Me[le], te) : ye[le] + (Ye[le] - ye[le]) * te
      }
      fovAt(ee, Pe) {
        var Ne;
        return null !== (Ne = this.nodes[ee].keyframe.fov) && void 0 !== Ne ? Ne : Pe
      }
      neighbour(ee, Pe) {
        const Ne = this.nodes.length - 1,
          Me = ee + Pe;
        return Me >= 0 && Me <= Ne ? Me : this.loopMs <= 0 || Ne < 2 ? -1 : Me < 0 ? Ne - 1 : 1
      }
      gapMs(ee, Pe) {
        const Ne = this.nodes.length - 1;
        if (1 === Pe) {
          const Pe = ee === Ne ? 0 : ee;
          return this.nodes[Pe + 1].timeMs - this.nodes[Pe].timeMs
        }
        const Me = 0 === ee ? Ne : ee;
        return this.nodes[Me].timeMs - this.nodes[Me - 1].timeMs
      }
    }

    function YN(ee, Pe, Ne) {
      return null !== Ne && Number.isFinite(Ne) ? (ee.set(Pe, Ne), Ne) : ee.get(Pe)
    }
    class tN {
      constructor(ee) {
        this.xR = ee, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Pe => ee.getEntityPosition(Pe), this.readAimPoint = Pe => ee.getEntityAimPoint(Pe)
      }
      aimPoint(ee) {
        return "string" !== typeof ee ? uP(ee, 3) ? ee : null : this.resolve(ee, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ee) {
        const Pe = "string" === typeof ee ? this.xR.getEntityAimPoint(ee) : ee;
        return Pe && uP(Pe, 3) ? Pe : null
      }
      feetPosition(ee) {
        return this.resolve(ee, this.readFeet, this.lastFeet)
      }
      heading(ee) {
        const Pe = YN(this.lastHeadings, ee, this.xR.getEntityHeading(ee));
        return void 0 !== Pe ? Pe : ee === this.xR.localPlayerId ? 0 : this.heading(this.xR.localPlayerId)
      }
      pitch(ee) {
        var Pe;
        return null !== (Pe = YN(this.lastPitches, ee, this.xR.getEntityPitch(ee))) && void 0 !== Pe ? Pe : 0
      }
      lookHeading(ee) {
        var Pe;
        return null !== (Pe = YN(this.lastLookHeadings, ee, this.xR.getEntityLookHeading(ee))) && void 0 !== Pe ? Pe : this.heading(ee)
      }
      resolve(ee, Pe, Ne) {
        const Me = Pe(ee);
        let qe = Ne.get(ee);
        return Me && uP(Me, 3) ? (qe || (qe = [0, 0, 0], Ne.set(ee, qe)), qe[0] = Me[0], qe[1] = Me[1], qe[2] = Me[2], qe) : qe || (ee === this.xR.localPlayerId ? null : this.resolve(this.xR.localPlayerId, Pe, Ne))
      }
    }
    const lN = 20 * Math.PI / 180,
      sN = Math.cos(lN);
    class QN {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ee, Pe, Ne, Me) {
        this.advance(Me);
        const qe = this.slice;
        ee < Pe && (ee < this.nearest[qe] || !this.holdsAlong(qe, Ne)) && (this.nearest[qe] = ee, this.nearestDir.set(Ne, 3 * qe));
        let ye = Math.min(ee, Pe);
        for (let le = 0; le < 8; le++) this.nearest[le] < ye && this.holdsAlong(le, Ne) && (ye = this.nearest[le]);
        const Ye = this.distance,
          te = Ye < 0 || ye <= Ye ? ye : ye + (Ye - ye) * Math.exp(-Me / 150);
        return Pe - te < .001 ? (this.reset(), Pe) : (this.distance = te, te)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      hC(ee) {
        this.distance = ee.distance, this.nearest.set(ee.nearest), this.nearestDir.set(ee.nearestDir), this.slice = ee.slice, this.sliceLeftMs = ee.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ee, Pe) {
        const Ne = 3 * ee;
        return Pe[0] * this.nearestDir[Ne] + Pe[1] * this.nearestDir[Ne + 1] + Pe[2] * this.nearestDir[Ne + 2] >= sN
      }
      advance(ee) {
        if (ee >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ee; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function xN(ee) {
      return {
        heading: ee.heading,
        pitch: ee.pitch
      }
    }

    function RN(ee, Pe) {
      Number.isFinite(ee.heading) && Number.isFinite(ee.pitch) || (0, Ue.n)(Pe, ee)
    }

    function LN(ee, Pe, Ne, Me, qe) {
      if (Pe) return void(0, Ue.r)(Pe, qe);
      const ye = Me.aimPoint(Ne);
      ye && (0, Ue.u)(ee, ye, qe)
    }
    class mN {
      constructor(ee, Pe, Ne, Me) {
        this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.base = xN(Me)
      }
      update(ee, Pe, Ne) {
        var Me;
        const qe = this.settings;
        mP(qe.position, Ne.position), LN(qe.position, qe.lookDirection, null !== (Me = qe.lookAt) && void 0 !== Me ? Me : this.xR.localPlayerId, this.targets, this.base), Pe.apply(this.base, Ne), Ne.fov = gP(qe, this.xR)
      }
      continueFrom(ee) {
        ee instanceof mN && (0, Ue.n)(ee.base, this.base)
      }
      reset(ee) {
        RN(this.base, ee)
      }
    }
    class hN {
      constructor(ee, Pe, Ne, Me) {
        this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Hu = [0, 0, 0], this.started = !1, this.pull = new QN, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new EP.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = xN(Me), this.goal = [...Me.position]
      }
      update(ee, Pe, Ne, Me) {
        var qe, ye;
        const Ye = this.settings,
          te = null !== (qe = Ye.target) && void 0 !== qe ? qe : this.xR.localPlayerId,
          le = this.targets.feetPosition(te),
          se = "eye" === Ye.anchor,
          Qe = se && !Ye.lookDirection && void 0 === Ye.lookAt;
        this.drag.update(Me);
        let xe = !1;
        var Re, Le;
        le && (xe = this.foundFeet && OP(this.lastFeet, le) > 32 + .1 * ee, mP(le, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Re = se ? this.targets.aimPoint(te) : null) && void 0 !== Re ? Re : le, te), Qe || this.drag.orbit(this.goal, null !== (Le = this.targets.aimPoint(te)) && void 0 !== Le ? Le : le));
        const me = null !== (ye = Ye.smoothMs) && void 0 !== ye ? ye : 0;
        !this.started || me < 1 || xe ? (mP(this.goal, this.smoothed), this.Hu.fill(0), this.started = !0) : GP(this.smoothed, this.Hu, this.goal, me, ee), xe && this.pull.reset(), mP(this.smoothed, Ne.position);
        const he = !0 === Ye.avoidTerrain ? this.pullIn(te, ee, Ne) : 1;
        let ue = this.goal;
        if ("target" === Ye.offsetSpace) ue = Ne.position;
        else if (he < 1) {
          ue = this.aimOrigin;
          for (let ee = 0; ee < 3; ee++) ue[ee] = Ne.position[ee] + (this.goal[ee] - this.smoothed[ee]) * he
        }
        if (Qe) {
          const Pe = this.targets.lookHeading(te),
            Ne = this.targets.pitch(te),
            Me = 1 - Math.exp(-ee / 50),
            qe = (0, Ue.x)(this.eyeHeading + (0, Ue.A)(this.eyeHeading, Pe) * Me),
            ye = this.eyePitch + (Ne - this.eyePitch) * Me,
            Ye = te !== this.xR.localPlayerId && Number.isFinite(qe) && Number.isFinite(ye) && !xe;
          this.eyeHeading = Ye ? qe : (0, Ue.x)(Pe), this.eyePitch = Ye ? ye : Ne, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var He;
          this.eyeHeading = NaN, this.eyePitch = NaN, LN(ue, Ye.lookDirection, null !== (He = Ye.lookAt) && void 0 !== He ? He : te, this.targets, this.base)
        }
        Pe.apply(Qe && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ne), Ne.fov = gP(Ye, this.xR)
      }
      continueFrom(ee) {
        ee instanceof hN && ge(ee.settings.target, this.settings.target) && ((0, Ue.n)(ee.base, this.base), mP(ee.goal, this.goal), mP(ee.lastFeet, this.lastFeet), this.foundFeet = ee.foundFeet, mP(ee.smoothed, this.smoothed), mP(ee.Hu, this.Hu), this.started = ee.started, this.eyeHeading = ee.eyeHeading, this.eyePitch = ee.eyePitch, ee.settings.anchor === this.settings.anchor && this.drag.hC(ee.drag), !0 === ee.settings.avoidTerrain && this.pull.hC(ee.pull))
      }
      reset(ee) {
        RN(this.base, ee), this.Hu.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ee, Pe, Ne) {
        const Me = this.targets.aimPoint(ee),
          qe = Ne.position,
          ye = Me ? OP(Me, qe) : NaN;
        if (!Me || !(ye > 0)) return this.pull.reset(), 1;
        const Ye = this.toCamera;
        for (let le = 0; le < 3; le++) Ye[le] = (qe[le] - Me[le]) / ye;
        const te = this.pull.update(function(ee, Pe, Ne, Me) {
          const qe = ee.raycastTerrain(Pe, Ne, Me);
          return null !== qe && Number.isFinite(qe) ? Math.min(Me, Math.max(0, qe - .2)) : Me
        }(this.xR, Me, Ye, ye), ye, Ye, Pe);
        if (te >= ye) return 1;
        for (let le = 0; le < 3; le++) qe[le] = Me[le] + Ye[le] * te;
        return te / ye
      }
      placeGoal(ee, Pe) {
        const Ne = this.settings.offset;
        let Me = Ne[0],
          qe = Ne[2];
        if ("target" === this.settings.offsetSpace) {
          const ee = this.targets.heading(Pe),
            ye = Math.cos(ee),
            Ye = Math.sin(ee);
          Me = Ne[0] * ye + Ne[2] * Ye, qe = -Ne[0] * Ye + Ne[2] * ye
        }
        this.goal[0] = ee[0] + Me, this.goal[1] = ee[1] + Ne[1], this.goal[2] = ee[2] + qe
      }
    }
    class uN {
      constructor(ee, Pe, Ne, Me) {
        var qe, ye;
        this.settings = ee, this.xR = Pe, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ee.keyframes.length > 0 ? new yN(ee.keyframes, null === (qe = ee.smooth) || void 0 === qe || qe, null !== (ye = ee.loop) && void 0 !== ye && ye) : null, this.base = hP(Me, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ee => Ne.aimPoint(ee)
      }
      update(ee, Pe, Ne) {
        this.elapsedMs += ee;
        const Me = gP(this.settings, this.xR);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Me, this.base) : this.base.fov = Me, mP(this.base.position, Ne.position), Ne.fov = this.base.fov, Pe.apply(this.base, Ne)
      }
      continueFrom(ee) {
        ee instanceof uN && ge(ee.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ee.elapsedMs, hP(ee.base, this.base))
      }
      reset(ee) {
        RN(this.base, ee), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function HN(ee, Pe) {
      return function(ee, Pe) {
        return ge(ee, Pe, oe)
      }(ee, Pe)
    }
    class XN {
      constructor(ee, Pe, Ne) {
        var Me;
        this.settings = ee, this.xR = Pe, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const qe = null !== Ne && Ne.settings.mode === ee.mode,
          ye = qe ? Ne.pose : Pe.getDefaultPose();
        this.pose = hP(ye, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = hP(qe ? Ne.lastGoodPose : ye, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new BP(ee.playerLook), this.targets = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.targets) && void 0 !== Me ? Me : new tN(Pe);
        const Ye = hP(ye, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        qe && Ne.look.unapply(Ye, Ye), this.mode = function(ee, Pe, Ne, Me) {
          switch (ee.mode) {
            case "fixed":
              return new mN(ee, Pe, Ne, Me);
            case "follow":
              return new hN(ee, Pe, Ne, Me);
            case "path":
              return new uN(ee, Pe, Ne, Me);
            case "frame":
              return new rP(ee, Pe, Ne, Me)
          }
        }(ee, Pe, this.targets, Ye), qe && (this.look.continueFrom(Ne.look), this.mode.continueFrom(Ne.mode))
      }
      update(ee, Pe) {
        return this.look.update(ee, Pe), this.mode.update(ee, this.look, this.pose, Pe), HP(this.pose) ? hP(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), hP(this.lastGoodPose, this.pose), this.mode.reset(HP(this.lastGoodPose) ? this.lastGoodPose : this.xR.getDefaultPose())), this.pose
      }
    }

    function dN(ee) {
      return [0, 0, ee[2], ee[3]]
    }
    class VN {
      constructor(ee) {
        this.xR = ee, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new RP, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(ee) {
        const Pe = function(ee) {
          if ("object" !== typeof ee || null === ee) return {
            mode: "default"
          };
          const Pe = {
              blendInMs: SP(ee.blendInMs, 0, Ge),
              blendEasing: DP(ee.blendEasing),
              transition: pP(ee.transition),
              letterbox: AP(ee.letterbox),
              hideHud: AP(ee.hideHud)
            },
            Ne = {
              mode: "default",
              ...Pe
            };
          if ("default" === ee.mode || "fixed" === ee.mode && !uP(ee.position, 3)) return Ne;
          const Me = {
            ...Pe,
            fov: SP(ee.fov, re, Be),
            playerFacing: (qe = ee.playerFacing, dP.includes(qe) ? qe : void 0),
            playerLook: JP(ee.playerLook)
          };
          var qe, ye, Ye;
          switch (ee.mode) {
            case "fixed":
              return {
                ...ee, ...Me, position: ZP(ee.position), lookAt: jP(ee.lookAt), lookDirection: kP(ee.lookDirection)
              };
            case "follow":
              return {
                ...ee, ...Me, target: "string" === typeof ee.target ? ee.target : void 0, anchor: (Ye = ee.anchor, VP.includes(Ye) ? Ye : void 0), lookAt: jP(ee.lookAt), offset: (ye = ee.offset, Array.isArray(ye) ? [FP(ye[0], -Ce, Ce, 0), FP(ye[1], -Ce, Ce, 0), FP(ye[2], -Ce, Ce, 0)] : [0, 0, 0]), lookDirection: kP(ee.lookDirection), smoothMs: SP(ee.smoothMs, 0, fe)
              };
            case "path":
              return {
                ...ee, ...Me, keyframes: wP(ee.keyframes)
              };
            case "frame":
              return {
                ...ee, ...Me, targets: WP(ee.targets), viewHeading: SP(ee.viewHeading, -MP, MP), viewElevation: SP(ee.viewElevation, 0, qP), padding: SP(ee.padding, 0, NP), closestDistance: SP(ee.closestDistance, 0, NP), furthestDistance: SP(ee.furthestDistance, 0, NP), smoothMs: SP(ee.smoothMs, 0, fe)
              };
            default:
              return Ne
          }
        }(ee);
        if (ge(Pe, this.pending ? this.pending.settings : this.settings)) return;
        const Ne = HN(this.settings, Pe);
        if (void 0 !== Pe.transition && !Ne) return this.pending = {
          settings: Pe,
          shot: "default" === Pe.mode ? null : new XN(Pe, this.xR, null)
        }, void this.fade.fadeOut(Pe.transition);
        const Me = null !== this.pending;
        this.pending = null, !Me && Ne || this.fade.fadeIn(Oe), this.show(Pe, !1)
      }
      show(ee, Pe) {
        var Ne, Me;
        if (ge(ee, this.settings)) return;
        const qe = !Pe && HN(this.settings, ee);
        this.settings = ee;
        const ye = null !== this.blend && this.blend.elapsedMs > 0,
          Ye = hP(this.hasOutput ? this.output : this.xR.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ee.mode ? null : new XN(ee, this.xR, Pe ? null : this.shot), qe) return;
        const te = Pe || !this.shot && !this.hasOutput ? 0 : null !== (Ne = ee.blendInMs) && void 0 !== Ne ? Ne : 0;
        if (te <= 0) return void(this.blend = null);
        const le = (0, QP.o)(null !== (Me = ee.blendEasing) && void 0 !== Me ? Me : "easeInOut");
        this.blend = {
          from: Ye,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: te,
          easing: ye ? dN(le) : le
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
      update(ee, Pe) {
        const Ne = Number.isFinite(ee) && ee > 0 ? ee : 0;
        if (this.fade.advance(Ne) && null !== this.pending) {
          const {
            settings: ee
          } = this.pending;
          this.pending = null, this.show(ee, !0)
        }
        this.loadingPositions.length = 0;
        const Me = this.pending;
        if (null !== Me && void 0 !== Me && Me.shot) {
          const ee = "path" === Me.settings.mode ? 0 : Ne;
          this.noteLoadingPosition(Me.shot.update(ee, LP).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const qe = this.shot ? this.shot.update(Ne, Pe) : this.xR.getDefaultPose();
        this.shot && this.noteLoadingPosition(qe.position);
        const ye = this.blend;
        if (!ye) return this.writeOutput(qe);
        ye.elapsedMs += Ne;
        const Ye = Math.min(1, ye.elapsedMs / ye.durationMs);
        if (ye.headingDelta = Number.isFinite(ye.headingDelta) ? (0, Ue.D)(ye.headingDelta, qe.heading - ye.from.heading) : (0, Ue.A)(ye.from.heading, qe.heading), function(ee, Pe, Ne, Me, qe) {
            for (let ye = 0; ye < 3; ye++) qe.position[ye] = ee.position[ye] + (Pe.position[ye] - ee.position[ye]) * Me;
            qe.heading = (0, Ue.x)(ee.heading + Ne * Me), qe.pitch = ee.pitch + (Pe.pitch - ee.pitch) * Me, qe.fov = ee.fov + (Pe.fov - ee.fov) * Me
          }(ye.from, qe, ye.headingDelta, (0, QP.m)(Ye, ye.easing), this.mixed), Ye >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else ye.fromScripted && this.noteLoadingPosition(ye.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ee) {
        if (ee.every(Number.isFinite)) {
          const Pe = this.loadingPositions;
          Pe.push(mP(ee, this.loadingSlots[Pe.length]))
        }
      }
      writeOutput(ee) {
        const Pe = this.output;
        HP(ee) ? hP(ee, Pe) : this.hasOutput || hP(this.xR.getDefaultPose(), Pe), Pe.pitch = (0, Ue.j)(Pe.pitch);
        const Ne = this.xR.getDefaultFov(),
          Me = Number.isFinite(Ne) && Ne > 0 && Ne < 180,
          qe = Me ? Math.min(re, Ne) : re,
          ye = Me ? Math.max(Be, Ne) : Be;
        return Pe.fov = Number.isFinite(Pe.fov) ? Math.min(ye, Math.max(qe, Pe.fov)) : ye, this.hasOutput = !0, Pe
      }
    }
    var FN = Ne(43702),
      SN = Ne(4231);

    function ZN(ee) {
      if (!zP(ee)) return null;
      const Pe = Number(ee);
      return (0 | Pe) === Pe ? Pe : null
    }
    class jN {
      constructor(ee) {
        this.api = ee, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Ay = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = he.$c, this.localName = String(he.$c)
      }
      readView() {
        this.defaultPoseRead = !1, this.Ay = null;
        const ee = this.api.queries.directorView() >= he.xb.BYTES ? this.api.scratchData(he.xb.BYTES, "the director's view") : null;
        null !== ee && (this.defaultFov = (0, ne.E)(he.xb.fov(ee, 0)), this.baseFov = (0, ne.E)(he.xb.baseFov(ee, 0)), this.aspect = he.xb.aspect(ee, 0), this.bodyHeading = he.xb.bodyHeading(ee, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ee) {
        this.viewHeading = ee
      }
      get localPlayerId() {
        const ee = he.u.localId(this.api.apiView, 0);
        return ee !== this.localId && (this.localId = ee, this.localName = String(ee)), this.localName
      }
      getEntityPosition(ee) {
        return this.readEntity(ee) ? this.entityFeet : null
      }
      getEntityAimPoint(ee) {
        return this.readEntity(ee) ? this.entityAim : null
      }
      getEntityHeading(ee) {
        const Pe = ZN(ee);
        if (null === Pe) return null;
        const Ne = he.u.localId(this.api.apiView, 0);
        return Pe === Ne && Ne !== he.$c ? this.viewHeading : this.readEntity(ee) ? this.entityHeading : null
      }
      getEntityPitch(ee) {
        return this.readEntity(ee) ? this.entityPitch : null
      }
      getEntityLookHeading(ee) {
        return this.readEntity(ee) ? this.entityLookHeading : null
      }
      raycastTerrain(ee, Pe, Ne) {
        const Me = this.api.queries.cameraSweep(ee[0], ee[1], ee[2], Pe[0], Pe[1], Pe[2], Ne);
        return Me < Ne - 1e-6 ? Me : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ee = this.defaultPose;
        ee.fov = this.defaultFov;
        const Pe = this.api.queries.directorDefaultPose() >= he.qb.BYTES ? this.api.scratchData(he.qb.BYTES, "the director's default pose") : null;
        if (null === Pe) return ee;
        for (let Ne = 0; Ne < 3; Ne++) ee.position[Ne] = he.qb.eye(Pe, 0, Ne);
        return ee.heading = he.qb.heading(Pe, 0), ee.pitch = he.qb.pitch(Pe, 0), ee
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
      readEntity(ee) {
        const Pe = ZN(ee);
        if (null === Pe) return !1;
        if (Pe === this.Ay) return this.entityLive;
        this.Ay = Pe;
        const Ne = this.api.queries.directorEntity(Pe) >= he.rb.BYTES ? this.api.scratchData(he.rb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Ne, null === Ne) return !1;
        for (let ye = 0; ye < 3; ye++) this.entityFeet[ye] = he.rb.feet(Ne, 0, ye), this.entityAim[ye] = this.entityFeet[ye];
        this.entityAim[1] += he.rb.eyeHeight(Ne, 0), this.entityHeading = he.rb.heading(Ne, 0);
        const Me = he.rb.pitch(Ne, 0);
        this.entityPitch = Number.isNaN(Me) ? null : Me;
        const qe = he.rb.lookHeading(Ne, 0);
        return this.entityLookHeading = Number.isNaN(qe) ? null : qe, !0
      }
    }
    const KN = {
        mode: "default"
      },
      zN = {
        show: () => {},
        clear: () => {}
      };

    function WN() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class kN {
      constructor(ee) {
        this.options = ee, this.xR = void 0, this.director = void 0, this.latest = KN, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          gJ: 0,
          iJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = he.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.PL = new Int32Array(3 * he.Od), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * he.Od), this.xR = new jN(ee.api), this.director = new VN(this.xR)
      }
      settingsChanged(ee) {
        let Pe = KN;
        if (ee.length > 0) try {
          Pe = (0, FN.b)(ee)
        } catch {}
        this.latest = Pe, this.pending = Pe
      }
      call(ee, Pe, Ne, Me, qe, ye) {
        var Ye, te;
        this.holding = !1;
        const le = this.answeredPose && 0 === (Me & he.vb.Held);
        let se;
        try {
          se = this.answer(ee, Pe, Ne, Me, qe, ye), this.threw = !1
        } catch (Qe) {
          this.options.reportError(Qe);
          se = !this.threw && this.answeredPose && !le ? this.sendLastPose() : he.nb.None, this.threw = !0
        }
        return this.answeredPose = se !== he.nb.None, this.holding = this.answeredPose && !le, null === (Ye = (te = this.options).showFacing) || void 0 === Ye || Ye.call(te, this.holding ? this.facing : null), se
      }
      holdsView() {
        return this.holding
      }
      answer(ee, Pe, Ne, Me, qe, ye) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          xR: Ye
        } = this;
        Ye.readView();
        if (0 !== (Me & he.vb.Held) || Ye.setViewHeading((0, Ue.x)(Ye.bodyHeading)), void 0 !== this.pending) {
          const ee = this.pending;
          this.pending = void 0, this.director.setSettings(ee), this.syncShownSettings()
        }
        this.readLook((0, SN.e)(Pe), (0, SN.e)(Ne), Me, (0, SN.e)(qe), (0, SN.e)(ye));
        const te = this.director.update(ee / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !te) return he.nb.None;
        const le = this.lastPose;
        return mP(te.position, le.position), le.heading = (0, Ue.x)(te.heading), le.pitch = (0, Ue.j)(te.pitch), le.fovRadians = (0, ne.m)(te.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return he.nb.Pose;
        switch (this.facing) {
          case "camera":
            return he.nb.FaceCamera;
          case "cursor":
            return he.nb.FaceCursor;
          default:
            return he.nb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ee,
          heading: Pe,
          pitch: Ne,
          fovRadians: Me
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ee[0], ee[1], ee[2], Pe, Ne, Me) ? he.nb.None : this.lastAnswer
      }
      afterFrame(ee) {
        ee ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = KN, this.idle()
      }
      restart() {
        const ee = this.holding;
        this.idle(), this.holding = ee
      }
      idle() {
        var ee, Pe;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new VN(this.xR), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ee = (Pe = this.options).showFacing) || void 0 === ee || ee.call(Pe, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ee = this.director.getSettings();
        if (ee === this.shownSettings) return;
        this.shownSettings = ee;
        const Pe = function(ee) {
          var Pe;
          const Ne = "default" === ee.mode ? "movement" : null !== (Pe = ee.playerFacing) && void 0 !== Pe ? Pe : "movement";
          return "cursor" === Ne ? {
            facing: Ne,
            mouseTurns: null
          } : {
            facing: Ne,
            mouseTurns: "default" !== ee.mode && void 0 !== ee.playerLook ? "look" : "view"
          }
        }(ee);
        this.facing = Pe.facing, this.mouseTurns = Pe.mouseTurns
      }
      readLook(ee, Pe, Ne, Me, qe) {
        const ye = this.look;
        (0, EP.h)(ye);
        const Ye = 0 !== (Ne & he.vb.LookPointed);
        if (null === this.mouseTurns && !Ye) return ye.gJ = 0, ye.iJ = 0, void(ye.pointedAt = void 0);
        let te;
        Ye && (this.pointedAt.heading = Me, this.pointedAt.pitch = qe, te = this.pointedAt);
        const {
          xR: le
        } = this;
        le.setViewHeading(function(ee, Pe, Ne, Me, qe, ye) {
          return ye.gJ = 0, ye.iJ = 0, ye.pointedAt = void 0, void 0 !== Me ? qe ? (ye.pointedAt = Me, ee) : (0, Ue.x)(Me.heading) : qe ? (ye.gJ = Pe, ye.iJ = Ne, ee) : (0, Ue.x)(ee + Pe)
        }(le.getViewHeading(), ee, Pe, te, "look" === this.mouseTurns, ye))
      }
      writeCentres(ee) {
        const Pe = this.next,
          Ne = Math.min(ee.length, he.Od);
        for (let Me = 0; Me < Ne; Me++)
          for (let Ne = 0; Ne < 3; Ne++) Pe[3 * Me + Ne] = Math.floor(ee[Me][Ne] / he.B);
        this.setCentres(Ne)
      }
      setCentres(ee) {
        const {
          PL: Pe,
          next: Ne
        } = this;
        let Me = ee === this.centresLen;
        for (let qe = 0; Me && qe < 3 * ee; qe++) Me = Pe[qe] === Ne[qe];
        Me || (Pe.fill(0), Pe.set(Ne.subarray(0, 3 * ee)), this.centresLen = ee, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ee = this.options.cmd();
        null !== ee && (0, he.Gf)(ee, 0, this.PL, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = (Ne = this.options).screen) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : zN
      }
      hidden() {
        var ee;
        return (null !== (ee = this.options.isPageHidden) && void 0 !== ee ? ee : WN)()
      }
      now() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = (Ne = this.options).now) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : performance.now()
      }
    }
    var DN = Ne(923);
    var JN = Ne(41463);
    const vN = he.B * he.B * he.B,
      pN = Math.log2(he.B),
      AN = he.B - 1,
      nN = 65535,
      UN = he.Q.BYTES / 4,
      wN = new Uint16Array(vN);

    function EN(ee, Pe, Ne) {
      return ee * he.B * he.B + Pe * he.B + Ne
    }
    class TN {
      constructor(ee) {
        this.chunk = ee
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ee, Pe, Ne) {
        return EN(ee, Pe, Ne)
      }
    }
    class oN {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class gN {
      constructor(ee, Pe, Ne, Me) {
        this.table = ee, this.slot = Pe, this.generation = Ne, this.epoch = Me, this.cR = new TN(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wN, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get eNe() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get rh() {
        const ee = this.gameVoxels(),
          Pe = this.layers ??= new Uint16Array(he.B);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Ne = 0; 0 !== this.staleLayers; Ne++) {
          const Me = 1 << Ne;
          0 !== (this.staleLayers & Me) && (this.staleLayers &= ~Me, Pe[Ne] = GN(ee, Ne))
        }
        return Pe
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ee = this.voxelData(),
          Pe = this.writes;
        if (null === Pe || 0 === Pe.ids.size) return ee;
        if (Pe.from !== ee) {
          const Ne = Pe.patched ??= new Uint16Array(vN);
          Ne.set(ee);
          for (const [ee, Me] of Pe.ids) Ne[ee] = Me;
          Pe.from = ee
        }
        return Pe.patched
      }
      written(ee) {
        var Pe;
        return null === (Pe = this.writes) || void 0 === Pe ? void 0 : Pe.ids.get(ee)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ee, Pe, Ne) {
        const Me = this.writes ??= new oN;
        Me.ids.set(ee, Pe), Ne && Me.cleared.add(ee), null !== Me.from && (Me.patched[ee] = Pe);
        const qe = 1 << (ee >> pN & AN);
        Me.layers |= qe, this.staleLayers |= qe, this.writeCount++
      }
      clearWrites() {
        const ee = this.writes;
        null !== ee && (this.staleLayers |= ee.layers, ee.ids.clear(), ee.cleared.clear(), ee.layers = 0, ee.from = null)
      }
      dataCleared(ee) {
        var Pe;
        return !0 === (null === (Pe = this.writes) || void 0 === Pe ? void 0 : Pe.cleared.has(ee))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ee = this.table.slotWords(),
          Pe = this.slot * UN;
        if (this.epoch !== this.table.epoch || Pe + UN > ee.length || 0 === ee[Pe + 3] || ee[Pe + 2] !== this.generation) return this.data = wN, this.dataPtr = 0, wN;
        this.version = ee[Pe + 1];
        const Ne = ee[Pe + 0],
          Me = ee.buffer;
        return Ne === this.dataPtr && Me === this.dataBuffer || (this.dataPtr = Ne, this.dataBuffer = Me, this.data = this.table.voxelsAt(Me, Ne)), this.data
      }
    }

    function GN(ee, Pe) {
      const Ne = ee[Pe * he.B];
      for (let Me = 0; Me < he.B; Me++) {
        const qe = EN(Me, Pe, 0);
        for (let Pe = 0; Pe < he.B; Pe++)
          if (ee[qe + Pe] !== Ne) return nN
      }
      return Ne
    }
    const rN = new Uint32Array(0);

    function BN(ee, Pe, Ne) {
      return EN(ee & AN, Pe & AN, Ne & AN)
    }
    class CN {
      constructor(ee, Pe) {
        this.memory = ee, this.apiView = Pe, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = rN, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = rN, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ee, Pe, Ne, Me, qe, ye) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ye === he.T.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (ye !== he.T.Stored && ye !== he.T.Unloaded) throw new me.b(`ChunkSlot flags ${ye}`);
        const Ye = (0, JN.d)(ee, Pe, Ne);
        if (Ye < 0) return null;
        if (ye === he.T.Unloaded) return this.chunks.delete(Ye), null;
        const te = this.chunks.get(Ye);
        return (null === te || void 0 === te ? void 0 : te.slot) === Me && te.generation === qe || this.chunks.set(Ye, new gN(this, Me, qe, this.epoch)), void 0 === te ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ee = this.apiView(),
          Pe = he.u.chunkSlotsPtr(ee, 0),
          Ne = he.u.chunkSlotsLen(ee, 0);
        Pe === this.slotsPtr && Ne === this.slotsLen || (this.slotsPtr = Pe, this.slotsLen = Ne, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ee = this.apiView(),
          Pe = he.u.walkThroughPtr(ee, 0),
          Ne = he.u.walkThroughLen(ee, 0);
        Pe === this.walkPtr && Ne === this.walkLen || (this.walkPtr = Pe, this.walkLen = Ne, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ee of this.written) ee.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ee = this.memory().buffer;
        var Pe;
        ee !== this.slotsBuffer && (this.slotsBuffer = ee, this.slots = null !== (Pe = (0, me.m)(Uint32Array, ee, this.slotsPtr, this.slotsLen * UN, "the chunk directory")) && void 0 !== Pe ? Pe : rN);
        return this.slots
      }
      voxelsAt(ee, Pe) {
        try {
          var Ne;
          return null !== (Ne = (0, me.m)(Uint16Array, ee, Pe, vN, "a chunk's voxels")) && void 0 !== Ne ? Ne : wN
        } catch (Me) {
          if (!(Me instanceof me.b)) throw Me;
          return this.corruption ??= Me, wN
        }
      }
      chunk(ee, Pe, Ne) {
        var Me;
        return null !== (Me = this.chunks.get((0, JN.d)(ee, Pe, Ne))) && void 0 !== Me ? Me : null
      }
      isLoaded(ee, Pe, Ne) {
        return void 0 !== this.chunkAt(Math.floor(ee), Math.floor(Pe), Math.floor(Ne))
      }
      xt(ee, Pe, Ne) {
        var Me;
        const qe = Math.floor(ee),
          ye = Math.floor(Pe),
          Ye = Math.floor(Ne),
          te = this.chunkAt(qe, ye, Ye);
        if (!te) return 0;
        const le = BN(qe, ye, Ye);
        return null !== (Me = te.written(le)) && void 0 !== Me ? Me : te.voxelData()[le]
      }
      setOverlay(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ye = this.chunkAt(ee, Pe, Ne);
        return !!ye && (ye.hasWrites() || this.written.push(ye), ye.write(BN(ee, Pe, Ne), Me, qe), !0)
      }
      version(ee, Pe, Ne) {
        var Me, qe;
        return null !== (Me = null === (qe = this.chunks.get((0, JN.d)(ee, Pe, Ne))) || void 0 === qe ? void 0 : qe.eNe) && void 0 !== Me ? Me : null
      }
      scan(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        const le = he.B;
        let se = 0;
        for (let Qe = Math.floor(Pe / le); Qe * le < qe; Qe++) {
          const xe = Qe * le,
            Re = Math.min(qe - xe, le);
          for (let qe = Math.floor(ee / le); qe * le < Me; qe++) {
            const Le = qe * le,
              me = Math.min(Me - Le, le);
            for (let Me = Math.floor(Ne / le); Me * le < ye; Me++) {
              const he = this.chunks.get((0, JN.d)(qe, Qe, Me));
              if (!he) continue;
              const ue = Me * le,
                He = Math.max(Ne - ue, 0),
                Xe = Math.min(ye - ue, le),
                de = he.rh,
                Ve = he.gameVoxels();
              for (let Ne = Math.max(Pe - xe, 0); Ne < Re; Ne++) {
                const Pe = de[Ne];
                if (Pe === nN || 0 !== Ye[Pe]) {
                  se++;
                  for (let Pe = Math.max(ee - Le, 0); Pe < me; Pe++) {
                    const ee = EN(Pe, Ne, 0);
                    for (let Me = He; Me < Xe; Me++) {
                      const qe = Ve[ee + Me];
                      0 !== Ye[qe] && te.push(Le + Pe, xe + Ne, ue + Me, qe)
                    }
                  }
                }
              }
            }
          }
        }
        return se
      }
      columnTops(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        ! function(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
          const xe = DN.d.ix,
            Re = qe - Ne;
          let Le = Re * (ye - Me);
          se.fill(0, 0, Le);
          for (let me = Math.floor((te - 1) / xe);
            (me + 1) * xe > Ye; me--) {
            const he = me * xe;
            for (let ue = Math.floor(Ne / xe); ue * xe < qe; ue++) {
              const He = ue * xe,
                Xe = Math.max(Ne - He, 0),
                de = Math.min(qe - He, xe);
              for (let qe = Math.floor(Me / xe); qe * xe < ye; qe++) {
                const Ve = ee(ue, me, qe);
                if (!Ve) continue;
                const Fe = qe * xe,
                  Se = Math.max(Me - Fe, 0),
                  Ze = Math.min(ye - Fe, xe),
                  je = Ve.rh,
                  Ke = Ve.cR,
                  ze = Ke.data;
                for (let ee = Math.min(te - 1 - he, xe - 1); ee >= Math.max(Ye - he, 0); ee--) {
                  const qe = je[ee],
                    ye = qe === Pe;
                  if (ye || 0 !== le[qe]) {
                    for (let Pe = Xe; Pe < de; Pe++)
                      for (let Ye = Se; Ye < Ze; Ye++) {
                        const te = (Fe + Ye - Me) * Re + He + Pe - Ne;
                        if (0 !== se[te]) continue;
                        const xe = ye ? ze[Ke.index(Pe, ee, Ye)] : qe;
                        0 !== le[xe] && (se[te] = xe, Qe[te] = he + ee, Le--)
                      }
                    if (0 === Le) return
                  }
                }
              }
            }
          }
        }(((ee, Pe, Ne) => {
          var Me;
          return null !== (Me = this.chunks.get((0, JN.d)(ee, Pe, Ne))) && void 0 !== Me ? Me : null
        }), nN, ee, Pe, Ne, Me, qe, ye, Ye, te, le)
      }
      dataCleared(ee, Pe, Ne) {
        var Me;
        const qe = Math.floor(ee),
          ye = Math.floor(Pe),
          Ye = Math.floor(Ne);
        return !0 === (null === (Me = this.chunkAt(qe, ye, Ye)) || void 0 === Me ? void 0 : Me.dataCleared(BN(qe, ye, Ye)))
      }
      isWalkThrough(ee) {
        if (!Number.isInteger(ee) || ee < 0 || ee > 65535) return !1;
        const Pe = this.walkWords(),
          Ne = ee >>> 5;
        return Ne < Pe.length && 1 === (Pe[Ne] >>> (31 & ee) & 1)
      }
      walkWords() {
        const ee = this.memory().buffer;
        var Pe;
        ee !== this.walkBuffer && (this.walkBuffer = ee, this.walk = null !== (Pe = (0, me.m)(Uint32Array, ee, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Pe ? Pe : rN);
        return this.walk
      }
      chunkAt(ee, Pe, Ne) {
        if ((0 | ee) !== ee || (0 | Pe) !== Pe || (0 | Ne) !== Ne) return;
        const Me = (0, JN.d)(ee >> pN, Pe >> pN, Ne >> pN);
        return Me !== this.lastKey && (this.lastKey = Me, this.lastChunk = this.chunks.get(Me)), this.lastChunk
      }
    }
    var fN = Ne(46234),
      IN = Ne(45104),
      iN = Ne(45232),
      ON = Ne(38536),
      cN = Ne(23),
      aN = Ne(46236),
      bN = Ne(42023),
      eM = Ne(38843),
      PM = Ne(46244);
    const NM = {
        now: () => performance.now(),
        after: (ee, Pe) => {
          const Ne = setTimeout(Pe, ee);
          return () => {
            clearTimeout(Ne)
          }
        }
      },
      MM = PM.g / PM.l * 1e3 + 200;
    class qM {
      constructor(ee, Pe, Ne) {
        this.send = ee, this.isSuspended = Pe, this.clock = Ne, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ee, Pe) {
        const Ne = (0, PM.m)(ee, Pe);
        null !== Ne && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ee)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Ne,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Ne))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < PM.g || this.clock.now() - this.sentAt[0] >= MM
      }
      sendNow(ee) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > PM.g && this.sentAt.shift(), this.send(ee)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= PM.j) return;
        const ee = this.held.map((ee => {
          let {
            message: Pe
          } = ee;
          return Pe.xl
        }));
        this.held.length = 0, console.warn(`Dropping ${ee.length} game messages, the oldest held over ${PM.j} ms: ${JSON.stringify(ee)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ee = this.isSuspended() ? 250 : this.sentAt[0] + MM - this.clock.now();
        this.cancelFlush = this.clock.after(ee, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ee = this.held[0];
            this.held.shift(), this.sendNow(ee.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var yM = Ne(4330),
      YM = Ne.n(yM);
    const tM = [1, 1, 1];

    function lM(ee) {
      if (!ee) return [...tM];
      try {
        const [Pe, Ne, Me] = YM()(ee).rgb().array();
        return [Pe / 255, Ne / 255, Me / 255]
      } catch (Pe) {
        return console.warn(`Invalid groundArrowPath colour "${ee}":`, Pe), [...tM]
      }
    }
    var sM = Ne(38529),
      QM = Ne(38517);
    const xM = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      RM = [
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
      LM = RM.map((ee => {
        let [Pe] = ee;
        return Pe
      })),
      mM = Uint8Array.from(RM, (ee => {
        let [, Pe] = ee;
        return Pe
      })),
      hM = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      uM = 8,
      HM = [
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
    var XM = Ne(13347),
      dM = Ne(38495),
      VM = Ne(1723),
      FM = Ne(38526);
    const SM = "waterEnter",
      ZM = "waterDive",
      jM = "waterSwim",
      KM = "waterUnder",
      zM = "waterMove",
      WM = "waterBubble",
      kM = [KM, zM],
      DM = [SM, ZM, jM, WM, ...kM];
    var JM = Ne(38493),
      vM = Ne(948);
    class pM {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vM.d;
        this.sound = ee, this.onError = Pe, this.idle = Ne, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ee => {
          this.cancelIdle = null;
          try {
            if (ee.timeRemaining() >= 1) {
              let ee = this.queue.shift();
              for (; void 0 !== ee && !this.load(ee);) ee = this.queue.shift()
            }
          } catch (Pe) {
            this.onError(Pe)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ee) {
        const Pe = [...ee].sort(((ee, Pe) => ee - Pe));
        for (const Ne of Pe) this.asked.has(Ne) || (this.asked.add(Ne), this.queue.push(Ne));
        this.schedule()
      }
      cancel() {
        var ee;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ee) {
        const Pe = this.sound(ee, !1),
          Ne = this.sound(ee, !0),
          [Me, qe] = "unloaded" === Pe.state() && "unloaded" !== Ne.state() ? [Ne, Pe] : [Pe, Ne],
          ye = this.gen,
          Ye = () => {
            try {
              ye === this.gen && "unloaded" === qe.state() && qe.load()
            } catch (ee) {
              this.onError(ee)
            }
          },
          te = Me.state();
        return "unloaded" === te ? (Me.once("load", Ye), Me.load(), !0) : "unloaded" === qe.state() && ("loading" === te ? (Me.once("load", Ye), !1) : (qe.load(), !0))
      }
    }
    var AM = Ne(43897);

    function nM(ee) {
      var Pe;
      const Ne = function(ee) {
        let Pe = 0,
          Ne = LM.length;
        for (; Pe < Ne;) {
          const Me = Pe + Ne >>> 1;
          LM[Me] < ee ? Pe = Me + 1 : Ne = Me
        }
        return Pe
      }(ee);
      if ("" === ee || null === (Pe = LM[Ne]) || void 0 === Pe || !Pe.startsWith(ee)) return null;
      if (LM[Ne] === ee) return [Ne, 1];
      let Me = Ne + 1;
      for (; Me < LM.length && LM[Me].startsWith(ee);) Me++;
      return [Ne, Me - Ne]
    }

    function UM(ee) {
      let [Pe, Ne] = ee, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Ne ? Pe : Pe + Math.floor(Me() * Ne)
    }

    function wM(ee) {
      for (const Pe of HM)
        if (Pe[0] <= ee && ee < Pe[0] + Pe[1]) return Pe;
      return null
    }

    function EM(ee) {
      const Pe = [];
      for (const Ne of ee) {
        const ee = nM(Ne);
        if (null !== ee)
          for (let Ne = ee[0]; Ne < ee[0] + ee[1]; Ne++) Pe.push(Ne)
      }
      return Pe
    }

    function TM(ee) {
      const Pe = [];
      for (let Ne = 0; Ne < mM.length; Ne++) mM[Ne] === ee && Pe.push(Ne);
      return Pe
    }
    const oM = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      gM = DN.d.jL * DN.d.playerEyeToHeightRatio,
      GM = [0, 0, -1, 0, 1, 0],
      rM = xM.indexOf("note");

    function BM(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }
    class CM {
      constructor(ee, Pe, Ne, Me, qe) {
        this.group = ee, this.loudness = Pe, this.startMs = Ne, this.howl = Me, this.host = qe, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ee = this.host.alive(this.id);
        return ee ? 1e3 * this.howl.duration(this.id) / ee.rate : 0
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
    class fM {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Me = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ee, this.listener = Pe, this.now = Ne, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new JM.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ee => this.aliveVoice(ee),
          started: ee => this.started.has(ee),
          drop: ee => {
            var Pe;
            null === (Pe = this.live.get(ee)) || void 0 === Pe || Pe.howl.stop(ee), this.forget(ee)
          }
        }, this.handlers = {
          playSound: (ee, Pe, Ne, Me, qe, ye, Ye, te, le) => {
            if (Me >= LM.length) return;
            const se = 0 !== (qe & he.Yd.Loop);
            (0, VM.p)("audio") && LM[Me].startsWith("water") && (0, VM.l)("audio", `water: play ${LM[Me]} volume ${Ye.toFixed(2)}${se?" loop":""}${qe&he.Yd.TwoD?"":" spatial (not the local player's)"}`), qe & he.Yd.TwoD ? this.start(Me, !1, Ye, ye, te, se, wM(Me)) : this.startSpatial(Me, Ye, ye, te, se, ee, Pe, Ne, le, this.earDistSq(ee, Pe, Ne), wM(Me))
          },
          soundPos: (ee, Pe, Ne, Me) => {
            const qe = this.core.get(Me);
            var ye;
            void 0 !== qe && (null === (ye = this.live.get(qe)) || void 0 === ye || ye.howl.pos(Ne, Pe, ee, qe))
          },
          soundSet: (ee, Pe, Ne, Me) => {
            const qe = this.core.get(ee),
              ye = void 0 === qe ? void 0 : this.live.get(qe);
            void 0 !== qe && ye && (this.setRel(qe, Pe), ye.rate = Ne, ye.howl.rate(Ne, qe), ye.spatial && ye.howl.pannerAttr({
              refDistance: Me
            }, qe))
          },
          soundFade: (ee, Pe, Ne, Me) => {
            const qe = this.core.get(ee);
            void 0 !== qe && this.fade(qe, Pe, Ne, 0 !== (Me & he.Xd.StopAfter))
          },
          soundStop: ee => {
            const Pe = this.core.get(ee);
            var Ne;
            void 0 !== Pe && (null === (Ne = this.live.get(Pe)) || void 0 === Ne || Ne.howl.stop(Pe), this.forget(Pe))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new pM(((ee, Pe) => this.howl(ee, Pe)), (ee => {
          this.errors++, console.error("Audio preload failed", ee)
        }), Me)
      }
      preload(ee) {
        this.loader.preload(ee)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ee = 0; ee < LM.length; ee++) {
          if (dM.b.has(xM[mM[ee]])) continue;
          const Pe = [];
          for (const Ne of [!1, !0]) {
            const Me = IM(ee, Ne),
              qe = this.howls.get(Me);
            void 0 !== qe && "loading" !== qe.state() && Pe.push({
              key: Me,
              howl: qe
            })
          }
          if (Pe.some((ee => {
              let {
                howl: Pe
              } = ee;
              return "loaded" === Pe.state()
            })))
            for (const {
                key: ee,
                howl: Ne
              }
              of Pe) this.howls.delete(ee), "loaded" === Ne.state() ? (0, XM.i)(Ne) : Ne.unload()
        }
      }
      onAudioEvent(ee, Pe, Ne, Me) {
        if (ee < he.q.PlaySound || ee > he.q.SoundReset) return !1;
        try {
          return (0, he.ie)(ee, Pe, Ne, Me, this.handlers)
        } catch (qe) {
          return this.errors++, console.error("Audio event failed", qe), !0
        }
      }
      applyListener(ee) {
        const Pe = 0 !== he.v.underwater(ee, 0);
        Pe !== this.underwater && (this.underwater = Pe, this.listener.muffle(Pe));
        const Ne = 0 !== he.v.waterNear(ee, 0);
        if (Ne !== this.waterNear && (this.waterNear = Ne, Ne)) try {
          for (const ee of EM(kM)) {
            const Pe = this.howl(ee, !1);
            "unloaded" === Pe.state() && Pe.load()
          }
        } catch (ye) {
          this.errors++, console.error("Audio preload failed", ye)
        }
        const Me = this.nextPose;
        for (let Ye = 0; Ye < 3; Ye++) Me[2 - Ye] = he.v.listener(ee, 0, Ye), Me[5 - Ye] = he.v.forward(ee, 0, Ye), Me[8 - Ye] = he.v.up(ee, 0, Ye);
        0 === Me[3] && 0 === Me[4] && 0 === Me[5] && Me.set(this.posed ? this.pose.subarray(3) : GM, 3);
        for (let Ye = 0; Ye < 9; Ye++)
          if (!Number.isFinite(Me[Ye])) return;
        const qe = this.pose;
        if (this.posed) {
          let ee = !0;
          for (let Pe = 0; Pe < 9 && ee; Pe++) ee = Me[Pe] === qe[Pe];
          if (ee) return
        }
        this.listener.apply(Me) && (qe.set(Me), this.posed = !0)
      }
      playGame(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = nM(ee);
        if (null === te) return AM.b;
        const le = UM(te),
          se = te[1] > 1 ? te : null;
        if (!Ne) {
          const {
            howl: ee,
            id: Ne
          } = this.start(le, !1, Pe, 0, 1, Ye, se);
          return this.gameSound(ee, Ne, !1)
        }
        const Qe = Ne[0],
          xe = Ne[1] + gM,
          Re = Ne[2];
        if (!Number.isFinite(Qe) || !Number.isFinite(xe) || !Number.isFinite(Re)) return AM.b;
        let Le;
        if (Me) {
          const ee = Qe - Me[0],
            Pe = xe - Me[1],
            Ne = Re - Me[2];
          if (Le = ee * ee + Pe * Pe + Ne * Ne, Le > qe * qe) return AM.b
        } else Le = this.earDistSq(Qe, xe, Re);
        const me = this.startSpatial(le, Pe, 0, 1, Ye, Qe, xe, Re, ye, Le, se);
        return me ? this.gameSound(me.howl, me.id, !0) : AM.b
      }
      setMaster(ee, Pe) {
        this.level = BM(ee);
        const Ne = Pe ? this.level : 0;
        if (Ne !== this.master) {
          this.master = Ne;
          for (const [ee, Pe] of this.live) Pe.fadeMs = 0, Pe.gain = Pe.rel * this.master, (0, XM.f)(Pe.howl, Pe.gain, ee)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Pe of [...this.core.values()]) {
          var ee;
          null === (ee = this.live.get(Pe)) || void 0 === ee || ee.howl.stop(Pe)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ee, Pe] of [...this.live]) Pe.howl.stop(ee), this.forget(ee);
        this.core.clear()
      }
      gameSound(ee, Pe, Ne) {
        const Me = {
          stop: () => (this.live.has(Pe) && ee.stop(Pe), Me),
          fade: (ee, Ne, qe) => {
            var ye, Ye;
            const te = this.level > 0 ? Ne / this.level : Ne > 0 && null !== (ye = null === (Ye = this.live.get(Pe)) || void 0 === Ye ? void 0 : Ye.rel) && void 0 !== ye ? ye : 0;
            return this.fade(Pe, te, qe, !1), Me
          },
          rate: Ne => {
            const qe = this.live.get(Pe);
            return qe && (qe.rate = function(ee) {
              return ee > 0 && ee < 1 / 0 ? ee : 1
            }(Ne), ee.rate(qe.rate, Pe)), Me
          },
          getVolume: () => {
            var ee, Ne;
            return (null !== (ee = null === (Ne = this.live.get(Pe)) || void 0 === Ne ? void 0 : Ne.rel) && void 0 !== ee ? ee : 0) * this.level
          },
          getRelativeVolume: () => {
            var ee, Ne;
            return null !== (ee = null === (Ne = this.live.get(Pe)) || void 0 === Ne ? void 0 : Ne.rel) && void 0 !== ee ? ee : 0
          },
          setRelativeVolume: ee => (this.setRel(Pe, ee), Me),
          setPannerAttr: qe => {
            if (Ne && this.live.has(Pe)) {
              const Ne = {
                ...oM,
                refDistance: ON.f
              };
              for (const [ee, Pe] of Object.entries(qe)) "number" !== typeof Pe && "string" !== typeof Pe || (Ne[ee] = Pe);
              ee.pannerAttr({
                coneOuterAngle: Ne.coneOuterAngle
              }, Pe), ee.pannerAttr(Ne, Pe)
            }
            return Me
          },
          setPosition: qe => (Ne && this.live.has(Pe) && Number.isFinite(qe[0] + qe[1] + qe[2]) && ee.pos(qe[2], qe[1], qe[0], Pe), Me),
          setMuffle: Ne => (this.live.has(Pe) && this.listener.muffleSound(ee, Pe, Ne), Me)
        };
        return Me
      }
      startSpatial(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
        const xe = this.howl(ee, !0);
        let Re = null;
        if (!qe) {
          if (this.failed.has(xe)) return null;
          const Ne = mM[ee] === rM ? null : (0, JM.j)(LM[ee]),
            Me = (0, JM.h)(BM(Pe), Math.sqrt(se), le);
          if (Re = new CM(Ne, Me, this.now(), xe, this.voiceHost), !this.voices.admit(Re)) return null
        }
        this.loadOnFirstPlay(xe, Qe, !0);
        const Le = function(ee, Pe, Ne, Me, qe) {
          if ("loaded" !== ee.state() || 0 !== ee._queue.length || !Number.isFinite(Pe + Ne + Me)) return qe();
          ee._pos = [Me, Ne, Pe];
          try {
            return qe()
          } finally {
            ee._pos = null
          }
        }(xe, ye, Ye, te, (() => this.start(ee, !0, Pe, Ne, Me, qe, Qe)));
        return Re && (Re.id = Le.id, Re.direct = "loaded" === xe.state() && !xe._playLock), xe.pannerAttr({
          coneOuterAngle: 360
        }, Le.id), xe.pannerAttr({
          ...oM,
          refDistance: le
        }, Le.id), xe.pos(te, Ye, ye, Le.id), !qe && this.posed && (0, FM.f)() && (0, FM.e)(xM[mM[ee]], LM[ee], ye - this.pose[2], te - this.pose[0]), Le
      }
      aliveVoice(ee) {
        const Pe = this.live.get(ee);
        if (!Pe) return;
        const Ne = Pe.howl._soundById(ee);
        if (Ne && !Ne._ended) return Pe;
        this.forget(ee)
      }
      earDistSq(ee, Pe, Ne) {
        if (!this.posed) return 0;
        const Me = ee - this.pose[2],
          qe = Pe - this.pose[1],
          ye = Ne - this.pose[0];
        return Me * Me + qe * qe + ye * ye
      }
      start(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = BM(Ne),
          le = this.howl(ee, Pe);
        this.loadOnFirstPlay(le, Ye, Pe);
        const se = le.play(XM.d),
          Qe = te * this.master;
        return (0, XM.f)(le, Qe, se), this.live.set(se, {
          howl: le,
          rel: te,
          gain: Qe,
          fadeFrom: Qe,
          fadeAt: 0,
          fadeMs: 0,
          rate: qe,
          handle: Me,
          spatial: Pe,
          stopTimer: void 0
        }), 0 !== Me && this.core.set(Me, se), 1 !== qe && le.rate(qe, se), ye && le.loop(!0, se), {
          howl: le,
          id: se
        }
      }
      loadOnFirstPlay(ee, Pe, Ne) {
        "unloaded" === ee.state() && (ee.load(), null !== Pe && this.loadPick(Pe, Ne))
      }
      loadPick(ee, Pe) {
        let [Ne, Me] = ee;
        for (let ye = Ne; ye < Ne + Me; ye++) {
          var qe;
          const ee = this.howl(ye, Pe);
          "unloaded" === ee.state() && "loading" !== (null === (qe = this.howls.get(IM(ye, !Pe))) || void 0 === qe ? void 0 : qe.state()) && ee.load()
        }
      }
      howl(ee, Pe) {
        const Ne = IM(ee, Pe);
        let Me = this.howls.get(Ne);
        if (!Me) {
          const qe = this.createHowl(LM[ee], Pe);
          qe.on("end", (ee => {
            qe.loop(ee) || this.forget(ee)
          })), qe.on("stop", (ee => {
            this.forget(ee)
          })), qe.on("play", (ee => {
            this.live.has(ee) && this.started.add(ee)
          })), qe.on("loaderror", (ee => {
            if ("loaded" !== qe.state()) {
              this.failed.add(qe);
              for (const [ee, Pe] of this.live) Pe.howl === qe && this.forget(ee)
            } else "number" === typeof ee && this.forget(ee)
          })), this.howls.set(Ne, qe), Me = qe
        }
        return Me
      }
      setRel(ee, Pe) {
        const Ne = this.live.get(ee);
        Ne && (iM(Ne), Ne.fadeMs = 0, Ne.rel = BM(Pe), Ne.gain = Ne.rel * this.master, (0, XM.f)(Ne.howl, Ne.gain, ee))
      }
      fade(ee, Pe, Ne, Me) {
        const qe = this.live.get(ee);
        if (!qe) return;
        iM(qe);
        const {
          howl: ye
        } = qe, Ye = this.gainNow(qe);
        qe.rel = BM(Pe), qe.gain = qe.rel * this.master;
        const te = Ne > 0 ? Math.min(Ne, 65535) : 0,
          le = "loaded" !== ye.state() || ye._playLock,
          se = 0 === te || Ye === qe.gain || le && ye._queue.some((ee => "fade" === ee.event));
        qe.fadeMs = se ? 0 : te, se ? (0, XM.f)(ye, qe.gain, ee) : (qe.fadeFrom = Ye, qe.fadeAt = this.now(), ye.fade(Ye, qe.gain, te, ee)), Me && (se ? ye.stop(ee) : qe.stopTimer = setTimeout((() => {
          qe.stopTimer = void 0, ye.stop(ee)
        }), te))
      }
      gainNow(ee) {
        if (ee.fadeMs > 0) {
          const Pe = (this.now() - ee.fadeAt) / ee.fadeMs;
          if (Pe < 1) return ee.fadeFrom + (ee.gain - ee.fadeFrom) * Math.max(0, Pe);
          ee.fadeMs = 0
        }
        return ee.gain
      }
      forget(ee) {
        this.started.delete(ee);
        const Pe = this.live.get(ee);
        Pe && (iM(Pe), this.live.delete(ee), 0 !== Pe.handle && this.core.get(Pe.handle) === ee && this.core.delete(Pe.handle))
      }
    }

    function IM(ee, Pe) {
      return 2 * ee + (Pe ? 1 : 0)
    }

    function iM(ee) {
      void 0 !== ee.stopTimer && (clearTimeout(ee.stopTimer), ee.stopTimer = void 0)
    }
    var OM = Ne(43685);

    function cM(ee, Pe) {
      return Pe.set(ee), Pe
    }
    class aM {
      constructor(ee, Pe, Ne, Me) {
        this.key = ee, this.model = Pe, this.host = Me, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.wG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.DL = !1, this.capacity = Math.max(1, Math.ceil(Ne)), this.records = new Float32Array(this.capacity * fN.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * he.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Me.cmd())
      }
      setOrigin(ee, Pe, Ne) {
        this.origin[0] = ee, this.origin[1] = Pe, this.origin[2] = Ne
      }
      markDirty(ee) {
        !this.DL && ee >= 0 && ee < this.capacity && ee < he.wc.Max && this.rD(ee, ee + 1)
      }
      commit(ee) {
        if (this.DL) return;
        (ee = Math.min(Math.max(Math.floor(ee), 0), this.capacity, he.wc.Max)) > this.count && this.rD(this.count, ee), this.count = ee;
        const {
          origin: Pe,
          sentOrigin: Ne,
          dirtyList: Me
        } = this, qe = this.wG !== ee, ye = Ne[0] !== Pe[0] || Ne[1] !== Pe[1] || Ne[2] !== Pe[2];
        if (0 === Me.length && !qe && !ye) return;
        const Ye = this.host.cmd();
        if (!Ye || !this.make(Ye)) return;
        const te = Me.length,
          {
            records: le,
            tailView: se
          } = this;
        for (let Qe = 0; Qe < te; Qe++) {
          const ee = Me[Qe],
            Pe = ee * fN.c,
            Ne = Qe * he.wc.Bytes,
            qe = 0 !== le[Pe + fN.g] ? he.wc.Hidden : 0;
          se.setUint32(Ne, (ee | qe) >>> 0, !0), se.setFloat32(Ne + 4, le[Pe], !0), se.setFloat32(Ne + 8, le[Pe + 1], !0), se.setFloat32(Ne + 12, le[Pe + 2], !0)
        }
        if ((0, he.Oe)(Ye, 0, this.key, ee, Pe, te, this.tailOf(te))) {
          for (let ee = 0; ee < te; ee++) this.isDirty[Me[ee]] = 0;
          Me.length = 0, this.wG = ee, Ne[0] = Pe[0], Ne[1] = Pe[1], Ne[2] = Pe[2]
        }
      }
      grow(ee) {
        (ee = Math.ceil(ee)) <= this.capacity || this.DL || (this.records = cM(this.records, new Float32Array(ee * fN.c)), this.isDirty = cM(this.isDirty, new Uint8Array(ee)), this.tail = new Uint8Array(ee * he.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ee)
      }
      dispose() {
        this.DL || (this.DL = !0, this.host.DL(this, this.made ? this.key : null))
      }
      make(ee) {
        if (!this.made && ee) {
          const {
            item: Pe,
            scale: Ne,
            yaw: Me
          } = this.model;
          this.made = (0, he.Ue)(ee, 0, this.key, Pe, Ne, Me)
        }
        return this.made
      }
      tailOf(ee) {
        const Pe = ee * he.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Pe || (this.tailCut = this.tail.subarray(0, Pe)), this.tailCut
      }
      rD(ee, Pe) {
        const {
          dirtyList: Ne,
          isDirty: Me
        } = this;
        for (let qe = ee; qe < Pe; qe++) 0 === Me[qe] && (Me[qe] = 1, Ne.push(qe))
      }
    }
    var bM = Ne(749),
      eq = Ne(46251);
    const Pq = new TextEncoder,
      Nq = new Uint8Array(0),
      Mq = [0, 0, 0];
    class qq {
      constructor(ee, Pe) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ee,
          serverId: Pe,
          owes: ee => {
            this.owing.add(ee)
          },
          settled: (ee, Pe) => {
            this.owing.delete(ee), Pe && this.live.delete(ee)
          }
        }
      }
      create(ee, Pe) {
        return Ne = ee, bM.p.includes(Ne) ? this.add({
          lifeform: xe.f.indexOf(ee)
        }, Pe) : null;
        var Ne
      }
      createCosmetic(ee, Pe) {
        const Ne = eq.COSMETIC_MODEL_KEYS.get(ee);
        return void 0 === Ne ? null : this.add({
          attachment: Ne
        }, Pe)
      }
      add(ee, Pe) {
        const Ne = new yq(++this.keys, ee, Pe, this.host);
        return this.live.add(Ne), Ne
      }
      disposeAll() {
        for (const ee of [...this.live]) ee.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ee = this.host.cmd();
        for (const Pe of this.owing)
          if (!Pe.sync(ee)) return
      }
    }
    class yq {
      constructor(ee, Pe, Ne, Me) {
        this.key = ee, this.source = Pe, this.scale = Ne, this.host = Me, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Nq, this.perch = null, this.opacity = 1, this.owed = 1, this.DL = !1, this.sync()
      }
      setPose(ee, Pe) {
        this.DL || (this.feet[0] = ee[0], this.feet[1] = ee[1], this.feet[2] = ee[2], this.yaw = Pe, this.owed |= 2, this.sync())
      }
      setVisible(ee) {
        this.DL || ee === this.visible || (this.visible = ee, this.owed |= 4, this.sync())
      }
      setClip(ee) {
        this.DL || ee === this.clip || (this.clip = ee, this.clipBytes = null === ee ? Nq : Pq.encode(ee), this.owed |= 16, this.sync())
      }
      setPerch(ee) {
        this.DL || (this.perch = ee, this.owed |= 32, this.sync())
      }
      setOpacity(ee) {
        !this.DL && ee !== this.opacity && Number.isFinite(ee) && (this.opacity = ee, this.owed |= 64, this.sync())
      }
      dispose() {
        this.DL || (this.DL = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ee) ? (this.host.settled(this, this.DL), !0) : (this.host.owes(this), !1)
      }
      write(ee) {
        if (!ee) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, he.bf)(ee, 0, this.key, this.source.lifeform, this.scale) : (0, he.te)(ee, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Pe,
          perch: Ne
        } = this, Me = (2 & Pe ? he.Wc.Pose : 0) | (4 & Pe ? he.Wc.Visible : 0) | (16 & Pe ? he.Wc.Clip : 0) | (32 & Pe ? he.Wc.Perch : 0) | (64 & Pe ? he.Wc.Opacity : 0);
        if (0 !== Me) {
          var qe, ye;
          if (!(0, he._e)(ee, 0, this.key, Me, this.visible ? 1 : 0, Ne ? 1 : 0, this.feet, this.yaw, Ne ? this.host.serverId(Ne.Ay) : 0, null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.offset) && void 0 !== qe ? qe : Mq, null !== (ye = null === Ne || void 0 === Ne ? void 0 : Ne.yaw) && void 0 !== ye ? ye : 0, this.opacity, 16 & Pe ? this.clipBytes : Nq)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, he.Xe)(ee, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Yq = Ne(44032);

    function tq(ee, Pe, Ne, Me) {
      return (0, Yq.c)(), (0, he.Kf)(ee, Pe, Ne, Me)
    }
    var lq = Ne(43677),
      sq = Ne(44052);
    const Qq = [0, 0, 0],
      xq = [0, 0, 0],
      Rq = [0, 0, 0],
      Lq = [0, 0, 0],
      mq = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      hq = [0, 0, 0],
      uq = [0, 0],
      Hq = [1, 1, 1],
      Xq = 1 / 3;
    const dq = IN.f;

    function Vq(ee) {
      const Pe = IN.c[ee],
        Ne = Pe && IN.f[Pe.mainMultiblock];
      return Ne && {
        main: Ne,
        x: Pe.compX,
        y: Pe.compY,
        z: Pe.compZ
      }
    }

    function Fq(ee) {
      if (null === ee || void 0 === ee) return he.$c;
      const Pe = +ee;
      return Number.isInteger(Pe) && Pe >= -2147483648 && Pe <= 2147483647 && String(Pe) === String(ee) ? Pe : he.$c
    }

    function Sq(ee, Pe, Ne) {
      return (0, he.Wf)(ee, 0, Pe, null !== Ne && void 0 !== Ne ? Ne : Number.NaN)
    }
    class Zq {
      constructor(ee) {
        this.deps = ee, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new qq((() => this.deps.cmd()), Fq), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * fN.k), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new qM((ee => {
          const Pe = this.deps.sendCmd();
          null !== Pe && tq(Pe, 0, lq.e.GameCodeMessage, (0, FN.e)((0, lq.w)(ee)))
        }), (() => this.deps.connectionSuspended()), NM), this.poolHost = {
          cmd: () => this.deps.cmd(),
          DL: (ee, Pe) => {
            this.livePools.delete(ee), null !== Pe && (this.owedFrees.push(Pe), this.flushOwed())
          }
        }, this.api = ee.api, this.live = ee.live, this.chunks = ee.chunks, this.items = ee.items, this.tables = ee.tables
      }
      isLocal(ee) {
        return null !== ee && void 0 !== ee && +ee === this.api.localId
      }
      assertLocal(ee, Pe) {
        if (!this.isLocal(ee)) throw new Error(`Attempted to ${Pe} for a player that is not the local player`)
      }
      oV(ee) {
        const Pe = this.api.oV(ee);
        if (!Pe) throw new Error(`Entity ${ee} has no replicated position`);
        return Pe
      }
      checkValid(ee) {
        return !!this.deps.isSessionLive() && (null === ee || void 0 === ee || this.api.checkValid(ee))
      }
      isAlive(ee) {
        return !1 !== this.api.isAlive(ee)
      }
      getItemStat(ee, Pe, Ne) {
        return this.isLocal(ee) || null !== ee && "Player" === this.api.getEntityType(ee) ? this.tables.getItemStat(Pe, Ne) : this.tables.getDefaultItemStat(Pe, Ne)
      }
      getClientOption(ee, Pe) {
        return this.assertLocal(ee, "get a client option"), this.tables.getClientOption(Pe)
      }
      openShop(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ee, "open shop"), te.l.Dx("showShopFromServer", {
          toggle: Pe,
          zq: Ne
        }, !0)
      }
      sendMessage(ee, Pe, Ne) {
        this.assertLocal(ee, "send a message");
        const Me = "string" === typeof Pe ? [{
          str: Pe,
          style: Ne
        }] : Pe;
        te.l.Dx("chat", {
          content: Me
        }, !0)
      }
      getEntityType(ee) {
        return this.api.getEntityType(ee)
      }
      getEntityName(ee) {
        const Pe = Fq(ee);
        return Pe === he.$c ? void 0 : (0, OM.g)(this.api, Pe)
      }
      hasEffect(ee, Pe) {
        const Ne = Fq(ee);
        return Ne !== he.$c && (0, OM.f)(this.api, Ne, Pe)
      }
      getMetaInfo(ee) {
        return this.tables.getMetaInfo(ee)
      }
      getPlayerDbId(ee) {
        return this.assertLocal(ee, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ee, Pe, Ne) {
        if (!this.chunks.dataCleared(ee, Pe, Ne)) return (0, OM.c)(this.api, ee, Pe, Ne)
      }
      KR(ee, Pe, Ne, Me) {
        this.setBlockId(ee, Pe, Ne, this.tables.getItemId(Me))
      }
      setOtherEntitySetting(ee, Pe, Ne, Me) {
        if (!this.isLocal(ee)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(he.jd, Ne)) throw new Error(`Unknown other-entity setting ${Ne}`);
        const qe = he.jd[Ne],
          ye = Fq(Pe);
        if (ye === he.$c || !this.deps.beforeWrite()) return;
        const Ye = (0, FN.e)(Me);
        if (Ye.length > 16384) throw new Error(`The other-entity setting ${Ne}'s value is over 16384 bytes`);
        const te = this.api.memoryView(Uint8Array, this.api.scratch(), Ye.length, "set_other_entity_setting's value");
        te && (te.set(Ye), this.api.queries.setOtherEntitySetting(ye, qe, Ye.length))
      }
      getPositionView(ee) {
        return this.live.position(+ee)
      }
      readDrawnPosition(ee, Pe) {
        return this.api.readDrawnPosition(Fq(ee), Pe)
      }
      getDrawnHeading(ee) {
        const Pe = this.drawnEntity(ee);
        if (!Pe) return null;
        if (1 === he.rb.headingIsDrawn(Pe, 0)) return he.rb.heading(Pe, 0);
        const Ne = this.api.apiView;
        return this.isLocal(ee) && 0 === (he.u.playerFlags(Ne, 0) & he.Hd.FreeCam) ? he.u.heading(Ne, 0) : null
      }
      getDrawnEyeHeight(ee) {
        const Pe = this.drawnEntity(ee),
          Ne = Pe ? he.rb.eyeHeight(Pe, 0) : 0;
        return Ne > 0 ? Ne : null
      }
      getServerOpacity(ee) {
        const Pe = this.drawnEntity(ee);
        return Pe ? he.rb.opacity(Pe, 0) : 1
      }
      isArmourPartWorn(ee, Pe) {
        const Ne = this.drawnEntity(ee);
        return null !== Ne && 0 !== (he.rb.armourWorn(Ne, 0) & 1 << xe.b.indexOf(Pe))
      }
      drawnEntity(ee) {
        const Pe = Fq(ee);
        return Pe === he.$c || this.api.queries.directorEntity(Pe) < he.rb.BYTES ? null : this.api.scratchData(he.rb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ee) {
        const Pe = Fq(ee);
        return Pe !== he.$c && 1 === this.api.queries.entityDrawn(Pe)
      }
      getPlayerIds() {
        return sq.f.ids()
      }
      getPlayerCosmetics(ee) {
        var Pe;
        return null !== (Pe = (0, sq.g)(ee)) && void 0 !== Pe ? Pe : null
      }
      getLocalPlayerMovement() {
        const ee = he.u.playerFlags(this.api.apiView, 0);
        return 0 === (ee & he.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, Rq) ? {
          onGround: 0 !== (ee & he.Hd.OnGround),
          jumpHeld: 0 !== (ee & he.Hd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, iN.k)(this.deps.localPhysicsType())
      }
      yE(ee) {
        return this.isLocal(ee) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ee, Pe;
        return "Gun" === (null === (ee = this.aliveHeld()) || void 0 === ee || null === (Pe = ee.typeObj) || void 0 === Pe ? void 0 : Pe.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ee, Pe;
        const Ne = (0, bN.e)(cN.d.get("crosshairGameView"), cN.d.get("crosshairShownOverride"));
        if (null !== Ne) return Ne;
        const Me = null === (ee = this.aliveHeld()) || void 0 === ee ? void 0 : ee.typeObj,
          qe = "Gun" === (null === Me || void 0 === Me ? void 0 : Me.type),
          ye = qe || !0 === (null === Me || void 0 === Me ? void 0 : Me.showsAimingUi),
          Ye = 0 === (he.u.playerFlags(this.api.apiView, 0) & he.Hd.ZoomFirstPerson),
          te = null !== (Pe = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Pe ? Pe : null;
        return (0, bN.j)({
          gun: qe,
          aimable: ye
        }, Ye, (0, eM.d)(), te)
      }
      setCrosshairShown(ee) {
        cN.d.set({
          crosshairShownOverride: ee
        })
      }
      getInventoryFreeSlotCount(ee) {
        return this.isLocal(ee) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ee) {
        return this.isLocal(ee) ? this.items.selectedSlot : null
      }
      getItemSlot(ee, Pe) {
        return this.isLocal(ee) ? this.items.slot(Pe) : null
      }
      swapInventorySlots(ee, Pe) {
        return this.items.swap(ee, Pe)
      }
      isPlayerCrouching(ee) {
        if (this.isLocal(ee)) return 0 !== (he.u.playerFlags(this.api.apiView, 0) & he.Hd.Crouching);
        const Pe = Fq(ee);
        return Pe !== he.$c && 1 === this.api.queries.entityCrouching(Pe)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (he.u.playerFlags(this.api.apiView, 0) & he.Hd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.XE()
      }
      getActionRay() {
        const ee = this.api.apiView;
        for (let Pe = 0; Pe < 3; Pe++) mq.origin[Pe] = he.u.NNe(ee, 0, Pe), mq.direction[Pe] = he.u.actionDir(ee, 0, Pe);
        return mq
      }
      canModifyBlockAt(ee, Pe, Ne) {
        return 1 === this.api.queries.canModify(ee, Pe, Ne)
      }
      isSolidToPlayerBlockId(ee) {
        return this.tables.isSolidBlockId(ee) && !this.chunks.isWalkThrough(ee)
      }
      blockNameToBlockId(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ee, Pe)
      }
      blockIdToBlockName(ee) {
        return this.tables.nameOfId(ee)
      }
      MNe(ee, Pe, Ne, Me, qe) {
        return 1 === this.api.queries.terrainBlocked(Me, ee, Pe, Ne, Fq(null !== qe && void 0 !== qe ? qe : null))
      }
      getChunkVersion(ee, Pe, Ne) {
        return this.chunks.version(ee, Pe, Ne)
      }
      scanBlocks(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        return this.chunks.scan(ee, Pe, Ne, Me, qe, ye, Ye, te)
      }
      readColumnTops(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        this.chunks.columnTops(ee, Pe, Ne, Me, qe, ye, Ye, te, le)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ee, Pe, Ne) {
        return this.chunks.isLoaded(ee, Pe, Ne)
      }
      getBlockId(ee, Pe, Ne) {
        return this.chunks.xt(ee, Pe, Ne)
      }
      playSound(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ee)) return null;
        const Ye = this.playSoundFrom(Pe, Ne, qe, ye);
        return 1 === Me ? Ye : Ye.rate(Me)
      }
      preloadSounds(ee) {
        var Pe, Ne;
        null === (Pe = (Ne = this.deps).preloadSounds) || void 0 === Pe || Pe.call(Ne, ee)
      }
      prepareSoundMuffle(ee) {
        (0, sM.e)(ee)
      }
      setLavaMuffle(ee) {
        (0, QM.h)(ee)
      }
      playSoundFrom(ee, Pe, Ne, Me) {
        var qe, ye;
        const Ye = this.deps.playSound;
        if (!Ye) return AM.b;
        const te = null === Ne || void 0 === Ne ? void 0 : Ne.Ze,
          le = null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.maxHearDist) && void 0 !== qe ? qe : ON.d,
          se = null !== (ye = null === Ne || void 0 === Ne ? void 0 : Ne.refDistance) && void 0 !== ye ? ye : ON.f;
        let Qe = null;
        if (Array.isArray(te)) Qq[0] = te[0], Qq[1] = te[1], Qq[2] = te[2], Qe = Qq;
        else if (void 0 !== te && null !== te) {
          const ee = Fq(te);
          if (!this.api.isLocal(ee)) {
            if (!this.api.readPosition(ee, Qq)) return AM.b;
            Qe = Qq
          }
        }
        return Ye(ee, Pe, Qe, Qe && this.ear(), le, se, Me)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, xq)) xq[1] += gM;
        else {
          const ee = this.api.apiView;
          if (0 === he.u.viewProj(ee, 0, 3) && 0 === he.u.viewProj(ee, 0, 7) && 0 === he.u.viewProj(ee, 0, 11)) return null;
          for (let Pe = 0; Pe < 3; Pe++) xq[Pe] = he.u.eye(ee, 0, Pe)
        }
        return Number.isFinite(xq[0] + xq[1] + xq[2]) ? xq : null
      }
      setBlockId(ee, Pe, Ne, Me) {
        if (!Number.isInteger(Me) || Me < 0 || Me > 65535) throw new Error(`Invalid block id ${Me}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ee, Pe, Ne)) return;
        const qe = Math.floor(ee),
          ye = Math.floor(Pe),
          Ye = Math.floor(Ne),
          te = this.predictedCells(qe, ye, Ye, Me);
        if (1 === this.api.queries.KR(qe, ye, Ye, Me)) {
          for (let ee = 0; ee < te.length; ee += 5) this.chunks.setOverlay(te[ee], te[ee + 1], te[ee + 2], te[ee + 3], 1 === te[ee + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(ee) {
        return (0, aN.e)(cN.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ee)
      }
      createParticles(ee, Pe) {
        return this.deps.particles.create(ee, Pe)
      }
      playParticleEffect(ee) {
        this.deps.particles.playEffect(ee)
      }
      burstParticlePreset(ee, Pe, Ne) {
        this.deps.particles.burstPreset(ee, Pe, Ne)
      }
      createGameMesh(ee, Pe, Ne) {
        const Me = ++this.meshKeys,
          qe = this.deps.cmd();
        if (!qe) return Me;
        const {
          look: ye,
          colour: Ye
        } = function(ee) {
          switch (ee.kind) {
            case void 0:
            case "flatEmissive":
              return ee.onTop ? {
                look: he.bc.FlatOnTop,
                colour: [...ee.rgb, ee.alpha]
              } : ee.opaque ? {
                look: he.bc.FlatOpaque,
                colour: [...ee.rgb, 1]
              } : {
                look: he.bc.Flat,
                colour: [...ee.rgb, ee.alpha]
              };
            case "chevronPath":
              return {
                look: he.bc.Chevrons, colour: [...lM(ee.colour), ee.alpha]
              };
            case "furnaceFire":
              return {
                look: he.bc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Pe), te = Math.floor(ee.positions.length / 3), le = function(ee, Pe) {
          const Ne = Math.floor(ee.positions.length / 3),
            Me = ee.indices.length,
            qe = Ne * (Pe ? 5 : 3),
            ye = new Uint8Array(4 * (qe + Me)),
            Ye = new DataView(ye.buffer);
          for (let se = 0; se < 3 * Ne; se++) Ye.setFloat32(4 * se, ee.positions[se], !0);
          if (Pe) {
            var te;
            const Pe = null !== (te = ee.uvs) && void 0 !== te ? te : [];
            for (let ee = 0; ee < 2 * Ne; ee++) {
              var le;
              Ye.setFloat32(4 * (3 * Ne + ee), null !== (le = Pe[ee]) && void 0 !== le ? le : 0, !0)
            }
          }
          for (let se = 0; se < Me; se++) Ye.setUint32(4 * (qe + se), ee.indices[se], !0);
          return ye
        }(ee, (0, fN.n)(Pe));
        return (0, he.Fe)(qe, 0, Me, ye, Ye, Ne, te, ee.indices.length, le) && this.liveMeshes.add(Me), Me
      }
      setGameMesh(ee, Pe) {
        var Ne;
        const Me = this.deps.cmd();
        if (!Me) return;
        let qe = 0;
        Pe.anchor && (qe |= he.fc.Anchor, hq[0] = Pe.anchor[0], hq[1] = Pe.anchor[1], hq[2] = Pe.anchor[2]), void 0 !== Pe.visible && (qe |= he.fc.Visible), Pe.uvOffset && (qe |= he.fc.UvOffset, uq[0] = Pe.uvOffset[0], uq[1] = Pe.uvOffset[1]);
        const ye = null !== (Ne = Pe.visibility) && void 0 !== Ne ? Ne : 1;
        void 0 !== Pe.visibility && (qe |= he.fc.Visibility), Pe.scale && (qe |= he.fc.Scale, Hq[0] = Pe.scale[0], Hq[1] = Pe.scale[1], Hq[2] = Pe.scale[2]), 0 !== qe && (0, he.Je)(Me, 0, ee, qe, Pe.visible ? 1 : 0, hq, uq, ye, Hq)
      }
      disposeGameMesh(ee) {
        const Pe = this.deps.cmd();
        Pe && !(0, he.He)(Pe, 0, ee) || this.liveMeshes.delete(ee)
      }
      hasPackModel(ee) {
        var Pe, Ne, Me;
        return null !== (Pe = null === (Ne = (Me = this.deps).hasPackModel) || void 0 === Ne ? void 0 : Ne.call(Me, ee)) && void 0 !== Pe && Pe
      }
      disposeGameOutput() {
        const ee = ee => {
          try {
            ee()
          } catch (Pe) {
            console.error("Error freeing client game output", Pe)
          }
        };
        for (const Pe of [...this.liveMeshes]) ee((() => {
          this.disposeGameMesh(Pe)
        }));
        for (const Pe of [...this.livePools]) ee((() => {
          Pe.dispose()
        }));
        ee((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ee((() => {
          this.setGroundArrowStyle(null)
        })), ee((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ee((() => {
          this.setCrosshairShown(null)
        })), ee((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ee((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ee, Pe) {
        const Ne = this.tables.idOf(ee.item);
        if (void 0 === Ne) return null;
        const Me = new aM(++this.poolKeys, {
          item: Ne,
          scale: ee.scale,
          yaw: ee.yaw
        }, Pe, this.poolHost);
        return this.livePools.add(Me), Me
      }
      createMobModel(ee, Pe) {
        return this.mobModels.create(ee, Pe)
      }
      createCosmeticModel(ee, Pe) {
        return this.mobModels.createCosmetic(ee, Pe)
      }
      setRouteChevrons(ee) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ee || 0 === ee.cells.length) return;
        const Pe = `${ee.colour} ${ee.alpha}`;
        Pe !== this.routeLook && (this.routeLook = Pe, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ee) {
          const [Pe, Ne, Me] = ee[0].pos, qe = [], ye = [], Ye = [];
          return ee.forEach(((ee, te) => {
            let {
              pos: le,
              way: [se, Qe]
            } = ee;
            const xe = le[0] - Pe + .5,
              Re = le[1] - Ne + .04,
              Le = le[2] - Me + .5,
              [me, he] = [.35 * -Qe, .35 * se],
              [ue, He] = [te * Xq, (te + 1) * Xq],
              Xe = qe.length / 3;
            qe.push(xe - .5 * se + me, Re, Le - .5 * Qe + he), qe.push(xe - .5 * se - me, Re, Le - .5 * Qe - he), qe.push(xe + .5 * se + me, Re, Le + .5 * Qe + he), qe.push(xe + .5 * se - me, Re, Le + .5 * Qe - he), ye.push(0, ue, 1, ue, 0, He, 1, He), Ye.push(Xe, Xe + 1, Xe + 2, Xe + 1, Xe + 3, Xe + 2)
          })), {
            positions: qe,
            uvs: ye,
            indices: Ye
          }
        }(ee.cells), {
          kind: "chevronPath",
          colour: ee.colour,
          alpha: ee.alpha
        }, ee.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ee) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ee, 250) / 1e3 * 1.2 * Xq) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ee) {
        this.pendingStyle = ee, this.flushOwed()
      }
      setLavaLights(ee, Pe) {
        const Ne = 4 * Math.max(0, Math.min(Pe, fN.k));
        for (let Me = 0; Me < this.pendingLava.length; Me++) this.pendingLava[Me] = Me < Ne ? ee[Me] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ee = this.owedFrees;
        if (0 === ee.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const Pe = this.deps.cmd();
        if (!Pe) return ee.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Ne = 0;
        for (; Ne < ee.length && (0, he.Re)(Pe, 0, ee[Ne]);) Ne++;
        ee.splice(0, Ne);
        const Me = this.pendingStyle;
        if (void 0 !== Me) {
          (Me ? (0, he.Yf)(Pe, 0, Me.width, Me.alpha, 1, Me.endAtSolidFace ? 1 : 0) : (0, he.Yf)(Pe, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const qe = this.pendingFar;
        void 0 !== qe && (0, he.Sf)(Pe, 0, null !== qe && void 0 !== qe ? qe : 0, null === qe ? 1 : 0) && (this.pendingFar = void 0);
        const ye = this.pendingTurn;
        void 0 !== ye && (0, he.ne)(Pe, 0, ye.direction, ye.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, he.cg)(Pe, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(ee, Pe) {
        const Ne = this.deps.cmd(),
          Me = Fq(ee);
        Ne && Me !== he.$c && (0, he.gg)(Ne, 0, Me, Pe)
      }
      setFacingTolerance(ee, Pe) {
        const Ne = this.deps.cmd(),
          Me = Fq(ee);
        Ne && Me !== he.$c && Sq(Ne, Me, Pe)
      }
      forEachEntity(ee) {
        const {
          api: Pe
        } = this;
        for (let Ne = 0; Ne < Pe.idStr.length; Ne++) {
          const Me = Pe.idStr[Ne];
          null === Me || Se(Pe.kinds[Ne]) || ee(Me)
        }
      }
      getEntityInfo(ee) {
        return this.deps.entityInfo.get(ee)
      }
      isEntityInteractable(ee) {
        const Pe = Fq(ee);
        return Pe !== he.$c && 1 === this.api.queries.entityInteractable(Pe)
      }
      isLocalPlayer(ee) {
        return this.isLocal(ee)
      }
      getLineOwner(ee) {
        var Pe;
        const Ne = null === (Pe = this.deps.entityInfo.get(ee)) || void 0 === Pe ? void 0 : Pe.meshOpts;
        if (!Ne) return null;
        try {
          const {
            lineToEId: ee
          } = JSON.parse(Ne);
          return null !== ee && void 0 !== ee ? ee : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ee = this.api.apiView;
        return Lq[0] = he.u.eye(ee, 0, 0), Lq[1] = he.u.eye(ee, 0, 1), Lq[2] = he.u.eye(ee, 0, 2), Lq
      }
      getCameraFar() {
        return he.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ee) {
        null !== ee && (this.farSet = !0), this.pendingFar = ee, this.flushOwed()
      }
      turnCamera(ee, Pe) {
        this.writeTurn({
          direction: [ee[0], ee[1], ee[2]],
          ms: Pe
        })
      }
      writeTurn(ee) {
        const Pe = this.deps.cmd();
        this.pendingTurn = Pe && !(0, he.ne)(Pe, 0, ee.direction, ee.ms) ? ee : void 0
      }
      clearPickupDelay(ee) {
        const Pe = this.deps.cmd(),
          Ne = Fq(ee);
        Pe && Ne !== he.$c && (0, he.pe)(Pe, 0, Ne)
      }
      sendChat(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = this.deps.sendCmd();
        return null !== Ne && tq(Ne, 0, lq.e.Chat, (0, FN.e)((0, lq.o)({
          Rt: ee,
          Lt: Pe
        })))
      }
      sendMessageToServer(ee, Pe) {
        this.gameMessages.push(ee, Pe)
      }
      predictedCells(ee, Pe, Ne, Me) {
        const qe = this.chunks,
          ye = [],
          Ye = (ee, Pe, Ne, Me, qe) => {
            ye.push(ee, Pe, Ne, Me, this.tables.blockRootId(qe) === this.tables.blockRootId(Me) ? 0 : 1)
          },
          te = qe.xt(ee, Pe, Ne),
          le = Vq(te);
        if (le) {
          const [Me, ye, se] = [ee - le.x, Pe - le.y, Ne - le.z], Qe = dq[qe.xt(Me, ye, se)], xe = null === Qe || void 0 === Qe ? void 0 : Qe.positions.some((ee => ee.id === te && ee.x === le.x && ee.y === le.y && ee.z === le.z));
          for (const ee of (xe && Qe ? Qe : le.main).positions) qe.xt(Me + ee.x, ye + ee.y, se + ee.z) === ee.id && Ye(Me + ee.x, ye + ee.y, se + ee.z, 0, ee.id)
        }
        const se = Vq(Me);
        if (se)
          for (const xe of se.main.positions) {
            const [Me, ye, te] = [ee + xe.x - se.x, Pe + xe.y - se.y, Ne + xe.z - se.z];
            Ye(Me, ye, te, xe.id, qe.xt(Me, ye, te))
          } else Ye(ee, Pe, Ne, Me, te);
        const Qe = this.tables;
        if ((0 !== Qe.attachedTopOf(te) || 0 !== Qe.attachedTopOf(Me)) && qe.isLoaded(ee, Pe + 1, Ne)) {
          let le = qe.xt(ee, Pe + 1, Ne);
          for (let Me = 0; Me < ye.length; Me += 5) ye[Me] === ee && ye[Me + 1] === Pe + 1 && ye[Me + 2] === Ne && (le = ye[Me + 3]);
          const se = this.attachedTopWrite(te, Me, le);
          void 0 !== se && Ye(ee, Pe + 1, Ne, se, le)
        }
        return ye
      }
      attachedTopWrite(ee, Pe, Ne) {
        const Me = this.tables,
          qe = Me.attachedTopOf(ee),
          ye = Me.attachedTopOf(Pe),
          Ye = 0 !== qe && 0 !== Ne && Me.blockRootId(Ne) === Me.blockRootId(qe);
        return 0 !== qe && 0 !== ye && Me.blockRootId(ee) === Me.blockRootId(Pe) ? Ye && Ne !== ye ? ye : void 0 : 0 === ye || !Ye && 0 !== Ne ? Ye ? 0 : void 0 : ye
      }
    }
    const jq = he.rc + he.sc * he.Bc.BYTES,
      Kq = 2147483647,
      zq = new TextDecoder,
      Wq = new TextEncoder,
      kq = Object.freeze({
        ux: 0,
        el: null,
        amountAddedToSlot: 0
      }),
      Dq = new Proxy({}, {
        get: () => () => he.gd
      });

    function Jq(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 65535
    }

    function vq(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }
    class pq {
      constructor(ee) {
        this.deps = ee, this.jP = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(he.sc), this.ids = new Uint16Array(he.sc), this.amounts = new Uint16Array(he.sc), this.attrRead = new Float64Array(he.sc).fill(-1), this.stale = new Uint16Array(he.sc), this.staleVersion = new Uint32Array(he.sc), this.instances = new Uint32Array(he.sc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ee) {
        var Pe;
        return Number.isInteger(ee) && ee >= 0 && ee < this.len && 0 !== this.ids[ee] && null !== (Pe = this.facades[ee]) && void 0 !== Pe ? Pe : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ee = [];
        for (let Pe = 0; Pe < Math.min(he.qd, this.len); Pe++) ee.push(this.slot(Pe));
        return ee
      }
      freeSlots() {
        let ee = 0;
        for (let Pe = 0; Pe < Math.min(he.qd - he.g, this.len); Pe++) 0 === this.ids[Pe] && ee++;
        return ee
      }
      amountOf(ee) {
        let Pe = 0;
        for (let Me = 0; Me < Math.min(he.qd, this.len); Me++) {
          const qe = this.slot(Me);
          var Ne;
          if ((null === qe || void 0 === qe ? void 0 : qe.name) === ee) Pe += null !== (Ne = qe.amount) && void 0 !== Ne ? Ne : 1
        }
        return Pe
      }
      instance(ee) {
        var Pe;
        return null !== (Pe = this.instances[ee]) && void 0 !== Pe ? Pe : 0
      }
      watch(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      touch() {
        this.version++
      }
      flush(ee) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Ne of [...this.listeners]) try {
            Ne()
          } catch (Pe) {
            ee(Pe)
          }
        }
      }
      chestOpened(ee, Pe, Ne) {
        this.jP[0] = ee, this.jP[1] = Pe, this.jP[2] = Ne, this.version++
      }
      refresh() {
        const ee = this.deps.api.apiView,
          Pe = he.u.inventoryViewPtr(ee, 0),
          Ne = he.u.inventoryVersion(ee, 0),
          Me = he.u.selectedSlot(ee, 0);
        Me !== this.selected && (this.selected = Me, this.version++);
        const qe = he.u.slotIcon(ee, 0);
        if (qe !== this.slotIconId && (this.slotIconId = qe, this.iconChanged = !0), Pe === this.viewPtr && Ne === this.viewVersion) return;
        this.viewPtr = Pe, this.viewVersion = Ne;
        const ye = this.deps.api.memoryData(Pe, jq, 4, "the inventory view"),
          Ye = ye ? Math.min(ye.getUint32(0, !0), he.sc) : 0;
        Ye !== this.len && (this.len = Ye, this.version++);
        let te = 0;
        for (let le = 0; le < he.sc; le++) {
          const ee = he.rc + le * he.Bc.BYTES,
            Pe = null !== ye && le < Ye ? he.Bc.item(ye, ee) : 0;
          if (0 === Pe || null === ye) {
            0 !== this.ids[le] && (this.ids[le] = 0, this.attrRead[le] = -1, this.instances[le]++, this.version++);
            continue
          }
          const Ne = he.Bc.amount(ye, ee),
            Me = he.Bc.attrVersion(ye, ee);
          Pe === this.ids[le] && Ne === this.amounts[le] || this.fill(le, Pe, Ne), Me !== this.attrRead[le] && (this.stale[te] = le, this.staleVersion[te] = Me, te++)
        }
        te > 0 && this.fetchAttributes(te)
      }
      fill(ee, Pe, Ne) {
        const {
          tables: Me
        } = this.deps, qe = Pe !== this.ids[ee];
        let ye = this.facades[ee];
        ye || (ye = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ee] = ye), qe && (ye.name = Me.nameOfId(Pe), ye.typeObj = Me.itemType(Pe), ye.attributes = {
          customAttributes: {}
        }, this.attrRead[ee] = -1, this.instances[ee]++), ye.amount = 0 === Ne ? null : Ne, this.ids[ee] = Pe, this.amounts[ee] = Ne, this.version++
      }
      fetchAttributes(ee) {
        const {
          api: Pe,
          onError: Ne
        } = this.deps, Me = Pe.memoryView(Uint16Array, Pe.scratch(), ee, "item_attributes_batch's slots");
        if (!Me) return void this.markRead(ee);
        Me.set(this.stale.subarray(0, ee));
        const qe = Pe.queries.itemAttributesBatch(ee),
          ye = 4294967295 === qe ? null : Pe.memoryData(Pe.scratch(), qe, 4, "item_attributes_batch's answer");
        if (!ye) return void this.markRead(ee);
        const Ye = new Uint8Array(ye.buffer, ye.byteOffset, qe);
        for (let le = 0; le + 8 <= qe;) {
          const ee = ye.getUint16(le, !0),
            Pe = ye.getUint32(le + 4, !0),
            Me = Ye.subarray(le + 8, le + 8 + Pe);
          le += 8 + (0, Le.Ge)(Pe);
          const qe = this.facades[ee];
          if (qe && 0 !== this.ids[ee] && 0 !== Pe) {
            try {
              qe.attributes = JSON.parse(zq.decode(Me))
            } catch (te) {
              Ne(te)
            }
            this.version++
          }
        }
        this.markRead(ee)
      }
      markRead(ee) {
        for (let Pe = 0; Pe < ee; Pe++) this.attrRead[this.stale[Pe]] = this.staleVersion[Pe]
      }
      swap(ee, Pe) {
        return Jq(ee) && Jq(Pe) && this.settle(this.queries().invSwap(ee, Pe))
      }
      move(ee, Pe, Ne) {
        return Jq(ee) && Jq(Pe) && vq(Ne) && this.settle(this.queries().invMove(ee, Pe, Ne))
      }
      quickMove(ee, Pe, Ne, Me) {
        var qe, ye;
        if (!Jq(ee) || !Jq(Pe) || !Jq(Ne) || null !== Me && !vq(Me)) return null;
        const Ye = this.queries().invQuickMove(ee, Pe, Ne, null === Me ? -1 : Math.min(Me, Kq)),
          te = Ye === he.gd ? he.Nb : null !== (qe = null === (ye = this.extras()) || void 0 === ye ? void 0 : ye[1]) && void 0 !== qe ? qe : he.Nb;
        return this.settle(Ye), te === he.Nb ? null : te
      }
      remove(ee, Pe, Ne) {
        return Jq(ee) && vq(Pe) && this.settle(this.queries().invRemove(ee, Pe, Ne ? 1 : 0))
      }
      selectSlot(ee) {
        return Jq(ee) && this.settle(this.queries().selectSlot(ee))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ee, Pe, Ne) {
        if (!Jq(ee) || !Number.isInteger(Pe)) return !1;
        const [Me, qe, ye] = Ne;
        return this.settle(this.queries().invEnchant(ee, Pe, Math.floor(Me), Math.floor(qe), Math.floor(ye)))
      }
      craft(ee, Pe, Ne) {
        let Me;
        try {
          Me = this.deps.tables.getItemId(ee)
        } catch {
          return kq
        }
        if (!Jq(Pe) || null !== Ne && (Number.isNaN(Ne) || Ne < 0)) return kq;
        const qe = null === Ne || Ne > Kq ? -1 : Math.floor(Ne),
          ye = this.queries().craft(Me, Pe, qe);
        let Ye = kq;
        const te = ye === he.gd ? null : this.extras();
        if (te) {
          const [ee, Pe, Ne] = te;
          Ye = {
            ux: ee,
            el: Pe === he.Nb ? null : Pe,
            amountAddedToSlot: Ne
          }
        }
        return this.settle(ye), Ye
      }
      salvage(ee, Pe, Ne) {
        let Me;
        try {
          Me = this.deps.tables.getItemId(Pe)
        } catch {
          return !1
        }
        return Jq(ee) && Number.isInteger(Ne) && this.settle(this.queries().salvage(ee, Me, Math.max(Math.min(Ne, Kq), -Kq)))
      }
      craftingView(ee, Pe, Ne) {
        var Me;
        if (this.stopped) return null;
        const {
          api: qe,
          onError: ye
        } = this.deps, Ye = ee ? Wq.encode(ee) : null;
        if (null !== Ye) {
          if (Ye.length > 1024) return ye(new Error(`The crafting station ${ee}'s name is over 1024 bytes`)), null;
          const Pe = qe.memoryView(Uint8Array, qe.scratch(), Ye.length, "crafting_view's station");
          if (!Pe) return null;
          Pe.set(Ye)
        }
        const te = Jq(Pe) && Jq(Ne),
          le = qe.queries.craftingView(null !== (Me = null === Ye || void 0 === Ye ? void 0 : Ye.length) && void 0 !== Me ? Me : 0, te ? Pe : 0, te ? Ne : 0);
        return le < he.lb.BYTES ? (qe.reportCorruption(`crafting_view's answer of ${le} bytes`), null) : qe.memoryData(qe.scratch(), le, 1, "crafting_view's answer")
      }
      queries() {
        var ee, Pe;
        return !1 === (null === (ee = (Pe = this.deps).beforeOp) || void 0 === ee ? void 0 : ee.call(Pe)) ? (this.stopped = !0, Dq) : this.deps.api.queries
      }
      extras() {
        const {
          api: ee
        } = this.deps;
        return ee.memoryView(Uint32Array, ee.scratch(), 3, "a sync query's extra words")
      }
      settle(ee) {
        if (ee === he.ed)(0, Yq.c)();
        else if (ee !== he.gd) {
          const Pe = this.deps.cmd();
          Pe && function(ee, Pe, Ne) {
            return (0, Yq.c)(), (0, he.qg)(ee, Pe, Ne)
          }(Pe, 0, ee) || this.deps.onError(new Error(`Sync op ${ee}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ee !== he.gd
      }
    }
    const Aq = 1 / .6,
      nq = [0, 1, 0],
      Uq = [0, 0, 0],
      wq = new Uint8Array(0),
      Eq = 1.2 * DN.d.ZL,
      Tq = new TextEncoder,
      oq = [0, 0, 0],
      gq = [0, 0, 0],
      Gq = new Map;

    function rq(ee) {
      let Pe = Gq.get(ee);
      return Pe || (Gq.size >= 64 && Gq.clear(), Pe = Tq.encode(`{"emitRate":${ee}}`), Gq.set(ee, Pe)), Pe
    }

    function Bq(ee) {
      return Number.isFinite(ee) && ee > 0 ? ee : 0
    }

    function Cq(ee, Pe) {
      for (let Ne = 0; Ne < 3; Ne++) {
        const Me = Math.abs(Pe[Ne]);
        oq[Ne] = ee[Ne] - Me, gq[Ne] = 2 * Me
      }
      return Number.isFinite(oq[0] + oq[1] + oq[2] + gq[0] + gq[1] + gq[2])
    }

    function fq(ee, Pe) {
      return "pos1" === ee || "pos2" === ee ? void 0 : Pe
    }

    function Iq(ee, Pe, Ne) {
      return ee.length > he.Dd.MaxOpts ? (Ne(new Error(`${Pe}'s particle opts are over ${he.Dd.MaxOpts} bytes of JSON`)), null) : ee
    }
    const iq = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Oq {
      constructor(ee) {
        this.deps = ee, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ee, Pe) {
        var Ne;
        const Me = this.sink(),
          qe = null !== (Ne = Pe.half) && void 0 !== Ne ? Ne : Uq;
        if (!Me || this.live >= he.Dd.MaxLiveKeys || this.nextKey > he.Dd.MaxKey || !Cq(Pe.pos, qe)) return iq;
        const ye = this.nextKey,
          Ye = Iq(function(ee) {
            var Pe, Ne, Me;
            const qe = JSON.stringify({
              texture: "string" === typeof ee.texture ? ee.texture : "smokePuff",
              capacity: ee.capacity,
              minLifeTime: ee.minLifeTime,
              maxLifeTime: ee.maxLifeTime,
              minSize: ee.minSize,
              maxSize: ee.maxSize,
              minEmitPower: ee.minEmitPower,
              maxEmitPower: ee.maxEmitPower,
              emitRate: Bq(ee.emitRate),
              gravity: null !== (Pe = ee.gravity) && void 0 !== Pe ? Pe : Uq,
              dir1: null !== (Ne = ee.dir1) && void 0 !== Ne ? Ne : nq,
              dir2: null !== (Me = ee.dir2) && void 0 !== Me ? Me : nq,
              colorGradients: ee.colorGradients,
              blendMode: ee.blendMode
            });
            return Tq.encode(qe)
          }(ee), "createParticles", this.deps.onError),
          te = ee.isLocal ? he.Dd.Local : 0;
        return Ye && (0, he.lf)(Me, 0, ye, 0, he.Dd.PresetNone, te, oq, gq, Ye) ? (this.nextKey++, this.live++, this.started = !0, new cq(this, this.session, ye, ee, qe)) : iq
      }
      playEffect(ee) {
        const Pe = this.sink(),
          {
            pos1: Ne,
            pos2: Me
          } = ee;
        if (!Pe || !Ne || !Me) return;
        for (let ye = 0; ye < 3; ye++) oq[ye] = Math.min(Ne[ye], Me[ye]), gq[ye] = Math.abs(Me[ye] - Ne[ye]);
        if (!Number.isFinite(oq[0] + oq[1] + oq[2] + gq[0] + gq[1] + gq[2])) return;
        const qe = Iq(Tq.encode(JSON.stringify(ee, fq)), "playParticleEffect", this.deps.onError);
        qe && (0, he.ff)(Pe, 0, 0, he.Dd.PresetNone, he.Dd.HasBox, 0, oq, gq, qe)
      }
      burstPreset(ee, Pe, Ne) {
        const Me = this.sink(),
          qe = Math.min(Math.floor(Ne), he.Dd.MaxBurst);
        if (!Me || !Object.hasOwn(he.ic, ee) || !(qe > 0)) return;
        const ye = Eq;
        for (let Ye = 0; Ye < 3; Ye++) oq[Ye] = Pe[Ye] - ye / 2, gq[Ye] = ye;
        Number.isFinite(oq[0] + oq[1] + oq[2]) && (0, he.ff)(Me, 0, 0, he.ic[ee], he.Dd.HasBox, qe, oq, gq, wq)
      }
      sessionEnded() {
        this.session++;
        const ee = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ee || (0, he.nf)(ee, 0)
      }
      isSession(ee) {
        return ee === this.session
      }
      sinkFor(ee) {
        return this.isSession(ee) ? this.deps.cmd() : null
      }
      stop(ee, Pe) {
        const Ne = this.sinkFor(ee);
        Ne && (0, he.pf)(Ne, 0, Pe) && this.live--
      }
    }
    class cq {
      constructor(ee, Pe, Ne, Me, qe) {
        this.owner = ee, this.session = Pe, this.key = Ne, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(qe[0]), Math.abs(qe[1]), Math.abs(qe[2])], this.rate = Bq(Me.emitRate), this.emitted = this.rate > 0;
        const ye = Me.maxLifeTime * Aq * 1e3 + 250;
        this.stopDelayMs = ye >= 0 ? Math.min(ye, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ee, Pe) {
        const Ne = this.sink();
        if (Ne) {
          if (Pe)
            for (let ee = 0; ee < 3; ee++) this.half[ee] = Math.abs(Pe[ee]);
          Cq(ee, this.half) && (0, he.sf)(Ne, 0, this.key, he.Dd.HasBox, oq, gq, wq)
        }
      }
      setEmitRate(ee) {
        const Pe = this.sink(),
          Ne = Bq(ee);
        Pe && Ne !== this.rate && (0, he.sf)(Pe, 0, this.key, 0, Uq, Uq, rq(Ne)) && (this.rate = Ne, this.emitted ||= Ne > 0)
      }
      emit(ee) {
        const Pe = this.sink(),
          Ne = Math.min(Math.floor(ee), he.Dd.MaxBurst);
        Pe && Ne > 0 && (0, he.ff)(Pe, 0, this.key, he.Dd.PresetNone, 0, Ne, Uq, Uq, wq) && (this.emitted = !0)
      }
      emitPoints(ee, Pe, Ne) {
        const Me = this.sink(),
          qe = Math.min(Math.floor(Ne), he.Dd.MaxPoints, Math.floor(Pe.length / 4));
        if (!Me || !(qe > 0) || !Number.isFinite(ee[0] + ee[1] + ee[2])) return;
        const ye = new Uint8Array(Pe.buffer, Pe.byteOffset, qe * he.Dd.PointBytes);
        (0, he.if)(Me, 0, this.key, qe, ee, ye) && (this.emitted = !0)
      }
      setDirections(ee, Pe) {
        const Ne = this.sink();
        if (!Ne || !Number.isFinite(ee[0] + ee[1] + ee[2] + Pe[0] + Pe[1] + Pe[2])) return;
        const Me = Tq.encode(JSON.stringify({
          dir1: [ee[0], ee[1], ee[2]],
          dir2: [Pe[0], Pe[1], Pe[2]]
        }));
        (0, he.sf)(Ne, 0, this.key, 0, Uq, Uq, Me)
      }
      stop() {
        const ee = this.sink();
        this.stopped = !0, ee && (this.emitted ? (this.rate > 0 && (0, he.sf)(ee, 0, this.key, 0, Uq, Uq, rq(0)), setTimeout((() => {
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
    const aq = bM.q,
      bq = new TextDecoder;

    function ey(ee, Pe) {
      const {
        serverIds: Ne,
        kinds: Me
      } = ee;
      let qe = 0;
      for (let ye = 0; ye < Ne.length; ye++) {
        const ee = Ne[ye];
        if (ee !== he.$c && !Se(Me[ye])) {
          if (qe === Pe.length) {
            const ee = new Int32Array(Math.max(64, 2 * qe));
            ee.set(Pe), Pe = ee
          }
          Pe[qe++] = ee
        }
      }
      return {
        ids: Pe,
        count: qe
      }
    }

    function Py(ee, Pe) {
      return ee.length >= Pe ? ee : new Int32Array(Math.max(Pe, 2 * ee.length))
    }

    function Ny(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < Ne; qe += 4096) {
        const ye = Math.min(4096, Ne - qe),
          Ye = ee.memoryView(Int32Array, ee.scratch(), ye, "entity_info_batch's ids");
        if (!Ye) return !1;
        Ye.set(Pe.subarray(qe, qe + ye));
        const te = ee.queries.entityInfoBatch(ye),
          le = 4294967295 === te ? null : ee.memoryData(ee.scratch(), te, 4, "entity_info_batch's records");
        if (!le) return !1;
        for (let ee = 0; ee + he.Wb.BYTES <= te;) {
          const Pe = he.Wb.len(le, ee);
          Me(he.Wb.serverId(le, ee), My(le, ee, Pe)), ee += he.Wb.BYTES + (0, Le.Ge)(Pe)
        }
      }
      return !0
    }

    function My(ee, Pe, Ne) {
      var Me, qe, ye;
      const Ye = he.Wb.kind(ee, Pe),
        te = 0 === Ye ? null : Ze(Ye);
      if (null === te) return null;
      const le = he.Wb.variation(ee, Pe),
        se = he.Wb.pose(ee, Pe),
        Qe = he.Wb.meta(ee, Pe),
        xe = he.Wb.mesh(ee, Pe),
        Re = 0 !== (he.Wb.flags(ee, Pe) & he.Tb.HasOpts),
        Le = aq[te];
      return Object.freeze({
        type: te,
        variation: le === he.dd ? void 0 : null !== (Me = null !== (qe = null === Le || void 0 === Le ? void 0 : Le[le]) && void 0 !== qe ? qe : null === Le || void 0 === Le ? void 0 : Le[0]) && void 0 !== Me ? Me : "default",
        pose: se === he.oc ? void 0 : null !== (ye = he.Jb[se]) && void 0 !== ye ? ye : he.Jb[0],
        metaInfo: Qe === he.oc ? void 0 : he.Tc[Qe],
        meshKind: xe === he.oc ? void 0 : he.Rc[xe],
        meshOpts: Re ? bq.decode(new Uint8Array(ee.buffer, ee.byteOffset + Pe + he.Wb.BYTES, Ne)) : void 0
      })
    }
    const qy = 1,
      yy = 2;
    class Yy {
      constructor(ee) {
        this.deps = ee, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ee, Pe) {
        this.wanted = Pe ? this.wanted | ee : this.wanted & ~ee;
        const Ne = 0 !== this.wanted;
        if (Ne === this.held) return;
        const Me = this.deps.cmd();
        null !== Me ? (0, he.tg)(Me, 0, Ne ? 1 : 0) ? (this.held = Ne, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class ty {
      constructor(ee) {
        this.deps = ee, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ee) {
        var Pe;
        return this.complete || this.fill(), null !== (Pe = this.entries.get("string" === typeof ee ? ee : String(ee))) && void 0 !== Pe ? Pe : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ee) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ee = new Int32Array(2 * this.pending.length);
            ee.set(this.pending), this.pending = ee
          }
          this.pending[this.pendingCount++] = ee
        }
      }
      removed(ee) {
        this.entries.size > 0 && this.entries.delete(String(ee))
      }
      refresh() {
        const ee = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ee > 0 && this.complete) {
          const {
            api: Pe
          } = this.deps;
          let Ne = 0;
          const Me = this.ids = Py(this.ids, ee);
          for (let qe = 0; qe < ee; qe++) {
            const ee = this.pending[qe],
              ye = Pe.indexById.get(ee);
            void 0 === ye || Se(Pe.kinds[ye]) ? this.entries.delete(String(ee)) : Me[Ne++] = ee
          }
          Ne > 0 && !this.batch(Me, Ne) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(qy, !1)
      }
      fill() {
        const {
          api: ee
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ee
          } = this.deps, Pe = ee.on;
          ee.want(qy, !0), !Pe && ee.on && (this.refill = this.midFrame)
        }
        const {
          ids: Pe,
          count: Ne
        } = ey(ee, this.ids);
        this.ids = Pe, Ne > 0 && !this.batch(Pe, Ne) && (this.refill = !0)
      }
      batch(ee, Pe) {
        return Ny(this.deps.api, ee, Pe, ((ee, Pe) => {
          null === Pe ? this.entries.delete(String(ee)) : this.entries.set(String(ee), Pe)
        }))
      }
    }
    var ly = Ne(7850);

    function sy(ee) {
      if ("message" !== ee.type || ee.Rt !== ly.sc.NewClientOptions || ee.payloadKind !== Le.zc.Msgpack) return null;
      const Pe = (0, FN.b)(ee.payload);
      if (null === Pe || "object" !== typeof Pe || Array.isArray(Pe)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Pe
    }
    var Qy = Ne(792),
      xy = Ne(42028);

    function Ry(ee, Pe, Ne, qe, ye, Ye, le) {
      var se, Qe, xe;
      switch (ee) {
        case he.$d.ToggleMenu: {
          const ee = he.F[Pe];
          Me.h.toggleDialog("inventory", null !== ee && void 0 !== ee ? ee : null);
          break
        }
        case he.$d.EditBoard:
          te.l.Dx("EditBoard", {
            pos: 0 === Pe ? null : Ne
          });
          break;
        case he.$d.EditCodeBlock:
        case he.$d.ViewCodeBlock:
          te.l.Dx("EditCodeBlock", {
            pos: Ne,
            canChangePos: ee === he.$d.EditCodeBlock,
            source: "code_block"
          });
          break;
        case he.$d.EditCustomLobbyBlock:
          te.l.Dx("EditCustomLobbyBlock", {
            pos: Ne
          });
          break;
        case he.$d.OpenIronChest:
          te.l.Dx("OpenIronChest", {
            pos: Ne
          });
          break;
        case he.$d.EditNameTag:
          te.l.Dx("EditNameTag", null !== (se = null === (Qe = ye.held()) || void 0 === Qe || null === (xe = Qe.attributes.customAttributes) || void 0 === xe ? void 0 : xe.text) && void 0 !== se ? se : "");
          break;
        case he.$d.EditBook: {
          var Re, Le, ue;
          const ee = null === (Re = ye.held()) || void 0 === Re ? void 0 : Re.attributes;
          te.l.Dx("EditBook", {
            pages: (0, Qy.L)(null === ee || void 0 === ee || null === (Le = ee.customAttributes) || void 0 === Le ? void 0 : Le.pages),
            title: null !== (ue = null === ee || void 0 === ee ? void 0 : ee.customDisplayName) && void 0 !== ue ? ue : "Title",
            isPublished: !(null === ee || void 0 === ee || !ee.customDescription)
          });
          break
        }
        case he.$d.CantChangeBlock:
          ! function(ee, Pe) {
            const Ne = Pe.getClientOption("cantChangeError"),
              Me = Pe.getClientOption(ee ? "cantBuildError" : "cantBreakError"),
              qe = ee ? Ne : Me;
            (Pe.getClientOption("canChange") || qe || "You cannot modify this block" !== Ne) && te.l.Dx("showBottomMessage", {
              message: Me || Ne,
              type: "Error"
            })
          }(1 === Pe, Ye);
          break;
        case he.$d.MiddleBarStart:
          te.l.Dx("middleScreenBarInitiate", {
            duration: qe,
            lP: 1 === Ne[0],
            horizBarRemOffset: Pe
          });
          break;
        case he.$d.MiddleBarStop:
          te.l.Dx("middleScreenBarRemove");
          break;
        case he.$d.Hitmarker:
          te.l.Dx("localGunHitmarker", {
            QP: 1 === Pe
          });
          break;
        case he.$d.ShotsLeft:
          te.l.Dx("localPlayerNewShotsLeft", qe);
          break;
        case he.$d.AimingOverlay:
          te.l.Dx("aimingOverlay", 3 === (3 & Pe) ? "sniper" : "none");
          break;
        case he.$d.BottomMessage:
          te.l.Dx("showBottomMessage", JSON.parse(le()));
          break;
        case he.$d.Crosshair:
          ye.inaccuracy = (0, SN.e)(qe), (0, xy.d)().crosshairAccuracy(ye.inaccuracy);
          break;
        case he.$d.ChargeStage:
          break;
        case he.$d.EmoteWheelClose:
          te.l.Dx("requestEmoteWheelClose");
          break;
        case he.$d.BlockMined:
          te.l.Dx("localBlockMined");
          break;
        default:
          throw new me.b(`UiEvent of no kind: what ${ee}`)
      }
    }
    var Ly = Ne(45217),
      my = Ne(38896),
      hy = Ne(2684),
      uy = Ne(42115),
      Hy = Ne(38923),
      Xy = Ne(7832);
    const dy = 10,
      Vy = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Fy = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Sy = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Zy(ee, Pe) {
      let Ne, Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ye = () => (Ne = (0, hy.l)(Ne, Pe()), Ne);
      return {
        current: ye,
        watch(Pe) {
          const Ne = () => {
              Pe(ye())
            },
            Ye = [ee.watch(Ne)];
          return null !== Me && Ye.push((0, hy.o)((ee => {
            ee.some(Me) && Ne()
          }))), null !== qe && Ye.push(qe(Ne)), () => {
            for (const ee of Ye) ee()
          }
        }
      }
    }

    function jy(ee) {
      return ee && {
        name: ee.name,
        amount: ee.amount,
        attributes: ee.attributes
      }
    }
    const Ky = new WeakMap;

    function zy(ee) {
      let Pe = Ky.get(ee);
      return void 0 === Pe && (Pe = (0, Hy.creativeItemIds)().map((Pe => ({
        name: ee.nameOfId(Pe),
        amount: ee.isStackableId(Pe) ? 1 : null,
        attributes: (0, Ly.c)("Gun" === (0, Hy.itemTypeOf)(Pe) ? {
          type: "Gun",
          clipSize: (0, Hy.clipSizeOf)(Pe)
        } : void 0)
      }))), Ky.set(ee, Pe)), Pe
    }

    function Wy(ee, Pe, Ne, Me) {
      const qe = Pe => (ee.flush(Me), Pe),
        ye = Ne => {
          var Me, qe, ye, Ye, te, le, se;
          const Qe = ee.slot(Ne);
          if (!Qe) return null;
          const {
            rootName: xe,
            metaStr: Re
          } = Pe.getMetaInfo(Qe.name);
          return {
            name: Qe.name,
            amount: Qe.amount,
            attributes: Qe.attributes,
            instance: ee.instance(Ne),
            displayName: null !== (Me = Qe.attributes.customDisplayName) && void 0 !== Me ? Me : Pe.getDisplayName(xe),
            requiresAmmo: "RequiresAmmo" === Re,
            clipSize: null !== (qe = null !== (ye = null === (Ye = Qe.attributes.customAttributes) || void 0 === Ye || null === (te = Ye.gunStats) || void 0 === te ? void 0 : te.clipSize) && void 0 !== ye ? ye : null === (le = Pe.getGunStats(xe)) || void 0 === le ? void 0 : le.clipSize) && void 0 !== qe ? qe : null === (se = Qe.typeObj) || void 0 === se ? void 0 : se.clipSize
          }
        },
        Ye = function(ee, Pe) {
          let Ne = null,
            Me = {
              focus: null,
              recipes: [],
              detail: null
            },
            qe = -1,
            ye = !1;
          const Ye = new Set;
          return {
            read() {
              var Ye, te, le;
              if (null === Ne) return null !== Me.focus && (Me = {
                ...Me,
                focus: null
              }), Me;
              const se = qe === ee.changes;
              if (Me.focus === Ne && se) return Me;
              const Qe = se && ye && (null === (Ye = Me.focus) || void 0 === Ye ? void 0 : Ye.station) === Ne.station ? Me.recipes : null;
              if (qe = ee.changes, 0 === ee.length) return Me = {
                focus: Ne,
                recipes: [],
                detail: null
              }, Me;
              let xe = 0;
              if (null !== Ne.recipe) try {
                xe = Pe.getItemId(Ne.recipe.name)
              } catch {}
              const Re = ee.craftingView(Ne.station, xe, null !== (te = null === (le = Ne.recipe) || void 0 === le ? void 0 : le.hx) && void 0 !== te ? te : 0);
              return ye = null !== Re, Me = null === Re ? {
                focus: Ne,
                recipes: [],
                detail: null
              } : function(ee, Pe, Ne, Me) {
                const qe = null === Me ? function(ee, Pe) {
                    let Ne = he.lb.BYTES;
                    const Me = [];
                    for (let qe = he.lb.recipes(ee, 0); qe > 0; qe--) {
                      const qe = he.fb.flags(ee, Ne),
                        ye = {
                          name: Pe.nameOfId(he.fb.item(ee, Ne)),
                          hx: he.fb.recipe(ee, Ne),
                          requires: [],
                          produces: he.fb.produces(ee, Ne),
                          haveIngredients: 0 !== (qe & he.db.HaveIngredients),
                          listed: 0 !== (qe & he.db.Listed)
                        };
                      Ne = py(ee, Ne, ((Ne, Me, qe) => {
                        ye.requires.push({
                          items: Jy(ee, Me, Ne, Pe),
                          amt: qe
                        })
                      })), Me.push(ye)
                    }
                    return {
                      recipes: Me,
                      at: Ne
                    }
                  }(ee, Pe) : {
                    recipes: Me,
                    at: vy(ee)
                  },
                  {
                    recipes: ye
                  } = qe;
                let {
                  at: Ye
                } = qe;
                const te = he.lb.flags(ee, 0);
                if (null === Ne.recipe || 0 === (te & he.ib.Detail)) return {
                  focus: Ne,
                  recipes: ye,
                  detail: null
                };
                const le = {},
                  se = {};
                for (let Re = he.lb.ingredients(ee, 0); Re > 0; Re--) {
                  const Ne = he.$.item(ee, Ye),
                    Me = he.$.from(ee, Ye),
                    qe = he.$.amount(ee, Ye);
                  Ye += he.$.BYTES;
                  const ye = Me === he.D ? null : Jy(ee, Ye, Me, Pe);
                  if (null !== ye && (Ye += 2 * Me), 0 === Ne) continue;
                  const te = Pe.nameOfId(Ne);
                  le[te] = qe, null !== ye && (se[te] = ye)
                }
                const {
                  name: Qe,
                  hx: xe
                } = Ne.recipe;
                return {
                  focus: Ne,
                  recipes: ye,
                  detail: {
                    name: Qe,
                    hx: xe,
                    craftAllTimes: he.lb.craftAllTimes(ee, 0),
                    roomForOne: 0 !== (te & he.ib.RoomForOne),
                    resultStackable: Boolean(Pe.getItemStat(Qe, "stackable")),
                    amounts: le,
                    ingredientsCraftedFrom: se
                  }
                }
              }(Re, Pe, Ne, Qe), Me
            },
            setFocus(ee) {
              Ne = ee;
              for (const Pe of [...Ye]) Pe()
            },
            watchFocus: ee => (Ye.add(ee), () => {
              Ye.delete(ee)
            })
          }
        }(ee, Pe);
      return {
        states: {
          inventory: Zy(ee, (() => {
            const Ne = ee.length;
            if (0 === Ne) return Vy;
            const Me = [];
            for (let Pe = 0; Pe < he.qd; Pe++) Me.push(jy(ee.slot(Pe)));
            const qe = ee.slotIcon,
              ye = Me[ee.selectedSlot];
            0 !== qe && ye && (Me[ee.selectedSlot] = {
              ...ye,
              icon: Pe.nameOfId(qe)
            });
            const Ye = !0 === Pe.getClientOption("creative");
            let te = [],
              le = null;
            if (Ne > he.qd) {
              for (let Pe = he.qd; Pe < Ne; Pe++) te.push(jy(ee.slot(Pe)));
              le = {
                type: null,
                pos: [...ee.jP],
                numSlots: Ne - he.qd,
                ironChest: null
              }
            } else Ye && (te = zy(Pe));
            return {
              player: Me,
              chestOrCreative: te,
              chest: le,
              creative: Ye,
              selectedSlot: ee.selectedSlot,
              freeSlots: ee.freeSlots()
            }
          }), (0, hy.g)("creative")),
          hotbar: Zy(ee, (() => {
            if (0 === ee.length) return Fy;
            const Pe = [];
            for (let ee = 0; ee < dy; ee++) Pe.push(ye(ee));
            return {
              items: Pe,
              ammo: ee.amountOf("Ammo"),
              selectedSlot: ee.selectedSlot
            }
          }), (0, hy.f)("DisplayName", "GunStats")),
          crafting: Zy(ee, Ye.read, null, Ye.watchFocus),
          heldItemAim: Zy(ee, (() => {
            var Me;
            if (!Ne()) return Sy;
            const qe = null === (Me = ee.held()) || void 0 === Me ? void 0 : Me.typeObj,
              ye = "Gun" === (null === qe || void 0 === qe ? void 0 : qe.type),
              Ye = void 0 !== qe && void 0 !== Pe.getItemStat(qe.name, "dashImpulse");
            return {
              gun: ye,
              aimable: ye || !0 === (null === qe || void 0 === qe ? void 0 : qe.showsAimingUi),
              chargeName: "Chargeable" === (null === qe || void 0 === qe ? void 0 : qe.type) ? qe.name : null,
              dashName: Ye ? qe.name : null
            }
          }), null, (ee => function(ee, Pe) {
            let Ne = ee();
            return (0, Xy.w)((() => {
              const Me = ee();
              Me !== Ne && (Ne = Me, Pe(Me))
            }))
          }(Ne, ee)))
        },
        events: {
          hotbarSlotRequested: (0, hy.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, hy.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, hy.d)("numkeyPressed"),
          inventoryDropRequested: (0, hy.d)("DropInvenItem"),
          chestToggled: (0, hy.d)("chestToggleFromServer"),
          chestRefreshed: (0, hy.d)("chestRefreshedFromServer", Dy),
          inventorySynced: (0, hy.d)("syncedInvenFromServer", Dy),
          enchantingTableOpened: (0, hy.d)("enchantingTable", (ee => {
            let {
              position: Ne,
              xt: Me
            } = ee;
            return {
              position: [...Ne],
              blockName: Pe.getMetaInfo(Me).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Pe) {
            ee.selectSlot(Pe), ee.flush(Me)
          },
          removeInventoryItem(Pe) {
            let {
              slot: Ne,
              amount: Me,
              drop: ye
            } = Pe;
            return qe(ee.remove(Ne, Me, ye))
          },
          swapInventorySlots(Pe) {
            let {
              a: Ne,
              b: Me
            } = Pe;
            return qe(ee.swap(Ne, Me))
          },
          moveInventoryItem(Pe) {
            let {
              from: Ne,
              to: Me,
              amount: ye
            } = Pe;
            return qe(ee.move(Ne, Me, ye))
          },
          quickMoveInventoryItem(Pe) {
            let {
              slot: Ne,
              start: Me,
              end: ye,
              amount: Ye
            } = Pe;
            return qe(ee.quickMove(Ne, Me, ye, Ye))
          },
          closeChest() {
            ee.closeChest(), ee.flush(Me), te.l.Dx("chestClosedByPlayer")
          },
          focusCrafting(ee) {
            Ye.setFocus(ee)
          },
          craftRecipe(Pe) {
            let {
              name: Ne,
              hx: Me,
              times: ye
            } = Pe;
            return qe(ee.craft(Ne, Me, ye))
          },
          salvageItem(Pe) {
            let {
              slot: Ne,
              name: Me,
              amount: ye
            } = Pe;
            return qe(ee.salvage(Ne, Me, ye))
          },
          enchantItem(Pe) {
            let {
              slot: Ne,
              level: Me,
              tablePos: qe
            } = Pe;
            ee.enchant(Ne, Me, qe)
          }
        },
        queries: {
          enchantingOffer(Ne) {
            let {
              slot: Me,
              blockName: qe
            } = Ne;
            return function(ee, Pe, Ne, Me) {
              const qe = ee.slot(Ne);
              if (!qe || !Pe.getClientOption("canCraft") || !(0, my.j)(Me) || (0, my.h)(qe.attributes)) return ky;
              const ye = (0, Hy.enchantmentPerksOf)(Pe.getItemId(qe.name));
              if (0 === ye.length) return ky;
              const Ye = [];
              for (let te = 0; te < uy.c; te++) {
                const {
                  commonProb: ee,
                  uncommonProb: Pe,
                  rareProb: Ne,
                  epicProb: qe,
                  legendaryProb: ye,
                  level: le
                } = (0, my.b)(Me, te);
                Ye.push({
                  level: le,
                  odds: [ee, Pe, Ne, qe, ye].map((ee => 100 * ee))
                })
              }
              return {
                perks: [...ye],
                options: Ye
              }
            }(ee, Pe, Me, qe)
          }
        }
      }
    }
    const ky = Object.freeze({
      perks: [],
      options: []
    });

    function Dy() {
      return null
    }

    function Jy(ee, Pe, Ne, Me) {
      const qe = [];
      for (let ye = 0; ye < Ne; ye++) {
        const Ne = ee.getUint16(Pe + 2 * ye, !0);
        0 !== Ne && qe.push(Me.nameOfId(Ne))
      }
      return qe
    }

    function vy(ee) {
      let Pe = he.lb.BYTES;
      for (let Ne = he.lb.recipes(ee, 0); Ne > 0; Ne--) Pe = py(ee, Pe);
      return Pe
    }

    function py(ee, Pe, Ne) {
      let Me = he.fb.requires(ee, Pe);
      for (Pe += he.fb.BYTES; Me > 0; Me--) {
        const Me = he.gb.items(ee, Pe);
        null === Ne || void 0 === Ne || Ne(Me, Pe + he.gb.BYTES, he.gb.amount(ee, Pe)), Pe += he.gb.BYTES + 2 * Me
      }
      return Pe
    }
    class Ay {
      constructor(ee) {
        this.api = ee, this.positions = new Map, this.targeted = {
          TE: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          pL: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ee) {
        let Pe = this.positions.get(ee);
        return Pe || (this.api.checkValid(ee) || this.api.isLocal(ee) ? (Pe = [NaN, NaN, NaN], this.api.readPosition(ee, Pe), this.positions.set(ee, Pe), Pe) : null)
      }
      XE() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Pe, Ne] of this.positions) this.api.readPosition(Pe, Ne) || this.api.checkValid(Pe) || this.api.isLocal(Pe) || this.positions.delete(Pe);
        const ee = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (he.u.playerFlags(ee, 0) & he.Hd.Breaking) && he.u.breakingProgress(ee, 0) >= 0, this.isBreaking)
          for (let Pe = 0; Pe < 3; Pe++) this.breaking[Pe] = he.u.breakingPos(ee, 0, Pe)
      }
      refreshTarget() {
        const ee = this.api.apiView,
          Pe = he.u.targetBlockId(ee, 0);
        if (this.hasTarget = Pe !== he.bd, this.hasTarget) {
          const Ne = this.targeted;
          Ne.TE = Pe;
          for (let Pe = 0; Pe < 3; Pe++) Ne.position[Pe] = he.u.targetBlock(ee, 0, Pe), Ne.normal[Pe] = he.u.targetNormal(ee, 0, Pe), Ne.pL[Pe] = he.u.targetAdjacent(ee, 0, Pe)
        }
      }
      despawned(ee) {
        const Pe = this.positions.get(ee);
        Pe && !this.api.isLocal(ee) && (Pe.fill(NaN), this.positions.delete(ee))
      }
    }
    var ny = Ne(43709),
      Uy = Ne(43694),
      wy = Ne(41647),
      Ey = Ne(38541);
    const Ty = 1,
      oy = 2;
    class gy {
      constructor() {
        this.game = new Ey.c, this.client = new Ey.c, this.held = 0, this.movesFly = null
      }
      setGame(ee) {
        if (null === ee || "object" !== typeof ee) return !1;
        const {
          key: Pe,
          value: Ne
        } = ee;
        return "string" === typeof Pe && (this.game.setBooleanType(Pe, Boolean(Ne)), !0)
      }
      setClient(ee, Pe) {
        this.client.setBooleanType(ee, Pe)
      }
      clearGame() {
        this.game = new Ey.c, this.movesFly = null
      }
      setMovesFly(ee) {
        this.movesFly = ee
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Ty : 0) | (this.client._getTotalBooleanVal() ? oy : 0)
      }
      write(ee) {
        const Pe = this.perms(),
          {
            movesFly: Ne
          } = this;
        if (Pe === this.held && null === Ne) return !0;
        let Me = he.Xb.Keep;
        return null !== Ne && (Me = Ne ? he.Xb.On : he.Xb.Off), !(!ee || !(0, he.ye)(ee, 0, Me, Pe, Ne ? 1 : 0)) && (this.held = Pe, this.movesFly = null, !0)
      }
    }
    var Gy = Ne(43930);
    class ry {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ee, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: le.e,
          get y() {
            return Pe()
          }
        }
      }
      get hasView() {
        const ee = this.api.apiView,
          Pe = he.u.viewProj;
        return 0 !== Pe(ee, 0, 3) || 0 !== Pe(ee, 0, 7) || 0 !== Pe(ee, 0, 11) || 0 !== Pe(ee, 0, 15)
      }
      get cameraPosition() {
        const ee = this.api.apiView,
          {
            eye: Pe
          } = this;
        for (let Ne = 0; Ne < 3; Ne++) Pe[Ne] = he.u.eye(ee, 0, Ne);
        return Pe
      }
      get cameraDirection() {
        const ee = this.api.apiView,
          Pe = he.u.viewProj,
          Ne = Pe(ee, 0, 3),
          Me = Pe(ee, 0, 7),
          qe = Pe(ee, 0, 11),
          ye = Math.hypot(Ne, Me, qe),
          {
            forward: Ye
          } = this;
        return ye > 0 && (Ye[0] = Ne / ye, Ye[1] = Me / ye, Ye[2] = qe / ye), Ye
      }
      get cameraHeading() {
        return he.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return he.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return he.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return he.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ee) {
        return this.screenPos(ee, !0)
      }
      screenPos(ee, Pe) {
        this.clip(ee, Pe);
        const {
          clipX: Ne,
          clipY: Me,
          clipW: qe
        } = this;
        if (qe > 0) {
          const ee = Ne / qe * 50,
            Pe = -Me / qe * 50;
          return Math.abs(ee) <= this.screenBandPct.x && Math.abs(Pe) <= this.screenBandPct.y ? {
            x: 50 + ee,
            y: 50 + Pe
          } : this.clampToBand(ee, Pe)
        }
        const ye = this.cameraPosition,
          Ye = Math.hypot(ee[0] - ye[0], ee[1] - ye[1], ee[2] - ye[2]),
          te = this.api.apiView,
          le = he.u.viewProj,
          se = Ye > 0 ? Ne / Ye : 0,
          Qe = Ye > 0 ? -Me / Ye : 0,
          xe = Math.hypot(le(te, 0, 1), le(te, 0, 5), le(te, 0, 9)),
          Re = se / Math.hypot(le(te, 0, 0), le(te, 0, 4), le(te, 0, 8)),
          Le = Qe / xe,
          me = !(Math.abs(Re) >= .001 || Math.abs(Le) >= .001);
        return this.clampToBand(se, me ? -(xe || 1) : Qe)
      }
      projectDirectionToScreenPos(ee) {
        if (!this.hasView) return;
        const Pe = this.cameraPosition,
          Ne = this.along;
        for (let Me = 0; Me < 3; Me++) Ne[Me] = Pe[Me] + 10 * ee[Me];
        return this.screenPos(Ne, !1)
      }
      projectWorldPosToViewport(ee) {
        this.clip(ee, !0);
        const {
          clipX: Pe,
          clipY: Ne,
          clipW: Me
        } = this;
        return Me > 0 ? {
          x: 50 + Pe / Me * 50,
          y: 50 - Ne / Me * 50
        } : null
      }
      clip(ee, Pe) {
        Pe && (0, Gy.e)();
        const Ne = this.api.apiView,
          Me = ee[0] - he.u.origin(Ne, 0, 0),
          qe = ee[1] - he.u.origin(Ne, 0, 1),
          ye = ee[2] - he.u.origin(Ne, 0, 2),
          Ye = he.u.viewProj;
        this.clipX = Ye(Ne, 0, 0) * Me + Ye(Ne, 0, 4) * qe + Ye(Ne, 0, 8) * ye + Ye(Ne, 0, 12), this.clipY = Ye(Ne, 0, 1) * Me + Ye(Ne, 0, 5) * qe + Ye(Ne, 0, 9) * ye + Ye(Ne, 0, 13), this.clipW = Ye(Ne, 0, 3) * Me + Ye(Ne, 0, 7) * qe + Ye(Ne, 0, 11) * ye + Ye(Ne, 0, 15)
      }
      clampToBand(ee, Pe) {
        return (0, le.i)(ee, Pe, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var By = Ne(7864);
    const Cy = new TextEncoder,
      fy = new Uint8Array(he.M * he.I);
    class Iy {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ee) {
        this.buttons = ee, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ee) {
        if (this.held) return;
        const Pe = new Uint8Array(he.M),
          Ne = new Uint8Array(he.M);
        let Me = 0,
          qe = 0;
        for (const {
            id: ye,
            keycode: Ye
          }
          of this.buttons) {
          if (Me === he.M) break;
          const {
            read: ee,
            written: te
          } = Cy.encodeInto(ye, fy.subarray(qe, qe + he.I));
          if (ee < ye.length) continue;
          const le = By.k[Ye];
          Pe[Me] = "number" === typeof le ? le : 0, Ne[Me] = te, Me++, qe += te
        }
        this.held = (0, he.ke)(ee, 0, Me, Pe, Ne, fy.subarray(0, qe))
      }
    }

    function iy(ee, Pe, Ne) {
      const Me = Cy.encode(Pe);
      return Me.length <= he.I && function(ee, Pe, Ne, Me) {
        return (0, Yq.c)(), (0, he.uf)(ee, Pe, Ne, Me)
      }(ee, 0, Ne ? 1 : 0, Me)
    }
    const Oy = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      cy = new TextDecoder,
      ay = new TextEncoder,
      by = new Uint8Array(0),
      eY = [0, 0, 0],
      PY = {
        off: he.Id.Off,
        key: he.Id.Key,
        touch: he.Id.Touch
      };
    class NY {
      constructor(ee) {
        var Pe;
        this.options = ee, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Iy, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = We.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new gy, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Tx = ee => {
          if ((0, me.e)(ee)) throw ee;
          this.onError(ee)
        }, this.api = ee.api, this.tables = ee.tables, this.onError = null !== (Pe = ee.onError) && void 0 !== Pe ? Pe : ee => {
          console.error("Error in client game callback", ee)
        }, this.renderFrame = new ry(this.api, ee.screenBandY), this.live = new Ay(this.api), this.chunks = new CN(this.api.memory, (() => this.api.apiView)), this.items = new pq({
          api: this.api,
          tables: ee.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ee.beforeOp
        });
        const Ne = () => this.stopped() ? null : this.cmd,
          Me = () => this.sessionLive;
        this.entityInfoWatch = new Yy({
          cmd: Ne,
          onError: this.onError
        }), this.entityInfo = new ty({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Me
        }), this.particles = new Oq({
          cmd: Ne,
          isSessionLive: Me,
          onError: this.onError
        }), this.clientApi = new Zq({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ee.tables,
          cmd: Ne,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Me,
          beforeWrite: () => {
            var Pe;
            if (this.stopped()) return !1;
            const Ne = this.generation;
            return !1 !== (null === (Pe = ee.beforeWrite) || void 0 === Pe ? void 0 : Pe.call(ee)) && Ne === this.generation
          },
          playerDbId: () => {
            const ee = this.session;
            if (null === ee) throw new Error("No game session has started, so the local player has no DB id");
            return ee.playerDbId
          },
          playSound: ee.playSound,
          preloadSounds: ee.preloadSounds,
          hasPackModel: ee.hasPackModel,
          connectionSuspended: ee.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new kN({
          api: this.api,
          reportError: Pe => {
            var Ne;
            this.Tx(Pe), null === (Ne = ee.reportCameraFault) || void 0 === Ne || Ne.call(ee, Pe)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ee.cameraScreen,
          showFacing: ee.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Wy(this.items, this.tables, (() => this.localPlayerAlive()), this.Tx), this.itemSources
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
      clickCodeBlock(ee) {
        const Pe = this.sessionLive ? this.sendCmd() : null;
        return null !== Pe && (Ne = Pe, Me = 0, qe = ee[0], ye = ee[1], Ye = ee[2], (0, Yq.c)(), (0, he.re)(Ne, Me, qe, ye, Ye));
        var Ne, Me, qe, ye, Ye
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ee) {
        const Pe = this.liveCmd();
        return null === Pe ? (this.pendingZoom = ee, !1) : (this.pendingZoom = null, (0, he.og)(Pe, 0, ee, 1))
      }
      QJ(ee) {
        const Pe = this.stopped() ? null : this.cmd;
        return null !== Pe && (0, he.jg)(Pe, 0, ee ? 1 : 0)
      }
      respawn() {
        const ee = this.sessionLive ? this.sendCmd() : null;
        return null !== ee && (Pe = ee, Ne = 0, (0, Yq.c)(), (0, he.Ff)(Pe, Ne));
        var Pe, Ne
      }
      bindCustomButtonKeys(ee) {
        this.customButtons.set(ee)
      }
      pressCustomButton(ee, Pe) {
        const Ne = this.sessionLive ? this.sendCmd() : null;
        return null !== Ne && iy(Ne, ee, Pe)
      }
      padMove(ee, Pe, Ne, Me, qe, ye) {
        const Ye = this.liveCmd();
        return null !== Ye && (0, he.cf)(Ye, 0, ee, Pe, Ne, Me, qe, ye)
      }
      thirdPersonFor(ee) {
        const Pe = this.liveCmd();
        return null !== Pe && (0, he.rg)(Pe, 0, null !== ee && void 0 !== ee ? ee : 1 / 0)
      }
      send(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Me && tq(Me, Ne ? Le.yd : 0, ee, (0, FN.e)(Pe))
      }
      socketAttached(ee) {
        this.openSocket = ee, this.socketLeftSinceAttach = !1
      }
      socketDetached(ee) {
        this.openSocket === ee && (this.openSocket = 0)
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
      attach(ee) {
        const Pe = () => ee.isStopped;
        this.stopped = Pe, this.cmd = ee.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Ne = this.api.apiView;
        this.overflowGen = he.u.eventOverflowGen(Ne, 0), this.resyncOwed = 0 !== he.u.eventOverflowMask(Ne, 0), ee.setGameHost(this), ee.setEventWalker((ee => {
          this.api.walk(ee, this, Pe)
        }))
      }
      watchPromptPick(ee) {
        this.promptWatch = ee, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : MY(he.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? he.zc.None : he.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : he.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ee || ee >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ee, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ee) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ee)
      }
      netEvent(ee) {
        "connection" === ee.type ? ee.phase === Le.F.Activated && ee.conn !== this.activeConn && ee.conn > this.closedThrough ? (this.endSession(), this.activeConn = ee.conn, this.endGameGrants(), this.dropGameCamera()) : ee.phase !== Le.F.Left && ee.phase !== Le.F.Closed || ee.conn !== this.activeConn ? ee.phase === Le.F.Resumed && 0 !== this.activeConn && ee.conn > this.closedThrough && (this.activeConn = ee.conn) : this.closeGame() : ee.conn === this.activeConn && 0 !== ee.conn && (ee.Rt === Uy.t ? this.gunHit(ee.payload) : ee.Rt === ly.sc.EditItemCraftingRecipes || ee.Rt === Uy.X ? this.items.touch() : (this.serverOptions(ee), this.gameMessage(ee)));
        const Pe = this.options.onNetEvent;
        Pe && this.guard((() => {
          Pe(ee)
        }))
      }
      serverOptions(ee) {
        const Pe = this.options.serverOptions,
          Ne = Pe ? this.decoded(sy, ee) : null;
        if (Pe && Ne) {
          this.guard((() => {
            Pe.applyNewClientOptions(Ne)
          }));
          const ee = Ne.holdThirdPerson;
          void 0 !== ee && (this.thirdPersonWanted = ee, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ee) {
        let Pe = null;
        try {
          Pe = function(ee) {
            if ("message" !== ee.type || ee.Rt !== ly.sc.GameCodeMessage || ee.payloadKind !== Le.zc.Msgpack) return null;
            const Pe = (0, FN.b)(ee.payload);
            if (null === Pe || "object" !== typeof Pe || "string" !== typeof Pe.messageType) throw new Error("GameCodeMessage without a messageType");
            return Pe
          }(ee)
        } catch (Ne) {
          this.sessionLive && this.onError(Ne)
        }
        if (Pe) {
          const {
            messageType: ee,
            data: Ne
          } = Pe;
          if ((0, Je.e)(ee)) return void this.guard((() => {
            (0, Je.c)(ee, Ne)
          }));
          "freeCamPerms" === ee && this.freeCam.setGame(Ne) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Pe => {
            Pe.onReceivedMessageFromServer(ee, Ne)
          }))
        }
      }
      decoded(ee, Pe) {
        try {
          return ee(Pe)
        } catch (Ne) {
          return this.onError(Ne), null
        }
      }
      setClientFreeCameraGrant(ee, Pe) {
        this.freeCam.setClient(ee, Pe), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ee) {
        this.freeCam.setMovesFly(ee), this.writeFreeCam()
      }
      setBlockHighlight(ee) {
        this.highlight = ee, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ee = this.thirdPersonWanted;
        ee !== this.thirdPersonHeld && this.thirdPersonFor(ee ? void 0 : 0) && (this.thirdPersonHeld = ee)
      }
      writeOwedHighlight() {
        const ee = this.liveCmd();
        if (null === ee || !this.highlightOwed) return;
        const Pe = this.highlight;
        this.highlightOwed = null === Pe ? !(0, he.Le)(ee, 0, eY, eY, 0) : !(0, he.Le)(ee, 0, Pe.pos, Pe.normal, 1)
      }
      localPlayerBound(ee) {
        var Pe, Ne;
        if (0 === this.activeConn || this.sessionLive && ee === this.boundId) return;
        const Me = this.sessionLive;
        let qe, Ye, te, le;
        this.endSession(), Me && this.restartGameCamera();
        try {
          var se;
          this.session = null;
          const ee = this.options.sessionInfo(this.activeConn);
          if (this.session = ee, !ee) return;
          qe = ee.gameNameWithVariation, Ye = null !== (se = (0, ye.Jb)(qe)) && void 0 !== se ? se : void 0, te = (0, ke.i)(ee.lobbyName), le = (0, ke.z)(ee.lobbyName)
        } catch (de) {
          return void this.onError(de)
        }
        const Qe = {
          localPlayerId: String(ee)
        };
        let xe = {},
          Re = [];
        try {
          var Le, me;
          xe = null !== (Le = null === (me = this.options.gameFactory((0, ye.Qb)(qe))) || void 0 === me ? void 0 : me(le, te, Ye, Qe)) && void 0 !== Le ? Le : {}
        } catch (de) {
          this.Tx(de)
        }
        try {
          var he, ue;
          Re = function(ee, Pe) {
            return Object.values({
              ...ee,
              ...Pe
            }).filter((ee => null !== ee))
          }(null === (he = (ue = this.options).defaultPlugins) || void 0 === he ? void 0 : he.call(ue, le, te, Ye, Qe), xe.plugins)
        } catch (de) {
          this.Tx(de)
        }
        const He = [xe, ...Re];
        this.owners = He, this.tickers = He.filter((ee => void 0 !== ee.tR)), this.renderers = He.filter((ee => void 0 !== ee.onAfterRender)), this.receivers = He.filter((ee => void 0 !== ee.onReceivedMessageFromServer)), this.writeAltVeto(He), this.writeHooks(He), this.writePublicLobby(le), this.writeLocalDbId(null !== (Pe = null === (Ne = this.session) || void 0 === Ne ? void 0 : Ne.playerDbId) && void 0 !== Pe ? Pe : null), this.boundId = ee, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(He, (ee => {
          var Pe;
          null === (Pe = ee.onCreate) || void 0 === Pe || Pe.call(ee, this.clientApi)
        }));
        const Xe = this.generation;
        setTimeout((() => {
          Xe === this.generation && !0 === this.tables.getClientOption("creative") && zy(this.tables)
        }), 0)
      }
      chunkSlot(ee, Pe, Ne, Me, qe, ye) {
        const Ye = this.chunks.apply(ee, Pe, Ne, Me, qe, ye);
        "arrived" === Ye ? (0, De.h)() : "reset" === Ye && (0, De.d)()
      }
      entityAdded(ee) {
        var Pe;
        this.entityInfo.stale(ee), null === (Pe = this.options.replayEntities) || void 0 === Pe || Pe.entityAdded(ee)
      }
      entityInfoChanged(ee) {
        var Pe;
        this.entityInfo.stale(ee), null === (Pe = this.options.replayEntities) || void 0 === Pe || Pe.entityInfoChanged(ee)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ee = performance.now();
          this.round(this.tickers, qY), (0, Xy.b)(performance.now() - ee)
        }
      }
      afterWalk(ee) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Pe = this.options.replayEntities;
        Pe && this.guard((() => {
          this.entityInfoWatch.want(yy, Pe.wantsWatch), Pe.flush(this.entityInfoWatch.on)
        }));
        const Ne = this.api.apiView,
          Me = he.u.frameMs(Ne, 0);
        wy.q.frame(Me, he.u.heading(Ne, 0), he.u.pitch(Ne, 0), wy.k[ee]);
        const qe = (0, Xy.i)(ee, Me);
        if (null !== qe) {
          const ee = this.renderFrame;
          this.guard((() => {
            (0, xy.d)().turnDamageIndicators(ee.cameraHeading), (0, xy.d)().turnSoundCues(ee.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(qe)
          })), this.round(this.renderers, (Pe => {
            Pe.onAfterRender(qe, ee)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== qe)
        } catch (Ye) {
          this.Tx(Ye)
        }
        this.showZoom(), this.items.flush(this.Tx), this.writePromptWatch(), this.writeCustomButtons();
        const ye = this.ticks;
        this.ticks = 0, (0, Xy.e)(ye, ee, qe, this.Tx)
      }
      entityRemoved(ee) {
        this.live.despawned(ee), this.entityInfo.removed(ee)
      }
      ackEventOverflow() {
        const ee = this.api.apiView,
          Pe = he.u.eventOverflowGen(ee, 0),
          Ne = Pe - this.overflowGen >>> 0;
        if (0 === Ne && !this.resyncOwed) return;
        this.overflowGen = Pe;
        const Me = he.u.eventOverflowMask(ee, 0),
          qe = this.cmd;
        0 === Me || null === qe || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, he.ve)(qe, 0, Me);
        const ye = this.options.onEventOverflow;
        0 !== Ne && ye && this.guard((() => {
          ye(Me, Ne)
        }))
      }
      gameCall(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        if (ee === he.nc.Director) try {
          return this.scriptedCamera.call(Pe, Ne, Me, qe, ye, Ye)
        } catch (se) {
          return this.Tx(se), he.nb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ee === he.nc.AltVeto ? he.k.Allow : 0;
        try {
          return this.callGames(ee, Pe, Ne, Me, qe, ye, Ye, te)
        } catch (se) {
          throw (0, me.e)(se) && (this.fault = se), se
        }
      }
      takeFault() {
        const ee = this.fault;
        return this.fault = void 0, ee
      }
      callGames(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: le
        } = this.options, se = String(this.boundId);
        switch (ee) {
          case he.nc.AltVeto:
          case he.nc.AltAction: {
            const te = 0 !== Ye,
              [Qe, xe, Re] = te ? [Pe, Ne, Me] : [void 0, void 0, void 0],
              Le = te ? le.nameOfId(qe) : "Air",
              me = MY(ye);
            if (ee === he.nc.AltAction) return this.first((ee => {
              var Pe;
              return null === (Pe = ee.onPlayerAltAction) || void 0 === Pe ? void 0 : Pe.call(ee, se, Qe, xe, Re, Le, me)
            })), 0;
            const ue = this.first((ee => {
              var Pe;
              return null === (Pe = ee.onPlayerAttemptAltAction) || void 0 === Pe ? void 0 : Pe.call(ee, se, Qe, xe, Re, Le, me)
            }));
            return "preventAction" === ue ? he.k.Prevent : "preventPlacement" === ue ? he.k.PreventPlacement : he.k.Allow
          }
          case he.nc.Click: {
            const ee = te,
              Qe = 0 !== (ee & he.W.Alt),
              xe = 0 !== (ee & he.W.HasPos),
              Re = xe ? le.nameOfId(qe) : "Air",
              [Le, me, ue] = xe ? [Pe, Ne, Me] : [null, null, null],
              He = MY(ye),
              Xe = 0 !== (ee & he.W.Up),
              de = MY(Ye);
            if (0 === (ee & he.W.AttackOnly) && this.first((ee => {
                var Pe, Ne;
                return Xe ? null === (Pe = ee.onPlayerClickUp) || void 0 === Pe ? void 0 : Pe.call(ee, se, Qe, Le, me, ue, Re, He) : null === (Ne = ee.onPlayerClick) || void 0 === Ne ? void 0 : Ne.call(ee, se, Qe, Le, me, ue, Re, He)
              })), !Xe && !Qe && null !== de) {
              const ee = this.clientApi.getPositionView(de),
                Pe = ee ? [ee[0], ee[1], ee[2]] : [0, 0, 0];
              this.first((ee => {
                var Ne;
                return null === (Ne = ee.onPlayerAttackEntity) || void 0 === Ne ? void 0 : Ne.call(ee, se, de, Pe)
              }))
            }
            return 0
          }
          case he.nc.ChangeBlock: {
            const ee = le.nameOfId(qe),
              Ye = le.nameOfId(ye);
            return this.first((qe => {
              var ye;
              return null === (ye = qe.onPlayerChangeBlock) || void 0 === ye ? void 0 : ye.call(qe, se, Pe, Ne, Me, ee, Ye)
            })), 0
          }
          case he.nc.DropItem: {
            const ee = le.nameOfId(Pe);
            return this.first((Pe => {
              var qe;
              return null === (qe = Pe.onPlayerDropItem) || void 0 === qe ? void 0 : qe.call(Pe, se, ee, Ne, Me)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ee}`)), 0
        }
      }
      changeBlockFail(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = qe === he.Zc ? null : cy.decode(this.api.eventBytes(ye, Math.min(qe, Ye)));
        this.failures.push({
          ne: [ee, Pe, Ne],
          Ue: Me,
          Ee: te
        })
      }
      changeBlockFailEnd() {
        const ee = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Pe => {
          var Ne;
          null === (Ne = Pe.onChangeBlockFail) || void 0 === Ne || Ne.call(Pe, ee)
        })), this.Dx("blockChangeRefused", null), this.Dx("EditBoard", {
          pos: null
        }), this.Dx("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ee, Pe, Ne, Me, qe, ye) {
        ee === he.Ec.ChestOpened ? this.items.chestOpened(Ne, Me, qe) : ee !== he.Ec.Synced && ee !== he.Ec.ChestClosed && ee !== he.Ec.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ee, Pe, Ne, Me) {
            switch (ee) {
              case he.Ec.Synced:
                te.l.Dx("syncedInvenFromServer");
                break;
              case he.Ec.ChestOpened:
              case he.Ec.ChestClosed:
                te.l.Dx("chestToggleFromServer", ee === he.Ec.ChestOpened, !0);
                break;
              case he.Ec.ChestRefreshed:
                te.l.Dx("chestRefreshedFromServer");
                break;
              case he.Ec.EnchantingTable:
                te.l.Dx("enchantingTable", {
                  xt: Me,
                  position: Ne
                });
                break;
              case he.Ec.HotbarRequest:
                te.l.Dx("setSelectedInventorySlotI", Pe, !0);
                break;
              case he.Ec.Scrolled:
                te.l.Dx("ScrollInventorySlot", Pe);
                break;
              case he.Ec.NumberKey:
                te.l.Dx("numkeyPressed", Pe + 1);
                break;
              case he.Ec.DropRequested:
                te.l.Dx("DropInvenItem", 0 !== Pe);
                break;
              default:
                throw new me.b(`InventoryEvent of no kind: what ${ee}`)
            }
          }(ee, Pe, [Ne, Me, qe], ye)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ee, Pe, Ne, Me) {
        this.Dx("shotPlayer", {
          playerId: String(ee),
          damage: Pe,
          wasCrit: 0 !== Me,
          distance: Ne
        })
      }
      localHurt(ee, Pe, Ne) {
        if (0 === (Ne & Le.Xb.Watched)) this.Dx("closeShopOnDamaged", null);
        else if (!(0, pe.g)()) return;
        this.guard((() => {
          te.l.Dx("damagedByOtherPlayer", {
            yP: null,
            direction: Number.isNaN(Pe) ? null : Pe,
            bM: ee
          })
        }))
      }
      attackHit(ee, Pe, Ne, Me, qe) {
        this.guard((() => {
          te.l.Dx("yourAttackHit", {
            QP: Me,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ee, Pe, Ne]),
            hitSelf: qe
          })
        }))
      }
      physicsType(ee) {
        this.localPhysicsType = ee, this.Dx("PlayerPhysicsTypeUpdate", ee)
      }
      vehicleEffect(ee, Pe, Ne, Me, qe) {
        this.guard((() => {
          ee === Le.Id.UPDATE ? (0, Ae.e)(Pe, {
            icon: Ne,
            level: Me,
            displayName: null,
            durationMs: qe
          }) : ve.e.remove(Pe)
        }))
      }
      zoomChanged(ee) {
        this.zoom = ee, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Dx("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Dx("showBottomMessage", Oy)
      }
      showZoom() {
        const ee = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ee && this.zoomHeld || (this.zoomUnshown = !1, this.Dx("cameraZoomSet", this.zoom)), this.zoomHeld = ee
      }
      gunHit(ee) {
        this.guard((() => {
          const {
            yP: Pe,
            YP: Ne
          } = (0, ny.d)(Uy.t, ee);
          te.l.Dx("damagedByOtherPlayer", {
            yP: Pe,
            direction: Ne
          })
        }))
      }
      uiEvent(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        this.guard((() => {
          Ry(ee, Pe, [Ne, Me, qe], ye, this.items, this.options.tables, (() => cy.decode(this.api.eventBytes(Ye, te))))
        }))
      }
      writeAltVeto(ee) {
        const Pe = this.cmd;
        if (!Pe) return;
        let Ne;
        try {
          Ne = function(ee, Pe) {
            const Ne = new Set;
            let Me = !1;
            for (const qe of ee)
              if (qe.onPlayerAttemptAltAction) {
                if (Me = !0, !qe.altVetoBlocks) return {
                  mode: he.de.All,
                  roots: []
                };
                for (const ee of qe.altVetoBlocks) Ne.add(Pe.getMetaInfo(ee).rootId)
              } return Me ? Ne.size > he.Nc ? {
              mode: he.de.All,
              roots: []
            } : {
              mode: he.de.Filter,
              roots: [...Ne]
            } : {
              mode: he.de.Off,
              roots: []
            }
          }(ee, this.options.tables)
        } catch (qe) {
          this.onError(qe), Ne = {
            mode: he.de.All,
            roots: []
          }
        }
        if (Ne.mode === he.de.Off && !this.vetoSet) return;
        const Me = new Uint8Array(new Uint32Array(Ne.roots).buffer);
        (0, he.Of)(Pe, 0, Ne.mode, Ne.roots.length, Me) ? this.vetoSet = Ne.mode !== he.de.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ee) {
        const Pe = this.cmd;
        if (!Pe) return;
        const Ne = function(ee) {
          let Pe = 0;
          for (const Ne of ee) Ne.onPlayerAltAction && (Pe |= 1 << he.nc.AltAction), (Ne.onPlayerClick || Ne.onPlayerClickUp || Ne.onPlayerAttackEntity) && (Pe |= 1 << he.nc.Click), Ne.onPlayerChangeBlock && (Pe |= 1 << he.nc.ChangeBlock), Ne.onPlayerDropItem && (Pe |= 1 << he.nc.DropItem);
          return Pe
        }(ee);
        (0 !== Ne || this.hooksSet) && ((0, he.$f)(Pe, 0, Ne) ? this.hooksSet = 0 !== Ne : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ee = this.cmd;
        ee && !this.stopped() && this.customButtons.write(ee)
      }
      writePromptWatch() {
        const ee = this.cmd,
          Pe = this.promptWatch;
        Pe !== this.promptWatchSent && ee && !this.stopped() && (0, he.wg)(ee, 0, PY[Pe]) && (this.promptWatchSent = Pe)
      }
      writePublicLobby(ee) {
        const Pe = this.cmd;
        Pe && ee !== this.writtenPublicLobby && ((0, he.kg)(Pe, 0, ee ? 1 : 0) ? this.writtenPublicLobby = ee : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ee) {
        const Pe = this.cmd;
        Pe && ((0, he.fg)(Pe, 0, null === ee ? 0 : 1, null === ee ? by : ay.encode(ee)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ee) {
        const Pe = this.generation;
        for (const Me of this.owners) {
          if (Pe !== this.generation) break;
          try {
            const Pe = ee(Me);
            if (void 0 !== Pe) return Pe
          } catch (Ne) {
            this.Tx(Ne)
          }
        }
      }
      Dx(ee, Pe) {
        this.guard((() => {
          te.l.Dx(ee, Pe)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ee) {
          this.Tx(ee)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ee) {
          this.Tx(ee)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = We.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ee = this.owners;
        let Pe;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Me) {
          Pe = Me
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Me) {
          Pe ??= Me
        }
        this.round(ee, yY, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Me) {
          Pe ??= Me
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Me) {
          Pe ??= Me
        }
        const Ne = this.options.onSessionEnd;
        if (Ne) try {
          Ne()
        } catch (Me) {
          this.onError(Me)
        }
        void 0 !== Pe && this.Tx(Pe)
      }
      round(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = this.generation;
        for (const ye of ee) {
          if (Me !== this.generation) break;
          try {
            Pe(ye)
          } catch (qe) {
            Ne ? this.onError(qe) : this.Tx(qe)
          }
        }
      }
      guard(ee) {
        try {
          ee()
        } catch (Pe) {
          this.Tx(Pe)
        }
      }
    }

    function MY(ee) {
      return ee === he._c ? null : String(ee)
    }

    function qY(ee) {
      ee.tR(Le.Cd)
    }

    function yY(ee) {
      var Pe;
      null === (Pe = ee.onClose) || void 0 === Pe || Pe.call(ee)
    }

    function YY(ee, Pe) {
      ee.watch((() => {
        const Ne = function(ee) {
          const Pe = [],
            Ne = Math.min(dy, ee.length);
          for (let qe = 0; qe < Ne; qe++) {
            var Me;
            const Ne = null === (Me = ee.slot(qe)) || void 0 === Me ? void 0 : Me.typeObj,
              ye = Ne ? (0, Hy.gunTypeOf)(Ne.id) : void 0;
            void 0 !== ye && Pe.push(hM[ye])
          }
          return Pe
        }(ee);
        Ne.length > 0 && (Pe.preload(Ne.flatMap((ee => TM(ee)))), Pe.preload(TM(uM)))
      }))
    }
    const tY = "lavaEnter",
      lY = "lavaExit",
      sY = "lavaPop",
      QY = [tY, lY, sY];
    const xY = [...QY, ...DM];
    var RY = Ne(38505),
      LY = Ne(38486),
      mY = Ne(7918),
      hY = Ne(13351),
      uY = Ne(38507);

    function HY(ee) {
      const Pe = (0, LY.countDecodesAs)(new mY.Howl({
          src: [...(0, hY.q)(ee).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Ne = Pe.load.bind(Pe);
      return Pe.load = () => (Pe._preload = !0, (0, uY.b)(ee), Ne()), Pe
    }

    function XY(ee, Pe, Ne) {
      const Me = ee.listener;
      if (Me.positionX) dY(Me.positionX, Pe, Ne, 0), dY(Me.positionY, Pe, Ne, 1), dY(Me.positionZ, Pe, Ne, 2), dY(Me.forwardX, Pe, Ne, 3), dY(Me.forwardY, Pe, Ne, 4), dY(Me.forwardZ, Pe, Ne, 5), dY(Me.upX, Pe, Ne, 6), dY(Me.upY, Pe, Ne, 7), dY(Me.upZ, Pe, Ne, 8);
      else {
        let ee = !1;
        for (let Me = 0; Me < 9; Me++) ee ||= Pe[Me] !== Ne[Me];
        ee && (Me.setPosition(Pe[0], Pe[1], Pe[2]), Me.setOrientation(Pe[3], Pe[4], Pe[5], Pe[6], Pe[7], Pe[8]), Ne.set(Pe))
      }
    }

    function dY(ee, Pe, Ne, Me) {
      Pe[Me] !== Ne[Me] && (ee.value = Pe[Me], Ne[Me] = Pe[Me])
    }
    class VY {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ee) {
        this.pose.set(ee);
        const Pe = mY.Howler.ctx;
        return !!Pe && (Pe !== this.watchedCtx && (this.watchedCtx = Pe, this.written.fill(Number.NaN), Pe.addEventListener("statechange", (() => {
          "running" === Pe.state && XY(Pe, this.pose, this.written)
        }))), "running" === Pe.state && XY(Pe, ee, this.written), !0)
      }
      muffle(ee) {
        (0, QM.j)(ee)
      }
      muffleSound(ee, Pe, Ne) {
        (0, sM.c)(ee, Pe, Ne)
      }
    }
    var FY = Ne(41855);
    class SY {
      constructor(ee) {
        this.screen = ee, this.hidesHud = !1
      }
      show(ee, Pe) {
        this.screen.setFade(ee.colour, ee.alpha), this.screen.setLetterbox(!0 === Pe.letterbox, ee.alpha < 1), this.setHudHidden(!0 === Pe.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ee) {
        this.hidesHud !== ee && (this.hidesHud = ee, cN.d.set({
          isUiHiddenByCamera: ee
        }))
      }
    }
    let ZY = null,
      jY = null;

    function KY() {
      return null === ZY && (ZY = document.createElement("div"), ZY.className = "WasmCameraLayer", ZY.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ZY)), ZY
    }

    function zY() {
      return jY ??= new SY(new FY.f(KY)), jY
    }

    function WY() {
      var ee;
      null === (ee = jY) || void 0 === ee || ee.clear(), kY(null)
    }

    function kY(ee) {
      cN.d.get("scriptedCameraFacing") !== ee && cN.d.set({
        scriptedCameraFacing: ee
      })
    }
    var DY = Ne(9878),
      JY = Ne(9787),
      vY = Ne(43747),
      pY = Ne(44092),
      AY = Ne(6316);
    const nY = Object.entries(he.kc).reduce(((ee, Pe) => {
      let [Ne, Me] = Pe;
      return ee[Me] = Ne, ee
    }), []);

    function UY(ee, Pe) {
      var Ne;
      return 0 !== ((null !== (Ne = ee.itemFlags[Pe]) && void 0 !== Ne ? Ne : 0) & he.Fc.Stackable)
    }
    const wY = /^(0|[1-9][0-9]*)$/,
      EY = {
        displayName: (ee, Pe) => (0, Hy.displayNameOf)(Pe),
        description: (ee, Pe) => (0, Hy.descriptionOf)(Pe),
        type: (ee, Pe) => (0, Hy.itemTypeOf)(Pe),
        clipSize: (ee, Pe) => (0, Hy.clipSizeOf)(Pe),
        armourReduction: (ee, Pe) => (0, Hy.armourReductionOf)(Pe),
        dashImpulse: (ee, Pe) => (0, Hy.dashImpulseOf)(Pe),
        scopeType: (ee, Pe) => (0, Hy.scopeTypeOf)(Pe),
        stackable: UY,
        harvestType: (ee, Pe) => nY[ee.blockHarvestTypes[Pe]],
        harvestLevel: (ee, Pe) => {
          const Ne = ee.blockHarvestLevels[Pe];
          return Ne === he.Kc ? void 0 : Ne
        },
        harvests: (ee, Pe) => {
          var Ne;
          const Me = null !== (Ne = ee.itemHarvests[Pe]) && void 0 !== Ne ? Ne : 0;
          return 0 !== Me ? nY[Me] : void 0 === (0, Hy.harvestsNullLevelOf)(Pe) ? void 0 : null
        },
        level: (ee, Pe) => {
          var Ne, Me;
          const qe = null !== (Ne = ee.itemLevels[Pe]) && void 0 !== Ne ? Ne : he.Kc;
          return qe !== he.Kc ? qe : null !== (Me = (0, Hy.harvestsNullLevelOf)(Pe)) && void 0 !== Me ? Me : void 0
        }
      };

    function TY(ee, Pe, Ne) {
      return gY(new Uint8Array(Math.floor(ee.length / Pe)), ee, Pe, Ne)
    }

    function oY(ee, Pe, Ne) {
      return gY(new Uint16Array(Math.floor(ee.length / Pe)), ee, Pe, Ne)
    }

    function gY(ee, Pe, Ne, Me) {
      const qe = new DataView(Pe.buffer, Pe.byteOffset, Pe.byteLength);
      for (let ye = 0; ye < ee.length; ye++) ee[ye] = Me(qe, ye * Ne);
      return ee
    }
    class GY {
      constructor(ee, Pe) {
        this.options = Pe, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ee => {
          const Pe = this.idOf(ee);
          if (void 0 === Pe) throw new Error(`No item is named ${ee}, an item's root`);
          return Pe
        };
        const Ne = Pe => {
            const Ne = Pe();
            return new Uint8Array(ee.memory().buffer, ee.scratch(), Ne).slice()
          },
          Me = (new TextDecoder).decode(Ne((() => ee.queries.itemNames()))).split("\n"),
          qe = Ne((() => ee.queries.blockProps())),
          ye = Ne((() => ee.queries.itemProps()));
        this.props = {
          blockFlags: TY(qe, he.z.BYTES, he.z.flags),
          blockHarvestTypes: TY(qe, he.z.BYTES, he.z.harvestType),
          blockHarvestLevels: TY(qe, he.z.BYTES, he.z.harvestLevel),
          blockAttachedTops: oY(qe, he.z.BYTES, he.z.attachedTop),
          itemFlags: TY(ye, he.Jc.BYTES, he.Jc.flags),
          itemHarvests: TY(ye, he.Jc.BYTES, he.Jc.harvests),
          itemLevels: TY(ye, he.Jc.BYTES, he.Jc.level)
        }, (0, AY.j)(Object.freeze(Me)), (0, pY.h)()
      }
      idOf(ee) {
        if ("number" === typeof ee) return void 0 === (0, AY.d)(ee) ? void 0 : ee;
        const Pe = (0, AY.c)(ee);
        return void 0 === Pe && wY.test(ee) ? void 0 === (0, AY.d)(+ee) ? void 0 : +ee : Pe
      }
      getMetaInfo(ee) {
        if (!ee || ee === DY.c) return DY.g;
        const Pe = this.idOf(ee);
        if (void 0 === Pe) throw new Error(`Item ${ee} not found in registry`);
        return this.metaOf(Pe)
      }
      blockRootId(ee) {
        return 0 !== ee && void 0 !== (0, AY.d)(ee) ? this.metaOf(ee).rootId : ee
      }
      metaOf(ee) {
        return this.metas[ee] ??= (0, JY.l)((0, AY.d)(ee), ee, this.rootIdOf, (0, Hy.rootMetaDescOf)(ee))
      }
      getItemId(ee) {
        if (!ee || ee === DY.c) return 0;
        const Pe = this.idOf(ee);
        if (void 0 === Pe) throw new Error(`Invalid block name. You sent ${ee}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Pe
      }
      getItemName(ee) {
        if (!ee || ee === DY.c) return DY.c;
        const Pe = this.idOf(ee);
        if (void 0 === Pe) throw new Error(`Item ${ee} not found in registry`);
        return (0, AY.d)(Pe)
      }
      blockNameToBlockId(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ee === DY.c) return 0;
        let Ne = this.idOf(ee);
        if (void 0 === Ne || !this.isBlockId(Ne)) {
          const Pe = ee.indexOf("|"),
            Me = Pe > 0 ? (0, AY.c)(ee.slice(0, Pe)) : void 0;
          Ne = void 0 !== Me && this.isBlockId(Me) && (0, Hy.rootMetaDescOf)(Me) === ee ? Me : void 0
        }
        if (void 0 !== Ne) return Ne;
        if (!Pe) throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ee) {
        return ee > 0 && ee < this.props.blockFlags.length
      }
      nameOfId(ee) {
        return 0 !== ee && (0, AY.d)(ee) || DY.c
      }
      itemType(ee) {
        const Pe = ee ? this.idOf(ee) : void 0;
        if (!Pe) return null;
        let Ne = this.types.get(Pe);
        return void 0 === Ne && (Ne = Object.freeze({
          id: Pe,
          name: (0, AY.d)(Pe),
          meta: this.getMetaInfo(Pe),
          stackable: UY(this.props, Pe),
          type: (0, Hy.itemTypeNameOf)(Pe),
          clipSize: (0, Hy.clipSizeOf)(Pe),
          scopeType: (0, Hy.scopeTypeOf)(Pe),
          showsAimingUi: (0, Hy.showsAimingUi)(Pe)
        }), this.types.set(Pe, Ne)), Ne
      }
      getItemStat(ee, Pe) {
        if (vY.d.has(Pe)) {
          const Ne = "minChargeStateToUse" === Pe ? this.getMetaInfo(ee).rootName : this.getItemName(ee),
            Me = this.options.get((0, vY.h)(Ne, Pe));
          if (null !== Me && void 0 !== Me) return Me
        }
        return this.defaultStat(ee, Pe, this.statOf(Pe))
      }
      getDisplayName(ee) {
        return this.getItemStat(ee, "displayName")
      }
      getDefaultItemStat(ee, Pe) {
        return this.defaultStat(ee, Pe, this.statOf(Pe))
      }
      statOf(ee) {
        const Pe = EY[ee];
        return void 0 === Pe && function(ee, Pe) {
          throw new Error(`ClientApi.${ee} is not available yet in the wasm client (${Pe})`)
        }(`getItemStat("${ee}")`, `a table of the stat: the wasm client answers ${Object.keys(EY).join(", ")}`), Pe
      }
      defaultStat(ee, Pe, Ne) {
        const Me = this.idOf(ee),
          qe = void 0 === Me ? void 0 : Ne(this.props, Me);
        return null !== qe && void 0 !== qe || "displayName" !== Pe ? qe : this.getItemName(ee)
      }
      getClientOption(ee) {
        return this.options.get(ee)
      }
      getGunStats(ee) {
        return this.getClientOption(`${ee}GunStats`)
      }
      watchClientOption(ee, Pe) {
        return this.options.subscribe(ee, Pe)
      }
      isSolidBlockId(ee) {
        var Pe;
        return 0 !== ((null !== (Pe = this.props.blockFlags[ee]) && void 0 !== Pe ? Pe : 0) & he.x.Solid)
      }
      isStackableId(ee) {
        return UY(this.props, ee)
      }
      isFluidBlockId(ee) {
        var Pe;
        return 0 !== ((null !== (Pe = this.props.blockFlags[ee]) && void 0 !== Pe ? Pe : 0) & he.x.Fluid)
      }
      canPlaceOverBlockId(ee) {
        var Pe;
        return 0 !== ((null !== (Pe = this.props.blockFlags[ee]) && void 0 !== Pe ? Pe : 0) & he.x.PlaceOver)
      }
      attachedTopOf(ee) {
        var Pe;
        return null !== (Pe = this.props.blockAttachedTops[ee]) && void 0 !== Pe ? Pe : 0
      }
      isDroplessBlockId(ee) {
        return (0, Hy.dropsNothing)(ee)
      }
    }

    function rY(ee, Pe) {
      const Ne = new Map;
      return (Me, qe) => {
        const ye = Pe.idOf(Me),
          Ye = void 0 === ye ? null : (Me => {
            let qe = Ne.get(Me);
            if (void 0 === qe) {
              const ye = ee.queries.salvageRecipe(Me),
                Ye = new DataView(ee.memory().buffer, ee.scratch(), ye),
                te = [];
              for (let ee = 0; ee + he.Sd.BYTES <= ye; ee += he.Sd.BYTES) te.push(Object.freeze({
                item: Pe.nameOfId(he.Sd.item(Ye, ee)),
                amt: he.Sd.amount(Ye, ee)
              }));
              qe = 0 === te.length ? null : Object.freeze(te), Ne.set(Me, qe)
            }
            return qe
          })(ye);
        if (null === Ye || void 0 === qe) return Ye;
        const te = qe <= 0 ? 1 : qe;
        return Ye.map((ee => {
          let {
            item: Pe,
            amt: Ne
          } = ee;
          return {
            item: Pe,
            amt: Ne * te
          }
        }))
      }
    }
    var BY = Ne(41438),
      CY = Ne(1668),
      fY = Ne(38880),
      IY = Ne(39121),
      iY = Ne(12995),
      OY = Ne(41778),
      cY = Ne(1227),
      aY = Ne(6056),
      bY = Ne(42504),
      et = Ne(54975);
    const Pt = -1,
      Nt = new Uint8Array(0),
      Mt = new TextEncoder;

    function qt(ee) {
      if (null === ee) return null;
      const Pe = Mt.encode(ee);
      return Pe.byteLength < Le.Tc ? Pe : Pe.subarray(0, Le.Tc - 1)
    }
    class yt {
      constructor(ee) {
        this.deps = ee, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Pt, this.keyframesSettled = !1, this.reloadFrom = Pt
      }
      reloadKeyframes() {
        var ee, Pe;
        this.keyframesVersion = Pt, this.reloadFrom = null !== (ee = null === (Pe = this.view()) || void 0 === Pe ? void 0 : Pe.version) && void 0 !== ee ? ee : Pt
      }
      setPlayback(ee) {
        const Pe = 1 === this.deps.core.MPe(ee);
        return Pe && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Pt, this.reloadFrom = Pt), Pe
      }
      async open(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Me = await this.deps.replay.open(ee, Pe, Ne);
        return "opening" === Me && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Me
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ee)), Pe)
      }
      setSpeed(ee) {
        this.deps.replay.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.replay.setCameraMode(et.e.indexOf(ee))
      }
      view() {
        var ee;
        const Pe = he.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Pe) return this.lastView = null, null;
        const Ne = new DataView(this.deps.buffer(), Pe, he.Md.BYTES),
          Me = he.Md.version(Ne, 0),
          qe = this.lastView;
        if (null !== qe && qe.version === Me) return qe;
        const ye = he.Md.markIn(Ne, 0),
          Ye = {
            version: Me,
            state: he.Md.state(Ne, 0),
            cameraMode: null !== (ee = et.e[he.Md.cameraMode(Ne, 0)]) && void 0 !== ee ? ee : "recording",
            tR: he.Md.tR(Ne, 0),
            totalTicks: he.Md.totalTicks(Ne, 0),
            speed: he.Md.speed(Ne, 0),
            mark: ye === he.Kd ? null : {
              inTick: ye,
              outTick: he.Md.markOut(Ne, 0)
            },
            editVersion: he.Md.editVersion(Ne, 0)
          };
        return this.lastView = Ye, Ye
      }
      keyframes() {
        const ee = this.view();
        if (null === ee) return [];
        ee.version !== this.reloadFrom && (this.reloadFrom = Pt);
        const Pe = this.reloadFrom === Pt && ee.state !== Le.qd.Cropping && ee.state !== Le.qd.None,
          Ne = Pe ? ee.editVersion : ee.version;
        if (Ne === this.keyframesVersion && Pe === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Me
        } = this.deps, qe = Me.Uee(), ye = Me.hL(), Ye = [];
        if (0 !== ye && qe > 0) {
          const ee = new DataView(this.deps.buffer(), ye, qe * Le.Ic);
          for (let Pe = 0; Pe < qe; Pe++) {
            const Ne = Pe * Le.Ic,
              Me = Pe => ee.getFloat64(Ne + Pe, !0);
            Ye.push({
              tR: ee.getUint32(Ne + Le.Pc, !0),
              position: [Me(Le.Oc), Me(Le.Oc + 8), Me(Le.Oc + 16)],
              direction: [Me(Le.Kc), Me(Le.Kc + 8), Me(Le.Kc + 16)],
              easing: [Me(Le.Lc), Me(Le.Lc + 8), Me(Le.Lc + 16), Me(Le.Lc + 24)]
            })
          }
        }
        return this.keyframesVersion = Ne, this.keyframesSettled = Pe, this.lastKeyframes = Ye, Ye
      }
      addKeyframe() {
        const ee = this.deps.apiView(),
          Pe = [he.u.eye(ee, 0, 0), he.u.eye(ee, 0, 1), he.u.eye(ee, 0, 2)];
        return this.deps.replay.addKeyframe(Pe, function(ee, Pe) {
          const Ne = Math.cos(Pe);
          return [Ne * Math.sin(ee), -Math.sin(Pe), Ne * Math.cos(ee)]
        }(he.u.heading(ee, 0), he.u.pitch(ee, 0)))
      }
      setKeyframe(ee) {
        return this.deps.replay.setKeyframe(ee.tR, Float64Array.from([...ee.position, ...ee.direction, ...ee.easing]))
      }
      moveKeyframe(ee, Pe) {
        return this.deps.replay.moveKeyframe(ee, Pe)
      }
      deleteKeyframes(ee, Pe) {
        return this.deps.replay.deleteKeyframes(ee, Pe)
      }
      setMark(ee) {
        var Pe, Ne;
        return this.deps.replay.setMark(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.inTick) && void 0 !== Pe ? Pe : -1, null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.outTick) && void 0 !== Ne ? Ne : -1)
      }
      crop(ee, Pe) {
        const Ne = this.deps.replay.crop(ee, Pe);
        return Ne && this.reloadKeyframes(), Ne
      }
      save(ee) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ee)
      }
      recorderControl(ee) {
        this.deps.recorder.control(ee)
      }
      recorderPrefs(ee, Pe) {
        this.deps.recorder.prefs(ee, Pe)
      }
      recorderOption(ee, Pe) {
        const Ne = this.deps.cmd();
        return null !== Ne && (0, he.Bf)(Ne, 0, ee, null === Pe ? Nt : Mt.encode(Pe))
      }
      recordFlyingText(ee, Pe, Ne, Me) {
        const qe = this.deps.cmd(),
          ye = Math.max(0, Math.min(4294967295, Math.round(Me)));
        return null !== qe && (0, he.xf)(qe, 0, Pe, Ne, ye, Mt.encode(ee))
      }
      recordPlayerKilled(ee, Pe, Ne, Me) {
        const qe = this.deps.cmd();
        return null !== qe && (0, he.Df)(qe, 0, ee, Pe, Math.max(0, Ne), Mt.encode(Me))
      }
      recordKillfeed(ee, Pe, Ne) {
        var Me, qe;
        const ye = this.deps.cmd(),
          Ye = function(ee) {
            const Pe = ee.reduce(((ee, Pe) => {
                var Ne;
                return ee + ly.Fb + (null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.byteLength) && void 0 !== Ne ? Ne : 0)
              }), 0),
              Ne = new Uint8Array(Pe),
              Me = new DataView(Ne.buffer);
            let qe = 0;
            for (const Ye of ee) {
              var ye;
              Me.setUint16(qe, null !== (ye = null === Ye || void 0 === Ye ? void 0 : Ye.byteLength) && void 0 !== ye ? ye : Le.Tc, !0), qe += ly.Fb, null !== Ye && (Ne.set(Ye, qe), qe += Ye.byteLength)
            }
            return Ne
          }([qt(ee.name), qt(ee.colour), qt(Pe.name), qt(Pe.colour), qt(Ne)]);
        return null !== ye && (0, he.yf)(ye, 0, null !== (Me = ee.id) && void 0 !== Me ? Me : he.$c, null !== (qe = Pe.id) && void 0 !== qe ? qe : he.$c, Ye)
      }
      recorderSession(ee, Pe) {
        this.deps.recorder.session({
          session: Pe,
          lobbyType: ee.lobbyType,
          game: ee.gameNameWithVariation,
          lobby: ee.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Jee()
      }
      filePartDone(ee, Pe) {
        this.deps.recorder.filePartDone(ee, Pe)
      }
      fileDone(ee) {
        this.deps.recorder.fileDone(ee)
      }
    }
    const Yt = -2147483648;
    class tt {
      constructor(ee) {
        var Pe;
        this.deps = ee, this.state = uy.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Pe = ee.now) && void 0 !== Pe ? Pe : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ee, Pe, Ne;
        return null === (ee = null === (Pe = (Ne = this.deps).live) || void 0 === Pe ? void 0 : Pe.call(Ne)) || void 0 === ee || ee
      }
      activated(ee) {
        var Pe, Ne;
        this.live && (this.viewerShown(!0 === (null === (Pe = (Ne = this.deps).viewerOpen) || void 0 === Pe ? void 0 : Pe.call(Ne))), this.deps.client.recorderSession(ee, (0, et.h)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ee, Pe;
        this.live && (this.state.recording || !0 !== (null === (ee = (Pe = this.deps).viewerOpen) || void 0 === ee ? void 0 : ee.call(Pe))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Le.dd.ToggleRecording)) : this.deps.notify(iY.e.appCantSave) : this.deps.notify(iY.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Le.dd.SaveClip) : this.deps.notify(iY.e.appCantSave) : this.deps.notify(iY.e.clippingNotOn)
      }
      viewerShown(ee) {
        this.live && this.deps.client.recorderControl(ee ? Le.dd.ViewerOpened : Le.dd.ViewerClosed)
      }
      setPrefs(ee, Pe) {
        if (this.live) {
          const Ne = ee && this.deps.canDownload();
          Ne && this.releaseOptions(), this.deps.client.recorderPrefs(Ne, Pe)
        }
      }
      setAllOptions(ee) {
        var Pe;
        this.live && (null === (Pe = this.heldOptions) || void 0 === Pe || Pe.clear(), ee.forEach(((ee, Pe) => {
          this.sendOption(Pe, ee)
        })))
      }
      setOption(ee, Pe) {
        this.live && (this.heldOptions ? this.heldOptions.set(ee, Pe) : this.sendOption(ee, Pe))
      }
      releaseOptions() {
        const ee = this.heldOptions;
        if (ee) {
          this.heldOptions = null;
          for (const [Pe, Ne] of ee) this.sendOption(Pe, Ne)
        }
      }
      sendOption(ee, Pe) {
        var Ne;
        this.deps.client.recorderOption(ee, void 0 === Pe || null === Pe ? null : null !== (Ne = JSON.stringify(Pe)) && void 0 !== Ne ? Ne : null)
      }
      recordFlyingText(ee, Pe, Ne, Me) {
        this.live && this.deps.client.recordFlyingText(ee, Pe, Ne, Me)
      }
      recordPlayerKilled(ee, Pe, Ne, Me) {
        this.live && this.deps.client.recordPlayerKilled(ee, Pe, Ne, Me)
      }
      recordKillfeed(ee, Pe, Ne) {
        this.live && this.deps.client.recordKillfeed(ee, Pe, Ne)
      }
      tR() {
        let ee = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ee = {
            ...ee,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Pe = Math.floor((this.now() - this.recordingSince) / 1e3);
          Pe !== ee.seconds && (ee = {
            ...ee,
            seconds: Pe
          })
        }
        this.set(ee)
      }
      onEvent(ee) {
        var Pe, Ne;
        const {
          notify: Me
        } = this.deps, qe = iY.e;
        switch (ee.what) {
          case Le.bd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Me(qe.recordingStarted);
            break;
          case Le.bd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Me(qe.recordingStopped), this.saveState(Le.jd.Recording, "saving");
            break;
          case Le.bd.RecordingDiscarded:
            this.stopRecording(), Me(qe.recordingDiscarded);
            break;
          case Le.bd.RecordingTurnedOff:
            this.stopRecording(), Me(qe.recordingTurnedOff);
            break;
          case Le.bd.LimitReached:
            this.deps.canDownload() && Me(qe.limitReached);
            break;
          case Le.bd.ClipSaved:
            this.saveState(Le.jd.Clip, "saving");
            break;
          case Le.bd.ClipEmpty:
            Me(qe.clipEmpty);
            break;
          case Le.bd.ClippingNotOn:
            Me(qe.clippingNotOn);
            break;
          case Le.bd.Disallowed:
            Me(qe.disallowed);
            break;
          case Le.bd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Le.bd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Le.bd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Le.bd.SaveBusy:
            null === (Pe = (Ne = this.deps).onSaveState) || void 0 === Pe || Pe.call(Ne, ee.kind, "busy"), Me(qe.saveBusy);
            break;
          case Le.bd.CloseViewerFirst:
            Me(qe.closeViewerFirst)
        }
      }
      fileReady(ee, Pe) {
        if (!this.deps.canDownload()) return this.saveState(ee, "failed"), void this.deps.notify(iY.e.appCantSave);
        this.deps.download(Pe), this.saveState(ee, "done"), this.deps.notify(ee === Le.jd.Clip ? iY.e.clipSaved : iY.e.recordingSaved)
      }
      failed(ee) {
        this.saveState(ee, "failed"), this.deps.notify(ee === Le.jd.Clip ? iY.e.clipFailed : iY.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(uy.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ee, Pe) {
        var Ne, Me;
        null === (Ne = (Me = this.deps).onSaveState) || void 0 === Ne || Ne.call(Me, ee, Pe)
      }
      set(ee) {
        ee !== this.state && (this.state = ee, this.deps.onState(ee))
      }
    }
    const lt = new TextDecoder;

    function st(ee, Pe, Ne, Me) {
      const qe = [];
      for (let ye = 0; ye < Me; ye++) {
        if (Pe + ly.Fb > Ne) return null;
        const Me = ee.getUint16(Pe, !0);
        if (Pe += ly.Fb, Me !== Le.Tc) {
          if (Pe + Me > Ne) return null;
          qe.push(lt.decode(new Uint8Array(ee.buffer, ee.byteOffset + Pe, Me))), Pe += Me
        } else qe.push(null)
      }
      return Pe === Ne ? qe : null
    }

    function Qt(ee, Pe) {
      let Ne = new DataView(new ArrayBuffer(0)),
        Me = !0;
      const qe = {
        replayFailed: (Pe, Ne, Me) => {
          ee.replayFailed({
            reason: Pe,
            code: Ne,
            version: Me
          })
        },
        replayOption: (Pe, qe, ye, Ye) => {
          const te = function(ee, Pe, Ne, Me) {
            switch (Pe) {
              case Le.md.Cleared:
                return 0 === Me ? null : void 0;
              case Le.md.Text:
                return lt.decode(new Uint8Array(ee.buffer, ee.byteOffset + Ne, Me));
              case Le.md.Int:
                return Me === Int32Array.BYTES_PER_ELEMENT ? ee.getInt32(Ne, !0) : void 0;
              case Le.md.Double:
                return Me === Float64Array.BYTES_PER_ELEMENT ? ee.getFloat64(Ne, !0) : void 0;
              default:
                return
            }
          }(Ne, qe, ye, Ye);
          void 0 !== te ? ee.replayOption({
            key: Pe,
            value: te
          }) : Me = !1
        },
        replayUiEvent: (Pe, qe, ye, Ye, te, le) => {
          const se = function(ee, Pe, Ne, Me, qe, ye, Ye) {
            const te = ye + Ye;
            switch (Pe) {
              case Le.pd.FlyingText: {
                const Ye = st(ee, ye, te, 1);
                return null !== Ye && null !== Ye[0] ? {
                  what: Pe,
                  uP: Ne,
                  hP: Me,
                  angle: qe,
                  contentJson: Ye[0]
                } : null
              }
              case Le.pd.PlayerKilled: {
                const Me = st(ee, ye, te, 3);
                return Me ? {
                  what: Pe,
                  killstreak: Ne,
                  dead: Me[0],
                  killer: Me[1],
                  withItem: Me[2]
                } : null
              }
              case Le.pd.Killfeed: {
                const Ne = st(ee, ye, te, 7);
                return Ne ? {
                  what: Pe,
                  killerId: Ne[0],
                  killerName: Ne[1],
                  killerColour: Ne[2],
                  victimId: Ne[3],
                  victimName: Ne[4],
                  victimColour: Ne[5],
                  withItem: Ne[6]
                } : null
              }
              default:
                return null
            }
          }(Ne, Pe, qe, ye, Ye, te, le);
          null !== se ? ee.replayUiEvent(se) : Me = !1
        },
        replayFilePart: (Ne, qe, ye, Ye) => {
          const te = Pe();
          ye + Ye > te.byteLength ? Me = !1 : ee.filePart(Ne, qe, new Uint8Array(te, ye, Ye).slice())
        },
        replayFileReady: (Pe, Ne, Me, qe) => {
          ee.fileReady({
            save: Pe,
            kind: Ne,
            parts: Me,
            bytes: qe
          })
        },
        recorderEvent: (Pe, Ne, Me) => {
          ee.recorderEvent({
            what: Pe,
            kind: Ne,
            save: Me
          })
        },
        replayOpened: (Pe, Me, qe) => {
          ee.replayOpened(lt.decode(new Uint8Array(Ne.buffer, Ne.byteOffset + Me, qe)))
        }
      };
      return (ee, Pe, ye, Ye) => !(ee < Le.Z.ReplayFailed || ee > Le.Z.RecorderEvent) && (Ne = Pe, Me = !0, (0, he.ie)(ee, Pe, ye, Ye, qe) && Me)
    }

    function xt(ee) {
      let Pe = null;
      const Ne = Qt(ee, (() => {
        if (null === Pe) throw new Error("a recorder event read outside recorderEventReader's call");
        return Pe.buffer
      }));
      return (ee, Me) => {
        Pe = Me;
        try {
          ! function(ee, Pe) {
            const Ne = ee.slice(),
              Me = new DataView(Ne.buffer);
            for (let qe = 0; qe < Ne.byteLength;) {
              if (qe + Le.V > Ne.byteLength) throw new Error(`the recorder module's events end mid-head at ${qe}`);
              const ee = Me.getUint32(qe, !0),
                ye = 65535 & ee,
                Ye = ee >>> 16,
                te = qe + Le.V;
              if (te + Ye > Ne.byteLength || !Pe(ye, Me, te, Ye)) throw new Error(`the recorder module wrote a malformed event ${ye} (${Ye} bytes) at ${qe}`);
              qe = te + (0, Le.Ge)(Ye)
            }
          }(ee, Ne)
        } finally {
          Pe = null
        }
      }
    }
    class Rt {
      constructor(ee, Pe) {
        this.acks = ee, this.handlers = Pe, this.parts = new Map
      }
      onPart(ee, Pe, Ne) {
        let Me = this.parts.get(ee);
        Me || (Me = [], this.parts.set(ee, Me)), Me[Pe] = Ne, this.acks.filePartDone(ee, Pe)
      }
      onReady(ee) {
        var Pe;
        const Ne = null !== (Pe = this.parts.get(ee.save)) && void 0 !== Pe ? Pe : [];
        this.parts.delete(ee.save);
        const Me = function(ee, Pe, Ne) {
          if (ee.length !== Pe) return null;
          let Me = 0;
          for (let Ye = 0; Ye < Pe; Ye++) {
            if (void 0 === ee[Ye]) return null;
            Me += ee[Ye].byteLength
          }
          if (Me !== Ne) return null;
          if (1 === Pe) return ee[0];
          const qe = new Uint8Array(Ne);
          let ye = 0;
          for (const Ye of ee) qe.set(Ye, ye), ye += Ye.byteLength;
          return qe
        }(Ne, ee.parts, ee.bytes);
        this.acks.fileDone(ee.save), null === Me ? this.handlers.fileIncomplete(ee.save, ee.kind) : this.handlers.fileReady(ee.save, ee.kind, Me)
      }
      onDiscarded(ee) {
        this.parts.delete(ee)
      }
    }

    function Lt() {
      return Ne.e(88).then((() => Ne(65722)))
    }
    class mt {
      constructor(ee) {
        var Pe;
        this.deps = ee, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Ne
        } = ee;
        this.recorder = new tt({
          client: Ne,
          live: () => {
            var ee;
            return !0 !== (null === (ee = this.viewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          viewerOpen: ee.viewerOpen,
          notify: ee.notify,
          download: Pe => {
            var Ne;
            null === (Ne = ee.download) || void 0 === Ne || Ne.call(ee, Pe)
          },
          canDownload: null !== (Pe = ee.canDownload) && void 0 !== Pe ? Pe : () => !0,
          onState: ee.onRecorderState,
          onSaveState: ee.onSaveState
        }), this.parts = new Rt(Ne, {
          fileReady: (ee, Pe, Ne) => {
            var Me;
            Pe === Le.jd.Edited ? null === (Me = this.viewer) || void 0 === Me || Me.saveDone(Ne) : this.recorder.fileReady(Pe, Ne)
          },
          fileIncomplete: (ee, Pe) => {
            this.saveFailed(Pe)
          }
        });
        const Me = {
          replayFailed: ee => {
            var Pe;
            null === (Pe = this.viewer) || void 0 === Pe || Pe.onFailed(ee)
          },
          replayOption: Pe => {
            var Ne;
            null === (Ne = ee.onReplayOption) || void 0 === Ne || Ne.call(ee, Pe)
          },
          replayUiEvent: Pe => {
            var Ne;
            null === (Ne = ee.onReplayUiEvent) || void 0 === Ne || Ne.call(ee, Pe)
          },
          filePart: (ee, Pe, Ne) => {
            this.parts.onPart(ee, Pe, Ne)
          },
          fileReady: ee => {
            this.parts.onReady(ee)
          },
          replayOpened: Pe => {
            var Ne;
            null === (Ne = ee.onReplayOpened) || void 0 === Ne || Ne.call(ee, Pe)
          },
          recorderEvent: ee => {
            var Pe;
            switch (ee.what) {
              case Le.bd.FileDiscarded:
                this.parts.onDiscarded(ee.save);
                break;
              case Le.bd.SaveFailed:
                this.saveFailed(ee.kind);
                break;
              case Le.bd.SaveBusy:
                if (null !== (Pe = this.viewer) && void 0 !== Pe && Pe.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ee);
                break;
              default:
                this.recorder.onEvent(ee)
            }
          }
        };
        this.sink = function(ee, Pe) {
          return {
            onReplayEvent: Qt(ee, Pe)
          }
        }(Me, ee.buffer), this.recorderEvents = xt(Me)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ee;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ee = this.deps.loadViewer) && void 0 !== ee ? ee : Lt)().catch((ee => {
          throw this.viewerChunk = null, ee
        })), this.viewerChunk.then((ee => (this.viewer ??= new ee.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ee, Pe;
            null === (ee = (Pe = this.deps).onViewerChange) || void 0 === ee || ee.call(Pe)
          }
        }), this.viewer))))
      }
      activated(ee) {
        this.recorder.activated(ee)
      }
      afterFrame(ee) {
        try {
          ee > 0 && this.recorder.tR()
        } finally {
          var Pe;
          null === (Pe = this.viewer) || void 0 === Pe || Pe.afterFrame()
        }
      }
      end() {
        var ee;
        null === (ee = this.viewer) || void 0 === ee || ee.end()
      }
      saveFailed(ee) {
        var Pe;
        ee === Le.jd.Edited ? null === (Pe = this.viewer) || void 0 === Pe || Pe.saveFailed(!1) : this.recorder.failed(ee)
      }
    }
    var ht = Ne(43698),
      ut = Ne(43713),
      Ht = Ne(7855),
      Xt = Ne(43936);
    class dt {
      constructor(ee) {
        this.deps = ee, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ee, Pe) {
        if (!this.deps.live() || 0 === ee && 0 === Pe) return;
        const Ne = (0, SN.q)(0, performance.now()),
          Me = this.deps.dragScale();
        (0, Xt.f)((() => {
          (0, SN.t)(Le.zb.MouseDown, 0, 0, 0, Ne), (0, SN.t)(Le.zb.MouseMove, 0, ee * Me, Pe * Me, 0), (0, SN.t)(Le.zb.MouseUp, 0, 0, 0, Ne)
        }))
      }
      move(ee) {
        var Pe, Ne;
        this.analogue[0] = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.x) && void 0 !== Pe ? Pe : 0, this.analogue[1] = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.y) && void 0 !== Ne ? Ne : 0, this.send()
      }
      holdVertical(ee, Pe) {
        const Ne = "freeCamUp" === ee ? he.Zb.Up : he.Zb.Down;
        this.keys = Pe ? this.keys | Ne : this.keys & ~Ne, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ee = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ee && !(0, he.Be)(ee, 0, this.analogue, this.keys)
      }
    }
    var Vt = Ne(6606),
      Ft = Ne(1150),
      St = Ne(99),
      Zt = Ne(13033),
      jt = Ne(38824),
      Kt = Ne(12884),
      zt = Ne(5858);

    function Wt() {
      const ee = cN.d.get("clientEscMenuOptions"),
        Pe = (0, Ft.p)(ee);
      return {
        mouse: (0, St.isMobile)() ? Pe : ee.mouseSensitivity,
        touch: Pe,
        fovPercent: (0, Ft.j)(ee)
      }
    }

    function kt() {
      const ee = (0, Zt.e)(),
        Pe = Wt().mouse;
      return Pe > 0 ? ee / Pe : 1
    }

    function Dt(ee) {
      const Pe = () => {
        ee.setSoundPrefs(cN.d.get("soundVolume"), cN.d.get("soundOnFromAd"))
      };
      let Ne = null;
      const Me = () => {
        const {
          showFog: Pe,
          enableLighting: Me,
          fogChunkDistance: qe,
          chunkFadeIn: ye
        } = cN.d.get("clientEscMenuOptions"), Ye = {
          showFog: Pe,
          lighting: Me,
          fogChunks: qe,
          chunkFade: ye,
          cellLight: (0, Vt.i)("cellLight") ? (0, Vt.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Ne && (0, Le.se)(Ne) === (0, Le.se)(Ye) && Ne.fogChunks === qe || (Ne = Ye, ee.setEnvPrefs(Ne))
      };
      let qe = null;
      const Ye = () => {
        const Pe = function() {
          const ee = cN.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: cN.d.get("areNametagsHidden"),
            crouchToggle: ee.crouchIsToggle,
            bhopDisabled: ee.disableBunnyHopping,
            disableBobbing: ee.disableBobbing,
            ezTowering: ee.ezTowering,
            ezBridging: ee.ezBridging,
            showChunkBorders: ee.showChunkBorders,
            touchWalk: !(0, Kt.d)(),
            edgeGuard: ee.touchEdgeGuard,
            nametagCutDistance: (0, jt.d)(),
            plainOthers: (0, zt.k)()
          }
        }();
        (0, ye.dd)(qe, Pe) || (qe = Pe, ee.setUiPrefs(Pe))
      };
      let le = null;
      const se = () => {
        const Pe = Wt();
        (0, ye.dd)(le, Pe) || (le = Pe, ee.setLookPrefs(Pe))
      };
      Pe(), Me(), Ye(), se();
      const Qe = [(0, te.m)("appManagerUpdated|soundVolume", Pe), (0, te.m)("appManagerUpdated|soundOnFromAd", Pe), (0, te.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        Me(), Ye(), se()
      })), (0, te.m)(Kt.b, Ye), (0, te.m)("appManagerUpdated|enabledDebugFeatures", Me), (0, te.m)("appManagerUpdated|areNametagsHidden", Ye), (0, te.m)("appManagerUpdated|showDistantNametags", Ye), (0, Ft.q)(se)];
      return () => {
        for (const ee of Qe) ee()
      }
    }
    var Jt = Ne(43904),
      vt = Ne(43913);
    var pt = (0, vt.c)("lend"),
      At = (0, vt.c)("starting"),
      nt = (0, vt.c)("generation"),
      Ut = (0, vt.c)("end");
    class wt {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, Ut, {
          value: Et
        }), Object.defineProperty(this, pt, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, At, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nt, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Jt.c)(this, pt)[pt] || (0, Jt.c)(this, At)[At]
      }
      async start(ee) {
        if (this.active) return "busy";
        const Pe = (0, Jt.c)(this, nt)[nt];
        (0, Jt.c)(this, At)[At] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Jt.c)(this, At)[At] = !1
        }
        if (Pe !== (0, Jt.c)(this, nt)[nt]) return "refused";
        const Ne = this.deps.beginSave();
        if (!Ne) return "refused";
        const Me = Number(BigInt.asUintN(32, ee)),
          qe = Number(BigInt.asUintN(32, ee >> 32n));
        let ye = "refused";
        return this.deps.recorderCall(((ee, Pe) => {
          const Ye = Ne.editState,
            te = ee.stage(Ye.length);
          0 !== te ? (new Uint8Array(Pe.buffer, te, Ye.length).set(Ye), ee.YNe(Ne.headLen, Me, qe) && (ye = "sealing")) : ye = "tooLarge"
        }), !0), "sealing" !== ye ? (Ne.end(), ye) : ((0, Jt.c)(this, pt)[pt] = Ne, "sealing")
      }
      beforeRecorderStep() {
        const ee = (0, Jt.c)(this, pt)[pt];
        if (!ee) return null;
        let Pe = -1,
          Ne = 0;
        if (!this.deps.recorderCall((ee => {
            Pe = ee.tNe(), Pe > 0 && (Ne = ee.lNe())
          }))) return (0, Jt.c)(this, Ut)[Ut](ee, "stopped");
        if (Pe < 0) return (0, Jt.c)(this, Ut)[Ut](ee, "read");
        if (0 === Pe) return null;
        const Me = ee.head(Ne, Pe);
        let qe = !1;
        if (Me && this.deps.recorderCall(((ee, Ne) => {
            const ye = ee.stage(Pe);
            0 !== ye && (new Uint8Array(Ne.buffer, ye, Pe).set(Me), qe = !0)
          }), !0), qe) return null;
        const ye = ee.givenUp();
        this.deps.recorderCall((ee => {
          ee.sNe()
        }));
        const Ye = (0, Jt.c)(this, Ut)[Ut](ee, ye ? "givenUp" : "stopped");
        return ye && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Ye
      }
      stop() {
        (0, Jt.c)(this, nt)[nt]++;
        const ee = (0, Jt.c)(this, pt)[pt];
        ee && (this.deps.recorderCall((ee => {
          ee.sNe()
        })), (0, Jt.c)(this, Ut)[Ut](ee, "stopped"))
      }
    }

    function Et(ee, Pe) {
      return (0, Jt.c)(this, pt)[pt] = null, ee.end(), Pe
    }

    function Tt(ee, Pe) {
      const Ne = new Uint8Array(4),
        Me = new DataView(Ne.buffer);
      return Me.setUint8(0, ee ? 1 : 0), Me.setUint16(2, Math.max(0, Math.min(65535, Math.round(Pe))), !0), Ne
    }

    function ot(ee, Pe) {
      return ee > function(ee) {
        return 16777216 + 314572.8 * Math.max(0, ee)
      }(Pe) + 33554432
    }
    let gt = null;

    function Gt(ee) {
      return gt ??= async function(ee) {
        const Pe = ee.loadInFlight();
        Pe && await Pe.catch((() => {}));
        if (ee.trapped()) return "trapped";
        if (ee.busy() || !ot(ee.memoryBytes(), ee.clipSeconds())) return "Ax";
        ee.unload();
        let Ne = !1;
        try {
          Ne = await ee.load()
        } catch {
          Ne = !1
        }
        if (!Ne) return ee.trapped() ? "trapped" : ee.DL() ? "DL" : "failed";
        return "recycled"
      }(ee).finally((() => {
        gt = null
      })), gt
    }
    const rt = "Replay recording couldn't load, so try again.",
      Bt = "Replay recording stopped working, so reload the page to record replays again.",
      Ct = new Set([Le.dd.ToggleRecording, Le.dd.SaveClip]);
    let ft = 0;
    const It = new WeakSet;
    var it = (0, vt.c)("bindings"),
      Ot = (0, vt.c)("module"),
      ct = (0, vt.c)("memory"),
      bt = (0, vt.c)("trapped"),
      el = (0, vt.c)("busyAtStep"),
      Pl = (0, vt.c)("DL"),
      Nl = (0, vt.c)("recycleDue"),
      Ml = (0, vt.c)("loading"),
      ql = (0, vt.c)("generation"),
      yl = (0, vt.c)("viewDrawn"),
      Yl = (0, vt.c)("refusedByGame"),
      tl = (0, vt.c)("loadedAhead"),
      ll = (0, vt.c)("clip"),
      sl = (0, vt.c)("session"),
      Ql = (0, vt.c)("control"),
      xl = (0, vt.c)("deferred"),
      Rl = (0, vt.c)("coreU8"),
      Ll = (0, vt.c)("coreU32"),
      ml = (0, vt.c)("moduleU8"),
      hl = (0, vt.c)("edited"),
      ul = (0, vt.c)("sendSession"),
      Hl = (0, vt.c)("checkNotInEvents"),
      Xl = (0, vt.c)("clipping"),
      dl = (0, vt.c)("busy"),
      Vl = (0, vt.c)("useHeldClipping"),
      Fl = (0, vt.c)("loadAhead"),
      Sl = (0, vt.c)("reportLoad"),
      Zl = (0, vt.c)("unloadOvertaken"),
      jl = (0, vt.c)("dropLoadAhead"),
      Kl = (0, vt.c)("use"),
      zl = (0, vt.c)("ensureLoaded"),
      Wl = (0, vt.c)("loadOnce"),
      kl = (0, vt.c)("recycleAfterStep"),
      Dl = (0, vt.c)("settleRecycle"),
      Jl = (0, vt.c)("load"),
      vl = (0, vt.c)("attach"),
      pl = (0, vt.c)("resendHeld"),
      Al = (0, vt.c)("recycle"),
      nl = (0, vt.c)("send"),
      Ul = (0, vt.c)("unload"),
      wl = (0, vt.c)("moduleGone"),
      El = (0, vt.c)("dropModule"),
      Tl = (0, vt.c)("coreBytes"),
      ol = (0, vt.c)("coreWords"),
      gl = (0, vt.c)("moduleBytes"),
      Gl = (0, vt.c)("loadFailed"),
      rl = (0, vt.c)("call"),
      Bl = (0, vt.c)("guard"),
      Cl = (0, vt.c)("trapOn");
    class fl {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, Cl, {
          value: Ss
        }), Object.defineProperty(this, Bl, {
          value: Fs
        }), Object.defineProperty(this, rl, {
          value: Vs
        }), Object.defineProperty(this, Gl, {
          value: ds
        }), Object.defineProperty(this, gl, {
          value: Xs
        }), Object.defineProperty(this, ol, {
          value: Hs
        }), Object.defineProperty(this, Tl, {
          value: us
        }), Object.defineProperty(this, El, {
          value: hs
        }), Object.defineProperty(this, wl, {
          value: ms
        }), Object.defineProperty(this, Ul, {
          value: Ls
        }), Object.defineProperty(this, nl, {
          value: Rs
        }), Object.defineProperty(this, Al, {
          value: xs
        }), Object.defineProperty(this, pl, {
          value: Qs
        }), Object.defineProperty(this, vl, {
          value: ss
        }), Object.defineProperty(this, Jl, {
          value: ls
        }), Object.defineProperty(this, Dl, {
          value: ts
        }), Object.defineProperty(this, kl, {
          value: Ys
        }), Object.defineProperty(this, Wl, {
          value: ys
        }), Object.defineProperty(this, zl, {
          value: qs
        }), Object.defineProperty(this, Kl, {
          value: Ms
        }), Object.defineProperty(this, jl, {
          value: Ns
        }), Object.defineProperty(this, Zl, {
          value: Ps
        }), Object.defineProperty(this, Sl, {
          value: es
        }), Object.defineProperty(this, Fl, {
          value: bl
        }), Object.defineProperty(this, Vl, {
          value: al
        }), Object.defineProperty(this, dl, {
          value: cl
        }), Object.defineProperty(this, Xl, {
          value: Ol
        }), Object.defineProperty(this, Hl, {
          value: il
        }), Object.defineProperty(this, ul, {
          value: Il
        }), Object.defineProperty(this, it, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ot, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ct, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bt, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, el, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Pl, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Nl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ml, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ql, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, yl, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Yl, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tl, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ll, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ql, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ll, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ml, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hl, {
          writable: !0,
          value: void 0
        }), (0, Jt.c)(this, hl)[hl] = new wt({
          ensureLoaded: () => (0, Jt.c)(this, zl)[zl]("edited"),
          recorderCall: (ee, Pe) => {
            Pe && (0, Jt.c)(this, Hl)[Hl]("an edited save's stage");
            const Ne = (0, Jt.c)(this, rl)[rl](((Pe, Ne) => (ee(Pe, Ne), !0)));
            return null !== Ne && void 0 !== Ne && Ne
          },
          beginSave: ee.beginSave,
          givenUp: ee.givenUp
        })
      }
      get active() {
        return null !== (0, Jt.c)(this, Ot)[Ot]
      }
      get trapped() {
        return (0, Jt.c)(this, bt)[bt]
      }
      get busy() {
        return (0, Jt.c)(this, el)[el]
      }
      get loading() {
        return null !== (0, Jt.c)(this, Ml)[Ml]
      }
      prefetch() {
        (0, Jt.c)(this, Pl)[Pl] || (0, Jt.c)(this, bt)[bt] || (0, Jt.c)(this, Ot)[Ot] || (0, Jt.c)(this, Ml)[Ml] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Jt.c)(this, yl)[yl] = !0, (0, Jt.c)(this, Vl)[Vl]("clip")
      }
      gateOpened() {
        (0, Jt.c)(this, Yl)[Yl] && (0, Jt.c)(this, Vl)[Vl]("gate")
      }
      gateClosed() {
        (0, Jt.c)(this, jl)[jl]()
      }
      prefs(ee, Pe) {
        (0, Jt.c)(this, ll)[ll] = {
          on: ee,
          seconds: Pe
        }, (0, Jt.c)(this, nl)[nl](Le.$c.Prefs, Tt(ee, Pe)), ee || (0, Jt.c)(this, jl)[jl](), (0, Jt.c)(this, Vl)[Vl]("clip")
      }
      control(ee) {
        const Pe = function(ee) {
          return new Uint8Array([ee, 0, 0, 0])
        }(ee);
        if (Ct.has(ee)) {
          if (!(0, Jt.c)(this, bt)[bt]) return (0, Jt.c)(this, Ot)[Ot] ? void(0, Jt.c)(this, nl)[nl](Le.$c.Control, Pe) : ((0, Jt.c)(this, Ql)[Ql] = Pe, void(0, Jt.c)(this, Kl)[Kl]("press"));
          this.deps.failed(Bt)
        } else(0, Jt.c)(this, Pl)[Pl] || this.deps.coreCommand(Le.$c.Control, Pe)
      }
      session(ee) {
        (0, Jt.c)(this, sl)[sl] = ee, (0, Jt.c)(this, ul)[ul](ee)
      }
      filePartDone(ee, Pe) {
        (0, Jt.c)(this, nl)[nl](Le.$c.FilePartDone, function(ee, Pe) {
          const Ne = new Uint8Array(8),
            Me = new DataView(Ne.buffer);
          return Me.setUint32(0, ee, !0), Me.setUint32(4, Pe, !0), Ne
        }(ee, Pe))
      }
      fileDone(ee) {
        return (0, Jt.c)(this, nl)[nl](Le.$c.FileDone, function(ee) {
          const Pe = new Uint8Array(4);
          return new DataView(Pe.buffer).setUint32(0, ee, !0), Pe
        }(ee)), (0, Jt.c)(this, kl)[kl]()
      }
      saveEdited(ee) {
        return (0, Jt.c)(this, Hl)[Hl]("saveEdited"), (0, Jt.c)(this, hl)[hl].start(ee)
      }
      afterFrame() {
        if (!(0, Jt.c)(this, Ot)[Ot]) return;
        "read" === (0, Jt.c)(this, hl)[hl].beforeRecorderStep() && (0, Jt.c)(this, kl)[kl]();
        const ee = (0, Jt.c)(this, Nl)[Nl];
        (0, Jt.c)(this, Nl)[Nl] = null;
        const Pe = (0, Jt.c)(this, Ot)[Ot],
          Ne = (0, Jt.c)(this, ct)[ct];
        if (!Pe || !Ne) return void(null === ee || void 0 === ee || ee.resolve((0, Jt.c)(this, bt)[bt] ? "trapped" : "Ax"));
        const {
          core: Me
        } = this.deps, qe = Me.kee(2);
        let ye, Ye, te, le, se = 0,
          Qe = 0;
        if (0 !== qe) {
          var xe, Re;
          const ee = (0, Jt.c)(this, ol)[ol]();
          se = null !== (xe = ee[qe >>> 2]) && void 0 !== xe ? xe : 0, Qe = null !== (Re = ee[1 + (qe >>> 2)]) && void 0 !== Re ? Re : 0
        }
        try {
          if (Qe > 0) {
            const ee = Pe.feed(Qe);
            0 !== ee && (0, Jt.c)(this, gl)[gl](Ne).set((0, Jt.c)(this, Tl)[Tl]().subarray(se, se + Qe), ee)
          }
          ye = Pe.step(), Ye = Pe.LNe(), te = Pe.mNe(), le = Pe.hNe()
        } catch (me) {
          if (!(0, Jt.c)(this, Cl)[Cl](me)) throw null === ee || void 0 === ee || ee.resolve("Ax"), me;
          return void(null === ee || void 0 === ee || ee.resolve("trapped"))
        }
        if (ye > 0) {
          const ee = Me.zee(2, ye);
          0 !== ee && (0, Jt.c)(this, Tl)[Tl]().set((0, Jt.c)(this, gl)[gl](Ne).subarray(Ye, Ye + ye), ee)
        }
        if (te > 0) {
          (0, Jt.c)(this, xl)[xl] = [];
          try {
            this.deps.events(new Uint8Array(Ne.buffer, le, te), Ne)
          } catch (me) {
            throw null === ee || void 0 === ee || ee.resolve("Ax"), me
          } finally {
            const ee = (0, Jt.c)(this, xl)[xl];
            (0, Jt.c)(this, xl)[xl] = null;
            for (const [Pe, Ne] of ee)(0, Jt.c)(this, nl)[nl](Pe, Ne)
          }
        }
        const Le = (0, Jt.c)(this, dl)[dl]();
        if (!(0, Jt.c)(this, Xl)[Xl]() && !Le) return (0, Jt.c)(this, Ul)[Ul](), void(null === ee || void 0 === ee || ee.resolve("Ax"));
        Le !== (0, Jt.c)(this, el)[el] && null !== (0, Jt.c)(this, Ot)[Ot] && ((0, Jt.c)(this, el)[el] = Le, this.deps.busyOrModuleChanged()), null === ee || void 0 === ee || ee.resolve((0, Jt.c)(this, Al)[Al]())
      }
      dispose() {
        (0, Jt.c)(this, Pl)[Pl] = !0, (0, Jt.c)(this, Ul)[Ul]()
      }
    }

    function Il(ee) {
      (0, Jt.c)(this, nl)[nl](Le.$c.Session, function(ee) {
        const Pe = new TextEncoder,
          Ne = Pe.encode(ee.game).subarray(0, 65535),
          Me = Pe.encode(ee.lobby).subarray(0, 65535),
          qe = new Uint8Array(22 + Ne.length + 2 + Me.length),
          ye = new DataView(qe.buffer);
        ye.setFloat64(0, ee.unixMs, !0), ye.setBigUint64(8, BigInt.asUintN(64, ee.session), !0), ye.setUint8(16, ee.lobbyType);
        let Ye = 20;
        for (const te of [Ne, Me]) ye.setUint16(Ye, te.length, !0), qe.set(te, Ye + 2), Ye += 2 + te.length;
        return qe
      }({
        ...ee,
        unixMs: this.deps.unixNow()
      }))
    }

    function il(ee) {
      false
    }

    function Ol() {
      var ee, Pe;
      return null !== (ee = null === (Pe = (0, Jt.c)(this, ll)[ll]) || void 0 === Pe ? void 0 : Pe.on) && void 0 !== ee && ee
    }

    function cl() {
      const ee = (0, Jt.c)(this, Ot)[Ot];
      let Pe = !0;
      if (ee) try {
        Pe = ee.busy()
      } catch (Ne) {
        if (!(0, Jt.c)(this, Cl)[Cl](Ne)) throw Ne
      }
      return Pe || (0, Jt.c)(this, hl)[hl].active
    }

    function al(ee) {
      (0, Jt.c)(this, Xl)[Xl]() && ((0, Jt.c)(this, yl)[yl] ? (0, Jt.c)(this, Kl)[Kl](ee) : (0, Jt.c)(this, Fl)[Fl]())
    }

    function bl() {
      if ((0, Jt.c)(this, tl)[tl] || (0, Jt.c)(this, Pl)[Pl] || (0, Jt.c)(this, bt)[bt] || (0, Jt.c)(this, Ot)[Ot] || (0, Jt.c)(this, Ml)[Ml] || !this.deps.loadsAhead()) return;
      (0, Jt.c)(this, tl)[tl] = !0;
      const ee = (0, Jt.c)(this, ql)[ql],
        Pe = ++ft,
        Ne = performance.now();
      this.deps.load().then((Me => {
        (0, Jt.c)(this, Sl)[Sl](Me, "clip", "loading", Ne), ee !== (0, Jt.c)(this, ql)[ql] && (0, Jt.c)(this, Zl)[Zl](Pe)
      }), (ee => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", ee)
      }))
    }

    function es(ee, Pe, Ne, Me) {
      try {
        const qe = ee.QNe();
        if ("object" !== typeof qe || null === qe || It.has(qe)) return;
        It.add(qe), this.deps.loaded(Pe, Ne, performance.now() - Me)
      } catch (qe) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", qe)
      }
    }

    function Ps(ee) {
      ee === ft && this.deps.unload()
    }

    function Ns() {
      !(0, Jt.c)(this, tl)[tl] || (0, Jt.c)(this, Ot)[Ot] || (0, Jt.c)(this, Ml)[Ml] || (0, Jt.c)(this, Ul)[Ul]()
    }
    async function Ms(ee) {
      if (!(0, Jt.c)(this, Pl)[Pl]) return this.deps.allowed() ? void await (0, Jt.c)(this, zl)[zl](ee) : ((0, Jt.c)(this, Ql)[Ql] = null, void((0, Jt.c)(this, Yl)[Yl] = !0));
      (0, Jt.c)(this, Ql)[Ql] = null
    }

    function qs(ee) {
      return (0, Jt.c)(this, bt)[bt] || (0, Jt.c)(this, Pl)[Pl] ? Promise.resolve(!1) : (0, Jt.c)(this, Ot)[Ot] ? Promise.resolve(!0) : ((0, Jt.c)(this, Yl)[Yl] = !1, (0, Jt.c)(this, Ml)[Ml] ??= (0, Jt.c)(this, Wl)[Wl](ee), (0, Jt.c)(this, Ml)[Ml])
    }
    async function ys(ee) {
      let Pe = !1;
      try {
        return Pe = await (0, Jt.c)(this, Jl)[Jl](ee), Pe
      } finally {
        Pe || ((0, Jt.c)(this, Ql)[Ql] = null), (0, Jt.c)(this, Ml)[Ml] = null
      }
    }

    function Ys() {
      if (!(0, Jt.c)(this, Ot)[Ot]) return Promise.resolve((0, Jt.c)(this, bt)[bt] ? "trapped" : "Ax");
      if (!(0, Jt.c)(this, Nl)[Nl]) {
        let ee = () => {};
        const Pe = new Promise((Pe => {
          ee = Pe
        }));
        (0, Jt.c)(this, Nl)[Nl] = {
          promise: Pe,
          resolve: ee
        }
      }
      return (0, Jt.c)(this, Nl)[Nl].promise
    }

    function ts(ee) {
      const Pe = (0, Jt.c)(this, Nl)[Nl];
      (0, Jt.c)(this, Nl)[Nl] = null, null === Pe || void 0 === Pe || Pe.resolve(ee)
    }
    async function ls(ee) {
      let Pe = (0, Jt.c)(this, it)[it];
      if (!Pe) {
        const Ne = (0, Jt.c)(this, ql)[ql],
          qe = ++ft,
          ye = (0, Jt.c)(this, yl)[yl] ? "in_game" : "loading",
          Ye = performance.now();
        try {
          Pe = await this.deps.load()
        } catch (Me) {
          return Ne === (0, Jt.c)(this, ql)[ql] && await (0, Jt.c)(this, Gl)[Gl](Me), !1
        }
        if ((0, Jt.c)(this, Sl)[Sl](Pe, ee, ye, Ye), Ne !== (0, Jt.c)(this, ql)[ql]) return (0, Jt.c)(this, Zl)[Zl](qe), !1;
        const te = Pe,
          le = (0, Jt.c)(this, Bl)[Bl]((() => te.wee()));
        if (void 0 === le) return !1;
        const se = this.deps.core.Eee();
        if (le !== se) return await (0, Jt.c)(this, Gl)[Gl](new Error(`recorder port version ${le}, the core's ${se}`)), !1;
        (0, Jt.c)(this, it)[it] = Pe
      }
      const Ne = Pe;
      try {
        if (!(0, Jt.c)(this, Bl)[Bl]((() => ((0, Jt.c)(this, Ot)[Ot] = new Ne.RNe, (0, Jt.c)(this, ct)[ct] = Ne.QNe(), !0)))) return !1;
        (0, Jt.c)(this, pl)[pl]();
        const ee = (0, Jt.c)(this, Ql)[Ql];
        return (0, Jt.c)(this, Ql)[Ql] = null, ee && (0, Jt.c)(this, nl)[nl](Le.$c.Control, ee), (0, Jt.c)(this, vl)[vl]()
      } catch (Me) {
        return (0, Jt.c)(this, Ul)[Ul](), await (0, Jt.c)(this, Gl)[Gl](Me), !1
      }
    }

    function ss() {
      return this.deps.core.Wee(0), 1 === this.deps.core.Wee(1) || ((0, Jt.c)(this, Ul)[Ul](), this.deps.failed(rt), !1)
    }

    function Qs() {
      (0, Jt.c)(this, ll)[ll] && (0, Jt.c)(this, nl)[nl](Le.$c.Prefs, Tt((0, Jt.c)(this, ll)[ll].on, (0, Jt.c)(this, ll)[ll].seconds)), (0, Jt.c)(this, sl)[sl] && (0, Jt.c)(this, ul)[ul]((0, Jt.c)(this, sl)[sl])
    }

    function xs() {
      return Gt({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = (0, Jt.c)(this, ll)[ll]) || void 0 === Pe ? void 0 : Pe.seconds) && void 0 !== ee ? ee : 0
        },
        trapped: () => (0, Jt.c)(this, bt)[bt],
        busy: () => (0, Jt.c)(this, dl)[dl](),
        loadInFlight: () => (0, Jt.c)(this, Ml)[Ml],
        DL: () => (0, Jt.c)(this, Pl)[Pl],
        unload: () => {
          (0, Jt.c)(this, Ul)[Ul]()
        },
        load: () => (0, Jt.c)(this, zl)[zl]("recycle")
      })
    }

    function Rs(ee, Pe) {
      (0, Jt.c)(this, xl)[xl] ? (0, Jt.c)(this, xl)[xl].push([ee, Pe]): (0, Jt.c)(this, rl)[rl](((Ne, Me) => {
        const qe = Ne.xNe(Pe.length);
        0 !== qe && (new Uint8Array(Me.buffer, qe, Pe.length).set(Pe), Ne.command(ee, Pe.length))
      }))
    }

    function Ls() {
      (0, Jt.c)(this, ql)[ql]++, (0, Jt.c)(this, tl)[tl] = !1, (0, Jt.c)(this, Dl)[Dl]("Ax"), (0, Jt.c)(this, hl)[hl].stop(), this.deps.core.Wee(0), (0, Jt.c)(this, El)[El](), (0, Jt.c)(this, bt)[bt] || ((0, Jt.c)(this, it)[it] = null, this.deps.unload()), (0, Jt.c)(this, wl)[wl]()
    }

    function ms() {
      (0, Jt.c)(this, el)[el] = !1, this.deps.busyOrModuleChanged()
    }

    function hs() {
      (0, Jt.c)(this, rl)[rl]((ee => {
        ee.free()
      })), (0, Jt.c)(this, Ot)[Ot] = null, (0, Jt.c)(this, ct)[ct] = null, (0, Jt.c)(this, ml)[ml] = null
    }

    function us() {
      var ee;
      const Pe = this.deps.coreBuffer();
      return (null === (ee = (0, Jt.c)(this, Rl)[Rl]) || void 0 === ee ? void 0 : ee.buffer) !== Pe && ((0, Jt.c)(this, Rl)[Rl] = new Uint8Array(Pe)), (0, Jt.c)(this, Rl)[Rl]
    }

    function Hs() {
      var ee;
      const Pe = this.deps.coreBuffer();
      return (null === (ee = (0, Jt.c)(this, Ll)[Ll]) || void 0 === ee ? void 0 : ee.buffer) !== Pe && ((0, Jt.c)(this, Ll)[Ll] = new Uint32Array(Pe, 0, Pe.byteLength >>> 2)), (0, Jt.c)(this, Ll)[Ll]
    }

    function Xs(ee) {
      var Pe;
      const Ne = ee.buffer;
      return (null === (Pe = (0, Jt.c)(this, ml)[ml]) || void 0 === Pe ? void 0 : Pe.buffer) !== Ne && ((0, Jt.c)(this, ml)[ml] = new Uint8Array(Ne)), (0, Jt.c)(this, ml)[ml]
    }
    async function ds(ee) {
      await this.deps.staleOr(ee, (() => {
        this.deps.failed(rt)
      }))
    }

    function Vs(ee) {
      const Pe = (0, Jt.c)(this, Ot)[Ot],
        Ne = (0, Jt.c)(this, ct)[ct];
      if (Pe && Ne) return (0, Jt.c)(this, Bl)[Bl]((() => ee(Pe, Ne)))
    }

    function Fs(ee) {
      if (!(0, Jt.c)(this, bt)[bt]) try {
        return ee()
      } catch (Pe) {
        if (!(0, Jt.c)(this, Cl)[Cl](Pe)) throw Pe;
        return
      }
    }

    function Ss(ee) {
      return ee instanceof WebAssembly.RuntimeError && ((0, Jt.c)(this, bt)[bt] = !0, (0, Jt.c)(this, Ot)[Ot] = null, (0, Jt.c)(this, ct)[ct] = null, (0, Jt.c)(this, ml)[ml] = null, (0, Jt.c)(this, it)[it] = null, (0, Jt.c)(this, Ql)[Ql] = null, (0, Jt.c)(this, wl)[wl](), (0, Jt.c)(this, Dl)[Dl]("trapped"), this.deps.core.Wee(0), (0, Jt.c)(this, hl)[hl].stop(), this.deps.crash(this.deps.markTrapped(ee)), this.deps.failed(Bt), !0)
    }
    var Zs = Ne(54983);
    const Ks = new Map([
      ["skyblock", () => Ne.e(72).then((() => Ne(65882)))]
    ]);

    function zs(ee) {
      const Pe = Ks.get(ee);
      return Pe ? Pe().then((() => {
        const Pe = (0, Zs.c)(ee);
        if (!Pe) throw new Error(`${ee}'s replay hook module registered no hook`);
        return Pe
      })) : null
    }
    class Ws {
      constructor(ee) {
        this.deps = ee, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ee) {
        if (this.pending.clear(), ee === this.game && null !== this.hook) return void(this.all = !0);
        const Pe = ++this.generation;
        this.game = ee, this.hook = null, this.all = !1;
        const Ne = this.deps.loadHook(ee);
        null === Ne || void 0 === Ne || Ne.then((ee => {
          Pe === this.generation && (this.hook = ee, this.all = !0)
        }), (ee => {
          Pe === this.generation && this.deps.onError(ee)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ee) {
        null === this.hook || this.all || this.pending.set(ee, !0)
      }
      entityInfoChanged(ee) {
        null === this.hook || this.all || this.pending.has(ee) || this.pending.set(ee, !1)
      }
      flush(ee) {
        const {
          hook: Pe
        } = this;
        if (null === Pe || !ee || !this.all && 0 === this.pending.size) return;
        const Ne = this.deps.cmd();
        if (null === Ne) return;
        const {
          api: Me
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ee,
            count: Pe
          } = ey(Me, this.ids);
          this.ids = ee;
          for (let Ne = 0; Ne < Pe; Ne++) this.pending.set(ee[Ne], !0)
        }
        const qe = this.ids = Py(this.ids, this.pending.size);
        let ye = 0;
        for (const se of this.pending.keys()) qe[ye++] = se;
        const Ye = [],
          te = Ny(Me, qe, ye, ((ee, Pe) => {
            null !== Pe && Ye.push({
              serverId: ee,
              info: Pe,
              spawned: !0 === this.pending.get(ee)
            })
          }));
        if (te) {
          this.pending.clear();
          for (const {
              serverId: ee,
              info: Me,
              spawned: qe
            }
            of Ye) try {
            Pe(Me, {
              setFacingTolerance: Pe => {
                null === Pe && qe || Sq(Ne, ee, Pe) || this.pending.set(ee, qe)
              }
            })
          } catch (le) {
            this.deps.onError(le)
          }
        }
      }
    }
    var ks = (0, vt.c)("bindings"),
      Ds = (0, vt.c)("module"),
      vs = (0, vt.c)("memory"),
      ps = (0, vt.c)("trapped"),
      As = (0, vt.c)("generation"),
      ns = (0, vt.c)("loading"),
      Us = (0, vt.c)("lend"),
      ws = (0, vt.c)("givenUp"),
      Es = (0, vt.c)("afterSave"),
      Ts = (0, vt.c)("opens"),
      os = (0, vt.c)("saveAskedAt"),
      gs = (0, vt.c)("unload"),
      Gs = (0, vt.c)("dropModule"),
      rs = (0, vt.c)("loadFailed"),
      Bs = (0, vt.c)("saveReadsBody"),
      Cs = (0, vt.c)("command"),
      fs = (0, vt.c)("call"),
      Is = (0, vt.c)("guard"),
      is = (0, vt.c)("trapOn");
    class Os {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, is, {
          value: qQ
        }), Object.defineProperty(this, Is, {
          value: MQ
        }), Object.defineProperty(this, fs, {
          value: NQ
        }), Object.defineProperty(this, Cs, {
          value: PQ
        }), Object.defineProperty(this, Bs, {
          get: eQ,
          set: void 0
        }), Object.defineProperty(this, rs, {
          value: bs
        }), Object.defineProperty(this, Gs, {
          value: as
        }), Object.defineProperty(this, gs, {
          value: cs
        }), Object.defineProperty(this, ks, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ds, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ps, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, As, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ns, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Us, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ws, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Es, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ts, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, os, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Jt.c)(this, Ds)[Ds] && null === (0, Jt.c)(this, Es)[Es]
      }
      async open(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Jt.c)(this, ps)[ps]) return Le.id.ModuleTrap;
        let Me = (0, Jt.c)(this, ks)[ks];
        if (!Me) {
          const ee = (0, Jt.c)(this, As)[As];
          (0, Jt.c)(this, ns)[ns]++;
          try {
            Me = await this.deps.load()
          } catch (ye) {
            return (0, Jt.c)(this, ns)[ns]--, ee !== (0, Jt.c)(this, As)[As] ? "stopped" : (0, Jt.c)(this, rs)[rs](ye, Pe)
          }
          if ((0, Jt.c)(this, ns)[ns]--, ee !== (0, Jt.c)(this, As)[As]) return (0, Jt.c)(this, ks)[ks] || 0 !== (0, Jt.c)(this, ns)[ns] || (0, Jt.c)(this, ps)[ps] || this.deps.unload(), "stopped";
          if ((0, Jt.c)(this, ps)[ps]) return Le.id.ModuleTrap;
          const Ne = Me.wee(),
            qe = this.deps.core.Eee();
          if (Ne !== qe) return (0, Jt.c)(this, rs)[rs](new Error(`replay port version ${Ne}, the core's ${qe}`), Pe);
          (0, Jt.c)(this, ks)[ks] = Me
        }
        if (!(0, Jt.c)(this, Ds)[Ds]) {
          const ee = Me;
          if (!(0, Jt.c)(this, Is)[Is]((() => {
              (0, Jt.c)(this, Ds)[Ds] = new ee.uNe, (0, Jt.c)(this, vs)[vs] = ee.HNe()
            }))) return Le.id.ModuleTrap
        }
        let qe = !1;
        return (0, Jt.c)(this, fs)[fs](((Pe, Me) => {
          null !== (0, Jt.c)(this, Es)[Es] && Pe.step(0, 0);
          const ye = Pe.stage(ee.length);
          0 !== ye && (new Uint8Array(Me.buffer, ye, ee.length).set(ee), Pe.open(), null !== Ne && Pe.XNe(Ne), (0, Jt.c)(this, ws)[ws] = (0, Jt.c)(this, Us)[Us], (0, Jt.c)(this, Es)[Es] = null, (0, Jt.c)(this, Ts)[Ts]++, qe = !0)
        })) ? qe ? "opening" : Le.id.TooLarge : Le.id.ModuleTrap
      }
      beforeFrame(ee) {
        const Pe = (0, Jt.c)(this, Ds)[Ds],
          Ne = (0, Jt.c)(this, vs)[vs];
        if (!Pe || !Ne || null !== (0, Jt.c)(this, Es)[Es]) return;
        const {
          core: Me
        } = this.deps, qe = Me.nee(ee);
        if (qe < 0) return;
        const ye = Math.floor(qe);
        let Ye, te;
        try {
          Ye = Pe.step(ye, qe - ye), te = Pe.LNe()
        } catch (se) {
          return void(0, Jt.c)(this, is)[is](se)
        }
        const le = Me.zee(1, Ye);
        if (0 === le) {
          const ee = (0, Jt.c)(this, fs)[fs]((ee => {
            ee.close()
          }));
          if (!ee) return;
          return (0, Jt.c)(this, Bs)[Bs] ? (0, Jt.c)(this, Es)[Es] = "drop" : (0, Jt.c)(this, Gs)[Gs](), void Me.Aee(Le.id.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), le, Ye).set(new Uint8Array(Ne.buffer, te, Ye))
      }
      play() {
        (0, Jt.c)(this, Cs)[Cs]((ee => {
          ee.play()
        }))
      }
      pause() {
        (0, Jt.c)(this, Cs)[Cs]((ee => {
          ee.pause()
        }))
      }
      seek(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.seek(ee, Pe)
        }))
      }
      setMark(ee, Pe) {
        return (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.dNe(ee, Pe)
        }))
      }
      addKeyframe(ee, Pe) {
        return (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.VNe(ee[0], ee[1], ee[2], Pe[0], Pe[1], Pe[2])
        }))
      }
      setKeyframe(ee, Pe) {
        return (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.FNe(ee, Pe)
        }))
      }
      moveKeyframe(ee, Pe) {
        return (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.SNe(ee, Pe)
        }))
      }
      deleteKeyframes(ee, Pe) {
        return (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.ZNe(ee, Pe)
        }))
      }
      crop(ee, Pe) {
        return null === (0, Jt.c)(this, Us)[Us] && (0, Jt.c)(this, Cs)[Cs]((Ne => {
          Ne.crop(ee, Pe)
        }))
      }
      beginSave() {
        const ee = (0, Jt.c)(this, os)[os];
        if ((0, Jt.c)(this, os)[os] = null, null !== ee && ee !== (0, Jt.c)(this, Ts)[Ts]) return null;
        let Pe = 0,
          Ne = null;
        if ((0, Jt.c)(this, fs)[fs](((ee, Me) => {
            Pe = ee.save(), 0 !== Pe && (Ne = new Uint8Array(Me.buffer, ee.jNe(), ee.KNe()).slice())
          })), 0 === Pe || !Ne) return null;
        const Me = {
          headLen: Pe,
          editState: Ne,
          givenUp: () => (0, Jt.c)(this, ws)[ws] === Me,
          head: (ee, Pe) => {
            if ((0, Jt.c)(this, Us)[Us] !== Me || !(0, Jt.c)(this, Bs)[Bs]) return null;
            let Ne = null;
            return (0, Jt.c)(this, fs)[fs](((Me, qe) => {
              const ye = Me.zNe();
              0 !== ye && ee >= 0 && Pe >= 0 && ee + Pe <= ye && (Ne = new Uint8Array(qe.buffer, Me.WNe() + ee, Pe))
            })), Ne
          },
          end: () => {
            if ((0, Jt.c)(this, Us)[Us] !== Me) return;
            (0, Jt.c)(this, Us)[Us] = null, (0, Jt.c)(this, ws)[ws] = null, (0, Jt.c)(this, fs)[fs]((ee => {
              ee.kNe()
            }));
            const ee = (0, Jt.c)(this, Es)[Es];
            (0, Jt.c)(this, Es)[Es] = null, "unload" === ee ? (0, Jt.c)(this, gs)[gs]() : "drop" === ee && (0, Jt.c)(this, Gs)[Gs]()
          }
        };
        return (0, Jt.c)(this, Us)[Us] = Me, Me
      }
      askSave() {
        (0, Jt.c)(this, os)[os] = (0, Jt.c)(this, Ts)[Ts]
      }
      setSpeed(ee) {
        (0, Jt.c)(this, Cs)[Cs]((Pe => {
          Pe.DNe(ee)
        }))
      }
      setCameraMode(ee) {
        (0, Jt.c)(this, Cs)[Cs]((Pe => {
          Pe.JNe(ee)
        }))
      }
      close() {
        (0, Jt.c)(this, Cs)[Cs]((ee => {
          ee.close()
        }))
      }
      stop() {
        (0, Jt.c)(this, As)[As]++, (0, Jt.c)(this, Bs)[Bs] && ((0, Jt.c)(this, fs)[fs]((ee => {
          ee.close()
        })), (0, Jt.c)(this, Ds)[Ds]) ? (0, Jt.c)(this, Es)[Es] = "unload" : (0, Jt.c)(this, gs)[gs]()
      }
    }

    function cs() {
      (0, Jt.c)(this, Gs)[Gs](), (0, Jt.c)(this, ps)[ps] || ((0, Jt.c)(this, ks)[ks] = null, this.deps.unload())
    }

    function as() {
      (0, Jt.c)(this, fs)[fs]((ee => {
        ee.free()
      })), (0, Jt.c)(this, Ds)[Ds] = null, (0, Jt.c)(this, vs)[vs] = null
    }
    async function bs(ee, Pe) {
      return await this.deps.staleOr(ee, (() => {}), {
        beforeReload: Pe
      }) ? "reloading" : Le.id.ModuleLoad
    }

    function eQ() {
      return null !== (0, Jt.c)(this, Us)[Us] && (0, Jt.c)(this, ws)[ws] !== (0, Jt.c)(this, Us)[Us]
    }

    function PQ(ee) {
      return null === (0, Jt.c)(this, Es)[Es] && (0, Jt.c)(this, fs)[fs](ee)
    }

    function NQ(ee) {
      const Pe = (0, Jt.c)(this, Ds)[Ds],
        Ne = (0, Jt.c)(this, vs)[vs];
      return !(!Pe || !Ne) && (0, Jt.c)(this, Is)[Is]((() => {
        ee(Pe, Ne)
      }))
    }

    function MQ(ee) {
      if ((0, Jt.c)(this, ps)[ps]) return !1;
      try {
        return ee(), !0
      } catch (Pe) {
        return (0, Jt.c)(this, is)[is](Pe), !1
      }
    }

    function qQ(ee) {
      if (!(ee instanceof WebAssembly.RuntimeError)) throw ee;
      (0, Jt.c)(this, ps)[ps] = !0, (0, Jt.c)(this, Ds)[Ds] = null, (0, Jt.c)(this, vs)[vs] = null, (0, Jt.c)(this, ks)[ks] = null, this.deps.crash(this.deps.markTrapped(ee)), this.deps.core.Aee(Le.id.ModuleTrap)
    }
    var yQ = Ne(9564),
      YQ = Ne(44072);
    const tQ = "[bloxd-wasm-client]";
    const lQ = String(Yt);

    function sQ(ee) {
      return null === ee || ee === lQ ? void 0 : ee
    }

    function QQ(ee) {
      var Pe, Ne, Me, qe, ye, Ye, le;
      switch (ee.what) {
        case Le.pd.FlyingText: {
          let Pe;
          try {
            Pe = JSON.parse(ee.contentJson)
          } catch (se) {
            return void console.warn(`${tQ} a replay's flying text isn't JSON`, se)
          }
          te.l.Dx("forceFlyingMiddleMessage", {
            content: Pe,
            hP: ee.hP,
            angle: ee.angle,
            uP: ee.uP
          });
          break
        }
        case Le.pd.PlayerKilled:
          (0, YQ.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Pe = sQ(ee.dead)) && void 0 !== Pe ? Pe : "",
              killerEId: sQ(ee.killer),
              withItem: null !== (Ne = ee.withItem) && void 0 !== Ne ? Ne : "",
              killstreak: ee.killstreak
            }
          });
          break;
        case Le.pd.Killfeed:
          (0, YQ.f)({
            kind: "custom",
            body: {
              killer: {
                eId: sQ(ee.killerId),
                name: null !== (Me = ee.killerName) && void 0 !== Me ? Me : void 0,
                colour: null !== (qe = ee.killerColour) && void 0 !== qe ? qe : void 0
              },
              victim: {
                eId: sQ(ee.victimId),
                name: null !== (ye = ee.victimName) && void 0 !== ye ? ye : void 0,
                colour: null !== (Ye = ee.victimColour) && void 0 !== Ye ? Ye : void 0
              },
              withItem: null !== (le = ee.withItem) && void 0 !== le ? le : ""
            }
          })
      }
    }
    const xQ = "[bloxd-wasm-client]";

    function RQ(ee) {
      if (void 0 === ee || null === ee || "" === ee) return null;
      const Pe = Number(ee);
      return Number.isInteger(Pe) && Pe > Yt && Pe <= 2147483647 ? Pe : null
    }

    function LQ(ee) {
      return {
        id: RQ(ee.eId),
        name: "string" === typeof ee.name ? ee.name : null,
        colour: "string" === typeof ee.colour ? ee.colour : null
      }
    }

    function mQ(ee) {
      const Pe = (0, ut.o)(ly.sc.PlayerKilled, (Pe => {
          var Ne, Me;
          const qe = (0, ht.h)(Pe);
          if (!(0, ht.e)(qe)) return;
          const {
            deadEId: ye,
            killerEId: Ye,
            withItem: te,
            killstreak: le
          } = qe;
          ee.recordPlayerKilled(null !== (Ne = RQ(ye)) && void 0 !== Ne ? Ne : Yt, null !== (Me = RQ(Ye)) && void 0 !== Me ? Me : Yt, "number" === typeof le ? le : 0, "string" === typeof te ? te : "")
        })),
        Ne = (0, ut.o)(ly.sc.CustomKillfeed, (Pe => {
          const Ne = (0, ht.h)(Pe);
          if (!(0, ht.e)(Ne) || !(0, ht.e)(Ne.killer) || !(0, ht.e)(Ne.victim)) return;
          const {
            killer: Me,
            victim: qe,
            withItem: ye
          } = Ne;
          ee.recordKillfeed(LQ(Me), LQ(qe), "string" === typeof ye ? ye : null)
        }));
      return () => {
        Pe(), Ne()
      }
    }

    function hQ(ee) {
      let Pe = null;
      const Ne = () => {
        const {
          enableClipping: Ne,
          clipDurationSeconds: Me
        } = cN.d.get("clientEscMenuOptions"), qe = `${Ne}:${Me}`;
        qe !== Pe && (Pe = qe, ee.recorder.setPrefs(Ne, Me))
      };
      return Ne(), (0, te.m)("appManagerUpdated|clientEscMenuOptions", Ne)
    }

    function uQ(ee) {
      return !0 === ee.get("canRecordReplays")
    }

    function HQ(ee) {
      return !1 === ee.get("canRecordReplays")
    }
    const XQ = "replayModule",
      dQ = "recorderModule",
      VQ = 64 << 20;

    function FQ(ee, Pe, Ne) {
      return function() {
        return ee.isStopped ? Ne : Pe(...arguments)
      }
    }
    const SQ = {
      open: () => Promise.reject(new Error(iY.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ZQ() {
      return Ne.e(94).then((() => Ne(65859)))
    }

    function jQ(ee) {
      (0, iY.k)({
        text: ee,
        type: "Error"
      })
    }
    class KQ {
      constructor(ee) {
        this.deps = ee, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Pe,
          api: Me,
          core: qe
        } = ee, Ye = () => ee.memory().buffer, te = () => Pe.isStopped ? null : Pe.rings.cmd, le = FQ(Pe, ((ee, Pe) => qe.zee(ee, Pe)), 0), se = () => qe.Eee();
        let Qe = null;
        this.replay = new Os({
          core: {
            nee: FQ(Pe, (ee => qe.nee(ee)), -1),
            zee: le,
            Eee: se,
            Aee: FQ(Pe, (ee => {
              qe.Aee(ee)
            }), void 0)
          },
          coreBuffer: Ye,
          load: async () => (Qe = await Ne.e(95).then((() => Ne(65872))), Qe.loadReplayModule()),
          unload: () => {
            var ee;
            null === (ee = Qe) || void 0 === ee || ee.unloadReplayModule()
          },
          markTrapped: ee => Qe ? Qe.markReplayTrapped(ee) : new Error(String(ee)),
          staleOr: (Pe, Ne, Me) => ee.staleOr(XQ, Pe, Ne, Me),
          crash: Pe => {
            ee.reportFault(XQ, Pe)
          }
        });
        let xe = null;
        const Re = () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = xe) || void 0 === Pe ? void 0 : Pe.recorderMemoryBytes()) && void 0 !== ee ? ee : 0
        };
        this.recorder = new fl({
          core: {
            Wee: FQ(Pe, (ee => qe.Wee(ee)), 0),
            kee: FQ(Pe, (ee => qe.kee(ee)), 0),
            zee: le,
            Eee: se
          },
          coreCommand: (ee, Pe) => {
            var Ne, Me;
            return null !== (Ne = null === (Me = te()) || void 0 === Me ? void 0 : Me.writeCmd(ee, 0, Pe)) && void 0 !== Ne && Ne
          },
          coreBuffer: Ye,
          load: async () => (xe = await ZQ(), xe.loadRecorderModule()),
          prefetch: () => {
            ZQ().then((ee => ee.prefetchRecorderModule())).catch((ee => {
              console.warn(`${xQ} the recorder module didn't prefetch, so a save loads it:`, ee)
            }))
          },
          unload: () => {
            var ee;
            null === (ee = xe) || void 0 === ee || ee.unloadRecorderModule()
          },
          markTrapped: ee => xe ? xe.markRecorderTrapped(ee) : new Error(String(ee)),
          memoryBytes: Re,
          staleOr: (Pe, Ne) => ee.staleOr(dQ, Pe, Ne),
          crash: Pe => {
            ee.reportFault(dQ, Pe)
          },
          allowed: () => uQ(ee.options),
          loadsAhead: () => !HQ(ee.options) && (0, aY.e)(),
          loaded: (ee, Pe, Ne) => {
            (0, CY.D)({
              cause: ee,
              phase: Pe,
              ms: Ne
            })
          },
          failed: ee => {
            this.runtime.recorder.stopped(), jQ(ee)
          },
          events: (ee, Pe) => {
            this.runtime.recorderEvents(ee, Pe)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: jQ,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            he()
          }
        });
        const Le = new yt({
          core: {
            MPe: FQ(Pe, (ee => qe.MPe(ee)), 0),
            Jee: FQ(Pe, (() => {
              qe.Jee()
            }), void 0),
            hL: FQ(Pe, (() => qe.hL()), 0),
            Uee: FQ(Pe, (() => qe.Uee()), 0)
          },
          buffer: Ye,
          apiView: () => Me.apiView,
          cmd: te,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Ws({
          api: Me,
          cmd: te,
          loadHook: zs,
          onError: ee => {
            console.warn(`${xQ} the recorded game's replay hooks:`, ee)
          }
        });
        let me = null;
        const he = () => {
            var ee;
            const Pe = (0, bY.e)(ue.recorder.current, this.recorder.busy, Re()),
              Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.recState) && void 0 !== ee ? ee : null;
            Ne !== me && (me = Ne, (0, cY.V)())
          },
          ue = new mt({
            client: Le,
            buffer: Ye,
            setHoldDraws: ee => {
              Pe.setHoldDraws(ee)
            },
            notify: iY.k,
            onRecorderState: () => {
              var ee;
              null === (ee = (0, bY.m)()) || void 0 === ee || ee.recorderChanged(), he()
            },
            onViewerChange: () => {
              var ee;
              null === (ee = (0, bY.m)()) || void 0 === ee || ee.viewerChanged()
            },
            onReplayOption: Pe => {
              ! function(ee, Pe) {
                var Ne, Me;
                const qe = ly.Bb[Pe.key];
                if (void 0 === qe) return;
                let ye = null !== (Ne = Pe.value) && void 0 !== Ne ? Ne : JSON.parse(JSON.stringify(null !== (Me = yQ.d[qe]) && void 0 !== Me ? Me : null));
                if (null !== Pe.value && Pe.key < ly._b.Environment && "string" === typeof ye) try {
                  ye = JSON.parse(ye)
                } catch (Ye) {
                  return void console.warn(`${tQ} a replay's ${qe} isn't JSON`, Ye)
                }
                ee.applyNewClientOptions({
                  [qe]: ye
                })
              }(ee.options, Pe)
            },
            onReplayUiEvent: QQ,
            onReplayOpened: Pe => {
              this.entityHooks.opened((0, ye.Qb)(Pe)), ee.replayShaderPack(Pe)
            },
            meshPending: () => {
              var ee, Ne;
              return null !== (ee = null === (Ne = Pe.lastHeader) || void 0 === Ne ? void 0 : Ne.renderPending) && void 0 !== ee ? ee : 0
            },
            viewerOpen: OY.c,
            download: ee => {
              (0, fY.i)(ee)
            },
            canDownload: fY.g
          });
        this.runtime = ue, Me.replay = ue.sink, (0, bY.v)(ue, {
          memoryBytes: Re,
          busy: () => this.recorder.busy
        });
        const He = new dt({
          live: () => {
            var ee;
            return !Pe.isStopped && !0 === (null === (ee = ue.currentViewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          cmd: te,
          dragScale: kt
        });
        var Xe, de, Ve;
        this.freecam = He, (0, bY.r)(He), this.recordedOptions = function(ee, Pe) {
          const Ne = ly.Bb,
            Me = Ne.map(((Ne, Me) => Pe.subscribe(Ne, (Pe => {
              ee.setOption(Me, Pe)
            }))));
          return {
            sendAll() {
              ee.setAllOptions(Ne.map((ee => Pe.get(ee))))
            },
            stop() {
              for (const ee of Me) ee()
            }
          }
        }(ue.recorder, ee.options), this.stops = [(0, Xy.m)((ee => {
          He.flush();
          try {
            this.replay.beforeFrame(ee)
          } catch (Pe) {
            this.deps.reportFault("replayFrame", Pe)
          }
        })), (0, Xy.x)(((ee, Pe) => {
          try {
            this.recorder.afterFrame(), Pe && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Ne) {
            this.deps.reportFault("recorderFrame", Ne)
          }
          try {
            ue.afterFrame(ee)
          } catch (Ne) {
            this.deps.reportFault("replayRuntime", Ne)
          }
        })), hQ(ue), (Xe = ee.options, de = () => {
          this.recorder.gateOpened()
        }, Ve = () => {
          this.recorder.gateClosed()
        }, Xe.subscribe("canRecordReplays", (() => {
          uQ(Xe) ? de() : HQ(Xe) && Ve()
        }))), () => {
          this.recordedOptions.stop()
        }, mQ(ue.recorder), (0, Ht.i)((ee => {
          let {
            action: Pe,
            down: Ne
          } = ee;
          var Me;
          Ne && (null === (Me = (0, bY.m)()) || void 0 === Me || Me.keyDown(Pe))
        }))];
        const Fe = () => {
          const ee = ue.currentViewer;
          return !0 === (null === ee || void 0 === ee ? void 0 : ee.isOpen) ? ee : null
        };
        (0, IY.e)({
          open: (ee, Pe) => this.open(ee, Pe),
          replayKey: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Fe()) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== ee ? ee : null
          },
          maxBytes: VQ,
          saveRefusal: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Fe()) || void 0 === Pe ? void 0 : Pe.saveRefusal) && void 0 !== ee ? ee : null
          },
          encode: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Fe()) || void 0 === Pe ? void 0 : Pe.save()) && void 0 !== ee ? ee : Promise.resolve(null)
          },
          fileHandle: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = ue.currentViewer) || void 0 === Pe ? void 0 : Pe.fileHandle) && void 0 !== ee ? ee : null
          },
          markSaved: (ee, Pe) => {
            var Ne;
            null === (Ne = ue.currentViewer) || void 0 === Ne || Ne.markSaved(ee, Pe)
          }
        })
      }
      netEvent(ee) {
        if ("connection" === ee.type)
          if (ee.phase === Le.F.Activated) {
            this.activeConn = ee.conn;
            const Pe = this.deps.sessionInfo(ee.conn);
            null !== Pe && (this.runtime.activated({
              lobbyType: (0, ke.i)(Pe.lobbyName),
              gameNameWithVariation: Pe.gameNameWithVariation,
              lobbyName: Pe.lobbyName
            }), this.recordedOptions.sendAll())
          } else ee.phase !== Le.F.Left && ee.phase !== Le.F.Closed || ee.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ee of this.stops) ee();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, bY.p)() === this.runtime && (0, bY.v)(null), (0, bY.o)() === this.freecam && (0, bY.r)(null), (0, IY.e)(SQ), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ee, Pe) {
        const {
          running: Ne
        } = this.deps;
        if (Ne.isStopped) throw new Error(iY.e.coreStopped.text);
        if (ee.byteLength > VQ) throw new Error(iY.e.cantOpen.text);
        const Me = performance.now();
        let qe;
        try {
          qe = await async function(ee) {
            const Pe = await ee.loadViewer();
            return Pe.inPlayback || (0, Xy.E)().leaveGame(null), Pe
          }(this.runtime)
        } catch (ye) {
          throw console.warn(`${xQ} the replay viewer didn't load`, ye), new Error(iY.e.viewerLoadFailed.text)
        }
        if (Ne.isStopped) throw new Error(iY.e.coreStopped.text);
        await qe.open(ee, Pe), (0, CY.H)(performance.now() - Me)
      }
    }
    var zQ = Ne(41175),
      WQ = Ne(41278),
      kQ = Ne(43960),
      DQ = Ne(44022),
      JQ = Ne(3402);

    function vQ(ee) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const Pe = URL.createObjectURL(new Blob([ee], {
        type: "text/javascript"
      }));
      let Ne;
      try {
        Ne = new Worker(Pe)
      } catch (Me) {
        throw URL.revokeObjectURL(Pe), Me
      }
      return {
        worker: Ne,
        stop: () => {
          Ne.terminate(), URL.revokeObjectURL(Pe)
        }
      }
    }
    const pQ = new class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vQ;
          this.start = ee, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(ee, Pe) {
          return new Promise(((Ne, Me) => {
            let qe;
            try {
              var ye;
              qe = null !== (ye = this.running) && void 0 !== ye ? ye : this.started()
            } catch (le) {
              return void Me(le)
            }
            const Ye = this.nextJob++;
            this.jobs.set(Ye, {
              resolve: Ne,
              reject: Me
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const te = ee.slice();
            qe.worker.postMessage({
              job: Ye,
              png: te.buffer,
              maxSide: Pe
            }, [te.buffer])
          }))
        }
        started() {
          const ee = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return ee.worker.onmessage = ee => {
            this.answered(ee.data)
          }, ee.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, ee.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = ee, ee
        }
        answered(ee) {
          const Pe = null !== ee && void 0 !== ee ? ee : {},
            Ne = "number" === typeof Pe.job ? this.jobs.get(Pe.job) : void 0;
          if (void 0 === Ne) return;
          this.jobs.delete(Pe.job);
          const {
            width: Me,
            height: qe,
            texels: ye
          } = Pe;
          "number" === typeof Me && "number" === typeof qe && ye instanceof Uint8Array && ye.length === Me * qe && Me > 0 ? Ne.resolve({
            texels: ye,
            width: Me,
            height: qe
          }) : Ne.reject(new Error("string" === typeof Pe.error ? Pe.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(ee) {
          const Pe = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Ne = [...this.jobs.values()];
          this.jobs.clear();
          for (const Me of Ne) Me.reject(null !== ee && void 0 !== ee ? ee : new Error("the R8 texels worker stopped"));
          null === Pe || void 0 === Pe || Pe.stop()
        }
      },
      AQ = {
        takes: kQ.z,
        decode: (ee, Pe) => pQ.decode(ee, Pe),
        register: ee => {
          let {
            texels: Pe,
            width: Ne,
            height: Me
          } = ee;
          return (0, kQ.q)(Pe, Ne, Me)
        }
      },
      nQ = new Set;

    function UQ(ee, Pe) {
      const Ne = Pe instanceof Error ? Pe.message : String(Pe);
      !nQ.has(Ne) && nQ.size < 4 && (nQ.add(Ne), console.warn(`skyTexels: ${ee} didn't decode to R8 texels; the stars load as bitmaps`, Pe))
    }
    const wQ = [1e3, 3e3, 9e3],
      EQ = 1024;
    class TQ {
      constructor(ee) {
        this.host = ee, this.sets = new Map, this.table = [], this.generation = 0, this.DL = !1
      }
      onEvent(ee) {
        const Pe = function(ee) {
          if (ee.byteLength !== Le.zd) return null;
          const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
          return {
            want: Pe.getUint16(0, !0),
            release: Pe.getUint16(2, !0)
          }
        }(ee);
        Pe && !this.DL && (Pe.release !== Le.Ad && this.release(Pe.release), Pe.want !== Le.Ad && this.want(Pe.want))
      }
      reset(ee) {
        if (!this.DL) {
          for (const [ee, Pe] of this.sets) "ready" === Pe.state && this.releaseAll(Pe.distinct), this.sets.delete(ee);
          this.table = ee, this.generation++
        }
      }
      dispose() {
        if (this.DL) return;
        this.DL = !0, this.generation++, this.table = [];
        const ee = [...this.sets.values()];
        this.sets.clear();
        let Pe = null;
        for (const Me of ee)
          for (const ee of "ready" === Me.state ? Me.distinct : []) try {
            this.host.Y_(ee)
          } catch (Ne) {
            Pe ??= {
              error: Ne
            }
          }
        if (Pe) throw Pe.error
      }
      isReady(ee) {
        var Pe;
        return "ready" === (null === (Pe = this.sets.get(ee)) || void 0 === Pe ? void 0 : Pe.state)
      }
      want(ee) {
        const Pe = this.sets.get(ee);
        if ("loading" === (null === Pe || void 0 === Pe ? void 0 : Pe.state)) return Pe.wanted = !0, void this.capAnswer(ee, Pe);
        if ("ready" === (null === Pe || void 0 === Pe ? void 0 : Pe.state)) return void this.host.sendReady(gQ(ee, Pe.images, Pe.size));
        const Ne = this.table[ee];
        if (!Ne || 1 !== Ne.urls.length && Ne.urls.length !== ly.pc.CubeFaces) return this.host.sendReady(GQ(ee)), void this.host.onLoadFailed(ee, "", new Error(`no image set ${ee}`));
        const Me = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ee, Me), this.load(ee, Ne, Me, this.generation, 0), this.capAnswer(ee, Me)
      }
      capAnswer(ee, Pe) {
        this.host.wait(4e3, (() => {
          this.sets.get(ee) === Pe && Pe.wanted && this.host.sendReady(GQ(ee))
        }))
      }
      load(ee, Pe, Ne, Me, qe) {
        const ye = [...new Set(Pe.urls)];
        Promise.allSettled(ye.map((ee => this.host.loadImage(ee, Pe)))).then((Ye => {
          const te = Ye.flatMap((ee => "fulfilled" === ee.status ? [ee.value] : [])),
            le = Me === this.generation && this.sets.get(ee) === Ne,
            se = Ye.findIndex((ee => "rejected" === ee.status));
          if (!le || !Ne.wanted) return this.DL ? void this.releaseAfterDispose(te.map(oQ)) : (this.releaseAll(te.map(oQ)), void(le && this.sets.delete(ee)));
          se < 0 ? this.loaded(ee, Pe, ye, te) : (this.releaseAll(te.map(oQ)), this.host.sendReady(GQ(ee)), qe < wQ.length ? this.host.wait(wQ[qe], (() => {
            Me === this.generation && this.sets.get(ee) === Ne && (Ne.wanted ? this.load(ee, Pe, Ne, Me, qe + 1) : this.sets.delete(ee))
          })) : (this.sets.delete(ee), this.host.onLoadFailed(ee, ye[se], Ye[se].reason)))
        }))
      }
      loaded(ee, Pe, Ne, Me) {
        const [qe] = Me, ye = [qe.width, qe.height], Ye = Me.every((ee => ee.width === ye[0] && ee.height === ye[1])), te = Pe.urls.length === ly.pc.CubeFaces;
        if (!Ye || ye[0] <= 0 || ye[1] <= 0 || ye[0] > 65535 || ye[1] > 65535 || te && ye[0] !== ye[1]) {
          this.releaseAll(Me.map(oQ)), this.sets.delete(ee), this.host.sendReady(GQ(ee));
          const Ne = Me.map((ee => `${ee.width}x${ee.height}`));
          return void this.host.onLoadFailed(ee, Pe.urls[0], new Error(`set ${ee}'s images can't make its texture: ${Ne.join(", ")}`))
        }
        const le = Pe.urls.map((ee => Me[Ne.indexOf(ee)].id)),
          se = Me.map(oQ);
        this.sets.set(ee, {
          state: "ready",
          images: le,
          distinct: se,
          size: ye
        }), this.host.sendReady(gQ(ee, le, ye))
      }
      release(ee) {
        const Pe = this.sets.get(ee);
        "loading" === (null === Pe || void 0 === Pe ? void 0 : Pe.state) ? Pe.wanted = !1: "ready" === (null === Pe || void 0 === Pe ? void 0 : Pe.state) && (this.releaseAll(Pe.distinct), this.sets.delete(ee))
      }
      releaseAll(ee) {
        for (const Pe of ee) this.host.Y_(Pe)
      }
      releaseAfterDispose(ee) {
        for (const Pe of ee) try {
          this.host.Y_(Pe)
        } catch {}
      }
    }

    function oQ(ee) {
      return ee.id
    }

    function gQ(ee, Pe, Ne) {
      const Me = new Uint8Array(ly.pc.SkyImagesReadyBytes),
        qe = new DataView(Me.buffer);
      return qe.setUint16(0, ee, !0), qe.setUint16(2, Pe.length, !0), qe.setUint16(4, Ne[0], !0), qe.setUint16(6, Ne[1], !0), Pe.slice(0, ly.pc.CubeFaces).forEach(((ee, Pe) => {
        qe.setUint32(8 + 4 * Pe, ee, !0)
      })), Me
    }

    function GQ(ee) {
      const Pe = new Uint8Array(ly.pc.SkyImagesReadyBytes),
        Ne = new DataView(Pe.buffer);
      return Ne.setUint16(0, ee, !0), Ne.setUint16(2, ly.pc.Failed, !0), Pe
    }
    let rQ = Promise.resolve();
    async function BQ(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AQ;
      const {
        orientation: Me
      } = Pe;
      let qe;
      try {
        qe = await (0, JQ.y)(ee)
      } catch (te) {
        throw new kQ.b("fetch", ee, {
          cause: te
        })
      }
      if (!0 === Pe.r8 && "none" === Me && Ne.takes()) {
        const Pe = await async function(ee, Pe, Ne, Me) {
          let qe;
          try {
            qe = await Me.decode(ee, Ne)
          } catch (Ye) {
            return UQ(Pe, Ye), null
          }
          const ye = Me.register(qe);
          return null === ye ? (UQ(Pe, new Error("the renderer no longer takes R8 texels")), null) : {
            id: ye,
            width: qe.width,
            height: qe.height
          }
        }(qe, ee, 1024, Ne);
        if (null !== Pe) return Pe
      }
      const ye = rQ.then((() => async function(ee, Pe) {
        const Ne = new Blob([ee.slice()]);
        let Me = await createImageBitmap(Ne, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Pe
        });
        const qe = EQ / Math.max(Me.width, Me.height);
        if (qe < 1) {
          const ee = Me;
          try {
            Me = await createImageBitmap(ee, {
              resizeWidth: Math.max(1, Math.round(ee.width * qe)),
              resizeHeight: Math.max(1, Math.round(ee.height * qe)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ee.close()
          }
        }
        return Me
      }(qe, Me)));
      let Ye;
      rQ = ye.catch((() => {}));
      try {
        Ye = await ye
      } catch (te) {
        throw new kQ.b("decode", ee, {
          cause: te
        })
      }
      return {
        id: (0, kQ.m)(Ye),
        width: Ye.width,
        height: Ye.height
      }
    }
    var CQ = Ne(3070),
      fQ = Ne(38342),
      IQ = (Ne(979), Ne(5919));
    const iQ = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function OQ(ee) {
      return ee.map((ee => ee.replace(iQ, "/textures/skyBoxes/$1/1024/$2")))
    }
    const cQ = CQ.h.length,
      aQ = new Set([...CQ.h, "earth"]);

    function bQ(ee) {
      const Pe = [],
        Ne = [],
        Me = (ee, Me) => {
          if ("custom" === Me.type) {
            Ne.push({
              id: ee,
              kind: ly.pc.KindCustom,
              set: Pe.length,
              earth: null
            });
            const qe = [Me.px, Me.py, Me.pz, Me.nx, Me.ny, Me.nz];
            Pe.push({
              urls: OQ(qe),
              orientation: "none"
            })
          } else Ne.push({
            id: ee,
            kind: ly.pc.KindEarth,
            set: 0,
            earth: Me
          })
        };
      CQ.h.forEach(((Pe, Ne) => {
        var qe;
        Me(Ne, null !== (qe = ex(ee[Pe])) && void 0 !== qe ? qe : fQ.o[Pe])
      }));
      const qe = ex(ee.earth);
      "earth" === (null === qe || void 0 === qe ? void 0 : qe.type) && Me(cQ, qe);
      const ye = new TextEncoder,
        Ye = [],
        te = [];
      for (const [Le, me] of Object.entries(ee)) {
        const ee = aQ.has(Le) ? null : ex(me);
        if (null === ee) continue;
        const Pe = ye.encode(Le);
        Pe.length > 255 ? te.push(`Ignoring texture pack skybox ${Le}, whose name is over 255 bytes`) : Ye.length === ly.pc.MaxAdded ? te.push(`Ignoring texture pack skybox ${Le}, past the ${ly.pc.MaxAdded} skies a pack can add`) : (Ye.push(Pe), Me(ly.pc.AddedId, ee))
      }
      const le = Pe.length;
      Pe.push({
        urls: fQ.e.map((ee => fQ.g + ee)),
        orientation: "none",
        r8: !0
      }), Pe.push({
        urls: [fQ.k],
        orientation: "flipY"
      }), Pe.push({
        urls: [fQ.d],
        orientation: "flipY"
      });
      const se = ly.pc.SkyTableHeaderBytes + Ne.length * ly.pc.SkyTableEntryBytes,
        Qe = new Uint8Array(se + Ye.reduce(((ee, Pe) => ee + 1 + Pe.length), 0)),
        xe = new DataView(Qe.buffer);
      xe.setUint16(0, le, !0), xe.setUint16(2, le + 1, !0), xe.setUint16(4, le + 2, !0), xe.setUint16(6, Ne.length, !0), Ne.forEach(((ee, Pe) => {
        const Ne = ly.pc.SkyTableHeaderBytes + Pe * ly.pc.SkyTableEntryBytes;
        xe.setUint16(Ne, ee.id, !0), xe.setUint8(Ne + 2, ee.kind);
        const Me = Ne + 4;
        ee.earth ? function(ee, Pe, Ne) {
          const Me = ee;
          let qe = 0,
            ye = 0;
          for (const [Ye, te] of Px) {
            const ee = Me[Ye];
            "number" === typeof ee && Number.isFinite(ee) && (Pe.setFloat32(Ne + 4 * te, ee, !0), qe |= 1 << te)
          }
          for (const [Ye, te, le] of Nx) {
            const ee = Me[Ye];
            Array.isArray(ee) && 3 === ee.length && ee.every((ee => "number" === typeof ee && Number.isFinite(ee))) && (ee.forEach(((ee, Me) => {
              Pe.setFloat32(Ne + le + 4 * Me, ee, !0)
            })), qe |= te)
          }
          Mx.forEach(((ee, ye) => {
            let [Ye, te] = ee;
            const le = Me[Ye];
            "number" === typeof le && Number.isFinite(le) && (Pe.setFloat32(Ne + ly.v.CameraOffsetAt + 4 * ye, le, !0), qe |= te)
          }));
          for (const [Ye, te] of qx) {
            const ee = Me[Ye];
            null !== ee && void 0 !== ee && (qe |= te, ee && (ye |= te >>> 14))
          }
          Pe.setUint32(Ne + ly.v.PresentAt, qe, !0), Pe.setUint8(Ne + ly.v.FlagsAt, ye)
        }(ee.earth, xe, Me) : xe.setUint16(Me, ee.set, !0)
      }));
      let Re = se;
      for (const Le of Ye) Qe[Re] = Le.length, Qe.set(Le, Re + 1), Re += 1 + Le.length;
      return {
        payload: Qe,
        sets: Pe,
        leftOut: te
      }
    }

    function ex(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Pe = ee;
      if ("earth" === Pe.type) return ee;
      return "custom" === Pe.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ee => {
        const Ne = Pe[ee];
        return "string" === typeof Ne && Ne.length > 0
      })) ? ee : null
    }
    const Px = [
        ["inclination", ly.v.Inclination],
        ["turbidity", ly.v.Turbidity],
        ["luminance", ly.v.Luminance],
        ["rayleigh", ly.v.Rayleigh],
        ["mieCoefficient", ly.v.MieCoefficient],
        ["mieDirectionalG", ly.v.MieDirectionalG],
        ["distance", ly.v.Distance],
        ["azimuth", ly.v.Azimuth]
      ],
      Nx = [
        ["sunPosition", ly.v.SunPosition, ly.v.SunPositionAt],
        ["up", ly.v.Up, ly.v.UpAt],
        ["vertexTint", ly.v.VertexTint, ly.v.VertexTintAt]
      ],
      Mx = [
        ["xCameraOffset", ly.v.CameraOffsetX],
        ["yCameraOffset", ly.v.CameraOffsetY],
        ["zCameraOffset", ly.v.CameraOffsetZ]
      ],
      qx = [
        ["useSunPosition", ly.v.UseSunPosition],
        ["dithering", ly.v.Dithering],
        ["infiniteDistance", ly.v.InfiniteDistance]
      ];

    function yx(ee, Pe, Ne) {
      const Me = new tx({
        writeCmd: ee,
        warn: Pe,
        followPack: Yx(Ne, Pe)
      });
      return Me.start(), Me
    }

    function Yx(ee, Pe) {
      return Ne => {
        let Me = () => {};
        const qe = ee((ee => {
          Me(), Me = () => {}, null !== ee ? Me = ee.subscribe((ee => {
            Ne(function(ee, Pe, Ne) {
              if ("object" !== typeof ee || null === ee) return null;
              const Me = ee.skyBoxes;
              if ("object" !== typeof Me || null === Me) return null;
              if ("player" === Pe) return Me;
              return Object.fromEntries(Object.entries(Me).filter((ee => {
                let [Pe, Me] = ee;
                return !! function(ee) {
                  if ("object" !== typeof ee || null === ee) return !1;
                  return "earth" === ee.type || Object.entries(ee).every((ee => {
                    let [Pe, Ne] = ee;
                    return "type" === Pe || ("" === (Me = Ne) || null !== function(ee) {
                      var Pe, Ne, Me;
                      return "string" !== typeof ee ? null : null !== (Pe = null === (Ne = lx.exec(ee)) || void 0 === Ne || null === (Me = Ne.groups) || void 0 === Me ? void 0 : Me.base64) && void 0 !== Pe ? Pe : null
                    }(Me));
                    var Me
                  }))
                }(Me) || (Ne(`Ignoring texture pack skybox ${Pe}, whose faces are not all data URLs`, null), !1)
              })))
            }(ee.pack, null === ee.gameSource ? "player" : "customGame", Pe))
          })) : Ne(null)
        }));
        return () => {
          qe(), Me()
        }
      }
    }
    class tx {
      constructor(ee) {
        var Pe, Ne, Me;
        this.host = ee, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.DL = !1, this.wait = null !== (Pe = ee.wait) && void 0 !== Pe ? Pe : (ee, Pe) => {
          setTimeout(Pe, ee)
        }, this.loader = new TQ({
          loadImage: null !== (Ne = ee.loadImage) && void 0 !== Ne ? Ne : BQ,
          Y_: null !== (Me = ee.Y_) && void 0 !== Me ? Me : kQ.v,
          sendReady: ee => {
            this.queue.push({
              kind: ly.pc.SkyImagesReady,
              payload: ee
            })
          },
          onLoadFailed: (Pe, Ne, Me) => {
            ee.warn(`sky image set ${Pe} (${Ne}) didn't load: the last sky stays`, Me)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(DQ.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ee => {
          this.write(null !== ee && void 0 !== ee ? ee : {})
        }))
      }
      onEvent(ee) {
        this.loader.onEvent(ee)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ee = 0;
        for (; ee < this.queue.length && this.host.writeCmd(this.queue[ee].kind, 0, this.queue[ee].payload);) ee++;
        ee > 0 && this.queue.splice(0, ee)
      }
      dispose() {
        this.DL = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ee) {
        if (this.DL) return;
        const Pe = bQ(ee);
        if (!(this.written && (Ne = this.written, Me = Pe, Ne.payload.length === Me.payload.length && Ne.payload.every(((ee, Pe) => ee === Me.payload[Pe])) && Ne.sets.length === Me.sets.length && Ne.sets.every(((ee, Pe) => {
            const Ne = Me.sets[Pe];
            return ee.orientation === Ne.orientation && ee.urls.length === Ne.urls.length && ee.urls.every(((ee, Pe) => ee === Ne.urls[Pe]))
          }))))) {
          var Ne, Me;
          for (const ee of Pe.leftOut) this.host.warn(ee, null);
          this.written = Pe, this.loader.reset(Pe.sets), this.queue = this.queue.filter((ee => ee.kind !== ly.pc.SkyImagesReady)), this.queue.push({
            kind: ly.pc.SkyTable,
            payload: Pe.payload
          })
        }
      }
    }
    const lx = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var sx = Ne(3937),
      Qx = Ne(3928),
      xx = Ne(841),
      Rx = Ne(913),
      Lx = Ne(5848),
      mx = Ne(5866),
      hx = Ne(957),
      ux = Ne(961),
      Hx = Ne(5910),
      Xx = Ne(5935),
      dx = Ne(5951),
      Vx = Ne(6092),
      Fx = Ne(804),
      Sx = Ne(5782),
      Zx = Ne(6084),
      jx = Ne(1024),
      Kx = Ne(5762),
      zx = Ne(5944),
      Wx = Ne(41590),
      kx = Ne(41538),
      Dx = Ne(1820);
    class Jx {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, ut.o)(Uy.Q, (ee => {
          this.onReply((0, ht.g)(Uy.Q, ee), performance.now())
        }))
      }
      onFrame(ee, Pe) {
        null === this.id ? this.id = ee : ee !== this.id && (this.id = ee, this.sentMs = document.hidden ? null : Pe)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ee, Pe) {
        ee === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Pe - this.sentMs), (0, Dx.k)(this.roundTripMs, Pe), this.sentMs = null)
      }
      take() {
        const ee = this.roundTripMs;
        return this.roundTripMs = null, ee
      }
      stop() {
        this.stopReplies()
      }
    }
    class vx {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ee, Pe, Ne, Me) {
        const qe = ee - this.sampled >>> 0,
          ye = Pe - this.timed >>> 0,
          Ye = Ne - this.frameUs >>> 0,
          te = this.primed;
        return this.sampled = ee, this.timed = Pe, this.frameUs = Ne, this.primed = !0, !(!te || qe > 64 || ye > 64) && (Me && Ye <= 1e6 * ye && (this.windowTimed += ye, this.windowUs += Ye), Me && qe > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ee = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ee,
          submitToDoneMs: null
        }
      }
    }
    const px = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Ax {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ee, Pe) {
        const Ne = Math.min(4096, this.count + Pe);
        this.samples.fill(ee, this.count, Ne), this.count = Ne
      }
      clear() {
        this.count = 0
      }
      take() {
        const ee = this.count;
        if (this.count = 0, ee < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const Pe = this.samples.subarray(0, ee).sort(),
          Ne = Ne => Pe[Math.min(ee - 1, Math.floor(Ne * ee))];
        return {
          lagP50Ms: Ne(.5),
          lagP90Ms: Ne(.9)
        }
      }
    }
    class nx {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ee) {
        "held" === ee ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ee = this.held + this.drawn,
          Pe = ee >= 60 ? this.held / ee : null;
        return this.clear(), Pe
      }
    }
    class Ux {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Ax, this.frames = new nx
      }
      onFrame(ee, Pe, Ne) {
        const Me = ee.headerWord(ly.K.Pacing),
          qe = ee.headerWord(ly.K.PacingLagUs),
          ye = (Me >>> ly.fb.LagsShift) - (this.word >>> ly.fb.LagsShift) & ly.fb.CountMask,
          Ye = ye > 0 ? (qe - this.lagUs >>> 0) / ye / 1e3 : 0,
          te = this.primed && ye <= 64 && Ye <= 6e4;
        this.word = Me, this.lagUs = qe, this.primed = !0, Pe && this.atDefault() && (te && ye > 0 && this.lags.add(Ye, ye), "paced" === Ne ? this.frames.add("held") : "drawn" === Ne && this.frames.add("drawn"))
      }
      onPeekHeld(ee) {
        ee && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & ly.fb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ee) {
        return ee ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), px)
      }
    }
    var wx = Ne(5901),
      Ex = Ne(5844),
      Tx = Ne(1670),
      ox = Ne(2197),
      gx = Ne(7841),
      Gx = Ne(44070);
    const rx = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Bx {
      constructor(ee) {
        this.deps = ee, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = ee.startedHiddenAtMs, this.hiddenFromStart = ee.startedHiddenAtMs >= 0
      }
      visibilityChanged(ee, Pe) {
        if (ee) return this.end(Pe, !0), this.hiddenAtMs = Pe, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Ne = Pe - this.hiddenAtMs,
          Me = this.hiddenFromStart,
          qe = Me ? Gx.d : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(Pe);
        const ye = this.deps.menuOpen(),
          Ye = ye && !this.menuSeen;
        this.menuSeen ||= ye, !this.deps.sampled || Ne < 1e3 || this.sent >= 5 || (this.show = {
          showMs: Pe,
          hiddenMs: Ne,
          showIndex: this.shows,
          hideCause: qe,
          startedHidden: Me,
          menuOpen: ye,
          firstMenuShow: Ye,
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
      animationFrame(ee) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const Pe = this.show;
        if (null !== Pe) {
          if (Pe.firstRafMs < 0) Pe.firstRafMs = ee;
          else {
            const Ne = ee - Pe.lastRafMs;
            Pe.firstGapMs < 0 && (Pe.firstGapMs = Ne), Pe.longestGapMs = Math.max(Pe.longestGapMs, Ne)
          }
          Pe.lastRafMs = ee, ee - Pe.showMs >= 2e3 && this.end(ee, !1)
        }
      }
      frameRan(ee, Pe) {
        const Ne = this.show;
        null !== Ne && ("skipped" === Pe ? Ne.frameSkipped = !0 : (0, gx.d)(Pe) && Ne.coreRenderUs < 0 && (Ne.coreRenderUs = ee.headerWord(ly.K.RenderUs)))
      }
      stop() {
        var ee, Pe;
        null === (ee = this.show) || void 0 === ee || null === (Pe = ee.longFrames) || void 0 === Pe || Pe.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(ee, Pe) {
        const Ne = this.show;
        if (null === Ne) return;
        this.show = null, this.sent++;
        const Me = {
          hidden_ms: Math.round(Ne.hiddenMs),
          window_ms: Math.round(ee - Ne.showMs),
          show_index: Ne.showIndex
        };
        Number.isNaN(Ne.hideCause.blurToHideMs) || (Me.blur_to_hide_ms = Math.round(Ne.hideCause.blurToHideMs)), Number.isNaN(Ne.hideCause.lockLossToHideMs) || (Me.lock_loss_to_hide_ms = Math.round(Ne.hideCause.lockLossToHideMs)), Ne.firstRafMs >= 0 && (Me.show_to_first_raf_ms = Math.round(Math.max(0, Ne.firstRafMs - Ne.showMs))), Ne.firstGapMs >= 0 && (Me.first_gap_ms = Math.round(Ne.firstGapMs), Me.longest_gap_2s_ms = Math.round(Ne.longestGapMs)), null !== Ne.longFrames && (Me.loaf_blocking_2s_ms = Math.round(Ne.longFrames.blockingBetween(Ne.showMs, Math.min(ee, Ne.showMs + 2e3))), Ne.longFrames.stop()), Ne.coreRenderUs >= 0 && (Me.core_render_us = Ne.coreRenderUs), this.deps.send({
          values: Me,
          context: {
            client: "wasm",
            renderer: rx[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Ne.lossesAtShow),
            frame_skipped: String(Ne.frameSkipped),
            menu_open_at_show: String(Ne.menuOpen),
            first_menu_show_this_page: String(Ne.firstMenuShow),
            in_game: String(Ne.inGame),
            rehid: String(Pe),
            started_hidden: String(Ne.startedHidden),
            hide_reason: Ne.hideCause.reason
          }
        })
      }
    }

    function Cx() {
      var ee, Pe;
      if ("undefined" === typeof PerformanceObserver || null === (ee = null === (Pe = PerformanceObserver.supportedEntryTypes) || void 0 === Pe ? void 0 : Pe.includes("long-animation-frame")) || void 0 === ee || !ee) return null;
      const Ne = [],
        Me = ee => {
          Ne.push(...ee)
        },
        qe = new PerformanceObserver((ee => {
          Me(ee.getEntries())
        }));
      return qe.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(ee, Pe) {
          Me(qe.takeRecords());
          let ye = 0;
          for (const Me of Ne) Me.startTime + Me.duration > ee && Me.startTime < Pe && (ye += Me.blockingDuration);
          return ye
        },
        stop() {
          qe.disconnect()
        }
      }
    }
    var fx = Ne(38822),
      Ix = Ne(43888),
      ix = Ne(38817),
      Ox = Ne(5870),
      cx = Ne(5924);
    const ax = {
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

    function bx(ee) {
      return new eR(ee)
    }
    class eR {
      constructor(ee) {
        this.shell = ee, this.tracker = new mx.c, this.gpu = new vx, this.pacing = new Ux, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Jx, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new wx.c(this.tracker, ((ee, Pe, Ne, Me) => {
          this.shell.mainStalled(ee, Pe, Ne, Me)
        }), (ee => this.shell.zD(ee))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = ee => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, ee.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(ee) {
          const Pe = Tx.thisPageLoadSampled;
          let Ne = 0;
          Pe && "webgpu" !== ee.backend && ee.canvas.addEventListener("webglcontextlost", (() => {
            Ne++
          }));
          const Me = new Gx.c,
            qe = new Bx({
              sampled: Pe,
              backend: ee.backend,
              menuOpen: ox.r,
              inGame: () => ee.inGame(),
              renderLosses: () => Ne + jx.C.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: Cx,
              hideCauses: Me,
              send: ee => {
                let {
                  values: Pe,
                  context: Ne
                } = ee;
                (0, Tx.logClientMeasurement)("tab_show_frames", Pe, Ne)
              }
            });
          return Pe && Me.listen(), qe
        }(ee), (0, fx.c)(ee.backend, ee.canvas, ee.adapterVendor), this.tracker.start((() => !ee.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Ox.e)("wasm", (() => {
          const {
            n: Pe,
            sampleCount: Ne
          } = (0, Ix.d)();
          return `${ee.backend}, quality steps aim at up to ${cx.d.target.maxFps} fps, pixel n ${Pe}, msaa ${Ne}`
        }), (Pe => {
          Pe.setLoadCounts(ee.readLoadCounts), this.frameDebug = Pe
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(ee) {
        var Pe;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(ee), this.tracker.onAnimationFrame(ee), null === (Pe = this.frameDebug) || void 0 === Pe || Pe.animationFrame()
      }
      sendsWent(ee, Pe, Ne) {
        this.ping.onFrame(ee.headerWord(ly.K.PingSent), Pe), this.sendsStartMs = Pe, this.sendsEndMs = Ne
      }
      frameRan(ee, Pe, Ne, Me) {
        var qe;
        this.ping.onFrame(ee.headerWord(ly.K.PingSent), Ne);
        const ye = this.tracker;
        this.pacing.onFrame(ee, ye.isSampling(), Me);
        const Ye = ee.headerWord(ly.K.TickUs) / 1e3 + (0, Xy.G)();
        var te;
        (ye.mV(Ye), this.showFrames.frameRan(ee, Me), null === (qe = this.frameDebug) || void 0 === qe || qe.wasmFrame(ee, Pe, Ne, Me, ye.isSampling(), Ye), null !== this.game) && (null === (te = this.frameDebug) || void 0 === te || te.inGame());
        const le = this.sendsStartMs >= Pe ? this.sendsEndMs - this.sendsStartMs : 0,
          se = Math.max(0, Ne - Pe - Ye - le);
        if ("drawn" !== Me) return void("paced" === Me ? (this.pacedCpuMs += se, this.mainStall.paced()) : "skipped" === Me && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Pe), ye.onFrameStart(Pe);
        this.gpu.onFrame(ee.headerWord(ly.K.GpuSampled), ee.headerWord(ly.K.GpuTimed), ee.headerWord(ly.K.GpuFrameUs), ye.isSampling()) && ye.onGpuSampleStarted(), ye.onFrameCpu(se + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Pe)
      }
      framePaced() {
        var ee;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ee = this.frameDebug) || void 0 === ee || ee.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ee = this.shell.joinedGame();
        if (ee !== this.game) {
          const Ne = null === this.game;
          var Pe;
          if (this.game = ee, null !== ee) null === (Pe = this.frameDebug) || void 0 === Pe || Pe.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Ne ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ee
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(ee) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ee
        }
        this.fpsFrames++;
        const Pe = ee - this.fpsSpanStartMs;
        if (!(Pe < dx.e)) {
          if (!document.hidden) {
            const Ne = 1e3 * this.fpsFrames / Pe;
            this.firstSpanFps ??= Ne, this.initialFps = this.firstSpanFps, this.fpsOverTime = Ne, (0, Dx.j)(Ne, ee)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ee
        }
      }
      flush() {
        const ee = this.followGame(),
          {
            cpuFrameMs: Pe,
            refreshHz: Ne,
            cpuBottleneck: Me,
            frameIntervalCv: qe,
            ...ye
          } = this.tracker.snapshotAndReset(),
          Ye = this.shell.inGame(),
          te = Ye && this.inGameAtLastFlush,
          le = te ? ye : (0, Lx.f)(ye),
          se = this.pacing.snapshotAndReset(te),
          Qe = (0, Ex.k)();
        this.inGameAtLastFlush = Ye, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const xe = this.shell.shaderPackSpotFrames(),
          Re = this.spotFramesAtLastFlush,
          me = null !== xe && null !== Re && xe !== Re && xe > 0;
        if (this.spotFramesAtLastFlush = xe, !ee || !this.shell.canSend()) return;
        const ue = performance.now(),
          He = (0, Xx.r)((0, Xx.p)(ue), this.unsentPage),
          Xe = function(ee, Pe, Ne, Me, qe, ye, Ye, te) {
            var le, se, Qe, xe, Re;
            let Le = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              me = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : Ex.f;
            const he = {},
              {
                canvas: ue
              } = ee,
              He = (0, Hx.f)({
                refreshHz: Pe.refreshHz,
                msaa: ee.msaa(),
                autoMsaaOff: (0, ix.c)()
              });
            for (const Xe of (0, Qx.g)()) {
              const de = Xe.name;
              let Ve;
              if ((0, xx.Jb)(de)) Ve = (0, Xx.c)(de);
              else if ((0, Xx.g)(de)) Ve = te[de];
              else if ((0, Hx.j)(de)) Ve = He[de];
              else switch (de) {
                case "fps":
                  Ve = Me;
                  break;
                case "ml":
                  Ve = qe;
                  break;
                case "dl":
                  Ve = (0, IQ.C)((0, Ix.d)().n);
                  break;
                case "Vl":
                  Ve = Math.max(ue.width, ue.height);
                  break;
                case "Fl":
                  Ve = Math.min(ue.width, ue.height);
                  break;
                case "Sl":
                  Ve = navigator.hardwareConcurrency || null;
                  break;
                case "Zl":
                  Ve = (0, St.getWebGpuSupported)();
                  break;
                case "jl":
                  Ve = null === ee.fallbackReason ? null : ax[ee.fallbackReason];
                  break;
                case "Kl":
                  Ve = Pe.cpuFrameMs;
                  break;
                case "zl":
                  Ve = Pe.refreshHz;
                  break;
                case "Wl":
                  Ve = Pe.cpuBottleneck;
                  break;
                case "kl":
                  Ve = Pe.frameIntervalCv;
                  break;
                case "Dl":
                  Ve = Pe.frameMs;
                  break;
                case "Jl":
                  Ve = Pe.tickMs;
                  break;
                case "wl":
                  Ve = Pe.mainBusyShare;
                  break;
                case "El":
                  Ve = Pe.mainProbeDelayMs;
                  break;
                case "vl":
                  Ve = Pe.longAnimationFramesPerMin;
                  break;
                case "pl":
                  Ve = Pe.longAnimationFrameTimeShare;
                  break;
                case "Al":
                  Ve = Pe.longAnimationFrameScriptShare;
                  break;
                case "nl":
                  Ve = Pe.framesOver50msPerMin;
                  break;
                case "Ul":
                  Ve = Pe.framesOver100msPerMin;
                  break;
                case "Tl":
                  Ve = Pe.gpuPassMs;
                  break;
                case "ol":
                  Ve = Pe.gpuSubmitToDoneMs;
                  break;
                case "gl":
                  Ve = Ne.lagP50Ms;
                  break;
                case "Gl":
                  Ve = Ne.lagP90Ms;
                  break;
                case "rl":
                  Ve = Ne.heldShare;
                  break;
                case "Ns":
                  Ve = (0, sx.j)(ye);
                  break;
                case "Xl":
                  Ve = Ye;
                  break;
                case "Bl":
                case "Cl":
                case "fl":
                case "Il":
                case "il":
                case "Ol":
                case "cl":
                case "al":
                case "bl":
                case "es":
                case "Ps":
                case "Ms":
                case "qs":
                case "ys":
                case "Ys":
                  Ve = null;
                  break;
                case "ls":
                  Ve = me.wearers;
                  break;
                case "Ds":
                  Ve = (0, St.getPlatformType)();
                  break;
                case "vs":
                  Ve = (0, St.getGpuVendor)();
                  break;
                case "ps":
                  Ve = Wx.d[ee.backend];
                  break;
                case "Us":
                  Ve = (0, Fx.d)();
                  break;
                case "ws":
                  Ve = (0, St.getOperatingSystem)();
                  break;
                case "Es":
                  Ve = (0, St.getTrafficSource)();
                  break;
                case "Ts":
                  Ve = null !== (le = cN.d.get("gameEntrySource")) && void 0 !== le ? le : Rx.i;
                  break;
                case "os":
                  Ve = null !== (se = Pe.frameLimiter) && void 0 !== se ? se : Rx.i;
                  break;
                case "gs":
                  Ve = (0, hx.i)();
                  break;
                case "Gs":
                  Ve = null !== (Qe = (0, ux.f)()) && void 0 !== Qe ? Qe : Rx.i;
                  break;
                case "rs":
                  Ve = (0, hx.e)(ue.width, ue.height);
                  break;
                case "Bs":
                  Ve = (0, Qx.k)(-(new Date).getTimezoneOffset());
                  break;
                case "MQ":
                  Ve = null !== (xe = ee.fallbackReason) && void 0 !== xe ? xe : Rx.i;
                  break;
                case "YQ":
                  Ve = "ready";
                  break;
                case "tQ":
                  Ve = (0, St.getSoftwareRenderer)();
                  break;
                case "Is":
                  Ve = (0, Sx.e)();
                  break;
                case "Os":
                  Ve = (0, Zx.d)().replayState;
                  break;
                case "cs":
                  Ve = (0, Zx.d)().replaySelection;
                  break;
                case "bs":
                  Ve = null !== ee.shaderPackReach() ? "true" : "false";
                  break;
                case "eQ":
                  Ve = Kx.shaderPackPage.presetLabel(null !== ee.shaderPackReach());
                  break;
                case "NQ": {
                  const Pe = ee.shaderPackImpl();
                  Ve = null === Pe ? "none" : (0, kx.j)(Pe, Le);
                  break
                }
                case "lQ":
                  Ve = null !== (Re = ee.shaderPackReach()) && void 0 !== Re && Re.sceneDepth ? "true" : "false";
                  break;
                case "sQ": {
                  const Pe = ee.shaderPackReach();
                  Ve = null !== Pe && void 0 !== Pe && Pe.sunShadow ? "all" : null !== Pe && void 0 !== Pe && Pe.airShadow ? "air" : "none";
                  break
                }
                case "QQ":
                  Ve = (0, zx.b)();
                  break;
                case "xQ":
                  Ve = jx.A;
                  break;
                case "VQ":
                  Ve = (0, Xx.j)();
                  break;
                case "FQ":
                  Ve = Vx.d;
                  break;
                case "SQ":
                  Ve = me.shownBand;
                  break;
                case "ZQ":
                  Ve = me.nearBand;
                  break;
                case "Cs": {
                  const Pe = ee.Xk();
                  Ve = null === Pe ? Rx.i : String(Pe);
                  break
                }
                case "qQ":
                case "yQ":
                  Ve = Rx.i;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${de}`)
              }
              if (void 0 === Ve) throw new Error(`Metric ${de} has no value`);
              he[de] = Ve
            }
            return he
          }(this.shell, {
            cpuFrameMs: Pe,
            refreshHz: Ne,
            cpuBottleneck: Me,
            frameIntervalCv: qe,
            ...le
          }, se, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), He, me, Qe);
        if (de = this.shell.writeCmd, Ve = Le.yd, Fe = function(ee) {
            const Pe = (0, FN.e)((0, lq.i)(ee)),
              Ne = new Uint8Array(he.Td.BYTES + Pe.length);
            return new DataView(Ne.buffer).setUint16(0, lq.e.AnalyticsUpdate, !0), Ne.set(Pe, he.Td.BYTES), Ne
          }(Xe), (0, Yq.c)(), !de(he.m.Send, Ve, Fe)) return this.unsentPage = He, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var de, Ve, Fe;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, sx.h), (0, Xx.m)(Xe, "wasm", ue)
      }
    }
    var PR = Ne(55),
      NR = Ne(1889),
      MR = Ne(1922),
      qR = Ne(1244),
      yR = Ne(846),
      YR = Ne(41968),
      tR = Ne(7721);
    const lR = new Set(["forward", "backward", "left", "right"].flatMap((ee => PR.j[ee]))),
      sR = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class QR {
      constructor(ee) {
        this.deps = ee, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ee, Pe, Ne) {
        const Me = xR(ee, Pe);
        !this.reported && null !== Me && this.deps.inTouchLayout() && (this.held.add(Me), this.keys.add(`${ee||"none"}/${Pe}`), this.since ??= Ne)
      }
      keyUp(ee, Pe) {
        const Ne = xR(ee, Pe);
        null !== Ne && this.held.delete(Ne), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ee) {
        if (this.reported || null === this.since) return;
        const Pe = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Pe) return void this.releaseAll();
        if (ee - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Pe)), this.padInHold ||= this.deps.padActive(), ee - this.since < 1500) return;
        const Ne = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Ne || this.stillHolds++, (Ne || this.stillHolds >= 3) && (this.reported = !0, this.deps.Tx({
          moved: Ne,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Ne ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function xR(ee, Pe) {
      if ("" !== ee) return lR.has(ee) ? ee : null;
      const Ne = Pe.toLowerCase();
      return sR.has(Ne) ? Ne : null
    }

    function RR() {
      const ee = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ee => ee ? [ee.id.slice(0, 60)] : []));
      return ee.length > 0 ? ee.join(" | ") : "none"
    }

    function LR(ee) {
      const Pe = ee.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Tx.logClientLineFromEveryPage)(Pe, {
        ...(0, qR.b)(),
        client: "wasm",
        keys: ee.keys.slice(0, 120),
        holds: String(ee.holds),
        max_speed: ee.maxSpeed.toFixed(2),
        active_device: cN.d.get("activeInputDevice"),
        pads: RR().slice(0, 160),
        pad_holds: String(ee.padHolds),
        focused: String(document.hasFocus()),
        site: yR.siteUsed,
        mobile: String((0, St.isMobile)()),
        Us: (0, Fx.d)(),
        android: String((0, MR.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, MR.g)(navigator.userAgent))
      })
    }

    function mR(ee) {
      const Pe = new QR({
        speed: () => function(ee) {
          if (null === ee || void 0 === ee || !ee.isCoreRunning || !ee.localPlayerAlive()) return null;
          const Pe = ee.api.apiView;
          return Math.hypot(he.u.localVel(Pe, 0, 0), he.u.localVel(Pe, 0, 2))
        }(ee()),
        inTouchLayout: () => cN.d.get("isTouchScreen") && "inGame" === cN.d.get("gameState") && !(0, ox.r)(),
        joystickPushed: YR.e,
        padActive: NR.j,
        Tx: LR
      });
      let Ne = 0;
      const Me = () => {
          window.clearInterval(Ne), Ne = 0
        },
        qe = ee => {
          ee.repeat || (0, tR.g)(ee.target) || (Pe.keyDown(ee.code, ee.key, performance.now()), Pe.timing && 0 === Ne && (Ne = window.setInterval((() => {
            Pe.sample(performance.now()), Pe.done ? te() : Pe.timing || Me()
          }), 100)))
        },
        ye = ee => {
          Pe.keyUp(ee.code, ee.key)
        },
        Ye = () => {
          Pe.releaseAll()
        };
      window.addEventListener("keydown", qe, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", ye, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", Ye);
      const te = () => {
        Me(), window.removeEventListener("keydown", qe, {
          capture: !0
        }), window.removeEventListener("keyup", ye, {
          capture: !0
        }), window.removeEventListener("blur", Ye)
      };
      return te
    }
    var hR = Ne(45242);

    function uR(ee, Pe, Ne) {
      const Me = new Map;
      return function(ee, Pe, Ne) {
        var Me, qe, ye, Ye, te, le, se;
        const Qe = (0, hR.d)(ee, Pe, Ne[0], Ne[1], Ne[2]),
          xe = Qe ? null !== (Me = Qe.textCell) && void 0 !== Me ? Me : Qe.rect.anchor : Ne,
          Re = Pe(xe[0], xe[1], xe[2]);
        return {
          pos: [Ne[0], Ne[1], Ne[2]],
          noticeboardSpan: Qe && {
            width: Qe.rect.width,
            height: Qe.rect.height
          },
          text: null !== (qe = null === Re || void 0 === Re || null === (ye = Re.persisted) || void 0 === ye || null === (Ye = ye.shared) || void 0 === Ye ? void 0 : Ye.text) && void 0 !== qe ? qe : "",
          textSize: null !== (te = null === Re || void 0 === Re || null === (le = Re.persisted) || void 0 === le || null === (se = le.shared) || void 0 === se ? void 0 : se.textSize) && void 0 !== te ? te : null
        }
      }(((ee, Ne, Me) => Pe.xt(ee, Ne, Me)), ((Pe, Ne, qe) => {
        const ye = `${Pe},${Ne},${qe}`;
        return Me.has(ye) || Me.set(ye, (0, OM.c)(ee, Pe, Ne, qe)), Me.get(ye)
      }), Ne)
    }

    function HR(ee) {
      if (ee === DY.c) return 0;
      const Pe = (0, AY.c)(ee);
      if (void 0 !== Pe && Pe <= Hy.MAX_BLOCK_ID) return Pe;
      const Ne = (0, AY.c)(ee.split("|")[0]);
      if (void 0 !== Ne && Ne <= Hy.MAX_BLOCK_ID && (0, Hy.rootMetaDescOf)(Ne) === ee) return Ne;
      throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var XR = Ne(43870);

    function dR(ee) {
      const Pe = null !== ee && 0 !== (he.u.playerFlags(ee.api.apiView, 0) & he.Hd.CursorAim);
      Pe !== (0, XR.h)() && (0, XR.H)(Pe, null !== ee)
    }

    function VR(ee) {
      return (0, ny.d)(Uy.F, ee)
    }
    var FR = Ne(44083);
    const SR = new class {
      constructor(ee) {
        this.importGame = ee, this.loads = new Map, this.loaded = new Map
      }
      load(ee) {
        const Pe = (0, ye.Qb)(ee);
        if (!Ye.has(Pe)) return Promise.resolve(void 0);
        let Ne = this.loads.get(Pe);
        return Ne || (Ne = this.importGame(Pe).then((ee => {
          const Ne = ee.default;
          if ("function" !== typeof Ne) throw new Error(`${Pe}'s client code has no default-exported factory`);
          return this.loaded.set(Pe, Ne), Ne
        })).catch((ee => {
          throw this.loads.delete(Pe), ee
        })), this.loads.set(Pe, Ne)), Ne
      }
      loadedFactory(ee) {
        const Pe = (0, ye.Qb)(ee);
        if (!Ye.has(Pe)) return;
        const Ne = this.loaded.get(Pe);
        if (!Ne) throw new Error(`${Pe}'s client code started before it loaded`);
        return Ne
      }
    }((ee => Ne(54989)(`./${ee}/${ee}Client`)));
    let ZR = null,
      jR = null;
    async function KR(ee) {
      ZR ??= Promise.all([Ne.e(365), Ne.e(133), Ne.e(37)]).then((() => Ne(65834))).then((ee => {
        jR = ee.createDefaultClientPlugins
      }), (ee => {
        throw ZR = null, ee
      })), await Promise.all([SR.load(ee), ZR])
    }

    function zR(ee) {
      ee.load(new fM(HY, new VY, void 0, RY.g))
    }
    let WR = !1;
    const kR = new WeakMap;

    function DR(ee) {
      try {
        ee()
      } catch (Pe) {
        console.error("[bloxd-wasm-client] a session-end step failed", Pe)
      }
    }

    function JR(ee, Pe) {
      ! function() {
        var ee, Pe;
        mY.Howler.volume();
        const Ne = mY.Howler;
        null === (ee = Ne._autoResume) || void 0 === ee || ee.call(Ne), null === (Pe = Ne._autoSuspend) || void 0 === Pe || Pe.call(Ne)
      }();
      const Ne = new Fe(Pe.core, Pe.memory, Pe.audio);
      let ye;
      try {
        ye = new GY(Ne, Pe.options)
      } catch (Re) {
        return ee.crash(BY.B, Re), null
      }(0, se.g)(rY(Ne, ye));
      const Ye = new KQ({
        running: ee,
        api: Ne,
        core: Pe.core,
        memory: Pe.memory,
        staleOr: Pe.staleOr,
        reportFault: Pe.reportReplayFault,
        options: Pe.options,
        sessionInfo: Pe.sessionInfo,
        replayShaderPack: Pe.replayShaderPack
      });
      (0, Xy.y)();
      const xe = new NY({
        api: Ne,
        tables: ye,
        sessionInfo: Pe.sessionInfo,
        gameFactory: ee => SR.loadedFactory(ee),
        defaultPlugins: (ee, Pe, Ne, Me) => {
          if (null === jR) throw new Error("The default plugins started before they loaded");
          return jR(ee, Pe, Ne, Me)
        },
        serverOptions: Pe.options,
        onNetEvent: ee => {
          Ye.netEvent(ee), Pe.onNetEvent(ee)
        },
        playSound: (ee, Ne, Me, qe, ye, Ye, te) => Pe.audio.playGame(ee, Ne, Me, qe, ye, Ye, te),
        preloadSounds: ee => {
          Pe.audio.preload(EM(ee))
        },
        onSessionEnd: () => {
          DR(qe.l), DR(WY), DR((() => {
            Me.h.closeDialog()
          })), DR((() => {
            Pe.audio.endSession()
          }))
        },
        beforeWrite: Pe.beforeWrite,
        beforeOp: Pe.beforeOp,
        cameraScreen: zY,
        showCameraFacing: kY,
        reportCameraFault: Pe.reportCameraFault,
        onEventOverflow: Pe.onEventOverflow,
        screenBandY: le.m,
        replayEntities: Ye.entityHooks,
        hasPackModel: Pe.hasPackModel,
        connectionSuspended: Pe.connectionSuspended
      });
      return xe.attach(ee), kR.set(xe, Ye), YY(xe.items, Pe.audio), Pe.audio.preload(EM(xY)),
        function(ee) {
          ee.setClientFreeCameraGrant("isDev", !1);
          const Pe = Pe => {
            ee.setClientFreeCameraGrant("hasDeveloperRank", Pe.playerHasRank("developer"))
          };
          pR.set(ee, (0, te.m)("userContextUpdated", Pe))
        }(xe), WR || (WR = !0, (0, te.m)("appManagerUpdated|menuStack", (ee => {
          0 === ee.length && (0, Qe.v)().includes(Qe.i) && (0, Qe.w)(Qe.i)
        }))), xe
    }

    function vR(ee) {
      try {
        ee.closeGame()
      } finally {
        var Pe, Ne;
        null === (Pe = kR.get(ee)) || void 0 === Pe || Pe.stop(), kR.delete(ee), null === (Ne = pR.get(ee)) || void 0 === Ne || Ne(), pR.delete(ee)
      }
    }
    const pR = new WeakMap
  },
  38342: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      e: () => te,
      g: () => Ye,
      k: () => qe,
      o: () => Me
    });
    const Me = {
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
      qe = "/textures/dayNight/sun.png",
      ye = "/textures/dayNight/moon.png",
      Ye = "/textures/dayNight/stars",
      te = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  38896: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      f: () => Ye,
      h: () => se,
      j: () => le
    });
    var Me = Ne(459);
    const qe = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      ye = {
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

    function Ye(ee) {
      var Pe;
      return null !== (Pe = ye[ee]) && void 0 !== Pe ? Pe : {
        translationKey: ""
      }
    }
    const te = {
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

    function le(ee) {
      return qe.includes(ee)
    }

    function se(ee) {
      var Pe;
      return !0 === (null === ee || void 0 === ee || null === (Pe = ee.customAttributes) || void 0 === Pe ? void 0 : Pe.cannotEnchant)
    }

    function Qe(ee) {
      const Pe = Math.sin(ee / 80),
        Ne = ee => {
          if (ee <= 0) return 0;
          if (ee > 1) return 1;
          let Pe = 0;
          const Ne = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Me = 0; Me < Ne.length; Me++) {
            Pe += (Me % 2 === 0 ? 1 : -1) * Ne[Me] * Math.pow(ee, 2 + Me) / (2 + Me)
          }
          return 72 * Pe
        },
        Me = .3 - .78 * Pe,
        qe = .5 - .78 * Pe,
        ye = .6 - .7 * Pe,
        Ye = .8 - .6 * Pe;
      let te = Ne(Me),
        le = Ne(qe) - te,
        se = Ne(ye) - le - te,
        Qe = Ne(Ye) - se - le - te;
      Me < .041 && (le /= 1 - te, se /= 1 - te, Qe /= 1 - te, te = 0), qe < .041 && (te /= 1 - le, se /= 1 - le, Qe /= 1 - le, le = 0), ye < .041 && (te /= 1 - se, le /= 1 - se, Qe /= 1 - se, se = 0), Ye < .041 && (te /= 1 - Qe, le /= 1 - Qe, se /= 1 - Qe, Qe = 0);
      return {
        commonProb: te,
        uncommonProb: le,
        rareProb: se,
        epicProb: Qe,
        legendaryProb: 1 - (Qe + se + le + te)
      }
    }

    function xe(ee, Pe) {
      const {
        min: Ne,
        max: qe
      } = te[ee][Pe], ye = Me.c.sampleUniformIntDistribution(Ne, qe, "includeMax");
      return {
        ...Qe(ye),
        level: ye
      }
    }
  },
  46244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      g: () => ye,
      j: () => te,
      l: () => Ye,
      m: () => se
    });
    const Me = 64,
      qe = 8e3,
      ye = 20,
      Ye = 10,
      te = 5e3,
      le = te + 3e3;

    function se(ee, Pe) {
      const Ne = JSON.stringify(Pe);
      return 0 === ee.length || ee.length > Me || Ne.length > qe ? (console.error(`Not sending game message ${JSON.stringify(ee.slice(0,Me))}: its type must be 1-${Me} characters and its data's JSON at most ${qe} (${Ne.length})`), null) : {
        xl: ee,
        Rl: Ne
      }
    }
  },
  43747: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      h: () => te
    });
    var Me = Ne(459),
      qe = Ne(9818);
    const ye = new Set(qe.l),
      Ye = new Map;

    function te(ee, Pe) {
      let Ne = Ye.get(Pe);
      void 0 === Ne && (Ne = new Map, Ye.set(Pe, Ne));
      let qe = Ne.get(ee);
      return void 0 === qe && (qe = `${ee}${(0,Me.s)(Pe)}`, Ne.set(ee, qe)), qe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);