export const id = 78;
export const ids = [78];
export const modules = {
  39947: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => ne,
      i: () => re,
      j: () => Ye,
      k: () => pe
    });
    var le = je(742),
      Me = je(2132),
      ae = je(6839);
    class Re {
      constructor(ee, Qe) {
        this.width = ee, this.capacity = Qe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Qe)
      }
      push(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this.data,
          le = this.next * this.width;
        for (let Me = 0; Me < this.width; Me++) je[le + Me] = ee[Qe + Me];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const je = [],
          le = (this.next - this.size + this.capacity) % this.capacity;
        for (let Me = 0; Me < this.size; Me++) {
          const ae = (le + Me) % this.capacity * this.width;
          this.data[ae + ee] >= Qe && je.push(Array.from(this.data.subarray(ae, ae + this.width)))
        }
        return je
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const ne = 16,
      Ye = {
        idle: 0,
        fK: 1,
        BX: 2,
        vx: 3,
        UN: 4
      },
      re = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      oe = {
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
      Ke = 12e3,
      ie = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ae = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      we = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      fe = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ne = ["nowMs", "change", "count"];

    function Pe(ee) {
      return "js" === ee ? oe.jsClient : oe.wasmClient
    }
    class me {
      constructor() {
        this.steps = new Re(ne, Ke), this.events = new Re(Ae.length, Ke), this.frames = new Re(we.length, Ke), this.cameraSets = new Re(ae.e, 256), this.changes = new Re(Ne.length, 256)
      }
    }
    const pe = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ae.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Qe) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Pe(ee)) : Qe && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(oe.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new me, null !== this.startedClient && this.changeAt(this.startedAtMs, Pe(this.startedClient), 1))
      }
      step(ee, Qe) {
        var je;
        ee[Qe + 6] !== Ye.UN && (null === (je = this.rings) || void 0 === je || je.steps.push(ee, Qe))
      }
      cameraSet(ee, Qe) {
        var je;
        null === (je = this.rings) || void 0 === je || je.cameraSets.push(ee, Qe)
      }
      mouseMove(ee, Qe) {
        const je = this.rings;
        if (null === je) return;
        const le = this.sample;
        le[0] = ee.timeStamp, le[1] = performance.now(), le[2] = ee.movementX, le[3] = ee.movementY, le[4] = Qe ? 1 : 0, je.events.push(le)
      }
      frame(ee, Qe, je, le) {
        const Me = this.rings;
        if (null === Me || le === re.none) return;
        const ae = this.sample;
        ae[0] = performance.now(), ae[1] = ee, ae[2] = Qe, ae[3] = je, ae[4] = le, Me.frames.push(ae)
      }
      change(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Qe)
      }
      changeAt(ee, Qe, je) {
        const le = this.rings;
        if (null === le) return;
        const Me = this.sample;
        Me[0] = ee, Me[1] = Qe, Me[2] = je, le.changes.push(Me)
      }
      dumpText() {
        var ee, Qe;
        const je = this.rings;
        return [`look records (${this.startedClient}): ${ie.join(",")}`, ...null !== (ee = null === je || void 0 === je ? void 0 : je.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Ae.join(",")}`, ...null !== (Qe = null === je || void 0 === je ? void 0 : je.events.lines()) && void 0 !== Qe ? Qe : []].join("\n")
      }
      toJson(ee, Qe) {
        var je;
        const Me = ee - 6e4,
          ae = this.rings,
          Re = function(ee, Qe) {
            var je;
            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ae = null !== (je = null === ee || void 0 === ee ? void 0 : ee.rows(le, Me)) && void 0 !== je ? je : [];
            return {
              columns: Qe,
              fromMs: 0 === ae.length ? null : ae[0][le],
              rows: ae
            }
          };
        return {
          version: le.b,
          client: null !== (je = this.startedClient) && void 0 !== je ? je : "not started",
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
          mP: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qe,
          outcomes: Ye,
          frameKinds: re,
          changes: oe,
          lookSteps: Re(null === ae || void 0 === ae ? void 0 : ae.steps, ie),
          mouseMoves: Re(null === ae || void 0 === ae ? void 0 : ae.events, Ae, 1),
          frames: Re(null === ae || void 0 === ae ? void 0 : ae.frames, we),
          cameraSets: Re(null === ae || void 0 === ae ? void 0 : ae.cameraSets, fe),
          pageChanges: Re(null === ae || void 0 === ae ? void 0 : ae.changes, Ne)
        }
      }
      save(ee) {
        const Qe = JSON.stringify(this.toJson(performance.now(), ee));
        (0, Me.c)(new Blob([Qe], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11213: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => Re,
      g: () => ne,
      h: () => Ye
    });
    var le = je(28);
    const Me = "touchSprintChanged";
    let ae = !0;

    function Re() {
      return ae
    }

    function ne(ee) {
      ee !== ae && (ae = ee, le.i.iK(Me, ee))
    }

    function Ye(ee, Qe) {
      return null !== ee && null !== Qe && ee > Qe
    }
  },
  54893: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      f: () => Me
    });
    const le = ["recording", "freecam", "keyframe"];

    function Me() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  37029: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => Ye
    });
    var le = je(20);
    const Me = 24,
      ae = "farNametags",
      Re = 1e5;

    function ne() {
      var ee;
      return null === (ee = le.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function Ye() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(ae),
          Qe = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Qe) && Qe >= 0 ? Math.min(Qe, Re) : null
      }()) && void 0 !== ee ? ee : ne() ? 0 : Me
    }
  },
  46298: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      blockIdOf: () => wr.c,
      clearWasmCameraScreen: () => FM,
      creativeItemIds: () => vl.creativeItemIds,
      decodeMapSettings: () => Pr,
      drainTextRerasters: () => lY.b,
      enchantmentPerksOf: () => vl.enchantmentPerksOf,
      endGameHost: () => Br,
      followCursorAim: () => Nr,
      followMenuPrefs: () => Ga,
      loadAudio: () => hr,
      loadClientGame: () => Sr,
      loadTextIcons: () => lY.e,
      rasterText: () => jY.e,
      readBoardToEdit: () => Ar,
      readDrawCensus: () => mr.f,
      setTextHost: () => lY.l,
      setTextLocalPlayer: () => lY.o,
      showInCreativeInvenOf: () => vl.showInCreativeInvenOf,
      startGameHost: () => tr,
      startShellAnalytics: () => or,
      startSkyFeed: () => FY,
      textChanged: () => lY.t,
      warmText: () => jY.g,
      wasmCameraScreen: () => GM
    });
    je(40212);
    var le = je(20),
      Me = je(40590),
      ae = je(43194),
      Re = je(28),
      ne = je(5544),
      Ye = je(40583),
      re = je(1521),
      oe = je(718),
      Ke = je(42099),
      ie = je(6834),
      Ae = je(39696),
      we = je(45026);
    const fe = we.Fb / 4,
      Ne = we.k.PlaySound,
      Pe = we.k.SoundReset,
      me = ie.W.ReplayFailed,
      pe = ie.W.RecorderEvent;
    class ce {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ee, this.memory = Qe, this.audio = je, this.serverIds = new Int32Array(256).fill(we.Nc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(we.p.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new we.W(ee, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.oYe(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ee, Qe) {
        const je = this.eventView();
        return new Uint8Array(je.buffer, je.byteOffset + ee, Qe)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return we.p.localId(this.apiView, 0)
      }
      localDeaths() {
        return we.p.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ee = this.apiView,
          Qe = we.p.entRenderPtr(ee, 0),
          je = we.p.entVisPtr(ee, 0),
          le = we.p.entCapacity(ee, 0);
        if (Qe !== this.renderPtr || je !== this.visPtr || le !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Qe, this.visPtr = je, this.capacity = le, this.renderBuffer = this.buffer;
          const ee = this.memoryView(Float32Array, Qe, le * fe, "the render array"),
            Me = this.memoryView(Uint8Array, je, le, "the visibility array");
          this.renderCapacity = ee && Me ? le : 0, this.render = ee && Me ? ee : new Float32Array(0), this.vis = ee && Me ? Me : new Uint8Array(0)
        }
      }
      memoryView(ee, Qe, je, le) {
        try {
          return (0, Ae.p)(ee, this.memory().buffer, Qe, je, le)
        } catch (Me) {
          return this.keepCorruption(Me), null
        }
      }
      memoryData(ee, Qe, je, le) {
        try {
          return (0, Ae.g)(this.memory().buffer, ee, Qe, je, le)
        } catch (Me) {
          return this.keepCorruption(Me), null
        }
      }
      scratchData(ee, Qe) {
        const je = this.scratch(),
          le = this.scratchView;
        return (null === le || void 0 === le ? void 0 : le.buffer) === this.memory().buffer && le.byteOffset === je && le.byteLength >= ee ? le : (this.scratchView = this.memoryData(je, ee, 8, Qe), this.scratchView)
      }
      reportCorruption(ee) {
        this.keepCorruption(new Ae.c(ee))
      }
      keepCorruption(ee) {
        if (!(ee instanceof Ae.c)) throw ee;
        this.corruption ??= ee
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ee, Qe, je) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: le,
          len: Me
        } = ee;
        this.eventsPtr = le, this.eventsLen = Me, this.eventsBuffer = null;
        const ae = this.eventView();
        for (let re = 0; re < Me;) {
          const ee = ae.getUint32(re, !0),
            je = 65535 & ee,
            le = ee >>> 16,
            Me = re + ie.U;
          if (je === we.k.EntitySpawned) {
            var Re;
            if (le !== we.Kb.BYTES) throw Fe(je, re, le);
            const ee = we.Kb.serverId(ae, Me);
            this.spawned(ee, we.Kb.index(ae, Me), we.Kb.kind(ae, Me)), null === (Re = Qe.entityAdded) || void 0 === Re || Re.call(Qe, ee)
          } else if ((je === we.k.ChunkSlot || je === we.k.EntityInfoChanged) && !(0, we.be)(je, ae, Me, le, Qe)) throw Fe(je, re, le);
          re = Me + (0, ie.ue)(le)
        }
        try {
          var ne;
          null === (ne = Qe.afterPrescan) || void 0 === ne || ne.call(Qe), this.throwCorruption(), !je() && this.dispatch(ee, Qe, je) && (this.throwCorruption(), this.applyListener(), Qe.afterWalk(ee.kind)), this.throwCorruption()
        } catch (Ye) {
          throw Ye instanceof Ae.c && (this.corruption ??= Ye), Ye
        } finally {
          je() || null !== this.corruption || this.applyDespawns(Me, Qe)
        }
      }
      applyDespawns(ee, Qe) {
        const je = this.eventView();
        for (let Me = 0; Me < ee;) {
          const ee = je.getUint32(Me, !0),
            ae = Me + ie.U;
          if ((65535 & ee) === we.k.EntityDespawned && ee >>> 16 === we.Kb.BYTES) {
            const ee = we.Kb.serverId(je, ae);
            var le;
            if (this.despawned(ee, we.Kb.index(je, ae))) null === (le = Qe.entityRemoved) || void 0 === le || le.call(Qe, ee)
          }
          Me = ae + (0, ie.ue)(ee >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ee, Qe, je) {
        const {
          len: le,
          net: Me,
          netOffsets: ae
        } = ee;
        let Re = this.eventView(),
          ne = 0;
        for (let he = 0; he < le;) {
          const ee = Re.getUint32(he, !0),
            le = 65535 & ee,
            ge = ee >>> 16,
            te = he + ie.U;
          let Be = !1;
          if (ne < Me.length && ae[ne] === he) Qe.netEvent(Me[ne]), ne++, Be = !0;
          else if (le === ie.W.LocalPlayerBound) {
            var Ye;
            if (ge !== ie.Fb) throw Fe(le, he, ge);
            null === (Ye = Qe.localPlayerBound) || void 0 === Ye || Ye.call(Qe, Re.getInt32(te, !0)), Be = !0
          } else if (le === ie.W.LocalHurt) {
            var re;
            if (ge !== ie.Bb) throw Fe(le, he, ge);
            null === (re = Qe.localHurt) || void 0 === re || re.call(Qe, Re.getInt32(te, !0), Re.getFloat32(te + 4, !0), Re.getUint32(te + 8, !0)), Be = !0
          } else if (le === ie.W.AttackHit) {
            var oe;
            if (ge !== ie.b) throw Fe(le, he, ge);
            const ee = Re.getFloat32(te, !0),
              je = Re.getFloat32(te + 4, !0),
              Me = Re.getFloat32(te + 8, !0),
              ae = Re.getUint32(te + 12, !0);
            null === (oe = Qe.attackHit) || void 0 === oe || oe.call(Qe, ee, je, Me, 0 !== (ae & ie.k.Crit), 0 !== (ae & ie.k.HitSelf))
          } else if (le === ie.W.PhysicsType) {
            var Ke;
            if (ge !== ie.hc) throw Fe(le, he, ge);
            null === (Ke = Qe.physicsType) || void 0 === Ke || Ke.call(Qe, Re.getUint32(te, !0), Re.getInt32(te + 4, !0)), Be = !0
          } else if (le === ie.W.VehicleEffect) {
            var Ae;
            const ee = Ge(Re, te, ge);
            if (null === ee) throw Fe(le, he, ge);
            null === (Ae = Qe.vehicleEffect) || void 0 === Ae || Ae.call(Qe, ee.op, ee.name, ee.icon, ee.level, ee.durationMs), Be = !0
          } else if (le === ie.W.ZoomChanged) {
            var fe;
            if (ge !== ie.ee) throw Fe(le, he, ge);
            null === (fe = Qe.zoomChanged) || void 0 === fe || fe.call(Qe, Re.getFloat32(te, !0), Re.getUint8(te + 4)), Be = !0
          } else if (le === ie.W.ZoomDisabled) {
            var ce;
            if (0 !== ge) throw Fe(le, he, ge);
            null === (ce = Qe.zoomDisabled) || void 0 === ce || ce.call(Qe), Be = !0
          } else if (le === ie.W.BhopDisabled) {
            var ve;
            if (0 !== ge) throw Fe(le, he, ge);
            null === (ve = Qe.bhopDisabled) || void 0 === ve || ve.call(Qe), Be = !0
          } else if (le === ie.W.GameCamera) {
            var Se;
            null === (Se = Qe.gameCamera) || void 0 === Se || Se.call(Qe, new Uint8Array(Re.buffer, Re.byteOffset + te, ge).slice()), Be = !0
          } else if (le === we.k.ChunkSlot || le === we.k.EntityInfoChanged);
          else if (le >= Ne && le <= Pe) {
            if (this.audio && !this.audio.onAudioEvent(le, Re, te, ge)) throw Fe(le, he, ge)
          } else if (le >= me && le <= pe) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(le, Re, te, ge)) throw Fe(le, he, ge);
              Be = !0
            }
          } else if (le >= we.ad && le <= we.cd && le !== ie.W.EnvLighting) {
            if (!(0, we.be)(le, Re, te, ge, Qe)) throw Fe(le, he, ge);
            Be = !0
          }
          if (Be) {
            if (je()) return !1;
            Re = this.eventView()
          }
          he = te + (0, ie.ue)(ge)
        }
        return !je()
      }
      applyListener() {
        var ee;
        if (!this.audio) return;
        const Qe = we.p.audioViewPtr(this.apiView, 0),
          je = this.memory().buffer;
        let le = this.audioView;
        (null === (ee = le) || void 0 === ee ? void 0 : ee.buffer) === je && le.byteOffset === Qe || (le = (0, Ae.g)(je, Qe, we.s.BYTES, 8, "the audio view"), this.audioView = le), le && this.audio.applyListener(le)
      }
      indexOf(ee) {
        return this.indexById.get("number" === typeof ee ? ee : +ee)
      }
      isLocal(ee) {
        return ee !== we.Nc && ee === we.p.localId(this.apiView, 0)
      }
      nG(ee) {
        const Qe = [0, 0, 0];
        return this.readPosition("number" === typeof ee ? ee : +ee, Qe) ? Qe : null
      }
      readPosition(ee, Qe) {
        const je = this.apiView;
        if (void 0 !== this.indexById.get(ee) && this.isLocal(ee)) {
          for (let ee = 0; ee < 3; ee++) Qe[ee] = we.p.localPos(je, 0, ee);
          return !0
        }
        return this.readDrawnPosition(ee, Qe)
      }
      readDrawnPosition(ee, Qe) {
        const je = this.apiView,
          le = this.indexById.get(ee);
        if (void 0 === le || le >= this.renderCapacity) return Qe[0] = Qe[1] = Qe[2] = NaN, !1;
        const Me = le * fe;
        for (let ae = 0; ae < 3; ae++) Qe[ae] = this.render[Me + ae] + we.p.origin(je, 0, ae);
        return !0
      }
      checkValid(ee) {
        return void 0 !== this.indexOf(ee)
      }
      isAlive(ee) {
        const Qe = this.indexOf(ee);
        if (void 0 === Qe) return null;
        if (this.ensureViews(), Qe >= this.renderCapacity) return null;
        const je = this.vis[Qe];
        return 0 === je ? null : 0 !== (je & we._d.Alive)
      }
      getEntityType(ee) {
        const Qe = this.indexOf(ee);
        return void 0 === Qe ? this.isLocal("number" === typeof ee ? ee : +ee) ? "Player" : null : Se(this.kinds[Qe])
      }
      spawned(ee, Qe, je) {
        if (Qe >= 1048576) throw new Ae.c(`entity ${ee} spawned at index ${Qe}`);
        this.ensureIndex(Qe), this.serverIds[Qe] === ee && null !== this.idStr[Qe] || (this.idStr[Qe] = String(ee)), this.serverIds[Qe] = ee, this.kinds[Qe] = je, this.indexById.set(ee, Qe)
      }
      despawned(ee, Qe) {
        let je = !1;
        return this.indexById.get(ee) === Qe && (this.indexById.delete(ee), je = !0), Qe < this.serverIds.length && this.serverIds[Qe] === ee && (this.serverIds[Qe] = we.Nc, this.kinds[Qe] = 0, this.idStr[Qe] = null), je
      }
      ensureIndex(ee) {
        const Qe = this.serverIds.length;
        if (ee < Qe) return;
        let je = 2 * Qe;
        for (; je <= ee;) je *= 2;
        const le = new Int32Array(je).fill(we.Nc);
        le.set(this.serverIds), this.serverIds = le;
        const Me = new Uint16Array(je);
        Me.set(this.kinds), this.kinds = Me;
        for (let ae = Qe; ae < je; ae++) this.idStr.push(null)
      }
      eventView() {
        const ee = this.memory().buffer;
        return ee !== this.eventsBuffer && (this.eventsBuffer = ee, this.events = new DataView(ee, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ee = this.memory().buffer;
        this.buffer = ee, this.viewPtr < 0 && (this.viewPtr = this.core.Rne()), this.view = new DataView(ee, this.viewPtr, we.p.BYTES), this.rereadDirectory()
      }
    }

    function ve(ee) {
      return ee >>> we.b === we.o.Item
    }

    function Se(ee) {
      var Qe, je;
      const le = ee & we.f;
      switch (ee >>> we.b) {
        case we.o.Lifeform:
          return null !== (Qe = oe.h[le]) && void 0 !== Qe ? Qe : null;
        case we.o.Throwable:
          return null !== (je = Ke.l[le]) && void 0 !== je ? je : null;
        case we.o.Mesh:
          return "Mesh";
        case we.o.Audio:
          return "AudioEntity";
        case we.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const he = new TextDecoder;

    function Ge(ee, Qe, je) {
      if (je < ie.Id.HEAD_BYTES) return null;
      const le = ee.getUint32(Qe, !0),
        Me = ee.getUint32(Qe + 20, !0),
        ae = ee.getUint32(Qe + 24, !0),
        Re = ie.Id.HEAD_BYTES + (0, ie.ue)(Me);
      if (le !== ie.Id.UPDATE && le !== ie.Id.REMOVE || Me > je || Re + ae > je) return null;
      const ne = (je, le) => he.decode(new Uint8Array(ee.buffer, ee.byteOffset + Qe + je, le)),
        Ye = ee.getFloat64(Qe + 12, !0);
      return {
        op: le,
        level: ee.getFloat64(Qe + 4, !0),
        durationMs: Number.isNaN(Ye) ? null : Ye,
        name: ne(ie.Id.HEAD_BYTES, Me),
        icon: ne(Re, ae)
      }
    }

    function Fe(ee, Qe, je) {
      return new Ae.c(`event ${ee} at ${Qe} of ${je} bytes`)
    }
    var ge = je(8486),
      te = je(450),
      Be = je(430),
      ze = je(43188),
      Le = je(40615),
      Te = je(2402),
      Ue = je(45290),
      qe = je(2311),
      Je = je(40503),
      We = je(43233),
      Ce = je(43217),
      ye = je(40800),
      Ie = je(43206),
      He = je(45069),
      se = je(3852),
      be = je(43230);

    function de(ee) {
      if (!(0, be.f)(ee)) return null;
      const Qe = Number(ee);
      return (0 | Qe) === Qe ? Qe : null
    }
    class ke {
      constructor(ee) {
        this.api = ee, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, Ie.j)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Ne = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = we.Nc, this.localName = String(we.Nc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Ne = null;
        const ee = this.api.queries.directorView() >= we.vb.BYTES ? this.api.scratchData(we.vb.BYTES, "the director's view") : null;
        null !== ee && (this.defaultFov = (0, qe.E)(we.vb.fov(ee, 0)), this.baseFov = (0, qe.E)(we.vb.baseFov(ee, 0)), this.aspect = we.vb.aspect(ee, 0), this.bodyHeading = we.vb.bodyHeading(ee, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ee) {
        this.viewHeading = ee
      }
      get localPlayerId() {
        const ee = we.p.localId(this.api.apiView, 0);
        return ee !== this.localId && (this.localId = ee, this.localName = String(ee)), this.localName
      }
      getEntityPosition(ee) {
        return this.readEntity(ee) ? this.entityFeet : null
      }
      getEntityAimPoint(ee) {
        return this.readEntity(ee) ? this.entityAim : null
      }
      getEntityHeading(ee) {
        const Qe = de(ee);
        if (null === Qe) return null;
        const je = we.p.localId(this.api.apiView, 0);
        return Qe === je && je !== we.Nc ? this.viewHeading : this.readEntity(ee) ? this.entityHeading : null
      }
      getEntityPitch(ee) {
        return this.readEntity(ee) ? this.entityPitch : null
      }
      getEntityLookHeading(ee) {
        return this.readEntity(ee) ? this.entityLookHeading : null
      }
      raycastTerrain(ee, Qe, je) {
        const le = this.api.queries.cameraSweep(ee[0], ee[1], ee[2], Qe[0], Qe[1], Qe[2], je);
        return le < je - 1e-6 ? le : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ee = this.defaultPose;
        ee.fov = this.defaultFov;
        const Qe = this.api.queries.directorDefaultPose() >= we.nb.BYTES ? this.api.scratchData(we.nb.BYTES, "the director's default pose") : null;
        if (null === Qe) return ee;
        for (let je = 0; je < 3; je++) ee.position[je] = we.nb.eye(Qe, 0, je);
        return ee.heading = we.nb.heading(Qe, 0), ee.pitch = we.nb.pitch(Qe, 0), ee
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
        const Qe = de(ee);
        if (null === Qe) return !1;
        if (Qe === this.Ne) return this.entityLive;
        this.Ne = Qe;
        const je = this.api.queries.directorEntity(Qe) >= we.qb.BYTES ? this.api.scratchData(we.qb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== je, null === je) return !1;
        for (let ae = 0; ae < 3; ae++) this.entityFeet[ae] = we.qb.feet(je, 0, ae), this.entityAim[ae] = this.entityFeet[ae];
        this.entityAim[1] += we.qb.eyeHeight(je, 0), this.entityHeading = we.qb.heading(je, 0);
        const le = we.qb.pitch(je, 0);
        this.entityPitch = Number.isNaN(le) ? null : le;
        const Me = we.qb.lookHeading(je, 0);
        return this.entityLookHeading = Number.isNaN(Me) ? null : Me, !0
      }
    }
    const Oe = {
        mode: "default"
      },
      Xe = {
        show: () => {},
        clear: () => {}
      };

    function xe() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Ee {
      constructor(ee) {
        this.options = ee, this.dK = void 0, this.director = void 0, this.latest = Oe, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          WH: 0,
          IH: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = we.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Of = new Int32Array(3 * we.Fd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * we.Fd), this.dK = new ke(ee.api), this.director = new Ce.c(this.dK)
      }
      settingsChanged(ee) {
        let Qe = Oe;
        if (ee.length > 0) try {
          Qe = (0, He.c)(ee)
        } catch {}
        this.latest = Qe, this.pending = Qe
      }
      call(ee, Qe, je, le, Me, ae) {
        var Re, ne;
        this.holding = !1;
        const Ye = this.answeredPose && 0 === (le & we.sb.Held);
        let re;
        try {
          re = this.answer(ee, Qe, je, le, Me, ae), this.threw = !1
        } catch (oe) {
          this.options.reportError(oe);
          re = !this.threw && this.answeredPose && !Ye ? this.sendLastPose() : we.lb.None, this.threw = !0
        }
        return this.answeredPose = re !== we.lb.None, this.holding = this.answeredPose && !Ye, null === (Re = (ne = this.options).showFacing) || void 0 === Re || Re.call(ne, this.holding ? this.facing : null), re
      }
      holdsView() {
        return this.holding
      }
      answer(ee, Qe, je, le, Me, ae) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          dK: Re
        } = this;
        Re.readView();
        if (0 !== (le & we.sb.Held) || Re.setViewHeading((0, Je.F)(Re.bodyHeading)), void 0 !== this.pending) {
          const ee = this.pending;
          this.pending = void 0, this.director.setSettings(ee), this.syncShownSettings()
        }
        this.readLook((0, se.g)(Qe), (0, se.g)(je), le, (0, se.g)(Me), (0, se.g)(ae));
        const ne = this.director.update(ee / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ne) return we.lb.None;
        const Ye = this.lastPose;
        return (0, Ie.g)(ne.position, Ye.position), Ye.heading = (0, Je.F)(ne.heading), Ye.pitch = (0, Je.m)(ne.pitch), Ye.fovRadians = (0, qe.l)(ne.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return we.lb.Pose;
        switch (this.facing) {
          case "camera":
            return we.lb.FaceCamera;
          case "cursor":
            return we.lb.FaceCursor;
          default:
            return we.lb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ee,
          heading: Qe,
          pitch: je,
          fovRadians: le
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ee[0], ee[1], ee[2], Qe, je, le) ? we.lb.None : this.lastAnswer
      }
      afterFrame(ee) {
        ee ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Oe, this.idle()
      }
      restart() {
        const ee = this.holding;
        this.idle(), this.holding = ee
      }
      idle() {
        var ee, Qe;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ce.c(this.dK), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ee = (Qe = this.options).showFacing) || void 0 === ee || ee.call(Qe, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ee = this.director.getSettings();
        if (ee === this.shownSettings) return;
        this.shownSettings = ee;
        const Qe = (0, We.c)(ee);
        this.facing = Qe.facing, this.mouseTurns = Qe.mouseTurns
      }
      readLook(ee, Qe, je, le, Me) {
        const ae = this.look;
        (0, ye.h)(ae);
        const Re = 0 !== (je & we.sb.LookPointed);
        if (null === this.mouseTurns && !Re) return ae.WH = 0, ae.IH = 0, void(ae.pointedAt = void 0);
        let ne;
        Re && (this.pointedAt.heading = le, this.pointedAt.pitch = Me, ne = this.pointedAt);
        const {
          dK: Ye
        } = this;
        Ye.setViewHeading((0, We.b)(Ye.getViewHeading(), ee, Qe, ne, "look" === this.mouseTurns, ae))
      }
      writeCentres(ee) {
        const Qe = this.next,
          je = Math.min(ee.length, we.Fd);
        for (let le = 0; le < je; le++)
          for (let je = 0; je < 3; je++) Qe[3 * le + je] = Math.floor(ee[le][je] / we.C);
        this.setCentres(je)
      }
      setCentres(ee) {
        const {
          Of: Qe,
          next: je
        } = this;
        let le = ee === this.centresLen;
        for (let Me = 0; le && Me < 3 * ee; Me++) le = Qe[Me] === je[Me];
        le || (Qe.fill(0), Qe.set(je.subarray(0, 3 * ee)), this.centresLen = ee, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ee = this.options.cmd();
        null !== ee && (0, we.Af)(ee, 0, this.Of, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ee, Qe, je;
        return null !== (ee = null === (Qe = (je = this.options).screen) || void 0 === Qe ? void 0 : Qe.call(je)) && void 0 !== ee ? ee : Xe
      }
      hidden() {
        var ee;
        return (null !== (ee = this.options.isPageHidden) && void 0 !== ee ? ee : xe)()
      }
      now() {
        var ee, Qe, je;
        return null !== (ee = null === (Qe = (je = this.options).now) || void 0 === Qe ? void 0 : Qe.call(je)) && void 0 !== ee ? ee : performance.now()
      }
    }
    var Ve = je(43129),
      ue = je(39710);
    const Ze = we.C * we.C * we.C,
      De = Math.log2(we.C),
      eQ = we.C - 1,
      QQ = 65535,
      jQ = we.M.BYTES / 4,
      lQ = new Uint16Array(Ze);

    function MQ(ee, Qe, je) {
      return ee * we.C * we.C + Qe * we.C + je
    }
    class aQ {
      constructor(ee) {
        this.chunk = ee
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ee, Qe, je) {
        return MQ(ee, Qe, je)
      }
    }
    class RQ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class nQ {
      constructor(ee, Qe, je, le) {
        this.table = ee, this.slot = Qe, this.generation = je, this.epoch = le, this.wA = new aQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = lQ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get mf() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get rw() {
        const ee = this.gameVoxels(),
          Qe = this.layers ??= new Uint16Array(we.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let je = 0; 0 !== this.staleLayers; je++) {
          const le = 1 << je;
          0 !== (this.staleLayers & le) && (this.staleLayers &= ~le, Qe[je] = YQ(ee, je))
        }
        return Qe
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ee = this.voxelData(),
          Qe = this.writes;
        if (null === Qe || 0 === Qe.ids.size) return ee;
        if (Qe.from !== ee) {
          const je = Qe.patched ??= new Uint16Array(Ze);
          je.set(ee);
          for (const [ee, le] of Qe.ids) je[ee] = le;
          Qe.from = ee
        }
        return Qe.patched
      }
      written(ee) {
        var Qe;
        return null === (Qe = this.writes) || void 0 === Qe ? void 0 : Qe.ids.get(ee)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ee, Qe, je) {
        const le = this.writes ??= new RQ;
        le.ids.set(ee, Qe), je && le.cleared.add(ee), null !== le.from && (le.patched[ee] = Qe);
        const Me = 1 << (ee >> De & eQ);
        le.layers |= Me, this.staleLayers |= Me, this.writeCount++
      }
      clearWrites() {
        const ee = this.writes;
        null !== ee && (this.staleLayers |= ee.layers, ee.ids.clear(), ee.cleared.clear(), ee.layers = 0, ee.from = null)
      }
      dataCleared(ee) {
        var Qe;
        return !0 === (null === (Qe = this.writes) || void 0 === Qe ? void 0 : Qe.cleared.has(ee))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ee = this.table.slotWords(),
          Qe = this.slot * jQ;
        if (this.epoch !== this.table.epoch || Qe + jQ > ee.length || 0 === ee[Qe + 3] || ee[Qe + 2] !== this.generation) return this.data = lQ, this.dataPtr = 0, lQ;
        this.version = ee[Qe + 1];
        const je = ee[Qe + 0],
          le = ee.buffer;
        return je === this.dataPtr && le === this.dataBuffer || (this.dataPtr = je, this.dataBuffer = le, this.data = this.table.voxelsAt(le, je)), this.data
      }
    }

    function YQ(ee, Qe) {
      const je = ee[Qe * we.C];
      for (let le = 0; le < we.C; le++) {
        const Me = MQ(le, Qe, 0);
        for (let Qe = 0; Qe < we.C; Qe++)
          if (ee[Me + Qe] !== je) return QQ
      }
      return je
    }
    const rQ = new Uint32Array(0);

    function oQ(ee, Qe, je) {
      return MQ(ee & eQ, Qe & eQ, je & eQ)
    }
    class KQ {
      constructor(ee, Qe) {
        this.memory = ee, this.apiView = Qe, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = rQ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = rQ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ee, Qe, je, le, Me, ae) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ae === we.O.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (ae !== we.O.Stored && ae !== we.O.Unloaded) throw new Ae.c(`ChunkSlot flags ${ae}`);
        const Re = (0, ue.d)(ee, Qe, je);
        if (Re < 0) return;
        if (ae === we.O.Unloaded) return void this.chunks.delete(Re);
        const ne = this.chunks.get(Re);
        (null === ne || void 0 === ne ? void 0 : ne.slot) === le && ne.generation === Me || this.chunks.set(Re, new nQ(this, le, Me, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ee = this.apiView(),
          Qe = we.p.chunkSlotsPtr(ee, 0),
          je = we.p.chunkSlotsLen(ee, 0);
        Qe === this.slotsPtr && je === this.slotsLen || (this.slotsPtr = Qe, this.slotsLen = je, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ee = this.apiView(),
          Qe = we.p.walkThroughPtr(ee, 0),
          je = we.p.walkThroughLen(ee, 0);
        Qe === this.walkPtr && je === this.walkLen || (this.walkPtr = Qe, this.walkLen = je, this.walkBuffer = null, this.walkWords())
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
        var Qe;
        ee !== this.slotsBuffer && (this.slotsBuffer = ee, this.slots = null !== (Qe = (0, Ae.p)(Uint32Array, ee, this.slotsPtr, this.slotsLen * jQ, "the chunk directory")) && void 0 !== Qe ? Qe : rQ);
        return this.slots
      }
      voxelsAt(ee, Qe) {
        try {
          var je;
          return null !== (je = (0, Ae.p)(Uint16Array, ee, Qe, Ze, "a chunk's voxels")) && void 0 !== je ? je : lQ
        } catch (le) {
          if (!(le instanceof Ae.c)) throw le;
          return this.corruption ??= le, lQ
        }
      }
      chunk(ee, Qe, je) {
        var le;
        return null !== (le = this.chunks.get((0, ue.d)(ee, Qe, je))) && void 0 !== le ? le : null
      }
      isLoaded(ee, Qe, je) {
        return void 0 !== this.chunkAt(Math.floor(ee), Math.floor(Qe), Math.floor(je))
      }
      ER(ee, Qe, je) {
        var le;
        const Me = Math.floor(ee),
          ae = Math.floor(Qe),
          Re = Math.floor(je),
          ne = this.chunkAt(Me, ae, Re);
        if (!ne) return 0;
        const Ye = oQ(Me, ae, Re);
        return null !== (le = ne.written(Ye)) && void 0 !== le ? le : ne.voxelData()[Ye]
      }
      setOverlay(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ae = this.chunkAt(ee, Qe, je);
        return !!ae && (ae.hasWrites() || this.written.push(ae), ae.write(oQ(ee, Qe, je), le, Me), !0)
      }
      version(ee, Qe, je) {
        var le, Me;
        return null !== (le = null === (Me = this.chunks.get((0, ue.d)(ee, Qe, je))) || void 0 === Me ? void 0 : Me.mf) && void 0 !== le ? le : null
      }
      scan(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = we.C;
        let re = 0;
        for (let oe = Math.floor(Qe / Ye); oe * Ye < Me; oe++) {
          const Ke = oe * Ye,
            ie = Math.min(Me - Ke, Ye);
          for (let Me = Math.floor(ee / Ye); Me * Ye < le; Me++) {
            const Ae = Me * Ye,
              we = Math.min(le - Ae, Ye);
            for (let le = Math.floor(je / Ye); le * Ye < ae; le++) {
              const fe = this.chunks.get((0, ue.d)(Me, oe, le));
              if (!fe) continue;
              const Ne = le * Ye,
                Pe = Math.max(je - Ne, 0),
                me = Math.min(ae - Ne, Ye),
                pe = fe.rw,
                ce = fe.gameVoxels();
              for (let je = Math.max(Qe - Ke, 0); je < ie; je++) {
                const Qe = pe[je];
                if (Qe === QQ || 0 !== Re[Qe]) {
                  re++;
                  for (let Qe = Math.max(ee - Ae, 0); Qe < we; Qe++) {
                    const ee = MQ(Qe, je, 0);
                    for (let le = Pe; le < me; le++) {
                      const Me = ce[ee + le];
                      0 !== Re[Me] && ne.push(Ae + Qe, Ke + je, Ne + le, Me)
                    }
                  }
                }
              }
            }
          }
        }
        return re
      }
      columnTops(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        (0, Ve.e)(((ee, Qe, je) => {
          var le;
          return null !== (le = this.chunks.get((0, ue.d)(ee, Qe, je))) && void 0 !== le ? le : null
        }), QQ, ee, Qe, je, le, Me, ae, Re, ne, Ye)
      }
      dataCleared(ee, Qe, je) {
        var le;
        const Me = Math.floor(ee),
          ae = Math.floor(Qe),
          Re = Math.floor(je);
        return !0 === (null === (le = this.chunkAt(Me, ae, Re)) || void 0 === le ? void 0 : le.dataCleared(oQ(Me, ae, Re)))
      }
      isWalkThrough(ee) {
        if (!Number.isInteger(ee) || ee < 0 || ee > 65535) return !1;
        const Qe = this.walkWords(),
          je = ee >>> 5;
        return je < Qe.length && 1 === (Qe[je] >>> (31 & ee) & 1)
      }
      walkWords() {
        const ee = this.memory().buffer;
        var Qe;
        ee !== this.walkBuffer && (this.walkBuffer = ee, this.walk = null !== (Qe = (0, Ae.p)(Uint32Array, ee, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Qe ? Qe : rQ);
        return this.walk
      }
      chunkAt(ee, Qe, je) {
        if ((0 | ee) !== ee || (0 | Qe) !== Qe || (0 | je) !== je) return;
        const le = (0, ue.d)(ee >> De, Qe >> De, je >> De);
        return le !== this.lastKey && (this.lastKey = le, this.lastChunk = this.chunks.get(le)), this.lastChunk
      }
    }
    var iQ = je(42406),
      AQ = je(41679),
      wQ = je(42082),
      fQ = je(40048),
      NQ = je(40483),
      PQ = je(37037),
      mQ = je(43135),
      pQ = je(43139),
      cQ = je(40042),
      vQ = je(862);
    const SQ = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      hQ = [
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
      GQ = hQ.map((ee => {
        let [Qe] = ee;
        return Qe
      })),
      FQ = Uint8Array.from(hQ, (ee => {
        let [, Qe] = ee;
        return Qe
      })),
      gQ = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      tQ = 8,
      BQ = [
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
        [441, 3],
        [445, 2],
        [448, 4],
        [454, 4]
      ];
    var zQ = je(39983),
      LQ = je(40007),
      TQ = je(4462),
      UQ = je(40037),
      qQ = je(42982),
      JQ = je(39998),
      WQ = je(893);
    class CQ {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WQ.b;
        this.sound = ee, this.onError = Qe, this.idle = je, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ee => {
          this.cancelIdle = null;
          try {
            if (ee.timeRemaining() >= 1) {
              let ee = this.queue.shift();
              for (; void 0 !== ee && !this.load(ee);) ee = this.queue.shift()
            }
          } catch (Qe) {
            this.onError(Qe)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ee) {
        const Qe = [...ee].sort(((ee, Qe) => ee - Qe));
        for (const je of Qe) this.asked.has(je) || (this.asked.add(je), this.queue.push(je));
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
        const Qe = this.sound(ee, !1),
          je = this.sound(ee, !0),
          [le, Me] = "unloaded" === Qe.state() && "unloaded" !== je.state() ? [je, Qe] : [Qe, je],
          ae = this.gen,
          Re = () => {
            try {
              ae === this.gen && "unloaded" === Me.state() && Me.load()
            } catch (ee) {
              this.onError(ee)
            }
          },
          ne = le.state();
        return "unloaded" === ne ? (le.once("load", Re), le.load(), !0) : "unloaded" === Me.state() && ("loading" === ne ? (le.once("load", Re), !1) : (Me.load(), !0))
      }
    }
    var yQ = je(45183);

    function IQ(ee) {
      var Qe;
      const je = function(ee) {
        let Qe = 0,
          je = GQ.length;
        for (; Qe < je;) {
          const le = Qe + je >>> 1;
          GQ[le] < ee ? Qe = le + 1 : je = le
        }
        return Qe
      }(ee);
      if ("" === ee || null === (Qe = GQ[je]) || void 0 === Qe || !Qe.startsWith(ee)) return null;
      if (GQ[je] === ee) return [je, 1];
      let le = je + 1;
      for (; le < GQ.length && GQ[le].startsWith(ee);) le++;
      return [je, le - je]
    }

    function HQ(ee) {
      let [Qe, je] = ee, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === je ? Qe : Qe + Math.floor(le() * je)
    }

    function sQ(ee) {
      for (const Qe of BQ)
        if (Qe[0] <= ee && ee < Qe[0] + Qe[1]) return Qe;
      return null
    }

    function bQ(ee) {
      const Qe = [];
      for (const je of ee) {
        const ee = IQ(je);
        if (null !== ee)
          for (let je = ee[0]; je < ee[0] + ee[1]; je++) Qe.push(je)
      }
      return Qe
    }

    function dQ(ee) {
      const Qe = [];
      for (let je = 0; je < FQ.length; je++) FQ[je] === ee && Qe.push(je);
      return Qe
    }
    const kQ = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      OQ = vQ.h.hP * vQ.h.playerEyeToHeightRatio,
      XQ = [0, 0, -1, 0, 1, 0],
      xQ = SQ.indexOf("note");

    function EQ(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }
    class VQ {
      constructor(ee, Qe, je, le, Me) {
        this.group = ee, this.loudness = Qe, this.startMs = je, this.howl = le, this.host = Me, this.id = 0, this.direct = !1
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
    class uQ {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          le = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ee, this.listener = Qe, this.now = je, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new JQ.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ee => this.aliveVoice(ee),
          started: ee => this.started.has(ee),
          drop: ee => {
            var Qe;
            null === (Qe = this.live.get(ee)) || void 0 === Qe || Qe.howl.stop(ee), this.forget(ee)
          }
        }, this.handlers = {
          playSound: (ee, Qe, je, le, Me, ae, Re, ne, Ye) => {
            if (le >= GQ.length) return;
            const re = 0 !== (Me & we.Rd.Loop);
            (0, TQ.v)("audio") && GQ[le].startsWith("water") && (0, TQ.p)("audio", `water: play ${GQ[le]} volume ${Re.toFixed(2)}${re?" loop":""}${Me&we.Rd.TwoD?"":" spatial (not the local player's)"}`), Me & we.Rd.TwoD ? this.start(le, !1, Re, ae, ne, re, sQ(le)) : this.startSpatial(le, Re, ae, ne, re, ee, Qe, je, Ye, this.earDistSq(ee, Qe, je), sQ(le))
          },
          soundPos: (ee, Qe, je, le) => {
            const Me = this.core.get(le);
            var ae;
            void 0 !== Me && (null === (ae = this.live.get(Me)) || void 0 === ae || ae.howl.pos(je, Qe, ee, Me))
          },
          soundSet: (ee, Qe, je, le) => {
            const Me = this.core.get(ee),
              ae = void 0 === Me ? void 0 : this.live.get(Me);
            void 0 !== Me && ae && (this.setRel(Me, Qe), ae.rate = je, ae.howl.rate(je, Me), ae.spatial && ae.howl.pannerAttr({
              refDistance: le
            }, Me))
          },
          soundFade: (ee, Qe, je, le) => {
            const Me = this.core.get(ee);
            void 0 !== Me && this.fade(Me, Qe, je, 0 !== (le & we.Nd.StopAfter))
          },
          soundStop: ee => {
            const Qe = this.core.get(ee);
            var je;
            void 0 !== Qe && (null === (je = this.live.get(Qe)) || void 0 === je || je.howl.stop(Qe), this.forget(Qe))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new CQ(((ee, Qe) => this.howl(ee, Qe)), (ee => {
          this.errors++, console.error("Audio preload failed", ee)
        }), le)
      }
      preload(ee) {
        this.loader.preload(ee)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ee = 0; ee < GQ.length; ee++) {
          if (LQ.d.has(SQ[FQ[ee]])) continue;
          const Qe = [];
          for (const je of [!1, !0]) {
            const le = ZQ(ee, je),
              Me = this.howls.get(le);
            void 0 !== Me && "loading" !== Me.state() && Qe.push({
              key: le,
              howl: Me
            })
          }
          if (Qe.some((ee => {
              let {
                howl: Qe
              } = ee;
              return "loaded" === Qe.state()
            })))
            for (const {
                key: ee,
                howl: je
              }
              of Qe) this.howls.delete(ee), "loaded" === je.state() ? (0, zQ.e)(je) : je.unload()
        }
      }
      onAudioEvent(ee, Qe, je, le) {
        if (ee < we.k.PlaySound || ee > we.k.SoundReset) return !1;
        try {
          return (0, we.be)(ee, Qe, je, le, this.handlers)
        } catch (Me) {
          return this.errors++, console.error("Audio event failed", Me), !0
        }
      }
      applyListener(ee) {
        const Qe = 0 !== we.s.underwater(ee, 0);
        Qe !== this.underwater && (this.underwater = Qe, this.listener.muffle(Qe));
        const je = 0 !== we.s.waterNear(ee, 0);
        if (je !== this.waterNear && (this.waterNear = je, je)) try {
          for (const ee of bQ(qQ.e)) {
            const Qe = this.howl(ee, !1);
            "unloaded" === Qe.state() && Qe.load()
          }
        } catch (ae) {
          this.errors++, console.error("Audio preload failed", ae)
        }
        const le = this.nextPose;
        for (let Re = 0; Re < 3; Re++) le[2 - Re] = we.s.listener(ee, 0, Re), le[5 - Re] = we.s.forward(ee, 0, Re), le[8 - Re] = we.s.up(ee, 0, Re);
        0 === le[3] && 0 === le[4] && 0 === le[5] && le.set(this.posed ? this.pose.subarray(3) : XQ, 3);
        for (let Re = 0; Re < 9; Re++)
          if (!Number.isFinite(le[Re])) return;
        const Me = this.pose;
        if (this.posed) {
          let ee = !0;
          for (let Qe = 0; Qe < 9 && ee; Qe++) ee = le[Qe] === Me[Qe];
          if (ee) return
        }
        this.listener.apply(le) && (Me.set(le), this.posed = !0)
      }
      playGame(ee, Qe, je, le, Me, ae, Re) {
        const ne = IQ(ee);
        if (null === ne) return yQ.b;
        const Ye = HQ(ne),
          re = ne[1] > 1 ? ne : null;
        if (!je) {
          const {
            howl: ee,
            id: je
          } = this.start(Ye, !1, Qe, 0, 1, Re, re);
          return this.gameSound(ee, je, !1)
        }
        const oe = je[0],
          Ke = je[1] + OQ,
          ie = je[2];
        if (!Number.isFinite(oe) || !Number.isFinite(Ke) || !Number.isFinite(ie)) return yQ.b;
        let Ae;
        if (le) {
          const ee = oe - le[0],
            Qe = Ke - le[1],
            je = ie - le[2];
          if (Ae = ee * ee + Qe * Qe + je * je, Ae > Me * Me) return yQ.b
        } else Ae = this.earDistSq(oe, Ke, ie);
        const we = this.startSpatial(Ye, Qe, 0, 1, Re, oe, Ke, ie, ae, Ae, re);
        return we ? this.gameSound(we.howl, we.id, !0) : yQ.b
      }
      setMaster(ee, Qe) {
        this.level = EQ(ee);
        const je = Qe ? this.level : 0;
        if (je !== this.master) {
          this.master = je;
          for (const [ee, Qe] of this.live) Qe.fadeMs = 0, Qe.gain = Qe.rel * this.master, Qe.howl.volume(Qe.gain, ee)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Qe of [...this.core.values()]) {
          var ee;
          null === (ee = this.live.get(Qe)) || void 0 === ee || ee.howl.stop(Qe)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ee, Qe] of [...this.live]) Qe.howl.stop(ee), this.forget(ee);
        this.core.clear()
      }
      gameSound(ee, Qe, je) {
        const le = {
          stop: () => (this.live.has(Qe) && ee.stop(Qe), le),
          fade: (ee, je, Me) => {
            var ae, Re;
            const ne = this.level > 0 ? je / this.level : je > 0 && null !== (ae = null === (Re = this.live.get(Qe)) || void 0 === Re ? void 0 : Re.rel) && void 0 !== ae ? ae : 0;
            return this.fade(Qe, ne, Me, !1), le
          },
          rate: je => {
            const Me = this.live.get(Qe);
            return Me && (Me.rate = function(ee) {
              return ee > 0 && ee < 1 / 0 ? ee : 1
            }(je), ee.rate(Me.rate, Qe)), le
          },
          getVolume: () => {
            var ee, je;
            return (null !== (ee = null === (je = this.live.get(Qe)) || void 0 === je ? void 0 : je.rel) && void 0 !== ee ? ee : 0) * this.level
          },
          getRelativeVolume: () => {
            var ee, je;
            return null !== (ee = null === (je = this.live.get(Qe)) || void 0 === je ? void 0 : je.rel) && void 0 !== ee ? ee : 0
          },
          setRelativeVolume: ee => (this.setRel(Qe, ee), le),
          setPannerAttr: Me => {
            if (je && this.live.has(Qe)) {
              const je = {
                ...kQ,
                refDistance: fQ.l
              };
              for (const [ee, Qe] of Object.entries(Me)) "number" !== typeof Qe && "string" !== typeof Qe || (je[ee] = Qe);
              ee.pannerAttr({
                coneOuterAngle: je.coneOuterAngle
              }, Qe), ee.pannerAttr(je, Qe)
            }
            return le
          },
          setPosition: Me => (je && this.live.has(Qe) && Number.isFinite(Me[0] + Me[1] + Me[2]) && ee.pos(Me[2], Me[1], Me[0], Qe), le),
          setMuffle: je => (this.live.has(Qe) && this.listener.muffleSound(ee, Qe, je), le)
        };
        return le
      }
      startSpatial(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        const Ke = this.howl(ee, !0);
        let ie = null;
        if (!Me) {
          if (this.failed.has(Ke)) return null;
          const je = FQ[ee] === xQ ? null : (0, JQ.f)(GQ[ee]),
            le = (0, JQ.e)(EQ(Qe), Math.sqrt(re), Ye);
          if (ie = new VQ(je, le, this.now(), Ke, this.voiceHost), !this.voices.admit(ie)) return null
        }
        this.loadOnFirstPlay(Ke, oe, !0);
        const Ae = function(ee, Qe, je, le, Me) {
          if ("loaded" !== ee.state() || 0 !== ee._queue.length || !Number.isFinite(Qe + je + le)) return Me();
          ee._pos = [le, je, Qe];
          try {
            return Me()
          } finally {
            ee._pos = null
          }
        }(Ke, ae, Re, ne, (() => this.start(ee, !0, Qe, je, le, Me, oe)));
        return ie && (ie.id = Ae.id, ie.direct = "loaded" === Ke.state() && !Ke._playLock), Ke.pannerAttr({
          coneOuterAngle: 360
        }, Ae.id), Ke.pannerAttr({
          ...kQ,
          refDistance: Ye
        }, Ae.id), Ke.pos(ne, Re, ae, Ae.id), !Me && this.posed && (0, UQ.h)() && (0, UQ.f)(SQ[FQ[ee]], GQ[ee], ae - this.pose[2], ne - this.pose[0]), Ae
      }
      aliveVoice(ee) {
        const Qe = this.live.get(ee);
        if (!Qe) return;
        const je = Qe.howl._soundById(ee);
        if (je && !je._ended) return Qe;
        this.forget(ee)
      }
      earDistSq(ee, Qe, je) {
        if (!this.posed) return 0;
        const le = ee - this.pose[2],
          Me = Qe - this.pose[1],
          ae = je - this.pose[0];
        return le * le + Me * Me + ae * ae
      }
      start(ee, Qe, je, le, Me, ae, Re) {
        const ne = EQ(je),
          Ye = this.howl(ee, Qe);
        this.loadOnFirstPlay(Ye, Re, Qe);
        const re = Ye.play(zQ.b),
          oe = ne * this.master;
        return Ye.volume(oe, re), this.live.set(re, {
          howl: Ye,
          rel: ne,
          gain: oe,
          fadeFrom: oe,
          fadeAt: 0,
          fadeMs: 0,
          rate: Me,
          handle: le,
          spatial: Qe,
          stopTimer: void 0
        }), 0 !== le && this.core.set(le, re), 1 !== Me && Ye.rate(Me, re), ae && Ye.loop(!0, re), {
          howl: Ye,
          id: re
        }
      }
      loadOnFirstPlay(ee, Qe, je) {
        "unloaded" === ee.state() && (ee.load(), null !== Qe && this.loadPick(Qe, je))
      }
      loadPick(ee, Qe) {
        let [je, le] = ee;
        for (let ae = je; ae < je + le; ae++) {
          var Me;
          const ee = this.howl(ae, Qe);
          "unloaded" === ee.state() && "loading" !== (null === (Me = this.howls.get(ZQ(ae, !Qe))) || void 0 === Me ? void 0 : Me.state()) && ee.load()
        }
      }
      howl(ee, Qe) {
        const je = ZQ(ee, Qe);
        let le = this.howls.get(je);
        if (!le) {
          const Me = this.createHowl(GQ[ee], Qe);
          Me.on("end", (ee => {
            Me.loop(ee) || this.forget(ee)
          })), Me.on("stop", (ee => {
            this.forget(ee)
          })), Me.on("play", (ee => {
            this.live.has(ee) && this.started.add(ee)
          })), Me.on("loaderror", (ee => {
            if ("loaded" !== Me.state()) {
              this.failed.add(Me);
              for (const [ee, Qe] of this.live) Qe.howl === Me && this.forget(ee)
            } else "number" === typeof ee && this.forget(ee)
          })), this.howls.set(je, Me), le = Me
        }
        return le
      }
      setRel(ee, Qe) {
        const je = this.live.get(ee);
        je && (DQ(je), je.fadeMs = 0, je.rel = EQ(Qe), je.gain = je.rel * this.master, je.howl.volume(je.gain, ee))
      }
      fade(ee, Qe, je, le) {
        const Me = this.live.get(ee);
        if (!Me) return;
        DQ(Me);
        const {
          howl: ae
        } = Me, Re = this.gainNow(Me);
        Me.rel = EQ(Qe), Me.gain = Me.rel * this.master;
        const ne = je > 0 ? Math.min(je, 65535) : 0,
          Ye = "loaded" !== ae.state() || ae._playLock,
          re = 0 === ne || Re === Me.gain || Ye && ae._queue.some((ee => "fade" === ee.event));
        Me.fadeMs = re ? 0 : ne, re ? ae.volume(Me.gain, ee) : (Me.fadeFrom = Re, Me.fadeAt = this.now(), ae.fade(Re, Me.gain, ne, ee)), le && (re ? ae.stop(ee) : Me.stopTimer = setTimeout((() => {
          Me.stopTimer = void 0, ae.stop(ee)
        }), ne))
      }
      gainNow(ee) {
        if (ee.fadeMs > 0) {
          const Qe = (this.now() - ee.fadeAt) / ee.fadeMs;
          if (Qe < 1) return ee.fadeFrom + (ee.gain - ee.fadeFrom) * Math.max(0, Qe);
          ee.fadeMs = 0
        }
        return ee.gain
      }
      forget(ee) {
        this.started.delete(ee);
        const Qe = this.live.get(ee);
        Qe && (DQ(Qe), this.live.delete(ee), 0 !== Qe.handle && this.core.get(Qe.handle) === ee && this.core.delete(Qe.handle))
      }
    }

    function ZQ(ee, Qe) {
      return 2 * ee + (Qe ? 1 : 0)
    }

    function DQ(ee) {
      void 0 !== ee.stopTimer && (clearTimeout(ee.stopTimer), ee.stopTimer = void 0)
    }
    var ej = je(45049),
      Qj = je(43142);
    class jj {
      constructor(ee, Qe, je, le) {
        this.key = ee, this.model = Qe, this.host = le, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.LO = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.sw = !1, this.capacity = Math.max(1, Math.ceil(je)), this.records = new Float32Array(this.capacity * iQ.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * we.fc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(le.cmd())
      }
      setOrigin(ee, Qe, je) {
        this.origin[0] = ee, this.origin[1] = Qe, this.origin[2] = je
      }
      markDirty(ee) {
        !this.sw && ee >= 0 && ee < this.capacity && ee < we.fc.Max && this.Rf(ee, ee + 1)
      }
      commit(ee) {
        if (this.sw) return;
        (ee = Math.min(Math.max(Math.floor(ee), 0), this.capacity, we.fc.Max)) > this.count && this.Rf(this.count, ee), this.count = ee;
        const {
          origin: Qe,
          sentOrigin: je,
          dirtyList: le
        } = this, Me = this.LO !== ee, ae = je[0] !== Qe[0] || je[1] !== Qe[1] || je[2] !== Qe[2];
        if (0 === le.length && !Me && !ae) return;
        const Re = this.host.cmd();
        if (!Re || !this.make(Re)) return;
        const ne = le.length,
          {
            records: Ye,
            tailView: re
          } = this;
        for (let oe = 0; oe < ne; oe++) {
          const ee = le[oe],
            Qe = ee * iQ.b,
            je = oe * we.fc.Bytes,
            Me = 0 !== Ye[Qe + iQ.e] ? we.fc.Hidden : 0;
          re.setUint32(je, (ee | Me) >>> 0, !0), re.setFloat32(je + 4, Ye[Qe], !0), re.setFloat32(je + 8, Ye[Qe + 1], !0), re.setFloat32(je + 12, Ye[Qe + 2], !0)
        }
        if ((0, we.Ke)(Re, 0, this.key, ee, Qe, ne, this.tailOf(ne))) {
          for (let ee = 0; ee < ne; ee++) this.isDirty[le[ee]] = 0;
          le.length = 0, this.LO = ee, je[0] = Qe[0], je[1] = Qe[1], je[2] = Qe[2]
        }
      }
      grow(ee) {
        (ee = Math.ceil(ee)) <= this.capacity || this.sw || (this.records = (0, Qj.d)(this.records, new Float32Array(ee * iQ.b)), this.isDirty = (0, Qj.d)(this.isDirty, new Uint8Array(ee)), this.tail = new Uint8Array(ee * we.fc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ee)
      }
      dispose() {
        this.sw || (this.sw = !0, this.host.sw(this, this.made ? this.key : null))
      }
      make(ee) {
        if (!this.made && ee) {
          const {
            item: Qe,
            scale: je,
            yaw: le
          } = this.model;
          this.made = (0, we.Qe)(ee, 0, this.key, Qe, je, le)
        }
        return this.made
      }
      tailOf(ee) {
        const Qe = ee * we.fc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Qe || (this.tailCut = this.tail.subarray(0, Qe)), this.tailCut
      }
      Rf(ee, Qe) {
        const {
          dirtyList: je,
          isDirty: le
        } = this;
        for (let Me = ee; Me < Qe; Me++) 0 === le[Me] && (le[Me] = 1, je.push(Me))
      }
    }
    var lj = je(726),
      Mj = je(46300);
    const aj = new TextEncoder,
      Rj = new Uint8Array(0),
      nj = [0, 0, 0];
    class Yj {
      constructor(ee, Qe) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ee,
          serverId: Qe,
          owes: ee => {
            this.owing.add(ee)
          },
          settled: (ee, Qe) => {
            this.owing.delete(ee), Qe && this.live.delete(ee)
          }
        }
      }
      create(ee, Qe) {
        return je = ee, lj.p.includes(je) ? this.add({
          lifeform: oe.h.indexOf(ee)
        }, Qe) : null;
        var je
      }
      createCosmetic(ee, Qe) {
        const je = Mj.COSMETIC_MODEL_KEYS.get(ee);
        return void 0 === je ? null : this.add({
          attachment: je
        }, Qe)
      }
      add(ee, Qe) {
        const je = new rj(++this.keys, ee, Qe, this.host);
        return this.live.add(je), je
      }
      disposeAll() {
        for (const ee of [...this.live]) ee.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ee = this.host.cmd();
        for (const Qe of this.owing)
          if (!Qe.sync(ee)) return
      }
    }
    class rj {
      constructor(ee, Qe, je, le) {
        this.key = ee, this.source = Qe, this.scale = je, this.host = le, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Rj, this.perch = null, this.owed = 1, this.sw = !1, this.sync()
      }
      setPose(ee, Qe) {
        this.sw || (this.feet[0] = ee[0], this.feet[1] = ee[1], this.feet[2] = ee[2], this.yaw = Qe, this.owed |= 2, this.sync())
      }
      setVisible(ee) {
        this.sw || ee === this.visible || (this.visible = ee, this.owed |= 4, this.sync())
      }
      setClip(ee) {
        this.sw || ee === this.clip || (this.clip = ee, this.clipBytes = null === ee ? Rj : aj.encode(ee), this.owed |= 16, this.sync())
      }
      setPerch(ee) {
        this.sw || (this.perch = ee, this.owed |= 32, this.sync())
      }
      dispose() {
        this.sw || (this.sw = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ee) ? (this.host.settled(this, this.sw), !0) : (this.host.owes(this), !1)
      }
      write(ee) {
        if (!ee) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, we.Ye)(ee, 0, this.key, this.source.lifeform, this.scale) : (0, we.te)(ee, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Qe,
          perch: je
        } = this, le = (2 & Qe ? we.Fc.Pose : 0) | (4 & Qe ? we.Fc.Visible : 0) | (16 & Qe ? we.Fc.Clip : 0) | (32 & Qe ? we.Fc.Perch : 0);
        if (0 !== le) {
          var Me, ae;
          if (!(0, we.Ve)(ee, 0, this.key, le, this.visible ? 1 : 0, je ? 1 : 0, this.feet, this.yaw, je ? this.host.serverId(je.Ne) : 0, null !== (Me = null === je || void 0 === je ? void 0 : je.offset) && void 0 !== Me ? Me : nj, null !== (ae = null === je || void 0 === je ? void 0 : je.yaw) && void 0 !== ae ? ae : 0, 16 & Qe ? this.clipBytes : Rj)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, we.Se)(ee, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var oj = je(45273);

    function Kj(ee, Qe, je, le) {
      return (0, oj.c)(), (0, we.Cf)(ee, Qe, je, le)
    }
    var ij = je(45036),
      Aj = je(45284);
    const wj = [0, 0, 0],
      fj = [0, 0, 0],
      Nj = [0, 0, 0],
      Pj = [0, 0, 0],
      mj = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      pj = [0, 0, 0],
      cj = [0, 0],
      vj = [1, 1, 1],
      Sj = 1 / 3;
    const hj = AQ.g;

    function Gj(ee) {
      const Qe = AQ.d[ee],
        je = Qe && AQ.g[Qe.mainMultiblock];
      return je && {
        main: je,
        x: Qe.compX,
        y: Qe.compY,
        z: Qe.compZ
      }
    }

    function Fj(ee) {
      if (null === ee || void 0 === ee) return we.Nc;
      const Qe = +ee;
      return Number.isInteger(Qe) && Qe >= -2147483648 && Qe <= 2147483647 && String(Qe) === String(ee) ? Qe : we.Nc
    }

    function gj(ee, Qe, je) {
      return (0, we.Of)(ee, 0, Qe, null !== je && void 0 !== je ? je : Number.NaN)
    }
    class tj {
      constructor(ee) {
        this.deps = ee, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Yj((() => this.deps.cmd()), Fj), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new mQ.e((ee => {
          const Qe = this.deps.sendCmd();
          null !== Qe && Kj(Qe, 0, ij.e.GameCodeMessage, (0, He.d)((0, ij.B)(ee)))
        }), (() => this.deps.connectionSuspended()), mQ.h), this.poolHost = {
          cmd: () => this.deps.cmd(),
          sw: (ee, Qe) => {
            this.livePools.delete(ee), null !== Qe && (this.owedFrees.push(Qe), this.flushOwed())
          }
        }, this.api = ee.api, this.live = ee.live, this.chunks = ee.chunks, this.items = ee.items, this.tables = ee.tables
      }
      isLocal(ee) {
        return null !== ee && void 0 !== ee && +ee === this.api.localId
      }
      assertLocal(ee, Qe) {
        if (!this.isLocal(ee)) throw new Error(`Attempted to ${Qe} for a player that is not the local player`)
      }
      nG(ee) {
        const Qe = this.api.nG(ee);
        if (!Qe) throw new Error(`Entity ${ee} has no replicated position`);
        return Qe
      }
      checkValid(ee) {
        return !!this.deps.isSessionLive() && (null === ee || void 0 === ee || this.api.checkValid(ee))
      }
      isAlive(ee) {
        return !1 !== this.api.isAlive(ee)
      }
      getItemStat(ee, Qe, je) {
        return this.isLocal(ee) || null !== ee && "Player" === this.api.getEntityType(ee) ? this.tables.getItemStat(Qe, je) : this.tables.getDefaultItemStat(Qe, je)
      }
      getClientOption(ee, Qe) {
        return this.assertLocal(ee, "get a client option"), this.tables.getClientOption(Qe)
      }
      openShop(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ee, "open shop"), Re.i.iK("showShopFromServer", {
          toggle: Qe,
          IQ: je
        }, !0)
      }
      sendMessage(ee, Qe, je) {
        this.assertLocal(ee, "send a message");
        const le = "string" === typeof Qe ? [{
          str: Qe,
          style: je
        }] : Qe;
        Re.i.iK("chat", {
          content: le
        }, !0)
      }
      getEntityType(ee) {
        return this.api.getEntityType(ee)
      }
      getEntityName(ee) {
        const Qe = Fj(ee);
        return Qe === we.Nc ? void 0 : (0, ej.f)(this.api, Qe)
      }
      hasEffect(ee, Qe) {
        const je = Fj(ee);
        return je !== we.Nc && (0, ej.e)(this.api, je, Qe)
      }
      getMetaInfo(ee) {
        return this.tables.getMetaInfo(ee)
      }
      getPlayerDbId(ee) {
        return this.assertLocal(ee, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ee, Qe, je) {
        if (!this.chunks.dataCleared(ee, Qe, je)) return (0, ej.c)(this.api, ee, Qe, je)
      }
      eP(ee, Qe, je, le) {
        this.setBlockId(ee, Qe, je, this.tables.getItemId(le))
      }
      setOtherEntitySetting(ee, Qe, je, le) {
        if (!this.isLocal(ee)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(we.Yc, je)) throw new Error(`Unknown other-entity setting ${je}`);
        const Me = we.Yc[je],
          ae = Fj(Qe);
        if (ae === we.Nc || !this.deps.beforeWrite()) return;
        const Re = (0, He.d)(le);
        if (Re.length > 16384) throw new Error(`The other-entity setting ${je}'s value is over 16384 bytes`);
        const ne = this.api.memoryView(Uint8Array, this.api.scratch(), Re.length, "set_other_entity_setting's value");
        ne && (ne.set(Re), this.api.queries.setOtherEntitySetting(ae, Me, Re.length))
      }
      getPositionView(ee) {
        return this.live.position(+ee)
      }
      readDrawnPosition(ee, Qe) {
        return this.api.readDrawnPosition(Fj(ee), Qe)
      }
      getDrawnHeading(ee) {
        const Qe = this.drawnEntity(ee);
        if (!Qe) return null;
        if (1 === we.qb.headingIsDrawn(Qe, 0)) return we.qb.heading(Qe, 0);
        const je = this.api.apiView;
        return this.isLocal(ee) && 0 === (we.p.playerFlags(je, 0) & we.vd.FreeCam) ? we.p.heading(je, 0) : null
      }
      getDrawnEyeHeight(ee) {
        const Qe = this.drawnEntity(ee),
          je = Qe ? we.qb.eyeHeight(Qe, 0) : 0;
        return je > 0 ? je : null
      }
      isArmourPartWorn(ee, Qe) {
        const je = this.drawnEntity(ee);
        return null !== je && 0 !== (we.qb.armourWorn(je, 0) & 1 << oe.d.indexOf(Qe))
      }
      drawnEntity(ee) {
        const Qe = Fj(ee);
        return Qe === we.Nc || this.api.queries.directorEntity(Qe) < we.qb.BYTES ? null : this.api.scratchData(we.qb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ee) {
        const Qe = Fj(ee);
        return Qe !== we.Nc && 1 === this.api.queries.entityDrawn(Qe)
      }
      getPlayerIds() {
        return Aj.g.ids()
      }
      getPlayerCosmetics(ee) {
        var Qe;
        return null !== (Qe = (0, Aj.i)(ee)) && void 0 !== Qe ? Qe : null
      }
      getLocalPlayerMovement() {
        const ee = we.p.playerFlags(this.api.apiView, 0);
        return 0 === (ee & we.vd.Replay) && this.api.readDrawnPosition(this.api.localId, Nj) ? {
          onGround: 0 !== (ee & we.vd.OnGround),
          jumpHeld: 0 !== (ee & we.vd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, wQ.D)(this.deps.localPhysicsType())
      }
      wae(ee) {
        return this.isLocal(ee) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ee, Qe;
        return "Gun" === (null === (ee = this.aliveHeld()) || void 0 === ee || null === (Qe = ee.typeObj) || void 0 === Qe ? void 0 : Qe.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ee, Qe;
        const je = (0, NQ.c)(le.d.get("crosshairGameView"), le.d.get("crosshairShownOverride"));
        if (null !== je) return je;
        const Me = null === (ee = this.aliveHeld()) || void 0 === ee ? void 0 : ee.typeObj,
          ae = "Gun" === (null === Me || void 0 === Me ? void 0 : Me.type),
          Re = ae || !0 === (null === Me || void 0 === Me ? void 0 : Me.showsAimingUi),
          ne = 0 === (we.p.playerFlags(this.api.apiView, 0) & we.vd.ZoomFirstPerson),
          Ye = null !== (Qe = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Qe ? Qe : null;
        return (0, NQ.f)({
          gun: ae,
          aimable: Re
        }, ne, (0, PQ.d)(), Ye)
      }
      setCrosshairShown(ee) {
        le.d.set({
          crosshairShownOverride: ee
        })
      }
      getInventoryFreeSlotCount(ee) {
        return this.isLocal(ee) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ee) {
        return this.isLocal(ee) ? this.items.selectedSlot : null
      }
      getItemSlot(ee, Qe) {
        return this.isLocal(ee) ? this.items.slot(Qe) : null
      }
      swapInventorySlots(ee, Qe) {
        return this.items.swap(ee, Qe)
      }
      isPlayerCrouching(ee) {
        if (this.isLocal(ee)) return 0 !== (we.p.playerFlags(this.api.apiView, 0) & we.vd.Crouching);
        const Qe = Fj(ee);
        return Qe !== we.Nc && 1 === this.api.queries.entityCrouching(Qe)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (we.p.playerFlags(this.api.apiView, 0) & we.vd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Ole()
      }
      getActionRay() {
        const ee = this.api.apiView;
        for (let Qe = 0; Qe < 3; Qe++) mj.origin[Qe] = we.p.nMe(ee, 0, Qe), mj.direction[Qe] = we.p.actionDir(ee, 0, Qe);
        return mj
      }
      canModifyBlockAt(ee, Qe, je) {
        return 1 === this.api.queries.canModify(ee, Qe, je)
      }
      isSolidToPlayerBlockId(ee) {
        return this.tables.isSolidBlockId(ee) && !this.chunks.isWalkThrough(ee)
      }
      blockNameToBlockId(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ee, Qe)
      }
      blockIdToBlockName(ee) {
        return this.tables.nameOfId(ee)
      }
      UMe(ee, Qe, je, le, Me) {
        return 1 === this.api.queries.terrainBlocked(le, ee, Qe, je, Fj(null !== Me && void 0 !== Me ? Me : null))
      }
      getChunkVersion(ee, Qe, je) {
        return this.chunks.version(ee, Qe, je)
      }
      scanBlocks(ee, Qe, je, le, Me, ae, Re, ne) {
        return this.chunks.scan(ee, Qe, je, le, Me, ae, Re, ne)
      }
      readColumnTops(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        this.chunks.columnTops(ee, Qe, je, le, Me, ae, Re, ne, Ye)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ee, Qe, je) {
        return this.chunks.isLoaded(ee, Qe, je)
      }
      getBlockId(ee, Qe, je) {
        return this.chunks.ER(ee, Qe, je)
      }
      playSound(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ee)) return null;
        const Re = this.playSoundFrom(Qe, je, Me, ae);
        return 1 === le ? Re : Re.rate(le)
      }
      preloadSounds(ee) {
        var Qe, je;
        null === (Qe = (je = this.deps).preloadSounds) || void 0 === Qe || Qe.call(je, ee)
      }
      prepareSoundMuffle(ee) {
        (0, cQ.d)(ee)
      }
      playSoundFrom(ee, Qe, je, le) {
        var Me, ae;
        const Re = this.deps.playSound;
        if (!Re) return yQ.b;
        const ne = null === je || void 0 === je ? void 0 : je.UQ,
          Ye = null !== (Me = null === je || void 0 === je ? void 0 : je.maxHearDist) && void 0 !== Me ? Me : fQ.h,
          re = null !== (ae = null === je || void 0 === je ? void 0 : je.refDistance) && void 0 !== ae ? ae : fQ.l;
        let oe = null;
        if (Array.isArray(ne)) wj[0] = ne[0], wj[1] = ne[1], wj[2] = ne[2], oe = wj;
        else if (void 0 !== ne && null !== ne) {
          const ee = Fj(ne);
          if (!this.api.isLocal(ee)) {
            if (!this.api.readPosition(ee, wj)) return yQ.b;
            oe = wj
          }
        }
        return Re(ee, Qe, oe, oe && this.ear(), Ye, re, le)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, fj)) fj[1] += OQ;
        else {
          const ee = this.api.apiView;
          if (0 === we.p.viewProj(ee, 0, 3) && 0 === we.p.viewProj(ee, 0, 7) && 0 === we.p.viewProj(ee, 0, 11)) return null;
          for (let Qe = 0; Qe < 3; Qe++) fj[Qe] = we.p.eye(ee, 0, Qe)
        }
        return Number.isFinite(fj[0] + fj[1] + fj[2]) ? fj : null
      }
      setBlockId(ee, Qe, je, le) {
        if (!Number.isInteger(le) || le < 0 || le > 65535) throw new Error(`Invalid block id ${le}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ee, Qe, je)) return;
        const Me = Math.floor(ee),
          ae = Math.floor(Qe),
          Re = Math.floor(je),
          ne = this.predictedCells(Me, ae, Re, le);
        if (1 === this.api.queries.eP(Me, ae, Re, le)) {
          for (let ee = 0; ee < ne.length; ee += 5) this.chunks.setOverlay(ne[ee], ne[ee + 1], ne[ee + 2], ne[ee + 3], 1 === ne[ee + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ee, Qe) {
        return this.deps.particles.create(ee, Qe)
      }
      playParticleEffect(ee) {
        this.deps.particles.playEffect(ee)
      }
      burstParticlePreset(ee, Qe, je) {
        this.deps.particles.burstPreset(ee, Qe, je)
      }
      createGameMesh(ee, Qe, je) {
        const le = ++this.meshKeys,
          Me = this.deps.cmd();
        if (!Me) return le;
        const {
          look: ae,
          colour: Re
        } = function(ee) {
          switch (ee.kind) {
            case void 0:
            case "flatEmissive":
              return ee.onTop ? {
                look: we.Tb.FlatOnTop,
                colour: [...ee.rgb, ee.alpha]
              } : ee.opaque ? {
                look: we.Tb.FlatOpaque,
                colour: [...ee.rgb, 1]
              } : {
                look: we.Tb.Flat,
                colour: [...ee.rgb, ee.alpha]
              };
            case "chevronPath":
              return {
                look: we.Tb.Chevrons, colour: [...(0, pQ.d)(ee.colour), ee.alpha]
              };
            case "furnaceFire":
              return {
                look: we.Tb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Qe), ne = Math.floor(ee.positions.length / 3), Ye = function(ee, Qe) {
          const je = Math.floor(ee.positions.length / 3),
            le = ee.indices.length,
            Me = je * (Qe ? 5 : 3),
            ae = new Uint8Array(4 * (Me + le)),
            Re = new DataView(ae.buffer);
          for (let re = 0; re < 3 * je; re++) Re.setFloat32(4 * re, ee.positions[re], !0);
          if (Qe) {
            var ne;
            const Qe = null !== (ne = ee.uvs) && void 0 !== ne ? ne : [];
            for (let ee = 0; ee < 2 * je; ee++) {
              var Ye;
              Re.setFloat32(4 * (3 * je + ee), null !== (Ye = Qe[ee]) && void 0 !== Ye ? Ye : 0, !0)
            }
          }
          for (let re = 0; re < le; re++) Re.setUint32(4 * (Me + re), ee.indices[re], !0);
          return ae
        }(ee, (0, iQ.f)(Qe));
        return (0, we.Ce)(Me, 0, le, ae, Re, je, ne, ee.indices.length, Ye) && this.liveMeshes.add(le), le
      }
      setGameMesh(ee, Qe) {
        var je;
        const le = this.deps.cmd();
        if (!le) return;
        let Me = 0;
        Qe.anchor && (Me |= we.Ub.Anchor, pj[0] = Qe.anchor[0], pj[1] = Qe.anchor[1], pj[2] = Qe.anchor[2]), void 0 !== Qe.visible && (Me |= we.Ub.Visible), Qe.uvOffset && (Me |= we.Ub.UvOffset, cj[0] = Qe.uvOffset[0], cj[1] = Qe.uvOffset[1]);
        const ae = null !== (je = Qe.visibility) && void 0 !== je ? je : 1;
        void 0 !== Qe.visibility && (Me |= we.Ub.Visibility), Qe.scale && (Me |= we.Ub.Scale, vj[0] = Qe.scale[0], vj[1] = Qe.scale[1], vj[2] = Qe.scale[2]), 0 !== Me && (0, we.Ee)(le, 0, ee, Me, Qe.visible ? 1 : 0, pj, cj, ae, vj)
      }
      disposeGameMesh(ee) {
        const Qe = this.deps.cmd();
        Qe && !(0, we.De)(Qe, 0, ee) || this.liveMeshes.delete(ee)
      }
      hasPackModel(ee) {
        var Qe, je, le;
        return null !== (Qe = null === (je = (le = this.deps).hasPackModel) || void 0 === je ? void 0 : je.call(le, ee)) && void 0 !== Qe && Qe
      }
      disposeGameOutput() {
        const ee = ee => {
          try {
            ee()
          } catch (Qe) {
            console.error("Error freeing client game output", Qe)
          }
        };
        for (const Qe of [...this.liveMeshes]) ee((() => {
          this.disposeGameMesh(Qe)
        }));
        for (const Qe of [...this.livePools]) ee((() => {
          Qe.dispose()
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
      createInstancePool(ee, Qe) {
        const je = this.tables.idOf(ee.item);
        if (void 0 === je) return null;
        const le = new jj(++this.poolKeys, {
          item: je,
          scale: ee.scale,
          yaw: ee.yaw
        }, Qe, this.poolHost);
        return this.livePools.add(le), le
      }
      createMobModel(ee, Qe) {
        return this.mobModels.create(ee, Qe)
      }
      createCosmeticModel(ee, Qe) {
        return this.mobModels.createCosmetic(ee, Qe)
      }
      setRouteChevrons(ee) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ee || 0 === ee.cells.length) return;
        const Qe = `${ee.colour} ${ee.alpha}`;
        Qe !== this.routeLook && (this.routeLook = Qe, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ee) {
          const [Qe, je, le] = ee[0].pos, Me = [], ae = [], Re = [];
          return ee.forEach(((ee, ne) => {
            let {
              pos: Ye,
              way: [re, oe]
            } = ee;
            const Ke = Ye[0] - Qe + .5,
              ie = Ye[1] - je + .04,
              Ae = Ye[2] - le + .5,
              [we, fe] = [.35 * -oe, .35 * re],
              [Ne, Pe] = [ne * Sj, (ne + 1) * Sj],
              me = Me.length / 3;
            Me.push(Ke - .5 * re + we, ie, Ae - .5 * oe + fe), Me.push(Ke - .5 * re - we, ie, Ae - .5 * oe - fe), Me.push(Ke + .5 * re + we, ie, Ae + .5 * oe + fe), Me.push(Ke + .5 * re - we, ie, Ae + .5 * oe - fe), ae.push(0, Ne, 1, Ne, 0, Pe, 1, Pe), Re.push(me, me + 1, me + 2, me + 1, me + 3, me + 2)
          })), {
            positions: Me,
            uvs: ae,
            indices: Re
          }
        }(ee.cells), {
          kind: "chevronPath",
          colour: ee.colour,
          alpha: ee.alpha
        }, ee.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ee) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ee, 250) / 1e3 * 1.2 * Sj) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ee) {
        this.pendingStyle = ee, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ee = this.owedFrees;
        if (0 === ee.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Qe = this.deps.cmd();
        if (!Qe) return ee.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let je = 0;
        for (; je < ee.length && (0, we.Me)(Qe, 0, ee[je]);) je++;
        ee.splice(0, je);
        const le = this.pendingStyle;
        if (void 0 !== le) {
          (le ? (0, we.Pf)(Qe, 0, le.width, le.alpha, 1, le.endAtSolidFace ? 1 : 0) : (0, we.Pf)(Qe, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Me = this.pendingFar;
        void 0 !== Me && (0, we.Kf)(Qe, 0, null !== Me && void 0 !== Me ? Me : 0, null === Me ? 1 : 0) && (this.pendingFar = void 0);
        const ae = this.pendingTurn;
        void 0 !== ae && (0, we.ie)(Qe, 0, ae.direction, ae.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ee, Qe) {
        const je = this.deps.cmd(),
          le = Fj(ee);
        je && le !== we.Nc && (0, we.Wf)(je, 0, le, Qe)
      }
      setFacingTolerance(ee, Qe) {
        const je = this.deps.cmd(),
          le = Fj(ee);
        je && le !== we.Nc && gj(je, le, Qe)
      }
      forEachEntity(ee) {
        const {
          api: Qe
        } = this;
        for (let je = 0; je < Qe.idStr.length; je++) {
          const le = Qe.idStr[je];
          null === le || ve(Qe.kinds[je]) || ee(le)
        }
      }
      getEntityInfo(ee) {
        return this.deps.entityInfo.get(ee)
      }
      isEntityInteractable(ee) {
        const Qe = Fj(ee);
        return Qe !== we.Nc && 1 === this.api.queries.entityInteractable(Qe)
      }
      isLocalPlayer(ee) {
        return this.isLocal(ee)
      }
      getLineOwner(ee) {
        var Qe;
        const je = null === (Qe = this.deps.entityInfo.get(ee)) || void 0 === Qe ? void 0 : Qe.meshOpts;
        if (!je) return null;
        try {
          const {
            lineToEId: ee
          } = JSON.parse(je);
          return null !== ee && void 0 !== ee ? ee : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ee = this.api.apiView;
        return Pj[0] = we.p.eye(ee, 0, 0), Pj[1] = we.p.eye(ee, 0, 1), Pj[2] = we.p.eye(ee, 0, 2), Pj
      }
      getCameraFar() {
        return we.p.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ee) {
        null !== ee && (this.farSet = !0), this.pendingFar = ee, this.flushOwed()
      }
      turnCamera(ee, Qe) {
        this.writeTurn({
          direction: [ee[0], ee[1], ee[2]],
          ms: Qe
        })
      }
      writeTurn(ee) {
        const Qe = this.deps.cmd();
        this.pendingTurn = Qe && !(0, we.ie)(Qe, 0, ee.direction, ee.ms) ? ee : void 0
      }
      clearPickupDelay(ee) {
        const Qe = this.deps.cmd(),
          je = Fj(ee);
        Qe && je !== we.Nc && (0, we.le)(Qe, 0, je)
      }
      sendChat(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = this.deps.sendCmd();
        return null !== je && Kj(je, 0, ij.e.Chat, (0, He.d)((0, ij.r)({
          Dr: ee,
          eo: Qe
        })))
      }
      sendMessageToServer(ee, Qe) {
        this.gameMessages.push(ee, Qe)
      }
      predictedCells(ee, Qe, je, le) {
        const Me = this.chunks,
          ae = [],
          Re = (ee, Qe, je, le, Me) => {
            ae.push(ee, Qe, je, le, this.tables.blockRootId(Me) === this.tables.blockRootId(le) ? 0 : 1)
          },
          ne = Me.ER(ee, Qe, je),
          Ye = Gj(ne);
        if (Ye) {
          const [le, ae, re] = [ee - Ye.x, Qe - Ye.y, je - Ye.z], oe = hj[Me.ER(le, ae, re)], Ke = null === oe || void 0 === oe ? void 0 : oe.positions.some((ee => ee.id === ne && ee.x === Ye.x && ee.y === Ye.y && ee.z === Ye.z));
          for (const ee of (Ke && oe ? oe : Ye.main).positions) Me.ER(le + ee.x, ae + ee.y, re + ee.z) === ee.id && Re(le + ee.x, ae + ee.y, re + ee.z, 0, ee.id)
        }
        const re = Gj(le);
        if (re)
          for (const Ke of re.main.positions) {
            const [le, ae, ne] = [ee + Ke.x - re.x, Qe + Ke.y - re.y, je + Ke.z - re.z];
            Re(le, ae, ne, Ke.id, Me.ER(le, ae, ne))
          } else Re(ee, Qe, je, le, ne);
        const oe = this.tables;
        if ((0 !== oe.attachedTopOf(ne) || 0 !== oe.attachedTopOf(le)) && Me.isLoaded(ee, Qe + 1, je)) {
          let Ye = Me.ER(ee, Qe + 1, je);
          for (let le = 0; le < ae.length; le += 5) ae[le] === ee && ae[le + 1] === Qe + 1 && ae[le + 2] === je && (Ye = ae[le + 3]);
          const re = this.attachedTopWrite(ne, le, Ye);
          void 0 !== re && Re(ee, Qe + 1, je, re, Ye)
        }
        return ae
      }
      attachedTopWrite(ee, Qe, je) {
        const le = this.tables,
          Me = le.attachedTopOf(ee),
          ae = le.attachedTopOf(Qe),
          Re = 0 !== Me && 0 !== je && le.blockRootId(je) === le.blockRootId(Me);
        return 0 !== Me && 0 !== ae && le.blockRootId(ee) === le.blockRootId(Qe) ? Re && je !== ae ? ae : void 0 : 0 === ae || !Re && 0 !== je ? Re ? 0 : void 0 : ae
      }
    }
    const Bj = we.cc + we.ec * we.ic.BYTES,
      zj = 2147483647,
      Lj = new TextDecoder,
      Tj = new TextEncoder,
      Uj = Object.freeze({
        ko: 0,
        ZR: null,
        amountAddedToSlot: 0
      }),
      qj = new Proxy({}, {
        get: () => () => we.Xc
      });

    function Jj(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 65535
    }

    function Wj(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }
    class Cj {
      constructor(ee) {
        this.deps = ee, this.Ja = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(we.ec), this.ids = new Uint16Array(we.ec), this.amounts = new Uint16Array(we.ec), this.attrRead = new Float64Array(we.ec).fill(-1), this.stale = new Uint16Array(we.ec), this.staleVersion = new Uint32Array(we.ec), this.instances = new Uint32Array(we.ec), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var Qe;
        return Number.isInteger(ee) && ee >= 0 && ee < this.len && 0 !== this.ids[ee] && null !== (Qe = this.facades[ee]) && void 0 !== Qe ? Qe : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ee = [];
        for (let Qe = 0; Qe < Math.min(we.dd, this.len); Qe++) ee.push(this.slot(Qe));
        return ee
      }
      freeSlots() {
        let ee = 0;
        for (let Qe = 0; Qe < Math.min(we.dd - we.g, this.len); Qe++) 0 === this.ids[Qe] && ee++;
        return ee
      }
      amountOf(ee) {
        let Qe = 0;
        for (let le = 0; le < Math.min(we.dd, this.len); le++) {
          const Me = this.slot(le);
          var je;
          if ((null === Me || void 0 === Me ? void 0 : Me.name) === ee) Qe += null !== (je = Me.amount) && void 0 !== je ? je : 1
        }
        return Qe
      }
      instance(ee) {
        var Qe;
        return null !== (Qe = this.instances[ee]) && void 0 !== Qe ? Qe : 0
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
          for (const je of [...this.listeners]) try {
            je()
          } catch (Qe) {
            ee(Qe)
          }
        }
      }
      chestOpened(ee, Qe, je) {
        this.Ja[0] = ee, this.Ja[1] = Qe, this.Ja[2] = je, this.version++
      }
      refresh() {
        const ee = this.deps.api.apiView,
          Qe = we.p.inventoryViewPtr(ee, 0),
          je = we.p.inventoryVersion(ee, 0),
          le = we.p.selectedSlot(ee, 0);
        le !== this.selected && (this.selected = le, this.version++);
        const Me = we.p.slotIcon(ee, 0);
        if (Me !== this.slotIconId && (this.slotIconId = Me, this.iconChanged = !0), Qe === this.viewPtr && je === this.viewVersion) return;
        this.viewPtr = Qe, this.viewVersion = je;
        const ae = this.deps.api.memoryData(Qe, Bj, 4, "the inventory view"),
          Re = ae ? Math.min(ae.getUint32(0, !0), we.ec) : 0;
        Re !== this.len && (this.len = Re, this.version++);
        let ne = 0;
        for (let Ye = 0; Ye < we.ec; Ye++) {
          const ee = we.cc + Ye * we.ic.BYTES,
            Qe = null !== ae && Ye < Re ? we.ic.item(ae, ee) : 0;
          if (0 === Qe || null === ae) {
            0 !== this.ids[Ye] && (this.ids[Ye] = 0, this.attrRead[Ye] = -1, this.instances[Ye]++, this.version++);
            continue
          }
          const je = we.ic.amount(ae, ee),
            le = we.ic.attrVersion(ae, ee);
          Qe === this.ids[Ye] && je === this.amounts[Ye] || this.fill(Ye, Qe, je), le !== this.attrRead[Ye] && (this.stale[ne] = Ye, this.staleVersion[ne] = le, ne++)
        }
        ne > 0 && this.fetchAttributes(ne)
      }
      fill(ee, Qe, je) {
        const {
          tables: le
        } = this.deps, Me = Qe !== this.ids[ee];
        let ae = this.facades[ee];
        ae || (ae = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ee] = ae), Me && (ae.name = le.nameOfId(Qe), ae.typeObj = le.itemType(Qe), ae.attributes = {
          customAttributes: {}
        }, this.attrRead[ee] = -1, this.instances[ee]++), ae.amount = 0 === je ? null : je, this.ids[ee] = Qe, this.amounts[ee] = je, this.version++
      }
      fetchAttributes(ee) {
        const {
          api: Qe,
          onError: je
        } = this.deps, le = Qe.memoryView(Uint16Array, Qe.scratch(), ee, "item_attributes_batch's slots");
        if (!le) return void this.markRead(ee);
        le.set(this.stale.subarray(0, ee));
        const Me = Qe.queries.itemAttributesBatch(ee),
          ae = 4294967295 === Me ? null : Qe.memoryData(Qe.scratch(), Me, 4, "item_attributes_batch's answer");
        if (!ae) return void this.markRead(ee);
        const Re = new Uint8Array(ae.buffer, ae.byteOffset, Me);
        for (let Ye = 0; Ye + 8 <= Me;) {
          const ee = ae.getUint16(Ye, !0),
            Qe = ae.getUint32(Ye + 4, !0),
            le = Re.subarray(Ye + 8, Ye + 8 + Qe);
          Ye += 8 + (0, ie.ue)(Qe);
          const Me = this.facades[ee];
          if (Me && 0 !== this.ids[ee] && 0 !== Qe) {
            try {
              Me.attributes = JSON.parse(Lj.decode(le))
            } catch (ne) {
              je(ne)
            }
            this.version++
          }
        }
        this.markRead(ee)
      }
      markRead(ee) {
        for (let Qe = 0; Qe < ee; Qe++) this.attrRead[this.stale[Qe]] = this.staleVersion[Qe]
      }
      swap(ee, Qe) {
        return Jj(ee) && Jj(Qe) && this.settle(this.queries().invSwap(ee, Qe))
      }
      move(ee, Qe, je) {
        return Jj(ee) && Jj(Qe) && Wj(je) && this.settle(this.queries().invMove(ee, Qe, je))
      }
      quickMove(ee, Qe, je, le) {
        var Me, ae;
        if (!Jj(ee) || !Jj(Qe) || !Jj(je) || null !== le && !Wj(le)) return null;
        const Re = this.queries().invQuickMove(ee, Qe, je, null === le ? -1 : Math.min(le, zj)),
          ne = Re === we.Xc ? we.Jb : null !== (Me = null === (ae = this.extras()) || void 0 === ae ? void 0 : ae[1]) && void 0 !== Me ? Me : we.Jb;
        return this.settle(Re), ne === we.Jb ? null : ne
      }
      remove(ee, Qe, je) {
        return Jj(ee) && Wj(Qe) && this.settle(this.queries().invRemove(ee, Qe, je ? 1 : 0))
      }
      selectSlot(ee) {
        return Jj(ee) && this.settle(this.queries().selectSlot(ee))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ee, Qe, je) {
        if (!Jj(ee) || !Number.isInteger(Qe)) return !1;
        const [le, Me, ae] = je;
        return this.settle(this.queries().invEnchant(ee, Qe, Math.floor(le), Math.floor(Me), Math.floor(ae)))
      }
      craft(ee, Qe, je) {
        let le;
        try {
          le = this.deps.tables.getItemId(ee)
        } catch {
          return Uj
        }
        if (!Jj(Qe) || null !== je && (Number.isNaN(je) || je < 0)) return Uj;
        const Me = null === je || je > zj ? -1 : Math.floor(je),
          ae = this.queries().craft(le, Qe, Me);
        let Re = Uj;
        const ne = ae === we.Xc ? null : this.extras();
        if (ne) {
          const [ee, Qe, je] = ne;
          Re = {
            ko: ee,
            ZR: Qe === we.Jb ? null : Qe,
            amountAddedToSlot: je
          }
        }
        return this.settle(ae), Re
      }
      salvage(ee, Qe, je) {
        let le;
        try {
          le = this.deps.tables.getItemId(Qe)
        } catch {
          return !1
        }
        return Jj(ee) && Number.isInteger(je) && this.settle(this.queries().salvage(ee, le, Math.max(Math.min(je, zj), -zj)))
      }
      craftingView(ee, Qe, je) {
        var le;
        if (this.stopped) return null;
        const {
          api: Me,
          onError: ae
        } = this.deps, Re = ee ? Tj.encode(ee) : null;
        if (null !== Re) {
          if (Re.length > 1024) return ae(new Error(`The crafting station ${ee}'s name is over 1024 bytes`)), null;
          const Qe = Me.memoryView(Uint8Array, Me.scratch(), Re.length, "crafting_view's station");
          if (!Qe) return null;
          Qe.set(Re)
        }
        const ne = Jj(Qe) && Jj(je),
          Ye = Me.queries.craftingView(null !== (le = null === Re || void 0 === Re ? void 0 : Re.length) && void 0 !== le ? le : 0, ne ? Qe : 0, ne ? je : 0);
        return Ye < we.kb.BYTES ? (Me.reportCorruption(`crafting_view's answer of ${Ye} bytes`), null) : Me.memoryData(Me.scratch(), Ye, 1, "crafting_view's answer")
      }
      queries() {
        var ee, Qe;
        return !1 === (null === (ee = (Qe = this.deps).beforeOp) || void 0 === ee ? void 0 : ee.call(Qe)) ? (this.stopped = !0, qj) : this.deps.api.queries
      }
      extras() {
        const {
          api: ee
        } = this.deps;
        return ee.memoryView(Uint32Array, ee.scratch(), 3, "a sync query's extra words")
      }
      settle(ee) {
        if (ee === we.Tc)(0, oj.c)();
        else if (ee !== we.Xc) {
          const Qe = this.deps.cmd();
          Qe && function(ee, Qe, je) {
            return (0, oj.c)(), (0, we.gg)(ee, Qe, je)
          }(Qe, 0, ee) || this.deps.onError(new Error(`Sync op ${ee}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ee !== we.Xc
      }
    }
    const yj = 1 / .6,
      Ij = [0, 1, 0],
      Hj = [0, 0, 0],
      sj = new Uint8Array(0),
      bj = 1.2 * vQ.h.SP,
      dj = new TextEncoder,
      kj = [0, 0, 0],
      Oj = [0, 0, 0],
      Xj = new Map;

    function xj(ee) {
      let Qe = Xj.get(ee);
      return Qe || (Xj.size >= 64 && Xj.clear(), Qe = dj.encode(`{"emitRate":${ee}}`), Xj.set(ee, Qe)), Qe
    }

    function Ej(ee) {
      return Number.isFinite(ee) && ee > 0 ? ee : 0
    }

    function Vj(ee, Qe) {
      for (let je = 0; je < 3; je++) {
        const le = Math.abs(Qe[je]);
        kj[je] = ee[je] - le, Oj[je] = 2 * le
      }
      return Number.isFinite(kj[0] + kj[1] + kj[2] + Oj[0] + Oj[1] + Oj[2])
    }

    function uj(ee, Qe) {
      return "pos1" === ee || "pos2" === ee ? void 0 : Qe
    }

    function Zj(ee, Qe, je) {
      return ee.length > we.td.MaxOpts ? (je(new Error(`${Qe}'s particle opts are over ${we.td.MaxOpts} bytes of JSON`)), null) : ee
    }
    const Dj = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class el {
      constructor(ee) {
        this.deps = ee, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ee, Qe) {
        var je;
        const le = this.sink(),
          Me = null !== (je = Qe.half) && void 0 !== je ? je : Hj;
        if (!le || this.live >= we.td.MaxLiveKeys || this.nextKey > we.td.MaxKey || !Vj(Qe.pos, Me)) return Dj;
        const ae = this.nextKey,
          Re = Zj(function(ee) {
            var Qe, je, le;
            const Me = JSON.stringify({
              texture: "string" === typeof ee.texture ? ee.texture : "smokePuff",
              capacity: ee.capacity,
              minLifeTime: ee.minLifeTime,
              maxLifeTime: ee.maxLifeTime,
              minSize: ee.minSize,
              maxSize: ee.maxSize,
              minEmitPower: ee.minEmitPower,
              maxEmitPower: ee.maxEmitPower,
              emitRate: Ej(ee.emitRate),
              gravity: null !== (Qe = ee.gravity) && void 0 !== Qe ? Qe : Hj,
              dir1: null !== (je = ee.dir1) && void 0 !== je ? je : Ij,
              dir2: null !== (le = ee.dir2) && void 0 !== le ? le : Ij,
              colorGradients: ee.colorGradients,
              blendMode: ee.blendMode
            });
            return dj.encode(Me)
          }(ee), "createParticles", this.deps.onError),
          ne = ee.isLocal ? we.td.Local : 0;
        return Re && (0, we.ff)(le, 0, ae, 0, we.td.PresetNone, ne, kj, Oj, Re) ? (this.nextKey++, this.live++, this.started = !0, new Ql(this, this.session, ae, ee, Me)) : Dj
      }
      playEffect(ee) {
        const Qe = this.sink(),
          {
            pos1: je,
            pos2: le
          } = ee;
        if (!Qe || !je || !le) return;
        for (let ae = 0; ae < 3; ae++) kj[ae] = Math.min(je[ae], le[ae]), Oj[ae] = Math.abs(le[ae] - je[ae]);
        if (!Number.isFinite(kj[0] + kj[1] + kj[2] + Oj[0] + Oj[1] + Oj[2])) return;
        const Me = Zj(dj.encode(JSON.stringify(ee, uj)), "playParticleEffect", this.deps.onError);
        Me && (0, we.cf)(Qe, 0, 0, we.td.PresetNone, we.td.HasBox, 0, kj, Oj, Me)
      }
      burstPreset(ee, Qe, je) {
        const le = this.sink(),
          Me = Math.min(Math.floor(je), we.td.MaxBurst);
        if (!le || !Object.hasOwn(we.Xb, ee) || !(Me > 0)) return;
        const ae = bj;
        for (let Re = 0; Re < 3; Re++) kj[Re] = Qe[Re] - ae / 2, Oj[Re] = ae;
        Number.isFinite(kj[0] + kj[1] + kj[2]) && (0, we.cf)(le, 0, 0, we.Xb[ee], we.td.HasBox, Me, kj, Oj, sj)
      }
      sessionEnded() {
        this.session++;
        const ee = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ee || (0, we.jf)(ee, 0)
      }
      isSession(ee) {
        return ee === this.session
      }
      sinkFor(ee) {
        return this.isSession(ee) ? this.deps.cmd() : null
      }
      stop(ee, Qe) {
        const je = this.sinkFor(ee);
        je && (0, we.lf)(je, 0, Qe) && this.live--
      }
    }
    class Ql {
      constructor(ee, Qe, je, le, Me) {
        this.owner = ee, this.session = Qe, this.key = je, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Me[0]), Math.abs(Me[1]), Math.abs(Me[2])], this.rate = Ej(le.emitRate), this.emitted = this.rate > 0;
        const ae = le.maxLifeTime * yj * 1e3 + 250;
        this.stopDelayMs = ae >= 0 ? Math.min(ae, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ee, Qe) {
        const je = this.sink();
        if (je) {
          if (Qe)
            for (let ee = 0; ee < 3; ee++) this.half[ee] = Math.abs(Qe[ee]);
          Vj(ee, this.half) && (0, we.of)(je, 0, this.key, we.td.HasBox, kj, Oj, sj)
        }
      }
      setEmitRate(ee) {
        const Qe = this.sink(),
          je = Ej(ee);
        Qe && je !== this.rate && (0, we.of)(Qe, 0, this.key, 0, Hj, Hj, xj(je)) && (this.rate = je, this.emitted ||= je > 0)
      }
      emit(ee) {
        const Qe = this.sink(),
          je = Math.min(Math.floor(ee), we.td.MaxBurst);
        Qe && je > 0 && (0, we.cf)(Qe, 0, this.key, we.td.PresetNone, 0, je, Hj, Hj, sj) && (this.emitted = !0)
      }
      emitPoints(ee, Qe, je) {
        const le = this.sink(),
          Me = Math.min(Math.floor(je), we.td.MaxPoints, Math.floor(Qe.length / 4));
        if (!le || !(Me > 0) || !Number.isFinite(ee[0] + ee[1] + ee[2])) return;
        const ae = new Uint8Array(Qe.buffer, Qe.byteOffset, Me * we.td.PointBytes);
        (0, we.df)(le, 0, this.key, Me, ee, ae) && (this.emitted = !0)
      }
      setDirections(ee, Qe) {
        const je = this.sink();
        if (!je || !Number.isFinite(ee[0] + ee[1] + ee[2] + Qe[0] + Qe[1] + Qe[2])) return;
        const le = dj.encode(JSON.stringify({
          dir1: [ee[0], ee[1], ee[2]],
          dir2: [Qe[0], Qe[1], Qe[2]]
        }));
        (0, we.of)(je, 0, this.key, 0, Hj, Hj, le)
      }
      stop() {
        const ee = this.sink();
        this.stopped = !0, ee && (this.emitted ? (this.rate > 0 && (0, we.of)(ee, 0, this.key, 0, Hj, Hj, xj(0)), setTimeout((() => {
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
    const jl = lj.t,
      ll = new TextDecoder;

    function Ml(ee, Qe) {
      const {
        serverIds: je,
        kinds: le
      } = ee;
      let Me = 0;
      for (let ae = 0; ae < je.length; ae++) {
        const ee = je[ae];
        if (ee !== we.Nc && !ve(le[ae])) {
          if (Me === Qe.length) {
            const ee = new Int32Array(Math.max(64, 2 * Me));
            ee.set(Qe), Qe = ee
          }
          Qe[Me++] = ee
        }
      }
      return {
        ids: Qe,
        count: Me
      }
    }

    function al(ee, Qe) {
      return ee.length >= Qe ? ee : new Int32Array(Math.max(Qe, 2 * ee.length))
    }

    function Rl(ee, Qe, je, le) {
      for (let Me = 0; Me < je; Me += 4096) {
        const ae = Math.min(4096, je - Me),
          Re = ee.memoryView(Int32Array, ee.scratch(), ae, "entity_info_batch's ids");
        if (!Re) return !1;
        Re.set(Qe.subarray(Me, Me + ae));
        const ne = ee.queries.entityInfoBatch(ae),
          Ye = 4294967295 === ne ? null : ee.memoryData(ee.scratch(), ne, 4, "entity_info_batch's records");
        if (!Ye) return !1;
        for (let ee = 0; ee + we.Nb.BYTES <= ne;) {
          const Qe = we.Nb.len(Ye, ee);
          le(we.Nb.serverId(Ye, ee), nl(Ye, ee, Qe)), ee += we.Nb.BYTES + (0, ie.ue)(Qe)
        }
      }
      return !0
    }

    function nl(ee, Qe, je) {
      var le, Me, ae;
      const Re = we.Nb.kind(ee, Qe),
        ne = 0 === Re ? null : Se(Re);
      if (null === ne) return null;
      const Ye = we.Nb.variation(ee, Qe),
        re = we.Nb.pose(ee, Qe),
        oe = we.Nb.meta(ee, Qe),
        Ke = we.Nb.mesh(ee, Qe),
        ie = 0 !== (we.Nb.flags(ee, Qe) & we.Lb.HasOpts),
        Ae = jl[ne];
      return Object.freeze({
        type: ne,
        variation: Ye === we.Rc ? void 0 : null !== (le = null !== (Me = null === Ae || void 0 === Ae ? void 0 : Ae[Ye]) && void 0 !== Me ? Me : null === Ae || void 0 === Ae ? void 0 : Ae[0]) && void 0 !== le ? le : "default",
        pose: re === we.bc ? void 0 : null !== (ae = we.Eb[re]) && void 0 !== ae ? ae : we.Eb[0],
        metaInfo: oe === we.bc ? void 0 : we.Ec[oe],
        meshKind: Ke === we.bc ? void 0 : we.Bc[Ke],
        meshOpts: ie ? ll.decode(new Uint8Array(ee.buffer, ee.byteOffset + Qe + we.Nb.BYTES, je)) : void 0
      })
    }
    const Yl = 1,
      rl = 2;
    class ol {
      constructor(ee) {
        this.deps = ee, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ee, Qe) {
        this.wanted = Qe ? this.wanted | ee : this.wanted & ~ee;
        const je = 0 !== this.wanted;
        if (je === this.held) return;
        const le = this.deps.cmd();
        null !== le ? (0, we.ig)(le, 0, je ? 1 : 0) ? (this.held = je, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Kl {
      constructor(ee) {
        this.deps = ee, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ee) {
        var Qe;
        return this.complete || this.fill(), null !== (Qe = this.entries.get("string" === typeof ee ? ee : String(ee))) && void 0 !== Qe ? Qe : null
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
            api: Qe
          } = this.deps;
          let je = 0;
          const le = this.ids = al(this.ids, ee);
          for (let Me = 0; Me < ee; Me++) {
            const ee = this.pending[Me],
              ae = Qe.indexById.get(ee);
            void 0 === ae || ve(Qe.kinds[ae]) ? this.entries.delete(String(ee)) : le[je++] = ee
          }
          je > 0 && !this.batch(le, je) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Yl, !1)
      }
      fill() {
        const {
          api: ee
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ee
          } = this.deps, Qe = ee.on;
          ee.want(Yl, !0), !Qe && ee.on && (this.refill = this.midFrame)
        }
        const {
          ids: Qe,
          count: je
        } = Ml(ee, this.ids);
        this.ids = Qe, je > 0 && !this.batch(Qe, je) && (this.refill = !0)
      }
      batch(ee, Qe) {
        return Rl(this.deps.api, ee, Qe, ((ee, Qe) => {
          null === Qe ? this.entries.delete(String(ee)) : this.entries.set(String(ee), Qe)
        }))
      }
    }
    var il = je(6839);

    function Al(ee) {
      if ("message" !== ee.type || ee.Dr !== il.cc.NewClientOptions || ee.payloadKind !== ie.mc.Msgpack) return null;
      const Qe = (0, He.c)(ee.payload);
      if (null === Qe || "object" !== typeof Qe || Array.isArray(Qe)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Qe
    }
    var wl = je(767),
      fl = je(40486);

    function Nl(ee, Qe, je, le, Me, ae, ne) {
      var Ye, re, oe;
      switch (ee) {
        case we.Vd.ToggleMenu: {
          const ee = we.H[Qe];
          Re.i.iK("toggleMenu", void 0 === ee ? "inventory" : `inventory|${ee}`);
          break
        }
        case we.Vd.EditBoard:
          Re.i.iK("EditBoard", {
            pos: 0 === Qe ? null : je
          });
          break;
        case we.Vd.EditCodeBlock:
        case we.Vd.ViewCodeBlock:
          Re.i.iK("EditCodeBlock", {
            pos: je,
            canChangePos: ee === we.Vd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case we.Vd.EditCustomLobbyBlock:
          Re.i.iK("EditCustomLobbyBlock", {
            pos: je
          });
          break;
        case we.Vd.OpenIronChest:
          Re.i.iK("OpenIronChest", {
            pos: je
          });
          break;
        case we.Vd.EditNameTag:
          Re.i.iK("EditNameTag", null !== (Ye = null === (re = Me.held()) || void 0 === re || null === (oe = re.attributes.customAttributes) || void 0 === oe ? void 0 : oe.text) && void 0 !== Ye ? Ye : "");
          break;
        case we.Vd.EditBook: {
          var Ke, ie, fe;
          const ee = null === (Ke = Me.held()) || void 0 === Ke ? void 0 : Ke.attributes;
          Re.i.iK("EditBook", {
            pages: (0, wl.V)(null === ee || void 0 === ee || null === (ie = ee.customAttributes) || void 0 === ie ? void 0 : ie.pages),
            title: null !== (fe = null === ee || void 0 === ee ? void 0 : ee.customDisplayName) && void 0 !== fe ? fe : "Title",
            isPublished: !(null === ee || void 0 === ee || !ee.customDescription)
          });
          break
        }
        case we.Vd.CantChangeBlock:
          ! function(ee, Qe) {
            const je = Qe.getClientOption("cantChangeError"),
              le = Qe.getClientOption(ee ? "cantBuildError" : "cantBreakError"),
              Me = ee ? je : le;
            (Qe.getClientOption("canChange") || Me || "You cannot modify this block" !== je) && Re.i.iK("showBottomMessage", {
              message: le || je,
              type: "Error"
            })
          }(1 === Qe, ae);
          break;
        case we.Vd.MiddleBarStart:
          Re.i.iK("middleScreenBarInitiate", {
            duration: le,
            QQ: 1 === je[0],
            horizBarRemOffset: Qe
          });
          break;
        case we.Vd.MiddleBarStop:
          Re.i.iK("middleScreenBarRemove");
          break;
        case we.Vd.Hitmarker:
          Re.i.iK("localGunHitmarker", {
            dQ: 1 === Qe
          });
          break;
        case we.Vd.ShotsLeft:
          Re.i.iK("localPlayerNewShotsLeft", le);
          break;
        case we.Vd.AimingOverlay:
          Re.i.iK("aimingOverlay", 3 === (3 & Qe) ? "sniper" : "none");
          break;
        case we.Vd.BottomMessage:
          Re.i.iK("showBottomMessage", JSON.parse(ne()));
          break;
        case we.Vd.Crosshair:
          Me.inaccuracy = (0, se.g)(le), (0, fl.d)().crosshairAccuracy(Me.inaccuracy);
          break;
        case we.Vd.ChargeStage:
          break;
        case we.Vd.EmoteWheelClose:
          Re.i.iK("requestEmoteWheelClose");
          break;
        case we.Vd.BlockMined:
          Re.i.iK("localBlockMined");
          break;
        default:
          throw new Ae.c(`UiEvent of no kind: what ${ee}`)
      }
    }
    var Pl = je(41861),
      ml = je(37105),
      pl = je(2419),
      cl = je(40581),
      vl = je(37130),
      Sl = je(6823);
    const hl = 10,
      Gl = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Fl = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      gl = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function tl(ee, Qe) {
      let je, le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ae = () => (je = (0, pl.t)(je, Qe()), je);
      return {
        current: ae,
        watch(Qe) {
          const je = () => {
              Qe(ae())
            },
            Re = [ee.watch(je)];
          return null !== le && Re.push((0, pl.w)((ee => {
            ee.some(le) && je()
          }))), null !== Me && Re.push(Me(je)), () => {
            for (const ee of Re) ee()
          }
        }
      }
    }

    function Bl(ee) {
      return ee && {
        name: ee.name,
        amount: ee.amount,
        attributes: ee.attributes
      }
    }
    const zl = new WeakMap;

    function Ll(ee) {
      let Qe = zl.get(ee);
      return void 0 === Qe && (Qe = (0, vl.creativeItemIds)().map((Qe => ({
        name: ee.nameOfId(Qe),
        amount: ee.isStackableId(Qe) ? 1 : null,
        attributes: (0, Pl.e)("Gun" === (0, vl.itemTypeOf)(Qe) ? {
          type: "Gun",
          clipSize: (0, vl.clipSizeOf)(Qe)
        } : void 0)
      }))), zl.set(ee, Qe)), Qe
    }

    function Tl(ee, Qe, je, le) {
      const Me = Qe => (ee.flush(le), Qe),
        ae = je => {
          var le, Me, ae, Re, ne, Ye, re;
          const oe = ee.slot(je);
          if (!oe) return null;
          const {
            rootName: Ke,
            metaStr: ie
          } = Qe.getMetaInfo(oe.name);
          return {
            name: oe.name,
            amount: oe.amount,
            attributes: oe.attributes,
            instance: ee.instance(je),
            displayName: null !== (le = oe.attributes.customDisplayName) && void 0 !== le ? le : Qe.getDisplayName(Ke),
            requiresAmmo: "RequiresAmmo" === ie,
            clipSize: null !== (Me = null !== (ae = null === (Re = oe.attributes.customAttributes) || void 0 === Re || null === (ne = Re.gunStats) || void 0 === ne ? void 0 : ne.clipSize) && void 0 !== ae ? ae : null === (Ye = Qe.getGunStats(Ke)) || void 0 === Ye ? void 0 : Ye.clipSize) && void 0 !== Me ? Me : null === (re = oe.typeObj) || void 0 === re ? void 0 : re.clipSize
          }
        },
        ne = function(ee, Qe) {
          let je = null,
            le = {
              focus: null,
              recipes: [],
              detail: null
            },
            Me = -1;
          const ae = new Set;
          return {
            read() {
              var ae, Re;
              if (null === je) return null !== le.focus && (le = {
                ...le,
                focus: null
              }), le;
              if (le.focus === je && Me === ee.changes) return le;
              if (Me = ee.changes, 0 === ee.length) return le = {
                focus: je,
                recipes: [],
                detail: null
              }, le;
              let ne = 0;
              if (null !== je.recipe) try {
                ne = Qe.getItemId(je.recipe.name)
              } catch {}
              const Ye = ee.craftingView(je.station, ne, null !== (ae = null === (Re = je.recipe) || void 0 === Re ? void 0 : Re.bo) && void 0 !== ae ? ae : 0);
              return le = null === Ye ? {
                focus: je,
                recipes: [],
                detail: null
              } : function(ee, Qe, je) {
                let le = we.kb.BYTES;
                const Me = [];
                for (let oe = we.kb.recipes(ee, 0); oe > 0; oe--) {
                  const je = we.fb.flags(ee, le),
                    ae = {
                      name: Qe.nameOfId(we.fb.item(ee, le)),
                      bo: we.fb.recipe(ee, le),
                      requires: [],
                      produces: we.fb.produces(ee, le),
                      haveIngredients: 0 !== (je & we.cb.HaveIngredients),
                      listed: 0 !== (je & we.cb.Listed)
                    };
                  let Re = we.fb.requires(ee, le);
                  for (le += we.fb.BYTES; Re > 0; Re--) {
                    const je = we.gb.items(ee, le);
                    ae.requires.push({
                      items: Jl(ee, le + we.gb.BYTES, je, Qe),
                      amt: we.gb.amount(ee, le)
                    }), le += we.gb.BYTES + 2 * je
                  }
                  Me.push(ae)
                }
                const ae = we.kb.flags(ee, 0);
                if (null === je.recipe || 0 === (ae & we.jb.Detail)) return {
                  focus: je,
                  recipes: Me,
                  detail: null
                };
                const Re = {},
                  ne = {};
                for (let oe = we.kb.ingredients(ee, 0); oe > 0; oe--) {
                  const je = we._.item(ee, le),
                    Me = we._.from(ee, le),
                    ae = we._.amount(ee, le);
                  le += we._.BYTES;
                  const Ye = Me === we.E ? null : Jl(ee, le, Me, Qe);
                  if (null !== Ye && (le += 2 * Me), 0 === je) continue;
                  const re = Qe.nameOfId(je);
                  Re[re] = ae, null !== Ye && (ne[re] = Ye)
                }
                const {
                  name: Ye,
                  bo: re
                } = je.recipe;
                return {
                  focus: je,
                  recipes: Me,
                  detail: {
                    name: Ye,
                    bo: re,
                    craftAllTimes: we.kb.craftAllTimes(ee, 0),
                    roomForOne: 0 !== (ae & we.jb.RoomForOne),
                    resultStackable: Boolean(Qe.getItemStat(Ye, "stackable")),
                    amounts: Re,
                    ingredientsCraftedFrom: ne
                  }
                }
              }(Ye, Qe, je), le
            },
            setFocus(ee) {
              je = ee;
              for (const Qe of [...ae]) Qe()
            },
            watchFocus: ee => (ae.add(ee), () => {
              ae.delete(ee)
            })
          }
        }(ee, Qe);
      return {
        states: {
          inventory: tl(ee, (() => {
            const je = ee.length;
            if (0 === je) return Gl;
            const le = [];
            for (let Qe = 0; Qe < we.dd; Qe++) le.push(Bl(ee.slot(Qe)));
            const Me = ee.slotIcon,
              ae = le[ee.selectedSlot];
            0 !== Me && ae && (le[ee.selectedSlot] = {
              ...ae,
              icon: Qe.nameOfId(Me)
            });
            const Re = !0 === Qe.getClientOption("creative");
            let ne = [],
              Ye = null;
            if (je > we.dd) {
              for (let Qe = we.dd; Qe < je; Qe++) ne.push(Bl(ee.slot(Qe)));
              Ye = {
                type: null,
                pos: [...ee.Ja],
                numSlots: je - we.dd,
                ironChest: null
              }
            } else Re && (ne = Ll(Qe));
            return {
              player: le,
              chestOrCreative: ne,
              chest: Ye,
              creative: Re,
              selectedSlot: ee.selectedSlot,
              freeSlots: ee.freeSlots()
            }
          }), (0, pl.l)("creative")),
          hotbar: tl(ee, (() => {
            if (0 === ee.length) return Fl;
            const Qe = [];
            for (let ee = 0; ee < hl; ee++) Qe.push(ae(ee));
            return {
              items: Qe,
              ammo: ee.amountOf("Ammo"),
              selectedSlot: ee.selectedSlot
            }
          }), (0, pl.k)("DisplayName", "GunStats")),
          crafting: tl(ee, ne.read, null, ne.watchFocus),
          heldItemAim: tl(ee, (() => {
            var Qe;
            if (!je()) return gl;
            const le = null === (Qe = ee.held()) || void 0 === Qe ? void 0 : Qe.typeObj,
              Me = "Gun" === (null === le || void 0 === le ? void 0 : le.type);
            return {
              gun: Me,
              aimable: Me || !0 === (null === le || void 0 === le ? void 0 : le.showsAimingUi),
              chargeName: "Chargeable" === (null === le || void 0 === le ? void 0 : le.type) ? le.name : null
            }
          }), null, (ee => function(ee, Qe) {
            let je = ee();
            return (0, Sl.B)((() => {
              const le = ee();
              le !== je && (je = le, Qe(le))
            }))
          }(je, ee)))
        },
        events: {
          hotbarSlotRequested: (0, pl.e)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, pl.e)("ScrollInventorySlot"),
          numberKeyPressed: (0, pl.e)("numkeyPressed"),
          inventoryDropRequested: (0, pl.e)("DropInvenItem"),
          chestToggled: (0, pl.e)("chestToggleFromServer"),
          chestRefreshed: (0, pl.e)("chestRefreshedFromServer", ql),
          inventorySynced: (0, pl.e)("syncedInvenFromServer", ql),
          enchantingTableOpened: (0, pl.e)("enchantingTable", (ee => {
            let {
              position: je,
              ER: le
            } = ee;
            return {
              position: [...je],
              blockName: Qe.getMetaInfo(le).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Qe) {
            ee.selectSlot(Qe), ee.flush(le)
          },
          removeInventoryItem(Qe) {
            let {
              slot: je,
              amount: le,
              drop: ae
            } = Qe;
            return Me(ee.remove(je, le, ae))
          },
          swapInventorySlots(Qe) {
            let {
              a: je,
              b: le
            } = Qe;
            return Me(ee.swap(je, le))
          },
          moveInventoryItem(Qe) {
            let {
              from: je,
              to: le,
              amount: ae
            } = Qe;
            return Me(ee.move(je, le, ae))
          },
          quickMoveInventoryItem(Qe) {
            let {
              slot: je,
              start: le,
              end: ae,
              amount: Re
            } = Qe;
            return Me(ee.quickMove(je, le, ae, Re))
          },
          closeChest() {
            ee.closeChest(), ee.flush(le), Re.i.iK("chestClosedByPlayer")
          },
          focusCrafting(ee) {
            ne.setFocus(ee)
          },
          craftRecipe(Qe) {
            let {
              name: je,
              bo: le,
              times: ae
            } = Qe;
            return Me(ee.craft(je, le, ae))
          },
          salvageItem(Qe) {
            let {
              slot: je,
              name: le,
              amount: ae
            } = Qe;
            return Me(ee.salvage(je, le, ae))
          },
          enchantItem(Qe) {
            let {
              slot: je,
              level: le,
              tablePos: Me
            } = Qe;
            ee.enchant(je, le, Me)
          }
        },
        queries: {
          enchantingOffer(je) {
            let {
              slot: le,
              blockName: Me
            } = je;
            return function(ee, Qe, je, le) {
              const Me = ee.slot(je);
              if (!Me || !Qe.getClientOption("canCraft") || !(0, ml.r)(le) || (0, ml.n)(Me.attributes)) return Ul;
              const ae = (0, vl.enchantmentPerksOf)(Qe.getItemId(Me.name));
              if (0 === ae.length) return Ul;
              const Re = [];
              for (let ne = 0; ne < cl.f; ne++) {
                const {
                  commonProb: ee,
                  uncommonProb: Qe,
                  rareProb: je,
                  epicProb: Me,
                  legendaryProb: ae,
                  level: Ye
                } = (0, ml.g)(le, ne);
                Re.push({
                  level: Ye,
                  odds: [ee, Qe, je, Me, ae].map((ee => 100 * ee))
                })
              }
              return {
                perks: [...ae],
                options: Re
              }
            }(ee, Qe, le, Me)
          }
        }
      }
    }
    const Ul = Object.freeze({
      perks: [],
      options: []
    });

    function ql() {
      return null
    }

    function Jl(ee, Qe, je, le) {
      const Me = [];
      for (let ae = 0; ae < je; ae++) {
        const je = ee.getUint16(Qe + 2 * ae, !0);
        0 !== je && Me.push(le.nameOfId(je))
      }
      return Me
    }
    class Wl {
      constructor(ee) {
        this.api = ee, this.positions = new Map, this.targeted = {
          kQe: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          gN: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ee) {
        let Qe = this.positions.get(ee);
        return Qe || (this.api.checkValid(ee) || this.api.isLocal(ee) ? (Qe = [NaN, NaN, NaN], this.api.readPosition(ee, Qe), this.positions.set(ee, Qe), Qe) : null)
      }
      Ole() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Qe, je] of this.positions) this.api.readPosition(Qe, je) || this.api.checkValid(Qe) || this.api.isLocal(Qe) || this.positions.delete(Qe);
        const ee = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (we.p.playerFlags(ee, 0) & we.vd.Breaking) && we.p.breakingProgress(ee, 0) >= 0, this.isBreaking)
          for (let Qe = 0; Qe < 3; Qe++) this.breaking[Qe] = we.p.breakingPos(ee, 0, Qe)
      }
      refreshTarget() {
        const ee = this.api.apiView,
          Qe = we.p.targetBlockId(ee, 0);
        if (this.hasTarget = Qe !== we.Oc, this.hasTarget) {
          const je = this.targeted;
          je.kQe = Qe;
          for (let Qe = 0; Qe < 3; Qe++) je.position[Qe] = we.p.targetBlock(ee, 0, Qe), je.normal[Qe] = we.p.targetNormal(ee, 0, Qe), je.gN[Qe] = we.p.targetAdjacent(ee, 0, Qe)
        }
      }
      despawned(ee) {
        const Qe = this.positions.get(ee);
        Qe && !this.api.isLocal(ee) && (Qe.fill(NaN), this.positions.delete(ee))
      }
    }
    var Cl = je(45074),
      yl = je(45057),
      Il = je(39947),
      Hl = je(40057);
    const sl = 1,
      bl = 2;
    class dl {
      constructor() {
        this.game = new Hl.f, this.client = new Hl.f, this.held = 0, this.movesFly = null
      }
      setGame(ee) {
        if (null === ee || "object" !== typeof ee) return !1;
        const {
          key: Qe,
          value: je
        } = ee;
        return "string" === typeof Qe && (this.game.setBooleanType(Qe, Boolean(je)), !0)
      }
      setClient(ee, Qe) {
        this.client.setBooleanType(ee, Qe)
      }
      clearGame() {
        this.game = new Hl.f, this.movesFly = null
      }
      setMovesFly(ee) {
        this.movesFly = ee
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? sl : 0) | (this.client._getTotalBooleanVal() ? bl : 0)
      }
      write(ee) {
        const Qe = this.perms(),
          {
            movesFly: je
          } = this;
        if (Qe === this.held && null === je) return !0;
        let le = we.Pb.Keep;
        return null !== je && (le = je ? we.Pb.On : we.Pb.Off), !(!ee || !(0, we.ye)(ee, 0, le, Qe, je ? 1 : 0)) && (this.held = Qe, this.movesFly = null, !0)
      }
    }
    var kl = je(45206);
    class Ol {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ee, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: ne.e,
          get y() {
            return Qe()
          }
        }
      }
      get hasView() {
        const ee = this.api.apiView,
          Qe = we.p.viewProj;
        return 0 !== Qe(ee, 0, 3) || 0 !== Qe(ee, 0, 7) || 0 !== Qe(ee, 0, 11) || 0 !== Qe(ee, 0, 15)
      }
      get cameraPosition() {
        const ee = this.api.apiView,
          {
            eye: Qe
          } = this;
        for (let je = 0; je < 3; je++) Qe[je] = we.p.eye(ee, 0, je);
        return Qe
      }
      get cameraDirection() {
        const ee = this.api.apiView,
          Qe = we.p.viewProj,
          je = Qe(ee, 0, 3),
          le = Qe(ee, 0, 7),
          Me = Qe(ee, 0, 11),
          ae = Math.hypot(je, le, Me),
          {
            forward: Re
          } = this;
        return ae > 0 && (Re[0] = je / ae, Re[1] = le / ae, Re[2] = Me / ae), Re
      }
      get cameraHeading() {
        return we.p.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return we.p.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return we.p.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return we.p.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ee) {
        return this.screenPos(ee, !0)
      }
      screenPos(ee, Qe) {
        this.clip(ee, Qe);
        const {
          clipX: je,
          clipY: le,
          clipW: Me
        } = this;
        if (Me > 0) {
          const ee = je / Me * 50,
            Qe = -le / Me * 50;
          return Math.abs(ee) <= this.screenBandPct.x && Math.abs(Qe) <= this.screenBandPct.y ? {
            x: 50 + ee,
            y: 50 + Qe
          } : this.clampToBand(ee, Qe)
        }
        const ae = this.cameraPosition,
          Re = Math.hypot(ee[0] - ae[0], ee[1] - ae[1], ee[2] - ae[2]),
          ne = this.api.apiView,
          Ye = we.p.viewProj,
          re = Re > 0 ? je / Re : 0,
          oe = Re > 0 ? -le / Re : 0,
          Ke = Math.hypot(Ye(ne, 0, 1), Ye(ne, 0, 5), Ye(ne, 0, 9)),
          ie = re / Math.hypot(Ye(ne, 0, 0), Ye(ne, 0, 4), Ye(ne, 0, 8)),
          Ae = oe / Ke,
          fe = !(Math.abs(ie) >= .001 || Math.abs(Ae) >= .001);
        return this.clampToBand(re, fe ? -(Ke || 1) : oe)
      }
      projectDirectionToScreenPos(ee) {
        if (!this.hasView) return;
        const Qe = this.cameraPosition,
          je = this.along;
        for (let le = 0; le < 3; le++) je[le] = Qe[le] + 10 * ee[le];
        return this.screenPos(je, !1)
      }
      projectWorldPosToViewport(ee) {
        this.clip(ee, !0);
        const {
          clipX: Qe,
          clipY: je,
          clipW: le
        } = this;
        return le > 0 ? {
          x: 50 + Qe / le * 50,
          y: 50 - je / le * 50
        } : null
      }
      clip(ee, Qe) {
        Qe && (0, kl.d)();
        const je = this.api.apiView,
          le = ee[0] - we.p.origin(je, 0, 0),
          Me = ee[1] - we.p.origin(je, 0, 1),
          ae = ee[2] - we.p.origin(je, 0, 2),
          Re = we.p.viewProj;
        this.clipX = Re(je, 0, 0) * le + Re(je, 0, 4) * Me + Re(je, 0, 8) * ae + Re(je, 0, 12), this.clipY = Re(je, 0, 1) * le + Re(je, 0, 5) * Me + Re(je, 0, 9) * ae + Re(je, 0, 13), this.clipW = Re(je, 0, 3) * le + Re(je, 0, 7) * Me + Re(je, 0, 11) * ae + Re(je, 0, 15)
      }
      clampToBand(ee, Qe) {
        return (0, ne.i)(ee, Qe, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Xl = je(6849);
    const xl = new TextEncoder,
      El = new Uint8Array(we.L * we.K);
    class Vl {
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
        const Qe = new Uint8Array(we.L),
          je = new Uint8Array(we.L);
        let le = 0,
          Me = 0;
        for (const {
            id: ae,
            keycode: Re
          }
          of this.buttons) {
          if (le === we.L) break;
          const {
            read: ee,
            written: ne
          } = xl.encodeInto(ae, El.subarray(Me, Me + we.K));
          if (ee < ae.length) continue;
          const Ye = Xl.i[Re];
          Qe[le] = "number" === typeof Ye ? Ye : 0, je[le] = ne, le++, Me += ne
        }
        this.held = (0, we.ee)(ee, 0, le, Qe, je, El.subarray(0, Me))
      }
    }

    function ul(ee, Qe, je) {
      const le = xl.encode(Qe);
      return le.length <= we.K && function(ee, Qe, je, le) {
        return (0, oj.c)(), (0, we.qf)(ee, Qe, je, le)
      }(ee, 0, je ? 1 : 0, le)
    }
    var Zl = je(43252);
    const Dl = new TextDecoder,
      eM = new TextEncoder,
      QM = new Uint8Array(0),
      jM = [0, 0, 0],
      lM = {
        off: we.wd.Off,
        key: we.wd.Key,
        touch: we.wd.Touch
      };
    class MM {
      constructor(ee) {
        var Qe;
        this.options = ee, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Vl, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ge.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new dl, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.cK = ee => {
          if ((0, Ae.k)(ee)) throw ee;
          this.onError(ee)
        }, this.api = ee.api, this.tables = ee.tables, this.onError = null !== (Qe = ee.onError) && void 0 !== Qe ? Qe : ee => {
          console.error("Error in client game callback", ee)
        }, this.renderFrame = new Ol(this.api, ee.screenBandY), this.live = new Wl(this.api), this.chunks = new KQ(this.api.memory, (() => this.api.apiView)), this.items = new Cj({
          api: this.api,
          tables: ee.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ee.beforeOp
        });
        const je = () => this.stopped() ? null : this.cmd,
          le = () => this.sessionLive;
        this.entityInfoWatch = new ol({
          cmd: je,
          onError: this.onError
        }), this.entityInfo = new Kl({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: le
        }), this.particles = new el({
          cmd: je,
          isSessionLive: le,
          onError: this.onError
        }), this.clientApi = new tj({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ee.tables,
          cmd: je,
          sendCmd: () => this.sendCmd(),
          isSessionLive: le,
          beforeWrite: () => {
            var Qe;
            if (this.stopped()) return !1;
            const je = this.generation;
            return !1 !== (null === (Qe = ee.beforeWrite) || void 0 === Qe ? void 0 : Qe.call(ee)) && je === this.generation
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
        }), this.scriptedCamera = new Ee({
          api: this.api,
          reportError: Qe => {
            var je;
            this.cK(Qe), null === (je = ee.reportCameraFault) || void 0 === je || je.call(ee, Qe)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ee.cameraScreen,
          showFacing: ee.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Tl(this.items, this.tables, (() => this.localPlayerAlive()), this.cK), this.itemSources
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
        const Qe = this.sessionLive ? this.sendCmd() : null;
        return null !== Qe && (je = Qe, le = 0, Me = ee[0], ae = ee[1], Re = ee[2], (0, oj.c)(), (0, we.pe)(je, le, Me, ae, Re));
        var je, le, Me, ae, Re
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ee) {
        const Qe = this.liveCmd();
        return null === Qe ? (this.pendingZoom = ee, !1) : (this.pendingZoom = null, (0, we.dg)(Qe, 0, ee, 1))
      }
      zC(ee) {
        const Qe = this.stopped() ? null : this.cmd;
        return null !== Qe && (0, we._f)(Qe, 0, ee ? 1 : 0)
      }
      respawn() {
        const ee = this.sessionLive ? this.sendCmd() : null;
        return null !== ee && (Qe = ee, je = 0, (0, oj.c)(), (0, we.zf)(Qe, je));
        var Qe, je
      }
      bindCustomButtonKeys(ee) {
        this.customButtons.set(ee)
      }
      pressCustomButton(ee, Qe) {
        const je = this.sessionLive ? this.sendCmd() : null;
        return null !== je && ul(je, ee, Qe)
      }
      padMove(ee, Qe, je, le, Me, ae) {
        const Re = this.liveCmd();
        return null !== Re && (0, we.$e)(Re, 0, ee, Qe, je, le, Me, ae)
      }
      thirdPersonFor(ee) {
        const Qe = this.liveCmd();
        return null !== Qe && (0, we.hg)(Qe, 0, null !== ee && void 0 !== ee ? ee : 1 / 0)
      }
      send(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== le && Kj(le, je ? ie.sd : 0, ee, (0, He.d)(Qe))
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
        const Qe = () => ee.isStopped;
        this.stopped = Qe, this.cmd = ee.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const je = this.api.apiView;
        this.overflowGen = we.p.eventOverflowGen(je, 0), this.resyncOwed = 0 !== we.p.eventOverflowMask(je, 0), ee.setGameHost(this), ee.setEventWalker((ee => {
          this.api.walk(ee, this, Qe)
        }))
      }
      watchPromptPick(ee) {
        this.promptWatch = ee, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : aM(we.p.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? we.hc.None : we.p.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : we.p.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ee || ee >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ee, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ee) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ee)
      }
      netEvent(ee) {
        "connection" === ee.type ? ee.phase === ie.D.Activated && ee.conn !== this.activeConn && ee.conn > this.closedThrough ? (this.endSession(), this.activeConn = ee.conn, this.endGameGrants(), this.dropGameCamera()) : ee.phase !== ie.D.Left && ee.phase !== ie.D.Closed || ee.conn !== this.activeConn ? ee.phase === ie.D.Resumed && 0 !== this.activeConn && ee.conn > this.closedThrough && (this.activeConn = ee.conn) : this.closeGame() : ee.conn === this.activeConn && 0 !== ee.conn && (ee.Dr === yl.u ? this.gunHit(ee.payload) : ee.Dr === il.cc.EditItemCraftingRecipes || ee.Dr === yl.W ? this.items.touch() : (this.serverOptions(ee), this.gameMessage(ee)));
        const Qe = this.options.onNetEvent;
        Qe && this.guard((() => {
          Qe(ee)
        }))
      }
      serverOptions(ee) {
        const Qe = this.options.serverOptions,
          je = Qe ? this.decoded(Al, ee) : null;
        if (Qe && je) {
          this.guard((() => {
            Qe.applyNewClientOptions(je)
          }));
          const ee = je.holdThirdPerson;
          void 0 !== ee && (this.thirdPersonWanted = ee, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ee) {
        let Qe = null;
        try {
          Qe = function(ee) {
            if ("message" !== ee.type || ee.Dr !== il.cc.GameCodeMessage || ee.payloadKind !== ie.mc.Msgpack) return null;
            const Qe = (0, He.c)(ee.payload);
            if (null === Qe || "object" !== typeof Qe || "string" !== typeof Qe.messageType) throw new Error("GameCodeMessage without a messageType");
            return Qe
          }(ee)
        } catch (je) {
          this.sessionLive && this.onError(je)
        }
        if (Qe) {
          const {
            messageType: ee,
            data: je
          } = Qe;
          if ((0, Le.d)(ee)) return void this.guard((() => {
            (0, Le.c)(ee, je)
          }));
          "freeCamPerms" === ee && this.freeCam.setGame(je) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Qe => {
            Qe.onReceivedMessageFromServer(ee, je)
          }))
        }
      }
      decoded(ee, Qe) {
        try {
          return ee(Qe)
        } catch (je) {
          return this.onError(je), null
        }
      }
      setClientFreeCameraGrant(ee, Qe) {
        this.freeCam.setClient(ee, Qe), this.writeFreeCam()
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
        const Qe = this.highlight;
        this.highlightOwed = null === Qe ? !(0, we.Ge)(ee, 0, jM, jM, 0) : !(0, we.Ge)(ee, 0, Qe.pos, Qe.normal, 1)
      }
      localPlayerBound(ee) {
        var Qe, je;
        if (0 === this.activeConn || this.sessionLive && ee === this.boundId) return;
        const le = this.sessionLive;
        let Me, ae, Re, ne;
        this.endSession(), le && this.restartGameCamera();
        try {
          var Ye;
          this.session = null;
          const ee = this.options.sessionInfo(this.activeConn);
          if (this.session = ee, !ee) return;
          Me = ee.gameNameWithVariation, ae = null !== (Ye = (0, te.Zb)(Me)) && void 0 !== Ye ? Ye : void 0, Re = (0, Be.v)(ee.lobbyName), ne = (0, Be.J)(ee.lobbyName)
        } catch (me) {
          return void this.onError(me)
        }
        const re = {
          localPlayerId: String(ee)
        };
        let oe = {},
          Ke = [];
        try {
          var ie, Ae;
          oe = null !== (ie = null === (Ae = this.options.gameFactory((0, te.dc)(Me))) || void 0 === Ae ? void 0 : Ae(ne, Re, ae, re)) && void 0 !== ie ? ie : {}
        } catch (me) {
          this.cK(me)
        }
        try {
          var we, fe;
          Ke = (0, ze.d)(null === (we = (fe = this.options).defaultPlugins) || void 0 === we ? void 0 : we.call(fe, ne, Re, ae, re), oe.plugins)
        } catch (me) {
          this.cK(me)
        }
        const Ne = [oe, ...Ke];
        this.owners = Ne, this.tickers = Ne.filter((ee => void 0 !== ee.IK)), this.renderers = Ne.filter((ee => void 0 !== ee.onAfterRender)), this.receivers = Ne.filter((ee => void 0 !== ee.onReceivedMessageFromServer)), this.writeAltVeto(Ne), this.writeHooks(Ne), this.writePublicLobby(ne), this.writeLocalDbId(null !== (Qe = null === (je = this.session) || void 0 === je ? void 0 : je.playerDbId) && void 0 !== Qe ? Qe : null), this.boundId = ee, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Ne, (ee => {
          var Qe;
          null === (Qe = ee.onCreate) || void 0 === Qe || Qe.call(ee, this.clientApi)
        }));
        const Pe = this.generation;
        setTimeout((() => {
          Pe === this.generation && !0 === this.tables.getClientOption("creative") && Ll(this.tables)
        }), 0)
      }
      chunkSlot(ee, Qe, je, le, Me, ae) {
        this.chunks.apply(ee, Qe, je, le, Me, ae)
      }
      entityAdded(ee) {
        var Qe;
        this.entityInfo.stale(ee), null === (Qe = this.options.replayEntities) || void 0 === Qe || Qe.entityAdded(ee)
      }
      entityInfoChanged(ee) {
        var Qe;
        this.entityInfo.stale(ee), null === (Qe = this.options.replayEntities) || void 0 === Qe || Qe.entityInfoChanged(ee)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ee = performance.now();
          this.round(this.tickers, RM), (0, Sl.d)(performance.now() - ee)
        }
      }
      afterWalk(ee) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Qe = this.options.replayEntities;
        Qe && this.guard((() => {
          this.entityInfoWatch.want(rl, Qe.wantsWatch), Qe.flush(this.entityInfoWatch.on)
        }));
        const je = this.api.apiView,
          le = we.p.frameMs(je, 0);
        Il.k.frame(le, we.p.heading(je, 0), we.p.pitch(je, 0), Il.i[ee]);
        const Me = (0, Sl.p)(ee, le);
        if (null !== Me) {
          const ee = this.renderFrame;
          this.guard((() => {
            (0, fl.d)().turnDamageIndicators(ee.cameraHeading), (0, fl.d)().turnSoundCues(ee.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Me)
          })), this.round(this.renderers, (Qe => {
            Qe.onAfterRender(Me, ee)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Me)
        } catch (Re) {
          this.cK(Re)
        }
        this.showZoom(), this.items.flush(this.cK), this.writePromptWatch(), this.writeCustomButtons();
        const ae = this.ticks;
        this.ticks = 0, (0, Sl.l)(ae, ee, Me, this.cK)
      }
      entityRemoved(ee) {
        this.live.despawned(ee), this.entityInfo.removed(ee)
      }
      ackEventOverflow() {
        const ee = this.api.apiView,
          Qe = we.p.eventOverflowGen(ee, 0),
          je = Qe - this.overflowGen >>> 0;
        if (0 === je && !this.resyncOwed) return;
        this.overflowGen = Qe;
        const le = we.p.eventOverflowMask(ee, 0),
          Me = this.cmd;
        0 === le || null === Me || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, we.xe)(Me, 0, le);
        const ae = this.options.onEventOverflow;
        0 !== je && ae && this.guard((() => {
          ae(le, je)
        }))
      }
      gameCall(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        if (ee === we._b.Director) try {
          return this.scriptedCamera.call(Qe, je, le, Me, ae, Re)
        } catch (re) {
          return this.cK(re), we.lb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ee === we._b.AltVeto ? we.i.Allow : 0;
        try {
          return this.callGames(ee, Qe, je, le, Me, ae, Re, ne)
        } catch (re) {
          throw (0, Ae.k)(re) && (this.fault = re), re
        }
      }
      takeFault() {
        const ee = this.fault;
        return this.fault = void 0, ee
      }
      callGames(ee, Qe, je, le, Me, ae, Re, ne) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Ye
        } = this.options, re = String(this.boundId);
        switch (ee) {
          case we._b.AltVeto:
          case we._b.AltAction: {
            const ne = 0 !== Re,
              [oe, Ke, ie] = ne ? [Qe, je, le] : [void 0, void 0, void 0],
              Ae = ne ? Ye.nameOfId(Me) : "Air",
              fe = aM(ae);
            if (ee === we._b.AltAction) return this.first((ee => {
              var Qe;
              return null === (Qe = ee.onPlayerAltAction) || void 0 === Qe ? void 0 : Qe.call(ee, re, oe, Ke, ie, Ae, fe)
            })), 0;
            const Ne = this.first((ee => {
              var Qe;
              return null === (Qe = ee.onPlayerAttemptAltAction) || void 0 === Qe ? void 0 : Qe.call(ee, re, oe, Ke, ie, Ae, fe)
            }));
            return "preventAction" === Ne ? we.i.Prevent : "preventPlacement" === Ne ? we.i.PreventPlacement : we.i.Allow
          }
          case we._b.Click: {
            const ee = ne,
              oe = 0 !== (ee & we.S.Alt),
              Ke = 0 !== (ee & we.S.HasPos),
              ie = Ke ? Ye.nameOfId(Me) : "Air",
              [Ae, fe, Ne] = Ke ? [Qe, je, le] : [null, null, null],
              Pe = aM(ae),
              me = 0 !== (ee & we.S.Up),
              pe = aM(Re);
            if (0 === (ee & we.S.AttackOnly) && this.first((ee => {
                var Qe, je;
                return me ? null === (Qe = ee.onPlayerClickUp) || void 0 === Qe ? void 0 : Qe.call(ee, re, oe, Ae, fe, Ne, ie, Pe) : null === (je = ee.onPlayerClick) || void 0 === je ? void 0 : je.call(ee, re, oe, Ae, fe, Ne, ie, Pe)
              })), !me && !oe && null !== pe) {
              const ee = this.clientApi.getPositionView(pe),
                Qe = ee ? [ee[0], ee[1], ee[2]] : [0, 0, 0];
              this.first((ee => {
                var je;
                return null === (je = ee.onPlayerAttackEntity) || void 0 === je ? void 0 : je.call(ee, re, pe, Qe)
              }))
            }
            return 0
          }
          case we._b.ChangeBlock: {
            const ee = Ye.nameOfId(Me),
              Re = Ye.nameOfId(ae);
            return this.first((Me => {
              var ae;
              return null === (ae = Me.onPlayerChangeBlock) || void 0 === ae ? void 0 : ae.call(Me, re, Qe, je, le, ee, Re)
            })), 0
          }
          case we._b.DropItem: {
            const ee = Ye.nameOfId(Qe);
            return this.first((Qe => {
              var Me;
              return null === (Me = Qe.onPlayerDropItem) || void 0 === Me ? void 0 : Me.call(Qe, re, ee, je, le)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ee}`)), 0
        }
      }
      changeBlockFail(ee, Qe, je, le, Me, ae, Re) {
        const ne = Me === we.Ic ? null : Dl.decode(this.api.eventBytes(ae, Math.min(Me, Re)));
        this.failures.push({
          ma: [ee, Qe, je],
          pa: le,
          ca: ne
        })
      }
      changeBlockFailEnd() {
        const ee = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Qe => {
          var je;
          null === (je = Qe.onChangeBlockFail) || void 0 === je || je.call(Qe, ee)
        })), this.iK("blockChangeRefused", null), this.iK("EditBoard", {
          pos: null
        }), this.iK("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ee, Qe, je, le, Me, ae) {
        ee === we.kc.ChestOpened ? this.items.chestOpened(je, le, Me) : ee !== we.kc.Synced && ee !== we.kc.ChestClosed && ee !== we.kc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ee, Qe, je, le) {
            switch (ee) {
              case we.kc.Synced:
                Re.i.iK("syncedInvenFromServer");
                break;
              case we.kc.ChestOpened:
              case we.kc.ChestClosed:
                Re.i.iK("chestToggleFromServer", ee === we.kc.ChestOpened, !0);
                break;
              case we.kc.ChestRefreshed:
                Re.i.iK("chestRefreshedFromServer");
                break;
              case we.kc.EnchantingTable:
                Re.i.iK("enchantingTable", {
                  ER: le,
                  position: je
                });
                break;
              case we.kc.HotbarRequest:
                Re.i.iK("setSelectedInventorySlotI", Qe, !0);
                break;
              case we.kc.Scrolled:
                Re.i.iK("ScrollInventorySlot", Qe);
                break;
              case we.kc.NumberKey:
                Re.i.iK("numkeyPressed", Qe + 1);
                break;
              case we.kc.DropRequested:
                Re.i.iK("DropInvenItem", 0 !== Qe);
                break;
              default:
                throw new Ae.c(`InventoryEvent of no kind: what ${ee}`)
            }
          }(ee, Qe, [je, le, Me], ae)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ee, Qe, je, le) {
        this.iK("shotPlayer", {
          playerId: String(ee),
          damage: Qe,
          wasCrit: 0 !== le,
          distance: je
        })
      }
      localHurt(ee, Qe) {
        this.iK("closeShopOnDamaged", null), this.guard((() => {
          Re.i.iK("damagedByOtherPlayer", {
            nQ: null,
            direction: Number.isNaN(Qe) ? null : Qe,
            fa: ee
          })
        }))
      }
      attackHit(ee, Qe, je, le, Me) {
        this.guard((() => {
          Re.i.iK("yourAttackHit", {
            dQ: le,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ee, Qe, je]),
            hitSelf: Me
          })
        }))
      }
      physicsType(ee) {
        this.localPhysicsType = ee, this.iK("PlayerPhysicsTypeUpdate", ee)
      }
      vehicleEffect(ee, Qe, je, le, Me) {
        this.guard((() => {
          ee === ie.Id.UPDATE ? (0, Ue.h)(Qe, {
            icon: je,
            level: le,
            displayName: null,
            durationMs: Me
          }) : Te.c.remove(Qe)
        }))
      }
      zoomChanged(ee) {
        this.zoom = ee, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.iK("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.iK("showBottomMessage", Zl.d)
      }
      showZoom() {
        const ee = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ee && this.zoomHeld || (this.zoomUnshown = !1, this.iK("cameraZoomSet", this.zoom)), this.zoomHeld = ee
      }
      gunHit(ee) {
        this.guard((() => {
          const {
            nQ: Qe,
            YQ: je
          } = (0, Cl.c)(yl.u, ee);
          Re.i.iK("damagedByOtherPlayer", {
            nQ: Qe,
            direction: je
          })
        }))
      }
      uiEvent(ee, Qe, je, le, Me, ae, Re, ne) {
        this.guard((() => {
          Nl(ee, Qe, [je, le, Me], ae, this.items, this.options.tables, (() => Dl.decode(this.api.eventBytes(Re, ne))))
        }))
      }
      writeAltVeto(ee) {
        const Qe = this.cmd;
        if (!Qe) return;
        let je;
        try {
          je = function(ee, Qe) {
            const je = new Set;
            let le = !1;
            for (const Me of ee)
              if (Me.onPlayerAttemptAltAction) {
                if (le = !0, !Me.altVetoBlocks) return {
                  mode: we.Xd.All,
                  roots: []
                };
                for (const ee of Me.altVetoBlocks) je.add(Qe.getMetaInfo(ee).rootId)
              } return le ? je.size > we.Ac ? {
              mode: we.Xd.All,
              roots: []
            } : {
              mode: we.Xd.Filter,
              roots: [...je]
            } : {
              mode: we.Xd.Off,
              roots: []
            }
          }(ee, this.options.tables)
        } catch (Me) {
          this.onError(Me), je = {
            mode: we.Xd.All,
            roots: []
          }
        }
        if (je.mode === we.Xd.Off && !this.vetoSet) return;
        const le = new Uint8Array(new Uint32Array(je.roots).buffer);
        (0, we.Gf)(Qe, 0, je.mode, je.roots.length, le) ? this.vetoSet = je.mode !== we.Xd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ee) {
        const Qe = this.cmd;
        if (!Qe) return;
        const je = function(ee) {
          let Qe = 0;
          for (const je of ee) je.onPlayerAltAction && (Qe |= 1 << we._b.AltAction), (je.onPlayerClick || je.onPlayerClickUp || je.onPlayerAttackEntity) && (Qe |= 1 << we._b.Click), je.onPlayerChangeBlock && (Qe |= 1 << we._b.ChangeBlock), je.onPlayerDropItem && (Qe |= 1 << we._b.DropItem);
          return Qe
        }(ee);
        (0 !== je || this.hooksSet) && ((0, we.Tf)(Qe, 0, je) ? this.hooksSet = 0 !== je : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ee = this.cmd;
        ee && !this.stopped() && this.customButtons.write(ee)
      }
      writePromptWatch() {
        const ee = this.cmd,
          Qe = this.promptWatch;
        Qe !== this.promptWatchSent && ee && !this.stopped() && (0, we.lg)(ee, 0, lM[Qe]) && (this.promptWatchSent = Qe)
      }
      writePublicLobby(ee) {
        const Qe = this.cmd;
        Qe && ee !== this.writtenPublicLobby && ((0, we.bg)(Qe, 0, ee ? 1 : 0) ? this.writtenPublicLobby = ee : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ee) {
        const Qe = this.cmd;
        Qe && ((0, we.Uf)(Qe, 0, null === ee ? 0 : 1, null === ee ? QM : eM.encode(ee)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ee) {
        const Qe = this.generation;
        for (const le of this.owners) {
          if (Qe !== this.generation) break;
          try {
            const Qe = ee(le);
            if (void 0 !== Qe) return Qe
          } catch (je) {
            this.cK(je)
          }
        }
      }
      iK(ee, Qe) {
        this.guard((() => {
          Re.i.iK(ee, Qe)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ee) {
          this.cK(ee)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ee) {
          this.cK(ee)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ge.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ee = this.owners;
        let Qe;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (le) {
          Qe = le
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (le) {
          Qe ??= le
        }
        this.round(ee, nM, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (le) {
          Qe ??= le
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (le) {
          Qe ??= le
        }
        const je = this.options.onSessionEnd;
        if (je) try {
          je()
        } catch (le) {
          this.onError(le)
        }
        void 0 !== Qe && this.cK(Qe)
      }
      round(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this.generation;
        for (const ae of ee) {
          if (le !== this.generation) break;
          try {
            Qe(ae)
          } catch (Me) {
            je ? this.onError(Me) : this.cK(Me)
          }
        }
      }
      guard(ee) {
        try {
          ee()
        } catch (Qe) {
          this.cK(Qe)
        }
      }
    }

    function aM(ee) {
      return ee === we.Jc ? null : String(ee)
    }

    function RM(ee) {
      ee.IK(ie.zd)
    }

    function nM(ee) {
      var Qe;
      null === (Qe = ee.onClose) || void 0 === Qe || Qe.call(ee)
    }

    function YM(ee, Qe) {
      ee.watch((() => {
        const je = function(ee) {
          const Qe = [],
            je = Math.min(hl, ee.length);
          for (let Me = 0; Me < je; Me++) {
            var le;
            const je = null === (le = ee.slot(Me)) || void 0 === le ? void 0 : le.typeObj,
              ae = je ? (0, vl.gunTypeOf)(je.id) : void 0;
            void 0 !== ae && Qe.push(gQ[ae])
          }
          return Qe
        }(ee);
        je.length > 0 && (Qe.preload(je.flatMap((ee => dQ(ee)))), Qe.preload(dQ(tQ)))
      }))
    }
    var rM = je(42973),
      oM = je(39989),
      KM = je(6908),
      iM = je(40030),
      AM = je(39981),
      wM = je(40019);

    function fM(ee) {
      const Qe = (0, oM.countDecodesAs)(new KM.Howl({
          src: [...(0, AM.u)(ee).src],
          pool: 15,
          preload: !1
        }), "sound"),
        je = Qe.load.bind(Qe);
      return Qe.load = () => (Qe._preload = !0, (0, wM.h)(ee), je()), Qe
    }

    function NM(ee, Qe, je) {
      const le = ee.listener;
      if (le.positionX) PM(le.positionX, Qe, je, 0), PM(le.positionY, Qe, je, 1), PM(le.positionZ, Qe, je, 2), PM(le.forwardX, Qe, je, 3), PM(le.forwardY, Qe, je, 4), PM(le.forwardZ, Qe, je, 5), PM(le.upX, Qe, je, 6), PM(le.upY, Qe, je, 7), PM(le.upZ, Qe, je, 8);
      else {
        let ee = !1;
        for (let le = 0; le < 9; le++) ee ||= Qe[le] !== je[le];
        ee && (le.setPosition(Qe[0], Qe[1], Qe[2]), le.setOrientation(Qe[3], Qe[4], Qe[5], Qe[6], Qe[7], Qe[8]), je.set(Qe))
      }
    }

    function PM(ee, Qe, je, le) {
      Qe[le] !== je[le] && (ee.value = Qe[le], je[le] = Qe[le])
    }
    class mM {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ee) {
        this.pose.set(ee);
        const Qe = KM.Howler.ctx;
        return !!Qe && (Qe !== this.watchedCtx && (this.watchedCtx = Qe, this.written.fill(Number.NaN), Qe.addEventListener("statechange", (() => {
          "running" === Qe.state && NM(Qe, this.pose, this.written)
        }))), "running" === Qe.state && NM(Qe, ee, this.written), !0)
      }
      muffle(ee) {
        (0, iM.d)(ee)
      }
      muffleSound(ee, Qe, je) {
        (0, cQ.c)(ee, Qe, je)
      }
    }
    var pM = je(40311),
      cM = je(43237);
    let vM = null,
      SM = null;

    function hM() {
      return null === vM && (vM = document.createElement("div"), vM.className = "WasmCameraLayer", vM.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(vM)), vM
    }

    function GM() {
      return SM ??= new cM.d(new pM.e(hM)), SM
    }

    function FM() {
      var ee;
      null === (ee = SM) || void 0 === ee || ee.clear(), gM(null)
    }

    function gM(ee) {
      le.d.get("scriptedCameraFacing") !== ee && le.d.set({
        scriptedCameraFacing: ee
      })
    }
    var tM = je(11753),
      BM = je(11682),
      zM = je(43265),
      LM = je(45318),
      TM = je(5422);
    const UM = Object.entries(we.Zb).reduce(((ee, Qe) => {
      let [je, le] = Qe;
      return ee[le] = je, ee
    }), []);

    function qM(ee, Qe) {
      var je;
      return 0 !== ((null !== (je = ee.itemFlags[Qe]) && void 0 !== je ? je : 0) & we.oc.Stackable)
    }
    const JM = /^(0|[1-9][0-9]*)$/,
      WM = {
        displayName: (ee, Qe) => (0, vl.displayNameOf)(Qe),
        description: (ee, Qe) => (0, vl.descriptionOf)(Qe),
        type: (ee, Qe) => (0, vl.itemTypeOf)(Qe),
        clipSize: (ee, Qe) => (0, vl.clipSizeOf)(Qe),
        armourReduction: (ee, Qe) => (0, vl.armourReductionOf)(Qe),
        scopeType: (ee, Qe) => (0, vl.scopeTypeOf)(Qe),
        stackable: qM,
        harvestType: (ee, Qe) => UM[ee.blockHarvestTypes[Qe]],
        harvestLevel: (ee, Qe) => {
          const je = ee.blockHarvestLevels[Qe];
          return je === we.tc ? void 0 : je
        },
        harvests: (ee, Qe) => {
          var je;
          const le = null !== (je = ee.itemHarvests[Qe]) && void 0 !== je ? je : 0;
          return 0 !== le ? UM[le] : void 0 === (0, vl.harvestsNullLevelOf)(Qe) ? void 0 : null
        },
        level: (ee, Qe) => {
          var je, le;
          const Me = null !== (je = ee.itemLevels[Qe]) && void 0 !== je ? je : we.tc;
          return Me !== we.tc ? Me : null !== (le = (0, vl.harvestsNullLevelOf)(Qe)) && void 0 !== le ? le : void 0
        }
      };

    function CM(ee, Qe, je) {
      return IM(new Uint8Array(Math.floor(ee.length / Qe)), ee, Qe, je)
    }

    function yM(ee, Qe, je) {
      return IM(new Uint16Array(Math.floor(ee.length / Qe)), ee, Qe, je)
    }

    function IM(ee, Qe, je, le) {
      const Me = new DataView(Qe.buffer, Qe.byteOffset, Qe.byteLength);
      for (let ae = 0; ae < ee.length; ae++) ee[ae] = le(Me, ae * je);
      return ee
    }
    class HM {
      constructor(ee, Qe) {
        this.options = Qe, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ee => {
          const Qe = this.idOf(ee);
          if (void 0 === Qe) throw new Error(`No item is named ${ee}, an item's root`);
          return Qe
        };
        const je = Qe => {
            const je = Qe();
            return new Uint8Array(ee.memory().buffer, ee.scratch(), je).slice()
          },
          le = (new TextDecoder).decode(je((() => ee.queries.itemNames()))).split("\n"),
          Me = je((() => ee.queries.blockProps())),
          ae = je((() => ee.queries.itemProps()));
        this.props = {
          blockFlags: CM(Me, we.z.BYTES, we.z.flags),
          blockHarvestTypes: CM(Me, we.z.BYTES, we.z.harvestType),
          blockHarvestLevels: CM(Me, we.z.BYTES, we.z.harvestLevel),
          blockAttachedTops: yM(Me, we.z.BYTES, we.z.attachedTop),
          itemFlags: CM(ae, we.pc.BYTES, we.pc.flags),
          itemHarvests: CM(ae, we.pc.BYTES, we.pc.harvests),
          itemLevels: CM(ae, we.pc.BYTES, we.pc.level)
        }, (0, TM.j)(Object.freeze(le)), (0, LM.e)()
      }
      idOf(ee) {
        if ("number" === typeof ee) return void 0 === (0, TM.f)(ee) ? void 0 : ee;
        const Qe = (0, TM.b)(ee);
        return void 0 === Qe && JM.test(ee) ? void 0 === (0, TM.f)(+ee) ? void 0 : +ee : Qe
      }
      getMetaInfo(ee) {
        if (!ee || ee === tM.d) return tM.f;
        const Qe = this.idOf(ee);
        if (void 0 === Qe) throw new Error(`Item ${ee} not found in registry`);
        return this.metaOf(Qe)
      }
      blockRootId(ee) {
        return 0 !== ee && void 0 !== (0, TM.f)(ee) ? this.metaOf(ee).rootId : ee
      }
      metaOf(ee) {
        return this.metas[ee] ??= (0, BM.i)((0, TM.f)(ee), ee, this.rootIdOf, (0, vl.rootMetaDescOf)(ee))
      }
      getItemId(ee) {
        if (!ee || ee === tM.d) return 0;
        const Qe = this.idOf(ee);
        if (void 0 === Qe) throw new Error(`Invalid block name. You sent ${ee}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Qe
      }
      getItemName(ee) {
        if (!ee || ee === tM.d) return tM.d;
        const Qe = this.idOf(ee);
        if (void 0 === Qe) throw new Error(`Item ${ee} not found in registry`);
        return (0, TM.f)(Qe)
      }
      blockNameToBlockId(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ee === tM.d) return 0;
        let je = this.idOf(ee);
        if (void 0 === je || !this.isBlockId(je)) {
          const Qe = ee.indexOf("|"),
            le = Qe > 0 ? (0, TM.b)(ee.slice(0, Qe)) : void 0;
          je = void 0 !== le && this.isBlockId(le) && (0, vl.rootMetaDescOf)(le) === ee ? le : void 0
        }
        if (void 0 !== je) return je;
        if (!Qe) throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ee) {
        return ee > 0 && ee < this.props.blockFlags.length
      }
      nameOfId(ee) {
        return 0 !== ee && (0, TM.f)(ee) || tM.d
      }
      itemType(ee) {
        const Qe = ee ? this.idOf(ee) : void 0;
        if (!Qe) return null;
        let je = this.types.get(Qe);
        return void 0 === je && (je = Object.freeze({
          id: Qe,
          name: (0, TM.f)(Qe),
          meta: this.getMetaInfo(Qe),
          stackable: qM(this.props, Qe),
          type: (0, vl.itemTypeNameOf)(Qe),
          clipSize: (0, vl.clipSizeOf)(Qe),
          scopeType: (0, vl.scopeTypeOf)(Qe),
          showsAimingUi: (0, vl.showsAimingUi)(Qe)
        }), this.types.set(Qe, je)), je
      }
      getItemStat(ee, Qe) {
        if (zM.c.has(Qe)) {
          const je = "minChargeStateToUse" === Qe ? this.getMetaInfo(ee).rootName : this.getItemName(ee),
            le = this.options.get((0, zM.d)(je, Qe));
          if (null !== le && void 0 !== le) return le
        }
        return this.defaultStat(ee, Qe, this.statOf(Qe))
      }
      getDisplayName(ee) {
        return this.getItemStat(ee, "displayName")
      }
      getDefaultItemStat(ee, Qe) {
        return this.defaultStat(ee, Qe, this.statOf(Qe))
      }
      statOf(ee) {
        const Qe = WM[ee];
        return void 0 === Qe && function(ee, Qe) {
          throw new Error(`ClientApi.${ee} is not available yet in the wasm client (${Qe})`)
        }(`getItemStat("${ee}")`, `a table of the stat: the wasm client answers ${Object.keys(WM).join(", ")}`), Qe
      }
      defaultStat(ee, Qe, je) {
        const le = this.idOf(ee),
          Me = void 0 === le ? void 0 : je(this.props, le);
        return null !== Me && void 0 !== Me || "displayName" !== Qe ? Me : this.getItemName(ee)
      }
      getClientOption(ee) {
        return this.options.get(ee)
      }
      getGunStats(ee) {
        return this.getClientOption(`${ee}GunStats`)
      }
      watchClientOption(ee, Qe) {
        return this.options.subscribe(ee, Qe)
      }
      isSolidBlockId(ee) {
        var Qe;
        return 0 !== ((null !== (Qe = this.props.blockFlags[ee]) && void 0 !== Qe ? Qe : 0) & we.v.Solid)
      }
      isStackableId(ee) {
        return qM(this.props, ee)
      }
      isFluidBlockId(ee) {
        var Qe;
        return 0 !== ((null !== (Qe = this.props.blockFlags[ee]) && void 0 !== Qe ? Qe : 0) & we.v.Fluid)
      }
      canPlaceOverBlockId(ee) {
        var Qe;
        return 0 !== ((null !== (Qe = this.props.blockFlags[ee]) && void 0 !== Qe ? Qe : 0) & we.v.PlaceOver)
      }
      attachedTopOf(ee) {
        var Qe;
        return null !== (Qe = this.props.blockAttachedTops[ee]) && void 0 !== Qe ? Qe : 0
      }
      isDroplessBlockId(ee) {
        return (0, vl.dropsNothing)(ee)
      }
    }

    function sM(ee, Qe) {
      const je = new Map;
      return (le, Me) => {
        const ae = Qe.idOf(le),
          Re = void 0 === ae ? null : (le => {
            let Me = je.get(le);
            if (void 0 === Me) {
              const ae = ee.queries.salvageRecipe(le),
                Re = new DataView(ee.memory().buffer, ee.scratch(), ae),
                ne = [];
              for (let ee = 0; ee + we.Id.BYTES <= ae; ee += we.Id.BYTES) ne.push(Object.freeze({
                item: Qe.nameOfId(we.Id.item(Re, ee)),
                amt: we.Id.amount(Re, ee)
              }));
              Me = 0 === ne.length ? null : Object.freeze(ne), je.set(le, Me)
            }
            return Me
          })(ae);
        if (null === Re || void 0 === Me) return Re;
        const ne = Me <= 0 ? 1 : Me;
        return Re.map((ee => {
          let {
            item: Qe,
            amt: je
          } = ee;
          return {
            item: Qe,
            amt: je * ne
          }
        }))
      }
    }
    var bM = je(39691),
      dM = je(37071),
      kM = je(37260),
      OM = je(11323),
      XM = je(40200),
      xM = je(43967),
      EM = je(54893);
    const VM = -1,
      uM = new Uint8Array(0),
      ZM = new TextEncoder;

    function DM(ee) {
      if (null === ee) return null;
      const Qe = ZM.encode(ee);
      return Qe.byteLength < ie.Kc ? Qe : Qe.subarray(0, ie.Kc - 1)
    }
    class ea {
      constructor(ee) {
        this.deps = ee, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = VM, this.keyframesSettled = !1, this.reloadFrom = VM
      }
      reloadKeyframes() {
        var ee, Qe;
        this.keyframesVersion = VM, this.reloadFrom = null !== (ee = null === (Qe = this.view()) || void 0 === Qe ? void 0 : Qe.version) && void 0 !== ee ? ee : VM
      }
      setPlayback(ee) {
        const Qe = 1 === this.deps.core.pYe(ee);
        return Qe && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = VM, this.reloadFrom = VM), Qe
      }
      async open(ee, Qe) {
        const je = await this.deps.replay.open(ee, Qe);
        return "opening" === je && (this.reloadKeyframes(), this.deps.recorder.prefetch()), je
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ee)), Qe)
      }
      setSpeed(ee) {
        this.deps.replay.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.replay.setCameraMode(EM.e.indexOf(ee))
      }
      view() {
        var ee;
        const Qe = we.p.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Qe) return this.lastView = null, null;
        const je = new DataView(this.deps.buffer(), Qe, we.Dd.BYTES),
          le = we.Dd.version(je, 0),
          Me = this.lastView;
        if (null !== Me && Me.version === le) return Me;
        const ae = we.Dd.markIn(je, 0),
          Re = {
            version: le,
            state: we.Dd.state(je, 0),
            cameraMode: null !== (ee = EM.e[we.Dd.cameraMode(je, 0)]) && void 0 !== ee ? ee : "recording",
            IK: we.Dd.IK(je, 0),
            totalTicks: we.Dd.totalTicks(je, 0),
            speed: we.Dd.speed(je, 0),
            mark: ae === we.zd ? null : {
              inTick: ae,
              outTick: we.Dd.markOut(je, 0)
            },
            editVersion: we.Dd.editVersion(je, 0)
          };
        return this.lastView = Re, Re
      }
      keyframes() {
        const ee = this.view();
        if (null === ee) return [];
        ee.version !== this.reloadFrom && (this.reloadFrom = VM);
        const Qe = this.reloadFrom === VM && ee.state !== ie.nd.Cropping && ee.state !== ie.nd.None,
          je = Qe ? ee.editVersion : ee.version;
        if (je === this.keyframesVersion && Qe === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: le
        } = this.deps, Me = le.jYe(), ae = le.fP(), Re = [];
        if (0 !== ae && Me > 0) {
          const ee = new DataView(this.deps.buffer(), ae, Me * ie.uc);
          for (let Qe = 0; Qe < Me; Qe++) {
            const je = Qe * ie.uc,
              le = Qe => ee.getFloat64(je + Qe, !0);
            Re.push({
              IK: ee.getUint32(je + ie.Ic, !0),
              position: [le(ie.Ec), le(ie.Ec + 8), le(ie.Ec + 16)],
              direction: [le(ie.yc), le(ie.yc + 8), le(ie.yc + 16)],
              easing: [le(ie.Ac), le(ie.Ac + 8), le(ie.Ac + 16), le(ie.Ac + 24)]
            })
          }
        }
        return this.keyframesVersion = je, this.keyframesSettled = Qe, this.lastKeyframes = Re, Re
      }
      addKeyframe() {
        const ee = this.deps.apiView(),
          Qe = [we.p.eye(ee, 0, 0), we.p.eye(ee, 0, 1), we.p.eye(ee, 0, 2)];
        return this.deps.replay.addKeyframe(Qe, function(ee, Qe) {
          const je = Math.cos(Qe);
          return [je * Math.sin(ee), -Math.sin(Qe), je * Math.cos(ee)]
        }(we.p.heading(ee, 0), we.p.pitch(ee, 0)))
      }
      setKeyframe(ee) {
        return this.deps.replay.setKeyframe(ee.IK, Float64Array.from([...ee.position, ...ee.direction, ...ee.easing]))
      }
      moveKeyframe(ee, Qe) {
        return this.deps.replay.moveKeyframe(ee, Qe)
      }
      deleteKeyframes(ee, Qe) {
        return this.deps.replay.deleteKeyframes(ee, Qe)
      }
      setMark(ee) {
        var Qe, je;
        return this.deps.replay.setMark(null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.inTick) && void 0 !== Qe ? Qe : -1, null !== (je = null === ee || void 0 === ee ? void 0 : ee.outTick) && void 0 !== je ? je : -1)
      }
      crop(ee, Qe) {
        const je = this.deps.replay.crop(ee, Qe);
        return je && this.reloadKeyframes(), je
      }
      save(ee) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ee)
      }
      recorderControl(ee) {
        this.deps.recorder.control(ee)
      }
      recorderPrefs(ee, Qe) {
        this.deps.recorder.prefs(ee, Qe)
      }
      recorderOption(ee, Qe) {
        const je = this.deps.cmd();
        return null !== je && (0, we.vf)(je, 0, ee, null === Qe ? uM : ZM.encode(Qe))
      }
      recordFlyingText(ee, Qe, je, le) {
        const Me = this.deps.cmd(),
          ae = Math.max(0, Math.min(4294967295, Math.round(le)));
        return null !== Me && (0, we.sf)(Me, 0, Qe, je, ae, ZM.encode(ee))
      }
      recordPlayerKilled(ee, Qe, je, le) {
        const Me = this.deps.cmd();
        return null !== Me && (0, we.yf)(Me, 0, ee, Qe, Math.max(0, je), ZM.encode(le))
      }
      recordKillfeed(ee, Qe, je) {
        var le, Me;
        const ae = this.deps.cmd(),
          Re = function(ee) {
            const Qe = ee.reduce(((ee, Qe) => {
                var je;
                return ee + il.ub + (null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.byteLength) && void 0 !== je ? je : 0)
              }), 0),
              je = new Uint8Array(Qe),
              le = new DataView(je.buffer);
            let Me = 0;
            for (const Re of ee) {
              var ae;
              le.setUint16(Me, null !== (ae = null === Re || void 0 === Re ? void 0 : Re.byteLength) && void 0 !== ae ? ae : ie.Kc, !0), Me += il.ub, null !== Re && (je.set(Re, Me), Me += Re.byteLength)
            }
            return je
          }([DM(ee.name), DM(ee.colour), DM(Qe.name), DM(Qe.colour), DM(je)]);
        return null !== ae && (0, we.tf)(ae, 0, null !== (le = ee.id) && void 0 !== le ? le : we.Nc, null !== (Me = Qe.id) && void 0 !== Me ? Me : we.Nc, Re)
      }
      recorderSession(ee, Qe) {
        this.deps.recorder.session({
          session: Qe,
          lobbyType: ee.lobbyType,
          game: ee.gameNameWithVariation,
          lobby: ee.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Zne()
      }
      filePartDone(ee, Qe) {
        this.deps.recorder.filePartDone(ee, Qe)
      }
      fileDone(ee) {
        this.deps.recorder.fileDone(ee)
      }
    }
    const Qa = -2147483648;
    class ja {
      constructor(ee) {
        var Qe;
        this.deps = ee, this.state = cl.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Qe = ee.now) && void 0 !== Qe ? Qe : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ee, Qe, je;
        return null === (ee = null === (Qe = (je = this.deps).live) || void 0 === Qe ? void 0 : Qe.call(je)) || void 0 === ee || ee
      }
      activated(ee) {
        var Qe, je;
        this.live && (this.viewerShown(!0 === (null === (Qe = (je = this.deps).viewerOpen) || void 0 === Qe ? void 0 : Qe.call(je))), this.deps.client.recorderSession(ee, (0, EM.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ee, Qe;
        this.live && (this.state.recording || !0 !== (null === (ee = (Qe = this.deps).viewerOpen) || void 0 === ee ? void 0 : ee.call(Qe))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(ie.Yc.ToggleRecording)) : this.deps.notify(OM.e.appCantSave) : this.deps.notify(OM.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(ie.Yc.SaveClip) : this.deps.notify(OM.e.appCantSave) : this.deps.notify(OM.e.clippingNotOn)
      }
      viewerShown(ee) {
        this.live && this.deps.client.recorderControl(ee ? ie.Yc.ViewerOpened : ie.Yc.ViewerClosed)
      }
      setPrefs(ee, Qe) {
        if (this.live) {
          const je = ee && this.deps.canDownload();
          je && this.releaseOptions(), this.deps.client.recorderPrefs(je, Qe)
        }
      }
      setAllOptions(ee) {
        var Qe;
        this.live && (null === (Qe = this.heldOptions) || void 0 === Qe || Qe.clear(), ee.forEach(((ee, Qe) => {
          this.sendOption(Qe, ee)
        })))
      }
      setOption(ee, Qe) {
        this.live && (this.heldOptions ? this.heldOptions.set(ee, Qe) : this.sendOption(ee, Qe))
      }
      releaseOptions() {
        const ee = this.heldOptions;
        if (ee) {
          this.heldOptions = null;
          for (const [Qe, je] of ee) this.sendOption(Qe, je)
        }
      }
      sendOption(ee, Qe) {
        var je;
        this.deps.client.recorderOption(ee, void 0 === Qe || null === Qe ? null : null !== (je = JSON.stringify(Qe)) && void 0 !== je ? je : null)
      }
      recordFlyingText(ee, Qe, je, le) {
        this.live && this.deps.client.recordFlyingText(ee, Qe, je, le)
      }
      recordPlayerKilled(ee, Qe, je, le) {
        this.live && this.deps.client.recordPlayerKilled(ee, Qe, je, le)
      }
      recordKillfeed(ee, Qe, je) {
        this.live && this.deps.client.recordKillfeed(ee, Qe, je)
      }
      IK() {
        let ee = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ee = {
            ...ee,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Qe = Math.floor((this.now() - this.recordingSince) / 1e3);
          Qe !== ee.seconds && (ee = {
            ...ee,
            seconds: Qe
          })
        }
        this.set(ee)
      }
      onEvent(ee) {
        var Qe, je;
        const {
          notify: le
        } = this.deps, Me = OM.e;
        switch (ee.what) {
          case ie.Uc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), le(Me.recordingStarted);
            break;
          case ie.Uc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && le(Me.recordingStopped), this.saveState(ie.fd.Recording, "saving");
            break;
          case ie.Uc.RecordingDiscarded:
            this.stopRecording(), le(Me.recordingDiscarded);
            break;
          case ie.Uc.RecordingTurnedOff:
            this.stopRecording(), le(Me.recordingTurnedOff);
            break;
          case ie.Uc.LimitReached:
            this.deps.canDownload() && le(Me.limitReached);
            break;
          case ie.Uc.ClipSaved:
            this.saveState(ie.fd.Clip, "saving");
            break;
          case ie.Uc.ClipEmpty:
            le(Me.clipEmpty);
            break;
          case ie.Uc.ClippingNotOn:
            le(Me.clippingNotOn);
            break;
          case ie.Uc.Disallowed:
            le(Me.disallowed);
            break;
          case ie.Uc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case ie.Uc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case ie.Uc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case ie.Uc.SaveBusy:
            null === (Qe = (je = this.deps).onSaveState) || void 0 === Qe || Qe.call(je, ee.kind, "busy"), le(Me.saveBusy);
            break;
          case ie.Uc.CloseViewerFirst:
            le(Me.closeViewerFirst)
        }
      }
      fileReady(ee, Qe) {
        if (!this.deps.canDownload()) return this.saveState(ee, "failed"), void this.deps.notify(OM.e.appCantSave);
        this.deps.download(Qe), this.saveState(ee, "done"), this.deps.notify(ee === ie.fd.Clip ? OM.e.clipSaved : OM.e.recordingSaved)
      }
      failed(ee) {
        this.saveState(ee, "failed"), this.deps.notify(ee === ie.fd.Clip ? OM.e.clipFailed : OM.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(cl.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ee, Qe) {
        var je, le;
        null === (je = (le = this.deps).onSaveState) || void 0 === je || je.call(le, ee, Qe)
      }
      set(ee) {
        ee !== this.state && (this.state = ee, this.deps.onState(ee))
      }
    }
    const la = new TextDecoder;

    function Ma(ee, Qe, je, le) {
      const Me = [];
      for (let ae = 0; ae < le; ae++) {
        if (Qe + il.ub > je) return null;
        const le = ee.getUint16(Qe, !0);
        if (Qe += il.ub, le !== ie.Kc) {
          if (Qe + le > je) return null;
          Me.push(la.decode(new Uint8Array(ee.buffer, ee.byteOffset + Qe, le))), Qe += le
        } else Me.push(null)
      }
      return Qe === je ? Me : null
    }

    function aa(ee, Qe) {
      let je = new DataView(new ArrayBuffer(0)),
        le = !0;
      const Me = {
        replayFailed: (Qe, je, le) => {
          ee.replayFailed({
            reason: Qe,
            code: je,
            version: le
          })
        },
        replayOption: (Qe, Me, ae, Re) => {
          const ne = function(ee, Qe, je, le) {
            switch (Qe) {
              case ie.hd.Cleared:
                return 0 === le ? null : void 0;
              case ie.hd.Text:
                return la.decode(new Uint8Array(ee.buffer, ee.byteOffset + je, le));
              case ie.hd.Int:
                return le === Int32Array.BYTES_PER_ELEMENT ? ee.getInt32(je, !0) : void 0;
              case ie.hd.Double:
                return le === Float64Array.BYTES_PER_ELEMENT ? ee.getFloat64(je, !0) : void 0;
              default:
                return
            }
          }(je, Me, ae, Re);
          void 0 !== ne ? ee.replayOption({
            key: Qe,
            value: ne
          }) : le = !1
        },
        replayUiEvent: (Qe, Me, ae, Re, ne, Ye) => {
          const re = function(ee, Qe, je, le, Me, ae, Re) {
            const ne = ae + Re;
            switch (Qe) {
              case ie.kd.FlyingText: {
                const Re = Ma(ee, ae, ne, 1);
                return null !== Re && null !== Re[0] ? {
                  what: Qe,
                  ne: je,
                  Re: le,
                  angle: Me,
                  contentJson: Re[0]
                } : null
              }
              case ie.kd.PlayerKilled: {
                const le = Ma(ee, ae, ne, 3);
                return le ? {
                  what: Qe,
                  killstreak: je,
                  dead: le[0],
                  killer: le[1],
                  withItem: le[2]
                } : null
              }
              case ie.kd.Killfeed: {
                const je = Ma(ee, ae, ne, 7);
                return je ? {
                  what: Qe,
                  killerId: je[0],
                  killerName: je[1],
                  killerColour: je[2],
                  victimId: je[3],
                  victimName: je[4],
                  victimColour: je[5],
                  withItem: je[6]
                } : null
              }
              default:
                return null
            }
          }(je, Qe, Me, ae, Re, ne, Ye);
          null !== re ? ee.replayUiEvent(re) : le = !1
        },
        replayFilePart: (je, Me, ae, Re) => {
          const ne = Qe();
          ae + Re > ne.byteLength ? le = !1 : ee.filePart(je, Me, new Uint8Array(ne, ae, Re).slice())
        },
        replayFileReady: (Qe, je, le, Me) => {
          ee.fileReady({
            save: Qe,
            kind: je,
            parts: le,
            bytes: Me
          })
        },
        recorderEvent: (Qe, je, le) => {
          ee.recorderEvent({
            what: Qe,
            kind: je,
            save: le
          })
        },
        replayOpened: (Qe, le, Me) => {
          ee.replayOpened(la.decode(new Uint8Array(je.buffer, je.byteOffset + le, Me)))
        }
      };
      return (ee, Qe, ae, Re) => !(ee < ie.W.ReplayFailed || ee > ie.W.RecorderEvent) && (je = Qe, le = !0, (0, we.be)(ee, Qe, ae, Re, Me) && le)
    }

    function Ra(ee) {
      let Qe = null;
      const je = aa(ee, (() => {
        if (null === Qe) throw new Error("a recorder event read outside recorderEventReader's call");
        return Qe.buffer
      }));
      return (ee, le) => {
        Qe = le;
        try {
          ! function(ee, Qe) {
            const je = ee.slice(),
              le = new DataView(je.buffer);
            for (let Me = 0; Me < je.byteLength;) {
              if (Me + ie.U > je.byteLength) throw new Error(`the recorder module's events end mid-head at ${Me}`);
              const ee = le.getUint32(Me, !0),
                ae = 65535 & ee,
                Re = ee >>> 16,
                ne = Me + ie.U;
              if (ne + Re > je.byteLength || !Qe(ae, le, ne, Re)) throw new Error(`the recorder module wrote a malformed event ${ae} (${Re} bytes) at ${Me}`);
              Me = ne + (0, ie.ue)(Re)
            }
          }(ee, je)
        } finally {
          Qe = null
        }
      }
    }
    class na {
      constructor(ee, Qe) {
        this.acks = ee, this.handlers = Qe, this.parts = new Map
      }
      onPart(ee, Qe, je) {
        let le = this.parts.get(ee);
        le || (le = [], this.parts.set(ee, le)), le[Qe] = je, this.acks.filePartDone(ee, Qe)
      }
      onReady(ee) {
        var Qe;
        const je = null !== (Qe = this.parts.get(ee.save)) && void 0 !== Qe ? Qe : [];
        this.parts.delete(ee.save);
        const le = function(ee, Qe, je) {
          if (ee.length !== Qe) return null;
          let le = 0;
          for (let Re = 0; Re < Qe; Re++) {
            if (void 0 === ee[Re]) return null;
            le += ee[Re].byteLength
          }
          if (le !== je) return null;
          if (1 === Qe) return ee[0];
          const Me = new Uint8Array(je);
          let ae = 0;
          for (const Re of ee) Me.set(Re, ae), ae += Re.byteLength;
          return Me
        }(je, ee.parts, ee.bytes);
        this.acks.fileDone(ee.save), null === le ? this.handlers.fileIncomplete(ee.save, ee.kind) : this.handlers.fileReady(ee.save, ee.kind, le)
      }
      onDiscarded(ee) {
        this.parts.delete(ee)
      }
    }

    function Ya() {
      return je.e(82).then((() => je(68126)))
    }
    class ra {
      constructor(ee) {
        var Qe;
        this.deps = ee, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: je
        } = ee;
        this.recorder = new ja({
          client: je,
          live: () => {
            var ee;
            return !0 !== (null === (ee = this.viewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          viewerOpen: ee.viewerOpen,
          notify: ee.notify,
          download: Qe => {
            var je;
            null === (je = ee.download) || void 0 === je || je.call(ee, Qe)
          },
          canDownload: null !== (Qe = ee.canDownload) && void 0 !== Qe ? Qe : () => !0,
          onState: ee.onRecorderState,
          onSaveState: ee.onSaveState
        }), this.parts = new na(je, {
          fileReady: (ee, Qe, je) => {
            var le;
            Qe === ie.fd.Edited ? null === (le = this.viewer) || void 0 === le || le.saveDone(je) : this.recorder.fileReady(Qe, je)
          },
          fileIncomplete: (ee, Qe) => {
            this.saveFailed(Qe)
          }
        });
        const le = {
          replayFailed: ee => {
            var Qe;
            null === (Qe = this.viewer) || void 0 === Qe || Qe.onFailed(ee)
          },
          replayOption: Qe => {
            var je;
            null === (je = ee.onReplayOption) || void 0 === je || je.call(ee, Qe)
          },
          replayUiEvent: Qe => {
            var je;
            null === (je = ee.onReplayUiEvent) || void 0 === je || je.call(ee, Qe)
          },
          filePart: (ee, Qe, je) => {
            this.parts.onPart(ee, Qe, je)
          },
          fileReady: ee => {
            this.parts.onReady(ee)
          },
          replayOpened: Qe => {
            var je;
            null === (je = ee.onReplayOpened) || void 0 === je || je.call(ee, Qe)
          },
          recorderEvent: ee => {
            var Qe;
            switch (ee.what) {
              case ie.Uc.FileDiscarded:
                this.parts.onDiscarded(ee.save);
                break;
              case ie.Uc.SaveFailed:
                this.saveFailed(ee.kind);
                break;
              case ie.Uc.SaveBusy:
                if (null !== (Qe = this.viewer) && void 0 !== Qe && Qe.savePending) {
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
        this.sink = function(ee, Qe) {
          return {
            onReplayEvent: aa(ee, Qe)
          }
        }(le, ee.buffer), this.recorderEvents = Ra(le)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ee;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ee = this.deps.loadViewer) && void 0 !== ee ? ee : Ya)().catch((ee => {
          throw this.viewerChunk = null, ee
        })), this.viewerChunk.then((ee => (this.viewer ??= new ee.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ee, Qe;
            null === (ee = (Qe = this.deps).onViewerChange) || void 0 === ee || ee.call(Qe)
          }
        }), this.viewer))))
      }
      activated(ee) {
        this.recorder.activated(ee)
      }
      afterFrame(ee) {
        try {
          ee > 0 && this.recorder.IK()
        } finally {
          var Qe;
          null === (Qe = this.viewer) || void 0 === Qe || Qe.afterFrame()
        }
      }
      end() {
        var ee;
        null === (ee = this.viewer) || void 0 === ee || ee.end()
      }
      saveFailed(ee) {
        var Qe;
        ee === ie.fd.Edited ? null === (Qe = this.viewer) || void 0 === Qe || Qe.saveFailed(!1) : this.recorder.failed(ee)
      }
    }
    var oa = je(45066),
      Ka = je(45080),
      ia = je(6842),
      Aa = je(45212);
    class wa {
      constructor(ee) {
        this.deps = ee, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ee, Qe) {
        if (!this.deps.live() || 0 === ee && 0 === Qe) return;
        const je = (0, se.r)(0, performance.now()),
          le = this.deps.dragScale();
        (0, Aa.j)((() => {
          (0, se.z)(ie.pb.MouseDown, 0, 0, 0, je), (0, se.z)(ie.pb.MouseMove, 0, ee * le, Qe * le, 0), (0, se.z)(ie.pb.MouseUp, 0, 0, 0, je)
        }))
      }
      move(ee) {
        var Qe, je;
        this.analogue[0] = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.x) && void 0 !== Qe ? Qe : 0, this.analogue[1] = null !== (je = null === ee || void 0 === ee ? void 0 : ee.y) && void 0 !== je ? je : 0, this.send()
      }
      holdVertical(ee, Qe) {
        const je = "freeCamUp" === ee ? we.Qb.Up : we.Qb.Down;
        this.keys = Qe ? this.keys | je : this.keys & ~je, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ee = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ee && !(0, we.ze)(ee, 0, this.analogue, this.keys)
      }
    }
    var fa = je(5711),
      Na = je(1177),
      Pa = je(918),
      ma = je(117),
      pa = je(37029),
      ca = je(1147),
      va = je(11213);

    function Sa() {
      const ee = le.d.get("clientEscMenuOptions"),
        Qe = (0, Na.L)(ee);
      return {
        mouse: (0, ma.isMobile)() ? Qe : ee.mouseSensitivity,
        touch: Qe,
        fovPercent: (0, Na.q)(ee)
      }
    }

    function ha() {
      const ee = le.d.get("clientEscMenuOptions"),
        Qe = le.d.get("isTouchScreen") ? (0, Na.L)(ee) : ee.mouseSensitivity,
        je = Sa().mouse;
      return je > 0 ? Qe / je : 1
    }

    function Ga(ee) {
      const Qe = () => {
        ee.setSoundPrefs(le.d.get("soundVolume"), le.d.get("soundOnFromAd"))
      };
      let je = null;
      const Me = () => {
        const {
          showFog: Qe,
          enableLighting: Me,
          fogChunkDistance: ae,
          chunkFadeIn: Re
        } = le.d.get("clientEscMenuOptions"), ne = {
          showFog: Qe,
          lighting: Me,
          fogChunks: ae,
          chunkFade: Re,
          cellLight: (0, fa.l)("cellLight") ? (0, fa.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        je && (0, ie.ie)(je) === (0, ie.ie)(ne) && je.fogChunks === ae || (je = ne, ee.setEnvPrefs(je))
      };
      let ae = null;
      const ne = () => {
        const Qe = function() {
          const ee = le.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: le.d.get("areNametagsHidden"),
            crouchToggle: ee.crouchIsToggle,
            bhopDisabled: ee.disableBunnyHopping,
            disableBobbing: ee.disableBobbing,
            hitFreezeOff: !ee.hitFreeze,
            hitFreezeFull: ee.hitFreezeFull,
            ezTowering: ee.ezTowering ? (0, Pa.i)() : null,
            ezBridging: ee.ezBridging,
            showChunkBorders: ee.showChunkBorders,
            touchWalk: !(0, va.f)(),
            edgeGuard: ee.touchEdgeGuard,
            edgeGuardLong: (0, ca.c)(),
            nametagCutDistance: (0, pa.h)()
          }
        }();
        (0, te.re)(ae, Qe) || (ae = Qe, ee.setUiPrefs(Qe))
      };
      let Ye = null;
      const re = () => {
        const Qe = Sa();
        (0, te.re)(Ye, Qe) || (Ye = Qe, ee.setLookPrefs(Qe))
      };
      Qe(), Me(), ne(), re();
      const oe = [(0, Re.k)("appManagerUpdated|soundVolume", Qe), (0, Re.k)("appManagerUpdated|soundOnFromAd", Qe), (0, Re.k)("appManagerUpdated|clientEscMenuOptions", (() => {
        Me(), ne(), re()
      })), (0, Re.k)(va.e, ne), (0, Re.k)("appManagerUpdated|enabledDebugFeatures", Me), (0, Re.k)("appManagerUpdated|areNametagsHidden", ne), (0, Re.k)("appManagerUpdated|showDistantNametags", ne), (0, Na.P)(re)];
      return () => {
        for (const ee of oe) ee()
      }
    }
    var Fa = je(45192),
      ga = je(45197);
    var ta = (0, ga.e)("lend"),
      Ba = (0, ga.e)("starting"),
      za = (0, ga.e)("generation"),
      La = (0, ga.e)("end");
    class Ta {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, La, {
          value: Ua
        }), Object.defineProperty(this, ta, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ba, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, za, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Fa.e)(this, ta)[ta] || (0, Fa.e)(this, Ba)[Ba]
      }
      async start(ee) {
        if (this.active) return "busy";
        const Qe = (0, Fa.e)(this, za)[za];
        (0, Fa.e)(this, Ba)[Ba] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Fa.e)(this, Ba)[Ba] = !1
        }
        if (Qe !== (0, Fa.e)(this, za)[za]) return "refused";
        const je = this.deps.beginSave();
        if (!je) return "refused";
        const le = Number(BigInt.asUintN(32, ee)),
          Me = Number(BigInt.asUintN(32, ee >> 32n));
        let ae = "refused";
        return this.deps.recorderCall(((ee, Qe) => {
          const Re = je.editState,
            ne = ee.stage(Re.length);
          0 !== ne ? (new Uint8Array(Qe.buffer, ne, Re.length).set(Re), ee.jre(je.headLen, le, Me) && (ae = "sealing")) : ae = "tooLarge"
        }), !0), "sealing" !== ae ? (je.end(), ae) : ((0, Fa.e)(this, ta)[ta] = je, "sealing")
      }
      beforeRecorderStep() {
        const ee = (0, Fa.e)(this, ta)[ta];
        if (!ee) return null;
        let Qe = -1,
          je = 0;
        if (!this.deps.recorderCall((ee => {
            Qe = ee.lre(), Qe > 0 && (je = ee.Mre())
          }))) return (0, Fa.e)(this, La)[La](ee, "stopped");
        if (Qe < 0) return (0, Fa.e)(this, La)[La](ee, "read");
        if (0 === Qe) return null;
        const le = ee.head(je, Qe);
        let Me = !1;
        if (le && this.deps.recorderCall(((ee, je) => {
            const ae = ee.stage(Qe);
            0 !== ae && (new Uint8Array(je.buffer, ae, Qe).set(le), Me = !0)
          }), !0), Me) return null;
        const ae = ee.givenUp();
        this.deps.recorderCall((ee => {
          ee.Rre()
        }));
        const Re = (0, Fa.e)(this, La)[La](ee, ae ? "givenUp" : "stopped");
        return ae && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Re
      }
      stop() {
        (0, Fa.e)(this, za)[za]++;
        const ee = (0, Fa.e)(this, ta)[ta];
        ee && (this.deps.recorderCall((ee => {
          ee.Rre()
        })), (0, Fa.e)(this, La)[La](ee, "stopped"))
      }
    }

    function Ua(ee, Qe) {
      return (0, Fa.e)(this, ta)[ta] = null, ee.end(), Qe
    }

    function qa(ee, Qe) {
      const je = new Uint8Array(4),
        le = new DataView(je.buffer);
      return le.setUint8(0, ee ? 1 : 0), le.setUint16(2, Math.max(0, Math.min(65535, Math.round(Qe))), !0), je
    }

    function Ja(ee, Qe) {
      return ee > function(ee) {
        return 16777216 + 314572.8 * Math.max(0, ee)
      }(Qe) + 33554432
    }
    let Wa = null;

    function Ca(ee) {
      return Wa ??= async function(ee) {
        const Qe = ee.loadInFlight();
        Qe && await Qe.catch((() => {}));
        if (ee.trapped()) return "trapped";
        if (ee.busy() || !Ja(ee.memoryBytes(), ee.clipSeconds())) return "fK";
        ee.unload();
        let je = !1;
        try {
          je = await ee.load()
        } catch {
          je = !1
        }
        if (!je) return ee.trapped() ? "trapped" : ee.sw() ? "sw" : "failed";
        return "recycled"
      }(ee).finally((() => {
        Wa = null
      })), Wa
    }
    const ya = "Replay recording couldn't load, so try again.",
      Ia = "Replay recording stopped working, so reload the page to record replays again.",
      Ha = new Set([ie.Yc.ToggleRecording, ie.Yc.SaveClip]);
    var sa = (0, ga.e)("bindings"),
      ba = (0, ga.e)("module"),
      da = (0, ga.e)("memory"),
      ka = (0, ga.e)("trapped"),
      Oa = (0, ga.e)("sw"),
      Xa = (0, ga.e)("recycleDue"),
      xa = (0, ga.e)("loading"),
      Ea = (0, ga.e)("generation"),
      Va = (0, ga.e)("viewDrawn"),
      ua = (0, ga.e)("clip"),
      Za = (0, ga.e)("session"),
      Da = (0, ga.e)("control"),
      eR = (0, ga.e)("deferred"),
      QR = (0, ga.e)("coreU8"),
      jR = (0, ga.e)("coreU32"),
      lR = (0, ga.e)("moduleU8"),
      MR = (0, ga.e)("edited"),
      aR = (0, ga.e)("sendSession"),
      RR = (0, ga.e)("checkNotInEvents"),
      nR = (0, ga.e)("clipping"),
      YR = (0, ga.e)("busy"),
      rR = (0, ga.e)("use"),
      oR = (0, ga.e)("ensureLoaded"),
      KR = (0, ga.e)("loadOnce"),
      iR = (0, ga.e)("recycleAfterStep"),
      AR = (0, ga.e)("settleRecycle"),
      wR = (0, ga.e)("load"),
      fR = (0, ga.e)("attach"),
      NR = (0, ga.e)("resendHeld"),
      PR = (0, ga.e)("recycle"),
      mR = (0, ga.e)("send"),
      pR = (0, ga.e)("unload"),
      cR = (0, ga.e)("dropModule"),
      vR = (0, ga.e)("coreBytes"),
      SR = (0, ga.e)("coreWords"),
      hR = (0, ga.e)("moduleBytes"),
      GR = (0, ga.e)("loadFailed"),
      FR = (0, ga.e)("call"),
      gR = (0, ga.e)("guard"),
      tR = (0, ga.e)("trapOn");
    class BR {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, tR, {
          value: DR
        }), Object.defineProperty(this, gR, {
          value: ZR
        }), Object.defineProperty(this, FR, {
          value: uR
        }), Object.defineProperty(this, GR, {
          value: VR
        }), Object.defineProperty(this, hR, {
          value: ER
        }), Object.defineProperty(this, SR, {
          value: xR
        }), Object.defineProperty(this, vR, {
          value: XR
        }), Object.defineProperty(this, cR, {
          value: OR
        }), Object.defineProperty(this, pR, {
          value: kR
        }), Object.defineProperty(this, mR, {
          value: dR
        }), Object.defineProperty(this, PR, {
          value: bR
        }), Object.defineProperty(this, NR, {
          value: sR
        }), Object.defineProperty(this, fR, {
          value: HR
        }), Object.defineProperty(this, wR, {
          value: IR
        }), Object.defineProperty(this, AR, {
          value: yR
        }), Object.defineProperty(this, iR, {
          value: CR
        }), Object.defineProperty(this, KR, {
          value: WR
        }), Object.defineProperty(this, oR, {
          value: JR
        }), Object.defineProperty(this, rR, {
          value: qR
        }), Object.defineProperty(this, YR, {
          value: UR
        }), Object.defineProperty(this, nR, {
          value: TR
        }), Object.defineProperty(this, RR, {
          value: LR
        }), Object.defineProperty(this, aR, {
          value: zR
        }), Object.defineProperty(this, sa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ba, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, da, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ka, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Oa, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Xa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ea, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Va, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ua, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Za, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Da, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MR, {
          writable: !0,
          value: void 0
        }), (0, Fa.e)(this, MR)[MR] = new Ta({
          ensureLoaded: () => (0, Fa.e)(this, oR)[oR](),
          recorderCall: (ee, Qe) => {
            Qe && (0, Fa.e)(this, RR)[RR]("an edited save's stage");
            const je = (0, Fa.e)(this, FR)[FR](((Qe, je) => (ee(Qe, je), !0)));
            return null !== je && void 0 !== je && je
          },
          beginSave: ee.beginSave,
          givenUp: ee.givenUp
        })
      }
      get active() {
        return null !== (0, Fa.e)(this, ba)[ba]
      }
      get trapped() {
        return (0, Fa.e)(this, ka)[ka]
      }
      get loading() {
        return null !== (0, Fa.e)(this, xa)[xa]
      }
      prefetch() {
        (0, Fa.e)(this, Oa)[Oa] || (0, Fa.e)(this, ka)[ka] || (0, Fa.e)(this, ba)[ba] || (0, Fa.e)(this, xa)[xa] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Fa.e)(this, Va)[Va] = !0, (0, Fa.e)(this, nR)[nR]() && (0, Fa.e)(this, rR)[rR]()
      }
      prefs(ee, Qe) {
        (0, Fa.e)(this, ua)[ua] = {
          on: ee,
          seconds: Qe
        }, (0, Fa.e)(this, mR)[mR](ie.Rc.Prefs, qa(ee, Qe)), ee && (0, Fa.e)(this, Va)[Va] && (0, Fa.e)(this, rR)[rR]()
      }
      control(ee) {
        const Qe = function(ee) {
          return new Uint8Array([ee, 0, 0, 0])
        }(ee);
        if (Ha.has(ee)) {
          if (!(0, Fa.e)(this, ka)[ka]) return (0, Fa.e)(this, ba)[ba] ? void(0, Fa.e)(this, mR)[mR](ie.Rc.Control, Qe) : ((0, Fa.e)(this, Da)[Da] = Qe, void(0, Fa.e)(this, rR)[rR]());
          this.deps.failed(Ia)
        } else(0, Fa.e)(this, Oa)[Oa] || this.deps.coreCommand(ie.Rc.Control, Qe)
      }
      session(ee) {
        (0, Fa.e)(this, Za)[Za] = ee, (0, Fa.e)(this, aR)[aR](ee)
      }
      filePartDone(ee, Qe) {
        (0, Fa.e)(this, mR)[mR](ie.Rc.FilePartDone, function(ee, Qe) {
          const je = new Uint8Array(8),
            le = new DataView(je.buffer);
          return le.setUint32(0, ee, !0), le.setUint32(4, Qe, !0), je
        }(ee, Qe))
      }
      fileDone(ee) {
        return (0, Fa.e)(this, mR)[mR](ie.Rc.FileDone, function(ee) {
          const Qe = new Uint8Array(4);
          return new DataView(Qe.buffer).setUint32(0, ee, !0), Qe
        }(ee)), (0, Fa.e)(this, iR)[iR]()
      }
      saveEdited(ee) {
        return (0, Fa.e)(this, RR)[RR]("saveEdited"), (0, Fa.e)(this, MR)[MR].start(ee)
      }
      afterFrame() {
        if (!(0, Fa.e)(this, ba)[ba]) return;
        "read" === (0, Fa.e)(this, MR)[MR].beforeRecorderStep() && (0, Fa.e)(this, iR)[iR]();
        const ee = (0, Fa.e)(this, Xa)[Xa];
        (0, Fa.e)(this, Xa)[Xa] = null;
        const Qe = (0, Fa.e)(this, ba)[ba],
          je = (0, Fa.e)(this, da)[da];
        if (!Qe || !je) return void(null === ee || void 0 === ee || ee.resolve((0, Fa.e)(this, ka)[ka] ? "trapped" : "fK"));
        const {
          core: le
        } = this.deps, Me = le.Ene(2);
        let ae, Re, ne, Ye, re = 0,
          oe = 0;
        if (0 !== Me) {
          var Ke, ie;
          const ee = (0, Fa.e)(this, SR)[SR]();
          re = null !== (Ke = ee[Me >>> 2]) && void 0 !== Ke ? Ke : 0, oe = null !== (ie = ee[1 + (Me >>> 2)]) && void 0 !== ie ? ie : 0
        }
        try {
          if (oe > 0) {
            const ee = Qe.feed(oe);
            0 !== ee && (0, Fa.e)(this, hR)[hR](je).set((0, Fa.e)(this, vR)[vR]().subarray(re, re + oe), ee)
          }
          ae = Qe.step(), Re = Qe.rre(), ne = Qe.Kre(), Ye = Qe.ire()
        } catch (Ae) {
          if (!(0, Fa.e)(this, tR)[tR](Ae)) throw null === ee || void 0 === ee || ee.resolve("fK"), Ae;
          return void(null === ee || void 0 === ee || ee.resolve("trapped"))
        }
        if (ae > 0) {
          const ee = le.Xne(2, ae);
          0 !== ee && (0, Fa.e)(this, vR)[vR]().set((0, Fa.e)(this, hR)[hR](je).subarray(Re, Re + ae), ee)
        }
        if (ne > 0) {
          (0, Fa.e)(this, eR)[eR] = [];
          try {
            this.deps.events(new Uint8Array(je.buffer, Ye, ne), je)
          } catch (Ae) {
            throw null === ee || void 0 === ee || ee.resolve("fK"), Ae
          } finally {
            const ee = (0, Fa.e)(this, eR)[eR];
            (0, Fa.e)(this, eR)[eR] = null;
            for (const [Qe, je] of ee)(0, Fa.e)(this, mR)[mR](Qe, je)
          }
        }
        if (!(0, Fa.e)(this, nR)[nR]() && !(0, Fa.e)(this, YR)[YR]()) return (0, Fa.e)(this, pR)[pR](), void(null === ee || void 0 === ee || ee.resolve("fK"));
        null === ee || void 0 === ee || ee.resolve((0, Fa.e)(this, PR)[PR]())
      }
      dispose() {
        (0, Fa.e)(this, Oa)[Oa] = !0, (0, Fa.e)(this, pR)[pR]()
      }
    }

    function zR(ee) {
      (0, Fa.e)(this, mR)[mR](ie.Rc.Session, function(ee) {
        const Qe = new TextEncoder,
          je = Qe.encode(ee.game).subarray(0, 65535),
          le = Qe.encode(ee.lobby).subarray(0, 65535),
          Me = new Uint8Array(22 + je.length + 2 + le.length),
          ae = new DataView(Me.buffer);
        ae.setFloat64(0, ee.unixMs, !0), ae.setBigUint64(8, BigInt.asUintN(64, ee.session), !0), ae.setUint8(16, ee.lobbyType);
        let Re = 20;
        for (const ne of [je, le]) ae.setUint16(Re, ne.length, !0), Me.set(ne, Re + 2), Re += 2 + ne.length;
        return Me
      }({
        ...ee,
        unixMs: this.deps.unixNow()
      }))
    }

    function LR(ee) {
      false
    }

    function TR() {
      var ee, Qe;
      return null !== (ee = null === (Qe = (0, Fa.e)(this, ua)[ua]) || void 0 === Qe ? void 0 : Qe.on) && void 0 !== ee && ee
    }

    function UR() {
      const ee = (0, Fa.e)(this, ba)[ba];
      let Qe = !0;
      if (ee) try {
        Qe = ee.busy()
      } catch (je) {
        if (!(0, Fa.e)(this, tR)[tR](je)) throw je
      }
      return Qe || (0, Fa.e)(this, MR)[MR].active
    }
    async function qR() {
      !(0, Fa.e)(this, Oa)[Oa] && this.deps.allowed() ? await (0, Fa.e)(this, oR)[oR]() : (0, Fa.e)(this, Da)[Da] = null
    }

    function JR() {
      return (0, Fa.e)(this, ka)[ka] || (0, Fa.e)(this, Oa)[Oa] ? Promise.resolve(!1) : (0, Fa.e)(this, ba)[ba] ? Promise.resolve(!0) : ((0, Fa.e)(this, xa)[xa] ??= (0, Fa.e)(this, KR)[KR](), (0, Fa.e)(this, xa)[xa])
    }
    async function WR() {
      let ee = !1;
      try {
        return ee = await (0, Fa.e)(this, wR)[wR](), ee
      } finally {
        ee || ((0, Fa.e)(this, Da)[Da] = null), (0, Fa.e)(this, xa)[xa] = null
      }
    }

    function CR() {
      if (!(0, Fa.e)(this, ba)[ba]) return Promise.resolve((0, Fa.e)(this, ka)[ka] ? "trapped" : "fK");
      if (!(0, Fa.e)(this, Xa)[Xa]) {
        let ee = () => {};
        const Qe = new Promise((Qe => {
          ee = Qe
        }));
        (0, Fa.e)(this, Xa)[Xa] = {
          promise: Qe,
          resolve: ee
        }
      }
      return (0, Fa.e)(this, Xa)[Xa].promise
    }

    function yR(ee) {
      const Qe = (0, Fa.e)(this, Xa)[Xa];
      (0, Fa.e)(this, Xa)[Xa] = null, null === Qe || void 0 === Qe || Qe.resolve(ee)
    }
    async function IR() {
      let ee = (0, Fa.e)(this, sa)[sa];
      if (!ee) {
        const Qe = (0, Fa.e)(this, Ea)[Ea];
        try {
          ee = await this.deps.load()
        } catch (je) {
          return Qe === (0, Fa.e)(this, Ea)[Ea] && await (0, Fa.e)(this, GR)[GR](je), !1
        }
        if (Qe !== (0, Fa.e)(this, Ea)[Ea]) return this.deps.unload(), !1;
        const le = ee,
          Me = (0, Fa.e)(this, gR)[gR]((() => le.lYe()));
        if (void 0 === Me) return !1;
        const ae = this.deps.core.MYe();
        if (Me !== ae) return await (0, Fa.e)(this, GR)[GR](new Error(`recorder port version ${Me}, the core's ${ae}`)), !1;
        (0, Fa.e)(this, sa)[sa] = ee
      }
      const Qe = ee;
      try {
        if (!(0, Fa.e)(this, gR)[gR]((() => ((0, Fa.e)(this, ba)[ba] = new Qe.wre, (0, Fa.e)(this, da)[da] = Qe.nre(), !0)))) return !1;
        (0, Fa.e)(this, NR)[NR]();
        const ee = (0, Fa.e)(this, Da)[Da];
        return (0, Fa.e)(this, Da)[Da] = null, ee && (0, Fa.e)(this, mR)[mR](ie.Rc.Control, ee), (0, Fa.e)(this, fR)[fR]()
      } catch (je) {
        return (0, Fa.e)(this, pR)[pR](), await (0, Fa.e)(this, GR)[GR](je), !1
      }
    }

    function HR() {
      return this.deps.core.xne(0), 1 === this.deps.core.xne(1) || ((0, Fa.e)(this, pR)[pR](), this.deps.failed(ya), !1)
    }

    function sR() {
      (0, Fa.e)(this, ua)[ua] && (0, Fa.e)(this, mR)[mR](ie.Rc.Prefs, qa((0, Fa.e)(this, ua)[ua].on, (0, Fa.e)(this, ua)[ua].seconds)), (0, Fa.e)(this, Za)[Za] && (0, Fa.e)(this, aR)[aR]((0, Fa.e)(this, Za)[Za])
    }

    function bR() {
      return Ca({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ee, Qe;
          return null !== (ee = null === (Qe = (0, Fa.e)(this, ua)[ua]) || void 0 === Qe ? void 0 : Qe.seconds) && void 0 !== ee ? ee : 0
        },
        trapped: () => (0, Fa.e)(this, ka)[ka],
        busy: () => (0, Fa.e)(this, YR)[YR](),
        loadInFlight: () => (0, Fa.e)(this, xa)[xa],
        sw: () => (0, Fa.e)(this, Oa)[Oa],
        unload: () => {
          (0, Fa.e)(this, pR)[pR]()
        },
        load: () => (0, Fa.e)(this, oR)[oR]()
      })
    }

    function dR(ee, Qe) {
      (0, Fa.e)(this, eR)[eR] ? (0, Fa.e)(this, eR)[eR].push([ee, Qe]): (0, Fa.e)(this, FR)[FR](((je, le) => {
        const Me = je.Yre(Qe.length);
        0 !== Me && (new Uint8Array(le.buffer, Me, Qe.length).set(Qe), je.command(ee, Qe.length))
      }))
    }

    function kR() {
      (0, Fa.e)(this, Ea)[Ea]++, (0, Fa.e)(this, AR)[AR]("fK"), (0, Fa.e)(this, MR)[MR].stop(), this.deps.core.xne(0), (0, Fa.e)(this, cR)[cR](), (0, Fa.e)(this, ka)[ka] || ((0, Fa.e)(this, sa)[sa] = null, this.deps.unload())
    }

    function OR() {
      (0, Fa.e)(this, FR)[FR]((ee => {
        ee.free()
      })), (0, Fa.e)(this, ba)[ba] = null, (0, Fa.e)(this, da)[da] = null, (0, Fa.e)(this, lR)[lR] = null
    }

    function XR() {
      var ee;
      const Qe = this.deps.coreBuffer();
      return (null === (ee = (0, Fa.e)(this, QR)[QR]) || void 0 === ee ? void 0 : ee.buffer) !== Qe && ((0, Fa.e)(this, QR)[QR] = new Uint8Array(Qe)), (0, Fa.e)(this, QR)[QR]
    }

    function xR() {
      var ee;
      const Qe = this.deps.coreBuffer();
      return (null === (ee = (0, Fa.e)(this, jR)[jR]) || void 0 === ee ? void 0 : ee.buffer) !== Qe && ((0, Fa.e)(this, jR)[jR] = new Uint32Array(Qe, 0, Qe.byteLength >>> 2)), (0, Fa.e)(this, jR)[jR]
    }

    function ER(ee) {
      var Qe;
      const je = ee.buffer;
      return (null === (Qe = (0, Fa.e)(this, lR)[lR]) || void 0 === Qe ? void 0 : Qe.buffer) !== je && ((0, Fa.e)(this, lR)[lR] = new Uint8Array(je)), (0, Fa.e)(this, lR)[lR]
    }
    async function VR(ee) {
      await this.deps.staleOr(ee, (() => {
        this.deps.failed(ya)
      }))
    }

    function uR(ee) {
      const Qe = (0, Fa.e)(this, ba)[ba],
        je = (0, Fa.e)(this, da)[da];
      if (Qe && je) return (0, Fa.e)(this, gR)[gR]((() => ee(Qe, je)))
    }

    function ZR(ee) {
      if (!(0, Fa.e)(this, ka)[ka]) try {
        return ee()
      } catch (Qe) {
        if (!(0, Fa.e)(this, tR)[tR](Qe)) throw Qe;
        return
      }
    }

    function DR(ee) {
      return ee instanceof WebAssembly.RuntimeError && ((0, Fa.e)(this, ka)[ka] = !0, (0, Fa.e)(this, ba)[ba] = null, (0, Fa.e)(this, da)[da] = null, (0, Fa.e)(this, lR)[lR] = null, (0, Fa.e)(this, sa)[sa] = null, (0, Fa.e)(this, Da)[Da] = null, (0, Fa.e)(this, AR)[AR]("trapped"), this.deps.core.xne(0), (0, Fa.e)(this, MR)[MR].stop(), this.deps.crash(this.deps.markTrapped(ee)), this.deps.failed(Ia), !0)
    }
    var en = je(42643);
    const Qn = new Map([
      ["skyblock", () => je.e(66).then((() => je(42639)))]
    ]);

    function jn(ee) {
      const Qe = Qn.get(ee);
      return Qe ? Qe().then((() => {
        const Qe = (0, en.c)(ee);
        if (!Qe) throw new Error(`${ee}'s replay hook module registered no hook`);
        return Qe
      })) : null
    }
    class Mn {
      constructor(ee) {
        this.deps = ee, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ee) {
        if (this.pending.clear(), ee === this.game && null !== this.hook) return void(this.all = !0);
        const Qe = ++this.generation;
        this.game = ee, this.hook = null, this.all = !1;
        const je = this.deps.loadHook(ee);
        null === je || void 0 === je || je.then((ee => {
          Qe === this.generation && (this.hook = ee, this.all = !0)
        }), (ee => {
          Qe === this.generation && this.deps.onError(ee)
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
          hook: Qe
        } = this;
        if (null === Qe || !ee || !this.all && 0 === this.pending.size) return;
        const je = this.deps.cmd();
        if (null === je) return;
        const {
          api: le
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ee,
            count: Qe
          } = Ml(le, this.ids);
          this.ids = ee;
          for (let je = 0; je < Qe; je++) this.pending.set(ee[je], !0)
        }
        const Me = this.ids = al(this.ids, this.pending.size);
        let ae = 0;
        for (const re of this.pending.keys()) Me[ae++] = re;
        const Re = [],
          ne = Rl(le, Me, ae, ((ee, Qe) => {
            null !== Qe && Re.push({
              serverId: ee,
              info: Qe,
              spawned: !0 === this.pending.get(ee)
            })
          }));
        if (ne) {
          this.pending.clear();
          for (const {
              serverId: ee,
              info: le,
              spawned: Me
            }
            of Re) try {
            Qe(le, {
              setFacingTolerance: Qe => {
                null === Qe && Me || gj(je, ee, Qe) || this.pending.set(ee, Me)
              }
            })
          } catch (Ye) {
            this.deps.onError(Ye)
          }
        }
      }
    }
    var an = (0, ga.e)("bindings"),
      Rn = (0, ga.e)("module"),
      nn = (0, ga.e)("memory"),
      Yn = (0, ga.e)("trapped"),
      rn = (0, ga.e)("generation"),
      Kn = (0, ga.e)("loading"),
      An = (0, ga.e)("lend"),
      wn = (0, ga.e)("givenUp"),
      fn = (0, ga.e)("afterSave"),
      Nn = (0, ga.e)("opens"),
      Pn = (0, ga.e)("saveAskedAt"),
      mn = (0, ga.e)("unload"),
      pn = (0, ga.e)("dropModule"),
      cn = (0, ga.e)("loadFailed"),
      vn = (0, ga.e)("saveReadsBody"),
      Sn = (0, ga.e)("command"),
      hn = (0, ga.e)("call"),
      Gn = (0, ga.e)("guard"),
      Fn = (0, ga.e)("trapOn");
    class gn {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, Fn, {
          value: Jn
        }), Object.defineProperty(this, Gn, {
          value: qn
        }), Object.defineProperty(this, hn, {
          value: Un
        }), Object.defineProperty(this, Sn, {
          value: Tn
        }), Object.defineProperty(this, vn, {
          get: Ln,
          set: void 0
        }), Object.defineProperty(this, cn, {
          value: zn
        }), Object.defineProperty(this, pn, {
          value: Bn
        }), Object.defineProperty(this, mn, {
          value: tn
        }), Object.defineProperty(this, an, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Kn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, An, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Pn, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Fa.e)(this, Rn)[Rn] && null === (0, Fa.e)(this, fn)[fn]
      }
      async open(ee, Qe) {
        if ((0, Fa.e)(this, Yn)[Yn]) return ie.bd.ModuleTrap;
        let je = (0, Fa.e)(this, an)[an];
        if (!je) {
          const ee = (0, Fa.e)(this, rn)[rn];
          (0, Fa.e)(this, Kn)[Kn]++;
          try {
            je = await this.deps.load()
          } catch (Me) {
            return (0, Fa.e)(this, Kn)[Kn]--, ee !== (0, Fa.e)(this, rn)[rn] ? "stopped" : (0, Fa.e)(this, cn)[cn](Me, Qe)
          }
          if ((0, Fa.e)(this, Kn)[Kn]--, ee !== (0, Fa.e)(this, rn)[rn]) return (0, Fa.e)(this, an)[an] || 0 !== (0, Fa.e)(this, Kn)[Kn] || (0, Fa.e)(this, Yn)[Yn] || this.deps.unload(), "stopped";
          if ((0, Fa.e)(this, Yn)[Yn]) return ie.bd.ModuleTrap;
          const le = je.lYe(),
            ae = this.deps.core.MYe();
          if (le !== ae) return (0, Fa.e)(this, cn)[cn](new Error(`replay port version ${le}, the core's ${ae}`), Qe);
          (0, Fa.e)(this, an)[an] = je
        }
        if (!(0, Fa.e)(this, Rn)[Rn]) {
          const ee = je;
          if (!(0, Fa.e)(this, Gn)[Gn]((() => {
              (0, Fa.e)(this, Rn)[Rn] = new ee.fre, (0, Fa.e)(this, nn)[nn] = ee.Nre()
            }))) return ie.bd.ModuleTrap
        }
        let le = !1;
        return (0, Fa.e)(this, hn)[hn](((Qe, je) => {
          null !== (0, Fa.e)(this, fn)[fn] && Qe.step(0, 0);
          const Me = Qe.stage(ee.length);
          0 !== Me && (new Uint8Array(je.buffer, Me, ee.length).set(ee), Qe.open(), (0, Fa.e)(this, wn)[wn] = (0, Fa.e)(this, An)[An], (0, Fa.e)(this, fn)[fn] = null, (0, Fa.e)(this, Nn)[Nn]++, le = !0)
        })) ? le ? "opening" : ie.bd.TooLarge : ie.bd.ModuleTrap
      }
      beforeFrame(ee) {
        const Qe = (0, Fa.e)(this, Rn)[Rn],
          je = (0, Fa.e)(this, nn)[nn];
        if (!Qe || !je || null !== (0, Fa.e)(this, fn)[fn]) return;
        const {
          core: le
        } = this.deps, Me = le.QYe(ee);
        if (Me < 0) return;
        const ae = Math.floor(Me);
        let Re, ne;
        try {
          Re = Qe.step(ae, Me - ae), ne = Qe.rre()
        } catch (re) {
          return void(0, Fa.e)(this, Fn)[Fn](re)
        }
        const Ye = le.Xne(1, Re);
        if (0 === Ye) {
          const ee = (0, Fa.e)(this, hn)[hn]((ee => {
            ee.close()
          }));
          if (!ee) return;
          return (0, Fa.e)(this, vn)[vn] ? (0, Fa.e)(this, fn)[fn] = "drop" : (0, Fa.e)(this, pn)[pn](), void le.eYe(ie.bd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Ye, Re).set(new Uint8Array(je.buffer, ne, Re))
      }
      play() {
        (0, Fa.e)(this, Sn)[Sn]((ee => {
          ee.play()
        }))
      }
      pause() {
        (0, Fa.e)(this, Sn)[Sn]((ee => {
          ee.pause()
        }))
      }
      seek(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Fa.e)(this, Sn)[Sn]((je => {
          je.seek(ee, Qe)
        }))
      }
      setMark(ee, Qe) {
        return (0, Fa.e)(this, Sn)[Sn]((je => {
          je.mre(ee, Qe)
        }))
      }
      addKeyframe(ee, Qe) {
        return (0, Fa.e)(this, Sn)[Sn]((je => {
          je.cre(ee[0], ee[1], ee[2], Qe[0], Qe[1], Qe[2])
        }))
      }
      setKeyframe(ee, Qe) {
        return (0, Fa.e)(this, Sn)[Sn]((je => {
          je.vre(ee, Qe)
        }))
      }
      moveKeyframe(ee, Qe) {
        return (0, Fa.e)(this, Sn)[Sn]((je => {
          je.Sre(ee, Qe)
        }))
      }
      deleteKeyframes(ee, Qe) {
        return (0, Fa.e)(this, Sn)[Sn]((je => {
          je.hre(ee, Qe)
        }))
      }
      crop(ee, Qe) {
        return null === (0, Fa.e)(this, An)[An] && (0, Fa.e)(this, Sn)[Sn]((je => {
          je.crop(ee, Qe)
        }))
      }
      beginSave() {
        const ee = (0, Fa.e)(this, Pn)[Pn];
        if ((0, Fa.e)(this, Pn)[Pn] = null, null !== ee && ee !== (0, Fa.e)(this, Nn)[Nn]) return null;
        let Qe = 0,
          je = null;
        if ((0, Fa.e)(this, hn)[hn](((ee, le) => {
            Qe = ee.save(), 0 !== Qe && (je = new Uint8Array(le.buffer, ee.Gre(), ee.Fre()).slice())
          })), 0 === Qe || !je) return null;
        const le = {
          headLen: Qe,
          editState: je,
          givenUp: () => (0, Fa.e)(this, wn)[wn] === le,
          head: (ee, Qe) => {
            if ((0, Fa.e)(this, An)[An] !== le || !(0, Fa.e)(this, vn)[vn]) return null;
            let je = null;
            return (0, Fa.e)(this, hn)[hn](((le, Me) => {
              const ae = le.gre();
              0 !== ae && ee >= 0 && Qe >= 0 && ee + Qe <= ae && (je = new Uint8Array(Me.buffer, le.Bre() + ee, Qe))
            })), je
          },
          end: () => {
            if ((0, Fa.e)(this, An)[An] !== le) return;
            (0, Fa.e)(this, An)[An] = null, (0, Fa.e)(this, wn)[wn] = null, (0, Fa.e)(this, hn)[hn]((ee => {
              ee.zre()
            }));
            const ee = (0, Fa.e)(this, fn)[fn];
            (0, Fa.e)(this, fn)[fn] = null, "unload" === ee ? (0, Fa.e)(this, mn)[mn]() : "drop" === ee && (0, Fa.e)(this, pn)[pn]()
          }
        };
        return (0, Fa.e)(this, An)[An] = le, le
      }
      askSave() {
        (0, Fa.e)(this, Pn)[Pn] = (0, Fa.e)(this, Nn)[Nn]
      }
      setSpeed(ee) {
        (0, Fa.e)(this, Sn)[Sn]((Qe => {
          Qe.Lre(ee)
        }))
      }
      setCameraMode(ee) {
        (0, Fa.e)(this, Sn)[Sn]((Qe => {
          Qe.Tre(ee)
        }))
      }
      close() {
        (0, Fa.e)(this, Sn)[Sn]((ee => {
          ee.close()
        }))
      }
      stop() {
        (0, Fa.e)(this, rn)[rn]++, (0, Fa.e)(this, vn)[vn] && ((0, Fa.e)(this, hn)[hn]((ee => {
          ee.close()
        })), (0, Fa.e)(this, Rn)[Rn]) ? (0, Fa.e)(this, fn)[fn] = "unload" : (0, Fa.e)(this, mn)[mn]()
      }
    }

    function tn() {
      (0, Fa.e)(this, pn)[pn](), (0, Fa.e)(this, Yn)[Yn] || ((0, Fa.e)(this, an)[an] = null, this.deps.unload())
    }

    function Bn() {
      (0, Fa.e)(this, hn)[hn]((ee => {
        ee.free()
      })), (0, Fa.e)(this, Rn)[Rn] = null, (0, Fa.e)(this, nn)[nn] = null
    }
    async function zn(ee, Qe) {
      return await this.deps.staleOr(ee, (() => {}), {
        beforeReload: Qe
      }) ? "reloading" : ie.bd.ModuleLoad
    }

    function Ln() {
      return null !== (0, Fa.e)(this, An)[An] && (0, Fa.e)(this, wn)[wn] !== (0, Fa.e)(this, An)[An]
    }

    function Tn(ee) {
      return null === (0, Fa.e)(this, fn)[fn] && (0, Fa.e)(this, hn)[hn](ee)
    }

    function Un(ee) {
      const Qe = (0, Fa.e)(this, Rn)[Rn],
        je = (0, Fa.e)(this, nn)[nn];
      return !(!Qe || !je) && (0, Fa.e)(this, Gn)[Gn]((() => {
        ee(Qe, je)
      }))
    }

    function qn(ee) {
      if ((0, Fa.e)(this, Yn)[Yn]) return !1;
      try {
        return ee(), !0
      } catch (Qe) {
        return (0, Fa.e)(this, Fn)[Fn](Qe), !1
      }
    }

    function Jn(ee) {
      if (!(ee instanceof WebAssembly.RuntimeError)) throw ee;
      (0, Fa.e)(this, Yn)[Yn] = !0, (0, Fa.e)(this, Rn)[Rn] = null, (0, Fa.e)(this, nn)[nn] = null, (0, Fa.e)(this, an)[an] = null, this.deps.crash(this.deps.markTrapped(ee)), this.deps.core.eYe(ie.bd.ModuleTrap)
    }
    var Wn = je(8492),
      Cn = je(45306);
    const yn = "[bloxd-wasm-client]";
    const In = String(Qa);

    function Hn(ee) {
      return null === ee || ee === In ? void 0 : ee
    }

    function sn(ee) {
      var Qe, je, le, Me, ae, ne, Ye;
      switch (ee.what) {
        case ie.kd.FlyingText: {
          let Qe;
          try {
            Qe = JSON.parse(ee.contentJson)
          } catch (re) {
            return void console.warn(`${yn} a replay's flying text isn't JSON`, re)
          }
          Re.i.iK("forceFlyingMiddleMessage", {
            content: Qe,
            Re: ee.Re,
            angle: ee.angle,
            ne: ee.ne
          });
          break
        }
        case ie.kd.PlayerKilled:
          (0, Cn.e)({
            kind: "killed",
            body: {
              deadEId: null !== (Qe = Hn(ee.dead)) && void 0 !== Qe ? Qe : "",
              killerEId: Hn(ee.killer),
              withItem: null !== (je = ee.withItem) && void 0 !== je ? je : "",
              killstreak: ee.killstreak
            }
          });
          break;
        case ie.kd.Killfeed:
          (0, Cn.e)({
            kind: "custom",
            body: {
              killer: {
                eId: Hn(ee.killerId),
                name: null !== (le = ee.killerName) && void 0 !== le ? le : void 0,
                colour: null !== (Me = ee.killerColour) && void 0 !== Me ? Me : void 0
              },
              victim: {
                eId: Hn(ee.victimId),
                name: null !== (ae = ee.victimName) && void 0 !== ae ? ae : void 0,
                colour: null !== (ne = ee.victimColour) && void 0 !== ne ? ne : void 0
              },
              withItem: null !== (Ye = ee.withItem) && void 0 !== Ye ? Ye : ""
            }
          })
      }
    }
    const bn = "[bloxd-wasm-client]";

    function dn(ee) {
      if (void 0 === ee || null === ee || "" === ee) return null;
      const Qe = Number(ee);
      return Number.isInteger(Qe) && Qe > Qa && Qe <= 2147483647 ? Qe : null
    }

    function kn(ee) {
      return {
        id: dn(ee.eId),
        name: "string" === typeof ee.name ? ee.name : null,
        colour: "string" === typeof ee.colour ? ee.colour : null
      }
    }

    function On(ee) {
      const Qe = (0, Ka.g)(il.cc.PlayerKilled, (Qe => {
          var je, le;
          const Me = (0, oa.g)(Qe);
          if (!(0, oa.b)(Me)) return;
          const {
            deadEId: ae,
            killerEId: Re,
            withItem: ne,
            killstreak: Ye
          } = Me;
          ee.recordPlayerKilled(null !== (je = dn(ae)) && void 0 !== je ? je : Qa, null !== (le = dn(Re)) && void 0 !== le ? le : Qa, "number" === typeof Ye ? Ye : 0, "string" === typeof ne ? ne : "")
        })),
        je = (0, Ka.g)(il.cc.CustomKillfeed, (Qe => {
          const je = (0, oa.g)(Qe);
          if (!(0, oa.b)(je) || !(0, oa.b)(je.killer) || !(0, oa.b)(je.victim)) return;
          const {
            killer: le,
            victim: Me,
            withItem: ae
          } = je;
          ee.recordKillfeed(kn(le), kn(Me), "string" === typeof ae ? ae : null)
        }));
      return () => {
        Qe(), je()
      }
    }

    function Xn(ee) {
      let Qe = null;
      const je = () => {
        const {
          enableClipping: je,
          clipDurationSeconds: Me
        } = le.d.get("clientEscMenuOptions"), ae = `${je}:${Me}`;
        ae !== Qe && (Qe = ae, ee.recorder.setPrefs(je, Me))
      };
      return je(), (0, Re.k)("appManagerUpdated|clientEscMenuOptions", je)
    }
    const xn = "replayModule",
      En = "recorderModule",
      Vn = 64 << 20;

    function un(ee, Qe, je) {
      return function() {
        return ee.isStopped ? je : Qe(...arguments)
      }
    }
    const Zn = {
      open: () => Promise.reject(new Error(OM.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Dn() {
      return je.e(86).then((() => je(68181)))
    }

    function eY(ee) {
      (0, OM.h)({
        text: ee,
        type: "Error"
      })
    }
    class QY {
      constructor(ee) {
        this.deps = ee, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Qe,
          api: le,
          core: Me
        } = ee, ae = () => ee.memory().buffer, Re = () => Qe.isStopped ? null : Qe.rings.cmd, ne = un(Qe, ((ee, Qe) => Me.Xne(ee, Qe)), 0), Ye = () => Me.MYe();
        let re = null;
        this.replay = new gn({
          core: {
            QYe: un(Qe, (ee => Me.QYe(ee)), -1),
            Xne: ne,
            MYe: Ye,
            eYe: un(Qe, (ee => {
              Me.eYe(ee)
            }), void 0)
          },
          coreBuffer: ae,
          load: async () => (re = await je.e(87).then((() => je(68194))), re.loadReplayModule()),
          unload: () => {
            var ee;
            null === (ee = re) || void 0 === ee || ee.unloadReplayModule()
          },
          markTrapped: ee => re ? re.markReplayTrapped(ee) : new Error(String(ee)),
          staleOr: (Qe, je, le) => ee.staleOr(xn, Qe, je, le),
          crash: Qe => {
            ee.reportFault(xn, Qe)
          }
        });
        let oe = null;
        this.recorder = new BR({
          core: {
            xne: un(Qe, (ee => Me.xne(ee)), 0),
            Ene: un(Qe, (ee => Me.Ene(ee)), 0),
            Xne: ne,
            MYe: Ye
          },
          coreCommand: (ee, Qe) => {
            var je, le;
            return null !== (je = null === (le = Re()) || void 0 === le ? void 0 : le.writeCmd(ee, 0, Qe)) && void 0 !== je && je
          },
          coreBuffer: ae,
          load: async () => (oe = await Dn(), oe.loadRecorderModule()),
          prefetch: () => {
            Dn().then((ee => ee.prefetchRecorderModule())).catch((ee => {
              console.warn(`${bn} the recorder module didn't prefetch, so a save loads it:`, ee)
            }))
          },
          unload: () => {
            var ee;
            null === (ee = oe) || void 0 === ee || ee.unloadRecorderModule()
          },
          markTrapped: ee => oe ? oe.markRecorderTrapped(ee) : new Error(String(ee)),
          memoryBytes: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = oe) || void 0 === Qe ? void 0 : Qe.recorderMemoryBytes()) && void 0 !== ee ? ee : 0
          },
          staleOr: (Qe, je) => ee.staleOr(En, Qe, je),
          crash: Qe => {
            ee.reportFault(En, Qe)
          },
          allowed: () => !0 === ee.options.get("canRecordReplays"),
          failed: ee => {
            this.runtime.recorder.stopped(), eY(ee)
          },
          events: (ee, Qe) => {
            this.runtime.recorderEvents(ee, Qe)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: eY,
          unixNow: () => Date.now()
        });
        const Ke = new ea({
          core: {
            pYe: un(Qe, (ee => Me.pYe(ee)), 0),
            Zne: un(Qe, (() => {
              Me.Zne()
            }), void 0),
            fP: un(Qe, (() => Me.fP()), 0),
            jYe: un(Qe, (() => Me.jYe()), 0)
          },
          buffer: ae,
          apiView: () => le.apiView,
          cmd: Re,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Mn({
          api: le,
          cmd: Re,
          loadHook: jn,
          onError: ee => {
            console.warn(`${bn} the recorded game's replay hooks:`, ee)
          }
        });
        const ie = new ra({
          client: Ke,
          buffer: ae,
          setHoldDraws: ee => {
            Qe.setHoldDraws(ee)
          },
          notify: OM.h,
          onRecorderState: () => {
            var ee;
            null === (ee = (0, xM.d)()) || void 0 === ee || ee.recorderChanged()
          },
          onViewerChange: () => {
            var ee;
            null === (ee = (0, xM.d)()) || void 0 === ee || ee.viewerChanged()
          },
          onReplayOption: Qe => {
            ! function(ee, Qe) {
              var je, le;
              const Me = il.rb[Qe.key];
              if (void 0 === Me) return;
              let ae = null !== (je = Qe.value) && void 0 !== je ? je : JSON.parse(JSON.stringify(null !== (le = Wn.d[Me]) && void 0 !== le ? le : null));
              if (null !== Qe.value && Qe.key < il.Rb.Environment && "string" === typeof ae) try {
                ae = JSON.parse(ae)
              } catch (Re) {
                return void console.warn(`${yn} a replay's ${Me} isn't JSON`, Re)
              }
              ee.applyNewClientOptions({
                [Me]: ae
              })
            }(ee.options, Qe)
          },
          onReplayUiEvent: sn,
          onReplayOpened: Qe => {
            this.entityHooks.opened((0, te.dc)(Qe)), ee.replayShaderPack(Qe)
          },
          meshPending: () => {
            var ee, je;
            return null !== (ee = null === (je = Qe.lastHeader) || void 0 === je ? void 0 : je.renderPending) && void 0 !== ee ? ee : 0
          },
          viewerOpen: XM.d,
          download: ee => {
            (0, dM.m)(ee)
          },
          canDownload: dM.i
        });
        this.runtime = ie, le.replay = ie.sink, (0, xM.p)(ie);
        const Ae = new wa({
          live: () => {
            var ee;
            return !Qe.isStopped && !0 === (null === (ee = ie.currentViewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          cmd: Re,
          dragScale: ha
        });
        this.freecam = Ae, (0, xM.m)(Ae), this.recordedOptions = function(ee, Qe) {
          const je = il.rb,
            le = je.map(((je, le) => Qe.subscribe(je, (Qe => {
              ee.setOption(le, Qe)
            }))));
          return {
            sendAll() {
              ee.setAllOptions(je.map((ee => Qe.get(ee))))
            },
            stop() {
              for (const ee of le) ee()
            }
          }
        }(ie.recorder, ee.options), this.stops = [(0, Sl.q)((ee => {
          Ae.flush();
          try {
            this.replay.beforeFrame(ee)
          } catch (Qe) {
            this.deps.reportFault("replayFrame", Qe)
          }
        })), (0, Sl.E)(((ee, Qe) => {
          try {
            this.recorder.afterFrame(), Qe && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (je) {
            this.deps.reportFault("recorderFrame", je)
          }
          try {
            ie.afterFrame(ee)
          } catch (je) {
            this.deps.reportFault("replayRuntime", je)
          }
        })), Xn(ie), () => {
          this.recordedOptions.stop()
        }, On(ie.recorder), (0, ia.i)((ee => {
          let {
            action: Qe,
            down: je
          } = ee;
          var le;
          je && (null === (le = (0, xM.d)()) || void 0 === le || le.keyDown(Qe))
        }))];
        const we = () => {
          const ee = ie.currentViewer;
          return !0 === (null === ee || void 0 === ee ? void 0 : ee.isOpen) ? ee : null
        };
        (0, kM.f)({
          open: (ee, Qe) => this.open(ee, Qe),
          replayKey: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = we()) || void 0 === Qe ? void 0 : Qe.id) && void 0 !== ee ? ee : null
          },
          maxBytes: Vn,
          saveRefusal: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = we()) || void 0 === Qe ? void 0 : Qe.saveRefusal) && void 0 !== ee ? ee : null
          },
          encode: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = we()) || void 0 === Qe ? void 0 : Qe.save()) && void 0 !== ee ? ee : Promise.resolve(null)
          },
          fileHandle: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = ie.currentViewer) || void 0 === Qe ? void 0 : Qe.fileHandle) && void 0 !== ee ? ee : null
          },
          markSaved: (ee, Qe) => {
            var je;
            null === (je = ie.currentViewer) || void 0 === je || je.markSaved(ee, Qe)
          }
        })
      }
      netEvent(ee) {
        if ("connection" === ee.type)
          if (ee.phase === ie.D.Activated) {
            this.activeConn = ee.conn;
            const Qe = this.deps.sessionInfo(ee.conn);
            null !== Qe && (this.runtime.activated({
              lobbyType: (0, Be.v)(Qe.lobbyName),
              gameNameWithVariation: Qe.gameNameWithVariation,
              lobbyName: Qe.lobbyName
            }), this.recordedOptions.sendAll())
          } else ee.phase !== ie.D.Left && ee.phase !== ie.D.Closed || ee.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ee of this.stops) ee();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, xM.i)() === this.runtime && (0, xM.p)(null), (0, xM.f)() === this.freecam && (0, xM.m)(null), (0, kM.f)(Zn), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ee, Qe) {
        const {
          running: je
        } = this.deps;
        if (je.isStopped) throw new Error(OM.e.coreStopped.text);
        if (ee.byteLength > Vn) throw new Error(OM.e.cantOpen.text);
        let le;
        try {
          le = await async function(ee) {
            const Qe = await ee.loadViewer();
            return Qe.inPlayback || (0, Sl.Q)().leaveGame(null), Qe
          }(this.runtime)
        } catch (Me) {
          throw console.warn(`${bn} the replay viewer didn't load`, Me), new Error(OM.e.viewerLoadFailed.text)
        }
        if (je.isStopped) throw new Error(OM.e.coreStopped.text);
        await le.open(ee, Qe)
      }
    }
    var jY = je(39457),
      lY = je(39552),
      MY = je(45229),
      aY = je(45266),
      RY = je(3003);
    const nY = [1e3, 3e3, 9e3];
    class YY {
      constructor(ee) {
        this.host = ee, this.sets = new Map, this.table = [], this.generation = 0, this.sw = !1
      }
      onEvent(ee) {
        const Qe = function(ee) {
          if (ee.byteLength !== ie.ud) return null;
          const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
          return {
            want: Qe.getUint16(0, !0),
            release: Qe.getUint16(2, !0)
          }
        }(ee);
        Qe && !this.sw && (Qe.release !== ie.wd && this.release(Qe.release), Qe.want !== ie.wd && this.want(Qe.want))
      }
      reset(ee) {
        if (!this.sw) {
          for (const [ee, Qe] of this.sets) "ready" === Qe.state && this.releaseAll(Qe.distinct), this.sets.delete(ee);
          this.table = ee, this.generation++
        }
      }
      dispose() {
        if (this.sw) return;
        this.sw = !0, this.generation++, this.table = [];
        const ee = [...this.sets.values()];
        this.sets.clear();
        let Qe = null;
        for (const le of ee)
          for (const ee of "ready" === le.state ? le.distinct : []) try {
            this.host.ene(ee)
          } catch (je) {
            Qe ??= {
              error: je
            }
          }
        if (Qe) throw Qe.error
      }
      isReady(ee) {
        var Qe;
        return "ready" === (null === (Qe = this.sets.get(ee)) || void 0 === Qe ? void 0 : Qe.state)
      }
      want(ee) {
        const Qe = this.sets.get(ee);
        if ("loading" === (null === Qe || void 0 === Qe ? void 0 : Qe.state)) return Qe.wanted = !0, void this.capAnswer(ee, Qe);
        if ("ready" === (null === Qe || void 0 === Qe ? void 0 : Qe.state)) return void this.host.sendReady(oY(ee, Qe.images, Qe.size));
        const je = this.table[ee];
        if (!je || 1 !== je.urls.length && je.urls.length !== il._b.CubeFaces) return this.host.sendReady(KY(ee)), void this.host.onLoadFailed(ee, "", new Error(`no image set ${ee}`));
        const le = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ee, le), this.load(ee, je, le, this.generation, 0), this.capAnswer(ee, le)
      }
      capAnswer(ee, Qe) {
        this.host.wait(4e3, (() => {
          this.sets.get(ee) === Qe && Qe.wanted && this.host.sendReady(KY(ee))
        }))
      }
      load(ee, Qe, je, le, Me) {
        const ae = [...new Set(Qe.urls)];
        Promise.allSettled(ae.map((ee => this.host.loadImage(ee, Qe.orientation)))).then((Re => {
          const ne = Re.flatMap((ee => "fulfilled" === ee.status ? [ee.value] : [])),
            Ye = le === this.generation && this.sets.get(ee) === je,
            re = Re.findIndex((ee => "rejected" === ee.status));
          if (!Ye || !je.wanted) return this.sw ? void this.releaseAfterDispose(ne.map(rY)) : (this.releaseAll(ne.map(rY)), void(Ye && this.sets.delete(ee)));
          re < 0 ? this.loaded(ee, Qe, ae, ne) : (this.releaseAll(ne.map(rY)), this.host.sendReady(KY(ee)), Me < nY.length ? this.host.wait(nY[Me], (() => {
            le === this.generation && this.sets.get(ee) === je && (je.wanted ? this.load(ee, Qe, je, le, Me + 1) : this.sets.delete(ee))
          })) : (this.sets.delete(ee), this.host.onLoadFailed(ee, ae[re], Re[re].reason)))
        }))
      }
      loaded(ee, Qe, je, le) {
        const [Me] = le, ae = [Me.width, Me.height], Re = le.every((ee => ee.width === ae[0] && ee.height === ae[1])), ne = Qe.urls.length === il._b.CubeFaces;
        if (!Re || ae[0] <= 0 || ae[1] <= 0 || ae[0] > 65535 || ae[1] > 65535 || ne && ae[0] !== ae[1]) {
          this.releaseAll(le.map(rY)), this.sets.delete(ee), this.host.sendReady(KY(ee));
          const je = le.map((ee => `${ee.width}x${ee.height}`));
          return void this.host.onLoadFailed(ee, Qe.urls[0], new Error(`set ${ee}'s images can't make its texture: ${je.join(", ")}`))
        }
        const Ye = Qe.urls.map((ee => le[je.indexOf(ee)].id)),
          re = le.map(rY);
        this.sets.set(ee, {
          state: "ready",
          images: Ye,
          distinct: re,
          size: ae
        }), this.host.sendReady(oY(ee, Ye, ae))
      }
      release(ee) {
        const Qe = this.sets.get(ee);
        "loading" === (null === Qe || void 0 === Qe ? void 0 : Qe.state) ? Qe.wanted = !1: "ready" === (null === Qe || void 0 === Qe ? void 0 : Qe.state) && (this.releaseAll(Qe.distinct), this.sets.delete(ee))
      }
      releaseAll(ee) {
        for (const Qe of ee) this.host.ene(Qe)
      }
      releaseAfterDispose(ee) {
        for (const Qe of ee) try {
          this.host.ene(Qe)
        } catch {}
      }
    }

    function rY(ee) {
      return ee.id
    }

    function oY(ee, Qe, je) {
      const le = new Uint8Array(il._b.SkyImagesReadyBytes),
        Me = new DataView(le.buffer);
      return Me.setUint16(0, ee, !0), Me.setUint16(2, Qe.length, !0), Me.setUint16(4, je[0], !0), Me.setUint16(6, je[1], !0), Qe.slice(0, il._b.CubeFaces).forEach(((ee, Qe) => {
        Me.setUint32(8 + 4 * Qe, ee, !0)
      })), le
    }

    function KY(ee) {
      const Qe = new Uint8Array(il._b.SkyImagesReadyBytes),
        je = new DataView(Qe.buffer);
      return je.setUint16(0, ee, !0), je.setUint16(2, il._b.Failed, !0), Qe
    }
    let iY = Promise.resolve();
    async function AY(ee, Qe) {
      let je;
      try {
        je = await (0, RY.H)(ee)
      } catch (ae) {
        throw new MY.d("fetch", ee, {
          cause: ae
        })
      }
      const le = iY.then((() => async function(ee, Qe) {
        const je = new Blob([ee.slice()]);
        let le = await createImageBitmap(je, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Qe
        });
        const Me = 1024 / Math.max(le.width, le.height);
        if (Me < 1) {
          const ee = le;
          try {
            le = await createImageBitmap(ee, {
              resizeWidth: Math.max(1, Math.round(ee.width * Me)),
              resizeHeight: Math.max(1, Math.round(ee.height * Me)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ee.close()
          }
        }
        return le
      }(je, Qe)));
      let Me;
      iY = le.catch((() => {}));
      try {
        Me = await le
      } catch (ae) {
        throw new MY.d("decode", ee, {
          cause: ae
        })
      }
      return {
        id: (0, MY.l)(Me),
        width: Me.width,
        height: Me.height
      }
    }
    var wY = je(2740),
      fY = je(36826),
      NY = je(43250);
    const PY = wY.e.length,
      mY = new Set([...wY.e, "earth"]);

    function pY(ee) {
      const Qe = [],
        je = [],
        le = (ee, le) => {
          if ("custom" === le.type) {
            je.push({
              id: ee,
              kind: il._b.KindCustom,
              set: Qe.length,
              earth: null
            });
            const Me = [le.px, le.py, le.pz, le.nx, le.ny, le.nz];
            Qe.push({
              urls: (0, NY.g)(Me),
              orientation: "none"
            })
          } else je.push({
            id: ee,
            kind: il._b.KindEarth,
            set: 0,
            earth: le
          })
        };
      wY.e.forEach(((Qe, je) => {
        var Me;
        le(je, null !== (Me = cY(ee[Qe])) && void 0 !== Me ? Me : fY.l[Qe])
      }));
      const Me = cY(ee.earth);
      "earth" === (null === Me || void 0 === Me ? void 0 : Me.type) && le(PY, Me);
      const ae = new TextEncoder,
        Re = [],
        ne = [];
      for (const [Ae, we] of Object.entries(ee)) {
        const ee = mY.has(Ae) ? null : cY(we);
        if (null === ee) continue;
        const Qe = ae.encode(Ae);
        Qe.length > 255 ? ne.push(`Ignoring texture pack skybox ${Ae}, whose name is over 255 bytes`) : Re.length === il._b.MaxAdded ? ne.push(`Ignoring texture pack skybox ${Ae}, past the ${il._b.MaxAdded} skies a pack can add`) : (Re.push(Qe), le(il._b.AddedId, ee))
      }
      const Ye = Qe.length;
      Qe.push({
        urls: fY.c.map((ee => fY.g + ee)),
        orientation: "none"
      }), Qe.push({
        urls: [fY.h],
        orientation: "flipY"
      }), Qe.push({
        urls: [fY.b],
        orientation: "flipY"
      });
      const re = il._b.SkyTableHeaderBytes + je.length * il._b.SkyTableEntryBytes,
        oe = new Uint8Array(re + Re.reduce(((ee, Qe) => ee + 1 + Qe.length), 0)),
        Ke = new DataView(oe.buffer);
      Ke.setUint16(0, Ye, !0), Ke.setUint16(2, Ye + 1, !0), Ke.setUint16(4, Ye + 2, !0), Ke.setUint16(6, je.length, !0), je.forEach(((ee, Qe) => {
        const je = il._b.SkyTableHeaderBytes + Qe * il._b.SkyTableEntryBytes;
        Ke.setUint16(je, ee.id, !0), Ke.setUint8(je + 2, ee.kind);
        const le = je + 4;
        ee.earth ? function(ee, Qe, je) {
          const le = ee;
          let Me = 0,
            ae = 0;
          for (const [Re, ne] of vY) {
            const ee = le[Re];
            "number" === typeof ee && Number.isFinite(ee) && (Qe.setFloat32(je + 4 * ne, ee, !0), Me |= 1 << ne)
          }
          for (const [Re, ne, Ye] of SY) {
            const ee = le[Re];
            Array.isArray(ee) && 3 === ee.length && ee.every((ee => "number" === typeof ee && Number.isFinite(ee))) && (ee.forEach(((ee, le) => {
              Qe.setFloat32(je + Ye + 4 * le, ee, !0)
            })), Me |= ne)
          }
          hY.forEach(((ee, ae) => {
            let [Re, ne] = ee;
            const Ye = le[Re];
            "number" === typeof Ye && Number.isFinite(Ye) && (Qe.setFloat32(je + il.w.CameraOffsetAt + 4 * ae, Ye, !0), Me |= ne)
          }));
          for (const [Re, ne] of GY) {
            const ee = le[Re];
            null !== ee && void 0 !== ee && (Me |= ne, ee && (ae |= ne >>> 14))
          }
          Qe.setUint32(je + il.w.PresentAt, Me, !0), Qe.setUint8(je + il.w.FlagsAt, ae)
        }(ee.earth, Ke, le) : Ke.setUint16(le, ee.set, !0)
      }));
      let ie = re;
      for (const Ae of Re) oe[ie] = Ae.length, oe.set(Ae, ie + 1), ie += 1 + Ae.length;
      return {
        payload: oe,
        sets: Qe,
        leftOut: ne
      }
    }

    function cY(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Qe = ee;
      if ("earth" === Qe.type) return ee;
      return "custom" === Qe.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ee => {
        const je = Qe[ee];
        return "string" === typeof je && je.length > 0
      })) ? ee : null
    }
    const vY = [
        ["inclination", il.w.Inclination],
        ["turbidity", il.w.Turbidity],
        ["luminance", il.w.Luminance],
        ["rayleigh", il.w.Rayleigh],
        ["mieCoefficient", il.w.MieCoefficient],
        ["mieDirectionalG", il.w.MieDirectionalG],
        ["distance", il.w.Distance],
        ["azimuth", il.w.Azimuth]
      ],
      SY = [
        ["sunPosition", il.w.SunPosition, il.w.SunPositionAt],
        ["up", il.w.Up, il.w.UpAt],
        ["vertexTint", il.w.VertexTint, il.w.VertexTintAt]
      ],
      hY = [
        ["xCameraOffset", il.w.CameraOffsetX],
        ["yCameraOffset", il.w.CameraOffsetY],
        ["zCameraOffset", il.w.CameraOffsetZ]
      ],
      GY = [
        ["useSunPosition", il.w.UseSunPosition],
        ["dithering", il.w.Dithering],
        ["infiniteDistance", il.w.InfiniteDistance]
      ];

    function FY(ee, Qe, je) {
      const le = new tY({
        writeCmd: ee,
        warn: Qe,
        followPack: gY(je, Qe)
      });
      return le.start(), le
    }

    function gY(ee, Qe) {
      return je => {
        let le = () => {};
        const Me = ee((ee => {
          le(), le = () => {}, null !== ee ? le = ee.subscribe((ee => {
            je(function(ee, Qe, je) {
              if ("object" !== typeof ee || null === ee) return null;
              const le = ee.skyBoxes;
              if ("object" !== typeof le || null === le) return null;
              if ("player" === Qe) return le;
              return Object.fromEntries(Object.entries(le).filter((ee => {
                let [Qe, le] = ee;
                return !! function(ee) {
                  if ("object" !== typeof ee || null === ee) return !1;
                  return "earth" === ee.type || Object.entries(ee).every((ee => {
                    let [Qe, je] = ee;
                    return "type" === Qe || ("" === (le = je) || null !== function(ee) {
                      var Qe, je, le;
                      return "string" !== typeof ee ? null : null !== (Qe = null === (je = BY.exec(ee)) || void 0 === je || null === (le = je.groups) || void 0 === le ? void 0 : le.base64) && void 0 !== Qe ? Qe : null
                    }(le));
                    var le
                  }))
                }(le) || (je(`Ignoring texture pack skybox ${Qe}, whose faces are not all data URLs`, null), !1)
              })))
            }(ee.pack, null === ee.gameSource ? "player" : "customGame", Qe))
          })) : je(null)
        }));
        return () => {
          Me(), le()
        }
      }
    }
    class tY {
      constructor(ee) {
        var Qe, je, le;
        this.host = ee, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.sw = !1, this.wait = null !== (Qe = ee.wait) && void 0 !== Qe ? Qe : (ee, Qe) => {
          setTimeout(Qe, ee)
        }, this.loader = new YY({
          loadImage: null !== (je = ee.loadImage) && void 0 !== je ? je : AY,
          ene: null !== (le = ee.ene) && void 0 !== le ? le : MY.r,
          sendReady: ee => {
            this.queue.push({
              kind: il._b.SkyImagesReady,
              payload: ee
            })
          },
          onLoadFailed: (Qe, je, le) => {
            ee.warn(`sky image set ${Qe} (${je}) didn't load: the last sky stays`, le)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(aY.c, (() => {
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
        this.sw = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ee) {
        if (this.sw) return;
        const Qe = pY(ee);
        if (!(this.written && (je = this.written, le = Qe, je.payload.length === le.payload.length && je.payload.every(((ee, Qe) => ee === le.payload[Qe])) && je.sets.length === le.sets.length && je.sets.every(((ee, Qe) => {
            const je = le.sets[Qe];
            return ee.orientation === je.orientation && ee.urls.length === je.urls.length && ee.urls.every(((ee, Qe) => ee === je.urls[Qe]))
          }))))) {
          var je, le;
          for (const ee of Qe.leftOut) this.host.warn(ee, null);
          this.written = Qe, this.loader.reset(Qe.sets), this.queue = this.queue.filter((ee => ee.kind !== il._b.SkyImagesReady)), this.queue.push({
            kind: il._b.SkyTable,
            payload: Qe.payload
          })
        }
      }
    }
    const BY = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var zY = je(3566),
      LY = je(3563),
      TY = je(927),
      UY = je(854),
      qY = je(5016),
      JY = je(5028),
      WY = je(907),
      CY = je(909),
      yY = je(5103),
      IY = je(5135),
      HY = je(5143),
      sY = je(5233),
      bY = je(782),
      dY = je(5225),
      kY = je(5222),
      OY = je(988),
      XY = je(4973),
      xY = je(39820),
      EY = je(1626);
    class VY {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Ka.g)(yl.P, (ee => {
          this.onReply((0, oa.c)(yl.P, ee), performance.now())
        }))
      }
      onFrame(ee, Qe) {
        null === this.id ? this.id = ee : ee !== this.id && (this.id = ee, this.sentMs = document.hidden ? null : Qe)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ee, Qe) {
        ee === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Qe - this.sentMs), (0, EY.i)(this.roundTripMs, Qe), this.sentMs = null)
      }
      take() {
        const ee = this.roundTripMs;
        return this.roundTripMs = null, ee
      }
      stop() {
        this.stopReplies()
      }
    }
    class uY {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ee, Qe, je, le) {
        const Me = ee - this.sampled >>> 0,
          ae = Qe - this.timed >>> 0,
          Re = je - this.frameUs >>> 0,
          ne = this.primed;
        return this.sampled = ee, this.timed = Qe, this.frameUs = je, this.primed = !0, !(!ne || Me > 64 || ae > 64) && (le && Re <= 1e6 * ae && (this.windowTimed += ae, this.windowUs += Re), le && Me > 0)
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
    const ZY = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class DY {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ee, Qe) {
        const je = Math.min(4096, this.count + Qe);
        this.samples.fill(ee, this.count, je), this.count = je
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
        const Qe = this.samples.subarray(0, ee).sort(),
          je = je => Qe[Math.min(ee - 1, Math.floor(je * ee))];
        return {
          lagP50Ms: je(.5),
          lagP90Ms: je(.9)
        }
      }
    }
    class er {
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
          Qe = ee >= 60 ? this.held / ee : null;
        return this.clear(), Qe
      }
    }
    class Qr {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new DY, this.frames = new er
      }
      onFrame(ee, Qe, je) {
        const le = ee.headerWord(il.E.Pacing),
          Me = ee.headerWord(il.E.PacingLagUs),
          ae = (le >>> il.Z.LagsShift) - (this.word >>> il.Z.LagsShift) & il.Z.CountMask,
          Re = ae > 0 ? (Me - this.lagUs >>> 0) / ae / 1e3 : 0,
          ne = this.primed && ae <= 64 && Re <= 6e4;
        this.word = le, this.lagUs = Me, this.primed = !0, Qe && this.atDefault() && (ne && ae > 0 && this.lags.add(Re, ae), "paced" === je ? this.frames.add("held") : "drawn" === je && this.frames.add("drawn"))
      }
      onPeekHeld(ee) {
        ee && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & il.Z.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ee) {
        return ee ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), ZY)
      }
    }
    var jr = je(5094),
      lr = je(37017),
      Mr = je(5110),
      ar = je(45178),
      Rr = je(37012),
      nr = je(5032),
      Yr = je(5116);
    const rr = {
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

    function or(ee) {
      return new Kr(ee)
    }
    class Kr {
      constructor(ee) {
        this.shell = ee, this.tracker = new JY.e, this.gpu = new uY, this.pacing = new Qr, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new VY, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new jr.e(this.tracker, ((ee, Qe, je, le) => {
          this.shell.mainStalled(ee, Qe, je, le)
        }), (ee => this.shell.pC(ee))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, lr.c)(ee.backend, ee.canvas, ee.adapterVendor), this.tracker.start((() => !ee.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, nr.d)("wasm", (() => {
          const {
            n: Qe,
            sampleCount: je
          } = (0, ar.g)();
          return `${ee.backend}, quality steps aim at up to ${Yr.c.target.maxFps} fps, pixel n ${Qe}, msaa ${je}`
        }), (Qe => {
          Qe.setLoadCounts(ee.readLoadCounts), this.frameDebug = Qe
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ee) {
        var Qe;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ee), null === (Qe = this.frameDebug) || void 0 === Qe || Qe.animationFrame()
      }
      sendsWent(ee, Qe, je) {
        this.ping.onFrame(ee.headerWord(il.E.PingSent), Qe), this.sendsStartMs = Qe, this.sendsEndMs = je
      }
      frameRan(ee, Qe, je, le) {
        var Me;
        this.ping.onFrame(ee.headerWord(il.E.PingSent), je);
        const ae = this.tracker;
        this.pacing.onFrame(ee, ae.isSampling(), le);
        const Re = ee.headerWord(il.E.TickUs) / 1e3 + (0, Sl.T)();
        var ne;
        (ae.QG(Re), null === (Me = this.frameDebug) || void 0 === Me || Me.wasmFrame(ee, Qe, je, le, ae.isSampling(), Re), null !== this.game) && (null === (ne = this.frameDebug) || void 0 === ne || ne.inGame());
        const Ye = this.sendsStartMs >= Qe ? this.sendsEndMs - this.sendsStartMs : 0,
          re = Math.max(0, je - Qe - Re - Ye);
        if ("drawn" !== le) return void("paced" === le ? (this.pacedCpuMs += re, this.mainStall.paced()) : "skipped" === le && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Qe), ae.onFrameStart(Qe);
        this.gpu.onFrame(ee.headerWord(il.E.GpuSampled), ee.headerWord(il.E.GpuTimed), ee.headerWord(il.E.GpuFrameUs), ae.isSampling()) && ae.onGpuSampleStarted(), ae.onFrameCpu(re + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Qe)
      }
      framePaced() {
        var ee;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ee = this.frameDebug) || void 0 === ee || ee.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ee of this.timers) clearInterval(ee);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ee = this.shell.joinedGame();
        if (ee !== this.game) {
          const je = null === this.game;
          var Qe;
          if (this.game = ee, null !== ee) null === (Qe = this.frameDebug) || void 0 === Qe || Qe.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, je ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ee
      }
      countFpsFrame(ee) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ee
        }
        this.fpsFrames++;
        const Qe = ee - this.fpsSpanStartMs;
        if (!(Qe < HY.e)) {
          if (!document.hidden) {
            const je = 1e3 * this.fpsFrames / Qe;
            this.firstSpanFps ??= je, this.initialFps = this.firstSpanFps, this.fpsOverTime = je, (0, EY.g)(je, ee)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ee
        }
      }
      flush() {
        const ee = this.followGame(),
          {
            cpuFrameMs: Qe,
            refreshHz: je,
            cpuBottleneck: Me,
            frameIntervalCv: ae,
            ...Re
          } = this.tracker.snapshotAndReset(),
          ne = this.shell.inGame(),
          Ye = ne && this.inGameAtLastFlush,
          re = Ye ? Re : (0, qY.e)(Re),
          oe = this.pacing.snapshotAndReset(Ye);
        if (this.inGameAtLastFlush = ne, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ee || !this.shell.canSend()) return;
        const Ke = performance.now(),
          Ae = (0, IY.y)((0, IY.x)(Ke), this.unsentPage),
          fe = function(ee, Qe, je, Me, ae, Re, ne, Ye) {
            var re, oe, Ke, ie, Ae;
            const we = {},
              {
                canvas: fe
              } = ee,
              Ne = (0, yY.m)({
                refreshHz: Qe.refreshHz,
                msaa: ee.msaa(),
                autoMsaaOff: (0, Rr.e)()
              });
            for (const Pe of (0, LY.e)()) {
              const me = Pe.name;
              let pe;
              if ((0, TY.rb)(me)) pe = (0, IY.e)(me);
              else if ((0, IY.m)(me)) pe = Ye[me];
              else if ((0, yY.p)(me)) pe = Ne[me];
              else switch (me) {
                case "fps":
                  pe = Me;
                  break;
                case "Zn":
                  pe = ae;
                  break;
                case "lY":
                  pe = (0, Mr.E)((0, ar.g)().n);
                  break;
                case "MY":
                  pe = Math.max(fe.width, fe.height);
                  break;
                case "aY":
                  pe = Math.min(fe.width, fe.height);
                  break;
                case "RY":
                  pe = navigator.hardwareConcurrency || null;
                  break;
                case "nY":
                  pe = (0, ma.getWebGpuSupported)();
                  break;
                case "YY":
                  pe = null === ee.fallbackReason ? null : rr[ee.fallbackReason];
                  break;
                case "rY":
                  pe = Qe.cpuFrameMs;
                  break;
                case "oY":
                  pe = Qe.refreshHz;
                  break;
                case "KY":
                  pe = Qe.cpuBottleneck;
                  break;
                case "iY":
                  pe = Qe.frameIntervalCv;
                  break;
                case "AY":
                  pe = Qe.frameMs;
                  break;
                case "wY":
                  pe = Qe.tickMs;
                  break;
                case "cY":
                  pe = Qe.mainBusyShare;
                  break;
                case "vY":
                  pe = Qe.mainProbeDelayMs;
                  break;
                case "fY":
                  pe = Qe.longAnimationFramesPerMin;
                  break;
                case "NY":
                  pe = Qe.longAnimationFrameTimeShare;
                  break;
                case "PY":
                  pe = Qe.longAnimationFrameScriptShare;
                  break;
                case "mY":
                  pe = Qe.framesOver50msPerMin;
                  break;
                case "pY":
                  pe = Qe.framesOver100msPerMin;
                  break;
                case "SY":
                  pe = Qe.gpuPassMs;
                  break;
                case "hY":
                  pe = Qe.gpuSubmitToDoneMs;
                  break;
                case "GY":
                  pe = je.lagP50Ms;
                  break;
                case "FY":
                  pe = je.lagP90Ms;
                  break;
                case "gY":
                  pe = je.heldShare;
                  break;
                case "IY":
                  pe = (0, zY.i)(Re);
                  break;
                case "jY":
                  pe = ne;
                  break;
                case "tY":
                case "BY":
                case "zY":
                case "LY":
                case "TY":
                case "UY":
                case "qY":
                case "JY":
                case "WY":
                case "CY":
                case "yY":
                case "HY":
                case "sY":
                case "bY":
                case "dY":
                  pe = null;
                  break;
                case "Mr":
                  pe = (0, ma.getPlatformType)();
                  break;
                case "ar":
                  pe = (0, ma.getGpuVendor)();
                  break;
                case "Rr":
                  pe = xY.c[ee.backend];
                  break;
                case "nr":
                  pe = (0, bY.c)();
                  break;
                case "Yr":
                  pe = (0, ma.getOperatingSystem)();
                  break;
                case "rr":
                  pe = (0, ma.getTrafficSource)();
                  break;
                case "Kr":
                  pe = null !== (re = le.d.get("gameEntrySource")) && void 0 !== re ? re : UY.l;
                  break;
                case "ir":
                  pe = null !== (oe = Qe.frameLimiter) && void 0 !== oe ? oe : UY.l;
                  break;
                case "Ar":
                  pe = (0, WY.d)();
                  break;
                case "wr":
                  pe = null !== (Ke = (0, CY.e)()) && void 0 !== Ke ? Ke : UY.l;
                  break;
                case "Nr":
                  pe = (0, WY.b)(fe.width, fe.height);
                  break;
                case "Pr":
                  pe = (0, LY.f)(-(new Date).getTimezoneOffset());
                  break;
                case "Gr":
                  pe = null !== (ie = ee.fallbackReason) && void 0 !== ie ? ie : UY.l;
                  break;
                case "tr":
                  pe = "ready";
                  break;
                case "Br":
                  pe = (0, ma.getSoftwareRenderer)();
                  break;
                case "pr":
                  pe = (0, dY.e)();
                  break;
                case "cr":
                  pe = (0, kY.g)().replayState;
                  break;
                case "vr":
                  pe = (0, kY.g)().replaySelection;
                  break;
                case "Sr":
                  pe = null !== ee.shaderPackReach() ? "true" : "false";
                  break;
                case "hr":
                  pe = XY.shaderPackPage.presetLabel(null !== ee.shaderPackReach());
                  break;
                case "zr":
                  pe = null !== (Ae = ee.shaderPackReach()) && void 0 !== Ae && Ae.sceneDepth ? "true" : "false";
                  break;
                case "Lr": {
                  const Qe = ee.shaderPackReach();
                  pe = null !== Qe && void 0 !== Qe && Qe.sunShadow ? "all" : null !== Qe && void 0 !== Qe && Qe.airShadow ? "air" : "none";
                  break
                }
                case "Tr":
                  pe = OY.z;
                  break;
                case "Ir":
                  pe = (0, IY.n)();
                  break;
                case "Hr":
                  pe = sY.c;
                  break;
                case "mr": {
                  const Qe = ee.RN();
                  pe = null === Qe ? UY.l : String(Qe);
                  break
                }
                case "Fr":
                case "gr":
                  pe = UY.l;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${me}`)
              }
              if (void 0 === pe) throw new Error(`Metric ${me} has no value`);
              we[me] = pe
            }
            return we
          }(this.shell, {
            cpuFrameMs: Qe,
            refreshHz: je,
            cpuBottleneck: Me,
            frameIntervalCv: ae,
            ...re
          }, oe, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Ae);
        if (Ne = this.shell.writeCmd, Pe = ie.sd, me = function(ee) {
            const Qe = (0, He.d)((0, ij.j)(ee)),
              je = new Uint8Array(we.Md.BYTES + Qe.length);
            return new DataView(je.buffer).setUint16(0, ij.e.AnalyticsUpdate, !0), je.set(Qe, we.Md.BYTES), je
          }(fe), (0, oj.c)(), !Ne(we.j.Send, Pe, me)) return this.unsentPage = Ae, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ne, Pe, me;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, zY.e), (0, IY.t)(fe, "wasm", Ke)
      }
    }
    var ir = je(43828);

    function Ar(ee, Qe, je) {
      const le = new Map;
      return (0, ir.c)(((ee, je, le) => Qe.ER(ee, je, le)), ((Qe, je, Me) => {
        const ae = `${Qe},${je},${Me}`;
        return le.has(ae) || le.set(ae, (0, ej.c)(ee, Qe, je, Me)), le.get(ae)
      }), je)
    }
    var wr = je(43831),
      fr = je(45174);

    function Nr(ee) {
      const Qe = null !== ee && 0 !== (we.p.playerFlags(ee.api.apiView, 0) & we.vd.CursorAim);
      Qe !== (0, fr.k)() && (0, fr.F)(Qe, null !== ee)
    }

    function Pr(ee) {
      return (0, Cl.c)(yl.F, ee)
    }
    var mr = je(45314);
    const pr = new ae.f((ee => je(54896)(`./${ee}/${ee}Client`)));
    let cr = null,
      vr = null;
    async function Sr(ee) {
      cr ??= je.e(36).then((() => je(43165))).then((ee => {
        vr = ee.createDefaultClientPlugins
      }), (ee => {
        throw cr = null, ee
      })), await Promise.all([pr.load(ee), cr])
    }

    function hr(ee) {
      ee.load(new uQ(fM, new mM))
    }
    let Gr = !1;
    const Fr = new WeakMap;

    function gr(ee) {
      try {
        ee()
      } catch (Qe) {
        console.error("[bloxd-wasm-client] a session-end step failed", Qe)
      }
    }

    function tr(ee, Qe) {
      ! function() {
        var ee, Qe;
        KM.Howler.volume();
        const je = KM.Howler;
        null === (ee = je._autoResume) || void 0 === ee || ee.call(je), null === (Qe = je._autoSuspend) || void 0 === Qe || Qe.call(je)
      }();
      const je = new ce(Qe.core, Qe.memory, Qe.audio);
      let ae;
      try {
        ae = new HM(je, Qe.options)
      } catch (ie) {
        return ee.crash(bM.F, ie), null
      }(0, Ye.f)(sM(je, ae));
      const oe = new QY({
        running: ee,
        api: je,
        core: Qe.core,
        memory: Qe.memory,
        staleOr: Qe.staleOr,
        reportFault: Qe.reportReplayFault,
        options: Qe.options,
        sessionInfo: Qe.sessionInfo,
        replayShaderPack: Qe.replayShaderPack
      });
      (0, Sl.G)();
      const Ke = new MM({
        api: je,
        tables: ae,
        sessionInfo: Qe.sessionInfo,
        gameFactory: ee => pr.loadedFactory(ee),
        defaultPlugins: (ee, Qe, je, le) => {
          if (null === vr) throw new Error("The default plugins started before they loaded");
          return vr(ee, Qe, je, le)
        },
        serverOptions: Qe.options,
        onNetEvent: ee => {
          oe.netEvent(ee), Qe.onNetEvent(ee)
        },
        playSound: (ee, je, le, Me, ae, Re, ne) => Qe.audio.playGame(ee, je, le, Me, ae, Re, ne),
        preloadSounds: ee => {
          Qe.audio.preload(bQ(ee))
        },
        onSessionEnd: () => {
          gr(Me.h), gr(FM), gr((() => {
            le.d.set({
              openInGameMenuName: null
            })
          })), gr((() => {
            Qe.audio.endSession()
          }))
        },
        beforeWrite: Qe.beforeWrite,
        beforeOp: Qe.beforeOp,
        cameraScreen: GM,
        showCameraFacing: gM,
        reportCameraFault: Qe.reportCameraFault,
        onEventOverflow: Qe.onEventOverflow,
        screenBandY: ne.p,
        replayEntities: oe.entityHooks,
        hasPackModel: Qe.hasPackModel,
        connectionSuspended: Qe.connectionSuspended
      });
      return Ke.attach(ee), Fr.set(Ke, oe), YM(Ke.items, Qe.audio), Qe.audio.preload(bQ(rM.d)),
        function(ee) {
          ee.setClientFreeCameraGrant("isDev", !1);
          const Qe = Qe => {
            ee.setClientFreeCameraGrant("hasDeveloperRank", Qe.playerHasRank("developer"))
          };
          (0, Re.k)("userContextUpdated", Qe)
        }(Ke), Gr || (Gr = !0, (0, Re.k)("appManagerUpdated|openInGameMenuName", (ee => {
          !ee && (0, re.l)().includes(re.b) && (0, re.n)(re.b)
        }))), Ke
    }

    function Br(ee) {
      try {
        ee.closeGame()
      } finally {
        var Qe;
        null === (Qe = Fr.get(ee)) || void 0 === Qe || Qe.stop(), Fr.delete(ee)
      }
    }
  },
  45178: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Se,
      g: () => ie,
      j: () => pe,
      m: () => ve,
      q: () => ce,
      t: () => he
    });
    var le = je(846),
      Me = je(20),
      ae = je(28),
      Re = je(5110),
      ne = je(1532),
      Ye = je(37012),
      re = je(938),
      oe = je(117),
      Ke = je(839);

    function ie() {
      var ee;
      const Qe = (0, Re.J)(),
        je = function(ee, Qe) {
          return {
            sampleCount: ee.antiAliasing ? 4 : 1,
            n: (0, Re.C)(ee.pixelScale, Qe),
            pixelated: (0, Re.y)(ee.pixelSmoothing)
          }
        }(Me.d.get("clientEscMenuOptions"), Qe);
      return je.sampleCount > 1 && (0, Ye.e)() && (je.sampleCount = 1), je.n = null !== (ee = (0, Ye.o)()) && void 0 !== ee ? ee : je.n, le.e.includes((0, oe.getSoftwareRenderer)()) && (je.sampleCount = 1, je.n = Math.max(je.n, (0, Re.C)(Ke.r.pixelScale, Qe))), je
    }
    let Ae = null,
      we = null;
    const fe = new Set;
    let Ne = null;

    function Pe() {
      for (const ee of fe) ee()
    }

    function me() {
      if (null === Ae) {
        const ee = document.createElement("div");
        ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), we = ee, Ae = new Re.c(ee, Pe)
      }
      return Ae
    }

    function pe(ee) {
      const Qe = (0, Re.m)(),
        [je, le] = me().size(Qe);
      return (0, Re.i)(je, le, Qe, ee.n)
    }

    function ce(ee) {
      var Qe, je, le, Me;
      const ae = (0, Re.m)(),
        [Ye, re] = me().size(ae);
      if (Ye <= 0 || re <= 0) return null;
      const oe = (0, Re.i)(Ye, re, ae, ie().n);
      return (0, Re.g)(ee, oe), ee.style.left = `${null!==(Qe=null===(je=Ne)||void 0===je?void 0:je.rect.left)&&void 0!==Qe?Qe:0}px`, ee.style.top = `${null!==(le=null===(Me=Ne)||void 0===Me?void 0:Me.rect.top)&&void 0!==le?le:0}px`, (0, ne.mb)(ee.style, Ne), oe
    }

    function ve(ee) {
      Ne = ee, me(), (0, ne.cb)(we.style, ee, ""), Pe()
    }

    function Se(ee, Qe) {
      ee.style.imageRendering = (0, Re.M)(Qe.pixelated)
    }

    function he(ee, Qe) {
      const je = (0, ae.k)("appManagerUpdated|clientEscMenuOptions", (() => {
          Se(ee, ie()), Qe()
        })),
        le = (0, Ye.B)(Qe),
        Me = (0, re.n)(Qe);
      return me(), fe.add(Qe), () => {
        je(), le(), Me(), fe.delete(Qe)
      }
    }
  },
  45229: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => me,
      i: () => Ye,
      j: () => he,
      l: () => Se,
      p: () => Fe,
      r: () => ge
    });
    var le = je(3003);
    const Me = 8388608,
      ae = 1e3,
      Re = 3e4;
    class ne extends Error {
      constructor(ee, Qe, je) {
        super(`${"fetch"===ee?"fetching":"decoding"} ${Qe} failed`, je), this.stage = ee, this.source = Qe, this.name = "ShellImageError"
      }
    }
    async function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.H,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return oe(await re(ee, Qe), "string" === typeof ee ? ee : null, je)
    }
    async function re(ee, Qe) {
      if ("string" !== typeof ee) return ee;
      try {
        return await Qe(ee)
      } catch (je) {
        throw new ne("fetch", ee, {
          cause: je
        })
      }
    }
    async function oe(ee, Qe, je) {
      try {
        const Qe = new Blob([ee.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Qe, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: je
        })
      } catch (le) {
        throw new ne("decode", null !== Qe && void 0 !== Qe ? Qe : `${ee.byteLength} bytes`, {
          cause: le
        })
      }
    }
    let Ke = null;
    const ie = new Map;
    let Ae = 1;
    const we = new Map,
      fe = new Map,
      Ne = new Map;
    let Pe = null;

    function me(ee) {
      var Qe;
      if (Ke = ee, null !== ee) {
        null === (Qe = ee.VRe) || void 0 === Qe || Qe.call(ee, ve);
        for (const [Qe, je] of ie) pe(ee, Qe, je);
        ie.clear()
      }
    }

    function pe(ee, Qe, je) {
      we.has(Qe) && void 0 !== ee.DRe ? ee.DRe(Qe, je) : ee.uRe(Qe, je)
    }

    function ce(ee, Qe) {
      Ke ? pe(Ke, ee, Qe) : ie.set(ee, Qe)
    }

    function ve(ee) {
      const Qe = we.get(ee);
      void 0 === Qe || Qe.decoding || (Qe.decoding = !0, oe(Qe.bytes, Qe.url, Qe.orientation).then((je => {
        Qe.decoding = !1, we.get(ee) === Qe ? (Qe.failures = 0, ce(ee, je)) : je.close()
      }), (je => {
        Qe.decoding = !1, Qe.failures++, 1 === Qe.failures && console.warn(`shellImages: decoding image ${ee} again failed; trying again until it decodes`, je), setTimeout((() => {
          ve(ee)
        }), Math.min(ae * 2 ** (Qe.failures - 1), Re))
      })))
    }

    function Se(ee) {
      const Qe = Ae++;
      return ce(Qe, ee), Qe
    }
    async function he(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le.H,
        Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (ae && "string" === typeof Qe && function() {
          if (null === Pe) {
            if ("undefined" === typeof window) return !1;
            let ee = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ee) try {
              ee = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Pe = "off" !== ee
          }
          return Pe
        }()) {
        const le = function(ee, Qe, je, le) {
          const Me = `${je} ${ee}`,
            ae = fe.get(Me);
          if (void 0 === ae) {
            const ae = {
              key: Me,
              holders: new Set([le]),
              loaded: Ge(ee, Qe, je, !0)
            };
            return fe.set(Me, ae), ae.loaded.then((ee => {
              Ne.set(ee.id, ae)
            }), (() => {
              fe.get(Me) === ae && fe.delete(Me)
            })), ae.loaded
          }
          if (ae.holders.has(le)) return null;
          return ae.holders.add(le), ae.loaded.catch((() => Ge(ee, Qe, je, !0)))
        }(Qe, je, Me, ee);
        if (null !== le) return le
      }
      return Ge(Qe, je, Me, ae)
    }
    async function Ge(ee, Qe, je, le) {
      const ae = "string" === typeof ee ? ee : null,
        Re = await re(ee, Qe),
        ne = await oe(Re, ae, je),
        {
          width: Ye,
          height: Ke
        } = ne,
        ie = Ae++;
      return le && Ye * Ke * 4 >= Me && we.set(ie, {
        bytes: Re.slice(),
        url: ae,
        orientation: je,
        decoding: !1,
        failures: 0
      }), ce(ie, ne), {
        id: ie,
        width: Ye,
        height: Ke
      }
    }

    function Fe(ee, Qe) {
      const je = Ne.get(Qe);
      void 0 !== je && (!je.holders.delete(ee) || je.holders.size > 0) || te(Qe)
    }

    function ge(ee) {
      const Qe = Ne.get(ee);
      void 0 !== Qe && Qe.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ee} is shared: releaseHeldImage releases it once its last holder does`) : te(ee)
    }

    function te(ee) {
      var Qe;
      const je = Ne.get(ee);
      void 0 !== je && (Ne.delete(ee), fe.get(je.key) === je && fe.delete(je.key)), we.delete(ee);
      const le = ie.get(ee);
      if (le) return le.close(), void ie.delete(ee);
      null === (Qe = Ke) || void 0 === Qe || Qe.ene(ee)
    }
  },
  54896: (ee, Qe, je) => {
    var le = {
      "./bedwars/bedwarsClient": [43281, 196, 191, 10],
      "./bridgeBattle/bridgeBattleClient": [43382, 11],
      "./buildAFactory2/buildAFactory2Client": [42369, 98, 95, 99, 96, 309, 12],
      "./carDash/carDashClient": [43387, 99, 13],
      "./classic/classicClient": [43393, 14],
      "./classic/smp2/smp2Client": [43395, 15],
      "./clutch/clutchClient": [43412, 16],
      "./containmentBreach/containmentBreachClient": [43414, 247, 17],
      "./cooking/cookingClient": [43549, 18],
      "./defusal/defusalClient": [43555, 19],
      "./frontline/frontlineClient": [43558, 98, 95, 99, 96, 20],
      "./goalRush/goalRushClient": [43576, 21],
      "./greenville/greenvilleClient": [43582, 186, 248, 22],
      "./hideseek/hideseekClient": [43638, 23],
      "./luckyBedwars/luckyBedwarsClient": [43644, 24],
      "./murderMystery/murderMysteryClient": [43647, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43652, 26],
      "./oneBlock/oneBlockClient": [43656, 27],
      "./plots/plotsClient": [43667, 28],
      "./pvpCiv/pvpCivClient": [43743, 29],
      "./secretSanta/secretSantaClient": [43751, 314, 30],
      "./shooting/shootingClient": [43754, 31],
      "./skyIslands/skyIslandsClient": [43762, 32],
      "./skyblock/skyblockClient": [42425, 98, 301, 186, 281, 33],
      "./snowballForts/snowballFortsClient": [43765, 317, 34],
      "./tsunami/tsunamiClient": [43769, 35]
    };

    function Me(ee) {
      if (!je.o(le, ee)) return Promise.resolve().then((() => {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }));
      var Qe = le[ee],
        Me = Qe[0];
      return Promise.all(Qe.slice(1).map(je.e)).then((() => je(Me)))
    }
    Me.keys = () => Object.keys(le), Me.id = 54896, ee.exports = Me
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);