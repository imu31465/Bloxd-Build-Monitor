export const id = 70;
export const ids = [70];
export const modules = {
  38729: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      e: () => Jx,
      h: () => Sx,
      k: () => tx,
      m: () => Tx
    });
    var rx = Ox(737),
      Kx = Ox(2098),
      hx = Ox(5964);
    class cx {
      constructor(xx, Hx) {
        this.width = xx, this.ji = Hx, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Hx)
      }
      push(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this.data,
          rx = this.next * this.width;
        for (let Kx = 0; Kx < this.width; Kx++) Ox[rx + Kx] = xx[Hx + Kx];
        this.next = (this.next + 1) % this.ji, this.size = Math.min(this.size + 1, this.ji)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ox = [],
          rx = (this.next - this.size + this.ji) % this.ji;
        for (let Kx = 0; Kx < this.size; Kx++) {
          const hx = (rx + Kx) % this.ji * this.width;
          this.data[hx + xx] >= Hx && Ox.push(Array.from(this.data.subarray(hx, hx + this.width)))
        }
        return Ox
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const Jx = 10,
      tx = {
        idle: 0,
        Wo: 1,
        mq: 2,
        lq: 3,
        nN: 4
      },
      Sx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Dx = {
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
      ox = 12e3,
      ix = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Xx = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Ix = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Nx = ["nowMs", "change", "count"];

    function Ax(xx) {
      return "js" === xx ? Dx.jsClient : Dx.wasmClient
    }
    class fx {
      constructor() {
        this.steps = new cx(Jx, ox), this.events = new cx(Xx.length, ox), this.frames = new cx(Ix.length, ox), this.cameraSets = new cx(hx.d, 256), this.changes = new cx(Nx.length, 256)
      }
    }
    const Tx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Xx.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, Hx) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ax(xx)) : Hx && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Dx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fx, null !== this.startedClient && this.changeAt(this.startedAtMs, Ax(this.startedClient), 1))
      }
      step(xx, Hx) {
        var Ox;
        xx[Hx + 6] !== tx.nN && (null === (Ox = this.rings) || void 0 === Ox || Ox.steps.push(xx, Hx))
      }
      cameraSet(xx, Hx) {
        var Ox;
        null === (Ox = this.rings) || void 0 === Ox || Ox.cameraSets.push(xx, Hx)
      }
      mouseMove(xx, Hx) {
        const Ox = this.rings;
        if (null === Ox) return;
        const rx = this.sample;
        rx[0] = xx.timeStamp, rx[1] = performance.now(), rx[2] = xx.movementX, rx[3] = xx.movementY, rx[4] = Hx ? 1 : 0, Ox.events.push(rx)
      }
      frame(xx, Hx, Ox, rx) {
        const Kx = this.rings;
        if (null === Kx || rx === Sx.none) return;
        const hx = this.sample;
        hx[0] = performance.now(), hx[1] = xx, hx[2] = Hx, hx[3] = Ox, hx[4] = rx, Kx.frames.push(hx)
      }
      change(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, Hx)
      }
      changeAt(xx, Hx, Ox) {
        const rx = this.rings;
        if (null === rx) return;
        const Kx = this.sample;
        Kx[0] = xx, Kx[1] = Hx, Kx[2] = Ox, rx.changes.push(Kx)
      }
      dumpText() {
        var xx, Hx;
        const Ox = this.rings;
        return [`look records (${this.startedClient}): ${ix.join(",")}`, ...null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Xx.join(",")}`, ...null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.events.lines()) && void 0 !== Hx ? Hx : []].join("\n")
      }
      toJson(xx, Hx) {
        var Ox;
        const Kx = xx - 6e4,
          hx = this.rings,
          cx = function(xx, Hx) {
            var Ox;
            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const hx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.rows(rx, Kx)) && void 0 !== Ox ? Ox : [];
            return {
              columns: Hx,
              fromMs: 0 === hx.length ? null : hx[0][rx],
              rows: hx
            }
          };
        return {
          version: rx.c,
          client: null !== (Ox = this.startedClient) && void 0 !== Ox ? Ox : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: xx,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          fA: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Hx,
          outcomes: tx,
          frameKinds: Sx,
          changes: Dx,
          lookSteps: cx(null === hx || void 0 === hx ? void 0 : hx.steps, ix),
          mouseMoves: cx(null === hx || void 0 === hx ? void 0 : hx.events, Xx, 1),
          frames: cx(null === hx || void 0 === hx ? void 0 : hx.frames, Ix),
          cameraSets: cx(null === hx || void 0 === hx ? void 0 : hx.cameraSets, jx),
          pageChanges: cx(null === hx || void 0 === hx ? void 0 : hx.changes, Nx)
        }
      }
      save(xx) {
        const Hx = JSON.stringify(this.toJson(performance.now(), xx));
        (0, Kx.e)(new Blob([Hx], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41404: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx,
      h: () => tx
    });
    const rx = "Plugin|RankBenefits|Popup",
      Kx = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      hx = 32;

    function cx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const {
        benefit: Hx,
        titleKey: Ox,
        textKey: rx,
        params: cx,
        lapsed: Jx,
        textKeyNoPurchase: tx,
        details: Sx,
        onlyWhereSold: Dx
      } = xx;
      if (ox = Hx, !Kx.includes(ox) || "string" !== typeof Ox || "string" !== typeof rx || "boolean" !== typeof Jx) return null;
      var ox;
      const ix = {};
      if ("object" === typeof cx && null !== cx)
        for (const [Kx, hx] of Object.entries(cx)) "string" !== typeof hx && "number" !== typeof hx || (ix[Kx] = hx);
      const Xx = Array.isArray(Sx) ? Sx.filter((xx => "string" === typeof xx)).slice(0, hx) : [];
      return {
        benefit: Hx,
        titleKey: Ox,
        textKey: rx,
        params: ix,
        lapsed: Jx,
        ..."string" === typeof tx ? {
          textKeyNoPurchase: tx
        } : {},
        ...Xx.length > 0 ? {
          details: Xx
        } : {},
        ...!0 === Dx ? {
          onlyWhereSold: Dx
        } : {}
      }
    }
    var Jx = Ox(21);

    function tx(xx) {
      return "refetchCode" === xx || "devDownloadJson" === xx || xx.startsWith("Plugin")
    }

    function Sx(xx, Hx) {
      if ("refetchCode" !== xx)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== xx)
          if (xx !== rx) Promise.all([Ox.e(123), Ox.e(124), Ox.e(119), Ox.e(121), Ox.e(256)]).then((() => Ox(55105))).then((Ox => {
            let {
              runClientGameMessage: rx
            } = Ox;
            rx(xx, Hx)
          })).catch((Hx => {
            console.error(`Game message ${xx} failed`, Hx)
          }));
          else {
            const rx = cx(Hx);
            if (null === rx) return;
            Promise.all([Ox.e(228), Ox.e(628)]).then((() => Ox(55100))).then((xx => {
              let {
                openRankBenefitPopup: Hx
              } = xx;
              Hx(rx)
            })).catch((Hx => {
              console.error(`Game message ${xx} failed`, Hx)
            }))
          }
      else Jx.j.ao("showPetUi", Hx);
      else Jx.j.ao("refetchCode")
    }
  },
  10354: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => cx,
      i: () => Jx,
      m: () => tx
    });
    var rx = Ox(21);
    const Kx = "touchSprintChanged";
    let hx = !0;

    function cx() {
      return hx
    }

    function Jx(xx) {
      xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
    }

    function tx(xx, Hx) {
      return null !== xx && null !== Hx && xx > Hx
    }
  },
  52966: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      d: () => Kx
    });
    const rx = ["recording", "freecam", "keyframe"];

    function Kx() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  35900: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      e: () => tx
    });
    var rx = Ox(17);
    const Kx = 24,
      hx = "farNametags",
      cx = 1e5;

    function Jx() {
      var xx;
      return null === (xx = rx.b.get("showDistantNametags")) || void 0 === xx || xx
    }

    function tx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(hx),
          Hx = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(Hx) && Hx >= 0 ? Math.min(Hx, cx) : null
      }()) && void 0 !== xx ? xx : Jx() ? 0 : Kx
    }
  },
  44500: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      blockIdOf: () => hS.c,
      clearWasmCameraScreen: () => PK,
      creativeItemIds: () => fr.creativeItemIds,
      decodeMapSettings: () => tS,
      drainTextRerasters: () => CJ.d,
      enchantmentPerksOf: () => fr.enchantmentPerksOf,
      endGameHost: () => TS,
      followCursorAim: () => JS,
      followMenuPrefs: () => ah,
      loadAudio: () => IS,
      loadClientGame: () => XS,
      loadTextIcons: () => CJ.g,
      rasterText: () => gJ.g,
      readBoardToEdit: () => KS,
      readDrawCensus: () => SS.e,
      setTextHost: () => CJ.r,
      setTextLocalPlayer: () => CJ.v,
      showInCreativeInvenOf: () => fr.showInCreativeInvenOf,
      startGameHost: () => fS,
      startShellAnalytics: () => HS,
      startSkyFeed: () => ft,
      textChanged: () => CJ.B,
      warmText: () => gJ.m,
      wasmCameraScreen: () => aK
    });
    Ox(38948);
    var rx = Ox(17),
      Kx = Ox(39166),
      hx = Ox(41556),
      cx = Ox(21),
      Jx = Ox(4943),
      tx = Ox(39159),
      Sx = Ox(1499),
      Dx = Ox(722),
      ox = Ox(40557),
      ix = Ox(5956),
      Xx = Ox(38560),
      Ix = Ox(43324);
    const jx = Ix.Jb / 4,
      Nx = Ix.k.PlaySound,
      Ax = Ix.k.SoundReset,
      fx = ix.R.ReplayFailed,
      Tx = ix.R.RecorderEvent;
    class ax {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = xx, this.memory = Hx, this.audio = Ox, this.serverIds = new Int32Array(256).fill(Ix.bd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Ix.r.BYTES)), this.renderPtr = 0, this.ji = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Ix.V(xx, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.acx(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(xx, Hx) {
        const Ox = this.eventView();
        return new Uint8Array(Ox.buffer, Ox.byteOffset + xx, Hx)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Ix.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return Ix.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const xx = this.apiView,
          Hx = Ix.r.entRenderPtr(xx, 0),
          Ox = Ix.r.entVisPtr(xx, 0),
          rx = Ix.r.entCapacity(xx, 0);
        if (Hx !== this.renderPtr || Ox !== this.visPtr || rx !== this.ji || this.renderBuffer !== this.buffer) {
          this.renderPtr = Hx, this.visPtr = Ox, this.ji = rx, this.renderBuffer = this.buffer;
          const xx = this.memoryView(Float32Array, Hx, rx * jx, "the render array"),
            Kx = this.memoryView(Uint8Array, Ox, rx, "the visibility array");
          this.renderCapacity = xx && Kx ? rx : 0, this.render = xx && Kx ? xx : new Float32Array(0), this.vis = xx && Kx ? Kx : new Uint8Array(0)
        }
      }
      memoryView(xx, Hx, Ox, rx) {
        try {
          return (0, Xx.s)(xx, this.memory().buffer, Hx, Ox, rx)
        } catch (Kx) {
          return this.keepCorruption(Kx), null
        }
      }
      memoryData(xx, Hx, Ox, rx) {
        try {
          return (0, Xx.f)(this.memory().buffer, xx, Hx, Ox, rx)
        } catch (Kx) {
          return this.keepCorruption(Kx), null
        }
      }
      scratchData(xx, Hx) {
        const Ox = this.scratch(),
          rx = this.scratchView;
        return (null === rx || void 0 === rx ? void 0 : rx.buffer) === this.memory().buffer && rx.byteOffset === Ox && rx.byteLength >= xx ? rx : (this.scratchView = this.memoryData(Ox, xx, 8, Hx), this.scratchView)
      }
      reportCorruption(xx) {
        this.keepCorruption(new Xx.b(xx))
      }
      keepCorruption(xx) {
        if (!(xx instanceof Xx.b)) throw xx;
        this.corruption ??= xx
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(xx, Hx, Ox) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: rx,
          len: Kx
        } = xx;
        this.eventsPtr = rx, this.eventsLen = Kx, this.eventsBuffer = null;
        const hx = this.eventView();
        for (let Sx = 0; Sx < Kx;) {
          const xx = hx.getUint32(Sx, !0),
            Ox = 65535 & xx,
            rx = xx >>> 16,
            Kx = Sx + ix.O;
          if (Ox === Ix.k.EntitySpawned) {
            var cx;
            if (rx !== Ix.Pb.BYTES) throw Fx(Ox, Sx, rx);
            const xx = Ix.Pb.serverId(hx, Kx);
            this.spawned(xx, Ix.Pb.index(hx, Kx), Ix.Pb.kind(hx, Kx)), null === (cx = Hx.entityAdded) || void 0 === cx || cx.call(Hx, xx)
          } else if ((Ox === Ix.k.ChunkSlot || Ox === Ix.k.EntityInfoChanged) && !(0, Ix.ne)(Ox, hx, Kx, rx, Hx)) throw Fx(Ox, Sx, rx);
          Sx = Kx + (0, ix.le)(rx)
        }
        try {
          var Jx;
          null === (Jx = Hx.afterPrescan) || void 0 === Jx || Jx.call(Hx), this.throwCorruption(), !Ox() && this.dispatch(xx, Hx, Ox) && (this.throwCorruption(), this.applyListener(), Hx.afterWalk(xx.kind)), this.throwCorruption()
        } catch (tx) {
          throw tx instanceof Xx.b && (this.corruption ??= tx), tx
        } finally {
          Ox() || null !== this.corruption || this.applyDespawns(Kx, Hx)
        }
      }
      applyDespawns(xx, Hx) {
        const Ox = this.eventView();
        for (let Kx = 0; Kx < xx;) {
          const xx = Ox.getUint32(Kx, !0),
            hx = Kx + ix.O;
          if ((65535 & xx) === Ix.k.EntityDespawned && xx >>> 16 === Ix.Pb.BYTES) {
            const xx = Ix.Pb.serverId(Ox, hx);
            var rx;
            if (this.despawned(xx, Ix.Pb.index(Ox, hx))) null === (rx = Hx.entityRemoved) || void 0 === rx || rx.call(Hx, xx)
          }
          Kx = hx + (0, ix.le)(xx >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(xx, Hx, Ox) {
        const {
          len: rx,
          net: Kx,
          netOffsets: hx
        } = xx;
        let cx = this.eventView(),
          Jx = 0;
        for (let Wx = 0; Wx < rx;) {
          const xx = cx.getUint32(Wx, !0),
            rx = 65535 & xx,
            ux = xx >>> 16,
            dx = Wx + ix.O;
          let Gx = !1;
          if (Jx < Kx.length && hx[Jx] === Wx) Hx.netEvent(Kx[Jx]), Jx++, Gx = !0;
          else if (rx === ix.R.LocalPlayerBound) {
            var tx;
            if (ux !== ix.Bb) throw Fx(rx, Wx, ux);
            null === (tx = Hx.localPlayerBound) || void 0 === tx || tx.call(Hx, cx.getInt32(dx, !0)), Gx = !0
          } else if (rx === ix.R.LocalHurt) {
            var Sx;
            if (ux !== ix.yb) throw Fx(rx, Wx, ux);
            null === (Sx = Hx.localHurt) || void 0 === Sx || Sx.call(Hx, cx.getInt32(dx, !0), cx.getFloat32(dx + 4, !0), cx.getUint32(dx + 8, !0)), Gx = !0
          } else if (rx === ix.R.AttackHit) {
            var Dx;
            if (ux !== ix.d) throw Fx(rx, Wx, ux);
            const xx = cx.getFloat32(dx, !0),
              Ox = cx.getFloat32(dx + 4, !0),
              Kx = cx.getFloat32(dx + 8, !0),
              hx = cx.getUint32(dx + 12, !0);
            null === (Dx = Hx.attackHit) || void 0 === Dx || Dx.call(Hx, xx, Ox, Kx, 0 !== (hx & ix.g.Crit), 0 !== (hx & ix.g.HitSelf))
          } else if (rx === ix.R.PhysicsType) {
            var ox;
            if (ux !== ix.Xb) throw Fx(rx, Wx, ux);
            null === (ox = Hx.physicsType) || void 0 === ox || ox.call(Hx, cx.getUint32(dx, !0), cx.getInt32(dx + 4, !0)), Gx = !0
          } else if (rx === ix.R.VehicleEffect) {
            var Xx;
            const xx = Yx(cx, dx, ux);
            if (null === xx) throw Fx(rx, Wx, ux);
            null === (Xx = Hx.vehicleEffect) || void 0 === Xx || Xx.call(Hx, xx.op, xx.name, xx.icon, xx.level, xx.durationMs), Gx = !0
          } else if (rx === ix.R.ZoomChanged) {
            var jx;
            if (ux !== ix.Ld) throw Fx(rx, Wx, ux);
            null === (jx = Hx.zoomChanged) || void 0 === jx || jx.call(Hx, cx.getFloat32(dx, !0), cx.getUint8(dx + 4)), Gx = !0
          } else if (rx === ix.R.ZoomDisabled) {
            var ax;
            if (0 !== ux) throw Fx(rx, Wx, ux);
            null === (ax = Hx.zoomDisabled) || void 0 === ax || ax.call(Hx), Gx = !0
          } else if (rx === ix.R.BhopDisabled) {
            var Px;
            if (0 !== ux) throw Fx(rx, Wx, ux);
            null === (Px = Hx.bhopDisabled) || void 0 === Px || Px.call(Hx), Gx = !0
          } else if (rx === ix.R.GameCamera) {
            var zx;
            null === (zx = Hx.gameCamera) || void 0 === zx || zx.call(Hx, new Uint8Array(cx.buffer, cx.byteOffset + dx, ux).slice()), Gx = !0
          } else if (rx === Ix.k.ChunkSlot || rx === Ix.k.EntityInfoChanged);
          else if (rx >= Nx && rx <= Ax) {
            if (this.audio && !this.audio.onAudioEvent(rx, cx, dx, ux)) throw Fx(rx, Wx, ux)
          } else if (rx >= fx && rx <= Tx) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(rx, cx, dx, ux)) throw Fx(rx, Wx, ux);
              Gx = !0
            }
          } else if (rx >= Ix.rd && rx <= Ix.sd && rx !== ix.R.EnvLighting) {
            if (!(0, Ix.ne)(rx, cx, dx, ux, Hx)) throw Fx(rx, Wx, ux);
            Gx = !0
          }
          if (Gx) {
            if (Ox()) return !1;
            cx = this.eventView()
          }
          Wx = dx + (0, ix.le)(ux)
        }
        return !Ox()
      }
      applyListener() {
        var xx;
        if (!this.audio) return;
        const Hx = Ix.r.audioViewPtr(this.apiView, 0),
          Ox = this.memory().buffer;
        let rx = this.audioView;
        (null === (xx = rx) || void 0 === xx ? void 0 : xx.buffer) === Ox && rx.byteOffset === Hx || (rx = (0, Xx.f)(Ox, Hx, Ix.v.BYTES, 8, "the audio view"), this.audioView = rx), rx && this.audio.applyListener(rx)
      }
      indexOf(xx) {
        return this.indexById.get("number" === typeof xx ? xx : +xx)
      }
      isLocal(xx) {
        return xx !== Ix.bd && xx === Ix.r.localId(this.apiView, 0)
      }
      fW(xx) {
        const Hx = [0, 0, 0];
        return this.readPosition("number" === typeof xx ? xx : +xx, Hx) ? Hx : null
      }
      readPosition(xx, Hx) {
        const Ox = this.apiView;
        if (void 0 !== this.indexById.get(xx) && this.isLocal(xx)) {
          for (let xx = 0; xx < 3; xx++) Hx[xx] = Ix.r.localPos(Ox, 0, xx);
          return !0
        }
        return this.readDrawnPosition(xx, Hx)
      }
      readDrawnPosition(xx, Hx) {
        const Ox = this.apiView,
          rx = this.indexById.get(xx);
        if (void 0 === rx || rx >= this.renderCapacity) return Hx[0] = Hx[1] = Hx[2] = NaN, !1;
        const Kx = rx * jx;
        for (let hx = 0; hx < 3; hx++) Hx[hx] = this.render[Kx + hx] + Ix.r.origin(Ox, 0, hx);
        return !0
      }
      checkValid(xx) {
        return void 0 !== this.indexOf(xx)
      }
      isAlive(xx) {
        const Hx = this.indexOf(xx);
        if (void 0 === Hx) return null;
        if (this.ensureViews(), Hx >= this.renderCapacity) return null;
        const Ox = this.vis[Hx];
        return 0 === Ox ? null : 0 !== (Ox & Ix.le.Alive)
      }
      getEntityType(xx) {
        const Hx = this.indexOf(xx);
        return void 0 === Hx ? this.isLocal("number" === typeof xx ? xx : +xx) ? "Player" : null : zx(this.kinds[Hx])
      }
      spawned(xx, Hx, Ox) {
        if (Hx >= 1048576) throw new Xx.b(`entity ${xx} spawned at index ${Hx}`);
        this.ensureIndex(Hx), this.serverIds[Hx] === xx && null !== this.idStr[Hx] || (this.idStr[Hx] = String(xx)), this.serverIds[Hx] = xx, this.kinds[Hx] = Ox, this.indexById.set(xx, Hx)
      }
      despawned(xx, Hx) {
        let Ox = !1;
        return this.indexById.get(xx) === Hx && (this.indexById.delete(xx), Ox = !0), Hx < this.serverIds.length && this.serverIds[Hx] === xx && (this.serverIds[Hx] = Ix.bd, this.kinds[Hx] = 0, this.idStr[Hx] = null), Ox
      }
      ensureIndex(xx) {
        const Hx = this.serverIds.length;
        if (xx < Hx) return;
        let Ox = 2 * Hx;
        for (; Ox <= xx;) Ox *= 2;
        const rx = new Int32Array(Ox).fill(Ix.bd);
        rx.set(this.serverIds), this.serverIds = rx;
        const Kx = new Uint16Array(Ox);
        Kx.set(this.kinds), this.kinds = Kx;
        for (let hx = Hx; hx < Ox; hx++) this.idStr.push(null)
      }
      eventView() {
        const xx = this.memory().buffer;
        return xx !== this.eventsBuffer && (this.eventsBuffer = xx, this.events = new DataView(xx, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const xx = this.memory().buffer;
        this.buffer = xx, this.viewPtr < 0 && (this.viewPtr = this.core.ahx()), this.view = new DataView(xx, this.viewPtr, Ix.r.BYTES), this.rereadDirectory()
      }
    }

    function Px(xx) {
      return xx >>> Ix.c === Ix.o.Item
    }

    function zx(xx) {
      var Hx, Ox;
      const rx = xx & Ix.d;
      switch (xx >>> Ix.c) {
        case Ix.o.Lifeform:
          return null !== (Hx = Dx.p[rx]) && void 0 !== Hx ? Hx : null;
        case Ix.o.Throwable:
          return null !== (Ox = ox.k[rx]) && void 0 !== Ox ? Ox : null;
        case Ix.o.Mesh:
          return "Mesh";
        case Ix.o.Audio:
          return "AudioEntity";
        case Ix.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const Wx = new TextDecoder;

    function Yx(xx, Hx, Ox) {
      if (Ox < ix.nd.HEAD_BYTES) return null;
      const rx = xx.getUint32(Hx, !0),
        Kx = xx.getUint32(Hx + 20, !0),
        hx = xx.getUint32(Hx + 24, !0),
        cx = ix.nd.HEAD_BYTES + (0, ix.le)(Kx);
      if (rx !== ix.nd.UPDATE && rx !== ix.nd.REMOVE || Kx > Ox || cx + hx > Ox) return null;
      const Jx = (Ox, rx) => Wx.decode(new Uint8Array(xx.buffer, xx.byteOffset + Hx + Ox, rx)),
        tx = xx.getFloat64(Hx + 12, !0);
      return {
        op: rx,
        level: xx.getFloat64(Hx + 4, !0),
        durationMs: Number.isNaN(tx) ? null : tx,
        name: Jx(ix.nd.HEAD_BYTES, Kx),
        icon: Jx(cx, hx)
      }
    }

    function Fx(xx, Hx, Ox) {
      return new Xx.b(`event ${xx} at ${Hx} of ${Ox} bytes`)
    }
    var ux = Ox(7781),
      dx = Ox(409),
      Gx = Ox(1399),
      bx = Ox(41549),
      Mx = Ox(41404),
      Qx = Ox(2326),
      mx = Ox(43614),
      sx = Ox(2282),
      nx = Ox(39091),
      lx = Ox(41596),
      ex = Ox(41575),
      px = Ox(41570),
      Ex = Ox(43357),
      Rx = Ox(3602),
      Ux = Ox(41588);

    function qx(xx) {
      if (!(0, Ux.d)(xx)) return null;
      const Hx = Number(xx);
      return (0 | Hx) === Hx ? Hx : null
    }
    class Lx {
      constructor(xx) {
        this.api = xx, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, px.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ih = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Ix.bd, this.localName = String(Ix.bd)
      }
      readView() {
        this.defaultPoseRead = !1, this.ih = null;
        const xx = this.api.queries.directorView() >= Ix.zb.BYTES ? this.api.scratchData(Ix.zb.BYTES, "the director's view") : null;
        null !== xx && (this.defaultFov = (0, sx.A)(Ix.zb.fov(xx, 0)), this.baseFov = (0, sx.A)(Ix.zb.baseFov(xx, 0)), this.aspect = Ix.zb.aspect(xx, 0), this.bodyHeading = Ix.zb.bodyHeading(xx, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(xx) {
        this.viewHeading = xx
      }
      get localPlayerId() {
        const xx = Ix.r.localId(this.api.apiView, 0);
        return xx !== this.localId && (this.localId = xx, this.localName = String(xx)), this.localName
      }
      getEntityPosition(xx) {
        return this.readEntity(xx) ? this.entityFeet : null
      }
      getEntityAimPoint(xx) {
        return this.readEntity(xx) ? this.entityAim : null
      }
      getEntityHeading(xx) {
        const Hx = qx(xx);
        if (null === Hx) return null;
        const Ox = Ix.r.localId(this.api.apiView, 0);
        return Hx === Ox && Ox !== Ix.bd ? this.viewHeading : this.readEntity(xx) ? this.entityHeading : null
      }
      getEntityPitch(xx) {
        return this.readEntity(xx) ? this.entityPitch : null
      }
      getEntityLookHeading(xx) {
        return this.readEntity(xx) ? this.entityLookHeading : null
      }
      raycastTerrain(xx, Hx, Ox) {
        const rx = this.api.queries.cameraSweep(xx[0], xx[1], xx[2], Hx[0], Hx[1], Hx[2], Ox);
        return rx < Ox - 1e-6 ? rx : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const xx = this.defaultPose;
        xx.fov = this.defaultFov;
        const Hx = this.api.queries.directorDefaultPose() >= Ix.ob.BYTES ? this.api.scratchData(Ix.ob.BYTES, "the director's default pose") : null;
        if (null === Hx) return xx;
        for (let Ox = 0; Ox < 3; Ox++) xx.position[Ox] = Ix.ob.eye(Hx, 0, Ox);
        return xx.heading = Ix.ob.heading(Hx, 0), xx.pitch = Ix.ob.pitch(Hx, 0), xx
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
      readEntity(xx) {
        const Hx = qx(xx);
        if (null === Hx) return !1;
        if (Hx === this.ih) return this.entityLive;
        this.ih = Hx;
        const Ox = this.api.queries.directorEntity(Hx) >= Ix.sb.BYTES ? this.api.scratchData(Ix.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Ox, null === Ox) return !1;
        for (let hx = 0; hx < 3; hx++) this.entityFeet[hx] = Ix.sb.feet(Ox, 0, hx), this.entityAim[hx] = this.entityFeet[hx];
        this.entityAim[1] += Ix.sb.eyeHeight(Ox, 0), this.entityHeading = Ix.sb.heading(Ox, 0);
        const rx = Ix.sb.pitch(Ox, 0);
        this.entityPitch = Number.isNaN(rx) ? null : rx;
        const Kx = Ix.sb.lookHeading(Ox, 0);
        return this.entityLookHeading = Number.isNaN(Kx) ? null : Kx, !0
      }
    }
    const Vx = {
        mode: "default"
      },
      wx = {
        show: () => {},
        clear: () => {}
      };

    function Bx() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Zx {
      constructor(xx) {
        this.options = xx, this.Ki = void 0, this.director = void 0, this.latest = Vx, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          vU: 0,
          hq: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Ix.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.WN = new Int32Array(3 * Ix.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ix.Rd), this.Ki = new Lx(xx.api), this.director = new ex.e(this.Ki)
      }
      settingsChanged(xx) {
        let Hx = Vx;
        if (xx.length > 0) try {
          Hx = (0, Ex.b)(xx)
        } catch {}
        this.latest = Hx, this.pending = Hx
      }
      call(xx, Hx, Ox, rx, Kx, hx) {
        var cx, Jx;
        this.holding = !1;
        const tx = this.answeredPose && 0 === (rx & Ix.vb.Held);
        let Sx;
        try {
          Sx = this.answer(xx, Hx, Ox, rx, Kx, hx), this.threw = !1
        } catch (Dx) {
          this.options.reportError(Dx);
          Sx = !this.threw && this.answeredPose && !tx ? this.sendLastPose() : Ix.lb.None, this.threw = !0
        }
        return this.answeredPose = Sx !== Ix.lb.None, this.holding = this.answeredPose && !tx, null === (cx = (Jx = this.options).showFacing) || void 0 === cx || cx.call(Jx, this.holding ? this.facing : null), Sx
      }
      holdsView() {
        return this.holding
      }
      answer(xx, Hx, Ox, rx, Kx, hx) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Ki: cx
        } = this;
        cx.readView();
        if (0 !== (rx & Ix.vb.Held) || cx.setViewHeading((0, nx.z)(cx.bodyHeading)), void 0 !== this.pending) {
          const xx = this.pending;
          this.pending = void 0, this.director.setSettings(xx), this.syncShownSettings()
        }
        this.readLook((0, Rx.f)(Hx), (0, Rx.f)(Ox), rx, (0, Rx.f)(Kx), (0, Rx.f)(hx));
        const Jx = this.director.update(xx / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Jx) return Ix.lb.None;
        const tx = this.lastPose;
        return (0, px.i)(Jx.position, tx.position), tx.heading = (0, nx.z)(Jx.heading), tx.pitch = (0, nx.i)(Jx.pitch), tx.fovRadians = (0, sx.n)(Jx.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Ix.lb.Pose;
        switch (this.facing) {
          case "camera":
            return Ix.lb.FaceCamera;
          case "cursor":
            return Ix.lb.FaceCursor;
          default:
            return Ix.lb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: xx,
          heading: Hx,
          pitch: Ox,
          fovRadians: rx
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(xx[0], xx[1], xx[2], Hx, Ox, rx) ? Ix.lb.None : this.lastAnswer
      }
      afterFrame(xx) {
        xx ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Vx, this.idle()
      }
      restart() {
        const xx = this.holding;
        this.idle(), this.holding = xx
      }
      idle() {
        var xx, Hx;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ex.e(this.Ki), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (xx = (Hx = this.options).showFacing) || void 0 === xx || xx.call(Hx, null), this.setCentres(0)
      }
      syncShownSettings() {
        const xx = this.director.getSettings();
        if (xx === this.shownSettings) return;
        this.shownSettings = xx;
        const Hx = (0, lx.i)(xx);
        this.facing = Hx.facing, this.mouseTurns = Hx.mouseTurns
      }
      readLook(xx, Hx, Ox, rx, Kx) {
        const hx = this.look,
          cx = 0 !== (Ox & Ix.vb.LookPointed);
        if (null === this.mouseTurns && !cx) return hx.vU = 0, hx.hq = 0, void(hx.pointedAt = void 0);
        let Jx;
        cx && (this.pointedAt.heading = rx, this.pointedAt.pitch = Kx, Jx = this.pointedAt);
        const {
          Ki: tx
        } = this;
        tx.setViewHeading((0, lx.e)(tx.getViewHeading(), xx, Hx, Jx, "look" === this.mouseTurns, hx))
      }
      writeCentres(xx) {
        const Hx = this.next,
          Ox = Math.min(xx.length, Ix.Rd);
        for (let rx = 0; rx < Ox; rx++)
          for (let Ox = 0; Ox < 3; Ox++) Hx[3 * rx + Ox] = Math.floor(xx[rx][Ox] / Ix.E);
        this.setCentres(Ox)
      }
      setCentres(xx) {
        const {
          WN: Hx,
          next: Ox
        } = this;
        let rx = xx === this.centresLen;
        for (let Kx = 0; rx && Kx < 3 * xx; Kx++) rx = Hx[Kx] === Ox[Kx];
        rx || (Hx.fill(0), Hx.set(Ox.subarray(0, 3 * xx)), this.centresLen = xx, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const xx = this.options.cmd();
        null !== xx && (0, Ix.If)(xx, 0, this.WN, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var xx, Hx, Ox;
        return null !== (xx = null === (Hx = (Ox = this.options).screen) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : wx
      }
      hidden() {
        var xx;
        return (null !== (xx = this.options.isPageHidden) && void 0 !== xx ? xx : Bx)()
      }
      now() {
        var xx, Hx, Ox;
        return null !== (xx = null === (Hx = (Ox = this.options).now) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : performance.now()
      }
    }
    var gx = Ox(41493),
      Cx = Ox(38575);
    const kx = Ix.E * Ix.E * Ix.E,
      yx = Math.log2(Ix.E),
      vx = Ix.E - 1,
      xH = 65535,
      HH = Ix.N.BYTES / 4,
      OH = new Uint16Array(kx);

    function rH(xx, Hx, Ox) {
      return xx * Ix.E * Ix.E + Hx * Ix.E + Ox
    }
    class KH {
      constructor(xx) {
        this.chunk = xx
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(xx, Hx, Ox) {
        return rH(xx, Hx, Ox)
      }
    }
    class hH {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class cH {
      constructor(xx, Hx, Ox, rx) {
        this.table = xx, this.slot = Hx, this.generation = Ox, this.epoch = rx, this.aX = new KH(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = OH, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get aj() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get II() {
        const xx = this.gameVoxels(),
          Hx = this.layers ??= new Uint16Array(Ix.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Ox = 0; 0 !== this.staleLayers; Ox++) {
          const rx = 1 << Ox;
          0 !== (this.staleLayers & rx) && (this.staleLayers &= ~rx, Hx[Ox] = JH(xx, Ox))
        }
        return Hx
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const xx = this.voxelData(),
          Hx = this.writes;
        if (null === Hx || 0 === Hx.ids.size) return xx;
        if (Hx.from !== xx) {
          const Ox = Hx.patched ??= new Uint16Array(kx);
          Ox.set(xx);
          for (const [xx, rx] of Hx.ids) Ox[xx] = rx;
          Hx.from = xx
        }
        return Hx.patched
      }
      written(xx) {
        var Hx;
        return null === (Hx = this.writes) || void 0 === Hx ? void 0 : Hx.ids.get(xx)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(xx, Hx, Ox) {
        const rx = this.writes ??= new hH;
        rx.ids.set(xx, Hx), Ox && rx.cleared.add(xx), null !== rx.from && (rx.patched[xx] = Hx);
        const Kx = 1 << (xx >> yx & vx);
        rx.layers |= Kx, this.staleLayers |= Kx, this.writeCount++
      }
      clearWrites() {
        const xx = this.writes;
        null !== xx && (this.staleLayers |= xx.layers, xx.ids.clear(), xx.cleared.clear(), xx.layers = 0, xx.from = null)
      }
      dataCleared(xx) {
        var Hx;
        return !0 === (null === (Hx = this.writes) || void 0 === Hx ? void 0 : Hx.cleared.has(xx))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const xx = this.table.slotWords(),
          Hx = this.slot * HH;
        if (this.epoch !== this.table.epoch || Hx + HH > xx.length || 0 === xx[Hx + 3] || xx[Hx + 2] !== this.generation) return this.data = OH, this.dataPtr = 0, OH;
        this.version = xx[Hx + 1];
        const Ox = xx[Hx + 0],
          rx = xx.buffer;
        return Ox === this.dataPtr && rx === this.dataBuffer || (this.dataPtr = Ox, this.dataBuffer = rx, this.data = this.table.voxelsAt(rx, Ox)), this.data
      }
    }

    function JH(xx, Hx) {
      const Ox = xx[Hx * Ix.E];
      for (let rx = 0; rx < Ix.E; rx++) {
        const Kx = rH(rx, Hx, 0);
        for (let Hx = 0; Hx < Ix.E; Hx++)
          if (xx[Kx + Hx] !== Ox) return xH
      }
      return Ox
    }
    const tH = new Uint32Array(0);

    function SH(xx, Hx, Ox) {
      return rH(xx & vx, Hx & vx, Ox & vx)
    }
    class DH {
      constructor(xx, Hx) {
        this.memory = xx, this.apiView = Hx, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = tH, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = tH, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(xx, Hx, Ox, rx, Kx, hx) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, hx === Ix.Q.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (hx !== Ix.Q.Stored && hx !== Ix.Q.Unloaded) throw new Xx.b(`ChunkSlot flags ${hx}`);
        const cx = (0, Cx.b)(xx, Hx, Ox);
        if (cx < 0) return;
        if (hx === Ix.Q.Unloaded) return void this.chunks.delete(cx);
        const Jx = this.chunks.get(cx);
        (null === Jx || void 0 === Jx ? void 0 : Jx.slot) === rx && Jx.generation === Kx || this.chunks.set(cx, new cH(this, rx, Kx, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const xx = this.apiView(),
          Hx = Ix.r.chunkSlotsPtr(xx, 0),
          Ox = Ix.r.chunkSlotsLen(xx, 0);
        Hx === this.slotsPtr && Ox === this.slotsLen || (this.slotsPtr = Hx, this.slotsLen = Ox, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const xx = this.apiView(),
          Hx = Ix.r.walkThroughPtr(xx, 0),
          Ox = Ix.r.walkThroughLen(xx, 0);
        Hx === this.walkPtr && Ox === this.walkLen || (this.walkPtr = Hx, this.walkLen = Ox, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const xx of this.written) xx.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const xx = this.memory().buffer;
        var Hx;
        xx !== this.slotsBuffer && (this.slotsBuffer = xx, this.slots = null !== (Hx = (0, Xx.s)(Uint32Array, xx, this.slotsPtr, this.slotsLen * HH, "the chunk directory")) && void 0 !== Hx ? Hx : tH);
        return this.slots
      }
      voxelsAt(xx, Hx) {
        try {
          var Ox;
          return null !== (Ox = (0, Xx.s)(Uint16Array, xx, Hx, kx, "a chunk's voxels")) && void 0 !== Ox ? Ox : OH
        } catch (rx) {
          if (!(rx instanceof Xx.b)) throw rx;
          return this.corruption ??= rx, OH
        }
      }
      chunk(xx, Hx, Ox) {
        var rx;
        return null !== (rx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) && void 0 !== rx ? rx : null
      }
      isLoaded(xx, Hx, Ox) {
        return void 0 !== this.chunkAt(Math.floor(xx), Math.floor(Hx), Math.floor(Ox))
      }
      uJ(xx, Hx, Ox) {
        var rx;
        const Kx = Math.floor(xx),
          hx = Math.floor(Hx),
          cx = Math.floor(Ox),
          Jx = this.chunkAt(Kx, hx, cx);
        if (!Jx) return 0;
        const tx = SH(Kx, hx, cx);
        return null !== (rx = Jx.written(tx)) && void 0 !== rx ? rx : Jx.voxelData()[tx]
      }
      setOverlay(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const hx = this.chunkAt(xx, Hx, Ox);
        return !!hx && (hx.hasWrites() || this.written.push(hx), hx.write(SH(xx, Hx, Ox), rx, Kx), !0)
      }
      version(xx, Hx, Ox) {
        var rx, Kx;
        return null !== (rx = null === (Kx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) || void 0 === Kx ? void 0 : Kx.aj) && void 0 !== rx ? rx : null
      }
      scan(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = Ix.E;
        let Sx = 0;
        for (let Dx = Math.floor(Hx / tx); Dx * tx < Kx; Dx++) {
          const ox = Dx * tx,
            ix = Math.min(Kx - ox, tx);
          for (let Kx = Math.floor(xx / tx); Kx * tx < rx; Kx++) {
            const Xx = Kx * tx,
              Ix = Math.min(rx - Xx, tx);
            for (let rx = Math.floor(Ox / tx); rx * tx < hx; rx++) {
              const jx = this.chunks.get((0, Cx.b)(Kx, Dx, rx));
              if (!jx) continue;
              const Nx = rx * tx,
                Ax = Math.max(Ox - Nx, 0),
                fx = Math.min(hx - Nx, tx),
                Tx = jx.II,
                ax = jx.gameVoxels();
              for (let Ox = Math.max(Hx - ox, 0); Ox < ix; Ox++) {
                const Hx = Tx[Ox];
                if (Hx === xH || 0 !== cx[Hx]) {
                  Sx++;
                  for (let Hx = Math.max(xx - Xx, 0); Hx < Ix; Hx++) {
                    const xx = rH(Hx, Ox, 0);
                    for (let rx = Ax; rx < fx; rx++) {
                      const Kx = ax[xx + rx];
                      0 !== cx[Kx] && Jx.push(Xx + Hx, ox + Ox, Nx + rx, Kx)
                    }
                  }
                }
              }
            }
          }
        }
        return Sx
      }
      columnTops(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        (0, gx.b)(((xx, Hx, Ox) => {
          var rx;
          return null !== (rx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) && void 0 !== rx ? rx : null
        }), xH, xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx)
      }
      dataCleared(xx, Hx, Ox) {
        var rx;
        const Kx = Math.floor(xx),
          hx = Math.floor(Hx),
          cx = Math.floor(Ox);
        return !0 === (null === (rx = this.chunkAt(Kx, hx, cx)) || void 0 === rx ? void 0 : rx.dataCleared(SH(Kx, hx, cx)))
      }
      isWalkThrough(xx) {
        if (!Number.isInteger(xx) || xx < 0 || xx > 65535) return !1;
        const Hx = this.walkWords(),
          Ox = xx >>> 5;
        return Ox < Hx.length && 1 === (Hx[Ox] >>> (31 & xx) & 1)
      }
      walkWords() {
        const xx = this.memory().buffer;
        var Hx;
        xx !== this.walkBuffer && (this.walkBuffer = xx, this.walk = null !== (Hx = (0, Xx.s)(Uint32Array, xx, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Hx ? Hx : tH);
        return this.walk
      }
      chunkAt(xx, Hx, Ox) {
        if ((0 | xx) !== xx || (0 | Hx) !== Hx || (0 | Ox) !== Ox) return;
        const rx = (0, Cx.b)(xx >> yx, Hx >> yx, Ox >> yx);
        return rx !== this.lastKey && (this.lastKey = rx, this.lastChunk = this.chunks.get(rx)), this.lastChunk
      }
    }
    var oH = Ox(40861),
      iH = Ox(40164),
      XH = Ox(40548),
      IH = Ox(38831),
      jH = Ox(39067),
      NH = Ox(35912),
      AH = Ox(41500),
      fH = Ox(212);
    const TH = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      aH = [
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
      PH = aH.map((xx => {
        let [Hx] = xx;
        return Hx
      })),
      zH = Uint8Array.from(aH, (xx => {
        let [, Hx] = xx;
        return Hx
      })),
      WH = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      YH = 8,
      FH = [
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
    var uH = Ox(38781),
      dH = Ox(38802),
      GH = Ox(4160),
      bH = Ox(38825),
      MH = Ox(41346),
      QH = Ox(38795),
      mH = Ox(279);
    class sH {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mH.b;
        this.sound = xx, this.onError = Hx, this.idle = Ox, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = xx => {
          this.cancelIdle = null;
          try {
            if (xx.timeRemaining() >= 1) {
              let xx = this.queue.shift();
              for (; void 0 !== xx && !this.load(xx);) xx = this.queue.shift()
            }
          } catch (Hx) {
            this.onError(Hx)
          } finally {
            this.schedule()
          }
        }
      }
      preload(xx) {
        const Hx = [...xx].sort(((xx, Hx) => xx - Hx));
        for (const Ox of Hx) this.asked.has(Ox) || (this.asked.add(Ox), this.queue.push(Ox));
        this.schedule()
      }
      cancel() {
        var xx;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(xx) {
        const Hx = this.sound(xx, !1),
          Ox = this.sound(xx, !0),
          [rx, Kx] = "unloaded" === Hx.state() && "unloaded" !== Ox.state() ? [Ox, Hx] : [Hx, Ox],
          hx = this.gen,
          cx = () => {
            try {
              hx === this.gen && "unloaded" === Kx.state() && Kx.load()
            } catch (xx) {
              this.onError(xx)
            }
          },
          Jx = rx.state();
        return "unloaded" === Jx ? (rx.once("load", cx), rx.load(), !0) : "unloaded" === Kx.state() && ("loading" === Jx ? (rx.once("load", cx), !1) : (Kx.load(), !0))
      }
    }
    var nH = Ox(43485);

    function lH(xx) {
      var Hx;
      const Ox = function(xx) {
        let Hx = 0,
          Ox = PH.length;
        for (; Hx < Ox;) {
          const rx = Hx + Ox >>> 1;
          PH[rx] < xx ? Hx = rx + 1 : Ox = rx
        }
        return Hx
      }(xx);
      if ("" === xx || null === (Hx = PH[Ox]) || void 0 === Hx || !Hx.startsWith(xx)) return null;
      if (PH[Ox] === xx) return [Ox, 1];
      let rx = Ox + 1;
      for (; rx < PH.length && PH[rx].startsWith(xx);) rx++;
      return [Ox, rx - Ox]
    }

    function eH(xx) {
      let [Hx, Ox] = xx, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Ox ? Hx : Hx + Math.floor(rx() * Ox)
    }

    function pH(xx) {
      for (const Hx of FH)
        if (Hx[0] <= xx && xx < Hx[0] + Hx[1]) return Hx;
      return null
    }

    function EH(xx) {
      const Hx = [];
      for (const Ox of xx) {
        const xx = lH(Ox);
        if (null !== xx)
          for (let Ox = xx[0]; Ox < xx[0] + xx[1]; Ox++) Hx.push(Ox)
      }
      return Hx
    }

    function RH(xx) {
      const Hx = [];
      for (let Ox = 0; Ox < zH.length; Ox++) zH[Ox] === xx && Hx.push(Ox);
      return Hx
    }
    const UH = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      qH = fH.i.WA * fH.i.playerEyeToHeightRatio,
      LH = [0, 0, -1, 0, 1, 0],
      VH = TH.indexOf("note");

    function wH(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }
    class BH {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.group = xx, this.loudness = Hx, this.startMs = Ox, this.howl = rx, this.host = Kx, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const xx = this.host.alive(this.id);
        return xx ? 1e3 * this.howl.duration(this.id) / xx.rate : 0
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
    class ZH {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rx = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = xx, this.listener = Hx, this.now = Ox, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new QH.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: xx => this.aliveVoice(xx),
          started: xx => this.started.has(xx),
          drop: xx => {
            var Hx;
            null === (Hx = this.live.get(xx)) || void 0 === Hx || Hx.howl.stop(xx), this.forget(xx)
          }
        }, this.handlers = {
          playSound: (xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) => {
            if (rx >= PH.length) return;
            const Sx = 0 !== (Kx & Ix.be.Loop);
            (0, GH.o)("audio") && PH[rx].startsWith("water") && (0, GH.j)("audio", `water: play ${PH[rx]} volume ${cx.toFixed(2)}${Sx?" loop":""}${Kx&Ix.be.TwoD?"":" spatial (not the local player's)"}`), Kx & Ix.be.TwoD ? this.start(rx, !1, cx, hx, Jx, Sx, pH(rx)) : this.startSpatial(rx, cx, hx, Jx, Sx, xx, Hx, Ox, tx, this.earDistSq(xx, Hx, Ox), pH(rx))
          },
          soundPos: (xx, Hx, Ox, rx) => {
            const Kx = this.core.get(rx);
            var hx;
            void 0 !== Kx && (null === (hx = this.live.get(Kx)) || void 0 === hx || hx.howl.pos(Ox, Hx, xx, Kx))
          },
          soundSet: (xx, Hx, Ox, rx) => {
            const Kx = this.core.get(xx),
              hx = void 0 === Kx ? void 0 : this.live.get(Kx);
            void 0 !== Kx && hx && (this.setRel(Kx, Hx), hx.rate = Ox, hx.howl.rate(Ox, Kx), hx.spatial && hx.howl.pannerAttr({
              refDistance: rx
            }, Kx))
          },
          soundFade: (xx, Hx, Ox, rx) => {
            const Kx = this.core.get(xx);
            void 0 !== Kx && this.fade(Kx, Hx, Ox, 0 !== (rx & Ix.Zd.StopAfter))
          },
          soundStop: xx => {
            const Hx = this.core.get(xx);
            var Ox;
            void 0 !== Hx && (null === (Ox = this.live.get(Hx)) || void 0 === Ox || Ox.howl.stop(Hx), this.forget(Hx))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new sH(((xx, Hx) => this.howl(xx, Hx)), (xx => {
          this.errors++, console.error("Audio preload failed", xx)
        }), rx)
      }
      preload(xx) {
        this.loader.preload(xx)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let xx = 0; xx < PH.length; xx++) {
          if (dH.e.has(TH[zH[xx]])) continue;
          const Hx = [];
          for (const Ox of [!1, !0]) {
            const rx = gH(xx, Ox),
              Kx = this.howls.get(rx);
            void 0 !== Kx && "loading" !== Kx.state() && Hx.push({
              key: rx,
              howl: Kx
            })
          }
          if (Hx.some((xx => {
              let {
                howl: Hx
              } = xx;
              return "loaded" === Hx.state()
            })))
            for (const {
                key: xx,
                howl: Ox
              }
              of Hx) this.howls.delete(xx), "loaded" === Ox.state() ? (0, uH.d)(Ox) : Ox.unload()
        }
      }
      onAudioEvent(xx, Hx, Ox, rx) {
        if (xx < Ix.k.PlaySound || xx > Ix.k.SoundReset) return !1;
        try {
          return (0, Ix.ne)(xx, Hx, Ox, rx, this.handlers)
        } catch (Kx) {
          return this.errors++, console.error("Audio event failed", Kx), !0
        }
      }
      applyListener(xx) {
        const Hx = 0 !== Ix.v.underwater(xx, 0);
        Hx !== this.underwater && (this.underwater = Hx, this.listener.muffle(Hx));
        const Ox = 0 !== Ix.v.waterNear(xx, 0);
        if (Ox !== this.waterNear && (this.waterNear = Ox, Ox)) try {
          for (const xx of EH([MH.d])) {
            const Hx = this.howl(xx, !1);
            "unloaded" === Hx.state() && Hx.load()
          }
        } catch (hx) {
          this.errors++, console.error("Audio preload failed", hx)
        }
        const rx = this.nextPose;
        for (let cx = 0; cx < 3; cx++) rx[2 - cx] = Ix.v.listener(xx, 0, cx), rx[5 - cx] = Ix.v.forward(xx, 0, cx), rx[8 - cx] = Ix.v.up(xx, 0, cx);
        0 === rx[3] && 0 === rx[4] && 0 === rx[5] && rx.set(this.posed ? this.pose.subarray(3) : LH, 3);
        for (let cx = 0; cx < 9; cx++)
          if (!Number.isFinite(rx[cx])) return;
        const Kx = this.pose;
        if (this.posed) {
          let xx = !0;
          for (let Hx = 0; Hx < 9 && xx; Hx++) xx = rx[Hx] === Kx[Hx];
          if (xx) return
        }
        this.listener.apply(rx) && (Kx.set(rx), this.posed = !0)
      }
      playGame(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = lH(xx);
        if (null === Jx) return nH.c;
        const tx = eH(Jx),
          Sx = Jx[1] > 1 ? Jx : null;
        if (!Ox) {
          const {
            howl: xx,
            id: Ox
          } = this.start(tx, !1, Hx, 0, 1, cx, Sx);
          return this.gameSound(xx, Ox, !1)
        }
        const Dx = Ox[0],
          ox = Ox[1] + qH,
          ix = Ox[2];
        if (!Number.isFinite(Dx) || !Number.isFinite(ox) || !Number.isFinite(ix)) return nH.c;
        let Xx;
        if (rx) {
          const xx = Dx - rx[0],
            Hx = ox - rx[1],
            Ox = ix - rx[2];
          if (Xx = xx * xx + Hx * Hx + Ox * Ox, Xx > Kx * Kx) return nH.c
        } else Xx = this.earDistSq(Dx, ox, ix);
        const Ix = this.startSpatial(tx, Hx, 0, 1, cx, Dx, ox, ix, hx, Xx, Sx);
        return Ix ? this.gameSound(Ix.howl, Ix.id, !0) : nH.c
      }
      setMaster(xx, Hx) {
        this.level = wH(xx);
        const Ox = Hx ? this.level : 0;
        if (Ox !== this.master) {
          this.master = Ox;
          for (const [xx, Hx] of this.live) Hx.fadeMs = 0, Hx.gain = Hx.rel * this.master, Hx.howl.volume(Hx.gain, xx)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Hx of [...this.core.values()]) {
          var xx;
          null === (xx = this.live.get(Hx)) || void 0 === xx || xx.howl.stop(Hx)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [xx, Hx] of [...this.live]) Hx.howl.stop(xx), this.forget(xx);
        this.core.clear()
      }
      gameSound(xx, Hx, Ox) {
        const rx = {
          stop: () => (this.live.has(Hx) && xx.stop(Hx), rx),
          fade: (xx, Ox, Kx) => {
            var hx, cx;
            const Jx = this.level > 0 ? Ox / this.level : Ox > 0 && null !== (hx = null === (cx = this.live.get(Hx)) || void 0 === cx ? void 0 : cx.rel) && void 0 !== hx ? hx : 0;
            return this.fade(Hx, Jx, Kx, !1), rx
          },
          rate: Ox => {
            const Kx = this.live.get(Hx);
            return Kx && (Kx.rate = function(xx) {
              return xx > 0 && xx < 1 / 0 ? xx : 1
            }(Ox), xx.rate(Kx.rate, Hx)), rx
          },
          getVolume: () => {
            var xx, Ox;
            return (null !== (xx = null === (Ox = this.live.get(Hx)) || void 0 === Ox ? void 0 : Ox.rel) && void 0 !== xx ? xx : 0) * this.level
          },
          getRelativeVolume: () => {
            var xx, Ox;
            return null !== (xx = null === (Ox = this.live.get(Hx)) || void 0 === Ox ? void 0 : Ox.rel) && void 0 !== xx ? xx : 0
          },
          setRelativeVolume: xx => (this.setRel(Hx, xx), rx),
          setPannerAttr: Kx => {
            if (Ox && this.live.has(Hx)) {
              const Ox = {
                ...UH,
                refDistance: IH.d
              };
              for (const [xx, Hx] of Object.entries(Kx)) "number" !== typeof Hx && "string" !== typeof Hx || (Ox[xx] = Hx);
              xx.pannerAttr({
                coneOuterAngle: Ox.coneOuterAngle
              }, Hx), xx.pannerAttr(Ox, Hx)
            }
            return rx
          },
          setPosition: Kx => (Ox && this.live.has(Hx) && Number.isFinite(Kx[0] + Kx[1] + Kx[2]) && xx.pos(Kx[2], Kx[1], Kx[0], Hx), rx)
        };
        return rx
      }
      startSpatial(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        const ox = this.howl(xx, !0);
        let ix = null;
        if (!Kx) {
          if (this.failed.has(ox)) return null;
          const Ox = zH[xx] === VH ? null : (0, QH.g)(PH[xx]),
            rx = (0, QH.e)(wH(Hx), Math.sqrt(Sx), tx);
          if (ix = new BH(Ox, rx, this.now(), ox, this.voiceHost), !this.voices.admit(ix)) return null
        }
        const Xx = this.start(xx, !0, Hx, Ox, rx, Kx, Dx);
        return ix && (ix.id = Xx.id, ix.direct = "loaded" === ox.state() && !ox._playLock), ox.pannerAttr({
          coneOuterAngle: 360
        }, Xx.id), ox.pannerAttr({
          ...UH,
          refDistance: tx
        }, Xx.id), ox.pos(Jx, cx, hx, Xx.id), !Kx && this.posed && (0, bH.i)() && (0, bH.g)(TH[zH[xx]], PH[xx], hx - this.pose[2], Jx - this.pose[0]), Xx
      }
      aliveVoice(xx) {
        const Hx = this.live.get(xx);
        if (!Hx) return;
        const Ox = Hx.howl._soundById(xx);
        if (Ox && !Ox._ended) return Hx;
        this.forget(xx)
      }
      earDistSq(xx, Hx, Ox) {
        if (!this.posed) return 0;
        const rx = xx - this.pose[2],
          Kx = Hx - this.pose[1],
          hx = Ox - this.pose[0];
        return rx * rx + Kx * Kx + hx * hx
      }
      start(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = wH(Ox),
          tx = this.howl(xx, Hx);
        "unloaded" === tx.state() && (tx.load(), null !== cx && this.loadPick(cx, Hx));
        const Sx = tx.play(uH.c),
          Dx = Jx * this.master;
        return tx.volume(Dx, Sx), this.live.set(Sx, {
          howl: tx,
          rel: Jx,
          gain: Dx,
          fadeFrom: Dx,
          fadeAt: 0,
          fadeMs: 0,
          rate: Kx,
          handle: rx,
          spatial: Hx,
          stopTimer: void 0
        }), 0 !== rx && this.core.set(rx, Sx), 1 !== Kx && tx.rate(Kx, Sx), hx && tx.loop(!0, Sx), {
          howl: tx,
          id: Sx
        }
      }
      loadPick(xx, Hx) {
        let [Ox, rx] = xx;
        for (let hx = Ox; hx < Ox + rx; hx++) {
          var Kx;
          const xx = this.howl(hx, Hx);
          "unloaded" === xx.state() && "loading" !== (null === (Kx = this.howls.get(gH(hx, !Hx))) || void 0 === Kx ? void 0 : Kx.state()) && xx.load()
        }
      }
      howl(xx, Hx) {
        const Ox = gH(xx, Hx);
        let rx = this.howls.get(Ox);
        if (!rx) {
          const Kx = this.createHowl(PH[xx], Hx);
          Kx.on("end", (xx => {
            Kx.loop(xx) || this.forget(xx)
          })), Kx.on("stop", (xx => {
            this.forget(xx)
          })), Kx.on("play", (xx => {
            this.live.has(xx) && this.started.add(xx)
          })), Kx.on("loaderror", (xx => {
            if ("loaded" !== Kx.state()) {
              this.failed.add(Kx);
              for (const [xx, Hx] of this.live) Hx.howl === Kx && this.forget(xx)
            } else "number" === typeof xx && this.forget(xx)
          })), this.howls.set(Ox, Kx), rx = Kx
        }
        return rx
      }
      setRel(xx, Hx) {
        const Ox = this.live.get(xx);
        Ox && (CH(Ox), Ox.fadeMs = 0, Ox.rel = wH(Hx), Ox.gain = Ox.rel * this.master, Ox.howl.volume(Ox.gain, xx))
      }
      fade(xx, Hx, Ox, rx) {
        const Kx = this.live.get(xx);
        if (!Kx) return;
        CH(Kx);
        const {
          howl: hx
        } = Kx, cx = this.gainNow(Kx);
        Kx.rel = wH(Hx), Kx.gain = Kx.rel * this.master;
        const Jx = Ox > 0 ? Math.min(Ox, 65535) : 0,
          tx = 0 === Jx || cx === Kx.gain;
        Kx.fadeMs = tx ? 0 : Jx, tx ? hx.volume(Kx.gain, xx) : (Kx.fadeFrom = cx, Kx.fadeAt = this.now(), hx.fade(cx, Kx.gain, Jx, xx)), rx && (tx ? hx.stop(xx) : Kx.stopTimer = setTimeout((() => {
          Kx.stopTimer = void 0, hx.stop(xx)
        }), Jx))
      }
      gainNow(xx) {
        if (xx.fadeMs > 0) {
          const Hx = (this.now() - xx.fadeAt) / xx.fadeMs;
          if (Hx < 1) return xx.fadeFrom + (xx.gain - xx.fadeFrom) * Math.max(0, Hx);
          xx.fadeMs = 0
        }
        return xx.gain
      }
      forget(xx) {
        this.started.delete(xx);
        const Hx = this.live.get(xx);
        Hx && (CH(Hx), this.live.delete(xx), 0 !== Hx.handle && this.core.get(Hx.handle) === xx && this.core.delete(Hx.handle))
      }
    }

    function gH(xx, Hx) {
      return 2 * xx + (Hx ? 1 : 0)
    }

    function CH(xx) {
      void 0 !== xx.stopTimer && (clearTimeout(xx.stopTimer), xx.stopTimer = void 0)
    }
    var kH = Ox(43340),
      yH = Ox(41508);
    class vH {
      constructor(xx, Hx, Ox, rx) {
        this.key = xx, this.model = Hx, this.host = rx, this.ji = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.jJx = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.wI = !1, this.ji = Math.max(1, Math.ceil(Ox)), this.records = new Float32Array(this.ji * oH.e), this.isDirty = new Uint8Array(this.ji), this.tail = new Uint8Array(this.ji * Ix.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(rx.cmd())
      }
      setOrigin(xx, Hx, Ox) {
        this.origin[0] = xx, this.origin[1] = Hx, this.origin[2] = Ox
      }
      markDirty(xx) {
        !this.wI && xx >= 0 && xx < this.ji && xx < Ix.qc.Max && this.oj(xx, xx + 1)
      }
      commit(xx) {
        if (this.wI) return;
        (xx = Math.min(Math.max(Math.floor(xx), 0), this.ji, Ix.qc.Max)) > this.count && this.oj(this.count, xx), this.count = xx;
        const {
          origin: Hx,
          sentOrigin: Ox,
          dirtyList: rx
        } = this, Kx = this.jJx !== xx, hx = Ox[0] !== Hx[0] || Ox[1] !== Hx[1] || Ox[2] !== Hx[2];
        if (0 === rx.length && !Kx && !hx) return;
        const cx = this.host.cmd();
        if (!cx || !this.make(cx)) return;
        const Jx = rx.length,
          {
            records: tx,
            tailView: Sx
          } = this;
        for (let Dx = 0; Dx < Jx; Dx++) {
          const xx = rx[Dx],
            Hx = xx * oH.e,
            Ox = Dx * Ix.qc.Bytes,
            Kx = 0 !== tx[Hx + oH.f] ? Ix.qc.Hidden : 0;
          Sx.setUint32(Ox, (xx | Kx) >>> 0, !0), Sx.setFloat32(Ox + 4, tx[Hx], !0), Sx.setFloat32(Ox + 8, tx[Hx + 1], !0), Sx.setFloat32(Ox + 12, tx[Hx + 2], !0)
        }
        if ((0, Ix.Ne)(cx, 0, this.key, xx, Hx, Jx, this.tailOf(Jx))) {
          for (let xx = 0; xx < Jx; xx++) this.isDirty[rx[xx]] = 0;
          rx.length = 0, this.jJx = xx, Ox[0] = Hx[0], Ox[1] = Hx[1], Ox[2] = Hx[2]
        }
      }
      grow(xx) {
        (xx = Math.ceil(xx)) <= this.ji || this.wI || (this.records = (0, yH.e)(this.records, new Float32Array(xx * oH.e)), this.isDirty = (0, yH.e)(this.isDirty, new Uint8Array(xx)), this.tail = new Uint8Array(xx * Ix.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.ji = xx)
      }
      dispose() {
        this.wI || (this.wI = !0, this.host.wI(this, this.made ? this.key : null))
      }
      make(xx) {
        if (!this.made && xx) {
          const {
            item: Hx,
            scale: Ox,
            yaw: rx
          } = this.model;
          this.made = (0, Ix.Qe)(xx, 0, this.key, Hx, Ox, rx)
        }
        return this.made
      }
      tailOf(xx) {
        const Hx = xx * Ix.qc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Hx || (this.tailCut = this.tail.subarray(0, Hx)), this.tailCut
      }
      oj(xx, Hx) {
        const {
          dirtyList: Ox,
          isDirty: rx
        } = this;
        for (let Kx = xx; Kx < Hx; Kx++) 0 === rx[Kx] && (rx[Kx] = 1, Ox.push(Kx))
      }
    }
    var xO = Ox(724),
      HO = Ox(44509);
    const OO = new TextEncoder,
      rO = new Uint8Array(0),
      KO = [0, 0, 0];
    class hO {
      constructor(xx, Hx) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: xx,
          serverId: Hx,
          owes: xx => {
            this.owing.add(xx)
          },
          settled: (xx, Hx) => {
            this.owing.delete(xx), Hx && this.live.delete(xx)
          }
        }
      }
      create(xx, Hx) {
        return Ox = xx, xO.l.includes(Ox) ? this.add({
          lifeform: Dx.p.indexOf(xx)
        }, Hx) : null;
        var Ox
      }
      createCosmetic(xx, Hx) {
        const Ox = HO.COSMETIC_MODEL_KEYS.get(xx);
        return void 0 === Ox ? null : this.add({
          attachment: Ox
        }, Hx)
      }
      add(xx, Hx) {
        const Ox = new cO(++this.keys, xx, Hx, this.host);
        return this.live.add(Ox), Ox
      }
      disposeAll() {
        for (const xx of [...this.live]) xx.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const xx = this.host.cmd();
        for (const Hx of this.owing)
          if (!Hx.sync(xx)) return
      }
    }
    class cO {
      constructor(xx, Hx, Ox, rx) {
        this.key = xx, this.source = Hx, this.scale = Ox, this.host = rx, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rO, this.perch = null, this.owed = 1, this.wI = !1, this.sync()
      }
      setPose(xx, Hx) {
        this.wI || (this.feet[0] = xx[0], this.feet[1] = xx[1], this.feet[2] = xx[2], this.yaw = Hx, this.owed |= 2, this.sync())
      }
      setVisible(xx) {
        this.wI || xx === this.visible || (this.visible = xx, this.owed |= 4, this.sync())
      }
      setClip(xx) {
        this.wI || xx === this.clip || (this.clip = xx, this.clipBytes = null === xx ? rO : OO.encode(xx), this.owed |= 16, this.sync())
      }
      setPerch(xx) {
        this.wI || (this.perch = xx, this.owed |= 32, this.sync())
      }
      dispose() {
        this.wI || (this.wI = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(xx) ? (this.host.settled(this, this.wI), !0) : (this.host.owes(this), !1)
      }
      write(xx) {
        if (!xx) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Ix.Ze)(xx, 0, this.key, this.source.lifeform, this.scale) : (0, Ix.ye)(xx, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Hx,
          perch: Ox
        } = this, rx = (2 & Hx ? Ix.Yc.Pose : 0) | (4 & Hx ? Ix.Yc.Visible : 0) | (16 & Hx ? Ix.Yc.Clip : 0) | (32 & Hx ? Ix.Yc.Perch : 0);
        if (0 !== rx) {
          var Kx, hx;
          if (!(0, Ix.We)(xx, 0, this.key, rx, this.visible ? 1 : 0, Ox ? 1 : 0, this.feet, this.yaw, Ox ? this.host.serverId(Ox.ih) : 0, null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.offset) && void 0 !== Kx ? Kx : KO, null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.yaw) && void 0 !== hx ? hx : 0, 16 & Hx ? this.clipBytes : rO)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Ix.Se)(xx, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var JO = Ox(43598);

    function tO(xx, Hx, Ox, rx) {
      return (0, JO.b)(), (0, Ix.Mf)(xx, Hx, Ox, rx)
    }
    var SO = Ox(43330),
      DO = Ox(43610);
    const oO = [0, 0, 0],
      iO = [0, 0, 0],
      XO = [0, 0, 0],
      IO = [0, 0, 0],
      jO = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      NO = [0, 0, 0],
      AO = [0, 0],
      fO = [1, 1, 1],
      TO = 1 / 3;
    const aO = iH.e;

    function PO(xx) {
      const Hx = iH.d[xx],
        Ox = Hx && iH.e[Hx.mainMultiblock];
      return Ox && {
        main: Ox,
        x: Hx.compX,
        y: Hx.compY,
        z: Hx.compZ
      }
    }

    function zO(xx) {
      if (null === xx || void 0 === xx) return Ix.bd;
      const Hx = +xx;
      return Number.isInteger(Hx) && Hx >= -2147483648 && Hx <= 2147483647 && String(Hx) === String(xx) ? Hx : Ix.bd
    }

    function WO(xx, Hx, Ox) {
      return (0, Ix.Xf)(xx, 0, Hx, null !== Ox && void 0 !== Ox ? Ox : Number.NaN)
    }
    class YO {
      constructor(xx) {
        this.deps = xx, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new hO((() => this.deps.cmd()), zO), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          wI: (xx, Hx) => {
            this.livePools.delete(xx), null !== Hx && (this.owedFrees.push(Hx), this.flushOwed())
          }
        }, this.api = xx.api, this.live = xx.live, this.chunks = xx.chunks, this.items = xx.items, this.tables = xx.tables
      }
      isLocal(xx) {
        return null !== xx && void 0 !== xx && +xx === this.api.localId
      }
      assertLocal(xx, Hx) {
        if (!this.isLocal(xx)) throw new Error(`Attempted to ${Hx} for a player that is not the local player`)
      }
      fW(xx) {
        const Hx = this.api.fW(xx);
        if (!Hx) throw new Error(`Entity ${xx} has no replicated position`);
        return Hx
      }
      checkValid(xx) {
        return !!this.deps.isSessionLive() && (null === xx || void 0 === xx || this.api.checkValid(xx))
      }
      isAlive(xx) {
        return !1 !== this.api.isAlive(xx)
      }
      getItemStat(xx, Hx, Ox) {
        return this.isLocal(xx) || null !== xx && "Player" === this.api.getEntityType(xx) ? this.tables.getItemStat(Hx, Ox) : this.tables.getDefaultItemStat(Hx, Ox)
      }
      getClientOption(xx, Hx) {
        return this.assertLocal(xx, "get a client option"), this.tables.getClientOption(Hx)
      }
      openShop(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(xx, "open shop"), cx.j.ao("showShopFromServer", {
          toggle: Hx,
          xc: Ox
        }, !0)
      }
      sendMessage(xx, Hx, Ox) {
        this.assertLocal(xx, "send a message");
        const rx = "string" === typeof Hx ? [{
          str: Hx,
          style: Ox
        }] : Hx;
        cx.j.ao("chat", {
          content: rx
        }, !0)
      }
      getEntityType(xx) {
        return this.api.getEntityType(xx)
      }
      getEntityName(xx) {
        const Hx = zO(xx);
        return Hx === Ix.bd ? void 0 : (0, kH.f)(this.api, Hx)
      }
      hasEffect(xx, Hx) {
        const Ox = zO(xx);
        return Ox !== Ix.bd && (0, kH.d)(this.api, Ox, Hx)
      }
      getMetaInfo(xx) {
        return this.tables.getMetaInfo(xx)
      }
      getPlayerDbId(xx) {
        return this.assertLocal(xx, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(xx, Hx, Ox) {
        if (!this.chunks.dataCleared(xx, Hx, Ox)) return (0, kH.b)(this.api, xx, Hx, Ox)
      }
      rA(xx, Hx, Ox, rx) {
        this.setBlockId(xx, Hx, Ox, this.tables.getItemId(rx))
      }
      setOtherEntitySetting(xx, Hx, Ox, rx) {
        if (!this.isLocal(xx)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Ix.pd, Ox)) throw new Error(`Unknown other-entity setting ${Ox}`);
        const Kx = Ix.pd[Ox],
          hx = zO(Hx);
        if (hx === Ix.bd || !this.deps.beforeWrite()) return;
        const cx = (0, Ex.f)(rx);
        if (cx.length > 16384) throw new Error(`The other-entity setting ${Ox}'s value is over 16384 bytes`);
        const Jx = this.api.memoryView(Uint8Array, this.api.scratch(), cx.length, "set_other_entity_setting's value");
        Jx && (Jx.set(cx), this.api.queries.setOtherEntitySetting(hx, Kx, cx.length))
      }
      getPositionView(xx) {
        return this.live.position(+xx)
      }
      readDrawnPosition(xx, Hx) {
        return this.api.readDrawnPosition(zO(xx), Hx)
      }
      getDrawnHeading(xx) {
        const Hx = this.drawnEntity(xx);
        if (!Hx) return null;
        if (1 === Ix.sb.headingIsDrawn(Hx, 0)) return Ix.sb.heading(Hx, 0);
        const Ox = this.api.apiView;
        return this.isLocal(xx) && 0 === (Ix.r.playerFlags(Ox, 0) & Ix.Id.FreeCam) ? Ix.r.heading(Ox, 0) : null
      }
      getDrawnEyeHeight(xx) {
        const Hx = this.drawnEntity(xx),
          Ox = Hx ? Ix.sb.eyeHeight(Hx, 0) : 0;
        return Ox > 0 ? Ox : null
      }
      drawnEntity(xx) {
        const Hx = zO(xx);
        return Hx === Ix.bd || this.api.queries.directorEntity(Hx) < Ix.sb.BYTES ? null : this.api.scratchData(Ix.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(xx) {
        const Hx = zO(xx);
        return Hx !== Ix.bd && 1 === this.api.queries.entityDrawn(Hx)
      }
      getPlayerIds() {
        return DO.f.ids()
      }
      getPlayerCosmetics(xx) {
        var Hx;
        return null !== (Hx = (0, DO.j)(xx)) && void 0 !== Hx ? Hx : null
      }
      getLocalPlayerMovement() {
        const xx = Ix.r.playerFlags(this.api.apiView, 0);
        return 0 === (xx & Ix.Id.Replay) && this.api.readDrawnPosition(this.api.localId, XO) ? {
          onGround: 0 !== (xx & Ix.Id.OnGround),
          jumpHeld: 0 !== (xx & Ix.Id.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, XH.y)(this.deps.localPhysicsType())
      }
      Vrx(xx) {
        return this.isLocal(xx) ? this.items.UJ() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var xx, Hx;
        return "Gun" === (null === (xx = this.aliveHeld()) || void 0 === xx || null === (Hx = xx.typeObj) || void 0 === Hx ? void 0 : Hx.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.UJ()
      }
      isCrosshairShown() {
        var xx, Hx;
        const Ox = (0, jH.e)(rx.b.get("crosshairGameView"), rx.b.get("crosshairShownOverride"));
        if (null !== Ox) return Ox;
        const Kx = null === (xx = this.aliveHeld()) || void 0 === xx ? void 0 : xx.typeObj,
          hx = "Gun" === (null === Kx || void 0 === Kx ? void 0 : Kx.type),
          cx = hx || !0 === (null === Kx || void 0 === Kx ? void 0 : Kx.showsAimingUi),
          Jx = 0 === (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.ZoomFirstPerson),
          tx = null !== (Hx = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Hx ? Hx : null;
        return (0, jH.j)({
          gun: hx,
          aimable: cx
        }, Jx, (0, NH.e)(), tx)
      }
      setCrosshairShown(xx) {
        rx.b.set({
          crosshairShownOverride: xx
        })
      }
      getInventoryFreeSlotCount(xx) {
        return this.isLocal(xx) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(xx) {
        return this.isLocal(xx) ? this.items.selectedSlot : null
      }
      getItemSlot(xx, Hx) {
        return this.isLocal(xx) ? this.items.slot(Hx) : null
      }
      swapInventorySlots(xx, Hx) {
        return this.items.swap(xx, Hx)
      }
      isPlayerCrouching(xx) {
        if (this.isLocal(xx)) return 0 !== (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.Crouching);
        const Hx = zO(xx);
        return Hx !== Ix.bd && 1 === this.api.queries.entityCrouching(Hx)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.WOx()
      }
      getActionRay() {
        const xx = this.api.apiView;
        for (let Hx = 0; Hx < 3; Hx++) jO.origin[Hx] = Ix.r.ROx(xx, 0, Hx), jO.direction[Hx] = Ix.r.actionDir(xx, 0, Hx);
        return jO
      }
      canModifyBlockAt(xx, Hx, Ox) {
        return 1 === this.api.queries.canModify(xx, Hx, Ox)
      }
      isSolidToPlayerBlockId(xx) {
        return this.tables.isSolidBlockId(xx) && !this.chunks.isWalkThrough(xx)
      }
      blockNameToBlockId(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(xx, Hx)
      }
      blockIdToBlockName(xx) {
        return this.tables.nameOfId(xx)
      }
      orx(xx, Hx, Ox, rx, Kx) {
        return 1 === this.api.queries.terrainBlocked(rx, xx, Hx, Ox, zO(null !== Kx && void 0 !== Kx ? Kx : null))
      }
      getChunkVersion(xx, Hx, Ox) {
        return this.chunks.version(xx, Hx, Ox)
      }
      scanBlocks(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        return this.chunks.scan(xx, Hx, Ox, rx, Kx, hx, cx, Jx)
      }
      readColumnTops(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        this.chunks.columnTops(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx)
      }
      isBlockInLoadedChunk(xx, Hx, Ox) {
        return this.chunks.isLoaded(xx, Hx, Ox)
      }
      getBlockId(xx, Hx, Ox) {
        return this.chunks.uJ(xx, Hx, Ox)
      }
      playSound(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(xx)) return null;
        const cx = this.playSoundFrom(Hx, Ox, Kx, hx);
        return 1 === rx ? cx : cx.rate(rx)
      }
      preloadSounds(xx) {
        var Hx, Ox;
        null === (Hx = (Ox = this.deps).preloadSounds) || void 0 === Hx || Hx.call(Ox, xx)
      }
      playSoundFrom(xx, Hx, Ox, rx) {
        var Kx, hx;
        const cx = this.deps.playSound;
        if (!cx) return nH.c;
        const Jx = null === Ox || void 0 === Ox ? void 0 : Ox.wx,
          tx = null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.maxHearDist) && void 0 !== Kx ? Kx : IH.c,
          Sx = null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.refDistance) && void 0 !== hx ? hx : IH.d;
        let Dx = null;
        if (Array.isArray(Jx)) oO[0] = Jx[0], oO[1] = Jx[1], oO[2] = Jx[2], Dx = oO;
        else if (void 0 !== Jx && null !== Jx) {
          const xx = zO(Jx);
          if (!this.api.isLocal(xx)) {
            if (!this.api.readPosition(xx, oO)) return nH.c;
            Dx = oO
          }
        }
        return cx(xx, Hx, Dx, Dx && this.ear(), tx, Sx, rx)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, iO)) iO[1] += qH;
        else {
          const xx = this.api.apiView;
          if (0 === Ix.r.viewProj(xx, 0, 3) && 0 === Ix.r.viewProj(xx, 0, 7) && 0 === Ix.r.viewProj(xx, 0, 11)) return null;
          for (let Hx = 0; Hx < 3; Hx++) iO[Hx] = Ix.r.eye(xx, 0, Hx)
        }
        return Number.isFinite(iO[0] + iO[1] + iO[2]) ? iO : null
      }
      setBlockId(xx, Hx, Ox, rx) {
        if (!Number.isInteger(rx) || rx < 0 || rx > 65535) throw new Error(`Invalid block id ${rx}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(xx, Hx, Ox)) return;
        const Kx = Math.floor(xx),
          hx = Math.floor(Hx),
          cx = Math.floor(Ox),
          Jx = this.predictedCells(Kx, hx, cx, rx);
        if (1 === this.api.queries.rA(Kx, hx, cx, rx)) {
          for (let xx = 0; xx < Jx.length; xx += 5) this.chunks.setOverlay(Jx[xx], Jx[xx + 1], Jx[xx + 2], Jx[xx + 3], 1 === Jx[xx + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(xx, Hx) {
        return this.deps.particles.create(xx, Hx)
      }
      playParticleEffect(xx) {
        this.deps.particles.playEffect(xx)
      }
      burstParticlePreset(xx, Hx, Ox) {
        this.deps.particles.burstPreset(xx, Hx, Ox)
      }
      createGameMesh(xx, Hx, Ox) {
        const rx = ++this.meshKeys,
          Kx = this.deps.cmd();
        if (!Kx) return rx;
        const {
          look: hx,
          colour: cx
        } = function(xx) {
          switch (xx.kind) {
            case void 0:
            case "flatEmissive":
              return xx.onTop ? {
                look: Ix.$b.FlatOnTop,
                colour: [...xx.rgb, xx.alpha]
              } : xx.opaque ? {
                look: Ix.$b.FlatOpaque,
                colour: [...xx.rgb, 1]
              } : {
                look: Ix.$b.Flat,
                colour: [...xx.rgb, xx.alpha]
              };
            case "chevronPath":
              return {
                look: Ix.$b.Chevrons, colour: [...(0, AH.b)(xx.colour), xx.alpha]
              };
            case "furnaceFire":
              return {
                look: Ix.$b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Hx), Jx = Math.floor(xx.positions.length / 3), tx = function(xx, Hx) {
          const Ox = Math.floor(xx.positions.length / 3),
            rx = xx.indices.length,
            Kx = Ox * (Hx ? 5 : 3),
            hx = new Uint8Array(4 * (Kx + rx)),
            cx = new DataView(hx.buffer);
          for (let Sx = 0; Sx < 3 * Ox; Sx++) cx.setFloat32(4 * Sx, xx.positions[Sx], !0);
          if (Hx) {
            var Jx;
            const Hx = null !== (Jx = xx.uvs) && void 0 !== Jx ? Jx : [];
            for (let xx = 0; xx < 2 * Ox; xx++) {
              var tx;
              cx.setFloat32(4 * (3 * Ox + xx), null !== (tx = Hx[xx]) && void 0 !== tx ? tx : 0, !0)
            }
          }
          for (let Sx = 0; Sx < rx; Sx++) cx.setUint32(4 * (Kx + Sx), xx.indices[Sx], !0);
          return hx
        }(xx, (0, oH.i)(Hx));
        return (0, Ix.Ge)(Kx, 0, rx, hx, cx, Ox, Jx, xx.indices.length, tx) && this.liveMeshes.add(rx), rx
      }
      setGameMesh(xx, Hx) {
        var Ox;
        const rx = this.deps.cmd();
        if (!rx) return;
        let Kx = 0;
        Hx.anchor && (Kx |= Ix.ac.Anchor, NO[0] = Hx.anchor[0], NO[1] = Hx.anchor[1], NO[2] = Hx.anchor[2]), void 0 !== Hx.visible && (Kx |= Ix.ac.Visible), Hx.uvOffset && (Kx |= Ix.ac.UvOffset, AO[0] = Hx.uvOffset[0], AO[1] = Hx.uvOffset[1]);
        const hx = null !== (Ox = Hx.visibility) && void 0 !== Ox ? Ox : 1;
        void 0 !== Hx.visibility && (Kx |= Ix.ac.Visibility), Hx.scale && (Kx |= Ix.ac.Scale, fO[0] = Hx.scale[0], fO[1] = Hx.scale[1], fO[2] = Hx.scale[2]), 0 !== Kx && (0, Ix.Ie)(rx, 0, xx, Kx, Hx.visible ? 1 : 0, NO, AO, hx, fO)
      }
      disposeGameMesh(xx) {
        const Hx = this.deps.cmd();
        Hx && !(0, Ix.He)(Hx, 0, xx) || this.liveMeshes.delete(xx)
      }
      hasPackModel(xx) {
        var Hx, Ox, rx;
        return null !== (Hx = null === (Ox = (rx = this.deps).hasPackModel) || void 0 === Ox ? void 0 : Ox.call(rx, xx)) && void 0 !== Hx && Hx
      }
      disposeGameOutput() {
        const xx = xx => {
          try {
            xx()
          } catch (Hx) {
            console.error("Error freeing client game output", Hx)
          }
        };
        for (const Hx of [...this.liveMeshes]) xx((() => {
          this.disposeGameMesh(Hx)
        }));
        for (const Hx of [...this.livePools]) xx((() => {
          Hx.dispose()
        }));
        xx((() => {
          this.mobModels.disposeAll()
        })), xx((() => {
          this.setGroundArrowStyle(null)
        })), xx((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), xx((() => {
          this.setCrosshairShown(null)
        })), xx((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), xx((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(xx, Hx) {
        const Ox = this.tables.idOf(xx.item);
        if (void 0 === Ox) return null;
        const rx = new vH(++this.poolKeys, {
          item: Ox,
          scale: xx.scale,
          yaw: xx.yaw
        }, Hx, this.poolHost);
        return this.livePools.add(rx), rx
      }
      createMobModel(xx, Hx) {
        return this.mobModels.create(xx, Hx)
      }
      createCosmeticModel(xx, Hx) {
        return this.mobModels.createCosmetic(xx, Hx)
      }
      setRouteChevrons(xx) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !xx || 0 === xx.cells.length) return;
        const Hx = `${xx.colour} ${xx.alpha}`;
        Hx !== this.routeLook && (this.routeLook = Hx, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(xx) {
          const [Hx, Ox, rx] = xx[0].pos, Kx = [], hx = [], cx = [];
          return xx.forEach(((xx, Jx) => {
            let {
              pos: tx,
              way: [Sx, Dx]
            } = xx;
            const ox = tx[0] - Hx + .5,
              ix = tx[1] - Ox + .04,
              Xx = tx[2] - rx + .5,
              [Ix, jx] = [.35 * -Dx, .35 * Sx],
              [Nx, Ax] = [Jx * TO, (Jx + 1) * TO],
              fx = Kx.length / 3;
            Kx.push(ox - .5 * Sx + Ix, ix, Xx - .5 * Dx + jx), Kx.push(ox - .5 * Sx - Ix, ix, Xx - .5 * Dx - jx), Kx.push(ox + .5 * Sx + Ix, ix, Xx + .5 * Dx + jx), Kx.push(ox + .5 * Sx - Ix, ix, Xx + .5 * Dx - jx), hx.push(0, Nx, 1, Nx, 0, Ax, 1, Ax), cx.push(fx, fx + 1, fx + 2, fx + 1, fx + 3, fx + 2)
          })), {
            positions: Kx,
            uvs: hx,
            indices: cx
          }
        }(xx.cells), {
          kind: "chevronPath",
          colour: xx.colour,
          alpha: xx.alpha
        }, xx.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(xx) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(xx, 250) / 1e3 * 1.2 * TO) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(xx) {
        this.pendingStyle = xx, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const xx = this.owedFrees;
        if (0 === xx.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Hx = this.deps.cmd();
        if (!Hx) return xx.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let Ox = 0;
        for (; Ox < xx.length && (0, Ix.Oe)(Hx, 0, xx[Ox]);) Ox++;
        xx.splice(0, Ox);
        const rx = this.pendingStyle;
        if (void 0 !== rx) {
          (rx ? (0, Ix.Yf)(Hx, 0, rx.width, rx.alpha, 1, rx.endAtSolidFace ? 1 : 0) : (0, Ix.Yf)(Hx, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Kx = this.pendingFar;
        void 0 !== Kx && (0, Ix.Uf)(Hx, 0, null !== Kx && void 0 !== Kx ? Kx : 0, null === Kx ? 1 : 0) && (this.pendingFar = void 0);
        const hx = this.pendingTurn;
        void 0 !== hx && (0, Ix.qe)(Hx, 0, hx.direction, hx.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(xx, Hx) {
        const Ox = this.deps.cmd(),
          rx = zO(xx);
        Ox && rx !== Ix.bd && (0, Ix.cg)(Ox, 0, rx, Hx)
      }
      setFacingTolerance(xx, Hx) {
        const Ox = this.deps.cmd(),
          rx = zO(xx);
        Ox && rx !== Ix.bd && WO(Ox, rx, Hx)
      }
      forEachEntity(xx) {
        const {
          api: Hx
        } = this;
        for (let Ox = 0; Ox < Hx.idStr.length; Ox++) {
          const rx = Hx.idStr[Ox];
          null === rx || Px(Hx.kinds[Ox]) || xx(rx)
        }
      }
      getEntityInfo(xx) {
        return this.deps.entityInfo.get(xx)
      }
      isEntityInteractable(xx) {
        const Hx = zO(xx);
        return Hx !== Ix.bd && 1 === this.api.queries.entityInteractable(Hx)
      }
      isLocalPlayer(xx) {
        return this.isLocal(xx)
      }
      getLineOwner(xx) {
        var Hx;
        const Ox = null === (Hx = this.deps.entityInfo.get(xx)) || void 0 === Hx ? void 0 : Hx.meshOpts;
        if (!Ox) return null;
        try {
          const {
            lineToEId: xx
          } = JSON.parse(Ox);
          return null !== xx && void 0 !== xx ? xx : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const xx = this.api.apiView;
        return IO[0] = Ix.r.eye(xx, 0, 0), IO[1] = Ix.r.eye(xx, 0, 1), IO[2] = Ix.r.eye(xx, 0, 2), IO
      }
      getCameraFar() {
        return Ix.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(xx) {
        null !== xx && (this.farSet = !0), this.pendingFar = xx, this.flushOwed()
      }
      turnCamera(xx, Hx) {
        this.writeTurn({
          direction: [xx[0], xx[1], xx[2]],
          ms: Hx
        })
      }
      writeTurn(xx) {
        const Hx = this.deps.cmd();
        this.pendingTurn = Hx && !(0, Ix.qe)(Hx, 0, xx.direction, xx.ms) ? xx : void 0
      }
      clearPickupDelay(xx) {
        const Hx = this.deps.cmd(),
          Ox = zO(xx);
        Hx && Ox !== Ix.bd && (0, Ix.re)(Hx, 0, Ox)
      }
      sendChat(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = this.deps.sendCmd();
        return null !== Ox && tO(Ox, 0, SO.c.Chat, (0, Ex.f)((0, SO.k)({
          Uc: xx,
          qc: Hx
        })))
      }
      sendCommand(xx) {
        xx.length <= 119 && this.sendChat(`/${xx}`)
      }
      predictedCells(xx, Hx, Ox, rx) {
        const Kx = this.chunks,
          hx = [],
          cx = (xx, Hx, Ox, rx, Kx) => {
            hx.push(xx, Hx, Ox, rx, this.tables.blockRootId(Kx) === this.tables.blockRootId(rx) ? 0 : 1)
          },
          Jx = Kx.uJ(xx, Hx, Ox),
          tx = PO(Jx);
        if (tx) {
          const [rx, hx, Sx] = [xx - tx.x, Hx - tx.y, Ox - tx.z], Dx = aO[Kx.uJ(rx, hx, Sx)], ox = null === Dx || void 0 === Dx ? void 0 : Dx.positions.some((xx => xx.id === Jx && xx.x === tx.x && xx.y === tx.y && xx.z === tx.z));
          for (const xx of (ox && Dx ? Dx : tx.main).positions) Kx.uJ(rx + xx.x, hx + xx.y, Sx + xx.z) === xx.id && cx(rx + xx.x, hx + xx.y, Sx + xx.z, 0, xx.id)
        }
        const Sx = PO(rx);
        if (Sx)
          for (const ox of Sx.main.positions) {
            const [rx, hx, Jx] = [xx + ox.x - Sx.x, Hx + ox.y - Sx.y, Ox + ox.z - Sx.z];
            cx(rx, hx, Jx, ox.id, Kx.uJ(rx, hx, Jx))
          } else cx(xx, Hx, Ox, rx, Jx);
        const Dx = this.tables;
        if ((0 !== Dx.attachedTopOf(Jx) || 0 !== Dx.attachedTopOf(rx)) && Kx.isLoaded(xx, Hx + 1, Ox)) {
          let tx = Kx.uJ(xx, Hx + 1, Ox);
          for (let rx = 0; rx < hx.length; rx += 5) hx[rx] === xx && hx[rx + 1] === Hx + 1 && hx[rx + 2] === Ox && (tx = hx[rx + 3]);
          const Sx = this.attachedTopWrite(Jx, rx, tx);
          void 0 !== Sx && cx(xx, Hx + 1, Ox, Sx, tx)
        }
        return hx
      }
      attachedTopWrite(xx, Hx, Ox) {
        const rx = this.tables,
          Kx = rx.attachedTopOf(xx),
          hx = rx.attachedTopOf(Hx),
          cx = 0 !== Kx && 0 !== Ox && rx.blockRootId(Ox) === rx.blockRootId(Kx);
        return 0 !== Kx && 0 !== hx && rx.blockRootId(xx) === rx.blockRootId(Hx) ? cx && Ox !== hx ? hx : void 0 : 0 === hx || !cx && 0 !== Ox ? cx ? 0 : void 0 : hx
      }
    }
    const FO = Ix.jc + Ix.nc * Ix.xc.BYTES,
      uO = 2147483647,
      dO = new TextDecoder,
      GO = new TextEncoder,
      bO = Object.freeze({
        MJ: 0,
        Xt: null,
        amountAddedToSlot: 0
      }),
      MO = new Proxy({}, {
        get: () => () => Ix.ld
      });

    function QO(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 65535
    }

    function mO(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }
    class sO {
      constructor(xx) {
        this.deps = xx, this.zx = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Ix.nc), this.ids = new Uint16Array(Ix.nc), this.amounts = new Uint16Array(Ix.nc), this.attrRead = new Float64Array(Ix.nc).fill(-1), this.stale = new Uint16Array(Ix.nc), this.staleVersion = new Uint32Array(Ix.nc), this.instances = new Uint32Array(Ix.nc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(xx) {
        var Hx;
        return Number.isInteger(xx) && xx >= 0 && xx < this.len && 0 !== this.ids[xx] && null !== (Hx = this.facades[xx]) && void 0 !== Hx ? Hx : null
      }
      UJ() {
        return this.slot(this.selected)
      }
      playerItems() {
        const xx = [];
        for (let Hx = 0; Hx < Math.min(Ix.vd, this.len); Hx++) xx.push(this.slot(Hx));
        return xx
      }
      freeSlots() {
        let xx = 0;
        for (let Hx = 0; Hx < Math.min(Ix.vd - Ix.f, this.len); Hx++) 0 === this.ids[Hx] && xx++;
        return xx
      }
      amountOf(xx) {
        let Hx = 0;
        for (let rx = 0; rx < Math.min(Ix.vd, this.len); rx++) {
          const Kx = this.slot(rx);
          var Ox;
          if ((null === Kx || void 0 === Kx ? void 0 : Kx.name) === xx) Hx += null !== (Ox = Kx.amount) && void 0 !== Ox ? Ox : 1
        }
        return Hx
      }
      instance(xx) {
        var Hx;
        return null !== (Hx = this.instances[xx]) && void 0 !== Hx ? Hx : 0
      }
      watch(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      touch() {
        this.version++
      }
      flush(xx) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Ox of [...this.listeners]) try {
            Ox()
          } catch (Hx) {
            xx(Hx)
          }
        }
      }
      chestOpened(xx, Hx, Ox) {
        this.zx[0] = xx, this.zx[1] = Hx, this.zx[2] = Ox, this.version++
      }
      refresh() {
        const xx = this.deps.api.apiView,
          Hx = Ix.r.inventoryViewPtr(xx, 0),
          Ox = Ix.r.inventoryVersion(xx, 0),
          rx = Ix.r.selectedSlot(xx, 0);
        rx !== this.selected && (this.selected = rx, this.version++);
        const Kx = Ix.r.slotIcon(xx, 0);
        if (Kx !== this.slotIconId && (this.slotIconId = Kx, this.iconChanged = !0), Hx === this.viewPtr && Ox === this.viewVersion) return;
        this.viewPtr = Hx, this.viewVersion = Ox;
        const hx = this.deps.api.memoryData(Hx, FO, 4, "the inventory view"),
          cx = hx ? Math.min(hx.getUint32(0, !0), Ix.nc) : 0;
        cx !== this.len && (this.len = cx, this.version++);
        let Jx = 0;
        for (let tx = 0; tx < Ix.nc; tx++) {
          const xx = Ix.jc + tx * Ix.xc.BYTES,
            Hx = null !== hx && tx < cx ? Ix.xc.item(hx, xx) : 0;
          if (0 === Hx || null === hx) {
            0 !== this.ids[tx] && (this.ids[tx] = 0, this.attrRead[tx] = -1, this.instances[tx]++, this.version++);
            continue
          }
          const Ox = Ix.xc.amount(hx, xx),
            rx = Ix.xc.attrVersion(hx, xx);
          Hx === this.ids[tx] && Ox === this.amounts[tx] || this.fill(tx, Hx, Ox), rx !== this.attrRead[tx] && (this.stale[Jx] = tx, this.staleVersion[Jx] = rx, Jx++)
        }
        Jx > 0 && this.fetchAttributes(Jx)
      }
      fill(xx, Hx, Ox) {
        const {
          tables: rx
        } = this.deps, Kx = Hx !== this.ids[xx];
        let hx = this.facades[xx];
        hx || (hx = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[xx] = hx), Kx && (hx.name = rx.nameOfId(Hx), hx.typeObj = rx.itemType(Hx), hx.attributes = {
          customAttributes: {}
        }, this.attrRead[xx] = -1, this.instances[xx]++), hx.amount = 0 === Ox ? null : Ox, this.ids[xx] = Hx, this.amounts[xx] = Ox, this.version++
      }
      fetchAttributes(xx) {
        const {
          api: Hx,
          onError: Ox
        } = this.deps, rx = Hx.memoryView(Uint16Array, Hx.scratch(), xx, "item_attributes_batch's slots");
        if (!rx) return void this.markRead(xx);
        rx.set(this.stale.subarray(0, xx));
        const Kx = Hx.queries.itemAttributesBatch(xx),
          hx = 4294967295 === Kx ? null : Hx.memoryData(Hx.scratch(), Kx, 4, "item_attributes_batch's answer");
        if (!hx) return void this.markRead(xx);
        const cx = new Uint8Array(hx.buffer, hx.byteOffset, Kx);
        for (let tx = 0; tx + 8 <= Kx;) {
          const xx = hx.getUint16(tx, !0),
            Hx = hx.getUint32(tx + 4, !0),
            rx = cx.subarray(tx + 8, tx + 8 + Hx);
          tx += 8 + (0, ix.le)(Hx);
          const Kx = this.facades[xx];
          if (Kx && 0 !== this.ids[xx] && 0 !== Hx) {
            try {
              Kx.attributes = JSON.parse(dO.decode(rx))
            } catch (Jx) {
              Ox(Jx)
            }
            this.version++
          }
        }
        this.markRead(xx)
      }
      markRead(xx) {
        for (let Hx = 0; Hx < xx; Hx++) this.attrRead[this.stale[Hx]] = this.staleVersion[Hx]
      }
      swap(xx, Hx) {
        return QO(xx) && QO(Hx) && this.settle(this.queries().invSwap(xx, Hx))
      }
      move(xx, Hx, Ox) {
        return QO(xx) && QO(Hx) && mO(Ox) && this.settle(this.queries().invMove(xx, Hx, Ox))
      }
      quickMove(xx, Hx, Ox, rx) {
        var Kx, hx;
        if (!QO(xx) || !QO(Hx) || !QO(Ox) || null !== rx && !mO(rx)) return null;
        const cx = this.queries().invQuickMove(xx, Hx, Ox, null === rx ? -1 : Math.min(rx, uO)),
          Jx = cx === Ix.ld ? Ix.Mb : null !== (Kx = null === (hx = this.extras()) || void 0 === hx ? void 0 : hx[1]) && void 0 !== Kx ? Kx : Ix.Mb;
        return this.settle(cx), Jx === Ix.Mb ? null : Jx
      }
      remove(xx, Hx, Ox) {
        return QO(xx) && mO(Hx) && this.settle(this.queries().invRemove(xx, Hx, Ox ? 1 : 0))
      }
      selectSlot(xx) {
        return QO(xx) && this.settle(this.queries().selectSlot(xx))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(xx, Hx, Ox) {
        if (!QO(xx) || !Number.isInteger(Hx)) return !1;
        const [rx, Kx, hx] = Ox;
        return this.settle(this.queries().invEnchant(xx, Hx, Math.floor(rx), Math.floor(Kx), Math.floor(hx)))
      }
      craft(xx, Hx, Ox) {
        let rx;
        try {
          rx = this.deps.tables.getItemId(xx)
        } catch {
          return bO
        }
        if (!QO(Hx) || null !== Ox && (Number.isNaN(Ox) || Ox < 0)) return bO;
        const Kx = null === Ox || Ox > uO ? -1 : Math.floor(Ox),
          hx = this.queries().craft(rx, Hx, Kx);
        let cx = bO;
        const Jx = hx === Ix.ld ? null : this.extras();
        if (Jx) {
          const [xx, Hx, Ox] = Jx;
          cx = {
            MJ: xx,
            Xt: Hx === Ix.Mb ? null : Hx,
            amountAddedToSlot: Ox
          }
        }
        return this.settle(hx), cx
      }
      salvage(xx, Hx, Ox) {
        let rx;
        try {
          rx = this.deps.tables.getItemId(Hx)
        } catch {
          return !1
        }
        return QO(xx) && Number.isInteger(Ox) && this.settle(this.queries().salvage(xx, rx, Math.max(Math.min(Ox, uO), -uO)))
      }
      craftingView(xx, Hx, Ox) {
        var rx;
        if (this.stopped) return null;
        const {
          api: Kx,
          onError: hx
        } = this.deps, cx = xx ? GO.encode(xx) : null;
        if (null !== cx) {
          if (cx.length > 1024) return hx(new Error(`The crafting station ${xx}'s name is over 1024 bytes`)), null;
          const Hx = Kx.memoryView(Uint8Array, Kx.scratch(), cx.length, "crafting_view's station");
          if (!Hx) return null;
          Hx.set(cx)
        }
        const Jx = QO(Hx) && QO(Ox),
          tx = Kx.queries.craftingView(null !== (rx = null === cx || void 0 === cx ? void 0 : cx.length) && void 0 !== rx ? rx : 0, Jx ? Hx : 0, Jx ? Ox : 0);
        return tx < Ix.hb.BYTES ? (Kx.reportCorruption(`crafting_view's answer of ${tx} bytes`), null) : Kx.memoryData(Kx.scratch(), tx, 1, "crafting_view's answer")
      }
      queries() {
        var xx, Hx;
        return !1 === (null === (xx = (Hx = this.deps).beforeOp) || void 0 === xx ? void 0 : xx.call(Hx)) ? (this.stopped = !0, MO) : this.deps.api.queries
      }
      extras() {
        const {
          api: xx
        } = this.deps;
        return xx.memoryView(Uint32Array, xx.scratch(), 3, "a sync query's extra words")
      }
      settle(xx) {
        if (xx === Ix.id)(0, JO.b)();
        else if (xx !== Ix.ld) {
          const Hx = this.deps.cmd();
          Hx && function(xx, Hx, Ox) {
            return (0, JO.b)(), (0, Ix.lg)(xx, Hx, Ox)
          }(Hx, 0, xx) || this.deps.onError(new Error(`Sync op ${xx}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), xx !== Ix.ld
      }
    }
    const nO = 1 / .6,
      lO = [0, 1, 0],
      eO = [0, 0, 0],
      pO = new Uint8Array(0),
      EO = 1.2 * fH.i.zA,
      RO = new TextEncoder,
      UO = [0, 0, 0],
      qO = [0, 0, 0],
      LO = new Map;

    function VO(xx) {
      let Hx = LO.get(xx);
      return Hx || (LO.size >= 64 && LO.clear(), Hx = RO.encode(`{"emitRate":${xx}}`), LO.set(xx, Hx)), Hx
    }

    function wO(xx) {
      return Number.isFinite(xx) && xx > 0 ? xx : 0
    }

    function BO(xx, Hx) {
      for (let Ox = 0; Ox < 3; Ox++) {
        const rx = Math.abs(Hx[Ox]);
        UO[Ox] = xx[Ox] - rx, qO[Ox] = 2 * rx
      }
      return Number.isFinite(UO[0] + UO[1] + UO[2] + qO[0] + qO[1] + qO[2])
    }

    function ZO(xx, Hx) {
      return "pos1" === xx || "pos2" === xx ? void 0 : Hx
    }

    function gO(xx, Hx, Ox) {
      return xx.length > Ix.Fd.MaxOpts ? (Ox(new Error(`${Hx}'s particle opts are over ${Ix.Fd.MaxOpts} bytes of JSON`)), null) : xx
    }
    const CO = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class kO {
      constructor(xx) {
        this.deps = xx, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(xx, Hx) {
        var Ox;
        const rx = this.sink(),
          Kx = null !== (Ox = Hx.half) && void 0 !== Ox ? Ox : eO;
        if (!rx || this.live >= Ix.Fd.MaxLiveKeys || this.nextKey > Ix.Fd.MaxKey || !BO(Hx.pos, Kx)) return CO;
        const hx = this.nextKey,
          cx = gO(function(xx) {
            var Hx, Ox, rx;
            const Kx = JSON.stringify({
              texture: "string" === typeof xx.texture ? xx.texture : "smokePuff",
              ji: xx.ji,
              minLifeTime: xx.minLifeTime,
              maxLifeTime: xx.maxLifeTime,
              minSize: xx.minSize,
              maxSize: xx.maxSize,
              minEmitPower: xx.minEmitPower,
              maxEmitPower: xx.maxEmitPower,
              emitRate: wO(xx.emitRate),
              gravity: null !== (Hx = xx.gravity) && void 0 !== Hx ? Hx : eO,
              dir1: null !== (Ox = xx.dir1) && void 0 !== Ox ? Ox : lO,
              dir2: null !== (rx = xx.dir2) && void 0 !== rx ? rx : lO,
              colorGradients: xx.colorGradients,
              blendMode: xx.blendMode
            });
            return RO.encode(Kx)
          }(xx), "createParticles", this.deps.onError);
        return cx && (0, Ix.jf)(rx, 0, hx, 0, Ix.Fd.PresetNone, 0, UO, qO, cx) ? (this.nextKey++, this.live++, this.started = !0, new yO(this, this.session, hx, xx, Kx)) : CO
      }
      playEffect(xx) {
        const Hx = this.sink(),
          {
            pos1: Ox,
            pos2: rx
          } = xx;
        if (!Hx || !Ox || !rx) return;
        for (let hx = 0; hx < 3; hx++) UO[hx] = Math.min(Ox[hx], rx[hx]), qO[hx] = Math.abs(rx[hx] - Ox[hx]);
        if (!Number.isFinite(UO[0] + UO[1] + UO[2] + qO[0] + qO[1] + qO[2])) return;
        const Kx = gO(RO.encode(JSON.stringify(xx, ZO)), "playParticleEffect", this.deps.onError);
        Kx && (0, Ix.df)(Hx, 0, 0, Ix.Fd.PresetNone, Ix.Fd.HasBox, 0, UO, qO, Kx)
      }
      burstPreset(xx, Hx, Ox) {
        const rx = this.sink(),
          Kx = Math.min(Math.floor(Ox), Ix.Fd.MaxBurst);
        if (!rx || !Object.hasOwn(Ix.cc, xx) || !(Kx > 0)) return;
        const hx = EO;
        for (let cx = 0; cx < 3; cx++) UO[cx] = Hx[cx] - hx / 2, qO[cx] = hx;
        Number.isFinite(UO[0] + UO[1] + UO[2]) && (0, Ix.df)(rx, 0, 0, Ix.cc[xx], Ix.Fd.HasBox, Kx, UO, qO, pO)
      }
      sessionEnded() {
        this.session++;
        const xx = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !xx || (0, Ix.lf)(xx, 0)
      }
      sinkFor(xx) {
        return xx === this.session ? this.deps.cmd() : null
      }
      stop(xx, Hx) {
        const Ox = this.sinkFor(xx);
        Ox && (0, Ix.mf)(Ox, 0, Hx) && this.live--
      }
    }
    class yO {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.owner = xx, this.session = Hx, this.key = Ox, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Kx[0]), Math.abs(Kx[1]), Math.abs(Kx[2])], this.rate = wO(rx.emitRate), this.emitted = this.rate > 0;
        const hx = rx.maxLifeTime * nO * 1e3 + 250;
        this.stopDelayMs = hx >= 0 ? Math.min(hx, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(xx, Hx) {
        const Ox = this.sink();
        if (Ox) {
          if (Hx)
            for (let xx = 0; xx < 3; xx++) this.half[xx] = Math.abs(Hx[xx]);
          BO(xx, this.half) && (0, Ix.of)(Ox, 0, this.key, Ix.Fd.HasBox, UO, qO, pO)
        }
      }
      setEmitRate(xx) {
        const Hx = this.sink(),
          Ox = wO(xx);
        Hx && Ox !== this.rate && (0, Ix.of)(Hx, 0, this.key, 0, eO, eO, VO(Ox)) && (this.rate = Ox, this.emitted ||= Ox > 0)
      }
      emit(xx) {
        const Hx = this.sink(),
          Ox = Math.min(Math.floor(xx), Ix.Fd.MaxBurst);
        Hx && Ox > 0 && (0, Ix.df)(Hx, 0, this.key, Ix.Fd.PresetNone, 0, Ox, eO, eO, pO) && (this.emitted = !0)
      }
      emitPoints(xx, Hx, Ox) {
        const rx = this.sink(),
          Kx = Math.min(Math.floor(Ox), Ix.Fd.MaxPoints, Math.floor(Hx.length / 4));
        if (!rx || !(Kx > 0) || !Number.isFinite(xx[0] + xx[1] + xx[2])) return;
        const hx = new Uint8Array(Hx.buffer, Hx.byteOffset, Kx * Ix.Fd.PointBytes);
        (0, Ix.ff)(rx, 0, this.key, Kx, xx, hx) && (this.emitted = !0)
      }
      setDirections(xx, Hx) {
        const Ox = this.sink();
        if (!Ox || !Number.isFinite(xx[0] + xx[1] + xx[2] + Hx[0] + Hx[1] + Hx[2])) return;
        const rx = RO.encode(JSON.stringify({
          dir1: [xx[0], xx[1], xx[2]],
          dir2: [Hx[0], Hx[1], Hx[2]]
        }));
        (0, Ix.of)(Ox, 0, this.key, 0, eO, eO, rx)
      }
      stop() {
        const xx = this.sink();
        this.stopped = !0, xx && (this.emitted ? (this.rate > 0 && (0, Ix.of)(xx, 0, this.key, 0, eO, eO, VO(0)), setTimeout((() => {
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
    const vO = xO.p,
      xr = new TextDecoder;

    function Hr(xx, Hx) {
      const {
        serverIds: Ox,
        kinds: rx
      } = xx;
      let Kx = 0;
      for (let hx = 0; hx < Ox.length; hx++) {
        const xx = Ox[hx];
        if (xx !== Ix.bd && !Px(rx[hx])) {
          if (Kx === Hx.length) {
            const xx = new Int32Array(Math.max(64, 2 * Kx));
            xx.set(Hx), Hx = xx
          }
          Hx[Kx++] = xx
        }
      }
      return {
        ids: Hx,
        count: Kx
      }
    }

    function Or(xx, Hx) {
      return xx.length >= Hx ? xx : new Int32Array(Math.max(Hx, 2 * xx.length))
    }

    function rr(xx, Hx, Ox, rx) {
      for (let Kx = 0; Kx < Ox; Kx += 4096) {
        const hx = Math.min(4096, Ox - Kx),
          cx = xx.memoryView(Int32Array, xx.scratch(), hx, "entity_info_batch's ids");
        if (!cx) return !1;
        cx.set(Hx.subarray(Kx, Kx + hx));
        const Jx = xx.queries.entityInfoBatch(hx),
          tx = 4294967295 === Jx ? null : xx.memoryData(xx.scratch(), Jx, 4, "entity_info_batch's records");
        if (!tx) return !1;
        for (let xx = 0; xx + Ix.Ub.BYTES <= Jx;) {
          const Hx = Ix.Ub.len(tx, xx);
          rx(Ix.Ub.serverId(tx, xx), Kr(tx, xx, Hx)), xx += Ix.Ub.BYTES + (0, ix.le)(Hx)
        }
      }
      return !0
    }

    function Kr(xx, Hx, Ox) {
      var rx, Kx, hx;
      const cx = Ix.Ub.kind(xx, Hx),
        Jx = 0 === cx ? null : zx(cx);
      if (null === Jx) return null;
      const tx = Ix.Ub.variation(xx, Hx),
        Sx = Ix.Ub.pose(xx, Hx),
        Dx = Ix.Ub.meta(xx, Hx),
        ox = Ix.Ub.mesh(xx, Hx),
        ix = 0 !== (Ix.Ub.flags(xx, Hx) & Ix.Sb.HasOpts),
        Xx = vO[Jx];
      return Object.freeze({
        type: Jx,
        variation: tx === Ix.hd ? void 0 : null !== (rx = null !== (Kx = null === Xx || void 0 === Xx ? void 0 : Xx[tx]) && void 0 !== Kx ? Kx : null === Xx || void 0 === Xx ? void 0 : Xx[0]) && void 0 !== rx ? rx : "default",
        pose: Sx === Ix.gc ? void 0 : null !== (hx = Ix.Gb[Sx]) && void 0 !== hx ? hx : Ix.Gb[0],
        metaInfo: Dx === Ix.gc ? void 0 : Ix.Vc[Dx],
        meshKind: ox === Ix.gc ? void 0 : Ix.Uc[ox],
        meshOpts: ix ? xr.decode(new Uint8Array(xx.buffer, xx.byteOffset + Hx + Ix.Ub.BYTES, Ox)) : void 0
      })
    }
    const hr = 1,
      cr = 2;
    class Jr {
      constructor(xx) {
        this.deps = xx, this.wanted = 0, this.UJ = !1, this.refused = !1
      }
      get on() {
        return this.UJ
      }
      want(xx, Hx) {
        this.wanted = Hx ? this.wanted | xx : this.wanted & ~xx;
        const Ox = 0 !== this.wanted;
        if (Ox === this.UJ) return;
        const rx = this.deps.cmd();
        null !== rx ? (0, Ix.rg)(rx, 0, Ox ? 1 : 0) ? (this.UJ = Ox, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.UJ = !1
      }
    }
    class tr {
      constructor(xx) {
        this.deps = xx, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(xx) {
        var Hx;
        return this.complete || this.fill(), null !== (Hx = this.entries.get("string" === typeof xx ? xx : String(xx))) && void 0 !== Hx ? Hx : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(xx) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const xx = new Int32Array(2 * this.pending.length);
            xx.set(this.pending), this.pending = xx
          }
          this.pending[this.pendingCount++] = xx
        }
      }
      removed(xx) {
        this.entries.size > 0 && this.entries.delete(String(xx))
      }
      refresh() {
        const xx = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (xx > 0 && this.complete) {
          const {
            api: Hx
          } = this.deps;
          let Ox = 0;
          const rx = this.ids = Or(this.ids, xx);
          for (let Kx = 0; Kx < xx; Kx++) {
            const xx = this.pending[Kx],
              hx = Hx.indexById.get(xx);
            void 0 === hx || Px(Hx.kinds[hx]) ? this.entries.delete(String(xx)) : rx[Ox++] = xx
          }
          Ox > 0 && !this.batch(rx, Ox) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(hr, !1)
      }
      fill() {
        const {
          api: xx
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: xx
          } = this.deps, Hx = xx.on;
          xx.want(hr, !0), !Hx && xx.on && (this.refill = this.midFrame)
        }
        const {
          ids: Hx,
          count: Ox
        } = Hr(xx, this.ids);
        this.ids = Hx, Ox > 0 && !this.batch(Hx, Ox) && (this.refill = !0)
      }
      batch(xx, Hx) {
        return rr(this.deps.api, xx, Hx, ((xx, Hx) => {
          null === Hx ? this.entries.delete(String(xx)) : this.entries.set(String(xx), Hx)
        }))
      }
    }
    var Sr = Ox(5964);

    function Dr(xx) {
      if ("message" !== xx.type || xx.Uc !== Sr.dc.NewClientOptions || xx.payloadKind !== ix.ac.Msgpack) return null;
      const Hx = (0, Ex.b)(xx.payload);
      if (null === Hx || "object" !== typeof Hx || Array.isArray(Hx)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Hx
    }
    var or = Ox(1419),
      ir = Ox(39073);

    function Xr(xx, Hx, Ox, rx, Kx, hx, Jx) {
      var tx, Sx, Dx;
      switch (xx) {
        case Ix.ee.ToggleMenu: {
          const xx = Ix.K[Hx];
          cx.j.ao("toggleMenu", void 0 === xx ? "inventory" : `inventory|${xx}`);
          break
        }
        case Ix.ee.EditBoard:
          cx.j.ao("EditBoard", {
            pos: 0 === Hx ? null : Ox
          });
          break;
        case Ix.ee.EditCodeBlock:
        case Ix.ee.ViewCodeBlock:
          cx.j.ao("EditCodeBlock", {
            pos: Ox,
            canChangePos: xx === Ix.ee.EditCodeBlock
          });
          break;
        case Ix.ee.EditCustomLobbyBlock:
          cx.j.ao("EditCustomLobbyBlock", {
            pos: Ox
          });
          break;
        case Ix.ee.OpenIronChest:
          cx.j.ao("OpenIronChest", {
            pos: Ox
          });
          break;
        case Ix.ee.EditNameTag:
          cx.j.ao("EditNameTag", null !== (tx = null === (Sx = Kx.UJ()) || void 0 === Sx || null === (Dx = Sx.attributes.customAttributes) || void 0 === Dx ? void 0 : Dx.text) && void 0 !== tx ? tx : "");
          break;
        case Ix.ee.EditBook: {
          var ox, ix, jx;
          const xx = null === (ox = Kx.UJ()) || void 0 === ox ? void 0 : ox.attributes;
          cx.j.ao("EditBook", {
            pages: (0, or.W)(null === xx || void 0 === xx || null === (ix = xx.customAttributes) || void 0 === ix ? void 0 : ix.pages),
            title: null !== (jx = null === xx || void 0 === xx ? void 0 : xx.customDisplayName) && void 0 !== jx ? jx : "Title",
            isPublished: !(null === xx || void 0 === xx || !xx.customDescription)
          });
          break
        }
        case Ix.ee.CantChangeBlock:
          ! function(xx, Hx) {
            const Ox = Hx.getClientOption("cantChangeError"),
              rx = Hx.getClientOption(xx ? "cantBuildError" : "cantBreakError"),
              Kx = xx ? Ox : rx;
            (Hx.getClientOption("canChange") || Kx || "You cannot modify this block" !== Ox) && cx.j.ao("showBottomMessage", {
              message: rx || Ox,
              type: "Error"
            })
          }(1 === Hx, hx);
          break;
        case Ix.ee.MiddleBarStart:
          cx.j.ao("middleScreenBarInitiate", {
            duration: rx,
            Vh: 1 === Ox[0],
            horizBarRemOffset: Hx
          });
          break;
        case Ix.ee.MiddleBarStop:
          cx.j.ao("middleScreenBarRemove");
          break;
        case Ix.ee.Hitmarker:
          cx.j.ao("localGunHitmarker", {
            qh: 1 === Hx
          });
          break;
        case Ix.ee.ShotsLeft:
          cx.j.ao("localPlayerNewShotsLeft", rx);
          break;
        case Ix.ee.AimingOverlay:
          cx.j.ao("aimingOverlay", 3 === (3 & Hx) ? "sniper" : "none");
          break;
        case Ix.ee.BottomMessage:
          cx.j.ao("showBottomMessage", JSON.parse(Jx()));
          break;
        case Ix.ee.Crosshair:
          Kx.inaccuracy = (0, Rx.f)(rx), (0, ir.d)().crosshairAccuracy(Kx.inaccuracy);
          break;
        case Ix.ee.ChargeStage:
          break;
        case Ix.ee.EmoteWheelClose:
          cx.j.ao("requestEmoteWheelClose");
          break;
        case Ix.ee.BlockMined:
          cx.j.ao("localBlockMined");
          break;
        default:
          throw new Xx.b(`UiEvent of no kind: what ${xx}`)
      }
    }
    var Ir = Ox(40349),
      jr = Ox(35978),
      Nr = Ox(2346),
      Ar = Ox(39157),
      fr = Ox(35985),
      Tr = Ox(5939);
    const ar = 10,
      Pr = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      zr = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Wr = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Yr(xx, Hx) {
      let Ox, rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const hx = () => (Ox = (0, Nr.s)(Ox, Hx()), Ox);
      return {
        current: hx,
        watch(Hx) {
          const Ox = () => {
              Hx(hx())
            },
            cx = [xx.watch(Ox)];
          return null !== rx && cx.push((0, Nr.v)((xx => {
            xx.some(rx) && Ox()
          }))), null !== Kx && cx.push(Kx(Ox)), () => {
            for (const xx of cx) xx()
          }
        }
      }
    }

    function Fr(xx) {
      return xx && {
        name: xx.name,
        amount: xx.amount,
        attributes: xx.attributes
      }
    }
    const ur = new WeakMap;

    function dr(xx) {
      let Hx = ur.get(xx);
      return void 0 === Hx && (Hx = (0, fr.creativeItemIds)().map((Hx => ({
        name: xx.nameOfId(Hx),
        amount: xx.isStackableId(Hx) ? 1 : null,
        attributes: (0, Ir.d)("Gun" === (0, fr.itemTypeOf)(Hx) ? {
          type: "Gun",
          clipSize: (0, fr.clipSizeOf)(Hx)
        } : void 0)
      }))), ur.set(xx, Hx)), Hx
    }

    function Gr(xx, Hx, Ox, rx) {
      const Kx = Hx => (xx.flush(rx), Hx),
        hx = Ox => {
          var rx, Kx, hx, cx, Jx, tx, Sx;
          const Dx = xx.slot(Ox);
          if (!Dx) return null;
          const {
            rootName: ox,
            metaStr: ix
          } = Hx.getMetaInfo(Dx.name);
          return {
            name: Dx.name,
            amount: Dx.amount,
            attributes: Dx.attributes,
            instance: xx.instance(Ox),
            displayName: null !== (rx = Dx.attributes.customDisplayName) && void 0 !== rx ? rx : Hx.getDisplayName(ox),
            requiresAmmo: "RequiresAmmo" === ix,
            clipSize: null !== (Kx = null !== (hx = null === (cx = Dx.attributes.customAttributes) || void 0 === cx || null === (Jx = cx.gunStats) || void 0 === Jx ? void 0 : Jx.clipSize) && void 0 !== hx ? hx : null === (tx = Hx.getGunStats(ox)) || void 0 === tx ? void 0 : tx.clipSize) && void 0 !== Kx ? Kx : null === (Sx = Dx.typeObj) || void 0 === Sx ? void 0 : Sx.clipSize
          }
        },
        Jx = function(xx, Hx) {
          let Ox = null,
            rx = {
              focus: null,
              recipes: [],
              detail: null
            },
            Kx = -1;
          const hx = new Set;
          return {
            read() {
              var hx, cx;
              if (null === Ox) return null !== rx.focus && (rx = {
                ...rx,
                focus: null
              }), rx;
              if (rx.focus === Ox && Kx === xx.changes) return rx;
              if (Kx = xx.changes, 0 === xx.length) return rx = {
                focus: Ox,
                recipes: [],
                detail: null
              }, rx;
              let Jx = 0;
              if (null !== Ox.recipe) try {
                Jx = Hx.getItemId(Ox.recipe.name)
              } catch {}
              const tx = xx.craftingView(Ox.station, Jx, null !== (hx = null === (cx = Ox.recipe) || void 0 === cx ? void 0 : cx.bJ) && void 0 !== hx ? hx : 0);
              return rx = null === tx ? {
                focus: Ox,
                recipes: [],
                detail: null
              } : function(xx, Hx, Ox) {
                let rx = Ix.hb.BYTES;
                const Kx = [];
                for (let Dx = Ix.hb.recipes(xx, 0); Dx > 0; Dx--) {
                  const Ox = Ix._.flags(xx, rx),
                    hx = {
                      name: Hx.nameOfId(Ix._.item(xx, rx)),
                      bJ: Ix._.recipe(xx, rx),
                      requires: [],
                      produces: Ix._.produces(xx, rx),
                      haveIngredients: 0 !== (Ox & Ix.Z.HaveIngredients),
                      listed: 0 !== (Ox & Ix.Z.Listed)
                    };
                  let cx = Ix._.requires(xx, rx);
                  for (rx += Ix._.BYTES; cx > 0; cx--) {
                    const Ox = Ix.bb.items(xx, rx);
                    hx.requires.push({
                      items: Qr(xx, rx + Ix.bb.BYTES, Ox, Hx),
                      amt: Ix.bb.amount(xx, rx)
                    }), rx += Ix.bb.BYTES + 2 * Ox
                  }
                  Kx.push(hx)
                }
                const hx = Ix.hb.flags(xx, 0);
                if (null === Ox.recipe || 0 === (hx & Ix.fb.Detail)) return {
                  focus: Ox,
                  recipes: Kx,
                  detail: null
                };
                const cx = {},
                  Jx = {};
                for (let Dx = Ix.hb.ingredients(xx, 0); Dx > 0; Dx--) {
                  const Ox = Ix.Y.item(xx, rx),
                    Kx = Ix.Y.from(xx, rx),
                    hx = Ix.Y.amount(xx, rx);
                  rx += Ix.Y.BYTES;
                  const tx = Kx === Ix.G ? null : Qr(xx, rx, Kx, Hx);
                  if (null !== tx && (rx += 2 * Kx), 0 === Ox) continue;
                  const Sx = Hx.nameOfId(Ox);
                  cx[Sx] = hx, null !== tx && (Jx[Sx] = tx)
                }
                const {
                  name: tx,
                  bJ: Sx
                } = Ox.recipe;
                return {
                  focus: Ox,
                  recipes: Kx,
                  detail: {
                    name: tx,
                    bJ: Sx,
                    craftAllTimes: Ix.hb.craftAllTimes(xx, 0),
                    roomForOne: 0 !== (hx & Ix.fb.RoomForOne),
                    resultStackable: Boolean(Hx.getItemStat(tx, "stackable")),
                    amounts: cx,
                    ingredientsCraftedFrom: Jx
                  }
                }
              }(tx, Hx, Ox), rx
            },
            setFocus(xx) {
              Ox = xx;
              for (const Hx of [...hx]) Hx()
            },
            watchFocus: xx => (hx.add(xx), () => {
              hx.delete(xx)
            })
          }
        }(xx, Hx);
      return {
        states: {
          inventory: Yr(xx, (() => {
            const Ox = xx.length;
            if (0 === Ox) return Pr;
            const rx = [];
            for (let Hx = 0; Hx < Ix.vd; Hx++) rx.push(Fr(xx.slot(Hx)));
            const Kx = xx.slotIcon,
              hx = rx[xx.selectedSlot];
            0 !== Kx && hx && (rx[xx.selectedSlot] = {
              ...hx,
              icon: Hx.nameOfId(Kx)
            });
            const cx = !0 === Hx.getClientOption("creative");
            let Jx = [],
              tx = null;
            if (Ox > Ix.vd) {
              for (let Hx = Ix.vd; Hx < Ox; Hx++) Jx.push(Fr(xx.slot(Hx)));
              tx = {
                type: null,
                pos: [...xx.zx],
                numSlots: Ox - Ix.vd,
                ironChest: null
              }
            } else cx && (Jx = dr(Hx));
            return {
              player: rx,
              chestOrCreative: Jx,
              chest: tx,
              creative: cx,
              selectedSlot: xx.selectedSlot,
              freeSlots: xx.freeSlots()
            }
          }), (0, Nr.n)("creative")),
          hotbar: Yr(xx, (() => {
            if (0 === xx.length) return zr;
            const Hx = [];
            for (let xx = 0; xx < ar; xx++) Hx.push(hx(xx));
            return {
              items: Hx,
              ammo: xx.amountOf("Ammo"),
              selectedSlot: xx.selectedSlot
            }
          }), (0, Nr.j)("DisplayName", "GunStats")),
          crafting: Yr(xx, Jx.read, null, Jx.watchFocus),
          heldItemAim: Yr(xx, (() => {
            var Hx;
            if (!Ox()) return Wr;
            const rx = null === (Hx = xx.UJ()) || void 0 === Hx ? void 0 : Hx.typeObj,
              Kx = "Gun" === (null === rx || void 0 === rx ? void 0 : rx.type);
            return {
              gun: Kx,
              aimable: Kx || !0 === (null === rx || void 0 === rx ? void 0 : rx.showsAimingUi),
              chargeName: "Chargeable" === (null === rx || void 0 === rx ? void 0 : rx.type) ? rx.name : null
            }
          }), null, (xx => function(xx, Hx) {
            let Ox = xx();
            return (0, Tr.r)((() => {
              const rx = xx();
              rx !== Ox && (Ox = rx, Hx(rx))
            }))
          }(Ox, xx)))
        },
        events: {
          hotbarSlotRequested: (0, Nr.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Nr.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Nr.d)("numkeyPressed"),
          inventoryDropRequested: (0, Nr.d)("DropInvenItem"),
          chestToggled: (0, Nr.d)("chestToggleFromServer"),
          chestRefreshed: (0, Nr.d)("chestRefreshedFromServer", Mr),
          inventorySynced: (0, Nr.d)("syncedInvenFromServer", Mr),
          enchantingTableOpened: (0, Nr.d)("enchantingTable", (xx => {
            let {
              position: Ox,
              uJ: rx
            } = xx;
            return {
              position: [...Ox],
              blockName: Hx.getMetaInfo(rx).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Hx) {
            xx.selectSlot(Hx), xx.flush(rx)
          },
          removeInventoryItem(Hx) {
            let {
              slot: Ox,
              amount: rx,
              drop: hx
            } = Hx;
            return Kx(xx.remove(Ox, rx, hx))
          },
          swapInventorySlots(Hx) {
            let {
              a: Ox,
              b: rx
            } = Hx;
            return Kx(xx.swap(Ox, rx))
          },
          moveInventoryItem(Hx) {
            let {
              from: Ox,
              to: rx,
              amount: hx
            } = Hx;
            return Kx(xx.move(Ox, rx, hx))
          },
          quickMoveInventoryItem(Hx) {
            let {
              slot: Ox,
              start: rx,
              end: hx,
              amount: cx
            } = Hx;
            return Kx(xx.quickMove(Ox, rx, hx, cx))
          },
          closeChest() {
            xx.closeChest(), xx.flush(rx), cx.j.ao("chestClosedByPlayer")
          },
          focusCrafting(xx) {
            Jx.setFocus(xx)
          },
          craftRecipe(Hx) {
            let {
              name: Ox,
              bJ: rx,
              times: hx
            } = Hx;
            return Kx(xx.craft(Ox, rx, hx))
          },
          salvageItem(Hx) {
            let {
              slot: Ox,
              name: rx,
              amount: hx
            } = Hx;
            return Kx(xx.salvage(Ox, rx, hx))
          },
          enchantItem(Hx) {
            let {
              slot: Ox,
              level: rx,
              tablePos: Kx
            } = Hx;
            xx.enchant(Ox, rx, Kx)
          }
        },
        queries: {
          enchantingOffer(Ox) {
            let {
              slot: rx,
              blockName: Kx
            } = Ox;
            return function(xx, Hx, Ox, rx) {
              const Kx = xx.slot(Ox);
              if (!Kx || !Hx.getClientOption("canCraft") || !(0, jr.t)(rx) || (0, jr.p)(Kx.attributes)) return br;
              const hx = (0, fr.enchantmentPerksOf)(Hx.getItemId(Kx.name));
              if (0 === hx.length) return br;
              const cx = [];
              for (let Jx = 0; Jx < Ar.h; Jx++) {
                const {
                  commonProb: xx,
                  uncommonProb: Hx,
                  rareProb: Ox,
                  epicProb: Kx,
                  legendaryProb: hx,
                  level: tx
                } = (0, jr.d)(rx, Jx);
                cx.push({
                  level: tx,
                  odds: [xx, Hx, Ox, Kx, hx].map((xx => 100 * xx))
                })
              }
              return {
                perks: [...hx],
                options: cx
              }
            }(xx, Hx, rx, Kx)
          }
        }
      }
    }
    const br = Object.freeze({
      perks: [],
      options: []
    });

    function Mr() {
      return null
    }

    function Qr(xx, Hx, Ox, rx) {
      const Kx = [];
      for (let hx = 0; hx < Ox; hx++) {
        const Ox = xx.getUint16(Hx + 2 * hx, !0);
        0 !== Ox && Kx.push(rx.nameOfId(Ox))
      }
      return Kx
    }
    class mr {
      constructor(xx) {
        this.api = xx, this.positions = new Map, this.targeted = {
          zxx: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          GN: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(xx) {
        let Hx = this.positions.get(xx);
        return Hx || (this.api.checkValid(xx) || this.api.isLocal(xx) ? (Hx = [NaN, NaN, NaN], this.api.readPosition(xx, Hx), this.positions.set(xx, Hx), Hx) : null)
      }
      WOx() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Hx, Ox] of this.positions) this.api.readPosition(Hx, Ox) || this.api.checkValid(Hx) || this.api.isLocal(Hx) || this.positions.delete(Hx);
        const xx = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Ix.r.playerFlags(xx, 0) & Ix.Id.Breaking) && Ix.r.breakingProgress(xx, 0) >= 0, this.isBreaking)
          for (let Hx = 0; Hx < 3; Hx++) this.breaking[Hx] = Ix.r.breakingPos(xx, 0, Hx)
      }
      refreshTarget() {
        const xx = this.api.apiView,
          Hx = Ix.r.targetBlockId(xx, 0);
        if (this.hasTarget = Hx !== Ix.fd, this.hasTarget) {
          const Ox = this.targeted;
          Ox.zxx = Hx;
          for (let Hx = 0; Hx < 3; Hx++) Ox.position[Hx] = Ix.r.targetBlock(xx, 0, Hx), Ox.normal[Hx] = Ix.r.targetNormal(xx, 0, Hx), Ox.GN[Hx] = Ix.r.targetAdjacent(xx, 0, Hx)
        }
      }
      despawned(xx) {
        const Hx = this.positions.get(xx);
        Hx && !this.api.isLocal(xx) && (Hx.fill(NaN), this.positions.delete(xx))
      }
    }
    var sr = Ox(43362),
      nr = Ox(43349),
      lr = Ox(38729),
      er = Ox(38840);
    const pr = 1,
      Er = 2;
    class Rr {
      constructor() {
        this.game = new er.h, this.client = new er.h, this.UJ = 0, this.movesFly = null
      }
      setGame(xx) {
        if (null === xx || "object" !== typeof xx) return !1;
        const {
          key: Hx,
          value: Ox
        } = xx;
        return "string" === typeof Hx && (this.game.setBooleanType(Hx, Boolean(Ox)), !0)
      }
      setClient(xx, Hx) {
        this.client.setBooleanType(xx, Hx)
      }
      clearGame() {
        this.game = new er.h, this.movesFly = null
      }
      setMovesFly(xx) {
        this.movesFly = xx
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? pr : 0) | (this.client._getTotalBooleanVal() ? Er : 0)
      }
      write(xx) {
        const Hx = this.perms(),
          {
            movesFly: Ox
          } = this;
        if (Hx === this.UJ && null === Ox) return !0;
        let rx = Ix.Yb.Keep;
        return null !== Ox && (rx = Ox ? Ix.Yb.On : Ix.Yb.Off), !(!xx || !(0, Ix.Be)(xx, 0, rx, Hx, Ox ? 1 : 0)) && (this.UJ = Hx, this.movesFly = null, !0)
      }
    }
    var Ur = Ox(43512);
    class qr {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = xx, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Jx.c,
          get y() {
            return Hx()
          }
        }
      }
      get hasView() {
        const xx = this.api.apiView,
          Hx = Ix.r.viewProj;
        return 0 !== Hx(xx, 0, 3) || 0 !== Hx(xx, 0, 7) || 0 !== Hx(xx, 0, 11) || 0 !== Hx(xx, 0, 15)
      }
      get cameraPosition() {
        const xx = this.api.apiView,
          {
            eye: Hx
          } = this;
        for (let Ox = 0; Ox < 3; Ox++) Hx[Ox] = Ix.r.eye(xx, 0, Ox);
        return Hx
      }
      get cameraDirection() {
        const xx = this.api.apiView,
          Hx = Ix.r.viewProj,
          Ox = Hx(xx, 0, 3),
          rx = Hx(xx, 0, 7),
          Kx = Hx(xx, 0, 11),
          hx = Math.hypot(Ox, rx, Kx),
          {
            forward: cx
          } = this;
        return hx > 0 && (cx[0] = Ox / hx, cx[1] = rx / hx, cx[2] = Kx / hx), cx
      }
      get cameraHeading() {
        return Ix.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Ix.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Ix.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Ix.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(xx) {
        return this.screenPos(xx, !0)
      }
      screenPos(xx, Hx) {
        this.clip(xx, Hx);
        const {
          clipX: Ox,
          clipY: rx,
          clipW: Kx
        } = this;
        if (Kx > 0) {
          const xx = Ox / Kx * 50,
            Hx = -rx / Kx * 50;
          return Math.abs(xx) <= this.screenBandPct.x && Math.abs(Hx) <= this.screenBandPct.y ? {
            x: 50 + xx,
            y: 50 + Hx
          } : this.clampToBand(xx, Hx)
        }
        const hx = this.cameraPosition,
          cx = Math.hypot(xx[0] - hx[0], xx[1] - hx[1], xx[2] - hx[2]),
          Jx = this.api.apiView,
          tx = Ix.r.viewProj,
          Sx = cx > 0 ? Ox / cx : 0,
          Dx = cx > 0 ? -rx / cx : 0,
          ox = Math.hypot(tx(Jx, 0, 1), tx(Jx, 0, 5), tx(Jx, 0, 9)),
          ix = Sx / Math.hypot(tx(Jx, 0, 0), tx(Jx, 0, 4), tx(Jx, 0, 8)),
          Xx = Dx / ox,
          jx = !(Math.abs(ix) >= .001 || Math.abs(Xx) >= .001);
        return this.clampToBand(Sx, jx ? -(ox || 1) : Dx)
      }
      projectDirectionToScreenPos(xx) {
        if (!this.hasView) return;
        const Hx = this.cameraPosition,
          Ox = this.along;
        for (let rx = 0; rx < 3; rx++) Ox[rx] = Hx[rx] + 10 * xx[rx];
        return this.screenPos(Ox, !1)
      }
      projectWorldPosToViewport(xx) {
        this.clip(xx, !0);
        const {
          clipX: Hx,
          clipY: Ox,
          clipW: rx
        } = this;
        return rx > 0 ? {
          x: 50 + Hx / rx * 50,
          y: 50 - Ox / rx * 50
        } : null
      }
      clip(xx, Hx) {
        Hx && (0, Ur.d)();
        const Ox = this.api.apiView,
          rx = xx[0] - Ix.r.origin(Ox, 0, 0),
          Kx = xx[1] - Ix.r.origin(Ox, 0, 1),
          hx = xx[2] - Ix.r.origin(Ox, 0, 2),
          cx = Ix.r.viewProj;
        this.clipX = cx(Ox, 0, 0) * rx + cx(Ox, 0, 4) * Kx + cx(Ox, 0, 8) * hx + cx(Ox, 0, 12), this.clipY = cx(Ox, 0, 1) * rx + cx(Ox, 0, 5) * Kx + cx(Ox, 0, 9) * hx + cx(Ox, 0, 13), this.clipW = cx(Ox, 0, 3) * rx + cx(Ox, 0, 7) * Kx + cx(Ox, 0, 11) * hx + cx(Ox, 0, 15)
      }
      clampToBand(xx, Hx) {
        return (0, Jx.f)(xx, Hx, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Lr = Ox(5978);
    const Vr = new TextEncoder,
      wr = new Uint8Array(Ix.M * Ix.L);
    class Br {
      constructor() {
        this.buttons = [], this.UJ = !0
      }
      set(xx) {
        this.buttons = xx, this.UJ = !1
      }
      attached() {
        this.UJ = 0 === this.buttons.length
      }
      write(xx) {
        if (this.UJ) return;
        const Hx = new Uint8Array(Ix.M),
          Ox = new Uint8Array(Ix.M);
        let rx = 0,
          Kx = 0;
        for (const {
            id: hx,
            keycode: cx
          }
          of this.buttons) {
          if (rx === Ix.M) break;
          const {
            read: xx,
            written: Jx
          } = Vr.encodeInto(hx, wr.subarray(Kx, Kx + Ix.L));
          if (xx < hx.length) continue;
          const tx = Lr.j[cx];
          Hx[rx] = "number" === typeof tx ? tx : 0, Ox[rx] = Jx, rx++, Kx += Jx
        }
        this.UJ = (0, Ix.oe)(xx, 0, rx, Hx, Ox, wr.subarray(0, Kx))
      }
    }

    function Zr(xx, Hx, Ox) {
      const rx = Vr.encode(Hx);
      return rx.length <= Ix.L && function(xx, Hx, Ox, rx) {
        return (0, JO.b)(), (0, Ix.sf)(xx, Hx, Ox, rx)
      }(xx, 0, Ox ? 1 : 0, rx)
    }
    var gr = Ox(41616);
    const Cr = new TextDecoder,
      kr = new TextEncoder,
      yr = new Uint8Array(0),
      vr = [0, 0, 0],
      xK = {
        off: Ix.Ld.Off,
        key: Ix.Ld.Key,
        touch: Ix.Ld.Touch
      };
    class HK {
      constructor(xx) {
        var Hx;
        this.options = xx, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Br, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ux.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Rr, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.bo = xx => {
          if ((0, Xx.j)(xx)) throw xx;
          this.onError(xx)
        }, this.api = xx.api, this.tables = xx.tables, this.onError = null !== (Hx = xx.onError) && void 0 !== Hx ? Hx : xx => {
          console.error("Error in client game callback", xx)
        }, this.renderFrame = new qr(this.api, xx.screenBandY), this.live = new mr(this.api), this.chunks = new DH(this.api.memory, (() => this.api.apiView)), this.items = new sO({
          api: this.api,
          tables: xx.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: xx.beforeOp
        });
        const Ox = () => this.stopped() ? null : this.cmd,
          rx = () => this.sessionLive;
        this.entityInfoWatch = new Jr({
          cmd: Ox,
          onError: this.onError
        }), this.entityInfo = new tr({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: rx
        }), this.particles = new kO({
          cmd: Ox,
          isSessionLive: rx,
          onError: this.onError
        }), this.clientApi = new YO({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: xx.tables,
          cmd: Ox,
          sendCmd: () => this.sendCmd(),
          isSessionLive: rx,
          beforeWrite: () => {
            var Hx;
            if (this.stopped()) return !1;
            const Ox = this.generation;
            return !1 !== (null === (Hx = xx.beforeWrite) || void 0 === Hx ? void 0 : Hx.call(xx)) && Ox === this.generation
          },
          playerDbId: () => {
            const xx = this.session;
            if (null === xx) throw new Error("No game session has started, so the local player has no DB id");
            return xx.playerDbId
          },
          playSound: xx.playSound,
          preloadSounds: xx.preloadSounds,
          hasPackModel: xx.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Zx({
          api: this.api,
          reportError: Hx => {
            var Ox;
            this.bo(Hx), null === (Ox = xx.reportCameraFault) || void 0 === Ox || Ox.call(xx, Hx)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: xx.cameraScreen,
          showFacing: xx.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Gr(this.items, this.tables, (() => this.localPlayerAlive()), this.bo), this.itemSources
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
      clickCodeBlock(xx) {
        const Hx = this.sessionLive ? this.sendCmd() : null;
        return null !== Hx && (Ox = Hx, rx = 0, Kx = xx[0], hx = xx[1], cx = xx[2], (0, JO.b)(), (0, Ix.ue)(Ox, rx, Kx, hx, cx));
        var Ox, rx, Kx, hx, cx
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(xx) {
        const Hx = this.liveCmd();
        return null === Hx ? (this.pendingZoom = xx, !1) : (this.pendingZoom = null, (0, Ix.jg)(Hx, 0, xx, 1))
      }
      bR(xx) {
        const Hx = this.stopped() ? null : this.cmd;
        return null !== Hx && (0, Ix.gg)(Hx, 0, xx ? 1 : 0)
      }
      respawn() {
        const xx = this.sessionLive ? this.sendCmd() : null;
        return null !== xx && (Hx = xx, Ox = 0, (0, JO.b)(), (0, Ix.Ff)(Hx, Ox));
        var Hx, Ox
      }
      bindCustomButtonKeys(xx) {
        this.customButtons.set(xx)
      }
      pressCustomButton(xx, Hx) {
        const Ox = this.sessionLive ? this.sendCmd() : null;
        return null !== Ox && Zr(Ox, xx, Hx)
      }
      padMove(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this.liveCmd();
        return null !== cx && (0, Ix.af)(cx, 0, xx, Hx, Ox, rx, Kx, hx)
      }
      thirdPersonFor(xx) {
        const Hx = this.liveCmd();
        return null !== Hx && (0, Ix.ng)(Hx, 0, null !== xx && void 0 !== xx ? xx : 1 / 0)
      }
      send(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== rx && tO(rx, Ox ? ix.Zc : 0, xx, (0, Ex.f)(Hx))
      }
      socketAttached(xx) {
        this.openSocket = xx, this.socketLeftSinceAttach = !1
      }
      socketDetached(xx) {
        this.openSocket === xx && (this.openSocket = 0)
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
      attach(xx) {
        const Hx = () => xx.isStopped;
        this.stopped = Hx, this.cmd = xx.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Ox = this.api.apiView;
        this.overflowGen = Ix.r.eventOverflowGen(Ox, 0), this.resyncOwed = 0 !== Ix.r.eventOverflowMask(Ox, 0), xx.setGameHost(this), xx.setEventWalker((xx => {
          this.api.walk(xx, this, Hx)
        }))
      }
      watchPromptPick(xx) {
        this.promptWatch = xx, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : OK(Ix.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Ix.uc.None : Ix.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Ix.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === xx || xx >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, xx, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(xx) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(xx)
      }
      netEvent(xx) {
        "connection" === xx.type ? xx.phase === ix.A.Activated && xx.conn !== this.activeConn && xx.conn > this.closedThrough ? (this.endSession(), this.activeConn = xx.conn, this.endGameGrants(), this.dropGameCamera()) : xx.phase !== ix.A.Left && xx.phase !== ix.A.Closed || xx.conn !== this.activeConn ? xx.phase === ix.A.Resumed && 0 !== this.activeConn && xx.conn > this.closedThrough && (this.activeConn = xx.conn) : this.closeGame() : xx.conn === this.activeConn && 0 !== xx.conn && (xx.Uc === nr.t ? this.gunHit(xx.payload) : xx.Uc === Sr.dc.EditItemCraftingRecipes || xx.Uc === nr.R ? this.items.touch() : (this.serverOptions(xx), this.gameMessage(xx)));
        const Hx = this.options.onNetEvent;
        Hx && this.guard((() => {
          Hx(xx)
        }))
      }
      serverOptions(xx) {
        const Hx = this.options.serverOptions,
          Ox = Hx ? this.decoded(Dr, xx) : null;
        if (Hx && Ox) {
          this.guard((() => {
            Hx.applyNewClientOptions(Ox)
          }));
          const xx = Ox.holdThirdPerson;
          void 0 !== xx && (this.thirdPersonWanted = xx, this.writeOwedThirdPerson())
        }
      }
      gameMessage(xx) {
        let Hx = null;
        try {
          Hx = function(xx) {
            if ("message" !== xx.type || xx.Uc !== Sr.dc.GameCodeMessage || xx.payloadKind !== ix.ac.Msgpack) return null;
            const Hx = (0, Ex.b)(xx.payload);
            if (null === Hx || "object" !== typeof Hx || "string" !== typeof Hx.messageType) throw new Error("GameCodeMessage without a messageType");
            return Hx
          }(xx)
        } catch (Ox) {
          this.sessionLive && this.onError(Ox)
        }
        if (Hx) {
          const {
            messageType: xx,
            data: Ox
          } = Hx;
          if ((0, Mx.h)(xx)) return void this.guard((() => {
            (0, Mx.e)(xx, Ox)
          }));
          "freeCamPerms" === xx && this.freeCam.setGame(Ox) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Hx => {
            Hx.onReceivedMessageFromServer(xx, Ox)
          }))
        }
      }
      decoded(xx, Hx) {
        try {
          return xx(Hx)
        } catch (Ox) {
          return this.onError(Ox), null
        }
      }
      setClientFreeCameraGrant(xx, Hx) {
        this.freeCam.setClient(xx, Hx), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(xx) {
        this.freeCam.setMovesFly(xx), this.writeFreeCam()
      }
      setBlockHighlight(xx) {
        this.highlight = xx, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const xx = this.thirdPersonWanted;
        xx !== this.thirdPersonHeld && this.thirdPersonFor(xx ? void 0 : 0) && (this.thirdPersonHeld = xx)
      }
      writeOwedHighlight() {
        const xx = this.liveCmd();
        if (null === xx || !this.highlightOwed) return;
        const Hx = this.highlight;
        this.highlightOwed = null === Hx ? !(0, Ix.Je)(xx, 0, vr, vr, 0) : !(0, Ix.Je)(xx, 0, Hx.pos, Hx.normal, 1)
      }
      localPlayerBound(xx) {
        var Hx, Ox;
        if (0 === this.activeConn || this.sessionLive && xx === this.boundId) return;
        const rx = this.sessionLive;
        let Kx, hx, cx, Jx;
        this.endSession(), rx && this.restartGameCamera();
        try {
          var tx;
          this.session = null;
          const xx = this.options.sessionInfo(this.activeConn);
          if (this.session = xx, !xx) return;
          Kx = xx.gameNameWithVariation, hx = null !== (tx = (0, dx.Sb)(Kx)) && void 0 !== tx ? tx : void 0, cx = (0, Gx.v)(xx.lobbyName), Jx = (0, Gx.I)(xx.lobbyName)
        } catch (fx) {
          return void this.onError(fx)
        }
        const Sx = {
          localPlayerId: String(xx)
        };
        let Dx = {},
          ox = [];
        try {
          var ix, Xx;
          Dx = null !== (ix = null === (Xx = this.options.gameFactory((0, dx.Yb)(Kx))) || void 0 === Xx ? void 0 : Xx(Jx, cx, hx, Sx)) && void 0 !== ix ? ix : {}
        } catch (fx) {
          this.bo(fx)
        }
        try {
          var Ix, jx;
          ox = (0, bx.c)(null === (Ix = (jx = this.options).defaultPlugins) || void 0 === Ix ? void 0 : Ix.call(jx, Jx, cx, hx, Sx), Dx.plugins)
        } catch (fx) {
          this.bo(fx)
        }
        const Nx = [Dx, ...ox];
        this.owners = Nx, this.tickers = Nx.filter((xx => void 0 !== xx.xi)), this.renderers = Nx.filter((xx => void 0 !== xx.onAfterRender)), this.receivers = Nx.filter((xx => void 0 !== xx.onReceivedMessageFromServer)), this.writeAltVeto(Nx), this.writeHooks(Nx), this.writePublicLobby(Jx), this.writeLocalDbId(null !== (Hx = null === (Ox = this.session) || void 0 === Ox ? void 0 : Ox.playerDbId) && void 0 !== Hx ? Hx : null), this.boundId = xx, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Nx, (xx => {
          var Hx;
          null === (Hx = xx.onCreate) || void 0 === Hx || Hx.call(xx, this.clientApi)
        }));
        const Ax = this.generation;
        setTimeout((() => {
          Ax === this.generation && !0 === this.tables.getClientOption("creative") && dr(this.tables)
        }), 0)
      }
      chunkSlot(xx, Hx, Ox, rx, Kx, hx) {
        this.chunks.apply(xx, Hx, Ox, rx, Kx, hx)
      }
      entityAdded(xx) {
        var Hx;
        this.entityInfo.stale(xx), null === (Hx = this.options.replayEntities) || void 0 === Hx || Hx.entityAdded(xx)
      }
      entityInfoChanged(xx) {
        var Hx;
        this.entityInfo.stale(xx), null === (Hx = this.options.replayEntities) || void 0 === Hx || Hx.entityInfoChanged(xx)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const xx = performance.now();
          this.round(this.tickers, rK), (0, Tr.c)(performance.now() - xx)
        }
      }
      afterWalk(xx) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Hx = this.options.replayEntities;
        Hx && this.guard((() => {
          this.entityInfoWatch.want(cr, Hx.wantsWatch), Hx.flush(this.entityInfoWatch.on)
        }));
        const Ox = this.api.apiView,
          rx = Ix.r.frameMs(Ox, 0);
        lr.m.frame(rx, Ix.r.heading(Ox, 0), Ix.r.pitch(Ox, 0), lr.h[xx]);
        const Kx = (0, Tr.j)(xx, rx);
        if (null !== Kx) {
          const xx = this.renderFrame;
          this.guard((() => {
            (0, ir.d)().turnDamageIndicators(xx.cameraHeading), (0, ir.d)().turnSoundCues(xx.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Kx)
          })), this.round(this.renderers, (Hx => {
            Hx.onAfterRender(Kx, xx)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Kx)
        } catch (cx) {
          this.bo(cx)
        }
        this.showZoom(), this.items.flush(this.bo), this.writePromptWatch(), this.writeCustomButtons();
        const hx = this.ticks;
        this.ticks = 0, (0, Tr.h)(hx, xx, Kx, this.bo)
      }
      entityRemoved(xx) {
        this.live.despawned(xx), this.entityInfo.removed(xx)
      }
      ackEventOverflow() {
        const xx = this.api.apiView,
          Hx = Ix.r.eventOverflowGen(xx, 0),
          Ox = Hx - this.overflowGen >>> 0;
        if (0 === Ox && !this.resyncOwed) return;
        this.overflowGen = Hx;
        const rx = Ix.r.eventOverflowMask(xx, 0),
          Kx = this.cmd;
        0 === rx || null === Kx || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Ix.Ae)(Kx, 0, rx);
        const hx = this.options.onEventOverflow;
        0 !== Ox && hx && this.guard((() => {
          hx(rx, Ox)
        }))
      }
      gameCall(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        if (xx === Ix.fc.Director) try {
          return this.scriptedCamera.call(Hx, Ox, rx, Kx, hx, cx)
        } catch (Sx) {
          return this.bo(Sx), Ix.lb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return xx === Ix.fc.AltVeto ? Ix.g.Allow : 0;
        try {
          return this.callGames(xx, Hx, Ox, rx, Kx, hx, cx, Jx)
        } catch (Sx) {
          throw (0, Xx.j)(Sx) && (this.fault = Sx), Sx
        }
      }
      takeFault() {
        const xx = this.fault;
        return this.fault = void 0, xx
      }
      callGames(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: tx
        } = this.options, Sx = String(this.boundId);
        switch (xx) {
          case Ix.fc.AltVeto:
          case Ix.fc.AltAction: {
            const Jx = 0 !== cx,
              [Dx, ox, ix] = Jx ? [Hx, Ox, rx] : [void 0, void 0, void 0],
              Xx = Jx ? tx.nameOfId(Kx) : "Air",
              jx = OK(hx);
            if (xx === Ix.fc.AltAction) return this.first((xx => {
              var Hx;
              return null === (Hx = xx.onPlayerAltAction) || void 0 === Hx ? void 0 : Hx.call(xx, Sx, Dx, ox, ix, Xx, jx)
            })), 0;
            const Nx = this.first((xx => {
              var Hx;
              return null === (Hx = xx.onPlayerAttemptAltAction) || void 0 === Hx ? void 0 : Hx.call(xx, Sx, Dx, ox, ix, Xx, jx)
            }));
            return "preventAction" === Nx ? Ix.g.Prevent : "preventPlacement" === Nx ? Ix.g.PreventPlacement : Ix.g.Allow
          }
          case Ix.fc.Click: {
            const xx = Jx,
              Dx = 0 !== (xx & Ix.S.Alt),
              ox = 0 !== (xx & Ix.S.HasPos),
              ix = ox ? tx.nameOfId(Kx) : "Air",
              [Xx, jx, Nx] = ox ? [Hx, Ox, rx] : [null, null, null],
              Ax = OK(hx),
              fx = 0 !== (xx & Ix.S.Up),
              Tx = OK(cx);
            if (0 === (xx & Ix.S.AttackOnly) && this.first((xx => {
                var Hx, Ox;
                return fx ? null === (Hx = xx.onPlayerClickUp) || void 0 === Hx ? void 0 : Hx.call(xx, Sx, Dx, Xx, jx, Nx, ix, Ax) : null === (Ox = xx.onPlayerClick) || void 0 === Ox ? void 0 : Ox.call(xx, Sx, Dx, Xx, jx, Nx, ix, Ax)
              })), !fx && !Dx && null !== Tx) {
              const xx = this.clientApi.getPositionView(Tx),
                Hx = xx ? [xx[0], xx[1], xx[2]] : [0, 0, 0];
              this.first((xx => {
                var Ox;
                return null === (Ox = xx.onPlayerAttackEntity) || void 0 === Ox ? void 0 : Ox.call(xx, Sx, Tx, Hx)
              }))
            }
            return 0
          }
          case Ix.fc.ChangeBlock: {
            const xx = tx.nameOfId(Kx),
              cx = tx.nameOfId(hx);
            return this.first((Kx => {
              var hx;
              return null === (hx = Kx.onPlayerChangeBlock) || void 0 === hx ? void 0 : hx.call(Kx, Sx, Hx, Ox, rx, xx, cx)
            })), 0
          }
          case Ix.fc.DropItem: {
            const xx = tx.nameOfId(Hx);
            return this.first((Hx => {
              var Kx;
              return null === (Kx = Hx.onPlayerDropItem) || void 0 === Kx ? void 0 : Kx.call(Hx, Sx, xx, Ox, rx)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${xx}`)), 0
        }
      }
      changeBlockFail(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = Kx === Ix.$c ? null : Cr.decode(this.api.eventBytes(hx, Math.min(Kx, cx)));
        this.failures.push({
          Nr: [xx, Hx, Ox],
          Ar: rx,
          Tr: Jx
        })
      }
      changeBlockFailEnd() {
        const xx = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Hx => {
          var Ox;
          null === (Ox = Hx.onChangeBlockFail) || void 0 === Ox || Ox.call(Hx, xx)
        })), this.ao("blockChangeRefused", null), this.ao("EditBoard", {
          pos: null
        }), this.ao("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(xx, Hx, Ox, rx, Kx, hx) {
        xx === Ix.zc.ChestOpened ? this.items.chestOpened(Ox, rx, Kx) : xx !== Ix.zc.Synced && xx !== Ix.zc.ChestClosed && xx !== Ix.zc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(xx, Hx, Ox, rx) {
            switch (xx) {
              case Ix.zc.Synced:
                cx.j.ao("syncedInvenFromServer");
                break;
              case Ix.zc.ChestOpened:
              case Ix.zc.ChestClosed:
                cx.j.ao("chestToggleFromServer", xx === Ix.zc.ChestOpened, !0);
                break;
              case Ix.zc.ChestRefreshed:
                cx.j.ao("chestRefreshedFromServer");
                break;
              case Ix.zc.EnchantingTable:
                cx.j.ao("enchantingTable", {
                  uJ: rx,
                  position: Ox
                });
                break;
              case Ix.zc.HotbarRequest:
                cx.j.ao("setSelectedInventorySlotI", Hx, !0);
                break;
              case Ix.zc.Scrolled:
                cx.j.ao("ScrollInventorySlot", Hx);
                break;
              case Ix.zc.NumberKey:
                cx.j.ao("numkeyPressed", Hx + 1);
                break;
              case Ix.zc.DropRequested:
                cx.j.ao("DropInvenItem", 0 !== Hx);
                break;
              default:
                throw new Xx.b(`InventoryEvent of no kind: what ${xx}`)
            }
          }(xx, Hx, [Ox, rx, Kx], hx)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(xx, Hx, Ox, rx) {
        this.ao("shotPlayer", {
          playerId: String(xx),
          damage: Hx,
          wasCrit: 0 !== rx,
          distance: Ox
        })
      }
      localHurt(xx, Hx) {
        this.ao("closeShopOnDamaged", null), this.guard((() => {
          cx.j.ao("damagedByOtherPlayer", {
            Pr: null,
            direction: Number.isNaN(Hx) ? null : Hx,
            SK: xx
          })
        }))
      }
      attackHit(xx, Hx, Ox, rx, Kx) {
        this.guard((() => {
          cx.j.ao("yourAttackHit", {
            qh: rx,
            screenPos: this.renderFrame.projectDirectionToScreenPos([xx, Hx, Ox]),
            hitSelf: Kx
          })
        }))
      }
      physicsType(xx) {
        this.localPhysicsType = xx, this.ao("PlayerPhysicsTypeUpdate", xx)
      }
      vehicleEffect(xx, Hx, Ox, rx, Kx) {
        this.guard((() => {
          xx === ix.nd.UPDATE ? (0, mx.k)(Hx, {
            icon: Ox,
            level: rx,
            displayName: null,
            durationMs: Kx
          }) : Qx.d.remove(Hx)
        }))
      }
      zoomChanged(xx) {
        this.zoom = xx, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ao("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ao("showBottomMessage", gr.d)
      }
      showZoom() {
        const xx = this.scriptedCamera.holdsView();
        !this.zoomUnshown || xx && this.zoomHeld || (this.zoomUnshown = !1, this.ao("cameraZoomSet", this.zoom)), this.zoomHeld = xx
      }
      gunHit(xx) {
        this.guard((() => {
          const {
            Pr: Hx,
            zr: Ox
          } = (0, sr.b)(nr.t, xx);
          cx.j.ao("damagedByOtherPlayer", {
            Pr: Hx,
            direction: Ox
          })
        }))
      }
      uiEvent(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        this.guard((() => {
          Xr(xx, Hx, [Ox, rx, Kx], hx, this.items, this.options.tables, (() => Cr.decode(this.api.eventBytes(cx, Jx))))
        }))
      }
      writeAltVeto(xx) {
        const Hx = this.cmd;
        if (!Hx) return;
        let Ox;
        try {
          Ox = function(xx, Hx) {
            const Ox = new Set;
            let rx = !1;
            for (const Kx of xx)
              if (Kx.onPlayerAttemptAltAction) {
                if (rx = !0, !Kx.altVetoBlocks) return {
                  mode: Ix.he.All,
                  roots: []
                };
                for (const xx of Kx.altVetoBlocks) Ox.add(Hx.getMetaInfo(xx).rootId)
              } return rx ? Ox.size > Ix.Rc ? {
              mode: Ix.he.All,
              roots: []
            } : {
              mode: Ix.he.Filter,
              roots: [...Ox]
            } : {
              mode: Ix.he.Off,
              roots: []
            }
          }(xx, this.options.tables)
        } catch (Kx) {
          this.onError(Kx), Ox = {
            mode: Ix.he.All,
            roots: []
          }
        }
        if (Ox.mode === Ix.he.Off && !this.vetoSet) return;
        const rx = new Uint8Array(new Uint32Array(Ox.roots).buffer);
        (0, Ix.Qf)(Hx, 0, Ox.mode, Ox.roots.length, rx) ? this.vetoSet = Ox.mode !== Ix.he.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(xx) {
        const Hx = this.cmd;
        if (!Hx) return;
        const Ox = function(xx) {
          let Hx = 0;
          for (const Ox of xx) Ox.onPlayerAltAction && (Hx |= 1 << Ix.fc.AltAction), (Ox.onPlayerClick || Ox.onPlayerClickUp || Ox.onPlayerAttackEntity) && (Hx |= 1 << Ix.fc.Click), Ox.onPlayerChangeBlock && (Hx |= 1 << Ix.fc.ChangeBlock), Ox.onPlayerDropItem && (Hx |= 1 << Ix.fc.DropItem);
          return Hx
        }(xx);
        (0 !== Ox || this.hooksSet) && ((0, Ix._f)(Hx, 0, Ox) ? this.hooksSet = 0 !== Ox : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const xx = this.cmd;
        xx && !this.stopped() && this.customButtons.write(xx)
      }
      writePromptWatch() {
        const xx = this.cmd,
          Hx = this.promptWatch;
        Hx !== this.promptWatchSent && xx && !this.stopped() && (0, Ix.ug)(xx, 0, xK[Hx]) && (this.promptWatchSent = Hx)
      }
      writePublicLobby(xx) {
        const Hx = this.cmd;
        Hx && xx !== this.writtenPublicLobby && ((0, Ix.hg)(Hx, 0, xx ? 1 : 0) ? this.writtenPublicLobby = xx : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(xx) {
        const Hx = this.cmd;
        Hx && ((0, Ix.ag)(Hx, 0, null === xx ? 0 : 1, null === xx ? yr : kr.encode(xx)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(xx) {
        const Hx = this.generation;
        for (const rx of this.owners) {
          if (Hx !== this.generation) break;
          try {
            const Hx = xx(rx);
            if (void 0 !== Hx) return Hx
          } catch (Ox) {
            this.bo(Ox)
          }
        }
      }
      ao(xx, Hx) {
        this.guard((() => {
          cx.j.ao(xx, Hx)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (xx) {
          this.bo(xx)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (xx) {
          this.bo(xx)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ux.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const xx = this.owners;
        let Hx;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (rx) {
          Hx = rx
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (rx) {
          Hx ??= rx
        }
        this.round(xx, KK, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (rx) {
          Hx ??= rx
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (rx) {
          Hx ??= rx
        }
        const Ox = this.options.onSessionEnd;
        if (Ox) try {
          Ox()
        } catch (rx) {
          this.onError(rx)
        }
        void 0 !== Hx && this.bo(Hx)
      }
      round(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = this.generation;
        for (const hx of xx) {
          if (rx !== this.generation) break;
          try {
            Hx(hx)
          } catch (Kx) {
            Ox ? this.onError(Kx) : this.bo(Kx)
          }
        }
      }
      guard(xx) {
        try {
          xx()
        } catch (Hx) {
          this.bo(Hx)
        }
      }
    }

    function OK(xx) {
      return xx === Ix.ad ? null : String(xx)
    }

    function rK(xx) {
      xx.xi(ix.ed)
    }

    function KK(xx) {
      var Hx;
      null === (Hx = xx.onClose) || void 0 === Hx || Hx.call(xx)
    }

    function hK(xx, Hx) {
      xx.watch((() => {
        const Ox = function(xx) {
          const Hx = [],
            Ox = Math.min(ar, xx.length);
          for (let Kx = 0; Kx < Ox; Kx++) {
            var rx;
            const Ox = null === (rx = xx.slot(Kx)) || void 0 === rx ? void 0 : rx.typeObj,
              hx = Ox ? (0, fr.gunTypeOf)(Ox.id) : void 0;
            void 0 !== hx && Hx.push(WH[hx])
          }
          return Hx
        }(xx);
        Ox.length > 0 && (Hx.preload(Ox.flatMap((xx => RH(xx)))), Hx.preload(RH(YH)))
      }))
    }
    var cK = Ox(38787),
      JK = Ox(6030),
      tK = Ox(38823),
      SK = Ox(38772),
      DK = Ox(38813);

    function oK(xx) {
      const Hx = (0, cK.countDecodesAs)(new JK.Howl({
          src: [...(0, SK.v)(xx).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Ox = Hx.load.bind(Hx);
      return Hx.load = () => (Hx._preload = !0, (0, DK.e)(xx), Ox()), Hx
    }

    function iK(xx, Hx, Ox) {
      const rx = xx.listener;
      if (rx.positionX) XK(rx.positionX, Hx, Ox, 0), XK(rx.positionY, Hx, Ox, 1), XK(rx.positionZ, Hx, Ox, 2), XK(rx.forwardX, Hx, Ox, 3), XK(rx.forwardY, Hx, Ox, 4), XK(rx.forwardZ, Hx, Ox, 5), XK(rx.upX, Hx, Ox, 6), XK(rx.upY, Hx, Ox, 7), XK(rx.upZ, Hx, Ox, 8);
      else {
        let xx = !1;
        for (let rx = 0; rx < 9; rx++) xx ||= Hx[rx] !== Ox[rx];
        xx && (rx.setPosition(Hx[0], Hx[1], Hx[2]), rx.setOrientation(Hx[3], Hx[4], Hx[5], Hx[6], Hx[7], Hx[8]), Ox.set(Hx))
      }
    }

    function XK(xx, Hx, Ox, rx) {
      Hx[rx] !== Ox[rx] && (xx.value = Hx[rx], Ox[rx] = Hx[rx])
    }
    class IK {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(xx) {
        this.pose.set(xx);
        const Hx = JK.Howler.ctx;
        return !!Hx && (Hx !== this.watchedCtx && (this.watchedCtx = Hx, this.written.fill(Number.NaN), Hx.addEventListener("statechange", (() => {
          "running" === Hx.state && iK(Hx, this.pose, this.written)
        }))), "running" === Hx.state && iK(Hx, xx, this.written), !0)
      }
      muffle(xx) {
        (0, tK.f)(xx)
      }
    }
    var jK = Ox(39024),
      NK = Ox(41600);
    let AK = null,
      fK = null;

    function TK() {
      return null === AK && (AK = document.createElement("div"), AK.className = "WasmCameraLayer", AK.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(AK)), AK
    }

    function aK() {
      return fK ??= new NK.e(new jK.e(TK)), fK
    }

    function PK() {
      var xx;
      null === (xx = fK) || void 0 === xx || xx.clear(), zK(null)
    }

    function zK(xx) {
      rx.b.get("scriptedCameraFacing") !== xx && rx.b.set({
        scriptedCameraFacing: xx
      })
    }
    var WK = Ox(10872),
      YK = Ox(10824),
      FK = Ox(41632),
      uK = Ox(43627),
      dK = Ox(4787);
    const GK = Object.entries(Ix.ec).reduce(((xx, Hx) => {
      let [Ox, rx] = Hx;
      return xx[rx] = Ox, xx
    }), []);

    function bK(xx, Hx) {
      var Ox;
      return 0 !== ((null !== (Ox = xx.itemFlags[Hx]) && void 0 !== Ox ? Ox : 0) & Ix.Dc.Stackable)
    }
    const MK = /^(0|[1-9][0-9]*)$/,
      QK = {
        displayName: (xx, Hx) => (0, fr.displayNameOf)(Hx),
        description: (xx, Hx) => (0, fr.descriptionOf)(Hx),
        type: (xx, Hx) => (0, fr.itemTypeOf)(Hx),
        clipSize: (xx, Hx) => (0, fr.clipSizeOf)(Hx),
        armourReduction: (xx, Hx) => (0, fr.armourReductionOf)(Hx),
        scopeType: (xx, Hx) => (0, fr.scopeTypeOf)(Hx),
        stackable: bK,
        harvestType: (xx, Hx) => GK[xx.blockHarvestTypes[Hx]],
        harvestLevel: (xx, Hx) => {
          const Ox = xx.blockHarvestLevels[Hx];
          return Ox === Ix.Kc ? void 0 : Ox
        },
        harvests: (xx, Hx) => {
          var Ox;
          const rx = null !== (Ox = xx.itemHarvests[Hx]) && void 0 !== Ox ? Ox : 0;
          return 0 !== rx ? GK[rx] : void 0 === (0, fr.harvestsNullLevelOf)(Hx) ? void 0 : null
        },
        level: (xx, Hx) => {
          var Ox, rx;
          const Kx = null !== (Ox = xx.itemLevels[Hx]) && void 0 !== Ox ? Ox : Ix.Kc;
          return Kx !== Ix.Kc ? Kx : null !== (rx = (0, fr.harvestsNullLevelOf)(Hx)) && void 0 !== rx ? rx : void 0
        }
      };

    function mK(xx, Hx, Ox) {
      return nK(new Uint8Array(Math.floor(xx.length / Hx)), xx, Hx, Ox)
    }

    function sK(xx, Hx, Ox) {
      return nK(new Uint16Array(Math.floor(xx.length / Hx)), xx, Hx, Ox)
    }

    function nK(xx, Hx, Ox, rx) {
      const Kx = new DataView(Hx.buffer, Hx.byteOffset, Hx.byteLength);
      for (let hx = 0; hx < xx.length; hx++) xx[hx] = rx(Kx, hx * Ox);
      return xx
    }
    class lK {
      constructor(xx, Hx) {
        this.options = Hx, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = xx => {
          const Hx = this.idOf(xx);
          if (void 0 === Hx) throw new Error(`No item is named ${xx}, an item's root`);
          return Hx
        };
        const Ox = Hx => {
            const Ox = Hx();
            return new Uint8Array(xx.memory().buffer, xx.scratch(), Ox).slice()
          },
          rx = (new TextDecoder).decode(Ox((() => xx.queries.itemNames()))).split("\n"),
          Kx = Ox((() => xx.queries.blockProps())),
          hx = Ox((() => xx.queries.itemProps()));
        this.props = {
          blockFlags: mK(Kx, Ix.A.BYTES, Ix.A.flags),
          blockHarvestTypes: mK(Kx, Ix.A.BYTES, Ix.A.harvestType),
          blockHarvestLevels: mK(Kx, Ix.A.BYTES, Ix.A.harvestLevel),
          blockAttachedTops: sK(Kx, Ix.A.BYTES, Ix.A.attachedTop),
          itemFlags: mK(hx, Ix.Hc.BYTES, Ix.Hc.flags),
          itemHarvests: mK(hx, Ix.Hc.BYTES, Ix.Hc.harvests),
          itemLevels: mK(hx, Ix.Hc.BYTES, Ix.Hc.level)
        }, (0, dK.p)(Object.freeze(rx)), (0, uK.f)()
      }
      idOf(xx) {
        if ("number" === typeof xx) return void 0 === (0, dK.i)(xx) ? void 0 : xx;
        const Hx = (0, dK.e)(xx);
        return void 0 === Hx && MK.test(xx) ? void 0 === (0, dK.i)(+xx) ? void 0 : +xx : Hx
      }
      getMetaInfo(xx) {
        if (!xx || xx === WK.c) return WK.g;
        const Hx = this.idOf(xx);
        if (void 0 === Hx) throw new Error(`Item ${xx} not found in registry`);
        return this.metaOf(Hx)
      }
      blockRootId(xx) {
        return 0 !== xx && void 0 !== (0, dK.i)(xx) ? this.metaOf(xx).rootId : xx
      }
      metaOf(xx) {
        return this.metas[xx] ??= (0, YK.j)((0, dK.i)(xx), xx, this.rootIdOf, (0, fr.rootMetaDescOf)(xx))
      }
      getItemId(xx) {
        if (!xx || xx === WK.c) return 0;
        const Hx = this.idOf(xx);
        if (void 0 === Hx) throw new Error(`Invalid block name. You sent ${xx}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Hx
      }
      getItemName(xx) {
        if (!xx || xx === WK.c) return WK.c;
        const Hx = this.idOf(xx);
        if (void 0 === Hx) throw new Error(`Item ${xx} not found in registry`);
        return (0, dK.i)(Hx)
      }
      blockNameToBlockId(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (xx === WK.c) return 0;
        let Ox = this.idOf(xx);
        if (void 0 === Ox || !this.isBlockId(Ox)) {
          const Hx = xx.indexOf("|"),
            rx = Hx > 0 ? (0, dK.e)(xx.slice(0, Hx)) : void 0;
          Ox = void 0 !== rx && this.isBlockId(rx) && (0, fr.rootMetaDescOf)(rx) === xx ? rx : void 0
        }
        if (void 0 !== Ox) return Ox;
        if (!Hx) throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(xx) {
        return xx > 0 && xx < this.props.blockFlags.length
      }
      nameOfId(xx) {
        return 0 !== xx && (0, dK.i)(xx) || WK.c
      }
      itemType(xx) {
        const Hx = xx ? this.idOf(xx) : void 0;
        if (!Hx) return null;
        let Ox = this.types.get(Hx);
        return void 0 === Ox && (Ox = Object.freeze({
          id: Hx,
          name: (0, dK.i)(Hx),
          meta: this.getMetaInfo(Hx),
          stackable: bK(this.props, Hx),
          type: (0, fr.itemTypeNameOf)(Hx),
          clipSize: (0, fr.clipSizeOf)(Hx),
          scopeType: (0, fr.scopeTypeOf)(Hx),
          showsAimingUi: (0, fr.showsAimingUi)(Hx)
        }), this.types.set(Hx, Ox)), Ox
      }
      getItemStat(xx, Hx) {
        if (FK.d.has(Hx)) {
          const Ox = "minChargeStateToUse" === Hx ? this.getMetaInfo(xx).rootName : this.getItemName(xx),
            rx = this.options.get((0, FK.f)(Ox, Hx));
          if (null !== rx && void 0 !== rx) return rx
        }
        return this.defaultStat(xx, Hx, this.statOf(Hx))
      }
      getDisplayName(xx) {
        return this.getItemStat(xx, "displayName")
      }
      getDefaultItemStat(xx, Hx) {
        return this.defaultStat(xx, Hx, this.statOf(Hx))
      }
      statOf(xx) {
        const Hx = QK[xx];
        return void 0 === Hx && function(xx, Hx) {
          throw new Error(`ClientApi.${xx} is not available yet in the wasm client (${Hx})`)
        }(`getItemStat("${xx}")`, `a table of the stat: the wasm client answers ${Object.keys(QK).join(", ")}`), Hx
      }
      defaultStat(xx, Hx, Ox) {
        const rx = this.idOf(xx),
          Kx = void 0 === rx ? void 0 : Ox(this.props, rx);
        return null !== Kx && void 0 !== Kx || "displayName" !== Hx ? Kx : this.getItemName(xx)
      }
      getClientOption(xx) {
        return this.options.get(xx)
      }
      getGunStats(xx) {
        return this.getClientOption(`${xx}GunStats`)
      }
      watchClientOption(xx, Hx) {
        return this.options.subscribe(xx, Hx)
      }
      isSolidBlockId(xx) {
        var Hx;
        return 0 !== ((null !== (Hx = this.props.blockFlags[xx]) && void 0 !== Hx ? Hx : 0) & Ix.y.Solid)
      }
      isStackableId(xx) {
        return bK(this.props, xx)
      }
      isFluidBlockId(xx) {
        var Hx;
        return 0 !== ((null !== (Hx = this.props.blockFlags[xx]) && void 0 !== Hx ? Hx : 0) & Ix.y.Fluid)
      }
      canPlaceOverBlockId(xx) {
        var Hx;
        return 0 !== ((null !== (Hx = this.props.blockFlags[xx]) && void 0 !== Hx ? Hx : 0) & Ix.y.PlaceOver)
      }
      attachedTopOf(xx) {
        var Hx;
        return null !== (Hx = this.props.blockAttachedTops[xx]) && void 0 !== Hx ? Hx : 0
      }
      isDroplessBlockId(xx) {
        return (0, fr.dropsNothing)(xx)
      }
    }

    function eK(xx, Hx) {
      const Ox = new Map;
      return (rx, Kx) => {
        const hx = Hx.idOf(rx),
          cx = void 0 === hx ? null : (rx => {
            let Kx = Ox.get(rx);
            if (void 0 === Kx) {
              const hx = xx.queries.salvageRecipe(rx),
                cx = new DataView(xx.memory().buffer, xx.scratch(), hx),
                Jx = [];
              for (let xx = 0; xx + Ix.Td.BYTES <= hx; xx += Ix.Td.BYTES) Jx.push(Object.freeze({
                item: Hx.nameOfId(Ix.Td.item(cx, xx)),
                amt: Ix.Td.amount(cx, xx)
              }));
              Kx = 0 === Jx.length ? null : Object.freeze(Jx), Ox.set(rx, Kx)
            }
            return Kx
          })(hx);
        if (null === cx || void 0 === Kx) return cx;
        const Jx = Kx <= 0 ? 1 : Kx;
        return cx.map((xx => {
          let {
            item: Hx,
            amt: Ox
          } = xx;
          return {
            item: Hx,
            amt: Ox * Jx
          }
        }))
      }
    }
    var pK = Ox(38551),
      EK = Ox(39288),
      RK = Ox(36098),
      UK = Ox(10452),
      qK = Ox(38934),
      LK = Ox(43453),
      VK = Ox(52966);
    const wK = -1,
      BK = new Uint8Array(0),
      ZK = new TextEncoder;

    function gK(xx) {
      if (null === xx) return null;
      const Hx = ZK.encode(xx);
      return Hx.byteLength < ix.tc ? Hx : Hx.subarray(0, ix.tc - 1)
    }
    class CK {
      constructor(xx) {
        this.deps = xx, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wK, this.keyframesSettled = !1, this.reloadFrom = wK
      }
      reloadKeyframes() {
        var xx, Hx;
        this.keyframesVersion = wK, this.reloadFrom = null !== (xx = null === (Hx = this.view()) || void 0 === Hx ? void 0 : Hx.version) && void 0 !== xx ? xx : wK
      }
      setPlayback(xx) {
        const Hx = 1 === this.deps.core.Mcx(xx);
        return Hx && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wK, this.reloadFrom = wK), Hx
      }
      async open(xx, Hx) {
        const Ox = await this.deps.replay.open(xx, Hx);
        return "opening" === Ox && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Ox
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(xx)), Hx)
      }
      setSpeed(xx) {
        this.deps.replay.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.replay.setCameraMode(VK.c.indexOf(xx))
      }
      view() {
        var xx;
        const Hx = Ix.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Hx) return this.lastView = null, null;
        const Ox = new DataView(this.deps.buffer(), Hx, Ix.Od.BYTES),
          rx = Ix.Od.version(Ox, 0),
          Kx = this.lastView;
        if (null !== Kx && Kx.version === rx) return Kx;
        const hx = Ix.Od.markIn(Ox, 0),
          cx = {
            version: rx,
            state: Ix.Od.state(Ox, 0),
            cameraMode: null !== (xx = VK.c[Ix.Od.cameraMode(Ox, 0)]) && void 0 !== xx ? xx : "recording",
            xi: Ix.Od.xi(Ox, 0),
            totalTicks: Ix.Od.totalTicks(Ox, 0),
            speed: Ix.Od.speed(Ox, 0),
            mark: hx === Ix.Nd ? null : {
              inTick: hx,
              outTick: Ix.Od.markOut(Ox, 0)
            },
            editVersion: Ix.Od.editVersion(Ox, 0)
          };
        return this.lastView = cx, cx
      }
      keyframes() {
        const xx = this.view();
        if (null === xx) return [];
        xx.version !== this.reloadFrom && (this.reloadFrom = wK);
        const Hx = this.reloadFrom === wK && xx.state !== ix.Tc.Cropping && xx.state !== ix.Tc.None,
          Ox = Hx ? xx.editVersion : xx.version;
        if (Ox === this.keyframesVersion && Hx === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: rx
        } = this.deps, Kx = rx.Xcx(), hx = rx.NA(), cx = [];
        if (0 !== hx && Kx > 0) {
          const xx = new DataView(this.deps.buffer(), hx, Kx * ix.ic);
          for (let Hx = 0; Hx < Kx; Hx++) {
            const Ox = Hx * ix.ic,
              rx = Hx => xx.getFloat64(Ox + Hx, !0);
            cx.push({
              xi: xx.getUint32(Ox + ix.qc, !0),
              position: [rx(ix.oc), rx(ix.oc + 8), rx(ix.oc + 16)],
              direction: [rx(ix.mc), rx(ix.mc + 8), rx(ix.mc + 16)],
              easing: [rx(ix.nc), rx(ix.nc + 8), rx(ix.nc + 16), rx(ix.nc + 24)]
            })
          }
        }
        return this.keyframesVersion = Ox, this.keyframesSettled = Hx, this.lastKeyframes = cx, cx
      }
      addKeyframe() {
        const xx = this.deps.apiView(),
          Hx = [Ix.r.eye(xx, 0, 0), Ix.r.eye(xx, 0, 1), Ix.r.eye(xx, 0, 2)];
        return this.deps.replay.addKeyframe(Hx, function(xx, Hx) {
          const Ox = Math.cos(Hx);
          return [Ox * Math.sin(xx), -Math.sin(Hx), Ox * Math.cos(xx)]
        }(Ix.r.heading(xx, 0), Ix.r.pitch(xx, 0)))
      }
      setKeyframe(xx) {
        return this.deps.replay.setKeyframe(xx.xi, Float64Array.from([...xx.position, ...xx.direction, ...xx.easing]))
      }
      moveKeyframe(xx, Hx) {
        return this.deps.replay.moveKeyframe(xx, Hx)
      }
      deleteKeyframes(xx, Hx) {
        return this.deps.replay.deleteKeyframes(xx, Hx)
      }
      setMark(xx) {
        var Hx, Ox;
        return this.deps.replay.setMark(null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.inTick) && void 0 !== Hx ? Hx : -1, null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.outTick) && void 0 !== Ox ? Ox : -1)
      }
      crop(xx, Hx) {
        const Ox = this.deps.replay.crop(xx, Hx);
        return Ox && this.reloadKeyframes(), Ox
      }
      save(xx) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(xx)
      }
      recorderControl(xx) {
        this.deps.recorder.control(xx)
      }
      recorderPrefs(xx, Hx) {
        this.deps.recorder.prefs(xx, Hx)
      }
      recorderOption(xx, Hx) {
        const Ox = this.deps.cmd();
        return null !== Ox && (0, Ix.Af)(Ox, 0, xx, null === Hx ? BK : ZK.encode(Hx))
      }
      recordFlyingText(xx, Hx, Ox, rx) {
        const Kx = this.deps.cmd(),
          hx = Math.max(0, Math.min(4294967295, Math.round(rx)));
        return null !== Kx && (0, Ix.vf)(Kx, 0, Hx, Ox, hx, ZK.encode(xx))
      }
      recordPlayerKilled(xx, Hx, Ox, rx) {
        const Kx = this.deps.cmd();
        return null !== Kx && (0, Ix.Df)(Kx, 0, xx, Hx, Math.max(0, Ox), ZK.encode(rx))
      }
      recordKillfeed(xx, Hx, Ox) {
        var rx, Kx;
        const hx = this.deps.cmd(),
          cx = function(xx) {
            const Hx = xx.reduce(((xx, Hx) => {
                var Ox;
                return xx + Sr.ob + (null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.byteLength) && void 0 !== Ox ? Ox : 0)
              }), 0),
              Ox = new Uint8Array(Hx),
              rx = new DataView(Ox.buffer);
            let Kx = 0;
            for (const cx of xx) {
              var hx;
              rx.setUint16(Kx, null !== (hx = null === cx || void 0 === cx ? void 0 : cx.byteLength) && void 0 !== hx ? hx : ix.tc, !0), Kx += Sr.ob, null !== cx && (Ox.set(cx, Kx), Kx += cx.byteLength)
            }
            return Ox
          }([gK(xx.name), gK(xx.colour), gK(Hx.name), gK(Hx.colour), gK(Ox)]);
        return null !== hx && (0, Ix.xf)(hx, 0, null !== (rx = xx.id) && void 0 !== rx ? rx : Ix.bd, null !== (Kx = Hx.id) && void 0 !== Kx ? Kx : Ix.bd, cx)
      }
      recorderSession(xx, Hx) {
        this.deps.recorder.session({
          session: Hx,
          lobbyType: xx.lobbyType,
          game: xx.gameNameWithVariation,
          lobby: xx.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Scx()
      }
      filePartDone(xx, Hx) {
        this.deps.recorder.filePartDone(xx, Hx)
      }
      fileDone(xx) {
        this.deps.recorder.fileDone(xx)
      }
    }
    const kK = -2147483648;
    class yK {
      constructor(xx) {
        var Hx;
        this.deps = xx, this.state = Ar.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Hx = xx.now) && void 0 !== Hx ? Hx : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var xx, Hx, Ox;
        return null === (xx = null === (Hx = (Ox = this.deps).live) || void 0 === Hx ? void 0 : Hx.call(Ox)) || void 0 === xx || xx
      }
      activated(xx) {
        var Hx, Ox;
        this.live && (this.viewerShown(!0 === (null === (Hx = (Ox = this.deps).viewerOpen) || void 0 === Hx ? void 0 : Hx.call(Ox))), this.deps.client.recorderSession(xx, (0, VK.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var xx, Hx;
        this.live && (this.state.recording || !0 !== (null === (xx = (Hx = this.deps).viewerOpen) || void 0 === xx ? void 0 : xx.call(Hx))) ? (this.releaseOptions(), this.deps.client.recorderControl(ix.Ec.ToggleRecording)) : this.deps.notify(UK.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(ix.Ec.SaveClip) : this.deps.notify(UK.d.clippingNotOn)
      }
      viewerShown(xx) {
        this.live && this.deps.client.recorderControl(xx ? ix.Ec.ViewerOpened : ix.Ec.ViewerClosed)
      }
      setPrefs(xx, Hx) {
        this.live && (xx && this.releaseOptions(), this.deps.client.recorderPrefs(xx, Hx))
      }
      setAllOptions(xx) {
        var Hx;
        this.live && (null === (Hx = this.heldOptions) || void 0 === Hx || Hx.clear(), xx.forEach(((xx, Hx) => {
          this.sendOption(Hx, xx)
        })))
      }
      setOption(xx, Hx) {
        this.live && (this.heldOptions ? this.heldOptions.set(xx, Hx) : this.sendOption(xx, Hx))
      }
      releaseOptions() {
        const xx = this.heldOptions;
        if (xx) {
          this.heldOptions = null;
          for (const [Hx, Ox] of xx) this.sendOption(Hx, Ox)
        }
      }
      sendOption(xx, Hx) {
        var Ox;
        this.deps.client.recorderOption(xx, void 0 === Hx || null === Hx ? null : null !== (Ox = JSON.stringify(Hx)) && void 0 !== Ox ? Ox : null)
      }
      recordFlyingText(xx, Hx, Ox, rx) {
        this.live && this.deps.client.recordFlyingText(xx, Hx, Ox, rx)
      }
      recordPlayerKilled(xx, Hx, Ox, rx) {
        this.live && this.deps.client.recordPlayerKilled(xx, Hx, Ox, rx)
      }
      recordKillfeed(xx, Hx, Ox) {
        this.live && this.deps.client.recordKillfeed(xx, Hx, Ox)
      }
      xi() {
        let xx = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, xx = {
            ...xx,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Hx = Math.floor((this.now() - this.recordingSince) / 1e3);
          Hx !== xx.seconds && (xx = {
            ...xx,
            seconds: Hx
          })
        }
        this.set(xx)
      }
      onEvent(xx) {
        var Hx, Ox;
        const {
          notify: rx
        } = this.deps, Kx = UK.d;
        switch (xx.what) {
          case ix.Dc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), rx(Kx.recordingStarted);
            break;
          case ix.Dc.RecordingStopped:
            this.stopRecording(), rx(Kx.recordingStopped), this.saveState(ix.Mc.Recording, "saving");
            break;
          case ix.Dc.RecordingDiscarded:
            this.stopRecording(), rx(Kx.recordingDiscarded);
            break;
          case ix.Dc.RecordingTurnedOff:
            this.stopRecording(), rx(Kx.recordingTurnedOff);
            break;
          case ix.Dc.LimitReached:
            rx(Kx.limitReached);
            break;
          case ix.Dc.ClipSaved:
            this.saveState(ix.Mc.Clip, "saving");
            break;
          case ix.Dc.ClipEmpty:
            rx(Kx.clipEmpty);
            break;
          case ix.Dc.ClippingNotOn:
            rx(Kx.clippingNotOn);
            break;
          case ix.Dc.Disallowed:
            rx(Kx.disallowed);
            break;
          case ix.Dc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case ix.Dc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case ix.Dc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case ix.Dc.SaveBusy:
            null === (Hx = (Ox = this.deps).onSaveState) || void 0 === Hx || Hx.call(Ox, xx.kind, "busy"), rx(Kx.saveBusy);
            break;
          case ix.Dc.CloseViewerFirst:
            rx(Kx.closeViewerFirst)
        }
      }
      fileReady(xx, Hx) {
        this.deps.download(Hx), this.saveState(xx, "done"), this.deps.notify(xx === ix.Mc.Clip ? UK.d.clipSaved : UK.d.recordingSaved)
      }
      failed(xx) {
        this.saveState(xx, "failed"), this.deps.notify(xx === ix.Mc.Clip ? UK.d.clipFailed : UK.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Ar.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(xx, Hx) {
        var Ox, rx;
        null === (Ox = (rx = this.deps).onSaveState) || void 0 === Ox || Ox.call(rx, xx, Hx)
      }
      set(xx) {
        xx !== this.state && (this.state = xx, this.deps.onState(xx))
      }
    }
    const vK = new TextDecoder;

    function xh(xx, Hx, Ox, rx) {
      const Kx = [];
      for (let hx = 0; hx < rx; hx++) {
        if (Hx + Sr.ob > Ox) return null;
        const rx = xx.getUint16(Hx, !0);
        if (Hx += Sr.ob, rx !== ix.tc) {
          if (Hx + rx > Ox) return null;
          Kx.push(vK.decode(new Uint8Array(xx.buffer, xx.byteOffset + Hx, rx))), Hx += rx
        } else Kx.push(null)
      }
      return Hx === Ox ? Kx : null
    }

    function Hh(xx, Hx) {
      let Ox = new DataView(new ArrayBuffer(0)),
        rx = !0;
      const Kx = {
        replayFailed: (Hx, Ox, rx) => {
          xx.replayFailed({
            reason: Hx,
            code: Ox,
            version: rx
          })
        },
        replayOption: (Hx, Kx, hx, cx) => {
          const Jx = function(xx, Hx, Ox, rx) {
            switch (Hx) {
              case ix.Pc.Cleared:
                return 0 === rx ? null : void 0;
              case ix.Pc.Text:
                return vK.decode(new Uint8Array(xx.buffer, xx.byteOffset + Ox, rx));
              case ix.Pc.Int:
                return rx === Int32Array.BYTES_PER_ELEMENT ? xx.getInt32(Ox, !0) : void 0;
              case ix.Pc.Double:
                return rx === Float64Array.BYTES_PER_ELEMENT ? xx.getFloat64(Ox, !0) : void 0;
              default:
                return
            }
          }(Ox, Kx, hx, cx);
          void 0 !== Jx ? xx.replayOption({
            key: Hx,
            value: Jx
          }) : rx = !1
        },
        replayUiEvent: (Hx, Kx, hx, cx, Jx, tx) => {
          const Sx = function(xx, Hx, Ox, rx, Kx, hx, cx) {
            const Jx = hx + cx;
            switch (Hx) {
              case ix.Qc.FlyingText: {
                const cx = xh(xx, hx, Jx, 1);
                return null !== cx && null !== cx[0] ? {
                  what: Hx,
                  Rx: Ox,
                  Ex: rx,
                  angle: Kx,
                  contentJson: cx[0]
                } : null
              }
              case ix.Qc.PlayerKilled: {
                const rx = xh(xx, hx, Jx, 3);
                return rx ? {
                  what: Hx,
                  killstreak: Ox,
                  dead: rx[0],
                  killer: rx[1],
                  withItem: rx[2]
                } : null
              }
              case ix.Qc.Killfeed: {
                const Ox = xh(xx, hx, Jx, 7);
                return Ox ? {
                  what: Hx,
                  killerId: Ox[0],
                  killerName: Ox[1],
                  killerColour: Ox[2],
                  victimId: Ox[3],
                  victimName: Ox[4],
                  victimColour: Ox[5],
                  withItem: Ox[6]
                } : null
              }
              default:
                return null
            }
          }(Ox, Hx, Kx, hx, cx, Jx, tx);
          null !== Sx ? xx.replayUiEvent(Sx) : rx = !1
        },
        replayFilePart: (Ox, Kx, hx, cx) => {
          const Jx = Hx();
          hx + cx > Jx.byteLength ? rx = !1 : xx.filePart(Ox, Kx, new Uint8Array(Jx, hx, cx).slice())
        },
        replayFileReady: (Hx, Ox, rx, Kx) => {
          xx.fileReady({
            save: Hx,
            kind: Ox,
            parts: rx,
            bytes: Kx
          })
        },
        recorderEvent: (Hx, Ox, rx) => {
          xx.recorderEvent({
            what: Hx,
            kind: Ox,
            save: rx
          })
        },
        replayOpened: (Hx, rx, Kx) => {
          xx.replayOpened(vK.decode(new Uint8Array(Ox.buffer, Ox.byteOffset + rx, Kx)))
        }
      };
      return (xx, Hx, hx, cx) => !(xx < ix.R.ReplayFailed || xx > ix.R.RecorderEvent) && (Ox = Hx, rx = !0, (0, Ix.ne)(xx, Hx, hx, cx, Kx) && rx)
    }

    function Oh(xx) {
      let Hx = null;
      const Ox = Hh(xx, (() => {
        if (null === Hx) throw new Error("a recorder event read outside recorderEventReader's call");
        return Hx.buffer
      }));
      return (xx, rx) => {
        Hx = rx;
        try {
          ! function(xx, Hx) {
            const Ox = xx.slice(),
              rx = new DataView(Ox.buffer);
            for (let Kx = 0; Kx < Ox.byteLength;) {
              if (Kx + ix.O > Ox.byteLength) throw new Error(`the recorder module's events end mid-head at ${Kx}`);
              const xx = rx.getUint32(Kx, !0),
                hx = 65535 & xx,
                cx = xx >>> 16,
                Jx = Kx + ix.O;
              if (Jx + cx > Ox.byteLength || !Hx(hx, rx, Jx, cx)) throw new Error(`the recorder module wrote a malformed event ${hx} (${cx} bytes) at ${Kx}`);
              Kx = Jx + (0, ix.le)(cx)
            }
          }(xx, Ox)
        } finally {
          Hx = null
        }
      }
    }
    class rh {
      constructor(xx, Hx) {
        this.acks = xx, this.handlers = Hx, this.parts = new Map
      }
      onPart(xx, Hx, Ox) {
        let rx = this.parts.get(xx);
        rx || (rx = [], this.parts.set(xx, rx)), rx[Hx] = Ox, this.acks.filePartDone(xx, Hx)
      }
      onReady(xx) {
        var Hx;
        const Ox = null !== (Hx = this.parts.get(xx.save)) && void 0 !== Hx ? Hx : [];
        this.parts.delete(xx.save);
        const rx = function(xx, Hx, Ox) {
          if (xx.length !== Hx) return null;
          let rx = 0;
          for (let cx = 0; cx < Hx; cx++) {
            if (void 0 === xx[cx]) return null;
            rx += xx[cx].byteLength
          }
          if (rx !== Ox) return null;
          if (1 === Hx) return xx[0];
          const Kx = new Uint8Array(Ox);
          let hx = 0;
          for (const cx of xx) Kx.set(cx, hx), hx += cx.byteLength;
          return Kx
        }(Ox, xx.parts, xx.bytes);
        this.acks.fileDone(xx.save), null === rx ? this.handlers.fileIncomplete(xx.save, xx.kind) : this.handlers.fileReady(xx.save, xx.kind, rx)
      }
      onDiscarded(xx) {
        this.parts.delete(xx)
      }
    }

    function Kh() {
      return Ox.e(74).then((() => Ox(65455)))
    }
    class hh {
      constructor(xx) {
        this.deps = xx, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Hx
        } = xx;
        this.recorder = new yK({
          client: Hx,
          live: () => {
            var xx;
            return !0 !== (null === (xx = this.viewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          viewerOpen: xx.viewerOpen,
          notify: xx.notify,
          download: Hx => {
            var Ox;
            null === (Ox = xx.download) || void 0 === Ox || Ox.call(xx, Hx)
          },
          onState: xx.onRecorderState,
          onSaveState: xx.onSaveState
        }), this.parts = new rh(Hx, {
          fileReady: (xx, Hx, Ox) => {
            var rx;
            Hx === ix.Mc.Edited ? null === (rx = this.viewer) || void 0 === rx || rx.saveDone(Ox) : this.recorder.fileReady(Hx, Ox)
          },
          fileIncomplete: (xx, Hx) => {
            this.saveFailed(Hx)
          }
        });
        const Ox = {
          replayFailed: xx => {
            var Hx;
            null === (Hx = this.viewer) || void 0 === Hx || Hx.onFailed(xx)
          },
          replayOption: Hx => {
            var Ox;
            null === (Ox = xx.onReplayOption) || void 0 === Ox || Ox.call(xx, Hx)
          },
          replayUiEvent: Hx => {
            var Ox;
            null === (Ox = xx.onReplayUiEvent) || void 0 === Ox || Ox.call(xx, Hx)
          },
          filePart: (xx, Hx, Ox) => {
            this.parts.onPart(xx, Hx, Ox)
          },
          fileReady: xx => {
            this.parts.onReady(xx)
          },
          replayOpened: Hx => {
            var Ox;
            null === (Ox = xx.onReplayOpened) || void 0 === Ox || Ox.call(xx, Hx)
          },
          recorderEvent: xx => {
            var Hx;
            switch (xx.what) {
              case ix.Dc.FileDiscarded:
                this.parts.onDiscarded(xx.save);
                break;
              case ix.Dc.SaveFailed:
                this.saveFailed(xx.kind);
                break;
              case ix.Dc.SaveBusy:
                if (null !== (Hx = this.viewer) && void 0 !== Hx && Hx.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(xx);
                break;
              default:
                this.recorder.onEvent(xx)
            }
          }
        };
        this.sink = function(xx, Hx) {
          return {
            onReplayEvent: Hh(xx, Hx)
          }
        }(Ox, xx.buffer), this.recorderEvents = Oh(Ox)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var xx;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (xx = this.deps.loadViewer) && void 0 !== xx ? xx : Kh)().catch((xx => {
          throw this.viewerChunk = null, xx
        })), this.viewerChunk.then((xx => (this.viewer ??= new xx.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var xx, Hx;
            null === (xx = (Hx = this.deps).onViewerChange) || void 0 === xx || xx.call(Hx)
          }
        }), this.viewer))))
      }
      activated(xx) {
        this.recorder.activated(xx)
      }
      afterFrame(xx) {
        try {
          xx > 0 && this.recorder.xi()
        } finally {
          var Hx;
          null === (Hx = this.viewer) || void 0 === Hx || Hx.afterFrame()
        }
      }
      end() {
        var xx;
        null === (xx = this.viewer) || void 0 === xx || xx.end()
      }
      saveFailed(xx) {
        var Hx;
        xx === ix.Mc.Edited ? null === (Hx = this.viewer) || void 0 === Hx || Hx.saveFailed(!1) : this.recorder.failed(xx)
      }
    }
    var ch = Ox(43355),
      Jh = Ox(43367),
      th = Ox(5969),
      Sh = Ox(43521);
    class Dh {
      constructor(xx) {
        this.deps = xx, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(xx, Hx) {
        if (!this.deps.live() || 0 === xx && 0 === Hx) return;
        const Ox = (0, Rx.r)(0, performance.now()),
          rx = this.deps.dragScale();
        (0, Sh.i)((() => {
          (0, Rx.z)(ix.jb.MouseDown, 0, 0, 0, Ox), (0, Rx.z)(ix.jb.MouseMove, 0, xx * rx, Hx * rx, 0), (0, Rx.z)(ix.jb.MouseUp, 0, 0, 0, Ox)
        }))
      }
      move(xx) {
        var Hx, Ox;
        this.analogue[0] = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.x) && void 0 !== Hx ? Hx : 0, this.analogue[1] = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.y) && void 0 !== Ox ? Ox : 0, this.send()
      }
      holdVertical(xx, Hx) {
        const Ox = "freeCamUp" === xx ? Ix._b.Up : Ix._b.Down;
        this.keys = Hx ? this.keys | Ox : this.keys & ~Ox, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const xx = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== xx && !(0, Ix.Fe)(xx, 0, this.analogue, this.keys)
      }
    }
    var oh = Ox(5157),
      ih = Ox(882),
      Xh = Ox(308),
      Ih = Ox(99),
      jh = Ox(35900),
      Nh = Ox(869),
      Ah = Ox(10354);

    function fh() {
      const xx = rx.b.get("clientEscMenuOptions"),
        Hx = (0, ih.D)(xx);
      return {
        mouse: (0, Ih.isMobile)() ? Hx : xx.mouseSensitivity,
        touch: Hx,
        fovPercent: (0, ih.p)(xx)
      }
    }

    function Th() {
      const xx = rx.b.get("clientEscMenuOptions"),
        Hx = rx.b.get("isTouchScreen") ? (0, ih.D)(xx) : xx.mouseSensitivity,
        Ox = fh().mouse;
      return Ox > 0 ? Hx / Ox : 1
    }

    function ah(xx) {
      const Hx = () => {
        xx.setSoundPrefs(rx.b.get("soundVolume"), rx.b.get("soundOnFromAd"))
      };
      let Ox = null;
      const Kx = () => {
        const {
          showFog: Hx,
          enableLighting: Kx,
          fogChunkDistance: hx,
          chunkFadeIn: cx
        } = rx.b.get("clientEscMenuOptions"), Jx = {
          showFog: Hx,
          lighting: Kx,
          fogChunks: hx,
          chunkFade: cx,
          cellLight: (0, oh.n)("cellLight") ? (0, oh.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Ox && (0, ix.Sd)(Ox) === (0, ix.Sd)(Jx) && Ox.fogChunks === hx || (Ox = Jx, xx.setEnvPrefs(Ox))
      };
      let hx = null;
      const Jx = () => {
        const Hx = function() {
          const xx = rx.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: rx.b.get("areNametagsHidden"),
            crouchToggle: xx.crouchIsToggle,
            bhopDisabled: xx.disableBunnyHopping,
            disableBobbing: xx.disableBobbing,
            hitFreezeOff: !xx.hitFreeze,
            hitFreezeFull: xx.hitFreezeFull,
            ezTowering: xx.ezTowering ? (0, Xh.h)() : null,
            ezBridging: xx.ezBridging,
            showChunkBorders: xx.showChunkBorders,
            touchWalk: !(0, Ah.f)(),
            edgeGuard: xx.touchEdgeGuard,
            edgeGuardLong: (0, Nh.e)(),
            nametagCutDistance: (0, jh.e)()
          }
        }();
        (0, dx.Yd)(hx, Hx) || (hx = Hx, xx.setUiPrefs(Hx))
      };
      let tx = null;
      const Sx = () => {
        const Hx = fh();
        (0, dx.Yd)(tx, Hx) || (tx = Hx, xx.setLookPrefs(Hx))
      };
      Hx(), Kx(), Jx(), Sx();
      const Dx = [(0, cx.m)("appManagerUpdated|soundVolume", Hx), (0, cx.m)("appManagerUpdated|soundOnFromAd", Hx), (0, cx.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        Kx(), Jx(), Sx()
      })), (0, cx.m)(Ah.e, Jx), (0, cx.m)("appManagerUpdated|enabledDebugFeatures", Kx), (0, cx.m)("appManagerUpdated|areNametagsHidden", Jx), (0, cx.m)("appManagerUpdated|showDistantNametags", Jx), (0, ih.F)(Sx)];
      return () => {
        for (const xx of Dx) xx()
      }
    }
    var Ph = Ox(43492),
      zh = Ox(43498);
    var Wh = (0, zh.e)("lend"),
      Yh = (0, zh.e)("starting"),
      Fh = (0, zh.e)("generation"),
      uh = (0, zh.e)("end");
    class dh {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, uh, {
          value: Gh
        }), Object.defineProperty(this, Wh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yh, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Fh, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Ph.e)(this, Wh)[Wh] || (0, Ph.e)(this, Yh)[Yh]
      }
      async start(xx) {
        if (this.active) return "busy";
        const Hx = (0, Ph.e)(this, Fh)[Fh];
        (0, Ph.e)(this, Yh)[Yh] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Ph.e)(this, Yh)[Yh] = !1
        }
        if (Hx !== (0, Ph.e)(this, Fh)[Fh]) return "refused";
        const Ox = this.deps.beginSave();
        if (!Ox) return "refused";
        const rx = Number(BigInt.asUintN(32, xx)),
          Kx = Number(BigInt.asUintN(32, xx >> 32n));
        let hx = "refused";
        return this.deps.recorderCall(((xx, Hx) => {
          const cx = Ox.editState,
            Jx = xx.stage(cx.length);
          0 !== Jx ? (new Uint8Array(Hx.buffer, Jx, cx.length).set(cx), xx.AJx(Ox.headLen, rx, Kx) && (hx = "sealing")) : hx = "tooLarge"
        }), !0), "sealing" !== hx ? (Ox.end(), hx) : ((0, Ph.e)(this, Wh)[Wh] = Ox, "sealing")
      }
      beforeRecorderStep() {
        const xx = (0, Ph.e)(this, Wh)[Wh];
        if (!xx) return null;
        let Hx = -1,
          Ox = 0;
        if (!this.deps.recorderCall((xx => {
            Hx = xx.fJx(), Hx > 0 && (Ox = xx.TJx())
          }))) return (0, Ph.e)(this, uh)[uh](xx, "stopped");
        if (Hx < 0) return (0, Ph.e)(this, uh)[uh](xx, "read");
        if (0 === Hx) return null;
        const rx = xx.head(Ox, Hx);
        let Kx = !1;
        if (rx && this.deps.recorderCall(((xx, Ox) => {
            const hx = xx.stage(Hx);
            0 !== hx && (new Uint8Array(Ox.buffer, hx, Hx).set(rx), Kx = !0)
          }), !0), Kx) return null;
        const hx = xx.givenUp();
        this.deps.recorderCall((xx => {
          xx.aJx()
        }));
        const cx = (0, Ph.e)(this, uh)[uh](xx, hx ? "givenUp" : "stopped");
        return hx && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), cx
      }
      stop() {
        (0, Ph.e)(this, Fh)[Fh]++;
        const xx = (0, Ph.e)(this, Wh)[Wh];
        xx && (this.deps.recorderCall((xx => {
          xx.aJx()
        })), (0, Ph.e)(this, uh)[uh](xx, "stopped"))
      }
    }

    function Gh(xx, Hx) {
      return (0, Ph.e)(this, Wh)[Wh] = null, xx.end(), Hx
    }

    function bh(xx, Hx) {
      const Ox = new Uint8Array(4),
        rx = new DataView(Ox.buffer);
      return rx.setUint8(0, xx ? 1 : 0), rx.setUint16(2, Math.max(0, Math.min(65535, Math.round(Hx))), !0), Ox
    }

    function Mh(xx, Hx) {
      return xx > function(xx) {
        return 16777216 + 314572.8 * Math.max(0, xx)
      }(Hx) + 33554432
    }
    let Qh = null;

    function mh(xx) {
      return Qh ??= async function(xx) {
        const Hx = xx.loadInFlight();
        Hx && await Hx.catch((() => {}));
        if (xx.trapped()) return "trapped";
        if (xx.busy() || !Mh(xx.memoryBytes(), xx.clipSeconds())) return "Wo";
        xx.unload();
        let Ox = !1;
        try {
          Ox = await xx.load()
        } catch {
          Ox = !1
        }
        if (!Ox) return xx.trapped() ? "trapped" : xx.wI() ? "wI" : "failed";
        return "recycled"
      }(xx).finally((() => {
        Qh = null
      })), Qh
    }
    const sh = "Replay recording couldn't load, so try again.",
      nh = "Replay recording stopped working, so reload the page to record replays again.",
      lh = new Set([ix.Ec.ToggleRecording, ix.Ec.SaveClip]);
    var eh = (0, zh.e)("bindings"),
      ph = (0, zh.e)("module"),
      Eh = (0, zh.e)("memory"),
      Rh = (0, zh.e)("trapped"),
      Uh = (0, zh.e)("wI"),
      qh = (0, zh.e)("recycleDue"),
      Lh = (0, zh.e)("loading"),
      Vh = (0, zh.e)("generation"),
      wh = (0, zh.e)("viewDrawn"),
      Bh = (0, zh.e)("clip"),
      Zh = (0, zh.e)("session"),
      gh = (0, zh.e)("control"),
      Ch = (0, zh.e)("deferred"),
      kh = (0, zh.e)("coreU8"),
      yh = (0, zh.e)("coreU32"),
      vh = (0, zh.e)("moduleU8"),
      xc = (0, zh.e)("edited"),
      Hc = (0, zh.e)("sendSession"),
      Oc = (0, zh.e)("checkNotInEvents"),
      rc = (0, zh.e)("clipping"),
      Kc = (0, zh.e)("busy"),
      hc = (0, zh.e)("use"),
      cc = (0, zh.e)("ensureLoaded"),
      Jc = (0, zh.e)("loadOnce"),
      tc = (0, zh.e)("recycleAfterStep"),
      Sc = (0, zh.e)("settleRecycle"),
      Dc = (0, zh.e)("load"),
      oc = (0, zh.e)("attach"),
      ic = (0, zh.e)("resendHeld"),
      Xc = (0, zh.e)("recycle"),
      Ic = (0, zh.e)("send"),
      jc = (0, zh.e)("unload"),
      Nc = (0, zh.e)("dropModule"),
      Ac = (0, zh.e)("coreBytes"),
      fc = (0, zh.e)("coreWords"),
      Tc = (0, zh.e)("moduleBytes"),
      ac = (0, zh.e)("loadFailed"),
      Pc = (0, zh.e)("call"),
      zc = (0, zh.e)("guard"),
      Wc = (0, zh.e)("trapOn");
    class Yc {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, Wc, {
          value: gc
        }), Object.defineProperty(this, zc, {
          value: Zc
        }), Object.defineProperty(this, Pc, {
          value: Bc
        }), Object.defineProperty(this, ac, {
          value: wc
        }), Object.defineProperty(this, Tc, {
          value: Vc
        }), Object.defineProperty(this, fc, {
          value: Lc
        }), Object.defineProperty(this, Ac, {
          value: qc
        }), Object.defineProperty(this, Nc, {
          value: Uc
        }), Object.defineProperty(this, jc, {
          value: Rc
        }), Object.defineProperty(this, Ic, {
          value: Ec
        }), Object.defineProperty(this, Xc, {
          value: pc
        }), Object.defineProperty(this, ic, {
          value: ec
        }), Object.defineProperty(this, oc, {
          value: lc
        }), Object.defineProperty(this, Dc, {
          value: nc
        }), Object.defineProperty(this, Sc, {
          value: sc
        }), Object.defineProperty(this, tc, {
          value: mc
        }), Object.defineProperty(this, Jc, {
          value: Qc
        }), Object.defineProperty(this, cc, {
          value: Mc
        }), Object.defineProperty(this, hc, {
          value: bc
        }), Object.defineProperty(this, Kc, {
          value: Gc
        }), Object.defineProperty(this, rc, {
          value: dc
        }), Object.defineProperty(this, Oc, {
          value: uc
        }), Object.defineProperty(this, Hc, {
          value: Fc
        }), Object.defineProperty(this, eh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ph, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Eh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rh, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Uh, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, qh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vh, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wh, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Bh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Zh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ch, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xc, {
          writable: !0,
          value: void 0
        }), (0, Ph.e)(this, xc)[xc] = new dh({
          ensureLoaded: () => (0, Ph.e)(this, cc)[cc](),
          recorderCall: (xx, Hx) => {
            Hx && (0, Ph.e)(this, Oc)[Oc]("an edited save's stage");
            const Ox = (0, Ph.e)(this, Pc)[Pc](((Hx, Ox) => (xx(Hx, Ox), !0)));
            return null !== Ox && void 0 !== Ox && Ox
          },
          beginSave: xx.beginSave,
          givenUp: xx.givenUp
        })
      }
      get active() {
        return null !== (0, Ph.e)(this, ph)[ph]
      }
      get trapped() {
        return (0, Ph.e)(this, Rh)[Rh]
      }
      get loading() {
        return null !== (0, Ph.e)(this, Lh)[Lh]
      }
      prefetch() {
        (0, Ph.e)(this, Uh)[Uh] || (0, Ph.e)(this, Rh)[Rh] || (0, Ph.e)(this, ph)[ph] || (0, Ph.e)(this, Lh)[Lh] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Ph.e)(this, wh)[wh] = !0, (0, Ph.e)(this, rc)[rc]() && (0, Ph.e)(this, hc)[hc]()
      }
      prefs(xx, Hx) {
        (0, Ph.e)(this, Bh)[Bh] = {
          on: xx,
          seconds: Hx
        }, (0, Ph.e)(this, Ic)[Ic](ix.Cc.Prefs, bh(xx, Hx)), xx && (0, Ph.e)(this, wh)[wh] && (0, Ph.e)(this, hc)[hc]()
      }
      control(xx) {
        const Hx = function(xx) {
          return new Uint8Array([xx, 0, 0, 0])
        }(xx);
        if (lh.has(xx)) {
          if (!(0, Ph.e)(this, Rh)[Rh]) return (0, Ph.e)(this, ph)[ph] ? void(0, Ph.e)(this, Ic)[Ic](ix.Cc.Control, Hx) : ((0, Ph.e)(this, gh)[gh] = Hx, void(0, Ph.e)(this, hc)[hc]());
          this.deps.failed(nh)
        } else(0, Ph.e)(this, Uh)[Uh] || this.deps.coreCommand(ix.Cc.Control, Hx)
      }
      session(xx) {
        (0, Ph.e)(this, Zh)[Zh] = xx, (0, Ph.e)(this, Hc)[Hc](xx)
      }
      filePartDone(xx, Hx) {
        (0, Ph.e)(this, Ic)[Ic](ix.Cc.FilePartDone, function(xx, Hx) {
          const Ox = new Uint8Array(8),
            rx = new DataView(Ox.buffer);
          return rx.setUint32(0, xx, !0), rx.setUint32(4, Hx, !0), Ox
        }(xx, Hx))
      }
      fileDone(xx) {
        return (0, Ph.e)(this, Ic)[Ic](ix.Cc.FileDone, function(xx) {
          const Hx = new Uint8Array(4);
          return new DataView(Hx.buffer).setUint32(0, xx, !0), Hx
        }(xx)), (0, Ph.e)(this, tc)[tc]()
      }
      saveEdited(xx) {
        return (0, Ph.e)(this, Oc)[Oc]("saveEdited"), (0, Ph.e)(this, xc)[xc].start(xx)
      }
      afterFrame() {
        if (!(0, Ph.e)(this, ph)[ph]) return;
        "read" === (0, Ph.e)(this, xc)[xc].beforeRecorderStep() && (0, Ph.e)(this, tc)[tc]();
        const xx = (0, Ph.e)(this, qh)[qh];
        (0, Ph.e)(this, qh)[qh] = null;
        const Hx = (0, Ph.e)(this, ph)[ph],
          Ox = (0, Ph.e)(this, Eh)[Eh];
        if (!Hx || !Ox) return void(null === xx || void 0 === xx || xx.resolve((0, Ph.e)(this, Rh)[Rh] ? "trapped" : "Wo"));
        const {
          core: rx
        } = this.deps, Kx = rx.Jcx(2);
        let hx, cx, Jx, tx, Sx = 0,
          Dx = 0;
        if (0 !== Kx) {
          var ox, ix;
          const xx = (0, Ph.e)(this, fc)[fc]();
          Sx = null !== (ox = xx[Kx >>> 2]) && void 0 !== ox ? ox : 0, Dx = null !== (ix = xx[1 + (Kx >>> 2)]) && void 0 !== ix ? ix : 0
        }
        try {
          if (Dx > 0) {
            const xx = Hx.feed(Dx);
            0 !== xx && (0, Ph.e)(this, Tc)[Tc](Ox).set((0, Ph.e)(this, Ac)[Ac]().subarray(Sx, Sx + Dx), xx)
          }
          hx = Hx.step(), cx = Hx.WJx(), Jx = Hx.YJx(), tx = Hx.FJx()
        } catch (Xx) {
          if (!(0, Ph.e)(this, Wc)[Wc](Xx)) throw null === xx || void 0 === xx || xx.resolve("Wo"), Xx;
          return void(null === xx || void 0 === xx || xx.resolve("trapped"))
        }
        if (hx > 0) {
          const xx = rx.hcx(2, hx);
          0 !== xx && (0, Ph.e)(this, Ac)[Ac]().set((0, Ph.e)(this, Tc)[Tc](Ox).subarray(cx, cx + hx), xx)
        }
        if (Jx > 0) {
          (0, Ph.e)(this, Ch)[Ch] = [];
          try {
            this.deps.events(new Uint8Array(Ox.buffer, tx, Jx), Ox)
          } catch (Xx) {
            throw null === xx || void 0 === xx || xx.resolve("Wo"), Xx
          } finally {
            const xx = (0, Ph.e)(this, Ch)[Ch];
            (0, Ph.e)(this, Ch)[Ch] = null;
            for (const [Hx, Ox] of xx)(0, Ph.e)(this, Ic)[Ic](Hx, Ox)
          }
        }
        if (!(0, Ph.e)(this, rc)[rc]() && !(0, Ph.e)(this, Kc)[Kc]()) return (0, Ph.e)(this, jc)[jc](), void(null === xx || void 0 === xx || xx.resolve("Wo"));
        null === xx || void 0 === xx || xx.resolve((0, Ph.e)(this, Xc)[Xc]())
      }
      dispose() {
        (0, Ph.e)(this, Uh)[Uh] = !0, (0, Ph.e)(this, jc)[jc]()
      }
    }

    function Fc(xx) {
      (0, Ph.e)(this, Ic)[Ic](ix.Cc.Session, function(xx) {
        const Hx = new TextEncoder,
          Ox = Hx.encode(xx.game).subarray(0, 65535),
          rx = Hx.encode(xx.lobby).subarray(0, 65535),
          Kx = new Uint8Array(22 + Ox.length + 2 + rx.length),
          hx = new DataView(Kx.buffer);
        hx.setFloat64(0, xx.unixMs, !0), hx.setBigUint64(8, BigInt.asUintN(64, xx.session), !0), hx.setUint8(16, xx.lobbyType);
        let cx = 20;
        for (const Jx of [Ox, rx]) hx.setUint16(cx, Jx.length, !0), Kx.set(Jx, cx + 2), cx += 2 + Jx.length;
        return Kx
      }({
        ...xx,
        unixMs: this.deps.unixNow()
      }))
    }

    function uc(xx) {
      false
    }

    function dc() {
      var xx, Hx;
      return null !== (xx = null === (Hx = (0, Ph.e)(this, Bh)[Bh]) || void 0 === Hx ? void 0 : Hx.on) && void 0 !== xx && xx
    }

    function Gc() {
      const xx = (0, Ph.e)(this, ph)[ph];
      let Hx = !0;
      if (xx) try {
        Hx = xx.busy()
      } catch (Ox) {
        if (!(0, Ph.e)(this, Wc)[Wc](Ox)) throw Ox
      }
      return Hx || (0, Ph.e)(this, xc)[xc].active
    }
    async function bc() {
      !(0, Ph.e)(this, Uh)[Uh] && this.deps.allowed() ? await (0, Ph.e)(this, cc)[cc]() : (0, Ph.e)(this, gh)[gh] = null
    }

    function Mc() {
      return (0, Ph.e)(this, Rh)[Rh] || (0, Ph.e)(this, Uh)[Uh] ? Promise.resolve(!1) : (0, Ph.e)(this, ph)[ph] ? Promise.resolve(!0) : ((0, Ph.e)(this, Lh)[Lh] ??= (0, Ph.e)(this, Jc)[Jc](), (0, Ph.e)(this, Lh)[Lh])
    }
    async function Qc() {
      let xx = !1;
      try {
        return xx = await (0, Ph.e)(this, Dc)[Dc](), xx
      } finally {
        xx || ((0, Ph.e)(this, gh)[gh] = null), (0, Ph.e)(this, Lh)[Lh] = null
      }
    }

    function mc() {
      if (!(0, Ph.e)(this, ph)[ph]) return Promise.resolve((0, Ph.e)(this, Rh)[Rh] ? "trapped" : "Wo");
      if (!(0, Ph.e)(this, qh)[qh]) {
        let xx = () => {};
        const Hx = new Promise((Hx => {
          xx = Hx
        }));
        (0, Ph.e)(this, qh)[qh] = {
          promise: Hx,
          resolve: xx
        }
      }
      return (0, Ph.e)(this, qh)[qh].promise
    }

    function sc(xx) {
      const Hx = (0, Ph.e)(this, qh)[qh];
      (0, Ph.e)(this, qh)[qh] = null, null === Hx || void 0 === Hx || Hx.resolve(xx)
    }
    async function nc() {
      let xx = (0, Ph.e)(this, eh)[eh];
      if (!xx) {
        const Hx = (0, Ph.e)(this, Vh)[Vh];
        try {
          xx = await this.deps.load()
        } catch (Ox) {
          return Hx === (0, Ph.e)(this, Vh)[Vh] && await (0, Ph.e)(this, ac)[ac](Ox), !1
        }
        if (Hx !== (0, Ph.e)(this, Vh)[Vh]) return this.deps.unload(), !1;
        const rx = xx,
          Kx = (0, Ph.e)(this, zc)[zc]((() => rx.Icx()));
        if (void 0 === Kx) return !1;
        const hx = this.deps.core.jcx();
        if (Kx !== hx) return await (0, Ph.e)(this, ac)[ac](new Error(`recorder port version ${Kx}, the core's ${hx}`)), !1;
        (0, Ph.e)(this, eh)[eh] = xx
      }
      const Hx = xx;
      try {
        if (!(0, Ph.e)(this, zc)[zc]((() => ((0, Ph.e)(this, ph)[ph] = new Hx.uJx, (0, Ph.e)(this, Eh)[Eh] = Hx.PJx(), !0)))) return !1;
        (0, Ph.e)(this, ic)[ic]();
        const xx = (0, Ph.e)(this, gh)[gh];
        return (0, Ph.e)(this, gh)[gh] = null, xx && (0, Ph.e)(this, Ic)[Ic](ix.Cc.Control, xx), (0, Ph.e)(this, oc)[oc]()
      } catch (Ox) {
        return (0, Ph.e)(this, jc)[jc](), await (0, Ph.e)(this, ac)[ac](Ox), !1
      }
    }

    function lc() {
      return this.deps.core.ccx(0), 1 === this.deps.core.ccx(1) || ((0, Ph.e)(this, jc)[jc](), this.deps.failed(sh), !1)
    }

    function ec() {
      (0, Ph.e)(this, Bh)[Bh] && (0, Ph.e)(this, Ic)[Ic](ix.Cc.Prefs, bh((0, Ph.e)(this, Bh)[Bh].on, (0, Ph.e)(this, Bh)[Bh].seconds)), (0, Ph.e)(this, Zh)[Zh] && (0, Ph.e)(this, Hc)[Hc]((0, Ph.e)(this, Zh)[Zh])
    }

    function pc() {
      return mh({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var xx, Hx;
          return null !== (xx = null === (Hx = (0, Ph.e)(this, Bh)[Bh]) || void 0 === Hx ? void 0 : Hx.seconds) && void 0 !== xx ? xx : 0
        },
        trapped: () => (0, Ph.e)(this, Rh)[Rh],
        busy: () => (0, Ph.e)(this, Kc)[Kc](),
        loadInFlight: () => (0, Ph.e)(this, Lh)[Lh],
        wI: () => (0, Ph.e)(this, Uh)[Uh],
        unload: () => {
          (0, Ph.e)(this, jc)[jc]()
        },
        load: () => (0, Ph.e)(this, cc)[cc]()
      })
    }

    function Ec(xx, Hx) {
      (0, Ph.e)(this, Ch)[Ch] ? (0, Ph.e)(this, Ch)[Ch].push([xx, Hx]): (0, Ph.e)(this, Pc)[Pc](((Ox, rx) => {
        const Kx = Ox.zJx(Hx.length);
        0 !== Kx && (new Uint8Array(rx.buffer, Kx, Hx.length).set(Hx), Ox.command(xx, Hx.length))
      }))
    }

    function Rc() {
      (0, Ph.e)(this, Vh)[Vh]++, (0, Ph.e)(this, Sc)[Sc]("Wo"), (0, Ph.e)(this, xc)[xc].stop(), this.deps.core.ccx(0), (0, Ph.e)(this, Nc)[Nc](), (0, Ph.e)(this, Rh)[Rh] || ((0, Ph.e)(this, eh)[eh] = null, this.deps.unload())
    }

    function Uc() {
      (0, Ph.e)(this, Pc)[Pc]((xx => {
        xx.free()
      })), (0, Ph.e)(this, ph)[ph] = null, (0, Ph.e)(this, Eh)[Eh] = null, (0, Ph.e)(this, vh)[vh] = null
    }

    function qc() {
      var xx;
      const Hx = this.deps.coreBuffer();
      return (null === (xx = (0, Ph.e)(this, kh)[kh]) || void 0 === xx ? void 0 : xx.buffer) !== Hx && ((0, Ph.e)(this, kh)[kh] = new Uint8Array(Hx)), (0, Ph.e)(this, kh)[kh]
    }

    function Lc() {
      var xx;
      const Hx = this.deps.coreBuffer();
      return (null === (xx = (0, Ph.e)(this, yh)[yh]) || void 0 === xx ? void 0 : xx.buffer) !== Hx && ((0, Ph.e)(this, yh)[yh] = new Uint32Array(Hx, 0, Hx.byteLength >>> 2)), (0, Ph.e)(this, yh)[yh]
    }

    function Vc(xx) {
      var Hx;
      const Ox = xx.buffer;
      return (null === (Hx = (0, Ph.e)(this, vh)[vh]) || void 0 === Hx ? void 0 : Hx.buffer) !== Ox && ((0, Ph.e)(this, vh)[vh] = new Uint8Array(Ox)), (0, Ph.e)(this, vh)[vh]
    }
    async function wc(xx) {
      await this.deps.staleOr(xx, (() => {
        this.deps.failed(sh)
      }))
    }

    function Bc(xx) {
      const Hx = (0, Ph.e)(this, ph)[ph],
        Ox = (0, Ph.e)(this, Eh)[Eh];
      if (Hx && Ox) return (0, Ph.e)(this, zc)[zc]((() => xx(Hx, Ox)))
    }

    function Zc(xx) {
      if (!(0, Ph.e)(this, Rh)[Rh]) try {
        return xx()
      } catch (Hx) {
        if (!(0, Ph.e)(this, Wc)[Wc](Hx)) throw Hx;
        return
      }
    }

    function gc(xx) {
      return xx instanceof WebAssembly.RuntimeError && ((0, Ph.e)(this, Rh)[Rh] = !0, (0, Ph.e)(this, ph)[ph] = null, (0, Ph.e)(this, Eh)[Eh] = null, (0, Ph.e)(this, vh)[vh] = null, (0, Ph.e)(this, eh)[eh] = null, (0, Ph.e)(this, gh)[gh] = null, (0, Ph.e)(this, Sc)[Sc]("trapped"), this.deps.core.ccx(0), (0, Ph.e)(this, xc)[xc].stop(), this.deps.crash(this.deps.markTrapped(xx)), this.deps.failed(nh), !0)
    }
    var Cc = Ox(41046);
    const kc = new Map([
      ["skyblock", () => Ox.e(61).then((() => Ox(41039)))]
    ]);

    function yc(xx) {
      const Hx = kc.get(xx);
      return Hx ? Hx().then((() => {
        const Hx = (0, Cc.c)(xx);
        if (!Hx) throw new Error(`${xx}'s replay hook module registered no hook`);
        return Hx
      })) : null
    }
    class vc {
      constructor(xx) {
        this.deps = xx, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(xx) {
        if (this.pending.clear(), xx === this.game && null !== this.hook) return void(this.all = !0);
        const Hx = ++this.generation;
        this.game = xx, this.hook = null, this.all = !1;
        const Ox = this.deps.loadHook(xx);
        null === Ox || void 0 === Ox || Ox.then((xx => {
          Hx === this.generation && (this.hook = xx, this.all = !0)
        }), (xx => {
          Hx === this.generation && this.deps.onError(xx)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(xx) {
        null === this.hook || this.all || this.pending.set(xx, !0)
      }
      entityInfoChanged(xx) {
        null === this.hook || this.all || this.pending.has(xx) || this.pending.set(xx, !1)
      }
      flush(xx) {
        const {
          hook: Hx
        } = this;
        if (null === Hx || !xx || !this.all && 0 === this.pending.size) return;
        const Ox = this.deps.cmd();
        if (null === Ox) return;
        const {
          api: rx
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: xx,
            count: Hx
          } = Hr(rx, this.ids);
          this.ids = xx;
          for (let Ox = 0; Ox < Hx; Ox++) this.pending.set(xx[Ox], !0)
        }
        const Kx = this.ids = Or(this.ids, this.pending.size);
        let hx = 0;
        for (const Sx of this.pending.keys()) Kx[hx++] = Sx;
        const cx = [],
          Jx = rr(rx, Kx, hx, ((xx, Hx) => {
            null !== Hx && cx.push({
              serverId: xx,
              info: Hx,
              spawned: !0 === this.pending.get(xx)
            })
          }));
        if (Jx) {
          this.pending.clear();
          for (const {
              serverId: xx,
              info: rx,
              spawned: Kx
            }
            of cx) try {
            Hx(rx, {
              setFacingTolerance: Hx => {
                null === Hx && Kx || WO(Ox, xx, Hx) || this.pending.set(xx, Kx)
              }
            })
          } catch (tx) {
            this.deps.onError(tx)
          }
        }
      }
    }
    var xJ = (0, zh.e)("bindings"),
      HJ = (0, zh.e)("module"),
      OJ = (0, zh.e)("memory"),
      rJ = (0, zh.e)("trapped"),
      KJ = (0, zh.e)("generation"),
      hJ = (0, zh.e)("loading"),
      cJ = (0, zh.e)("lend"),
      JJ = (0, zh.e)("givenUp"),
      tJ = (0, zh.e)("afterSave"),
      SJ = (0, zh.e)("opens"),
      DJ = (0, zh.e)("saveAskedAt"),
      oJ = (0, zh.e)("unload"),
      iJ = (0, zh.e)("dropModule"),
      XJ = (0, zh.e)("loadFailed"),
      IJ = (0, zh.e)("saveReadsBody"),
      jJ = (0, zh.e)("command"),
      NJ = (0, zh.e)("call"),
      AJ = (0, zh.e)("guard"),
      fJ = (0, zh.e)("trapOn");
    class TJ {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, fJ, {
          value: dJ
        }), Object.defineProperty(this, AJ, {
          value: uJ
        }), Object.defineProperty(this, NJ, {
          value: FJ
        }), Object.defineProperty(this, jJ, {
          value: YJ
        }), Object.defineProperty(this, IJ, {
          get: WJ,
          set: void 0
        }), Object.defineProperty(this, XJ, {
          value: zJ
        }), Object.defineProperty(this, iJ, {
          value: PJ
        }), Object.defineProperty(this, oJ, {
          value: aJ
        }), Object.defineProperty(this, xJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, KJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, cJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, DJ, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Ph.e)(this, HJ)[HJ] && null === (0, Ph.e)(this, tJ)[tJ]
      }
      async open(xx, Hx) {
        if ((0, Ph.e)(this, rJ)[rJ]) return ix.Lc.ModuleTrap;
        let Ox = (0, Ph.e)(this, xJ)[xJ];
        if (!Ox) {
          const xx = (0, Ph.e)(this, KJ)[KJ];
          (0, Ph.e)(this, hJ)[hJ]++;
          try {
            Ox = await this.deps.load()
          } catch (Kx) {
            return (0, Ph.e)(this, hJ)[hJ]--, xx !== (0, Ph.e)(this, KJ)[KJ] ? "stopped" : (0, Ph.e)(this, XJ)[XJ](Kx, Hx)
          }
          if ((0, Ph.e)(this, hJ)[hJ]--, xx !== (0, Ph.e)(this, KJ)[KJ]) return (0, Ph.e)(this, xJ)[xJ] || 0 !== (0, Ph.e)(this, hJ)[hJ] || (0, Ph.e)(this, rJ)[rJ] || this.deps.unload(), "stopped";
          if ((0, Ph.e)(this, rJ)[rJ]) return ix.Lc.ModuleTrap;
          const rx = Ox.Icx(),
            hx = this.deps.core.jcx();
          if (rx !== hx) return (0, Ph.e)(this, XJ)[XJ](new Error(`replay port version ${rx}, the core's ${hx}`), Hx);
          (0, Ph.e)(this, xJ)[xJ] = Ox
        }
        if (!(0, Ph.e)(this, HJ)[HJ]) {
          const xx = Ox;
          if (!(0, Ph.e)(this, AJ)[AJ]((() => {
              (0, Ph.e)(this, HJ)[HJ] = new xx.dJx, (0, Ph.e)(this, OJ)[OJ] = xx.GJx()
            }))) return ix.Lc.ModuleTrap
        }
        let rx = !1;
        return (0, Ph.e)(this, NJ)[NJ](((Hx, Ox) => {
          null !== (0, Ph.e)(this, tJ)[tJ] && Hx.step(0, 0);
          const Kx = Hx.stage(xx.length);
          0 !== Kx && (new Uint8Array(Ox.buffer, Kx, xx.length).set(xx), Hx.open(), (0, Ph.e)(this, JJ)[JJ] = (0, Ph.e)(this, cJ)[cJ], (0, Ph.e)(this, tJ)[tJ] = null, (0, Ph.e)(this, SJ)[SJ]++, rx = !0)
        })) ? rx ? "opening" : ix.Lc.TooLarge : ix.Lc.ModuleTrap
      }
      beforeFrame(xx) {
        const Hx = (0, Ph.e)(this, HJ)[HJ],
          Ox = (0, Ph.e)(this, OJ)[OJ];
        if (!Hx || !Ox || null !== (0, Ph.e)(this, tJ)[tJ]) return;
        const {
          core: rx
        } = this.deps, Kx = rx.icx(xx);
        if (Kx < 0) return;
        const hx = Math.floor(Kx);
        let cx, Jx;
        try {
          cx = Hx.step(hx, Kx - hx), Jx = Hx.WJx()
        } catch (Sx) {
          return void(0, Ph.e)(this, fJ)[fJ](Sx)
        }
        const tx = rx.hcx(1, cx);
        if (0 === tx) {
          const xx = (0, Ph.e)(this, NJ)[NJ]((xx => {
            xx.close()
          }));
          if (!xx) return;
          return (0, Ph.e)(this, IJ)[IJ] ? (0, Ph.e)(this, tJ)[tJ] = "drop" : (0, Ph.e)(this, iJ)[iJ](), void rx.ocx(ix.Lc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), tx, cx).set(new Uint8Array(Ox.buffer, Jx, cx))
      }
      play() {
        (0, Ph.e)(this, jJ)[jJ]((xx => {
          xx.play()
        }))
      }
      pause() {
        (0, Ph.e)(this, jJ)[jJ]((xx => {
          xx.pause()
        }))
      }
      seek(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.seek(xx, Hx)
        }))
      }
      setMark(xx, Hx) {
        return (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.bJx(xx, Hx)
        }))
      }
      addKeyframe(xx, Hx) {
        return (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.MJx(xx[0], xx[1], xx[2], Hx[0], Hx[1], Hx[2])
        }))
      }
      setKeyframe(xx, Hx) {
        return (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.QJx(xx, Hx)
        }))
      }
      moveKeyframe(xx, Hx) {
        return (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.mJx(xx, Hx)
        }))
      }
      deleteKeyframes(xx, Hx) {
        return (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.sJx(xx, Hx)
        }))
      }
      crop(xx, Hx) {
        return null === (0, Ph.e)(this, cJ)[cJ] && (0, Ph.e)(this, jJ)[jJ]((Ox => {
          Ox.crop(xx, Hx)
        }))
      }
      beginSave() {
        const xx = (0, Ph.e)(this, DJ)[DJ];
        if ((0, Ph.e)(this, DJ)[DJ] = null, null !== xx && xx !== (0, Ph.e)(this, SJ)[SJ]) return null;
        let Hx = 0,
          Ox = null;
        if ((0, Ph.e)(this, NJ)[NJ](((xx, rx) => {
            Hx = xx.save(), 0 !== Hx && (Ox = new Uint8Array(rx.buffer, xx.nJx(), xx.lJx()).slice())
          })), 0 === Hx || !Ox) return null;
        const rx = {
          headLen: Hx,
          editState: Ox,
          givenUp: () => (0, Ph.e)(this, JJ)[JJ] === rx,
          head: (xx, Hx) => {
            if ((0, Ph.e)(this, cJ)[cJ] !== rx || !(0, Ph.e)(this, IJ)[IJ]) return null;
            let Ox = null;
            return (0, Ph.e)(this, NJ)[NJ](((rx, Kx) => {
              const hx = rx.eJx();
              0 !== hx && xx >= 0 && Hx >= 0 && xx + Hx <= hx && (Ox = new Uint8Array(Kx.buffer, rx.pJx() + xx, Hx))
            })), Ox
          },
          end: () => {
            if ((0, Ph.e)(this, cJ)[cJ] !== rx) return;
            (0, Ph.e)(this, cJ)[cJ] = null, (0, Ph.e)(this, JJ)[JJ] = null, (0, Ph.e)(this, NJ)[NJ]((xx => {
              xx.EJx()
            }));
            const xx = (0, Ph.e)(this, tJ)[tJ];
            (0, Ph.e)(this, tJ)[tJ] = null, "unload" === xx ? (0, Ph.e)(this, oJ)[oJ]() : "drop" === xx && (0, Ph.e)(this, iJ)[iJ]()
          }
        };
        return (0, Ph.e)(this, cJ)[cJ] = rx, rx
      }
      askSave() {
        (0, Ph.e)(this, DJ)[DJ] = (0, Ph.e)(this, SJ)[SJ]
      }
      setSpeed(xx) {
        (0, Ph.e)(this, jJ)[jJ]((Hx => {
          Hx.RJx(xx)
        }))
      }
      setCameraMode(xx) {
        (0, Ph.e)(this, jJ)[jJ]((Hx => {
          Hx.UJx(xx)
        }))
      }
      close() {
        (0, Ph.e)(this, jJ)[jJ]((xx => {
          xx.close()
        }))
      }
      stop() {
        (0, Ph.e)(this, KJ)[KJ]++, (0, Ph.e)(this, IJ)[IJ] && ((0, Ph.e)(this, NJ)[NJ]((xx => {
          xx.close()
        })), (0, Ph.e)(this, HJ)[HJ]) ? (0, Ph.e)(this, tJ)[tJ] = "unload" : (0, Ph.e)(this, oJ)[oJ]()
      }
    }

    function aJ() {
      (0, Ph.e)(this, iJ)[iJ](), (0, Ph.e)(this, rJ)[rJ] || ((0, Ph.e)(this, xJ)[xJ] = null, this.deps.unload())
    }

    function PJ() {
      (0, Ph.e)(this, NJ)[NJ]((xx => {
        xx.free()
      })), (0, Ph.e)(this, HJ)[HJ] = null, (0, Ph.e)(this, OJ)[OJ] = null
    }
    async function zJ(xx, Hx) {
      return await this.deps.staleOr(xx, (() => {}), {
        beforeReload: Hx
      }) ? "reloading" : ix.Lc.ModuleLoad
    }

    function WJ() {
      return null !== (0, Ph.e)(this, cJ)[cJ] && (0, Ph.e)(this, JJ)[JJ] !== (0, Ph.e)(this, cJ)[cJ]
    }

    function YJ(xx) {
      return null === (0, Ph.e)(this, tJ)[tJ] && (0, Ph.e)(this, NJ)[NJ](xx)
    }

    function FJ(xx) {
      const Hx = (0, Ph.e)(this, HJ)[HJ],
        Ox = (0, Ph.e)(this, OJ)[OJ];
      return !(!Hx || !Ox) && (0, Ph.e)(this, AJ)[AJ]((() => {
        xx(Hx, Ox)
      }))
    }

    function uJ(xx) {
      if ((0, Ph.e)(this, rJ)[rJ]) return !1;
      try {
        return xx(), !0
      } catch (Hx) {
        return (0, Ph.e)(this, fJ)[fJ](Hx), !1
      }
    }

    function dJ(xx) {
      if (!(xx instanceof WebAssembly.RuntimeError)) throw xx;
      (0, Ph.e)(this, rJ)[rJ] = !0, (0, Ph.e)(this, HJ)[HJ] = null, (0, Ph.e)(this, OJ)[OJ] = null, (0, Ph.e)(this, xJ)[xJ] = null, this.deps.crash(this.deps.markTrapped(xx)), this.deps.core.ocx(ix.Lc.ModuleTrap)
    }
    var GJ = Ox(7785),
      bJ = Ox(43620);
    const MJ = "[bloxd-wasm-client]";
    const QJ = String(kK);

    function mJ(xx) {
      return null === xx || xx === QJ ? void 0 : xx
    }

    function sJ(xx) {
      var Hx, Ox, rx, Kx, hx, Jx, tx;
      switch (xx.what) {
        case ix.Qc.FlyingText: {
          let Hx;
          try {
            Hx = JSON.parse(xx.contentJson)
          } catch (Sx) {
            return void console.warn(`${MJ} a replay's flying text isn't JSON`, Sx)
          }
          cx.j.ao("forceFlyingMiddleMessage", {
            content: Hx,
            Ex: xx.Ex,
            angle: xx.angle,
            Rx: xx.Rx
          });
          break
        }
        case ix.Qc.PlayerKilled:
          (0, bJ.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Hx = mJ(xx.dead)) && void 0 !== Hx ? Hx : "",
              killerEId: mJ(xx.killer),
              withItem: null !== (Ox = xx.withItem) && void 0 !== Ox ? Ox : "",
              killstreak: xx.killstreak
            }
          });
          break;
        case ix.Qc.Killfeed:
          (0, bJ.f)({
            kind: "custom",
            body: {
              killer: {
                eId: mJ(xx.killerId),
                name: null !== (rx = xx.killerName) && void 0 !== rx ? rx : void 0,
                colour: null !== (Kx = xx.killerColour) && void 0 !== Kx ? Kx : void 0
              },
              victim: {
                eId: mJ(xx.victimId),
                name: null !== (hx = xx.victimName) && void 0 !== hx ? hx : void 0,
                colour: null !== (Jx = xx.victimColour) && void 0 !== Jx ? Jx : void 0
              },
              withItem: null !== (tx = xx.withItem) && void 0 !== tx ? tx : ""
            }
          })
      }
    }
    const nJ = "[bloxd-wasm-client]";

    function lJ(xx) {
      if (void 0 === xx || null === xx || "" === xx) return null;
      const Hx = Number(xx);
      return Number.isInteger(Hx) && Hx > kK && Hx <= 2147483647 ? Hx : null
    }

    function eJ(xx) {
      return {
        id: lJ(xx.eId),
        name: "string" === typeof xx.name ? xx.name : null,
        colour: "string" === typeof xx.colour ? xx.colour : null
      }
    }

    function pJ(xx) {
      const Hx = (0, Jh.j)(Sr.dc.PlayerKilled, (Hx => {
          var Ox, rx;
          const Kx = (0, ch.g)(Hx);
          if (!(0, ch.b)(Kx)) return;
          const {
            deadEId: hx,
            killerEId: cx,
            withItem: Jx,
            killstreak: tx
          } = Kx;
          xx.recordPlayerKilled(null !== (Ox = lJ(hx)) && void 0 !== Ox ? Ox : kK, null !== (rx = lJ(cx)) && void 0 !== rx ? rx : kK, "number" === typeof tx ? tx : 0, "string" === typeof Jx ? Jx : "")
        })),
        Ox = (0, Jh.j)(Sr.dc.CustomKillfeed, (Hx => {
          const Ox = (0, ch.g)(Hx);
          if (!(0, ch.b)(Ox) || !(0, ch.b)(Ox.killer) || !(0, ch.b)(Ox.victim)) return;
          const {
            killer: rx,
            victim: Kx,
            withItem: hx
          } = Ox;
          xx.recordKillfeed(eJ(rx), eJ(Kx), "string" === typeof hx ? hx : null)
        }));
      return () => {
        Hx(), Ox()
      }
    }

    function EJ(xx) {
      let Hx = null;
      const Ox = () => {
        const {
          enableClipping: Ox,
          clipDurationSeconds: Kx
        } = rx.b.get("clientEscMenuOptions"), hx = `${Ox}:${Kx}`;
        hx !== Hx && (Hx = hx, xx.recorder.setPrefs(Ox, Kx))
      };
      return Ox(), (0, cx.m)("appManagerUpdated|clientEscMenuOptions", Ox)
    }
    const RJ = "replayModule",
      UJ = "recorderModule",
      qJ = 64 << 20;

    function LJ(xx, Hx, Ox) {
      return function() {
        return xx.isStopped ? Ox : Hx(...arguments)
      }
    }
    const VJ = {
      open: () => Promise.reject(new Error(UK.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function wJ() {
      return Ox.e(78).then((() => Ox(65493)))
    }

    function BJ(xx) {
      (0, UK.h)({
        text: xx,
        type: "Error"
      })
    }
    class ZJ {
      constructor(xx) {
        this.deps = xx, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Hx,
          api: rx,
          core: Kx
        } = xx, hx = () => xx.memory().buffer, cx = () => Hx.isStopped ? null : Hx.rings.cmd, Jx = LJ(Hx, ((xx, Hx) => Kx.hcx(xx, Hx)), 0), tx = () => Kx.jcx();
        let Sx = null;
        this.replay = new TJ({
          core: {
            icx: LJ(Hx, (xx => Kx.icx(xx)), -1),
            hcx: Jx,
            jcx: tx,
            ocx: LJ(Hx, (xx => {
              Kx.ocx(xx)
            }), void 0)
          },
          coreBuffer: hx,
          load: async () => (Sx = await Ox.e(79).then((() => Ox(65501))), Sx.loadReplayModule()),
          unload: () => {
            var xx;
            null === (xx = Sx) || void 0 === xx || xx.unloadReplayModule()
          },
          markTrapped: xx => Sx ? Sx.markReplayTrapped(xx) : new Error(String(xx)),
          staleOr: (Hx, Ox, rx) => xx.staleOr(RJ, Hx, Ox, rx),
          crash: Hx => {
            xx.reportFault(RJ, Hx)
          }
        });
        let Dx = null;
        this.recorder = new Yc({
          core: {
            ccx: LJ(Hx, (xx => Kx.ccx(xx)), 0),
            Jcx: LJ(Hx, (xx => Kx.Jcx(xx)), 0),
            hcx: Jx,
            jcx: tx
          },
          coreCommand: (xx, Hx) => {
            var Ox, rx;
            return null !== (Ox = null === (rx = cx()) || void 0 === rx ? void 0 : rx.writeCmd(xx, 0, Hx)) && void 0 !== Ox && Ox
          },
          coreBuffer: hx,
          load: async () => (Dx = await wJ(), Dx.loadRecorderModule()),
          prefetch: () => {
            wJ().then((xx => xx.prefetchRecorderModule())).catch((xx => {
              console.warn(`${nJ} the recorder module didn't prefetch, so a save loads it:`, xx)
            }))
          },
          unload: () => {
            var xx;
            null === (xx = Dx) || void 0 === xx || xx.unloadRecorderModule()
          },
          markTrapped: xx => Dx ? Dx.markRecorderTrapped(xx) : new Error(String(xx)),
          memoryBytes: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = Dx) || void 0 === Hx ? void 0 : Hx.recorderMemoryBytes()) && void 0 !== xx ? xx : 0
          },
          staleOr: (Hx, Ox) => xx.staleOr(UJ, Hx, Ox),
          crash: Hx => {
            xx.reportFault(UJ, Hx)
          },
          allowed: () => !0 === xx.options.get("canRecordReplays"),
          failed: xx => {
            this.runtime.recorder.stopped(), BJ(xx)
          },
          events: (xx, Hx) => {
            this.runtime.recorderEvents(xx, Hx)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: BJ,
          unixNow: () => Date.now()
        });
        const ox = new CK({
          core: {
            Mcx: LJ(Hx, (xx => Kx.Mcx(xx)), 0),
            Scx: LJ(Hx, (() => {
              Kx.Scx()
            }), void 0),
            NA: LJ(Hx, (() => Kx.NA()), 0),
            Xcx: LJ(Hx, (() => Kx.Xcx()), 0)
          },
          buffer: hx,
          apiView: () => rx.apiView,
          cmd: cx,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new vc({
          api: rx,
          cmd: cx,
          loadHook: yc,
          onError: xx => {
            console.warn(`${nJ} the recorded game's replay hooks:`, xx)
          }
        });
        const ix = new hh({
          client: ox,
          buffer: hx,
          setHoldDraws: xx => {
            Hx.setHoldDraws(xx)
          },
          notify: UK.h,
          onRecorderState: () => {
            var xx;
            null === (xx = (0, LK.f)()) || void 0 === xx || xx.recorderChanged()
          },
          onViewerChange: () => {
            var xx;
            null === (xx = (0, LK.f)()) || void 0 === xx || xx.viewerChanged()
          },
          onReplayOption: Hx => {
            ! function(xx, Hx) {
              var Ox, rx;
              const Kx = Sr.lb[Hx.key];
              if (void 0 === Kx) return;
              let hx = null !== (Ox = Hx.value) && void 0 !== Ox ? Ox : JSON.parse(JSON.stringify(null !== (rx = GJ.e[Kx]) && void 0 !== rx ? rx : null));
              if (null !== Hx.value && Hx.key < Sr.Kb.Environment && "string" === typeof hx) try {
                hx = JSON.parse(hx)
              } catch (cx) {
                return void console.warn(`${MJ} a replay's ${Kx} isn't JSON`, cx)
              }
              xx.applyNewClientOptions({
                [Kx]: hx
              })
            }(xx.options, Hx)
          },
          onReplayUiEvent: sJ,
          onReplayOpened: Hx => {
            this.entityHooks.opened((0, dx.Yb)(Hx)), xx.replayShaderPack(Hx)
          },
          meshPending: () => {
            var xx, Ox;
            return null !== (xx = null === (Ox = Hx.lastHeader) || void 0 === Ox ? void 0 : Ox.renderPending) && void 0 !== xx ? xx : 0
          },
          viewerOpen: qK.d,
          download: xx => {
            (0, EK.h)(xx)
          }
        });
        this.runtime = ix, rx.replay = ix.sink, (0, LK.o)(ix);
        const Xx = new Dh({
          live: () => {
            var xx;
            return !Hx.isStopped && !0 === (null === (xx = ix.currentViewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          cmd: cx,
          dragScale: Th
        });
        this.freecam = Xx, (0, LK.k)(Xx), this.recordedOptions = function(xx, Hx) {
          const Ox = Sr.lb,
            rx = Ox.map(((Ox, rx) => Hx.subscribe(Ox, (Hx => {
              xx.setOption(rx, Hx)
            }))));
          return {
            sendAll() {
              xx.setAllOptions(Ox.map((xx => Hx.get(xx))))
            },
            stop() {
              for (const xx of rx) xx()
            }
          }
        }(ix.recorder, xx.options), this.stops = [(0, Tr.l)((xx => {
          Xx.flush();
          try {
            this.replay.beforeFrame(xx)
          } catch (Hx) {
            this.deps.reportFault("replayFrame", Hx)
          }
        })), (0, Tr.v)(((xx, Hx) => {
          try {
            this.recorder.afterFrame(), Hx && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Ox) {
            this.deps.reportFault("recorderFrame", Ox)
          }
          try {
            ix.afterFrame(xx)
          } catch (Ox) {
            this.deps.reportFault("replayRuntime", Ox)
          }
        })), EJ(ix), () => {
          this.recordedOptions.stop()
        }, pJ(ix.recorder), (0, th.k)((xx => {
          let {
            action: Hx,
            down: Ox
          } = xx;
          var rx;
          Ox && (null === (rx = (0, LK.f)()) || void 0 === rx || rx.keyDown(Hx))
        }))];
        const Ix = () => {
          const xx = ix.currentViewer;
          return !0 === (null === xx || void 0 === xx ? void 0 : xx.isOpen) ? xx : null
        };
        (0, RK.d)({
          open: (xx, Hx) => this.open(xx, Hx),
          replayKey: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = Ix()) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== xx ? xx : null
          },
          maxBytes: qJ,
          saveRefusal: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = Ix()) || void 0 === Hx ? void 0 : Hx.saveRefusal) && void 0 !== xx ? xx : null
          },
          encode: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = Ix()) || void 0 === Hx ? void 0 : Hx.save()) && void 0 !== xx ? xx : Promise.resolve(null)
          },
          fileHandle: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = ix.currentViewer) || void 0 === Hx ? void 0 : Hx.fileHandle) && void 0 !== xx ? xx : null
          },
          markSaved: (xx, Hx) => {
            var Ox;
            null === (Ox = ix.currentViewer) || void 0 === Ox || Ox.markSaved(xx, Hx)
          }
        })
      }
      netEvent(xx) {
        if ("connection" === xx.type)
          if (xx.phase === ix.A.Activated) {
            this.activeConn = xx.conn;
            const Hx = this.deps.sessionInfo(xx.conn);
            null !== Hx && (this.runtime.activated({
              lobbyType: (0, Gx.v)(Hx.lobbyName),
              gameNameWithVariation: Hx.gameNameWithVariation,
              lobbyName: Hx.lobbyName
            }), this.recordedOptions.sendAll())
          } else xx.phase !== ix.A.Left && xx.phase !== ix.A.Closed || xx.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const xx of this.stops) xx();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, LK.h)() === this.runtime && (0, LK.o)(null), (0, LK.g)() === this.freecam && (0, LK.k)(null), (0, RK.d)(VJ), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(xx, Hx) {
        const {
          running: Ox
        } = this.deps;
        if (Ox.isStopped) throw new Error(UK.d.coreStopped.text);
        if (xx.byteLength > qJ) throw new Error(UK.d.cantOpen.text);
        let rx;
        try {
          rx = await async function(xx) {
            const Hx = await xx.loadViewer();
            return Hx.inPlayback || (0, Tr.J)().leaveGame(null), Hx
          }(this.runtime)
        } catch (Kx) {
          throw console.warn(`${nJ} the replay viewer didn't load`, Kx), new Error(UK.d.viewerLoadFailed.text)
        }
        if (Ox.isStopped) throw new Error(UK.d.coreStopped.text);
        await rx.open(xx, Hx)
      }
    }
    var gJ = Ox(38302),
      CJ = Ox(38395),
      kJ = Ox(43550),
      yJ = Ox(43594),
      vJ = Ox(2677);
    const xt = [1e3, 3e3, 9e3];
    class Ht {
      constructor(xx) {
        this.host = xx, this.sets = new Map, this.table = [], this.generation = 0, this.wI = !1
      }
      onEvent(xx) {
        const Hx = function(xx) {
          if (xx.byteLength !== ix._c) return null;
          const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          return {
            want: Hx.getUint16(0, !0),
            release: Hx.getUint16(2, !0)
          }
        }(xx);
        Hx && !this.wI && (Hx.release !== ix.cd && this.release(Hx.release), Hx.want !== ix.cd && this.want(Hx.want))
      }
      reset(xx) {
        if (!this.wI) {
          for (const [xx, Hx] of this.sets) "ready" === Hx.state && this.releaseAll(Hx.distinct), this.sets.delete(xx);
          this.table = xx, this.generation++
        }
      }
      dispose() {
        if (this.wI) return;
        this.wI = !0, this.generation++, this.table = [];
        const xx = [...this.sets.values()];
        this.sets.clear();
        let Hx = null;
        for (const rx of xx)
          for (const xx of "ready" === rx.state ? rx.distinct : []) try {
            this.host.Ihx(xx)
          } catch (Ox) {
            Hx ??= {
              error: Ox
            }
          }
        if (Hx) throw Hx.error
      }
      isReady(xx) {
        var Hx;
        return "ready" === (null === (Hx = this.sets.get(xx)) || void 0 === Hx ? void 0 : Hx.state)
      }
      want(xx) {
        const Hx = this.sets.get(xx);
        if ("loading" === (null === Hx || void 0 === Hx ? void 0 : Hx.state)) return Hx.wanted = !0, void this.capAnswer(xx, Hx);
        if ("ready" === (null === Hx || void 0 === Hx ? void 0 : Hx.state)) return void this.host.sendReady(rt(xx, Hx.images, Hx.size));
        const Ox = this.table[xx];
        if (!Ox || 1 !== Ox.urls.length && Ox.urls.length !== Sr._b.CubeFaces) return this.host.sendReady(Kt(xx)), void this.host.onLoadFailed(xx, "", new Error(`no image set ${xx}`));
        const rx = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(xx, rx), this.load(xx, Ox, rx, this.generation, 0), this.capAnswer(xx, rx)
      }
      capAnswer(xx, Hx) {
        this.host.wait(4e3, (() => {
          this.sets.get(xx) === Hx && Hx.wanted && this.host.sendReady(Kt(xx))
        }))
      }
      load(xx, Hx, Ox, rx, Kx) {
        const hx = [...new Set(Hx.urls)];
        Promise.allSettled(hx.map((xx => this.host.loadImage(xx, Hx.orientation)))).then((cx => {
          const Jx = cx.flatMap((xx => "fulfilled" === xx.status ? [xx.value] : [])),
            tx = rx === this.generation && this.sets.get(xx) === Ox,
            Sx = cx.findIndex((xx => "rejected" === xx.status));
          if (!tx || !Ox.wanted) return this.wI ? void this.releaseAfterDispose(Jx.map(Ot)) : (this.releaseAll(Jx.map(Ot)), void(tx && this.sets.delete(xx)));
          Sx < 0 ? this.loaded(xx, Hx, hx, Jx) : (this.releaseAll(Jx.map(Ot)), this.host.sendReady(Kt(xx)), Kx < xt.length ? this.host.wait(xt[Kx], (() => {
            rx === this.generation && this.sets.get(xx) === Ox && (Ox.wanted ? this.load(xx, Hx, Ox, rx, Kx + 1) : this.sets.delete(xx))
          })) : (this.sets.delete(xx), this.host.onLoadFailed(xx, hx[Sx], cx[Sx].reason)))
        }))
      }
      loaded(xx, Hx, Ox, rx) {
        const [Kx] = rx, hx = [Kx.width, Kx.height], cx = rx.every((xx => xx.width === hx[0] && xx.height === hx[1])), Jx = Hx.urls.length === Sr._b.CubeFaces;
        if (!cx || hx[0] <= 0 || hx[1] <= 0 || hx[0] > 65535 || hx[1] > 65535 || Jx && hx[0] !== hx[1]) {
          this.releaseAll(rx.map(Ot)), this.sets.delete(xx), this.host.sendReady(Kt(xx));
          const Ox = rx.map((xx => `${xx.width}x${xx.height}`));
          return void this.host.onLoadFailed(xx, Hx.urls[0], new Error(`set ${xx}'s images can't make its texture: ${Ox.join(", ")}`))
        }
        const tx = Hx.urls.map((xx => rx[Ox.indexOf(xx)].id)),
          Sx = rx.map(Ot);
        this.sets.set(xx, {
          state: "ready",
          images: tx,
          distinct: Sx,
          size: hx
        }), this.host.sendReady(rt(xx, tx, hx))
      }
      release(xx) {
        const Hx = this.sets.get(xx);
        "loading" === (null === Hx || void 0 === Hx ? void 0 : Hx.state) ? Hx.wanted = !1: "ready" === (null === Hx || void 0 === Hx ? void 0 : Hx.state) && (this.releaseAll(Hx.distinct), this.sets.delete(xx))
      }
      releaseAll(xx) {
        for (const Hx of xx) this.host.Ihx(Hx)
      }
      releaseAfterDispose(xx) {
        for (const Hx of xx) try {
          this.host.Ihx(Hx)
        } catch {}
      }
    }

    function Ot(xx) {
      return xx.id
    }

    function rt(xx, Hx, Ox) {
      const rx = new Uint8Array(Sr._b.SkyImagesReadyBytes),
        Kx = new DataView(rx.buffer);
      return Kx.setUint16(0, xx, !0), Kx.setUint16(2, Hx.length, !0), Kx.setUint16(4, Ox[0], !0), Kx.setUint16(6, Ox[1], !0), Hx.slice(0, Sr._b.CubeFaces).forEach(((xx, Hx) => {
        Kx.setUint32(8 + 4 * Hx, xx, !0)
      })), rx
    }

    function Kt(xx) {
      const Hx = new Uint8Array(Sr._b.SkyImagesReadyBytes),
        Ox = new DataView(Hx.buffer);
      return Ox.setUint16(0, xx, !0), Ox.setUint16(2, Sr._b.Failed, !0), Hx
    }
    let ht = Promise.resolve();
    async function ct(xx, Hx) {
      let Ox;
      try {
        Ox = await (0, vJ.B)(xx)
      } catch (hx) {
        throw new kJ.d("fetch", xx, {
          cause: hx
        })
      }
      const rx = ht.then((() => async function(xx, Hx) {
        const Ox = new Blob([xx.slice()]);
        let rx = await createImageBitmap(Ox, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Hx
        });
        const Kx = 1024 / Math.max(rx.width, rx.height);
        if (Kx < 1) {
          const xx = rx;
          try {
            rx = await createImageBitmap(xx, {
              resizeWidth: Math.max(1, Math.round(xx.width * Kx)),
              resizeHeight: Math.max(1, Math.round(xx.height * Kx)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            xx.close()
          }
        }
        return rx
      }(Ox, Hx)));
      let Kx;
      ht = rx.catch((() => {}));
      try {
        Kx = await rx
      } catch (hx) {
        throw new kJ.d("decode", xx, {
          cause: hx
        })
      }
      return {
        id: (0, kJ.q)(Kx),
        width: Kx.width,
        height: Kx.height
      }
    }
    var Jt = Ox(2578),
      tt = Ox(35764),
      St = Ox(41614);
    const Dt = Jt.f.length,
      ot = new Set([...Jt.f, "earth"]);

    function it(xx) {
      const Hx = [],
        Ox = [],
        rx = (xx, rx) => {
          if ("custom" === rx.type) {
            Ox.push({
              id: xx,
              kind: Sr._b.KindCustom,
              set: Hx.length,
              earth: null
            });
            const Kx = [rx.px, rx.py, rx.pz, rx.nx, rx.ny, rx.nz];
            Hx.push({
              urls: (0, St.e)(Kx),
              orientation: "none"
            })
          } else Ox.push({
            id: xx,
            kind: Sr._b.KindEarth,
            set: 0,
            earth: rx
          })
        };
      Jt.f.forEach(((Hx, Ox) => {
        var Kx;
        rx(Ox, null !== (Kx = Xt(xx[Hx])) && void 0 !== Kx ? Kx : tt.m[Hx])
      }));
      const Kx = Xt(xx.earth);
      "earth" === (null === Kx || void 0 === Kx ? void 0 : Kx.type) && rx(Dt, Kx);
      const hx = new TextEncoder,
        cx = [],
        Jx = [];
      for (const [Xx, Ix] of Object.entries(xx)) {
        const xx = ot.has(Xx) ? null : Xt(Ix);
        if (null === xx) continue;
        const Hx = hx.encode(Xx);
        Hx.length > 255 ? Jx.push(`Ignoring texture pack skybox ${Xx}, whose name is over 255 bytes`) : cx.length === Sr._b.MaxAdded ? Jx.push(`Ignoring texture pack skybox ${Xx}, past the ${Sr._b.MaxAdded} skies a pack can add`) : (cx.push(Hx), rx(Sr._b.AddedId, xx))
      }
      const tx = Hx.length;
      Hx.push({
        urls: tt.f.map((xx => tt.i + xx)),
        orientation: "none"
      }), Hx.push({
        urls: [tt.l],
        orientation: "flipY"
      }), Hx.push({
        urls: [tt.e],
        orientation: "flipY"
      });
      const Sx = Sr._b.SkyTableHeaderBytes + Ox.length * Sr._b.SkyTableEntryBytes,
        Dx = new Uint8Array(Sx + cx.reduce(((xx, Hx) => xx + 1 + Hx.length), 0)),
        ox = new DataView(Dx.buffer);
      ox.setUint16(0, tx, !0), ox.setUint16(2, tx + 1, !0), ox.setUint16(4, tx + 2, !0), ox.setUint16(6, Ox.length, !0), Ox.forEach(((xx, Hx) => {
        const Ox = Sr._b.SkyTableHeaderBytes + Hx * Sr._b.SkyTableEntryBytes;
        ox.setUint16(Ox, xx.id, !0), ox.setUint8(Ox + 2, xx.kind);
        const rx = Ox + 4;
        xx.earth ? function(xx, Hx, Ox) {
          const rx = xx;
          let Kx = 0,
            hx = 0;
          for (const [cx, Jx] of It) {
            const xx = rx[cx];
            "number" === typeof xx && Number.isFinite(xx) && (Hx.setFloat32(Ox + 4 * Jx, xx, !0), Kx |= 1 << Jx)
          }
          for (const [cx, Jx, tx] of jt) {
            const xx = rx[cx];
            Array.isArray(xx) && 3 === xx.length && xx.every((xx => "number" === typeof xx && Number.isFinite(xx))) && (xx.forEach(((xx, rx) => {
              Hx.setFloat32(Ox + tx + 4 * rx, xx, !0)
            })), Kx |= Jx)
          }
          Nt.forEach(((xx, hx) => {
            let [cx, Jx] = xx;
            const tx = rx[cx];
            "number" === typeof tx && Number.isFinite(tx) && (Hx.setFloat32(Ox + Sr.s.CameraOffsetAt + 4 * hx, tx, !0), Kx |= Jx)
          }));
          for (const [cx, Jx] of At) {
            const xx = rx[cx];
            null !== xx && void 0 !== xx && (Kx |= Jx, xx && (hx |= Jx >>> 14))
          }
          Hx.setUint32(Ox + Sr.s.PresentAt, Kx, !0), Hx.setUint8(Ox + Sr.s.FlagsAt, hx)
        }(xx.earth, ox, rx) : ox.setUint16(rx, xx.set, !0)
      }));
      let ix = Sx;
      for (const Xx of cx) Dx[ix] = Xx.length, Dx.set(Xx, ix + 1), ix += 1 + Xx.length;
      return {
        payload: Dx,
        sets: Hx,
        leftOut: Jx
      }
    }

    function Xt(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Hx = xx;
      if ("earth" === Hx.type) return xx;
      return "custom" === Hx.type && ["px", "py", "pz", "nx", "ny", "nz"].every((xx => {
        const Ox = Hx[xx];
        return "string" === typeof Ox && Ox.length > 0
      })) ? xx : null
    }
    const It = [
        ["inclination", Sr.s.Inclination],
        ["turbidity", Sr.s.Turbidity],
        ["luminance", Sr.s.Luminance],
        ["rayleigh", Sr.s.Rayleigh],
        ["mieCoefficient", Sr.s.MieCoefficient],
        ["mieDirectionalG", Sr.s.MieDirectionalG],
        ["distance", Sr.s.Distance],
        ["azimuth", Sr.s.Azimuth]
      ],
      jt = [
        ["sunPosition", Sr.s.SunPosition, Sr.s.SunPositionAt],
        ["up", Sr.s.Up, Sr.s.UpAt],
        ["vertexTint", Sr.s.VertexTint, Sr.s.VertexTintAt]
      ],
      Nt = [
        ["xCameraOffset", Sr.s.CameraOffsetX],
        ["yCameraOffset", Sr.s.CameraOffsetY],
        ["zCameraOffset", Sr.s.CameraOffsetZ]
      ],
      At = [
        ["useSunPosition", Sr.s.UseSunPosition],
        ["dithering", Sr.s.Dithering],
        ["infiniteDistance", Sr.s.InfiniteDistance]
      ];

    function ft(xx, Hx, Ox) {
      const rx = new Pt({
        writeCmd: xx,
        warn: Hx,
        followPack: Tt(Ox, Hx)
      });
      return rx.start(), rx
    }

    function Tt(xx, Hx) {
      return Ox => {
        let rx = () => {};
        const Kx = xx((xx => {
          rx(), rx = () => {}, null !== xx ? rx = xx.subscribe((xx => {
            Ox(function(xx, Hx, Ox) {
              if ("object" !== typeof xx || null === xx) return null;
              const rx = xx.skyBoxes;
              if ("object" !== typeof rx || null === rx) return null;
              if ("player" === Hx) return rx;
              return Object.fromEntries(Object.entries(rx).filter((xx => {
                let [Hx, rx] = xx;
                return !! function(xx) {
                  if ("object" !== typeof xx || null === xx) return !1;
                  return "earth" === xx.type || Object.entries(xx).every((xx => {
                    let [Hx, Ox] = xx;
                    return "type" === Hx || ("" === (rx = Ox) || null !== function(xx) {
                      var Hx, Ox, rx;
                      return "string" !== typeof xx ? null : null !== (Hx = null === (Ox = zt.exec(xx)) || void 0 === Ox || null === (rx = Ox.groups) || void 0 === rx ? void 0 : rx.base64) && void 0 !== Hx ? Hx : null
                    }(rx));
                    var rx
                  }))
                }(rx) || (Ox(`Ignoring texture pack skybox ${Hx}, whose faces are not all data URLs`, null), !1)
              })))
            }(xx.pack, null === xx.gameSource ? "player" : "customGame", Hx))
          })) : Ox(null)
        }));
        return () => {
          Kx(), rx()
        }
      }
    }
    class Pt {
      constructor(xx) {
        var Hx, Ox, rx;
        this.host = xx, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.wI = !1, this.wait = null !== (Hx = xx.wait) && void 0 !== Hx ? Hx : (xx, Hx) => {
          setTimeout(Hx, xx)
        }, this.loader = new Ht({
          loadImage: null !== (Ox = xx.loadImage) && void 0 !== Ox ? Ox : ct,
          Ihx: null !== (rx = xx.Ihx) && void 0 !== rx ? rx : kJ.t,
          sendReady: xx => {
            this.queue.push({
              kind: Sr._b.SkyImagesReady,
              payload: xx
            })
          },
          onLoadFailed: (Hx, Ox, rx) => {
            xx.warn(`sky image set ${Hx} (${Ox}) didn't load: the last sky stays`, rx)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(yJ.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((xx => {
          this.write(null !== xx && void 0 !== xx ? xx : {})
        }))
      }
      onEvent(xx) {
        this.loader.onEvent(xx)
      }
      drain() {
        if (0 === this.queue.length) return;
        let xx = 0;
        for (; xx < this.queue.length && this.host.writeCmd(this.queue[xx].kind, 0, this.queue[xx].payload);) xx++;
        xx > 0 && this.queue.splice(0, xx)
      }
      dispose() {
        this.wI = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(xx) {
        if (this.wI) return;
        const Hx = it(xx);
        if (!(this.written && (Ox = this.written, rx = Hx, Ox.payload.length === rx.payload.length && Ox.payload.every(((xx, Hx) => xx === rx.payload[Hx])) && Ox.sets.length === rx.sets.length && Ox.sets.every(((xx, Hx) => {
            const Ox = rx.sets[Hx];
            return xx.orientation === Ox.orientation && xx.urls.length === Ox.urls.length && xx.urls.every(((xx, Hx) => xx === Ox.urls[Hx]))
          }))))) {
          var Ox, rx;
          for (const xx of Hx.leftOut) this.host.warn(xx, null);
          this.written = Hx, this.loader.reset(Hx.sets), this.queue = this.queue.filter((xx => xx.kind !== Sr._b.SkyImagesReady)), this.queue.push({
            kind: Sr._b.SkyTable,
            payload: Hx.payload
          })
        }
      }
    }
    const zt = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Wt = Ox(3206),
      Yt = Ox(3200),
      Ft = Ox(325),
      ut = Ox(187),
      dt = Ox(4134),
      Gt = Ox(4149),
      bt = Ox(289),
      Mt = Ox(295),
      Qt = Ox(4242),
      mt = Ox(4274),
      st = Ox(4282),
      nt = Ox(111),
      lt = Ox(4368),
      et = Ox(4365),
      pt = Ox(381),
      Et = Ox(38676),
      Rt = Ox(1611);
    class Ut {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Jh.j)(nr.J, (xx => {
          this.onReply((0, ch.e)(nr.J, xx), performance.now())
        }))
      }
      onFrame(xx, Hx) {
        null === this.id ? this.id = xx : xx !== this.id && (this.id = xx, this.sentMs = document.hidden ? null : Hx)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(xx, Hx) {
        xx === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Hx - this.sentMs), (0, Rt.k)(this.roundTripMs, Hx), this.sentMs = null)
      }
      take() {
        const xx = this.roundTripMs;
        return this.roundTripMs = null, xx
      }
      stop() {
        this.stopReplies()
      }
    }
    class qt {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(xx, Hx, Ox, rx) {
        const Kx = xx - this.sampled >>> 0,
          hx = Hx - this.timed >>> 0,
          cx = Ox - this.frameUs >>> 0,
          Jx = this.primed;
        return this.sampled = xx, this.timed = Hx, this.frameUs = Ox, this.primed = !0, !(!Jx || Kx > 64 || hx > 64) && (rx && cx <= 1e6 * hx && (this.windowTimed += hx, this.windowUs += cx), rx && Kx > 0)
      }
      reset() {}
      snapshotAndReset() {
        const xx = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: xx,
          submitToDoneMs: null
        }
      }
    }
    const Lt = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Vt {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(xx, Hx) {
        const Ox = Math.min(4096, this.count + Hx);
        this.samples.fill(xx, this.count, Ox), this.count = Ox
      }
      clear() {
        this.count = 0
      }
      take() {
        const xx = this.count;
        if (this.count = 0, xx < 30) return Lt;
        const Hx = this.samples.subarray(0, xx).sort(),
          Ox = Ox => Hx[Math.min(xx - 1, Math.floor(Ox * xx))];
        return {
          lagP50Ms: Ox(.5),
          lagP90Ms: Ox(.9)
        }
      }
    }
    class wt {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Vt
      }
      onFrame(xx, Hx) {
        const Ox = xx.headerWord(Sr.F.Pacing),
          rx = xx.headerWord(Sr.F.PacingLagUs),
          Kx = (Ox >>> Sr.W.LagsShift) - (this.word >>> Sr.W.LagsShift) & Sr.W.CountMask,
          hx = Kx > 0 ? (rx - this.lagUs >>> 0) / Kx / 1e3 : 0,
          cx = this.primed && Kx <= 64 && hx <= 6e4;
        this.word = Ox, this.lagUs = rx, this.primed = !0, cx && Hx && Kx > 0 && 0 !== (Ox & Sr.W.Defaulted) && this.lags.add(hx, Kx)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(xx) {
        return xx ? this.lags.take() : (this.lags.clear(), Lt)
      }
    }
    var Bt = Ox(4229),
      Zt = Ox(35888),
      gt = Ox(4249),
      Ct = Ox(43482),
      kt = Ox(35886),
      yt = Ox(4154),
      vt = Ox(4252);
    const xS = {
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

    function HS(xx) {
      return new OS(xx)
    }
    class OS {
      constructor(xx) {
        this.shell = xx, this.tracker = new Gt.d, this.gpu = new qt, this.pacing = new wt, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Ut, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Bt.c(this.tracker, ((xx, Hx, Ox, rx) => {
          this.shell.mainStalled(xx, Hx, Ox, rx)
        }), (xx => this.shell.fR(xx))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Zt.b)(xx.backend, xx.canvas, xx.adapterVendor), this.tracker.start((() => !xx.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, yt.b)("wasm", (() => {
          const {
            n: Hx,
            sampleCount: Ox
          } = (0, Ct.f)();
          return `${xx.backend}, quality steps aim at up to ${vt.e.target.maxFps} fps, pixel n ${Hx}, msaa ${Ox}`
        }), (Hx => {
          Hx.setLoadCounts(xx.readLoadCounts), this.frameDebug = Hx
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(xx) {
        var Hx;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(xx), null === (Hx = this.frameDebug) || void 0 === Hx || Hx.animationFrame()
      }
      sendsWent(xx, Hx, Ox) {
        this.ping.onFrame(xx.headerWord(Sr.F.PingSent), Hx), this.sendsStartMs = Hx, this.sendsEndMs = Ox
      }
      frameRan(xx, Hx, Ox, rx) {
        var Kx;
        this.ping.onFrame(xx.headerWord(Sr.F.PingSent), Ox);
        const hx = this.tracker;
        this.pacing.onFrame(xx, hx.isSampling());
        const cx = xx.headerWord(Sr.F.TickUs) / 1e3 + (0, Tr.M)();
        var Jx;
        (hx.iW(cx), null === (Kx = this.frameDebug) || void 0 === Kx || Kx.wasmFrame(xx, Hx, Ox, rx, hx.isSampling(), cx), null !== this.game) && (null === (Jx = this.frameDebug) || void 0 === Jx || Jx.inGame());
        const tx = this.sendsStartMs >= Hx ? this.sendsEndMs - this.sendsStartMs : 0,
          Sx = Math.max(0, Ox - Hx - cx - tx);
        if ("drawn" !== rx) return void("paced" === rx ? (this.pacedCpuMs += Sx, this.mainStall.paced()) : "skipped" === rx && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Hx), hx.onFrameStart(Hx);
        this.gpu.onFrame(xx.headerWord(Sr.F.GpuSampled), xx.headerWord(Sr.F.GpuTimed), xx.headerWord(Sr.F.GpuFrameUs), hx.isSampling()) && hx.onGpuSampleStarted(), hx.onFrameCpu(Sx + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Hx)
      }
      framePaced() {
        var xx;
        this.mainStall.paced(), null === (xx = this.frameDebug) || void 0 === xx || xx.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const xx of this.timers) clearInterval(xx);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const xx = this.shell.joinedGame();
        if (xx !== this.game) {
          var Hx;
          if (this.game = xx, null !== xx) null === (Hx = this.frameDebug) || void 0 === Hx || Hx.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== xx
      }
      countFpsFrame(xx) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = xx
        }
        this.fpsFrames++;
        const Hx = xx - this.fpsSpanStartMs;
        if (!(Hx < st.d)) {
          if (!document.hidden) {
            const Ox = 1e3 * this.fpsFrames / Hx;
            this.firstSpanFps ??= Ox, this.initialFps = this.firstSpanFps, this.fpsOverTime = Ox, (0, Rt.g)(Ox, xx)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = xx
        }
      }
      flush() {
        const xx = this.followGame(),
          {
            cpuFrameMs: Hx,
            refreshHz: Ox,
            cpuBottleneck: Kx,
            frameIntervalCv: hx,
            ...cx
          } = this.tracker.snapshotAndReset(),
          Jx = this.shell.inGame(),
          tx = Jx && this.inGameAtLastFlush,
          Sx = tx ? cx : (0, dt.g)(cx),
          Dx = this.pacing.snapshotAndReset(tx);
        if (this.inGameAtLastFlush = Jx, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !xx || !this.shell.canSend()) return;
        const ox = performance.now(),
          Xx = (0, mt.u)((0, mt.s)(ox), this.unsentPage),
          jx = function(xx, Hx, Ox, Kx, hx, cx, Jx, tx) {
            var Sx, Dx, ox, ix, Xx;
            const Ix = {},
              {
                canvas: jx
              } = xx,
              Nx = (0, Qt.h)({
                refreshHz: Hx.refreshHz,
                msaa: xx.msaa(),
                autoMsaaOff: (0, kt.b)()
              });
            for (const Ax of (0, Yt.d)()) {
              const fx = Ax.name;
              let Tx;
              if ((0, Ft._)(fx)) Tx = (0, mt.e)(fx);
              else if ((0, mt.i)(fx)) Tx = tx[fx];
              else if ((0, Qt.i)(fx)) Tx = Nx[fx];
              else switch (fx) {
                case "fps":
                  Tx = Kx;
                  break;
                case "Zt":
                  Tx = hx;
                  break;
                case "vt":
                  Tx = (0, gt.J)((0, Ct.f)().n);
                  break;
                case "xS":
                  Tx = Math.max(jx.width, jx.height);
                  break;
                case "HS":
                  Tx = Math.min(jx.width, jx.height);
                  break;
                case "OS":
                  Tx = navigator.hardwareConcurrency || null;
                  break;
                case "rS":
                  Tx = (0, Ih.getWebGpuSupported)();
                  break;
                case "KS":
                  Tx = null === xx.fallbackReason ? null : xS[xx.fallbackReason];
                  break;
                case "hS":
                  Tx = Hx.cpuFrameMs;
                  break;
                case "cS":
                  Tx = Hx.refreshHz;
                  break;
                case "tS":
                  Tx = Hx.cpuBottleneck;
                  break;
                case "SS":
                  Tx = Hx.frameIntervalCv;
                  break;
                case "DS":
                  Tx = Hx.frameMs;
                  break;
                case "oS":
                  Tx = Hx.tickMs;
                  break;
                case "aS":
                  Tx = Hx.mainBusyShare;
                  break;
                case "zS":
                  Tx = Hx.mainProbeDelayMs;
                  break;
                case "iS":
                  Tx = Hx.longAnimationFramesPerMin;
                  break;
                case "XS":
                  Tx = Hx.longAnimationFrameTimeShare;
                  break;
                case "jS":
                  Tx = Hx.longAnimationFrameScriptShare;
                  break;
                case "NS":
                  Tx = Hx.framesOver50msPerMin;
                  break;
                case "fS":
                  Tx = Hx.framesOver100msPerMin;
                  break;
                case "WS":
                  Tx = Hx.gpuPassMs;
                  break;
                case "YS":
                  Tx = Hx.gpuSubmitToDoneMs;
                  break;
                case "FS":
                  Tx = Ox.lagP50Ms;
                  break;
                case "uS":
                  Tx = Ox.lagP90Ms;
                  break;
                case "RS":
                  Tx = (0, Wt.e)(cx);
                  break;
                case "yt":
                  Tx = Jx;
                  break;
                case "dS":
                case "GS":
                case "bS":
                case "MS":
                case "QS":
                case "mS":
                case "sS":
                case "nS":
                case "lS":
                case "eS":
                case "pS":
                case "qS":
                case "LS":
                case "VS":
                case "wS":
                  Tx = null;
                  break;
                case "JD":
                  Tx = (0, Ih.getPlatformType)();
                  break;
                case "tD":
                  Tx = (0, Ih.getGpuVendor)();
                  break;
                case "SD":
                  Tx = Et.c[xx.backend];
                  break;
                case "DD":
                  Tx = (0, nt.d)();
                  break;
                case "oD":
                  Tx = (0, Ih.getOperatingSystem)();
                  break;
                case "iD":
                  Tx = (0, Ih.getTrafficSource)();
                  break;
                case "XD":
                  Tx = null !== (Sx = rx.b.get("gameEntrySource")) && void 0 !== Sx ? Sx : ut.g;
                  break;
                case "jD":
                  Tx = null !== (Dx = Hx.frameLimiter) && void 0 !== Dx ? Dx : ut.g;
                  break;
                case "ND":
                  Tx = (0, bt.j)();
                  break;
                case "AD":
                  Tx = null !== (ox = (0, Mt.b)()) && void 0 !== ox ? ox : ut.g;
                  break;
                case "fD":
                  Tx = (0, bt.e)(jx.width, jx.height);
                  break;
                case "TD":
                  Tx = (0, Yt.h)(-(new Date).getTimezoneOffset());
                  break;
                case "uD":
                  Tx = null !== (ix = xx.fallbackReason) && void 0 !== ix ? ix : ut.g;
                  break;
                case "bD":
                  Tx = "ready";
                  break;
                case "MD":
                  Tx = (0, Ih.getSoftwareRenderer)();
                  break;
                case "PD":
                  Tx = (0, lt.b)();
                  break;
                case "zD":
                  Tx = (0, et.f)().replayState;
                  break;
                case "WD":
                  Tx = (0, et.f)().replaySelection;
                  break;
                case "YD":
                  Tx = null !== xx.shaderPackReach() ? "true" : "false";
                  break;
                case "QD":
                  Tx = null !== (Xx = xx.shaderPackReach()) && void 0 !== Xx && Xx.sceneDepth ? "true" : "false";
                  break;
                case "mD": {
                  const Hx = xx.shaderPackReach();
                  Tx = null !== Hx && void 0 !== Hx && Hx.sunShadow ? "all" : null !== Hx && void 0 !== Hx && Hx.airShadow ? "air" : "none";
                  break
                }
                case "sD":
                  Tx = pt.J;
                  break;
                case "UD":
                  Tx = (0, mt.j)();
                  break;
                case "aD": {
                  const Hx = xx.cN();
                  Tx = null === Hx ? ut.g : String(Hx);
                  break
                }
                case "dD":
                case "GD":
                  Tx = ut.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${fx}`)
              }
              if (void 0 === Tx) throw new Error(`Metric ${fx} has no value`);
              Ix[fx] = Tx
            }
            return Ix
          }(this.shell, {
            cpuFrameMs: Hx,
            refreshHz: Ox,
            cpuBottleneck: Kx,
            frameIntervalCv: hx,
            ...Sx
          }, Dx, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Xx);
        if (Nx = this.shell.writeCmd, Ax = ix.Zc, fx = function(xx) {
            const Hx = (0, Ex.f)((0, SO.g)(xx)),
              Ox = new Uint8Array(Ix.Vd.BYTES + Hx.length);
            return new DataView(Ox.buffer).setUint16(0, SO.c.AnalyticsUpdate, !0), Ox.set(Hx, Ix.Vd.BYTES), Ox
          }(jx), (0, JO.b)(), !Nx(Ix.j.Send, Ax, fx)) return this.unsentPage = Xx, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Nx, Ax, fx;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Wt.d), (0, mt.q)(jx, "wasm", ox)
      }
    }
    var rS = Ox(42110);

    function KS(xx, Hx, Ox) {
      const rx = new Map;
      return (0, rS.d)(((xx, Ox, rx) => Hx.uJ(xx, Ox, rx)), ((Hx, Ox, Kx) => {
        const hx = `${Hx},${Ox},${Kx}`;
        return rx.has(hx) || rx.set(hx, (0, kH.b)(xx, Hx, Ox, Kx)), rx.get(hx)
      }), Ox)
    }
    var hS = Ox(42116),
      cS = Ox(43476);

    function JS(xx) {
      const Hx = null !== xx && 0 !== (Ix.r.playerFlags(xx.api.apiView, 0) & Ix.Id.CursorAim);
      Hx !== (0, cS.n)() && (0, cS.J)(Hx, null !== xx)
    }

    function tS(xx) {
      return (0, sr.b)(nr.B, xx)
    }
    var SS = Ox(43623);
    const DS = new hx.h((xx => Ox(52971)(`./${xx}/${xx}Client`)));
    let oS = null,
      iS = null;
    async function XS(xx) {
      oS ??= Ox.e(33).then((() => Ox(41523))).then((xx => {
        iS = xx.createDefaultClientPlugins
      }), (xx => {
        throw oS = null, xx
      })), await Promise.all([DS.load(xx), oS])
    }

    function IS(xx) {
      xx.load(new ZH(oK, new IK))
    }
    let jS = !1;
    const NS = new WeakMap;

    function AS(xx) {
      try {
        xx()
      } catch (Hx) {
        console.error("[bloxd-wasm-client] a session-end step failed", Hx)
      }
    }

    function fS(xx, Hx) {
      ! function() {
        var xx, Hx;
        JK.Howler.volume();
        const Ox = JK.Howler;
        null === (xx = Ox._autoResume) || void 0 === xx || xx.call(Ox), null === (Hx = Ox._autoSuspend) || void 0 === Hx || Hx.call(Ox)
      }();
      const Ox = new ax(Hx.core, Hx.memory, Hx.audio);
      let hx;
      try {
        hx = new lK(Ox, Hx.options)
      } catch (ix) {
        return xx.crash(pK.C, ix), null
      }(0, tx.e)(eK(Ox, hx));
      const Dx = new ZJ({
        running: xx,
        api: Ox,
        core: Hx.core,
        memory: Hx.memory,
        staleOr: Hx.staleOr,
        reportFault: Hx.reportReplayFault,
        options: Hx.options,
        sessionInfo: Hx.sessionInfo,
        replayShaderPack: Hx.replayShaderPack
      });
      (0, Tr.x)();
      const ox = new HK({
        api: Ox,
        tables: hx,
        sessionInfo: Hx.sessionInfo,
        gameFactory: xx => DS.loadedFactory(xx),
        defaultPlugins: (xx, Hx, Ox, rx) => {
          if (null === iS) throw new Error("The default plugins started before they loaded");
          return iS(xx, Hx, Ox, rx)
        },
        serverOptions: Hx.options,
        onNetEvent: xx => {
          Dx.netEvent(xx), Hx.onNetEvent(xx)
        },
        playSound: (xx, Ox, rx, Kx, hx, cx, Jx) => Hx.audio.playGame(xx, Ox, rx, Kx, hx, cx, Jx),
        preloadSounds: xx => {
          Hx.audio.preload(EH(xx))
        },
        onSessionEnd: () => {
          AS(Kx.m), AS(PK), AS((() => {
            rx.b.set({
              openInGameMenuName: null
            })
          })), AS((() => {
            Hx.audio.endSession()
          }))
        },
        beforeWrite: Hx.beforeWrite,
        beforeOp: Hx.beforeOp,
        cameraScreen: aK,
        showCameraFacing: zK,
        reportCameraFault: Hx.reportCameraFault,
        onEventOverflow: Hx.onEventOverflow,
        screenBandY: Jx.l,
        replayEntities: Dx.entityHooks,
        hasPackModel: Hx.hasPackModel
      });
      return ox.attach(xx), NS.set(ox, Dx), hK(ox.items, Hx.audio), Hx.audio.preload(EH(MH.g)),
        function(xx) {
          xx.setClientFreeCameraGrant("isDev", !1);
          const Hx = Hx => {
            xx.setClientFreeCameraGrant("hasDeveloperRank", Hx.playerHasRank("developer"))
          };
          (0, cx.m)("userContextUpdated", Hx)
        }(ox), jS || (jS = !0, (0, cx.m)("appManagerUpdated|openInGameMenuName", (xx => {
          !xx && (0, Sx.r)().includes(Sx.e) && (0, Sx.u)(Sx.e)
        }))), ox
    }

    function TS(xx) {
      try {
        xx.closeGame()
      } finally {
        var Hx;
        null === (Hx = NS.get(xx)) || void 0 === Hx || Hx.stop(), NS.delete(xx)
      }
    }
  },
  43482: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => zx,
      f: () => ix,
      i: () => Tx,
      m: () => Px,
      q: () => ax,
      s: () => Wx
    });
    var rx = Ox(183),
      Kx = Ox(17),
      hx = Ox(21),
      cx = Ox(4249),
      Jx = Ox(1510),
      tx = Ox(35886),
      Sx = Ox(336),
      Dx = Ox(99),
      ox = Ox(181);

    function ix() {
      var xx;
      const Hx = (0, cx.O)(),
        Ox = function(xx, Hx) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, cx.F)(xx.pixelScale, Hx),
            pixelated: (0, cx.B)(xx.pixelSmoothing)
          }
        }(Kx.b.get("clientEscMenuOptions"), Hx);
      return Ox.sampleCount > 1 && (0, tx.b)() && (Ox.sampleCount = 1), Ox.n = null !== (xx = (0, tx.p)()) && void 0 !== xx ? xx : Ox.n, rx.j.includes((0, Dx.getSoftwareRenderer)()) && (Ox.sampleCount = 1, Ox.n = Math.max(Ox.n, (0, cx.F)(ox.t.pixelScale, Hx))), Ox
    }
    let Xx = null,
      Ix = null;
    const jx = new Set;
    let Nx = null;

    function Ax() {
      for (const xx of jx) xx()
    }

    function fx() {
      if (null === Xx) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Ix = xx, Xx = new cx.e(xx, Ax)
      }
      return Xx
    }

    function Tx(xx) {
      const Hx = (0, cx.s)(),
        [Ox, rx] = fx().size(Hx);
      return (0, cx.l)(Ox, rx, Hx, xx.n)
    }

    function ax(xx) {
      var Hx, Ox, rx, Kx;
      const hx = (0, cx.s)(),
        [tx, Sx] = fx().size(hx);
      if (tx <= 0 || Sx <= 0) return null;
      const Dx = (0, cx.l)(tx, Sx, hx, ix().n);
      return (0, cx.h)(xx, Dx), xx.style.left = `${null!==(Hx=null===(Ox=Nx)||void 0===Ox?void 0:Ox.rect.left)&&void 0!==Hx?Hx:0}px`, xx.style.top = `${null!==(rx=null===(Kx=Nx)||void 0===Kx?void 0:Kx.rect.top)&&void 0!==rx?rx:0}px`, (0, Jx.db)(xx.style, Nx), Dx
    }

    function Px(xx) {
      Nx = xx, fx(), (0, Jx.W)(Ix.style, xx, ""), Ax()
    }

    function zx(xx, Hx) {
      xx.style.imageRendering = (0, cx.R)(Hx.pixelated)
    }

    function Wx(xx, Hx) {
      const Ox = (0, hx.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          zx(xx, ix()), Hx()
        })),
        rx = (0, tx.C)(Hx),
        Kx = (0, Sx.j)(Hx);
      return fx(), jx.add(Hx), () => {
        Ox(), rx(), Kx(), jx.delete(Hx)
      }
    }
  },
  43550: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      g: () => jx,
      j: () => tx,
      n: () => ax,
      q: () => Tx,
      t: () => Px
    });
    var rx = Ox(2677);
    const Kx = 8388608,
      hx = 1e3,
      cx = 3e4;
    class Jx extends Error {
      constructor(xx, Hx, Ox) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${Hx} failed`, Ox), this.stage = xx, this.source = Hx, this.name = "ShellImageError"
      }
    }
    async function tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.B,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Dx(await Sx(xx, Hx), "string" === typeof xx ? xx : null, Ox)
    }
    async function Sx(xx, Hx) {
      if ("string" !== typeof xx) return xx;
      try {
        return await Hx(xx)
      } catch (Ox) {
        throw new Jx("fetch", xx, {
          cause: Ox
        })
      }
    }
    async function Dx(xx, Hx, Ox) {
      try {
        const Hx = new Blob([xx.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Hx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ox
        })
      } catch (rx) {
        throw new Jx("decode", null !== Hx && void 0 !== Hx ? Hx : `${xx.byteLength} bytes`, {
          cause: rx
        })
      }
    }
    let ox = null;
    const ix = new Map;
    let Xx = 1;
    const Ix = new Map;

    function jx(xx) {
      var Hx;
      if (ox = xx, null !== xx) {
        null === (Hx = xx.Dhx) || void 0 === Hx || Hx.call(xx, fx);
        for (const [Hx, Ox] of ix) Nx(xx, Hx, Ox);
        ix.clear()
      }
    }

    function Nx(xx, Hx, Ox) {
      Ix.has(Hx) && void 0 !== xx.Xhx ? xx.Xhx(Hx, Ox) : xx.ohx(Hx, Ox)
    }

    function Ax(xx, Hx) {
      ox ? Nx(ox, xx, Hx) : ix.set(xx, Hx)
    }

    function fx(xx) {
      const Hx = Ix.get(xx);
      void 0 === Hx || Hx.decoding || (Hx.decoding = !0, Dx(Hx.bytes, Hx.url, Hx.orientation).then((Ox => {
        Hx.decoding = !1, Ix.get(xx) === Hx ? (Hx.failures = 0, Ax(xx, Ox)) : Ox.close()
      }), (Ox => {
        Hx.decoding = !1, Hx.failures++, 1 === Hx.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Ox), setTimeout((() => {
          fx(xx)
        }), Math.min(hx * 2 ** (Hx.failures - 1), cx))
      })))
    }

    function Tx(xx) {
      const Hx = Xx++;
      return Ax(Hx, xx), Hx
    }
    async function ax(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.B,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        hx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const cx = "string" === typeof xx ? xx : null,
        Jx = await Sx(xx, Hx),
        tx = await Dx(Jx, cx, Ox),
        {
          width: ox,
          height: ix
        } = tx,
        jx = Xx++;
      return hx && ox * ix * 4 >= Kx && Ix.set(jx, {
        bytes: Jx.slice(),
        url: cx,
        orientation: Ox,
        decoding: !1,
        failures: 0
      }), Ax(jx, tx), {
        id: jx,
        width: ox,
        height: ix
      }
    }

    function Px(xx) {
      var Hx;
      Ix.delete(xx);
      const Ox = ix.get(xx);
      if (Ox) return Ox.close(), void ix.delete(xx);
      null === (Hx = ox) || void 0 === Hx || Hx.Ihx(xx)
    }
  },
  52971: (xx, Hx, Ox) => {
    var rx = {
      "./bedwars/bedwarsClient": [41650, 9],
      "./bridgeBattle/bridgeBattleClient": [41657, 10],
      "./buildAFactory2/buildAFactory2Client": [40822, 90, 87, 88, 265, 281, 11],
      "./classic/classicClient": [41662, 12],
      "./classic/smp2/smp2Client": [41666, 13],
      "./clutch/clutchClient": [41681, 14],
      "./containmentBreach/containmentBreachClient": [41685, 15],
      "./cooking/cookingClient": [41807, 16],
      "./defusal/defusalClient": [41814, 17],
      "./frontline/frontlineClient": [41818, 90, 87, 88, 18],
      "./goalRush/goalRushClient": [41847, 19],
      "./greenville/greenvilleClient": [41856, 177, 229, 20],
      "./hideseek/hideseekClient": [41897, 21],
      "./luckyBedwars/luckyBedwarsClient": [41900, 22],
      "./murderMystery/murderMysteryClient": [41906, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41915, 24],
      "./oneBlock/oneBlockClient": [41921, 25],
      "./plots/plotsClient": [41939, 26],
      "./pvpCiv/pvpCivClient": [42019, 27],
      "./secretSanta/secretSantaClient": [42027, 28],
      "./shooting/shootingClient": [42030, 288, 29],
      "./skyIslands/skyIslandsClient": [42039, 30],
      "./skyblock/skyblockClient": [40874, 90, 274, 265, 177, 257, 31],
      "./tsunami/tsunamiClient": [42041, 32]
    };

    function Kx(xx) {
      if (!Ox.o(rx, xx)) return Promise.resolve().then((() => {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }));
      var Hx = rx[xx],
        Kx = Hx[0];
      return Promise.all(Hx.slice(1).map(Ox.e)).then((() => Ox(Kx)))
    }
    Kx.keys = () => Object.keys(rx), Kx.id = 52971, xx.exports = Kx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);