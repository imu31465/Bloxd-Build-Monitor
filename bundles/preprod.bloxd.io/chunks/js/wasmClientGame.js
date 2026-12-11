export const id = 79;
export const ids = [79];
export const modules = {
  53016: (xx, Ex, Hx) => {
    var Kx = {
      "./bedwars/bedwarsClient": [64166, 207, 136, 11],
      "./bridgeBattle/bridgeBattleClient": [64263, 12],
      "./buildAFactory2/buildAFactory2Client": [64268, 101, 98, 100, 102, 99, 200, 13],
      "./carDash/carDashClient": [64307, 102, 14],
      "./classic/classicClient": [64309, 15],
      "./classic/smp2/smp2Client": [64312, 16],
      "./clutch/clutchClient": [64326, 17],
      "./containmentBreach/containmentBreachClient": [64329, 18],
      "./cooking/cookingClient": [64481, 19],
      "./defusal/defusalClient": [64484, 20],
      "./frontline/frontlineClient": [64492, 101, 98, 100, 102, 99, 259, 21],
      "./goalRush/goalRushClient": [64519, 22],
      "./greenville/greenvilleClient": [64525, 199, 244, 23],
      "./hideseek/hideseekClient": [64613, 24],
      "./luckyBedwars/luckyBedwarsClient": [64618, 25],
      "./murderMystery/murderMysteryClient": [64623, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [64632, 27],
      "./oneBlock/oneBlockClient": [64638, 28],
      "./plots/plotsClient": [64647, 323, 200, 29],
      "./pvpCiv/pvpCivClient": [64716, 30],
      "./secretSanta/secretSantaClient": [64721, 199, 31],
      "./shooting/shootingClient": [64737, 136, 259, 32],
      "./skyIslands/skyIslandsClient": [64740, 33],
      "./skyblock/skyblockClient": [64746, 101, 293, 126, 244, 34],
      "./snowballForts/snowballFortsClient": [64844, 199, 35],
      "./tsunami/tsunamiClient": [64848, 36]
    };

    function rx(xx) {
      if (!Hx.o(Kx, xx)) return Promise.resolve().then((() => {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }));
      var Ex = Kx[xx],
        rx = Ex[0];
      return Promise.all(Ex.slice(1).map(Hx.e)).then((() => Hx(rx)))
    }
    rx.keys = () => Object.keys(Kx), rx.id = 53016, xx.exports = rx
  },
  40732: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx, Kx) {
      return !(Hx && !xx.aimable) && (!Ex || xx.gun && "head" !== Kx)
    }

    function rx(xx) {
      return Math.max(.1 * xx, 1)
    }

    function vx(xx, Ex) {
      return !xx && Ex
    }
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx,
      g: () => Kx
    })
  },
  40739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      f: () => Bx
    });
    let Kx = null;
    const rx = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      vx = {
        crosshairAccuracy: xx => {
          const Ex = rx.crosshairAccuracy.at(-1);
          Ex ? Ex.hook(xx) : Kx = xx
        },
        turnDamageIndicators: xx => {
          var Ex;
          null === (Ex = rx.turnDamageIndicators.at(-1)) || void 0 === Ex || Ex.hook(xx)
        },
        turnSoundCues: xx => {
          var Ex;
          null === (Ex = rx.turnSoundCues.at(-1)) || void 0 === Ex || Ex.hook(xx)
        }
      };

    function Bx(xx, Ex) {
      const Hx = {
          hook: Ex
        },
        Bx = rx[xx];
      if (Bx.push(Hx), "crosshairAccuracy" === xx && null !== Kx) {
        const xx = Kx;
        Kx = null, vx.crosshairAccuracy(xx)
      }
      return () => {
        const xx = Bx.indexOf(Hx); - 1 !== xx && Bx.splice(xx, 1)
      }
    }

    function ox() {
      return vx
    }
  },
  53009: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      h: () => rx
    });
    const Kx = new Map;

    function rx(xx, Ex) {
      Kx.set(xx, Ex)
    }

    function vx(xx) {
      return xx ? Kx.get(xx) : void 0
    }
  },
  37408: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      c: () => rx
    });
    var Kx = Hx(25);

    function rx(xx, Ex) {
      return xx && !Ex
    }

    function vx() {
      return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40270: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      e: () => ox,
      g: () => cx,
      i: () => fx,
      k: () => Gx
    });
    var Kx = Hx(738),
      rx = Hx(2199),
      vx = Hx(7158);
    class Bx {
      constructor(xx, Ex) {
        this.width = xx, this.capacity = Ex, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Ex)
      }
      push(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = this.data,
          Kx = this.next * this.width;
        for (let rx = 0; rx < this.width; rx++) Hx[Kx + rx] = xx[Ex + rx];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Hx = [],
          Kx = (this.next - this.size + this.capacity) % this.capacity;
        for (let rx = 0; rx < this.size; rx++) {
          const vx = (Kx + rx) % this.capacity * this.width;
          this.data[vx + xx] >= Ex && Hx.push(Array.from(this.data.subarray(vx, vx + this.width)))
        }
        return Hx
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const ox = 16,
      fx = {
        idle: 0,
        Ap: 1,
        bEx: 2,
        QEx: 3,
        vP: 4
      },
      cx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Tx = {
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
      px = 12e3,
      hx = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Px = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Zx = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Yx = ["nowMs", "change", "count"];

    function Sx(xx) {
      return "js" === xx ? Tx.jsClient : Tx.wasmClient
    }
    class dx {
      constructor() {
        this.steps = new Bx(ox, px), this.events = new Bx(Px.length, px), this.frames = new Bx(Zx.length, px), this.cameraSets = new Bx(vx.d, 256), this.changes = new Bx(Yx.length, 256)
      }
    }
    const Gx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Px.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, Ex) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Sx(xx)) : Ex && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Tx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new dx, null !== this.startedClient && this.changeAt(this.startedAtMs, Sx(this.startedClient), 1))
      }
      step(xx, Ex) {
        var Hx;
        xx[Ex + 6] !== fx.vP && (null === (Hx = this.rings) || void 0 === Hx || Hx.steps.push(xx, Ex))
      }
      cameraSet(xx, Ex) {
        var Hx;
        null === (Hx = this.rings) || void 0 === Hx || Hx.cameraSets.push(xx, Ex)
      }
      mouseMove(xx, Ex) {
        const Hx = this.rings;
        if (null === Hx) return;
        const Kx = this.sample;
        Kx[0] = xx.timeStamp, Kx[1] = performance.now(), Kx[2] = xx.movementX, Kx[3] = xx.movementY, Kx[4] = Ex ? 1 : 0, Hx.events.push(Kx)
      }
      frame(xx, Ex, Hx, Kx) {
        const rx = this.rings;
        if (null === rx || Kx === cx.none) return;
        const vx = this.sample;
        vx[0] = performance.now(), vx[1] = xx, vx[2] = Ex, vx[3] = Hx, vx[4] = Kx, rx.frames.push(vx)
      }
      change(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, Ex)
      }
      changeAt(xx, Ex, Hx) {
        const Kx = this.rings;
        if (null === Kx) return;
        const rx = this.sample;
        rx[0] = xx, rx[1] = Ex, rx[2] = Hx, Kx.changes.push(rx)
      }
      dumpText() {
        var xx, Ex;
        const Hx = this.rings;
        return [`look records (${this.startedClient}): ${hx.join(",")}`, ...null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Px.join(",")}`, ...null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.events.lines()) && void 0 !== Ex ? Ex : []].join("\n")
      }
      toJson(xx, Ex) {
        var Hx;
        const rx = xx - 6e4,
          vx = this.rings,
          Bx = function(xx, Ex) {
            var Hx;
            let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.rows(Kx, rx)) && void 0 !== Hx ? Hx : [];
            return {
              columns: Ex,
              fromMs: 0 === vx.length ? null : vx[0][Kx],
              rows: vx
            }
          };
        return {
          version: Kx.d,
          client: null !== (Hx = this.startedClient) && void 0 !== Hx ? Hx : "not started",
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
          xP: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Ex,
          outcomes: fx,
          frameKinds: cx,
          changes: Tx,
          lookSteps: Bx(null === vx || void 0 === vx ? void 0 : vx.steps, hx),
          mouseMoves: Bx(null === vx || void 0 === vx ? void 0 : vx.events, Px, 1),
          frames: Bx(null === vx || void 0 === vx ? void 0 : vx.frames, Zx),
          cameraSets: Bx(null === vx || void 0 === vx ? void 0 : vx.cameraSets, jx),
          pageChanges: Bx(null === vx || void 0 === vx ? void 0 : vx.changes, Yx)
        }
      }
      save(xx) {
        const Ex = JSON.stringify(this.toJson(performance.now(), xx));
        (0, rx.c)(new Blob([Ex], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44388: (xx, Ex, Hx) => {
    function Kx(xx) {
      switch (xx.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Hx.d(Ex, {
      d: () => rx,
      e: () => vx,
      f: () => Kx
    });
    const rx = 4,
      vx = 3
  },
  11742: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(25),
      rx = Hx(1118),
      vx = Hx(113);

    function Bx() {
      const xx = Kx.d.get("clientEscMenuOptions");
      return Kx.d.get("isTouchScreen") || (0, vx.isMobile)() ? (0, rx.s)(xx) : xx.mouseSensitivity
    }
  },
  53006: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      g: () => rx
    });
    const Kx = ["recording", "freecam", "keyframe"];

    function rx() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  37395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      h: () => fx
    });
    var Kx = Hx(25);
    const rx = 24,
      vx = "farNametags",
      Bx = 1e5;

    function ox() {
      var xx;
      return null === (xx = Kx.d.get("showDistantNametags")) || void 0 === xx || xx
    }

    function fx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(vx),
          Ex = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(Ex) && Ex >= 0 ? Math.min(Ex, Bx) : null
      }()) && void 0 !== xx ? xx : ox() ? 0 : rx
    }
  },
  44380: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      blockIdOf: () => Dp,
      clearWasmCameraScreen: () => GB,
      creativeItemIds: () => hv.creativeItemIds,
      decodeMapSettings: () => qp,
      drainTextRerasters: () => xT.c,
      enchantmentPerksOf: () => hv.enchantmentPerksOf,
      endGameHost: () => mp,
      followCursorAim: () => Xp,
      followMenuPrefs: () => ao,
      loadAudio: () => Up,
      loadClientGame: () => yp,
      loadTextIcons: () => xT.e,
      rasterText: () => sc.e,
      readBoardToEdit: () => wp,
      readDrawCensus: () => gp.f,
      setTextHost: () => xT.n,
      setTextLocalPlayer: () => xT.q,
      showInCreativeInvenOf: () => hv.showInCreativeInvenOf,
      startGameHost: () => ep,
      startShellAnalytics: () => fp,
      startSkyFeed: () => AT,
      textChanged: () => xT.x,
      warmText: () => sc.k,
      wasmCameraScreen: () => dB,
      watchTouchWalkKeys: () => Qp
    });
    Hx(40479);
    var Kx = Hx(25),
      rx = Hx(40815),
      vx = Hx(468);
    const Bx = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var ox = Hx(30),
      fx = Hx(5861),
      cx = Hx(40808),
      Tx = Hx(1513),
      px = Hx(730),
      hx = Hx(43317),
      Px = Hx(7155),
      Zx = Hx(40052),
      jx = Hx(42067);
    const Yx = jx.Hb / 4,
      Sx = jx.r.PlaySound,
      dx = jx.r.SoundReset,
      Gx = Px.bb.ReplayFailed,
      ux = Px.bb.RecorderEvent;
    class ax {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = xx, this.memory = Ex, this.audio = Hx, this.serverIds = new Int32Array(256).fill(jx.Vc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(jx.y.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new jx.db(xx, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Xxx(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(xx, Ex) {
        const Hx = this.eventView();
        return new Uint8Array(Hx.buffer, Hx.byteOffset + xx, Ex)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return jx.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return jx.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const xx = this.apiView,
          Ex = jx.y.entRenderPtr(xx, 0),
          Hx = jx.y.entVisPtr(xx, 0),
          Kx = jx.y.entCapacity(xx, 0);
        if (Ex !== this.renderPtr || Hx !== this.visPtr || Kx !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Ex, this.visPtr = Hx, this.capacity = Kx, this.renderBuffer = this.buffer;
          const xx = this.memoryView(Float32Array, Ex, Kx * Yx, "the render array"),
            rx = this.memoryView(Uint8Array, Hx, Kx, "the visibility array");
          this.renderCapacity = xx && rx ? Kx : 0, this.render = xx && rx ? xx : new Float32Array(0), this.vis = xx && rx ? rx : new Uint8Array(0)
        }
      }
      memoryView(xx, Ex, Hx, Kx) {
        try {
          return (0, Zx.o)(xx, this.memory().buffer, Ex, Hx, Kx)
        } catch (rx) {
          return this.keepCorruption(rx), null
        }
      }
      memoryData(xx, Ex, Hx, Kx) {
        try {
          return (0, Zx.g)(this.memory().buffer, xx, Ex, Hx, Kx)
        } catch (rx) {
          return this.keepCorruption(rx), null
        }
      }
      scratchData(xx, Ex) {
        const Hx = this.scratch(),
          Kx = this.scratchView;
        return (null === Kx || void 0 === Kx ? void 0 : Kx.buffer) === this.memory().buffer && Kx.byteOffset === Hx && Kx.byteLength >= xx ? Kx : (this.scratchView = this.memoryData(Hx, xx, 8, Ex), this.scratchView)
      }
      reportCorruption(xx) {
        this.keepCorruption(new Zx.c(xx))
      }
      keepCorruption(xx) {
        if (!(xx instanceof Zx.c)) throw xx;
        this.corruption ??= xx
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(xx, Ex, Hx) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Kx,
          len: rx
        } = xx;
        this.eventsPtr = Kx, this.eventsLen = rx, this.eventsBuffer = null;
        const vx = this.eventView();
        for (let cx = 0; cx < rx;) {
          const xx = vx.getUint32(cx, !0),
            Hx = 65535 & xx,
            Kx = xx >>> 16,
            rx = cx + Px.Z;
          if (Hx === jx.r.EntitySpawned) {
            var Bx;
            if (Kx !== jx.Lb.BYTES) throw Qx(Hx, cx, Kx);
            const xx = jx.Lb.serverId(vx, rx);
            this.spawned(xx, jx.Lb.index(vx, rx), jx.Lb.kind(vx, rx)), null === (Bx = Ex.entityAdded) || void 0 === Bx || Bx.call(Ex, xx)
          } else if ((Hx === jx.r.ChunkSlot || Hx === jx.r.EntityInfoChanged) && !(0, jx.Xd)(Hx, vx, rx, Kx, Ex)) throw Qx(Hx, cx, Kx);
          cx = rx + (0, Px.Ie)(Kx)
        }
        try {
          var ox;
          null === (ox = Ex.afterPrescan) || void 0 === ox || ox.call(Ex), this.throwCorruption(), !Hx() && this.dispatch(xx, Ex, Hx) && (this.throwCorruption(), this.applyListener(), Ex.afterWalk(xx.kind)), this.throwCorruption()
        } catch (fx) {
          throw fx instanceof Zx.c && (this.corruption ??= fx), fx
        } finally {
          Hx() || null !== this.corruption || this.applyDespawns(rx, Ex)
        }
      }
      applyDespawns(xx, Ex) {
        const Hx = this.eventView();
        for (let rx = 0; rx < xx;) {
          const xx = Hx.getUint32(rx, !0),
            vx = rx + Px.Z;
          if ((65535 & xx) === jx.r.EntityDespawned && xx >>> 16 === jx.Lb.BYTES) {
            const xx = jx.Lb.serverId(Hx, vx);
            var Kx;
            if (this.despawned(xx, jx.Lb.index(Hx, vx))) null === (Kx = Ex.entityRemoved) || void 0 === Kx || Kx.call(Ex, xx)
          }
          rx = vx + (0, Px.Ie)(xx >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(xx, Ex, Hx) {
        const {
          len: Kx,
          net: rx,
          netOffsets: vx
        } = xx;
        let Bx = this.eventView(),
          ox = 0;
        for (let tx = 0; tx < Kx;) {
          const xx = Bx.getUint32(tx, !0),
            Kx = 65535 & xx,
            Ax = xx >>> 16,
            nx = tx + Px.Z;
          let wx = !1;
          if (ox < rx.length && vx[ox] === tx) Ex.netEvent(rx[ox]), ox++, wx = !0;
          else if (Kx === Px.bb.LocalPlayerBound) {
            var fx;
            if (Ax !== Px.Qb) throw Qx(Kx, tx, Ax);
            null === (fx = Ex.localPlayerBound) || void 0 === fx || fx.call(Ex, Bx.getInt32(nx, !0)), wx = !0
          } else if (Kx === Px.bb.LocalHurt) {
            var cx;
            if (Ax !== Px.Nb) throw Qx(Kx, tx, Ax);
            null === (cx = Ex.localHurt) || void 0 === cx || cx.call(Ex, Bx.getInt32(nx, !0), Bx.getFloat32(nx + 4, !0), Bx.getUint32(nx + 8, !0)), wx = !0
          } else if (Kx === Px.bb.AttackHit) {
            var Tx;
            if (Ax !== Px.b) throw Qx(Kx, tx, Ax);
            const xx = Bx.getFloat32(nx, !0),
              Hx = Bx.getFloat32(nx + 4, !0),
              rx = Bx.getFloat32(nx + 8, !0),
              vx = Bx.getUint32(nx + 12, !0);
            null === (Tx = Ex.attackHit) || void 0 === Tx || Tx.call(Ex, xx, Hx, rx, 0 !== (vx & Px.j.Crit), 0 !== (vx & Px.j.HitSelf))
          } else if (Kx === Px.bb.PhysicsType) {
            var px;
            if (Ax !== Px.pc) throw Qx(Kx, tx, Ax);
            null === (px = Ex.physicsType) || void 0 === px || px.call(Ex, Bx.getUint32(nx, !0), Bx.getInt32(nx + 4, !0)), wx = !0
          } else if (Kx === Px.bb.VehicleEffect) {
            var hx;
            const xx = bx(Bx, nx, Ax);
            if (null === xx) throw Qx(Kx, tx, Ax);
            null === (hx = Ex.vehicleEffect) || void 0 === hx || hx.call(Ex, xx.op, xx.name, xx.icon, xx.level, xx.durationMs), wx = !0
          } else if (Kx === Px.bb.ZoomChanged) {
            var Zx;
            if (Ax !== Px.ne) throw Qx(Kx, tx, Ax);
            null === (Zx = Ex.zoomChanged) || void 0 === Zx || Zx.call(Ex, Bx.getFloat32(nx, !0), Bx.getUint8(nx + 4)), wx = !0
          } else if (Kx === Px.bb.ZoomDisabled) {
            var Yx;
            if (0 !== Ax) throw Qx(Kx, tx, Ax);
            null === (Yx = Ex.zoomDisabled) || void 0 === Yx || Yx.call(Ex), wx = !0
          } else if (Kx === Px.bb.BhopDisabled) {
            var ax;
            if (0 !== Ax) throw Qx(Kx, tx, Ax);
            null === (ax = Ex.bhopDisabled) || void 0 === ax || ax.call(Ex), wx = !0
          } else if (Kx === Px.bb.GameCamera) {
            var Rx;
            null === (Rx = Ex.gameCamera) || void 0 === Rx || Rx.call(Ex, new Uint8Array(Bx.buffer, Bx.byteOffset + nx, Ax).slice()), wx = !0
          } else if (Kx === jx.r.ChunkSlot || Kx === jx.r.EntityInfoChanged);
          else if (Kx >= Sx && Kx <= dx) {
            if (this.audio && !this.audio.onAudioEvent(Kx, Bx, nx, Ax)) throw Qx(Kx, tx, Ax)
          } else if (Kx >= Gx && Kx <= ux) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Kx, Bx, nx, Ax)) throw Qx(Kx, tx, Ax);
              wx = !0
            }
          } else if (Kx >= jx.fd && Kx <= jx.hd && Kx !== Px.bb.EnvLighting) {
            if (!(0, jx.Xd)(Kx, Bx, nx, Ax, Ex)) throw Qx(Kx, tx, Ax);
            wx = !0
          }
          if (wx) {
            if (Hx()) return !1;
            Bx = this.eventView()
          }
          tx = nx + (0, Px.Ie)(Ax)
        }
        return !Hx()
      }
      applyListener() {
        var xx;
        if (!this.audio) return;
        const Ex = jx.y.audioViewPtr(this.apiView, 0),
          Hx = this.memory().buffer;
        let Kx = this.audioView;
        (null === (xx = Kx) || void 0 === xx ? void 0 : xx.buffer) === Hx && Kx.byteOffset === Ex || (Kx = (0, Zx.g)(Hx, Ex, jx.B.BYTES, 8, "the audio view"), this.audioView = Kx), Kx && this.audio.applyListener(Kx)
      }
      indexOf(xx) {
        return this.indexById.get("number" === typeof xx ? xx : +xx)
      }
      isLocal(xx) {
        return xx !== jx.Vc && xx === jx.y.localId(this.apiView, 0)
      }
      kG(xx) {
        const Ex = [0, 0, 0];
        return this.readPosition("number" === typeof xx ? xx : +xx, Ex) ? Ex : null
      }
      readPosition(xx, Ex) {
        const Hx = this.apiView;
        if (void 0 !== this.indexById.get(xx) && this.isLocal(xx)) {
          for (let xx = 0; xx < 3; xx++) Ex[xx] = jx.y.localPos(Hx, 0, xx);
          return !0
        }
        return this.readDrawnPosition(xx, Ex)
      }
      readDrawnPosition(xx, Ex) {
        const Hx = this.apiView,
          Kx = this.indexById.get(xx);
        if (void 0 === Kx || Kx >= this.renderCapacity) return Ex[0] = Ex[1] = Ex[2] = NaN, !1;
        const rx = Kx * Yx;
        for (let vx = 0; vx < 3; vx++) Ex[vx] = this.render[rx + vx] + jx.y.origin(Hx, 0, vx);
        return !0
      }
      checkValid(xx) {
        return void 0 !== this.indexOf(xx)
      }
      isAlive(xx) {
        const Ex = this.indexOf(xx);
        if (void 0 === Ex) return null;
        if (this.ensureViews(), Ex >= this.renderCapacity) return null;
        const Hx = this.vis[Ex];
        return 0 === Hx ? null : 0 !== (Hx & jx.Vd.Alive)
      }
      getEntityType(xx) {
        const Ex = this.indexOf(xx);
        return void 0 === Ex ? this.isLocal("number" === typeof xx ? xx : +xx) ? "Player" : null : tx(this.kinds[Ex])
      }
      spawned(xx, Ex, Hx) {
        if (Ex >= 1048576) throw new Zx.c(`entity ${xx} spawned at index ${Ex}`);
        this.ensureIndex(Ex), this.serverIds[Ex] === xx && null !== this.idStr[Ex] || (this.idStr[Ex] = String(xx)), this.serverIds[Ex] = xx, this.kinds[Ex] = Hx, this.indexById.set(xx, Ex)
      }
      despawned(xx, Ex) {
        let Hx = !1;
        return this.indexById.get(xx) === Ex && (this.indexById.delete(xx), Hx = !0), Ex < this.serverIds.length && this.serverIds[Ex] === xx && (this.serverIds[Ex] = jx.Vc, this.kinds[Ex] = 0, this.idStr[Ex] = null), Hx
      }
      ensureIndex(xx) {
        const Ex = this.serverIds.length;
        if (xx < Ex) return;
        let Hx = 2 * Ex;
        for (; Hx <= xx;) Hx *= 2;
        const Kx = new Int32Array(Hx).fill(jx.Vc);
        Kx.set(this.serverIds), this.serverIds = Kx;
        const rx = new Uint16Array(Hx);
        rx.set(this.kinds), this.kinds = rx;
        for (let vx = Ex; vx < Hx; vx++) this.idStr.push(null)
      }
      eventView() {
        const xx = this.memory().buffer;
        return xx !== this.eventsBuffer && (this.eventsBuffer = xx, this.events = new DataView(xx, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const xx = this.memory().buffer;
        this.buffer = xx, this.viewPtr < 0 && (this.viewPtr = this.core.U_()), this.view = new DataView(xx, this.viewPtr, jx.y.BYTES), this.rereadDirectory()
      }
    }

    function Rx(xx) {
      return xx >>> jx.d === jx.v.Item
    }

    function tx(xx) {
      var Ex, Hx;
      const Kx = xx & jx.f;
      switch (xx >>> jx.d) {
        case jx.v.Lifeform:
          return null !== (Ex = px.h[Kx]) && void 0 !== Ex ? Ex : null;
        case jx.v.Throwable:
          return null !== (Hx = hx.n[Kx]) && void 0 !== Hx ? Hx : null;
        case jx.v.Mesh:
          return "Mesh";
        case jx.v.Audio:
          return "AudioEntity";
        case jx.v.Item:
          return "Item";
        default:
          return null
      }
    }
    const Ax = new TextDecoder;

    function bx(xx, Ex, Hx) {
      if (Hx < Px.Rd.HEAD_BYTES) return null;
      const Kx = xx.getUint32(Ex, !0),
        rx = xx.getUint32(Ex + 20, !0),
        vx = xx.getUint32(Ex + 24, !0),
        Bx = Px.Rd.HEAD_BYTES + (0, Px.Ie)(rx);
      if (Kx !== Px.Rd.UPDATE && Kx !== Px.Rd.REMOVE || rx > Hx || Bx + vx > Hx) return null;
      const ox = (Hx, Kx) => Ax.decode(new Uint8Array(xx.buffer, xx.byteOffset + Ex + Hx, Kx)),
        fx = xx.getFloat64(Ex + 12, !0);
      return {
        op: Kx,
        level: xx.getFloat64(Ex + 4, !0),
        durationMs: Number.isNaN(fx) ? null : fx,
        name: ox(Px.Rd.HEAD_BYTES, rx),
        icon: ox(Bx, vx)
      }
    }

    function Qx(xx, Ex, Hx) {
      return new Zx.c(`event ${xx} at ${Ex} of ${Hx} bytes`)
    }
    var nx = Hx(8841),
      wx = Hx(444);
    var Dx = Hx(40837),
      Fx = Hx(2448),
      Xx = Hx(42415),
      qx = Hx(2391),
      gx = Hx(40747);
    const Vx = ["linear", "easeIn", "easeOut", "easeInOut"],
      Ix = ["feet", "eye"],
      lx = ["movement", "camera", "cursor"],
      yx = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Ux(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (xx === Ex || Number.isNaN(xx) && Number.isNaN(Ex)) return !0;
      if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
      const Kx = xx,
        rx = Ex;
      for (const vx of new Set([...Object.keys(Kx), ...Object.keys(rx)]))
        if (!Hx.includes(vx) && !Ux(Kx[vx], rx[vx])) return !1;
      return !0
    }
    const kx = 1e4,
      Mx = 10,
      Jx = 120,
      ex = 128,
      mx = 5e3,
      Lx = 1e4,
      Ox = 5e3,
      Wx = 200,
      ix = 333,
      zx = 180,
      Nx = 64,
      Cx = 6e5,
      sx = 64,
      xE = 128,
      EE = 360,
      HE = 90,
      KE = 1e6,
      rE = 1e-6,
      vE = -1,
      BE = 2,
      oE = "#000000";
    var fE = Hx(40968);

    function cE(xx, Ex, Hx, Kx) {
      if (!(Kx > 0)) return Ex;
      const rx = Ex > xx ? Math.min(Ex, xx + Hx / Kx) : Math.max(Ex, xx - Hx / Kx);
      return Math.abs(Ex - rx) < 1e-9 ? Ex : rx
    }
    class TE {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Iy = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: oE,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(xx) {
        !this.isGoingOut() && this.sinceTurnMs < ix ? this.waiting = {
          turn: "out",
          transition: xx
        } : (this.waiting = null, this.startOut(xx))
      }
      fadeIn(xx) {
        this.isGoingOut() ? this.sinceTurnMs < ix ? this.waiting = {
          turn: "in",
          minMs: xx
        } : (this.waiting = null, this.startIn(xx)) : this.waiting = null
      }
      advance(xx) {
        const Ex = this.waiting;
        if (null === Ex) return this.step(xx);
        const Hx = ix - this.sinceTurnMs;
        if (Hx > xx) return this.step(xx);
        const Kx = this.step(Hx);
        return this.waiting = null, "out" === Ex.turn ? this.startOut(Ex.transition) : this.startIn(Ex.minMs), this.step(xx - Hx) || Kx
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(xx) {
        ("in" === this.phase || null === this.phase && this.clearMs < ix) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = xx.colour), this.outMs = xx.outMs, this.holdMs = xx.holdMs, this.inMs = xx.inMs
      }
      startIn(xx) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(xx, this.inMs)
      }
      step(xx) {
        const Ex = this.screen;
        this.sinceTurnMs += xx, null === this.phase && (this.clearMs += xx);
        let Hx = !1,
          Kx = xx;
        if ("out" === this.phase) {
          const rx = (1 - Ex.alpha) * this.outMs;
          if (Ex.alpha = cE(Ex.alpha, 1, xx, this.outMs), Ex.alpha < 1) return !1;
          this.phase = "hold", this.Iy = 0, Kx = Math.max(0, xx - rx), Hx = !0
        }
        let rx = xx;
        if ("hold" === this.phase) {
          this.Iy += Kx;
          const xx = Math.min(this.Iy - this.holdMs, this.sinceTurnMs - ix);
          if (xx < 0 || Hx) return Hx;
          this.phase = "in", this.sinceTurnMs = xx, rx = xx
        }
        return "in" === this.phase && (Ex.alpha = cE(Ex.alpha, 0, rx, this.inMs), Ex.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Hx
      }
    }
    const pE = {
      Sy: 0,
      Fy: 0
    };

    function hE(xx, Ex) {
      return Ex[0] = xx[0], Ex[1] = xx[1], Ex[2] = xx[2], Ex
    }

    function PE(xx, Ex) {
      return hE(xx.position, Ex.position), Ex.heading = xx.heading, Ex.pitch = xx.pitch, Ex.fov = xx.fov, Ex
    }

    function ZE(xx, Ex) {
      return Array.isArray(xx) && xx.length === Ex && xx.every(Number.isFinite)
    }

    function jE(xx) {
      return ZE(xx.position, 3) && Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) && Number.isFinite(xx.fov)
    }
    const YE = Vx,
      SE = lx,
      dE = Ix;

    function GE(xx, Ex, Hx, Kx) {
      return Number.isFinite(xx) ? Math.min(Hx, Math.max(Ex, xx)) : Kx
    }

    function uE(xx, Ex, Hx) {
      return void 0 !== xx && Number.isFinite(xx) ? Math.min(Hx, Math.max(Ex, xx)) : void 0
    }

    function aE(xx) {
      const Ex = KE;
      return [Math.min(Ex, Math.max(-Ex, xx[0])), Math.min(Ex, Math.max(-Ex, xx[1])), Math.min(Ex, Math.max(-Ex, xx[2]))]
    }

    function RE(xx) {
      return "string" === typeof xx ? xx : ZE(xx, 3) ? aE(xx) : void 0
    }
    const tE = new RegExp("^-[1-9][0-9]*$");

    function AE(xx) {
      return "string" === typeof xx && tE.test(xx)
    }

    function bE(xx) {
      const Ex = [];
      if (!Array.isArray(xx)) return Ex;
      for (const Hx of xx.slice(0, sx)) {
        const xx = RE(Hx);
        void 0 === xx || "string" === typeof xx && !AE(xx) || Ex.push(xx)
      }
      return Ex
    }

    function QE(xx) {
      if (!ZE(xx, 3)) return;
      const Ex = Math.max(Math.abs(xx[0]), Math.abs(xx[1]), Math.abs(xx[2])),
        Hx = Math.hypot(xx[0] / Ex, xx[1] / Ex, xx[2] / Ex);
      return 0 === Ex || Ex * Hx < rE ? void 0 : [xx[0] / Ex / Hx, xx[1] / Ex / Hx, xx[2] / Ex / Hx]
    }

    function nE(xx) {
      if (void 0 !== xx) return "string" === typeof xx ? YE.includes(xx) ? xx : void 0 : ZE(xx, 4) ? [GE(xx[0], 0, 1, 0), GE(xx[1], vE, BE, 0), GE(xx[2], 0, 1, 1), GE(xx[3], vE, BE, 1)] : "linear"
    }

    function wE(xx) {
      if (xx) return {
        maxYaw: GE(xx.maxYaw, 0, zx, 0),
        maxPitch: GE(xx.maxPitch, 0, zx, 0),
        returnMs: uE(xx.returnMs, 0, Lx)
      }
    }
    const DE = new RegExp("^#[0-9a-fA-F]{6}$");

    function FE(xx) {
      var Ex;
      if ("object" !== typeof xx || null === xx) return;
      const Hx = Ox,
        Kx = Wx;
      return {
        colour: "string" === typeof xx.colour && DE.test(xx.colour) ? xx.colour : oE,
        outMs: GE(xx.outMs, Kx, Hx, Kx),
        holdMs: GE(null !== (Ex = xx.holdMs) && void 0 !== Ex ? Ex : 0, 0, Hx, 0),
        inMs: GE(xx.inMs, Kx, Hx, Kx)
      }
    }

    function XE(xx) {
      return !0 === xx || void 0
    }

    function qE(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const Ex = xx.lookAt;
      return Number.isFinite(xx.timeMs) && ZE(xx.position, 3) && (void 0 === Ex || "string" === typeof Ex || ZE(Ex, 3))
    }

    function gE(xx) {
      return {
        ...xx,
        timeMs: GE(xx.timeMs, 0, Cx, 0),
        position: aE(xx.position),
        lookAt: RE(xx.lookAt),
        lookDirection: QE(xx.lookDirection),
        fov: uE(xx.fov, Mx, Jx),
        easing: nE(xx.easing)
      }
    }

    function VE(xx) {
      const Ex = [];
      if (!Array.isArray(xx)) return Ex;
      for (const Hx of xx.slice(0, Nx)) {
        if (!qE(Hx)) continue;
        const xx = gE(Hx);
        (0 === Ex.length || xx.timeMs > Ex[Ex.length - 1].timeMs) && Ex.push(xx)
      }
      return Ex
    }
    var IE = Hx(40971),
      lE = Hx(40553);

    function yE(xx, Ex) {
      for (let Hx = 0; Hx < Ex.length; Hx++) Ex[Hx] = xx[Hx]
    }

    function UE(xx, Ex) {
      var Hx;
      return null !== (Hx = xx.fov) && void 0 !== Hx ? Hx : Ex.getDefaultFov()
    }

    function kE(xx, Ex, Hx, Kx, rx) {
      const vx = 2 / Kx,
        Bx = Math.exp(-vx * rx);
      for (let ox = 0; ox < xx.length; ox++) {
        const Kx = xx[ox] - Hx[ox],
          fx = (Ex[ox] + vx * Kx) * rx;
        xx[ox] = Hx[ox] + (Kx + fx) * Bx, Ex[ox] = (Ex[ox] - vx * fx) * Bx
      }
    }
    class ME {
      constructor(xx, Ex, Hx, Kx) {
        var rx, vx, Bx, ox, fx;
        this.settings = xx, this.xh = Ex, this.targets = Hx, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.KY = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, gx.v)((0, qx.l)(null !== (rx = xx.viewHeading) && void 0 !== rx ? rx : 0)),
          pitch: (0, gx.n)((0, qx.l)(null !== (vx = xx.viewElevation) && void 0 !== vx ? vx : 45))
        }, this.closestDistance = null !== (Bx = xx.closestDistance) && void 0 !== Bx ? Bx : Math.min(6, null !== (ox = xx.furthestDistance) && void 0 !== ox ? ox : 1 / 0), this.furthestDistance = null !== (fx = xx.furthestDistance) && void 0 !== fx ? fx : Math.max(64, this.closestDistance);
        const cx = (0, gx.k)(this.base.heading, this.base.pitch, this.forward),
          Tx = Kx.position,
          px = this.closestDistance;
        this.goal = [Tx[0] + cx[0] * px, Tx[1] + cx[1] * px, Tx[2] + cx[2] * px, px, this.base.heading, this.base.pitch]
      }
      update(xx, Ex, Hx) {
        var Kx, rx;
        this.placeGoal(null !== (Kx = this.settings.fov) && void 0 !== Kx ? Kx : this.xh.getBaseFov()), this.goal[4] = (0, gx.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const vx = null !== (rx = this.settings.smoothMs) && void 0 !== rx ? rx : 400;
        !this.started || vx < 1 ? (yE(this.goal, this.smoothed), this.KY.fill(0), this.started = !0) : kE(this.smoothed, this.KY, this.goal, vx, xx), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, gx.n)(this.smoothed[5]), Ex.apply(this.angles, Hx);
        const Bx = (0, gx.k)(Hx.heading, Hx.pitch, this.forward);
        for (let ox = 0; ox < 3; ox++) Hx.position[ox] = this.smoothed[ox] - Bx[ox] * this.smoothed[3];
        Hx.fov = UE(this.settings, this.xh)
      }
      continueFrom(xx) {
        xx instanceof ME && (yE(xx.goal, this.goal), yE(xx.smoothed, this.smoothed), yE(xx.KY, this.KY), this.framedTargets = xx.framedTargets, this.started = xx.started)
      }
      reset() {
        this.KY.fill(0), this.started = !1
      }
      placeGoal(xx) {
        var Ex;
        let Hx = 0;
        for (const cx of this.settings.targets) {
          const xx = this.targets.currentAimPoint(cx);
          xx && hE(xx, this.pointAt(Hx++))
        }
        if (Hx > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const xx = this.targets.aimPoint(this.xh.localPlayerId);
          xx && hE(xx, this.pointAt(Hx++))
        }
        const Kx = this.goal;
        if (0 === Hx) return void(Kx[3] = this.withinDistances(Kx[3]));
        for (let cx = 0; cx < 3; cx++) {
          let xx = 1 / 0,
            Ex = -1 / 0;
          for (let Kx = 0; Kx < Hx; Kx++) xx = Math.min(xx, this.points[Kx][cx]), Ex = Math.max(Ex, this.points[Kx][cx]);
          Kx[cx] = (xx + Ex) / 2
        }
        let rx = 0;
        for (let cx = 0; cx < Hx; cx++) {
          const xx = this.points[cx];
          rx = Math.max(rx, Math.hypot(xx[0] - Kx[0], xx[1] - Kx[1], xx[2] - Kx[2]))
        }
        const vx = Math.tan((0, qx.l)(xx) / 2),
          Bx = Math.atan(vx * (!0 === this.settings.letterbox ? lE.f : 1)),
          ox = Math.atan(vx * this.xh.getAspectRatio()),
          fx = (rx + (null !== (Ex = this.settings.padding) && void 0 !== Ex ? Ex : 2)) / Math.sin(Math.min(Bx, ox));
        Kx[3] = this.withinDistances(fx)
      }
      withinDistances(xx) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, xx))
      }
      pointAt(xx) {
        return xx === this.points.length && this.points.push([0, 0, 0]), this.points[xx]
      }
    }
    class JE {
      constructor(xx) {
        this.limits = xx, this.yawOffset = 0, this.pitchOffset = 0, this.RP = 0, this.pointedAt = null
      }
      continueFrom(xx) {
        this.limits && (this.yawOffset = xx.yawOffset, this.pitchOffset = xx.pitchOffset, this.RP = xx.RP)
      }
      update(xx, Ex) {
        const Hx = this.limits;
        if (!Hx) return;
        const Kx = Number.isFinite(Ex.Sy) ? Ex.Sy : 0,
          rx = Number.isFinite(Ex.Fy) ? Ex.Fy : 0;
        if (Ex.pointedAt) this.RP = 0, this.pointedAt = {
          heading: Ex.pointedAt.heading,
          pitch: Ex.pointedAt.pitch
        };
        else if (0 !== Kx || 0 !== rx) this.RP = 0, this.yawOffset += Kx, this.pitchOffset += rx;
        else {
          const Ex = Math.max(0, this.RP + xx - 200) - Math.max(0, this.RP - 200);
          if (this.RP += xx, void 0 !== Hx.returnMs && Ex > 0) {
            const xx = Hx.returnMs > 0 ? Math.exp(-3 * Ex / Hx.returnMs) : 0;
            this.yawOffset *= xx, this.pitchOffset *= xx
          }
        }
        this.clampOffsets(Hx)
      }
      clampOffsets(xx) {
        if (xx.maxYaw >= 180) this.yawOffset = (0, gx.z)(0, this.yawOffset);
        else {
          const Ex = (0, qx.l)(xx.maxYaw);
          this.yawOffset = Math.max(-Ex, Math.min(Ex, this.yawOffset))
        }
        const Ex = (0, qx.l)(xx.maxPitch);
        this.pitchOffset = Math.max(-Ex, Math.min(Ex, this.pitchOffset))
      }
      apply(xx, Ex) {
        this.pointedAt && this.limits && (this.yawOffset = (0, gx.z)(xx.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - xx.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Hx = (0, gx.n)(xx.pitch + this.pitchOffset);
        this.pitchOffset = Hx - xx.pitch, Ex.heading = (0, gx.v)(xx.heading + this.yawOffset), Ex.pitch = Hx
      }
      unapply(xx, Ex) {
        Ex.heading = (0, gx.v)(xx.heading - this.yawOffset), Ex.pitch = (0, gx.n)(xx.pitch - this.pitchOffset)
      }
    }
    const eE = 1e-6;

    function mE(xx) {
      return Math.sqrt(xx[0] * xx[0] + xx[1] * xx[1] + xx[2] * xx[2])
    }

    function LE(xx, Ex, Hx, Kx, rx) {
      const vx = rx * rx,
        Bx = vx * rx;
      return (2 * Bx - 3 * vx + 1) * xx + (Bx - 2 * vx + rx) * Ex + (-2 * Bx + 3 * vx) * Hx + (Bx - vx) * Kx
    }

    function OE(xx, Ex, Hx, Kx, rx) {
      const vx = rx * rx;
      return (6 * vx - 6 * rx) * xx + (3 * vx - 4 * rx + 1) * Ex + (-6 * vx + 6 * rx) * Hx + (3 * vx - 2 * rx) * Kx
    }

    function WE(xx, Ex) {
      const Hx = Ex[0] - xx[0],
        Kx = Ex[1] - xx[1],
        rx = Ex[2] - xx[2];
      return Math.sqrt(Hx * Hx + Kx * Kx + rx * rx)
    }

    function iE(xx, Ex, Hx, Kx, rx, vx) {
      for (let Bx = 0; Bx < 3; Bx++) vx[Bx] = rx ? xx[Bx] * Kx : Hx[Bx] - Ex[Bx];
      return rx && function(xx, Ex) {
        const Hx = mE(xx);
        if (Hx > Ex) {
          const Kx = Ex / Hx;
          xx[0] *= Kx, xx[1] *= Kx, xx[2] *= Kx
        }
      }(vx, 3 * WE(Ex, Hx)), vx
    }

    function zE(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < 3; rx++) Kx[rx] = 6 * (Ex[rx] - xx[rx]) - 2 * Hx[rx];
      if (mE(Kx) < eE)
        for (let rx = 0; rx < 3; rx++) Kx[rx] = Ex[rx] - xx[rx];
      return Kx
    }

    function NE(xx, Ex) {
      return [2 * Ex[0] - xx[0], 2 * Ex[1] - xx[1], 2 * Ex[2] - xx[2]]
    }

    function CE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      if (!vx && !Bx) return 0;
      const ox = vx ? xx : 2 * Ex - Hx,
        fx = Bx ? Hx : 2 * Ex - xx,
        cx = vx ? Kx : rx,
        Tx = Bx ? rx : Kx,
        px = (Ex - ox) / cx,
        hx = (fx - Ex) / Tx;
      if (px * hx <= 0) return 0;
      const Px = (fx - ox) / (cx + Tx),
        Zx = 3 * Math.min(Math.abs(px), Math.abs(hx));
      return Math.max(-Zx, Math.min(Zx, Px))
    }

    function sE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      const {
        u: ox,
        segmentMs: fx
      } = xx;
      if (!xx.curved) return Hx + (Kx - Hx) * ox;
      return LE(Hx, CE(Ex, Hx, Kx, xx.beforeMs, fx, vx, !0) * fx, Kx, CE(Hx, Kx, rx, fx, xx.afterMs, !0, Bx) * fx, ox)
    }

    function xH(xx) {
      return Math.abs(xx.pitch) >= gx.c
    }
    class EH {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.nodes = xx, this.prevNodes = Hx, this.nextNodes = Kx, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = xx.map(((xx, Hx) => this.nodeTangent(Ex, rx, Hx)))
      }
      sample(xx, Ex, Hx) {
        const {
          index: Kx,
          toIndex: rx,
          segmentMs: vx,
          curved: Bx
        } = xx, ox = this.fromAngles, fx = this.toAngles, cx = this.nodeAngles(Kx, Hx.position, Ex, ox), Tx = this.nodeAngles(rx, Hx.position, Ex, fx);
        if (vx > 0 && "aim" !== cx && "aim" !== Tx && this.liveTangent(xx, ox)) return Hx.heading = (0, gx.v)(ox.heading), void(Hx.pitch = ox.pitch);
        if ("none" === cx && "none" === Tx) return;
        !Bx && vx > 0 && ("tangent" === cx && this.liveTangent(xx, ox), "tangent" === Tx && this.liveTangent(xx, fx)), "none" === cx ? (0, gx.q)(fx, ox) : "none" === Tx && (0, gx.q)(ox, fx);
        const px = Bx && xx.beforeIndex >= 0 && "none" !== this.nodeAngles(xx.beforeIndex, Hx.position, Ex, this.beforeAngles),
          hx = Bx && xx.afterIndex >= 0 && "none" !== this.nodeAngles(xx.afterIndex, Hx.position, Ex, this.afterAngles),
          Px = (0, gx.B)(ox.heading, fx.heading),
          Zx = sE(xx, px ? (0, gx.B)(ox.heading, this.beforeAngles.heading) : 0, ox.heading, Px, hx ? (0, gx.B)(Px, this.afterAngles.heading) : 0, px, hx);
        Hx.heading = (0, gx.v)(Zx), Hx.pitch = (0, gx.n)(sE(xx, this.beforeAngles.pitch, ox.pitch, fx.pitch, this.afterAngles.pitch, px, hx))
      }
      nodeAngles(xx, Ex, Hx, Kx) {
        const rx = this.rawNodeAngles(xx, Ex, Hx, Kx);
        return "none" !== rx && xH(Kx) && !this.borrowHeading(this.prevNodes[xx], Ex, Hx, Kx) && this.borrowHeading(this.nextNodes[xx], Ex, Hx, Kx), rx
      }
      borrowHeading(xx, Ex, Hx, Kx) {
        const rx = this.borrowedAngles;
        return !(xx < 0 || "none" === this.rawNodeAngles(xx, Ex, Hx, rx) || xH(rx)) && (Kx.heading = rx.heading, !0)
      }
      rawNodeAngles(xx, Ex, Hx, Kx) {
        const rx = this.nodes[xx].keyframe;
        if (rx.lookDirection) return (0, gx.t)(rx.lookDirection, Kx), "aim";
        if (void 0 !== rx.lookAt) {
          const xx = Hx(rx.lookAt);
          if (xx) return (0, gx.u)(Ex, xx, Kx), "aim"
        }
        const vx = this.tangents[xx];
        return vx ? ((0, gx.q)(vx, Kx), "tangent") : "none"
      }
      liveTangent(xx, Ex) {
        const Hx = this.nodes[xx.index].position,
          Kx = this.nodes[xx.toIndex].position,
          rx = this.derivative;
        for (let vx = 0; vx < 3; vx++) rx[vx] = OE(Hx[vx], xx.fromTangent[vx], Kx[vx], xx.toTangent[vx], xx.u);
        return mE(rx) > 1e-9 ? ((0, gx.t)(rx, Ex), !0) : !(WE(Hx, Kx) < eE) && ((0, gx.t)(zE(Hx, Kx, xx.u < .5 ? xx.toTangent : xx.fromTangent, rx), Ex), !0)
      }
      nodeTangent(xx, Ex, Hx) {
        var Kx;
        const rx = xx[Hx];
        if (mE(rx) > 1e-9) return (0, gx.t)(rx, {
          heading: 0,
          pitch: 0
        });
        const vx = null !== (Kx = this.restDirectionTo(Hx, Hx + 1, xx, Ex)) && void 0 !== Kx ? Kx : this.restDirectionTo(Hx, Hx - 1, xx, Ex);
        return vx ? (0, gx.t)(vx, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(xx, Ex, Hx, Kx) {
        const rx = this.nodes[xx],
          vx = this.nodes[Ex];
        if (!vx || WE(rx.position, vx.position) < eE) return null;
        const [Bx, ox] = Ex > xx ? [rx, vx] : [vx, rx], fx = iE(Hx[Ex], Bx.position, ox.position, ox.timeMs - Bx.timeMs, Kx, [0, 0, 0]);
        return zE(Bx.position, ox.position, fx, [0, 0, 0])
      }
    }

    function HH(xx, Ex) {
      const Hx = xx.lookDirection || Ex.lookDirection ? function(xx, Ex) {
        if (!xx || !Ex) return xx === Ex;
        const Hx = mE(xx),
          Kx = mE(Ex);
        return Math.hypot(xx[0] / Hx - Ex[0] / Kx, xx[1] / Hx - Ex[1] / Kx, xx[2] / Hx - Ex[2] / Kx) < eE
      }(xx.lookDirection, Ex.lookDirection) : (Kx = xx.lookAt, rx = Ex.lookAt, "object" !== typeof Kx || "object" !== typeof rx ? Kx === rx : WE(Kx, rx) < eE);
      var Kx, rx;
      return WE(xx.position, Ex.position) < eE && xx.fov === Ex.fov && Hx
    }
    class KH {
      constructor(xx, Ex, Hx) {
        if (this.smooth = Ex, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === xx.length) throw new Error("A camera path needs at least one keyframe");
        for (let Bx = 1; Bx < xx.length; Bx++)
          if (!(xx[Bx].timeMs > xx[Bx - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = xx.map((xx => {
          var Ex;
          return {
            timeMs: xx.timeMs,
            position: [...xx.position],
            keyframe: xx,
            easing: (0, fE.r)(null !== (Ex = xx.easing) && void 0 !== Ex ? Ex : "linear")
          }
        }));
        const Kx = this.nodes[0],
          rx = this.nodes[this.nodes.length - 1],
          vx = Hx && this.nodes.length > 1;
        vx && !HH(Kx.keyframe, rx.keyframe) && this.nodes.push({
          ...Kx,
          timeMs: rx.timeMs + (rx.timeMs - Kx.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = vx ? this.nodes[this.nodes.length - 1].timeMs - Kx.timeMs : 0, this.prevNodes = this.nodes.map(((xx, Ex) => this.neighbour(Ex, -1))), this.nextNodes = this.nodes.map(((xx, Ex) => this.neighbour(Ex, 1))), this.prevGaps = this.prevNodes.map(((xx, Ex) => xx >= 0 ? this.gapMs(Ex, -1) : 0)), this.nextGaps = this.nextNodes.map(((xx, Ex) => xx >= 0 ? this.gapMs(Ex, 1) : 0)), this.velocities = this.nodes.map(((xx, Ex) => {
          const Hx = this.prevNodes[Ex],
            Kx = this.nextNodes[Ex];
          return function(xx, Ex, Hx, Kx, rx, vx) {
            if (vx[0] = 0, vx[1] = 0, vx[2] = 0, !xx && !Hx) return vx;
            const Bx = null !== xx && void 0 !== xx ? xx : NE(null !== Hx && void 0 !== Hx ? Hx : Ex, Ex),
              ox = null !== Hx && void 0 !== Hx ? Hx : NE(null !== xx && void 0 !== xx ? xx : Ex, Ex),
              fx = xx ? Kx : rx,
              cx = Hx ? rx : Kx,
              Tx = WE(Bx, Ex),
              px = WE(Ex, ox);
            if (Tx < eE || px < eE) return vx;
            const hx = Math.sqrt(Tx),
              Px = Math.sqrt(px),
              Zx = (hx + Px) / (fx + cx);
            for (let jx = 0; jx < 3; jx++) {
              const xx = (Ex[jx] - Bx[jx]) / hx - (ox[jx] - Bx[jx]) / (hx + Px) + (ox[jx] - Ex[jx]) / Px;
              vx[jx] = xx * Zx
            }
            return vx
          }(Hx >= 0 ? this.nodes[Hx].position : null, xx.position, Kx >= 0 ? this.nodes[Kx].position : null, this.prevGaps[Ex], this.nextGaps[Ex], [0, 0, 0])
        })), this.aim = new EH(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Ex)
      }
      sample(xx, Ex, Hx, Kx) {
        const rx = this.findSegment(this.pathTime(xx));
        this.samplePosition(rx, Kx.position), this.aim.sample(rx, Ex, Kx);
        const {
          beforeIndex: vx,
          afterIndex: Bx
        } = rx;
        Kx.fov = sE(rx, vx >= 0 ? this.fovAt(vx, Hx) : 0, this.fovAt(rx.index, Hx), this.fovAt(rx.toIndex, Hx), Bx >= 0 ? this.fovAt(Bx, Hx) : 0, vx >= 0, Bx >= 0)
      }
      pathTime(xx) {
        const Ex = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || xx <= Ex) return xx;
        const Hx = xx - Ex;
        return Ex + Hx - this.loopMs * Math.floor(Hx / this.loopMs)
      }
      findSegment(xx) {
        const Ex = this.nodes,
          Hx = this.segment;
        let Kx = Hx.index;
        for (xx < Ex[Kx].timeMs && (Kx = 0); Kx < Ex.length - 2 && Ex[Kx + 1].timeMs <= xx;) Kx++;
        const rx = Math.min(Kx + 1, Ex.length - 1),
          vx = Ex[rx].timeMs - Ex[Kx].timeMs;
        return Hx.index = Kx, Hx.toIndex = rx, Hx.segmentMs = vx, Hx.u = vx > 0 ? (0, fE.n)((xx - Ex[Kx].timeMs) / vx, Ex[Kx].easing) : 1, Hx.curved = this.smooth && vx > 0, Hx.beforeIndex = this.prevNodes[Kx], Hx.afterIndex = this.nextNodes[rx], Hx.beforeMs = this.prevGaps[Kx], Hx.afterMs = this.nextGaps[rx], Hx
      }
      samplePosition(xx, Ex) {
        const {
          fromTangent: Hx,
          toTangent: Kx,
          curved: rx
        } = xx, vx = this.nodes[xx.index].position, Bx = this.nodes[xx.toIndex].position;
        iE(this.velocities[xx.index], vx, Bx, xx.segmentMs, rx, Hx), iE(this.velocities[xx.toIndex], vx, Bx, xx.segmentMs, rx, Kx);
        const ox = xx.u;
        for (let fx = 0; fx < 3; fx++) Ex[fx] = rx ? LE(vx[fx], Hx[fx], Bx[fx], Kx[fx], ox) : vx[fx] + (Bx[fx] - vx[fx]) * ox
      }
      fovAt(xx, Ex) {
        var Hx;
        return null !== (Hx = this.nodes[xx].keyframe.fov) && void 0 !== Hx ? Hx : Ex
      }
      neighbour(xx, Ex) {
        const Hx = this.nodes.length - 1,
          Kx = xx + Ex;
        return Kx >= 0 && Kx <= Hx ? Kx : this.loopMs <= 0 || Hx < 2 ? -1 : Kx < 0 ? Hx - 1 : 1
      }
      gapMs(xx, Ex) {
        const Hx = this.nodes.length - 1;
        if (1 === Ex) {
          const Ex = xx === Hx ? 0 : xx;
          return this.nodes[Ex + 1].timeMs - this.nodes[Ex].timeMs
        }
        const Kx = 0 === xx ? Hx : xx;
        return this.nodes[Kx].timeMs - this.nodes[Kx - 1].timeMs
      }
    }

    function rH(xx, Ex, Hx) {
      return null !== Hx && Number.isFinite(Hx) ? (xx.set(Ex, Hx), Hx) : xx.get(Ex)
    }
    class vH {
      constructor(xx) {
        this.xh = xx, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Ex => xx.getEntityPosition(Ex), this.readAimPoint = Ex => xx.getEntityAimPoint(Ex)
      }
      aimPoint(xx) {
        return "string" !== typeof xx ? ZE(xx, 3) ? xx : null : this.resolve(xx, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(xx) {
        const Ex = "string" === typeof xx ? this.xh.getEntityAimPoint(xx) : xx;
        return Ex && ZE(Ex, 3) ? Ex : null
      }
      feetPosition(xx) {
        return this.resolve(xx, this.readFeet, this.lastFeet)
      }
      heading(xx) {
        const Ex = rH(this.lastHeadings, xx, this.xh.getEntityHeading(xx));
        return void 0 !== Ex ? Ex : xx === this.xh.localPlayerId ? 0 : this.heading(this.xh.localPlayerId)
      }
      pitch(xx) {
        var Ex;
        return null !== (Ex = rH(this.lastPitches, xx, this.xh.getEntityPitch(xx))) && void 0 !== Ex ? Ex : 0
      }
      lookHeading(xx) {
        var Ex;
        return null !== (Ex = rH(this.lastLookHeadings, xx, this.xh.getEntityLookHeading(xx))) && void 0 !== Ex ? Ex : this.heading(xx)
      }
      resolve(xx, Ex, Hx) {
        const Kx = Ex(xx);
        let rx = Hx.get(xx);
        return Kx && ZE(Kx, 3) ? (rx || (rx = [0, 0, 0], Hx.set(xx, rx)), rx[0] = Kx[0], rx[1] = Kx[1], rx[2] = Kx[2], rx) : rx || (xx === this.xh.localPlayerId ? null : this.resolve(this.xh.localPlayerId, Ex, Hx))
      }
    }
    const BH = 20 * Math.PI / 180,
      oH = Math.cos(BH);
    class fH {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(xx, Ex, Hx, Kx) {
        this.advance(Kx);
        const rx = this.slice;
        xx < Ex && (xx < this.nearest[rx] || !this.holdsAlong(rx, Hx)) && (this.nearest[rx] = xx, this.nearestDir.set(Hx, 3 * rx));
        let vx = Math.min(xx, Ex);
        for (let fx = 0; fx < 8; fx++) this.nearest[fx] < vx && this.holdsAlong(fx, Hx) && (vx = this.nearest[fx]);
        const Bx = this.distance,
          ox = Bx < 0 || vx <= Bx ? vx : vx + (Bx - vx) * Math.exp(-Kx / 150);
        return Ex - ox < .001 ? (this.reset(), Ex) : (this.distance = ox, ox)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      bC(xx) {
        this.distance = xx.distance, this.nearest.set(xx.nearest), this.nearestDir.set(xx.nearestDir), this.slice = xx.slice, this.sliceLeftMs = xx.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(xx, Ex) {
        const Hx = 3 * xx;
        return Ex[0] * this.nearestDir[Hx] + Ex[1] * this.nearestDir[Hx + 1] + Ex[2] * this.nearestDir[Hx + 2] >= oH
      }
      advance(xx) {
        if (xx >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= xx; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function cH(xx) {
      return {
        heading: xx.heading,
        pitch: xx.pitch
      }
    }

    function TH(xx, Ex) {
      Number.isFinite(xx.heading) && Number.isFinite(xx.pitch) || (0, gx.q)(Ex, xx)
    }

    function pH(xx, Ex, Hx, Kx, rx) {
      if (Ex) return void(0, gx.t)(Ex, rx);
      const vx = Kx.aimPoint(Hx);
      vx && (0, gx.u)(xx, vx, rx)
    }
    class hH {
      constructor(xx, Ex, Hx, Kx) {
        this.settings = xx, this.xh = Ex, this.targets = Hx, this.base = void 0, this.base = cH(Kx)
      }
      update(xx, Ex, Hx) {
        var Kx;
        const rx = this.settings;
        hE(rx.position, Hx.position), pH(rx.position, rx.lookDirection, null !== (Kx = rx.lookAt) && void 0 !== Kx ? Kx : this.xh.localPlayerId, this.targets, this.base), Ex.apply(this.base, Hx), Hx.fov = UE(rx, this.xh)
      }
      continueFrom(xx) {
        xx instanceof hH && (0, gx.q)(xx.base, this.base)
      }
      reset(xx) {
        TH(this.base, xx)
      }
    }
    class PH {
      constructor(xx, Ex, Hx, Kx) {
        this.settings = xx, this.xh = Ex, this.targets = Hx, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.KY = [0, 0, 0], this.started = !1, this.pull = new fH, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new IE.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = cH(Kx), this.goal = [...Kx.position]
      }
      update(xx, Ex, Hx, Kx) {
        var rx, vx;
        const Bx = this.settings,
          ox = null !== (rx = Bx.target) && void 0 !== rx ? rx : this.xh.localPlayerId,
          fx = this.targets.feetPosition(ox),
          cx = "eye" === Bx.anchor,
          Tx = cx && !Bx.lookDirection && void 0 === Bx.lookAt;
        this.drag.update(Kx);
        let px = !1;
        var hx, Px;
        fx && (px = this.foundFeet && WE(this.lastFeet, fx) > 32 + .1 * xx, hE(fx, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (hx = cx ? this.targets.aimPoint(ox) : null) && void 0 !== hx ? hx : fx, ox), Tx || this.drag.orbit(this.goal, null !== (Px = this.targets.aimPoint(ox)) && void 0 !== Px ? Px : fx));
        const Zx = null !== (vx = Bx.smoothMs) && void 0 !== vx ? vx : 0;
        !this.started || Zx < 1 || px ? (hE(this.goal, this.smoothed), this.KY.fill(0), this.started = !0) : kE(this.smoothed, this.KY, this.goal, Zx, xx), px && this.pull.reset(), hE(this.smoothed, Hx.position);
        const jx = !0 === Bx.avoidTerrain ? this.pullIn(ox, xx, Hx) : 1;
        let Yx = this.goal;
        if ("target" === Bx.offsetSpace) Yx = Hx.position;
        else if (jx < 1) {
          Yx = this.aimOrigin;
          for (let xx = 0; xx < 3; xx++) Yx[xx] = Hx.position[xx] + (this.goal[xx] - this.smoothed[xx]) * jx
        }
        if (Tx) {
          const Ex = this.targets.lookHeading(ox),
            Hx = this.targets.pitch(ox),
            Kx = 1 - Math.exp(-xx / 50),
            rx = (0, gx.v)(this.eyeHeading + (0, gx.z)(this.eyeHeading, Ex) * Kx),
            vx = this.eyePitch + (Hx - this.eyePitch) * Kx,
            Bx = ox !== this.xh.localPlayerId && Number.isFinite(rx) && Number.isFinite(vx) && !px;
          this.eyeHeading = Bx ? rx : (0, gx.v)(Ex), this.eyePitch = Bx ? vx : Hx, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Sx;
          this.eyeHeading = NaN, this.eyePitch = NaN, pH(Yx, Bx.lookDirection, null !== (Sx = Bx.lookAt) && void 0 !== Sx ? Sx : ox, this.targets, this.base)
        }
        Ex.apply(Tx && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Hx), Hx.fov = UE(Bx, this.xh)
      }
      continueFrom(xx) {
        xx instanceof PH && Ux(xx.settings.target, this.settings.target) && ((0, gx.q)(xx.base, this.base), hE(xx.goal, this.goal), hE(xx.lastFeet, this.lastFeet), this.foundFeet = xx.foundFeet, hE(xx.smoothed, this.smoothed), hE(xx.KY, this.KY), this.started = xx.started, this.eyeHeading = xx.eyeHeading, this.eyePitch = xx.eyePitch, xx.settings.anchor === this.settings.anchor && this.drag.bC(xx.drag), !0 === xx.settings.avoidTerrain && this.pull.bC(xx.pull))
      }
      reset(xx) {
        TH(this.base, xx), this.KY.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(xx, Ex, Hx) {
        const Kx = this.targets.aimPoint(xx),
          rx = Hx.position,
          vx = Kx ? WE(Kx, rx) : NaN;
        if (!Kx || !(vx > 0)) return this.pull.reset(), 1;
        const Bx = this.toCamera;
        for (let fx = 0; fx < 3; fx++) Bx[fx] = (rx[fx] - Kx[fx]) / vx;
        const ox = this.pull.update(function(xx, Ex, Hx, Kx) {
          const rx = xx.raycastTerrain(Ex, Hx, Kx);
          return null !== rx && Number.isFinite(rx) ? Math.min(Kx, Math.max(0, rx - .2)) : Kx
        }(this.xh, Kx, Bx, vx), vx, Bx, Ex);
        if (ox >= vx) return 1;
        for (let fx = 0; fx < 3; fx++) rx[fx] = Kx[fx] + Bx[fx] * ox;
        return ox / vx
      }
      placeGoal(xx, Ex) {
        const Hx = this.settings.offset;
        let Kx = Hx[0],
          rx = Hx[2];
        if ("target" === this.settings.offsetSpace) {
          const xx = this.targets.heading(Ex),
            vx = Math.cos(xx),
            Bx = Math.sin(xx);
          Kx = Hx[0] * vx + Hx[2] * Bx, rx = -Hx[0] * Bx + Hx[2] * vx
        }
        this.goal[0] = xx[0] + Kx, this.goal[1] = xx[1] + Hx[1], this.goal[2] = xx[2] + rx
      }
    }
    class ZH {
      constructor(xx, Ex, Hx, Kx) {
        var rx, vx;
        this.settings = xx, this.xh = Ex, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = xx.keyframes.length > 0 ? new KH(xx.keyframes, null === (rx = xx.smooth) || void 0 === rx || rx, null !== (vx = xx.loop) && void 0 !== vx && vx) : null, this.base = PE(Kx, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = xx => Hx.aimPoint(xx)
      }
      update(xx, Ex, Hx) {
        this.elapsedMs += xx;
        const Kx = UE(this.settings, this.xh);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Kx, this.base) : this.base.fov = Kx, hE(this.base.position, Hx.position), Hx.fov = this.base.fov, Ex.apply(this.base, Hx)
      }
      continueFrom(xx) {
        xx instanceof ZH && Ux(xx.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = xx.elapsedMs, PE(xx.base, this.base))
      }
      reset(xx) {
        TH(this.base, xx), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function jH(xx, Ex) {
      return function(xx, Ex) {
        return Ux(xx, Ex, yx)
      }(xx, Ex)
    }
    class YH {
      constructor(xx, Ex, Hx) {
        var Kx;
        this.settings = xx, this.xh = Ex, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const rx = null !== Hx && Hx.settings.mode === xx.mode,
          vx = rx ? Hx.pose : Ex.getDefaultPose();
        this.pose = PE(vx, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = PE(rx ? Hx.lastGoodPose : vx, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new JE(xx.playerLook), this.targets = null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.targets) && void 0 !== Kx ? Kx : new vH(Ex);
        const Bx = PE(vx, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        rx && Hx.look.unapply(Bx, Bx), this.mode = function(xx, Ex, Hx, Kx) {
          switch (xx.mode) {
            case "fixed":
              return new hH(xx, Ex, Hx, Kx);
            case "follow":
              return new PH(xx, Ex, Hx, Kx);
            case "path":
              return new ZH(xx, Ex, Hx, Kx);
            case "frame":
              return new ME(xx, Ex, Hx, Kx)
          }
        }(xx, Ex, this.targets, Bx), rx && (this.look.continueFrom(Hx.look), this.mode.continueFrom(Hx.mode))
      }
      update(xx, Ex) {
        return this.look.update(xx, Ex), this.mode.update(xx, this.look, this.pose, Ex), jE(this.pose) ? PE(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), PE(this.lastGoodPose, this.pose), this.mode.reset(jE(this.lastGoodPose) ? this.lastGoodPose : this.xh.getDefaultPose())), this.pose
      }
    }

    function SH(xx) {
      return [0, 0, xx[2], xx[3]]
    }
    class dH {
      constructor(xx) {
        this.xh = xx, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new TE, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(xx) {
        const Ex = function(xx) {
          if ("object" !== typeof xx || null === xx) return {
            mode: "default"
          };
          const Ex = {
              blendInMs: uE(xx.blendInMs, 0, kx),
              blendEasing: nE(xx.blendEasing),
              transition: FE(xx.transition),
              letterbox: XE(xx.letterbox),
              hideHud: XE(xx.hideHud)
            },
            Hx = {
              mode: "default",
              ...Ex
            };
          if ("default" === xx.mode || "fixed" === xx.mode && !ZE(xx.position, 3)) return Hx;
          const Kx = {
            ...Ex,
            fov: uE(xx.fov, Mx, Jx),
            playerFacing: (rx = xx.playerFacing, SE.includes(rx) ? rx : void 0),
            playerLook: wE(xx.playerLook)
          };
          var rx, vx, Bx;
          switch (xx.mode) {
            case "fixed":
              return {
                ...xx, ...Kx, position: aE(xx.position), lookAt: RE(xx.lookAt), lookDirection: QE(xx.lookDirection)
              };
            case "follow":
              return {
                ...xx, ...Kx, target: "string" === typeof xx.target ? xx.target : void 0, anchor: (Bx = xx.anchor, dE.includes(Bx) ? Bx : void 0), lookAt: RE(xx.lookAt), offset: (vx = xx.offset, Array.isArray(vx) ? [GE(vx[0], -ex, ex, 0), GE(vx[1], -ex, ex, 0), GE(vx[2], -ex, ex, 0)] : [0, 0, 0]), lookDirection: QE(xx.lookDirection), smoothMs: uE(xx.smoothMs, 0, mx)
              };
            case "path":
              return {
                ...xx, ...Kx, keyframes: VE(xx.keyframes)
              };
            case "frame":
              return {
                ...xx, ...Kx, targets: bE(xx.targets), viewHeading: uE(xx.viewHeading, -EE, EE), viewElevation: uE(xx.viewElevation, 0, HE), padding: uE(xx.padding, 0, xE), closestDistance: uE(xx.closestDistance, 0, xE), furthestDistance: uE(xx.furthestDistance, 0, xE), smoothMs: uE(xx.smoothMs, 0, mx)
              };
            default:
              return Hx
          }
        }(xx);
        if (Ux(Ex, this.pending ? this.pending.settings : this.settings)) return;
        const Hx = jH(this.settings, Ex);
        if (void 0 !== Ex.transition && !Hx) return this.pending = {
          settings: Ex,
          shot: "default" === Ex.mode ? null : new YH(Ex, this.xh, null)
        }, void this.fade.fadeOut(Ex.transition);
        const Kx = null !== this.pending;
        this.pending = null, !Kx && Hx || this.fade.fadeIn(Wx), this.show(Ex, !1)
      }
      show(xx, Ex) {
        var Hx, Kx;
        if (Ux(xx, this.settings)) return;
        const rx = !Ex && jH(this.settings, xx);
        this.settings = xx;
        const vx = null !== this.blend && this.blend.elapsedMs > 0,
          Bx = PE(this.hasOutput ? this.output : this.xh.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === xx.mode ? null : new YH(xx, this.xh, Ex ? null : this.shot), rx) return;
        const ox = Ex || !this.shot && !this.hasOutput ? 0 : null !== (Hx = xx.blendInMs) && void 0 !== Hx ? Hx : 0;
        if (ox <= 0) return void(this.blend = null);
        const fx = (0, fE.r)(null !== (Kx = xx.blendEasing) && void 0 !== Kx ? Kx : "easeInOut");
        this.blend = {
          from: Bx,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: ox,
          easing: vx ? SH(fx) : fx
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
      update(xx, Ex) {
        const Hx = Number.isFinite(xx) && xx > 0 ? xx : 0;
        if (this.fade.advance(Hx) && null !== this.pending) {
          const {
            settings: xx
          } = this.pending;
          this.pending = null, this.show(xx, !0)
        }
        this.loadingPositions.length = 0;
        const Kx = this.pending;
        if (null !== Kx && void 0 !== Kx && Kx.shot) {
          const xx = "path" === Kx.settings.mode ? 0 : Hx;
          this.noteLoadingPosition(Kx.shot.update(xx, pE).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const rx = this.shot ? this.shot.update(Hx, Ex) : this.xh.getDefaultPose();
        this.shot && this.noteLoadingPosition(rx.position);
        const vx = this.blend;
        if (!vx) return this.writeOutput(rx);
        vx.elapsedMs += Hx;
        const Bx = Math.min(1, vx.elapsedMs / vx.durationMs);
        if (vx.headingDelta = Number.isFinite(vx.headingDelta) ? (0, gx.B)(vx.headingDelta, rx.heading - vx.from.heading) : (0, gx.z)(vx.from.heading, rx.heading), function(xx, Ex, Hx, Kx, rx) {
            for (let vx = 0; vx < 3; vx++) rx.position[vx] = xx.position[vx] + (Ex.position[vx] - xx.position[vx]) * Kx;
            rx.heading = (0, gx.v)(xx.heading + Hx * Kx), rx.pitch = xx.pitch + (Ex.pitch - xx.pitch) * Kx, rx.fov = xx.fov + (Ex.fov - xx.fov) * Kx
          }(vx.from, rx, vx.headingDelta, (0, fE.n)(Bx, vx.easing), this.mixed), Bx >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else vx.fromScripted && this.noteLoadingPosition(vx.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(xx) {
        if (xx.every(Number.isFinite)) {
          const Ex = this.loadingPositions;
          Ex.push(hE(xx, this.loadingSlots[Ex.length]))
        }
      }
      writeOutput(xx) {
        const Ex = this.output;
        jE(xx) ? PE(xx, Ex) : this.hasOutput || PE(this.xh.getDefaultPose(), Ex), Ex.pitch = (0, gx.n)(Ex.pitch);
        const Hx = this.xh.getDefaultFov(),
          Kx = Number.isFinite(Hx) && Hx > 0 && Hx < 180,
          rx = Kx ? Math.min(Mx, Hx) : Mx,
          vx = Kx ? Math.max(Jx, Hx) : Jx;
        return Ex.fov = Number.isFinite(Ex.fov) ? Math.min(vx, Math.max(rx, Ex.fov)) : vx, this.hasOutput = !0, Ex
      }
    }
    var GH = Hx(42108),
      uH = Hx(4003);

    function aH(xx) {
      if (!AE(xx)) return null;
      const Ex = Number(xx);
      return (0 | Ex) === Ex ? Ex : null
    }
    class RH {
      constructor(xx) {
        this.api = xx, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.nr = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = jx.Vc, this.localName = String(jx.Vc)
      }
      readView() {
        this.defaultPoseRead = !1, this.nr = null;
        const xx = this.api.queries.directorView() >= jx.wb.BYTES ? this.api.scratchData(jx.wb.BYTES, "the director's view") : null;
        null !== xx && (this.defaultFov = (0, qx.w)(jx.wb.fov(xx, 0)), this.baseFov = (0, qx.w)(jx.wb.baseFov(xx, 0)), this.aspect = jx.wb.aspect(xx, 0), this.bodyHeading = jx.wb.bodyHeading(xx, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(xx) {
        this.viewHeading = xx
      }
      get localPlayerId() {
        const xx = jx.y.localId(this.api.apiView, 0);
        return xx !== this.localId && (this.localId = xx, this.localName = String(xx)), this.localName
      }
      getEntityPosition(xx) {
        return this.readEntity(xx) ? this.entityFeet : null
      }
      getEntityAimPoint(xx) {
        return this.readEntity(xx) ? this.entityAim : null
      }
      getEntityHeading(xx) {
        const Ex = aH(xx);
        if (null === Ex) return null;
        const Hx = jx.y.localId(this.api.apiView, 0);
        return Ex === Hx && Hx !== jx.Vc ? this.viewHeading : this.readEntity(xx) ? this.entityHeading : null
      }
      getEntityPitch(xx) {
        return this.readEntity(xx) ? this.entityPitch : null
      }
      getEntityLookHeading(xx) {
        return this.readEntity(xx) ? this.entityLookHeading : null
      }
      raycastTerrain(xx, Ex, Hx) {
        const Kx = this.api.queries.cameraSweep(xx[0], xx[1], xx[2], Ex[0], Ex[1], Ex[2], Hx);
        return Kx < Hx - 1e-6 ? Kx : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const xx = this.defaultPose;
        xx.fov = this.defaultFov;
        const Ex = this.api.queries.directorDefaultPose() >= jx.sb.BYTES ? this.api.scratchData(jx.sb.BYTES, "the director's default pose") : null;
        if (null === Ex) return xx;
        for (let Hx = 0; Hx < 3; Hx++) xx.position[Hx] = jx.sb.eye(Ex, 0, Hx);
        return xx.heading = jx.sb.heading(Ex, 0), xx.pitch = jx.sb.pitch(Ex, 0), xx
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
        const Ex = aH(xx);
        if (null === Ex) return !1;
        if (Ex === this.nr) return this.entityLive;
        this.nr = Ex;
        const Hx = this.api.queries.directorEntity(Ex) >= jx.tb.BYTES ? this.api.scratchData(jx.tb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Hx, null === Hx) return !1;
        for (let vx = 0; vx < 3; vx++) this.entityFeet[vx] = jx.tb.feet(Hx, 0, vx), this.entityAim[vx] = this.entityFeet[vx];
        this.entityAim[1] += jx.tb.eyeHeight(Hx, 0), this.entityHeading = jx.tb.heading(Hx, 0);
        const Kx = jx.tb.pitch(Hx, 0);
        this.entityPitch = Number.isNaN(Kx) ? null : Kx;
        const rx = jx.tb.lookHeading(Hx, 0);
        return this.entityLookHeading = Number.isNaN(rx) ? null : rx, !0
      }
    }
    const tH = {
        mode: "default"
      },
      AH = {
        show: () => {},
        clear: () => {}
      };

    function bH() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class QH {
      constructor(xx) {
        this.options = xx, this.xh = void 0, this.director = void 0, this.latest = tH, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Sy: 0,
          Fy: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = jx.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.aP = new Int32Array(3 * jx.Dd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * jx.Dd), this.xh = new RH(xx.api), this.director = new dH(this.xh)
      }
      settingsChanged(xx) {
        let Ex = tH;
        if (xx.length > 0) try {
          Ex = (0, GH.b)(xx)
        } catch {}
        this.latest = Ex, this.pending = Ex
      }
      call(xx, Ex, Hx, Kx, rx, vx) {
        var Bx, ox;
        this.holding = !1;
        const fx = this.answeredPose && 0 === (Kx & jx.vb.Held);
        let cx;
        try {
          cx = this.answer(xx, Ex, Hx, Kx, rx, vx), this.threw = !1
        } catch (Tx) {
          this.options.reportError(Tx);
          cx = !this.threw && this.answeredPose && !fx ? this.sendLastPose() : jx.qb.None, this.threw = !0
        }
        return this.answeredPose = cx !== jx.qb.None, this.holding = this.answeredPose && !fx, null === (Bx = (ox = this.options).showFacing) || void 0 === Bx || Bx.call(ox, this.holding ? this.facing : null), cx
      }
      holdsView() {
        return this.holding
      }
      answer(xx, Ex, Hx, Kx, rx, vx) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          xh: Bx
        } = this;
        Bx.readView();
        if (0 !== (Kx & jx.vb.Held) || Bx.setViewHeading((0, gx.v)(Bx.bodyHeading)), void 0 !== this.pending) {
          const xx = this.pending;
          this.pending = void 0, this.director.setSettings(xx), this.syncShownSettings()
        }
        this.readLook((0, uH.d)(Ex), (0, uH.d)(Hx), Kx, (0, uH.d)(rx), (0, uH.d)(vx));
        const ox = this.director.update(xx / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ox) return jx.qb.None;
        const fx = this.lastPose;
        return hE(ox.position, fx.position), fx.heading = (0, gx.v)(ox.heading), fx.pitch = (0, gx.n)(ox.pitch), fx.fovRadians = (0, qx.l)(ox.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return jx.qb.Pose;
        switch (this.facing) {
          case "camera":
            return jx.qb.FaceCamera;
          case "cursor":
            return jx.qb.FaceCursor;
          default:
            return jx.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: xx,
          heading: Ex,
          pitch: Hx,
          fovRadians: Kx
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(xx[0], xx[1], xx[2], Ex, Hx, Kx) ? jx.qb.None : this.lastAnswer
      }
      afterFrame(xx) {
        xx ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = tH, this.idle()
      }
      restart() {
        const xx = this.holding;
        this.idle(), this.holding = xx
      }
      idle() {
        var xx, Ex;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new dH(this.xh), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (xx = (Ex = this.options).showFacing) || void 0 === xx || xx.call(Ex, null), this.setCentres(0)
      }
      syncShownSettings() {
        const xx = this.director.getSettings();
        if (xx === this.shownSettings) return;
        this.shownSettings = xx;
        const Ex = function(xx) {
          var Ex;
          const Hx = "default" === xx.mode ? "movement" : null !== (Ex = xx.playerFacing) && void 0 !== Ex ? Ex : "movement";
          return "cursor" === Hx ? {
            facing: Hx,
            mouseTurns: null
          } : {
            facing: Hx,
            mouseTurns: "default" !== xx.mode && void 0 !== xx.playerLook ? "look" : "view"
          }
        }(xx);
        this.facing = Ex.facing, this.mouseTurns = Ex.mouseTurns
      }
      readLook(xx, Ex, Hx, Kx, rx) {
        const vx = this.look;
        (0, IE.h)(vx);
        const Bx = 0 !== (Hx & jx.vb.LookPointed);
        if (null === this.mouseTurns && !Bx) return vx.Sy = 0, vx.Fy = 0, void(vx.pointedAt = void 0);
        let ox;
        Bx && (this.pointedAt.heading = Kx, this.pointedAt.pitch = rx, ox = this.pointedAt);
        const {
          xh: fx
        } = this;
        fx.setViewHeading(function(xx, Ex, Hx, Kx, rx, vx) {
          return vx.Sy = 0, vx.Fy = 0, vx.pointedAt = void 0, void 0 !== Kx ? rx ? (vx.pointedAt = Kx, xx) : (0, gx.v)(Kx.heading) : rx ? (vx.Sy = Ex, vx.Fy = Hx, xx) : (0, gx.v)(xx + Ex)
        }(fx.getViewHeading(), xx, Ex, ox, "look" === this.mouseTurns, vx))
      }
      writeCentres(xx) {
        const Ex = this.next,
          Hx = Math.min(xx.length, jx.Dd);
        for (let Kx = 0; Kx < Hx; Kx++)
          for (let Hx = 0; Hx < 3; Hx++) Ex[3 * Kx + Hx] = Math.floor(xx[Kx][Hx] / jx.H);
        this.setCentres(Hx)
      }
      setCentres(xx) {
        const {
          aP: Ex,
          next: Hx
        } = this;
        let Kx = xx === this.centresLen;
        for (let rx = 0; Kx && rx < 3 * xx; rx++) Kx = Ex[rx] === Hx[rx];
        Kx || (Ex.fill(0), Ex.set(Hx.subarray(0, 3 * xx)), this.centresLen = xx, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const xx = this.options.cmd();
        null !== xx && (0, jx.xf)(xx, 0, this.aP, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var xx, Ex, Hx;
        return null !== (xx = null === (Ex = (Hx = this.options).screen) || void 0 === Ex ? void 0 : Ex.call(Hx)) && void 0 !== xx ? xx : AH
      }
      hidden() {
        var xx;
        return (null !== (xx = this.options.isPageHidden) && void 0 !== xx ? xx : bH)()
      }
      now() {
        var xx, Ex, Hx;
        return null !== (xx = null === (Ex = (Hx = this.options).now) || void 0 === Ex ? void 0 : Ex.call(Hx)) && void 0 !== xx ? xx : performance.now()
      }
    }
    var nH = Hx(873);
    var wH = Hx(40062);
    const DH = jx.H * jx.H * jx.H,
      FH = Math.log2(jx.H),
      XH = jx.H - 1,
      qH = 65535,
      gH = jx.Z.BYTES / 4,
      VH = new Uint16Array(DH);

    function IH(xx, Ex, Hx) {
      return xx * jx.H * jx.H + Ex * jx.H + Hx
    }
    class lH {
      constructor(xx) {
        this.chunk = xx
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(xx, Ex, Hx) {
        return IH(xx, Ex, Hx)
      }
    }
    class yH {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class UH {
      constructor(xx, Ex, Hx, Kx) {
        this.table = xx, this.slot = Ex, this.generation = Hx, this.epoch = Kx, this.Vh = new lH(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = VH, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get wEx() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Fj() {
        const xx = this.gameVoxels(),
          Ex = this.layers ??= new Uint16Array(jx.H);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Hx = 0; 0 !== this.staleLayers; Hx++) {
          const Kx = 1 << Hx;
          0 !== (this.staleLayers & Kx) && (this.staleLayers &= ~Kx, Ex[Hx] = kH(xx, Hx))
        }
        return Ex
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const xx = this.voxelData(),
          Ex = this.writes;
        if (null === Ex || 0 === Ex.ids.size) return xx;
        if (Ex.from !== xx) {
          const Hx = Ex.patched ??= new Uint16Array(DH);
          Hx.set(xx);
          for (const [xx, Kx] of Ex.ids) Hx[xx] = Kx;
          Ex.from = xx
        }
        return Ex.patched
      }
      written(xx) {
        var Ex;
        return null === (Ex = this.writes) || void 0 === Ex ? void 0 : Ex.ids.get(xx)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(xx, Ex, Hx) {
        const Kx = this.writes ??= new yH;
        Kx.ids.set(xx, Ex), Hx && Kx.cleared.add(xx), null !== Kx.from && (Kx.patched[xx] = Ex);
        const rx = 1 << (xx >> FH & XH);
        Kx.layers |= rx, this.staleLayers |= rx, this.writeCount++
      }
      clearWrites() {
        const xx = this.writes;
        null !== xx && (this.staleLayers |= xx.layers, xx.ids.clear(), xx.cleared.clear(), xx.layers = 0, xx.from = null)
      }
      dataCleared(xx) {
        var Ex;
        return !0 === (null === (Ex = this.writes) || void 0 === Ex ? void 0 : Ex.cleared.has(xx))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const xx = this.table.slotWords(),
          Ex = this.slot * gH;
        if (this.epoch !== this.table.epoch || Ex + gH > xx.length || 0 === xx[Ex + 3] || xx[Ex + 2] !== this.generation) return this.data = VH, this.dataPtr = 0, VH;
        this.version = xx[Ex + 1];
        const Hx = xx[Ex + 0],
          Kx = xx.buffer;
        return Hx === this.dataPtr && Kx === this.dataBuffer || (this.dataPtr = Hx, this.dataBuffer = Kx, this.data = this.table.voxelsAt(Kx, Hx)), this.data
      }
    }

    function kH(xx, Ex) {
      const Hx = xx[Ex * jx.H];
      for (let Kx = 0; Kx < jx.H; Kx++) {
        const rx = IH(Kx, Ex, 0);
        for (let Ex = 0; Ex < jx.H; Ex++)
          if (xx[rx + Ex] !== Hx) return qH
      }
      return Hx
    }
    const MH = new Uint32Array(0);

    function JH(xx, Ex, Hx) {
      return IH(xx & XH, Ex & XH, Hx & XH)
    }
    class eH {
      constructor(xx, Ex) {
        this.memory = xx, this.apiView = Ex, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = MH, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = MH, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(xx, Ex, Hx, Kx, rx, vx) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, vx === jx.bb.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (vx !== jx.bb.Stored && vx !== jx.bb.Unloaded) throw new Zx.c(`ChunkSlot flags ${vx}`);
        const Bx = (0, wH.d)(xx, Ex, Hx);
        if (Bx < 0) return;
        if (vx === jx.bb.Unloaded) return void this.chunks.delete(Bx);
        const ox = this.chunks.get(Bx);
        (null === ox || void 0 === ox ? void 0 : ox.slot) === Kx && ox.generation === rx || this.chunks.set(Bx, new UH(this, Kx, rx, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const xx = this.apiView(),
          Ex = jx.y.chunkSlotsPtr(xx, 0),
          Hx = jx.y.chunkSlotsLen(xx, 0);
        Ex === this.slotsPtr && Hx === this.slotsLen || (this.slotsPtr = Ex, this.slotsLen = Hx, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const xx = this.apiView(),
          Ex = jx.y.walkThroughPtr(xx, 0),
          Hx = jx.y.walkThroughLen(xx, 0);
        Ex === this.walkPtr && Hx === this.walkLen || (this.walkPtr = Ex, this.walkLen = Hx, this.walkBuffer = null, this.walkWords())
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
        var Ex;
        xx !== this.slotsBuffer && (this.slotsBuffer = xx, this.slots = null !== (Ex = (0, Zx.o)(Uint32Array, xx, this.slotsPtr, this.slotsLen * gH, "the chunk directory")) && void 0 !== Ex ? Ex : MH);
        return this.slots
      }
      voxelsAt(xx, Ex) {
        try {
          var Hx;
          return null !== (Hx = (0, Zx.o)(Uint16Array, xx, Ex, DH, "a chunk's voxels")) && void 0 !== Hx ? Hx : VH
        } catch (Kx) {
          if (!(Kx instanceof Zx.c)) throw Kx;
          return this.corruption ??= Kx, VH
        }
      }
      chunk(xx, Ex, Hx) {
        var Kx;
        return null !== (Kx = this.chunks.get((0, wH.d)(xx, Ex, Hx))) && void 0 !== Kx ? Kx : null
      }
      isLoaded(xx, Ex, Hx) {
        return void 0 !== this.chunkAt(Math.floor(xx), Math.floor(Ex), Math.floor(Hx))
      }
      fT(xx, Ex, Hx) {
        var Kx;
        const rx = Math.floor(xx),
          vx = Math.floor(Ex),
          Bx = Math.floor(Hx),
          ox = this.chunkAt(rx, vx, Bx);
        if (!ox) return 0;
        const fx = JH(rx, vx, Bx);
        return null !== (Kx = ox.written(fx)) && void 0 !== Kx ? Kx : ox.voxelData()[fx]
      }
      setOverlay(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vx = this.chunkAt(xx, Ex, Hx);
        return !!vx && (vx.hasWrites() || this.written.push(vx), vx.write(JH(xx, Ex, Hx), Kx, rx), !0)
      }
      version(xx, Ex, Hx) {
        var Kx, rx;
        return null !== (Kx = null === (rx = this.chunks.get((0, wH.d)(xx, Ex, Hx))) || void 0 === rx ? void 0 : rx.wEx) && void 0 !== Kx ? Kx : null
      }
      scan(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        const fx = jx.H;
        let cx = 0;
        for (let Tx = Math.floor(Ex / fx); Tx * fx < rx; Tx++) {
          const px = Tx * fx,
            hx = Math.min(rx - px, fx);
          for (let rx = Math.floor(xx / fx); rx * fx < Kx; rx++) {
            const Px = rx * fx,
              Zx = Math.min(Kx - Px, fx);
            for (let Kx = Math.floor(Hx / fx); Kx * fx < vx; Kx++) {
              const jx = this.chunks.get((0, wH.d)(rx, Tx, Kx));
              if (!jx) continue;
              const Yx = Kx * fx,
                Sx = Math.max(Hx - Yx, 0),
                dx = Math.min(vx - Yx, fx),
                Gx = jx.Fj,
                ux = jx.gameVoxels();
              for (let Hx = Math.max(Ex - px, 0); Hx < hx; Hx++) {
                const Ex = Gx[Hx];
                if (Ex === qH || 0 !== Bx[Ex]) {
                  cx++;
                  for (let Ex = Math.max(xx - Px, 0); Ex < Zx; Ex++) {
                    const xx = IH(Ex, Hx, 0);
                    for (let Kx = Sx; Kx < dx; Kx++) {
                      const rx = ux[xx + Kx];
                      0 !== Bx[rx] && ox.push(Px + Ex, px + Hx, Yx + Kx, rx)
                    }
                  }
                }
              }
            }
          }
        }
        return cx
      }
      columnTops(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        ! function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
          const px = nH.f.lp,
            hx = rx - Hx;
          let Px = hx * (vx - Kx);
          cx.fill(0, 0, Px);
          for (let Zx = Math.floor((ox - 1) / px);
            (Zx + 1) * px > Bx; Zx--) {
            const jx = Zx * px;
            for (let Yx = Math.floor(Hx / px); Yx * px < rx; Yx++) {
              const Sx = Yx * px,
                dx = Math.max(Hx - Sx, 0),
                Gx = Math.min(rx - Sx, px);
              for (let rx = Math.floor(Kx / px); rx * px < vx; rx++) {
                const ux = xx(Yx, Zx, rx);
                if (!ux) continue;
                const ax = rx * px,
                  Rx = Math.max(Kx - ax, 0),
                  tx = Math.min(vx - ax, px),
                  Ax = ux.Fj,
                  bx = ux.Vh,
                  Qx = bx.data;
                for (let xx = Math.min(ox - 1 - jx, px - 1); xx >= Math.max(Bx - jx, 0); xx--) {
                  const rx = Ax[xx],
                    vx = rx === Ex;
                  if (vx || 0 !== fx[rx]) {
                    for (let Ex = dx; Ex < Gx; Ex++)
                      for (let Bx = Rx; Bx < tx; Bx++) {
                        const ox = (ax + Bx - Kx) * hx + Sx + Ex - Hx;
                        if (0 !== cx[ox]) continue;
                        const px = vx ? Qx[bx.index(Ex, xx, Bx)] : rx;
                        0 !== fx[px] && (cx[ox] = px, Tx[ox] = jx + xx, Px--)
                      }
                    if (0 === Px) return
                  }
                }
              }
            }
          }
        }(((xx, Ex, Hx) => {
          var Kx;
          return null !== (Kx = this.chunks.get((0, wH.d)(xx, Ex, Hx))) && void 0 !== Kx ? Kx : null
        }), qH, xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx)
      }
      dataCleared(xx, Ex, Hx) {
        var Kx;
        const rx = Math.floor(xx),
          vx = Math.floor(Ex),
          Bx = Math.floor(Hx);
        return !0 === (null === (Kx = this.chunkAt(rx, vx, Bx)) || void 0 === Kx ? void 0 : Kx.dataCleared(JH(rx, vx, Bx)))
      }
      isWalkThrough(xx) {
        if (!Number.isInteger(xx) || xx < 0 || xx > 65535) return !1;
        const Ex = this.walkWords(),
          Hx = xx >>> 5;
        return Hx < Ex.length && 1 === (Ex[Hx] >>> (31 & xx) & 1)
      }
      walkWords() {
        const xx = this.memory().buffer;
        var Ex;
        xx !== this.walkBuffer && (this.walkBuffer = xx, this.walk = null !== (Ex = (0, Zx.o)(Uint32Array, xx, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Ex ? Ex : MH);
        return this.walk
      }
      chunkAt(xx, Ex, Hx) {
        if ((0 | xx) !== xx || (0 | Ex) !== Ex || (0 | Hx) !== Hx) return;
        const Kx = (0, wH.d)(xx >> FH, Ex >> FH, Hx >> FH);
        return Kx !== this.lastKey && (this.lastKey = Kx, this.lastChunk = this.chunks.get(Kx)), this.lastChunk
      }
    }
    var mH = Hx(44388),
      LH = Hx(43160),
      OH = Hx(43297),
      WH = Hx(40357),
      iH = Hx(40732),
      zH = Hx(37408),
      NH = Hx(44395);
    const CH = {
        now: () => performance.now(),
        after: (xx, Ex) => {
          const Hx = setTimeout(Ex, xx);
          return () => {
            clearTimeout(Hx)
          }
        }
      },
      sH = NH.f / NH.k * 1e3 + 200;
    class xK {
      constructor(xx, Ex, Hx) {
        this.send = xx, this.isSuspended = Ex, this.clock = Hx, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(xx, Ex) {
        const Hx = (0, NH.l)(xx, Ex);
        null !== Hx && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(xx)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Hx,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Hx))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < NH.f || this.clock.now() - this.sentAt[0] >= sH
      }
      sendNow(xx) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > NH.f && this.sentAt.shift(), this.send(xx)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= NH.i) return;
        const xx = this.held.map((xx => {
          let {
            message: Ex
          } = xx;
          return Ex.LB
        }));
        this.held.length = 0, console.warn(`Dropping ${xx.length} game messages, the oldest held over ${NH.i} ms: ${JSON.stringify(xx)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const xx = this.isSuspended() ? 250 : this.sentAt[0] + sH - this.clock.now();
        this.cancelFlush = this.clock.after(xx, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const xx = this.held[0];
            this.held.shift(), this.sendNow(xx.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var EK = Hx(4095),
      HK = Hx.n(EK);
    const KK = [1, 1, 1];

    function rK(xx) {
      if (!xx) return [...KK];
      try {
        const [Ex, Hx, Kx] = HK()(xx).rgb().array();
        return [Ex / 255, Hx / 255, Kx / 255]
      } catch (Ex) {
        return console.warn(`Invalid groundArrowPath colour "${xx}":`, Ex), [...KK]
      }
    }
    var vK = Hx(40354);
    const BK = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      oK = [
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
      fK = oK.map((xx => {
        let [Ex] = xx;
        return Ex
      })),
      cK = Uint8Array.from(oK, (xx => {
        let [, Ex] = xx;
        return Ex
      })),
      TK = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      pK = 8,
      hK = [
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
    var PK = Hx(12026),
      ZK = Hx(40327),
      jK = Hx(2888),
      YK = Hx(40346);
    const SK = "waterEnter",
      dK = "waterDive",
      GK = "waterSwim",
      uK = "waterUnder",
      aK = "waterMove",
      RK = "waterBubble",
      tK = [uK, aK],
      AK = [SK, dK, GK, RK, ...tK];
    var bK = Hx(40318),
      QK = Hx(891);
    class nK {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QK.e;
        this.sound = xx, this.onError = Ex, this.idle = Hx, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = xx => {
          this.cancelIdle = null;
          try {
            if (xx.timeRemaining() >= 1) {
              let xx = this.queue.shift();
              for (; void 0 !== xx && !this.load(xx);) xx = this.queue.shift()
            }
          } catch (Ex) {
            this.onError(Ex)
          } finally {
            this.schedule()
          }
        }
      }
      preload(xx) {
        const Ex = [...xx].sort(((xx, Ex) => xx - Ex));
        for (const Hx of Ex) this.asked.has(Hx) || (this.asked.add(Hx), this.queue.push(Hx));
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
        const Ex = this.sound(xx, !1),
          Hx = this.sound(xx, !0),
          [Kx, rx] = "unloaded" === Ex.state() && "unloaded" !== Hx.state() ? [Hx, Ex] : [Ex, Hx],
          vx = this.gen,
          Bx = () => {
            try {
              vx === this.gen && "unloaded" === rx.state() && rx.load()
            } catch (xx) {
              this.onError(xx)
            }
          },
          ox = Kx.state();
        return "unloaded" === ox ? (Kx.once("load", Bx), Kx.load(), !0) : "unloaded" === rx.state() && ("loading" === ox ? (Kx.once("load", Bx), !1) : (rx.load(), !0))
      }
    }
    var wK = Hx(42256);

    function DK(xx) {
      var Ex;
      const Hx = function(xx) {
        let Ex = 0,
          Hx = fK.length;
        for (; Ex < Hx;) {
          const Kx = Ex + Hx >>> 1;
          fK[Kx] < xx ? Ex = Kx + 1 : Hx = Kx
        }
        return Ex
      }(xx);
      if ("" === xx || null === (Ex = fK[Hx]) || void 0 === Ex || !Ex.startsWith(xx)) return null;
      if (fK[Hx] === xx) return [Hx, 1];
      let Kx = Hx + 1;
      for (; Kx < fK.length && fK[Kx].startsWith(xx);) Kx++;
      return [Hx, Kx - Hx]
    }

    function FK(xx) {
      let [Ex, Hx] = xx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Hx ? Ex : Ex + Math.floor(Kx() * Hx)
    }

    function XK(xx) {
      for (const Ex of hK)
        if (Ex[0] <= xx && xx < Ex[0] + Ex[1]) return Ex;
      return null
    }

    function qK(xx) {
      const Ex = [];
      for (const Hx of xx) {
        const xx = DK(Hx);
        if (null !== xx)
          for (let Hx = xx[0]; Hx < xx[0] + xx[1]; Hx++) Ex.push(Hx)
      }
      return Ex
    }

    function gK(xx) {
      const Ex = [];
      for (let Hx = 0; Hx < cK.length; Hx++) cK[Hx] === xx && Ex.push(Hx);
      return Ex
    }
    const VK = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      IK = nH.f.oP * nH.f.playerEyeToHeightRatio,
      lK = [0, 0, -1, 0, 1, 0],
      yK = BK.indexOf("note");

    function UK(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }
    class kK {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.group = xx, this.loudness = Ex, this.startMs = Hx, this.howl = Kx, this.host = rx, this.id = 0, this.direct = !1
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
    class MK {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = xx, this.listener = Ex, this.now = Hx, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new bK.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: xx => this.aliveVoice(xx),
          started: xx => this.started.has(xx),
          drop: xx => {
            var Ex;
            null === (Ex = this.live.get(xx)) || void 0 === Ex || Ex.howl.stop(xx), this.forget(xx)
          }
        }, this.handlers = {
          playSound: (xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) => {
            if (Kx >= fK.length) return;
            const cx = 0 !== (rx & jx.Rd.Loop);
            (0, jK.q)("audio") && fK[Kx].startsWith("water") && (0, jK.m)("audio", `water: play ${fK[Kx]} volume ${Bx.toFixed(2)}${cx?" loop":""}${rx&jx.Rd.TwoD?"":" spatial (not the local player's)"}`), rx & jx.Rd.TwoD ? this.start(Kx, !1, Bx, vx, ox, cx, XK(Kx)) : this.startSpatial(Kx, Bx, vx, ox, cx, xx, Ex, Hx, fx, this.earDistSq(xx, Ex, Hx), XK(Kx))
          },
          soundPos: (xx, Ex, Hx, Kx) => {
            const rx = this.core.get(Kx);
            var vx;
            void 0 !== rx && (null === (vx = this.live.get(rx)) || void 0 === vx || vx.howl.pos(Hx, Ex, xx, rx))
          },
          soundSet: (xx, Ex, Hx, Kx) => {
            const rx = this.core.get(xx),
              vx = void 0 === rx ? void 0 : this.live.get(rx);
            void 0 !== rx && vx && (this.setRel(rx, Ex), vx.rate = Hx, vx.howl.rate(Hx, rx), vx.spatial && vx.howl.pannerAttr({
              refDistance: Kx
            }, rx))
          },
          soundFade: (xx, Ex, Hx, Kx) => {
            const rx = this.core.get(xx);
            void 0 !== rx && this.fade(rx, Ex, Hx, 0 !== (Kx & jx.Qd.StopAfter))
          },
          soundStop: xx => {
            const Ex = this.core.get(xx);
            var Hx;
            void 0 !== Ex && (null === (Hx = this.live.get(Ex)) || void 0 === Hx || Hx.howl.stop(Ex), this.forget(Ex))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new nK(((xx, Ex) => this.howl(xx, Ex)), (xx => {
          this.errors++, console.error("Audio preload failed", xx)
        }), Kx)
      }
      preload(xx) {
        this.loader.preload(xx)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let xx = 0; xx < fK.length; xx++) {
          if (ZK.e.has(BK[cK[xx]])) continue;
          const Ex = [];
          for (const Hx of [!1, !0]) {
            const Kx = JK(xx, Hx),
              rx = this.howls.get(Kx);
            void 0 !== rx && "loading" !== rx.state() && Ex.push({
              key: Kx,
              howl: rx
            })
          }
          if (Ex.some((xx => {
              let {
                howl: Ex
              } = xx;
              return "loaded" === Ex.state()
            })))
            for (const {
                key: xx,
                howl: Hx
              }
              of Ex) this.howls.delete(xx), "loaded" === Hx.state() ? (0, PK.e)(Hx) : Hx.unload()
        }
      }
      onAudioEvent(xx, Ex, Hx, Kx) {
        if (xx < jx.r.PlaySound || xx > jx.r.SoundReset) return !1;
        try {
          return (0, jx.Xd)(xx, Ex, Hx, Kx, this.handlers)
        } catch (rx) {
          return this.errors++, console.error("Audio event failed", rx), !0
        }
      }
      applyListener(xx) {
        const Ex = 0 !== jx.B.underwater(xx, 0);
        Ex !== this.underwater && (this.underwater = Ex, this.listener.muffle(Ex));
        const Hx = 0 !== jx.B.waterNear(xx, 0);
        if (Hx !== this.waterNear && (this.waterNear = Hx, Hx)) try {
          for (const xx of qK(tK)) {
            const Ex = this.howl(xx, !1);
            "unloaded" === Ex.state() && Ex.load()
          }
        } catch (vx) {
          this.errors++, console.error("Audio preload failed", vx)
        }
        const Kx = this.nextPose;
        for (let Bx = 0; Bx < 3; Bx++) Kx[2 - Bx] = jx.B.listener(xx, 0, Bx), Kx[5 - Bx] = jx.B.forward(xx, 0, Bx), Kx[8 - Bx] = jx.B.up(xx, 0, Bx);
        0 === Kx[3] && 0 === Kx[4] && 0 === Kx[5] && Kx.set(this.posed ? this.pose.subarray(3) : lK, 3);
        for (let Bx = 0; Bx < 9; Bx++)
          if (!Number.isFinite(Kx[Bx])) return;
        const rx = this.pose;
        if (this.posed) {
          let xx = !0;
          for (let Ex = 0; Ex < 9 && xx; Ex++) xx = Kx[Ex] === rx[Ex];
          if (xx) return
        }
        this.listener.apply(Kx) && (rx.set(Kx), this.posed = !0)
      }
      playGame(xx, Ex, Hx, Kx, rx, vx, Bx) {
        const ox = DK(xx);
        if (null === ox) return wK.e;
        const fx = FK(ox),
          cx = ox[1] > 1 ? ox : null;
        if (!Hx) {
          const {
            howl: xx,
            id: Hx
          } = this.start(fx, !1, Ex, 0, 1, Bx, cx);
          return this.gameSound(xx, Hx, !1)
        }
        const Tx = Hx[0],
          px = Hx[1] + IK,
          hx = Hx[2];
        if (!Number.isFinite(Tx) || !Number.isFinite(px) || !Number.isFinite(hx)) return wK.e;
        let Px;
        if (Kx) {
          const xx = Tx - Kx[0],
            Ex = px - Kx[1],
            Hx = hx - Kx[2];
          if (Px = xx * xx + Ex * Ex + Hx * Hx, Px > rx * rx) return wK.e
        } else Px = this.earDistSq(Tx, px, hx);
        const Zx = this.startSpatial(fx, Ex, 0, 1, Bx, Tx, px, hx, vx, Px, cx);
        return Zx ? this.gameSound(Zx.howl, Zx.id, !0) : wK.e
      }
      setMaster(xx, Ex) {
        this.level = UK(xx);
        const Hx = Ex ? this.level : 0;
        if (Hx !== this.master) {
          this.master = Hx;
          for (const [xx, Ex] of this.live) Ex.fadeMs = 0, Ex.gain = Ex.rel * this.master, Ex.howl.volume(Ex.gain, xx)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Ex of [...this.core.values()]) {
          var xx;
          null === (xx = this.live.get(Ex)) || void 0 === xx || xx.howl.stop(Ex)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [xx, Ex] of [...this.live]) Ex.howl.stop(xx), this.forget(xx);
        this.core.clear()
      }
      gameSound(xx, Ex, Hx) {
        const Kx = {
          stop: () => (this.live.has(Ex) && xx.stop(Ex), Kx),
          fade: (xx, Hx, rx) => {
            var vx, Bx;
            const ox = this.level > 0 ? Hx / this.level : Hx > 0 && null !== (vx = null === (Bx = this.live.get(Ex)) || void 0 === Bx ? void 0 : Bx.rel) && void 0 !== vx ? vx : 0;
            return this.fade(Ex, ox, rx, !1), Kx
          },
          rate: Hx => {
            const rx = this.live.get(Ex);
            return rx && (rx.rate = function(xx) {
              return xx > 0 && xx < 1 / 0 ? xx : 1
            }(Hx), xx.rate(rx.rate, Ex)), Kx
          },
          getVolume: () => {
            var xx, Hx;
            return (null !== (xx = null === (Hx = this.live.get(Ex)) || void 0 === Hx ? void 0 : Hx.rel) && void 0 !== xx ? xx : 0) * this.level
          },
          getRelativeVolume: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = this.live.get(Ex)) || void 0 === Hx ? void 0 : Hx.rel) && void 0 !== xx ? xx : 0
          },
          setRelativeVolume: xx => (this.setRel(Ex, xx), Kx),
          setPannerAttr: rx => {
            if (Hx && this.live.has(Ex)) {
              const Hx = {
                ...VK,
                refDistance: WH.d
              };
              for (const [xx, Ex] of Object.entries(rx)) "number" !== typeof Ex && "string" !== typeof Ex || (Hx[xx] = Ex);
              xx.pannerAttr({
                coneOuterAngle: Hx.coneOuterAngle
              }, Ex), xx.pannerAttr(Hx, Ex)
            }
            return Kx
          },
          setPosition: rx => (Hx && this.live.has(Ex) && Number.isFinite(rx[0] + rx[1] + rx[2]) && xx.pos(rx[2], rx[1], rx[0], Ex), Kx),
          setMuffle: Hx => (this.live.has(Ex) && this.listener.muffleSound(xx, Ex, Hx), Kx)
        };
        return Kx
      }
      startSpatial(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
        const px = this.howl(xx, !0);
        let hx = null;
        if (!rx) {
          if (this.failed.has(px)) return null;
          const Hx = cK[xx] === yK ? null : (0, bK.f)(fK[xx]),
            Kx = (0, bK.e)(UK(Ex), Math.sqrt(cx), fx);
          if (hx = new kK(Hx, Kx, this.now(), px, this.voiceHost), !this.voices.admit(hx)) return null
        }
        this.loadOnFirstPlay(px, Tx, !0);
        const Px = function(xx, Ex, Hx, Kx, rx) {
          if ("loaded" !== xx.state() || 0 !== xx._queue.length || !Number.isFinite(Ex + Hx + Kx)) return rx();
          xx._pos = [Kx, Hx, Ex];
          try {
            return rx()
          } finally {
            xx._pos = null
          }
        }(px, vx, Bx, ox, (() => this.start(xx, !0, Ex, Hx, Kx, rx, Tx)));
        return hx && (hx.id = Px.id, hx.direct = "loaded" === px.state() && !px._playLock), px.pannerAttr({
          coneOuterAngle: 360
        }, Px.id), px.pannerAttr({
          ...VK,
          refDistance: fx
        }, Px.id), px.pos(ox, Bx, vx, Px.id), !rx && this.posed && (0, YK.f)() && (0, YK.e)(BK[cK[xx]], fK[xx], vx - this.pose[2], ox - this.pose[0]), Px
      }
      aliveVoice(xx) {
        const Ex = this.live.get(xx);
        if (!Ex) return;
        const Hx = Ex.howl._soundById(xx);
        if (Hx && !Hx._ended) return Ex;
        this.forget(xx)
      }
      earDistSq(xx, Ex, Hx) {
        if (!this.posed) return 0;
        const Kx = xx - this.pose[2],
          rx = Ex - this.pose[1],
          vx = Hx - this.pose[0];
        return Kx * Kx + rx * rx + vx * vx
      }
      start(xx, Ex, Hx, Kx, rx, vx, Bx) {
        const ox = UK(Hx),
          fx = this.howl(xx, Ex);
        this.loadOnFirstPlay(fx, Bx, Ex);
        const cx = fx.play(PK.d),
          Tx = ox * this.master;
        return fx.volume(Tx, cx), this.live.set(cx, {
          howl: fx,
          rel: ox,
          gain: Tx,
          fadeFrom: Tx,
          fadeAt: 0,
          fadeMs: 0,
          rate: rx,
          handle: Kx,
          spatial: Ex,
          stopTimer: void 0
        }), 0 !== Kx && this.core.set(Kx, cx), 1 !== rx && fx.rate(rx, cx), vx && fx.loop(!0, cx), {
          howl: fx,
          id: cx
        }
      }
      loadOnFirstPlay(xx, Ex, Hx) {
        "unloaded" === xx.state() && (xx.load(), null !== Ex && this.loadPick(Ex, Hx))
      }
      loadPick(xx, Ex) {
        let [Hx, Kx] = xx;
        for (let vx = Hx; vx < Hx + Kx; vx++) {
          var rx;
          const xx = this.howl(vx, Ex);
          "unloaded" === xx.state() && "loading" !== (null === (rx = this.howls.get(JK(vx, !Ex))) || void 0 === rx ? void 0 : rx.state()) && xx.load()
        }
      }
      howl(xx, Ex) {
        const Hx = JK(xx, Ex);
        let Kx = this.howls.get(Hx);
        if (!Kx) {
          const rx = this.createHowl(fK[xx], Ex);
          rx.on("end", (xx => {
            rx.loop(xx) || this.forget(xx)
          })), rx.on("stop", (xx => {
            this.forget(xx)
          })), rx.on("play", (xx => {
            this.live.has(xx) && this.started.add(xx)
          })), rx.on("loaderror", (xx => {
            if ("loaded" !== rx.state()) {
              this.failed.add(rx);
              for (const [xx, Ex] of this.live) Ex.howl === rx && this.forget(xx)
            } else "number" === typeof xx && this.forget(xx)
          })), this.howls.set(Hx, rx), Kx = rx
        }
        return Kx
      }
      setRel(xx, Ex) {
        const Hx = this.live.get(xx);
        Hx && (eK(Hx), Hx.fadeMs = 0, Hx.rel = UK(Ex), Hx.gain = Hx.rel * this.master, Hx.howl.volume(Hx.gain, xx))
      }
      fade(xx, Ex, Hx, Kx) {
        const rx = this.live.get(xx);
        if (!rx) return;
        eK(rx);
        const {
          howl: vx
        } = rx, Bx = this.gainNow(rx);
        rx.rel = UK(Ex), rx.gain = rx.rel * this.master;
        const ox = Hx > 0 ? Math.min(Hx, 65535) : 0,
          fx = "loaded" !== vx.state() || vx._playLock,
          cx = 0 === ox || Bx === rx.gain || fx && vx._queue.some((xx => "fade" === xx.event));
        rx.fadeMs = cx ? 0 : ox, cx ? vx.volume(rx.gain, xx) : (rx.fadeFrom = Bx, rx.fadeAt = this.now(), vx.fade(Bx, rx.gain, ox, xx)), Kx && (cx ? vx.stop(xx) : rx.stopTimer = setTimeout((() => {
          rx.stopTimer = void 0, vx.stop(xx)
        }), ox))
      }
      gainNow(xx) {
        if (xx.fadeMs > 0) {
          const Ex = (this.now() - xx.fadeAt) / xx.fadeMs;
          if (Ex < 1) return xx.fadeFrom + (xx.gain - xx.fadeFrom) * Math.max(0, Ex);
          xx.fadeMs = 0
        }
        return xx.gain
      }
      forget(xx) {
        this.started.delete(xx);
        const Ex = this.live.get(xx);
        Ex && (eK(Ex), this.live.delete(xx), 0 !== Ex.handle && this.core.get(Ex.handle) === xx && this.core.delete(Ex.handle))
      }
    }

    function JK(xx, Ex) {
      return 2 * xx + (Ex ? 1 : 0)
    }

    function eK(xx) {
      void 0 !== xx.stopTimer && (clearTimeout(xx.stopTimer), xx.stopTimer = void 0)
    }
    var mK = Hx(42092);

    function LK(xx, Ex) {
      return Ex.set(xx), Ex
    }
    class OK {
      constructor(xx, Ex, Hx, Kx) {
        this.key = xx, this.model = Ex, this.host = Kx, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Lk = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.hP = !1, this.capacity = Math.max(1, Math.ceil(Hx)), this.records = new Float32Array(this.capacity * mH.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * jx.oc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Kx.cmd())
      }
      setOrigin(xx, Ex, Hx) {
        this.origin[0] = xx, this.origin[1] = Ex, this.origin[2] = Hx
      }
      markDirty(xx) {
        !this.hP && xx >= 0 && xx < this.capacity && xx < jx.oc.Max && this.QV(xx, xx + 1)
      }
      commit(xx) {
        if (this.hP) return;
        (xx = Math.min(Math.max(Math.floor(xx), 0), this.capacity, jx.oc.Max)) > this.count && this.QV(this.count, xx), this.count = xx;
        const {
          origin: Ex,
          sentOrigin: Hx,
          dirtyList: Kx
        } = this, rx = this.Lk !== xx, vx = Hx[0] !== Ex[0] || Hx[1] !== Ex[1] || Hx[2] !== Ex[2];
        if (0 === Kx.length && !rx && !vx) return;
        const Bx = this.host.cmd();
        if (!Bx || !this.make(Bx)) return;
        const ox = Kx.length,
          {
            records: fx,
            tailView: cx
          } = this;
        for (let Tx = 0; Tx < ox; Tx++) {
          const xx = Kx[Tx],
            Ex = xx * mH.d,
            Hx = Tx * jx.oc.Bytes,
            rx = 0 !== fx[Ex + mH.e] ? jx.oc.Hidden : 0;
          cx.setUint32(Hx, (xx | rx) >>> 0, !0), cx.setFloat32(Hx + 4, fx[Ex], !0), cx.setFloat32(Hx + 8, fx[Ex + 1], !0), cx.setFloat32(Hx + 12, fx[Ex + 2], !0)
        }
        if ((0, jx.Ce)(Bx, 0, this.key, xx, Ex, ox, this.tailOf(ox))) {
          for (let xx = 0; xx < ox; xx++) this.isDirty[Kx[xx]] = 0;
          Kx.length = 0, this.Lk = xx, Hx[0] = Ex[0], Hx[1] = Ex[1], Hx[2] = Ex[2]
        }
      }
      grow(xx) {
        (xx = Math.ceil(xx)) <= this.capacity || this.hP || (this.records = LK(this.records, new Float32Array(xx * mH.d)), this.isDirty = LK(this.isDirty, new Uint8Array(xx)), this.tail = new Uint8Array(xx * jx.oc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = xx)
      }
      dispose() {
        this.hP || (this.hP = !0, this.host.hP(this, this.made ? this.key : null))
      }
      make(xx) {
        if (!this.made && xx) {
          const {
            item: Ex,
            scale: Hx,
            yaw: Kx
          } = this.model;
          this.made = (0, jx.Je)(xx, 0, this.key, Ex, Hx, Kx)
        }
        return this.made
      }
      tailOf(xx) {
        const Ex = xx * jx.oc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Ex || (this.tailCut = this.tail.subarray(0, Ex)), this.tailCut
      }
      QV(xx, Ex) {
        const {
          dirtyList: Hx,
          isDirty: Kx
        } = this;
        for (let rx = xx; rx < Ex; rx++) 0 === Kx[rx] && (Kx[rx] = 1, Hx.push(rx))
      }
    }
    var WK = Hx(732),
      iK = Hx(44400);
    const zK = new TextEncoder,
      NK = new Uint8Array(0),
      CK = [0, 0, 0];
    class sK {
      constructor(xx, Ex) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: xx,
          serverId: Ex,
          owes: xx => {
            this.owing.add(xx)
          },
          settled: (xx, Ex) => {
            this.owing.delete(xx), Ex && this.live.delete(xx)
          }
        }
      }
      create(xx, Ex) {
        return Hx = xx, WK.n.includes(Hx) ? this.add({
          lifeform: px.h.indexOf(xx)
        }, Ex) : null;
        var Hx
      }
      createCosmetic(xx, Ex) {
        const Hx = iK.COSMETIC_MODEL_KEYS.get(xx);
        return void 0 === Hx ? null : this.add({
          attachment: Hx
        }, Ex)
      }
      add(xx, Ex) {
        const Hx = new xr(++this.keys, xx, Ex, this.host);
        return this.live.add(Hx), Hx
      }
      disposeAll() {
        for (const xx of [...this.live]) xx.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const xx = this.host.cmd();
        for (const Ex of this.owing)
          if (!Ex.sync(xx)) return
      }
    }
    class xr {
      constructor(xx, Ex, Hx, Kx) {
        this.key = xx, this.source = Ex, this.scale = Hx, this.host = Kx, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = NK, this.perch = null, this.owed = 1, this.hP = !1, this.sync()
      }
      setPose(xx, Ex) {
        this.hP || (this.feet[0] = xx[0], this.feet[1] = xx[1], this.feet[2] = xx[2], this.yaw = Ex, this.owed |= 2, this.sync())
      }
      setVisible(xx) {
        this.hP || xx === this.visible || (this.visible = xx, this.owed |= 4, this.sync())
      }
      setClip(xx) {
        this.hP || xx === this.clip || (this.clip = xx, this.clipBytes = null === xx ? NK : zK.encode(xx), this.owed |= 16, this.sync())
      }
      setPerch(xx) {
        this.hP || (this.perch = xx, this.owed |= 32, this.sync())
      }
      dispose() {
        this.hP || (this.hP = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(xx) ? (this.host.settled(this, this.hP), !0) : (this.host.owes(this), !1)
      }
      write(xx) {
        if (!xx) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, jx.Re)(xx, 0, this.key, this.source.lifeform, this.scale) : (0, jx.ke)(xx, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Ex,
          perch: Hx
        } = this, Kx = (2 & Ex ? jx.Nc.Pose : 0) | (4 & Ex ? jx.Nc.Visible : 0) | (16 & Ex ? jx.Nc.Clip : 0) | (32 & Ex ? jx.Nc.Perch : 0);
        if (0 !== Kx) {
          var rx, vx;
          if (!(0, jx.Pe)(xx, 0, this.key, Kx, this.visible ? 1 : 0, Hx ? 1 : 0, this.feet, this.yaw, Hx ? this.host.serverId(Hx.nr) : 0, null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.offset) && void 0 !== rx ? rx : CK, null !== (vx = null === Hx || void 0 === Hx ? void 0 : Hx.yaw) && void 0 !== vx ? vx : 0, 16 & Ex ? this.clipBytes : NK)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, jx.Ne)(xx, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Er = Hx(42386);

    function Hr(xx, Ex, Hx, Kx) {
      return (0, Er.c)(), (0, jx.Bf)(xx, Ex, Hx, Kx)
    }
    var Kr = Hx(42079),
      rr = Hx(42407);
    const vr = [0, 0, 0],
      Br = [0, 0, 0],
      or = [0, 0, 0],
      fr = [0, 0, 0],
      cr = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Tr = [0, 0, 0],
      pr = [0, 0],
      hr = [1, 1, 1],
      Pr = 1 / 3;
    const Zr = LH.h;

    function jr(xx) {
      const Ex = LH.e[xx],
        Hx = Ex && LH.h[Ex.mainMultiblock];
      return Hx && {
        main: Hx,
        x: Ex.compX,
        y: Ex.compY,
        z: Ex.compZ
      }
    }

    function Yr(xx) {
      if (null === xx || void 0 === xx) return jx.Vc;
      const Ex = +xx;
      return Number.isInteger(Ex) && Ex >= -2147483648 && Ex <= 2147483647 && String(Ex) === String(xx) ? Ex : jx.Vc
    }

    function Sr(xx, Ex, Hx) {
      return (0, jx.Hf)(xx, 0, Ex, null !== Hx && void 0 !== Hx ? Hx : Number.NaN)
    }
    class dr {
      constructor(xx) {
        this.deps = xx, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new sK((() => this.deps.cmd()), Yr), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new xK((xx => {
          const Ex = this.deps.sendCmd();
          null !== Ex && Hr(Ex, 0, Kr.d.GameCodeMessage, (0, GH.f)((0, Kr.B)(xx)))
        }), (() => this.deps.connectionSuspended()), CH), this.poolHost = {
          cmd: () => this.deps.cmd(),
          hP: (xx, Ex) => {
            this.livePools.delete(xx), null !== Ex && (this.owedFrees.push(Ex), this.flushOwed())
          }
        }, this.api = xx.api, this.live = xx.live, this.chunks = xx.chunks, this.items = xx.items, this.tables = xx.tables
      }
      isLocal(xx) {
        return null !== xx && void 0 !== xx && +xx === this.api.localId
      }
      assertLocal(xx, Ex) {
        if (!this.isLocal(xx)) throw new Error(`Attempted to ${Ex} for a player that is not the local player`)
      }
      kG(xx) {
        const Ex = this.api.kG(xx);
        if (!Ex) throw new Error(`Entity ${xx} has no replicated position`);
        return Ex
      }
      checkValid(xx) {
        return !!this.deps.isSessionLive() && (null === xx || void 0 === xx || this.api.checkValid(xx))
      }
      isAlive(xx) {
        return !1 !== this.api.isAlive(xx)
      }
      getItemStat(xx, Ex, Hx) {
        return this.isLocal(xx) || null !== xx && "Player" === this.api.getEntityType(xx) ? this.tables.getItemStat(Ex, Hx) : this.tables.getDefaultItemStat(Ex, Hx)
      }
      getClientOption(xx, Ex) {
        return this.assertLocal(xx, "get a client option"), this.tables.getClientOption(Ex)
      }
      openShop(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(xx, "open shop"), ox.l.ap("showShopFromServer", {
          toggle: Ex,
          Ix: Hx
        }, !0)
      }
      sendMessage(xx, Ex, Hx) {
        this.assertLocal(xx, "send a message");
        const Kx = "string" === typeof Ex ? [{
          str: Ex,
          style: Hx
        }] : Ex;
        ox.l.ap("chat", {
          content: Kx
        }, !0)
      }
      getEntityType(xx) {
        return this.api.getEntityType(xx)
      }
      getEntityName(xx) {
        const Ex = Yr(xx);
        return Ex === jx.Vc ? void 0 : (0, mK.k)(this.api, Ex)
      }
      hasEffect(xx, Ex) {
        const Hx = Yr(xx);
        return Hx !== jx.Vc && (0, mK.g)(this.api, Hx, Ex)
      }
      getMetaInfo(xx) {
        return this.tables.getMetaInfo(xx)
      }
      getPlayerDbId(xx) {
        return this.assertLocal(xx, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(xx, Ex, Hx) {
        if (!this.chunks.dataCleared(xx, Ex, Hx)) return (0, mK.d)(this.api, xx, Ex, Hx)
      }
      Sh(xx, Ex, Hx, Kx) {
        this.setBlockId(xx, Ex, Hx, this.tables.getItemId(Kx))
      }
      setOtherEntitySetting(xx, Ex, Hx, Kx) {
        if (!this.isLocal(xx)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(jx.ed, Hx)) throw new Error(`Unknown other-entity setting ${Hx}`);
        const rx = jx.ed[Hx],
          vx = Yr(Ex);
        if (vx === jx.Vc || !this.deps.beforeWrite()) return;
        const Bx = (0, GH.f)(Kx);
        if (Bx.length > 16384) throw new Error(`The other-entity setting ${Hx}'s value is over 16384 bytes`);
        const ox = this.api.memoryView(Uint8Array, this.api.scratch(), Bx.length, "set_other_entity_setting's value");
        ox && (ox.set(Bx), this.api.queries.setOtherEntitySetting(vx, rx, Bx.length))
      }
      getPositionView(xx) {
        return this.live.position(+xx)
      }
      readDrawnPosition(xx, Ex) {
        return this.api.readDrawnPosition(Yr(xx), Ex)
      }
      getDrawnHeading(xx) {
        const Ex = this.drawnEntity(xx);
        if (!Ex) return null;
        if (1 === jx.tb.headingIsDrawn(Ex, 0)) return jx.tb.heading(Ex, 0);
        const Hx = this.api.apiView;
        return this.isLocal(xx) && 0 === (jx.y.playerFlags(Hx, 0) & jx.xd.FreeCam) ? jx.y.heading(Hx, 0) : null
      }
      getDrawnEyeHeight(xx) {
        const Ex = this.drawnEntity(xx),
          Hx = Ex ? jx.tb.eyeHeight(Ex, 0) : 0;
        return Hx > 0 ? Hx : null
      }
      isArmourPartWorn(xx, Ex) {
        const Hx = this.drawnEntity(xx);
        return null !== Hx && 0 !== (jx.tb.armourWorn(Hx, 0) & 1 << px.b.indexOf(Ex))
      }
      drawnEntity(xx) {
        const Ex = Yr(xx);
        return Ex === jx.Vc || this.api.queries.directorEntity(Ex) < jx.tb.BYTES ? null : this.api.scratchData(jx.tb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(xx) {
        const Ex = Yr(xx);
        return Ex !== jx.Vc && 1 === this.api.queries.entityDrawn(Ex)
      }
      getPlayerIds() {
        return rr.f.ids()
      }
      getPlayerCosmetics(xx) {
        var Ex;
        return null !== (Ex = (0, rr.g)(xx)) && void 0 !== Ex ? Ex : null
      }
      getLocalPlayerMovement() {
        const xx = jx.y.playerFlags(this.api.apiView, 0);
        return 0 === (xx & jx.xd.Replay) && this.api.readDrawnPosition(this.api.localId, or) ? {
          onGround: 0 !== (xx & jx.xd.OnGround),
          jumpHeld: 0 !== (xx & jx.xd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, OH.k)(this.deps.localPhysicsType())
      }
      Tm(xx) {
        return this.isLocal(xx) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var xx, Ex;
        return "Gun" === (null === (xx = this.aliveHeld()) || void 0 === xx || null === (Ex = xx.typeObj) || void 0 === Ex ? void 0 : Ex.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var xx, Ex;
        const Hx = (0, iH.b)(Kx.d.get("crosshairGameView"), Kx.d.get("crosshairShownOverride"));
        if (null !== Hx) return Hx;
        const rx = null === (xx = this.aliveHeld()) || void 0 === xx ? void 0 : xx.typeObj,
          vx = "Gun" === (null === rx || void 0 === rx ? void 0 : rx.type),
          Bx = vx || !0 === (null === rx || void 0 === rx ? void 0 : rx.showsAimingUi),
          ox = 0 === (jx.y.playerFlags(this.api.apiView, 0) & jx.xd.ZoomFirstPerson),
          fx = null !== (Ex = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Ex ? Ex : null;
        return (0, iH.g)({
          gun: vx,
          aimable: Bx
        }, ox, (0, zH.b)(), fx)
      }
      setCrosshairShown(xx) {
        Kx.d.set({
          crosshairShownOverride: xx
        })
      }
      getInventoryFreeSlotCount(xx) {
        return this.isLocal(xx) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(xx) {
        return this.isLocal(xx) ? this.items.selectedSlot : null
      }
      getItemSlot(xx, Ex) {
        return this.isLocal(xx) ? this.items.slot(Ex) : null
      }
      swapInventorySlots(xx, Ex) {
        return this.items.swap(xx, Ex)
      }
      isPlayerCrouching(xx) {
        if (this.isLocal(xx)) return 0 !== (jx.y.playerFlags(this.api.apiView, 0) & jx.xd.Crouching);
        const Ex = Yr(xx);
        return Ex !== jx.Vc && 1 === this.api.queries.entityCrouching(Ex)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (jx.y.playerFlags(this.api.apiView, 0) & jx.xd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Um()
      }
      getActionRay() {
        const xx = this.api.apiView;
        for (let Ex = 0; Ex < 3; Ex++) cr.origin[Ex] = jx.y.FEx(xx, 0, Ex), cr.direction[Ex] = jx.y.actionDir(xx, 0, Ex);
        return cr
      }
      canModifyBlockAt(xx, Ex, Hx) {
        return 1 === this.api.queries.canModify(xx, Ex, Hx)
      }
      isSolidToPlayerBlockId(xx) {
        return this.tables.isSolidBlockId(xx) && !this.chunks.isWalkThrough(xx)
      }
      blockNameToBlockId(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(xx, Ex)
      }
      blockIdToBlockName(xx) {
        return this.tables.nameOfId(xx)
      }
      XEx(xx, Ex, Hx, Kx, rx) {
        return 1 === this.api.queries.terrainBlocked(Kx, xx, Ex, Hx, Yr(null !== rx && void 0 !== rx ? rx : null))
      }
      getChunkVersion(xx, Ex, Hx) {
        return this.chunks.version(xx, Ex, Hx)
      }
      scanBlocks(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        return this.chunks.scan(xx, Ex, Hx, Kx, rx, vx, Bx, ox)
      }
      readColumnTops(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        this.chunks.columnTops(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(xx, Ex, Hx) {
        return this.chunks.isLoaded(xx, Ex, Hx)
      }
      getBlockId(xx, Ex, Hx) {
        return this.chunks.fT(xx, Ex, Hx)
      }
      playSound(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(xx)) return null;
        const Bx = this.playSoundFrom(Ex, Hx, rx, vx);
        return 1 === Kx ? Bx : Bx.rate(Kx)
      }
      preloadSounds(xx) {
        var Ex, Hx;
        null === (Ex = (Hx = this.deps).preloadSounds) || void 0 === Ex || Ex.call(Hx, xx)
      }
      prepareSoundMuffle(xx) {
        (0, vK.f)(xx)
      }
      playSoundFrom(xx, Ex, Hx, Kx) {
        var rx, vx;
        const Bx = this.deps.playSound;
        if (!Bx) return wK.e;
        const ox = null === Hx || void 0 === Hx ? void 0 : Hx.Cx,
          fx = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.maxHearDist) && void 0 !== rx ? rx : WH.b,
          cx = null !== (vx = null === Hx || void 0 === Hx ? void 0 : Hx.refDistance) && void 0 !== vx ? vx : WH.d;
        let Tx = null;
        if (Array.isArray(ox)) vr[0] = ox[0], vr[1] = ox[1], vr[2] = ox[2], Tx = vr;
        else if (void 0 !== ox && null !== ox) {
          const xx = Yr(ox);
          if (!this.api.isLocal(xx)) {
            if (!this.api.readPosition(xx, vr)) return wK.e;
            Tx = vr
          }
        }
        return Bx(xx, Ex, Tx, Tx && this.ear(), fx, cx, Kx)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Br)) Br[1] += IK;
        else {
          const xx = this.api.apiView;
          if (0 === jx.y.viewProj(xx, 0, 3) && 0 === jx.y.viewProj(xx, 0, 7) && 0 === jx.y.viewProj(xx, 0, 11)) return null;
          for (let Ex = 0; Ex < 3; Ex++) Br[Ex] = jx.y.eye(xx, 0, Ex)
        }
        return Number.isFinite(Br[0] + Br[1] + Br[2]) ? Br : null
      }
      setBlockId(xx, Ex, Hx, Kx) {
        if (!Number.isInteger(Kx) || Kx < 0 || Kx > 65535) throw new Error(`Invalid block id ${Kx}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(xx, Ex, Hx)) return;
        const rx = Math.floor(xx),
          vx = Math.floor(Ex),
          Bx = Math.floor(Hx),
          ox = this.predictedCells(rx, vx, Bx, Kx);
        if (1 === this.api.queries.Sh(rx, vx, Bx, Kx)) {
          for (let xx = 0; xx < ox.length; xx += 5) this.chunks.setOverlay(ox[xx], ox[xx + 1], ox[xx + 2], ox[xx + 3], 1 === ox[xx + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(xx, Ex) {
        return this.deps.particles.create(xx, Ex)
      }
      playParticleEffect(xx) {
        this.deps.particles.playEffect(xx)
      }
      burstParticlePreset(xx, Ex, Hx) {
        this.deps.particles.burstPreset(xx, Ex, Hx)
      }
      createGameMesh(xx, Ex, Hx) {
        const Kx = ++this.meshKeys,
          rx = this.deps.cmd();
        if (!rx) return Kx;
        const {
          look: vx,
          colour: Bx
        } = function(xx) {
          switch (xx.kind) {
            case void 0:
            case "flatEmissive":
              return xx.onTop ? {
                look: jx.Xb.FlatOnTop,
                colour: [...xx.rgb, xx.alpha]
              } : xx.opaque ? {
                look: jx.Xb.FlatOpaque,
                colour: [...xx.rgb, 1]
              } : {
                look: jx.Xb.Flat,
                colour: [...xx.rgb, xx.alpha]
              };
            case "chevronPath":
              return {
                look: jx.Xb.Chevrons, colour: [...rK(xx.colour), xx.alpha]
              };
            case "furnaceFire":
              return {
                look: jx.Xb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Ex), ox = Math.floor(xx.positions.length / 3), fx = function(xx, Ex) {
          const Hx = Math.floor(xx.positions.length / 3),
            Kx = xx.indices.length,
            rx = Hx * (Ex ? 5 : 3),
            vx = new Uint8Array(4 * (rx + Kx)),
            Bx = new DataView(vx.buffer);
          for (let cx = 0; cx < 3 * Hx; cx++) Bx.setFloat32(4 * cx, xx.positions[cx], !0);
          if (Ex) {
            var ox;
            const Ex = null !== (ox = xx.uvs) && void 0 !== ox ? ox : [];
            for (let xx = 0; xx < 2 * Hx; xx++) {
              var fx;
              Bx.setFloat32(4 * (3 * Hx + xx), null !== (fx = Ex[xx]) && void 0 !== fx ? fx : 0, !0)
            }
          }
          for (let cx = 0; cx < Kx; cx++) Bx.setUint32(4 * (rx + cx), xx.indices[cx], !0);
          return vx
        }(xx, (0, mH.f)(Ex));
        return (0, jx.ue)(rx, 0, Kx, vx, Bx, Hx, ox, xx.indices.length, fx) && this.liveMeshes.add(Kx), Kx
      }
      setGameMesh(xx, Ex) {
        var Hx;
        const Kx = this.deps.cmd();
        if (!Kx) return;
        let rx = 0;
        Ex.anchor && (rx |= jx.Zb.Anchor, Tr[0] = Ex.anchor[0], Tr[1] = Ex.anchor[1], Tr[2] = Ex.anchor[2]), void 0 !== Ex.visible && (rx |= jx.Zb.Visible), Ex.uvOffset && (rx |= jx.Zb.UvOffset, pr[0] = Ex.uvOffset[0], pr[1] = Ex.uvOffset[1]);
        const vx = null !== (Hx = Ex.visibility) && void 0 !== Hx ? Hx : 1;
        void 0 !== Ex.visibility && (rx |= jx.Zb.Visibility), Ex.scale && (rx |= jx.Zb.Scale, hr[0] = Ex.scale[0], hr[1] = Ex.scale[1], hr[2] = Ex.scale[2]), 0 !== rx && (0, jx.Ae)(Kx, 0, xx, rx, Ex.visible ? 1 : 0, Tr, pr, vx, hr)
      }
      disposeGameMesh(xx) {
        const Ex = this.deps.cmd();
        Ex && !(0, jx.xe)(Ex, 0, xx) || this.liveMeshes.delete(xx)
      }
      hasPackModel(xx) {
        var Ex, Hx, Kx;
        return null !== (Ex = null === (Hx = (Kx = this.deps).hasPackModel) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex && Ex
      }
      disposeGameOutput() {
        const xx = xx => {
          try {
            xx()
          } catch (Ex) {
            console.error("Error freeing client game output", Ex)
          }
        };
        for (const Ex of [...this.liveMeshes]) xx((() => {
          this.disposeGameMesh(Ex)
        }));
        for (const Ex of [...this.livePools]) xx((() => {
          Ex.dispose()
        }));
        xx((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), xx((() => {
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
      createInstancePool(xx, Ex) {
        const Hx = this.tables.idOf(xx.item);
        if (void 0 === Hx) return null;
        const Kx = new OK(++this.poolKeys, {
          item: Hx,
          scale: xx.scale,
          yaw: xx.yaw
        }, Ex, this.poolHost);
        return this.livePools.add(Kx), Kx
      }
      createMobModel(xx, Ex) {
        return this.mobModels.create(xx, Ex)
      }
      createCosmeticModel(xx, Ex) {
        return this.mobModels.createCosmetic(xx, Ex)
      }
      setRouteChevrons(xx) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !xx || 0 === xx.cells.length) return;
        const Ex = `${xx.colour} ${xx.alpha}`;
        Ex !== this.routeLook && (this.routeLook = Ex, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(xx) {
          const [Ex, Hx, Kx] = xx[0].pos, rx = [], vx = [], Bx = [];
          return xx.forEach(((xx, ox) => {
            let {
              pos: fx,
              way: [cx, Tx]
            } = xx;
            const px = fx[0] - Ex + .5,
              hx = fx[1] - Hx + .04,
              Px = fx[2] - Kx + .5,
              [Zx, jx] = [.35 * -Tx, .35 * cx],
              [Yx, Sx] = [ox * Pr, (ox + 1) * Pr],
              dx = rx.length / 3;
            rx.push(px - .5 * cx + Zx, hx, Px - .5 * Tx + jx), rx.push(px - .5 * cx - Zx, hx, Px - .5 * Tx - jx), rx.push(px + .5 * cx + Zx, hx, Px + .5 * Tx + jx), rx.push(px + .5 * cx - Zx, hx, Px + .5 * Tx - jx), vx.push(0, Yx, 1, Yx, 0, Sx, 1, Sx), Bx.push(dx, dx + 1, dx + 2, dx + 1, dx + 3, dx + 2)
          })), {
            positions: rx,
            uvs: vx,
            indices: Bx
          }
        }(xx.cells), {
          kind: "chevronPath",
          colour: xx.colour,
          alpha: xx.alpha
        }, xx.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(xx) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(xx, 250) / 1e3 * 1.2 * Pr) % 1, this.setRouteSlide())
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
        const Ex = this.deps.cmd();
        if (!Ex) return xx.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let Hx = 0;
        for (; Hx < xx.length && (0, jx.Ge)(Ex, 0, xx[Hx]);) Hx++;
        xx.splice(0, Hx);
        const Kx = this.pendingStyle;
        if (void 0 !== Kx) {
          (Kx ? (0, jx.If)(Ex, 0, Kx.width, Kx.alpha, 1, Kx.endAtSolidFace ? 1 : 0) : (0, jx.If)(Ex, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const rx = this.pendingFar;
        void 0 !== rx && (0, jx.Ef)(Ex, 0, null !== rx && void 0 !== rx ? rx : 0, null === rx ? 1 : 0) && (this.pendingFar = void 0);
        const vx = this.pendingTurn;
        void 0 !== vx && (0, jx.be)(Ex, 0, vx.direction, vx.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(xx, Ex) {
        const Hx = this.deps.cmd(),
          Kx = Yr(xx);
        Hx && Kx !== jx.Vc && (0, jx.Tf)(Hx, 0, Kx, Ex)
      }
      setFacingTolerance(xx, Ex) {
        const Hx = this.deps.cmd(),
          Kx = Yr(xx);
        Hx && Kx !== jx.Vc && Sr(Hx, Kx, Ex)
      }
      forEachEntity(xx) {
        const {
          api: Ex
        } = this;
        for (let Hx = 0; Hx < Ex.idStr.length; Hx++) {
          const Kx = Ex.idStr[Hx];
          null === Kx || Rx(Ex.kinds[Hx]) || xx(Kx)
        }
      }
      getEntityInfo(xx) {
        return this.deps.entityInfo.get(xx)
      }
      isEntityInteractable(xx) {
        const Ex = Yr(xx);
        return Ex !== jx.Vc && 1 === this.api.queries.entityInteractable(Ex)
      }
      isLocalPlayer(xx) {
        return this.isLocal(xx)
      }
      getLineOwner(xx) {
        var Ex;
        const Hx = null === (Ex = this.deps.entityInfo.get(xx)) || void 0 === Ex ? void 0 : Ex.meshOpts;
        if (!Hx) return null;
        try {
          const {
            lineToEId: xx
          } = JSON.parse(Hx);
          return null !== xx && void 0 !== xx ? xx : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const xx = this.api.apiView;
        return fr[0] = jx.y.eye(xx, 0, 0), fr[1] = jx.y.eye(xx, 0, 1), fr[2] = jx.y.eye(xx, 0, 2), fr
      }
      getCameraFar() {
        return jx.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(xx) {
        null !== xx && (this.farSet = !0), this.pendingFar = xx, this.flushOwed()
      }
      turnCamera(xx, Ex) {
        this.writeTurn({
          direction: [xx[0], xx[1], xx[2]],
          ms: Ex
        })
      }
      writeTurn(xx) {
        const Ex = this.deps.cmd();
        this.pendingTurn = Ex && !(0, jx.be)(Ex, 0, xx.direction, xx.ms) ? xx : void 0
      }
      clearPickupDelay(xx) {
        const Ex = this.deps.cmd(),
          Hx = Yr(xx);
        Ex && Hx !== jx.Vc && (0, jx.fe)(Ex, 0, Hx)
      }
      sendChat(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = this.deps.sendCmd();
        return null !== Hx && Hr(Hx, 0, Kr.d.Chat, (0, GH.f)((0, Kr.o)({
          TT: xx,
          pT: Ex
        })))
      }
      sendMessageToServer(xx, Ex) {
        this.gameMessages.push(xx, Ex)
      }
      predictedCells(xx, Ex, Hx, Kx) {
        const rx = this.chunks,
          vx = [],
          Bx = (xx, Ex, Hx, Kx, rx) => {
            vx.push(xx, Ex, Hx, Kx, this.tables.blockRootId(rx) === this.tables.blockRootId(Kx) ? 0 : 1)
          },
          ox = rx.fT(xx, Ex, Hx),
          fx = jr(ox);
        if (fx) {
          const [Kx, vx, cx] = [xx - fx.x, Ex - fx.y, Hx - fx.z], Tx = Zr[rx.fT(Kx, vx, cx)], px = null === Tx || void 0 === Tx ? void 0 : Tx.positions.some((xx => xx.id === ox && xx.x === fx.x && xx.y === fx.y && xx.z === fx.z));
          for (const xx of (px && Tx ? Tx : fx.main).positions) rx.fT(Kx + xx.x, vx + xx.y, cx + xx.z) === xx.id && Bx(Kx + xx.x, vx + xx.y, cx + xx.z, 0, xx.id)
        }
        const cx = jr(Kx);
        if (cx)
          for (const px of cx.main.positions) {
            const [Kx, vx, ox] = [xx + px.x - cx.x, Ex + px.y - cx.y, Hx + px.z - cx.z];
            Bx(Kx, vx, ox, px.id, rx.fT(Kx, vx, ox))
          } else Bx(xx, Ex, Hx, Kx, ox);
        const Tx = this.tables;
        if ((0 !== Tx.attachedTopOf(ox) || 0 !== Tx.attachedTopOf(Kx)) && rx.isLoaded(xx, Ex + 1, Hx)) {
          let fx = rx.fT(xx, Ex + 1, Hx);
          for (let Kx = 0; Kx < vx.length; Kx += 5) vx[Kx] === xx && vx[Kx + 1] === Ex + 1 && vx[Kx + 2] === Hx && (fx = vx[Kx + 3]);
          const cx = this.attachedTopWrite(ox, Kx, fx);
          void 0 !== cx && Bx(xx, Ex + 1, Hx, cx, fx)
        }
        return vx
      }
      attachedTopWrite(xx, Ex, Hx) {
        const Kx = this.tables,
          rx = Kx.attachedTopOf(xx),
          vx = Kx.attachedTopOf(Ex),
          Bx = 0 !== rx && 0 !== Hx && Kx.blockRootId(Hx) === Kx.blockRootId(rx);
        return 0 !== rx && 0 !== vx && Kx.blockRootId(xx) === Kx.blockRootId(Ex) ? Bx && Hx !== vx ? vx : void 0 : 0 === vx || !Bx && 0 !== Hx ? Bx ? 0 : void 0 : vx
      }
    }
    const Gr = jx.ic + jx.lc * jx.tc.BYTES,
      ur = 2147483647,
      ar = new TextDecoder,
      Rr = new TextEncoder,
      tr = Object.freeze({
        rf: 0,
        uT: null,
        amountAddedToSlot: 0
      }),
      Ar = new Proxy({}, {
        get: () => () => jx.dd
      });

    function br(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 65535
    }

    function Qr(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }
    class nr {
      constructor(xx) {
        this.deps = xx, this.pH = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(jx.lc), this.ids = new Uint16Array(jx.lc), this.amounts = new Uint16Array(jx.lc), this.attrRead = new Float64Array(jx.lc).fill(-1), this.stale = new Uint16Array(jx.lc), this.staleVersion = new Uint32Array(jx.lc), this.instances = new Uint32Array(jx.lc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var Ex;
        return Number.isInteger(xx) && xx >= 0 && xx < this.len && 0 !== this.ids[xx] && null !== (Ex = this.facades[xx]) && void 0 !== Ex ? Ex : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const xx = [];
        for (let Ex = 0; Ex < Math.min(jx.id, this.len); Ex++) xx.push(this.slot(Ex));
        return xx
      }
      freeSlots() {
        let xx = 0;
        for (let Ex = 0; Ex < Math.min(jx.id - jx.i, this.len); Ex++) 0 === this.ids[Ex] && xx++;
        return xx
      }
      amountOf(xx) {
        let Ex = 0;
        for (let Kx = 0; Kx < Math.min(jx.id, this.len); Kx++) {
          const rx = this.slot(Kx);
          var Hx;
          if ((null === rx || void 0 === rx ? void 0 : rx.name) === xx) Ex += null !== (Hx = rx.amount) && void 0 !== Hx ? Hx : 1
        }
        return Ex
      }
      instance(xx) {
        var Ex;
        return null !== (Ex = this.instances[xx]) && void 0 !== Ex ? Ex : 0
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
          for (const Hx of [...this.listeners]) try {
            Hx()
          } catch (Ex) {
            xx(Ex)
          }
        }
      }
      chestOpened(xx, Ex, Hx) {
        this.pH[0] = xx, this.pH[1] = Ex, this.pH[2] = Hx, this.version++
      }
      refresh() {
        const xx = this.deps.api.apiView,
          Ex = jx.y.inventoryViewPtr(xx, 0),
          Hx = jx.y.inventoryVersion(xx, 0),
          Kx = jx.y.selectedSlot(xx, 0);
        Kx !== this.selected && (this.selected = Kx, this.version++);
        const rx = jx.y.slotIcon(xx, 0);
        if (rx !== this.slotIconId && (this.slotIconId = rx, this.iconChanged = !0), Ex === this.viewPtr && Hx === this.viewVersion) return;
        this.viewPtr = Ex, this.viewVersion = Hx;
        const vx = this.deps.api.memoryData(Ex, Gr, 4, "the inventory view"),
          Bx = vx ? Math.min(vx.getUint32(0, !0), jx.lc) : 0;
        Bx !== this.len && (this.len = Bx, this.version++);
        let ox = 0;
        for (let fx = 0; fx < jx.lc; fx++) {
          const xx = jx.ic + fx * jx.tc.BYTES,
            Ex = null !== vx && fx < Bx ? jx.tc.item(vx, xx) : 0;
          if (0 === Ex || null === vx) {
            0 !== this.ids[fx] && (this.ids[fx] = 0, this.attrRead[fx] = -1, this.instances[fx]++, this.version++);
            continue
          }
          const Hx = jx.tc.amount(vx, xx),
            Kx = jx.tc.attrVersion(vx, xx);
          Ex === this.ids[fx] && Hx === this.amounts[fx] || this.fill(fx, Ex, Hx), Kx !== this.attrRead[fx] && (this.stale[ox] = fx, this.staleVersion[ox] = Kx, ox++)
        }
        ox > 0 && this.fetchAttributes(ox)
      }
      fill(xx, Ex, Hx) {
        const {
          tables: Kx
        } = this.deps, rx = Ex !== this.ids[xx];
        let vx = this.facades[xx];
        vx || (vx = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[xx] = vx), rx && (vx.name = Kx.nameOfId(Ex), vx.typeObj = Kx.itemType(Ex), vx.attributes = {
          customAttributes: {}
        }, this.attrRead[xx] = -1, this.instances[xx]++), vx.amount = 0 === Hx ? null : Hx, this.ids[xx] = Ex, this.amounts[xx] = Hx, this.version++
      }
      fetchAttributes(xx) {
        const {
          api: Ex,
          onError: Hx
        } = this.deps, Kx = Ex.memoryView(Uint16Array, Ex.scratch(), xx, "item_attributes_batch's slots");
        if (!Kx) return void this.markRead(xx);
        Kx.set(this.stale.subarray(0, xx));
        const rx = Ex.queries.itemAttributesBatch(xx),
          vx = 4294967295 === rx ? null : Ex.memoryData(Ex.scratch(), rx, 4, "item_attributes_batch's answer");
        if (!vx) return void this.markRead(xx);
        const Bx = new Uint8Array(vx.buffer, vx.byteOffset, rx);
        for (let fx = 0; fx + 8 <= rx;) {
          const xx = vx.getUint16(fx, !0),
            Ex = vx.getUint32(fx + 4, !0),
            Kx = Bx.subarray(fx + 8, fx + 8 + Ex);
          fx += 8 + (0, Px.Ie)(Ex);
          const rx = this.facades[xx];
          if (rx && 0 !== this.ids[xx] && 0 !== Ex) {
            try {
              rx.attributes = JSON.parse(ar.decode(Kx))
            } catch (ox) {
              Hx(ox)
            }
            this.version++
          }
        }
        this.markRead(xx)
      }
      markRead(xx) {
        for (let Ex = 0; Ex < xx; Ex++) this.attrRead[this.stale[Ex]] = this.staleVersion[Ex]
      }
      swap(xx, Ex) {
        return br(xx) && br(Ex) && this.settle(this.queries().invSwap(xx, Ex))
      }
      move(xx, Ex, Hx) {
        return br(xx) && br(Ex) && Qr(Hx) && this.settle(this.queries().invMove(xx, Ex, Hx))
      }
      quickMove(xx, Ex, Hx, Kx) {
        var rx, vx;
        if (!br(xx) || !br(Ex) || !br(Hx) || null !== Kx && !Qr(Kx)) return null;
        const Bx = this.queries().invQuickMove(xx, Ex, Hx, null === Kx ? -1 : Math.min(Kx, ur)),
          ox = Bx === jx.dd ? jx.Jb : null !== (rx = null === (vx = this.extras()) || void 0 === vx ? void 0 : vx[1]) && void 0 !== rx ? rx : jx.Jb;
        return this.settle(Bx), ox === jx.Jb ? null : ox
      }
      remove(xx, Ex, Hx) {
        return br(xx) && Qr(Ex) && this.settle(this.queries().invRemove(xx, Ex, Hx ? 1 : 0))
      }
      selectSlot(xx) {
        return br(xx) && this.settle(this.queries().selectSlot(xx))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(xx, Ex, Hx) {
        if (!br(xx) || !Number.isInteger(Ex)) return !1;
        const [Kx, rx, vx] = Hx;
        return this.settle(this.queries().invEnchant(xx, Ex, Math.floor(Kx), Math.floor(rx), Math.floor(vx)))
      }
      craft(xx, Ex, Hx) {
        let Kx;
        try {
          Kx = this.deps.tables.getItemId(xx)
        } catch {
          return tr
        }
        if (!br(Ex) || null !== Hx && (Number.isNaN(Hx) || Hx < 0)) return tr;
        const rx = null === Hx || Hx > ur ? -1 : Math.floor(Hx),
          vx = this.queries().craft(Kx, Ex, rx);
        let Bx = tr;
        const ox = vx === jx.dd ? null : this.extras();
        if (ox) {
          const [xx, Ex, Hx] = ox;
          Bx = {
            rf: xx,
            uT: Ex === jx.Jb ? null : Ex,
            amountAddedToSlot: Hx
          }
        }
        return this.settle(vx), Bx
      }
      salvage(xx, Ex, Hx) {
        let Kx;
        try {
          Kx = this.deps.tables.getItemId(Ex)
        } catch {
          return !1
        }
        return br(xx) && Number.isInteger(Hx) && this.settle(this.queries().salvage(xx, Kx, Math.max(Math.min(Hx, ur), -ur)))
      }
      craftingView(xx, Ex, Hx) {
        var Kx;
        if (this.stopped) return null;
        const {
          api: rx,
          onError: vx
        } = this.deps, Bx = xx ? Rr.encode(xx) : null;
        if (null !== Bx) {
          if (Bx.length > 1024) return vx(new Error(`The crafting station ${xx}'s name is over 1024 bytes`)), null;
          const Ex = rx.memoryView(Uint8Array, rx.scratch(), Bx.length, "crafting_view's station");
          if (!Ex) return null;
          Ex.set(Bx)
        }
        const ox = br(Ex) && br(Hx),
          fx = rx.queries.craftingView(null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.length) && void 0 !== Kx ? Kx : 0, ox ? Ex : 0, ox ? Hx : 0);
        return fx < jx.ob.BYTES ? (rx.reportCorruption(`crafting_view's answer of ${fx} bytes`), null) : rx.memoryData(rx.scratch(), fx, 1, "crafting_view's answer")
      }
      queries() {
        var xx, Ex;
        return !1 === (null === (xx = (Ex = this.deps).beforeOp) || void 0 === xx ? void 0 : xx.call(Ex)) ? (this.stopped = !0, Ar) : this.deps.api.queries
      }
      extras() {
        const {
          api: xx
        } = this.deps;
        return xx.memoryView(Uint32Array, xx.scratch(), 3, "a sync query's extra words")
      }
      settle(xx) {
        if (xx === jx.bd)(0, Er.c)();
        else if (xx !== jx.dd) {
          const Ex = this.deps.cmd();
          Ex && function(xx, Ex, Hx) {
            return (0, Er.c)(), (0, jx.$f)(xx, Ex, Hx)
          }(Ex, 0, xx) || this.deps.onError(new Error(`Sync op ${xx}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), xx !== jx.dd
      }
    }
    const wr = 1 / .6,
      Dr = [0, 1, 0],
      Fr = [0, 0, 0],
      Xr = new Uint8Array(0),
      qr = 1.2 * nH.f.BP,
      gr = new TextEncoder,
      Vr = [0, 0, 0],
      Ir = [0, 0, 0],
      lr = new Map;

    function yr(xx) {
      let Ex = lr.get(xx);
      return Ex || (lr.size >= 64 && lr.clear(), Ex = gr.encode(`{"emitRate":${xx}}`), lr.set(xx, Ex)), Ex
    }

    function Ur(xx) {
      return Number.isFinite(xx) && xx > 0 ? xx : 0
    }

    function kr(xx, Ex) {
      for (let Hx = 0; Hx < 3; Hx++) {
        const Kx = Math.abs(Ex[Hx]);
        Vr[Hx] = xx[Hx] - Kx, Ir[Hx] = 2 * Kx
      }
      return Number.isFinite(Vr[0] + Vr[1] + Vr[2] + Ir[0] + Ir[1] + Ir[2])
    }

    function Mr(xx, Ex) {
      return "pos1" === xx || "pos2" === xx ? void 0 : Ex
    }

    function Jr(xx, Ex, Hx) {
      return xx.length > jx.vd.MaxOpts ? (Hx(new Error(`${Ex}'s particle opts are over ${jx.vd.MaxOpts} bytes of JSON`)), null) : xx
    }
    const er = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class mr {
      constructor(xx) {
        this.deps = xx, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(xx, Ex) {
        var Hx;
        const Kx = this.sink(),
          rx = null !== (Hx = Ex.half) && void 0 !== Hx ? Hx : Fr;
        if (!Kx || this.live >= jx.vd.MaxLiveKeys || this.nextKey > jx.vd.MaxKey || !kr(Ex.pos, rx)) return er;
        const vx = this.nextKey,
          Bx = Jr(function(xx) {
            var Ex, Hx, Kx;
            const rx = JSON.stringify({
              texture: "string" === typeof xx.texture ? xx.texture : "smokePuff",
              capacity: xx.capacity,
              minLifeTime: xx.minLifeTime,
              maxLifeTime: xx.maxLifeTime,
              minSize: xx.minSize,
              maxSize: xx.maxSize,
              minEmitPower: xx.minEmitPower,
              maxEmitPower: xx.maxEmitPower,
              emitRate: Ur(xx.emitRate),
              gravity: null !== (Ex = xx.gravity) && void 0 !== Ex ? Ex : Fr,
              dir1: null !== (Hx = xx.dir1) && void 0 !== Hx ? Hx : Dr,
              dir2: null !== (Kx = xx.dir2) && void 0 !== Kx ? Kx : Dr,
              colorGradients: xx.colorGradients,
              blendMode: xx.blendMode
            });
            return gr.encode(rx)
          }(xx), "createParticles", this.deps.onError),
          ox = xx.isLocal ? jx.vd.Local : 0;
        return Bx && (0, jx.cf)(Kx, 0, vx, 0, jx.vd.PresetNone, ox, Vr, Ir, Bx) ? (this.nextKey++, this.live++, this.started = !0, new Lr(this, this.session, vx, xx, rx)) : er
      }
      playEffect(xx) {
        const Ex = this.sink(),
          {
            pos1: Hx,
            pos2: Kx
          } = xx;
        if (!Ex || !Hx || !Kx) return;
        for (let vx = 0; vx < 3; vx++) Vr[vx] = Math.min(Hx[vx], Kx[vx]), Ir[vx] = Math.abs(Kx[vx] - Hx[vx]);
        if (!Number.isFinite(Vr[0] + Vr[1] + Vr[2] + Ir[0] + Ir[1] + Ir[2])) return;
        const rx = Jr(gr.encode(JSON.stringify(xx, Mr)), "playParticleEffect", this.deps.onError);
        rx && (0, jx.Ze)(Ex, 0, 0, jx.vd.PresetNone, jx.vd.HasBox, 0, Vr, Ir, rx)
      }
      burstPreset(xx, Ex, Hx) {
        const Kx = this.sink(),
          rx = Math.min(Math.floor(Hx), jx.vd.MaxBurst);
        if (!Kx || !Object.hasOwn(jx.$b, xx) || !(rx > 0)) return;
        const vx = qr;
        for (let Bx = 0; Bx < 3; Bx++) Vr[Bx] = Ex[Bx] - vx / 2, Ir[Bx] = vx;
        Number.isFinite(Vr[0] + Vr[1] + Vr[2]) && (0, jx.Ze)(Kx, 0, 0, jx.$b[xx], jx.vd.HasBox, rx, Vr, Ir, Xr)
      }
      sessionEnded() {
        this.session++;
        const xx = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !xx || (0, jx.ff)(xx, 0)
      }
      isSession(xx) {
        return xx === this.session
      }
      sinkFor(xx) {
        return this.isSession(xx) ? this.deps.cmd() : null
      }
      stop(xx, Ex) {
        const Hx = this.sinkFor(xx);
        Hx && (0, jx.if)(Hx, 0, Ex) && this.live--
      }
    }
    class Lr {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.owner = xx, this.session = Ex, this.key = Hx, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(rx[0]), Math.abs(rx[1]), Math.abs(rx[2])], this.rate = Ur(Kx.emitRate), this.emitted = this.rate > 0;
        const vx = Kx.maxLifeTime * wr * 1e3 + 250;
        this.stopDelayMs = vx >= 0 ? Math.min(vx, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(xx, Ex) {
        const Hx = this.sink();
        if (Hx) {
          if (Ex)
            for (let xx = 0; xx < 3; xx++) this.half[xx] = Math.abs(Ex[xx]);
          kr(xx, this.half) && (0, jx.jf)(Hx, 0, this.key, jx.vd.HasBox, Vr, Ir, Xr)
        }
      }
      setEmitRate(xx) {
        const Ex = this.sink(),
          Hx = Ur(xx);
        Ex && Hx !== this.rate && (0, jx.jf)(Ex, 0, this.key, 0, Fr, Fr, yr(Hx)) && (this.rate = Hx, this.emitted ||= Hx > 0)
      }
      emit(xx) {
        const Ex = this.sink(),
          Hx = Math.min(Math.floor(xx), jx.vd.MaxBurst);
        Ex && Hx > 0 && (0, jx.Ze)(Ex, 0, this.key, jx.vd.PresetNone, 0, Hx, Fr, Fr, Xr) && (this.emitted = !0)
      }
      emitPoints(xx, Ex, Hx) {
        const Kx = this.sink(),
          rx = Math.min(Math.floor(Hx), jx.vd.MaxPoints, Math.floor(Ex.length / 4));
        if (!Kx || !(rx > 0) || !Number.isFinite(xx[0] + xx[1] + xx[2])) return;
        const vx = new Uint8Array(Ex.buffer, Ex.byteOffset, rx * jx.vd.PointBytes);
        (0, jx.bf)(Kx, 0, this.key, rx, xx, vx) && (this.emitted = !0)
      }
      setDirections(xx, Ex) {
        const Hx = this.sink();
        if (!Hx || !Number.isFinite(xx[0] + xx[1] + xx[2] + Ex[0] + Ex[1] + Ex[2])) return;
        const Kx = gr.encode(JSON.stringify({
          dir1: [xx[0], xx[1], xx[2]],
          dir2: [Ex[0], Ex[1], Ex[2]]
        }));
        (0, jx.jf)(Hx, 0, this.key, 0, Fr, Fr, Kx)
      }
      stop() {
        const xx = this.sink();
        this.stopped = !0, xx && (this.emitted ? (this.rate > 0 && (0, jx.jf)(xx, 0, this.key, 0, Fr, Fr, yr(0)), setTimeout((() => {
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
    const Or = WK.p,
      Wr = new TextDecoder;

    function ir(xx, Ex) {
      const {
        serverIds: Hx,
        kinds: Kx
      } = xx;
      let rx = 0;
      for (let vx = 0; vx < Hx.length; vx++) {
        const xx = Hx[vx];
        if (xx !== jx.Vc && !Rx(Kx[vx])) {
          if (rx === Ex.length) {
            const xx = new Int32Array(Math.max(64, 2 * rx));
            xx.set(Ex), Ex = xx
          }
          Ex[rx++] = xx
        }
      }
      return {
        ids: Ex,
        count: rx
      }
    }

    function zr(xx, Ex) {
      return xx.length >= Ex ? xx : new Int32Array(Math.max(Ex, 2 * xx.length))
    }

    function Nr(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < Hx; rx += 4096) {
        const vx = Math.min(4096, Hx - rx),
          Bx = xx.memoryView(Int32Array, xx.scratch(), vx, "entity_info_batch's ids");
        if (!Bx) return !1;
        Bx.set(Ex.subarray(rx, rx + vx));
        const ox = xx.queries.entityInfoBatch(vx),
          fx = 4294967295 === ox ? null : xx.memoryData(xx.scratch(), ox, 4, "entity_info_batch's records");
        if (!fx) return !1;
        for (let xx = 0; xx + jx.Pb.BYTES <= ox;) {
          const Ex = jx.Pb.len(fx, xx);
          Kx(jx.Pb.serverId(fx, xx), Cr(fx, xx, Ex)), xx += jx.Pb.BYTES + (0, Px.Ie)(Ex)
        }
      }
      return !0
    }

    function Cr(xx, Ex, Hx) {
      var Kx, rx, vx;
      const Bx = jx.Pb.kind(xx, Ex),
        ox = 0 === Bx ? null : tx(Bx);
      if (null === ox) return null;
      const fx = jx.Pb.variation(xx, Ex),
        cx = jx.Pb.pose(xx, Ex),
        Tx = jx.Pb.meta(xx, Ex),
        px = jx.Pb.mesh(xx, Ex),
        hx = 0 !== (jx.Pb.flags(xx, Ex) & jx.Nb.HasOpts),
        Px = Or[ox];
      return Object.freeze({
        type: ox,
        variation: fx === jx.$c ? void 0 : null !== (Kx = null !== (rx = null === Px || void 0 === Px ? void 0 : Px[fx]) && void 0 !== rx ? rx : null === Px || void 0 === Px ? void 0 : Px[0]) && void 0 !== Kx ? Kx : "default",
        pose: cx === jx.gc ? void 0 : null !== (vx = jx.Db[cx]) && void 0 !== vx ? vx : jx.Db[0],
        metaInfo: Tx === jx.gc ? void 0 : jx.Jc[Tx],
        meshKind: px === jx.gc ? void 0 : jx.Ic[px],
        meshOpts: hx ? Wr.decode(new Uint8Array(xx.buffer, xx.byteOffset + Ex + jx.Pb.BYTES, Hx)) : void 0
      })
    }
    const sr = 1,
      xv = 2;
    class Ev {
      constructor(xx) {
        this.deps = xx, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(xx, Ex) {
        this.wanted = Ex ? this.wanted | xx : this.wanted & ~xx;
        const Hx = 0 !== this.wanted;
        if (Hx === this.held) return;
        const Kx = this.deps.cmd();
        null !== Kx ? (0, jx.hg)(Kx, 0, Hx ? 1 : 0) ? (this.held = Hx, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Hv {
      constructor(xx) {
        this.deps = xx, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(xx) {
        var Ex;
        return this.complete || this.fill(), null !== (Ex = this.entries.get("string" === typeof xx ? xx : String(xx))) && void 0 !== Ex ? Ex : null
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
            api: Ex
          } = this.deps;
          let Hx = 0;
          const Kx = this.ids = zr(this.ids, xx);
          for (let rx = 0; rx < xx; rx++) {
            const xx = this.pending[rx],
              vx = Ex.indexById.get(xx);
            void 0 === vx || Rx(Ex.kinds[vx]) ? this.entries.delete(String(xx)) : Kx[Hx++] = xx
          }
          Hx > 0 && !this.batch(Kx, Hx) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(sr, !1)
      }
      fill() {
        const {
          api: xx
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: xx
          } = this.deps, Ex = xx.on;
          xx.want(sr, !0), !Ex && xx.on && (this.refill = this.midFrame)
        }
        const {
          ids: Ex,
          count: Hx
        } = ir(xx, this.ids);
        this.ids = Ex, Hx > 0 && !this.batch(Ex, Hx) && (this.refill = !0)
      }
      batch(xx, Ex) {
        return Nr(this.deps.api, xx, Ex, ((xx, Ex) => {
          null === Ex ? this.entries.delete(String(xx)) : this.entries.set(String(xx), Ex)
        }))
      }
    }
    var Kv = Hx(7158);

    function rv(xx) {
      if ("message" !== xx.type || xx.TT !== Kv.ic.NewClientOptions || xx.payloadKind !== Px.tc.Msgpack) return null;
      const Ex = (0, GH.b)(xx.payload);
      if (null === Ex || "object" !== typeof Ex || Array.isArray(Ex)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Ex
    }
    var vv = Hx(759),
      Bv = Hx(40739);

    function ov(xx, Ex, Hx, Kx, rx, vx, Bx) {
      var fx, cx, Tx;
      switch (xx) {
        case jx.Sd.ToggleMenu: {
          const xx = jx.N[Ex];
          ox.l.ap("toggleMenu", void 0 === xx ? "inventory" : `inventory|${xx}`);
          break
        }
        case jx.Sd.EditBoard:
          ox.l.ap("EditBoard", {
            pos: 0 === Ex ? null : Hx
          });
          break;
        case jx.Sd.EditCodeBlock:
        case jx.Sd.ViewCodeBlock:
          ox.l.ap("EditCodeBlock", {
            pos: Hx,
            canChangePos: xx === jx.Sd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case jx.Sd.EditCustomLobbyBlock:
          ox.l.ap("EditCustomLobbyBlock", {
            pos: Hx
          });
          break;
        case jx.Sd.OpenIronChest:
          ox.l.ap("OpenIronChest", {
            pos: Hx
          });
          break;
        case jx.Sd.EditNameTag:
          ox.l.ap("EditNameTag", null !== (fx = null === (cx = rx.held()) || void 0 === cx || null === (Tx = cx.attributes.customAttributes) || void 0 === Tx ? void 0 : Tx.text) && void 0 !== fx ? fx : "");
          break;
        case jx.Sd.EditBook: {
          var px, hx, Px;
          const xx = null === (px = rx.held()) || void 0 === px ? void 0 : px.attributes;
          ox.l.ap("EditBook", {
            pages: (0, vv.P)(null === xx || void 0 === xx || null === (hx = xx.customAttributes) || void 0 === hx ? void 0 : hx.pages),
            title: null !== (Px = null === xx || void 0 === xx ? void 0 : xx.customDisplayName) && void 0 !== Px ? Px : "Title",
            isPublished: !(null === xx || void 0 === xx || !xx.customDescription)
          });
          break
        }
        case jx.Sd.CantChangeBlock:
          ! function(xx, Ex) {
            const Hx = Ex.getClientOption("cantChangeError"),
              Kx = Ex.getClientOption(xx ? "cantBuildError" : "cantBreakError"),
              rx = xx ? Hx : Kx;
            (Ex.getClientOption("canChange") || rx || "You cannot modify this block" !== Hx) && ox.l.ap("showBottomMessage", {
              message: Kx || Hx,
              type: "Error"
            })
          }(1 === Ex, vx);
          break;
        case jx.Sd.MiddleBarStart:
          ox.l.ap("middleScreenBarInitiate", {
            duration: Kx,
            IH: 1 === Hx[0],
            horizBarRemOffset: Ex
          });
          break;
        case jx.Sd.MiddleBarStop:
          ox.l.ap("middleScreenBarRemove");
          break;
        case jx.Sd.Hitmarker:
          ox.l.ap("localGunHitmarker", {
            kx: 1 === Ex
          });
          break;
        case jx.Sd.ShotsLeft:
          ox.l.ap("localPlayerNewShotsLeft", Kx);
          break;
        case jx.Sd.AimingOverlay:
          ox.l.ap("aimingOverlay", 3 === (3 & Ex) ? "sniper" : "none");
          break;
        case jx.Sd.BottomMessage:
          ox.l.ap("showBottomMessage", JSON.parse(Bx()));
          break;
        case jx.Sd.Crosshair:
          rx.inaccuracy = (0, uH.d)(Kx), (0, Bv.e)().crosshairAccuracy(rx.inaccuracy);
          break;
        case jx.Sd.ChargeStage:
          break;
        case jx.Sd.EmoteWheelClose:
          ox.l.ap("requestEmoteWheelClose");
          break;
        case jx.Sd.BlockMined:
          ox.l.ap("localBlockMined");
          break;
        default:
          throw new Zx.c(`UiEvent of no kind: what ${xx}`)
      }
    }
    var fv = Hx(43284),
      cv = Hx(37483),
      Tv = Hx(2472),
      pv = Hx(40803),
      hv = Hx(37493),
      Pv = Hx(7143);
    const Zv = 10,
      jv = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Yv = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Sv = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function dv(xx, Ex) {
      let Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vx = () => (Hx = (0, Tv.n)(Hx, Ex()), Hx);
      return {
        current: vx,
        watch(Ex) {
          const Hx = () => {
              Ex(vx())
            },
            Bx = [xx.watch(Hx)];
          return null !== Kx && Bx.push((0, Tv.r)((xx => {
            xx.some(Kx) && Hx()
          }))), null !== rx && Bx.push(rx(Hx)), () => {
            for (const xx of Bx) xx()
          }
        }
      }
    }

    function Gv(xx) {
      return xx && {
        name: xx.name,
        amount: xx.amount,
        attributes: xx.attributes
      }
    }
    const uv = new WeakMap;

    function av(xx) {
      let Ex = uv.get(xx);
      return void 0 === Ex && (Ex = (0, hv.creativeItemIds)().map((Ex => ({
        name: xx.nameOfId(Ex),
        amount: xx.isStackableId(Ex) ? 1 : null,
        attributes: (0, fv.c)("Gun" === (0, hv.itemTypeOf)(Ex) ? {
          type: "Gun",
          clipSize: (0, hv.clipSizeOf)(Ex)
        } : void 0)
      }))), uv.set(xx, Ex)), Ex
    }

    function Rv(xx, Ex, Hx, Kx) {
      const rx = Ex => (xx.flush(Kx), Ex),
        vx = Hx => {
          var Kx, rx, vx, Bx, ox, fx, cx;
          const Tx = xx.slot(Hx);
          if (!Tx) return null;
          const {
            rootName: px,
            metaStr: hx
          } = Ex.getMetaInfo(Tx.name);
          return {
            name: Tx.name,
            amount: Tx.amount,
            attributes: Tx.attributes,
            instance: xx.instance(Hx),
            displayName: null !== (Kx = Tx.attributes.customDisplayName) && void 0 !== Kx ? Kx : Ex.getDisplayName(px),
            requiresAmmo: "RequiresAmmo" === hx,
            clipSize: null !== (rx = null !== (vx = null === (Bx = Tx.attributes.customAttributes) || void 0 === Bx || null === (ox = Bx.gunStats) || void 0 === ox ? void 0 : ox.clipSize) && void 0 !== vx ? vx : null === (fx = Ex.getGunStats(px)) || void 0 === fx ? void 0 : fx.clipSize) && void 0 !== rx ? rx : null === (cx = Tx.typeObj) || void 0 === cx ? void 0 : cx.clipSize
          }
        },
        Bx = function(xx, Ex) {
          let Hx = null,
            Kx = {
              focus: null,
              recipes: [],
              detail: null
            },
            rx = -1;
          const vx = new Set;
          return {
            read() {
              var vx, Bx;
              if (null === Hx) return null !== Kx.focus && (Kx = {
                ...Kx,
                focus: null
              }), Kx;
              if (Kx.focus === Hx && rx === xx.changes) return Kx;
              if (rx = xx.changes, 0 === xx.length) return Kx = {
                focus: Hx,
                recipes: [],
                detail: null
              }, Kx;
              let ox = 0;
              if (null !== Hx.recipe) try {
                ox = Ex.getItemId(Hx.recipe.name)
              } catch {}
              const fx = xx.craftingView(Hx.station, ox, null !== (vx = null === (Bx = Hx.recipe) || void 0 === Bx ? void 0 : Bx.Kf) && void 0 !== vx ? vx : 0);
              return Kx = null === fx ? {
                focus: Hx,
                recipes: [],
                detail: null
              } : function(xx, Ex, Hx) {
                let Kx = jx.ob.BYTES;
                const rx = [];
                for (let Tx = jx.ob.recipes(xx, 0); Tx > 0; Tx--) {
                  const Hx = jx.ib.flags(xx, Kx),
                    vx = {
                      name: Ex.nameOfId(jx.ib.item(xx, Kx)),
                      Kf: jx.ib.recipe(xx, Kx),
                      requires: [],
                      produces: jx.ib.produces(xx, Kx),
                      haveIngredients: 0 !== (Hx & jx.hb.HaveIngredients),
                      listed: 0 !== (Hx & jx.hb.Listed)
                    };
                  let Bx = jx.ib.requires(xx, Kx);
                  for (Kx += jx.ib.BYTES; Bx > 0; Bx--) {
                    const Hx = jx.kb.items(xx, Kx);
                    vx.requires.push({
                      items: bv(xx, Kx + jx.kb.BYTES, Hx, Ex),
                      amt: jx.kb.amount(xx, Kx)
                    }), Kx += jx.kb.BYTES + 2 * Hx
                  }
                  rx.push(vx)
                }
                const vx = jx.ob.flags(xx, 0);
                if (null === Hx.recipe || 0 === (vx & jx.lb.Detail)) return {
                  focus: Hx,
                  recipes: rx,
                  detail: null
                };
                const Bx = {},
                  ox = {};
                for (let Tx = jx.ob.ingredients(xx, 0); Tx > 0; Tx--) {
                  const Hx = jx.eb.item(xx, Kx),
                    rx = jx.eb.from(xx, Kx),
                    vx = jx.eb.amount(xx, Kx);
                  Kx += jx.eb.BYTES;
                  const fx = rx === jx.L ? null : bv(xx, Kx, rx, Ex);
                  if (null !== fx && (Kx += 2 * rx), 0 === Hx) continue;
                  const cx = Ex.nameOfId(Hx);
                  Bx[cx] = vx, null !== fx && (ox[cx] = fx)
                }
                const {
                  name: fx,
                  Kf: cx
                } = Hx.recipe;
                return {
                  focus: Hx,
                  recipes: rx,
                  detail: {
                    name: fx,
                    Kf: cx,
                    craftAllTimes: jx.ob.craftAllTimes(xx, 0),
                    roomForOne: 0 !== (vx & jx.lb.RoomForOne),
                    resultStackable: Boolean(Ex.getItemStat(fx, "stackable")),
                    amounts: Bx,
                    ingredientsCraftedFrom: ox
                  }
                }
              }(fx, Ex, Hx), Kx
            },
            setFocus(xx) {
              Hx = xx;
              for (const Ex of [...vx]) Ex()
            },
            watchFocus: xx => (vx.add(xx), () => {
              vx.delete(xx)
            })
          }
        }(xx, Ex);
      return {
        states: {
          inventory: dv(xx, (() => {
            const Hx = xx.length;
            if (0 === Hx) return jv;
            const Kx = [];
            for (let Ex = 0; Ex < jx.id; Ex++) Kx.push(Gv(xx.slot(Ex)));
            const rx = xx.slotIcon,
              vx = Kx[xx.selectedSlot];
            0 !== rx && vx && (Kx[xx.selectedSlot] = {
              ...vx,
              icon: Ex.nameOfId(rx)
            });
            const Bx = !0 === Ex.getClientOption("creative");
            let ox = [],
              fx = null;
            if (Hx > jx.id) {
              for (let Ex = jx.id; Ex < Hx; Ex++) ox.push(Gv(xx.slot(Ex)));
              fx = {
                type: null,
                pos: [...xx.pH],
                numSlots: Hx - jx.id,
                ironChest: null
              }
            } else Bx && (ox = av(Ex));
            return {
              player: Kx,
              chestOrCreative: ox,
              chest: fx,
              creative: Bx,
              selectedSlot: xx.selectedSlot,
              freeSlots: xx.freeSlots()
            }
          }), (0, Tv.i)("creative")),
          hotbar: dv(xx, (() => {
            if (0 === xx.length) return Yv;
            const Ex = [];
            for (let xx = 0; xx < Zv; xx++) Ex.push(vx(xx));
            return {
              items: Ex,
              ammo: xx.amountOf("Ammo"),
              selectedSlot: xx.selectedSlot
            }
          }), (0, Tv.g)("DisplayName", "GunStats")),
          crafting: dv(xx, Bx.read, null, Bx.watchFocus),
          heldItemAim: dv(xx, (() => {
            var Ex;
            if (!Hx()) return Sv;
            const Kx = null === (Ex = xx.held()) || void 0 === Ex ? void 0 : Ex.typeObj,
              rx = "Gun" === (null === Kx || void 0 === Kx ? void 0 : Kx.type);
            return {
              gun: rx,
              aimable: rx || !0 === (null === Kx || void 0 === Kx ? void 0 : Kx.showsAimingUi),
              chargeName: "Chargeable" === (null === Kx || void 0 === Kx ? void 0 : Kx.type) ? Kx.name : null
            }
          }), null, (xx => function(xx, Ex) {
            let Hx = xx();
            return (0, Pv.z)((() => {
              const Kx = xx();
              Kx !== Hx && (Hx = Kx, Ex(Kx))
            }))
          }(Hx, xx)))
        },
        events: {
          hotbarSlotRequested: (0, Tv.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Tv.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, Tv.c)("numkeyPressed"),
          inventoryDropRequested: (0, Tv.c)("DropInvenItem"),
          chestToggled: (0, Tv.c)("chestToggleFromServer"),
          chestRefreshed: (0, Tv.c)("chestRefreshedFromServer", Av),
          inventorySynced: (0, Tv.c)("syncedInvenFromServer", Av),
          enchantingTableOpened: (0, Tv.c)("enchantingTable", (xx => {
            let {
              position: Hx,
              fT: Kx
            } = xx;
            return {
              position: [...Hx],
              blockName: Ex.getMetaInfo(Kx).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Ex) {
            xx.selectSlot(Ex), xx.flush(Kx)
          },
          removeInventoryItem(Ex) {
            let {
              slot: Hx,
              amount: Kx,
              drop: vx
            } = Ex;
            return rx(xx.remove(Hx, Kx, vx))
          },
          swapInventorySlots(Ex) {
            let {
              a: Hx,
              b: Kx
            } = Ex;
            return rx(xx.swap(Hx, Kx))
          },
          moveInventoryItem(Ex) {
            let {
              from: Hx,
              to: Kx,
              amount: vx
            } = Ex;
            return rx(xx.move(Hx, Kx, vx))
          },
          quickMoveInventoryItem(Ex) {
            let {
              slot: Hx,
              start: Kx,
              end: vx,
              amount: Bx
            } = Ex;
            return rx(xx.quickMove(Hx, Kx, vx, Bx))
          },
          closeChest() {
            xx.closeChest(), xx.flush(Kx), ox.l.ap("chestClosedByPlayer")
          },
          focusCrafting(xx) {
            Bx.setFocus(xx)
          },
          craftRecipe(Ex) {
            let {
              name: Hx,
              Kf: Kx,
              times: vx
            } = Ex;
            return rx(xx.craft(Hx, Kx, vx))
          },
          salvageItem(Ex) {
            let {
              slot: Hx,
              name: Kx,
              amount: vx
            } = Ex;
            return rx(xx.salvage(Hx, Kx, vx))
          },
          enchantItem(Ex) {
            let {
              slot: Hx,
              level: Kx,
              tablePos: rx
            } = Ex;
            xx.enchant(Hx, Kx, rx)
          }
        },
        queries: {
          enchantingOffer(Hx) {
            let {
              slot: Kx,
              blockName: rx
            } = Hx;
            return function(xx, Ex, Hx, Kx) {
              const rx = xx.slot(Hx);
              if (!rx || !Ex.getClientOption("canCraft") || !(0, cv.h)(Kx) || (0, cv.g)(rx.attributes)) return tv;
              const vx = (0, hv.enchantmentPerksOf)(Ex.getItemId(rx.name));
              if (0 === vx.length) return tv;
              const Bx = [];
              for (let ox = 0; ox < pv.h; ox++) {
                const {
                  commonProb: xx,
                  uncommonProb: Ex,
                  rareProb: Hx,
                  epicProb: rx,
                  legendaryProb: vx,
                  level: fx
                } = (0, cv.c)(Kx, ox);
                Bx.push({
                  level: fx,
                  odds: [xx, Ex, Hx, rx, vx].map((xx => 100 * xx))
                })
              }
              return {
                perks: [...vx],
                options: Bx
              }
            }(xx, Ex, Kx, rx)
          }
        }
      }
    }
    const tv = Object.freeze({
      perks: [],
      options: []
    });

    function Av() {
      return null
    }

    function bv(xx, Ex, Hx, Kx) {
      const rx = [];
      for (let vx = 0; vx < Hx; vx++) {
        const Hx = xx.getUint16(Ex + 2 * vx, !0);
        0 !== Hx && rx.push(Kx.nameOfId(Hx))
      }
      return rx
    }
    class Qv {
      constructor(xx) {
        this.api = xx, this.positions = new Map, this.targeted = {
          dL: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          bP: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(xx) {
        let Ex = this.positions.get(xx);
        return Ex || (this.api.checkValid(xx) || this.api.isLocal(xx) ? (Ex = [NaN, NaN, NaN], this.api.readPosition(xx, Ex), this.positions.set(xx, Ex), Ex) : null)
      }
      Um() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Ex, Hx] of this.positions) this.api.readPosition(Ex, Hx) || this.api.checkValid(Ex) || this.api.isLocal(Ex) || this.positions.delete(Ex);
        const xx = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (jx.y.playerFlags(xx, 0) & jx.xd.Breaking) && jx.y.breakingProgress(xx, 0) >= 0, this.isBreaking)
          for (let Ex = 0; Ex < 3; Ex++) this.breaking[Ex] = jx.y.breakingPos(xx, 0, Ex)
      }
      refreshTarget() {
        const xx = this.api.apiView,
          Ex = jx.y.targetBlockId(xx, 0);
        if (this.hasTarget = Ex !== jx.Xc, this.hasTarget) {
          const Hx = this.targeted;
          Hx.dL = Ex;
          for (let Ex = 0; Ex < 3; Ex++) Hx.position[Ex] = jx.y.targetBlock(xx, 0, Ex), Hx.normal[Ex] = jx.y.targetNormal(xx, 0, Ex), Hx.bP[Ex] = jx.y.targetAdjacent(xx, 0, Ex)
        }
      }
      despawned(xx) {
        const Ex = this.positions.get(xx);
        Ex && !this.api.isLocal(xx) && (Ex.fill(NaN), this.positions.delete(xx))
      }
    }
    var nv = Hx(42110),
      wv = Hx(42100),
      Dv = Hx(40270),
      Fv = Hx(40364);
    const Xv = 1,
      qv = 2;
    class gv {
      constructor() {
        this.game = new Fv.d, this.client = new Fv.d, this.held = 0, this.movesFly = null
      }
      setGame(xx) {
        if (null === xx || "object" !== typeof xx) return !1;
        const {
          key: Ex,
          value: Hx
        } = xx;
        return "string" === typeof Ex && (this.game.setBooleanType(Ex, Boolean(Hx)), !0)
      }
      setClient(xx, Ex) {
        this.client.setBooleanType(xx, Ex)
      }
      clearGame() {
        this.game = new Fv.d, this.movesFly = null
      }
      setMovesFly(xx) {
        this.movesFly = xx
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Xv : 0) | (this.client._getTotalBooleanVal() ? qv : 0)
      }
      write(xx) {
        const Ex = this.perms(),
          {
            movesFly: Hx
          } = this;
        if (Ex === this.held && null === Hx) return !0;
        let Kx = jx.Rb.Keep;
        return null !== Hx && (Kx = Hx ? jx.Rb.On : jx.Rb.Off), !(!xx || !(0, jx.re)(xx, 0, Kx, Ex, Hx ? 1 : 0)) && (this.held = Ex, this.movesFly = null, !0)
      }
    }
    var Vv = Hx(42286);
    class Iv {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = xx, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: fx.c,
          get y() {
            return Ex()
          }
        }
      }
      get hasView() {
        const xx = this.api.apiView,
          Ex = jx.y.viewProj;
        return 0 !== Ex(xx, 0, 3) || 0 !== Ex(xx, 0, 7) || 0 !== Ex(xx, 0, 11) || 0 !== Ex(xx, 0, 15)
      }
      get cameraPosition() {
        const xx = this.api.apiView,
          {
            eye: Ex
          } = this;
        for (let Hx = 0; Hx < 3; Hx++) Ex[Hx] = jx.y.eye(xx, 0, Hx);
        return Ex
      }
      get cameraDirection() {
        const xx = this.api.apiView,
          Ex = jx.y.viewProj,
          Hx = Ex(xx, 0, 3),
          Kx = Ex(xx, 0, 7),
          rx = Ex(xx, 0, 11),
          vx = Math.hypot(Hx, Kx, rx),
          {
            forward: Bx
          } = this;
        return vx > 0 && (Bx[0] = Hx / vx, Bx[1] = Kx / vx, Bx[2] = rx / vx), Bx
      }
      get cameraHeading() {
        return jx.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return jx.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return jx.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return jx.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(xx) {
        return this.screenPos(xx, !0)
      }
      screenPos(xx, Ex) {
        this.clip(xx, Ex);
        const {
          clipX: Hx,
          clipY: Kx,
          clipW: rx
        } = this;
        if (rx > 0) {
          const xx = Hx / rx * 50,
            Ex = -Kx / rx * 50;
          return Math.abs(xx) <= this.screenBandPct.x && Math.abs(Ex) <= this.screenBandPct.y ? {
            x: 50 + xx,
            y: 50 + Ex
          } : this.clampToBand(xx, Ex)
        }
        const vx = this.cameraPosition,
          Bx = Math.hypot(xx[0] - vx[0], xx[1] - vx[1], xx[2] - vx[2]),
          ox = this.api.apiView,
          fx = jx.y.viewProj,
          cx = Bx > 0 ? Hx / Bx : 0,
          Tx = Bx > 0 ? -Kx / Bx : 0,
          px = Math.hypot(fx(ox, 0, 1), fx(ox, 0, 5), fx(ox, 0, 9)),
          hx = cx / Math.hypot(fx(ox, 0, 0), fx(ox, 0, 4), fx(ox, 0, 8)),
          Px = Tx / px,
          Zx = !(Math.abs(hx) >= .001 || Math.abs(Px) >= .001);
        return this.clampToBand(cx, Zx ? -(px || 1) : Tx)
      }
      projectDirectionToScreenPos(xx) {
        if (!this.hasView) return;
        const Ex = this.cameraPosition,
          Hx = this.along;
        for (let Kx = 0; Kx < 3; Kx++) Hx[Kx] = Ex[Kx] + 10 * xx[Kx];
        return this.screenPos(Hx, !1)
      }
      projectWorldPosToViewport(xx) {
        this.clip(xx, !0);
        const {
          clipX: Ex,
          clipY: Hx,
          clipW: Kx
        } = this;
        return Kx > 0 ? {
          x: 50 + Ex / Kx * 50,
          y: 50 - Hx / Kx * 50
        } : null
      }
      clip(xx, Ex) {
        Ex && (0, Vv.c)();
        const Hx = this.api.apiView,
          Kx = xx[0] - jx.y.origin(Hx, 0, 0),
          rx = xx[1] - jx.y.origin(Hx, 0, 1),
          vx = xx[2] - jx.y.origin(Hx, 0, 2),
          Bx = jx.y.viewProj;
        this.clipX = Bx(Hx, 0, 0) * Kx + Bx(Hx, 0, 4) * rx + Bx(Hx, 0, 8) * vx + Bx(Hx, 0, 12), this.clipY = Bx(Hx, 0, 1) * Kx + Bx(Hx, 0, 5) * rx + Bx(Hx, 0, 9) * vx + Bx(Hx, 0, 13), this.clipW = Bx(Hx, 0, 3) * Kx + Bx(Hx, 0, 7) * rx + Bx(Hx, 0, 11) * vx + Bx(Hx, 0, 15)
      }
      clampToBand(xx, Ex) {
        return (0, fx.d)(xx, Ex, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var lv = Hx(7162);
    const yv = new TextEncoder,
      Uv = new Uint8Array(jx.V * jx.R);
    class kv {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(xx) {
        this.buttons = xx, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(xx) {
        if (this.held) return;
        const Ex = new Uint8Array(jx.V),
          Hx = new Uint8Array(jx.V);
        let Kx = 0,
          rx = 0;
        for (const {
            id: vx,
            keycode: Bx
          }
          of this.buttons) {
          if (Kx === jx.V) break;
          const {
            read: xx,
            written: ox
          } = yv.encodeInto(vx, Uv.subarray(rx, rx + jx.R));
          if (xx < vx.length) continue;
          const fx = lv.m[Bx];
          Ex[Kx] = "number" === typeof fx ? fx : 0, Hx[Kx] = ox, Kx++, rx += ox
        }
        this.held = (0, jx._d)(xx, 0, Kx, Ex, Hx, Uv.subarray(0, rx))
      }
    }

    function Mv(xx, Ex, Hx) {
      const Kx = yv.encode(Ex);
      return Kx.length <= jx.R && function(xx, Ex, Hx, Kx) {
        return (0, Er.c)(), (0, jx.kf)(xx, Ex, Hx, Kx)
      }(xx, 0, Hx ? 1 : 0, Kx)
    }
    const Jv = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      ev = new TextDecoder,
      mv = new TextEncoder,
      Lv = new Uint8Array(0),
      Ov = [0, 0, 0],
      Wv = {
        off: jx.zd.Off,
        key: jx.zd.Key,
        touch: jx.zd.Touch
      };
    class iv {
      constructor(xx) {
        var Ex;
        this.options = xx, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new kv, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = nx.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new gv, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Dp = xx => {
          if ((0, Zx.i)(xx)) throw xx;
          this.onError(xx)
        }, this.api = xx.api, this.tables = xx.tables, this.onError = null !== (Ex = xx.onError) && void 0 !== Ex ? Ex : xx => {
          console.error("Error in client game callback", xx)
        }, this.renderFrame = new Iv(this.api, xx.screenBandY), this.live = new Qv(this.api), this.chunks = new eH(this.api.memory, (() => this.api.apiView)), this.items = new nr({
          api: this.api,
          tables: xx.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: xx.beforeOp
        });
        const Hx = () => this.stopped() ? null : this.cmd,
          Kx = () => this.sessionLive;
        this.entityInfoWatch = new Ev({
          cmd: Hx,
          onError: this.onError
        }), this.entityInfo = new Hv({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Kx
        }), this.particles = new mr({
          cmd: Hx,
          isSessionLive: Kx,
          onError: this.onError
        }), this.clientApi = new dr({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: xx.tables,
          cmd: Hx,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Kx,
          beforeWrite: () => {
            var Ex;
            if (this.stopped()) return !1;
            const Hx = this.generation;
            return !1 !== (null === (Ex = xx.beforeWrite) || void 0 === Ex ? void 0 : Ex.call(xx)) && Hx === this.generation
          },
          playerDbId: () => {
            const xx = this.session;
            if (null === xx) throw new Error("No game session has started, so the local player has no DB id");
            return xx.playerDbId
          },
          playSound: xx.playSound,
          preloadSounds: xx.preloadSounds,
          hasPackModel: xx.hasPackModel,
          connectionSuspended: xx.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new QH({
          api: this.api,
          reportError: Ex => {
            var Hx;
            this.Dp(Ex), null === (Hx = xx.reportCameraFault) || void 0 === Hx || Hx.call(xx, Ex)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: xx.cameraScreen,
          showFacing: xx.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Rv(this.items, this.tables, (() => this.localPlayerAlive()), this.Dp), this.itemSources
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
        const Ex = this.sessionLive ? this.sendCmd() : null;
        return null !== Ex && (Hx = Ex, Kx = 0, rx = xx[0], vx = xx[1], Bx = xx[2], (0, Er.c)(), (0, jx.ie)(Hx, Kx, rx, vx, Bx));
        var Hx, Kx, rx, vx, Bx
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(xx) {
        const Ex = this.liveCmd();
        return null === Ex ? (this.pendingZoom = xx, !1) : (this.pendingZoom = null, (0, jx._f)(Ex, 0, xx, 1))
      }
      xI(xx) {
        const Ex = this.stopped() ? null : this.cmd;
        return null !== Ex && (0, jx.Uf)(Ex, 0, xx ? 1 : 0)
      }
      respawn() {
        const xx = this.sessionLive ? this.sendCmd() : null;
        return null !== xx && (Ex = xx, Hx = 0, (0, Er.c)(), (0, jx.vf)(Ex, Hx));
        var Ex, Hx
      }
      bindCustomButtonKeys(xx) {
        this.customButtons.set(xx)
      }
      pressCustomButton(xx, Ex) {
        const Hx = this.sessionLive ? this.sendCmd() : null;
        return null !== Hx && Mv(Hx, xx, Ex)
      }
      padMove(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = this.liveCmd();
        return null !== Bx && (0, jx.Ve)(Bx, 0, xx, Ex, Hx, Kx, rx, vx)
      }
      thirdPersonFor(xx) {
        const Ex = this.liveCmd();
        return null !== Ex && (0, jx.dg)(Ex, 0, null !== xx && void 0 !== xx ? xx : 1 / 0)
      }
      send(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Kx && Hr(Kx, Hx ? Px.Cd : 0, xx, (0, GH.f)(Ex))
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
        const Ex = () => xx.isStopped;
        this.stopped = Ex, this.cmd = xx.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Hx = this.api.apiView;
        this.overflowGen = jx.y.eventOverflowGen(Hx, 0), this.resyncOwed = 0 !== jx.y.eventOverflowMask(Hx, 0), xx.setGameHost(this), xx.setEventWalker((xx => {
          this.api.walk(xx, this, Ex)
        }))
      }
      watchPromptPick(xx) {
        this.promptWatch = xx, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : zv(jx.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? jx.pc.None : jx.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : jx.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === xx || xx >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, xx, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(xx) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(xx)
      }
      netEvent(xx) {
        "connection" === xx.type ? xx.phase === Px.G.Activated && xx.conn !== this.activeConn && xx.conn > this.closedThrough ? (this.endSession(), this.activeConn = xx.conn, this.endGameGrants(), this.dropGameCamera()) : xx.phase !== Px.G.Left && xx.phase !== Px.G.Closed || xx.conn !== this.activeConn ? xx.phase === Px.G.Resumed && 0 !== this.activeConn && xx.conn > this.closedThrough && (this.activeConn = xx.conn) : this.closeGame() : xx.conn === this.activeConn && 0 !== xx.conn && (xx.TT === wv.s ? this.gunHit(xx.payload) : xx.TT === Kv.ic.EditItemCraftingRecipes || xx.TT === wv.U ? this.items.touch() : (this.serverOptions(xx), this.gameMessage(xx)));
        const Ex = this.options.onNetEvent;
        Ex && this.guard((() => {
          Ex(xx)
        }))
      }
      serverOptions(xx) {
        const Ex = this.options.serverOptions,
          Hx = Ex ? this.decoded(rv, xx) : null;
        if (Ex && Hx) {
          this.guard((() => {
            Ex.applyNewClientOptions(Hx)
          }));
          const xx = Hx.holdThirdPerson;
          void 0 !== xx && (this.thirdPersonWanted = xx, this.writeOwedThirdPerson())
        }
      }
      gameMessage(xx) {
        let Ex = null;
        try {
          Ex = function(xx) {
            if ("message" !== xx.type || xx.TT !== Kv.ic.GameCodeMessage || xx.payloadKind !== Px.tc.Msgpack) return null;
            const Ex = (0, GH.b)(xx.payload);
            if (null === Ex || "object" !== typeof Ex || "string" !== typeof Ex.messageType) throw new Error("GameCodeMessage without a messageType");
            return Ex
          }(xx)
        } catch (Hx) {
          this.sessionLive && this.onError(Hx)
        }
        if (Ex) {
          const {
            messageType: xx,
            data: Hx
          } = Ex;
          if ((0, Dx.g)(xx)) return void this.guard((() => {
            (0, Dx.c)(xx, Hx)
          }));
          "freeCamPerms" === xx && this.freeCam.setGame(Hx) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Ex => {
            Ex.onReceivedMessageFromServer(xx, Hx)
          }))
        }
      }
      decoded(xx, Ex) {
        try {
          return xx(Ex)
        } catch (Hx) {
          return this.onError(Hx), null
        }
      }
      setClientFreeCameraGrant(xx, Ex) {
        this.freeCam.setClient(xx, Ex), this.writeFreeCam()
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
        const Ex = this.highlight;
        this.highlightOwed = null === Ex ? !(0, jx.Be)(xx, 0, Ov, Ov, 0) : !(0, jx.Be)(xx, 0, Ex.pos, Ex.normal, 1)
      }
      localPlayerBound(xx) {
        var Ex, Hx;
        if (0 === this.activeConn || this.sessionLive && xx === this.boundId) return;
        const Kx = this.sessionLive;
        let rx, Bx, ox, fx;
        this.endSession(), Kx && this.restartGameCamera();
        try {
          var cx;
          this.session = null;
          const xx = this.options.sessionInfo(this.activeConn);
          if (this.session = xx, !xx) return;
          rx = xx.gameNameWithVariation, Bx = null !== (cx = (0, vx.Qb)(rx)) && void 0 !== cx ? cx : void 0, ox = (0, wx.m)(xx.lobbyName), fx = (0, wx.D)(xx.lobbyName)
        } catch (Gx) {
          return void this.onError(Gx)
        }
        const Tx = {
          localPlayerId: String(xx)
        };
        let px = {},
          hx = [];
        try {
          var Px, Zx;
          px = null !== (Px = null === (Zx = this.options.gameFactory((0, vx.Vb)(rx))) || void 0 === Zx ? void 0 : Zx(fx, ox, Bx, Tx)) && void 0 !== Px ? Px : {}
        } catch (Gx) {
          this.Dp(Gx)
        }
        try {
          var jx, Yx;
          hx = function(xx, Ex) {
            return Object.values({
              ...xx,
              ...Ex
            }).filter((xx => null !== xx))
          }(null === (jx = (Yx = this.options).defaultPlugins) || void 0 === jx ? void 0 : jx.call(Yx, fx, ox, Bx, Tx), px.plugins)
        } catch (Gx) {
          this.Dp(Gx)
        }
        const Sx = [px, ...hx];
        this.owners = Sx, this.tickers = Sx.filter((xx => void 0 !== xx.zp)), this.renderers = Sx.filter((xx => void 0 !== xx.onAfterRender)), this.receivers = Sx.filter((xx => void 0 !== xx.onReceivedMessageFromServer)), this.writeAltVeto(Sx), this.writeHooks(Sx), this.writePublicLobby(fx), this.writeLocalDbId(null !== (Ex = null === (Hx = this.session) || void 0 === Hx ? void 0 : Hx.playerDbId) && void 0 !== Ex ? Ex : null), this.boundId = xx, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Sx, (xx => {
          var Ex;
          null === (Ex = xx.onCreate) || void 0 === Ex || Ex.call(xx, this.clientApi)
        }));
        const dx = this.generation;
        setTimeout((() => {
          dx === this.generation && !0 === this.tables.getClientOption("creative") && av(this.tables)
        }), 0)
      }
      chunkSlot(xx, Ex, Hx, Kx, rx, vx) {
        this.chunks.apply(xx, Ex, Hx, Kx, rx, vx)
      }
      entityAdded(xx) {
        var Ex;
        this.entityInfo.stale(xx), null === (Ex = this.options.replayEntities) || void 0 === Ex || Ex.entityAdded(xx)
      }
      entityInfoChanged(xx) {
        var Ex;
        this.entityInfo.stale(xx), null === (Ex = this.options.replayEntities) || void 0 === Ex || Ex.entityInfoChanged(xx)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const xx = performance.now();
          this.round(this.tickers, Nv), (0, Pv.e)(performance.now() - xx)
        }
      }
      afterWalk(xx) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Ex = this.options.replayEntities;
        Ex && this.guard((() => {
          this.entityInfoWatch.want(xv, Ex.wantsWatch), Ex.flush(this.entityInfoWatch.on)
        }));
        const Hx = this.api.apiView,
          Kx = jx.y.frameMs(Hx, 0);
        Dv.k.frame(Kx, jx.y.heading(Hx, 0), jx.y.pitch(Hx, 0), Dv.g[xx]);
        const rx = (0, Pv.l)(xx, Kx);
        if (null !== rx) {
          const xx = this.renderFrame;
          this.guard((() => {
            (0, Bv.e)().turnDamageIndicators(xx.cameraHeading), (0, Bv.e)().turnSoundCues(xx.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(rx)
          })), this.round(this.renderers, (Ex => {
            Ex.onAfterRender(rx, xx)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== rx)
        } catch (Bx) {
          this.Dp(Bx)
        }
        this.showZoom(), this.items.flush(this.Dp), this.writePromptWatch(), this.writeCustomButtons();
        const vx = this.ticks;
        this.ticks = 0, (0, Pv.k)(vx, xx, rx, this.Dp)
      }
      entityRemoved(xx) {
        this.live.despawned(xx), this.entityInfo.removed(xx)
      }
      ackEventOverflow() {
        const xx = this.api.apiView,
          Ex = jx.y.eventOverflowGen(xx, 0),
          Hx = Ex - this.overflowGen >>> 0;
        if (0 === Hx && !this.resyncOwed) return;
        this.overflowGen = Ex;
        const Kx = jx.y.eventOverflowMask(xx, 0),
          rx = this.cmd;
        0 === Kx || null === rx || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, jx.ne)(rx, 0, Kx);
        const vx = this.options.onEventOverflow;
        0 !== Hx && vx && this.guard((() => {
          vx(Kx, Hx)
        }))
      }
      gameCall(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        if (xx === jx.fc.Director) try {
          return this.scriptedCamera.call(Ex, Hx, Kx, rx, vx, Bx)
        } catch (cx) {
          return this.Dp(cx), jx.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return xx === jx.fc.AltVeto ? jx.m.Allow : 0;
        try {
          return this.callGames(xx, Ex, Hx, Kx, rx, vx, Bx, ox)
        } catch (cx) {
          throw (0, Zx.i)(cx) && (this.fault = cx), cx
        }
      }
      takeFault() {
        const xx = this.fault;
        return this.fault = void 0, xx
      }
      callGames(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: fx
        } = this.options, cx = String(this.boundId);
        switch (xx) {
          case jx.fc.AltVeto:
          case jx.fc.AltAction: {
            const ox = 0 !== Bx,
              [Tx, px, hx] = ox ? [Ex, Hx, Kx] : [void 0, void 0, void 0],
              Px = ox ? fx.nameOfId(rx) : "Air",
              Zx = zv(vx);
            if (xx === jx.fc.AltAction) return this.first((xx => {
              var Ex;
              return null === (Ex = xx.onPlayerAltAction) || void 0 === Ex ? void 0 : Ex.call(xx, cx, Tx, px, hx, Px, Zx)
            })), 0;
            const Yx = this.first((xx => {
              var Ex;
              return null === (Ex = xx.onPlayerAttemptAltAction) || void 0 === Ex ? void 0 : Ex.call(xx, cx, Tx, px, hx, Px, Zx)
            }));
            return "preventAction" === Yx ? jx.m.Prevent : "preventPlacement" === Yx ? jx.m.PreventPlacement : jx.m.Allow
          }
          case jx.fc.Click: {
            const xx = ox,
              Tx = 0 !== (xx & jx.cb.Alt),
              px = 0 !== (xx & jx.cb.HasPos),
              hx = px ? fx.nameOfId(rx) : "Air",
              [Px, Zx, Yx] = px ? [Ex, Hx, Kx] : [null, null, null],
              Sx = zv(vx),
              dx = 0 !== (xx & jx.cb.Up),
              Gx = zv(Bx);
            if (0 === (xx & jx.cb.AttackOnly) && this.first((xx => {
                var Ex, Hx;
                return dx ? null === (Ex = xx.onPlayerClickUp) || void 0 === Ex ? void 0 : Ex.call(xx, cx, Tx, Px, Zx, Yx, hx, Sx) : null === (Hx = xx.onPlayerClick) || void 0 === Hx ? void 0 : Hx.call(xx, cx, Tx, Px, Zx, Yx, hx, Sx)
              })), !dx && !Tx && null !== Gx) {
              const xx = this.clientApi.getPositionView(Gx),
                Ex = xx ? [xx[0], xx[1], xx[2]] : [0, 0, 0];
              this.first((xx => {
                var Hx;
                return null === (Hx = xx.onPlayerAttackEntity) || void 0 === Hx ? void 0 : Hx.call(xx, cx, Gx, Ex)
              }))
            }
            return 0
          }
          case jx.fc.ChangeBlock: {
            const xx = fx.nameOfId(rx),
              Bx = fx.nameOfId(vx);
            return this.first((rx => {
              var vx;
              return null === (vx = rx.onPlayerChangeBlock) || void 0 === vx ? void 0 : vx.call(rx, cx, Ex, Hx, Kx, xx, Bx)
            })), 0
          }
          case jx.fc.DropItem: {
            const xx = fx.nameOfId(Ex);
            return this.first((Ex => {
              var rx;
              return null === (rx = Ex.onPlayerDropItem) || void 0 === rx ? void 0 : rx.call(Ex, cx, xx, Hx, Kx)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${xx}`)), 0
        }
      }
      changeBlockFail(xx, Ex, Hx, Kx, rx, vx, Bx) {
        const ox = rx === jx.Qc ? null : ev.decode(this.api.eventBytes(vx, Math.min(rx, Bx)));
        this.failures.push({
          yE: [xx, Ex, Hx],
          UE: Kx,
          kE: ox
        })
      }
      changeBlockFailEnd() {
        const xx = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Ex => {
          var Hx;
          null === (Hx = Ex.onChangeBlockFail) || void 0 === Hx || Hx.call(Ex, xx)
        })), this.ap("blockChangeRefused", null), this.ap("EditBoard", {
          pos: null
        }), this.ap("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(xx, Ex, Hx, Kx, rx, vx) {
        xx === jx.vc.ChestOpened ? this.items.chestOpened(Hx, Kx, rx) : xx !== jx.vc.Synced && xx !== jx.vc.ChestClosed && xx !== jx.vc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(xx, Ex, Hx, Kx) {
            switch (xx) {
              case jx.vc.Synced:
                ox.l.ap("syncedInvenFromServer");
                break;
              case jx.vc.ChestOpened:
              case jx.vc.ChestClosed:
                ox.l.ap("chestToggleFromServer", xx === jx.vc.ChestOpened, !0);
                break;
              case jx.vc.ChestRefreshed:
                ox.l.ap("chestRefreshedFromServer");
                break;
              case jx.vc.EnchantingTable:
                ox.l.ap("enchantingTable", {
                  fT: Kx,
                  position: Hx
                });
                break;
              case jx.vc.HotbarRequest:
                ox.l.ap("setSelectedInventorySlotI", Ex, !0);
                break;
              case jx.vc.Scrolled:
                ox.l.ap("ScrollInventorySlot", Ex);
                break;
              case jx.vc.NumberKey:
                ox.l.ap("numkeyPressed", Ex + 1);
                break;
              case jx.vc.DropRequested:
                ox.l.ap("DropInvenItem", 0 !== Ex);
                break;
              default:
                throw new Zx.c(`InventoryEvent of no kind: what ${xx}`)
            }
          }(xx, Ex, [Hx, Kx, rx], vx)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(xx, Ex, Hx, Kx) {
        this.ap("shotPlayer", {
          playerId: String(xx),
          damage: Ex,
          wasCrit: 0 !== Kx,
          distance: Hx
        })
      }
      localHurt(xx, Ex) {
        this.ap("closeShopOnDamaged", null), this.guard((() => {
          ox.l.ap("damagedByOtherPlayer", {
            aK: null,
            direction: Number.isNaN(Ex) ? null : Ex,
            Px: xx
          })
        }))
      }
      attackHit(xx, Ex, Hx, Kx, rx) {
        this.guard((() => {
          ox.l.ap("yourAttackHit", {
            kx: Kx,
            screenPos: this.renderFrame.projectDirectionToScreenPos([xx, Ex, Hx]),
            hitSelf: rx
          })
        }))
      }
      physicsType(xx) {
        this.localPhysicsType = xx, this.ap("PlayerPhysicsTypeUpdate", xx)
      }
      vehicleEffect(xx, Ex, Hx, Kx, rx) {
        this.guard((() => {
          xx === Px.Rd.UPDATE ? (0, Xx.j)(Ex, {
            icon: Hx,
            level: Kx,
            displayName: null,
            durationMs: rx
          }) : Fx.c.remove(Ex)
        }))
      }
      zoomChanged(xx) {
        this.zoom = xx, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ap("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ap("showBottomMessage", Jv)
      }
      showZoom() {
        const xx = this.scriptedCamera.holdsView();
        !this.zoomUnshown || xx && this.zoomHeld || (this.zoomUnshown = !1, this.ap("cameraZoomSet", this.zoom)), this.zoomHeld = xx
      }
      gunHit(xx) {
        this.guard((() => {
          const {
            aK: Ex,
            RK: Hx
          } = (0, nv.d)(wv.s, xx);
          ox.l.ap("damagedByOtherPlayer", {
            aK: Ex,
            direction: Hx
          })
        }))
      }
      uiEvent(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        this.guard((() => {
          ov(xx, Ex, [Hx, Kx, rx], vx, this.items, this.options.tables, (() => ev.decode(this.api.eventBytes(Bx, ox))))
        }))
      }
      writeAltVeto(xx) {
        const Ex = this.cmd;
        if (!Ex) return;
        let Hx;
        try {
          Hx = function(xx, Ex) {
            const Hx = new Set;
            let Kx = !1;
            for (const rx of xx)
              if (rx.onPlayerAttemptAltAction) {
                if (Kx = !0, !rx.altVetoBlocks) return {
                  mode: jx.Td.All,
                  roots: []
                };
                for (const xx of rx.altVetoBlocks) Hx.add(Ex.getMetaInfo(xx).rootId)
              } return Kx ? Hx.size > jx.Hc ? {
              mode: jx.Td.All,
              roots: []
            } : {
              mode: jx.Td.Filter,
              roots: [...Hx]
            } : {
              mode: jx.Td.Off,
              roots: []
            }
          }(xx, this.options.tables)
        } catch (rx) {
          this.onError(rx), Hx = {
            mode: jx.Td.All,
            roots: []
          }
        }
        if (Hx.mode === jx.Td.Off && !this.vetoSet) return;
        const Kx = new Uint8Array(new Uint32Array(Hx.roots).buffer);
        (0, jx.Df)(Ex, 0, Hx.mode, Hx.roots.length, Kx) ? this.vetoSet = Hx.mode !== jx.Td.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(xx) {
        const Ex = this.cmd;
        if (!Ex) return;
        const Hx = function(xx) {
          let Ex = 0;
          for (const Hx of xx) Hx.onPlayerAltAction && (Ex |= 1 << jx.fc.AltAction), (Hx.onPlayerClick || Hx.onPlayerClickUp || Hx.onPlayerAttackEntity) && (Ex |= 1 << jx.fc.Click), Hx.onPlayerChangeBlock && (Ex |= 1 << jx.fc.ChangeBlock), Hx.onPlayerDropItem && (Ex |= 1 << jx.fc.DropItem);
          return Ex
        }(xx);
        (0 !== Hx || this.hooksSet) && ((0, jx.Mf)(Ex, 0, Hx) ? this.hooksSet = 0 !== Hx : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const xx = this.cmd;
        xx && !this.stopped() && this.customButtons.write(xx)
      }
      writePromptWatch() {
        const xx = this.cmd,
          Ex = this.promptWatch;
        Ex !== this.promptWatchSent && xx && !this.stopped() && (0, jx.ig)(xx, 0, Wv[Ex]) && (this.promptWatchSent = Ex)
      }
      writePublicLobby(xx) {
        const Ex = this.cmd;
        Ex && xx !== this.writtenPublicLobby && ((0, jx.Wf)(Ex, 0, xx ? 1 : 0) ? this.writtenPublicLobby = xx : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(xx) {
        const Ex = this.cmd;
        Ex && ((0, jx.Qf)(Ex, 0, null === xx ? 0 : 1, null === xx ? Lv : mv.encode(xx)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(xx) {
        const Ex = this.generation;
        for (const Kx of this.owners) {
          if (Ex !== this.generation) break;
          try {
            const Ex = xx(Kx);
            if (void 0 !== Ex) return Ex
          } catch (Hx) {
            this.Dp(Hx)
          }
        }
      }
      ap(xx, Ex) {
        this.guard((() => {
          ox.l.ap(xx, Ex)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (xx) {
          this.Dp(xx)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (xx) {
          this.Dp(xx)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = nx.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const xx = this.owners;
        let Ex;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Kx) {
          Ex = Kx
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Kx) {
          Ex ??= Kx
        }
        this.round(xx, Cv, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Kx) {
          Ex ??= Kx
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Kx) {
          Ex ??= Kx
        }
        const Hx = this.options.onSessionEnd;
        if (Hx) try {
          Hx()
        } catch (Kx) {
          this.onError(Kx)
        }
        void 0 !== Ex && this.Dp(Ex)
      }
      round(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = this.generation;
        for (const vx of xx) {
          if (Kx !== this.generation) break;
          try {
            Ex(vx)
          } catch (rx) {
            Hx ? this.onError(rx) : this.Dp(rx)
          }
        }
      }
      guard(xx) {
        try {
          xx()
        } catch (Ex) {
          this.Dp(Ex)
        }
      }
    }

    function zv(xx) {
      return xx === jx.Tc ? null : String(xx)
    }

    function Nv(xx) {
      xx.zp(Px.Ld)
    }

    function Cv(xx) {
      var Ex;
      null === (Ex = xx.onClose) || void 0 === Ex || Ex.call(xx)
    }

    function sv(xx, Ex) {
      xx.watch((() => {
        const Hx = function(xx) {
          const Ex = [],
            Hx = Math.min(Zv, xx.length);
          for (let rx = 0; rx < Hx; rx++) {
            var Kx;
            const Hx = null === (Kx = xx.slot(rx)) || void 0 === Kx ? void 0 : Kx.typeObj,
              vx = Hx ? (0, hv.gunTypeOf)(Hx.id) : void 0;
            void 0 !== vx && Ex.push(TK[vx])
          }
          return Ex
        }(xx);
        Hx.length > 0 && (Ex.preload(Hx.flatMap((xx => gK(xx)))), Ex.preload(gK(pK)))
      }))
    }
    const xB = "lavaEnter",
      EB = "lavaExit",
      HB = [xB, EB];
    const KB = [...HB, ...AK];
    var rB = Hx(40304),
      vB = Hx(7234),
      BB = Hx(40340),
      oB = Hx(12032),
      fB = Hx(40332);

    function cB(xx) {
      const Ex = (0, rB.countDecodesAs)(new vB.Howl({
          src: [...(0, oB.s)(xx).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Hx = Ex.load.bind(Ex);
      return Ex.load = () => (Ex._preload = !0, (0, fB.h)(xx), Hx()), Ex
    }

    function TB(xx, Ex, Hx) {
      const Kx = xx.listener;
      if (Kx.positionX) pB(Kx.positionX, Ex, Hx, 0), pB(Kx.positionY, Ex, Hx, 1), pB(Kx.positionZ, Ex, Hx, 2), pB(Kx.forwardX, Ex, Hx, 3), pB(Kx.forwardY, Ex, Hx, 4), pB(Kx.forwardZ, Ex, Hx, 5), pB(Kx.upX, Ex, Hx, 6), pB(Kx.upY, Ex, Hx, 7), pB(Kx.upZ, Ex, Hx, 8);
      else {
        let xx = !1;
        for (let Kx = 0; Kx < 9; Kx++) xx ||= Ex[Kx] !== Hx[Kx];
        xx && (Kx.setPosition(Ex[0], Ex[1], Ex[2]), Kx.setOrientation(Ex[3], Ex[4], Ex[5], Ex[6], Ex[7], Ex[8]), Hx.set(Ex))
      }
    }

    function pB(xx, Ex, Hx, Kx) {
      Ex[Kx] !== Hx[Kx] && (xx.value = Ex[Kx], Hx[Kx] = Ex[Kx])
    }
    class hB {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(xx) {
        this.pose.set(xx);
        const Ex = vB.Howler.ctx;
        return !!Ex && (Ex !== this.watchedCtx && (this.watchedCtx = Ex, this.written.fill(Number.NaN), Ex.addEventListener("statechange", (() => {
          "running" === Ex.state && TB(Ex, this.pose, this.written)
        }))), "running" === Ex.state && TB(Ex, xx, this.written), !0)
      }
      muffle(xx) {
        (0, BB.i)(xx)
      }
      muffleSound(xx, Ex, Hx) {
        (0, vK.c)(xx, Ex, Hx)
      }
    }
    var PB = Hx(40546);
    class ZB {
      constructor(xx) {
        this.screen = xx, this.hidesHud = !1
      }
      show(xx, Ex) {
        this.screen.setFade(xx.colour, xx.alpha), this.screen.setLetterbox(!0 === Ex.letterbox, xx.alpha < 1), this.setHudHidden(!0 === Ex.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(xx) {
        this.hidesHud !== xx && (this.hidesHud = xx, Kx.d.set({
          isUiHiddenByCamera: xx
        }))
      }
    }
    let jB = null,
      YB = null;

    function SB() {
      return null === jB && (jB = document.createElement("div"), jB.className = "WasmCameraLayer", jB.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(jB)), jB
    }

    function dB() {
      return YB ??= new ZB(new PB.e(SB)), YB
    }

    function GB() {
      var xx;
      null === (xx = YB) || void 0 === xx || xx.clear(), uB(null)
    }

    function uB(xx) {
      Kx.d.get("scriptedCameraFacing") !== xx && Kx.d.set({
        scriptedCameraFacing: xx
      })
    }
    var aB = Hx(12183),
      RB = Hx(12101),
      tB = Hx(42141),
      AB = Hx(42445),
      bB = Hx(5728);
    const QB = Object.entries(jx.dc).reduce(((xx, Ex) => {
      let [Hx, Kx] = Ex;
      return xx[Kx] = Hx, xx
    }), []);

    function nB(xx, Ex) {
      var Hx;
      return 0 !== ((null !== (Hx = xx.itemFlags[Ex]) && void 0 !== Hx ? Hx : 0) & jx.yc.Stackable)
    }
    const wB = /^(0|[1-9][0-9]*)$/,
      DB = {
        displayName: (xx, Ex) => (0, hv.displayNameOf)(Ex),
        description: (xx, Ex) => (0, hv.descriptionOf)(Ex),
        type: (xx, Ex) => (0, hv.itemTypeOf)(Ex),
        clipSize: (xx, Ex) => (0, hv.clipSizeOf)(Ex),
        armourReduction: (xx, Ex) => (0, hv.armourReductionOf)(Ex),
        scopeType: (xx, Ex) => (0, hv.scopeTypeOf)(Ex),
        stackable: nB,
        harvestType: (xx, Ex) => QB[xx.blockHarvestTypes[Ex]],
        harvestLevel: (xx, Ex) => {
          const Hx = xx.blockHarvestLevels[Ex];
          return Hx === jx.Dc ? void 0 : Hx
        },
        harvests: (xx, Ex) => {
          var Hx;
          const Kx = null !== (Hx = xx.itemHarvests[Ex]) && void 0 !== Hx ? Hx : 0;
          return 0 !== Kx ? QB[Kx] : void 0 === (0, hv.harvestsNullLevelOf)(Ex) ? void 0 : null
        },
        level: (xx, Ex) => {
          var Hx, Kx;
          const rx = null !== (Hx = xx.itemLevels[Ex]) && void 0 !== Hx ? Hx : jx.Dc;
          return rx !== jx.Dc ? rx : null !== (Kx = (0, hv.harvestsNullLevelOf)(Ex)) && void 0 !== Kx ? Kx : void 0
        }
      };

    function FB(xx, Ex, Hx) {
      return qB(new Uint8Array(Math.floor(xx.length / Ex)), xx, Ex, Hx)
    }

    function XB(xx, Ex, Hx) {
      return qB(new Uint16Array(Math.floor(xx.length / Ex)), xx, Ex, Hx)
    }

    function qB(xx, Ex, Hx, Kx) {
      const rx = new DataView(Ex.buffer, Ex.byteOffset, Ex.byteLength);
      for (let vx = 0; vx < xx.length; vx++) xx[vx] = Kx(rx, vx * Hx);
      return xx
    }
    class gB {
      constructor(xx, Ex) {
        this.options = Ex, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = xx => {
          const Ex = this.idOf(xx);
          if (void 0 === Ex) throw new Error(`No item is named ${xx}, an item's root`);
          return Ex
        };
        const Hx = Ex => {
            const Hx = Ex();
            return new Uint8Array(xx.memory().buffer, xx.scratch(), Hx).slice()
          },
          Kx = (new TextDecoder).decode(Hx((() => xx.queries.itemNames()))).split("\n"),
          rx = Hx((() => xx.queries.blockProps())),
          vx = Hx((() => xx.queries.itemProps()));
        this.props = {
          blockFlags: FB(rx, jx.D.BYTES, jx.D.flags),
          blockHarvestTypes: FB(rx, jx.D.BYTES, jx.D.harvestType),
          blockHarvestLevels: FB(rx, jx.D.BYTES, jx.D.harvestLevel),
          blockAttachedTops: XB(rx, jx.D.BYTES, jx.D.attachedTop),
          itemFlags: FB(vx, jx.Cc.BYTES, jx.Cc.flags),
          itemHarvests: FB(vx, jx.Cc.BYTES, jx.Cc.harvests),
          itemLevels: FB(vx, jx.Cc.BYTES, jx.Cc.level)
        }, (0, bB.j)(Object.freeze(Kx)), (0, AB.e)()
      }
      idOf(xx) {
        if ("number" === typeof xx) return void 0 === (0, bB.c)(xx) ? void 0 : xx;
        const Ex = (0, bB.b)(xx);
        return void 0 === Ex && wB.test(xx) ? void 0 === (0, bB.c)(+xx) ? void 0 : +xx : Ex
      }
      getMetaInfo(xx) {
        if (!xx || xx === aB.e) return aB.h;
        const Ex = this.idOf(xx);
        if (void 0 === Ex) throw new Error(`Item ${xx} not found in registry`);
        return this.metaOf(Ex)
      }
      blockRootId(xx) {
        return 0 !== xx && void 0 !== (0, bB.c)(xx) ? this.metaOf(xx).rootId : xx
      }
      metaOf(xx) {
        return this.metas[xx] ??= (0, RB.j)((0, bB.c)(xx), xx, this.rootIdOf, (0, hv.rootMetaDescOf)(xx))
      }
      getItemId(xx) {
        if (!xx || xx === aB.e) return 0;
        const Ex = this.idOf(xx);
        if (void 0 === Ex) throw new Error(`Invalid block name. You sent ${xx}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Ex
      }
      getItemName(xx) {
        if (!xx || xx === aB.e) return aB.e;
        const Ex = this.idOf(xx);
        if (void 0 === Ex) throw new Error(`Item ${xx} not found in registry`);
        return (0, bB.c)(Ex)
      }
      blockNameToBlockId(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (xx === aB.e) return 0;
        let Hx = this.idOf(xx);
        if (void 0 === Hx || !this.isBlockId(Hx)) {
          const Ex = xx.indexOf("|"),
            Kx = Ex > 0 ? (0, bB.b)(xx.slice(0, Ex)) : void 0;
          Hx = void 0 !== Kx && this.isBlockId(Kx) && (0, hv.rootMetaDescOf)(Kx) === xx ? Kx : void 0
        }
        if (void 0 !== Hx) return Hx;
        if (!Ex) throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(xx) {
        return xx > 0 && xx < this.props.blockFlags.length
      }
      nameOfId(xx) {
        return 0 !== xx && (0, bB.c)(xx) || aB.e
      }
      itemType(xx) {
        const Ex = xx ? this.idOf(xx) : void 0;
        if (!Ex) return null;
        let Hx = this.types.get(Ex);
        return void 0 === Hx && (Hx = Object.freeze({
          id: Ex,
          name: (0, bB.c)(Ex),
          meta: this.getMetaInfo(Ex),
          stackable: nB(this.props, Ex),
          type: (0, hv.itemTypeNameOf)(Ex),
          clipSize: (0, hv.clipSizeOf)(Ex),
          scopeType: (0, hv.scopeTypeOf)(Ex),
          showsAimingUi: (0, hv.showsAimingUi)(Ex)
        }), this.types.set(Ex, Hx)), Hx
      }
      getItemStat(xx, Ex) {
        if (tB.d.has(Ex)) {
          const Hx = "minChargeStateToUse" === Ex ? this.getMetaInfo(xx).rootName : this.getItemName(xx),
            Kx = this.options.get((0, tB.e)(Hx, Ex));
          if (null !== Kx && void 0 !== Kx) return Kx
        }
        return this.defaultStat(xx, Ex, this.statOf(Ex))
      }
      getDisplayName(xx) {
        return this.getItemStat(xx, "displayName")
      }
      getDefaultItemStat(xx, Ex) {
        return this.defaultStat(xx, Ex, this.statOf(Ex))
      }
      statOf(xx) {
        const Ex = DB[xx];
        return void 0 === Ex && function(xx, Ex) {
          throw new Error(`ClientApi.${xx} is not available yet in the wasm client (${Ex})`)
        }(`getItemStat("${xx}")`, `a table of the stat: the wasm client answers ${Object.keys(DB).join(", ")}`), Ex
      }
      defaultStat(xx, Ex, Hx) {
        const Kx = this.idOf(xx),
          rx = void 0 === Kx ? void 0 : Hx(this.props, Kx);
        return null !== rx && void 0 !== rx || "displayName" !== Ex ? rx : this.getItemName(xx)
      }
      getClientOption(xx) {
        return this.options.get(xx)
      }
      getGunStats(xx) {
        return this.getClientOption(`${xx}GunStats`)
      }
      watchClientOption(xx, Ex) {
        return this.options.subscribe(xx, Ex)
      }
      isSolidBlockId(xx) {
        var Ex;
        return 0 !== ((null !== (Ex = this.props.blockFlags[xx]) && void 0 !== Ex ? Ex : 0) & jx.C.Solid)
      }
      isStackableId(xx) {
        return nB(this.props, xx)
      }
      isFluidBlockId(xx) {
        var Ex;
        return 0 !== ((null !== (Ex = this.props.blockFlags[xx]) && void 0 !== Ex ? Ex : 0) & jx.C.Fluid)
      }
      canPlaceOverBlockId(xx) {
        var Ex;
        return 0 !== ((null !== (Ex = this.props.blockFlags[xx]) && void 0 !== Ex ? Ex : 0) & jx.C.PlaceOver)
      }
      attachedTopOf(xx) {
        var Ex;
        return null !== (Ex = this.props.blockAttachedTops[xx]) && void 0 !== Ex ? Ex : 0
      }
      isDroplessBlockId(xx) {
        return (0, hv.dropsNothing)(xx)
      }
    }

    function VB(xx, Ex) {
      const Hx = new Map;
      return (Kx, rx) => {
        const vx = Ex.idOf(Kx),
          Bx = void 0 === vx ? null : (Kx => {
            let rx = Hx.get(Kx);
            if (void 0 === rx) {
              const vx = xx.queries.salvageRecipe(Kx),
                Bx = new DataView(xx.memory().buffer, xx.scratch(), vx),
                ox = [];
              for (let xx = 0; xx + jx.Jd.BYTES <= vx; xx += jx.Jd.BYTES) ox.push(Object.freeze({
                item: Ex.nameOfId(jx.Jd.item(Bx, xx)),
                amt: jx.Jd.amount(Bx, xx)
              }));
              rx = 0 === ox.length ? null : Object.freeze(ox), Hx.set(Kx, rx)
            }
            return rx
          })(vx);
        if (null === Bx || void 0 === rx) return Bx;
        const ox = rx <= 0 ? 1 : rx;
        return Bx.map((xx => {
          let {
            item: Ex,
            amt: Hx
          } = xx;
          return {
            item: Ex,
            amt: Hx * ox
          }
        }))
      }
    }
    var IB = Hx(40050),
      lB = Hx(37451),
      yB = Hx(37645),
      UB = Hx(11706),
      kB = Hx(40465),
      MB = Hx(41121),
      JB = Hx(53006);
    const eB = -1,
      mB = new Uint8Array(0),
      LB = new TextEncoder;

    function OB(xx) {
      if (null === xx) return null;
      const Ex = LB.encode(xx);
      return Ex.byteLength < Px.Rc ? Ex : Ex.subarray(0, Px.Rc - 1)
    }
    class WB {
      constructor(xx) {
        this.deps = xx, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = eB, this.keyframesSettled = !1, this.reloadFrom = eB
      }
      reloadKeyframes() {
        var xx, Ex;
        this.keyframesVersion = eB, this.reloadFrom = null !== (xx = null === (Ex = this.view()) || void 0 === Ex ? void 0 : Ex.version) && void 0 !== xx ? xx : eB
      }
      setPlayback(xx) {
        const Ex = 1 === this.deps.core.Mxx(xx);
        return Ex && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = eB, this.reloadFrom = eB), Ex
      }
      async open(xx, Ex) {
        const Hx = await this.deps.replay.open(xx, Ex);
        return "opening" === Hx && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Hx
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(xx)), Ex)
      }
      setSpeed(xx) {
        this.deps.replay.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.replay.setCameraMode(JB.d.indexOf(xx))
      }
      view() {
        var xx;
        const Ex = jx.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Ex) return this.lastView = null, null;
        const Hx = new DataView(this.deps.buffer(), Ex, jx.Bd.BYTES),
          Kx = jx.Bd.version(Hx, 0),
          rx = this.lastView;
        if (null !== rx && rx.version === Kx) return rx;
        const vx = jx.Bd.markIn(Hx, 0),
          Bx = {
            version: Kx,
            state: jx.Bd.state(Hx, 0),
            cameraMode: null !== (xx = JB.d[jx.Bd.cameraMode(Hx, 0)]) && void 0 !== xx ? xx : "recording",
            zp: jx.Bd.zp(Hx, 0),
            totalTicks: jx.Bd.totalTicks(Hx, 0),
            speed: jx.Bd.speed(Hx, 0),
            mark: vx === jx.Ad ? null : {
              inTick: vx,
              outTick: jx.Bd.markOut(Hx, 0)
            },
            editVersion: jx.Bd.editVersion(Hx, 0)
          };
        return this.lastView = Bx, Bx
      }
      keyframes() {
        const xx = this.view();
        if (null === xx) return [];
        xx.version !== this.reloadFrom && (this.reloadFrom = eB);
        const Ex = this.reloadFrom === eB && xx.state !== Px.xd.Cropping && xx.state !== Px.xd.None,
          Hx = Ex ? xx.editVersion : xx.version;
        if (Hx === this.keyframesVersion && Ex === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Kx
        } = this.deps, rx = Kx.Axx(), vx = Kx.Ch(), Bx = [];
        if (0 !== vx && rx > 0) {
          const xx = new DataView(this.deps.buffer(), vx, rx * Px.Dc);
          for (let Ex = 0; Ex < rx; Ex++) {
            const Hx = Ex * Px.Dc,
              Kx = Ex => xx.getFloat64(Hx + Ex, !0);
            Bx.push({
              zp: xx.getUint32(Hx + Px.Nc, !0),
              position: [Kx(Px.Kc), Kx(Px.Kc + 8), Kx(Px.Kc + 16)],
              direction: [Kx(Px.Hc), Kx(Px.Hc + 8), Kx(Px.Hc + 16)],
              easing: [Kx(Px.Ic), Kx(Px.Ic + 8), Kx(Px.Ic + 16), Kx(Px.Ic + 24)]
            })
          }
        }
        return this.keyframesVersion = Hx, this.keyframesSettled = Ex, this.lastKeyframes = Bx, Bx
      }
      addKeyframe() {
        const xx = this.deps.apiView(),
          Ex = [jx.y.eye(xx, 0, 0), jx.y.eye(xx, 0, 1), jx.y.eye(xx, 0, 2)];
        return this.deps.replay.addKeyframe(Ex, function(xx, Ex) {
          const Hx = Math.cos(Ex);
          return [Hx * Math.sin(xx), -Math.sin(Ex), Hx * Math.cos(xx)]
        }(jx.y.heading(xx, 0), jx.y.pitch(xx, 0)))
      }
      setKeyframe(xx) {
        return this.deps.replay.setKeyframe(xx.zp, Float64Array.from([...xx.position, ...xx.direction, ...xx.easing]))
      }
      moveKeyframe(xx, Ex) {
        return this.deps.replay.moveKeyframe(xx, Ex)
      }
      deleteKeyframes(xx, Ex) {
        return this.deps.replay.deleteKeyframes(xx, Ex)
      }
      setMark(xx) {
        var Ex, Hx;
        return this.deps.replay.setMark(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.inTick) && void 0 !== Ex ? Ex : -1, null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.outTick) && void 0 !== Hx ? Hx : -1)
      }
      crop(xx, Ex) {
        const Hx = this.deps.replay.crop(xx, Ex);
        return Hx && this.reloadKeyframes(), Hx
      }
      save(xx) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(xx)
      }
      recorderControl(xx) {
        this.deps.recorder.control(xx)
      }
      recorderPrefs(xx, Ex) {
        this.deps.recorder.prefs(xx, Ex)
      }
      recorderOption(xx, Ex) {
        const Hx = this.deps.cmd();
        return null !== Hx && (0, jx.rf)(Hx, 0, xx, null === Ex ? mB : LB.encode(Ex))
      }
      recordFlyingText(xx, Ex, Hx, Kx) {
        const rx = this.deps.cmd(),
          vx = Math.max(0, Math.min(4294967295, Math.round(Kx)));
        return null !== rx && (0, jx.mf)(rx, 0, Ex, Hx, vx, LB.encode(xx))
      }
      recordPlayerKilled(xx, Ex, Hx, Kx) {
        const rx = this.deps.cmd();
        return null !== rx && (0, jx.tf)(rx, 0, xx, Ex, Math.max(0, Hx), LB.encode(Kx))
      }
      recordKillfeed(xx, Ex, Hx) {
        var Kx, rx;
        const vx = this.deps.cmd(),
          Bx = function(xx) {
            const Ex = xx.reduce(((xx, Ex) => {
                var Hx;
                return xx + Kv.yb + (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.byteLength) && void 0 !== Hx ? Hx : 0)
              }), 0),
              Hx = new Uint8Array(Ex),
              Kx = new DataView(Hx.buffer);
            let rx = 0;
            for (const Bx of xx) {
              var vx;
              Kx.setUint16(rx, null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx.byteLength) && void 0 !== vx ? vx : Px.Rc, !0), rx += Kv.yb, null !== Bx && (Hx.set(Bx, rx), rx += Bx.byteLength)
            }
            return Hx
          }([OB(xx.name), OB(xx.colour), OB(Ex.name), OB(Ex.colour), OB(Hx)]);
        return null !== vx && (0, jx.pf)(vx, 0, null !== (Kx = xx.id) && void 0 !== Kx ? Kx : jx.Vc, null !== (rx = Ex.id) && void 0 !== rx ? rx : jx.Vc, Bx)
      }
      recorderSession(xx, Ex) {
        this.deps.recorder.session({
          session: Ex,
          lobbyType: xx.lobbyType,
          game: xx.gameNameWithVariation,
          lobby: xx.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.uxx()
      }
      filePartDone(xx, Ex) {
        this.deps.recorder.filePartDone(xx, Ex)
      }
      fileDone(xx) {
        this.deps.recorder.fileDone(xx)
      }
    }
    const iB = -2147483648;
    class zB {
      constructor(xx) {
        var Ex;
        this.deps = xx, this.state = pv.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Ex = xx.now) && void 0 !== Ex ? Ex : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var xx, Ex, Hx;
        return null === (xx = null === (Ex = (Hx = this.deps).live) || void 0 === Ex ? void 0 : Ex.call(Hx)) || void 0 === xx || xx
      }
      activated(xx) {
        var Ex, Hx;
        this.live && (this.viewerShown(!0 === (null === (Ex = (Hx = this.deps).viewerOpen) || void 0 === Ex ? void 0 : Ex.call(Hx))), this.deps.client.recorderSession(xx, (0, JB.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var xx, Ex;
        this.live && (this.state.recording || !0 !== (null === (xx = (Ex = this.deps).viewerOpen) || void 0 === xx ? void 0 : xx.call(Ex))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Px.dd.ToggleRecording)) : this.deps.notify(UB.e.appCantSave) : this.deps.notify(UB.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Px.dd.SaveClip) : this.deps.notify(UB.e.appCantSave) : this.deps.notify(UB.e.clippingNotOn)
      }
      viewerShown(xx) {
        this.live && this.deps.client.recorderControl(xx ? Px.dd.ViewerOpened : Px.dd.ViewerClosed)
      }
      setPrefs(xx, Ex) {
        if (this.live) {
          const Hx = xx && this.deps.canDownload();
          Hx && this.releaseOptions(), this.deps.client.recorderPrefs(Hx, Ex)
        }
      }
      setAllOptions(xx) {
        var Ex;
        this.live && (null === (Ex = this.heldOptions) || void 0 === Ex || Ex.clear(), xx.forEach(((xx, Ex) => {
          this.sendOption(Ex, xx)
        })))
      }
      setOption(xx, Ex) {
        this.live && (this.heldOptions ? this.heldOptions.set(xx, Ex) : this.sendOption(xx, Ex))
      }
      releaseOptions() {
        const xx = this.heldOptions;
        if (xx) {
          this.heldOptions = null;
          for (const [Ex, Hx] of xx) this.sendOption(Ex, Hx)
        }
      }
      sendOption(xx, Ex) {
        var Hx;
        this.deps.client.recorderOption(xx, void 0 === Ex || null === Ex ? null : null !== (Hx = JSON.stringify(Ex)) && void 0 !== Hx ? Hx : null)
      }
      recordFlyingText(xx, Ex, Hx, Kx) {
        this.live && this.deps.client.recordFlyingText(xx, Ex, Hx, Kx)
      }
      recordPlayerKilled(xx, Ex, Hx, Kx) {
        this.live && this.deps.client.recordPlayerKilled(xx, Ex, Hx, Kx)
      }
      recordKillfeed(xx, Ex, Hx) {
        this.live && this.deps.client.recordKillfeed(xx, Ex, Hx)
      }
      zp() {
        let xx = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, xx = {
            ...xx,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Ex = Math.floor((this.now() - this.recordingSince) / 1e3);
          Ex !== xx.seconds && (xx = {
            ...xx,
            seconds: Ex
          })
        }
        this.set(xx)
      }
      onEvent(xx) {
        var Ex, Hx;
        const {
          notify: Kx
        } = this.deps, rx = UB.e;
        switch (xx.what) {
          case Px.ad.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Kx(rx.recordingStarted);
            break;
          case Px.ad.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Kx(rx.recordingStopped), this.saveState(Px.qd.Recording, "saving");
            break;
          case Px.ad.RecordingDiscarded:
            this.stopRecording(), Kx(rx.recordingDiscarded);
            break;
          case Px.ad.RecordingTurnedOff:
            this.stopRecording(), Kx(rx.recordingTurnedOff);
            break;
          case Px.ad.LimitReached:
            this.deps.canDownload() && Kx(rx.limitReached);
            break;
          case Px.ad.ClipSaved:
            this.saveState(Px.qd.Clip, "saving");
            break;
          case Px.ad.ClipEmpty:
            Kx(rx.clipEmpty);
            break;
          case Px.ad.ClippingNotOn:
            Kx(rx.clippingNotOn);
            break;
          case Px.ad.Disallowed:
            Kx(rx.disallowed);
            break;
          case Px.ad.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Px.ad.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Px.ad.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Px.ad.SaveBusy:
            null === (Ex = (Hx = this.deps).onSaveState) || void 0 === Ex || Ex.call(Hx, xx.kind, "busy"), Kx(rx.saveBusy);
            break;
          case Px.ad.CloseViewerFirst:
            Kx(rx.closeViewerFirst)
        }
      }
      fileReady(xx, Ex) {
        if (!this.deps.canDownload()) return this.saveState(xx, "failed"), void this.deps.notify(UB.e.appCantSave);
        this.deps.download(Ex), this.saveState(xx, "done"), this.deps.notify(xx === Px.qd.Clip ? UB.e.clipSaved : UB.e.recordingSaved)
      }
      failed(xx) {
        this.saveState(xx, "failed"), this.deps.notify(xx === Px.qd.Clip ? UB.e.clipFailed : UB.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(pv.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(xx, Ex) {
        var Hx, Kx;
        null === (Hx = (Kx = this.deps).onSaveState) || void 0 === Hx || Hx.call(Kx, xx, Ex)
      }
      set(xx) {
        xx !== this.state && (this.state = xx, this.deps.onState(xx))
      }
    }
    const NB = new TextDecoder;

    function CB(xx, Ex, Hx, Kx) {
      const rx = [];
      for (let vx = 0; vx < Kx; vx++) {
        if (Ex + Kv.yb > Hx) return null;
        const Kx = xx.getUint16(Ex, !0);
        if (Ex += Kv.yb, Kx !== Px.Rc) {
          if (Ex + Kx > Hx) return null;
          rx.push(NB.decode(new Uint8Array(xx.buffer, xx.byteOffset + Ex, Kx))), Ex += Kx
        } else rx.push(null)
      }
      return Ex === Hx ? rx : null
    }

    function sB(xx, Ex) {
      let Hx = new DataView(new ArrayBuffer(0)),
        Kx = !0;
      const rx = {
        replayFailed: (Ex, Hx, Kx) => {
          xx.replayFailed({
            reason: Ex,
            code: Hx,
            version: Kx
          })
        },
        replayOption: (Ex, rx, vx, Bx) => {
          const ox = function(xx, Ex, Hx, Kx) {
            switch (Ex) {
              case Px.sd.Cleared:
                return 0 === Kx ? null : void 0;
              case Px.sd.Text:
                return NB.decode(new Uint8Array(xx.buffer, xx.byteOffset + Hx, Kx));
              case Px.sd.Int:
                return Kx === Int32Array.BYTES_PER_ELEMENT ? xx.getInt32(Hx, !0) : void 0;
              case Px.sd.Double:
                return Kx === Float64Array.BYTES_PER_ELEMENT ? xx.getFloat64(Hx, !0) : void 0;
              default:
                return
            }
          }(Hx, rx, vx, Bx);
          void 0 !== ox ? xx.replayOption({
            key: Ex,
            value: ox
          }) : Kx = !1
        },
        replayUiEvent: (Ex, rx, vx, Bx, ox, fx) => {
          const cx = function(xx, Ex, Hx, Kx, rx, vx, Bx) {
            const ox = vx + Bx;
            switch (Ex) {
              case Px.td.FlyingText: {
                const Bx = CB(xx, vx, ox, 1);
                return null !== Bx && null !== Bx[0] ? {
                  what: Ex,
                  Qx: Hx,
                  bx: Kx,
                  angle: rx,
                  contentJson: Bx[0]
                } : null
              }
              case Px.td.PlayerKilled: {
                const Kx = CB(xx, vx, ox, 3);
                return Kx ? {
                  what: Ex,
                  killstreak: Hx,
                  dead: Kx[0],
                  killer: Kx[1],
                  withItem: Kx[2]
                } : null
              }
              case Px.td.Killfeed: {
                const Hx = CB(xx, vx, ox, 7);
                return Hx ? {
                  what: Ex,
                  killerId: Hx[0],
                  killerName: Hx[1],
                  killerColour: Hx[2],
                  victimId: Hx[3],
                  victimName: Hx[4],
                  victimColour: Hx[5],
                  withItem: Hx[6]
                } : null
              }
              default:
                return null
            }
          }(Hx, Ex, rx, vx, Bx, ox, fx);
          null !== cx ? xx.replayUiEvent(cx) : Kx = !1
        },
        replayFilePart: (Hx, rx, vx, Bx) => {
          const ox = Ex();
          vx + Bx > ox.byteLength ? Kx = !1 : xx.filePart(Hx, rx, new Uint8Array(ox, vx, Bx).slice())
        },
        replayFileReady: (Ex, Hx, Kx, rx) => {
          xx.fileReady({
            save: Ex,
            kind: Hx,
            parts: Kx,
            bytes: rx
          })
        },
        recorderEvent: (Ex, Hx, Kx) => {
          xx.recorderEvent({
            what: Ex,
            kind: Hx,
            save: Kx
          })
        },
        replayOpened: (Ex, Kx, rx) => {
          xx.replayOpened(NB.decode(new Uint8Array(Hx.buffer, Hx.byteOffset + Kx, rx)))
        }
      };
      return (xx, Ex, vx, Bx) => !(xx < Px.bb.ReplayFailed || xx > Px.bb.RecorderEvent) && (Hx = Ex, Kx = !0, (0, jx.Xd)(xx, Ex, vx, Bx, rx) && Kx)
    }

    function xo(xx) {
      let Ex = null;
      const Hx = sB(xx, (() => {
        if (null === Ex) throw new Error("a recorder event read outside recorderEventReader's call");
        return Ex.buffer
      }));
      return (xx, Kx) => {
        Ex = Kx;
        try {
          ! function(xx, Ex) {
            const Hx = xx.slice(),
              Kx = new DataView(Hx.buffer);
            for (let rx = 0; rx < Hx.byteLength;) {
              if (rx + Px.Z > Hx.byteLength) throw new Error(`the recorder module's events end mid-head at ${rx}`);
              const xx = Kx.getUint32(rx, !0),
                vx = 65535 & xx,
                Bx = xx >>> 16,
                ox = rx + Px.Z;
              if (ox + Bx > Hx.byteLength || !Ex(vx, Kx, ox, Bx)) throw new Error(`the recorder module wrote a malformed event ${vx} (${Bx} bytes) at ${rx}`);
              rx = ox + (0, Px.Ie)(Bx)
            }
          }(xx, Hx)
        } finally {
          Ex = null
        }
      }
    }
    class Eo {
      constructor(xx, Ex) {
        this.acks = xx, this.handlers = Ex, this.parts = new Map
      }
      onPart(xx, Ex, Hx) {
        let Kx = this.parts.get(xx);
        Kx || (Kx = [], this.parts.set(xx, Kx)), Kx[Ex] = Hx, this.acks.filePartDone(xx, Ex)
      }
      onReady(xx) {
        var Ex;
        const Hx = null !== (Ex = this.parts.get(xx.save)) && void 0 !== Ex ? Ex : [];
        this.parts.delete(xx.save);
        const Kx = function(xx, Ex, Hx) {
          if (xx.length !== Ex) return null;
          let Kx = 0;
          for (let Bx = 0; Bx < Ex; Bx++) {
            if (void 0 === xx[Bx]) return null;
            Kx += xx[Bx].byteLength
          }
          if (Kx !== Hx) return null;
          if (1 === Ex) return xx[0];
          const rx = new Uint8Array(Hx);
          let vx = 0;
          for (const Bx of xx) rx.set(Bx, vx), vx += Bx.byteLength;
          return rx
        }(Hx, xx.parts, xx.bytes);
        this.acks.fileDone(xx.save), null === Kx ? this.handlers.fileIncomplete(xx.save, xx.kind) : this.handlers.fileReady(xx.save, xx.kind, Kx)
      }
      onDiscarded(xx) {
        this.parts.delete(xx)
      }
    }

    function Ho() {
      return Hx.e(83).then((() => Hx(64e3)))
    }
    class Ko {
      constructor(xx) {
        var Ex;
        this.deps = xx, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Hx
        } = xx;
        this.recorder = new zB({
          client: Hx,
          live: () => {
            var xx;
            return !0 !== (null === (xx = this.viewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          viewerOpen: xx.viewerOpen,
          notify: xx.notify,
          download: Ex => {
            var Hx;
            null === (Hx = xx.download) || void 0 === Hx || Hx.call(xx, Ex)
          },
          canDownload: null !== (Ex = xx.canDownload) && void 0 !== Ex ? Ex : () => !0,
          onState: xx.onRecorderState,
          onSaveState: xx.onSaveState
        }), this.parts = new Eo(Hx, {
          fileReady: (xx, Ex, Hx) => {
            var Kx;
            Ex === Px.qd.Edited ? null === (Kx = this.viewer) || void 0 === Kx || Kx.saveDone(Hx) : this.recorder.fileReady(Ex, Hx)
          },
          fileIncomplete: (xx, Ex) => {
            this.saveFailed(Ex)
          }
        });
        const Kx = {
          replayFailed: xx => {
            var Ex;
            null === (Ex = this.viewer) || void 0 === Ex || Ex.onFailed(xx)
          },
          replayOption: Ex => {
            var Hx;
            null === (Hx = xx.onReplayOption) || void 0 === Hx || Hx.call(xx, Ex)
          },
          replayUiEvent: Ex => {
            var Hx;
            null === (Hx = xx.onReplayUiEvent) || void 0 === Hx || Hx.call(xx, Ex)
          },
          filePart: (xx, Ex, Hx) => {
            this.parts.onPart(xx, Ex, Hx)
          },
          fileReady: xx => {
            this.parts.onReady(xx)
          },
          replayOpened: Ex => {
            var Hx;
            null === (Hx = xx.onReplayOpened) || void 0 === Hx || Hx.call(xx, Ex)
          },
          recorderEvent: xx => {
            var Ex;
            switch (xx.what) {
              case Px.ad.FileDiscarded:
                this.parts.onDiscarded(xx.save);
                break;
              case Px.ad.SaveFailed:
                this.saveFailed(xx.kind);
                break;
              case Px.ad.SaveBusy:
                if (null !== (Ex = this.viewer) && void 0 !== Ex && Ex.savePending) {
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
        this.sink = function(xx, Ex) {
          return {
            onReplayEvent: sB(xx, Ex)
          }
        }(Kx, xx.buffer), this.recorderEvents = xo(Kx)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var xx;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (xx = this.deps.loadViewer) && void 0 !== xx ? xx : Ho)().catch((xx => {
          throw this.viewerChunk = null, xx
        })), this.viewerChunk.then((xx => (this.viewer ??= new xx.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var xx, Ex;
            null === (xx = (Ex = this.deps).onViewerChange) || void 0 === xx || xx.call(Ex)
          }
        }), this.viewer))))
      }
      activated(xx) {
        this.recorder.activated(xx)
      }
      afterFrame(xx) {
        try {
          xx > 0 && this.recorder.zp()
        } finally {
          var Ex;
          null === (Ex = this.viewer) || void 0 === Ex || Ex.afterFrame()
        }
      }
      end() {
        var xx;
        null === (xx = this.viewer) || void 0 === xx || xx.end()
      }
      saveFailed(xx) {
        var Ex;
        xx === Px.qd.Edited ? null === (Ex = this.viewer) || void 0 === Ex || Ex.saveFailed(!1) : this.recorder.failed(xx)
      }
    }
    var ro = Hx(42103),
      vo = Hx(42115),
      Bo = Hx(7160),
      oo = Hx(42290);
    class fo {
      constructor(xx) {
        this.deps = xx, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(xx, Ex) {
        if (!this.deps.live() || 0 === xx && 0 === Ex) return;
        const Hx = (0, uH.o)(0, performance.now()),
          Kx = this.deps.dragScale();
        (0, oo.j)((() => {
          (0, uH.r)(Px.Bb.MouseDown, 0, 0, 0, Hx), (0, uH.r)(Px.Bb.MouseMove, 0, xx * Kx, Ex * Kx, 0), (0, uH.r)(Px.Bb.MouseUp, 0, 0, 0, Hx)
        }))
      }
      move(xx) {
        var Ex, Hx;
        this.analogue[0] = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.x) && void 0 !== Ex ? Ex : 0, this.analogue[1] = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.y) && void 0 !== Hx ? Hx : 0, this.send()
      }
      holdVertical(xx, Ex) {
        const Hx = "freeCamUp" === xx ? jx.Vb.Up : jx.Vb.Down;
        this.keys = Ex ? this.keys | Hx : this.keys & ~Hx, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const xx = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== xx && !(0, jx.se)(xx, 0, this.analogue, this.keys)
      }
    }
    var co = Hx(6044),
      To = Hx(1118),
      po = Hx(917),
      ho = Hx(113),
      Po = Hx(11742),
      Zo = Hx(37395),
      jo = Hx(1083),
      Yo = Hx(11598),
      So = Hx(5356);

    function Go() {
      const xx = Kx.d.get("clientEscMenuOptions"),
        Ex = (0, To.s)(xx);
      return {
        mouse: (0, ho.isMobile)() ? Ex : xx.mouseSensitivity,
        touch: Ex,
        fovPercent: (0, To.m)(xx)
      }
    }

    function uo() {
      const xx = (0, Po.b)(),
        Ex = Go().mouse;
      return Ex > 0 ? xx / Ex : 1
    }

    function ao(xx) {
      const Ex = () => {
        xx.setSoundPrefs(Kx.d.get("soundVolume"), Kx.d.get("soundOnFromAd"))
      };
      let Hx = null;
      const rx = () => {
        const {
          showFog: Ex,
          enableLighting: rx,
          fogChunkDistance: vx,
          chunkFadeIn: Bx
        } = Kx.d.get("clientEscMenuOptions"), ox = {
          showFog: Ex,
          lighting: rx,
          fogChunks: vx,
          chunkFade: Bx,
          cellLight: (0, co.n)("cellLight") ? (0, co.n)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Hx && (0, Px.ue)(Hx) === (0, Px.ue)(ox) && Hx.fogChunks === vx || (Hx = ox, xx.setEnvPrefs(Hx))
      };
      let Bx = null;
      const fx = () => {
        const Ex = function() {
          const xx = Kx.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Kx.d.get("areNametagsHidden"),
            crouchToggle: xx.crouchIsToggle,
            bhopDisabled: xx.disableBunnyHopping,
            disableBobbing: xx.disableBobbing,
            ezTowering: xx.ezTowering ? (0, po.h)() : null,
            ezBridging: xx.ezBridging,
            showChunkBorders: xx.showChunkBorders,
            touchWalk: !(0, Yo.d)(),
            edgeGuard: xx.touchEdgeGuard,
            edgeGuardLong: (0, jo.c)(),
            nametagCutDistance: (0, Zo.h)(),
            plainOthers: (0, So.k)()
          }
        }();
        (0, vx.Id)(Bx, Ex) || (Bx = Ex, xx.setUiPrefs(Ex))
      };
      let cx = null;
      const Tx = () => {
        const Ex = Go();
        (0, vx.Id)(cx, Ex) || (cx = Ex, xx.setLookPrefs(Ex))
      };
      Ex(), rx(), fx(), Tx();
      const px = [(0, ox.p)("appManagerUpdated|soundVolume", Ex), (0, ox.p)("appManagerUpdated|soundOnFromAd", Ex), (0, ox.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        rx(), fx(), Tx()
      })), (0, ox.p)(Yo.b, fx), (0, ox.p)("appManagerUpdated|enabledDebugFeatures", rx), (0, ox.p)("appManagerUpdated|areNametagsHidden", fx), (0, ox.p)("appManagerUpdated|showDistantNametags", fx), (0, To.w)(Tx)];
      return () => {
        for (const xx of px) xx()
      }
    }
    var Ro = Hx(42263),
      to = Hx(42265);
    var Ao = (0, to.d)("lend"),
      bo = (0, to.d)("starting"),
      Qo = (0, to.d)("generation"),
      no = (0, to.d)("end");
    class wo {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, no, {
          value: Do
        }), Object.defineProperty(this, Ao, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bo, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Qo, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Ro.c)(this, Ao)[Ao] || (0, Ro.c)(this, bo)[bo]
      }
      async start(xx) {
        if (this.active) return "busy";
        const Ex = (0, Ro.c)(this, Qo)[Qo];
        (0, Ro.c)(this, bo)[bo] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Ro.c)(this, bo)[bo] = !1
        }
        if (Ex !== (0, Ro.c)(this, Qo)[Qo]) return "refused";
        const Hx = this.deps.beginSave();
        if (!Hx) return "refused";
        const Kx = Number(BigInt.asUintN(32, xx)),
          rx = Number(BigInt.asUintN(32, xx >> 32n));
        let vx = "refused";
        return this.deps.recorderCall(((xx, Ex) => {
          const Bx = Hx.editState,
            ox = xx.stage(Bx.length);
          0 !== ox ? (new Uint8Array(Ex.buffer, ox, Bx.length).set(Bx), xx.VEx(Hx.headLen, Kx, rx) && (vx = "sealing")) : vx = "tooLarge"
        }), !0), "sealing" !== vx ? (Hx.end(), vx) : ((0, Ro.c)(this, Ao)[Ao] = Hx, "sealing")
      }
      beforeRecorderStep() {
        const xx = (0, Ro.c)(this, Ao)[Ao];
        if (!xx) return null;
        let Ex = -1,
          Hx = 0;
        if (!this.deps.recorderCall((xx => {
            Ex = xx.IEx(), Ex > 0 && (Hx = xx.lEx())
          }))) return (0, Ro.c)(this, no)[no](xx, "stopped");
        if (Ex < 0) return (0, Ro.c)(this, no)[no](xx, "read");
        if (0 === Ex) return null;
        const Kx = xx.head(Hx, Ex);
        let rx = !1;
        if (Kx && this.deps.recorderCall(((xx, Hx) => {
            const vx = xx.stage(Ex);
            0 !== vx && (new Uint8Array(Hx.buffer, vx, Ex).set(Kx), rx = !0)
          }), !0), rx) return null;
        const vx = xx.givenUp();
        this.deps.recorderCall((xx => {
          xx.yEx()
        }));
        const Bx = (0, Ro.c)(this, no)[no](xx, vx ? "givenUp" : "stopped");
        return vx && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Bx
      }
      stop() {
        (0, Ro.c)(this, Qo)[Qo]++;
        const xx = (0, Ro.c)(this, Ao)[Ao];
        xx && (this.deps.recorderCall((xx => {
          xx.yEx()
        })), (0, Ro.c)(this, no)[no](xx, "stopped"))
      }
    }

    function Do(xx, Ex) {
      return (0, Ro.c)(this, Ao)[Ao] = null, xx.end(), Ex
    }

    function Fo(xx, Ex) {
      const Hx = new Uint8Array(4),
        Kx = new DataView(Hx.buffer);
      return Kx.setUint8(0, xx ? 1 : 0), Kx.setUint16(2, Math.max(0, Math.min(65535, Math.round(Ex))), !0), Hx
    }

    function Xo(xx, Ex) {
      return xx > function(xx) {
        return 16777216 + 314572.8 * Math.max(0, xx)
      }(Ex) + 33554432
    }
    let qo = null;

    function go(xx) {
      return qo ??= async function(xx) {
        const Ex = xx.loadInFlight();
        Ex && await Ex.catch((() => {}));
        if (xx.trapped()) return "trapped";
        if (xx.busy() || !Xo(xx.memoryBytes(), xx.clipSeconds())) return "Ap";
        xx.unload();
        let Hx = !1;
        try {
          Hx = await xx.load()
        } catch {
          Hx = !1
        }
        if (!Hx) return xx.trapped() ? "trapped" : xx.hP() ? "hP" : "failed";
        return "recycled"
      }(xx).finally((() => {
        qo = null
      })), qo
    }
    const Vo = "Replay recording couldn't load, so try again.",
      Io = "Replay recording stopped working, so reload the page to record replays again.",
      yo = new Set([Px.dd.ToggleRecording, Px.dd.SaveClip]);
    var Uo = (0, to.d)("bindings"),
      ko = (0, to.d)("module"),
      Mo = (0, to.d)("memory"),
      Jo = (0, to.d)("trapped"),
      eo = (0, to.d)("hP"),
      mo = (0, to.d)("recycleDue"),
      Lo = (0, to.d)("loading"),
      Oo = (0, to.d)("generation"),
      Wo = (0, to.d)("viewDrawn"),
      io = (0, to.d)("clip"),
      zo = (0, to.d)("session"),
      No = (0, to.d)("control"),
      Co = (0, to.d)("deferred"),
      so = (0, to.d)("coreU8"),
      xf = (0, to.d)("coreU32"),
      Ef = (0, to.d)("moduleU8"),
      Hf = (0, to.d)("edited"),
      Kf = (0, to.d)("sendSession"),
      rf = (0, to.d)("checkNotInEvents"),
      vf = (0, to.d)("clipping"),
      Bf = (0, to.d)("busy"),
      of = (0, to.d)("use"),
      ff = (0, to.d)("ensureLoaded"),
      Tf = (0, to.d)("loadOnce"),
      pf = (0, to.d)("recycleAfterStep"),
      hf = (0, to.d)("settleRecycle"),
      Pf = (0, to.d)("load"),
      Zf = (0, to.d)("attach"),
      jf = (0, to.d)("resendHeld"),
      Yf = (0, to.d)("recycle"),
      Sf = (0, to.d)("send"),
      df = (0, to.d)("unload"),
      Gf = (0, to.d)("dropModule"),
      uf = (0, to.d)("coreBytes"),
      af = (0, to.d)("coreWords"),
      Rf = (0, to.d)("moduleBytes"),
      tf = (0, to.d)("loadFailed"),
      Af = (0, to.d)("call"),
      bf = (0, to.d)("guard"),
      Qf = (0, to.d)("trapOn");
    class nf {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, Qf, {
          value: sf
        }), Object.defineProperty(this, bf, {
          value: Cf
        }), Object.defineProperty(this, Af, {
          value: Nf
        }), Object.defineProperty(this, tf, {
          value: zf
        }), Object.defineProperty(this, Rf, {
          value: Wf
        }), Object.defineProperty(this, af, {
          value: Of
        }), Object.defineProperty(this, uf, {
          value: Lf
        }), Object.defineProperty(this, Gf, {
          value: mf
        }), Object.defineProperty(this, df, {
          value: ef
        }), Object.defineProperty(this, Sf, {
          value: Jf
        }), Object.defineProperty(this, Yf, {
          value: Mf
        }), Object.defineProperty(this, jf, {
          value: kf
        }), Object.defineProperty(this, Zf, {
          value: Uf
        }), Object.defineProperty(this, Pf, {
          value: yf
        }), Object.defineProperty(this, hf, {
          value: lf
        }), Object.defineProperty(this, pf, {
          value: If
        }), Object.defineProperty(this, Tf, {
          value: Vf
        }), Object.defineProperty(this, ff, {
          value: gf
        }), Object.defineProperty(this, of, {
          value: qf
        }), Object.defineProperty(this, Bf, {
          value: Xf
        }), Object.defineProperty(this, vf, {
          value: Ff
        }), Object.defineProperty(this, rf, {
          value: Df
        }), Object.defineProperty(this, Kf, {
          value: wf
        }), Object.defineProperty(this, Uo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ko, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Mo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jo, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eo, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Oo, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Wo, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, io, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zo, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, No, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Co, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, so, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ef, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hf, {
          writable: !0,
          value: void 0
        }), (0, Ro.c)(this, Hf)[Hf] = new wo({
          ensureLoaded: () => (0, Ro.c)(this, ff)[ff](),
          recorderCall: (xx, Ex) => {
            Ex && (0, Ro.c)(this, rf)[rf]("an edited save's stage");
            const Hx = (0, Ro.c)(this, Af)[Af](((Ex, Hx) => (xx(Ex, Hx), !0)));
            return null !== Hx && void 0 !== Hx && Hx
          },
          beginSave: xx.beginSave,
          givenUp: xx.givenUp
        })
      }
      get active() {
        return null !== (0, Ro.c)(this, ko)[ko]
      }
      get trapped() {
        return (0, Ro.c)(this, Jo)[Jo]
      }
      get loading() {
        return null !== (0, Ro.c)(this, Lo)[Lo]
      }
      prefetch() {
        (0, Ro.c)(this, eo)[eo] || (0, Ro.c)(this, Jo)[Jo] || (0, Ro.c)(this, ko)[ko] || (0, Ro.c)(this, Lo)[Lo] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Ro.c)(this, Wo)[Wo] = !0, (0, Ro.c)(this, vf)[vf]() && (0, Ro.c)(this, of)[of]()
      }
      prefs(xx, Ex) {
        (0, Ro.c)(this, io)[io] = {
          on: xx,
          seconds: Ex
        }, (0, Ro.c)(this, Sf)[Sf](Px.Zc.Prefs, Fo(xx, Ex)), xx && (0, Ro.c)(this, Wo)[Wo] && (0, Ro.c)(this, of)[of]()
      }
      control(xx) {
        const Ex = function(xx) {
          return new Uint8Array([xx, 0, 0, 0])
        }(xx);
        if (yo.has(xx)) {
          if (!(0, Ro.c)(this, Jo)[Jo]) return (0, Ro.c)(this, ko)[ko] ? void(0, Ro.c)(this, Sf)[Sf](Px.Zc.Control, Ex) : ((0, Ro.c)(this, No)[No] = Ex, void(0, Ro.c)(this, of)[of]());
          this.deps.failed(Io)
        } else(0, Ro.c)(this, eo)[eo] || this.deps.coreCommand(Px.Zc.Control, Ex)
      }
      session(xx) {
        (0, Ro.c)(this, zo)[zo] = xx, (0, Ro.c)(this, Kf)[Kf](xx)
      }
      filePartDone(xx, Ex) {
        (0, Ro.c)(this, Sf)[Sf](Px.Zc.FilePartDone, function(xx, Ex) {
          const Hx = new Uint8Array(8),
            Kx = new DataView(Hx.buffer);
          return Kx.setUint32(0, xx, !0), Kx.setUint32(4, Ex, !0), Hx
        }(xx, Ex))
      }
      fileDone(xx) {
        return (0, Ro.c)(this, Sf)[Sf](Px.Zc.FileDone, function(xx) {
          const Ex = new Uint8Array(4);
          return new DataView(Ex.buffer).setUint32(0, xx, !0), Ex
        }(xx)), (0, Ro.c)(this, pf)[pf]()
      }
      saveEdited(xx) {
        return (0, Ro.c)(this, rf)[rf]("saveEdited"), (0, Ro.c)(this, Hf)[Hf].start(xx)
      }
      afterFrame() {
        if (!(0, Ro.c)(this, ko)[ko]) return;
        "read" === (0, Ro.c)(this, Hf)[Hf].beforeRecorderStep() && (0, Ro.c)(this, pf)[pf]();
        const xx = (0, Ro.c)(this, mo)[mo];
        (0, Ro.c)(this, mo)[mo] = null;
        const Ex = (0, Ro.c)(this, ko)[ko],
          Hx = (0, Ro.c)(this, Mo)[Mo];
        if (!Ex || !Hx) return void(null === xx || void 0 === xx || xx.resolve((0, Ro.c)(this, Jo)[Jo] ? "trapped" : "Ap"));
        const {
          core: Kx
        } = this.deps, rx = Kx.dxx(2);
        let vx, Bx, ox, fx, cx = 0,
          Tx = 0;
        if (0 !== rx) {
          var px, hx;
          const xx = (0, Ro.c)(this, af)[af]();
          cx = null !== (px = xx[rx >>> 2]) && void 0 !== px ? px : 0, Tx = null !== (hx = xx[1 + (rx >>> 2)]) && void 0 !== hx ? hx : 0
        }
        try {
          if (Tx > 0) {
            const xx = Ex.feed(Tx);
            0 !== xx && (0, Ro.c)(this, Rf)[Rf](Hx).set((0, Ro.c)(this, uf)[uf]().subarray(cx, cx + Tx), xx)
          }
          vx = Ex.step(), Bx = Ex.MEx(), ox = Ex.JEx(), fx = Ex.eEx()
        } catch (Px) {
          if (!(0, Ro.c)(this, Qf)[Qf](Px)) throw null === xx || void 0 === xx || xx.resolve("Ap"), Px;
          return void(null === xx || void 0 === xx || xx.resolve("trapped"))
        }
        if (vx > 0) {
          const xx = Kx.Yxx(2, vx);
          0 !== xx && (0, Ro.c)(this, uf)[uf]().set((0, Ro.c)(this, Rf)[Rf](Hx).subarray(Bx, Bx + vx), xx)
        }
        if (ox > 0) {
          (0, Ro.c)(this, Co)[Co] = [];
          try {
            this.deps.events(new Uint8Array(Hx.buffer, fx, ox), Hx)
          } catch (Px) {
            throw null === xx || void 0 === xx || xx.resolve("Ap"), Px
          } finally {
            const xx = (0, Ro.c)(this, Co)[Co];
            (0, Ro.c)(this, Co)[Co] = null;
            for (const [Ex, Hx] of xx)(0, Ro.c)(this, Sf)[Sf](Ex, Hx)
          }
        }
        if (!(0, Ro.c)(this, vf)[vf]() && !(0, Ro.c)(this, Bf)[Bf]()) return (0, Ro.c)(this, df)[df](), void(null === xx || void 0 === xx || xx.resolve("Ap"));
        null === xx || void 0 === xx || xx.resolve((0, Ro.c)(this, Yf)[Yf]())
      }
      dispose() {
        (0, Ro.c)(this, eo)[eo] = !0, (0, Ro.c)(this, df)[df]()
      }
    }

    function wf(xx) {
      (0, Ro.c)(this, Sf)[Sf](Px.Zc.Session, function(xx) {
        const Ex = new TextEncoder,
          Hx = Ex.encode(xx.game).subarray(0, 65535),
          Kx = Ex.encode(xx.lobby).subarray(0, 65535),
          rx = new Uint8Array(22 + Hx.length + 2 + Kx.length),
          vx = new DataView(rx.buffer);
        vx.setFloat64(0, xx.unixMs, !0), vx.setBigUint64(8, BigInt.asUintN(64, xx.session), !0), vx.setUint8(16, xx.lobbyType);
        let Bx = 20;
        for (const ox of [Hx, Kx]) vx.setUint16(Bx, ox.length, !0), rx.set(ox, Bx + 2), Bx += 2 + ox.length;
        return rx
      }({
        ...xx,
        unixMs: this.deps.unixNow()
      }))
    }

    function Df(xx) {
      false
    }

    function Ff() {
      var xx, Ex;
      return null !== (xx = null === (Ex = (0, Ro.c)(this, io)[io]) || void 0 === Ex ? void 0 : Ex.on) && void 0 !== xx && xx
    }

    function Xf() {
      const xx = (0, Ro.c)(this, ko)[ko];
      let Ex = !0;
      if (xx) try {
        Ex = xx.busy()
      } catch (Hx) {
        if (!(0, Ro.c)(this, Qf)[Qf](Hx)) throw Hx
      }
      return Ex || (0, Ro.c)(this, Hf)[Hf].active
    }
    async function qf() {
      !(0, Ro.c)(this, eo)[eo] && this.deps.allowed() ? await (0, Ro.c)(this, ff)[ff]() : (0, Ro.c)(this, No)[No] = null
    }

    function gf() {
      return (0, Ro.c)(this, Jo)[Jo] || (0, Ro.c)(this, eo)[eo] ? Promise.resolve(!1) : (0, Ro.c)(this, ko)[ko] ? Promise.resolve(!0) : ((0, Ro.c)(this, Lo)[Lo] ??= (0, Ro.c)(this, Tf)[Tf](), (0, Ro.c)(this, Lo)[Lo])
    }
    async function Vf() {
      let xx = !1;
      try {
        return xx = await (0, Ro.c)(this, Pf)[Pf](), xx
      } finally {
        xx || ((0, Ro.c)(this, No)[No] = null), (0, Ro.c)(this, Lo)[Lo] = null
      }
    }

    function If() {
      if (!(0, Ro.c)(this, ko)[ko]) return Promise.resolve((0, Ro.c)(this, Jo)[Jo] ? "trapped" : "Ap");
      if (!(0, Ro.c)(this, mo)[mo]) {
        let xx = () => {};
        const Ex = new Promise((Ex => {
          xx = Ex
        }));
        (0, Ro.c)(this, mo)[mo] = {
          promise: Ex,
          resolve: xx
        }
      }
      return (0, Ro.c)(this, mo)[mo].promise
    }

    function lf(xx) {
      const Ex = (0, Ro.c)(this, mo)[mo];
      (0, Ro.c)(this, mo)[mo] = null, null === Ex || void 0 === Ex || Ex.resolve(xx)
    }
    async function yf() {
      let xx = (0, Ro.c)(this, Uo)[Uo];
      if (!xx) {
        const Ex = (0, Ro.c)(this, Oo)[Oo];
        try {
          xx = await this.deps.load()
        } catch (Hx) {
          return Ex === (0, Ro.c)(this, Oo)[Oo] && await (0, Ro.c)(this, tf)[tf](Hx), !1
        }
        if (Ex !== (0, Ro.c)(this, Oo)[Oo]) return this.deps.unload(), !1;
        const Kx = xx,
          rx = (0, Ro.c)(this, bf)[bf]((() => Kx.bxx()));
        if (void 0 === rx) return !1;
        const vx = this.deps.core.Qxx();
        if (rx !== vx) return await (0, Ro.c)(this, tf)[tf](new Error(`recorder port version ${rx}, the core's ${vx}`)), !1;
        (0, Ro.c)(this, Uo)[Uo] = xx
      }
      const Ex = xx;
      try {
        if (!(0, Ro.c)(this, bf)[bf]((() => ((0, Ro.c)(this, ko)[ko] = new Ex.mEx, (0, Ro.c)(this, Mo)[Mo] = Ex.UEx(), !0)))) return !1;
        (0, Ro.c)(this, jf)[jf]();
        const xx = (0, Ro.c)(this, No)[No];
        return (0, Ro.c)(this, No)[No] = null, xx && (0, Ro.c)(this, Sf)[Sf](Px.Zc.Control, xx), (0, Ro.c)(this, Zf)[Zf]()
      } catch (Hx) {
        return (0, Ro.c)(this, df)[df](), await (0, Ro.c)(this, tf)[tf](Hx), !1
      }
    }

    function Uf() {
      return this.deps.core.Sxx(0), 1 === this.deps.core.Sxx(1) || ((0, Ro.c)(this, df)[df](), this.deps.failed(Vo), !1)
    }

    function kf() {
      (0, Ro.c)(this, io)[io] && (0, Ro.c)(this, Sf)[Sf](Px.Zc.Prefs, Fo((0, Ro.c)(this, io)[io].on, (0, Ro.c)(this, io)[io].seconds)), (0, Ro.c)(this, zo)[zo] && (0, Ro.c)(this, Kf)[Kf]((0, Ro.c)(this, zo)[zo])
    }

    function Mf() {
      return go({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var xx, Ex;
          return null !== (xx = null === (Ex = (0, Ro.c)(this, io)[io]) || void 0 === Ex ? void 0 : Ex.seconds) && void 0 !== xx ? xx : 0
        },
        trapped: () => (0, Ro.c)(this, Jo)[Jo],
        busy: () => (0, Ro.c)(this, Bf)[Bf](),
        loadInFlight: () => (0, Ro.c)(this, Lo)[Lo],
        hP: () => (0, Ro.c)(this, eo)[eo],
        unload: () => {
          (0, Ro.c)(this, df)[df]()
        },
        load: () => (0, Ro.c)(this, ff)[ff]()
      })
    }

    function Jf(xx, Ex) {
      (0, Ro.c)(this, Co)[Co] ? (0, Ro.c)(this, Co)[Co].push([xx, Ex]): (0, Ro.c)(this, Af)[Af](((Hx, Kx) => {
        const rx = Hx.kEx(Ex.length);
        0 !== rx && (new Uint8Array(Kx.buffer, rx, Ex.length).set(Ex), Hx.command(xx, Ex.length))
      }))
    }

    function ef() {
      (0, Ro.c)(this, Oo)[Oo]++, (0, Ro.c)(this, hf)[hf]("Ap"), (0, Ro.c)(this, Hf)[Hf].stop(), this.deps.core.Sxx(0), (0, Ro.c)(this, Gf)[Gf](), (0, Ro.c)(this, Jo)[Jo] || ((0, Ro.c)(this, Uo)[Uo] = null, this.deps.unload())
    }

    function mf() {
      (0, Ro.c)(this, Af)[Af]((xx => {
        xx.free()
      })), (0, Ro.c)(this, ko)[ko] = null, (0, Ro.c)(this, Mo)[Mo] = null, (0, Ro.c)(this, Ef)[Ef] = null
    }

    function Lf() {
      var xx;
      const Ex = this.deps.coreBuffer();
      return (null === (xx = (0, Ro.c)(this, so)[so]) || void 0 === xx ? void 0 : xx.buffer) !== Ex && ((0, Ro.c)(this, so)[so] = new Uint8Array(Ex)), (0, Ro.c)(this, so)[so]
    }

    function Of() {
      var xx;
      const Ex = this.deps.coreBuffer();
      return (null === (xx = (0, Ro.c)(this, xf)[xf]) || void 0 === xx ? void 0 : xx.buffer) !== Ex && ((0, Ro.c)(this, xf)[xf] = new Uint32Array(Ex, 0, Ex.byteLength >>> 2)), (0, Ro.c)(this, xf)[xf]
    }

    function Wf(xx) {
      var Ex;
      const Hx = xx.buffer;
      return (null === (Ex = (0, Ro.c)(this, Ef)[Ef]) || void 0 === Ex ? void 0 : Ex.buffer) !== Hx && ((0, Ro.c)(this, Ef)[Ef] = new Uint8Array(Hx)), (0, Ro.c)(this, Ef)[Ef]
    }
    async function zf(xx) {
      await this.deps.staleOr(xx, (() => {
        this.deps.failed(Vo)
      }))
    }

    function Nf(xx) {
      const Ex = (0, Ro.c)(this, ko)[ko],
        Hx = (0, Ro.c)(this, Mo)[Mo];
      if (Ex && Hx) return (0, Ro.c)(this, bf)[bf]((() => xx(Ex, Hx)))
    }

    function Cf(xx) {
      if (!(0, Ro.c)(this, Jo)[Jo]) try {
        return xx()
      } catch (Ex) {
        if (!(0, Ro.c)(this, Qf)[Qf](Ex)) throw Ex;
        return
      }
    }

    function sf(xx) {
      return xx instanceof WebAssembly.RuntimeError && ((0, Ro.c)(this, Jo)[Jo] = !0, (0, Ro.c)(this, ko)[ko] = null, (0, Ro.c)(this, Mo)[Mo] = null, (0, Ro.c)(this, Ef)[Ef] = null, (0, Ro.c)(this, Uo)[Uo] = null, (0, Ro.c)(this, No)[No] = null, (0, Ro.c)(this, hf)[hf]("trapped"), this.deps.core.Sxx(0), (0, Ro.c)(this, Hf)[Hf].stop(), this.deps.crash(this.deps.markTrapped(xx)), this.deps.failed(Io), !0)
    }
    var xc = Hx(53009);
    const Ec = new Map([
      ["skyblock", () => Hx.e(67).then((() => Hx(64163)))]
    ]);

    function Hc(xx) {
      const Ex = Ec.get(xx);
      return Ex ? Ex().then((() => {
        const Ex = (0, xc.d)(xx);
        if (!Ex) throw new Error(`${xx}'s replay hook module registered no hook`);
        return Ex
      })) : null
    }
    class Kc {
      constructor(xx) {
        this.deps = xx, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(xx) {
        if (this.pending.clear(), xx === this.game && null !== this.hook) return void(this.all = !0);
        const Ex = ++this.generation;
        this.game = xx, this.hook = null, this.all = !1;
        const Hx = this.deps.loadHook(xx);
        null === Hx || void 0 === Hx || Hx.then((xx => {
          Ex === this.generation && (this.hook = xx, this.all = !0)
        }), (xx => {
          Ex === this.generation && this.deps.onError(xx)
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
          hook: Ex
        } = this;
        if (null === Ex || !xx || !this.all && 0 === this.pending.size) return;
        const Hx = this.deps.cmd();
        if (null === Hx) return;
        const {
          api: Kx
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: xx,
            count: Ex
          } = ir(Kx, this.ids);
          this.ids = xx;
          for (let Hx = 0; Hx < Ex; Hx++) this.pending.set(xx[Hx], !0)
        }
        const rx = this.ids = zr(this.ids, this.pending.size);
        let vx = 0;
        for (const cx of this.pending.keys()) rx[vx++] = cx;
        const Bx = [],
          ox = Nr(Kx, rx, vx, ((xx, Ex) => {
            null !== Ex && Bx.push({
              serverId: xx,
              info: Ex,
              spawned: !0 === this.pending.get(xx)
            })
          }));
        if (ox) {
          this.pending.clear();
          for (const {
              serverId: xx,
              info: Kx,
              spawned: rx
            }
            of Bx) try {
            Ex(Kx, {
              setFacingTolerance: Ex => {
                null === Ex && rx || Sr(Hx, xx, Ex) || this.pending.set(xx, rx)
              }
            })
          } catch (fx) {
            this.deps.onError(fx)
          }
        }
      }
    }
    var rc = (0, to.d)("bindings"),
      vc = (0, to.d)("module"),
      Bc = (0, to.d)("memory"),
      oc = (0, to.d)("trapped"),
      fc = (0, to.d)("generation"),
      cc = (0, to.d)("loading"),
      Tc = (0, to.d)("lend"),
      pc = (0, to.d)("givenUp"),
      hc = (0, to.d)("afterSave"),
      Pc = (0, to.d)("opens"),
      Zc = (0, to.d)("saveAskedAt"),
      jc = (0, to.d)("unload"),
      Yc = (0, to.d)("dropModule"),
      Sc = (0, to.d)("loadFailed"),
      dc = (0, to.d)("saveReadsBody"),
      Gc = (0, to.d)("command"),
      uc = (0, to.d)("call"),
      ac = (0, to.d)("guard"),
      Rc = (0, to.d)("trapOn");
    class tc {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, Rc, {
          value: Xc
        }), Object.defineProperty(this, ac, {
          value: Fc
        }), Object.defineProperty(this, uc, {
          value: Dc
        }), Object.defineProperty(this, Gc, {
          value: wc
        }), Object.defineProperty(this, dc, {
          get: nc,
          set: void 0
        }), Object.defineProperty(this, Sc, {
          value: Qc
        }), Object.defineProperty(this, Yc, {
          value: bc
        }), Object.defineProperty(this, jc, {
          value: Ac
        }), Object.defineProperty(this, rc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Bc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, cc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Tc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Zc, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Ro.c)(this, vc)[vc] && null === (0, Ro.c)(this, hc)[hc]
      }
      async open(xx, Ex) {
        if ((0, Ro.c)(this, oc)[oc]) return Px.md.ModuleTrap;
        let Hx = (0, Ro.c)(this, rc)[rc];
        if (!Hx) {
          const xx = (0, Ro.c)(this, fc)[fc];
          (0, Ro.c)(this, cc)[cc]++;
          try {
            Hx = await this.deps.load()
          } catch (rx) {
            return (0, Ro.c)(this, cc)[cc]--, xx !== (0, Ro.c)(this, fc)[fc] ? "stopped" : (0, Ro.c)(this, Sc)[Sc](rx, Ex)
          }
          if ((0, Ro.c)(this, cc)[cc]--, xx !== (0, Ro.c)(this, fc)[fc]) return (0, Ro.c)(this, rc)[rc] || 0 !== (0, Ro.c)(this, cc)[cc] || (0, Ro.c)(this, oc)[oc] || this.deps.unload(), "stopped";
          if ((0, Ro.c)(this, oc)[oc]) return Px.md.ModuleTrap;
          const Kx = Hx.bxx(),
            vx = this.deps.core.Qxx();
          if (Kx !== vx) return (0, Ro.c)(this, Sc)[Sc](new Error(`replay port version ${Kx}, the core's ${vx}`), Ex);
          (0, Ro.c)(this, rc)[rc] = Hx
        }
        if (!(0, Ro.c)(this, vc)[vc]) {
          const xx = Hx;
          if (!(0, Ro.c)(this, ac)[ac]((() => {
              (0, Ro.c)(this, vc)[vc] = new xx.LEx, (0, Ro.c)(this, Bc)[Bc] = xx.OEx()
            }))) return Px.md.ModuleTrap
        }
        let Kx = !1;
        return (0, Ro.c)(this, uc)[uc](((Ex, Hx) => {
          null !== (0, Ro.c)(this, hc)[hc] && Ex.step(0, 0);
          const rx = Ex.stage(xx.length);
          0 !== rx && (new Uint8Array(Hx.buffer, rx, xx.length).set(xx), Ex.open(), (0, Ro.c)(this, pc)[pc] = (0, Ro.c)(this, Tc)[Tc], (0, Ro.c)(this, hc)[hc] = null, (0, Ro.c)(this, Pc)[Pc]++, Kx = !0)
        })) ? Kx ? "opening" : Px.md.TooLarge : Px.md.ModuleTrap
      }
      beforeFrame(xx) {
        const Ex = (0, Ro.c)(this, vc)[vc],
          Hx = (0, Ro.c)(this, Bc)[Bc];
        if (!Ex || !Hx || null !== (0, Ro.c)(this, hc)[hc]) return;
        const {
          core: Kx
        } = this.deps, rx = Kx.txx(xx);
        if (rx < 0) return;
        const vx = Math.floor(rx);
        let Bx, ox;
        try {
          Bx = Ex.step(vx, rx - vx), ox = Ex.MEx()
        } catch (cx) {
          return void(0, Ro.c)(this, Rc)[Rc](cx)
        }
        const fx = Kx.Yxx(1, Bx);
        if (0 === fx) {
          const xx = (0, Ro.c)(this, uc)[uc]((xx => {
            xx.close()
          }));
          if (!xx) return;
          return (0, Ro.c)(this, dc)[dc] ? (0, Ro.c)(this, hc)[hc] = "drop" : (0, Ro.c)(this, Yc)[Yc](), void Kx.Rxx(Px.md.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), fx, Bx).set(new Uint8Array(Hx.buffer, ox, Bx))
      }
      play() {
        (0, Ro.c)(this, Gc)[Gc]((xx => {
          xx.play()
        }))
      }
      pause() {
        (0, Ro.c)(this, Gc)[Gc]((xx => {
          xx.pause()
        }))
      }
      seek(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.seek(xx, Ex)
        }))
      }
      setMark(xx, Ex) {
        return (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.WEx(xx, Ex)
        }))
      }
      addKeyframe(xx, Ex) {
        return (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.iEx(xx[0], xx[1], xx[2], Ex[0], Ex[1], Ex[2])
        }))
      }
      setKeyframe(xx, Ex) {
        return (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.zEx(xx, Ex)
        }))
      }
      moveKeyframe(xx, Ex) {
        return (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.NEx(xx, Ex)
        }))
      }
      deleteKeyframes(xx, Ex) {
        return (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.CEx(xx, Ex)
        }))
      }
      crop(xx, Ex) {
        return null === (0, Ro.c)(this, Tc)[Tc] && (0, Ro.c)(this, Gc)[Gc]((Hx => {
          Hx.crop(xx, Ex)
        }))
      }
      beginSave() {
        const xx = (0, Ro.c)(this, Zc)[Zc];
        if ((0, Ro.c)(this, Zc)[Zc] = null, null !== xx && xx !== (0, Ro.c)(this, Pc)[Pc]) return null;
        let Ex = 0,
          Hx = null;
        if ((0, Ro.c)(this, uc)[uc](((xx, Kx) => {
            Ex = xx.save(), 0 !== Ex && (Hx = new Uint8Array(Kx.buffer, xx.sEx(), xx.xHx()).slice())
          })), 0 === Ex || !Hx) return null;
        const Kx = {
          headLen: Ex,
          editState: Hx,
          givenUp: () => (0, Ro.c)(this, pc)[pc] === Kx,
          head: (xx, Ex) => {
            if ((0, Ro.c)(this, Tc)[Tc] !== Kx || !(0, Ro.c)(this, dc)[dc]) return null;
            let Hx = null;
            return (0, Ro.c)(this, uc)[uc](((Kx, rx) => {
              const vx = Kx.EHx();
              0 !== vx && xx >= 0 && Ex >= 0 && xx + Ex <= vx && (Hx = new Uint8Array(rx.buffer, Kx.HHx() + xx, Ex))
            })), Hx
          },
          end: () => {
            if ((0, Ro.c)(this, Tc)[Tc] !== Kx) return;
            (0, Ro.c)(this, Tc)[Tc] = null, (0, Ro.c)(this, pc)[pc] = null, (0, Ro.c)(this, uc)[uc]((xx => {
              xx.rHx()
            }));
            const xx = (0, Ro.c)(this, hc)[hc];
            (0, Ro.c)(this, hc)[hc] = null, "unload" === xx ? (0, Ro.c)(this, jc)[jc]() : "drop" === xx && (0, Ro.c)(this, Yc)[Yc]()
          }
        };
        return (0, Ro.c)(this, Tc)[Tc] = Kx, Kx
      }
      askSave() {
        (0, Ro.c)(this, Zc)[Zc] = (0, Ro.c)(this, Pc)[Pc]
      }
      setSpeed(xx) {
        (0, Ro.c)(this, Gc)[Gc]((Ex => {
          Ex.vHx(xx)
        }))
      }
      setCameraMode(xx) {
        (0, Ro.c)(this, Gc)[Gc]((Ex => {
          Ex.BHx(xx)
        }))
      }
      close() {
        (0, Ro.c)(this, Gc)[Gc]((xx => {
          xx.close()
        }))
      }
      stop() {
        (0, Ro.c)(this, fc)[fc]++, (0, Ro.c)(this, dc)[dc] && ((0, Ro.c)(this, uc)[uc]((xx => {
          xx.close()
        })), (0, Ro.c)(this, vc)[vc]) ? (0, Ro.c)(this, hc)[hc] = "unload" : (0, Ro.c)(this, jc)[jc]()
      }
    }

    function Ac() {
      (0, Ro.c)(this, Yc)[Yc](), (0, Ro.c)(this, oc)[oc] || ((0, Ro.c)(this, rc)[rc] = null, this.deps.unload())
    }

    function bc() {
      (0, Ro.c)(this, uc)[uc]((xx => {
        xx.free()
      })), (0, Ro.c)(this, vc)[vc] = null, (0, Ro.c)(this, Bc)[Bc] = null
    }
    async function Qc(xx, Ex) {
      return await this.deps.staleOr(xx, (() => {}), {
        beforeReload: Ex
      }) ? "reloading" : Px.md.ModuleLoad
    }

    function nc() {
      return null !== (0, Ro.c)(this, Tc)[Tc] && (0, Ro.c)(this, pc)[pc] !== (0, Ro.c)(this, Tc)[Tc]
    }

    function wc(xx) {
      return null === (0, Ro.c)(this, hc)[hc] && (0, Ro.c)(this, uc)[uc](xx)
    }

    function Dc(xx) {
      const Ex = (0, Ro.c)(this, vc)[vc],
        Hx = (0, Ro.c)(this, Bc)[Bc];
      return !(!Ex || !Hx) && (0, Ro.c)(this, ac)[ac]((() => {
        xx(Ex, Hx)
      }))
    }

    function Fc(xx) {
      if ((0, Ro.c)(this, oc)[oc]) return !1;
      try {
        return xx(), !0
      } catch (Ex) {
        return (0, Ro.c)(this, Rc)[Rc](Ex), !1
      }
    }

    function Xc(xx) {
      if (!(xx instanceof WebAssembly.RuntimeError)) throw xx;
      (0, Ro.c)(this, oc)[oc] = !0, (0, Ro.c)(this, vc)[vc] = null, (0, Ro.c)(this, Bc)[Bc] = null, (0, Ro.c)(this, rc)[rc] = null, this.deps.crash(this.deps.markTrapped(xx)), this.deps.core.Rxx(Px.md.ModuleTrap)
    }
    var qc = Hx(8848),
      gc = Hx(42426);
    const Vc = "[bloxd-wasm-client]";
    const Ic = String(iB);

    function lc(xx) {
      return null === xx || xx === Ic ? void 0 : xx
    }

    function yc(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, fx;
      switch (xx.what) {
        case Px.td.FlyingText: {
          let Ex;
          try {
            Ex = JSON.parse(xx.contentJson)
          } catch (cx) {
            return void console.warn(`${Vc} a replay's flying text isn't JSON`, cx)
          }
          ox.l.ap("forceFlyingMiddleMessage", {
            content: Ex,
            bx: xx.bx,
            angle: xx.angle,
            Qx: xx.Qx
          });
          break
        }
        case Px.td.PlayerKilled:
          (0, gc.h)({
            kind: "killed",
            body: {
              deadEId: null !== (Ex = lc(xx.dead)) && void 0 !== Ex ? Ex : "",
              killerEId: lc(xx.killer),
              withItem: null !== (Hx = xx.withItem) && void 0 !== Hx ? Hx : "",
              killstreak: xx.killstreak
            }
          });
          break;
        case Px.td.Killfeed:
          (0, gc.h)({
            kind: "custom",
            body: {
              killer: {
                eId: lc(xx.killerId),
                name: null !== (Kx = xx.killerName) && void 0 !== Kx ? Kx : void 0,
                colour: null !== (rx = xx.killerColour) && void 0 !== rx ? rx : void 0
              },
              victim: {
                eId: lc(xx.victimId),
                name: null !== (vx = xx.victimName) && void 0 !== vx ? vx : void 0,
                colour: null !== (Bx = xx.victimColour) && void 0 !== Bx ? Bx : void 0
              },
              withItem: null !== (fx = xx.withItem) && void 0 !== fx ? fx : ""
            }
          })
      }
    }
    const Uc = "[bloxd-wasm-client]";

    function kc(xx) {
      if (void 0 === xx || null === xx || "" === xx) return null;
      const Ex = Number(xx);
      return Number.isInteger(Ex) && Ex > iB && Ex <= 2147483647 ? Ex : null
    }

    function Mc(xx) {
      return {
        id: kc(xx.eId),
        name: "string" === typeof xx.name ? xx.name : null,
        colour: "string" === typeof xx.colour ? xx.colour : null
      }
    }

    function Jc(xx) {
      const Ex = (0, vo.g)(Kv.ic.PlayerKilled, (Ex => {
          var Hx, Kx;
          const rx = (0, ro.h)(Ex);
          if (!(0, ro.b)(rx)) return;
          const {
            deadEId: vx,
            killerEId: Bx,
            withItem: ox,
            killstreak: fx
          } = rx;
          xx.recordPlayerKilled(null !== (Hx = kc(vx)) && void 0 !== Hx ? Hx : iB, null !== (Kx = kc(Bx)) && void 0 !== Kx ? Kx : iB, "number" === typeof fx ? fx : 0, "string" === typeof ox ? ox : "")
        })),
        Hx = (0, vo.g)(Kv.ic.CustomKillfeed, (Ex => {
          const Hx = (0, ro.h)(Ex);
          if (!(0, ro.b)(Hx) || !(0, ro.b)(Hx.killer) || !(0, ro.b)(Hx.victim)) return;
          const {
            killer: Kx,
            victim: rx,
            withItem: vx
          } = Hx;
          xx.recordKillfeed(Mc(Kx), Mc(rx), "string" === typeof vx ? vx : null)
        }));
      return () => {
        Ex(), Hx()
      }
    }

    function ec(xx) {
      let Ex = null;
      const Hx = () => {
        const {
          enableClipping: Hx,
          clipDurationSeconds: rx
        } = Kx.d.get("clientEscMenuOptions"), vx = `${Hx}:${rx}`;
        vx !== Ex && (Ex = vx, xx.recorder.setPrefs(Hx, rx))
      };
      return Hx(), (0, ox.p)("appManagerUpdated|clientEscMenuOptions", Hx)
    }
    const mc = "replayModule",
      Lc = "recorderModule",
      Oc = 64 << 20;

    function Wc(xx, Ex, Hx) {
      return function() {
        return xx.isStopped ? Hx : Ex(...arguments)
      }
    }
    const ic = {
      open: () => Promise.reject(new Error(UB.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function zc() {
      return Hx.e(89).then((() => Hx(64144)))
    }

    function Nc(xx) {
      (0, UB.h)({
        text: xx,
        type: "Error"
      })
    }
    class Cc {
      constructor(xx) {
        this.deps = xx, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Ex,
          api: Kx,
          core: rx
        } = xx, Bx = () => xx.memory().buffer, ox = () => Ex.isStopped ? null : Ex.rings.cmd, fx = Wc(Ex, ((xx, Ex) => rx.Yxx(xx, Ex)), 0), cx = () => rx.Qxx();
        let Tx = null;
        this.replay = new tc({
          core: {
            txx: Wc(Ex, (xx => rx.txx(xx)), -1),
            Yxx: fx,
            Qxx: cx,
            Rxx: Wc(Ex, (xx => {
              rx.Rxx(xx)
            }), void 0)
          },
          coreBuffer: Bx,
          load: async () => (Tx = await Hx.e(90).then((() => Hx(64151))), Tx.loadReplayModule()),
          unload: () => {
            var xx;
            null === (xx = Tx) || void 0 === xx || xx.unloadReplayModule()
          },
          markTrapped: xx => Tx ? Tx.markReplayTrapped(xx) : new Error(String(xx)),
          staleOr: (Ex, Hx, Kx) => xx.staleOr(mc, Ex, Hx, Kx),
          crash: Ex => {
            xx.reportFault(mc, Ex)
          }
        });
        let px = null;
        this.recorder = new nf({
          core: {
            Sxx: Wc(Ex, (xx => rx.Sxx(xx)), 0),
            dxx: Wc(Ex, (xx => rx.dxx(xx)), 0),
            Yxx: fx,
            Qxx: cx
          },
          coreCommand: (xx, Ex) => {
            var Hx, Kx;
            return null !== (Hx = null === (Kx = ox()) || void 0 === Kx ? void 0 : Kx.writeCmd(xx, 0, Ex)) && void 0 !== Hx && Hx
          },
          coreBuffer: Bx,
          load: async () => (px = await zc(), px.loadRecorderModule()),
          prefetch: () => {
            zc().then((xx => xx.prefetchRecorderModule())).catch((xx => {
              console.warn(`${Uc} the recorder module didn't prefetch, so a save loads it:`, xx)
            }))
          },
          unload: () => {
            var xx;
            null === (xx = px) || void 0 === xx || xx.unloadRecorderModule()
          },
          markTrapped: xx => px ? px.markRecorderTrapped(xx) : new Error(String(xx)),
          memoryBytes: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = px) || void 0 === Ex ? void 0 : Ex.recorderMemoryBytes()) && void 0 !== xx ? xx : 0
          },
          staleOr: (Ex, Hx) => xx.staleOr(Lc, Ex, Hx),
          crash: Ex => {
            xx.reportFault(Lc, Ex)
          },
          allowed: () => !0 === xx.options.get("canRecordReplays"),
          failed: xx => {
            this.runtime.recorder.stopped(), Nc(xx)
          },
          events: (xx, Ex) => {
            this.runtime.recorderEvents(xx, Ex)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Nc,
          unixNow: () => Date.now()
        });
        const hx = new WB({
          core: {
            Mxx: Wc(Ex, (xx => rx.Mxx(xx)), 0),
            uxx: Wc(Ex, (() => {
              rx.uxx()
            }), void 0),
            Ch: Wc(Ex, (() => rx.Ch()), 0),
            Axx: Wc(Ex, (() => rx.Axx()), 0)
          },
          buffer: Bx,
          apiView: () => Kx.apiView,
          cmd: ox,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Kc({
          api: Kx,
          cmd: ox,
          loadHook: Hc,
          onError: xx => {
            console.warn(`${Uc} the recorded game's replay hooks:`, xx)
          }
        });
        const Px = new Ko({
          client: hx,
          buffer: Bx,
          setHoldDraws: xx => {
            Ex.setHoldDraws(xx)
          },
          notify: UB.h,
          onRecorderState: () => {
            var xx;
            null === (xx = (0, MB.f)()) || void 0 === xx || xx.recorderChanged()
          },
          onViewerChange: () => {
            var xx;
            null === (xx = (0, MB.f)()) || void 0 === xx || xx.viewerChanged()
          },
          onReplayOption: Ex => {
            ! function(xx, Ex) {
              var Hx, Kx;
              const rx = Kv.vb[Ex.key];
              if (void 0 === rx) return;
              let vx = null !== (Hx = Ex.value) && void 0 !== Hx ? Hx : JSON.parse(JSON.stringify(null !== (Kx = qc.e[rx]) && void 0 !== Kx ? Kx : null));
              if (null !== Ex.value && Ex.key < Kv.Tb.Environment && "string" === typeof vx) try {
                vx = JSON.parse(vx)
              } catch (Bx) {
                return void console.warn(`${Vc} a replay's ${rx} isn't JSON`, Bx)
              }
              xx.applyNewClientOptions({
                [rx]: vx
              })
            }(xx.options, Ex)
          },
          onReplayUiEvent: yc,
          onReplayOpened: Ex => {
            this.entityHooks.opened((0, vx.Vb)(Ex)), xx.replayShaderPack(Ex)
          },
          meshPending: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = Ex.lastHeader) || void 0 === Hx ? void 0 : Hx.renderPending) && void 0 !== xx ? xx : 0
          },
          viewerOpen: kB.c,
          download: xx => {
            (0, lB.l)(xx)
          },
          canDownload: lB.i
        });
        this.runtime = Px, Kx.replay = Px.sink, (0, MB.u)(Px);
        const Zx = new fo({
          live: () => {
            var xx;
            return !Ex.isStopped && !0 === (null === (xx = Px.currentViewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          cmd: ox,
          dragScale: uo
        });
        this.freecam = Zx, (0, MB.t)(Zx), this.recordedOptions = function(xx, Ex) {
          const Hx = Kv.vb,
            Kx = Hx.map(((Hx, Kx) => Ex.subscribe(Hx, (Ex => {
              xx.setOption(Kx, Ex)
            }))));
          return {
            sendAll() {
              xx.setAllOptions(Hx.map((xx => Ex.get(xx))))
            },
            stop() {
              for (const xx of Kx) xx()
            }
          }
        }(Px.recorder, xx.options), this.stops = [(0, Pv.p)((xx => {
          Zx.flush();
          try {
            this.replay.beforeFrame(xx)
          } catch (Ex) {
            this.deps.reportFault("replayFrame", Ex)
          }
        })), (0, Pv.C)(((xx, Ex) => {
          try {
            this.recorder.afterFrame(), Ex && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Hx) {
            this.deps.reportFault("recorderFrame", Hx)
          }
          try {
            Px.afterFrame(xx)
          } catch (Hx) {
            this.deps.reportFault("replayRuntime", Hx)
          }
        })), ec(Px), () => {
          this.recordedOptions.stop()
        }, Jc(Px.recorder), (0, Bo.f)((xx => {
          let {
            action: Ex,
            down: Hx
          } = xx;
          var Kx;
          Hx && (null === (Kx = (0, MB.f)()) || void 0 === Kx || Kx.keyDown(Ex))
        }))];
        const jx = () => {
          const xx = Px.currentViewer;
          return !0 === (null === xx || void 0 === xx ? void 0 : xx.isOpen) ? xx : null
        };
        (0, yB.e)({
          open: (xx, Ex) => this.open(xx, Ex),
          replayKey: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = jx()) || void 0 === Ex ? void 0 : Ex.id) && void 0 !== xx ? xx : null
          },
          maxBytes: Oc,
          saveRefusal: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = jx()) || void 0 === Ex ? void 0 : Ex.saveRefusal) && void 0 !== xx ? xx : null
          },
          encode: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = jx()) || void 0 === Ex ? void 0 : Ex.save()) && void 0 !== xx ? xx : Promise.resolve(null)
          },
          fileHandle: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = Px.currentViewer) || void 0 === Ex ? void 0 : Ex.fileHandle) && void 0 !== xx ? xx : null
          },
          markSaved: (xx, Ex) => {
            var Hx;
            null === (Hx = Px.currentViewer) || void 0 === Hx || Hx.markSaved(xx, Ex)
          }
        })
      }
      netEvent(xx) {
        if ("connection" === xx.type)
          if (xx.phase === Px.G.Activated) {
            this.activeConn = xx.conn;
            const Ex = this.deps.sessionInfo(xx.conn);
            null !== Ex && (this.runtime.activated({
              lobbyType: (0, wx.m)(Ex.lobbyName),
              gameNameWithVariation: Ex.gameNameWithVariation,
              lobbyName: Ex.lobbyName
            }), this.recordedOptions.sendAll())
          } else xx.phase !== Px.G.Left && xx.phase !== Px.G.Closed || xx.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const xx of this.stops) xx();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, MB.n)() === this.runtime && (0, MB.u)(null), (0, MB.j)() === this.freecam && (0, MB.t)(null), (0, yB.e)(ic), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(xx, Ex) {
        const {
          running: Hx
        } = this.deps;
        if (Hx.isStopped) throw new Error(UB.e.coreStopped.text);
        if (xx.byteLength > Oc) throw new Error(UB.e.cantOpen.text);
        let Kx;
        try {
          Kx = await async function(xx) {
            const Ex = await xx.loadViewer();
            return Ex.inPlayback || (0, Pv.P)().leaveGame(null), Ex
          }(this.runtime)
        } catch (rx) {
          throw console.warn(`${Uc} the replay viewer didn't load`, rx), new Error(UB.e.viewerLoadFailed.text)
        }
        if (Hx.isStopped) throw new Error(UB.e.coreStopped.text);
        await Kx.open(xx, Ex)
      }
    }
    var sc = Hx(39810),
      xT = Hx(39893),
      ET = Hx(42323),
      HT = Hx(42376),
      KT = Hx(3148);
    const rT = [1e3, 3e3, 9e3];
    class vT {
      constructor(xx) {
        this.host = xx, this.sets = new Map, this.table = [], this.generation = 0, this.hP = !1
      }
      onEvent(xx) {
        const Ex = function(xx) {
          if (xx.byteLength !== Px.Fd) return null;
          const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          return {
            want: Ex.getUint16(0, !0),
            release: Ex.getUint16(2, !0)
          }
        }(xx);
        Ex && !this.hP && (Ex.release !== Px.Jd && this.release(Ex.release), Ex.want !== Px.Jd && this.want(Ex.want))
      }
      reset(xx) {
        if (!this.hP) {
          for (const [xx, Ex] of this.sets) "ready" === Ex.state && this.releaseAll(Ex.distinct), this.sets.delete(xx);
          this.table = xx, this.generation++
        }
      }
      dispose() {
        if (this.hP) return;
        this.hP = !0, this.generation++, this.table = [];
        const xx = [...this.sets.values()];
        this.sets.clear();
        let Ex = null;
        for (const Kx of xx)
          for (const xx of "ready" === Kx.state ? Kx.distinct : []) try {
            this.host.b_(xx)
          } catch (Hx) {
            Ex ??= {
              error: Hx
            }
          }
        if (Ex) throw Ex.error
      }
      isReady(xx) {
        var Ex;
        return "ready" === (null === (Ex = this.sets.get(xx)) || void 0 === Ex ? void 0 : Ex.state)
      }
      want(xx) {
        const Ex = this.sets.get(xx);
        if ("loading" === (null === Ex || void 0 === Ex ? void 0 : Ex.state)) return Ex.wanted = !0, void this.capAnswer(xx, Ex);
        if ("ready" === (null === Ex || void 0 === Ex ? void 0 : Ex.state)) return void this.host.sendReady(oT(xx, Ex.images, Ex.size));
        const Hx = this.table[xx];
        if (!Hx || 1 !== Hx.urls.length && Hx.urls.length !== Kv.dc.CubeFaces) return this.host.sendReady(fT(xx)), void this.host.onLoadFailed(xx, "", new Error(`no image set ${xx}`));
        const Kx = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(xx, Kx), this.load(xx, Hx, Kx, this.generation, 0), this.capAnswer(xx, Kx)
      }
      capAnswer(xx, Ex) {
        this.host.wait(4e3, (() => {
          this.sets.get(xx) === Ex && Ex.wanted && this.host.sendReady(fT(xx))
        }))
      }
      load(xx, Ex, Hx, Kx, rx) {
        const vx = [...new Set(Ex.urls)];
        Promise.allSettled(vx.map((xx => this.host.loadImage(xx, Ex.orientation)))).then((Bx => {
          const ox = Bx.flatMap((xx => "fulfilled" === xx.status ? [xx.value] : [])),
            fx = Kx === this.generation && this.sets.get(xx) === Hx,
            cx = Bx.findIndex((xx => "rejected" === xx.status));
          if (!fx || !Hx.wanted) return this.hP ? void this.releaseAfterDispose(ox.map(BT)) : (this.releaseAll(ox.map(BT)), void(fx && this.sets.delete(xx)));
          cx < 0 ? this.loaded(xx, Ex, vx, ox) : (this.releaseAll(ox.map(BT)), this.host.sendReady(fT(xx)), rx < rT.length ? this.host.wait(rT[rx], (() => {
            Kx === this.generation && this.sets.get(xx) === Hx && (Hx.wanted ? this.load(xx, Ex, Hx, Kx, rx + 1) : this.sets.delete(xx))
          })) : (this.sets.delete(xx), this.host.onLoadFailed(xx, vx[cx], Bx[cx].reason)))
        }))
      }
      loaded(xx, Ex, Hx, Kx) {
        const [rx] = Kx, vx = [rx.width, rx.height], Bx = Kx.every((xx => xx.width === vx[0] && xx.height === vx[1])), ox = Ex.urls.length === Kv.dc.CubeFaces;
        if (!Bx || vx[0] <= 0 || vx[1] <= 0 || vx[0] > 65535 || vx[1] > 65535 || ox && vx[0] !== vx[1]) {
          this.releaseAll(Kx.map(BT)), this.sets.delete(xx), this.host.sendReady(fT(xx));
          const Hx = Kx.map((xx => `${xx.width}x${xx.height}`));
          return void this.host.onLoadFailed(xx, Ex.urls[0], new Error(`set ${xx}'s images can't make its texture: ${Hx.join(", ")}`))
        }
        const fx = Ex.urls.map((xx => Kx[Hx.indexOf(xx)].id)),
          cx = Kx.map(BT);
        this.sets.set(xx, {
          state: "ready",
          images: fx,
          distinct: cx,
          size: vx
        }), this.host.sendReady(oT(xx, fx, vx))
      }
      release(xx) {
        const Ex = this.sets.get(xx);
        "loading" === (null === Ex || void 0 === Ex ? void 0 : Ex.state) ? Ex.wanted = !1: "ready" === (null === Ex || void 0 === Ex ? void 0 : Ex.state) && (this.releaseAll(Ex.distinct), this.sets.delete(xx))
      }
      releaseAll(xx) {
        for (const Ex of xx) this.host.b_(Ex)
      }
      releaseAfterDispose(xx) {
        for (const Ex of xx) try {
          this.host.b_(Ex)
        } catch {}
      }
    }

    function BT(xx) {
      return xx.id
    }

    function oT(xx, Ex, Hx) {
      const Kx = new Uint8Array(Kv.dc.SkyImagesReadyBytes),
        rx = new DataView(Kx.buffer);
      return rx.setUint16(0, xx, !0), rx.setUint16(2, Ex.length, !0), rx.setUint16(4, Hx[0], !0), rx.setUint16(6, Hx[1], !0), Ex.slice(0, Kv.dc.CubeFaces).forEach(((xx, Ex) => {
        rx.setUint32(8 + 4 * Ex, xx, !0)
      })), Kx
    }

    function fT(xx) {
      const Ex = new Uint8Array(Kv.dc.SkyImagesReadyBytes),
        Hx = new DataView(Ex.buffer);
      return Hx.setUint16(0, xx, !0), Hx.setUint16(2, Kv.dc.Failed, !0), Ex
    }
    let cT = Promise.resolve();
    async function TT(xx, Ex) {
      let Hx;
      try {
        Hx = await (0, KT.F)(xx)
      } catch (vx) {
        throw new ET.b("fetch", xx, {
          cause: vx
        })
      }
      const Kx = cT.then((() => async function(xx, Ex) {
        const Hx = new Blob([xx.slice()]);
        let Kx = await createImageBitmap(Hx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ex
        });
        const rx = 1024 / Math.max(Kx.width, Kx.height);
        if (rx < 1) {
          const xx = Kx;
          try {
            Kx = await createImageBitmap(xx, {
              resizeWidth: Math.max(1, Math.round(xx.width * rx)),
              resizeHeight: Math.max(1, Math.round(xx.height * rx)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            xx.close()
          }
        }
        return Kx
      }(Hx, Ex)));
      let rx;
      cT = Kx.catch((() => {}));
      try {
        rx = await Kx
      } catch (vx) {
        throw new ET.b("decode", xx, {
          cause: vx
        })
      }
      return {
        id: (0, ET.p)(rx),
        width: rx.width,
        height: rx.height
      }
    }
    var pT = Hx(2801),
      hT = Hx(37162),
      PT = (Hx(939), Hx(5400));
    const ZT = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function jT(xx) {
      return xx.map((xx => xx.replace(ZT, "/textures/skyBoxes/$1/1024/$2")))
    }
    const YT = pT.c.length,
      ST = new Set([...pT.c, "earth"]);

    function dT(xx) {
      const Ex = [],
        Hx = [],
        Kx = (xx, Kx) => {
          if ("custom" === Kx.type) {
            Hx.push({
              id: xx,
              kind: Kv.dc.KindCustom,
              set: Ex.length,
              earth: null
            });
            const rx = [Kx.px, Kx.py, Kx.pz, Kx.nx, Kx.ny, Kx.nz];
            Ex.push({
              urls: jT(rx),
              orientation: "none"
            })
          } else Hx.push({
            id: xx,
            kind: Kv.dc.KindEarth,
            set: 0,
            earth: Kx
          })
        };
      pT.c.forEach(((Ex, Hx) => {
        var rx;
        Kx(Hx, null !== (rx = GT(xx[Ex])) && void 0 !== rx ? rx : hT.i[Ex])
      }));
      const rx = GT(xx.earth);
      "earth" === (null === rx || void 0 === rx ? void 0 : rx.type) && Kx(YT, rx);
      const vx = new TextEncoder,
        Bx = [],
        ox = [];
      for (const [Px, Zx] of Object.entries(xx)) {
        const xx = ST.has(Px) ? null : GT(Zx);
        if (null === xx) continue;
        const Ex = vx.encode(Px);
        Ex.length > 255 ? ox.push(`Ignoring texture pack skybox ${Px}, whose name is over 255 bytes`) : Bx.length === Kv.dc.MaxAdded ? ox.push(`Ignoring texture pack skybox ${Px}, past the ${Kv.dc.MaxAdded} skies a pack can add`) : (Bx.push(Ex), Kx(Kv.dc.AddedId, xx))
      }
      const fx = Ex.length;
      Ex.push({
        urls: hT.c.map((xx => hT.g + xx)),
        orientation: "none"
      }), Ex.push({
        urls: [hT.h],
        orientation: "flipY"
      }), Ex.push({
        urls: [hT.b],
        orientation: "flipY"
      });
      const cx = Kv.dc.SkyTableHeaderBytes + Hx.length * Kv.dc.SkyTableEntryBytes,
        Tx = new Uint8Array(cx + Bx.reduce(((xx, Ex) => xx + 1 + Ex.length), 0)),
        px = new DataView(Tx.buffer);
      px.setUint16(0, fx, !0), px.setUint16(2, fx + 1, !0), px.setUint16(4, fx + 2, !0), px.setUint16(6, Hx.length, !0), Hx.forEach(((xx, Ex) => {
        const Hx = Kv.dc.SkyTableHeaderBytes + Ex * Kv.dc.SkyTableEntryBytes;
        px.setUint16(Hx, xx.id, !0), px.setUint8(Hx + 2, xx.kind);
        const Kx = Hx + 4;
        xx.earth ? function(xx, Ex, Hx) {
          const Kx = xx;
          let rx = 0,
            vx = 0;
          for (const [Bx, ox] of uT) {
            const xx = Kx[Bx];
            "number" === typeof xx && Number.isFinite(xx) && (Ex.setFloat32(Hx + 4 * ox, xx, !0), rx |= 1 << ox)
          }
          for (const [Bx, ox, fx] of aT) {
            const xx = Kx[Bx];
            Array.isArray(xx) && 3 === xx.length && xx.every((xx => "number" === typeof xx && Number.isFinite(xx))) && (xx.forEach(((xx, Kx) => {
              Ex.setFloat32(Hx + fx + 4 * Kx, xx, !0)
            })), rx |= ox)
          }
          RT.forEach(((xx, vx) => {
            let [Bx, ox] = xx;
            const fx = Kx[Bx];
            "number" === typeof fx && Number.isFinite(fx) && (Ex.setFloat32(Hx + Kv.s.CameraOffsetAt + 4 * vx, fx, !0), rx |= ox)
          }));
          for (const [Bx, ox] of tT) {
            const xx = Kx[Bx];
            null !== xx && void 0 !== xx && (rx |= ox, xx && (vx |= ox >>> 14))
          }
          Ex.setUint32(Hx + Kv.s.PresentAt, rx, !0), Ex.setUint8(Hx + Kv.s.FlagsAt, vx)
        }(xx.earth, px, Kx) : px.setUint16(Kx, xx.set, !0)
      }));
      let hx = cx;
      for (const Px of Bx) Tx[hx] = Px.length, Tx.set(Px, hx + 1), hx += 1 + Px.length;
      return {
        payload: Tx,
        sets: Ex,
        leftOut: ox
      }
    }

    function GT(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Ex = xx;
      if ("earth" === Ex.type) return xx;
      return "custom" === Ex.type && ["px", "py", "pz", "nx", "ny", "nz"].every((xx => {
        const Hx = Ex[xx];
        return "string" === typeof Hx && Hx.length > 0
      })) ? xx : null
    }
    const uT = [
        ["inclination", Kv.s.Inclination],
        ["turbidity", Kv.s.Turbidity],
        ["luminance", Kv.s.Luminance],
        ["rayleigh", Kv.s.Rayleigh],
        ["mieCoefficient", Kv.s.MieCoefficient],
        ["mieDirectionalG", Kv.s.MieDirectionalG],
        ["distance", Kv.s.Distance],
        ["azimuth", Kv.s.Azimuth]
      ],
      aT = [
        ["sunPosition", Kv.s.SunPosition, Kv.s.SunPositionAt],
        ["up", Kv.s.Up, Kv.s.UpAt],
        ["vertexTint", Kv.s.VertexTint, Kv.s.VertexTintAt]
      ],
      RT = [
        ["xCameraOffset", Kv.s.CameraOffsetX],
        ["yCameraOffset", Kv.s.CameraOffsetY],
        ["zCameraOffset", Kv.s.CameraOffsetZ]
      ],
      tT = [
        ["useSunPosition", Kv.s.UseSunPosition],
        ["dithering", Kv.s.Dithering],
        ["infiniteDistance", Kv.s.InfiniteDistance]
      ];

    function AT(xx, Ex, Hx) {
      const Kx = new QT({
        writeCmd: xx,
        warn: Ex,
        followPack: bT(Hx, Ex)
      });
      return Kx.start(), Kx
    }

    function bT(xx, Ex) {
      return Hx => {
        let Kx = () => {};
        const rx = xx((xx => {
          Kx(), Kx = () => {}, null !== xx ? Kx = xx.subscribe((xx => {
            Hx(function(xx, Ex, Hx) {
              if ("object" !== typeof xx || null === xx) return null;
              const Kx = xx.skyBoxes;
              if ("object" !== typeof Kx || null === Kx) return null;
              if ("player" === Ex) return Kx;
              return Object.fromEntries(Object.entries(Kx).filter((xx => {
                let [Ex, Kx] = xx;
                return !! function(xx) {
                  if ("object" !== typeof xx || null === xx) return !1;
                  return "earth" === xx.type || Object.entries(xx).every((xx => {
                    let [Ex, Hx] = xx;
                    return "type" === Ex || ("" === (Kx = Hx) || null !== function(xx) {
                      var Ex, Hx, Kx;
                      return "string" !== typeof xx ? null : null !== (Ex = null === (Hx = nT.exec(xx)) || void 0 === Hx || null === (Kx = Hx.groups) || void 0 === Kx ? void 0 : Kx.base64) && void 0 !== Ex ? Ex : null
                    }(Kx));
                    var Kx
                  }))
                }(Kx) || (Hx(`Ignoring texture pack skybox ${Ex}, whose faces are not all data URLs`, null), !1)
              })))
            }(xx.pack, null === xx.gameSource ? "player" : "customGame", Ex))
          })) : Hx(null)
        }));
        return () => {
          rx(), Kx()
        }
      }
    }
    class QT {
      constructor(xx) {
        var Ex, Hx, Kx;
        this.host = xx, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.hP = !1, this.wait = null !== (Ex = xx.wait) && void 0 !== Ex ? Ex : (xx, Ex) => {
          setTimeout(Ex, xx)
        }, this.loader = new vT({
          loadImage: null !== (Hx = xx.loadImage) && void 0 !== Hx ? Hx : TT,
          b_: null !== (Kx = xx.b_) && void 0 !== Kx ? Kx : ET.v,
          sendReady: xx => {
            this.queue.push({
              kind: Kv.dc.SkyImagesReady,
              payload: xx
            })
          },
          onLoadFailed: (Ex, Hx, Kx) => {
            xx.warn(`sky image set ${Ex} (${Hx}) didn't load: the last sky stays`, Kx)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(HT.c, (() => {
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
        this.hP = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(xx) {
        if (this.hP) return;
        const Ex = dT(xx);
        if (!(this.written && (Hx = this.written, Kx = Ex, Hx.payload.length === Kx.payload.length && Hx.payload.every(((xx, Ex) => xx === Kx.payload[Ex])) && Hx.sets.length === Kx.sets.length && Hx.sets.every(((xx, Ex) => {
            const Hx = Kx.sets[Ex];
            return xx.orientation === Hx.orientation && xx.urls.length === Hx.urls.length && xx.urls.every(((xx, Ex) => xx === Hx.urls[Ex]))
          }))))) {
          var Hx, Kx;
          for (const xx of Ex.leftOut) this.host.warn(xx, null);
          this.written = Ex, this.loader.reset(Ex.sets), this.queue = this.queue.filter((xx => xx.kind !== Kv.dc.SkyImagesReady)), this.queue.push({
            kind: Kv.dc.SkyTable,
            payload: Ex.payload
          })
        }
      }
    }
    const nT = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var wT = Hx(3696),
      DT = Hx(3688),
      FT = Hx(931),
      XT = Hx(862),
      qT = Hx(5347),
      gT = Hx(5362),
      VT = Hx(908),
      IT = Hx(911),
      lT = Hx(5394),
      yT = Hx(5428),
      UT = Hx(5433),
      kT = Hx(5540),
      MT = Hx(771),
      JT = Hx(5292),
      eT = Hx(5531),
      mT = Hx(982),
      LT = Hx(5269),
      OT = Hx(40166),
      WT = Hx(1651);
    class iT {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, vo.g)(wv.K, (xx => {
          this.onReply((0, ro.f)(wv.K, xx), performance.now())
        }))
      }
      onFrame(xx, Ex) {
        null === this.id ? this.id = xx : xx !== this.id && (this.id = xx, this.sentMs = document.hidden ? null : Ex)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(xx, Ex) {
        xx === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Ex - this.sentMs), (0, WT.i)(this.roundTripMs, Ex), this.sentMs = null)
      }
      take() {
        const xx = this.roundTripMs;
        return this.roundTripMs = null, xx
      }
      stop() {
        this.stopReplies()
      }
    }
    class zT {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(xx, Ex, Hx, Kx) {
        const rx = xx - this.sampled >>> 0,
          vx = Ex - this.timed >>> 0,
          Bx = Hx - this.frameUs >>> 0,
          ox = this.primed;
        return this.sampled = xx, this.timed = Ex, this.frameUs = Hx, this.primed = !0, !(!ox || rx > 64 || vx > 64) && (Kx && Bx <= 1e6 * vx && (this.windowTimed += vx, this.windowUs += Bx), Kx && rx > 0)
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
    const NT = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class CT {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(xx, Ex) {
        const Hx = Math.min(4096, this.count + Ex);
        this.samples.fill(xx, this.count, Hx), this.count = Hx
      }
      clear() {
        this.count = 0
      }
      take() {
        const xx = this.count;
        if (this.count = 0, xx < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const Ex = this.samples.subarray(0, xx).sort(),
          Hx = Hx => Ex[Math.min(xx - 1, Math.floor(Hx * xx))];
        return {
          lagP50Ms: Hx(.5),
          lagP90Ms: Hx(.9)
        }
      }
    }
    class sT {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(xx) {
        "held" === xx ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const xx = this.held + this.drawn,
          Ex = xx >= 60 ? this.held / xx : null;
        return this.clear(), Ex
      }
    }
    class xp {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new CT, this.frames = new sT
      }
      onFrame(xx, Ex, Hx) {
        const Kx = xx.headerWord(Kv.I.Pacing),
          rx = xx.headerWord(Kv.I.PacingLagUs),
          vx = (Kx >>> Kv.fb.LagsShift) - (this.word >>> Kv.fb.LagsShift) & Kv.fb.CountMask,
          Bx = vx > 0 ? (rx - this.lagUs >>> 0) / vx / 1e3 : 0,
          ox = this.primed && vx <= 64 && Bx <= 6e4;
        this.word = Kx, this.lagUs = rx, this.primed = !0, Ex && this.atDefault() && (ox && vx > 0 && this.lags.add(Bx, vx), "paced" === Hx ? this.frames.add("held") : "drawn" === Hx && this.frames.add("drawn"))
      }
      onPeekHeld(xx) {
        xx && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & Kv.fb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(xx) {
        return xx ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), NT)
      }
    }
    var Ep = Hx(5384),
      Hp = Hx(37388),
      Kp = Hx(42252),
      rp = Hx(37380),
      vp = Hx(5371),
      Bp = Hx(5408);
    const op = {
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

    function fp(xx) {
      return new cp(xx)
    }
    class cp {
      constructor(xx) {
        this.shell = xx, this.tracker = new gT.d, this.gpu = new zT, this.pacing = new xp, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new iT, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Ep.d(this.tracker, ((xx, Ex, Hx, Kx) => {
          this.shell.mainStalled(xx, Ex, Hx, Kx)
        }), (xx => this.shell.RV(xx))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Hp.d)(xx.backend, xx.canvas, xx.adapterVendor), this.tracker.start((() => !xx.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, vp.b)("wasm", (() => {
          const {
            n: Ex,
            sampleCount: Hx
          } = (0, Kp.d)();
          return `${xx.backend}, quality steps aim at up to ${Bp.c.target.maxFps} fps, pixel n ${Ex}, msaa ${Hx}`
        }), (Ex => {
          Ex.setLoadCounts(xx.readLoadCounts), this.frameDebug = Ex
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(xx) {
        var Ex;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(xx), null === (Ex = this.frameDebug) || void 0 === Ex || Ex.animationFrame()
      }
      sendsWent(xx, Ex, Hx) {
        this.ping.onFrame(xx.headerWord(Kv.I.PingSent), Ex), this.sendsStartMs = Ex, this.sendsEndMs = Hx
      }
      frameRan(xx, Ex, Hx, Kx) {
        var rx;
        this.ping.onFrame(xx.headerWord(Kv.I.PingSent), Hx);
        const vx = this.tracker;
        this.pacing.onFrame(xx, vx.isSampling(), Kx);
        const Bx = xx.headerWord(Kv.I.TickUs) / 1e3 + (0, Pv.Q)();
        var ox;
        (vx.wG(Bx), null === (rx = this.frameDebug) || void 0 === rx || rx.wasmFrame(xx, Ex, Hx, Kx, vx.isSampling(), Bx), null !== this.game) && (null === (ox = this.frameDebug) || void 0 === ox || ox.inGame());
        const fx = this.sendsStartMs >= Ex ? this.sendsEndMs - this.sendsStartMs : 0,
          cx = Math.max(0, Hx - Ex - Bx - fx);
        if ("drawn" !== Kx) return void("paced" === Kx ? (this.pacedCpuMs += cx, this.mainStall.paced()) : "skipped" === Kx && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Ex), vx.onFrameStart(Ex);
        this.gpu.onFrame(xx.headerWord(Kv.I.GpuSampled), xx.headerWord(Kv.I.GpuTimed), xx.headerWord(Kv.I.GpuFrameUs), vx.isSampling()) && vx.onGpuSampleStarted(), vx.onFrameCpu(cx + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Ex)
      }
      framePaced() {
        var xx;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (xx = this.frameDebug) || void 0 === xx || xx.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const xx of this.timers) clearInterval(xx);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const xx = this.shell.joinedGame();
        if (xx !== this.game) {
          const Hx = null === this.game;
          var Ex;
          if (this.game = xx, null !== xx) null === (Ex = this.frameDebug) || void 0 === Ex || Ex.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Hx ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== xx
      }
      countFpsFrame(xx) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = xx
        }
        this.fpsFrames++;
        const Ex = xx - this.fpsSpanStartMs;
        if (!(Ex < UT.d)) {
          if (!document.hidden) {
            const Hx = 1e3 * this.fpsFrames / Ex;
            this.firstSpanFps ??= Hx, this.initialFps = this.firstSpanFps, this.fpsOverTime = Hx, (0, WT.f)(Hx, xx)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = xx
        }
      }
      flush() {
        const xx = this.followGame(),
          {
            cpuFrameMs: Ex,
            refreshHz: Hx,
            cpuBottleneck: rx,
            frameIntervalCv: vx,
            ...Bx
          } = this.tracker.snapshotAndReset(),
          ox = this.shell.inGame(),
          fx = ox && this.inGameAtLastFlush,
          cx = fx ? Bx : (0, qT.g)(Bx),
          Tx = this.pacing.snapshotAndReset(fx);
        if (this.inGameAtLastFlush = ox, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !xx || !this.shell.canSend()) return;
        const px = performance.now(),
          hx = (0, yT.s)((0, yT.o)(px), this.unsentPage),
          Zx = function(xx, Ex, Hx, rx, vx, Bx, ox, fx) {
            var cx, Tx, px, hx, Px, Zx;
            const jx = {},
              {
                canvas: Yx
              } = xx,
              Sx = (0, lT.h)({
                refreshHz: Ex.refreshHz,
                msaa: xx.msaa(),
                autoMsaaOff: (0, rp.c)()
              });
            for (const dx of (0, DT.h)()) {
              const Gx = dx.name;
              let ux;
              if ((0, FT.db)(Gx)) ux = (0, yT.c)(Gx);
              else if ((0, yT.f)(Gx)) ux = fx[Gx];
              else if ((0, lT.i)(Gx)) ux = Sx[Gx];
              else switch (Gx) {
                case "fps":
                  ux = rx;
                  break;
                case "vf":
                  ux = vx;
                  break;
                case "hf":
                  ux = (0, PT.v)((0, Kp.d)().n);
                  break;
                case "Pf":
                  ux = Math.max(Yx.width, Yx.height);
                  break;
                case "Zf":
                  ux = Math.min(Yx.width, Yx.height);
                  break;
                case "jf":
                  ux = navigator.hardwareConcurrency || null;
                  break;
                case "Yf":
                  ux = (0, ho.getWebGpuSupported)();
                  break;
                case "Sf":
                  ux = null === xx.fallbackReason ? null : op[xx.fallbackReason];
                  break;
                case "df":
                  ux = Ex.cpuFrameMs;
                  break;
                case "Gf":
                  ux = Ex.refreshHz;
                  break;
                case "uf":
                  ux = Ex.cpuBottleneck;
                  break;
                case "af":
                  ux = Ex.frameIntervalCv;
                  break;
                case "Rf":
                  ux = Ex.frameMs;
                  break;
                case "tf":
                  ux = Ex.tickMs;
                  break;
                case "Df":
                  ux = Ex.mainBusyShare;
                  break;
                case "Ff":
                  ux = Ex.mainProbeDelayMs;
                  break;
                case "Af":
                  ux = Ex.longAnimationFramesPerMin;
                  break;
                case "bf":
                  ux = Ex.longAnimationFrameTimeShare;
                  break;
                case "Qf":
                  ux = Ex.longAnimationFrameScriptShare;
                  break;
                case "nf":
                  ux = Ex.framesOver50msPerMin;
                  break;
                case "wf":
                  ux = Ex.framesOver100msPerMin;
                  break;
                case "Xf":
                  ux = Ex.gpuPassMs;
                  break;
                case "qf":
                  ux = Ex.gpuSubmitToDoneMs;
                  break;
                case "gf":
                  ux = Hx.lagP50Ms;
                  break;
                case "Vf":
                  ux = Hx.lagP90Ms;
                  break;
                case "lf":
                  ux = Hx.heldShare;
                  break;
                case "Nf":
                  ux = (0, wT.h)(Bx);
                  break;
                case "pf":
                  ux = ox;
                  break;
                case "yf":
                case "Uf":
                case "kf":
                case "Mf":
                case "Jf":
                case "ef":
                case "mf":
                case "Lf":
                case "Of":
                case "Wf":
                case "zf":
                case "Cf":
                case "sf":
                case "xc":
                case "Ec":
                  ux = null;
                  break;
                case "Sc":
                  ux = (0, ho.getPlatformType)();
                  break;
                case "dc":
                  ux = (0, ho.getGpuVendor)();
                  break;
                case "Gc":
                  ux = OT.d[xx.backend];
                  break;
                case "uc":
                  ux = (0, MT.e)();
                  break;
                case "Rc":
                  ux = (0, ho.getOperatingSystem)();
                  break;
                case "tc":
                  ux = (0, ho.getTrafficSource)();
                  break;
                case "Ac":
                  ux = null !== (cx = Kx.d.get("gameEntrySource")) && void 0 !== cx ? cx : XT.h;
                  break;
                case "bc":
                  ux = null !== (Tx = Ex.frameLimiter) && void 0 !== Tx ? Tx : XT.h;
                  break;
                case "Qc":
                  ux = (0, VT.h)();
                  break;
                case "nc":
                  ux = null !== (px = (0, IT.e)()) && void 0 !== px ? px : XT.h;
                  break;
                case "wc":
                  ux = (0, VT.e)(Yx.width, Yx.height);
                  break;
                case "Dc":
                  ux = (0, DT.i)(-(new Date).getTimezoneOffset());
                  break;
                case "yc":
                  ux = null !== (hx = xx.fallbackReason) && void 0 !== hx ? hx : XT.h;
                  break;
                case "Mc":
                  ux = "ready";
                  break;
                case "Jc":
                  ux = (0, ho.getSoftwareRenderer)();
                  break;
                case "Xc":
                  ux = (0, JT.e)();
                  break;
                case "qc":
                  ux = (0, eT.g)().replayState;
                  break;
                case "gc":
                  ux = (0, eT.g)().replaySelection;
                  break;
                case "Vc":
                  ux = null !== xx.shaderPackReach() ? "true" : "false";
                  break;
                case "Ic":
                  ux = LT.shaderPackPage.presetLabel(null !== xx.shaderPackReach());
                  break;
                case "lc":
                  ux = null !== (Px = xx.shaderPackImpl()) && void 0 !== Px ? Px : "none";
                  break;
                case "mc":
                  ux = null !== (Zx = xx.shaderPackReach()) && void 0 !== Zx && Zx.sceneDepth ? "true" : "false";
                  break;
                case "Lc": {
                  const Ex = xx.shaderPackReach();
                  ux = null !== Ex && void 0 !== Ex && Ex.sunShadow ? "all" : null !== Ex && void 0 !== Ex && Ex.airShadow ? "air" : "none";
                  break
                }
                case "Oc":
                  ux = mT.D;
                  break;
                case "ET":
                  ux = (0, yT.h)();
                  break;
                case "HT":
                  ux = kT.d;
                  break;
                case "Fc": {
                  const Ex = xx.lX();
                  ux = null === Ex ? XT.h : String(Ex);
                  break
                }
                case "Uc":
                case "kc":
                  ux = XT.h;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${Gx}`)
              }
              if (void 0 === ux) throw new Error(`Metric ${Gx} has no value`);
              jx[Gx] = ux
            }
            return jx
          }(this.shell, {
            cpuFrameMs: Ex,
            refreshHz: Hx,
            cpuBottleneck: rx,
            frameIntervalCv: vx,
            ...cx
          }, Tx, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), hx);
        if (Yx = this.shell.writeCmd, Sx = Px.Cd, dx = function(xx) {
            const Ex = (0, GH.f)((0, Kr.k)(xx)),
              Hx = new Uint8Array(jx.Md.BYTES + Ex.length);
            return new DataView(Hx.buffer).setUint16(0, Kr.d.AnalyticsUpdate, !0), Hx.set(Ex, jx.Md.BYTES), Hx
          }(Zx), (0, Er.c)(), !Yx(jx.p.Send, Sx, dx)) return this.unsentPage = hx, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Yx, Sx, dx;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, wT.e), (0, yT.l)(Zx, "wasm", px)
      }
    }
    var Tp = Hx(68),
      pp = Hx(1722),
      hp = Hx(1524),
      Pp = Hx(1987),
      Zp = Hx(4497),
      jp = Hx(1185),
      Yp = Hx(799),
      Sp = Hx(40679),
      dp = Hx(7166);
    const Gp = new Set(["forward", "backward", "left", "right"].flatMap((xx => Tp.l[xx]))),
      ap = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Rp {
      constructor(xx) {
        this.deps = xx, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(xx, Ex, Hx) {
        const Kx = tp(xx, Ex);
        !this.reported && null !== Kx && this.deps.inTouchLayout() && (this.held.add(Kx), this.keys.add(`${xx||"none"}/${Ex}`), this.since ??= Hx)
      }
      keyUp(xx, Ex) {
        const Hx = tp(xx, Ex);
        null !== Hx && this.held.delete(Hx), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(xx) {
        if (this.reported || null === this.since) return;
        const Ex = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Ex) return void this.releaseAll();
        if (xx - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Ex)), this.padInHold ||= this.deps.padActive(), xx - this.since < 1500) return;
        const Hx = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Hx || this.stillHolds++, (Hx || this.stillHolds >= 3) && (this.reported = !0, this.deps.Dp({
          moved: Hx,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Hx ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function tp(xx, Ex) {
      if ("" !== xx) return Gp.has(xx) ? xx : null;
      const Hx = Ex.toLowerCase();
      return ap.has(Hx) ? Hx : null
    }

    function Ap() {
      const xx = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((xx => xx ? [xx.id.slice(0, 60)] : []));
      return xx.length > 0 ? xx.join(" | ") : "none"
    }

    function bp(xx) {
      const Ex = xx.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, hp.logClientLineFromEveryPage)(Ex, {
        ...(0, jp.c)(),
        client: "wasm",
        keys: xx.keys.slice(0, 120),
        holds: String(xx.holds),
        max_speed: xx.maxSpeed.toFixed(2),
        active_device: Kx.d.get("activeInputDevice"),
        pads: Ap().slice(0, 160),
        pad_holds: String(xx.padHolds),
        focused: String(document.hasFocus()),
        site: Yp.siteUsed,
        mobile: String((0, ho.isMobile)()),
        uc: (0, MT.e)(),
        android: String((0, Zp.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Zp.f)(navigator.userAgent))
      })
    }

    function Qp(xx) {
      const Ex = new Rp({
        speed: () => function(xx) {
          if (null === xx || void 0 === xx || !xx.isCoreRunning || !xx.localPlayerAlive()) return null;
          const Ex = xx.api.apiView;
          return Math.hypot(jx.y.localVel(Ex, 0, 0), jx.y.localVel(Ex, 0, 2))
        }(xx()),
        inTouchLayout: () => Kx.d.get("isTouchScreen") && "inGame" === Kx.d.get("gameState") && !(0, Pp.r)(),
        joystickPushed: Sp.d,
        padActive: pp.k,
        Dp: bp
      });
      let Hx = 0;
      const rx = () => {
          window.clearInterval(Hx), Hx = 0
        },
        vx = xx => {
          xx.repeat || (0, dp.e)(xx.target) || (Ex.keyDown(xx.code, xx.key, performance.now()), Ex.timing && 0 === Hx && (Hx = window.setInterval((() => {
            Ex.sample(performance.now()), Ex.done ? fx() : Ex.timing || rx()
          }), 100)))
        },
        Bx = xx => {
          Ex.keyUp(xx.code, xx.key)
        },
        ox = () => {
          Ex.releaseAll()
        };
      window.addEventListener("keydown", vx, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Bx, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", ox);
      const fx = () => {
        rx(), window.removeEventListener("keydown", vx, {
          capture: !0
        }), window.removeEventListener("keyup", Bx, {
          capture: !0
        }), window.removeEventListener("blur", ox)
      };
      return fx
    }
    var np = Hx(43307);

    function wp(xx, Ex, Hx) {
      const Kx = new Map;
      return function(xx, Ex, Hx) {
        var Kx, rx, vx, Bx, ox, fx, cx;
        const Tx = (0, np.b)(xx, Ex, Hx[0], Hx[1], Hx[2]),
          px = Tx ? null !== (Kx = Tx.textCell) && void 0 !== Kx ? Kx : Tx.rect.anchor : Hx,
          hx = Ex(px[0], px[1], px[2]);
        return {
          pos: [Hx[0], Hx[1], Hx[2]],
          noticeboardSpan: Tx && {
            width: Tx.rect.width,
            height: Tx.rect.height
          },
          text: null !== (rx = null === hx || void 0 === hx || null === (vx = hx.persisted) || void 0 === vx || null === (Bx = vx.shared) || void 0 === Bx ? void 0 : Bx.text) && void 0 !== rx ? rx : "",
          textSize: null !== (ox = null === hx || void 0 === hx || null === (fx = hx.persisted) || void 0 === fx || null === (cx = fx.shared) || void 0 === cx ? void 0 : cx.textSize) && void 0 !== ox ? ox : null
        }
      }(((xx, Hx, Kx) => Ex.fT(xx, Hx, Kx)), ((Ex, Hx, rx) => {
        const vx = `${Ex},${Hx},${rx}`;
        return Kx.has(vx) || Kx.set(vx, (0, mK.d)(xx, Ex, Hx, rx)), Kx.get(vx)
      }), Hx)
    }

    function Dp(xx) {
      if (xx === aB.e) return 0;
      const Ex = (0, bB.b)(xx);
      if (void 0 !== Ex && Ex <= hv.MAX_BLOCK_ID) return Ex;
      const Hx = (0, bB.b)(xx.split("|")[0]);
      if (void 0 !== Hx && Hx <= hv.MAX_BLOCK_ID && (0, hv.rootMetaDescOf)(Hx) === xx) return Hx;
      throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Fp = Hx(42247);

    function Xp(xx) {
      const Ex = null !== xx && 0 !== (jx.y.playerFlags(xx.api.apiView, 0) & jx.xd.CursorAim);
      Ex !== (0, Fp.m)() && (0, Fp.C)(Ex, null !== xx)
    }

    function qp(xx) {
      return (0, nv.d)(wv.D, xx)
    }
    var gp = Hx(42435);
    const Vp = new class {
      constructor(xx) {
        this.importGame = xx, this.loads = new Map, this.loaded = new Map
      }
      load(xx) {
        const Ex = (0, vx.Vb)(xx);
        if (!Bx.has(Ex)) return Promise.resolve(void 0);
        let Hx = this.loads.get(Ex);
        return Hx || (Hx = this.importGame(Ex).then((xx => {
          const Hx = xx.default;
          if ("function" !== typeof Hx) throw new Error(`${Ex}'s client code has no default-exported factory`);
          return this.loaded.set(Ex, Hx), Hx
        })).catch((xx => {
          throw this.loads.delete(Ex), xx
        })), this.loads.set(Ex, Hx)), Hx
      }
      loadedFactory(xx) {
        const Ex = (0, vx.Vb)(xx);
        if (!Bx.has(Ex)) return;
        const Hx = this.loaded.get(Ex);
        if (!Hx) throw new Error(`${Ex}'s client code started before it loaded`);
        return Hx
      }
    }((xx => Hx(53016)(`./${xx}/${xx}Client`)));
    let Ip = null,
      lp = null;
    async function yp(xx) {
      Ip ??= Promise.all([Hx.e(126), Hx.e(37)]).then((() => Hx(64126))).then((xx => {
        lp = xx.createDefaultClientPlugins
      }), (xx => {
        throw Ip = null, xx
      })), await Promise.all([Vp.load(xx), Ip])
    }

    function Up(xx) {
      xx.load(new MK(cB, new hB))
    }
    let kp = !1;
    const Mp = new WeakMap;

    function Jp(xx) {
      try {
        xx()
      } catch (Ex) {
        console.error("[bloxd-wasm-client] a session-end step failed", Ex)
      }
    }

    function ep(xx, Ex) {
      ! function() {
        var xx, Ex;
        vB.Howler.volume();
        const Hx = vB.Howler;
        null === (xx = Hx._autoResume) || void 0 === xx || xx.call(Hx), null === (Ex = Hx._autoSuspend) || void 0 === Ex || Ex.call(Hx)
      }();
      const Hx = new ax(Ex.core, Ex.memory, Ex.audio);
      let vx;
      try {
        vx = new gB(Hx, Ex.options)
      } catch (hx) {
        return xx.crash(IB.x, hx), null
      }(0, cx.i)(VB(Hx, vx));
      const Bx = new Cc({
        running: xx,
        api: Hx,
        core: Ex.core,
        memory: Ex.memory,
        staleOr: Ex.staleOr,
        reportFault: Ex.reportReplayFault,
        options: Ex.options,
        sessionInfo: Ex.sessionInfo,
        replayShaderPack: Ex.replayShaderPack
      });
      (0, Pv.G)();
      const px = new iv({
        api: Hx,
        tables: vx,
        sessionInfo: Ex.sessionInfo,
        gameFactory: xx => Vp.loadedFactory(xx),
        defaultPlugins: (xx, Ex, Hx, Kx) => {
          if (null === lp) throw new Error("The default plugins started before they loaded");
          return lp(xx, Ex, Hx, Kx)
        },
        serverOptions: Ex.options,
        onNetEvent: xx => {
          Bx.netEvent(xx), Ex.onNetEvent(xx)
        },
        playSound: (xx, Hx, Kx, rx, vx, Bx, ox) => Ex.audio.playGame(xx, Hx, Kx, rx, vx, Bx, ox),
        preloadSounds: xx => {
          Ex.audio.preload(qK(xx))
        },
        onSessionEnd: () => {
          Jp(rx.j), Jp(GB), Jp((() => {
            Kx.d.set({
              openInGameMenuName: null
            })
          })), Jp((() => {
            Ex.audio.endSession()
          }))
        },
        beforeWrite: Ex.beforeWrite,
        beforeOp: Ex.beforeOp,
        cameraScreen: dB,
        showCameraFacing: uB,
        reportCameraFault: Ex.reportCameraFault,
        onEventOverflow: Ex.onEventOverflow,
        screenBandY: fx.i,
        replayEntities: Bx.entityHooks,
        hasPackModel: Ex.hasPackModel,
        connectionSuspended: Ex.connectionSuspended
      });
      return px.attach(xx), Mp.set(px, Bx), sv(px.items, Ex.audio), Ex.audio.preload(qK(KB)),
        function(xx) {
          xx.setClientFreeCameraGrant("isDev", !1);
          const Ex = Ex => {
            xx.setClientFreeCameraGrant("hasDeveloperRank", Ex.playerHasRank("developer"))
          };
          Lp.set(xx, (0, ox.p)("userContextUpdated", Ex))
        }(px), kp || (kp = !0, (0, ox.p)("appManagerUpdated|openInGameMenuName", (xx => {
          !xx && (0, Tx.n)().includes(Tx.b) && (0, Tx.o)(Tx.b)
        }))), px
    }

    function mp(xx) {
      try {
        xx.closeGame()
      } finally {
        var Ex, Hx;
        null === (Ex = Mp.get(xx)) || void 0 === Ex || Ex.stop(), Mp.delete(xx), null === (Hx = Lp.get(xx)) || void 0 === Hx || Hx(), Lp.delete(xx)
      }
    }
    const Lp = new WeakMap
  },
  42252: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Rx,
      d: () => hx,
      f: () => Gx,
      h: () => ax,
      l: () => ux,
      n: () => tx
    });
    var Kx = Hx(852),
      rx = Hx(25),
      vx = Hx(30),
      Bx = Hx(5400),
      ox = Hx(1520),
      fx = Hx(37380),
      cx = Hx(939),
      Tx = Hx(113),
      px = Hx(849);

    function hx() {
      var xx;
      const Ex = (0, Bx.A)(),
        Hx = function(xx, Ex) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, Bx.s)(xx.pixelScale, Ex),
            pixelated: (0, Bx.r)(xx.pixelSmoothing)
          }
        }(rx.d.get("clientEscMenuOptions"), Ex);
      return Hx.sampleCount > 1 && (0, fx.c)() && (Hx.sampleCount = 1), Hx.n = null !== (xx = (0, fx.n)()) && void 0 !== xx ? xx : Hx.n, Kx.g.includes((0, Tx.getSoftwareRenderer)()) && (Hx.sampleCount = 1, Hx.n = Math.max(Hx.n, (0, Bx.s)(px.v.pixelScale, Ex))), Hx
    }
    let Px = null,
      Zx = null;
    const jx = new Set;
    let Yx = null;

    function Sx() {
      for (const xx of jx) xx()
    }

    function dx() {
      if (null === Px) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Zx = xx, Px = new Bx.d(xx, Sx)
      }
      return Px
    }

    function Gx(xx) {
      const Ex = (0, Bx.l)(),
        [Hx, Kx] = dx().size(Ex);
      return (0, Bx.h)(Hx, Kx, Ex, xx.n)
    }

    function ux(xx) {
      var Ex, Hx, Kx, rx;
      const vx = (0, Bx.l)(),
        [fx, cx] = dx().size(vx);
      if (fx <= 0 || cx <= 0) return null;
      const Tx = (0, Bx.h)(fx, cx, vx, hx().n);
      return (0, Bx.f)(xx, Tx), xx.style.left = `${null!==(Ex=null===(Hx=Yx)||void 0===Hx?void 0:Hx.rect.left)&&void 0!==Ex?Ex:0}px`, xx.style.top = `${null!==(Kx=null===(rx=Yx)||void 0===rx?void 0:rx.rect.top)&&void 0!==Kx?Kx:0}px`, (0, ox.fb)(xx.style, Yx), Tx
    }

    function ax(xx) {
      Yx = xx, dx(), (0, ox._)(Zx.style, xx, ""), Sx()
    }

    function Rx(xx, Ex) {
      xx.style.imageRendering = (0, Bx.D)(Ex.pixelated)
    }

    function tx(xx, Ex) {
      const Hx = (0, vx.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          Rx(xx, hx()), Ex()
        })),
        Kx = (0, fx.w)(Ex),
        rx = (0, cx.q)(Ex);
      return dx(), jx.add(Ex), () => {
        Hx(), Kx(), rx(), jx.delete(Ex)
      }
    }
  },
  42323: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx,
      f: () => Rx,
      i: () => Tx,
      k: () => nx,
      l: () => Px,
      p: () => Qx,
      r: () => Dx,
      v: () => Fx
    });
    var Kx = Hx(3148),
      rx = Hx(5356);
    const vx = 8388608,
      Bx = 65536;
    const ox = 1e3,
      fx = 3e4;
    class cx extends Error {
      constructor(xx, Ex, Hx) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${Ex} failed`, Hx), this.stage = xx, this.source = Ex, this.name = "ShellImageError"
      }
    }
    async function Tx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.F,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Zx(await px(xx, Ex), "string" === typeof xx ? xx : null, Hx)
    }
    async function px(xx, Ex) {
      if ("string" !== typeof xx) return xx;
      try {
        return await Ex(xx)
      } catch (Hx) {
        throw new cx("fetch", xx, {
          cause: Hx
        })
      }
    }
    let hx = null;

    function Px(xx) {
      hx = xx
    }
    async function Zx(xx, Ex, Hx) {
      const Kx = hx,
        rx = null === Kx ? 0 : performance.now();
      let vx, Bx = 0;
      try {
        const Ex = new Blob([xx.slice()], {
            type: "image/png"
          }),
          rx = createImageBitmap(Ex, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Hx
          });
        Bx = null === Kx ? 0 : performance.now(), vx = await rx
      } catch (ox) {
        throw new cx("decode", null !== Ex && void 0 !== Ex ? Ex : `${xx.byteLength} bytes`, {
          cause: ox
        })
      }
      if (null !== Kx) try {
        Kx({
          url: Ex,
          bytes: xx.byteLength,
          width: vx.width,
          height: vx.height,
          startMs: rx,
          returnedMs: Bx,
          resolvedMs: performance.now()
        })
      } catch (fx) {
        console.warn("an image decode listener threw", fx)
      }
      return vx
    }
    let jx = null;
    const Yx = new Map;
    let Sx = 1;
    const dx = new Map,
      Gx = new Map,
      ux = new Map;
    let ax = null;

    function Rx(xx) {
      var Ex;
      if (jx = xx, null !== xx) {
        null === (Ex = xx.Y_) || void 0 === Ex || Ex.call(xx, bx);
        for (const [Ex, Hx] of Yx) tx(xx, Ex, Hx);
        Yx.clear()
      }
    }

    function tx(xx, Ex, Hx) {
      dx.has(Ex) && void 0 !== xx.A_ ? xx.A_(Ex, Hx) : xx.S_(Ex, Hx)
    }

    function Ax(xx, Ex) {
      jx ? tx(jx, xx, Ex) : Yx.set(xx, Ex)
    }

    function bx(xx) {
      const Ex = dx.get(xx);
      void 0 === Ex || Ex.decoding || (Ex.decoding = !0, Zx(Ex.bytes, Ex.url, Ex.orientation).then((Hx => {
        Ex.decoding = !1, dx.get(xx) === Ex ? (Ex.failures = 0, Ax(xx, Hx)) : Hx.close()
      }), (Hx => {
        Ex.decoding = !1, Ex.failures++, 1 === Ex.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Hx), setTimeout((() => {
          bx(xx)
        }), Math.min(ox * 2 ** (Ex.failures - 1), fx))
      })))
    }

    function Qx(xx) {
      const Ex = Sx++;
      return Ax(Ex, xx), Ex
    }
    async function nx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.F,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (vx && "string" === typeof Ex && function() {
          if (null === ax) {
            if ("undefined" === typeof window) return !1;
            let xx = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === xx) try {
              xx = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ax = "off" !== xx
          }
          return ax
        }()) {
        const Kx = function(xx, Ex, Hx, Kx) {
          const rx = `${Hx} ${xx}`,
            vx = Gx.get(rx);
          if (void 0 === vx) {
            const vx = {
              key: rx,
              holders: new Set([Kx]),
              loaded: wx(xx, Ex, Hx, !0)
            };
            return Gx.set(rx, vx), vx.loaded.then((xx => {
              ux.set(xx.id, vx)
            }), (() => {
              Gx.get(rx) === vx && Gx.delete(rx)
            })), vx.loaded
          }
          if (vx.holders.has(Kx)) return null;
          return vx.holders.add(Kx), vx.loaded.catch((() => wx(xx, Ex, Hx, !0)))
        }(Ex, Hx, rx, xx);
        if (null !== Kx) return Kx
      }
      return wx(Ex, Hx, rx, vx)
    }
    async function wx(xx, Ex, Hx, Kx) {
      const ox = "string" === typeof xx ? xx : null,
        fx = await px(xx, Ex),
        cx = await Zx(fx, ox, Hx),
        {
          width: Tx,
          height: hx
        } = cx,
        Px = Sx++;
      return Kx && Tx * hx * 4 >= ((0, rx.g)() ? Bx : vx) && dx.set(Px, {
        bytes: fx.slice(),
        url: ox,
        orientation: Hx,
        decoding: !1,
        failures: 0
      }), Ax(Px, cx), {
        id: Px,
        width: Tx,
        height: hx
      }
    }

    function Dx(xx, Ex) {
      const Hx = ux.get(Ex);
      void 0 !== Hx && (!Hx.holders.delete(xx) || Hx.holders.size > 0) || Xx(Ex)
    }

    function Fx(xx) {
      const Ex = ux.get(xx);
      void 0 !== Ex && Ex.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${xx} is shared: releaseHeldImage releases it once its last holder does`) : Xx(xx)
    }

    function Xx(xx) {
      var Ex;
      const Hx = ux.get(xx);
      void 0 !== Hx && (ux.delete(xx), Gx.get(Hx.key) === Hx && Gx.delete(Hx.key)), dx.delete(xx);
      const Kx = Yx.get(xx);
      if (Kx) return Kx.close(), void Yx.delete(xx);
      null === (Ex = jx) || void 0 === Ex || Ex.b_(xx)
    }
  },
  37162: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      c: () => ox,
      g: () => Bx,
      h: () => rx,
      i: () => Kx
    });
    const Kx = {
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
      rx = "/textures/dayNight/sun.png",
      vx = "/textures/dayNight/moon.png",
      Bx = "/textures/dayNight/stars",
      ox = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  44395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      f: () => vx,
      i: () => ox,
      k: () => Bx,
      l: () => cx
    });
    const Kx = 64,
      rx = 8e3,
      vx = 20,
      Bx = 10,
      ox = 5e3,
      fx = ox + 3e3;

    function cx(xx, Ex) {
      const Hx = JSON.stringify(Ex);
      return 0 === xx.length || xx.length > Kx || Hx.length > rx ? (console.error(`Not sending game message ${JSON.stringify(xx.slice(0,Kx))}: its type must be 1-${Kx} characters and its data's JSON at most ${rx} (${Hx.length})`), null) : {
        LB: xx,
        OB: Hx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);