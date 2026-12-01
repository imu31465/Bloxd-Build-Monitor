export const id = 73;
export const ids = [73];
export const modules = {
  38539: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => br,
      g: () => Sr,
      h: () => kr,
      l: () => wr
    });
    var pr = tr(677),
      sr = tr(2017),
      Kr = tr(6082);
    class Cr {
      constructor(rr, Lr) {
        this.width = rr, this.Ky = Lr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Lr)
      }
      push(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this.data,
          pr = this.next * this.width;
        for (let sr = 0; sr < this.width; sr++) tr[pr + sr] = rr[Lr + sr];
        this.next = (this.next + 1) % this.Ky, this.size = Math.min(this.size + 1, this.Ky)
      }
      rows() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const tr = [],
          pr = (this.next - this.size + this.Ky) % this.Ky;
        for (let sr = 0; sr < this.size; sr++) {
          const Kr = (pr + sr) % this.Ky * this.width;
          this.data[Kr + rr] >= Lr && tr.push(Array.from(this.data.subarray(Kr, Kr + this.width)))
        }
        return tr
      }
      lines() {
        return this.rows().map((rr => rr.join(",")))
      }
    }
    const br = 10,
      kr = {
        idle: 0,
        eN: 1,
        JI: 2,
        mI: 3,
        Te: 4
      },
      Sr = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Rr = {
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
      Nr = 12e3,
      yr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      qr = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ar = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      er = ["nowMs", "change", "count"];

    function Zr(rr) {
      return "js" === rr ? Rr.jsClient : Rr.wasmClient
    }
    class vr {
      constructor() {
        this.steps = new Cr(br, Nr), this.events = new Cr(qr.length, Nr), this.frames = new Cr(Br.length, Nr), this.cameraSets = new Cr(Kr.e, 256), this.changes = new Cr(er.length, 256)
      }
    }
    const wr = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(qr.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(rr, Lr) {
        this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Zr(rr)) : Lr && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Rr.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vr, null !== this.startedClient && this.changeAt(this.startedAtMs, Zr(this.startedClient), 1))
      }
      step(rr, Lr) {
        var tr;
        rr[Lr + 6] !== kr.Te && (null === (tr = this.rings) || void 0 === tr || tr.steps.push(rr, Lr))
      }
      cameraSet(rr, Lr) {
        var tr;
        null === (tr = this.rings) || void 0 === tr || tr.cameraSets.push(rr, Lr)
      }
      mouseMove(rr, Lr) {
        const tr = this.rings;
        if (null === tr) return;
        const pr = this.sample;
        pr[0] = rr.timeStamp, pr[1] = performance.now(), pr[2] = rr.movementX, pr[3] = rr.movementY, pr[4] = Lr ? 1 : 0, tr.events.push(pr)
      }
      frame(rr, Lr, tr, pr) {
        const sr = this.rings;
        if (null === sr || pr === Sr.none) return;
        const Kr = this.sample;
        Kr[0] = performance.now(), Kr[1] = rr, Kr[2] = Lr, Kr[3] = tr, Kr[4] = pr, sr.frames.push(Kr)
      }
      change(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), rr, Lr)
      }
      changeAt(rr, Lr, tr) {
        const pr = this.rings;
        if (null === pr) return;
        const sr = this.sample;
        sr[0] = rr, sr[1] = Lr, sr[2] = tr, pr.changes.push(sr)
      }
      dumpText() {
        var rr, Lr;
        const tr = this.rings;
        return [`look records (${this.startedClient}): ${yr.join(",")}`, ...null !== (rr = null === tr || void 0 === tr ? void 0 : tr.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${qr.join(",")}`, ...null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.events.lines()) && void 0 !== Lr ? Lr : []].join("\n")
      }
      toJson(rr, Lr) {
        var tr;
        const sr = rr - 6e4,
          Kr = this.rings,
          Cr = function(rr, Lr) {
            var tr;
            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.rows(pr, sr)) && void 0 !== tr ? tr : [];
            return {
              columns: Lr,
              fromMs: 0 === Kr.length ? null : Kr[0][pr],
              rows: Kr
            }
          };
        return {
          version: pr.c,
          client: null !== (tr = this.startedClient) && void 0 !== tr ? tr : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: rr,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          aZ: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Lr,
          outcomes: kr,
          frameKinds: Sr,
          changes: Rr,
          lookSteps: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.steps, yr),
          mouseMoves: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.events, qr, 1),
          frames: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.frames, Br),
          cameraSets: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.cameraSets, ar),
          pageChanges: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.changes, er)
        }
      }
      save(rr) {
        const Lr = JSON.stringify(this.toJson(performance.now(), rr));
        (0, sr.b)(new Blob([Lr], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10293: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Cr,
      h: () => br,
      j: () => kr
    });
    var pr = tr(33);
    const sr = "touchSprintChanged";
    let Kr = !0;

    function Cr() {
      return Kr
    }

    function br(rr) {
      rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
    }

    function kr(rr, Lr) {
      return null !== rr && null !== Lr && rr > Lr
    }
  },
  52894: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      e: () => sr
    });
    const pr = ["recording", "freecam", "keyframe"];

    function sr() {
      const rr = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(rr[1]) << 32n | BigInt(rr[0])
    }
  },
  35873: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      g: () => kr
    });
    var pr = tr(26);
    const sr = 24,
      Kr = "farNametags",
      Cr = 1e5;

    function br() {
      var rr;
      return null === (rr = pr.d.get("showDistantNametags")) || void 0 === rr || rr
    }

    function kr() {
      var rr;
      return null !== (rr = function() {
        const rr = new URLSearchParams(window.location.search).get(Kr),
          Lr = null === rr || "" === rr ? NaN : Number(rr);
        return Number.isFinite(Lr) && Lr >= 0 ? Math.min(Lr, Cr) : null
      }()) && void 0 !== rr ? rr : br() ? 0 : sr
    }
  },
  44485: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      blockIdOf: () => RS.d,
      clearWasmCameraScreen: () => ls,
      creativeItemIds: () => wp.creativeItemIds,
      decodeMapSettings: () => qS,
      drainTextRerasters: () => rk.e,
      enchantmentPerksOf: () => wp.enchantmentPerksOf,
      endGameHost: () => lS,
      followCursorAim: () => yS,
      followMenuPrefs: () => lK,
      loadAudio: () => wS,
      loadClientGame: () => vS,
      loadTextIcons: () => rk.i,
      rasterText: () => Ub.e,
      readBoardToEdit: () => SS,
      readDrawCensus: () => BS.e,
      setTextHost: () => rk.q,
      setTextLocalPlayer: () => rk.t,
      showInCreativeInvenOf: () => wp.showInCreativeInvenOf,
      startGameHost: () => cS,
      startShellAnalytics: () => CS,
      startSkyFeed: () => gk,
      textChanged: () => rk.y,
      warmText: () => Ub.i,
      wasmCameraScreen: () => cs
    });
    tr(38722);
    var pr = tr(26),
      sr = tr(38971),
      Kr = tr(41538),
      Cr = tr(33),
      br = tr(4962),
      kr = tr(38962),
      Sr = tr(1429),
      Rr = tr(663),
      Nr = tr(40466),
      yr = tr(6077),
      qr = tr(38376),
      Br = tr(43357);
    const ar = Br.Hb / 4,
      er = Br.o.PlaySound,
      Zr = Br.o.SoundReset,
      vr = yr.gb.ReplayFailed,
      wr = yr.gb.RecorderEvent;
    class xr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = rr, this.memory = Lr, this.audio = tr, this.serverIds = new Int32Array(256).fill(Br.bd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Br.r.BYTES)), this.renderPtr = 0, this.Ky = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Br.Y(rr, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.abr(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(rr, Lr) {
        const tr = this.eventView();
        return new Uint8Array(tr.buffer, tr.byteOffset + rr, Lr)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Br.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return Br.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const rr = this.apiView,
          Lr = Br.r.entRenderPtr(rr, 0),
          tr = Br.r.entVisPtr(rr, 0),
          pr = Br.r.entCapacity(rr, 0);
        if (Lr !== this.renderPtr || tr !== this.visPtr || pr !== this.Ky || this.renderBuffer !== this.buffer) {
          this.renderPtr = Lr, this.visPtr = tr, this.Ky = pr, this.renderBuffer = this.buffer;
          const rr = this.memoryView(Float32Array, Lr, pr * ar, "the render array"),
            sr = this.memoryView(Uint8Array, tr, pr, "the visibility array");
          this.renderCapacity = rr && sr ? pr : 0, this.render = rr && sr ? rr : new Float32Array(0), this.vis = rr && sr ? sr : new Uint8Array(0)
        }
      }
      memoryView(rr, Lr, tr, pr) {
        try {
          return (0, qr.r)(rr, this.memory().buffer, Lr, tr, pr)
        } catch (sr) {
          return this.keepCorruption(sr), null
        }
      }
      memoryData(rr, Lr, tr, pr) {
        try {
          return (0, qr.g)(this.memory().buffer, rr, Lr, tr, pr)
        } catch (sr) {
          return this.keepCorruption(sr), null
        }
      }
      scratchData(rr, Lr) {
        const tr = this.scratch(),
          pr = this.scratchView;
        return (null === pr || void 0 === pr ? void 0 : pr.buffer) === this.memory().buffer && pr.byteOffset === tr && pr.byteLength >= rr ? pr : (this.scratchView = this.memoryData(tr, rr, 8, Lr), this.scratchView)
      }
      reportCorruption(rr) {
        this.keepCorruption(new qr.d(rr))
      }
      keepCorruption(rr) {
        if (!(rr instanceof qr.d)) throw rr;
        this.corruption ??= rr
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(rr, Lr, tr) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: pr,
          len: sr
        } = rr;
        this.eventsPtr = pr, this.eventsLen = sr, this.eventsBuffer = null;
        const Kr = this.eventView();
        for (let Sr = 0; Sr < sr;) {
          const rr = Kr.getUint32(Sr, !0),
            tr = 65535 & rr,
            pr = rr >>> 16,
            sr = Sr + yr.cb;
          if (tr === Br.o.EntitySpawned) {
            var Cr;
            if (pr !== Br.Mb.BYTES) throw fr(tr, Sr, pr);
            const rr = Br.Mb.serverId(Kr, sr);
            this.spawned(rr, Br.Mb.index(Kr, sr), Br.Mb.kind(Kr, sr)), null === (Cr = Lr.entityAdded) || void 0 === Cr || Cr.call(Lr, rr)
          } else if ((tr === Br.o.ChunkSlot || tr === Br.o.EntityInfoChanged) && !(0, Br.ke)(tr, Kr, sr, pr, Lr)) throw fr(tr, Sr, pr);
          Sr = sr + (0, yr.ve)(pr)
        }
        try {
          var br;
          null === (br = Lr.afterPrescan) || void 0 === br || br.call(Lr), this.throwCorruption(), !tr() && this.dispatch(rr, Lr, tr) && (this.throwCorruption(), this.applyListener(), Lr.afterWalk(rr.kind)), this.throwCorruption()
        } catch (kr) {
          throw kr instanceof qr.d && (this.corruption ??= kr), kr
        } finally {
          tr() || null !== this.corruption || this.applyDespawns(sr, Lr)
        }
      }
      applyDespawns(rr, Lr) {
        const tr = this.eventView();
        for (let sr = 0; sr < rr;) {
          const rr = tr.getUint32(sr, !0),
            Kr = sr + yr.cb;
          if ((65535 & rr) === Br.o.EntityDespawned && rr >>> 16 === Br.Mb.BYTES) {
            const rr = Br.Mb.serverId(tr, Kr);
            var pr;
            if (this.despawned(rr, Br.Mb.index(tr, Kr))) null === (pr = Lr.entityRemoved) || void 0 === pr || pr.call(Lr, rr)
          }
          sr = Kr + (0, yr.ve)(rr >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(rr, Lr, tr) {
        const {
          len: pr,
          net: sr,
          netOffsets: Kr
        } = rr;
        let Cr = this.eventView(),
          br = 0;
        for (let cr = 0; cr < pr;) {
          const rr = Cr.getUint32(cr, !0),
            pr = 65535 & rr,
            ur = rr >>> 16,
            Hr = cr + yr.cb;
          let Er = !1;
          if (br < sr.length && Kr[br] === cr) Lr.netEvent(sr[br]), br++, Er = !0;
          else if (pr === yr.gb.LocalPlayerBound) {
            var kr;
            if (ur !== yr.Wb) throw fr(pr, cr, ur);
            null === (kr = Lr.localPlayerBound) || void 0 === kr || kr.call(Lr, Cr.getInt32(Hr, !0)), Er = !0
          } else if (pr === yr.gb.LocalHurt) {
            var Sr;
            if (ur !== yr.Vb) throw fr(pr, cr, ur);
            null === (Sr = Lr.localHurt) || void 0 === Sr || Sr.call(Lr, Cr.getInt32(Hr, !0), Cr.getFloat32(Hr + 4, !0), Cr.getUint32(Hr + 8, !0)), Er = !0
          } else if (pr === yr.gb.AttackHit) {
            var Rr;
            if (ur !== yr.d) throw fr(pr, cr, ur);
            const rr = Cr.getFloat32(Hr, !0),
              tr = Cr.getFloat32(Hr + 4, !0),
              sr = Cr.getFloat32(Hr + 8, !0),
              Kr = Cr.getUint32(Hr + 12, !0);
            null === (Rr = Lr.attackHit) || void 0 === Rr || Rr.call(Lr, rr, tr, sr, 0 !== (Kr & yr.l.Crit), 0 !== (Kr & yr.l.HitSelf))
          } else if (pr === yr.gb.PhysicsType) {
            var Nr;
            if (ur !== yr.uc) throw fr(pr, cr, ur);
            null === (Nr = Lr.physicsType) || void 0 === Nr || Nr.call(Lr, Cr.getUint32(Hr, !0), Cr.getInt32(Hr + 4, !0)), Er = !0
          } else if (pr === yr.gb.VehicleEffect) {
            var qr;
            const rr = lr(Cr, Hr, ur);
            if (null === rr) throw fr(pr, cr, ur);
            null === (qr = Lr.vehicleEffect) || void 0 === qr || qr.call(Lr, rr.op, rr.name, rr.icon, rr.level, rr.durationMs), Er = !0
          } else if (pr === yr.gb.ZoomChanged) {
            var ar;
            if (ur !== yr.fe) throw fr(pr, cr, ur);
            null === (ar = Lr.zoomChanged) || void 0 === ar || ar.call(Lr, Cr.getFloat32(Hr, !0), Cr.getUint8(Hr + 4)), Er = !0
          } else if (pr === yr.gb.ZoomDisabled) {
            var xr;
            if (0 !== ur) throw fr(pr, cr, ur);
            null === (xr = Lr.zoomDisabled) || void 0 === xr || xr.call(Lr), Er = !0
          } else if (pr === yr.gb.BhopDisabled) {
            var jr;
            if (0 !== ur) throw fr(pr, cr, ur);
            null === (jr = Lr.bhopDisabled) || void 0 === jr || jr.call(Lr), Er = !0
          } else if (pr === yr.gb.GameCamera) {
            var gr;
            null === (gr = Lr.gameCamera) || void 0 === gr || gr.call(Lr, new Uint8Array(Cr.buffer, Cr.byteOffset + Hr, ur).slice()), Er = !0
          } else if (pr === Br.o.ChunkSlot || pr === Br.o.EntityInfoChanged);
          else if (pr >= er && pr <= Zr) {
            if (this.audio && !this.audio.onAudioEvent(pr, Cr, Hr, ur)) throw fr(pr, cr, ur)
          } else if (pr >= vr && pr <= wr) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(pr, Cr, Hr, ur)) throw fr(pr, cr, ur);
              Er = !0
            }
          } else if (pr >= Br.pd && pr <= Br.td && pr !== yr.gb.EnvLighting) {
            if (!(0, Br.ke)(pr, Cr, Hr, ur, Lr)) throw fr(pr, cr, ur);
            Er = !0
          }
          if (Er) {
            if (tr()) return !1;
            Cr = this.eventView()
          }
          cr = Hr + (0, yr.ve)(ur)
        }
        return !tr()
      }
      applyListener() {
        var rr;
        if (!this.audio) return;
        const Lr = Br.r.audioViewPtr(this.apiView, 0),
          tr = this.memory().buffer;
        let pr = this.audioView;
        (null === (rr = pr) || void 0 === rr ? void 0 : rr.buffer) === tr && pr.byteOffset === Lr || (pr = (0, qr.g)(tr, Lr, Br.u.BYTES, 8, "the audio view"), this.audioView = pr), pr && this.audio.applyListener(pr)
      }
      indexOf(rr) {
        return this.indexById.get("number" === typeof rr ? rr : +rr)
      }
      isLocal(rr) {
        return rr !== Br.bd && rr === Br.r.localId(this.apiView, 0)
      }
      ZH(rr) {
        const Lr = [0, 0, 0];
        return this.readPosition("number" === typeof rr ? rr : +rr, Lr) ? Lr : null
      }
      readPosition(rr, Lr) {
        const tr = this.apiView;
        if (void 0 !== this.indexById.get(rr) && this.isLocal(rr)) {
          for (let rr = 0; rr < 3; rr++) Lr[rr] = Br.r.localPos(tr, 0, rr);
          return !0
        }
        return this.readDrawnPosition(rr, Lr)
      }
      readDrawnPosition(rr, Lr) {
        const tr = this.apiView,
          pr = this.indexById.get(rr);
        if (void 0 === pr || pr >= this.renderCapacity) return Lr[0] = Lr[1] = Lr[2] = NaN, !1;
        const sr = pr * ar;
        for (let Kr = 0; Kr < 3; Kr++) Lr[Kr] = this.render[sr + Kr] + Br.r.origin(tr, 0, Kr);
        return !0
      }
      checkValid(rr) {
        return void 0 !== this.indexOf(rr)
      }
      isAlive(rr) {
        const Lr = this.indexOf(rr);
        if (void 0 === Lr) return null;
        if (this.ensureViews(), Lr >= this.renderCapacity) return null;
        const tr = this.vis[Lr];
        return 0 === tr ? null : 0 !== (tr & Br.he.Alive)
      }
      getEntityType(rr) {
        const Lr = this.indexOf(rr);
        return void 0 === Lr ? this.isLocal("number" === typeof rr ? rr : +rr) ? "Player" : null : gr(this.kinds[Lr])
      }
      spawned(rr, Lr, tr) {
        if (Lr >= 1048576) throw new qr.d(`entity ${rr} spawned at index ${Lr}`);
        this.ensureIndex(Lr), this.serverIds[Lr] === rr && null !== this.idStr[Lr] || (this.idStr[Lr] = String(rr)), this.serverIds[Lr] = rr, this.kinds[Lr] = tr, this.indexById.set(rr, Lr)
      }
      despawned(rr, Lr) {
        let tr = !1;
        return this.indexById.get(rr) === Lr && (this.indexById.delete(rr), tr = !0), Lr < this.serverIds.length && this.serverIds[Lr] === rr && (this.serverIds[Lr] = Br.bd, this.kinds[Lr] = 0, this.idStr[Lr] = null), tr
      }
      ensureIndex(rr) {
        const Lr = this.serverIds.length;
        if (rr < Lr) return;
        let tr = 2 * Lr;
        for (; tr <= rr;) tr *= 2;
        const pr = new Int32Array(tr).fill(Br.bd);
        pr.set(this.serverIds), this.serverIds = pr;
        const sr = new Uint16Array(tr);
        sr.set(this.kinds), this.kinds = sr;
        for (let Kr = Lr; Kr < tr; Kr++) this.idStr.push(null)
      }
      eventView() {
        const rr = this.memory().buffer;
        return rr !== this.eventsBuffer && (this.eventsBuffer = rr, this.events = new DataView(rr, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const rr = this.memory().buffer;
        this.buffer = rr, this.viewPtr < 0 && (this.viewPtr = this.core.yCr()), this.view = new DataView(rr, this.viewPtr, Br.r.BYTES), this.rereadDirectory()
      }
    }

    function jr(rr) {
      return rr >>> Br.c === Br.q.Item
    }

    function gr(rr) {
      var Lr, tr;
      const pr = rr & Br.g;
      switch (rr >>> Br.c) {
        case Br.q.Lifeform:
          return null !== (Lr = Rr.n[pr]) && void 0 !== Lr ? Lr : null;
        case Br.q.Throwable:
          return null !== (tr = Nr.q[pr]) && void 0 !== tr ? tr : null;
        case Br.q.Mesh:
          return "Mesh";
        case Br.q.Audio:
          return "AudioEntity";
        case Br.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const cr = new TextDecoder;

    function lr(rr, Lr, tr) {
      if (tr < yr.Od.HEAD_BYTES) return null;
      const pr = rr.getUint32(Lr, !0),
        sr = rr.getUint32(Lr + 20, !0),
        Kr = rr.getUint32(Lr + 24, !0),
        Cr = yr.Od.HEAD_BYTES + (0, yr.ve)(sr);
      if (pr !== yr.Od.UPDATE && pr !== yr.Od.REMOVE || sr > tr || Cr + Kr > tr) return null;
      const br = (tr, pr) => cr.decode(new Uint8Array(rr.buffer, rr.byteOffset + Lr + tr, pr)),
        kr = rr.getFloat64(Lr + 12, !0);
      return {
        op: pr,
        level: rr.getFloat64(Lr + 4, !0),
        durationMs: Number.isNaN(kr) ? null : kr,
        name: br(yr.Od.HEAD_BYTES, sr),
        icon: br(Cr, Kr)
      }
    }

    function fr(rr, Lr, tr) {
      return new qr.d(`event ${rr} at ${Lr} of ${tr} bytes`)
    }
    var ur = tr(7733),
      Hr = tr(388),
      Er = tr(1362),
      Yr = tr(41533),
      Fr = tr(38997),
      ir = tr(2255),
      nr = tr(43627),
      Dr = tr(2203),
      Tr = tr(38897),
      Jr = tr(41580),
      Wr = tr(41556),
      Pr = tr(41545),
      or = tr(43388),
      Or = tr(3617),
      Ar = tr(41571);

    function dr(rr) {
      if (!(0, Ar.d)(rr)) return null;
      const Lr = Number(rr);
      return (0 | Lr) === Lr ? Lr : null
    }
    class Ir {
      constructor(rr) {
        this.api = rr, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, Pr.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.VK = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Br.bd, this.localName = String(Br.bd)
      }
      readView() {
        this.defaultPoseRead = !1, this.VK = null;
        const rr = this.api.queries.directorView() >= Br.Ab.BYTES ? this.api.scratchData(Br.Ab.BYTES, "the director's view") : null;
        null !== rr && (this.defaultFov = (0, Dr.B)(Br.Ab.fov(rr, 0)), this.baseFov = (0, Dr.B)(Br.Ab.baseFov(rr, 0)), this.aspect = Br.Ab.aspect(rr, 0), this.bodyHeading = Br.Ab.bodyHeading(rr, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(rr) {
        this.viewHeading = rr
      }
      get localPlayerId() {
        const rr = Br.r.localId(this.api.apiView, 0);
        return rr !== this.localId && (this.localId = rr, this.localName = String(rr)), this.localName
      }
      getEntityPosition(rr) {
        return this.readEntity(rr) ? this.entityFeet : null
      }
      getEntityAimPoint(rr) {
        return this.readEntity(rr) ? this.entityAim : null
      }
      getEntityHeading(rr) {
        const Lr = dr(rr);
        if (null === Lr) return null;
        const tr = Br.r.localId(this.api.apiView, 0);
        return Lr === tr && tr !== Br.bd ? this.viewHeading : this.readEntity(rr) ? this.entityHeading : null
      }
      getEntityPitch(rr) {
        return this.readEntity(rr) ? this.entityPitch : null
      }
      getEntityLookHeading(rr) {
        return this.readEntity(rr) ? this.entityLookHeading : null
      }
      raycastTerrain(rr, Lr, tr) {
        const pr = this.api.queries.cameraSweep(rr[0], rr[1], rr[2], Lr[0], Lr[1], Lr[2], tr);
        return pr < tr - 1e-6 ? pr : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const rr = this.defaultPose;
        rr.fov = this.defaultFov;
        const Lr = this.api.queries.directorDefaultPose() >= Br.rb.BYTES ? this.api.scratchData(Br.rb.BYTES, "the director's default pose") : null;
        if (null === Lr) return rr;
        for (let tr = 0; tr < 3; tr++) rr.position[tr] = Br.rb.eye(Lr, 0, tr);
        return rr.heading = Br.rb.heading(Lr, 0), rr.pitch = Br.rb.pitch(Lr, 0), rr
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
      readEntity(rr) {
        const Lr = dr(rr);
        if (null === Lr) return !1;
        if (Lr === this.VK) return this.entityLive;
        this.VK = Lr;
        const tr = this.api.queries.directorEntity(Lr) >= Br.ub.BYTES ? this.api.scratchData(Br.ub.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== tr, null === tr) return !1;
        for (let Kr = 0; Kr < 3; Kr++) this.entityFeet[Kr] = Br.ub.feet(tr, 0, Kr), this.entityAim[Kr] = this.entityFeet[Kr];
        this.entityAim[1] += Br.ub.eyeHeight(tr, 0), this.entityHeading = Br.ub.heading(tr, 0);
        const pr = Br.ub.pitch(tr, 0);
        this.entityPitch = Number.isNaN(pr) ? null : pr;
        const sr = Br.ub.lookHeading(tr, 0);
        return this.entityLookHeading = Number.isNaN(sr) ? null : sr, !0
      }
    }
    const Xr = {
        mode: "default"
      },
      Mr = {
        show: () => {},
        clear: () => {}
      };

    function hr() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class mr {
      constructor(rr) {
        this.options = rr, this.hN = void 0, this.director = void 0, this.latest = Xr, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          oW: 0,
          OW: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Br.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.ge = new Int32Array(3 * Br.Sd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Br.Sd), this.hN = new Ir(rr.api), this.director = new Wr.b(this.hN)
      }
      settingsChanged(rr) {
        let Lr = Xr;
        if (rr.length > 0) try {
          Lr = (0, or.b)(rr)
        } catch {}
        this.latest = Lr, this.pending = Lr
      }
      call(rr, Lr, tr, pr, sr, Kr) {
        var Cr, br;
        this.holding = !1;
        const kr = this.answeredPose && 0 === (pr & Br.yb.Held);
        let Sr;
        try {
          Sr = this.answer(rr, Lr, tr, pr, sr, Kr), this.threw = !1
        } catch (Rr) {
          this.options.reportError(Rr);
          Sr = !this.threw && this.answeredPose && !kr ? this.sendLastPose() : Br.qb.None, this.threw = !0
        }
        return this.answeredPose = Sr !== Br.qb.None, this.holding = this.answeredPose && !kr, null === (Cr = (br = this.options).showFacing) || void 0 === Cr || Cr.call(br, this.holding ? this.facing : null), Sr
      }
      holdsView() {
        return this.holding
      }
      answer(rr, Lr, tr, pr, sr, Kr) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          hN: Cr
        } = this;
        Cr.readView();
        if (0 !== (pr & Br.yb.Held) || Cr.setViewHeading((0, Tr.E)(Cr.bodyHeading)), void 0 !== this.pending) {
          const rr = this.pending;
          this.pending = void 0, this.director.setSettings(rr), this.syncShownSettings()
        }
        this.readLook((0, Or.f)(Lr), (0, Or.f)(tr), pr, (0, Or.f)(sr), (0, Or.f)(Kr));
        const br = this.director.update(rr / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !br) return Br.qb.None;
        const kr = this.lastPose;
        return (0, Pr.j)(br.position, kr.position), kr.heading = (0, Tr.E)(br.heading), kr.pitch = (0, Tr.l)(br.pitch), kr.fovRadians = (0, Dr.n)(br.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Br.qb.Pose;
        switch (this.facing) {
          case "camera":
            return Br.qb.FaceCamera;
          case "cursor":
            return Br.qb.FaceCursor;
          default:
            return Br.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: rr,
          heading: Lr,
          pitch: tr,
          fovRadians: pr
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(rr[0], rr[1], rr[2], Lr, tr, pr) ? Br.qb.None : this.lastAnswer
      }
      afterFrame(rr) {
        rr ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Xr, this.idle()
      }
      restart() {
        const rr = this.holding;
        this.idle(), this.holding = rr
      }
      idle() {
        var rr, Lr;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Wr.b(this.hN), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (rr = (Lr = this.options).showFacing) || void 0 === rr || rr.call(Lr, null), this.setCentres(0)
      }
      syncShownSettings() {
        const rr = this.director.getSettings();
        if (rr === this.shownSettings) return;
        this.shownSettings = rr;
        const Lr = (0, Jr.c)(rr);
        this.facing = Lr.facing, this.mouseTurns = Lr.mouseTurns
      }
      readLook(rr, Lr, tr, pr, sr) {
        const Kr = this.look,
          Cr = 0 !== (tr & Br.yb.LookPointed);
        if (null === this.mouseTurns && !Cr) return Kr.oW = 0, Kr.OW = 0, void(Kr.pointedAt = void 0);
        let br;
        Cr && (this.pointedAt.heading = pr, this.pointedAt.pitch = sr, br = this.pointedAt);
        const {
          hN: kr
        } = this;
        kr.setViewHeading((0, Jr.b)(kr.getViewHeading(), rr, Lr, br, "look" === this.mouseTurns, Kr))
      }
      writeCentres(rr) {
        const Lr = this.next,
          tr = Math.min(rr.length, Br.Sd);
        for (let pr = 0; pr < tr; pr++)
          for (let tr = 0; tr < 3; tr++) Lr[3 * pr + tr] = Math.floor(rr[pr][tr] / Br.D);
        this.setCentres(tr)
      }
      setCentres(rr) {
        const {
          ge: Lr,
          next: tr
        } = this;
        let pr = rr === this.centresLen;
        for (let sr = 0; pr && sr < 3 * rr; sr++) pr = Lr[sr] === tr[sr];
        pr || (Lr.fill(0), Lr.set(tr.subarray(0, 3 * rr)), this.centresLen = rr, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const rr = this.options.cmd();
        null !== rr && (0, Br.Wf)(rr, 0, this.ge, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var rr, Lr, tr;
        return null !== (rr = null === (Lr = (tr = this.options).screen) || void 0 === Lr ? void 0 : Lr.call(tr)) && void 0 !== rr ? rr : Mr
      }
      hidden() {
        var rr;
        return (null !== (rr = this.options.isPageHidden) && void 0 !== rr ? rr : hr)()
      }
      now() {
        var rr, Lr, tr;
        return null !== (rr = null === (Lr = (tr = this.options).now) || void 0 === Lr ? void 0 : Lr.call(tr)) && void 0 !== rr ? rr : performance.now()
      }
    }
    var Gr = tr(41461),
      Qr = tr(38389);
    const Vr = Br.D * Br.D * Br.D,
      zr = Math.log2(Br.D),
      Ur = Br.D - 1,
      rL = 65535,
      LL = Br.P.BYTES / 4,
      tL = new Uint16Array(Vr);

    function pL(rr, Lr, tr) {
      return rr * Br.D * Br.D + Lr * Br.D + tr
    }
    class sL {
      constructor(rr) {
        this.chunk = rr
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(rr, Lr, tr) {
        return pL(rr, Lr, tr)
      }
    }
    class KL {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class CL {
      constructor(rr, Lr, tr, pr) {
        this.table = rr, this.slot = Lr, this.generation = tr, this.epoch = pr, this.qq = new sL(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = tL, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get ea() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get SB() {
        const rr = this.gameVoxels(),
          Lr = this.layers ??= new Uint16Array(Br.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let tr = 0; 0 !== this.staleLayers; tr++) {
          const pr = 1 << tr;
          0 !== (this.staleLayers & pr) && (this.staleLayers &= ~pr, Lr[tr] = bL(rr, tr))
        }
        return Lr
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const rr = this.voxelData(),
          Lr = this.writes;
        if (null === Lr || 0 === Lr.ids.size) return rr;
        if (Lr.from !== rr) {
          const tr = Lr.patched ??= new Uint16Array(Vr);
          tr.set(rr);
          for (const [rr, pr] of Lr.ids) tr[rr] = pr;
          Lr.from = rr
        }
        return Lr.patched
      }
      written(rr) {
        var Lr;
        return null === (Lr = this.writes) || void 0 === Lr ? void 0 : Lr.ids.get(rr)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(rr, Lr, tr) {
        const pr = this.writes ??= new KL;
        pr.ids.set(rr, Lr), tr && pr.cleared.add(rr), null !== pr.from && (pr.patched[rr] = Lr);
        const sr = 1 << (rr >> zr & Ur);
        pr.layers |= sr, this.staleLayers |= sr, this.writeCount++
      }
      clearWrites() {
        const rr = this.writes;
        null !== rr && (this.staleLayers |= rr.layers, rr.ids.clear(), rr.cleared.clear(), rr.layers = 0, rr.from = null)
      }
      dataCleared(rr) {
        var Lr;
        return !0 === (null === (Lr = this.writes) || void 0 === Lr ? void 0 : Lr.cleared.has(rr))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const rr = this.table.slotWords(),
          Lr = this.slot * LL;
        if (this.epoch !== this.table.epoch || Lr + LL > rr.length || 0 === rr[Lr + 3] || rr[Lr + 2] !== this.generation) return this.data = tL, this.dataPtr = 0, tL;
        this.version = rr[Lr + 1];
        const tr = rr[Lr + 0],
          pr = rr.buffer;
        return tr === this.dataPtr && pr === this.dataBuffer || (this.dataPtr = tr, this.dataBuffer = pr, this.data = this.table.voxelsAt(pr, tr)), this.data
      }
    }

    function bL(rr, Lr) {
      const tr = rr[Lr * Br.D];
      for (let pr = 0; pr < Br.D; pr++) {
        const sr = pL(pr, Lr, 0);
        for (let Lr = 0; Lr < Br.D; Lr++)
          if (rr[sr + Lr] !== tr) return rL
      }
      return tr
    }
    const kL = new Uint32Array(0);

    function SL(rr, Lr, tr) {
      return pL(rr & Ur, Lr & Ur, tr & Ur)
    }
    class RL {
      constructor(rr, Lr) {
        this.memory = rr, this.apiView = Lr, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = kL, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = kL, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(rr, Lr, tr, pr, sr, Kr) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Kr === Br.T.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Kr !== Br.T.Stored && Kr !== Br.T.Unloaded) throw new qr.d(`ChunkSlot flags ${Kr}`);
        const Cr = (0, Qr.e)(rr, Lr, tr);
        if (Cr < 0) return;
        if (Kr === Br.T.Unloaded) return void this.chunks.delete(Cr);
        const br = this.chunks.get(Cr);
        (null === br || void 0 === br ? void 0 : br.slot) === pr && br.generation === sr || this.chunks.set(Cr, new CL(this, pr, sr, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const rr = this.apiView(),
          Lr = Br.r.chunkSlotsPtr(rr, 0),
          tr = Br.r.chunkSlotsLen(rr, 0);
        Lr === this.slotsPtr && tr === this.slotsLen || (this.slotsPtr = Lr, this.slotsLen = tr, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const rr = this.apiView(),
          Lr = Br.r.walkThroughPtr(rr, 0),
          tr = Br.r.walkThroughLen(rr, 0);
        Lr === this.walkPtr && tr === this.walkLen || (this.walkPtr = Lr, this.walkLen = tr, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const rr of this.written) rr.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const rr = this.memory().buffer;
        var Lr;
        rr !== this.slotsBuffer && (this.slotsBuffer = rr, this.slots = null !== (Lr = (0, qr.r)(Uint32Array, rr, this.slotsPtr, this.slotsLen * LL, "the chunk directory")) && void 0 !== Lr ? Lr : kL);
        return this.slots
      }
      voxelsAt(rr, Lr) {
        try {
          var tr;
          return null !== (tr = (0, qr.r)(Uint16Array, rr, Lr, Vr, "a chunk's voxels")) && void 0 !== tr ? tr : tL
        } catch (pr) {
          if (!(pr instanceof qr.d)) throw pr;
          return this.corruption ??= pr, tL
        }
      }
      chunk(rr, Lr, tr) {
        var pr;
        return null !== (pr = this.chunks.get((0, Qr.e)(rr, Lr, tr))) && void 0 !== pr ? pr : null
      }
      isLoaded(rr, Lr, tr) {
        return void 0 !== this.chunkAt(Math.floor(rr), Math.floor(Lr), Math.floor(tr))
      }
      Jb(rr, Lr, tr) {
        var pr;
        const sr = Math.floor(rr),
          Kr = Math.floor(Lr),
          Cr = Math.floor(tr),
          br = this.chunkAt(sr, Kr, Cr);
        if (!br) return 0;
        const kr = SL(sr, Kr, Cr);
        return null !== (pr = br.written(kr)) && void 0 !== pr ? pr : br.voxelData()[kr]
      }
      setOverlay(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Kr = this.chunkAt(rr, Lr, tr);
        return !!Kr && (Kr.hasWrites() || this.written.push(Kr), Kr.write(SL(rr, Lr, tr), pr, sr), !0)
      }
      version(rr, Lr, tr) {
        var pr, sr;
        return null !== (pr = null === (sr = this.chunks.get((0, Qr.e)(rr, Lr, tr))) || void 0 === sr ? void 0 : sr.ea) && void 0 !== pr ? pr : null
      }
      scan(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = Br.D;
        let Sr = 0;
        for (let Rr = Math.floor(Lr / kr); Rr * kr < sr; Rr++) {
          const Nr = Rr * kr,
            yr = Math.min(sr - Nr, kr);
          for (let sr = Math.floor(rr / kr); sr * kr < pr; sr++) {
            const qr = sr * kr,
              Br = Math.min(pr - qr, kr);
            for (let pr = Math.floor(tr / kr); pr * kr < Kr; pr++) {
              const ar = this.chunks.get((0, Qr.e)(sr, Rr, pr));
              if (!ar) continue;
              const er = pr * kr,
                Zr = Math.max(tr - er, 0),
                vr = Math.min(Kr - er, kr),
                wr = ar.SB,
                xr = ar.gameVoxels();
              for (let tr = Math.max(Lr - Nr, 0); tr < yr; tr++) {
                const Lr = wr[tr];
                if (Lr === rL || 0 !== Cr[Lr]) {
                  Sr++;
                  for (let Lr = Math.max(rr - qr, 0); Lr < Br; Lr++) {
                    const rr = pL(Lr, tr, 0);
                    for (let pr = Zr; pr < vr; pr++) {
                      const sr = xr[rr + pr];
                      0 !== Cr[sr] && br.push(qr + Lr, Nr + tr, er + pr, sr)
                    }
                  }
                }
              }
            }
          }
        }
        return Sr
      }
      columnTops(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        (0, Gr.d)(((rr, Lr, tr) => {
          var pr;
          return null !== (pr = this.chunks.get((0, Qr.e)(rr, Lr, tr))) && void 0 !== pr ? pr : null
        }), rL, rr, Lr, tr, pr, sr, Kr, Cr, br, kr)
      }
      dataCleared(rr, Lr, tr) {
        var pr;
        const sr = Math.floor(rr),
          Kr = Math.floor(Lr),
          Cr = Math.floor(tr);
        return !0 === (null === (pr = this.chunkAt(sr, Kr, Cr)) || void 0 === pr ? void 0 : pr.dataCleared(SL(sr, Kr, Cr)))
      }
      isWalkThrough(rr) {
        if (!Number.isInteger(rr) || rr < 0 || rr > 65535) return !1;
        const Lr = this.walkWords(),
          tr = rr >>> 5;
        return tr < Lr.length && 1 === (Lr[tr] >>> (31 & rr) & 1)
      }
      walkWords() {
        const rr = this.memory().buffer;
        var Lr;
        rr !== this.walkBuffer && (this.walkBuffer = rr, this.walk = null !== (Lr = (0, qr.r)(Uint32Array, rr, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Lr ? Lr : kL);
        return this.walk
      }
      chunkAt(rr, Lr, tr) {
        if ((0 | rr) !== rr || (0 | Lr) !== Lr || (0 | tr) !== tr) return;
        const pr = (0, Qr.e)(rr >> zr, Lr >> zr, tr >> zr);
        return pr !== this.lastKey && (this.lastKey = pr, this.lastChunk = this.chunks.get(pr)), this.lastChunk
      }
    }
    var NL = tr(40787),
      yL = tr(40049),
      qL = tr(40446),
      BL = tr(38635),
      aL = tr(38874),
      eL = tr(35886),
      ZL = tr(41469),
      vL = tr(192);
    const wL = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      xL = [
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
      jL = xL.map((rr => {
        let [Lr] = rr;
        return Lr
      })),
      gL = Uint8Array.from(xL, (rr => {
        let [, Lr] = rr;
        return Lr
      })),
      cL = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      lL = 8,
      fL = [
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
    var uL = tr(38573),
      HL = tr(38596),
      EL = tr(4217),
      YL = tr(38629),
      FL = tr(41312),
      iL = tr(38589),
      nL = tr(258);
    class DL {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nL.b;
        this.sound = rr, this.onError = Lr, this.idle = tr, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = rr => {
          this.cancelIdle = null;
          try {
            if (rr.timeRemaining() >= 1) {
              let rr = this.queue.shift();
              for (; void 0 !== rr && !this.load(rr);) rr = this.queue.shift()
            }
          } catch (Lr) {
            this.onError(Lr)
          } finally {
            this.schedule()
          }
        }
      }
      preload(rr) {
        const Lr = [...rr].sort(((rr, Lr) => rr - Lr));
        for (const tr of Lr) this.asked.has(tr) || (this.asked.add(tr), this.queue.push(tr));
        this.schedule()
      }
      cancel() {
        var rr;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (rr = this.cancelIdle) || void 0 === rr || rr.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(rr) {
        const Lr = this.sound(rr, !1),
          tr = this.sound(rr, !0),
          [pr, sr] = "unloaded" === Lr.state() && "unloaded" !== tr.state() ? [tr, Lr] : [Lr, tr],
          Kr = this.gen,
          Cr = () => {
            try {
              Kr === this.gen && "unloaded" === sr.state() && sr.load()
            } catch (rr) {
              this.onError(rr)
            }
          },
          br = pr.state();
        return "unloaded" === br ? (pr.once("load", Cr), pr.load(), !0) : "unloaded" === sr.state() && ("loading" === br ? (pr.once("load", Cr), !1) : (sr.load(), !0))
      }
    }
    var TL = tr(43501);

    function JL(rr) {
      var Lr;
      const tr = function(rr) {
        let Lr = 0,
          tr = jL.length;
        for (; Lr < tr;) {
          const pr = Lr + tr >>> 1;
          jL[pr] < rr ? Lr = pr + 1 : tr = pr
        }
        return Lr
      }(rr);
      if ("" === rr || null === (Lr = jL[tr]) || void 0 === Lr || !Lr.startsWith(rr)) return null;
      if (jL[tr] === rr) return [tr, 1];
      let pr = tr + 1;
      for (; pr < jL.length && jL[pr].startsWith(rr);) pr++;
      return [tr, pr - tr]
    }

    function WL(rr) {
      let [Lr, tr] = rr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === tr ? Lr : Lr + Math.floor(pr() * tr)
    }

    function PL(rr) {
      for (const Lr of fL)
        if (Lr[0] <= rr && rr < Lr[0] + Lr[1]) return Lr;
      return null
    }

    function oL(rr) {
      const Lr = [];
      for (const tr of rr) {
        const rr = JL(tr);
        if (null !== rr)
          for (let tr = rr[0]; tr < rr[0] + rr[1]; tr++) Lr.push(tr)
      }
      return Lr
    }

    function OL(rr) {
      const Lr = [];
      for (let tr = 0; tr < gL.length; tr++) gL[tr] === rr && Lr.push(tr);
      return Lr
    }
    const AL = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      dL = vL.i.xZ * vL.i.playerEyeToHeightRatio,
      IL = [0, 0, -1, 0, 1, 0],
      XL = wL.indexOf("note");

    function ML(rr) {
      return rr >= 0 ? Math.min(1, rr) : 0
    }
    class hL {
      constructor(rr, Lr, tr, pr, sr) {
        this.group = rr, this.loudness = Lr, this.startMs = tr, this.howl = pr, this.host = sr, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const rr = this.host.alive(this.id);
        return rr ? 1e3 * this.howl.duration(this.id) / rr.rate : 0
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
    class mL {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pr = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = rr, this.listener = Lr, this.now = tr, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new iL.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: rr => this.aliveVoice(rr),
          started: rr => this.started.has(rr),
          drop: rr => {
            var Lr;
            null === (Lr = this.live.get(rr)) || void 0 === Lr || Lr.howl.stop(rr), this.forget(rr)
          }
        }, this.handlers = {
          playSound: (rr, Lr, tr, pr, sr, Kr, Cr, br, kr) => {
            if (pr >= jL.length) return;
            const Sr = 0 !== (sr & Br.be.Loop);
            (0, EL.t)("audio") && jL[pr].startsWith("water") && (0, EL.o)("audio", `water: play ${jL[pr]} volume ${Cr.toFixed(2)}${Sr?" loop":""}${sr&Br.be.TwoD?"":" spatial (not the local player's)"}`), sr & Br.be.TwoD ? this.start(pr, !1, Cr, Kr, br, Sr, PL(pr)) : this.startSpatial(pr, Cr, Kr, br, Sr, rr, Lr, tr, kr, this.earDistSq(rr, Lr, tr), PL(pr))
          },
          soundPos: (rr, Lr, tr, pr) => {
            const sr = this.core.get(pr);
            var Kr;
            void 0 !== sr && (null === (Kr = this.live.get(sr)) || void 0 === Kr || Kr.howl.pos(tr, Lr, rr, sr))
          },
          soundSet: (rr, Lr, tr, pr) => {
            const sr = this.core.get(rr),
              Kr = void 0 === sr ? void 0 : this.live.get(sr);
            void 0 !== sr && Kr && (this.setRel(sr, Lr), Kr.rate = tr, Kr.howl.rate(tr, sr), Kr.spatial && Kr.howl.pannerAttr({
              refDistance: pr
            }, sr))
          },
          soundFade: (rr, Lr, tr, pr) => {
            const sr = this.core.get(rr);
            void 0 !== sr && this.fade(sr, Lr, tr, 0 !== (pr & Br.$d.StopAfter))
          },
          soundStop: rr => {
            const Lr = this.core.get(rr);
            var tr;
            void 0 !== Lr && (null === (tr = this.live.get(Lr)) || void 0 === tr || tr.howl.stop(Lr), this.forget(Lr))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new DL(((rr, Lr) => this.howl(rr, Lr)), (rr => {
          this.errors++, console.error("Audio preload failed", rr)
        }), pr)
      }
      preload(rr) {
        this.loader.preload(rr)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let rr = 0; rr < jL.length; rr++) {
          if (HL.e.has(wL[gL[rr]])) continue;
          const Lr = [];
          for (const tr of [!1, !0]) {
            const pr = GL(rr, tr),
              sr = this.howls.get(pr);
            void 0 !== sr && "loading" !== sr.state() && Lr.push({
              key: pr,
              howl: sr
            })
          }
          if (Lr.some((rr => {
              let {
                howl: Lr
              } = rr;
              return "loaded" === Lr.state()
            })))
            for (const {
                key: rr,
                howl: tr
              }
              of Lr) this.howls.delete(rr), "loaded" === tr.state() ? (0, uL.d)(tr) : tr.unload()
        }
      }
      onAudioEvent(rr, Lr, tr, pr) {
        if (rr < Br.o.PlaySound || rr > Br.o.SoundReset) return !1;
        try {
          return (0, Br.ke)(rr, Lr, tr, pr, this.handlers)
        } catch (sr) {
          return this.errors++, console.error("Audio event failed", sr), !0
        }
      }
      applyListener(rr) {
        const Lr = 0 !== Br.u.underwater(rr, 0);
        Lr !== this.underwater && (this.underwater = Lr, this.listener.muffle(Lr));
        const tr = 0 !== Br.u.waterNear(rr, 0);
        if (tr !== this.waterNear && (this.waterNear = tr, tr)) try {
          for (const rr of oL([FL.e])) {
            const Lr = this.howl(rr, !1);
            "unloaded" === Lr.state() && Lr.load()
          }
        } catch (Kr) {
          this.errors++, console.error("Audio preload failed", Kr)
        }
        const pr = this.nextPose;
        for (let Cr = 0; Cr < 3; Cr++) pr[2 - Cr] = Br.u.listener(rr, 0, Cr), pr[5 - Cr] = Br.u.forward(rr, 0, Cr), pr[8 - Cr] = Br.u.up(rr, 0, Cr);
        0 === pr[3] && 0 === pr[4] && 0 === pr[5] && pr.set(this.posed ? this.pose.subarray(3) : IL, 3);
        for (let Cr = 0; Cr < 9; Cr++)
          if (!Number.isFinite(pr[Cr])) return;
        const sr = this.pose;
        if (this.posed) {
          let rr = !0;
          for (let Lr = 0; Lr < 9 && rr; Lr++) rr = pr[Lr] === sr[Lr];
          if (rr) return
        }
        this.listener.apply(pr) && (sr.set(pr), this.posed = !0)
      }
      playGame(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = JL(rr);
        if (null === br) return TL.b;
        const kr = WL(br),
          Sr = br[1] > 1 ? br : null;
        if (!tr) {
          const {
            howl: rr,
            id: tr
          } = this.start(kr, !1, Lr, 0, 1, Cr, Sr);
          return this.gameSound(rr, tr, !1)
        }
        const Rr = tr[0],
          Nr = tr[1] + dL,
          yr = tr[2];
        if (!Number.isFinite(Rr) || !Number.isFinite(Nr) || !Number.isFinite(yr)) return TL.b;
        let qr;
        if (pr) {
          const rr = Rr - pr[0],
            Lr = Nr - pr[1],
            tr = yr - pr[2];
          if (qr = rr * rr + Lr * Lr + tr * tr, qr > sr * sr) return TL.b
        } else qr = this.earDistSq(Rr, Nr, yr);
        const Br = this.startSpatial(kr, Lr, 0, 1, Cr, Rr, Nr, yr, Kr, qr, Sr);
        return Br ? this.gameSound(Br.howl, Br.id, !0) : TL.b
      }
      setMaster(rr, Lr) {
        this.level = ML(rr);
        const tr = Lr ? this.level : 0;
        if (tr !== this.master) {
          this.master = tr;
          for (const [rr, Lr] of this.live) Lr.fadeMs = 0, Lr.gain = Lr.rel * this.master, Lr.howl.volume(Lr.gain, rr)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Lr of [...this.core.values()]) {
          var rr;
          null === (rr = this.live.get(Lr)) || void 0 === rr || rr.howl.stop(Lr)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [rr, Lr] of [...this.live]) Lr.howl.stop(rr), this.forget(rr);
        this.core.clear()
      }
      gameSound(rr, Lr, tr) {
        const pr = {
          stop: () => (this.live.has(Lr) && rr.stop(Lr), pr),
          fade: (rr, tr, sr) => {
            var Kr, Cr;
            const br = this.level > 0 ? tr / this.level : tr > 0 && null !== (Kr = null === (Cr = this.live.get(Lr)) || void 0 === Cr ? void 0 : Cr.rel) && void 0 !== Kr ? Kr : 0;
            return this.fade(Lr, br, sr, !1), pr
          },
          rate: tr => {
            const sr = this.live.get(Lr);
            return sr && (sr.rate = function(rr) {
              return rr > 0 && rr < 1 / 0 ? rr : 1
            }(tr), rr.rate(sr.rate, Lr)), pr
          },
          getVolume: () => {
            var rr, tr;
            return (null !== (rr = null === (tr = this.live.get(Lr)) || void 0 === tr ? void 0 : tr.rel) && void 0 !== rr ? rr : 0) * this.level
          },
          getRelativeVolume: () => {
            var rr, tr;
            return null !== (rr = null === (tr = this.live.get(Lr)) || void 0 === tr ? void 0 : tr.rel) && void 0 !== rr ? rr : 0
          },
          setRelativeVolume: rr => (this.setRel(Lr, rr), pr),
          setPannerAttr: sr => {
            if (tr && this.live.has(Lr)) {
              const tr = {
                ...AL,
                refDistance: BL.g
              };
              for (const [rr, Lr] of Object.entries(sr)) "number" !== typeof Lr && "string" !== typeof Lr || (tr[rr] = Lr);
              rr.pannerAttr({
                coneOuterAngle: tr.coneOuterAngle
              }, Lr), rr.pannerAttr(tr, Lr)
            }
            return pr
          },
          setPosition: sr => (tr && this.live.has(Lr) && Number.isFinite(sr[0] + sr[1] + sr[2]) && rr.pos(sr[2], sr[1], sr[0], Lr), pr)
        };
        return pr
      }
      startSpatial(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        const Nr = this.howl(rr, !0);
        let yr = null;
        if (!sr) {
          if (this.failed.has(Nr)) return null;
          const tr = gL[rr] === XL ? null : (0, iL.d)(jL[rr]),
            pr = (0, iL.c)(ML(Lr), Math.sqrt(Sr), kr);
          if (yr = new hL(tr, pr, this.now(), Nr, this.voiceHost), !this.voices.admit(yr)) return null
        }
        const qr = this.start(rr, !0, Lr, tr, pr, sr, Rr);
        return yr && (yr.id = qr.id, yr.direct = "loaded" === Nr.state() && !Nr._playLock), Nr.pannerAttr({
          coneOuterAngle: 360
        }, qr.id), Nr.pannerAttr({
          ...AL,
          refDistance: kr
        }, qr.id), Nr.pos(br, Cr, Kr, qr.id), !sr && this.posed && (0, YL.g)() && (0, YL.f)(wL[gL[rr]], jL[rr], Kr - this.pose[2], br - this.pose[0]), qr
      }
      aliveVoice(rr) {
        const Lr = this.live.get(rr);
        if (!Lr) return;
        const tr = Lr.howl._soundById(rr);
        if (tr && !tr._ended) return Lr;
        this.forget(rr)
      }
      earDistSq(rr, Lr, tr) {
        if (!this.posed) return 0;
        const pr = rr - this.pose[2],
          sr = Lr - this.pose[1],
          Kr = tr - this.pose[0];
        return pr * pr + sr * sr + Kr * Kr
      }
      start(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = ML(tr),
          kr = this.howl(rr, Lr);
        "unloaded" === kr.state() && (kr.load(), null !== Cr && this.loadPick(Cr, Lr));
        const Sr = kr.play(uL.c),
          Rr = br * this.master;
        return kr.volume(Rr, Sr), this.live.set(Sr, {
          howl: kr,
          rel: br,
          gain: Rr,
          fadeFrom: Rr,
          fadeAt: 0,
          fadeMs: 0,
          rate: sr,
          handle: pr,
          spatial: Lr,
          stopTimer: void 0
        }), 0 !== pr && this.core.set(pr, Sr), 1 !== sr && kr.rate(sr, Sr), Kr && kr.loop(!0, Sr), {
          howl: kr,
          id: Sr
        }
      }
      loadPick(rr, Lr) {
        let [tr, pr] = rr;
        for (let Kr = tr; Kr < tr + pr; Kr++) {
          var sr;
          const rr = this.howl(Kr, Lr);
          "unloaded" === rr.state() && "loading" !== (null === (sr = this.howls.get(GL(Kr, !Lr))) || void 0 === sr ? void 0 : sr.state()) && rr.load()
        }
      }
      howl(rr, Lr) {
        const tr = GL(rr, Lr);
        let pr = this.howls.get(tr);
        if (!pr) {
          const sr = this.createHowl(jL[rr], Lr);
          sr.on("end", (rr => {
            sr.loop(rr) || this.forget(rr)
          })), sr.on("stop", (rr => {
            this.forget(rr)
          })), sr.on("play", (rr => {
            this.live.has(rr) && this.started.add(rr)
          })), sr.on("loaderror", (rr => {
            if ("loaded" !== sr.state()) {
              this.failed.add(sr);
              for (const [rr, Lr] of this.live) Lr.howl === sr && this.forget(rr)
            } else "number" === typeof rr && this.forget(rr)
          })), this.howls.set(tr, sr), pr = sr
        }
        return pr
      }
      setRel(rr, Lr) {
        const tr = this.live.get(rr);
        tr && (QL(tr), tr.fadeMs = 0, tr.rel = ML(Lr), tr.gain = tr.rel * this.master, tr.howl.volume(tr.gain, rr))
      }
      fade(rr, Lr, tr, pr) {
        const sr = this.live.get(rr);
        if (!sr) return;
        QL(sr);
        const {
          howl: Kr
        } = sr, Cr = this.gainNow(sr);
        sr.rel = ML(Lr), sr.gain = sr.rel * this.master;
        const br = tr > 0 ? Math.min(tr, 65535) : 0,
          kr = 0 === br || Cr === sr.gain;
        sr.fadeMs = kr ? 0 : br, kr ? Kr.volume(sr.gain, rr) : (sr.fadeFrom = Cr, sr.fadeAt = this.now(), Kr.fade(Cr, sr.gain, br, rr)), pr && (kr ? Kr.stop(rr) : sr.stopTimer = setTimeout((() => {
          sr.stopTimer = void 0, Kr.stop(rr)
        }), br))
      }
      gainNow(rr) {
        if (rr.fadeMs > 0) {
          const Lr = (this.now() - rr.fadeAt) / rr.fadeMs;
          if (Lr < 1) return rr.fadeFrom + (rr.gain - rr.fadeFrom) * Math.max(0, Lr);
          rr.fadeMs = 0
        }
        return rr.gain
      }
      forget(rr) {
        this.started.delete(rr);
        const Lr = this.live.get(rr);
        Lr && (QL(Lr), this.live.delete(rr), 0 !== Lr.handle && this.core.get(Lr.handle) === rr && this.core.delete(Lr.handle))
      }
    }

    function GL(rr, Lr) {
      return 2 * rr + (Lr ? 1 : 0)
    }

    function QL(rr) {
      void 0 !== rr.stopTimer && (clearTimeout(rr.stopTimer), rr.stopTimer = void 0)
    }
    var VL = tr(43374),
      zL = tr(41472);
    class UL {
      constructor(rr, Lr, tr, pr) {
        this.key = rr, this.model = Lr, this.host = pr, this.Ky = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Rkr = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.oB = !1, this.Ky = Math.max(1, Math.ceil(tr)), this.records = new Float32Array(this.Ky * NL.d), this.isDirty = new Uint8Array(this.Ky), this.tail = new Uint8Array(this.Ky * Br.sc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(pr.cmd())
      }
      setOrigin(rr, Lr, tr) {
        this.origin[0] = rr, this.origin[1] = Lr, this.origin[2] = tr
      }
      markDirty(rr) {
        !this.oB && rr >= 0 && rr < this.Ky && rr < Br.sc.Max && this.ba(rr, rr + 1)
      }
      commit(rr) {
        if (this.oB) return;
        (rr = Math.min(Math.max(Math.floor(rr), 0), this.Ky, Br.sc.Max)) > this.count && this.ba(this.count, rr), this.count = rr;
        const {
          origin: Lr,
          sentOrigin: tr,
          dirtyList: pr
        } = this, sr = this.Rkr !== rr, Kr = tr[0] !== Lr[0] || tr[1] !== Lr[1] || tr[2] !== Lr[2];
        if (0 === pr.length && !sr && !Kr) return;
        const Cr = this.host.cmd();
        if (!Cr || !this.make(Cr)) return;
        const br = pr.length,
          {
            records: kr,
            tailView: Sr
          } = this;
        for (let Rr = 0; Rr < br; Rr++) {
          const rr = pr[Rr],
            Lr = rr * NL.d,
            tr = Rr * Br.sc.Bytes,
            sr = 0 !== kr[Lr + NL.f] ? Br.sc.Hidden : 0;
          Sr.setUint32(tr, (rr | sr) >>> 0, !0), Sr.setFloat32(tr + 4, kr[Lr], !0), Sr.setFloat32(tr + 8, kr[Lr + 1], !0), Sr.setFloat32(tr + 12, kr[Lr + 2], !0)
        }
        if ((0, Br.We)(Cr, 0, this.key, rr, Lr, br, this.tailOf(br))) {
          for (let rr = 0; rr < br; rr++) this.isDirty[pr[rr]] = 0;
          pr.length = 0, this.Rkr = rr, tr[0] = Lr[0], tr[1] = Lr[1], tr[2] = Lr[2]
        }
      }
      grow(rr) {
        (rr = Math.ceil(rr)) <= this.Ky || this.oB || (this.records = (0, zL.e)(this.records, new Float32Array(rr * NL.d)), this.isDirty = (0, zL.e)(this.isDirty, new Uint8Array(rr)), this.tail = new Uint8Array(rr * Br.sc.Bytes), this.tailView = new DataView(this.tail.buffer), this.Ky = rr)
      }
      dispose() {
        this.oB || (this.oB = !0, this.host.oB(this, this.made ? this.key : null))
      }
      make(rr) {
        if (!this.made && rr) {
          const {
            item: Lr,
            scale: tr,
            yaw: pr
          } = this.model;
          this.made = (0, Br.cf)(rr, 0, this.key, Lr, tr, pr)
        }
        return this.made
      }
      tailOf(rr) {
        const Lr = rr * Br.sc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Lr || (this.tailCut = this.tail.subarray(0, Lr)), this.tailCut
      }
      ba(rr, Lr) {
        const {
          dirtyList: tr,
          isDirty: pr
        } = this;
        for (let sr = rr; sr < Lr; sr++) 0 === pr[sr] && (pr[sr] = 1, tr.push(sr))
      }
    }
    var rt = tr(667),
      Lt = tr(44490);
    const tt = new TextEncoder,
      pt = new Uint8Array(0),
      st = [0, 0, 0];
    class Kt {
      constructor(rr, Lr) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: rr,
          serverId: Lr,
          owes: rr => {
            this.owing.add(rr)
          },
          settled: (rr, Lr) => {
            this.owing.delete(rr), Lr && this.live.delete(rr)
          }
        }
      }
      create(rr, Lr) {
        return tr = rr, rt.m.includes(tr) ? this.add({
          lifeform: Rr.n.indexOf(rr)
        }, Lr) : null;
        var tr
      }
      createCosmetic(rr, Lr) {
        const tr = Lt.COSMETIC_MODEL_KEYS.get(rr);
        return void 0 === tr ? null : this.add({
          attachment: tr
        }, Lr)
      }
      add(rr, Lr) {
        const tr = new Ct(++this.keys, rr, Lr, this.host);
        return this.live.add(tr), tr
      }
      disposeAll() {
        for (const rr of [...this.live]) rr.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const rr = this.host.cmd();
        for (const Lr of this.owing)
          if (!Lr.sync(rr)) return
      }
    }
    class Ct {
      constructor(rr, Lr, tr, pr) {
        this.key = rr, this.source = Lr, this.scale = tr, this.host = pr, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = pt, this.perch = null, this.owed = 1, this.oB = !1, this.sync()
      }
      setPose(rr, Lr) {
        this.oB || (this.feet[0] = rr[0], this.feet[1] = rr[1], this.feet[2] = rr[2], this.yaw = Lr, this.owed |= 2, this.sync())
      }
      setVisible(rr) {
        this.oB || rr === this.visible || (this.visible = rr, this.owed |= 4, this.sync())
      }
      setClip(rr) {
        this.oB || rr === this.clip || (this.clip = rr, this.clipBytes = null === rr ? pt : tt.encode(rr), this.owed |= 16, this.sync())
      }
      setPerch(rr) {
        this.oB || (this.perch = rr, this.owed |= 32, this.sync())
      }
      dispose() {
        this.oB || (this.oB = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(rr) ? (this.host.settled(this, this.oB), !0) : (this.host.owes(this), !1)
      }
      write(rr) {
        if (!rr) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Br.if)(rr, 0, this.key, this.source.lifeform, this.scale) : (0, Br.xe)(rr, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Lr,
          perch: tr
        } = this, pr = (2 & Lr ? Br.Uc.Pose : 0) | (4 & Lr ? Br.Uc.Visible : 0) | (16 & Lr ? Br.Uc.Clip : 0) | (32 & Lr ? Br.Uc.Perch : 0);
        if (0 !== pr) {
          var sr, Kr;
          if (!(0, Br.gf)(rr, 0, this.key, pr, this.visible ? 1 : 0, tr ? 1 : 0, this.feet, this.yaw, tr ? this.host.serverId(tr.VK) : 0, null !== (sr = null === tr || void 0 === tr ? void 0 : tr.offset) && void 0 !== sr ? sr : st, null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.yaw) && void 0 !== Kr ? Kr : 0, 16 & Lr ? this.clipBytes : pt)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Br.ef)(rr, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var bt = tr(43602);

    function kt(rr, Lr, tr, pr) {
      return (0, bt.e)(), (0, Br.Zf)(rr, Lr, tr, pr)
    }
    var St = tr(43366),
      Rt = tr(43620);
    const Nt = [0, 0, 0],
      yt = [0, 0, 0],
      qt = [0, 0, 0],
      Bt = [0, 0, 0],
      et = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Zt = [0, 0, 0],
      vt = [0, 0],
      wt = [1, 1, 1],
      xt = 1 / 3;
    const jt = yL.f;

    function gt(rr) {
      const Lr = yL.e[rr],
        tr = Lr && yL.f[Lr.mainMultiblock];
      return tr && {
        main: tr,
        x: Lr.compX,
        y: Lr.compY,
        z: Lr.compZ
      }
    }

    function ct(rr) {
      if (null === rr || void 0 === rr) return Br.bd;
      const Lr = +rr;
      return Number.isInteger(Lr) && Lr >= -2147483648 && Lr <= 2147483647 && String(Lr) === String(rr) ? Lr : Br.bd
    }

    function lt(rr, Lr, tr) {
      return (0, Br.cg)(rr, 0, Lr, null !== tr && void 0 !== tr ? tr : Number.NaN)
    }
    class ft {
      constructor(rr) {
        this.deps = rr, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Kt((() => this.deps.cmd()), ct), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          oB: (rr, Lr) => {
            this.livePools.delete(rr), null !== Lr && (this.owedFrees.push(Lr), this.flushOwed())
          }
        }, this.api = rr.api, this.live = rr.live, this.chunks = rr.chunks, this.items = rr.items, this.tables = rr.tables
      }
      isLocal(rr) {
        return null !== rr && void 0 !== rr && +rr === this.api.localId
      }
      assertLocal(rr, Lr) {
        if (!this.isLocal(rr)) throw new Error(`Attempted to ${Lr} for a player that is not the local player`)
      }
      ZH(rr) {
        const Lr = this.api.ZH(rr);
        if (!Lr) throw new Error(`Entity ${rr} has no replicated position`);
        return Lr
      }
      checkValid(rr) {
        return !!this.deps.isSessionLive() && (null === rr || void 0 === rr || this.api.checkValid(rr))
      }
      isAlive(rr) {
        return !1 !== this.api.isAlive(rr)
      }
      getItemStat(rr, Lr, tr) {
        return this.isLocal(rr) || null !== rr && "Player" === this.api.getEntityType(rr) ? this.tables.getItemStat(Lr, tr) : this.tables.getDefaultItemStat(Lr, tr)
      }
      getClientOption(rr, Lr) {
        return this.assertLocal(rr, "get a client option"), this.tables.getClientOption(Lr)
      }
      openShop(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(rr, "open shop"), Cr.l.qN("showShopFromServer", {
          toggle: Lr,
          Jr: tr
        }, !0)
      }
      sendMessage(rr, Lr, tr) {
        this.assertLocal(rr, "send a message");
        const pr = "string" === typeof Lr ? [{
          str: Lr,
          style: tr
        }] : Lr;
        Cr.l.qN("chat", {
          content: pr
        }, !0)
      }
      getEntityType(rr) {
        return this.api.getEntityType(rr)
      }
      getEntityName(rr) {
        const Lr = ct(rr);
        return Lr === Br.bd ? void 0 : (0, VL.g)(this.api, Lr)
      }
      hasEffect(rr, Lr) {
        const tr = ct(rr);
        return tr !== Br.bd && (0, VL.c)(this.api, tr, Lr)
      }
      getMetaInfo(rr) {
        return this.tables.getMetaInfo(rr)
      }
      getPlayerDbId(rr) {
        return this.assertLocal(rr, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(rr, Lr, tr) {
        if (!this.chunks.dataCleared(rr, Lr, tr)) return (0, VL.b)(this.api, rr, Lr, tr)
      }
      rZ(rr, Lr, tr, pr) {
        this.setBlockId(rr, Lr, tr, this.tables.getItemId(pr))
      }
      setOtherEntitySetting(rr, Lr, tr, pr) {
        if (!this.isLocal(rr)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Br.md, tr)) throw new Error(`Unknown other-entity setting ${tr}`);
        const sr = Br.md[tr],
          Kr = ct(Lr);
        if (Kr === Br.bd || !this.deps.beforeWrite()) return;
        const Cr = (0, or.d)(pr);
        if (Cr.length > 16384) throw new Error(`The other-entity setting ${tr}'s value is over 16384 bytes`);
        const br = this.api.memoryView(Uint8Array, this.api.scratch(), Cr.length, "set_other_entity_setting's value");
        br && (br.set(Cr), this.api.queries.setOtherEntitySetting(Kr, sr, Cr.length))
      }
      getPositionView(rr) {
        return this.live.position(+rr)
      }
      readDrawnPosition(rr, Lr) {
        return this.api.readDrawnPosition(ct(rr), Lr)
      }
      getDrawnHeading(rr) {
        const Lr = this.drawnEntity(rr);
        if (!Lr) return null;
        if (1 === Br.ub.headingIsDrawn(Lr, 0)) return Br.ub.heading(Lr, 0);
        const tr = this.api.apiView;
        return this.isLocal(rr) && 0 === (Br.r.playerFlags(tr, 0) & Br.Id.FreeCam) ? Br.r.heading(tr, 0) : null
      }
      getDrawnEyeHeight(rr) {
        const Lr = this.drawnEntity(rr),
          tr = Lr ? Br.ub.eyeHeight(Lr, 0) : 0;
        return tr > 0 ? tr : null
      }
      isArmourPartWorn(rr, Lr) {
        const tr = this.drawnEntity(rr);
        return null !== tr && 0 !== (Br.ub.armourWorn(tr, 0) & 1 << Rr.d.indexOf(Lr))
      }
      drawnEntity(rr) {
        const Lr = ct(rr);
        return Lr === Br.bd || this.api.queries.directorEntity(Lr) < Br.ub.BYTES ? null : this.api.scratchData(Br.ub.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(rr) {
        const Lr = ct(rr);
        return Lr !== Br.bd && 1 === this.api.queries.entityDrawn(Lr)
      }
      getPlayerIds() {
        return Rt.g.ids()
      }
      getPlayerCosmetics(rr) {
        var Lr;
        return null !== (Lr = (0, Rt.k)(rr)) && void 0 !== Lr ? Lr : null
      }
      getLocalPlayerMovement() {
        const rr = Br.r.playerFlags(this.api.apiView, 0);
        return 0 === (rr & Br.Id.Replay) && this.api.readDrawnPosition(this.api.localId, qt) ? {
          onGround: 0 !== (rr & Br.Id.OnGround),
          jumpHeld: 0 !== (rr & Br.Id.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, qL.y)(this.deps.localPhysicsType())
      }
      csr(rr) {
        return this.isLocal(rr) ? this.items.QS() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var rr, Lr;
        return "Gun" === (null === (rr = this.aliveHeld()) || void 0 === rr || null === (Lr = rr.typeObj) || void 0 === Lr ? void 0 : Lr.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.QS()
      }
      isCrosshairShown() {
        var rr, Lr;
        const tr = (0, aL.e)(pr.d.get("crosshairGameView"), pr.d.get("crosshairShownOverride"));
        if (null !== tr) return tr;
        const sr = null === (rr = this.aliveHeld()) || void 0 === rr ? void 0 : rr.typeObj,
          Kr = "Gun" === (null === sr || void 0 === sr ? void 0 : sr.type),
          Cr = Kr || !0 === (null === sr || void 0 === sr ? void 0 : sr.showsAimingUi),
          br = 0 === (Br.r.playerFlags(this.api.apiView, 0) & Br.Id.ZoomFirstPerson),
          kr = null !== (Lr = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Lr ? Lr : null;
        return (0, aL.l)({
          gun: Kr,
          aimable: Cr
        }, br, (0, eL.d)(), kr)
      }
      setCrosshairShown(rr) {
        pr.d.set({
          crosshairShownOverride: rr
        })
      }
      getInventoryFreeSlotCount(rr) {
        return this.isLocal(rr) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(rr) {
        return this.isLocal(rr) ? this.items.selectedSlot : null
      }
      getItemSlot(rr, Lr) {
        return this.isLocal(rr) ? this.items.slot(Lr) : null
      }
      swapInventorySlots(rr, Lr) {
        return this.items.swap(rr, Lr)
      }
      isPlayerCrouching(rr) {
        if (this.isLocal(rr)) return 0 !== (Br.r.playerFlags(this.api.apiView, 0) & Br.Id.Crouching);
        const Lr = ct(rr);
        return Lr !== Br.bd && 1 === this.api.queries.entityCrouching(Lr)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Br.r.playerFlags(this.api.apiView, 0) & Br.Id.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.ztr()
      }
      getActionRay() {
        const rr = this.api.apiView;
        for (let Lr = 0; Lr < 3; Lr++) et.origin[Lr] = Br.r.epr(rr, 0, Lr), et.direction[Lr] = Br.r.actionDir(rr, 0, Lr);
        return et
      }
      canModifyBlockAt(rr, Lr, tr) {
        return 1 === this.api.queries.canModify(rr, Lr, tr)
      }
      isSolidToPlayerBlockId(rr) {
        return this.tables.isSolidBlockId(rr) && !this.chunks.isWalkThrough(rr)
      }
      blockNameToBlockId(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(rr, Lr)
      }
      blockIdToBlockName(rr) {
        return this.tables.nameOfId(rr)
      }
      Mpr(rr, Lr, tr, pr, sr) {
        return 1 === this.api.queries.terrainBlocked(pr, rr, Lr, tr, ct(null !== sr && void 0 !== sr ? sr : null))
      }
      getChunkVersion(rr, Lr, tr) {
        return this.chunks.version(rr, Lr, tr)
      }
      scanBlocks(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        return this.chunks.scan(rr, Lr, tr, pr, sr, Kr, Cr, br)
      }
      readColumnTops(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        this.chunks.columnTops(rr, Lr, tr, pr, sr, Kr, Cr, br, kr)
      }
      isBlockInLoadedChunk(rr, Lr, tr) {
        return this.chunks.isLoaded(rr, Lr, tr)
      }
      getBlockId(rr, Lr, tr) {
        return this.chunks.Jb(rr, Lr, tr)
      }
      playSound(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(rr)) return null;
        const Cr = this.playSoundFrom(Lr, tr, sr, Kr);
        return 1 === pr ? Cr : Cr.rate(pr)
      }
      preloadSounds(rr) {
        var Lr, tr;
        null === (Lr = (tr = this.deps).preloadSounds) || void 0 === Lr || Lr.call(tr, rr)
      }
      playSoundFrom(rr, Lr, tr, pr) {
        var sr, Kr;
        const Cr = this.deps.playSound;
        if (!Cr) return TL.b;
        const br = null === tr || void 0 === tr ? void 0 : tr.DK,
          kr = null !== (sr = null === tr || void 0 === tr ? void 0 : tr.maxHearDist) && void 0 !== sr ? sr : BL.f,
          Sr = null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.refDistance) && void 0 !== Kr ? Kr : BL.g;
        let Rr = null;
        if (Array.isArray(br)) Nt[0] = br[0], Nt[1] = br[1], Nt[2] = br[2], Rr = Nt;
        else if (void 0 !== br && null !== br) {
          const rr = ct(br);
          if (!this.api.isLocal(rr)) {
            if (!this.api.readPosition(rr, Nt)) return TL.b;
            Rr = Nt
          }
        }
        return Cr(rr, Lr, Rr, Rr && this.ear(), kr, Sr, pr)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, yt)) yt[1] += dL;
        else {
          const rr = this.api.apiView;
          if (0 === Br.r.viewProj(rr, 0, 3) && 0 === Br.r.viewProj(rr, 0, 7) && 0 === Br.r.viewProj(rr, 0, 11)) return null;
          for (let Lr = 0; Lr < 3; Lr++) yt[Lr] = Br.r.eye(rr, 0, Lr)
        }
        return Number.isFinite(yt[0] + yt[1] + yt[2]) ? yt : null
      }
      setBlockId(rr, Lr, tr, pr) {
        if (!Number.isInteger(pr) || pr < 0 || pr > 65535) throw new Error(`Invalid block id ${pr}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(rr, Lr, tr)) return;
        const sr = Math.floor(rr),
          Kr = Math.floor(Lr),
          Cr = Math.floor(tr),
          br = this.predictedCells(sr, Kr, Cr, pr);
        if (1 === this.api.queries.rZ(sr, Kr, Cr, pr)) {
          for (let rr = 0; rr < br.length; rr += 5) this.chunks.setOverlay(br[rr], br[rr + 1], br[rr + 2], br[rr + 3], 1 === br[rr + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(rr, Lr) {
        return this.deps.particles.create(rr, Lr)
      }
      playParticleEffect(rr) {
        this.deps.particles.playEffect(rr)
      }
      burstParticlePreset(rr, Lr, tr) {
        this.deps.particles.burstPreset(rr, Lr, tr)
      }
      createGameMesh(rr, Lr, tr) {
        const pr = ++this.meshKeys,
          sr = this.deps.cmd();
        if (!sr) return pr;
        const {
          look: Kr,
          colour: Cr
        } = function(rr) {
          switch (rr.kind) {
            case void 0:
            case "flatEmissive":
              return rr.onTop ? {
                look: Br.Xb.FlatOnTop,
                colour: [...rr.rgb, rr.alpha]
              } : rr.opaque ? {
                look: Br.Xb.FlatOpaque,
                colour: [...rr.rgb, 1]
              } : {
                look: Br.Xb.Flat,
                colour: [...rr.rgb, rr.alpha]
              };
            case "chevronPath":
              return {
                look: Br.Xb.Chevrons, colour: [...(0, ZL.d)(rr.colour), rr.alpha]
              };
            case "furnaceFire":
              return {
                look: Br.Xb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Lr), br = Math.floor(rr.positions.length / 3), kr = function(rr, Lr) {
          const tr = Math.floor(rr.positions.length / 3),
            pr = rr.indices.length,
            sr = tr * (Lr ? 5 : 3),
            Kr = new Uint8Array(4 * (sr + pr)),
            Cr = new DataView(Kr.buffer);
          for (let Sr = 0; Sr < 3 * tr; Sr++) Cr.setFloat32(4 * Sr, rr.positions[Sr], !0);
          if (Lr) {
            var br;
            const Lr = null !== (br = rr.uvs) && void 0 !== br ? br : [];
            for (let rr = 0; rr < 2 * tr; rr++) {
              var kr;
              Cr.setFloat32(4 * (3 * tr + rr), null !== (kr = Lr[rr]) && void 0 !== kr ? kr : 0, !0)
            }
          }
          for (let Sr = 0; Sr < pr; Sr++) Cr.setUint32(4 * (sr + Sr), rr.indices[Sr], !0);
          return Kr
        }(rr, (0, NL.j)(Lr));
        return (0, Br.Ke)(sr, 0, pr, Kr, Cr, tr, br, rr.indices.length, kr) && this.liveMeshes.add(pr), pr
      }
      setGameMesh(rr, Lr) {
        var tr;
        const pr = this.deps.cmd();
        if (!pr) return;
        let sr = 0;
        Lr.anchor && (sr |= Br.Zb.Anchor, Zt[0] = Lr.anchor[0], Zt[1] = Lr.anchor[1], Zt[2] = Lr.anchor[2]), void 0 !== Lr.visible && (sr |= Br.Zb.Visible), Lr.uvOffset && (sr |= Br.Zb.UvOffset, vt[0] = Lr.uvOffset[0], vt[1] = Lr.uvOffset[1]);
        const Kr = null !== (tr = Lr.visibility) && void 0 !== tr ? tr : 1;
        void 0 !== Lr.visibility && (sr |= Br.Zb.Visibility), Lr.scale && (sr |= Br.Zb.Scale, wt[0] = Lr.scale[0], wt[1] = Lr.scale[1], wt[2] = Lr.scale[2]), 0 !== sr && (0, Br.Qe)(pr, 0, rr, sr, Lr.visible ? 1 : 0, Zt, vt, Kr, wt)
      }
      disposeGameMesh(rr) {
        const Lr = this.deps.cmd();
        Lr && !(0, Br.Ne)(Lr, 0, rr) || this.liveMeshes.delete(rr)
      }
      hasPackModel(rr) {
        var Lr, tr, pr;
        return null !== (Lr = null === (tr = (pr = this.deps).hasPackModel) || void 0 === tr ? void 0 : tr.call(pr, rr)) && void 0 !== Lr && Lr
      }
      disposeGameOutput() {
        const rr = rr => {
          try {
            rr()
          } catch (Lr) {
            console.error("Error freeing client game output", Lr)
          }
        };
        for (const Lr of [...this.liveMeshes]) rr((() => {
          this.disposeGameMesh(Lr)
        }));
        for (const Lr of [...this.livePools]) rr((() => {
          Lr.dispose()
        }));
        rr((() => {
          this.mobModels.disposeAll()
        })), rr((() => {
          this.setGroundArrowStyle(null)
        })), rr((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), rr((() => {
          this.setCrosshairShown(null)
        })), rr((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), rr((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(rr, Lr) {
        const tr = this.tables.idOf(rr.item);
        if (void 0 === tr) return null;
        const pr = new UL(++this.poolKeys, {
          item: tr,
          scale: rr.scale,
          yaw: rr.yaw
        }, Lr, this.poolHost);
        return this.livePools.add(pr), pr
      }
      createMobModel(rr, Lr) {
        return this.mobModels.create(rr, Lr)
      }
      createCosmeticModel(rr, Lr) {
        return this.mobModels.createCosmetic(rr, Lr)
      }
      setRouteChevrons(rr) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !rr || 0 === rr.cells.length) return;
        const Lr = `${rr.colour} ${rr.alpha}`;
        Lr !== this.routeLook && (this.routeLook = Lr, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(rr) {
          const [Lr, tr, pr] = rr[0].pos, sr = [], Kr = [], Cr = [];
          return rr.forEach(((rr, br) => {
            let {
              pos: kr,
              way: [Sr, Rr]
            } = rr;
            const Nr = kr[0] - Lr + .5,
              yr = kr[1] - tr + .04,
              qr = kr[2] - pr + .5,
              [Br, ar] = [.35 * -Rr, .35 * Sr],
              [er, Zr] = [br * xt, (br + 1) * xt],
              vr = sr.length / 3;
            sr.push(Nr - .5 * Sr + Br, yr, qr - .5 * Rr + ar), sr.push(Nr - .5 * Sr - Br, yr, qr - .5 * Rr - ar), sr.push(Nr + .5 * Sr + Br, yr, qr + .5 * Rr + ar), sr.push(Nr + .5 * Sr - Br, yr, qr + .5 * Rr - ar), Kr.push(0, er, 1, er, 0, Zr, 1, Zr), Cr.push(vr, vr + 1, vr + 2, vr + 1, vr + 3, vr + 2)
          })), {
            positions: sr,
            uvs: Kr,
            indices: Cr
          }
        }(rr.cells), {
          kind: "chevronPath",
          colour: rr.colour,
          alpha: rr.alpha
        }, rr.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(rr) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(rr, 250) / 1e3 * 1.2 * xt) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(rr) {
        this.pendingStyle = rr, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const rr = this.owedFrees;
        if (0 === rr.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Lr = this.deps.cmd();
        if (!Lr) return rr.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let tr = 0;
        for (; tr < rr.length && (0, Br._e)(Lr, 0, rr[tr]);) tr++;
        rr.splice(0, tr);
        const pr = this.pendingStyle;
        if (void 0 !== pr) {
          (pr ? (0, Br.dg)(Lr, 0, pr.width, pr.alpha, 1, pr.endAtSolidFace ? 1 : 0) : (0, Br.dg)(Lr, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const sr = this.pendingFar;
        void 0 !== sr && (0, Br.$f)(Lr, 0, null !== sr && void 0 !== sr ? sr : 0, null === sr ? 1 : 0) && (this.pendingFar = void 0);
        const Kr = this.pendingTurn;
        void 0 !== Kr && (0, Br.me)(Lr, 0, Kr.direction, Kr.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(rr, Lr) {
        const tr = this.deps.cmd(),
          pr = ct(rr);
        tr && pr !== Br.bd && (0, Br.lg)(tr, 0, pr, Lr)
      }
      setFacingTolerance(rr, Lr) {
        const tr = this.deps.cmd(),
          pr = ct(rr);
        tr && pr !== Br.bd && lt(tr, pr, Lr)
      }
      forEachEntity(rr) {
        const {
          api: Lr
        } = this;
        for (let tr = 0; tr < Lr.idStr.length; tr++) {
          const pr = Lr.idStr[tr];
          null === pr || jr(Lr.kinds[tr]) || rr(pr)
        }
      }
      getEntityInfo(rr) {
        return this.deps.entityInfo.get(rr)
      }
      isEntityInteractable(rr) {
        const Lr = ct(rr);
        return Lr !== Br.bd && 1 === this.api.queries.entityInteractable(Lr)
      }
      isLocalPlayer(rr) {
        return this.isLocal(rr)
      }
      getLineOwner(rr) {
        var Lr;
        const tr = null === (Lr = this.deps.entityInfo.get(rr)) || void 0 === Lr ? void 0 : Lr.meshOpts;
        if (!tr) return null;
        try {
          const {
            lineToEId: rr
          } = JSON.parse(tr);
          return null !== rr && void 0 !== rr ? rr : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const rr = this.api.apiView;
        return Bt[0] = Br.r.eye(rr, 0, 0), Bt[1] = Br.r.eye(rr, 0, 1), Bt[2] = Br.r.eye(rr, 0, 2), Bt
      }
      getCameraFar() {
        return Br.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(rr) {
        null !== rr && (this.farSet = !0), this.pendingFar = rr, this.flushOwed()
      }
      turnCamera(rr, Lr) {
        this.writeTurn({
          direction: [rr[0], rr[1], rr[2]],
          ms: Lr
        })
      }
      writeTurn(rr) {
        const Lr = this.deps.cmd();
        this.pendingTurn = Lr && !(0, Br.me)(Lr, 0, rr.direction, rr.ms) ? rr : void 0
      }
      clearPickupDelay(rr) {
        const Lr = this.deps.cmd(),
          tr = ct(rr);
        Lr && tr !== Br.bd && (0, Br.qe)(Lr, 0, tr)
      }
      sendChat(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = this.deps.sendCmd();
        return null !== tr && kt(tr, 0, St.d.Chat, (0, or.d)((0, St.o)({
          XC: rr,
          MC: Lr
        })))
      }
      sendCommand(rr) {
        rr.length <= 119 && this.sendChat(`/${rr}`)
      }
      predictedCells(rr, Lr, tr, pr) {
        const sr = this.chunks,
          Kr = [],
          Cr = (rr, Lr, tr, pr, sr) => {
            Kr.push(rr, Lr, tr, pr, this.tables.blockRootId(sr) === this.tables.blockRootId(pr) ? 0 : 1)
          },
          br = sr.Jb(rr, Lr, tr),
          kr = gt(br);
        if (kr) {
          const [pr, Kr, Sr] = [rr - kr.x, Lr - kr.y, tr - kr.z], Rr = jt[sr.Jb(pr, Kr, Sr)], Nr = null === Rr || void 0 === Rr ? void 0 : Rr.positions.some((rr => rr.id === br && rr.x === kr.x && rr.y === kr.y && rr.z === kr.z));
          for (const rr of (Nr && Rr ? Rr : kr.main).positions) sr.Jb(pr + rr.x, Kr + rr.y, Sr + rr.z) === rr.id && Cr(pr + rr.x, Kr + rr.y, Sr + rr.z, 0, rr.id)
        }
        const Sr = gt(pr);
        if (Sr)
          for (const Nr of Sr.main.positions) {
            const [pr, Kr, br] = [rr + Nr.x - Sr.x, Lr + Nr.y - Sr.y, tr + Nr.z - Sr.z];
            Cr(pr, Kr, br, Nr.id, sr.Jb(pr, Kr, br))
          } else Cr(rr, Lr, tr, pr, br);
        const Rr = this.tables;
        if ((0 !== Rr.attachedTopOf(br) || 0 !== Rr.attachedTopOf(pr)) && sr.isLoaded(rr, Lr + 1, tr)) {
          let kr = sr.Jb(rr, Lr + 1, tr);
          for (let pr = 0; pr < Kr.length; pr += 5) Kr[pr] === rr && Kr[pr + 1] === Lr + 1 && Kr[pr + 2] === tr && (kr = Kr[pr + 3]);
          const Sr = this.attachedTopWrite(br, pr, kr);
          void 0 !== Sr && Cr(rr, Lr + 1, tr, Sr, kr)
        }
        return Kr
      }
      attachedTopWrite(rr, Lr, tr) {
        const pr = this.tables,
          sr = pr.attachedTopOf(rr),
          Kr = pr.attachedTopOf(Lr),
          Cr = 0 !== sr && 0 !== tr && pr.blockRootId(tr) === pr.blockRootId(sr);
        return 0 !== sr && 0 !== Kr && pr.blockRootId(rr) === pr.blockRootId(Lr) ? Cr && tr !== Kr ? Kr : void 0 : 0 === Kr || !Cr && 0 !== tr ? Cr ? 0 : void 0 : Kr
      }
    }
    const ut = Br.lc + Br.pc * Br.wc.BYTES,
      Ht = 2147483647,
      Et = new TextDecoder,
      Yt = new TextEncoder,
      Ft = Object.freeze({
        Xb: 0,
        lC: null,
        amountAddedToSlot: 0
      }),
      it = new Proxy({}, {
        get: () => () => Br.kd
      });

    function nt(rr) {
      return Number.isInteger(rr) && rr >= 0 && rr <= 65535
    }

    function Dt(rr) {
      return Number.isInteger(rr) && rr >= 0 && rr <= 4294967295
    }
    class Tt {
      constructor(rr) {
        this.deps = rr, this.Ls = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Br.pc), this.ids = new Uint16Array(Br.pc), this.amounts = new Uint16Array(Br.pc), this.attrRead = new Float64Array(Br.pc).fill(-1), this.stale = new Uint16Array(Br.pc), this.staleVersion = new Uint32Array(Br.pc), this.instances = new Uint32Array(Br.pc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(rr) {
        var Lr;
        return Number.isInteger(rr) && rr >= 0 && rr < this.len && 0 !== this.ids[rr] && null !== (Lr = this.facades[rr]) && void 0 !== Lr ? Lr : null
      }
      QS() {
        return this.slot(this.selected)
      }
      playerItems() {
        const rr = [];
        for (let Lr = 0; Lr < Math.min(Br.xd, this.len); Lr++) rr.push(this.slot(Lr));
        return rr
      }
      freeSlots() {
        let rr = 0;
        for (let Lr = 0; Lr < Math.min(Br.xd - Br.h, this.len); Lr++) 0 === this.ids[Lr] && rr++;
        return rr
      }
      amountOf(rr) {
        let Lr = 0;
        for (let pr = 0; pr < Math.min(Br.xd, this.len); pr++) {
          const sr = this.slot(pr);
          var tr;
          if ((null === sr || void 0 === sr ? void 0 : sr.name) === rr) Lr += null !== (tr = sr.amount) && void 0 !== tr ? tr : 1
        }
        return Lr
      }
      instance(rr) {
        var Lr;
        return null !== (Lr = this.instances[rr]) && void 0 !== Lr ? Lr : 0
      }
      watch(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      touch() {
        this.version++
      }
      flush(rr) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const tr of [...this.listeners]) try {
            tr()
          } catch (Lr) {
            rr(Lr)
          }
        }
      }
      chestOpened(rr, Lr, tr) {
        this.Ls[0] = rr, this.Ls[1] = Lr, this.Ls[2] = tr, this.version++
      }
      refresh() {
        const rr = this.deps.api.apiView,
          Lr = Br.r.inventoryViewPtr(rr, 0),
          tr = Br.r.inventoryVersion(rr, 0),
          pr = Br.r.selectedSlot(rr, 0);
        pr !== this.selected && (this.selected = pr, this.version++);
        const sr = Br.r.slotIcon(rr, 0);
        if (sr !== this.slotIconId && (this.slotIconId = sr, this.iconChanged = !0), Lr === this.viewPtr && tr === this.viewVersion) return;
        this.viewPtr = Lr, this.viewVersion = tr;
        const Kr = this.deps.api.memoryData(Lr, ut, 4, "the inventory view"),
          Cr = Kr ? Math.min(Kr.getUint32(0, !0), Br.pc) : 0;
        Cr !== this.len && (this.len = Cr, this.version++);
        let br = 0;
        for (let kr = 0; kr < Br.pc; kr++) {
          const rr = Br.lc + kr * Br.wc.BYTES,
            Lr = null !== Kr && kr < Cr ? Br.wc.item(Kr, rr) : 0;
          if (0 === Lr || null === Kr) {
            0 !== this.ids[kr] && (this.ids[kr] = 0, this.attrRead[kr] = -1, this.instances[kr]++, this.version++);
            continue
          }
          const tr = Br.wc.amount(Kr, rr),
            pr = Br.wc.attrVersion(Kr, rr);
          Lr === this.ids[kr] && tr === this.amounts[kr] || this.fill(kr, Lr, tr), pr !== this.attrRead[kr] && (this.stale[br] = kr, this.staleVersion[br] = pr, br++)
        }
        br > 0 && this.fetchAttributes(br)
      }
      fill(rr, Lr, tr) {
        const {
          tables: pr
        } = this.deps, sr = Lr !== this.ids[rr];
        let Kr = this.facades[rr];
        Kr || (Kr = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[rr] = Kr), sr && (Kr.name = pr.nameOfId(Lr), Kr.typeObj = pr.itemType(Lr), Kr.attributes = {
          customAttributes: {}
        }, this.attrRead[rr] = -1, this.instances[rr]++), Kr.amount = 0 === tr ? null : tr, this.ids[rr] = Lr, this.amounts[rr] = tr, this.version++
      }
      fetchAttributes(rr) {
        const {
          api: Lr,
          onError: tr
        } = this.deps, pr = Lr.memoryView(Uint16Array, Lr.scratch(), rr, "item_attributes_batch's slots");
        if (!pr) return void this.markRead(rr);
        pr.set(this.stale.subarray(0, rr));
        const sr = Lr.queries.itemAttributesBatch(rr),
          Kr = 4294967295 === sr ? null : Lr.memoryData(Lr.scratch(), sr, 4, "item_attributes_batch's answer");
        if (!Kr) return void this.markRead(rr);
        const Cr = new Uint8Array(Kr.buffer, Kr.byteOffset, sr);
        for (let kr = 0; kr + 8 <= sr;) {
          const rr = Kr.getUint16(kr, !0),
            Lr = Kr.getUint32(kr + 4, !0),
            pr = Cr.subarray(kr + 8, kr + 8 + Lr);
          kr += 8 + (0, yr.ve)(Lr);
          const sr = this.facades[rr];
          if (sr && 0 !== this.ids[rr] && 0 !== Lr) {
            try {
              sr.attributes = JSON.parse(Et.decode(pr))
            } catch (br) {
              tr(br)
            }
            this.version++
          }
        }
        this.markRead(rr)
      }
      markRead(rr) {
        for (let Lr = 0; Lr < rr; Lr++) this.attrRead[this.stale[Lr]] = this.staleVersion[Lr]
      }
      swap(rr, Lr) {
        return nt(rr) && nt(Lr) && this.settle(this.queries().invSwap(rr, Lr))
      }
      move(rr, Lr, tr) {
        return nt(rr) && nt(Lr) && Dt(tr) && this.settle(this.queries().invMove(rr, Lr, tr))
      }
      quickMove(rr, Lr, tr, pr) {
        var sr, Kr;
        if (!nt(rr) || !nt(Lr) || !nt(tr) || null !== pr && !Dt(pr)) return null;
        const Cr = this.queries().invQuickMove(rr, Lr, tr, null === pr ? -1 : Math.min(pr, Ht)),
          br = Cr === Br.kd ? Br.Jb : null !== (sr = null === (Kr = this.extras()) || void 0 === Kr ? void 0 : Kr[1]) && void 0 !== sr ? sr : Br.Jb;
        return this.settle(Cr), br === Br.Jb ? null : br
      }
      remove(rr, Lr, tr) {
        return nt(rr) && Dt(Lr) && this.settle(this.queries().invRemove(rr, Lr, tr ? 1 : 0))
      }
      selectSlot(rr) {
        return nt(rr) && this.settle(this.queries().selectSlot(rr))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(rr, Lr, tr) {
        if (!nt(rr) || !Number.isInteger(Lr)) return !1;
        const [pr, sr, Kr] = tr;
        return this.settle(this.queries().invEnchant(rr, Lr, Math.floor(pr), Math.floor(sr), Math.floor(Kr)))
      }
      craft(rr, Lr, tr) {
        let pr;
        try {
          pr = this.deps.tables.getItemId(rr)
        } catch {
          return Ft
        }
        if (!nt(Lr) || null !== tr && (Number.isNaN(tr) || tr < 0)) return Ft;
        const sr = null === tr || tr > Ht ? -1 : Math.floor(tr),
          Kr = this.queries().craft(pr, Lr, sr);
        let Cr = Ft;
        const br = Kr === Br.kd ? null : this.extras();
        if (br) {
          const [rr, Lr, tr] = br;
          Cr = {
            Xb: rr,
            lC: Lr === Br.Jb ? null : Lr,
            amountAddedToSlot: tr
          }
        }
        return this.settle(Kr), Cr
      }
      salvage(rr, Lr, tr) {
        let pr;
        try {
          pr = this.deps.tables.getItemId(Lr)
        } catch {
          return !1
        }
        return nt(rr) && Number.isInteger(tr) && this.settle(this.queries().salvage(rr, pr, Math.max(Math.min(tr, Ht), -Ht)))
      }
      craftingView(rr, Lr, tr) {
        var pr;
        if (this.stopped) return null;
        const {
          api: sr,
          onError: Kr
        } = this.deps, Cr = rr ? Yt.encode(rr) : null;
        if (null !== Cr) {
          if (Cr.length > 1024) return Kr(new Error(`The crafting station ${rr}'s name is over 1024 bytes`)), null;
          const Lr = sr.memoryView(Uint8Array, sr.scratch(), Cr.length, "crafting_view's station");
          if (!Lr) return null;
          Lr.set(Cr)
        }
        const br = nt(Lr) && nt(tr),
          kr = sr.queries.craftingView(null !== (pr = null === Cr || void 0 === Cr ? void 0 : Cr.length) && void 0 !== pr ? pr : 0, br ? Lr : 0, br ? tr : 0);
        return kr < Br.mb.BYTES ? (sr.reportCorruption(`crafting_view's answer of ${kr} bytes`), null) : sr.memoryData(sr.scratch(), kr, 1, "crafting_view's answer")
      }
      queries() {
        var rr, Lr;
        return !1 === (null === (rr = (Lr = this.deps).beforeOp) || void 0 === rr ? void 0 : rr.call(Lr)) ? (this.stopped = !0, it) : this.deps.api.queries
      }
      extras() {
        const {
          api: rr
        } = this.deps;
        return rr.memoryView(Uint32Array, rr.scratch(), 3, "a sync query's extra words")
      }
      settle(rr) {
        if (rr === Br.hd)(0, bt.e)();
        else if (rr !== Br.kd) {
          const Lr = this.deps.cmd();
          Lr && function(rr, Lr, tr) {
            return (0, bt.e)(), (0, Br.tg)(rr, Lr, tr)
          }(Lr, 0, rr) || this.deps.onError(new Error(`Sync op ${rr}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), rr !== Br.kd
      }
    }
    const Jt = 1 / .6,
      Wt = [0, 1, 0],
      Pt = [0, 0, 0],
      ot = new Uint8Array(0),
      Ot = 1.2 * vL.i.wZ,
      At = new TextEncoder,
      dt = [0, 0, 0],
      It = [0, 0, 0],
      Xt = new Map;

    function Mt(rr) {
      let Lr = Xt.get(rr);
      return Lr || (Xt.size >= 64 && Xt.clear(), Lr = At.encode(`{"emitRate":${rr}}`), Xt.set(rr, Lr)), Lr
    }

    function ht(rr) {
      return Number.isFinite(rr) && rr > 0 ? rr : 0
    }

    function mt(rr, Lr) {
      for (let tr = 0; tr < 3; tr++) {
        const pr = Math.abs(Lr[tr]);
        dt[tr] = rr[tr] - pr, It[tr] = 2 * pr
      }
      return Number.isFinite(dt[0] + dt[1] + dt[2] + It[0] + It[1] + It[2])
    }

    function Gt(rr, Lr) {
      return "pos1" === rr || "pos2" === rr ? void 0 : Lr
    }

    function Qt(rr, Lr, tr) {
      return rr.length > Br.Hd.MaxOpts ? (tr(new Error(`${Lr}'s particle opts are over ${Br.Hd.MaxOpts} bytes of JSON`)), null) : rr
    }
    const Vt = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class zt {
      constructor(rr) {
        this.deps = rr, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(rr, Lr) {
        var tr;
        const pr = this.sink(),
          sr = null !== (tr = Lr.half) && void 0 !== tr ? tr : Pt;
        if (!pr || this.live >= Br.Hd.MaxLiveKeys || this.nextKey > Br.Hd.MaxKey || !mt(Lr.pos, sr)) return Vt;
        const Kr = this.nextKey,
          Cr = Qt(function(rr) {
            var Lr, tr, pr;
            const sr = JSON.stringify({
              texture: "string" === typeof rr.texture ? rr.texture : "smokePuff",
              Ky: rr.Ky,
              minLifeTime: rr.minLifeTime,
              maxLifeTime: rr.maxLifeTime,
              minSize: rr.minSize,
              maxSize: rr.maxSize,
              minEmitPower: rr.minEmitPower,
              maxEmitPower: rr.maxEmitPower,
              emitRate: ht(rr.emitRate),
              gravity: null !== (Lr = rr.gravity) && void 0 !== Lr ? Lr : Pt,
              dir1: null !== (tr = rr.dir1) && void 0 !== tr ? tr : Wt,
              dir2: null !== (pr = rr.dir2) && void 0 !== pr ? pr : Wt,
              colorGradients: rr.colorGradients,
              blendMode: rr.blendMode
            });
            return At.encode(sr)
          }(rr), "createParticles", this.deps.onError);
        return Cr && (0, Br.tf)(pr, 0, Kr, 0, Br.Hd.PresetNone, 0, dt, It, Cr) ? (this.nextKey++, this.live++, this.started = !0, new Ut(this, this.session, Kr, rr, sr)) : Vt
      }
      playEffect(rr) {
        const Lr = this.sink(),
          {
            pos1: tr,
            pos2: pr
          } = rr;
        if (!Lr || !tr || !pr) return;
        for (let Kr = 0; Kr < 3; Kr++) dt[Kr] = Math.min(tr[Kr], pr[Kr]), It[Kr] = Math.abs(pr[Kr] - tr[Kr]);
        if (!Number.isFinite(dt[0] + dt[1] + dt[2] + It[0] + It[1] + It[2])) return;
        const sr = Qt(At.encode(JSON.stringify(rr, Gt)), "playParticleEffect", this.deps.onError);
        sr && (0, Br.nf)(Lr, 0, 0, Br.Hd.PresetNone, Br.Hd.HasBox, 0, dt, It, sr)
      }
      burstPreset(rr, Lr, tr) {
        const pr = this.sink(),
          sr = Math.min(Math.floor(tr), Br.Hd.MaxBurst);
        if (!pr || !Object.hasOwn(Br.bc, rr) || !(sr > 0)) return;
        const Kr = Ot;
        for (let Cr = 0; Cr < 3; Cr++) dt[Cr] = Lr[Cr] - Kr / 2, It[Cr] = Kr;
        Number.isFinite(dt[0] + dt[1] + dt[2]) && (0, Br.nf)(pr, 0, 0, Br.bc[rr], Br.Hd.HasBox, sr, dt, It, ot)
      }
      sessionEnded() {
        this.session++;
        const rr = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !rr || (0, Br.wf)(rr, 0)
      }
      sinkFor(rr) {
        return rr === this.session ? this.deps.cmd() : null
      }
      stop(rr, Lr) {
        const tr = this.sinkFor(rr);
        tr && (0, Br.zf)(tr, 0, Lr) && this.live--
      }
    }
    class Ut {
      constructor(rr, Lr, tr, pr, sr) {
        this.owner = rr, this.session = Lr, this.key = tr, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(sr[0]), Math.abs(sr[1]), Math.abs(sr[2])], this.rate = ht(pr.emitRate), this.emitted = this.rate > 0;
        const Kr = pr.maxLifeTime * Jt * 1e3 + 250;
        this.stopDelayMs = Kr >= 0 ? Math.min(Kr, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(rr, Lr) {
        const tr = this.sink();
        if (tr) {
          if (Lr)
            for (let rr = 0; rr < 3; rr++) this.half[rr] = Math.abs(Lr[rr]);
          mt(rr, this.half) && (0, Br.Bf)(tr, 0, this.key, Br.Hd.HasBox, dt, It, ot)
        }
      }
      setEmitRate(rr) {
        const Lr = this.sink(),
          tr = ht(rr);
        Lr && tr !== this.rate && (0, Br.Bf)(Lr, 0, this.key, 0, Pt, Pt, Mt(tr)) && (this.rate = tr, this.emitted ||= tr > 0)
      }
      emit(rr) {
        const Lr = this.sink(),
          tr = Math.min(Math.floor(rr), Br.Hd.MaxBurst);
        Lr && tr > 0 && (0, Br.nf)(Lr, 0, this.key, Br.Hd.PresetNone, 0, tr, Pt, Pt, ot) && (this.emitted = !0)
      }
      emitPoints(rr, Lr, tr) {
        const pr = this.sink(),
          sr = Math.min(Math.floor(tr), Br.Hd.MaxPoints, Math.floor(Lr.length / 4));
        if (!pr || !(sr > 0) || !Number.isFinite(rr[0] + rr[1] + rr[2])) return;
        const Kr = new Uint8Array(Lr.buffer, Lr.byteOffset, sr * Br.Hd.PointBytes);
        (0, Br.qf)(pr, 0, this.key, sr, rr, Kr) && (this.emitted = !0)
      }
      setDirections(rr, Lr) {
        const tr = this.sink();
        if (!tr || !Number.isFinite(rr[0] + rr[1] + rr[2] + Lr[0] + Lr[1] + Lr[2])) return;
        const pr = At.encode(JSON.stringify({
          dir1: [rr[0], rr[1], rr[2]],
          dir2: [Lr[0], Lr[1], Lr[2]]
        }));
        (0, Br.Bf)(tr, 0, this.key, 0, Pt, Pt, pr)
      }
      stop() {
        const rr = this.sink();
        this.stopped = !0, rr && (this.emitted ? (this.rate > 0 && (0, Br.Bf)(rr, 0, this.key, 0, Pt, Pt, Mt(0)), setTimeout((() => {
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
    const rp = rt.o,
      Lp = new TextDecoder;

    function tp(rr, Lr) {
      const {
        serverIds: tr,
        kinds: pr
      } = rr;
      let sr = 0;
      for (let Kr = 0; Kr < tr.length; Kr++) {
        const rr = tr[Kr];
        if (rr !== Br.bd && !jr(pr[Kr])) {
          if (sr === Lr.length) {
            const rr = new Int32Array(Math.max(64, 2 * sr));
            rr.set(Lr), Lr = rr
          }
          Lr[sr++] = rr
        }
      }
      return {
        ids: Lr,
        count: sr
      }
    }

    function pp(rr, Lr) {
      return rr.length >= Lr ? rr : new Int32Array(Math.max(Lr, 2 * rr.length))
    }

    function sp(rr, Lr, tr, pr) {
      for (let sr = 0; sr < tr; sr += 4096) {
        const Kr = Math.min(4096, tr - sr),
          Cr = rr.memoryView(Int32Array, rr.scratch(), Kr, "entity_info_batch's ids");
        if (!Cr) return !1;
        Cr.set(Lr.subarray(sr, sr + Kr));
        const br = rr.queries.entityInfoBatch(Kr),
          kr = 4294967295 === br ? null : rr.memoryData(rr.scratch(), br, 4, "entity_info_batch's records");
        if (!kr) return !1;
        for (let rr = 0; rr + Br.Rb.BYTES <= br;) {
          const Lr = Br.Rb.len(kr, rr);
          pr(Br.Rb.serverId(kr, rr), Kp(kr, rr, Lr)), rr += Br.Rb.BYTES + (0, yr.ve)(Lr)
        }
      }
      return !0
    }

    function Kp(rr, Lr, tr) {
      var pr, sr, Kr;
      const Cr = Br.Rb.kind(rr, Lr),
        br = 0 === Cr ? null : gr(Cr);
      if (null === br) return null;
      const kr = Br.Rb.variation(rr, Lr),
        Sr = Br.Rb.pose(rr, Lr),
        Rr = Br.Rb.meta(rr, Lr),
        Nr = Br.Rb.mesh(rr, Lr),
        yr = 0 !== (Br.Rb.flags(rr, Lr) & Br.Pb.HasOpts),
        qr = rp[br];
      return Object.freeze({
        type: br,
        variation: kr === Br.dd ? void 0 : null !== (pr = null !== (sr = null === qr || void 0 === qr ? void 0 : qr[kr]) && void 0 !== sr ? sr : null === qr || void 0 === qr ? void 0 : qr[0]) && void 0 !== pr ? pr : "default",
        pose: Sr === Br.kc ? void 0 : null !== (Kr = Br.Eb[Sr]) && void 0 !== Kr ? Kr : Br.Eb[0],
        metaInfo: Rr === Br.kc ? void 0 : Br.Sc[Rr],
        meshKind: Nr === Br.kc ? void 0 : Br.Oc[Nr],
        meshOpts: yr ? Lp.decode(new Uint8Array(rr.buffer, rr.byteOffset + Lr + Br.Rb.BYTES, tr)) : void 0
      })
    }
    const Cp = 1,
      bp = 2;
    class kp {
      constructor(rr) {
        this.deps = rr, this.wanted = 0, this.QS = !1, this.refused = !1
      }
      get on() {
        return this.QS
      }
      want(rr, Lr) {
        this.wanted = Lr ? this.wanted | rr : this.wanted & ~rr;
        const tr = 0 !== this.wanted;
        if (tr === this.QS) return;
        const pr = this.deps.cmd();
        null !== pr ? (0, Br.yg)(pr, 0, tr ? 1 : 0) ? (this.QS = tr, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.QS = !1
      }
    }
    class Sp {
      constructor(rr) {
        this.deps = rr, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(rr) {
        var Lr;
        return this.complete || this.fill(), null !== (Lr = this.entries.get("string" === typeof rr ? rr : String(rr))) && void 0 !== Lr ? Lr : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(rr) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const rr = new Int32Array(2 * this.pending.length);
            rr.set(this.pending), this.pending = rr
          }
          this.pending[this.pendingCount++] = rr
        }
      }
      removed(rr) {
        this.entries.size > 0 && this.entries.delete(String(rr))
      }
      refresh() {
        const rr = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (rr > 0 && this.complete) {
          const {
            api: Lr
          } = this.deps;
          let tr = 0;
          const pr = this.ids = pp(this.ids, rr);
          for (let sr = 0; sr < rr; sr++) {
            const rr = this.pending[sr],
              Kr = Lr.indexById.get(rr);
            void 0 === Kr || jr(Lr.kinds[Kr]) ? this.entries.delete(String(rr)) : pr[tr++] = rr
          }
          tr > 0 && !this.batch(pr, tr) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Cp, !1)
      }
      fill() {
        const {
          api: rr
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: rr
          } = this.deps, Lr = rr.on;
          rr.want(Cp, !0), !Lr && rr.on && (this.refill = this.midFrame)
        }
        const {
          ids: Lr,
          count: tr
        } = tp(rr, this.ids);
        this.ids = Lr, tr > 0 && !this.batch(Lr, tr) && (this.refill = !0)
      }
      batch(rr, Lr) {
        return sp(this.deps.api, rr, Lr, ((rr, Lr) => {
          null === Lr ? this.entries.delete(String(rr)) : this.entries.set(String(rr), Lr)
        }))
      }
    }
    var Rp = tr(6082);

    function Np(rr) {
      if ("message" !== rr.type || rr.XC !== Rp.ic.NewClientOptions || rr.payloadKind !== yr.zc.Msgpack) return null;
      const Lr = (0, or.b)(rr.payload);
      if (null === Lr || "object" !== typeof Lr || Array.isArray(Lr)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Lr
    }
    var yp = tr(1378),
      qp = tr(38878);

    function Bp(rr, Lr, tr, pr, sr, Kr, br) {
      var kr, Sr, Rr;
      switch (rr) {
        case Br.ce.ToggleMenu: {
          const rr = Br.K[Lr];
          Cr.l.qN("toggleMenu", void 0 === rr ? "inventory" : `inventory|${rr}`);
          break
        }
        case Br.ce.EditBoard:
          Cr.l.qN("EditBoard", {
            pos: 0 === Lr ? null : tr
          });
          break;
        case Br.ce.EditCodeBlock:
        case Br.ce.ViewCodeBlock:
          Cr.l.qN("EditCodeBlock", {
            pos: tr,
            canChangePos: rr === Br.ce.EditCodeBlock
          });
          break;
        case Br.ce.EditCustomLobbyBlock:
          Cr.l.qN("EditCustomLobbyBlock", {
            pos: tr
          });
          break;
        case Br.ce.OpenIronChest:
          Cr.l.qN("OpenIronChest", {
            pos: tr
          });
          break;
        case Br.ce.EditNameTag:
          Cr.l.qN("EditNameTag", null !== (kr = null === (Sr = sr.QS()) || void 0 === Sr || null === (Rr = Sr.attributes.customAttributes) || void 0 === Rr ? void 0 : Rr.text) && void 0 !== kr ? kr : "");
          break;
        case Br.ce.EditBook: {
          var Nr, yr, ar;
          const rr = null === (Nr = sr.QS()) || void 0 === Nr ? void 0 : Nr.attributes;
          Cr.l.qN("EditBook", {
            pages: (0, yp.S)(null === rr || void 0 === rr || null === (yr = rr.customAttributes) || void 0 === yr ? void 0 : yr.pages),
            title: null !== (ar = null === rr || void 0 === rr ? void 0 : rr.customDisplayName) && void 0 !== ar ? ar : "Title",
            isPublished: !(null === rr || void 0 === rr || !rr.customDescription)
          });
          break
        }
        case Br.ce.CantChangeBlock:
          ! function(rr, Lr) {
            const tr = Lr.getClientOption("cantChangeError"),
              pr = Lr.getClientOption(rr ? "cantBuildError" : "cantBreakError"),
              sr = rr ? tr : pr;
            (Lr.getClientOption("canChange") || sr || "You cannot modify this block" !== tr) && Cr.l.qN("showBottomMessage", {
              message: pr || tr,
              type: "Error"
            })
          }(1 === Lr, Kr);
          break;
        case Br.ce.MiddleBarStart:
          Cr.l.qN("middleScreenBarInitiate", {
            duration: pr,
            Pt: 1 === tr[0],
            horizBarRemOffset: Lr
          });
          break;
        case Br.ce.MiddleBarStop:
          Cr.l.qN("middleScreenBarRemove");
          break;
        case Br.ce.Hitmarker:
          Cr.l.qN("localGunHitmarker", {
            LL: 1 === Lr
          });
          break;
        case Br.ce.ShotsLeft:
          Cr.l.qN("localPlayerNewShotsLeft", pr);
          break;
        case Br.ce.AimingOverlay:
          Cr.l.qN("aimingOverlay", 3 === (3 & Lr) ? "sniper" : "none");
          break;
        case Br.ce.BottomMessage:
          Cr.l.qN("showBottomMessage", JSON.parse(br()));
          break;
        case Br.ce.Crosshair:
          sr.inaccuracy = (0, Or.f)(pr), (0, qp.e)().crosshairAccuracy(sr.inaccuracy);
          break;
        case Br.ce.ChargeStage:
          break;
        case Br.ce.EmoteWheelClose:
          Cr.l.qN("requestEmoteWheelClose");
          break;
        case Br.ce.BlockMined:
          Cr.l.qN("localBlockMined");
          break;
        default:
          throw new qr.d(`UiEvent of no kind: what ${rr}`)
      }
    }
    var ap = tr(40234),
      ep = tr(35944),
      Zp = tr(2275),
      vp = tr(38957),
      wp = tr(35955),
      xp = tr(6067);
    const jp = 10,
      gp = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      cp = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      lp = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function fp(rr, Lr) {
      let tr, pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Kr = () => (tr = (0, Zp.p)(tr, Lr()), tr);
      return {
        current: Kr,
        watch(Lr) {
          const tr = () => {
              Lr(Kr())
            },
            Cr = [rr.watch(tr)];
          return null !== pr && Cr.push((0, Zp.s)((rr => {
            rr.some(pr) && tr()
          }))), null !== sr && Cr.push(sr(tr)), () => {
            for (const rr of Cr) rr()
          }
        }
      }
    }

    function Hp(rr) {
      return rr && {
        name: rr.name,
        amount: rr.amount,
        attributes: rr.attributes
      }
    }
    const Ep = new WeakMap;

    function Yp(rr) {
      let Lr = Ep.get(rr);
      return void 0 === Lr && (Lr = (0, wp.creativeItemIds)().map((Lr => ({
        name: rr.nameOfId(Lr),
        amount: rr.isStackableId(Lr) ? 1 : null,
        attributes: (0, ap.b)("Gun" === (0, wp.itemTypeOf)(Lr) ? {
          type: "Gun",
          clipSize: (0, wp.clipSizeOf)(Lr)
        } : void 0)
      }))), Ep.set(rr, Lr)), Lr
    }

    function Fp(rr, Lr, tr, pr) {
      const sr = Lr => (rr.flush(pr), Lr),
        Kr = tr => {
          var pr, sr, Kr, Cr, br, kr, Sr;
          const Rr = rr.slot(tr);
          if (!Rr) return null;
          const {
            rootName: Nr,
            metaStr: yr
          } = Lr.getMetaInfo(Rr.name);
          return {
            name: Rr.name,
            amount: Rr.amount,
            attributes: Rr.attributes,
            instance: rr.instance(tr),
            displayName: null !== (pr = Rr.attributes.customDisplayName) && void 0 !== pr ? pr : Lr.getDisplayName(Nr),
            requiresAmmo: "RequiresAmmo" === yr,
            clipSize: null !== (sr = null !== (Kr = null === (Cr = Rr.attributes.customAttributes) || void 0 === Cr || null === (br = Cr.gunStats) || void 0 === br ? void 0 : br.clipSize) && void 0 !== Kr ? Kr : null === (kr = Lr.getGunStats(Nr)) || void 0 === kr ? void 0 : kr.clipSize) && void 0 !== sr ? sr : null === (Sr = Rr.typeObj) || void 0 === Sr ? void 0 : Sr.clipSize
          }
        },
        br = function(rr, Lr) {
          let tr = null,
            pr = {
              focus: null,
              recipes: [],
              detail: null
            },
            sr = -1;
          const Kr = new Set;
          return {
            read() {
              var Kr, Cr;
              if (null === tr) return null !== pr.focus && (pr = {
                ...pr,
                focus: null
              }), pr;
              if (pr.focus === tr && sr === rr.changes) return pr;
              if (sr = rr.changes, 0 === rr.length) return pr = {
                focus: tr,
                recipes: [],
                detail: null
              }, pr;
              let br = 0;
              if (null !== tr.recipe) try {
                br = Lr.getItemId(tr.recipe.name)
              } catch {}
              const kr = rr.craftingView(tr.station, br, null !== (Kr = null === (Cr = tr.recipe) || void 0 === Cr ? void 0 : Cr.Ib) && void 0 !== Kr ? Kr : 0);
              return pr = null === kr ? {
                focus: tr,
                recipes: [],
                detail: null
              } : function(rr, Lr, tr) {
                let pr = Br.mb.BYTES;
                const sr = [];
                for (let Rr = Br.mb.recipes(rr, 0); Rr > 0; Rr--) {
                  const tr = Br.db.flags(rr, pr),
                    Kr = {
                      name: Lr.nameOfId(Br.db.item(rr, pr)),
                      Ib: Br.db.recipe(rr, pr),
                      requires: [],
                      produces: Br.db.produces(rr, pr),
                      haveIngredients: 0 !== (tr & Br.ab.HaveIngredients),
                      listed: 0 !== (tr & Br.ab.Listed)
                    };
                  let Cr = Br.db.requires(rr, pr);
                  for (pr += Br.db.BYTES; Cr > 0; Cr--) {
                    const tr = Br.fb.items(rr, pr);
                    Kr.requires.push({
                      items: Dp(rr, pr + Br.fb.BYTES, tr, Lr),
                      amt: Br.fb.amount(rr, pr)
                    }), pr += Br.fb.BYTES + 2 * tr
                  }
                  sr.push(Kr)
                }
                const Kr = Br.mb.flags(rr, 0);
                if (null === tr.recipe || 0 === (Kr & Br.ib.Detail)) return {
                  focus: tr,
                  recipes: sr,
                  detail: null
                };
                const Cr = {},
                  br = {};
                for (let Rr = Br.mb.ingredients(rr, 0); Rr > 0; Rr--) {
                  const tr = Br.Z.item(rr, pr),
                    sr = Br.Z.from(rr, pr),
                    Kr = Br.Z.amount(rr, pr);
                  pr += Br.Z.BYTES;
                  const kr = sr === Br.G ? null : Dp(rr, pr, sr, Lr);
                  if (null !== kr && (pr += 2 * sr), 0 === tr) continue;
                  const Sr = Lr.nameOfId(tr);
                  Cr[Sr] = Kr, null !== kr && (br[Sr] = kr)
                }
                const {
                  name: kr,
                  Ib: Sr
                } = tr.recipe;
                return {
                  focus: tr,
                  recipes: sr,
                  detail: {
                    name: kr,
                    Ib: Sr,
                    craftAllTimes: Br.mb.craftAllTimes(rr, 0),
                    roomForOne: 0 !== (Kr & Br.ib.RoomForOne),
                    resultStackable: Boolean(Lr.getItemStat(kr, "stackable")),
                    amounts: Cr,
                    ingredientsCraftedFrom: br
                  }
                }
              }(kr, Lr, tr), pr
            },
            setFocus(rr) {
              tr = rr;
              for (const Lr of [...Kr]) Lr()
            },
            watchFocus: rr => (Kr.add(rr), () => {
              Kr.delete(rr)
            })
          }
        }(rr, Lr);
      return {
        states: {
          inventory: fp(rr, (() => {
            const tr = rr.length;
            if (0 === tr) return gp;
            const pr = [];
            for (let Lr = 0; Lr < Br.xd; Lr++) pr.push(Hp(rr.slot(Lr)));
            const sr = rr.slotIcon,
              Kr = pr[rr.selectedSlot];
            0 !== sr && Kr && (pr[rr.selectedSlot] = {
              ...Kr,
              icon: Lr.nameOfId(sr)
            });
            const Cr = !0 === Lr.getClientOption("creative");
            let br = [],
              kr = null;
            if (tr > Br.xd) {
              for (let Lr = Br.xd; Lr < tr; Lr++) br.push(Hp(rr.slot(Lr)));
              kr = {
                type: null,
                pos: [...rr.Ls],
                numSlots: tr - Br.xd,
                ironChest: null
              }
            } else Cr && (br = Yp(Lr));
            return {
              player: pr,
              chestOrCreative: br,
              chest: kr,
              creative: Cr,
              selectedSlot: rr.selectedSlot,
              freeSlots: rr.freeSlots()
            }
          }), (0, Zp.m)("creative")),
          hotbar: fp(rr, (() => {
            if (0 === rr.length) return cp;
            const Lr = [];
            for (let rr = 0; rr < jp; rr++) Lr.push(Kr(rr));
            return {
              items: Lr,
              ammo: rr.amountOf("Ammo"),
              selectedSlot: rr.selectedSlot
            }
          }), (0, Zp.j)("DisplayName", "GunStats")),
          crafting: fp(rr, br.read, null, br.watchFocus),
          heldItemAim: fp(rr, (() => {
            var Lr;
            if (!tr()) return lp;
            const pr = null === (Lr = rr.QS()) || void 0 === Lr ? void 0 : Lr.typeObj,
              sr = "Gun" === (null === pr || void 0 === pr ? void 0 : pr.type);
            return {
              gun: sr,
              aimable: sr || !0 === (null === pr || void 0 === pr ? void 0 : pr.showsAimingUi),
              chargeName: "Chargeable" === (null === pr || void 0 === pr ? void 0 : pr.type) ? pr.name : null
            }
          }), null, (rr => function(rr, Lr) {
            let tr = rr();
            return (0, xp.y)((() => {
              const pr = rr();
              pr !== tr && (tr = pr, Lr(pr))
            }))
          }(tr, rr)))
        },
        events: {
          hotbarSlotRequested: (0, Zp.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Zp.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, Zp.c)("numkeyPressed"),
          inventoryDropRequested: (0, Zp.c)("DropInvenItem"),
          chestToggled: (0, Zp.c)("chestToggleFromServer"),
          chestRefreshed: (0, Zp.c)("chestRefreshedFromServer", np),
          inventorySynced: (0, Zp.c)("syncedInvenFromServer", np),
          enchantingTableOpened: (0, Zp.c)("enchantingTable", (rr => {
            let {
              position: tr,
              Jb: pr
            } = rr;
            return {
              position: [...tr],
              blockName: Lr.getMetaInfo(pr).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Lr) {
            rr.selectSlot(Lr), rr.flush(pr)
          },
          removeInventoryItem(Lr) {
            let {
              slot: tr,
              amount: pr,
              drop: Kr
            } = Lr;
            return sr(rr.remove(tr, pr, Kr))
          },
          swapInventorySlots(Lr) {
            let {
              a: tr,
              b: pr
            } = Lr;
            return sr(rr.swap(tr, pr))
          },
          moveInventoryItem(Lr) {
            let {
              from: tr,
              to: pr,
              amount: Kr
            } = Lr;
            return sr(rr.move(tr, pr, Kr))
          },
          quickMoveInventoryItem(Lr) {
            let {
              slot: tr,
              start: pr,
              end: Kr,
              amount: Cr
            } = Lr;
            return sr(rr.quickMove(tr, pr, Kr, Cr))
          },
          closeChest() {
            rr.closeChest(), rr.flush(pr), Cr.l.qN("chestClosedByPlayer")
          },
          focusCrafting(rr) {
            br.setFocus(rr)
          },
          craftRecipe(Lr) {
            let {
              name: tr,
              Ib: pr,
              times: Kr
            } = Lr;
            return sr(rr.craft(tr, pr, Kr))
          },
          salvageItem(Lr) {
            let {
              slot: tr,
              name: pr,
              amount: Kr
            } = Lr;
            return sr(rr.salvage(tr, pr, Kr))
          },
          enchantItem(Lr) {
            let {
              slot: tr,
              level: pr,
              tablePos: sr
            } = Lr;
            rr.enchant(tr, pr, sr)
          }
        },
        queries: {
          enchantingOffer(tr) {
            let {
              slot: pr,
              blockName: sr
            } = tr;
            return function(rr, Lr, tr, pr) {
              const sr = rr.slot(tr);
              if (!sr || !Lr.getClientOption("canCraft") || !(0, ep.q)(pr) || (0, ep.n)(sr.attributes)) return ip;
              const Kr = (0, wp.enchantmentPerksOf)(Lr.getItemId(sr.name));
              if (0 === Kr.length) return ip;
              const Cr = [];
              for (let br = 0; br < vp.c; br++) {
                const {
                  commonProb: rr,
                  uncommonProb: Lr,
                  rareProb: tr,
                  epicProb: sr,
                  legendaryProb: Kr,
                  level: kr
                } = (0, ep.h)(pr, br);
                Cr.push({
                  level: kr,
                  odds: [rr, Lr, tr, sr, Kr].map((rr => 100 * rr))
                })
              }
              return {
                perks: [...Kr],
                options: Cr
              }
            }(rr, Lr, pr, sr)
          }
        }
      }
    }
    const ip = Object.freeze({
      perks: [],
      options: []
    });

    function np() {
      return null
    }

    function Dp(rr, Lr, tr, pr) {
      const sr = [];
      for (let Kr = 0; Kr < tr; Kr++) {
        const tr = rr.getUint16(Lr + 2 * Kr, !0);
        0 !== tr && sr.push(pr.nameOfId(tr))
      }
      return sr
    }
    class Tp {
      constructor(rr) {
        this.api = rr, this.positions = new Map, this.targeted = {
          Grr: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          He: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(rr) {
        let Lr = this.positions.get(rr);
        return Lr || (this.api.checkValid(rr) || this.api.isLocal(rr) ? (Lr = [NaN, NaN, NaN], this.api.readPosition(rr, Lr), this.positions.set(rr, Lr), Lr) : null)
      }
      ztr() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Lr, tr] of this.positions) this.api.readPosition(Lr, tr) || this.api.checkValid(Lr) || this.api.isLocal(Lr) || this.positions.delete(Lr);
        const rr = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Br.r.playerFlags(rr, 0) & Br.Id.Breaking) && Br.r.breakingProgress(rr, 0) >= 0, this.isBreaking)
          for (let Lr = 0; Lr < 3; Lr++) this.breaking[Lr] = Br.r.breakingPos(rr, 0, Lr)
      }
      refreshTarget() {
        const rr = this.api.apiView,
          Lr = Br.r.targetBlockId(rr, 0);
        if (this.hasTarget = Lr !== Br.cd, this.hasTarget) {
          const tr = this.targeted;
          tr.Grr = Lr;
          for (let Lr = 0; Lr < 3; Lr++) tr.position[Lr] = Br.r.targetBlock(rr, 0, Lr), tr.normal[Lr] = Br.r.targetNormal(rr, 0, Lr), tr.He[Lr] = Br.r.targetAdjacent(rr, 0, Lr)
        }
      }
      despawned(rr) {
        const Lr = this.positions.get(rr);
        Lr && !this.api.isLocal(rr) && (Lr.fill(NaN), this.positions.delete(rr))
      }
    }
    var Jp = tr(43397),
      Wp = tr(43378),
      Pp = tr(38539),
      op = tr(38640);
    const Op = 1,
      Ap = 2;
    class dp {
      constructor() {
        this.game = new op.i, this.client = new op.i, this.QS = 0, this.movesFly = null
      }
      setGame(rr) {
        if (null === rr || "object" !== typeof rr) return !1;
        const {
          key: Lr,
          value: tr
        } = rr;
        return "string" === typeof Lr && (this.game.setBooleanType(Lr, Boolean(tr)), !0)
      }
      setClient(rr, Lr) {
        this.client.setBooleanType(rr, Lr)
      }
      clearGame() {
        this.game = new op.i, this.movesFly = null
      }
      setMovesFly(rr) {
        this.movesFly = rr
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Op : 0) | (this.client._getTotalBooleanVal() ? Ap : 0)
      }
      write(rr) {
        const Lr = this.perms(),
          {
            movesFly: tr
          } = this;
        if (Lr === this.QS && null === tr) return !0;
        let pr = Br.Sb.Keep;
        return null !== tr && (pr = tr ? Br.Sb.On : Br.Sb.Off), !(!rr || !(0, Br.Ee)(rr, 0, pr, Lr, tr ? 1 : 0)) && (this.QS = Lr, this.movesFly = null, !0)
      }
    }
    var Ip = tr(43525);
    class Xp {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = rr, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: br.d,
          get y() {
            return Lr()
          }
        }
      }
      get hasView() {
        const rr = this.api.apiView,
          Lr = Br.r.viewProj;
        return 0 !== Lr(rr, 0, 3) || 0 !== Lr(rr, 0, 7) || 0 !== Lr(rr, 0, 11) || 0 !== Lr(rr, 0, 15)
      }
      get cameraPosition() {
        const rr = this.api.apiView,
          {
            eye: Lr
          } = this;
        for (let tr = 0; tr < 3; tr++) Lr[tr] = Br.r.eye(rr, 0, tr);
        return Lr
      }
      get cameraDirection() {
        const rr = this.api.apiView,
          Lr = Br.r.viewProj,
          tr = Lr(rr, 0, 3),
          pr = Lr(rr, 0, 7),
          sr = Lr(rr, 0, 11),
          Kr = Math.hypot(tr, pr, sr),
          {
            forward: Cr
          } = this;
        return Kr > 0 && (Cr[0] = tr / Kr, Cr[1] = pr / Kr, Cr[2] = sr / Kr), Cr
      }
      get cameraHeading() {
        return Br.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Br.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Br.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Br.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(rr) {
        return this.screenPos(rr, !0)
      }
      screenPos(rr, Lr) {
        this.clip(rr, Lr);
        const {
          clipX: tr,
          clipY: pr,
          clipW: sr
        } = this;
        if (sr > 0) {
          const rr = tr / sr * 50,
            Lr = -pr / sr * 50;
          return Math.abs(rr) <= this.screenBandPct.x && Math.abs(Lr) <= this.screenBandPct.y ? {
            x: 50 + rr,
            y: 50 + Lr
          } : this.clampToBand(rr, Lr)
        }
        const Kr = this.cameraPosition,
          Cr = Math.hypot(rr[0] - Kr[0], rr[1] - Kr[1], rr[2] - Kr[2]),
          br = this.api.apiView,
          kr = Br.r.viewProj,
          Sr = Cr > 0 ? tr / Cr : 0,
          Rr = Cr > 0 ? -pr / Cr : 0,
          Nr = Math.hypot(kr(br, 0, 1), kr(br, 0, 5), kr(br, 0, 9)),
          yr = Sr / Math.hypot(kr(br, 0, 0), kr(br, 0, 4), kr(br, 0, 8)),
          qr = Rr / Nr,
          ar = !(Math.abs(yr) >= .001 || Math.abs(qr) >= .001);
        return this.clampToBand(Sr, ar ? -(Nr || 1) : Rr)
      }
      projectDirectionToScreenPos(rr) {
        if (!this.hasView) return;
        const Lr = this.cameraPosition,
          tr = this.along;
        for (let pr = 0; pr < 3; pr++) tr[pr] = Lr[pr] + 10 * rr[pr];
        return this.screenPos(tr, !1)
      }
      projectWorldPosToViewport(rr) {
        this.clip(rr, !0);
        const {
          clipX: Lr,
          clipY: tr,
          clipW: pr
        } = this;
        return pr > 0 ? {
          x: 50 + Lr / pr * 50,
          y: 50 - tr / pr * 50
        } : null
      }
      clip(rr, Lr) {
        Lr && (0, Ip.d)();
        const tr = this.api.apiView,
          pr = rr[0] - Br.r.origin(tr, 0, 0),
          sr = rr[1] - Br.r.origin(tr, 0, 1),
          Kr = rr[2] - Br.r.origin(tr, 0, 2),
          Cr = Br.r.viewProj;
        this.clipX = Cr(tr, 0, 0) * pr + Cr(tr, 0, 4) * sr + Cr(tr, 0, 8) * Kr + Cr(tr, 0, 12), this.clipY = Cr(tr, 0, 1) * pr + Cr(tr, 0, 5) * sr + Cr(tr, 0, 9) * Kr + Cr(tr, 0, 13), this.clipW = Cr(tr, 0, 3) * pr + Cr(tr, 0, 7) * sr + Cr(tr, 0, 11) * Kr + Cr(tr, 0, 15)
      }
      clampToBand(rr, Lr) {
        return (0, br.g)(rr, Lr, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Mp = tr(6093);
    const hp = new TextEncoder,
      mp = new Uint8Array(Br.O * Br.M);
    class Gp {
      constructor() {
        this.buttons = [], this.QS = !0
      }
      set(rr) {
        this.buttons = rr, this.QS = !1
      }
      attached() {
        this.QS = 0 === this.buttons.length
      }
      write(rr) {
        if (this.QS) return;
        const Lr = new Uint8Array(Br.O),
          tr = new Uint8Array(Br.O);
        let pr = 0,
          sr = 0;
        for (const {
            id: Kr,
            keycode: Cr
          }
          of this.buttons) {
          if (pr === Br.O) break;
          const {
            read: rr,
            written: br
          } = hp.encodeInto(Kr, mp.subarray(sr, sr + Br.M));
          if (rr < Kr.length) continue;
          const kr = Mp.l[Cr];
          Lr[pr] = "number" === typeof kr ? kr : 0, tr[pr] = br, pr++, sr += br
        }
        this.QS = (0, Br.le)(rr, 0, pr, Lr, tr, mp.subarray(0, sr))
      }
    }

    function Qp(rr, Lr, tr) {
      const pr = hp.encode(Lr);
      return pr.length <= Br.M && function(rr, Lr, tr, pr) {
        return (0, bt.e)(), (0, Br.Ef)(rr, Lr, tr, pr)
      }(rr, 0, tr ? 1 : 0, pr)
    }
    var Vp = tr(41601);
    const zp = new TextDecoder,
      Up = new TextEncoder,
      rs = new Uint8Array(0),
      Ls = [0, 0, 0],
      ts = {
        off: Br.Kd.Off,
        key: Br.Kd.Key,
        touch: Br.Kd.Touch
      };
    class ps {
      constructor(rr) {
        var Lr;
        this.options = rr, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Gp, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ur.k.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new dp, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.jN = rr => {
          if ((0, qr.i)(rr)) throw rr;
          this.onError(rr)
        }, this.api = rr.api, this.tables = rr.tables, this.onError = null !== (Lr = rr.onError) && void 0 !== Lr ? Lr : rr => {
          console.error("Error in client game callback", rr)
        }, this.renderFrame = new Xp(this.api, rr.screenBandY), this.live = new Tp(this.api), this.chunks = new RL(this.api.memory, (() => this.api.apiView)), this.items = new Tt({
          api: this.api,
          tables: rr.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: rr.beforeOp
        });
        const tr = () => this.stopped() ? null : this.cmd,
          pr = () => this.sessionLive;
        this.entityInfoWatch = new kp({
          cmd: tr,
          onError: this.onError
        }), this.entityInfo = new Sp({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: pr
        }), this.particles = new zt({
          cmd: tr,
          isSessionLive: pr,
          onError: this.onError
        }), this.clientApi = new ft({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: rr.tables,
          cmd: tr,
          sendCmd: () => this.sendCmd(),
          isSessionLive: pr,
          beforeWrite: () => {
            var Lr;
            if (this.stopped()) return !1;
            const tr = this.generation;
            return !1 !== (null === (Lr = rr.beforeWrite) || void 0 === Lr ? void 0 : Lr.call(rr)) && tr === this.generation
          },
          playerDbId: () => {
            const rr = this.session;
            if (null === rr) throw new Error("No game session has started, so the local player has no DB id");
            return rr.playerDbId
          },
          playSound: rr.playSound,
          preloadSounds: rr.preloadSounds,
          hasPackModel: rr.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new mr({
          api: this.api,
          reportError: Lr => {
            var tr;
            this.jN(Lr), null === (tr = rr.reportCameraFault) || void 0 === tr || tr.call(rr, Lr)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: rr.cameraScreen,
          showFacing: rr.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Fp(this.items, this.tables, (() => this.localPlayerAlive()), this.jN), this.itemSources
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
      clickCodeBlock(rr) {
        const Lr = this.sessionLive ? this.sendCmd() : null;
        return null !== Lr && (tr = Lr, pr = 0, sr = rr[0], Kr = rr[1], Cr = rr[2], (0, bt.e)(), (0, Br.te)(tr, pr, sr, Kr, Cr));
        var tr, pr, sr, Kr, Cr
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(rr) {
        const Lr = this.liveCmd();
        return null === Lr ? (this.pendingZoom = rr, !1) : (this.pendingZoom = null, (0, Br.qg)(Lr, 0, rr, 1))
      }
      MJ(rr) {
        const Lr = this.stopped() ? null : this.cmd;
        return null !== Lr && (0, Br.ng)(Lr, 0, rr ? 1 : 0)
      }
      respawn() {
        const rr = this.sessionLive ? this.sendCmd() : null;
        return null !== rr && (Lr = rr, tr = 0, (0, bt.e)(), (0, Br.Tf)(Lr, tr));
        var Lr, tr
      }
      bindCustomButtonKeys(rr) {
        this.customButtons.set(rr)
      }
      pressCustomButton(rr, Lr) {
        const tr = this.sessionLive ? this.sendCmd() : null;
        return null !== tr && Qp(tr, rr, Lr)
      }
      padMove(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this.liveCmd();
        return null !== Cr && (0, Br.jf)(Cr, 0, rr, Lr, tr, pr, sr, Kr)
      }
      thirdPersonFor(rr) {
        const Lr = this.liveCmd();
        return null !== Lr && (0, Br.vg)(Lr, 0, null !== rr && void 0 !== rr ? rr : 1 / 0)
      }
      send(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== pr && kt(pr, tr ? yr.Bd : 0, rr, (0, or.d)(Lr))
      }
      socketAttached(rr) {
        this.openSocket = rr, this.socketLeftSinceAttach = !1
      }
      socketDetached(rr) {
        this.openSocket === rr && (this.openSocket = 0)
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
      attach(rr) {
        const Lr = () => rr.isStopped;
        this.stopped = Lr, this.cmd = rr.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const tr = this.api.apiView;
        this.overflowGen = Br.r.eventOverflowGen(tr, 0), this.resyncOwed = 0 !== Br.r.eventOverflowMask(tr, 0), rr.setGameHost(this), rr.setEventWalker((rr => {
          this.api.walk(rr, this, Lr)
        }))
      }
      watchPromptPick(rr) {
        this.promptWatch = rr, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : ss(Br.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Br.tc.None : Br.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Br.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === rr || rr >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, rr, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(rr) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(rr)
      }
      netEvent(rr) {
        "connection" === rr.type ? rr.phase === yr.L.Activated && rr.conn !== this.activeConn && rr.conn > this.closedThrough ? (this.endSession(), this.activeConn = rr.conn, this.endGameGrants(), this.dropGameCamera()) : rr.phase !== yr.L.Left && rr.phase !== yr.L.Closed || rr.conn !== this.activeConn ? rr.phase === yr.L.Resumed && 0 !== this.activeConn && rr.conn > this.closedThrough && (this.activeConn = rr.conn) : this.closeGame() : rr.conn === this.activeConn && 0 !== rr.conn && (rr.XC === Wp.v ? this.gunHit(rr.payload) : rr.XC === Rp.ic.EditItemCraftingRecipes || rr.XC === Wp.N ? this.items.touch() : (this.serverOptions(rr), this.gameMessage(rr)));
        const Lr = this.options.onNetEvent;
        Lr && this.guard((() => {
          Lr(rr)
        }))
      }
      serverOptions(rr) {
        const Lr = this.options.serverOptions,
          tr = Lr ? this.decoded(Np, rr) : null;
        if (Lr && tr) {
          this.guard((() => {
            Lr.applyNewClientOptions(tr)
          }));
          const rr = tr.holdThirdPerson;
          void 0 !== rr && (this.thirdPersonWanted = rr, this.writeOwedThirdPerson())
        }
      }
      gameMessage(rr) {
        let Lr = null;
        try {
          Lr = function(rr) {
            if ("message" !== rr.type || rr.XC !== Rp.ic.GameCodeMessage || rr.payloadKind !== yr.zc.Msgpack) return null;
            const Lr = (0, or.b)(rr.payload);
            if (null === Lr || "object" !== typeof Lr || "string" !== typeof Lr.messageType) throw new Error("GameCodeMessage without a messageType");
            return Lr
          }(rr)
        } catch (tr) {
          this.sessionLive && this.onError(tr)
        }
        if (Lr) {
          const {
            messageType: rr,
            data: tr
          } = Lr;
          if ((0, Fr.f)(rr)) return void this.guard((() => {
            (0, Fr.e)(rr, tr)
          }));
          "freeCamPerms" === rr && this.freeCam.setGame(tr) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Lr => {
            Lr.onReceivedMessageFromServer(rr, tr)
          }))
        }
      }
      decoded(rr, Lr) {
        try {
          return rr(Lr)
        } catch (tr) {
          return this.onError(tr), null
        }
      }
      setClientFreeCameraGrant(rr, Lr) {
        this.freeCam.setClient(rr, Lr), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(rr) {
        this.freeCam.setMovesFly(rr), this.writeFreeCam()
      }
      setBlockHighlight(rr) {
        this.highlight = rr, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const rr = this.thirdPersonWanted;
        rr !== this.thirdPersonHeld && this.thirdPersonFor(rr ? void 0 : 0) && (this.thirdPersonHeld = rr)
      }
      writeOwedHighlight() {
        const rr = this.liveCmd();
        if (null === rr || !this.highlightOwed) return;
        const Lr = this.highlight;
        this.highlightOwed = null === Lr ? !(0, Br.Se)(rr, 0, Ls, Ls, 0) : !(0, Br.Se)(rr, 0, Lr.pos, Lr.normal, 1)
      }
      localPlayerBound(rr) {
        var Lr, tr;
        if (0 === this.activeConn || this.sessionLive && rr === this.boundId) return;
        const pr = this.sessionLive;
        let sr, Kr, Cr, br;
        this.endSession(), pr && this.restartGameCamera();
        try {
          var kr;
          this.session = null;
          const rr = this.options.sessionInfo(this.activeConn);
          if (this.session = rr, !rr) return;
          sr = rr.gameNameWithVariation, Kr = null !== (kr = (0, Hr.dc)(sr)) && void 0 !== kr ? kr : void 0, Cr = (0, Er.q)(rr.lobbyName), br = (0, Er.J)(rr.lobbyName)
        } catch (vr) {
          return void this.onError(vr)
        }
        const Sr = {
          localPlayerId: String(rr)
        };
        let Rr = {},
          Nr = [];
        try {
          var yr, qr;
          Rr = null !== (yr = null === (qr = this.options.gameFactory((0, Hr.ic)(sr))) || void 0 === qr ? void 0 : qr(br, Cr, Kr, Sr)) && void 0 !== yr ? yr : {}
        } catch (vr) {
          this.jN(vr)
        }
        try {
          var Br, ar;
          Nr = (0, Yr.c)(null === (Br = (ar = this.options).defaultPlugins) || void 0 === Br ? void 0 : Br.call(ar, br, Cr, Kr, Sr), Rr.plugins)
        } catch (vr) {
          this.jN(vr)
        }
        const er = [Rr, ...Nr];
        this.owners = er, this.tickers = er.filter((rr => void 0 !== rr.ON)), this.renderers = er.filter((rr => void 0 !== rr.onAfterRender)), this.receivers = er.filter((rr => void 0 !== rr.onReceivedMessageFromServer)), this.writeAltVeto(er), this.writeHooks(er), this.writePublicLobby(br), this.writeLocalDbId(null !== (Lr = null === (tr = this.session) || void 0 === tr ? void 0 : tr.playerDbId) && void 0 !== Lr ? Lr : null), this.boundId = rr, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(er, (rr => {
          var Lr;
          null === (Lr = rr.onCreate) || void 0 === Lr || Lr.call(rr, this.clientApi)
        }));
        const Zr = this.generation;
        setTimeout((() => {
          Zr === this.generation && !0 === this.tables.getClientOption("creative") && Yp(this.tables)
        }), 0)
      }
      chunkSlot(rr, Lr, tr, pr, sr, Kr) {
        this.chunks.apply(rr, Lr, tr, pr, sr, Kr)
      }
      entityAdded(rr) {
        var Lr;
        this.entityInfo.stale(rr), null === (Lr = this.options.replayEntities) || void 0 === Lr || Lr.entityAdded(rr)
      }
      entityInfoChanged(rr) {
        var Lr;
        this.entityInfo.stale(rr), null === (Lr = this.options.replayEntities) || void 0 === Lr || Lr.entityInfoChanged(rr)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const rr = performance.now();
          this.round(this.tickers, Ks), (0, xp.d)(performance.now() - rr)
        }
      }
      afterWalk(rr) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Lr = this.options.replayEntities;
        Lr && this.guard((() => {
          this.entityInfoWatch.want(bp, Lr.wantsWatch), Lr.flush(this.entityInfoWatch.on)
        }));
        const tr = this.api.apiView,
          pr = Br.r.frameMs(tr, 0);
        Pp.l.frame(pr, Br.r.heading(tr, 0), Br.r.pitch(tr, 0), Pp.g[rr]);
        const sr = (0, xp.o)(rr, pr);
        if (null !== sr) {
          const rr = this.renderFrame;
          this.guard((() => {
            (0, qp.e)().turnDamageIndicators(rr.cameraHeading), (0, qp.e)().turnSoundCues(rr.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(sr)
          })), this.round(this.renderers, (Lr => {
            Lr.onAfterRender(sr, rr)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== sr)
        } catch (Cr) {
          this.jN(Cr)
        }
        this.showZoom(), this.items.flush(this.jN), this.writePromptWatch(), this.writeCustomButtons();
        const Kr = this.ticks;
        this.ticks = 0, (0, xp.k)(Kr, rr, sr, this.jN)
      }
      entityRemoved(rr) {
        this.live.despawned(rr), this.entityInfo.removed(rr)
      }
      ackEventOverflow() {
        const rr = this.api.apiView,
          Lr = Br.r.eventOverflowGen(rr, 0),
          tr = Lr - this.overflowGen >>> 0;
        if (0 === tr && !this.resyncOwed) return;
        this.overflowGen = Lr;
        const pr = Br.r.eventOverflowMask(rr, 0),
          sr = this.cmd;
        0 === pr || null === sr || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Br.Be)(sr, 0, pr);
        const Kr = this.options.onEventOverflow;
        0 !== tr && Kr && this.guard((() => {
          Kr(pr, tr)
        }))
      }
      gameCall(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        if (rr === Br.hc.Director) try {
          return this.scriptedCamera.call(Lr, tr, pr, sr, Kr, Cr)
        } catch (Sr) {
          return this.jN(Sr), Br.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return rr === Br.hc.AltVeto ? Br.k.Allow : 0;
        try {
          return this.callGames(rr, Lr, tr, pr, sr, Kr, Cr, br)
        } catch (Sr) {
          throw (0, qr.i)(Sr) && (this.fault = Sr), Sr
        }
      }
      takeFault() {
        const rr = this.fault;
        return this.fault = void 0, rr
      }
      callGames(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: kr
        } = this.options, Sr = String(this.boundId);
        switch (rr) {
          case Br.hc.AltVeto:
          case Br.hc.AltAction: {
            const br = 0 !== Cr,
              [Rr, Nr, yr] = br ? [Lr, tr, pr] : [void 0, void 0, void 0],
              qr = br ? kr.nameOfId(sr) : "Air",
              ar = ss(Kr);
            if (rr === Br.hc.AltAction) return this.first((rr => {
              var Lr;
              return null === (Lr = rr.onPlayerAltAction) || void 0 === Lr ? void 0 : Lr.call(rr, Sr, Rr, Nr, yr, qr, ar)
            })), 0;
            const er = this.first((rr => {
              var Lr;
              return null === (Lr = rr.onPlayerAttemptAltAction) || void 0 === Lr ? void 0 : Lr.call(rr, Sr, Rr, Nr, yr, qr, ar)
            }));
            return "preventAction" === er ? Br.k.Prevent : "preventPlacement" === er ? Br.k.PreventPlacement : Br.k.Allow
          }
          case Br.hc.Click: {
            const rr = br,
              Rr = 0 !== (rr & Br.X.Alt),
              Nr = 0 !== (rr & Br.X.HasPos),
              yr = Nr ? kr.nameOfId(sr) : "Air",
              [qr, ar, er] = Nr ? [Lr, tr, pr] : [null, null, null],
              Zr = ss(Kr),
              vr = 0 !== (rr & Br.X.Up),
              wr = ss(Cr);
            if (0 === (rr & Br.X.AttackOnly) && this.first((rr => {
                var Lr, tr;
                return vr ? null === (Lr = rr.onPlayerClickUp) || void 0 === Lr ? void 0 : Lr.call(rr, Sr, Rr, qr, ar, er, yr, Zr) : null === (tr = rr.onPlayerClick) || void 0 === tr ? void 0 : tr.call(rr, Sr, Rr, qr, ar, er, yr, Zr)
              })), !vr && !Rr && null !== wr) {
              const rr = this.clientApi.getPositionView(wr),
                Lr = rr ? [rr[0], rr[1], rr[2]] : [0, 0, 0];
              this.first((rr => {
                var tr;
                return null === (tr = rr.onPlayerAttackEntity) || void 0 === tr ? void 0 : tr.call(rr, Sr, wr, Lr)
              }))
            }
            return 0
          }
          case Br.hc.ChangeBlock: {
            const rr = kr.nameOfId(sr),
              Cr = kr.nameOfId(Kr);
            return this.first((sr => {
              var Kr;
              return null === (Kr = sr.onPlayerChangeBlock) || void 0 === Kr ? void 0 : Kr.call(sr, Sr, Lr, tr, pr, rr, Cr)
            })), 0
          }
          case Br.hc.DropItem: {
            const rr = kr.nameOfId(Lr);
            return this.first((Lr => {
              var sr;
              return null === (sr = Lr.onPlayerDropItem) || void 0 === sr ? void 0 : sr.call(Lr, Sr, rr, tr, pr)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${rr}`)), 0
        }
      }
      changeBlockFail(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = sr === Br.Xc ? null : zp.decode(this.api.eventBytes(Kr, Math.min(sr, Cr)));
        this.failures.push({
          Dt: [rr, Lr, tr],
          Tt: pr,
          Jt: br
        })
      }
      changeBlockFailEnd() {
        const rr = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Lr => {
          var tr;
          null === (tr = Lr.onChangeBlockFail) || void 0 === tr || tr.call(Lr, rr)
        })), this.qN("blockChangeRefused", null), this.qN("EditBoard", {
          pos: null
        }), this.qN("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(rr, Lr, tr, pr, sr, Kr) {
        rr === Br.zc.ChestOpened ? this.items.chestOpened(tr, pr, sr) : rr !== Br.zc.Synced && rr !== Br.zc.ChestClosed && rr !== Br.zc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(rr, Lr, tr, pr) {
            switch (rr) {
              case Br.zc.Synced:
                Cr.l.qN("syncedInvenFromServer");
                break;
              case Br.zc.ChestOpened:
              case Br.zc.ChestClosed:
                Cr.l.qN("chestToggleFromServer", rr === Br.zc.ChestOpened, !0);
                break;
              case Br.zc.ChestRefreshed:
                Cr.l.qN("chestRefreshedFromServer");
                break;
              case Br.zc.EnchantingTable:
                Cr.l.qN("enchantingTable", {
                  Jb: pr,
                  position: tr
                });
                break;
              case Br.zc.HotbarRequest:
                Cr.l.qN("setSelectedInventorySlotI", Lr, !0);
                break;
              case Br.zc.Scrolled:
                Cr.l.qN("ScrollInventorySlot", Lr);
                break;
              case Br.zc.NumberKey:
                Cr.l.qN("numkeyPressed", Lr + 1);
                break;
              case Br.zc.DropRequested:
                Cr.l.qN("DropInvenItem", 0 !== Lr);
                break;
              default:
                throw new qr.d(`InventoryEvent of no kind: what ${rr}`)
            }
          }(rr, Lr, [tr, pr, sr], Kr)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(rr, Lr, tr, pr) {
        this.qN("shotPlayer", {
          playerId: String(rr),
          damage: Lr,
          wasCrit: 0 !== pr,
          distance: tr
        })
      }
      localHurt(rr, Lr) {
        this.qN("closeShopOnDamaged", null), this.guard((() => {
          Cr.l.qN("damagedByOtherPlayer", {
            CL: null,
            direction: Number.isNaN(Lr) ? null : Lr,
            ds: rr
          })
        }))
      }
      attackHit(rr, Lr, tr, pr, sr) {
        this.guard((() => {
          Cr.l.qN("yourAttackHit", {
            LL: pr,
            screenPos: this.renderFrame.projectDirectionToScreenPos([rr, Lr, tr]),
            hitSelf: sr
          })
        }))
      }
      physicsType(rr) {
        this.localPhysicsType = rr, this.qN("PlayerPhysicsTypeUpdate", rr)
      }
      vehicleEffect(rr, Lr, tr, pr, sr) {
        this.guard((() => {
          rr === yr.Od.UPDATE ? (0, nr.j)(Lr, {
            icon: tr,
            level: pr,
            displayName: null,
            durationMs: sr
          }) : ir.e.remove(Lr)
        }))
      }
      zoomChanged(rr) {
        this.zoom = rr, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.qN("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.qN("showBottomMessage", Vp.c)
      }
      showZoom() {
        const rr = this.scriptedCamera.holdsView();
        !this.zoomUnshown || rr && this.zoomHeld || (this.zoomUnshown = !1, this.qN("cameraZoomSet", this.zoom)), this.zoomHeld = rr
      }
      gunHit(rr) {
        this.guard((() => {
          const {
            CL: Lr,
            bL: tr
          } = (0, Jp.e)(Wp.v, rr);
          Cr.l.qN("damagedByOtherPlayer", {
            CL: Lr,
            direction: tr
          })
        }))
      }
      uiEvent(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        this.guard((() => {
          Bp(rr, Lr, [tr, pr, sr], Kr, this.items, this.options.tables, (() => zp.decode(this.api.eventBytes(Cr, br))))
        }))
      }
      writeAltVeto(rr) {
        const Lr = this.cmd;
        if (!Lr) return;
        let tr;
        try {
          tr = function(rr, Lr) {
            const tr = new Set;
            let pr = !1;
            for (const sr of rr)
              if (sr.onPlayerAttemptAltAction) {
                if (pr = !0, !sr.altVetoBlocks) return {
                  mode: Br.fe.All,
                  roots: []
                };
                for (const rr of sr.altVetoBlocks) tr.add(Lr.getMetaInfo(rr).rootId)
              } return pr ? tr.size > Br.Lc ? {
              mode: Br.fe.All,
              roots: []
            } : {
              mode: Br.fe.Filter,
              roots: [...tr]
            } : {
              mode: Br.fe.Off,
              roots: []
            }
          }(rr, this.options.tables)
        } catch (sr) {
          this.onError(sr), tr = {
            mode: Br.fe.All,
            roots: []
          }
        }
        if (tr.mode === Br.fe.Off && !this.vetoSet) return;
        const pr = new Uint8Array(new Uint32Array(tr.roots).buffer);
        (0, Br._f)(Lr, 0, tr.mode, tr.roots.length, pr) ? this.vetoSet = tr.mode !== Br.fe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(rr) {
        const Lr = this.cmd;
        if (!Lr) return;
        const tr = function(rr) {
          let Lr = 0;
          for (const tr of rr) tr.onPlayerAltAction && (Lr |= 1 << Br.hc.AltAction), (tr.onPlayerClick || tr.onPlayerClickUp || tr.onPlayerAttackEntity) && (Lr |= 1 << Br.hc.Click), tr.onPlayerChangeBlock && (Lr |= 1 << Br.hc.ChangeBlock), tr.onPlayerDropItem && (Lr |= 1 << Br.hc.DropItem);
          return Lr
        }(rr);
        (0 !== tr || this.hooksSet) && ((0, Br.fg)(Lr, 0, tr) ? this.hooksSet = 0 !== tr : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const rr = this.cmd;
        rr && !this.stopped() && this.customButtons.write(rr)
      }
      writePromptWatch() {
        const rr = this.cmd,
          Lr = this.promptWatch;
        Lr !== this.promptWatchSent && rr && !this.stopped() && (0, Br.Bg)(rr, 0, ts[Lr]) && (this.promptWatchSent = Lr)
      }
      writePublicLobby(rr) {
        const Lr = this.cmd;
        Lr && rr !== this.writtenPublicLobby && ((0, Br.og)(Lr, 0, rr ? 1 : 0) ? this.writtenPublicLobby = rr : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(rr) {
        const Lr = this.cmd;
        Lr && ((0, Br.jg)(Lr, 0, null === rr ? 0 : 1, null === rr ? rs : Up.encode(rr)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(rr) {
        const Lr = this.generation;
        for (const pr of this.owners) {
          if (Lr !== this.generation) break;
          try {
            const Lr = rr(pr);
            if (void 0 !== Lr) return Lr
          } catch (tr) {
            this.jN(tr)
          }
        }
      }
      qN(rr, Lr) {
        this.guard((() => {
          Cr.l.qN(rr, Lr)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (rr) {
          this.jN(rr)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (rr) {
          this.jN(rr)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ur.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const rr = this.owners;
        let Lr;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (pr) {
          Lr = pr
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (pr) {
          Lr ??= pr
        }
        this.round(rr, Cs, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (pr) {
          Lr ??= pr
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (pr) {
          Lr ??= pr
        }
        const tr = this.options.onSessionEnd;
        if (tr) try {
          tr()
        } catch (pr) {
          this.onError(pr)
        }
        void 0 !== Lr && this.jN(Lr)
      }
      round(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this.generation;
        for (const Kr of rr) {
          if (pr !== this.generation) break;
          try {
            Lr(Kr)
          } catch (sr) {
            tr ? this.onError(sr) : this.jN(sr)
          }
        }
      }
      guard(rr) {
        try {
          rr()
        } catch (Lr) {
          this.jN(Lr)
        }
      }
    }

    function ss(rr) {
      return rr === Br._c ? null : String(rr)
    }

    function Ks(rr) {
      rr.ON(yr.Fd)
    }

    function Cs(rr) {
      var Lr;
      null === (Lr = rr.onClose) || void 0 === Lr || Lr.call(rr)
    }

    function bs(rr, Lr) {
      rr.watch((() => {
        const tr = function(rr) {
          const Lr = [],
            tr = Math.min(jp, rr.length);
          for (let sr = 0; sr < tr; sr++) {
            var pr;
            const tr = null === (pr = rr.slot(sr)) || void 0 === pr ? void 0 : pr.typeObj,
              Kr = tr ? (0, wp.gunTypeOf)(tr.id) : void 0;
            void 0 !== Kr && Lr.push(cL[Kr])
          }
          return Lr
        }(rr);
        tr.length > 0 && (Lr.preload(tr.flatMap((rr => OL(rr)))), Lr.preload(OL(lL)))
      }))
    }
    var ks = tr(38575),
      Ss = tr(6136),
      Rs = tr(38625),
      Ns = tr(38565),
      ys = tr(38612);

    function qs(rr) {
      const Lr = (0, ks.countDecodesAs)(new Ss.Howl({
          src: [...(0, Ns.x)(rr).src],
          pool: 15,
          preload: !1
        }), "sound"),
        tr = Lr.load.bind(Lr);
      return Lr.load = () => (Lr._preload = !0, (0, ys.e)(rr), tr()), Lr
    }

    function Bs(rr, Lr, tr) {
      const pr = rr.listener;
      if (pr.positionX) as(pr.positionX, Lr, tr, 0), as(pr.positionY, Lr, tr, 1), as(pr.positionZ, Lr, tr, 2), as(pr.forwardX, Lr, tr, 3), as(pr.forwardY, Lr, tr, 4), as(pr.forwardZ, Lr, tr, 5), as(pr.upX, Lr, tr, 6), as(pr.upY, Lr, tr, 7), as(pr.upZ, Lr, tr, 8);
      else {
        let rr = !1;
        for (let pr = 0; pr < 9; pr++) rr ||= Lr[pr] !== tr[pr];
        rr && (pr.setPosition(Lr[0], Lr[1], Lr[2]), pr.setOrientation(Lr[3], Lr[4], Lr[5], Lr[6], Lr[7], Lr[8]), tr.set(Lr))
      }
    }

    function as(rr, Lr, tr, pr) {
      Lr[pr] !== tr[pr] && (rr.value = Lr[pr], tr[pr] = Lr[pr])
    }
    class es {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(rr) {
        this.pose.set(rr);
        const Lr = Ss.Howler.ctx;
        return !!Lr && (Lr !== this.watchedCtx && (this.watchedCtx = Lr, this.written.fill(Number.NaN), Lr.addEventListener("statechange", (() => {
          "running" === Lr.state && Bs(Lr, this.pose, this.written)
        }))), "running" === Lr.state && Bs(Lr, rr, this.written), !0)
      }
      muffle(rr) {
        (0, Rs.e)(rr)
      }
    }
    var Zs = tr(38802),
      vs = tr(41584);
    let ws = null,
      xs = null;

    function gs() {
      return null === ws && (ws = document.createElement("div"), ws.className = "WasmCameraLayer", ws.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ws)), ws
    }

    function cs() {
      return xs ??= new vs.c(new Zs.g(gs)), xs
    }

    function ls() {
      var rr;
      null === (rr = xs) || void 0 === rr || rr.clear(), fs(null)
    }

    function fs(rr) {
      pr.d.get("scriptedCameraFacing") !== rr && pr.d.set({
        scriptedCameraFacing: rr
      })
    }
    var us = tr(10747),
      Hs = tr(10699),
      Es = tr(41614),
      Ys = tr(43643),
      Fs = tr(4846);
    const is = Object.entries(Br.dc).reduce(((rr, Lr) => {
      let [tr, pr] = Lr;
      return rr[pr] = tr, rr
    }), []);

    function ns(rr, Lr) {
      var tr;
      return 0 !== ((null !== (tr = rr.itemFlags[Lr]) && void 0 !== tr ? tr : 0) & Br.Ac.Stackable)
    }
    const Ds = /^(0|[1-9][0-9]*)$/,
      Ts = {
        displayName: (rr, Lr) => (0, wp.displayNameOf)(Lr),
        description: (rr, Lr) => (0, wp.descriptionOf)(Lr),
        type: (rr, Lr) => (0, wp.itemTypeOf)(Lr),
        clipSize: (rr, Lr) => (0, wp.clipSizeOf)(Lr),
        armourReduction: (rr, Lr) => (0, wp.armourReductionOf)(Lr),
        scopeType: (rr, Lr) => (0, wp.scopeTypeOf)(Lr),
        stackable: ns,
        harvestType: (rr, Lr) => is[rr.blockHarvestTypes[Lr]],
        harvestLevel: (rr, Lr) => {
          const tr = rr.blockHarvestLevels[Lr];
          return tr === Br.Fc ? void 0 : tr
        },
        harvests: (rr, Lr) => {
          var tr;
          const pr = null !== (tr = rr.itemHarvests[Lr]) && void 0 !== tr ? tr : 0;
          return 0 !== pr ? is[pr] : void 0 === (0, wp.harvestsNullLevelOf)(Lr) ? void 0 : null
        },
        level: (rr, Lr) => {
          var tr, pr;
          const sr = null !== (tr = rr.itemLevels[Lr]) && void 0 !== tr ? tr : Br.Fc;
          return sr !== Br.Fc ? sr : null !== (pr = (0, wp.harvestsNullLevelOf)(Lr)) && void 0 !== pr ? pr : void 0
        }
      };

    function Ws(rr, Lr, tr) {
      return os(new Uint8Array(Math.floor(rr.length / Lr)), rr, Lr, tr)
    }

    function Ps(rr, Lr, tr) {
      return os(new Uint16Array(Math.floor(rr.length / Lr)), rr, Lr, tr)
    }

    function os(rr, Lr, tr, pr) {
      const sr = new DataView(Lr.buffer, Lr.byteOffset, Lr.byteLength);
      for (let Kr = 0; Kr < rr.length; Kr++) rr[Kr] = pr(sr, Kr * tr);
      return rr
    }
    class Os {
      constructor(rr, Lr) {
        this.options = Lr, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = rr => {
          const Lr = this.idOf(rr);
          if (void 0 === Lr) throw new Error(`No item is named ${rr}, an item's root`);
          return Lr
        };
        const tr = Lr => {
            const tr = Lr();
            return new Uint8Array(rr.memory().buffer, rr.scratch(), tr).slice()
          },
          pr = (new TextDecoder).decode(tr((() => rr.queries.itemNames()))).split("\n"),
          sr = tr((() => rr.queries.blockProps())),
          Kr = tr((() => rr.queries.itemProps()));
        this.props = {
          blockFlags: Ws(sr, Br.C.BYTES, Br.C.flags),
          blockHarvestTypes: Ws(sr, Br.C.BYTES, Br.C.harvestType),
          blockHarvestLevels: Ws(sr, Br.C.BYTES, Br.C.harvestLevel),
          blockAttachedTops: Ps(sr, Br.C.BYTES, Br.C.attachedTop),
          itemFlags: Ws(Kr, Br.Bc.BYTES, Br.Bc.flags),
          itemHarvests: Ws(Kr, Br.Bc.BYTES, Br.Bc.harvests),
          itemLevels: Ws(Kr, Br.Bc.BYTES, Br.Bc.level)
        }, (0, Fs.h)(Object.freeze(pr)), (0, Ys.i)()
      }
      idOf(rr) {
        if ("number" === typeof rr) return void 0 === (0, Fs.d)(rr) ? void 0 : rr;
        const Lr = (0, Fs.c)(rr);
        return void 0 === Lr && Ds.test(rr) ? void 0 === (0, Fs.d)(+rr) ? void 0 : +rr : Lr
      }
      getMetaInfo(rr) {
        if (!rr || rr === us.e) return us.g;
        const Lr = this.idOf(rr);
        if (void 0 === Lr) throw new Error(`Item ${rr} not found in registry`);
        return this.metaOf(Lr)
      }
      blockRootId(rr) {
        return 0 !== rr && void 0 !== (0, Fs.d)(rr) ? this.metaOf(rr).rootId : rr
      }
      metaOf(rr) {
        return this.metas[rr] ??= (0, Hs.j)((0, Fs.d)(rr), rr, this.rootIdOf, (0, wp.rootMetaDescOf)(rr))
      }
      getItemId(rr) {
        if (!rr || rr === us.e) return 0;
        const Lr = this.idOf(rr);
        if (void 0 === Lr) throw new Error(`Invalid block name. You sent ${rr}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Lr
      }
      getItemName(rr) {
        if (!rr || rr === us.e) return us.e;
        const Lr = this.idOf(rr);
        if (void 0 === Lr) throw new Error(`Item ${rr} not found in registry`);
        return (0, Fs.d)(Lr)
      }
      blockNameToBlockId(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (rr === us.e) return 0;
        let tr = this.idOf(rr);
        if (void 0 === tr || !this.isBlockId(tr)) {
          const Lr = rr.indexOf("|"),
            pr = Lr > 0 ? (0, Fs.c)(rr.slice(0, Lr)) : void 0;
          tr = void 0 !== pr && this.isBlockId(pr) && (0, wp.rootMetaDescOf)(pr) === rr ? pr : void 0
        }
        if (void 0 !== tr) return tr;
        if (!Lr) throw new Error(`Invalid block name. You sent ${rr}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(rr) {
        return rr > 0 && rr < this.props.blockFlags.length
      }
      nameOfId(rr) {
        return 0 !== rr && (0, Fs.d)(rr) || us.e
      }
      itemType(rr) {
        const Lr = rr ? this.idOf(rr) : void 0;
        if (!Lr) return null;
        let tr = this.types.get(Lr);
        return void 0 === tr && (tr = Object.freeze({
          id: Lr,
          name: (0, Fs.d)(Lr),
          meta: this.getMetaInfo(Lr),
          stackable: ns(this.props, Lr),
          type: (0, wp.itemTypeNameOf)(Lr),
          clipSize: (0, wp.clipSizeOf)(Lr),
          scopeType: (0, wp.scopeTypeOf)(Lr),
          showsAimingUi: (0, wp.showsAimingUi)(Lr)
        }), this.types.set(Lr, tr)), tr
      }
      getItemStat(rr, Lr) {
        if (Es.c.has(Lr)) {
          const tr = "minChargeStateToUse" === Lr ? this.getMetaInfo(rr).rootName : this.getItemName(rr),
            pr = this.options.get((0, Es.d)(tr, Lr));
          if (null !== pr && void 0 !== pr) return pr
        }
        return this.defaultStat(rr, Lr, this.statOf(Lr))
      }
      getDisplayName(rr) {
        return this.getItemStat(rr, "displayName")
      }
      getDefaultItemStat(rr, Lr) {
        return this.defaultStat(rr, Lr, this.statOf(Lr))
      }
      statOf(rr) {
        const Lr = Ts[rr];
        return void 0 === Lr && function(rr, Lr) {
          throw new Error(`ClientApi.${rr} is not available yet in the wasm client (${Lr})`)
        }(`getItemStat("${rr}")`, `a table of the stat: the wasm client answers ${Object.keys(Ts).join(", ")}`), Lr
      }
      defaultStat(rr, Lr, tr) {
        const pr = this.idOf(rr),
          sr = void 0 === pr ? void 0 : tr(this.props, pr);
        return null !== sr && void 0 !== sr || "displayName" !== Lr ? sr : this.getItemName(rr)
      }
      getClientOption(rr) {
        return this.options.get(rr)
      }
      getGunStats(rr) {
        return this.getClientOption(`${rr}GunStats`)
      }
      watchClientOption(rr, Lr) {
        return this.options.subscribe(rr, Lr)
      }
      isSolidBlockId(rr) {
        var Lr;
        return 0 !== ((null !== (Lr = this.props.blockFlags[rr]) && void 0 !== Lr ? Lr : 0) & Br.y.Solid)
      }
      isStackableId(rr) {
        return ns(this.props, rr)
      }
      isFluidBlockId(rr) {
        var Lr;
        return 0 !== ((null !== (Lr = this.props.blockFlags[rr]) && void 0 !== Lr ? Lr : 0) & Br.y.Fluid)
      }
      canPlaceOverBlockId(rr) {
        var Lr;
        return 0 !== ((null !== (Lr = this.props.blockFlags[rr]) && void 0 !== Lr ? Lr : 0) & Br.y.PlaceOver)
      }
      attachedTopOf(rr) {
        var Lr;
        return null !== (Lr = this.props.blockAttachedTops[rr]) && void 0 !== Lr ? Lr : 0
      }
      isDroplessBlockId(rr) {
        return (0, wp.dropsNothing)(rr)
      }
    }

    function As(rr, Lr) {
      const tr = new Map;
      return (pr, sr) => {
        const Kr = Lr.idOf(pr),
          Cr = void 0 === Kr ? null : (pr => {
            let sr = tr.get(pr);
            if (void 0 === sr) {
              const Kr = rr.queries.salvageRecipe(pr),
                Cr = new DataView(rr.memory().buffer, rr.scratch(), Kr),
                br = [];
              for (let rr = 0; rr + Br.Xd.BYTES <= Kr; rr += Br.Xd.BYTES) br.push(Object.freeze({
                item: Lr.nameOfId(Br.Xd.item(Cr, rr)),
                amt: Br.Xd.amount(Cr, rr)
              }));
              sr = 0 === br.length ? null : Object.freeze(br), tr.set(pr, sr)
            }
            return sr
          })(Kr);
        if (null === Cr || void 0 === sr) return Cr;
        const br = sr <= 0 ? 1 : sr;
        return Cr.map((rr => {
          let {
            item: Lr,
            amt: tr
          } = rr;
          return {
            item: Lr,
            amt: tr * br
          }
        }))
      }
    }
    var ds = tr(38370),
      Is = tr(39120),
      Xs = tr(36074),
      Ms = tr(10371),
      hs = tr(38707),
      ms = tr(43476),
      Gs = tr(52894);
    const Qs = -1,
      Vs = new Uint8Array(0),
      zs = new TextEncoder;

    function Us(rr) {
      if (null === rr) return null;
      const Lr = zs.encode(rr);
      return Lr.byteLength < yr.Sc ? Lr : Lr.subarray(0, yr.Sc - 1)
    }
    class rK {
      constructor(rr) {
        this.deps = rr, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Qs, this.keyframesSettled = !1, this.reloadFrom = Qs
      }
      reloadKeyframes() {
        var rr, Lr;
        this.keyframesVersion = Qs, this.reloadFrom = null !== (rr = null === (Lr = this.view()) || void 0 === Lr ? void 0 : Lr.version) && void 0 !== rr ? rr : Qs
      }
      setPlayback(rr) {
        const Lr = 1 === this.deps.core.fbr(rr);
        return Lr && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Qs, this.reloadFrom = Qs), Lr
      }
      async open(rr, Lr) {
        const tr = await this.deps.replay.open(rr, Lr);
        return "opening" === tr && (this.reloadKeyframes(), this.deps.recorder.prefetch()), tr
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(rr)), Lr)
      }
      setSpeed(rr) {
        this.deps.replay.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.replay.setCameraMode(Gs.d.indexOf(rr))
      }
      view() {
        var rr;
        const Lr = Br.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Lr) return this.lastView = null, null;
        const tr = new DataView(this.deps.buffer(), Lr, Br.Qd.BYTES),
          pr = Br.Qd.version(tr, 0),
          sr = this.lastView;
        if (null !== sr && sr.version === pr) return sr;
        const Kr = Br.Qd.markIn(tr, 0),
          Cr = {
            version: pr,
            state: Br.Qd.state(tr, 0),
            cameraMode: null !== (rr = Gs.d[Br.Qd.cameraMode(tr, 0)]) && void 0 !== rr ? rr : "recording",
            ON: Br.Qd.ON(tr, 0),
            totalTicks: Br.Qd.totalTicks(tr, 0),
            speed: Br.Qd.speed(tr, 0),
            mark: Kr === Br.Md ? null : {
              inTick: Kr,
              outTick: Br.Qd.markOut(tr, 0)
            },
            editVersion: Br.Qd.editVersion(tr, 0)
          };
        return this.lastView = Cr, Cr
      }
      keyframes() {
        const rr = this.view();
        if (null === rr) return [];
        rr.version !== this.reloadFrom && (this.reloadFrom = Qs);
        const Lr = this.reloadFrom === Qs && rr.state !== yr.wd.Cropping && rr.state !== yr.wd.None,
          tr = Lr ? rr.editVersion : rr.version;
        if (tr === this.keyframesVersion && Lr === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: pr
        } = this.deps, sr = pr.bbr(), Kr = pr.qZ(), Cr = [];
        if (0 !== Kr && sr > 0) {
          const rr = new DataView(this.deps.buffer(), Kr, sr * yr.Jc);
          for (let Lr = 0; Lr < sr; Lr++) {
            const tr = Lr * yr.Jc,
              pr = Lr => rr.getFloat64(tr + Lr, !0);
            Cr.push({
              ON: rr.getUint32(tr + yr.Rc, !0),
              position: [pr(yr.Nc), pr(yr.Nc + 8), pr(yr.Nc + 16)],
              direction: [pr(yr.Kc), pr(yr.Kc + 8), pr(yr.Kc + 16)],
              easing: [pr(yr.Lc), pr(yr.Lc + 8), pr(yr.Lc + 16), pr(yr.Lc + 24)]
            })
          }
        }
        return this.keyframesVersion = tr, this.keyframesSettled = Lr, this.lastKeyframes = Cr, Cr
      }
      addKeyframe() {
        const rr = this.deps.apiView(),
          Lr = [Br.r.eye(rr, 0, 0), Br.r.eye(rr, 0, 1), Br.r.eye(rr, 0, 2)];
        return this.deps.replay.addKeyframe(Lr, function(rr, Lr) {
          const tr = Math.cos(Lr);
          return [tr * Math.sin(rr), -Math.sin(Lr), tr * Math.cos(rr)]
        }(Br.r.heading(rr, 0), Br.r.pitch(rr, 0)))
      }
      setKeyframe(rr) {
        return this.deps.replay.setKeyframe(rr.ON, Float64Array.from([...rr.position, ...rr.direction, ...rr.easing]))
      }
      moveKeyframe(rr, Lr) {
        return this.deps.replay.moveKeyframe(rr, Lr)
      }
      deleteKeyframes(rr, Lr) {
        return this.deps.replay.deleteKeyframes(rr, Lr)
      }
      setMark(rr) {
        var Lr, tr;
        return this.deps.replay.setMark(null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.inTick) && void 0 !== Lr ? Lr : -1, null !== (tr = null === rr || void 0 === rr ? void 0 : rr.outTick) && void 0 !== tr ? tr : -1)
      }
      crop(rr, Lr) {
        const tr = this.deps.replay.crop(rr, Lr);
        return tr && this.reloadKeyframes(), tr
      }
      save(rr) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(rr)
      }
      recorderControl(rr) {
        this.deps.recorder.control(rr)
      }
      recorderPrefs(rr, Lr) {
        this.deps.recorder.prefs(rr, Lr)
      }
      recorderOption(rr, Lr) {
        const tr = this.deps.cmd();
        return null !== tr && (0, Br.Nf)(tr, 0, rr, null === Lr ? Vs : zs.encode(Lr))
      }
      recordFlyingText(rr, Lr, tr, pr) {
        const sr = this.deps.cmd(),
          Kr = Math.max(0, Math.min(4294967295, Math.round(pr)));
        return null !== sr && (0, Br.Hf)(sr, 0, Lr, tr, Kr, zs.encode(rr))
      }
      recordPlayerKilled(rr, Lr, tr, pr) {
        const sr = this.deps.cmd();
        return null !== sr && (0, Br.Pf)(sr, 0, rr, Lr, Math.max(0, tr), zs.encode(pr))
      }
      recordKillfeed(rr, Lr, tr) {
        var pr, sr;
        const Kr = this.deps.cmd(),
          Cr = function(rr) {
            const Lr = rr.reduce(((rr, Lr) => {
                var tr;
                return rr + Rp.Bb + (null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.byteLength) && void 0 !== tr ? tr : 0)
              }), 0),
              tr = new Uint8Array(Lr),
              pr = new DataView(tr.buffer);
            let sr = 0;
            for (const Cr of rr) {
              var Kr;
              pr.setUint16(sr, null !== (Kr = null === Cr || void 0 === Cr ? void 0 : Cr.byteLength) && void 0 !== Kr ? Kr : yr.Sc, !0), sr += Rp.Bb, null !== Cr && (tr.set(Cr, sr), sr += Cr.byteLength)
            }
            return tr
          }([Us(rr.name), Us(rr.colour), Us(Lr.name), Us(Lr.colour), Us(tr)]);
        return null !== Kr && (0, Br.Lf)(Kr, 0, null !== (pr = rr.id) && void 0 !== pr ? pr : Br.bd, null !== (sr = Lr.id) && void 0 !== sr ? sr : Br.bd, Cr)
      }
      recorderSession(rr, Lr) {
        this.deps.recorder.session({
          session: Lr,
          lobbyType: rr.lobbyType,
          game: rr.gameNameWithVariation,
          lobby: rr.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.tbr()
      }
      filePartDone(rr, Lr) {
        this.deps.recorder.filePartDone(rr, Lr)
      }
      fileDone(rr) {
        this.deps.recorder.fileDone(rr)
      }
    }
    const LK = -2147483648;
    class tK {
      constructor(rr) {
        var Lr;
        this.deps = rr, this.state = vp.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Lr = rr.now) && void 0 !== Lr ? Lr : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var rr, Lr, tr;
        return null === (rr = null === (Lr = (tr = this.deps).live) || void 0 === Lr ? void 0 : Lr.call(tr)) || void 0 === rr || rr
      }
      activated(rr) {
        var Lr, tr;
        this.live && (this.viewerShown(!0 === (null === (Lr = (tr = this.deps).viewerOpen) || void 0 === Lr ? void 0 : Lr.call(tr))), this.deps.client.recorderSession(rr, (0, Gs.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var rr, Lr;
        this.live && (this.state.recording || !0 !== (null === (rr = (Lr = this.deps).viewerOpen) || void 0 === rr ? void 0 : rr.call(Lr))) ? (this.releaseOptions(), this.deps.client.recorderControl(yr.fd.ToggleRecording)) : this.deps.notify(Ms.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(yr.fd.SaveClip) : this.deps.notify(Ms.d.clippingNotOn)
      }
      viewerShown(rr) {
        this.live && this.deps.client.recorderControl(rr ? yr.fd.ViewerOpened : yr.fd.ViewerClosed)
      }
      setPrefs(rr, Lr) {
        this.live && (rr && this.releaseOptions(), this.deps.client.recorderPrefs(rr, Lr))
      }
      setAllOptions(rr) {
        var Lr;
        this.live && (null === (Lr = this.heldOptions) || void 0 === Lr || Lr.clear(), rr.forEach(((rr, Lr) => {
          this.sendOption(Lr, rr)
        })))
      }
      setOption(rr, Lr) {
        this.live && (this.heldOptions ? this.heldOptions.set(rr, Lr) : this.sendOption(rr, Lr))
      }
      releaseOptions() {
        const rr = this.heldOptions;
        if (rr) {
          this.heldOptions = null;
          for (const [Lr, tr] of rr) this.sendOption(Lr, tr)
        }
      }
      sendOption(rr, Lr) {
        var tr;
        this.deps.client.recorderOption(rr, void 0 === Lr || null === Lr ? null : null !== (tr = JSON.stringify(Lr)) && void 0 !== tr ? tr : null)
      }
      recordFlyingText(rr, Lr, tr, pr) {
        this.live && this.deps.client.recordFlyingText(rr, Lr, tr, pr)
      }
      recordPlayerKilled(rr, Lr, tr, pr) {
        this.live && this.deps.client.recordPlayerKilled(rr, Lr, tr, pr)
      }
      recordKillfeed(rr, Lr, tr) {
        this.live && this.deps.client.recordKillfeed(rr, Lr, tr)
      }
      ON() {
        let rr = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, rr = {
            ...rr,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Lr = Math.floor((this.now() - this.recordingSince) / 1e3);
          Lr !== rr.seconds && (rr = {
            ...rr,
            seconds: Lr
          })
        }
        this.set(rr)
      }
      onEvent(rr) {
        var Lr, tr;
        const {
          notify: pr
        } = this.deps, sr = Ms.d;
        switch (rr.what) {
          case yr.ed.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), pr(sr.recordingStarted);
            break;
          case yr.ed.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && pr(sr.recordingStopped), this.saveState(yr.qd.Recording, "saving");
            break;
          case yr.ed.RecordingDiscarded:
            this.stopRecording(), pr(sr.recordingDiscarded);
            break;
          case yr.ed.RecordingTurnedOff:
            this.stopRecording(), pr(sr.recordingTurnedOff);
            break;
          case yr.ed.LimitReached:
            this.deps.canDownload() && pr(sr.limitReached);
            break;
          case yr.ed.ClipSaved:
            this.saveState(yr.qd.Clip, "saving");
            break;
          case yr.ed.ClipEmpty:
            pr(sr.clipEmpty);
            break;
          case yr.ed.ClippingNotOn:
            pr(sr.clippingNotOn);
            break;
          case yr.ed.Disallowed:
            pr(sr.disallowed);
            break;
          case yr.ed.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case yr.ed.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case yr.ed.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case yr.ed.SaveBusy:
            null === (Lr = (tr = this.deps).onSaveState) || void 0 === Lr || Lr.call(tr, rr.kind, "busy"), pr(sr.saveBusy);
            break;
          case yr.ed.CloseViewerFirst:
            pr(sr.closeViewerFirst)
        }
      }
      fileReady(rr, Lr) {
        if (!this.deps.canDownload()) return this.saveState(rr, "failed"), void this.deps.notify(Ms.d.appCantSave);
        this.deps.download(Lr), this.saveState(rr, "done"), this.deps.notify(rr === yr.qd.Clip ? Ms.d.clipSaved : Ms.d.recordingSaved)
      }
      failed(rr) {
        this.saveState(rr, "failed"), this.deps.notify(rr === yr.qd.Clip ? Ms.d.clipFailed : Ms.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(vp.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(rr, Lr) {
        var tr, pr;
        null === (tr = (pr = this.deps).onSaveState) || void 0 === tr || tr.call(pr, rr, Lr)
      }
      set(rr) {
        rr !== this.state && (this.state = rr, this.deps.onState(rr))
      }
    }
    const pK = new TextDecoder;

    function sK(rr, Lr, tr, pr) {
      const sr = [];
      for (let Kr = 0; Kr < pr; Kr++) {
        if (Lr + Rp.Bb > tr) return null;
        const pr = rr.getUint16(Lr, !0);
        if (Lr += Rp.Bb, pr !== yr.Sc) {
          if (Lr + pr > tr) return null;
          sr.push(pK.decode(new Uint8Array(rr.buffer, rr.byteOffset + Lr, pr))), Lr += pr
        } else sr.push(null)
      }
      return Lr === tr ? sr : null
    }

    function KK(rr, Lr) {
      let tr = new DataView(new ArrayBuffer(0)),
        pr = !0;
      const sr = {
        replayFailed: (Lr, tr, pr) => {
          rr.replayFailed({
            reason: Lr,
            code: tr,
            version: pr
          })
        },
        replayOption: (Lr, sr, Kr, Cr) => {
          const br = function(rr, Lr, tr, pr) {
            switch (Lr) {
              case yr.rd.Cleared:
                return 0 === pr ? null : void 0;
              case yr.rd.Text:
                return pK.decode(new Uint8Array(rr.buffer, rr.byteOffset + tr, pr));
              case yr.rd.Int:
                return pr === Int32Array.BYTES_PER_ELEMENT ? rr.getInt32(tr, !0) : void 0;
              case yr.rd.Double:
                return pr === Float64Array.BYTES_PER_ELEMENT ? rr.getFloat64(tr, !0) : void 0;
              default:
                return
            }
          }(tr, sr, Kr, Cr);
          void 0 !== br ? rr.replayOption({
            key: Lr,
            value: br
          }) : pr = !1
        },
        replayUiEvent: (Lr, sr, Kr, Cr, br, kr) => {
          const Sr = function(rr, Lr, tr, pr, sr, Kr, Cr) {
            const br = Kr + Cr;
            switch (Lr) {
              case yr.sd.FlyingText: {
                const Cr = sK(rr, Kr, br, 1);
                return null !== Cr && null !== Cr[0] ? {
                  what: Lr,
                  Qr: tr,
                  Gr: pr,
                  angle: sr,
                  contentJson: Cr[0]
                } : null
              }
              case yr.sd.PlayerKilled: {
                const pr = sK(rr, Kr, br, 3);
                return pr ? {
                  what: Lr,
                  killstreak: tr,
                  dead: pr[0],
                  killer: pr[1],
                  withItem: pr[2]
                } : null
              }
              case yr.sd.Killfeed: {
                const tr = sK(rr, Kr, br, 7);
                return tr ? {
                  what: Lr,
                  killerId: tr[0],
                  killerName: tr[1],
                  killerColour: tr[2],
                  victimId: tr[3],
                  victimName: tr[4],
                  victimColour: tr[5],
                  withItem: tr[6]
                } : null
              }
              default:
                return null
            }
          }(tr, Lr, sr, Kr, Cr, br, kr);
          null !== Sr ? rr.replayUiEvent(Sr) : pr = !1
        },
        replayFilePart: (tr, sr, Kr, Cr) => {
          const br = Lr();
          Kr + Cr > br.byteLength ? pr = !1 : rr.filePart(tr, sr, new Uint8Array(br, Kr, Cr).slice())
        },
        replayFileReady: (Lr, tr, pr, sr) => {
          rr.fileReady({
            save: Lr,
            kind: tr,
            parts: pr,
            bytes: sr
          })
        },
        recorderEvent: (Lr, tr, pr) => {
          rr.recorderEvent({
            what: Lr,
            kind: tr,
            save: pr
          })
        },
        replayOpened: (Lr, pr, sr) => {
          rr.replayOpened(pK.decode(new Uint8Array(tr.buffer, tr.byteOffset + pr, sr)))
        }
      };
      return (rr, Lr, Kr, Cr) => !(rr < yr.gb.ReplayFailed || rr > yr.gb.RecorderEvent) && (tr = Lr, pr = !0, (0, Br.ke)(rr, Lr, Kr, Cr, sr) && pr)
    }

    function CK(rr) {
      let Lr = null;
      const tr = KK(rr, (() => {
        if (null === Lr) throw new Error("a recorder event read outside recorderEventReader's call");
        return Lr.buffer
      }));
      return (rr, pr) => {
        Lr = pr;
        try {
          ! function(rr, Lr) {
            const tr = rr.slice(),
              pr = new DataView(tr.buffer);
            for (let sr = 0; sr < tr.byteLength;) {
              if (sr + yr.cb > tr.byteLength) throw new Error(`the recorder module's events end mid-head at ${sr}`);
              const rr = pr.getUint32(sr, !0),
                Kr = 65535 & rr,
                Cr = rr >>> 16,
                br = sr + yr.cb;
              if (br + Cr > tr.byteLength || !Lr(Kr, pr, br, Cr)) throw new Error(`the recorder module wrote a malformed event ${Kr} (${Cr} bytes) at ${sr}`);
              sr = br + (0, yr.ve)(Cr)
            }
          }(rr, tr)
        } finally {
          Lr = null
        }
      }
    }
    class bK {
      constructor(rr, Lr) {
        this.acks = rr, this.handlers = Lr, this.parts = new Map
      }
      onPart(rr, Lr, tr) {
        let pr = this.parts.get(rr);
        pr || (pr = [], this.parts.set(rr, pr)), pr[Lr] = tr, this.acks.filePartDone(rr, Lr)
      }
      onReady(rr) {
        var Lr;
        const tr = null !== (Lr = this.parts.get(rr.save)) && void 0 !== Lr ? Lr : [];
        this.parts.delete(rr.save);
        const pr = function(rr, Lr, tr) {
          if (rr.length !== Lr) return null;
          let pr = 0;
          for (let Cr = 0; Cr < Lr; Cr++) {
            if (void 0 === rr[Cr]) return null;
            pr += rr[Cr].byteLength
          }
          if (pr !== tr) return null;
          if (1 === Lr) return rr[0];
          const sr = new Uint8Array(tr);
          let Kr = 0;
          for (const Cr of rr) sr.set(Cr, Kr), Kr += Cr.byteLength;
          return sr
        }(tr, rr.parts, rr.bytes);
        this.acks.fileDone(rr.save), null === pr ? this.handlers.fileIncomplete(rr.save, rr.kind) : this.handlers.fileReady(rr.save, rr.kind, pr)
      }
      onDiscarded(rr) {
        this.parts.delete(rr)
      }
    }

    function kK() {
      return tr.e(77).then((() => tr(65477)))
    }
    class SK {
      constructor(rr) {
        var Lr;
        this.deps = rr, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: tr
        } = rr;
        this.recorder = new tK({
          client: tr,
          live: () => {
            var rr;
            return !0 !== (null === (rr = this.viewer) || void 0 === rr ? void 0 : rr.inPlayback)
          },
          viewerOpen: rr.viewerOpen,
          notify: rr.notify,
          download: Lr => {
            var tr;
            null === (tr = rr.download) || void 0 === tr || tr.call(rr, Lr)
          },
          canDownload: null !== (Lr = rr.canDownload) && void 0 !== Lr ? Lr : () => !0,
          onState: rr.onRecorderState,
          onSaveState: rr.onSaveState
        }), this.parts = new bK(tr, {
          fileReady: (rr, Lr, tr) => {
            var pr;
            Lr === yr.qd.Edited ? null === (pr = this.viewer) || void 0 === pr || pr.saveDone(tr) : this.recorder.fileReady(Lr, tr)
          },
          fileIncomplete: (rr, Lr) => {
            this.saveFailed(Lr)
          }
        });
        const pr = {
          replayFailed: rr => {
            var Lr;
            null === (Lr = this.viewer) || void 0 === Lr || Lr.onFailed(rr)
          },
          replayOption: Lr => {
            var tr;
            null === (tr = rr.onReplayOption) || void 0 === tr || tr.call(rr, Lr)
          },
          replayUiEvent: Lr => {
            var tr;
            null === (tr = rr.onReplayUiEvent) || void 0 === tr || tr.call(rr, Lr)
          },
          filePart: (rr, Lr, tr) => {
            this.parts.onPart(rr, Lr, tr)
          },
          fileReady: rr => {
            this.parts.onReady(rr)
          },
          replayOpened: Lr => {
            var tr;
            null === (tr = rr.onReplayOpened) || void 0 === tr || tr.call(rr, Lr)
          },
          recorderEvent: rr => {
            var Lr;
            switch (rr.what) {
              case yr.ed.FileDiscarded:
                this.parts.onDiscarded(rr.save);
                break;
              case yr.ed.SaveFailed:
                this.saveFailed(rr.kind);
                break;
              case yr.ed.SaveBusy:
                if (null !== (Lr = this.viewer) && void 0 !== Lr && Lr.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(rr);
                break;
              default:
                this.recorder.onEvent(rr)
            }
          }
        };
        this.sink = function(rr, Lr) {
          return {
            onReplayEvent: KK(rr, Lr)
          }
        }(pr, rr.buffer), this.recorderEvents = CK(pr)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var rr;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (rr = this.deps.loadViewer) && void 0 !== rr ? rr : kK)().catch((rr => {
          throw this.viewerChunk = null, rr
        })), this.viewerChunk.then((rr => (this.viewer ??= new rr.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var rr, Lr;
            null === (rr = (Lr = this.deps).onViewerChange) || void 0 === rr || rr.call(Lr)
          }
        }), this.viewer))))
      }
      activated(rr) {
        this.recorder.activated(rr)
      }
      afterFrame(rr) {
        try {
          rr > 0 && this.recorder.ON()
        } finally {
          var Lr;
          null === (Lr = this.viewer) || void 0 === Lr || Lr.afterFrame()
        }
      }
      end() {
        var rr;
        null === (rr = this.viewer) || void 0 === rr || rr.end()
      }
      saveFailed(rr) {
        var Lr;
        rr === yr.qd.Edited ? null === (Lr = this.viewer) || void 0 === Lr || Lr.saveFailed(!1) : this.recorder.failed(rr)
      }
    }
    var RK = tr(43381),
      NK = tr(43399),
      yK = tr(6089),
      qK = tr(43530);
    class BK {
      constructor(rr) {
        this.deps = rr, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(rr, Lr) {
        if (!this.deps.live() || 0 === rr && 0 === Lr) return;
        const tr = (0, Or.r)(0, performance.now()),
          pr = this.deps.dragScale();
        (0, qK.g)((() => {
          (0, Or.y)(yr.Gb.MouseDown, 0, 0, 0, tr), (0, Or.y)(yr.Gb.MouseMove, 0, rr * pr, Lr * pr, 0), (0, Or.y)(yr.Gb.MouseUp, 0, 0, 0, tr)
        }))
      }
      move(rr) {
        var Lr, tr;
        this.analogue[0] = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.x) && void 0 !== Lr ? Lr : 0, this.analogue[1] = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.y) && void 0 !== tr ? tr : 0, this.send()
      }
      holdVertical(rr, Lr) {
        const tr = "freeCamUp" === rr ? Br.Wb.Up : Br.Wb.Down;
        this.keys = Lr ? this.keys | tr : this.keys & ~tr, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const rr = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== rr && !(0, Br.Ge)(rr, 0, this.analogue, this.keys)
      }
    }
    var aK = tr(5159),
      eK = tr(846),
      ZK = tr(289),
      vK = tr(107),
      wK = tr(35873),
      xK = tr(831),
      jK = tr(10293);

    function gK() {
      const rr = pr.d.get("clientEscMenuOptions"),
        Lr = (0, eK.G)(rr);
      return {
        mouse: (0, vK.isMobile)() ? Lr : rr.mouseSensitivity,
        touch: Lr,
        fovPercent: (0, eK.q)(rr)
      }
    }

    function cK() {
      const rr = pr.d.get("clientEscMenuOptions"),
        Lr = pr.d.get("isTouchScreen") ? (0, eK.G)(rr) : rr.mouseSensitivity,
        tr = gK().mouse;
      return tr > 0 ? Lr / tr : 1
    }

    function lK(rr) {
      const Lr = () => {
        rr.setSoundPrefs(pr.d.get("soundVolume"), pr.d.get("soundOnFromAd"))
      };
      let tr = null;
      const sr = () => {
        const {
          showFog: Lr,
          enableLighting: sr,
          fogChunkDistance: Kr,
          chunkFadeIn: Cr
        } = pr.d.get("clientEscMenuOptions"), br = {
          showFog: Lr,
          lighting: sr,
          fogChunks: Kr,
          chunkFade: Cr,
          cellLight: (0, aK.n)("cellLight") ? (0, aK.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        tr && (0, yr.je)(tr) === (0, yr.je)(br) && tr.fogChunks === Kr || (tr = br, rr.setEnvPrefs(tr))
      };
      let Kr = null;
      const br = () => {
        const Lr = function() {
          const rr = pr.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: pr.d.get("areNametagsHidden"),
            crouchToggle: rr.crouchIsToggle,
            bhopDisabled: rr.disableBunnyHopping,
            disableBobbing: rr.disableBobbing,
            hitFreezeOff: !rr.hitFreeze,
            hitFreezeFull: rr.hitFreezeFull,
            ezTowering: rr.ezTowering ? (0, ZK.i)() : null,
            ezBridging: rr.ezBridging,
            showChunkBorders: rr.showChunkBorders,
            touchWalk: !(0, jK.f)(),
            edgeGuard: rr.touchEdgeGuard,
            edgeGuardLong: (0, xK.b)(),
            nametagCutDistance: (0, wK.g)()
          }
        }();
        (0, Hr.De)(Kr, Lr) || (Kr = Lr, rr.setUiPrefs(Lr))
      };
      let kr = null;
      const Sr = () => {
        const Lr = gK();
        (0, Hr.De)(kr, Lr) || (kr = Lr, rr.setLookPrefs(Lr))
      };
      Lr(), sr(), br(), Sr();
      const Rr = [(0, Cr.o)("appManagerUpdated|soundVolume", Lr), (0, Cr.o)("appManagerUpdated|soundOnFromAd", Lr), (0, Cr.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        sr(), br(), Sr()
      })), (0, Cr.o)(jK.d, br), (0, Cr.o)("appManagerUpdated|enabledDebugFeatures", sr), (0, Cr.o)("appManagerUpdated|areNametagsHidden", br), (0, Cr.o)("appManagerUpdated|showDistantNametags", br), (0, eK.J)(Sr)];
      return () => {
        for (const rr of Rr) rr()
      }
    }
    var fK = tr(43505),
      uK = tr(43509);
    var HK = (0, uK.c)("lend"),
      EK = (0, uK.c)("starting"),
      YK = (0, uK.c)("generation"),
      FK = (0, uK.c)("end");
    class iK {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, FK, {
          value: nK
        }), Object.defineProperty(this, HK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YK, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, fK.e)(this, HK)[HK] || (0, fK.e)(this, EK)[EK]
      }
      async start(rr) {
        if (this.active) return "busy";
        const Lr = (0, fK.e)(this, YK)[YK];
        (0, fK.e)(this, EK)[EK] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, fK.e)(this, EK)[EK] = !1
        }
        if (Lr !== (0, fK.e)(this, YK)[YK]) return "refused";
        const tr = this.deps.beginSave();
        if (!tr) return "refused";
        const pr = Number(BigInt.asUintN(32, rr)),
          sr = Number(BigInt.asUintN(32, rr >> 32n));
        let Kr = "refused";
        return this.deps.recorderCall(((rr, Lr) => {
          const Cr = tr.editState,
            br = rr.stage(Cr.length);
          0 !== br ? (new Uint8Array(Lr.buffer, br, Cr.length).set(Cr), rr.ykr(tr.headLen, pr, sr) && (Kr = "sealing")) : Kr = "tooLarge"
        }), !0), "sealing" !== Kr ? (tr.end(), Kr) : ((0, fK.e)(this, HK)[HK] = tr, "sealing")
      }
      beforeRecorderStep() {
        const rr = (0, fK.e)(this, HK)[HK];
        if (!rr) return null;
        let Lr = -1,
          tr = 0;
        if (!this.deps.recorderCall((rr => {
            Lr = rr.qkr(), Lr > 0 && (tr = rr.Bkr())
          }))) return (0, fK.e)(this, FK)[FK](rr, "stopped");
        if (Lr < 0) return (0, fK.e)(this, FK)[FK](rr, "read");
        if (0 === Lr) return null;
        const pr = rr.head(tr, Lr);
        let sr = !1;
        if (pr && this.deps.recorderCall(((rr, tr) => {
            const Kr = rr.stage(Lr);
            0 !== Kr && (new Uint8Array(tr.buffer, Kr, Lr).set(pr), sr = !0)
          }), !0), sr) return null;
        const Kr = rr.givenUp();
        this.deps.recorderCall((rr => {
          rr.akr()
        }));
        const Cr = (0, fK.e)(this, FK)[FK](rr, Kr ? "givenUp" : "stopped");
        return Kr && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Cr
      }
      stop() {
        (0, fK.e)(this, YK)[YK]++;
        const rr = (0, fK.e)(this, HK)[HK];
        rr && (this.deps.recorderCall((rr => {
          rr.akr()
        })), (0, fK.e)(this, FK)[FK](rr, "stopped"))
      }
    }

    function nK(rr, Lr) {
      return (0, fK.e)(this, HK)[HK] = null, rr.end(), Lr
    }

    function DK(rr, Lr) {
      const tr = new Uint8Array(4),
        pr = new DataView(tr.buffer);
      return pr.setUint8(0, rr ? 1 : 0), pr.setUint16(2, Math.max(0, Math.min(65535, Math.round(Lr))), !0), tr
    }

    function TK(rr, Lr) {
      return rr > function(rr) {
        return 16777216 + 314572.8 * Math.max(0, rr)
      }(Lr) + 33554432
    }
    let JK = null;

    function WK(rr) {
      return JK ??= async function(rr) {
        const Lr = rr.loadInFlight();
        Lr && await Lr.catch((() => {}));
        if (rr.trapped()) return "trapped";
        if (rr.busy() || !TK(rr.memoryBytes(), rr.clipSeconds())) return "eN";
        rr.unload();
        let tr = !1;
        try {
          tr = await rr.load()
        } catch {
          tr = !1
        }
        if (!tr) return rr.trapped() ? "trapped" : rr.oB() ? "oB" : "failed";
        return "recycled"
      }(rr).finally((() => {
        JK = null
      })), JK
    }
    const PK = "Replay recording couldn't load, so try again.",
      oK = "Replay recording stopped working, so reload the page to record replays again.",
      OK = new Set([yr.fd.ToggleRecording, yr.fd.SaveClip]);
    var AK = (0, uK.c)("bindings"),
      dK = (0, uK.c)("module"),
      IK = (0, uK.c)("memory"),
      XK = (0, uK.c)("trapped"),
      MK = (0, uK.c)("oB"),
      hK = (0, uK.c)("recycleDue"),
      mK = (0, uK.c)("loading"),
      GK = (0, uK.c)("generation"),
      QK = (0, uK.c)("viewDrawn"),
      VK = (0, uK.c)("clip"),
      zK = (0, uK.c)("session"),
      UK = (0, uK.c)("control"),
      rC = (0, uK.c)("deferred"),
      LC = (0, uK.c)("coreU8"),
      tC = (0, uK.c)("coreU32"),
      pC = (0, uK.c)("moduleU8"),
      sC = (0, uK.c)("edited"),
      KC = (0, uK.c)("sendSession"),
      CC = (0, uK.c)("checkNotInEvents"),
      bC = (0, uK.c)("clipping"),
      kC = (0, uK.c)("busy"),
      SC = (0, uK.c)("use"),
      RC = (0, uK.c)("ensureLoaded"),
      NC = (0, uK.c)("loadOnce"),
      yC = (0, uK.c)("recycleAfterStep"),
      qC = (0, uK.c)("settleRecycle"),
      BC = (0, uK.c)("load"),
      aC = (0, uK.c)("attach"),
      eC = (0, uK.c)("resendHeld"),
      ZC = (0, uK.c)("recycle"),
      vC = (0, uK.c)("send"),
      wC = (0, uK.c)("unload"),
      xC = (0, uK.c)("dropModule"),
      jC = (0, uK.c)("coreBytes"),
      gC = (0, uK.c)("coreWords"),
      cC = (0, uK.c)("moduleBytes"),
      lC = (0, uK.c)("loadFailed"),
      fC = (0, uK.c)("call"),
      uC = (0, uK.c)("guard"),
      HC = (0, uK.c)("trapOn");
    class EC {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, HC, {
          value: UC
        }), Object.defineProperty(this, uC, {
          value: zC
        }), Object.defineProperty(this, fC, {
          value: VC
        }), Object.defineProperty(this, lC, {
          value: QC
        }), Object.defineProperty(this, cC, {
          value: GC
        }), Object.defineProperty(this, gC, {
          value: mC
        }), Object.defineProperty(this, jC, {
          value: hC
        }), Object.defineProperty(this, xC, {
          value: MC
        }), Object.defineProperty(this, wC, {
          value: XC
        }), Object.defineProperty(this, vC, {
          value: IC
        }), Object.defineProperty(this, ZC, {
          value: dC
        }), Object.defineProperty(this, eC, {
          value: AC
        }), Object.defineProperty(this, aC, {
          value: OC
        }), Object.defineProperty(this, BC, {
          value: oC
        }), Object.defineProperty(this, qC, {
          value: PC
        }), Object.defineProperty(this, yC, {
          value: WC
        }), Object.defineProperty(this, NC, {
          value: JC
        }), Object.defineProperty(this, RC, {
          value: TC
        }), Object.defineProperty(this, SC, {
          value: DC
        }), Object.defineProperty(this, kC, {
          value: nC
        }), Object.defineProperty(this, bC, {
          value: iC
        }), Object.defineProperty(this, CC, {
          value: FC
        }), Object.defineProperty(this, KC, {
          value: YC
        }), Object.defineProperty(this, AK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, MK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, hK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, QK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, VK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sC, {
          writable: !0,
          value: void 0
        }), (0, fK.e)(this, sC)[sC] = new iK({
          ensureLoaded: () => (0, fK.e)(this, RC)[RC](),
          recorderCall: (rr, Lr) => {
            Lr && (0, fK.e)(this, CC)[CC]("an edited save's stage");
            const tr = (0, fK.e)(this, fC)[fC](((Lr, tr) => (rr(Lr, tr), !0)));
            return null !== tr && void 0 !== tr && tr
          },
          beginSave: rr.beginSave,
          givenUp: rr.givenUp
        })
      }
      get active() {
        return null !== (0, fK.e)(this, dK)[dK]
      }
      get trapped() {
        return (0, fK.e)(this, XK)[XK]
      }
      get loading() {
        return null !== (0, fK.e)(this, mK)[mK]
      }
      prefetch() {
        (0, fK.e)(this, MK)[MK] || (0, fK.e)(this, XK)[XK] || (0, fK.e)(this, dK)[dK] || (0, fK.e)(this, mK)[mK] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, fK.e)(this, QK)[QK] = !0, (0, fK.e)(this, bC)[bC]() && (0, fK.e)(this, SC)[SC]()
      }
      prefs(rr, Lr) {
        (0, fK.e)(this, VK)[VK] = {
          on: rr,
          seconds: Lr
        }, (0, fK.e)(this, vC)[vC](yr.ad.Prefs, DK(rr, Lr)), rr && (0, fK.e)(this, QK)[QK] && (0, fK.e)(this, SC)[SC]()
      }
      control(rr) {
        const Lr = function(rr) {
          return new Uint8Array([rr, 0, 0, 0])
        }(rr);
        if (OK.has(rr)) {
          if (!(0, fK.e)(this, XK)[XK]) return (0, fK.e)(this, dK)[dK] ? void(0, fK.e)(this, vC)[vC](yr.ad.Control, Lr) : ((0, fK.e)(this, UK)[UK] = Lr, void(0, fK.e)(this, SC)[SC]());
          this.deps.failed(oK)
        } else(0, fK.e)(this, MK)[MK] || this.deps.coreCommand(yr.ad.Control, Lr)
      }
      session(rr) {
        (0, fK.e)(this, zK)[zK] = rr, (0, fK.e)(this, KC)[KC](rr)
      }
      filePartDone(rr, Lr) {
        (0, fK.e)(this, vC)[vC](yr.ad.FilePartDone, function(rr, Lr) {
          const tr = new Uint8Array(8),
            pr = new DataView(tr.buffer);
          return pr.setUint32(0, rr, !0), pr.setUint32(4, Lr, !0), tr
        }(rr, Lr))
      }
      fileDone(rr) {
        return (0, fK.e)(this, vC)[vC](yr.ad.FileDone, function(rr) {
          const Lr = new Uint8Array(4);
          return new DataView(Lr.buffer).setUint32(0, rr, !0), Lr
        }(rr)), (0, fK.e)(this, yC)[yC]()
      }
      saveEdited(rr) {
        return (0, fK.e)(this, CC)[CC]("saveEdited"), (0, fK.e)(this, sC)[sC].start(rr)
      }
      afterFrame() {
        if (!(0, fK.e)(this, dK)[dK]) return;
        "read" === (0, fK.e)(this, sC)[sC].beforeRecorderStep() && (0, fK.e)(this, yC)[yC]();
        const rr = (0, fK.e)(this, hK)[hK];
        (0, fK.e)(this, hK)[hK] = null;
        const Lr = (0, fK.e)(this, dK)[dK],
          tr = (0, fK.e)(this, IK)[IK];
        if (!Lr || !tr) return void(null === rr || void 0 === rr || rr.resolve((0, fK.e)(this, XK)[XK] ? "trapped" : "eN"));
        const {
          core: pr
        } = this.deps, sr = pr.rbr(2);
        let Kr, Cr, br, kr, Sr = 0,
          Rr = 0;
        if (0 !== sr) {
          var Nr, yr;
          const rr = (0, fK.e)(this, gC)[gC]();
          Sr = null !== (Nr = rr[sr >>> 2]) && void 0 !== Nr ? Nr : 0, Rr = null !== (yr = rr[1 + (sr >>> 2)]) && void 0 !== yr ? yr : 0
        }
        try {
          if (Rr > 0) {
            const rr = Lr.feed(Rr);
            0 !== rr && (0, fK.e)(this, cC)[cC](tr).set((0, fK.e)(this, jC)[jC]().subarray(Sr, Sr + Rr), rr)
          }
          Kr = Lr.step(), Cr = Lr.vkr(), br = Lr.wkr(), kr = Lr.xkr()
        } catch (qr) {
          if (!(0, fK.e)(this, HC)[HC](qr)) throw null === rr || void 0 === rr || rr.resolve("eN"), qr;
          return void(null === rr || void 0 === rr || rr.resolve("trapped"))
        }
        if (Kr > 0) {
          const rr = pr.zCr(2, Kr);
          0 !== rr && (0, fK.e)(this, jC)[jC]().set((0, fK.e)(this, cC)[cC](tr).subarray(Cr, Cr + Kr), rr)
        }
        if (br > 0) {
          (0, fK.e)(this, rC)[rC] = [];
          try {
            this.deps.events(new Uint8Array(tr.buffer, kr, br), tr)
          } catch (qr) {
            throw null === rr || void 0 === rr || rr.resolve("eN"), qr
          } finally {
            const rr = (0, fK.e)(this, rC)[rC];
            (0, fK.e)(this, rC)[rC] = null;
            for (const [Lr, tr] of rr)(0, fK.e)(this, vC)[vC](Lr, tr)
          }
        }
        if (!(0, fK.e)(this, bC)[bC]() && !(0, fK.e)(this, kC)[kC]()) return (0, fK.e)(this, wC)[wC](), void(null === rr || void 0 === rr || rr.resolve("eN"));
        null === rr || void 0 === rr || rr.resolve((0, fK.e)(this, ZC)[ZC]())
      }
      dispose() {
        (0, fK.e)(this, MK)[MK] = !0, (0, fK.e)(this, wC)[wC]()
      }
    }

    function YC(rr) {
      (0, fK.e)(this, vC)[vC](yr.ad.Session, function(rr) {
        const Lr = new TextEncoder,
          tr = Lr.encode(rr.game).subarray(0, 65535),
          pr = Lr.encode(rr.lobby).subarray(0, 65535),
          sr = new Uint8Array(22 + tr.length + 2 + pr.length),
          Kr = new DataView(sr.buffer);
        Kr.setFloat64(0, rr.unixMs, !0), Kr.setBigUint64(8, BigInt.asUintN(64, rr.session), !0), Kr.setUint8(16, rr.lobbyType);
        let Cr = 20;
        for (const br of [tr, pr]) Kr.setUint16(Cr, br.length, !0), sr.set(br, Cr + 2), Cr += 2 + br.length;
        return sr
      }({
        ...rr,
        unixMs: this.deps.unixNow()
      }))
    }

    function FC(rr) {
      false
    }

    function iC() {
      var rr, Lr;
      return null !== (rr = null === (Lr = (0, fK.e)(this, VK)[VK]) || void 0 === Lr ? void 0 : Lr.on) && void 0 !== rr && rr
    }

    function nC() {
      const rr = (0, fK.e)(this, dK)[dK];
      let Lr = !0;
      if (rr) try {
        Lr = rr.busy()
      } catch (tr) {
        if (!(0, fK.e)(this, HC)[HC](tr)) throw tr
      }
      return Lr || (0, fK.e)(this, sC)[sC].active
    }
    async function DC() {
      !(0, fK.e)(this, MK)[MK] && this.deps.allowed() ? await (0, fK.e)(this, RC)[RC]() : (0, fK.e)(this, UK)[UK] = null
    }

    function TC() {
      return (0, fK.e)(this, XK)[XK] || (0, fK.e)(this, MK)[MK] ? Promise.resolve(!1) : (0, fK.e)(this, dK)[dK] ? Promise.resolve(!0) : ((0, fK.e)(this, mK)[mK] ??= (0, fK.e)(this, NC)[NC](), (0, fK.e)(this, mK)[mK])
    }
    async function JC() {
      let rr = !1;
      try {
        return rr = await (0, fK.e)(this, BC)[BC](), rr
      } finally {
        rr || ((0, fK.e)(this, UK)[UK] = null), (0, fK.e)(this, mK)[mK] = null
      }
    }

    function WC() {
      if (!(0, fK.e)(this, dK)[dK]) return Promise.resolve((0, fK.e)(this, XK)[XK] ? "trapped" : "eN");
      if (!(0, fK.e)(this, hK)[hK]) {
        let rr = () => {};
        const Lr = new Promise((Lr => {
          rr = Lr
        }));
        (0, fK.e)(this, hK)[hK] = {
          promise: Lr,
          resolve: rr
        }
      }
      return (0, fK.e)(this, hK)[hK].promise
    }

    function PC(rr) {
      const Lr = (0, fK.e)(this, hK)[hK];
      (0, fK.e)(this, hK)[hK] = null, null === Lr || void 0 === Lr || Lr.resolve(rr)
    }
    async function oC() {
      let rr = (0, fK.e)(this, AK)[AK];
      if (!rr) {
        const Lr = (0, fK.e)(this, GK)[GK];
        try {
          rr = await this.deps.load()
        } catch (tr) {
          return Lr === (0, fK.e)(this, GK)[GK] && await (0, fK.e)(this, lC)[lC](tr), !1
        }
        if (Lr !== (0, fK.e)(this, GK)[GK]) return this.deps.unload(), !1;
        const pr = rr,
          sr = (0, fK.e)(this, uC)[uC]((() => pr.Sbr()));
        if (void 0 === sr) return !1;
        const Kr = this.deps.core.Rbr();
        if (sr !== Kr) return await (0, fK.e)(this, lC)[lC](new Error(`recorder port version ${sr}, the core's ${Kr}`)), !1;
        (0, fK.e)(this, AK)[AK] = rr
      }
      const Lr = rr;
      try {
        if (!(0, fK.e)(this, uC)[uC]((() => ((0, fK.e)(this, dK)[dK] = new Lr.jkr, (0, fK.e)(this, IK)[IK] = Lr.ekr(), !0)))) return !1;
        (0, fK.e)(this, eC)[eC]();
        const rr = (0, fK.e)(this, UK)[UK];
        return (0, fK.e)(this, UK)[UK] = null, rr && (0, fK.e)(this, vC)[vC](yr.ad.Control, rr), (0, fK.e)(this, aC)[aC]()
      } catch (tr) {
        return (0, fK.e)(this, wC)[wC](), await (0, fK.e)(this, lC)[lC](tr), !1
      }
    }

    function OC() {
      return this.deps.core.UCr(0), 1 === this.deps.core.UCr(1) || ((0, fK.e)(this, wC)[wC](), this.deps.failed(PK), !1)
    }

    function AC() {
      (0, fK.e)(this, VK)[VK] && (0, fK.e)(this, vC)[vC](yr.ad.Prefs, DK((0, fK.e)(this, VK)[VK].on, (0, fK.e)(this, VK)[VK].seconds)), (0, fK.e)(this, zK)[zK] && (0, fK.e)(this, KC)[KC]((0, fK.e)(this, zK)[zK])
    }

    function dC() {
      return WK({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var rr, Lr;
          return null !== (rr = null === (Lr = (0, fK.e)(this, VK)[VK]) || void 0 === Lr ? void 0 : Lr.seconds) && void 0 !== rr ? rr : 0
        },
        trapped: () => (0, fK.e)(this, XK)[XK],
        busy: () => (0, fK.e)(this, kC)[kC](),
        loadInFlight: () => (0, fK.e)(this, mK)[mK],
        oB: () => (0, fK.e)(this, MK)[MK],
        unload: () => {
          (0, fK.e)(this, wC)[wC]()
        },
        load: () => (0, fK.e)(this, RC)[RC]()
      })
    }

    function IC(rr, Lr) {
      (0, fK.e)(this, rC)[rC] ? (0, fK.e)(this, rC)[rC].push([rr, Lr]): (0, fK.e)(this, fC)[fC](((tr, pr) => {
        const sr = tr.Zkr(Lr.length);
        0 !== sr && (new Uint8Array(pr.buffer, sr, Lr.length).set(Lr), tr.command(rr, Lr.length))
      }))
    }

    function XC() {
      (0, fK.e)(this, GK)[GK]++, (0, fK.e)(this, qC)[qC]("eN"), (0, fK.e)(this, sC)[sC].stop(), this.deps.core.UCr(0), (0, fK.e)(this, xC)[xC](), (0, fK.e)(this, XK)[XK] || ((0, fK.e)(this, AK)[AK] = null, this.deps.unload())
    }

    function MC() {
      (0, fK.e)(this, fC)[fC]((rr => {
        rr.free()
      })), (0, fK.e)(this, dK)[dK] = null, (0, fK.e)(this, IK)[IK] = null, (0, fK.e)(this, pC)[pC] = null
    }

    function hC() {
      var rr;
      const Lr = this.deps.coreBuffer();
      return (null === (rr = (0, fK.e)(this, LC)[LC]) || void 0 === rr ? void 0 : rr.buffer) !== Lr && ((0, fK.e)(this, LC)[LC] = new Uint8Array(Lr)), (0, fK.e)(this, LC)[LC]
    }

    function mC() {
      var rr;
      const Lr = this.deps.coreBuffer();
      return (null === (rr = (0, fK.e)(this, tC)[tC]) || void 0 === rr ? void 0 : rr.buffer) !== Lr && ((0, fK.e)(this, tC)[tC] = new Uint32Array(Lr, 0, Lr.byteLength >>> 2)), (0, fK.e)(this, tC)[tC]
    }

    function GC(rr) {
      var Lr;
      const tr = rr.buffer;
      return (null === (Lr = (0, fK.e)(this, pC)[pC]) || void 0 === Lr ? void 0 : Lr.buffer) !== tr && ((0, fK.e)(this, pC)[pC] = new Uint8Array(tr)), (0, fK.e)(this, pC)[pC]
    }
    async function QC(rr) {
      await this.deps.staleOr(rr, (() => {
        this.deps.failed(PK)
      }))
    }

    function VC(rr) {
      const Lr = (0, fK.e)(this, dK)[dK],
        tr = (0, fK.e)(this, IK)[IK];
      if (Lr && tr) return (0, fK.e)(this, uC)[uC]((() => rr(Lr, tr)))
    }

    function zC(rr) {
      if (!(0, fK.e)(this, XK)[XK]) try {
        return rr()
      } catch (Lr) {
        if (!(0, fK.e)(this, HC)[HC](Lr)) throw Lr;
        return
      }
    }

    function UC(rr) {
      return rr instanceof WebAssembly.RuntimeError && ((0, fK.e)(this, XK)[XK] = !0, (0, fK.e)(this, dK)[dK] = null, (0, fK.e)(this, IK)[IK] = null, (0, fK.e)(this, pC)[pC] = null, (0, fK.e)(this, AK)[AK] = null, (0, fK.e)(this, UK)[UK] = null, (0, fK.e)(this, qC)[qC]("trapped"), this.deps.core.UCr(0), (0, fK.e)(this, sC)[sC].stop(), this.deps.crash(this.deps.markTrapped(rr)), this.deps.failed(oK), !0)
    }
    var rb = tr(41008);
    const Lb = new Map([
      ["skyblock", () => tr.e(63).then((() => tr(41006)))]
    ]);

    function tb(rr) {
      const Lr = Lb.get(rr);
      return Lr ? Lr().then((() => {
        const Lr = (0, rb.c)(rr);
        if (!Lr) throw new Error(`${rr}'s replay hook module registered no hook`);
        return Lr
      })) : null
    }
    class pb {
      constructor(rr) {
        this.deps = rr, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(rr) {
        if (this.pending.clear(), rr === this.game && null !== this.hook) return void(this.all = !0);
        const Lr = ++this.generation;
        this.game = rr, this.hook = null, this.all = !1;
        const tr = this.deps.loadHook(rr);
        null === tr || void 0 === tr || tr.then((rr => {
          Lr === this.generation && (this.hook = rr, this.all = !0)
        }), (rr => {
          Lr === this.generation && this.deps.onError(rr)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(rr) {
        null === this.hook || this.all || this.pending.set(rr, !0)
      }
      entityInfoChanged(rr) {
        null === this.hook || this.all || this.pending.has(rr) || this.pending.set(rr, !1)
      }
      flush(rr) {
        const {
          hook: Lr
        } = this;
        if (null === Lr || !rr || !this.all && 0 === this.pending.size) return;
        const tr = this.deps.cmd();
        if (null === tr) return;
        const {
          api: pr
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: rr,
            count: Lr
          } = tp(pr, this.ids);
          this.ids = rr;
          for (let tr = 0; tr < Lr; tr++) this.pending.set(rr[tr], !0)
        }
        const sr = this.ids = pp(this.ids, this.pending.size);
        let Kr = 0;
        for (const Sr of this.pending.keys()) sr[Kr++] = Sr;
        const Cr = [],
          br = sp(pr, sr, Kr, ((rr, Lr) => {
            null !== Lr && Cr.push({
              serverId: rr,
              info: Lr,
              spawned: !0 === this.pending.get(rr)
            })
          }));
        if (br) {
          this.pending.clear();
          for (const {
              serverId: rr,
              info: pr,
              spawned: sr
            }
            of Cr) try {
            Lr(pr, {
              setFacingTolerance: Lr => {
                null === Lr && sr || lt(tr, rr, Lr) || this.pending.set(rr, sr)
              }
            })
          } catch (kr) {
            this.deps.onError(kr)
          }
        }
      }
    }
    var sb = (0, uK.c)("bindings"),
      Kb = (0, uK.c)("module"),
      Cb = (0, uK.c)("memory"),
      bb = (0, uK.c)("trapped"),
      kb = (0, uK.c)("generation"),
      Sb = (0, uK.c)("loading"),
      Rb = (0, uK.c)("lend"),
      Nb = (0, uK.c)("givenUp"),
      yb = (0, uK.c)("afterSave"),
      qb = (0, uK.c)("opens"),
      Bb = (0, uK.c)("saveAskedAt"),
      ab = (0, uK.c)("unload"),
      eb = (0, uK.c)("dropModule"),
      Zb = (0, uK.c)("loadFailed"),
      vb = (0, uK.c)("saveReadsBody"),
      wb = (0, uK.c)("command"),
      xb = (0, uK.c)("call"),
      jb = (0, uK.c)("guard"),
      gb = (0, uK.c)("trapOn");
    class cb {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, gb, {
          value: ib
        }), Object.defineProperty(this, jb, {
          value: Fb
        }), Object.defineProperty(this, xb, {
          value: Yb
        }), Object.defineProperty(this, wb, {
          value: Eb
        }), Object.defineProperty(this, vb, {
          get: Hb,
          set: void 0
        }), Object.defineProperty(this, Zb, {
          value: ub
        }), Object.defineProperty(this, eb, {
          value: fb
        }), Object.defineProperty(this, ab, {
          value: lb
        }), Object.defineProperty(this, sb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Kb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Cb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bb, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, kb, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Sb, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Rb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qb, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Bb, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, fK.e)(this, Kb)[Kb] && null === (0, fK.e)(this, yb)[yb]
      }
      async open(rr, Lr) {
        if ((0, fK.e)(this, bb)[bb]) return yr.nd.ModuleTrap;
        let tr = (0, fK.e)(this, sb)[sb];
        if (!tr) {
          const rr = (0, fK.e)(this, kb)[kb];
          (0, fK.e)(this, Sb)[Sb]++;
          try {
            tr = await this.deps.load()
          } catch (sr) {
            return (0, fK.e)(this, Sb)[Sb]--, rr !== (0, fK.e)(this, kb)[kb] ? "stopped" : (0, fK.e)(this, Zb)[Zb](sr, Lr)
          }
          if ((0, fK.e)(this, Sb)[Sb]--, rr !== (0, fK.e)(this, kb)[kb]) return (0, fK.e)(this, sb)[sb] || 0 !== (0, fK.e)(this, Sb)[Sb] || (0, fK.e)(this, bb)[bb] || this.deps.unload(), "stopped";
          if ((0, fK.e)(this, bb)[bb]) return yr.nd.ModuleTrap;
          const pr = tr.Sbr(),
            Kr = this.deps.core.Rbr();
          if (pr !== Kr) return (0, fK.e)(this, Zb)[Zb](new Error(`replay port version ${pr}, the core's ${Kr}`), Lr);
          (0, fK.e)(this, sb)[sb] = tr
        }
        if (!(0, fK.e)(this, Kb)[Kb]) {
          const rr = tr;
          if (!(0, fK.e)(this, jb)[jb]((() => {
              (0, fK.e)(this, Kb)[Kb] = new rr.gkr, (0, fK.e)(this, Cb)[Cb] = rr.ckr()
            }))) return yr.nd.ModuleTrap
        }
        let pr = !1;
        return (0, fK.e)(this, xb)[xb](((Lr, tr) => {
          null !== (0, fK.e)(this, yb)[yb] && Lr.step(0, 0);
          const sr = Lr.stage(rr.length);
          0 !== sr && (new Uint8Array(tr.buffer, sr, rr.length).set(rr), Lr.open(), (0, fK.e)(this, Nb)[Nb] = (0, fK.e)(this, Rb)[Rb], (0, fK.e)(this, yb)[yb] = null, (0, fK.e)(this, qb)[qb]++, pr = !0)
        })) ? pr ? "opening" : yr.nd.TooLarge : yr.nd.ModuleTrap
      }
      beforeFrame(rr) {
        const Lr = (0, fK.e)(this, Kb)[Kb],
          tr = (0, fK.e)(this, Cb)[Cb];
        if (!Lr || !tr || null !== (0, fK.e)(this, yb)[yb]) return;
        const {
          core: pr
        } = this.deps, sr = pr.Cbr(rr);
        if (sr < 0) return;
        const Kr = Math.floor(sr);
        let Cr, br;
        try {
          Cr = Lr.step(Kr, sr - Kr), br = Lr.vkr()
        } catch (Sr) {
          return void(0, fK.e)(this, gb)[gb](Sr)
        }
        const kr = pr.zCr(1, Cr);
        if (0 === kr) {
          const rr = (0, fK.e)(this, xb)[xb]((rr => {
            rr.close()
          }));
          if (!rr) return;
          return (0, fK.e)(this, vb)[vb] ? (0, fK.e)(this, yb)[yb] = "drop" : (0, fK.e)(this, eb)[eb](), void pr.Kbr(yr.nd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), kr, Cr).set(new Uint8Array(tr.buffer, br, Cr))
      }
      play() {
        (0, fK.e)(this, wb)[wb]((rr => {
          rr.play()
        }))
      }
      pause() {
        (0, fK.e)(this, wb)[wb]((rr => {
          rr.pause()
        }))
      }
      seek(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, fK.e)(this, wb)[wb]((tr => {
          tr.seek(rr, Lr)
        }))
      }
      setMark(rr, Lr) {
        return (0, fK.e)(this, wb)[wb]((tr => {
          tr.fkr(rr, Lr)
        }))
      }
      addKeyframe(rr, Lr) {
        return (0, fK.e)(this, wb)[wb]((tr => {
          tr.ukr(rr[0], rr[1], rr[2], Lr[0], Lr[1], Lr[2])
        }))
      }
      setKeyframe(rr, Lr) {
        return (0, fK.e)(this, wb)[wb]((tr => {
          tr.Hkr(rr, Lr)
        }))
      }
      moveKeyframe(rr, Lr) {
        return (0, fK.e)(this, wb)[wb]((tr => {
          tr.Ekr(rr, Lr)
        }))
      }
      deleteKeyframes(rr, Lr) {
        return (0, fK.e)(this, wb)[wb]((tr => {
          tr.Ykr(rr, Lr)
        }))
      }
      crop(rr, Lr) {
        return null === (0, fK.e)(this, Rb)[Rb] && (0, fK.e)(this, wb)[wb]((tr => {
          tr.crop(rr, Lr)
        }))
      }
      beginSave() {
        const rr = (0, fK.e)(this, Bb)[Bb];
        if ((0, fK.e)(this, Bb)[Bb] = null, null !== rr && rr !== (0, fK.e)(this, qb)[qb]) return null;
        let Lr = 0,
          tr = null;
        if ((0, fK.e)(this, xb)[xb](((rr, pr) => {
            Lr = rr.save(), 0 !== Lr && (tr = new Uint8Array(pr.buffer, rr.Fkr(), rr.ikr()).slice())
          })), 0 === Lr || !tr) return null;
        const pr = {
          headLen: Lr,
          editState: tr,
          givenUp: () => (0, fK.e)(this, Nb)[Nb] === pr,
          head: (rr, Lr) => {
            if ((0, fK.e)(this, Rb)[Rb] !== pr || !(0, fK.e)(this, vb)[vb]) return null;
            let tr = null;
            return (0, fK.e)(this, xb)[xb](((pr, sr) => {
              const Kr = pr.nkr();
              0 !== Kr && rr >= 0 && Lr >= 0 && rr + Lr <= Kr && (tr = new Uint8Array(sr.buffer, pr.Dkr() + rr, Lr))
            })), tr
          },
          end: () => {
            if ((0, fK.e)(this, Rb)[Rb] !== pr) return;
            (0, fK.e)(this, Rb)[Rb] = null, (0, fK.e)(this, Nb)[Nb] = null, (0, fK.e)(this, xb)[xb]((rr => {
              rr.Tkr()
            }));
            const rr = (0, fK.e)(this, yb)[yb];
            (0, fK.e)(this, yb)[yb] = null, "unload" === rr ? (0, fK.e)(this, ab)[ab]() : "drop" === rr && (0, fK.e)(this, eb)[eb]()
          }
        };
        return (0, fK.e)(this, Rb)[Rb] = pr, pr
      }
      askSave() {
        (0, fK.e)(this, Bb)[Bb] = (0, fK.e)(this, qb)[qb]
      }
      setSpeed(rr) {
        (0, fK.e)(this, wb)[wb]((Lr => {
          Lr.Jkr(rr)
        }))
      }
      setCameraMode(rr) {
        (0, fK.e)(this, wb)[wb]((Lr => {
          Lr.Wkr(rr)
        }))
      }
      close() {
        (0, fK.e)(this, wb)[wb]((rr => {
          rr.close()
        }))
      }
      stop() {
        (0, fK.e)(this, kb)[kb]++, (0, fK.e)(this, vb)[vb] && ((0, fK.e)(this, xb)[xb]((rr => {
          rr.close()
        })), (0, fK.e)(this, Kb)[Kb]) ? (0, fK.e)(this, yb)[yb] = "unload" : (0, fK.e)(this, ab)[ab]()
      }
    }

    function lb() {
      (0, fK.e)(this, eb)[eb](), (0, fK.e)(this, bb)[bb] || ((0, fK.e)(this, sb)[sb] = null, this.deps.unload())
    }

    function fb() {
      (0, fK.e)(this, xb)[xb]((rr => {
        rr.free()
      })), (0, fK.e)(this, Kb)[Kb] = null, (0, fK.e)(this, Cb)[Cb] = null
    }
    async function ub(rr, Lr) {
      return await this.deps.staleOr(rr, (() => {}), {
        beforeReload: Lr
      }) ? "reloading" : yr.nd.ModuleLoad
    }

    function Hb() {
      return null !== (0, fK.e)(this, Rb)[Rb] && (0, fK.e)(this, Nb)[Nb] !== (0, fK.e)(this, Rb)[Rb]
    }

    function Eb(rr) {
      return null === (0, fK.e)(this, yb)[yb] && (0, fK.e)(this, xb)[xb](rr)
    }

    function Yb(rr) {
      const Lr = (0, fK.e)(this, Kb)[Kb],
        tr = (0, fK.e)(this, Cb)[Cb];
      return !(!Lr || !tr) && (0, fK.e)(this, jb)[jb]((() => {
        rr(Lr, tr)
      }))
    }

    function Fb(rr) {
      if ((0, fK.e)(this, bb)[bb]) return !1;
      try {
        return rr(), !0
      } catch (Lr) {
        return (0, fK.e)(this, gb)[gb](Lr), !1
      }
    }

    function ib(rr) {
      if (!(rr instanceof WebAssembly.RuntimeError)) throw rr;
      (0, fK.e)(this, bb)[bb] = !0, (0, fK.e)(this, Kb)[Kb] = null, (0, fK.e)(this, Cb)[Cb] = null, (0, fK.e)(this, sb)[sb] = null, this.deps.crash(this.deps.markTrapped(rr)), this.deps.core.Kbr(yr.nd.ModuleTrap)
    }
    var nb = tr(7736),
      Db = tr(43635);
    const Tb = "[bloxd-wasm-client]";
    const Jb = String(LK);

    function Wb(rr) {
      return null === rr || rr === Jb ? void 0 : rr
    }

    function Pb(rr) {
      var Lr, tr, pr, sr, Kr, br, kr;
      switch (rr.what) {
        case yr.sd.FlyingText: {
          let Lr;
          try {
            Lr = JSON.parse(rr.contentJson)
          } catch (Sr) {
            return void console.warn(`${Tb} a replay's flying text isn't JSON`, Sr)
          }
          Cr.l.qN("forceFlyingMiddleMessage", {
            content: Lr,
            Gr: rr.Gr,
            angle: rr.angle,
            Qr: rr.Qr
          });
          break
        }
        case yr.sd.PlayerKilled:
          (0, Db.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Lr = Wb(rr.dead)) && void 0 !== Lr ? Lr : "",
              killerEId: Wb(rr.killer),
              withItem: null !== (tr = rr.withItem) && void 0 !== tr ? tr : "",
              killstreak: rr.killstreak
            }
          });
          break;
        case yr.sd.Killfeed:
          (0, Db.f)({
            kind: "custom",
            body: {
              killer: {
                eId: Wb(rr.killerId),
                name: null !== (pr = rr.killerName) && void 0 !== pr ? pr : void 0,
                colour: null !== (sr = rr.killerColour) && void 0 !== sr ? sr : void 0
              },
              victim: {
                eId: Wb(rr.victimId),
                name: null !== (Kr = rr.victimName) && void 0 !== Kr ? Kr : void 0,
                colour: null !== (br = rr.victimColour) && void 0 !== br ? br : void 0
              },
              withItem: null !== (kr = rr.withItem) && void 0 !== kr ? kr : ""
            }
          })
      }
    }
    const ob = "[bloxd-wasm-client]";

    function Ob(rr) {
      if (void 0 === rr || null === rr || "" === rr) return null;
      const Lr = Number(rr);
      return Number.isInteger(Lr) && Lr > LK && Lr <= 2147483647 ? Lr : null
    }

    function Ab(rr) {
      return {
        id: Ob(rr.eId),
        name: "string" === typeof rr.name ? rr.name : null,
        colour: "string" === typeof rr.colour ? rr.colour : null
      }
    }

    function db(rr) {
      const Lr = (0, NK.m)(Rp.ic.PlayerKilled, (Lr => {
          var tr, pr;
          const sr = (0, RK.i)(Lr);
          if (!(0, RK.d)(sr)) return;
          const {
            deadEId: Kr,
            killerEId: Cr,
            withItem: br,
            killstreak: kr
          } = sr;
          rr.recordPlayerKilled(null !== (tr = Ob(Kr)) && void 0 !== tr ? tr : LK, null !== (pr = Ob(Cr)) && void 0 !== pr ? pr : LK, "number" === typeof kr ? kr : 0, "string" === typeof br ? br : "")
        })),
        tr = (0, NK.m)(Rp.ic.CustomKillfeed, (Lr => {
          const tr = (0, RK.i)(Lr);
          if (!(0, RK.d)(tr) || !(0, RK.d)(tr.killer) || !(0, RK.d)(tr.victim)) return;
          const {
            killer: pr,
            victim: sr,
            withItem: Kr
          } = tr;
          rr.recordKillfeed(Ab(pr), Ab(sr), "string" === typeof Kr ? Kr : null)
        }));
      return () => {
        Lr(), tr()
      }
    }

    function Ib(rr) {
      let Lr = null;
      const tr = () => {
        const {
          enableClipping: tr,
          clipDurationSeconds: sr
        } = pr.d.get("clientEscMenuOptions"), Kr = `${tr}:${sr}`;
        Kr !== Lr && (Lr = Kr, rr.recorder.setPrefs(tr, sr))
      };
      return tr(), (0, Cr.o)("appManagerUpdated|clientEscMenuOptions", tr)
    }
    const Xb = "replayModule",
      Mb = "recorderModule",
      hb = 64 << 20;

    function mb(rr, Lr, tr) {
      return function() {
        return rr.isStopped ? tr : Lr(...arguments)
      }
    }
    const Gb = {
      open: () => Promise.reject(new Error(Ms.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Qb() {
      return tr.e(81).then((() => tr(65521)))
    }

    function Vb(rr) {
      (0, Ms.h)({
        text: rr,
        type: "Error"
      })
    }
    class zb {
      constructor(rr) {
        this.deps = rr, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Lr,
          api: pr,
          core: sr
        } = rr, Kr = () => rr.memory().buffer, Cr = () => Lr.isStopped ? null : Lr.rings.cmd, br = mb(Lr, ((rr, Lr) => sr.zCr(rr, Lr)), 0), kr = () => sr.Rbr();
        let Sr = null;
        this.replay = new cb({
          core: {
            Cbr: mb(Lr, (rr => sr.Cbr(rr)), -1),
            zCr: br,
            Rbr: kr,
            Kbr: mb(Lr, (rr => {
              sr.Kbr(rr)
            }), void 0)
          },
          coreBuffer: Kr,
          load: async () => (Sr = await tr.e(82).then((() => tr(65535))), Sr.loadReplayModule()),
          unload: () => {
            var rr;
            null === (rr = Sr) || void 0 === rr || rr.unloadReplayModule()
          },
          markTrapped: rr => Sr ? Sr.markReplayTrapped(rr) : new Error(String(rr)),
          staleOr: (Lr, tr, pr) => rr.staleOr(Xb, Lr, tr, pr),
          crash: Lr => {
            rr.reportFault(Xb, Lr)
          }
        });
        let Rr = null;
        this.recorder = new EC({
          core: {
            UCr: mb(Lr, (rr => sr.UCr(rr)), 0),
            rbr: mb(Lr, (rr => sr.rbr(rr)), 0),
            zCr: br,
            Rbr: kr
          },
          coreCommand: (rr, Lr) => {
            var tr, pr;
            return null !== (tr = null === (pr = Cr()) || void 0 === pr ? void 0 : pr.writeCmd(rr, 0, Lr)) && void 0 !== tr && tr
          },
          coreBuffer: Kr,
          load: async () => (Rr = await Qb(), Rr.loadRecorderModule()),
          prefetch: () => {
            Qb().then((rr => rr.prefetchRecorderModule())).catch((rr => {
              console.warn(`${ob} the recorder module didn't prefetch, so a save loads it:`, rr)
            }))
          },
          unload: () => {
            var rr;
            null === (rr = Rr) || void 0 === rr || rr.unloadRecorderModule()
          },
          markTrapped: rr => Rr ? Rr.markRecorderTrapped(rr) : new Error(String(rr)),
          memoryBytes: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Rr) || void 0 === Lr ? void 0 : Lr.recorderMemoryBytes()) && void 0 !== rr ? rr : 0
          },
          staleOr: (Lr, tr) => rr.staleOr(Mb, Lr, tr),
          crash: Lr => {
            rr.reportFault(Mb, Lr)
          },
          allowed: () => !0 === rr.options.get("canRecordReplays"),
          failed: rr => {
            this.runtime.recorder.stopped(), Vb(rr)
          },
          events: (rr, Lr) => {
            this.runtime.recorderEvents(rr, Lr)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Vb,
          unixNow: () => Date.now()
        });
        const Nr = new rK({
          core: {
            fbr: mb(Lr, (rr => sr.fbr(rr)), 0),
            tbr: mb(Lr, (() => {
              sr.tbr()
            }), void 0),
            qZ: mb(Lr, (() => sr.qZ()), 0),
            bbr: mb(Lr, (() => sr.bbr()), 0)
          },
          buffer: Kr,
          apiView: () => pr.apiView,
          cmd: Cr,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new pb({
          api: pr,
          cmd: Cr,
          loadHook: tb,
          onError: rr => {
            console.warn(`${ob} the recorded game's replay hooks:`, rr)
          }
        });
        const yr = new SK({
          client: Nr,
          buffer: Kr,
          setHoldDraws: rr => {
            Lr.setHoldDraws(rr)
          },
          notify: Ms.h,
          onRecorderState: () => {
            var rr;
            null === (rr = (0, ms.c)()) || void 0 === rr || rr.recorderChanged()
          },
          onViewerChange: () => {
            var rr;
            null === (rr = (0, ms.c)()) || void 0 === rr || rr.viewerChanged()
          },
          onReplayOption: Lr => {
            ! function(rr, Lr) {
              var tr, pr;
              const sr = Rp.Ab[Lr.key];
              if (void 0 === sr) return;
              let Kr = null !== (tr = Lr.value) && void 0 !== tr ? tr : JSON.parse(JSON.stringify(null !== (pr = nb.b[sr]) && void 0 !== pr ? pr : null));
              if (null !== Lr.value && Lr.key < Rp.Rb.Environment && "string" === typeof Kr) try {
                Kr = JSON.parse(Kr)
              } catch (Cr) {
                return void console.warn(`${Tb} a replay's ${sr} isn't JSON`, Cr)
              }
              rr.applyNewClientOptions({
                [sr]: Kr
              })
            }(rr.options, Lr)
          },
          onReplayUiEvent: Pb,
          onReplayOpened: Lr => {
            this.entityHooks.opened((0, Hr.ic)(Lr)), rr.replayShaderPack(Lr)
          },
          meshPending: () => {
            var rr, tr;
            return null !== (rr = null === (tr = Lr.lastHeader) || void 0 === tr ? void 0 : tr.renderPending) && void 0 !== rr ? rr : 0
          },
          viewerOpen: hs.c,
          download: rr => {
            (0, Is.o)(rr)
          },
          canDownload: Is.k
        });
        this.runtime = yr, pr.replay = yr.sink, (0, ms.k)(yr);
        const qr = new BK({
          live: () => {
            var rr;
            return !Lr.isStopped && !0 === (null === (rr = yr.currentViewer) || void 0 === rr ? void 0 : rr.inPlayback)
          },
          cmd: Cr,
          dragScale: cK
        });
        this.freecam = qr, (0, ms.j)(qr), this.recordedOptions = function(rr, Lr) {
          const tr = Rp.Ab,
            pr = tr.map(((tr, pr) => Lr.subscribe(tr, (Lr => {
              rr.setOption(pr, Lr)
            }))));
          return {
            sendAll() {
              rr.setAllOptions(tr.map((rr => Lr.get(rr))))
            },
            stop() {
              for (const rr of pr) rr()
            }
          }
        }(yr.recorder, rr.options), this.stops = [(0, xp.q)((rr => {
          qr.flush();
          try {
            this.replay.beforeFrame(rr)
          } catch (Lr) {
            this.deps.reportFault("replayFrame", Lr)
          }
        })), (0, xp.A)(((rr, Lr) => {
          try {
            this.recorder.afterFrame(), Lr && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (tr) {
            this.deps.reportFault("recorderFrame", tr)
          }
          try {
            yr.afterFrame(rr)
          } catch (tr) {
            this.deps.reportFault("replayRuntime", tr)
          }
        })), Ib(yr), () => {
          this.recordedOptions.stop()
        }, db(yr.recorder), (0, yK.h)((rr => {
          let {
            action: Lr,
            down: tr
          } = rr;
          var pr;
          tr && (null === (pr = (0, ms.c)()) || void 0 === pr || pr.keyDown(Lr))
        }))];
        const Br = () => {
          const rr = yr.currentViewer;
          return !0 === (null === rr || void 0 === rr ? void 0 : rr.isOpen) ? rr : null
        };
        (0, Xs.g)({
          open: (rr, Lr) => this.open(rr, Lr),
          replayKey: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Br()) || void 0 === Lr ? void 0 : Lr.id) && void 0 !== rr ? rr : null
          },
          maxBytes: hb,
          saveRefusal: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Br()) || void 0 === Lr ? void 0 : Lr.saveRefusal) && void 0 !== rr ? rr : null
          },
          encode: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Br()) || void 0 === Lr ? void 0 : Lr.save()) && void 0 !== rr ? rr : Promise.resolve(null)
          },
          fileHandle: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = yr.currentViewer) || void 0 === Lr ? void 0 : Lr.fileHandle) && void 0 !== rr ? rr : null
          },
          markSaved: (rr, Lr) => {
            var tr;
            null === (tr = yr.currentViewer) || void 0 === tr || tr.markSaved(rr, Lr)
          }
        })
      }
      netEvent(rr) {
        if ("connection" === rr.type)
          if (rr.phase === yr.L.Activated) {
            this.activeConn = rr.conn;
            const Lr = this.deps.sessionInfo(rr.conn);
            null !== Lr && (this.runtime.activated({
              lobbyType: (0, Er.q)(Lr.lobbyName),
              gameNameWithVariation: Lr.gameNameWithVariation,
              lobbyName: Lr.lobbyName
            }), this.recordedOptions.sendAll())
          } else rr.phase !== yr.L.Left && rr.phase !== yr.L.Closed || rr.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const rr of this.stops) rr();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ms.h)() === this.runtime && (0, ms.k)(null), (0, ms.f)() === this.freecam && (0, ms.j)(null), (0, Xs.g)(Gb), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(rr, Lr) {
        const {
          running: tr
        } = this.deps;
        if (tr.isStopped) throw new Error(Ms.d.coreStopped.text);
        if (rr.byteLength > hb) throw new Error(Ms.d.cantOpen.text);
        let pr;
        try {
          pr = await async function(rr) {
            const Lr = await rr.loadViewer();
            return Lr.inPlayback || (0, xp.H)().leaveGame(null), Lr
          }(this.runtime)
        } catch (sr) {
          throw console.warn(`${ob} the replay viewer didn't load`, sr), new Error(Ms.d.viewerLoadFailed.text)
        }
        if (tr.isStopped) throw new Error(Ms.d.coreStopped.text);
        await pr.open(rr, Lr)
      }
    }
    var Ub = tr(38132),
      rk = tr(38232),
      Lk = tr(43555),
      tk = tr(43595),
      pk = tr(2627);
    const sk = [1e3, 3e3, 9e3];
    class Kk {
      constructor(rr) {
        this.host = rr, this.sets = new Map, this.table = [], this.generation = 0, this.oB = !1
      }
      onEvent(rr) {
        const Lr = function(rr) {
          if (rr.byteLength !== yr.Cd) return null;
          const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
          return {
            want: Lr.getUint16(0, !0),
            release: Lr.getUint16(2, !0)
          }
        }(rr);
        Lr && !this.oB && (Lr.release !== yr.Dd && this.release(Lr.release), Lr.want !== yr.Dd && this.want(Lr.want))
      }
      reset(rr) {
        if (!this.oB) {
          for (const [rr, Lr] of this.sets) "ready" === Lr.state && this.releaseAll(Lr.distinct), this.sets.delete(rr);
          this.table = rr, this.generation++
        }
      }
      dispose() {
        if (this.oB) return;
        this.oB = !0, this.generation++, this.table = [];
        const rr = [...this.sets.values()];
        this.sets.clear();
        let Lr = null;
        for (const pr of rr)
          for (const rr of "ready" === pr.state ? pr.distinct : []) try {
            this.host.KCr(rr)
          } catch (tr) {
            Lr ??= {
              error: tr
            }
          }
        if (Lr) throw Lr.error
      }
      isReady(rr) {
        var Lr;
        return "ready" === (null === (Lr = this.sets.get(rr)) || void 0 === Lr ? void 0 : Lr.state)
      }
      want(rr) {
        const Lr = this.sets.get(rr);
        if ("loading" === (null === Lr || void 0 === Lr ? void 0 : Lr.state)) return Lr.wanted = !0, void this.capAnswer(rr, Lr);
        if ("ready" === (null === Lr || void 0 === Lr ? void 0 : Lr.state)) return void this.host.sendReady(bk(rr, Lr.images, Lr.size));
        const tr = this.table[rr];
        if (!tr || 1 !== tr.urls.length && tr.urls.length !== Rp.dc.CubeFaces) return this.host.sendReady(kk(rr)), void this.host.onLoadFailed(rr, "", new Error(`no image set ${rr}`));
        const pr = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(rr, pr), this.load(rr, tr, pr, this.generation, 0), this.capAnswer(rr, pr)
      }
      capAnswer(rr, Lr) {
        this.host.wait(4e3, (() => {
          this.sets.get(rr) === Lr && Lr.wanted && this.host.sendReady(kk(rr))
        }))
      }
      load(rr, Lr, tr, pr, sr) {
        const Kr = [...new Set(Lr.urls)];
        Promise.allSettled(Kr.map((rr => this.host.loadImage(rr, Lr.orientation)))).then((Cr => {
          const br = Cr.flatMap((rr => "fulfilled" === rr.status ? [rr.value] : [])),
            kr = pr === this.generation && this.sets.get(rr) === tr,
            Sr = Cr.findIndex((rr => "rejected" === rr.status));
          if (!kr || !tr.wanted) return this.oB ? void this.releaseAfterDispose(br.map(Ck)) : (this.releaseAll(br.map(Ck)), void(kr && this.sets.delete(rr)));
          Sr < 0 ? this.loaded(rr, Lr, Kr, br) : (this.releaseAll(br.map(Ck)), this.host.sendReady(kk(rr)), sr < sk.length ? this.host.wait(sk[sr], (() => {
            pr === this.generation && this.sets.get(rr) === tr && (tr.wanted ? this.load(rr, Lr, tr, pr, sr + 1) : this.sets.delete(rr))
          })) : (this.sets.delete(rr), this.host.onLoadFailed(rr, Kr[Sr], Cr[Sr].reason)))
        }))
      }
      loaded(rr, Lr, tr, pr) {
        const [sr] = pr, Kr = [sr.width, sr.height], Cr = pr.every((rr => rr.width === Kr[0] && rr.height === Kr[1])), br = Lr.urls.length === Rp.dc.CubeFaces;
        if (!Cr || Kr[0] <= 0 || Kr[1] <= 0 || Kr[0] > 65535 || Kr[1] > 65535 || br && Kr[0] !== Kr[1]) {
          this.releaseAll(pr.map(Ck)), this.sets.delete(rr), this.host.sendReady(kk(rr));
          const tr = pr.map((rr => `${rr.width}x${rr.height}`));
          return void this.host.onLoadFailed(rr, Lr.urls[0], new Error(`set ${rr}'s images can't make its texture: ${tr.join(", ")}`))
        }
        const kr = Lr.urls.map((rr => pr[tr.indexOf(rr)].id)),
          Sr = pr.map(Ck);
        this.sets.set(rr, {
          state: "ready",
          images: kr,
          distinct: Sr,
          size: Kr
        }), this.host.sendReady(bk(rr, kr, Kr))
      }
      release(rr) {
        const Lr = this.sets.get(rr);
        "loading" === (null === Lr || void 0 === Lr ? void 0 : Lr.state) ? Lr.wanted = !1: "ready" === (null === Lr || void 0 === Lr ? void 0 : Lr.state) && (this.releaseAll(Lr.distinct), this.sets.delete(rr))
      }
      releaseAll(rr) {
        for (const Lr of rr) this.host.KCr(Lr)
      }
      releaseAfterDispose(rr) {
        for (const Lr of rr) try {
          this.host.KCr(Lr)
        } catch {}
      }
    }

    function Ck(rr) {
      return rr.id
    }

    function bk(rr, Lr, tr) {
      const pr = new Uint8Array(Rp.dc.SkyImagesReadyBytes),
        sr = new DataView(pr.buffer);
      return sr.setUint16(0, rr, !0), sr.setUint16(2, Lr.length, !0), sr.setUint16(4, tr[0], !0), sr.setUint16(6, tr[1], !0), Lr.slice(0, Rp.dc.CubeFaces).forEach(((rr, Lr) => {
        sr.setUint32(8 + 4 * Lr, rr, !0)
      })), pr
    }

    function kk(rr) {
      const Lr = new Uint8Array(Rp.dc.SkyImagesReadyBytes),
        tr = new DataView(Lr.buffer);
      return tr.setUint16(0, rr, !0), tr.setUint16(2, Rp.dc.Failed, !0), Lr
    }
    let Sk = Promise.resolve();
    async function Rk(rr, Lr) {
      let tr;
      try {
        tr = await (0, pk.E)(rr)
      } catch (Kr) {
        throw new Lk.e("fetch", rr, {
          cause: Kr
        })
      }
      const pr = Sk.then((() => async function(rr, Lr) {
        const tr = new Blob([rr.slice()]);
        let pr = await createImageBitmap(tr, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Lr
        });
        const sr = 1024 / Math.max(pr.width, pr.height);
        if (sr < 1) {
          const rr = pr;
          try {
            pr = await createImageBitmap(rr, {
              resizeWidth: Math.max(1, Math.round(rr.width * sr)),
              resizeHeight: Math.max(1, Math.round(rr.height * sr)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            rr.close()
          }
        }
        return pr
      }(tr, Lr)));
      let sr;
      Sk = pr.catch((() => {}));
      try {
        sr = await pr
      } catch (Kr) {
        throw new Lk.e("decode", rr, {
          cause: Kr
        })
      }
      return {
        id: (0, Lk.m)(sr),
        width: sr.width,
        height: sr.height
      }
    }
    var Nk = tr(2531),
      yk = tr(35713),
      qk = tr(41592);
    const Bk = Nk.g.length,
      ak = new Set([...Nk.g, "earth"]);

    function ek(rr) {
      const Lr = [],
        tr = [],
        pr = (rr, pr) => {
          if ("custom" === pr.type) {
            tr.push({
              id: rr,
              kind: Rp.dc.KindCustom,
              set: Lr.length,
              earth: null
            });
            const sr = [pr.px, pr.py, pr.pz, pr.nx, pr.ny, pr.nz];
            Lr.push({
              urls: (0, qk.e)(sr),
              orientation: "none"
            })
          } else tr.push({
            id: rr,
            kind: Rp.dc.KindEarth,
            set: 0,
            earth: pr
          })
        };
      Nk.g.forEach(((Lr, tr) => {
        var sr;
        pr(tr, null !== (sr = Zk(rr[Lr])) && void 0 !== sr ? sr : yk.m[Lr])
      }));
      const sr = Zk(rr.earth);
      "earth" === (null === sr || void 0 === sr ? void 0 : sr.type) && pr(Bk, sr);
      const Kr = new TextEncoder,
        Cr = [],
        br = [];
      for (const [qr, Br] of Object.entries(rr)) {
        const rr = ak.has(qr) ? null : Zk(Br);
        if (null === rr) continue;
        const Lr = Kr.encode(qr);
        Lr.length > 255 ? br.push(`Ignoring texture pack skybox ${qr}, whose name is over 255 bytes`) : Cr.length === Rp.dc.MaxAdded ? br.push(`Ignoring texture pack skybox ${qr}, past the ${Rp.dc.MaxAdded} skies a pack can add`) : (Cr.push(Lr), pr(Rp.dc.AddedId, rr))
      }
      const kr = Lr.length;
      Lr.push({
        urls: yk.h.map((rr => yk.j + rr)),
        orientation: "none"
      }), Lr.push({
        urls: [yk.l],
        orientation: "flipY"
      }), Lr.push({
        urls: [yk.d],
        orientation: "flipY"
      });
      const Sr = Rp.dc.SkyTableHeaderBytes + tr.length * Rp.dc.SkyTableEntryBytes,
        Rr = new Uint8Array(Sr + Cr.reduce(((rr, Lr) => rr + 1 + Lr.length), 0)),
        Nr = new DataView(Rr.buffer);
      Nr.setUint16(0, kr, !0), Nr.setUint16(2, kr + 1, !0), Nr.setUint16(4, kr + 2, !0), Nr.setUint16(6, tr.length, !0), tr.forEach(((rr, Lr) => {
        const tr = Rp.dc.SkyTableHeaderBytes + Lr * Rp.dc.SkyTableEntryBytes;
        Nr.setUint16(tr, rr.id, !0), Nr.setUint8(tr + 2, rr.kind);
        const pr = tr + 4;
        rr.earth ? function(rr, Lr, tr) {
          const pr = rr;
          let sr = 0,
            Kr = 0;
          for (const [Cr, br] of vk) {
            const rr = pr[Cr];
            "number" === typeof rr && Number.isFinite(rr) && (Lr.setFloat32(tr + 4 * br, rr, !0), sr |= 1 << br)
          }
          for (const [Cr, br, kr] of wk) {
            const rr = pr[Cr];
            Array.isArray(rr) && 3 === rr.length && rr.every((rr => "number" === typeof rr && Number.isFinite(rr))) && (rr.forEach(((rr, pr) => {
              Lr.setFloat32(tr + kr + 4 * pr, rr, !0)
            })), sr |= br)
          }
          xk.forEach(((rr, Kr) => {
            let [Cr, br] = rr;
            const kr = pr[Cr];
            "number" === typeof kr && Number.isFinite(kr) && (Lr.setFloat32(tr + Rp.u.CameraOffsetAt + 4 * Kr, kr, !0), sr |= br)
          }));
          for (const [Cr, br] of jk) {
            const rr = pr[Cr];
            null !== rr && void 0 !== rr && (sr |= br, rr && (Kr |= br >>> 14))
          }
          Lr.setUint32(tr + Rp.u.PresentAt, sr, !0), Lr.setUint8(tr + Rp.u.FlagsAt, Kr)
        }(rr.earth, Nr, pr) : Nr.setUint16(pr, rr.set, !0)
      }));
      let yr = Sr;
      for (const qr of Cr) Rr[yr] = qr.length, Rr.set(qr, yr + 1), yr += 1 + qr.length;
      return {
        payload: Rr,
        sets: Lr,
        leftOut: br
      }
    }

    function Zk(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Lr = rr;
      if ("earth" === Lr.type) return rr;
      return "custom" === Lr.type && ["px", "py", "pz", "nx", "ny", "nz"].every((rr => {
        const tr = Lr[rr];
        return "string" === typeof tr && tr.length > 0
      })) ? rr : null
    }
    const vk = [
        ["inclination", Rp.u.Inclination],
        ["turbidity", Rp.u.Turbidity],
        ["luminance", Rp.u.Luminance],
        ["rayleigh", Rp.u.Rayleigh],
        ["mieCoefficient", Rp.u.MieCoefficient],
        ["mieDirectionalG", Rp.u.MieDirectionalG],
        ["distance", Rp.u.Distance],
        ["azimuth", Rp.u.Azimuth]
      ],
      wk = [
        ["sunPosition", Rp.u.SunPosition, Rp.u.SunPositionAt],
        ["up", Rp.u.Up, Rp.u.UpAt],
        ["vertexTint", Rp.u.VertexTint, Rp.u.VertexTintAt]
      ],
      xk = [
        ["xCameraOffset", Rp.u.CameraOffsetX],
        ["yCameraOffset", Rp.u.CameraOffsetY],
        ["zCameraOffset", Rp.u.CameraOffsetZ]
      ],
      jk = [
        ["useSunPosition", Rp.u.UseSunPosition],
        ["dithering", Rp.u.Dithering],
        ["infiniteDistance", Rp.u.InfiniteDistance]
      ];

    function gk(rr, Lr, tr) {
      const pr = new lk({
        writeCmd: rr,
        warn: Lr,
        followPack: ck(tr, Lr)
      });
      return pr.start(), pr
    }

    function ck(rr, Lr) {
      return tr => {
        let pr = () => {};
        const sr = rr((rr => {
          pr(), pr = () => {}, null !== rr ? pr = rr.subscribe((rr => {
            tr(function(rr, Lr, tr) {
              if ("object" !== typeof rr || null === rr) return null;
              const pr = rr.skyBoxes;
              if ("object" !== typeof pr || null === pr) return null;
              if ("player" === Lr) return pr;
              return Object.fromEntries(Object.entries(pr).filter((rr => {
                let [Lr, pr] = rr;
                return !! function(rr) {
                  if ("object" !== typeof rr || null === rr) return !1;
                  return "earth" === rr.type || Object.entries(rr).every((rr => {
                    let [Lr, tr] = rr;
                    return "type" === Lr || ("" === (pr = tr) || null !== function(rr) {
                      var Lr, tr, pr;
                      return "string" !== typeof rr ? null : null !== (Lr = null === (tr = fk.exec(rr)) || void 0 === tr || null === (pr = tr.groups) || void 0 === pr ? void 0 : pr.base64) && void 0 !== Lr ? Lr : null
                    }(pr));
                    var pr
                  }))
                }(pr) || (tr(`Ignoring texture pack skybox ${Lr}, whose faces are not all data URLs`, null), !1)
              })))
            }(rr.pack, null === rr.gameSource ? "player" : "customGame", Lr))
          })) : tr(null)
        }));
        return () => {
          sr(), pr()
        }
      }
    }
    class lk {
      constructor(rr) {
        var Lr, tr, pr;
        this.host = rr, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.oB = !1, this.wait = null !== (Lr = rr.wait) && void 0 !== Lr ? Lr : (rr, Lr) => {
          setTimeout(Lr, rr)
        }, this.loader = new Kk({
          loadImage: null !== (tr = rr.loadImage) && void 0 !== tr ? tr : Rk,
          KCr: null !== (pr = rr.KCr) && void 0 !== pr ? pr : Lk.n,
          sendReady: rr => {
            this.queue.push({
              kind: Rp.dc.SkyImagesReady,
              payload: rr
            })
          },
          onLoadFailed: (Lr, tr, pr) => {
            rr.warn(`sky image set ${Lr} (${tr}) didn't load: the last sky stays`, pr)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(tk.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((rr => {
          this.write(null !== rr && void 0 !== rr ? rr : {})
        }))
      }
      onEvent(rr) {
        this.loader.onEvent(rr)
      }
      drain() {
        if (0 === this.queue.length) return;
        let rr = 0;
        for (; rr < this.queue.length && this.host.writeCmd(this.queue[rr].kind, 0, this.queue[rr].payload);) rr++;
        rr > 0 && this.queue.splice(0, rr)
      }
      dispose() {
        this.oB = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(rr) {
        if (this.oB) return;
        const Lr = ek(rr);
        if (!(this.written && (tr = this.written, pr = Lr, tr.payload.length === pr.payload.length && tr.payload.every(((rr, Lr) => rr === pr.payload[Lr])) && tr.sets.length === pr.sets.length && tr.sets.every(((rr, Lr) => {
            const tr = pr.sets[Lr];
            return rr.orientation === tr.orientation && rr.urls.length === tr.urls.length && rr.urls.every(((rr, Lr) => rr === tr.urls[Lr]))
          }))))) {
          var tr, pr;
          for (const rr of Lr.leftOut) this.host.warn(rr, null);
          this.written = Lr, this.loader.reset(Lr.sets), this.queue = this.queue.filter((rr => rr.kind !== Rp.dc.SkyImagesReady)), this.queue.push({
            kind: Rp.dc.SkyTable,
            payload: Lr.payload
          })
        }
      }
    }
    const fk = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var uk = tr(3164),
      Hk = tr(3159),
      Ek = tr(299),
      Yk = tr(180),
      Fk = tr(4188),
      ik = tr(4203),
      nk = tr(271),
      Dk = tr(278),
      Tk = tr(4289),
      Jk = tr(4321),
      Wk = tr(4335),
      Pk = tr(122),
      Ok = tr(4425),
      Ak = tr(4418),
      dk = tr(359),
      Ik = tr(4158),
      Xk = tr(38490),
      Mk = tr(1518);
    class hk {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, NK.m)(Wp.G, (rr => {
          this.onReply((0, RK.f)(Wp.G, rr), performance.now())
        }))
      }
      onFrame(rr, Lr) {
        null === this.id ? this.id = rr : rr !== this.id && (this.id = rr, this.sentMs = document.hidden ? null : Lr)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(rr, Lr) {
        rr === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Lr - this.sentMs), (0, Mk.j)(this.roundTripMs, Lr), this.sentMs = null)
      }
      take() {
        const rr = this.roundTripMs;
        return this.roundTripMs = null, rr
      }
      stop() {
        this.stopReplies()
      }
    }
    class mk {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(rr, Lr, tr, pr) {
        const sr = rr - this.sampled >>> 0,
          Kr = Lr - this.timed >>> 0,
          Cr = tr - this.frameUs >>> 0,
          br = this.primed;
        return this.sampled = rr, this.timed = Lr, this.frameUs = tr, this.primed = !0, !(!br || sr > 64 || Kr > 64) && (pr && Cr <= 1e6 * Kr && (this.windowTimed += Kr, this.windowUs += Cr), pr && sr > 0)
      }
      reset() {}
      snapshotAndReset() {
        const rr = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: rr,
          submitToDoneMs: null
        }
      }
    }
    const Gk = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Qk {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(rr, Lr) {
        const tr = Math.min(4096, this.count + Lr);
        this.samples.fill(rr, this.count, tr), this.count = tr
      }
      clear() {
        this.count = 0
      }
      take() {
        const rr = this.count;
        if (this.count = 0, rr < 30) return Gk;
        const Lr = this.samples.subarray(0, rr).sort(),
          tr = tr => Lr[Math.min(rr - 1, Math.floor(tr * rr))];
        return {
          lagP50Ms: tr(.5),
          lagP90Ms: tr(.9)
        }
      }
    }
    class Vk {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Qk
      }
      onFrame(rr, Lr) {
        const tr = rr.headerWord(Rp.J.Pacing),
          pr = rr.headerWord(Rp.J.PacingLagUs),
          sr = (tr >>> Rp.db.LagsShift) - (this.word >>> Rp.db.LagsShift) & Rp.db.CountMask,
          Kr = sr > 0 ? (pr - this.lagUs >>> 0) / sr / 1e3 : 0,
          Cr = this.primed && sr <= 64 && Kr <= 6e4;
        this.word = tr, this.lagUs = pr, this.primed = !0, Cr && Lr && sr > 0 && 0 !== (tr & Rp.db.Defaulted) && this.lags.add(Kr, sr)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(rr) {
        return rr ? this.lags.take() : (this.lags.clear(), Gk)
      }
    }
    var zk = tr(4279),
      Uk = tr(35864),
      rS = tr(4295),
      LS = tr(43496),
      tS = tr(35855),
      pS = tr(4210),
      sS = tr(4297);
    const KS = {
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

    function CS(rr) {
      return new bS(rr)
    }
    class bS {
      constructor(rr) {
        this.shell = rr, this.tracker = new ik.c, this.gpu = new mk, this.pacing = new Vk, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new hk, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new zk.e(this.tracker, ((rr, Lr, tr, pr) => {
          this.shell.mainStalled(rr, Lr, tr, pr)
        }), (rr => this.shell.PJ(rr))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Uk.d)(rr.backend, rr.canvas, rr.adapterVendor), this.tracker.start((() => !rr.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, pS.d)("wasm", (() => {
          const {
            n: Lr,
            sampleCount: tr
          } = (0, LS.f)();
          return `${rr.backend}, quality steps aim at up to ${sS.d.target.maxFps} fps, pixel n ${Lr}, msaa ${tr}`
        }), (Lr => {
          Lr.setLoadCounts(rr.readLoadCounts), this.frameDebug = Lr
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(rr) {
        var Lr;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(rr), null === (Lr = this.frameDebug) || void 0 === Lr || Lr.animationFrame()
      }
      sendsWent(rr, Lr, tr) {
        this.ping.onFrame(rr.headerWord(Rp.J.PingSent), Lr), this.sendsStartMs = Lr, this.sendsEndMs = tr
      }
      frameRan(rr, Lr, tr, pr) {
        var sr;
        this.ping.onFrame(rr.headerWord(Rp.J.PingSent), tr);
        const Kr = this.tracker;
        this.pacing.onFrame(rr, Kr.isSampling());
        const Cr = rr.headerWord(Rp.J.TickUs) / 1e3 + (0, xp.L)();
        var br;
        (Kr.sH(Cr), null === (sr = this.frameDebug) || void 0 === sr || sr.wasmFrame(rr, Lr, tr, pr, Kr.isSampling(), Cr), null !== this.game) && (null === (br = this.frameDebug) || void 0 === br || br.inGame());
        const kr = this.sendsStartMs >= Lr ? this.sendsEndMs - this.sendsStartMs : 0,
          Sr = Math.max(0, tr - Lr - Cr - kr);
        if ("drawn" !== pr) return void("paced" === pr ? (this.pacedCpuMs += Sr, this.mainStall.paced()) : "skipped" === pr && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Lr), Kr.onFrameStart(Lr);
        this.gpu.onFrame(rr.headerWord(Rp.J.GpuSampled), rr.headerWord(Rp.J.GpuTimed), rr.headerWord(Rp.J.GpuFrameUs), Kr.isSampling()) && Kr.onGpuSampleStarted(), Kr.onFrameCpu(Sr + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Lr)
      }
      framePaced() {
        var rr;
        this.mainStall.paced(), null === (rr = this.frameDebug) || void 0 === rr || rr.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const rr of this.timers) clearInterval(rr);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const rr = this.shell.joinedGame();
        if (rr !== this.game) {
          var Lr;
          if (this.game = rr, null !== rr) null === (Lr = this.frameDebug) || void 0 === Lr || Lr.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== rr
      }
      countFpsFrame(rr) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = rr
        }
        this.fpsFrames++;
        const Lr = rr - this.fpsSpanStartMs;
        if (!(Lr < Wk.c)) {
          if (!document.hidden) {
            const tr = 1e3 * this.fpsFrames / Lr;
            this.firstSpanFps ??= tr, this.initialFps = this.firstSpanFps, this.fpsOverTime = tr, (0, Mk.f)(tr, rr)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = rr
        }
      }
      flush() {
        const rr = this.followGame(),
          {
            cpuFrameMs: Lr,
            refreshHz: tr,
            cpuBottleneck: sr,
            frameIntervalCv: Kr,
            ...Cr
          } = this.tracker.snapshotAndReset(),
          br = this.shell.inGame(),
          kr = br && this.inGameAtLastFlush,
          Sr = kr ? Cr : (0, Fk.g)(Cr),
          Rr = this.pacing.snapshotAndReset(kr);
        if (this.inGameAtLastFlush = br, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !rr || !this.shell.canSend()) return;
        const Nr = performance.now(),
          qr = (0, Jk.r)((0, Jk.o)(Nr), this.unsentPage),
          ar = function(rr, Lr, tr, sr, Kr, Cr, br, kr) {
            var Sr, Rr, Nr, yr, qr;
            const Br = {},
              {
                canvas: ar
              } = rr,
              er = (0, Tk.g)({
                refreshHz: Lr.refreshHz,
                msaa: rr.msaa(),
                autoMsaaOff: (0, tS.e)()
              });
            for (const Zr of (0, Hk.c)()) {
              const vr = Zr.name;
              let wr;
              if ((0, Ek.fb)(vr)) wr = (0, Jk.b)(vr);
              else if ((0, Jk.f)(vr)) wr = kr[vr];
              else if ((0, Tk.i)(vr)) wr = er[vr];
              else switch (vr) {
                case "fps":
                  wr = sr;
                  break;
                case "zb":
                  wr = Kr;
                  break;
                case "pk":
                  wr = (0, rS.A)((0, LS.f)().n);
                  break;
                case "sk":
                  wr = Math.max(ar.width, ar.height);
                  break;
                case "Kk":
                  wr = Math.min(ar.width, ar.height);
                  break;
                case "Ck":
                  wr = navigator.hardwareConcurrency || null;
                  break;
                case "bk":
                  wr = (0, vK.getWebGpuSupported)();
                  break;
                case "kk":
                  wr = null === rr.fallbackReason ? null : KS[rr.fallbackReason];
                  break;
                case "Sk":
                  wr = Lr.cpuFrameMs;
                  break;
                case "Rk":
                  wr = Lr.refreshHz;
                  break;
                case "Nk":
                  wr = Lr.cpuBottleneck;
                  break;
                case "yk":
                  wr = Lr.frameIntervalCv;
                  break;
                case "qk":
                  wr = Lr.frameMs;
                  break;
                case "Bk":
                  wr = Lr.tickMs;
                  break;
                case "xk":
                  wr = Lr.mainBusyShare;
                  break;
                case "jk":
                  wr = Lr.mainProbeDelayMs;
                  break;
                case "ak":
                  wr = Lr.longAnimationFramesPerMin;
                  break;
                case "ek":
                  wr = Lr.longAnimationFrameTimeShare;
                  break;
                case "Zk":
                  wr = Lr.longAnimationFrameScriptShare;
                  break;
                case "vk":
                  wr = Lr.framesOver50msPerMin;
                  break;
                case "wk":
                  wr = Lr.framesOver100msPerMin;
                  break;
                case "gk":
                  wr = Lr.gpuPassMs;
                  break;
                case "ck":
                  wr = Lr.gpuSubmitToDoneMs;
                  break;
                case "lk":
                  wr = tr.lagP50Ms;
                  break;
                case "fk":
                  wr = tr.lagP90Ms;
                  break;
                case "Pk":
                  wr = (0, uk.h)(Cr);
                  break;
                case "tk":
                  wr = br;
                  break;
                case "uk":
                case "Hk":
                case "Ek":
                case "Yk":
                case "Fk":
                case "ik":
                case "nk":
                case "Dk":
                case "Tk":
                case "Jk":
                case "Wk":
                case "Ok":
                case "Ak":
                case "dk":
                case "Ik":
                  wr = null;
                  break;
                case "sS":
                  wr = (0, vK.getPlatformType)();
                  break;
                case "KS":
                  wr = (0, vK.getGpuVendor)();
                  break;
                case "CS":
                  wr = Xk.c[rr.backend];
                  break;
                case "bS":
                  wr = (0, Pk.c)();
                  break;
                case "kS":
                  wr = (0, vK.getOperatingSystem)();
                  break;
                case "SS":
                  wr = (0, vK.getTrafficSource)();
                  break;
                case "RS":
                  wr = null !== (Sr = pr.d.get("gameEntrySource")) && void 0 !== Sr ? Sr : Yk.g;
                  break;
                case "NS":
                  wr = null !== (Rr = Lr.frameLimiter) && void 0 !== Rr ? Rr : Yk.g;
                  break;
                case "yS":
                  wr = (0, nk.f)();
                  break;
                case "qS":
                  wr = null !== (Nr = (0, Dk.b)()) && void 0 !== Nr ? Nr : Yk.g;
                  break;
                case "BS":
                  wr = (0, nk.c)(ar.width, ar.height);
                  break;
                case "aS":
                  wr = (0, Hk.e)(-(new Date).getTimezoneOffset());
                  break;
                case "gS":
                  wr = null !== (yr = rr.fallbackReason) && void 0 !== yr ? yr : Yk.g;
                  break;
                case "fS":
                  wr = "ready";
                  break;
                case "uS":
                  wr = (0, vK.getSoftwareRenderer)();
                  break;
                case "ZS":
                  wr = (0, Ok.c)();
                  break;
                case "vS":
                  wr = (0, Ak.f)().replayState;
                  break;
                case "wS":
                  wr = (0, Ak.f)().replaySelection;
                  break;
                case "xS":
                  wr = null !== rr.shaderPackReach() ? "true" : "false";
                  break;
                case "jS":
                  wr = Ik.shaderPackPage.presetLabel(null !== rr.shaderPackReach());
                  break;
                case "HS":
                  wr = null !== (qr = rr.shaderPackReach()) && void 0 !== qr && qr.sceneDepth ? "true" : "false";
                  break;
                case "YS": {
                  const Lr = rr.shaderPackReach();
                  wr = null !== Lr && void 0 !== Lr && Lr.sunShadow ? "all" : null !== Lr && void 0 !== Lr && Lr.airShadow ? "air" : "none";
                  break
                }
                case "FS":
                  wr = dk.A;
                  break;
                case "dS":
                  wr = (0, Jk.h)();
                  break;
                case "eS": {
                  const Lr = rr.pe();
                  wr = null === Lr ? Yk.g : String(Lr);
                  break
                }
                case "cS":
                case "lS":
                  wr = Yk.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${vr}`)
              }
              if (void 0 === wr) throw new Error(`Metric ${vr} has no value`);
              Br[vr] = wr
            }
            return Br
          }(this.shell, {
            cpuFrameMs: Lr,
            refreshHz: tr,
            cpuBottleneck: sr,
            frameIntervalCv: Kr,
            ...Sr
          }, Rr, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), qr);
        if (er = this.shell.writeCmd, Zr = yr.Bd, vr = function(rr) {
            const Lr = (0, or.d)((0, St.k)(rr)),
              tr = new Uint8Array(Br.Zd.BYTES + Lr.length);
            return new DataView(tr.buffer).setUint16(0, St.d.AnalyticsUpdate, !0), tr.set(Lr, Br.Zd.BYTES), tr
          }(ar), (0, bt.e)(), !er(Br.n.Send, Zr, vr)) return this.unsentPage = qr, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var er, Zr, vr;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, uk.g), (0, Jk.n)(ar, "wasm", Nr)
      }
    }
    var kS = tr(42194);

    function SS(rr, Lr, tr) {
      const pr = new Map;
      return (0, kS.c)(((rr, tr, pr) => Lr.Jb(rr, tr, pr)), ((Lr, tr, sr) => {
        const Kr = `${Lr},${tr},${sr}`;
        return pr.has(Kr) || pr.set(Kr, (0, VL.b)(rr, Lr, tr, sr)), pr.get(Kr)
      }), tr)
    }
    var RS = tr(42197),
      NS = tr(43493);

    function yS(rr) {
      const Lr = null !== rr && 0 !== (Br.r.playerFlags(rr.api.apiView, 0) & Br.Id.CursorAim);
      Lr !== (0, NS.m)() && (0, NS.J)(Lr, null !== rr)
    }

    function qS(rr) {
      return (0, Jp.e)(Wp.B, rr)
    }
    var BS = tr(43640);
    const aS = new Kr.g((rr => tr(52903)(`./${rr}/${rr}Client`)));
    let eS = null,
      ZS = null;
    async function vS(rr) {
      eS ??= tr.e(35).then((() => tr(41500))).then((rr => {
        ZS = rr.createDefaultClientPlugins
      }), (rr => {
        throw eS = null, rr
      })), await Promise.all([aS.load(rr), eS])
    }

    function wS(rr) {
      rr.load(new mL(qs, new es))
    }
    let xS = !1;
    const jS = new WeakMap;

    function gS(rr) {
      try {
        rr()
      } catch (Lr) {
        console.error("[bloxd-wasm-client] a session-end step failed", Lr)
      }
    }

    function cS(rr, Lr) {
      ! function() {
        var rr, Lr;
        Ss.Howler.volume();
        const tr = Ss.Howler;
        null === (rr = tr._autoResume) || void 0 === rr || rr.call(tr), null === (Lr = tr._autoSuspend) || void 0 === Lr || Lr.call(tr)
      }();
      const tr = new xr(Lr.core, Lr.memory, Lr.audio);
      let Kr;
      try {
        Kr = new Os(tr, Lr.options)
      } catch (yr) {
        return rr.crash(ds.y, yr), null
      }(0, kr.f)(As(tr, Kr));
      const Rr = new zb({
        running: rr,
        api: tr,
        core: Lr.core,
        memory: Lr.memory,
        staleOr: Lr.staleOr,
        reportFault: Lr.reportReplayFault,
        options: Lr.options,
        sessionInfo: Lr.sessionInfo,
        replayShaderPack: Lr.replayShaderPack
      });
      (0, xp.C)();
      const Nr = new ps({
        api: tr,
        tables: Kr,
        sessionInfo: Lr.sessionInfo,
        gameFactory: rr => aS.loadedFactory(rr),
        defaultPlugins: (rr, Lr, tr, pr) => {
          if (null === ZS) throw new Error("The default plugins started before they loaded");
          return ZS(rr, Lr, tr, pr)
        },
        serverOptions: Lr.options,
        onNetEvent: rr => {
          Rr.netEvent(rr), Lr.onNetEvent(rr)
        },
        playSound: (rr, tr, pr, sr, Kr, Cr, br) => Lr.audio.playGame(rr, tr, pr, sr, Kr, Cr, br),
        preloadSounds: rr => {
          Lr.audio.preload(oL(rr))
        },
        onSessionEnd: () => {
          gS(sr.s), gS(ls), gS((() => {
            pr.d.set({
              openInGameMenuName: null
            })
          })), gS((() => {
            Lr.audio.endSession()
          }))
        },
        beforeWrite: Lr.beforeWrite,
        beforeOp: Lr.beforeOp,
        cameraScreen: cs,
        showCameraFacing: fs,
        reportCameraFault: Lr.reportCameraFault,
        onEventOverflow: Lr.onEventOverflow,
        screenBandY: br.m,
        replayEntities: Rr.entityHooks,
        hasPackModel: Lr.hasPackModel
      });
      return Nr.attach(rr), jS.set(Nr, Rr), bs(Nr.items, Lr.audio), Lr.audio.preload(oL(FL.i)),
        function(rr) {
          rr.setClientFreeCameraGrant("isDev", !1);
          const Lr = Lr => {
            rr.setClientFreeCameraGrant("hasDeveloperRank", Lr.playerHasRank("developer"))
          };
          (0, Cr.o)("userContextUpdated", Lr)
        }(Nr), xS || (xS = !0, (0, Cr.o)("appManagerUpdated|openInGameMenuName", (rr => {
          !rr && (0, Sr.p)().includes(Sr.d) && (0, Sr.r)(Sr.d)
        }))), Nr
    }

    function lS(rr) {
      try {
        rr.closeGame()
      } finally {
        var Lr;
        null === (Lr = jS.get(rr)) || void 0 === Lr || Lr.stop(), jS.delete(rr)
      }
    }
  },
  43496: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => gr,
      f: () => yr,
      h: () => wr,
      k: () => jr,
      l: () => xr,
      p: () => cr
    });
    var pr = tr(174),
      sr = tr(26),
      Kr = tr(33),
      Cr = tr(4295),
      br = tr(1437),
      kr = tr(35855),
      Sr = tr(314),
      Rr = tr(107),
      Nr = tr(170);

    function yr() {
      var rr;
      const Lr = (0, Cr.I)(),
        tr = function(rr, Lr) {
          return {
            sampleCount: rr.antiAliasing ? 4 : 1,
            n: (0, Cr.x)(rr.pixelScale, Lr),
            pixelated: (0, Cr.v)(rr.pixelSmoothing)
          }
        }(sr.d.get("clientEscMenuOptions"), Lr);
      return tr.sampleCount > 1 && (0, kr.e)() && (tr.sampleCount = 1), tr.n = null !== (rr = (0, kr.r)()) && void 0 !== rr ? rr : tr.n, pr.j.includes((0, Rr.getSoftwareRenderer)()) && (tr.sampleCount = 1, tr.n = Math.max(tr.n, (0, Cr.x)(Nr.w.pixelScale, Lr))), tr
    }
    let qr = null,
      Br = null;
    const ar = new Set;
    let er = null;

    function Zr() {
      for (const rr of ar) rr()
    }

    function vr() {
      if (null === qr) {
        const rr = document.createElement("div");
        rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, qr = new Cr.c(rr, Zr)
      }
      return qr
    }

    function wr(rr) {
      const Lr = (0, Cr.k)(),
        [tr, pr] = vr().size(Lr);
      return (0, Cr.g)(tr, pr, Lr, rr.n)
    }

    function xr(rr) {
      var Lr, tr, pr, sr;
      const Kr = (0, Cr.k)(),
        [kr, Sr] = vr().size(Kr);
      if (kr <= 0 || Sr <= 0) return null;
      const Rr = (0, Cr.g)(kr, Sr, Kr, yr().n);
      return (0, Cr.f)(rr, Rr), rr.style.left = `${null!==(Lr=null===(tr=er)||void 0===tr?void 0:tr.rect.left)&&void 0!==Lr?Lr:0}px`, rr.style.top = `${null!==(pr=null===(sr=er)||void 0===sr?void 0:sr.rect.top)&&void 0!==pr?pr:0}px`, (0, br.ab)(rr.style, er), Rr
    }

    function jr(rr) {
      er = rr, vr(), (0, br.X)(Br.style, rr, ""), Zr()
    }

    function gr(rr, Lr) {
      rr.style.imageRendering = (0, Cr.M)(Lr.pixelated)
    }

    function cr(rr, Lr) {
      const tr = (0, Kr.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          gr(rr, yr()), Lr()
        })),
        pr = (0, kr.A)(Lr),
        sr = (0, Sr.p)(Lr);
      return vr(), ar.add(Lr), () => {
        tr(), pr(), sr(), ar.delete(Lr)
      }
    }
  },
  43555: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      h: () => ar,
      i: () => kr,
      l: () => xr,
      m: () => wr,
      n: () => jr
    });
    var pr = tr(2627);
    const sr = 8388608,
      Kr = 1e3,
      Cr = 3e4;
    class br extends Error {
      constructor(rr, Lr, tr) {
        super(`${"fetch"===rr?"fetching":"decoding"} ${Lr} failed`, tr), this.stage = rr, this.source = Lr, this.name = "ShellImageError"
      }
    }
    async function kr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Rr(await Sr(rr, Lr), "string" === typeof rr ? rr : null, tr)
    }
    async function Sr(rr, Lr) {
      if ("string" !== typeof rr) return rr;
      try {
        return await Lr(rr)
      } catch (tr) {
        throw new br("fetch", rr, {
          cause: tr
        })
      }
    }
    async function Rr(rr, Lr, tr) {
      try {
        const Lr = new Blob([rr.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Lr, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: tr
        })
      } catch (pr) {
        throw new br("decode", null !== Lr && void 0 !== Lr ? Lr : `${rr.byteLength} bytes`, {
          cause: pr
        })
      }
    }
    let Nr = null;
    const yr = new Map;
    let qr = 1;
    const Br = new Map;

    function ar(rr) {
      var Lr;
      if (Nr = rr, null !== rr) {
        null === (Lr = rr.rCr) || void 0 === Lr || Lr.call(rr, vr);
        for (const [Lr, tr] of yr) er(rr, Lr, tr);
        yr.clear()
      }
    }

    function er(rr, Lr, tr) {
      Br.has(Lr) && void 0 !== rr.sCr ? rr.sCr(Lr, tr) : rr.LCr(Lr, tr)
    }

    function Zr(rr, Lr) {
      Nr ? er(Nr, rr, Lr) : yr.set(rr, Lr)
    }

    function vr(rr) {
      const Lr = Br.get(rr);
      void 0 === Lr || Lr.decoding || (Lr.decoding = !0, Rr(Lr.bytes, Lr.url, Lr.orientation).then((tr => {
        Lr.decoding = !1, Br.get(rr) === Lr ? (Lr.failures = 0, Zr(rr, tr)) : tr.close()
      }), (tr => {
        Lr.decoding = !1, Lr.failures++, 1 === Lr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, tr), setTimeout((() => {
          vr(rr)
        }), Math.min(Kr * 2 ** (Lr.failures - 1), Cr))
      })))
    }

    function wr(rr) {
      const Lr = qr++;
      return Zr(Lr, rr), Lr
    }
    async function xr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Cr = "string" === typeof rr ? rr : null,
        br = await Sr(rr, Lr),
        kr = await Rr(br, Cr, tr),
        {
          width: Nr,
          height: yr
        } = kr,
        ar = qr++;
      return Kr && Nr * yr * 4 >= sr && Br.set(ar, {
        bytes: br.slice(),
        url: Cr,
        orientation: tr,
        decoding: !1,
        failures: 0
      }), Zr(ar, kr), {
        id: ar,
        width: Nr,
        height: yr
      }
    }

    function jr(rr) {
      var Lr;
      Br.delete(rr);
      const tr = yr.get(rr);
      if (tr) return tr.close(), void yr.delete(rr);
      null === (Lr = Nr) || void 0 === Lr || Lr.KCr(rr)
    }
  },
  52903: (rr, Lr, tr) => {
    var pr = {
      "./bedwars/bedwarsClient": [41645, 189, 10],
      "./bridgeBattle/bridgeBattleClient": [41755, 11],
      "./buildAFactory2/buildAFactory2Client": [40751, 93, 90, 91, 272, 288, 12],
      "./classic/classicClient": [41757, 13],
      "./classic/smp2/smp2Client": [41759, 14],
      "./clutch/clutchClient": [41778, 15],
      "./containmentBreach/containmentBreachClient": [41787, 238, 16],
      "./cooking/cookingClient": [41923, 17],
      "./defusal/defusalClient": [41929, 18],
      "./frontline/frontlineClient": [41932, 93, 90, 91, 19],
      "./goalRush/goalRushClient": [41955, 20],
      "./greenville/greenvilleClient": [41960, 182, 239, 21],
      "./hideseek/hideseekClient": [42001, 22],
      "./luckyBedwars/luckyBedwarsClient": [42007, 23],
      "./murderMystery/murderMysteryClient": [42013, 24],
      "./ninetyNineNights/ninetyNineNightsClient": [42018, 25],
      "./oneBlock/oneBlockClient": [42027, 26],
      "./plots/plotsClient": [42041, 27],
      "./pvpCiv/pvpCivClient": [42105, 28],
      "./secretSanta/secretSantaClient": [42112, 29],
      "./shooting/shootingClient": [42115, 294, 30],
      "./skyIslands/skyIslandsClient": [42120, 31],
      "./skyblock/skyblockClient": [40803, 93, 281, 272, 182, 265, 32],
      "./snowballForts/snowballFortsClient": [42124, 295, 33],
      "./tsunami/tsunamiClient": [42129, 34]
    };

    function sr(rr) {
      if (!tr.o(pr, rr)) return Promise.resolve().then((() => {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }));
      var Lr = pr[rr],
        sr = Lr[0];
      return Promise.all(Lr.slice(1).map(tr.e)).then((() => tr(sr)))
    }
    sr.keys = () => Object.keys(pr), sr.id = 52903, rr.exports = sr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);