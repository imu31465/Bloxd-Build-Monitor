export const id = 70;
export const ids = [70];
export const modules = {
  52443: (ss, Qs, fs) => {
    var Ts = {
      "./bedwars/bedwarsClient": [41333, 9],
      "./bridgeBattle/bridgeBattleClient": [41341, 10],
      "./buildAFactory2/buildAFactory2Client": [40497, 90, 87, 88, 265, 281, 11],
      "./classic/classicClient": [41348, 12],
      "./classic/smp2/smp2Client": [41356, 13],
      "./clutch/clutchClient": [41376, 14],
      "./containmentBreach/containmentBreachClient": [41382, 15],
      "./cooking/cookingClient": [41478, 16],
      "./defusal/defusalClient": [41483, 17],
      "./frontline/frontlineClient": [41491, 90, 87, 88, 18],
      "./goalRush/goalRushClient": [41515, 19],
      "./greenville/greenvilleClient": [41522, 177, 229, 20],
      "./hideseek/hideseekClient": [41560, 21],
      "./luckyBedwars/luckyBedwarsClient": [41563, 22],
      "./murderMystery/murderMysteryClient": [41568, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41574, 24],
      "./oneBlock/oneBlockClient": [41580, 25],
      "./plots/plotsClient": [41599, 26],
      "./pvpCiv/pvpCivClient": [41680, 27],
      "./secretSanta/secretSantaClient": [41687, 28],
      "./shooting/shootingClient": [41693, 288, 29],
      "./skyIslands/skyIslandsClient": [41702, 30],
      "./skyblock/skyblockClient": [40539, 90, 274, 265, 177, 257, 31],
      "./tsunami/tsunamiClient": [41710, 32]
    };

    function ws(ss) {
      if (!fs.o(Ts, ss)) return Promise.resolve().then((() => {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }));
      var Qs = Ts[ss],
        ws = Qs[0];
      return Promise.all(Qs.slice(1).map(fs.e)).then((() => fs(ws)))
    }
    ws.keys = () => Object.keys(Ts), ws.id = 52443, ss.exports = ws
  },
  38403: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      h: () => ls,
      k: () => vs,
      l: () => Fs,
      n: () => ns
    });
    var Ts = fs(649),
      ws = fs(1932),
      Ds = fs(5932);
    class Ks {
      constructor(ss, Qs) {
        this.width = ss, this.gH = Qs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Qs)
      }
      push(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this.data,
          Ts = this.next * this.width;
        for (let ws = 0; ws < this.width; ws++) fs[Ts + ws] = ss[Qs + ws];
        this.next = (this.next + 1) % this.gH, this.size = Math.min(this.size + 1, this.gH)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const fs = [],
          Ts = (this.next - this.size + this.gH) % this.gH;
        for (let ws = 0; ws < this.size; ws++) {
          const Ds = (Ts + ws) % this.gH * this.width;
          this.data[Ds + ss] >= Qs && fs.push(Array.from(this.data.subarray(Ds, Ds + this.width)))
        }
        return fs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const ls = 10,
      Fs = {
        idle: 0,
        QH: 1,
        oq: 2,
        Qm: 3,
        UM: 4
      },
      vs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Us = {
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
      Hs = 12e3,
      as = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Bs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Os = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      As = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ms = ["nowMs", "change", "count"];

    function ys(ss) {
      return "js" === ss ? Us.jsClient : Us.wasmClient
    }
    class es {
      constructor() {
        this.steps = new Ks(ls, Hs), this.events = new Ks(Bs.length, Hs), this.frames = new Ks(Os.length, Hs), this.cameraSets = new Ks(Ds.i, 256), this.changes = new Ks(Ms.length, 256)
      }
    }
    const ns = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Bs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Qs) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ys(ss)) : Qs && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Us.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new es, null !== this.startedClient && this.changeAt(this.startedAtMs, ys(this.startedClient), 1))
      }
      step(ss, Qs) {
        var fs;
        ss[Qs + 6] !== Fs.UM && (null === (fs = this.rings) || void 0 === fs || fs.steps.push(ss, Qs))
      }
      cameraSet(ss, Qs) {
        var fs;
        null === (fs = this.rings) || void 0 === fs || fs.cameraSets.push(ss, Qs)
      }
      mouseMove(ss, Qs) {
        const fs = this.rings;
        if (null === fs) return;
        const Ts = this.sample;
        Ts[0] = ss.timeStamp, Ts[1] = performance.now(), Ts[2] = ss.movementX, Ts[3] = ss.movementY, Ts[4] = Qs ? 1 : 0, fs.events.push(Ts)
      }
      frame(ss, Qs, fs, Ts) {
        const ws = this.rings;
        if (null === ws || Ts === vs.none) return;
        const Ds = this.sample;
        Ds[0] = performance.now(), Ds[1] = ss, Ds[2] = Qs, Ds[3] = fs, Ds[4] = Ts, ws.frames.push(Ds)
      }
      change(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Qs)
      }
      changeAt(ss, Qs, fs) {
        const Ts = this.rings;
        if (null === Ts) return;
        const ws = this.sample;
        ws[0] = ss, ws[1] = Qs, ws[2] = fs, Ts.changes.push(ws)
      }
      dumpText() {
        var ss, Qs;
        const fs = this.rings;
        return [`look records (${this.startedClient}): ${as.join(",")}`, ...null !== (ss = null === fs || void 0 === fs ? void 0 : fs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${Bs.join(",")}`, ...null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.events.lines()) && void 0 !== Qs ? Qs : []].join("\n")
      }
      toJson(ss, Qs) {
        var fs;
        const ws = ss - 6e4,
          Ds = this.rings,
          Ks = function(ss, Qs) {
            var fs;
            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.rows(Ts, ws)) && void 0 !== fs ? fs : [];
            return {
              columns: Qs,
              fromMs: 0 === Ds.length ? null : Ds[0][Ts],
              rows: Ds
            }
          };
        return {
          version: Ts.d,
          client: null !== (fs = this.startedClient) && void 0 !== fs ? fs : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ss,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          SM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qs,
          outcomes: Fs,
          frameKinds: vs,
          changes: Us,
          lookSteps: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.steps, as),
          mouseMoves: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.events, Bs, 1),
          frames: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.frames, Os),
          cameraSets: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.cameraSets, As),
          pageChanges: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.changes, Ms)
        }
      }
      save(ss) {
        const Qs = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ws.c)(new Blob([Qs], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41108: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs,
      g: () => Fs
    });
    const Ts = "Plugin|RankBenefits|Popup",
      ws = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      Ds = 32;

    function Ks(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Qs,
        titleKey: fs,
        textKey: Ts,
        params: Ks,
        lapsed: ls,
        textKeyNoPurchase: Fs,
        details: vs,
        onlyWhereSold: Us
      } = ss;
      if (Hs = Qs, !ws.includes(Hs) || "string" !== typeof fs || "string" !== typeof Ts || "boolean" !== typeof ls) return null;
      var Hs;
      const as = {};
      if ("object" === typeof Ks && null !== Ks)
        for (const [ws, Ds] of Object.entries(Ks)) "string" !== typeof Ds && "number" !== typeof Ds || (as[ws] = Ds);
      const Bs = Array.isArray(vs) ? vs.filter((ss => "string" === typeof ss)).slice(0, Ds) : [];
      return {
        benefit: Qs,
        titleKey: fs,
        textKey: Ts,
        params: as,
        lapsed: ls,
        ..."string" === typeof Fs ? {
          textKeyNoPurchase: Fs
        } : {},
        ...Bs.length > 0 ? {
          details: Bs
        } : {},
        ...!0 === Us ? {
          onlyWhereSold: Us
        } : {}
      }
    }
    var ls = fs(28);

    function Fs(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function vs(ss, Qs) {
      if ("refetchCode" !== ss)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
          if (ss !== Ts) Promise.all([fs.e(123), fs.e(124), fs.e(119), fs.e(121), fs.e(256)]).then((() => fs(54585))).then((fs => {
            let {
              runClientGameMessage: Ts
            } = fs;
            Ts(ss, Qs)
          })).catch((Qs => {
            console.error(`Game message ${ss} failed`, Qs)
          }));
          else {
            const Ts = Ks(Qs);
            if (null === Ts) return;
            Promise.all([fs.e(228), fs.e(628)]).then((() => fs(54580))).then((ss => {
              let {
                openRankBenefitPopup: Qs
              } = ss;
              Qs(Ts)
            })).catch((Qs => {
              console.error(`Game message ${ss} failed`, Qs)
            }))
          }
      else ls.k.oU("showPetUi", Qs);
      else ls.k.oU("refetchCode")
    }
  },
  10266: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks,
      h: () => ls,
      l: () => Fs
    });
    var Ts = fs(28);
    const ws = "touchSprintChanged";
    let Ds = !0;

    function Ks() {
      return Ds
    }

    function ls(ss) {
      ss !== Ds && (Ds = ss, Ts.k.oU(ws, ss))
    }

    function Fs(ss, Qs) {
      return null !== ss && null !== Qs && ss > Qs
    }
  },
  52438: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => ws
    });
    const Ts = ["recording", "freecam", "keyframe"];

    function ws() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  35656: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      c: () => Fs
    });
    var Ts = fs(20);
    const ws = 24,
      Ds = "farNametags",
      Ks = 1e5;

    function ls() {
      var ss;
      return null === (ss = Ts.d.get("showDistantNametags")) || void 0 === ss || ss
    }

    function Fs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Ds),
          Qs = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Qs) && Qs >= 0 ? Math.min(Qs, Ks) : null
      }()) && void 0 !== ss ? ss : ls() ? 0 : ws
    }
  },
  44087: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      blockIdOf: () => vv.e,
      clearWasmCameraScreen: () => hw,
      creativeItemIds: () => GT.creativeItemIds,
      decodeMapSettings: () => av,
      drainTextRerasters: () => QF.d,
      enchantmentPerksOf: () => GT.enchantmentPerksOf,
      endGameHost: () => jv,
      followCursorAim: () => Hv,
      followMenuPrefs: () => kD,
      loadAudio: () => ev,
      loadClientGame: () => yv,
      loadTextIcons: () => QF.e,
      rasterText: () => sF.g,
      readBoardToEdit: () => Fv,
      readDrawCensus: () => Bv.g,
      setTextHost: () => QF.i,
      setTextLocalPlayer: () => QF.k,
      showInCreativeInvenOf: () => GT.showInCreativeInvenOf,
      startGameHost: () => Gv,
      startShellAnalytics: () => Dv,
      startSkyFeed: () => jF,
      textChanged: () => QF.q,
      warmText: () => sF.i,
      wasmCameraScreen: () => kw
    });
    fs(38595);
    var Ts = fs(20),
      ws = fs(38802),
      Ds = fs(41239),
      Ks = fs(28),
      ls = fs(4889),
      Fs = fs(38793),
      vs = fs(1369),
      Us = fs(632),
      Hs = fs(40242),
      as = fs(5926),
      Bs = fs(38240),
      Os = fs(42973);
    const As = Os.Hb / 4,
      Ms = Os.o.PlaySound,
      ys = Os.o.SoundReset,
      es = as.R.ReplayFailed,
      ns = as.R.RecorderEvent;
    class Ns {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ss, this.memory = Qs, this.audio = fs, this.serverIds = new Int32Array(256).fill(Os.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Os.s.BYTES)), this.renderPtr = 0, this.gH = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Os.X(ss, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.ZKs(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ss, Qs) {
        const fs = this.eventView();
        return new Uint8Array(fs.buffer, fs.byteOffset + ss, Qs)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Os.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return Os.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ss = this.apiView,
          Qs = Os.s.entRenderPtr(ss, 0),
          fs = Os.s.entVisPtr(ss, 0),
          Ts = Os.s.entCapacity(ss, 0);
        if (Qs !== this.renderPtr || fs !== this.visPtr || Ts !== this.gH || this.renderBuffer !== this.buffer) {
          this.renderPtr = Qs, this.visPtr = fs, this.gH = Ts, this.renderBuffer = this.buffer;
          const ss = this.memoryView(Float32Array, Qs, Ts * As, "the render array"),
            ws = this.memoryView(Uint8Array, fs, Ts, "the visibility array");
          this.renderCapacity = ss && ws ? Ts : 0, this.render = ss && ws ? ss : new Float32Array(0), this.vis = ss && ws ? ws : new Uint8Array(0)
        }
      }
      memoryView(ss, Qs, fs, Ts) {
        try {
          return (0, Bs.t)(ss, this.memory().buffer, Qs, fs, Ts)
        } catch (ws) {
          return this.keepCorruption(ws), null
        }
      }
      memoryData(ss, Qs, fs, Ts) {
        try {
          return (0, Bs.g)(this.memory().buffer, ss, Qs, fs, Ts)
        } catch (ws) {
          return this.keepCorruption(ws), null
        }
      }
      scratchData(ss, Qs) {
        const fs = this.scratch(),
          Ts = this.scratchView;
        return (null === Ts || void 0 === Ts ? void 0 : Ts.buffer) === this.memory().buffer && Ts.byteOffset === fs && Ts.byteLength >= ss ? Ts : (this.scratchView = this.memoryData(fs, ss, 8, Qs), this.scratchView)
      }
      reportCorruption(ss) {
        this.keepCorruption(new Bs.d(ss))
      }
      keepCorruption(ss) {
        if (!(ss instanceof Bs.d)) throw ss;
        this.corruption ??= ss
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ss, Qs, fs) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Ts,
          len: ws
        } = ss;
        this.eventsPtr = Ts, this.eventsLen = ws, this.eventsBuffer = null;
        const Ds = this.eventView();
        for (let vs = 0; vs < ws;) {
          const ss = Ds.getUint32(vs, !0),
            fs = 65535 & ss,
            Ts = ss >>> 16,
            ws = vs + as.O;
          if (fs === Os.o.EntitySpawned) {
            var Ks;
            if (Ts !== Os.Mb.BYTES) throw hs(fs, vs, Ts);
            const ss = Os.Mb.serverId(Ds, ws);
            this.spawned(ss, Os.Mb.index(Ds, ws), Os.Mb.kind(Ds, ws)), null === (Ks = Qs.entityAdded) || void 0 === Ks || Ks.call(Qs, ss)
          } else if ((fs === Os.o.ChunkSlot || fs === Os.o.EntityInfoChanged) && !(0, Os.ce)(fs, Ds, ws, Ts, Qs)) throw hs(fs, vs, Ts);
          vs = ws + (0, as.Ne)(Ts)
        }
        try {
          var ls;
          null === (ls = Qs.afterPrescan) || void 0 === ls || ls.call(Qs), this.throwCorruption(), !fs() && this.dispatch(ss, Qs, fs) && (this.throwCorruption(), this.applyListener(), Qs.afterWalk(ss.kind)), this.throwCorruption()
        } catch (Fs) {
          throw Fs instanceof Bs.d && (this.corruption ??= Fs), Fs
        } finally {
          fs() || null !== this.corruption || this.applyDespawns(ws, Qs)
        }
      }
      applyDespawns(ss, Qs) {
        const fs = this.eventView();
        for (let ws = 0; ws < ss;) {
          const ss = fs.getUint32(ws, !0),
            Ds = ws + as.O;
          if ((65535 & ss) === Os.o.EntityDespawned && ss >>> 16 === Os.Mb.BYTES) {
            const ss = Os.Mb.serverId(fs, Ds);
            var Ts;
            if (this.despawned(ss, Os.Mb.index(fs, Ds))) null === (Ts = Qs.entityRemoved) || void 0 === Ts || Ts.call(Qs, ss)
          }
          ws = Ds + (0, as.Ne)(ss >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ss, Qs, fs) {
        const {
          len: Ts,
          net: ws,
          netOffsets: Ds
        } = ss;
        let Ks = this.eventView(),
          ls = 0;
        for (let Cs = 0; Cs < Ts;) {
          const ss = Ks.getUint32(Cs, !0),
            Ts = 65535 & ss,
            Zs = ss >>> 16,
            Ls = Cs + as.O;
          let ds = !1;
          if (ls < ws.length && Ds[ls] === Cs) Qs.netEvent(ws[ls]), ls++, ds = !0;
          else if (Ts === as.R.LocalPlayerBound) {
            var Fs;
            if (Zs !== as.Hb) throw hs(Ts, Cs, Zs);
            null === (Fs = Qs.localPlayerBound) || void 0 === Fs || Fs.call(Qs, Ks.getInt32(Ls, !0)), ds = !0
          } else if (Ts === as.R.LocalHurt) {
            var vs;
            if (Zs !== as.Gb) throw hs(Ts, Cs, Zs);
            null === (vs = Qs.localHurt) || void 0 === vs || vs.call(Qs, Ks.getInt32(Ls, !0), Ks.getFloat32(Ls + 4, !0), Ks.getUint32(Ls + 8, !0)), ds = !0
          } else if (Ts === as.R.AttackHit) {
            var Us;
            if (Zs !== as.b) throw hs(Ts, Cs, Zs);
            const ss = Ks.getFloat32(Ls, !0),
              fs = Ks.getFloat32(Ls + 4, !0),
              ws = Ks.getFloat32(Ls + 8, !0),
              Ds = Ks.getUint32(Ls + 12, !0);
            null === (Us = Qs.attackHit) || void 0 === Us || Us.call(Qs, ss, fs, ws, 0 !== (Ds & as.i.Crit), 0 !== (Ds & as.i.HitSelf))
          } else if (Ts === as.R.PhysicsType) {
            var Hs;
            if (Zs !== as.kc) throw hs(Ts, Cs, Zs);
            null === (Hs = Qs.physicsType) || void 0 === Hs || Hs.call(Qs, Ks.getUint32(Ls, !0), Ks.getInt32(Ls + 4, !0)), ds = !0
          } else if (Ts === as.R.VehicleEffect) {
            var Bs;
            const ss = ks(Ks, Ls, Zs);
            if (null === ss) throw hs(Ts, Cs, Zs);
            null === (Bs = Qs.vehicleEffect) || void 0 === Bs || Bs.call(Qs, ss.op, ss.name, ss.icon, ss.level, ss.durationMs), ds = !0
          } else if (Ts === as.R.ZoomChanged) {
            var As;
            if (Zs !== as.re) throw hs(Ts, Cs, Zs);
            null === (As = Qs.zoomChanged) || void 0 === As || As.call(Qs, Ks.getFloat32(Ls, !0), Ks.getUint8(Ls + 4)), ds = !0
          } else if (Ts === as.R.ZoomDisabled) {
            var Ns;
            if (0 !== Zs) throw hs(Ts, Cs, Zs);
            null === (Ns = Qs.zoomDisabled) || void 0 === Ns || Ns.call(Qs), ds = !0
          } else if (Ts === as.R.BhopDisabled) {
            var cs;
            if (0 !== Zs) throw hs(Ts, Cs, Zs);
            null === (cs = Qs.bhopDisabled) || void 0 === cs || cs.call(Qs), ds = !0
          } else if (Ts === as.R.GameCamera) {
            var Gs;
            null === (Gs = Qs.gameCamera) || void 0 === Gs || Gs.call(Qs, new Uint8Array(Ks.buffer, Ks.byteOffset + Ls, Zs).slice()), ds = !0
          } else if (Ts === Os.o.ChunkSlot || Ts === Os.o.EntityInfoChanged);
          else if (Ts >= Ms && Ts <= ys) {
            if (this.audio && !this.audio.onAudioEvent(Ts, Ks, Ls, Zs)) throw hs(Ts, Cs, Zs)
          } else if (Ts >= es && Ts <= ns) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Ts, Ks, Ls, Zs)) throw hs(Ts, Cs, Zs);
              ds = !0
            }
          } else if (Ts >= Os.jd && Ts <= Os.kd && Ts !== as.R.EnvLighting) {
            if (!(0, Os.ce)(Ts, Ks, Ls, Zs, Qs)) throw hs(Ts, Cs, Zs);
            ds = !0
          }
          if (ds) {
            if (fs()) return !1;
            Ks = this.eventView()
          }
          Cs = Ls + (0, as.Ne)(Zs)
        }
        return !fs()
      }
      applyListener() {
        var ss;
        if (!this.audio) return;
        const Qs = Os.s.audioViewPtr(this.apiView, 0),
          fs = this.memory().buffer;
        let Ts = this.audioView;
        (null === (ss = Ts) || void 0 === ss ? void 0 : ss.buffer) === fs && Ts.byteOffset === Qs || (Ts = (0, Bs.g)(fs, Qs, Os.w.BYTES, 8, "the audio view"), this.audioView = Ts), Ts && this.audio.applyListener(Ts)
      }
      indexOf(ss) {
        return this.indexById.get("number" === typeof ss ? ss : +ss)
      }
      isLocal(ss) {
        return ss !== Os.Qc && ss === Os.s.localId(this.apiView, 0)
      }
      oN(ss) {
        const Qs = [0, 0, 0];
        return this.readPosition("number" === typeof ss ? ss : +ss, Qs) ? Qs : null
      }
      readPosition(ss, Qs) {
        const fs = this.apiView;
        if (void 0 !== this.indexById.get(ss) && this.isLocal(ss)) {
          for (let ss = 0; ss < 3; ss++) Qs[ss] = Os.s.localPos(fs, 0, ss);
          return !0
        }
        return this.readDrawnPosition(ss, Qs)
      }
      readDrawnPosition(ss, Qs) {
        const fs = this.apiView,
          Ts = this.indexById.get(ss);
        if (void 0 === Ts || Ts >= this.renderCapacity) return Qs[0] = Qs[1] = Qs[2] = NaN, !1;
        const ws = Ts * As;
        for (let Ds = 0; Ds < 3; Ds++) Qs[Ds] = this.render[ws + Ds] + Os.s.origin(fs, 0, Ds);
        return !0
      }
      checkValid(ss) {
        return void 0 !== this.indexOf(ss)
      }
      isAlive(ss) {
        const Qs = this.indexOf(ss);
        if (void 0 === Qs) return null;
        if (this.ensureViews(), Qs >= this.renderCapacity) return null;
        const fs = this.vis[Qs];
        return 0 === fs ? null : 0 !== (fs & Os.ae.Alive)
      }
      getEntityType(ss) {
        const Qs = this.indexOf(ss);
        return void 0 === Qs ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : Gs(this.kinds[Qs])
      }
      spawned(ss, Qs, fs) {
        if (Qs >= 1048576) throw new Bs.d(`entity ${ss} spawned at index ${Qs}`);
        this.ensureIndex(Qs), this.serverIds[Qs] === ss && null !== this.idStr[Qs] || (this.idStr[Qs] = String(ss)), this.serverIds[Qs] = ss, this.kinds[Qs] = fs, this.indexById.set(ss, Qs)
      }
      despawned(ss, Qs) {
        let fs = !1;
        return this.indexById.get(ss) === Qs && (this.indexById.delete(ss), fs = !0), Qs < this.serverIds.length && this.serverIds[Qs] === ss && (this.serverIds[Qs] = Os.Qc, this.kinds[Qs] = 0, this.idStr[Qs] = null), fs
      }
      ensureIndex(ss) {
        const Qs = this.serverIds.length;
        if (ss < Qs) return;
        let fs = 2 * Qs;
        for (; fs <= ss;) fs *= 2;
        const Ts = new Int32Array(fs).fill(Os.Qc);
        Ts.set(this.serverIds), this.serverIds = Ts;
        const ws = new Uint16Array(fs);
        ws.set(this.kinds), this.kinds = ws;
        for (let Ds = Qs; Ds < fs; Ds++) this.idStr.push(null)
      }
      eventView() {
        const ss = this.memory().buffer;
        return ss !== this.eventsBuffer && (this.eventsBuffer = ss, this.events = new DataView(ss, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ss = this.memory().buffer;
        this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.hDs()), this.view = new DataView(ss, this.viewPtr, Os.s.BYTES), this.rereadDirectory()
      }
    }

    function cs(ss) {
      return ss >>> Os.c === Os.p.Item
    }

    function Gs(ss) {
      var Qs, fs;
      const Ts = ss & Os.f;
      switch (ss >>> Os.c) {
        case Os.p.Lifeform:
          return null !== (Qs = Us.j[Ts]) && void 0 !== Qs ? Qs : null;
        case Os.p.Throwable:
          return null !== (fs = Hs.p[Ts]) && void 0 !== fs ? fs : null;
        case Os.p.Mesh:
          return "Mesh";
        case Os.p.Audio:
          return "AudioEntity";
        case Os.p.Item:
          return "Item";
        default:
          return null
      }
    }
    const Cs = new TextDecoder;

    function ks(ss, Qs, fs) {
      if (fs < as.Qd.HEAD_BYTES) return null;
      const Ts = ss.getUint32(Qs, !0),
        ws = ss.getUint32(Qs + 20, !0),
        Ds = ss.getUint32(Qs + 24, !0),
        Ks = as.Qd.HEAD_BYTES + (0, as.Ne)(ws);
      if (Ts !== as.Qd.UPDATE && Ts !== as.Qd.REMOVE || ws > fs || Ks + Ds > fs) return null;
      const ls = (fs, Ts) => Cs.decode(new Uint8Array(ss.buffer, ss.byteOffset + Qs + fs, Ts)),
        Fs = ss.getFloat64(Qs + 12, !0);
      return {
        op: Ts,
        level: ss.getFloat64(Qs + 4, !0),
        durationMs: Number.isNaN(Fs) ? null : Fs,
        name: ls(as.Qd.HEAD_BYTES, ws),
        icon: ls(Ks, Ds)
      }
    }

    function hs(ss, Qs, fs) {
      return new Bs.d(`event ${ss} at ${Qs} of ${fs} bytes`)
    }
    var Zs = fs(7623),
      Ls = fs(351),
      ds = fs(1303),
      ts = fs(41237),
      rs = fs(41108),
      us = fs(2160),
      Is = fs(43249),
      ps = fs(2110),
      xs = fs(38725),
      qs = fs(41273),
      ms = fs(41260),
      is = fs(41246),
      Vs = fs(43005),
      Es = fs(3487),
      zs = fs(41265);

    function Ys(ss) {
      if (!(0, zs.e)(ss)) return null;
      const Qs = Number(ss);
      return (0 | Qs) === Qs ? Qs : null
    }
    class gs {
      constructor(ss) {
        this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, is.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.MD = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Os.Qc, this.localName = String(Os.Qc)
      }
      readView() {
        this.defaultPoseRead = !1, this.MD = null;
        const ss = this.api.queries.directorView() >= Os.yb.BYTES ? this.api.scratchData(Os.yb.BYTES, "the director's view") : null;
        null !== ss && (this.defaultFov = (0, ps.s)(Os.yb.fov(ss, 0)), this.baseFov = (0, ps.s)(Os.yb.baseFov(ss, 0)), this.aspect = Os.yb.aspect(ss, 0), this.bodyHeading = Os.yb.bodyHeading(ss, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ss) {
        this.viewHeading = ss
      }
      get localPlayerId() {
        const ss = Os.s.localId(this.api.apiView, 0);
        return ss !== this.localId && (this.localId = ss, this.localName = String(ss)), this.localName
      }
      getEntityPosition(ss) {
        return this.readEntity(ss) ? this.entityFeet : null
      }
      getEntityAimPoint(ss) {
        return this.readEntity(ss) ? this.entityAim : null
      }
      getEntityHeading(ss) {
        const Qs = Ys(ss);
        if (null === Qs) return null;
        const fs = Os.s.localId(this.api.apiView, 0);
        return Qs === fs && fs !== Os.Qc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
      }
      getEntityPitch(ss) {
        return this.readEntity(ss) ? this.entityPitch : null
      }
      getEntityLookHeading(ss) {
        return this.readEntity(ss) ? this.entityLookHeading : null
      }
      raycastTerrain(ss, Qs, fs) {
        const Ts = this.api.queries.cameraSweep(ss[0], ss[1], ss[2], Qs[0], Qs[1], Qs[2], fs);
        return Ts < fs - 1e-6 ? Ts : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ss = this.defaultPose;
        ss.fov = this.defaultFov;
        const Qs = this.api.queries.directorDefaultPose() >= Os.qb.BYTES ? this.api.scratchData(Os.qb.BYTES, "the director's default pose") : null;
        if (null === Qs) return ss;
        for (let fs = 0; fs < 3; fs++) ss.position[fs] = Os.qb.eye(Qs, 0, fs);
        return ss.heading = Os.qb.heading(Qs, 0), ss.pitch = Os.qb.pitch(Qs, 0), ss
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
      readEntity(ss) {
        const Qs = Ys(ss);
        if (null === Qs) return !1;
        if (Qs === this.MD) return this.entityLive;
        this.MD = Qs;
        const fs = this.api.queries.directorEntity(Qs) >= Os.sb.BYTES ? this.api.scratchData(Os.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== fs, null === fs) return !1;
        for (let Ds = 0; Ds < 3; Ds++) this.entityFeet[Ds] = Os.sb.feet(fs, 0, Ds), this.entityAim[Ds] = this.entityFeet[Ds];
        this.entityAim[1] += Os.sb.eyeHeight(fs, 0), this.entityHeading = Os.sb.heading(fs, 0);
        const Ts = Os.sb.pitch(fs, 0);
        this.entityPitch = Number.isNaN(Ts) ? null : Ts;
        const ws = Os.sb.lookHeading(fs, 0);
        return this.entityLookHeading = Number.isNaN(ws) ? null : ws, !0
      }
    }
    const bs = {
        mode: "default"
      },
      Ws = {
        show: () => {},
        clear: () => {}
      };

    function Xs() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Rs {
      constructor(ss) {
        this.options = ss, this.tH = void 0, this.director = void 0, this.latest = bs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Qq: 0,
          wq: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Os.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.SA = new Int32Array(3 * Os.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Os.Id), this.tH = new gs(ss.api), this.director = new ms.c(this.tH)
      }
      settingsChanged(ss) {
        let Qs = bs;
        if (ss.length > 0) try {
          Qs = (0, Vs.b)(ss)
        } catch {}
        this.latest = Qs, this.pending = Qs
      }
      call(ss, Qs, fs, Ts, ws, Ds) {
        var Ks, ls;
        this.holding = !1;
        const Fs = this.answeredPose && 0 === (Ts & Os.ub.Held);
        let vs;
        try {
          vs = this.answer(ss, Qs, fs, Ts, ws, Ds), this.threw = !1
        } catch (Us) {
          this.options.reportError(Us);
          vs = !this.threw && this.answeredPose && !Fs ? this.sendLastPose() : Os.ob.None, this.threw = !0
        }
        return this.answeredPose = vs !== Os.ob.None, this.holding = this.answeredPose && !Fs, null === (Ks = (ls = this.options).showFacing) || void 0 === Ks || Ks.call(ls, this.holding ? this.facing : null), vs
      }
      holdsView() {
        return this.holding
      }
      answer(ss, Qs, fs, Ts, ws, Ds) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          tH: Ks
        } = this;
        Ks.readView();
        if (0 !== (Ts & Os.ub.Held) || Ks.setViewHeading((0, xs.z)(Ks.bodyHeading)), void 0 !== this.pending) {
          const ss = this.pending;
          this.pending = void 0, this.director.setSettings(ss), this.syncShownSettings()
        }
        this.readLook((0, Es.f)(Qs), (0, Es.f)(fs), Ts, (0, Es.f)(ws), (0, Es.f)(Ds));
        const ls = this.director.update(ss / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ls) return Os.ob.None;
        const Fs = this.lastPose;
        return (0, is.g)(ls.position, Fs.position), Fs.heading = (0, xs.z)(ls.heading), Fs.pitch = (0, xs.h)(ls.pitch), Fs.fovRadians = (0, ps.f)(ls.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Os.ob.Pose;
        switch (this.facing) {
          case "camera":
            return Os.ob.FaceCamera;
          case "cursor":
            return Os.ob.FaceCursor;
          default:
            return Os.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ss,
          heading: Qs,
          pitch: fs,
          fovRadians: Ts
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], Qs, fs, Ts) ? Os.ob.None : this.lastAnswer
      }
      afterFrame(ss) {
        ss ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = bs, this.idle()
      }
      restart() {
        const ss = this.holding;
        this.idle(), this.holding = ss
      }
      idle() {
        var ss, Qs;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ms.c(this.tH), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss = (Qs = this.options).showFacing) || void 0 === ss || ss.call(Qs, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ss = this.director.getSettings();
        if (ss === this.shownSettings) return;
        this.shownSettings = ss;
        const Qs = (0, qs.c)(ss);
        this.facing = Qs.facing, this.mouseTurns = Qs.mouseTurns
      }
      readLook(ss, Qs, fs, Ts, ws) {
        const Ds = this.look,
          Ks = 0 !== (fs & Os.ub.LookPointed);
        if (null === this.mouseTurns && !Ks) return Ds.Qq = 0, Ds.wq = 0, void(Ds.pointedAt = void 0);
        let ls;
        Ks && (this.pointedAt.heading = Ts, this.pointedAt.pitch = ws, ls = this.pointedAt);
        const {
          tH: Fs
        } = this;
        Fs.setViewHeading((0, qs.b)(Fs.getViewHeading(), ss, Qs, ls, "look" === this.mouseTurns, Ds))
      }
      writeCentres(ss) {
        const Qs = this.next,
          fs = Math.min(ss.length, Os.Id);
        for (let Ts = 0; Ts < fs; Ts++)
          for (let fs = 0; fs < 3; fs++) Qs[3 * Ts + fs] = Math.floor(ss[Ts][fs] / Os.F);
        this.setCentres(fs)
      }
      setCentres(ss) {
        const {
          SA: Qs,
          next: fs
        } = this;
        let Ts = ss === this.centresLen;
        for (let ws = 0; Ts && ws < 3 * ss; ws++) Ts = Qs[ws] === fs[ws];
        Ts || (Qs.fill(0), Qs.set(fs.subarray(0, 3 * ss)), this.centresLen = ss, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ss = this.options.cmd();
        null !== ss && (0, Os.uf)(ss, 0, this.SA, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ss, Qs, fs;
        return null !== (ss = null === (Qs = (fs = this.options).screen) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : Ws
      }
      hidden() {
        var ss;
        return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : Xs)()
      }
      now() {
        var ss, Qs, fs;
        return null !== (ss = null === (Qs = (fs = this.options).now) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : performance.now()
      }
    }
    var Ps = fs(41192),
      os = fs(38249);
    const Ss = Os.F * Os.F * Os.F,
      sQ = Math.log2(Os.F),
      QQ = Os.F - 1,
      fQ = 65535,
      TQ = Os.T.BYTES / 4,
      wQ = new Uint16Array(Ss);

    function DQ(ss, Qs, fs) {
      return ss * Os.F * Os.F + Qs * Os.F + fs
    }
    class KQ {
      constructor(ss) {
        this.chunk = ss
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ss, Qs, fs) {
        return DQ(ss, Qs, fs)
      }
    }
    class lQ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class FQ {
      constructor(ss, Qs, fs, Ts) {
        this.table = ss, this.slot = Qs, this.generation = fs, this.epoch = Ts, this.Wa = new KQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wQ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get WO() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get EB() {
        const ss = this.gameVoxels(),
          Qs = this.layers ??= new Uint16Array(Os.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let fs = 0; 0 !== this.staleLayers; fs++) {
          const Ts = 1 << fs;
          0 !== (this.staleLayers & Ts) && (this.staleLayers &= ~Ts, Qs[fs] = vQ(ss, fs))
        }
        return Qs
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ss = this.voxelData(),
          Qs = this.writes;
        if (null === Qs || 0 === Qs.ids.size) return ss;
        if (Qs.from !== ss) {
          const fs = Qs.patched ??= new Uint16Array(Ss);
          fs.set(ss);
          for (const [ss, Ts] of Qs.ids) fs[ss] = Ts;
          Qs.from = ss
        }
        return Qs.patched
      }
      written(ss) {
        var Qs;
        return null === (Qs = this.writes) || void 0 === Qs ? void 0 : Qs.ids.get(ss)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ss, Qs, fs) {
        const Ts = this.writes ??= new lQ;
        Ts.ids.set(ss, Qs), fs && Ts.cleared.add(ss), null !== Ts.from && (Ts.patched[ss] = Qs);
        const ws = 1 << (ss >> sQ & QQ);
        Ts.layers |= ws, this.staleLayers |= ws, this.writeCount++
      }
      clearWrites() {
        const ss = this.writes;
        null !== ss && (this.staleLayers |= ss.layers, ss.ids.clear(), ss.cleared.clear(), ss.layers = 0, ss.from = null)
      }
      dataCleared(ss) {
        var Qs;
        return !0 === (null === (Qs = this.writes) || void 0 === Qs ? void 0 : Qs.cleared.has(ss))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ss = this.table.slotWords(),
          Qs = this.slot * TQ;
        if (this.epoch !== this.table.epoch || Qs + TQ > ss.length || 0 === ss[Qs + 3] || ss[Qs + 2] !== this.generation) return this.data = wQ, this.dataPtr = 0, wQ;
        this.version = ss[Qs + 1];
        const fs = ss[Qs + 0],
          Ts = ss.buffer;
        return fs === this.dataPtr && Ts === this.dataBuffer || (this.dataPtr = fs, this.dataBuffer = Ts, this.data = this.table.voxelsAt(Ts, fs)), this.data
      }
    }

    function vQ(ss, Qs) {
      const fs = ss[Qs * Os.F];
      for (let Ts = 0; Ts < Os.F; Ts++) {
        const ws = DQ(Ts, Qs, 0);
        for (let Qs = 0; Qs < Os.F; Qs++)
          if (ss[ws + Qs] !== fs) return fQ
      }
      return fs
    }
    const UQ = new Uint32Array(0);

    function HQ(ss, Qs, fs) {
      return DQ(ss & QQ, Qs & QQ, fs & QQ)
    }
    class aQ {
      constructor(ss, Qs) {
        this.memory = ss, this.apiView = Qs, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = UQ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = UQ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ss, Qs, fs, Ts, ws, Ds) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ds === Os.U.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Ds !== Os.U.Stored && Ds !== Os.U.Unloaded) throw new Bs.d(`ChunkSlot flags ${Ds}`);
        const Ks = (0, os.e)(ss, Qs, fs);
        if (Ks < 0) return;
        if (Ds === Os.U.Unloaded) return void this.chunks.delete(Ks);
        const ls = this.chunks.get(Ks);
        (null === ls || void 0 === ls ? void 0 : ls.slot) === Ts && ls.generation === ws || this.chunks.set(Ks, new FQ(this, Ts, ws, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ss = this.apiView(),
          Qs = Os.s.chunkSlotsPtr(ss, 0),
          fs = Os.s.chunkSlotsLen(ss, 0);
        Qs === this.slotsPtr && fs === this.slotsLen || (this.slotsPtr = Qs, this.slotsLen = fs, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ss = this.apiView(),
          Qs = Os.s.walkThroughPtr(ss, 0),
          fs = Os.s.walkThroughLen(ss, 0);
        Qs === this.walkPtr && fs === this.walkLen || (this.walkPtr = Qs, this.walkLen = fs, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ss of this.written) ss.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ss = this.memory().buffer;
        var Qs;
        ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== Qs ? Qs : UQ);
        return this.slots
      }
      voxelsAt(ss, Qs) {
        try {
          var fs;
          return null !== (fs = (0, Bs.t)(Uint16Array, ss, Qs, Ss, "a chunk's voxels")) && void 0 !== fs ? fs : wQ
        } catch (Ts) {
          if (!(Ts instanceof Bs.d)) throw Ts;
          return this.corruption ??= Ts, wQ
        }
      }
      chunk(ss, Qs, fs) {
        var Ts;
        return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
      }
      isLoaded(ss, Qs, fs) {
        return void 0 !== this.chunkAt(Math.floor(ss), Math.floor(Qs), Math.floor(fs))
      }
      hl(ss, Qs, fs) {
        var Ts;
        const ws = Math.floor(ss),
          Ds = Math.floor(Qs),
          Ks = Math.floor(fs),
          ls = this.chunkAt(ws, Ds, Ks);
        if (!ls) return 0;
        const Fs = HQ(ws, Ds, Ks);
        return null !== (Ts = ls.written(Fs)) && void 0 !== Ts ? Ts : ls.voxelData()[Fs]
      }
      setOverlay(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ds = this.chunkAt(ss, Qs, fs);
        return !!Ds && (Ds.hasWrites() || this.written.push(Ds), Ds.write(HQ(ss, Qs, fs), Ts, ws), !0)
      }
      version(ss, Qs, fs) {
        var Ts, ws;
        return null !== (Ts = null === (ws = this.chunks.get((0, os.e)(ss, Qs, fs))) || void 0 === ws ? void 0 : ws.WO) && void 0 !== Ts ? Ts : null
      }
      scan(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = Os.F;
        let vs = 0;
        for (let Us = Math.floor(Qs / Fs); Us * Fs < ws; Us++) {
          const Hs = Us * Fs,
            as = Math.min(ws - Hs, Fs);
          for (let ws = Math.floor(ss / Fs); ws * Fs < Ts; ws++) {
            const Bs = ws * Fs,
              Os = Math.min(Ts - Bs, Fs);
            for (let Ts = Math.floor(fs / Fs); Ts * Fs < Ds; Ts++) {
              const As = this.chunks.get((0, os.e)(ws, Us, Ts));
              if (!As) continue;
              const Ms = Ts * Fs,
                ys = Math.max(fs - Ms, 0),
                es = Math.min(Ds - Ms, Fs),
                ns = As.EB,
                Ns = As.gameVoxels();
              for (let fs = Math.max(Qs - Hs, 0); fs < as; fs++) {
                const Qs = ns[fs];
                if (Qs === fQ || 0 !== Ks[Qs]) {
                  vs++;
                  for (let Qs = Math.max(ss - Bs, 0); Qs < Os; Qs++) {
                    const ss = DQ(Qs, fs, 0);
                    for (let Ts = ys; Ts < es; Ts++) {
                      const ws = Ns[ss + Ts];
                      0 !== Ks[ws] && ls.push(Bs + Qs, Hs + fs, Ms + Ts, ws)
                    }
                  }
                }
              }
            }
          }
        }
        return vs
      }
      columnTops(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        (0, Ps.d)(((ss, Qs, fs) => {
          var Ts;
          return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
        }), fQ, ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs)
      }
      dataCleared(ss, Qs, fs) {
        var Ts;
        const ws = Math.floor(ss),
          Ds = Math.floor(Qs),
          Ks = Math.floor(fs);
        return !0 === (null === (Ts = this.chunkAt(ws, Ds, Ks)) || void 0 === Ts ? void 0 : Ts.dataCleared(HQ(ws, Ds, Ks)))
      }
      isWalkThrough(ss) {
        if (!Number.isInteger(ss) || ss < 0 || ss > 65535) return !1;
        const Qs = this.walkWords(),
          fs = ss >>> 5;
        return fs < Qs.length && 1 === (Qs[fs] >>> (31 & ss) & 1)
      }
      walkWords() {
        const ss = this.memory().buffer;
        var Qs;
        ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Qs ? Qs : UQ);
        return this.walk
      }
      chunkAt(ss, Qs, fs) {
        if ((0 | ss) !== ss || (0 | Qs) !== Qs || (0 | fs) !== fs) return;
        const Ts = (0, os.e)(ss >> sQ, Qs >> sQ, fs >> sQ);
        return Ts !== this.lastKey && (this.lastKey = Ts, this.lastChunk = this.chunks.get(Ts)), this.lastChunk
      }
    }
    var BQ = fs(40526),
      OQ = fs(39818),
      AQ = fs(40230),
      MQ = fs(38489),
      yQ = fs(38704),
      eQ = fs(35667),
      nQ = fs(41196),
      NQ = fs(192);
    const cQ = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      GQ = [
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
        ["lavaFlow", 0],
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
        ["thunderRain", 3],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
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
      jQ = GQ.map((ss => {
        let [Qs] = ss;
        return Qs
      })),
      CQ = Uint8Array.from(GQ, (ss => {
        let [, Qs] = ss;
        return Qs
      })),
      kQ = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      hQ = 8,
      ZQ = [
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
        [192, 4],
        [196, 3],
        [199, 3],
        [202, 5],
        [219, 2],
        [221, 3],
        [224, 3],
        [227, 4],
        [284, 4],
        [289, 5],
        [295, 5],
        [300, 4],
        [304, 8],
        [319, 5],
        [324, 8],
        [332, 4],
        [344, 4],
        [354, 4],
        [358, 5],
        [363, 4],
        [367, 4],
        [371, 4],
        [375, 6],
        [381, 6],
        [387, 4],
        [392, 4],
        [397, 4],
        [401, 3],
        [404, 9],
        [434, 2],
        [436, 4],
        [442, 4]
      ];
    var LQ = fs(38442),
      dQ = fs(38461),
      tQ = fs(4071),
      JQ = fs(38487),
      rQ = fs(41038),
      uQ = fs(38458),
      IQ = fs(245);
    class pQ {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IQ.c;
        this.sound = ss, this.onError = Qs, this.idle = fs, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ss => {
          this.cancelIdle = null;
          try {
            if (ss.timeRemaining() >= 1) {
              let ss = this.queue.shift();
              for (; void 0 !== ss && !this.load(ss);) ss = this.queue.shift()
            }
          } catch (Qs) {
            this.onError(Qs)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ss) {
        const Qs = [...ss].sort(((ss, Qs) => ss - Qs));
        for (const fs of Qs) this.asked.has(fs) || (this.asked.add(fs), this.queue.push(fs));
        this.schedule()
      }
      cancel() {
        var ss;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ss) {
        const Qs = this.sound(ss, !1),
          fs = this.sound(ss, !0),
          [Ts, ws] = "unloaded" === Qs.state() && "unloaded" !== fs.state() ? [fs, Qs] : [Qs, fs],
          Ds = this.gen,
          Ks = () => {
            try {
              Ds === this.gen && "unloaded" === ws.state() && ws.load()
            } catch (ss) {
              this.onError(ss)
            }
          },
          ls = Ts.state();
        return "unloaded" === ls ? (Ts.once("load", Ks), Ts.load(), !0) : "unloaded" === ws.state() && ("loading" === ls ? (Ts.once("load", Ks), !1) : (ws.load(), !0))
      }
    }
    var xQ = fs(43135);

    function qQ(ss) {
      var Qs;
      const fs = function(ss) {
        let Qs = 0,
          fs = jQ.length;
        for (; Qs < fs;) {
          const Ts = Qs + fs >>> 1;
          jQ[Ts] < ss ? Qs = Ts + 1 : fs = Ts
        }
        return Qs
      }(ss);
      if ("" === ss || null === (Qs = jQ[fs]) || void 0 === Qs || !Qs.startsWith(ss)) return null;
      if (jQ[fs] === ss) return [fs, 1];
      let Ts = fs + 1;
      for (; Ts < jQ.length && jQ[Ts].startsWith(ss);) Ts++;
      return [fs, Ts - fs]
    }

    function mQ(ss) {
      let [Qs, fs] = ss, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === fs ? Qs : Qs + Math.floor(Ts() * fs)
    }

    function iQ(ss) {
      for (const Qs of ZQ)
        if (Qs[0] <= ss && ss < Qs[0] + Qs[1]) return Qs;
      return null
    }

    function VQ(ss) {
      const Qs = [];
      for (const fs of ss) {
        const ss = qQ(fs);
        if (null !== ss)
          for (let fs = ss[0]; fs < ss[0] + ss[1]; fs++) Qs.push(fs)
      }
      return Qs
    }

    function EQ(ss) {
      const Qs = [];
      for (let fs = 0; fs < CQ.length; fs++) CQ[fs] === ss && Qs.push(fs);
      return Qs
    }
    const zQ = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      YQ = NQ.i.Dy * NQ.i.playerEyeToHeightRatio,
      gQ = [0, 0, -1, 0, 1, 0],
      bQ = cQ.indexOf("note");

    function WQ(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }
    class XQ {
      constructor(ss, Qs, fs, Ts, ws) {
        this.group = ss, this.loudness = Qs, this.startMs = fs, this.howl = Ts, this.host = ws, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ss = this.host.alive(this.id);
        return ss ? 1e3 * this.howl.duration(this.id) / ss.rate : 0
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
    class RQ {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ss, this.listener = Qs, this.now = fs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new uQ.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ss => this.aliveVoice(ss),
          started: ss => this.started.has(ss),
          drop: ss => {
            var Qs;
            null === (Qs = this.live.get(ss)) || void 0 === Qs || Qs.howl.stop(ss), this.forget(ss)
          }
        }, this.handlers = {
          playSound: (ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) => {
            if (Ts >= jQ.length) return;
            const vs = 0 !== (ws & Os.Vd.Loop);
            (0, tQ.o)("audio") && jQ[Ts].startsWith("water") && (0, tQ.j)("audio", `water: play ${jQ[Ts]} volume ${Ks.toFixed(2)}${vs?" loop":""}${ws&Os.Vd.TwoD?"":" spatial (not the local player's)"}`), ws & Os.Vd.TwoD ? this.start(Ts, !1, Ks, Ds, ls, vs, iQ(Ts)) : this.startSpatial(Ts, Ks, Ds, ls, vs, ss, Qs, fs, Fs, this.earDistSq(ss, Qs, fs), iQ(Ts))
          },
          soundPos: (ss, Qs, fs, Ts) => {
            const ws = this.core.get(Ts);
            var Ds;
            void 0 !== ws && (null === (Ds = this.live.get(ws)) || void 0 === Ds || Ds.howl.pos(fs, Qs, ss, ws))
          },
          soundSet: (ss, Qs, fs, Ts) => {
            const ws = this.core.get(ss),
              Ds = void 0 === ws ? void 0 : this.live.get(ws);
            void 0 !== ws && Ds && (this.setRel(ws, Qs), Ds.rate = fs, Ds.howl.rate(fs, ws), Ds.spatial && Ds.howl.pannerAttr({
              refDistance: Ts
            }, ws))
          },
          soundFade: (ss, Qs, fs, Ts) => {
            const ws = this.core.get(ss);
            void 0 !== ws && this.fade(ws, Qs, fs, 0 !== (Ts & Os.Sd.StopAfter))
          },
          soundStop: ss => {
            const Qs = this.core.get(ss);
            var fs;
            void 0 !== Qs && (null === (fs = this.live.get(Qs)) || void 0 === fs || fs.howl.stop(Qs), this.forget(Qs))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new pQ(((ss, Qs) => this.howl(ss, Qs)), (ss => {
          this.errors++, console.error("Audio preload failed", ss)
        }), Ts)
      }
      preload(ss) {
        this.loader.preload(ss)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ss = 0; ss < jQ.length; ss++) {
          if (dQ.e.has(cQ[CQ[ss]])) continue;
          const Qs = [];
          for (const fs of [!1, !0]) {
            const Ts = PQ(ss, fs),
              ws = this.howls.get(Ts);
            void 0 !== ws && "loading" !== ws.state() && Qs.push({
              key: Ts,
              howl: ws
            })
          }
          if (Qs.some((ss => {
              let {
                howl: Qs
              } = ss;
              return "loaded" === Qs.state()
            })))
            for (const {
                key: ss,
                howl: fs
              }
              of Qs) this.howls.delete(ss), "loaded" === fs.state() ? (0, LQ.f)(fs) : fs.unload()
        }
      }
      onAudioEvent(ss, Qs, fs, Ts) {
        if (ss < Os.o.PlaySound || ss > Os.o.SoundReset) return !1;
        try {
          return (0, Os.ce)(ss, Qs, fs, Ts, this.handlers)
        } catch (ws) {
          return this.errors++, console.error("Audio event failed", ws), !0
        }
      }
      applyListener(ss) {
        const Qs = 0 !== Os.w.underwater(ss, 0);
        Qs !== this.underwater && (this.underwater = Qs, this.listener.muffle(Qs));
        const fs = 0 !== Os.w.waterNear(ss, 0);
        if (fs !== this.waterNear && (this.waterNear = fs, fs)) try {
          for (const ss of VQ([rQ.b])) {
            const Qs = this.howl(ss, !1);
            "unloaded" === Qs.state() && Qs.load()
          }
        } catch (Ds) {
          this.errors++, console.error("Audio preload failed", Ds)
        }
        const Ts = this.nextPose;
        for (let Ks = 0; Ks < 3; Ks++) Ts[2 - Ks] = Os.w.listener(ss, 0, Ks), Ts[5 - Ks] = Os.w.forward(ss, 0, Ks), Ts[8 - Ks] = Os.w.up(ss, 0, Ks);
        0 === Ts[3] && 0 === Ts[4] && 0 === Ts[5] && Ts.set(this.posed ? this.pose.subarray(3) : gQ, 3);
        for (let Ks = 0; Ks < 9; Ks++)
          if (!Number.isFinite(Ts[Ks])) return;
        const ws = this.pose;
        if (this.posed) {
          let ss = !0;
          for (let Qs = 0; Qs < 9 && ss; Qs++) ss = Ts[Qs] === ws[Qs];
          if (ss) return
        }
        this.listener.apply(Ts) && (ws.set(Ts), this.posed = !0)
      }
      playGame(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = qQ(ss);
        if (null === ls) return xQ.d;
        const Fs = mQ(ls),
          vs = ls[1] > 1 ? ls : null;
        if (!fs) {
          const {
            howl: ss,
            id: fs
          } = this.start(Fs, !1, Qs, 0, 1, Ks, vs);
          return this.gameSound(ss, fs, !1)
        }
        const Us = fs[0],
          Hs = fs[1] + YQ,
          as = fs[2];
        if (!Number.isFinite(Us) || !Number.isFinite(Hs) || !Number.isFinite(as)) return xQ.d;
        let Bs;
        if (Ts) {
          const ss = Us - Ts[0],
            Qs = Hs - Ts[1],
            fs = as - Ts[2];
          if (Bs = ss * ss + Qs * Qs + fs * fs, Bs > ws * ws) return xQ.d
        } else Bs = this.earDistSq(Us, Hs, as);
        const Os = this.startSpatial(Fs, Qs, 0, 1, Ks, Us, Hs, as, Ds, Bs, vs);
        return Os ? this.gameSound(Os.howl, Os.id, !0) : xQ.d
      }
      setMaster(ss, Qs) {
        this.level = WQ(ss);
        const fs = Qs ? this.level : 0;
        if (fs !== this.master) {
          this.master = fs;
          for (const [ss, Qs] of this.live) Qs.fadeMs = 0, Qs.gain = Qs.rel * this.master, Qs.howl.volume(Qs.gain, ss)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Qs of [...this.core.values()]) {
          var ss;
          null === (ss = this.live.get(Qs)) || void 0 === ss || ss.howl.stop(Qs)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ss, Qs] of [...this.live]) Qs.howl.stop(ss), this.forget(ss);
        this.core.clear()
      }
      gameSound(ss, Qs, fs) {
        const Ts = {
          stop: () => (this.live.has(Qs) && ss.stop(Qs), Ts),
          fade: (ss, fs, ws) => {
            var Ds, Ks;
            const ls = this.level > 0 ? fs / this.level : fs > 0 && null !== (Ds = null === (Ks = this.live.get(Qs)) || void 0 === Ks ? void 0 : Ks.rel) && void 0 !== Ds ? Ds : 0;
            return this.fade(Qs, ls, ws, !1), Ts
          },
          rate: fs => {
            const ws = this.live.get(Qs);
            return ws && (ws.rate = function(ss) {
              return ss > 0 && ss < 1 / 0 ? ss : 1
            }(fs), ss.rate(ws.rate, Qs)), Ts
          },
          getVolume: () => {
            var ss, fs;
            return (null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0) * this.level
          },
          getRelativeVolume: () => {
            var ss, fs;
            return null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0
          },
          setRelativeVolume: ss => (this.setRel(Qs, ss), Ts),
          setPannerAttr: ws => {
            if (fs && this.live.has(Qs)) {
              const fs = {
                ...zQ,
                refDistance: MQ.e
              };
              for (const [ss, Qs] of Object.entries(ws)) "number" !== typeof Qs && "string" !== typeof Qs || (fs[ss] = Qs);
              ss.pannerAttr({
                coneOuterAngle: fs.coneOuterAngle
              }, Qs), ss.pannerAttr(fs, Qs)
            }
            return Ts
          },
          setPosition: ws => (fs && this.live.has(Qs) && Number.isFinite(ws[0] + ws[1] + ws[2]) && ss.pos(ws[2], ws[1], ws[0], Qs), Ts)
        };
        return Ts
      }
      startSpatial(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        const Hs = this.howl(ss, !0);
        let as = null;
        if (!ws) {
          if (this.failed.has(Hs)) return null;
          const fs = CQ[ss] === bQ ? null : (0, uQ.f)(jQ[ss]),
            Ts = (0, uQ.c)(WQ(Qs), Math.sqrt(vs), Fs);
          if (as = new XQ(fs, Ts, this.now(), Hs, this.voiceHost), !this.voices.admit(as)) return null
        }
        const Bs = this.start(ss, !0, Qs, fs, Ts, ws, Us);
        return as && (as.id = Bs.id, as.direct = "loaded" === Hs.state() && !Hs._playLock), Hs.pannerAttr({
          coneOuterAngle: 360
        }, Bs.id), Hs.pannerAttr({
          ...zQ,
          refDistance: Fs
        }, Bs.id), Hs.pos(ls, Ks, Ds, Bs.id), !ws && this.posed && (0, JQ.k)() && (0, JQ.g)(cQ[CQ[ss]], jQ[ss], Ds - this.pose[2], ls - this.pose[0]), Bs
      }
      aliveVoice(ss) {
        const Qs = this.live.get(ss);
        if (!Qs) return;
        const fs = Qs.howl._soundById(ss);
        if (fs && !fs._ended) return Qs;
        this.forget(ss)
      }
      earDistSq(ss, Qs, fs) {
        if (!this.posed) return 0;
        const Ts = ss - this.pose[2],
          ws = Qs - this.pose[1],
          Ds = fs - this.pose[0];
        return Ts * Ts + ws * ws + Ds * Ds
      }
      start(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = WQ(fs),
          Fs = this.howl(ss, Qs);
        "unloaded" === Fs.state() && (Fs.load(), null !== Ks && this.loadPick(Ks, Qs));
        const vs = Fs.play(LQ.c),
          Us = ls * this.master;
        return Fs.volume(Us, vs), this.live.set(vs, {
          howl: Fs,
          rel: ls,
          gain: Us,
          fadeFrom: Us,
          fadeAt: 0,
          fadeMs: 0,
          rate: ws,
          handle: Ts,
          spatial: Qs,
          stopTimer: void 0
        }), 0 !== Ts && this.core.set(Ts, vs), 1 !== ws && Fs.rate(ws, vs), Ds && Fs.loop(!0, vs), {
          howl: Fs,
          id: vs
        }
      }
      loadPick(ss, Qs) {
        let [fs, Ts] = ss;
        for (let Ds = fs; Ds < fs + Ts; Ds++) {
          var ws;
          const ss = this.howl(Ds, Qs);
          "unloaded" === ss.state() && "loading" !== (null === (ws = this.howls.get(PQ(Ds, !Qs))) || void 0 === ws ? void 0 : ws.state()) && ss.load()
        }
      }
      howl(ss, Qs) {
        const fs = PQ(ss, Qs);
        let Ts = this.howls.get(fs);
        if (!Ts) {
          const ws = this.createHowl(jQ[ss], Qs);
          ws.on("end", (ss => {
            ws.loop(ss) || this.forget(ss)
          })), ws.on("stop", (ss => {
            this.forget(ss)
          })), ws.on("play", (ss => {
            this.live.has(ss) && this.started.add(ss)
          })), ws.on("loaderror", (ss => {
            if ("loaded" !== ws.state()) {
              this.failed.add(ws);
              for (const [ss, Qs] of this.live) Qs.howl === ws && this.forget(ss)
            } else "number" === typeof ss && this.forget(ss)
          })), this.howls.set(fs, ws), Ts = ws
        }
        return Ts
      }
      setRel(ss, Qs) {
        const fs = this.live.get(ss);
        fs && (oQ(fs), fs.fadeMs = 0, fs.rel = WQ(Qs), fs.gain = fs.rel * this.master, fs.howl.volume(fs.gain, ss))
      }
      fade(ss, Qs, fs, Ts) {
        const ws = this.live.get(ss);
        if (!ws) return;
        oQ(ws);
        const {
          howl: Ds
        } = ws, Ks = this.gainNow(ws);
        ws.rel = WQ(Qs), ws.gain = ws.rel * this.master;
        const ls = fs > 0 ? Math.min(fs, 65535) : 0,
          Fs = 0 === ls || Ks === ws.gain;
        ws.fadeMs = Fs ? 0 : ls, Fs ? Ds.volume(ws.gain, ss) : (ws.fadeFrom = Ks, ws.fadeAt = this.now(), Ds.fade(Ks, ws.gain, ls, ss)), Ts && (Fs ? Ds.stop(ss) : ws.stopTimer = setTimeout((() => {
          ws.stopTimer = void 0, Ds.stop(ss)
        }), ls))
      }
      gainNow(ss) {
        if (ss.fadeMs > 0) {
          const Qs = (this.now() - ss.fadeAt) / ss.fadeMs;
          if (Qs < 1) return ss.fadeFrom + (ss.gain - ss.fadeFrom) * Math.max(0, Qs);
          ss.fadeMs = 0
        }
        return ss.gain
      }
      forget(ss) {
        this.started.delete(ss);
        const Qs = this.live.get(ss);
        Qs && (oQ(Qs), this.live.delete(ss), 0 !== Qs.handle && this.core.get(Qs.handle) === ss && this.core.delete(Qs.handle))
      }
    }

    function PQ(ss, Qs) {
      return 2 * ss + (Qs ? 1 : 0)
    }

    function oQ(ss) {
      void 0 !== ss.stopTimer && (clearTimeout(ss.stopTimer), ss.stopTimer = void 0)
    }
    var SQ = fs(42990),
      sf = fs(41199);
    class Qf {
      constructor(ss, Qs, fs, Ts) {
        this.key = ss, this.model = Qs, this.host = Ts, this.gH = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Nls = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.nO = !1, this.gH = Math.max(1, Math.ceil(fs)), this.records = new Float32Array(this.gH * BQ.c), this.isDirty = new Uint8Array(this.gH), this.tail = new Uint8Array(this.gH * Os.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Ts.cmd())
      }
      setOrigin(ss, Qs, fs) {
        this.origin[0] = ss, this.origin[1] = Qs, this.origin[2] = fs
      }
      markDirty(ss) {
        !this.nO && ss >= 0 && ss < this.gH && ss < Os.kc.Max && this.qO(ss, ss + 1)
      }
      commit(ss) {
        if (this.nO) return;
        (ss = Math.min(Math.max(Math.floor(ss), 0), this.gH, Os.kc.Max)) > this.count && this.qO(this.count, ss), this.count = ss;
        const {
          origin: Qs,
          sentOrigin: fs,
          dirtyList: Ts
        } = this, ws = this.Nls !== ss, Ds = fs[0] !== Qs[0] || fs[1] !== Qs[1] || fs[2] !== Qs[2];
        if (0 === Ts.length && !ws && !Ds) return;
        const Ks = this.host.cmd();
        if (!Ks || !this.make(Ks)) return;
        const ls = Ts.length,
          {
            records: Fs,
            tailView: vs
          } = this;
        for (let Us = 0; Us < ls; Us++) {
          const ss = Ts[Us],
            Qs = ss * BQ.c,
            fs = Us * Os.kc.Bytes,
            ws = 0 !== Fs[Qs + BQ.d] ? Os.kc.Hidden : 0;
          vs.setUint32(fs, (ss | ws) >>> 0, !0), vs.setFloat32(fs + 4, Fs[Qs], !0), vs.setFloat32(fs + 8, Fs[Qs + 1], !0), vs.setFloat32(fs + 12, Fs[Qs + 2], !0)
        }
        if ((0, Os.De)(Ks, 0, this.key, ss, Qs, ls, this.tailOf(ls))) {
          for (let ss = 0; ss < ls; ss++) this.isDirty[Ts[ss]] = 0;
          Ts.length = 0, this.Nls = ss, fs[0] = Qs[0], fs[1] = Qs[1], fs[2] = Qs[2]
        }
      }
      grow(ss) {
        (ss = Math.ceil(ss)) <= this.gH || this.nO || (this.records = (0, sf.d)(this.records, new Float32Array(ss * BQ.c)), this.isDirty = (0, sf.d)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * Os.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.gH = ss)
      }
      dispose() {
        this.nO || (this.nO = !0, this.host.nO(this, this.made ? this.key : null))
      }
      make(ss) {
        if (!this.made && ss) {
          const {
            item: Qs,
            scale: fs,
            yaw: Ts
          } = this.model;
          this.made = (0, Os.Ke)(ss, 0, this.key, Qs, fs, Ts)
        }
        return this.made
      }
      tailOf(ss) {
        const Qs = ss * Os.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Qs || (this.tailCut = this.tail.subarray(0, Qs)), this.tailCut
      }
      qO(ss, Qs) {
        const {
          dirtyList: fs,
          isDirty: Ts
        } = this;
        for (let ws = ss; ws < Qs; ws++) 0 === Ts[ws] && (Ts[ws] = 1, fs.push(ws))
      }
    }
    var ff = fs(636),
      Tf = fs(44096);
    const wf = new TextEncoder,
      Df = new Uint8Array(0),
      Kf = [0, 0, 0];
    class lf {
      constructor(ss, Qs) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ss,
          serverId: Qs,
          owes: ss => {
            this.owing.add(ss)
          },
          settled: (ss, Qs) => {
            this.owing.delete(ss), Qs && this.live.delete(ss)
          }
        }
      }
      create(ss, Qs) {
        return fs = ss, ff.l.includes(fs) ? this.add({
          lifeform: Us.j.indexOf(ss)
        }, Qs) : null;
        var fs
      }
      createCosmetic(ss, Qs) {
        const fs = Tf.COSMETIC_MODEL_KEYS.get(ss);
        return void 0 === fs ? null : this.add({
          attachment: fs
        }, Qs)
      }
      add(ss, Qs) {
        const fs = new Ff(++this.keys, ss, Qs, this.host);
        return this.live.add(fs), fs
      }
      disposeAll() {
        for (const ss of [...this.live]) ss.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ss = this.host.cmd();
        for (const Qs of this.owing)
          if (!Qs.sync(ss)) return
      }
    }
    class Ff {
      constructor(ss, Qs, fs, Ts) {
        this.key = ss, this.source = Qs, this.scale = fs, this.host = Ts, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Df, this.perch = null, this.owed = 1, this.nO = !1, this.sync()
      }
      setPose(ss, Qs) {
        this.nO || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = Qs, this.owed |= 2, this.sync())
      }
      setVisible(ss) {
        this.nO || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
      }
      setClip(ss) {
        this.nO || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? Df : wf.encode(ss), this.owed |= 16, this.sync())
      }
      setPerch(ss) {
        this.nO || (this.perch = ss, this.owed |= 32, this.sync())
      }
      dispose() {
        this.nO || (this.nO = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ss) ? (this.host.settled(this, this.nO), !0) : (this.host.owes(this), !1)
      }
      write(ss) {
        if (!ss) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Os.Pe)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, Os.me)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Qs,
          perch: fs
        } = this, Ts = (2 & Qs ? Os.Jc.Pose : 0) | (4 & Qs ? Os.Jc.Visible : 0) | (16 & Qs ? Os.Jc.Clip : 0) | (32 & Qs ? Os.Jc.Perch : 0);
        if (0 !== Ts) {
          var ws, Ds;
          if (!(0, Os.Oe)(ss, 0, this.key, Ts, this.visible ? 1 : 0, fs ? 1 : 0, this.feet, this.yaw, fs ? this.host.serverId(fs.MD) : 0, null !== (ws = null === fs || void 0 === fs ? void 0 : fs.offset) && void 0 !== ws ? ws : Kf, null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.yaw) && void 0 !== Ds ? Ds : 0, 16 & Qs ? this.clipBytes : Df)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Os.Le)(ss, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var vf = fs(43232);

    function Uf(ss, Qs, fs, Ts) {
      return (0, vf.b)(), (0, Os.xf)(ss, Qs, fs, Ts)
    }
    var Hf = fs(42981),
      af = fs(43242);
    const Bf = [0, 0, 0],
      Of = [0, 0, 0],
      Af = [0, 0, 0],
      Mf = [0, 0, 0],
      yf = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      ef = [0, 0, 0],
      nf = [0, 0],
      Nf = [1, 1, 1],
      Gf = 1 / 3;
    const jf = OQ.f;

    function Cf(ss) {
      const Qs = OQ.b[ss],
        fs = Qs && OQ.f[Qs.mainMultiblock];
      return fs && {
        main: fs,
        x: Qs.compX,
        y: Qs.compY,
        z: Qs.compZ
      }
    }

    function kf(ss) {
      if (null === ss || void 0 === ss) return Os.Qc;
      const Qs = +ss;
      return Number.isInteger(Qs) && Qs >= -2147483648 && Qs <= 2147483647 && String(Qs) === String(ss) ? Qs : Os.Qc
    }

    function hf(ss, Qs, fs) {
      return (0, Os.Gf)(ss, 0, Qs, null !== fs && void 0 !== fs ? fs : Number.NaN)
    }
    class Zf {
      constructor(ss) {
        this.deps = ss, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new lf((() => this.deps.cmd()), kf), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          nO: (ss, Qs) => {
            this.livePools.delete(ss), null !== Qs && (this.owedFrees.push(Qs), this.flushOwed())
          }
        }, this.api = ss.api, this.live = ss.live, this.chunks = ss.chunks, this.items = ss.items, this.tables = ss.tables
      }
      isLocal(ss) {
        return null !== ss && void 0 !== ss && +ss === this.api.localId
      }
      assertLocal(ss, Qs) {
        if (!this.isLocal(ss)) throw new Error(`Attempted to ${Qs} for a player that is not the local player`)
      }
      oN(ss) {
        const Qs = this.api.oN(ss);
        if (!Qs) throw new Error(`Entity ${ss} has no replicated position`);
        return Qs
      }
      checkValid(ss) {
        return !!this.deps.isSessionLive() && (null === ss || void 0 === ss || this.api.checkValid(ss))
      }
      isAlive(ss) {
        return !1 !== this.api.isAlive(ss)
      }
      getItemStat(ss, Qs, fs) {
        return this.isLocal(ss) || null !== ss && "Player" === this.api.getEntityType(ss) ? this.tables.getItemStat(Qs, fs) : this.tables.getDefaultItemStat(Qs, fs)
      }
      getClientOption(ss, Qs) {
        return this.assertLocal(ss, "get a client option"), this.tables.getClientOption(Qs)
      }
      openShop(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ss, "open shop"), Ks.k.oU("showShopFromServer", {
          toggle: Qs,
          TK: fs
        }, !0)
      }
      sendMessage(ss, Qs, fs) {
        this.assertLocal(ss, "send a message");
        const Ts = "string" === typeof Qs ? [{
          str: Qs,
          style: fs
        }] : Qs;
        Ks.k.oU("chat", {
          content: Ts
        }, !0)
      }
      getEntityType(ss) {
        return this.api.getEntityType(ss)
      }
      getEntityName(ss) {
        const Qs = kf(ss);
        return Qs === Os.Qc ? void 0 : (0, SQ.j)(this.api, Qs)
      }
      hasEffect(ss, Qs) {
        const fs = kf(ss);
        return fs !== Os.Qc && (0, SQ.h)(this.api, fs, Qs)
      }
      getMetaInfo(ss) {
        return this.tables.getMetaInfo(ss)
      }
      getPlayerDbId(ss) {
        return this.assertLocal(ss, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ss, Qs, fs) {
        if (!this.chunks.dataCleared(ss, Qs, fs)) return (0, SQ.e)(this.api, ss, Qs, fs)
      }
      xM(ss, Qs, fs, Ts) {
        this.setBlockId(ss, Qs, fs, this.tables.getItemId(Ts))
      }
      setOtherEntitySetting(ss, Qs, fs, Ts) {
        if (!this.isLocal(ss)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Os.fd, fs)) throw new Error(`Unknown other-entity setting ${fs}`);
        const ws = Os.fd[fs],
          Ds = kf(Qs);
        if (Ds === Os.Qc || !this.deps.beforeWrite()) return;
        const Ks = (0, Vs.c)(Ts);
        if (Ks.length > 16384) throw new Error(`The other-entity setting ${fs}'s value is over 16384 bytes`);
        const ls = this.api.memoryView(Uint8Array, this.api.scratch(), Ks.length, "set_other_entity_setting's value");
        ls && (ls.set(Ks), this.api.queries.setOtherEntitySetting(Ds, ws, Ks.length))
      }
      getPositionView(ss) {
        return this.live.position(+ss)
      }
      readDrawnPosition(ss, Qs) {
        return this.api.readDrawnPosition(kf(ss), Qs)
      }
      getDrawnHeading(ss) {
        const Qs = this.drawnEntity(ss);
        if (!Qs) return null;
        if (1 === Os.sb.headingIsDrawn(Qs, 0)) return Os.sb.heading(Qs, 0);
        const fs = this.api.apiView;
        return this.isLocal(ss) && 0 === (Os.s.playerFlags(fs, 0) & Os.yd.FreeCam) ? Os.s.heading(fs, 0) : null
      }
      getDrawnEyeHeight(ss) {
        const Qs = this.drawnEntity(ss),
          fs = Qs ? Os.sb.eyeHeight(Qs, 0) : 0;
        return fs > 0 ? fs : null
      }
      drawnEntity(ss) {
        const Qs = kf(ss);
        return Qs === Os.Qc || this.api.queries.directorEntity(Qs) < Os.sb.BYTES ? null : this.api.scratchData(Os.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ss) {
        const Qs = kf(ss);
        return Qs !== Os.Qc && 1 === this.api.queries.entityDrawn(Qs)
      }
      getPlayerIds() {
        return af.f.ids()
      }
      getPlayerCosmetics(ss) {
        var Qs;
        return null !== (Qs = (0, af.i)(ss)) && void 0 !== Qs ? Qs : null
      }
      getLocalPlayerMovement() {
        const ss = Os.s.playerFlags(this.api.apiView, 0);
        return 0 === (ss & Os.yd.Replay) && this.api.readDrawnPosition(this.api.localId, Af) ? {
          onGround: 0 !== (ss & Os.yd.OnGround),
          jumpHeld: 0 !== (ss & Os.yd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, AQ.u)(this.deps.localPhysicsType())
      }
      WTs(ss) {
        return this.isLocal(ss) ? this.items.Vl() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ss, Qs;
        return "Gun" === (null === (ss = this.aliveHeld()) || void 0 === ss || null === (Qs = ss.typeObj) || void 0 === Qs ? void 0 : Qs.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.Vl()
      }
      isCrosshairShown() {
        var ss, Qs;
        const fs = (0, yQ.d)(Ts.d.get("crosshairGameView"), Ts.d.get("crosshairShownOverride"));
        if (null !== fs) return fs;
        const ws = null === (ss = this.aliveHeld()) || void 0 === ss ? void 0 : ss.typeObj,
          Ds = "Gun" === (null === ws || void 0 === ws ? void 0 : ws.type),
          Ks = Ds || !0 === (null === ws || void 0 === ws ? void 0 : ws.showsAimingUi),
          ls = 0 === (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.ZoomFirstPerson),
          Fs = null !== (Qs = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Qs ? Qs : null;
        return (0, yQ.i)({
          gun: Ds,
          aimable: Ks
        }, ls, (0, eQ.b)(), Fs)
      }
      setCrosshairShown(ss) {
        Ts.d.set({
          crosshairShownOverride: ss
        })
      }
      getInventoryFreeSlotCount(ss) {
        return this.isLocal(ss) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ss) {
        return this.isLocal(ss) ? this.items.selectedSlot : null
      }
      getItemSlot(ss, Qs) {
        return this.isLocal(ss) ? this.items.slot(Qs) : null
      }
      swapInventorySlots(ss, Qs) {
        return this.items.swap(ss, Qs)
      }
      isPlayerCrouching(ss) {
        if (this.isLocal(ss)) return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.Crouching);
        const Qs = kf(ss);
        return Qs !== Os.Qc && 1 === this.api.queries.entityCrouching(Qs)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Cfs()
      }
      getActionRay() {
        const ss = this.api.apiView;
        for (let Qs = 0; Qs < 3; Qs++) yf.origin[Qs] = Os.s.Vfs(ss, 0, Qs), yf.direction[Qs] = Os.s.actionDir(ss, 0, Qs);
        return yf
      }
      canModifyBlockAt(ss, Qs, fs) {
        return 1 === this.api.queries.canModify(ss, Qs, fs)
      }
      isSolidToPlayerBlockId(ss) {
        return this.tables.isSolidBlockId(ss) && !this.chunks.isWalkThrough(ss)
      }
      blockNameToBlockId(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ss, Qs)
      }
      blockIdToBlockName(ss) {
        return this.tables.nameOfId(ss)
      }
      BTs(ss, Qs, fs, Ts, ws) {
        return 1 === this.api.queries.terrainBlocked(Ts, ss, Qs, fs, kf(null !== ws && void 0 !== ws ? ws : null))
      }
      getChunkVersion(ss, Qs, fs) {
        return this.chunks.version(ss, Qs, fs)
      }
      scanBlocks(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        return this.chunks.scan(ss, Qs, fs, Ts, ws, Ds, Ks, ls)
      }
      readColumnTops(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        this.chunks.columnTops(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs)
      }
      isBlockInLoadedChunk(ss, Qs, fs) {
        return this.chunks.isLoaded(ss, Qs, fs)
      }
      getBlockId(ss, Qs, fs) {
        return this.chunks.hl(ss, Qs, fs)
      }
      playSound(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ss)) return null;
        const Ks = this.playSoundFrom(Qs, fs, ws, Ds);
        return 1 === Ts ? Ks : Ks.rate(Ts)
      }
      preloadSounds(ss) {
        var Qs, fs;
        null === (Qs = (fs = this.deps).preloadSounds) || void 0 === Qs || Qs.call(fs, ss)
      }
      playSoundFrom(ss, Qs, fs, Ts) {
        var ws, Ds;
        const Ks = this.deps.playSound;
        if (!Ks) return xQ.d;
        const ls = null === fs || void 0 === fs ? void 0 : fs.bs,
          Fs = null !== (ws = null === fs || void 0 === fs ? void 0 : fs.maxHearDist) && void 0 !== ws ? ws : MQ.d,
          vs = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.refDistance) && void 0 !== Ds ? Ds : MQ.e;
        let Us = null;
        if (Array.isArray(ls)) Bf[0] = ls[0], Bf[1] = ls[1], Bf[2] = ls[2], Us = Bf;
        else if (void 0 !== ls && null !== ls) {
          const ss = kf(ls);
          if (!this.api.isLocal(ss)) {
            if (!this.api.readPosition(ss, Bf)) return xQ.d;
            Us = Bf
          }
        }
        return Ks(ss, Qs, Us, Us && this.ear(), Fs, vs, Ts)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Of)) Of[1] += YQ;
        else {
          const ss = this.api.apiView;
          if (0 === Os.s.viewProj(ss, 0, 3) && 0 === Os.s.viewProj(ss, 0, 7) && 0 === Os.s.viewProj(ss, 0, 11)) return null;
          for (let Qs = 0; Qs < 3; Qs++) Of[Qs] = Os.s.eye(ss, 0, Qs)
        }
        return Number.isFinite(Of[0] + Of[1] + Of[2]) ? Of : null
      }
      setBlockId(ss, Qs, fs, Ts) {
        if (!Number.isInteger(Ts) || Ts < 0 || Ts > 65535) throw new Error(`Invalid block id ${Ts}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ss, Qs, fs)) return;
        const ws = Math.floor(ss),
          Ds = Math.floor(Qs),
          Ks = Math.floor(fs),
          ls = this.predictedCells(ws, Ds, Ks, Ts);
        if (1 === this.api.queries.xM(ws, Ds, Ks, Ts)) {
          for (let ss = 0; ss < ls.length; ss += 5) this.chunks.setOverlay(ls[ss], ls[ss + 1], ls[ss + 2], ls[ss + 3], 1 === ls[ss + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ss, Qs) {
        return this.deps.particles.create(ss, Qs)
      }
      playParticleEffect(ss) {
        this.deps.particles.playEffect(ss)
      }
      burstParticlePreset(ss, Qs, fs) {
        this.deps.particles.burstPreset(ss, Qs, fs)
      }
      createGameMesh(ss, Qs, fs) {
        const Ts = ++this.meshKeys,
          ws = this.deps.cmd();
        if (!ws) return Ts;
        const {
          look: Ds,
          colour: Ks
        } = function(ss) {
          switch (ss.kind) {
            case void 0:
            case "flatEmissive":
              return ss.onTop ? {
                look: Os.Xb.FlatOnTop,
                colour: [...ss.rgb, ss.alpha]
              } : ss.opaque ? {
                look: Os.Xb.FlatOpaque,
                colour: [...ss.rgb, 1]
              } : {
                look: Os.Xb.Flat,
                colour: [...ss.rgb, ss.alpha]
              };
            case "chevronPath":
              return {
                look: Os.Xb.Chevrons, colour: [...(0, nQ.d)(ss.colour), ss.alpha]
              };
            case "furnaceFire":
              return {
                look: Os.Xb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Qs), ls = Math.floor(ss.positions.length / 3), Fs = function(ss, Qs) {
          const fs = Math.floor(ss.positions.length / 3),
            Ts = ss.indices.length,
            ws = fs * (Qs ? 5 : 3),
            Ds = new Uint8Array(4 * (ws + Ts)),
            Ks = new DataView(Ds.buffer);
          for (let vs = 0; vs < 3 * fs; vs++) Ks.setFloat32(4 * vs, ss.positions[vs], !0);
          if (Qs) {
            var ls;
            const Qs = null !== (ls = ss.uvs) && void 0 !== ls ? ls : [];
            for (let ss = 0; ss < 2 * fs; ss++) {
              var Fs;
              Ks.setFloat32(4 * (3 * fs + ss), null !== (Fs = Qs[ss]) && void 0 !== Fs ? Fs : 0, !0)
            }
          }
          for (let vs = 0; vs < Ts; vs++) Ks.setUint32(4 * (ws + vs), ss.indices[vs], !0);
          return Ds
        }(ss, (0, BQ.g)(Qs));
        return (0, Os.ue)(ws, 0, Ts, Ds, Ks, fs, ls, ss.indices.length, Fs) && this.liveMeshes.add(Ts), Ts
      }
      setGameMesh(ss, Qs) {
        var fs;
        const Ts = this.deps.cmd();
        if (!Ts) return;
        let ws = 0;
        Qs.anchor && (ws |= Os.Yb.Anchor, ef[0] = Qs.anchor[0], ef[1] = Qs.anchor[1], ef[2] = Qs.anchor[2]), void 0 !== Qs.visible && (ws |= Os.Yb.Visible), Qs.uvOffset && (ws |= Os.Yb.UvOffset, nf[0] = Qs.uvOffset[0], nf[1] = Qs.uvOffset[1]);
        const Ds = null !== (fs = Qs.visibility) && void 0 !== fs ? fs : 1;
        void 0 !== Qs.visibility && (ws |= Os.Yb.Visibility), Qs.scale && (ws |= Os.Yb.Scale, Nf[0] = Qs.scale[0], Nf[1] = Qs.scale[1], Nf[2] = Qs.scale[2]), 0 !== ws && (0, Os.ze)(Ts, 0, ss, ws, Qs.visible ? 1 : 0, ef, nf, Ds, Nf)
      }
      disposeGameMesh(ss) {
        const Qs = this.deps.cmd();
        Qs && !(0, Os.ve)(Qs, 0, ss) || this.liveMeshes.delete(ss)
      }
      hasPackModel(ss) {
        var Qs, fs, Ts;
        return null !== (Qs = null === (fs = (Ts = this.deps).hasPackModel) || void 0 === fs ? void 0 : fs.call(Ts, ss)) && void 0 !== Qs && Qs
      }
      disposeGameOutput() {
        const ss = ss => {
          try {
            ss()
          } catch (Qs) {
            console.error("Error freeing client game output", Qs)
          }
        };
        for (const Qs of [...this.liveMeshes]) ss((() => {
          this.disposeGameMesh(Qs)
        }));
        for (const Qs of [...this.livePools]) ss((() => {
          Qs.dispose()
        }));
        ss((() => {
          this.mobModels.disposeAll()
        })), ss((() => {
          this.setGroundArrowStyle(null)
        })), ss((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ss((() => {
          this.setCrosshairShown(null)
        })), ss((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ss((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ss, Qs) {
        const fs = this.tables.idOf(ss.item);
        if (void 0 === fs) return null;
        const Ts = new Qf(++this.poolKeys, {
          item: fs,
          scale: ss.scale,
          yaw: ss.yaw
        }, Qs, this.poolHost);
        return this.livePools.add(Ts), Ts
      }
      createMobModel(ss, Qs) {
        return this.mobModels.create(ss, Qs)
      }
      createCosmeticModel(ss, Qs) {
        return this.mobModels.createCosmetic(ss, Qs)
      }
      setRouteChevrons(ss) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ss || 0 === ss.cells.length) return;
        const Qs = `${ss.colour} ${ss.alpha}`;
        Qs !== this.routeLook && (this.routeLook = Qs, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ss) {
          const [Qs, fs, Ts] = ss[0].pos, ws = [], Ds = [], Ks = [];
          return ss.forEach(((ss, ls) => {
            let {
              pos: Fs,
              way: [vs, Us]
            } = ss;
            const Hs = Fs[0] - Qs + .5,
              as = Fs[1] - fs + .04,
              Bs = Fs[2] - Ts + .5,
              [Os, As] = [.35 * -Us, .35 * vs],
              [Ms, ys] = [ls * Gf, (ls + 1) * Gf],
              es = ws.length / 3;
            ws.push(Hs - .5 * vs + Os, as, Bs - .5 * Us + As), ws.push(Hs - .5 * vs - Os, as, Bs - .5 * Us - As), ws.push(Hs + .5 * vs + Os, as, Bs + .5 * Us + As), ws.push(Hs + .5 * vs - Os, as, Bs + .5 * Us - As), Ds.push(0, Ms, 1, Ms, 0, ys, 1, ys), Ks.push(es, es + 1, es + 2, es + 1, es + 3, es + 2)
          })), {
            positions: ws,
            uvs: Ds,
            indices: Ks
          }
        }(ss.cells), {
          kind: "chevronPath",
          colour: ss.colour,
          alpha: ss.alpha
        }, ss.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ss) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ss, 250) / 1e3 * 1.2 * Gf) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ss) {
        this.pendingStyle = ss, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ss = this.owedFrees;
        if (0 === ss.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Qs = this.deps.cmd();
        if (!Qs) return ss.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let fs = 0;
        for (; fs < ss.length && (0, Os.Ge)(Qs, 0, ss[fs]);) fs++;
        ss.splice(0, fs);
        const Ts = this.pendingStyle;
        if (void 0 !== Ts) {
          (Ts ? (0, Os.Kf)(Qs, 0, Ts.width, Ts.alpha, 1, Ts.endAtSolidFace ? 1 : 0) : (0, Os.Kf)(Qs, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const ws = this.pendingFar;
        void 0 !== ws && (0, Os.Df)(Qs, 0, null !== ws && void 0 !== ws ? ws : 0, null === ws ? 1 : 0) && (this.pendingFar = void 0);
        const Ds = this.pendingTurn;
        void 0 !== Ds && (0, Os.he)(Qs, 0, Ds.direction, Ds.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ss, Qs) {
        const fs = this.deps.cmd(),
          Ts = kf(ss);
        fs && Ts !== Os.Qc && (0, Os.Qf)(fs, 0, Ts, Qs)
      }
      setFacingTolerance(ss, Qs) {
        const fs = this.deps.cmd(),
          Ts = kf(ss);
        fs && Ts !== Os.Qc && hf(fs, Ts, Qs)
      }
      forEachEntity(ss) {
        const {
          api: Qs
        } = this;
        for (let fs = 0; fs < Qs.idStr.length; fs++) {
          const Ts = Qs.idStr[fs];
          null === Ts || cs(Qs.kinds[fs]) || ss(Ts)
        }
      }
      getEntityInfo(ss) {
        return this.deps.entityInfo.get(ss)
      }
      isEntityInteractable(ss) {
        const Qs = kf(ss);
        return Qs !== Os.Qc && 1 === this.api.queries.entityInteractable(Qs)
      }
      isLocalPlayer(ss) {
        return this.isLocal(ss)
      }
      getLineOwner(ss) {
        var Qs;
        const fs = null === (Qs = this.deps.entityInfo.get(ss)) || void 0 === Qs ? void 0 : Qs.meshOpts;
        if (!fs) return null;
        try {
          const {
            lineToEId: ss
          } = JSON.parse(fs);
          return null !== ss && void 0 !== ss ? ss : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ss = this.api.apiView;
        return Mf[0] = Os.s.eye(ss, 0, 0), Mf[1] = Os.s.eye(ss, 0, 1), Mf[2] = Os.s.eye(ss, 0, 2), Mf
      }
      getCameraFar() {
        return Os.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ss) {
        null !== ss && (this.farSet = !0), this.pendingFar = ss, this.flushOwed()
      }
      turnCamera(ss, Qs) {
        this.writeTurn({
          direction: [ss[0], ss[1], ss[2]],
          ms: Qs
        })
      }
      writeTurn(ss) {
        const Qs = this.deps.cmd();
        this.pendingTurn = Qs && !(0, Os.he)(Qs, 0, ss.direction, ss.ms) ? ss : void 0
      }
      clearPickupDelay(ss) {
        const Qs = this.deps.cmd(),
          fs = kf(ss);
        Qs && fs !== Os.Qc && (0, Os.ie)(Qs, 0, fs)
      }
      sendChat(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = this.deps.sendCmd();
        return null !== fs && Uf(fs, 0, Hf.c.Chat, (0, Vs.c)((0, Hf.l)({
          iK: ss,
          VK: Qs
        })))
      }
      sendCommand(ss) {
        ss.length <= 119 && this.sendChat(`/${ss}`)
      }
      predictedCells(ss, Qs, fs, Ts) {
        const ws = this.chunks,
          Ds = [],
          Ks = (ss, Qs, fs, Ts, ws) => {
            Ds.push(ss, Qs, fs, Ts, this.tables.blockRootId(ws) === this.tables.blockRootId(Ts) ? 0 : 1)
          },
          ls = ws.hl(ss, Qs, fs),
          Fs = Cf(ls);
        if (Fs) {
          const [Ts, Ds, vs] = [ss - Fs.x, Qs - Fs.y, fs - Fs.z], Us = jf[ws.hl(Ts, Ds, vs)], Hs = null === Us || void 0 === Us ? void 0 : Us.positions.some((ss => ss.id === ls && ss.x === Fs.x && ss.y === Fs.y && ss.z === Fs.z));
          for (const ss of (Hs && Us ? Us : Fs.main).positions) ws.hl(Ts + ss.x, Ds + ss.y, vs + ss.z) === ss.id && Ks(Ts + ss.x, Ds + ss.y, vs + ss.z, 0, ss.id)
        }
        const vs = Cf(Ts);
        if (vs)
          for (const Hs of vs.main.positions) {
            const [Ts, Ds, ls] = [ss + Hs.x - vs.x, Qs + Hs.y - vs.y, fs + Hs.z - vs.z];
            Ks(Ts, Ds, ls, Hs.id, ws.hl(Ts, Ds, ls))
          } else Ks(ss, Qs, fs, Ts, ls);
        const Us = this.tables;
        if ((0 !== Us.attachedTopOf(ls) || 0 !== Us.attachedTopOf(Ts)) && ws.isLoaded(ss, Qs + 1, fs)) {
          let Fs = ws.hl(ss, Qs + 1, fs);
          for (let Ts = 0; Ts < Ds.length; Ts += 5) Ds[Ts] === ss && Ds[Ts + 1] === Qs + 1 && Ds[Ts + 2] === fs && (Fs = Ds[Ts + 3]);
          const vs = this.attachedTopWrite(ls, Ts, Fs);
          void 0 !== vs && Ks(ss, Qs + 1, fs, vs, Fs)
        }
        return Ds
      }
      attachedTopWrite(ss, Qs, fs) {
        const Ts = this.tables,
          ws = Ts.attachedTopOf(ss),
          Ds = Ts.attachedTopOf(Qs),
          Ks = 0 !== ws && 0 !== fs && Ts.blockRootId(fs) === Ts.blockRootId(ws);
        return 0 !== ws && 0 !== Ds && Ts.blockRootId(ss) === Ts.blockRootId(Qs) ? Ks && fs !== Ds ? Ds : void 0 : 0 === Ds || !Ks && 0 !== fs ? Ks ? 0 : void 0 : Ds
      }
    }
    const Lf = Os.hc + Os.ic * Os.pc.BYTES,
      df = 2147483647,
      tf = new TextDecoder,
      Jf = new TextEncoder,
      rf = Object.freeze({
        tl: 0,
        aF: null,
        amountAddedToSlot: 0
      }),
      uf = new Proxy({}, {
        get: () => () => Os.dd
      });

    function If(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 65535
    }

    function pf(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }
    class xf {
      constructor(ss) {
        this.deps = ss, this.cs = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Os.ic), this.ids = new Uint16Array(Os.ic), this.amounts = new Uint16Array(Os.ic), this.attrRead = new Float64Array(Os.ic).fill(-1), this.stale = new Uint16Array(Os.ic), this.staleVersion = new Uint32Array(Os.ic), this.instances = new Uint32Array(Os.ic), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ss) {
        var Qs;
        return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (Qs = this.facades[ss]) && void 0 !== Qs ? Qs : null
      }
      Vl() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ss = [];
        for (let Qs = 0; Qs < Math.min(Os.md, this.len); Qs++) ss.push(this.slot(Qs));
        return ss
      }
      freeSlots() {
        let ss = 0;
        for (let Qs = 0; Qs < Math.min(Os.md - Os.j, this.len); Qs++) 0 === this.ids[Qs] && ss++;
        return ss
      }
      amountOf(ss) {
        let Qs = 0;
        for (let Ts = 0; Ts < Math.min(Os.md, this.len); Ts++) {
          const ws = this.slot(Ts);
          var fs;
          if ((null === ws || void 0 === ws ? void 0 : ws.name) === ss) Qs += null !== (fs = ws.amount) && void 0 !== fs ? fs : 1
        }
        return Qs
      }
      instance(ss) {
        var Qs;
        return null !== (Qs = this.instances[ss]) && void 0 !== Qs ? Qs : 0
      }
      watch(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      touch() {
        this.version++
      }
      flush(ss) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const fs of [...this.listeners]) try {
            fs()
          } catch (Qs) {
            ss(Qs)
          }
        }
      }
      chestOpened(ss, Qs, fs) {
        this.cs[0] = ss, this.cs[1] = Qs, this.cs[2] = fs, this.version++
      }
      refresh() {
        const ss = this.deps.api.apiView,
          Qs = Os.s.inventoryViewPtr(ss, 0),
          fs = Os.s.inventoryVersion(ss, 0),
          Ts = Os.s.selectedSlot(ss, 0);
        Ts !== this.selected && (this.selected = Ts, this.version++);
        const ws = Os.s.slotIcon(ss, 0);
        if (ws !== this.slotIconId && (this.slotIconId = ws, this.iconChanged = !0), Qs === this.viewPtr && fs === this.viewVersion) return;
        this.viewPtr = Qs, this.viewVersion = fs;
        const Ds = this.deps.api.memoryData(Qs, Lf, 4, "the inventory view"),
          Ks = Ds ? Math.min(Ds.getUint32(0, !0), Os.ic) : 0;
        Ks !== this.len && (this.len = Ks, this.version++);
        let ls = 0;
        for (let Fs = 0; Fs < Os.ic; Fs++) {
          const ss = Os.hc + Fs * Os.pc.BYTES,
            Qs = null !== Ds && Fs < Ks ? Os.pc.item(Ds, ss) : 0;
          if (0 === Qs || null === Ds) {
            0 !== this.ids[Fs] && (this.ids[Fs] = 0, this.attrRead[Fs] = -1, this.instances[Fs]++, this.version++);
            continue
          }
          const fs = Os.pc.amount(Ds, ss),
            Ts = Os.pc.attrVersion(Ds, ss);
          Qs === this.ids[Fs] && fs === this.amounts[Fs] || this.fill(Fs, Qs, fs), Ts !== this.attrRead[Fs] && (this.stale[ls] = Fs, this.staleVersion[ls] = Ts, ls++)
        }
        ls > 0 && this.fetchAttributes(ls)
      }
      fill(ss, Qs, fs) {
        const {
          tables: Ts
        } = this.deps, ws = Qs !== this.ids[ss];
        let Ds = this.facades[ss];
        Ds || (Ds = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ss] = Ds), ws && (Ds.name = Ts.nameOfId(Qs), Ds.typeObj = Ts.itemType(Qs), Ds.attributes = {
          customAttributes: {}
        }, this.attrRead[ss] = -1, this.instances[ss]++), Ds.amount = 0 === fs ? null : fs, this.ids[ss] = Qs, this.amounts[ss] = fs, this.version++
      }
      fetchAttributes(ss) {
        const {
          api: Qs,
          onError: fs
        } = this.deps, Ts = Qs.memoryView(Uint16Array, Qs.scratch(), ss, "item_attributes_batch's slots");
        if (!Ts) return void this.markRead(ss);
        Ts.set(this.stale.subarray(0, ss));
        const ws = Qs.queries.itemAttributesBatch(ss),
          Ds = 4294967295 === ws ? null : Qs.memoryData(Qs.scratch(), ws, 4, "item_attributes_batch's answer");
        if (!Ds) return void this.markRead(ss);
        const Ks = new Uint8Array(Ds.buffer, Ds.byteOffset, ws);
        for (let Fs = 0; Fs + 8 <= ws;) {
          const ss = Ds.getUint16(Fs, !0),
            Qs = Ds.getUint32(Fs + 4, !0),
            Ts = Ks.subarray(Fs + 8, Fs + 8 + Qs);
          Fs += 8 + (0, as.Ne)(Qs);
          const ws = this.facades[ss];
          if (ws && 0 !== this.ids[ss] && 0 !== Qs) {
            try {
              ws.attributes = JSON.parse(tf.decode(Ts))
            } catch (ls) {
              fs(ls)
            }
            this.version++
          }
        }
        this.markRead(ss)
      }
      markRead(ss) {
        for (let Qs = 0; Qs < ss; Qs++) this.attrRead[this.stale[Qs]] = this.staleVersion[Qs]
      }
      swap(ss, Qs) {
        return If(ss) && If(Qs) && this.settle(this.queries().invSwap(ss, Qs))
      }
      move(ss, Qs, fs) {
        return If(ss) && If(Qs) && pf(fs) && this.settle(this.queries().invMove(ss, Qs, fs))
      }
      quickMove(ss, Qs, fs, Ts) {
        var ws, Ds;
        if (!If(ss) || !If(Qs) || !If(fs) || null !== Ts && !pf(Ts)) return null;
        const Ks = this.queries().invQuickMove(ss, Qs, fs, null === Ts ? -1 : Math.min(Ts, df)),
          ls = Ks === Os.dd ? Os.Kb : null !== (ws = null === (Ds = this.extras()) || void 0 === Ds ? void 0 : Ds[1]) && void 0 !== ws ? ws : Os.Kb;
        return this.settle(Ks), ls === Os.Kb ? null : ls
      }
      remove(ss, Qs, fs) {
        return If(ss) && pf(Qs) && this.settle(this.queries().invRemove(ss, Qs, fs ? 1 : 0))
      }
      selectSlot(ss) {
        return If(ss) && this.settle(this.queries().selectSlot(ss))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ss, Qs, fs) {
        if (!If(ss) || !Number.isInteger(Qs)) return !1;
        const [Ts, ws, Ds] = fs;
        return this.settle(this.queries().invEnchant(ss, Qs, Math.floor(Ts), Math.floor(ws), Math.floor(Ds)))
      }
      craft(ss, Qs, fs) {
        let Ts;
        try {
          Ts = this.deps.tables.getItemId(ss)
        } catch {
          return rf
        }
        if (!If(Qs) || null !== fs && (Number.isNaN(fs) || fs < 0)) return rf;
        const ws = null === fs || fs > df ? -1 : Math.floor(fs),
          Ds = this.queries().craft(Ts, Qs, ws);
        let Ks = rf;
        const ls = Ds === Os.dd ? null : this.extras();
        if (ls) {
          const [ss, Qs, fs] = ls;
          Ks = {
            tl: ss,
            aF: Qs === Os.Kb ? null : Qs,
            amountAddedToSlot: fs
          }
        }
        return this.settle(Ds), Ks
      }
      salvage(ss, Qs, fs) {
        let Ts;
        try {
          Ts = this.deps.tables.getItemId(Qs)
        } catch {
          return !1
        }
        return If(ss) && Number.isInteger(fs) && this.settle(this.queries().salvage(ss, Ts, Math.max(Math.min(fs, df), -df)))
      }
      craftingView(ss, Qs, fs) {
        var Ts;
        if (this.stopped) return null;
        const {
          api: ws,
          onError: Ds
        } = this.deps, Ks = ss ? Jf.encode(ss) : null;
        if (null !== Ks) {
          if (Ks.length > 1024) return Ds(new Error(`The crafting station ${ss}'s name is over 1024 bytes`)), null;
          const Qs = ws.memoryView(Uint8Array, ws.scratch(), Ks.length, "crafting_view's station");
          if (!Qs) return null;
          Qs.set(Ks)
        }
        const ls = If(Qs) && If(fs),
          Fs = ws.queries.craftingView(null !== (Ts = null === Ks || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ts ? Ts : 0, ls ? Qs : 0, ls ? fs : 0);
        return Fs < Os.nb.BYTES ? (ws.reportCorruption(`crafting_view's answer of ${Fs} bytes`), null) : ws.memoryData(ws.scratch(), Fs, 1, "crafting_view's answer")
      }
      queries() {
        var ss, Qs;
        return !1 === (null === (ss = (Qs = this.deps).beforeOp) || void 0 === ss ? void 0 : ss.call(Qs)) ? (this.stopped = !0, uf) : this.deps.api.queries
      }
      extras() {
        const {
          api: ss
        } = this.deps;
        return ss.memoryView(Uint32Array, ss.scratch(), 3, "a sync query's extra words")
      }
      settle(ss) {
        if (ss === Os.$c)(0, vf.b)();
        else if (ss !== Os.dd) {
          const Qs = this.deps.cmd();
          Qs && function(ss, Qs, fs) {
            return (0, vf.b)(), (0, Os._f)(ss, Qs, fs)
          }(Qs, 0, ss) || this.deps.onError(new Error(`Sync op ${ss}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ss !== Os.dd
      }
    }
    const qf = 1 / .6,
      mf = [0, 1, 0],
      Vf = [0, 0, 0],
      Ef = new Uint8Array(0),
      zf = 1.2 * NQ.i.wy,
      Yf = new TextEncoder,
      gf = [0, 0, 0],
      bf = [0, 0, 0],
      Wf = new Map;

    function Xf(ss) {
      let Qs = Wf.get(ss);
      return Qs || (Wf.size >= 64 && Wf.clear(), Qs = Yf.encode(`{"emitRate":${ss}}`), Wf.set(ss, Qs)), Qs
    }

    function Rf(ss) {
      return Number.isFinite(ss) && ss > 0 ? ss : 0
    }

    function Pf(ss, Qs) {
      for (let fs = 0; fs < 3; fs++) {
        const Ts = Math.abs(Qs[fs]);
        gf[fs] = ss[fs] - Ts, bf[fs] = 2 * Ts
      }
      return Number.isFinite(gf[0] + gf[1] + gf[2] + bf[0] + bf[1] + bf[2])
    }

    function of(ss, Qs) {
      return "pos1" === ss || "pos2" === ss ? void 0 : Qs
    }

    function Sf(ss, Qs, fs) {
      return ss.length > Os.wd.MaxOpts ? (fs(new Error(`${Qs}'s particle opts are over ${Os.wd.MaxOpts} bytes of JSON`)), null) : ss
    }
    const sT = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class QT {
      constructor(ss) {
        this.deps = ss, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ss, Qs) {
        var fs;
        const Ts = this.sink(),
          ws = null !== (fs = Qs.half) && void 0 !== fs ? fs : Vf;
        if (!Ts || this.live >= Os.wd.MaxLiveKeys || this.nextKey > Os.wd.MaxKey || !Pf(Qs.pos, ws)) return sT;
        const Ds = this.nextKey,
          Ks = Sf(function(ss) {
            var Qs, fs, Ts;
            const ws = JSON.stringify({
              texture: "string" === typeof ss.texture ? ss.texture : "smokePuff",
              gH: ss.gH,
              minLifeTime: ss.minLifeTime,
              maxLifeTime: ss.maxLifeTime,
              minSize: ss.minSize,
              maxSize: ss.maxSize,
              minEmitPower: ss.minEmitPower,
              maxEmitPower: ss.maxEmitPower,
              emitRate: Rf(ss.emitRate),
              gravity: null !== (Qs = ss.gravity) && void 0 !== Qs ? Qs : Vf,
              dir1: null !== (fs = ss.dir1) && void 0 !== fs ? fs : mf,
              dir2: null !== (Ts = ss.dir2) && void 0 !== Ts ? Ts : mf,
              colorGradients: ss.colorGradients,
              blendMode: ss.blendMode
            });
            return Yf.encode(ws)
          }(ss), "createParticles", this.deps.onError);
        return Ks && (0, Os.af)(Ts, 0, Ds, 0, Os.wd.PresetNone, 0, gf, bf, Ks) ? (this.nextKey++, this.live++, this.started = !0, new fT(this, this.session, Ds, ss, ws)) : sT
      }
      playEffect(ss) {
        const Qs = this.sink(),
          {
            pos1: fs,
            pos2: Ts
          } = ss;
        if (!Qs || !fs || !Ts) return;
        for (let Ds = 0; Ds < 3; Ds++) gf[Ds] = Math.min(fs[Ds], Ts[Ds]), bf[Ds] = Math.abs(Ts[Ds] - fs[Ds]);
        if (!Number.isFinite(gf[0] + gf[1] + gf[2] + bf[0] + bf[1] + bf[2])) return;
        const ws = Sf(Yf.encode(JSON.stringify(ss, of)), "playParticleEffect", this.deps.onError);
        ws && (0, Os.We)(Qs, 0, 0, Os.wd.PresetNone, Os.wd.HasBox, 0, gf, bf, ws)
      }
      burstPreset(ss, Qs, fs) {
        const Ts = this.sink(),
          ws = Math.min(Math.floor(fs), Os.wd.MaxBurst);
        if (!Ts || !Object.hasOwn(Os.Zb, ss) || !(ws > 0)) return;
        const Ds = zf;
        for (let Ks = 0; Ks < 3; Ks++) gf[Ks] = Qs[Ks] - Ds / 2, bf[Ks] = Ds;
        Number.isFinite(gf[0] + gf[1] + gf[2]) && (0, Os.We)(Ts, 0, 0, Os.Zb[ss], Os.wd.HasBox, ws, gf, bf, Ef)
      }
      sessionEnded() {
        this.session++;
        const ss = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ss || (0, Os.cf)(ss, 0)
      }
      sinkFor(ss) {
        return ss === this.session ? this.deps.cmd() : null
      }
      stop(ss, Qs) {
        const fs = this.sinkFor(ss);
        fs && (0, Os.df)(fs, 0, Qs) && this.live--
      }
    }
    class fT {
      constructor(ss, Qs, fs, Ts, ws) {
        this.owner = ss, this.session = Qs, this.key = fs, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(ws[0]), Math.abs(ws[1]), Math.abs(ws[2])], this.rate = Rf(Ts.emitRate), this.emitted = this.rate > 0;
        const Ds = Ts.maxLifeTime * qf * 1e3 + 250;
        this.stopDelayMs = Ds >= 0 ? Math.min(Ds, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ss, Qs) {
        const fs = this.sink();
        if (fs) {
          if (Qs)
            for (let ss = 0; ss < 3; ss++) this.half[ss] = Math.abs(Qs[ss]);
          Pf(ss, this.half) && (0, Os.gf)(fs, 0, this.key, Os.wd.HasBox, gf, bf, Ef)
        }
      }
      setEmitRate(ss) {
        const Qs = this.sink(),
          fs = Rf(ss);
        Qs && fs !== this.rate && (0, Os.gf)(Qs, 0, this.key, 0, Vf, Vf, Xf(fs)) && (this.rate = fs, this.emitted ||= fs > 0)
      }
      emit(ss) {
        const Qs = this.sink(),
          fs = Math.min(Math.floor(ss), Os.wd.MaxBurst);
        Qs && fs > 0 && (0, Os.We)(Qs, 0, this.key, Os.wd.PresetNone, 0, fs, Vf, Vf, Ef) && (this.emitted = !0)
      }
      emitPoints(ss, Qs, fs) {
        const Ts = this.sink(),
          ws = Math.min(Math.floor(fs), Os.wd.MaxPoints, Math.floor(Qs.length / 4));
        if (!Ts || !(ws > 0) || !Number.isFinite(ss[0] + ss[1] + ss[2])) return;
        const Ds = new Uint8Array(Qs.buffer, Qs.byteOffset, ws * Os.wd.PointBytes);
        (0, Os._e)(Ts, 0, this.key, ws, ss, Ds) && (this.emitted = !0)
      }
      setDirections(ss, Qs) {
        const fs = this.sink();
        if (!fs || !Number.isFinite(ss[0] + ss[1] + ss[2] + Qs[0] + Qs[1] + Qs[2])) return;
        const Ts = Yf.encode(JSON.stringify({
          dir1: [ss[0], ss[1], ss[2]],
          dir2: [Qs[0], Qs[1], Qs[2]]
        }));
        (0, Os.gf)(fs, 0, this.key, 0, Vf, Vf, Ts)
      }
      stop() {
        const ss = this.sink();
        this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, Os.gf)(ss, 0, this.key, 0, Vf, Vf, Xf(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const TT = ff.p,
      wT = new TextDecoder;

    function DT(ss, Qs) {
      const {
        serverIds: fs,
        kinds: Ts
      } = ss;
      let ws = 0;
      for (let Ds = 0; Ds < fs.length; Ds++) {
        const ss = fs[Ds];
        if (ss !== Os.Qc && !cs(Ts[Ds])) {
          if (ws === Qs.length) {
            const ss = new Int32Array(Math.max(64, 2 * ws));
            ss.set(Qs), Qs = ss
          }
          Qs[ws++] = ss
        }
      }
      return {
        ids: Qs,
        count: ws
      }
    }

    function KT(ss, Qs) {
      return ss.length >= Qs ? ss : new Int32Array(Math.max(Qs, 2 * ss.length))
    }

    function lT(ss, Qs, fs, Ts) {
      for (let ws = 0; ws < fs; ws += 4096) {
        const Ds = Math.min(4096, fs - ws),
          Ks = ss.memoryView(Int32Array, ss.scratch(), Ds, "entity_info_batch's ids");
        if (!Ks) return !1;
        Ks.set(Qs.subarray(ws, ws + Ds));
        const ls = ss.queries.entityInfoBatch(Ds),
          Fs = 4294967295 === ls ? null : ss.memoryData(ss.scratch(), ls, 4, "entity_info_batch's records");
        if (!Fs) return !1;
        for (let ss = 0; ss + Os.Qb.BYTES <= ls;) {
          const Qs = Os.Qb.len(Fs, ss);
          Ts(Os.Qb.serverId(Fs, ss), FT(Fs, ss, Qs)), ss += Os.Qb.BYTES + (0, as.Ne)(Qs)
        }
      }
      return !0
    }

    function FT(ss, Qs, fs) {
      var Ts, ws, Ds;
      const Ks = Os.Qb.kind(ss, Qs),
        ls = 0 === Ks ? null : Gs(Ks);
      if (null === ls) return null;
      const Fs = Os.Qb.variation(ss, Qs),
        vs = Os.Qb.pose(ss, Qs),
        Us = Os.Qb.meta(ss, Qs),
        Hs = Os.Qb.mesh(ss, Qs),
        as = 0 !== (Os.Qb.flags(ss, Qs) & Os.Pb.HasOpts),
        Bs = TT[ls];
      return Object.freeze({
        type: ls,
        variation: Fs === Os.Xc ? void 0 : null !== (Ts = null !== (ws = null === Bs || void 0 === Bs ? void 0 : Bs[Fs]) && void 0 !== ws ? ws : null === Bs || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== Ts ? Ts : "default",
        pose: vs === Os.dc ? void 0 : null !== (Ds = Os.Gb[vs]) && void 0 !== Ds ? Ds : Os.Gb[0],
        metaInfo: Us === Os.dc ? void 0 : Os.Ic[Us],
        meshKind: Hs === Os.dc ? void 0 : Os.Ec[Hs],
        meshOpts: as ? wT.decode(new Uint8Array(ss.buffer, ss.byteOffset + Qs + Os.Qb.BYTES, fs)) : void 0
      })
    }
    const vT = 1,
      UT = 2;
    class HT {
      constructor(ss) {
        this.deps = ss, this.wanted = 0, this.Vl = !1, this.refused = !1
      }
      get on() {
        return this.Vl
      }
      want(ss, Qs) {
        this.wanted = Qs ? this.wanted | ss : this.wanted & ~ss;
        const fs = 0 !== this.wanted;
        if (fs === this.Vl) return;
        const Ts = this.deps.cmd();
        null !== Ts ? (0, Os.fg)(Ts, 0, fs ? 1 : 0) ? (this.Vl = fs, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.Vl = !1
      }
    }
    class aT {
      constructor(ss) {
        this.deps = ss, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ss) {
        var Qs;
        return this.complete || this.fill(), null !== (Qs = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== Qs ? Qs : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ss) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ss = new Int32Array(2 * this.pending.length);
            ss.set(this.pending), this.pending = ss
          }
          this.pending[this.pendingCount++] = ss
        }
      }
      removed(ss) {
        this.entries.size > 0 && this.entries.delete(String(ss))
      }
      refresh() {
        const ss = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ss > 0 && this.complete) {
          const {
            api: Qs
          } = this.deps;
          let fs = 0;
          const Ts = this.ids = KT(this.ids, ss);
          for (let ws = 0; ws < ss; ws++) {
            const ss = this.pending[ws],
              Ds = Qs.indexById.get(ss);
            void 0 === Ds || cs(Qs.kinds[Ds]) ? this.entries.delete(String(ss)) : Ts[fs++] = ss
          }
          fs > 0 && !this.batch(Ts, fs) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(vT, !1)
      }
      fill() {
        const {
          api: ss
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ss
          } = this.deps, Qs = ss.on;
          ss.want(vT, !0), !Qs && ss.on && (this.refill = this.midFrame)
        }
        const {
          ids: Qs,
          count: fs
        } = DT(ss, this.ids);
        this.ids = Qs, fs > 0 && !this.batch(Qs, fs) && (this.refill = !0)
      }
      batch(ss, Qs) {
        return lT(this.deps.api, ss, Qs, ((ss, Qs) => {
          null === Qs ? this.entries.delete(String(ss)) : this.entries.set(String(ss), Qs)
        }))
      }
    }
    var BT = fs(5932);

    function OT(ss) {
      if ("message" !== ss.type || ss.iK !== BT.oc.NewClientOptions || ss.payloadKind !== as.pc.Msgpack) return null;
      const Qs = (0, Vs.b)(ss.payload);
      if (null === Qs || "object" !== typeof Qs || Array.isArray(Qs)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Qs
    }
    var AT = fs(1319),
      MT = fs(38707);

    function yT(ss, Qs, fs, Ts, ws, Ds, ls) {
      var Fs, vs, Us;
      switch (ss) {
        case Os.Wd.ToggleMenu: {
          const ss = Os.K[Qs];
          Ks.k.oU("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
          break
        }
        case Os.Wd.EditBoard:
          Ks.k.oU("EditBoard", {
            pos: 0 === Qs ? null : fs
          });
          break;
        case Os.Wd.EditCodeBlock:
        case Os.Wd.ViewCodeBlock:
          Ks.k.oU("EditCodeBlock", {
            pos: fs,
            canChangePos: ss === Os.Wd.EditCodeBlock
          });
          break;
        case Os.Wd.EditCustomLobbyBlock:
          Ks.k.oU("EditCustomLobbyBlock", {
            pos: fs
          });
          break;
        case Os.Wd.OpenIronChest:
          Ks.k.oU("OpenIronChest", {
            pos: fs
          });
          break;
        case Os.Wd.EditNameTag:
          Ks.k.oU("EditNameTag", null !== (Fs = null === (vs = ws.Vl()) || void 0 === vs || null === (Us = vs.attributes.customAttributes) || void 0 === Us ? void 0 : Us.text) && void 0 !== Fs ? Fs : "");
          break;
        case Os.Wd.EditBook: {
          var Hs, as, As;
          const ss = null === (Hs = ws.Vl()) || void 0 === Hs ? void 0 : Hs.attributes;
          Ks.k.oU("EditBook", {
            pages: (0, AT.K)(null === ss || void 0 === ss || null === (as = ss.customAttributes) || void 0 === as ? void 0 : as.pages),
            title: null !== (As = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== As ? As : "Title",
            isPublished: !(null === ss || void 0 === ss || !ss.customDescription)
          });
          break
        }
        case Os.Wd.CantChangeBlock:
          ! function(ss, Qs) {
            const fs = Qs.getClientOption("cantChangeError"),
              Ts = Qs.getClientOption(ss ? "cantBuildError" : "cantBreakError"),
              ws = ss ? fs : Ts;
            (Qs.getClientOption("canChange") || ws || "You cannot modify this block" !== fs) && Ks.k.oU("showBottomMessage", {
              message: Ts || fs,
              type: "Error"
            })
          }(1 === Qs, Ds);
          break;
        case Os.Wd.MiddleBarStart:
          Ks.k.oU("middleScreenBarInitiate", {
            duration: Ts,
            XD: 1 === fs[0],
            horizBarRemOffset: Qs
          });
          break;
        case Os.Wd.MiddleBarStop:
          Ks.k.oU("middleScreenBarRemove");
          break;
        case Os.Wd.Hitmarker:
          Ks.k.oU("localGunHitmarker", {
            bD: 1 === Qs
          });
          break;
        case Os.Wd.ShotsLeft:
          Ks.k.oU("localPlayerNewShotsLeft", Ts);
          break;
        case Os.Wd.AimingOverlay:
          Ks.k.oU("aimingOverlay", 3 === (3 & Qs) ? "sniper" : "none");
          break;
        case Os.Wd.BottomMessage:
          Ks.k.oU("showBottomMessage", JSON.parse(ls()));
          break;
        case Os.Wd.Crosshair:
          ws.inaccuracy = (0, Es.f)(Ts), (0, MT.e)().crosshairAccuracy(ws.inaccuracy);
          break;
        case Os.Wd.ChargeStage:
          break;
        case Os.Wd.EmoteWheelClose:
          Ks.k.oU("requestEmoteWheelClose");
          break;
        case Os.Wd.BlockMined:
          Ks.k.oU("localBlockMined");
          break;
        default:
          throw new Bs.d(`UiEvent of no kind: what ${ss}`)
      }
    }
    var eT = fs(40010),
      nT = fs(35723),
      NT = fs(2184),
      cT = fs(38786),
      GT = fs(35737),
      jT = fs(5913);
    const CT = 10,
      kT = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      hT = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      ZT = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function LT(ss, Qs) {
      let fs, Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ds = () => (fs = (0, NT.m)(fs, Qs()), fs);
      return {
        current: Ds,
        watch(Qs) {
          const fs = () => {
              Qs(Ds())
            },
            Ks = [ss.watch(fs)];
          return null !== Ts && Ks.push((0, NT.p)((ss => {
            ss.some(Ts) && fs()
          }))), null !== ws && Ks.push(ws(fs)), () => {
            for (const ss of Ks) ss()
          }
        }
      }
    }

    function dT(ss) {
      return ss && {
        name: ss.name,
        amount: ss.amount,
        attributes: ss.attributes
      }
    }
    const tT = new WeakMap;

    function JT(ss) {
      let Qs = tT.get(ss);
      return void 0 === Qs && (Qs = (0, GT.creativeItemIds)().map((Qs => ({
        name: ss.nameOfId(Qs),
        amount: ss.isStackableId(Qs) ? 1 : null,
        attributes: (0, eT.b)("Gun" === (0, GT.itemTypeOf)(Qs) ? {
          type: "Gun",
          clipSize: (0, GT.clipSizeOf)(Qs)
        } : void 0)
      }))), tT.set(ss, Qs)), Qs
    }

    function rT(ss, Qs, fs, Ts) {
      const ws = Qs => (ss.flush(Ts), Qs),
        Ds = fs => {
          var Ts, ws, Ds, Ks, ls, Fs, vs;
          const Us = ss.slot(fs);
          if (!Us) return null;
          const {
            rootName: Hs,
            metaStr: as
          } = Qs.getMetaInfo(Us.name);
          return {
            name: Us.name,
            amount: Us.amount,
            attributes: Us.attributes,
            instance: ss.instance(fs),
            displayName: null !== (Ts = Us.attributes.customDisplayName) && void 0 !== Ts ? Ts : Qs.getDisplayName(Hs),
            requiresAmmo: "RequiresAmmo" === as,
            clipSize: null !== (ws = null !== (Ds = null === (Ks = Us.attributes.customAttributes) || void 0 === Ks || null === (ls = Ks.gunStats) || void 0 === ls ? void 0 : ls.clipSize) && void 0 !== Ds ? Ds : null === (Fs = Qs.getGunStats(Hs)) || void 0 === Fs ? void 0 : Fs.clipSize) && void 0 !== ws ? ws : null === (vs = Us.typeObj) || void 0 === vs ? void 0 : vs.clipSize
          }
        },
        ls = function(ss, Qs) {
          let fs = null,
            Ts = {
              focus: null,
              recipes: [],
              detail: null
            },
            ws = -1;
          const Ds = new Set;
          return {
            read() {
              var Ds, Ks;
              if (null === fs) return null !== Ts.focus && (Ts = {
                ...Ts,
                focus: null
              }), Ts;
              if (Ts.focus === fs && ws === ss.changes) return Ts;
              if (ws = ss.changes, 0 === ss.length) return Ts = {
                focus: fs,
                recipes: [],
                detail: null
              }, Ts;
              let ls = 0;
              if (null !== fs.recipe) try {
                ls = Qs.getItemId(fs.recipe.name)
              } catch {}
              const Fs = ss.craftingView(fs.station, ls, null !== (Ds = null === (Ks = fs.recipe) || void 0 === Ks ? void 0 : Ks.dl) && void 0 !== Ds ? Ds : 0);
              return Ts = null === Fs ? {
                focus: fs,
                recipes: [],
                detail: null
              } : function(ss, Qs, fs) {
                let Ts = Os.nb.BYTES;
                const ws = [];
                for (let Us = Os.nb.recipes(ss, 0); Us > 0; Us--) {
                  const fs = Os.eb.flags(ss, Ts),
                    Ds = {
                      name: Qs.nameOfId(Os.eb.item(ss, Ts)),
                      dl: Os.eb.recipe(ss, Ts),
                      requires: [],
                      produces: Os.eb.produces(ss, Ts),
                      haveIngredients: 0 !== (fs & Os.ab.HaveIngredients),
                      listed: 0 !== (fs & Os.ab.Listed)
                    };
                  let Ks = Os.eb.requires(ss, Ts);
                  for (Ts += Os.eb.BYTES; Ks > 0; Ks--) {
                    const fs = Os.ib.items(ss, Ts);
                    Ds.requires.push({
                      items: pT(ss, Ts + Os.ib.BYTES, fs, Qs),
                      amt: Os.ib.amount(ss, Ts)
                    }), Ts += Os.ib.BYTES + 2 * fs
                  }
                  ws.push(Ds)
                }
                const Ds = Os.nb.flags(ss, 0);
                if (null === fs.recipe || 0 === (Ds & Os.jb.Detail)) return {
                  focus: fs,
                  recipes: ws,
                  detail: null
                };
                const Ks = {},
                  ls = {};
                for (let Us = Os.nb.ingredients(ss, 0); Us > 0; Us--) {
                  const fs = Os.Z.item(ss, Ts),
                    ws = Os.Z.from(ss, Ts),
                    Ds = Os.Z.amount(ss, Ts);
                  Ts += Os.Z.BYTES;
                  const Fs = ws === Os.J ? null : pT(ss, Ts, ws, Qs);
                  if (null !== Fs && (Ts += 2 * ws), 0 === fs) continue;
                  const vs = Qs.nameOfId(fs);
                  Ks[vs] = Ds, null !== Fs && (ls[vs] = Fs)
                }
                const {
                  name: Fs,
                  dl: vs
                } = fs.recipe;
                return {
                  focus: fs,
                  recipes: ws,
                  detail: {
                    name: Fs,
                    dl: vs,
                    craftAllTimes: Os.nb.craftAllTimes(ss, 0),
                    roomForOne: 0 !== (Ds & Os.jb.RoomForOne),
                    resultStackable: Boolean(Qs.getItemStat(Fs, "stackable")),
                    amounts: Ks,
                    ingredientsCraftedFrom: ls
                  }
                }
              }(Fs, Qs, fs), Ts
            },
            setFocus(ss) {
              fs = ss;
              for (const Qs of [...Ds]) Qs()
            },
            watchFocus: ss => (Ds.add(ss), () => {
              Ds.delete(ss)
            })
          }
        }(ss, Qs);
      return {
        states: {
          inventory: LT(ss, (() => {
            const fs = ss.length;
            if (0 === fs) return kT;
            const Ts = [];
            for (let Qs = 0; Qs < Os.md; Qs++) Ts.push(dT(ss.slot(Qs)));
            const ws = ss.slotIcon,
              Ds = Ts[ss.selectedSlot];
            0 !== ws && Ds && (Ts[ss.selectedSlot] = {
              ...Ds,
              icon: Qs.nameOfId(ws)
            });
            const Ks = !0 === Qs.getClientOption("creative");
            let ls = [],
              Fs = null;
            if (fs > Os.md) {
              for (let Qs = Os.md; Qs < fs; Qs++) ls.push(dT(ss.slot(Qs)));
              Fs = {
                type: null,
                pos: [...ss.cs],
                numSlots: fs - Os.md,
                ironChest: null
              }
            } else Ks && (ls = JT(Qs));
            return {
              player: Ts,
              chestOrCreative: ls,
              chest: Fs,
              creative: Ks,
              selectedSlot: ss.selectedSlot,
              freeSlots: ss.freeSlots()
            }
          }), (0, NT.k)("creative")),
          hotbar: LT(ss, (() => {
            if (0 === ss.length) return hT;
            const Qs = [];
            for (let ss = 0; ss < CT; ss++) Qs.push(Ds(ss));
            return {
              items: Qs,
              ammo: ss.amountOf("Ammo"),
              selectedSlot: ss.selectedSlot
            }
          }), (0, NT.h)("DisplayName", "GunStats")),
          crafting: LT(ss, ls.read, null, ls.watchFocus),
          heldItemAim: LT(ss, (() => {
            var Qs;
            if (!fs()) return ZT;
            const Ts = null === (Qs = ss.Vl()) || void 0 === Qs ? void 0 : Qs.typeObj,
              ws = "Gun" === (null === Ts || void 0 === Ts ? void 0 : Ts.type);
            return {
              gun: ws,
              aimable: ws || !0 === (null === Ts || void 0 === Ts ? void 0 : Ts.showsAimingUi),
              chargeName: "Chargeable" === (null === Ts || void 0 === Ts ? void 0 : Ts.type) ? Ts.name : null
            }
          }), null, (ss => function(ss, Qs) {
            let fs = ss();
            return (0, jT.v)((() => {
              const Ts = ss();
              Ts !== fs && (fs = Ts, Qs(Ts))
            }))
          }(fs, ss)))
        },
        events: {
          hotbarSlotRequested: (0, NT.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, NT.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, NT.c)("numkeyPressed"),
          inventoryDropRequested: (0, NT.c)("DropInvenItem"),
          chestToggled: (0, NT.c)("chestToggleFromServer"),
          chestRefreshed: (0, NT.c)("chestRefreshedFromServer", IT),
          inventorySynced: (0, NT.c)("syncedInvenFromServer", IT),
          enchantingTableOpened: (0, NT.c)("enchantingTable", (ss => {
            let {
              position: fs,
              hl: Ts
            } = ss;
            return {
              position: [...fs],
              blockName: Qs.getMetaInfo(Ts).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Qs) {
            ss.selectSlot(Qs), ss.flush(Ts)
          },
          removeInventoryItem(Qs) {
            let {
              slot: fs,
              amount: Ts,
              drop: Ds
            } = Qs;
            return ws(ss.remove(fs, Ts, Ds))
          },
          swapInventorySlots(Qs) {
            let {
              a: fs,
              b: Ts
            } = Qs;
            return ws(ss.swap(fs, Ts))
          },
          moveInventoryItem(Qs) {
            let {
              from: fs,
              to: Ts,
              amount: Ds
            } = Qs;
            return ws(ss.move(fs, Ts, Ds))
          },
          quickMoveInventoryItem(Qs) {
            let {
              slot: fs,
              start: Ts,
              end: Ds,
              amount: Ks
            } = Qs;
            return ws(ss.quickMove(fs, Ts, Ds, Ks))
          },
          closeChest() {
            ss.closeChest(), ss.flush(Ts), Ks.k.oU("chestClosedByPlayer")
          },
          focusCrafting(ss) {
            ls.setFocus(ss)
          },
          craftRecipe(Qs) {
            let {
              name: fs,
              dl: Ts,
              times: Ds
            } = Qs;
            return ws(ss.craft(fs, Ts, Ds))
          },
          salvageItem(Qs) {
            let {
              slot: fs,
              name: Ts,
              amount: Ds
            } = Qs;
            return ws(ss.salvage(fs, Ts, Ds))
          },
          enchantItem(Qs) {
            let {
              slot: fs,
              level: Ts,
              tablePos: ws
            } = Qs;
            ss.enchant(fs, Ts, ws)
          }
        },
        queries: {
          enchantingOffer(fs) {
            let {
              slot: Ts,
              blockName: ws
            } = fs;
            return function(ss, Qs, fs, Ts) {
              const ws = ss.slot(fs);
              if (!ws || !Qs.getClientOption("canCraft") || !(0, nT.q)(Ts) || (0, nT.m)(ws.attributes)) return uT;
              const Ds = (0, GT.enchantmentPerksOf)(Qs.getItemId(ws.name));
              if (0 === Ds.length) return uT;
              const Ks = [];
              for (let ls = 0; ls < cT.f; ls++) {
                const {
                  commonProb: ss,
                  uncommonProb: Qs,
                  rareProb: fs,
                  epicProb: ws,
                  legendaryProb: Ds,
                  level: Fs
                } = (0, nT.f)(Ts, ls);
                Ks.push({
                  level: Fs,
                  odds: [ss, Qs, fs, ws, Ds].map((ss => 100 * ss))
                })
              }
              return {
                perks: [...Ds],
                options: Ks
              }
            }(ss, Qs, Ts, ws)
          }
        }
      }
    }
    const uT = Object.freeze({
      perks: [],
      options: []
    });

    function IT() {
      return null
    }

    function pT(ss, Qs, fs, Ts) {
      const ws = [];
      for (let Ds = 0; Ds < fs; Ds++) {
        const fs = ss.getUint16(Qs + 2 * Ds, !0);
        0 !== fs && ws.push(Ts.nameOfId(fs))
      }
      return ws
    }
    class xT {
      constructor(ss) {
        this.api = ss, this.positions = new Map, this.targeted = {
          nss: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          wM: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ss) {
        let Qs = this.positions.get(ss);
        return Qs || (this.api.checkValid(ss) || this.api.isLocal(ss) ? (Qs = [NaN, NaN, NaN], this.api.readPosition(ss, Qs), this.positions.set(ss, Qs), Qs) : null)
      }
      Cfs() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Qs, fs] of this.positions) this.api.readPosition(Qs, fs) || this.api.checkValid(Qs) || this.api.isLocal(Qs) || this.positions.delete(Qs);
        const ss = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Os.s.playerFlags(ss, 0) & Os.yd.Breaking) && Os.s.breakingProgress(ss, 0) >= 0, this.isBreaking)
          for (let Qs = 0; Qs < 3; Qs++) this.breaking[Qs] = Os.s.breakingPos(ss, 0, Qs)
      }
      refreshTarget() {
        const ss = this.api.apiView,
          Qs = Os.s.targetBlockId(ss, 0);
        if (this.hasTarget = Qs !== Os.Tc, this.hasTarget) {
          const fs = this.targeted;
          fs.nss = Qs;
          for (let Qs = 0; Qs < 3; Qs++) fs.position[Qs] = Os.s.targetBlock(ss, 0, Qs), fs.normal[Qs] = Os.s.targetNormal(ss, 0, Qs), fs.wM[Qs] = Os.s.targetAdjacent(ss, 0, Qs)
        }
      }
      despawned(ss) {
        const Qs = this.positions.get(ss);
        Qs && !this.api.isLocal(ss) && (Qs.fill(NaN), this.positions.delete(ss))
      }
    }
    var qT = fs(43014),
      mT = fs(42997),
      iT = fs(38403),
      VT = fs(38494);
    const ET = 1,
      zT = 2;
    class YT {
      constructor() {
        this.game = new VT.f, this.client = new VT.f, this.Vl = 0, this.movesFly = null
      }
      setGame(ss) {
        if (null === ss || "object" !== typeof ss) return !1;
        const {
          key: Qs,
          value: fs
        } = ss;
        return "string" === typeof Qs && (this.game.setBooleanType(Qs, Boolean(fs)), !0)
      }
      setClient(ss, Qs) {
        this.client.setBooleanType(ss, Qs)
      }
      clearGame() {
        this.game = new VT.f, this.movesFly = null
      }
      setMovesFly(ss) {
        this.movesFly = ss
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? ET : 0) | (this.client._getTotalBooleanVal() ? zT : 0)
      }
      write(ss) {
        const Qs = this.perms(),
          {
            movesFly: fs
          } = this;
        if (Qs === this.Vl && null === fs) return !0;
        let Ts = Os.Tb.Keep;
        return null !== fs && (Ts = fs ? Os.Tb.On : Os.Tb.Off), !(!ss || !(0, Os.qe)(ss, 0, Ts, Qs, fs ? 1 : 0)) && (this.Vl = Qs, this.movesFly = null, !0)
      }
    }
    var gT = fs(43155);
    class bT {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ss, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: ls.d,
          get y() {
            return Qs()
          }
        }
      }
      get hasView() {
        const ss = this.api.apiView,
          Qs = Os.s.viewProj;
        return 0 !== Qs(ss, 0, 3) || 0 !== Qs(ss, 0, 7) || 0 !== Qs(ss, 0, 11) || 0 !== Qs(ss, 0, 15)
      }
      get cameraPosition() {
        const ss = this.api.apiView,
          {
            eye: Qs
          } = this;
        for (let fs = 0; fs < 3; fs++) Qs[fs] = Os.s.eye(ss, 0, fs);
        return Qs
      }
      get cameraDirection() {
        const ss = this.api.apiView,
          Qs = Os.s.viewProj,
          fs = Qs(ss, 0, 3),
          Ts = Qs(ss, 0, 7),
          ws = Qs(ss, 0, 11),
          Ds = Math.hypot(fs, Ts, ws),
          {
            forward: Ks
          } = this;
        return Ds > 0 && (Ks[0] = fs / Ds, Ks[1] = Ts / Ds, Ks[2] = ws / Ds), Ks
      }
      get cameraHeading() {
        return Os.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Os.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Os.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Os.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ss) {
        return this.screenPos(ss, !0)
      }
      screenPos(ss, Qs) {
        this.clip(ss, Qs);
        const {
          clipX: fs,
          clipY: Ts,
          clipW: ws
        } = this;
        if (ws > 0) {
          const ss = fs / ws * 50,
            Qs = -Ts / ws * 50;
          return Math.abs(ss) <= this.screenBandPct.x && Math.abs(Qs) <= this.screenBandPct.y ? {
            x: 50 + ss,
            y: 50 + Qs
          } : this.clampToBand(ss, Qs)
        }
        const Ds = this.cameraPosition,
          Ks = Math.hypot(ss[0] - Ds[0], ss[1] - Ds[1], ss[2] - Ds[2]),
          ls = this.api.apiView,
          Fs = Os.s.viewProj,
          vs = Ks > 0 ? fs / Ks : 0,
          Us = Ks > 0 ? -Ts / Ks : 0,
          Hs = Math.hypot(Fs(ls, 0, 1), Fs(ls, 0, 5), Fs(ls, 0, 9)),
          as = vs / Math.hypot(Fs(ls, 0, 0), Fs(ls, 0, 4), Fs(ls, 0, 8)),
          Bs = Us / Hs,
          As = !(Math.abs(as) >= .001 || Math.abs(Bs) >= .001);
        return this.clampToBand(vs, As ? -(Hs || 1) : Us)
      }
      projectDirectionToScreenPos(ss) {
        if (!this.hasView) return;
        const Qs = this.cameraPosition,
          fs = this.along;
        for (let Ts = 0; Ts < 3; Ts++) fs[Ts] = Qs[Ts] + 10 * ss[Ts];
        return this.screenPos(fs, !1)
      }
      projectWorldPosToViewport(ss) {
        this.clip(ss, !0);
        const {
          clipX: Qs,
          clipY: fs,
          clipW: Ts
        } = this;
        return Ts > 0 ? {
          x: 50 + Qs / Ts * 50,
          y: 50 - fs / Ts * 50
        } : null
      }
      clip(ss, Qs) {
        Qs && (0, gT.e)();
        const fs = this.api.apiView,
          Ts = ss[0] - Os.s.origin(fs, 0, 0),
          ws = ss[1] - Os.s.origin(fs, 0, 1),
          Ds = ss[2] - Os.s.origin(fs, 0, 2),
          Ks = Os.s.viewProj;
        this.clipX = Ks(fs, 0, 0) * Ts + Ks(fs, 0, 4) * ws + Ks(fs, 0, 8) * Ds + Ks(fs, 0, 12), this.clipY = Ks(fs, 0, 1) * Ts + Ks(fs, 0, 5) * ws + Ks(fs, 0, 9) * Ds + Ks(fs, 0, 13), this.clipW = Ks(fs, 0, 3) * Ts + Ks(fs, 0, 7) * ws + Ks(fs, 0, 11) * Ds + Ks(fs, 0, 15)
      }
      clampToBand(ss, Qs) {
        return (0, ls.g)(ss, Qs, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var WT = fs(5945);
    const XT = new TextEncoder,
      RT = new Uint8Array(Os.P * Os.O);
    class PT {
      constructor() {
        this.buttons = [], this.Vl = !0
      }
      set(ss) {
        this.buttons = ss, this.Vl = !1
      }
      attached() {
        this.Vl = 0 === this.buttons.length
      }
      write(ss) {
        if (this.Vl) return;
        const Qs = new Uint8Array(Os.P),
          fs = new Uint8Array(Os.P);
        let Ts = 0,
          ws = 0;
        for (const {
            id: Ds,
            keycode: Ks
          }
          of this.buttons) {
          if (Ts === Os.P) break;
          const {
            read: ss,
            written: ls
          } = XT.encodeInto(Ds, RT.subarray(ws, ws + Os.O));
          if (ss < Ds.length) continue;
          const Fs = WT.o[Ks];
          Qs[Ts] = "number" === typeof Fs ? Fs : 0, fs[Ts] = ls, Ts++, ws += ls
        }
        this.Vl = (0, Os.de)(ss, 0, Ts, Qs, fs, RT.subarray(0, ws))
      }
    }

    function oT(ss, Qs, fs) {
      const Ts = XT.encode(Qs);
      return Ts.length <= Os.O && function(ss, Qs, fs, Ts) {
        return (0, vf.b)(), (0, Os.if)(ss, Qs, fs, Ts)
      }(ss, 0, fs ? 1 : 0, Ts)
    }
    var ST = fs(41295);
    const sw = new TextDecoder,
      Qw = new TextEncoder,
      fw = new Uint8Array(0),
      Tw = [0, 0, 0],
      ww = {
        off: Os.Bd.Off,
        key: Os.Bd.Key,
        touch: Os.Bd.Touch
      };
    class Dw {
      constructor(ss) {
        var Qs;
        this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new PT, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Zs.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new YT, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.KH = ss => {
          if ((0, Bs.k)(ss)) throw ss;
          this.onError(ss)
        }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (Qs = ss.onError) && void 0 !== Qs ? Qs : ss => {
          console.error("Error in client game callback", ss)
        }, this.renderFrame = new bT(this.api, ss.screenBandY), this.live = new xT(this.api), this.chunks = new aQ(this.api.memory, (() => this.api.apiView)), this.items = new xf({
          api: this.api,
          tables: ss.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ss.beforeOp
        });
        const fs = () => this.stopped() ? null : this.cmd,
          Ts = () => this.sessionLive;
        this.entityInfoWatch = new HT({
          cmd: fs,
          onError: this.onError
        }), this.entityInfo = new aT({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Ts
        }), this.particles = new QT({
          cmd: fs,
          isSessionLive: Ts,
          onError: this.onError
        }), this.clientApi = new Zf({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ss.tables,
          cmd: fs,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Ts,
          beforeWrite: () => {
            var Qs;
            if (this.stopped()) return !1;
            const fs = this.generation;
            return !1 !== (null === (Qs = ss.beforeWrite) || void 0 === Qs ? void 0 : Qs.call(ss)) && fs === this.generation
          },
          playerDbId: () => {
            const ss = this.session;
            if (null === ss) throw new Error("No game session has started, so the local player has no DB id");
            return ss.playerDbId
          },
          playSound: ss.playSound,
          preloadSounds: ss.preloadSounds,
          hasPackModel: ss.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Rs({
          api: this.api,
          reportError: Qs => {
            var fs;
            this.KH(Qs), null === (fs = ss.reportCameraFault) || void 0 === fs || fs.call(ss, Qs)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ss.cameraScreen,
          showFacing: ss.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= rT(this.items, this.tables, (() => this.localPlayerAlive()), this.KH), this.itemSources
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
      clickCodeBlock(ss) {
        const Qs = this.sessionLive ? this.sendCmd() : null;
        return null !== Qs && (fs = Qs, Ts = 0, ws = ss[0], Ds = ss[1], Ks = ss[2], (0, vf.b)(), (0, Os.je)(fs, Ts, ws, Ds, Ks));
        var fs, Ts, ws, Ds, Ks
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ss) {
        const Qs = this.liveCmd();
        return null === Qs ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, Os.Yf)(Qs, 0, ss, 1))
      }
      xI(ss) {
        const Qs = this.stopped() ? null : this.cmd;
        return null !== Qs && (0, Os.Tf)(Qs, 0, ss ? 1 : 0)
      }
      respawn() {
        const ss = this.sessionLive ? this.sendCmd() : null;
        return null !== ss && (Qs = ss, fs = 0, (0, vf.b)(), (0, Os.tf)(Qs, fs));
        var Qs, fs
      }
      bindCustomButtonKeys(ss) {
        this.customButtons.set(ss)
      }
      pressCustomButton(ss, Qs) {
        const fs = this.sessionLive ? this.sendCmd() : null;
        return null !== fs && oT(fs, ss, Qs)
      }
      padMove(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this.liveCmd();
        return null !== Ks && (0, Os.Te)(Ks, 0, ss, Qs, fs, Ts, ws, Ds)
      }
      thirdPersonFor(ss) {
        const Qs = this.liveCmd();
        return null !== Qs && (0, Os.bg)(Qs, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
      }
      send(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Ts && Uf(Ts, fs ? as.zd : 0, ss, (0, Vs.c)(Qs))
      }
      socketAttached(ss) {
        this.openSocket = ss, this.socketLeftSinceAttach = !1
      }
      socketDetached(ss) {
        this.openSocket === ss && (this.openSocket = 0)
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
      attach(ss) {
        const Qs = () => ss.isStopped;
        this.stopped = Qs, this.cmd = ss.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const fs = this.api.apiView;
        this.overflowGen = Os.s.eventOverflowGen(fs, 0), this.resyncOwed = 0 !== Os.s.eventOverflowMask(fs, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
          this.api.walk(ss, this, Qs)
        }))
      }
      watchPromptPick(ss) {
        this.promptWatch = ss, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Kw(Os.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Os.oc.None : Os.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Os.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ss || ss >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ss, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ss) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ss)
      }
      netEvent(ss) {
        "connection" === ss.type ? ss.phase === as.y.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== as.y.Left && ss.phase !== as.y.Closed || ss.conn !== this.activeConn ? ss.phase === as.y.Resumed && 0 !== this.activeConn && ss.conn > this.closedThrough && (this.activeConn = ss.conn) : this.closeGame() : ss.conn === this.activeConn && 0 !== ss.conn && (ss.iK === mT.v ? this.gunHit(ss.payload) : ss.iK === BT.oc.EditItemCraftingRecipes || ss.iK === mT.T ? this.items.touch() : (this.serverOptions(ss), this.gameMessage(ss)));
        const Qs = this.options.onNetEvent;
        Qs && this.guard((() => {
          Qs(ss)
        }))
      }
      serverOptions(ss) {
        const Qs = this.options.serverOptions,
          fs = Qs ? this.decoded(OT, ss) : null;
        if (Qs && fs) {
          this.guard((() => {
            Qs.applyNewClientOptions(fs)
          }));
          const ss = fs.holdThirdPerson;
          void 0 !== ss && (this.thirdPersonWanted = ss, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ss) {
        let Qs = null;
        try {
          Qs = function(ss) {
            if ("message" !== ss.type || ss.iK !== BT.oc.GameCodeMessage || ss.payloadKind !== as.pc.Msgpack) return null;
            const Qs = (0, Vs.b)(ss.payload);
            if (null === Qs || "object" !== typeof Qs || "string" !== typeof Qs.messageType) throw new Error("GameCodeMessage without a messageType");
            return Qs
          }(ss)
        } catch (fs) {
          this.sessionLive && this.onError(fs)
        }
        if (Qs) {
          const {
            messageType: ss,
            data: fs
          } = Qs;
          if ((0, rs.g)(ss)) return void this.guard((() => {
            (0, rs.e)(ss, fs)
          }));
          "freeCamPerms" === ss && this.freeCam.setGame(fs) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Qs => {
            Qs.onReceivedMessageFromServer(ss, fs)
          }))
        }
      }
      decoded(ss, Qs) {
        try {
          return ss(Qs)
        } catch (fs) {
          return this.onError(fs), null
        }
      }
      setClientFreeCameraGrant(ss, Qs) {
        this.freeCam.setClient(ss, Qs), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ss) {
        this.freeCam.setMovesFly(ss), this.writeFreeCam()
      }
      setBlockHighlight(ss) {
        this.highlight = ss, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ss = this.thirdPersonWanted;
        ss !== this.thirdPersonHeld && this.thirdPersonFor(ss ? void 0 : 0) && (this.thirdPersonHeld = ss)
      }
      writeOwedHighlight() {
        const ss = this.liveCmd();
        if (null === ss || !this.highlightOwed) return;
        const Qs = this.highlight;
        this.highlightOwed = null === Qs ? !(0, Os.Ce)(ss, 0, Tw, Tw, 0) : !(0, Os.Ce)(ss, 0, Qs.pos, Qs.normal, 1)
      }
      localPlayerBound(ss) {
        var Qs, fs;
        if (0 === this.activeConn || this.sessionLive && ss === this.boundId) return;
        const Ts = this.sessionLive;
        let ws, Ds, Ks, ls;
        this.endSession(), Ts && this.restartGameCamera();
        try {
          var Fs;
          this.session = null;
          const ss = this.options.sessionInfo(this.activeConn);
          if (this.session = ss, !ss) return;
          ws = ss.gameNameWithVariation, Ds = null !== (Fs = (0, Ls.ec)(ws)) && void 0 !== Fs ? Fs : void 0, Ks = (0, ds.B)(ss.lobbyName), ls = (0, ds.P)(ss.lobbyName)
        } catch (es) {
          return void this.onError(es)
        }
        const vs = {
          localPlayerId: String(ss)
        };
        let Us = {},
          Hs = [];
        try {
          var as, Bs;
          Us = null !== (as = null === (Bs = this.options.gameFactory((0, Ls.kc)(ws))) || void 0 === Bs ? void 0 : Bs(ls, Ks, Ds, vs)) && void 0 !== as ? as : {}
        } catch (es) {
          this.KH(es)
        }
        try {
          var Os, As;
          Hs = (0, ts.c)(null === (Os = (As = this.options).defaultPlugins) || void 0 === Os ? void 0 : Os.call(As, ls, Ks, Ds, vs), Us.plugins)
        } catch (es) {
          this.KH(es)
        }
        const Ms = [Us, ...Hs];
        this.owners = Ms, this.tickers = Ms.filter((ss => void 0 !== ss.kH)), this.renderers = Ms.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = Ms.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(Ms), this.writeHooks(Ms), this.writePublicLobby(ls), this.writeLocalDbId(null !== (Qs = null === (fs = this.session) || void 0 === fs ? void 0 : fs.playerDbId) && void 0 !== Qs ? Qs : null), this.boundId = ss, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Ms, (ss => {
          var Qs;
          null === (Qs = ss.onCreate) || void 0 === Qs || Qs.call(ss, this.clientApi)
        }));
        const ys = this.generation;
        setTimeout((() => {
          ys === this.generation && !0 === this.tables.getClientOption("creative") && JT(this.tables)
        }), 0)
      }
      chunkSlot(ss, Qs, fs, Ts, ws, Ds) {
        this.chunks.apply(ss, Qs, fs, Ts, ws, Ds)
      }
      entityAdded(ss) {
        var Qs;
        this.entityInfo.stale(ss), null === (Qs = this.options.replayEntities) || void 0 === Qs || Qs.entityAdded(ss)
      }
      entityInfoChanged(ss) {
        var Qs;
        this.entityInfo.stale(ss), null === (Qs = this.options.replayEntities) || void 0 === Qs || Qs.entityInfoChanged(ss)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ss = performance.now();
          this.round(this.tickers, lw), (0, jT.c)(performance.now() - ss)
        }
      }
      afterWalk(ss) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Qs = this.options.replayEntities;
        Qs && this.guard((() => {
          this.entityInfoWatch.want(UT, Qs.wantsWatch), Qs.flush(this.entityInfoWatch.on)
        }));
        const fs = this.api.apiView,
          Ts = Os.s.frameMs(fs, 0);
        iT.n.frame(Ts, Os.s.heading(fs, 0), Os.s.pitch(fs, 0), iT.k[ss]);
        const ws = (0, jT.j)(ss, Ts);
        if (null !== ws) {
          const ss = this.renderFrame;
          this.guard((() => {
            (0, MT.e)().turnDamageIndicators(ss.cameraHeading), (0, MT.e)().turnSoundCues(ss.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(ws)
          })), this.round(this.renderers, (Qs => {
            Qs.onAfterRender(ws, ss)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== ws)
        } catch (Ks) {
          this.KH(Ks)
        }
        this.showZoom(), this.items.flush(this.KH), this.writePromptWatch(), this.writeCustomButtons();
        const Ds = this.ticks;
        this.ticks = 0, (0, jT.g)(Ds, ss, ws, this.KH)
      }
      entityRemoved(ss) {
        this.live.despawned(ss), this.entityInfo.removed(ss)
      }
      ackEventOverflow() {
        const ss = this.api.apiView,
          Qs = Os.s.eventOverflowGen(ss, 0),
          fs = Qs - this.overflowGen >>> 0;
        if (0 === fs && !this.resyncOwed) return;
        this.overflowGen = Qs;
        const Ts = Os.s.eventOverflowMask(ss, 0),
          ws = this.cmd;
        0 === Ts || null === ws || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Os.pe)(ws, 0, Ts);
        const Ds = this.options.onEventOverflow;
        0 !== fs && Ds && this.guard((() => {
          Ds(Ts, fs)
        }))
      }
      gameCall(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        if (ss === Os.bc.Director) try {
          return this.scriptedCamera.call(Qs, fs, Ts, ws, Ds, Ks)
        } catch (vs) {
          return this.KH(vs), Os.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ss === Os.bc.AltVeto ? Os.m.Allow : 0;
        try {
          return this.callGames(ss, Qs, fs, Ts, ws, Ds, Ks, ls)
        } catch (vs) {
          throw (0, Bs.k)(vs) && (this.fault = vs), vs
        }
      }
      takeFault() {
        const ss = this.fault;
        return this.fault = void 0, ss
      }
      callGames(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Fs
        } = this.options, vs = String(this.boundId);
        switch (ss) {
          case Os.bc.AltVeto:
          case Os.bc.AltAction: {
            const ls = 0 !== Ks,
              [Us, Hs, as] = ls ? [Qs, fs, Ts] : [void 0, void 0, void 0],
              Bs = ls ? Fs.nameOfId(ws) : "Air",
              As = Kw(Ds);
            if (ss === Os.bc.AltAction) return this.first((ss => {
              var Qs;
              return null === (Qs = ss.onPlayerAltAction) || void 0 === Qs ? void 0 : Qs.call(ss, vs, Us, Hs, as, Bs, As)
            })), 0;
            const Ms = this.first((ss => {
              var Qs;
              return null === (Qs = ss.onPlayerAttemptAltAction) || void 0 === Qs ? void 0 : Qs.call(ss, vs, Us, Hs, as, Bs, As)
            }));
            return "preventAction" === Ms ? Os.m.Prevent : "preventPlacement" === Ms ? Os.m.PreventPlacement : Os.m.Allow
          }
          case Os.bc.Click: {
            const ss = ls,
              Us = 0 !== (ss & Os.W.Alt),
              Hs = 0 !== (ss & Os.W.HasPos),
              as = Hs ? Fs.nameOfId(ws) : "Air",
              [Bs, As, Ms] = Hs ? [Qs, fs, Ts] : [null, null, null],
              ys = Kw(Ds),
              es = 0 !== (ss & Os.W.Up),
              ns = Kw(Ks);
            if (0 === (ss & Os.W.AttackOnly) && this.first((ss => {
                var Qs, fs;
                return es ? null === (Qs = ss.onPlayerClickUp) || void 0 === Qs ? void 0 : Qs.call(ss, vs, Us, Bs, As, Ms, as, ys) : null === (fs = ss.onPlayerClick) || void 0 === fs ? void 0 : fs.call(ss, vs, Us, Bs, As, Ms, as, ys)
              })), !es && !Us && null !== ns) {
              const ss = this.clientApi.getPositionView(ns),
                Qs = ss ? [ss[0], ss[1], ss[2]] : [0, 0, 0];
              this.first((ss => {
                var fs;
                return null === (fs = ss.onPlayerAttackEntity) || void 0 === fs ? void 0 : fs.call(ss, vs, ns, Qs)
              }))
            }
            return 0
          }
          case Os.bc.ChangeBlock: {
            const ss = Fs.nameOfId(ws),
              Ks = Fs.nameOfId(Ds);
            return this.first((ws => {
              var Ds;
              return null === (Ds = ws.onPlayerChangeBlock) || void 0 === Ds ? void 0 : Ds.call(ws, vs, Qs, fs, Ts, ss, Ks)
            })), 0
          }
          case Os.bc.DropItem: {
            const ss = Fs.nameOfId(Qs);
            return this.first((Qs => {
              var ws;
              return null === (ws = Qs.onPlayerDropItem) || void 0 === ws ? void 0 : ws.call(Qs, vs, ss, fs, Ts)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
        }
      }
      changeBlockFail(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = ws === Os.Kc ? null : sw.decode(this.api.eventBytes(Ds, Math.min(ws, Ks)));
        this.failures.push({
          nT: [ss, Qs, fs],
          NT: Ts,
          cT: ls
        })
      }
      changeBlockFailEnd() {
        const ss = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Qs => {
          var fs;
          null === (fs = Qs.onChangeBlockFail) || void 0 === fs || fs.call(Qs, ss)
        })), this.oU("blockChangeRefused", null), this.oU("EditBoard", {
          pos: null
        }), this.oU("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ss, Qs, fs, Ts, ws, Ds) {
        ss === Os.rc.ChestOpened ? this.items.chestOpened(fs, Ts, ws) : ss !== Os.rc.Synced && ss !== Os.rc.ChestClosed && ss !== Os.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ss, Qs, fs, Ts) {
            switch (ss) {
              case Os.rc.Synced:
                Ks.k.oU("syncedInvenFromServer");
                break;
              case Os.rc.ChestOpened:
              case Os.rc.ChestClosed:
                Ks.k.oU("chestToggleFromServer", ss === Os.rc.ChestOpened, !0);
                break;
              case Os.rc.ChestRefreshed:
                Ks.k.oU("chestRefreshedFromServer");
                break;
              case Os.rc.EnchantingTable:
                Ks.k.oU("enchantingTable", {
                  hl: Ts,
                  position: fs
                });
                break;
              case Os.rc.HotbarRequest:
                Ks.k.oU("setSelectedInventorySlotI", Qs, !0);
                break;
              case Os.rc.Scrolled:
                Ks.k.oU("ScrollInventorySlot", Qs);
                break;
              case Os.rc.NumberKey:
                Ks.k.oU("numkeyPressed", Qs + 1);
                break;
              case Os.rc.DropRequested:
                Ks.k.oU("DropInvenItem", 0 !== Qs);
                break;
              default:
                throw new Bs.d(`InventoryEvent of no kind: what ${ss}`)
            }
          }(ss, Qs, [fs, Ts, ws], Ds)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ss, Qs, fs, Ts) {
        this.oU("shotPlayer", {
          playerId: String(ss),
          damage: Qs,
          wasCrit: 0 !== Ts,
          distance: fs
        })
      }
      localHurt(ss, Qs) {
        this.oU("closeShopOnDamaged", null), this.guard((() => {
          Ks.k.oU("damagedByOtherPlayer", {
            jT: null,
            direction: Number.isNaN(Qs) ? null : Qs,
            Bw: ss
          })
        }))
      }
      attackHit(ss, Qs, fs, Ts, ws) {
        this.guard((() => {
          Ks.k.oU("yourAttackHit", {
            bD: Ts,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ss, Qs, fs]),
            hitSelf: ws
          })
        }))
      }
      physicsType(ss) {
        this.localPhysicsType = ss, this.oU("PlayerPhysicsTypeUpdate", ss)
      }
      vehicleEffect(ss, Qs, fs, Ts, ws) {
        this.guard((() => {
          ss === as.Qd.UPDATE ? (0, Is.k)(Qs, {
            icon: fs,
            level: Ts,
            displayName: null,
            durationMs: ws
          }) : us.b.remove(Qs)
        }))
      }
      zoomChanged(ss) {
        this.zoom = ss, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.oU("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.oU("showBottomMessage", ST.d)
      }
      showZoom() {
        const ss = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.oU("cameraZoomSet", this.zoom)), this.zoomHeld = ss
      }
      gunHit(ss) {
        this.guard((() => {
          const {
            jT: Qs,
            CT: fs
          } = (0, qT.e)(mT.v, ss);
          Ks.k.oU("damagedByOtherPlayer", {
            jT: Qs,
            direction: fs
          })
        }))
      }
      uiEvent(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        this.guard((() => {
          yT(ss, Qs, [fs, Ts, ws], Ds, this.items, this.options.tables, (() => sw.decode(this.api.eventBytes(Ks, ls))))
        }))
      }
      writeAltVeto(ss) {
        const Qs = this.cmd;
        if (!Qs) return;
        let fs;
        try {
          fs = function(ss, Qs) {
            const fs = new Set;
            let Ts = !1;
            for (const ws of ss)
              if (ws.onPlayerAttemptAltAction) {
                if (Ts = !0, !ws.altVetoBlocks) return {
                  mode: Os.Yd.All,
                  roots: []
                };
                for (const ss of ws.altVetoBlocks) fs.add(Qs.getMetaInfo(ss).rootId)
              } return Ts ? fs.size > Os.Bc ? {
              mode: Os.Yd.All,
              roots: []
            } : {
              mode: Os.Yd.Filter,
              roots: [...fs]
            } : {
              mode: Os.Yd.Off,
              roots: []
            }
          }(ss, this.options.tables)
        } catch (ws) {
          this.onError(ws), fs = {
            mode: Os.Yd.All,
            roots: []
          }
        }
        if (fs.mode === Os.Yd.Off && !this.vetoSet) return;
        const Ts = new Uint8Array(new Uint32Array(fs.roots).buffer);
        (0, Os.zf)(Qs, 0, fs.mode, fs.roots.length, Ts) ? this.vetoSet = fs.mode !== Os.Yd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ss) {
        const Qs = this.cmd;
        if (!Qs) return;
        const fs = function(ss) {
          let Qs = 0;
          for (const fs of ss) fs.onPlayerAltAction && (Qs |= 1 << Os.bc.AltAction), (fs.onPlayerClick || fs.onPlayerClickUp || fs.onPlayerAttackEntity) && (Qs |= 1 << Os.bc.Click), fs.onPlayerChangeBlock && (Qs |= 1 << Os.bc.ChangeBlock), fs.onPlayerDropItem && (Qs |= 1 << Os.bc.DropItem);
          return Qs
        }(ss);
        (0 !== fs || this.hooksSet) && ((0, Os.Of)(Qs, 0, fs) ? this.hooksSet = 0 !== fs : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ss = this.cmd;
        ss && !this.stopped() && this.customButtons.write(ss)
      }
      writePromptWatch() {
        const ss = this.cmd,
          Qs = this.promptWatch;
        Qs !== this.promptWatchSent && ss && !this.stopped() && (0, Os.gg)(ss, 0, ww[Qs]) && (this.promptWatchSent = Qs)
      }
      writePublicLobby(ss) {
        const Qs = this.cmd;
        Qs && ss !== this.writtenPublicLobby && ((0, Os.Uf)(Qs, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ss) {
        const Qs = this.cmd;
        Qs && ((0, Os.Pf)(Qs, 0, null === ss ? 0 : 1, null === ss ? fw : Qw.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ss) {
        const Qs = this.generation;
        for (const Ts of this.owners) {
          if (Qs !== this.generation) break;
          try {
            const Qs = ss(Ts);
            if (void 0 !== Qs) return Qs
          } catch (fs) {
            this.KH(fs)
          }
        }
      }
      oU(ss, Qs) {
        this.guard((() => {
          Ks.k.oU(ss, Qs)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ss) {
          this.KH(ss)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ss) {
          this.KH(ss)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Zs.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ss = this.owners;
        let Qs;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Ts) {
          Qs = Ts
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Ts) {
          Qs ??= Ts
        }
        this.round(ss, Fw, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Ts) {
          Qs ??= Ts
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Ts) {
          Qs ??= Ts
        }
        const fs = this.options.onSessionEnd;
        if (fs) try {
          fs()
        } catch (Ts) {
          this.onError(Ts)
        }
        void 0 !== Qs && this.KH(Qs)
      }
      round(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this.generation;
        for (const Ds of ss) {
          if (Ts !== this.generation) break;
          try {
            Qs(Ds)
          } catch (ws) {
            fs ? this.onError(ws) : this.KH(ws)
          }
        }
      }
      guard(ss) {
        try {
          ss()
        } catch (Qs) {
          this.KH(Qs)
        }
      }
    }

    function Kw(ss) {
      return ss === Os.Nc ? null : String(ss)
    }

    function lw(ss) {
      ss.kH(as.Gd)
    }

    function Fw(ss) {
      var Qs;
      null === (Qs = ss.onClose) || void 0 === Qs || Qs.call(ss)
    }

    function vw(ss, Qs) {
      ss.watch((() => {
        const fs = function(ss) {
          const Qs = [],
            fs = Math.min(CT, ss.length);
          for (let ws = 0; ws < fs; ws++) {
            var Ts;
            const fs = null === (Ts = ss.slot(ws)) || void 0 === Ts ? void 0 : Ts.typeObj,
              Ds = fs ? (0, GT.gunTypeOf)(fs.id) : void 0;
            void 0 !== Ds && Qs.push(kQ[Ds])
          }
          return Qs
        }(ss);
        fs.length > 0 && (Qs.preload(fs.flatMap((ss => EQ(ss)))), Qs.preload(EQ(hQ)))
      }))
    }
    var Uw = fs(38450),
      Hw = fs(5988),
      aw = fs(38480),
      Bw = fs(38435),
      Ow = fs(38472);

    function Aw(ss) {
      const Qs = (0, Uw.countDecodesAs)(new Hw.Howl({
          src: [...(0, Bw.x)(ss).src],
          pool: 15,
          preload: !1
        }), "sound"),
        fs = Qs.load.bind(Qs);
      return Qs.load = () => (Qs._preload = !0, (0, Ow.g)(ss), fs()), Qs
    }

    function Mw(ss, Qs, fs) {
      const Ts = ss.listener;
      if (Ts.positionX) yw(Ts.positionX, Qs, fs, 0), yw(Ts.positionY, Qs, fs, 1), yw(Ts.positionZ, Qs, fs, 2), yw(Ts.forwardX, Qs, fs, 3), yw(Ts.forwardY, Qs, fs, 4), yw(Ts.forwardZ, Qs, fs, 5), yw(Ts.upX, Qs, fs, 6), yw(Ts.upY, Qs, fs, 7), yw(Ts.upZ, Qs, fs, 8);
      else {
        let ss = !1;
        for (let Ts = 0; Ts < 9; Ts++) ss ||= Qs[Ts] !== fs[Ts];
        ss && (Ts.setPosition(Qs[0], Qs[1], Qs[2]), Ts.setOrientation(Qs[3], Qs[4], Qs[5], Qs[6], Qs[7], Qs[8]), fs.set(Qs))
      }
    }

    function yw(ss, Qs, fs, Ts) {
      Qs[Ts] !== fs[Ts] && (ss.value = Qs[Ts], fs[Ts] = Qs[Ts])
    }
    class ew {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ss) {
        this.pose.set(ss);
        const Qs = Hw.Howler.ctx;
        return !!Qs && (Qs !== this.watchedCtx && (this.watchedCtx = Qs, this.written.fill(Number.NaN), Qs.addEventListener("statechange", (() => {
          "running" === Qs.state && Mw(Qs, this.pose, this.written)
        }))), "running" === Qs.state && Mw(Qs, ss, this.written), !0)
      }
      muffle(ss) {
        (0, aw.e)(ss)
      }
    }
    var nw = fs(38664),
      Nw = fs(41278);
    let Gw = null,
      jw = null;

    function Cw() {
      return null === Gw && (Gw = document.createElement("div"), Gw.className = "WasmCameraLayer", Gw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Gw)), Gw
    }

    function kw() {
      return jw ??= new Nw.b(new nw.f(Cw)), jw
    }

    function hw() {
      var ss;
      null === (ss = jw) || void 0 === ss || ss.clear(), Zw(null)
    }

    function Zw(ss) {
      Ts.d.get("scriptedCameraFacing") !== ss && Ts.d.set({
        scriptedCameraFacing: ss
      })
    }
    var Lw = fs(10767),
      dw = fs(10712),
      tw = fs(41314),
      Jw = fs(43267),
      rw = fs(4740);
    const uw = Object.entries(Os._b).reduce(((ss, Qs) => {
      let [fs, Ts] = Qs;
      return ss[Ts] = fs, ss
    }), []);

    function Iw(ss, Qs) {
      var fs;
      return 0 !== ((null !== (fs = ss.itemFlags[Qs]) && void 0 !== fs ? fs : 0) & Os.sc.Stackable)
    }
    const pw = /^(0|[1-9][0-9]*)$/,
      xw = {
        displayName: (ss, Qs) => (0, GT.displayNameOf)(Qs),
        description: (ss, Qs) => (0, GT.descriptionOf)(Qs),
        type: (ss, Qs) => (0, GT.itemTypeOf)(Qs),
        clipSize: (ss, Qs) => (0, GT.clipSizeOf)(Qs),
        armourReduction: (ss, Qs) => (0, GT.armourReductionOf)(Qs),
        scopeType: (ss, Qs) => (0, GT.scopeTypeOf)(Qs),
        stackable: Iw,
        harvestType: (ss, Qs) => uw[ss.blockHarvestTypes[Qs]],
        harvestLevel: (ss, Qs) => {
          const fs = ss.blockHarvestLevels[Qs];
          return fs === Os.vc ? void 0 : fs
        },
        harvests: (ss, Qs) => {
          var fs;
          const Ts = null !== (fs = ss.itemHarvests[Qs]) && void 0 !== fs ? fs : 0;
          return 0 !== Ts ? uw[Ts] : void 0 === (0, GT.harvestsNullLevelOf)(Qs) ? void 0 : null
        },
        level: (ss, Qs) => {
          var fs, Ts;
          const ws = null !== (fs = ss.itemLevels[Qs]) && void 0 !== fs ? fs : Os.vc;
          return ws !== Os.vc ? ws : null !== (Ts = (0, GT.harvestsNullLevelOf)(Qs)) && void 0 !== Ts ? Ts : void 0
        }
      };

    function qw(ss, Qs, fs) {
      return iw(new Uint8Array(Math.floor(ss.length / Qs)), ss, Qs, fs)
    }

    function mw(ss, Qs, fs) {
      return iw(new Uint16Array(Math.floor(ss.length / Qs)), ss, Qs, fs)
    }

    function iw(ss, Qs, fs, Ts) {
      const ws = new DataView(Qs.buffer, Qs.byteOffset, Qs.byteLength);
      for (let Ds = 0; Ds < ss.length; Ds++) ss[Ds] = Ts(ws, Ds * fs);
      return ss
    }
    class Vw {
      constructor(ss, Qs) {
        this.options = Qs, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ss => {
          const Qs = this.idOf(ss);
          if (void 0 === Qs) throw new Error(`No item is named ${ss}, an item's root`);
          return Qs
        };
        const fs = Qs => {
            const fs = Qs();
            return new Uint8Array(ss.memory().buffer, ss.scratch(), fs).slice()
          },
          Ts = (new TextDecoder).decode(fs((() => ss.queries.itemNames()))).split("\n"),
          ws = fs((() => ss.queries.blockProps())),
          Ds = fs((() => ss.queries.itemProps()));
        this.props = {
          blockFlags: qw(ws, Os.D.BYTES, Os.D.flags),
          blockHarvestTypes: qw(ws, Os.D.BYTES, Os.D.harvestType),
          blockHarvestLevels: qw(ws, Os.D.BYTES, Os.D.harvestLevel),
          blockAttachedTops: mw(ws, Os.D.BYTES, Os.D.attachedTop),
          itemFlags: qw(Ds, Os.uc.BYTES, Os.uc.flags),
          itemHarvests: qw(Ds, Os.uc.BYTES, Os.uc.harvests),
          itemLevels: qw(Ds, Os.uc.BYTES, Os.uc.level)
        }, (0, rw.l)(Object.freeze(Ts)), (0, Jw.g)()
      }
      idOf(ss) {
        if ("number" === typeof ss) return void 0 === (0, rw.h)(ss) ? void 0 : ss;
        const Qs = (0, rw.e)(ss);
        return void 0 === Qs && pw.test(ss) ? void 0 === (0, rw.h)(+ss) ? void 0 : +ss : Qs
      }
      getMetaInfo(ss) {
        if (!ss || ss === Lw.d) return Lw.g;
        const Qs = this.idOf(ss);
        if (void 0 === Qs) throw new Error(`Item ${ss} not found in registry`);
        return this.metaOf(Qs)
      }
      blockRootId(ss) {
        return 0 !== ss && void 0 !== (0, rw.h)(ss) ? this.metaOf(ss).rootId : ss
      }
      metaOf(ss) {
        return this.metas[ss] ??= (0, dw.m)((0, rw.h)(ss), ss, this.rootIdOf, (0, GT.rootMetaDescOf)(ss))
      }
      getItemId(ss) {
        if (!ss || ss === Lw.d) return 0;
        const Qs = this.idOf(ss);
        if (void 0 === Qs) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Qs
      }
      getItemName(ss) {
        if (!ss || ss === Lw.d) return Lw.d;
        const Qs = this.idOf(ss);
        if (void 0 === Qs) throw new Error(`Item ${ss} not found in registry`);
        return (0, rw.h)(Qs)
      }
      blockNameToBlockId(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ss === Lw.d) return 0;
        let fs = this.idOf(ss);
        if (void 0 === fs || !this.isBlockId(fs)) {
          const Qs = ss.indexOf("|"),
            Ts = Qs > 0 ? (0, rw.e)(ss.slice(0, Qs)) : void 0;
          fs = void 0 !== Ts && this.isBlockId(Ts) && (0, GT.rootMetaDescOf)(Ts) === ss ? Ts : void 0
        }
        if (void 0 !== fs) return fs;
        if (!Qs) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ss) {
        return ss > 0 && ss < this.props.blockFlags.length
      }
      nameOfId(ss) {
        return 0 !== ss && (0, rw.h)(ss) || Lw.d
      }
      itemType(ss) {
        const Qs = ss ? this.idOf(ss) : void 0;
        if (!Qs) return null;
        let fs = this.types.get(Qs);
        return void 0 === fs && (fs = Object.freeze({
          id: Qs,
          name: (0, rw.h)(Qs),
          meta: this.getMetaInfo(Qs),
          stackable: Iw(this.props, Qs),
          type: (0, GT.itemTypeNameOf)(Qs),
          clipSize: (0, GT.clipSizeOf)(Qs),
          scopeType: (0, GT.scopeTypeOf)(Qs),
          showsAimingUi: (0, GT.showsAimingUi)(Qs)
        }), this.types.set(Qs, fs)), fs
      }
      getItemStat(ss, Qs) {
        if (tw.e.has(Qs)) {
          const fs = "minChargeStateToUse" === Qs ? this.getMetaInfo(ss).rootName : this.getItemName(ss),
            Ts = this.options.get((0, tw.h)(fs, Qs));
          if (null !== Ts && void 0 !== Ts) return Ts
        }
        return this.defaultStat(ss, Qs, this.statOf(Qs))
      }
      getDisplayName(ss) {
        return this.getItemStat(ss, "displayName")
      }
      getDefaultItemStat(ss, Qs) {
        return this.defaultStat(ss, Qs, this.statOf(Qs))
      }
      statOf(ss) {
        const Qs = xw[ss];
        return void 0 === Qs && function(ss, Qs) {
          throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${Qs})`)
        }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(xw).join(", ")}`), Qs
      }
      defaultStat(ss, Qs, fs) {
        const Ts = this.idOf(ss),
          ws = void 0 === Ts ? void 0 : fs(this.props, Ts);
        return null !== ws && void 0 !== ws || "displayName" !== Qs ? ws : this.getItemName(ss)
      }
      getClientOption(ss) {
        return this.options.get(ss)
      }
      getGunStats(ss) {
        return this.getClientOption(`${ss}GunStats`)
      }
      watchClientOption(ss, Qs) {
        return this.options.subscribe(ss, Qs)
      }
      isSolidBlockId(ss) {
        var Qs;
        return 0 !== ((null !== (Qs = this.props.blockFlags[ss]) && void 0 !== Qs ? Qs : 0) & Os.A.Solid)
      }
      isStackableId(ss) {
        return Iw(this.props, ss)
      }
      isFluidBlockId(ss) {
        var Qs;
        return 0 !== ((null !== (Qs = this.props.blockFlags[ss]) && void 0 !== Qs ? Qs : 0) & Os.A.Fluid)
      }
      canPlaceOverBlockId(ss) {
        var Qs;
        return 0 !== ((null !== (Qs = this.props.blockFlags[ss]) && void 0 !== Qs ? Qs : 0) & Os.A.PlaceOver)
      }
      attachedTopOf(ss) {
        var Qs;
        return null !== (Qs = this.props.blockAttachedTops[ss]) && void 0 !== Qs ? Qs : 0
      }
      isDroplessBlockId(ss) {
        return (0, GT.dropsNothing)(ss)
      }
    }

    function Ew(ss, Qs) {
      const fs = new Map;
      return (Ts, ws) => {
        const Ds = Qs.idOf(Ts),
          Ks = void 0 === Ds ? null : (Ts => {
            let ws = fs.get(Ts);
            if (void 0 === ws) {
              const Ds = ss.queries.salvageRecipe(Ts),
                Ks = new DataView(ss.memory().buffer, ss.scratch(), Ds),
                ls = [];
              for (let ss = 0; ss + Os.Md.BYTES <= Ds; ss += Os.Md.BYTES) ls.push(Object.freeze({
                item: Qs.nameOfId(Os.Md.item(Ks, ss)),
                amt: Os.Md.amount(Ks, ss)
              }));
              ws = 0 === ls.length ? null : Object.freeze(ls), fs.set(Ts, ws)
            }
            return ws
          })(Ds);
        if (null === Ks || void 0 === ws) return Ks;
        const ls = ws <= 0 ? 1 : ws;
        return Ks.map((ss => {
          let {
            item: Qs,
            amt: fs
          } = ss;
          return {
            item: Qs,
            amt: fs * ls
          }
        }))
      }
    }
    var zw = fs(38232),
      Yw = fs(38925),
      gw = fs(35831),
      bw = fs(10361),
      Ww = fs(38584),
      Xw = fs(43104),
      Rw = fs(52438);
    const Pw = -1,
      ow = new Uint8Array(0),
      Sw = new TextEncoder;

    function sD(ss) {
      if (null === ss) return null;
      const Qs = Sw.encode(ss);
      return Qs.byteLength < as.Qc ? Qs : Qs.subarray(0, as.Qc - 1)
    }
    class QD {
      constructor(ss) {
        this.deps = ss, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Pw, this.keyframesSettled = !1, this.reloadFrom = Pw
      }
      reloadKeyframes() {
        var ss, Qs;
        this.keyframesVersion = Pw, this.reloadFrom = null !== (ss = null === (Qs = this.view()) || void 0 === Qs ? void 0 : Qs.version) && void 0 !== ss ? ss : Pw
      }
      setPlayback(ss) {
        const Qs = 1 === this.deps.core.xKs(ss);
        return Qs && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Pw, this.reloadFrom = Pw), Qs
      }
      async open(ss, Qs) {
        const fs = await this.deps.replay.open(ss, Qs);
        return "opening" === fs && (this.reloadKeyframes(), this.deps.recorder.prefetch()), fs
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ss)), Qs)
      }
      setSpeed(ss) {
        this.deps.replay.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.replay.setCameraMode(Rw.e.indexOf(ss))
      }
      view() {
        var ss;
        const Qs = Os.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Qs) return this.lastView = null, null;
        const fs = new DataView(this.deps.buffer(), Qs, Os.Ed.BYTES),
          Ts = Os.Ed.version(fs, 0),
          ws = this.lastView;
        if (null !== ws && ws.version === Ts) return ws;
        const Ds = Os.Ed.markIn(fs, 0),
          Ks = {
            version: Ts,
            state: Os.Ed.state(fs, 0),
            cameraMode: null !== (ss = Rw.e[Os.Ed.cameraMode(fs, 0)]) && void 0 !== ss ? ss : "recording",
            kH: Os.Ed.kH(fs, 0),
            totalTicks: Os.Ed.totalTicks(fs, 0),
            speed: Os.Ed.speed(fs, 0),
            mark: Ds === Os.Dd ? null : {
              inTick: Ds,
              outTick: Os.Ed.markOut(fs, 0)
            },
            editVersion: Os.Ed.editVersion(fs, 0)
          };
        return this.lastView = Ks, Ks
      }
      keyframes() {
        const ss = this.view();
        if (null === ss) return [];
        ss.version !== this.reloadFrom && (this.reloadFrom = Pw);
        const Qs = this.reloadFrom === Pw && ss.state !== as.ud.Cropping && ss.state !== as.ud.None,
          fs = Qs ? ss.editVersion : ss.version;
        if (fs === this.keyframesVersion && Qs === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Ts
        } = this.deps, ws = Ts.NKs(), Ds = Ts.PM(), Ks = [];
        if (0 !== Ds && ws > 0) {
          const ss = new DataView(this.deps.buffer(), Ds, ws * as.Ac);
          for (let Qs = 0; Qs < ws; Qs++) {
            const fs = Qs * as.Ac,
              Ts = Qs => ss.getFloat64(fs + Qs, !0);
            Ks.push({
              kH: ss.getUint32(fs + as.Mc, !0),
              position: [Ts(as.Ic), Ts(as.Ic + 8), Ts(as.Ic + 16)],
              direction: [Ts(as.Dc), Ts(as.Dc + 8), Ts(as.Dc + 16)],
              easing: [Ts(as.Hc), Ts(as.Hc + 8), Ts(as.Hc + 16), Ts(as.Hc + 24)]
            })
          }
        }
        return this.keyframesVersion = fs, this.keyframesSettled = Qs, this.lastKeyframes = Ks, Ks
      }
      addKeyframe() {
        const ss = this.deps.apiView(),
          Qs = [Os.s.eye(ss, 0, 0), Os.s.eye(ss, 0, 1), Os.s.eye(ss, 0, 2)];
        return this.deps.replay.addKeyframe(Qs, function(ss, Qs) {
          const fs = Math.cos(Qs);
          return [fs * Math.sin(ss), -Math.sin(Qs), fs * Math.cos(ss)]
        }(Os.s.heading(ss, 0), Os.s.pitch(ss, 0)))
      }
      setKeyframe(ss) {
        return this.deps.replay.setKeyframe(ss.kH, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
      }
      moveKeyframe(ss, Qs) {
        return this.deps.replay.moveKeyframe(ss, Qs)
      }
      deleteKeyframes(ss, Qs) {
        return this.deps.replay.deleteKeyframes(ss, Qs)
      }
      setMark(ss) {
        var Qs, fs;
        return this.deps.replay.setMark(null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== Qs ? Qs : -1, null !== (fs = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== fs ? fs : -1)
      }
      crop(ss, Qs) {
        const fs = this.deps.replay.crop(ss, Qs);
        return fs && this.reloadKeyframes(), fs
      }
      save(ss) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ss)
      }
      recorderControl(ss) {
        this.deps.recorder.control(ss)
      }
      recorderPrefs(ss, Qs) {
        this.deps.recorder.prefs(ss, Qs)
      }
      recorderOption(ss, Qs) {
        const fs = this.deps.cmd();
        return null !== fs && (0, Os.pf)(fs, 0, ss, null === Qs ? ow : Sw.encode(Qs))
      }
      recordFlyingText(ss, Qs, fs, Ts) {
        const ws = this.deps.cmd(),
          Ds = Math.max(0, Math.min(4294967295, Math.round(Ts)));
        return null !== ws && (0, Os.kf)(ws, 0, Qs, fs, Ds, Sw.encode(ss))
      }
      recordPlayerKilled(ss, Qs, fs, Ts) {
        const ws = this.deps.cmd();
        return null !== ws && (0, Os.sf)(ws, 0, ss, Qs, Math.max(0, fs), Sw.encode(Ts))
      }
      recordKillfeed(ss, Qs, fs) {
        var Ts, ws;
        const Ds = this.deps.cmd(),
          Ks = function(ss) {
            const Qs = ss.reduce(((ss, Qs) => {
                var fs;
                return ss + BT.xb + (null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.byteLength) && void 0 !== fs ? fs : 0)
              }), 0),
              fs = new Uint8Array(Qs),
              Ts = new DataView(fs.buffer);
            let ws = 0;
            for (const Ks of ss) {
              var Ds;
              Ts.setUint16(ws, null !== (Ds = null === Ks || void 0 === Ks ? void 0 : Ks.byteLength) && void 0 !== Ds ? Ds : as.Qc, !0), ws += BT.xb, null !== Ks && (fs.set(Ks, ws), ws += Ks.byteLength)
            }
            return fs
          }([sD(ss.name), sD(ss.colour), sD(Qs.name), sD(Qs.colour), sD(fs)]);
        return null !== Ds && (0, Os.nf)(Ds, 0, null !== (Ts = ss.id) && void 0 !== Ts ? Ts : Os.Qc, null !== (ws = Qs.id) && void 0 !== ws ? ws : Os.Qc, Ks)
      }
      recorderSession(ss, Qs) {
        this.deps.recorder.session({
          session: Qs,
          lobbyType: ss.lobbyType,
          game: ss.gameNameWithVariation,
          lobby: ss.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.MKs()
      }
      filePartDone(ss, Qs) {
        this.deps.recorder.filePartDone(ss, Qs)
      }
      fileDone(ss) {
        this.deps.recorder.fileDone(ss)
      }
    }
    const fD = -2147483648;
    class TD {
      constructor(ss) {
        var Qs;
        this.deps = ss, this.state = cT.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Qs = ss.now) && void 0 !== Qs ? Qs : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ss, Qs, fs;
        return null === (ss = null === (Qs = (fs = this.deps).live) || void 0 === Qs ? void 0 : Qs.call(fs)) || void 0 === ss || ss
      }
      activated(ss) {
        var Qs, fs;
        this.live && (this.viewerShown(!0 === (null === (Qs = (fs = this.deps).viewerOpen) || void 0 === Qs ? void 0 : Qs.call(fs))), this.deps.client.recorderSession(ss, (0, Rw.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ss, Qs;
        this.live && (this.state.recording || !0 !== (null === (ss = (Qs = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(Qs))) ? (this.releaseOptions(), this.deps.client.recorderControl(as.dd.ToggleRecording)) : this.deps.notify(bw.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(as.dd.SaveClip) : this.deps.notify(bw.b.clippingNotOn)
      }
      viewerShown(ss) {
        this.live && this.deps.client.recorderControl(ss ? as.dd.ViewerOpened : as.dd.ViewerClosed)
      }
      setPrefs(ss, Qs) {
        this.live && (ss && this.releaseOptions(), this.deps.client.recorderPrefs(ss, Qs))
      }
      setAllOptions(ss) {
        var Qs;
        this.live && (null === (Qs = this.heldOptions) || void 0 === Qs || Qs.clear(), ss.forEach(((ss, Qs) => {
          this.sendOption(Qs, ss)
        })))
      }
      setOption(ss, Qs) {
        this.live && (this.heldOptions ? this.heldOptions.set(ss, Qs) : this.sendOption(ss, Qs))
      }
      releaseOptions() {
        const ss = this.heldOptions;
        if (ss) {
          this.heldOptions = null;
          for (const [Qs, fs] of ss) this.sendOption(Qs, fs)
        }
      }
      sendOption(ss, Qs) {
        var fs;
        this.deps.client.recorderOption(ss, void 0 === Qs || null === Qs ? null : null !== (fs = JSON.stringify(Qs)) && void 0 !== fs ? fs : null)
      }
      recordFlyingText(ss, Qs, fs, Ts) {
        this.live && this.deps.client.recordFlyingText(ss, Qs, fs, Ts)
      }
      recordPlayerKilled(ss, Qs, fs, Ts) {
        this.live && this.deps.client.recordPlayerKilled(ss, Qs, fs, Ts)
      }
      recordKillfeed(ss, Qs, fs) {
        this.live && this.deps.client.recordKillfeed(ss, Qs, fs)
      }
      kH() {
        let ss = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ss = {
            ...ss,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Qs = Math.floor((this.now() - this.recordingSince) / 1e3);
          Qs !== ss.seconds && (ss = {
            ...ss,
            seconds: Qs
          })
        }
        this.set(ss)
      }
      onEvent(ss) {
        var Qs, fs;
        const {
          notify: Ts
        } = this.deps, ws = bw.b;
        switch (ss.what) {
          case as.ad.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Ts(ws.recordingStarted);
            break;
          case as.ad.RecordingStopped:
            this.stopRecording(), Ts(ws.recordingStopped), this.saveState(as.nd.Recording, "saving");
            break;
          case as.ad.RecordingDiscarded:
            this.stopRecording(), Ts(ws.recordingDiscarded);
            break;
          case as.ad.RecordingTurnedOff:
            this.stopRecording(), Ts(ws.recordingTurnedOff);
            break;
          case as.ad.LimitReached:
            Ts(ws.limitReached);
            break;
          case as.ad.ClipSaved:
            this.saveState(as.nd.Clip, "saving");
            break;
          case as.ad.ClipEmpty:
            Ts(ws.clipEmpty);
            break;
          case as.ad.ClippingNotOn:
            Ts(ws.clippingNotOn);
            break;
          case as.ad.Disallowed:
            Ts(ws.disallowed);
            break;
          case as.ad.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case as.ad.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case as.ad.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case as.ad.SaveBusy:
            null === (Qs = (fs = this.deps).onSaveState) || void 0 === Qs || Qs.call(fs, ss.kind, "busy"), Ts(ws.saveBusy);
            break;
          case as.ad.CloseViewerFirst:
            Ts(ws.closeViewerFirst)
        }
      }
      fileReady(ss, Qs) {
        this.deps.download(Qs), this.saveState(ss, "done"), this.deps.notify(ss === as.nd.Clip ? bw.b.clipSaved : bw.b.recordingSaved)
      }
      failed(ss) {
        this.saveState(ss, "failed"), this.deps.notify(ss === as.nd.Clip ? bw.b.clipFailed : bw.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(cT.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ss, Qs) {
        var fs, Ts;
        null === (fs = (Ts = this.deps).onSaveState) || void 0 === fs || fs.call(Ts, ss, Qs)
      }
      set(ss) {
        ss !== this.state && (this.state = ss, this.deps.onState(ss))
      }
    }
    const wD = new TextDecoder;

    function DD(ss, Qs, fs, Ts) {
      const ws = [];
      for (let Ds = 0; Ds < Ts; Ds++) {
        if (Qs + BT.xb > fs) return null;
        const Ts = ss.getUint16(Qs, !0);
        if (Qs += BT.xb, Ts !== as.Qc) {
          if (Qs + Ts > fs) return null;
          ws.push(wD.decode(new Uint8Array(ss.buffer, ss.byteOffset + Qs, Ts))), Qs += Ts
        } else ws.push(null)
      }
      return Qs === fs ? ws : null
    }

    function KD(ss, Qs) {
      let fs = new DataView(new ArrayBuffer(0)),
        Ts = !0;
      const ws = {
        replayFailed: (Qs, fs, Ts) => {
          ss.replayFailed({
            reason: Qs,
            code: fs,
            version: Ts
          })
        },
        replayOption: (Qs, ws, Ds, Ks) => {
          const ls = function(ss, Qs, fs, Ts) {
            switch (Qs) {
              case as.pd.Cleared:
                return 0 === Ts ? null : void 0;
              case as.pd.Text:
                return wD.decode(new Uint8Array(ss.buffer, ss.byteOffset + fs, Ts));
              case as.pd.Int:
                return Ts === Int32Array.BYTES_PER_ELEMENT ? ss.getInt32(fs, !0) : void 0;
              case as.pd.Double:
                return Ts === Float64Array.BYTES_PER_ELEMENT ? ss.getFloat64(fs, !0) : void 0;
              default:
                return
            }
          }(fs, ws, Ds, Ks);
          void 0 !== ls ? ss.replayOption({
            key: Qs,
            value: ls
          }) : Ts = !1
        },
        replayUiEvent: (Qs, ws, Ds, Ks, ls, Fs) => {
          const vs = function(ss, Qs, fs, Ts, ws, Ds, Ks) {
            const ls = Ds + Ks;
            switch (Qs) {
              case as.td.FlyingText: {
                const Ks = DD(ss, Ds, ls, 1);
                return null !== Ks && null !== Ks[0] ? {
                  what: Qs,
                  Vs: fs,
                  qs: Ts,
                  angle: ws,
                  contentJson: Ks[0]
                } : null
              }
              case as.td.PlayerKilled: {
                const Ts = DD(ss, Ds, ls, 3);
                return Ts ? {
                  what: Qs,
                  killstreak: fs,
                  dead: Ts[0],
                  killer: Ts[1],
                  withItem: Ts[2]
                } : null
              }
              case as.td.Killfeed: {
                const fs = DD(ss, Ds, ls, 7);
                return fs ? {
                  what: Qs,
                  killerId: fs[0],
                  killerName: fs[1],
                  killerColour: fs[2],
                  victimId: fs[3],
                  victimName: fs[4],
                  victimColour: fs[5],
                  withItem: fs[6]
                } : null
              }
              default:
                return null
            }
          }(fs, Qs, ws, Ds, Ks, ls, Fs);
          null !== vs ? ss.replayUiEvent(vs) : Ts = !1
        },
        replayFilePart: (fs, ws, Ds, Ks) => {
          const ls = Qs();
          Ds + Ks > ls.byteLength ? Ts = !1 : ss.filePart(fs, ws, new Uint8Array(ls, Ds, Ks).slice())
        },
        replayFileReady: (Qs, fs, Ts, ws) => {
          ss.fileReady({
            save: Qs,
            kind: fs,
            parts: Ts,
            bytes: ws
          })
        },
        recorderEvent: (Qs, fs, Ts) => {
          ss.recorderEvent({
            what: Qs,
            kind: fs,
            save: Ts
          })
        },
        replayOpened: (Qs, Ts, ws) => {
          ss.replayOpened(wD.decode(new Uint8Array(fs.buffer, fs.byteOffset + Ts, ws)))
        }
      };
      return (ss, Qs, Ds, Ks) => !(ss < as.R.ReplayFailed || ss > as.R.RecorderEvent) && (fs = Qs, Ts = !0, (0, Os.ce)(ss, Qs, Ds, Ks, ws) && Ts)
    }

    function lD(ss) {
      let Qs = null;
      const fs = KD(ss, (() => {
        if (null === Qs) throw new Error("a recorder event read outside recorderEventReader's call");
        return Qs.buffer
      }));
      return (ss, Ts) => {
        Qs = Ts;
        try {
          ! function(ss, Qs) {
            const fs = ss.slice(),
              Ts = new DataView(fs.buffer);
            for (let ws = 0; ws < fs.byteLength;) {
              if (ws + as.O > fs.byteLength) throw new Error(`the recorder module's events end mid-head at ${ws}`);
              const ss = Ts.getUint32(ws, !0),
                Ds = 65535 & ss,
                Ks = ss >>> 16,
                ls = ws + as.O;
              if (ls + Ks > fs.byteLength || !Qs(Ds, Ts, ls, Ks)) throw new Error(`the recorder module wrote a malformed event ${Ds} (${Ks} bytes) at ${ws}`);
              ws = ls + (0, as.Ne)(Ks)
            }
          }(ss, fs)
        } finally {
          Qs = null
        }
      }
    }
    class FD {
      constructor(ss, Qs) {
        this.acks = ss, this.handlers = Qs, this.parts = new Map
      }
      onPart(ss, Qs, fs) {
        let Ts = this.parts.get(ss);
        Ts || (Ts = [], this.parts.set(ss, Ts)), Ts[Qs] = fs, this.acks.filePartDone(ss, Qs)
      }
      onReady(ss) {
        var Qs;
        const fs = null !== (Qs = this.parts.get(ss.save)) && void 0 !== Qs ? Qs : [];
        this.parts.delete(ss.save);
        const Ts = function(ss, Qs, fs) {
          if (ss.length !== Qs) return null;
          let Ts = 0;
          for (let Ks = 0; Ks < Qs; Ks++) {
            if (void 0 === ss[Ks]) return null;
            Ts += ss[Ks].byteLength
          }
          if (Ts !== fs) return null;
          if (1 === Qs) return ss[0];
          const ws = new Uint8Array(fs);
          let Ds = 0;
          for (const Ks of ss) ws.set(Ks, Ds), Ds += Ks.byteLength;
          return ws
        }(fs, ss.parts, ss.bytes);
        this.acks.fileDone(ss.save), null === Ts ? this.handlers.fileIncomplete(ss.save, ss.kind) : this.handlers.fileReady(ss.save, ss.kind, Ts)
      }
      onDiscarded(ss) {
        this.parts.delete(ss)
      }
    }

    function vD() {
      return fs.e(74).then((() => fs(65112)))
    }
    class UD {
      constructor(ss) {
        this.deps = ss, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Qs
        } = ss;
        this.recorder = new TD({
          client: Qs,
          live: () => {
            var ss;
            return !0 !== (null === (ss = this.viewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          viewerOpen: ss.viewerOpen,
          notify: ss.notify,
          download: Qs => {
            var fs;
            null === (fs = ss.download) || void 0 === fs || fs.call(ss, Qs)
          },
          onState: ss.onRecorderState,
          onSaveState: ss.onSaveState
        }), this.parts = new FD(Qs, {
          fileReady: (ss, Qs, fs) => {
            var Ts;
            Qs === as.nd.Edited ? null === (Ts = this.viewer) || void 0 === Ts || Ts.saveDone(fs) : this.recorder.fileReady(Qs, fs)
          },
          fileIncomplete: (ss, Qs) => {
            this.saveFailed(Qs)
          }
        });
        const fs = {
          replayFailed: ss => {
            var Qs;
            null === (Qs = this.viewer) || void 0 === Qs || Qs.onFailed(ss)
          },
          replayOption: Qs => {
            var fs;
            null === (fs = ss.onReplayOption) || void 0 === fs || fs.call(ss, Qs)
          },
          replayUiEvent: Qs => {
            var fs;
            null === (fs = ss.onReplayUiEvent) || void 0 === fs || fs.call(ss, Qs)
          },
          filePart: (ss, Qs, fs) => {
            this.parts.onPart(ss, Qs, fs)
          },
          fileReady: ss => {
            this.parts.onReady(ss)
          },
          replayOpened: Qs => {
            var fs;
            null === (fs = ss.onReplayOpened) || void 0 === fs || fs.call(ss, Qs)
          },
          recorderEvent: ss => {
            var Qs;
            switch (ss.what) {
              case as.ad.FileDiscarded:
                this.parts.onDiscarded(ss.save);
                break;
              case as.ad.SaveFailed:
                this.saveFailed(ss.kind);
                break;
              case as.ad.SaveBusy:
                if (null !== (Qs = this.viewer) && void 0 !== Qs && Qs.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ss);
                break;
              default:
                this.recorder.onEvent(ss)
            }
          }
        };
        this.sink = function(ss, Qs) {
          return {
            onReplayEvent: KD(ss, Qs)
          }
        }(fs, ss.buffer), this.recorderEvents = lD(fs)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ss;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : vD)().catch((ss => {
          throw this.viewerChunk = null, ss
        })), this.viewerChunk.then((ss => (this.viewer ??= new ss.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ss, Qs;
            null === (ss = (Qs = this.deps).onViewerChange) || void 0 === ss || ss.call(Qs)
          }
        }), this.viewer))))
      }
      activated(ss) {
        this.recorder.activated(ss)
      }
      afterFrame(ss) {
        try {
          ss > 0 && this.recorder.kH()
        } finally {
          var Qs;
          null === (Qs = this.viewer) || void 0 === Qs || Qs.afterFrame()
        }
      }
      end() {
        var ss;
        null === (ss = this.viewer) || void 0 === ss || ss.end()
      }
      saveFailed(ss) {
        var Qs;
        ss === as.nd.Edited ? null === (Qs = this.viewer) || void 0 === Qs || Qs.saveFailed(!1) : this.recorder.failed(ss)
      }
    }
    var HD = fs(43e3),
      aD = fs(43023),
      BD = fs(5937),
      OD = fs(43163);
    class AD {
      constructor(ss) {
        this.deps = ss, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ss, Qs) {
        if (!this.deps.live() || 0 === ss && 0 === Qs) return;
        const fs = (0, Es.u)(0, performance.now()),
          Ts = this.deps.dragScale();
        (0, OD.e)((() => {
          (0, Es.x)(as.sb.MouseDown, 0, 0, 0, fs), (0, Es.x)(as.sb.MouseMove, 0, ss * Ts, Qs * Ts, 0), (0, Es.x)(as.sb.MouseUp, 0, 0, 0, fs)
        }))
      }
      move(ss) {
        var Qs, fs;
        this.analogue[0] = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== Qs ? Qs : 0, this.analogue[1] = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== fs ? fs : 0, this.send()
      }
      holdVertical(ss, Qs) {
        const fs = "freeCamUp" === ss ? Os.Vb.Up : Os.Vb.Down;
        this.keys = Qs ? this.keys | fs : this.keys & ~fs, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ss = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ss && !(0, Os.se)(ss, 0, this.analogue, this.keys)
      }
    }
    var MD = fs(5116),
      yD = fs(795),
      eD = fs(272),
      nD = fs(101),
      ND = fs(35656),
      cD = fs(776),
      GD = fs(10266);

    function jD() {
      const ss = Ts.d.get("clientEscMenuOptions"),
        Qs = (0, yD.D)(ss);
      return {
        mouse: (0, nD.isMobile)() ? Qs : ss.mouseSensitivity,
        touch: Qs,
        fovPercent: (0, yD.p)(ss)
      }
    }

    function CD() {
      const ss = Ts.d.get("clientEscMenuOptions"),
        Qs = Ts.d.get("isTouchScreen") ? (0, yD.D)(ss) : ss.mouseSensitivity,
        fs = jD().mouse;
      return fs > 0 ? Qs / fs : 1
    }

    function kD(ss) {
      const Qs = () => {
        ss.setSoundPrefs(Ts.d.get("soundVolume"), Ts.d.get("soundOnFromAd"))
      };
      let fs = null;
      const ws = () => {
        const {
          showFog: Qs,
          enableLighting: ws,
          fogChunkDistance: Ds,
          chunkFadeIn: Ks
        } = Ts.d.get("clientEscMenuOptions"), ls = {
          showFog: Qs,
          lighting: ws,
          fogChunks: Ds,
          chunkFade: Ks,
          cellLight: (0, MD.k)("cellLight") ? (0, MD.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        fs && (0, as.we)(fs) === (0, as.we)(ls) && fs.fogChunks === Ds || (fs = ls, ss.setEnvPrefs(fs))
      };
      let Ds = null;
      const ls = () => {
        const Qs = function() {
          const ss = Ts.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Ts.d.get("areNametagsHidden"),
            crouchToggle: ss.crouchIsToggle,
            bhopDisabled: ss.disableBunnyHopping,
            disableBobbing: ss.disableBobbing,
            hitFreezeOff: !ss.hitFreeze,
            hitFreezeFull: ss.hitFreezeFull,
            ezTowering: ss.ezTowering ? (0, eD.h)() : null,
            ezBridging: ss.ezBridging,
            showChunkBorders: ss.showChunkBorders,
            touchWalk: !(0, GD.g)(),
            edgeGuard: ss.touchEdgeGuard,
            edgeGuardLong: (0, cD.e)(),
            nametagCutDistance: (0, ND.c)()
          }
        }();
        (0, Ls.me)(Ds, Qs) || (Ds = Qs, ss.setUiPrefs(Qs))
      };
      let Fs = null;
      const vs = () => {
        const Qs = jD();
        (0, Ls.me)(Fs, Qs) || (Fs = Qs, ss.setLookPrefs(Qs))
      };
      Qs(), ws(), ls(), vs();
      const Us = [(0, Ks.m)("appManagerUpdated|soundVolume", Qs), (0, Ks.m)("appManagerUpdated|soundOnFromAd", Qs), (0, Ks.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        ws(), ls(), vs()
      })), (0, Ks.m)(GD.c, ls), (0, Ks.m)("appManagerUpdated|enabledDebugFeatures", ws), (0, Ks.m)("appManagerUpdated|areNametagsHidden", ls), (0, Ks.m)("appManagerUpdated|showDistantNametags", ls), (0, yD.G)(vs)];
      return () => {
        for (const ss of Us) ss()
      }
    }
    var hD = fs(43141),
      ZD = fs(43148);
    var LD = (0, ZD.b)("lend"),
      dD = (0, ZD.b)("starting"),
      tD = (0, ZD.b)("generation"),
      JD = (0, ZD.b)("end");
    class rD {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, JD, {
          value: uD
        }), Object.defineProperty(this, LD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tD, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, hD.e)(this, LD)[LD] || (0, hD.e)(this, dD)[dD]
      }
      async start(ss) {
        if (this.active) return "busy";
        const Qs = (0, hD.e)(this, tD)[tD];
        (0, hD.e)(this, dD)[dD] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, hD.e)(this, dD)[dD] = !1
        }
        if (Qs !== (0, hD.e)(this, tD)[tD]) return "refused";
        const fs = this.deps.beginSave();
        if (!fs) return "refused";
        const Ts = Number(BigInt.asUintN(32, ss)),
          ws = Number(BigInt.asUintN(32, ss >> 32n));
        let Ds = "refused";
        return this.deps.recorderCall(((ss, Qs) => {
          const Ks = fs.editState,
            ls = ss.stage(Ks.length);
          0 !== ls ? (new Uint8Array(Qs.buffer, ls, Ks.length).set(Ks), ss.jls(fs.headLen, Ts, ws) && (Ds = "sealing")) : Ds = "tooLarge"
        }), !0), "sealing" !== Ds ? (fs.end(), Ds) : ((0, hD.e)(this, LD)[LD] = fs, "sealing")
      }
      beforeRecorderStep() {
        const ss = (0, hD.e)(this, LD)[LD];
        if (!ss) return null;
        let Qs = -1,
          fs = 0;
        if (!this.deps.recorderCall((ss => {
            Qs = ss.Cls(), Qs > 0 && (fs = ss.kls())
          }))) return (0, hD.e)(this, JD)[JD](ss, "stopped");
        if (Qs < 0) return (0, hD.e)(this, JD)[JD](ss, "read");
        if (0 === Qs) return null;
        const Ts = ss.head(fs, Qs);
        let ws = !1;
        if (Ts && this.deps.recorderCall(((ss, fs) => {
            const Ds = ss.stage(Qs);
            0 !== Ds && (new Uint8Array(fs.buffer, Ds, Qs).set(Ts), ws = !0)
          }), !0), ws) return null;
        const Ds = ss.givenUp();
        this.deps.recorderCall((ss => {
          ss.Zls()
        }));
        const Ks = (0, hD.e)(this, JD)[JD](ss, Ds ? "givenUp" : "stopped");
        return Ds && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Ks
      }
      stop() {
        (0, hD.e)(this, tD)[tD]++;
        const ss = (0, hD.e)(this, LD)[LD];
        ss && (this.deps.recorderCall((ss => {
          ss.Zls()
        })), (0, hD.e)(this, JD)[JD](ss, "stopped"))
      }
    }

    function uD(ss, Qs) {
      return (0, hD.e)(this, LD)[LD] = null, ss.end(), Qs
    }

    function ID(ss, Qs) {
      const fs = new Uint8Array(4),
        Ts = new DataView(fs.buffer);
      return Ts.setUint8(0, ss ? 1 : 0), Ts.setUint16(2, Math.max(0, Math.min(65535, Math.round(Qs))), !0), fs
    }

    function pD(ss, Qs) {
      return ss > function(ss) {
        return 16777216 + 314572.8 * Math.max(0, ss)
      }(Qs) + 33554432
    }
    let xD = null;

    function qD(ss) {
      return xD ??= async function(ss) {
        const Qs = ss.loadInFlight();
        Qs && await Qs.catch((() => {}));
        if (ss.trapped()) return "trapped";
        if (ss.busy() || !pD(ss.memoryBytes(), ss.clipSeconds())) return "QH";
        ss.unload();
        let fs = !1;
        try {
          fs = await ss.load()
        } catch {
          fs = !1
        }
        if (!fs) return ss.trapped() ? "trapped" : ss.nO() ? "nO" : "failed";
        return "recycled"
      }(ss).finally((() => {
        xD = null
      })), xD
    }
    const mD = "Replay recording couldn't load, so try again.",
      iD = "Replay recording stopped working, so reload the page to record replays again.",
      VD = new Set([as.dd.ToggleRecording, as.dd.SaveClip]);
    var ED = (0, ZD.b)("bindings"),
      zD = (0, ZD.b)("module"),
      YD = (0, ZD.b)("memory"),
      gD = (0, ZD.b)("trapped"),
      bD = (0, ZD.b)("nO"),
      WD = (0, ZD.b)("recycleDue"),
      XD = (0, ZD.b)("loading"),
      RD = (0, ZD.b)("generation"),
      PD = (0, ZD.b)("viewDrawn"),
      oD = (0, ZD.b)("clip"),
      SD = (0, ZD.b)("session"),
      sK = (0, ZD.b)("control"),
      QK = (0, ZD.b)("deferred"),
      fK = (0, ZD.b)("coreU8"),
      TK = (0, ZD.b)("coreU32"),
      wK = (0, ZD.b)("moduleU8"),
      DK = (0, ZD.b)("edited"),
      KK = (0, ZD.b)("sendSession"),
      lK = (0, ZD.b)("checkNotInEvents"),
      FK = (0, ZD.b)("clipping"),
      vK = (0, ZD.b)("busy"),
      UK = (0, ZD.b)("use"),
      HK = (0, ZD.b)("ensureLoaded"),
      aK = (0, ZD.b)("loadOnce"),
      BK = (0, ZD.b)("recycleAfterStep"),
      OK = (0, ZD.b)("settleRecycle"),
      AK = (0, ZD.b)("load"),
      MK = (0, ZD.b)("attach"),
      yK = (0, ZD.b)("resendHeld"),
      eK = (0, ZD.b)("recycle"),
      nK = (0, ZD.b)("send"),
      NK = (0, ZD.b)("unload"),
      cK = (0, ZD.b)("dropModule"),
      GK = (0, ZD.b)("coreBytes"),
      jK = (0, ZD.b)("coreWords"),
      CK = (0, ZD.b)("moduleBytes"),
      kK = (0, ZD.b)("loadFailed"),
      hK = (0, ZD.b)("call"),
      ZK = (0, ZD.b)("guard"),
      LK = (0, ZD.b)("trapOn");
    class dK {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, LK, {
          value: sl
        }), Object.defineProperty(this, ZK, {
          value: SK
        }), Object.defineProperty(this, hK, {
          value: oK
        }), Object.defineProperty(this, kK, {
          value: PK
        }), Object.defineProperty(this, CK, {
          value: RK
        }), Object.defineProperty(this, jK, {
          value: XK
        }), Object.defineProperty(this, GK, {
          value: WK
        }), Object.defineProperty(this, cK, {
          value: bK
        }), Object.defineProperty(this, NK, {
          value: gK
        }), Object.defineProperty(this, nK, {
          value: YK
        }), Object.defineProperty(this, eK, {
          value: zK
        }), Object.defineProperty(this, yK, {
          value: EK
        }), Object.defineProperty(this, MK, {
          value: VK
        }), Object.defineProperty(this, AK, {
          value: iK
        }), Object.defineProperty(this, OK, {
          value: mK
        }), Object.defineProperty(this, BK, {
          value: qK
        }), Object.defineProperty(this, aK, {
          value: xK
        }), Object.defineProperty(this, HK, {
          value: pK
        }), Object.defineProperty(this, UK, {
          value: IK
        }), Object.defineProperty(this, vK, {
          value: uK
        }), Object.defineProperty(this, FK, {
          value: rK
        }), Object.defineProperty(this, lK, {
          value: JK
        }), Object.defineProperty(this, KK, {
          value: tK
        }), Object.defineProperty(this, ED, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, PD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DK, {
          writable: !0,
          value: void 0
        }), (0, hD.e)(this, DK)[DK] = new rD({
          ensureLoaded: () => (0, hD.e)(this, HK)[HK](),
          recorderCall: (ss, Qs) => {
            Qs && (0, hD.e)(this, lK)[lK]("an edited save's stage");
            const fs = (0, hD.e)(this, hK)[hK](((Qs, fs) => (ss(Qs, fs), !0)));
            return null !== fs && void 0 !== fs && fs
          },
          beginSave: ss.beginSave,
          givenUp: ss.givenUp
        })
      }
      get active() {
        return null !== (0, hD.e)(this, zD)[zD]
      }
      get trapped() {
        return (0, hD.e)(this, gD)[gD]
      }
      get loading() {
        return null !== (0, hD.e)(this, XD)[XD]
      }
      prefetch() {
        (0, hD.e)(this, bD)[bD] || (0, hD.e)(this, gD)[gD] || (0, hD.e)(this, zD)[zD] || (0, hD.e)(this, XD)[XD] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, hD.e)(this, PD)[PD] = !0, (0, hD.e)(this, FK)[FK]() && (0, hD.e)(this, UK)[UK]()
      }
      prefs(ss, Qs) {
        (0, hD.e)(this, oD)[oD] = {
          on: ss,
          seconds: Qs
        }, (0, hD.e)(this, nK)[nK](as.$c.Prefs, ID(ss, Qs)), ss && (0, hD.e)(this, PD)[PD] && (0, hD.e)(this, UK)[UK]()
      }
      control(ss) {
        const Qs = function(ss) {
          return new Uint8Array([ss, 0, 0, 0])
        }(ss);
        if (VD.has(ss)) {
          if (!(0, hD.e)(this, gD)[gD]) return (0, hD.e)(this, zD)[zD] ? void(0, hD.e)(this, nK)[nK](as.$c.Control, Qs) : ((0, hD.e)(this, sK)[sK] = Qs, void(0, hD.e)(this, UK)[UK]());
          this.deps.failed(iD)
        } else(0, hD.e)(this, bD)[bD] || this.deps.coreCommand(as.$c.Control, Qs)
      }
      session(ss) {
        (0, hD.e)(this, SD)[SD] = ss, (0, hD.e)(this, KK)[KK](ss)
      }
      filePartDone(ss, Qs) {
        (0, hD.e)(this, nK)[nK](as.$c.FilePartDone, function(ss, Qs) {
          const fs = new Uint8Array(8),
            Ts = new DataView(fs.buffer);
          return Ts.setUint32(0, ss, !0), Ts.setUint32(4, Qs, !0), fs
        }(ss, Qs))
      }
      fileDone(ss) {
        return (0, hD.e)(this, nK)[nK](as.$c.FileDone, function(ss) {
          const Qs = new Uint8Array(4);
          return new DataView(Qs.buffer).setUint32(0, ss, !0), Qs
        }(ss)), (0, hD.e)(this, BK)[BK]()
      }
      saveEdited(ss) {
        return (0, hD.e)(this, lK)[lK]("saveEdited"), (0, hD.e)(this, DK)[DK].start(ss)
      }
      afterFrame() {
        if (!(0, hD.e)(this, zD)[zD]) return;
        "read" === (0, hD.e)(this, DK)[DK].beforeRecorderStep() && (0, hD.e)(this, BK)[BK]();
        const ss = (0, hD.e)(this, WD)[WD];
        (0, hD.e)(this, WD)[WD] = null;
        const Qs = (0, hD.e)(this, zD)[zD],
          fs = (0, hD.e)(this, YD)[YD];
        if (!Qs || !fs) return void(null === ss || void 0 === ss || ss.resolve((0, hD.e)(this, gD)[gD] ? "trapped" : "QH"));
        const {
          core: Ts
        } = this.deps, ws = Ts.OKs(2);
        let Ds, Ks, ls, Fs, vs = 0,
          Us = 0;
        if (0 !== ws) {
          var Hs, as;
          const ss = (0, hD.e)(this, jK)[jK]();
          vs = null !== (Hs = ss[ws >>> 2]) && void 0 !== Hs ? Hs : 0, Us = null !== (as = ss[1 + (ws >>> 2)]) && void 0 !== as ? as : 0
        }
        try {
          if (Us > 0) {
            const ss = Qs.feed(Us);
            0 !== ss && (0, hD.e)(this, CK)[CK](fs).set((0, hD.e)(this, GK)[GK]().subarray(vs, vs + Us), ss)
          }
          Ds = Qs.step(), Ks = Qs.Jls(), ls = Qs.rls(), Fs = Qs.uls()
        } catch (Bs) {
          if (!(0, hD.e)(this, LK)[LK](Bs)) throw null === ss || void 0 === ss || ss.resolve("QH"), Bs;
          return void(null === ss || void 0 === ss || ss.resolve("trapped"))
        }
        if (Ds > 0) {
          const ss = Ts.aKs(2, Ds);
          0 !== ss && (0, hD.e)(this, GK)[GK]().set((0, hD.e)(this, CK)[CK](fs).subarray(Ks, Ks + Ds), ss)
        }
        if (ls > 0) {
          (0, hD.e)(this, QK)[QK] = [];
          try {
            this.deps.events(new Uint8Array(fs.buffer, Fs, ls), fs)
          } catch (Bs) {
            throw null === ss || void 0 === ss || ss.resolve("QH"), Bs
          } finally {
            const ss = (0, hD.e)(this, QK)[QK];
            (0, hD.e)(this, QK)[QK] = null;
            for (const [Qs, fs] of ss)(0, hD.e)(this, nK)[nK](Qs, fs)
          }
        }
        if (!(0, hD.e)(this, FK)[FK]() && !(0, hD.e)(this, vK)[vK]()) return (0, hD.e)(this, NK)[NK](), void(null === ss || void 0 === ss || ss.resolve("QH"));
        null === ss || void 0 === ss || ss.resolve((0, hD.e)(this, eK)[eK]())
      }
      dispose() {
        (0, hD.e)(this, bD)[bD] = !0, (0, hD.e)(this, NK)[NK]()
      }
    }

    function tK(ss) {
      (0, hD.e)(this, nK)[nK](as.$c.Session, function(ss) {
        const Qs = new TextEncoder,
          fs = Qs.encode(ss.game).subarray(0, 65535),
          Ts = Qs.encode(ss.lobby).subarray(0, 65535),
          ws = new Uint8Array(22 + fs.length + 2 + Ts.length),
          Ds = new DataView(ws.buffer);
        Ds.setFloat64(0, ss.unixMs, !0), Ds.setBigUint64(8, BigInt.asUintN(64, ss.session), !0), Ds.setUint8(16, ss.lobbyType);
        let Ks = 20;
        for (const ls of [fs, Ts]) Ds.setUint16(Ks, ls.length, !0), ws.set(ls, Ks + 2), Ks += 2 + ls.length;
        return ws
      }({
        ...ss,
        unixMs: this.deps.unixNow()
      }))
    }

    function JK(ss) {
      false
    }

    function rK() {
      var ss, Qs;
      return null !== (ss = null === (Qs = (0, hD.e)(this, oD)[oD]) || void 0 === Qs ? void 0 : Qs.on) && void 0 !== ss && ss
    }

    function uK() {
      const ss = (0, hD.e)(this, zD)[zD];
      let Qs = !0;
      if (ss) try {
        Qs = ss.busy()
      } catch (fs) {
        if (!(0, hD.e)(this, LK)[LK](fs)) throw fs
      }
      return Qs || (0, hD.e)(this, DK)[DK].active
    }
    async function IK() {
      !(0, hD.e)(this, bD)[bD] && this.deps.allowed() ? await (0, hD.e)(this, HK)[HK]() : (0, hD.e)(this, sK)[sK] = null
    }

    function pK() {
      return (0, hD.e)(this, gD)[gD] || (0, hD.e)(this, bD)[bD] ? Promise.resolve(!1) : (0, hD.e)(this, zD)[zD] ? Promise.resolve(!0) : ((0, hD.e)(this, XD)[XD] ??= (0, hD.e)(this, aK)[aK](), (0, hD.e)(this, XD)[XD])
    }
    async function xK() {
      let ss = !1;
      try {
        return ss = await (0, hD.e)(this, AK)[AK](), ss
      } finally {
        ss || ((0, hD.e)(this, sK)[sK] = null), (0, hD.e)(this, XD)[XD] = null
      }
    }

    function qK() {
      if (!(0, hD.e)(this, zD)[zD]) return Promise.resolve((0, hD.e)(this, gD)[gD] ? "trapped" : "QH");
      if (!(0, hD.e)(this, WD)[WD]) {
        let ss = () => {};
        const Qs = new Promise((Qs => {
          ss = Qs
        }));
        (0, hD.e)(this, WD)[WD] = {
          promise: Qs,
          resolve: ss
        }
      }
      return (0, hD.e)(this, WD)[WD].promise
    }

    function mK(ss) {
      const Qs = (0, hD.e)(this, WD)[WD];
      (0, hD.e)(this, WD)[WD] = null, null === Qs || void 0 === Qs || Qs.resolve(ss)
    }
    async function iK() {
      let ss = (0, hD.e)(this, ED)[ED];
      if (!ss) {
        const Qs = (0, hD.e)(this, RD)[RD];
        try {
          ss = await this.deps.load()
        } catch (fs) {
          return Qs === (0, hD.e)(this, RD)[RD] && await (0, hD.e)(this, kK)[kK](fs), !1
        }
        if (Qs !== (0, hD.e)(this, RD)[RD]) return this.deps.unload(), !1;
        const Ts = ss,
          ws = (0, hD.e)(this, ZK)[ZK]((() => Ts.cKs()));
        if (void 0 === ws) return !1;
        const Ds = this.deps.core.GKs();
        if (ws !== Ds) return await (0, hD.e)(this, kK)[kK](new Error(`recorder port version ${ws}, the core's ${Ds}`)), !1;
        (0, hD.e)(this, ED)[ED] = ss
      }
      const Qs = ss;
      try {
        if (!(0, hD.e)(this, ZK)[ZK]((() => ((0, hD.e)(this, zD)[zD] = new Qs.Ils, (0, hD.e)(this, YD)[YD] = Qs.Lls(), !0)))) return !1;
        (0, hD.e)(this, yK)[yK]();
        const ss = (0, hD.e)(this, sK)[sK];
        return (0, hD.e)(this, sK)[sK] = null, ss && (0, hD.e)(this, nK)[nK](as.$c.Control, ss), (0, hD.e)(this, MK)[MK]()
      } catch (fs) {
        return (0, hD.e)(this, NK)[NK](), await (0, hD.e)(this, kK)[kK](fs), !1
      }
    }

    function VK() {
      return this.deps.core.BKs(0), 1 === this.deps.core.BKs(1) || ((0, hD.e)(this, NK)[NK](), this.deps.failed(mD), !1)
    }

    function EK() {
      (0, hD.e)(this, oD)[oD] && (0, hD.e)(this, nK)[nK](as.$c.Prefs, ID((0, hD.e)(this, oD)[oD].on, (0, hD.e)(this, oD)[oD].seconds)), (0, hD.e)(this, SD)[SD] && (0, hD.e)(this, KK)[KK]((0, hD.e)(this, SD)[SD])
    }

    function zK() {
      return qD({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ss, Qs;
          return null !== (ss = null === (Qs = (0, hD.e)(this, oD)[oD]) || void 0 === Qs ? void 0 : Qs.seconds) && void 0 !== ss ? ss : 0
        },
        trapped: () => (0, hD.e)(this, gD)[gD],
        busy: () => (0, hD.e)(this, vK)[vK](),
        loadInFlight: () => (0, hD.e)(this, XD)[XD],
        nO: () => (0, hD.e)(this, bD)[bD],
        unload: () => {
          (0, hD.e)(this, NK)[NK]()
        },
        load: () => (0, hD.e)(this, HK)[HK]()
      })
    }

    function YK(ss, Qs) {
      (0, hD.e)(this, QK)[QK] ? (0, hD.e)(this, QK)[QK].push([ss, Qs]): (0, hD.e)(this, hK)[hK](((fs, Ts) => {
        const ws = fs.dls(Qs.length);
        0 !== ws && (new Uint8Array(Ts.buffer, ws, Qs.length).set(Qs), fs.command(ss, Qs.length))
      }))
    }

    function gK() {
      (0, hD.e)(this, RD)[RD]++, (0, hD.e)(this, OK)[OK]("QH"), (0, hD.e)(this, DK)[DK].stop(), this.deps.core.BKs(0), (0, hD.e)(this, cK)[cK](), (0, hD.e)(this, gD)[gD] || ((0, hD.e)(this, ED)[ED] = null, this.deps.unload())
    }

    function bK() {
      (0, hD.e)(this, hK)[hK]((ss => {
        ss.free()
      })), (0, hD.e)(this, zD)[zD] = null, (0, hD.e)(this, YD)[YD] = null, (0, hD.e)(this, wK)[wK] = null
    }

    function WK() {
      var ss;
      const Qs = this.deps.coreBuffer();
      return (null === (ss = (0, hD.e)(this, fK)[fK]) || void 0 === ss ? void 0 : ss.buffer) !== Qs && ((0, hD.e)(this, fK)[fK] = new Uint8Array(Qs)), (0, hD.e)(this, fK)[fK]
    }

    function XK() {
      var ss;
      const Qs = this.deps.coreBuffer();
      return (null === (ss = (0, hD.e)(this, TK)[TK]) || void 0 === ss ? void 0 : ss.buffer) !== Qs && ((0, hD.e)(this, TK)[TK] = new Uint32Array(Qs, 0, Qs.byteLength >>> 2)), (0, hD.e)(this, TK)[TK]
    }

    function RK(ss) {
      var Qs;
      const fs = ss.buffer;
      return (null === (Qs = (0, hD.e)(this, wK)[wK]) || void 0 === Qs ? void 0 : Qs.buffer) !== fs && ((0, hD.e)(this, wK)[wK] = new Uint8Array(fs)), (0, hD.e)(this, wK)[wK]
    }
    async function PK(ss) {
      await this.deps.staleOr(ss, (() => {
        this.deps.failed(mD)
      }))
    }

    function oK(ss) {
      const Qs = (0, hD.e)(this, zD)[zD],
        fs = (0, hD.e)(this, YD)[YD];
      if (Qs && fs) return (0, hD.e)(this, ZK)[ZK]((() => ss(Qs, fs)))
    }

    function SK(ss) {
      if (!(0, hD.e)(this, gD)[gD]) try {
        return ss()
      } catch (Qs) {
        if (!(0, hD.e)(this, LK)[LK](Qs)) throw Qs;
        return
      }
    }

    function sl(ss) {
      return ss instanceof WebAssembly.RuntimeError && ((0, hD.e)(this, gD)[gD] = !0, (0, hD.e)(this, zD)[zD] = null, (0, hD.e)(this, YD)[YD] = null, (0, hD.e)(this, wK)[wK] = null, (0, hD.e)(this, ED)[ED] = null, (0, hD.e)(this, sK)[sK] = null, (0, hD.e)(this, OK)[OK]("trapped"), this.deps.core.BKs(0), (0, hD.e)(this, DK)[DK].stop(), this.deps.crash(this.deps.markTrapped(ss)), this.deps.failed(iD), !0)
    }
    var Ql = fs(40736);
    const fl = new Map([
      ["skyblock", () => fs.e(61).then((() => fs(40730)))]
    ]);

    function Tl(ss) {
      const Qs = fl.get(ss);
      return Qs ? Qs().then((() => {
        const Qs = (0, Ql.e)(ss);
        if (!Qs) throw new Error(`${ss}'s replay hook module registered no hook`);
        return Qs
      })) : null
    }
    class wl {
      constructor(ss) {
        this.deps = ss, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ss) {
        if (this.pending.clear(), ss === this.game && null !== this.hook) return void(this.all = !0);
        const Qs = ++this.generation;
        this.game = ss, this.hook = null, this.all = !1;
        const fs = this.deps.loadHook(ss);
        null === fs || void 0 === fs || fs.then((ss => {
          Qs === this.generation && (this.hook = ss, this.all = !0)
        }), (ss => {
          Qs === this.generation && this.deps.onError(ss)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ss) {
        null === this.hook || this.all || this.pending.set(ss, !0)
      }
      entityInfoChanged(ss) {
        null === this.hook || this.all || this.pending.has(ss) || this.pending.set(ss, !1)
      }
      flush(ss) {
        const {
          hook: Qs
        } = this;
        if (null === Qs || !ss || !this.all && 0 === this.pending.size) return;
        const fs = this.deps.cmd();
        if (null === fs) return;
        const {
          api: Ts
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ss,
            count: Qs
          } = DT(Ts, this.ids);
          this.ids = ss;
          for (let fs = 0; fs < Qs; fs++) this.pending.set(ss[fs], !0)
        }
        const ws = this.ids = KT(this.ids, this.pending.size);
        let Ds = 0;
        for (const vs of this.pending.keys()) ws[Ds++] = vs;
        const Ks = [],
          ls = lT(Ts, ws, Ds, ((ss, Qs) => {
            null !== Qs && Ks.push({
              serverId: ss,
              info: Qs,
              spawned: !0 === this.pending.get(ss)
            })
          }));
        if (ls) {
          this.pending.clear();
          for (const {
              serverId: ss,
              info: Ts,
              spawned: ws
            }
            of Ks) try {
            Qs(Ts, {
              setFacingTolerance: Qs => {
                null === Qs && ws || hf(fs, ss, Qs) || this.pending.set(ss, ws)
              }
            })
          } catch (Fs) {
            this.deps.onError(Fs)
          }
        }
      }
    }
    var Dl = (0, ZD.b)("bindings"),
      Kl = (0, ZD.b)("module"),
      ll = (0, ZD.b)("memory"),
      Fl = (0, ZD.b)("trapped"),
      vl = (0, ZD.b)("generation"),
      Ul = (0, ZD.b)("loading"),
      Hl = (0, ZD.b)("lend"),
      al = (0, ZD.b)("givenUp"),
      Bl = (0, ZD.b)("afterSave"),
      Ol = (0, ZD.b)("opens"),
      Al = (0, ZD.b)("saveAskedAt"),
      Ml = (0, ZD.b)("unload"),
      yl = (0, ZD.b)("dropModule"),
      el = (0, ZD.b)("loadFailed"),
      nl = (0, ZD.b)("saveReadsBody"),
      Nl = (0, ZD.b)("command"),
      cl = (0, ZD.b)("call"),
      Gl = (0, ZD.b)("guard"),
      jl = (0, ZD.b)("trapOn");
    class Cl {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, jl, {
          value: rl
        }), Object.defineProperty(this, Gl, {
          value: Jl
        }), Object.defineProperty(this, cl, {
          value: tl
        }), Object.defineProperty(this, Nl, {
          value: dl
        }), Object.defineProperty(this, nl, {
          get: Ll,
          set: void 0
        }), Object.defineProperty(this, el, {
          value: Zl
        }), Object.defineProperty(this, yl, {
          value: hl
        }), Object.defineProperty(this, Ml, {
          value: kl
        }), Object.defineProperty(this, Dl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Kl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ll, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fl, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vl, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ul, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Hl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, al, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Bl, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ol, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Al, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, hD.e)(this, Kl)[Kl] && null === (0, hD.e)(this, Bl)[Bl]
      }
      async open(ss, Qs) {
        if ((0, hD.e)(this, Fl)[Fl]) return as.kd.ModuleTrap;
        let fs = (0, hD.e)(this, Dl)[Dl];
        if (!fs) {
          const ss = (0, hD.e)(this, vl)[vl];
          (0, hD.e)(this, Ul)[Ul]++;
          try {
            fs = await this.deps.load()
          } catch (ws) {
            return (0, hD.e)(this, Ul)[Ul]--, ss !== (0, hD.e)(this, vl)[vl] ? "stopped" : (0, hD.e)(this, el)[el](ws, Qs)
          }
          if ((0, hD.e)(this, Ul)[Ul]--, ss !== (0, hD.e)(this, vl)[vl]) return (0, hD.e)(this, Dl)[Dl] || 0 !== (0, hD.e)(this, Ul)[Ul] || (0, hD.e)(this, Fl)[Fl] || this.deps.unload(), "stopped";
          if ((0, hD.e)(this, Fl)[Fl]) return as.kd.ModuleTrap;
          const Ts = fs.cKs(),
            Ds = this.deps.core.GKs();
          if (Ts !== Ds) return (0, hD.e)(this, el)[el](new Error(`replay port version ${Ts}, the core's ${Ds}`), Qs);
          (0, hD.e)(this, Dl)[Dl] = fs
        }
        if (!(0, hD.e)(this, Kl)[Kl]) {
          const ss = fs;
          if (!(0, hD.e)(this, Gl)[Gl]((() => {
              (0, hD.e)(this, Kl)[Kl] = new ss.qls, (0, hD.e)(this, ll)[ll] = ss.mls()
            }))) return as.kd.ModuleTrap
        }
        let Ts = !1;
        return (0, hD.e)(this, cl)[cl](((Qs, fs) => {
          null !== (0, hD.e)(this, Bl)[Bl] && Qs.step(0, 0);
          const ws = Qs.stage(ss.length);
          0 !== ws && (new Uint8Array(fs.buffer, ws, ss.length).set(ss), Qs.open(), (0, hD.e)(this, al)[al] = (0, hD.e)(this, Hl)[Hl], (0, hD.e)(this, Bl)[Bl] = null, (0, hD.e)(this, Ol)[Ol]++, Ts = !0)
        })) ? Ts ? "opening" : as.kd.TooLarge : as.kd.ModuleTrap
      }
      beforeFrame(ss) {
        const Qs = (0, hD.e)(this, Kl)[Kl],
          fs = (0, hD.e)(this, ll)[ll];
        if (!Qs || !fs || null !== (0, hD.e)(this, Bl)[Bl]) return;
        const {
          core: Ts
        } = this.deps, ws = Ts.nKs(ss);
        if (ws < 0) return;
        const Ds = Math.floor(ws);
        let Ks, ls;
        try {
          Ks = Qs.step(Ds, ws - Ds), ls = Qs.Jls()
        } catch (vs) {
          return void(0, hD.e)(this, jl)[jl](vs)
        }
        const Fs = Ts.aKs(1, Ks);
        if (0 === Fs) {
          const ss = (0, hD.e)(this, cl)[cl]((ss => {
            ss.close()
          }));
          if (!ss) return;
          return (0, hD.e)(this, nl)[nl] ? (0, hD.e)(this, Bl)[Bl] = "drop" : (0, hD.e)(this, yl)[yl](), void Ts.eKs(as.kd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Fs, Ks).set(new Uint8Array(fs.buffer, ls, Ks))
      }
      play() {
        (0, hD.e)(this, Nl)[Nl]((ss => {
          ss.play()
        }))
      }
      pause() {
        (0, hD.e)(this, Nl)[Nl]((ss => {
          ss.pause()
        }))
      }
      seek(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.seek(ss, Qs)
        }))
      }
      setMark(ss, Qs) {
        return (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.Vls(ss, Qs)
        }))
      }
      addKeyframe(ss, Qs) {
        return (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.Els(ss[0], ss[1], ss[2], Qs[0], Qs[1], Qs[2])
        }))
      }
      setKeyframe(ss, Qs) {
        return (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.zls(ss, Qs)
        }))
      }
      moveKeyframe(ss, Qs) {
        return (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.Yls(ss, Qs)
        }))
      }
      deleteKeyframes(ss, Qs) {
        return (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.gls(ss, Qs)
        }))
      }
      crop(ss, Qs) {
        return null === (0, hD.e)(this, Hl)[Hl] && (0, hD.e)(this, Nl)[Nl]((fs => {
          fs.crop(ss, Qs)
        }))
      }
      beginSave() {
        const ss = (0, hD.e)(this, Al)[Al];
        if ((0, hD.e)(this, Al)[Al] = null, null !== ss && ss !== (0, hD.e)(this, Ol)[Ol]) return null;
        let Qs = 0,
          fs = null;
        if ((0, hD.e)(this, cl)[cl](((ss, Ts) => {
            Qs = ss.save(), 0 !== Qs && (fs = new Uint8Array(Ts.buffer, ss.bls(), ss.Wls()).slice())
          })), 0 === Qs || !fs) return null;
        const Ts = {
          headLen: Qs,
          editState: fs,
          givenUp: () => (0, hD.e)(this, al)[al] === Ts,
          head: (ss, Qs) => {
            if ((0, hD.e)(this, Hl)[Hl] !== Ts || !(0, hD.e)(this, nl)[nl]) return null;
            let fs = null;
            return (0, hD.e)(this, cl)[cl](((Ts, ws) => {
              const Ds = Ts.Xls();
              0 !== Ds && ss >= 0 && Qs >= 0 && ss + Qs <= Ds && (fs = new Uint8Array(ws.buffer, Ts.Rls() + ss, Qs))
            })), fs
          },
          end: () => {
            if ((0, hD.e)(this, Hl)[Hl] !== Ts) return;
            (0, hD.e)(this, Hl)[Hl] = null, (0, hD.e)(this, al)[al] = null, (0, hD.e)(this, cl)[cl]((ss => {
              ss.ols()
            }));
            const ss = (0, hD.e)(this, Bl)[Bl];
            (0, hD.e)(this, Bl)[Bl] = null, "unload" === ss ? (0, hD.e)(this, Ml)[Ml]() : "drop" === ss && (0, hD.e)(this, yl)[yl]()
          }
        };
        return (0, hD.e)(this, Hl)[Hl] = Ts, Ts
      }
      askSave() {
        (0, hD.e)(this, Al)[Al] = (0, hD.e)(this, Ol)[Ol]
      }
      setSpeed(ss) {
        (0, hD.e)(this, Nl)[Nl]((Qs => {
          Qs.Sls(ss)
        }))
      }
      setCameraMode(ss) {
        (0, hD.e)(this, Nl)[Nl]((Qs => {
          Qs.sFs(ss)
        }))
      }
      close() {
        (0, hD.e)(this, Nl)[Nl]((ss => {
          ss.close()
        }))
      }
      stop() {
        (0, hD.e)(this, vl)[vl]++, (0, hD.e)(this, nl)[nl] && ((0, hD.e)(this, cl)[cl]((ss => {
          ss.close()
        })), (0, hD.e)(this, Kl)[Kl]) ? (0, hD.e)(this, Bl)[Bl] = "unload" : (0, hD.e)(this, Ml)[Ml]()
      }
    }

    function kl() {
      (0, hD.e)(this, yl)[yl](), (0, hD.e)(this, Fl)[Fl] || ((0, hD.e)(this, Dl)[Dl] = null, this.deps.unload())
    }

    function hl() {
      (0, hD.e)(this, cl)[cl]((ss => {
        ss.free()
      })), (0, hD.e)(this, Kl)[Kl] = null, (0, hD.e)(this, ll)[ll] = null
    }
    async function Zl(ss, Qs) {
      return await this.deps.staleOr(ss, (() => {}), {
        beforeReload: Qs
      }) ? "reloading" : as.kd.ModuleLoad
    }

    function Ll() {
      return null !== (0, hD.e)(this, Hl)[Hl] && (0, hD.e)(this, al)[al] !== (0, hD.e)(this, Hl)[Hl]
    }

    function dl(ss) {
      return null === (0, hD.e)(this, Bl)[Bl] && (0, hD.e)(this, cl)[cl](ss)
    }

    function tl(ss) {
      const Qs = (0, hD.e)(this, Kl)[Kl],
        fs = (0, hD.e)(this, ll)[ll];
      return !(!Qs || !fs) && (0, hD.e)(this, Gl)[Gl]((() => {
        ss(Qs, fs)
      }))
    }

    function Jl(ss) {
      if ((0, hD.e)(this, Fl)[Fl]) return !1;
      try {
        return ss(), !0
      } catch (Qs) {
        return (0, hD.e)(this, jl)[jl](Qs), !1
      }
    }

    function rl(ss) {
      if (!(ss instanceof WebAssembly.RuntimeError)) throw ss;
      (0, hD.e)(this, Fl)[Fl] = !0, (0, hD.e)(this, Kl)[Kl] = null, (0, hD.e)(this, ll)[ll] = null, (0, hD.e)(this, Dl)[Dl] = null, this.deps.crash(this.deps.markTrapped(ss)), this.deps.core.eKs(as.kd.ModuleTrap)
    }
    var ul = fs(7627),
      Il = fs(43261);
    const pl = "[bloxd-wasm-client]";
    const xl = String(fD);

    function ql(ss) {
      return null === ss || ss === xl ? void 0 : ss
    }

    function ml(ss) {
      var Qs, fs, Ts, ws, Ds, ls, Fs;
      switch (ss.what) {
        case as.td.FlyingText: {
          let Qs;
          try {
            Qs = JSON.parse(ss.contentJson)
          } catch (vs) {
            return void console.warn(`${pl} a replay's flying text isn't JSON`, vs)
          }
          Ks.k.oU("forceFlyingMiddleMessage", {
            content: Qs,
            qs: ss.qs,
            angle: ss.angle,
            Vs: ss.Vs
          });
          break
        }
        case as.td.PlayerKilled:
          (0, Il.c)({
            kind: "killed",
            body: {
              deadEId: null !== (Qs = ql(ss.dead)) && void 0 !== Qs ? Qs : "",
              killerEId: ql(ss.killer),
              withItem: null !== (fs = ss.withItem) && void 0 !== fs ? fs : "",
              killstreak: ss.killstreak
            }
          });
          break;
        case as.td.Killfeed:
          (0, Il.c)({
            kind: "custom",
            body: {
              killer: {
                eId: ql(ss.killerId),
                name: null !== (Ts = ss.killerName) && void 0 !== Ts ? Ts : void 0,
                colour: null !== (ws = ss.killerColour) && void 0 !== ws ? ws : void 0
              },
              victim: {
                eId: ql(ss.victimId),
                name: null !== (Ds = ss.victimName) && void 0 !== Ds ? Ds : void 0,
                colour: null !== (ls = ss.victimColour) && void 0 !== ls ? ls : void 0
              },
              withItem: null !== (Fs = ss.withItem) && void 0 !== Fs ? Fs : ""
            }
          })
      }
    }
    const il = "[bloxd-wasm-client]";

    function Vl(ss) {
      if (void 0 === ss || null === ss || "" === ss) return null;
      const Qs = Number(ss);
      return Number.isInteger(Qs) && Qs > fD && Qs <= 2147483647 ? Qs : null
    }

    function El(ss) {
      return {
        id: Vl(ss.eId),
        name: "string" === typeof ss.name ? ss.name : null,
        colour: "string" === typeof ss.colour ? ss.colour : null
      }
    }

    function zl(ss) {
      const Qs = (0, aD.k)(BT.oc.PlayerKilled, (Qs => {
          var fs, Ts;
          const ws = (0, HD.h)(Qs);
          if (!(0, HD.d)(ws)) return;
          const {
            deadEId: Ds,
            killerEId: Ks,
            withItem: ls,
            killstreak: Fs
          } = ws;
          ss.recordPlayerKilled(null !== (fs = Vl(Ds)) && void 0 !== fs ? fs : fD, null !== (Ts = Vl(Ks)) && void 0 !== Ts ? Ts : fD, "number" === typeof Fs ? Fs : 0, "string" === typeof ls ? ls : "")
        })),
        fs = (0, aD.k)(BT.oc.CustomKillfeed, (Qs => {
          const fs = (0, HD.h)(Qs);
          if (!(0, HD.d)(fs) || !(0, HD.d)(fs.killer) || !(0, HD.d)(fs.victim)) return;
          const {
            killer: Ts,
            victim: ws,
            withItem: Ds
          } = fs;
          ss.recordKillfeed(El(Ts), El(ws), "string" === typeof Ds ? Ds : null)
        }));
      return () => {
        Qs(), fs()
      }
    }

    function Yl(ss) {
      let Qs = null;
      const fs = () => {
        const {
          enableClipping: fs,
          clipDurationSeconds: ws
        } = Ts.d.get("clientEscMenuOptions"), Ds = `${fs}:${ws}`;
        Ds !== Qs && (Qs = Ds, ss.recorder.setPrefs(fs, ws))
      };
      return fs(), (0, Ks.m)("appManagerUpdated|clientEscMenuOptions", fs)
    }
    const gl = "replayModule",
      bl = "recorderModule",
      Wl = 64 << 20;

    function Xl(ss, Qs, fs) {
      return function() {
        return ss.isStopped ? fs : Qs(...arguments)
      }
    }
    const Rl = {
      open: () => Promise.reject(new Error(bw.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Pl() {
      return fs.e(78).then((() => fs(65162)))
    }

    function ol(ss) {
      (0, bw.e)({
        text: ss,
        type: "Error"
      })
    }
    class Sl {
      constructor(ss) {
        this.deps = ss, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Qs,
          api: Ts,
          core: ws
        } = ss, Ds = () => ss.memory().buffer, Ks = () => Qs.isStopped ? null : Qs.rings.cmd, ls = Xl(Qs, ((ss, Qs) => ws.aKs(ss, Qs)), 0), Fs = () => ws.GKs();
        let vs = null;
        this.replay = new Cl({
          core: {
            nKs: Xl(Qs, (ss => ws.nKs(ss)), -1),
            aKs: ls,
            GKs: Fs,
            eKs: Xl(Qs, (ss => {
              ws.eKs(ss)
            }), void 0)
          },
          coreBuffer: Ds,
          load: async () => (vs = await fs.e(79).then((() => fs(65169))), vs.loadReplayModule()),
          unload: () => {
            var ss;
            null === (ss = vs) || void 0 === ss || ss.unloadReplayModule()
          },
          markTrapped: ss => vs ? vs.markReplayTrapped(ss) : new Error(String(ss)),
          staleOr: (Qs, fs, Ts) => ss.staleOr(gl, Qs, fs, Ts),
          crash: Qs => {
            ss.reportFault(gl, Qs)
          }
        });
        let Us = null;
        this.recorder = new dK({
          core: {
            BKs: Xl(Qs, (ss => ws.BKs(ss)), 0),
            OKs: Xl(Qs, (ss => ws.OKs(ss)), 0),
            aKs: ls,
            GKs: Fs
          },
          coreCommand: (ss, Qs) => {
            var fs, Ts;
            return null !== (fs = null === (Ts = Ks()) || void 0 === Ts ? void 0 : Ts.writeCmd(ss, 0, Qs)) && void 0 !== fs && fs
          },
          coreBuffer: Ds,
          load: async () => (Us = await Pl(), Us.loadRecorderModule()),
          prefetch: () => {
            Pl().then((ss => ss.prefetchRecorderModule())).catch((ss => {
              console.warn(`${il} the recorder module didn't prefetch, so a save loads it:`, ss)
            }))
          },
          unload: () => {
            var ss;
            null === (ss = Us) || void 0 === ss || ss.unloadRecorderModule()
          },
          markTrapped: ss => Us ? Us.markRecorderTrapped(ss) : new Error(String(ss)),
          memoryBytes: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = Us) || void 0 === Qs ? void 0 : Qs.recorderMemoryBytes()) && void 0 !== ss ? ss : 0
          },
          staleOr: (Qs, fs) => ss.staleOr(bl, Qs, fs),
          crash: Qs => {
            ss.reportFault(bl, Qs)
          },
          allowed: () => !0 === ss.options.get("canRecordReplays"),
          failed: ss => {
            this.runtime.recorder.stopped(), ol(ss)
          },
          events: (ss, Qs) => {
            this.runtime.recorderEvents(ss, Qs)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: ol,
          unixNow: () => Date.now()
        });
        const Hs = new QD({
          core: {
            xKs: Xl(Qs, (ss => ws.xKs(ss)), 0),
            MKs: Xl(Qs, (() => {
              ws.MKs()
            }), void 0),
            PM: Xl(Qs, (() => ws.PM()), 0),
            NKs: Xl(Qs, (() => ws.NKs()), 0)
          },
          buffer: Ds,
          apiView: () => Ts.apiView,
          cmd: Ks,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new wl({
          api: Ts,
          cmd: Ks,
          loadHook: Tl,
          onError: ss => {
            console.warn(`${il} the recorded game's replay hooks:`, ss)
          }
        });
        const as = new UD({
          client: Hs,
          buffer: Ds,
          setHoldDraws: ss => {
            Qs.setHoldDraws(ss)
          },
          notify: bw.e,
          onRecorderState: () => {
            var ss;
            null === (ss = (0, Xw.f)()) || void 0 === ss || ss.recorderChanged()
          },
          onViewerChange: () => {
            var ss;
            null === (ss = (0, Xw.f)()) || void 0 === ss || ss.viewerChanged()
          },
          onReplayOption: Qs => {
            ! function(ss, Qs) {
              var fs, Ts;
              const ws = BT.vb[Qs.key];
              if (void 0 === ws) return;
              let Ds = null !== (fs = Qs.value) && void 0 !== fs ? fs : JSON.parse(JSON.stringify(null !== (Ts = ul.c[ws]) && void 0 !== Ts ? Ts : null));
              if (null !== Qs.value && Qs.key < BT.Ub.Environment && "string" === typeof Ds) try {
                Ds = JSON.parse(Ds)
              } catch (Ks) {
                return void console.warn(`${pl} a replay's ${ws} isn't JSON`, Ks)
              }
              ss.applyNewClientOptions({
                [ws]: Ds
              })
            }(ss.options, Qs)
          },
          onReplayUiEvent: ml,
          onReplayOpened: Qs => {
            this.entityHooks.opened((0, Ls.kc)(Qs)), ss.replayShaderPack(Qs)
          },
          meshPending: () => {
            var ss, fs;
            return null !== (ss = null === (fs = Qs.lastHeader) || void 0 === fs ? void 0 : fs.renderPending) && void 0 !== ss ? ss : 0
          },
          viewerOpen: Ww.c,
          download: ss => {
            (0, Yw.h)(ss)
          }
        });
        this.runtime = as, Ts.replay = as.sink, (0, Xw.s)(as);
        const Bs = new AD({
          live: () => {
            var ss;
            return !Qs.isStopped && !0 === (null === (ss = as.currentViewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          cmd: Ks,
          dragScale: CD
        });
        this.freecam = Bs, (0, Xw.q)(Bs), this.recordedOptions = function(ss, Qs) {
          const fs = BT.vb,
            Ts = fs.map(((fs, Ts) => Qs.subscribe(fs, (Qs => {
              ss.setOption(Ts, Qs)
            }))));
          return {
            sendAll() {
              ss.setAllOptions(fs.map((ss => Qs.get(ss))))
            },
            stop() {
              for (const ss of Ts) ss()
            }
          }
        }(as.recorder, ss.options), this.stops = [(0, jT.k)((ss => {
          Bs.flush();
          try {
            this.replay.beforeFrame(ss)
          } catch (Qs) {
            this.deps.reportFault("replayFrame", Qs)
          }
        })), (0, jT.y)(((ss, Qs) => {
          try {
            this.recorder.afterFrame(), Qs && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (fs) {
            this.deps.reportFault("recorderFrame", fs)
          }
          try {
            as.afterFrame(ss)
          } catch (fs) {
            this.deps.reportFault("replayRuntime", fs)
          }
        })), Yl(as), () => {
          this.recordedOptions.stop()
        }, zl(as.recorder), (0, BD.i)((ss => {
          let {
            action: Qs,
            down: fs
          } = ss;
          var Ts;
          fs && (null === (Ts = (0, Xw.f)()) || void 0 === Ts || Ts.keyDown(Qs))
        }))];
        const Os = () => {
          const ss = as.currentViewer;
          return !0 === (null === ss || void 0 === ss ? void 0 : ss.isOpen) ? ss : null
        };
        (0, gw.i)({
          open: (ss, Qs) => this.open(ss, Qs),
          replayKey: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = Os()) || void 0 === Qs ? void 0 : Qs.id) && void 0 !== ss ? ss : null
          },
          maxBytes: Wl,
          saveRefusal: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = Os()) || void 0 === Qs ? void 0 : Qs.saveRefusal) && void 0 !== ss ? ss : null
          },
          encode: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = Os()) || void 0 === Qs ? void 0 : Qs.save()) && void 0 !== ss ? ss : Promise.resolve(null)
          },
          fileHandle: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = as.currentViewer) || void 0 === Qs ? void 0 : Qs.fileHandle) && void 0 !== ss ? ss : null
          },
          markSaved: (ss, Qs) => {
            var fs;
            null === (fs = as.currentViewer) || void 0 === fs || fs.markSaved(ss, Qs)
          }
        })
      }
      netEvent(ss) {
        if ("connection" === ss.type)
          if (ss.phase === as.y.Activated) {
            this.activeConn = ss.conn;
            const Qs = this.deps.sessionInfo(ss.conn);
            null !== Qs && (this.runtime.activated({
              lobbyType: (0, ds.B)(Qs.lobbyName),
              gameNameWithVariation: Qs.gameNameWithVariation,
              lobbyName: Qs.lobbyName
            }), this.recordedOptions.sendAll())
          } else ss.phase !== as.y.Left && ss.phase !== as.y.Closed || ss.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ss of this.stops) ss();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Xw.k)() === this.runtime && (0, Xw.s)(null), (0, Xw.j)() === this.freecam && (0, Xw.q)(null), (0, gw.i)(Rl), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ss, Qs) {
        const {
          running: fs
        } = this.deps;
        if (fs.isStopped) throw new Error(bw.b.coreStopped.text);
        if (ss.byteLength > Wl) throw new Error(bw.b.cantOpen.text);
        let Ts;
        try {
          Ts = await async function(ss) {
            const Qs = await ss.loadViewer();
            return Qs.inPlayback || (0, jT.G)().leaveGame(null), Qs
          }(this.runtime)
        } catch (ws) {
          throw console.warn(`${il} the replay viewer didn't load`, ws), new Error(bw.b.viewerLoadFailed.text)
        }
        if (fs.isStopped) throw new Error(bw.b.coreStopped.text);
        await Ts.open(ss, Qs)
      }
    }
    var sF = fs(37984),
      QF = fs(38085),
      fF = fs(43189),
      TF = fs(43228),
      wF = fs(2457);
    const DF = [1e3, 3e3, 9e3];
    class KF {
      constructor(ss) {
        this.host = ss, this.sets = new Map, this.table = [], this.generation = 0, this.nO = !1
      }
      onEvent(ss) {
        const Qs = function(ss) {
          if (ss.byteLength !== as.Dd) return null;
          const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          return {
            want: Qs.getUint16(0, !0),
            release: Qs.getUint16(2, !0)
          }
        }(ss);
        Qs && !this.nO && (Qs.release !== as.Fd && this.release(Qs.release), Qs.want !== as.Fd && this.want(Qs.want))
      }
      reset(ss) {
        if (!this.nO) {
          for (const [ss, Qs] of this.sets) "ready" === Qs.state && this.releaseAll(Qs.distinct), this.sets.delete(ss);
          this.table = ss, this.generation++
        }
      }
      dispose() {
        if (this.nO) return;
        this.nO = !0, this.generation++, this.table = [];
        const ss = [...this.sets.values()];
        this.sets.clear();
        let Qs = null;
        for (const Ts of ss)
          for (const ss of "ready" === Ts.state ? Ts.distinct : []) try {
            this.host.NDs(ss)
          } catch (fs) {
            Qs ??= {
              error: fs
            }
          }
        if (Qs) throw Qs.error
      }
      isReady(ss) {
        var Qs;
        return "ready" === (null === (Qs = this.sets.get(ss)) || void 0 === Qs ? void 0 : Qs.state)
      }
      want(ss) {
        const Qs = this.sets.get(ss);
        if ("loading" === (null === Qs || void 0 === Qs ? void 0 : Qs.state)) return Qs.wanted = !0, void this.capAnswer(ss, Qs);
        if ("ready" === (null === Qs || void 0 === Qs ? void 0 : Qs.state)) return void this.host.sendReady(FF(ss, Qs.images, Qs.size));
        const fs = this.table[ss];
        if (!fs || 1 !== fs.urls.length && fs.urls.length !== BT.kc.CubeFaces) return this.host.sendReady(vF(ss)), void this.host.onLoadFailed(ss, "", new Error(`no image set ${ss}`));
        const Ts = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ss, Ts), this.load(ss, fs, Ts, this.generation, 0), this.capAnswer(ss, Ts)
      }
      capAnswer(ss, Qs) {
        this.host.wait(4e3, (() => {
          this.sets.get(ss) === Qs && Qs.wanted && this.host.sendReady(vF(ss))
        }))
      }
      load(ss, Qs, fs, Ts, ws) {
        const Ds = [...new Set(Qs.urls)];
        Promise.allSettled(Ds.map((ss => this.host.loadImage(ss, Qs.orientation)))).then((Ks => {
          const ls = Ks.flatMap((ss => "fulfilled" === ss.status ? [ss.value] : [])),
            Fs = Ts === this.generation && this.sets.get(ss) === fs,
            vs = Ks.findIndex((ss => "rejected" === ss.status));
          if (!Fs || !fs.wanted) return this.nO ? void this.releaseAfterDispose(ls.map(lF)) : (this.releaseAll(ls.map(lF)), void(Fs && this.sets.delete(ss)));
          vs < 0 ? this.loaded(ss, Qs, Ds, ls) : (this.releaseAll(ls.map(lF)), this.host.sendReady(vF(ss)), ws < DF.length ? this.host.wait(DF[ws], (() => {
            Ts === this.generation && this.sets.get(ss) === fs && (fs.wanted ? this.load(ss, Qs, fs, Ts, ws + 1) : this.sets.delete(ss))
          })) : (this.sets.delete(ss), this.host.onLoadFailed(ss, Ds[vs], Ks[vs].reason)))
        }))
      }
      loaded(ss, Qs, fs, Ts) {
        const [ws] = Ts, Ds = [ws.width, ws.height], Ks = Ts.every((ss => ss.width === Ds[0] && ss.height === Ds[1])), ls = Qs.urls.length === BT.kc.CubeFaces;
        if (!Ks || Ds[0] <= 0 || Ds[1] <= 0 || Ds[0] > 65535 || Ds[1] > 65535 || ls && Ds[0] !== Ds[1]) {
          this.releaseAll(Ts.map(lF)), this.sets.delete(ss), this.host.sendReady(vF(ss));
          const fs = Ts.map((ss => `${ss.width}x${ss.height}`));
          return void this.host.onLoadFailed(ss, Qs.urls[0], new Error(`set ${ss}'s images can't make its texture: ${fs.join(", ")}`))
        }
        const Fs = Qs.urls.map((ss => Ts[fs.indexOf(ss)].id)),
          vs = Ts.map(lF);
        this.sets.set(ss, {
          state: "ready",
          images: Fs,
          distinct: vs,
          size: Ds
        }), this.host.sendReady(FF(ss, Fs, Ds))
      }
      release(ss) {
        const Qs = this.sets.get(ss);
        "loading" === (null === Qs || void 0 === Qs ? void 0 : Qs.state) ? Qs.wanted = !1: "ready" === (null === Qs || void 0 === Qs ? void 0 : Qs.state) && (this.releaseAll(Qs.distinct), this.sets.delete(ss))
      }
      releaseAll(ss) {
        for (const Qs of ss) this.host.NDs(Qs)
      }
      releaseAfterDispose(ss) {
        for (const Qs of ss) try {
          this.host.NDs(Qs)
        } catch {}
      }
    }

    function lF(ss) {
      return ss.id
    }

    function FF(ss, Qs, fs) {
      const Ts = new Uint8Array(BT.kc.SkyImagesReadyBytes),
        ws = new DataView(Ts.buffer);
      return ws.setUint16(0, ss, !0), ws.setUint16(2, Qs.length, !0), ws.setUint16(4, fs[0], !0), ws.setUint16(6, fs[1], !0), Qs.slice(0, BT.kc.CubeFaces).forEach(((ss, Qs) => {
        ws.setUint32(8 + 4 * Qs, ss, !0)
      })), Ts
    }

    function vF(ss) {
      const Qs = new Uint8Array(BT.kc.SkyImagesReadyBytes),
        fs = new DataView(Qs.buffer);
      return fs.setUint16(0, ss, !0), fs.setUint16(2, BT.kc.Failed, !0), Qs
    }
    let UF = Promise.resolve();
    async function HF(ss, Qs) {
      let fs;
      try {
        fs = await (0, wF.J)(ss)
      } catch (Ds) {
        throw new fF.e("fetch", ss, {
          cause: Ds
        })
      }
      const Ts = UF.then((() => async function(ss, Qs) {
        const fs = new Blob([ss.slice()]);
        let Ts = await createImageBitmap(fs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Qs
        });
        const ws = 1024 / Math.max(Ts.width, Ts.height);
        if (ws < 1) {
          const ss = Ts;
          try {
            Ts = await createImageBitmap(ss, {
              resizeWidth: Math.max(1, Math.round(ss.width * ws)),
              resizeHeight: Math.max(1, Math.round(ss.height * ws)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ss.close()
          }
        }
        return Ts
      }(fs, Qs)));
      let ws;
      UF = Ts.catch((() => {}));
      try {
        ws = await Ts
      } catch (Ds) {
        throw new fF.e("decode", ss, {
          cause: Ds
        })
      }
      return {
        id: (0, fF.r)(ws),
        width: ws.width,
        height: ws.height
      }
    }
    var aF = fs(2385),
      BF = fs(35516),
      OF = fs(41290);
    const AF = aF.f.length,
      MF = new Set([...aF.f, "earth"]);

    function yF(ss) {
      const Qs = [],
        fs = [],
        Ts = (ss, Ts) => {
          if ("custom" === Ts.type) {
            fs.push({
              id: ss,
              kind: BT.kc.KindCustom,
              set: Qs.length,
              earth: null
            });
            const ws = [Ts.px, Ts.py, Ts.pz, Ts.nx, Ts.ny, Ts.nz];
            Qs.push({
              urls: (0, OF.d)(ws),
              orientation: "none"
            })
          } else fs.push({
            id: ss,
            kind: BT.kc.KindEarth,
            set: 0,
            earth: Ts
          })
        };
      aF.f.forEach(((Qs, fs) => {
        var ws;
        Ts(fs, null !== (ws = eF(ss[Qs])) && void 0 !== ws ? ws : BF.k[Qs])
      }));
      const ws = eF(ss.earth);
      "earth" === (null === ws || void 0 === ws ? void 0 : ws.type) && Ts(AF, ws);
      const Ds = new TextEncoder,
        Ks = [],
        ls = [];
      for (const [Bs, Os] of Object.entries(ss)) {
        const ss = MF.has(Bs) ? null : eF(Os);
        if (null === ss) continue;
        const Qs = Ds.encode(Bs);
        Qs.length > 255 ? ls.push(`Ignoring texture pack skybox ${Bs}, whose name is over 255 bytes`) : Ks.length === BT.kc.MaxAdded ? ls.push(`Ignoring texture pack skybox ${Bs}, past the ${BT.kc.MaxAdded} skies a pack can add`) : (Ks.push(Qs), Ts(BT.kc.AddedId, ss))
      }
      const Fs = Qs.length;
      Qs.push({
        urls: BF.d.map((ss => BF.f + ss)),
        orientation: "none"
      }), Qs.push({
        urls: [BF.j],
        orientation: "flipY"
      }), Qs.push({
        urls: [BF.c],
        orientation: "flipY"
      });
      const vs = BT.kc.SkyTableHeaderBytes + fs.length * BT.kc.SkyTableEntryBytes,
        Us = new Uint8Array(vs + Ks.reduce(((ss, Qs) => ss + 1 + Qs.length), 0)),
        Hs = new DataView(Us.buffer);
      Hs.setUint16(0, Fs, !0), Hs.setUint16(2, Fs + 1, !0), Hs.setUint16(4, Fs + 2, !0), Hs.setUint16(6, fs.length, !0), fs.forEach(((ss, Qs) => {
        const fs = BT.kc.SkyTableHeaderBytes + Qs * BT.kc.SkyTableEntryBytes;
        Hs.setUint16(fs, ss.id, !0), Hs.setUint8(fs + 2, ss.kind);
        const Ts = fs + 4;
        ss.earth ? function(ss, Qs, fs) {
          const Ts = ss;
          let ws = 0,
            Ds = 0;
          for (const [Ks, ls] of nF) {
            const ss = Ts[Ks];
            "number" === typeof ss && Number.isFinite(ss) && (Qs.setFloat32(fs + 4 * ls, ss, !0), ws |= 1 << ls)
          }
          for (const [Ks, ls, Fs] of NF) {
            const ss = Ts[Ks];
            Array.isArray(ss) && 3 === ss.length && ss.every((ss => "number" === typeof ss && Number.isFinite(ss))) && (ss.forEach(((ss, Ts) => {
              Qs.setFloat32(fs + Fs + 4 * Ts, ss, !0)
            })), ws |= ls)
          }
          cF.forEach(((ss, Ds) => {
            let [Ks, ls] = ss;
            const Fs = Ts[Ks];
            "number" === typeof Fs && Number.isFinite(Fs) && (Qs.setFloat32(fs + BT.A.CameraOffsetAt + 4 * Ds, Fs, !0), ws |= ls)
          }));
          for (const [Ks, ls] of GF) {
            const ss = Ts[Ks];
            null !== ss && void 0 !== ss && (ws |= ls, ss && (Ds |= ls >>> 14))
          }
          Qs.setUint32(fs + BT.A.PresentAt, ws, !0), Qs.setUint8(fs + BT.A.FlagsAt, Ds)
        }(ss.earth, Hs, Ts) : Hs.setUint16(Ts, ss.set, !0)
      }));
      let as = vs;
      for (const Bs of Ks) Us[as] = Bs.length, Us.set(Bs, as + 1), as += 1 + Bs.length;
      return {
        payload: Us,
        sets: Qs,
        leftOut: ls
      }
    }

    function eF(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Qs = ss;
      if ("earth" === Qs.type) return ss;
      return "custom" === Qs.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ss => {
        const fs = Qs[ss];
        return "string" === typeof fs && fs.length > 0
      })) ? ss : null
    }
    const nF = [
        ["inclination", BT.A.Inclination],
        ["turbidity", BT.A.Turbidity],
        ["luminance", BT.A.Luminance],
        ["rayleigh", BT.A.Rayleigh],
        ["mieCoefficient", BT.A.MieCoefficient],
        ["mieDirectionalG", BT.A.MieDirectionalG],
        ["distance", BT.A.Distance],
        ["azimuth", BT.A.Azimuth]
      ],
      NF = [
        ["sunPosition", BT.A.SunPosition, BT.A.SunPositionAt],
        ["up", BT.A.Up, BT.A.UpAt],
        ["vertexTint", BT.A.VertexTint, BT.A.VertexTintAt]
      ],
      cF = [
        ["xCameraOffset", BT.A.CameraOffsetX],
        ["yCameraOffset", BT.A.CameraOffsetY],
        ["zCameraOffset", BT.A.CameraOffsetZ]
      ],
      GF = [
        ["useSunPosition", BT.A.UseSunPosition],
        ["dithering", BT.A.Dithering],
        ["infiniteDistance", BT.A.InfiniteDistance]
      ];

    function jF(ss, Qs, fs) {
      const Ts = new kF({
        writeCmd: ss,
        warn: Qs,
        followPack: CF(fs, Qs)
      });
      return Ts.start(), Ts
    }

    function CF(ss, Qs) {
      return fs => {
        let Ts = () => {};
        const ws = ss((ss => {
          Ts(), Ts = () => {}, null !== ss ? Ts = ss.subscribe((ss => {
            fs(function(ss, Qs, fs) {
              if ("object" !== typeof ss || null === ss) return null;
              const Ts = ss.skyBoxes;
              if ("object" !== typeof Ts || null === Ts) return null;
              if ("player" === Qs) return Ts;
              return Object.fromEntries(Object.entries(Ts).filter((ss => {
                let [Qs, Ts] = ss;
                return !! function(ss) {
                  if ("object" !== typeof ss || null === ss) return !1;
                  return "earth" === ss.type || Object.entries(ss).every((ss => {
                    let [Qs, fs] = ss;
                    return "type" === Qs || ("" === (Ts = fs) || null !== function(ss) {
                      var Qs, fs, Ts;
                      return "string" !== typeof ss ? null : null !== (Qs = null === (fs = hF.exec(ss)) || void 0 === fs || null === (Ts = fs.groups) || void 0 === Ts ? void 0 : Ts.base64) && void 0 !== Qs ? Qs : null
                    }(Ts));
                    var Ts
                  }))
                }(Ts) || (fs(`Ignoring texture pack skybox ${Qs}, whose faces are not all data URLs`, null), !1)
              })))
            }(ss.pack, null === ss.gameSource ? "player" : "customGame", Qs))
          })) : fs(null)
        }));
        return () => {
          ws(), Ts()
        }
      }
    }
    class kF {
      constructor(ss) {
        var Qs, fs, Ts;
        this.host = ss, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.nO = !1, this.wait = null !== (Qs = ss.wait) && void 0 !== Qs ? Qs : (ss, Qs) => {
          setTimeout(Qs, ss)
        }, this.loader = new KF({
          loadImage: null !== (fs = ss.loadImage) && void 0 !== fs ? fs : HF,
          NDs: null !== (Ts = ss.NDs) && void 0 !== Ts ? Ts : fF.u,
          sendReady: ss => {
            this.queue.push({
              kind: BT.kc.SkyImagesReady,
              payload: ss
            })
          },
          onLoadFailed: (Qs, fs, Ts) => {
            ss.warn(`sky image set ${Qs} (${fs}) didn't load: the last sky stays`, Ts)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(TF.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ss => {
          this.write(null !== ss && void 0 !== ss ? ss : {})
        }))
      }
      onEvent(ss) {
        this.loader.onEvent(ss)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ss = 0;
        for (; ss < this.queue.length && this.host.writeCmd(this.queue[ss].kind, 0, this.queue[ss].payload);) ss++;
        ss > 0 && this.queue.splice(0, ss)
      }
      dispose() {
        this.nO = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ss) {
        if (this.nO) return;
        const Qs = yF(ss);
        if (!(this.written && (fs = this.written, Ts = Qs, fs.payload.length === Ts.payload.length && fs.payload.every(((ss, Qs) => ss === Ts.payload[Qs])) && fs.sets.length === Ts.sets.length && fs.sets.every(((ss, Qs) => {
            const fs = Ts.sets[Qs];
            return ss.orientation === fs.orientation && ss.urls.length === fs.urls.length && ss.urls.every(((ss, Qs) => ss === fs.urls[Qs]))
          }))))) {
          var fs, Ts;
          for (const ss of Qs.leftOut) this.host.warn(ss, null);
          this.written = Qs, this.loader.reset(Qs.sets), this.queue = this.queue.filter((ss => ss.kind !== BT.kc.SkyImagesReady)), this.queue.push({
            kind: BT.kc.SkyTable,
            payload: Qs.payload
          })
        }
      }
    }
    const hF = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var ZF = fs(3028),
      LF = fs(3025),
      dF = fs(283),
      tF = fs(176),
      JF = fs(4052),
      rF = fs(4062),
      uF = fs(252),
      IF = fs(257),
      pF = fs(4160),
      xF = fs(4193),
      qF = fs(4197),
      mF = fs(109),
      iF = fs(4284),
      VF = fs(4278),
      EF = fs(329),
      zF = fs(38334),
      YF = fs(1467);
    class gF {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, aD.k)(mT.M, (ss => {
          this.onReply((0, HD.e)(mT.M, ss), performance.now())
        }))
      }
      onFrame(ss, Qs) {
        null === this.id ? this.id = ss : ss !== this.id && (this.id = ss, this.sentMs = document.hidden ? null : Qs)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ss, Qs) {
        ss === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Qs - this.sentMs), (0, YF.i)(this.roundTripMs, Qs), this.sentMs = null)
      }
      take() {
        const ss = this.roundTripMs;
        return this.roundTripMs = null, ss
      }
      stop() {
        this.stopReplies()
      }
    }
    class bF {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ss, Qs, fs, Ts) {
        const ws = ss - this.sampled >>> 0,
          Ds = Qs - this.timed >>> 0,
          Ks = fs - this.frameUs >>> 0,
          ls = this.primed;
        return this.sampled = ss, this.timed = Qs, this.frameUs = fs, this.primed = !0, !(!ls || ws > 64 || Ds > 64) && (Ts && Ks <= 1e6 * Ds && (this.windowTimed += Ds, this.windowUs += Ks), Ts && ws > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ss = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ss,
          submitToDoneMs: null
        }
      }
    }
    const WF = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class XF {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ss, Qs) {
        const fs = Math.min(4096, this.count + Qs);
        this.samples.fill(ss, this.count, fs), this.count = fs
      }
      clear() {
        this.count = 0
      }
      take() {
        const ss = this.count;
        if (this.count = 0, ss < 30) return WF;
        const Qs = this.samples.subarray(0, ss).sort(),
          fs = fs => Qs[Math.min(ss - 1, Math.floor(fs * ss))];
        return {
          lagP50Ms: fs(.5),
          lagP90Ms: fs(.9)
        }
      }
    }
    class RF {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new XF
      }
      onFrame(ss, Qs) {
        const fs = ss.headerWord(BT.N.Pacing),
          Ts = ss.headerWord(BT.N.PacingLagUs),
          ws = (fs >>> BT.hb.LagsShift) - (this.word >>> BT.hb.LagsShift) & BT.hb.CountMask,
          Ds = ws > 0 ? (Ts - this.lagUs >>> 0) / ws / 1e3 : 0,
          Ks = this.primed && ws <= 64 && Ds <= 6e4;
        this.word = fs, this.lagUs = Ts, this.primed = !0, Ks && Qs && ws > 0 && 0 !== (fs & BT.hb.Defaulted) && this.lags.add(Ds, ws)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(ss) {
        return ss ? this.lags.take() : (this.lags.clear(), WF)
      }
    }
    var PF = fs(4147),
      oF = fs(35644),
      SF = fs(4169),
      sv = fs(43131),
      Qv = fs(35641),
      fv = fs(4069),
      Tv = fs(4178);
    const wv = {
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
      few_wasm_memories: !1,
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

    function Dv(ss) {
      return new Kv(ss)
    }
    class Kv {
      constructor(ss) {
        this.shell = ss, this.tracker = new rF.e, this.gpu = new bF, this.pacing = new RF, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new gF, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new PF.d(this.tracker, ((ss, Qs, fs, Ts) => {
          this.shell.mainStalled(ss, Qs, fs, Ts)
        }), (ss => this.shell.JI(ss))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, oF.b)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, fv.b)("wasm", (() => {
          const {
            n: Qs,
            sampleCount: fs
          } = (0, sv.f)();
          return `${ss.backend}, quality steps aim at up to ${Tv.e.target.maxFps} fps, pixel n ${Qs}, msaa ${fs}`
        }), (Qs => {
          Qs.setLoadCounts(ss.readLoadCounts), this.frameDebug = Qs
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ss) {
        var Qs;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ss), null === (Qs = this.frameDebug) || void 0 === Qs || Qs.animationFrame()
      }
      sendsWent(ss, Qs, fs) {
        this.ping.onFrame(ss.headerWord(BT.N.PingSent), Qs), this.sendsStartMs = Qs, this.sendsEndMs = fs
      }
      frameRan(ss, Qs, fs, Ts) {
        var ws;
        this.ping.onFrame(ss.headerWord(BT.N.PingSent), fs);
        const Ds = this.tracker;
        this.pacing.onFrame(ss, Ds.isSampling());
        const Ks = ss.headerWord(BT.N.TickUs) / 1e3 + (0, jT.J)();
        var ls;
        (Ds.iN(Ks), null === (ws = this.frameDebug) || void 0 === ws || ws.wasmFrame(ss, Qs, fs, Ts, Ds.isSampling(), Ks), null !== this.game) && (null === (ls = this.frameDebug) || void 0 === ls || ls.inGame());
        const Fs = this.sendsStartMs >= Qs ? this.sendsEndMs - this.sendsStartMs : 0,
          vs = Math.max(0, fs - Qs - Ks - Fs);
        if ("drawn" !== Ts) return void("paced" === Ts ? (this.pacedCpuMs += vs, this.mainStall.paced()) : "skipped" === Ts && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Qs), Ds.onFrameStart(Qs);
        this.gpu.onFrame(ss.headerWord(BT.N.GpuSampled), ss.headerWord(BT.N.GpuTimed), ss.headerWord(BT.N.GpuFrameUs), Ds.isSampling()) && Ds.onGpuSampleStarted(), Ds.onFrameCpu(vs + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Qs)
      }
      framePaced() {
        var ss;
        this.mainStall.paced(), null === (ss = this.frameDebug) || void 0 === ss || ss.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ss of this.timers) clearInterval(ss);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ss = this.shell.joinedGame();
        if (ss !== this.game) {
          var Qs;
          if (this.game = ss, null !== ss) null === (Qs = this.frameDebug) || void 0 === Qs || Qs.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== ss
      }
      countFpsFrame(ss) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ss
        }
        this.fpsFrames++;
        const Qs = ss - this.fpsSpanStartMs;
        if (!(Qs < qF.c)) {
          if (!document.hidden) {
            const fs = 1e3 * this.fpsFrames / Qs;
            this.firstSpanFps ??= fs, this.initialFps = this.firstSpanFps, this.fpsOverTime = fs, (0, YF.f)(fs, ss)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ss
        }
      }
      flush() {
        const ss = this.followGame(),
          {
            cpuFrameMs: Qs,
            refreshHz: fs,
            cpuBottleneck: ws,
            frameIntervalCv: Ds,
            ...Ks
          } = this.tracker.snapshotAndReset(),
          ls = this.shell.inGame(),
          Fs = ls && this.inGameAtLastFlush,
          vs = Fs ? Ks : (0, JF.g)(Ks),
          Us = this.pacing.snapshotAndReset(Fs);
        if (this.inGameAtLastFlush = ls, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ss || !this.shell.canSend()) return;
        const Hs = performance.now(),
          Bs = (0, xF.y)((0, xF.u)(Hs), this.unsentPage),
          As = function(ss, Qs, fs, ws, Ds, Ks, ls, Fs) {
            var vs, Us, Hs, as, Bs;
            const Os = {},
              {
                canvas: As
              } = ss,
              Ms = (0, pF.g)({
                refreshHz: Qs.refreshHz,
                msaa: ss.msaa(),
                autoMsaaOff: (0, Qv.c)()
              });
            for (const ys of (0, LF.f)()) {
              const es = ys.name;
              let ns;
              if ((0, dF.$)(es)) ns = (0, xF.b)(es);
              else if ((0, xF.i)(es)) ns = Fs[es];
              else if ((0, pF.j)(es)) ns = Ms[es];
              else switch (es) {
                case "fps":
                  ns = ws;
                  break;
                case "VF":
                  ns = Ds;
                  break;
                case "bF":
                  ns = (0, SF.B)((0, sv.f)().n);
                  break;
                case "WF":
                  ns = Math.max(As.width, As.height);
                  break;
                case "XF":
                  ns = Math.min(As.width, As.height);
                  break;
                case "RF":
                  ns = navigator.hardwareConcurrency || null;
                  break;
                case "PF":
                  ns = (0, nD.getWebGpuSupported)();
                  break;
                case "oF":
                  ns = null === ss.fallbackReason ? null : wv[ss.fallbackReason];
                  break;
                case "SF":
                  ns = Qs.cpuFrameMs;
                  break;
                case "sv":
                  ns = Qs.refreshHz;
                  break;
                case "Qv":
                  ns = Qs.cpuBottleneck;
                  break;
                case "fv":
                  ns = Qs.frameIntervalCv;
                  break;
                case "Tv":
                  ns = Qs.frameMs;
                  break;
                case "wv":
                  ns = Qs.tickMs;
                  break;
                case "Uv":
                  ns = Qs.mainBusyShare;
                  break;
                case "Hv":
                  ns = Qs.mainProbeDelayMs;
                  break;
                case "Dv":
                  ns = Qs.longAnimationFramesPerMin;
                  break;
                case "Kv":
                  ns = Qs.longAnimationFrameTimeShare;
                  break;
                case "lv":
                  ns = Qs.longAnimationFrameScriptShare;
                  break;
                case "Fv":
                  ns = Qs.framesOver50msPerMin;
                  break;
                case "vv":
                  ns = Qs.framesOver100msPerMin;
                  break;
                case "av":
                  ns = Qs.gpuPassMs;
                  break;
                case "Bv":
                  ns = Qs.gpuSubmitToDoneMs;
                  break;
                case "Ov":
                  ns = fs.lagP50Ms;
                  break;
                case "Av":
                  ns = fs.lagP90Ms;
                  break;
                case "Zv":
                  ns = (0, ZF.i)(Ks);
                  break;
                case "gF":
                  ns = ls;
                  break;
                case "Mv":
                case "yv":
                case "ev":
                case "nv":
                case "Nv":
                case "cv":
                case "Gv":
                case "jv":
                case "Cv":
                case "kv":
                case "hv":
                case "Lv":
                case "dv":
                case "tv":
                case "Jv":
                  ns = null;
                  break;
                case "bv":
                  ns = (0, nD.getPlatformType)();
                  break;
                case "Wv":
                  ns = (0, nD.getGpuVendor)();
                  break;
                case "Xv":
                  ns = zF.c[ss.backend];
                  break;
                case "Rv":
                  ns = (0, mF.d)();
                  break;
                case "Pv":
                  ns = (0, nD.getOperatingSystem)();
                  break;
                case "ov":
                  ns = (0, nD.getTrafficSource)();
                  break;
                case "Sv":
                  ns = null !== (vs = Ts.d.get("gameEntrySource")) && void 0 !== vs ? vs : tF.c;
                  break;
                case "sU":
                  ns = null !== (Us = Qs.frameLimiter) && void 0 !== Us ? Us : tF.c;
                  break;
                case "QU":
                  ns = (0, uF.k)();
                  break;
                case "fU":
                  ns = null !== (Hs = (0, IF.b)()) && void 0 !== Hs ? Hs : tF.c;
                  break;
                case "TU":
                  ns = (0, uF.d)(As.width, As.height);
                  break;
                case "wU":
                  ns = (0, LF.i)(-(new Date).getTimezoneOffset());
                  break;
                case "UU":
                  ns = null !== (as = ss.fallbackReason) && void 0 !== as ? as : tF.c;
                  break;
                case "BU":
                  ns = "ready";
                  break;
                case "OU":
                  ns = (0, nD.getSoftwareRenderer)();
                  break;
                case "KU":
                  ns = (0, iF.e)();
                  break;
                case "lU":
                  ns = (0, VF.h)().replayState;
                  break;
                case "FU":
                  ns = (0, VF.h)().replaySelection;
                  break;
                case "vU":
                  ns = null !== ss.shaderPackReach() ? "true" : "false";
                  break;
                case "AU":
                  ns = null !== (Bs = ss.shaderPackReach()) && void 0 !== Bs && Bs.sceneDepth ? "true" : "false";
                  break;
                case "MU": {
                  const Qs = ss.shaderPackReach();
                  ns = null !== Qs && void 0 !== Qs && Qs.sunShadow ? "all" : null !== Qs && void 0 !== Qs && Qs.airShadow ? "air" : "none";
                  break
                }
                case "yU":
                  ns = EF.J;
                  break;
                case "CU":
                  ns = (0, xF.m)();
                  break;
                case "DU": {
                  const Qs = ss.rA();
                  ns = null === Qs ? tF.c : String(Qs);
                  break
                }
                case "HU":
                case "aU":
                  ns = tF.c;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${es}`)
              }
              if (void 0 === ns) throw new Error(`Metric ${es} has no value`);
              Os[es] = ns
            }
            return Os
          }(this.shell, {
            cpuFrameMs: Qs,
            refreshHz: fs,
            cpuBottleneck: ws,
            frameIntervalCv: Ds,
            ...vs
          }, Us, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Bs);
        if (Ms = this.shell.writeCmd, ys = as.zd, es = function(ss) {
            const Qs = (0, Vs.c)((0, Hf.g)(ss)),
              fs = new Uint8Array(Os.Pd.BYTES + Qs.length);
            return new DataView(fs.buffer).setUint16(0, Hf.c.AnalyticsUpdate, !0), fs.set(Qs, Os.Pd.BYTES), fs
          }(As), (0, vf.b)(), !Ms(Os.n.Send, ys, es)) return this.unsentPage = Bs, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ms, ys, es;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, ZF.e), (0, xF.r)(As, "wasm", Hs)
      }
    }
    var lv = fs(41764);

    function Fv(ss, Qs, fs) {
      const Ts = new Map;
      return (0, lv.c)(((ss, fs, Ts) => Qs.hl(ss, fs, Ts)), ((Qs, fs, ws) => {
        const Ds = `${Qs},${fs},${ws}`;
        return Ts.has(Ds) || Ts.set(Ds, (0, SQ.e)(ss, Qs, fs, ws)), Ts.get(Ds)
      }), fs)
    }
    var vv = fs(41771),
      Uv = fs(43123);

    function Hv(ss) {
      const Qs = null !== ss && 0 !== (Os.s.playerFlags(ss.api.apiView, 0) & Os.yd.CursorAim);
      Qs !== (0, Uv.k)() && (0, Uv.F)(Qs, null !== ss)
    }

    function av(ss) {
      return (0, qT.e)(mT.G, ss)
    }
    var Bv = fs(43265);
    const Ov = new Ds.d((ss => fs(52443)(`./${ss}/${ss}Client`)));
    let Av = null,
      Mv = null;
    async function yv(ss) {
      Av ??= fs.e(33).then((() => fs(41217))).then((ss => {
        Mv = ss.createDefaultClientPlugins
      }), (ss => {
        throw Av = null, ss
      })), await Promise.all([Ov.load(ss), Av])
    }

    function ev(ss) {
      ss.load(new RQ(Aw, new ew))
    }
    let nv = !1;
    const Nv = new WeakMap;

    function cv(ss) {
      try {
        ss()
      } catch (Qs) {
        console.error("[bloxd-wasm-client] a session-end step failed", Qs)
      }
    }

    function Gv(ss, Qs) {
      ! function() {
        var ss, Qs;
        Hw.Howler.volume();
        const fs = Hw.Howler;
        null === (ss = fs._autoResume) || void 0 === ss || ss.call(fs), null === (Qs = fs._autoSuspend) || void 0 === Qs || Qs.call(fs)
      }();
      const fs = new Ns(Qs.core, Qs.memory, Qs.audio);
      let Ds;
      try {
        Ds = new Vw(fs, Qs.options)
      } catch (as) {
        return ss.crash(zw.A, as), null
      }(0, Fs.h)(Ew(fs, Ds));
      const Us = new Sl({
        running: ss,
        api: fs,
        core: Qs.core,
        memory: Qs.memory,
        staleOr: Qs.staleOr,
        reportFault: Qs.reportReplayFault,
        options: Qs.options,
        sessionInfo: Qs.sessionInfo,
        replayShaderPack: Qs.replayShaderPack
      });
      (0, jT.C)();
      const Hs = new Dw({
        api: fs,
        tables: Ds,
        sessionInfo: Qs.sessionInfo,
        gameFactory: ss => Ov.loadedFactory(ss),
        defaultPlugins: (ss, Qs, fs, Ts) => {
          if (null === Mv) throw new Error("The default plugins started before they loaded");
          return Mv(ss, Qs, fs, Ts)
        },
        serverOptions: Qs.options,
        onNetEvent: ss => {
          Us.netEvent(ss), Qs.onNetEvent(ss)
        },
        playSound: (ss, fs, Ts, ws, Ds, Ks, ls) => Qs.audio.playGame(ss, fs, Ts, ws, Ds, Ks, ls),
        preloadSounds: ss => {
          Qs.audio.preload(VQ(ss))
        },
        onSessionEnd: () => {
          cv(ws.k), cv(hw), cv((() => {
            Ts.d.set({
              openInGameMenuName: null
            })
          })), cv((() => {
            Qs.audio.endSession()
          }))
        },
        beforeWrite: Qs.beforeWrite,
        beforeOp: Qs.beforeOp,
        cameraScreen: kw,
        showCameraFacing: Zw,
        reportCameraFault: Qs.reportCameraFault,
        onEventOverflow: Qs.onEventOverflow,
        screenBandY: ls.j,
        replayEntities: Us.entityHooks,
        hasPackModel: Qs.hasPackModel
      });
      return Hs.attach(ss), Nv.set(Hs, Us), vw(Hs.items, Qs.audio), Qs.audio.preload(VQ(rQ.e)),
        function(ss) {
          ss.setClientFreeCameraGrant("isDev", !1);
          const Qs = Qs => {
            ss.setClientFreeCameraGrant("hasDeveloperRank", Qs.playerHasRank("developer"))
          };
          (0, Ks.m)("userContextUpdated", Qs)
        }(Hs), nv || (nv = !0, (0, Ks.m)("appManagerUpdated|openInGameMenuName", (ss => {
          !ss && (0, vs.l)().includes(vs.b) && (0, vs.n)(vs.b)
        }))), Hs
    }

    function jv(ss) {
      try {
        ss.closeGame()
      } finally {
        var Qs;
        null === (Qs = Nv.get(ss)) || void 0 === Qs || Qs.stop(), Nv.delete(ss)
      }
    }
  },
  43131: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Gs,
      f: () => as,
      j: () => ns,
      l: () => cs,
      n: () => Ns,
      q: () => Cs
    });
    var Ts = fs(174),
      ws = fs(20),
      Ds = fs(28),
      Ks = fs(4169),
      ls = fs(1380),
      Fs = fs(35641),
      vs = fs(295),
      Us = fs(101),
      Hs = fs(166);

    function as() {
      var ss;
      const Qs = (0, Ks.N)(),
        fs = function(ss, Qs) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ks.A)(ss.pixelScale, Qs),
            pixelated: (0, Ks.w)(ss.pixelSmoothing)
          }
        }(ws.d.get("clientEscMenuOptions"), Qs);
      return fs.sampleCount > 1 && (0, Fs.c)() && (fs.sampleCount = 1), fs.n = null !== (ss = (0, Fs.o)()) && void 0 !== ss ? ss : fs.n, Ts.j.includes((0, Us.getSoftwareRenderer)()) && (fs.sampleCount = 1, fs.n = Math.max(fs.n, (0, Ks.A)(Hs.s.pixelScale, Qs))), fs
    }
    let Bs = null,
      Os = null;
    const As = new Set;
    let Ms = null;

    function ys() {
      for (const ss of As) ss()
    }

    function es() {
      if (null === Bs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Os = ss, Bs = new Ks.b(ss, ys)
      }
      return Bs
    }

    function ns(ss) {
      const Qs = (0, Ks.m)(),
        [fs, Ts] = es().size(Qs);
      return (0, Ks.i)(fs, Ts, Qs, ss.n)
    }

    function Ns(ss) {
      var Qs, fs, Ts, ws;
      const Ds = (0, Ks.m)(),
        [Fs, vs] = es().size(Ds);
      if (Fs <= 0 || vs <= 0) return null;
      const Us = (0, Ks.i)(Fs, vs, Ds, as().n);
      return (0, Ks.f)(ss, Us), ss.style.left = `${null!==(Qs=null===(fs=Ms)||void 0===fs?void 0:fs.rect.left)&&void 0!==Qs?Qs:0}px`, ss.style.top = `${null!==(Ts=null===(ws=Ms)||void 0===ws?void 0:ws.rect.top)&&void 0!==Ts?Ts:0}px`, (0, ls.hb)(ss.style, Ms), Us
    }

    function cs(ss) {
      Ms = ss, es(), (0, ls.Y)(Os.style, ss, ""), ys()
    }

    function Gs(ss, Qs) {
      ss.style.imageRendering = (0, Ks.Q)(Qs.pixelated)
    }

    function Cs(ss, Qs) {
      const fs = (0, Ds.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          Gs(ss, as()), Qs()
        })),
        Ts = (0, Fs.D)(Qs),
        ws = (0, vs.n)(Qs);
      return es(), As.add(Qs), () => {
        fs(), Ts(), ws(), As.delete(Qs)
      }
    }
  },
  43189: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => As,
      l: () => Fs,
      o: () => Ns,
      r: () => ns,
      u: () => cs
    });
    var Ts = fs(2457);
    const ws = 8388608,
      Ds = 1e3,
      Ks = 3e4;
    class ls extends Error {
      constructor(ss, Qs, fs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Qs} failed`, fs), this.stage = ss, this.source = Qs, this.name = "ShellImageError"
      }
    }
    async function Fs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.J,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Us(await vs(ss, Qs), "string" === typeof ss ? ss : null, fs)
    }
    async function vs(ss, Qs) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Qs(ss)
      } catch (fs) {
        throw new ls("fetch", ss, {
          cause: fs
        })
      }
    }
    async function Us(ss, Qs, fs) {
      try {
        const Qs = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Qs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: fs
        })
      } catch (Ts) {
        throw new ls("decode", null !== Qs && void 0 !== Qs ? Qs : `${ss.byteLength} bytes`, {
          cause: Ts
        })
      }
    }
    let Hs = null;
    const as = new Map;
    let Bs = 1;
    const Os = new Map;

    function As(ss) {
      var Qs;
      if (Hs = ss, null !== ss) {
        null === (Qs = ss.MDs) || void 0 === Qs || Qs.call(ss, es);
        for (const [Qs, fs] of as) Ms(ss, Qs, fs);
        as.clear()
      }
    }

    function Ms(ss, Qs, fs) {
      Os.has(Qs) && void 0 !== ss.nDs ? ss.nDs(Qs, fs) : ss.yDs(Qs, fs)
    }

    function ys(ss, Qs) {
      Hs ? Ms(Hs, ss, Qs) : as.set(ss, Qs)
    }

    function es(ss) {
      const Qs = Os.get(ss);
      void 0 === Qs || Qs.decoding || (Qs.decoding = !0, Us(Qs.bytes, Qs.url, Qs.orientation).then((fs => {
        Qs.decoding = !1, Os.get(ss) === Qs ? (Qs.failures = 0, ys(ss, fs)) : fs.close()
      }), (fs => {
        Qs.decoding = !1, Qs.failures++, 1 === Qs.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, fs), setTimeout((() => {
          es(ss)
        }), Math.min(Ds * 2 ** (Qs.failures - 1), Ks))
      })))
    }

    function ns(ss) {
      const Qs = Bs++;
      return ys(Qs, ss), Qs
    }
    async function Ns(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.J,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Ds = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ks = "string" === typeof ss ? ss : null,
        ls = await vs(ss, Qs),
        Fs = await Us(ls, Ks, fs),
        {
          width: Hs,
          height: as
        } = Fs,
        As = Bs++;
      return Ds && Hs * as * 4 >= ws && Os.set(As, {
        bytes: ls.slice(),
        url: Ks,
        orientation: fs,
        decoding: !1,
        failures: 0
      }), ys(As, Fs), {
        id: As,
        width: Hs,
        height: as
      }
    }

    function cs(ss) {
      var Qs;
      Os.delete(ss);
      const fs = as.get(ss);
      if (fs) return fs.close(), void as.delete(ss);
      null === (Qs = Hs) || void 0 === Qs || Qs.NDs(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);