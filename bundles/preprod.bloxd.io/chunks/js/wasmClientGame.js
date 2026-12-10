export const id = 79;
export const ids = [79];
export const modules = {
  52843: (rr, Wr, or) => {
    var mr = {
      "./bedwars/bedwarsClient": [63931, 201, 135, 11],
      "./bridgeBattle/bridgeBattleClient": [64048, 12],
      "./buildAFactory2/buildAFactory2Client": [64054, 101, 98, 100, 102, 99, 194, 13],
      "./carDash/carDashClient": [64081, 102, 14],
      "./classic/classicClient": [64088, 15],
      "./classic/smp2/smp2Client": [64095, 16],
      "./clutch/clutchClient": [64112, 17],
      "./containmentBreach/containmentBreachClient": [64120, 18],
      "./cooking/cookingClient": [64270, 19],
      "./defusal/defusalClient": [64279, 20],
      "./frontline/frontlineClient": [64283, 101, 98, 100, 102, 99, 252, 21],
      "./goalRush/goalRushClient": [64305, 22],
      "./greenville/greenvilleClient": [64309, 193, 237, 23],
      "./hideseek/hideseekClient": [64417, 24],
      "./luckyBedwars/luckyBedwarsClient": [64421, 25],
      "./murderMystery/murderMysteryClient": [64423, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [64429, 27],
      "./oneBlock/oneBlockClient": [64431, 28],
      "./plots/plotsClient": [64446, 318, 194, 29],
      "./pvpCiv/pvpCivClient": [64524, 30],
      "./secretSanta/secretSantaClient": [64528, 193, 31],
      "./shooting/shootingClient": [64549, 135, 252, 32],
      "./skyIslands/skyIslandsClient": [64551, 33],
      "./skyblock/skyblockClient": [64553, 101, 287, 126, 237, 34],
      "./snowballForts/snowballFortsClient": [64651, 193, 35],
      "./tsunami/tsunamiClient": [64654, 36]
    };

    function xr(rr) {
      if (!or.o(mr, rr)) return Promise.resolve().then((() => {
        var Wr = new Error("Cannot find module '" + rr + "'");
        throw Wr.code = "MODULE_NOT_FOUND", Wr
      }));
      var Wr = mr[rr],
        xr = Wr[0];
      return Promise.all(Wr.slice(1).map(or.e)).then((() => or(xr)))
    }
    xr.keys = () => Object.keys(mr), xr.id = 52843, rr.exports = xr
  },
  40527: (rr, Wr, or) => {
    function mr(rr, Wr, or, mr) {
      return !(or && !rr.aimable) && (!Wr || rr.gun && "head" !== mr)
    }

    function xr(rr) {
      return Math.max(.1 * rr, 1)
    }

    function Vr(rr, Wr) {
      return !rr && Wr
    }
    or.d(Wr, {
      c: () => Vr,
      d: () => xr,
      g: () => mr
    })
  },
  40530: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      f: () => Zr
    });
    let mr = null;
    const xr = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Vr = {
        crosshairAccuracy: rr => {
          const Wr = xr.crosshairAccuracy.at(-1);
          Wr ? Wr.hook(rr) : mr = rr
        },
        turnDamageIndicators: rr => {
          var Wr;
          null === (Wr = xr.turnDamageIndicators.at(-1)) || void 0 === Wr || Wr.hook(rr)
        },
        turnSoundCues: rr => {
          var Wr;
          null === (Wr = xr.turnSoundCues.at(-1)) || void 0 === Wr || Wr.hook(rr)
        }
      };

    function Zr(rr, Wr) {
      const or = {
          hook: Wr
        },
        Zr = xr[rr];
      if (Zr.push(or), "crosshairAccuracy" === rr && null !== mr) {
        const rr = mr;
        mr = null, Vr.crosshairAccuracy(rr)
      }
      return () => {
        const rr = Zr.indexOf(or); - 1 !== rr && Zr.splice(rr, 1)
      }
    }

    function dr() {
      return Vr
    }
  },
  52836: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      c: () => xr
    });
    const mr = new Map;

    function xr(rr, Wr) {
      mr.set(rr, Wr)
    }

    function Vr(rr) {
      return rr ? mr.get(rr) : void 0
    }
  },
  37320: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(20);

    function xr(rr, Wr) {
      return rr && !Wr
    }

    function Vr() {
      return xr(mr.d.get("isTouchScreen"), mr.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40066: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      f: () => dr,
      i: () => gr,
      j: () => Rr,
      n: () => pr
    });
    var mr = or(705),
      xr = or(2106),
      Vr = or(7003);
    class Zr {
      constructor(rr, Wr) {
        this.width = rr, this.capacity = Wr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Wr)
      }
      push(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = this.data,
          mr = this.next * this.width;
        for (let xr = 0; xr < this.width; xr++) or[mr + xr] = rr[Wr + xr];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const or = [],
          mr = (this.next - this.size + this.capacity) % this.capacity;
        for (let xr = 0; xr < this.size; xr++) {
          const Vr = (mr + xr) % this.capacity * this.width;
          this.data[Vr + rr] >= Wr && or.push(Array.from(this.data.subarray(Vr, Vr + this.width)))
        }
        return or
      }
      lines() {
        return this.rows().map((rr => rr.join(",")))
      }
    }
    const dr = 16,
      Rr = {
        idle: 0,
        pn: 1,
        ror: 2,
        Wor: 3,
        LE: 4
      },
      gr = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Xr = {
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
      nr = 12e3,
      Sr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Er = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Nr = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ur = ["nowMs", "change", "count"];

    function zr(rr) {
      return "js" === rr ? Xr.jsClient : Xr.wasmClient
    }
    class Dr {
      constructor() {
        this.steps = new Zr(dr, nr), this.events = new Zr(Er.length, nr), this.frames = new Zr(Br.length, nr), this.cameraSets = new Zr(Vr.e, 256), this.changes = new Zr(Ur.length, 256)
      }
    }
    const pr = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Er.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(rr, Wr) {
        this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zr(rr)) : Wr && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Xr.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Dr, null !== this.startedClient && this.changeAt(this.startedAtMs, zr(this.startedClient), 1))
      }
      step(rr, Wr) {
        var or;
        rr[Wr + 6] !== Rr.LE && (null === (or = this.rings) || void 0 === or || or.steps.push(rr, Wr))
      }
      cameraSet(rr, Wr) {
        var or;
        null === (or = this.rings) || void 0 === or || or.cameraSets.push(rr, Wr)
      }
      mouseMove(rr, Wr) {
        const or = this.rings;
        if (null === or) return;
        const mr = this.sample;
        mr[0] = rr.timeStamp, mr[1] = performance.now(), mr[2] = rr.movementX, mr[3] = rr.movementY, mr[4] = Wr ? 1 : 0, or.events.push(mr)
      }
      frame(rr, Wr, or, mr) {
        const xr = this.rings;
        if (null === xr || mr === gr.none) return;
        const Vr = this.sample;
        Vr[0] = performance.now(), Vr[1] = rr, Vr[2] = Wr, Vr[3] = or, Vr[4] = mr, xr.frames.push(Vr)
      }
      change(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), rr, Wr)
      }
      changeAt(rr, Wr, or) {
        const mr = this.rings;
        if (null === mr) return;
        const xr = this.sample;
        xr[0] = rr, xr[1] = Wr, xr[2] = or, mr.changes.push(xr)
      }
      dumpText() {
        var rr, Wr;
        const or = this.rings;
        return [`look records (${this.startedClient}): ${Sr.join(",")}`, ...null !== (rr = null === or || void 0 === or ? void 0 : or.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${Er.join(",")}`, ...null !== (Wr = null === or || void 0 === or ? void 0 : or.events.lines()) && void 0 !== Wr ? Wr : []].join("\n")
      }
      toJson(rr, Wr) {
        var or;
        const xr = rr - 6e4,
          Vr = this.rings,
          Zr = function(rr, Wr) {
            var or;
            let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.rows(mr, xr)) && void 0 !== or ? or : [];
            return {
              columns: Wr,
              fromMs: 0 === Vr.length ? null : Vr[0][mr],
              rows: Vr
            }
          };
        return {
          version: mr.b,
          client: null !== (or = this.startedClient) && void 0 !== or ? or : "not started",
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
          nE: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Wr,
          outcomes: Rr,
          frameKinds: gr,
          changes: Xr,
          lookSteps: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.steps, Sr),
          mouseMoves: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.events, Er, 1),
          frames: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.frames, Br),
          cameraSets: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.cameraSets, Nr),
          pageChanges: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.changes, Ur)
        }
      }
      save(rr) {
        const Wr = JSON.stringify(this.toJson(performance.now(), rr));
        (0, xr.d)(new Blob([Wr], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44179: (rr, Wr, or) => {
    function mr(rr) {
      switch (rr.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    or.d(Wr, {
      e: () => xr,
      i: () => Vr,
      k: () => mr
    });
    const xr = 4,
      Vr = 3
  },
  11574: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(20),
      xr = or(1087),
      Vr = or(103);

    function Zr() {
      const rr = mr.d.get("clientEscMenuOptions");
      return mr.d.get("isTouchScreen") || (0, Vr.isMobile)() ? (0, xr.s)(rr) : rr.mouseSensitivity
    }
  },
  52831: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      f: () => xr
    });
    const mr = ["recording", "freecam", "keyframe"];

    function xr() {
      const rr = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(rr[1]) << 32n | BigInt(rr[0])
    }
  },
  37305: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      g: () => Rr
    });
    var mr = or(20);
    const xr = 24,
      Vr = "farNametags",
      Zr = 1e5;

    function dr() {
      var rr;
      return null === (rr = mr.d.get("showDistantNametags")) || void 0 === rr || rr
    }

    function Rr() {
      var rr;
      return null !== (rr = function() {
        const rr = new URLSearchParams(window.location.search).get(Vr),
          Wr = null === rr || "" === rr ? NaN : Number(rr);
        return Number.isFinite(Wr) && Wr >= 0 ? Math.min(Wr, Zr) : null
      }()) && void 0 !== rr ? rr : dr() ? 0 : xr
    }
  },
  44174: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      blockIdOf: () => On,
      clearWasmCameraScreen: () => lZ,
      creativeItemIds: () => NV.creativeItemIds,
      decodeMapSettings: () => cn,
      drainTextRerasters: () => rX.d,
      enchantmentPerksOf: () => NV.enchantmentPerksOf,
      endGameHost: () => un,
      followCursorAim: () => hn,
      followMenuPrefs: () => ld,
      loadAudio: () => vn,
      loadClientGame: () => In,
      loadTextIcons: () => rX.f,
      rasterText: () => jg.b,
      readBoardToEdit: () => wn,
      readDrawCensus: () => bn.e,
      setTextHost: () => rX.o,
      setTextLocalPlayer: () => rX.r,
      showInCreativeInvenOf: () => NV.showInCreativeInvenOf,
      startGameHost: () => Hn,
      startShellAnalytics: () => gn,
      startSkyFeed: () => FX,
      textChanged: () => rX.w,
      warmText: () => jg.h,
      wasmCameraScreen: () => LZ,
      watchTouchWalkKeys: () => An
    });
    or(40287);
    var mr = or(20),
      xr = or(40613),
      Vr = or(423);
    const Zr = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var dr = or(25),
      Rr = or(5724),
      gr = or(40608),
      Xr = or(1432),
      nr = or(691),
      Sr = or(43143),
      Er = or(6995),
      Br = or(39841),
      Nr = or(41910);
    const Ur = Nr.Nb / 4,
      zr = Nr.l.PlaySound,
      Dr = Nr.l.SoundReset,
      pr = Er.cb.ReplayFailed,
      Kr = Er.cb.RecorderEvent;
    class Lr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = rr, this.memory = Wr, this.audio = or, this.serverIds = new Int32Array(256).fill(Nr.ld), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Nr.q.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Nr.X(rr, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.mWr(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(rr, Wr) {
        const or = this.eventView();
        return new Uint8Array(or.buffer, or.byteOffset + rr, Wr)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Nr.q.localId(this.apiView, 0)
      }
      localDeaths() {
        return Nr.q.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const rr = this.apiView,
          Wr = Nr.q.entRenderPtr(rr, 0),
          or = Nr.q.entVisPtr(rr, 0),
          mr = Nr.q.entCapacity(rr, 0);
        if (Wr !== this.renderPtr || or !== this.visPtr || mr !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Wr, this.visPtr = or, this.capacity = mr, this.renderBuffer = this.buffer;
          const rr = this.memoryView(Float32Array, Wr, mr * Ur, "the render array"),
            xr = this.memoryView(Uint8Array, or, mr, "the visibility array");
          this.renderCapacity = rr && xr ? mr : 0, this.render = rr && xr ? rr : new Float32Array(0), this.vis = rr && xr ? xr : new Uint8Array(0)
        }
      }
      memoryView(rr, Wr, or, mr) {
        try {
          return (0, Br.o)(rr, this.memory().buffer, Wr, or, mr)
        } catch (xr) {
          return this.keepCorruption(xr), null
        }
      }
      memoryData(rr, Wr, or, mr) {
        try {
          return (0, Br.g)(this.memory().buffer, rr, Wr, or, mr)
        } catch (xr) {
          return this.keepCorruption(xr), null
        }
      }
      scratchData(rr, Wr) {
        const or = this.scratch(),
          mr = this.scratchView;
        return (null === mr || void 0 === mr ? void 0 : mr.buffer) === this.memory().buffer && mr.byteOffset === or && mr.byteLength >= rr ? mr : (this.scratchView = this.memoryData(or, rr, 8, Wr), this.scratchView)
      }
      reportCorruption(rr) {
        this.keepCorruption(new Br.e(rr))
      }
      keepCorruption(rr) {
        if (!(rr instanceof Br.e)) throw rr;
        this.corruption ??= rr
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(rr, Wr, or) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: mr,
          len: xr
        } = rr;
        this.eventsPtr = mr, this.eventsLen = xr, this.eventsBuffer = null;
        const Vr = this.eventView();
        for (let gr = 0; gr < xr;) {
          const rr = Vr.getUint32(gr, !0),
            or = 65535 & rr,
            mr = rr >>> 16,
            xr = gr + Er.bb;
          if (or === Nr.l.EntitySpawned) {
            var Zr;
            if (mr !== Nr.Rb.BYTES) throw Cr(or, gr, mr);
            const rr = Nr.Rb.serverId(Vr, xr);
            this.spawned(rr, Nr.Rb.index(Vr, xr), Nr.Rb.kind(Vr, xr)), null === (Zr = Wr.entityAdded) || void 0 === Zr || Zr.call(Wr, rr)
          } else if ((or === Nr.l.ChunkSlot || or === Nr.l.EntityInfoChanged) && !(0, Nr.re)(or, Vr, xr, mr, Wr)) throw Cr(or, gr, mr);
          gr = xr + (0, Er.Je)(mr)
        }
        try {
          var dr;
          null === (dr = Wr.afterPrescan) || void 0 === dr || dr.call(Wr), this.throwCorruption(), !or() && this.dispatch(rr, Wr, or) && (this.throwCorruption(), this.applyListener(), Wr.afterWalk(rr.kind)), this.throwCorruption()
        } catch (Rr) {
          throw Rr instanceof Br.e && (this.corruption ??= Rr), Rr
        } finally {
          or() || null !== this.corruption || this.applyDespawns(xr, Wr)
        }
      }
      applyDespawns(rr, Wr) {
        const or = this.eventView();
        for (let xr = 0; xr < rr;) {
          const rr = or.getUint32(xr, !0),
            Vr = xr + Er.bb;
          if ((65535 & rr) === Nr.l.EntityDespawned && rr >>> 16 === Nr.Rb.BYTES) {
            const rr = Nr.Rb.serverId(or, Vr);
            var mr;
            if (this.despawned(rr, Nr.Rb.index(or, Vr))) null === (mr = Wr.entityRemoved) || void 0 === mr || mr.call(Wr, rr)
          }
          xr = Vr + (0, Er.Je)(rr >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(rr, Wr, or) {
        const {
          len: mr,
          net: xr,
          netOffsets: Vr
        } = rr;
        let Zr = this.eventView(),
          dr = 0;
        for (let Qr = 0; Qr < mr;) {
          const rr = Zr.getUint32(Qr, !0),
            mr = 65535 & rr,
            Fr = rr >>> 16,
            Ar = Qr + Er.bb;
          let fr = !1;
          if (dr < xr.length && Vr[dr] === Qr) Wr.netEvent(xr[dr]), dr++, fr = !0;
          else if (mr === Er.cb.LocalPlayerBound) {
            var Rr;
            if (Fr !== Er.Zb) throw Cr(mr, Qr, Fr);
            null === (Rr = Wr.localPlayerBound) || void 0 === Rr || Rr.call(Wr, Zr.getInt32(Ar, !0)), fr = !0
          } else if (mr === Er.cb.LocalHurt) {
            var gr;
            if (Fr !== Er.Xb) throw Cr(mr, Qr, Fr);
            null === (gr = Wr.localHurt) || void 0 === gr || gr.call(Wr, Zr.getInt32(Ar, !0), Zr.getFloat32(Ar + 4, !0), Zr.getUint32(Ar + 8, !0)), fr = !0
          } else if (mr === Er.cb.AttackHit) {
            var Xr;
            if (Fr !== Er.d) throw Cr(mr, Qr, Fr);
            const rr = Zr.getFloat32(Ar, !0),
              or = Zr.getFloat32(Ar + 4, !0),
              xr = Zr.getFloat32(Ar + 8, !0),
              Vr = Zr.getUint32(Ar + 12, !0);
            null === (Xr = Wr.attackHit) || void 0 === Xr || Xr.call(Wr, rr, or, xr, 0 !== (Vr & Er.l.Crit), 0 !== (Vr & Er.l.HitSelf))
          } else if (mr === Er.cb.PhysicsType) {
            var nr;
            if (Fr !== Er.uc) throw Cr(mr, Qr, Fr);
            null === (nr = Wr.physicsType) || void 0 === nr || nr.call(Wr, Zr.getUint32(Ar, !0), Zr.getInt32(Ar + 4, !0)), fr = !0
          } else if (mr === Er.cb.VehicleEffect) {
            var Sr;
            const rr = ar(Zr, Ar, Fr);
            if (null === rr) throw Cr(mr, Qr, Fr);
            null === (Sr = Wr.vehicleEffect) || void 0 === Sr || Sr.call(Wr, rr.op, rr.name, rr.icon, rr.level, rr.durationMs), fr = !0
          } else if (mr === Er.cb.ZoomChanged) {
            var Br;
            if (Fr !== Er.ke) throw Cr(mr, Qr, Fr);
            null === (Br = Wr.zoomChanged) || void 0 === Br || Br.call(Wr, Zr.getFloat32(Ar, !0), Zr.getUint8(Ar + 4)), fr = !0
          } else if (mr === Er.cb.ZoomDisabled) {
            var Ur;
            if (0 !== Fr) throw Cr(mr, Qr, Fr);
            null === (Ur = Wr.zoomDisabled) || void 0 === Ur || Ur.call(Wr), fr = !0
          } else if (mr === Er.cb.BhopDisabled) {
            var Lr;
            if (0 !== Fr) throw Cr(mr, Qr, Fr);
            null === (Lr = Wr.bhopDisabled) || void 0 === Lr || Lr.call(Wr), fr = !0
          } else if (mr === Er.cb.GameCamera) {
            var lr;
            null === (lr = Wr.gameCamera) || void 0 === lr || lr.call(Wr, new Uint8Array(Zr.buffer, Zr.byteOffset + Ar, Fr).slice()), fr = !0
          } else if (mr === Nr.l.ChunkSlot || mr === Nr.l.EntityInfoChanged);
          else if (mr >= zr && mr <= Dr) {
            if (this.audio && !this.audio.onAudioEvent(mr, Zr, Ar, Fr)) throw Cr(mr, Qr, Fr)
          } else if (mr >= pr && mr <= Kr) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(mr, Zr, Ar, Fr)) throw Cr(mr, Qr, Fr);
              fr = !0
            }
          } else if (mr >= Nr.Cd && mr <= Nr.Dd && mr !== Er.cb.EnvLighting) {
            if (!(0, Nr.re)(mr, Zr, Ar, Fr, Wr)) throw Cr(mr, Qr, Fr);
            fr = !0
          }
          if (fr) {
            if (or()) return !1;
            Zr = this.eventView()
          }
          Qr = Ar + (0, Er.Je)(Fr)
        }
        return !or()
      }
      applyListener() {
        var rr;
        if (!this.audio) return;
        const Wr = Nr.q.audioViewPtr(this.apiView, 0),
          or = this.memory().buffer;
        let mr = this.audioView;
        (null === (rr = mr) || void 0 === rr ? void 0 : rr.buffer) === or && mr.byteOffset === Wr || (mr = (0, Br.g)(or, Wr, Nr.u.BYTES, 8, "the audio view"), this.audioView = mr), mr && this.audio.applyListener(mr)
      }
      indexOf(rr) {
        return this.indexById.get("number" === typeof rr ? rr : +rr)
      }
      isLocal(rr) {
        return rr !== Nr.ld && rr === Nr.q.localId(this.apiView, 0)
      }
      GK(rr) {
        const Wr = [0, 0, 0];
        return this.readPosition("number" === typeof rr ? rr : +rr, Wr) ? Wr : null
      }
      readPosition(rr, Wr) {
        const or = this.apiView;
        if (void 0 !== this.indexById.get(rr) && this.isLocal(rr)) {
          for (let rr = 0; rr < 3; rr++) Wr[rr] = Nr.q.localPos(or, 0, rr);
          return !0
        }
        return this.readDrawnPosition(rr, Wr)
      }
      readDrawnPosition(rr, Wr) {
        const or = this.apiView,
          mr = this.indexById.get(rr);
        if (void 0 === mr || mr >= this.renderCapacity) return Wr[0] = Wr[1] = Wr[2] = NaN, !1;
        const xr = mr * Ur;
        for (let Vr = 0; Vr < 3; Vr++) Wr[Vr] = this.render[xr + Vr] + Nr.q.origin(or, 0, Vr);
        return !0
      }
      checkValid(rr) {
        return void 0 !== this.indexOf(rr)
      }
      isAlive(rr) {
        const Wr = this.indexOf(rr);
        if (void 0 === Wr) return null;
        if (this.ensureViews(), Wr >= this.renderCapacity) return null;
        const or = this.vis[Wr];
        return 0 === or ? null : 0 !== (or & Nr.qe.Alive)
      }
      getEntityType(rr) {
        const Wr = this.indexOf(rr);
        return void 0 === Wr ? this.isLocal("number" === typeof rr ? rr : +rr) ? "Player" : null : Qr(this.kinds[Wr])
      }
      spawned(rr, Wr, or) {
        if (Wr >= 1048576) throw new Br.e(`entity ${rr} spawned at index ${Wr}`);
        this.ensureIndex(Wr), this.serverIds[Wr] === rr && null !== this.idStr[Wr] || (this.idStr[Wr] = String(rr)), this.serverIds[Wr] = rr, this.kinds[Wr] = or, this.indexById.set(rr, Wr)
      }
      despawned(rr, Wr) {
        let or = !1;
        return this.indexById.get(rr) === Wr && (this.indexById.delete(rr), or = !0), Wr < this.serverIds.length && this.serverIds[Wr] === rr && (this.serverIds[Wr] = Nr.ld, this.kinds[Wr] = 0, this.idStr[Wr] = null), or
      }
      ensureIndex(rr) {
        const Wr = this.serverIds.length;
        if (rr < Wr) return;
        let or = 2 * Wr;
        for (; or <= rr;) or *= 2;
        const mr = new Int32Array(or).fill(Nr.ld);
        mr.set(this.serverIds), this.serverIds = mr;
        const xr = new Uint16Array(or);
        xr.set(this.kinds), this.kinds = xr;
        for (let Vr = Wr; Vr < or; Vr++) this.idStr.push(null)
      }
      eventView() {
        const rr = this.memory().buffer;
        return rr !== this.eventsBuffer && (this.eventsBuffer = rr, this.events = new DataView(rr, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const rr = this.memory().buffer;
        this.buffer = rr, this.viewPtr < 0 && (this.viewPtr = this.core.K3()), this.view = new DataView(rr, this.viewPtr, Nr.q.BYTES), this.rereadDirectory()
      }
    }

    function lr(rr) {
      return rr >>> Nr.b === Nr.n.Item
    }

    function Qr(rr) {
      var Wr, or;
      const mr = rr & Nr.d;
      switch (rr >>> Nr.b) {
        case Nr.n.Lifeform:
          return null !== (Wr = nr.e[mr]) && void 0 !== Wr ? Wr : null;
        case Nr.n.Throwable:
          return null !== (or = Sr.m[mr]) && void 0 !== or ? or : null;
        case Nr.n.Mesh:
          return "Mesh";
        case Nr.n.Audio:
          return "AudioEntity";
        case Nr.n.Item:
          return "Item";
        default:
          return null
      }
    }
    const Fr = new TextDecoder;

    function ar(rr, Wr, or) {
      if (or < Er.Sd.HEAD_BYTES) return null;
      const mr = rr.getUint32(Wr, !0),
        xr = rr.getUint32(Wr + 20, !0),
        Vr = rr.getUint32(Wr + 24, !0),
        Zr = Er.Sd.HEAD_BYTES + (0, Er.Je)(xr);
      if (mr !== Er.Sd.UPDATE && mr !== Er.Sd.REMOVE || xr > or || Zr + Vr > or) return null;
      const dr = (or, mr) => Fr.decode(new Uint8Array(rr.buffer, rr.byteOffset + Wr + or, mr)),
        Rr = rr.getFloat64(Wr + 12, !0);
      return {
        op: mr,
        level: rr.getFloat64(Wr + 4, !0),
        durationMs: Number.isNaN(Rr) ? null : Rr,
        name: dr(Er.Sd.HEAD_BYTES, xr),
        icon: dr(Zr, Vr)
      }
    }

    function Cr(rr, Wr, or) {
      return new Br.e(`event ${rr} at ${Wr} of ${or} bytes`)
    }
    var Ar = or(8664),
      fr = or(400);
    var wr = or(40639),
      Or = or(2339),
      kr = or(42246),
      hr = or(2280),
      cr = or(40532);
    const br = ["linear", "easeIn", "easeOut", "easeInOut"],
      Gr = ["feet", "eye"],
      tr = ["movement", "camera", "cursor"],
      er = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Ir(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (rr === Wr || Number.isNaN(rr) && Number.isNaN(Wr)) return !0;
      if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
      const mr = rr,
        xr = Wr;
      for (const Vr of new Set([...Object.keys(mr), ...Object.keys(xr)]))
        if (!or.includes(Vr) && !Ir(mr[Vr], xr[Vr])) return !1;
      return !0
    }
    const vr = 1e4,
      Mr = 10,
      Jr = 120,
      qr = 128,
      Hr = 5e3,
      ur = 1e4,
      Tr = 5e3,
      Yr = 200,
      sr = 333,
      yr = 180,
      ir = 64,
      Pr = 6e5,
      jr = 64,
      rW = 128,
      WW = 360,
      oW = 90,
      mW = 1e6,
      xW = 1e-6,
      VW = -1,
      ZW = 2,
      dW = "#000000";
    var RW = or(40782);

    function gW(rr, Wr, or, mr) {
      if (!(mr > 0)) return Wr;
      const xr = Wr > rr ? Math.min(Wr, rr + or / mr) : Math.max(Wr, rr - or / mr);
      return Math.abs(Wr - xr) < 1e-9 ? Wr : xr
    }
    class XW {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.gJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: dW,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(rr) {
        !this.isGoingOut() && this.sinceTurnMs < sr ? this.waiting = {
          turn: "out",
          transition: rr
        } : (this.waiting = null, this.startOut(rr))
      }
      fadeIn(rr) {
        this.isGoingOut() ? this.sinceTurnMs < sr ? this.waiting = {
          turn: "in",
          minMs: rr
        } : (this.waiting = null, this.startIn(rr)) : this.waiting = null
      }
      advance(rr) {
        const Wr = this.waiting;
        if (null === Wr) return this.step(rr);
        const or = sr - this.sinceTurnMs;
        if (or > rr) return this.step(rr);
        const mr = this.step(or);
        return this.waiting = null, "out" === Wr.turn ? this.startOut(Wr.transition) : this.startIn(Wr.minMs), this.step(rr - or) || mr
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(rr) {
        ("in" === this.phase || null === this.phase && this.clearMs < sr) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = rr.colour), this.outMs = rr.outMs, this.holdMs = rr.holdMs, this.inMs = rr.inMs
      }
      startIn(rr) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(rr, this.inMs)
      }
      step(rr) {
        const Wr = this.screen;
        this.sinceTurnMs += rr, null === this.phase && (this.clearMs += rr);
        let or = !1,
          mr = rr;
        if ("out" === this.phase) {
          const xr = (1 - Wr.alpha) * this.outMs;
          if (Wr.alpha = gW(Wr.alpha, 1, rr, this.outMs), Wr.alpha < 1) return !1;
          this.phase = "hold", this.gJ = 0, mr = Math.max(0, rr - xr), or = !0
        }
        let xr = rr;
        if ("hold" === this.phase) {
          this.gJ += mr;
          const rr = Math.min(this.gJ - this.holdMs, this.sinceTurnMs - sr);
          if (rr < 0 || or) return or;
          this.phase = "in", this.sinceTurnMs = rr, xr = rr
        }
        return "in" === this.phase && (Wr.alpha = gW(Wr.alpha, 0, xr, this.inMs), Wr.alpha <= 0 && (this.phase = null, this.clearMs = 0)), or
      }
    }
    const nW = {
      mJ: 0,
      RJ: 0
    };

    function SW(rr, Wr) {
      return Wr[0] = rr[0], Wr[1] = rr[1], Wr[2] = rr[2], Wr
    }

    function EW(rr, Wr) {
      return SW(rr.position, Wr.position), Wr.heading = rr.heading, Wr.pitch = rr.pitch, Wr.fov = rr.fov, Wr
    }

    function BW(rr, Wr) {
      return Array.isArray(rr) && rr.length === Wr && rr.every(Number.isFinite)
    }

    function NW(rr) {
      return BW(rr.position, 3) && Number.isFinite(rr.heading) && Number.isFinite(rr.pitch) && Number.isFinite(rr.fov)
    }
    const UW = br,
      zW = tr,
      DW = Gr;

    function pW(rr, Wr, or, mr) {
      return Number.isFinite(rr) ? Math.min(or, Math.max(Wr, rr)) : mr
    }

    function KW(rr, Wr, or) {
      return void 0 !== rr && Number.isFinite(rr) ? Math.min(or, Math.max(Wr, rr)) : void 0
    }

    function LW(rr) {
      const Wr = mW;
      return [Math.min(Wr, Math.max(-Wr, rr[0])), Math.min(Wr, Math.max(-Wr, rr[1])), Math.min(Wr, Math.max(-Wr, rr[2]))]
    }

    function lW(rr) {
      return "string" === typeof rr ? rr : BW(rr, 3) ? LW(rr) : void 0
    }
    const QW = new RegExp("^-[1-9][0-9]*$");

    function FW(rr) {
      return "string" === typeof rr && QW.test(rr)
    }

    function aW(rr) {
      const Wr = [];
      if (!Array.isArray(rr)) return Wr;
      for (const or of rr.slice(0, jr)) {
        const rr = lW(or);
        void 0 === rr || "string" === typeof rr && !FW(rr) || Wr.push(rr)
      }
      return Wr
    }

    function CW(rr) {
      if (!BW(rr, 3)) return;
      const Wr = Math.max(Math.abs(rr[0]), Math.abs(rr[1]), Math.abs(rr[2])),
        or = Math.hypot(rr[0] / Wr, rr[1] / Wr, rr[2] / Wr);
      return 0 === Wr || Wr * or < xW ? void 0 : [rr[0] / Wr / or, rr[1] / Wr / or, rr[2] / Wr / or]
    }

    function AW(rr) {
      if (void 0 !== rr) return "string" === typeof rr ? UW.includes(rr) ? rr : void 0 : BW(rr, 4) ? [pW(rr[0], 0, 1, 0), pW(rr[1], VW, ZW, 0), pW(rr[2], 0, 1, 1), pW(rr[3], VW, ZW, 1)] : "linear"
    }

    function fW(rr) {
      if (rr) return {
        maxYaw: pW(rr.maxYaw, 0, yr, 0),
        maxPitch: pW(rr.maxPitch, 0, yr, 0),
        returnMs: KW(rr.returnMs, 0, ur)
      }
    }
    const wW = new RegExp("^#[0-9a-fA-F]{6}$");

    function OW(rr) {
      var Wr;
      if ("object" !== typeof rr || null === rr) return;
      const or = Tr,
        mr = Yr;
      return {
        colour: "string" === typeof rr.colour && wW.test(rr.colour) ? rr.colour : dW,
        outMs: pW(rr.outMs, mr, or, mr),
        holdMs: pW(null !== (Wr = rr.holdMs) && void 0 !== Wr ? Wr : 0, 0, or, 0),
        inMs: pW(rr.inMs, mr, or, mr)
      }
    }

    function kW(rr) {
      return !0 === rr || void 0
    }

    function hW(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const Wr = rr.lookAt;
      return Number.isFinite(rr.timeMs) && BW(rr.position, 3) && (void 0 === Wr || "string" === typeof Wr || BW(Wr, 3))
    }

    function cW(rr) {
      return {
        ...rr,
        timeMs: pW(rr.timeMs, 0, Pr, 0),
        position: LW(rr.position),
        lookAt: lW(rr.lookAt),
        lookDirection: CW(rr.lookDirection),
        fov: KW(rr.fov, Mr, Jr),
        easing: AW(rr.easing)
      }
    }

    function bW(rr) {
      const Wr = [];
      if (!Array.isArray(rr)) return Wr;
      for (const or of rr.slice(0, ir)) {
        if (!hW(or)) continue;
        const rr = cW(or);
        (0 === Wr.length || rr.timeMs > Wr[Wr.length - 1].timeMs) && Wr.push(rr)
      }
      return Wr
    }
    var GW = or(40784),
      tW = or(40347);

    function eW(rr, Wr) {
      for (let or = 0; or < Wr.length; or++) Wr[or] = rr[or]
    }

    function IW(rr, Wr) {
      var or;
      return null !== (or = rr.fov) && void 0 !== or ? or : Wr.getDefaultFov()
    }

    function vW(rr, Wr, or, mr, xr) {
      const Vr = 2 / mr,
        Zr = Math.exp(-Vr * xr);
      for (let dr = 0; dr < rr.length; dr++) {
        const mr = rr[dr] - or[dr],
          Rr = (Wr[dr] + Vr * mr) * xr;
        rr[dr] = or[dr] + (mr + Rr) * Zr, Wr[dr] = (Wr[dr] - Vr * Rr) * Zr
      }
    }
    class MW {
      constructor(rr, Wr, or, mr) {
        var xr, Vr, Zr, dr, Rr;
        this.settings = rr, this.WS = Wr, this.targets = or, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.nU = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, cr.u)((0, hr.n)(null !== (xr = rr.viewHeading) && void 0 !== xr ? xr : 0)),
          pitch: (0, cr.k)((0, hr.n)(null !== (Vr = rr.viewElevation) && void 0 !== Vr ? Vr : 45))
        }, this.closestDistance = null !== (Zr = rr.closestDistance) && void 0 !== Zr ? Zr : Math.min(6, null !== (dr = rr.furthestDistance) && void 0 !== dr ? dr : 1 / 0), this.furthestDistance = null !== (Rr = rr.furthestDistance) && void 0 !== Rr ? Rr : Math.max(64, this.closestDistance);
        const gr = (0, cr.i)(this.base.heading, this.base.pitch, this.forward),
          Xr = mr.position,
          nr = this.closestDistance;
        this.goal = [Xr[0] + gr[0] * nr, Xr[1] + gr[1] * nr, Xr[2] + gr[2] * nr, nr, this.base.heading, this.base.pitch]
      }
      update(rr, Wr, or) {
        var mr, xr;
        this.placeGoal(null !== (mr = this.settings.fov) && void 0 !== mr ? mr : this.WS.getBaseFov()), this.goal[4] = (0, cr.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Vr = null !== (xr = this.settings.smoothMs) && void 0 !== xr ? xr : 400;
        !this.started || Vr < 1 ? (eW(this.goal, this.smoothed), this.nU.fill(0), this.started = !0) : vW(this.smoothed, this.nU, this.goal, Vr, rr), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, cr.k)(this.smoothed[5]), Wr.apply(this.angles, or);
        const Zr = (0, cr.i)(or.heading, or.pitch, this.forward);
        for (let dr = 0; dr < 3; dr++) or.position[dr] = this.smoothed[dr] - Zr[dr] * this.smoothed[3];
        or.fov = IW(this.settings, this.WS)
      }
      continueFrom(rr) {
        rr instanceof MW && (eW(rr.goal, this.goal), eW(rr.smoothed, this.smoothed), eW(rr.nU, this.nU), this.framedTargets = rr.framedTargets, this.started = rr.started)
      }
      reset() {
        this.nU.fill(0), this.started = !1
      }
      placeGoal(rr) {
        var Wr;
        let or = 0;
        for (const gr of this.settings.targets) {
          const rr = this.targets.currentAimPoint(gr);
          rr && SW(rr, this.pointAt(or++))
        }
        if (or > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const rr = this.targets.aimPoint(this.WS.localPlayerId);
          rr && SW(rr, this.pointAt(or++))
        }
        const mr = this.goal;
        if (0 === or) return void(mr[3] = this.withinDistances(mr[3]));
        for (let gr = 0; gr < 3; gr++) {
          let rr = 1 / 0,
            Wr = -1 / 0;
          for (let mr = 0; mr < or; mr++) rr = Math.min(rr, this.points[mr][gr]), Wr = Math.max(Wr, this.points[mr][gr]);
          mr[gr] = (rr + Wr) / 2
        }
        let xr = 0;
        for (let gr = 0; gr < or; gr++) {
          const rr = this.points[gr];
          xr = Math.max(xr, Math.hypot(rr[0] - mr[0], rr[1] - mr[1], rr[2] - mr[2]))
        }
        const Vr = Math.tan((0, hr.n)(rr) / 2),
          Zr = Math.atan(Vr * (!0 === this.settings.letterbox ? tW.c : 1)),
          dr = Math.atan(Vr * this.WS.getAspectRatio()),
          Rr = (xr + (null !== (Wr = this.settings.padding) && void 0 !== Wr ? Wr : 2)) / Math.sin(Math.min(Zr, dr));
        mr[3] = this.withinDistances(Rr)
      }
      withinDistances(rr) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, rr))
      }
      pointAt(rr) {
        return rr === this.points.length && this.points.push([0, 0, 0]), this.points[rr]
      }
    }
    class JW {
      constructor(rr) {
        this.limits = rr, this.yawOffset = 0, this.pitchOffset = 0, this.AE = 0, this.pointedAt = null
      }
      continueFrom(rr) {
        this.limits && (this.yawOffset = rr.yawOffset, this.pitchOffset = rr.pitchOffset, this.AE = rr.AE)
      }
      update(rr, Wr) {
        const or = this.limits;
        if (!or) return;
        const mr = Number.isFinite(Wr.mJ) ? Wr.mJ : 0,
          xr = Number.isFinite(Wr.RJ) ? Wr.RJ : 0;
        if (Wr.pointedAt) this.AE = 0, this.pointedAt = {
          heading: Wr.pointedAt.heading,
          pitch: Wr.pointedAt.pitch
        };
        else if (0 !== mr || 0 !== xr) this.AE = 0, this.yawOffset += mr, this.pitchOffset += xr;
        else {
          const Wr = Math.max(0, this.AE + rr - 200) - Math.max(0, this.AE - 200);
          if (this.AE += rr, void 0 !== or.returnMs && Wr > 0) {
            const rr = or.returnMs > 0 ? Math.exp(-3 * Wr / or.returnMs) : 0;
            this.yawOffset *= rr, this.pitchOffset *= rr
          }
        }
        this.clampOffsets(or)
      }
      clampOffsets(rr) {
        if (rr.maxYaw >= 180) this.yawOffset = (0, cr.y)(0, this.yawOffset);
        else {
          const Wr = (0, hr.n)(rr.maxYaw);
          this.yawOffset = Math.max(-Wr, Math.min(Wr, this.yawOffset))
        }
        const Wr = (0, hr.n)(rr.maxPitch);
        this.pitchOffset = Math.max(-Wr, Math.min(Wr, this.pitchOffset))
      }
      apply(rr, Wr) {
        this.pointedAt && this.limits && (this.yawOffset = (0, cr.y)(rr.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - rr.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const or = (0, cr.k)(rr.pitch + this.pitchOffset);
        this.pitchOffset = or - rr.pitch, Wr.heading = (0, cr.u)(rr.heading + this.yawOffset), Wr.pitch = or
      }
      unapply(rr, Wr) {
        Wr.heading = (0, cr.u)(rr.heading - this.yawOffset), Wr.pitch = (0, cr.k)(rr.pitch - this.pitchOffset)
      }
    }
    const qW = 1e-6;

    function HW(rr) {
      return Math.sqrt(rr[0] * rr[0] + rr[1] * rr[1] + rr[2] * rr[2])
    }

    function uW(rr, Wr, or, mr, xr) {
      const Vr = xr * xr,
        Zr = Vr * xr;
      return (2 * Zr - 3 * Vr + 1) * rr + (Zr - 2 * Vr + xr) * Wr + (-2 * Zr + 3 * Vr) * or + (Zr - Vr) * mr
    }

    function TW(rr, Wr, or, mr, xr) {
      const Vr = xr * xr;
      return (6 * Vr - 6 * xr) * rr + (3 * Vr - 4 * xr + 1) * Wr + (-6 * Vr + 6 * xr) * or + (3 * Vr - 2 * xr) * mr
    }

    function YW(rr, Wr) {
      const or = Wr[0] - rr[0],
        mr = Wr[1] - rr[1],
        xr = Wr[2] - rr[2];
      return Math.sqrt(or * or + mr * mr + xr * xr)
    }

    function sW(rr, Wr, or, mr, xr, Vr) {
      for (let Zr = 0; Zr < 3; Zr++) Vr[Zr] = xr ? rr[Zr] * mr : or[Zr] - Wr[Zr];
      return xr && function(rr, Wr) {
        const or = HW(rr);
        if (or > Wr) {
          const mr = Wr / or;
          rr[0] *= mr, rr[1] *= mr, rr[2] *= mr
        }
      }(Vr, 3 * YW(Wr, or)), Vr
    }

    function yW(rr, Wr, or, mr) {
      for (let xr = 0; xr < 3; xr++) mr[xr] = 6 * (Wr[xr] - rr[xr]) - 2 * or[xr];
      if (HW(mr) < qW)
        for (let xr = 0; xr < 3; xr++) mr[xr] = Wr[xr] - rr[xr];
      return mr
    }

    function iW(rr, Wr) {
      return [2 * Wr[0] - rr[0], 2 * Wr[1] - rr[1], 2 * Wr[2] - rr[2]]
    }

    function PW(rr, Wr, or, mr, xr, Vr, Zr) {
      if (!Vr && !Zr) return 0;
      const dr = Vr ? rr : 2 * Wr - or,
        Rr = Zr ? or : 2 * Wr - rr,
        gr = Vr ? mr : xr,
        Xr = Zr ? xr : mr,
        nr = (Wr - dr) / gr,
        Sr = (Rr - Wr) / Xr;
      if (nr * Sr <= 0) return 0;
      const Er = (Rr - dr) / (gr + Xr),
        Br = 3 * Math.min(Math.abs(nr), Math.abs(Sr));
      return Math.max(-Br, Math.min(Br, Er))
    }

    function jW(rr, Wr, or, mr, xr, Vr, Zr) {
      const {
        u: dr,
        segmentMs: Rr
      } = rr;
      if (!rr.curved) return or + (mr - or) * dr;
      return uW(or, PW(Wr, or, mr, rr.beforeMs, Rr, Vr, !0) * Rr, mr, PW(or, mr, xr, Rr, rr.afterMs, !0, Zr) * Rr, dr)
    }

    function ro(rr) {
      return Math.abs(rr.pitch) >= cr.e
    }
    class Wo {
      constructor(rr, Wr, or, mr, xr) {
        this.nodes = rr, this.prevNodes = or, this.nextNodes = mr, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = rr.map(((rr, or) => this.nodeTangent(Wr, xr, or)))
      }
      sample(rr, Wr, or) {
        const {
          index: mr,
          toIndex: xr,
          segmentMs: Vr,
          curved: Zr
        } = rr, dr = this.fromAngles, Rr = this.toAngles, gr = this.nodeAngles(mr, or.position, Wr, dr), Xr = this.nodeAngles(xr, or.position, Wr, Rr);
        if (Vr > 0 && "aim" !== gr && "aim" !== Xr && this.liveTangent(rr, dr)) return or.heading = (0, cr.u)(dr.heading), void(or.pitch = dr.pitch);
        if ("none" === gr && "none" === Xr) return;
        !Zr && Vr > 0 && ("tangent" === gr && this.liveTangent(rr, dr), "tangent" === Xr && this.liveTangent(rr, Rr)), "none" === gr ? (0, cr.l)(Rr, dr) : "none" === Xr && (0, cr.l)(dr, Rr);
        const nr = Zr && rr.beforeIndex >= 0 && "none" !== this.nodeAngles(rr.beforeIndex, or.position, Wr, this.beforeAngles),
          Sr = Zr && rr.afterIndex >= 0 && "none" !== this.nodeAngles(rr.afterIndex, or.position, Wr, this.afterAngles),
          Er = (0, cr.B)(dr.heading, Rr.heading),
          Br = jW(rr, nr ? (0, cr.B)(dr.heading, this.beforeAngles.heading) : 0, dr.heading, Er, Sr ? (0, cr.B)(Er, this.afterAngles.heading) : 0, nr, Sr);
        or.heading = (0, cr.u)(Br), or.pitch = (0, cr.k)(jW(rr, this.beforeAngles.pitch, dr.pitch, Rr.pitch, this.afterAngles.pitch, nr, Sr))
      }
      nodeAngles(rr, Wr, or, mr) {
        const xr = this.rawNodeAngles(rr, Wr, or, mr);
        return "none" !== xr && ro(mr) && !this.borrowHeading(this.prevNodes[rr], Wr, or, mr) && this.borrowHeading(this.nextNodes[rr], Wr, or, mr), xr
      }
      borrowHeading(rr, Wr, or, mr) {
        const xr = this.borrowedAngles;
        return !(rr < 0 || "none" === this.rawNodeAngles(rr, Wr, or, xr) || ro(xr)) && (mr.heading = xr.heading, !0)
      }
      rawNodeAngles(rr, Wr, or, mr) {
        const xr = this.nodes[rr].keyframe;
        if (xr.lookDirection) return (0, cr.p)(xr.lookDirection, mr), "aim";
        if (void 0 !== xr.lookAt) {
          const rr = or(xr.lookAt);
          if (rr) return (0, cr.t)(Wr, rr, mr), "aim"
        }
        const Vr = this.tangents[rr];
        return Vr ? ((0, cr.l)(Vr, mr), "tangent") : "none"
      }
      liveTangent(rr, Wr) {
        const or = this.nodes[rr.index].position,
          mr = this.nodes[rr.toIndex].position,
          xr = this.derivative;
        for (let Vr = 0; Vr < 3; Vr++) xr[Vr] = TW(or[Vr], rr.fromTangent[Vr], mr[Vr], rr.toTangent[Vr], rr.u);
        return HW(xr) > 1e-9 ? ((0, cr.p)(xr, Wr), !0) : !(YW(or, mr) < qW) && ((0, cr.p)(yW(or, mr, rr.u < .5 ? rr.toTangent : rr.fromTangent, xr), Wr), !0)
      }
      nodeTangent(rr, Wr, or) {
        var mr;
        const xr = rr[or];
        if (HW(xr) > 1e-9) return (0, cr.p)(xr, {
          heading: 0,
          pitch: 0
        });
        const Vr = null !== (mr = this.restDirectionTo(or, or + 1, rr, Wr)) && void 0 !== mr ? mr : this.restDirectionTo(or, or - 1, rr, Wr);
        return Vr ? (0, cr.p)(Vr, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(rr, Wr, or, mr) {
        const xr = this.nodes[rr],
          Vr = this.nodes[Wr];
        if (!Vr || YW(xr.position, Vr.position) < qW) return null;
        const [Zr, dr] = Wr > rr ? [xr, Vr] : [Vr, xr], Rr = sW(or[Wr], Zr.position, dr.position, dr.timeMs - Zr.timeMs, mr, [0, 0, 0]);
        return yW(Zr.position, dr.position, Rr, [0, 0, 0])
      }
    }

    function oo(rr, Wr) {
      const or = rr.lookDirection || Wr.lookDirection ? function(rr, Wr) {
        if (!rr || !Wr) return rr === Wr;
        const or = HW(rr),
          mr = HW(Wr);
        return Math.hypot(rr[0] / or - Wr[0] / mr, rr[1] / or - Wr[1] / mr, rr[2] / or - Wr[2] / mr) < qW
      }(rr.lookDirection, Wr.lookDirection) : (mr = rr.lookAt, xr = Wr.lookAt, "object" !== typeof mr || "object" !== typeof xr ? mr === xr : YW(mr, xr) < qW);
      var mr, xr;
      return YW(rr.position, Wr.position) < qW && rr.fov === Wr.fov && or
    }
    class mo {
      constructor(rr, Wr, or) {
        if (this.smooth = Wr, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === rr.length) throw new Error("A camera path needs at least one keyframe");
        for (let Zr = 1; Zr < rr.length; Zr++)
          if (!(rr[Zr].timeMs > rr[Zr - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = rr.map((rr => {
          var Wr;
          return {
            timeMs: rr.timeMs,
            position: [...rr.position],
            keyframe: rr,
            easing: (0, RW.o)(null !== (Wr = rr.easing) && void 0 !== Wr ? Wr : "linear")
          }
        }));
        const mr = this.nodes[0],
          xr = this.nodes[this.nodes.length - 1],
          Vr = or && this.nodes.length > 1;
        Vr && !oo(mr.keyframe, xr.keyframe) && this.nodes.push({
          ...mr,
          timeMs: xr.timeMs + (xr.timeMs - mr.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Vr ? this.nodes[this.nodes.length - 1].timeMs - mr.timeMs : 0, this.prevNodes = this.nodes.map(((rr, Wr) => this.neighbour(Wr, -1))), this.nextNodes = this.nodes.map(((rr, Wr) => this.neighbour(Wr, 1))), this.prevGaps = this.prevNodes.map(((rr, Wr) => rr >= 0 ? this.gapMs(Wr, -1) : 0)), this.nextGaps = this.nextNodes.map(((rr, Wr) => rr >= 0 ? this.gapMs(Wr, 1) : 0)), this.velocities = this.nodes.map(((rr, Wr) => {
          const or = this.prevNodes[Wr],
            mr = this.nextNodes[Wr];
          return function(rr, Wr, or, mr, xr, Vr) {
            if (Vr[0] = 0, Vr[1] = 0, Vr[2] = 0, !rr && !or) return Vr;
            const Zr = null !== rr && void 0 !== rr ? rr : iW(null !== or && void 0 !== or ? or : Wr, Wr),
              dr = null !== or && void 0 !== or ? or : iW(null !== rr && void 0 !== rr ? rr : Wr, Wr),
              Rr = rr ? mr : xr,
              gr = or ? xr : mr,
              Xr = YW(Zr, Wr),
              nr = YW(Wr, dr);
            if (Xr < qW || nr < qW) return Vr;
            const Sr = Math.sqrt(Xr),
              Er = Math.sqrt(nr),
              Br = (Sr + Er) / (Rr + gr);
            for (let Nr = 0; Nr < 3; Nr++) {
              const rr = (Wr[Nr] - Zr[Nr]) / Sr - (dr[Nr] - Zr[Nr]) / (Sr + Er) + (dr[Nr] - Wr[Nr]) / Er;
              Vr[Nr] = rr * Br
            }
            return Vr
          }(or >= 0 ? this.nodes[or].position : null, rr.position, mr >= 0 ? this.nodes[mr].position : null, this.prevGaps[Wr], this.nextGaps[Wr], [0, 0, 0])
        })), this.aim = new Wo(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Wr)
      }
      sample(rr, Wr, or, mr) {
        const xr = this.findSegment(this.pathTime(rr));
        this.samplePosition(xr, mr.position), this.aim.sample(xr, Wr, mr);
        const {
          beforeIndex: Vr,
          afterIndex: Zr
        } = xr;
        mr.fov = jW(xr, Vr >= 0 ? this.fovAt(Vr, or) : 0, this.fovAt(xr.index, or), this.fovAt(xr.toIndex, or), Zr >= 0 ? this.fovAt(Zr, or) : 0, Vr >= 0, Zr >= 0)
      }
      pathTime(rr) {
        const Wr = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || rr <= Wr) return rr;
        const or = rr - Wr;
        return Wr + or - this.loopMs * Math.floor(or / this.loopMs)
      }
      findSegment(rr) {
        const Wr = this.nodes,
          or = this.segment;
        let mr = or.index;
        for (rr < Wr[mr].timeMs && (mr = 0); mr < Wr.length - 2 && Wr[mr + 1].timeMs <= rr;) mr++;
        const xr = Math.min(mr + 1, Wr.length - 1),
          Vr = Wr[xr].timeMs - Wr[mr].timeMs;
        return or.index = mr, or.toIndex = xr, or.segmentMs = Vr, or.u = Vr > 0 ? (0, RW.k)((rr - Wr[mr].timeMs) / Vr, Wr[mr].easing) : 1, or.curved = this.smooth && Vr > 0, or.beforeIndex = this.prevNodes[mr], or.afterIndex = this.nextNodes[xr], or.beforeMs = this.prevGaps[mr], or.afterMs = this.nextGaps[xr], or
      }
      samplePosition(rr, Wr) {
        const {
          fromTangent: or,
          toTangent: mr,
          curved: xr
        } = rr, Vr = this.nodes[rr.index].position, Zr = this.nodes[rr.toIndex].position;
        sW(this.velocities[rr.index], Vr, Zr, rr.segmentMs, xr, or), sW(this.velocities[rr.toIndex], Vr, Zr, rr.segmentMs, xr, mr);
        const dr = rr.u;
        for (let Rr = 0; Rr < 3; Rr++) Wr[Rr] = xr ? uW(Vr[Rr], or[Rr], Zr[Rr], mr[Rr], dr) : Vr[Rr] + (Zr[Rr] - Vr[Rr]) * dr
      }
      fovAt(rr, Wr) {
        var or;
        return null !== (or = this.nodes[rr].keyframe.fov) && void 0 !== or ? or : Wr
      }
      neighbour(rr, Wr) {
        const or = this.nodes.length - 1,
          mr = rr + Wr;
        return mr >= 0 && mr <= or ? mr : this.loopMs <= 0 || or < 2 ? -1 : mr < 0 ? or - 1 : 1
      }
      gapMs(rr, Wr) {
        const or = this.nodes.length - 1;
        if (1 === Wr) {
          const Wr = rr === or ? 0 : rr;
          return this.nodes[Wr + 1].timeMs - this.nodes[Wr].timeMs
        }
        const mr = 0 === rr ? or : rr;
        return this.nodes[mr].timeMs - this.nodes[mr - 1].timeMs
      }
    }

    function xo(rr, Wr, or) {
      return null !== or && Number.isFinite(or) ? (rr.set(Wr, or), or) : rr.get(Wr)
    }
    class Vo {
      constructor(rr) {
        this.WS = rr, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Wr => rr.getEntityPosition(Wr), this.readAimPoint = Wr => rr.getEntityAimPoint(Wr)
      }
      aimPoint(rr) {
        return "string" !== typeof rr ? BW(rr, 3) ? rr : null : this.resolve(rr, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(rr) {
        const Wr = "string" === typeof rr ? this.WS.getEntityAimPoint(rr) : rr;
        return Wr && BW(Wr, 3) ? Wr : null
      }
      feetPosition(rr) {
        return this.resolve(rr, this.readFeet, this.lastFeet)
      }
      heading(rr) {
        const Wr = xo(this.lastHeadings, rr, this.WS.getEntityHeading(rr));
        return void 0 !== Wr ? Wr : rr === this.WS.localPlayerId ? 0 : this.heading(this.WS.localPlayerId)
      }
      pitch(rr) {
        var Wr;
        return null !== (Wr = xo(this.lastPitches, rr, this.WS.getEntityPitch(rr))) && void 0 !== Wr ? Wr : 0
      }
      lookHeading(rr) {
        var Wr;
        return null !== (Wr = xo(this.lastLookHeadings, rr, this.WS.getEntityLookHeading(rr))) && void 0 !== Wr ? Wr : this.heading(rr)
      }
      resolve(rr, Wr, or) {
        const mr = Wr(rr);
        let xr = or.get(rr);
        return mr && BW(mr, 3) ? (xr || (xr = [0, 0, 0], or.set(rr, xr)), xr[0] = mr[0], xr[1] = mr[1], xr[2] = mr[2], xr) : xr || (rr === this.WS.localPlayerId ? null : this.resolve(this.WS.localPlayerId, Wr, or))
      }
    }
    const Zo = 20 * Math.PI / 180,
      Ro = Math.cos(Zo);
    class go {
      constructor() {
        this.QS = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(rr, Wr, or, mr) {
        this.advance(mr);
        const xr = this.slice;
        rr < Wr && (rr < this.nearest[xr] || !this.holdsAlong(xr, or)) && (this.nearest[xr] = rr, this.nearestDir.set(or, 3 * xr));
        let Vr = Math.min(rr, Wr);
        for (let Rr = 0; Rr < 8; Rr++) this.nearest[Rr] < Vr && this.holdsAlong(Rr, or) && (Vr = this.nearest[Rr]);
        const Zr = this.QS,
          dr = Zr < 0 || Vr <= Zr ? Vr : Vr + (Zr - Vr) * Math.exp(-mr / 150);
        return Wr - dr < .001 ? (this.reset(), Wr) : (this.QS = dr, dr)
      }
      reset() {
        this.QS = -1, this.clearHold()
      }
      f4(rr) {
        this.QS = rr.QS, this.nearest.set(rr.nearest), this.nearestDir.set(rr.nearestDir), this.slice = rr.slice, this.sliceLeftMs = rr.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(rr, Wr) {
        const or = 3 * rr;
        return Wr[0] * this.nearestDir[or] + Wr[1] * this.nearestDir[or + 1] + Wr[2] * this.nearestDir[or + 2] >= Ro
      }
      advance(rr) {
        if (rr >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= rr; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Xo(rr) {
      return {
        heading: rr.heading,
        pitch: rr.pitch
      }
    }

    function no(rr, Wr) {
      Number.isFinite(rr.heading) && Number.isFinite(rr.pitch) || (0, cr.l)(Wr, rr)
    }

    function So(rr, Wr, or, mr, xr) {
      if (Wr) return void(0, cr.p)(Wr, xr);
      const Vr = mr.aimPoint(or);
      Vr && (0, cr.t)(rr, Vr, xr)
    }
    class Eo {
      constructor(rr, Wr, or, mr) {
        this.settings = rr, this.WS = Wr, this.targets = or, this.base = void 0, this.base = Xo(mr)
      }
      update(rr, Wr, or) {
        var mr;
        const xr = this.settings;
        SW(xr.position, or.position), So(xr.position, xr.lookDirection, null !== (mr = xr.lookAt) && void 0 !== mr ? mr : this.WS.localPlayerId, this.targets, this.base), Wr.apply(this.base, or), or.fov = IW(xr, this.WS)
      }
      continueFrom(rr) {
        rr instanceof Eo && (0, cr.l)(rr.base, this.base)
      }
      reset(rr) {
        no(this.base, rr)
      }
    }
    class Bo {
      constructor(rr, Wr, or, mr) {
        this.settings = rr, this.WS = Wr, this.targets = or, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.nU = [0, 0, 0], this.started = !1, this.pull = new go, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new GW.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Xo(mr), this.goal = [...mr.position]
      }
      update(rr, Wr, or, mr) {
        var xr, Vr;
        const Zr = this.settings,
          dr = null !== (xr = Zr.target) && void 0 !== xr ? xr : this.WS.localPlayerId,
          Rr = this.targets.feetPosition(dr),
          gr = "eye" === Zr.anchor,
          Xr = gr && !Zr.lookDirection && void 0 === Zr.lookAt;
        this.drag.update(mr);
        let nr = !1;
        var Sr, Er;
        Rr && (nr = this.foundFeet && YW(this.lastFeet, Rr) > 32 + .1 * rr, SW(Rr, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Sr = gr ? this.targets.aimPoint(dr) : null) && void 0 !== Sr ? Sr : Rr, dr), Xr || this.drag.orbit(this.goal, null !== (Er = this.targets.aimPoint(dr)) && void 0 !== Er ? Er : Rr));
        const Br = null !== (Vr = Zr.smoothMs) && void 0 !== Vr ? Vr : 0;
        !this.started || Br < 1 || nr ? (SW(this.goal, this.smoothed), this.nU.fill(0), this.started = !0) : vW(this.smoothed, this.nU, this.goal, Br, rr), nr && this.pull.reset(), SW(this.smoothed, or.position);
        const Nr = !0 === Zr.avoidTerrain ? this.pullIn(dr, rr, or) : 1;
        let Ur = this.goal;
        if ("target" === Zr.offsetSpace) Ur = or.position;
        else if (Nr < 1) {
          Ur = this.aimOrigin;
          for (let rr = 0; rr < 3; rr++) Ur[rr] = or.position[rr] + (this.goal[rr] - this.smoothed[rr]) * Nr
        }
        if (Xr) {
          const Wr = this.targets.lookHeading(dr),
            or = this.targets.pitch(dr),
            mr = 1 - Math.exp(-rr / 50),
            xr = (0, cr.u)(this.eyeHeading + (0, cr.y)(this.eyeHeading, Wr) * mr),
            Vr = this.eyePitch + (or - this.eyePitch) * mr,
            Zr = dr !== this.WS.localPlayerId && Number.isFinite(xr) && Number.isFinite(Vr) && !nr;
          this.eyeHeading = Zr ? xr : (0, cr.u)(Wr), this.eyePitch = Zr ? Vr : or, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var zr;
          this.eyeHeading = NaN, this.eyePitch = NaN, So(Ur, Zr.lookDirection, null !== (zr = Zr.lookAt) && void 0 !== zr ? zr : dr, this.targets, this.base)
        }
        Wr.apply(Xr && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, or), or.fov = IW(Zr, this.WS)
      }
      continueFrom(rr) {
        rr instanceof Bo && Ir(rr.settings.target, this.settings.target) && ((0, cr.l)(rr.base, this.base), SW(rr.goal, this.goal), SW(rr.lastFeet, this.lastFeet), this.foundFeet = rr.foundFeet, SW(rr.smoothed, this.smoothed), SW(rr.nU, this.nU), this.started = rr.started, this.eyeHeading = rr.eyeHeading, this.eyePitch = rr.eyePitch, rr.settings.anchor === this.settings.anchor && this.drag.f4(rr.drag), !0 === rr.settings.avoidTerrain && this.pull.f4(rr.pull))
      }
      reset(rr) {
        no(this.base, rr), this.nU.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(rr, Wr, or) {
        const mr = this.targets.aimPoint(rr),
          xr = or.position,
          Vr = mr ? YW(mr, xr) : NaN;
        if (!mr || !(Vr > 0)) return this.pull.reset(), 1;
        const Zr = this.toCamera;
        for (let Rr = 0; Rr < 3; Rr++) Zr[Rr] = (xr[Rr] - mr[Rr]) / Vr;
        const dr = this.pull.update(function(rr, Wr, or, mr) {
          const xr = rr.raycastTerrain(Wr, or, mr);
          return null !== xr && Number.isFinite(xr) ? Math.min(mr, Math.max(0, xr - .2)) : mr
        }(this.WS, mr, Zr, Vr), Vr, Zr, Wr);
        if (dr >= Vr) return 1;
        for (let Rr = 0; Rr < 3; Rr++) xr[Rr] = mr[Rr] + Zr[Rr] * dr;
        return dr / Vr
      }
      placeGoal(rr, Wr) {
        const or = this.settings.offset;
        let mr = or[0],
          xr = or[2];
        if ("target" === this.settings.offsetSpace) {
          const rr = this.targets.heading(Wr),
            Vr = Math.cos(rr),
            Zr = Math.sin(rr);
          mr = or[0] * Vr + or[2] * Zr, xr = -or[0] * Zr + or[2] * Vr
        }
        this.goal[0] = rr[0] + mr, this.goal[1] = rr[1] + or[1], this.goal[2] = rr[2] + xr
      }
    }
    class No {
      constructor(rr, Wr, or, mr) {
        var xr, Vr;
        this.settings = rr, this.WS = Wr, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = rr.keyframes.length > 0 ? new mo(rr.keyframes, null === (xr = rr.smooth) || void 0 === xr || xr, null !== (Vr = rr.loop) && void 0 !== Vr && Vr) : null, this.base = EW(mr, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = rr => or.aimPoint(rr)
      }
      update(rr, Wr, or) {
        this.elapsedMs += rr;
        const mr = IW(this.settings, this.WS);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, mr, this.base) : this.base.fov = mr, SW(this.base.position, or.position), or.fov = this.base.fov, Wr.apply(this.base, or)
      }
      continueFrom(rr) {
        rr instanceof No && Ir(rr.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = rr.elapsedMs, EW(rr.base, this.base))
      }
      reset(rr) {
        no(this.base, rr), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Uo(rr, Wr) {
      return function(rr, Wr) {
        return Ir(rr, Wr, er)
      }(rr, Wr)
    }
    class zo {
      constructor(rr, Wr, or) {
        var mr;
        this.settings = rr, this.WS = Wr, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const xr = null !== or && or.settings.mode === rr.mode,
          Vr = xr ? or.pose : Wr.getDefaultPose();
        this.pose = EW(Vr, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = EW(xr ? or.lastGoodPose : Vr, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new JW(rr.playerLook), this.targets = null !== (mr = null === or || void 0 === or ? void 0 : or.targets) && void 0 !== mr ? mr : new Vo(Wr);
        const Zr = EW(Vr, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        xr && or.look.unapply(Zr, Zr), this.mode = function(rr, Wr, or, mr) {
          switch (rr.mode) {
            case "fixed":
              return new Eo(rr, Wr, or, mr);
            case "follow":
              return new Bo(rr, Wr, or, mr);
            case "path":
              return new No(rr, Wr, or, mr);
            case "frame":
              return new MW(rr, Wr, or, mr)
          }
        }(rr, Wr, this.targets, Zr), xr && (this.look.continueFrom(or.look), this.mode.continueFrom(or.mode))
      }
      update(rr, Wr) {
        return this.look.update(rr, Wr), this.mode.update(rr, this.look, this.pose, Wr), NW(this.pose) ? EW(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), EW(this.lastGoodPose, this.pose), this.mode.reset(NW(this.lastGoodPose) ? this.lastGoodPose : this.WS.getDefaultPose())), this.pose
      }
    }

    function Do(rr) {
      return [0, 0, rr[2], rr[3]]
    }
    class po {
      constructor(rr) {
        this.WS = rr, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new XW, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(rr) {
        const Wr = function(rr) {
          if ("object" !== typeof rr || null === rr) return {
            mode: "default"
          };
          const Wr = {
              blendInMs: KW(rr.blendInMs, 0, vr),
              blendEasing: AW(rr.blendEasing),
              transition: OW(rr.transition),
              letterbox: kW(rr.letterbox),
              hideHud: kW(rr.hideHud)
            },
            or = {
              mode: "default",
              ...Wr
            };
          if ("default" === rr.mode || "fixed" === rr.mode && !BW(rr.position, 3)) return or;
          const mr = {
            ...Wr,
            fov: KW(rr.fov, Mr, Jr),
            playerFacing: (xr = rr.playerFacing, zW.includes(xr) ? xr : void 0),
            playerLook: fW(rr.playerLook)
          };
          var xr, Vr, Zr;
          switch (rr.mode) {
            case "fixed":
              return {
                ...rr, ...mr, position: LW(rr.position), lookAt: lW(rr.lookAt), lookDirection: CW(rr.lookDirection)
              };
            case "follow":
              return {
                ...rr, ...mr, target: "string" === typeof rr.target ? rr.target : void 0, anchor: (Zr = rr.anchor, DW.includes(Zr) ? Zr : void 0), lookAt: lW(rr.lookAt), offset: (Vr = rr.offset, Array.isArray(Vr) ? [pW(Vr[0], -qr, qr, 0), pW(Vr[1], -qr, qr, 0), pW(Vr[2], -qr, qr, 0)] : [0, 0, 0]), lookDirection: CW(rr.lookDirection), smoothMs: KW(rr.smoothMs, 0, Hr)
              };
            case "path":
              return {
                ...rr, ...mr, keyframes: bW(rr.keyframes)
              };
            case "frame":
              return {
                ...rr, ...mr, targets: aW(rr.targets), viewHeading: KW(rr.viewHeading, -WW, WW), viewElevation: KW(rr.viewElevation, 0, oW), padding: KW(rr.padding, 0, rW), closestDistance: KW(rr.closestDistance, 0, rW), furthestDistance: KW(rr.furthestDistance, 0, rW), smoothMs: KW(rr.smoothMs, 0, Hr)
              };
            default:
              return or
          }
        }(rr);
        if (Ir(Wr, this.pending ? this.pending.settings : this.settings)) return;
        const or = Uo(this.settings, Wr);
        if (void 0 !== Wr.transition && !or) return this.pending = {
          settings: Wr,
          shot: "default" === Wr.mode ? null : new zo(Wr, this.WS, null)
        }, void this.fade.fadeOut(Wr.transition);
        const mr = null !== this.pending;
        this.pending = null, !mr && or || this.fade.fadeIn(Yr), this.show(Wr, !1)
      }
      show(rr, Wr) {
        var or, mr;
        if (Ir(rr, this.settings)) return;
        const xr = !Wr && Uo(this.settings, rr);
        this.settings = rr;
        const Vr = null !== this.blend && this.blend.elapsedMs > 0,
          Zr = EW(this.hasOutput ? this.output : this.WS.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === rr.mode ? null : new zo(rr, this.WS, Wr ? null : this.shot), xr) return;
        const dr = Wr || !this.shot && !this.hasOutput ? 0 : null !== (or = rr.blendInMs) && void 0 !== or ? or : 0;
        if (dr <= 0) return void(this.blend = null);
        const Rr = (0, RW.o)(null !== (mr = rr.blendEasing) && void 0 !== mr ? mr : "easeInOut");
        this.blend = {
          from: Zr,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: dr,
          easing: Vr ? Do(Rr) : Rr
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
      update(rr, Wr) {
        const or = Number.isFinite(rr) && rr > 0 ? rr : 0;
        if (this.fade.advance(or) && null !== this.pending) {
          const {
            settings: rr
          } = this.pending;
          this.pending = null, this.show(rr, !0)
        }
        this.loadingPositions.length = 0;
        const mr = this.pending;
        if (null !== mr && void 0 !== mr && mr.shot) {
          const rr = "path" === mr.settings.mode ? 0 : or;
          this.noteLoadingPosition(mr.shot.update(rr, nW).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const xr = this.shot ? this.shot.update(or, Wr) : this.WS.getDefaultPose();
        this.shot && this.noteLoadingPosition(xr.position);
        const Vr = this.blend;
        if (!Vr) return this.writeOutput(xr);
        Vr.elapsedMs += or;
        const Zr = Math.min(1, Vr.elapsedMs / Vr.durationMs);
        if (Vr.headingDelta = Number.isFinite(Vr.headingDelta) ? (0, cr.B)(Vr.headingDelta, xr.heading - Vr.from.heading) : (0, cr.y)(Vr.from.heading, xr.heading), function(rr, Wr, or, mr, xr) {
            for (let Vr = 0; Vr < 3; Vr++) xr.position[Vr] = rr.position[Vr] + (Wr.position[Vr] - rr.position[Vr]) * mr;
            xr.heading = (0, cr.u)(rr.heading + or * mr), xr.pitch = rr.pitch + (Wr.pitch - rr.pitch) * mr, xr.fov = rr.fov + (Wr.fov - rr.fov) * mr
          }(Vr.from, xr, Vr.headingDelta, (0, RW.k)(Zr, Vr.easing), this.mixed), Zr >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Vr.fromScripted && this.noteLoadingPosition(Vr.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(rr) {
        if (rr.every(Number.isFinite)) {
          const Wr = this.loadingPositions;
          Wr.push(SW(rr, this.loadingSlots[Wr.length]))
        }
      }
      writeOutput(rr) {
        const Wr = this.output;
        NW(rr) ? EW(rr, Wr) : this.hasOutput || EW(this.WS.getDefaultPose(), Wr), Wr.pitch = (0, cr.k)(Wr.pitch);
        const or = this.WS.getDefaultFov(),
          mr = Number.isFinite(or) && or > 0 && or < 180,
          xr = mr ? Math.min(Mr, or) : Mr,
          Vr = mr ? Math.max(Jr, or) : Jr;
        return Wr.fov = Number.isFinite(Wr.fov) ? Math.min(Vr, Math.max(xr, Wr.fov)) : Vr, this.hasOutput = !0, Wr
      }
    }
    var Ko = or(41960),
      Lo = or(3911);

    function Qo(rr) {
      if (!FW(rr)) return null;
      const Wr = Number(rr);
      return (0 | Wr) === Wr ? Wr : null
    }
    class Fo {
      constructor(rr) {
        this.api = rr, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.WZ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Nr.ld, this.localName = String(Nr.ld)
      }
      readView() {
        this.defaultPoseRead = !1, this.WZ = null;
        const rr = this.api.queries.directorView() >= Nr.Bb.BYTES ? this.api.scratchData(Nr.Bb.BYTES, "the director's view") : null;
        null !== rr && (this.defaultFov = (0, hr.z)(Nr.Bb.fov(rr, 0)), this.baseFov = (0, hr.z)(Nr.Bb.baseFov(rr, 0)), this.aspect = Nr.Bb.aspect(rr, 0), this.bodyHeading = Nr.Bb.bodyHeading(rr, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(rr) {
        this.viewHeading = rr
      }
      get localPlayerId() {
        const rr = Nr.q.localId(this.api.apiView, 0);
        return rr !== this.localId && (this.localId = rr, this.localName = String(rr)), this.localName
      }
      getEntityPosition(rr) {
        return this.readEntity(rr) ? this.entityFeet : null
      }
      getEntityAimPoint(rr) {
        return this.readEntity(rr) ? this.entityAim : null
      }
      getEntityHeading(rr) {
        const Wr = Qo(rr);
        if (null === Wr) return null;
        const or = Nr.q.localId(this.api.apiView, 0);
        return Wr === or && or !== Nr.ld ? this.viewHeading : this.readEntity(rr) ? this.entityHeading : null
      }
      getEntityPitch(rr) {
        return this.readEntity(rr) ? this.entityPitch : null
      }
      getEntityLookHeading(rr) {
        return this.readEntity(rr) ? this.entityLookHeading : null
      }
      raycastTerrain(rr, Wr, or) {
        const mr = this.api.queries.cameraSweep(rr[0], rr[1], rr[2], Wr[0], Wr[1], Wr[2], or);
        return mr < or - 1e-6 ? mr : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const rr = this.defaultPose;
        rr.fov = this.defaultFov;
        const Wr = this.api.queries.directorDefaultPose() >= Nr.rb.BYTES ? this.api.scratchData(Nr.rb.BYTES, "the director's default pose") : null;
        if (null === Wr) return rr;
        for (let or = 0; or < 3; or++) rr.position[or] = Nr.rb.eye(Wr, 0, or);
        return rr.heading = Nr.rb.heading(Wr, 0), rr.pitch = Nr.rb.pitch(Wr, 0), rr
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
        const Wr = Qo(rr);
        if (null === Wr) return !1;
        if (Wr === this.WZ) return this.entityLive;
        this.WZ = Wr;
        const or = this.api.queries.directorEntity(Wr) >= Nr.tb.BYTES ? this.api.scratchData(Nr.tb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== or, null === or) return !1;
        for (let Vr = 0; Vr < 3; Vr++) this.entityFeet[Vr] = Nr.tb.feet(or, 0, Vr), this.entityAim[Vr] = this.entityFeet[Vr];
        this.entityAim[1] += Nr.tb.eyeHeight(or, 0), this.entityHeading = Nr.tb.heading(or, 0);
        const mr = Nr.tb.pitch(or, 0);
        this.entityPitch = Number.isNaN(mr) ? null : mr;
        const xr = Nr.tb.lookHeading(or, 0);
        return this.entityLookHeading = Number.isNaN(xr) ? null : xr, !0
      }
    }
    const ao = {
        mode: "default"
      },
      Co = {
        show: () => {},
        clear: () => {}
      };

    function Ao() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class fo {
      constructor(rr) {
        this.options = rr, this.WS = void 0, this.director = void 0, this.latest = ao, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          mJ: 0,
          RJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Nr.pb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.KE = new Int32Array(3 * Nr.Zd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Nr.Zd), this.WS = new Fo(rr.api), this.director = new po(this.WS)
      }
      settingsChanged(rr) {
        let Wr = ao;
        if (rr.length > 0) try {
          Wr = (0, Ko.d)(rr)
        } catch {}
        this.latest = Wr, this.pending = Wr
      }
      call(rr, Wr, or, mr, xr, Vr) {
        var Zr, dr;
        this.holding = !1;
        const Rr = this.answeredPose && 0 === (mr & Nr.xb.Held);
        let gr;
        try {
          gr = this.answer(rr, Wr, or, mr, xr, Vr), this.threw = !1
        } catch (Xr) {
          this.options.reportError(Xr);
          gr = !this.threw && this.answeredPose && !Rr ? this.sendLastPose() : Nr.pb.None, this.threw = !0
        }
        return this.answeredPose = gr !== Nr.pb.None, this.holding = this.answeredPose && !Rr, null === (Zr = (dr = this.options).showFacing) || void 0 === Zr || Zr.call(dr, this.holding ? this.facing : null), gr
      }
      holdsView() {
        return this.holding
      }
      answer(rr, Wr, or, mr, xr, Vr) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          WS: Zr
        } = this;
        Zr.readView();
        if (0 !== (mr & Nr.xb.Held) || Zr.setViewHeading((0, cr.u)(Zr.bodyHeading)), void 0 !== this.pending) {
          const rr = this.pending;
          this.pending = void 0, this.director.setSettings(rr), this.syncShownSettings()
        }
        this.readLook((0, Lo.b)(Wr), (0, Lo.b)(or), mr, (0, Lo.b)(xr), (0, Lo.b)(Vr));
        const dr = this.director.update(rr / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !dr) return Nr.pb.None;
        const Rr = this.lastPose;
        return SW(dr.position, Rr.position), Rr.heading = (0, cr.u)(dr.heading), Rr.pitch = (0, cr.k)(dr.pitch), Rr.fovRadians = (0, hr.n)(dr.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Nr.pb.Pose;
        switch (this.facing) {
          case "camera":
            return Nr.pb.FaceCamera;
          case "cursor":
            return Nr.pb.FaceCursor;
          default:
            return Nr.pb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: rr,
          heading: Wr,
          pitch: or,
          fovRadians: mr
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(rr[0], rr[1], rr[2], Wr, or, mr) ? Nr.pb.None : this.lastAnswer
      }
      afterFrame(rr) {
        rr ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ao, this.idle()
      }
      restart() {
        const rr = this.holding;
        this.idle(), this.holding = rr
      }
      idle() {
        var rr, Wr;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new po(this.WS), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (rr = (Wr = this.options).showFacing) || void 0 === rr || rr.call(Wr, null), this.setCentres(0)
      }
      syncShownSettings() {
        const rr = this.director.getSettings();
        if (rr === this.shownSettings) return;
        this.shownSettings = rr;
        const Wr = function(rr) {
          var Wr;
          const or = "default" === rr.mode ? "movement" : null !== (Wr = rr.playerFacing) && void 0 !== Wr ? Wr : "movement";
          return "cursor" === or ? {
            facing: or,
            mouseTurns: null
          } : {
            facing: or,
            mouseTurns: "default" !== rr.mode && void 0 !== rr.playerLook ? "look" : "view"
          }
        }(rr);
        this.facing = Wr.facing, this.mouseTurns = Wr.mouseTurns
      }
      readLook(rr, Wr, or, mr, xr) {
        const Vr = this.look;
        (0, GW.n)(Vr);
        const Zr = 0 !== (or & Nr.xb.LookPointed);
        if (null === this.mouseTurns && !Zr) return Vr.mJ = 0, Vr.RJ = 0, void(Vr.pointedAt = void 0);
        let dr;
        Zr && (this.pointedAt.heading = mr, this.pointedAt.pitch = xr, dr = this.pointedAt);
        const {
          WS: Rr
        } = this;
        Rr.setViewHeading(function(rr, Wr, or, mr, xr, Vr) {
          return Vr.mJ = 0, Vr.RJ = 0, Vr.pointedAt = void 0, void 0 !== mr ? xr ? (Vr.pointedAt = mr, rr) : (0, cr.u)(mr.heading) : xr ? (Vr.mJ = Wr, Vr.RJ = or, rr) : (0, cr.u)(rr + Wr)
        }(Rr.getViewHeading(), rr, Wr, dr, "look" === this.mouseTurns, Vr))
      }
      writeCentres(rr) {
        const Wr = this.next,
          or = Math.min(rr.length, Nr.Zd);
        for (let mr = 0; mr < or; mr++)
          for (let or = 0; or < 3; or++) Wr[3 * mr + or] = Math.floor(rr[mr][or] / Nr.B);
        this.setCentres(or)
      }
      setCentres(rr) {
        const {
          KE: Wr,
          next: or
        } = this;
        let mr = rr === this.centresLen;
        for (let xr = 0; mr && xr < 3 * rr; xr++) mr = Wr[xr] === or[xr];
        mr || (Wr.fill(0), Wr.set(or.subarray(0, 3 * rr)), this.centresLen = rr, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const rr = this.options.cmd();
        null !== rr && (0, Nr.Sf)(rr, 0, this.KE, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var rr, Wr, or;
        return null !== (rr = null === (Wr = (or = this.options).screen) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : Co
      }
      hidden() {
        var rr;
        return (null !== (rr = this.options.isPageHidden) && void 0 !== rr ? rr : Ao)()
      }
      now() {
        var rr, Wr, or;
        return null !== (rr = null === (Wr = (or = this.options).now) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : performance.now()
      }
    }
    var wo = or(860);
    var Oo = or(39851);
    const ko = Nr.B * Nr.B * Nr.B,
      ho = Math.log2(Nr.B),
      co = Nr.B - 1,
      bo = 65535,
      Go = Nr.O.BYTES / 4,
      to = new Uint16Array(ko);

    function eo(rr, Wr, or) {
      return rr * Nr.B * Nr.B + Wr * Nr.B + or
    }
    class Io {
      constructor(rr) {
        this.chunk = rr
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(rr, Wr, or) {
        return eo(rr, Wr, or)
      }
    }
    class vo {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Mo {
      constructor(rr, Wr, or, mr) {
        this.table = rr, this.slot = Wr, this.generation = or, this.epoch = mr, this.HS = new Io(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = to, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get mor() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get eN() {
        const rr = this.gameVoxels(),
          Wr = this.layers ??= new Uint16Array(Nr.B);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let or = 0; 0 !== this.staleLayers; or++) {
          const mr = 1 << or;
          0 !== (this.staleLayers & mr) && (this.staleLayers &= ~mr, Wr[or] = Jo(rr, or))
        }
        return Wr
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const rr = this.voxelData(),
          Wr = this.writes;
        if (null === Wr || 0 === Wr.ids.size) return rr;
        if (Wr.from !== rr) {
          const or = Wr.patched ??= new Uint16Array(ko);
          or.set(rr);
          for (const [rr, mr] of Wr.ids) or[rr] = mr;
          Wr.from = rr
        }
        return Wr.patched
      }
      written(rr) {
        var Wr;
        return null === (Wr = this.writes) || void 0 === Wr ? void 0 : Wr.ids.get(rr)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(rr, Wr, or) {
        const mr = this.writes ??= new vo;
        mr.ids.set(rr, Wr), or && mr.cleared.add(rr), null !== mr.from && (mr.patched[rr] = Wr);
        const xr = 1 << (rr >> ho & co);
        mr.layers |= xr, this.staleLayers |= xr, this.writeCount++
      }
      clearWrites() {
        const rr = this.writes;
        null !== rr && (this.staleLayers |= rr.layers, rr.ids.clear(), rr.cleared.clear(), rr.layers = 0, rr.from = null)
      }
      dataCleared(rr) {
        var Wr;
        return !0 === (null === (Wr = this.writes) || void 0 === Wr ? void 0 : Wr.cleared.has(rr))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const rr = this.table.slotWords(),
          Wr = this.slot * Go;
        if (this.epoch !== this.table.epoch || Wr + Go > rr.length || 0 === rr[Wr + 3] || rr[Wr + 2] !== this.generation) return this.data = to, this.dataPtr = 0, to;
        this.version = rr[Wr + 1];
        const or = rr[Wr + 0],
          mr = rr.buffer;
        return or === this.dataPtr && mr === this.dataBuffer || (this.dataPtr = or, this.dataBuffer = mr, this.data = this.table.voxelsAt(mr, or)), this.data
      }
    }

    function Jo(rr, Wr) {
      const or = rr[Wr * Nr.B];
      for (let mr = 0; mr < Nr.B; mr++) {
        const xr = eo(mr, Wr, 0);
        for (let Wr = 0; Wr < Nr.B; Wr++)
          if (rr[xr + Wr] !== or) return bo
      }
      return or
    }
    const qo = new Uint32Array(0);

    function Ho(rr, Wr, or) {
      return eo(rr & co, Wr & co, or & co)
    }
    class uo {
      constructor(rr, Wr) {
        this.memory = rr, this.apiView = Wr, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = qo, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = qo, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(rr, Wr, or, mr, xr, Vr) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Vr === Nr.S.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Vr !== Nr.S.Stored && Vr !== Nr.S.Unloaded) throw new Br.e(`ChunkSlot flags ${Vr}`);
        const Zr = (0, Oo.b)(rr, Wr, or);
        if (Zr < 0) return;
        if (Vr === Nr.S.Unloaded) return void this.chunks.delete(Zr);
        const dr = this.chunks.get(Zr);
        (null === dr || void 0 === dr ? void 0 : dr.slot) === mr && dr.generation === xr || this.chunks.set(Zr, new Mo(this, mr, xr, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const rr = this.apiView(),
          Wr = Nr.q.chunkSlotsPtr(rr, 0),
          or = Nr.q.chunkSlotsLen(rr, 0);
        Wr === this.slotsPtr && or === this.slotsLen || (this.slotsPtr = Wr, this.slotsLen = or, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const rr = this.apiView(),
          Wr = Nr.q.walkThroughPtr(rr, 0),
          or = Nr.q.walkThroughLen(rr, 0);
        Wr === this.walkPtr && or === this.walkLen || (this.walkPtr = Wr, this.walkLen = or, this.walkBuffer = null, this.walkWords())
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
        var Wr;
        rr !== this.slotsBuffer && (this.slotsBuffer = rr, this.slots = null !== (Wr = (0, Br.o)(Uint32Array, rr, this.slotsPtr, this.slotsLen * Go, "the chunk directory")) && void 0 !== Wr ? Wr : qo);
        return this.slots
      }
      voxelsAt(rr, Wr) {
        try {
          var or;
          return null !== (or = (0, Br.o)(Uint16Array, rr, Wr, ko, "a chunk's voxels")) && void 0 !== or ? or : to
        } catch (mr) {
          if (!(mr instanceof Br.e)) throw mr;
          return this.corruption ??= mr, to
        }
      }
      chunk(rr, Wr, or) {
        var mr;
        return null !== (mr = this.chunks.get((0, Oo.b)(rr, Wr, or))) && void 0 !== mr ? mr : null
      }
      isLoaded(rr, Wr, or) {
        return void 0 !== this.chunkAt(Math.floor(rr), Math.floor(Wr), Math.floor(or))
      }
      bX(rr, Wr, or) {
        var mr;
        const xr = Math.floor(rr),
          Vr = Math.floor(Wr),
          Zr = Math.floor(or),
          dr = this.chunkAt(xr, Vr, Zr);
        if (!dr) return 0;
        const Rr = Ho(xr, Vr, Zr);
        return null !== (mr = dr.written(Rr)) && void 0 !== mr ? mr : dr.voxelData()[Rr]
      }
      setOverlay(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Vr = this.chunkAt(rr, Wr, or);
        return !!Vr && (Vr.hasWrites() || this.written.push(Vr), Vr.write(Ho(rr, Wr, or), mr, xr), !0)
      }
      version(rr, Wr, or) {
        var mr, xr;
        return null !== (mr = null === (xr = this.chunks.get((0, Oo.b)(rr, Wr, or))) || void 0 === xr ? void 0 : xr.mor) && void 0 !== mr ? mr : null
      }
      scan(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        const Rr = Nr.B;
        let gr = 0;
        for (let Xr = Math.floor(Wr / Rr); Xr * Rr < xr; Xr++) {
          const nr = Xr * Rr,
            Sr = Math.min(xr - nr, Rr);
          for (let xr = Math.floor(rr / Rr); xr * Rr < mr; xr++) {
            const Er = xr * Rr,
              Br = Math.min(mr - Er, Rr);
            for (let mr = Math.floor(or / Rr); mr * Rr < Vr; mr++) {
              const Nr = this.chunks.get((0, Oo.b)(xr, Xr, mr));
              if (!Nr) continue;
              const Ur = mr * Rr,
                zr = Math.max(or - Ur, 0),
                Dr = Math.min(Vr - Ur, Rr),
                pr = Nr.eN,
                Kr = Nr.gameVoxels();
              for (let or = Math.max(Wr - nr, 0); or < Sr; or++) {
                const Wr = pr[or];
                if (Wr === bo || 0 !== Zr[Wr]) {
                  gr++;
                  for (let Wr = Math.max(rr - Er, 0); Wr < Br; Wr++) {
                    const rr = eo(Wr, or, 0);
                    for (let mr = zr; mr < Dr; mr++) {
                      const xr = Kr[rr + mr];
                      0 !== Zr[xr] && dr.push(Er + Wr, nr + or, Ur + mr, xr)
                    }
                  }
                }
              }
            }
          }
        }
        return gr
      }
      columnTops(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        ! function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
          const nr = wo.c.Gn,
            Sr = xr - or;
          let Er = Sr * (Vr - mr);
          gr.fill(0, 0, Er);
          for (let Br = Math.floor((dr - 1) / nr);
            (Br + 1) * nr > Zr; Br--) {
            const Nr = Br * nr;
            for (let Ur = Math.floor(or / nr); Ur * nr < xr; Ur++) {
              const zr = Ur * nr,
                Dr = Math.max(or - zr, 0),
                pr = Math.min(xr - zr, nr);
              for (let xr = Math.floor(mr / nr); xr * nr < Vr; xr++) {
                const Kr = rr(Ur, Br, xr);
                if (!Kr) continue;
                const Lr = xr * nr,
                  lr = Math.max(mr - Lr, 0),
                  Qr = Math.min(Vr - Lr, nr),
                  Fr = Kr.eN,
                  ar = Kr.HS,
                  Cr = ar.data;
                for (let rr = Math.min(dr - 1 - Nr, nr - 1); rr >= Math.max(Zr - Nr, 0); rr--) {
                  const xr = Fr[rr],
                    Vr = xr === Wr;
                  if (Vr || 0 !== Rr[xr]) {
                    for (let Wr = Dr; Wr < pr; Wr++)
                      for (let Zr = lr; Zr < Qr; Zr++) {
                        const dr = (Lr + Zr - mr) * Sr + zr + Wr - or;
                        if (0 !== gr[dr]) continue;
                        const nr = Vr ? Cr[ar.index(Wr, rr, Zr)] : xr;
                        0 !== Rr[nr] && (gr[dr] = nr, Xr[dr] = Nr + rr, Er--)
                      }
                    if (0 === Er) return
                  }
                }
              }
            }
          }
        }(((rr, Wr, or) => {
          var mr;
          return null !== (mr = this.chunks.get((0, Oo.b)(rr, Wr, or))) && void 0 !== mr ? mr : null
        }), bo, rr, Wr, or, mr, xr, Vr, Zr, dr, Rr)
      }
      dataCleared(rr, Wr, or) {
        var mr;
        const xr = Math.floor(rr),
          Vr = Math.floor(Wr),
          Zr = Math.floor(or);
        return !0 === (null === (mr = this.chunkAt(xr, Vr, Zr)) || void 0 === mr ? void 0 : mr.dataCleared(Ho(xr, Vr, Zr)))
      }
      isWalkThrough(rr) {
        if (!Number.isInteger(rr) || rr < 0 || rr > 65535) return !1;
        const Wr = this.walkWords(),
          or = rr >>> 5;
        return or < Wr.length && 1 === (Wr[or] >>> (31 & rr) & 1)
      }
      walkWords() {
        const rr = this.memory().buffer;
        var Wr;
        rr !== this.walkBuffer && (this.walkBuffer = rr, this.walk = null !== (Wr = (0, Br.o)(Uint32Array, rr, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Wr ? Wr : qo);
        return this.walk
      }
      chunkAt(rr, Wr, or) {
        if ((0 | rr) !== rr || (0 | Wr) !== Wr || (0 | or) !== or) return;
        const mr = (0, Oo.b)(rr >> ho, Wr >> ho, or >> ho);
        return mr !== this.lastKey && (this.lastKey = mr, this.lastChunk = this.chunks.get(mr)), this.lastChunk
      }
    }
    var To = or(44179),
      Yo = or(42997),
      so = or(43125),
      yo = or(40151),
      io = or(40527),
      Po = or(37320),
      jo = or(44183);
    const rm = {
        now: () => performance.now(),
        after: (rr, Wr) => {
          const or = setTimeout(Wr, rr);
          return () => {
            clearTimeout(or)
          }
        }
      },
      Wm = jo.c / jo.g * 1e3 + 200;
    class om {
      constructor(rr, Wr, or) {
        this.send = rr, this.isSuspended = Wr, this.clock = or, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(rr, Wr) {
        const or = (0, jo.i)(rr, Wr);
        null !== or && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(rr)}: 100 are already waiting to be sent`) : (this.held.push({
          message: or,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(or))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < jo.c || this.clock.now() - this.sentAt[0] >= Wm
      }
      sendNow(rr) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > jo.c && this.sentAt.shift(), this.send(rr)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= jo.d) return;
        const rr = this.held.map((rr => {
          let {
            message: Wr
          } = rr;
          return Wr.QX
        }));
        this.held.length = 0, console.warn(`Dropping ${rr.length} game messages, the oldest held over ${jo.d} ms: ${JSON.stringify(rr)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const rr = this.isSuspended() ? 250 : this.sentAt[0] + Wm - this.clock.now();
        this.cancelFlush = this.clock.after(rr, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const rr = this.held[0];
            this.held.shift(), this.sendNow(rr.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var mm = or(4012),
      xm = or.n(mm);
    const Vm = [1, 1, 1];

    function Zm(rr) {
      if (!rr) return [...Vm];
      try {
        const [Wr, or, mr] = xm()(rr).rgb().array();
        return [Wr / 255, or / 255, mr / 255]
      } catch (Wr) {
        return console.warn(`Invalid groundArrowPath colour "${rr}":`, Wr), [...Vm]
      }
    }
    var dm = or(40149);
    const Rm = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      gm = [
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
      Xm = gm.map((rr => {
        let [Wr] = rr;
        return Wr
      })),
      nm = Uint8Array.from(gm, (rr => {
        let [, Wr] = rr;
        return Wr
      })),
      Sm = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Em = 8,
      Bm = [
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
    var Nm = or(40100),
      Um = or(40123),
      zm = or(2763),
      Dm = or(40141);
    const pm = "waterEnter",
      Km = "waterDive",
      Lm = "waterSwim",
      lm = "waterUnder",
      Qm = "waterMove",
      Fm = "waterBubble",
      am = [lm, Qm],
      Cm = [pm, Km, Lm, Fm, ...am];
    var Am = or(40118),
      fm = or(881);
    class wm {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fm.e;
        this.sound = rr, this.onError = Wr, this.idle = or, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = rr => {
          this.cancelIdle = null;
          try {
            if (rr.timeRemaining() >= 1) {
              let rr = this.queue.shift();
              for (; void 0 !== rr && !this.load(rr);) rr = this.queue.shift()
            }
          } catch (Wr) {
            this.onError(Wr)
          } finally {
            this.schedule()
          }
        }
      }
      preload(rr) {
        const Wr = [...rr].sort(((rr, Wr) => rr - Wr));
        for (const or of Wr) this.asked.has(or) || (this.asked.add(or), this.queue.push(or));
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
        const Wr = this.sound(rr, !1),
          or = this.sound(rr, !0),
          [mr, xr] = "unloaded" === Wr.state() && "unloaded" !== or.state() ? [or, Wr] : [Wr, or],
          Vr = this.gen,
          Zr = () => {
            try {
              Vr === this.gen && "unloaded" === xr.state() && xr.load()
            } catch (rr) {
              this.onError(rr)
            }
          },
          dr = mr.state();
        return "unloaded" === dr ? (mr.once("load", Zr), mr.load(), !0) : "unloaded" === xr.state() && ("loading" === dr ? (mr.once("load", Zr), !1) : (xr.load(), !0))
      }
    }
    var Om = or(42097);

    function km(rr) {
      var Wr;
      const or = function(rr) {
        let Wr = 0,
          or = Xm.length;
        for (; Wr < or;) {
          const mr = Wr + or >>> 1;
          Xm[mr] < rr ? Wr = mr + 1 : or = mr
        }
        return Wr
      }(rr);
      if ("" === rr || null === (Wr = Xm[or]) || void 0 === Wr || !Wr.startsWith(rr)) return null;
      if (Xm[or] === rr) return [or, 1];
      let mr = or + 1;
      for (; mr < Xm.length && Xm[mr].startsWith(rr);) mr++;
      return [or, mr - or]
    }

    function hm(rr) {
      let [Wr, or] = rr, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === or ? Wr : Wr + Math.floor(mr() * or)
    }

    function cm(rr) {
      for (const Wr of Bm)
        if (Wr[0] <= rr && rr < Wr[0] + Wr[1]) return Wr;
      return null
    }

    function bm(rr) {
      const Wr = [];
      for (const or of rr) {
        const rr = km(or);
        if (null !== rr)
          for (let or = rr[0]; or < rr[0] + rr[1]; or++) Wr.push(or)
      }
      return Wr
    }

    function Gm(rr) {
      const Wr = [];
      for (let or = 0; or < nm.length; or++) nm[or] === rr && Wr.push(or);
      return Wr
    }
    const tm = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      em = wo.c.QE * wo.c.playerEyeToHeightRatio,
      Im = [0, 0, -1, 0, 1, 0],
      Mm = Rm.indexOf("note");

    function Jm(rr) {
      return rr >= 0 ? Math.min(1, rr) : 0
    }
    class qm {
      constructor(rr, Wr, or, mr, xr) {
        this.group = rr, this.loudness = Wr, this.startMs = or, this.howl = mr, this.host = xr, this.id = 0, this.direct = !1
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
    class Hm {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          mr = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = rr, this.listener = Wr, this.now = or, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Am.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: rr => this.aliveVoice(rr),
          started: rr => this.started.has(rr),
          drop: rr => {
            var Wr;
            null === (Wr = this.live.get(rr)) || void 0 === Wr || Wr.howl.stop(rr), this.forget(rr)
          }
        }, this.handlers = {
          playSound: (rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) => {
            if (mr >= Xm.length) return;
            const gr = 0 !== (xr & Nr.ie.Loop);
            (0, zm.q)("audio") && Xm[mr].startsWith("water") && (0, zm.k)("audio", `water: play ${Xm[mr]} volume ${Zr.toFixed(2)}${gr?" loop":""}${xr&Nr.ie.TwoD?"":" spatial (not the local player's)"}`), xr & Nr.ie.TwoD ? this.start(mr, !1, Zr, Vr, dr, gr, cm(mr)) : this.startSpatial(mr, Zr, Vr, dr, gr, rr, Wr, or, Rr, this.earDistSq(rr, Wr, or), cm(mr))
          },
          soundPos: (rr, Wr, or, mr) => {
            const xr = this.core.get(mr);
            var Vr;
            void 0 !== xr && (null === (Vr = this.live.get(xr)) || void 0 === Vr || Vr.howl.pos(or, Wr, rr, xr))
          },
          soundSet: (rr, Wr, or, mr) => {
            const xr = this.core.get(rr),
              Vr = void 0 === xr ? void 0 : this.live.get(xr);
            void 0 !== xr && Vr && (this.setRel(xr, Wr), Vr.rate = or, Vr.howl.rate(or, xr), Vr.spatial && Vr.howl.pannerAttr({
              refDistance: mr
            }, xr))
          },
          soundFade: (rr, Wr, or, mr) => {
            const xr = this.core.get(rr);
            void 0 !== xr && this.fade(xr, Wr, or, 0 !== (mr & Nr.fe.StopAfter))
          },
          soundStop: rr => {
            const Wr = this.core.get(rr);
            var or;
            void 0 !== Wr && (null === (or = this.live.get(Wr)) || void 0 === or || or.howl.stop(Wr), this.forget(Wr))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new wm(((rr, Wr) => this.howl(rr, Wr)), (rr => {
          this.errors++, console.error("Audio preload failed", rr)
        }), mr)
      }
      preload(rr) {
        this.loader.preload(rr)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let rr = 0; rr < Xm.length; rr++) {
          if (Um.c.has(Rm[nm[rr]])) continue;
          const Wr = [];
          for (const or of [!1, !0]) {
            const mr = um(rr, or),
              xr = this.howls.get(mr);
            void 0 !== xr && "loading" !== xr.state() && Wr.push({
              key: mr,
              howl: xr
            })
          }
          if (Wr.some((rr => {
              let {
                howl: Wr
              } = rr;
              return "loaded" === Wr.state()
            })))
            for (const {
                key: rr,
                howl: or
              }
              of Wr) this.howls.delete(rr), "loaded" === or.state() ? (0, Nm.g)(or) : or.unload()
        }
      }
      onAudioEvent(rr, Wr, or, mr) {
        if (rr < Nr.l.PlaySound || rr > Nr.l.SoundReset) return !1;
        try {
          return (0, Nr.re)(rr, Wr, or, mr, this.handlers)
        } catch (xr) {
          return this.errors++, console.error("Audio event failed", xr), !0
        }
      }
      applyListener(rr) {
        const Wr = 0 !== Nr.u.underwater(rr, 0);
        Wr !== this.underwater && (this.underwater = Wr, this.listener.muffle(Wr));
        const or = 0 !== Nr.u.waterNear(rr, 0);
        if (or !== this.waterNear && (this.waterNear = or, or)) try {
          for (const rr of bm(am)) {
            const Wr = this.howl(rr, !1);
            "unloaded" === Wr.state() && Wr.load()
          }
        } catch (Vr) {
          this.errors++, console.error("Audio preload failed", Vr)
        }
        const mr = this.nextPose;
        for (let Zr = 0; Zr < 3; Zr++) mr[2 - Zr] = Nr.u.listener(rr, 0, Zr), mr[5 - Zr] = Nr.u.forward(rr, 0, Zr), mr[8 - Zr] = Nr.u.up(rr, 0, Zr);
        0 === mr[3] && 0 === mr[4] && 0 === mr[5] && mr.set(this.posed ? this.pose.subarray(3) : Im, 3);
        for (let Zr = 0; Zr < 9; Zr++)
          if (!Number.isFinite(mr[Zr])) return;
        const xr = this.pose;
        if (this.posed) {
          let rr = !0;
          for (let Wr = 0; Wr < 9 && rr; Wr++) rr = mr[Wr] === xr[Wr];
          if (rr) return
        }
        this.listener.apply(mr) && (xr.set(mr), this.posed = !0)
      }
      playGame(rr, Wr, or, mr, xr, Vr, Zr) {
        const dr = km(rr);
        if (null === dr) return Om.c;
        const Rr = hm(dr),
          gr = dr[1] > 1 ? dr : null;
        if (!or) {
          const {
            howl: rr,
            id: or
          } = this.start(Rr, !1, Wr, 0, 1, Zr, gr);
          return this.gameSound(rr, or, !1)
        }
        const Xr = or[0],
          nr = or[1] + em,
          Sr = or[2];
        if (!Number.isFinite(Xr) || !Number.isFinite(nr) || !Number.isFinite(Sr)) return Om.c;
        let Er;
        if (mr) {
          const rr = Xr - mr[0],
            Wr = nr - mr[1],
            or = Sr - mr[2];
          if (Er = rr * rr + Wr * Wr + or * or, Er > xr * xr) return Om.c
        } else Er = this.earDistSq(Xr, nr, Sr);
        const Br = this.startSpatial(Rr, Wr, 0, 1, Zr, Xr, nr, Sr, Vr, Er, gr);
        return Br ? this.gameSound(Br.howl, Br.id, !0) : Om.c
      }
      setMaster(rr, Wr) {
        this.level = Jm(rr);
        const or = Wr ? this.level : 0;
        if (or !== this.master) {
          this.master = or;
          for (const [rr, Wr] of this.live) Wr.fadeMs = 0, Wr.gain = Wr.rel * this.master, Wr.howl.volume(Wr.gain, rr)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Wr of [...this.core.values()]) {
          var rr;
          null === (rr = this.live.get(Wr)) || void 0 === rr || rr.howl.stop(Wr)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [rr, Wr] of [...this.live]) Wr.howl.stop(rr), this.forget(rr);
        this.core.clear()
      }
      gameSound(rr, Wr, or) {
        const mr = {
          stop: () => (this.live.has(Wr) && rr.stop(Wr), mr),
          fade: (rr, or, xr) => {
            var Vr, Zr;
            const dr = this.level > 0 ? or / this.level : or > 0 && null !== (Vr = null === (Zr = this.live.get(Wr)) || void 0 === Zr ? void 0 : Zr.rel) && void 0 !== Vr ? Vr : 0;
            return this.fade(Wr, dr, xr, !1), mr
          },
          rate: or => {
            const xr = this.live.get(Wr);
            return xr && (xr.rate = function(rr) {
              return rr > 0 && rr < 1 / 0 ? rr : 1
            }(or), rr.rate(xr.rate, Wr)), mr
          },
          getVolume: () => {
            var rr, or;
            return (null !== (rr = null === (or = this.live.get(Wr)) || void 0 === or ? void 0 : or.rel) && void 0 !== rr ? rr : 0) * this.level
          },
          getRelativeVolume: () => {
            var rr, or;
            return null !== (rr = null === (or = this.live.get(Wr)) || void 0 === or ? void 0 : or.rel) && void 0 !== rr ? rr : 0
          },
          setRelativeVolume: rr => (this.setRel(Wr, rr), mr),
          setPannerAttr: xr => {
            if (or && this.live.has(Wr)) {
              const or = {
                ...tm,
                refDistance: yo.i
              };
              for (const [rr, Wr] of Object.entries(xr)) "number" !== typeof Wr && "string" !== typeof Wr || (or[rr] = Wr);
              rr.pannerAttr({
                coneOuterAngle: or.coneOuterAngle
              }, Wr), rr.pannerAttr(or, Wr)
            }
            return mr
          },
          setPosition: xr => (or && this.live.has(Wr) && Number.isFinite(xr[0] + xr[1] + xr[2]) && rr.pos(xr[2], xr[1], xr[0], Wr), mr),
          setMuffle: or => (this.live.has(Wr) && this.listener.muffleSound(rr, Wr, or), mr)
        };
        return mr
      }
      startSpatial(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
        const nr = this.howl(rr, !0);
        let Sr = null;
        if (!xr) {
          if (this.failed.has(nr)) return null;
          const or = nm[rr] === Mm ? null : (0, Am.h)(Xm[rr]),
            mr = (0, Am.g)(Jm(Wr), Math.sqrt(gr), Rr);
          if (Sr = new qm(or, mr, this.now(), nr, this.voiceHost), !this.voices.admit(Sr)) return null
        }
        this.loadOnFirstPlay(nr, Xr, !0);
        const Er = function(rr, Wr, or, mr, xr) {
          if ("loaded" !== rr.state() || 0 !== rr._queue.length || !Number.isFinite(Wr + or + mr)) return xr();
          rr._pos = [mr, or, Wr];
          try {
            return xr()
          } finally {
            rr._pos = null
          }
        }(nr, Vr, Zr, dr, (() => this.start(rr, !0, Wr, or, mr, xr, Xr)));
        return Sr && (Sr.id = Er.id, Sr.direct = "loaded" === nr.state() && !nr._playLock), nr.pannerAttr({
          coneOuterAngle: 360
        }, Er.id), nr.pannerAttr({
          ...tm,
          refDistance: Rr
        }, Er.id), nr.pos(dr, Zr, Vr, Er.id), !xr && this.posed && (0, Dm.k)() && (0, Dm.i)(Rm[nm[rr]], Xm[rr], Vr - this.pose[2], dr - this.pose[0]), Er
      }
      aliveVoice(rr) {
        const Wr = this.live.get(rr);
        if (!Wr) return;
        const or = Wr.howl._soundById(rr);
        if (or && !or._ended) return Wr;
        this.forget(rr)
      }
      earDistSq(rr, Wr, or) {
        if (!this.posed) return 0;
        const mr = rr - this.pose[2],
          xr = Wr - this.pose[1],
          Vr = or - this.pose[0];
        return mr * mr + xr * xr + Vr * Vr
      }
      start(rr, Wr, or, mr, xr, Vr, Zr) {
        const dr = Jm(or),
          Rr = this.howl(rr, Wr);
        this.loadOnFirstPlay(Rr, Zr, Wr);
        const gr = Rr.play(Nm.e),
          Xr = dr * this.master;
        return Rr.volume(Xr, gr), this.live.set(gr, {
          howl: Rr,
          rel: dr,
          gain: Xr,
          fadeFrom: Xr,
          fadeAt: 0,
          fadeMs: 0,
          rate: xr,
          handle: mr,
          spatial: Wr,
          stopTimer: void 0
        }), 0 !== mr && this.core.set(mr, gr), 1 !== xr && Rr.rate(xr, gr), Vr && Rr.loop(!0, gr), {
          howl: Rr,
          id: gr
        }
      }
      loadOnFirstPlay(rr, Wr, or) {
        "unloaded" === rr.state() && (rr.load(), null !== Wr && this.loadPick(Wr, or))
      }
      loadPick(rr, Wr) {
        let [or, mr] = rr;
        for (let Vr = or; Vr < or + mr; Vr++) {
          var xr;
          const rr = this.howl(Vr, Wr);
          "unloaded" === rr.state() && "loading" !== (null === (xr = this.howls.get(um(Vr, !Wr))) || void 0 === xr ? void 0 : xr.state()) && rr.load()
        }
      }
      howl(rr, Wr) {
        const or = um(rr, Wr);
        let mr = this.howls.get(or);
        if (!mr) {
          const xr = this.createHowl(Xm[rr], Wr);
          xr.on("end", (rr => {
            xr.loop(rr) || this.forget(rr)
          })), xr.on("stop", (rr => {
            this.forget(rr)
          })), xr.on("play", (rr => {
            this.live.has(rr) && this.started.add(rr)
          })), xr.on("loaderror", (rr => {
            if ("loaded" !== xr.state()) {
              this.failed.add(xr);
              for (const [rr, Wr] of this.live) Wr.howl === xr && this.forget(rr)
            } else "number" === typeof rr && this.forget(rr)
          })), this.howls.set(or, xr), mr = xr
        }
        return mr
      }
      setRel(rr, Wr) {
        const or = this.live.get(rr);
        or && (Tm(or), or.fadeMs = 0, or.rel = Jm(Wr), or.gain = or.rel * this.master, or.howl.volume(or.gain, rr))
      }
      fade(rr, Wr, or, mr) {
        const xr = this.live.get(rr);
        if (!xr) return;
        Tm(xr);
        const {
          howl: Vr
        } = xr, Zr = this.gainNow(xr);
        xr.rel = Jm(Wr), xr.gain = xr.rel * this.master;
        const dr = or > 0 ? Math.min(or, 65535) : 0,
          Rr = "loaded" !== Vr.state() || Vr._playLock,
          gr = 0 === dr || Zr === xr.gain || Rr && Vr._queue.some((rr => "fade" === rr.event));
        xr.fadeMs = gr ? 0 : dr, gr ? Vr.volume(xr.gain, rr) : (xr.fadeFrom = Zr, xr.fadeAt = this.now(), Vr.fade(Zr, xr.gain, dr, rr)), mr && (gr ? Vr.stop(rr) : xr.stopTimer = setTimeout((() => {
          xr.stopTimer = void 0, Vr.stop(rr)
        }), dr))
      }
      gainNow(rr) {
        if (rr.fadeMs > 0) {
          const Wr = (this.now() - rr.fadeAt) / rr.fadeMs;
          if (Wr < 1) return rr.fadeFrom + (rr.gain - rr.fadeFrom) * Math.max(0, Wr);
          rr.fadeMs = 0
        }
        return rr.gain
      }
      forget(rr) {
        this.started.delete(rr);
        const Wr = this.live.get(rr);
        Wr && (Tm(Wr), this.live.delete(rr), 0 !== Wr.handle && this.core.get(Wr.handle) === rr && this.core.delete(Wr.handle))
      }
    }

    function um(rr, Wr) {
      return 2 * rr + (Wr ? 1 : 0)
    }

    function Tm(rr) {
      void 0 !== rr.stopTimer && (clearTimeout(rr.stopTimer), rr.stopTimer = void 0)
    }
    var Ym = or(41939);

    function sm(rr, Wr) {
      return Wr.set(rr), Wr
    }
    class ym {
      constructor(rr, Wr, or, mr) {
        this.key = rr, this.model = Wr, this.host = mr, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Qq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.wE = !1, this.capacity = Math.max(1, Math.ceil(or)), this.records = new Float32Array(this.capacity * To.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Nr.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(mr.cmd())
      }
      setOrigin(rr, Wr, or) {
        this.origin[0] = rr, this.origin[1] = Wr, this.origin[2] = or
      }
      markDirty(rr) {
        !this.wE && rr >= 0 && rr < this.capacity && rr < Nr.yc.Max && this.YG(rr, rr + 1)
      }
      commit(rr) {
        if (this.wE) return;
        (rr = Math.min(Math.max(Math.floor(rr), 0), this.capacity, Nr.yc.Max)) > this.count && this.YG(this.count, rr), this.count = rr;
        const {
          origin: Wr,
          sentOrigin: or,
          dirtyList: mr
        } = this, xr = this.Qq !== rr, Vr = or[0] !== Wr[0] || or[1] !== Wr[1] || or[2] !== Wr[2];
        if (0 === mr.length && !xr && !Vr) return;
        const Zr = this.host.cmd();
        if (!Zr || !this.make(Zr)) return;
        const dr = mr.length,
          {
            records: Rr,
            tailView: gr
          } = this;
        for (let Xr = 0; Xr < dr; Xr++) {
          const rr = mr[Xr],
            Wr = rr * To.e,
            or = Xr * Nr.yc.Bytes,
            xr = 0 !== Rr[Wr + To.i] ? Nr.yc.Hidden : 0;
          gr.setUint32(or, (rr | xr) >>> 0, !0), gr.setFloat32(or + 4, Rr[Wr], !0), gr.setFloat32(or + 8, Rr[Wr + 1], !0), gr.setFloat32(or + 12, Rr[Wr + 2], !0)
        }
        if ((0, Nr.Ze)(Zr, 0, this.key, rr, Wr, dr, this.tailOf(dr))) {
          for (let rr = 0; rr < dr; rr++) this.isDirty[mr[rr]] = 0;
          mr.length = 0, this.Qq = rr, or[0] = Wr[0], or[1] = Wr[1], or[2] = Wr[2]
        }
      }
      grow(rr) {
        (rr = Math.ceil(rr)) <= this.capacity || this.wE || (this.records = sm(this.records, new Float32Array(rr * To.e)), this.isDirty = sm(this.isDirty, new Uint8Array(rr)), this.tail = new Uint8Array(rr * Nr.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = rr)
      }
      dispose() {
        this.wE || (this.wE = !0, this.host.wE(this, this.made ? this.key : null))
      }
      make(rr) {
        if (!this.made && rr) {
          const {
            item: Wr,
            scale: or,
            yaw: mr
          } = this.model;
          this.made = (0, Nr.af)(rr, 0, this.key, Wr, or, mr)
        }
        return this.made
      }
      tailOf(rr) {
        const Wr = rr * Nr.yc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Wr || (this.tailCut = this.tail.subarray(0, Wr)), this.tailCut
      }
      YG(rr, Wr) {
        const {
          dirtyList: or,
          isDirty: mr
        } = this;
        for (let xr = rr; xr < Wr; xr++) 0 === mr[xr] && (mr[xr] = 1, or.push(xr))
      }
    }
    var im = or(697),
      Pm = or(44189);
    const jm = new TextEncoder,
      rx = new Uint8Array(0),
      Wx = [0, 0, 0];
    class ox {
      constructor(rr, Wr) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: rr,
          serverId: Wr,
          owes: rr => {
            this.owing.add(rr)
          },
          settled: (rr, Wr) => {
            this.owing.delete(rr), Wr && this.live.delete(rr)
          }
        }
      }
      create(rr, Wr) {
        return or = rr, im.m.includes(or) ? this.add({
          lifeform: nr.e.indexOf(rr)
        }, Wr) : null;
        var or
      }
      createCosmetic(rr, Wr) {
        const or = Pm.COSMETIC_MODEL_KEYS.get(rr);
        return void 0 === or ? null : this.add({
          attachment: or
        }, Wr)
      }
      add(rr, Wr) {
        const or = new mx(++this.keys, rr, Wr, this.host);
        return this.live.add(or), or
      }
      disposeAll() {
        for (const rr of [...this.live]) rr.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const rr = this.host.cmd();
        for (const Wr of this.owing)
          if (!Wr.sync(rr)) return
      }
    }
    class mx {
      constructor(rr, Wr, or, mr) {
        this.key = rr, this.source = Wr, this.scale = or, this.host = mr, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rx, this.perch = null, this.owed = 1, this.wE = !1, this.sync()
      }
      setPose(rr, Wr) {
        this.wE || (this.feet[0] = rr[0], this.feet[1] = rr[1], this.feet[2] = rr[2], this.yaw = Wr, this.owed |= 2, this.sync())
      }
      setVisible(rr) {
        this.wE || rr === this.visible || (this.visible = rr, this.owed |= 4, this.sync())
      }
      setClip(rr) {
        this.wE || rr === this.clip || (this.clip = rr, this.clipBytes = null === rr ? rx : jm.encode(rr), this.owed |= 16, this.sync())
      }
      setPerch(rr) {
        this.wE || (this.perch = rr, this.owed |= 32, this.sync())
      }
      dispose() {
        this.wE || (this.wE = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(rr) ? (this.host.settled(this, this.wE), !0) : (this.host.owes(this), !1)
      }
      write(rr) {
        if (!rr) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Nr.jf)(rr, 0, this.key, this.source.lifeform, this.scale) : (0, Nr.Be)(rr, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Wr,
          perch: or
        } = this, mr = (2 & Wr ? Nr.ed.Pose : 0) | (4 & Wr ? Nr.ed.Visible : 0) | (16 & Wr ? Nr.ed.Clip : 0) | (32 & Wr ? Nr.ed.Perch : 0);
        if (0 !== mr) {
          var xr, Vr;
          if (!(0, Nr.gf)(rr, 0, this.key, mr, this.visible ? 1 : 0, or ? 1 : 0, this.feet, this.yaw, or ? this.host.serverId(or.WZ) : 0, null !== (xr = null === or || void 0 === or ? void 0 : or.offset) && void 0 !== xr ? xr : Wx, null !== (Vr = null === or || void 0 === or ? void 0 : or.yaw) && void 0 !== Vr ? Vr : 0, 16 & Wr ? this.clipBytes : rx)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Nr.cf)(rr, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var xx = or(42223);

    function Vx(rr, Wr, or, mr) {
      return (0, xx.c)(), (0, Nr.Wf)(rr, Wr, or, mr)
    }
    var Zx = or(41926),
      dx = or(42243);
    const Rx = [0, 0, 0],
      gx = [0, 0, 0],
      Xx = [0, 0, 0],
      nx = [0, 0, 0],
      Sx = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Ex = [0, 0, 0],
      Bx = [0, 0],
      Nx = [1, 1, 1],
      Ux = 1 / 3;
    const zx = Yo.e;

    function Dx(rr) {
      const Wr = Yo.b[rr],
        or = Wr && Yo.e[Wr.mainMultiblock];
      return or && {
        main: or,
        x: Wr.compX,
        y: Wr.compY,
        z: Wr.compZ
      }
    }

    function px(rr) {
      if (null === rr || void 0 === rr) return Nr.ld;
      const Wr = +rr;
      return Number.isInteger(Wr) && Wr >= -2147483648 && Wr <= 2147483647 && String(Wr) === String(rr) ? Wr : Nr.ld
    }

    function Kx(rr, Wr, or) {
      return (0, Nr.cg)(rr, 0, Wr, null !== or && void 0 !== or ? or : Number.NaN)
    }
    class Lx {
      constructor(rr) {
        this.deps = rr, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new ox((() => this.deps.cmd()), px), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new om((rr => {
          const Wr = this.deps.sendCmd();
          null !== Wr && Vx(Wr, 0, Zx.d.GameCodeMessage, (0, Ko.e)((0, Zx.v)(rr)))
        }), (() => this.deps.connectionSuspended()), rm), this.poolHost = {
          cmd: () => this.deps.cmd(),
          wE: (rr, Wr) => {
            this.livePools.delete(rr), null !== Wr && (this.owedFrees.push(Wr), this.flushOwed())
          }
        }, this.api = rr.api, this.live = rr.live, this.chunks = rr.chunks, this.items = rr.items, this.tables = rr.tables
      }
      isLocal(rr) {
        return null !== rr && void 0 !== rr && +rr === this.api.localId
      }
      assertLocal(rr, Wr) {
        if (!this.isLocal(rr)) throw new Error(`Attempted to ${Wr} for a player that is not the local player`)
      }
      GK(rr) {
        const Wr = this.api.GK(rr);
        if (!Wr) throw new Error(`Entity ${rr} has no replicated position`);
        return Wr
      }
      checkValid(rr) {
        return !!this.deps.isSessionLive() && (null === rr || void 0 === rr || this.api.checkValid(rr))
      }
      isAlive(rr) {
        return !1 !== this.api.isAlive(rr)
      }
      getItemStat(rr, Wr, or) {
        return this.isLocal(rr) || null !== rr && "Player" === this.api.getEntityType(rr) ? this.tables.getItemStat(Wr, or) : this.tables.getDefaultItemStat(Wr, or)
      }
      getClientOption(rr, Wr) {
        return this.assertLocal(rr, "get a client option"), this.tables.getClientOption(Wr)
      }
      openShop(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(rr, "open shop"), dr.l.Un("showShopFromServer", {
          toggle: Wr,
          vr: or
        }, !0)
      }
      sendMessage(rr, Wr, or) {
        this.assertLocal(rr, "send a message");
        const mr = "string" === typeof Wr ? [{
          str: Wr,
          style: or
        }] : Wr;
        dr.l.Un("chat", {
          content: mr
        }, !0)
      }
      getEntityType(rr) {
        return this.api.getEntityType(rr)
      }
      getEntityName(rr) {
        const Wr = px(rr);
        return Wr === Nr.ld ? void 0 : (0, Ym.g)(this.api, Wr)
      }
      hasEffect(rr, Wr) {
        const or = px(rr);
        return or !== Nr.ld && (0, Ym.e)(this.api, or, Wr)
      }
      getMetaInfo(rr) {
        return this.tables.getMetaInfo(rr)
      }
      getPlayerDbId(rr) {
        return this.assertLocal(rr, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(rr, Wr, or) {
        if (!this.chunks.dataCleared(rr, Wr, or)) return (0, Ym.c)(this.api, rr, Wr, or)
      }
      LS(rr, Wr, or, mr) {
        this.setBlockId(rr, Wr, or, this.tables.getItemId(mr))
      }
      setOtherEntitySetting(rr, Wr, or, mr) {
        if (!this.isLocal(rr)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Nr.Ad, or)) throw new Error(`Unknown other-entity setting ${or}`);
        const xr = Nr.Ad[or],
          Vr = px(Wr);
        if (Vr === Nr.ld || !this.deps.beforeWrite()) return;
        const Zr = (0, Ko.e)(mr);
        if (Zr.length > 16384) throw new Error(`The other-entity setting ${or}'s value is over 16384 bytes`);
        const dr = this.api.memoryView(Uint8Array, this.api.scratch(), Zr.length, "set_other_entity_setting's value");
        dr && (dr.set(Zr), this.api.queries.setOtherEntitySetting(Vr, xr, Zr.length))
      }
      getPositionView(rr) {
        return this.live.position(+rr)
      }
      readDrawnPosition(rr, Wr) {
        return this.api.readDrawnPosition(px(rr), Wr)
      }
      getDrawnHeading(rr) {
        const Wr = this.drawnEntity(rr);
        if (!Wr) return null;
        if (1 === Nr.tb.headingIsDrawn(Wr, 0)) return Nr.tb.heading(Wr, 0);
        const or = this.api.apiView;
        return this.isLocal(rr) && 0 === (Nr.q.playerFlags(or, 0) & Nr.Nd.FreeCam) ? Nr.q.heading(or, 0) : null
      }
      getDrawnEyeHeight(rr) {
        const Wr = this.drawnEntity(rr),
          or = Wr ? Nr.tb.eyeHeight(Wr, 0) : 0;
        return or > 0 ? or : null
      }
      isArmourPartWorn(rr, Wr) {
        const or = this.drawnEntity(rr);
        return null !== or && 0 !== (Nr.tb.armourWorn(or, 0) & 1 << nr.c.indexOf(Wr))
      }
      drawnEntity(rr) {
        const Wr = px(rr);
        return Wr === Nr.ld || this.api.queries.directorEntity(Wr) < Nr.tb.BYTES ? null : this.api.scratchData(Nr.tb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(rr) {
        const Wr = px(rr);
        return Wr !== Nr.ld && 1 === this.api.queries.entityDrawn(Wr)
      }
      getPlayerIds() {
        return dx.h.ids()
      }
      getPlayerCosmetics(rr) {
        var Wr;
        return null !== (Wr = (0, dx.i)(rr)) && void 0 !== Wr ? Wr : null
      }
      getLocalPlayerMovement() {
        const rr = Nr.q.playerFlags(this.api.apiView, 0);
        return 0 === (rr & Nr.Nd.Replay) && this.api.readDrawnPosition(this.api.localId, Xx) ? {
          onGround: 0 !== (rr & Nr.Nd.OnGround),
          jumpHeld: 0 !== (rr & Nr.Nd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, so.h)(this.deps.localPhysicsType())
      }
      iH(rr) {
        return this.isLocal(rr) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var rr, Wr;
        return "Gun" === (null === (rr = this.aliveHeld()) || void 0 === rr || null === (Wr = rr.typeObj) || void 0 === Wr ? void 0 : Wr.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var rr, Wr;
        const or = (0, io.c)(mr.d.get("crosshairGameView"), mr.d.get("crosshairShownOverride"));
        if (null !== or) return or;
        const xr = null === (rr = this.aliveHeld()) || void 0 === rr ? void 0 : rr.typeObj,
          Vr = "Gun" === (null === xr || void 0 === xr ? void 0 : xr.type),
          Zr = Vr || !0 === (null === xr || void 0 === xr ? void 0 : xr.showsAimingUi),
          dr = 0 === (Nr.q.playerFlags(this.api.apiView, 0) & Nr.Nd.ZoomFirstPerson),
          Rr = null !== (Wr = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Wr ? Wr : null;
        return (0, io.g)({
          gun: Vr,
          aimable: Zr
        }, dr, (0, Po.c)(), Rr)
      }
      setCrosshairShown(rr) {
        mr.d.set({
          crosshairShownOverride: rr
        })
      }
      getInventoryFreeSlotCount(rr) {
        return this.isLocal(rr) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(rr) {
        return this.isLocal(rr) ? this.items.selectedSlot : null
      }
      getItemSlot(rr, Wr) {
        return this.isLocal(rr) ? this.items.slot(Wr) : null
      }
      swapInventorySlots(rr, Wr) {
        return this.items.swap(rr, Wr)
      }
      isPlayerCrouching(rr) {
        if (this.isLocal(rr)) return 0 !== (Nr.q.playerFlags(this.api.apiView, 0) & Nr.Nd.Crouching);
        const Wr = px(rr);
        return Wr !== Nr.ld && 1 === this.api.queries.entityCrouching(Wr)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Nr.q.playerFlags(this.api.apiView, 0) & Nr.Nd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.pT()
      }
      getActionRay() {
        const rr = this.api.apiView;
        for (let Wr = 0; Wr < 3; Wr++) Sx.origin[Wr] = Nr.q.Zor(rr, 0, Wr), Sx.direction[Wr] = Nr.q.actionDir(rr, 0, Wr);
        return Sx
      }
      canModifyBlockAt(rr, Wr, or) {
        return 1 === this.api.queries.canModify(rr, Wr, or)
      }
      isSolidToPlayerBlockId(rr) {
        return this.tables.isSolidBlockId(rr) && !this.chunks.isWalkThrough(rr)
      }
      blockNameToBlockId(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(rr, Wr)
      }
      blockIdToBlockName(rr) {
        return this.tables.nameOfId(rr)
      }
      dor(rr, Wr, or, mr, xr) {
        return 1 === this.api.queries.terrainBlocked(mr, rr, Wr, or, px(null !== xr && void 0 !== xr ? xr : null))
      }
      getChunkVersion(rr, Wr, or) {
        return this.chunks.version(rr, Wr, or)
      }
      scanBlocks(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        return this.chunks.scan(rr, Wr, or, mr, xr, Vr, Zr, dr)
      }
      readColumnTops(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        this.chunks.columnTops(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(rr, Wr, or) {
        return this.chunks.isLoaded(rr, Wr, or)
      }
      getBlockId(rr, Wr, or) {
        return this.chunks.bX(rr, Wr, or)
      }
      playSound(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(rr)) return null;
        const Zr = this.playSoundFrom(Wr, or, xr, Vr);
        return 1 === mr ? Zr : Zr.rate(mr)
      }
      preloadSounds(rr) {
        var Wr, or;
        null === (Wr = (or = this.deps).preloadSounds) || void 0 === Wr || Wr.call(or, rr)
      }
      prepareSoundMuffle(rr) {
        (0, dm.f)(rr)
      }
      playSoundFrom(rr, Wr, or, mr) {
        var xr, Vr;
        const Zr = this.deps.playSound;
        if (!Zr) return Om.c;
        const dr = null === or || void 0 === or ? void 0 : or.KV,
          Rr = null !== (xr = null === or || void 0 === or ? void 0 : or.maxHearDist) && void 0 !== xr ? xr : yo.e,
          gr = null !== (Vr = null === or || void 0 === or ? void 0 : or.refDistance) && void 0 !== Vr ? Vr : yo.i;
        let Xr = null;
        if (Array.isArray(dr)) Rx[0] = dr[0], Rx[1] = dr[1], Rx[2] = dr[2], Xr = Rx;
        else if (void 0 !== dr && null !== dr) {
          const rr = px(dr);
          if (!this.api.isLocal(rr)) {
            if (!this.api.readPosition(rr, Rx)) return Om.c;
            Xr = Rx
          }
        }
        return Zr(rr, Wr, Xr, Xr && this.ear(), Rr, gr, mr)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, gx)) gx[1] += em;
        else {
          const rr = this.api.apiView;
          if (0 === Nr.q.viewProj(rr, 0, 3) && 0 === Nr.q.viewProj(rr, 0, 7) && 0 === Nr.q.viewProj(rr, 0, 11)) return null;
          for (let Wr = 0; Wr < 3; Wr++) gx[Wr] = Nr.q.eye(rr, 0, Wr)
        }
        return Number.isFinite(gx[0] + gx[1] + gx[2]) ? gx : null
      }
      setBlockId(rr, Wr, or, mr) {
        if (!Number.isInteger(mr) || mr < 0 || mr > 65535) throw new Error(`Invalid block id ${mr}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(rr, Wr, or)) return;
        const xr = Math.floor(rr),
          Vr = Math.floor(Wr),
          Zr = Math.floor(or),
          dr = this.predictedCells(xr, Vr, Zr, mr);
        if (1 === this.api.queries.LS(xr, Vr, Zr, mr)) {
          for (let rr = 0; rr < dr.length; rr += 5) this.chunks.setOverlay(dr[rr], dr[rr + 1], dr[rr + 2], dr[rr + 3], 1 === dr[rr + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(rr, Wr) {
        return this.deps.particles.create(rr, Wr)
      }
      playParticleEffect(rr) {
        this.deps.particles.playEffect(rr)
      }
      burstParticlePreset(rr, Wr, or) {
        this.deps.particles.burstPreset(rr, Wr, or)
      }
      createGameMesh(rr, Wr, or) {
        const mr = ++this.meshKeys,
          xr = this.deps.cmd();
        if (!xr) return mr;
        const {
          look: Vr,
          colour: Zr
        } = function(rr) {
          switch (rr.kind) {
            case void 0:
            case "flatEmissive":
              return rr.onTop ? {
                look: Nr.gc.FlatOnTop,
                colour: [...rr.rgb, rr.alpha]
              } : rr.opaque ? {
                look: Nr.gc.FlatOpaque,
                colour: [...rr.rgb, 1]
              } : {
                look: Nr.gc.Flat,
                colour: [...rr.rgb, rr.alpha]
              };
            case "chevronPath":
              return {
                look: Nr.gc.Chevrons, colour: [...Zm(rr.colour), rr.alpha]
              };
            case "furnaceFire":
              return {
                look: Nr.gc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Wr), dr = Math.floor(rr.positions.length / 3), Rr = function(rr, Wr) {
          const or = Math.floor(rr.positions.length / 3),
            mr = rr.indices.length,
            xr = or * (Wr ? 5 : 3),
            Vr = new Uint8Array(4 * (xr + mr)),
            Zr = new DataView(Vr.buffer);
          for (let gr = 0; gr < 3 * or; gr++) Zr.setFloat32(4 * gr, rr.positions[gr], !0);
          if (Wr) {
            var dr;
            const Wr = null !== (dr = rr.uvs) && void 0 !== dr ? dr : [];
            for (let rr = 0; rr < 2 * or; rr++) {
              var Rr;
              Zr.setFloat32(4 * (3 * or + rr), null !== (Rr = Wr[rr]) && void 0 !== Rr ? Rr : 0, !0)
            }
          }
          for (let gr = 0; gr < mr; gr++) Zr.setUint32(4 * (xr + gr), rr.indices[gr], !0);
          return Vr
        }(rr, (0, To.k)(Wr));
        return (0, Nr.Ke)(xr, 0, mr, Vr, Zr, or, dr, rr.indices.length, Rr) && this.liveMeshes.add(mr), mr
      }
      setGameMesh(rr, Wr) {
        var or;
        const mr = this.deps.cmd();
        if (!mr) return;
        let xr = 0;
        Wr.anchor && (xr |= Nr.jc.Anchor, Ex[0] = Wr.anchor[0], Ex[1] = Wr.anchor[1], Ex[2] = Wr.anchor[2]), void 0 !== Wr.visible && (xr |= Nr.jc.Visible), Wr.uvOffset && (xr |= Nr.jc.UvOffset, Bx[0] = Wr.uvOffset[0], Bx[1] = Wr.uvOffset[1]);
        const Vr = null !== (or = Wr.visibility) && void 0 !== or ? or : 1;
        void 0 !== Wr.visibility && (xr |= Nr.jc.Visibility), Wr.scale && (xr |= Nr.jc.Scale, Nx[0] = Wr.scale[0], Nx[1] = Wr.scale[1], Nx[2] = Wr.scale[2]), 0 !== xr && (0, Nr.Se)(mr, 0, rr, xr, Wr.visible ? 1 : 0, Ex, Bx, Vr, Nx)
      }
      disposeGameMesh(rr) {
        const Wr = this.deps.cmd();
        Wr && !(0, Nr.Oe)(Wr, 0, rr) || this.liveMeshes.delete(rr)
      }
      hasPackModel(rr) {
        var Wr, or, mr;
        return null !== (Wr = null === (or = (mr = this.deps).hasPackModel) || void 0 === or ? void 0 : or.call(mr, rr)) && void 0 !== Wr && Wr
      }
      disposeGameOutput() {
        const rr = rr => {
          try {
            rr()
          } catch (Wr) {
            console.error("Error freeing client game output", Wr)
          }
        };
        for (const Wr of [...this.liveMeshes]) rr((() => {
          this.disposeGameMesh(Wr)
        }));
        for (const Wr of [...this.livePools]) rr((() => {
          Wr.dispose()
        }));
        rr((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), rr((() => {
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
      createInstancePool(rr, Wr) {
        const or = this.tables.idOf(rr.item);
        if (void 0 === or) return null;
        const mr = new ym(++this.poolKeys, {
          item: or,
          scale: rr.scale,
          yaw: rr.yaw
        }, Wr, this.poolHost);
        return this.livePools.add(mr), mr
      }
      createMobModel(rr, Wr) {
        return this.mobModels.create(rr, Wr)
      }
      createCosmeticModel(rr, Wr) {
        return this.mobModels.createCosmetic(rr, Wr)
      }
      setRouteChevrons(rr) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !rr || 0 === rr.cells.length) return;
        const Wr = `${rr.colour} ${rr.alpha}`;
        Wr !== this.routeLook && (this.routeLook = Wr, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(rr) {
          const [Wr, or, mr] = rr[0].pos, xr = [], Vr = [], Zr = [];
          return rr.forEach(((rr, dr) => {
            let {
              pos: Rr,
              way: [gr, Xr]
            } = rr;
            const nr = Rr[0] - Wr + .5,
              Sr = Rr[1] - or + .04,
              Er = Rr[2] - mr + .5,
              [Br, Nr] = [.35 * -Xr, .35 * gr],
              [Ur, zr] = [dr * Ux, (dr + 1) * Ux],
              Dr = xr.length / 3;
            xr.push(nr - .5 * gr + Br, Sr, Er - .5 * Xr + Nr), xr.push(nr - .5 * gr - Br, Sr, Er - .5 * Xr - Nr), xr.push(nr + .5 * gr + Br, Sr, Er + .5 * Xr + Nr), xr.push(nr + .5 * gr - Br, Sr, Er + .5 * Xr - Nr), Vr.push(0, Ur, 1, Ur, 0, zr, 1, zr), Zr.push(Dr, Dr + 1, Dr + 2, Dr + 1, Dr + 3, Dr + 2)
          })), {
            positions: xr,
            uvs: Vr,
            indices: Zr
          }
        }(rr.cells), {
          kind: "chevronPath",
          colour: rr.colour,
          alpha: rr.alpha
        }, rr.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(rr) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(rr, 250) / 1e3 * 1.2 * Ux) % 1, this.setRouteSlide())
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
        const Wr = this.deps.cmd();
        if (!Wr) return rr.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let or = 0;
        for (; or < rr.length && (0, Nr.$e)(Wr, 0, rr[or]);) or++;
        rr.splice(0, or);
        const mr = this.pendingStyle;
        if (void 0 !== mr) {
          (mr ? (0, Nr.eg)(Wr, 0, mr.width, mr.alpha, 1, mr.endAtSolidFace ? 1 : 0) : (0, Nr.eg)(Wr, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const xr = this.pendingFar;
        void 0 !== xr && (0, Nr.ag)(Wr, 0, null !== xr && void 0 !== xr ? xr : 0, null === xr ? 1 : 0) && (this.pendingFar = void 0);
        const Vr = this.pendingTurn;
        void 0 !== Vr && (0, Nr.we)(Wr, 0, Vr.direction, Vr.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(rr, Wr) {
        const or = this.deps.cmd(),
          mr = px(rr);
        or && mr !== Nr.ld && (0, Nr.qg)(or, 0, mr, Wr)
      }
      setFacingTolerance(rr, Wr) {
        const or = this.deps.cmd(),
          mr = px(rr);
        or && mr !== Nr.ld && Kx(or, mr, Wr)
      }
      forEachEntity(rr) {
        const {
          api: Wr
        } = this;
        for (let or = 0; or < Wr.idStr.length; or++) {
          const mr = Wr.idStr[or];
          null === mr || lr(Wr.kinds[or]) || rr(mr)
        }
      }
      getEntityInfo(rr) {
        return this.deps.entityInfo.get(rr)
      }
      isEntityInteractable(rr) {
        const Wr = px(rr);
        return Wr !== Nr.ld && 1 === this.api.queries.entityInteractable(Wr)
      }
      isLocalPlayer(rr) {
        return this.isLocal(rr)
      }
      getLineOwner(rr) {
        var Wr;
        const or = null === (Wr = this.deps.entityInfo.get(rr)) || void 0 === Wr ? void 0 : Wr.meshOpts;
        if (!or) return null;
        try {
          const {
            lineToEId: rr
          } = JSON.parse(or);
          return null !== rr && void 0 !== rr ? rr : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const rr = this.api.apiView;
        return nx[0] = Nr.q.eye(rr, 0, 0), nx[1] = Nr.q.eye(rr, 0, 1), nx[2] = Nr.q.eye(rr, 0, 2), nx
      }
      getCameraFar() {
        return Nr.q.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(rr) {
        null !== rr && (this.farSet = !0), this.pendingFar = rr, this.flushOwed()
      }
      turnCamera(rr, Wr) {
        this.writeTurn({
          direction: [rr[0], rr[1], rr[2]],
          ms: Wr
        })
      }
      writeTurn(rr) {
        const Wr = this.deps.cmd();
        this.pendingTurn = Wr && !(0, Nr.we)(Wr, 0, rr.direction, rr.ms) ? rr : void 0
      }
      clearPickupDelay(rr) {
        const Wr = this.deps.cmd(),
          or = px(rr);
        Wr && or !== Nr.ld && (0, Nr.ze)(Wr, 0, or)
      }
      sendChat(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = this.deps.sendCmd();
        return null !== or && Vx(or, 0, Zx.d.Chat, (0, Ko.e)((0, Zx.k)({
          LZ: rr,
          lZ: Wr
        })))
      }
      sendMessageToServer(rr, Wr) {
        this.gameMessages.push(rr, Wr)
      }
      predictedCells(rr, Wr, or, mr) {
        const xr = this.chunks,
          Vr = [],
          Zr = (rr, Wr, or, mr, xr) => {
            Vr.push(rr, Wr, or, mr, this.tables.blockRootId(xr) === this.tables.blockRootId(mr) ? 0 : 1)
          },
          dr = xr.bX(rr, Wr, or),
          Rr = Dx(dr);
        if (Rr) {
          const [mr, Vr, gr] = [rr - Rr.x, Wr - Rr.y, or - Rr.z], Xr = zx[xr.bX(mr, Vr, gr)], nr = null === Xr || void 0 === Xr ? void 0 : Xr.positions.some((rr => rr.id === dr && rr.x === Rr.x && rr.y === Rr.y && rr.z === Rr.z));
          for (const rr of (nr && Xr ? Xr : Rr.main).positions) xr.bX(mr + rr.x, Vr + rr.y, gr + rr.z) === rr.id && Zr(mr + rr.x, Vr + rr.y, gr + rr.z, 0, rr.id)
        }
        const gr = Dx(mr);
        if (gr)
          for (const nr of gr.main.positions) {
            const [mr, Vr, dr] = [rr + nr.x - gr.x, Wr + nr.y - gr.y, or + nr.z - gr.z];
            Zr(mr, Vr, dr, nr.id, xr.bX(mr, Vr, dr))
          } else Zr(rr, Wr, or, mr, dr);
        const Xr = this.tables;
        if ((0 !== Xr.attachedTopOf(dr) || 0 !== Xr.attachedTopOf(mr)) && xr.isLoaded(rr, Wr + 1, or)) {
          let Rr = xr.bX(rr, Wr + 1, or);
          for (let mr = 0; mr < Vr.length; mr += 5) Vr[mr] === rr && Vr[mr + 1] === Wr + 1 && Vr[mr + 2] === or && (Rr = Vr[mr + 3]);
          const gr = this.attachedTopWrite(dr, mr, Rr);
          void 0 !== gr && Zr(rr, Wr + 1, or, gr, Rr)
        }
        return Vr
      }
      attachedTopWrite(rr, Wr, or) {
        const mr = this.tables,
          xr = mr.attachedTopOf(rr),
          Vr = mr.attachedTopOf(Wr),
          Zr = 0 !== xr && 0 !== or && mr.blockRootId(or) === mr.blockRootId(xr);
        return 0 !== xr && 0 !== Vr && mr.blockRootId(rr) === mr.blockRootId(Wr) ? Zr && or !== Vr ? Vr : void 0 : 0 === Vr || !Zr && 0 !== or ? Zr ? 0 : void 0 : Vr
      }
    }
    const lx = Nr.uc + Nr.wc * Nr.Ec.BYTES,
      Qx = 2147483647,
      Fx = new TextDecoder,
      ax = new TextEncoder,
      Cx = Object.freeze({
        Eg: 0,
        EX: null,
        amountAddedToSlot: 0
      }),
      Ax = new Proxy({}, {
        get: () => () => Nr.xd
      });

    function fx(rr) {
      return Number.isInteger(rr) && rr >= 0 && rr <= 65535
    }

    function wx(rr) {
      return Number.isInteger(rr) && rr >= 0 && rr <= 4294967295
    }
    class Ox {
      constructor(rr) {
        this.deps = rr, this.OW = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Nr.wc), this.ids = new Uint16Array(Nr.wc), this.amounts = new Uint16Array(Nr.wc), this.attrRead = new Float64Array(Nr.wc).fill(-1), this.stale = new Uint16Array(Nr.wc), this.staleVersion = new Uint32Array(Nr.wc), this.instances = new Uint32Array(Nr.wc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var Wr;
        return Number.isInteger(rr) && rr >= 0 && rr < this.len && 0 !== this.ids[rr] && null !== (Wr = this.facades[rr]) && void 0 !== Wr ? Wr : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const rr = [];
        for (let Wr = 0; Wr < Math.min(Nr.Ed, this.len); Wr++) rr.push(this.slot(Wr));
        return rr
      }
      freeSlots() {
        let rr = 0;
        for (let Wr = 0; Wr < Math.min(Nr.Ed - Nr.e, this.len); Wr++) 0 === this.ids[Wr] && rr++;
        return rr
      }
      amountOf(rr) {
        let Wr = 0;
        for (let mr = 0; mr < Math.min(Nr.Ed, this.len); mr++) {
          const xr = this.slot(mr);
          var or;
          if ((null === xr || void 0 === xr ? void 0 : xr.name) === rr) Wr += null !== (or = xr.amount) && void 0 !== or ? or : 1
        }
        return Wr
      }
      instance(rr) {
        var Wr;
        return null !== (Wr = this.instances[rr]) && void 0 !== Wr ? Wr : 0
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
          for (const or of [...this.listeners]) try {
            or()
          } catch (Wr) {
            rr(Wr)
          }
        }
      }
      chestOpened(rr, Wr, or) {
        this.OW[0] = rr, this.OW[1] = Wr, this.OW[2] = or, this.version++
      }
      refresh() {
        const rr = this.deps.api.apiView,
          Wr = Nr.q.inventoryViewPtr(rr, 0),
          or = Nr.q.inventoryVersion(rr, 0),
          mr = Nr.q.selectedSlot(rr, 0);
        mr !== this.selected && (this.selected = mr, this.version++);
        const xr = Nr.q.slotIcon(rr, 0);
        if (xr !== this.slotIconId && (this.slotIconId = xr, this.iconChanged = !0), Wr === this.viewPtr && or === this.viewVersion) return;
        this.viewPtr = Wr, this.viewVersion = or;
        const Vr = this.deps.api.memoryData(Wr, lx, 4, "the inventory view"),
          Zr = Vr ? Math.min(Vr.getUint32(0, !0), Nr.wc) : 0;
        Zr !== this.len && (this.len = Zr, this.version++);
        let dr = 0;
        for (let Rr = 0; Rr < Nr.wc; Rr++) {
          const rr = Nr.uc + Rr * Nr.Ec.BYTES,
            Wr = null !== Vr && Rr < Zr ? Nr.Ec.item(Vr, rr) : 0;
          if (0 === Wr || null === Vr) {
            0 !== this.ids[Rr] && (this.ids[Rr] = 0, this.attrRead[Rr] = -1, this.instances[Rr]++, this.version++);
            continue
          }
          const or = Nr.Ec.amount(Vr, rr),
            mr = Nr.Ec.attrVersion(Vr, rr);
          Wr === this.ids[Rr] && or === this.amounts[Rr] || this.fill(Rr, Wr, or), mr !== this.attrRead[Rr] && (this.stale[dr] = Rr, this.staleVersion[dr] = mr, dr++)
        }
        dr > 0 && this.fetchAttributes(dr)
      }
      fill(rr, Wr, or) {
        const {
          tables: mr
        } = this.deps, xr = Wr !== this.ids[rr];
        let Vr = this.facades[rr];
        Vr || (Vr = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[rr] = Vr), xr && (Vr.name = mr.nameOfId(Wr), Vr.typeObj = mr.itemType(Wr), Vr.attributes = {
          customAttributes: {}
        }, this.attrRead[rr] = -1, this.instances[rr]++), Vr.amount = 0 === or ? null : or, this.ids[rr] = Wr, this.amounts[rr] = or, this.version++
      }
      fetchAttributes(rr) {
        const {
          api: Wr,
          onError: or
        } = this.deps, mr = Wr.memoryView(Uint16Array, Wr.scratch(), rr, "item_attributes_batch's slots");
        if (!mr) return void this.markRead(rr);
        mr.set(this.stale.subarray(0, rr));
        const xr = Wr.queries.itemAttributesBatch(rr),
          Vr = 4294967295 === xr ? null : Wr.memoryData(Wr.scratch(), xr, 4, "item_attributes_batch's answer");
        if (!Vr) return void this.markRead(rr);
        const Zr = new Uint8Array(Vr.buffer, Vr.byteOffset, xr);
        for (let Rr = 0; Rr + 8 <= xr;) {
          const rr = Vr.getUint16(Rr, !0),
            Wr = Vr.getUint32(Rr + 4, !0),
            mr = Zr.subarray(Rr + 8, Rr + 8 + Wr);
          Rr += 8 + (0, Er.Je)(Wr);
          const xr = this.facades[rr];
          if (xr && 0 !== this.ids[rr] && 0 !== Wr) {
            try {
              xr.attributes = JSON.parse(Fx.decode(mr))
            } catch (dr) {
              or(dr)
            }
            this.version++
          }
        }
        this.markRead(rr)
      }
      markRead(rr) {
        for (let Wr = 0; Wr < rr; Wr++) this.attrRead[this.stale[Wr]] = this.staleVersion[Wr]
      }
      swap(rr, Wr) {
        return fx(rr) && fx(Wr) && this.settle(this.queries().invSwap(rr, Wr))
      }
      move(rr, Wr, or) {
        return fx(rr) && fx(Wr) && wx(or) && this.settle(this.queries().invMove(rr, Wr, or))
      }
      quickMove(rr, Wr, or, mr) {
        var xr, Vr;
        if (!fx(rr) || !fx(Wr) || !fx(or) || null !== mr && !wx(mr)) return null;
        const Zr = this.queries().invQuickMove(rr, Wr, or, null === mr ? -1 : Math.min(mr, Qx)),
          dr = Zr === Nr.xd ? Nr.Pb : null !== (xr = null === (Vr = this.extras()) || void 0 === Vr ? void 0 : Vr[1]) && void 0 !== xr ? xr : Nr.Pb;
        return this.settle(Zr), dr === Nr.Pb ? null : dr
      }
      remove(rr, Wr, or) {
        return fx(rr) && wx(Wr) && this.settle(this.queries().invRemove(rr, Wr, or ? 1 : 0))
      }
      selectSlot(rr) {
        return fx(rr) && this.settle(this.queries().selectSlot(rr))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(rr, Wr, or) {
        if (!fx(rr) || !Number.isInteger(Wr)) return !1;
        const [mr, xr, Vr] = or;
        return this.settle(this.queries().invEnchant(rr, Wr, Math.floor(mr), Math.floor(xr), Math.floor(Vr)))
      }
      craft(rr, Wr, or) {
        let mr;
        try {
          mr = this.deps.tables.getItemId(rr)
        } catch {
          return Cx
        }
        if (!fx(Wr) || null !== or && (Number.isNaN(or) || or < 0)) return Cx;
        const xr = null === or || or > Qx ? -1 : Math.floor(or),
          Vr = this.queries().craft(mr, Wr, xr);
        let Zr = Cx;
        const dr = Vr === Nr.xd ? null : this.extras();
        if (dr) {
          const [rr, Wr, or] = dr;
          Zr = {
            Eg: rr,
            EX: Wr === Nr.Pb ? null : Wr,
            amountAddedToSlot: or
          }
        }
        return this.settle(Vr), Zr
      }
      salvage(rr, Wr, or) {
        let mr;
        try {
          mr = this.deps.tables.getItemId(Wr)
        } catch {
          return !1
        }
        return fx(rr) && Number.isInteger(or) && this.settle(this.queries().salvage(rr, mr, Math.max(Math.min(or, Qx), -Qx)))
      }
      craftingView(rr, Wr, or) {
        var mr;
        if (this.stopped) return null;
        const {
          api: xr,
          onError: Vr
        } = this.deps, Zr = rr ? ax.encode(rr) : null;
        if (null !== Zr) {
          if (Zr.length > 1024) return Vr(new Error(`The crafting station ${rr}'s name is over 1024 bytes`)), null;
          const Wr = xr.memoryView(Uint8Array, xr.scratch(), Zr.length, "crafting_view's station");
          if (!Wr) return null;
          Wr.set(Zr)
        }
        const dr = fx(Wr) && fx(or),
          Rr = xr.queries.craftingView(null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.length) && void 0 !== mr ? mr : 0, dr ? Wr : 0, dr ? or : 0);
        return Rr < Nr.nb.BYTES ? (xr.reportCorruption(`crafting_view's answer of ${Rr} bytes`), null) : xr.memoryData(xr.scratch(), Rr, 1, "crafting_view's answer")
      }
      queries() {
        var rr, Wr;
        return !1 === (null === (rr = (Wr = this.deps).beforeOp) || void 0 === rr ? void 0 : rr.call(Wr)) ? (this.stopped = !0, Ax) : this.deps.api.queries
      }
      extras() {
        const {
          api: rr
        } = this.deps;
        return rr.memoryView(Uint32Array, rr.scratch(), 3, "a sync query's extra words")
      }
      settle(rr) {
        if (rr === Nr.td)(0, xx.c)();
        else if (rr !== Nr.xd) {
          const Wr = this.deps.cmd();
          Wr && function(rr, Wr, or) {
            return (0, xx.c)(), (0, Nr.xg)(rr, Wr, or)
          }(Wr, 0, rr) || this.deps.onError(new Error(`Sync op ${rr}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), rr !== Nr.xd
      }
    }
    const kx = 1 / .6,
      hx = [0, 1, 0],
      cx = [0, 0, 0],
      bx = new Uint8Array(0),
      Gx = 1.2 * wo.c.lE,
      tx = new TextEncoder,
      ex = [0, 0, 0],
      Ix = [0, 0, 0],
      vx = new Map;

    function Mx(rr) {
      let Wr = vx.get(rr);
      return Wr || (vx.size >= 64 && vx.clear(), Wr = tx.encode(`{"emitRate":${rr}}`), vx.set(rr, Wr)), Wr
    }

    function Jx(rr) {
      return Number.isFinite(rr) && rr > 0 ? rr : 0
    }

    function qx(rr, Wr) {
      for (let or = 0; or < 3; or++) {
        const mr = Math.abs(Wr[or]);
        ex[or] = rr[or] - mr, Ix[or] = 2 * mr
      }
      return Number.isFinite(ex[0] + ex[1] + ex[2] + Ix[0] + Ix[1] + Ix[2])
    }

    function Hx(rr, Wr) {
      return "pos1" === rr || "pos2" === rr ? void 0 : Wr
    }

    function ux(rr, Wr, or) {
      return rr.length > Nr.Md.MaxOpts ? (or(new Error(`${Wr}'s particle opts are over ${Nr.Md.MaxOpts} bytes of JSON`)), null) : rr
    }
    const Tx = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Yx {
      constructor(rr) {
        this.deps = rr, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(rr, Wr) {
        var or;
        const mr = this.sink(),
          xr = null !== (or = Wr.half) && void 0 !== or ? or : cx;
        if (!mr || this.live >= Nr.Md.MaxLiveKeys || this.nextKey > Nr.Md.MaxKey || !qx(Wr.pos, xr)) return Tx;
        const Vr = this.nextKey,
          Zr = ux(function(rr) {
            var Wr, or, mr;
            const xr = JSON.stringify({
              texture: "string" === typeof rr.texture ? rr.texture : "smokePuff",
              capacity: rr.capacity,
              minLifeTime: rr.minLifeTime,
              maxLifeTime: rr.maxLifeTime,
              minSize: rr.minSize,
              maxSize: rr.maxSize,
              minEmitPower: rr.minEmitPower,
              maxEmitPower: rr.maxEmitPower,
              emitRate: Jx(rr.emitRate),
              gravity: null !== (Wr = rr.gravity) && void 0 !== Wr ? Wr : cx,
              dir1: null !== (or = rr.dir1) && void 0 !== or ? or : hx,
              dir2: null !== (mr = rr.dir2) && void 0 !== mr ? mr : hx,
              colorGradients: rr.colorGradients,
              blendMode: rr.blendMode
            });
            return tx.encode(xr)
          }(rr), "createParticles", this.deps.onError),
          dr = rr.isLocal ? Nr.Md.Local : 0;
        return Zr && (0, Nr.vf)(mr, 0, Vr, 0, Nr.Md.PresetNone, dr, ex, Ix, Zr) ? (this.nextKey++, this.live++, this.started = !0, new sx(this, this.session, Vr, rr, xr)) : Tx
      }
      playEffect(rr) {
        const Wr = this.sink(),
          {
            pos1: or,
            pos2: mr
          } = rr;
        if (!Wr || !or || !mr) return;
        for (let Vr = 0; Vr < 3; Vr++) ex[Vr] = Math.min(or[Vr], mr[Vr]), Ix[Vr] = Math.abs(mr[Vr] - or[Vr]);
        if (!Number.isFinite(ex[0] + ex[1] + ex[2] + Ix[0] + Ix[1] + Ix[2])) return;
        const xr = ux(tx.encode(JSON.stringify(rr, Hx)), "playParticleEffect", this.deps.onError);
        xr && (0, Nr.nf)(Wr, 0, 0, Nr.Md.PresetNone, Nr.Md.HasBox, 0, ex, Ix, xr)
      }
      burstPreset(rr, Wr, or) {
        const mr = this.sink(),
          xr = Math.min(Math.floor(or), Nr.Md.MaxBurst);
        if (!mr || !Object.hasOwn(Nr.lc, rr) || !(xr > 0)) return;
        const Vr = Gx;
        for (let Zr = 0; Zr < 3; Zr++) ex[Zr] = Wr[Zr] - Vr / 2, Ix[Zr] = Vr;
        Number.isFinite(ex[0] + ex[1] + ex[2]) && (0, Nr.nf)(mr, 0, 0, Nr.lc[rr], Nr.Md.HasBox, xr, ex, Ix, bx)
      }
      sessionEnded() {
        this.session++;
        const rr = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !rr || (0, Nr.xf)(rr, 0)
      }
      isSession(rr) {
        return rr === this.session
      }
      sinkFor(rr) {
        return this.isSession(rr) ? this.deps.cmd() : null
      }
      stop(rr, Wr) {
        const or = this.sinkFor(rr);
        or && (0, Nr.Af)(or, 0, Wr) && this.live--
      }
    }
    class sx {
      constructor(rr, Wr, or, mr, xr) {
        this.owner = rr, this.session = Wr, this.key = or, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(xr[0]), Math.abs(xr[1]), Math.abs(xr[2])], this.rate = Jx(mr.emitRate), this.emitted = this.rate > 0;
        const Vr = mr.maxLifeTime * kx * 1e3 + 250;
        this.stopDelayMs = Vr >= 0 ? Math.min(Vr, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(rr, Wr) {
        const or = this.sink();
        if (or) {
          if (Wr)
            for (let rr = 0; rr < 3; rr++) this.half[rr] = Math.abs(Wr[rr]);
          qx(rr, this.half) && (0, Nr.Bf)(or, 0, this.key, Nr.Md.HasBox, ex, Ix, bx)
        }
      }
      setEmitRate(rr) {
        const Wr = this.sink(),
          or = Jx(rr);
        Wr && or !== this.rate && (0, Nr.Bf)(Wr, 0, this.key, 0, cx, cx, Mx(or)) && (this.rate = or, this.emitted ||= or > 0)
      }
      emit(rr) {
        const Wr = this.sink(),
          or = Math.min(Math.floor(rr), Nr.Md.MaxBurst);
        Wr && or > 0 && (0, Nr.nf)(Wr, 0, this.key, Nr.Md.PresetNone, 0, or, cx, cx, bx) && (this.emitted = !0)
      }
      emitPoints(rr, Wr, or) {
        const mr = this.sink(),
          xr = Math.min(Math.floor(or), Nr.Md.MaxPoints, Math.floor(Wr.length / 4));
        if (!mr || !(xr > 0) || !Number.isFinite(rr[0] + rr[1] + rr[2])) return;
        const Vr = new Uint8Array(Wr.buffer, Wr.byteOffset, xr * Nr.Md.PointBytes);
        (0, Nr.rf)(mr, 0, this.key, xr, rr, Vr) && (this.emitted = !0)
      }
      setDirections(rr, Wr) {
        const or = this.sink();
        if (!or || !Number.isFinite(rr[0] + rr[1] + rr[2] + Wr[0] + Wr[1] + Wr[2])) return;
        const mr = tx.encode(JSON.stringify({
          dir1: [rr[0], rr[1], rr[2]],
          dir2: [Wr[0], Wr[1], Wr[2]]
        }));
        (0, Nr.Bf)(or, 0, this.key, 0, cx, cx, mr)
      }
      stop() {
        const rr = this.sink();
        this.stopped = !0, rr && (this.emitted ? (this.rate > 0 && (0, Nr.Bf)(rr, 0, this.key, 0, cx, cx, Mx(0)), setTimeout((() => {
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
    const yx = im.n,
      ix = new TextDecoder;

    function Px(rr, Wr) {
      const {
        serverIds: or,
        kinds: mr
      } = rr;
      let xr = 0;
      for (let Vr = 0; Vr < or.length; Vr++) {
        const rr = or[Vr];
        if (rr !== Nr.ld && !lr(mr[Vr])) {
          if (xr === Wr.length) {
            const rr = new Int32Array(Math.max(64, 2 * xr));
            rr.set(Wr), Wr = rr
          }
          Wr[xr++] = rr
        }
      }
      return {
        ids: Wr,
        count: xr
      }
    }

    function jx(rr, Wr) {
      return rr.length >= Wr ? rr : new Int32Array(Math.max(Wr, 2 * rr.length))
    }

    function rV(rr, Wr, or, mr) {
      for (let xr = 0; xr < or; xr += 4096) {
        const Vr = Math.min(4096, or - xr),
          Zr = rr.memoryView(Int32Array, rr.scratch(), Vr, "entity_info_batch's ids");
        if (!Zr) return !1;
        Zr.set(Wr.subarray(xr, xr + Vr));
        const dr = rr.queries.entityInfoBatch(Vr),
          Rr = 4294967295 === dr ? null : rr.memoryData(rr.scratch(), dr, 4, "entity_info_batch's records");
        if (!Rr) return !1;
        for (let rr = 0; rr + Nr.Zb.BYTES <= dr;) {
          const Wr = Nr.Zb.len(Rr, rr);
          mr(Nr.Zb.serverId(Rr, rr), WV(Rr, rr, Wr)), rr += Nr.Zb.BYTES + (0, Er.Je)(Wr)
        }
      }
      return !0
    }

    function WV(rr, Wr, or) {
      var mr, xr, Vr;
      const Zr = Nr.Zb.kind(rr, Wr),
        dr = 0 === Zr ? null : Qr(Zr);
      if (null === dr) return null;
      const Rr = Nr.Zb.variation(rr, Wr),
        gr = Nr.Zb.pose(rr, Wr),
        Xr = Nr.Zb.meta(rr, Wr),
        nr = Nr.Zb.mesh(rr, Wr),
        Sr = 0 !== (Nr.Zb.flags(rr, Wr) & Nr.Vb.HasOpts),
        Er = yx[dr];
      return Object.freeze({
        type: dr,
        variation: Rr === Nr.pd ? void 0 : null !== (mr = null !== (xr = null === Er || void 0 === Er ? void 0 : Er[Rr]) && void 0 !== xr ? xr : null === Er || void 0 === Er ? void 0 : Er[0]) && void 0 !== mr ? mr : "default",
        pose: gr === Nr.sc ? void 0 : null !== (Vr = Nr.Mb[gr]) && void 0 !== Vr ? Vr : Nr.Mb[0],
        metaInfo: Xr === Nr.sc ? void 0 : Nr.ad[Xr],
        meshKind: nr === Nr.sc ? void 0 : Nr.Zc[nr],
        meshOpts: Sr ? ix.decode(new Uint8Array(rr.buffer, rr.byteOffset + Wr + Nr.Zb.BYTES, or)) : void 0
      })
    }
    const oV = 1,
      mV = 2;
    class xV {
      constructor(rr) {
        this.deps = rr, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(rr, Wr) {
        this.wanted = Wr ? this.wanted | rr : this.wanted & ~rr;
        const or = 0 !== this.wanted;
        if (or === this.held) return;
        const mr = this.deps.cmd();
        null !== mr ? (0, Nr.Cg)(mr, 0, or ? 1 : 0) ? (this.held = or, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class VV {
      constructor(rr) {
        this.deps = rr, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(rr) {
        var Wr;
        return this.complete || this.fill(), null !== (Wr = this.entries.get("string" === typeof rr ? rr : String(rr))) && void 0 !== Wr ? Wr : null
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
            api: Wr
          } = this.deps;
          let or = 0;
          const mr = this.ids = jx(this.ids, rr);
          for (let xr = 0; xr < rr; xr++) {
            const rr = this.pending[xr],
              Vr = Wr.indexById.get(rr);
            void 0 === Vr || lr(Wr.kinds[Vr]) ? this.entries.delete(String(rr)) : mr[or++] = rr
          }
          or > 0 && !this.batch(mr, or) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(oV, !1)
      }
      fill() {
        const {
          api: rr
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: rr
          } = this.deps, Wr = rr.on;
          rr.want(oV, !0), !Wr && rr.on && (this.refill = this.midFrame)
        }
        const {
          ids: Wr,
          count: or
        } = Px(rr, this.ids);
        this.ids = Wr, or > 0 && !this.batch(Wr, or) && (this.refill = !0)
      }
      batch(rr, Wr) {
        return rV(this.deps.api, rr, Wr, ((rr, Wr) => {
          null === Wr ? this.entries.delete(String(rr)) : this.entries.set(String(rr), Wr)
        }))
      }
    }
    var ZV = or(7003);

    function dV(rr) {
      if ("message" !== rr.type || rr.LZ !== ZV.tc.NewClientOptions || rr.payloadKind !== Er.Ac.Msgpack) return null;
      const Wr = (0, Ko.d)(rr.payload);
      if (null === Wr || "object" !== typeof Wr || Array.isArray(Wr)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Wr
    }
    var RV = or(727),
      gV = or(40530);

    function XV(rr, Wr, or, mr, xr, Vr, Zr) {
      var Rr, gr, Xr;
      switch (rr) {
        case Nr.le.ToggleMenu: {
          const rr = Nr.H[Wr];
          dr.l.Un("toggleMenu", void 0 === rr ? "inventory" : `inventory|${rr}`);
          break
        }
        case Nr.le.EditBoard:
          dr.l.Un("EditBoard", {
            pos: 0 === Wr ? null : or
          });
          break;
        case Nr.le.EditCodeBlock:
        case Nr.le.ViewCodeBlock:
          dr.l.Un("EditCodeBlock", {
            pos: or,
            canChangePos: rr === Nr.le.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Nr.le.EditCustomLobbyBlock:
          dr.l.Un("EditCustomLobbyBlock", {
            pos: or
          });
          break;
        case Nr.le.OpenIronChest:
          dr.l.Un("OpenIronChest", {
            pos: or
          });
          break;
        case Nr.le.EditNameTag:
          dr.l.Un("EditNameTag", null !== (Rr = null === (gr = xr.held()) || void 0 === gr || null === (Xr = gr.attributes.customAttributes) || void 0 === Xr ? void 0 : Xr.text) && void 0 !== Rr ? Rr : "");
          break;
        case Nr.le.EditBook: {
          var nr, Sr, Er;
          const rr = null === (nr = xr.held()) || void 0 === nr ? void 0 : nr.attributes;
          dr.l.Un("EditBook", {
            pages: (0, RV.R)(null === rr || void 0 === rr || null === (Sr = rr.customAttributes) || void 0 === Sr ? void 0 : Sr.pages),
            title: null !== (Er = null === rr || void 0 === rr ? void 0 : rr.customDisplayName) && void 0 !== Er ? Er : "Title",
            isPublished: !(null === rr || void 0 === rr || !rr.customDescription)
          });
          break
        }
        case Nr.le.CantChangeBlock:
          ! function(rr, Wr) {
            const or = Wr.getClientOption("cantChangeError"),
              mr = Wr.getClientOption(rr ? "cantBuildError" : "cantBreakError"),
              xr = rr ? or : mr;
            (Wr.getClientOption("canChange") || xr || "You cannot modify this block" !== or) && dr.l.Un("showBottomMessage", {
              message: mr || or,
              type: "Error"
            })
          }(1 === Wr, Vr);
          break;
        case Nr.le.MiddleBarStart:
          dr.l.Un("middleScreenBarInitiate", {
            duration: mr,
            CV: 1 === or[0],
            horizBarRemOffset: Wr
          });
          break;
        case Nr.le.MiddleBarStop:
          dr.l.Un("middleScreenBarRemove");
          break;
        case Nr.le.Hitmarker:
          dr.l.Un("localGunHitmarker", {
            VW: 1 === Wr
          });
          break;
        case Nr.le.ShotsLeft:
          dr.l.Un("localPlayerNewShotsLeft", mr);
          break;
        case Nr.le.AimingOverlay:
          dr.l.Un("aimingOverlay", 3 === (3 & Wr) ? "sniper" : "none");
          break;
        case Nr.le.BottomMessage:
          dr.l.Un("showBottomMessage", JSON.parse(Zr()));
          break;
        case Nr.le.Crosshair:
          xr.inaccuracy = (0, Lo.b)(mr), (0, gV.d)().crosshairAccuracy(xr.inaccuracy);
          break;
        case Nr.le.ChargeStage:
          break;
        case Nr.le.EmoteWheelClose:
          dr.l.Un("requestEmoteWheelClose");
          break;
        case Nr.le.BlockMined:
          dr.l.Un("localBlockMined");
          break;
        default:
          throw new Br.e(`UiEvent of no kind: what ${rr}`)
      }
    }
    var nV = or(43113),
      SV = or(37396),
      EV = or(2358),
      BV = or(40599),
      NV = or(37416),
      UV = or(6985);
    const zV = 10,
      DV = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      pV = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      KV = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function LV(rr, Wr) {
      let or, mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Vr = () => (or = (0, EV.k)(or, Wr()), or);
      return {
        current: Vr,
        watch(Wr) {
          const or = () => {
              Wr(Vr())
            },
            Zr = [rr.watch(or)];
          return null !== mr && Zr.push((0, EV.m)((rr => {
            rr.some(mr) && or()
          }))), null !== xr && Zr.push(xr(or)), () => {
            for (const rr of Zr) rr()
          }
        }
      }
    }

    function lV(rr) {
      return rr && {
        name: rr.name,
        amount: rr.amount,
        attributes: rr.attributes
      }
    }
    const QV = new WeakMap;

    function FV(rr) {
      let Wr = QV.get(rr);
      return void 0 === Wr && (Wr = (0, NV.creativeItemIds)().map((Wr => ({
        name: rr.nameOfId(Wr),
        amount: rr.isStackableId(Wr) ? 1 : null,
        attributes: (0, nV.c)("Gun" === (0, NV.itemTypeOf)(Wr) ? {
          type: "Gun",
          clipSize: (0, NV.clipSizeOf)(Wr)
        } : void 0)
      }))), QV.set(rr, Wr)), Wr
    }

    function aV(rr, Wr, or, mr) {
      const xr = Wr => (rr.flush(mr), Wr),
        Vr = or => {
          var mr, xr, Vr, Zr, dr, Rr, gr;
          const Xr = rr.slot(or);
          if (!Xr) return null;
          const {
            rootName: nr,
            metaStr: Sr
          } = Wr.getMetaInfo(Xr.name);
          return {
            name: Xr.name,
            amount: Xr.amount,
            attributes: Xr.attributes,
            instance: rr.instance(or),
            displayName: null !== (mr = Xr.attributes.customDisplayName) && void 0 !== mr ? mr : Wr.getDisplayName(nr),
            requiresAmmo: "RequiresAmmo" === Sr,
            clipSize: null !== (xr = null !== (Vr = null === (Zr = Xr.attributes.customAttributes) || void 0 === Zr || null === (dr = Zr.gunStats) || void 0 === dr ? void 0 : dr.clipSize) && void 0 !== Vr ? Vr : null === (Rr = Wr.getGunStats(nr)) || void 0 === Rr ? void 0 : Rr.clipSize) && void 0 !== xr ? xr : null === (gr = Xr.typeObj) || void 0 === gr ? void 0 : gr.clipSize
          }
        },
        Zr = function(rr, Wr) {
          let or = null,
            mr = {
              focus: null,
              recipes: [],
              detail: null
            },
            xr = -1;
          const Vr = new Set;
          return {
            read() {
              var Vr, Zr;
              if (null === or) return null !== mr.focus && (mr = {
                ...mr,
                focus: null
              }), mr;
              if (mr.focus === or && xr === rr.changes) return mr;
              if (xr = rr.changes, 0 === rr.length) return mr = {
                focus: or,
                recipes: [],
                detail: null
              }, mr;
              let dr = 0;
              if (null !== or.recipe) try {
                dr = Wr.getItemId(or.recipe.name)
              } catch {}
              const Rr = rr.craftingView(or.station, dr, null !== (Vr = null === (Zr = or.recipe) || void 0 === Zr ? void 0 : Zr.Sg) && void 0 !== Vr ? Vr : 0);
              return mr = null === Rr ? {
                focus: or,
                recipes: [],
                detail: null
              } : function(rr, Wr, or) {
                let mr = Nr.nb.BYTES;
                const xr = [];
                for (let Xr = Nr.nb.recipes(rr, 0); Xr > 0; Xr--) {
                  const or = Nr.eb.flags(rr, mr),
                    Vr = {
                      name: Wr.nameOfId(Nr.eb.item(rr, mr)),
                      Sg: Nr.eb.recipe(rr, mr),
                      requires: [],
                      produces: Nr.eb.produces(rr, mr),
                      haveIngredients: 0 !== (or & Nr.ab.HaveIngredients),
                      listed: 0 !== (or & Nr.ab.Listed)
                    };
                  let Zr = Nr.eb.requires(rr, mr);
                  for (mr += Nr.eb.BYTES; Zr > 0; Zr--) {
                    const or = Nr.ib.items(rr, mr);
                    Vr.requires.push({
                      items: fV(rr, mr + Nr.ib.BYTES, or, Wr),
                      amt: Nr.ib.amount(rr, mr)
                    }), mr += Nr.ib.BYTES + 2 * or
                  }
                  xr.push(Vr)
                }
                const Vr = Nr.nb.flags(rr, 0);
                if (null === or.recipe || 0 === (Vr & Nr.mb.Detail)) return {
                  focus: or,
                  recipes: xr,
                  detail: null
                };
                const Zr = {},
                  dr = {};
                for (let Xr = Nr.nb.ingredients(rr, 0); Xr > 0; Xr--) {
                  const or = Nr.$.item(rr, mr),
                    xr = Nr.$.from(rr, mr),
                    Vr = Nr.$.amount(rr, mr);
                  mr += Nr.$.BYTES;
                  const Rr = xr === Nr.E ? null : fV(rr, mr, xr, Wr);
                  if (null !== Rr && (mr += 2 * xr), 0 === or) continue;
                  const gr = Wr.nameOfId(or);
                  Zr[gr] = Vr, null !== Rr && (dr[gr] = Rr)
                }
                const {
                  name: Rr,
                  Sg: gr
                } = or.recipe;
                return {
                  focus: or,
                  recipes: xr,
                  detail: {
                    name: Rr,
                    Sg: gr,
                    craftAllTimes: Nr.nb.craftAllTimes(rr, 0),
                    roomForOne: 0 !== (Vr & Nr.mb.RoomForOne),
                    resultStackable: Boolean(Wr.getItemStat(Rr, "stackable")),
                    amounts: Zr,
                    ingredientsCraftedFrom: dr
                  }
                }
              }(Rr, Wr, or), mr
            },
            setFocus(rr) {
              or = rr;
              for (const Wr of [...Vr]) Wr()
            },
            watchFocus: rr => (Vr.add(rr), () => {
              Vr.delete(rr)
            })
          }
        }(rr, Wr);
      return {
        states: {
          inventory: LV(rr, (() => {
            const or = rr.length;
            if (0 === or) return DV;
            const mr = [];
            for (let Wr = 0; Wr < Nr.Ed; Wr++) mr.push(lV(rr.slot(Wr)));
            const xr = rr.slotIcon,
              Vr = mr[rr.selectedSlot];
            0 !== xr && Vr && (mr[rr.selectedSlot] = {
              ...Vr,
              icon: Wr.nameOfId(xr)
            });
            const Zr = !0 === Wr.getClientOption("creative");
            let dr = [],
              Rr = null;
            if (or > Nr.Ed) {
              for (let Wr = Nr.Ed; Wr < or; Wr++) dr.push(lV(rr.slot(Wr)));
              Rr = {
                type: null,
                pos: [...rr.OW],
                numSlots: or - Nr.Ed,
                ironChest: null
              }
            } else Zr && (dr = FV(Wr));
            return {
              player: mr,
              chestOrCreative: dr,
              chest: Rr,
              creative: Zr,
              selectedSlot: rr.selectedSlot,
              freeSlots: rr.freeSlots()
            }
          }), (0, EV.f)("creative")),
          hotbar: LV(rr, (() => {
            if (0 === rr.length) return pV;
            const Wr = [];
            for (let rr = 0; rr < zV; rr++) Wr.push(Vr(rr));
            return {
              items: Wr,
              ammo: rr.amountOf("Ammo"),
              selectedSlot: rr.selectedSlot
            }
          }), (0, EV.e)("DisplayName", "GunStats")),
          crafting: LV(rr, Zr.read, null, Zr.watchFocus),
          heldItemAim: LV(rr, (() => {
            var Wr;
            if (!or()) return KV;
            const mr = null === (Wr = rr.held()) || void 0 === Wr ? void 0 : Wr.typeObj,
              xr = "Gun" === (null === mr || void 0 === mr ? void 0 : mr.type);
            return {
              gun: xr,
              aimable: xr || !0 === (null === mr || void 0 === mr ? void 0 : mr.showsAimingUi),
              chargeName: "Chargeable" === (null === mr || void 0 === mr ? void 0 : mr.type) ? mr.name : null
            }
          }), null, (rr => function(rr, Wr) {
            let or = rr();
            return (0, UV.E)((() => {
              const mr = rr();
              mr !== or && (or = mr, Wr(mr))
            }))
          }(or, rr)))
        },
        events: {
          hotbarSlotRequested: (0, EV.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, EV.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, EV.b)("numkeyPressed"),
          inventoryDropRequested: (0, EV.b)("DropInvenItem"),
          chestToggled: (0, EV.b)("chestToggleFromServer"),
          chestRefreshed: (0, EV.b)("chestRefreshedFromServer", AV),
          inventorySynced: (0, EV.b)("syncedInvenFromServer", AV),
          enchantingTableOpened: (0, EV.b)("enchantingTable", (rr => {
            let {
              position: or,
              bX: mr
            } = rr;
            return {
              position: [...or],
              blockName: Wr.getMetaInfo(mr).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Wr) {
            rr.selectSlot(Wr), rr.flush(mr)
          },
          removeInventoryItem(Wr) {
            let {
              slot: or,
              amount: mr,
              drop: Vr
            } = Wr;
            return xr(rr.remove(or, mr, Vr))
          },
          swapInventorySlots(Wr) {
            let {
              a: or,
              b: mr
            } = Wr;
            return xr(rr.swap(or, mr))
          },
          moveInventoryItem(Wr) {
            let {
              from: or,
              to: mr,
              amount: Vr
            } = Wr;
            return xr(rr.move(or, mr, Vr))
          },
          quickMoveInventoryItem(Wr) {
            let {
              slot: or,
              start: mr,
              end: Vr,
              amount: Zr
            } = Wr;
            return xr(rr.quickMove(or, mr, Vr, Zr))
          },
          closeChest() {
            rr.closeChest(), rr.flush(mr), dr.l.Un("chestClosedByPlayer")
          },
          focusCrafting(rr) {
            Zr.setFocus(rr)
          },
          craftRecipe(Wr) {
            let {
              name: or,
              Sg: mr,
              times: Vr
            } = Wr;
            return xr(rr.craft(or, mr, Vr))
          },
          salvageItem(Wr) {
            let {
              slot: or,
              name: mr,
              amount: Vr
            } = Wr;
            return xr(rr.salvage(or, mr, Vr))
          },
          enchantItem(Wr) {
            let {
              slot: or,
              level: mr,
              tablePos: xr
            } = Wr;
            rr.enchant(or, mr, xr)
          }
        },
        queries: {
          enchantingOffer(or) {
            let {
              slot: mr,
              blockName: xr
            } = or;
            return function(rr, Wr, or, mr) {
              const xr = rr.slot(or);
              if (!xr || !Wr.getClientOption("canCraft") || !(0, SV.k)(mr) || (0, SV.i)(xr.attributes)) return CV;
              const Vr = (0, NV.enchantmentPerksOf)(Wr.getItemId(xr.name));
              if (0 === Vr.length) return CV;
              const Zr = [];
              for (let dr = 0; dr < BV.f; dr++) {
                const {
                  commonProb: rr,
                  uncommonProb: Wr,
                  rareProb: or,
                  epicProb: xr,
                  legendaryProb: Vr,
                  level: Rr
                } = (0, SV.e)(mr, dr);
                Zr.push({
                  level: Rr,
                  odds: [rr, Wr, or, xr, Vr].map((rr => 100 * rr))
                })
              }
              return {
                perks: [...Vr],
                options: Zr
              }
            }(rr, Wr, mr, xr)
          }
        }
      }
    }
    const CV = Object.freeze({
      perks: [],
      options: []
    });

    function AV() {
      return null
    }

    function fV(rr, Wr, or, mr) {
      const xr = [];
      for (let Vr = 0; Vr < or; Vr++) {
        const or = rr.getUint16(Wr + 2 * Vr, !0);
        0 !== or && xr.push(mr.nameOfId(or))
      }
      return xr
    }
    class wV {
      constructor(rr) {
        this.api = rr, this.positions = new Map, this.targeted = {
          eT: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          bE: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(rr) {
        let Wr = this.positions.get(rr);
        return Wr || (this.api.checkValid(rr) || this.api.isLocal(rr) ? (Wr = [NaN, NaN, NaN], this.api.readPosition(rr, Wr), this.positions.set(rr, Wr), Wr) : null)
      }
      pT() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Wr, or] of this.positions) this.api.readPosition(Wr, or) || this.api.checkValid(Wr) || this.api.isLocal(Wr) || this.positions.delete(Wr);
        const rr = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Nr.q.playerFlags(rr, 0) & Nr.Nd.Breaking) && Nr.q.breakingProgress(rr, 0) >= 0, this.isBreaking)
          for (let Wr = 0; Wr < 3; Wr++) this.breaking[Wr] = Nr.q.breakingPos(rr, 0, Wr)
      }
      refreshTarget() {
        const rr = this.api.apiView,
          Wr = Nr.q.targetBlockId(rr, 0);
        if (this.hasTarget = Wr !== Nr.od, this.hasTarget) {
          const or = this.targeted;
          or.eT = Wr;
          for (let Wr = 0; Wr < 3; Wr++) or.position[Wr] = Nr.q.targetBlock(rr, 0, Wr), or.normal[Wr] = Nr.q.targetNormal(rr, 0, Wr), or.bE[Wr] = Nr.q.targetAdjacent(rr, 0, Wr)
        }
      }
      despawned(rr) {
        const Wr = this.positions.get(rr);
        Wr && !this.api.isLocal(rr) && (Wr.fill(NaN), this.positions.delete(rr))
      }
    }
    var OV = or(41963),
      kV = or(41947),
      hV = or(40066),
      cV = or(40157);
    const bV = 1,
      GV = 2;
    class tV {
      constructor() {
        this.game = new cV.c, this.client = new cV.c, this.held = 0, this.movesFly = null
      }
      setGame(rr) {
        if (null === rr || "object" !== typeof rr) return !1;
        const {
          key: Wr,
          value: or
        } = rr;
        return "string" === typeof Wr && (this.game.setBooleanType(Wr, Boolean(or)), !0)
      }
      setClient(rr, Wr) {
        this.client.setBooleanType(rr, Wr)
      }
      clearGame() {
        this.game = new cV.c, this.movesFly = null
      }
      setMovesFly(rr) {
        this.movesFly = rr
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? bV : 0) | (this.client._getTotalBooleanVal() ? GV : 0)
      }
      write(rr) {
        const Wr = this.perms(),
          {
            movesFly: or
          } = this;
        if (Wr === this.held && null === or) return !0;
        let mr = Nr.$b.Keep;
        return null !== or && (mr = or ? Nr.$b.On : Nr.$b.Off), !(!rr || !(0, Nr.Fe)(rr, 0, mr, Wr, or ? 1 : 0)) && (this.held = Wr, this.movesFly = null, !0)
      }
    }
    var eV = or(42124);
    class IV {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = rr, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Rr.c,
          get y() {
            return Wr()
          }
        }
      }
      get hasView() {
        const rr = this.api.apiView,
          Wr = Nr.q.viewProj;
        return 0 !== Wr(rr, 0, 3) || 0 !== Wr(rr, 0, 7) || 0 !== Wr(rr, 0, 11) || 0 !== Wr(rr, 0, 15)
      }
      get cameraPosition() {
        const rr = this.api.apiView,
          {
            eye: Wr
          } = this;
        for (let or = 0; or < 3; or++) Wr[or] = Nr.q.eye(rr, 0, or);
        return Wr
      }
      get cameraDirection() {
        const rr = this.api.apiView,
          Wr = Nr.q.viewProj,
          or = Wr(rr, 0, 3),
          mr = Wr(rr, 0, 7),
          xr = Wr(rr, 0, 11),
          Vr = Math.hypot(or, mr, xr),
          {
            forward: Zr
          } = this;
        return Vr > 0 && (Zr[0] = or / Vr, Zr[1] = mr / Vr, Zr[2] = xr / Vr), Zr
      }
      get cameraHeading() {
        return Nr.q.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Nr.q.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Nr.q.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Nr.q.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(rr) {
        return this.screenPos(rr, !0)
      }
      screenPos(rr, Wr) {
        this.clip(rr, Wr);
        const {
          clipX: or,
          clipY: mr,
          clipW: xr
        } = this;
        if (xr > 0) {
          const rr = or / xr * 50,
            Wr = -mr / xr * 50;
          return Math.abs(rr) <= this.screenBandPct.x && Math.abs(Wr) <= this.screenBandPct.y ? {
            x: 50 + rr,
            y: 50 + Wr
          } : this.clampToBand(rr, Wr)
        }
        const Vr = this.cameraPosition,
          Zr = Math.hypot(rr[0] - Vr[0], rr[1] - Vr[1], rr[2] - Vr[2]),
          dr = this.api.apiView,
          Rr = Nr.q.viewProj,
          gr = Zr > 0 ? or / Zr : 0,
          Xr = Zr > 0 ? -mr / Zr : 0,
          nr = Math.hypot(Rr(dr, 0, 1), Rr(dr, 0, 5), Rr(dr, 0, 9)),
          Sr = gr / Math.hypot(Rr(dr, 0, 0), Rr(dr, 0, 4), Rr(dr, 0, 8)),
          Er = Xr / nr,
          Br = !(Math.abs(Sr) >= .001 || Math.abs(Er) >= .001);
        return this.clampToBand(gr, Br ? -(nr || 1) : Xr)
      }
      projectDirectionToScreenPos(rr) {
        if (!this.hasView) return;
        const Wr = this.cameraPosition,
          or = this.along;
        for (let mr = 0; mr < 3; mr++) or[mr] = Wr[mr] + 10 * rr[mr];
        return this.screenPos(or, !1)
      }
      projectWorldPosToViewport(rr) {
        this.clip(rr, !0);
        const {
          clipX: Wr,
          clipY: or,
          clipW: mr
        } = this;
        return mr > 0 ? {
          x: 50 + Wr / mr * 50,
          y: 50 - or / mr * 50
        } : null
      }
      clip(rr, Wr) {
        Wr && (0, eV.d)();
        const or = this.api.apiView,
          mr = rr[0] - Nr.q.origin(or, 0, 0),
          xr = rr[1] - Nr.q.origin(or, 0, 1),
          Vr = rr[2] - Nr.q.origin(or, 0, 2),
          Zr = Nr.q.viewProj;
        this.clipX = Zr(or, 0, 0) * mr + Zr(or, 0, 4) * xr + Zr(or, 0, 8) * Vr + Zr(or, 0, 12), this.clipY = Zr(or, 0, 1) * mr + Zr(or, 0, 5) * xr + Zr(or, 0, 9) * Vr + Zr(or, 0, 13), this.clipW = Zr(or, 0, 3) * mr + Zr(or, 0, 7) * xr + Zr(or, 0, 11) * Vr + Zr(or, 0, 15)
      }
      clampToBand(rr, Wr) {
        return (0, Rr.e)(rr, Wr, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var vV = or(7016);
    const MV = new TextEncoder,
      JV = new Uint8Array(Nr.M * Nr.K);
    class qV {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(rr) {
        this.buttons = rr, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(rr) {
        if (this.held) return;
        const Wr = new Uint8Array(Nr.M),
          or = new Uint8Array(Nr.M);
        let mr = 0,
          xr = 0;
        for (const {
            id: Vr,
            keycode: Zr
          }
          of this.buttons) {
          if (mr === Nr.M) break;
          const {
            read: rr,
            written: dr
          } = MV.encodeInto(Vr, JV.subarray(xr, xr + Nr.K));
          if (rr < Vr.length) continue;
          const Rr = vV.k[Zr];
          Wr[mr] = "number" === typeof Rr ? Rr : 0, or[mr] = dr, mr++, xr += dr
        }
        this.held = (0, Nr.ue)(rr, 0, mr, Wr, or, JV.subarray(0, xr))
      }
    }

    function HV(rr, Wr, or) {
      const mr = MV.encode(Wr);
      return mr.length <= Nr.K && function(rr, Wr, or, mr) {
        return (0, xx.c)(), (0, Nr.Df)(rr, Wr, or, mr)
      }(rr, 0, or ? 1 : 0, mr)
    }
    const uV = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      TV = new TextDecoder,
      YV = new TextEncoder,
      sV = new Uint8Array(0),
      yV = [0, 0, 0],
      iV = {
        off: Nr.Rd.Off,
        key: Nr.Rd.Key,
        touch: Nr.Rd.Touch
      };
    class PV {
      constructor(rr) {
        var Wr;
        this.options = rr, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new qV, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Ar.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new tV, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Cn = rr => {
          if ((0, Br.h)(rr)) throw rr;
          this.onError(rr)
        }, this.api = rr.api, this.tables = rr.tables, this.onError = null !== (Wr = rr.onError) && void 0 !== Wr ? Wr : rr => {
          console.error("Error in client game callback", rr)
        }, this.renderFrame = new IV(this.api, rr.screenBandY), this.live = new wV(this.api), this.chunks = new uo(this.api.memory, (() => this.api.apiView)), this.items = new Ox({
          api: this.api,
          tables: rr.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: rr.beforeOp
        });
        const or = () => this.stopped() ? null : this.cmd,
          mr = () => this.sessionLive;
        this.entityInfoWatch = new xV({
          cmd: or,
          onError: this.onError
        }), this.entityInfo = new VV({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: mr
        }), this.particles = new Yx({
          cmd: or,
          isSessionLive: mr,
          onError: this.onError
        }), this.clientApi = new Lx({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: rr.tables,
          cmd: or,
          sendCmd: () => this.sendCmd(),
          isSessionLive: mr,
          beforeWrite: () => {
            var Wr;
            if (this.stopped()) return !1;
            const or = this.generation;
            return !1 !== (null === (Wr = rr.beforeWrite) || void 0 === Wr ? void 0 : Wr.call(rr)) && or === this.generation
          },
          playerDbId: () => {
            const rr = this.session;
            if (null === rr) throw new Error("No game session has started, so the local player has no DB id");
            return rr.playerDbId
          },
          playSound: rr.playSound,
          preloadSounds: rr.preloadSounds,
          hasPackModel: rr.hasPackModel,
          connectionSuspended: rr.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new fo({
          api: this.api,
          reportError: Wr => {
            var or;
            this.Cn(Wr), null === (or = rr.reportCameraFault) || void 0 === or || or.call(rr, Wr)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: rr.cameraScreen,
          showFacing: rr.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= aV(this.items, this.tables, (() => this.localPlayerAlive()), this.Cn), this.itemSources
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
        const Wr = this.sessionLive ? this.sendCmd() : null;
        return null !== Wr && (or = Wr, mr = 0, xr = rr[0], Vr = rr[1], Zr = rr[2], (0, xx.c)(), (0, Nr.Ae)(or, mr, xr, Vr, Zr));
        var or, mr, xr, Vr, Zr
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(rr) {
        const Wr = this.liveCmd();
        return null === Wr ? (this.pendingZoom = rr, !1) : (this.pendingZoom = null, (0, Nr.wg)(Wr, 0, rr, 1))
      }
      gM(rr) {
        const Wr = this.stopped() ? null : this.cmd;
        return null !== Wr && (0, Nr.sg)(Wr, 0, rr ? 1 : 0)
      }
      respawn() {
        const rr = this.sessionLive ? this.sendCmd() : null;
        return null !== rr && (Wr = rr, or = 0, (0, xx.c)(), (0, Nr.Of)(Wr, or));
        var Wr, or
      }
      bindCustomButtonKeys(rr) {
        this.customButtons.set(rr)
      }
      pressCustomButton(rr, Wr) {
        const or = this.sessionLive ? this.sendCmd() : null;
        return null !== or && HV(or, rr, Wr)
      }
      padMove(rr, Wr, or, mr, xr, Vr) {
        const Zr = this.liveCmd();
        return null !== Zr && (0, Nr.lf)(Zr, 0, rr, Wr, or, mr, xr, Vr)
      }
      thirdPersonFor(rr) {
        const Wr = this.liveCmd();
        return null !== Wr && (0, Nr.Bg)(Wr, 0, null !== rr && void 0 !== rr ? rr : 1 / 0)
      }
      send(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== mr && Vx(mr, or ? Er.Dd : 0, rr, (0, Ko.e)(Wr))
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
        const Wr = () => rr.isStopped;
        this.stopped = Wr, this.cmd = rr.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const or = this.api.apiView;
        this.overflowGen = Nr.q.eventOverflowGen(or, 0), this.resyncOwed = 0 !== Nr.q.eventOverflowMask(or, 0), rr.setGameHost(this), rr.setEventWalker((rr => {
          this.api.walk(rr, this, Wr)
        }))
      }
      watchPromptPick(rr) {
        this.promptWatch = rr, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : jV(Nr.q.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Nr.Ac.None : Nr.q.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Nr.q.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === rr || rr >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, rr, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(rr) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(rr)
      }
      netEvent(rr) {
        "connection" === rr.type ? rr.phase === Er.H.Activated && rr.conn !== this.activeConn && rr.conn > this.closedThrough ? (this.endSession(), this.activeConn = rr.conn, this.endGameGrants(), this.dropGameCamera()) : rr.phase !== Er.H.Left && rr.phase !== Er.H.Closed || rr.conn !== this.activeConn ? rr.phase === Er.H.Resumed && 0 !== this.activeConn && rr.conn > this.closedThrough && (this.activeConn = rr.conn) : this.closeGame() : rr.conn === this.activeConn && 0 !== rr.conn && (rr.LZ === kV.u ? this.gunHit(rr.payload) : rr.LZ === ZV.tc.EditItemCraftingRecipes || rr.LZ === kV.X ? this.items.touch() : (this.serverOptions(rr), this.gameMessage(rr)));
        const Wr = this.options.onNetEvent;
        Wr && this.guard((() => {
          Wr(rr)
        }))
      }
      serverOptions(rr) {
        const Wr = this.options.serverOptions,
          or = Wr ? this.decoded(dV, rr) : null;
        if (Wr && or) {
          this.guard((() => {
            Wr.applyNewClientOptions(or)
          }));
          const rr = or.holdThirdPerson;
          void 0 !== rr && (this.thirdPersonWanted = rr, this.writeOwedThirdPerson())
        }
      }
      gameMessage(rr) {
        let Wr = null;
        try {
          Wr = function(rr) {
            if ("message" !== rr.type || rr.LZ !== ZV.tc.GameCodeMessage || rr.payloadKind !== Er.Ac.Msgpack) return null;
            const Wr = (0, Ko.d)(rr.payload);
            if (null === Wr || "object" !== typeof Wr || "string" !== typeof Wr.messageType) throw new Error("GameCodeMessage without a messageType");
            return Wr
          }(rr)
        } catch (or) {
          this.sessionLive && this.onError(or)
        }
        if (Wr) {
          const {
            messageType: rr,
            data: or
          } = Wr;
          if ((0, wr.g)(rr)) return void this.guard((() => {
            (0, wr.e)(rr, or)
          }));
          "freeCamPerms" === rr && this.freeCam.setGame(or) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Wr => {
            Wr.onReceivedMessageFromServer(rr, or)
          }))
        }
      }
      decoded(rr, Wr) {
        try {
          return rr(Wr)
        } catch (or) {
          return this.onError(or), null
        }
      }
      setClientFreeCameraGrant(rr, Wr) {
        this.freeCam.setClient(rr, Wr), this.writeFreeCam()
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
        const Wr = this.highlight;
        this.highlightOwed = null === Wr ? !(0, Nr.We)(rr, 0, yV, yV, 0) : !(0, Nr.We)(rr, 0, Wr.pos, Wr.normal, 1)
      }
      localPlayerBound(rr) {
        var Wr, or;
        if (0 === this.activeConn || this.sessionLive && rr === this.boundId) return;
        const mr = this.sessionLive;
        let xr, Zr, dr, Rr;
        this.endSession(), mr && this.restartGameCamera();
        try {
          var gr;
          this.session = null;
          const rr = this.options.sessionInfo(this.activeConn);
          if (this.session = rr, !rr) return;
          xr = rr.gameNameWithVariation, Zr = null !== (gr = (0, Vr.Ub)(xr)) && void 0 !== gr ? gr : void 0, dr = (0, fr.m)(rr.lobbyName), Rr = (0, fr.w)(rr.lobbyName)
        } catch (pr) {
          return void this.onError(pr)
        }
        const Xr = {
          localPlayerId: String(rr)
        };
        let nr = {},
          Sr = [];
        try {
          var Er, Br;
          nr = null !== (Er = null === (Br = this.options.gameFactory((0, Vr.Zb)(xr))) || void 0 === Br ? void 0 : Br(Rr, dr, Zr, Xr)) && void 0 !== Er ? Er : {}
        } catch (pr) {
          this.Cn(pr)
        }
        try {
          var Nr, Ur;
          Sr = function(rr, Wr) {
            return Object.values({
              ...rr,
              ...Wr
            }).filter((rr => null !== rr))
          }(null === (Nr = (Ur = this.options).defaultPlugins) || void 0 === Nr ? void 0 : Nr.call(Ur, Rr, dr, Zr, Xr), nr.plugins)
        } catch (pr) {
          this.Cn(pr)
        }
        const zr = [nr, ...Sr];
        this.owners = zr, this.tickers = zr.filter((rr => void 0 !== rr.yn)), this.renderers = zr.filter((rr => void 0 !== rr.onAfterRender)), this.receivers = zr.filter((rr => void 0 !== rr.onReceivedMessageFromServer)), this.writeAltVeto(zr), this.writeHooks(zr), this.writePublicLobby(Rr), this.writeLocalDbId(null !== (Wr = null === (or = this.session) || void 0 === or ? void 0 : or.playerDbId) && void 0 !== Wr ? Wr : null), this.boundId = rr, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(zr, (rr => {
          var Wr;
          null === (Wr = rr.onCreate) || void 0 === Wr || Wr.call(rr, this.clientApi)
        }));
        const Dr = this.generation;
        setTimeout((() => {
          Dr === this.generation && !0 === this.tables.getClientOption("creative") && FV(this.tables)
        }), 0)
      }
      chunkSlot(rr, Wr, or, mr, xr, Vr) {
        this.chunks.apply(rr, Wr, or, mr, xr, Vr)
      }
      entityAdded(rr) {
        var Wr;
        this.entityInfo.stale(rr), null === (Wr = this.options.replayEntities) || void 0 === Wr || Wr.entityAdded(rr)
      }
      entityInfoChanged(rr) {
        var Wr;
        this.entityInfo.stale(rr), null === (Wr = this.options.replayEntities) || void 0 === Wr || Wr.entityInfoChanged(rr)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const rr = performance.now();
          this.round(this.tickers, rZ), (0, UV.e)(performance.now() - rr)
        }
      }
      afterWalk(rr) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Wr = this.options.replayEntities;
        Wr && this.guard((() => {
          this.entityInfoWatch.want(mV, Wr.wantsWatch), Wr.flush(this.entityInfoWatch.on)
        }));
        const or = this.api.apiView,
          mr = Nr.q.frameMs(or, 0);
        hV.n.frame(mr, Nr.q.heading(or, 0), Nr.q.pitch(or, 0), hV.i[rr]);
        const xr = (0, UV.n)(rr, mr);
        if (null !== xr) {
          const rr = this.renderFrame;
          this.guard((() => {
            (0, gV.d)().turnDamageIndicators(rr.cameraHeading), (0, gV.d)().turnSoundCues(rr.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(xr)
          })), this.round(this.renderers, (Wr => {
            Wr.onAfterRender(xr, rr)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== xr)
        } catch (Zr) {
          this.Cn(Zr)
        }
        this.showZoom(), this.items.flush(this.Cn), this.writePromptWatch(), this.writeCustomButtons();
        const Vr = this.ticks;
        this.ticks = 0, (0, UV.l)(Vr, rr, xr, this.Cn)
      }
      entityRemoved(rr) {
        this.live.despawned(rr), this.entityInfo.removed(rr)
      }
      ackEventOverflow() {
        const rr = this.api.apiView,
          Wr = Nr.q.eventOverflowGen(rr, 0),
          or = Wr - this.overflowGen >>> 0;
        if (0 === or && !this.resyncOwed) return;
        this.overflowGen = Wr;
        const mr = Nr.q.eventOverflowMask(rr, 0),
          xr = this.cmd;
        0 === mr || null === xr || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Nr.De)(xr, 0, mr);
        const Vr = this.options.onEventOverflow;
        0 !== or && Vr && this.guard((() => {
          Vr(mr, or)
        }))
      }
      gameCall(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        if (rr === Nr.qc.Director) try {
          return this.scriptedCamera.call(Wr, or, mr, xr, Vr, Zr)
        } catch (gr) {
          return this.Cn(gr), Nr.pb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return rr === Nr.qc.AltVeto ? Nr.i.Allow : 0;
        try {
          return this.callGames(rr, Wr, or, mr, xr, Vr, Zr, dr)
        } catch (gr) {
          throw (0, Br.h)(gr) && (this.fault = gr), gr
        }
      }
      takeFault() {
        const rr = this.fault;
        return this.fault = void 0, rr
      }
      callGames(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Rr
        } = this.options, gr = String(this.boundId);
        switch (rr) {
          case Nr.qc.AltVeto:
          case Nr.qc.AltAction: {
            const dr = 0 !== Zr,
              [Xr, nr, Sr] = dr ? [Wr, or, mr] : [void 0, void 0, void 0],
              Er = dr ? Rr.nameOfId(xr) : "Air",
              Br = jV(Vr);
            if (rr === Nr.qc.AltAction) return this.first((rr => {
              var Wr;
              return null === (Wr = rr.onPlayerAltAction) || void 0 === Wr ? void 0 : Wr.call(rr, gr, Xr, nr, Sr, Er, Br)
            })), 0;
            const Ur = this.first((rr => {
              var Wr;
              return null === (Wr = rr.onPlayerAttemptAltAction) || void 0 === Wr ? void 0 : Wr.call(rr, gr, Xr, nr, Sr, Er, Br)
            }));
            return "preventAction" === Ur ? Nr.i.Prevent : "preventPlacement" === Ur ? Nr.i.PreventPlacement : Nr.i.Allow
          }
          case Nr.qc.Click: {
            const rr = dr,
              Xr = 0 !== (rr & Nr.T.Alt),
              nr = 0 !== (rr & Nr.T.HasPos),
              Sr = nr ? Rr.nameOfId(xr) : "Air",
              [Er, Br, Ur] = nr ? [Wr, or, mr] : [null, null, null],
              zr = jV(Vr),
              Dr = 0 !== (rr & Nr.T.Up),
              pr = jV(Zr);
            if (0 === (rr & Nr.T.AttackOnly) && this.first((rr => {
                var Wr, or;
                return Dr ? null === (Wr = rr.onPlayerClickUp) || void 0 === Wr ? void 0 : Wr.call(rr, gr, Xr, Er, Br, Ur, Sr, zr) : null === (or = rr.onPlayerClick) || void 0 === or ? void 0 : or.call(rr, gr, Xr, Er, Br, Ur, Sr, zr)
              })), !Dr && !Xr && null !== pr) {
              const rr = this.clientApi.getPositionView(pr),
                Wr = rr ? [rr[0], rr[1], rr[2]] : [0, 0, 0];
              this.first((rr => {
                var or;
                return null === (or = rr.onPlayerAttackEntity) || void 0 === or ? void 0 : or.call(rr, gr, pr, Wr)
              }))
            }
            return 0
          }
          case Nr.qc.ChangeBlock: {
            const rr = Rr.nameOfId(xr),
              Zr = Rr.nameOfId(Vr);
            return this.first((xr => {
              var Vr;
              return null === (Vr = xr.onPlayerChangeBlock) || void 0 === Vr ? void 0 : Vr.call(xr, gr, Wr, or, mr, rr, Zr)
            })), 0
          }
          case Nr.qc.DropItem: {
            const rr = Rr.nameOfId(Wr);
            return this.first((Wr => {
              var xr;
              return null === (xr = Wr.onPlayerDropItem) || void 0 === xr ? void 0 : xr.call(Wr, gr, rr, or, mr)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${rr}`)), 0
        }
      }
      changeBlockFail(rr, Wr, or, mr, xr, Vr, Zr) {
        const dr = xr === Nr.hd ? null : TV.decode(this.api.eventBytes(Vr, Math.min(xr, Zr)));
        this.failures.push({
          oW: [rr, Wr, or],
          mW: mr,
          xW: dr
        })
      }
      changeBlockFailEnd() {
        const rr = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Wr => {
          var or;
          null === (or = Wr.onChangeBlockFail) || void 0 === or || or.call(Wr, rr)
        })), this.Un("blockChangeRefused", null), this.Un("EditBoard", {
          pos: null
        }), this.Un("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(rr, Wr, or, mr, xr, Vr) {
        rr === Nr.Hc.ChestOpened ? this.items.chestOpened(or, mr, xr) : rr !== Nr.Hc.Synced && rr !== Nr.Hc.ChestClosed && rr !== Nr.Hc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(rr, Wr, or, mr) {
            switch (rr) {
              case Nr.Hc.Synced:
                dr.l.Un("syncedInvenFromServer");
                break;
              case Nr.Hc.ChestOpened:
              case Nr.Hc.ChestClosed:
                dr.l.Un("chestToggleFromServer", rr === Nr.Hc.ChestOpened, !0);
                break;
              case Nr.Hc.ChestRefreshed:
                dr.l.Un("chestRefreshedFromServer");
                break;
              case Nr.Hc.EnchantingTable:
                dr.l.Un("enchantingTable", {
                  bX: mr,
                  position: or
                });
                break;
              case Nr.Hc.HotbarRequest:
                dr.l.Un("setSelectedInventorySlotI", Wr, !0);
                break;
              case Nr.Hc.Scrolled:
                dr.l.Un("ScrollInventorySlot", Wr);
                break;
              case Nr.Hc.NumberKey:
                dr.l.Un("numkeyPressed", Wr + 1);
                break;
              case Nr.Hc.DropRequested:
                dr.l.Un("DropInvenItem", 0 !== Wr);
                break;
              default:
                throw new Br.e(`InventoryEvent of no kind: what ${rr}`)
            }
          }(rr, Wr, [or, mr, xr], Vr)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(rr, Wr, or, mr) {
        this.Un("shotPlayer", {
          playerId: String(rr),
          damage: Wr,
          wasCrit: 0 !== mr,
          QS: or
        })
      }
      localHurt(rr, Wr) {
        this.Un("closeShopOnDamaged", null), this.guard((() => {
          dr.l.Un("damagedByOtherPlayer", {
            jm: null,
            direction: Number.isNaN(Wr) ? null : Wr,
            gx: rr
          })
        }))
      }
      attackHit(rr, Wr, or, mr, xr) {
        this.guard((() => {
          dr.l.Un("yourAttackHit", {
            VW: mr,
            screenPos: this.renderFrame.projectDirectionToScreenPos([rr, Wr, or]),
            hitSelf: xr
          })
        }))
      }
      physicsType(rr) {
        this.localPhysicsType = rr, this.Un("PlayerPhysicsTypeUpdate", rr)
      }
      vehicleEffect(rr, Wr, or, mr, xr) {
        this.guard((() => {
          rr === Er.Sd.UPDATE ? (0, kr.k)(Wr, {
            icon: or,
            level: mr,
            displayName: null,
            durationMs: xr
          }) : Or.d.remove(Wr)
        }))
      }
      zoomChanged(rr) {
        this.zoom = rr, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Un("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Un("showBottomMessage", uV)
      }
      showZoom() {
        const rr = this.scriptedCamera.holdsView();
        !this.zoomUnshown || rr && this.zoomHeld || (this.zoomUnshown = !1, this.Un("cameraZoomSet", this.zoom)), this.zoomHeld = rr
      }
      gunHit(rr) {
        this.guard((() => {
          const {
            jm: Wr,
            Wx: or
          } = (0, OV.c)(kV.u, rr);
          dr.l.Un("damagedByOtherPlayer", {
            jm: Wr,
            direction: or
          })
        }))
      }
      uiEvent(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        this.guard((() => {
          XV(rr, Wr, [or, mr, xr], Vr, this.items, this.options.tables, (() => TV.decode(this.api.eventBytes(Zr, dr))))
        }))
      }
      writeAltVeto(rr) {
        const Wr = this.cmd;
        if (!Wr) return;
        let or;
        try {
          or = function(rr, Wr) {
            const or = new Set;
            let mr = !1;
            for (const xr of rr)
              if (xr.onPlayerAttemptAltAction) {
                if (mr = !0, !xr.altVetoBlocks) return {
                  mode: Nr.pe.All,
                  roots: []
                };
                for (const rr of xr.altVetoBlocks) or.add(Wr.getMetaInfo(rr).rootId)
              } return mr ? or.size > Nr.Xc ? {
              mode: Nr.pe.All,
              roots: []
            } : {
              mode: Nr.pe.Filter,
              roots: [...or]
            } : {
              mode: Nr.pe.Off,
              roots: []
            }
          }(rr, this.options.tables)
        } catch (xr) {
          this.onError(xr), or = {
            mode: Nr.pe.All,
            roots: []
          }
        }
        if (or.mode === Nr.pe.Off && !this.vetoSet) return;
        const mr = new Uint8Array(new Uint32Array(or.roots).buffer);
        (0, Nr.Yf)(Wr, 0, or.mode, or.roots.length, mr) ? this.vetoSet = or.mode !== Nr.pe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(rr) {
        const Wr = this.cmd;
        if (!Wr) return;
        const or = function(rr) {
          let Wr = 0;
          for (const or of rr) or.onPlayerAltAction && (Wr |= 1 << Nr.qc.AltAction), (or.onPlayerClick || or.onPlayerClickUp || or.onPlayerAttackEntity) && (Wr |= 1 << Nr.qc.Click), or.onPlayerChangeBlock && (Wr |= 1 << Nr.qc.ChangeBlock), or.onPlayerDropItem && (Wr |= 1 << Nr.qc.DropItem);
          return Wr
        }(rr);
        (0 !== or || this.hooksSet) && ((0, Nr.ig)(Wr, 0, or) ? this.hooksSet = 0 !== or : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const rr = this.cmd;
        rr && !this.stopped() && this.customButtons.write(rr)
      }
      writePromptWatch() {
        const rr = this.cmd,
          Wr = this.promptWatch;
        Wr !== this.promptWatchSent && rr && !this.stopped() && (0, Nr.Gg)(rr, 0, iV[Wr]) && (this.promptWatchSent = Wr)
      }
      writePublicLobby(rr) {
        const Wr = this.cmd;
        Wr && rr !== this.writtenPublicLobby && ((0, Nr.vg)(Wr, 0, rr ? 1 : 0) ? this.writtenPublicLobby = rr : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(rr) {
        const Wr = this.cmd;
        Wr && ((0, Nr.mg)(Wr, 0, null === rr ? 0 : 1, null === rr ? sV : YV.encode(rr)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(rr) {
        const Wr = this.generation;
        for (const mr of this.owners) {
          if (Wr !== this.generation) break;
          try {
            const Wr = rr(mr);
            if (void 0 !== Wr) return Wr
          } catch (or) {
            this.Cn(or)
          }
        }
      }
      Un(rr, Wr) {
        this.guard((() => {
          dr.l.Un(rr, Wr)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (rr) {
          this.Cn(rr)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (rr) {
          this.Cn(rr)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Ar.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const rr = this.owners;
        let Wr;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (mr) {
          Wr = mr
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (mr) {
          Wr ??= mr
        }
        this.round(rr, WZ, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (mr) {
          Wr ??= mr
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (mr) {
          Wr ??= mr
        }
        const or = this.options.onSessionEnd;
        if (or) try {
          or()
        } catch (mr) {
          this.onError(mr)
        }
        void 0 !== Wr && this.Cn(Wr)
      }
      round(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = this.generation;
        for (const Vr of rr) {
          if (mr !== this.generation) break;
          try {
            Wr(Vr)
          } catch (xr) {
            or ? this.onError(xr) : this.Cn(xr)
          }
        }
      }
      guard(rr) {
        try {
          rr()
        } catch (Wr) {
          this.Cn(Wr)
        }
      }
    }

    function jV(rr) {
      return rr === Nr.id ? null : String(rr)
    }

    function rZ(rr) {
      rr.yn(Er.Ld)
    }

    function WZ(rr) {
      var Wr;
      null === (Wr = rr.onClose) || void 0 === Wr || Wr.call(rr)
    }

    function oZ(rr, Wr) {
      rr.watch((() => {
        const or = function(rr) {
          const Wr = [],
            or = Math.min(zV, rr.length);
          for (let xr = 0; xr < or; xr++) {
            var mr;
            const or = null === (mr = rr.slot(xr)) || void 0 === mr ? void 0 : mr.typeObj,
              Vr = or ? (0, NV.gunTypeOf)(or.id) : void 0;
            void 0 !== Vr && Wr.push(Sm[Vr])
          }
          return Wr
        }(rr);
        or.length > 0 && (Wr.preload(or.flatMap((rr => Gm(rr)))), Wr.preload(Gm(Em)))
      }))
    }
    const mZ = "lavaEnter",
      xZ = "lavaExit",
      VZ = [mZ, xZ];
    const ZZ = [...VZ, ...Cm];
    var dZ = or(40105),
      RZ = or(7071),
      gZ = or(40139),
      XZ = or(40094),
      nZ = or(40132);

    function SZ(rr) {
      const Wr = (0, dZ.countDecodesAs)(new RZ.Howl({
          src: [...(0, XZ.u)(rr).src],
          pool: 15,
          preload: !1
        }), "sound"),
        or = Wr.load.bind(Wr);
      return Wr.load = () => (Wr._preload = !0, (0, nZ.e)(rr), or()), Wr
    }

    function EZ(rr, Wr, or) {
      const mr = rr.listener;
      if (mr.positionX) BZ(mr.positionX, Wr, or, 0), BZ(mr.positionY, Wr, or, 1), BZ(mr.positionZ, Wr, or, 2), BZ(mr.forwardX, Wr, or, 3), BZ(mr.forwardY, Wr, or, 4), BZ(mr.forwardZ, Wr, or, 5), BZ(mr.upX, Wr, or, 6), BZ(mr.upY, Wr, or, 7), BZ(mr.upZ, Wr, or, 8);
      else {
        let rr = !1;
        for (let mr = 0; mr < 9; mr++) rr ||= Wr[mr] !== or[mr];
        rr && (mr.setPosition(Wr[0], Wr[1], Wr[2]), mr.setOrientation(Wr[3], Wr[4], Wr[5], Wr[6], Wr[7], Wr[8]), or.set(Wr))
      }
    }

    function BZ(rr, Wr, or, mr) {
      Wr[mr] !== or[mr] && (rr.value = Wr[mr], or[mr] = Wr[mr])
    }
    class NZ {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(rr) {
        this.pose.set(rr);
        const Wr = RZ.Howler.ctx;
        return !!Wr && (Wr !== this.watchedCtx && (this.watchedCtx = Wr, this.written.fill(Number.NaN), Wr.addEventListener("statechange", (() => {
          "running" === Wr.state && EZ(Wr, this.pose, this.written)
        }))), "running" === Wr.state && EZ(Wr, rr, this.written), !0)
      }
      muffle(rr) {
        (0, gZ.f)(rr)
      }
      muffleSound(rr, Wr, or) {
        (0, dm.c)(rr, Wr, or)
      }
    }
    var UZ = or(40341);
    class zZ {
      constructor(rr) {
        this.screen = rr, this.hidesHud = !1
      }
      show(rr, Wr) {
        this.screen.setFade(rr.colour, rr.alpha), this.screen.setLetterbox(!0 === Wr.letterbox, rr.alpha < 1), this.setHudHidden(!0 === Wr.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(rr) {
        this.hidesHud !== rr && (this.hidesHud = rr, mr.d.set({
          isUiHiddenByCamera: rr
        }))
      }
    }
    let DZ = null,
      pZ = null;

    function KZ() {
      return null === DZ && (DZ = document.createElement("div"), DZ.className = "WasmCameraLayer", DZ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(DZ)), DZ
    }

    function LZ() {
      return pZ ??= new zZ(new UZ.g(KZ)), pZ
    }

    function lZ() {
      var rr;
      null === (rr = pZ) || void 0 === rr || rr.clear(), QZ(null)
    }

    function QZ(rr) {
      mr.d.get("scriptedCameraFacing") !== rr && mr.d.set({
        scriptedCameraFacing: rr
      })
    }
    var FZ = or(11969),
      aZ = or(11896),
      CZ = or(41991),
      AZ = or(42289),
      fZ = or(5636);
    const wZ = Object.entries(Nr.mc).reduce(((rr, Wr) => {
      let [or, mr] = Wr;
      return rr[mr] = or, rr
    }), []);

    function OZ(rr, Wr) {
      var or;
      return 0 !== ((null !== (or = rr.itemFlags[Wr]) && void 0 !== or ? or : 0) & Nr.Jc.Stackable)
    }
    const kZ = /^(0|[1-9][0-9]*)$/,
      hZ = {
        displayName: (rr, Wr) => (0, NV.displayNameOf)(Wr),
        description: (rr, Wr) => (0, NV.descriptionOf)(Wr),
        type: (rr, Wr) => (0, NV.itemTypeOf)(Wr),
        clipSize: (rr, Wr) => (0, NV.clipSizeOf)(Wr),
        armourReduction: (rr, Wr) => (0, NV.armourReductionOf)(Wr),
        scopeType: (rr, Wr) => (0, NV.scopeTypeOf)(Wr),
        stackable: OZ,
        harvestType: (rr, Wr) => wZ[rr.blockHarvestTypes[Wr]],
        harvestLevel: (rr, Wr) => {
          const or = rr.blockHarvestLevels[Wr];
          return or === Nr.Pc ? void 0 : or
        },
        harvests: (rr, Wr) => {
          var or;
          const mr = null !== (or = rr.itemHarvests[Wr]) && void 0 !== or ? or : 0;
          return 0 !== mr ? wZ[mr] : void 0 === (0, NV.harvestsNullLevelOf)(Wr) ? void 0 : null
        },
        level: (rr, Wr) => {
          var or, mr;
          const xr = null !== (or = rr.itemLevels[Wr]) && void 0 !== or ? or : Nr.Pc;
          return xr !== Nr.Pc ? xr : null !== (mr = (0, NV.harvestsNullLevelOf)(Wr)) && void 0 !== mr ? mr : void 0
        }
      };

    function cZ(rr, Wr, or) {
      return GZ(new Uint8Array(Math.floor(rr.length / Wr)), rr, Wr, or)
    }

    function bZ(rr, Wr, or) {
      return GZ(new Uint16Array(Math.floor(rr.length / Wr)), rr, Wr, or)
    }

    function GZ(rr, Wr, or, mr) {
      const xr = new DataView(Wr.buffer, Wr.byteOffset, Wr.byteLength);
      for (let Vr = 0; Vr < rr.length; Vr++) rr[Vr] = mr(xr, Vr * or);
      return rr
    }
    class tZ {
      constructor(rr, Wr) {
        this.options = Wr, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = rr => {
          const Wr = this.idOf(rr);
          if (void 0 === Wr) throw new Error(`No item is named ${rr}, an item's root`);
          return Wr
        };
        const or = Wr => {
            const or = Wr();
            return new Uint8Array(rr.memory().buffer, rr.scratch(), or).slice()
          },
          mr = (new TextDecoder).decode(or((() => rr.queries.itemNames()))).split("\n"),
          xr = or((() => rr.queries.blockProps())),
          Vr = or((() => rr.queries.itemProps()));
        this.props = {
          blockFlags: cZ(xr, Nr.z.BYTES, Nr.z.flags),
          blockHarvestTypes: cZ(xr, Nr.z.BYTES, Nr.z.harvestType),
          blockHarvestLevels: cZ(xr, Nr.z.BYTES, Nr.z.harvestLevel),
          blockAttachedTops: bZ(xr, Nr.z.BYTES, Nr.z.attachedTop),
          itemFlags: cZ(Vr, Nr.Mc.BYTES, Nr.Mc.flags),
          itemHarvests: cZ(Vr, Nr.Mc.BYTES, Nr.Mc.harvests),
          itemLevels: cZ(Vr, Nr.Mc.BYTES, Nr.Mc.level)
        }, (0, fZ.l)(Object.freeze(mr)), (0, AZ.e)()
      }
      idOf(rr) {
        if ("number" === typeof rr) return void 0 === (0, fZ.g)(rr) ? void 0 : rr;
        const Wr = (0, fZ.e)(rr);
        return void 0 === Wr && kZ.test(rr) ? void 0 === (0, fZ.g)(+rr) ? void 0 : +rr : Wr
      }
      getMetaInfo(rr) {
        if (!rr || rr === FZ.e) return FZ.g;
        const Wr = this.idOf(rr);
        if (void 0 === Wr) throw new Error(`Item ${rr} not found in registry`);
        return this.metaOf(Wr)
      }
      blockRootId(rr) {
        return 0 !== rr && void 0 !== (0, fZ.g)(rr) ? this.metaOf(rr).rootId : rr
      }
      metaOf(rr) {
        return this.metas[rr] ??= (0, aZ.h)((0, fZ.g)(rr), rr, this.rootIdOf, (0, NV.rootMetaDescOf)(rr))
      }
      getItemId(rr) {
        if (!rr || rr === FZ.e) return 0;
        const Wr = this.idOf(rr);
        if (void 0 === Wr) throw new Error(`Invalid block name. You sent ${rr}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Wr
      }
      getItemName(rr) {
        if (!rr || rr === FZ.e) return FZ.e;
        const Wr = this.idOf(rr);
        if (void 0 === Wr) throw new Error(`Item ${rr} not found in registry`);
        return (0, fZ.g)(Wr)
      }
      blockNameToBlockId(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (rr === FZ.e) return 0;
        let or = this.idOf(rr);
        if (void 0 === or || !this.isBlockId(or)) {
          const Wr = rr.indexOf("|"),
            mr = Wr > 0 ? (0, fZ.e)(rr.slice(0, Wr)) : void 0;
          or = void 0 !== mr && this.isBlockId(mr) && (0, NV.rootMetaDescOf)(mr) === rr ? mr : void 0
        }
        if (void 0 !== or) return or;
        if (!Wr) throw new Error(`Invalid block name. You sent ${rr}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(rr) {
        return rr > 0 && rr < this.props.blockFlags.length
      }
      nameOfId(rr) {
        return 0 !== rr && (0, fZ.g)(rr) || FZ.e
      }
      itemType(rr) {
        const Wr = rr ? this.idOf(rr) : void 0;
        if (!Wr) return null;
        let or = this.types.get(Wr);
        return void 0 === or && (or = Object.freeze({
          id: Wr,
          name: (0, fZ.g)(Wr),
          meta: this.getMetaInfo(Wr),
          stackable: OZ(this.props, Wr),
          type: (0, NV.itemTypeNameOf)(Wr),
          clipSize: (0, NV.clipSizeOf)(Wr),
          scopeType: (0, NV.scopeTypeOf)(Wr),
          showsAimingUi: (0, NV.showsAimingUi)(Wr)
        }), this.types.set(Wr, or)), or
      }
      getItemStat(rr, Wr) {
        if (CZ.e.has(Wr)) {
          const or = "minChargeStateToUse" === Wr ? this.getMetaInfo(rr).rootName : this.getItemName(rr),
            mr = this.options.get((0, CZ.f)(or, Wr));
          if (null !== mr && void 0 !== mr) return mr
        }
        return this.defaultStat(rr, Wr, this.statOf(Wr))
      }
      getDisplayName(rr) {
        return this.getItemStat(rr, "displayName")
      }
      getDefaultItemStat(rr, Wr) {
        return this.defaultStat(rr, Wr, this.statOf(Wr))
      }
      statOf(rr) {
        const Wr = hZ[rr];
        return void 0 === Wr && function(rr, Wr) {
          throw new Error(`ClientApi.${rr} is not available yet in the wasm client (${Wr})`)
        }(`getItemStat("${rr}")`, `a table of the stat: the wasm client answers ${Object.keys(hZ).join(", ")}`), Wr
      }
      defaultStat(rr, Wr, or) {
        const mr = this.idOf(rr),
          xr = void 0 === mr ? void 0 : or(this.props, mr);
        return null !== xr && void 0 !== xr || "displayName" !== Wr ? xr : this.getItemName(rr)
      }
      getClientOption(rr) {
        return this.options.get(rr)
      }
      getGunStats(rr) {
        return this.getClientOption(`${rr}GunStats`)
      }
      watchClientOption(rr, Wr) {
        return this.options.subscribe(rr, Wr)
      }
      isSolidBlockId(rr) {
        var Wr;
        return 0 !== ((null !== (Wr = this.props.blockFlags[rr]) && void 0 !== Wr ? Wr : 0) & Nr.x.Solid)
      }
      isStackableId(rr) {
        return OZ(this.props, rr)
      }
      isFluidBlockId(rr) {
        var Wr;
        return 0 !== ((null !== (Wr = this.props.blockFlags[rr]) && void 0 !== Wr ? Wr : 0) & Nr.x.Fluid)
      }
      canPlaceOverBlockId(rr) {
        var Wr;
        return 0 !== ((null !== (Wr = this.props.blockFlags[rr]) && void 0 !== Wr ? Wr : 0) & Nr.x.PlaceOver)
      }
      attachedTopOf(rr) {
        var Wr;
        return null !== (Wr = this.props.blockAttachedTops[rr]) && void 0 !== Wr ? Wr : 0
      }
      isDroplessBlockId(rr) {
        return (0, NV.dropsNothing)(rr)
      }
    }

    function eZ(rr, Wr) {
      const or = new Map;
      return (mr, xr) => {
        const Vr = Wr.idOf(mr),
          Zr = void 0 === Vr ? null : (mr => {
            let xr = or.get(mr);
            if (void 0 === xr) {
              const Vr = rr.queries.salvageRecipe(mr),
                Zr = new DataView(rr.memory().buffer, rr.scratch(), Vr),
                dr = [];
              for (let rr = 0; rr + Nr.be.BYTES <= Vr; rr += Nr.be.BYTES) dr.push(Object.freeze({
                item: Wr.nameOfId(Nr.be.item(Zr, rr)),
                amt: Nr.be.amount(Zr, rr)
              }));
              xr = 0 === dr.length ? null : Object.freeze(dr), or.set(mr, xr)
            }
            return xr
          })(Vr);
        if (null === Zr || void 0 === xr) return Zr;
        const dr = xr <= 0 ? 1 : xr;
        return Zr.map((rr => {
          let {
            item: Wr,
            amt: or
          } = rr;
          return {
            item: Wr,
            amt: or * dr
          }
        }))
      }
    }
    var IZ = or(39837),
      vZ = or(37360),
      MZ = or(37560),
      JZ = or(11536),
      qZ = or(40270),
      HZ = or(40936),
      uZ = or(52831);
    const TZ = -1,
      YZ = new Uint8Array(0),
      sZ = new TextEncoder;

    function yZ(rr) {
      if (null === rr) return null;
      const Wr = sZ.encode(rr);
      return Wr.byteLength < Er.Uc ? Wr : Wr.subarray(0, Er.Uc - 1)
    }
    class iZ {
      constructor(rr) {
        this.deps = rr, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = TZ, this.keyframesSettled = !1, this.reloadFrom = TZ
      }
      reloadKeyframes() {
        var rr, Wr;
        this.keyframesVersion = TZ, this.reloadFrom = null !== (rr = null === (Wr = this.view()) || void 0 === Wr ? void 0 : Wr.version) && void 0 !== rr ? rr : TZ
      }
      setPlayback(rr) {
        const Wr = 1 === this.deps.core.EWr(rr);
        return Wr && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = TZ, this.reloadFrom = TZ), Wr
      }
      async open(rr, Wr) {
        const or = await this.deps.replay.open(rr, Wr);
        return "opening" === or && (this.reloadKeyframes(), this.deps.recorder.prefetch()), or
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(rr)), Wr)
      }
      setSpeed(rr) {
        this.deps.replay.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.replay.setCameraMode(uZ.e.indexOf(rr))
      }
      view() {
        var rr;
        const Wr = Nr.q.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Wr) return this.lastView = null, null;
        const or = new DataView(this.deps.buffer(), Wr, Nr.Vd.BYTES),
          mr = Nr.Vd.version(or, 0),
          xr = this.lastView;
        if (null !== xr && xr.version === mr) return xr;
        const Vr = Nr.Vd.markIn(or, 0),
          Zr = {
            version: mr,
            state: Nr.Vd.state(or, 0),
            cameraMode: null !== (rr = uZ.e[Nr.Vd.cameraMode(or, 0)]) && void 0 !== rr ? rr : "recording",
            yn: Nr.Vd.yn(or, 0),
            totalTicks: Nr.Vd.totalTicks(or, 0),
            speed: Nr.Vd.speed(or, 0),
            mark: Vr === Nr.Td ? null : {
              inTick: Vr,
              outTick: Nr.Vd.markOut(or, 0)
            },
            editVersion: Nr.Vd.editVersion(or, 0)
          };
        return this.lastView = Zr, Zr
      }
      keyframes() {
        const rr = this.view();
        if (null === rr) return [];
        rr.version !== this.reloadFrom && (this.reloadFrom = TZ);
        const Wr = this.reloadFrom === TZ && rr.state !== Er.yd.Cropping && rr.state !== Er.yd.None,
          or = Wr ? rr.editVersion : rr.version;
        if (or === this.keyframesVersion && Wr === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: mr
        } = this.deps, xr = mr.srr(), Vr = mr.gE(), Zr = [];
        if (0 !== Vr && xr > 0) {
          const rr = new DataView(this.deps.buffer(), Vr, xr * Er.Jc);
          for (let Wr = 0; Wr < xr; Wr++) {
            const or = Wr * Er.Jc,
              mr = Wr => rr.getFloat64(or + Wr, !0);
            Zr.push({
              yn: rr.getUint32(or + Er.Tc, !0),
              position: [mr(Er.Rc), mr(Er.Rc + 8), mr(Er.Rc + 16)],
              direction: [mr(Er.Kc), mr(Er.Kc + 8), mr(Er.Kc + 16)],
              easing: [mr(Er.Nc), mr(Er.Nc + 8), mr(Er.Nc + 16), mr(Er.Nc + 24)]
            })
          }
        }
        return this.keyframesVersion = or, this.keyframesSettled = Wr, this.lastKeyframes = Zr, Zr
      }
      addKeyframe() {
        const rr = this.deps.apiView(),
          Wr = [Nr.q.eye(rr, 0, 0), Nr.q.eye(rr, 0, 1), Nr.q.eye(rr, 0, 2)];
        return this.deps.replay.addKeyframe(Wr, function(rr, Wr) {
          const or = Math.cos(Wr);
          return [or * Math.sin(rr), -Math.sin(Wr), or * Math.cos(rr)]
        }(Nr.q.heading(rr, 0), Nr.q.pitch(rr, 0)))
      }
      setKeyframe(rr) {
        return this.deps.replay.setKeyframe(rr.yn, Float64Array.from([...rr.position, ...rr.direction, ...rr.easing]))
      }
      moveKeyframe(rr, Wr) {
        return this.deps.replay.moveKeyframe(rr, Wr)
      }
      deleteKeyframes(rr, Wr) {
        return this.deps.replay.deleteKeyframes(rr, Wr)
      }
      setMark(rr) {
        var Wr, or;
        return this.deps.replay.setMark(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.inTick) && void 0 !== Wr ? Wr : -1, null !== (or = null === rr || void 0 === rr ? void 0 : rr.outTick) && void 0 !== or ? or : -1)
      }
      crop(rr, Wr) {
        const or = this.deps.replay.crop(rr, Wr);
        return or && this.reloadKeyframes(), or
      }
      save(rr) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(rr)
      }
      recorderControl(rr) {
        this.deps.recorder.control(rr)
      }
      recorderPrefs(rr, Wr) {
        this.deps.recorder.prefs(rr, Wr)
      }
      recorderOption(rr, Wr) {
        const or = this.deps.cmd();
        return null !== or && (0, Nr.Kf)(or, 0, rr, null === Wr ? YZ : sZ.encode(Wr))
      }
      recordFlyingText(rr, Wr, or, mr) {
        const xr = this.deps.cmd(),
          Vr = Math.max(0, Math.min(4294967295, Math.round(mr)));
        return null !== xr && (0, Nr.Hf)(xr, 0, Wr, or, Vr, sZ.encode(rr))
      }
      recordPlayerKilled(rr, Wr, or, mr) {
        const xr = this.deps.cmd();
        return null !== xr && (0, Nr.Lf)(xr, 0, rr, Wr, Math.max(0, or), sZ.encode(mr))
      }
      recordKillfeed(rr, Wr, or) {
        var mr, xr;
        const Vr = this.deps.cmd(),
          Zr = function(rr) {
            const Wr = rr.reduce(((rr, Wr) => {
                var or;
                return rr + ZV.xb + (null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.byteLength) && void 0 !== or ? or : 0)
              }), 0),
              or = new Uint8Array(Wr),
              mr = new DataView(or.buffer);
            let xr = 0;
            for (const Zr of rr) {
              var Vr;
              mr.setUint16(xr, null !== (Vr = null === Zr || void 0 === Zr ? void 0 : Zr.byteLength) && void 0 !== Vr ? Vr : Er.Uc, !0), xr += ZV.xb, null !== Zr && (or.set(Zr, xr), xr += Zr.byteLength)
            }
            return or
          }([yZ(rr.name), yZ(rr.colour), yZ(Wr.name), yZ(Wr.colour), yZ(or)]);
        return null !== Vr && (0, Nr.If)(Vr, 0, null !== (mr = rr.id) && void 0 !== mr ? mr : Nr.ld, null !== (xr = Wr.id) && void 0 !== xr ? xr : Nr.ld, Zr)
      }
      recorderSession(rr, Wr) {
        this.deps.recorder.session({
          session: Wr,
          lobbyType: rr.lobbyType,
          game: rr.gameNameWithVariation,
          lobby: rr.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Hrr()
      }
      filePartDone(rr, Wr) {
        this.deps.recorder.filePartDone(rr, Wr)
      }
      fileDone(rr) {
        this.deps.recorder.fileDone(rr)
      }
    }
    const PZ = -2147483648;
    class jZ {
      constructor(rr) {
        var Wr;
        this.deps = rr, this.state = BV.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Wr = rr.now) && void 0 !== Wr ? Wr : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var rr, Wr, or;
        return null === (rr = null === (Wr = (or = this.deps).live) || void 0 === Wr ? void 0 : Wr.call(or)) || void 0 === rr || rr
      }
      activated(rr) {
        var Wr, or;
        this.live && (this.viewerShown(!0 === (null === (Wr = (or = this.deps).viewerOpen) || void 0 === Wr ? void 0 : Wr.call(or))), this.deps.client.recorderSession(rr, (0, uZ.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var rr, Wr;
        this.live && (this.state.recording || !0 !== (null === (rr = (Wr = this.deps).viewerOpen) || void 0 === rr ? void 0 : rr.call(Wr))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Er.jd.ToggleRecording)) : this.deps.notify(JZ.c.appCantSave) : this.deps.notify(JZ.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Er.jd.SaveClip) : this.deps.notify(JZ.c.appCantSave) : this.deps.notify(JZ.c.clippingNotOn)
      }
      viewerShown(rr) {
        this.live && this.deps.client.recorderControl(rr ? Er.jd.ViewerOpened : Er.jd.ViewerClosed)
      }
      setPrefs(rr, Wr) {
        if (this.live) {
          const or = rr && this.deps.canDownload();
          or && this.releaseOptions(), this.deps.client.recorderPrefs(or, Wr)
        }
      }
      setAllOptions(rr) {
        var Wr;
        this.live && (null === (Wr = this.heldOptions) || void 0 === Wr || Wr.clear(), rr.forEach(((rr, Wr) => {
          this.sendOption(Wr, rr)
        })))
      }
      setOption(rr, Wr) {
        this.live && (this.heldOptions ? this.heldOptions.set(rr, Wr) : this.sendOption(rr, Wr))
      }
      releaseOptions() {
        const rr = this.heldOptions;
        if (rr) {
          this.heldOptions = null;
          for (const [Wr, or] of rr) this.sendOption(Wr, or)
        }
      }
      sendOption(rr, Wr) {
        var or;
        this.deps.client.recorderOption(rr, void 0 === Wr || null === Wr ? null : null !== (or = JSON.stringify(Wr)) && void 0 !== or ? or : null)
      }
      recordFlyingText(rr, Wr, or, mr) {
        this.live && this.deps.client.recordFlyingText(rr, Wr, or, mr)
      }
      recordPlayerKilled(rr, Wr, or, mr) {
        this.live && this.deps.client.recordPlayerKilled(rr, Wr, or, mr)
      }
      recordKillfeed(rr, Wr, or) {
        this.live && this.deps.client.recordKillfeed(rr, Wr, or)
      }
      yn() {
        let rr = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, rr = {
            ...rr,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Wr = Math.floor((this.now() - this.recordingSince) / 1e3);
          Wr !== rr.seconds && (rr = {
            ...rr,
            seconds: Wr
          })
        }
        this.set(rr)
      }
      onEvent(rr) {
        var Wr, or;
        const {
          notify: mr
        } = this.deps, xr = JZ.c;
        switch (rr.what) {
          case Er.id.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), mr(xr.recordingStarted);
            break;
          case Er.id.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && mr(xr.recordingStopped), this.saveState(Er.rd.Recording, "saving");
            break;
          case Er.id.RecordingDiscarded:
            this.stopRecording(), mr(xr.recordingDiscarded);
            break;
          case Er.id.RecordingTurnedOff:
            this.stopRecording(), mr(xr.recordingTurnedOff);
            break;
          case Er.id.LimitReached:
            this.deps.canDownload() && mr(xr.limitReached);
            break;
          case Er.id.ClipSaved:
            this.saveState(Er.rd.Clip, "saving");
            break;
          case Er.id.ClipEmpty:
            mr(xr.clipEmpty);
            break;
          case Er.id.ClippingNotOn:
            mr(xr.clippingNotOn);
            break;
          case Er.id.Disallowed:
            mr(xr.disallowed);
            break;
          case Er.id.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Er.id.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Er.id.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Er.id.SaveBusy:
            null === (Wr = (or = this.deps).onSaveState) || void 0 === Wr || Wr.call(or, rr.kind, "busy"), mr(xr.saveBusy);
            break;
          case Er.id.CloseViewerFirst:
            mr(xr.closeViewerFirst)
        }
      }
      fileReady(rr, Wr) {
        if (!this.deps.canDownload()) return this.saveState(rr, "failed"), void this.deps.notify(JZ.c.appCantSave);
        this.deps.download(Wr), this.saveState(rr, "done"), this.deps.notify(rr === Er.rd.Clip ? JZ.c.clipSaved : JZ.c.recordingSaved)
      }
      failed(rr) {
        this.saveState(rr, "failed"), this.deps.notify(rr === Er.rd.Clip ? JZ.c.clipFailed : JZ.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(BV.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(rr, Wr) {
        var or, mr;
        null === (or = (mr = this.deps).onSaveState) || void 0 === or || or.call(mr, rr, Wr)
      }
      set(rr) {
        rr !== this.state && (this.state = rr, this.deps.onState(rr))
      }
    }
    const rd = new TextDecoder;

    function Wd(rr, Wr, or, mr) {
      const xr = [];
      for (let Vr = 0; Vr < mr; Vr++) {
        if (Wr + ZV.xb > or) return null;
        const mr = rr.getUint16(Wr, !0);
        if (Wr += ZV.xb, mr !== Er.Uc) {
          if (Wr + mr > or) return null;
          xr.push(rd.decode(new Uint8Array(rr.buffer, rr.byteOffset + Wr, mr))), Wr += mr
        } else xr.push(null)
      }
      return Wr === or ? xr : null
    }

    function od(rr, Wr) {
      let or = new DataView(new ArrayBuffer(0)),
        mr = !0;
      const xr = {
        replayFailed: (Wr, or, mr) => {
          rr.replayFailed({
            reason: Wr,
            code: or,
            version: mr
          })
        },
        replayOption: (Wr, xr, Vr, Zr) => {
          const dr = function(rr, Wr, or, mr) {
            switch (Wr) {
              case Er.sd.Cleared:
                return 0 === mr ? null : void 0;
              case Er.sd.Text:
                return rd.decode(new Uint8Array(rr.buffer, rr.byteOffset + or, mr));
              case Er.sd.Int:
                return mr === Int32Array.BYTES_PER_ELEMENT ? rr.getInt32(or, !0) : void 0;
              case Er.sd.Double:
                return mr === Float64Array.BYTES_PER_ELEMENT ? rr.getFloat64(or, !0) : void 0;
              default:
                return
            }
          }(or, xr, Vr, Zr);
          void 0 !== dr ? rr.replayOption({
            key: Wr,
            value: dr
          }) : mr = !1
        },
        replayUiEvent: (Wr, xr, Vr, Zr, dr, Rr) => {
          const gr = function(rr, Wr, or, mr, xr, Vr, Zr) {
            const dr = Vr + Zr;
            switch (Wr) {
              case Er.wd.FlyingText: {
                const Zr = Wd(rr, Vr, dr, 1);
                return null !== Zr && null !== Zr[0] ? {
                  what: Wr,
                  qW: or,
                  JW: mr,
                  angle: xr,
                  contentJson: Zr[0]
                } : null
              }
              case Er.wd.PlayerKilled: {
                const mr = Wd(rr, Vr, dr, 3);
                return mr ? {
                  what: Wr,
                  killstreak: or,
                  dead: mr[0],
                  killer: mr[1],
                  withItem: mr[2]
                } : null
              }
              case Er.wd.Killfeed: {
                const or = Wd(rr, Vr, dr, 7);
                return or ? {
                  what: Wr,
                  killerId: or[0],
                  killerName: or[1],
                  killerColour: or[2],
                  victimId: or[3],
                  victimName: or[4],
                  victimColour: or[5],
                  withItem: or[6]
                } : null
              }
              default:
                return null
            }
          }(or, Wr, xr, Vr, Zr, dr, Rr);
          null !== gr ? rr.replayUiEvent(gr) : mr = !1
        },
        replayFilePart: (or, xr, Vr, Zr) => {
          const dr = Wr();
          Vr + Zr > dr.byteLength ? mr = !1 : rr.filePart(or, xr, new Uint8Array(dr, Vr, Zr).slice())
        },
        replayFileReady: (Wr, or, mr, xr) => {
          rr.fileReady({
            save: Wr,
            kind: or,
            parts: mr,
            bytes: xr
          })
        },
        recorderEvent: (Wr, or, mr) => {
          rr.recorderEvent({
            what: Wr,
            kind: or,
            save: mr
          })
        },
        replayOpened: (Wr, mr, xr) => {
          rr.replayOpened(rd.decode(new Uint8Array(or.buffer, or.byteOffset + mr, xr)))
        }
      };
      return (rr, Wr, Vr, Zr) => !(rr < Er.cb.ReplayFailed || rr > Er.cb.RecorderEvent) && (or = Wr, mr = !0, (0, Nr.re)(rr, Wr, Vr, Zr, xr) && mr)
    }

    function md(rr) {
      let Wr = null;
      const or = od(rr, (() => {
        if (null === Wr) throw new Error("a recorder event read outside recorderEventReader's call");
        return Wr.buffer
      }));
      return (rr, mr) => {
        Wr = mr;
        try {
          ! function(rr, Wr) {
            const or = rr.slice(),
              mr = new DataView(or.buffer);
            for (let xr = 0; xr < or.byteLength;) {
              if (xr + Er.bb > or.byteLength) throw new Error(`the recorder module's events end mid-head at ${xr}`);
              const rr = mr.getUint32(xr, !0),
                Vr = 65535 & rr,
                Zr = rr >>> 16,
                dr = xr + Er.bb;
              if (dr + Zr > or.byteLength || !Wr(Vr, mr, dr, Zr)) throw new Error(`the recorder module wrote a malformed event ${Vr} (${Zr} bytes) at ${xr}`);
              xr = dr + (0, Er.Je)(Zr)
            }
          }(rr, or)
        } finally {
          Wr = null
        }
      }
    }
    class xd {
      constructor(rr, Wr) {
        this.acks = rr, this.handlers = Wr, this.parts = new Map
      }
      onPart(rr, Wr, or) {
        let mr = this.parts.get(rr);
        mr || (mr = [], this.parts.set(rr, mr)), mr[Wr] = or, this.acks.filePartDone(rr, Wr)
      }
      onReady(rr) {
        var Wr;
        const or = null !== (Wr = this.parts.get(rr.save)) && void 0 !== Wr ? Wr : [];
        this.parts.delete(rr.save);
        const mr = function(rr, Wr, or) {
          if (rr.length !== Wr) return null;
          let mr = 0;
          for (let Zr = 0; Zr < Wr; Zr++) {
            if (void 0 === rr[Zr]) return null;
            mr += rr[Zr].byteLength
          }
          if (mr !== or) return null;
          if (1 === Wr) return rr[0];
          const xr = new Uint8Array(or);
          let Vr = 0;
          for (const Zr of rr) xr.set(Zr, Vr), Vr += Zr.byteLength;
          return xr
        }(or, rr.parts, rr.bytes);
        this.acks.fileDone(rr.save), null === mr ? this.handlers.fileIncomplete(rr.save, rr.kind) : this.handlers.fileReady(rr.save, rr.kind, mr)
      }
      onDiscarded(rr) {
        this.parts.delete(rr)
      }
    }

    function Vd() {
      return or.e(83).then((() => or(63745)))
    }
    class Zd {
      constructor(rr) {
        var Wr;
        this.deps = rr, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: or
        } = rr;
        this.recorder = new jZ({
          client: or,
          live: () => {
            var rr;
            return !0 !== (null === (rr = this.viewer) || void 0 === rr ? void 0 : rr.inPlayback)
          },
          viewerOpen: rr.viewerOpen,
          notify: rr.notify,
          download: Wr => {
            var or;
            null === (or = rr.download) || void 0 === or || or.call(rr, Wr)
          },
          canDownload: null !== (Wr = rr.canDownload) && void 0 !== Wr ? Wr : () => !0,
          onState: rr.onRecorderState,
          onSaveState: rr.onSaveState
        }), this.parts = new xd(or, {
          fileReady: (rr, Wr, or) => {
            var mr;
            Wr === Er.rd.Edited ? null === (mr = this.viewer) || void 0 === mr || mr.saveDone(or) : this.recorder.fileReady(Wr, or)
          },
          fileIncomplete: (rr, Wr) => {
            this.saveFailed(Wr)
          }
        });
        const mr = {
          replayFailed: rr => {
            var Wr;
            null === (Wr = this.viewer) || void 0 === Wr || Wr.onFailed(rr)
          },
          replayOption: Wr => {
            var or;
            null === (or = rr.onReplayOption) || void 0 === or || or.call(rr, Wr)
          },
          replayUiEvent: Wr => {
            var or;
            null === (or = rr.onReplayUiEvent) || void 0 === or || or.call(rr, Wr)
          },
          filePart: (rr, Wr, or) => {
            this.parts.onPart(rr, Wr, or)
          },
          fileReady: rr => {
            this.parts.onReady(rr)
          },
          replayOpened: Wr => {
            var or;
            null === (or = rr.onReplayOpened) || void 0 === or || or.call(rr, Wr)
          },
          recorderEvent: rr => {
            var Wr;
            switch (rr.what) {
              case Er.id.FileDiscarded:
                this.parts.onDiscarded(rr.save);
                break;
              case Er.id.SaveFailed:
                this.saveFailed(rr.kind);
                break;
              case Er.id.SaveBusy:
                if (null !== (Wr = this.viewer) && void 0 !== Wr && Wr.savePending) {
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
        this.sink = function(rr, Wr) {
          return {
            onReplayEvent: od(rr, Wr)
          }
        }(mr, rr.buffer), this.recorderEvents = md(mr)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var rr;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (rr = this.deps.loadViewer) && void 0 !== rr ? rr : Vd)().catch((rr => {
          throw this.viewerChunk = null, rr
        })), this.viewerChunk.then((rr => (this.viewer ??= new rr.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var rr, Wr;
            null === (rr = (Wr = this.deps).onViewerChange) || void 0 === rr || rr.call(Wr)
          }
        }), this.viewer))))
      }
      activated(rr) {
        this.recorder.activated(rr)
      }
      afterFrame(rr) {
        try {
          rr > 0 && this.recorder.yn()
        } finally {
          var Wr;
          null === (Wr = this.viewer) || void 0 === Wr || Wr.afterFrame()
        }
      }
      end() {
        var rr;
        null === (rr = this.viewer) || void 0 === rr || rr.end()
      }
      saveFailed(rr) {
        var Wr;
        rr === Er.rd.Edited ? null === (Wr = this.viewer) || void 0 === Wr || Wr.saveFailed(!1) : this.recorder.failed(rr)
      }
    }
    var dd = or(41956),
      Rd = or(41967),
      gd = or(7008),
      Xd = or(42130);
    class nd {
      constructor(rr) {
        this.deps = rr, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(rr, Wr) {
        if (!this.deps.live() || 0 === rr && 0 === Wr) return;
        const or = (0, Lo.n)(0, performance.now()),
          mr = this.deps.dragScale();
        (0, Xd.k)((() => {
          (0, Lo.v)(Er.Ib.MouseDown, 0, 0, 0, or), (0, Lo.v)(Er.Ib.MouseMove, 0, rr * mr, Wr * mr, 0), (0, Lo.v)(Er.Ib.MouseUp, 0, 0, 0, or)
        }))
      }
      move(rr) {
        var Wr, or;
        this.analogue[0] = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.x) && void 0 !== Wr ? Wr : 0, this.analogue[1] = null !== (or = null === rr || void 0 === rr ? void 0 : rr.y) && void 0 !== or ? or : 0, this.send()
      }
      holdVertical(rr, Wr) {
        const or = "freeCamUp" === rr ? Nr.dc.Up : Nr.dc.Down;
        this.keys = Wr ? this.keys | or : this.keys & ~or, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const rr = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== rr && !(0, Nr.Ge)(rr, 0, this.analogue, this.keys)
      }
    }
    var Sd = or(5899),
      Ed = or(1087),
      Bd = or(906),
      Nd = or(103),
      Ud = or(11574),
      zd = or(37305),
      Dd = or(1058),
      pd = or(11417);

    function Kd() {
      const rr = mr.d.get("clientEscMenuOptions"),
        Wr = (0, Ed.s)(rr);
      return {
        mouse: (0, Nd.isMobile)() ? Wr : rr.mouseSensitivity,
        touch: Wr,
        fovPercent: (0, Ed.o)(rr)
      }
    }

    function Ld() {
      const rr = (0, Ud.e)(),
        Wr = Kd().mouse;
      return Wr > 0 ? rr / Wr : 1
    }

    function ld(rr) {
      const Wr = () => {
        rr.setSoundPrefs(mr.d.get("soundVolume"), mr.d.get("soundOnFromAd"))
      };
      let or = null;
      const xr = () => {
        const {
          showFog: Wr,
          enableLighting: xr,
          fogChunkDistance: Vr,
          chunkFadeIn: Zr
        } = mr.d.get("clientEscMenuOptions"), dr = {
          showFog: Wr,
          lighting: xr,
          fogChunks: Vr,
          chunkFade: Zr,
          cellLight: (0, Sd.j)("cellLight") ? (0, Sd.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        or && (0, Er.qe)(or) === (0, Er.qe)(dr) && or.fogChunks === Vr || (or = dr, rr.setEnvPrefs(or))
      };
      let Zr = null;
      const Rr = () => {
        const Wr = function() {
          const rr = mr.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: mr.d.get("areNametagsHidden"),
            crouchToggle: rr.crouchIsToggle,
            bhopDisabled: rr.disableBunnyHopping,
            disableBobbing: rr.disableBobbing,
            ezTowering: rr.ezTowering ? (0, Bd.d)() : null,
            ezBridging: rr.ezBridging,
            showChunkBorders: rr.showChunkBorders,
            touchWalk: !(0, pd.g)(),
            edgeGuard: rr.touchEdgeGuard,
            edgeGuardLong: (0, Dd.b)(),
            nametagCutDistance: (0, zd.g)()
          }
        }();
        (0, Vr.Ad)(Zr, Wr) || (Zr = Wr, rr.setUiPrefs(Wr))
      };
      let gr = null;
      const Xr = () => {
        const Wr = Kd();
        (0, Vr.Ad)(gr, Wr) || (gr = Wr, rr.setLookPrefs(Wr))
      };
      Wr(), xr(), Rr(), Xr();
      const nr = [(0, dr.m)("appManagerUpdated|soundVolume", Wr), (0, dr.m)("appManagerUpdated|soundOnFromAd", Wr), (0, dr.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        xr(), Rr(), Xr()
      })), (0, dr.m)(pd.d, Rr), (0, dr.m)("appManagerUpdated|enabledDebugFeatures", xr), (0, dr.m)("appManagerUpdated|areNametagsHidden", Rr), (0, dr.m)("appManagerUpdated|showDistantNametags", Rr), (0, Ed.v)(Xr)];
      return () => {
        for (const rr of nr) rr()
      }
    }
    var Qd = or(42100),
      Fd = or(42109);
    var Cd = (0, Fd.e)("lend"),
      Ad = (0, Fd.e)("starting"),
      fd = (0, Fd.e)("generation"),
      wd = (0, Fd.e)("end");
    class Od {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, wd, {
          value: kd
        }), Object.defineProperty(this, Cd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ad, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fd, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Qd.d)(this, Cd)[Cd] || (0, Qd.d)(this, Ad)[Ad]
      }
      async start(rr) {
        if (this.active) return "busy";
        const Wr = (0, Qd.d)(this, fd)[fd];
        (0, Qd.d)(this, Ad)[Ad] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Qd.d)(this, Ad)[Ad] = !1
        }
        if (Wr !== (0, Qd.d)(this, fd)[fd]) return "refused";
        const or = this.deps.beginSave();
        if (!or) return "refused";
        const mr = Number(BigInt.asUintN(32, rr)),
          xr = Number(BigInt.asUintN(32, rr >> 32n));
        let Vr = "refused";
        return this.deps.recorderCall(((rr, Wr) => {
          const Zr = or.editState,
            dr = rr.stage(Zr.length);
          0 !== dr ? (new Uint8Array(Wr.buffer, dr, Zr.length).set(Zr), rr.Xor(or.headLen, mr, xr) && (Vr = "sealing")) : Vr = "tooLarge"
        }), !0), "sealing" !== Vr ? (or.end(), Vr) : ((0, Qd.d)(this, Cd)[Cd] = or, "sealing")
      }
      beforeRecorderStep() {
        const rr = (0, Qd.d)(this, Cd)[Cd];
        if (!rr) return null;
        let Wr = -1,
          or = 0;
        if (!this.deps.recorderCall((rr => {
            Wr = rr.Sor(), Wr > 0 && (or = rr.Eor())
          }))) return (0, Qd.d)(this, wd)[wd](rr, "stopped");
        if (Wr < 0) return (0, Qd.d)(this, wd)[wd](rr, "read");
        if (0 === Wr) return null;
        const mr = rr.head(or, Wr);
        let xr = !1;
        if (mr && this.deps.recorderCall(((rr, or) => {
            const Vr = rr.stage(Wr);
            0 !== Vr && (new Uint8Array(or.buffer, Vr, Wr).set(mr), xr = !0)
          }), !0), xr) return null;
        const Vr = rr.givenUp();
        this.deps.recorderCall((rr => {
          rr.Bor()
        }));
        const Zr = (0, Qd.d)(this, wd)[wd](rr, Vr ? "givenUp" : "stopped");
        return Vr && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Zr
      }
      stop() {
        (0, Qd.d)(this, fd)[fd]++;
        const rr = (0, Qd.d)(this, Cd)[Cd];
        rr && (this.deps.recorderCall((rr => {
          rr.Bor()
        })), (0, Qd.d)(this, wd)[wd](rr, "stopped"))
      }
    }

    function kd(rr, Wr) {
      return (0, Qd.d)(this, Cd)[Cd] = null, rr.end(), Wr
    }

    function hd(rr, Wr) {
      const or = new Uint8Array(4),
        mr = new DataView(or.buffer);
      return mr.setUint8(0, rr ? 1 : 0), mr.setUint16(2, Math.max(0, Math.min(65535, Math.round(Wr))), !0), or
    }

    function cd(rr, Wr) {
      return rr > function(rr) {
        return 16777216 + 314572.8 * Math.max(0, rr)
      }(Wr) + 33554432
    }
    let bd = null;

    function Gd(rr) {
      return bd ??= async function(rr) {
        const Wr = rr.loadInFlight();
        Wr && await Wr.catch((() => {}));
        if (rr.trapped()) return "trapped";
        if (rr.busy() || !cd(rr.memoryBytes(), rr.clipSeconds())) return "pn";
        rr.unload();
        let or = !1;
        try {
          or = await rr.load()
        } catch {
          or = !1
        }
        if (!or) return rr.trapped() ? "trapped" : rr.wE() ? "wE" : "failed";
        return "recycled"
      }(rr).finally((() => {
        bd = null
      })), bd
    }
    const td = "Replay recording couldn't load, so try again.",
      ed = "Replay recording stopped working, so reload the page to record replays again.",
      Id = new Set([Er.jd.ToggleRecording, Er.jd.SaveClip]);
    var vd = (0, Fd.e)("bindings"),
      Md = (0, Fd.e)("module"),
      Jd = (0, Fd.e)("memory"),
      qd = (0, Fd.e)("trapped"),
      Hd = (0, Fd.e)("wE"),
      ud = (0, Fd.e)("recycleDue"),
      Td = (0, Fd.e)("loading"),
      Yd = (0, Fd.e)("generation"),
      sd = (0, Fd.e)("viewDrawn"),
      yd = (0, Fd.e)("clip"),
      Pd = (0, Fd.e)("session"),
      jd = (0, Fd.e)("control"),
      rR = (0, Fd.e)("deferred"),
      WR = (0, Fd.e)("coreU8"),
      oR = (0, Fd.e)("coreU32"),
      mR = (0, Fd.e)("moduleU8"),
      xR = (0, Fd.e)("edited"),
      VR = (0, Fd.e)("sendSession"),
      ZR = (0, Fd.e)("checkNotInEvents"),
      dR = (0, Fd.e)("clipping"),
      RR = (0, Fd.e)("busy"),
      gR = (0, Fd.e)("use"),
      XR = (0, Fd.e)("ensureLoaded"),
      nR = (0, Fd.e)("loadOnce"),
      SR = (0, Fd.e)("recycleAfterStep"),
      ER = (0, Fd.e)("settleRecycle"),
      BR = (0, Fd.e)("load"),
      NR = (0, Fd.e)("attach"),
      UR = (0, Fd.e)("resendHeld"),
      zR = (0, Fd.e)("recycle"),
      DR = (0, Fd.e)("send"),
      pR = (0, Fd.e)("unload"),
      KR = (0, Fd.e)("dropModule"),
      LR = (0, Fd.e)("coreBytes"),
      lR = (0, Fd.e)("coreWords"),
      QR = (0, Fd.e)("moduleBytes"),
      FR = (0, Fd.e)("loadFailed"),
      aR = (0, Fd.e)("call"),
      CR = (0, Fd.e)("guard"),
      AR = (0, Fd.e)("trapOn");
    class fR {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, AR, {
          value: jR
        }), Object.defineProperty(this, CR, {
          value: PR
        }), Object.defineProperty(this, aR, {
          value: iR
        }), Object.defineProperty(this, FR, {
          value: yR
        }), Object.defineProperty(this, QR, {
          value: sR
        }), Object.defineProperty(this, lR, {
          value: YR
        }), Object.defineProperty(this, LR, {
          value: TR
        }), Object.defineProperty(this, KR, {
          value: uR
        }), Object.defineProperty(this, pR, {
          value: HR
        }), Object.defineProperty(this, DR, {
          value: qR
        }), Object.defineProperty(this, zR, {
          value: JR
        }), Object.defineProperty(this, UR, {
          value: MR
        }), Object.defineProperty(this, NR, {
          value: vR
        }), Object.defineProperty(this, BR, {
          value: IR
        }), Object.defineProperty(this, ER, {
          value: eR
        }), Object.defineProperty(this, SR, {
          value: tR
        }), Object.defineProperty(this, nR, {
          value: GR
        }), Object.defineProperty(this, XR, {
          value: bR
        }), Object.defineProperty(this, gR, {
          value: cR
        }), Object.defineProperty(this, RR, {
          value: hR
        }), Object.defineProperty(this, dR, {
          value: kR
        }), Object.defineProperty(this, ZR, {
          value: OR
        }), Object.defineProperty(this, VR, {
          value: wR
        }), Object.defineProperty(this, vd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Md, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Hd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ud, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Td, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xR, {
          writable: !0,
          value: void 0
        }), (0, Qd.d)(this, xR)[xR] = new Od({
          ensureLoaded: () => (0, Qd.d)(this, XR)[XR](),
          recorderCall: (rr, Wr) => {
            Wr && (0, Qd.d)(this, ZR)[ZR]("an edited save's stage");
            const or = (0, Qd.d)(this, aR)[aR](((Wr, or) => (rr(Wr, or), !0)));
            return null !== or && void 0 !== or && or
          },
          beginSave: rr.beginSave,
          givenUp: rr.givenUp
        })
      }
      get active() {
        return null !== (0, Qd.d)(this, Md)[Md]
      }
      get trapped() {
        return (0, Qd.d)(this, qd)[qd]
      }
      get loading() {
        return null !== (0, Qd.d)(this, Td)[Td]
      }
      prefetch() {
        (0, Qd.d)(this, Hd)[Hd] || (0, Qd.d)(this, qd)[qd] || (0, Qd.d)(this, Md)[Md] || (0, Qd.d)(this, Td)[Td] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Qd.d)(this, sd)[sd] = !0, (0, Qd.d)(this, dR)[dR]() && (0, Qd.d)(this, gR)[gR]()
      }
      prefs(rr, Wr) {
        (0, Qd.d)(this, yd)[yd] = {
          on: rr,
          seconds: Wr
        }, (0, Qd.d)(this, DR)[DR](Er.ed.Prefs, hd(rr, Wr)), rr && (0, Qd.d)(this, sd)[sd] && (0, Qd.d)(this, gR)[gR]()
      }
      control(rr) {
        const Wr = function(rr) {
          return new Uint8Array([rr, 0, 0, 0])
        }(rr);
        if (Id.has(rr)) {
          if (!(0, Qd.d)(this, qd)[qd]) return (0, Qd.d)(this, Md)[Md] ? void(0, Qd.d)(this, DR)[DR](Er.ed.Control, Wr) : ((0, Qd.d)(this, jd)[jd] = Wr, void(0, Qd.d)(this, gR)[gR]());
          this.deps.failed(ed)
        } else(0, Qd.d)(this, Hd)[Hd] || this.deps.coreCommand(Er.ed.Control, Wr)
      }
      session(rr) {
        (0, Qd.d)(this, Pd)[Pd] = rr, (0, Qd.d)(this, VR)[VR](rr)
      }
      filePartDone(rr, Wr) {
        (0, Qd.d)(this, DR)[DR](Er.ed.FilePartDone, function(rr, Wr) {
          const or = new Uint8Array(8),
            mr = new DataView(or.buffer);
          return mr.setUint32(0, rr, !0), mr.setUint32(4, Wr, !0), or
        }(rr, Wr))
      }
      fileDone(rr) {
        return (0, Qd.d)(this, DR)[DR](Er.ed.FileDone, function(rr) {
          const Wr = new Uint8Array(4);
          return new DataView(Wr.buffer).setUint32(0, rr, !0), Wr
        }(rr)), (0, Qd.d)(this, SR)[SR]()
      }
      saveEdited(rr) {
        return (0, Qd.d)(this, ZR)[ZR]("saveEdited"), (0, Qd.d)(this, xR)[xR].start(rr)
      }
      afterFrame() {
        if (!(0, Qd.d)(this, Md)[Md]) return;
        "read" === (0, Qd.d)(this, xR)[xR].beforeRecorderStep() && (0, Qd.d)(this, SR)[SR]();
        const rr = (0, Qd.d)(this, ud)[ud];
        (0, Qd.d)(this, ud)[ud] = null;
        const Wr = (0, Qd.d)(this, Md)[Md],
          or = (0, Qd.d)(this, Jd)[Jd];
        if (!Wr || !or) return void(null === rr || void 0 === rr || rr.resolve((0, Qd.d)(this, qd)[qd] ? "trapped" : "pn"));
        const {
          core: mr
        } = this.deps, xr = mr.Jrr(2);
        let Vr, Zr, dr, Rr, gr = 0,
          Xr = 0;
        if (0 !== xr) {
          var nr, Sr;
          const rr = (0, Qd.d)(this, lR)[lR]();
          gr = null !== (nr = rr[xr >>> 2]) && void 0 !== nr ? nr : 0, Xr = null !== (Sr = rr[1 + (xr >>> 2)]) && void 0 !== Sr ? Sr : 0
        }
        try {
          if (Xr > 0) {
            const rr = Wr.feed(Xr);
            0 !== rr && (0, Qd.d)(this, QR)[QR](or).set((0, Qd.d)(this, LR)[LR]().subarray(gr, gr + Xr), rr)
          }
          Vr = Wr.step(), Zr = Wr.Dor(), dr = Wr.Kor(), Rr = Wr.Lor()
        } catch (Er) {
          if (!(0, Qd.d)(this, AR)[AR](Er)) throw null === rr || void 0 === rr || rr.resolve("pn"), Er;
          return void(null === rr || void 0 === rr || rr.resolve("trapped"))
        }
        if (Vr > 0) {
          const rr = mr.vrr(2, Vr);
          0 !== rr && (0, Qd.d)(this, LR)[LR]().set((0, Qd.d)(this, QR)[QR](or).subarray(Zr, Zr + Vr), rr)
        }
        if (dr > 0) {
          (0, Qd.d)(this, rR)[rR] = [];
          try {
            this.deps.events(new Uint8Array(or.buffer, Rr, dr), or)
          } catch (Er) {
            throw null === rr || void 0 === rr || rr.resolve("pn"), Er
          } finally {
            const rr = (0, Qd.d)(this, rR)[rR];
            (0, Qd.d)(this, rR)[rR] = null;
            for (const [Wr, or] of rr)(0, Qd.d)(this, DR)[DR](Wr, or)
          }
        }
        if (!(0, Qd.d)(this, dR)[dR]() && !(0, Qd.d)(this, RR)[RR]()) return (0, Qd.d)(this, pR)[pR](), void(null === rr || void 0 === rr || rr.resolve("pn"));
        null === rr || void 0 === rr || rr.resolve((0, Qd.d)(this, zR)[zR]())
      }
      dispose() {
        (0, Qd.d)(this, Hd)[Hd] = !0, (0, Qd.d)(this, pR)[pR]()
      }
    }

    function wR(rr) {
      (0, Qd.d)(this, DR)[DR](Er.ed.Session, function(rr) {
        const Wr = new TextEncoder,
          or = Wr.encode(rr.game).subarray(0, 65535),
          mr = Wr.encode(rr.lobby).subarray(0, 65535),
          xr = new Uint8Array(22 + or.length + 2 + mr.length),
          Vr = new DataView(xr.buffer);
        Vr.setFloat64(0, rr.unixMs, !0), Vr.setBigUint64(8, BigInt.asUintN(64, rr.session), !0), Vr.setUint8(16, rr.lobbyType);
        let Zr = 20;
        for (const dr of [or, mr]) Vr.setUint16(Zr, dr.length, !0), xr.set(dr, Zr + 2), Zr += 2 + dr.length;
        return xr
      }({
        ...rr,
        unixMs: this.deps.unixNow()
      }))
    }

    function OR(rr) {
      false
    }

    function kR() {
      var rr, Wr;
      return null !== (rr = null === (Wr = (0, Qd.d)(this, yd)[yd]) || void 0 === Wr ? void 0 : Wr.on) && void 0 !== rr && rr
    }

    function hR() {
      const rr = (0, Qd.d)(this, Md)[Md];
      let Wr = !0;
      if (rr) try {
        Wr = rr.busy()
      } catch (or) {
        if (!(0, Qd.d)(this, AR)[AR](or)) throw or
      }
      return Wr || (0, Qd.d)(this, xR)[xR].active
    }
    async function cR() {
      !(0, Qd.d)(this, Hd)[Hd] && this.deps.allowed() ? await (0, Qd.d)(this, XR)[XR]() : (0, Qd.d)(this, jd)[jd] = null
    }

    function bR() {
      return (0, Qd.d)(this, qd)[qd] || (0, Qd.d)(this, Hd)[Hd] ? Promise.resolve(!1) : (0, Qd.d)(this, Md)[Md] ? Promise.resolve(!0) : ((0, Qd.d)(this, Td)[Td] ??= (0, Qd.d)(this, nR)[nR](), (0, Qd.d)(this, Td)[Td])
    }
    async function GR() {
      let rr = !1;
      try {
        return rr = await (0, Qd.d)(this, BR)[BR](), rr
      } finally {
        rr || ((0, Qd.d)(this, jd)[jd] = null), (0, Qd.d)(this, Td)[Td] = null
      }
    }

    function tR() {
      if (!(0, Qd.d)(this, Md)[Md]) return Promise.resolve((0, Qd.d)(this, qd)[qd] ? "trapped" : "pn");
      if (!(0, Qd.d)(this, ud)[ud]) {
        let rr = () => {};
        const Wr = new Promise((Wr => {
          rr = Wr
        }));
        (0, Qd.d)(this, ud)[ud] = {
          promise: Wr,
          resolve: rr
        }
      }
      return (0, Qd.d)(this, ud)[ud].promise
    }

    function eR(rr) {
      const Wr = (0, Qd.d)(this, ud)[ud];
      (0, Qd.d)(this, ud)[ud] = null, null === Wr || void 0 === Wr || Wr.resolve(rr)
    }
    async function IR() {
      let rr = (0, Qd.d)(this, vd)[vd];
      if (!rr) {
        const Wr = (0, Qd.d)(this, Yd)[Yd];
        try {
          rr = await this.deps.load()
        } catch (or) {
          return Wr === (0, Qd.d)(this, Yd)[Yd] && await (0, Qd.d)(this, FR)[FR](or), !1
        }
        if (Wr !== (0, Qd.d)(this, Yd)[Yd]) return this.deps.unload(), !1;
        const mr = rr,
          xr = (0, Qd.d)(this, CR)[CR]((() => mr.yrr()));
        if (void 0 === xr) return !1;
        const Vr = this.deps.core.Prr();
        if (xr !== Vr) return await (0, Qd.d)(this, FR)[FR](new Error(`recorder port version ${xr}, the core's ${Vr}`)), !1;
        (0, Qd.d)(this, vd)[vd] = rr
      }
      const Wr = rr;
      try {
        if (!(0, Qd.d)(this, CR)[CR]((() => ((0, Qd.d)(this, Md)[Md] = new Wr.lor, (0, Qd.d)(this, Jd)[Jd] = Wr.Uor(), !0)))) return !1;
        (0, Qd.d)(this, UR)[UR]();
        const rr = (0, Qd.d)(this, jd)[jd];
        return (0, Qd.d)(this, jd)[jd] = null, rr && (0, Qd.d)(this, DR)[DR](Er.ed.Control, rr), (0, Qd.d)(this, NR)[NR]()
      } catch (or) {
        return (0, Qd.d)(this, pR)[pR](), await (0, Qd.d)(this, FR)[FR](or), !1
      }
    }

    function vR() {
      return this.deps.core.Mrr(0), 1 === this.deps.core.Mrr(1) || ((0, Qd.d)(this, pR)[pR](), this.deps.failed(td), !1)
    }

    function MR() {
      (0, Qd.d)(this, yd)[yd] && (0, Qd.d)(this, DR)[DR](Er.ed.Prefs, hd((0, Qd.d)(this, yd)[yd].on, (0, Qd.d)(this, yd)[yd].seconds)), (0, Qd.d)(this, Pd)[Pd] && (0, Qd.d)(this, VR)[VR]((0, Qd.d)(this, Pd)[Pd])
    }

    function JR() {
      return Gd({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var rr, Wr;
          return null !== (rr = null === (Wr = (0, Qd.d)(this, yd)[yd]) || void 0 === Wr ? void 0 : Wr.seconds) && void 0 !== rr ? rr : 0
        },
        trapped: () => (0, Qd.d)(this, qd)[qd],
        busy: () => (0, Qd.d)(this, RR)[RR](),
        loadInFlight: () => (0, Qd.d)(this, Td)[Td],
        wE: () => (0, Qd.d)(this, Hd)[Hd],
        unload: () => {
          (0, Qd.d)(this, pR)[pR]()
        },
        load: () => (0, Qd.d)(this, XR)[XR]()
      })
    }

    function qR(rr, Wr) {
      (0, Qd.d)(this, rR)[rR] ? (0, Qd.d)(this, rR)[rR].push([rr, Wr]): (0, Qd.d)(this, aR)[aR](((or, mr) => {
        const xr = or.zor(Wr.length);
        0 !== xr && (new Uint8Array(mr.buffer, xr, Wr.length).set(Wr), or.command(rr, Wr.length))
      }))
    }

    function HR() {
      (0, Qd.d)(this, Yd)[Yd]++, (0, Qd.d)(this, ER)[ER]("pn"), (0, Qd.d)(this, xR)[xR].stop(), this.deps.core.Mrr(0), (0, Qd.d)(this, KR)[KR](), (0, Qd.d)(this, qd)[qd] || ((0, Qd.d)(this, vd)[vd] = null, this.deps.unload())
    }

    function uR() {
      (0, Qd.d)(this, aR)[aR]((rr => {
        rr.free()
      })), (0, Qd.d)(this, Md)[Md] = null, (0, Qd.d)(this, Jd)[Jd] = null, (0, Qd.d)(this, mR)[mR] = null
    }

    function TR() {
      var rr;
      const Wr = this.deps.coreBuffer();
      return (null === (rr = (0, Qd.d)(this, WR)[WR]) || void 0 === rr ? void 0 : rr.buffer) !== Wr && ((0, Qd.d)(this, WR)[WR] = new Uint8Array(Wr)), (0, Qd.d)(this, WR)[WR]
    }

    function YR() {
      var rr;
      const Wr = this.deps.coreBuffer();
      return (null === (rr = (0, Qd.d)(this, oR)[oR]) || void 0 === rr ? void 0 : rr.buffer) !== Wr && ((0, Qd.d)(this, oR)[oR] = new Uint32Array(Wr, 0, Wr.byteLength >>> 2)), (0, Qd.d)(this, oR)[oR]
    }

    function sR(rr) {
      var Wr;
      const or = rr.buffer;
      return (null === (Wr = (0, Qd.d)(this, mR)[mR]) || void 0 === Wr ? void 0 : Wr.buffer) !== or && ((0, Qd.d)(this, mR)[mR] = new Uint8Array(or)), (0, Qd.d)(this, mR)[mR]
    }
    async function yR(rr) {
      await this.deps.staleOr(rr, (() => {
        this.deps.failed(td)
      }))
    }

    function iR(rr) {
      const Wr = (0, Qd.d)(this, Md)[Md],
        or = (0, Qd.d)(this, Jd)[Jd];
      if (Wr && or) return (0, Qd.d)(this, CR)[CR]((() => rr(Wr, or)))
    }

    function PR(rr) {
      if (!(0, Qd.d)(this, qd)[qd]) try {
        return rr()
      } catch (Wr) {
        if (!(0, Qd.d)(this, AR)[AR](Wr)) throw Wr;
        return
      }
    }

    function jR(rr) {
      return rr instanceof WebAssembly.RuntimeError && ((0, Qd.d)(this, qd)[qd] = !0, (0, Qd.d)(this, Md)[Md] = null, (0, Qd.d)(this, Jd)[Jd] = null, (0, Qd.d)(this, mR)[mR] = null, (0, Qd.d)(this, vd)[vd] = null, (0, Qd.d)(this, jd)[jd] = null, (0, Qd.d)(this, ER)[ER]("trapped"), this.deps.core.Mrr(0), (0, Qd.d)(this, xR)[xR].stop(), this.deps.crash(this.deps.markTrapped(rr)), this.deps.failed(ed), !0)
    }
    var rg = or(52836);
    const Wg = new Map([
      ["skyblock", () => or.e(67).then((() => or(63924)))]
    ]);

    function og(rr) {
      const Wr = Wg.get(rr);
      return Wr ? Wr().then((() => {
        const Wr = (0, rg.b)(rr);
        if (!Wr) throw new Error(`${rr}'s replay hook module registered no hook`);
        return Wr
      })) : null
    }
    class mg {
      constructor(rr) {
        this.deps = rr, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(rr) {
        if (this.pending.clear(), rr === this.game && null !== this.hook) return void(this.all = !0);
        const Wr = ++this.generation;
        this.game = rr, this.hook = null, this.all = !1;
        const or = this.deps.loadHook(rr);
        null === or || void 0 === or || or.then((rr => {
          Wr === this.generation && (this.hook = rr, this.all = !0)
        }), (rr => {
          Wr === this.generation && this.deps.onError(rr)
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
          hook: Wr
        } = this;
        if (null === Wr || !rr || !this.all && 0 === this.pending.size) return;
        const or = this.deps.cmd();
        if (null === or) return;
        const {
          api: mr
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: rr,
            count: Wr
          } = Px(mr, this.ids);
          this.ids = rr;
          for (let or = 0; or < Wr; or++) this.pending.set(rr[or], !0)
        }
        const xr = this.ids = jx(this.ids, this.pending.size);
        let Vr = 0;
        for (const gr of this.pending.keys()) xr[Vr++] = gr;
        const Zr = [],
          dr = rV(mr, xr, Vr, ((rr, Wr) => {
            null !== Wr && Zr.push({
              serverId: rr,
              info: Wr,
              spawned: !0 === this.pending.get(rr)
            })
          }));
        if (dr) {
          this.pending.clear();
          for (const {
              serverId: rr,
              info: mr,
              spawned: xr
            }
            of Zr) try {
            Wr(mr, {
              setFacingTolerance: Wr => {
                null === Wr && xr || Kx(or, rr, Wr) || this.pending.set(rr, xr)
              }
            })
          } catch (Rr) {
            this.deps.onError(Rr)
          }
        }
      }
    }
    var xg = (0, Fd.e)("bindings"),
      Vg = (0, Fd.e)("module"),
      Zg = (0, Fd.e)("memory"),
      dg = (0, Fd.e)("trapped"),
      Rg = (0, Fd.e)("generation"),
      gg = (0, Fd.e)("loading"),
      Xg = (0, Fd.e)("lend"),
      ng = (0, Fd.e)("givenUp"),
      Sg = (0, Fd.e)("afterSave"),
      Eg = (0, Fd.e)("opens"),
      Bg = (0, Fd.e)("saveAskedAt"),
      Ng = (0, Fd.e)("unload"),
      Ug = (0, Fd.e)("dropModule"),
      zg = (0, Fd.e)("loadFailed"),
      Dg = (0, Fd.e)("saveReadsBody"),
      pg = (0, Fd.e)("command"),
      Kg = (0, Fd.e)("call"),
      Lg = (0, Fd.e)("guard"),
      lg = (0, Fd.e)("trapOn");
    class Qg {
      constructor(rr) {
        this.deps = rr, Object.defineProperty(this, lg, {
          value: kg
        }), Object.defineProperty(this, Lg, {
          value: Og
        }), Object.defineProperty(this, Kg, {
          value: wg
        }), Object.defineProperty(this, pg, {
          value: fg
        }), Object.defineProperty(this, Dg, {
          get: Ag,
          set: void 0
        }), Object.defineProperty(this, zg, {
          value: Cg
        }), Object.defineProperty(this, Ug, {
          value: ag
        }), Object.defineProperty(this, Ng, {
          value: Fg
        }), Object.defineProperty(this, xg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Zg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Rg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, gg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Xg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ng, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Sg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Eg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Bg, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Qd.d)(this, Vg)[Vg] && null === (0, Qd.d)(this, Sg)[Sg]
      }
      async open(rr, Wr) {
        if ((0, Qd.d)(this, dg)[dg]) return Er.pd.ModuleTrap;
        let or = (0, Qd.d)(this, xg)[xg];
        if (!or) {
          const rr = (0, Qd.d)(this, Rg)[Rg];
          (0, Qd.d)(this, gg)[gg]++;
          try {
            or = await this.deps.load()
          } catch (xr) {
            return (0, Qd.d)(this, gg)[gg]--, rr !== (0, Qd.d)(this, Rg)[Rg] ? "stopped" : (0, Qd.d)(this, zg)[zg](xr, Wr)
          }
          if ((0, Qd.d)(this, gg)[gg]--, rr !== (0, Qd.d)(this, Rg)[Rg]) return (0, Qd.d)(this, xg)[xg] || 0 !== (0, Qd.d)(this, gg)[gg] || (0, Qd.d)(this, dg)[dg] || this.deps.unload(), "stopped";
          if ((0, Qd.d)(this, dg)[dg]) return Er.pd.ModuleTrap;
          const mr = or.yrr(),
            Vr = this.deps.core.Prr();
          if (mr !== Vr) return (0, Qd.d)(this, zg)[zg](new Error(`replay port version ${mr}, the core's ${Vr}`), Wr);
          (0, Qd.d)(this, xg)[xg] = or
        }
        if (!(0, Qd.d)(this, Vg)[Vg]) {
          const rr = or;
          if (!(0, Qd.d)(this, Lg)[Lg]((() => {
              (0, Qd.d)(this, Vg)[Vg] = new rr.Qor, (0, Qd.d)(this, Zg)[Zg] = rr.aor()
            }))) return Er.pd.ModuleTrap
        }
        let mr = !1;
        return (0, Qd.d)(this, Kg)[Kg](((Wr, or) => {
          null !== (0, Qd.d)(this, Sg)[Sg] && Wr.step(0, 0);
          const xr = Wr.stage(rr.length);
          0 !== xr && (new Uint8Array(or.buffer, xr, rr.length).set(rr), Wr.open(), (0, Qd.d)(this, ng)[ng] = (0, Qd.d)(this, Xg)[Xg], (0, Qd.d)(this, Sg)[Sg] = null, (0, Qd.d)(this, Eg)[Eg]++, mr = !0)
        })) ? mr ? "opening" : Er.pd.TooLarge : Er.pd.ModuleTrap
      }
      beforeFrame(rr) {
        const Wr = (0, Qd.d)(this, Vg)[Vg],
          or = (0, Qd.d)(this, Zg)[Zg];
        if (!Wr || !or || null !== (0, Qd.d)(this, Sg)[Sg]) return;
        const {
          core: mr
        } = this.deps, xr = mr.Yrr(rr);
        if (xr < 0) return;
        const Vr = Math.floor(xr);
        let Zr, dr;
        try {
          Zr = Wr.step(Vr, xr - Vr), dr = Wr.Dor()
        } catch (gr) {
          return void(0, Qd.d)(this, lg)[lg](gr)
        }
        const Rr = mr.vrr(1, Zr);
        if (0 === Rr) {
          const rr = (0, Qd.d)(this, Kg)[Kg]((rr => {
            rr.close()
          }));
          if (!rr) return;
          return (0, Qd.d)(this, Dg)[Dg] ? (0, Qd.d)(this, Sg)[Sg] = "drop" : (0, Qd.d)(this, Ug)[Ug](), void mr.Trr(Er.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Rr, Zr).set(new Uint8Array(or.buffer, dr, Zr))
      }
      play() {
        (0, Qd.d)(this, pg)[pg]((rr => {
          rr.play()
        }))
      }
      pause() {
        (0, Qd.d)(this, pg)[pg]((rr => {
          rr.pause()
        }))
      }
      seek(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Qd.d)(this, pg)[pg]((or => {
          or.seek(rr, Wr)
        }))
      }
      setMark(rr, Wr) {
        return (0, Qd.d)(this, pg)[pg]((or => {
          or.Cor(rr, Wr)
        }))
      }
      addKeyframe(rr, Wr) {
        return (0, Qd.d)(this, pg)[pg]((or => {
          or.Aor(rr[0], rr[1], rr[2], Wr[0], Wr[1], Wr[2])
        }))
      }
      setKeyframe(rr, Wr) {
        return (0, Qd.d)(this, pg)[pg]((or => {
          or.wor(rr, Wr)
        }))
      }
      moveKeyframe(rr, Wr) {
        return (0, Qd.d)(this, pg)[pg]((or => {
          or.Oor(rr, Wr)
        }))
      }
      deleteKeyframes(rr, Wr) {
        return (0, Qd.d)(this, pg)[pg]((or => {
          or.kor(rr, Wr)
        }))
      }
      crop(rr, Wr) {
        return null === (0, Qd.d)(this, Xg)[Xg] && (0, Qd.d)(this, pg)[pg]((or => {
          or.crop(rr, Wr)
        }))
      }
      beginSave() {
        const rr = (0, Qd.d)(this, Bg)[Bg];
        if ((0, Qd.d)(this, Bg)[Bg] = null, null !== rr && rr !== (0, Qd.d)(this, Eg)[Eg]) return null;
        let Wr = 0,
          or = null;
        if ((0, Qd.d)(this, Kg)[Kg](((rr, mr) => {
            Wr = rr.save(), 0 !== Wr && (or = new Uint8Array(mr.buffer, rr.hor(), rr.cor()).slice())
          })), 0 === Wr || !or) return null;
        const mr = {
          headLen: Wr,
          editState: or,
          givenUp: () => (0, Qd.d)(this, ng)[ng] === mr,
          head: (rr, Wr) => {
            if ((0, Qd.d)(this, Xg)[Xg] !== mr || !(0, Qd.d)(this, Dg)[Dg]) return null;
            let or = null;
            return (0, Qd.d)(this, Kg)[Kg](((mr, xr) => {
              const Vr = mr.bor();
              0 !== Vr && rr >= 0 && Wr >= 0 && rr + Wr <= Vr && (or = new Uint8Array(xr.buffer, mr.Gor() + rr, Wr))
            })), or
          },
          end: () => {
            if ((0, Qd.d)(this, Xg)[Xg] !== mr) return;
            (0, Qd.d)(this, Xg)[Xg] = null, (0, Qd.d)(this, ng)[ng] = null, (0, Qd.d)(this, Kg)[Kg]((rr => {
              rr.tor()
            }));
            const rr = (0, Qd.d)(this, Sg)[Sg];
            (0, Qd.d)(this, Sg)[Sg] = null, "unload" === rr ? (0, Qd.d)(this, Ng)[Ng]() : "drop" === rr && (0, Qd.d)(this, Ug)[Ug]()
          }
        };
        return (0, Qd.d)(this, Xg)[Xg] = mr, mr
      }
      askSave() {
        (0, Qd.d)(this, Bg)[Bg] = (0, Qd.d)(this, Eg)[Eg]
      }
      setSpeed(rr) {
        (0, Qd.d)(this, pg)[pg]((Wr => {
          Wr.vor(rr)
        }))
      }
      setCameraMode(rr) {
        (0, Qd.d)(this, pg)[pg]((Wr => {
          Wr.Mor(rr)
        }))
      }
      close() {
        (0, Qd.d)(this, pg)[pg]((rr => {
          rr.close()
        }))
      }
      stop() {
        (0, Qd.d)(this, Rg)[Rg]++, (0, Qd.d)(this, Dg)[Dg] && ((0, Qd.d)(this, Kg)[Kg]((rr => {
          rr.close()
        })), (0, Qd.d)(this, Vg)[Vg]) ? (0, Qd.d)(this, Sg)[Sg] = "unload" : (0, Qd.d)(this, Ng)[Ng]()
      }
    }

    function Fg() {
      (0, Qd.d)(this, Ug)[Ug](), (0, Qd.d)(this, dg)[dg] || ((0, Qd.d)(this, xg)[xg] = null, this.deps.unload())
    }

    function ag() {
      (0, Qd.d)(this, Kg)[Kg]((rr => {
        rr.free()
      })), (0, Qd.d)(this, Vg)[Vg] = null, (0, Qd.d)(this, Zg)[Zg] = null
    }
    async function Cg(rr, Wr) {
      return await this.deps.staleOr(rr, (() => {}), {
        beforeReload: Wr
      }) ? "reloading" : Er.pd.ModuleLoad
    }

    function Ag() {
      return null !== (0, Qd.d)(this, Xg)[Xg] && (0, Qd.d)(this, ng)[ng] !== (0, Qd.d)(this, Xg)[Xg]
    }

    function fg(rr) {
      return null === (0, Qd.d)(this, Sg)[Sg] && (0, Qd.d)(this, Kg)[Kg](rr)
    }

    function wg(rr) {
      const Wr = (0, Qd.d)(this, Vg)[Vg],
        or = (0, Qd.d)(this, Zg)[Zg];
      return !(!Wr || !or) && (0, Qd.d)(this, Lg)[Lg]((() => {
        rr(Wr, or)
      }))
    }

    function Og(rr) {
      if ((0, Qd.d)(this, dg)[dg]) return !1;
      try {
        return rr(), !0
      } catch (Wr) {
        return (0, Qd.d)(this, lg)[lg](Wr), !1
      }
    }

    function kg(rr) {
      if (!(rr instanceof WebAssembly.RuntimeError)) throw rr;
      (0, Qd.d)(this, dg)[dg] = !0, (0, Qd.d)(this, Vg)[Vg] = null, (0, Qd.d)(this, Zg)[Zg] = null, (0, Qd.d)(this, xg)[xg] = null, this.deps.crash(this.deps.markTrapped(rr)), this.deps.core.Trr(Er.pd.ModuleTrap)
    }
    var hg = or(8672),
      cg = or(42261);
    const bg = "[bloxd-wasm-client]";
    const Gg = String(PZ);

    function tg(rr) {
      return null === rr || rr === Gg ? void 0 : rr
    }

    function eg(rr) {
      var Wr, or, mr, xr, Vr, Zr, Rr;
      switch (rr.what) {
        case Er.wd.FlyingText: {
          let Wr;
          try {
            Wr = JSON.parse(rr.contentJson)
          } catch (gr) {
            return void console.warn(`${bg} a replay's flying text isn't JSON`, gr)
          }
          dr.l.Un("forceFlyingMiddleMessage", {
            content: Wr,
            JW: rr.JW,
            angle: rr.angle,
            qW: rr.qW
          });
          break
        }
        case Er.wd.PlayerKilled:
          (0, cg.c)({
            kind: "killed",
            body: {
              deadEId: null !== (Wr = tg(rr.dead)) && void 0 !== Wr ? Wr : "",
              killerEId: tg(rr.killer),
              withItem: null !== (or = rr.withItem) && void 0 !== or ? or : "",
              killstreak: rr.killstreak
            }
          });
          break;
        case Er.wd.Killfeed:
          (0, cg.c)({
            kind: "custom",
            body: {
              killer: {
                eId: tg(rr.killerId),
                name: null !== (mr = rr.killerName) && void 0 !== mr ? mr : void 0,
                colour: null !== (xr = rr.killerColour) && void 0 !== xr ? xr : void 0
              },
              victim: {
                eId: tg(rr.victimId),
                name: null !== (Vr = rr.victimName) && void 0 !== Vr ? Vr : void 0,
                colour: null !== (Zr = rr.victimColour) && void 0 !== Zr ? Zr : void 0
              },
              withItem: null !== (Rr = rr.withItem) && void 0 !== Rr ? Rr : ""
            }
          })
      }
    }
    const Ig = "[bloxd-wasm-client]";

    function vg(rr) {
      if (void 0 === rr || null === rr || "" === rr) return null;
      const Wr = Number(rr);
      return Number.isInteger(Wr) && Wr > PZ && Wr <= 2147483647 ? Wr : null
    }

    function Mg(rr) {
      return {
        id: vg(rr.eId),
        name: "string" === typeof rr.name ? rr.name : null,
        colour: "string" === typeof rr.colour ? rr.colour : null
      }
    }

    function Jg(rr) {
      const Wr = (0, Rd.m)(ZV.tc.PlayerKilled, (Wr => {
          var or, mr;
          const xr = (0, dd.h)(Wr);
          if (!(0, dd.b)(xr)) return;
          const {
            deadEId: Vr,
            killerEId: Zr,
            withItem: dr,
            killstreak: Rr
          } = xr;
          rr.recordPlayerKilled(null !== (or = vg(Vr)) && void 0 !== or ? or : PZ, null !== (mr = vg(Zr)) && void 0 !== mr ? mr : PZ, "number" === typeof Rr ? Rr : 0, "string" === typeof dr ? dr : "")
        })),
        or = (0, Rd.m)(ZV.tc.CustomKillfeed, (Wr => {
          const or = (0, dd.h)(Wr);
          if (!(0, dd.b)(or) || !(0, dd.b)(or.killer) || !(0, dd.b)(or.victim)) return;
          const {
            killer: mr,
            victim: xr,
            withItem: Vr
          } = or;
          rr.recordKillfeed(Mg(mr), Mg(xr), "string" === typeof Vr ? Vr : null)
        }));
      return () => {
        Wr(), or()
      }
    }

    function qg(rr) {
      let Wr = null;
      const or = () => {
        const {
          enableClipping: or,
          clipDurationSeconds: xr
        } = mr.d.get("clientEscMenuOptions"), Vr = `${or}:${xr}`;
        Vr !== Wr && (Wr = Vr, rr.recorder.setPrefs(or, xr))
      };
      return or(), (0, dr.m)("appManagerUpdated|clientEscMenuOptions", or)
    }
    const Hg = "replayModule",
      ug = "recorderModule",
      Tg = 64 << 20;

    function Yg(rr, Wr, or) {
      return function() {
        return rr.isStopped ? or : Wr(...arguments)
      }
    }
    const sg = {
      open: () => Promise.reject(new Error(JZ.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function yg() {
      return or.e(89).then((() => or(63904)))
    }

    function ig(rr) {
      (0, JZ.g)({
        text: rr,
        type: "Error"
      })
    }
    class Pg {
      constructor(rr) {
        this.deps = rr, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Wr,
          api: mr,
          core: xr
        } = rr, Zr = () => rr.memory().buffer, dr = () => Wr.isStopped ? null : Wr.rings.cmd, Rr = Yg(Wr, ((rr, Wr) => xr.vrr(rr, Wr)), 0), gr = () => xr.Prr();
        let Xr = null;
        this.replay = new Qg({
          core: {
            Yrr: Yg(Wr, (rr => xr.Yrr(rr)), -1),
            vrr: Rr,
            Prr: gr,
            Trr: Yg(Wr, (rr => {
              xr.Trr(rr)
            }), void 0)
          },
          coreBuffer: Zr,
          load: async () => (Xr = await or.e(90).then((() => or(63913))), Xr.loadReplayModule()),
          unload: () => {
            var rr;
            null === (rr = Xr) || void 0 === rr || rr.unloadReplayModule()
          },
          markTrapped: rr => Xr ? Xr.markReplayTrapped(rr) : new Error(String(rr)),
          staleOr: (Wr, or, mr) => rr.staleOr(Hg, Wr, or, mr),
          crash: Wr => {
            rr.reportFault(Hg, Wr)
          }
        });
        let nr = null;
        this.recorder = new fR({
          core: {
            Mrr: Yg(Wr, (rr => xr.Mrr(rr)), 0),
            Jrr: Yg(Wr, (rr => xr.Jrr(rr)), 0),
            vrr: Rr,
            Prr: gr
          },
          coreCommand: (rr, Wr) => {
            var or, mr;
            return null !== (or = null === (mr = dr()) || void 0 === mr ? void 0 : mr.writeCmd(rr, 0, Wr)) && void 0 !== or && or
          },
          coreBuffer: Zr,
          load: async () => (nr = await yg(), nr.loadRecorderModule()),
          prefetch: () => {
            yg().then((rr => rr.prefetchRecorderModule())).catch((rr => {
              console.warn(`${Ig} the recorder module didn't prefetch, so a save loads it:`, rr)
            }))
          },
          unload: () => {
            var rr;
            null === (rr = nr) || void 0 === rr || rr.unloadRecorderModule()
          },
          markTrapped: rr => nr ? nr.markRecorderTrapped(rr) : new Error(String(rr)),
          memoryBytes: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = nr) || void 0 === Wr ? void 0 : Wr.recorderMemoryBytes()) && void 0 !== rr ? rr : 0
          },
          staleOr: (Wr, or) => rr.staleOr(ug, Wr, or),
          crash: Wr => {
            rr.reportFault(ug, Wr)
          },
          allowed: () => !0 === rr.options.get("canRecordReplays"),
          failed: rr => {
            this.runtime.recorder.stopped(), ig(rr)
          },
          events: (rr, Wr) => {
            this.runtime.recorderEvents(rr, Wr)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: ig,
          unixNow: () => Date.now()
        });
        const Sr = new iZ({
          core: {
            EWr: Yg(Wr, (rr => xr.EWr(rr)), 0),
            Hrr: Yg(Wr, (() => {
              xr.Hrr()
            }), void 0),
            gE: Yg(Wr, (() => xr.gE()), 0),
            srr: Yg(Wr, (() => xr.srr()), 0)
          },
          buffer: Zr,
          apiView: () => mr.apiView,
          cmd: dr,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new mg({
          api: mr,
          cmd: dr,
          loadHook: og,
          onError: rr => {
            console.warn(`${Ig} the recorded game's replay hooks:`, rr)
          }
        });
        const Er = new Zd({
          client: Sr,
          buffer: Zr,
          setHoldDraws: rr => {
            Wr.setHoldDraws(rr)
          },
          notify: JZ.g,
          onRecorderState: () => {
            var rr;
            null === (rr = (0, HZ.e)()) || void 0 === rr || rr.recorderChanged()
          },
          onViewerChange: () => {
            var rr;
            null === (rr = (0, HZ.e)()) || void 0 === rr || rr.viewerChanged()
          },
          onReplayOption: Wr => {
            ! function(rr, Wr) {
              var or, mr;
              const xr = ZV.wb[Wr.key];
              if (void 0 === xr) return;
              let Vr = null !== (or = Wr.value) && void 0 !== or ? or : JSON.parse(JSON.stringify(null !== (mr = hg.e[xr]) && void 0 !== mr ? mr : null));
              if (null !== Wr.value && Wr.key < ZV.Vb.Environment && "string" === typeof Vr) try {
                Vr = JSON.parse(Vr)
              } catch (Zr) {
                return void console.warn(`${bg} a replay's ${xr} isn't JSON`, Zr)
              }
              rr.applyNewClientOptions({
                [xr]: Vr
              })
            }(rr.options, Wr)
          },
          onReplayUiEvent: eg,
          onReplayOpened: Wr => {
            this.entityHooks.opened((0, Vr.Zb)(Wr)), rr.replayShaderPack(Wr)
          },
          meshPending: () => {
            var rr, or;
            return null !== (rr = null === (or = Wr.lastHeader) || void 0 === or ? void 0 : or.renderPending) && void 0 !== rr ? rr : 0
          },
          viewerOpen: qZ.d,
          download: rr => {
            (0, vZ.i)(rr)
          },
          canDownload: vZ.f
        });
        this.runtime = Er, mr.replay = Er.sink, (0, HZ.p)(Er);
        const Br = new nd({
          live: () => {
            var rr;
            return !Wr.isStopped && !0 === (null === (rr = Er.currentViewer) || void 0 === rr ? void 0 : rr.inPlayback)
          },
          cmd: dr,
          dragScale: Ld
        });
        this.freecam = Br, (0, HZ.o)(Br), this.recordedOptions = function(rr, Wr) {
          const or = ZV.wb,
            mr = or.map(((or, mr) => Wr.subscribe(or, (Wr => {
              rr.setOption(mr, Wr)
            }))));
          return {
            sendAll() {
              rr.setAllOptions(or.map((rr => Wr.get(rr))))
            },
            stop() {
              for (const rr of mr) rr()
            }
          }
        }(Er.recorder, rr.options), this.stops = [(0, UV.r)((rr => {
          Br.flush();
          try {
            this.replay.beforeFrame(rr)
          } catch (Wr) {
            this.deps.reportFault("replayFrame", Wr)
          }
        })), (0, UV.G)(((rr, Wr) => {
          try {
            this.recorder.afterFrame(), Wr && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (or) {
            this.deps.reportFault("recorderFrame", or)
          }
          try {
            Er.afterFrame(rr)
          } catch (or) {
            this.deps.reportFault("replayRuntime", or)
          }
        })), qg(Er), () => {
          this.recordedOptions.stop()
        }, Jg(Er.recorder), (0, gd.j)((rr => {
          let {
            action: Wr,
            down: or
          } = rr;
          var mr;
          or && (null === (mr = (0, HZ.e)()) || void 0 === mr || mr.keyDown(Wr))
        }))];
        const Nr = () => {
          const rr = Er.currentViewer;
          return !0 === (null === rr || void 0 === rr ? void 0 : rr.isOpen) ? rr : null
        };
        (0, MZ.d)({
          open: (rr, Wr) => this.open(rr, Wr),
          replayKey: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Nr()) || void 0 === Wr ? void 0 : Wr.id) && void 0 !== rr ? rr : null
          },
          maxBytes: Tg,
          saveRefusal: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Nr()) || void 0 === Wr ? void 0 : Wr.saveRefusal) && void 0 !== rr ? rr : null
          },
          encode: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Nr()) || void 0 === Wr ? void 0 : Wr.save()) && void 0 !== rr ? rr : Promise.resolve(null)
          },
          fileHandle: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Er.currentViewer) || void 0 === Wr ? void 0 : Wr.fileHandle) && void 0 !== rr ? rr : null
          },
          markSaved: (rr, Wr) => {
            var or;
            null === (or = Er.currentViewer) || void 0 === or || or.markSaved(rr, Wr)
          }
        })
      }
      netEvent(rr) {
        if ("connection" === rr.type)
          if (rr.phase === Er.H.Activated) {
            this.activeConn = rr.conn;
            const Wr = this.deps.sessionInfo(rr.conn);
            null !== Wr && (this.runtime.activated({
              lobbyType: (0, fr.m)(Wr.lobbyName),
              gameNameWithVariation: Wr.gameNameWithVariation,
              lobbyName: Wr.lobbyName
            }), this.recordedOptions.sendAll())
          } else rr.phase !== Er.H.Left && rr.phase !== Er.H.Closed || rr.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const rr of this.stops) rr();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, HZ.i)() === this.runtime && (0, HZ.p)(null), (0, HZ.h)() === this.freecam && (0, HZ.o)(null), (0, MZ.d)(sg), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(rr, Wr) {
        const {
          running: or
        } = this.deps;
        if (or.isStopped) throw new Error(JZ.c.coreStopped.text);
        if (rr.byteLength > Tg) throw new Error(JZ.c.cantOpen.text);
        let mr;
        try {
          mr = await async function(rr) {
            const Wr = await rr.loadViewer();
            return Wr.inPlayback || (0, UV.N)().leaveGame(null), Wr
          }(this.runtime)
        } catch (xr) {
          throw console.warn(`${Ig} the replay viewer didn't load`, xr), new Error(JZ.c.viewerLoadFailed.text)
        }
        if (or.isStopped) throw new Error(JZ.c.coreStopped.text);
        await mr.open(rr, Wr)
      }
    }
    var jg = or(39607),
      rX = or(39682),
      WX = or(42157),
      oX = or(42208),
      mX = or(3050);
    const xX = [1e3, 3e3, 9e3];
    class VX {
      constructor(rr) {
        this.host = rr, this.sets = new Map, this.table = [], this.generation = 0, this.wE = !1
      }
      onEvent(rr) {
        const Wr = function(rr) {
          if (rr.byteLength !== Er.Ed) return null;
          const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
          return {
            want: Wr.getUint16(0, !0),
            release: Wr.getUint16(2, !0)
          }
        }(rr);
        Wr && !this.wE && (Wr.release !== Er.Id && this.release(Wr.release), Wr.want !== Er.Id && this.want(Wr.want))
      }
      reset(rr) {
        if (!this.wE) {
          for (const [rr, Wr] of this.sets) "ready" === Wr.state && this.releaseAll(Wr.distinct), this.sets.delete(rr);
          this.table = rr, this.generation++
        }
      }
      dispose() {
        if (this.wE) return;
        this.wE = !0, this.generation++, this.table = [];
        const rr = [...this.sets.values()];
        this.sets.clear();
        let Wr = null;
        for (const mr of rr)
          for (const rr of "ready" === mr.state ? mr.distinct : []) try {
            this.host.q_(rr)
          } catch (or) {
            Wr ??= {
              error: or
            }
          }
        if (Wr) throw Wr.error
      }
      isReady(rr) {
        var Wr;
        return "ready" === (null === (Wr = this.sets.get(rr)) || void 0 === Wr ? void 0 : Wr.state)
      }
      want(rr) {
        const Wr = this.sets.get(rr);
        if ("loading" === (null === Wr || void 0 === Wr ? void 0 : Wr.state)) return Wr.wanted = !0, void this.capAnswer(rr, Wr);
        if ("ready" === (null === Wr || void 0 === Wr ? void 0 : Wr.state)) return void this.host.sendReady(dX(rr, Wr.images, Wr.size));
        const or = this.table[rr];
        if (!or || 1 !== or.urls.length && or.urls.length !== ZV.oc.CubeFaces) return this.host.sendReady(RX(rr)), void this.host.onLoadFailed(rr, "", new Error(`no image set ${rr}`));
        const mr = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(rr, mr), this.load(rr, or, mr, this.generation, 0), this.capAnswer(rr, mr)
      }
      capAnswer(rr, Wr) {
        this.host.wait(4e3, (() => {
          this.sets.get(rr) === Wr && Wr.wanted && this.host.sendReady(RX(rr))
        }))
      }
      load(rr, Wr, or, mr, xr) {
        const Vr = [...new Set(Wr.urls)];
        Promise.allSettled(Vr.map((rr => this.host.loadImage(rr, Wr.orientation)))).then((Zr => {
          const dr = Zr.flatMap((rr => "fulfilled" === rr.status ? [rr.value] : [])),
            Rr = mr === this.generation && this.sets.get(rr) === or,
            gr = Zr.findIndex((rr => "rejected" === rr.status));
          if (!Rr || !or.wanted) return this.wE ? void this.releaseAfterDispose(dr.map(ZX)) : (this.releaseAll(dr.map(ZX)), void(Rr && this.sets.delete(rr)));
          gr < 0 ? this.loaded(rr, Wr, Vr, dr) : (this.releaseAll(dr.map(ZX)), this.host.sendReady(RX(rr)), xr < xX.length ? this.host.wait(xX[xr], (() => {
            mr === this.generation && this.sets.get(rr) === or && (or.wanted ? this.load(rr, Wr, or, mr, xr + 1) : this.sets.delete(rr))
          })) : (this.sets.delete(rr), this.host.onLoadFailed(rr, Vr[gr], Zr[gr].reason)))
        }))
      }
      loaded(rr, Wr, or, mr) {
        const [xr] = mr, Vr = [xr.width, xr.height], Zr = mr.every((rr => rr.width === Vr[0] && rr.height === Vr[1])), dr = Wr.urls.length === ZV.oc.CubeFaces;
        if (!Zr || Vr[0] <= 0 || Vr[1] <= 0 || Vr[0] > 65535 || Vr[1] > 65535 || dr && Vr[0] !== Vr[1]) {
          this.releaseAll(mr.map(ZX)), this.sets.delete(rr), this.host.sendReady(RX(rr));
          const or = mr.map((rr => `${rr.width}x${rr.height}`));
          return void this.host.onLoadFailed(rr, Wr.urls[0], new Error(`set ${rr}'s images can't make its texture: ${or.join(", ")}`))
        }
        const Rr = Wr.urls.map((rr => mr[or.indexOf(rr)].id)),
          gr = mr.map(ZX);
        this.sets.set(rr, {
          state: "ready",
          images: Rr,
          distinct: gr,
          size: Vr
        }), this.host.sendReady(dX(rr, Rr, Vr))
      }
      release(rr) {
        const Wr = this.sets.get(rr);
        "loading" === (null === Wr || void 0 === Wr ? void 0 : Wr.state) ? Wr.wanted = !1: "ready" === (null === Wr || void 0 === Wr ? void 0 : Wr.state) && (this.releaseAll(Wr.distinct), this.sets.delete(rr))
      }
      releaseAll(rr) {
        for (const Wr of rr) this.host.q_(Wr)
      }
      releaseAfterDispose(rr) {
        for (const Wr of rr) try {
          this.host.q_(Wr)
        } catch {}
      }
    }

    function ZX(rr) {
      return rr.id
    }

    function dX(rr, Wr, or) {
      const mr = new Uint8Array(ZV.oc.SkyImagesReadyBytes),
        xr = new DataView(mr.buffer);
      return xr.setUint16(0, rr, !0), xr.setUint16(2, Wr.length, !0), xr.setUint16(4, or[0], !0), xr.setUint16(6, or[1], !0), Wr.slice(0, ZV.oc.CubeFaces).forEach(((rr, Wr) => {
        xr.setUint32(8 + 4 * Wr, rr, !0)
      })), mr
    }

    function RX(rr) {
      const Wr = new Uint8Array(ZV.oc.SkyImagesReadyBytes),
        or = new DataView(Wr.buffer);
      return or.setUint16(0, rr, !0), or.setUint16(2, ZV.oc.Failed, !0), Wr
    }
    let gX = Promise.resolve();
    async function XX(rr, Wr) {
      let or;
      try {
        or = await (0, mX.G)(rr)
      } catch (Vr) {
        throw new WX.b("fetch", rr, {
          cause: Vr
        })
      }
      const mr = gX.then((() => async function(rr, Wr) {
        const or = new Blob([rr.slice()]);
        let mr = await createImageBitmap(or, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Wr
        });
        const xr = 1024 / Math.max(mr.width, mr.height);
        if (xr < 1) {
          const rr = mr;
          try {
            mr = await createImageBitmap(rr, {
              resizeWidth: Math.max(1, Math.round(rr.width * xr)),
              resizeHeight: Math.max(1, Math.round(rr.height * xr)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            rr.close()
          }
        }
        return mr
      }(or, Wr)));
      let xr;
      gX = mr.catch((() => {}));
      try {
        xr = await mr
      } catch (Vr) {
        throw new WX.b("decode", rr, {
          cause: Vr
        })
      }
      return {
        id: (0, WX.p)(xr),
        width: xr.width,
        height: xr.height
      }
    }
    var nX = or(2670),
      SX = or(37065),
      EX = (or(922), or(5294));
    const BX = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function NX(rr) {
      return rr.map((rr => rr.replace(BX, "/textures/skyBoxes/$1/1024/$2")))
    }
    const UX = nX.e.length,
      zX = new Set([...nX.e, "earth"]);

    function DX(rr) {
      const Wr = [],
        or = [],
        mr = (rr, mr) => {
          if ("custom" === mr.type) {
            or.push({
              id: rr,
              kind: ZV.oc.KindCustom,
              set: Wr.length,
              earth: null
            });
            const xr = [mr.px, mr.py, mr.pz, mr.nx, mr.ny, mr.nz];
            Wr.push({
              urls: NX(xr),
              orientation: "none"
            })
          } else or.push({
            id: rr,
            kind: ZV.oc.KindEarth,
            set: 0,
            earth: mr
          })
        };
      nX.e.forEach(((Wr, or) => {
        var xr;
        mr(or, null !== (xr = pX(rr[Wr])) && void 0 !== xr ? xr : SX.m[Wr])
      }));
      const xr = pX(rr.earth);
      "earth" === (null === xr || void 0 === xr ? void 0 : xr.type) && mr(UX, xr);
      const Vr = new TextEncoder,
        Zr = [],
        dr = [];
      for (const [Er, Br] of Object.entries(rr)) {
        const rr = zX.has(Er) ? null : pX(Br);
        if (null === rr) continue;
        const Wr = Vr.encode(Er);
        Wr.length > 255 ? dr.push(`Ignoring texture pack skybox ${Er}, whose name is over 255 bytes`) : Zr.length === ZV.oc.MaxAdded ? dr.push(`Ignoring texture pack skybox ${Er}, past the ${ZV.oc.MaxAdded} skies a pack can add`) : (Zr.push(Wr), mr(ZV.oc.AddedId, rr))
      }
      const Rr = Wr.length;
      Wr.push({
        urls: SX.f.map((rr => SX.j + rr)),
        orientation: "none"
      }), Wr.push({
        urls: [SX.l],
        orientation: "flipY"
      }), Wr.push({
        urls: [SX.b],
        orientation: "flipY"
      });
      const gr = ZV.oc.SkyTableHeaderBytes + or.length * ZV.oc.SkyTableEntryBytes,
        Xr = new Uint8Array(gr + Zr.reduce(((rr, Wr) => rr + 1 + Wr.length), 0)),
        nr = new DataView(Xr.buffer);
      nr.setUint16(0, Rr, !0), nr.setUint16(2, Rr + 1, !0), nr.setUint16(4, Rr + 2, !0), nr.setUint16(6, or.length, !0), or.forEach(((rr, Wr) => {
        const or = ZV.oc.SkyTableHeaderBytes + Wr * ZV.oc.SkyTableEntryBytes;
        nr.setUint16(or, rr.id, !0), nr.setUint8(or + 2, rr.kind);
        const mr = or + 4;
        rr.earth ? function(rr, Wr, or) {
          const mr = rr;
          let xr = 0,
            Vr = 0;
          for (const [Zr, dr] of KX) {
            const rr = mr[Zr];
            "number" === typeof rr && Number.isFinite(rr) && (Wr.setFloat32(or + 4 * dr, rr, !0), xr |= 1 << dr)
          }
          for (const [Zr, dr, Rr] of LX) {
            const rr = mr[Zr];
            Array.isArray(rr) && 3 === rr.length && rr.every((rr => "number" === typeof rr && Number.isFinite(rr))) && (rr.forEach(((rr, mr) => {
              Wr.setFloat32(or + Rr + 4 * mr, rr, !0)
            })), xr |= dr)
          }
          lX.forEach(((rr, Vr) => {
            let [Zr, dr] = rr;
            const Rr = mr[Zr];
            "number" === typeof Rr && Number.isFinite(Rr) && (Wr.setFloat32(or + ZV.t.CameraOffsetAt + 4 * Vr, Rr, !0), xr |= dr)
          }));
          for (const [Zr, dr] of QX) {
            const rr = mr[Zr];
            null !== rr && void 0 !== rr && (xr |= dr, rr && (Vr |= dr >>> 14))
          }
          Wr.setUint32(or + ZV.t.PresentAt, xr, !0), Wr.setUint8(or + ZV.t.FlagsAt, Vr)
        }(rr.earth, nr, mr) : nr.setUint16(mr, rr.set, !0)
      }));
      let Sr = gr;
      for (const Er of Zr) Xr[Sr] = Er.length, Xr.set(Er, Sr + 1), Sr += 1 + Er.length;
      return {
        payload: Xr,
        sets: Wr,
        leftOut: dr
      }
    }

    function pX(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Wr = rr;
      if ("earth" === Wr.type) return rr;
      return "custom" === Wr.type && ["px", "py", "pz", "nx", "ny", "nz"].every((rr => {
        const or = Wr[rr];
        return "string" === typeof or && or.length > 0
      })) ? rr : null
    }
    const KX = [
        ["inclination", ZV.t.Inclination],
        ["turbidity", ZV.t.Turbidity],
        ["luminance", ZV.t.Luminance],
        ["rayleigh", ZV.t.Rayleigh],
        ["mieCoefficient", ZV.t.MieCoefficient],
        ["mieDirectionalG", ZV.t.MieDirectionalG],
        ["QS", ZV.t.Distance],
        ["azimuth", ZV.t.Azimuth]
      ],
      LX = [
        ["sunPosition", ZV.t.SunPosition, ZV.t.SunPositionAt],
        ["up", ZV.t.Up, ZV.t.UpAt],
        ["vertexTint", ZV.t.VertexTint, ZV.t.VertexTintAt]
      ],
      lX = [
        ["xCameraOffset", ZV.t.CameraOffsetX],
        ["yCameraOffset", ZV.t.CameraOffsetY],
        ["zCameraOffset", ZV.t.CameraOffsetZ]
      ],
      QX = [
        ["useSunPosition", ZV.t.UseSunPosition],
        ["dithering", ZV.t.Dithering],
        ["infiniteDistance", ZV.t.InfiniteDistance]
      ];

    function FX(rr, Wr, or) {
      const mr = new CX({
        writeCmd: rr,
        warn: Wr,
        followPack: aX(or, Wr)
      });
      return mr.start(), mr
    }

    function aX(rr, Wr) {
      return or => {
        let mr = () => {};
        const xr = rr((rr => {
          mr(), mr = () => {}, null !== rr ? mr = rr.subscribe((rr => {
            or(function(rr, Wr, or) {
              if ("object" !== typeof rr || null === rr) return null;
              const mr = rr.skyBoxes;
              if ("object" !== typeof mr || null === mr) return null;
              if ("player" === Wr) return mr;
              return Object.fromEntries(Object.entries(mr).filter((rr => {
                let [Wr, mr] = rr;
                return !! function(rr) {
                  if ("object" !== typeof rr || null === rr) return !1;
                  return "earth" === rr.type || Object.entries(rr).every((rr => {
                    let [Wr, or] = rr;
                    return "type" === Wr || ("" === (mr = or) || null !== function(rr) {
                      var Wr, or, mr;
                      return "string" !== typeof rr ? null : null !== (Wr = null === (or = AX.exec(rr)) || void 0 === or || null === (mr = or.groups) || void 0 === mr ? void 0 : mr.base64) && void 0 !== Wr ? Wr : null
                    }(mr));
                    var mr
                  }))
                }(mr) || (or(`Ignoring texture pack skybox ${Wr}, whose faces are not all data URLs`, null), !1)
              })))
            }(rr.pack, null === rr.gameSource ? "player" : "customGame", Wr))
          })) : or(null)
        }));
        return () => {
          xr(), mr()
        }
      }
    }
    class CX {
      constructor(rr) {
        var Wr, or, mr;
        this.host = rr, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.wE = !1, this.wait = null !== (Wr = rr.wait) && void 0 !== Wr ? Wr : (rr, Wr) => {
          setTimeout(Wr, rr)
        }, this.loader = new VX({
          loadImage: null !== (or = rr.loadImage) && void 0 !== or ? or : XX,
          q_: null !== (mr = rr.q_) && void 0 !== mr ? mr : WX.w,
          sendReady: rr => {
            this.queue.push({
              kind: ZV.oc.SkyImagesReady,
              payload: rr
            })
          },
          onLoadFailed: (Wr, or, mr) => {
            rr.warn(`sky image set ${Wr} (${or}) didn't load: the last sky stays`, mr)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(oX.b, (() => {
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
        this.wE = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(rr) {
        if (this.wE) return;
        const Wr = DX(rr);
        if (!(this.written && (or = this.written, mr = Wr, or.payload.length === mr.payload.length && or.payload.every(((rr, Wr) => rr === mr.payload[Wr])) && or.sets.length === mr.sets.length && or.sets.every(((rr, Wr) => {
            const or = mr.sets[Wr];
            return rr.orientation === or.orientation && rr.urls.length === or.urls.length && rr.urls.every(((rr, Wr) => rr === or.urls[Wr]))
          }))))) {
          var or, mr;
          for (const rr of Wr.leftOut) this.host.warn(rr, null);
          this.written = Wr, this.loader.reset(Wr.sets), this.queue = this.queue.filter((rr => rr.kind !== ZV.oc.SkyImagesReady)), this.queue.push({
            kind: ZV.oc.SkyTable,
            payload: Wr.payload
          })
        }
      }
    }
    const AX = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var fX = or(3649),
      wX = or(3647),
      OX = or(912),
      kX = or(845),
      hX = or(5238),
      cX = or(5249),
      bX = or(896),
      GX = or(899),
      tX = or(5289),
      eX = or(5315),
      IX = or(5327),
      vX = or(5423),
      MX = or(742),
      JX = or(5418),
      qX = or(5411),
      HX = or(958),
      uX = or(5189),
      TX = or(39964),
      YX = or(1595);
    class sX {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Rd.m)(kV.Q, (rr => {
          this.onReply((0, dd.d)(kV.Q, rr), performance.now())
        }))
      }
      onFrame(rr, Wr) {
        null === this.id ? this.id = rr : rr !== this.id && (this.id = rr, this.sentMs = document.hidden ? null : Wr)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(rr, Wr) {
        rr === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Wr - this.sentMs), (0, YX.i)(this.roundTripMs, Wr), this.sentMs = null)
      }
      take() {
        const rr = this.roundTripMs;
        return this.roundTripMs = null, rr
      }
      stop() {
        this.stopReplies()
      }
    }
    class yX {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(rr, Wr, or, mr) {
        const xr = rr - this.sampled >>> 0,
          Vr = Wr - this.timed >>> 0,
          Zr = or - this.frameUs >>> 0,
          dr = this.primed;
        return this.sampled = rr, this.timed = Wr, this.frameUs = or, this.primed = !0, !(!dr || xr > 64 || Vr > 64) && (mr && Zr <= 1e6 * Vr && (this.windowTimed += Vr, this.windowUs += Zr), mr && xr > 0)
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
    const iX = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class PX {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(rr, Wr) {
        const or = Math.min(4096, this.count + Wr);
        this.samples.fill(rr, this.count, or), this.count = or
      }
      clear() {
        this.count = 0
      }
      take() {
        const rr = this.count;
        if (this.count = 0, rr < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const Wr = this.samples.subarray(0, rr).sort(),
          or = or => Wr[Math.min(rr - 1, Math.floor(or * rr))];
        return {
          lagP50Ms: or(.5),
          lagP90Ms: or(.9)
        }
      }
    }
    class jX {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(rr) {
        "held" === rr ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const rr = this.held + this.drawn,
          Wr = rr >= 60 ? this.held / rr : null;
        return this.clear(), Wr
      }
    }
    class rn {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new PX, this.frames = new jX
      }
      onFrame(rr, Wr, or) {
        const mr = rr.headerWord(ZV.H.Pacing),
          xr = rr.headerWord(ZV.H.PacingLagUs),
          Vr = (mr >>> ZV.ab.LagsShift) - (this.word >>> ZV.ab.LagsShift) & ZV.ab.CountMask,
          Zr = Vr > 0 ? (xr - this.lagUs >>> 0) / Vr / 1e3 : 0,
          dr = this.primed && Vr <= 64 && Zr <= 6e4;
        this.word = mr, this.lagUs = xr, this.primed = !0, Wr && this.atDefault() && (dr && Vr > 0 && this.lags.add(Zr, Vr), "paced" === or ? this.frames.add("held") : "drawn" === or && this.frames.add("drawn"))
      }
      onPeekHeld(rr) {
        rr && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & ZV.ab.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(rr) {
        return rr ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), iX)
      }
    }
    var Wn = or(5278),
      mn = or(37302),
      xn = or(42093),
      Vn = or(37293),
      Zn = or(5253),
      dn = or(5299);
    const Rn = {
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

    function gn(rr) {
      return new Xn(rr)
    }
    class Xn {
      constructor(rr) {
        this.shell = rr, this.tracker = new cX.e, this.gpu = new yX, this.pacing = new rn, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new sX, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Wn.e(this.tracker, ((rr, Wr, or, mr) => {
          this.shell.mainStalled(rr, Wr, or, mr)
        }), (rr => this.shell.JG(rr))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, mn.c)(rr.backend, rr.canvas, rr.adapterVendor), this.tracker.start((() => !rr.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Zn.b)("wasm", (() => {
          const {
            n: Wr,
            sampleCount: or
          } = (0, xn.i)();
          return `${rr.backend}, quality steps aim at up to ${dn.d.target.maxFps} fps, pixel n ${Wr}, msaa ${or}`
        }), (Wr => {
          Wr.setLoadCounts(rr.readLoadCounts), this.frameDebug = Wr
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(rr) {
        var Wr;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(rr), null === (Wr = this.frameDebug) || void 0 === Wr || Wr.animationFrame()
      }
      sendsWent(rr, Wr, or) {
        this.ping.onFrame(rr.headerWord(ZV.H.PingSent), Wr), this.sendsStartMs = Wr, this.sendsEndMs = or
      }
      frameRan(rr, Wr, or, mr) {
        var xr;
        this.ping.onFrame(rr.headerWord(ZV.H.PingSent), or);
        const Vr = this.tracker;
        this.pacing.onFrame(rr, Vr.isSampling(), mr);
        const Zr = rr.headerWord(ZV.H.TickUs) / 1e3 + (0, UV.Q)();
        var dr;
        (Vr.hK(Zr), null === (xr = this.frameDebug) || void 0 === xr || xr.wasmFrame(rr, Wr, or, mr, Vr.isSampling(), Zr), null !== this.game) && (null === (dr = this.frameDebug) || void 0 === dr || dr.inGame());
        const Rr = this.sendsStartMs >= Wr ? this.sendsEndMs - this.sendsStartMs : 0,
          gr = Math.max(0, or - Wr - Zr - Rr);
        if ("drawn" !== mr) return void("paced" === mr ? (this.pacedCpuMs += gr, this.mainStall.paced()) : "skipped" === mr && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Wr), Vr.onFrameStart(Wr);
        this.gpu.onFrame(rr.headerWord(ZV.H.GpuSampled), rr.headerWord(ZV.H.GpuTimed), rr.headerWord(ZV.H.GpuFrameUs), Vr.isSampling()) && Vr.onGpuSampleStarted(), Vr.onFrameCpu(gr + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Wr)
      }
      framePaced() {
        var rr;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (rr = this.frameDebug) || void 0 === rr || rr.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const rr of this.timers) clearInterval(rr);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const rr = this.shell.joinedGame();
        if (rr !== this.game) {
          const or = null === this.game;
          var Wr;
          if (this.game = rr, null !== rr) null === (Wr = this.frameDebug) || void 0 === Wr || Wr.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, or ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== rr
      }
      countFpsFrame(rr) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = rr
        }
        this.fpsFrames++;
        const Wr = rr - this.fpsSpanStartMs;
        if (!(Wr < IX.e)) {
          if (!document.hidden) {
            const or = 1e3 * this.fpsFrames / Wr;
            this.firstSpanFps ??= or, this.initialFps = this.firstSpanFps, this.fpsOverTime = or, (0, YX.f)(or, rr)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = rr
        }
      }
      flush() {
        const rr = this.followGame(),
          {
            cpuFrameMs: Wr,
            refreshHz: or,
            cpuBottleneck: xr,
            frameIntervalCv: Vr,
            ...Zr
          } = this.tracker.snapshotAndReset(),
          dr = this.shell.inGame(),
          Rr = dr && this.inGameAtLastFlush,
          gr = Rr ? Zr : (0, hX.g)(Zr),
          Xr = this.pacing.snapshotAndReset(Rr);
        if (this.inGameAtLastFlush = dr, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !rr || !this.shell.canSend()) return;
        const nr = performance.now(),
          Sr = (0, eX.u)((0, eX.t)(nr), this.unsentPage),
          Br = function(rr, Wr, or, xr, Vr, Zr, dr, Rr) {
            var gr, Xr, nr, Sr, Er;
            const Br = {},
              {
                canvas: Nr
              } = rr,
              Ur = (0, tX.d)({
                refreshHz: Wr.refreshHz,
                msaa: rr.msaa(),
                autoMsaaOff: (0, Vn.c)()
              });
            for (const zr of (0, wX.i)()) {
              const Dr = zr.name;
              let pr;
              if ((0, OX.cb)(Dr)) pr = (0, eX.c)(Dr);
              else if ((0, eX.g)(Dr)) pr = Rr[Dr];
              else if ((0, tX.e)(Dr)) pr = Ur[Dr];
              else switch (Dr) {
                case "fps":
                  pr = xr;
                  break;
                case "JZ":
                  pr = Vr;
                  break;
                case "YZ":
                  pr = (0, EX.x)((0, xn.i)().n);
                  break;
                case "sZ":
                  pr = Math.max(Nr.width, Nr.height);
                  break;
                case "yZ":
                  pr = Math.min(Nr.width, Nr.height);
                  break;
                case "iZ":
                  pr = navigator.hardwareConcurrency || null;
                  break;
                case "PZ":
                  pr = (0, Nd.getWebGpuSupported)();
                  break;
                case "jZ":
                  pr = null === rr.fallbackReason ? null : Rn[rr.fallbackReason];
                  break;
                case "rd":
                  pr = Wr.cpuFrameMs;
                  break;
                case "Wd":
                  pr = Wr.refreshHz;
                  break;
                case "od":
                  pr = Wr.cpuBottleneck;
                  break;
                case "xd":
                  pr = Wr.frameIntervalCv;
                  break;
                case "Vd":
                  pr = Wr.frameMs;
                  break;
                case "Zd":
                  pr = Wr.tickMs;
                  break;
                case "Sd":
                  pr = Wr.mainBusyShare;
                  break;
                case "Ed":
                  pr = Wr.mainProbeDelayMs;
                  break;
                case "dd":
                  pr = Wr.longAnimationFramesPerMin;
                  break;
                case "Rd":
                  pr = Wr.longAnimationFrameTimeShare;
                  break;
                case "gd":
                  pr = Wr.longAnimationFrameScriptShare;
                  break;
                case "Xd":
                  pr = Wr.framesOver50msPerMin;
                  break;
                case "nd":
                  pr = Wr.framesOver100msPerMin;
                  break;
                case "Bd":
                  pr = Wr.gpuPassMs;
                  break;
                case "Nd":
                  pr = Wr.gpuSubmitToDoneMs;
                  break;
                case "Ud":
                  pr = or.lagP50Ms;
                  break;
                case "zd":
                  pr = or.lagP90Ms;
                  break;
                case "Dd":
                  pr = or.heldShare;
                  break;
                case "kd":
                  pr = (0, fX.g)(Zr);
                  break;
                case "TZ":
                  pr = dr;
                  break;
                case "pd":
                case "Kd":
                case "Ld":
                case "ld":
                case "Qd":
                case "Fd":
                case "Cd":
                case "Ad":
                case "fd":
                case "wd":
                case "Od":
                case "hd":
                case "bd":
                case "Gd":
                case "ed":
                  pr = null;
                  break;
                case "rR":
                  pr = (0, Nd.getPlatformType)();
                  break;
                case "WR":
                  pr = (0, Nd.getGpuVendor)();
                  break;
                case "oR":
                  pr = TX.e[rr.backend];
                  break;
                case "mR":
                  pr = (0, MX.e)();
                  break;
                case "xR":
                  pr = (0, Nd.getOperatingSystem)();
                  break;
                case "VR":
                  pr = (0, Nd.getTrafficSource)();
                  break;
                case "ZR":
                  pr = null !== (gr = mr.d.get("gameEntrySource")) && void 0 !== gr ? gr : kX.j;
                  break;
                case "dR":
                  pr = null !== (Xr = Wr.frameLimiter) && void 0 !== Xr ? Xr : kX.j;
                  break;
                case "RR":
                  pr = (0, bX.g)();
                  break;
                case "gR":
                  pr = null !== (nr = (0, GX.e)()) && void 0 !== nr ? nr : kX.j;
                  break;
                case "XR":
                  pr = (0, bX.b)(Nr.width, Nr.height);
                  break;
                case "nR":
                  pr = (0, wX.l)(-(new Date).getTimezoneOffset());
                  break;
                case "pR":
                  pr = null !== (Sr = rr.fallbackReason) && void 0 !== Sr ? Sr : kX.j;
                  break;
                case "lR":
                  pr = "ready";
                  break;
                case "QR":
                  pr = (0, Nd.getSoftwareRenderer)();
                  break;
                case "BR":
                  pr = (0, JX.c)();
                  break;
                case "NR":
                  pr = (0, qX.f)().replayState;
                  break;
                case "UR":
                  pr = (0, qX.f)().replaySelection;
                  break;
                case "zR":
                  pr = null !== rr.shaderPackReach() ? "true" : "false";
                  break;
                case "DR":
                  pr = uX.shaderPackPage.presetLabel(null !== rr.shaderPackReach());
                  break;
                case "FR":
                  pr = null !== (Er = rr.shaderPackReach()) && void 0 !== Er && Er.sceneDepth ? "true" : "false";
                  break;
                case "aR": {
                  const Wr = rr.shaderPackReach();
                  pr = null !== Wr && void 0 !== Wr && Wr.sunShadow ? "all" : null !== Wr && void 0 !== Wr && Wr.airShadow ? "air" : "none";
                  break
                }
                case "CR":
                  pr = HX.E;
                  break;
                case "bR":
                  pr = (0, eX.k)();
                  break;
                case "GR":
                  pr = vX.b;
                  break;
                case "ER": {
                  const Wr = rr.rG();
                  pr = null === Wr ? kX.j : String(Wr);
                  break
                }
                case "KR":
                case "LR":
                  pr = kX.j;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${Dr}`)
              }
              if (void 0 === pr) throw new Error(`Metric ${Dr} has no value`);
              Br[Dr] = pr
            }
            return Br
          }(this.shell, {
            cpuFrameMs: Wr,
            refreshHz: or,
            cpuBottleneck: xr,
            frameIntervalCv: Vr,
            ...gr
          }, Xr, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Sr);
        if (Ur = this.shell.writeCmd, zr = Er.Dd, Dr = function(rr) {
            const Wr = (0, Ko.e)((0, Zx.g)(rr)),
              or = new Uint8Array(Nr.de.BYTES + Wr.length);
            return new DataView(or.buffer).setUint16(0, Zx.d.AnalyticsUpdate, !0), or.set(Wr, Nr.de.BYTES), or
          }(Br), (0, xx.c)(), !Ur(Nr.k.Send, zr, Dr)) return this.unsentPage = Sr, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ur, zr, Dr;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, fX.c), (0, eX.q)(Br, "wasm", nr)
      }
    }
    var nn = or(60),
      Sn = or(1667),
      En = or(1452),
      Bn = or(1920),
      Nn = or(4433),
      Un = or(1144),
      zn = or(773),
      Dn = or(40463),
      pn = or(7020);
    const Kn = new Set(["forward", "backward", "left", "right"].flatMap((rr => nn.l[rr]))),
      Ln = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Qn {
      constructor(rr) {
        this.deps = rr, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(rr, Wr, or) {
        const mr = Fn(rr, Wr);
        !this.reported && null !== mr && this.deps.inTouchLayout() && (this.held.add(mr), this.keys.add(`${rr||"none"}/${Wr}`), this.since ??= or)
      }
      keyUp(rr, Wr) {
        const or = Fn(rr, Wr);
        null !== or && this.held.delete(or), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(rr) {
        if (this.reported || null === this.since) return;
        const Wr = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Wr) return void this.releaseAll();
        if (rr - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Wr)), this.padInHold ||= this.deps.padActive(), rr - this.since < 1500) return;
        const or = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, or || this.stillHolds++, (or || this.stillHolds >= 3) && (this.reported = !0, this.deps.Cn({
          moved: or,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (or ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Fn(rr, Wr) {
      if ("" !== rr) return Kn.has(rr) ? rr : null;
      const or = Wr.toLowerCase();
      return Ln.has(or) ? or : null
    }

    function an() {
      const rr = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((rr => rr ? [rr.id.slice(0, 60)] : []));
      return rr.length > 0 ? rr.join(" | ") : "none"
    }

    function Cn(rr) {
      const Wr = rr.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, En.logClientLineFromEveryPage)(Wr, {
        ...(0, Un.c)(),
        client: "wasm",
        keys: rr.keys.slice(0, 120),
        holds: String(rr.holds),
        max_speed: rr.maxSpeed.toFixed(2),
        active_device: mr.d.get("activeInputDevice"),
        pads: an().slice(0, 160),
        pad_holds: String(rr.padHolds),
        focused: String(document.hasFocus()),
        site: zn.siteUsed,
        mobile: String((0, Nd.isMobile)()),
        mR: (0, MX.e)(),
        android: String((0, Nn.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Nn.c)(navigator.userAgent))
      })
    }

    function An(rr) {
      const Wr = new Qn({
        speed: () => function(rr) {
          if (null === rr || void 0 === rr || !rr.isCoreRunning || !rr.localPlayerAlive()) return null;
          const Wr = rr.api.apiView;
          return Math.hypot(Nr.q.localVel(Wr, 0, 0), Nr.q.localVel(Wr, 0, 2))
        }(rr()),
        inTouchLayout: () => mr.d.get("isTouchScreen") && "inGame" === mr.d.get("gameState") && !(0, Bn.p)(),
        joystickPushed: Dn.i,
        padActive: Sn.k,
        Cn: Cn
      });
      let or = 0;
      const xr = () => {
          window.clearInterval(or), or = 0
        },
        Vr = rr => {
          rr.repeat || (0, pn.g)(rr.target) || (Wr.keyDown(rr.code, rr.key, performance.now()), Wr.timing && 0 === or && (or = window.setInterval((() => {
            Wr.sample(performance.now()), Wr.done ? Rr() : Wr.timing || xr()
          }), 100)))
        },
        Zr = rr => {
          Wr.keyUp(rr.code, rr.key)
        },
        dr = () => {
          Wr.releaseAll()
        };
      window.addEventListener("keydown", Vr, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Zr, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", dr);
      const Rr = () => {
        xr(), window.removeEventListener("keydown", Vr, {
          capture: !0
        }), window.removeEventListener("keyup", Zr, {
          capture: !0
        }), window.removeEventListener("blur", dr)
      };
      return Rr
    }
    var fn = or(43131);

    function wn(rr, Wr, or) {
      const mr = new Map;
      return function(rr, Wr, or) {
        var mr, xr, Vr, Zr, dr, Rr, gr;
        const Xr = (0, fn.e)(rr, Wr, or[0], or[1], or[2]),
          nr = Xr ? null !== (mr = Xr.textCell) && void 0 !== mr ? mr : Xr.rect.anchor : or,
          Sr = Wr(nr[0], nr[1], nr[2]);
        return {
          pos: [or[0], or[1], or[2]],
          noticeboardSpan: Xr && {
            width: Xr.rect.width,
            height: Xr.rect.height
          },
          text: null !== (xr = null === Sr || void 0 === Sr || null === (Vr = Sr.persisted) || void 0 === Vr || null === (Zr = Vr.shared) || void 0 === Zr ? void 0 : Zr.text) && void 0 !== xr ? xr : "",
          textSize: null !== (dr = null === Sr || void 0 === Sr || null === (Rr = Sr.persisted) || void 0 === Rr || null === (gr = Rr.shared) || void 0 === gr ? void 0 : gr.textSize) && void 0 !== dr ? dr : null
        }
      }(((rr, or, mr) => Wr.bX(rr, or, mr)), ((Wr, or, xr) => {
        const Vr = `${Wr},${or},${xr}`;
        return mr.has(Vr) || mr.set(Vr, (0, Ym.c)(rr, Wr, or, xr)), mr.get(Vr)
      }), or)
    }

    function On(rr) {
      if (rr === FZ.e) return 0;
      const Wr = (0, fZ.e)(rr);
      if (void 0 !== Wr && Wr <= NV.MAX_BLOCK_ID) return Wr;
      const or = (0, fZ.e)(rr.split("|")[0]);
      if (void 0 !== or && or <= NV.MAX_BLOCK_ID && (0, NV.rootMetaDescOf)(or) === rr) return or;
      throw new Error(`Invalid block name. You sent ${rr}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var kn = or(42086);

    function hn(rr) {
      const Wr = null !== rr && 0 !== (Nr.q.playerFlags(rr.api.apiView, 0) & Nr.Nd.CursorAim);
      Wr !== (0, kn.m)() && (0, kn.D)(Wr, null !== rr)
    }

    function cn(rr) {
      return (0, OV.c)(kV.I, rr)
    }
    var bn = or(42274);
    const Gn = new class {
      constructor(rr) {
        this.importGame = rr, this.loads = new Map, this.loaded = new Map
      }
      load(rr) {
        const Wr = (0, Vr.Zb)(rr);
        if (!Zr.has(Wr)) return Promise.resolve(void 0);
        let or = this.loads.get(Wr);
        return or || (or = this.importGame(Wr).then((rr => {
          const or = rr.default;
          if ("function" !== typeof or) throw new Error(`${Wr}'s client code has no default-exported factory`);
          return this.loaded.set(Wr, or), or
        })).catch((rr => {
          throw this.loads.delete(Wr), rr
        })), this.loads.set(Wr, or)), or
      }
      loadedFactory(rr) {
        const Wr = (0, Vr.Zb)(rr);
        if (!Zr.has(Wr)) return;
        const or = this.loaded.get(Wr);
        if (!or) throw new Error(`${Wr}'s client code started before it loaded`);
        return or
      }
    }((rr => or(52843)(`./${rr}/${rr}Client`)));
    let tn = null,
      en = null;
    async function In(rr) {
      tn ??= Promise.all([or.e(126), or.e(37)]).then((() => or(63878))).then((rr => {
        en = rr.createDefaultClientPlugins
      }), (rr => {
        throw tn = null, rr
      })), await Promise.all([Gn.load(rr), tn])
    }

    function vn(rr) {
      rr.load(new Hm(SZ, new NZ))
    }
    let Mn = !1;
    const Jn = new WeakMap;

    function qn(rr) {
      try {
        rr()
      } catch (Wr) {
        console.error("[bloxd-wasm-client] a session-end step failed", Wr)
      }
    }

    function Hn(rr, Wr) {
      ! function() {
        var rr, Wr;
        RZ.Howler.volume();
        const or = RZ.Howler;
        null === (rr = or._autoResume) || void 0 === rr || rr.call(or), null === (Wr = or._autoSuspend) || void 0 === Wr || Wr.call(or)
      }();
      const or = new Lr(Wr.core, Wr.memory, Wr.audio);
      let Vr;
      try {
        Vr = new tZ(or, Wr.options)
      } catch (Sr) {
        return rr.crash(IZ.y, Sr), null
      }(0, gr.i)(eZ(or, Vr));
      const Zr = new Pg({
        running: rr,
        api: or,
        core: Wr.core,
        memory: Wr.memory,
        staleOr: Wr.staleOr,
        reportFault: Wr.reportReplayFault,
        options: Wr.options,
        sessionInfo: Wr.sessionInfo,
        replayShaderPack: Wr.replayShaderPack
      });
      (0, UV.H)();
      const nr = new PV({
        api: or,
        tables: Vr,
        sessionInfo: Wr.sessionInfo,
        gameFactory: rr => Gn.loadedFactory(rr),
        defaultPlugins: (rr, Wr, or, mr) => {
          if (null === en) throw new Error("The default plugins started before they loaded");
          return en(rr, Wr, or, mr)
        },
        serverOptions: Wr.options,
        onNetEvent: rr => {
          Zr.netEvent(rr), Wr.onNetEvent(rr)
        },
        playSound: (rr, or, mr, xr, Vr, Zr, dr) => Wr.audio.playGame(rr, or, mr, xr, Vr, Zr, dr),
        preloadSounds: rr => {
          Wr.audio.preload(bm(rr))
        },
        onSessionEnd: () => {
          qn(xr.n), qn(lZ), qn((() => {
            mr.d.set({
              openInGameMenuName: null
            })
          })), qn((() => {
            Wr.audio.endSession()
          }))
        },
        beforeWrite: Wr.beforeWrite,
        beforeOp: Wr.beforeOp,
        cameraScreen: LZ,
        showCameraFacing: QZ,
        reportCameraFault: Wr.reportCameraFault,
        onEventOverflow: Wr.onEventOverflow,
        screenBandY: Rr.m,
        replayEntities: Zr.entityHooks,
        hasPackModel: Wr.hasPackModel,
        connectionSuspended: Wr.connectionSuspended
      });
      return nr.attach(rr), Jn.set(nr, Zr), oZ(nr.items, Wr.audio), Wr.audio.preload(bm(ZZ)),
        function(rr) {
          rr.setClientFreeCameraGrant("isDev", !1);
          const Wr = Wr => {
            rr.setClientFreeCameraGrant("hasDeveloperRank", Wr.playerHasRank("developer"))
          };
          Tn.set(rr, (0, dr.m)("userContextUpdated", Wr))
        }(nr), Mn || (Mn = !0, (0, dr.m)("appManagerUpdated|openInGameMenuName", (rr => {
          !rr && (0, Xr.p)().includes(Xr.e) && (0, Xr.t)(Xr.e)
        }))), nr
    }

    function un(rr) {
      try {
        rr.closeGame()
      } finally {
        var Wr, or;
        null === (Wr = Jn.get(rr)) || void 0 === Wr || Wr.stop(), Jn.delete(rr), null === (or = Tn.get(rr)) || void 0 === or || or(), Tn.delete(rr)
      }
    }
    const Tn = new WeakMap
  },
  42093: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => lr,
      i: () => Sr,
      m: () => pr,
      p: () => Lr,
      s: () => Kr,
      u: () => Qr
    });
    var mr = or(832),
      xr = or(20),
      Vr = or(25),
      Zr = or(5294),
      dr = or(1443),
      Rr = or(37293),
      gr = or(922),
      Xr = or(103),
      nr = or(826);

    function Sr() {
      var rr;
      const Wr = (0, Zr.C)(),
        or = function(rr, Wr) {
          return {
            sampleCount: rr.antiAliasing ? 4 : 1,
            n: (0, Zr.u)(rr.pixelScale, Wr),
            pixelated: (0, Zr.q)(rr.pixelSmoothing)
          }
        }(xr.d.get("clientEscMenuOptions"), Wr);
      return or.sampleCount > 1 && (0, Rr.c)() && (or.sampleCount = 1), or.n = null !== (rr = (0, Rr.q)()) && void 0 !== rr ? rr : or.n, mr.h.includes((0, Xr.getSoftwareRenderer)()) && (or.sampleCount = 1, or.n = Math.max(or.n, (0, Zr.u)(nr.n.pixelScale, Wr))), or
    }
    let Er = null,
      Br = null;
    const Nr = new Set;
    let Ur = null;

    function zr() {
      for (const rr of Nr) rr()
    }

    function Dr() {
      if (null === Er) {
        const rr = document.createElement("div");
        rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, Er = new Zr.d(rr, zr)
      }
      return Er
    }

    function pr(rr) {
      const Wr = (0, Zr.l)(),
        [or, mr] = Dr().size(Wr);
      return (0, Zr.h)(or, mr, Wr, rr.n)
    }

    function Kr(rr) {
      var Wr, or, mr, xr;
      const Vr = (0, Zr.l)(),
        [Rr, gr] = Dr().size(Vr);
      if (Rr <= 0 || gr <= 0) return null;
      const Xr = (0, Zr.h)(Rr, gr, Vr, Sr().n);
      return (0, Zr.g)(rr, Xr), rr.style.left = `${null!==(Wr=null===(or=Ur)||void 0===or?void 0:or.rect.left)&&void 0!==Wr?Wr:0}px`, rr.style.top = `${null!==(mr=null===(xr=Ur)||void 0===xr?void 0:xr.rect.top)&&void 0!==mr?mr:0}px`, (0, dr.jb)(rr.style, Ur), Xr
    }

    function Lr(rr) {
      Ur = rr, Dr(), (0, dr.$)(Br.style, rr, ""), zr()
    }

    function lr(rr, Wr) {
      rr.style.imageRendering = (0, Zr.F)(Wr.pixelated)
    }

    function Qr(rr, Wr) {
      const or = (0, Vr.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          lr(rr, Sr()), Wr()
        })),
        mr = (0, Rr.C)(Wr),
        xr = (0, gr.r)(Wr);
      return Dr(), Nr.add(Wr), () => {
        or(), mr(), xr(), Nr.delete(Wr)
      }
    }
  },
  42157: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Kr,
      h: () => Rr,
      k: () => ar,
      n: () => nr,
      p: () => Fr,
      t: () => Ar,
      w: () => fr
    });
    var mr = or(3050);
    const xr = 8388608,
      Vr = 1e3,
      Zr = 3e4;
    class dr extends Error {
      constructor(rr, Wr, or) {
        super(`${"fetch"===rr?"fetching":"decoding"} ${Wr} failed`, or), this.stage = rr, this.source = Wr, this.name = "ShellImageError"
      }
    }
    async function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.G,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Sr(await gr(rr, Wr), "string" === typeof rr ? rr : null, or)
    }
    async function gr(rr, Wr) {
      if ("string" !== typeof rr) return rr;
      try {
        return await Wr(rr)
      } catch (or) {
        throw new dr("fetch", rr, {
          cause: or
        })
      }
    }
    let Xr = null;

    function nr(rr) {
      Xr = rr
    }
    async function Sr(rr, Wr, or) {
      const mr = Xr,
        xr = null === mr ? 0 : performance.now();
      let Vr, Zr = 0;
      try {
        const Wr = new Blob([rr.slice()], {
            type: "image/png"
          }),
          xr = createImageBitmap(Wr, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: or
          });
        Zr = null === mr ? 0 : performance.now(), Vr = await xr
      } catch (Rr) {
        throw new dr("decode", null !== Wr && void 0 !== Wr ? Wr : `${rr.byteLength} bytes`, {
          cause: Rr
        })
      }
      if (null !== mr) try {
        mr({
          url: Wr,
          bytes: rr.byteLength,
          width: Vr.width,
          height: Vr.height,
          startMs: xr,
          returnedMs: Zr,
          resolvedMs: performance.now()
        })
      } catch (gr) {
        console.warn("an image decode listener threw", gr)
      }
      return Vr
    }
    let Er = null;
    const Br = new Map;
    let Nr = 1;
    const Ur = new Map,
      zr = new Map,
      Dr = new Map;
    let pr = null;

    function Kr(rr) {
      var Wr;
      if (Er = rr, null !== rr) {
        null === (Wr = rr.e_) || void 0 === Wr || Wr.call(rr, Qr);
        for (const [Wr, or] of Br) Lr(rr, Wr, or);
        Br.clear()
      }
    }

    function Lr(rr, Wr, or) {
      Ur.has(Wr) && void 0 !== rr.J_ ? rr.J_(Wr, or) : rr.v_(Wr, or)
    }

    function lr(rr, Wr) {
      Er ? Lr(Er, rr, Wr) : Br.set(rr, Wr)
    }

    function Qr(rr) {
      const Wr = Ur.get(rr);
      void 0 === Wr || Wr.decoding || (Wr.decoding = !0, Sr(Wr.bytes, Wr.url, Wr.orientation).then((or => {
        Wr.decoding = !1, Ur.get(rr) === Wr ? (Wr.failures = 0, lr(rr, or)) : or.close()
      }), (or => {
        Wr.decoding = !1, Wr.failures++, 1 === Wr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, or), setTimeout((() => {
          Qr(rr)
        }), Math.min(Vr * 2 ** (Wr.failures - 1), Zr))
      })))
    }

    function Fr(rr) {
      const Wr = Nr++;
      return lr(Wr, rr), Wr
    }
    async function ar(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr.G,
        xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Vr && "string" === typeof Wr && function() {
          if (null === pr) {
            if ("undefined" === typeof window) return !1;
            let rr = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === rr) try {
              rr = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            pr = "off" !== rr
          }
          return pr
        }()) {
        const mr = function(rr, Wr, or, mr) {
          const xr = `${or} ${rr}`,
            Vr = zr.get(xr);
          if (void 0 === Vr) {
            const Vr = {
              key: xr,
              holders: new Set([mr]),
              loaded: Cr(rr, Wr, or, !0)
            };
            return zr.set(xr, Vr), Vr.loaded.then((rr => {
              Dr.set(rr.id, Vr)
            }), (() => {
              zr.get(xr) === Vr && zr.delete(xr)
            })), Vr.loaded
          }
          if (Vr.holders.has(mr)) return null;
          return Vr.holders.add(mr), Vr.loaded.catch((() => Cr(rr, Wr, or, !0)))
        }(Wr, or, xr, rr);
        if (null !== mr) return mr
      }
      return Cr(Wr, or, xr, Vr)
    }
    async function Cr(rr, Wr, or, mr) {
      const Vr = "string" === typeof rr ? rr : null,
        Zr = await gr(rr, Wr),
        dr = await Sr(Zr, Vr, or),
        {
          width: Rr,
          height: Xr
        } = dr,
        nr = Nr++;
      return mr && Rr * Xr * 4 >= xr && Ur.set(nr, {
        bytes: Zr.slice(),
        url: Vr,
        orientation: or,
        decoding: !1,
        failures: 0
      }), lr(nr, dr), {
        id: nr,
        width: Rr,
        height: Xr
      }
    }

    function Ar(rr, Wr) {
      const or = Dr.get(Wr);
      void 0 !== or && (!or.holders.delete(rr) || or.holders.size > 0) || wr(Wr)
    }

    function fr(rr) {
      const Wr = Dr.get(rr);
      void 0 !== Wr && Wr.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${rr} is shared: releaseHeldImage releases it once its last holder does`) : wr(rr)
    }

    function wr(rr) {
      var Wr;
      const or = Dr.get(rr);
      void 0 !== or && (Dr.delete(rr), zr.get(or.key) === or && zr.delete(or.key)), Ur.delete(rr);
      const mr = Br.get(rr);
      if (mr) return mr.close(), void Br.delete(rr);
      null === (Wr = Er) || void 0 === Wr || Wr.q_(rr)
    }
  },
  37065: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      f: () => dr,
      j: () => Zr,
      l: () => xr,
      m: () => mr
    });
    const mr = {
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
      xr = "/textures/dayNight/sun.png",
      Vr = "/textures/dayNight/moon.png",
      Zr = "/textures/dayNight/stars",
      dr = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  44183: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      c: () => Vr,
      d: () => dr,
      g: () => Zr,
      i: () => gr
    });
    const mr = 64,
      xr = 8e3,
      Vr = 20,
      Zr = 10,
      dr = 5e3,
      Rr = dr + 3e3;

    function gr(rr, Wr) {
      const or = JSON.stringify(Wr);
      return 0 === rr.length || rr.length > mr || or.length > xr ? (console.error(`Not sending game message ${JSON.stringify(rr.slice(0,mr))}: its type must be 1-${mr} characters and its data's JSON at most ${xr} (${or.length})`), null) : {
        QX: rr,
        FX: or
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);