export const id = 79;
export const ids = [79];
export const modules = {
  53007: (TT, wT, NT) => {
    var dT = {
      "./bedwars/bedwarsClient": [64123, 208, 136, 204, 11],
      "./bridgeBattle/bridgeBattleClient": [64234, 12],
      "./buildAFactory2/buildAFactory2Client": [64243, 101, 98, 100, 102, 99, 200, 13],
      "./carDash/carDashClient": [64275, 102, 14],
      "./classic/classicClient": [64280, 15],
      "./classic/smp2/smp2Client": [64288, 16],
      "./clutch/clutchClient": [64305, 17],
      "./containmentBreach/containmentBreachClient": [64314, 18],
      "./cooking/cookingClient": [64456, 19],
      "./defusal/defusalClient": [64463, 20],
      "./frontline/frontlineClient": [64472, 101, 98, 100, 102, 99, 265, 21],
      "./goalRush/goalRushClient": [64494, 22],
      "./greenville/greenvilleClient": [64498, 199, 245, 23],
      "./hideseek/hideseekClient": [64592, 24],
      "./luckyBedwars/luckyBedwarsClient": [64599, 208, 136, 204, 25],
      "./murderMystery/murderMysteryClient": [64605, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [64614, 27],
      "./oneBlock/oneBlockClient": [64617, 28],
      "./plots/plotsClient": [64628, 332, 200, 29],
      "./pvpCiv/pvpCivClient": [64722, 30],
      "./secretSanta/secretSantaClient": [64731, 199, 31],
      "./shooting/shootingClient": [64755, 136, 265, 32],
      "./skyIslands/skyIslandsClient": [64760, 33],
      "./skyblock/skyblockClient": [64763, 101, 301, 126, 245, 34],
      "./snowballForts/snowballFortsClient": [64846, 199, 35],
      "./tsunami/tsunamiClient": [64853, 36]
    };

    function yT(TT) {
      if (!NT.o(dT, TT)) return Promise.resolve().then((() => {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }));
      var wT = dT[TT],
        yT = wT[0];
      return Promise.all(wT.slice(1).map(NT.e)).then((() => NT(yT)))
    }
    yT.keys = () => Object.keys(dT), yT.id = 53007, TT.exports = yT
  },
  40507: (TT, wT, NT) => {
    function dT(TT, wT, NT, dT) {
      return !(NT && !TT.aimable) && (!wT || TT.gun && "head" !== dT)
    }

    function yT(TT) {
      return Math.max(.1 * TT, 1)
    }

    function rT(TT, wT) {
      return !TT && wT
    }
    NT.d(wT, {
      c: () => rT,
      g: () => yT,
      i: () => dT
    })
  },
  40515: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT
    });
    let dT = null;
    const yT = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      rT = {
        crosshairAccuracy: TT => {
          const wT = yT.crosshairAccuracy.at(-1);
          wT ? wT.hook(TT) : dT = TT
        },
        turnDamageIndicators: TT => {
          var wT;
          null === (wT = yT.turnDamageIndicators.at(-1)) || void 0 === wT || wT.hook(TT)
        },
        turnSoundCues: TT => {
          var wT;
          null === (wT = yT.turnSoundCues.at(-1)) || void 0 === wT || wT.hook(TT)
        }
      };

    function xT(TT, wT) {
      const NT = {
          hook: wT
        },
        xT = yT[TT];
      if (xT.push(NT), "crosshairAccuracy" === TT && null !== dT) {
        const TT = dT;
        dT = null, rT.crosshairAccuracy(TT)
      }
      return () => {
        const TT = xT.indexOf(NT); - 1 !== TT && xT.splice(TT, 1)
      }
    }

    function YT() {
      return rT
    }
  },
  53e3: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      e: () => yT
    });
    const dT = new Map;

    function yT(TT, wT) {
      dT.set(TT, wT)
    }

    function rT(TT) {
      return TT ? dT.get(TT) : void 0
    }
  },
  37289: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      i: () => yT
    });
    var dT = NT(26);

    function yT(TT, wT) {
      return TT && !wT
    }

    function rT() {
      return yT(dT.b.get("isTouchScreen"), dT.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40103: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      h: () => YT,
      i: () => oT,
      j: () => GT,
      l: () => DT
    });
    var dT = NT(732),
      yT = NT(2242),
      rT = NT(7252);
    class xT {
      constructor(TT, wT) {
        this.width = TT, this.capacity = wT, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(TT * wT)
      }
      push(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = this.data,
          dT = this.next * this.width;
        for (let yT = 0; yT < this.width; yT++) NT[dT + yT] = TT[wT + yT];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const NT = [],
          dT = (this.next - this.size + this.capacity) % this.capacity;
        for (let yT = 0; yT < this.size; yT++) {
          const rT = (dT + yT) % this.capacity * this.width;
          this.data[rT + TT] >= wT && NT.push(Array.from(this.data.subarray(rT, rT + this.width)))
        }
        return NT
      }
      lines() {
        return this.rows().map((TT => TT.join(",")))
      }
    }
    const YT = 16,
      GT = {
        idle: 0,
        gh: 1,
        uNT: 2,
        fNT: 3,
        mW: 4
      },
      oT = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      VT = {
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
      hT = 12e3,
      mT = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      WT = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      BT = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FT = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      RT = ["nowMs", "change", "count"];

    function ST(TT) {
      return "js" === TT ? VT.jsClient : VT.wasmClient
    }
    class AT {
      constructor() {
        this.steps = new xT(YT, hT), this.events = new xT(WT.length, hT), this.frames = new xT(BT.length, hT), this.cameraSets = new xT(rT.i, 256), this.changes = new xT(RT.length, 256)
      }
    }
    const DT = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(WT.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(TT, wT) {
        this.startedClient = TT, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ST(TT)) : wT && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(VT.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new AT, null !== this.startedClient && this.changeAt(this.startedAtMs, ST(this.startedClient), 1))
      }
      step(TT, wT) {
        var NT;
        TT[wT + 6] !== GT.mW && (null === (NT = this.rings) || void 0 === NT || NT.steps.push(TT, wT))
      }
      cameraSet(TT, wT) {
        var NT;
        null === (NT = this.rings) || void 0 === NT || NT.cameraSets.push(TT, wT)
      }
      mouseMove(TT, wT) {
        const NT = this.rings;
        if (null === NT) return;
        const dT = this.sample;
        dT[0] = TT.timeStamp, dT[1] = performance.now(), dT[2] = TT.movementX, dT[3] = TT.movementY, dT[4] = wT ? 1 : 0, NT.events.push(dT)
      }
      frame(TT, wT, NT, dT) {
        const yT = this.rings;
        if (null === yT || dT === oT.none) return;
        const rT = this.sample;
        rT[0] = performance.now(), rT[1] = TT, rT[2] = wT, rT[3] = NT, rT[4] = dT, yT.frames.push(rT)
      }
      change(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), TT, wT)
      }
      changeAt(TT, wT, NT) {
        const dT = this.rings;
        if (null === dT) return;
        const yT = this.sample;
        yT[0] = TT, yT[1] = wT, yT[2] = NT, dT.changes.push(yT)
      }
      dumpText() {
        var TT, wT;
        const NT = this.rings;
        return [`look records (${this.startedClient}): ${mT.join(",")}`, ...null !== (TT = null === NT || void 0 === NT ? void 0 : NT.steps.lines()) && void 0 !== TT ? TT : [], `mousemove events: ${WT.join(",")}`, ...null !== (wT = null === NT || void 0 === NT ? void 0 : NT.events.lines()) && void 0 !== wT ? wT : []].join("\n")
      }
      toJson(TT, wT) {
        var NT;
        const yT = TT - 6e4,
          rT = this.rings,
          xT = function(TT, wT) {
            var NT;
            let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const rT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.rows(dT, yT)) && void 0 !== NT ? NT : [];
            return {
              columns: wT,
              fromMs: 0 === rT.length ? null : rT[0][dT],
              rows: rT
            }
          };
        return {
          version: dT.c,
          client: null !== (NT = this.startedClient) && void 0 !== NT ? NT : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: TT,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          YW: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...wT,
          outcomes: GT,
          frameKinds: oT,
          changes: VT,
          lookSteps: xT(null === rT || void 0 === rT ? void 0 : rT.steps, mT),
          mouseMoves: xT(null === rT || void 0 === rT ? void 0 : rT.events, WT, 1),
          frames: xT(null === rT || void 0 === rT ? void 0 : rT.frames, BT),
          cameraSets: xT(null === rT || void 0 === rT ? void 0 : rT.cameraSets, FT),
          pageChanges: xT(null === rT || void 0 === rT ? void 0 : rT.changes, RT)
        }
      }
      save(TT) {
        const wT = JSON.stringify(this.toJson(performance.now(), TT));
        (0, yT.d)(new Blob([wT], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44056: (TT, wT, NT) => {
    function dT(TT) {
      switch (TT.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    NT.d(wT, {
      d: () => yT,
      g: () => rT,
      j: () => dT
    });
    const yT = 4,
      rT = 3
  },
  11745: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(26),
      yT = NT(1125),
      rT = NT(120);

    function xT() {
      const TT = dT.b.get("clientEscMenuOptions");
      return dT.b.get("isTouchScreen") || (0, rT.isMobile)() ? (0, yT.v)(TT) : TT.mouseSensitivity
    }
  },
  44066: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      e: () => oT,
      i: () => VT
    });
    const dT = "waterEnter",
      yT = "waterDive",
      rT = "waterSwim",
      xT = "waterUnder",
      YT = "waterMove",
      GT = "waterBubble",
      oT = [xT, YT],
      VT = [dT, yT, rT, GT, ...oT];
    class hT {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(TT, wT, NT) {
        return TT ? (this.outSinceMs = -1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = NT), NT - this.inSinceMs >= 200 && (this.held = !0, !0))) : (this.inSinceMs = 1 / 0, !!this.held && (this.outSinceMs === -1 / 0 && (this.outSinceMs = NT), NT - this.outSinceMs >= (wT ? 1e3 : 150) && (this.held = !1, !0)))
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0
      }
    }
  },
  52994: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      i: () => yT
    });
    const dT = ["recording", "freecam", "keyframe"];

    function yT() {
      const TT = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(TT[1]) << 32n | BigInt(TT[0])
    }
  },
  37271: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => GT
    });
    var dT = NT(26);
    const yT = 24,
      rT = "farNametags",
      xT = 1e5;

    function YT() {
      var TT;
      return null === (TT = dT.b.get("showDistantNametags")) || void 0 === TT || TT
    }

    function GT() {
      var TT;
      return null !== (TT = function() {
        const TT = new URLSearchParams(window.location.search).get(rT),
          wT = null === TT || "" === TT ? NaN : Number(TT);
        return Number.isFinite(wT) && wT >= 0 ? Math.min(wT, xT) : null
      }()) && void 0 !== TT ? TT : YT() ? 0 : yT
    }
  },
  44050: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      blockIdOf: () => ch,
      clearWasmCameraScreen: () => Rx,
      creativeItemIds: () => Vr.creativeItemIds,
      decodeMapSettings: () => Ph,
      drainTextRerasters: () => Co.b,
      enchantmentPerksOf: () => Vr.enchantmentPerksOf,
      endGameHost: () => Zh,
      followCursorAim: () => jh,
      followMenuPrefs: () => RY,
      loadAudio: () => nh,
      loadClientGame: () => ph,
      loadTextIcons: () => Co.d,
      rasterText: () => Oo.e,
      readBoardToEdit: () => ih,
      readDrawCensus: () => qh.g,
      setTextHost: () => Co.k,
      setTextLocalPlayer: () => Co.m,
      showInCreativeInvenOf: () => Vr.showInCreativeInvenOf,
      startGameHost: () => Ch,
      startShellAnalytics: () => Fh,
      startSkyFeed: () => XV,
      textChanged: () => Co.r,
      warmText: () => Oo.j,
      wasmCameraScreen: () => Fx,
      watchTouchWalkKeys: () => Lh
    });
    NT(40252);
    var dT = NT(26),
      yT = NT(40598),
      rT = NT(433);
    const xT = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var YT = NT(32),
      GT = NT(5928),
      oT = NT(40589),
      VT = NT(1538),
      hT = NT(716),
      mT = NT(43063),
      WT = NT(7249),
      BT = NT(39863),
      FT = NT(41830);
    const RT = FT.Gb / 4,
      ST = FT.o.PlaySound,
      AT = FT.o.SoundReset,
      DT = WT.V.ReplayFailed,
      MT = WT.V.RecorderEvent;
    class uT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = TT, this.memory = wT, this.audio = NT, this.serverIds = new Int32Array(256).fill(FT.Tc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(FT.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new FT.W(TT, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.UwT(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(TT, wT) {
        const NT = this.eventView();
        return new Uint8Array(NT.buffer, NT.byteOffset + TT, wT)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return FT.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return FT.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const TT = this.apiView,
          wT = FT.r.entRenderPtr(TT, 0),
          NT = FT.r.entVisPtr(TT, 0),
          dT = FT.r.entCapacity(TT, 0);
        if (wT !== this.renderPtr || NT !== this.visPtr || dT !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = wT, this.visPtr = NT, this.capacity = dT, this.renderBuffer = this.buffer;
          const TT = this.memoryView(Float32Array, wT, dT * RT, "the render array"),
            yT = this.memoryView(Uint8Array, NT, dT, "the visibility array");
          this.renderCapacity = TT && yT ? dT : 0, this.render = TT && yT ? TT : new Float32Array(0), this.vis = TT && yT ? yT : new Uint8Array(0)
        }
      }
      memoryView(TT, wT, NT, dT) {
        try {
          return (0, BT.p)(TT, this.memory().buffer, wT, NT, dT)
        } catch (yT) {
          return this.keepCorruption(yT), null
        }
      }
      memoryData(TT, wT, NT, dT) {
        try {
          return (0, BT.g)(this.memory().buffer, TT, wT, NT, dT)
        } catch (yT) {
          return this.keepCorruption(yT), null
        }
      }
      scratchData(TT, wT) {
        const NT = this.scratch(),
          dT = this.scratchView;
        return (null === dT || void 0 === dT ? void 0 : dT.buffer) === this.memory().buffer && dT.byteOffset === NT && dT.byteLength >= TT ? dT : (this.scratchView = this.memoryData(NT, TT, 8, wT), this.scratchView)
      }
      reportCorruption(TT) {
        this.keepCorruption(new BT.d(TT))
      }
      keepCorruption(TT) {
        if (!(TT instanceof BT.d)) throw TT;
        this.corruption ??= TT
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(TT, wT, NT) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: dT,
          len: yT
        } = TT;
        this.eventsPtr = dT, this.eventsLen = yT, this.eventsBuffer = null;
        const rT = this.eventView();
        for (let oT = 0; oT < yT;) {
          const TT = rT.getUint32(oT, !0),
            NT = 65535 & TT,
            dT = TT >>> 16,
            yT = oT + WT.S;
          if (NT === FT.o.EntitySpawned) {
            var xT;
            if (dT !== FT.Kb.BYTES) throw lT(NT, oT, dT);
            const TT = FT.Kb.serverId(rT, yT);
            this.spawned(TT, FT.Kb.index(rT, yT), FT.Kb.kind(rT, yT)), null === (xT = wT.entityAdded) || void 0 === xT || xT.call(wT, TT)
          } else if ((NT === FT.o.ChunkSlot || NT === FT.o.EntityInfoChanged) && !(0, FT.ie)(NT, rT, yT, dT, wT)) throw lT(NT, oT, dT);
          oT = yT + (0, WT.He)(dT)
        }
        try {
          var YT;
          null === (YT = wT.afterPrescan) || void 0 === YT || YT.call(wT), this.throwCorruption(), !NT() && this.dispatch(TT, wT, NT) && (this.throwCorruption(), this.applyListener(), wT.afterWalk(TT.kind)), this.throwCorruption()
        } catch (GT) {
          throw GT instanceof BT.d && (this.corruption ??= GT), GT
        } finally {
          NT() || null !== this.corruption || this.applyDespawns(yT, wT)
        }
      }
      applyDespawns(TT, wT) {
        const NT = this.eventView();
        for (let yT = 0; yT < TT;) {
          const TT = NT.getUint32(yT, !0),
            rT = yT + WT.S;
          if ((65535 & TT) === FT.o.EntityDespawned && TT >>> 16 === FT.Kb.BYTES) {
            const TT = FT.Kb.serverId(NT, rT);
            var dT;
            if (this.despawned(TT, FT.Kb.index(NT, rT))) null === (dT = wT.entityRemoved) || void 0 === dT || dT.call(wT, TT)
          }
          yT = rT + (0, WT.He)(TT >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(TT, wT, NT) {
        const {
          len: dT,
          net: yT,
          netOffsets: rT
        } = TT;
        let xT = this.eventView(),
          YT = 0;
        for (let kT = 0; kT < dT;) {
          const TT = xT.getUint32(kT, !0),
            dT = 65535 & TT,
            XT = TT >>> 16,
            bT = kT + WT.S;
          let gT = !1;
          if (YT < yT.length && rT[YT] === kT) wT.netEvent(yT[YT]), YT++, gT = !0;
          else if (dT === WT.V.LocalPlayerBound) {
            var GT;
            if (XT !== WT.Hb) throw lT(dT, kT, XT);
            null === (GT = wT.localPlayerBound) || void 0 === GT || GT.call(wT, xT.getInt32(bT, !0)), gT = !0
          } else if (dT === WT.V.LocalHurt) {
            var oT;
            if (XT !== WT.Fb) throw lT(dT, kT, XT);
            null === (oT = wT.localHurt) || void 0 === oT || oT.call(wT, xT.getInt32(bT, !0), xT.getFloat32(bT + 4, !0), xT.getUint32(bT + 8, !0)), gT = !0
          } else if (dT === WT.V.AttackHit) {
            var VT;
            if (XT !== WT.d) throw lT(dT, kT, XT);
            const TT = xT.getFloat32(bT, !0),
              NT = xT.getFloat32(bT + 4, !0),
              yT = xT.getFloat32(bT + 8, !0),
              rT = xT.getUint32(bT + 12, !0);
            null === (VT = wT.attackHit) || void 0 === VT || VT.call(wT, TT, NT, yT, 0 !== (rT & WT.h.Crit), 0 !== (rT & WT.h.HitSelf))
          } else if (dT === WT.V.PhysicsType) {
            var hT;
            if (XT !== WT.oc) throw lT(dT, kT, XT);
            null === (hT = wT.physicsType) || void 0 === hT || hT.call(wT, xT.getUint32(bT, !0), xT.getInt32(bT + 4, !0)), gT = !0
          } else if (dT === WT.V.VehicleEffect) {
            var mT;
            const TT = UT(xT, bT, XT);
            if (null === TT) throw lT(dT, kT, XT);
            null === (mT = wT.vehicleEffect) || void 0 === mT || mT.call(wT, TT.op, TT.name, TT.icon, TT.level, TT.durationMs), gT = !0
          } else if (dT === WT.V.ZoomChanged) {
            var BT;
            if (XT !== WT.me) throw lT(dT, kT, XT);
            null === (BT = wT.zoomChanged) || void 0 === BT || BT.call(wT, xT.getFloat32(bT, !0), xT.getUint8(bT + 4)), gT = !0
          } else if (dT === WT.V.ZoomDisabled) {
            var RT;
            if (0 !== XT) throw lT(dT, kT, XT);
            null === (RT = wT.zoomDisabled) || void 0 === RT || RT.call(wT), gT = !0
          } else if (dT === WT.V.BhopDisabled) {
            var uT;
            if (0 !== XT) throw lT(dT, kT, XT);
            null === (uT = wT.bhopDisabled) || void 0 === uT || uT.call(wT), gT = !0
          } else if (dT === WT.V.GameCamera) {
            var fT;
            null === (fT = wT.gameCamera) || void 0 === fT || fT.call(wT, new Uint8Array(xT.buffer, xT.byteOffset + bT, XT).slice()), gT = !0
          } else if (dT === FT.o.ChunkSlot || dT === FT.o.EntityInfoChanged);
          else if (dT >= ST && dT <= AT) {
            if (this.audio && !this.audio.onAudioEvent(dT, xT, bT, XT)) throw lT(dT, kT, XT)
          } else if (dT >= DT && dT <= MT) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(dT, xT, bT, XT)) throw lT(dT, kT, XT);
              gT = !0
            }
          } else if (dT >= FT.jd && dT <= FT.ld && dT !== WT.V.EnvLighting) {
            if (!(0, FT.ie)(dT, xT, bT, XT, wT)) throw lT(dT, kT, XT);
            gT = !0
          }
          if (gT) {
            if (NT()) return !1;
            xT = this.eventView()
          }
          kT = bT + (0, WT.He)(XT)
        }
        return !NT()
      }
      applyListener() {
        var TT;
        if (!this.audio) return;
        const wT = FT.r.audioViewPtr(this.apiView, 0),
          NT = this.memory().buffer;
        let dT = this.audioView;
        (null === (TT = dT) || void 0 === TT ? void 0 : TT.buffer) === NT && dT.byteOffset === wT || (dT = (0, BT.g)(NT, wT, FT.s.BYTES, 8, "the audio view"), this.audioView = dT), dT && this.audio.applyListener(dT)
      }
      indexOf(TT) {
        return this.indexById.get("number" === typeof TT ? TT : +TT)
      }
      isLocal(TT) {
        return TT !== FT.Tc && TT === FT.r.localId(this.apiView, 0)
      }
      XM(TT) {
        const wT = [0, 0, 0];
        return this.readPosition("number" === typeof TT ? TT : +TT, wT) ? wT : null
      }
      readPosition(TT, wT) {
        const NT = this.apiView;
        if (void 0 !== this.indexById.get(TT) && this.isLocal(TT)) {
          for (let TT = 0; TT < 3; TT++) wT[TT] = FT.r.localPos(NT, 0, TT);
          return !0
        }
        return this.readDrawnPosition(TT, wT)
      }
      readDrawnPosition(TT, wT) {
        const NT = this.apiView,
          dT = this.indexById.get(TT);
        if (void 0 === dT || dT >= this.renderCapacity) return wT[0] = wT[1] = wT[2] = NaN, !1;
        const yT = dT * RT;
        for (let rT = 0; rT < 3; rT++) wT[rT] = this.render[yT + rT] + FT.r.origin(NT, 0, rT);
        return !0
      }
      checkValid(TT) {
        return void 0 !== this.indexOf(TT)
      }
      isAlive(TT) {
        const wT = this.indexOf(TT);
        if (void 0 === wT) return null;
        if (this.ensureViews(), wT >= this.renderCapacity) return null;
        const NT = this.vis[wT];
        return 0 === NT ? null : 0 !== (NT & FT.he.Alive)
      }
      getEntityType(TT) {
        const wT = this.indexOf(TT);
        return void 0 === wT ? this.isLocal("number" === typeof TT ? TT : +TT) ? "Player" : null : kT(this.kinds[wT])
      }
      spawned(TT, wT, NT) {
        if (wT >= 1048576) throw new BT.d(`entity ${TT} spawned at index ${wT}`);
        this.ensureIndex(wT), this.serverIds[wT] === TT && null !== this.idStr[wT] || (this.idStr[wT] = String(TT)), this.serverIds[wT] = TT, this.kinds[wT] = NT, this.indexById.set(TT, wT)
      }
      despawned(TT, wT) {
        let NT = !1;
        return this.indexById.get(TT) === wT && (this.indexById.delete(TT), NT = !0), wT < this.serverIds.length && this.serverIds[wT] === TT && (this.serverIds[wT] = FT.Tc, this.kinds[wT] = 0, this.idStr[wT] = null), NT
      }
      ensureIndex(TT) {
        const wT = this.serverIds.length;
        if (TT < wT) return;
        let NT = 2 * wT;
        for (; NT <= TT;) NT *= 2;
        const dT = new Int32Array(NT).fill(FT.Tc);
        dT.set(this.serverIds), this.serverIds = dT;
        const yT = new Uint16Array(NT);
        yT.set(this.kinds), this.kinds = yT;
        for (let rT = wT; rT < NT; rT++) this.idStr.push(null)
      }
      eventView() {
        const TT = this.memory().buffer;
        return TT !== this.eventsBuffer && (this.eventsBuffer = TT, this.events = new DataView(TT, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const TT = this.memory().buffer;
        this.buffer = TT, this.viewPtr < 0 && (this.viewPtr = this.core.lTT()), this.view = new DataView(TT, this.viewPtr, FT.r.BYTES), this.rereadDirectory()
      }
    }

    function fT(TT) {
      return TT >>> FT.b === FT.q.Item
    }

    function kT(TT) {
      var wT, NT;
      const dT = TT & FT.e;
      switch (TT >>> FT.b) {
        case FT.q.Lifeform:
          return null !== (wT = hT.g[dT]) && void 0 !== wT ? wT : null;
        case FT.q.Throwable:
          return null !== (NT = mT.j[dT]) && void 0 !== NT ? NT : null;
        case FT.q.Mesh:
          return "Mesh";
        case FT.q.Audio:
          return "AudioEntity";
        case FT.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const XT = new TextDecoder;

    function UT(TT, wT, NT) {
      if (NT < WT.Qd.HEAD_BYTES) return null;
      const dT = TT.getUint32(wT, !0),
        yT = TT.getUint32(wT + 20, !0),
        rT = TT.getUint32(wT + 24, !0),
        xT = WT.Qd.HEAD_BYTES + (0, WT.He)(yT);
      if (dT !== WT.Qd.UPDATE && dT !== WT.Qd.REMOVE || yT > NT || xT + rT > NT) return null;
      const YT = (NT, dT) => XT.decode(new Uint8Array(TT.buffer, TT.byteOffset + wT + NT, dT)),
        GT = TT.getFloat64(wT + 12, !0);
      return {
        op: dT,
        level: TT.getFloat64(wT + 4, !0),
        durationMs: Number.isNaN(GT) ? null : GT,
        name: YT(WT.Qd.HEAD_BYTES, yT),
        icon: YT(xT, rT)
      }
    }

    function lT(TT, wT, NT) {
      return new BT.d(`event ${TT} at ${wT} of ${NT} bytes`)
    }
    var bT = NT(8822),
      gT = NT(414);
    var eT = NT(40621),
      LT = NT(2508),
      ET = NT(11405),
      iT = NT(42181),
      cT = NT(2443),
      KT = NT(40524);
    const jT = ["linear", "easeIn", "easeOut", "easeInOut"],
      PT = ["feet", "eye"],
      qT = ["movement", "camera", "cursor"],
      zT = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function sT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (TT === wT || Number.isNaN(TT) && Number.isNaN(wT)) return !0;
      if ("object" !== typeof TT || "object" !== typeof wT || null === TT || null === wT || Array.isArray(TT) !== Array.isArray(wT)) return !1;
      const dT = TT,
        yT = wT;
      for (const rT of new Set([...Object.keys(dT), ...Object.keys(yT)]))
        if (!NT.includes(rT) && !sT(dT[rT], yT[rT])) return !1;
      return !0
    }
    const aT = 1e4,
      pT = 10,
      nT = 120,
      vT = 128,
      JT = 5e3,
      OT = 1e4,
      CT = 5e3,
      ZT = 200,
      IT = 333,
      tT = 180,
      QT = 64,
      HT = 6e5,
      Tw = 64,
      ww = 128,
      Nw = 360,
      dw = 90,
      yw = 1e6,
      rw = 1e-6,
      xw = -1,
      Yw = 2,
      Gw = "#000000";
    var ow = NT(40747);

    function Vw(TT, wT, NT, dT) {
      if (!(dT > 0)) return wT;
      const yT = wT > TT ? Math.min(wT, TT + NT / dT) : Math.max(wT, TT - NT / dT);
      return Math.abs(wT - yT) < 1e-9 ? wT : yT
    }
    class hw {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.eC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Gw,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(TT) {
        !this.isGoingOut() && this.sinceTurnMs < IT ? this.waiting = {
          turn: "out",
          transition: TT
        } : (this.waiting = null, this.startOut(TT))
      }
      fadeIn(TT) {
        this.isGoingOut() ? this.sinceTurnMs < IT ? this.waiting = {
          turn: "in",
          minMs: TT
        } : (this.waiting = null, this.startIn(TT)) : this.waiting = null
      }
      advance(TT) {
        const wT = this.waiting;
        if (null === wT) return this.step(TT);
        const NT = IT - this.sinceTurnMs;
        if (NT > TT) return this.step(TT);
        const dT = this.step(NT);
        return this.waiting = null, "out" === wT.turn ? this.startOut(wT.transition) : this.startIn(wT.minMs), this.step(TT - NT) || dT
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(TT) {
        ("in" === this.phase || null === this.phase && this.clearMs < IT) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = TT.colour), this.outMs = TT.outMs, this.holdMs = TT.holdMs, this.inMs = TT.inMs
      }
      startIn(TT) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(TT, this.inMs)
      }
      step(TT) {
        const wT = this.screen;
        this.sinceTurnMs += TT, null === this.phase && (this.clearMs += TT);
        let NT = !1,
          dT = TT;
        if ("out" === this.phase) {
          const yT = (1 - wT.alpha) * this.outMs;
          if (wT.alpha = Vw(wT.alpha, 1, TT, this.outMs), wT.alpha < 1) return !1;
          this.phase = "hold", this.eC = 0, dT = Math.max(0, TT - yT), NT = !0
        }
        let yT = TT;
        if ("hold" === this.phase) {
          this.eC += dT;
          const TT = Math.min(this.eC - this.holdMs, this.sinceTurnMs - IT);
          if (TT < 0 || NT) return NT;
          this.phase = "in", this.sinceTurnMs = TT, yT = TT
        }
        return "in" === this.phase && (wT.alpha = Vw(wT.alpha, 0, yT, this.inMs), wT.alpha <= 0 && (this.phase = null, this.clearMs = 0)), NT
      }
    }
    const mw = {
      uC: 0,
      gC: 0
    };

    function Ww(TT, wT) {
      return wT[0] = TT[0], wT[1] = TT[1], wT[2] = TT[2], wT
    }

    function Bw(TT, wT) {
      return Ww(TT.position, wT.position), wT.heading = TT.heading, wT.pitch = TT.pitch, wT.fov = TT.fov, wT
    }

    function Fw(TT, wT) {
      return Array.isArray(TT) && TT.length === wT && TT.every(Number.isFinite)
    }

    function Rw(TT) {
      return Fw(TT.position, 3) && Number.isFinite(TT.heading) && Number.isFinite(TT.pitch) && Number.isFinite(TT.fov)
    }
    const Sw = jT,
      Aw = qT,
      Dw = PT;

    function Mw(TT, wT, NT, dT) {
      return Number.isFinite(TT) ? Math.min(NT, Math.max(wT, TT)) : dT
    }

    function uw(TT, wT, NT) {
      return void 0 !== TT && Number.isFinite(TT) ? Math.min(NT, Math.max(wT, TT)) : void 0
    }

    function fw(TT) {
      const wT = yw;
      return [Math.min(wT, Math.max(-wT, TT[0])), Math.min(wT, Math.max(-wT, TT[1])), Math.min(wT, Math.max(-wT, TT[2]))]
    }

    function kw(TT) {
      return "string" === typeof TT ? TT : Fw(TT, 3) ? fw(TT) : void 0
    }
    const Xw = new RegExp("^-[1-9][0-9]*$");

    function Uw(TT) {
      return "string" === typeof TT && Xw.test(TT)
    }

    function lw(TT) {
      const wT = [];
      if (!Array.isArray(TT)) return wT;
      for (const NT of TT.slice(0, Tw)) {
        const TT = kw(NT);
        void 0 === TT || "string" === typeof TT && !Uw(TT) || wT.push(TT)
      }
      return wT
    }

    function bw(TT) {
      if (!Fw(TT, 3)) return;
      const wT = Math.max(Math.abs(TT[0]), Math.abs(TT[1]), Math.abs(TT[2])),
        NT = Math.hypot(TT[0] / wT, TT[1] / wT, TT[2] / wT);
      return 0 === wT || wT * NT < rw ? void 0 : [TT[0] / wT / NT, TT[1] / wT / NT, TT[2] / wT / NT]
    }

    function gw(TT) {
      if (void 0 !== TT) return "string" === typeof TT ? Sw.includes(TT) ? TT : void 0 : Fw(TT, 4) ? [Mw(TT[0], 0, 1, 0), Mw(TT[1], xw, Yw, 0), Mw(TT[2], 0, 1, 1), Mw(TT[3], xw, Yw, 1)] : "linear"
    }

    function ew(TT) {
      if (TT) return {
        maxYaw: Mw(TT.maxYaw, 0, tT, 0),
        maxPitch: Mw(TT.maxPitch, 0, tT, 0),
        returnMs: uw(TT.returnMs, 0, OT)
      }
    }
    const Lw = new RegExp("^#[0-9a-fA-F]{6}$");

    function Ew(TT) {
      var wT;
      if ("object" !== typeof TT || null === TT) return;
      const NT = CT,
        dT = ZT;
      return {
        colour: "string" === typeof TT.colour && Lw.test(TT.colour) ? TT.colour : Gw,
        outMs: Mw(TT.outMs, dT, NT, dT),
        holdMs: Mw(null !== (wT = TT.holdMs) && void 0 !== wT ? wT : 0, 0, NT, 0),
        inMs: Mw(TT.inMs, dT, NT, dT)
      }
    }

    function iw(TT) {
      return !0 === TT || void 0
    }

    function Kw(TT) {
      if ("object" !== typeof TT || null === TT) return !1;
      const wT = TT.lookAt;
      return Number.isFinite(TT.timeMs) && Fw(TT.position, 3) && (void 0 === wT || "string" === typeof wT || Fw(wT, 3))
    }

    function jw(TT) {
      return {
        ...TT,
        timeMs: Mw(TT.timeMs, 0, HT, 0),
        position: fw(TT.position),
        lookAt: kw(TT.lookAt),
        lookDirection: bw(TT.lookDirection),
        fov: uw(TT.fov, pT, nT),
        easing: gw(TT.easing)
      }
    }

    function Pw(TT) {
      const wT = [];
      if (!Array.isArray(TT)) return wT;
      for (const NT of TT.slice(0, QT)) {
        if (!Kw(NT)) continue;
        const TT = jw(NT);
        (0 === wT.length || TT.timeMs > wT[wT.length - 1].timeMs) && wT.push(TT)
      }
      return wT
    }
    var qw = NT(40756),
      zw = NT(40322);

    function sw(TT, wT) {
      for (let NT = 0; NT < wT.length; NT++) wT[NT] = TT[NT]
    }

    function aw(TT, wT) {
      var NT;
      return null !== (NT = TT.fov) && void 0 !== NT ? NT : wT.getDefaultFov()
    }

    function pw(TT, wT, NT, dT, yT) {
      const rT = 2 / dT,
        xT = Math.exp(-rT * yT);
      for (let YT = 0; YT < TT.length; YT++) {
        const dT = TT[YT] - NT[YT],
          GT = (wT[YT] + rT * dT) * yT;
        TT[YT] = NT[YT] + (dT + GT) * xT, wT[YT] = (wT[YT] - rT * GT) * xT
      }
    }
    class nw {
      constructor(TT, wT, NT, dT) {
        var yT, rT, xT, YT, GT;
        this.settings = TT, this.rm = wT, this.targets = NT, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.VR = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, KT.y)((0, cT.n)(null !== (yT = TT.viewHeading) && void 0 !== yT ? yT : 0)),
          pitch: (0, KT.n)((0, cT.n)(null !== (rT = TT.viewElevation) && void 0 !== rT ? rT : 45))
        }, this.closestDistance = null !== (xT = TT.closestDistance) && void 0 !== xT ? xT : Math.min(6, null !== (YT = TT.furthestDistance) && void 0 !== YT ? YT : 1 / 0), this.furthestDistance = null !== (GT = TT.furthestDistance) && void 0 !== GT ? GT : Math.max(64, this.closestDistance);
        const oT = (0, KT.j)(this.base.heading, this.base.pitch, this.forward),
          VT = dT.position,
          hT = this.closestDistance;
        this.goal = [VT[0] + oT[0] * hT, VT[1] + oT[1] * hT, VT[2] + oT[2] * hT, hT, this.base.heading, this.base.pitch]
      }
      update(TT, wT, NT) {
        var dT, yT;
        this.placeGoal(null !== (dT = this.settings.fov) && void 0 !== dT ? dT : this.rm.getBaseFov()), this.goal[4] = (0, KT.D)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const rT = null !== (yT = this.settings.smoothMs) && void 0 !== yT ? yT : 400;
        !this.started || rT < 1 ? (sw(this.goal, this.smoothed), this.VR.fill(0), this.started = !0) : pw(this.smoothed, this.VR, this.goal, rT, TT), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, KT.n)(this.smoothed[5]), wT.apply(this.angles, NT);
        const xT = (0, KT.j)(NT.heading, NT.pitch, this.forward);
        for (let YT = 0; YT < 3; YT++) NT.position[YT] = this.smoothed[YT] - xT[YT] * this.smoothed[3];
        NT.fov = aw(this.settings, this.rm)
      }
      continueFrom(TT) {
        TT instanceof nw && (sw(TT.goal, this.goal), sw(TT.smoothed, this.smoothed), sw(TT.VR, this.VR), this.framedTargets = TT.framedTargets, this.started = TT.started)
      }
      reset() {
        this.VR.fill(0), this.started = !1
      }
      placeGoal(TT) {
        var wT;
        let NT = 0;
        for (const oT of this.settings.targets) {
          const TT = this.targets.currentAimPoint(oT);
          TT && Ww(TT, this.pointAt(NT++))
        }
        if (NT > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const TT = this.targets.aimPoint(this.rm.localPlayerId);
          TT && Ww(TT, this.pointAt(NT++))
        }
        const dT = this.goal;
        if (0 === NT) return void(dT[3] = this.withinDistances(dT[3]));
        for (let oT = 0; oT < 3; oT++) {
          let TT = 1 / 0,
            wT = -1 / 0;
          for (let dT = 0; dT < NT; dT++) TT = Math.min(TT, this.points[dT][oT]), wT = Math.max(wT, this.points[dT][oT]);
          dT[oT] = (TT + wT) / 2
        }
        let yT = 0;
        for (let oT = 0; oT < NT; oT++) {
          const TT = this.points[oT];
          yT = Math.max(yT, Math.hypot(TT[0] - dT[0], TT[1] - dT[1], TT[2] - dT[2]))
        }
        const rT = Math.tan((0, cT.n)(TT) / 2),
          xT = Math.atan(rT * (!0 === this.settings.letterbox ? zw.d : 1)),
          YT = Math.atan(rT * this.rm.getAspectRatio()),
          GT = (yT + (null !== (wT = this.settings.padding) && void 0 !== wT ? wT : 2)) / Math.sin(Math.min(xT, YT));
        dT[3] = this.withinDistances(GT)
      }
      withinDistances(TT) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, TT))
      }
      pointAt(TT) {
        return TT === this.points.length && this.points.push([0, 0, 0]), this.points[TT]
      }
    }
    class vw {
      constructor(TT) {
        this.limits = TT, this.yawOffset = 0, this.pitchOffset = 0, this.eW = 0, this.pointedAt = null
      }
      continueFrom(TT) {
        this.limits && (this.yawOffset = TT.yawOffset, this.pitchOffset = TT.pitchOffset, this.eW = TT.eW)
      }
      update(TT, wT) {
        const NT = this.limits;
        if (!NT) return;
        const dT = Number.isFinite(wT.uC) ? wT.uC : 0,
          yT = Number.isFinite(wT.gC) ? wT.gC : 0;
        if (wT.pointedAt) this.eW = 0, this.pointedAt = {
          heading: wT.pointedAt.heading,
          pitch: wT.pointedAt.pitch
        };
        else if (0 !== dT || 0 !== yT) this.eW = 0, this.yawOffset += dT, this.pitchOffset += yT;
        else {
          const wT = Math.max(0, this.eW + TT - 200) - Math.max(0, this.eW - 200);
          if (this.eW += TT, void 0 !== NT.returnMs && wT > 0) {
            const TT = NT.returnMs > 0 ? Math.exp(-3 * wT / NT.returnMs) : 0;
            this.yawOffset *= TT, this.pitchOffset *= TT
          }
        }
        this.clampOffsets(NT)
      }
      clampOffsets(TT) {
        if (TT.maxYaw >= 180) this.yawOffset = (0, KT.C)(0, this.yawOffset);
        else {
          const wT = (0, cT.n)(TT.maxYaw);
          this.yawOffset = Math.max(-wT, Math.min(wT, this.yawOffset))
        }
        const wT = (0, cT.n)(TT.maxPitch);
        this.pitchOffset = Math.max(-wT, Math.min(wT, this.pitchOffset))
      }
      apply(TT, wT) {
        this.pointedAt && this.limits && (this.yawOffset = (0, KT.C)(TT.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - TT.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const NT = (0, KT.n)(TT.pitch + this.pitchOffset);
        this.pitchOffset = NT - TT.pitch, wT.heading = (0, KT.y)(TT.heading + this.yawOffset), wT.pitch = NT
      }
      unapply(TT, wT) {
        wT.heading = (0, KT.y)(TT.heading - this.yawOffset), wT.pitch = (0, KT.n)(TT.pitch - this.pitchOffset)
      }
    }
    const Jw = 1e-6;

    function Ow(TT) {
      return Math.sqrt(TT[0] * TT[0] + TT[1] * TT[1] + TT[2] * TT[2])
    }

    function Cw(TT, wT, NT, dT, yT) {
      const rT = yT * yT,
        xT = rT * yT;
      return (2 * xT - 3 * rT + 1) * TT + (xT - 2 * rT + yT) * wT + (-2 * xT + 3 * rT) * NT + (xT - rT) * dT
    }

    function Zw(TT, wT, NT, dT, yT) {
      const rT = yT * yT;
      return (6 * rT - 6 * yT) * TT + (3 * rT - 4 * yT + 1) * wT + (-6 * rT + 6 * yT) * NT + (3 * rT - 2 * yT) * dT
    }

    function Iw(TT, wT) {
      const NT = wT[0] - TT[0],
        dT = wT[1] - TT[1],
        yT = wT[2] - TT[2];
      return Math.sqrt(NT * NT + dT * dT + yT * yT)
    }

    function tw(TT, wT, NT, dT, yT, rT) {
      for (let xT = 0; xT < 3; xT++) rT[xT] = yT ? TT[xT] * dT : NT[xT] - wT[xT];
      return yT && function(TT, wT) {
        const NT = Ow(TT);
        if (NT > wT) {
          const dT = wT / NT;
          TT[0] *= dT, TT[1] *= dT, TT[2] *= dT
        }
      }(rT, 3 * Iw(wT, NT)), rT
    }

    function Qw(TT, wT, NT, dT) {
      for (let yT = 0; yT < 3; yT++) dT[yT] = 6 * (wT[yT] - TT[yT]) - 2 * NT[yT];
      if (Ow(dT) < Jw)
        for (let yT = 0; yT < 3; yT++) dT[yT] = wT[yT] - TT[yT];
      return dT
    }

    function Hw(TT, wT) {
      return [2 * wT[0] - TT[0], 2 * wT[1] - TT[1], 2 * wT[2] - TT[2]]
    }

    function TN(TT, wT, NT, dT, yT, rT, xT) {
      if (!rT && !xT) return 0;
      const YT = rT ? TT : 2 * wT - NT,
        GT = xT ? NT : 2 * wT - TT,
        oT = rT ? dT : yT,
        VT = xT ? yT : dT,
        hT = (wT - YT) / oT,
        mT = (GT - wT) / VT;
      if (hT * mT <= 0) return 0;
      const WT = (GT - YT) / (oT + VT),
        BT = 3 * Math.min(Math.abs(hT), Math.abs(mT));
      return Math.max(-BT, Math.min(BT, WT))
    }

    function wN(TT, wT, NT, dT, yT, rT, xT) {
      const {
        u: YT,
        segmentMs: GT
      } = TT;
      if (!TT.curved) return NT + (dT - NT) * YT;
      return Cw(NT, TN(wT, NT, dT, TT.beforeMs, GT, rT, !0) * GT, dT, TN(NT, dT, yT, GT, TT.afterMs, !0, xT) * GT, YT)
    }

    function NN(TT) {
      return Math.abs(TT.pitch) >= KT.d
    }
    class dN {
      constructor(TT, wT, NT, dT, yT) {
        this.nodes = TT, this.prevNodes = NT, this.nextNodes = dT, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = TT.map(((TT, NT) => this.nodeTangent(wT, yT, NT)))
      }
      sample(TT, wT, NT) {
        const {
          index: dT,
          toIndex: yT,
          segmentMs: rT,
          curved: xT
        } = TT, YT = this.fromAngles, GT = this.toAngles, oT = this.nodeAngles(dT, NT.position, wT, YT), VT = this.nodeAngles(yT, NT.position, wT, GT);
        if (rT > 0 && "aim" !== oT && "aim" !== VT && this.liveTangent(TT, YT)) return NT.heading = (0, KT.y)(YT.heading), void(NT.pitch = YT.pitch);
        if ("none" === oT && "none" === VT) return;
        !xT && rT > 0 && ("tangent" === oT && this.liveTangent(TT, YT), "tangent" === VT && this.liveTangent(TT, GT)), "none" === oT ? (0, KT.r)(GT, YT) : "none" === VT && (0, KT.r)(YT, GT);
        const hT = xT && TT.beforeIndex >= 0 && "none" !== this.nodeAngles(TT.beforeIndex, NT.position, wT, this.beforeAngles),
          mT = xT && TT.afterIndex >= 0 && "none" !== this.nodeAngles(TT.afterIndex, NT.position, wT, this.afterAngles),
          WT = (0, KT.D)(YT.heading, GT.heading),
          BT = wN(TT, hT ? (0, KT.D)(YT.heading, this.beforeAngles.heading) : 0, YT.heading, WT, mT ? (0, KT.D)(WT, this.afterAngles.heading) : 0, hT, mT);
        NT.heading = (0, KT.y)(BT), NT.pitch = (0, KT.n)(wN(TT, this.beforeAngles.pitch, YT.pitch, GT.pitch, this.afterAngles.pitch, hT, mT))
      }
      nodeAngles(TT, wT, NT, dT) {
        const yT = this.rawNodeAngles(TT, wT, NT, dT);
        return "none" !== yT && NN(dT) && !this.borrowHeading(this.prevNodes[TT], wT, NT, dT) && this.borrowHeading(this.nextNodes[TT], wT, NT, dT), yT
      }
      borrowHeading(TT, wT, NT, dT) {
        const yT = this.borrowedAngles;
        return !(TT < 0 || "none" === this.rawNodeAngles(TT, wT, NT, yT) || NN(yT)) && (dT.heading = yT.heading, !0)
      }
      rawNodeAngles(TT, wT, NT, dT) {
        const yT = this.nodes[TT].keyframe;
        if (yT.lookDirection) return (0, KT.u)(yT.lookDirection, dT), "aim";
        if (void 0 !== yT.lookAt) {
          const TT = NT(yT.lookAt);
          if (TT) return (0, KT.x)(wT, TT, dT), "aim"
        }
        const rT = this.tangents[TT];
        return rT ? ((0, KT.r)(rT, dT), "tangent") : "none"
      }
      liveTangent(TT, wT) {
        const NT = this.nodes[TT.index].position,
          dT = this.nodes[TT.toIndex].position,
          yT = this.derivative;
        for (let rT = 0; rT < 3; rT++) yT[rT] = Zw(NT[rT], TT.fromTangent[rT], dT[rT], TT.toTangent[rT], TT.u);
        return Ow(yT) > 1e-9 ? ((0, KT.u)(yT, wT), !0) : !(Iw(NT, dT) < Jw) && ((0, KT.u)(Qw(NT, dT, TT.u < .5 ? TT.toTangent : TT.fromTangent, yT), wT), !0)
      }
      nodeTangent(TT, wT, NT) {
        var dT;
        const yT = TT[NT];
        if (Ow(yT) > 1e-9) return (0, KT.u)(yT, {
          heading: 0,
          pitch: 0
        });
        const rT = null !== (dT = this.restDirectionTo(NT, NT + 1, TT, wT)) && void 0 !== dT ? dT : this.restDirectionTo(NT, NT - 1, TT, wT);
        return rT ? (0, KT.u)(rT, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(TT, wT, NT, dT) {
        const yT = this.nodes[TT],
          rT = this.nodes[wT];
        if (!rT || Iw(yT.position, rT.position) < Jw) return null;
        const [xT, YT] = wT > TT ? [yT, rT] : [rT, yT], GT = tw(NT[wT], xT.position, YT.position, YT.timeMs - xT.timeMs, dT, [0, 0, 0]);
        return Qw(xT.position, YT.position, GT, [0, 0, 0])
      }
    }

    function yN(TT, wT) {
      const NT = TT.lookDirection || wT.lookDirection ? function(TT, wT) {
        if (!TT || !wT) return TT === wT;
        const NT = Ow(TT),
          dT = Ow(wT);
        return Math.hypot(TT[0] / NT - wT[0] / dT, TT[1] / NT - wT[1] / dT, TT[2] / NT - wT[2] / dT) < Jw
      }(TT.lookDirection, wT.lookDirection) : (dT = TT.lookAt, yT = wT.lookAt, "object" !== typeof dT || "object" !== typeof yT ? dT === yT : Iw(dT, yT) < Jw);
      var dT, yT;
      return Iw(TT.position, wT.position) < Jw && TT.fov === wT.fov && NT
    }
    class rN {
      constructor(TT, wT, NT) {
        if (this.smooth = wT, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === TT.length) throw new Error("A camera path needs at least one keyframe");
        for (let xT = 1; xT < TT.length; xT++)
          if (!(TT[xT].timeMs > TT[xT - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = TT.map((TT => {
          var wT;
          return {
            timeMs: TT.timeMs,
            position: [...TT.position],
            keyframe: TT,
            easing: (0, ow.t)(null !== (wT = TT.easing) && void 0 !== wT ? wT : "linear")
          }
        }));
        const dT = this.nodes[0],
          yT = this.nodes[this.nodes.length - 1],
          rT = NT && this.nodes.length > 1;
        rT && !yN(dT.keyframe, yT.keyframe) && this.nodes.push({
          ...dT,
          timeMs: yT.timeMs + (yT.timeMs - dT.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = rT ? this.nodes[this.nodes.length - 1].timeMs - dT.timeMs : 0, this.prevNodes = this.nodes.map(((TT, wT) => this.neighbour(wT, -1))), this.nextNodes = this.nodes.map(((TT, wT) => this.neighbour(wT, 1))), this.prevGaps = this.prevNodes.map(((TT, wT) => TT >= 0 ? this.gapMs(wT, -1) : 0)), this.nextGaps = this.nextNodes.map(((TT, wT) => TT >= 0 ? this.gapMs(wT, 1) : 0)), this.velocities = this.nodes.map(((TT, wT) => {
          const NT = this.prevNodes[wT],
            dT = this.nextNodes[wT];
          return function(TT, wT, NT, dT, yT, rT) {
            if (rT[0] = 0, rT[1] = 0, rT[2] = 0, !TT && !NT) return rT;
            const xT = null !== TT && void 0 !== TT ? TT : Hw(null !== NT && void 0 !== NT ? NT : wT, wT),
              YT = null !== NT && void 0 !== NT ? NT : Hw(null !== TT && void 0 !== TT ? TT : wT, wT),
              GT = TT ? dT : yT,
              oT = NT ? yT : dT,
              VT = Iw(xT, wT),
              hT = Iw(wT, YT);
            if (VT < Jw || hT < Jw) return rT;
            const mT = Math.sqrt(VT),
              WT = Math.sqrt(hT),
              BT = (mT + WT) / (GT + oT);
            for (let FT = 0; FT < 3; FT++) {
              const TT = (wT[FT] - xT[FT]) / mT - (YT[FT] - xT[FT]) / (mT + WT) + (YT[FT] - wT[FT]) / WT;
              rT[FT] = TT * BT
            }
            return rT
          }(NT >= 0 ? this.nodes[NT].position : null, TT.position, dT >= 0 ? this.nodes[dT].position : null, this.prevGaps[wT], this.nextGaps[wT], [0, 0, 0])
        })), this.aim = new dN(this.nodes, this.velocities, this.prevNodes, this.nextNodes, wT)
      }
      sample(TT, wT, NT, dT) {
        const yT = this.findSegment(this.pathTime(TT));
        this.samplePosition(yT, dT.position), this.aim.sample(yT, wT, dT);
        const {
          beforeIndex: rT,
          afterIndex: xT
        } = yT;
        dT.fov = wN(yT, rT >= 0 ? this.fovAt(rT, NT) : 0, this.fovAt(yT.index, NT), this.fovAt(yT.toIndex, NT), xT >= 0 ? this.fovAt(xT, NT) : 0, rT >= 0, xT >= 0)
      }
      pathTime(TT) {
        const wT = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || TT <= wT) return TT;
        const NT = TT - wT;
        return wT + NT - this.loopMs * Math.floor(NT / this.loopMs)
      }
      findSegment(TT) {
        const wT = this.nodes,
          NT = this.segment;
        let dT = NT.index;
        for (TT < wT[dT].timeMs && (dT = 0); dT < wT.length - 2 && wT[dT + 1].timeMs <= TT;) dT++;
        const yT = Math.min(dT + 1, wT.length - 1),
          rT = wT[yT].timeMs - wT[dT].timeMs;
        return NT.index = dT, NT.toIndex = yT, NT.segmentMs = rT, NT.u = rT > 0 ? (0, ow.r)((TT - wT[dT].timeMs) / rT, wT[dT].easing) : 1, NT.curved = this.smooth && rT > 0, NT.beforeIndex = this.prevNodes[dT], NT.afterIndex = this.nextNodes[yT], NT.beforeMs = this.prevGaps[dT], NT.afterMs = this.nextGaps[yT], NT
      }
      samplePosition(TT, wT) {
        const {
          fromTangent: NT,
          toTangent: dT,
          curved: yT
        } = TT, rT = this.nodes[TT.index].position, xT = this.nodes[TT.toIndex].position;
        tw(this.velocities[TT.index], rT, xT, TT.segmentMs, yT, NT), tw(this.velocities[TT.toIndex], rT, xT, TT.segmentMs, yT, dT);
        const YT = TT.u;
        for (let GT = 0; GT < 3; GT++) wT[GT] = yT ? Cw(rT[GT], NT[GT], xT[GT], dT[GT], YT) : rT[GT] + (xT[GT] - rT[GT]) * YT
      }
      fovAt(TT, wT) {
        var NT;
        return null !== (NT = this.nodes[TT].keyframe.fov) && void 0 !== NT ? NT : wT
      }
      neighbour(TT, wT) {
        const NT = this.nodes.length - 1,
          dT = TT + wT;
        return dT >= 0 && dT <= NT ? dT : this.loopMs <= 0 || NT < 2 ? -1 : dT < 0 ? NT - 1 : 1
      }
      gapMs(TT, wT) {
        const NT = this.nodes.length - 1;
        if (1 === wT) {
          const wT = TT === NT ? 0 : TT;
          return this.nodes[wT + 1].timeMs - this.nodes[wT].timeMs
        }
        const dT = 0 === TT ? NT : TT;
        return this.nodes[dT].timeMs - this.nodes[dT - 1].timeMs
      }
    }

    function xN(TT, wT, NT) {
      return null !== NT && Number.isFinite(NT) ? (TT.set(wT, NT), NT) : TT.get(wT)
    }
    class YN {
      constructor(TT) {
        this.rm = TT, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = wT => TT.getEntityPosition(wT), this.readAimPoint = wT => TT.getEntityAimPoint(wT)
      }
      aimPoint(TT) {
        return "string" !== typeof TT ? Fw(TT, 3) ? TT : null : this.resolve(TT, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(TT) {
        const wT = "string" === typeof TT ? this.rm.getEntityAimPoint(TT) : TT;
        return wT && Fw(wT, 3) ? wT : null
      }
      feetPosition(TT) {
        return this.resolve(TT, this.readFeet, this.lastFeet)
      }
      heading(TT) {
        const wT = xN(this.lastHeadings, TT, this.rm.getEntityHeading(TT));
        return void 0 !== wT ? wT : TT === this.rm.localPlayerId ? 0 : this.heading(this.rm.localPlayerId)
      }
      pitch(TT) {
        var wT;
        return null !== (wT = xN(this.lastPitches, TT, this.rm.getEntityPitch(TT))) && void 0 !== wT ? wT : 0
      }
      lookHeading(TT) {
        var wT;
        return null !== (wT = xN(this.lastLookHeadings, TT, this.rm.getEntityLookHeading(TT))) && void 0 !== wT ? wT : this.heading(TT)
      }
      resolve(TT, wT, NT) {
        const dT = wT(TT);
        let yT = NT.get(TT);
        return dT && Fw(dT, 3) ? (yT || (yT = [0, 0, 0], NT.set(TT, yT)), yT[0] = dT[0], yT[1] = dT[1], yT[2] = dT[2], yT) : yT || (TT === this.rm.localPlayerId ? null : this.resolve(this.rm.localPlayerId, wT, NT))
      }
    }
    const GN = 20 * Math.PI / 180,
      oN = Math.cos(GN);
    class VN {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(TT, wT, NT, dT) {
        this.advance(dT);
        const yT = this.slice;
        TT < wT && (TT < this.nearest[yT] || !this.holdsAlong(yT, NT)) && (this.nearest[yT] = TT, this.nearestDir.set(NT, 3 * yT));
        let rT = Math.min(TT, wT);
        for (let GT = 0; GT < 8; GT++) this.nearest[GT] < rT && this.holdsAlong(GT, NT) && (rT = this.nearest[GT]);
        const xT = this.distance,
          YT = xT < 0 || rT <= xT ? rT : rT + (xT - rT) * Math.exp(-dT / 150);
        return wT - YT < .001 ? (this.reset(), wT) : (this.distance = YT, YT)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      I9(TT) {
        this.distance = TT.distance, this.nearest.set(TT.nearest), this.nearestDir.set(TT.nearestDir), this.slice = TT.slice, this.sliceLeftMs = TT.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(TT, wT) {
        const NT = 3 * TT;
        return wT[0] * this.nearestDir[NT] + wT[1] * this.nearestDir[NT + 1] + wT[2] * this.nearestDir[NT + 2] >= oN
      }
      advance(TT) {
        if (TT >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= TT; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function hN(TT) {
      return {
        heading: TT.heading,
        pitch: TT.pitch
      }
    }

    function mN(TT, wT) {
      Number.isFinite(TT.heading) && Number.isFinite(TT.pitch) || (0, KT.r)(wT, TT)
    }

    function WN(TT, wT, NT, dT, yT) {
      if (wT) return void(0, KT.u)(wT, yT);
      const rT = dT.aimPoint(NT);
      rT && (0, KT.x)(TT, rT, yT)
    }
    class BN {
      constructor(TT, wT, NT, dT) {
        this.settings = TT, this.rm = wT, this.targets = NT, this.base = void 0, this.base = hN(dT)
      }
      update(TT, wT, NT) {
        var dT;
        const yT = this.settings;
        Ww(yT.position, NT.position), WN(yT.position, yT.lookDirection, null !== (dT = yT.lookAt) && void 0 !== dT ? dT : this.rm.localPlayerId, this.targets, this.base), wT.apply(this.base, NT), NT.fov = aw(yT, this.rm)
      }
      continueFrom(TT) {
        TT instanceof BN && (0, KT.r)(TT.base, this.base)
      }
      reset(TT) {
        mN(this.base, TT)
      }
    }
    class FN {
      constructor(TT, wT, NT, dT) {
        this.settings = TT, this.rm = wT, this.targets = NT, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.VR = [0, 0, 0], this.started = !1, this.pull = new VN, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new qw.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = hN(dT), this.goal = [...dT.position]
      }
      update(TT, wT, NT, dT) {
        var yT, rT;
        const xT = this.settings,
          YT = null !== (yT = xT.target) && void 0 !== yT ? yT : this.rm.localPlayerId,
          GT = this.targets.feetPosition(YT),
          oT = "eye" === xT.anchor,
          VT = oT && !xT.lookDirection && void 0 === xT.lookAt;
        this.drag.update(dT);
        let hT = !1;
        var mT, WT;
        GT && (hT = this.foundFeet && Iw(this.lastFeet, GT) > 32 + .1 * TT, Ww(GT, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (mT = oT ? this.targets.aimPoint(YT) : null) && void 0 !== mT ? mT : GT, YT), VT || this.drag.orbit(this.goal, null !== (WT = this.targets.aimPoint(YT)) && void 0 !== WT ? WT : GT));
        const BT = null !== (rT = xT.smoothMs) && void 0 !== rT ? rT : 0;
        !this.started || BT < 1 || hT ? (Ww(this.goal, this.smoothed), this.VR.fill(0), this.started = !0) : pw(this.smoothed, this.VR, this.goal, BT, TT), hT && this.pull.reset(), Ww(this.smoothed, NT.position);
        const FT = !0 === xT.avoidTerrain ? this.pullIn(YT, TT, NT) : 1;
        let RT = this.goal;
        if ("target" === xT.offsetSpace) RT = NT.position;
        else if (FT < 1) {
          RT = this.aimOrigin;
          for (let TT = 0; TT < 3; TT++) RT[TT] = NT.position[TT] + (this.goal[TT] - this.smoothed[TT]) * FT
        }
        if (VT) {
          const wT = this.targets.lookHeading(YT),
            NT = this.targets.pitch(YT),
            dT = 1 - Math.exp(-TT / 50),
            yT = (0, KT.y)(this.eyeHeading + (0, KT.C)(this.eyeHeading, wT) * dT),
            rT = this.eyePitch + (NT - this.eyePitch) * dT,
            xT = YT !== this.rm.localPlayerId && Number.isFinite(yT) && Number.isFinite(rT) && !hT;
          this.eyeHeading = xT ? yT : (0, KT.y)(wT), this.eyePitch = xT ? rT : NT, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ST;
          this.eyeHeading = NaN, this.eyePitch = NaN, WN(RT, xT.lookDirection, null !== (ST = xT.lookAt) && void 0 !== ST ? ST : YT, this.targets, this.base)
        }
        wT.apply(VT && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, NT), NT.fov = aw(xT, this.rm)
      }
      continueFrom(TT) {
        TT instanceof FN && sT(TT.settings.target, this.settings.target) && ((0, KT.r)(TT.base, this.base), Ww(TT.goal, this.goal), Ww(TT.lastFeet, this.lastFeet), this.foundFeet = TT.foundFeet, Ww(TT.smoothed, this.smoothed), Ww(TT.VR, this.VR), this.started = TT.started, this.eyeHeading = TT.eyeHeading, this.eyePitch = TT.eyePitch, TT.settings.anchor === this.settings.anchor && this.drag.I9(TT.drag), !0 === TT.settings.avoidTerrain && this.pull.I9(TT.pull))
      }
      reset(TT) {
        mN(this.base, TT), this.VR.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(TT, wT, NT) {
        const dT = this.targets.aimPoint(TT),
          yT = NT.position,
          rT = dT ? Iw(dT, yT) : NaN;
        if (!dT || !(rT > 0)) return this.pull.reset(), 1;
        const xT = this.toCamera;
        for (let GT = 0; GT < 3; GT++) xT[GT] = (yT[GT] - dT[GT]) / rT;
        const YT = this.pull.update(function(TT, wT, NT, dT) {
          const yT = TT.raycastTerrain(wT, NT, dT);
          return null !== yT && Number.isFinite(yT) ? Math.min(dT, Math.max(0, yT - .2)) : dT
        }(this.rm, dT, xT, rT), rT, xT, wT);
        if (YT >= rT) return 1;
        for (let GT = 0; GT < 3; GT++) yT[GT] = dT[GT] + xT[GT] * YT;
        return YT / rT
      }
      placeGoal(TT, wT) {
        const NT = this.settings.offset;
        let dT = NT[0],
          yT = NT[2];
        if ("target" === this.settings.offsetSpace) {
          const TT = this.targets.heading(wT),
            rT = Math.cos(TT),
            xT = Math.sin(TT);
          dT = NT[0] * rT + NT[2] * xT, yT = -NT[0] * xT + NT[2] * rT
        }
        this.goal[0] = TT[0] + dT, this.goal[1] = TT[1] + NT[1], this.goal[2] = TT[2] + yT
      }
    }
    class RN {
      constructor(TT, wT, NT, dT) {
        var yT, rT;
        this.settings = TT, this.rm = wT, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = TT.keyframes.length > 0 ? new rN(TT.keyframes, null === (yT = TT.smooth) || void 0 === yT || yT, null !== (rT = TT.loop) && void 0 !== rT && rT) : null, this.base = Bw(dT, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = TT => NT.aimPoint(TT)
      }
      update(TT, wT, NT) {
        this.elapsedMs += TT;
        const dT = aw(this.settings, this.rm);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, dT, this.base) : this.base.fov = dT, Ww(this.base.position, NT.position), NT.fov = this.base.fov, wT.apply(this.base, NT)
      }
      continueFrom(TT) {
        TT instanceof RN && sT(TT.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = TT.elapsedMs, Bw(TT.base, this.base))
      }
      reset(TT) {
        mN(this.base, TT), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function SN(TT, wT) {
      return function(TT, wT) {
        return sT(TT, wT, zT)
      }(TT, wT)
    }
    class AN {
      constructor(TT, wT, NT) {
        var dT;
        this.settings = TT, this.rm = wT, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const yT = null !== NT && NT.settings.mode === TT.mode,
          rT = yT ? NT.pose : wT.getDefaultPose();
        this.pose = Bw(rT, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Bw(yT ? NT.lastGoodPose : rT, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new vw(TT.playerLook), this.targets = null !== (dT = null === NT || void 0 === NT ? void 0 : NT.targets) && void 0 !== dT ? dT : new YN(wT);
        const xT = Bw(rT, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        yT && NT.look.unapply(xT, xT), this.mode = function(TT, wT, NT, dT) {
          switch (TT.mode) {
            case "fixed":
              return new BN(TT, wT, NT, dT);
            case "follow":
              return new FN(TT, wT, NT, dT);
            case "path":
              return new RN(TT, wT, NT, dT);
            case "frame":
              return new nw(TT, wT, NT, dT)
          }
        }(TT, wT, this.targets, xT), yT && (this.look.continueFrom(NT.look), this.mode.continueFrom(NT.mode))
      }
      update(TT, wT) {
        return this.look.update(TT, wT), this.mode.update(TT, this.look, this.pose, wT), Rw(this.pose) ? Bw(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Bw(this.lastGoodPose, this.pose), this.mode.reset(Rw(this.lastGoodPose) ? this.lastGoodPose : this.rm.getDefaultPose())), this.pose
      }
    }

    function DN(TT) {
      return [0, 0, TT[2], TT[3]]
    }
    class MN {
      constructor(TT) {
        this.rm = TT, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new hw, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(TT) {
        const wT = function(TT) {
          if ("object" !== typeof TT || null === TT) return {
            mode: "default"
          };
          const wT = {
              blendInMs: uw(TT.blendInMs, 0, aT),
              blendEasing: gw(TT.blendEasing),
              transition: Ew(TT.transition),
              letterbox: iw(TT.letterbox),
              hideHud: iw(TT.hideHud)
            },
            NT = {
              mode: "default",
              ...wT
            };
          if ("default" === TT.mode || "fixed" === TT.mode && !Fw(TT.position, 3)) return NT;
          const dT = {
            ...wT,
            fov: uw(TT.fov, pT, nT),
            playerFacing: (yT = TT.playerFacing, Aw.includes(yT) ? yT : void 0),
            playerLook: ew(TT.playerLook)
          };
          var yT, rT, xT;
          switch (TT.mode) {
            case "fixed":
              return {
                ...TT, ...dT, position: fw(TT.position), lookAt: kw(TT.lookAt), lookDirection: bw(TT.lookDirection)
              };
            case "follow":
              return {
                ...TT, ...dT, target: "string" === typeof TT.target ? TT.target : void 0, anchor: (xT = TT.anchor, Dw.includes(xT) ? xT : void 0), lookAt: kw(TT.lookAt), offset: (rT = TT.offset, Array.isArray(rT) ? [Mw(rT[0], -vT, vT, 0), Mw(rT[1], -vT, vT, 0), Mw(rT[2], -vT, vT, 0)] : [0, 0, 0]), lookDirection: bw(TT.lookDirection), smoothMs: uw(TT.smoothMs, 0, JT)
              };
            case "path":
              return {
                ...TT, ...dT, keyframes: Pw(TT.keyframes)
              };
            case "frame":
              return {
                ...TT, ...dT, targets: lw(TT.targets), viewHeading: uw(TT.viewHeading, -Nw, Nw), viewElevation: uw(TT.viewElevation, 0, dw), padding: uw(TT.padding, 0, ww), closestDistance: uw(TT.closestDistance, 0, ww), furthestDistance: uw(TT.furthestDistance, 0, ww), smoothMs: uw(TT.smoothMs, 0, JT)
              };
            default:
              return NT
          }
        }(TT);
        if (sT(wT, this.pending ? this.pending.settings : this.settings)) return;
        const NT = SN(this.settings, wT);
        if (void 0 !== wT.transition && !NT) return this.pending = {
          settings: wT,
          shot: "default" === wT.mode ? null : new AN(wT, this.rm, null)
        }, void this.fade.fadeOut(wT.transition);
        const dT = null !== this.pending;
        this.pending = null, !dT && NT || this.fade.fadeIn(ZT), this.show(wT, !1)
      }
      show(TT, wT) {
        var NT, dT;
        if (sT(TT, this.settings)) return;
        const yT = !wT && SN(this.settings, TT);
        this.settings = TT;
        const rT = null !== this.blend && this.blend.elapsedMs > 0,
          xT = Bw(this.hasOutput ? this.output : this.rm.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === TT.mode ? null : new AN(TT, this.rm, wT ? null : this.shot), yT) return;
        const YT = wT || !this.shot && !this.hasOutput ? 0 : null !== (NT = TT.blendInMs) && void 0 !== NT ? NT : 0;
        if (YT <= 0) return void(this.blend = null);
        const GT = (0, ow.t)(null !== (dT = TT.blendEasing) && void 0 !== dT ? dT : "easeInOut");
        this.blend = {
          from: xT,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: YT,
          easing: rT ? DN(GT) : GT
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
      update(TT, wT) {
        const NT = Number.isFinite(TT) && TT > 0 ? TT : 0;
        if (this.fade.advance(NT) && null !== this.pending) {
          const {
            settings: TT
          } = this.pending;
          this.pending = null, this.show(TT, !0)
        }
        this.loadingPositions.length = 0;
        const dT = this.pending;
        if (null !== dT && void 0 !== dT && dT.shot) {
          const TT = "path" === dT.settings.mode ? 0 : NT;
          this.noteLoadingPosition(dT.shot.update(TT, mw).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const yT = this.shot ? this.shot.update(NT, wT) : this.rm.getDefaultPose();
        this.shot && this.noteLoadingPosition(yT.position);
        const rT = this.blend;
        if (!rT) return this.writeOutput(yT);
        rT.elapsedMs += NT;
        const xT = Math.min(1, rT.elapsedMs / rT.durationMs);
        if (rT.headingDelta = Number.isFinite(rT.headingDelta) ? (0, KT.D)(rT.headingDelta, yT.heading - rT.from.heading) : (0, KT.C)(rT.from.heading, yT.heading), function(TT, wT, NT, dT, yT) {
            for (let rT = 0; rT < 3; rT++) yT.position[rT] = TT.position[rT] + (wT.position[rT] - TT.position[rT]) * dT;
            yT.heading = (0, KT.y)(TT.heading + NT * dT), yT.pitch = TT.pitch + (wT.pitch - TT.pitch) * dT, yT.fov = TT.fov + (wT.fov - TT.fov) * dT
          }(rT.from, yT, rT.headingDelta, (0, ow.r)(xT, rT.easing), this.mixed), xT >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else rT.fromScripted && this.noteLoadingPosition(rT.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(TT) {
        if (TT.every(Number.isFinite)) {
          const wT = this.loadingPositions;
          wT.push(Ww(TT, this.loadingSlots[wT.length]))
        }
      }
      writeOutput(TT) {
        const wT = this.output;
        Rw(TT) ? Bw(TT, wT) : this.hasOutput || Bw(this.rm.getDefaultPose(), wT), wT.pitch = (0, KT.n)(wT.pitch);
        const NT = this.rm.getDefaultFov(),
          dT = Number.isFinite(NT) && NT > 0 && NT < 180,
          yT = dT ? Math.min(pT, NT) : pT,
          rT = dT ? Math.max(nT, NT) : nT;
        return wT.fov = Number.isFinite(wT.fov) ? Math.min(rT, Math.max(yT, wT.fov)) : rT, this.hasOutput = !0, wT
      }
    }
    var uN = NT(41871),
      fN = NT(4050);

    function kN(TT) {
      if (!Uw(TT)) return null;
      const wT = Number(TT);
      return (0 | wT) === wT ? wT : null
    }
    class XN {
      constructor(TT) {
        this.api = TT, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Xy = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = FT.Tc, this.localName = String(FT.Tc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Xy = null;
        const TT = this.api.queries.directorView() >= FT.wb.BYTES ? this.api.scratchData(FT.wb.BYTES, "the director's view") : null;
        null !== TT && (this.defaultFov = (0, cT.D)(FT.wb.fov(TT, 0)), this.baseFov = (0, cT.D)(FT.wb.baseFov(TT, 0)), this.aspect = FT.wb.aspect(TT, 0), this.bodyHeading = FT.wb.bodyHeading(TT, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(TT) {
        this.viewHeading = TT
      }
      get localPlayerId() {
        const TT = FT.r.localId(this.api.apiView, 0);
        return TT !== this.localId && (this.localId = TT, this.localName = String(TT)), this.localName
      }
      getEntityPosition(TT) {
        return this.readEntity(TT) ? this.entityFeet : null
      }
      getEntityAimPoint(TT) {
        return this.readEntity(TT) ? this.entityAim : null
      }
      getEntityHeading(TT) {
        const wT = kN(TT);
        if (null === wT) return null;
        const NT = FT.r.localId(this.api.apiView, 0);
        return wT === NT && NT !== FT.Tc ? this.viewHeading : this.readEntity(TT) ? this.entityHeading : null
      }
      getEntityPitch(TT) {
        return this.readEntity(TT) ? this.entityPitch : null
      }
      getEntityLookHeading(TT) {
        return this.readEntity(TT) ? this.entityLookHeading : null
      }
      raycastTerrain(TT, wT, NT) {
        const dT = this.api.queries.cameraSweep(TT[0], TT[1], TT[2], wT[0], wT[1], wT[2], NT);
        return dT < NT - 1e-6 ? dT : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const TT = this.defaultPose;
        TT.fov = this.defaultFov;
        const wT = this.api.queries.directorDefaultPose() >= FT.sb.BYTES ? this.api.scratchData(FT.sb.BYTES, "the director's default pose") : null;
        if (null === wT) return TT;
        for (let NT = 0; NT < 3; NT++) TT.position[NT] = FT.sb.eye(wT, 0, NT);
        return TT.heading = FT.sb.heading(wT, 0), TT.pitch = FT.sb.pitch(wT, 0), TT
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
      readEntity(TT) {
        const wT = kN(TT);
        if (null === wT) return !1;
        if (wT === this.Xy) return this.entityLive;
        this.Xy = wT;
        const NT = this.api.queries.directorEntity(wT) >= FT.tb.BYTES ? this.api.scratchData(FT.tb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== NT, null === NT) return !1;
        for (let rT = 0; rT < 3; rT++) this.entityFeet[rT] = FT.tb.feet(NT, 0, rT), this.entityAim[rT] = this.entityFeet[rT];
        this.entityAim[1] += FT.tb.eyeHeight(NT, 0), this.entityHeading = FT.tb.heading(NT, 0);
        const dT = FT.tb.pitch(NT, 0);
        this.entityPitch = Number.isNaN(dT) ? null : dT;
        const yT = FT.tb.lookHeading(NT, 0);
        return this.entityLookHeading = Number.isNaN(yT) ? null : yT, !0
      }
    }
    const UN = {
        mode: "default"
      },
      lN = {
        show: () => {},
        clear: () => {}
      };

    function bN() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class gN {
      constructor(TT) {
        this.options = TT, this.rm = void 0, this.director = void 0, this.latest = UN, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          uC: 0,
          gC: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = FT.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.gW = new Int32Array(3 * FT.Td), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * FT.Td), this.rm = new XN(TT.api), this.director = new MN(this.rm)
      }
      settingsChanged(TT) {
        let wT = UN;
        if (TT.length > 0) try {
          wT = (0, uN.b)(TT)
        } catch {}
        this.latest = wT, this.pending = wT
      }
      call(TT, wT, NT, dT, yT, rT) {
        var xT, YT;
        this.holding = !1;
        const GT = this.answeredPose && 0 === (dT & FT.vb.Held);
        let oT;
        try {
          oT = this.answer(TT, wT, NT, dT, yT, rT), this.threw = !1
        } catch (VT) {
          this.options.reportError(VT);
          oT = !this.threw && this.answeredPose && !GT ? this.sendLastPose() : FT.ob.None, this.threw = !0
        }
        return this.answeredPose = oT !== FT.ob.None, this.holding = this.answeredPose && !GT, null === (xT = (YT = this.options).showFacing) || void 0 === xT || xT.call(YT, this.holding ? this.facing : null), oT
      }
      holdsView() {
        return this.holding
      }
      answer(TT, wT, NT, dT, yT, rT) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          rm: xT
        } = this;
        xT.readView();
        if (0 !== (dT & FT.vb.Held) || xT.setViewHeading((0, KT.y)(xT.bodyHeading)), void 0 !== this.pending) {
          const TT = this.pending;
          this.pending = void 0, this.director.setSettings(TT), this.syncShownSettings()
        }
        this.readLook((0, fN.c)(wT), (0, fN.c)(NT), dT, (0, fN.c)(yT), (0, fN.c)(rT));
        const YT = this.director.update(TT / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !YT) return FT.ob.None;
        const GT = this.lastPose;
        return Ww(YT.position, GT.position), GT.heading = (0, KT.y)(YT.heading), GT.pitch = (0, KT.n)(YT.pitch), GT.fovRadians = (0, cT.n)(YT.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return FT.ob.Pose;
        switch (this.facing) {
          case "camera":
            return FT.ob.FaceCamera;
          case "cursor":
            return FT.ob.FaceCursor;
          default:
            return FT.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: TT,
          heading: wT,
          pitch: NT,
          fovRadians: dT
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(TT[0], TT[1], TT[2], wT, NT, dT) ? FT.ob.None : this.lastAnswer
      }
      afterFrame(TT) {
        TT ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = UN, this.idle()
      }
      restart() {
        const TT = this.holding;
        this.idle(), this.holding = TT
      }
      idle() {
        var TT, wT;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new MN(this.rm), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (TT = (wT = this.options).showFacing) || void 0 === TT || TT.call(wT, null), this.setCentres(0)
      }
      syncShownSettings() {
        const TT = this.director.getSettings();
        if (TT === this.shownSettings) return;
        this.shownSettings = TT;
        const wT = function(TT) {
          var wT;
          const NT = "default" === TT.mode ? "movement" : null !== (wT = TT.playerFacing) && void 0 !== wT ? wT : "movement";
          return "cursor" === NT ? {
            facing: NT,
            mouseTurns: null
          } : {
            facing: NT,
            mouseTurns: "default" !== TT.mode && void 0 !== TT.playerLook ? "look" : "view"
          }
        }(TT);
        this.facing = wT.facing, this.mouseTurns = wT.mouseTurns
      }
      readLook(TT, wT, NT, dT, yT) {
        const rT = this.look;
        (0, qw.m)(rT);
        const xT = 0 !== (NT & FT.vb.LookPointed);
        if (null === this.mouseTurns && !xT) return rT.uC = 0, rT.gC = 0, void(rT.pointedAt = void 0);
        let YT;
        xT && (this.pointedAt.heading = dT, this.pointedAt.pitch = yT, YT = this.pointedAt);
        const {
          rm: GT
        } = this;
        GT.setViewHeading(function(TT, wT, NT, dT, yT, rT) {
          return rT.uC = 0, rT.gC = 0, rT.pointedAt = void 0, void 0 !== dT ? yT ? (rT.pointedAt = dT, TT) : (0, KT.y)(dT.heading) : yT ? (rT.uC = wT, rT.gC = NT, TT) : (0, KT.y)(TT + wT)
        }(GT.getViewHeading(), TT, wT, YT, "look" === this.mouseTurns, rT))
      }
      writeCentres(TT) {
        const wT = this.next,
          NT = Math.min(TT.length, FT.Td);
        for (let dT = 0; dT < NT; dT++)
          for (let NT = 0; NT < 3; NT++) wT[3 * dT + NT] = Math.floor(TT[dT][NT] / FT.A);
        this.setCentres(NT)
      }
      setCentres(TT) {
        const {
          gW: wT,
          next: NT
        } = this;
        let dT = TT === this.centresLen;
        for (let yT = 0; dT && yT < 3 * TT; yT++) dT = wT[yT] === NT[yT];
        dT || (wT.fill(0), wT.set(NT.subarray(0, 3 * TT)), this.centresLen = TT, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const TT = this.options.cmd();
        null !== TT && (0, FT.Jf)(TT, 0, this.gW, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var TT, wT, NT;
        return null !== (TT = null === (wT = (NT = this.options).screen) || void 0 === wT ? void 0 : wT.call(NT)) && void 0 !== TT ? TT : lN
      }
      hidden() {
        var TT;
        return (null !== (TT = this.options.isPageHidden) && void 0 !== TT ? TT : bN)()
      }
      now() {
        var TT, wT, NT;
        return null !== (TT = null === (wT = (NT = this.options).now) || void 0 === wT ? void 0 : wT.call(NT)) && void 0 !== TT ? TT : performance.now()
      }
    }
    var eN = NT(884);
    var LN = NT(39877);
    const EN = FT.A * FT.A * FT.A,
      iN = Math.log2(FT.A),
      cN = FT.A - 1,
      KN = 65535,
      jN = FT.P.BYTES / 4,
      PN = new Uint16Array(EN);

    function qN(TT, wT, NT) {
      return TT * FT.A * FT.A + wT * FT.A + NT
    }
    class zN {
      constructor(TT) {
        this.chunk = TT
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(TT, wT, NT) {
        return qN(TT, wT, NT)
      }
    }
    class sN {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class aN {
      constructor(TT, wT, NT, dT) {
        this.table = TT, this.slot = wT, this.generation = NT, this.epoch = dT, this.am = new zN(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = PN, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get XNT() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get PF() {
        const TT = this.gameVoxels(),
          wT = this.layers ??= new Uint16Array(FT.A);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let NT = 0; 0 !== this.staleLayers; NT++) {
          const dT = 1 << NT;
          0 !== (this.staleLayers & dT) && (this.staleLayers &= ~dT, wT[NT] = pN(TT, NT))
        }
        return wT
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const TT = this.voxelData(),
          wT = this.writes;
        if (null === wT || 0 === wT.ids.size) return TT;
        if (wT.from !== TT) {
          const NT = wT.patched ??= new Uint16Array(EN);
          NT.set(TT);
          for (const [TT, dT] of wT.ids) NT[TT] = dT;
          wT.from = TT
        }
        return wT.patched
      }
      written(TT) {
        var wT;
        return null === (wT = this.writes) || void 0 === wT ? void 0 : wT.ids.get(TT)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(TT, wT, NT) {
        const dT = this.writes ??= new sN;
        dT.ids.set(TT, wT), NT && dT.cleared.add(TT), null !== dT.from && (dT.patched[TT] = wT);
        const yT = 1 << (TT >> iN & cN);
        dT.layers |= yT, this.staleLayers |= yT, this.writeCount++
      }
      clearWrites() {
        const TT = this.writes;
        null !== TT && (this.staleLayers |= TT.layers, TT.ids.clear(), TT.cleared.clear(), TT.layers = 0, TT.from = null)
      }
      dataCleared(TT) {
        var wT;
        return !0 === (null === (wT = this.writes) || void 0 === wT ? void 0 : wT.cleared.has(TT))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const TT = this.table.slotWords(),
          wT = this.slot * jN;
        if (this.epoch !== this.table.epoch || wT + jN > TT.length || 0 === TT[wT + 3] || TT[wT + 2] !== this.generation) return this.data = PN, this.dataPtr = 0, PN;
        this.version = TT[wT + 1];
        const NT = TT[wT + 0],
          dT = TT.buffer;
        return NT === this.dataPtr && dT === this.dataBuffer || (this.dataPtr = NT, this.dataBuffer = dT, this.data = this.table.voxelsAt(dT, NT)), this.data
      }
    }

    function pN(TT, wT) {
      const NT = TT[wT * FT.A];
      for (let dT = 0; dT < FT.A; dT++) {
        const yT = qN(dT, wT, 0);
        for (let wT = 0; wT < FT.A; wT++)
          if (TT[yT + wT] !== NT) return KN
      }
      return NT
    }
    const nN = new Uint32Array(0);

    function vN(TT, wT, NT) {
      return qN(TT & cN, wT & cN, NT & cN)
    }
    class JN {
      constructor(TT, wT) {
        this.memory = TT, this.apiView = wT, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = nN, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = nN, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(TT, wT, NT, dT, yT, rT) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, rT === FT.S.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (rT !== FT.S.Stored && rT !== FT.S.Unloaded) throw new BT.d(`ChunkSlot flags ${rT}`);
        const xT = (0, LN.b)(TT, wT, NT);
        if (xT < 0) return;
        if (rT === FT.S.Unloaded) return void this.chunks.delete(xT);
        const YT = this.chunks.get(xT);
        (null === YT || void 0 === YT ? void 0 : YT.slot) === dT && YT.generation === yT || this.chunks.set(xT, new aN(this, dT, yT, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const TT = this.apiView(),
          wT = FT.r.chunkSlotsPtr(TT, 0),
          NT = FT.r.chunkSlotsLen(TT, 0);
        wT === this.slotsPtr && NT === this.slotsLen || (this.slotsPtr = wT, this.slotsLen = NT, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const TT = this.apiView(),
          wT = FT.r.walkThroughPtr(TT, 0),
          NT = FT.r.walkThroughLen(TT, 0);
        wT === this.walkPtr && NT === this.walkLen || (this.walkPtr = wT, this.walkLen = NT, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const TT of this.written) TT.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const TT = this.memory().buffer;
        var wT;
        TT !== this.slotsBuffer && (this.slotsBuffer = TT, this.slots = null !== (wT = (0, BT.p)(Uint32Array, TT, this.slotsPtr, this.slotsLen * jN, "the chunk directory")) && void 0 !== wT ? wT : nN);
        return this.slots
      }
      voxelsAt(TT, wT) {
        try {
          var NT;
          return null !== (NT = (0, BT.p)(Uint16Array, TT, wT, EN, "a chunk's voxels")) && void 0 !== NT ? NT : PN
        } catch (dT) {
          if (!(dT instanceof BT.d)) throw dT;
          return this.corruption ??= dT, PN
        }
      }
      chunk(TT, wT, NT) {
        var dT;
        return null !== (dT = this.chunks.get((0, LN.b)(TT, wT, NT))) && void 0 !== dT ? dT : null
      }
      isLoaded(TT, wT, NT) {
        return void 0 !== this.chunkAt(Math.floor(TT), Math.floor(wT), Math.floor(NT))
      }
      mV(TT, wT, NT) {
        var dT;
        const yT = Math.floor(TT),
          rT = Math.floor(wT),
          xT = Math.floor(NT),
          YT = this.chunkAt(yT, rT, xT);
        if (!YT) return 0;
        const GT = vN(yT, rT, xT);
        return null !== (dT = YT.written(GT)) && void 0 !== dT ? dT : YT.voxelData()[GT]
      }
      setOverlay(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rT = this.chunkAt(TT, wT, NT);
        return !!rT && (rT.hasWrites() || this.written.push(rT), rT.write(vN(TT, wT, NT), dT, yT), !0)
      }
      version(TT, wT, NT) {
        var dT, yT;
        return null !== (dT = null === (yT = this.chunks.get((0, LN.b)(TT, wT, NT))) || void 0 === yT ? void 0 : yT.XNT) && void 0 !== dT ? dT : null
      }
      scan(TT, wT, NT, dT, yT, rT, xT, YT) {
        const GT = FT.A;
        let oT = 0;
        for (let VT = Math.floor(wT / GT); VT * GT < yT; VT++) {
          const hT = VT * GT,
            mT = Math.min(yT - hT, GT);
          for (let yT = Math.floor(TT / GT); yT * GT < dT; yT++) {
            const WT = yT * GT,
              BT = Math.min(dT - WT, GT);
            for (let dT = Math.floor(NT / GT); dT * GT < rT; dT++) {
              const FT = this.chunks.get((0, LN.b)(yT, VT, dT));
              if (!FT) continue;
              const RT = dT * GT,
                ST = Math.max(NT - RT, 0),
                AT = Math.min(rT - RT, GT),
                DT = FT.PF,
                MT = FT.gameVoxels();
              for (let NT = Math.max(wT - hT, 0); NT < mT; NT++) {
                const wT = DT[NT];
                if (wT === KN || 0 !== xT[wT]) {
                  oT++;
                  for (let wT = Math.max(TT - WT, 0); wT < BT; wT++) {
                    const TT = qN(wT, NT, 0);
                    for (let dT = ST; dT < AT; dT++) {
                      const yT = MT[TT + dT];
                      0 !== xT[yT] && YT.push(WT + wT, hT + NT, RT + dT, yT)
                    }
                  }
                }
              }
            }
          }
        }
        return oT
      }
      columnTops(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        ! function(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
          const hT = eN.e.ph,
            mT = yT - NT;
          let WT = mT * (rT - dT);
          oT.fill(0, 0, WT);
          for (let BT = Math.floor((YT - 1) / hT);
            (BT + 1) * hT > xT; BT--) {
            const FT = BT * hT;
            for (let RT = Math.floor(NT / hT); RT * hT < yT; RT++) {
              const ST = RT * hT,
                AT = Math.max(NT - ST, 0),
                DT = Math.min(yT - ST, hT);
              for (let yT = Math.floor(dT / hT); yT * hT < rT; yT++) {
                const MT = TT(RT, BT, yT);
                if (!MT) continue;
                const uT = yT * hT,
                  fT = Math.max(dT - uT, 0),
                  kT = Math.min(rT - uT, hT),
                  XT = MT.PF,
                  UT = MT.am,
                  lT = UT.data;
                for (let TT = Math.min(YT - 1 - FT, hT - 1); TT >= Math.max(xT - FT, 0); TT--) {
                  const yT = XT[TT],
                    rT = yT === wT;
                  if (rT || 0 !== GT[yT]) {
                    for (let wT = AT; wT < DT; wT++)
                      for (let xT = fT; xT < kT; xT++) {
                        const YT = (uT + xT - dT) * mT + ST + wT - NT;
                        if (0 !== oT[YT]) continue;
                        const hT = rT ? lT[UT.index(wT, TT, xT)] : yT;
                        0 !== GT[hT] && (oT[YT] = hT, VT[YT] = FT + TT, WT--)
                      }
                    if (0 === WT) return
                  }
                }
              }
            }
          }
        }(((TT, wT, NT) => {
          var dT;
          return null !== (dT = this.chunks.get((0, LN.b)(TT, wT, NT))) && void 0 !== dT ? dT : null
        }), KN, TT, wT, NT, dT, yT, rT, xT, YT, GT)
      }
      dataCleared(TT, wT, NT) {
        var dT;
        const yT = Math.floor(TT),
          rT = Math.floor(wT),
          xT = Math.floor(NT);
        return !0 === (null === (dT = this.chunkAt(yT, rT, xT)) || void 0 === dT ? void 0 : dT.dataCleared(vN(yT, rT, xT)))
      }
      isWalkThrough(TT) {
        if (!Number.isInteger(TT) || TT < 0 || TT > 65535) return !1;
        const wT = this.walkWords(),
          NT = TT >>> 5;
        return NT < wT.length && 1 === (wT[NT] >>> (31 & TT) & 1)
      }
      walkWords() {
        const TT = this.memory().buffer;
        var wT;
        TT !== this.walkBuffer && (this.walkBuffer = TT, this.walk = null !== (wT = (0, BT.p)(Uint32Array, TT, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== wT ? wT : nN);
        return this.walk
      }
      chunkAt(TT, wT, NT) {
        if ((0 | TT) !== TT || (0 | wT) !== wT || (0 | NT) !== NT) return;
        const dT = (0, LN.b)(TT >> iN, wT >> iN, NT >> iN);
        return dT !== this.lastKey && (this.lastKey = dT, this.lastChunk = this.chunks.get(dT)), this.lastChunk
      }
    }
    var ON = NT(44056),
      CN = NT(42927),
      ZN = NT(43049),
      IN = NT(37079),
      tN = NT(40507),
      QN = NT(37289),
      HN = NT(44061);
    const Td = {
        now: () => performance.now(),
        after: (TT, wT) => {
          const NT = setTimeout(wT, TT);
          return () => {
            clearTimeout(NT)
          }
        }
      },
      wd = HN.h / HN.m * 1e3 + 200;
    class Nd {
      constructor(TT, wT, NT) {
        this.send = TT, this.isSuspended = wT, this.clock = NT, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(TT, wT) {
        const NT = (0, HN.q)(TT, wT);
        null !== NT && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(TT)}: 100 are already waiting to be sent`) : (this.held.push({
          message: NT,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(NT))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < HN.h || this.clock.now() - this.sentAt[0] >= wd
      }
      sendNow(TT) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > HN.h && this.sentAt.shift(), this.send(TT)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= HN.i) return;
        const TT = this.held.map((TT => {
          let {
            message: wT
          } = TT;
          return wT.yY
        }));
        this.held.length = 0, console.warn(`Dropping ${TT.length} game messages, the oldest held over ${HN.i} ms: ${JSON.stringify(TT)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const TT = this.isSuspended() ? 250 : this.sentAt[0] + wd - this.clock.now();
        this.cancelFlush = this.clock.after(TT, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const TT = this.held[0];
            this.held.shift(), this.sendNow(TT.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var dd = NT(4140),
      yd = NT.n(dd);
    const rd = [1, 1, 1];

    function xd(TT) {
      if (!TT) return [...rd];
      try {
        const [wT, NT, dT] = yd()(TT).rgb().array();
        return [wT / 255, NT / 255, dT / 255]
      } catch (wT) {
        return console.warn(`Invalid groundArrowPath colour "${TT}":`, wT), [...rd]
      }
    }
    var Yd = NT(37077),
      Gd = NT(37073);
    const od = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Vd = [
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
      hd = Vd.map((TT => {
        let [wT] = TT;
        return wT
      })),
      md = Uint8Array.from(Vd, (TT => {
        let [, wT] = TT;
        return wT
      })),
      Wd = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Bd = 8,
      Fd = [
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
    var Rd = NT(12043),
      Sd = NT(37054),
      Ad = NT(1608),
      Dd = NT(37075),
      Md = NT(44066),
      ud = NT(37052),
      fd = NT(904);
    class kd {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fd.e;
        this.sound = TT, this.onError = wT, this.idle = NT, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = TT => {
          this.cancelIdle = null;
          try {
            if (TT.timeRemaining() >= 1) {
              let TT = this.queue.shift();
              for (; void 0 !== TT && !this.load(TT);) TT = this.queue.shift()
            }
          } catch (wT) {
            this.onError(wT)
          } finally {
            this.schedule()
          }
        }
      }
      preload(TT) {
        const wT = [...TT].sort(((TT, wT) => TT - wT));
        for (const NT of wT) this.asked.has(NT) || (this.asked.add(NT), this.queue.push(NT));
        this.schedule()
      }
      cancel() {
        var TT;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (TT = this.cancelIdle) || void 0 === TT || TT.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(TT) {
        const wT = this.sound(TT, !1),
          NT = this.sound(TT, !0),
          [dT, yT] = "unloaded" === wT.state() && "unloaded" !== NT.state() ? [NT, wT] : [wT, NT],
          rT = this.gen,
          xT = () => {
            try {
              rT === this.gen && "unloaded" === yT.state() && yT.load()
            } catch (TT) {
              this.onError(TT)
            }
          },
          YT = dT.state();
        return "unloaded" === YT ? (dT.once("load", xT), dT.load(), !0) : "unloaded" === yT.state() && ("loading" === YT ? (dT.once("load", xT), !1) : (yT.load(), !0))
      }
    }
    var Xd = NT(42029);

    function Ud(TT) {
      var wT;
      const NT = function(TT) {
        let wT = 0,
          NT = hd.length;
        for (; wT < NT;) {
          const dT = wT + NT >>> 1;
          hd[dT] < TT ? wT = dT + 1 : NT = dT
        }
        return wT
      }(TT);
      if ("" === TT || null === (wT = hd[NT]) || void 0 === wT || !wT.startsWith(TT)) return null;
      if (hd[NT] === TT) return [NT, 1];
      let dT = NT + 1;
      for (; dT < hd.length && hd[dT].startsWith(TT);) dT++;
      return [NT, dT - NT]
    }

    function ld(TT) {
      let [wT, NT] = TT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === NT ? wT : wT + Math.floor(dT() * NT)
    }

    function bd(TT) {
      for (const wT of Fd)
        if (wT[0] <= TT && TT < wT[0] + wT[1]) return wT;
      return null
    }

    function gd(TT) {
      const wT = [];
      for (const NT of TT) {
        const TT = Ud(NT);
        if (null !== TT)
          for (let NT = TT[0]; NT < TT[0] + TT[1]; NT++) wT.push(NT)
      }
      return wT
    }

    function ed(TT) {
      const wT = [];
      for (let NT = 0; NT < md.length; NT++) md[NT] === TT && wT.push(NT);
      return wT
    }
    const Ld = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Ed = eN.e.FW * eN.e.playerEyeToHeightRatio,
      cd = [0, 0, -1, 0, 1, 0],
      Kd = od.indexOf("note");

    function jd(TT) {
      return TT >= 0 ? Math.min(1, TT) : 0
    }
    class Pd {
      constructor(TT, wT, NT, dT, yT) {
        this.group = TT, this.loudness = wT, this.startMs = NT, this.howl = dT, this.host = yT, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const TT = this.host.alive(this.id);
        return TT ? 1e3 * this.howl.duration(this.id) / TT.rate : 0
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
    class qd {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dT = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = TT, this.listener = wT, this.now = NT, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new ud.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: TT => this.aliveVoice(TT),
          started: TT => this.started.has(TT),
          drop: TT => {
            var wT;
            null === (wT = this.live.get(TT)) || void 0 === wT || wT.howl.stop(TT), this.forget(TT)
          }
        }, this.handlers = {
          playSound: (TT, wT, NT, dT, yT, rT, xT, YT, GT) => {
            if (dT >= hd.length) return;
            const oT = 0 !== (yT & FT.ee.Loop);
            (0, Ad.o)("audio") && hd[dT].startsWith("water") && (0, Ad.h)("audio", `water: play ${hd[dT]} volume ${xT.toFixed(2)}${oT?" loop":""}${yT&FT.ee.TwoD?"":" spatial (not the local player's)"}`), yT & FT.ee.TwoD ? this.start(dT, !1, xT, rT, YT, oT, bd(dT)) : this.startSpatial(dT, xT, rT, YT, oT, TT, wT, NT, GT, this.earDistSq(TT, wT, NT), bd(dT))
          },
          soundPos: (TT, wT, NT, dT) => {
            const yT = this.core.get(dT);
            var rT;
            void 0 !== yT && (null === (rT = this.live.get(yT)) || void 0 === rT || rT.howl.pos(NT, wT, TT, yT))
          },
          soundSet: (TT, wT, NT, dT) => {
            const yT = this.core.get(TT),
              rT = void 0 === yT ? void 0 : this.live.get(yT);
            void 0 !== yT && rT && (this.setRel(yT, wT), rT.rate = NT, rT.howl.rate(NT, yT), rT.spatial && rT.howl.pannerAttr({
              refDistance: dT
            }, yT))
          },
          soundFade: (TT, wT, NT, dT) => {
            const yT = this.core.get(TT);
            void 0 !== yT && this.fade(yT, wT, NT, 0 !== (dT & FT.ae.StopAfter))
          },
          soundStop: TT => {
            const wT = this.core.get(TT);
            var NT;
            void 0 !== wT && (null === (NT = this.live.get(wT)) || void 0 === NT || NT.howl.stop(wT), this.forget(wT))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new kd(((TT, wT) => this.howl(TT, wT)), (TT => {
          this.errors++, console.error("Audio preload failed", TT)
        }), dT)
      }
      preload(TT) {
        this.loader.preload(TT)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let TT = 0; TT < hd.length; TT++) {
          if (Sd.b.has(od[md[TT]])) continue;
          const wT = [];
          for (const NT of [!1, !0]) {
            const dT = zd(TT, NT),
              yT = this.howls.get(dT);
            void 0 !== yT && "loading" !== yT.state() && wT.push({
              key: dT,
              howl: yT
            })
          }
          if (wT.some((TT => {
              let {
                howl: wT
              } = TT;
              return "loaded" === wT.state()
            })))
            for (const {
                key: TT,
                howl: NT
              }
              of wT) this.howls.delete(TT), "loaded" === NT.state() ? (0, Rd.h)(NT) : NT.unload()
        }
      }
      onAudioEvent(TT, wT, NT, dT) {
        if (TT < FT.o.PlaySound || TT > FT.o.SoundReset) return !1;
        try {
          return (0, FT.ie)(TT, wT, NT, dT, this.handlers)
        } catch (yT) {
          return this.errors++, console.error("Audio event failed", yT), !0
        }
      }
      applyListener(TT) {
        const wT = 0 !== FT.s.underwater(TT, 0);
        wT !== this.underwater && (this.underwater = wT, this.listener.muffle(wT));
        const NT = 0 !== FT.s.waterNear(TT, 0);
        if (NT !== this.waterNear && (this.waterNear = NT, NT)) try {
          for (const TT of gd(Md.e)) {
            const wT = this.howl(TT, !1);
            "unloaded" === wT.state() && wT.load()
          }
        } catch (rT) {
          this.errors++, console.error("Audio preload failed", rT)
        }
        const dT = this.nextPose;
        for (let xT = 0; xT < 3; xT++) dT[2 - xT] = FT.s.listener(TT, 0, xT), dT[5 - xT] = FT.s.forward(TT, 0, xT), dT[8 - xT] = FT.s.up(TT, 0, xT);
        0 === dT[3] && 0 === dT[4] && 0 === dT[5] && dT.set(this.posed ? this.pose.subarray(3) : cd, 3);
        for (let xT = 0; xT < 9; xT++)
          if (!Number.isFinite(dT[xT])) return;
        const yT = this.pose;
        if (this.posed) {
          let TT = !0;
          for (let wT = 0; wT < 9 && TT; wT++) TT = dT[wT] === yT[wT];
          if (TT) return
        }
        this.listener.apply(dT) && (yT.set(dT), this.posed = !0)
      }
      playGame(TT, wT, NT, dT, yT, rT, xT) {
        const YT = Ud(TT);
        if (null === YT) return Xd.b;
        const GT = ld(YT),
          oT = YT[1] > 1 ? YT : null;
        if (!NT) {
          const {
            howl: TT,
            id: NT
          } = this.start(GT, !1, wT, 0, 1, xT, oT);
          return this.gameSound(TT, NT, !1)
        }
        const VT = NT[0],
          hT = NT[1] + Ed,
          mT = NT[2];
        if (!Number.isFinite(VT) || !Number.isFinite(hT) || !Number.isFinite(mT)) return Xd.b;
        let WT;
        if (dT) {
          const TT = VT - dT[0],
            wT = hT - dT[1],
            NT = mT - dT[2];
          if (WT = TT * TT + wT * wT + NT * NT, WT > yT * yT) return Xd.b
        } else WT = this.earDistSq(VT, hT, mT);
        const BT = this.startSpatial(GT, wT, 0, 1, xT, VT, hT, mT, rT, WT, oT);
        return BT ? this.gameSound(BT.howl, BT.id, !0) : Xd.b
      }
      setMaster(TT, wT) {
        this.level = jd(TT);
        const NT = wT ? this.level : 0;
        if (NT !== this.master) {
          this.master = NT;
          for (const [TT, wT] of this.live) wT.fadeMs = 0, wT.gain = wT.rel * this.master, (0, Rd.f)(wT.howl, wT.gain, TT)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const wT of [...this.core.values()]) {
          var TT;
          null === (TT = this.live.get(wT)) || void 0 === TT || TT.howl.stop(wT)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [TT, wT] of [...this.live]) wT.howl.stop(TT), this.forget(TT);
        this.core.clear()
      }
      gameSound(TT, wT, NT) {
        const dT = {
          stop: () => (this.live.has(wT) && TT.stop(wT), dT),
          fade: (TT, NT, yT) => {
            var rT, xT;
            const YT = this.level > 0 ? NT / this.level : NT > 0 && null !== (rT = null === (xT = this.live.get(wT)) || void 0 === xT ? void 0 : xT.rel) && void 0 !== rT ? rT : 0;
            return this.fade(wT, YT, yT, !1), dT
          },
          rate: NT => {
            const yT = this.live.get(wT);
            return yT && (yT.rate = function(TT) {
              return TT > 0 && TT < 1 / 0 ? TT : 1
            }(NT), TT.rate(yT.rate, wT)), dT
          },
          getVolume: () => {
            var TT, NT;
            return (null !== (TT = null === (NT = this.live.get(wT)) || void 0 === NT ? void 0 : NT.rel) && void 0 !== TT ? TT : 0) * this.level
          },
          getRelativeVolume: () => {
            var TT, NT;
            return null !== (TT = null === (NT = this.live.get(wT)) || void 0 === NT ? void 0 : NT.rel) && void 0 !== TT ? TT : 0
          },
          setRelativeVolume: TT => (this.setRel(wT, TT), dT),
          setPannerAttr: yT => {
            if (NT && this.live.has(wT)) {
              const NT = {
                ...Ld,
                refDistance: IN.d
              };
              for (const [TT, wT] of Object.entries(yT)) "number" !== typeof wT && "string" !== typeof wT || (NT[TT] = wT);
              TT.pannerAttr({
                coneOuterAngle: NT.coneOuterAngle
              }, wT), TT.pannerAttr(NT, wT)
            }
            return dT
          },
          setPosition: yT => (NT && this.live.has(wT) && Number.isFinite(yT[0] + yT[1] + yT[2]) && TT.pos(yT[2], yT[1], yT[0], wT), dT),
          setMuffle: NT => (this.live.has(wT) && this.listener.muffleSound(TT, wT, NT), dT)
        };
        return dT
      }
      startSpatial(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
        const hT = this.howl(TT, !0);
        let mT = null;
        if (!yT) {
          if (this.failed.has(hT)) return null;
          const NT = md[TT] === Kd ? null : (0, ud.m)(hd[TT]),
            dT = (0, ud.i)(jd(wT), Math.sqrt(oT), GT);
          if (mT = new Pd(NT, dT, this.now(), hT, this.voiceHost), !this.voices.admit(mT)) return null
        }
        this.loadOnFirstPlay(hT, VT, !0);
        const WT = function(TT, wT, NT, dT, yT) {
          if ("loaded" !== TT.state() || 0 !== TT._queue.length || !Number.isFinite(wT + NT + dT)) return yT();
          TT._pos = [dT, NT, wT];
          try {
            return yT()
          } finally {
            TT._pos = null
          }
        }(hT, rT, xT, YT, (() => this.start(TT, !0, wT, NT, dT, yT, VT)));
        return mT && (mT.id = WT.id, mT.direct = "loaded" === hT.state() && !hT._playLock), hT.pannerAttr({
          coneOuterAngle: 360
        }, WT.id), hT.pannerAttr({
          ...Ld,
          refDistance: GT
        }, WT.id), hT.pos(YT, xT, rT, WT.id), !yT && this.posed && (0, Dd.i)() && (0, Dd.f)(od[md[TT]], hd[TT], rT - this.pose[2], YT - this.pose[0]), WT
      }
      aliveVoice(TT) {
        const wT = this.live.get(TT);
        if (!wT) return;
        const NT = wT.howl._soundById(TT);
        if (NT && !NT._ended) return wT;
        this.forget(TT)
      }
      earDistSq(TT, wT, NT) {
        if (!this.posed) return 0;
        const dT = TT - this.pose[2],
          yT = wT - this.pose[1],
          rT = NT - this.pose[0];
        return dT * dT + yT * yT + rT * rT
      }
      start(TT, wT, NT, dT, yT, rT, xT) {
        const YT = jd(NT),
          GT = this.howl(TT, wT);
        this.loadOnFirstPlay(GT, xT, wT);
        const oT = GT.play(Rd.b),
          VT = YT * this.master;
        return (0, Rd.f)(GT, VT, oT), this.live.set(oT, {
          howl: GT,
          rel: YT,
          gain: VT,
          fadeFrom: VT,
          fadeAt: 0,
          fadeMs: 0,
          rate: yT,
          handle: dT,
          spatial: wT,
          stopTimer: void 0
        }), 0 !== dT && this.core.set(dT, oT), 1 !== yT && GT.rate(yT, oT), rT && GT.loop(!0, oT), {
          howl: GT,
          id: oT
        }
      }
      loadOnFirstPlay(TT, wT, NT) {
        "unloaded" === TT.state() && (TT.load(), null !== wT && this.loadPick(wT, NT))
      }
      loadPick(TT, wT) {
        let [NT, dT] = TT;
        for (let rT = NT; rT < NT + dT; rT++) {
          var yT;
          const TT = this.howl(rT, wT);
          "unloaded" === TT.state() && "loading" !== (null === (yT = this.howls.get(zd(rT, !wT))) || void 0 === yT ? void 0 : yT.state()) && TT.load()
        }
      }
      howl(TT, wT) {
        const NT = zd(TT, wT);
        let dT = this.howls.get(NT);
        if (!dT) {
          const yT = this.createHowl(hd[TT], wT);
          yT.on("end", (TT => {
            yT.loop(TT) || this.forget(TT)
          })), yT.on("stop", (TT => {
            this.forget(TT)
          })), yT.on("play", (TT => {
            this.live.has(TT) && this.started.add(TT)
          })), yT.on("loaderror", (TT => {
            if ("loaded" !== yT.state()) {
              this.failed.add(yT);
              for (const [TT, wT] of this.live) wT.howl === yT && this.forget(TT)
            } else "number" === typeof TT && this.forget(TT)
          })), this.howls.set(NT, yT), dT = yT
        }
        return dT
      }
      setRel(TT, wT) {
        const NT = this.live.get(TT);
        NT && (sd(NT), NT.fadeMs = 0, NT.rel = jd(wT), NT.gain = NT.rel * this.master, (0, Rd.f)(NT.howl, NT.gain, TT))
      }
      fade(TT, wT, NT, dT) {
        const yT = this.live.get(TT);
        if (!yT) return;
        sd(yT);
        const {
          howl: rT
        } = yT, xT = this.gainNow(yT);
        yT.rel = jd(wT), yT.gain = yT.rel * this.master;
        const YT = NT > 0 ? Math.min(NT, 65535) : 0,
          GT = "loaded" !== rT.state() || rT._playLock,
          oT = 0 === YT || xT === yT.gain || GT && rT._queue.some((TT => "fade" === TT.event));
        yT.fadeMs = oT ? 0 : YT, oT ? (0, Rd.f)(rT, yT.gain, TT) : (yT.fadeFrom = xT, yT.fadeAt = this.now(), rT.fade(xT, yT.gain, YT, TT)), dT && (oT ? rT.stop(TT) : yT.stopTimer = setTimeout((() => {
          yT.stopTimer = void 0, rT.stop(TT)
        }), YT))
      }
      gainNow(TT) {
        if (TT.fadeMs > 0) {
          const wT = (this.now() - TT.fadeAt) / TT.fadeMs;
          if (wT < 1) return TT.fadeFrom + (TT.gain - TT.fadeFrom) * Math.max(0, wT);
          TT.fadeMs = 0
        }
        return TT.gain
      }
      forget(TT) {
        this.started.delete(TT);
        const wT = this.live.get(TT);
        wT && (sd(wT), this.live.delete(TT), 0 !== wT.handle && this.core.get(wT.handle) === TT && this.core.delete(wT.handle))
      }
    }

    function zd(TT, wT) {
      return 2 * TT + (wT ? 1 : 0)
    }

    function sd(TT) {
      void 0 !== TT.stopTimer && (clearTimeout(TT.stopTimer), TT.stopTimer = void 0)
    }
    var pd = NT(41852);

    function nd(TT, wT) {
      return wT.set(TT), wT
    }
    class vd {
      constructor(TT, wT, NT, dT) {
        this.key = TT, this.model = wT, this.host = dT, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.HZ = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.kW = !1, this.capacity = Math.max(1, Math.ceil(NT)), this.records = new Float32Array(this.capacity * ON.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * FT.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(dT.cmd())
      }
      setOrigin(TT, wT, NT) {
        this.origin[0] = TT, this.origin[1] = wT, this.origin[2] = NT
      }
      markDirty(TT) {
        !this.kW && TT >= 0 && TT < this.capacity && TT < FT.kc.Max && this.xJ(TT, TT + 1)
      }
      commit(TT) {
        if (this.kW) return;
        (TT = Math.min(Math.max(Math.floor(TT), 0), this.capacity, FT.kc.Max)) > this.count && this.xJ(this.count, TT), this.count = TT;
        const {
          origin: wT,
          sentOrigin: NT,
          dirtyList: dT
        } = this, yT = this.HZ !== TT, rT = NT[0] !== wT[0] || NT[1] !== wT[1] || NT[2] !== wT[2];
        if (0 === dT.length && !yT && !rT) return;
        const xT = this.host.cmd();
        if (!xT || !this.make(xT)) return;
        const YT = dT.length,
          {
            records: GT,
            tailView: oT
          } = this;
        for (let VT = 0; VT < YT; VT++) {
          const TT = dT[VT],
            wT = TT * ON.d,
            NT = VT * FT.kc.Bytes,
            yT = 0 !== GT[wT + ON.g] ? FT.kc.Hidden : 0;
          oT.setUint32(NT, (TT | yT) >>> 0, !0), oT.setFloat32(NT + 4, GT[wT], !0), oT.setFloat32(NT + 8, GT[wT + 1], !0), oT.setFloat32(NT + 12, GT[wT + 2], !0)
        }
        if ((0, FT.Qe)(xT, 0, this.key, TT, wT, YT, this.tailOf(YT))) {
          for (let TT = 0; TT < YT; TT++) this.isDirty[dT[TT]] = 0;
          dT.length = 0, this.HZ = TT, NT[0] = wT[0], NT[1] = wT[1], NT[2] = wT[2]
        }
      }
      grow(TT) {
        (TT = Math.ceil(TT)) <= this.capacity || this.kW || (this.records = nd(this.records, new Float32Array(TT * ON.d)), this.isDirty = nd(this.isDirty, new Uint8Array(TT)), this.tail = new Uint8Array(TT * FT.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = TT)
      }
      dispose() {
        this.kW || (this.kW = !0, this.host.kW(this, this.made ? this.key : null))
      }
      make(TT) {
        if (!this.made && TT) {
          const {
            item: wT,
            scale: NT,
            yaw: dT
          } = this.model;
          this.made = (0, FT.Xe)(TT, 0, this.key, wT, NT, dT)
        }
        return this.made
      }
      tailOf(TT) {
        const wT = TT * FT.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === wT || (this.tailCut = this.tail.subarray(0, wT)), this.tailCut
      }
      xJ(TT, wT) {
        const {
          dirtyList: NT,
          isDirty: dT
        } = this;
        for (let yT = TT; yT < wT; yT++) 0 === dT[yT] && (dT[yT] = 1, NT.push(yT))
      }
    }
    var Jd = NT(718),
      Od = NT(44075);
    const Cd = new TextEncoder,
      Zd = new Uint8Array(0),
      Id = [0, 0, 0];
    class td {
      constructor(TT, wT) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: TT,
          serverId: wT,
          owes: TT => {
            this.owing.add(TT)
          },
          settled: (TT, wT) => {
            this.owing.delete(TT), wT && this.live.delete(TT)
          }
        }
      }
      create(TT, wT) {
        return NT = TT, Jd.m.includes(NT) ? this.add({
          lifeform: hT.g.indexOf(TT)
        }, wT) : null;
        var NT
      }
      createCosmetic(TT, wT) {
        const NT = Od.COSMETIC_MODEL_KEYS.get(TT);
        return void 0 === NT ? null : this.add({
          attachment: NT
        }, wT)
      }
      add(TT, wT) {
        const NT = new Qd(++this.keys, TT, wT, this.host);
        return this.live.add(NT), NT
      }
      disposeAll() {
        for (const TT of [...this.live]) TT.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const TT = this.host.cmd();
        for (const wT of this.owing)
          if (!wT.sync(TT)) return
      }
    }
    class Qd {
      constructor(TT, wT, NT, dT) {
        this.key = TT, this.source = wT, this.scale = NT, this.host = dT, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Zd, this.perch = null, this.owed = 1, this.kW = !1, this.sync()
      }
      setPose(TT, wT) {
        this.kW || (this.feet[0] = TT[0], this.feet[1] = TT[1], this.feet[2] = TT[2], this.yaw = wT, this.owed |= 2, this.sync())
      }
      setVisible(TT) {
        this.kW || TT === this.visible || (this.visible = TT, this.owed |= 4, this.sync())
      }
      setClip(TT) {
        this.kW || TT === this.clip || (this.clip = TT, this.clipBytes = null === TT ? Zd : Cd.encode(TT), this.owed |= 16, this.sync())
      }
      setPerch(TT) {
        this.kW || (this.perch = TT, this.owed |= 32, this.sync())
      }
      dispose() {
        this.kW || (this.kW = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(TT) ? (this.host.settled(this, this.kW), !0) : (this.host.owes(this), !1)
      }
      write(TT) {
        if (!TT) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, FT.bf)(TT, 0, this.key, this.source.lifeform, this.scale) : (0, FT.ue)(TT, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: wT,
          perch: NT
        } = this, dT = (2 & wT ? FT.Kc.Pose : 0) | (4 & wT ? FT.Kc.Visible : 0) | (16 & wT ? FT.Kc.Clip : 0) | (32 & wT ? FT.Kc.Perch : 0);
        if (0 !== dT) {
          var yT, rT;
          if (!(0, FT.$e)(TT, 0, this.key, dT, this.visible ? 1 : 0, NT ? 1 : 0, this.feet, this.yaw, NT ? this.host.serverId(NT.Xy) : 0, null !== (yT = null === NT || void 0 === NT ? void 0 : NT.offset) && void 0 !== yT ? yT : Id, null !== (rT = null === NT || void 0 === NT ? void 0 : NT.yaw) && void 0 !== rT ? rT : 0, 16 & wT ? this.clipBytes : Zd)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, FT.Ye)(TT, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Hd = NT(42149);

    function Ty(TT, wT, NT, dT) {
      return (0, Hd.c)(), (0, FT.Nf)(TT, wT, NT, dT)
    }
    var wy = NT(41843),
      Ny = NT(42177);
    const dy = [0, 0, 0],
      yy = [0, 0, 0],
      ry = [0, 0, 0],
      xy = [0, 0, 0],
      Yy = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Gy = [0, 0, 0],
      oy = [0, 0],
      Vy = [1, 1, 1],
      hy = 1 / 3;
    const my = CN.f;

    function Wy(TT) {
      const wT = CN.b[TT],
        NT = wT && CN.f[wT.mainMultiblock];
      return NT && {
        main: NT,
        x: wT.compX,
        y: wT.compY,
        z: wT.compZ
      }
    }

    function By(TT) {
      if (null === TT || void 0 === TT) return FT.Tc;
      const wT = +TT;
      return Number.isInteger(wT) && wT >= -2147483648 && wT <= 2147483647 && String(wT) === String(TT) ? wT : FT.Tc
    }

    function Fy(TT, wT, NT) {
      return (0, FT.Yf)(TT, 0, wT, null !== NT && void 0 !== NT ? NT : Number.NaN)
    }
    class Ry {
      constructor(TT) {
        this.deps = TT, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new td((() => this.deps.cmd()), By), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Nd((TT => {
          const wT = this.deps.sendCmd();
          null !== wT && Ty(wT, 0, wy.d.GameCodeMessage, (0, uN.d)((0, wy.A)(TT)))
        }), (() => this.deps.connectionSuspended()), Td), this.poolHost = {
          cmd: () => this.deps.cmd(),
          kW: (TT, wT) => {
            this.livePools.delete(TT), null !== wT && (this.owedFrees.push(wT), this.flushOwed())
          }
        }, this.api = TT.api, this.live = TT.live, this.chunks = TT.chunks, this.items = TT.items, this.tables = TT.tables
      }
      isLocal(TT) {
        return null !== TT && void 0 !== TT && +TT === this.api.localId
      }
      assertLocal(TT, wT) {
        if (!this.isLocal(TT)) throw new Error(`Attempted to ${wT} for a player that is not the local player`)
      }
      XM(TT) {
        const wT = this.api.XM(TT);
        if (!wT) throw new Error(`Entity ${TT} has no replicated position`);
        return wT
      }
      checkValid(TT) {
        return !!this.deps.isSessionLive() && (null === TT || void 0 === TT || this.api.checkValid(TT))
      }
      isAlive(TT) {
        return !1 !== this.api.isAlive(TT)
      }
      getItemStat(TT, wT, NT) {
        return this.isLocal(TT) || null !== TT && "Player" === this.api.getEntityType(TT) ? this.tables.getItemStat(wT, NT) : this.tables.getDefaultItemStat(wT, NT)
      }
      getClientOption(TT, wT) {
        return this.assertLocal(TT, "get a client option"), this.tables.getClientOption(wT)
      }
      openShop(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(TT, "open shop"), YT.h.Xh("showShopFromServer", {
          toggle: wT,
          gT: NT
        }, !0)
      }
      sendMessage(TT, wT, NT) {
        this.assertLocal(TT, "send a message");
        const dT = "string" === typeof wT ? [{
          str: wT,
          style: NT
        }] : wT;
        YT.h.Xh("chat", {
          content: dT
        }, !0)
      }
      getEntityType(TT) {
        return this.api.getEntityType(TT)
      }
      getEntityName(TT) {
        const wT = By(TT);
        return wT === FT.Tc ? void 0 : (0, pd.j)(this.api, wT)
      }
      hasEffect(TT, wT) {
        const NT = By(TT);
        return NT !== FT.Tc && (0, pd.f)(this.api, NT, wT)
      }
      getMetaInfo(TT) {
        return this.tables.getMetaInfo(TT)
      }
      getPlayerDbId(TT) {
        return this.assertLocal(TT, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(TT, wT, NT) {
        if (!this.chunks.dataCleared(TT, wT, NT)) return (0, pd.b)(this.api, TT, wT, NT)
      }
      fm(TT, wT, NT, dT) {
        this.setBlockId(TT, wT, NT, this.tables.getItemId(dT))
      }
      setOtherEntitySetting(TT, wT, NT, dT) {
        if (!this.isLocal(TT)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(FT.gd, NT)) throw new Error(`Unknown other-entity setting ${NT}`);
        const yT = FT.gd[NT],
          rT = By(wT);
        if (rT === FT.Tc || !this.deps.beforeWrite()) return;
        const xT = (0, uN.d)(dT);
        if (xT.length > 16384) throw new Error(`The other-entity setting ${NT}'s value is over 16384 bytes`);
        const YT = this.api.memoryView(Uint8Array, this.api.scratch(), xT.length, "set_other_entity_setting's value");
        YT && (YT.set(xT), this.api.queries.setOtherEntitySetting(rT, yT, xT.length))
      }
      getPositionView(TT) {
        return this.live.position(+TT)
      }
      readDrawnPosition(TT, wT) {
        return this.api.readDrawnPosition(By(TT), wT)
      }
      getDrawnHeading(TT) {
        const wT = this.drawnEntity(TT);
        if (!wT) return null;
        if (1 === FT.tb.headingIsDrawn(wT, 0)) return FT.tb.heading(wT, 0);
        const NT = this.api.apiView;
        return this.isLocal(TT) && 0 === (FT.r.playerFlags(NT, 0) & FT.Hd.FreeCam) ? FT.r.heading(NT, 0) : null
      }
      getDrawnEyeHeight(TT) {
        const wT = this.drawnEntity(TT),
          NT = wT ? FT.tb.eyeHeight(wT, 0) : 0;
        return NT > 0 ? NT : null
      }
      isArmourPartWorn(TT, wT) {
        const NT = this.drawnEntity(TT);
        return null !== NT && 0 !== (FT.tb.armourWorn(NT, 0) & 1 << hT.c.indexOf(wT))
      }
      drawnEntity(TT) {
        const wT = By(TT);
        return wT === FT.Tc || this.api.queries.directorEntity(wT) < FT.tb.BYTES ? null : this.api.scratchData(FT.tb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(TT) {
        const wT = By(TT);
        return wT !== FT.Tc && 1 === this.api.queries.entityDrawn(wT)
      }
      getPlayerIds() {
        return Ny.g.ids()
      }
      getPlayerCosmetics(TT) {
        var wT;
        return null !== (wT = (0, Ny.j)(TT)) && void 0 !== wT ? wT : null
      }
      getLocalPlayerMovement() {
        const TT = FT.r.playerFlags(this.api.apiView, 0);
        return 0 === (TT & FT.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, ry) ? {
          onGround: 0 !== (TT & FT.Hd.OnGround),
          jumpHeld: 0 !== (TT & FT.Hd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, ZN.m)(this.deps.localPhysicsType())
      }
      nH(TT) {
        return this.isLocal(TT) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var TT, wT;
        return "Gun" === (null === (TT = this.aliveHeld()) || void 0 === TT || null === (wT = TT.typeObj) || void 0 === wT ? void 0 : wT.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var TT, wT;
        const NT = (0, tN.c)(dT.b.get("crosshairGameView"), dT.b.get("crosshairShownOverride"));
        if (null !== NT) return NT;
        const yT = null === (TT = this.aliveHeld()) || void 0 === TT ? void 0 : TT.typeObj,
          rT = "Gun" === (null === yT || void 0 === yT ? void 0 : yT.type),
          xT = rT || !0 === (null === yT || void 0 === yT ? void 0 : yT.showsAimingUi),
          YT = 0 === (FT.r.playerFlags(this.api.apiView, 0) & FT.Hd.ZoomFirstPerson),
          GT = null !== (wT = this.tables.getClientOption("gunshotOrigin")) && void 0 !== wT ? wT : null;
        return (0, tN.i)({
          gun: rT,
          aimable: xT
        }, YT, (0, QN.e)(), GT)
      }
      setCrosshairShown(TT) {
        dT.b.set({
          crosshairShownOverride: TT
        })
      }
      getInventoryFreeSlotCount(TT) {
        return this.isLocal(TT) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(TT) {
        return this.isLocal(TT) ? this.items.selectedSlot : null
      }
      getItemSlot(TT, wT) {
        return this.isLocal(TT) ? this.items.slot(wT) : null
      }
      swapInventorySlots(TT, wT) {
        return this.items.swap(TT, wT)
      }
      isPlayerCrouching(TT) {
        if (this.isLocal(TT)) return 0 !== (FT.r.playerFlags(this.api.apiView, 0) & FT.Hd.Crouching);
        const wT = By(TT);
        return wT !== FT.Tc && 1 === this.api.queries.entityCrouching(wT)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (FT.r.playerFlags(this.api.apiView, 0) & FT.Hd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.E1()
      }
      getActionRay() {
        const TT = this.api.apiView;
        for (let wT = 0; wT < 3; wT++) Yy.origin[wT] = FT.r.lNT(TT, 0, wT), Yy.direction[wT] = FT.r.actionDir(TT, 0, wT);
        return Yy
      }
      canModifyBlockAt(TT, wT, NT) {
        return 1 === this.api.queries.canModify(TT, wT, NT)
      }
      isSolidToPlayerBlockId(TT) {
        return this.tables.isSolidBlockId(TT) && !this.chunks.isWalkThrough(TT)
      }
      blockNameToBlockId(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(TT, wT)
      }
      blockIdToBlockName(TT) {
        return this.tables.nameOfId(TT)
      }
      bNT(TT, wT, NT, dT, yT) {
        return 1 === this.api.queries.terrainBlocked(dT, TT, wT, NT, By(null !== yT && void 0 !== yT ? yT : null))
      }
      getChunkVersion(TT, wT, NT) {
        return this.chunks.version(TT, wT, NT)
      }
      scanBlocks(TT, wT, NT, dT, yT, rT, xT, YT) {
        return this.chunks.scan(TT, wT, NT, dT, yT, rT, xT, YT)
      }
      readColumnTops(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        this.chunks.columnTops(TT, wT, NT, dT, yT, rT, xT, YT, GT)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(TT, wT, NT) {
        return this.chunks.isLoaded(TT, wT, NT)
      }
      getBlockId(TT, wT, NT) {
        return this.chunks.mV(TT, wT, NT)
      }
      playSound(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(TT)) return null;
        const xT = this.playSoundFrom(wT, NT, yT, rT);
        return 1 === dT ? xT : xT.rate(dT)
      }
      preloadSounds(TT) {
        var wT, NT;
        null === (wT = (NT = this.deps).preloadSounds) || void 0 === wT || wT.call(NT, TT)
      }
      prepareSoundMuffle(TT) {
        (0, Yd.f)(TT)
      }
      setLavaMuffle(TT) {
        (0, Gd.d)(TT)
      }
      playSoundFrom(TT, wT, NT, dT) {
        var yT, rT;
        const xT = this.deps.playSound;
        if (!xT) return Xd.b;
        const YT = null === NT || void 0 === NT ? void 0 : NT.vT,
          GT = null !== (yT = null === NT || void 0 === NT ? void 0 : NT.maxHearDist) && void 0 !== yT ? yT : IN.c,
          oT = null !== (rT = null === NT || void 0 === NT ? void 0 : NT.refDistance) && void 0 !== rT ? rT : IN.d;
        let VT = null;
        if (Array.isArray(YT)) dy[0] = YT[0], dy[1] = YT[1], dy[2] = YT[2], VT = dy;
        else if (void 0 !== YT && null !== YT) {
          const TT = By(YT);
          if (!this.api.isLocal(TT)) {
            if (!this.api.readPosition(TT, dy)) return Xd.b;
            VT = dy
          }
        }
        return xT(TT, wT, VT, VT && this.ear(), GT, oT, dT)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, yy)) yy[1] += Ed;
        else {
          const TT = this.api.apiView;
          if (0 === FT.r.viewProj(TT, 0, 3) && 0 === FT.r.viewProj(TT, 0, 7) && 0 === FT.r.viewProj(TT, 0, 11)) return null;
          for (let wT = 0; wT < 3; wT++) yy[wT] = FT.r.eye(TT, 0, wT)
        }
        return Number.isFinite(yy[0] + yy[1] + yy[2]) ? yy : null
      }
      setBlockId(TT, wT, NT, dT) {
        if (!Number.isInteger(dT) || dT < 0 || dT > 65535) throw new Error(`Invalid block id ${dT}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(TT, wT, NT)) return;
        const yT = Math.floor(TT),
          rT = Math.floor(wT),
          xT = Math.floor(NT),
          YT = this.predictedCells(yT, rT, xT, dT);
        if (1 === this.api.queries.fm(yT, rT, xT, dT)) {
          for (let TT = 0; TT < YT.length; TT += 5) this.chunks.setOverlay(YT[TT], YT[TT + 1], YT[TT + 2], YT[TT + 3], 1 === YT[TT + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(TT, wT) {
        return this.deps.particles.create(TT, wT)
      }
      playParticleEffect(TT) {
        this.deps.particles.playEffect(TT)
      }
      burstParticlePreset(TT, wT, NT) {
        this.deps.particles.burstPreset(TT, wT, NT)
      }
      createGameMesh(TT, wT, NT) {
        const dT = ++this.meshKeys,
          yT = this.deps.cmd();
        if (!yT) return dT;
        const {
          look: rT,
          colour: xT
        } = function(TT) {
          switch (TT.kind) {
            case void 0:
            case "flatEmissive":
              return TT.onTop ? {
                look: FT.Vb.FlatOnTop,
                colour: [...TT.rgb, TT.alpha]
              } : TT.opaque ? {
                look: FT.Vb.FlatOpaque,
                colour: [...TT.rgb, 1]
              } : {
                look: FT.Vb.Flat,
                colour: [...TT.rgb, TT.alpha]
              };
            case "chevronPath":
              return {
                look: FT.Vb.Chevrons, colour: [...xd(TT.colour), TT.alpha]
              };
            case "furnaceFire":
              return {
                look: FT.Vb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(wT), YT = Math.floor(TT.positions.length / 3), GT = function(TT, wT) {
          const NT = Math.floor(TT.positions.length / 3),
            dT = TT.indices.length,
            yT = NT * (wT ? 5 : 3),
            rT = new Uint8Array(4 * (yT + dT)),
            xT = new DataView(rT.buffer);
          for (let oT = 0; oT < 3 * NT; oT++) xT.setFloat32(4 * oT, TT.positions[oT], !0);
          if (wT) {
            var YT;
            const wT = null !== (YT = TT.uvs) && void 0 !== YT ? YT : [];
            for (let TT = 0; TT < 2 * NT; TT++) {
              var GT;
              xT.setFloat32(4 * (3 * NT + TT), null !== (GT = wT[TT]) && void 0 !== GT ? GT : 0, !0)
            }
          }
          for (let oT = 0; oT < dT; oT++) xT.setUint32(4 * (yT + oT), TT.indices[oT], !0);
          return rT
        }(TT, (0, ON.j)(wT));
        return (0, FT.Ge)(yT, 0, dT, rT, xT, NT, YT, TT.indices.length, GT) && this.liveMeshes.add(dT), dT
      }
      setGameMesh(TT, wT) {
        var NT;
        const dT = this.deps.cmd();
        if (!dT) return;
        let yT = 0;
        wT.anchor && (yT |= FT.Wb.Anchor, Gy[0] = wT.anchor[0], Gy[1] = wT.anchor[1], Gy[2] = wT.anchor[2]), void 0 !== wT.visible && (yT |= FT.Wb.Visible), wT.uvOffset && (yT |= FT.Wb.UvOffset, oy[0] = wT.uvOffset[0], oy[1] = wT.uvOffset[1]);
        const rT = null !== (NT = wT.visibility) && void 0 !== NT ? NT : 1;
        void 0 !== wT.visibility && (yT |= FT.Wb.Visibility), wT.scale && (yT |= FT.Wb.Scale, Vy[0] = wT.scale[0], Vy[1] = wT.scale[1], Vy[2] = wT.scale[2]), 0 !== yT && (0, FT.Le)(dT, 0, TT, yT, wT.visible ? 1 : 0, Gy, oy, rT, Vy)
      }
      disposeGameMesh(TT) {
        const wT = this.deps.cmd();
        wT && !(0, FT.Ie)(wT, 0, TT) || this.liveMeshes.delete(TT)
      }
      hasPackModel(TT) {
        var wT, NT, dT;
        return null !== (wT = null === (NT = (dT = this.deps).hasPackModel) || void 0 === NT ? void 0 : NT.call(dT, TT)) && void 0 !== wT && wT
      }
      disposeGameOutput() {
        const TT = TT => {
          try {
            TT()
          } catch (wT) {
            console.error("Error freeing client game output", wT)
          }
        };
        for (const wT of [...this.liveMeshes]) TT((() => {
          this.disposeGameMesh(wT)
        }));
        for (const wT of [...this.livePools]) TT((() => {
          wT.dispose()
        }));
        TT((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), TT((() => {
          this.setGroundArrowStyle(null)
        })), TT((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), TT((() => {
          this.setCrosshairShown(null)
        })), TT((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), TT((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(TT, wT) {
        const NT = this.tables.idOf(TT.item);
        if (void 0 === NT) return null;
        const dT = new vd(++this.poolKeys, {
          item: NT,
          scale: TT.scale,
          yaw: TT.yaw
        }, wT, this.poolHost);
        return this.livePools.add(dT), dT
      }
      createMobModel(TT, wT) {
        return this.mobModels.create(TT, wT)
      }
      createCosmeticModel(TT, wT) {
        return this.mobModels.createCosmetic(TT, wT)
      }
      setRouteChevrons(TT) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !TT || 0 === TT.cells.length) return;
        const wT = `${TT.colour} ${TT.alpha}`;
        wT !== this.routeLook && (this.routeLook = wT, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(TT) {
          const [wT, NT, dT] = TT[0].pos, yT = [], rT = [], xT = [];
          return TT.forEach(((TT, YT) => {
            let {
              pos: GT,
              way: [oT, VT]
            } = TT;
            const hT = GT[0] - wT + .5,
              mT = GT[1] - NT + .04,
              WT = GT[2] - dT + .5,
              [BT, FT] = [.35 * -VT, .35 * oT],
              [RT, ST] = [YT * hy, (YT + 1) * hy],
              AT = yT.length / 3;
            yT.push(hT - .5 * oT + BT, mT, WT - .5 * VT + FT), yT.push(hT - .5 * oT - BT, mT, WT - .5 * VT - FT), yT.push(hT + .5 * oT + BT, mT, WT + .5 * VT + FT), yT.push(hT + .5 * oT - BT, mT, WT + .5 * VT - FT), rT.push(0, RT, 1, RT, 0, ST, 1, ST), xT.push(AT, AT + 1, AT + 2, AT + 1, AT + 3, AT + 2)
          })), {
            positions: yT,
            uvs: rT,
            indices: xT
          }
        }(TT.cells), {
          kind: "chevronPath",
          colour: TT.colour,
          alpha: TT.alpha
        }, TT.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(TT) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(TT, 250) / 1e3 * 1.2 * hy) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(TT) {
        this.pendingStyle = TT, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const TT = this.owedFrees;
        if (0 === TT.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const wT = this.deps.cmd();
        if (!wT) return TT.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let NT = 0;
        for (; NT < TT.length && (0, FT.Ue)(wT, 0, TT[NT]);) NT++;
        TT.splice(0, NT);
        const dT = this.pendingStyle;
        if (void 0 !== dT) {
          (dT ? (0, FT.ag)(wT, 0, dT.width, dT.alpha, 1, dT.endAtSolidFace ? 1 : 0) : (0, FT.ag)(wT, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const yT = this.pendingFar;
        void 0 !== yT && (0, FT.Uf)(wT, 0, null !== yT && void 0 !== yT ? yT : 0, null === yT ? 1 : 0) && (this.pendingFar = void 0);
        const rT = this.pendingTurn;
        void 0 !== rT && (0, FT.le)(wT, 0, rT.direction, rT.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(TT, wT) {
        const NT = this.deps.cmd(),
          dT = By(TT);
        NT && dT !== FT.Tc && (0, FT.hg)(NT, 0, dT, wT)
      }
      setFacingTolerance(TT, wT) {
        const NT = this.deps.cmd(),
          dT = By(TT);
        NT && dT !== FT.Tc && Fy(NT, dT, wT)
      }
      forEachEntity(TT) {
        const {
          api: wT
        } = this;
        for (let NT = 0; NT < wT.idStr.length; NT++) {
          const dT = wT.idStr[NT];
          null === dT || fT(wT.kinds[NT]) || TT(dT)
        }
      }
      getEntityInfo(TT) {
        return this.deps.entityInfo.get(TT)
      }
      isEntityInteractable(TT) {
        const wT = By(TT);
        return wT !== FT.Tc && 1 === this.api.queries.entityInteractable(wT)
      }
      isLocalPlayer(TT) {
        return this.isLocal(TT)
      }
      getLineOwner(TT) {
        var wT;
        const NT = null === (wT = this.deps.entityInfo.get(TT)) || void 0 === wT ? void 0 : wT.meshOpts;
        if (!NT) return null;
        try {
          const {
            lineToEId: TT
          } = JSON.parse(NT);
          return null !== TT && void 0 !== TT ? TT : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const TT = this.api.apiView;
        return xy[0] = FT.r.eye(TT, 0, 0), xy[1] = FT.r.eye(TT, 0, 1), xy[2] = FT.r.eye(TT, 0, 2), xy
      }
      getCameraFar() {
        return FT.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(TT) {
        null !== TT && (this.farSet = !0), this.pendingFar = TT, this.flushOwed()
      }
      turnCamera(TT, wT) {
        this.writeTurn({
          direction: [TT[0], TT[1], TT[2]],
          ms: wT
        })
      }
      writeTurn(TT) {
        const wT = this.deps.cmd();
        this.pendingTurn = wT && !(0, FT.le)(wT, 0, TT.direction, TT.ms) ? TT : void 0
      }
      clearPickupDelay(TT) {
        const wT = this.deps.cmd(),
          NT = By(TT);
        wT && NT !== FT.Tc && (0, FT.pe)(wT, 0, NT)
      }
      sendChat(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const NT = this.deps.sendCmd();
        return null !== NT && Ty(NT, 0, wy.d.Chat, (0, uN.d)((0, wy.r)({
          BV: TT,
          FV: wT
        })))
      }
      sendMessageToServer(TT, wT) {
        this.gameMessages.push(TT, wT)
      }
      predictedCells(TT, wT, NT, dT) {
        const yT = this.chunks,
          rT = [],
          xT = (TT, wT, NT, dT, yT) => {
            rT.push(TT, wT, NT, dT, this.tables.blockRootId(yT) === this.tables.blockRootId(dT) ? 0 : 1)
          },
          YT = yT.mV(TT, wT, NT),
          GT = Wy(YT);
        if (GT) {
          const [dT, rT, oT] = [TT - GT.x, wT - GT.y, NT - GT.z], VT = my[yT.mV(dT, rT, oT)], hT = null === VT || void 0 === VT ? void 0 : VT.positions.some((TT => TT.id === YT && TT.x === GT.x && TT.y === GT.y && TT.z === GT.z));
          for (const TT of (hT && VT ? VT : GT.main).positions) yT.mV(dT + TT.x, rT + TT.y, oT + TT.z) === TT.id && xT(dT + TT.x, rT + TT.y, oT + TT.z, 0, TT.id)
        }
        const oT = Wy(dT);
        if (oT)
          for (const hT of oT.main.positions) {
            const [dT, rT, YT] = [TT + hT.x - oT.x, wT + hT.y - oT.y, NT + hT.z - oT.z];
            xT(dT, rT, YT, hT.id, yT.mV(dT, rT, YT))
          } else xT(TT, wT, NT, dT, YT);
        const VT = this.tables;
        if ((0 !== VT.attachedTopOf(YT) || 0 !== VT.attachedTopOf(dT)) && yT.isLoaded(TT, wT + 1, NT)) {
          let GT = yT.mV(TT, wT + 1, NT);
          for (let dT = 0; dT < rT.length; dT += 5) rT[dT] === TT && rT[dT + 1] === wT + 1 && rT[dT + 2] === NT && (GT = rT[dT + 3]);
          const oT = this.attachedTopWrite(YT, dT, GT);
          void 0 !== oT && xT(TT, wT + 1, NT, oT, GT)
        }
        return rT
      }
      attachedTopWrite(TT, wT, NT) {
        const dT = this.tables,
          yT = dT.attachedTopOf(TT),
          rT = dT.attachedTopOf(wT),
          xT = 0 !== yT && 0 !== NT && dT.blockRootId(NT) === dT.blockRootId(yT);
        return 0 !== yT && 0 !== rT && dT.blockRootId(TT) === dT.blockRootId(wT) ? xT && NT !== rT ? rT : void 0 : 0 === rT || !xT && 0 !== NT ? xT ? 0 : void 0 : rT
      }
    }
    const Sy = FT.hc + FT.jc * FT.mc.BYTES,
      Ay = 2147483647,
      Dy = new TextDecoder,
      My = new TextEncoder,
      uy = Object.freeze({
        dG: 0,
        XV: null,
        amountAddedToSlot: 0
      }),
      fy = new Proxy({}, {
        get: () => () => FT.fd
      });

    function ky(TT) {
      return Number.isInteger(TT) && TT >= 0 && TT <= 65535
    }

    function Xy(TT) {
      return Number.isInteger(TT) && TT >= 0 && TT <= 4294967295
    }
    class Uy {
      constructor(TT) {
        this.deps = TT, this.yN = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(FT.jc), this.ids = new Uint16Array(FT.jc), this.amounts = new Uint16Array(FT.jc), this.attrRead = new Float64Array(FT.jc).fill(-1), this.stale = new Uint16Array(FT.jc), this.staleVersion = new Uint32Array(FT.jc), this.instances = new Uint32Array(FT.jc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(TT) {
        var wT;
        return Number.isInteger(TT) && TT >= 0 && TT < this.len && 0 !== this.ids[TT] && null !== (wT = this.facades[TT]) && void 0 !== wT ? wT : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const TT = [];
        for (let wT = 0; wT < Math.min(FT.od, this.len); wT++) TT.push(this.slot(wT));
        return TT
      }
      freeSlots() {
        let TT = 0;
        for (let wT = 0; wT < Math.min(FT.od - FT.g, this.len); wT++) 0 === this.ids[wT] && TT++;
        return TT
      }
      amountOf(TT) {
        let wT = 0;
        for (let dT = 0; dT < Math.min(FT.od, this.len); dT++) {
          const yT = this.slot(dT);
          var NT;
          if ((null === yT || void 0 === yT ? void 0 : yT.name) === TT) wT += null !== (NT = yT.amount) && void 0 !== NT ? NT : 1
        }
        return wT
      }
      instance(TT) {
        var wT;
        return null !== (wT = this.instances[TT]) && void 0 !== wT ? wT : 0
      }
      watch(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      touch() {
        this.version++
      }
      flush(TT) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const NT of [...this.listeners]) try {
            NT()
          } catch (wT) {
            TT(wT)
          }
        }
      }
      chestOpened(TT, wT, NT) {
        this.yN[0] = TT, this.yN[1] = wT, this.yN[2] = NT, this.version++
      }
      refresh() {
        const TT = this.deps.api.apiView,
          wT = FT.r.inventoryViewPtr(TT, 0),
          NT = FT.r.inventoryVersion(TT, 0),
          dT = FT.r.selectedSlot(TT, 0);
        dT !== this.selected && (this.selected = dT, this.version++);
        const yT = FT.r.slotIcon(TT, 0);
        if (yT !== this.slotIconId && (this.slotIconId = yT, this.iconChanged = !0), wT === this.viewPtr && NT === this.viewVersion) return;
        this.viewPtr = wT, this.viewVersion = NT;
        const rT = this.deps.api.memoryData(wT, Sy, 4, "the inventory view"),
          xT = rT ? Math.min(rT.getUint32(0, !0), FT.jc) : 0;
        xT !== this.len && (this.len = xT, this.version++);
        let YT = 0;
        for (let GT = 0; GT < FT.jc; GT++) {
          const TT = FT.hc + GT * FT.mc.BYTES,
            wT = null !== rT && GT < xT ? FT.mc.item(rT, TT) : 0;
          if (0 === wT || null === rT) {
            0 !== this.ids[GT] && (this.ids[GT] = 0, this.attrRead[GT] = -1, this.instances[GT]++, this.version++);
            continue
          }
          const NT = FT.mc.amount(rT, TT),
            dT = FT.mc.attrVersion(rT, TT);
          wT === this.ids[GT] && NT === this.amounts[GT] || this.fill(GT, wT, NT), dT !== this.attrRead[GT] && (this.stale[YT] = GT, this.staleVersion[YT] = dT, YT++)
        }
        YT > 0 && this.fetchAttributes(YT)
      }
      fill(TT, wT, NT) {
        const {
          tables: dT
        } = this.deps, yT = wT !== this.ids[TT];
        let rT = this.facades[TT];
        rT || (rT = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[TT] = rT), yT && (rT.name = dT.nameOfId(wT), rT.typeObj = dT.itemType(wT), rT.attributes = {
          customAttributes: {}
        }, this.attrRead[TT] = -1, this.instances[TT]++), rT.amount = 0 === NT ? null : NT, this.ids[TT] = wT, this.amounts[TT] = NT, this.version++
      }
      fetchAttributes(TT) {
        const {
          api: wT,
          onError: NT
        } = this.deps, dT = wT.memoryView(Uint16Array, wT.scratch(), TT, "item_attributes_batch's slots");
        if (!dT) return void this.markRead(TT);
        dT.set(this.stale.subarray(0, TT));
        const yT = wT.queries.itemAttributesBatch(TT),
          rT = 4294967295 === yT ? null : wT.memoryData(wT.scratch(), yT, 4, "item_attributes_batch's answer");
        if (!rT) return void this.markRead(TT);
        const xT = new Uint8Array(rT.buffer, rT.byteOffset, yT);
        for (let GT = 0; GT + 8 <= yT;) {
          const TT = rT.getUint16(GT, !0),
            wT = rT.getUint32(GT + 4, !0),
            dT = xT.subarray(GT + 8, GT + 8 + wT);
          GT += 8 + (0, WT.He)(wT);
          const yT = this.facades[TT];
          if (yT && 0 !== this.ids[TT] && 0 !== wT) {
            try {
              yT.attributes = JSON.parse(Dy.decode(dT))
            } catch (YT) {
              NT(YT)
            }
            this.version++
          }
        }
        this.markRead(TT)
      }
      markRead(TT) {
        for (let wT = 0; wT < TT; wT++) this.attrRead[this.stale[wT]] = this.staleVersion[wT]
      }
      swap(TT, wT) {
        return ky(TT) && ky(wT) && this.settle(this.queries().invSwap(TT, wT))
      }
      move(TT, wT, NT) {
        return ky(TT) && ky(wT) && Xy(NT) && this.settle(this.queries().invMove(TT, wT, NT))
      }
      quickMove(TT, wT, NT, dT) {
        var yT, rT;
        if (!ky(TT) || !ky(wT) || !ky(NT) || null !== dT && !Xy(dT)) return null;
        const xT = this.queries().invQuickMove(TT, wT, NT, null === dT ? -1 : Math.min(dT, Ay)),
          YT = xT === FT.fd ? FT.Ib : null !== (yT = null === (rT = this.extras()) || void 0 === rT ? void 0 : rT[1]) && void 0 !== yT ? yT : FT.Ib;
        return this.settle(xT), YT === FT.Ib ? null : YT
      }
      remove(TT, wT, NT) {
        return ky(TT) && Xy(wT) && this.settle(this.queries().invRemove(TT, wT, NT ? 1 : 0))
      }
      selectSlot(TT) {
        return ky(TT) && this.settle(this.queries().selectSlot(TT))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(TT, wT, NT) {
        if (!ky(TT) || !Number.isInteger(wT)) return !1;
        const [dT, yT, rT] = NT;
        return this.settle(this.queries().invEnchant(TT, wT, Math.floor(dT), Math.floor(yT), Math.floor(rT)))
      }
      craft(TT, wT, NT) {
        let dT;
        try {
          dT = this.deps.tables.getItemId(TT)
        } catch {
          return uy
        }
        if (!ky(wT) || null !== NT && (Number.isNaN(NT) || NT < 0)) return uy;
        const yT = null === NT || NT > Ay ? -1 : Math.floor(NT),
          rT = this.queries().craft(dT, wT, yT);
        let xT = uy;
        const YT = rT === FT.fd ? null : this.extras();
        if (YT) {
          const [TT, wT, NT] = YT;
          xT = {
            dG: TT,
            XV: wT === FT.Ib ? null : wT,
            amountAddedToSlot: NT
          }
        }
        return this.settle(rT), xT
      }
      salvage(TT, wT, NT) {
        let dT;
        try {
          dT = this.deps.tables.getItemId(wT)
        } catch {
          return !1
        }
        return ky(TT) && Number.isInteger(NT) && this.settle(this.queries().salvage(TT, dT, Math.max(Math.min(NT, Ay), -Ay)))
      }
      craftingView(TT, wT, NT) {
        var dT;
        if (this.stopped) return null;
        const {
          api: yT,
          onError: rT
        } = this.deps, xT = TT ? My.encode(TT) : null;
        if (null !== xT) {
          if (xT.length > 1024) return rT(new Error(`The crafting station ${TT}'s name is over 1024 bytes`)), null;
          const wT = yT.memoryView(Uint8Array, yT.scratch(), xT.length, "crafting_view's station");
          if (!wT) return null;
          wT.set(xT)
        }
        const YT = ky(wT) && ky(NT),
          GT = yT.queries.craftingView(null !== (dT = null === xT || void 0 === xT ? void 0 : xT.length) && void 0 !== dT ? dT : 0, YT ? wT : 0, YT ? NT : 0);
        return GT < FT.lb.BYTES ? (yT.reportCorruption(`crafting_view's answer of ${GT} bytes`), null) : yT.memoryData(yT.scratch(), GT, 1, "crafting_view's answer")
      }
      queries() {
        var TT, wT;
        return !1 === (null === (TT = (wT = this.deps).beforeOp) || void 0 === TT ? void 0 : TT.call(wT)) ? (this.stopped = !0, fy) : this.deps.api.queries
      }
      extras() {
        const {
          api: TT
        } = this.deps;
        return TT.memoryView(Uint32Array, TT.scratch(), 3, "a sync query's extra words")
      }
      settle(TT) {
        if (TT === FT.cd)(0, Hd.c)();
        else if (TT !== FT.fd) {
          const wT = this.deps.cmd();
          wT && function(TT, wT, NT) {
            return (0, Hd.c)(), (0, FT.sg)(TT, wT, NT)
          }(wT, 0, TT) || this.deps.onError(new Error(`Sync op ${TT}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), TT !== FT.fd
      }
    }
    const ly = 1 / .6,
      by = [0, 1, 0],
      gy = [0, 0, 0],
      ey = new Uint8Array(0),
      Ly = 1.2 * eN.e.WW,
      Ey = new TextEncoder,
      iy = [0, 0, 0],
      cy = [0, 0, 0],
      Ky = new Map;

    function jy(TT) {
      let wT = Ky.get(TT);
      return wT || (Ky.size >= 64 && Ky.clear(), wT = Ey.encode(`{"emitRate":${TT}}`), Ky.set(TT, wT)), wT
    }

    function Py(TT) {
      return Number.isFinite(TT) && TT > 0 ? TT : 0
    }

    function qy(TT, wT) {
      for (let NT = 0; NT < 3; NT++) {
        const dT = Math.abs(wT[NT]);
        iy[NT] = TT[NT] - dT, cy[NT] = 2 * dT
      }
      return Number.isFinite(iy[0] + iy[1] + iy[2] + cy[0] + cy[1] + cy[2])
    }

    function zy(TT, wT) {
      return "pos1" === TT || "pos2" === TT ? void 0 : wT
    }

    function sy(TT, wT, NT) {
      return TT.length > FT.Ed.MaxOpts ? (NT(new Error(`${wT}'s particle opts are over ${FT.Ed.MaxOpts} bytes of JSON`)), null) : TT
    }
    const ay = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class py {
      constructor(TT) {
        this.deps = TT, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(TT, wT) {
        var NT;
        const dT = this.sink(),
          yT = null !== (NT = wT.half) && void 0 !== NT ? NT : gy;
        if (!dT || this.live >= FT.Ed.MaxLiveKeys || this.nextKey > FT.Ed.MaxKey || !qy(wT.pos, yT)) return ay;
        const rT = this.nextKey,
          xT = sy(function(TT) {
            var wT, NT, dT;
            const yT = JSON.stringify({
              texture: "string" === typeof TT.texture ? TT.texture : "smokePuff",
              capacity: TT.capacity,
              minLifeTime: TT.minLifeTime,
              maxLifeTime: TT.maxLifeTime,
              minSize: TT.minSize,
              maxSize: TT.maxSize,
              minEmitPower: TT.minEmitPower,
              maxEmitPower: TT.maxEmitPower,
              emitRate: Py(TT.emitRate),
              gravity: null !== (wT = TT.gravity) && void 0 !== wT ? wT : gy,
              dir1: null !== (NT = TT.dir1) && void 0 !== NT ? NT : by,
              dir2: null !== (dT = TT.dir2) && void 0 !== dT ? dT : by,
              colorGradients: TT.colorGradients,
              blendMode: TT.blendMode
            });
            return Ey.encode(yT)
          }(TT), "createParticles", this.deps.onError),
          YT = TT.isLocal ? FT.Ed.Local : 0;
        return xT && (0, FT.lf)(dT, 0, rT, 0, FT.Ed.PresetNone, YT, iy, cy, xT) ? (this.nextKey++, this.live++, this.started = !0, new ny(this, this.session, rT, TT, yT)) : ay
      }
      playEffect(TT) {
        const wT = this.sink(),
          {
            pos1: NT,
            pos2: dT
          } = TT;
        if (!wT || !NT || !dT) return;
        for (let rT = 0; rT < 3; rT++) iy[rT] = Math.min(NT[rT], dT[rT]), cy[rT] = Math.abs(dT[rT] - NT[rT]);
        if (!Number.isFinite(iy[0] + iy[1] + iy[2] + cy[0] + cy[1] + cy[2])) return;
        const yT = sy(Ey.encode(JSON.stringify(TT, zy)), "playParticleEffect", this.deps.onError);
        yT && (0, FT.hf)(wT, 0, 0, FT.Ed.PresetNone, FT.Ed.HasBox, 0, iy, cy, yT)
      }
      burstPreset(TT, wT, NT) {
        const dT = this.sink(),
          yT = Math.min(Math.floor(NT), FT.Ed.MaxBurst);
        if (!dT || !Object.hasOwn(FT.Xb, TT) || !(yT > 0)) return;
        const rT = Ly;
        for (let xT = 0; xT < 3; xT++) iy[xT] = wT[xT] - rT / 2, cy[xT] = rT;
        Number.isFinite(iy[0] + iy[1] + iy[2]) && (0, FT.hf)(dT, 0, 0, FT.Xb[TT], FT.Ed.HasBox, yT, iy, cy, ey)
      }
      sessionEnded() {
        this.session++;
        const TT = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !TT || (0, FT.mf)(TT, 0)
      }
      isSession(TT) {
        return TT === this.session
      }
      sinkFor(TT) {
        return this.isSession(TT) ? this.deps.cmd() : null
      }
      stop(TT, wT) {
        const NT = this.sinkFor(TT);
        NT && (0, FT.qf)(NT, 0, wT) && this.live--
      }
    }
    class ny {
      constructor(TT, wT, NT, dT, yT) {
        this.owner = TT, this.session = wT, this.key = NT, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(yT[0]), Math.abs(yT[1]), Math.abs(yT[2])], this.rate = Py(dT.emitRate), this.emitted = this.rate > 0;
        const rT = dT.maxLifeTime * ly * 1e3 + 250;
        this.stopDelayMs = rT >= 0 ? Math.min(rT, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(TT, wT) {
        const NT = this.sink();
        if (NT) {
          if (wT)
            for (let TT = 0; TT < 3; TT++) this.half[TT] = Math.abs(wT[TT]);
          qy(TT, this.half) && (0, FT.sf)(NT, 0, this.key, FT.Ed.HasBox, iy, cy, ey)
        }
      }
      setEmitRate(TT) {
        const wT = this.sink(),
          NT = Py(TT);
        wT && NT !== this.rate && (0, FT.sf)(wT, 0, this.key, 0, gy, gy, jy(NT)) && (this.rate = NT, this.emitted ||= NT > 0)
      }
      emit(TT) {
        const wT = this.sink(),
          NT = Math.min(Math.floor(TT), FT.Ed.MaxBurst);
        wT && NT > 0 && (0, FT.hf)(wT, 0, this.key, FT.Ed.PresetNone, 0, NT, gy, gy, ey) && (this.emitted = !0)
      }
      emitPoints(TT, wT, NT) {
        const dT = this.sink(),
          yT = Math.min(Math.floor(NT), FT.Ed.MaxPoints, Math.floor(wT.length / 4));
        if (!dT || !(yT > 0) || !Number.isFinite(TT[0] + TT[1] + TT[2])) return;
        const rT = new Uint8Array(wT.buffer, wT.byteOffset, yT * FT.Ed.PointBytes);
        (0, FT.if)(dT, 0, this.key, yT, TT, rT) && (this.emitted = !0)
      }
      setDirections(TT, wT) {
        const NT = this.sink();
        if (!NT || !Number.isFinite(TT[0] + TT[1] + TT[2] + wT[0] + wT[1] + wT[2])) return;
        const dT = Ey.encode(JSON.stringify({
          dir1: [TT[0], TT[1], TT[2]],
          dir2: [wT[0], wT[1], wT[2]]
        }));
        (0, FT.sf)(NT, 0, this.key, 0, gy, gy, dT)
      }
      stop() {
        const TT = this.sink();
        this.stopped = !0, TT && (this.emitted ? (this.rate > 0 && (0, FT.sf)(TT, 0, this.key, 0, gy, gy, jy(0)), setTimeout((() => {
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
    const vy = Jd.o,
      Jy = new TextDecoder;

    function Oy(TT, wT) {
      const {
        serverIds: NT,
        kinds: dT
      } = TT;
      let yT = 0;
      for (let rT = 0; rT < NT.length; rT++) {
        const TT = NT[rT];
        if (TT !== FT.Tc && !fT(dT[rT])) {
          if (yT === wT.length) {
            const TT = new Int32Array(Math.max(64, 2 * yT));
            TT.set(wT), wT = TT
          }
          wT[yT++] = TT
        }
      }
      return {
        ids: wT,
        count: yT
      }
    }

    function Cy(TT, wT) {
      return TT.length >= wT ? TT : new Int32Array(Math.max(wT, 2 * TT.length))
    }

    function Zy(TT, wT, NT, dT) {
      for (let yT = 0; yT < NT; yT += 4096) {
        const rT = Math.min(4096, NT - yT),
          xT = TT.memoryView(Int32Array, TT.scratch(), rT, "entity_info_batch's ids");
        if (!xT) return !1;
        xT.set(wT.subarray(yT, yT + rT));
        const YT = TT.queries.entityInfoBatch(rT),
          GT = 4294967295 === YT ? null : TT.memoryData(TT.scratch(), YT, 4, "entity_info_batch's records");
        if (!GT) return !1;
        for (let TT = 0; TT + FT.Rb.BYTES <= YT;) {
          const wT = FT.Rb.len(GT, TT);
          dT(FT.Rb.serverId(GT, TT), Iy(GT, TT, wT)), TT += FT.Rb.BYTES + (0, WT.He)(wT)
        }
      }
      return !0
    }

    function Iy(TT, wT, NT) {
      var dT, yT, rT;
      const xT = FT.Rb.kind(TT, wT),
        YT = 0 === xT ? null : kT(xT);
      if (null === YT) return null;
      const GT = FT.Rb.variation(TT, wT),
        oT = FT.Rb.pose(TT, wT),
        VT = FT.Rb.meta(TT, wT),
        hT = FT.Rb.mesh(TT, wT),
        mT = 0 !== (FT.Rb.flags(TT, wT) & FT.Nb.HasOpts),
        WT = vy[YT];
      return Object.freeze({
        type: YT,
        variation: GT === FT.$c ? void 0 : null !== (dT = null !== (yT = null === WT || void 0 === WT ? void 0 : WT[GT]) && void 0 !== yT ? yT : null === WT || void 0 === WT ? void 0 : WT[0]) && void 0 !== dT ? dT : "default",
        pose: oT === FT.ec ? void 0 : null !== (rT = FT.Cb[oT]) && void 0 !== rT ? rT : FT.Cb[0],
        metaInfo: VT === FT.ec ? void 0 : FT.Hc[VT],
        meshKind: hT === FT.ec ? void 0 : FT.Ec[hT],
        meshOpts: mT ? Jy.decode(new Uint8Array(TT.buffer, TT.byteOffset + wT + FT.Rb.BYTES, NT)) : void 0
      })
    }
    const ty = 1,
      Qy = 2;
    class Hy {
      constructor(TT) {
        this.deps = TT, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(TT, wT) {
        this.wanted = wT ? this.wanted | TT : this.wanted & ~TT;
        const NT = 0 !== this.wanted;
        if (NT === this.held) return;
        const dT = this.deps.cmd();
        null !== dT ? (0, FT.yg)(dT, 0, NT ? 1 : 0) ? (this.held = NT, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Tr {
      constructor(TT) {
        this.deps = TT, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(TT) {
        var wT;
        return this.complete || this.fill(), null !== (wT = this.entries.get("string" === typeof TT ? TT : String(TT))) && void 0 !== wT ? wT : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(TT) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const TT = new Int32Array(2 * this.pending.length);
            TT.set(this.pending), this.pending = TT
          }
          this.pending[this.pendingCount++] = TT
        }
      }
      removed(TT) {
        this.entries.size > 0 && this.entries.delete(String(TT))
      }
      refresh() {
        const TT = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (TT > 0 && this.complete) {
          const {
            api: wT
          } = this.deps;
          let NT = 0;
          const dT = this.ids = Cy(this.ids, TT);
          for (let yT = 0; yT < TT; yT++) {
            const TT = this.pending[yT],
              rT = wT.indexById.get(TT);
            void 0 === rT || fT(wT.kinds[rT]) ? this.entries.delete(String(TT)) : dT[NT++] = TT
          }
          NT > 0 && !this.batch(dT, NT) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(ty, !1)
      }
      fill() {
        const {
          api: TT
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: TT
          } = this.deps, wT = TT.on;
          TT.want(ty, !0), !wT && TT.on && (this.refill = this.midFrame)
        }
        const {
          ids: wT,
          count: NT
        } = Oy(TT, this.ids);
        this.ids = wT, NT > 0 && !this.batch(wT, NT) && (this.refill = !0)
      }
      batch(TT, wT) {
        return Zy(this.deps.api, TT, wT, ((TT, wT) => {
          null === wT ? this.entries.delete(String(TT)) : this.entries.set(String(TT), wT)
        }))
      }
    }
    var wr = NT(7252);

    function Nr(TT) {
      if ("message" !== TT.type || TT.BV !== wr.rc.NewClientOptions || TT.payloadKind !== WT.tc.Msgpack) return null;
      const wT = (0, uN.b)(TT.payload);
      if (null === wT || "object" !== typeof wT || Array.isArray(wT)) throw new Error("NewClientOptions whose body isn't an object of options");
      return wT
    }
    var dr = NT(757),
      yr = NT(40515);

    function rr(TT, wT, NT, dT, yT, rT, xT) {
      var GT, oT, VT;
      switch (TT) {
        case FT.fe.ToggleMenu: {
          const TT = FT.H[wT];
          YT.h.Xh("toggleMenu", void 0 === TT ? "inventory" : `inventory|${TT}`);
          break
        }
        case FT.fe.EditBoard:
          YT.h.Xh("EditBoard", {
            pos: 0 === wT ? null : NT
          });
          break;
        case FT.fe.EditCodeBlock:
        case FT.fe.ViewCodeBlock:
          YT.h.Xh("EditCodeBlock", {
            pos: NT,
            canChangePos: TT === FT.fe.EditCodeBlock,
            source: "code_block"
          });
          break;
        case FT.fe.EditCustomLobbyBlock:
          YT.h.Xh("EditCustomLobbyBlock", {
            pos: NT
          });
          break;
        case FT.fe.OpenIronChest:
          YT.h.Xh("OpenIronChest", {
            pos: NT
          });
          break;
        case FT.fe.EditNameTag:
          YT.h.Xh("EditNameTag", null !== (GT = null === (oT = yT.held()) || void 0 === oT || null === (VT = oT.attributes.customAttributes) || void 0 === VT ? void 0 : VT.text) && void 0 !== GT ? GT : "");
          break;
        case FT.fe.EditBook: {
          var hT, mT, WT;
          const TT = null === (hT = yT.held()) || void 0 === hT ? void 0 : hT.attributes;
          YT.h.Xh("EditBook", {
            pages: (0, dr.R)(null === TT || void 0 === TT || null === (mT = TT.customAttributes) || void 0 === mT ? void 0 : mT.pages),
            title: null !== (WT = null === TT || void 0 === TT ? void 0 : TT.customDisplayName) && void 0 !== WT ? WT : "Title",
            isPublished: !(null === TT || void 0 === TT || !TT.customDescription)
          });
          break
        }
        case FT.fe.CantChangeBlock:
          ! function(TT, wT) {
            const NT = wT.getClientOption("cantChangeError"),
              dT = wT.getClientOption(TT ? "cantBuildError" : "cantBreakError"),
              yT = TT ? NT : dT;
            (wT.getClientOption("canChange") || yT || "You cannot modify this block" !== NT) && YT.h.Xh("showBottomMessage", {
              message: dT || NT,
              type: "Error"
            })
          }(1 === wT, rT);
          break;
        case FT.fe.MiddleBarStart:
          YT.h.Xh("middleScreenBarInitiate", {
            duration: dT,
            eN: 1 === NT[0],
            horizBarRemOffset: wT
          });
          break;
        case FT.fe.MiddleBarStop:
          YT.h.Xh("middleScreenBarRemove");
          break;
        case FT.fe.Hitmarker:
          YT.h.Xh("localGunHitmarker", {
            cT: 1 === wT
          });
          break;
        case FT.fe.ShotsLeft:
          YT.h.Xh("localPlayerNewShotsLeft", dT);
          break;
        case FT.fe.AimingOverlay:
          YT.h.Xh("aimingOverlay", 3 === (3 & wT) ? "sniper" : "none");
          break;
        case FT.fe.BottomMessage:
          YT.h.Xh("showBottomMessage", JSON.parse(xT()));
          break;
        case FT.fe.Crosshair:
          yT.inaccuracy = (0, fN.c)(dT), (0, yr.d)().crosshairAccuracy(yT.inaccuracy);
          break;
        case FT.fe.ChargeStage:
          break;
        case FT.fe.EmoteWheelClose:
          YT.h.Xh("requestEmoteWheelClose");
          break;
        case FT.fe.BlockMined:
          YT.h.Xh("localBlockMined");
          break;
        default:
          throw new BT.d(`UiEvent of no kind: what ${TT}`)
      }
    }
    var xr = NT(43042),
      Yr = NT(37355),
      Gr = NT(2532),
      or = NT(40582),
      Vr = NT(37370),
      hr = NT(7235);
    const mr = 10,
      Wr = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Br = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Fr = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Rr(TT, wT) {
      let NT, dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const rT = () => (NT = (0, Gr.k)(NT, wT()), NT);
      return {
        current: rT,
        watch(wT) {
          const NT = () => {
              wT(rT())
            },
            xT = [TT.watch(NT)];
          return null !== dT && xT.push((0, Gr.o)((TT => {
            TT.some(dT) && NT()
          }))), null !== yT && xT.push(yT(NT)), () => {
            for (const TT of xT) TT()
          }
        }
      }
    }

    function Sr(TT) {
      return TT && {
        name: TT.name,
        amount: TT.amount,
        attributes: TT.attributes
      }
    }
    const Ar = new WeakMap;

    function Dr(TT) {
      let wT = Ar.get(TT);
      return void 0 === wT && (wT = (0, Vr.creativeItemIds)().map((wT => ({
        name: TT.nameOfId(wT),
        amount: TT.isStackableId(wT) ? 1 : null,
        attributes: (0, xr.b)("Gun" === (0, Vr.itemTypeOf)(wT) ? {
          type: "Gun",
          clipSize: (0, Vr.clipSizeOf)(wT)
        } : void 0)
      }))), Ar.set(TT, wT)), wT
    }

    function Mr(TT, wT, NT, dT) {
      const yT = wT => (TT.flush(dT), wT),
        rT = NT => {
          var dT, yT, rT, xT, YT, GT, oT;
          const VT = TT.slot(NT);
          if (!VT) return null;
          const {
            rootName: hT,
            metaStr: mT
          } = wT.getMetaInfo(VT.name);
          return {
            name: VT.name,
            amount: VT.amount,
            attributes: VT.attributes,
            instance: TT.instance(NT),
            displayName: null !== (dT = VT.attributes.customDisplayName) && void 0 !== dT ? dT : wT.getDisplayName(hT),
            requiresAmmo: "RequiresAmmo" === mT,
            clipSize: null !== (yT = null !== (rT = null === (xT = VT.attributes.customAttributes) || void 0 === xT || null === (YT = xT.gunStats) || void 0 === YT ? void 0 : YT.clipSize) && void 0 !== rT ? rT : null === (GT = wT.getGunStats(hT)) || void 0 === GT ? void 0 : GT.clipSize) && void 0 !== yT ? yT : null === (oT = VT.typeObj) || void 0 === oT ? void 0 : oT.clipSize
          }
        },
        xT = function(TT, wT) {
          let NT = null,
            dT = {
              focus: null,
              recipes: [],
              detail: null
            },
            yT = -1;
          const rT = new Set;
          return {
            read() {
              var rT, xT;
              if (null === NT) return null !== dT.focus && (dT = {
                ...dT,
                focus: null
              }), dT;
              if (dT.focus === NT && yT === TT.changes) return dT;
              if (yT = TT.changes, 0 === TT.length) return dT = {
                focus: NT,
                recipes: [],
                detail: null
              }, dT;
              let YT = 0;
              if (null !== NT.recipe) try {
                YT = wT.getItemId(NT.recipe.name)
              } catch {}
              const GT = TT.craftingView(NT.station, YT, null !== (rT = null === (xT = NT.recipe) || void 0 === xT ? void 0 : xT.NG) && void 0 !== rT ? rT : 0);
              return dT = null === GT ? {
                focus: NT,
                recipes: [],
                detail: null
              } : function(TT, wT, NT) {
                let dT = FT.lb.BYTES;
                const yT = [];
                for (let VT = FT.lb.recipes(TT, 0); VT > 0; VT--) {
                  const NT = FT.cb.flags(TT, dT),
                    rT = {
                      name: wT.nameOfId(FT.cb.item(TT, dT)),
                      NG: FT.cb.recipe(TT, dT),
                      requires: [],
                      produces: FT.cb.produces(TT, dT),
                      haveIngredients: 0 !== (NT & FT._.HaveIngredients),
                      listed: 0 !== (NT & FT._.Listed)
                    };
                  let xT = FT.cb.requires(TT, dT);
                  for (dT += FT.cb.BYTES; xT > 0; xT--) {
                    const NT = FT.gb.items(TT, dT);
                    rT.requires.push({
                      items: kr(TT, dT + FT.gb.BYTES, NT, wT),
                      amt: FT.gb.amount(TT, dT)
                    }), dT += FT.gb.BYTES + 2 * NT
                  }
                  yT.push(rT)
                }
                const rT = FT.lb.flags(TT, 0);
                if (null === NT.recipe || 0 === (rT & FT.ib.Detail)) return {
                  focus: NT,
                  recipes: yT,
                  detail: null
                };
                const xT = {},
                  YT = {};
                for (let VT = FT.lb.ingredients(TT, 0); VT > 0; VT--) {
                  const NT = FT.Z.item(TT, dT),
                    yT = FT.Z.from(TT, dT),
                    rT = FT.Z.amount(TT, dT);
                  dT += FT.Z.BYTES;
                  const GT = yT === FT.E ? null : kr(TT, dT, yT, wT);
                  if (null !== GT && (dT += 2 * yT), 0 === NT) continue;
                  const oT = wT.nameOfId(NT);
                  xT[oT] = rT, null !== GT && (YT[oT] = GT)
                }
                const {
                  name: GT,
                  NG: oT
                } = NT.recipe;
                return {
                  focus: NT,
                  recipes: yT,
                  detail: {
                    name: GT,
                    NG: oT,
                    craftAllTimes: FT.lb.craftAllTimes(TT, 0),
                    roomForOne: 0 !== (rT & FT.ib.RoomForOne),
                    resultStackable: Boolean(wT.getItemStat(GT, "stackable")),
                    amounts: xT,
                    ingredientsCraftedFrom: YT
                  }
                }
              }(GT, wT, NT), dT
            },
            setFocus(TT) {
              NT = TT;
              for (const wT of [...rT]) wT()
            },
            watchFocus: TT => (rT.add(TT), () => {
              rT.delete(TT)
            })
          }
        }(TT, wT);
      return {
        states: {
          inventory: Rr(TT, (() => {
            const NT = TT.length;
            if (0 === NT) return Wr;
            const dT = [];
            for (let wT = 0; wT < FT.od; wT++) dT.push(Sr(TT.slot(wT)));
            const yT = TT.slotIcon,
              rT = dT[TT.selectedSlot];
            0 !== yT && rT && (dT[TT.selectedSlot] = {
              ...rT,
              icon: wT.nameOfId(yT)
            });
            const xT = !0 === wT.getClientOption("creative");
            let YT = [],
              GT = null;
            if (NT > FT.od) {
              for (let wT = FT.od; wT < NT; wT++) YT.push(Sr(TT.slot(wT)));
              GT = {
                type: null,
                pos: [...TT.yN],
                numSlots: NT - FT.od,
                ironChest: null
              }
            } else xT && (YT = Dr(wT));
            return {
              player: dT,
              chestOrCreative: YT,
              chest: GT,
              creative: xT,
              selectedSlot: TT.selectedSlot,
              freeSlots: TT.freeSlots()
            }
          }), (0, Gr.g)("creative")),
          hotbar: Rr(TT, (() => {
            if (0 === TT.length) return Br;
            const wT = [];
            for (let TT = 0; TT < mr; TT++) wT.push(rT(TT));
            return {
              items: wT,
              ammo: TT.amountOf("Ammo"),
              selectedSlot: TT.selectedSlot
            }
          }), (0, Gr.d)("DisplayName", "GunStats")),
          crafting: Rr(TT, xT.read, null, xT.watchFocus),
          heldItemAim: Rr(TT, (() => {
            var wT;
            if (!NT()) return Fr;
            const dT = null === (wT = TT.held()) || void 0 === wT ? void 0 : wT.typeObj,
              yT = "Gun" === (null === dT || void 0 === dT ? void 0 : dT.type);
            return {
              gun: yT,
              aimable: yT || !0 === (null === dT || void 0 === dT ? void 0 : dT.showsAimingUi),
              chargeName: "Chargeable" === (null === dT || void 0 === dT ? void 0 : dT.type) ? dT.name : null
            }
          }), null, (TT => function(TT, wT) {
            let NT = TT();
            return (0, hr.v)((() => {
              const dT = TT();
              dT !== NT && (NT = dT, wT(dT))
            }))
          }(NT, TT)))
        },
        events: {
          hotbarSlotRequested: (0, Gr.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Gr.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, Gr.c)("numkeyPressed"),
          inventoryDropRequested: (0, Gr.c)("DropInvenItem"),
          chestToggled: (0, Gr.c)("chestToggleFromServer"),
          chestRefreshed: (0, Gr.c)("chestRefreshedFromServer", fr),
          inventorySynced: (0, Gr.c)("syncedInvenFromServer", fr),
          enchantingTableOpened: (0, Gr.c)("enchantingTable", (TT => {
            let {
              position: NT,
              mV: dT
            } = TT;
            return {
              position: [...NT],
              blockName: wT.getMetaInfo(dT).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(wT) {
            TT.selectSlot(wT), TT.flush(dT)
          },
          removeInventoryItem(wT) {
            let {
              slot: NT,
              amount: dT,
              drop: rT
            } = wT;
            return yT(TT.remove(NT, dT, rT))
          },
          swapInventorySlots(wT) {
            let {
              a: NT,
              b: dT
            } = wT;
            return yT(TT.swap(NT, dT))
          },
          moveInventoryItem(wT) {
            let {
              from: NT,
              to: dT,
              amount: rT
            } = wT;
            return yT(TT.move(NT, dT, rT))
          },
          quickMoveInventoryItem(wT) {
            let {
              slot: NT,
              start: dT,
              end: rT,
              amount: xT
            } = wT;
            return yT(TT.quickMove(NT, dT, rT, xT))
          },
          closeChest() {
            TT.closeChest(), TT.flush(dT), YT.h.Xh("chestClosedByPlayer")
          },
          focusCrafting(TT) {
            xT.setFocus(TT)
          },
          craftRecipe(wT) {
            let {
              name: NT,
              NG: dT,
              times: rT
            } = wT;
            return yT(TT.craft(NT, dT, rT))
          },
          salvageItem(wT) {
            let {
              slot: NT,
              name: dT,
              amount: rT
            } = wT;
            return yT(TT.salvage(NT, dT, rT))
          },
          enchantItem(wT) {
            let {
              slot: NT,
              level: dT,
              tablePos: yT
            } = wT;
            TT.enchant(NT, dT, yT)
          }
        },
        queries: {
          enchantingOffer(NT) {
            let {
              slot: dT,
              blockName: yT
            } = NT;
            return function(TT, wT, NT, dT) {
              const yT = TT.slot(NT);
              if (!yT || !wT.getClientOption("canCraft") || !(0, Yr.j)(dT) || (0, Yr.i)(yT.attributes)) return ur;
              const rT = (0, Vr.enchantmentPerksOf)(wT.getItemId(yT.name));
              if (0 === rT.length) return ur;
              const xT = [];
              for (let YT = 0; YT < or.e; YT++) {
                const {
                  commonProb: TT,
                  uncommonProb: wT,
                  rareProb: NT,
                  epicProb: yT,
                  legendaryProb: rT,
                  level: GT
                } = (0, Yr.d)(dT, YT);
                xT.push({
                  level: GT,
                  odds: [TT, wT, NT, yT, rT].map((TT => 100 * TT))
                })
              }
              return {
                perks: [...rT],
                options: xT
              }
            }(TT, wT, dT, yT)
          }
        }
      }
    }
    const ur = Object.freeze({
      perks: [],
      options: []
    });

    function fr() {
      return null
    }

    function kr(TT, wT, NT, dT) {
      const yT = [];
      for (let rT = 0; rT < NT; rT++) {
        const NT = TT.getUint16(wT + 2 * rT, !0);
        0 !== NT && yT.push(dT.nameOfId(NT))
      }
      return yT
    }
    class Xr {
      constructor(TT) {
        this.api = TT, this.positions = new Map, this.targeted = {
          H6: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          iW: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(TT) {
        let wT = this.positions.get(TT);
        return wT || (this.api.checkValid(TT) || this.api.isLocal(TT) ? (wT = [NaN, NaN, NaN], this.api.readPosition(TT, wT), this.positions.set(TT, wT), wT) : null)
      }
      E1() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [wT, NT] of this.positions) this.api.readPosition(wT, NT) || this.api.checkValid(wT) || this.api.isLocal(wT) || this.positions.delete(wT);
        const TT = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (FT.r.playerFlags(TT, 0) & FT.Hd.Breaking) && FT.r.breakingProgress(TT, 0) >= 0, this.isBreaking)
          for (let wT = 0; wT < 3; wT++) this.breaking[wT] = FT.r.breakingPos(TT, 0, wT)
      }
      refreshTarget() {
        const TT = this.api.apiView,
          wT = FT.r.targetBlockId(TT, 0);
        if (this.hasTarget = wT !== FT.Xc, this.hasTarget) {
          const NT = this.targeted;
          NT.H6 = wT;
          for (let wT = 0; wT < 3; wT++) NT.position[wT] = FT.r.targetBlock(TT, 0, wT), NT.normal[wT] = FT.r.targetNormal(TT, 0, wT), NT.iW[wT] = FT.r.targetAdjacent(TT, 0, wT)
        }
      }
      despawned(TT) {
        const wT = this.positions.get(TT);
        wT && !this.api.isLocal(TT) && (wT.fill(NaN), this.positions.delete(TT))
      }
    }
    var Ur = NT(41875),
      lr = NT(41860),
      br = NT(40103),
      gr = NT(37087);
    const er = 1,
      Lr = 2;
    class Er {
      constructor() {
        this.game = new gr.d, this.client = new gr.d, this.held = 0, this.movesFly = null
      }
      setGame(TT) {
        if (null === TT || "object" !== typeof TT) return !1;
        const {
          key: wT,
          value: NT
        } = TT;
        return "string" === typeof wT && (this.game.setBooleanType(wT, Boolean(NT)), !0)
      }
      setClient(TT, wT) {
        this.client.setBooleanType(TT, wT)
      }
      clearGame() {
        this.game = new gr.d, this.movesFly = null
      }
      setMovesFly(TT) {
        this.movesFly = TT
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? er : 0) | (this.client._getTotalBooleanVal() ? Lr : 0)
      }
      write(TT) {
        const wT = this.perms(),
          {
            movesFly: NT
          } = this;
        if (wT === this.held && null === NT) return !0;
        let dT = FT.Sb.Keep;
        return null !== NT && (dT = NT ? FT.Sb.On : FT.Sb.Off), !(!TT || !(0, FT.Ae)(TT, 0, dT, wT, NT ? 1 : 0)) && (this.held = wT, this.movesFly = null, !0)
      }
    }
    var ir = NT(42051);
    class cr {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = TT, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: GT.d,
          get y() {
            return wT()
          }
        }
      }
      get hasView() {
        const TT = this.api.apiView,
          wT = FT.r.viewProj;
        return 0 !== wT(TT, 0, 3) || 0 !== wT(TT, 0, 7) || 0 !== wT(TT, 0, 11) || 0 !== wT(TT, 0, 15)
      }
      get cameraPosition() {
        const TT = this.api.apiView,
          {
            eye: wT
          } = this;
        for (let NT = 0; NT < 3; NT++) wT[NT] = FT.r.eye(TT, 0, NT);
        return wT
      }
      get cameraDirection() {
        const TT = this.api.apiView,
          wT = FT.r.viewProj,
          NT = wT(TT, 0, 3),
          dT = wT(TT, 0, 7),
          yT = wT(TT, 0, 11),
          rT = Math.hypot(NT, dT, yT),
          {
            forward: xT
          } = this;
        return rT > 0 && (xT[0] = NT / rT, xT[1] = dT / rT, xT[2] = yT / rT), xT
      }
      get cameraHeading() {
        return FT.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return FT.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return FT.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return FT.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(TT) {
        return this.screenPos(TT, !0)
      }
      screenPos(TT, wT) {
        this.clip(TT, wT);
        const {
          clipX: NT,
          clipY: dT,
          clipW: yT
        } = this;
        if (yT > 0) {
          const TT = NT / yT * 50,
            wT = -dT / yT * 50;
          return Math.abs(TT) <= this.screenBandPct.x && Math.abs(wT) <= this.screenBandPct.y ? {
            x: 50 + TT,
            y: 50 + wT
          } : this.clampToBand(TT, wT)
        }
        const rT = this.cameraPosition,
          xT = Math.hypot(TT[0] - rT[0], TT[1] - rT[1], TT[2] - rT[2]),
          YT = this.api.apiView,
          GT = FT.r.viewProj,
          oT = xT > 0 ? NT / xT : 0,
          VT = xT > 0 ? -dT / xT : 0,
          hT = Math.hypot(GT(YT, 0, 1), GT(YT, 0, 5), GT(YT, 0, 9)),
          mT = oT / Math.hypot(GT(YT, 0, 0), GT(YT, 0, 4), GT(YT, 0, 8)),
          WT = VT / hT,
          BT = !(Math.abs(mT) >= .001 || Math.abs(WT) >= .001);
        return this.clampToBand(oT, BT ? -(hT || 1) : VT)
      }
      projectDirectionToScreenPos(TT) {
        if (!this.hasView) return;
        const wT = this.cameraPosition,
          NT = this.along;
        for (let dT = 0; dT < 3; dT++) NT[dT] = wT[dT] + 10 * TT[dT];
        return this.screenPos(NT, !1)
      }
      projectWorldPosToViewport(TT) {
        this.clip(TT, !0);
        const {
          clipX: wT,
          clipY: NT,
          clipW: dT
        } = this;
        return dT > 0 ? {
          x: 50 + wT / dT * 50,
          y: 50 - NT / dT * 50
        } : null
      }
      clip(TT, wT) {
        wT && (0, ir.d)();
        const NT = this.api.apiView,
          dT = TT[0] - FT.r.origin(NT, 0, 0),
          yT = TT[1] - FT.r.origin(NT, 0, 1),
          rT = TT[2] - FT.r.origin(NT, 0, 2),
          xT = FT.r.viewProj;
        this.clipX = xT(NT, 0, 0) * dT + xT(NT, 0, 4) * yT + xT(NT, 0, 8) * rT + xT(NT, 0, 12), this.clipY = xT(NT, 0, 1) * dT + xT(NT, 0, 5) * yT + xT(NT, 0, 9) * rT + xT(NT, 0, 13), this.clipW = xT(NT, 0, 3) * dT + xT(NT, 0, 7) * yT + xT(NT, 0, 11) * rT + xT(NT, 0, 15)
      }
      clampToBand(TT, wT) {
        return (0, GT.g)(TT, wT, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Kr = NT(7258);
    const jr = new TextEncoder,
      Pr = new Uint8Array(FT.M * FT.I);
    class qr {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(TT) {
        this.buttons = TT, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(TT) {
        if (this.held) return;
        const wT = new Uint8Array(FT.M),
          NT = new Uint8Array(FT.M);
        let dT = 0,
          yT = 0;
        for (const {
            id: rT,
            keycode: xT
          }
          of this.buttons) {
          if (dT === FT.M) break;
          const {
            read: TT,
            written: YT
          } = jr.encodeInto(rT, Pr.subarray(yT, yT + FT.I));
          if (TT < rT.length) continue;
          const GT = Kr.i[xT];
          wT[dT] = "number" === typeof GT ? GT : 0, NT[dT] = YT, dT++, yT += YT
        }
        this.held = (0, FT.je)(TT, 0, dT, wT, NT, Pr.subarray(0, yT))
      }
    }

    function zr(TT, wT, NT) {
      const dT = jr.encode(wT);
      return dT.length <= FT.I && function(TT, wT, NT, dT) {
        return (0, Hd.c)(), (0, FT.uf)(TT, wT, NT, dT)
      }(TT, 0, NT ? 1 : 0, dT)
    }
    const sr = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      ar = new TextDecoder,
      pr = new TextEncoder,
      nr = new Uint8Array(0),
      vr = [0, 0, 0],
      Jr = {
        off: FT.Kd.Off,
        key: FT.Kd.Key,
        touch: FT.Kd.Touch
      };
    class Or {
      constructor(TT) {
        var wT;
        this.options = TT, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new qr, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = bT.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Er, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Kh = TT => {
          if ((0, BT.h)(TT)) throw TT;
          this.onError(TT)
        }, this.api = TT.api, this.tables = TT.tables, this.onError = null !== (wT = TT.onError) && void 0 !== wT ? wT : TT => {
          console.error("Error in client game callback", TT)
        }, this.renderFrame = new cr(this.api, TT.screenBandY), this.live = new Xr(this.api), this.chunks = new JN(this.api.memory, (() => this.api.apiView)), this.items = new Uy({
          api: this.api,
          tables: TT.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: TT.beforeOp
        });
        const NT = () => this.stopped() ? null : this.cmd,
          dT = () => this.sessionLive;
        this.entityInfoWatch = new Hy({
          cmd: NT,
          onError: this.onError
        }), this.entityInfo = new Tr({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: dT
        }), this.particles = new py({
          cmd: NT,
          isSessionLive: dT,
          onError: this.onError
        }), this.clientApi = new Ry({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: TT.tables,
          cmd: NT,
          sendCmd: () => this.sendCmd(),
          isSessionLive: dT,
          beforeWrite: () => {
            var wT;
            if (this.stopped()) return !1;
            const NT = this.generation;
            return !1 !== (null === (wT = TT.beforeWrite) || void 0 === wT ? void 0 : wT.call(TT)) && NT === this.generation
          },
          playerDbId: () => {
            const TT = this.session;
            if (null === TT) throw new Error("No game session has started, so the local player has no DB id");
            return TT.playerDbId
          },
          playSound: TT.playSound,
          preloadSounds: TT.preloadSounds,
          hasPackModel: TT.hasPackModel,
          connectionSuspended: TT.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new gN({
          api: this.api,
          reportError: wT => {
            var NT;
            this.Kh(wT), null === (NT = TT.reportCameraFault) || void 0 === NT || NT.call(TT, wT)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: TT.cameraScreen,
          showFacing: TT.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Mr(this.items, this.tables, (() => this.localPlayerAlive()), this.Kh), this.itemSources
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
      clickCodeBlock(TT) {
        const wT = this.sessionLive ? this.sendCmd() : null;
        return null !== wT && (NT = wT, dT = 0, yT = TT[0], rT = TT[1], xT = TT[2], (0, Hd.c)(), (0, FT.te)(NT, dT, yT, rT, xT));
        var NT, dT, yT, rT, xT
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(TT) {
        const wT = this.liveCmd();
        return null === wT ? (this.pendingZoom = TT, !1) : (this.pendingZoom = null, (0, FT.rg)(wT, 0, TT, 1))
      }
      gJ(TT) {
        const wT = this.stopped() ? null : this.cmd;
        return null !== wT && (0, FT.kg)(wT, 0, TT ? 1 : 0)
      }
      respawn() {
        const TT = this.sessionLive ? this.sendCmd() : null;
        return null !== TT && (wT = TT, NT = 0, (0, Hd.c)(), (0, FT.Ff)(wT, NT));
        var wT, NT
      }
      bindCustomButtonKeys(TT) {
        this.customButtons.set(TT)
      }
      pressCustomButton(TT, wT) {
        const NT = this.sessionLive ? this.sendCmd() : null;
        return null !== NT && zr(NT, TT, wT)
      }
      padMove(TT, wT, NT, dT, yT, rT) {
        const xT = this.liveCmd();
        return null !== xT && (0, FT.df)(xT, 0, TT, wT, NT, dT, yT, rT)
      }
      thirdPersonFor(TT) {
        const wT = this.liveCmd();
        return null !== wT && (0, FT.vg)(wT, 0, null !== TT && void 0 !== TT ? TT : 1 / 0)
      }
      send(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== dT && Ty(dT, NT ? WT.Bd : 0, TT, (0, uN.d)(wT))
      }
      socketAttached(TT) {
        this.openSocket = TT, this.socketLeftSinceAttach = !1
      }
      socketDetached(TT) {
        this.openSocket === TT && (this.openSocket = 0)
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
      attach(TT) {
        const wT = () => TT.isStopped;
        this.stopped = wT, this.cmd = TT.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const NT = this.api.apiView;
        this.overflowGen = FT.r.eventOverflowGen(NT, 0), this.resyncOwed = 0 !== FT.r.eventOverflowMask(NT, 0), TT.setGameHost(this), TT.setEventWalker((TT => {
          this.api.walk(TT, this, wT)
        }))
      }
      watchPromptPick(TT) {
        this.promptWatch = TT, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Cr(FT.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? FT.lc.None : FT.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : FT.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === TT || TT >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, TT, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(TT) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(TT)
      }
      netEvent(TT) {
        "connection" === TT.type ? TT.phase === WT.z.Activated && TT.conn !== this.activeConn && TT.conn > this.closedThrough ? (this.endSession(), this.activeConn = TT.conn, this.endGameGrants(), this.dropGameCamera()) : TT.phase !== WT.z.Left && TT.phase !== WT.z.Closed || TT.conn !== this.activeConn ? TT.phase === WT.z.Resumed && 0 !== this.activeConn && TT.conn > this.closedThrough && (this.activeConn = TT.conn) : this.closeGame() : TT.conn === this.activeConn && 0 !== TT.conn && (TT.BV === lr.t ? this.gunHit(TT.payload) : TT.BV === wr.rc.EditItemCraftingRecipes || TT.BV === lr.Q ? this.items.touch() : (this.serverOptions(TT), this.gameMessage(TT)));
        const wT = this.options.onNetEvent;
        wT && this.guard((() => {
          wT(TT)
        }))
      }
      serverOptions(TT) {
        const wT = this.options.serverOptions,
          NT = wT ? this.decoded(Nr, TT) : null;
        if (wT && NT) {
          this.guard((() => {
            wT.applyNewClientOptions(NT)
          }));
          const TT = NT.holdThirdPerson;
          void 0 !== TT && (this.thirdPersonWanted = TT, this.writeOwedThirdPerson())
        }
      }
      gameMessage(TT) {
        let wT = null;
        try {
          wT = function(TT) {
            if ("message" !== TT.type || TT.BV !== wr.rc.GameCodeMessage || TT.payloadKind !== WT.tc.Msgpack) return null;
            const wT = (0, uN.b)(TT.payload);
            if (null === wT || "object" !== typeof wT || "string" !== typeof wT.messageType) throw new Error("GameCodeMessage without a messageType");
            return wT
          }(TT)
        } catch (NT) {
          this.sessionLive && this.onError(NT)
        }
        if (wT) {
          const {
            messageType: TT,
            data: NT
          } = wT;
          if ((0, eT.i)(TT)) return void this.guard((() => {
            (0, eT.e)(TT, NT)
          }));
          "freeCamPerms" === TT && this.freeCam.setGame(NT) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (wT => {
            wT.onReceivedMessageFromServer(TT, NT)
          }))
        }
      }
      decoded(TT, wT) {
        try {
          return TT(wT)
        } catch (NT) {
          return this.onError(NT), null
        }
      }
      setClientFreeCameraGrant(TT, wT) {
        this.freeCam.setClient(TT, wT), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(TT) {
        this.freeCam.setMovesFly(TT), this.writeFreeCam()
      }
      setBlockHighlight(TT) {
        this.highlight = TT, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const TT = this.thirdPersonWanted;
        TT !== this.thirdPersonHeld && this.thirdPersonFor(TT ? void 0 : 0) && (this.thirdPersonHeld = TT)
      }
      writeOwedHighlight() {
        const TT = this.liveCmd();
        if (null === TT || !this.highlightOwed) return;
        const wT = this.highlight;
        this.highlightOwed = null === wT ? !(0, FT.Ne)(TT, 0, vr, vr, 0) : !(0, FT.Ne)(TT, 0, wT.pos, wT.normal, 1)
      }
      localPlayerBound(TT) {
        var wT, NT;
        if (0 === this.activeConn || this.sessionLive && TT === this.boundId) return;
        const dT = this.sessionLive;
        let yT, xT, YT, GT;
        this.endSession(), dT && this.restartGameCamera();
        try {
          var oT;
          this.session = null;
          const TT = this.options.sessionInfo(this.activeConn);
          if (this.session = TT, !TT) return;
          yT = TT.gameNameWithVariation, xT = null !== (oT = (0, rT.Ub)(yT)) && void 0 !== oT ? oT : void 0, YT = (0, gT.o)(TT.lobbyName), GT = (0, gT.z)(TT.lobbyName)
        } catch (DT) {
          return void this.onError(DT)
        }
        const VT = {
          localPlayerId: String(TT)
        };
        let hT = {},
          mT = [];
        try {
          var WT, BT;
          hT = null !== (WT = null === (BT = this.options.gameFactory((0, rT._b)(yT))) || void 0 === BT ? void 0 : BT(GT, YT, xT, VT)) && void 0 !== WT ? WT : {}
        } catch (DT) {
          this.Kh(DT)
        }
        try {
          var FT, RT;
          mT = function(TT, wT) {
            return Object.values({
              ...TT,
              ...wT
            }).filter((TT => null !== TT))
          }(null === (FT = (RT = this.options).defaultPlugins) || void 0 === FT ? void 0 : FT.call(RT, GT, YT, xT, VT), hT.plugins)
        } catch (DT) {
          this.Kh(DT)
        }
        const ST = [hT, ...mT];
        this.owners = ST, this.tickers = ST.filter((TT => void 0 !== TT.wm)), this.renderers = ST.filter((TT => void 0 !== TT.onAfterRender)), this.receivers = ST.filter((TT => void 0 !== TT.onReceivedMessageFromServer)), this.writeAltVeto(ST), this.writeHooks(ST), this.writePublicLobby(GT), this.writeLocalDbId(null !== (wT = null === (NT = this.session) || void 0 === NT ? void 0 : NT.playerDbId) && void 0 !== wT ? wT : null), this.boundId = TT, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(ST, (TT => {
          var wT;
          null === (wT = TT.onCreate) || void 0 === wT || wT.call(TT, this.clientApi)
        }));
        const AT = this.generation;
        setTimeout((() => {
          AT === this.generation && !0 === this.tables.getClientOption("creative") && Dr(this.tables)
        }), 0)
      }
      chunkSlot(TT, wT, NT, dT, yT, rT) {
        this.chunks.apply(TT, wT, NT, dT, yT, rT)
      }
      entityAdded(TT) {
        var wT;
        this.entityInfo.stale(TT), null === (wT = this.options.replayEntities) || void 0 === wT || wT.entityAdded(TT)
      }
      entityInfoChanged(TT) {
        var wT;
        this.entityInfo.stale(TT), null === (wT = this.options.replayEntities) || void 0 === wT || wT.entityInfoChanged(TT)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const TT = performance.now();
          this.round(this.tickers, Zr), (0, hr.b)(performance.now() - TT)
        }
      }
      afterWalk(TT) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const wT = this.options.replayEntities;
        wT && this.guard((() => {
          this.entityInfoWatch.want(Qy, wT.wantsWatch), wT.flush(this.entityInfoWatch.on)
        }));
        const NT = this.api.apiView,
          dT = FT.r.frameMs(NT, 0);
        br.l.frame(dT, FT.r.heading(NT, 0), FT.r.pitch(NT, 0), br.i[TT]);
        const yT = (0, hr.j)(TT, dT);
        if (null !== yT) {
          const TT = this.renderFrame;
          this.guard((() => {
            (0, yr.d)().turnDamageIndicators(TT.cameraHeading), (0, yr.d)().turnSoundCues(TT.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(yT)
          })), this.round(this.renderers, (wT => {
            wT.onAfterRender(yT, TT)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== yT)
        } catch (xT) {
          this.Kh(xT)
        }
        this.showZoom(), this.items.flush(this.Kh), this.writePromptWatch(), this.writeCustomButtons();
        const rT = this.ticks;
        this.ticks = 0, (0, hr.g)(rT, TT, yT, this.Kh)
      }
      entityRemoved(TT) {
        this.live.despawned(TT), this.entityInfo.removed(TT)
      }
      ackEventOverflow() {
        const TT = this.api.apiView,
          wT = FT.r.eventOverflowGen(TT, 0),
          NT = wT - this.overflowGen >>> 0;
        if (0 === NT && !this.resyncOwed) return;
        this.overflowGen = wT;
        const dT = FT.r.eventOverflowMask(TT, 0),
          yT = this.cmd;
        0 === dT || null === yT || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, FT.we)(yT, 0, dT);
        const rT = this.options.onEventOverflow;
        0 !== NT && rT && this.guard((() => {
          rT(dT, NT)
        }))
      }
      gameCall(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        if (TT === FT.cc.Director) try {
          return this.scriptedCamera.call(wT, NT, dT, yT, rT, xT)
        } catch (oT) {
          return this.Kh(oT), FT.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return TT === FT.cc.AltVeto ? FT.j.Allow : 0;
        try {
          return this.callGames(TT, wT, NT, dT, yT, rT, xT, YT)
        } catch (oT) {
          throw (0, BT.h)(oT) && (this.fault = oT), oT
        }
      }
      takeFault() {
        const TT = this.fault;
        return this.fault = void 0, TT
      }
      callGames(TT, wT, NT, dT, yT, rT, xT, YT) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: GT
        } = this.options, oT = String(this.boundId);
        switch (TT) {
          case FT.cc.AltVeto:
          case FT.cc.AltAction: {
            const YT = 0 !== xT,
              [VT, hT, mT] = YT ? [wT, NT, dT] : [void 0, void 0, void 0],
              WT = YT ? GT.nameOfId(yT) : "Air",
              BT = Cr(rT);
            if (TT === FT.cc.AltAction) return this.first((TT => {
              var wT;
              return null === (wT = TT.onPlayerAltAction) || void 0 === wT ? void 0 : wT.call(TT, oT, VT, hT, mT, WT, BT)
            })), 0;
            const RT = this.first((TT => {
              var wT;
              return null === (wT = TT.onPlayerAttemptAltAction) || void 0 === wT ? void 0 : wT.call(TT, oT, VT, hT, mT, WT, BT)
            }));
            return "preventAction" === RT ? FT.j.Prevent : "preventPlacement" === RT ? FT.j.PreventPlacement : FT.j.Allow
          }
          case FT.cc.Click: {
            const TT = YT,
              VT = 0 !== (TT & FT.T.Alt),
              hT = 0 !== (TT & FT.T.HasPos),
              mT = hT ? GT.nameOfId(yT) : "Air",
              [WT, BT, RT] = hT ? [wT, NT, dT] : [null, null, null],
              ST = Cr(rT),
              AT = 0 !== (TT & FT.T.Up),
              DT = Cr(xT);
            if (0 === (TT & FT.T.AttackOnly) && this.first((TT => {
                var wT, NT;
                return AT ? null === (wT = TT.onPlayerClickUp) || void 0 === wT ? void 0 : wT.call(TT, oT, VT, WT, BT, RT, mT, ST) : null === (NT = TT.onPlayerClick) || void 0 === NT ? void 0 : NT.call(TT, oT, VT, WT, BT, RT, mT, ST)
              })), !AT && !VT && null !== DT) {
              const TT = this.clientApi.getPositionView(DT),
                wT = TT ? [TT[0], TT[1], TT[2]] : [0, 0, 0];
              this.first((TT => {
                var NT;
                return null === (NT = TT.onPlayerAttackEntity) || void 0 === NT ? void 0 : NT.call(TT, oT, DT, wT)
              }))
            }
            return 0
          }
          case FT.cc.ChangeBlock: {
            const TT = GT.nameOfId(yT),
              xT = GT.nameOfId(rT);
            return this.first((yT => {
              var rT;
              return null === (rT = yT.onPlayerChangeBlock) || void 0 === rT ? void 0 : rT.call(yT, oT, wT, NT, dT, TT, xT)
            })), 0
          }
          case FT.cc.DropItem: {
            const TT = GT.nameOfId(wT);
            return this.first((wT => {
              var yT;
              return null === (yT = wT.onPlayerDropItem) || void 0 === yT ? void 0 : yT.call(wT, oT, TT, NT, dT)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${TT}`)), 0
        }
      }
      changeBlockFail(TT, wT, NT, dT, yT, rT, xT) {
        const YT = yT === FT.Oc ? null : ar.decode(this.api.eventBytes(rT, Math.min(yT, xT)));
        this.failures.push({
          bw: [TT, wT, NT],
          gw: dT,
          ew: YT
        })
      }
      changeBlockFailEnd() {
        const TT = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (wT => {
          var NT;
          null === (NT = wT.onChangeBlockFail) || void 0 === NT || NT.call(wT, TT)
        })), this.Xh("blockChangeRefused", null), this.Xh("EditBoard", {
          pos: null
        }), this.Xh("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(TT, wT, NT, dT, yT, rT) {
        TT === FT.nc.ChestOpened ? this.items.chestOpened(NT, dT, yT) : TT !== FT.nc.Synced && TT !== FT.nc.ChestClosed && TT !== FT.nc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(TT, wT, NT, dT) {
            switch (TT) {
              case FT.nc.Synced:
                YT.h.Xh("syncedInvenFromServer");
                break;
              case FT.nc.ChestOpened:
              case FT.nc.ChestClosed:
                YT.h.Xh("chestToggleFromServer", TT === FT.nc.ChestOpened, !0);
                break;
              case FT.nc.ChestRefreshed:
                YT.h.Xh("chestRefreshedFromServer");
                break;
              case FT.nc.EnchantingTable:
                YT.h.Xh("enchantingTable", {
                  mV: dT,
                  position: NT
                });
                break;
              case FT.nc.HotbarRequest:
                YT.h.Xh("setSelectedInventorySlotI", wT, !0);
                break;
              case FT.nc.Scrolled:
                YT.h.Xh("ScrollInventorySlot", wT);
                break;
              case FT.nc.NumberKey:
                YT.h.Xh("numkeyPressed", wT + 1);
                break;
              case FT.nc.DropRequested:
                YT.h.Xh("DropInvenItem", 0 !== wT);
                break;
              default:
                throw new BT.d(`InventoryEvent of no kind: what ${TT}`)
            }
          }(TT, wT, [NT, dT, yT], rT)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(TT, wT, NT, dT) {
        this.Xh("shotPlayer", {
          playerId: String(TT),
          damage: wT,
          wasCrit: 0 !== dT,
          distance: NT
        })
      }
      localHurt(TT, wT, NT) {
        if (0 === (NT & WT.Lb.Watched)) this.Xh("closeShopOnDamaged", null);
        else if (!(0, ET.f)()) return;
        this.guard((() => {
          YT.h.Xh("damagedByOtherPlayer", {
            Fd: null,
            direction: Number.isNaN(wT) ? null : wT,
            GT: TT
          })
        }))
      }
      attackHit(TT, wT, NT, dT, yT) {
        this.guard((() => {
          YT.h.Xh("yourAttackHit", {
            cT: dT,
            screenPos: this.renderFrame.projectDirectionToScreenPos([TT, wT, NT]),
            hitSelf: yT
          })
        }))
      }
      physicsType(TT) {
        this.localPhysicsType = TT, this.Xh("PlayerPhysicsTypeUpdate", TT)
      }
      vehicleEffect(TT, wT, NT, dT, yT) {
        this.guard((() => {
          TT === WT.Qd.UPDATE ? (0, iT.j)(wT, {
            icon: NT,
            level: dT,
            displayName: null,
            durationMs: yT
          }) : LT.b.remove(wT)
        }))
      }
      zoomChanged(TT) {
        this.zoom = TT, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Xh("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Xh("showBottomMessage", sr)
      }
      showZoom() {
        const TT = this.scriptedCamera.holdsView();
        !this.zoomUnshown || TT && this.zoomHeld || (this.zoomUnshown = !1, this.Xh("cameraZoomSet", this.zoom)), this.zoomHeld = TT
      }
      gunHit(TT) {
        this.guard((() => {
          const {
            Fd: wT,
            Rd: NT
          } = (0, Ur.d)(lr.t, TT);
          YT.h.Xh("damagedByOtherPlayer", {
            Fd: wT,
            direction: NT
          })
        }))
      }
      uiEvent(TT, wT, NT, dT, yT, rT, xT, YT) {
        this.guard((() => {
          rr(TT, wT, [NT, dT, yT], rT, this.items, this.options.tables, (() => ar.decode(this.api.eventBytes(xT, YT))))
        }))
      }
      writeAltVeto(TT) {
        const wT = this.cmd;
        if (!wT) return;
        let NT;
        try {
          NT = function(TT, wT) {
            const NT = new Set;
            let dT = !1;
            for (const yT of TT)
              if (yT.onPlayerAttemptAltAction) {
                if (dT = !0, !yT.altVetoBlocks) return {
                  mode: FT.ge.All,
                  roots: []
                };
                for (const TT of yT.altVetoBlocks) NT.add(wT.getMetaInfo(TT).rootId)
              } return dT ? NT.size > FT.Bc ? {
              mode: FT.ge.All,
              roots: []
            } : {
              mode: FT.ge.Filter,
              roots: [...NT]
            } : {
              mode: FT.ge.Off,
              roots: []
            }
          }(TT, this.options.tables)
        } catch (yT) {
          this.onError(yT), NT = {
            mode: FT.ge.All,
            roots: []
          }
        }
        if (NT.mode === FT.ge.Off && !this.vetoSet) return;
        const dT = new Uint8Array(new Uint32Array(NT.roots).buffer);
        (0, FT.Qf)(wT, 0, NT.mode, NT.roots.length, dT) ? this.vetoSet = NT.mode !== FT.ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(TT) {
        const wT = this.cmd;
        if (!wT) return;
        const NT = function(TT) {
          let wT = 0;
          for (const NT of TT) NT.onPlayerAltAction && (wT |= 1 << FT.cc.AltAction), (NT.onPlayerClick || NT.onPlayerClickUp || NT.onPlayerAttackEntity) && (wT |= 1 << FT.cc.Click), NT.onPlayerChangeBlock && (wT |= 1 << FT.cc.ChangeBlock), NT.onPlayerDropItem && (wT |= 1 << FT.cc.DropItem);
          return wT
        }(TT);
        (0 !== NT || this.hooksSet) && ((0, FT.bg)(wT, 0, NT) ? this.hooksSet = 0 !== NT : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const TT = this.cmd;
        TT && !this.stopped() && this.customButtons.write(TT)
      }
      writePromptWatch() {
        const TT = this.cmd,
          wT = this.promptWatch;
        wT !== this.promptWatchSent && TT && !this.stopped() && (0, FT.Bg)(TT, 0, Jr[wT]) && (this.promptWatchSent = wT)
      }
      writePublicLobby(TT) {
        const wT = this.cmd;
        wT && TT !== this.writtenPublicLobby && ((0, FT.og)(wT, 0, TT ? 1 : 0) ? this.writtenPublicLobby = TT : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(TT) {
        const wT = this.cmd;
        wT && ((0, FT.fg)(wT, 0, null === TT ? 0 : 1, null === TT ? nr : pr.encode(TT)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(TT) {
        const wT = this.generation;
        for (const dT of this.owners) {
          if (wT !== this.generation) break;
          try {
            const wT = TT(dT);
            if (void 0 !== wT) return wT
          } catch (NT) {
            this.Kh(NT)
          }
        }
      }
      Xh(TT, wT) {
        this.guard((() => {
          YT.h.Xh(TT, wT)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (TT) {
          this.Kh(TT)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (TT) {
          this.Kh(TT)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = bT.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const TT = this.owners;
        let wT;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (dT) {
          wT = dT
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (dT) {
          wT ??= dT
        }
        this.round(TT, Ir, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (dT) {
          wT ??= dT
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (dT) {
          wT ??= dT
        }
        const NT = this.options.onSessionEnd;
        if (NT) try {
          NT()
        } catch (dT) {
          this.onError(dT)
        }
        void 0 !== wT && this.Kh(wT)
      }
      round(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = this.generation;
        for (const rT of TT) {
          if (dT !== this.generation) break;
          try {
            wT(rT)
          } catch (yT) {
            NT ? this.onError(yT) : this.Kh(yT)
          }
        }
      }
      guard(TT) {
        try {
          TT()
        } catch (wT) {
          this.Kh(wT)
        }
      }
    }

    function Cr(TT) {
      return TT === FT.Qc ? null : String(TT)
    }

    function Zr(TT) {
      TT.wm(WT.Kd)
    }

    function Ir(TT) {
      var wT;
      null === (wT = TT.onClose) || void 0 === wT || wT.call(TT)
    }

    function tr(TT, wT) {
      TT.watch((() => {
        const NT = function(TT) {
          const wT = [],
            NT = Math.min(mr, TT.length);
          for (let yT = 0; yT < NT; yT++) {
            var dT;
            const NT = null === (dT = TT.slot(yT)) || void 0 === dT ? void 0 : dT.typeObj,
              rT = NT ? (0, Vr.gunTypeOf)(NT.id) : void 0;
            void 0 !== rT && wT.push(Wd[rT])
          }
          return wT
        }(TT);
        NT.length > 0 && (wT.preload(NT.flatMap((TT => ed(TT)))), wT.preload(ed(Bd)))
      }))
    }
    const Qr = "lavaEnter",
      Hr = "lavaExit",
      Tx = [Qr, Hr];
    const wx = [...Tx, ...Md.i];
    var Nx = NT(37039),
      dx = NT(7311),
      yx = NT(12045),
      rx = NT(37058);

    function xx(TT) {
      const wT = (0, Nx.countDecodesAs)(new dx.Howl({
          src: [...(0, yx.q)(TT).src],
          pool: 15,
          preload: !1
        }), "sound"),
        NT = wT.load.bind(wT);
      return wT.load = () => (wT._preload = !0, (0, rx.f)(TT), NT()), wT
    }

    function Yx(TT, wT, NT) {
      const dT = TT.listener;
      if (dT.positionX) Gx(dT.positionX, wT, NT, 0), Gx(dT.positionY, wT, NT, 1), Gx(dT.positionZ, wT, NT, 2), Gx(dT.forwardX, wT, NT, 3), Gx(dT.forwardY, wT, NT, 4), Gx(dT.forwardZ, wT, NT, 5), Gx(dT.upX, wT, NT, 6), Gx(dT.upY, wT, NT, 7), Gx(dT.upZ, wT, NT, 8);
      else {
        let TT = !1;
        for (let dT = 0; dT < 9; dT++) TT ||= wT[dT] !== NT[dT];
        TT && (dT.setPosition(wT[0], wT[1], wT[2]), dT.setOrientation(wT[3], wT[4], wT[5], wT[6], wT[7], wT[8]), NT.set(wT))
      }
    }

    function Gx(TT, wT, NT, dT) {
      wT[dT] !== NT[dT] && (TT.value = wT[dT], NT[dT] = wT[dT])
    }
    class ox {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(TT) {
        this.pose.set(TT);
        const wT = dx.Howler.ctx;
        return !!wT && (wT !== this.watchedCtx && (this.watchedCtx = wT, this.written.fill(Number.NaN), wT.addEventListener("statechange", (() => {
          "running" === wT.state && Yx(wT, this.pose, this.written)
        }))), "running" === wT.state && Yx(wT, TT, this.written), !0)
      }
      muffle(TT) {
        (0, Gd.g)(TT)
      }
      muffleSound(TT, wT, NT) {
        (0, Yd.d)(TT, wT, NT)
      }
    }
    var Vx = NT(40319);
    class hx {
      constructor(TT) {
        this.screen = TT, this.hidesHud = !1
      }
      show(TT, wT) {
        this.screen.setFade(TT.colour, TT.alpha), this.screen.setLetterbox(!0 === wT.letterbox, TT.alpha < 1), this.setHudHidden(!0 === wT.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(TT) {
        this.hidesHud !== TT && (this.hidesHud = TT, dT.b.set({
          isUiHiddenByCamera: TT
        }))
      }
    }
    let mx = null,
      Wx = null;

    function Bx() {
      return null === mx && (mx = document.createElement("div"), mx.className = "WasmCameraLayer", mx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(mx)), mx
    }

    function Fx() {
      return Wx ??= new hx(new Vx.f(Bx)), Wx
    }

    function Rx() {
      var TT;
      null === (TT = Wx) || void 0 === TT || TT.clear(), Sx(null)
    }

    function Sx(TT) {
      dT.b.get("scriptedCameraFacing") !== TT && dT.b.set({
        scriptedCameraFacing: TT
      })
    }
    var Ax = NT(12192),
      Dx = NT(12105),
      Mx = NT(41909),
      ux = NT(42223),
      fx = NT(5825);
    const kx = Object.entries(FT._b).reduce(((TT, wT) => {
      let [NT, dT] = wT;
      return TT[dT] = NT, TT
    }), []);

    function Xx(TT, wT) {
      var NT;
      return 0 !== ((null !== (NT = TT.itemFlags[wT]) && void 0 !== NT ? NT : 0) & FT.qc.Stackable)
    }
    const Ux = /^(0|[1-9][0-9]*)$/,
      lx = {
        displayName: (TT, wT) => (0, Vr.displayNameOf)(wT),
        description: (TT, wT) => (0, Vr.descriptionOf)(wT),
        type: (TT, wT) => (0, Vr.itemTypeOf)(wT),
        clipSize: (TT, wT) => (0, Vr.clipSizeOf)(wT),
        armourReduction: (TT, wT) => (0, Vr.armourReductionOf)(wT),
        scopeType: (TT, wT) => (0, Vr.scopeTypeOf)(wT),
        stackable: Xx,
        harvestType: (TT, wT) => kx[TT.blockHarvestTypes[wT]],
        harvestLevel: (TT, wT) => {
          const NT = TT.blockHarvestLevels[wT];
          return NT === FT.wc ? void 0 : NT
        },
        harvests: (TT, wT) => {
          var NT;
          const dT = null !== (NT = TT.itemHarvests[wT]) && void 0 !== NT ? NT : 0;
          return 0 !== dT ? kx[dT] : void 0 === (0, Vr.harvestsNullLevelOf)(wT) ? void 0 : null
        },
        level: (TT, wT) => {
          var NT, dT;
          const yT = null !== (NT = TT.itemLevels[wT]) && void 0 !== NT ? NT : FT.wc;
          return yT !== FT.wc ? yT : null !== (dT = (0, Vr.harvestsNullLevelOf)(wT)) && void 0 !== dT ? dT : void 0
        }
      };

    function bx(TT, wT, NT) {
      return ex(new Uint8Array(Math.floor(TT.length / wT)), TT, wT, NT)
    }

    function gx(TT, wT, NT) {
      return ex(new Uint16Array(Math.floor(TT.length / wT)), TT, wT, NT)
    }

    function ex(TT, wT, NT, dT) {
      const yT = new DataView(wT.buffer, wT.byteOffset, wT.byteLength);
      for (let rT = 0; rT < TT.length; rT++) TT[rT] = dT(yT, rT * NT);
      return TT
    }
    class Lx {
      constructor(TT, wT) {
        this.options = wT, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = TT => {
          const wT = this.idOf(TT);
          if (void 0 === wT) throw new Error(`No item is named ${TT}, an item's root`);
          return wT
        };
        const NT = wT => {
            const NT = wT();
            return new Uint8Array(TT.memory().buffer, TT.scratch(), NT).slice()
          },
          dT = (new TextDecoder).decode(NT((() => TT.queries.itemNames()))).split("\n"),
          yT = NT((() => TT.queries.blockProps())),
          rT = NT((() => TT.queries.itemProps()));
        this.props = {
          blockFlags: bx(yT, FT.z.BYTES, FT.z.flags),
          blockHarvestTypes: bx(yT, FT.z.BYTES, FT.z.harvestType),
          blockHarvestLevels: bx(yT, FT.z.BYTES, FT.z.harvestLevel),
          blockAttachedTops: gx(yT, FT.z.BYTES, FT.z.attachedTop),
          itemFlags: bx(rT, FT.sc.BYTES, FT.sc.flags),
          itemHarvests: bx(rT, FT.sc.BYTES, FT.sc.harvests),
          itemLevels: bx(rT, FT.sc.BYTES, FT.sc.level)
        }, (0, fx.k)(Object.freeze(dT)), (0, ux.f)()
      }
      idOf(TT) {
        if ("number" === typeof TT) return void 0 === (0, fx.f)(TT) ? void 0 : TT;
        const wT = (0, fx.d)(TT);
        return void 0 === wT && Ux.test(TT) ? void 0 === (0, fx.f)(+TT) ? void 0 : +TT : wT
      }
      getMetaInfo(TT) {
        if (!TT || TT === Ax.b) return Ax.f;
        const wT = this.idOf(TT);
        if (void 0 === wT) throw new Error(`Item ${TT} not found in registry`);
        return this.metaOf(wT)
      }
      blockRootId(TT) {
        return 0 !== TT && void 0 !== (0, fx.f)(TT) ? this.metaOf(TT).rootId : TT
      }
      metaOf(TT) {
        return this.metas[TT] ??= (0, Dx.n)((0, fx.f)(TT), TT, this.rootIdOf, (0, Vr.rootMetaDescOf)(TT))
      }
      getItemId(TT) {
        if (!TT || TT === Ax.b) return 0;
        const wT = this.idOf(TT);
        if (void 0 === wT) throw new Error(`Invalid block name. You sent ${TT}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return wT
      }
      getItemName(TT) {
        if (!TT || TT === Ax.b) return Ax.b;
        const wT = this.idOf(TT);
        if (void 0 === wT) throw new Error(`Item ${TT} not found in registry`);
        return (0, fx.f)(wT)
      }
      blockNameToBlockId(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (TT === Ax.b) return 0;
        let NT = this.idOf(TT);
        if (void 0 === NT || !this.isBlockId(NT)) {
          const wT = TT.indexOf("|"),
            dT = wT > 0 ? (0, fx.d)(TT.slice(0, wT)) : void 0;
          NT = void 0 !== dT && this.isBlockId(dT) && (0, Vr.rootMetaDescOf)(dT) === TT ? dT : void 0
        }
        if (void 0 !== NT) return NT;
        if (!wT) throw new Error(`Invalid block name. You sent ${TT}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(TT) {
        return TT > 0 && TT < this.props.blockFlags.length
      }
      nameOfId(TT) {
        return 0 !== TT && (0, fx.f)(TT) || Ax.b
      }
      itemType(TT) {
        const wT = TT ? this.idOf(TT) : void 0;
        if (!wT) return null;
        let NT = this.types.get(wT);
        return void 0 === NT && (NT = Object.freeze({
          id: wT,
          name: (0, fx.f)(wT),
          meta: this.getMetaInfo(wT),
          stackable: Xx(this.props, wT),
          type: (0, Vr.itemTypeNameOf)(wT),
          clipSize: (0, Vr.clipSizeOf)(wT),
          scopeType: (0, Vr.scopeTypeOf)(wT),
          showsAimingUi: (0, Vr.showsAimingUi)(wT)
        }), this.types.set(wT, NT)), NT
      }
      getItemStat(TT, wT) {
        if (Mx.d.has(wT)) {
          const NT = "minChargeStateToUse" === wT ? this.getMetaInfo(TT).rootName : this.getItemName(TT),
            dT = this.options.get((0, Mx.f)(NT, wT));
          if (null !== dT && void 0 !== dT) return dT
        }
        return this.defaultStat(TT, wT, this.statOf(wT))
      }
      getDisplayName(TT) {
        return this.getItemStat(TT, "displayName")
      }
      getDefaultItemStat(TT, wT) {
        return this.defaultStat(TT, wT, this.statOf(wT))
      }
      statOf(TT) {
        const wT = lx[TT];
        return void 0 === wT && function(TT, wT) {
          throw new Error(`ClientApi.${TT} is not available yet in the wasm client (${wT})`)
        }(`getItemStat("${TT}")`, `a table of the stat: the wasm client answers ${Object.keys(lx).join(", ")}`), wT
      }
      defaultStat(TT, wT, NT) {
        const dT = this.idOf(TT),
          yT = void 0 === dT ? void 0 : NT(this.props, dT);
        return null !== yT && void 0 !== yT || "displayName" !== wT ? yT : this.getItemName(TT)
      }
      getClientOption(TT) {
        return this.options.get(TT)
      }
      getGunStats(TT) {
        return this.getClientOption(`${TT}GunStats`)
      }
      watchClientOption(TT, wT) {
        return this.options.subscribe(TT, wT)
      }
      isSolidBlockId(TT) {
        var wT;
        return 0 !== ((null !== (wT = this.props.blockFlags[TT]) && void 0 !== wT ? wT : 0) & FT.v.Solid)
      }
      isStackableId(TT) {
        return Xx(this.props, TT)
      }
      isFluidBlockId(TT) {
        var wT;
        return 0 !== ((null !== (wT = this.props.blockFlags[TT]) && void 0 !== wT ? wT : 0) & FT.v.Fluid)
      }
      canPlaceOverBlockId(TT) {
        var wT;
        return 0 !== ((null !== (wT = this.props.blockFlags[TT]) && void 0 !== wT ? wT : 0) & FT.v.PlaceOver)
      }
      attachedTopOf(TT) {
        var wT;
        return null !== (wT = this.props.blockAttachedTops[TT]) && void 0 !== wT ? wT : 0
      }
      isDroplessBlockId(TT) {
        return (0, Vr.dropsNothing)(TT)
      }
    }

    function Ex(TT, wT) {
      const NT = new Map;
      return (dT, yT) => {
        const rT = wT.idOf(dT),
          xT = void 0 === rT ? null : (dT => {
            let yT = NT.get(dT);
            if (void 0 === yT) {
              const rT = TT.queries.salvageRecipe(dT),
                xT = new DataView(TT.memory().buffer, TT.scratch(), rT),
                YT = [];
              for (let TT = 0; TT + FT.Zd.BYTES <= rT; TT += FT.Zd.BYTES) YT.push(Object.freeze({
                item: wT.nameOfId(FT.Zd.item(xT, TT)),
                amt: FT.Zd.amount(xT, TT)
              }));
              yT = 0 === YT.length ? null : Object.freeze(YT), NT.set(dT, yT)
            }
            return yT
          })(rT);
        if (null === xT || void 0 === yT) return xT;
        const YT = yT <= 0 ? 1 : yT;
        return xT.map((TT => {
          let {
            item: wT,
            amt: NT
          } = TT;
          return {
            item: wT,
            amt: NT * YT
          }
        }))
      }
    }
    var ix = NT(39858),
      cx = NT(37336),
      Kx = NT(37548),
      jx = NT(11707),
      Px = NT(40239),
      qx = NT(40894),
      zx = NT(52994);
    const sx = -1,
      ax = new Uint8Array(0),
      px = new TextEncoder;

    function nx(TT) {
      if (null === TT) return null;
      const wT = px.encode(TT);
      return wT.byteLength < WT.Pc ? wT : wT.subarray(0, WT.Pc - 1)
    }
    class vx {
      constructor(TT) {
        this.deps = TT, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sx, this.keyframesSettled = !1, this.reloadFrom = sx
      }
      reloadKeyframes() {
        var TT, wT;
        this.keyframesVersion = sx, this.reloadFrom = null !== (TT = null === (wT = this.view()) || void 0 === wT ? void 0 : wT.version) && void 0 !== TT ? TT : sx
      }
      setPlayback(TT) {
        const wT = 1 === this.deps.core.jwT(TT);
        return wT && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sx, this.reloadFrom = sx), wT
      }
      async open(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dT = await this.deps.replay.open(TT, wT, NT);
        return "opening" === dT && (this.reloadKeyframes(), this.deps.recorder.prefetch()), dT
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(TT)), wT)
      }
      setSpeed(TT) {
        this.deps.replay.setSpeed(TT)
      }
      setCameraMode(TT) {
        this.deps.replay.setCameraMode(zx.e.indexOf(TT))
      }
      view() {
        var TT;
        const wT = FT.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === wT) return this.lastView = null, null;
        const NT = new DataView(this.deps.buffer(), wT, FT.Qd.BYTES),
          dT = FT.Qd.version(NT, 0),
          yT = this.lastView;
        if (null !== yT && yT.version === dT) return yT;
        const rT = FT.Qd.markIn(NT, 0),
          xT = {
            version: dT,
            state: FT.Qd.state(NT, 0),
            cameraMode: null !== (TT = zx.e[FT.Qd.cameraMode(NT, 0)]) && void 0 !== TT ? TT : "recording",
            wm: FT.Qd.wm(NT, 0),
            totalTicks: FT.Qd.totalTicks(NT, 0),
            speed: FT.Qd.speed(NT, 0),
            mark: rT === FT.Od ? null : {
              inTick: rT,
              outTick: FT.Qd.markOut(NT, 0)
            },
            editVersion: FT.Qd.editVersion(NT, 0)
          };
        return this.lastView = xT, xT
      }
      keyframes() {
        const TT = this.view();
        if (null === TT) return [];
        TT.version !== this.reloadFrom && (this.reloadFrom = sx);
        const wT = this.reloadFrom === sx && TT.state !== WT.xd.Cropping && TT.state !== WT.xd.None,
          NT = wT ? TT.editVersion : TT.version;
        if (NT === this.keyframesVersion && wT === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: dT
        } = this.deps, yT = dT.AwT(), rT = dT.rW(), xT = [];
        if (0 !== rT && yT > 0) {
          const TT = new DataView(this.deps.buffer(), rT, yT * WT.Fc);
          for (let wT = 0; wT < yT; wT++) {
            const NT = wT * WT.Fc,
              dT = wT => TT.getFloat64(NT + wT, !0);
            xT.push({
              wm: TT.getUint32(NT + WT.Oc, !0),
              position: [dT(WT.Nc), dT(WT.Nc + 8), dT(WT.Nc + 16)],
              direction: [dT(WT.Hc), dT(WT.Hc + 8), dT(WT.Hc + 16)],
              easing: [dT(WT.Jc), dT(WT.Jc + 8), dT(WT.Jc + 16), dT(WT.Jc + 24)]
            })
          }
        }
        return this.keyframesVersion = NT, this.keyframesSettled = wT, this.lastKeyframes = xT, xT
      }
      addKeyframe() {
        const TT = this.deps.apiView(),
          wT = [FT.r.eye(TT, 0, 0), FT.r.eye(TT, 0, 1), FT.r.eye(TT, 0, 2)];
        return this.deps.replay.addKeyframe(wT, function(TT, wT) {
          const NT = Math.cos(wT);
          return [NT * Math.sin(TT), -Math.sin(wT), NT * Math.cos(TT)]
        }(FT.r.heading(TT, 0), FT.r.pitch(TT, 0)))
      }
      setKeyframe(TT) {
        return this.deps.replay.setKeyframe(TT.wm, Float64Array.from([...TT.position, ...TT.direction, ...TT.easing]))
      }
      moveKeyframe(TT, wT) {
        return this.deps.replay.moveKeyframe(TT, wT)
      }
      deleteKeyframes(TT, wT) {
        return this.deps.replay.deleteKeyframes(TT, wT)
      }
      setMark(TT) {
        var wT, NT;
        return this.deps.replay.setMark(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.inTick) && void 0 !== wT ? wT : -1, null !== (NT = null === TT || void 0 === TT ? void 0 : TT.outTick) && void 0 !== NT ? NT : -1)
      }
      crop(TT, wT) {
        const NT = this.deps.replay.crop(TT, wT);
        return NT && this.reloadKeyframes(), NT
      }
      save(TT) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(TT)
      }
      recorderControl(TT) {
        this.deps.recorder.control(TT)
      }
      recorderPrefs(TT, wT) {
        this.deps.recorder.prefs(TT, wT)
      }
      recorderOption(TT, wT) {
        const NT = this.deps.cmd();
        return null !== NT && (0, FT.zf)(NT, 0, TT, null === wT ? ax : px.encode(wT))
      }
      recordFlyingText(TT, wT, NT, dT) {
        const yT = this.deps.cmd(),
          rT = Math.max(0, Math.min(4294967295, Math.round(dT)));
        return null !== yT && (0, FT.wf)(yT, 0, wT, NT, rT, px.encode(TT))
      }
      recordPlayerKilled(TT, wT, NT, dT) {
        const yT = this.deps.cmd();
        return null !== yT && (0, FT.Df)(yT, 0, TT, wT, Math.max(0, NT), px.encode(dT))
      }
      recordKillfeed(TT, wT, NT) {
        var dT, yT;
        const rT = this.deps.cmd(),
          xT = function(TT) {
            const wT = TT.reduce(((TT, wT) => {
                var NT;
                return TT + wr.yb + (null !== (NT = null === wT || void 0 === wT ? void 0 : wT.byteLength) && void 0 !== NT ? NT : 0)
              }), 0),
              NT = new Uint8Array(wT),
              dT = new DataView(NT.buffer);
            let yT = 0;
            for (const xT of TT) {
              var rT;
              dT.setUint16(yT, null !== (rT = null === xT || void 0 === xT ? void 0 : xT.byteLength) && void 0 !== rT ? rT : WT.Pc, !0), yT += wr.yb, null !== xT && (NT.set(xT, yT), yT += xT.byteLength)
            }
            return NT
          }([nx(TT.name), nx(TT.colour), nx(wT.name), nx(wT.colour), nx(NT)]);
        return null !== rT && (0, FT.yf)(rT, 0, null !== (dT = TT.id) && void 0 !== dT ? dT : FT.Tc, null !== (yT = wT.id) && void 0 !== yT ? yT : FT.Tc, xT)
      }
      recorderSession(TT, wT) {
        this.deps.recorder.session({
          session: wT,
          lobbyType: TT.lobbyType,
          game: TT.gameNameWithVariation,
          lobby: TT.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.BwT()
      }
      filePartDone(TT, wT) {
        this.deps.recorder.filePartDone(TT, wT)
      }
      fileDone(TT) {
        this.deps.recorder.fileDone(TT)
      }
    }
    const Jx = -2147483648;
    class Ox {
      constructor(TT) {
        var wT;
        this.deps = TT, this.state = or.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (wT = TT.now) && void 0 !== wT ? wT : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var TT, wT, NT;
        return null === (TT = null === (wT = (NT = this.deps).live) || void 0 === wT ? void 0 : wT.call(NT)) || void 0 === TT || TT
      }
      activated(TT) {
        var wT, NT;
        this.live && (this.viewerShown(!0 === (null === (wT = (NT = this.deps).viewerOpen) || void 0 === wT ? void 0 : wT.call(NT))), this.deps.client.recorderSession(TT, (0, zx.i)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var TT, wT;
        this.live && (this.state.recording || !0 !== (null === (TT = (wT = this.deps).viewerOpen) || void 0 === TT ? void 0 : TT.call(wT))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(WT.cd.ToggleRecording)) : this.deps.notify(jx.e.appCantSave) : this.deps.notify(jx.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(WT.cd.SaveClip) : this.deps.notify(jx.e.appCantSave) : this.deps.notify(jx.e.clippingNotOn)
      }
      viewerShown(TT) {
        this.live && this.deps.client.recorderControl(TT ? WT.cd.ViewerOpened : WT.cd.ViewerClosed)
      }
      setPrefs(TT, wT) {
        if (this.live) {
          const NT = TT && this.deps.canDownload();
          NT && this.releaseOptions(), this.deps.client.recorderPrefs(NT, wT)
        }
      }
      setAllOptions(TT) {
        var wT;
        this.live && (null === (wT = this.heldOptions) || void 0 === wT || wT.clear(), TT.forEach(((TT, wT) => {
          this.sendOption(wT, TT)
        })))
      }
      setOption(TT, wT) {
        this.live && (this.heldOptions ? this.heldOptions.set(TT, wT) : this.sendOption(TT, wT))
      }
      releaseOptions() {
        const TT = this.heldOptions;
        if (TT) {
          this.heldOptions = null;
          for (const [wT, NT] of TT) this.sendOption(wT, NT)
        }
      }
      sendOption(TT, wT) {
        var NT;
        this.deps.client.recorderOption(TT, void 0 === wT || null === wT ? null : null !== (NT = JSON.stringify(wT)) && void 0 !== NT ? NT : null)
      }
      recordFlyingText(TT, wT, NT, dT) {
        this.live && this.deps.client.recordFlyingText(TT, wT, NT, dT)
      }
      recordPlayerKilled(TT, wT, NT, dT) {
        this.live && this.deps.client.recordPlayerKilled(TT, wT, NT, dT)
      }
      recordKillfeed(TT, wT, NT) {
        this.live && this.deps.client.recordKillfeed(TT, wT, NT)
      }
      wm() {
        let TT = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, TT = {
            ...TT,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const wT = Math.floor((this.now() - this.recordingSince) / 1e3);
          wT !== TT.seconds && (TT = {
            ...TT,
            seconds: wT
          })
        }
        this.set(TT)
      }
      onEvent(TT) {
        var wT, NT;
        const {
          notify: dT
        } = this.deps, yT = jx.e;
        switch (TT.what) {
          case WT.bd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), dT(yT.recordingStarted);
            break;
          case WT.bd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && dT(yT.recordingStopped), this.saveState(WT.od.Recording, "saving");
            break;
          case WT.bd.RecordingDiscarded:
            this.stopRecording(), dT(yT.recordingDiscarded);
            break;
          case WT.bd.RecordingTurnedOff:
            this.stopRecording(), dT(yT.recordingTurnedOff);
            break;
          case WT.bd.LimitReached:
            this.deps.canDownload() && dT(yT.limitReached);
            break;
          case WT.bd.ClipSaved:
            this.saveState(WT.od.Clip, "saving");
            break;
          case WT.bd.ClipEmpty:
            dT(yT.clipEmpty);
            break;
          case WT.bd.ClippingNotOn:
            dT(yT.clippingNotOn);
            break;
          case WT.bd.Disallowed:
            dT(yT.disallowed);
            break;
          case WT.bd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case WT.bd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case WT.bd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case WT.bd.SaveBusy:
            null === (wT = (NT = this.deps).onSaveState) || void 0 === wT || wT.call(NT, TT.kind, "busy"), dT(yT.saveBusy);
            break;
          case WT.bd.CloseViewerFirst:
            dT(yT.closeViewerFirst)
        }
      }
      fileReady(TT, wT) {
        if (!this.deps.canDownload()) return this.saveState(TT, "failed"), void this.deps.notify(jx.e.appCantSave);
        this.deps.download(wT), this.saveState(TT, "done"), this.deps.notify(TT === WT.od.Clip ? jx.e.clipSaved : jx.e.recordingSaved)
      }
      failed(TT) {
        this.saveState(TT, "failed"), this.deps.notify(TT === WT.od.Clip ? jx.e.clipFailed : jx.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(or.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(TT, wT) {
        var NT, dT;
        null === (NT = (dT = this.deps).onSaveState) || void 0 === NT || NT.call(dT, TT, wT)
      }
      set(TT) {
        TT !== this.state && (this.state = TT, this.deps.onState(TT))
      }
    }
    const Cx = new TextDecoder;

    function Zx(TT, wT, NT, dT) {
      const yT = [];
      for (let rT = 0; rT < dT; rT++) {
        if (wT + wr.yb > NT) return null;
        const dT = TT.getUint16(wT, !0);
        if (wT += wr.yb, dT !== WT.Pc) {
          if (wT + dT > NT) return null;
          yT.push(Cx.decode(new Uint8Array(TT.buffer, TT.byteOffset + wT, dT))), wT += dT
        } else yT.push(null)
      }
      return wT === NT ? yT : null
    }

    function Ix(TT, wT) {
      let NT = new DataView(new ArrayBuffer(0)),
        dT = !0;
      const yT = {
        replayFailed: (wT, NT, dT) => {
          TT.replayFailed({
            reason: wT,
            code: NT,
            version: dT
          })
        },
        replayOption: (wT, yT, rT, xT) => {
          const YT = function(TT, wT, NT, dT) {
            switch (wT) {
              case WT.sd.Cleared:
                return 0 === dT ? null : void 0;
              case WT.sd.Text:
                return Cx.decode(new Uint8Array(TT.buffer, TT.byteOffset + NT, dT));
              case WT.sd.Int:
                return dT === Int32Array.BYTES_PER_ELEMENT ? TT.getInt32(NT, !0) : void 0;
              case WT.sd.Double:
                return dT === Float64Array.BYTES_PER_ELEMENT ? TT.getFloat64(NT, !0) : void 0;
              default:
                return
            }
          }(NT, yT, rT, xT);
          void 0 !== YT ? TT.replayOption({
            key: wT,
            value: YT
          }) : dT = !1
        },
        replayUiEvent: (wT, yT, rT, xT, YT, GT) => {
          const oT = function(TT, wT, NT, dT, yT, rT, xT) {
            const YT = rT + xT;
            switch (wT) {
              case WT.wd.FlyingText: {
                const xT = Zx(TT, rT, YT, 1);
                return null !== xT && null !== xT[0] ? {
                  what: wT,
                  DT: NT,
                  AT: dT,
                  angle: yT,
                  contentJson: xT[0]
                } : null
              }
              case WT.wd.PlayerKilled: {
                const dT = Zx(TT, rT, YT, 3);
                return dT ? {
                  what: wT,
                  killstreak: NT,
                  dead: dT[0],
                  killer: dT[1],
                  withItem: dT[2]
                } : null
              }
              case WT.wd.Killfeed: {
                const NT = Zx(TT, rT, YT, 7);
                return NT ? {
                  what: wT,
                  killerId: NT[0],
                  killerName: NT[1],
                  killerColour: NT[2],
                  victimId: NT[3],
                  victimName: NT[4],
                  victimColour: NT[5],
                  withItem: NT[6]
                } : null
              }
              default:
                return null
            }
          }(NT, wT, yT, rT, xT, YT, GT);
          null !== oT ? TT.replayUiEvent(oT) : dT = !1
        },
        replayFilePart: (NT, yT, rT, xT) => {
          const YT = wT();
          rT + xT > YT.byteLength ? dT = !1 : TT.filePart(NT, yT, new Uint8Array(YT, rT, xT).slice())
        },
        replayFileReady: (wT, NT, dT, yT) => {
          TT.fileReady({
            save: wT,
            kind: NT,
            parts: dT,
            bytes: yT
          })
        },
        recorderEvent: (wT, NT, dT) => {
          TT.recorderEvent({
            what: wT,
            kind: NT,
            save: dT
          })
        },
        replayOpened: (wT, dT, yT) => {
          TT.replayOpened(Cx.decode(new Uint8Array(NT.buffer, NT.byteOffset + dT, yT)))
        }
      };
      return (TT, wT, rT, xT) => !(TT < WT.V.ReplayFailed || TT > WT.V.RecorderEvent) && (NT = wT, dT = !0, (0, FT.ie)(TT, wT, rT, xT, yT) && dT)
    }

    function tx(TT) {
      let wT = null;
      const NT = Ix(TT, (() => {
        if (null === wT) throw new Error("a recorder event read outside recorderEventReader's call");
        return wT.buffer
      }));
      return (TT, dT) => {
        wT = dT;
        try {
          ! function(TT, wT) {
            const NT = TT.slice(),
              dT = new DataView(NT.buffer);
            for (let yT = 0; yT < NT.byteLength;) {
              if (yT + WT.S > NT.byteLength) throw new Error(`the recorder module's events end mid-head at ${yT}`);
              const TT = dT.getUint32(yT, !0),
                rT = 65535 & TT,
                xT = TT >>> 16,
                YT = yT + WT.S;
              if (YT + xT > NT.byteLength || !wT(rT, dT, YT, xT)) throw new Error(`the recorder module wrote a malformed event ${rT} (${xT} bytes) at ${yT}`);
              yT = YT + (0, WT.He)(xT)
            }
          }(TT, NT)
        } finally {
          wT = null
        }
      }
    }
    class Qx {
      constructor(TT, wT) {
        this.acks = TT, this.handlers = wT, this.parts = new Map
      }
      onPart(TT, wT, NT) {
        let dT = this.parts.get(TT);
        dT || (dT = [], this.parts.set(TT, dT)), dT[wT] = NT, this.acks.filePartDone(TT, wT)
      }
      onReady(TT) {
        var wT;
        const NT = null !== (wT = this.parts.get(TT.save)) && void 0 !== wT ? wT : [];
        this.parts.delete(TT.save);
        const dT = function(TT, wT, NT) {
          if (TT.length !== wT) return null;
          let dT = 0;
          for (let xT = 0; xT < wT; xT++) {
            if (void 0 === TT[xT]) return null;
            dT += TT[xT].byteLength
          }
          if (dT !== NT) return null;
          if (1 === wT) return TT[0];
          const yT = new Uint8Array(NT);
          let rT = 0;
          for (const xT of TT) yT.set(xT, rT), rT += xT.byteLength;
          return yT
        }(NT, TT.parts, TT.bytes);
        this.acks.fileDone(TT.save), null === dT ? this.handlers.fileIncomplete(TT.save, TT.kind) : this.handlers.fileReady(TT.save, TT.kind, dT)
      }
      onDiscarded(TT) {
        this.parts.delete(TT)
      }
    }

    function Hx() {
      return NT.e(83).then((() => NT(63952)))
    }
    class TY {
      constructor(TT) {
        var wT;
        this.deps = TT, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: NT
        } = TT;
        this.recorder = new Ox({
          client: NT,
          live: () => {
            var TT;
            return !0 !== (null === (TT = this.viewer) || void 0 === TT ? void 0 : TT.inPlayback)
          },
          viewerOpen: TT.viewerOpen,
          notify: TT.notify,
          download: wT => {
            var NT;
            null === (NT = TT.download) || void 0 === NT || NT.call(TT, wT)
          },
          canDownload: null !== (wT = TT.canDownload) && void 0 !== wT ? wT : () => !0,
          onState: TT.onRecorderState,
          onSaveState: TT.onSaveState
        }), this.parts = new Qx(NT, {
          fileReady: (TT, wT, NT) => {
            var dT;
            wT === WT.od.Edited ? null === (dT = this.viewer) || void 0 === dT || dT.saveDone(NT) : this.recorder.fileReady(wT, NT)
          },
          fileIncomplete: (TT, wT) => {
            this.saveFailed(wT)
          }
        });
        const dT = {
          replayFailed: TT => {
            var wT;
            null === (wT = this.viewer) || void 0 === wT || wT.onFailed(TT)
          },
          replayOption: wT => {
            var NT;
            null === (NT = TT.onReplayOption) || void 0 === NT || NT.call(TT, wT)
          },
          replayUiEvent: wT => {
            var NT;
            null === (NT = TT.onReplayUiEvent) || void 0 === NT || NT.call(TT, wT)
          },
          filePart: (TT, wT, NT) => {
            this.parts.onPart(TT, wT, NT)
          },
          fileReady: TT => {
            this.parts.onReady(TT)
          },
          replayOpened: wT => {
            var NT;
            null === (NT = TT.onReplayOpened) || void 0 === NT || NT.call(TT, wT)
          },
          recorderEvent: TT => {
            var wT;
            switch (TT.what) {
              case WT.bd.FileDiscarded:
                this.parts.onDiscarded(TT.save);
                break;
              case WT.bd.SaveFailed:
                this.saveFailed(TT.kind);
                break;
              case WT.bd.SaveBusy:
                if (null !== (wT = this.viewer) && void 0 !== wT && wT.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(TT);
                break;
              default:
                this.recorder.onEvent(TT)
            }
          }
        };
        this.sink = function(TT, wT) {
          return {
            onReplayEvent: Ix(TT, wT)
          }
        }(dT, TT.buffer), this.recorderEvents = tx(dT)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var TT;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (TT = this.deps.loadViewer) && void 0 !== TT ? TT : Hx)().catch((TT => {
          throw this.viewerChunk = null, TT
        })), this.viewerChunk.then((TT => (this.viewer ??= new TT.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var TT, wT;
            null === (TT = (wT = this.deps).onViewerChange) || void 0 === TT || TT.call(wT)
          }
        }), this.viewer))))
      }
      activated(TT) {
        this.recorder.activated(TT)
      }
      afterFrame(TT) {
        try {
          TT > 0 && this.recorder.wm()
        } finally {
          var wT;
          null === (wT = this.viewer) || void 0 === wT || wT.afterFrame()
        }
      }
      end() {
        var TT;
        null === (TT = this.viewer) || void 0 === TT || TT.end()
      }
      saveFailed(TT) {
        var wT;
        TT === WT.od.Edited ? null === (wT = this.viewer) || void 0 === wT || wT.saveFailed(!1) : this.recorder.failed(TT)
      }
    }
    var wY = NT(41867),
      NY = NT(41879),
      dY = NT(7255),
      yY = NT(42054);
    class rY {
      constructor(TT) {
        this.deps = TT, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(TT, wT) {
        if (!this.deps.live() || 0 === TT && 0 === wT) return;
        const NT = (0, fN.q)(0, performance.now()),
          dT = this.deps.dragScale();
        (0, yY.l)((() => {
          (0, fN.u)(WT.sb.MouseDown, 0, 0, 0, NT), (0, fN.u)(WT.sb.MouseMove, 0, TT * dT, wT * dT, 0), (0, fN.u)(WT.sb.MouseUp, 0, 0, 0, NT)
        }))
      }
      move(TT) {
        var wT, NT;
        this.analogue[0] = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.x) && void 0 !== wT ? wT : 0, this.analogue[1] = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.y) && void 0 !== NT ? NT : 0, this.send()
      }
      holdVertical(TT, wT) {
        const NT = "freeCamUp" === TT ? FT.Ub.Up : FT.Ub.Down;
        this.keys = wT ? this.keys | NT : this.keys & ~NT, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const TT = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== TT && !(0, FT.De)(TT, 0, this.analogue, this.keys)
      }
    }
    var xY = NT(6097),
      YY = NT(1125),
      GY = NT(926),
      oY = NT(120),
      VY = NT(11745),
      hY = NT(37271),
      mY = NT(11598),
      WY = NT(5456);

    function BY() {
      const TT = dT.b.get("clientEscMenuOptions"),
        wT = (0, YY.v)(TT);
      return {
        mouse: (0, oY.isMobile)() ? wT : TT.mouseSensitivity,
        touch: wT,
        fovPercent: (0, YY.m)(TT)
      }
    }

    function FY() {
      const TT = (0, VY.d)(),
        wT = BY().mouse;
      return wT > 0 ? TT / wT : 1
    }

    function RY(TT) {
      const wT = () => {
        TT.setSoundPrefs(dT.b.get("soundVolume"), dT.b.get("soundOnFromAd"))
      };
      let NT = null;
      const yT = () => {
        const {
          showFog: wT,
          enableLighting: yT,
          fogChunkDistance: rT,
          chunkFadeIn: xT
        } = dT.b.get("clientEscMenuOptions"), YT = {
          showFog: wT,
          lighting: yT,
          fogChunks: rT,
          chunkFade: xT,
          cellLight: (0, xY.n)("cellLight") ? (0, xY.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        NT && (0, WT.te)(NT) === (0, WT.te)(YT) && NT.fogChunks === rT || (NT = YT, TT.setEnvPrefs(NT))
      };
      let xT = null;
      const GT = () => {
        const wT = function() {
          const TT = dT.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: dT.b.get("areNametagsHidden"),
            crouchToggle: TT.crouchIsToggle,
            bhopDisabled: TT.disableBunnyHopping,
            disableBobbing: TT.disableBobbing,
            ezTowering: TT.ezTowering ? (0, GY.d)() : null,
            ezBridging: TT.ezBridging,
            showChunkBorders: TT.showChunkBorders,
            touchWalk: !(0, mY.e)(),
            edgeGuard: TT.touchEdgeGuard,
            nametagCutDistance: (0, hY.i)(),
            plainOthers: (0, WY.n)()
          }
        }();
        (0, rT.sd)(xT, wT) || (xT = wT, TT.setUiPrefs(wT))
      };
      let oT = null;
      const VT = () => {
        const wT = BY();
        (0, rT.sd)(oT, wT) || (oT = wT, TT.setLookPrefs(wT))
      };
      wT(), yT(), GT(), VT();
      const hT = [(0, YT.i)("appManagerUpdated|soundVolume", wT), (0, YT.i)("appManagerUpdated|soundOnFromAd", wT), (0, YT.i)("appManagerUpdated|clientEscMenuOptions", (() => {
        yT(), GT(), VT()
      })), (0, YT.i)(mY.b, GT), (0, YT.i)("appManagerUpdated|enabledDebugFeatures", yT), (0, YT.i)("appManagerUpdated|areNametagsHidden", GT), (0, YT.i)("appManagerUpdated|showDistantNametags", GT), (0, YY.y)(VT)];
      return () => {
        for (const TT of hT) TT()
      }
    }
    var SY = NT(42031),
      AY = NT(42038);
    var DY = (0, AY.e)("lend"),
      MY = (0, AY.e)("starting"),
      uY = (0, AY.e)("generation"),
      fY = (0, AY.e)("end");
    class kY {
      constructor(TT) {
        this.deps = TT, Object.defineProperty(this, fY, {
          value: XY
        }), Object.defineProperty(this, DY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, uY, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, SY.c)(this, DY)[DY] || (0, SY.c)(this, MY)[MY]
      }
      async start(TT) {
        if (this.active) return "busy";
        const wT = (0, SY.c)(this, uY)[uY];
        (0, SY.c)(this, MY)[MY] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, SY.c)(this, MY)[MY] = !1
        }
        if (wT !== (0, SY.c)(this, uY)[uY]) return "refused";
        const NT = this.deps.beginSave();
        if (!NT) return "refused";
        const dT = Number(BigInt.asUintN(32, TT)),
          yT = Number(BigInt.asUintN(32, TT >> 32n));
        let rT = "refused";
        return this.deps.recorderCall(((TT, wT) => {
          const xT = NT.editState,
            YT = TT.stage(xT.length);
          0 !== YT ? (new Uint8Array(wT.buffer, YT, xT.length).set(xT), TT.LNT(NT.headLen, dT, yT) && (rT = "sealing")) : rT = "tooLarge"
        }), !0), "sealing" !== rT ? (NT.end(), rT) : ((0, SY.c)(this, DY)[DY] = NT, "sealing")
      }
      beforeRecorderStep() {
        const TT = (0, SY.c)(this, DY)[DY];
        if (!TT) return null;
        let wT = -1,
          NT = 0;
        if (!this.deps.recorderCall((TT => {
            wT = TT.ENT(), wT > 0 && (NT = TT.iNT())
          }))) return (0, SY.c)(this, fY)[fY](TT, "stopped");
        if (wT < 0) return (0, SY.c)(this, fY)[fY](TT, "read");
        if (0 === wT) return null;
        const dT = TT.head(NT, wT);
        let yT = !1;
        if (dT && this.deps.recorderCall(((TT, NT) => {
            const rT = TT.stage(wT);
            0 !== rT && (new Uint8Array(NT.buffer, rT, wT).set(dT), yT = !0)
          }), !0), yT) return null;
        const rT = TT.givenUp();
        this.deps.recorderCall((TT => {
          TT.cNT()
        }));
        const xT = (0, SY.c)(this, fY)[fY](TT, rT ? "givenUp" : "stopped");
        return rT && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), xT
      }
      stop() {
        (0, SY.c)(this, uY)[uY]++;
        const TT = (0, SY.c)(this, DY)[DY];
        TT && (this.deps.recorderCall((TT => {
          TT.cNT()
        })), (0, SY.c)(this, fY)[fY](TT, "stopped"))
      }
    }

    function XY(TT, wT) {
      return (0, SY.c)(this, DY)[DY] = null, TT.end(), wT
    }

    function UY(TT, wT) {
      const NT = new Uint8Array(4),
        dT = new DataView(NT.buffer);
      return dT.setUint8(0, TT ? 1 : 0), dT.setUint16(2, Math.max(0, Math.min(65535, Math.round(wT))), !0), NT
    }

    function lY(TT, wT) {
      return TT > function(TT) {
        return 16777216 + 314572.8 * Math.max(0, TT)
      }(wT) + 33554432
    }
    let bY = null;

    function gY(TT) {
      return bY ??= async function(TT) {
        const wT = TT.loadInFlight();
        wT && await wT.catch((() => {}));
        if (TT.trapped()) return "trapped";
        if (TT.busy() || !lY(TT.memoryBytes(), TT.clipSeconds())) return "gh";
        TT.unload();
        let NT = !1;
        try {
          NT = await TT.load()
        } catch {
          NT = !1
        }
        if (!NT) return TT.trapped() ? "trapped" : TT.kW() ? "kW" : "failed";
        return "recycled"
      }(TT).finally((() => {
        bY = null
      })), bY
    }
    const eY = "Replay recording couldn't load, so try again.",
      LY = "Replay recording stopped working, so reload the page to record replays again.",
      EY = new Set([WT.cd.ToggleRecording, WT.cd.SaveClip]);
    var iY = (0, AY.e)("bindings"),
      cY = (0, AY.e)("module"),
      KY = (0, AY.e)("memory"),
      jY = (0, AY.e)("trapped"),
      PY = (0, AY.e)("kW"),
      qY = (0, AY.e)("recycleDue"),
      zY = (0, AY.e)("loading"),
      sY = (0, AY.e)("generation"),
      aY = (0, AY.e)("viewDrawn"),
      pY = (0, AY.e)("clip"),
      nY = (0, AY.e)("session"),
      vY = (0, AY.e)("control"),
      JY = (0, AY.e)("deferred"),
      OY = (0, AY.e)("coreU8"),
      CY = (0, AY.e)("coreU32"),
      ZY = (0, AY.e)("moduleU8"),
      IY = (0, AY.e)("edited"),
      tY = (0, AY.e)("sendSession"),
      QY = (0, AY.e)("checkNotInEvents"),
      HY = (0, AY.e)("clipping"),
      TG = (0, AY.e)("busy"),
      wG = (0, AY.e)("use"),
      NG = (0, AY.e)("ensureLoaded"),
      dG = (0, AY.e)("loadOnce"),
      yG = (0, AY.e)("recycleAfterStep"),
      rG = (0, AY.e)("settleRecycle"),
      xG = (0, AY.e)("load"),
      YG = (0, AY.e)("attach"),
      GG = (0, AY.e)("resendHeld"),
      oG = (0, AY.e)("recycle"),
      VG = (0, AY.e)("send"),
      hG = (0, AY.e)("unload"),
      mG = (0, AY.e)("dropModule"),
      WG = (0, AY.e)("coreBytes"),
      BG = (0, AY.e)("coreWords"),
      FG = (0, AY.e)("moduleBytes"),
      RG = (0, AY.e)("loadFailed"),
      SG = (0, AY.e)("call"),
      AG = (0, AY.e)("guard"),
      DG = (0, AY.e)("trapOn");
    class MG {
      constructor(TT) {
        this.deps = TT, Object.defineProperty(this, DG, {
          value: vG
        }), Object.defineProperty(this, AG, {
          value: nG
        }), Object.defineProperty(this, SG, {
          value: pG
        }), Object.defineProperty(this, RG, {
          value: aG
        }), Object.defineProperty(this, FG, {
          value: sG
        }), Object.defineProperty(this, BG, {
          value: zG
        }), Object.defineProperty(this, WG, {
          value: qG
        }), Object.defineProperty(this, mG, {
          value: PG
        }), Object.defineProperty(this, hG, {
          value: jG
        }), Object.defineProperty(this, VG, {
          value: KG
        }), Object.defineProperty(this, oG, {
          value: cG
        }), Object.defineProperty(this, GG, {
          value: iG
        }), Object.defineProperty(this, YG, {
          value: EG
        }), Object.defineProperty(this, xG, {
          value: LG
        }), Object.defineProperty(this, rG, {
          value: eG
        }), Object.defineProperty(this, yG, {
          value: gG
        }), Object.defineProperty(this, dG, {
          value: bG
        }), Object.defineProperty(this, NG, {
          value: lG
        }), Object.defineProperty(this, wG, {
          value: UG
        }), Object.defineProperty(this, TG, {
          value: XG
        }), Object.defineProperty(this, HY, {
          value: kG
        }), Object.defineProperty(this, QY, {
          value: fG
        }), Object.defineProperty(this, tY, {
          value: uG
        }), Object.defineProperty(this, iY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, PY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, qY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sY, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, aY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, pY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IY, {
          writable: !0,
          value: void 0
        }), (0, SY.c)(this, IY)[IY] = new kY({
          ensureLoaded: () => (0, SY.c)(this, NG)[NG](),
          recorderCall: (TT, wT) => {
            wT && (0, SY.c)(this, QY)[QY]("an edited save's stage");
            const NT = (0, SY.c)(this, SG)[SG](((wT, NT) => (TT(wT, NT), !0)));
            return null !== NT && void 0 !== NT && NT
          },
          beginSave: TT.beginSave,
          givenUp: TT.givenUp
        })
      }
      get active() {
        return null !== (0, SY.c)(this, cY)[cY]
      }
      get trapped() {
        return (0, SY.c)(this, jY)[jY]
      }
      get loading() {
        return null !== (0, SY.c)(this, zY)[zY]
      }
      prefetch() {
        (0, SY.c)(this, PY)[PY] || (0, SY.c)(this, jY)[jY] || (0, SY.c)(this, cY)[cY] || (0, SY.c)(this, zY)[zY] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, SY.c)(this, aY)[aY] = !0, (0, SY.c)(this, HY)[HY]() && (0, SY.c)(this, wG)[wG]()
      }
      prefs(TT, wT) {
        (0, SY.c)(this, pY)[pY] = {
          on: TT,
          seconds: wT
        }, (0, SY.c)(this, VG)[VG](WT.$c.Prefs, UY(TT, wT)), TT && (0, SY.c)(this, aY)[aY] && (0, SY.c)(this, wG)[wG]()
      }
      control(TT) {
        const wT = function(TT) {
          return new Uint8Array([TT, 0, 0, 0])
        }(TT);
        if (EY.has(TT)) {
          if (!(0, SY.c)(this, jY)[jY]) return (0, SY.c)(this, cY)[cY] ? void(0, SY.c)(this, VG)[VG](WT.$c.Control, wT) : ((0, SY.c)(this, vY)[vY] = wT, void(0, SY.c)(this, wG)[wG]());
          this.deps.failed(LY)
        } else(0, SY.c)(this, PY)[PY] || this.deps.coreCommand(WT.$c.Control, wT)
      }
      session(TT) {
        (0, SY.c)(this, nY)[nY] = TT, (0, SY.c)(this, tY)[tY](TT)
      }
      filePartDone(TT, wT) {
        (0, SY.c)(this, VG)[VG](WT.$c.FilePartDone, function(TT, wT) {
          const NT = new Uint8Array(8),
            dT = new DataView(NT.buffer);
          return dT.setUint32(0, TT, !0), dT.setUint32(4, wT, !0), NT
        }(TT, wT))
      }
      fileDone(TT) {
        return (0, SY.c)(this, VG)[VG](WT.$c.FileDone, function(TT) {
          const wT = new Uint8Array(4);
          return new DataView(wT.buffer).setUint32(0, TT, !0), wT
        }(TT)), (0, SY.c)(this, yG)[yG]()
      }
      saveEdited(TT) {
        return (0, SY.c)(this, QY)[QY]("saveEdited"), (0, SY.c)(this, IY)[IY].start(TT)
      }
      afterFrame() {
        if (!(0, SY.c)(this, cY)[cY]) return;
        "read" === (0, SY.c)(this, IY)[IY].beforeRecorderStep() && (0, SY.c)(this, yG)[yG]();
        const TT = (0, SY.c)(this, qY)[qY];
        (0, SY.c)(this, qY)[qY] = null;
        const wT = (0, SY.c)(this, cY)[cY],
          NT = (0, SY.c)(this, KY)[KY];
        if (!wT || !NT) return void(null === TT || void 0 === TT || TT.resolve((0, SY.c)(this, jY)[jY] ? "trapped" : "gh"));
        const {
          core: dT
        } = this.deps, yT = dT.mwT(2);
        let rT, xT, YT, GT, oT = 0,
          VT = 0;
        if (0 !== yT) {
          var hT, mT;
          const TT = (0, SY.c)(this, BG)[BG]();
          oT = null !== (hT = TT[yT >>> 2]) && void 0 !== hT ? hT : 0, VT = null !== (mT = TT[1 + (yT >>> 2)]) && void 0 !== mT ? mT : 0
        }
        try {
          if (VT > 0) {
            const TT = wT.feed(VT);
            0 !== TT && (0, SY.c)(this, FG)[FG](NT).set((0, SY.c)(this, WG)[WG]().subarray(oT, oT + VT), TT)
          }
          rT = wT.step(), xT = wT.PNT(), YT = wT.qNT(), GT = wT.zNT()
        } catch (WT) {
          if (!(0, SY.c)(this, DG)[DG](WT)) throw null === TT || void 0 === TT || TT.resolve("gh"), WT;
          return void(null === TT || void 0 === TT || TT.resolve("trapped"))
        }
        if (rT > 0) {
          const TT = dT.VwT(2, rT);
          0 !== TT && (0, SY.c)(this, WG)[WG]().set((0, SY.c)(this, FG)[FG](NT).subarray(xT, xT + rT), TT)
        }
        if (YT > 0) {
          (0, SY.c)(this, JY)[JY] = [];
          try {
            this.deps.events(new Uint8Array(NT.buffer, GT, YT), NT)
          } catch (WT) {
            throw null === TT || void 0 === TT || TT.resolve("gh"), WT
          } finally {
            const TT = (0, SY.c)(this, JY)[JY];
            (0, SY.c)(this, JY)[JY] = null;
            for (const [wT, NT] of TT)(0, SY.c)(this, VG)[VG](wT, NT)
          }
        }
        if (!(0, SY.c)(this, HY)[HY]() && !(0, SY.c)(this, TG)[TG]()) return (0, SY.c)(this, hG)[hG](), void(null === TT || void 0 === TT || TT.resolve("gh"));
        null === TT || void 0 === TT || TT.resolve((0, SY.c)(this, oG)[oG]())
      }
      dispose() {
        (0, SY.c)(this, PY)[PY] = !0, (0, SY.c)(this, hG)[hG]()
      }
    }

    function uG(TT) {
      (0, SY.c)(this, VG)[VG](WT.$c.Session, function(TT) {
        const wT = new TextEncoder,
          NT = wT.encode(TT.game).subarray(0, 65535),
          dT = wT.encode(TT.lobby).subarray(0, 65535),
          yT = new Uint8Array(22 + NT.length + 2 + dT.length),
          rT = new DataView(yT.buffer);
        rT.setFloat64(0, TT.unixMs, !0), rT.setBigUint64(8, BigInt.asUintN(64, TT.session), !0), rT.setUint8(16, TT.lobbyType);
        let xT = 20;
        for (const YT of [NT, dT]) rT.setUint16(xT, YT.length, !0), yT.set(YT, xT + 2), xT += 2 + YT.length;
        return yT
      }({
        ...TT,
        unixMs: this.deps.unixNow()
      }))
    }

    function fG(TT) {
      false
    }

    function kG() {
      var TT, wT;
      return null !== (TT = null === (wT = (0, SY.c)(this, pY)[pY]) || void 0 === wT ? void 0 : wT.on) && void 0 !== TT && TT
    }

    function XG() {
      const TT = (0, SY.c)(this, cY)[cY];
      let wT = !0;
      if (TT) try {
        wT = TT.busy()
      } catch (NT) {
        if (!(0, SY.c)(this, DG)[DG](NT)) throw NT
      }
      return wT || (0, SY.c)(this, IY)[IY].active
    }
    async function UG() {
      !(0, SY.c)(this, PY)[PY] && this.deps.allowed() ? await (0, SY.c)(this, NG)[NG]() : (0, SY.c)(this, vY)[vY] = null
    }

    function lG() {
      return (0, SY.c)(this, jY)[jY] || (0, SY.c)(this, PY)[PY] ? Promise.resolve(!1) : (0, SY.c)(this, cY)[cY] ? Promise.resolve(!0) : ((0, SY.c)(this, zY)[zY] ??= (0, SY.c)(this, dG)[dG](), (0, SY.c)(this, zY)[zY])
    }
    async function bG() {
      let TT = !1;
      try {
        return TT = await (0, SY.c)(this, xG)[xG](), TT
      } finally {
        TT || ((0, SY.c)(this, vY)[vY] = null), (0, SY.c)(this, zY)[zY] = null
      }
    }

    function gG() {
      if (!(0, SY.c)(this, cY)[cY]) return Promise.resolve((0, SY.c)(this, jY)[jY] ? "trapped" : "gh");
      if (!(0, SY.c)(this, qY)[qY]) {
        let TT = () => {};
        const wT = new Promise((wT => {
          TT = wT
        }));
        (0, SY.c)(this, qY)[qY] = {
          promise: wT,
          resolve: TT
        }
      }
      return (0, SY.c)(this, qY)[qY].promise
    }

    function eG(TT) {
      const wT = (0, SY.c)(this, qY)[qY];
      (0, SY.c)(this, qY)[qY] = null, null === wT || void 0 === wT || wT.resolve(TT)
    }
    async function LG() {
      let TT = (0, SY.c)(this, iY)[iY];
      if (!TT) {
        const wT = (0, SY.c)(this, sY)[sY];
        try {
          TT = await this.deps.load()
        } catch (NT) {
          return wT === (0, SY.c)(this, sY)[sY] && await (0, SY.c)(this, RG)[RG](NT), !1
        }
        if (wT !== (0, SY.c)(this, sY)[sY]) return this.deps.unload(), !1;
        const dT = TT,
          yT = (0, SY.c)(this, AG)[AG]((() => dT.DwT()));
        if (void 0 === yT) return !1;
        const rT = this.deps.core.MwT();
        if (yT !== rT) return await (0, SY.c)(this, RG)[RG](new Error(`recorder port version ${yT}, the core's ${rT}`)), !1;
        (0, SY.c)(this, iY)[iY] = TT
      }
      const wT = TT;
      try {
        if (!(0, SY.c)(this, AG)[AG]((() => ((0, SY.c)(this, cY)[cY] = new wT.sNT, (0, SY.c)(this, KY)[KY] = wT.KNT(), !0)))) return !1;
        (0, SY.c)(this, GG)[GG]();
        const TT = (0, SY.c)(this, vY)[vY];
        return (0, SY.c)(this, vY)[vY] = null, TT && (0, SY.c)(this, VG)[VG](WT.$c.Control, TT), (0, SY.c)(this, YG)[YG]()
      } catch (NT) {
        return (0, SY.c)(this, hG)[hG](), await (0, SY.c)(this, RG)[RG](NT), !1
      }
    }

    function EG() {
      return this.deps.core.hwT(0), 1 === this.deps.core.hwT(1) || ((0, SY.c)(this, hG)[hG](), this.deps.failed(eY), !1)
    }

    function iG() {
      (0, SY.c)(this, pY)[pY] && (0, SY.c)(this, VG)[VG](WT.$c.Prefs, UY((0, SY.c)(this, pY)[pY].on, (0, SY.c)(this, pY)[pY].seconds)), (0, SY.c)(this, nY)[nY] && (0, SY.c)(this, tY)[tY]((0, SY.c)(this, nY)[nY])
    }

    function cG() {
      return gY({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var TT, wT;
          return null !== (TT = null === (wT = (0, SY.c)(this, pY)[pY]) || void 0 === wT ? void 0 : wT.seconds) && void 0 !== TT ? TT : 0
        },
        trapped: () => (0, SY.c)(this, jY)[jY],
        busy: () => (0, SY.c)(this, TG)[TG](),
        loadInFlight: () => (0, SY.c)(this, zY)[zY],
        kW: () => (0, SY.c)(this, PY)[PY],
        unload: () => {
          (0, SY.c)(this, hG)[hG]()
        },
        load: () => (0, SY.c)(this, NG)[NG]()
      })
    }

    function KG(TT, wT) {
      (0, SY.c)(this, JY)[JY] ? (0, SY.c)(this, JY)[JY].push([TT, wT]): (0, SY.c)(this, SG)[SG](((NT, dT) => {
        const yT = NT.jNT(wT.length);
        0 !== yT && (new Uint8Array(dT.buffer, yT, wT.length).set(wT), NT.command(TT, wT.length))
      }))
    }

    function jG() {
      (0, SY.c)(this, sY)[sY]++, (0, SY.c)(this, rG)[rG]("gh"), (0, SY.c)(this, IY)[IY].stop(), this.deps.core.hwT(0), (0, SY.c)(this, mG)[mG](), (0, SY.c)(this, jY)[jY] || ((0, SY.c)(this, iY)[iY] = null, this.deps.unload())
    }

    function PG() {
      (0, SY.c)(this, SG)[SG]((TT => {
        TT.free()
      })), (0, SY.c)(this, cY)[cY] = null, (0, SY.c)(this, KY)[KY] = null, (0, SY.c)(this, ZY)[ZY] = null
    }

    function qG() {
      var TT;
      const wT = this.deps.coreBuffer();
      return (null === (TT = (0, SY.c)(this, OY)[OY]) || void 0 === TT ? void 0 : TT.buffer) !== wT && ((0, SY.c)(this, OY)[OY] = new Uint8Array(wT)), (0, SY.c)(this, OY)[OY]
    }

    function zG() {
      var TT;
      const wT = this.deps.coreBuffer();
      return (null === (TT = (0, SY.c)(this, CY)[CY]) || void 0 === TT ? void 0 : TT.buffer) !== wT && ((0, SY.c)(this, CY)[CY] = new Uint32Array(wT, 0, wT.byteLength >>> 2)), (0, SY.c)(this, CY)[CY]
    }

    function sG(TT) {
      var wT;
      const NT = TT.buffer;
      return (null === (wT = (0, SY.c)(this, ZY)[ZY]) || void 0 === wT ? void 0 : wT.buffer) !== NT && ((0, SY.c)(this, ZY)[ZY] = new Uint8Array(NT)), (0, SY.c)(this, ZY)[ZY]
    }
    async function aG(TT) {
      await this.deps.staleOr(TT, (() => {
        this.deps.failed(eY)
      }))
    }

    function pG(TT) {
      const wT = (0, SY.c)(this, cY)[cY],
        NT = (0, SY.c)(this, KY)[KY];
      if (wT && NT) return (0, SY.c)(this, AG)[AG]((() => TT(wT, NT)))
    }

    function nG(TT) {
      if (!(0, SY.c)(this, jY)[jY]) try {
        return TT()
      } catch (wT) {
        if (!(0, SY.c)(this, DG)[DG](wT)) throw wT;
        return
      }
    }

    function vG(TT) {
      return TT instanceof WebAssembly.RuntimeError && ((0, SY.c)(this, jY)[jY] = !0, (0, SY.c)(this, cY)[cY] = null, (0, SY.c)(this, KY)[KY] = null, (0, SY.c)(this, ZY)[ZY] = null, (0, SY.c)(this, iY)[iY] = null, (0, SY.c)(this, vY)[vY] = null, (0, SY.c)(this, rG)[rG]("trapped"), this.deps.core.hwT(0), (0, SY.c)(this, IY)[IY].stop(), this.deps.crash(this.deps.markTrapped(TT)), this.deps.failed(LY), !0)
    }
    var JG = NT(53e3);
    const OG = new Map([
      ["skyblock", () => NT.e(67).then((() => NT(64120)))]
    ]);

    function CG(TT) {
      const wT = OG.get(TT);
      return wT ? wT().then((() => {
        const wT = (0, JG.c)(TT);
        if (!wT) throw new Error(`${TT}'s replay hook module registered no hook`);
        return wT
      })) : null
    }
    class ZG {
      constructor(TT) {
        this.deps = TT, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(TT) {
        if (this.pending.clear(), TT === this.game && null !== this.hook) return void(this.all = !0);
        const wT = ++this.generation;
        this.game = TT, this.hook = null, this.all = !1;
        const NT = this.deps.loadHook(TT);
        null === NT || void 0 === NT || NT.then((TT => {
          wT === this.generation && (this.hook = TT, this.all = !0)
        }), (TT => {
          wT === this.generation && this.deps.onError(TT)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(TT) {
        null === this.hook || this.all || this.pending.set(TT, !0)
      }
      entityInfoChanged(TT) {
        null === this.hook || this.all || this.pending.has(TT) || this.pending.set(TT, !1)
      }
      flush(TT) {
        const {
          hook: wT
        } = this;
        if (null === wT || !TT || !this.all && 0 === this.pending.size) return;
        const NT = this.deps.cmd();
        if (null === NT) return;
        const {
          api: dT
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: TT,
            count: wT
          } = Oy(dT, this.ids);
          this.ids = TT;
          for (let NT = 0; NT < wT; NT++) this.pending.set(TT[NT], !0)
        }
        const yT = this.ids = Cy(this.ids, this.pending.size);
        let rT = 0;
        for (const oT of this.pending.keys()) yT[rT++] = oT;
        const xT = [],
          YT = Zy(dT, yT, rT, ((TT, wT) => {
            null !== wT && xT.push({
              serverId: TT,
              info: wT,
              spawned: !0 === this.pending.get(TT)
            })
          }));
        if (YT) {
          this.pending.clear();
          for (const {
              serverId: TT,
              info: dT,
              spawned: yT
            }
            of xT) try {
            wT(dT, {
              setFacingTolerance: wT => {
                null === wT && yT || Fy(NT, TT, wT) || this.pending.set(TT, yT)
              }
            })
          } catch (GT) {
            this.deps.onError(GT)
          }
        }
      }
    }
    var IG = (0, AY.e)("bindings"),
      tG = (0, AY.e)("module"),
      QG = (0, AY.e)("memory"),
      HG = (0, AY.e)("trapped"),
      To = (0, AY.e)("generation"),
      wo = (0, AY.e)("loading"),
      No = (0, AY.e)("lend"),
      yo = (0, AY.e)("givenUp"),
      ro = (0, AY.e)("afterSave"),
      xo = (0, AY.e)("opens"),
      Yo = (0, AY.e)("saveAskedAt"),
      Go = (0, AY.e)("unload"),
      oo = (0, AY.e)("dropModule"),
      Vo = (0, AY.e)("loadFailed"),
      ho = (0, AY.e)("saveReadsBody"),
      mo = (0, AY.e)("command"),
      Wo = (0, AY.e)("call"),
      Bo = (0, AY.e)("guard"),
      Fo = (0, AY.e)("trapOn");
    class Ro {
      constructor(TT) {
        this.deps = TT, Object.defineProperty(this, Fo, {
          value: Xo
        }), Object.defineProperty(this, Bo, {
          value: ko
        }), Object.defineProperty(this, Wo, {
          value: fo
        }), Object.defineProperty(this, mo, {
          value: uo
        }), Object.defineProperty(this, ho, {
          get: Mo,
          set: void 0
        }), Object.defineProperty(this, Vo, {
          value: Do
        }), Object.defineProperty(this, oo, {
          value: Ao
        }), Object.defineProperty(this, Go, {
          value: So
        }), Object.defineProperty(this, IG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, To, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wo, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, No, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ro, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xo, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Yo, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, SY.c)(this, tG)[tG] && null === (0, SY.c)(this, ro)[ro]
      }
      async open(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, SY.c)(this, HG)[HG]) return WT.ld.ModuleTrap;
        let dT = (0, SY.c)(this, IG)[IG];
        if (!dT) {
          const TT = (0, SY.c)(this, To)[To];
          (0, SY.c)(this, wo)[wo]++;
          try {
            dT = await this.deps.load()
          } catch (rT) {
            return (0, SY.c)(this, wo)[wo]--, TT !== (0, SY.c)(this, To)[To] ? "stopped" : (0, SY.c)(this, Vo)[Vo](rT, wT)
          }
          if ((0, SY.c)(this, wo)[wo]--, TT !== (0, SY.c)(this, To)[To]) return (0, SY.c)(this, IG)[IG] || 0 !== (0, SY.c)(this, wo)[wo] || (0, SY.c)(this, HG)[HG] || this.deps.unload(), "stopped";
          if ((0, SY.c)(this, HG)[HG]) return WT.ld.ModuleTrap;
          const NT = dT.DwT(),
            yT = this.deps.core.MwT();
          if (NT !== yT) return (0, SY.c)(this, Vo)[Vo](new Error(`replay port version ${NT}, the core's ${yT}`), wT);
          (0, SY.c)(this, IG)[IG] = dT
        }
        if (!(0, SY.c)(this, tG)[tG]) {
          const TT = dT;
          if (!(0, SY.c)(this, Bo)[Bo]((() => {
              (0, SY.c)(this, tG)[tG] = new TT.aNT, (0, SY.c)(this, QG)[QG] = TT.pNT()
            }))) return WT.ld.ModuleTrap
        }
        let yT = !1;
        return (0, SY.c)(this, Wo)[Wo](((wT, dT) => {
          null !== (0, SY.c)(this, ro)[ro] && wT.step(0, 0);
          const rT = wT.stage(TT.length);
          0 !== rT && (new Uint8Array(dT.buffer, rT, TT.length).set(TT), wT.open(), null !== NT && wT.nNT(NT), (0, SY.c)(this, yo)[yo] = (0, SY.c)(this, No)[No], (0, SY.c)(this, ro)[ro] = null, (0, SY.c)(this, xo)[xo]++, yT = !0)
        })) ? yT ? "opening" : WT.ld.TooLarge : WT.ld.ModuleTrap
      }
      beforeFrame(TT) {
        const wT = (0, SY.c)(this, tG)[tG],
          NT = (0, SY.c)(this, QG)[QG];
        if (!wT || !NT || null !== (0, SY.c)(this, ro)[ro]) return;
        const {
          core: dT
        } = this.deps, yT = dT.SwT(TT);
        if (yT < 0) return;
        const rT = Math.floor(yT);
        let xT, YT;
        try {
          xT = wT.step(rT, yT - rT), YT = wT.PNT()
        } catch (oT) {
          return void(0, SY.c)(this, Fo)[Fo](oT)
        }
        const GT = dT.VwT(1, xT);
        if (0 === GT) {
          const TT = (0, SY.c)(this, Wo)[Wo]((TT => {
            TT.close()
          }));
          if (!TT) return;
          return (0, SY.c)(this, ho)[ho] ? (0, SY.c)(this, ro)[ro] = "drop" : (0, SY.c)(this, oo)[oo](), void dT.RwT(WT.ld.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), GT, xT).set(new Uint8Array(NT.buffer, YT, xT))
      }
      play() {
        (0, SY.c)(this, mo)[mo]((TT => {
          TT.play()
        }))
      }
      pause() {
        (0, SY.c)(this, mo)[mo]((TT => {
          TT.pause()
        }))
      }
      seek(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, SY.c)(this, mo)[mo]((NT => {
          NT.seek(TT, wT)
        }))
      }
      setMark(TT, wT) {
        return (0, SY.c)(this, mo)[mo]((NT => {
          NT.vNT(TT, wT)
        }))
      }
      addKeyframe(TT, wT) {
        return (0, SY.c)(this, mo)[mo]((NT => {
          NT.JNT(TT[0], TT[1], TT[2], wT[0], wT[1], wT[2])
        }))
      }
      setKeyframe(TT, wT) {
        return (0, SY.c)(this, mo)[mo]((NT => {
          NT.ONT(TT, wT)
        }))
      }
      moveKeyframe(TT, wT) {
        return (0, SY.c)(this, mo)[mo]((NT => {
          NT.CNT(TT, wT)
        }))
      }
      deleteKeyframes(TT, wT) {
        return (0, SY.c)(this, mo)[mo]((NT => {
          NT.ZNT(TT, wT)
        }))
      }
      crop(TT, wT) {
        return null === (0, SY.c)(this, No)[No] && (0, SY.c)(this, mo)[mo]((NT => {
          NT.crop(TT, wT)
        }))
      }
      beginSave() {
        const TT = (0, SY.c)(this, Yo)[Yo];
        if ((0, SY.c)(this, Yo)[Yo] = null, null !== TT && TT !== (0, SY.c)(this, xo)[xo]) return null;
        let wT = 0,
          NT = null;
        if ((0, SY.c)(this, Wo)[Wo](((TT, dT) => {
            wT = TT.save(), 0 !== wT && (NT = new Uint8Array(dT.buffer, TT.tNT(), TT.QNT()).slice())
          })), 0 === wT || !NT) return null;
        const dT = {
          headLen: wT,
          editState: NT,
          givenUp: () => (0, SY.c)(this, yo)[yo] === dT,
          head: (TT, wT) => {
            if ((0, SY.c)(this, No)[No] !== dT || !(0, SY.c)(this, ho)[ho]) return null;
            let NT = null;
            return (0, SY.c)(this, Wo)[Wo](((dT, yT) => {
              const rT = dT.HNT();
              0 !== rT && TT >= 0 && wT >= 0 && TT + wT <= rT && (NT = new Uint8Array(yT.buffer, dT.TdT() + TT, wT))
            })), NT
          },
          end: () => {
            if ((0, SY.c)(this, No)[No] !== dT) return;
            (0, SY.c)(this, No)[No] = null, (0, SY.c)(this, yo)[yo] = null, (0, SY.c)(this, Wo)[Wo]((TT => {
              TT.wdT()
            }));
            const TT = (0, SY.c)(this, ro)[ro];
            (0, SY.c)(this, ro)[ro] = null, "unload" === TT ? (0, SY.c)(this, Go)[Go]() : "drop" === TT && (0, SY.c)(this, oo)[oo]()
          }
        };
        return (0, SY.c)(this, No)[No] = dT, dT
      }
      askSave() {
        (0, SY.c)(this, Yo)[Yo] = (0, SY.c)(this, xo)[xo]
      }
      setSpeed(TT) {
        (0, SY.c)(this, mo)[mo]((wT => {
          wT.NdT(TT)
        }))
      }
      setCameraMode(TT) {
        (0, SY.c)(this, mo)[mo]((wT => {
          wT.ddT(TT)
        }))
      }
      close() {
        (0, SY.c)(this, mo)[mo]((TT => {
          TT.close()
        }))
      }
      stop() {
        (0, SY.c)(this, To)[To]++, (0, SY.c)(this, ho)[ho] && ((0, SY.c)(this, Wo)[Wo]((TT => {
          TT.close()
        })), (0, SY.c)(this, tG)[tG]) ? (0, SY.c)(this, ro)[ro] = "unload" : (0, SY.c)(this, Go)[Go]()
      }
    }

    function So() {
      (0, SY.c)(this, oo)[oo](), (0, SY.c)(this, HG)[HG] || ((0, SY.c)(this, IG)[IG] = null, this.deps.unload())
    }

    function Ao() {
      (0, SY.c)(this, Wo)[Wo]((TT => {
        TT.free()
      })), (0, SY.c)(this, tG)[tG] = null, (0, SY.c)(this, QG)[QG] = null
    }
    async function Do(TT, wT) {
      return await this.deps.staleOr(TT, (() => {}), {
        beforeReload: wT
      }) ? "reloading" : WT.ld.ModuleLoad
    }

    function Mo() {
      return null !== (0, SY.c)(this, No)[No] && (0, SY.c)(this, yo)[yo] !== (0, SY.c)(this, No)[No]
    }

    function uo(TT) {
      return null === (0, SY.c)(this, ro)[ro] && (0, SY.c)(this, Wo)[Wo](TT)
    }

    function fo(TT) {
      const wT = (0, SY.c)(this, tG)[tG],
        NT = (0, SY.c)(this, QG)[QG];
      return !(!wT || !NT) && (0, SY.c)(this, Bo)[Bo]((() => {
        TT(wT, NT)
      }))
    }

    function ko(TT) {
      if ((0, SY.c)(this, HG)[HG]) return !1;
      try {
        return TT(), !0
      } catch (wT) {
        return (0, SY.c)(this, Fo)[Fo](wT), !1
      }
    }

    function Xo(TT) {
      if (!(TT instanceof WebAssembly.RuntimeError)) throw TT;
      (0, SY.c)(this, HG)[HG] = !0, (0, SY.c)(this, tG)[tG] = null, (0, SY.c)(this, QG)[QG] = null, (0, SY.c)(this, IG)[IG] = null, this.deps.crash(this.deps.markTrapped(TT)), this.deps.core.RwT(WT.ld.ModuleTrap)
    }
    var Uo = NT(8828),
      bo = NT(42197);
    const go = "[bloxd-wasm-client]";
    const eo = String(Jx);

    function Lo(TT) {
      return null === TT || TT === eo ? void 0 : TT
    }

    function Eo(TT) {
      var wT, NT, dT, yT, rT, xT, GT;
      switch (TT.what) {
        case WT.wd.FlyingText: {
          let wT;
          try {
            wT = JSON.parse(TT.contentJson)
          } catch (oT) {
            return void console.warn(`${go} a replay's flying text isn't JSON`, oT)
          }
          YT.h.Xh("forceFlyingMiddleMessage", {
            content: wT,
            AT: TT.AT,
            angle: TT.angle,
            DT: TT.DT
          });
          break
        }
        case WT.wd.PlayerKilled:
          (0, bo.g)({
            kind: "killed",
            body: {
              deadEId: null !== (wT = Lo(TT.dead)) && void 0 !== wT ? wT : "",
              killerEId: Lo(TT.killer),
              withItem: null !== (NT = TT.withItem) && void 0 !== NT ? NT : "",
              killstreak: TT.killstreak
            }
          });
          break;
        case WT.wd.Killfeed:
          (0, bo.g)({
            kind: "custom",
            body: {
              killer: {
                eId: Lo(TT.killerId),
                name: null !== (dT = TT.killerName) && void 0 !== dT ? dT : void 0,
                colour: null !== (yT = TT.killerColour) && void 0 !== yT ? yT : void 0
              },
              victim: {
                eId: Lo(TT.victimId),
                name: null !== (rT = TT.victimName) && void 0 !== rT ? rT : void 0,
                colour: null !== (xT = TT.victimColour) && void 0 !== xT ? xT : void 0
              },
              withItem: null !== (GT = TT.withItem) && void 0 !== GT ? GT : ""
            }
          })
      }
    }
    const io = "[bloxd-wasm-client]";

    function co(TT) {
      if (void 0 === TT || null === TT || "" === TT) return null;
      const wT = Number(TT);
      return Number.isInteger(wT) && wT > Jx && wT <= 2147483647 ? wT : null
    }

    function Ko(TT) {
      return {
        id: co(TT.eId),
        name: "string" === typeof TT.name ? TT.name : null,
        colour: "string" === typeof TT.colour ? TT.colour : null
      }
    }

    function jo(TT) {
      const wT = (0, NY.l)(wr.rc.PlayerKilled, (wT => {
          var NT, dT;
          const yT = (0, wY.g)(wT);
          if (!(0, wY.c)(yT)) return;
          const {
            deadEId: rT,
            killerEId: xT,
            withItem: YT,
            killstreak: GT
          } = yT;
          TT.recordPlayerKilled(null !== (NT = co(rT)) && void 0 !== NT ? NT : Jx, null !== (dT = co(xT)) && void 0 !== dT ? dT : Jx, "number" === typeof GT ? GT : 0, "string" === typeof YT ? YT : "")
        })),
        NT = (0, NY.l)(wr.rc.CustomKillfeed, (wT => {
          const NT = (0, wY.g)(wT);
          if (!(0, wY.c)(NT) || !(0, wY.c)(NT.killer) || !(0, wY.c)(NT.victim)) return;
          const {
            killer: dT,
            victim: yT,
            withItem: rT
          } = NT;
          TT.recordKillfeed(Ko(dT), Ko(yT), "string" === typeof rT ? rT : null)
        }));
      return () => {
        wT(), NT()
      }
    }

    function Po(TT) {
      let wT = null;
      const NT = () => {
        const {
          enableClipping: NT,
          clipDurationSeconds: yT
        } = dT.b.get("clientEscMenuOptions"), rT = `${NT}:${yT}`;
        rT !== wT && (wT = rT, TT.recorder.setPrefs(NT, yT))
      };
      return NT(), (0, YT.i)("appManagerUpdated|clientEscMenuOptions", NT)
    }
    const qo = "replayModule",
      zo = "recorderModule",
      so = 64 << 20;

    function ao(TT, wT, NT) {
      return function() {
        return TT.isStopped ? NT : wT(...arguments)
      }
    }
    const po = {
      open: () => Promise.reject(new Error(jx.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function no() {
      return NT.e(89).then((() => NT(64108)))
    }

    function vo(TT) {
      (0, jx.i)({
        text: TT,
        type: "Error"
      })
    }
    class Jo {
      constructor(TT) {
        this.deps = TT, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: wT,
          api: dT,
          core: yT
        } = TT, xT = () => TT.memory().buffer, YT = () => wT.isStopped ? null : wT.rings.cmd, GT = ao(wT, ((TT, wT) => yT.VwT(TT, wT)), 0), oT = () => yT.MwT();
        let VT = null;
        this.replay = new Ro({
          core: {
            SwT: ao(wT, (TT => yT.SwT(TT)), -1),
            VwT: GT,
            MwT: oT,
            RwT: ao(wT, (TT => {
              yT.RwT(TT)
            }), void 0)
          },
          coreBuffer: xT,
          load: async () => (VT = await NT.e(90).then((() => NT(64116))), VT.loadReplayModule()),
          unload: () => {
            var TT;
            null === (TT = VT) || void 0 === TT || TT.unloadReplayModule()
          },
          markTrapped: TT => VT ? VT.markReplayTrapped(TT) : new Error(String(TT)),
          staleOr: (wT, NT, dT) => TT.staleOr(qo, wT, NT, dT),
          crash: wT => {
            TT.reportFault(qo, wT)
          }
        });
        let hT = null;
        this.recorder = new MG({
          core: {
            hwT: ao(wT, (TT => yT.hwT(TT)), 0),
            mwT: ao(wT, (TT => yT.mwT(TT)), 0),
            VwT: GT,
            MwT: oT
          },
          coreCommand: (TT, wT) => {
            var NT, dT;
            return null !== (NT = null === (dT = YT()) || void 0 === dT ? void 0 : dT.writeCmd(TT, 0, wT)) && void 0 !== NT && NT
          },
          coreBuffer: xT,
          load: async () => (hT = await no(), hT.loadRecorderModule()),
          prefetch: () => {
            no().then((TT => TT.prefetchRecorderModule())).catch((TT => {
              console.warn(`${io} the recorder module didn't prefetch, so a save loads it:`, TT)
            }))
          },
          unload: () => {
            var TT;
            null === (TT = hT) || void 0 === TT || TT.unloadRecorderModule()
          },
          markTrapped: TT => hT ? hT.markRecorderTrapped(TT) : new Error(String(TT)),
          memoryBytes: () => {
            var TT, wT;
            return null !== (TT = null === (wT = hT) || void 0 === wT ? void 0 : wT.recorderMemoryBytes()) && void 0 !== TT ? TT : 0
          },
          staleOr: (wT, NT) => TT.staleOr(zo, wT, NT),
          crash: wT => {
            TT.reportFault(zo, wT)
          },
          allowed: () => !0 === TT.options.get("canRecordReplays"),
          failed: TT => {
            this.runtime.recorder.stopped(), vo(TT)
          },
          events: (TT, wT) => {
            this.runtime.recorderEvents(TT, wT)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: vo,
          unixNow: () => Date.now()
        });
        const mT = new vx({
          core: {
            jwT: ao(wT, (TT => yT.jwT(TT)), 0),
            BwT: ao(wT, (() => {
              yT.BwT()
            }), void 0),
            rW: ao(wT, (() => yT.rW()), 0),
            AwT: ao(wT, (() => yT.AwT()), 0)
          },
          buffer: xT,
          apiView: () => dT.apiView,
          cmd: YT,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new ZG({
          api: dT,
          cmd: YT,
          loadHook: CG,
          onError: TT => {
            console.warn(`${io} the recorded game's replay hooks:`, TT)
          }
        });
        const WT = new TY({
          client: mT,
          buffer: xT,
          setHoldDraws: TT => {
            wT.setHoldDraws(TT)
          },
          notify: jx.i,
          onRecorderState: () => {
            var TT;
            null === (TT = (0, qx.i)()) || void 0 === TT || TT.recorderChanged()
          },
          onViewerChange: () => {
            var TT;
            null === (TT = (0, qx.i)()) || void 0 === TT || TT.viewerChanged()
          },
          onReplayOption: wT => {
            ! function(TT, wT) {
              var NT, dT;
              const yT = wr.xb[wT.key];
              if (void 0 === yT) return;
              let rT = null !== (NT = wT.value) && void 0 !== NT ? NT : JSON.parse(JSON.stringify(null !== (dT = Uo.d[yT]) && void 0 !== dT ? dT : null));
              if (null !== wT.value && wT.key < wr.ac.Environment && "string" === typeof rT) try {
                rT = JSON.parse(rT)
              } catch (xT) {
                return void console.warn(`${go} a replay's ${yT} isn't JSON`, xT)
              }
              TT.applyNewClientOptions({
                [yT]: rT
              })
            }(TT.options, wT)
          },
          onReplayUiEvent: Eo,
          onReplayOpened: wT => {
            this.entityHooks.opened((0, rT._b)(wT)), TT.replayShaderPack(wT)
          },
          meshPending: () => {
            var TT, NT;
            return null !== (TT = null === (NT = wT.lastHeader) || void 0 === NT ? void 0 : NT.renderPending) && void 0 !== TT ? TT : 0
          },
          viewerOpen: Px.b,
          download: TT => {
            (0, cx.o)(TT)
          },
          canDownload: cx.k
        });
        this.runtime = WT, dT.replay = WT.sink, (0, qx.r)(WT);
        const BT = new rY({
          live: () => {
            var TT;
            return !wT.isStopped && !0 === (null === (TT = WT.currentViewer) || void 0 === TT ? void 0 : TT.inPlayback)
          },
          cmd: YT,
          dragScale: FY
        });
        this.freecam = BT, (0, qx.p)(BT), this.recordedOptions = function(TT, wT) {
          const NT = wr.xb,
            dT = NT.map(((NT, dT) => wT.subscribe(NT, (wT => {
              TT.setOption(dT, wT)
            }))));
          return {
            sendAll() {
              TT.setAllOptions(NT.map((TT => wT.get(TT))))
            },
            stop() {
              for (const TT of dT) TT()
            }
          }
        }(WT.recorder, TT.options), this.stops = [(0, hr.k)((TT => {
          BT.flush();
          try {
            this.replay.beforeFrame(TT)
          } catch (wT) {
            this.deps.reportFault("replayFrame", wT)
          }
        })), (0, hr.w)(((TT, wT) => {
          try {
            this.recorder.afterFrame(), wT && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (NT) {
            this.deps.reportFault("recorderFrame", NT)
          }
          try {
            WT.afterFrame(TT)
          } catch (NT) {
            this.deps.reportFault("replayRuntime", NT)
          }
        })), Po(WT), () => {
          this.recordedOptions.stop()
        }, jo(WT.recorder), (0, dY.g)((TT => {
          let {
            action: wT,
            down: NT
          } = TT;
          var dT;
          NT && (null === (dT = (0, qx.i)()) || void 0 === dT || dT.keyDown(wT))
        }))];
        const FT = () => {
          const TT = WT.currentViewer;
          return !0 === (null === TT || void 0 === TT ? void 0 : TT.isOpen) ? TT : null
        };
        (0, Kx.g)({
          open: (TT, wT) => this.open(TT, wT),
          replayKey: () => {
            var TT, wT;
            return null !== (TT = null === (wT = FT()) || void 0 === wT ? void 0 : wT.id) && void 0 !== TT ? TT : null
          },
          maxBytes: so,
          saveRefusal: () => {
            var TT, wT;
            return null !== (TT = null === (wT = FT()) || void 0 === wT ? void 0 : wT.saveRefusal) && void 0 !== TT ? TT : null
          },
          encode: () => {
            var TT, wT;
            return null !== (TT = null === (wT = FT()) || void 0 === wT ? void 0 : wT.save()) && void 0 !== TT ? TT : Promise.resolve(null)
          },
          fileHandle: () => {
            var TT, wT;
            return null !== (TT = null === (wT = WT.currentViewer) || void 0 === wT ? void 0 : wT.fileHandle) && void 0 !== TT ? TT : null
          },
          markSaved: (TT, wT) => {
            var NT;
            null === (NT = WT.currentViewer) || void 0 === NT || NT.markSaved(TT, wT)
          }
        })
      }
      netEvent(TT) {
        if ("connection" === TT.type)
          if (TT.phase === WT.z.Activated) {
            this.activeConn = TT.conn;
            const wT = this.deps.sessionInfo(TT.conn);
            null !== wT && (this.runtime.activated({
              lobbyType: (0, gT.o)(wT.lobbyName),
              gameNameWithVariation: wT.gameNameWithVariation,
              lobbyName: wT.lobbyName
            }), this.recordedOptions.sendAll())
          } else TT.phase !== WT.z.Left && TT.phase !== WT.z.Closed || TT.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const TT of this.stops) TT();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, qx.n)() === this.runtime && (0, qx.r)(null), (0, qx.k)() === this.freecam && (0, qx.p)(null), (0, Kx.g)(po), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(TT, wT) {
        const {
          running: NT
        } = this.deps;
        if (NT.isStopped) throw new Error(jx.e.coreStopped.text);
        if (TT.byteLength > so) throw new Error(jx.e.cantOpen.text);
        let dT;
        try {
          dT = await async function(TT) {
            const wT = await TT.loadViewer();
            return wT.inPlayback || (0, hr.K)().leaveGame(null), wT
          }(this.runtime)
        } catch (yT) {
          throw console.warn(`${io} the replay viewer didn't load`, yT), new Error(jx.e.viewerLoadFailed.text)
        }
        if (NT.isStopped) throw new Error(jx.e.coreStopped.text);
        await dT.open(TT, wT)
      }
    }
    var Oo = NT(39620),
      Co = NT(39695),
      Zo = NT(42081),
      Io = NT(42141),
      to = NT(3213);

    function Qo(TT) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const wT = URL.createObjectURL(new Blob([TT], {
        type: "text/javascript"
      }));
      let NT;
      try {
        NT = new Worker(wT)
      } catch (dT) {
        throw URL.revokeObjectURL(wT), dT
      }
      return {
        worker: NT,
        stop: () => {
          NT.terminate(), URL.revokeObjectURL(wT)
        }
      }
    }
    const Ho = new class {
        constructor() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qo;
          this.start = TT, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(TT, wT) {
          return new Promise(((NT, dT) => {
            let yT;
            try {
              var rT;
              yT = null !== (rT = this.running) && void 0 !== rT ? rT : this.started()
            } catch (GT) {
              return void dT(GT)
            }
            const xT = this.nextJob++;
            this.jobs.set(xT, {
              resolve: NT,
              reject: dT
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const YT = TT.slice();
            yT.worker.postMessage({
              job: xT,
              png: YT.buffer,
              maxSide: wT
            }, [YT.buffer])
          }))
        }
        started() {
          const TT = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return TT.worker.onmessage = TT => {
            this.answered(TT.data)
          }, TT.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, TT.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = TT, TT
        }
        answered(TT) {
          const wT = null !== TT && void 0 !== TT ? TT : {},
            NT = "number" === typeof wT.job ? this.jobs.get(wT.job) : void 0;
          if (void 0 === NT) return;
          this.jobs.delete(wT.job);
          const {
            width: dT,
            height: yT,
            texels: rT
          } = wT;
          "number" === typeof dT && "number" === typeof yT && rT instanceof Uint8Array && rT.length === dT * yT && dT > 0 ? NT.resolve({
            texels: rT,
            width: dT,
            height: yT
          }) : NT.reject(new Error("string" === typeof wT.error ? wT.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(TT) {
          const wT = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const NT = [...this.jobs.values()];
          this.jobs.clear();
          for (const dT of NT) dT.reject(null !== TT && void 0 !== TT ? TT : new Error("the R8 texels worker stopped"));
          null === wT || void 0 === wT || wT.stop()
        }
      },
      TV = {
        takes: Zo.s,
        decode: (TT, wT) => Ho.decode(TT, wT),
        register: TT => {
          let {
            texels: wT,
            width: NT,
            height: dT
          } = TT;
          return (0, Zo.n)(wT, NT, dT)
        }
      },
      wV = new Set;

    function NV(TT, wT) {
      const NT = wT instanceof Error ? wT.message : String(wT);
      !wV.has(NT) && wV.size < 4 && (wV.add(NT), console.warn(`skyTexels: ${TT} didn't decode to R8 texels; the stars load as bitmaps`, wT))
    }
    const dV = [1e3, 3e3, 9e3],
      yV = 1024;
    class rV {
      constructor(TT) {
        this.host = TT, this.sets = new Map, this.table = [], this.generation = 0, this.kW = !1
      }
      onEvent(TT) {
        const wT = function(TT) {
          if (TT.byteLength !== WT.Ed) return null;
          const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
          return {
            want: wT.getUint16(0, !0),
            release: wT.getUint16(2, !0)
          }
        }(TT);
        wT && !this.kW && (wT.release !== WT.Hd && this.release(wT.release), wT.want !== WT.Hd && this.want(wT.want))
      }
      reset(TT) {
        if (!this.kW) {
          for (const [TT, wT] of this.sets) "ready" === wT.state && this.releaseAll(wT.distinct), this.sets.delete(TT);
          this.table = TT, this.generation++
        }
      }
      dispose() {
        if (this.kW) return;
        this.kW = !0, this.generation++, this.table = [];
        const TT = [...this.sets.values()];
        this.sets.clear();
        let wT = null;
        for (const dT of TT)
          for (const TT of "ready" === dT.state ? dT.distinct : []) try {
            this.host.DTT(TT)
          } catch (NT) {
            wT ??= {
              error: NT
            }
          }
        if (wT) throw wT.error
      }
      isReady(TT) {
        var wT;
        return "ready" === (null === (wT = this.sets.get(TT)) || void 0 === wT ? void 0 : wT.state)
      }
      want(TT) {
        const wT = this.sets.get(TT);
        if ("loading" === (null === wT || void 0 === wT ? void 0 : wT.state)) return wT.wanted = !0, void this.capAnswer(TT, wT);
        if ("ready" === (null === wT || void 0 === wT ? void 0 : wT.state)) return void this.host.sendReady(YV(TT, wT.images, wT.size));
        const NT = this.table[TT];
        if (!NT || 1 !== NT.urls.length && NT.urls.length !== wr.oc.CubeFaces) return this.host.sendReady(GV(TT)), void this.host.onLoadFailed(TT, "", new Error(`no image set ${TT}`));
        const dT = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(TT, dT), this.load(TT, NT, dT, this.generation, 0), this.capAnswer(TT, dT)
      }
      capAnswer(TT, wT) {
        this.host.wait(4e3, (() => {
          this.sets.get(TT) === wT && wT.wanted && this.host.sendReady(GV(TT))
        }))
      }
      load(TT, wT, NT, dT, yT) {
        const rT = [...new Set(wT.urls)];
        Promise.allSettled(rT.map((TT => this.host.loadImage(TT, wT)))).then((xT => {
          const YT = xT.flatMap((TT => "fulfilled" === TT.status ? [TT.value] : [])),
            GT = dT === this.generation && this.sets.get(TT) === NT,
            oT = xT.findIndex((TT => "rejected" === TT.status));
          if (!GT || !NT.wanted) return this.kW ? void this.releaseAfterDispose(YT.map(xV)) : (this.releaseAll(YT.map(xV)), void(GT && this.sets.delete(TT)));
          oT < 0 ? this.loaded(TT, wT, rT, YT) : (this.releaseAll(YT.map(xV)), this.host.sendReady(GV(TT)), yT < dV.length ? this.host.wait(dV[yT], (() => {
            dT === this.generation && this.sets.get(TT) === NT && (NT.wanted ? this.load(TT, wT, NT, dT, yT + 1) : this.sets.delete(TT))
          })) : (this.sets.delete(TT), this.host.onLoadFailed(TT, rT[oT], xT[oT].reason)))
        }))
      }
      loaded(TT, wT, NT, dT) {
        const [yT] = dT, rT = [yT.width, yT.height], xT = dT.every((TT => TT.width === rT[0] && TT.height === rT[1])), YT = wT.urls.length === wr.oc.CubeFaces;
        if (!xT || rT[0] <= 0 || rT[1] <= 0 || rT[0] > 65535 || rT[1] > 65535 || YT && rT[0] !== rT[1]) {
          this.releaseAll(dT.map(xV)), this.sets.delete(TT), this.host.sendReady(GV(TT));
          const NT = dT.map((TT => `${TT.width}x${TT.height}`));
          return void this.host.onLoadFailed(TT, wT.urls[0], new Error(`set ${TT}'s images can't make its texture: ${NT.join(", ")}`))
        }
        const GT = wT.urls.map((TT => dT[NT.indexOf(TT)].id)),
          oT = dT.map(xV);
        this.sets.set(TT, {
          state: "ready",
          images: GT,
          distinct: oT,
          size: rT
        }), this.host.sendReady(YV(TT, GT, rT))
      }
      release(TT) {
        const wT = this.sets.get(TT);
        "loading" === (null === wT || void 0 === wT ? void 0 : wT.state) ? wT.wanted = !1: "ready" === (null === wT || void 0 === wT ? void 0 : wT.state) && (this.releaseAll(wT.distinct), this.sets.delete(TT))
      }
      releaseAll(TT) {
        for (const wT of TT) this.host.DTT(wT)
      }
      releaseAfterDispose(TT) {
        for (const wT of TT) try {
          this.host.DTT(wT)
        } catch {}
      }
    }

    function xV(TT) {
      return TT.id
    }

    function YV(TT, wT, NT) {
      const dT = new Uint8Array(wr.oc.SkyImagesReadyBytes),
        yT = new DataView(dT.buffer);
      return yT.setUint16(0, TT, !0), yT.setUint16(2, wT.length, !0), yT.setUint16(4, NT[0], !0), yT.setUint16(6, NT[1], !0), wT.slice(0, wr.oc.CubeFaces).forEach(((TT, wT) => {
        yT.setUint32(8 + 4 * wT, TT, !0)
      })), dT
    }

    function GV(TT) {
      const wT = new Uint8Array(wr.oc.SkyImagesReadyBytes),
        NT = new DataView(wT.buffer);
      return NT.setUint16(0, TT, !0), NT.setUint16(2, wr.oc.Failed, !0), wT
    }
    let oV = Promise.resolve();
    async function VV(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TV;
      const {
        orientation: dT
      } = wT;
      let yT;
      try {
        yT = await (0, to.L)(TT)
      } catch (YT) {
        throw new Zo.b("fetch", TT, {
          cause: YT
        })
      }
      if (!0 === wT.r8 && "none" === dT && NT.takes()) {
        const wT = await async function(TT, wT, NT, dT) {
          let yT;
          try {
            yT = await dT.decode(TT, NT)
          } catch (xT) {
            return NV(wT, xT), null
          }
          const rT = dT.register(yT);
          return null === rT ? (NV(wT, new Error("the renderer no longer takes R8 texels")), null) : {
            id: rT,
            width: yT.width,
            height: yT.height
          }
        }(yT, TT, 1024, NT);
        if (null !== wT) return wT
      }
      const rT = oV.then((() => async function(TT, wT) {
        const NT = new Blob([TT.slice()]);
        let dT = await createImageBitmap(NT, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: wT
        });
        const yT = yV / Math.max(dT.width, dT.height);
        if (yT < 1) {
          const TT = dT;
          try {
            dT = await createImageBitmap(TT, {
              resizeWidth: Math.max(1, Math.round(TT.width * yT)),
              resizeHeight: Math.max(1, Math.round(TT.height * yT)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            TT.close()
          }
        }
        return dT
      }(yT, dT)));
      let xT;
      oV = rT.catch((() => {}));
      try {
        xT = await rT
      } catch (YT) {
        throw new Zo.b("decode", TT, {
          cause: YT
        })
      }
      return {
        id: (0, Zo.k)(xT),
        width: xT.width,
        height: xT.height
      }
    }
    var hV = NT(2859),
      mV = NT(36972),
      WV = (NT(955), NT(5499));
    const BV = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function FV(TT) {
      return TT.map((TT => TT.replace(BV, "/textures/skyBoxes/$1/1024/$2")))
    }
    const RV = hV.f.length,
      SV = new Set([...hV.f, "earth"]);

    function AV(TT) {
      const wT = [],
        NT = [],
        dT = (TT, dT) => {
          if ("custom" === dT.type) {
            NT.push({
              id: TT,
              kind: wr.oc.KindCustom,
              set: wT.length,
              earth: null
            });
            const yT = [dT.px, dT.py, dT.pz, dT.nx, dT.ny, dT.nz];
            wT.push({
              urls: FV(yT),
              orientation: "none"
            })
          } else NT.push({
            id: TT,
            kind: wr.oc.KindEarth,
            set: 0,
            earth: dT
          })
        };
      hV.f.forEach(((wT, NT) => {
        var yT;
        dT(NT, null !== (yT = DV(TT[wT])) && void 0 !== yT ? yT : mV.j[wT])
      }));
      const yT = DV(TT.earth);
      "earth" === (null === yT || void 0 === yT ? void 0 : yT.type) && dT(RV, yT);
      const rT = new TextEncoder,
        xT = [],
        YT = [];
      for (const [WT, BT] of Object.entries(TT)) {
        const TT = SV.has(WT) ? null : DV(BT);
        if (null === TT) continue;
        const wT = rT.encode(WT);
        wT.length > 255 ? YT.push(`Ignoring texture pack skybox ${WT}, whose name is over 255 bytes`) : xT.length === wr.oc.MaxAdded ? YT.push(`Ignoring texture pack skybox ${WT}, past the ${wr.oc.MaxAdded} skies a pack can add`) : (xT.push(wT), dT(wr.oc.AddedId, TT))
      }
      const GT = wT.length;
      wT.push({
        urls: mV.d.map((TT => mV.e + TT)),
        orientation: "none",
        r8: !0
      }), wT.push({
        urls: [mV.i],
        orientation: "flipY"
      }), wT.push({
        urls: [mV.c],
        orientation: "flipY"
      });
      const oT = wr.oc.SkyTableHeaderBytes + NT.length * wr.oc.SkyTableEntryBytes,
        VT = new Uint8Array(oT + xT.reduce(((TT, wT) => TT + 1 + wT.length), 0)),
        hT = new DataView(VT.buffer);
      hT.setUint16(0, GT, !0), hT.setUint16(2, GT + 1, !0), hT.setUint16(4, GT + 2, !0), hT.setUint16(6, NT.length, !0), NT.forEach(((TT, wT) => {
        const NT = wr.oc.SkyTableHeaderBytes + wT * wr.oc.SkyTableEntryBytes;
        hT.setUint16(NT, TT.id, !0), hT.setUint8(NT + 2, TT.kind);
        const dT = NT + 4;
        TT.earth ? function(TT, wT, NT) {
          const dT = TT;
          let yT = 0,
            rT = 0;
          for (const [xT, YT] of MV) {
            const TT = dT[xT];
            "number" === typeof TT && Number.isFinite(TT) && (wT.setFloat32(NT + 4 * YT, TT, !0), yT |= 1 << YT)
          }
          for (const [xT, YT, GT] of uV) {
            const TT = dT[xT];
            Array.isArray(TT) && 3 === TT.length && TT.every((TT => "number" === typeof TT && Number.isFinite(TT))) && (TT.forEach(((TT, dT) => {
              wT.setFloat32(NT + GT + 4 * dT, TT, !0)
            })), yT |= YT)
          }
          fV.forEach(((TT, rT) => {
            let [xT, YT] = TT;
            const GT = dT[xT];
            "number" === typeof GT && Number.isFinite(GT) && (wT.setFloat32(NT + wr.y.CameraOffsetAt + 4 * rT, GT, !0), yT |= YT)
          }));
          for (const [xT, YT] of kV) {
            const TT = dT[xT];
            null !== TT && void 0 !== TT && (yT |= YT, TT && (rT |= YT >>> 14))
          }
          wT.setUint32(NT + wr.y.PresentAt, yT, !0), wT.setUint8(NT + wr.y.FlagsAt, rT)
        }(TT.earth, hT, dT) : hT.setUint16(dT, TT.set, !0)
      }));
      let mT = oT;
      for (const WT of xT) VT[mT] = WT.length, VT.set(WT, mT + 1), mT += 1 + WT.length;
      return {
        payload: VT,
        sets: wT,
        leftOut: YT
      }
    }

    function DV(TT) {
      if ("object" !== typeof TT || null === TT) return null;
      const wT = TT;
      if ("earth" === wT.type) return TT;
      return "custom" === wT.type && ["px", "py", "pz", "nx", "ny", "nz"].every((TT => {
        const NT = wT[TT];
        return "string" === typeof NT && NT.length > 0
      })) ? TT : null
    }
    const MV = [
        ["inclination", wr.y.Inclination],
        ["turbidity", wr.y.Turbidity],
        ["luminance", wr.y.Luminance],
        ["rayleigh", wr.y.Rayleigh],
        ["mieCoefficient", wr.y.MieCoefficient],
        ["mieDirectionalG", wr.y.MieDirectionalG],
        ["distance", wr.y.Distance],
        ["azimuth", wr.y.Azimuth]
      ],
      uV = [
        ["sunPosition", wr.y.SunPosition, wr.y.SunPositionAt],
        ["up", wr.y.Up, wr.y.UpAt],
        ["vertexTint", wr.y.VertexTint, wr.y.VertexTintAt]
      ],
      fV = [
        ["xCameraOffset", wr.y.CameraOffsetX],
        ["yCameraOffset", wr.y.CameraOffsetY],
        ["zCameraOffset", wr.y.CameraOffsetZ]
      ],
      kV = [
        ["useSunPosition", wr.y.UseSunPosition],
        ["dithering", wr.y.Dithering],
        ["infiniteDistance", wr.y.InfiniteDistance]
      ];

    function XV(TT, wT, NT) {
      const dT = new lV({
        writeCmd: TT,
        warn: wT,
        followPack: UV(NT, wT)
      });
      return dT.start(), dT
    }

    function UV(TT, wT) {
      return NT => {
        let dT = () => {};
        const yT = TT((TT => {
          dT(), dT = () => {}, null !== TT ? dT = TT.subscribe((TT => {
            NT(function(TT, wT, NT) {
              if ("object" !== typeof TT || null === TT) return null;
              const dT = TT.skyBoxes;
              if ("object" !== typeof dT || null === dT) return null;
              if ("player" === wT) return dT;
              return Object.fromEntries(Object.entries(dT).filter((TT => {
                let [wT, dT] = TT;
                return !! function(TT) {
                  if ("object" !== typeof TT || null === TT) return !1;
                  return "earth" === TT.type || Object.entries(TT).every((TT => {
                    let [wT, NT] = TT;
                    return "type" === wT || ("" === (dT = NT) || null !== function(TT) {
                      var wT, NT, dT;
                      return "string" !== typeof TT ? null : null !== (wT = null === (NT = bV.exec(TT)) || void 0 === NT || null === (dT = NT.groups) || void 0 === dT ? void 0 : dT.base64) && void 0 !== wT ? wT : null
                    }(dT));
                    var dT
                  }))
                }(dT) || (NT(`Ignoring texture pack skybox ${wT}, whose faces are not all data URLs`, null), !1)
              })))
            }(TT.pack, null === TT.gameSource ? "player" : "customGame", wT))
          })) : NT(null)
        }));
        return () => {
          yT(), dT()
        }
      }
    }
    class lV {
      constructor(TT) {
        var wT, NT, dT;
        this.host = TT, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.kW = !1, this.wait = null !== (wT = TT.wait) && void 0 !== wT ? wT : (TT, wT) => {
          setTimeout(wT, TT)
        }, this.loader = new rV({
          loadImage: null !== (NT = TT.loadImage) && void 0 !== NT ? NT : VV,
          DTT: null !== (dT = TT.DTT) && void 0 !== dT ? dT : Zo.r,
          sendReady: TT => {
            this.queue.push({
              kind: wr.oc.SkyImagesReady,
              payload: TT
            })
          },
          onLoadFailed: (wT, NT, dT) => {
            TT.warn(`sky image set ${wT} (${NT}) didn't load: the last sky stays`, dT)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Io.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((TT => {
          this.write(null !== TT && void 0 !== TT ? TT : {})
        }))
      }
      onEvent(TT) {
        this.loader.onEvent(TT)
      }
      drain() {
        if (0 === this.queue.length) return;
        let TT = 0;
        for (; TT < this.queue.length && this.host.writeCmd(this.queue[TT].kind, 0, this.queue[TT].payload);) TT++;
        TT > 0 && this.queue.splice(0, TT)
      }
      dispose() {
        this.kW = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(TT) {
        if (this.kW) return;
        const wT = AV(TT);
        if (!(this.written && (NT = this.written, dT = wT, NT.payload.length === dT.payload.length && NT.payload.every(((TT, wT) => TT === dT.payload[wT])) && NT.sets.length === dT.sets.length && NT.sets.every(((TT, wT) => {
            const NT = dT.sets[wT];
            return TT.orientation === NT.orientation && TT.urls.length === NT.urls.length && TT.urls.every(((TT, wT) => TT === NT.urls[wT]))
          }))))) {
          var NT, dT;
          for (const TT of wT.leftOut) this.host.warn(TT, null);
          this.written = wT, this.loader.reset(wT.sets), this.queue = this.queue.filter((TT => TT.kind !== wr.oc.SkyImagesReady)), this.queue.push({
            kind: wr.oc.SkyTable,
            payload: wT.payload
          })
        }
      }
    }
    const bV = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var gV = NT(3755),
      eV = NT(3753),
      LV = NT(942),
      EV = NT(863),
      iV = NT(5438),
      cV = NT(5461),
      KV = NT(911),
      jV = NT(918),
      PV = NT(5492),
      qV = NT(5525),
      zV = NT(5539),
      sV = NT(5627),
      aV = NT(768),
      pV = NT(5379),
      nV = NT(5623),
      vV = NT(997),
      JV = NT(5364),
      OV = NT(39995),
      CV = NT(39940),
      ZV = NT(1711);
    class IV {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, NY.l)(lr.H, (TT => {
          this.onReply((0, wY.d)(lr.H, TT), performance.now())
        }))
      }
      onFrame(TT, wT) {
        null === this.id ? this.id = TT : TT !== this.id && (this.id = TT, this.sentMs = document.hidden ? null : wT)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(TT, wT) {
        TT === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(wT - this.sentMs), (0, ZV.l)(this.roundTripMs, wT), this.sentMs = null)
      }
      take() {
        const TT = this.roundTripMs;
        return this.roundTripMs = null, TT
      }
      stop() {
        this.stopReplies()
      }
    }
    class tV {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(TT, wT, NT, dT) {
        const yT = TT - this.sampled >>> 0,
          rT = wT - this.timed >>> 0,
          xT = NT - this.frameUs >>> 0,
          YT = this.primed;
        return this.sampled = TT, this.timed = wT, this.frameUs = NT, this.primed = !0, !(!YT || yT > 64 || rT > 64) && (dT && xT <= 1e6 * rT && (this.windowTimed += rT, this.windowUs += xT), dT && yT > 0)
      }
      reset() {}
      snapshotAndReset() {
        const TT = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: TT,
          submitToDoneMs: null
        }
      }
    }
    const QV = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class HV {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(TT, wT) {
        const NT = Math.min(4096, this.count + wT);
        this.samples.fill(TT, this.count, NT), this.count = NT
      }
      clear() {
        this.count = 0
      }
      take() {
        const TT = this.count;
        if (this.count = 0, TT < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const wT = this.samples.subarray(0, TT).sort(),
          NT = NT => wT[Math.min(TT - 1, Math.floor(NT * TT))];
        return {
          lagP50Ms: NT(.5),
          lagP90Ms: NT(.9)
        }
      }
    }
    class Th {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(TT) {
        "held" === TT ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const TT = this.held + this.drawn,
          wT = TT >= 60 ? this.held / TT : null;
        return this.clear(), wT
      }
    }
    class wh {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new HV, this.frames = new Th
      }
      onFrame(TT, wT, NT) {
        const dT = TT.headerWord(wr.O.Pacing),
          yT = TT.headerWord(wr.O.PacingLagUs),
          rT = (dT >>> wr.gb.LagsShift) - (this.word >>> wr.gb.LagsShift) & wr.gb.CountMask,
          xT = rT > 0 ? (yT - this.lagUs >>> 0) / rT / 1e3 : 0,
          YT = this.primed && rT <= 64 && xT <= 6e4;
        this.word = dT, this.lagUs = yT, this.primed = !0, wT && this.atDefault() && (YT && rT > 0 && this.lags.add(xT, rT), "paced" === NT ? this.frames.add("held") : "drawn" === NT && this.frames.add("drawn"))
      }
      onPeekHeld(TT) {
        TT && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & wr.gb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(TT) {
        return TT ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), QV)
      }
    }
    var Nh = NT(5487),
      dh = NT(1561),
      yh = NT(2026),
      rh = NT(7241);
    const xh = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Yh {
      constructor(TT) {
        this.deps = TT, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.hiddenAtMs = TT.startedHiddenAtMs, this.hiddenFromStart = TT.startedHiddenAtMs >= 0
      }
      visibilityChanged(TT, wT) {
        if (TT) return this.end(wT, !0), this.hiddenAtMs = wT, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const NT = wT - this.hiddenAtMs,
          dT = this.hiddenFromStart;
        this.hiddenAtMs = -1, this.hiddenFromStart = !1;
        const yT = this.deps.menuOpen(),
          rT = yT && !this.menuSeen;
        this.menuSeen ||= yT, !this.deps.sampled || NT < 1e3 || this.sent >= 5 || (this.show = {
          showMs: wT,
          hiddenMs: NT,
          startedHidden: dT,
          menuOpen: yT,
          firstMenuShow: rT,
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
      animationFrame(TT) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const wT = this.show;
        if (null !== wT) {
          if (wT.firstRafMs < 0) wT.firstRafMs = TT;
          else {
            const NT = TT - wT.lastRafMs;
            wT.firstGapMs < 0 && (wT.firstGapMs = NT), wT.longestGapMs = Math.max(wT.longestGapMs, NT)
          }
          wT.lastRafMs = TT, TT - wT.showMs >= 2e3 && this.end(TT, !1)
        }
      }
      frameRan(TT, wT) {
        const NT = this.show;
        null !== NT && ("skipped" === wT ? NT.frameSkipped = !0 : (0, rh.c)(wT) && NT.coreRenderUs < 0 && (NT.coreRenderUs = TT.headerWord(wr.O.RenderUs)))
      }
      stop() {
        var TT, wT;
        null === (TT = this.show) || void 0 === TT || null === (wT = TT.longFrames) || void 0 === wT || wT.stop(), this.show = null
      }
      end(TT, wT) {
        const NT = this.show;
        if (null === NT) return;
        this.show = null, this.sent++;
        const dT = {
          hidden_ms: Math.round(NT.hiddenMs),
          window_ms: Math.round(TT - NT.showMs)
        };
        NT.firstRafMs >= 0 && (dT.show_to_first_raf_ms = Math.round(Math.max(0, NT.firstRafMs - NT.showMs))), NT.firstGapMs >= 0 && (dT.first_gap_ms = Math.round(NT.firstGapMs), dT.longest_gap_2s_ms = Math.round(NT.longestGapMs)), null !== NT.longFrames && (dT.loaf_blocking_2s_ms = Math.round(NT.longFrames.blockingBetween(NT.showMs, Math.min(TT, NT.showMs + 2e3))), NT.longFrames.stop()), NT.coreRenderUs >= 0 && (dT.core_render_us = NT.coreRenderUs), this.deps.send({
          values: dT,
          context: {
            client: "wasm",
            renderer: xh[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== NT.lossesAtShow),
            frame_skipped: String(NT.frameSkipped),
            menu_open_at_show: String(NT.menuOpen),
            first_menu_show_this_page: String(NT.firstMenuShow),
            in_game: String(NT.inGame),
            rehid: String(wT),
            started_hidden: String(NT.startedHidden)
          }
        })
      }
    }

    function Gh() {
      var TT, wT;
      if ("undefined" === typeof PerformanceObserver || null === (TT = null === (wT = PerformanceObserver.supportedEntryTypes) || void 0 === wT ? void 0 : wT.includes("long-animation-frame")) || void 0 === TT || !TT) return null;
      const NT = [],
        dT = TT => {
          NT.push(...TT)
        },
        yT = new PerformanceObserver((TT => {
          dT(TT.getEntries())
        }));
      return yT.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(TT, wT) {
          dT(yT.takeRecords());
          let rT = 0;
          for (const dT of NT) dT.startTime + dT.duration > TT && dT.startTime < wT && (rT += dT.blockingDuration);
          return rT
        },
        stop() {
          yT.disconnect()
        }
      }
    }
    var oh = NT(37268),
      Vh = NT(42025),
      hh = NT(37266),
      mh = NT(5468),
      Wh = NT(5504);
    const Bh = {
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

    function Fh(TT) {
      return new Rh(TT)
    }
    class Rh {
      constructor(TT) {
        this.shell = TT, this.tracker = new cV.d, this.gpu = new tV, this.pacing = new wh, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new IV, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Nh.c(this.tracker, ((TT, wT, NT, dT) => {
          this.shell.mainStalled(TT, wT, NT, dT)
        }), (TT => this.shell.fn(TT))), this.showFrames = void 0, this.onVisibility = TT => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, TT.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(TT) {
          const wT = dh.thisPageLoadSampled;
          let NT = 0;
          wT && "webgpu" !== TT.backend && TT.canvas.addEventListener("webglcontextlost", (() => {
            NT++
          }));
          return new Yh({
            sampled: wT,
            backend: TT.backend,
            menuOpen: yh.u,
            inGame: () => TT.inGame(),
            renderLosses: () => NT + vV.I.inPage(),
            startedHiddenAtMs: document.hidden ? performance.now() : -1,
            longFrames: Gh,
            send: TT => {
              let {
                values: wT,
                context: NT
              } = TT;
              (0, dh.logClientMeasurement)("tab_show_frames", wT, NT)
            }
          })
        }(TT), (0, oh.e)(TT.backend, TT.canvas, TT.adapterVendor), this.tracker.start((() => !TT.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, mh.d)("wasm", (() => {
          const {
            n: wT,
            sampleCount: NT
          } = (0, Vh.d)();
          return `${TT.backend}, quality steps aim at up to ${Wh.e.target.maxFps} fps, pixel n ${wT}, msaa ${NT}`
        }), (wT => {
          wT.setLoadCounts(TT.readLoadCounts), this.frameDebug = wT
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(TT) {
        var wT;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(TT), this.tracker.onAnimationFrame(TT), null === (wT = this.frameDebug) || void 0 === wT || wT.animationFrame()
      }
      sendsWent(TT, wT, NT) {
        this.ping.onFrame(TT.headerWord(wr.O.PingSent), wT), this.sendsStartMs = wT, this.sendsEndMs = NT
      }
      frameRan(TT, wT, NT, dT) {
        var yT;
        this.ping.onFrame(TT.headerWord(wr.O.PingSent), NT);
        const rT = this.tracker;
        this.pacing.onFrame(TT, rT.isSampling(), dT);
        const xT = TT.headerWord(wr.O.TickUs) / 1e3 + (0, hr.M)();
        var YT;
        (rT.rM(xT), this.showFrames.frameRan(TT, dT), null === (yT = this.frameDebug) || void 0 === yT || yT.wasmFrame(TT, wT, NT, dT, rT.isSampling(), xT), null !== this.game) && (null === (YT = this.frameDebug) || void 0 === YT || YT.inGame());
        const GT = this.sendsStartMs >= wT ? this.sendsEndMs - this.sendsStartMs : 0,
          oT = Math.max(0, NT - wT - xT - GT);
        if ("drawn" !== dT) return void("paced" === dT ? (this.pacedCpuMs += oT, this.mainStall.paced()) : "skipped" === dT && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(wT), rT.onFrameStart(wT);
        this.gpu.onFrame(TT.headerWord(wr.O.GpuSampled), TT.headerWord(wr.O.GpuTimed), TT.headerWord(wr.O.GpuFrameUs), rT.isSampling()) && rT.onGpuSampleStarted(), rT.onFrameCpu(oT + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(wT)
      }
      framePaced() {
        var TT;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (TT = this.frameDebug) || void 0 === TT || TT.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const TT of this.timers) clearInterval(TT);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const TT = this.shell.joinedGame();
        if (TT !== this.game) {
          const NT = null === this.game;
          var wT;
          if (this.game = TT, null !== TT) null === (wT = this.frameDebug) || void 0 === wT || wT.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, NT ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== TT
      }
      countFpsFrame(TT) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = TT
        }
        this.fpsFrames++;
        const wT = TT - this.fpsSpanStartMs;
        if (!(wT < zV.c)) {
          if (!document.hidden) {
            const NT = 1e3 * this.fpsFrames / wT;
            this.firstSpanFps ??= NT, this.initialFps = this.firstSpanFps, this.fpsOverTime = NT, (0, ZV.k)(NT, TT)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = TT
        }
      }
      flush() {
        const TT = this.followGame(),
          {
            cpuFrameMs: wT,
            refreshHz: NT,
            cpuBottleneck: yT,
            frameIntervalCv: rT,
            ...xT
          } = this.tracker.snapshotAndReset(),
          YT = this.shell.inGame(),
          GT = YT && this.inGameAtLastFlush,
          oT = GT ? xT : (0, iV.e)(xT),
          VT = this.pacing.snapshotAndReset(GT);
        this.inGameAtLastFlush = YT, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const hT = this.shell.shaderPackSpotFrames(),
          mT = this.spotFramesAtLastFlush,
          BT = null !== hT && null !== mT && hT !== mT && hT > 0;
        if (this.spotFramesAtLastFlush = hT, !TT || !this.shell.canSend()) return;
        const RT = performance.now(),
          ST = (0, qV.w)((0, qV.u)(RT), this.unsentPage),
          AT = function(TT, wT, NT, yT, rT, xT, YT, GT) {
            var oT, VT, hT, mT, WT;
            let BT = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
            const FT = {},
              {
                canvas: RT
              } = TT,
              ST = (0, PV.h)({
                refreshHz: wT.refreshHz,
                msaa: TT.msaa(),
                autoMsaaOff: (0, hh.b)()
              });
            for (const AT of (0, eV.f)()) {
              const DT = AT.name;
              let MT;
              if ((0, LV.lb)(DT)) MT = (0, qV.d)(DT);
              else if ((0, qV.i)(DT)) MT = GT[DT];
              else if ((0, PV.k)(DT)) MT = ST[DT];
              else switch (DT) {
                case "fps":
                  MT = yT;
                  break;
                case "yG":
                  MT = rT;
                  break;
                case "oG":
                  MT = (0, WV.x)((0, Vh.d)().n);
                  break;
                case "VG":
                  MT = Math.max(RT.width, RT.height);
                  break;
                case "hG":
                  MT = Math.min(RT.width, RT.height);
                  break;
                case "mG":
                  MT = navigator.hardwareConcurrency || null;
                  break;
                case "WG":
                  MT = (0, oY.getWebGpuSupported)();
                  break;
                case "FG":
                  MT = null === TT.fallbackReason ? null : Bh[TT.fallbackReason];
                  break;
                case "SG":
                  MT = wT.cpuFrameMs;
                  break;
                case "AG":
                  MT = wT.refreshHz;
                  break;
                case "DG":
                  MT = wT.cpuBottleneck;
                  break;
                case "MG":
                  MT = wT.frameIntervalCv;
                  break;
                case "uG":
                  MT = wT.frameMs;
                  break;
                case "fG":
                  MT = wT.tickMs;
                  break;
                case "gG":
                  MT = wT.mainBusyShare;
                  break;
                case "eG":
                  MT = wT.mainProbeDelayMs;
                  break;
                case "kG":
                  MT = wT.longAnimationFramesPerMin;
                  break;
                case "XG":
                  MT = wT.longAnimationFrameTimeShare;
                  break;
                case "UG":
                  MT = wT.longAnimationFrameScriptShare;
                  break;
                case "lG":
                  MT = wT.framesOver50msPerMin;
                  break;
                case "bG":
                  MT = wT.framesOver100msPerMin;
                  break;
                case "LG":
                  MT = wT.gpuPassMs;
                  break;
                case "iG":
                  MT = wT.gpuSubmitToDoneMs;
                  break;
                case "cG":
                  MT = NT.lagP50Ms;
                  break;
                case "KG":
                  MT = NT.lagP90Ms;
                  break;
                case "jG":
                  MT = NT.heldShare;
                  break;
                case "ZG":
                  MT = (0, gV.j)(xT);
                  break;
                case "GG":
                  MT = YT;
                  break;
                case "PG":
                case "qG":
                case "zG":
                case "sG":
                case "aG":
                case "pG":
                case "nG":
                case "vG":
                case "JG":
                case "OG":
                case "CG":
                case "IG":
                case "tG":
                case "QG":
                case "HG":
                  MT = null;
                  break;
                case "Ro":
                  MT = (0, oY.getPlatformType)();
                  break;
                case "Ao":
                  MT = (0, oY.getGpuVendor)();
                  break;
                case "Mo":
                  MT = OV.b[TT.backend];
                  break;
                case "uo":
                  MT = (0, aV.d)();
                  break;
                case "fo":
                  MT = (0, oY.getOperatingSystem)();
                  break;
                case "ko":
                  MT = (0, oY.getTrafficSource)();
                  break;
                case "Xo":
                  MT = null !== (oT = dT.b.get("gameEntrySource")) && void 0 !== oT ? oT : EV.h;
                  break;
                case "Uo":
                  MT = null !== (VT = wT.frameLimiter) && void 0 !== VT ? VT : EV.h;
                  break;
                case "bo":
                  MT = (0, KV.g)();
                  break;
                case "eo":
                  MT = null !== (hT = (0, jV.f)()) && void 0 !== hT ? hT : EV.h;
                  break;
                case "Eo":
                  MT = (0, KV.b)(RT.width, RT.height);
                  break;
                case "co":
                  MT = (0, eV.i)(-(new Date).getTimezoneOffset());
                  break;
                case "vo":
                  MT = null !== (mT = TT.fallbackReason) && void 0 !== mT ? mT : EV.h;
                  break;
                case "Co":
                  MT = "ready";
                  break;
                case "Zo":
                  MT = (0, oY.getSoftwareRenderer)();
                  break;
                case "jo":
                  MT = (0, pV.c)();
                  break;
                case "Po":
                  MT = (0, nV.d)().replayState;
                  break;
                case "qo":
                  MT = (0, nV.d)().replaySelection;
                  break;
                case "zo":
                  MT = null !== TT.shaderPackReach() ? "true" : "false";
                  break;
                case "ao":
                  MT = JV.shaderPackPage.presetLabel(null !== TT.shaderPackReach());
                  break;
                case "po": {
                  const wT = TT.shaderPackImpl();
                  MT = null === wT ? "none" : (0, CV.d)(wT, BT);
                  break
                }
                case "Io":
                  MT = null !== (WT = TT.shaderPackReach()) && void 0 !== WT && WT.sceneDepth ? "true" : "false";
                  break;
                case "Qo": {
                  const wT = TT.shaderPackReach();
                  MT = null !== wT && void 0 !== wT && wT.sunShadow ? "all" : null !== wT && void 0 !== wT && wT.airShadow ? "air" : "none";
                  break
                }
                case "Ho":
                  MT = vV.E;
                  break;
                case "xV":
                  MT = (0, qV.k)();
                  break;
                case "YV":
                  MT = sV.e;
                  break;
                case "Ko": {
                  const wT = TT.Yq();
                  MT = null === wT ? EV.h : String(wT);
                  break
                }
                case "Jo":
                case "Oo":
                  MT = EV.h;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${DT}`)
              }
              if (void 0 === MT) throw new Error(`Metric ${DT} has no value`);
              FT[DT] = MT
            }
            return FT
          }(this.shell, {
            cpuFrameMs: wT,
            refreshHz: NT,
            cpuBottleneck: yT,
            frameIntervalCv: rT,
            ...oT
          }, VT, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), ST, BT);
        if (DT = this.shell.writeCmd, MT = WT.Bd, uT = function(TT) {
            const wT = (0, uN.d)((0, wy.k)(TT)),
              NT = new Uint8Array(FT.$d.BYTES + wT.length);
            return new DataView(NT.buffer).setUint16(0, wy.d.AnalyticsUpdate, !0), NT.set(wT, FT.$d.BYTES), NT
          }(AT), (0, Hd.c)(), !DT(FT.n.Send, MT, uT)) return this.unsentPage = ST, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var DT, MT, uT;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, gV.h), (0, qV.q)(AT, "wasm", RT)
      }
    }
    var Sh = NT(68),
      Ah = NT(1777),
      Dh = NT(4574),
      Mh = NT(1218),
      uh = NT(792),
      fh = NT(40458),
      kh = NT(7264);
    const Xh = new Set(["forward", "backward", "left", "right"].flatMap((TT => Sh.l[TT]))),
      Uh = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class lh {
      constructor(TT) {
        this.deps = TT, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(TT, wT, NT) {
        const dT = bh(TT, wT);
        !this.reported && null !== dT && this.deps.inTouchLayout() && (this.held.add(dT), this.keys.add(`${TT||"none"}/${wT}`), this.since ??= NT)
      }
      keyUp(TT, wT) {
        const NT = bh(TT, wT);
        null !== NT && this.held.delete(NT), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(TT) {
        if (this.reported || null === this.since) return;
        const wT = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === wT) return void this.releaseAll();
        if (TT - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, wT)), this.padInHold ||= this.deps.padActive(), TT - this.since < 1500) return;
        const NT = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, NT || this.stillHolds++, (NT || this.stillHolds >= 3) && (this.reported = !0, this.deps.Kh({
          moved: NT,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (NT ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function bh(TT, wT) {
      if ("" !== TT) return Xh.has(TT) ? TT : null;
      const NT = wT.toLowerCase();
      return Uh.has(NT) ? NT : null
    }

    function gh() {
      const TT = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((TT => TT ? [TT.id.slice(0, 60)] : []));
      return TT.length > 0 ? TT.join(" | ") : "none"
    }

    function eh(TT) {
      const wT = TT.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, dh.logClientLineFromEveryPage)(wT, {
        ...(0, Mh.c)(),
        client: "wasm",
        keys: TT.keys.slice(0, 120),
        holds: String(TT.holds),
        max_speed: TT.maxSpeed.toFixed(2),
        active_device: dT.b.get("activeInputDevice"),
        pads: gh().slice(0, 160),
        pad_holds: String(TT.padHolds),
        focused: String(document.hasFocus()),
        site: uh.siteUsed,
        mobile: String((0, oY.isMobile)()),
        uo: (0, aV.d)(),
        android: String((0, Dh.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Dh.h)(navigator.userAgent))
      })
    }

    function Lh(TT) {
      const wT = new lh({
        speed: () => function(TT) {
          if (null === TT || void 0 === TT || !TT.isCoreRunning || !TT.localPlayerAlive()) return null;
          const wT = TT.api.apiView;
          return Math.hypot(FT.r.localVel(wT, 0, 0), FT.r.localVel(wT, 0, 2))
        }(TT()),
        inTouchLayout: () => dT.b.get("isTouchScreen") && "inGame" === dT.b.get("gameState") && !(0, yh.u)(),
        joystickPushed: fh.f,
        padActive: Ah.j,
        Kh: eh
      });
      let NT = 0;
      const yT = () => {
          window.clearInterval(NT), NT = 0
        },
        rT = TT => {
          TT.repeat || (0, kh.f)(TT.target) || (wT.keyDown(TT.code, TT.key, performance.now()), wT.timing && 0 === NT && (NT = window.setInterval((() => {
            wT.sample(performance.now()), wT.done ? GT() : wT.timing || yT()
          }), 100)))
        },
        xT = TT => {
          wT.keyUp(TT.code, TT.key)
        },
        YT = () => {
          wT.releaseAll()
        };
      window.addEventListener("keydown", rT, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", xT, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", YT);
      const GT = () => {
        yT(), window.removeEventListener("keydown", rT, {
          capture: !0
        }), window.removeEventListener("keyup", xT, {
          capture: !0
        }), window.removeEventListener("blur", YT)
      };
      return GT
    }
    var Eh = NT(43059);

    function ih(TT, wT, NT) {
      const dT = new Map;
      return function(TT, wT, NT) {
        var dT, yT, rT, xT, YT, GT, oT;
        const VT = (0, Eh.e)(TT, wT, NT[0], NT[1], NT[2]),
          hT = VT ? null !== (dT = VT.textCell) && void 0 !== dT ? dT : VT.rect.anchor : NT,
          mT = wT(hT[0], hT[1], hT[2]);
        return {
          pos: [NT[0], NT[1], NT[2]],
          noticeboardSpan: VT && {
            width: VT.rect.width,
            height: VT.rect.height
          },
          text: null !== (yT = null === mT || void 0 === mT || null === (rT = mT.persisted) || void 0 === rT || null === (xT = rT.shared) || void 0 === xT ? void 0 : xT.text) && void 0 !== yT ? yT : "",
          textSize: null !== (YT = null === mT || void 0 === mT || null === (GT = mT.persisted) || void 0 === GT || null === (oT = GT.shared) || void 0 === oT ? void 0 : oT.textSize) && void 0 !== YT ? YT : null
        }
      }(((TT, NT, dT) => wT.mV(TT, NT, dT)), ((wT, NT, yT) => {
        const rT = `${wT},${NT},${yT}`;
        return dT.has(rT) || dT.set(rT, (0, pd.b)(TT, wT, NT, yT)), dT.get(rT)
      }), NT)
    }

    function ch(TT) {
      if (TT === Ax.b) return 0;
      const wT = (0, fx.d)(TT);
      if (void 0 !== wT && wT <= Vr.MAX_BLOCK_ID) return wT;
      const NT = (0, fx.d)(TT.split("|")[0]);
      if (void 0 !== NT && NT <= Vr.MAX_BLOCK_ID && (0, Vr.rootMetaDescOf)(NT) === TT) return NT;
      throw new Error(`Invalid block name. You sent ${TT}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Kh = NT(42018);

    function jh(TT) {
      const wT = null !== TT && 0 !== (FT.r.playerFlags(TT.api.apiView, 0) & FT.Hd.CursorAim);
      wT !== (0, Kh.o)() && (0, Kh.G)(wT, null !== TT)
    }

    function Ph(TT) {
      return (0, Ur.d)(lr.D, TT)
    }
    var qh = NT(42208);
    const zh = new class {
      constructor(TT) {
        this.importGame = TT, this.loads = new Map, this.loaded = new Map
      }
      load(TT) {
        const wT = (0, rT._b)(TT);
        if (!xT.has(wT)) return Promise.resolve(void 0);
        let NT = this.loads.get(wT);
        return NT || (NT = this.importGame(wT).then((TT => {
          const NT = TT.default;
          if ("function" !== typeof NT) throw new Error(`${wT}'s client code has no default-exported factory`);
          return this.loaded.set(wT, NT), NT
        })).catch((TT => {
          throw this.loads.delete(wT), TT
        })), this.loads.set(wT, NT)), NT
      }
      loadedFactory(TT) {
        const wT = (0, rT._b)(TT);
        if (!xT.has(wT)) return;
        const NT = this.loaded.get(wT);
        if (!NT) throw new Error(`${wT}'s client code started before it loaded`);
        return NT
      }
    }((TT => NT(53007)(`./${TT}/${TT}Client`)));
    let sh = null,
      ah = null;
    async function ph(TT) {
      sh ??= Promise.all([NT.e(126), NT.e(37)]).then((() => NT(64080))).then((TT => {
        ah = TT.createDefaultClientPlugins
      }), (TT => {
        throw sh = null, TT
      })), await Promise.all([zh.load(TT), sh])
    }

    function nh(TT) {
      TT.load(new qd(xx, new ox))
    }
    let vh = !1;
    const Jh = new WeakMap;

    function Oh(TT) {
      try {
        TT()
      } catch (wT) {
        console.error("[bloxd-wasm-client] a session-end step failed", wT)
      }
    }

    function Ch(TT, wT) {
      ! function() {
        var TT, wT;
        dx.Howler.volume();
        const NT = dx.Howler;
        null === (TT = NT._autoResume) || void 0 === TT || TT.call(NT), null === (wT = NT._autoSuspend) || void 0 === wT || wT.call(NT)
      }();
      const NT = new uT(wT.core, wT.memory, wT.audio);
      let rT;
      try {
        rT = new Lx(NT, wT.options)
      } catch (mT) {
        return TT.crash(ix.z, mT), null
      }(0, oT.f)(Ex(NT, rT));
      const xT = new Jo({
        running: TT,
        api: NT,
        core: wT.core,
        memory: wT.memory,
        staleOr: wT.staleOr,
        reportFault: wT.reportReplayFault,
        options: wT.options,
        sessionInfo: wT.sessionInfo,
        replayShaderPack: wT.replayShaderPack
      });
      (0, hr.A)();
      const hT = new Or({
        api: NT,
        tables: rT,
        sessionInfo: wT.sessionInfo,
        gameFactory: TT => zh.loadedFactory(TT),
        defaultPlugins: (TT, wT, NT, dT) => {
          if (null === ah) throw new Error("The default plugins started before they loaded");
          return ah(TT, wT, NT, dT)
        },
        serverOptions: wT.options,
        onNetEvent: TT => {
          xT.netEvent(TT), wT.onNetEvent(TT)
        },
        playSound: (TT, NT, dT, yT, rT, xT, YT) => wT.audio.playGame(TT, NT, dT, yT, rT, xT, YT),
        preloadSounds: TT => {
          wT.audio.preload(gd(TT))
        },
        onSessionEnd: () => {
          Oh(yT.l), Oh(Rx), Oh((() => {
            dT.b.set({
              openInGameMenuName: null
            })
          })), Oh((() => {
            wT.audio.endSession()
          }))
        },
        beforeWrite: wT.beforeWrite,
        beforeOp: wT.beforeOp,
        cameraScreen: Fx,
        showCameraFacing: Sx,
        reportCameraFault: wT.reportCameraFault,
        onEventOverflow: wT.onEventOverflow,
        screenBandY: GT.k,
        replayEntities: xT.entityHooks,
        hasPackModel: wT.hasPackModel,
        connectionSuspended: wT.connectionSuspended
      });
      return hT.attach(TT), Jh.set(hT, xT), tr(hT.items, wT.audio), wT.audio.preload(gd(wx)),
        function(TT) {
          TT.setClientFreeCameraGrant("isDev", !1);
          const wT = wT => {
            TT.setClientFreeCameraGrant("hasDeveloperRank", wT.playerHasRank("developer"))
          };
          Ih.set(TT, (0, YT.i)("userContextUpdated", wT))
        }(hT), vh || (vh = !0, (0, YT.i)("appManagerUpdated|openInGameMenuName", (TT => {
          !TT && (0, VT.j)().includes(VT.c) && (0, VT.l)(VT.c)
        }))), hT
    }

    function Zh(TT) {
      try {
        TT.closeGame()
      } finally {
        var wT, NT;
        null === (wT = Jh.get(TT)) || void 0 === wT || wT.stop(), Jh.delete(TT), null === (NT = Ih.get(TT)) || void 0 === NT || NT(), Ih.delete(TT)
      }
    }
    const Ih = new WeakMap
  },
  42025: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => fT,
      d: () => mT,
      f: () => DT,
      h: () => uT,
      l: () => MT,
      n: () => kT
    });
    var dT = NT(854),
      yT = NT(26),
      rT = NT(32),
      xT = NT(5499),
      YT = NT(1553),
      GT = NT(37266),
      oT = NT(955),
      VT = NT(120),
      hT = NT(846);

    function mT() {
      var TT;
      const wT = (0, xT.E)(),
        NT = function(TT, wT) {
          return {
            sampleCount: TT.antiAliasing ? 4 : 1,
            n: (0, xT.t)(TT.pixelScale, wT),
            pixelated: (0, xT.r)(TT.pixelSmoothing)
          }
        }(yT.b.get("clientEscMenuOptions"), wT);
      return NT.sampleCount > 1 && (0, GT.b)() && (NT.sampleCount = 1), NT.n = null !== (TT = (0, GT.p)()) && void 0 !== TT ? TT : NT.n, dT.i.includes((0, VT.getSoftwareRenderer)()) && (NT.sampleCount = 1, NT.n = Math.max(NT.n, (0, xT.t)(hT.p.pixelScale, wT))), NT
    }
    let WT = null,
      BT = null;
    const FT = new Set;
    let RT = null;

    function ST() {
      for (const TT of FT) TT()
    }

    function AT() {
      if (null === WT) {
        const TT = document.createElement("div");
        TT.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", TT.setAttribute("aria-hidden", "true"), document.body.append(TT), BT = TT, WT = new xT.e(TT, ST)
      }
      return WT
    }

    function DT(TT) {
      const wT = (0, xT.k)(),
        [NT, dT] = AT().size(wT);
      return (0, xT.i)(NT, dT, wT, TT.n)
    }

    function MT(TT) {
      var wT, NT, dT, yT;
      const rT = (0, xT.k)(),
        [GT, oT] = AT().size(rT);
      if (GT <= 0 || oT <= 0) return null;
      const VT = (0, xT.i)(GT, oT, rT, mT().n);
      return (0, xT.h)(TT, VT), TT.style.left = `${null!==(wT=null===(NT=RT)||void 0===NT?void 0:NT.rect.left)&&void 0!==wT?wT:0}px`, TT.style.top = `${null!==(dT=null===(yT=RT)||void 0===yT?void 0:yT.rect.top)&&void 0!==dT?dT:0}px`, (0, YT.lb)(TT.style, RT), VT
    }

    function uT(TT) {
      RT = TT, AT(), (0, YT.db)(BT.style, TT, ""), ST()
    }

    function fT(TT, wT) {
      TT.style.imageRendering = (0, xT.G)(wT.pixelated)
    }

    function kT(TT, wT) {
      const NT = (0, rT.i)("appManagerUpdated|clientEscMenuOptions", (() => {
          fT(TT, mT()), wT()
        })),
        dT = (0, GT.B)(wT),
        yT = (0, oT.s)(wT);
      return AT(), FT.add(wT), () => {
        NT(), dT(), yT(), FT.delete(wT)
      }
    }
  },
  42081: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      d: () => fT,
      e: () => VT,
      f: () => eT,
      j: () => WT,
      k: () => gT,
      n: () => bT,
      o: () => ET,
      r: () => iT,
      s: () => lT
    });
    var dT = NT(3213),
      yT = NT(5456);
    const rT = 8388608,
      xT = 65536;
    const YT = 1e3,
      GT = 3e4;
    class oT extends Error {
      constructor(TT, wT, NT) {
        super(`${"fetch"===TT?"fetching":"decoding"} ${wT} failed`, NT), this.stage = TT, this.source = wT, this.name = "ShellImageError"
      }
    }
    async function VT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.L,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return BT(await hT(TT, wT), "string" === typeof TT ? TT : null, NT)
    }
    async function hT(TT, wT) {
      if ("string" !== typeof TT) return TT;
      try {
        return await wT(TT)
      } catch (NT) {
        throw new oT("fetch", TT, {
          cause: NT
        })
      }
    }
    let mT = null;

    function WT(TT) {
      mT = TT
    }
    async function BT(TT, wT, NT) {
      const dT = mT,
        yT = null === dT ? 0 : performance.now();
      let rT, xT = 0;
      try {
        const wT = new Blob([TT.slice()], {
            type: "image/png"
          }),
          yT = createImageBitmap(wT, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: NT
          });
        xT = null === dT ? 0 : performance.now(), rT = await yT
      } catch (YT) {
        throw new oT("decode", null !== wT && void 0 !== wT ? wT : `${TT.byteLength} bytes`, {
          cause: YT
        })
      }
      if (null !== dT) try {
        dT({
          url: wT,
          bytes: TT.byteLength,
          width: rT.width,
          height: rT.height,
          startMs: yT,
          returnedMs: xT,
          resolvedMs: performance.now()
        })
      } catch (GT) {
        console.warn("an image decode listener threw", GT)
      }
      return rT
    }
    let FT = null;
    const RT = new Map;
    let ST = 1;
    const AT = new Map,
      DT = new Map,
      MT = new Map;
    let uT = null;

    function fT(TT) {
      var wT;
      if (FT = TT, null !== TT) {
        null === (wT = TT.BTT) || void 0 === wT || wT.call(TT, UT);
        for (const [wT, NT] of RT) kT(TT, wT, NT);
        RT.clear()
      }
    }

    function kT(TT, wT, NT) {
      AT.has(wT) && void 0 !== TT.ATT ? TT.ATT(wT, NT) : TT.FTT(wT, NT)
    }

    function XT(TT, wT) {
      FT ? kT(FT, TT, wT) : RT.set(TT, wT)
    }

    function UT(TT) {
      const wT = AT.get(TT);
      void 0 === wT || wT.decoding || (wT.decoding = !0, BT(wT.bytes, wT.url, wT.orientation).then((NT => {
        wT.decoding = !1, AT.get(TT) === wT ? (wT.failures = 0, XT(TT, NT)) : NT.close()
      }), (NT => {
        wT.decoding = !1, wT.failures++, 1 === wT.failures && console.warn(`shellImages: decoding image ${TT} again failed; trying again until it decodes`, NT), setTimeout((() => {
          UT(TT)
        }), Math.min(YT * 2 ** (wT.failures - 1), GT))
      })))
    }

    function lT() {
      var TT;
      return "function" === typeof(null === (TT = FT) || void 0 === TT ? void 0 : TT.RNT)
    }

    function bT(TT, wT, NT) {
      const dT = FT;
      if (void 0 === (null === dT || void 0 === dT ? void 0 : dT.RNT)) return null;
      const yT = ST++;
      return dT.RNT(yT, wT, NT, TT), yT
    }

    function gT(TT) {
      const wT = ST++;
      return XT(wT, TT), wT
    }
    async function eT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT.L,
        yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (rT && "string" === typeof wT && function() {
          if (null === uT) {
            if ("undefined" === typeof window) return !1;
            let TT = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === TT) try {
              TT = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            uT = "off" !== TT
          }
          return uT
        }()) {
        const dT = function(TT, wT, NT, dT) {
          const yT = `${NT} ${TT}`,
            rT = DT.get(yT);
          if (void 0 === rT) {
            const rT = {
              key: yT,
              holders: new Set([dT]),
              loaded: LT(TT, wT, NT, !0)
            };
            return DT.set(yT, rT), rT.loaded.then((TT => {
              MT.set(TT.id, rT)
            }), (() => {
              DT.get(yT) === rT && DT.delete(yT)
            })), rT.loaded
          }
          if (rT.holders.has(dT)) return null;
          return rT.holders.add(dT), rT.loaded.catch((() => LT(TT, wT, NT, !0)))
        }(wT, NT, yT, TT);
        if (null !== dT) return dT
      }
      return LT(wT, NT, yT, rT)
    }
    async function LT(TT, wT, NT, dT) {
      const YT = "string" === typeof TT ? TT : null,
        GT = await hT(TT, wT),
        oT = await BT(GT, YT, NT),
        {
          width: VT,
          height: mT
        } = oT,
        WT = ST++;
      return dT && VT * mT * 4 >= ((0, yT.k)() ? xT : rT) && AT.set(WT, {
        bytes: GT.slice(),
        url: YT,
        orientation: NT,
        decoding: !1,
        failures: 0
      }), XT(WT, oT), {
        id: WT,
        width: VT,
        height: mT
      }
    }

    function ET(TT, wT) {
      const NT = MT.get(wT);
      void 0 !== NT && (!NT.holders.delete(TT) || NT.holders.size > 0) || cT(wT)
    }

    function iT(TT) {
      const wT = MT.get(TT);
      void 0 !== wT && wT.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${TT} is shared: releaseHeldImage releases it once its last holder does`) : cT(TT)
    }

    function cT(TT) {
      var wT;
      const NT = MT.get(TT);
      void 0 !== NT && (MT.delete(TT), DT.get(NT.key) === NT && DT.delete(NT.key)), AT.delete(TT);
      const dT = RT.get(TT);
      if (dT) return dT.close(), void RT.delete(TT);
      null === (wT = FT) || void 0 === wT || wT.DTT(TT)
    }
  },
  36972: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      d: () => YT,
      e: () => xT,
      i: () => yT,
      j: () => dT
    });
    const dT = {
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
      yT = "/textures/dayNight/sun.png",
      rT = "/textures/dayNight/moon.png",
      xT = "/textures/dayNight/stars",
      YT = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  44061: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      h: () => rT,
      i: () => YT,
      m: () => xT,
      q: () => oT
    });
    const dT = 64,
      yT = 8e3,
      rT = 20,
      xT = 10,
      YT = 5e3,
      GT = YT + 3e3;

    function oT(TT, wT) {
      const NT = JSON.stringify(wT);
      return 0 === TT.length || TT.length > dT || NT.length > yT ? (console.error(`Not sending game message ${JSON.stringify(TT.slice(0,dT))}: its type must be 1-${dT} characters and its data's JSON at most ${yT} (${NT.length})`), null) : {
        yY: TT,
        rY: NT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);