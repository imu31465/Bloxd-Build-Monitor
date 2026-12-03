export const id = 76;
export const ids = [76];
export const modules = {
  54004: (II, RI, sI) => {
    var WI = {
      "./bedwars/bedwarsClient": [42485, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42570, 11],
      "./buildAFactory2/buildAFactory2Client": [41666, 96, 93, 97, 94, 301, 12],
      "./carDash/carDashClient": [42575, 97, 13],
      "./classic/classicClient": [42581, 14],
      "./classic/smp2/smp2Client": [42586, 15],
      "./clutch/clutchClient": [42610, 16],
      "./containmentBreach/containmentBreachClient": [42614, 243, 17],
      "./cooking/cookingClient": [42753, 18],
      "./defusal/defusalClient": [42757, 19],
      "./frontline/frontlineClient": [42764, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42790, 21],
      "./greenville/greenvilleClient": [42799, 181, 244, 22],
      "./hideseek/hideseekClient": [42841, 23],
      "./luckyBedwars/luckyBedwarsClient": [42846, 24],
      "./murderMystery/murderMysteryClient": [42848, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [42851, 26],
      "./oneBlock/oneBlockClient": [42860, 27],
      "./plots/plotsClient": [42873, 28],
      "./pvpCiv/pvpCivClient": [42949, 29],
      "./secretSanta/secretSantaClient": [42954, 306, 30],
      "./shooting/shootingClient": [42959, 31],
      "./skyIslands/skyIslandsClient": [42965, 32],
      "./skyblock/skyblockClient": [41720, 96, 294, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [42968, 308, 34],
      "./tsunami/tsunamiClient": [42975, 35]
    };

    function QI(II) {
      if (!sI.o(WI, II)) return Promise.resolve().then((() => {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }));
      var RI = WI[II],
        QI = RI[0];
      return Promise.all(RI.slice(1).map(sI.e)).then((() => sI(QI)))
    }
    QI.keys = () => Object.keys(WI), QI.id = 54004, II.exports = QI
  },
  39420: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      f: () => gI,
      i: () => OI,
      j: () => MI,
      k: () => kI
    });
    var WI = sI(747),
      QI = sI(2212),
      TI = sI(6453);
    class eI {
      constructor(II, RI) {
        this.width = II, this.capacity = RI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * RI)
      }
      push(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = this.data,
          WI = this.next * this.width;
        for (let QI = 0; QI < this.width; QI++) sI[WI + QI] = II[RI + QI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const sI = [],
          WI = (this.next - this.size + this.capacity) % this.capacity;
        for (let QI = 0; QI < this.size; QI++) {
          const TI = (WI + QI) % this.capacity * this.width;
          this.data[TI + II] >= RI && sI.push(Array.from(this.data.subarray(TI, TI + this.width)))
        }
        return sI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const gI = 16,
      MI = {
        idle: 0,
        gA: 1,
        VY: 2,
        fY: 3,
        XX: 4
      },
      OI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      lI = {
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
      AI = 12e3,
      cI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      zI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      qI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      XI = ["nowMs", "change", "count"];

    function wI(II) {
      return "js" === II ? lI.jsClient : lI.wasmClient
    }
    class EI {
      constructor() {
        this.steps = new eI(gI, AI), this.events = new eI(zI.length, AI), this.frames = new eI(JI.length, AI), this.cameraSets = new eI(TI.e, 256), this.changes = new eI(XI.length, 256)
      }
    }
    const kI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(zI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, RI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wI(II)) : RI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(lI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new EI, null !== this.startedClient && this.changeAt(this.startedAtMs, wI(this.startedClient), 1))
      }
      step(II, RI) {
        var sI;
        II[RI + 6] !== MI.XX && (null === (sI = this.rings) || void 0 === sI || sI.steps.push(II, RI))
      }
      cameraSet(II, RI) {
        var sI;
        null === (sI = this.rings) || void 0 === sI || sI.cameraSets.push(II, RI)
      }
      mouseMove(II, RI) {
        const sI = this.rings;
        if (null === sI) return;
        const WI = this.sample;
        WI[0] = II.timeStamp, WI[1] = performance.now(), WI[2] = II.movementX, WI[3] = II.movementY, WI[4] = RI ? 1 : 0, sI.events.push(WI)
      }
      frame(II, RI, sI, WI) {
        const QI = this.rings;
        if (null === QI || WI === OI.none) return;
        const TI = this.sample;
        TI[0] = performance.now(), TI[1] = II, TI[2] = RI, TI[3] = sI, TI[4] = WI, QI.frames.push(TI)
      }
      change(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, RI)
      }
      changeAt(II, RI, sI) {
        const WI = this.rings;
        if (null === WI) return;
        const QI = this.sample;
        QI[0] = II, QI[1] = RI, QI[2] = sI, WI.changes.push(QI)
      }
      dumpText() {
        var II, RI;
        const sI = this.rings;
        return [`look records (${this.startedClient}): ${cI.join(",")}`, ...null !== (II = null === sI || void 0 === sI ? void 0 : sI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${zI.join(",")}`, ...null !== (RI = null === sI || void 0 === sI ? void 0 : sI.events.lines()) && void 0 !== RI ? RI : []].join("\n")
      }
      toJson(II, RI) {
        var sI;
        const QI = II - 6e4,
          TI = this.rings,
          eI = function(II, RI) {
            var sI;
            let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const TI = null !== (sI = null === II || void 0 === II ? void 0 : II.rows(WI, QI)) && void 0 !== sI ? sI : [];
            return {
              columns: RI,
              fromMs: 0 === TI.length ? null : TI[0][WI],
              rows: TI
            }
          };
        return {
          version: WI.e,
          client: null !== (sI = this.startedClient) && void 0 !== sI ? sI : "not started",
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
          sw: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...RI,
          outcomes: MI,
          frameKinds: OI,
          changes: lI,
          lookSteps: eI(null === TI || void 0 === TI ? void 0 : TI.steps, cI),
          mouseMoves: eI(null === TI || void 0 === TI ? void 0 : TI.events, zI, 1),
          frames: eI(null === TI || void 0 === TI ? void 0 : TI.frames, JI),
          cameraSets: eI(null === TI || void 0 === TI ? void 0 : TI.cameraSets, qI),
          pageChanges: eI(null === TI || void 0 === TI ? void 0 : TI.changes, XI)
        }
      }
      save(II) {
        const RI = JSON.stringify(this.toJson(performance.now(), II));
        (0, QI.d)(new Blob([RI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10878: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => eI,
      j: () => gI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = "touchSprintChanged";
    let TI = !0;

    function eI() {
      return TI
    }

    function gI(II) {
      II !== TI && (TI = II, WI.m.QA(QI, II))
    }

    function MI(II, RI) {
      return null !== II && null !== RI && II > RI
    }
  },
  53999: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = ["recording", "freecam", "keyframe"];

    function QI() {
      const II = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(II[1]) << 32n | BigInt(II[0])
    }
  },
  44225: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      d: () => MI,
      e: () => gI
    });
    var WI = sI(1541),
      QI = sI(44198);
    const TI = new TextDecoder,
      eI = new TextEncoder;

    function gI(II, RI) {
      const sI = II.queries.entityName(RI);
      if (sI === QI.qc) return;
      const eI = II.memoryData(II.scratch(), 4 + sI, 4, "entity_name's answer");
      if (!eI) return;
      const gI = eI.getUint32(0, !0),
        MI = TI.decode(new Uint8Array(eI.buffer, eI.byteOffset + 4, sI));
      return (0, WI.b)(MI, !1, gI === QI.Ed ? null : gI)
    }

    function MI(II, RI, sI) {
      const WI = eI.encode(sI);
      if (WI.length > QI.pb) return !1;
      const TI = II.memoryView(Uint8Array, II.scratch(), WI.length, "has_effect's name");
      return !!TI && (TI.set(WI), 1 === II.queries.hasEffect(RI, WI.length))
    }

    function OI(II, RI, sI, WI) {
      const eI = II.queries.blockData(RI, sI, WI);
      if (eI === QI.qc) return;
      const gI = II.memoryView(Uint8Array, II.scratch(), eI, "block_data's answer");
      return gI ? JSON.parse(TI.decode(gI)) : void 0
    }
  },
  36525: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => MI
    });
    var WI = sI(30);
    const QI = 24,
      TI = "farNametags",
      eI = 1e5;

    function gI() {
      var II;
      return null === (II = WI.b.get("showDistantNametags")) || void 0 === II || II
    }

    function MI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(TI),
          RI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(RI) && RI >= 0 ? Math.min(RI, eI) : null
      }()) && void 0 !== II ? II : gI() ? 0 : QI
    }
  },
  45500: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      blockIdOf: () => MO.e,
      clearWasmCameraScreen: () => pQ,
      creativeItemIds: () => xW.creativeItemIds,
      decodeMapSettings: () => AO,
      drainTextRerasters: () => hg.e,
      enchantmentPerksOf: () => xW.enchantmentPerksOf,
      endGameHost: () => SO,
      followCursorAim: () => lO,
      followMenuPrefs: () => HT,
      loadAudio: () => wO,
      loadClientGame: () => XO,
      loadTextIcons: () => hg.i,
      rasterText: () => yg.b,
      readBoardToEdit: () => gO,
      readDrawCensus: () => cO.f,
      setTextHost: () => hg.n,
      setTextLocalPlayer: () => hg.r,
      showInCreativeInvenOf: () => xW.showInCreativeInvenOf,
      startGameHost: () => xO,
      startShellAnalytics: () => QO,
      startSkyFeed: () => xM,
      textChanged: () => hg.t,
      warmText: () => yg.g,
      wasmCameraScreen: () => HQ
    });
    sI(39635);
    var WI = sI(30),
      QI = sI(39931),
      TI = sI(42390),
      eI = sI(35),
      gI = sI(5338),
      MI = sI(39923),
      OI = sI(1587),
      lI = sI(727),
      AI = sI(41407),
      cI = sI(6446),
      zI = sI(39222),
      JI = sI(44198);
    const qI = JI.xb / 4,
      XI = JI.n.PlaySound,
      wI = JI.n.SoundReset,
      EI = cI.W.ReplayFailed,
      kI = cI.W.RecorderEvent;
    class bI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = II, this.memory = RI, this.audio = sI, this.serverIds = new Int32Array(256).fill(JI.Ec), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(JI.p.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new JI.P(II, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.KgI(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(II, RI) {
        const sI = this.eventView();
        return new Uint8Array(sI.buffer, sI.byteOffset + II, RI)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return JI.p.localId(this.apiView, 0)
      }
      localDeaths() {
        return JI.p.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const II = this.apiView,
          RI = JI.p.entRenderPtr(II, 0),
          sI = JI.p.entVisPtr(II, 0),
          WI = JI.p.entCapacity(II, 0);
        if (RI !== this.renderPtr || sI !== this.visPtr || WI !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = RI, this.visPtr = sI, this.capacity = WI, this.renderBuffer = this.buffer;
          const II = this.memoryView(Float32Array, RI, WI * qI, "the render array"),
            QI = this.memoryView(Uint8Array, sI, WI, "the visibility array");
          this.renderCapacity = II && QI ? WI : 0, this.render = II && QI ? II : new Float32Array(0), this.vis = II && QI ? QI : new Uint8Array(0)
        }
      }
      memoryView(II, RI, sI, WI) {
        try {
          return (0, zI.u)(II, this.memory().buffer, RI, sI, WI)
        } catch (QI) {
          return this.keepCorruption(QI), null
        }
      }
      memoryData(II, RI, sI, WI) {
        try {
          return (0, zI.f)(this.memory().buffer, II, RI, sI, WI)
        } catch (QI) {
          return this.keepCorruption(QI), null
        }
      }
      scratchData(II, RI) {
        const sI = this.scratch(),
          WI = this.scratchView;
        return (null === WI || void 0 === WI ? void 0 : WI.buffer) === this.memory().buffer && WI.byteOffset === sI && WI.byteLength >= II ? WI : (this.scratchView = this.memoryData(sI, II, 8, RI), this.scratchView)
      }
      reportCorruption(II) {
        this.keepCorruption(new zI.b(II))
      }
      keepCorruption(II) {
        if (!(II instanceof zI.b)) throw II;
        this.corruption ??= II
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(II, RI, sI) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: WI,
          len: QI
        } = II;
        this.eventsPtr = WI, this.eventsLen = QI, this.eventsBuffer = null;
        const TI = this.eventView();
        for (let OI = 0; OI < QI;) {
          const II = TI.getUint32(OI, !0),
            sI = 65535 & II,
            WI = II >>> 16,
            QI = OI + cI.V;
          if (sI === JI.n.EntitySpawned) {
            var eI;
            if (WI !== JI.Db.BYTES) throw vI(sI, OI, WI);
            const II = JI.Db.serverId(TI, QI);
            this.spawned(II, JI.Db.index(TI, QI), JI.Db.kind(TI, QI)), null === (eI = RI.entityAdded) || void 0 === eI || eI.call(RI, II)
          } else if ((sI === JI.n.ChunkSlot || sI === JI.n.EntityInfoChanged) && !(0, JI.Ud)(sI, TI, QI, WI, RI)) throw vI(sI, OI, WI);
          OI = QI + (0, cI.Ge)(WI)
        }
        try {
          var gI;
          null === (gI = RI.afterPrescan) || void 0 === gI || gI.call(RI), this.throwCorruption(), !sI() && this.dispatch(II, RI, sI) && (this.throwCorruption(), this.applyListener(), RI.afterWalk(II.kind)), this.throwCorruption()
        } catch (MI) {
          throw MI instanceof zI.b && (this.corruption ??= MI), MI
        } finally {
          sI() || null !== this.corruption || this.applyDespawns(QI, RI)
        }
      }
      applyDespawns(II, RI) {
        const sI = this.eventView();
        for (let QI = 0; QI < II;) {
          const II = sI.getUint32(QI, !0),
            TI = QI + cI.V;
          if ((65535 & II) === JI.n.EntityDespawned && II >>> 16 === JI.Db.BYTES) {
            const II = JI.Db.serverId(sI, TI);
            var WI;
            if (this.despawned(II, JI.Db.index(sI, TI))) null === (WI = RI.entityRemoved) || void 0 === WI || WI.call(RI, II)
          }
          QI = TI + (0, cI.Ge)(II >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(II, RI, sI) {
        const {
          len: WI,
          net: QI,
          netOffsets: TI
        } = II;
        let eI = this.eventView(),
          gI = 0;
        for (let HI = 0; HI < WI;) {
          const II = eI.getUint32(HI, !0),
            WI = 65535 & II,
            KI = II >>> 16,
            rI = HI + cI.V;
          let dI = !1;
          if (gI < QI.length && TI[gI] === HI) RI.netEvent(QI[gI]), gI++, dI = !0;
          else if (WI === cI.W.LocalPlayerBound) {
            var MI;
            if (KI !== cI.Ib) throw vI(WI, HI, KI);
            null === (MI = RI.localPlayerBound) || void 0 === MI || MI.call(RI, eI.getInt32(rI, !0)), dI = !0
          } else if (WI === cI.W.LocalHurt) {
            var OI;
            if (KI !== cI.Fb) throw vI(WI, HI, KI);
            null === (OI = RI.localHurt) || void 0 === OI || OI.call(RI, eI.getInt32(rI, !0), eI.getFloat32(rI + 4, !0), eI.getUint32(rI + 8, !0)), dI = !0
          } else if (WI === cI.W.AttackHit) {
            var lI;
            if (KI !== cI.c) throw vI(WI, HI, KI);
            const II = eI.getFloat32(rI, !0),
              sI = eI.getFloat32(rI + 4, !0),
              QI = eI.getFloat32(rI + 8, !0),
              TI = eI.getUint32(rI + 12, !0);
            null === (lI = RI.attackHit) || void 0 === lI || lI.call(RI, II, sI, QI, 0 !== (TI & cI.k.Crit), 0 !== (TI & cI.k.HitSelf))
          } else if (WI === cI.W.PhysicsType) {
            var AI;
            if (KI !== cI.sc) throw vI(WI, HI, KI);
            null === (AI = RI.physicsType) || void 0 === AI || AI.call(RI, eI.getUint32(rI, !0), eI.getInt32(rI + 4, !0)), dI = !0
          } else if (WI === cI.W.VehicleEffect) {
            var zI;
            const II = pI(eI, rI, KI);
            if (null === II) throw vI(WI, HI, KI);
            null === (zI = RI.vehicleEffect) || void 0 === zI || zI.call(RI, II.op, II.name, II.icon, II.level, II.durationMs), dI = !0
          } else if (WI === cI.W.ZoomChanged) {
            var qI;
            if (KI !== cI.pe) throw vI(WI, HI, KI);
            null === (qI = RI.zoomChanged) || void 0 === qI || qI.call(RI, eI.getFloat32(rI, !0), eI.getUint8(rI + 4)), dI = !0
          } else if (WI === cI.W.ZoomDisabled) {
            var bI;
            if (0 !== KI) throw vI(WI, HI, KI);
            null === (bI = RI.zoomDisabled) || void 0 === bI || bI.call(RI), dI = !0
          } else if (WI === cI.W.BhopDisabled) {
            var xI;
            if (0 !== KI) throw vI(WI, HI, KI);
            null === (xI = RI.bhopDisabled) || void 0 === xI || xI.call(RI), dI = !0
          } else if (WI === cI.W.GameCamera) {
            var SI;
            null === (SI = RI.gameCamera) || void 0 === SI || SI.call(RI, new Uint8Array(eI.buffer, eI.byteOffset + rI, KI).slice()), dI = !0
          } else if (WI === JI.n.ChunkSlot || WI === JI.n.EntityInfoChanged);
          else if (WI >= XI && WI <= wI) {
            if (this.audio && !this.audio.onAudioEvent(WI, eI, rI, KI)) throw vI(WI, HI, KI)
          } else if (WI >= EI && WI <= kI) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(WI, eI, rI, KI)) throw vI(WI, HI, KI);
              dI = !0
            }
          } else if (WI >= JI.Tc && WI <= JI.Vc && WI !== cI.W.EnvLighting) {
            if (!(0, JI.Ud)(WI, eI, rI, KI, RI)) throw vI(WI, HI, KI);
            dI = !0
          }
          if (dI) {
            if (sI()) return !1;
            eI = this.eventView()
          }
          HI = rI + (0, cI.Ge)(KI)
        }
        return !sI()
      }
      applyListener() {
        var II;
        if (!this.audio) return;
        const RI = JI.p.audioViewPtr(this.apiView, 0),
          sI = this.memory().buffer;
        let WI = this.audioView;
        (null === (II = WI) || void 0 === II ? void 0 : II.buffer) === sI && WI.byteOffset === RI || (WI = (0, zI.f)(sI, RI, JI.q.BYTES, 8, "the audio view"), this.audioView = WI), WI && this.audio.applyListener(WI)
      }
      indexOf(II) {
        return this.indexById.get("number" === typeof II ? II : +II)
      }
      isLocal(II) {
        return II !== JI.Ec && II === JI.p.localId(this.apiView, 0)
      }
      Fk(II) {
        const RI = [0, 0, 0];
        return this.readPosition("number" === typeof II ? II : +II, RI) ? RI : null
      }
      readPosition(II, RI) {
        const sI = this.apiView;
        if (void 0 !== this.indexById.get(II) && this.isLocal(II)) {
          for (let II = 0; II < 3; II++) RI[II] = JI.p.localPos(sI, 0, II);
          return !0
        }
        return this.readDrawnPosition(II, RI)
      }
      readDrawnPosition(II, RI) {
        const sI = this.apiView,
          WI = this.indexById.get(II);
        if (void 0 === WI || WI >= this.renderCapacity) return RI[0] = RI[1] = RI[2] = NaN, !1;
        const QI = WI * qI;
        for (let TI = 0; TI < 3; TI++) RI[TI] = this.render[QI + TI] + JI.p.origin(sI, 0, TI);
        return !0
      }
      checkValid(II) {
        return void 0 !== this.indexOf(II)
      }
      isAlive(II) {
        const RI = this.indexOf(II);
        if (void 0 === RI) return null;
        if (this.ensureViews(), RI >= this.renderCapacity) return null;
        const sI = this.vis[RI];
        return 0 === sI ? null : 0 !== (sI & JI.Qd.Alive)
      }
      getEntityType(II) {
        const RI = this.indexOf(II);
        return void 0 === RI ? this.isLocal("number" === typeof II ? II : +II) ? "Player" : null : SI(this.kinds[RI])
      }
      spawned(II, RI, sI) {
        if (RI >= 1048576) throw new zI.b(`entity ${II} spawned at index ${RI}`);
        this.ensureIndex(RI), this.serverIds[RI] === II && null !== this.idStr[RI] || (this.idStr[RI] = String(II)), this.serverIds[RI] = II, this.kinds[RI] = sI, this.indexById.set(II, RI)
      }
      despawned(II, RI) {
        let sI = !1;
        return this.indexById.get(II) === RI && (this.indexById.delete(II), sI = !0), RI < this.serverIds.length && this.serverIds[RI] === II && (this.serverIds[RI] = JI.Ec, this.kinds[RI] = 0, this.idStr[RI] = null), sI
      }
      ensureIndex(II) {
        const RI = this.serverIds.length;
        if (II < RI) return;
        let sI = 2 * RI;
        for (; sI <= II;) sI *= 2;
        const WI = new Int32Array(sI).fill(JI.Ec);
        WI.set(this.serverIds), this.serverIds = WI;
        const QI = new Uint16Array(sI);
        QI.set(this.kinds), this.kinds = QI;
        for (let TI = RI; TI < sI; TI++) this.idStr.push(null)
      }
      eventView() {
        const II = this.memory().buffer;
        return II !== this.eventsBuffer && (this.eventsBuffer = II, this.events = new DataView(II, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const II = this.memory().buffer;
        this.buffer = II, this.viewPtr < 0 && (this.viewPtr = this.core.peI()), this.view = new DataView(II, this.viewPtr, JI.p.BYTES), this.rereadDirectory()
      }
    }

    function xI(II) {
      return II >>> JI.e === JI.o.Item
    }

    function SI(II) {
      var RI, sI;
      const WI = II & JI.f;
      switch (II >>> JI.e) {
        case JI.o.Lifeform:
          return null !== (RI = lI.m[WI]) && void 0 !== RI ? RI : null;
        case JI.o.Throwable:
          return null !== (sI = AI.f[WI]) && void 0 !== sI ? sI : null;
        case JI.o.Mesh:
          return "Mesh";
        case JI.o.Audio:
          return "AudioEntity";
        case JI.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const HI = new TextDecoder;

    function pI(II, RI, sI) {
      if (sI < cI.Wd.HEAD_BYTES) return null;
      const WI = II.getUint32(RI, !0),
        QI = II.getUint32(RI + 20, !0),
        TI = II.getUint32(RI + 24, !0),
        eI = cI.Wd.HEAD_BYTES + (0, cI.Ge)(QI);
      if (WI !== cI.Wd.UPDATE && WI !== cI.Wd.REMOVE || QI > sI || eI + TI > sI) return null;
      const gI = (sI, WI) => HI.decode(new Uint8Array(II.buffer, II.byteOffset + RI + sI, WI)),
        MI = II.getFloat64(RI + 12, !0);
      return {
        op: WI,
        level: II.getFloat64(RI + 4, !0),
        durationMs: Number.isNaN(MI) ? null : MI,
        name: gI(cI.Wd.HEAD_BYTES, QI),
        icon: gI(eI, TI)
      }
    }

    function vI(II, RI, sI) {
      return new zI.b(`event ${II} at ${RI} of ${sI} bytes`)
    }
    var KI = sI(8205),
      rI = sI(421),
      dI = sI(1498),
      jI = sI(42384),
      nI = sI(39962),
      ZI = sI(2464),
      LI = sI(44467),
      CI = sI(2399),
      FI = sI(39836),
      iI = sI(42440),
      mI = sI(42414),
      VI = sI(42398),
      DI = sI(44241),
      BI = sI(3826),
      tI = sI(42432);

    function fI(II) {
      if (!(0, tI.f)(II)) return null;
      const RI = Number(II);
      return (0 | RI) === RI ? RI : null
    }
    class YI {
      constructor(II) {
        this.api = II, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, VI.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.rI = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = JI.Ec, this.localName = String(JI.Ec)
      }
      readView() {
        this.defaultPoseRead = !1, this.rI = null;
        const II = this.api.queries.directorView() >= JI.jb.BYTES ? this.api.scratchData(JI.jb.BYTES, "the director's view") : null;
        null !== II && (this.defaultFov = (0, CI.x)(JI.jb.fov(II, 0)), this.baseFov = (0, CI.x)(JI.jb.baseFov(II, 0)), this.aspect = JI.jb.aspect(II, 0), this.bodyHeading = JI.jb.bodyHeading(II, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(II) {
        this.viewHeading = II
      }
      get localPlayerId() {
        const II = JI.p.localId(this.api.apiView, 0);
        return II !== this.localId && (this.localId = II, this.localName = String(II)), this.localName
      }
      getEntityPosition(II) {
        return this.readEntity(II) ? this.entityFeet : null
      }
      getEntityAimPoint(II) {
        return this.readEntity(II) ? this.entityAim : null
      }
      getEntityHeading(II) {
        const RI = fI(II);
        if (null === RI) return null;
        const sI = JI.p.localId(this.api.apiView, 0);
        return RI === sI && sI !== JI.Ec ? this.viewHeading : this.readEntity(II) ? this.entityHeading : null
      }
      getEntityPitch(II) {
        return this.readEntity(II) ? this.entityPitch : null
      }
      getEntityLookHeading(II) {
        return this.readEntity(II) ? this.entityLookHeading : null
      }
      raycastTerrain(II, RI, sI) {
        const WI = this.api.queries.cameraSweep(II[0], II[1], II[2], RI[0], RI[1], RI[2], sI);
        return WI < sI - 1e-6 ? WI : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const II = this.defaultPose;
        II.fov = this.defaultFov;
        const RI = this.api.queries.directorDefaultPose() >= JI.fb.BYTES ? this.api.scratchData(JI.fb.BYTES, "the director's default pose") : null;
        if (null === RI) return II;
        for (let sI = 0; sI < 3; sI++) II.position[sI] = JI.fb.eye(RI, 0, sI);
        return II.heading = JI.fb.heading(RI, 0), II.pitch = JI.fb.pitch(RI, 0), II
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
        const RI = fI(II);
        if (null === RI) return !1;
        if (RI === this.rI) return this.entityLive;
        this.rI = RI;
        const sI = this.api.queries.directorEntity(RI) >= JI.hb.BYTES ? this.api.scratchData(JI.hb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== sI, null === sI) return !1;
        for (let TI = 0; TI < 3; TI++) this.entityFeet[TI] = JI.hb.feet(sI, 0, TI), this.entityAim[TI] = this.entityFeet[TI];
        this.entityAim[1] += JI.hb.eyeHeight(sI, 0), this.entityHeading = JI.hb.heading(sI, 0);
        const WI = JI.hb.pitch(sI, 0);
        this.entityPitch = Number.isNaN(WI) ? null : WI;
        const QI = JI.hb.lookHeading(sI, 0);
        return this.entityLookHeading = Number.isNaN(QI) ? null : QI, !0
      }
    }
    const UI = {
        mode: "default"
      },
      GI = {
        show: () => {},
        clear: () => {}
      };

    function uI() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class NI {
      constructor(II) {
        this.options = II, this.FA = void 0, this.director = void 0, this.latest = UI, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          jB: 0,
          YB: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = JI.cb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.TX = new Int32Array(3 * JI.Ad), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * JI.Ad), this.FA = new YI(II.api), this.director = new mI.e(this.FA)
      }
      settingsChanged(II) {
        let RI = UI;
        if (II.length > 0) try {
          RI = (0, DI.d)(II)
        } catch {}
        this.latest = RI, this.pending = RI
      }
      call(II, RI, sI, WI, QI, TI) {
        var eI, gI;
        this.holding = !1;
        const MI = this.answeredPose && 0 === (WI & JI.ib.Held);
        let OI;
        try {
          OI = this.answer(II, RI, sI, WI, QI, TI), this.threw = !1
        } catch (lI) {
          this.options.reportError(lI);
          OI = !this.threw && this.answeredPose && !MI ? this.sendLastPose() : JI.cb.None, this.threw = !0
        }
        return this.answeredPose = OI !== JI.cb.None, this.holding = this.answeredPose && !MI, null === (eI = (gI = this.options).showFacing) || void 0 === eI || eI.call(gI, this.holding ? this.facing : null), OI
      }
      holdsView() {
        return this.holding
      }
      answer(II, RI, sI, WI, QI, TI) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          FA: eI
        } = this;
        eI.readView();
        if (0 !== (WI & JI.ib.Held) || eI.setViewHeading((0, FI.t)(eI.bodyHeading)), void 0 !== this.pending) {
          const II = this.pending;
          this.pending = void 0, this.director.setSettings(II), this.syncShownSettings()
        }
        this.readLook((0, BI.h)(RI), (0, BI.h)(sI), WI, (0, BI.h)(QI), (0, BI.h)(TI));
        const gI = this.director.update(II / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gI) return JI.cb.None;
        const MI = this.lastPose;
        return (0, VI.i)(gI.position, MI.position), MI.heading = (0, FI.t)(gI.heading), MI.pitch = (0, FI.g)(gI.pitch), MI.fovRadians = (0, CI.l)(gI.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return JI.cb.Pose;
        switch (this.facing) {
          case "camera":
            return JI.cb.FaceCamera;
          case "cursor":
            return JI.cb.FaceCursor;
          default:
            return JI.cb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: II,
          heading: RI,
          pitch: sI,
          fovRadians: WI
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(II[0], II[1], II[2], RI, sI, WI) ? JI.cb.None : this.lastAnswer
      }
      afterFrame(II) {
        II ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = UI, this.idle()
      }
      restart() {
        const II = this.holding;
        this.idle(), this.holding = II
      }
      idle() {
        var II, RI;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new mI.e(this.FA), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (II = (RI = this.options).showFacing) || void 0 === II || II.call(RI, null), this.setCentres(0)
      }
      syncShownSettings() {
        const II = this.director.getSettings();
        if (II === this.shownSettings) return;
        this.shownSettings = II;
        const RI = (0, iI.d)(II);
        this.facing = RI.facing, this.mouseTurns = RI.mouseTurns
      }
      readLook(II, RI, sI, WI, QI) {
        const TI = this.look,
          eI = 0 !== (sI & JI.ib.LookPointed);
        if (null === this.mouseTurns && !eI) return TI.jB = 0, TI.YB = 0, void(TI.pointedAt = void 0);
        let gI;
        eI && (this.pointedAt.heading = WI, this.pointedAt.pitch = QI, gI = this.pointedAt);
        const {
          FA: MI
        } = this;
        MI.setViewHeading((0, iI.b)(MI.getViewHeading(), II, RI, gI, "look" === this.mouseTurns, TI))
      }
      writeCentres(II) {
        const RI = this.next,
          sI = Math.min(II.length, JI.Ad);
        for (let WI = 0; WI < sI; WI++)
          for (let sI = 0; sI < 3; sI++) RI[3 * WI + sI] = Math.floor(II[WI][sI] / JI.z);
        this.setCentres(sI)
      }
      setCentres(II) {
        const {
          TX: RI,
          next: sI
        } = this;
        let WI = II === this.centresLen;
        for (let QI = 0; WI && QI < 3 * II; QI++) WI = RI[QI] === sI[QI];
        WI || (RI.fill(0), RI.set(sI.subarray(0, 3 * II)), this.centresLen = II, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const II = this.options.cmd();
        null !== II && (0, JI.yf)(II, 0, this.TX, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var II, RI, sI;
        return null !== (II = null === (RI = (sI = this.options).screen) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : GI
      }
      hidden() {
        var II;
        return (null !== (II = this.options.isPageHidden) && void 0 !== II ? II : uI)()
      }
      now() {
        var II, RI, sI;
        return null !== (II = null === (RI = (sI = this.options).now) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : performance.now()
      }
    }
    var aI = sI(42328),
      oI = sI(39232);
    const PI = JI.z * JI.z * JI.z,
      yI = Math.log2(JI.z),
      hI = JI.z - 1,
      IR = 65535,
      RR = JI.J.BYTES / 4,
      sR = new Uint16Array(PI);

    function WR(II, RI, sI) {
      return II * JI.z * JI.z + RI * JI.z + sI
    }
    class QR {
      constructor(II) {
        this.chunk = II
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(II, RI, sI) {
        return WR(II, RI, sI)
      }
    }
    class TR {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class eR {
      constructor(II, RI, sI, WI) {
        this.table = II, this.slot = RI, this.generation = sI, this.epoch = WI, this.Pc = new QR(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = sR, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get hJ() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Nz() {
        const II = this.gameVoxels(),
          RI = this.layers ??= new Uint16Array(JI.z);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let sI = 0; 0 !== this.staleLayers; sI++) {
          const WI = 1 << sI;
          0 !== (this.staleLayers & WI) && (this.staleLayers &= ~WI, RI[sI] = gR(II, sI))
        }
        return RI
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const II = this.voxelData(),
          RI = this.writes;
        if (null === RI || 0 === RI.ids.size) return II;
        if (RI.from !== II) {
          const sI = RI.patched ??= new Uint16Array(PI);
          sI.set(II);
          for (const [II, WI] of RI.ids) sI[II] = WI;
          RI.from = II
        }
        return RI.patched
      }
      written(II) {
        var RI;
        return null === (RI = this.writes) || void 0 === RI ? void 0 : RI.ids.get(II)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(II, RI, sI) {
        const WI = this.writes ??= new TR;
        WI.ids.set(II, RI), sI && WI.cleared.add(II), null !== WI.from && (WI.patched[II] = RI);
        const QI = 1 << (II >> yI & hI);
        WI.layers |= QI, this.staleLayers |= QI, this.writeCount++
      }
      clearWrites() {
        const II = this.writes;
        null !== II && (this.staleLayers |= II.layers, II.ids.clear(), II.cleared.clear(), II.layers = 0, II.from = null)
      }
      dataCleared(II) {
        var RI;
        return !0 === (null === (RI = this.writes) || void 0 === RI ? void 0 : RI.cleared.has(II))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const II = this.table.slotWords(),
          RI = this.slot * RR;
        if (this.epoch !== this.table.epoch || RI + RR > II.length || 0 === II[RI + 3] || II[RI + 2] !== this.generation) return this.data = sR, this.dataPtr = 0, sR;
        this.version = II[RI + 1];
        const sI = II[RI + 0],
          WI = II.buffer;
        return sI === this.dataPtr && WI === this.dataBuffer || (this.dataPtr = sI, this.dataBuffer = WI, this.data = this.table.voxelsAt(WI, sI)), this.data
      }
    }

    function gR(II, RI) {
      const sI = II[RI * JI.z];
      for (let WI = 0; WI < JI.z; WI++) {
        const QI = WR(WI, RI, 0);
        for (let RI = 0; RI < JI.z; RI++)
          if (II[QI + RI] !== sI) return IR
      }
      return sI
    }
    const MR = new Uint32Array(0);

    function OR(II, RI, sI) {
      return WR(II & hI, RI & hI, sI & hI)
    }
    class lR {
      constructor(II, RI) {
        this.memory = II, this.apiView = RI, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = MR, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = MR, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(II, RI, sI, WI, QI, TI) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, TI === JI.L.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (TI !== JI.L.Stored && TI !== JI.L.Unloaded) throw new zI.b(`ChunkSlot flags ${TI}`);
        const eI = (0, oI.d)(II, RI, sI);
        if (eI < 0) return;
        if (TI === JI.L.Unloaded) return void this.chunks.delete(eI);
        const gI = this.chunks.get(eI);
        (null === gI || void 0 === gI ? void 0 : gI.slot) === WI && gI.generation === QI || this.chunks.set(eI, new eR(this, WI, QI, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const II = this.apiView(),
          RI = JI.p.chunkSlotsPtr(II, 0),
          sI = JI.p.chunkSlotsLen(II, 0);
        RI === this.slotsPtr && sI === this.slotsLen || (this.slotsPtr = RI, this.slotsLen = sI, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const II = this.apiView(),
          RI = JI.p.walkThroughPtr(II, 0),
          sI = JI.p.walkThroughLen(II, 0);
        RI === this.walkPtr && sI === this.walkLen || (this.walkPtr = RI, this.walkLen = sI, this.walkBuffer = null, this.walkWords())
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
        var RI;
        II !== this.slotsBuffer && (this.slotsBuffer = II, this.slots = null !== (RI = (0, zI.u)(Uint32Array, II, this.slotsPtr, this.slotsLen * RR, "the chunk directory")) && void 0 !== RI ? RI : MR);
        return this.slots
      }
      voxelsAt(II, RI) {
        try {
          var sI;
          return null !== (sI = (0, zI.u)(Uint16Array, II, RI, PI, "a chunk's voxels")) && void 0 !== sI ? sI : sR
        } catch (WI) {
          if (!(WI instanceof zI.b)) throw WI;
          return this.corruption ??= WI, sR
        }
      }
      chunk(II, RI, sI) {
        var WI;
        return null !== (WI = this.chunks.get((0, oI.d)(II, RI, sI))) && void 0 !== WI ? WI : null
      }
      isLoaded(II, RI, sI) {
        return void 0 !== this.chunkAt(Math.floor(II), Math.floor(RI), Math.floor(sI))
      }
      Hl(II, RI, sI) {
        var WI;
        const QI = Math.floor(II),
          TI = Math.floor(RI),
          eI = Math.floor(sI),
          gI = this.chunkAt(QI, TI, eI);
        if (!gI) return 0;
        const MI = OR(QI, TI, eI);
        return null !== (WI = gI.written(MI)) && void 0 !== WI ? WI : gI.voxelData()[MI]
      }
      setOverlay(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const TI = this.chunkAt(II, RI, sI);
        return !!TI && (TI.hasWrites() || this.written.push(TI), TI.write(OR(II, RI, sI), WI, QI), !0)
      }
      version(II, RI, sI) {
        var WI, QI;
        return null !== (WI = null === (QI = this.chunks.get((0, oI.d)(II, RI, sI))) || void 0 === QI ? void 0 : QI.hJ) && void 0 !== WI ? WI : null
      }
      scan(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = JI.z;
        let OI = 0;
        for (let lI = Math.floor(RI / MI); lI * MI < QI; lI++) {
          const AI = lI * MI,
            cI = Math.min(QI - AI, MI);
          for (let QI = Math.floor(II / MI); QI * MI < WI; QI++) {
            const zI = QI * MI,
              JI = Math.min(WI - zI, MI);
            for (let WI = Math.floor(sI / MI); WI * MI < TI; WI++) {
              const qI = this.chunks.get((0, oI.d)(QI, lI, WI));
              if (!qI) continue;
              const XI = WI * MI,
                wI = Math.max(sI - XI, 0),
                EI = Math.min(TI - XI, MI),
                kI = qI.Nz,
                bI = qI.gameVoxels();
              for (let sI = Math.max(RI - AI, 0); sI < cI; sI++) {
                const RI = kI[sI];
                if (RI === IR || 0 !== eI[RI]) {
                  OI++;
                  for (let RI = Math.max(II - zI, 0); RI < JI; RI++) {
                    const II = WR(RI, sI, 0);
                    for (let WI = wI; WI < EI; WI++) {
                      const QI = bI[II + WI];
                      0 !== eI[QI] && gI.push(zI + RI, AI + sI, XI + WI, QI)
                    }
                  }
                }
              }
            }
          }
        }
        return OI
      }
      columnTops(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        (0, aI.c)(((II, RI, sI) => {
          var WI;
          return null !== (WI = this.chunks.get((0, oI.d)(II, RI, sI))) && void 0 !== WI ? WI : null
        }), IR, II, RI, sI, WI, QI, TI, eI, gI, MI)
      }
      dataCleared(II, RI, sI) {
        var WI;
        const QI = Math.floor(II),
          TI = Math.floor(RI),
          eI = Math.floor(sI);
        return !0 === (null === (WI = this.chunkAt(QI, TI, eI)) || void 0 === WI ? void 0 : WI.dataCleared(OR(QI, TI, eI)))
      }
      isWalkThrough(II) {
        if (!Number.isInteger(II) || II < 0 || II > 65535) return !1;
        const RI = this.walkWords(),
          sI = II >>> 5;
        return sI < RI.length && 1 === (RI[sI] >>> (31 & II) & 1)
      }
      walkWords() {
        const II = this.memory().buffer;
        var RI;
        II !== this.walkBuffer && (this.walkBuffer = II, this.walk = null !== (RI = (0, zI.u)(Uint32Array, II, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== RI ? RI : MR);
        return this.walk
      }
      chunkAt(II, RI, sI) {
        if ((0 | II) !== II || (0 | RI) !== RI || (0 | sI) !== sI) return;
        const WI = (0, oI.d)(II >> yI, RI >> yI, sI >> yI);
        return WI !== this.lastKey && (this.lastKey = WI, this.lastChunk = this.chunks.get(WI)), this.lastChunk
      }
    }
    var AR = sI(41709),
      cR = sI(40977),
      zR = sI(41391),
      JR = sI(39498),
      qR = sI(39809),
      XR = sI(36537),
      wR = sI(42335),
      ER = sI(42343),
      kR = sI(237);
    const bR = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      xR = [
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
      SR = xR.map((II => {
        let [RI] = II;
        return RI
      })),
      HR = Uint8Array.from(xR, (II => {
        let [, RI] = II;
        return RI
      })),
      pR = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      vR = 8,
      KR = [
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
    var rR = sI(39450),
      dR = sI(39464),
      jR = sI(4371),
      nR = sI(39494),
      ZR = sI(42191),
      LR = sI(39461),
      CR = sI(299);
    class FR {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CR.e;
        this.sound = II, this.onError = RI, this.idle = sI, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = II => {
          this.cancelIdle = null;
          try {
            if (II.timeRemaining() >= 1) {
              let II = this.queue.shift();
              for (; void 0 !== II && !this.load(II);) II = this.queue.shift()
            }
          } catch (RI) {
            this.onError(RI)
          } finally {
            this.schedule()
          }
        }
      }
      preload(II) {
        const RI = [...II].sort(((II, RI) => II - RI));
        for (const sI of RI) this.asked.has(sI) || (this.asked.add(sI), this.queue.push(sI));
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
        const RI = this.sound(II, !1),
          sI = this.sound(II, !0),
          [WI, QI] = "unloaded" === RI.state() && "unloaded" !== sI.state() ? [sI, RI] : [RI, sI],
          TI = this.gen,
          eI = () => {
            try {
              TI === this.gen && "unloaded" === QI.state() && QI.load()
            } catch (II) {
              this.onError(II)
            }
          },
          gI = WI.state();
        return "unloaded" === gI ? (WI.once("load", eI), WI.load(), !0) : "unloaded" === QI.state() && ("loading" === gI ? (WI.once("load", eI), !1) : (QI.load(), !0))
      }
    }
    var iR = sI(44345);

    function mR(II) {
      var RI;
      const sI = function(II) {
        let RI = 0,
          sI = SR.length;
        for (; RI < sI;) {
          const WI = RI + sI >>> 1;
          SR[WI] < II ? RI = WI + 1 : sI = WI
        }
        return RI
      }(II);
      if ("" === II || null === (RI = SR[sI]) || void 0 === RI || !RI.startsWith(II)) return null;
      if (SR[sI] === II) return [sI, 1];
      let WI = sI + 1;
      for (; WI < SR.length && SR[WI].startsWith(II);) WI++;
      return [sI, WI - sI]
    }

    function VR(II) {
      let [RI, sI] = II, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === sI ? RI : RI + Math.floor(WI() * sI)
    }

    function DR(II) {
      for (const RI of KR)
        if (RI[0] <= II && II < RI[0] + RI[1]) return RI;
      return null
    }

    function BR(II) {
      const RI = [];
      for (const sI of II) {
        const II = mR(sI);
        if (null !== II)
          for (let sI = II[0]; sI < II[0] + II[1]; sI++) RI.push(sI)
      }
      return RI
    }

    function tR(II) {
      const RI = [];
      for (let sI = 0; sI < HR.length; sI++) HR[sI] === II && RI.push(sI);
      return RI
    }
    const fR = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      YR = kR.i.gw * kR.i.playerEyeToHeightRatio,
      UR = [0, 0, -1, 0, 1, 0],
      GR = bR.indexOf("note");

    function uR(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }
    class NR {
      constructor(II, RI, sI, WI, QI) {
        this.group = II, this.loudness = RI, this.startMs = sI, this.howl = WI, this.host = QI, this.id = 0, this.direct = !1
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
    class aR {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          WI = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = II, this.listener = RI, this.now = sI, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new LR.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: II => this.aliveVoice(II),
          started: II => this.started.has(II),
          drop: II => {
            var RI;
            null === (RI = this.live.get(II)) || void 0 === RI || RI.howl.stop(II), this.forget(II)
          }
        }, this.handlers = {
          playSound: (II, RI, sI, WI, QI, TI, eI, gI, MI) => {
            if (WI >= SR.length) return;
            const OI = 0 !== (QI & JI.Ld.Loop);
            (0, jR.w)("audio") && SR[WI].startsWith("water") && (0, jR.o)("audio", `water: play ${SR[WI]} volume ${eI.toFixed(2)}${OI?" loop":""}${QI&JI.Ld.TwoD?"":" spatial (not the local player's)"}`), QI & JI.Ld.TwoD ? this.start(WI, !1, eI, TI, gI, OI, DR(WI)) : this.startSpatial(WI, eI, TI, gI, OI, II, RI, sI, MI, this.earDistSq(II, RI, sI), DR(WI))
          },
          soundPos: (II, RI, sI, WI) => {
            const QI = this.core.get(WI);
            var TI;
            void 0 !== QI && (null === (TI = this.live.get(QI)) || void 0 === TI || TI.howl.pos(sI, RI, II, QI))
          },
          soundSet: (II, RI, sI, WI) => {
            const QI = this.core.get(II),
              TI = void 0 === QI ? void 0 : this.live.get(QI);
            void 0 !== QI && TI && (this.setRel(QI, RI), TI.rate = sI, TI.howl.rate(sI, QI), TI.spatial && TI.howl.pannerAttr({
              refDistance: WI
            }, QI))
          },
          soundFade: (II, RI, sI, WI) => {
            const QI = this.core.get(II);
            void 0 !== QI && this.fade(QI, RI, sI, 0 !== (WI & JI.Kd.StopAfter))
          },
          soundStop: II => {
            const RI = this.core.get(II);
            var sI;
            void 0 !== RI && (null === (sI = this.live.get(RI)) || void 0 === sI || sI.howl.stop(RI), this.forget(RI))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new FR(((II, RI) => this.howl(II, RI)), (II => {
          this.errors++, console.error("Audio preload failed", II)
        }), WI)
      }
      preload(II) {
        this.loader.preload(II)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let II = 0; II < SR.length; II++) {
          if (dR.b.has(bR[HR[II]])) continue;
          const RI = [];
          for (const sI of [!1, !0]) {
            const WI = oR(II, sI),
              QI = this.howls.get(WI);
            void 0 !== QI && "loading" !== QI.state() && RI.push({
              key: WI,
              howl: QI
            })
          }
          if (RI.some((II => {
              let {
                howl: RI
              } = II;
              return "loaded" === RI.state()
            })))
            for (const {
                key: II,
                howl: sI
              }
              of RI) this.howls.delete(II), "loaded" === sI.state() ? (0, rR.e)(sI) : sI.unload()
        }
      }
      onAudioEvent(II, RI, sI, WI) {
        if (II < JI.n.PlaySound || II > JI.n.SoundReset) return !1;
        try {
          return (0, JI.Ud)(II, RI, sI, WI, this.handlers)
        } catch (QI) {
          return this.errors++, console.error("Audio event failed", QI), !0
        }
      }
      applyListener(II) {
        const RI = 0 !== JI.q.underwater(II, 0);
        RI !== this.underwater && (this.underwater = RI, this.listener.muffle(RI));
        const sI = 0 !== JI.q.waterNear(II, 0);
        if (sI !== this.waterNear && (this.waterNear = sI, sI)) try {
          for (const II of BR([ZR.b])) {
            const RI = this.howl(II, !1);
            "unloaded" === RI.state() && RI.load()
          }
        } catch (TI) {
          this.errors++, console.error("Audio preload failed", TI)
        }
        const WI = this.nextPose;
        for (let eI = 0; eI < 3; eI++) WI[2 - eI] = JI.q.listener(II, 0, eI), WI[5 - eI] = JI.q.forward(II, 0, eI), WI[8 - eI] = JI.q.up(II, 0, eI);
        0 === WI[3] && 0 === WI[4] && 0 === WI[5] && WI.set(this.posed ? this.pose.subarray(3) : UR, 3);
        for (let eI = 0; eI < 9; eI++)
          if (!Number.isFinite(WI[eI])) return;
        const QI = this.pose;
        if (this.posed) {
          let II = !0;
          for (let RI = 0; RI < 9 && II; RI++) II = WI[RI] === QI[RI];
          if (II) return
        }
        this.listener.apply(WI) && (QI.set(WI), this.posed = !0)
      }
      playGame(II, RI, sI, WI, QI, TI, eI) {
        const gI = mR(II);
        if (null === gI) return iR.d;
        const MI = VR(gI),
          OI = gI[1] > 1 ? gI : null;
        if (!sI) {
          const {
            howl: II,
            id: sI
          } = this.start(MI, !1, RI, 0, 1, eI, OI);
          return this.gameSound(II, sI, !1)
        }
        const lI = sI[0],
          AI = sI[1] + YR,
          cI = sI[2];
        if (!Number.isFinite(lI) || !Number.isFinite(AI) || !Number.isFinite(cI)) return iR.d;
        let zI;
        if (WI) {
          const II = lI - WI[0],
            RI = AI - WI[1],
            sI = cI - WI[2];
          if (zI = II * II + RI * RI + sI * sI, zI > QI * QI) return iR.d
        } else zI = this.earDistSq(lI, AI, cI);
        const JI = this.startSpatial(MI, RI, 0, 1, eI, lI, AI, cI, TI, zI, OI);
        return JI ? this.gameSound(JI.howl, JI.id, !0) : iR.d
      }
      setMaster(II, RI) {
        this.level = uR(II);
        const sI = RI ? this.level : 0;
        if (sI !== this.master) {
          this.master = sI;
          for (const [II, RI] of this.live) RI.fadeMs = 0, RI.gain = RI.rel * this.master, RI.howl.volume(RI.gain, II)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const RI of [...this.core.values()]) {
          var II;
          null === (II = this.live.get(RI)) || void 0 === II || II.howl.stop(RI)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [II, RI] of [...this.live]) RI.howl.stop(II), this.forget(II);
        this.core.clear()
      }
      gameSound(II, RI, sI) {
        const WI = {
          stop: () => (this.live.has(RI) && II.stop(RI), WI),
          fade: (II, sI, QI) => {
            var TI, eI;
            const gI = this.level > 0 ? sI / this.level : sI > 0 && null !== (TI = null === (eI = this.live.get(RI)) || void 0 === eI ? void 0 : eI.rel) && void 0 !== TI ? TI : 0;
            return this.fade(RI, gI, QI, !1), WI
          },
          rate: sI => {
            const QI = this.live.get(RI);
            return QI && (QI.rate = function(II) {
              return II > 0 && II < 1 / 0 ? II : 1
            }(sI), II.rate(QI.rate, RI)), WI
          },
          getVolume: () => {
            var II, sI;
            return (null !== (II = null === (sI = this.live.get(RI)) || void 0 === sI ? void 0 : sI.rel) && void 0 !== II ? II : 0) * this.level
          },
          getRelativeVolume: () => {
            var II, sI;
            return null !== (II = null === (sI = this.live.get(RI)) || void 0 === sI ? void 0 : sI.rel) && void 0 !== II ? II : 0
          },
          setRelativeVolume: II => (this.setRel(RI, II), WI),
          setPannerAttr: QI => {
            if (sI && this.live.has(RI)) {
              const sI = {
                ...fR,
                refDistance: JR.g
              };
              for (const [II, RI] of Object.entries(QI)) "number" !== typeof RI && "string" !== typeof RI || (sI[II] = RI);
              II.pannerAttr({
                coneOuterAngle: sI.coneOuterAngle
              }, RI), II.pannerAttr(sI, RI)
            }
            return WI
          },
          setPosition: QI => (sI && this.live.has(RI) && Number.isFinite(QI[0] + QI[1] + QI[2]) && II.pos(QI[2], QI[1], QI[0], RI), WI)
        };
        return WI
      }
      startSpatial(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        const AI = this.howl(II, !0);
        let cI = null;
        if (!QI) {
          if (this.failed.has(AI)) return null;
          const sI = HR[II] === GR ? null : (0, LR.f)(SR[II]),
            WI = (0, LR.e)(uR(RI), Math.sqrt(OI), MI);
          if (cI = new NR(sI, WI, this.now(), AI, this.voiceHost), !this.voices.admit(cI)) return null
        }
        const zI = this.start(II, !0, RI, sI, WI, QI, lI);
        return cI && (cI.id = zI.id, cI.direct = "loaded" === AI.state() && !AI._playLock), AI.pannerAttr({
          coneOuterAngle: 360
        }, zI.id), AI.pannerAttr({
          ...fR,
          refDistance: MI
        }, zI.id), AI.pos(gI, eI, TI, zI.id), !QI && this.posed && (0, nR.i)() && (0, nR.f)(bR[HR[II]], SR[II], TI - this.pose[2], gI - this.pose[0]), zI
      }
      aliveVoice(II) {
        const RI = this.live.get(II);
        if (!RI) return;
        const sI = RI.howl._soundById(II);
        if (sI && !sI._ended) return RI;
        this.forget(II)
      }
      earDistSq(II, RI, sI) {
        if (!this.posed) return 0;
        const WI = II - this.pose[2],
          QI = RI - this.pose[1],
          TI = sI - this.pose[0];
        return WI * WI + QI * QI + TI * TI
      }
      start(II, RI, sI, WI, QI, TI, eI) {
        const gI = uR(sI),
          MI = this.howl(II, RI);
        "unloaded" === MI.state() && (MI.load(), null !== eI && this.loadPick(eI, RI));
        const OI = MI.play(rR.c),
          lI = gI * this.master;
        return MI.volume(lI, OI), this.live.set(OI, {
          howl: MI,
          rel: gI,
          gain: lI,
          fadeFrom: lI,
          fadeAt: 0,
          fadeMs: 0,
          rate: QI,
          handle: WI,
          spatial: RI,
          stopTimer: void 0
        }), 0 !== WI && this.core.set(WI, OI), 1 !== QI && MI.rate(QI, OI), TI && MI.loop(!0, OI), {
          howl: MI,
          id: OI
        }
      }
      loadPick(II, RI) {
        let [sI, WI] = II;
        for (let TI = sI; TI < sI + WI; TI++) {
          var QI;
          const II = this.howl(TI, RI);
          "unloaded" === II.state() && "loading" !== (null === (QI = this.howls.get(oR(TI, !RI))) || void 0 === QI ? void 0 : QI.state()) && II.load()
        }
      }
      howl(II, RI) {
        const sI = oR(II, RI);
        let WI = this.howls.get(sI);
        if (!WI) {
          const QI = this.createHowl(SR[II], RI);
          QI.on("end", (II => {
            QI.loop(II) || this.forget(II)
          })), QI.on("stop", (II => {
            this.forget(II)
          })), QI.on("play", (II => {
            this.live.has(II) && this.started.add(II)
          })), QI.on("loaderror", (II => {
            if ("loaded" !== QI.state()) {
              this.failed.add(QI);
              for (const [II, RI] of this.live) RI.howl === QI && this.forget(II)
            } else "number" === typeof II && this.forget(II)
          })), this.howls.set(sI, QI), WI = QI
        }
        return WI
      }
      setRel(II, RI) {
        const sI = this.live.get(II);
        sI && (PR(sI), sI.fadeMs = 0, sI.rel = uR(RI), sI.gain = sI.rel * this.master, sI.howl.volume(sI.gain, II))
      }
      fade(II, RI, sI, WI) {
        const QI = this.live.get(II);
        if (!QI) return;
        PR(QI);
        const {
          howl: TI
        } = QI, eI = this.gainNow(QI);
        QI.rel = uR(RI), QI.gain = QI.rel * this.master;
        const gI = sI > 0 ? Math.min(sI, 65535) : 0,
          MI = 0 === gI || eI === QI.gain;
        QI.fadeMs = MI ? 0 : gI, MI ? TI.volume(QI.gain, II) : (QI.fadeFrom = eI, QI.fadeAt = this.now(), TI.fade(eI, QI.gain, gI, II)), WI && (MI ? TI.stop(II) : QI.stopTimer = setTimeout((() => {
          QI.stopTimer = void 0, TI.stop(II)
        }), gI))
      }
      gainNow(II) {
        if (II.fadeMs > 0) {
          const RI = (this.now() - II.fadeAt) / II.fadeMs;
          if (RI < 1) return II.fadeFrom + (II.gain - II.fadeFrom) * Math.max(0, RI);
          II.fadeMs = 0
        }
        return II.gain
      }
      forget(II) {
        this.started.delete(II);
        const RI = this.live.get(II);
        RI && (PR(RI), this.live.delete(II), 0 !== RI.handle && this.core.get(RI.handle) === II && this.core.delete(RI.handle))
      }
    }

    function oR(II, RI) {
      return 2 * II + (RI ? 1 : 0)
    }

    function PR(II) {
      void 0 !== II.stopTimer && (clearTimeout(II.stopTimer), II.stopTimer = void 0)
    }
    var yR = sI(44225),
      hR = sI(42345);
    class Is {
      constructor(II, RI, sI, WI) {
        this.key = II, this.model = RI, this.host = WI, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.wMI = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.pJ = !1, this.capacity = Math.max(1, Math.ceil(sI)), this.records = new Float32Array(this.capacity * AR.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * JI.Zb.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(WI.cmd())
      }
      setOrigin(II, RI, sI) {
        this.origin[0] = II, this.origin[1] = RI, this.origin[2] = sI
      }
      markDirty(II) {
        !this.pJ && II >= 0 && II < this.capacity && II < JI.Zb.Max && this.YJ(II, II + 1)
      }
      commit(II) {
        if (this.pJ) return;
        (II = Math.min(Math.max(Math.floor(II), 0), this.capacity, JI.Zb.Max)) > this.count && this.YJ(this.count, II), this.count = II;
        const {
          origin: RI,
          sentOrigin: sI,
          dirtyList: WI
        } = this, QI = this.wMI !== II, TI = sI[0] !== RI[0] || sI[1] !== RI[1] || sI[2] !== RI[2];
        if (0 === WI.length && !QI && !TI) return;
        const eI = this.host.cmd();
        if (!eI || !this.make(eI)) return;
        const gI = WI.length,
          {
            records: MI,
            tailView: OI
          } = this;
        for (let lI = 0; lI < gI; lI++) {
          const II = WI[lI],
            RI = II * AR.e,
            sI = lI * JI.Zb.Bytes,
            QI = 0 !== MI[RI + AR.i] ? JI.Zb.Hidden : 0;
          OI.setUint32(sI, (II | QI) >>> 0, !0), OI.setFloat32(sI + 4, MI[RI], !0), OI.setFloat32(sI + 8, MI[RI + 1], !0), OI.setFloat32(sI + 12, MI[RI + 2], !0)
        }
        if ((0, JI.Ee)(eI, 0, this.key, II, RI, gI, this.tailOf(gI))) {
          for (let II = 0; II < gI; II++) this.isDirty[WI[II]] = 0;
          WI.length = 0, this.wMI = II, sI[0] = RI[0], sI[1] = RI[1], sI[2] = RI[2]
        }
      }
      grow(II) {
        (II = Math.ceil(II)) <= this.capacity || this.pJ || (this.records = (0, hR.b)(this.records, new Float32Array(II * AR.e)), this.isDirty = (0, hR.b)(this.isDirty, new Uint8Array(II)), this.tail = new Uint8Array(II * JI.Zb.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = II)
      }
      dispose() {
        this.pJ || (this.pJ = !0, this.host.pJ(this, this.made ? this.key : null))
      }
      make(II) {
        if (!this.made && II) {
          const {
            item: RI,
            scale: sI,
            yaw: WI
          } = this.model;
          this.made = (0, JI.Ie)(II, 0, this.key, RI, sI, WI)
        }
        return this.made
      }
      tailOf(II) {
        const RI = II * JI.Zb.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === RI || (this.tailCut = this.tail.subarray(0, RI)), this.tailCut
      }
      YJ(II, RI) {
        const {
          dirtyList: sI,
          isDirty: WI
        } = this;
        for (let QI = II; QI < RI; QI++) 0 === WI[QI] && (WI[QI] = 1, sI.push(QI))
      }
    }
    var Rs = sI(735),
      ss = sI(45508);
    const Ws = new TextEncoder,
      Qs = new Uint8Array(0),
      Ts = [0, 0, 0];
    class es {
      constructor(II, RI) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: II,
          serverId: RI,
          owes: II => {
            this.owing.add(II)
          },
          settled: (II, RI) => {
            this.owing.delete(II), RI && this.live.delete(II)
          }
        }
      }
      create(II, RI) {
        return sI = II, Rs.j.includes(sI) ? this.add({
          lifeform: lI.m.indexOf(II)
        }, RI) : null;
        var sI
      }
      createCosmetic(II, RI) {
        const sI = ss.COSMETIC_MODEL_KEYS.get(II);
        return void 0 === sI ? null : this.add({
          attachment: sI
        }, RI)
      }
      add(II, RI) {
        const sI = new gs(++this.keys, II, RI, this.host);
        return this.live.add(sI), sI
      }
      disposeAll() {
        for (const II of [...this.live]) II.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const II = this.host.cmd();
        for (const RI of this.owing)
          if (!RI.sync(II)) return
      }
    }
    class gs {
      constructor(II, RI, sI, WI) {
        this.key = II, this.source = RI, this.scale = sI, this.host = WI, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Qs, this.perch = null, this.owed = 1, this.pJ = !1, this.sync()
      }
      setPose(II, RI) {
        this.pJ || (this.feet[0] = II[0], this.feet[1] = II[1], this.feet[2] = II[2], this.yaw = RI, this.owed |= 2, this.sync())
      }
      setVisible(II) {
        this.pJ || II === this.visible || (this.visible = II, this.owed |= 4, this.sync())
      }
      setClip(II) {
        this.pJ || II === this.clip || (this.clip = II, this.clipBytes = null === II ? Qs : Ws.encode(II), this.owed |= 16, this.sync())
      }
      setPerch(II) {
        this.pJ || (this.perch = II, this.owed |= 32, this.sync())
      }
      dispose() {
        this.pJ || (this.pJ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(II) ? (this.host.settled(this, this.pJ), !0) : (this.host.owes(this), !1)
      }
      write(II) {
        if (!II) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, JI.Re)(II, 0, this.key, this.source.lifeform, this.scale) : (0, JI.fe)(II, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: RI,
          perch: sI
        } = this, WI = (2 & RI ? JI.zc.Pose : 0) | (4 & RI ? JI.zc.Visible : 0) | (16 & RI ? JI.zc.Clip : 0) | (32 & RI ? JI.zc.Perch : 0);
        if (0 !== WI) {
          var QI, TI;
          if (!(0, JI.Oe)(II, 0, this.key, WI, this.visible ? 1 : 0, sI ? 1 : 0, this.feet, this.yaw, sI ? this.host.serverId(sI.rI) : 0, null !== (QI = null === sI || void 0 === sI ? void 0 : sI.offset) && void 0 !== QI ? QI : Ts, null !== (TI = null === sI || void 0 === sI ? void 0 : sI.yaw) && void 0 !== TI ? TI : 0, 16 & RI ? this.clipBytes : Qs)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, JI.Ke)(II, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Ms = sI(44450);

    function Os(II, RI, sI, WI) {
      return (0, Ms.b)(), (0, JI.Cf)(II, RI, sI, WI)
    }
    var ls = sI(44210),
      As = sI(44463);
    const cs = [0, 0, 0],
      zs = [0, 0, 0],
      qs = [0, 0, 0],
      Xs = [0, 0, 0],
      ws = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Es = [0, 0, 0],
      ks = [0, 0],
      bs = [1, 1, 1],
      xs = 1 / 3;
    const Ss = cR.i;

    function Hs(II) {
      const RI = cR.e[II],
        sI = RI && cR.i[RI.mainMultiblock];
      return sI && {
        main: sI,
        x: RI.compX,
        y: RI.compY,
        z: RI.compZ
      }
    }

    function ps(II) {
      if (null === II || void 0 === II) return JI.Ec;
      const RI = +II;
      return Number.isInteger(RI) && RI >= -2147483648 && RI <= 2147483647 && String(RI) === String(II) ? RI : JI.Ec
    }

    function vs(II, RI, sI) {
      return (0, JI.Jf)(II, 0, RI, null !== sI && void 0 !== sI ? sI : Number.NaN)
    }
    class Ks {
      constructor(II) {
        this.deps = II, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new es((() => this.deps.cmd()), ps), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new wR.c((II => {
          const RI = this.deps.sendCmd();
          null !== RI && Os(RI, 0, ls.d.GameCodeMessage, (0, DI.h)((0, ls.C)(II)))
        }), (() => this.deps.connectionSuspended()), wR.d), this.poolHost = {
          cmd: () => this.deps.cmd(),
          pJ: (II, RI) => {
            this.livePools.delete(II), null !== RI && (this.owedFrees.push(RI), this.flushOwed())
          }
        }, this.api = II.api, this.live = II.live, this.chunks = II.chunks, this.items = II.items, this.tables = II.tables
      }
      isLocal(II) {
        return null !== II && void 0 !== II && +II === this.api.localId
      }
      assertLocal(II, RI) {
        if (!this.isLocal(II)) throw new Error(`Attempted to ${RI} for a player that is not the local player`)
      }
      Fk(II) {
        const RI = this.api.Fk(II);
        if (!RI) throw new Error(`Entity ${II} has no replicated position`);
        return RI
      }
      checkValid(II) {
        return !!this.deps.isSessionLive() && (null === II || void 0 === II || this.api.checkValid(II))
      }
      isAlive(II) {
        return !1 !== this.api.isAlive(II)
      }
      getItemStat(II, RI, sI) {
        return this.isLocal(II) || null !== II && "Player" === this.api.getEntityType(II) ? this.tables.getItemStat(RI, sI) : this.tables.getDefaultItemStat(RI, sI)
      }
      getClientOption(II, RI) {
        return this.assertLocal(II, "get a client option"), this.tables.getClientOption(RI)
      }
      openShop(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(II, "open shop"), eI.m.QA("showShopFromServer", {
          toggle: RI,
          LW: sI
        }, !0)
      }
      sendMessage(II, RI, sI) {
        this.assertLocal(II, "send a message");
        const WI = "string" === typeof RI ? [{
          str: RI,
          style: sI
        }] : RI;
        eI.m.QA("chat", {
          content: WI
        }, !0)
      }
      getEntityType(II) {
        return this.api.getEntityType(II)
      }
      getEntityName(II) {
        const RI = ps(II);
        return RI === JI.Ec ? void 0 : (0, yR.e)(this.api, RI)
      }
      hasEffect(II, RI) {
        const sI = ps(II);
        return sI !== JI.Ec && (0, yR.d)(this.api, sI, RI)
      }
      getMetaInfo(II) {
        return this.tables.getMetaInfo(II)
      }
      getPlayerDbId(II) {
        return this.assertLocal(II, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(II, RI, sI) {
        if (!this.chunks.dataCleared(II, RI, sI)) return (0, yR.c)(this.api, II, RI, sI)
      }
      BX(II, RI, sI, WI) {
        this.setBlockId(II, RI, sI, this.tables.getItemId(WI))
      }
      setOtherEntitySetting(II, RI, sI, WI) {
        if (!this.isLocal(II)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(JI.Qc, sI)) throw new Error(`Unknown other-entity setting ${sI}`);
        const QI = JI.Qc[sI],
          TI = ps(RI);
        if (TI === JI.Ec || !this.deps.beforeWrite()) return;
        const eI = (0, DI.h)(WI);
        if (eI.length > 16384) throw new Error(`The other-entity setting ${sI}'s value is over 16384 bytes`);
        const gI = this.api.memoryView(Uint8Array, this.api.scratch(), eI.length, "set_other_entity_setting's value");
        gI && (gI.set(eI), this.api.queries.setOtherEntitySetting(TI, QI, eI.length))
      }
      getPositionView(II) {
        return this.live.position(+II)
      }
      readDrawnPosition(II, RI) {
        return this.api.readDrawnPosition(ps(II), RI)
      }
      getDrawnHeading(II) {
        const RI = this.drawnEntity(II);
        if (!RI) return null;
        if (1 === JI.hb.headingIsDrawn(RI, 0)) return JI.hb.heading(RI, 0);
        const sI = this.api.apiView;
        return this.isLocal(II) && 0 === (JI.p.playerFlags(sI, 0) & JI.od.FreeCam) ? JI.p.heading(sI, 0) : null
      }
      getDrawnEyeHeight(II) {
        const RI = this.drawnEntity(II),
          sI = RI ? JI.hb.eyeHeight(RI, 0) : 0;
        return sI > 0 ? sI : null
      }
      isArmourPartWorn(II, RI) {
        const sI = this.drawnEntity(II);
        return null !== sI && 0 !== (JI.hb.armourWorn(sI, 0) & 1 << lI.e.indexOf(RI))
      }
      drawnEntity(II) {
        const RI = ps(II);
        return RI === JI.Ec || this.api.queries.directorEntity(RI) < JI.hb.BYTES ? null : this.api.scratchData(JI.hb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(II) {
        const RI = ps(II);
        return RI !== JI.Ec && 1 === this.api.queries.entityDrawn(RI)
      }
      getPlayerIds() {
        return As.i.ids()
      }
      getPlayerCosmetics(II) {
        var RI;
        return null !== (RI = (0, As.m)(II)) && void 0 !== RI ? RI : null
      }
      getLocalPlayerMovement() {
        const II = JI.p.playerFlags(this.api.apiView, 0);
        return 0 === (II & JI.od.Replay) && this.api.readDrawnPosition(this.api.localId, qs) ? {
          onGround: 0 !== (II & JI.od.OnGround),
          jumpHeld: 0 !== (II & JI.od.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, zR.v)(this.deps.localPhysicsType())
      }
      VQI(II) {
        return this.isLocal(II) ? this.items.GO() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var II, RI;
        return "Gun" === (null === (II = this.aliveHeld()) || void 0 === II || null === (RI = II.typeObj) || void 0 === RI ? void 0 : RI.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.GO()
      }
      isCrosshairShown() {
        var II, RI;
        const sI = (0, qR.e)(WI.b.get("crosshairGameView"), WI.b.get("crosshairShownOverride"));
        if (null !== sI) return sI;
        const QI = null === (II = this.aliveHeld()) || void 0 === II ? void 0 : II.typeObj,
          TI = "Gun" === (null === QI || void 0 === QI ? void 0 : QI.type),
          eI = TI || !0 === (null === QI || void 0 === QI ? void 0 : QI.showsAimingUi),
          gI = 0 === (JI.p.playerFlags(this.api.apiView, 0) & JI.od.ZoomFirstPerson),
          MI = null !== (RI = this.tables.getClientOption("gunshotOrigin")) && void 0 !== RI ? RI : null;
        return (0, qR.j)({
          gun: TI,
          aimable: eI
        }, gI, (0, XR.d)(), MI)
      }
      setCrosshairShown(II) {
        WI.b.set({
          crosshairShownOverride: II
        })
      }
      getInventoryFreeSlotCount(II) {
        return this.isLocal(II) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(II) {
        return this.isLocal(II) ? this.items.selectedSlot : null
      }
      getItemSlot(II, RI) {
        return this.isLocal(II) ? this.items.slot(RI) : null
      }
      swapInventorySlots(II, RI) {
        return this.items.swap(II, RI)
      }
      isPlayerCrouching(II) {
        if (this.isLocal(II)) return 0 !== (JI.p.playerFlags(this.api.apiView, 0) & JI.od.Crouching);
        const RI = ps(II);
        return RI !== JI.Ec && 1 === this.api.queries.entityCrouching(RI)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (JI.p.playerFlags(this.api.apiView, 0) & JI.od.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.EWI()
      }
      getActionRay() {
        const II = this.api.apiView;
        for (let RI = 0; RI < 3; RI++) ws.origin[RI] = JI.p.FWI(II, 0, RI), ws.direction[RI] = JI.p.actionDir(II, 0, RI);
        return ws
      }
      canModifyBlockAt(II, RI, sI) {
        return 1 === this.api.queries.canModify(II, RI, sI)
      }
      isSolidToPlayerBlockId(II) {
        return this.tables.isSolidBlockId(II) && !this.chunks.isWalkThrough(II)
      }
      blockNameToBlockId(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(II, RI)
      }
      blockIdToBlockName(II) {
        return this.tables.nameOfId(II)
      }
      TQI(II, RI, sI, WI, QI) {
        return 1 === this.api.queries.terrainBlocked(WI, II, RI, sI, ps(null !== QI && void 0 !== QI ? QI : null))
      }
      getChunkVersion(II, RI, sI) {
        return this.chunks.version(II, RI, sI)
      }
      scanBlocks(II, RI, sI, WI, QI, TI, eI, gI) {
        return this.chunks.scan(II, RI, sI, WI, QI, TI, eI, gI)
      }
      readColumnTops(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        this.chunks.columnTops(II, RI, sI, WI, QI, TI, eI, gI, MI)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(II, RI, sI) {
        return this.chunks.isLoaded(II, RI, sI)
      }
      getBlockId(II, RI, sI) {
        return this.chunks.Hl(II, RI, sI)
      }
      playSound(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(II)) return null;
        const eI = this.playSoundFrom(RI, sI, QI, TI);
        return 1 === WI ? eI : eI.rate(WI)
      }
      preloadSounds(II) {
        var RI, sI;
        null === (RI = (sI = this.deps).preloadSounds) || void 0 === RI || RI.call(sI, II)
      }
      playSoundFrom(II, RI, sI, WI) {
        var QI, TI;
        const eI = this.deps.playSound;
        if (!eI) return iR.d;
        const gI = null === sI || void 0 === sI ? void 0 : sI.Ie,
          MI = null !== (QI = null === sI || void 0 === sI ? void 0 : sI.maxHearDist) && void 0 !== QI ? QI : JR.e,
          OI = null !== (TI = null === sI || void 0 === sI ? void 0 : sI.refDistance) && void 0 !== TI ? TI : JR.g;
        let lI = null;
        if (Array.isArray(gI)) cs[0] = gI[0], cs[1] = gI[1], cs[2] = gI[2], lI = cs;
        else if (void 0 !== gI && null !== gI) {
          const II = ps(gI);
          if (!this.api.isLocal(II)) {
            if (!this.api.readPosition(II, cs)) return iR.d;
            lI = cs
          }
        }
        return eI(II, RI, lI, lI && this.ear(), MI, OI, WI)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, zs)) zs[1] += YR;
        else {
          const II = this.api.apiView;
          if (0 === JI.p.viewProj(II, 0, 3) && 0 === JI.p.viewProj(II, 0, 7) && 0 === JI.p.viewProj(II, 0, 11)) return null;
          for (let RI = 0; RI < 3; RI++) zs[RI] = JI.p.eye(II, 0, RI)
        }
        return Number.isFinite(zs[0] + zs[1] + zs[2]) ? zs : null
      }
      setBlockId(II, RI, sI, WI) {
        if (!Number.isInteger(WI) || WI < 0 || WI > 65535) throw new Error(`Invalid block id ${WI}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(II, RI, sI)) return;
        const QI = Math.floor(II),
          TI = Math.floor(RI),
          eI = Math.floor(sI),
          gI = this.predictedCells(QI, TI, eI, WI);
        if (1 === this.api.queries.BX(QI, TI, eI, WI)) {
          for (let II = 0; II < gI.length; II += 5) this.chunks.setOverlay(gI[II], gI[II + 1], gI[II + 2], gI[II + 3], 1 === gI[II + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(II, RI) {
        return this.deps.particles.create(II, RI)
      }
      playParticleEffect(II) {
        this.deps.particles.playEffect(II)
      }
      burstParticlePreset(II, RI, sI) {
        this.deps.particles.burstPreset(II, RI, sI)
      }
      createGameMesh(II, RI, sI) {
        const WI = ++this.meshKeys,
          QI = this.deps.cmd();
        if (!QI) return WI;
        const {
          look: TI,
          colour: eI
        } = function(II) {
          switch (II.kind) {
            case void 0:
            case "flatEmissive":
              return II.onTop ? {
                look: JI.Lb.FlatOnTop,
                colour: [...II.rgb, II.alpha]
              } : II.opaque ? {
                look: JI.Lb.FlatOpaque,
                colour: [...II.rgb, 1]
              } : {
                look: JI.Lb.Flat,
                colour: [...II.rgb, II.alpha]
              };
            case "chevronPath":
              return {
                look: JI.Lb.Chevrons, colour: [...(0, ER.b)(II.colour), II.alpha]
              };
            case "furnaceFire":
              return {
                look: JI.Lb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(RI), gI = Math.floor(II.positions.length / 3), MI = function(II, RI) {
          const sI = Math.floor(II.positions.length / 3),
            WI = II.indices.length,
            QI = sI * (RI ? 5 : 3),
            TI = new Uint8Array(4 * (QI + WI)),
            eI = new DataView(TI.buffer);
          for (let OI = 0; OI < 3 * sI; OI++) eI.setFloat32(4 * OI, II.positions[OI], !0);
          if (RI) {
            var gI;
            const RI = null !== (gI = II.uvs) && void 0 !== gI ? gI : [];
            for (let II = 0; II < 2 * sI; II++) {
              var MI;
              eI.setFloat32(4 * (3 * sI + II), null !== (MI = RI[II]) && void 0 !== MI ? MI : 0, !0)
            }
          }
          for (let OI = 0; OI < WI; OI++) eI.setUint32(4 * (QI + OI), II.indices[OI], !0);
          return TI
        }(II, (0, AR.l)(RI));
        return (0, JI.re)(QI, 0, WI, TI, eI, sI, gI, II.indices.length, MI) && this.liveMeshes.add(WI), WI
      }
      setGameMesh(II, RI) {
        var sI;
        const WI = this.deps.cmd();
        if (!WI) return;
        let QI = 0;
        RI.anchor && (QI |= JI.Nb.Anchor, Es[0] = RI.anchor[0], Es[1] = RI.anchor[1], Es[2] = RI.anchor[2]), void 0 !== RI.visible && (QI |= JI.Nb.Visible), RI.uvOffset && (QI |= JI.Nb.UvOffset, ks[0] = RI.uvOffset[0], ks[1] = RI.uvOffset[1]);
        const TI = null !== (sI = RI.visibility) && void 0 !== sI ? sI : 1;
        void 0 !== RI.visibility && (QI |= JI.Nb.Visibility), RI.scale && (QI |= JI.Nb.Scale, bs[0] = RI.scale[0], bs[1] = RI.scale[1], bs[2] = RI.scale[2]), 0 !== QI && (0, JI.ye)(WI, 0, II, QI, RI.visible ? 1 : 0, Es, ks, TI, bs)
      }
      disposeGameMesh(II) {
        const RI = this.deps.cmd();
        RI && !(0, JI.ue)(RI, 0, II) || this.liveMeshes.delete(II)
      }
      hasPackModel(II) {
        var RI, sI, WI;
        return null !== (RI = null === (sI = (WI = this.deps).hasPackModel) || void 0 === sI ? void 0 : sI.call(WI, II)) && void 0 !== RI && RI
      }
      disposeGameOutput() {
        const II = II => {
          try {
            II()
          } catch (RI) {
            console.error("Error freeing client game output", RI)
          }
        };
        for (const RI of [...this.liveMeshes]) II((() => {
          this.disposeGameMesh(RI)
        }));
        for (const RI of [...this.livePools]) II((() => {
          RI.dispose()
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
      createInstancePool(II, RI) {
        const sI = this.tables.idOf(II.item);
        if (void 0 === sI) return null;
        const WI = new Is(++this.poolKeys, {
          item: sI,
          scale: II.scale,
          yaw: II.yaw
        }, RI, this.poolHost);
        return this.livePools.add(WI), WI
      }
      createMobModel(II, RI) {
        return this.mobModels.create(II, RI)
      }
      createCosmeticModel(II, RI) {
        return this.mobModels.createCosmetic(II, RI)
      }
      setRouteChevrons(II) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !II || 0 === II.cells.length) return;
        const RI = `${II.colour} ${II.alpha}`;
        RI !== this.routeLook && (this.routeLook = RI, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(II) {
          const [RI, sI, WI] = II[0].pos, QI = [], TI = [], eI = [];
          return II.forEach(((II, gI) => {
            let {
              pos: MI,
              way: [OI, lI]
            } = II;
            const AI = MI[0] - RI + .5,
              cI = MI[1] - sI + .04,
              zI = MI[2] - WI + .5,
              [JI, qI] = [.35 * -lI, .35 * OI],
              [XI, wI] = [gI * xs, (gI + 1) * xs],
              EI = QI.length / 3;
            QI.push(AI - .5 * OI + JI, cI, zI - .5 * lI + qI), QI.push(AI - .5 * OI - JI, cI, zI - .5 * lI - qI), QI.push(AI + .5 * OI + JI, cI, zI + .5 * lI + qI), QI.push(AI + .5 * OI - JI, cI, zI + .5 * lI - qI), TI.push(0, XI, 1, XI, 0, wI, 1, wI), eI.push(EI, EI + 1, EI + 2, EI + 1, EI + 3, EI + 2)
          })), {
            positions: QI,
            uvs: TI,
            indices: eI
          }
        }(II.cells), {
          kind: "chevronPath",
          colour: II.colour,
          alpha: II.alpha
        }, II.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(II) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(II, 250) / 1e3 * 1.2 * xs) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(II) {
        this.pendingStyle = II, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const II = this.owedFrees;
        if (0 === II.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const RI = this.deps.cmd();
        if (!RI) return II.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let sI = 0;
        for (; sI < II.length && (0, JI.Ge)(RI, 0, II[sI]);) sI++;
        II.splice(0, sI);
        const WI = this.pendingStyle;
        if (void 0 !== WI) {
          (WI ? (0, JI.Kf)(RI, 0, WI.width, WI.alpha, 1, WI.endAtSolidFace ? 1 : 0) : (0, JI.Kf)(RI, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const QI = this.pendingFar;
        void 0 !== QI && (0, JI.If)(RI, 0, null !== QI && void 0 !== QI ? QI : 0, null === QI ? 1 : 0) && (this.pendingFar = void 0);
        const TI = this.pendingTurn;
        void 0 !== TI && (0, JI._d)(RI, 0, TI.direction, TI.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(II, RI) {
        const sI = this.deps.cmd(),
          WI = ps(II);
        sI && WI !== JI.Ec && (0, JI.Sf)(sI, 0, WI, RI)
      }
      setFacingTolerance(II, RI) {
        const sI = this.deps.cmd(),
          WI = ps(II);
        sI && WI !== JI.Ec && vs(sI, WI, RI)
      }
      forEachEntity(II) {
        const {
          api: RI
        } = this;
        for (let sI = 0; sI < RI.idStr.length; sI++) {
          const WI = RI.idStr[sI];
          null === WI || xI(RI.kinds[sI]) || II(WI)
        }
      }
      getEntityInfo(II) {
        return this.deps.entityInfo.get(II)
      }
      isEntityInteractable(II) {
        const RI = ps(II);
        return RI !== JI.Ec && 1 === this.api.queries.entityInteractable(RI)
      }
      isLocalPlayer(II) {
        return this.isLocal(II)
      }
      getLineOwner(II) {
        var RI;
        const sI = null === (RI = this.deps.entityInfo.get(II)) || void 0 === RI ? void 0 : RI.meshOpts;
        if (!sI) return null;
        try {
          const {
            lineToEId: II
          } = JSON.parse(sI);
          return null !== II && void 0 !== II ? II : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const II = this.api.apiView;
        return Xs[0] = JI.p.eye(II, 0, 0), Xs[1] = JI.p.eye(II, 0, 1), Xs[2] = JI.p.eye(II, 0, 2), Xs
      }
      getCameraFar() {
        return JI.p.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(II) {
        null !== II && (this.farSet = !0), this.pendingFar = II, this.flushOwed()
      }
      turnCamera(II, RI) {
        this.writeTurn({
          direction: [II[0], II[1], II[2]],
          ms: RI
        })
      }
      writeTurn(II) {
        const RI = this.deps.cmd();
        this.pendingTurn = RI && !(0, JI._d)(RI, 0, II.direction, II.ms) ? II : void 0
      }
      clearPickupDelay(II) {
        const RI = this.deps.cmd(),
          sI = ps(II);
        RI && sI !== JI.Ec && (0, JI.ae)(RI, 0, sI)
      }
      sendChat(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const sI = this.deps.sendCmd();
        return null !== sI && Os(sI, 0, ls.d.Chat, (0, DI.h)((0, ls.q)({
          BM: II,
          tM: RI
        })))
      }
      sendMessageToServer(II, RI) {
        this.gameMessages.push(II, RI)
      }
      predictedCells(II, RI, sI, WI) {
        const QI = this.chunks,
          TI = [],
          eI = (II, RI, sI, WI, QI) => {
            TI.push(II, RI, sI, WI, this.tables.blockRootId(QI) === this.tables.blockRootId(WI) ? 0 : 1)
          },
          gI = QI.Hl(II, RI, sI),
          MI = Hs(gI);
        if (MI) {
          const [WI, TI, OI] = [II - MI.x, RI - MI.y, sI - MI.z], lI = Ss[QI.Hl(WI, TI, OI)], AI = null === lI || void 0 === lI ? void 0 : lI.positions.some((II => II.id === gI && II.x === MI.x && II.y === MI.y && II.z === MI.z));
          for (const II of (AI && lI ? lI : MI.main).positions) QI.Hl(WI + II.x, TI + II.y, OI + II.z) === II.id && eI(WI + II.x, TI + II.y, OI + II.z, 0, II.id)
        }
        const OI = Hs(WI);
        if (OI)
          for (const AI of OI.main.positions) {
            const [WI, TI, gI] = [II + AI.x - OI.x, RI + AI.y - OI.y, sI + AI.z - OI.z];
            eI(WI, TI, gI, AI.id, QI.Hl(WI, TI, gI))
          } else eI(II, RI, sI, WI, gI);
        const lI = this.tables;
        if ((0 !== lI.attachedTopOf(gI) || 0 !== lI.attachedTopOf(WI)) && QI.isLoaded(II, RI + 1, sI)) {
          let MI = QI.Hl(II, RI + 1, sI);
          for (let WI = 0; WI < TI.length; WI += 5) TI[WI] === II && TI[WI + 1] === RI + 1 && TI[WI + 2] === sI && (MI = TI[WI + 3]);
          const OI = this.attachedTopWrite(gI, WI, MI);
          void 0 !== OI && eI(II, RI + 1, sI, OI, MI)
        }
        return TI
      }
      attachedTopWrite(II, RI, sI) {
        const WI = this.tables,
          QI = WI.attachedTopOf(II),
          TI = WI.attachedTopOf(RI),
          eI = 0 !== QI && 0 !== sI && WI.blockRootId(sI) === WI.blockRootId(QI);
        return 0 !== QI && 0 !== TI && WI.blockRootId(II) === WI.blockRootId(RI) ? eI && sI !== TI ? TI : void 0 : 0 === TI || !eI && 0 !== sI ? eI ? 0 : void 0 : TI
      }
    }
    const rs = JI.Wb + JI.Xb * JI.ac.BYTES,
      ds = 2147483647,
      ns = new TextDecoder,
      Zs = new TextEncoder,
      Ls = Object.freeze({
        AO: 0,
        Kl: null,
        amountAddedToSlot: 0
      }),
      Cs = new Proxy({}, {
        get: () => () => JI.Oc
      });

    function Fs(II) {
      return Number.isInteger(II) && II >= 0 && II <= 65535
    }

    function is(II) {
      return Number.isInteger(II) && II >= 0 && II <= 4294967295
    }
    class ms {
      constructor(II) {
        this.deps = II, this.rT = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(JI.Xb), this.ids = new Uint16Array(JI.Xb), this.amounts = new Uint16Array(JI.Xb), this.attrRead = new Float64Array(JI.Xb).fill(-1), this.stale = new Uint16Array(JI.Xb), this.staleVersion = new Uint32Array(JI.Xb), this.instances = new Uint32Array(JI.Xb), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var RI;
        return Number.isInteger(II) && II >= 0 && II < this.len && 0 !== this.ids[II] && null !== (RI = this.facades[II]) && void 0 !== RI ? RI : null
      }
      GO() {
        return this.slot(this.selected)
      }
      playerItems() {
        const II = [];
        for (let RI = 0; RI < Math.min(JI.Wc, this.len); RI++) II.push(this.slot(RI));
        return II
      }
      freeSlots() {
        let II = 0;
        for (let RI = 0; RI < Math.min(JI.Wc - JI.j, this.len); RI++) 0 === this.ids[RI] && II++;
        return II
      }
      amountOf(II) {
        let RI = 0;
        for (let WI = 0; WI < Math.min(JI.Wc, this.len); WI++) {
          const QI = this.slot(WI);
          var sI;
          if ((null === QI || void 0 === QI ? void 0 : QI.name) === II) RI += null !== (sI = QI.amount) && void 0 !== sI ? sI : 1
        }
        return RI
      }
      instance(II) {
        var RI;
        return null !== (RI = this.instances[II]) && void 0 !== RI ? RI : 0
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
          for (const sI of [...this.listeners]) try {
            sI()
          } catch (RI) {
            II(RI)
          }
        }
      }
      chestOpened(II, RI, sI) {
        this.rT[0] = II, this.rT[1] = RI, this.rT[2] = sI, this.version++
      }
      refresh() {
        const II = this.deps.api.apiView,
          RI = JI.p.inventoryViewPtr(II, 0),
          sI = JI.p.inventoryVersion(II, 0),
          WI = JI.p.selectedSlot(II, 0);
        WI !== this.selected && (this.selected = WI, this.version++);
        const QI = JI.p.slotIcon(II, 0);
        if (QI !== this.slotIconId && (this.slotIconId = QI, this.iconChanged = !0), RI === this.viewPtr && sI === this.viewVersion) return;
        this.viewPtr = RI, this.viewVersion = sI;
        const TI = this.deps.api.memoryData(RI, rs, 4, "the inventory view"),
          eI = TI ? Math.min(TI.getUint32(0, !0), JI.Xb) : 0;
        eI !== this.len && (this.len = eI, this.version++);
        let gI = 0;
        for (let MI = 0; MI < JI.Xb; MI++) {
          const II = JI.Wb + MI * JI.ac.BYTES,
            RI = null !== TI && MI < eI ? JI.ac.item(TI, II) : 0;
          if (0 === RI || null === TI) {
            0 !== this.ids[MI] && (this.ids[MI] = 0, this.attrRead[MI] = -1, this.instances[MI]++, this.version++);
            continue
          }
          const sI = JI.ac.amount(TI, II),
            WI = JI.ac.attrVersion(TI, II);
          RI === this.ids[MI] && sI === this.amounts[MI] || this.fill(MI, RI, sI), WI !== this.attrRead[MI] && (this.stale[gI] = MI, this.staleVersion[gI] = WI, gI++)
        }
        gI > 0 && this.fetchAttributes(gI)
      }
      fill(II, RI, sI) {
        const {
          tables: WI
        } = this.deps, QI = RI !== this.ids[II];
        let TI = this.facades[II];
        TI || (TI = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[II] = TI), QI && (TI.name = WI.nameOfId(RI), TI.typeObj = WI.itemType(RI), TI.attributes = {
          customAttributes: {}
        }, this.attrRead[II] = -1, this.instances[II]++), TI.amount = 0 === sI ? null : sI, this.ids[II] = RI, this.amounts[II] = sI, this.version++
      }
      fetchAttributes(II) {
        const {
          api: RI,
          onError: sI
        } = this.deps, WI = RI.memoryView(Uint16Array, RI.scratch(), II, "item_attributes_batch's slots");
        if (!WI) return void this.markRead(II);
        WI.set(this.stale.subarray(0, II));
        const QI = RI.queries.itemAttributesBatch(II),
          TI = 4294967295 === QI ? null : RI.memoryData(RI.scratch(), QI, 4, "item_attributes_batch's answer");
        if (!TI) return void this.markRead(II);
        const eI = new Uint8Array(TI.buffer, TI.byteOffset, QI);
        for (let MI = 0; MI + 8 <= QI;) {
          const II = TI.getUint16(MI, !0),
            RI = TI.getUint32(MI + 4, !0),
            WI = eI.subarray(MI + 8, MI + 8 + RI);
          MI += 8 + (0, cI.Ge)(RI);
          const QI = this.facades[II];
          if (QI && 0 !== this.ids[II] && 0 !== RI) {
            try {
              QI.attributes = JSON.parse(ns.decode(WI))
            } catch (gI) {
              sI(gI)
            }
            this.version++
          }
        }
        this.markRead(II)
      }
      markRead(II) {
        for (let RI = 0; RI < II; RI++) this.attrRead[this.stale[RI]] = this.staleVersion[RI]
      }
      swap(II, RI) {
        return Fs(II) && Fs(RI) && this.settle(this.queries().invSwap(II, RI))
      }
      move(II, RI, sI) {
        return Fs(II) && Fs(RI) && is(sI) && this.settle(this.queries().invMove(II, RI, sI))
      }
      quickMove(II, RI, sI, WI) {
        var QI, TI;
        if (!Fs(II) || !Fs(RI) || !Fs(sI) || null !== WI && !is(WI)) return null;
        const eI = this.queries().invQuickMove(II, RI, sI, null === WI ? -1 : Math.min(WI, ds)),
          gI = eI === JI.Oc ? JI.Ab : null !== (QI = null === (TI = this.extras()) || void 0 === TI ? void 0 : TI[1]) && void 0 !== QI ? QI : JI.Ab;
        return this.settle(eI), gI === JI.Ab ? null : gI
      }
      remove(II, RI, sI) {
        return Fs(II) && is(RI) && this.settle(this.queries().invRemove(II, RI, sI ? 1 : 0))
      }
      selectSlot(II) {
        return Fs(II) && this.settle(this.queries().selectSlot(II))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(II, RI, sI) {
        if (!Fs(II) || !Number.isInteger(RI)) return !1;
        const [WI, QI, TI] = sI;
        return this.settle(this.queries().invEnchant(II, RI, Math.floor(WI), Math.floor(QI), Math.floor(TI)))
      }
      craft(II, RI, sI) {
        let WI;
        try {
          WI = this.deps.tables.getItemId(II)
        } catch {
          return Ls
        }
        if (!Fs(RI) || null !== sI && (Number.isNaN(sI) || sI < 0)) return Ls;
        const QI = null === sI || sI > ds ? -1 : Math.floor(sI),
          TI = this.queries().craft(WI, RI, QI);
        let eI = Ls;
        const gI = TI === JI.Oc ? null : this.extras();
        if (gI) {
          const [II, RI, sI] = gI;
          eI = {
            AO: II,
            Kl: RI === JI.Ab ? null : RI,
            amountAddedToSlot: sI
          }
        }
        return this.settle(TI), eI
      }
      salvage(II, RI, sI) {
        let WI;
        try {
          WI = this.deps.tables.getItemId(RI)
        } catch {
          return !1
        }
        return Fs(II) && Number.isInteger(sI) && this.settle(this.queries().salvage(II, WI, Math.max(Math.min(sI, ds), -ds)))
      }
      craftingView(II, RI, sI) {
        var WI;
        if (this.stopped) return null;
        const {
          api: QI,
          onError: TI
        } = this.deps, eI = II ? Zs.encode(II) : null;
        if (null !== eI) {
          if (eI.length > 1024) return TI(new Error(`The crafting station ${II}'s name is over 1024 bytes`)), null;
          const RI = QI.memoryView(Uint8Array, QI.scratch(), eI.length, "crafting_view's station");
          if (!RI) return null;
          RI.set(eI)
        }
        const gI = Fs(RI) && Fs(sI),
          MI = QI.queries.craftingView(null !== (WI = null === eI || void 0 === eI ? void 0 : eI.length) && void 0 !== WI ? WI : 0, gI ? RI : 0, gI ? sI : 0);
        return MI < JI._.BYTES ? (QI.reportCorruption(`crafting_view's answer of ${MI} bytes`), null) : QI.memoryData(QI.scratch(), MI, 1, "crafting_view's answer")
      }
      queries() {
        var II, RI;
        return !1 === (null === (II = (RI = this.deps).beforeOp) || void 0 === II ? void 0 : II.call(RI)) ? (this.stopped = !0, Cs) : this.deps.api.queries
      }
      extras() {
        const {
          api: II
        } = this.deps;
        return II.memoryView(Uint32Array, II.scratch(), 3, "a sync query's extra words")
      }
      settle(II) {
        if (II === JI.Lc)(0, Ms.b)();
        else if (II !== JI.Oc) {
          const RI = this.deps.cmd();
          RI && function(II, RI, sI) {
            return (0, Ms.b)(), (0, JI.bg)(II, RI, sI)
          }(RI, 0, II) || this.deps.onError(new Error(`Sync op ${II}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), II !== JI.Oc
      }
    }
    const Vs = 1 / .6,
      Ds = [0, 1, 0],
      Bs = [0, 0, 0],
      ts = new Uint8Array(0),
      fs = 1.2 * kR.i.ew,
      Ys = new TextEncoder,
      Us = [0, 0, 0],
      Gs = [0, 0, 0],
      us = new Map;

    function Ns(II) {
      let RI = us.get(II);
      return RI || (us.size >= 64 && us.clear(), RI = Ys.encode(`{"emitRate":${II}}`), us.set(II, RI)), RI
    }

    function as(II) {
      return Number.isFinite(II) && II > 0 ? II : 0
    }

    function os(II, RI) {
      for (let sI = 0; sI < 3; sI++) {
        const WI = Math.abs(RI[sI]);
        Us[sI] = II[sI] - WI, Gs[sI] = 2 * WI
      }
      return Number.isFinite(Us[0] + Us[1] + Us[2] + Gs[0] + Gs[1] + Gs[2])
    }

    function Ps(II, RI) {
      return "pos1" === II || "pos2" === II ? void 0 : RI
    }

    function ys(II, RI, sI) {
      return II.length > JI.kd.MaxOpts ? (sI(new Error(`${RI}'s particle opts are over ${JI.kd.MaxOpts} bytes of JSON`)), null) : II
    }
    const hs = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class IW {
      constructor(II) {
        this.deps = II, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(II, RI) {
        var sI;
        const WI = this.sink(),
          QI = null !== (sI = RI.half) && void 0 !== sI ? sI : Bs;
        if (!WI || this.live >= JI.kd.MaxLiveKeys || this.nextKey > JI.kd.MaxKey || !os(RI.pos, QI)) return hs;
        const TI = this.nextKey,
          eI = ys(function(II) {
            var RI, sI, WI;
            const QI = JSON.stringify({
              texture: "string" === typeof II.texture ? II.texture : "smokePuff",
              capacity: II.capacity,
              minLifeTime: II.minLifeTime,
              maxLifeTime: II.maxLifeTime,
              minSize: II.minSize,
              maxSize: II.maxSize,
              minEmitPower: II.minEmitPower,
              maxEmitPower: II.maxEmitPower,
              emitRate: as(II.emitRate),
              gravity: null !== (RI = II.gravity) && void 0 !== RI ? RI : Bs,
              dir1: null !== (sI = II.dir1) && void 0 !== sI ? sI : Ds,
              dir2: null !== (WI = II.dir2) && void 0 !== WI ? WI : Ds,
              colorGradients: II.colorGradients,
              blendMode: II.blendMode
            });
            return Ys.encode(QI)
          }(II), "createParticles", this.deps.onError);
        return eI && (0, JI.We)(WI, 0, TI, 0, JI.kd.PresetNone, 0, Us, Gs, eI) ? (this.nextKey++, this.live++, this.started = !0, new RW(this, this.session, TI, II, QI)) : hs
      }
      playEffect(II) {
        const RI = this.sink(),
          {
            pos1: sI,
            pos2: WI
          } = II;
        if (!RI || !sI || !WI) return;
        for (let TI = 0; TI < 3; TI++) Us[TI] = Math.min(sI[TI], WI[TI]), Gs[TI] = Math.abs(WI[TI] - sI[TI]);
        if (!Number.isFinite(Us[0] + Us[1] + Us[2] + Gs[0] + Gs[1] + Gs[2])) return;
        const QI = ys(Ys.encode(JSON.stringify(II, Ps)), "playParticleEffect", this.deps.onError);
        QI && (0, JI.Ue)(RI, 0, 0, JI.kd.PresetNone, JI.kd.HasBox, 0, Us, Gs, QI)
      }
      burstPreset(II, RI, sI) {
        const WI = this.sink(),
          QI = Math.min(Math.floor(sI), JI.kd.MaxBurst);
        if (!WI || !Object.hasOwn(JI.Ob, II) || !(QI > 0)) return;
        const TI = fs;
        for (let eI = 0; eI < 3; eI++) Us[eI] = RI[eI] - TI / 2, Gs[eI] = TI;
        Number.isFinite(Us[0] + Us[1] + Us[2]) && (0, JI.Ue)(WI, 0, 0, JI.Ob[II], JI.kd.HasBox, QI, Us, Gs, ts)
      }
      sessionEnded() {
        this.session++;
        const II = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !II || (0, JI.Ye)(II, 0)
      }
      sinkFor(II) {
        return II === this.session ? this.deps.cmd() : null
      }
      stop(II, RI) {
        const sI = this.sinkFor(II);
        sI && (0, JI.$e)(sI, 0, RI) && this.live--
      }
    }
    class RW {
      constructor(II, RI, sI, WI, QI) {
        this.owner = II, this.session = RI, this.key = sI, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(QI[0]), Math.abs(QI[1]), Math.abs(QI[2])], this.rate = as(WI.emitRate), this.emitted = this.rate > 0;
        const TI = WI.maxLifeTime * Vs * 1e3 + 250;
        this.stopDelayMs = TI >= 0 ? Math.min(TI, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(II, RI) {
        const sI = this.sink();
        if (sI) {
          if (RI)
            for (let II = 0; II < 3; II++) this.half[II] = Math.abs(RI[II]);
          os(II, this.half) && (0, JI.df)(sI, 0, this.key, JI.kd.HasBox, Us, Gs, ts)
        }
      }
      setEmitRate(II) {
        const RI = this.sink(),
          sI = as(II);
        RI && sI !== this.rate && (0, JI.df)(RI, 0, this.key, 0, Bs, Bs, Ns(sI)) && (this.rate = sI, this.emitted ||= sI > 0)
      }
      emit(II) {
        const RI = this.sink(),
          sI = Math.min(Math.floor(II), JI.kd.MaxBurst);
        RI && sI > 0 && (0, JI.Ue)(RI, 0, this.key, JI.kd.PresetNone, 0, sI, Bs, Bs, ts) && (this.emitted = !0)
      }
      emitPoints(II, RI, sI) {
        const WI = this.sink(),
          QI = Math.min(Math.floor(sI), JI.kd.MaxPoints, Math.floor(RI.length / 4));
        if (!WI || !(QI > 0) || !Number.isFinite(II[0] + II[1] + II[2])) return;
        const TI = new Uint8Array(RI.buffer, RI.byteOffset, QI * JI.kd.PointBytes);
        (0, JI.Ve)(WI, 0, this.key, QI, II, TI) && (this.emitted = !0)
      }
      setDirections(II, RI) {
        const sI = this.sink();
        if (!sI || !Number.isFinite(II[0] + II[1] + II[2] + RI[0] + RI[1] + RI[2])) return;
        const WI = Ys.encode(JSON.stringify({
          dir1: [II[0], II[1], II[2]],
          dir2: [RI[0], RI[1], RI[2]]
        }));
        (0, JI.df)(sI, 0, this.key, 0, Bs, Bs, WI)
      }
      stop() {
        const II = this.sink();
        this.stopped = !0, II && (this.emitted ? (this.rate > 0 && (0, JI.df)(II, 0, this.key, 0, Bs, Bs, Ns(0)), setTimeout((() => {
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
    const sW = Rs.m,
      WW = new TextDecoder;

    function QW(II, RI) {
      const {
        serverIds: sI,
        kinds: WI
      } = II;
      let QI = 0;
      for (let TI = 0; TI < sI.length; TI++) {
        const II = sI[TI];
        if (II !== JI.Ec && !xI(WI[TI])) {
          if (QI === RI.length) {
            const II = new Int32Array(Math.max(64, 2 * QI));
            II.set(RI), RI = II
          }
          RI[QI++] = II
        }
      }
      return {
        ids: RI,
        count: QI
      }
    }

    function TW(II, RI) {
      return II.length >= RI ? II : new Int32Array(Math.max(RI, 2 * II.length))
    }

    function eW(II, RI, sI, WI) {
      for (let QI = 0; QI < sI; QI += 4096) {
        const TI = Math.min(4096, sI - QI),
          eI = II.memoryView(Int32Array, II.scratch(), TI, "entity_info_batch's ids");
        if (!eI) return !1;
        eI.set(RI.subarray(QI, QI + TI));
        const gI = II.queries.entityInfoBatch(TI),
          MI = 4294967295 === gI ? null : II.memoryData(II.scratch(), gI, 4, "entity_info_batch's records");
        if (!MI) return !1;
        for (let II = 0; II + JI.Fb.BYTES <= gI;) {
          const RI = JI.Fb.len(MI, II);
          WI(JI.Fb.serverId(MI, II), gW(MI, II, RI)), II += JI.Fb.BYTES + (0, cI.Ge)(RI)
        }
      }
      return !0
    }

    function gW(II, RI, sI) {
      var WI, QI, TI;
      const eI = JI.Fb.kind(II, RI),
        gI = 0 === eI ? null : SI(eI);
      if (null === gI) return null;
      const MI = JI.Fb.variation(II, RI),
        OI = JI.Fb.pose(II, RI),
        lI = JI.Fb.meta(II, RI),
        AI = JI.Fb.mesh(II, RI),
        cI = 0 !== (JI.Fb.flags(II, RI) & JI.Eb.HasOpts),
        zI = sW[gI];
      return Object.freeze({
        type: gI,
        variation: MI === JI.Jc ? void 0 : null !== (WI = null !== (QI = null === zI || void 0 === zI ? void 0 : zI[MI]) && void 0 !== QI ? QI : null === zI || void 0 === zI ? void 0 : zI[0]) && void 0 !== WI ? WI : "default",
        pose: OI === JI.Vb ? void 0 : null !== (TI = JI.tb[OI]) && void 0 !== TI ? TI : JI.tb[0],
        metaInfo: lI === JI.Vb ? void 0 : JI.wc[lI],
        meshKind: AI === JI.Vb ? void 0 : JI.tc[AI],
        meshOpts: cI ? WW.decode(new Uint8Array(II.buffer, II.byteOffset + RI + JI.Fb.BYTES, sI)) : void 0
      })
    }
    const MW = 1,
      OW = 2;
    class lW {
      constructor(II) {
        this.deps = II, this.wanted = 0, this.GO = !1, this.refused = !1
      }
      get on() {
        return this.GO
      }
      want(II, RI) {
        this.wanted = RI ? this.wanted | II : this.wanted & ~II;
        const sI = 0 !== this.wanted;
        if (sI === this.GO) return;
        const WI = this.deps.cmd();
        null !== WI ? (0, JI.hg)(WI, 0, sI ? 1 : 0) ? (this.GO = sI, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.GO = !1
      }
    }
    class AW {
      constructor(II) {
        this.deps = II, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(II) {
        var RI;
        return this.complete || this.fill(), null !== (RI = this.entries.get("string" === typeof II ? II : String(II))) && void 0 !== RI ? RI : null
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
            api: RI
          } = this.deps;
          let sI = 0;
          const WI = this.ids = TW(this.ids, II);
          for (let QI = 0; QI < II; QI++) {
            const II = this.pending[QI],
              TI = RI.indexById.get(II);
            void 0 === TI || xI(RI.kinds[TI]) ? this.entries.delete(String(II)) : WI[sI++] = II
          }
          sI > 0 && !this.batch(WI, sI) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(MW, !1)
      }
      fill() {
        const {
          api: II
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: II
          } = this.deps, RI = II.on;
          II.want(MW, !0), !RI && II.on && (this.refill = this.midFrame)
        }
        const {
          ids: RI,
          count: sI
        } = QW(II, this.ids);
        this.ids = RI, sI > 0 && !this.batch(RI, sI) && (this.refill = !0)
      }
      batch(II, RI) {
        return eW(this.deps.api, II, RI, ((II, RI) => {
          null === RI ? this.entries.delete(String(II)) : this.entries.set(String(II), RI)
        }))
      }
    }
    var cW = sI(6453);

    function zW(II) {
      if ("message" !== II.type || II.BM !== cW.kc.NewClientOptions || II.payloadKind !== cI.Ac.Msgpack) return null;
      const RI = (0, DI.d)(II.payload);
      if (null === RI || "object" !== typeof RI || Array.isArray(RI)) throw new Error("NewClientOptions whose body isn't an object of options");
      return RI
    }
    var JW = sI(1511),
      qW = sI(39818);

    function XW(II, RI, sI, WI, QI, TI, gI) {
      var MI, OI, lI;
      switch (II) {
        case JI.Od.ToggleMenu: {
          const II = JI.E[RI];
          eI.m.QA("toggleMenu", void 0 === II ? "inventory" : `inventory|${II}`);
          break
        }
        case JI.Od.EditBoard:
          eI.m.QA("EditBoard", {
            pos: 0 === RI ? null : sI
          });
          break;
        case JI.Od.EditCodeBlock:
        case JI.Od.ViewCodeBlock:
          eI.m.QA("EditCodeBlock", {
            pos: sI,
            canChangePos: II === JI.Od.EditCodeBlock,
            source: "code_block"
          });
          break;
        case JI.Od.EditCustomLobbyBlock:
          eI.m.QA("EditCustomLobbyBlock", {
            pos: sI
          });
          break;
        case JI.Od.OpenIronChest:
          eI.m.QA("OpenIronChest", {
            pos: sI
          });
          break;
        case JI.Od.EditNameTag:
          eI.m.QA("EditNameTag", null !== (MI = null === (OI = QI.GO()) || void 0 === OI || null === (lI = OI.attributes.customAttributes) || void 0 === lI ? void 0 : lI.text) && void 0 !== MI ? MI : "");
          break;
        case JI.Od.EditBook: {
          var AI, cI, qI;
          const II = null === (AI = QI.GO()) || void 0 === AI ? void 0 : AI.attributes;
          eI.m.QA("EditBook", {
            pages: (0, JW.L)(null === II || void 0 === II || null === (cI = II.customAttributes) || void 0 === cI ? void 0 : cI.pages),
            title: null !== (qI = null === II || void 0 === II ? void 0 : II.customDisplayName) && void 0 !== qI ? qI : "Title",
            isPublished: !(null === II || void 0 === II || !II.customDescription)
          });
          break
        }
        case JI.Od.CantChangeBlock:
          ! function(II, RI) {
            const sI = RI.getClientOption("cantChangeError"),
              WI = RI.getClientOption(II ? "cantBuildError" : "cantBreakError"),
              QI = II ? sI : WI;
            (RI.getClientOption("canChange") || QI || "You cannot modify this block" !== sI) && eI.m.QA("showBottomMessage", {
              message: WI || sI,
              type: "Error"
            })
          }(1 === RI, TI);
          break;
        case JI.Od.MiddleBarStart:
          eI.m.QA("middleScreenBarInitiate", {
            duration: WI,
            iW: 1 === sI[0],
            horizBarRemOffset: RI
          });
          break;
        case JI.Od.MiddleBarStop:
          eI.m.QA("middleScreenBarRemove");
          break;
        case JI.Od.Hitmarker:
          eI.m.QA("localGunHitmarker", {
            PR: 1 === RI
          });
          break;
        case JI.Od.ShotsLeft:
          eI.m.QA("localPlayerNewShotsLeft", WI);
          break;
        case JI.Od.AimingOverlay:
          eI.m.QA("aimingOverlay", 3 === (3 & RI) ? "sniper" : "none");
          break;
        case JI.Od.BottomMessage:
          eI.m.QA("showBottomMessage", JSON.parse(gI()));
          break;
        case JI.Od.Crosshair:
          QI.inaccuracy = (0, BI.h)(WI), (0, qW.c)().crosshairAccuracy(QI.inaccuracy);
          break;
        case JI.Od.ChargeStage:
          break;
        case JI.Od.EmoteWheelClose:
          eI.m.QA("requestEmoteWheelClose");
          break;
        case JI.Od.BlockMined:
          eI.m.QA("localBlockMined");
          break;
        default:
          throw new zI.b(`UiEvent of no kind: what ${II}`)
      }
    }
    var wW = sI(41176),
      EW = sI(36604),
      kW = sI(2477),
      bW = sI(39915),
      xW = sI(36625),
      SW = sI(6431);
    const HW = 10,
      pW = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      vW = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      KW = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function rW(II, RI) {
      let sI, WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const TI = () => (sI = (0, kW.s)(sI, RI()), sI);
      return {
        current: TI,
        watch(RI) {
          const sI = () => {
              RI(TI())
            },
            eI = [II.watch(sI)];
          return null !== WI && eI.push((0, kW.u)((II => {
            II.some(WI) && sI()
          }))), null !== QI && eI.push(QI(sI)), () => {
            for (const II of eI) II()
          }
        }
      }
    }

    function dW(II) {
      return II && {
        name: II.name,
        amount: II.amount,
        attributes: II.attributes
      }
    }
    const jW = new WeakMap;

    function nW(II) {
      let RI = jW.get(II);
      return void 0 === RI && (RI = (0, xW.creativeItemIds)().map((RI => ({
        name: II.nameOfId(RI),
        amount: II.isStackableId(RI) ? 1 : null,
        attributes: (0, wW.b)("Gun" === (0, xW.itemTypeOf)(RI) ? {
          type: "Gun",
          clipSize: (0, xW.clipSizeOf)(RI)
        } : void 0)
      }))), jW.set(II, RI)), RI
    }

    function ZW(II, RI, sI, WI) {
      const QI = RI => (II.flush(WI), RI),
        TI = sI => {
          var WI, QI, TI, eI, gI, MI, OI;
          const lI = II.slot(sI);
          if (!lI) return null;
          const {
            rootName: AI,
            metaStr: cI
          } = RI.getMetaInfo(lI.name);
          return {
            name: lI.name,
            amount: lI.amount,
            attributes: lI.attributes,
            instance: II.instance(sI),
            displayName: null !== (WI = lI.attributes.customDisplayName) && void 0 !== WI ? WI : RI.getDisplayName(AI),
            requiresAmmo: "RequiresAmmo" === cI,
            clipSize: null !== (QI = null !== (TI = null === (eI = lI.attributes.customAttributes) || void 0 === eI || null === (gI = eI.gunStats) || void 0 === gI ? void 0 : gI.clipSize) && void 0 !== TI ? TI : null === (MI = RI.getGunStats(AI)) || void 0 === MI ? void 0 : MI.clipSize) && void 0 !== QI ? QI : null === (OI = lI.typeObj) || void 0 === OI ? void 0 : OI.clipSize
          }
        },
        gI = function(II, RI) {
          let sI = null,
            WI = {
              focus: null,
              recipes: [],
              detail: null
            },
            QI = -1;
          const TI = new Set;
          return {
            read() {
              var TI, eI;
              if (null === sI) return null !== WI.focus && (WI = {
                ...WI,
                focus: null
              }), WI;
              if (WI.focus === sI && QI === II.changes) return WI;
              if (QI = II.changes, 0 === II.length) return WI = {
                focus: sI,
                recipes: [],
                detail: null
              }, WI;
              let gI = 0;
              if (null !== sI.recipe) try {
                gI = RI.getItemId(sI.recipe.name)
              } catch {}
              const MI = II.craftingView(sI.station, gI, null !== (TI = null === (eI = sI.recipe) || void 0 === eI ? void 0 : eI.lO) && void 0 !== TI ? TI : 0);
              return WI = null === MI ? {
                focus: sI,
                recipes: [],
                detail: null
              } : function(II, RI, sI) {
                let WI = JI._.BYTES;
                const QI = [];
                for (let lI = JI._.recipes(II, 0); lI > 0; lI--) {
                  const sI = JI.X.flags(II, WI),
                    TI = {
                      name: RI.nameOfId(JI.X.item(II, WI)),
                      lO: JI.X.recipe(II, WI),
                      requires: [],
                      produces: JI.X.produces(II, WI),
                      haveIngredients: 0 !== (sI & JI.U.HaveIngredients),
                      listed: 0 !== (sI & JI.U.Listed)
                    };
                  let eI = JI.X.requires(II, WI);
                  for (WI += JI.X.BYTES; eI > 0; eI--) {
                    const sI = JI.Y.items(II, WI);
                    TI.requires.push({
                      items: FW(II, WI + JI.Y.BYTES, sI, RI),
                      amt: JI.Y.amount(II, WI)
                    }), WI += JI.Y.BYTES + 2 * sI
                  }
                  QI.push(TI)
                }
                const TI = JI._.flags(II, 0);
                if (null === sI.recipe || 0 === (TI & JI.Z.Detail)) return {
                  focus: sI,
                  recipes: QI,
                  detail: null
                };
                const eI = {},
                  gI = {};
                for (let lI = JI._.ingredients(II, 0); lI > 0; lI--) {
                  const sI = JI.T.item(II, WI),
                    QI = JI.T.from(II, WI),
                    TI = JI.T.amount(II, WI);
                  WI += JI.T.BYTES;
                  const MI = QI === JI.A ? null : FW(II, WI, QI, RI);
                  if (null !== MI && (WI += 2 * QI), 0 === sI) continue;
                  const OI = RI.nameOfId(sI);
                  eI[OI] = TI, null !== MI && (gI[OI] = MI)
                }
                const {
                  name: MI,
                  lO: OI
                } = sI.recipe;
                return {
                  focus: sI,
                  recipes: QI,
                  detail: {
                    name: MI,
                    lO: OI,
                    craftAllTimes: JI._.craftAllTimes(II, 0),
                    roomForOne: 0 !== (TI & JI.Z.RoomForOne),
                    resultStackable: Boolean(RI.getItemStat(MI, "stackable")),
                    amounts: eI,
                    ingredientsCraftedFrom: gI
                  }
                }
              }(MI, RI, sI), WI
            },
            setFocus(II) {
              sI = II;
              for (const RI of [...TI]) RI()
            },
            watchFocus: II => (TI.add(II), () => {
              TI.delete(II)
            })
          }
        }(II, RI);
      return {
        states: {
          inventory: rW(II, (() => {
            const sI = II.length;
            if (0 === sI) return pW;
            const WI = [];
            for (let RI = 0; RI < JI.Wc; RI++) WI.push(dW(II.slot(RI)));
            const QI = II.slotIcon,
              TI = WI[II.selectedSlot];
            0 !== QI && TI && (WI[II.selectedSlot] = {
              ...TI,
              icon: RI.nameOfId(QI)
            });
            const eI = !0 === RI.getClientOption("creative");
            let gI = [],
              MI = null;
            if (sI > JI.Wc) {
              for (let RI = JI.Wc; RI < sI; RI++) gI.push(dW(II.slot(RI)));
              MI = {
                type: null,
                pos: [...II.rT],
                numSlots: sI - JI.Wc,
                ironChest: null
              }
            } else eI && (gI = nW(RI));
            return {
              player: WI,
              chestOrCreative: gI,
              chest: MI,
              creative: eI,
              selectedSlot: II.selectedSlot,
              freeSlots: II.freeSlots()
            }
          }), (0, kW.o)("creative")),
          hotbar: rW(II, (() => {
            if (0 === II.length) return vW;
            const RI = [];
            for (let II = 0; II < HW; II++) RI.push(TI(II));
            return {
              items: RI,
              ammo: II.amountOf("Ammo"),
              selectedSlot: II.selectedSlot
            }
          }), (0, kW.m)("DisplayName", "GunStats")),
          crafting: rW(II, gI.read, null, gI.watchFocus),
          heldItemAim: rW(II, (() => {
            var RI;
            if (!sI()) return KW;
            const WI = null === (RI = II.GO()) || void 0 === RI ? void 0 : RI.typeObj,
              QI = "Gun" === (null === WI || void 0 === WI ? void 0 : WI.type);
            return {
              gun: QI,
              aimable: QI || !0 === (null === WI || void 0 === WI ? void 0 : WI.showsAimingUi),
              chargeName: "Chargeable" === (null === WI || void 0 === WI ? void 0 : WI.type) ? WI.name : null
            }
          }), null, (II => function(II, RI) {
            let sI = II();
            return (0, SW.v)((() => {
              const WI = II();
              WI !== sI && (sI = WI, RI(WI))
            }))
          }(sI, II)))
        },
        events: {
          hotbarSlotRequested: (0, kW.e)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, kW.e)("ScrollInventorySlot"),
          numberKeyPressed: (0, kW.e)("numkeyPressed"),
          inventoryDropRequested: (0, kW.e)("DropInvenItem"),
          chestToggled: (0, kW.e)("chestToggleFromServer"),
          chestRefreshed: (0, kW.e)("chestRefreshedFromServer", CW),
          inventorySynced: (0, kW.e)("syncedInvenFromServer", CW),
          enchantingTableOpened: (0, kW.e)("enchantingTable", (II => {
            let {
              position: sI,
              Hl: WI
            } = II;
            return {
              position: [...sI],
              blockName: RI.getMetaInfo(WI).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(RI) {
            II.selectSlot(RI), II.flush(WI)
          },
          removeInventoryItem(RI) {
            let {
              slot: sI,
              amount: WI,
              drop: TI
            } = RI;
            return QI(II.remove(sI, WI, TI))
          },
          swapInventorySlots(RI) {
            let {
              a: sI,
              b: WI
            } = RI;
            return QI(II.swap(sI, WI))
          },
          moveInventoryItem(RI) {
            let {
              from: sI,
              to: WI,
              amount: TI
            } = RI;
            return QI(II.move(sI, WI, TI))
          },
          quickMoveInventoryItem(RI) {
            let {
              slot: sI,
              start: WI,
              end: TI,
              amount: eI
            } = RI;
            return QI(II.quickMove(sI, WI, TI, eI))
          },
          closeChest() {
            II.closeChest(), II.flush(WI), eI.m.QA("chestClosedByPlayer")
          },
          focusCrafting(II) {
            gI.setFocus(II)
          },
          craftRecipe(RI) {
            let {
              name: sI,
              lO: WI,
              times: TI
            } = RI;
            return QI(II.craft(sI, WI, TI))
          },
          salvageItem(RI) {
            let {
              slot: sI,
              name: WI,
              amount: TI
            } = RI;
            return QI(II.salvage(sI, WI, TI))
          },
          enchantItem(RI) {
            let {
              slot: sI,
              level: WI,
              tablePos: QI
            } = RI;
            II.enchant(sI, WI, QI)
          }
        },
        queries: {
          enchantingOffer(sI) {
            let {
              slot: WI,
              blockName: QI
            } = sI;
            return function(II, RI, sI, WI) {
              const QI = II.slot(sI);
              if (!QI || !RI.getClientOption("canCraft") || !(0, EW.s)(WI) || (0, EW.o)(QI.attributes)) return LW;
              const TI = (0, xW.enchantmentPerksOf)(RI.getItemId(QI.name));
              if (0 === TI.length) return LW;
              const eI = [];
              for (let gI = 0; gI < bW.f; gI++) {
                const {
                  commonProb: II,
                  uncommonProb: RI,
                  rareProb: sI,
                  epicProb: QI,
                  legendaryProb: TI,
                  level: MI
                } = (0, EW.h)(WI, gI);
                eI.push({
                  level: MI,
                  odds: [II, RI, sI, QI, TI].map((II => 100 * II))
                })
              }
              return {
                perks: [...TI],
                options: eI
              }
            }(II, RI, WI, QI)
          }
        }
      }
    }
    const LW = Object.freeze({
      perks: [],
      options: []
    });

    function CW() {
      return null
    }

    function FW(II, RI, sI, WI) {
      const QI = [];
      for (let TI = 0; TI < sI; TI++) {
        const sI = II.getUint16(RI + 2 * TI, !0);
        0 !== sI && QI.push(WI.nameOfId(sI))
      }
      return QI
    }
    class iW {
      constructor(II) {
        this.api = II, this.positions = new Map, this.targeted = {
          kRI: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          lX: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(II) {
        let RI = this.positions.get(II);
        return RI || (this.api.checkValid(II) || this.api.isLocal(II) ? (RI = [NaN, NaN, NaN], this.api.readPosition(II, RI), this.positions.set(II, RI), RI) : null)
      }
      EWI() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [RI, sI] of this.positions) this.api.readPosition(RI, sI) || this.api.checkValid(RI) || this.api.isLocal(RI) || this.positions.delete(RI);
        const II = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (JI.p.playerFlags(II, 0) & JI.od.Breaking) && JI.p.breakingProgress(II, 0) >= 0, this.isBreaking)
          for (let RI = 0; RI < 3; RI++) this.breaking[RI] = JI.p.breakingPos(II, 0, RI)
      }
      refreshTarget() {
        const II = this.api.apiView,
          RI = JI.p.targetBlockId(II, 0);
        if (this.hasTarget = RI !== JI.Hc, this.hasTarget) {
          const sI = this.targeted;
          sI.kRI = RI;
          for (let RI = 0; RI < 3; RI++) sI.position[RI] = JI.p.targetBlock(II, 0, RI), sI.normal[RI] = JI.p.targetNormal(II, 0, RI), sI.lX[RI] = JI.p.targetAdjacent(II, 0, RI)
        }
      }
      despawned(II) {
        const RI = this.positions.get(II);
        RI && !this.api.isLocal(II) && (RI.fill(NaN), this.positions.delete(II))
      }
    }
    var mW = sI(44250),
      VW = sI(44234),
      DW = sI(39420),
      BW = sI(39504);
    const tW = 1,
      fW = 2;
    class YW {
      constructor() {
        this.game = new BW.c, this.client = new BW.c, this.GO = 0, this.movesFly = null
      }
      setGame(II) {
        if (null === II || "object" !== typeof II) return !1;
        const {
          key: RI,
          value: sI
        } = II;
        return "string" === typeof RI && (this.game.setBooleanType(RI, Boolean(sI)), !0)
      }
      setClient(II, RI) {
        this.client.setBooleanType(II, RI)
      }
      clearGame() {
        this.game = new BW.c, this.movesFly = null
      }
      setMovesFly(II) {
        this.movesFly = II
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? tW : 0) | (this.client._getTotalBooleanVal() ? fW : 0)
      }
      write(II) {
        const RI = this.perms(),
          {
            movesFly: sI
          } = this;
        if (RI === this.GO && null === sI) return !0;
        let WI = JI.Gb.Keep;
        return null !== sI && (WI = sI ? JI.Gb.On : JI.Gb.Off), !(!II || !(0, JI.ke)(II, 0, WI, RI, sI ? 1 : 0)) && (this.GO = RI, this.movesFly = null, !0)
      }
    }
    var UW = sI(44370);
    class GW {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = II, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: gI.b,
          get y() {
            return RI()
          }
        }
      }
      get hasView() {
        const II = this.api.apiView,
          RI = JI.p.viewProj;
        return 0 !== RI(II, 0, 3) || 0 !== RI(II, 0, 7) || 0 !== RI(II, 0, 11) || 0 !== RI(II, 0, 15)
      }
      get cameraPosition() {
        const II = this.api.apiView,
          {
            eye: RI
          } = this;
        for (let sI = 0; sI < 3; sI++) RI[sI] = JI.p.eye(II, 0, sI);
        return RI
      }
      get cameraDirection() {
        const II = this.api.apiView,
          RI = JI.p.viewProj,
          sI = RI(II, 0, 3),
          WI = RI(II, 0, 7),
          QI = RI(II, 0, 11),
          TI = Math.hypot(sI, WI, QI),
          {
            forward: eI
          } = this;
        return TI > 0 && (eI[0] = sI / TI, eI[1] = WI / TI, eI[2] = QI / TI), eI
      }
      get cameraHeading() {
        return JI.p.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return JI.p.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return JI.p.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return JI.p.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(II) {
        return this.screenPos(II, !0)
      }
      screenPos(II, RI) {
        this.clip(II, RI);
        const {
          clipX: sI,
          clipY: WI,
          clipW: QI
        } = this;
        if (QI > 0) {
          const II = sI / QI * 50,
            RI = -WI / QI * 50;
          return Math.abs(II) <= this.screenBandPct.x && Math.abs(RI) <= this.screenBandPct.y ? {
            x: 50 + II,
            y: 50 + RI
          } : this.clampToBand(II, RI)
        }
        const TI = this.cameraPosition,
          eI = Math.hypot(II[0] - TI[0], II[1] - TI[1], II[2] - TI[2]),
          gI = this.api.apiView,
          MI = JI.p.viewProj,
          OI = eI > 0 ? sI / eI : 0,
          lI = eI > 0 ? -WI / eI : 0,
          AI = Math.hypot(MI(gI, 0, 1), MI(gI, 0, 5), MI(gI, 0, 9)),
          cI = OI / Math.hypot(MI(gI, 0, 0), MI(gI, 0, 4), MI(gI, 0, 8)),
          zI = lI / AI,
          qI = !(Math.abs(cI) >= .001 || Math.abs(zI) >= .001);
        return this.clampToBand(OI, qI ? -(AI || 1) : lI)
      }
      projectDirectionToScreenPos(II) {
        if (!this.hasView) return;
        const RI = this.cameraPosition,
          sI = this.along;
        for (let WI = 0; WI < 3; WI++) sI[WI] = RI[WI] + 10 * II[WI];
        return this.screenPos(sI, !1)
      }
      projectWorldPosToViewport(II) {
        this.clip(II, !0);
        const {
          clipX: RI,
          clipY: sI,
          clipW: WI
        } = this;
        return WI > 0 ? {
          x: 50 + RI / WI * 50,
          y: 50 - sI / WI * 50
        } : null
      }
      clip(II, RI) {
        RI && (0, UW.c)();
        const sI = this.api.apiView,
          WI = II[0] - JI.p.origin(sI, 0, 0),
          QI = II[1] - JI.p.origin(sI, 0, 1),
          TI = II[2] - JI.p.origin(sI, 0, 2),
          eI = JI.p.viewProj;
        this.clipX = eI(sI, 0, 0) * WI + eI(sI, 0, 4) * QI + eI(sI, 0, 8) * TI + eI(sI, 0, 12), this.clipY = eI(sI, 0, 1) * WI + eI(sI, 0, 5) * QI + eI(sI, 0, 9) * TI + eI(sI, 0, 13), this.clipW = eI(sI, 0, 3) * WI + eI(sI, 0, 7) * QI + eI(sI, 0, 11) * TI + eI(sI, 0, 15)
      }
      clampToBand(II, RI) {
        return (0, gI.f)(II, RI, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var uW = sI(6461);
    const NW = new TextEncoder,
      aW = new Uint8Array(JI.H * JI.G);
    class oW {
      constructor() {
        this.buttons = [], this.GO = !0
      }
      set(II) {
        this.buttons = II, this.GO = !1
      }
      attached() {
        this.GO = 0 === this.buttons.length
      }
      write(II) {
        if (this.GO) return;
        const RI = new Uint8Array(JI.H),
          sI = new Uint8Array(JI.H);
        let WI = 0,
          QI = 0;
        for (const {
            id: TI,
            keycode: eI
          }
          of this.buttons) {
          if (WI === JI.H) break;
          const {
            read: II,
            written: gI
          } = NW.encodeInto(TI, aW.subarray(QI, QI + JI.G));
          if (II < TI.length) continue;
          const MI = uW.o[eI];
          RI[WI] = "number" === typeof MI ? MI : 0, sI[WI] = gI, WI++, QI += gI
        }
        this.GO = (0, JI.Wd)(II, 0, WI, RI, sI, aW.subarray(0, QI))
      }
    }

    function PW(II, RI, sI) {
      const WI = NW.encode(RI);
      return WI.length <= JI.G && function(II, RI, sI, WI) {
        return (0, Ms.b)(), (0, JI.gf)(II, RI, sI, WI)
      }(II, 0, sI ? 1 : 0, WI)
    }
    var yW = sI(42465);
    const hW = new TextDecoder,
      IQ = new TextEncoder,
      RQ = new Uint8Array(0),
      sQ = [0, 0, 0],
      WQ = {
        off: JI.pd.Off,
        key: JI.pd.Key,
        touch: JI.pd.Touch
      };
    class QQ {
      constructor(II) {
        var RI;
        this.options = II, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new oW, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = KI.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new YW, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.cA = II => {
          if ((0, zI.j)(II)) throw II;
          this.onError(II)
        }, this.api = II.api, this.tables = II.tables, this.onError = null !== (RI = II.onError) && void 0 !== RI ? RI : II => {
          console.error("Error in client game callback", II)
        }, this.renderFrame = new GW(this.api, II.screenBandY), this.live = new iW(this.api), this.chunks = new lR(this.api.memory, (() => this.api.apiView)), this.items = new ms({
          api: this.api,
          tables: II.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: II.beforeOp
        });
        const sI = () => this.stopped() ? null : this.cmd,
          WI = () => this.sessionLive;
        this.entityInfoWatch = new lW({
          cmd: sI,
          onError: this.onError
        }), this.entityInfo = new AW({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: WI
        }), this.particles = new IW({
          cmd: sI,
          isSessionLive: WI,
          onError: this.onError
        }), this.clientApi = new Ks({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: II.tables,
          cmd: sI,
          sendCmd: () => this.sendCmd(),
          isSessionLive: WI,
          beforeWrite: () => {
            var RI;
            if (this.stopped()) return !1;
            const sI = this.generation;
            return !1 !== (null === (RI = II.beforeWrite) || void 0 === RI ? void 0 : RI.call(II)) && sI === this.generation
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
        }), this.scriptedCamera = new NI({
          api: this.api,
          reportError: RI => {
            var sI;
            this.cA(RI), null === (sI = II.reportCameraFault) || void 0 === sI || sI.call(II, RI)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: II.cameraScreen,
          showFacing: II.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= ZW(this.items, this.tables, (() => this.localPlayerAlive()), this.cA), this.itemSources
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
        const RI = this.sessionLive ? this.sendCmd() : null;
        return null !== RI && (sI = RI, WI = 0, QI = II[0], TI = II[1], eI = II[2], (0, Ms.b)(), (0, JI.de)(sI, WI, QI, TI, eI));
        var sI, WI, QI, TI, eI
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(II) {
        const RI = this.liveCmd();
        return null === RI ? (this.pendingZoom = II, !1) : (this.pendingZoom = null, (0, JI._f)(RI, 0, II, 1))
      }
      oV(II) {
        const RI = this.stopped() ? null : this.cmd;
        return null !== RI && (0, JI.Vf)(RI, 0, II ? 1 : 0)
      }
      respawn() {
        const II = this.sessionLive ? this.sendCmd() : null;
        return null !== II && (RI = II, sI = 0, (0, Ms.b)(), (0, JI.uf)(RI, sI));
        var RI, sI
      }
      bindCustomButtonKeys(II) {
        this.customButtons.set(II)
      }
      pressCustomButton(II, RI) {
        const sI = this.sessionLive ? this.sendCmd() : null;
        return null !== sI && PW(sI, II, RI)
      }
      padMove(II, RI, sI, WI, QI, TI) {
        const eI = this.liveCmd();
        return null !== eI && (0, JI.Te)(eI, 0, II, RI, sI, WI, QI, TI)
      }
      thirdPersonFor(II) {
        const RI = this.liveCmd();
        return null !== RI && (0, JI.eg)(RI, 0, null !== II && void 0 !== II ? II : 1 / 0)
      }
      send(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== WI && Os(WI, sI ? cI.Dd : 0, II, (0, DI.h)(RI))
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
        const RI = () => II.isStopped;
        this.stopped = RI, this.cmd = II.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const sI = this.api.apiView;
        this.overflowGen = JI.p.eventOverflowGen(sI, 0), this.resyncOwed = 0 !== JI.p.eventOverflowMask(sI, 0), II.setGameHost(this), II.setEventWalker((II => {
          this.api.walk(II, this, RI)
        }))
      }
      watchPromptPick(II) {
        this.promptWatch = II, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : TQ(JI.p.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? JI.$b.None : JI.p.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : JI.p.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === II || II >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, II, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(II) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(II)
      }
      netEvent(II) {
        "connection" === II.type ? II.phase === cI.E.Activated && II.conn !== this.activeConn && II.conn > this.closedThrough ? (this.endSession(), this.activeConn = II.conn, this.endGameGrants(), this.dropGameCamera()) : II.phase !== cI.E.Left && II.phase !== cI.E.Closed || II.conn !== this.activeConn ? II.phase === cI.E.Resumed && 0 !== this.activeConn && II.conn > this.closedThrough && (this.activeConn = II.conn) : this.closeGame() : II.conn === this.activeConn && 0 !== II.conn && (II.BM === VW.v ? this.gunHit(II.payload) : II.BM === cW.kc.EditItemCraftingRecipes || II.BM === VW.V ? this.items.touch() : (this.serverOptions(II), this.gameMessage(II)));
        const RI = this.options.onNetEvent;
        RI && this.guard((() => {
          RI(II)
        }))
      }
      serverOptions(II) {
        const RI = this.options.serverOptions,
          sI = RI ? this.decoded(zW, II) : null;
        if (RI && sI) {
          this.guard((() => {
            RI.applyNewClientOptions(sI)
          }));
          const II = sI.holdThirdPerson;
          void 0 !== II && (this.thirdPersonWanted = II, this.writeOwedThirdPerson())
        }
      }
      gameMessage(II) {
        let RI = null;
        try {
          RI = function(II) {
            if ("message" !== II.type || II.BM !== cW.kc.GameCodeMessage || II.payloadKind !== cI.Ac.Msgpack) return null;
            const RI = (0, DI.d)(II.payload);
            if (null === RI || "object" !== typeof RI || "string" !== typeof RI.messageType) throw new Error("GameCodeMessage without a messageType");
            return RI
          }(II)
        } catch (sI) {
          this.sessionLive && this.onError(sI)
        }
        if (RI) {
          const {
            messageType: II,
            data: sI
          } = RI;
          if ((0, nI.g)(II)) return void this.guard((() => {
            (0, nI.e)(II, sI)
          }));
          "freeCamPerms" === II && this.freeCam.setGame(sI) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (RI => {
            RI.onReceivedMessageFromServer(II, sI)
          }))
        }
      }
      decoded(II, RI) {
        try {
          return II(RI)
        } catch (sI) {
          return this.onError(sI), null
        }
      }
      setClientFreeCameraGrant(II, RI) {
        this.freeCam.setClient(II, RI), this.writeFreeCam()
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
        const RI = this.highlight;
        this.highlightOwed = null === RI ? !(0, JI.Ae)(II, 0, sQ, sQ, 0) : !(0, JI.Ae)(II, 0, RI.pos, RI.normal, 1)
      }
      localPlayerBound(II) {
        var RI, sI;
        if (0 === this.activeConn || this.sessionLive && II === this.boundId) return;
        const WI = this.sessionLive;
        let QI, TI, eI, gI;
        this.endSession(), WI && this.restartGameCamera();
        try {
          var MI;
          this.session = null;
          const II = this.options.sessionInfo(this.activeConn);
          if (this.session = II, !II) return;
          QI = II.gameNameWithVariation, TI = null !== (MI = (0, rI.bc)(QI)) && void 0 !== MI ? MI : void 0, eI = (0, dI.s)(II.lobbyName), gI = (0, dI.L)(II.lobbyName)
        } catch (EI) {
          return void this.onError(EI)
        }
        const OI = {
          localPlayerId: String(II)
        };
        let lI = {},
          AI = [];
        try {
          var cI, zI;
          lI = null !== (cI = null === (zI = this.options.gameFactory((0, rI.gc)(QI))) || void 0 === zI ? void 0 : zI(gI, eI, TI, OI)) && void 0 !== cI ? cI : {}
        } catch (EI) {
          this.cA(EI)
        }
        try {
          var JI, qI;
          AI = (0, jI.e)(null === (JI = (qI = this.options).defaultPlugins) || void 0 === JI ? void 0 : JI.call(qI, gI, eI, TI, OI), lI.plugins)
        } catch (EI) {
          this.cA(EI)
        }
        const XI = [lI, ...AI];
        this.owners = XI, this.tickers = XI.filter((II => void 0 !== II.nA)), this.renderers = XI.filter((II => void 0 !== II.onAfterRender)), this.receivers = XI.filter((II => void 0 !== II.onReceivedMessageFromServer)), this.writeAltVeto(XI), this.writeHooks(XI), this.writePublicLobby(gI), this.writeLocalDbId(null !== (RI = null === (sI = this.session) || void 0 === sI ? void 0 : sI.playerDbId) && void 0 !== RI ? RI : null), this.boundId = II, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(XI, (II => {
          var RI;
          null === (RI = II.onCreate) || void 0 === RI || RI.call(II, this.clientApi)
        }));
        const wI = this.generation;
        setTimeout((() => {
          wI === this.generation && !0 === this.tables.getClientOption("creative") && nW(this.tables)
        }), 0)
      }
      chunkSlot(II, RI, sI, WI, QI, TI) {
        this.chunks.apply(II, RI, sI, WI, QI, TI)
      }
      entityAdded(II) {
        var RI;
        this.entityInfo.stale(II), null === (RI = this.options.replayEntities) || void 0 === RI || RI.entityAdded(II)
      }
      entityInfoChanged(II) {
        var RI;
        this.entityInfo.stale(II), null === (RI = this.options.replayEntities) || void 0 === RI || RI.entityInfoChanged(II)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const II = performance.now();
          this.round(this.tickers, eQ), (0, SW.b)(performance.now() - II)
        }
      }
      afterWalk(II) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const RI = this.options.replayEntities;
        RI && this.guard((() => {
          this.entityInfoWatch.want(OW, RI.wantsWatch), RI.flush(this.entityInfoWatch.on)
        }));
        const sI = this.api.apiView,
          WI = JI.p.frameMs(sI, 0);
        DW.k.frame(WI, JI.p.heading(sI, 0), JI.p.pitch(sI, 0), DW.i[II]);
        const QI = (0, SW.i)(II, WI);
        if (null !== QI) {
          const II = this.renderFrame;
          this.guard((() => {
            (0, qW.c)().turnDamageIndicators(II.cameraHeading), (0, qW.c)().turnSoundCues(II.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(QI)
          })), this.round(this.renderers, (RI => {
            RI.onAfterRender(QI, II)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== QI)
        } catch (eI) {
          this.cA(eI)
        }
        this.showZoom(), this.items.flush(this.cA), this.writePromptWatch(), this.writeCustomButtons();
        const TI = this.ticks;
        this.ticks = 0, (0, SW.g)(TI, II, QI, this.cA)
      }
      entityRemoved(II) {
        this.live.despawned(II), this.entityInfo.removed(II)
      }
      ackEventOverflow() {
        const II = this.api.apiView,
          RI = JI.p.eventOverflowGen(II, 0),
          sI = RI - this.overflowGen >>> 0;
        if (0 === sI && !this.resyncOwed) return;
        this.overflowGen = RI;
        const WI = JI.p.eventOverflowMask(II, 0),
          QI = this.cmd;
        0 === WI || null === QI || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, JI.he)(QI, 0, WI);
        const TI = this.options.onEventOverflow;
        0 !== sI && TI && this.guard((() => {
          TI(WI, sI)
        }))
      }
      gameCall(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        if (II === JI.Tb.Director) try {
          return this.scriptedCamera.call(RI, sI, WI, QI, TI, eI)
        } catch (OI) {
          return this.cA(OI), JI.cb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return II === JI.Tb.AltVeto ? JI.k.Allow : 0;
        try {
          return this.callGames(II, RI, sI, WI, QI, TI, eI, gI)
        } catch (OI) {
          throw (0, zI.j)(OI) && (this.fault = OI), OI
        }
      }
      takeFault() {
        const II = this.fault;
        return this.fault = void 0, II
      }
      callGames(II, RI, sI, WI, QI, TI, eI, gI) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: MI
        } = this.options, OI = String(this.boundId);
        switch (II) {
          case JI.Tb.AltVeto:
          case JI.Tb.AltAction: {
            const gI = 0 !== eI,
              [lI, AI, cI] = gI ? [RI, sI, WI] : [void 0, void 0, void 0],
              zI = gI ? MI.nameOfId(QI) : "Air",
              qI = TQ(TI);
            if (II === JI.Tb.AltAction) return this.first((II => {
              var RI;
              return null === (RI = II.onPlayerAltAction) || void 0 === RI ? void 0 : RI.call(II, OI, lI, AI, cI, zI, qI)
            })), 0;
            const XI = this.first((II => {
              var RI;
              return null === (RI = II.onPlayerAttemptAltAction) || void 0 === RI ? void 0 : RI.call(II, OI, lI, AI, cI, zI, qI)
            }));
            return "preventAction" === XI ? JI.k.Prevent : "preventPlacement" === XI ? JI.k.PreventPlacement : JI.k.Allow
          }
          case JI.Tb.Click: {
            const II = gI,
              lI = 0 !== (II & JI.M.Alt),
              AI = 0 !== (II & JI.M.HasPos),
              cI = AI ? MI.nameOfId(QI) : "Air",
              [zI, qI, XI] = AI ? [RI, sI, WI] : [null, null, null],
              wI = TQ(TI),
              EI = 0 !== (II & JI.M.Up),
              kI = TQ(eI);
            if (0 === (II & JI.M.AttackOnly) && this.first((II => {
                var RI, sI;
                return EI ? null === (RI = II.onPlayerClickUp) || void 0 === RI ? void 0 : RI.call(II, OI, lI, zI, qI, XI, cI, wI) : null === (sI = II.onPlayerClick) || void 0 === sI ? void 0 : sI.call(II, OI, lI, zI, qI, XI, cI, wI)
              })), !EI && !lI && null !== kI) {
              const II = this.clientApi.getPositionView(kI),
                RI = II ? [II[0], II[1], II[2]] : [0, 0, 0];
              this.first((II => {
                var sI;
                return null === (sI = II.onPlayerAttackEntity) || void 0 === sI ? void 0 : sI.call(II, OI, kI, RI)
              }))
            }
            return 0
          }
          case JI.Tb.ChangeBlock: {
            const II = MI.nameOfId(QI),
              eI = MI.nameOfId(TI);
            return this.first((QI => {
              var TI;
              return null === (TI = QI.onPlayerChangeBlock) || void 0 === TI ? void 0 : TI.call(QI, OI, RI, sI, WI, II, eI)
            })), 0
          }
          case JI.Tb.DropItem: {
            const II = MI.nameOfId(RI);
            return this.first((RI => {
              var QI;
              return null === (QI = RI.onPlayerDropItem) || void 0 === QI ? void 0 : QI.call(RI, OI, II, sI, WI)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${II}`)), 0
        }
      }
      changeBlockFail(II, RI, sI, WI, QI, TI, eI) {
        const gI = QI === JI.Bc ? null : hW.decode(this.api.eventBytes(TI, Math.min(QI, eI)));
        this.failures.push({
          wW: [II, RI, sI],
          EW: WI,
          kW: gI
        })
      }
      changeBlockFailEnd() {
        const II = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (RI => {
          var sI;
          null === (sI = RI.onChangeBlockFail) || void 0 === sI || sI.call(RI, II)
        })), this.QA("blockChangeRefused", null), this.QA("EditBoard", {
          pos: null
        }), this.QA("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(II, RI, sI, WI, QI, TI) {
        II === JI.ec.ChestOpened ? this.items.chestOpened(sI, WI, QI) : II !== JI.ec.Synced && II !== JI.ec.ChestClosed && II !== JI.ec.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(II, RI, sI, WI) {
            switch (II) {
              case JI.ec.Synced:
                eI.m.QA("syncedInvenFromServer");
                break;
              case JI.ec.ChestOpened:
              case JI.ec.ChestClosed:
                eI.m.QA("chestToggleFromServer", II === JI.ec.ChestOpened, !0);
                break;
              case JI.ec.ChestRefreshed:
                eI.m.QA("chestRefreshedFromServer");
                break;
              case JI.ec.EnchantingTable:
                eI.m.QA("enchantingTable", {
                  Hl: WI,
                  position: sI
                });
                break;
              case JI.ec.HotbarRequest:
                eI.m.QA("setSelectedInventorySlotI", RI, !0);
                break;
              case JI.ec.Scrolled:
                eI.m.QA("ScrollInventorySlot", RI);
                break;
              case JI.ec.NumberKey:
                eI.m.QA("numkeyPressed", RI + 1);
                break;
              case JI.ec.DropRequested:
                eI.m.QA("DropInvenItem", 0 !== RI);
                break;
              default:
                throw new zI.b(`InventoryEvent of no kind: what ${II}`)
            }
          }(II, RI, [sI, WI, QI], TI)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(II, RI, sI, WI) {
        this.QA("shotPlayer", {
          playerId: String(II),
          damage: RI,
          wasCrit: 0 !== WI,
          distance: sI
        })
      }
      localHurt(II, RI) {
        this.QA("closeShopOnDamaged", null), this.guard((() => {
          eI.m.QA("damagedByOtherPlayer", {
            hR: null,
            direction: Number.isNaN(RI) ? null : RI,
            eR: II
          })
        }))
      }
      attackHit(II, RI, sI, WI, QI) {
        this.guard((() => {
          eI.m.QA("yourAttackHit", {
            PR: WI,
            screenPos: this.renderFrame.projectDirectionToScreenPos([II, RI, sI]),
            hitSelf: QI
          })
        }))
      }
      physicsType(II) {
        this.localPhysicsType = II, this.QA("PlayerPhysicsTypeUpdate", II)
      }
      vehicleEffect(II, RI, sI, WI, QI) {
        this.guard((() => {
          II === cI.Wd.UPDATE ? (0, LI.i)(RI, {
            icon: sI,
            level: WI,
            displayName: null,
            durationMs: QI
          }) : ZI.b.remove(RI)
        }))
      }
      zoomChanged(II) {
        this.zoom = II, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.QA("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.QA("showBottomMessage", yW.e)
      }
      showZoom() {
        const II = this.scriptedCamera.holdsView();
        !this.zoomUnshown || II && this.zoomHeld || (this.zoomUnshown = !1, this.QA("cameraZoomSet", this.zoom)), this.zoomHeld = II
      }
      gunHit(II) {
        this.guard((() => {
          const {
            hR: RI,
            Is: sI
          } = (0, mW.e)(VW.v, II);
          eI.m.QA("damagedByOtherPlayer", {
            hR: RI,
            direction: sI
          })
        }))
      }
      uiEvent(II, RI, sI, WI, QI, TI, eI, gI) {
        this.guard((() => {
          XW(II, RI, [sI, WI, QI], TI, this.items, this.options.tables, (() => hW.decode(this.api.eventBytes(eI, gI))))
        }))
      }
      writeAltVeto(II) {
        const RI = this.cmd;
        if (!RI) return;
        let sI;
        try {
          sI = function(II, RI) {
            const sI = new Set;
            let WI = !1;
            for (const QI of II)
              if (QI.onPlayerAttemptAltAction) {
                if (WI = !0, !QI.altVetoBlocks) return {
                  mode: JI.Pd.All,
                  roots: []
                };
                for (const II of QI.altVetoBlocks) sI.add(RI.getMetaInfo(II).rootId)
              } return WI ? sI.size > JI.rc ? {
              mode: JI.Pd.All,
              roots: []
            } : {
              mode: JI.Pd.Filter,
              roots: [...sI]
            } : {
              mode: JI.Pd.Off,
              roots: []
            }
          }(II, this.options.tables)
        } catch (QI) {
          this.onError(QI), sI = {
            mode: JI.Pd.All,
            roots: []
          }
        }
        if (sI.mode === JI.Pd.Off && !this.vetoSet) return;
        const WI = new Uint8Array(new Uint32Array(sI.roots).buffer);
        (0, JI.Ff)(RI, 0, sI.mode, sI.roots.length, WI) ? this.vetoSet = sI.mode !== JI.Pd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(II) {
        const RI = this.cmd;
        if (!RI) return;
        const sI = function(II) {
          let RI = 0;
          for (const sI of II) sI.onPlayerAltAction && (RI |= 1 << JI.Tb.AltAction), (sI.onPlayerClick || sI.onPlayerClickUp || sI.onPlayerAttackEntity) && (RI |= 1 << JI.Tb.Click), sI.onPlayerChangeBlock && (RI |= 1 << JI.Tb.ChangeBlock), sI.onPlayerDropItem && (RI |= 1 << JI.Tb.DropItem);
          return RI
        }(II);
        (0 !== sI || this.hooksSet) && ((0, JI.Nf)(RI, 0, sI) ? this.hooksSet = 0 !== sI : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const II = this.cmd;
        II && !this.stopped() && this.customButtons.write(II)
      }
      writePromptWatch() {
        const II = this.cmd,
          RI = this.promptWatch;
        RI !== this.promptWatchSent && II && !this.stopped() && (0, JI.lg)(II, 0, WQ[RI]) && (this.promptWatchSent = RI)
      }
      writePublicLobby(II) {
        const RI = this.cmd;
        RI && II !== this.writtenPublicLobby && ((0, JI.Yf)(RI, 0, II ? 1 : 0) ? this.writtenPublicLobby = II : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(II) {
        const RI = this.cmd;
        RI && ((0, JI.Rf)(RI, 0, null === II ? 0 : 1, null === II ? RQ : IQ.encode(II)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(II) {
        const RI = this.generation;
        for (const WI of this.owners) {
          if (RI !== this.generation) break;
          try {
            const RI = II(WI);
            if (void 0 !== RI) return RI
          } catch (sI) {
            this.cA(sI)
          }
        }
      }
      QA(II, RI) {
        this.guard((() => {
          eI.m.QA(II, RI)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (II) {
          this.cA(II)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (II) {
          this.cA(II)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = KI.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const II = this.owners;
        let RI;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (WI) {
          RI = WI
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (WI) {
          RI ??= WI
        }
        this.round(II, gQ, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (WI) {
          RI ??= WI
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (WI) {
          RI ??= WI
        }
        const sI = this.options.onSessionEnd;
        if (sI) try {
          sI()
        } catch (WI) {
          this.onError(WI)
        }
        void 0 !== RI && this.cA(RI)
      }
      round(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this.generation;
        for (const TI of II) {
          if (WI !== this.generation) break;
          try {
            RI(TI)
          } catch (QI) {
            sI ? this.onError(QI) : this.cA(QI)
          }
        }
      }
      guard(II) {
        try {
          II()
        } catch (RI) {
          this.cA(RI)
        }
      }
    }

    function TQ(II) {
      return II === JI.Cc ? null : String(II)
    }

    function eQ(II) {
      II.nA(cI.Ld)
    }

    function gQ(II) {
      var RI;
      null === (RI = II.onClose) || void 0 === RI || RI.call(II)
    }

    function MQ(II, RI) {
      II.watch((() => {
        const sI = function(II) {
          const RI = [],
            sI = Math.min(HW, II.length);
          for (let QI = 0; QI < sI; QI++) {
            var WI;
            const sI = null === (WI = II.slot(QI)) || void 0 === WI ? void 0 : WI.typeObj,
              TI = sI ? (0, xW.gunTypeOf)(sI.id) : void 0;
            void 0 !== TI && RI.push(pR[TI])
          }
          return RI
        }(II);
        sI.length > 0 && (RI.preload(sI.flatMap((II => tR(II)))), RI.preload(tR(vR)))
      }))
    }
    var OQ = sI(39456),
      lQ = sI(6515),
      AQ = sI(39491),
      cQ = sI(39444),
      zQ = sI(39474);

    function JQ(II) {
      const RI = (0, OQ.countDecodesAs)(new lQ.Howl({
          src: [...(0, cQ.y)(II).src],
          pool: 15,
          preload: !1
        }), "sound"),
        sI = RI.load.bind(RI);
      return RI.load = () => (RI._preload = !0, (0, zQ.f)(II), sI()), RI
    }

    function qQ(II, RI, sI) {
      const WI = II.listener;
      if (WI.positionX) XQ(WI.positionX, RI, sI, 0), XQ(WI.positionY, RI, sI, 1), XQ(WI.positionZ, RI, sI, 2), XQ(WI.forwardX, RI, sI, 3), XQ(WI.forwardY, RI, sI, 4), XQ(WI.forwardZ, RI, sI, 5), XQ(WI.upX, RI, sI, 6), XQ(WI.upY, RI, sI, 7), XQ(WI.upZ, RI, sI, 8);
      else {
        let II = !1;
        for (let WI = 0; WI < 9; WI++) II ||= RI[WI] !== sI[WI];
        II && (WI.setPosition(RI[0], RI[1], RI[2]), WI.setOrientation(RI[3], RI[4], RI[5], RI[6], RI[7], RI[8]), sI.set(RI))
      }
    }

    function XQ(II, RI, sI, WI) {
      RI[WI] !== sI[WI] && (II.value = RI[WI], sI[WI] = RI[WI])
    }
    class wQ {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(II) {
        this.pose.set(II);
        const RI = lQ.Howler.ctx;
        return !!RI && (RI !== this.watchedCtx && (this.watchedCtx = RI, this.written.fill(Number.NaN), RI.addEventListener("statechange", (() => {
          "running" === RI.state && qQ(RI, this.pose, this.written)
        }))), "running" === RI.state && qQ(RI, II, this.written), !0)
      }
      muffle(II) {
        (0, AQ.f)(II)
      }
    }
    var EQ = sI(39729),
      kQ = sI(42448);
    let bQ = null,
      xQ = null;

    function SQ() {
      return null === bQ && (bQ = document.createElement("div"), bQ.className = "WasmCameraLayer", bQ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(bQ)), bQ
    }

    function HQ() {
      return xQ ??= new kQ.e(new EQ.i(SQ)), xQ
    }

    function pQ() {
      var II;
      null === (II = xQ) || void 0 === II || II.clear(), vQ(null)
    }

    function vQ(II) {
      WI.b.get("scriptedCameraFacing") !== II && WI.b.set({
        scriptedCameraFacing: II
      })
    }
    var KQ = sI(11395),
      rQ = sI(11354),
      dQ = sI(42474),
      jQ = sI(44485),
      nQ = sI(5214);
    const ZQ = Object.entries(JI.Sb).reduce(((II, RI) => {
      let [sI, WI] = RI;
      return II[WI] = sI, II
    }), []);

    function LQ(II, RI) {
      var sI;
      return 0 !== ((null !== (sI = II.itemFlags[RI]) && void 0 !== sI ? sI : 0) & JI.ic.Stackable)
    }
    const CQ = /^(0|[1-9][0-9]*)$/,
      FQ = {
        displayName: (II, RI) => (0, xW.displayNameOf)(RI),
        description: (II, RI) => (0, xW.descriptionOf)(RI),
        type: (II, RI) => (0, xW.itemTypeOf)(RI),
        clipSize: (II, RI) => (0, xW.clipSizeOf)(RI),
        armourReduction: (II, RI) => (0, xW.armourReductionOf)(RI),
        scopeType: (II, RI) => (0, xW.scopeTypeOf)(RI),
        stackable: LQ,
        harvestType: (II, RI) => ZQ[II.blockHarvestTypes[RI]],
        harvestLevel: (II, RI) => {
          const sI = II.blockHarvestLevels[RI];
          return sI === JI.nc ? void 0 : sI
        },
        harvests: (II, RI) => {
          var sI;
          const WI = null !== (sI = II.itemHarvests[RI]) && void 0 !== sI ? sI : 0;
          return 0 !== WI ? ZQ[WI] : void 0 === (0, xW.harvestsNullLevelOf)(RI) ? void 0 : null
        },
        level: (II, RI) => {
          var sI, WI;
          const QI = null !== (sI = II.itemLevels[RI]) && void 0 !== sI ? sI : JI.nc;
          return QI !== JI.nc ? QI : null !== (WI = (0, xW.harvestsNullLevelOf)(RI)) && void 0 !== WI ? WI : void 0
        }
      };

    function iQ(II, RI, sI) {
      return VQ(new Uint8Array(Math.floor(II.length / RI)), II, RI, sI)
    }

    function mQ(II, RI, sI) {
      return VQ(new Uint16Array(Math.floor(II.length / RI)), II, RI, sI)
    }

    function VQ(II, RI, sI, WI) {
      const QI = new DataView(RI.buffer, RI.byteOffset, RI.byteLength);
      for (let TI = 0; TI < II.length; TI++) II[TI] = WI(QI, TI * sI);
      return II
    }
    class DQ {
      constructor(II, RI) {
        this.options = RI, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = II => {
          const RI = this.idOf(II);
          if (void 0 === RI) throw new Error(`No item is named ${II}, an item's root`);
          return RI
        };
        const sI = RI => {
            const sI = RI();
            return new Uint8Array(II.memory().buffer, II.scratch(), sI).slice()
          },
          WI = (new TextDecoder).decode(sI((() => II.queries.itemNames()))).split("\n"),
          QI = sI((() => II.queries.blockProps())),
          TI = sI((() => II.queries.itemProps()));
        this.props = {
          blockFlags: iQ(QI, JI.v.BYTES, JI.v.flags),
          blockHarvestTypes: iQ(QI, JI.v.BYTES, JI.v.harvestType),
          blockHarvestLevels: iQ(QI, JI.v.BYTES, JI.v.harvestLevel),
          blockAttachedTops: mQ(QI, JI.v.BYTES, JI.v.attachedTop),
          itemFlags: iQ(TI, JI.lc.BYTES, JI.lc.flags),
          itemHarvests: iQ(TI, JI.lc.BYTES, JI.lc.harvests),
          itemLevels: iQ(TI, JI.lc.BYTES, JI.lc.level)
        }, (0, nQ.j)(Object.freeze(WI)), (0, jQ.g)()
      }
      idOf(II) {
        if ("number" === typeof II) return void 0 === (0, nQ.f)(II) ? void 0 : II;
        const RI = (0, nQ.d)(II);
        return void 0 === RI && CQ.test(II) ? void 0 === (0, nQ.f)(+II) ? void 0 : +II : RI
      }
      getMetaInfo(II) {
        if (!II || II === KQ.d) return KQ.g;
        const RI = this.idOf(II);
        if (void 0 === RI) throw new Error(`Item ${II} not found in registry`);
        return this.metaOf(RI)
      }
      blockRootId(II) {
        return 0 !== II && void 0 !== (0, nQ.f)(II) ? this.metaOf(II).rootId : II
      }
      metaOf(II) {
        return this.metas[II] ??= (0, rQ.j)((0, nQ.f)(II), II, this.rootIdOf, (0, xW.rootMetaDescOf)(II))
      }
      getItemId(II) {
        if (!II || II === KQ.d) return 0;
        const RI = this.idOf(II);
        if (void 0 === RI) throw new Error(`Invalid block name. You sent ${II}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return RI
      }
      getItemName(II) {
        if (!II || II === KQ.d) return KQ.d;
        const RI = this.idOf(II);
        if (void 0 === RI) throw new Error(`Item ${II} not found in registry`);
        return (0, nQ.f)(RI)
      }
      blockNameToBlockId(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (II === KQ.d) return 0;
        let sI = this.idOf(II);
        if (void 0 === sI || !this.isBlockId(sI)) {
          const RI = II.indexOf("|"),
            WI = RI > 0 ? (0, nQ.d)(II.slice(0, RI)) : void 0;
          sI = void 0 !== WI && this.isBlockId(WI) && (0, xW.rootMetaDescOf)(WI) === II ? WI : void 0
        }
        if (void 0 !== sI) return sI;
        if (!RI) throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(II) {
        return II > 0 && II < this.props.blockFlags.length
      }
      nameOfId(II) {
        return 0 !== II && (0, nQ.f)(II) || KQ.d
      }
      itemType(II) {
        const RI = II ? this.idOf(II) : void 0;
        if (!RI) return null;
        let sI = this.types.get(RI);
        return void 0 === sI && (sI = Object.freeze({
          id: RI,
          name: (0, nQ.f)(RI),
          meta: this.getMetaInfo(RI),
          stackable: LQ(this.props, RI),
          type: (0, xW.itemTypeNameOf)(RI),
          clipSize: (0, xW.clipSizeOf)(RI),
          scopeType: (0, xW.scopeTypeOf)(RI),
          showsAimingUi: (0, xW.showsAimingUi)(RI)
        }), this.types.set(RI, sI)), sI
      }
      getItemStat(II, RI) {
        if (dQ.b.has(RI)) {
          const sI = "minChargeStateToUse" === RI ? this.getMetaInfo(II).rootName : this.getItemName(II),
            WI = this.options.get((0, dQ.d)(sI, RI));
          if (null !== WI && void 0 !== WI) return WI
        }
        return this.defaultStat(II, RI, this.statOf(RI))
      }
      getDisplayName(II) {
        return this.getItemStat(II, "displayName")
      }
      getDefaultItemStat(II, RI) {
        return this.defaultStat(II, RI, this.statOf(RI))
      }
      statOf(II) {
        const RI = FQ[II];
        return void 0 === RI && function(II, RI) {
          throw new Error(`ClientApi.${II} is not available yet in the wasm client (${RI})`)
        }(`getItemStat("${II}")`, `a table of the stat: the wasm client answers ${Object.keys(FQ).join(", ")}`), RI
      }
      defaultStat(II, RI, sI) {
        const WI = this.idOf(II),
          QI = void 0 === WI ? void 0 : sI(this.props, WI);
        return null !== QI && void 0 !== QI || "displayName" !== RI ? QI : this.getItemName(II)
      }
      getClientOption(II) {
        return this.options.get(II)
      }
      getGunStats(II) {
        return this.getClientOption(`${II}GunStats`)
      }
      watchClientOption(II, RI) {
        return this.options.subscribe(II, RI)
      }
      isSolidBlockId(II) {
        var RI;
        return 0 !== ((null !== (RI = this.props.blockFlags[II]) && void 0 !== RI ? RI : 0) & JI.u.Solid)
      }
      isStackableId(II) {
        return LQ(this.props, II)
      }
      isFluidBlockId(II) {
        var RI;
        return 0 !== ((null !== (RI = this.props.blockFlags[II]) && void 0 !== RI ? RI : 0) & JI.u.Fluid)
      }
      canPlaceOverBlockId(II) {
        var RI;
        return 0 !== ((null !== (RI = this.props.blockFlags[II]) && void 0 !== RI ? RI : 0) & JI.u.PlaceOver)
      }
      attachedTopOf(II) {
        var RI;
        return null !== (RI = this.props.blockAttachedTops[II]) && void 0 !== RI ? RI : 0
      }
      isDroplessBlockId(II) {
        return (0, xW.dropsNothing)(II)
      }
    }

    function BQ(II, RI) {
      const sI = new Map;
      return (WI, QI) => {
        const TI = RI.idOf(WI),
          eI = void 0 === TI ? null : (WI => {
            let QI = sI.get(WI);
            if (void 0 === QI) {
              const TI = II.queries.salvageRecipe(WI),
                eI = new DataView(II.memory().buffer, II.scratch(), TI),
                gI = [];
              for (let II = 0; II + JI.Fd.BYTES <= TI; II += JI.Fd.BYTES) gI.push(Object.freeze({
                item: RI.nameOfId(JI.Fd.item(eI, II)),
                amt: JI.Fd.amount(eI, II)
              }));
              QI = 0 === gI.length ? null : Object.freeze(gI), sI.set(WI, QI)
            }
            return QI
          })(TI);
        if (null === eI || void 0 === QI) return eI;
        const gI = QI <= 0 ? 1 : QI;
        return eI.map((II => {
          let {
            item: RI,
            amt: sI
          } = II;
          return {
            item: RI,
            amt: sI * gI
          }
        }))
      }
    }
    var tQ = sI(39217),
      fQ = sI(36578),
      YQ = sI(36759),
      UQ = sI(10966),
      GQ = sI(39618),
      uQ = sI(44318),
      NQ = sI(53999);
    const aQ = -1,
      oQ = new Uint8Array(0),
      PQ = new TextEncoder;

    function yQ(II) {
      if (null === II) return null;
      const RI = PQ.encode(II);
      return RI.byteLength < cI.Vc ? RI : RI.subarray(0, cI.Vc - 1)
    }
    class hQ {
      constructor(II) {
        this.deps = II, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = aQ, this.keyframesSettled = !1, this.reloadFrom = aQ
      }
      reloadKeyframes() {
        var II, RI;
        this.keyframesVersion = aQ, this.reloadFrom = null !== (II = null === (RI = this.view()) || void 0 === RI ? void 0 : RI.version) && void 0 !== II ? II : aQ
      }
      setPlayback(II) {
        const RI = 1 === this.deps.core.igI(II);
        return RI && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = aQ, this.reloadFrom = aQ), RI
      }
      async open(II, RI) {
        const sI = await this.deps.replay.open(II, RI);
        return "opening" === sI && (this.reloadKeyframes(), this.deps.recorder.prefetch()), sI
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(II)), RI)
      }
      setSpeed(II) {
        this.deps.replay.setSpeed(II)
      }
      setCameraMode(II) {
        this.deps.replay.setCameraMode(NQ.c.indexOf(II))
      }
      view() {
        var II;
        const RI = JI.p.replayViewPtr(this.deps.apiView(), 0);
        if (0 === RI) return this.lastView = null, null;
        const sI = new DataView(this.deps.buffer(), RI, JI.wd.BYTES),
          WI = JI.wd.version(sI, 0),
          QI = this.lastView;
        if (null !== QI && QI.version === WI) return QI;
        const TI = JI.wd.markIn(sI, 0),
          eI = {
            version: WI,
            state: JI.wd.state(sI, 0),
            cameraMode: null !== (II = NQ.c[JI.wd.cameraMode(sI, 0)]) && void 0 !== II ? II : "recording",
            nA: JI.wd.nA(sI, 0),
            totalTicks: JI.wd.totalTicks(sI, 0),
            speed: JI.wd.speed(sI, 0),
            mark: TI === JI.td ? null : {
              inTick: TI,
              outTick: JI.wd.markOut(sI, 0)
            },
            editVersion: JI.wd.editVersion(sI, 0)
          };
        return this.lastView = eI, eI
      }
      keyframes() {
        const II = this.view();
        if (null === II) return [];
        II.version !== this.reloadFrom && (this.reloadFrom = aQ);
        const RI = this.reloadFrom === aQ && II.state !== cI.xd.Cropping && II.state !== cI.xd.None,
          sI = RI ? II.editVersion : II.version;
        if (sI === this.keyframesVersion && RI === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: WI
        } = this.deps, QI = WI.EgI(), TI = WI.Iw(), eI = [];
        if (0 !== TI && QI > 0) {
          const II = new DataView(this.deps.buffer(), TI, QI * cI.Nc);
          for (let RI = 0; RI < QI; RI++) {
            const sI = RI * cI.Nc,
              WI = RI => II.getFloat64(sI + RI, !0);
            eI.push({
              nA: II.getUint32(sI + cI.Tc, !0),
              position: [WI(cI.Rc), WI(cI.Rc + 8), WI(cI.Rc + 16)],
              direction: [WI(cI.Oc), WI(cI.Oc + 8), WI(cI.Oc + 16)],
              easing: [WI(cI.Pc), WI(cI.Pc + 8), WI(cI.Pc + 16), WI(cI.Pc + 24)]
            })
          }
        }
        return this.keyframesVersion = sI, this.keyframesSettled = RI, this.lastKeyframes = eI, eI
      }
      addKeyframe() {
        const II = this.deps.apiView(),
          RI = [JI.p.eye(II, 0, 0), JI.p.eye(II, 0, 1), JI.p.eye(II, 0, 2)];
        return this.deps.replay.addKeyframe(RI, function(II, RI) {
          const sI = Math.cos(RI);
          return [sI * Math.sin(II), -Math.sin(RI), sI * Math.cos(II)]
        }(JI.p.heading(II, 0), JI.p.pitch(II, 0)))
      }
      setKeyframe(II) {
        return this.deps.replay.setKeyframe(II.nA, Float64Array.from([...II.position, ...II.direction, ...II.easing]))
      }
      moveKeyframe(II, RI) {
        return this.deps.replay.moveKeyframe(II, RI)
      }
      deleteKeyframes(II, RI) {
        return this.deps.replay.deleteKeyframes(II, RI)
      }
      setMark(II) {
        var RI, sI;
        return this.deps.replay.setMark(null !== (RI = null === II || void 0 === II ? void 0 : II.inTick) && void 0 !== RI ? RI : -1, null !== (sI = null === II || void 0 === II ? void 0 : II.outTick) && void 0 !== sI ? sI : -1)
      }
      crop(II, RI) {
        const sI = this.deps.replay.crop(II, RI);
        return sI && this.reloadKeyframes(), sI
      }
      save(II) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(II)
      }
      recorderControl(II) {
        this.deps.recorder.control(II)
      }
      recorderPrefs(II, RI) {
        this.deps.recorder.prefs(II, RI)
      }
      recorderOption(II, RI) {
        const sI = this.deps.cmd();
        return null !== sI && (0, JI.of)(sI, 0, II, null === RI ? oQ : PQ.encode(RI))
      }
      recordFlyingText(II, RI, sI, WI) {
        const QI = this.deps.cmd(),
          TI = Math.max(0, Math.min(4294967295, Math.round(WI)));
        return null !== QI && (0, JI.hf)(QI, 0, RI, sI, TI, PQ.encode(II))
      }
      recordPlayerKilled(II, RI, sI, WI) {
        const QI = this.deps.cmd();
        return null !== QI && (0, JI.rf)(QI, 0, II, RI, Math.max(0, sI), PQ.encode(WI))
      }
      recordKillfeed(II, RI, sI) {
        var WI, QI;
        const TI = this.deps.cmd(),
          eI = function(II) {
            const RI = II.reduce(((II, RI) => {
                var sI;
                return II + cW.tb + (null !== (sI = null === RI || void 0 === RI ? void 0 : RI.byteLength) && void 0 !== sI ? sI : 0)
              }), 0),
              sI = new Uint8Array(RI),
              WI = new DataView(sI.buffer);
            let QI = 0;
            for (const eI of II) {
              var TI;
              WI.setUint16(QI, null !== (TI = null === eI || void 0 === eI ? void 0 : eI.byteLength) && void 0 !== TI ? TI : cI.Vc, !0), QI += cW.tb, null !== eI && (sI.set(eI, QI), QI += eI.byteLength)
            }
            return sI
          }([yQ(II.name), yQ(II.colour), yQ(RI.name), yQ(RI.colour), yQ(sI)]);
        return null !== TI && (0, JI.kf)(TI, 0, null !== (WI = II.id) && void 0 !== WI ? WI : JI.Ec, null !== (QI = RI.id) && void 0 !== QI ? QI : JI.Ec, eI)
      }
      recorderSession(II, RI) {
        this.deps.recorder.session({
          session: RI,
          lobbyType: II.lobbyType,
          game: II.gameNameWithVariation,
          lobby: II.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.JgI()
      }
      filePartDone(II, RI) {
        this.deps.recorder.filePartDone(II, RI)
      }
      fileDone(II) {
        this.deps.recorder.fileDone(II)
      }
    }
    const IT = -2147483648;
    class RT {
      constructor(II) {
        var RI;
        this.deps = II, this.state = bW.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (RI = II.now) && void 0 !== RI ? RI : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var II, RI, sI;
        return null === (II = null === (RI = (sI = this.deps).live) || void 0 === RI ? void 0 : RI.call(sI)) || void 0 === II || II
      }
      activated(II) {
        var RI, sI;
        this.live && (this.viewerShown(!0 === (null === (RI = (sI = this.deps).viewerOpen) || void 0 === RI ? void 0 : RI.call(sI))), this.deps.client.recorderSession(II, (0, NQ.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var II, RI;
        this.live && (this.state.recording || !0 !== (null === (II = (RI = this.deps).viewerOpen) || void 0 === II ? void 0 : II.call(RI))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(cI.fd.ToggleRecording)) : this.deps.notify(UQ.d.appCantSave) : this.deps.notify(UQ.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(cI.fd.SaveClip) : this.deps.notify(UQ.d.appCantSave) : this.deps.notify(UQ.d.clippingNotOn)
      }
      viewerShown(II) {
        this.live && this.deps.client.recorderControl(II ? cI.fd.ViewerOpened : cI.fd.ViewerClosed)
      }
      setPrefs(II, RI) {
        if (this.live) {
          const sI = II && this.deps.canDownload();
          sI && this.releaseOptions(), this.deps.client.recorderPrefs(sI, RI)
        }
      }
      setAllOptions(II) {
        var RI;
        this.live && (null === (RI = this.heldOptions) || void 0 === RI || RI.clear(), II.forEach(((II, RI) => {
          this.sendOption(RI, II)
        })))
      }
      setOption(II, RI) {
        this.live && (this.heldOptions ? this.heldOptions.set(II, RI) : this.sendOption(II, RI))
      }
      releaseOptions() {
        const II = this.heldOptions;
        if (II) {
          this.heldOptions = null;
          for (const [RI, sI] of II) this.sendOption(RI, sI)
        }
      }
      sendOption(II, RI) {
        var sI;
        this.deps.client.recorderOption(II, void 0 === RI || null === RI ? null : null !== (sI = JSON.stringify(RI)) && void 0 !== sI ? sI : null)
      }
      recordFlyingText(II, RI, sI, WI) {
        this.live && this.deps.client.recordFlyingText(II, RI, sI, WI)
      }
      recordPlayerKilled(II, RI, sI, WI) {
        this.live && this.deps.client.recordPlayerKilled(II, RI, sI, WI)
      }
      recordKillfeed(II, RI, sI) {
        this.live && this.deps.client.recordKillfeed(II, RI, sI)
      }
      nA() {
        let II = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, II = {
            ...II,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const RI = Math.floor((this.now() - this.recordingSince) / 1e3);
          RI !== II.seconds && (II = {
            ...II,
            seconds: RI
          })
        }
        this.set(II)
      }
      onEvent(II) {
        var RI, sI;
        const {
          notify: WI
        } = this.deps, QI = UQ.d;
        switch (II.what) {
          case cI.cd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), WI(QI.recordingStarted);
            break;
          case cI.cd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && WI(QI.recordingStopped), this.saveState(cI.qd.Recording, "saving");
            break;
          case cI.cd.RecordingDiscarded:
            this.stopRecording(), WI(QI.recordingDiscarded);
            break;
          case cI.cd.RecordingTurnedOff:
            this.stopRecording(), WI(QI.recordingTurnedOff);
            break;
          case cI.cd.LimitReached:
            this.deps.canDownload() && WI(QI.limitReached);
            break;
          case cI.cd.ClipSaved:
            this.saveState(cI.qd.Clip, "saving");
            break;
          case cI.cd.ClipEmpty:
            WI(QI.clipEmpty);
            break;
          case cI.cd.ClippingNotOn:
            WI(QI.clippingNotOn);
            break;
          case cI.cd.Disallowed:
            WI(QI.disallowed);
            break;
          case cI.cd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case cI.cd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case cI.cd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case cI.cd.SaveBusy:
            null === (RI = (sI = this.deps).onSaveState) || void 0 === RI || RI.call(sI, II.kind, "busy"), WI(QI.saveBusy);
            break;
          case cI.cd.CloseViewerFirst:
            WI(QI.closeViewerFirst)
        }
      }
      fileReady(II, RI) {
        if (!this.deps.canDownload()) return this.saveState(II, "failed"), void this.deps.notify(UQ.d.appCantSave);
        this.deps.download(RI), this.saveState(II, "done"), this.deps.notify(II === cI.qd.Clip ? UQ.d.clipSaved : UQ.d.recordingSaved)
      }
      failed(II) {
        this.saveState(II, "failed"), this.deps.notify(II === cI.qd.Clip ? UQ.d.clipFailed : UQ.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(bW.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(II, RI) {
        var sI, WI;
        null === (sI = (WI = this.deps).onSaveState) || void 0 === sI || sI.call(WI, II, RI)
      }
      set(II) {
        II !== this.state && (this.state = II, this.deps.onState(II))
      }
    }
    const sT = new TextDecoder;

    function WT(II, RI, sI, WI) {
      const QI = [];
      for (let TI = 0; TI < WI; TI++) {
        if (RI + cW.tb > sI) return null;
        const WI = II.getUint16(RI, !0);
        if (RI += cW.tb, WI !== cI.Vc) {
          if (RI + WI > sI) return null;
          QI.push(sT.decode(new Uint8Array(II.buffer, II.byteOffset + RI, WI))), RI += WI
        } else QI.push(null)
      }
      return RI === sI ? QI : null
    }

    function QT(II, RI) {
      let sI = new DataView(new ArrayBuffer(0)),
        WI = !0;
      const QI = {
        replayFailed: (RI, sI, WI) => {
          II.replayFailed({
            reason: RI,
            code: sI,
            version: WI
          })
        },
        replayOption: (RI, QI, TI, eI) => {
          const gI = function(II, RI, sI, WI) {
            switch (RI) {
              case cI.rd.Cleared:
                return 0 === WI ? null : void 0;
              case cI.rd.Text:
                return sT.decode(new Uint8Array(II.buffer, II.byteOffset + sI, WI));
              case cI.rd.Int:
                return WI === Int32Array.BYTES_PER_ELEMENT ? II.getInt32(sI, !0) : void 0;
              case cI.rd.Double:
                return WI === Float64Array.BYTES_PER_ELEMENT ? II.getFloat64(sI, !0) : void 0;
              default:
                return
            }
          }(sI, QI, TI, eI);
          void 0 !== gI ? II.replayOption({
            key: RI,
            value: gI
          }) : WI = !1
        },
        replayUiEvent: (RI, QI, TI, eI, gI, MI) => {
          const OI = function(II, RI, sI, WI, QI, TI, eI) {
            const gI = TI + eI;
            switch (RI) {
              case cI.vd.FlyingText: {
                const eI = WT(II, TI, gI, 1);
                return null !== eI && null !== eI[0] ? {
                  what: RI,
                  YQ: sI,
                  fQ: WI,
                  angle: QI,
                  contentJson: eI[0]
                } : null
              }
              case cI.vd.PlayerKilled: {
                const WI = WT(II, TI, gI, 3);
                return WI ? {
                  what: RI,
                  killstreak: sI,
                  dead: WI[0],
                  killer: WI[1],
                  withItem: WI[2]
                } : null
              }
              case cI.vd.Killfeed: {
                const sI = WT(II, TI, gI, 7);
                return sI ? {
                  what: RI,
                  killerId: sI[0],
                  killerName: sI[1],
                  killerColour: sI[2],
                  victimId: sI[3],
                  victimName: sI[4],
                  victimColour: sI[5],
                  withItem: sI[6]
                } : null
              }
              default:
                return null
            }
          }(sI, RI, QI, TI, eI, gI, MI);
          null !== OI ? II.replayUiEvent(OI) : WI = !1
        },
        replayFilePart: (sI, QI, TI, eI) => {
          const gI = RI();
          TI + eI > gI.byteLength ? WI = !1 : II.filePart(sI, QI, new Uint8Array(gI, TI, eI).slice())
        },
        replayFileReady: (RI, sI, WI, QI) => {
          II.fileReady({
            save: RI,
            kind: sI,
            parts: WI,
            bytes: QI
          })
        },
        recorderEvent: (RI, sI, WI) => {
          II.recorderEvent({
            what: RI,
            kind: sI,
            save: WI
          })
        },
        replayOpened: (RI, WI, QI) => {
          II.replayOpened(sT.decode(new Uint8Array(sI.buffer, sI.byteOffset + WI, QI)))
        }
      };
      return (II, RI, TI, eI) => !(II < cI.W.ReplayFailed || II > cI.W.RecorderEvent) && (sI = RI, WI = !0, (0, JI.Ud)(II, RI, TI, eI, QI) && WI)
    }

    function TT(II) {
      let RI = null;
      const sI = QT(II, (() => {
        if (null === RI) throw new Error("a recorder event read outside recorderEventReader's call");
        return RI.buffer
      }));
      return (II, WI) => {
        RI = WI;
        try {
          ! function(II, RI) {
            const sI = II.slice(),
              WI = new DataView(sI.buffer);
            for (let QI = 0; QI < sI.byteLength;) {
              if (QI + cI.V > sI.byteLength) throw new Error(`the recorder module's events end mid-head at ${QI}`);
              const II = WI.getUint32(QI, !0),
                TI = 65535 & II,
                eI = II >>> 16,
                gI = QI + cI.V;
              if (gI + eI > sI.byteLength || !RI(TI, WI, gI, eI)) throw new Error(`the recorder module wrote a malformed event ${TI} (${eI} bytes) at ${QI}`);
              QI = gI + (0, cI.Ge)(eI)
            }
          }(II, sI)
        } finally {
          RI = null
        }
      }
    }
    class eT {
      constructor(II, RI) {
        this.acks = II, this.handlers = RI, this.parts = new Map
      }
      onPart(II, RI, sI) {
        let WI = this.parts.get(II);
        WI || (WI = [], this.parts.set(II, WI)), WI[RI] = sI, this.acks.filePartDone(II, RI)
      }
      onReady(II) {
        var RI;
        const sI = null !== (RI = this.parts.get(II.save)) && void 0 !== RI ? RI : [];
        this.parts.delete(II.save);
        const WI = function(II, RI, sI) {
          if (II.length !== RI) return null;
          let WI = 0;
          for (let eI = 0; eI < RI; eI++) {
            if (void 0 === II[eI]) return null;
            WI += II[eI].byteLength
          }
          if (WI !== sI) return null;
          if (1 === RI) return II[0];
          const QI = new Uint8Array(sI);
          let TI = 0;
          for (const eI of II) QI.set(eI, TI), TI += eI.byteLength;
          return QI
        }(sI, II.parts, II.bytes);
        this.acks.fileDone(II.save), null === WI ? this.handlers.fileIncomplete(II.save, II.kind) : this.handlers.fileReady(II.save, II.kind, WI)
      }
      onDiscarded(II) {
        this.parts.delete(II)
      }
    }

    function gT() {
      return sI.e(80).then((() => sI(67037)))
    }
    class MT {
      constructor(II) {
        var RI;
        this.deps = II, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: sI
        } = II;
        this.recorder = new RT({
          client: sI,
          live: () => {
            var II;
            return !0 !== (null === (II = this.viewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          viewerOpen: II.viewerOpen,
          notify: II.notify,
          download: RI => {
            var sI;
            null === (sI = II.download) || void 0 === sI || sI.call(II, RI)
          },
          canDownload: null !== (RI = II.canDownload) && void 0 !== RI ? RI : () => !0,
          onState: II.onRecorderState,
          onSaveState: II.onSaveState
        }), this.parts = new eT(sI, {
          fileReady: (II, RI, sI) => {
            var WI;
            RI === cI.qd.Edited ? null === (WI = this.viewer) || void 0 === WI || WI.saveDone(sI) : this.recorder.fileReady(RI, sI)
          },
          fileIncomplete: (II, RI) => {
            this.saveFailed(RI)
          }
        });
        const WI = {
          replayFailed: II => {
            var RI;
            null === (RI = this.viewer) || void 0 === RI || RI.onFailed(II)
          },
          replayOption: RI => {
            var sI;
            null === (sI = II.onReplayOption) || void 0 === sI || sI.call(II, RI)
          },
          replayUiEvent: RI => {
            var sI;
            null === (sI = II.onReplayUiEvent) || void 0 === sI || sI.call(II, RI)
          },
          filePart: (II, RI, sI) => {
            this.parts.onPart(II, RI, sI)
          },
          fileReady: II => {
            this.parts.onReady(II)
          },
          replayOpened: RI => {
            var sI;
            null === (sI = II.onReplayOpened) || void 0 === sI || sI.call(II, RI)
          },
          recorderEvent: II => {
            var RI;
            switch (II.what) {
              case cI.cd.FileDiscarded:
                this.parts.onDiscarded(II.save);
                break;
              case cI.cd.SaveFailed:
                this.saveFailed(II.kind);
                break;
              case cI.cd.SaveBusy:
                if (null !== (RI = this.viewer) && void 0 !== RI && RI.savePending) {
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
        this.sink = function(II, RI) {
          return {
            onReplayEvent: QT(II, RI)
          }
        }(WI, II.buffer), this.recorderEvents = TT(WI)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var II;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (II = this.deps.loadViewer) && void 0 !== II ? II : gT)().catch((II => {
          throw this.viewerChunk = null, II
        })), this.viewerChunk.then((II => (this.viewer ??= new II.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var II, RI;
            null === (II = (RI = this.deps).onViewerChange) || void 0 === II || II.call(RI)
          }
        }), this.viewer))))
      }
      activated(II) {
        this.recorder.activated(II)
      }
      afterFrame(II) {
        try {
          II > 0 && this.recorder.nA()
        } finally {
          var RI;
          null === (RI = this.viewer) || void 0 === RI || RI.afterFrame()
        }
      }
      end() {
        var II;
        null === (II = this.viewer) || void 0 === II || II.end()
      }
      saveFailed(II) {
        var RI;
        II === cI.qd.Edited ? null === (RI = this.viewer) || void 0 === RI || RI.saveFailed(!1) : this.recorder.failed(II)
      }
    }
    var OT = sI(44239),
      lT = sI(44254),
      AT = sI(6455),
      cT = sI(44377);
    class zT {
      constructor(II) {
        this.deps = II, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(II, RI) {
        if (!this.deps.live() || 0 === II && 0 === RI) return;
        const sI = (0, BI.w)(0, performance.now()),
          WI = this.deps.dragScale();
        (0, cT.i)((() => {
          (0, BI.D)(cI.xb.MouseDown, 0, 0, 0, sI), (0, BI.D)(cI.xb.MouseMove, 0, II * WI, RI * WI, 0), (0, BI.D)(cI.xb.MouseUp, 0, 0, 0, sI)
        }))
      }
      move(II) {
        var RI, sI;
        this.analogue[0] = null !== (RI = null === II || void 0 === II ? void 0 : II.x) && void 0 !== RI ? RI : 0, this.analogue[1] = null !== (sI = null === II || void 0 === II ? void 0 : II.y) && void 0 !== sI ? sI : 0, this.send()
      }
      holdVertical(II, RI) {
        const sI = "freeCamUp" === II ? JI.Hb.Up : JI.Hb.Down;
        this.keys = RI ? this.keys | sI : this.keys & ~sI, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const II = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== II && !(0, JI.oe)(II, 0, this.analogue, this.keys)
      }
    }
    var JT = sI(5538),
      qT = sI(936),
      XT = sI(329),
      wT = sI(117),
      ET = sI(36525),
      kT = sI(908),
      bT = sI(10878);

    function xT() {
      const II = WI.b.get("clientEscMenuOptions"),
        RI = (0, qT.N)(II);
      return {
        mouse: (0, wT.isMobile)() ? RI : II.mouseSensitivity,
        touch: RI,
        fovPercent: (0, qT.r)(II)
      }
    }

    function ST() {
      const II = WI.b.get("clientEscMenuOptions"),
        RI = WI.b.get("isTouchScreen") ? (0, qT.N)(II) : II.mouseSensitivity,
        sI = xT().mouse;
      return sI > 0 ? RI / sI : 1
    }

    function HT(II) {
      const RI = () => {
        II.setSoundPrefs(WI.b.get("soundVolume"), WI.b.get("soundOnFromAd"))
      };
      let sI = null;
      const QI = () => {
        const {
          showFog: RI,
          enableLighting: QI,
          fogChunkDistance: TI,
          chunkFadeIn: eI
        } = WI.b.get("clientEscMenuOptions"), gI = {
          showFog: RI,
          lighting: QI,
          fogChunks: TI,
          chunkFade: eI,
          cellLight: (0, JT.j)("cellLight") ? (0, JT.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        sI && (0, cI.se)(sI) === (0, cI.se)(gI) && sI.fogChunks === TI || (sI = gI, II.setEnvPrefs(sI))
      };
      let TI = null;
      const gI = () => {
        const RI = function() {
          const II = WI.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: WI.b.get("areNametagsHidden"),
            crouchToggle: II.crouchIsToggle,
            bhopDisabled: II.disableBunnyHopping,
            disableBobbing: II.disableBobbing,
            hitFreezeOff: !II.hitFreeze,
            hitFreezeFull: II.hitFreezeFull,
            ezTowering: II.ezTowering ? (0, XT.d)() : null,
            ezBridging: II.ezBridging,
            showChunkBorders: II.showChunkBorders,
            touchWalk: !(0, bT.f)(),
            edgeGuard: II.touchEdgeGuard,
            edgeGuardLong: (0, kT.d)(),
            nametagCutDistance: (0, ET.h)()
          }
        }();
        (0, rI.Be)(TI, RI) || (TI = RI, II.setUiPrefs(RI))
      };
      let MI = null;
      const OI = () => {
        const RI = xT();
        (0, rI.Be)(MI, RI) || (MI = RI, II.setLookPrefs(RI))
      };
      RI(), QI(), gI(), OI();
      const lI = [(0, eI.o)("appManagerUpdated|soundVolume", RI), (0, eI.o)("appManagerUpdated|soundOnFromAd", RI), (0, eI.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        QI(), gI(), OI()
      })), (0, eI.o)(bT.d, gI), (0, eI.o)("appManagerUpdated|enabledDebugFeatures", QI), (0, eI.o)("appManagerUpdated|areNametagsHidden", gI), (0, eI.o)("appManagerUpdated|showDistantNametags", gI), (0, qT.O)(OI)];
      return () => {
        for (const II of lI) II()
      }
    }
    var pT = sI(44348),
      vT = sI(44350);
    var KT = (0, vT.e)("lend"),
      rT = (0, vT.e)("starting"),
      dT = (0, vT.e)("generation"),
      jT = (0, vT.e)("end");
    class nT {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, jT, {
          value: ZT
        }), Object.defineProperty(this, KT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dT, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, pT.d)(this, KT)[KT] || (0, pT.d)(this, rT)[rT]
      }
      async start(II) {
        if (this.active) return "busy";
        const RI = (0, pT.d)(this, dT)[dT];
        (0, pT.d)(this, rT)[rT] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, pT.d)(this, rT)[rT] = !1
        }
        if (RI !== (0, pT.d)(this, dT)[dT]) return "refused";
        const sI = this.deps.beginSave();
        if (!sI) return "refused";
        const WI = Number(BigInt.asUintN(32, II)),
          QI = Number(BigInt.asUintN(32, II >> 32n));
        let TI = "refused";
        return this.deps.recorderCall(((II, RI) => {
          const eI = sI.editState,
            gI = II.stage(eI.length);
          0 !== gI ? (new Uint8Array(RI.buffer, gI, eI.length).set(eI), II.kMI(sI.headLen, WI, QI) && (TI = "sealing")) : TI = "tooLarge"
        }), !0), "sealing" !== TI ? (sI.end(), TI) : ((0, pT.d)(this, KT)[KT] = sI, "sealing")
      }
      beforeRecorderStep() {
        const II = (0, pT.d)(this, KT)[KT];
        if (!II) return null;
        let RI = -1,
          sI = 0;
        if (!this.deps.recorderCall((II => {
            RI = II.bMI(), RI > 0 && (sI = II.xMI())
          }))) return (0, pT.d)(this, jT)[jT](II, "stopped");
        if (RI < 0) return (0, pT.d)(this, jT)[jT](II, "read");
        if (0 === RI) return null;
        const WI = II.head(sI, RI);
        let QI = !1;
        if (WI && this.deps.recorderCall(((II, sI) => {
            const TI = II.stage(RI);
            0 !== TI && (new Uint8Array(sI.buffer, TI, RI).set(WI), QI = !0)
          }), !0), QI) return null;
        const TI = II.givenUp();
        this.deps.recorderCall((II => {
          II.HMI()
        }));
        const eI = (0, pT.d)(this, jT)[jT](II, TI ? "givenUp" : "stopped");
        return TI && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), eI
      }
      stop() {
        (0, pT.d)(this, dT)[dT]++;
        const II = (0, pT.d)(this, KT)[KT];
        II && (this.deps.recorderCall((II => {
          II.HMI()
        })), (0, pT.d)(this, jT)[jT](II, "stopped"))
      }
    }

    function ZT(II, RI) {
      return (0, pT.d)(this, KT)[KT] = null, II.end(), RI
    }

    function LT(II, RI) {
      const sI = new Uint8Array(4),
        WI = new DataView(sI.buffer);
      return WI.setUint8(0, II ? 1 : 0), WI.setUint16(2, Math.max(0, Math.min(65535, Math.round(RI))), !0), sI
    }

    function CT(II, RI) {
      return II > function(II) {
        return 16777216 + 314572.8 * Math.max(0, II)
      }(RI) + 33554432
    }
    let FT = null;

    function iT(II) {
      return FT ??= async function(II) {
        const RI = II.loadInFlight();
        RI && await RI.catch((() => {}));
        if (II.trapped()) return "trapped";
        if (II.busy() || !CT(II.memoryBytes(), II.clipSeconds())) return "gA";
        II.unload();
        let sI = !1;
        try {
          sI = await II.load()
        } catch {
          sI = !1
        }
        if (!sI) return II.trapped() ? "trapped" : II.pJ() ? "pJ" : "failed";
        return "recycled"
      }(II).finally((() => {
        FT = null
      })), FT
    }
    const mT = "Replay recording couldn't load, so try again.",
      VT = "Replay recording stopped working, so reload the page to record replays again.",
      DT = new Set([cI.fd.ToggleRecording, cI.fd.SaveClip]);
    var BT = (0, vT.e)("bindings"),
      tT = (0, vT.e)("module"),
      fT = (0, vT.e)("memory"),
      YT = (0, vT.e)("trapped"),
      UT = (0, vT.e)("pJ"),
      GT = (0, vT.e)("recycleDue"),
      uT = (0, vT.e)("loading"),
      NT = (0, vT.e)("generation"),
      aT = (0, vT.e)("viewDrawn"),
      oT = (0, vT.e)("clip"),
      PT = (0, vT.e)("session"),
      yT = (0, vT.e)("control"),
      hT = (0, vT.e)("deferred"),
      Ie = (0, vT.e)("coreU8"),
      Re = (0, vT.e)("coreU32"),
      se = (0, vT.e)("moduleU8"),
      We = (0, vT.e)("edited"),
      Qe = (0, vT.e)("sendSession"),
      Te = (0, vT.e)("checkNotInEvents"),
      ee = (0, vT.e)("clipping"),
      ge = (0, vT.e)("busy"),
      Me = (0, vT.e)("use"),
      Oe = (0, vT.e)("ensureLoaded"),
      le = (0, vT.e)("loadOnce"),
      Ae = (0, vT.e)("recycleAfterStep"),
      ce = (0, vT.e)("settleRecycle"),
      ze = (0, vT.e)("load"),
      Je = (0, vT.e)("attach"),
      qe = (0, vT.e)("resendHeld"),
      Xe = (0, vT.e)("recycle"),
      we = (0, vT.e)("send"),
      Ee = (0, vT.e)("unload"),
      ke = (0, vT.e)("dropModule"),
      be = (0, vT.e)("coreBytes"),
      xe = (0, vT.e)("coreWords"),
      Se = (0, vT.e)("moduleBytes"),
      He = (0, vT.e)("loadFailed"),
      pe = (0, vT.e)("call"),
      ve = (0, vT.e)("guard"),
      Ke = (0, vT.e)("trapOn");
    class re {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, Ke, {
          value: ye
        }), Object.defineProperty(this, ve, {
          value: Pe
        }), Object.defineProperty(this, pe, {
          value: oe
        }), Object.defineProperty(this, He, {
          value: ae
        }), Object.defineProperty(this, Se, {
          value: Ne
        }), Object.defineProperty(this, xe, {
          value: ue
        }), Object.defineProperty(this, be, {
          value: Ge
        }), Object.defineProperty(this, ke, {
          value: Ue
        }), Object.defineProperty(this, Ee, {
          value: Ye
        }), Object.defineProperty(this, we, {
          value: fe
        }), Object.defineProperty(this, Xe, {
          value: te
        }), Object.defineProperty(this, qe, {
          value: Be
        }), Object.defineProperty(this, Je, {
          value: De
        }), Object.defineProperty(this, ze, {
          value: Ve
        }), Object.defineProperty(this, ce, {
          value: me
        }), Object.defineProperty(this, Ae, {
          value: ie
        }), Object.defineProperty(this, le, {
          value: Fe
        }), Object.defineProperty(this, Oe, {
          value: Ce
        }), Object.defineProperty(this, Me, {
          value: Le
        }), Object.defineProperty(this, ge, {
          value: Ze
        }), Object.defineProperty(this, ee, {
          value: ne
        }), Object.defineProperty(this, Te, {
          value: je
        }), Object.defineProperty(this, Qe, {
          value: de
        }), Object.defineProperty(this, BT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, UT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, GT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NT, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, aT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ie, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Re, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, se, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, We, {
          writable: !0,
          value: void 0
        }), (0, pT.d)(this, We)[We] = new nT({
          ensureLoaded: () => (0, pT.d)(this, Oe)[Oe](),
          recorderCall: (II, RI) => {
            RI && (0, pT.d)(this, Te)[Te]("an edited save's stage");
            const sI = (0, pT.d)(this, pe)[pe](((RI, sI) => (II(RI, sI), !0)));
            return null !== sI && void 0 !== sI && sI
          },
          beginSave: II.beginSave,
          givenUp: II.givenUp
        })
      }
      get active() {
        return null !== (0, pT.d)(this, tT)[tT]
      }
      get trapped() {
        return (0, pT.d)(this, YT)[YT]
      }
      get loading() {
        return null !== (0, pT.d)(this, uT)[uT]
      }
      prefetch() {
        (0, pT.d)(this, UT)[UT] || (0, pT.d)(this, YT)[YT] || (0, pT.d)(this, tT)[tT] || (0, pT.d)(this, uT)[uT] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, pT.d)(this, aT)[aT] = !0, (0, pT.d)(this, ee)[ee]() && (0, pT.d)(this, Me)[Me]()
      }
      prefs(II, RI) {
        (0, pT.d)(this, oT)[oT] = {
          on: II,
          seconds: RI
        }, (0, pT.d)(this, we)[we](cI.bd.Prefs, LT(II, RI)), II && (0, pT.d)(this, aT)[aT] && (0, pT.d)(this, Me)[Me]()
      }
      control(II) {
        const RI = function(II) {
          return new Uint8Array([II, 0, 0, 0])
        }(II);
        if (DT.has(II)) {
          if (!(0, pT.d)(this, YT)[YT]) return (0, pT.d)(this, tT)[tT] ? void(0, pT.d)(this, we)[we](cI.bd.Control, RI) : ((0, pT.d)(this, yT)[yT] = RI, void(0, pT.d)(this, Me)[Me]());
          this.deps.failed(VT)
        } else(0, pT.d)(this, UT)[UT] || this.deps.coreCommand(cI.bd.Control, RI)
      }
      session(II) {
        (0, pT.d)(this, PT)[PT] = II, (0, pT.d)(this, Qe)[Qe](II)
      }
      filePartDone(II, RI) {
        (0, pT.d)(this, we)[we](cI.bd.FilePartDone, function(II, RI) {
          const sI = new Uint8Array(8),
            WI = new DataView(sI.buffer);
          return WI.setUint32(0, II, !0), WI.setUint32(4, RI, !0), sI
        }(II, RI))
      }
      fileDone(II) {
        return (0, pT.d)(this, we)[we](cI.bd.FileDone, function(II) {
          const RI = new Uint8Array(4);
          return new DataView(RI.buffer).setUint32(0, II, !0), RI
        }(II)), (0, pT.d)(this, Ae)[Ae]()
      }
      saveEdited(II) {
        return (0, pT.d)(this, Te)[Te]("saveEdited"), (0, pT.d)(this, We)[We].start(II)
      }
      afterFrame() {
        if (!(0, pT.d)(this, tT)[tT]) return;
        "read" === (0, pT.d)(this, We)[We].beforeRecorderStep() && (0, pT.d)(this, Ae)[Ae]();
        const II = (0, pT.d)(this, GT)[GT];
        (0, pT.d)(this, GT)[GT] = null;
        const RI = (0, pT.d)(this, tT)[tT],
          sI = (0, pT.d)(this, fT)[fT];
        if (!RI || !sI) return void(null === II || void 0 === II || II.resolve((0, pT.d)(this, YT)[YT] ? "trapped" : "gA"));
        const {
          core: WI
        } = this.deps, QI = WI.cgI(2);
        let TI, eI, gI, MI, OI = 0,
          lI = 0;
        if (0 !== QI) {
          var AI, cI;
          const II = (0, pT.d)(this, xe)[xe]();
          OI = null !== (AI = II[QI >>> 2]) && void 0 !== AI ? AI : 0, lI = null !== (cI = II[1 + (QI >>> 2)]) && void 0 !== cI ? cI : 0
        }
        try {
          if (lI > 0) {
            const II = RI.feed(lI);
            0 !== II && (0, pT.d)(this, Se)[Se](sI).set((0, pT.d)(this, be)[be]().subarray(OI, OI + lI), II)
          }
          TI = RI.step(), eI = RI.KMI(), gI = RI.rMI(), MI = RI.dMI()
        } catch (zI) {
          if (!(0, pT.d)(this, Ke)[Ke](zI)) throw null === II || void 0 === II || II.resolve("gA"), zI;
          return void(null === II || void 0 === II || II.resolve("trapped"))
        }
        if (TI > 0) {
          const II = WI.lgI(2, TI);
          0 !== II && (0, pT.d)(this, be)[be]().set((0, pT.d)(this, Se)[Se](sI).subarray(eI, eI + TI), II)
        }
        if (gI > 0) {
          (0, pT.d)(this, hT)[hT] = [];
          try {
            this.deps.events(new Uint8Array(sI.buffer, MI, gI), sI)
          } catch (zI) {
            throw null === II || void 0 === II || II.resolve("gA"), zI
          } finally {
            const II = (0, pT.d)(this, hT)[hT];
            (0, pT.d)(this, hT)[hT] = null;
            for (const [RI, sI] of II)(0, pT.d)(this, we)[we](RI, sI)
          }
        }
        if (!(0, pT.d)(this, ee)[ee]() && !(0, pT.d)(this, ge)[ge]()) return (0, pT.d)(this, Ee)[Ee](), void(null === II || void 0 === II || II.resolve("gA"));
        null === II || void 0 === II || II.resolve((0, pT.d)(this, Xe)[Xe]())
      }
      dispose() {
        (0, pT.d)(this, UT)[UT] = !0, (0, pT.d)(this, Ee)[Ee]()
      }
    }

    function de(II) {
      (0, pT.d)(this, we)[we](cI.bd.Session, function(II) {
        const RI = new TextEncoder,
          sI = RI.encode(II.game).subarray(0, 65535),
          WI = RI.encode(II.lobby).subarray(0, 65535),
          QI = new Uint8Array(22 + sI.length + 2 + WI.length),
          TI = new DataView(QI.buffer);
        TI.setFloat64(0, II.unixMs, !0), TI.setBigUint64(8, BigInt.asUintN(64, II.session), !0), TI.setUint8(16, II.lobbyType);
        let eI = 20;
        for (const gI of [sI, WI]) TI.setUint16(eI, gI.length, !0), QI.set(gI, eI + 2), eI += 2 + gI.length;
        return QI
      }({
        ...II,
        unixMs: this.deps.unixNow()
      }))
    }

    function je(II) {
      false
    }

    function ne() {
      var II, RI;
      return null !== (II = null === (RI = (0, pT.d)(this, oT)[oT]) || void 0 === RI ? void 0 : RI.on) && void 0 !== II && II
    }

    function Ze() {
      const II = (0, pT.d)(this, tT)[tT];
      let RI = !0;
      if (II) try {
        RI = II.busy()
      } catch (sI) {
        if (!(0, pT.d)(this, Ke)[Ke](sI)) throw sI
      }
      return RI || (0, pT.d)(this, We)[We].active
    }
    async function Le() {
      !(0, pT.d)(this, UT)[UT] && this.deps.allowed() ? await (0, pT.d)(this, Oe)[Oe]() : (0, pT.d)(this, yT)[yT] = null
    }

    function Ce() {
      return (0, pT.d)(this, YT)[YT] || (0, pT.d)(this, UT)[UT] ? Promise.resolve(!1) : (0, pT.d)(this, tT)[tT] ? Promise.resolve(!0) : ((0, pT.d)(this, uT)[uT] ??= (0, pT.d)(this, le)[le](), (0, pT.d)(this, uT)[uT])
    }
    async function Fe() {
      let II = !1;
      try {
        return II = await (0, pT.d)(this, ze)[ze](), II
      } finally {
        II || ((0, pT.d)(this, yT)[yT] = null), (0, pT.d)(this, uT)[uT] = null
      }
    }

    function ie() {
      if (!(0, pT.d)(this, tT)[tT]) return Promise.resolve((0, pT.d)(this, YT)[YT] ? "trapped" : "gA");
      if (!(0, pT.d)(this, GT)[GT]) {
        let II = () => {};
        const RI = new Promise((RI => {
          II = RI
        }));
        (0, pT.d)(this, GT)[GT] = {
          promise: RI,
          resolve: II
        }
      }
      return (0, pT.d)(this, GT)[GT].promise
    }

    function me(II) {
      const RI = (0, pT.d)(this, GT)[GT];
      (0, pT.d)(this, GT)[GT] = null, null === RI || void 0 === RI || RI.resolve(II)
    }
    async function Ve() {
      let II = (0, pT.d)(this, BT)[BT];
      if (!II) {
        const RI = (0, pT.d)(this, NT)[NT];
        try {
          II = await this.deps.load()
        } catch (sI) {
          return RI === (0, pT.d)(this, NT)[NT] && await (0, pT.d)(this, He)[He](sI), !1
        }
        if (RI !== (0, pT.d)(this, NT)[NT]) return this.deps.unload(), !1;
        const WI = II,
          QI = (0, pT.d)(this, ve)[ve]((() => WI.bgI()));
        if (void 0 === QI) return !1;
        const TI = this.deps.core.xgI();
        if (QI !== TI) return await (0, pT.d)(this, He)[He](new Error(`recorder port version ${QI}, the core's ${TI}`)), !1;
        (0, pT.d)(this, BT)[BT] = II
      }
      const RI = II;
      try {
        if (!(0, pT.d)(this, ve)[ve]((() => ((0, pT.d)(this, tT)[tT] = new RI.jMI, (0, pT.d)(this, fT)[fT] = RI.pMI(), !0)))) return !1;
        (0, pT.d)(this, qe)[qe]();
        const II = (0, pT.d)(this, yT)[yT];
        return (0, pT.d)(this, yT)[yT] = null, II && (0, pT.d)(this, we)[we](cI.bd.Control, II), (0, pT.d)(this, Je)[Je]()
      } catch (sI) {
        return (0, pT.d)(this, Ee)[Ee](), await (0, pT.d)(this, He)[He](sI), !1
      }
    }

    function De() {
      return this.deps.core.AgI(0), 1 === this.deps.core.AgI(1) || ((0, pT.d)(this, Ee)[Ee](), this.deps.failed(mT), !1)
    }

    function Be() {
      (0, pT.d)(this, oT)[oT] && (0, pT.d)(this, we)[we](cI.bd.Prefs, LT((0, pT.d)(this, oT)[oT].on, (0, pT.d)(this, oT)[oT].seconds)), (0, pT.d)(this, PT)[PT] && (0, pT.d)(this, Qe)[Qe]((0, pT.d)(this, PT)[PT])
    }

    function te() {
      return iT({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var II, RI;
          return null !== (II = null === (RI = (0, pT.d)(this, oT)[oT]) || void 0 === RI ? void 0 : RI.seconds) && void 0 !== II ? II : 0
        },
        trapped: () => (0, pT.d)(this, YT)[YT],
        busy: () => (0, pT.d)(this, ge)[ge](),
        loadInFlight: () => (0, pT.d)(this, uT)[uT],
        pJ: () => (0, pT.d)(this, UT)[UT],
        unload: () => {
          (0, pT.d)(this, Ee)[Ee]()
        },
        load: () => (0, pT.d)(this, Oe)[Oe]()
      })
    }

    function fe(II, RI) {
      (0, pT.d)(this, hT)[hT] ? (0, pT.d)(this, hT)[hT].push([II, RI]): (0, pT.d)(this, pe)[pe](((sI, WI) => {
        const QI = sI.vMI(RI.length);
        0 !== QI && (new Uint8Array(WI.buffer, QI, RI.length).set(RI), sI.command(II, RI.length))
      }))
    }

    function Ye() {
      (0, pT.d)(this, NT)[NT]++, (0, pT.d)(this, ce)[ce]("gA"), (0, pT.d)(this, We)[We].stop(), this.deps.core.AgI(0), (0, pT.d)(this, ke)[ke](), (0, pT.d)(this, YT)[YT] || ((0, pT.d)(this, BT)[BT] = null, this.deps.unload())
    }

    function Ue() {
      (0, pT.d)(this, pe)[pe]((II => {
        II.free()
      })), (0, pT.d)(this, tT)[tT] = null, (0, pT.d)(this, fT)[fT] = null, (0, pT.d)(this, se)[se] = null
    }

    function Ge() {
      var II;
      const RI = this.deps.coreBuffer();
      return (null === (II = (0, pT.d)(this, Ie)[Ie]) || void 0 === II ? void 0 : II.buffer) !== RI && ((0, pT.d)(this, Ie)[Ie] = new Uint8Array(RI)), (0, pT.d)(this, Ie)[Ie]
    }

    function ue() {
      var II;
      const RI = this.deps.coreBuffer();
      return (null === (II = (0, pT.d)(this, Re)[Re]) || void 0 === II ? void 0 : II.buffer) !== RI && ((0, pT.d)(this, Re)[Re] = new Uint32Array(RI, 0, RI.byteLength >>> 2)), (0, pT.d)(this, Re)[Re]
    }

    function Ne(II) {
      var RI;
      const sI = II.buffer;
      return (null === (RI = (0, pT.d)(this, se)[se]) || void 0 === RI ? void 0 : RI.buffer) !== sI && ((0, pT.d)(this, se)[se] = new Uint8Array(sI)), (0, pT.d)(this, se)[se]
    }
    async function ae(II) {
      await this.deps.staleOr(II, (() => {
        this.deps.failed(mT)
      }))
    }

    function oe(II) {
      const RI = (0, pT.d)(this, tT)[tT],
        sI = (0, pT.d)(this, fT)[fT];
      if (RI && sI) return (0, pT.d)(this, ve)[ve]((() => II(RI, sI)))
    }

    function Pe(II) {
      if (!(0, pT.d)(this, YT)[YT]) try {
        return II()
      } catch (RI) {
        if (!(0, pT.d)(this, Ke)[Ke](RI)) throw RI;
        return
      }
    }

    function ye(II) {
      return II instanceof WebAssembly.RuntimeError && ((0, pT.d)(this, YT)[YT] = !0, (0, pT.d)(this, tT)[tT] = null, (0, pT.d)(this, fT)[fT] = null, (0, pT.d)(this, se)[se] = null, (0, pT.d)(this, BT)[BT] = null, (0, pT.d)(this, yT)[yT] = null, (0, pT.d)(this, ce)[ce]("trapped"), this.deps.core.AgI(0), (0, pT.d)(this, We)[We].stop(), this.deps.crash(this.deps.markTrapped(II)), this.deps.failed(VT), !0)
    }
    var he = sI(41887);
    const Ig = new Map([
      ["skyblock", () => sI.e(66).then((() => sI(41882)))]
    ]);

    function Rg(II) {
      const RI = Ig.get(II);
      return RI ? RI().then((() => {
        const RI = (0, he.d)(II);
        if (!RI) throw new Error(`${II}'s replay hook module registered no hook`);
        return RI
      })) : null
    }
    class sg {
      constructor(II) {
        this.deps = II, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(II) {
        if (this.pending.clear(), II === this.game && null !== this.hook) return void(this.all = !0);
        const RI = ++this.generation;
        this.game = II, this.hook = null, this.all = !1;
        const sI = this.deps.loadHook(II);
        null === sI || void 0 === sI || sI.then((II => {
          RI === this.generation && (this.hook = II, this.all = !0)
        }), (II => {
          RI === this.generation && this.deps.onError(II)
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
          hook: RI
        } = this;
        if (null === RI || !II || !this.all && 0 === this.pending.size) return;
        const sI = this.deps.cmd();
        if (null === sI) return;
        const {
          api: WI
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: II,
            count: RI
          } = QW(WI, this.ids);
          this.ids = II;
          for (let sI = 0; sI < RI; sI++) this.pending.set(II[sI], !0)
        }
        const QI = this.ids = TW(this.ids, this.pending.size);
        let TI = 0;
        for (const OI of this.pending.keys()) QI[TI++] = OI;
        const eI = [],
          gI = eW(WI, QI, TI, ((II, RI) => {
            null !== RI && eI.push({
              serverId: II,
              info: RI,
              spawned: !0 === this.pending.get(II)
            })
          }));
        if (gI) {
          this.pending.clear();
          for (const {
              serverId: II,
              info: WI,
              spawned: QI
            }
            of eI) try {
            RI(WI, {
              setFacingTolerance: RI => {
                null === RI && QI || vs(sI, II, RI) || this.pending.set(II, QI)
              }
            })
          } catch (MI) {
            this.deps.onError(MI)
          }
        }
      }
    }
    var Wg = (0, vT.e)("bindings"),
      Qg = (0, vT.e)("module"),
      Tg = (0, vT.e)("memory"),
      eg = (0, vT.e)("trapped"),
      gg = (0, vT.e)("generation"),
      Mg = (0, vT.e)("loading"),
      Og = (0, vT.e)("lend"),
      lg = (0, vT.e)("givenUp"),
      Ag = (0, vT.e)("afterSave"),
      cg = (0, vT.e)("opens"),
      zg = (0, vT.e)("saveAskedAt"),
      Jg = (0, vT.e)("unload"),
      qg = (0, vT.e)("dropModule"),
      Xg = (0, vT.e)("loadFailed"),
      wg = (0, vT.e)("saveReadsBody"),
      Eg = (0, vT.e)("command"),
      kg = (0, vT.e)("call"),
      bg = (0, vT.e)("guard"),
      xg = (0, vT.e)("trapOn");
    class Sg {
      constructor(II) {
        this.deps = II, Object.defineProperty(this, xg, {
          value: ng
        }), Object.defineProperty(this, bg, {
          value: jg
        }), Object.defineProperty(this, kg, {
          value: dg
        }), Object.defineProperty(this, Eg, {
          value: rg
        }), Object.defineProperty(this, wg, {
          get: Kg,
          set: void 0
        }), Object.defineProperty(this, Xg, {
          value: vg
        }), Object.defineProperty(this, qg, {
          value: pg
        }), Object.defineProperty(this, Jg, {
          value: Hg
        }), Object.defineProperty(this, Wg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Qg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Tg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Mg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Og, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ag, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zg, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, pT.d)(this, Qg)[Qg] && null === (0, pT.d)(this, Ag)[Ag]
      }
      async open(II, RI) {
        if ((0, pT.d)(this, eg)[eg]) return cI.od.ModuleTrap;
        let sI = (0, pT.d)(this, Wg)[Wg];
        if (!sI) {
          const II = (0, pT.d)(this, gg)[gg];
          (0, pT.d)(this, Mg)[Mg]++;
          try {
            sI = await this.deps.load()
          } catch (QI) {
            return (0, pT.d)(this, Mg)[Mg]--, II !== (0, pT.d)(this, gg)[gg] ? "stopped" : (0, pT.d)(this, Xg)[Xg](QI, RI)
          }
          if ((0, pT.d)(this, Mg)[Mg]--, II !== (0, pT.d)(this, gg)[gg]) return (0, pT.d)(this, Wg)[Wg] || 0 !== (0, pT.d)(this, Mg)[Mg] || (0, pT.d)(this, eg)[eg] || this.deps.unload(), "stopped";
          if ((0, pT.d)(this, eg)[eg]) return cI.od.ModuleTrap;
          const WI = sI.bgI(),
            TI = this.deps.core.xgI();
          if (WI !== TI) return (0, pT.d)(this, Xg)[Xg](new Error(`replay port version ${WI}, the core's ${TI}`), RI);
          (0, pT.d)(this, Wg)[Wg] = sI
        }
        if (!(0, pT.d)(this, Qg)[Qg]) {
          const II = sI;
          if (!(0, pT.d)(this, bg)[bg]((() => {
              (0, pT.d)(this, Qg)[Qg] = new II.nMI, (0, pT.d)(this, Tg)[Tg] = II.ZMI()
            }))) return cI.od.ModuleTrap
        }
        let WI = !1;
        return (0, pT.d)(this, kg)[kg](((RI, sI) => {
          null !== (0, pT.d)(this, Ag)[Ag] && RI.step(0, 0);
          const QI = RI.stage(II.length);
          0 !== QI && (new Uint8Array(sI.buffer, QI, II.length).set(II), RI.open(), (0, pT.d)(this, lg)[lg] = (0, pT.d)(this, Og)[Og], (0, pT.d)(this, Ag)[Ag] = null, (0, pT.d)(this, cg)[cg]++, WI = !0)
        })) ? WI ? "opening" : cI.od.TooLarge : cI.od.ModuleTrap
      }
      beforeFrame(II) {
        const RI = (0, pT.d)(this, Qg)[Qg],
          sI = (0, pT.d)(this, Tg)[Tg];
        if (!RI || !sI || null !== (0, pT.d)(this, Ag)[Ag]) return;
        const {
          core: WI
        } = this.deps, QI = WI.wgI(II);
        if (QI < 0) return;
        const TI = Math.floor(QI);
        let eI, gI;
        try {
          eI = RI.step(TI, QI - TI), gI = RI.KMI()
        } catch (OI) {
          return void(0, pT.d)(this, xg)[xg](OI)
        }
        const MI = WI.lgI(1, eI);
        if (0 === MI) {
          const II = (0, pT.d)(this, kg)[kg]((II => {
            II.close()
          }));
          if (!II) return;
          return (0, pT.d)(this, wg)[wg] ? (0, pT.d)(this, Ag)[Ag] = "drop" : (0, pT.d)(this, qg)[qg](), void WI.XgI(cI.od.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), MI, eI).set(new Uint8Array(sI.buffer, gI, eI))
      }
      play() {
        (0, pT.d)(this, Eg)[Eg]((II => {
          II.play()
        }))
      }
      pause() {
        (0, pT.d)(this, Eg)[Eg]((II => {
          II.pause()
        }))
      }
      seek(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.seek(II, RI)
        }))
      }
      setMark(II, RI) {
        return (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.LMI(II, RI)
        }))
      }
      addKeyframe(II, RI) {
        return (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.CMI(II[0], II[1], II[2], RI[0], RI[1], RI[2])
        }))
      }
      setKeyframe(II, RI) {
        return (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.FMI(II, RI)
        }))
      }
      moveKeyframe(II, RI) {
        return (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.iMI(II, RI)
        }))
      }
      deleteKeyframes(II, RI) {
        return (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.mMI(II, RI)
        }))
      }
      crop(II, RI) {
        return null === (0, pT.d)(this, Og)[Og] && (0, pT.d)(this, Eg)[Eg]((sI => {
          sI.crop(II, RI)
        }))
      }
      beginSave() {
        const II = (0, pT.d)(this, zg)[zg];
        if ((0, pT.d)(this, zg)[zg] = null, null !== II && II !== (0, pT.d)(this, cg)[cg]) return null;
        let RI = 0,
          sI = null;
        if ((0, pT.d)(this, kg)[kg](((II, WI) => {
            RI = II.save(), 0 !== RI && (sI = new Uint8Array(WI.buffer, II.VMI(), II.DMI()).slice())
          })), 0 === RI || !sI) return null;
        const WI = {
          headLen: RI,
          editState: sI,
          givenUp: () => (0, pT.d)(this, lg)[lg] === WI,
          head: (II, RI) => {
            if ((0, pT.d)(this, Og)[Og] !== WI || !(0, pT.d)(this, wg)[wg]) return null;
            let sI = null;
            return (0, pT.d)(this, kg)[kg](((WI, QI) => {
              const TI = WI.BMI();
              0 !== TI && II >= 0 && RI >= 0 && II + RI <= TI && (sI = new Uint8Array(QI.buffer, WI.tMI() + II, RI))
            })), sI
          },
          end: () => {
            if ((0, pT.d)(this, Og)[Og] !== WI) return;
            (0, pT.d)(this, Og)[Og] = null, (0, pT.d)(this, lg)[lg] = null, (0, pT.d)(this, kg)[kg]((II => {
              II.fMI()
            }));
            const II = (0, pT.d)(this, Ag)[Ag];
            (0, pT.d)(this, Ag)[Ag] = null, "unload" === II ? (0, pT.d)(this, Jg)[Jg]() : "drop" === II && (0, pT.d)(this, qg)[qg]()
          }
        };
        return (0, pT.d)(this, Og)[Og] = WI, WI
      }
      askSave() {
        (0, pT.d)(this, zg)[zg] = (0, pT.d)(this, cg)[cg]
      }
      setSpeed(II) {
        (0, pT.d)(this, Eg)[Eg]((RI => {
          RI.YMI(II)
        }))
      }
      setCameraMode(II) {
        (0, pT.d)(this, Eg)[Eg]((RI => {
          RI.UMI(II)
        }))
      }
      close() {
        (0, pT.d)(this, Eg)[Eg]((II => {
          II.close()
        }))
      }
      stop() {
        (0, pT.d)(this, gg)[gg]++, (0, pT.d)(this, wg)[wg] && ((0, pT.d)(this, kg)[kg]((II => {
          II.close()
        })), (0, pT.d)(this, Qg)[Qg]) ? (0, pT.d)(this, Ag)[Ag] = "unload" : (0, pT.d)(this, Jg)[Jg]()
      }
    }

    function Hg() {
      (0, pT.d)(this, qg)[qg](), (0, pT.d)(this, eg)[eg] || ((0, pT.d)(this, Wg)[Wg] = null, this.deps.unload())
    }

    function pg() {
      (0, pT.d)(this, kg)[kg]((II => {
        II.free()
      })), (0, pT.d)(this, Qg)[Qg] = null, (0, pT.d)(this, Tg)[Tg] = null
    }
    async function vg(II, RI) {
      return await this.deps.staleOr(II, (() => {}), {
        beforeReload: RI
      }) ? "reloading" : cI.od.ModuleLoad
    }

    function Kg() {
      return null !== (0, pT.d)(this, Og)[Og] && (0, pT.d)(this, lg)[lg] !== (0, pT.d)(this, Og)[Og]
    }

    function rg(II) {
      return null === (0, pT.d)(this, Ag)[Ag] && (0, pT.d)(this, kg)[kg](II)
    }

    function dg(II) {
      const RI = (0, pT.d)(this, Qg)[Qg],
        sI = (0, pT.d)(this, Tg)[Tg];
      return !(!RI || !sI) && (0, pT.d)(this, bg)[bg]((() => {
        II(RI, sI)
      }))
    }

    function jg(II) {
      if ((0, pT.d)(this, eg)[eg]) return !1;
      try {
        return II(), !0
      } catch (RI) {
        return (0, pT.d)(this, xg)[xg](RI), !1
      }
    }

    function ng(II) {
      if (!(II instanceof WebAssembly.RuntimeError)) throw II;
      (0, pT.d)(this, eg)[eg] = !0, (0, pT.d)(this, Qg)[Qg] = null, (0, pT.d)(this, Tg)[Tg] = null, (0, pT.d)(this, Wg)[Wg] = null, this.deps.crash(this.deps.markTrapped(II)), this.deps.core.XgI(cI.od.ModuleTrap)
    }
    var Zg = sI(8212),
      Lg = sI(44481);
    const Cg = "[bloxd-wasm-client]";
    const Fg = String(IT);

    function ig(II) {
      return null === II || II === Fg ? void 0 : II
    }

    function mg(II) {
      var RI, sI, WI, QI, TI, gI, MI;
      switch (II.what) {
        case cI.vd.FlyingText: {
          let RI;
          try {
            RI = JSON.parse(II.contentJson)
          } catch (OI) {
            return void console.warn(`${Cg} a replay's flying text isn't JSON`, OI)
          }
          eI.m.QA("forceFlyingMiddleMessage", {
            content: RI,
            fQ: II.fQ,
            angle: II.angle,
            YQ: II.YQ
          });
          break
        }
        case cI.vd.PlayerKilled:
          (0, Lg.d)({
            kind: "killed",
            body: {
              deadEId: null !== (RI = ig(II.dead)) && void 0 !== RI ? RI : "",
              killerEId: ig(II.killer),
              withItem: null !== (sI = II.withItem) && void 0 !== sI ? sI : "",
              killstreak: II.killstreak
            }
          });
          break;
        case cI.vd.Killfeed:
          (0, Lg.d)({
            kind: "custom",
            body: {
              killer: {
                eId: ig(II.killerId),
                name: null !== (WI = II.killerName) && void 0 !== WI ? WI : void 0,
                colour: null !== (QI = II.killerColour) && void 0 !== QI ? QI : void 0
              },
              victim: {
                eId: ig(II.victimId),
                name: null !== (TI = II.victimName) && void 0 !== TI ? TI : void 0,
                colour: null !== (gI = II.victimColour) && void 0 !== gI ? gI : void 0
              },
              withItem: null !== (MI = II.withItem) && void 0 !== MI ? MI : ""
            }
          })
      }
    }
    const Vg = "[bloxd-wasm-client]";

    function Dg(II) {
      if (void 0 === II || null === II || "" === II) return null;
      const RI = Number(II);
      return Number.isInteger(RI) && RI > IT && RI <= 2147483647 ? RI : null
    }

    function Bg(II) {
      return {
        id: Dg(II.eId),
        name: "string" === typeof II.name ? II.name : null,
        colour: "string" === typeof II.colour ? II.colour : null
      }
    }

    function tg(II) {
      const RI = (0, lT.j)(cW.kc.PlayerKilled, (RI => {
          var sI, WI;
          const QI = (0, OT.f)(RI);
          if (!(0, OT.b)(QI)) return;
          const {
            deadEId: TI,
            killerEId: eI,
            withItem: gI,
            killstreak: MI
          } = QI;
          II.recordPlayerKilled(null !== (sI = Dg(TI)) && void 0 !== sI ? sI : IT, null !== (WI = Dg(eI)) && void 0 !== WI ? WI : IT, "number" === typeof MI ? MI : 0, "string" === typeof gI ? gI : "")
        })),
        sI = (0, lT.j)(cW.kc.CustomKillfeed, (RI => {
          const sI = (0, OT.f)(RI);
          if (!(0, OT.b)(sI) || !(0, OT.b)(sI.killer) || !(0, OT.b)(sI.victim)) return;
          const {
            killer: WI,
            victim: QI,
            withItem: TI
          } = sI;
          II.recordKillfeed(Bg(WI), Bg(QI), "string" === typeof TI ? TI : null)
        }));
      return () => {
        RI(), sI()
      }
    }

    function fg(II) {
      let RI = null;
      const sI = () => {
        const {
          enableClipping: sI,
          clipDurationSeconds: QI
        } = WI.b.get("clientEscMenuOptions"), TI = `${sI}:${QI}`;
        TI !== RI && (RI = TI, II.recorder.setPrefs(sI, QI))
      };
      return sI(), (0, eI.o)("appManagerUpdated|clientEscMenuOptions", sI)
    }
    const Yg = "replayModule",
      Ug = "recorderModule",
      Gg = 64 << 20;

    function ug(II, RI, sI) {
      return function() {
        return II.isStopped ? sI : RI(...arguments)
      }
    }
    const Ng = {
      open: () => Promise.reject(new Error(UQ.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ag() {
      return sI.e(84).then((() => sI(67084)))
    }

    function og(II) {
      (0, UQ.h)({
        text: II,
        type: "Error"
      })
    }
    class Pg {
      constructor(II) {
        this.deps = II, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: RI,
          api: WI,
          core: QI
        } = II, TI = () => II.memory().buffer, eI = () => RI.isStopped ? null : RI.rings.cmd, gI = ug(RI, ((II, RI) => QI.lgI(II, RI)), 0), MI = () => QI.xgI();
        let OI = null;
        this.replay = new Sg({
          core: {
            wgI: ug(RI, (II => QI.wgI(II)), -1),
            lgI: gI,
            xgI: MI,
            XgI: ug(RI, (II => {
              QI.XgI(II)
            }), void 0)
          },
          coreBuffer: TI,
          load: async () => (OI = await sI.e(85).then((() => sI(67092))), OI.loadReplayModule()),
          unload: () => {
            var II;
            null === (II = OI) || void 0 === II || II.unloadReplayModule()
          },
          markTrapped: II => OI ? OI.markReplayTrapped(II) : new Error(String(II)),
          staleOr: (RI, sI, WI) => II.staleOr(Yg, RI, sI, WI),
          crash: RI => {
            II.reportFault(Yg, RI)
          }
        });
        let lI = null;
        this.recorder = new re({
          core: {
            AgI: ug(RI, (II => QI.AgI(II)), 0),
            cgI: ug(RI, (II => QI.cgI(II)), 0),
            lgI: gI,
            xgI: MI
          },
          coreCommand: (II, RI) => {
            var sI, WI;
            return null !== (sI = null === (WI = eI()) || void 0 === WI ? void 0 : WI.writeCmd(II, 0, RI)) && void 0 !== sI && sI
          },
          coreBuffer: TI,
          load: async () => (lI = await ag(), lI.loadRecorderModule()),
          prefetch: () => {
            ag().then((II => II.prefetchRecorderModule())).catch((II => {
              console.warn(`${Vg} the recorder module didn't prefetch, so a save loads it:`, II)
            }))
          },
          unload: () => {
            var II;
            null === (II = lI) || void 0 === II || II.unloadRecorderModule()
          },
          markTrapped: II => lI ? lI.markRecorderTrapped(II) : new Error(String(II)),
          memoryBytes: () => {
            var II, RI;
            return null !== (II = null === (RI = lI) || void 0 === RI ? void 0 : RI.recorderMemoryBytes()) && void 0 !== II ? II : 0
          },
          staleOr: (RI, sI) => II.staleOr(Ug, RI, sI),
          crash: RI => {
            II.reportFault(Ug, RI)
          },
          allowed: () => !0 === II.options.get("canRecordReplays"),
          failed: II => {
            this.runtime.recorder.stopped(), og(II)
          },
          events: (II, RI) => {
            this.runtime.recorderEvents(II, RI)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: og,
          unixNow: () => Date.now()
        });
        const AI = new hQ({
          core: {
            igI: ug(RI, (II => QI.igI(II)), 0),
            JgI: ug(RI, (() => {
              QI.JgI()
            }), void 0),
            Iw: ug(RI, (() => QI.Iw()), 0),
            EgI: ug(RI, (() => QI.EgI()), 0)
          },
          buffer: TI,
          apiView: () => WI.apiView,
          cmd: eI,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new sg({
          api: WI,
          cmd: eI,
          loadHook: Rg,
          onError: II => {
            console.warn(`${Vg} the recorded game's replay hooks:`, II)
          }
        });
        const cI = new MT({
          client: AI,
          buffer: TI,
          setHoldDraws: II => {
            RI.setHoldDraws(II)
          },
          notify: UQ.h,
          onRecorderState: () => {
            var II;
            null === (II = (0, uQ.f)()) || void 0 === II || II.recorderChanged()
          },
          onViewerChange: () => {
            var II;
            null === (II = (0, uQ.f)()) || void 0 === II || II.viewerChanged()
          },
          onReplayOption: RI => {
            ! function(II, RI) {
              var sI, WI;
              const QI = cW.rb[RI.key];
              if (void 0 === QI) return;
              let TI = null !== (sI = RI.value) && void 0 !== sI ? sI : JSON.parse(JSON.stringify(null !== (WI = Zg.b[QI]) && void 0 !== WI ? WI : null));
              if (null !== RI.value && RI.key < cW.Rb.Environment && "string" === typeof TI) try {
                TI = JSON.parse(TI)
              } catch (eI) {
                return void console.warn(`${Cg} a replay's ${QI} isn't JSON`, eI)
              }
              II.applyNewClientOptions({
                [QI]: TI
              })
            }(II.options, RI)
          },
          onReplayUiEvent: mg,
          onReplayOpened: RI => {
            this.entityHooks.opened((0, rI.gc)(RI)), II.replayShaderPack(RI)
          },
          meshPending: () => {
            var II, sI;
            return null !== (II = null === (sI = RI.lastHeader) || void 0 === sI ? void 0 : sI.renderPending) && void 0 !== II ? II : 0
          },
          viewerOpen: GQ.d,
          download: II => {
            (0, fQ.l)(II)
          },
          canDownload: fQ.j
        });
        this.runtime = cI, WI.replay = cI.sink, (0, uQ.x)(cI);
        const zI = new zT({
          live: () => {
            var II;
            return !RI.isStopped && !0 === (null === (II = cI.currentViewer) || void 0 === II ? void 0 : II.inPlayback)
          },
          cmd: eI,
          dragScale: ST
        });
        this.freecam = zI, (0, uQ.v)(zI), this.recordedOptions = function(II, RI) {
          const sI = cW.rb,
            WI = sI.map(((sI, WI) => RI.subscribe(sI, (RI => {
              II.setOption(WI, RI)
            }))));
          return {
            sendAll() {
              II.setAllOptions(sI.map((II => RI.get(II))))
            },
            stop() {
              for (const II of WI) II()
            }
          }
        }(cI.recorder, II.options), this.stops = [(0, SW.j)((II => {
          zI.flush();
          try {
            this.replay.beforeFrame(II)
          } catch (RI) {
            this.deps.reportFault("replayFrame", RI)
          }
        })), (0, SW.z)(((II, RI) => {
          try {
            this.recorder.afterFrame(), RI && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (sI) {
            this.deps.reportFault("recorderFrame", sI)
          }
          try {
            cI.afterFrame(II)
          } catch (sI) {
            this.deps.reportFault("replayRuntime", sI)
          }
        })), fg(cI), () => {
          this.recordedOptions.stop()
        }, tg(cI.recorder), (0, AT.i)((II => {
          let {
            action: RI,
            down: sI
          } = II;
          var WI;
          sI && (null === (WI = (0, uQ.f)()) || void 0 === WI || WI.keyDown(RI))
        }))];
        const JI = () => {
          const II = cI.currentViewer;
          return !0 === (null === II || void 0 === II ? void 0 : II.isOpen) ? II : null
        };
        (0, YQ.h)({
          open: (II, RI) => this.open(II, RI),
          replayKey: () => {
            var II, RI;
            return null !== (II = null === (RI = JI()) || void 0 === RI ? void 0 : RI.id) && void 0 !== II ? II : null
          },
          maxBytes: Gg,
          saveRefusal: () => {
            var II, RI;
            return null !== (II = null === (RI = JI()) || void 0 === RI ? void 0 : RI.saveRefusal) && void 0 !== II ? II : null
          },
          encode: () => {
            var II, RI;
            return null !== (II = null === (RI = JI()) || void 0 === RI ? void 0 : RI.save()) && void 0 !== II ? II : Promise.resolve(null)
          },
          fileHandle: () => {
            var II, RI;
            return null !== (II = null === (RI = cI.currentViewer) || void 0 === RI ? void 0 : RI.fileHandle) && void 0 !== II ? II : null
          },
          markSaved: (II, RI) => {
            var sI;
            null === (sI = cI.currentViewer) || void 0 === sI || sI.markSaved(II, RI)
          }
        })
      }
      netEvent(II) {
        if ("connection" === II.type)
          if (II.phase === cI.E.Activated) {
            this.activeConn = II.conn;
            const RI = this.deps.sessionInfo(II.conn);
            null !== RI && (this.runtime.activated({
              lobbyType: (0, dI.s)(RI.lobbyName),
              gameNameWithVariation: RI.gameNameWithVariation,
              lobbyName: RI.lobbyName
            }), this.recordedOptions.sendAll())
          } else II.phase !== cI.E.Left && II.phase !== cI.E.Closed || II.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const II of this.stops) II();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, uQ.n)() === this.runtime && (0, uQ.x)(null), (0, uQ.j)() === this.freecam && (0, uQ.v)(null), (0, YQ.h)(Ng), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(II, RI) {
        const {
          running: sI
        } = this.deps;
        if (sI.isStopped) throw new Error(UQ.d.coreStopped.text);
        if (II.byteLength > Gg) throw new Error(UQ.d.cantOpen.text);
        let WI;
        try {
          WI = await async function(II) {
            const RI = await II.loadViewer();
            return RI.inPlayback || (0, SW.K)().leaveGame(null), RI
          }(this.runtime)
        } catch (QI) {
          throw console.warn(`${Vg} the replay viewer didn't load`, QI), new Error(UQ.d.viewerLoadFailed.text)
        }
        if (sI.isStopped) throw new Error(UQ.d.coreStopped.text);
        await WI.open(II, RI)
      }
    }
    var yg = sI(38975),
      hg = sI(39074),
      IM = sI(44411),
      RM = sI(44442),
      sM = sI(2872);
    const WM = [1e3, 3e3, 9e3];
    class QM {
      constructor(II) {
        this.host = II, this.sets = new Map, this.table = [], this.generation = 0, this.pJ = !1
      }
      onEvent(II) {
        const RI = function(II) {
          if (II.byteLength !== cI.Gd) return null;
          const RI = new DataView(II.buffer, II.byteOffset, II.byteLength);
          return {
            want: RI.getUint16(0, !0),
            release: RI.getUint16(2, !0)
          }
        }(II);
        RI && !this.pJ && (RI.release !== cI.Jd && this.release(RI.release), RI.want !== cI.Jd && this.want(RI.want))
      }
      reset(II) {
        if (!this.pJ) {
          for (const [II, RI] of this.sets) "ready" === RI.state && this.releaseAll(RI.distinct), this.sets.delete(II);
          this.table = II, this.generation++
        }
      }
      dispose() {
        if (this.pJ) return;
        this.pJ = !0, this.generation++, this.table = [];
        const II = [...this.sets.values()];
        this.sets.clear();
        let RI = null;
        for (const WI of II)
          for (const II of "ready" === WI.state ? WI.distinct : []) try {
            this.host.EeI(II)
          } catch (sI) {
            RI ??= {
              error: sI
            }
          }
        if (RI) throw RI.error
      }
      isReady(II) {
        var RI;
        return "ready" === (null === (RI = this.sets.get(II)) || void 0 === RI ? void 0 : RI.state)
      }
      want(II) {
        const RI = this.sets.get(II);
        if ("loading" === (null === RI || void 0 === RI ? void 0 : RI.state)) return RI.wanted = !0, void this.capAnswer(II, RI);
        if ("ready" === (null === RI || void 0 === RI ? void 0 : RI.state)) return void this.host.sendReady(eM(II, RI.images, RI.size));
        const sI = this.table[II];
        if (!sI || 1 !== sI.urls.length && sI.urls.length !== cW.gc.CubeFaces) return this.host.sendReady(gM(II)), void this.host.onLoadFailed(II, "", new Error(`no image set ${II}`));
        const WI = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(II, WI), this.load(II, sI, WI, this.generation, 0), this.capAnswer(II, WI)
      }
      capAnswer(II, RI) {
        this.host.wait(4e3, (() => {
          this.sets.get(II) === RI && RI.wanted && this.host.sendReady(gM(II))
        }))
      }
      load(II, RI, sI, WI, QI) {
        const TI = [...new Set(RI.urls)];
        Promise.allSettled(TI.map((II => this.host.loadImage(II, RI.orientation)))).then((eI => {
          const gI = eI.flatMap((II => "fulfilled" === II.status ? [II.value] : [])),
            MI = WI === this.generation && this.sets.get(II) === sI,
            OI = eI.findIndex((II => "rejected" === II.status));
          if (!MI || !sI.wanted) return this.pJ ? void this.releaseAfterDispose(gI.map(TM)) : (this.releaseAll(gI.map(TM)), void(MI && this.sets.delete(II)));
          OI < 0 ? this.loaded(II, RI, TI, gI) : (this.releaseAll(gI.map(TM)), this.host.sendReady(gM(II)), QI < WM.length ? this.host.wait(WM[QI], (() => {
            WI === this.generation && this.sets.get(II) === sI && (sI.wanted ? this.load(II, RI, sI, WI, QI + 1) : this.sets.delete(II))
          })) : (this.sets.delete(II), this.host.onLoadFailed(II, TI[OI], eI[OI].reason)))
        }))
      }
      loaded(II, RI, sI, WI) {
        const [QI] = WI, TI = [QI.width, QI.height], eI = WI.every((II => II.width === TI[0] && II.height === TI[1])), gI = RI.urls.length === cW.gc.CubeFaces;
        if (!eI || TI[0] <= 0 || TI[1] <= 0 || TI[0] > 65535 || TI[1] > 65535 || gI && TI[0] !== TI[1]) {
          this.releaseAll(WI.map(TM)), this.sets.delete(II), this.host.sendReady(gM(II));
          const sI = WI.map((II => `${II.width}x${II.height}`));
          return void this.host.onLoadFailed(II, RI.urls[0], new Error(`set ${II}'s images can't make its texture: ${sI.join(", ")}`))
        }
        const MI = RI.urls.map((II => WI[sI.indexOf(II)].id)),
          OI = WI.map(TM);
        this.sets.set(II, {
          state: "ready",
          images: MI,
          distinct: OI,
          size: TI
        }), this.host.sendReady(eM(II, MI, TI))
      }
      release(II) {
        const RI = this.sets.get(II);
        "loading" === (null === RI || void 0 === RI ? void 0 : RI.state) ? RI.wanted = !1: "ready" === (null === RI || void 0 === RI ? void 0 : RI.state) && (this.releaseAll(RI.distinct), this.sets.delete(II))
      }
      releaseAll(II) {
        for (const RI of II) this.host.EeI(RI)
      }
      releaseAfterDispose(II) {
        for (const RI of II) try {
          this.host.EeI(RI)
        } catch {}
      }
    }

    function TM(II) {
      return II.id
    }

    function eM(II, RI, sI) {
      const WI = new Uint8Array(cW.gc.SkyImagesReadyBytes),
        QI = new DataView(WI.buffer);
      return QI.setUint16(0, II, !0), QI.setUint16(2, RI.length, !0), QI.setUint16(4, sI[0], !0), QI.setUint16(6, sI[1], !0), RI.slice(0, cW.gc.CubeFaces).forEach(((II, RI) => {
        QI.setUint32(8 + 4 * RI, II, !0)
      })), WI
    }

    function gM(II) {
      const RI = new Uint8Array(cW.gc.SkyImagesReadyBytes),
        sI = new DataView(RI.buffer);
      return sI.setUint16(0, II, !0), sI.setUint16(2, cW.gc.Failed, !0), RI
    }
    let MM = Promise.resolve();
    async function OM(II, RI) {
      let sI;
      try {
        sI = await (0, sM.O)(II)
      } catch (TI) {
        throw new IM.e("fetch", II, {
          cause: TI
        })
      }
      const WI = MM.then((() => async function(II, RI) {
        const sI = new Blob([II.slice()]);
        let WI = await createImageBitmap(sI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: RI
        });
        const QI = 1024 / Math.max(WI.width, WI.height);
        if (QI < 1) {
          const II = WI;
          try {
            WI = await createImageBitmap(II, {
              resizeWidth: Math.max(1, Math.round(II.width * QI)),
              resizeHeight: Math.max(1, Math.round(II.height * QI)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            II.close()
          }
        }
        return WI
      }(sI, RI)));
      let QI;
      MM = WI.catch((() => {}));
      try {
        QI = await WI
      } catch (TI) {
        throw new IM.e("decode", II, {
          cause: TI
        })
      }
      return {
        id: (0, IM.l)(QI),
        width: QI.width,
        height: QI.height
      }
    }
    var lM = sI(2784),
      AM = sI(36336),
      cM = sI(42459);
    const zM = lM.d.length,
      JM = new Set([...lM.d, "earth"]);

    function qM(II) {
      const RI = [],
        sI = [],
        WI = (II, WI) => {
          if ("custom" === WI.type) {
            sI.push({
              id: II,
              kind: cW.gc.KindCustom,
              set: RI.length,
              earth: null
            });
            const QI = [WI.px, WI.py, WI.pz, WI.nx, WI.ny, WI.nz];
            RI.push({
              urls: (0, cM.c)(QI),
              orientation: "none"
            })
          } else sI.push({
            id: II,
            kind: cW.gc.KindEarth,
            set: 0,
            earth: WI
          })
        };
      lM.d.forEach(((RI, sI) => {
        var QI;
        WI(sI, null !== (QI = XM(II[RI])) && void 0 !== QI ? QI : AM.n[RI])
      }));
      const QI = XM(II.earth);
      "earth" === (null === QI || void 0 === QI ? void 0 : QI.type) && WI(zM, QI);
      const TI = new TextEncoder,
        eI = [],
        gI = [];
      for (const [zI, JI] of Object.entries(II)) {
        const II = JM.has(zI) ? null : XM(JI);
        if (null === II) continue;
        const RI = TI.encode(zI);
        RI.length > 255 ? gI.push(`Ignoring texture pack skybox ${zI}, whose name is over 255 bytes`) : eI.length === cW.gc.MaxAdded ? gI.push(`Ignoring texture pack skybox ${zI}, past the ${cW.gc.MaxAdded} skies a pack can add`) : (eI.push(RI), WI(cW.gc.AddedId, II))
      }
      const MI = RI.length;
      RI.push({
        urls: AM.e.map((II => AM.f + II)),
        orientation: "none"
      }), RI.push({
        urls: [AM.j],
        orientation: "flipY"
      }), RI.push({
        urls: [AM.c],
        orientation: "flipY"
      });
      const OI = cW.gc.SkyTableHeaderBytes + sI.length * cW.gc.SkyTableEntryBytes,
        lI = new Uint8Array(OI + eI.reduce(((II, RI) => II + 1 + RI.length), 0)),
        AI = new DataView(lI.buffer);
      AI.setUint16(0, MI, !0), AI.setUint16(2, MI + 1, !0), AI.setUint16(4, MI + 2, !0), AI.setUint16(6, sI.length, !0), sI.forEach(((II, RI) => {
        const sI = cW.gc.SkyTableHeaderBytes + RI * cW.gc.SkyTableEntryBytes;
        AI.setUint16(sI, II.id, !0), AI.setUint8(sI + 2, II.kind);
        const WI = sI + 4;
        II.earth ? function(II, RI, sI) {
          const WI = II;
          let QI = 0,
            TI = 0;
          for (const [eI, gI] of wM) {
            const II = WI[eI];
            "number" === typeof II && Number.isFinite(II) && (RI.setFloat32(sI + 4 * gI, II, !0), QI |= 1 << gI)
          }
          for (const [eI, gI, MI] of EM) {
            const II = WI[eI];
            Array.isArray(II) && 3 === II.length && II.every((II => "number" === typeof II && Number.isFinite(II))) && (II.forEach(((II, WI) => {
              RI.setFloat32(sI + MI + 4 * WI, II, !0)
            })), QI |= gI)
          }
          kM.forEach(((II, TI) => {
            let [eI, gI] = II;
            const MI = WI[eI];
            "number" === typeof MI && Number.isFinite(MI) && (RI.setFloat32(sI + cW.r.CameraOffsetAt + 4 * TI, MI, !0), QI |= gI)
          }));
          for (const [eI, gI] of bM) {
            const II = WI[eI];
            null !== II && void 0 !== II && (QI |= gI, II && (TI |= gI >>> 14))
          }
          RI.setUint32(sI + cW.r.PresentAt, QI, !0), RI.setUint8(sI + cW.r.FlagsAt, TI)
        }(II.earth, AI, WI) : AI.setUint16(WI, II.set, !0)
      }));
      let cI = OI;
      for (const zI of eI) lI[cI] = zI.length, lI.set(zI, cI + 1), cI += 1 + zI.length;
      return {
        payload: lI,
        sets: RI,
        leftOut: gI
      }
    }

    function XM(II) {
      if ("object" !== typeof II || null === II) return null;
      const RI = II;
      if ("earth" === RI.type) return II;
      return "custom" === RI.type && ["px", "py", "pz", "nx", "ny", "nz"].every((II => {
        const sI = RI[II];
        return "string" === typeof sI && sI.length > 0
      })) ? II : null
    }
    const wM = [
        ["inclination", cW.r.Inclination],
        ["turbidity", cW.r.Turbidity],
        ["luminance", cW.r.Luminance],
        ["rayleigh", cW.r.Rayleigh],
        ["mieCoefficient", cW.r.MieCoefficient],
        ["mieDirectionalG", cW.r.MieDirectionalG],
        ["distance", cW.r.Distance],
        ["azimuth", cW.r.Azimuth]
      ],
      EM = [
        ["sunPosition", cW.r.SunPosition, cW.r.SunPositionAt],
        ["up", cW.r.Up, cW.r.UpAt],
        ["vertexTint", cW.r.VertexTint, cW.r.VertexTintAt]
      ],
      kM = [
        ["xCameraOffset", cW.r.CameraOffsetX],
        ["yCameraOffset", cW.r.CameraOffsetY],
        ["zCameraOffset", cW.r.CameraOffsetZ]
      ],
      bM = [
        ["useSunPosition", cW.r.UseSunPosition],
        ["dithering", cW.r.Dithering],
        ["infiniteDistance", cW.r.InfiniteDistance]
      ];

    function xM(II, RI, sI) {
      const WI = new HM({
        writeCmd: II,
        warn: RI,
        followPack: SM(sI, RI)
      });
      return WI.start(), WI
    }

    function SM(II, RI) {
      return sI => {
        let WI = () => {};
        const QI = II((II => {
          WI(), WI = () => {}, null !== II ? WI = II.subscribe((II => {
            sI(function(II, RI, sI) {
              if ("object" !== typeof II || null === II) return null;
              const WI = II.skyBoxes;
              if ("object" !== typeof WI || null === WI) return null;
              if ("player" === RI) return WI;
              return Object.fromEntries(Object.entries(WI).filter((II => {
                let [RI, WI] = II;
                return !! function(II) {
                  if ("object" !== typeof II || null === II) return !1;
                  return "earth" === II.type || Object.entries(II).every((II => {
                    let [RI, sI] = II;
                    return "type" === RI || ("" === (WI = sI) || null !== function(II) {
                      var RI, sI, WI;
                      return "string" !== typeof II ? null : null !== (RI = null === (sI = pM.exec(II)) || void 0 === sI || null === (WI = sI.groups) || void 0 === WI ? void 0 : WI.base64) && void 0 !== RI ? RI : null
                    }(WI));
                    var WI
                  }))
                }(WI) || (sI(`Ignoring texture pack skybox ${RI}, whose faces are not all data URLs`, null), !1)
              })))
            }(II.pack, null === II.gameSource ? "player" : "customGame", RI))
          })) : sI(null)
        }));
        return () => {
          QI(), WI()
        }
      }
    }
    class HM {
      constructor(II) {
        var RI, sI, WI;
        this.host = II, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.pJ = !1, this.wait = null !== (RI = II.wait) && void 0 !== RI ? RI : (II, RI) => {
          setTimeout(RI, II)
        }, this.loader = new QM({
          loadImage: null !== (sI = II.loadImage) && void 0 !== sI ? sI : OM,
          EeI: null !== (WI = II.EeI) && void 0 !== WI ? WI : IM.q,
          sendReady: II => {
            this.queue.push({
              kind: cW.gc.SkyImagesReady,
              payload: II
            })
          },
          onLoadFailed: (RI, sI, WI) => {
            II.warn(`sky image set ${RI} (${sI}) didn't load: the last sky stays`, WI)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(RM.d, (() => {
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
        this.pJ = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(II) {
        if (this.pJ) return;
        const RI = qM(II);
        if (!(this.written && (sI = this.written, WI = RI, sI.payload.length === WI.payload.length && sI.payload.every(((II, RI) => II === WI.payload[RI])) && sI.sets.length === WI.sets.length && sI.sets.every(((II, RI) => {
            const sI = WI.sets[RI];
            return II.orientation === sI.orientation && II.urls.length === sI.urls.length && II.urls.every(((II, RI) => II === sI.urls[RI]))
          }))))) {
          var sI, WI;
          for (const II of RI.leftOut) this.host.warn(II, null);
          this.written = RI, this.loader.reset(RI.sets), this.queue = this.queue.filter((II => II.kind !== cW.gc.SkyImagesReady)), this.queue.push({
            kind: cW.gc.SkyTable,
            payload: RI.payload
          })
        }
      }
    }
    const pM = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var vM = sI(3409),
      KM = sI(3403),
      rM = sI(343),
      dM = sI(222),
      jM = sI(4568),
      nM = sI(4573),
      ZM = sI(309),
      LM = sI(316),
      CM = sI(4642),
      FM = sI(4658),
      iM = sI(4676),
      mM = sI(138),
      VM = sI(4770),
      DM = sI(4768),
      BM = sI(397),
      tM = sI(4503),
      fM = sI(39306),
      YM = sI(1688);
    class UM {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, lT.j)(VW.N, (II => {
          this.onReply((0, OT.d)(VW.N, II), performance.now())
        }))
      }
      onFrame(II, RI) {
        null === this.id ? this.id = II : II !== this.id && (this.id = II, this.sentMs = document.hidden ? null : RI)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(II, RI) {
        II === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(RI - this.sentMs), (0, YM.i)(this.roundTripMs, RI), this.sentMs = null)
      }
      take() {
        const II = this.roundTripMs;
        return this.roundTripMs = null, II
      }
      stop() {
        this.stopReplies()
      }
    }
    class GM {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(II, RI, sI, WI) {
        const QI = II - this.sampled >>> 0,
          TI = RI - this.timed >>> 0,
          eI = sI - this.frameUs >>> 0,
          gI = this.primed;
        return this.sampled = II, this.timed = RI, this.frameUs = sI, this.primed = !0, !(!gI || QI > 64 || TI > 64) && (WI && eI <= 1e6 * TI && (this.windowTimed += TI, this.windowUs += eI), WI && QI > 0)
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
    const uM = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class NM {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(II, RI) {
        const sI = Math.min(4096, this.count + RI);
        this.samples.fill(II, this.count, sI), this.count = sI
      }
      clear() {
        this.count = 0
      }
      take() {
        const II = this.count;
        if (this.count = 0, II < 30) return uM;
        const RI = this.samples.subarray(0, II).sort(),
          sI = sI => RI[Math.min(II - 1, Math.floor(sI * II))];
        return {
          lagP50Ms: sI(.5),
          lagP90Ms: sI(.9)
        }
      }
    }
    class aM {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new NM
      }
      onFrame(II, RI) {
        const sI = II.headerWord(cW.I.Pacing),
          WI = II.headerWord(cW.I.PacingLagUs),
          QI = (sI >>> cW._.LagsShift) - (this.word >>> cW._.LagsShift) & cW._.CountMask,
          TI = QI > 0 ? (WI - this.lagUs >>> 0) / QI / 1e3 : 0,
          eI = this.primed && QI <= 64 && TI <= 6e4;
        this.word = sI, this.lagUs = WI, this.primed = !0, eI && RI && QI > 0 && 0 !== (sI & cW._.Defaulted) && this.lags.add(TI, QI)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(II) {
        return II ? this.lags.take() : (this.lags.clear(), uM)
      }
    }
    var oM = sI(4635),
      PM = sI(36519),
      yM = sI(4649),
      hM = sI(44339),
      IO = sI(36510),
      RO = sI(4578),
      sO = sI(4651);
    const WO = {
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

    function QO(II) {
      return new TO(II)
    }
    class TO {
      constructor(II) {
        this.shell = II, this.tracker = new nM.e, this.gpu = new GM, this.pacing = new aM, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new UM, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new oM.b(this.tracker, ((II, RI, sI, WI) => {
          this.shell.mainStalled(II, RI, sI, WI)
        }), (II => this.shell.YV(II))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, PM.d)(II.backend, II.canvas, II.adapterVendor), this.tracker.start((() => !II.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, RO.e)("wasm", (() => {
          const {
            n: RI,
            sampleCount: sI
          } = (0, hM.c)();
          return `${II.backend}, quality steps aim at up to ${sO.e.target.maxFps} fps, pixel n ${RI}, msaa ${sI}`
        }), (RI => {
          RI.setLoadCounts(II.readLoadCounts), this.frameDebug = RI
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(II) {
        var RI;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(II), null === (RI = this.frameDebug) || void 0 === RI || RI.animationFrame()
      }
      sendsWent(II, RI, sI) {
        this.ping.onFrame(II.headerWord(cW.I.PingSent), RI), this.sendsStartMs = RI, this.sendsEndMs = sI
      }
      frameRan(II, RI, sI, WI) {
        var QI;
        this.ping.onFrame(II.headerWord(cW.I.PingSent), sI);
        const TI = this.tracker;
        this.pacing.onFrame(II, TI.isSampling());
        const eI = II.headerWord(cW.I.TickUs) / 1e3 + (0, SW.O)();
        var gI;
        (TI.zk(eI), null === (QI = this.frameDebug) || void 0 === QI || QI.wasmFrame(II, RI, sI, WI, TI.isSampling(), eI), null !== this.game) && (null === (gI = this.frameDebug) || void 0 === gI || gI.inGame());
        const MI = this.sendsStartMs >= RI ? this.sendsEndMs - this.sendsStartMs : 0,
          OI = Math.max(0, sI - RI - eI - MI);
        if ("drawn" !== WI) return void("paced" === WI ? (this.pacedCpuMs += OI, this.mainStall.paced()) : "skipped" === WI && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(RI), TI.onFrameStart(RI);
        this.gpu.onFrame(II.headerWord(cW.I.GpuSampled), II.headerWord(cW.I.GpuTimed), II.headerWord(cW.I.GpuFrameUs), TI.isSampling()) && TI.onGpuSampleStarted(), TI.onFrameCpu(OI + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(RI)
      }
      framePaced() {
        var II;
        this.mainStall.paced(), null === (II = this.frameDebug) || void 0 === II || II.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const II of this.timers) clearInterval(II);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const II = this.shell.joinedGame();
        if (II !== this.game) {
          var RI;
          if (this.game = II, null !== II) null === (RI = this.frameDebug) || void 0 === RI || RI.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== II
      }
      countFpsFrame(II) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = II
        }
        this.fpsFrames++;
        const RI = II - this.fpsSpanStartMs;
        if (!(RI < iM.d)) {
          if (!document.hidden) {
            const sI = 1e3 * this.fpsFrames / RI;
            this.firstSpanFps ??= sI, this.initialFps = this.firstSpanFps, this.fpsOverTime = sI, (0, YM.g)(sI, II)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = II
        }
      }
      flush() {
        const II = this.followGame(),
          {
            cpuFrameMs: RI,
            refreshHz: sI,
            cpuBottleneck: QI,
            frameIntervalCv: TI,
            ...eI
          } = this.tracker.snapshotAndReset(),
          gI = this.shell.inGame(),
          MI = gI && this.inGameAtLastFlush,
          OI = MI ? eI : (0, jM.f)(eI),
          lI = this.pacing.snapshotAndReset(MI);
        if (this.inGameAtLastFlush = gI, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !II || !this.shell.canSend()) return;
        const AI = performance.now(),
          zI = (0, FM.w)((0, FM.v)(AI), this.unsentPage),
          qI = function(II, RI, sI, QI, TI, eI, gI, MI) {
            var OI, lI, AI, cI, zI;
            const JI = {},
              {
                canvas: qI
              } = II,
              XI = (0, CM.k)({
                refreshHz: RI.refreshHz,
                msaa: II.msaa(),
                autoMsaaOff: (0, IO.c)()
              });
            for (const wI of (0, KM.d)()) {
              const EI = wI.name;
              let kI;
              if ((0, rM.jb)(EI)) kI = (0, FM.e)(EI);
              else if ((0, FM.l)(EI)) kI = MI[EI];
              else if ((0, CM.o)(EI)) kI = XI[EI];
              else switch (EI) {
                case "fps":
                  kI = QI;
                  break;
                case "Ne":
                  kI = TI;
                  break;
                case "he":
                  kI = (0, yM.A)((0, hM.c)().n);
                  break;
                case "Ig":
                  kI = Math.max(qI.width, qI.height);
                  break;
                case "Rg":
                  kI = Math.min(qI.width, qI.height);
                  break;
                case "sg":
                  kI = navigator.hardwareConcurrency || null;
                  break;
                case "Wg":
                  kI = (0, wT.getWebGpuSupported)();
                  break;
                case "Qg":
                  kI = null === II.fallbackReason ? null : WO[II.fallbackReason];
                  break;
                case "Tg":
                  kI = RI.cpuFrameMs;
                  break;
                case "gg":
                  kI = RI.refreshHz;
                  break;
                case "Mg":
                  kI = RI.cpuBottleneck;
                  break;
                case "Og":
                  kI = RI.frameIntervalCv;
                  break;
                case "lg":
                  kI = RI.frameMs;
                  break;
                case "Ag":
                  kI = RI.tickMs;
                  break;
                case "Eg":
                  kI = RI.mainBusyShare;
                  break;
                case "kg":
                  kI = RI.mainProbeDelayMs;
                  break;
                case "cg":
                  kI = RI.longAnimationFramesPerMin;
                  break;
                case "zg":
                  kI = RI.longAnimationFrameTimeShare;
                  break;
                case "Jg":
                  kI = RI.longAnimationFrameScriptShare;
                  break;
                case "qg":
                  kI = RI.framesOver50msPerMin;
                  break;
                case "Xg":
                  kI = RI.framesOver100msPerMin;
                  break;
                case "bg":
                  kI = RI.gpuPassMs;
                  break;
                case "xg":
                  kI = RI.gpuSubmitToDoneMs;
                  break;
                case "Sg":
                  kI = sI.lagP50Ms;
                  break;
                case "Hg":
                  kI = sI.lagP90Ms;
                  break;
                case "ig":
                  kI = (0, vM.i)(eI);
                  break;
                case "ye":
                  kI = gI;
                  break;
                case "pg":
                case "vg":
                case "Kg":
                case "rg":
                case "dg":
                case "jg":
                case "ng":
                case "Zg":
                case "Lg":
                case "Cg":
                case "Fg":
                case "mg":
                case "Vg":
                case "Dg":
                case "Bg":
                  kI = null;
                  break;
                case "RM":
                  kI = (0, wT.getPlatformType)();
                  break;
                case "sM":
                  kI = (0, wT.getGpuVendor)();
                  break;
                case "WM":
                  kI = fM.b[II.backend];
                  break;
                case "QM":
                  kI = (0, mM.e)();
                  break;
                case "TM":
                  kI = (0, wT.getOperatingSystem)();
                  break;
                case "eM":
                  kI = (0, wT.getTrafficSource)();
                  break;
                case "gM":
                  kI = null !== (OI = WI.b.get("gameEntrySource")) && void 0 !== OI ? OI : dM.e;
                  break;
                case "MM":
                  kI = null !== (lI = RI.frameLimiter) && void 0 !== lI ? lI : dM.e;
                  break;
                case "OM":
                  kI = (0, ZM.h)();
                  break;
                case "lM":
                  kI = null !== (AI = (0, LM.b)()) && void 0 !== AI ? AI : dM.e;
                  break;
                case "AM":
                  kI = (0, ZM.d)(qI.width, qI.height);
                  break;
                case "cM":
                  kI = (0, KM.g)(-(new Date).getTimezoneOffset());
                  break;
                case "kM":
                  kI = null !== (cI = II.fallbackReason) && void 0 !== cI ? cI : dM.e;
                  break;
                case "SM":
                  kI = "ready";
                  break;
                case "HM":
                  kI = (0, wT.getSoftwareRenderer)();
                  break;
                case "JM":
                  kI = (0, VM.b)();
                  break;
                case "qM":
                  kI = (0, DM.f)().replayState;
                  break;
                case "XM":
                  kI = (0, DM.f)().replaySelection;
                  break;
                case "wM":
                  kI = null !== II.shaderPackReach() ? "true" : "false";
                  break;
                case "EM":
                  kI = tM.shaderPackPage.presetLabel(null !== II.shaderPackReach());
                  break;
                case "pM":
                  kI = null !== (zI = II.shaderPackReach()) && void 0 !== zI && zI.sceneDepth ? "true" : "false";
                  break;
                case "vM": {
                  const RI = II.shaderPackReach();
                  kI = null !== RI && void 0 !== RI && RI.sunShadow ? "all" : null !== RI && void 0 !== RI && RI.airShadow ? "air" : "none";
                  break
                }
                case "KM":
                  kI = BM.z;
                  break;
                case "CM":
                  kI = (0, FM.p)();
                  break;
                case "zM": {
                  const RI = II.Dq();
                  kI = null === RI ? dM.e : String(RI);
                  break
                }
                case "bM":
                case "xM":
                  kI = dM.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${EI}`)
              }
              if (void 0 === kI) throw new Error(`Metric ${EI} has no value`);
              JI[EI] = kI
            }
            return JI
          }(this.shell, {
            cpuFrameMs: RI,
            refreshHz: sI,
            cpuBottleneck: QI,
            frameIntervalCv: TI,
            ...OI
          }, lI, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), zI);
        if (XI = this.shell.writeCmd, wI = cI.Dd, EI = function(II) {
            const RI = (0, DI.h)((0, ls.i)(II)),
              sI = new Uint8Array(JI.Id.BYTES + RI.length);
            return new DataView(sI.buffer).setUint16(0, ls.d.AnalyticsUpdate, !0), sI.set(RI, JI.Id.BYTES), sI
          }(qI), (0, Ms.b)(), !XI(JI.l.Send, wI, EI)) return this.unsentPage = zI, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var XI, wI, EI;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, vM.h), (0, FM.u)(qI, "wasm", AI)
      }
    }
    var eO = sI(43022);

    function gO(II, RI, sI) {
      const WI = new Map;
      return (0, eO.c)(((II, sI, WI) => RI.Hl(II, sI, WI)), ((RI, sI, QI) => {
        const TI = `${RI},${sI},${QI}`;
        return WI.has(TI) || WI.set(TI, (0, yR.c)(II, RI, sI, QI)), WI.get(TI)
      }), sI)
    }
    var MO = sI(43025),
      OO = sI(44333);

    function lO(II) {
      const RI = null !== II && 0 !== (JI.p.playerFlags(II.api.apiView, 0) & JI.od.CursorAim);
      RI !== (0, OO.n)() && (0, OO.F)(RI, null !== II)
    }

    function AO(II) {
      return (0, mW.e)(VW.D, II)
    }
    var cO = sI(44483);
    const zO = new TI.h((II => sI(54004)(`./${II}/${II}Client`)));
    let JO = null,
      qO = null;
    async function XO(II) {
      JO ??= sI.e(36).then((() => sI(42366))).then((II => {
        qO = II.createDefaultClientPlugins
      }), (II => {
        throw JO = null, II
      })), await Promise.all([zO.load(II), JO])
    }

    function wO(II) {
      II.load(new aR(JQ, new wQ))
    }
    let EO = !1;
    const kO = new WeakMap;

    function bO(II) {
      try {
        II()
      } catch (RI) {
        console.error("[bloxd-wasm-client] a session-end step failed", RI)
      }
    }

    function xO(II, RI) {
      ! function() {
        var II, RI;
        lQ.Howler.volume();
        const sI = lQ.Howler;
        null === (II = sI._autoResume) || void 0 === II || II.call(sI), null === (RI = sI._autoSuspend) || void 0 === RI || RI.call(sI)
      }();
      const sI = new bI(RI.core, RI.memory, RI.audio);
      let TI;
      try {
        TI = new DQ(sI, RI.options)
      } catch (cI) {
        return II.crash(tQ.H, cI), null
      }(0, MI.g)(BQ(sI, TI));
      const lI = new Pg({
        running: II,
        api: sI,
        core: RI.core,
        memory: RI.memory,
        staleOr: RI.staleOr,
        reportFault: RI.reportReplayFault,
        options: RI.options,
        sessionInfo: RI.sessionInfo,
        replayShaderPack: RI.replayShaderPack
      });
      (0, SW.D)();
      const AI = new QQ({
        api: sI,
        tables: TI,
        sessionInfo: RI.sessionInfo,
        gameFactory: II => zO.loadedFactory(II),
        defaultPlugins: (II, RI, sI, WI) => {
          if (null === qO) throw new Error("The default plugins started before they loaded");
          return qO(II, RI, sI, WI)
        },
        serverOptions: RI.options,
        onNetEvent: II => {
          lI.netEvent(II), RI.onNetEvent(II)
        },
        playSound: (II, sI, WI, QI, TI, eI, gI) => RI.audio.playGame(II, sI, WI, QI, TI, eI, gI),
        preloadSounds: II => {
          RI.audio.preload(BR(II))
        },
        onSessionEnd: () => {
          bO(QI.o), bO(pQ), bO((() => {
            WI.b.set({
              openInGameMenuName: null
            })
          })), bO((() => {
            RI.audio.endSession()
          }))
        },
        beforeWrite: RI.beforeWrite,
        beforeOp: RI.beforeOp,
        cameraScreen: HQ,
        showCameraFacing: vQ,
        reportCameraFault: RI.reportCameraFault,
        onEventOverflow: RI.onEventOverflow,
        screenBandY: gI.k,
        replayEntities: lI.entityHooks,
        hasPackModel: RI.hasPackModel,
        connectionSuspended: RI.connectionSuspended
      });
      return AI.attach(II), kO.set(AI, lI), MQ(AI.items, RI.audio), RI.audio.preload(BR(ZR.c)),
        function(II) {
          II.setClientFreeCameraGrant("isDev", !1);
          const RI = RI => {
            II.setClientFreeCameraGrant("hasDeveloperRank", RI.playerHasRank("developer"))
          };
          (0, eI.o)("userContextUpdated", RI)
        }(AI), EO || (EO = !0, (0, eI.o)("appManagerUpdated|openInGameMenuName", (II => {
          !II && (0, OI.o)().includes(OI.b) && (0, OI.r)(OI.b)
        }))), AI
    }

    function SO(II) {
      try {
        II.closeGame()
      } finally {
        var RI;
        null === (RI = kO.get(II)) || void 0 === RI || RI.stop(), kO.delete(II)
      }
    }
  },
  44339: (II, RI, sI) => {
    sI.d(RI, {
      b: () => SI,
      c: () => cI,
      g: () => kI,
      j: () => xI,
      k: () => bI,
      o: () => HI
    });
    var WI = sI(219),
      QI = sI(30),
      TI = sI(35),
      eI = sI(4649),
      gI = sI(1605),
      MI = sI(36510),
      OI = sI(357),
      lI = sI(117),
      AI = sI(210);

    function cI() {
      var II;
      const RI = (0, eI.J)(),
        sI = function(II, RI) {
          return {
            sampleCount: II.antiAliasing ? 4 : 1,
            n: (0, eI.z)(II.pixelScale, RI),
            pixelated: (0, eI.v)(II.pixelSmoothing)
          }
        }(QI.b.get("clientEscMenuOptions"), RI);
      return sI.sampleCount > 1 && (0, MI.c)() && (sI.sampleCount = 1), sI.n = null !== (II = (0, MI.m)()) && void 0 !== II ? II : sI.n, WI.h.includes((0, lI.getSoftwareRenderer)()) && (sI.sampleCount = 1, sI.n = Math.max(sI.n, (0, eI.z)(AI.s.pixelScale, RI))), sI
    }
    let zI = null,
      JI = null;
    const qI = new Set;
    let XI = null;

    function wI() {
      for (const II of qI) II()
    }

    function EI() {
      if (null === zI) {
        const II = document.createElement("div");
        II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), JI = II, zI = new eI.e(II, wI)
      }
      return zI
    }

    function kI(II) {
      const RI = (0, eI.l)(),
        [sI, WI] = EI().size(RI);
      return (0, eI.i)(sI, WI, RI, II.n)
    }

    function bI(II) {
      var RI, sI, WI, QI;
      const TI = (0, eI.l)(),
        [MI, OI] = EI().size(TI);
      if (MI <= 0 || OI <= 0) return null;
      const lI = (0, eI.i)(MI, OI, TI, cI().n);
      return (0, eI.g)(II, lI), II.style.left = `${null!==(RI=null===(sI=XI)||void 0===sI?void 0:sI.rect.left)&&void 0!==RI?RI:0}px`, II.style.top = `${null!==(WI=null===(QI=XI)||void 0===QI?void 0:QI.rect.top)&&void 0!==WI?WI:0}px`, (0, gI.nb)(II.style, XI), lI
    }

    function xI(II) {
      XI = II, EI(), (0, gI.eb)(JI.style, II, ""), wI()
    }

    function SI(II, RI) {
      II.style.imageRendering = (0, eI.K)(RI.pixelated)
    }

    function HI(II, RI) {
      const sI = (0, TI.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          SI(II, cI()), RI()
        })),
        WI = (0, MI.z)(RI),
        QI = (0, OI.q)(RI);
      return EI(), qI.add(RI), () => {
        sI(), WI(), QI(), qI.delete(RI)
      }
    }
  },
  44411: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => EI,
      j: () => MI,
      k: () => HI,
      l: () => SI,
      m: () => vI,
      q: () => KI
    });
    var WI = sI(2872);
    const QI = 8388608,
      TI = 1e3,
      eI = 3e4;
    class gI extends Error {
      constructor(II, RI, sI) {
        super(`${"fetch"===II?"fetching":"decoding"} ${RI} failed`, sI), this.stage = II, this.source = RI, this.name = "ShellImageError"
      }
    }
    async function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.O,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return lI(await OI(II, RI), "string" === typeof II ? II : null, sI)
    }
    async function OI(II, RI) {
      if ("string" !== typeof II) return II;
      try {
        return await RI(II)
      } catch (sI) {
        throw new gI("fetch", II, {
          cause: sI
        })
      }
    }
    async function lI(II, RI, sI) {
      try {
        const RI = new Blob([II.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(RI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: sI
        })
      } catch (WI) {
        throw new gI("decode", null !== RI && void 0 !== RI ? RI : `${II.byteLength} bytes`, {
          cause: WI
        })
      }
    }
    let AI = null;
    const cI = new Map;
    let zI = 1;
    const JI = new Map,
      qI = new Map,
      XI = new Map;
    let wI = null;

    function EI(II) {
      var RI;
      if (AI = II, null !== II) {
        null === (RI = II.JeI) || void 0 === RI || RI.call(II, xI);
        for (const [RI, sI] of cI) kI(II, RI, sI);
        cI.clear()
      }
    }

    function kI(II, RI, sI) {
      JI.has(RI) && void 0 !== II.weI ? II.weI(RI, sI) : II.qeI(RI, sI)
    }

    function bI(II, RI) {
      AI ? kI(AI, II, RI) : cI.set(II, RI)
    }

    function xI(II) {
      const RI = JI.get(II);
      void 0 === RI || RI.decoding || (RI.decoding = !0, lI(RI.bytes, RI.url, RI.orientation).then((sI => {
        RI.decoding = !1, JI.get(II) === RI ? (RI.failures = 0, bI(II, sI)) : sI.close()
      }), (sI => {
        RI.decoding = !1, RI.failures++, 1 === RI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, sI), setTimeout((() => {
          xI(II)
        }), Math.min(TI * 2 ** (RI.failures - 1), eI))
      })))
    }

    function SI(II) {
      const RI = zI++;
      return bI(RI, II), RI
    }
    async function HI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI.O,
        QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (TI && "string" === typeof RI && function() {
          if (null === wI) {
            let RI = null;
            try {
              var II;
              RI = null !== (II = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== II ? II : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            wI = "on" === RI
          }
          return wI
        }()) {
        const WI = function(II, RI, sI, WI) {
          const QI = `${sI} ${II}`,
            TI = qI.get(QI);
          if (void 0 === TI) {
            const TI = {
              key: QI,
              holders: new Set([WI]),
              loaded: pI(II, RI, sI, !0)
            };
            return qI.set(QI, TI), TI.loaded.then((II => {
              XI.set(II.id, TI)
            }), (() => {
              qI.get(QI) === TI && qI.delete(QI)
            })), TI.loaded
          }
          if (TI.holders.has(WI)) return null;
          return TI.holders.add(WI), TI.loaded.catch((() => pI(II, RI, sI, !0)))
        }(RI, sI, QI, II);
        if (null !== WI) return WI
      }
      return pI(RI, sI, QI, TI)
    }
    async function pI(II, RI, sI, WI) {
      const TI = "string" === typeof II ? II : null,
        eI = await OI(II, RI),
        gI = await lI(eI, TI, sI),
        {
          width: MI,
          height: AI
        } = gI,
        cI = zI++;
      return WI && MI * AI * 4 >= QI && JI.set(cI, {
        bytes: eI.slice(),
        url: TI,
        orientation: sI,
        decoding: !1,
        failures: 0
      }), bI(cI, gI), {
        id: cI,
        width: MI,
        height: AI
      }
    }

    function vI(II, RI) {
      const sI = XI.get(RI);
      void 0 !== sI && (!sI.holders.delete(II) || sI.holders.size > 0) || rI(RI)
    }

    function KI(II) {
      const RI = XI.get(II);
      void 0 !== RI && RI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : rI(II)
    }

    function rI(II) {
      var RI;
      const sI = XI.get(II);
      void 0 !== sI && (XI.delete(II), qI.get(sI.key) === sI && qI.delete(sI.key)), JI.delete(II);
      const WI = cI.get(II);
      if (WI) return WI.close(), void cI.delete(II);
      null === (RI = AI) || void 0 === RI || RI.EeI(II)
    }
  },
  11395: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI
    });
    var WI = sI(11354);
    const QI = "Air",
      TI = Object.freeze(new WI.e(QI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);