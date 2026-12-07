export const id = 84;
export const ids = [84];
export const modules = {
  43536: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    const Yb = "The world isn't loaded, so no blocks can be seen.",
      Vb = "The world isn't loaded, so nothing in it can be seen."
  },
  6645: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab
    });
    var Yb = Qb(23),
      Vb = Qb(30),
      Hb = Qb(1577),
      Sb = Qb(4419);
    const rb = 3e4,
      fb = 1e3;

    function mb() {
      return "visible" === document.visibilityState && "inGame" === Yb.c.get("gameState") && (0, Hb.D)()
    }

    function Ab(bb, Lb) {
      (0, Sb.r)() || function(bb, Lb, Qb) {
        let Yb = 0;
        const Vb = setInterval((() => {
          Lb() && (Yb += fb, Yb >= bb && (clearInterval(Vb), Qb()))
        }), fb)
      }(rb, mb, (() => {
        Lb().then((() => {
          bb(`saved for the player after ${rb/1e3} s of play`), (0, Sb.E)(), Vb.i.YF("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  36609: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return 0 === bb.length ? 0 : bb[Math.min(bb.length - 1, Math.floor(Lb * bb.length))]
    }

    function Vb(bb) {
      return bb.toFixed(1)
    }
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Yb
    })
  },
  41538: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      e: () => Ab,
      g: () => Nb,
      j: () => lb,
      n: () => ab
    });
    var Yb = Qb(6645),
      Vb = Qb(36609),
      Hb = Qb(4419);
    const Sb = 20,
      rb = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function fb(bb) {
      return [...bb].sort(((bb, Lb) => bb - Lb))
    }
    const mb = [];

    function Ab(bb, Lb, Qb) {
      return `${bb},${Lb},${Qb}`
    }
    class Fb {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(bb, Lb) {
        var Qb;
        const Yb = null !== (Qb = this.pending.get(bb)) && void 0 !== Qb ? Qb : [];
        Yb.push({
          editAt: Lb,
          meshJobId: 0
        }), this.pending.set(bb, Yb)
      }
      frame(bb) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, bb - this.lastFrameAt)), this.lastFrameAt = bb, this.frames++, bb - this.windowStart >= 1e3 && this.summarise(bb)
      }
      sent(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        this.jobs.set(Lb, {
          sentAt: Sb,
          receivedAt: 0,
          ahead: Qb,
          inFlight: Yb,
          capacity: Vb,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Qb), this.maxCapacity = Math.max(this.maxCapacity, Vb);
        for (const fb of null !== (rb = this.pending.get(bb)) && void 0 !== rb ? rb : []) {
          var rb;
          Hb.includes(fb.meshJobId) || (fb.meshJobId = Lb)
        }
      }
      received(bb, Lb, Qb) {
        const Yb = this.jobs.get(bb);
        void 0 !== Yb && (this.roundTrips.push(Qb - Yb.sentAt), Yb.receivedAt = Qb, Yb.jobMs = Lb)
      }
      failed(bb) {
        this.jobs.delete(bb)
      }
      reassign(bb, Lb, Qb) {
        this.jobs.delete(Lb);
        for (const Vb of null !== (Yb = this.pending.get(bb)) && void 0 !== Yb ? Yb : []) {
          var Yb;
          Vb.meshJobId === Lb && (Vb.meshJobId = Qb)
        }
      }
      applied(bb, Lb, Qb) {
        const Yb = this.jobs.get(Lb);
        this.jobs.delete(Lb), void 0 !== Yb && this.show(bb, Yb, Qb, (bb => bb.meshJobId === Lb))
      }
      emptied(bb, Lb) {
        const Qb = {
          sentAt: Lb,
          receivedAt: Lb,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(bb, Qb, Lb, (() => !0))
      }
      show(bb, Lb, Qb, Yb) {
        const Vb = this.pending.get(bb);
        if (!Vb) return;
        const Hb = Vb.filter((Vb => !Yb(Vb) || (this.record(bb, Vb.editAt, Lb, Qb), !1)));
        Hb.length > 0 ? this.pending.set(bb, Hb) : this.pending.delete(bb)
      }
      FF(bb) {
        this.reported += bb, this === Xb && this.reported >= Sb && null !== Gb && (Gb(), Gb = null)
      }
      record(bb, Lb, Qb, Yb) {
        const Vb = {
          totalMs: Yb - Lb,
          slotMs: Qb.sentAt - Lb,
          workerMs: Qb.receivedAt - Qb.sentAt,
          applyMs: Yb - Qb.receivedAt,
          ahead: Qb.ahead,
          inFlight: Qb.inFlight,
          capacity: Qb.capacity,
          jobMs: Qb.jobMs
        };
        if (this.edits[this.nextEdit] = Vb, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Vb.totalMs), this.FF(1), Vb.totalMs < 100 || ++this.outliers > 5) return;
        const Sb = bb => Math.round(bb);
        (0, Hb.j)("remesh", `slow edit (${bb}) shown in ${Sb(Vb.totalMs)} ms: slot ${Sb(Vb.slotMs)}, worker ${Sb(Vb.workerMs)} (${Vb.ahead} ahead, ${Vb.inFlight}/${Vb.capacity} in flight; job ${Sb(Vb.jobMs)}), apply ${Sb(Vb.applyMs)}`)
      }
      summarise(bb) {
        const Lb = (bb - this.windowStart) / 1e3;
        for (const [Qb, Yb] of this.pending) {
          const Lb = Yb.filter((Lb => bb - Lb.editAt <= 1e4));
          this.gaveUp += Yb.length - Lb.length, this.FF(Yb.length - Lb.length), Lb.length > 0 ? this.pending.set(Qb, Lb) : this.pending.delete(Qb)
        }
        for (const [Qb, Yb] of this.jobs) bb - Yb.sentAt > (Yb.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Qb);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const bb = fb(this.roundTrips),
            Qb = fb(this.windowEdits),
            Yb = Math.max(0, this.outliers - 5);
          (0, Hb.j)("remesh", `${Math.round(this.frames/Lb)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Vb.h)(bb,.5))} max ${Math.round((0,Vb.h)(bb,1))} ms | ${Qb.length} edits shown, p50 ${Math.round((0,Vb.h)(Qb,.5))} max ${Math.round((0,Vb.h)(Qb,1))} ms${Yb>0?`, ${Yb} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = bb, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const bb = rb.map((bb => {
          const Lb = fb(this.edits.map((Lb => Lb[bb])));
          return `${bb}: p50 ${Math.round((0,Vb.h)(Lb,.5))} p90 ${Math.round((0,Vb.h)(Lb,.9))} max ${Math.round((0,Vb.h)(Lb,1))}`
        }));
        return [`${this.edits.length} edits`, ...bb].join("\n")
      }
      dump() {
        const bb = this.edits.map((bb => rb.map((Lb => Math.round(10 * bb[Lb]) / 10)).join(",")));
        return [this.stats(), rb.join(","), ...bb].join("\n")
      }
    }
    class wb {
      constructor(bb, Lb) {
        this.log = bb, this.gw = Lb
      }
      edit(bb, Lb, Qb) {
        const [Yb, Vb, Hb] = this.gw.IF.Arb(bb, Lb, Qb), Sb = this.gw.IF.kT.iT(Yb, Vb, Hb);
        Sb && Sb.GT && this.log.edit(Ab(Yb, Vb, Hb), performance.now())
      }
      sent(bb, Lb, Qb, Yb, Vb) {
        this.log.sent(Ab(bb.i, bb.j, bb.k), Lb, Qb, Yb, Vb, mb, performance.now())
      }
      received(bb) {
        this.log.received(bb.meshJobId, bb.jobMs, performance.now())
      }
      failed(bb) {
        this.log.failed(bb)
      }
      applied(bb, Lb) {
        this.log.applied(Ab(bb.i, bb.j, bb.k), Lb, performance.now())
      }
    }
    let Xb = null,
      Gb = null,
      Tb = !1,
      kb = null;

    function ib() {
      return new Promise((bb => {
        null !== Xb && Xb.reported >= Sb ? bb() : Gb = bb
      }))
    }

    function ab() {
      const bb = new Fb;
      return Xb = bb, (0, Hb.f)("remesh", (() => bb.dump())), (0, Hb.b)("remeshStats", (() => {
        console.log(bb.stats())
      })), Tb || (Tb = !0, (0, Yb.d)((bb => {
        (0, Hb.j)("remesh", bb)
      }), ib)), bb
    }

    function lb(bb) {
      const Lb = ab();
      kb = new wb(Lb, bb), bb.LO.meshProbe = kb, bb.on("beforeRender", (() => {
        Lb.frame(performance.now())
      }))
    }

    function Nb(bb, Lb, Qb) {
      var Yb;
      null === (Yb = kb) || void 0 === Yb || Yb.edit(bb, Lb, Qb)
    }
  },
  36893: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    const Yb = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Vb = {
        ...Yb,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Hb = {
        player: Yb,
        store: Vb,
        showcase: {
          ...Vb,
          target: [0, 1.9, 0]
        }
      }
  },
  36650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = new Set(["chunkBorders"])
  },
  40306: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Yb
    });
    const Yb = 3,
      Vb = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36889: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      f: () => mb
    });
    var Yb = Qb(1933),
      Vb = Qb(36893);

    function Hb(bb) {
      var Lb;
      return {
        ...Vb.c.store,
        yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
      }
    }

    function Sb(bb, Lb) {
      bb instanceof Promise ? bb.then(Lb).catch((bb => {
        console.error("Couldn't open the preview", bb)
      })) : Lb(bb)
    }
    class rb {
      constructor(bb) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
          this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
        }))
      }
      show(bb) {
        var Lb;
        this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
      }
      resize(bb, Lb) {
        var Qb;
        this.size = {
          width: bb,
          height: Lb
        }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    class fb {
      constructor(bb) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
          if (this.closed) bb.close();
          else {
            this.opened = bb, null !== this.size && bb.resize(...this.size);
            for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
            null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
      }
      setCosmetic(bb, Lb) {
        var Qb;
        this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
      }
      setNametag(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
      }
      playEmote(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.playEmote(bb)
      }
      setArmour(bb) {
        var Lb;
        this.armour = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setArmour(bb)
      }
      setParked(bb) {
        var Lb;
        this.parked = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setParked(bb)
      }
      setStill(bb) {
        var Lb;
        this.still = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setStill(bb)
      }
      setOrbit(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setOrbit(bb)
      }
      resetCamera() {
        var bb;
        null === (bb = this.opened) || void 0 === bb || bb.resetCamera()
      }
      async untilDrawn(bb) {
        var Lb;
        await this.ready, await (null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
      }
      resize() {
        for (var bb, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        this.size = Qb, null === (bb = this.opened) || void 0 === bb || bb.resize(...Qb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    const mb = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(bb) {
        this.host = bb
      }
      setDefaultHost(bb) {
        this.makeDefault = bb
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(bb) {
        return new rb(this.current().openMob(bb))
      }
      openPet(bb) {
        return new rb(this.current().openPet(bb))
      }
      openMobLineup(bb) {
        return new rb(this.current().openMobLineup(bb))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(bb, Lb) {
        return new fb(this.current().openCharacter(bb, Lb))
      }
    }
  },
  42901: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      reportShaderPackCouldntRun: () => Fb,
      reportShaderPackFailedInGame: () => wb,
      reportShaderPackSession: () => Xb
    });
    var Yb = Qb(725),
      Vb = Qb(885),
      Hb = Qb(1858),
      Sb = Qb(2219),
      rb = Qb(1868),
      fb = Qb(39928),
      mb = Qb(1066),
      Ab = Qb(4848);

    function Fb(bb) {
      (0, Sb.reportClientError)("matchmake_failed", bb, Yb.m[Yb.m.SHADER_PACK])
    }

    function wb() {
      Fb("shaderPack:failedToCompile"), Ab.shaderPackPage.loadActive().then((async bb => {
        if (null !== bb && void 0 !== bb && bb.presetCopy) {
          const {
            turnOffFailedPreset: Lb
          } = await Qb.e(162).then((() => Qb(8678)));
          await Lb(bb.presetCopy)
        }
      })).catch((bb => {
        console.error("Failed to turn off the shader pack preset", bb)
      }))
    }
    async function Xb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = await Ab.shaderPackPage.preload()) || void 0 === Qb ? void 0 : Qb.listing,
        Sb = (0, fb.e)();
      Yb && null !== Sb && await rb.c.reportShaderPackSession(bb, {
        packId: Yb.packId,
        sourceHash: Yb.sourceHash,
        game: (0, Hb.c)(Lb, Vb.x, "other"),
        playSessionId: Sb,
        visitSessionId: (0, mb.getVisitSessionId)()
      })
    }
  },
  36726: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(1594);

    function Vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Hb = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const bb of this.resizers) bb()
          }
        }), 1e3)
      }
      heldSizer(bb) {
        let Lb = !1;
        return () => {
          if (Lb && this.isHeld()) return null;
          const Qb = bb();
          return Lb ||= null !== Qb, Qb
        }
      }
      onRelease(bb) {
        return this.resizers.add(bb), () => {
          this.resizers.delete(bb)
        }
      }
    }
  },
  11198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Vb
    });
    let Yb = Promise.resolve();

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }
  },
  39931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Sb
    });
    let Yb = 0;
    const Vb = new Set;

    function Hb(bb) {
      Yb++;
      const Lb = () => {
        if (Yb--, 0 === Yb)
          for (const bb of [...Vb]) bb()
      };
      return bb.then(Lb, Lb), bb
    }

    function Sb(bb) {
      return new Promise((Lb => {
        let Qb = !1;
        const Hb = () => {
            Qb || (Qb = !0, clearTimeout(Sb), Vb.delete(Hb), setTimeout(Lb, 0))
          },
          Sb = setTimeout(Hb, bb);
        0 !== Yb ? Vb.add(Hb) : Hb()
      }))
    }
  },
  39910: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      e: () => Hb
    });
    const Yb = 2;

    function Vb(bb) {
      var Lb;
      return !0 !== (null === bb || void 0 === bb ? void 0 : bb.saveData) && !/2g$/.test(null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.effectiveType) && void 0 !== Lb ? Lb : "")
    }

    function Hb() {
      return Vb(navigator.connection)
    }

    function Sb() {
      return bb = navigator.connection, Lb = navigator.hardwareConcurrency, void 0 !== bb && Vb(bb) && "cellular" !== bb.type && void 0 !== Lb && Lb > 0 && Lb <= Yb;
      var bb, Lb
    }
  },
  44961: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => mb,
      i: () => fb
    });
    var Yb = Qb(2184);
    const Vb = 33177600,
      Hb = 3e4;
    let Sb = !1;

    function rb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: rb = 1,
        type: fb = "image/png",
        quality: mb
      } = Yb;
      return bb.zF() ? Sb ? Promise.reject(new Error("A screenshot is already being taken")) : (Sb = !0, new Promise(((Yb, Ab) => {
        let Fb, wb = 2,
          Xb = null;
        const Gb = () => {
          var Lb;
          Sb = !1, null === (Lb = Xb) || void 0 === Lb || Lb(), clearTimeout(Fb);
          try {
            bb.restoreSize()
          } catch (Qb) {
            console.error("A screenshot couldn't size the canvas back", Qb)
          }
        };
        Fb = setTimeout((() => {
          Gb(), Ab(new Error("No frame was drawn to capture"))
        }), Hb);
        try {
          const Yb = function(bb, Lb, Qb) {
            const Yb = Math.max(1, bb),
              Hb = Math.max(1, Lb),
              Sb = Math.min(1, Qb / Math.max(Yb, Hb), Math.sqrt(Vb / (Yb * Hb)));
            return {
              width: Math.max(1, Math.floor(Yb * Sb)),
              height: Math.max(1, Math.floor(Hb * Sb))
            }
          }(Lb, Qb, bb.maxTextureSize);
          bb.resize(Yb.width, Yb.height, rb * Yb.width / Math.max(1, Lb))
        } catch (Tb) {
          return Gb(), void Ab(Tb)
        }
        Xb = bb.onFrameDrawn((() => {
          if (wb--, wb > 0) return;
          const {
            canvas: Lb
          } = bb, Qb = {
            width: Lb.width,
            height: Lb.height
          };
          try {
            "toBlob" in Lb ? Lb.toBlob((bb => {
              bb ? Yb({
                blob: bb,
                ...Qb
              }) : Ab(new Error("The canvas gave no image"))
            }), fb, mb) : Lb.convertToBlob({
              type: fb,
              quality: mb
            }).then((bb => {
              Yb({
                blob: bb,
                ...Qb
              })
            }), Ab)
          } catch (Tb) {
            Ab(Tb)
          } finally {
            Gb()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function fb(bb) {
      return bb.zF() ? new Promise(((Lb, Qb) => {
        let Yb;
        const Vb = bb.onFrameDrawn((() => {
          Vb(), clearTimeout(Yb), createImageBitmap(bb.canvas).then(Lb, Qb)
        }));
        Yb = setTimeout((() => {
          Vb(), Qb(new Error("No frame was drawn to take"))
        }), Hb)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function mb(bb, Lb, Qb) {
      try {
        const Vb = await rb(bb, Lb, Qb);
        (0, Yb.b)(Vb.blob, `bloxd-screenshot-${Vb.width}x${Vb.height}-${Date.now()}.png`)
      } catch (Vb) {
        console.error("Error taking screenshot:", Vb)
      }
    }
  },
  41283: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42866: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(430),
      Vb = Qb(810),
      Hb = Qb(40);

    function Sb() {
      Hb.j.setItem(Yb.Ob, Hb.j.getItem(Yb.Ob) + 1), (0, Vb.is99NightsCrazyGamesBundle)() && Hb.j.setItem(Yb.Mb, Hb.j.getItem(Yb.Mb) + 1)
    }
  },
  36682: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      d: () => Vb
    });
    let Yb = null;

    function Vb() {
      Yb = performance.now()
    }

    function Hb() {
      return Yb
    }
  },
  44890: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Ib,
      C: () => nb,
      E: () => Bb,
      F: () => Mb,
      I: () => Ob,
      M: () => pb,
      N: () => yb,
      O: () => cb,
      Q: () => jb,
      b: () => Wb,
      c: () => tb,
      g: () => eb,
      i: () => Db,
      m: () => Kb,
      q: () => Jb,
      t: () => hb,
      u: () => ob,
      y: () => Eb
    });
    var Yb = Qb(1744),
      Vb = Qb(30),
      Hb = Qb(1577),
      Sb = Qb(3789),
      rb = Qb(6832),
      fb = Qb(6805),
      mb = Qb(5510);
    let Ab, Fb = !1,
      wb = !1,
      Xb = !1,
      Gb = !1;
    const Tb = 1300,
      kb = 3e3;
    let ib = 0,
      ab = !1,
      lb = !1,
      Nb = 0;
    const sb = 2;
    let xb = !1,
      zb = !1;
    const Pb = new Set,
      gb = new Set;

    function Jb() {
      return Fb
    }

    function eb() {
      return lb
    }

    function Kb() {
      return zb
    }

    function pb() {
      return (0, Hb.D)() && !zb
    }

    function Mb(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (bb !== zb) {
        zb = bb;
        for (const bb of [...gb]) bb(zb);
        Lb && cb()
      }
    }

    function ob(bb) {
      return gb.add(bb), () => {
        gb.delete(bb)
      }
    }

    function jb() {
      (0, rb.i)(Sb.t.Menu, (0, Hb.D)() ? 0 : Sb.t.Menu)
    }

    function Ib() {
      lb = !1, Nb = 0, jb(), cb()
    }

    function Eb(bb) {
      return Pb.add(bb), () => {
        Pb.delete(bb)
      }
    }

    function Ob(bb) {
      wb = !1, bb !== Fb && (Fb = bb, Gb = !1, clearTimeout(Ab), Xb = !Fb && xb, Fb ? (ab = !1, lb = !1, Nb = 0) : pb() && !xb && (lb = !0), xb = !1, Fb && !pb() && Zb(), vb(), Xb && cb())
    }

    function Bb(bb) {
      bb !== ab && (ab = bb, bb || cb())
    }

    function hb() {
      wb = !1, Gb || !0 !== (0, mb.g)() || (Gb = !0, clearTimeout(Ab), Ab = setTimeout(Cb, Tb))
    }

    function tb() {
      return (!wb || performance.now() - ib > kb) && (wb = (0, fb.K)().lockPointer(), ib = performance.now()), wb
    }

    function Cb() {
      qb() && ub() && tb()
    }

    function qb() {
      return pb() && !Fb && !ab && !(0, Yb.m)()
    }

    function ub() {
      return Xb && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, mb.d)()
    }

    function cb() {
      pb() ? qb() && !lb && ub() && tb() : Fb && !xb && Zb()
    }

    function yb() {
      lb ? (0, mb.f)() ? Ub() : Nb = sb : cb()
    }

    function Wb() {
      Nb > 0 && 0 === --Nb && Ub()
    }

    function Db() {
      Nb = 0
    }

    function Ub() {
      qb() && !0 === (0, mb.g)() && tb()
    }

    function Zb() {
      xb = !0, (0, fb.K)().unlockPointer()
    }

    function nb() {
      wb = !1, Xb = !1, Gb = !1, clearTimeout(Ab), ab = !1, lb = !1, Nb = 0, xb = !1;
      const bb = Fb;
      Fb = !1, bb && vb()
    }

    function vb() {
      for (const bb of [...Pb]) bb(Fb);
      Vb.i.YF("pointerLockUpdate", Fb)
    }
  },
  43668: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      d: () => rb,
      e: () => Fb,
      g: () => mb,
      h: () => Sb,
      i: () => Ab,
      l: () => fb
    });
    let Yb = null,
      Vb = null,
      Hb = null;

    function Sb(bb) {
      Yb = bb
    }

    function rb() {
      return Yb
    }

    function fb(bb) {
      Vb = bb
    }

    function mb() {
      return Vb
    }

    function Ab(bb) {
      Hb = bb
    }

    function Fb() {
      return Hb
    }

    function wb() {
      var bb, Lb;
      return !0 === (null === (bb = Vb) || void 0 === bb || null === (Lb = bb.currentViewer) || void 0 === Lb ? void 0 : Lb.inPlayback)
    }
  },
  44828: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(43536),
      Vb = Qb(40306);

    function Hb(bb) {
      return {
        current: () => bb,
        watch: () => () => {}
      }
    }

    function Sb() {}
    const rb = Object.freeze([0, 0, 0]),
      fb = {
        states: {
          health: Hb({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Hb({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Hb({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Hb({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Hb({}),
          creativeVisibility: Hb({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Hb(null),
          heldItemAim: Hb({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Hb(!1),
          gliderBoostFuel: Hb(0),
          flight: Hb({
            canFly: !1,
            flying: !1
          }),
          crafting: Hb({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Hb({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Hb({}),
          fullInventory: Hb(!1),
          crosshairTarget: Hb({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Hb(!0),
          freeCamera: Hb({
            allowed: !1,
            movesFly: !1
          }),
          replay: Hb(null),
          replayEdits: Hb(null),
          replayRecorder: Hb(Vb.d),
          replayVideoExporting: Hb(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: Sb,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Sb,
          setInventoryOpen: Sb,
          changeIronChestPasskey: Sb,
          dragReplayCamera: Sb,
          applyTemporaryThirdPerson: Sb,
          holdEmoteWheel: Sb,
          recordFlyingMiddleText: Sb,
          focusCrafting: Sb,
          craftRecipe: () => ({
            mr: 0,
            kA: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Sb,
          setShopOpen: Sb,
          buyShopItem: Sb,
          saveBedwarsQuickBuy: Sb,
          lobbyManage: Sb,
          sendChatMessage: () => !1,
          ignorePlayer: Sb,
          reportPlayer: Sb,
          reportWorldCodeChat: Sb,
          requestDiscordReportKey: Sb,
          reportLobbyOrGame: Sb,
          playEmote: Sb,
          updateMyCosmetic: Sb,
          writeOnBoard: Sb,
          writeBook: Sb,
          writeNameTag: Sb,
          setCustomLobbyBlock: Sb,
          openIronChest: Sb,
          sendCodeCollab: Sb,
          clickCodeBlock: Sb,
          bindCustomButtonKeys: Sb,
          pressCustomButton: Sb,
          moveReplayFreecam: Sb,
          holdReplayFreecamVertical: Sb,
          respawn: Sb,
          wakeUp: Sb,
          requestLeaderboard: Sb,
          completeTask: Sb,
          setServerCookie: Sb,
          achievementRequest: Sb,
          answerUiRequest: Sb,
          chooseRewardedAd: Sb,
          setCameraZoom: Sb,
          setFreeCameraMovesFly: Sb,
          setBlockHighlight: Sb,
          setCrosshairInteractPrompt: Sb,
          setLookSensitivity: Sb,
          replayAction: Sb,
          setReplayPlaying: Sb,
          seekReplay: Sb,
          setReplayCameraMode: Sb,
          syncReplayCameraMode: Sb,
          setReplayCameraKeyframe: Sb,
          moveReplayCameraKeyframe: Sb,
          deleteReplayCameraKeyframes: Sb,
          setReplayPlaybackMark: Sb,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Sb,
          exportReplayVideo: Sb,
          toggleRecording: Sb,
          saveClip: Sb,
          setRecorderPrefs: Sb,
          setReplayViewerOpen: Sb
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Yb.b,
          worldCodeAiGameState: () => Yb.d
        },
        lookups: {
          localPos: () => rb,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  6824: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      i: () => Hb,
      k: () => rb
    });
    var Yb = Qb(3789),
      Vb = Qb(6830);

    function Hb(bb) {
      let {
        action: Lb,
        flags: Qb
      } = bb;
      return "mid-fire" === Lb && 0 !== (Qb & Yb.b.AltLeftClick)
    }
    const Sb = new Set;

    function rb(bb) {
      return Sb.add(bb), () => {
        Sb.delete(bb)
      }
    }

    function fb(bb) {
      const Lb = Vb.d[255 & bb];
      if (void 0 === Lb) return;
      const Qb = bb >>> 8 & 255,
        Hb = {
          action: Lb,
          down: 0 !== (Qb & Yb.b.Down),
          flags: Qb,
          press: bb >>> 16
        };
      for (const Yb of Sb) Yb(Hb)
    }
  },
  40156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => wb,
      g: () => ib,
      k: () => mb
    });
    var Yb = Qb(23),
      Vb = Qb(3789),
      Hb = Qb(3796),
      Sb = Qb(3798),
      rb = Qb(3961),
      fb = Qb(30);

    function mb(bb, Lb) {
      return (!(0, Sb.e)() || 0 === bb && 0 === Lb) && (0, Hb.s)(Vb.f.Joystick, 0, bb, Lb, 0)
    }
    const Ab = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Fb(bb) {
      return bb.classList.contains("TouchKeyHit") && Xb() ? null : bb.firstElementChild
    }

    function wb(bb) {
      return bb.classList.contains("TouchKeyHit") && !bb.classList.contains("CanvasZone") ? {
        whole: !Xb(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Gb(Fb(bb))
      }
    }

    function Xb() {
      return document.documentElement.classList.contains(rb.h)
    }

    function Gb(bb) {
      return !(bb instanceof HTMLElement) || bb.offsetWidth <= 0 || bb.offsetHeight <= 0 ? null : {
        width: bb.offsetWidth,
        height: bb.offsetHeight
      }
    }

    function Tb(bb, Lb) {
      const Qb = bb => Math.min(65535, Math.round(4 * bb));
      return (Qb(bb) | Qb(Lb) << 16) >>> 0
    }

    function kb(bb) {
      return {
        x: bb.left + bb.width / 2,
        y: bb.top + bb.height / 2,
        radius: Math.min(bb.width, bb.height) / 2
      }
    }
    const ib = new class {
      constructor(bb) {
        this.write = bb, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Lb ? this.elements.set(bb, {
          element: Lb,
          hidden: Qb
        }) : this.elements.delete(bb), this.measureOne(bb)
      }
      measure() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = bb.left, this.canvasTop = bb.top;
        for (const Lb of this.elements.keys()) this.measureOne(Lb)
      }
      hitZone(bb, Lb) {
        let Qb = null,
          Yb = 1;
        for (const Vb of this.elements.keys()) {
          const Hb = this.shown(Vb);
          if (!Hb) continue;
          const {
            rect: Sb,
            element: rb
          } = Hb, fb = kb(Sb), mb = Math.max(0, Sb.width / 2 - fb.radius), Ab = Math.max(0, Sb.height / 2 - fb.radius), wb = Math.max(0, Math.abs(bb - fb.x) - mb), Xb = Math.max(0, Math.abs(Lb - fb.y) - Ab), Tb = rb.firstElementChild;
          let ib = Math.hypot(wb, Xb) / fb.radius;
          const ab = Gb(Fb(rb));
          ab && (ib = Math.min(ib, Math.max(2 * Math.abs(bb - fb.x) / ab.width, 2 * Math.abs(Lb - fb.y) / ab.height))), ib < Yb && (Qb = {
            code: Vb,
            element: rb,
            key: Tb,
            ...fb
          }, Yb = ib)
        }
        return Qb
      }
      measureOne(bb) {
        const Lb = this.shown(bb);
        if (!Lb) return void this.write(Vb.f.TouchZone, bb, 0, 0, 0);
        const {
          rect: Qb,
          element: Yb
        } = Lb, Hb = kb(Qb);
        this.write(Vb.f.TouchZone, bb, Hb.x - this.canvasLeft, Hb.y - this.canvasTop, Tb(Qb.width, Qb.height));
        const Sb = Gb(Fb(Yb));
        this.write(Vb.f.TouchZone, 256 | bb, 0, 0, Sb ? Tb(Sb.width, Sb.height) : 0)
      }
      shown(bb) {
        const Lb = this.elements.get(bb),
          Qb = Yb.c.get("worldPanelHud");
        if (!Lb || Lb.hidden || "none" === Qb) return null;
        const Vb = Lb.element.getBoundingClientRect();
        return Vb.width <= 0 || Vb.height <= 0 ? null : {
          rect: Vb,
          element: Lb.element
        }
      }
    }(Hb.s);
    (0, fb.j)(rb.f, (() => {
      ib.measure()
    }))
  },
  44869: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      e: () => mb
    });
    var Yb = Qb(44877),
      Vb = Qb(42740),
      Hb = Qb(39924),
      Sb = Qb(39335),
      rb = Qb(39491);
    const fb = Yb.d.timeForPlayerToConnect - 1e4;
    async function mb(bb, Lb, Qb, Yb) {
      let fb;
      try {
        fb = await bb.getTrafficCode()
      } catch (Gb) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Gb), new rb.w(Gb)
      }
      const {
        gameNameWithVariation: mb,
        lobbyName: Ab
      } = Lb, Fb = () => {
        const Lb = (0, Hb.c)(bb, mb, Ab, fb, (bb => {
          var Lb;
          return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.isUsingCustomGameTexturePack(bb)) && void 0 !== Lb && Lb
        }));
        Lb.joinOptions.wasmClient = !0;
        const Vb = (0, Sb.E)();
        return null !== Vb && (Lb.joinOptions.renderBackend = Vb), Lb.joinOptions.joinAdHold = Yb, Lb
      }, {
        roomName: wb,
        joinOptions: Xb
      } = Fb();
      return {
        endpoint: Lb.endpoint,
        roomName: wb,
        joinOptions: Xb,
        session: {
          gameNameWithVariation: mb,
          lobbyName: Ab,
          playerDbId: bb.whamm
        },
        optionsAfterRefusal: async Lb => await (0, Vb.c)(bb, Lb) ? Fb().joinOptions : null
      }
    }
  },
  39147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ab,
      d: () => Fb,
      e: () => Tb,
      h: () => Xb,
      j: () => wb,
      n: () => lb,
      p: () => kb,
      q: () => ib,
      s: () => Gb
    });
    const Yb = 30,
      Vb = 4;
    let Hb = 0,
      Sb = [],
      rb = !1,
      fb = !1,
      mb = Number.NEGATIVE_INFINITY,
      Ab = [];

    function Fb() {
      0 === Hb && (rb = !1, fb = !1), Hb++;
      let bb = !1;
      return () => {
        bb || (bb = !0, Hb--)
      }
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb;
      Hb + Sb.length === 0 && (rb = !1);
      const Lb = {
        fps: bb
      };
      return Sb.push(Lb), () => {
        const bb = Sb.indexOf(Lb);
        bb >= 0 && Sb.splice(bb, 1)
      }
    }

    function Xb(bb) {
      bb && (fb = !0)
    }

    function Gb() {
      return fb
    }

    function Tb(bb) {
      rb = bb
    }

    function kb() {
      return Hb > 0
    }

    function ib(bb) {
      return !(Hb + Sb.length > 0 && (rb || bb - mb < 1e3 / Math.min(Hb > 0 ? Yb : 1 / 0, ...Sb.map((bb => bb.fps))) - Vb)) && (mb = bb, !0)
    }

    function ab(bb) {
      return Ab.push(bb), () => {
        Ab = Ab.filter((Lb => Lb !== bb))
      }
    }

    function lb() {
      if (0 === Ab.length) return;
      const bb = Ab;
      Ab = [];
      for (const Qb of bb) try {
        Qb()
      } catch (Lb) {
        console.warn("[bloxd-previews] an after-draw callback threw", Lb)
      }
    }
  },
  7081: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Sb(bb, Lb)
    }

    function Vb(bb, Lb) {
      return Sb(Hb(bb), Hb(Lb))
    }

    function Hb(bb) {
      var Lb, Qb, Yb, Vb, Hb;
      return {
        textureOverrides: null !== (Lb = bb.textureOverrides) && void 0 !== Lb ? Lb : {},
        modelOverrides: null !== (Qb = bb.modelOverrides) && void 0 !== Qb ? Qb : {},
        skyBoxes: null !== (Yb = bb.skyBoxes) && void 0 !== Yb ? Yb : {},
        customCss: null !== (Vb = bb.customCss) && void 0 !== Vb ? Vb : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Hb = bb.animations) && void 0 !== Hb ? Hb : {}
      }
    }

    function Sb(bb, Lb) {
      if (bb === Lb) return !0;
      if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
      const Qb = bb,
        Yb = Lb,
        Vb = Object.keys(Qb);
      return Vb.length === Object.keys(Yb).length && Vb.every((bb => Object.prototype.hasOwnProperty.call(Yb, bb) && Sb(Qb[bb], Yb[bb])))
    }
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Yb
    })
  },
  44906: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => xb,
      f: () => Nb,
      i: () => Tb,
      m: () => Gb
    });
    var Yb = Qb(2288),
      Vb = Qb(1497),
      Hb = Qb(42733),
      Sb = Qb(8486),
      rb = Qb(39511),
      fb = Qb(39491);
    const mb = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Ab = 3,
      Fb = [500, 1500];

    function wb(bb) {
      const Lb = new URL(bb);
      return {
        secure: "https:" === Lb.protocol || "wss:" === Lb.protocol,
        host: Lb.host,
        pathname: Lb.pathname.replace(/\/+$/, ""),
        search: Lb.searchParams.toString()
      }
    }

    function Xb(bb, Lb, Qb) {
      const {
        secure: Yb,
        host: Vb,
        pathname: Hb,
        search: Sb
      } = wb(bb);
      return `${Yb?"https":"http"}://${Vb}${Hb}/matchmake/${Lb}/${encodeURIComponent(Qb)}${Sb?`?${Sb}`:""}`
    }

    function Gb(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = Lb.protocol) && void 0 !== Qb ? Qb : "ws";
      if ("ws" !== Yb) throw new Error(`seat reservation asks for the ${Yb} transport`);
      const {
        secure: Vb,
        host: Hb,
        pathname: Sb,
        search: rb
      } = wb(bb), fb = new URLSearchParams(rb);
      fb.append("sessionId", Lb.sessionId), Lb.reconnectionToken && fb.append("reconnectionToken", Lb.reconnectionToken);
      return `${Vb?"wss":"ws"}://${Lb.room.publicAddress||`${Hb}${Sb}`}/${Lb.room.processId}/${Lb.room.roomId}?${fb.toString()}`
    }
    async function Tb(bb, Lb, Qb) {
      var rb;
      let mb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const wb = null !== (rb = mb.sleep) && void 0 !== rb ? rb : Yb.e,
        Gb = new Vb.c(mb.signal),
        Tb = new Sb.e((() => {
          (0, Vb.j)(Gb.controller, new Sb.f("seat"))
        })),
        {
          signal: lb
        } = Gb;
      try {
        const Yb = await (0, Hb.g)((() => async function(bb, Lb, Qb, Yb) {
          var Hb;
          const {
            signal: Sb,
            sleep: rb
          } = Yb, mb = Xb(bb, "joinOrCreate", Lb), wb = JSON.stringify(Qb);
          let Gb = null;
          for (let Xb = 0; Xb < Ab; Xb++) {
            var Tb;
            if (Xb > 0) await rb(null !== (Tb = Fb[Xb - 1]) && void 0 !== Tb ? Tb : 1500, Sb);
            let bb;
            (0, Vb.t)(Sb);
            try {
              bb = await ib(mb, wb, Yb)
            } catch (lb) {
              (0, Vb.t)(Sb), Gb = kb(lb);
              continue
            }
            const {
              response: Lb,
              answer: Qb,
              refusal: Hb,
              lost: Ab
            } = bb;
            if (null === Ab) {
              if (null !== Hb) throw ab(Hb, Qb);
              if (Lb.ok && null !== Qb && zb(Qb)) return Qb;
              Gb = new fb.v(`seat request answered HTTP ${Lb.status}${null===Qb?" without JSON":" without a seat"}`, !1, void 0, Lb.status)
            } else Gb = kb(Ab.error)
          }
          throw null !== (Hb = Gb) && void 0 !== Hb ? Hb : new fb.v("seat request made no attempt", !1)
        }(bb, Lb, Qb, {
          ...mb,
          signal: lb,
          sleep: wb
        })), lb, wb);
        return Tb.answered(), Yb
      } finally {
        Tb.stop(), Gb.unfollow()
      }
    }

    function kb(bb) {
      return new fb.v(bb instanceof Error ? bb.message : String(bb), !0, bb)
    }
    async function ib(bb, Lb, Qb) {
      var Yb;
      const {
        signal: Hb
      } = Qb, Sb = null !== (Yb = Qb.fetch) && void 0 !== Yb ? Yb : fetch, rb = await Sb(bb, {
        method: "POST",
        headers: {
          ...mb,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Lb,
        credentials: "include",
        signal: Hb
      }), {
        answer: fb,
        lost: Ab
      } = await async function(bb) {
        try {
          const Lb = await bb.json();
          return {
            answer: "object" === typeof Lb && null !== Lb ? Lb : null,
            lost: null
          }
        } catch (Lb) {
          return {
            answer: null,
            lost: Lb instanceof SyntaxError ? null : {
              error: Lb
            }
          }
        }
      }(rb), Fb = null !== fb && "string" === typeof fb.error ? fb.error : null;
      var wb;
      null !== Fb && (null === (wb = Qb.onRefusal) || void 0 === wb || wb.call(Qb));
      return (0, Vb.t)(Hb), {
        response: rb,
        answer: fb,
        refusal: Fb,
        lost: Ab
      }
    }

    function ab(bb, Lb) {
      return new fb.n(bb, "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.code) ? Lb.code : 0, (0, rb.l)(bb).text)
    }
    class lb extends Error {
      constructor(bb, Lb) {
        super(bb), this.code = Lb, this.name = "SeatHttpError"
      }
    }
    async function Nb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Vb,
        answer: Hb,
        refusal: Sb,
        lost: rb
      } = await ib(Xb(bb, "reconnect", Lb), JSON.stringify({
        reconnectionToken: Qb
      }), Yb);
      if (null !== rb) throw rb.error;
      if (!Vb.ok) {
        const bb = null !== Hb && "number" === typeof Hb.code && 0 !== Hb.code ? Hb.code : Vb.status;
        throw new lb(`the seat's reconnect was refused: ${null!==Sb&&void 0!==Sb?Sb:`HTTP ${Vb.status}`}`, bb)
      }
      if (null !== Sb) throw ab(Sb, Hb);
      if (null === Hb || !zb(Hb)) throw new Error("the seat's reconnect answered " + (null === Hb ? "without JSON" : "without a seat"));
      return {
        ...Hb,
        reconnectionToken: Qb
      }
    }
    const sb = 10;

    function xb(bb) {
      if (bb.byteLength < 2 || bb[0] !== sb) return null;
      const Lb = 2 + bb[1];
      return Lb > bb.byteLength ? null : (new TextDecoder).decode(bb.subarray(2, Lb))
    }

    function zb(bb) {
      const Lb = bb.room;
      return "string" === typeof bb.sessionId && "object" === typeof Lb && null !== Lb && "string" === typeof Lb.roomId && "string" === typeof Lb.processId && "string" === typeof Lb.name
    }
  },
  7074: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => rb
    });
    var Yb = Qb(2737),
      Vb = Qb(7081);
    let Hb = null;

    function Sb(bb) {
      Hb = {
        pack: bb.metaData.id === Yb.c ? null : bb
      }
    }

    function rb(bb) {
      return !(null === Hb || !(0, Vb.f)(Hb.pack, bb)) && (Hb = null, !0)
    }
  },
  41307: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => jb,
      c: () => Ib,
      f: () => eb,
      j: () => Eb,
      n: () => hb,
      r: () => tb,
      v: () => Jb
    });
    var Yb = Qb(41314),
      Vb = Qb(63),
      Hb = Qb(7);

    function Sb(bb, Lb) {
      for (let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Qb + Lb.length <= bb.length; Qb++) {
        let Yb = 0;
        for (; Yb < Lb.length && bb[Qb + Yb] === Lb[Yb];) Yb++;
        if (Yb === Lb.length) return Qb
      }
      return -1
    }
    const rb = ["chrome-extension", "extension"],
      fb = ["http", "https", "ws", "wss", "ftp"],
      mb = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Ab = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Fb(bb) {
      const Lb = Sb("ABCDEFGHIJKLMNOPQRSTUVWXYZ", bb);
      return -1 === Lb ? bb : "abcdefghijklmnopqrstuvwxyz" [Lb]
    }

    function wb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < Yb.length; Vb++)
        if (Qb - Lb === Yb[Vb].length && Sb(bb, Yb[Vb], Lb) === Lb) return !0;
      return !1
    }

    function Xb(bb, Lb) {
      const Qb = Sb(bb, "://");
      if (-1 === Qb) return bb;
      let Yb = "";
      for (let Sb = 0; Sb < Qb; Sb++) Yb += Fb(bb[Sb]);
      const Vb = Yb + "://";
      let Hb = "";
      for (let Sb = Qb + 3; Sb < bb.length && (":" !== bb[Sb] || "[" === Hb[0]); Sb++) Hb += Fb(bb[Sb]);
      if ("" === Hb) return Vb;
      if (function(bb, Lb) {
          for (let Qb = Sb(bb, Lb); - 1 !== Qb; Qb = Sb(bb, Lb, Qb + 1))
            for (let Yb = Qb + Lb.length; Yb < bb.length; Yb++) {
              const Lb = bb[Yb];
              if ("@" === Lb) return !0;
              if ("/" === Lb || "\n" === Lb || " " === Lb || "?" === Lb || "#" === Lb) break
            }
          return !1
        }(Lb, bb)) return Vb + "-";
      const Xb = wb(Yb, 0, Yb.length, fb);
      if (Xb && "[" === Hb[0]) return Vb + "ip";
      for (let Sb = 0; Sb < Hb.length; Sb++)
        if (!((Gb = Hb[Sb]) >= "a" && Gb <= "z" || Gb >= "0" && Gb <= "9" || "." === Gb || "-" === Gb || "_" === Gb)) return Vb + "-";
      var Gb;
      return wb(Yb, 0, Yb.length, rb) ? Vb + Hb : Vb + (Xb ? function(bb) {
        let Lb = bb.length;
        Lb > 0 && "." === bb[Lb - 1] && Lb--;
        let Qb = 0,
          Yb = -1,
          Vb = -1;
        for (let rb = 0; rb < Lb; rb++) "." === bb[rb] && (Vb = Yb, Yb = Qb, Qb = rb + 1);
        let Hb = Qb < Lb;
        for (let rb = Qb; rb < Lb; rb++) Hb = Hb && bb[rb] >= "0" && bb[rb] <= "9";
        if (Hb || Lb - Qb > 2 && "0" === bb[Qb] && "x" === bb[Qb + 1]) return "ip";
        if (-1 === Yb || wb(bb, Qb, Lb, mb)) return "local";
        let Sb = "";
        for (let rb = Lb - Qb === 2 && wb(bb, Yb, Qb - 1, Ab) && -1 !== Vb ? Vb : Yb; rb < Lb; rb++) Sb += bb[rb];
        return Sb
      }(Hb) : "-")
    }
    const Gb = /[(@\s]([^\s(@]+)$/,
      Tb = /:\d/;

    function kb(bb) {
      return "(" === bb || ")" === bb || "@" === bb || "," === bb || " " === bb || "\t" === bb
    }

    function ib(bb, Lb) {
      let Qb = Lb;
      for (; Qb > 0 && !kb(bb[Qb - 1]);) Qb--;
      let Yb = Lb;
      for (; Yb < bb.length && !kb(bb[Yb]);) Yb++;
      let Vb = "";
      for (let Hb = Qb; Hb < Yb; Hb++) Vb += bb[Hb];
      return Vb
    }
    const ab = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      lb = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Nb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      sb = ".user.js";
    const xb = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function zb(bb, Lb) {
      let Qb = "";
      for (let Yb = Lb.index + Lb[0].length; Yb < bb.length; Yb++) Qb += bb[Yb];
      return Qb
    }

    function Pb(bb, Lb) {
      return 0 === Sb(Lb[0], Vb.c) ? function(bb, Lb) {
        if (function(bb, Lb) {
            const Qb = "blob:",
              Yb = Lb.index - 5;
            let Vb = 0;
            for (; Yb >= 0 && Vb < 5 && bb[Yb + Vb] === Qb[Vb];) Vb++;
            return 5 === Vb
          }(bb, Lb)) return "blob:" + Vb.c;
        const Qb = (0, Hb.k)(Hb.Y, xb, [zb(bb, Lb)]);
        return Vb.c + (null === Qb ? "" : Qb[1])
      }(bb, Lb) : Xb(Lb[0], bb)
    }

    function gb(bb, Lb) {
      let Qb = 0;
      for (; Qb < ab.length && ab[Qb].origin !== Lb[0];) Qb++;
      if (Qb === ab.length) return Pb(bb, Lb);
      const Yb = (0, Hb.k)(Hb.Y, lb, [zb(bb, Lb)]),
        Vb = null === Yb ? "" : function(bb) {
          let Lb = bb.length,
            Qb = 0;
          for (; Qb < sb.length && Lb > sb.length && bb[Lb - sb.length + Qb] === sb[Qb];) Qb++;
          Qb === sb.length && (Lb -= sb.length);
          let Yb = "",
            Vb = !1;
          for (let Hb = 0; Hb < Lb; Hb++) {
            let Lb = bb[Hb];
            "+" === Lb ? Lb = " " : "%" === Lb && (Lb = "2" === bb[Hb + 1] && "0" === bb[Hb + 2] ? " " : "_", Hb += 2), -1 !== Sb(Nb, Lb) ? (Yb += Lb, Vb = !1) : Vb || (Yb += "_", Vb = !0)
          }
          return Yb
        }(Yb[1]);
      return "" === Vb ? Lb[0] : ab[Qb].tag + " " + Vb
    }

    function Jb(bb, Lb) {
      return (0, Yb.H)(Kb(bb, Lb))
    }

    function eb(bb, Lb, Qb) {
      const Hb = (0, Vb.f)(bb);
      let rb = 0;
      for (; rb < Qb && -1 === Sb(Hb, Lb[rb]);) rb++;
      return (0, Yb.o)(Kb(Hb, rb < Qb ? Lb[rb] : null))
    }

    function Kb(bb, Lb) {
      var Qb;
      const Yb = /[^\n]+/g,
        Vb = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        rb = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let fb = null,
        mb = null,
        Ab = (0, Hb.k)(Hb.Y, Yb, [bb]);
      for (; null !== Ab;) {
        const Qb = (0, Hb.k)(Hb.Y, Vb, [Ab[0]]),
          Fb = null === Lb ? -1 : Sb(Ab[0], Lb);
        if (-1 !== Fb) {
          if (null !== Qb) return gb(Ab[0], Qb);
          const bb = ib(Ab[0], Fb),
            Lb = (0, Hb.k)(Hb.Y, Gb, [Ab[0]]),
            Yb = null !== (0, Hb.k)(Hb.Y, Tb, [bb]) ? bb : null === Lb ? null : Lb[1],
            Vb = null === Yb ? null : (0, Hb.k)(Hb.Y, rb, [Yb]);
          if (null !== Vb && "" !== Vb[1]) return Vb[1]
        }
        null !== Qb && (null === fb ? fb = Qb[0] : null === mb && Qb[0] !== fb && (mb = Pb(Ab[0], Qb))), Ab = (0, Hb.k)(Hb.Y, Yb, [bb])
      }
      return null !== (Qb = mb) && void 0 !== Qb ? Qb : null === fb ? "none" : "own"
    }
    const pb = /:(\d+):(\d+)\)?$/;

    function Mb(bb, Lb) {
      const Qb = (0, Hb.k)(Hb.Y, pb, [Lb]);
      return null === Qb ? bb : bb + ":" + Qb[1] + ":" + Qb[2]
    }

    function ob(bb) {
      const Lb = /[^\n]+/g,
        Qb = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Yb = null,
        Vb = "",
        rb = !1,
        fb = (0, Hb.k)(Hb.Y, Lb, [bb]);
      for (; null !== fb;) {
        const mb = (0, Hb.k)(Hb.Y, Qb, [fb[0]]),
          Ab = null === mb ? (0, Hb.k)(Hb.Y, Gb, [fb[0]]) : null,
          Fb = null !== Ab && null !== (0, Hb.k)(Hb.Y, Tb, [Ab[1]]) && 0 !== Sb(Ab[1], "wasm:") ? Ab[1] : null;
        if (null === Yb) null !== mb ? (Yb = mb[2], Vb = mb[4]) : null !== Fb && (Yb = "");
        else if (null !== mb) {
          if (rb = !0, "" !== mb[1]) return {
            reader: "inline",
            frame: Mb("blob", fb[0])
          };
          if (mb[2] !== Yb) {
            const bb = "moz-extension" === mb[3] || "safari-web-extension" === mb[3];
            let Lb = "";
            for (let Qb = 0; Qb < mb[5].length && Qb < 20; Qb++) Lb += mb[5][Qb];
            return {
              reader: bb ? mb[3] : mb[2],
              frame: Mb("" === Lb ? "-" : Lb, fb[0])
            }
          }
          if (mb[4] !== Vb) return {
            reader: "inline",
            frame: Mb("inline", fb[0])
          }
        } else if (null !== Fb) {
          const bb = -1 !== Sb(fb[0], "userscript") || -1 !== Sb(fb[0], ".user.js");
          return {
            reader: bb ? "userscript" : "inline",
            frame: Mb(bb ? "userscript" : "eval", fb[0])
          }
        }
        fb = (0, Hb.k)(Hb.Y, Lb, [bb])
      }
      const mb = rb ? "own" : "unknown";
      return {
        reader: mb,
        frame: mb
      }
    }

    function jb(bb) {
      return (0, Yb.l)(Xb(ob(bb).reader, bb))
    }

    function Ib(bb, Lb) {
      return (0, Yb.i)(Cb(Lb), ob(bb).frame)
    }

    function Eb(bb, Lb) {
      if (null === bb) return null;
      let Qb = "";
      for (let Yb = Sb(bb, "://") + 3; Yb < bb.length && "/" !== bb[Yb]; Yb++) Qb += bb[Yb];
      return (0, Yb.r)(Qb, Lb)
    }
    const Ob = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Bb(bb) {
      let Lb = "",
        Qb = 0,
        Yb = 0;
      for (let Vb = 0; Vb <= bb.length; Vb++)
        if (Vb === bb.length || "\n" === bb[Vb]) {
          let rb = "";
          for (let Lb = Yb; Lb < Vb; Lb++) rb += bb[Lb];
          if (1 === Qb && null !== (0, Hb.k)(Hb.Y, Ob, [rb])) {
            Yb = Vb + 1;
            continue
          }
          1 === Qb ? Qb = 2 : 0 === Qb && -1 !== Sb(rb, "://") && (Qb = 1), Lb += rb + "\n", Yb = Vb + 1
        } return Lb
    }

    function hb(bb) {
      const Lb = Bb(bb);
      return (0, Yb.E)(Xb(ob(Lb).reader, Lb))
    }

    function tb(bb, Lb) {
      return (0, Yb.C)(Cb(Lb), ob(Bb(bb)).frame)
    }

    function Cb(bb) {
      if ("string" !== typeof bb || 0 === bb.length) return "-";
      let Lb = 2166136261;
      const Qb = bb.length < 4096 ? bb.length : 4096;
      for (let Vb = 0; Vb <= Qb; Vb++) Lb ^= Vb === Qb ? bb.length : (0, Hb.k)(Hb.eb, bb, [Vb]), Lb = Lb + (Lb << 1) + (Lb << 4) + (Lb << 7) + (Lb << 8) + (Lb << 24) >>> 0;
      let Yb = "";
      for (let Vb = 28; Vb >= 0; Vb -= 4) Yb += "0123456789abcdef" [Lb >>> Vb & 15];
      return Yb
    }
  },
  39189: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    const Yb = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36612: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Yb
    });
    const Yb = "bloxd-wasm-joined",
      Vb = "bloxd-wasm-first-view"
  },
  44865: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      followPageUiPack: () => mw,
      loadGameAheadOfCode: () => LA,
      packForGame: () => fw,
      playWasmGame: () => sw,
      prefetchWasmPreviews: () => Wm,
      setGamePackConfirm: () => AF,
      startWasmPlay: () => Gw,
      startWasmPreviews: () => ym
    });
    var Yb = Qb(901),
      Vb = Qb(1513),
      Hb = Qb(725),
      Sb = Qb(42765),
      rb = Qb(2415),
      fb = Qb(30),
      mb = Qb(6362),
      Ab = Qb(1664),
      Fb = Qb(2159),
      wb = Qb(1676),
      Xb = Qb(36990),
      Gb = Qb(1589),
      Tb = Qb(11198),
      kb = Qb(885),
      ib = Qb(4983),
      ab = Qb(2279),
      lb = Qb(5026);
    let Nb = null,
      sb = null,
      xb = null,
      zb = !1,
      Pb = "previews",
      gb = null,
      Jb = !1,
      eb = 0;

    function Kb(bb) {
      Pb = bb
    }

    function pb(bb) {
      var Lb;
      const Qb = bb instanceof Error ? bb.name : null;
      return null !== (Lb = kb.e.find((bb => bb === Qb))) && void 0 !== Lb ? Lb : "other"
    }

    function Mb() {
      Nb ??= performance.now()
    }

    function ob(bb) {
      sb ??= performance.now(), gb = bb, eb > 0 && jb()
    }

    function jb() {
      null !== sb && null !== gb && (0, Gb.V)("wasm_loaded", sb, `${gb}:${(0,ib.l)()}`)
    }
    const Ib = {
      ready: () => {
        ab.d.markAdmissionAwaited()
      },
      adEnded: () => {
        ab.d.markJoinAdEnded()
      },
      admitted: () => {
        ab.d.markAdmitted()
      }
    };
    var Eb = Qb(42901),
      Ob = Qb(42866),
      Bb = Qb(39928),
      hb = Qb(1868),
      tb = Qb(42733),
      Cb = Qb(11149),
      qb = Qb(8486),
      ub = Qb(43668),
      cb = Qb(6805),
      yb = Qb(39482),
      Wb = Qb(44828),
      Db = Qb(44786);
    const Ub = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function Zb(bb) {
      const Lb = {
        ...Wb.d[bb]
      };
      for (const Qb of Object.keys(Ub[bb])) delete Lb[Qb];
      return Lb
    }

    function nb() {
      var bb, Lb;
      return null === (bb = null === (Lb = (0, yb.e)()) || void 0 === Lb ? void 0 : Lb.localPlayerAlive()) || void 0 === bb || bb
    }

    function vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = (0, yb.e)()) || void 0 === Lb ? void 0 : Lb.localDeaths()) && void 0 !== bb ? bb : null
    }
    const Rb = {
        current: nb,
        watch: bb => {
          let Lb = nb(),
            Qb = vb();
          return (0, cb.w)((() => {
            const Yb = nb(),
              Vb = vb(),
              Hb = null !== Vb && null !== Qb && Vb !== Qb;
            Qb = Vb, Hb ? (Lb || bb(!0), bb(!1), Yb && bb(!0), Lb = Yb) : Yb !== Lb && (Lb = Yb, bb(Yb))
          }))
        }
      },
      db = {
        states: {
          ...Zb("states"),
          localPlayerAlive: Rb
        },
        events: {
          ...Zb("events"),
          localPlayerAliveSet: {
            watch: Rb.watch
          }
        },
        commands: {
          ...Zb("commands"),
          respawn: () => {
            var bb;
            null === (bb = (0, yb.e)()) || void 0 === bb || bb.respawn()
          },
          playEmote: bb => {
            var Lb;
            null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.send(Db.e.PlayEmote, (0, Db.K)({
              PA: bb
            }))
          },
          applyTemporaryThirdPerson: bb => {
            var Lb;
            let {
              durationMs: Qb
            } = bb;
            null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.thirdPersonFor(Qb)
          },
          bindCustomButtonKeys: bb => {
            var Lb;
            null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.bindCustomButtonKeys(bb)
          },
          pressCustomButton: bb => {
            var Lb;
            let {
              id: Qb,
              down: Yb
            } = bb;
            null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.pressCustomButton(Qb, Yb)
          },
          setLookSensitivity: () => {},
          wakeUp: bb => {
            const Lb = (0, Db.X)({
                aS: bb
              }),
              Qb = () => {
                const bb = (0, yb.e)();
                return !(null !== bb && void 0 !== bb && bb.isSessionLive) || bb.send(Db.e.StopSleeping, Lb)
              };
            if (!Qb()) {
              const bb = (0, cb.w)((() => {
                Qb() && bb()
              }))
            }
          },
          setCameraZoom: bb => {
            var Lb;
            null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.setCameraZoom(bb)
          }
        },
        queries: Zb("queries"),
        lookups: {
          ...Zb("lookups"),
          cameraZoom: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = (0, yb.e)()) || void 0 === Lb ? void 0 : Lb.cameraZoom()) && void 0 !== bb ? bb : 0
          }
        }
      };
    var bL = Qb(39511),
      LL = Qb(39491),
      QL = Qb(39494),
      YL = Qb(44869),
      VL = Qb(1527),
      HL = Qb(116),
      SL = Qb(6096),
      rL = Qb(3027),
      fL = Qb(1445);
    const mL = {
      VA: () => (0, VL.e)(),
      inbuiltOverwritten: () => SL.f,
      reflectApplyHit: () => fL.b,
      definerHit: () => HL.currentUrl.c,
      emitReplaced: () => (0, fb.b)(),
      confirmMesh: () => (0, rL.b)(),
      confirmMeshHitStack: () => (0, rL.e)()
    };
    var AL = Qb(39514),
      FL = Qb(44882);
    var wL = Qb(23),
      XL = Qb(2421),
      GL = Qb(2383),
      TL = Qb(2483),
      kL = Qb(1477),
      iL = Qb(1518),
      aL = Qb(39304);

    function lL() {
      return iL.f.get().getCurrentLanguageCode()
    }

    function NL(bb) {
      const Lb = () => {
        bb({
          translate: (bb, Lb) => (0, kL.z)(lL(), bb, Lb),
          keyBindingText: bb => {
            const Lb = (0, GL.m)(bb, wL.c.get("isTouchScreen"));
            return null !== Lb ? (0, kL.A)(lL(), Lb.translationKey, Lb.params) : (0, GL.j)((0, GL.l)(bb))
          },
          socialBadge: TL.i,
          hiddenNames: XL.c.shown,
          loadsFontRest: (0, aL.e)(lL())
        })
      };
      let Qb = !1;
      const Yb = () => {
        const bb = lL();
        (0, kL.m)(bb).then((() => {
          Qb || bb !== lL() || Lb()
        }))
      };
      let Vb = (0, TL.j)();
      Lb(), Yb();
      const Hb = [(0, iL.h)((() => {
        Lb(), Yb()
      })), (0, fb.j)("customBindingsChanged", Lb), (0, fb.j)("appManagerUpdated|isTouchScreen", Lb), (0, TL.c)((() => {
        const bb = (0, TL.j)();
        bb !== Vb && (Vb = bb, Lb())
      })), XL.c.subscribe(Lb)];
      return () => {
        Qb = !0;
        for (const bb of Hb) bb()
      }
    }
    var sL = Qb(1479),
      xL = Qb(6003),
      zL = Qb(39571);
    const PL = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: sL.wasmScreens
    };
    let gL = null;

    function JL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === gL ? function(bb) {
        var Lb, Qb;
        let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Vb, Hb] = bb.split(":"), Sb = null !== (Lb = null === (Qb = PL[Vb]) || void 0 === Qb ? void 0 : Qb[Hb]) && void 0 !== Lb ? Lb : bb;
        return Sb.replace(/\{\{(\w+)\}\}/g, ((bb, Lb) => {
          var Qb;
          return null !== (Qb = Yb[Lb]) && void 0 !== Qb ? Qb : bb
        }))
      }(bb, Lb) : gL(bb, Lb)
    }

    function eL(bb, Lb) {
      (0, xL.d)();
      const Qb = document.createElement("div");
      Qb.setAttribute("role", "alertdialog"), Qb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Yb = document.createElement("div");
      Yb.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Vb = document.createElement("h2");
      Vb.textContent = JL(bb.title);
      const Hb = document.createElement("p");
      if (Hb.textContent = JL(bb.help, bb.helpValues), Hb.style.whiteSpace = "pre-line", Yb.append(Vb, Hb), bb.discordLink) {
        const bb = document.createElement("a");
        bb.href = zL.b, bb.target = "_blank", bb.rel = "noreferrer", bb.style.color = "#8ab4ff", bb.textContent = JL("wasmScreens:reportOnDiscord"), Yb.append(bb)
      }
      const Sb = document.createElement("div");
      return Sb.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Yb.append(Sb), Qb.append(Yb), document.body.append(Qb), new Promise((Yb => {
        const Vb = bb => {
            null === Lb || void 0 === Lb || Lb.removeEventListener("abort", Hb), Qb.remove(), Yb(bb)
          },
          Hb = () => {
            Vb(!1)
          };
        null === Lb || void 0 === Lb || Lb.addEventListener("abort", Hb, {
          once: !0
        });
        const rb = (bb, Lb) => {
          const Qb = document.createElement("button");
          Qb.textContent = JL(bb), Qb.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Qb.addEventListener("click", (() => {
            Vb(Lb)
          })), Sb.append(Qb)
        };
        null !== bb.cancel && rb(bb.cancel, !1), rb(bb.confirm, !0)
      }))
    }
    var KL = Qb(11147),
      pL = Qb(753),
      ML = Qb(760),
      oL = Qb(2457),
      jL = Qb(430),
      IL = Qb(2975),
      EL = Qb(39127),
      OL = Qb(2979),
      BL = Qb(42402),
      hL = Qb(6655),
      tL = Qb(44851),
      CL = Qb(1091),
      qL = Qb(1050),
      uL = Qb(1085),
      cL = Qb(5042),
      yL = Qb(2454),
      WL = Qb(3031),
      DL = Qb(39931),
      UL = Qb(967);
    var ZL = Qb(5348);
    let nL = null;
    var vL = Qb(1484),
      RL = Qb(1497),
      dL = Qb(2288),
      bQ = Qb(5923),
      LQ = Qb(5984),
      QQ = Qb(5519),
      YQ = Qb(67),
      VQ = Qb(1016),
      HQ = Qb(1115),
      SQ = Qb(1014),
      rQ = Qb(36682),
      fQ = Qb(1005),
      mQ = Qb(44890),
      AQ = Qb(6811),
      FQ = Qb(5944);
    var wQ = Qb(5956),
      XQ = Qb(40);

    function GQ(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Qb;
        const Yb = Lb(),
          Vb = bb ? Yb.getContext("webgl") : Yb.getContext("webgl2");
        return null !== Vb && (null === (Qb = Vb.getExtension("WEBGL_lose_context")) || void 0 === Qb || Qb.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var TQ = Qb(39132),
      kQ = Qb(1594),
      iQ = Qb(39910);
    const aQ = "[bloxd-wasm-client]",
      lQ = [6e4, 12e4];
    let NQ, sQ = null;

    function xQ(bb, Lb) {
      clearTimeout(NQ), sQ = bb;
      const Qb = (bb, Yb, Vb) => {
        NQ = setTimeout((() => {
          const {
            due: Vb,
            filledBefore: Hb
          } = (0, TQ.e)(), Sb = function(bb, Lb, Qb) {
            if (!(0, iQ.b)()) return "gate";
            const Yb = bb.joined();
            return null === Yb ? "no-game" : Yb !== sQ ? "other-game" : bb.halted() ? "halted" : Lb > 0 ? null : Qb > 0 ? "filled-before" : "none-listed"
          }(Lb, Vb, Hb);
          if ((0, kQ.logClientMeasurement)("wasm_cache_fill", {
              due: Vb,
              filledBefore: Hb,
              atS: Yb / 1e3
            }, {
              result: null !== Sb && void 0 !== Sb ? Sb : "filling"
            }), null === Sb) {
            console.info(`${aQ} wasm cache fill: downloading ${Vb} module(s) for the HTTP cache, ${Yb/1e3} s after playable`);
            const bb = performance.now();
            return void(0, TQ.i)().then((Lb => {
              let {
                downloaded: Qb,
                failed: Yb
              } = Lb;
              const Vb = (0, TQ.e)().due,
                Hb = Math.round(performance.now() - bb),
                Sb = Yb > 0 ? "failed" : Vb > 0 ? "left" : "filled";
              (0, kQ.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Qb,
                failed: Yb,
                left: Vb,
                ms: Hb
              }, {
                result: Sb
              }), console.info(`${aQ} wasm cache fill ${Sb}: ${Qb} downloaded, ${Yb} failed, ${Vb} still due, ${Hb} ms`)
            }))
          }
          const rb = "gate" === Sb ? void 0 : lQ[bb + 1],
            fb = `${aQ} wasm cache fill skipped: ${Sb}, ${Yb/1e3} s after playable, ${`${Vb} module(s) due, ${Hb} filled before`}${void 0===rb?"":"; checking again later"}`;
          "none-listed" === Sb || "filled-before" === Sb ? console.info(fb) : "gate" !== Sb && console.warn(fb), void 0 !== rb && Qb(bb + 1, rb, rb - Yb)
        }), Vb)
      };
      Qb(0, lQ[0], lQ[0])
    }
    var zQ = Qb(1231);
    var PQ = Qb(41283),
      gQ = Qb(44892);
    class JQ {
      constructor(bb, Lb, Qb) {
        this.showView = bb, this.holdForAd = Lb, this.render = Qb
      }
      pointerUnlockRequestsChanged() {
        (0, mQ.A)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, mQ.q)())
        }]
      }
      setGameViewShown(bb) {
        this.showView(bb)
      }
      setGameView(bb) {
        (0, gQ.j)(bb)
      }
      videoAdHold(bb, Lb) {
        this.holdForAd(bb, Lb)
      }
      gameRender() {
        return this.render()
      }
    }
    class eQ {
      leave(bb) {
        ! function(bb) {
          if (null !== (0, wb.e)().websocketUrl) try {
            (0, cb.K)().leaveGame(bb)
          } finally {
            (0, wb.s)({
              websocketUrl: null
            })
          }
        }(bb)
      }
      isReplay() {
        return !1
      }
    }
    class KQ {
      constructor(bb) {
        this.workMs = bb
      }
      watchFrameStarts(bb) {
        return (0, cb.o)(bb)
      }
      watchFrames(bb) {
        return (0, cb.n)(bb)
      }
      watchTicks(bb) {
        return (0, cb.w)(bb)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var pQ = Qb(39573),
      MQ = Qb(1682),
      oQ = Qb(44894);

    function jQ(bb) {
      return bb >= 0 ? Math.min(1, bb) : 0
    }

    function IQ(bb, Lb) {
      const {
        fade: Qb
      } = bb;
      return null === Qb || Lb - Qb.at >= Qb.ms ? bb.volume : Qb.from + (bb.volume - Qb.from) * Math.max(0, (Lb - Qb.at) / Qb.ms)
    }

    function EQ(bb) {
      const Lb = Object.entries(bb),
        Qb = new Uint32Array(Lb.length);
      let Yb = 0;
      for (const [Sb, [, rb]] of Lb.entries()) Qb[Sb] = rb.length, Yb += rb.length;
      const Vb = new Float64Array(3 * Yb);
      let Hb = 0;
      for (const [, Sb] of Lb)
        for (const bb of Sb) Vb.set(bb, Hb), Hb += 3;
      return {
        blocks: Lb.map((bb => {
          let [Lb] = bb;
          return Lb
        })).join("\0"),
        counts: Qb,
        values: Vb
      }
    }
    class OQ {
      constructor(bb, Lb) {
        this.core = bb, this.warn = Lb, this.latest = 0
      }
      async feed() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BQ;
        const Lb = ++this.latest;
        let Qb;
        try {
          Qb = await bb()
        } catch (Yb) {
          return void(this.core.isStopped || Lb !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Yb))
        }
        Lb === this.latest && (this.core.setBlockColours(Qb) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function BQ() {
      return EQ((await Qb.e(262).then((() => Qb(37066)))).averageColors)
    }
    var hQ = Qb(6814),
      tQ = Qb(6817),
      CQ = Qb(39446),
      qQ = Qb(5313),
      uQ = Qb(39099),
      cQ = Qb(39406),
      yQ = Qb(740),
      WQ = Qb(40575),
      DQ = Qb(734),
      UQ = Qb(445),
      ZQ = Qb(39353);
    const nQ = [3e4, 12e4, 3e5];
    class vQ extends Error {}
    const RQ = {
      mobTypes: yQ.p,
      vehicleTypes: WQ.b,
      mobAiStates: yQ.n,
      playerPoses: DQ.t
    };
    var dQ = Qb(39343),
      bY = Qb(39374),
      LY = Qb(39437),
      QY = Qb(4974),
      YY = Qb(44896),
      VY = Qb(44903),
      HY = Qb(3054),
      SY = Qb(42719),
      rY = Qb(6832),
      fY = Qb(3789);
    const mY = fY.t.KeysDisabled | fY.t.LookFrozen | fY.t.ClicksSuppressed,
      AY = HY.f;
    var FY = (0, VY.b)("resumingConn");
    class wY {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = bb, this.now = Lb, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, FY, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new SY.b({
          reconnect: bb => this.reconnect(bb),
          isLive: () => bb.isLive(),
          onReconnected: Lb => {
            this.landed = Lb, bb.onReconnected(Lb), this.landIfResumed()
          },
          onGaveUp: (Lb, Qb) => {
            this.abortAttempt(), bb.onGaveUp(Lb, Qb)
          },
          freeze: Lb => {
            bb.rU(Lb), (0, rY.i)(mY, Lb ? mY : 0, "reconnectFreeze")
          },
          releaseSeat: bb => {
            this.releaseSeat(bb)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, YY.d)(this, FY)[FY]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(bb) {
        let {
          conn: Lb,
          graceMs: Qb,
          sessionBased: Yb,
          replayOffer: Vb
        } = bb;
        this.session.onInitialInfo(Qb, Yb), this.isResuming() && (this.initialInfoConn = Lb, this.initialInfoOffer = Vb, this.landIfResumed())
      }
      onResumeComplete(bb) {
        0 !== bb && (bb === (0, YY.d)(this, FY)[FY] ? ((0, YY.d)(this, FY)[FY] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = bb))
      }
      onDropped(bb) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, YY.d)(this, FY)[FY] = 0, this.session.onConnectionLost(bb)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, YY.d)(this, FY)[FY] = 0, this.session.end()
      }
      reconnect(bb) {
        const Lb = this.attempt;
        if (null !== Lb && this.awaitingJoinRoom(Lb)) return Lb.result;
        this.abortAttempt();
        const Qb = new AbortController,
          Yb = this.drops,
          Vb = {
            attachedAt: null
          },
          Hb = this.shell.reconnect(bb, Qb.signal, (() => {
            Vb.attachedAt = this.now()
          })).then((bb => {
            if (this.clearAttempt(Sb), this.drops !== Yb) throw new Error("the resumed room dropped before its attempt settled");
            return bb
          }), (bb => {
            throw this.clearAttempt(Sb), bb
          })),
          Sb = {
            abort: Qb,
            socket: Vb,
            result: Hb
          };
        return this.attempt = Sb, Hb
      }
      clearAttempt(bb) {
        this.attempt === bb && (this.attempt = null)
      }
      abortAttempt() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Lb = this.attempt;
        this.attempt = null, null === Lb || void 0 === Lb || Lb.abort.abort(bb)
      }
      awaitingJoinRoom(bb) {
        const Lb = bb.socket.attachedAt;
        return null !== Lb && this.now() - Lb < AY
      }
      releaseSeat(bb) {
        const Lb = this.attempt,
          Qb = null !== Lb && this.awaitingJoinRoom(Lb);
        this.abortAttempt(new LL.r), Qb || this.shell.releaseSeat(bb)
      }
      landIfResumed() {
        const bb = this.landed;
        if (null !== bb && bb.conn === this.initialInfoConn) {
          const Lb = this.initialInfoOffer && this.completedEarlyConn !== bb.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Lb) return void this.session.onResumed();
          (0, YY.d)(this, FY)[FY] = bb.conn, this.session.onResuming()
        }
      }
    }
    var XY = Qb(42725),
      GY = Qb(44906),
      TY = Qb(39385),
      kY = Qb(39379),
      iY = Qb(2737),
      aY = Qb(2364),
      lY = Qb(5773),
      NY = Qb(39413),
      sY = Qb(7074);

    function xY(bb) {
      let {
        pack: Lb,
        gameSource: Qb
      } = bb;
      if (null !== Qb && "" !== Qb) return `game:${Qb}`;
      if (null === Lb) return "default";
      const {
        id: Yb,
        version: Vb
      } = Lb.metaData;
      if (Yb !== iY.p.CUSTOM) return `${Yb}@${Vb}`;
      const Hb = [];
      for (const Sb of [Lb.textureOverrides, Lb.modelOverrides, Lb.animations])
        for (const [bb, Lb] of Object.entries(null !== Sb && void 0 !== Sb ? Sb : {})) Hb.push(`${bb}:${Lb.length}`);
      return `${Yb}:${(0,aY.s)(Hb.join())}`
    }
    var zY = Qb(5978),
      PY = Qb(5331),
      gY = Qb(44911),
      JY = Qb(1057),
      eY = Qb(5336),
      KY = Qb(111),
      pY = Qb(5104),
      MY = Qb(5061),
      oY = Qb(5088),
      jY = Qb(5068),
      IY = Qb(6067),
      EY = Qb(5781),
      OY = Qb(39476),
      BY = Qb(39474);
    const hY = tQ.V.ChunkRequested | tQ.V.ChunkStored | tQ.V.MeshLanded | tQ.V.PlayerChunk;
    var tY = Qb(5508),
      CY = Qb(3796),
      qY = Qb(2025),
      uY = Qb(2087),
      cY = Qb(1577),
      yY = Qb(1124),
      WY = Qb(787),
      DY = Qb(848),
      UY = Qb(42756),
      ZY = Qb(3798),
      nY = Qb(6830),
      vY = Qb(4419),
      RY = Qb(44916);
    const dY = 1e3 / 72;
    class bV {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(bb, Lb, Qb) {
        if (null !== this.fell) return null;
        if (!Qb) return this.leftPlay(), null;
        const Yb = this.lastMs;
        if (this.lastMs = bb, null === Yb) return null;
        const Vb = bb - Yb;
        if (!(Vb > 0) || Vb > 5e3) return this.leftPlay(), this.lastMs = bb, null;
        this.started = !0, this.playMs += Vb, this.sinceEnteredMs += Vb, this.windowMs += Vb, this.intervals.push(Vb);
        const Hb = Vb > 25,
          Sb = "drawn" !== Lb;
        return this.late += Hb ? 1 : 0, this.undrawn += Sb ? 1 : 0, this.hitches += Hb || Sb ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const bb = this.intervals.length,
          Lb = LV(this.intervals),
          Qb = this.late / bb,
          Yb = this.undrawn / bb,
          Vb = Lb <= 20 && this.hitches / bb >= .2,
          Hb = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Hb ? (this.badInRow = Vb ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Lb,
          lateShare: Qb,
          undrawnShare: Yb
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function LV(bb) {
      var Lb;
      const Qb = [...bb].sort(((bb, Lb) => bb - Lb));
      return null !== (Lb = Qb[Qb.length >> 1]) && void 0 !== Lb ? Lb : Number.NaN
    }
    const QV = 1e3,
      YV = {
        look: 1 / 0,
        press: 1 / 0
      };
    let VV = null,
      HV = !1;

    function SV(bb, Lb) {
      if (!HV) return;
      null !== VV && VV[Lb ? "lookStamps" : "pressStamps"]++;
      const Qb = Lb ? "look" : "press";
      bb < YV[Qb] && (YV[Qb] = bb)
    }

    function rV(bb, Lb, Qb, Yb) {
      if ("mid_frames" !== Lb) return bb;
      const {
        parts: Vb,
        overridden: Hb
      } = (0, jY.j)();
      if (!Vb.has("transfer")) return console.info(`[mid frames] parts ${[...Vb].join(",")||"none"}: no transfer`), bb;
      Hb && console.info(`[mid frames] parts ${[...Vb].join(",")}`);
      const Sb = Qb ? Yb ? function() {
        var bb;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Lb = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Lb || void 0 === Lb || null === (bb = Lb.getExtension("WEBGL_lose_context")) || void 0 === bb || bb.loseContext(), null !== Lb
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Sb ? (console.info(`[mid frames] none this session: ${Sb}`), bb) : bb.transferControlToOffscreen()
    }
    class fV {
      constructor() {
        this.element = null
      }
      set(bb) {
        if (bb === (null !== this.element)) return;
        var Lb;
        if (!bb) return null === (Lb = this.element) || void 0 === Lb || Lb.remove(), void(this.element = null);
        const Qb = document.createElement("div");
        Qb.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Qb), Qb.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Qb
      }
    }
    class mV {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = bb, this.sumMs = 0, this.count = 0
      }
      add(bb) {
        this.sumMs += bb, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * bb) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class AV {
      constructor(bb, Lb, Qb) {
        var Yb, Vb;
        this.arm = bb, this.offscreen = Lb, this.host = Qb, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new fV, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, vY.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new mV(null === (Yb = this.lagSamples) || void 0 === Yb ? void 0 : Yb.raf), this.lagMid = new mV(null === (Vb = this.lagSamples) || void 0 === Vb ? void 0 : Vb.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new bV, this.drewMid = !1;
        const {
          parts: Hb,
          overridden: Sb
        } = (0, jY.j)();
        this.parts = Hb, this.partsOverridden = Sb, this.since = performance.now(), HV = !0, YV.look = 1 / 0, YV.press = 1 / 0, null !== this.lagSamples && (VV = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(bb, Lb, Qb, Yb) {
          window.__bloxdMidFrameLag = () => ({
            arm: bb,
            offscreen: Lb,
            raf: FV(Qb.raf),
            mid: FV(Qb.mid),
            counts: {
              ...Yb
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, VV))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(bb, Lb) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && bb && !(0, RY.e)(QV, Lb)
      }
      animationFrame(bb) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(bb - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = bb
      }
      afterAnimationFrame(bb, Lb, Qb) {
        const Yb = performance.now();
        "drawn" === Lb && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Yb, !0));
        const Vb = this.host.inGame(),
          Hb = this.fallBackWatch.frame(bb, Lb, Vb && !document.hidden);
        if (null !== Hb && this.fallBack(Hb), this.hold.set(this.holds(Vb, Yb)), Yb - this.since >= 6e4 && this.FF(Yb), !this.drawsMids) return;
        const Sb = this.intervalMs(),
          rb = this.skipWhy(Vb, Sb, Lb, Yb - Qb, Yb);
        null === rb ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, bb + Sb / 2 - Yb))) : this.skip(rb)
      }
      fallBack(bb) {
        this.clearTimer(),
          function(bb, Lb, Qb) {
            (0, kQ.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(bb.playMs / 1e3),
              median_ms: Math.round(10 * bb.medianMs) / 10,
              late_pct: Math.round(100 * bb.lateShare),
              undrawn_pct: Math.round(100 * bb.undrawnShare)
            }, {
              ...Qb,
              drew: Lb ? "yes" : "no"
            }), (0, Gb.R)({
              value: Lb ? "midfb_drew" : "midfb_shadow",
              playMs: bb.playMs
            })
          }(bb, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), HV = !1, this.FF(performance.now())
      }
      skipWhy(bb, Lb, Qb, Yb, Vb) {
        return bb ? document.hidden ? "hidden" : (0, RY.e)(QV, Vb) ? "projected" : Lb >= dY && Lb <= 20 ? "paced" === Qb ? "gpu_paced" : Math.max(Yb, this.midCostMs) > Lb / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, RY.e)(QV, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const bb = performance.now(),
          Lb = this.host.runMid(bb);
        switch (this.midCostMs = performance.now() - bb, Lb) {
          case hQ.Jb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case hQ.Jb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case hQ.Jb.NotDrawn:
            this.skip("not_drawn");
            break;
          case hQ.Jb.Refused:
            this.skip("refused"), this.countRefusal(bb)
        }
      }
      intervalMs() {
        return LV(this.intervals)
      }
      skip(bb) {
        var Lb;
        this.skips.set(bb, (null !== (Lb = this.skips.get(bb)) && void 0 !== Lb ? Lb : 0) + 1), null !== this.lagSamples && this.count(`skip_${bb}`)
      }
      countRefusal(bb) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Lb = this.host.midRefusal(bb);
        0 === Lb && this.count("refused_unexplained");
        for (let Qb = 0; Qb < 32; Qb++) Lb & 1 << Qb && this.count(`refused_bit_${Qb}`)
      }
      count(bb) {
        var Lb;
        null !== this.lagSamples && null !== VV && (VV[bb] = (null !== (Lb = VV[bb]) && void 0 !== Lb ? Lb : 0) + 1)
      }
      drew(bb, Lb, Qb) {
        const Yb = Qb ? Math.min(YV.look, YV.press) : YV.look;
        Yb !== 1 / 0 && bb.add(Lb - Yb), YV.look = 1 / 0, Qb && (YV.press = 1 / 0)
      }
      FF(bb) {
        var Lb, Qb;
        const Yb = (bb - this.since) / 1e3;
        if (0 === this.rafDrawn || Yb <= 0) return void(this.since = bb);
        const Vb = this.intervalMs(),
          Hb = {
            seconds: Math.round(Yb),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Yb * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Vb) ? Math.round(10 * Vb) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Sb, rb] of this.skips) Hb[`skip_${Sb}`] = rb;
        (0, kQ.logClientMeasurement)("mid_frames", Hb, this.tags), this.since = bb, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new mV(null === (Lb = this.lagSamples) || void 0 === Lb ? void 0 : Lb.raf), this.lagMid = new mV(null === (Qb = this.lagSamples) || void 0 === Qb ? void 0 : Qb.mid)
      }
    }

    function FV(bb) {
      const Lb = [...bb].sort(((bb, Lb) => bb - Lb)),
        Qb = bb => {
          var Qb;
          return 0 === Lb.length ? null : null !== (Qb = Lb[Math.min(Lb.length - 1, Math.ceil(bb * Lb.length) - 1)]) && void 0 !== Qb ? Qb : null
        };
      return {
        n: Lb.length,
        p50: Qb(.5),
        p90: Qb(.9),
        p99: Qb(.99)
      }
    }
    const wV = new Set([hQ.nb.KeyDown, hQ.nb.MouseMove, hQ.nb.MouseDown, hQ.nb.Wheel, hQ.nb.TouchStart, hQ.nb.TouchMove]);

    function XV(bb) {
      return (bb.shiftKey ? hQ.Lb.Shift : 0) | (bb.ctrlKey ? hQ.Lb.Ctrl : 0) | (bb.altKey ? hQ.Lb.Alt : 0) | (bb.metaKey ? hQ.Lb.Meta : 0) | ("repeat" in bb && bb.repeat ? hQ.Lb.Repeat : 0) | (bb.isTrusted ? 0 : hQ.Lb.Untrusted | function(bb) {
        try {
          const {
            editable: Lb,
            outsideView: Qb
          } = (0, UY.h)(bb.target);
          return (Lb ? hQ.Lb.UntrustedEditable : 0) | (Qb ? hQ.Lb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(bb))
    }

    function GV(bb) {
      return "touchOnly" !== (0, WY.b)() && "function" === typeof bb.requestPointerLock && !(0, yY.f)(navigator.userAgent)
    }

    function TV(bb) {
      return 0 === bb.button ? bb.altKey ? nY.k["Alt+Left Click"] : nY.k.Mouse1 : 1 === bb.button ? nY.k.Mouse2 : nY.k.Mouse3
    }

    function kV(bb) {
      return 1 === bb ? 4 : 2 === bb ? 2 : 1 << bb
    }
    const iV = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      aV = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      lV = 32768,
      NV = 1;

    function sV(bb) {
      return Math.min(Math.max(Math.round(bb), 0), 65535)
    }

    function xV(bb, Lb, Qb) {
      const Yb = [],
        Vb = (bb, Lb, Qb, Vb) => {
          const Hb = bb => {
            (0, uY.x)(bb) || Qb(bb)
          };
          bb.addEventListener(Lb, Hb, Vb), Yb.push((() => {
            bb.removeEventListener(Lb, Hb, Vb)
          }))
        },
        Hb = {
          capture: !0,
          passive: !0
        },
        Sb = (bb, Qb, Yb, Vb, Hb) => (!(0, ZY.e)() || !wV.has(bb)) && (Lb(bb, Qb, Yb, Vb, Hb), !0),
        rb = () => document.pointerLockElement === bb,
        fb = (0, DY.d)(),
        mb = bb => {
          bb.ctrlKey && Qb.ctrlCombosAreGames() && !(0, rY.e)(bb.target) && bb.preventDefault()
        },
        Ab = (bb, Yb, Vb) => {
          Qb.inspect(bb, Yb, !1), Lb(hQ.nb.KeyUp, Yb, 0, 0, (0, CY.n)(Vb, bb.timeStamp)), Qb.keyReleased(Yb)
        },
        Fb = new Map,
        wb = (bb, Lb, Qb) => bb[Qb] || ("AltRight" === Lb || "ControlLeft" === Lb) && bb.getModifierState("AltGraph"),
        Xb = new Map,
        Gb = () => {
          Fb.clear(), Xb.clear()
        },
        Tb = bb => {
          if (bb.isTrusted && document.hasFocus())
            for (const [Lb, Qb] of Xb) Xb.delete(Lb), wb(bb, Lb, Qb) || (Fb.delete(Lb), Ab(bb, nY.k[Lb], XV(bb)))
        };
      bb.tabIndex = -1;
      let kb = 0,
        ib = 0;
      const ab = () => {
          const Lb = bb.getBoundingClientRect();
          kb = Lb.left, ib = Lb.top
        },
        lb = !Qb.canLock(),
        Nb = lb && (0, yY.f)(navigator.userAgent);
      let sb = "mouse";
      const xb = () => !rb() && ("mouse" === sb || !Qb.touchUiShown()),
        zb = (bb, Lb, Qb) => {
          const Yb = (sV(bb.clientX - kb) | sV(bb.clientY - ib) << 16) >>> 0;
          Sb(hQ.nb.MouseMove, hQ.Nb.Point, Lb, Qb, Yb)
        };
      let Pb = !1,
        gb = 0;
      const Jb = () => {
        Pb && (Pb = !1, Qb.viewShown() && (0, mQ.N)())
      };
      Yb.push((() => {
        clearTimeout(gb)
      })), Vb(window, "keydown", (bb => {
        "Escape" === bb.key ? (0, mQ.E)(!0) : bb.repeat || (0, rY.e)(bb.target) || (Pb = !0, clearTimeout(gb), gb = window.setTimeout(Jb, 0))
      }), Hb), Vb(window, "keydown", (bb => {
        Jb(), mb(bb), Tb(bb);
        const Lb = nY.k[bb.code];
        if ("number" !== typeof Lb || !Qb.viewShown()) return;
        const Yb = (0, rY.e)(bb.target);
        Yb || !Qb.prevents(Lb) && !iV.has(bb.code) || bb.preventDefault(), bb.repeat || Qb.inspect(bb, Lb, !0), Sb(hQ.nb.KeyDown, Lb, 0, 0, (0, CY.n)(XV(bb), bb.timeStamp)) && Fb.set(bb.code, Lb), Yb || Qb.keyPressed(Lb)
      }), {
        capture: !1,
        passive: !1
      }), Vb(window, "keyup", (bb => {
        "Escape" === bb.key && (0, mQ.E)(!1), mb(bb), Fb.delete(bb.code), Xb.delete(bb.code), Tb(bb);
        const Lb = nY.k[bb.code];
        "number" === typeof Lb && Ab(bb, Lb, XV(bb))
      }), {
        capture: !0,
        passive: !1
      }), Vb(window, "mousemove", (bb => {
        "mouse" === sb && xb() ? zb(bb, bb.movementX, bb.movementY) : rb() ? (SV(bb.timeStamp, !0), Sb(hQ.nb.MouseMove, hQ.Nb.Stamped, bb.movementX, bb.movementY, (0, CY.n)(0, bb.timeStamp))) : Sb(hQ.nb.MouseMove, 0, bb.movementX, bb.movementY, 0)
      }), Hb);
      let eb = 0,
        Kb = 0;
      const pb = [];
      let Mb = 0,
        ob = !1;
      const jb = (bb, Yb) => {
          var Vb;
          const Hb = Yb <= 2 ? null !== (Vb = pb[Yb]) && void 0 !== Vb ? Vb : TV(bb) : void 0;
          void 0 !== Hb && Qb.inspect(bb, Hb, !1), Lb(hQ.nb.MouseUp, Yb, bb.clientX, bb.clientY, (0, CY.n)(XV(bb), bb.timeStamp)), void 0 !== Hb && Qb.keyReleased(Hb)
        },
        Ib = (bb, Lb, Qb) => {
          const Yb = bb.isTrusted && "number" === typeof bb.buttons;
          if (Qb && (Mb = Yb && 0 !== (bb.buttons & kV(Lb)) ? Mb | 1 << Lb : Mb & ~(1 << Lb)), !Yb) return; - 1 === Lb && 0 !== bb.buttons && (ob = !0);
          const Vb = (Kb | eb) & Mb;
          if (0 !== Vb && (-1 !== Lb || ob))
            for (let Hb = 0; Vb >> Hb !== 0; Hb++) {
              const Qb = 1 << Hb;
              Hb !== Lb && 0 !== (Vb & Qb) && 0 === (bb.buttons & kV(Hb)) && (Mb &= ~Qb, eb &= ~Qb, 0 !== (Kb & Qb) && (Kb &= ~Qb, jb(bb, Hb)))
            }
        };
      let Eb = !1,
        Ob = !1;
      Vb(bb, "mousedown", (bb => {
        if ((0, ZY.e)()) return;
        Tb(bb), Ib(bb, bb.button, !0);
        const Yb = 1 << bb.button;
        if (!rb() && (0, mQ.M)() && (0, mQ.c)() && (Ob = !0, !Eb)) return void(eb |= Yb);
        eb &= ~Yb;
        const Vb = bb.button <= 2 ? TV(bb) : void 0;
        void 0 !== Vb && (pb[bb.button] = Vb, Qb.inspect(bb, Vb, !0)), xb() && zb(bb, 0, 0), Lb(hQ.nb.MouseDown, bb.button, bb.clientX, bb.clientY, (0, CY.n)(XV(bb), bb.timeStamp)), Kb |= Yb, void 0 !== Vb && Qb.keyPressed(Vb)
      }), Hb), Vb(window, "mouseup", (bb => {
        Tb(bb), Ib(bb, bb.button, !1);
        const Lb = 1 << bb.button,
          Qb = 0 !== (eb & ~Kb & Lb);
        eb &= ~Lb, Kb &= ~Lb, Qb || jb(bb, bb.button)
      }), Hb), Vb(bb, "contextmenu", (bb => {
        bb.preventDefault()
      }), {
        passive: !1
      });
      const Bb = bb => {
        (rb() || (0, mQ.m)() && (0, cY.D)()) && (bb.ctrlKey || fb && !document.fullscreenElement) && bb.preventDefault()
      };
      Vb(bb, "wheel", (bb => {
        Bb(bb), Tb(bb), Ib(bb, -1, !1), Sb(hQ.nb.Wheel, bb.deltaMode, bb.deltaX, bb.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const hb = {
          capture: !0,
          passive: !1
        },
        tb = bb => {
          bb ? window.addEventListener("wheel", Bb, hb) : window.removeEventListener("wheel", Bb, hb)
        };
      tb((0, mQ.m)()), Yb.push((0, mQ.u)(tb)), Yb.push((() => {
        tb(!1)
      }));
      const Cb = new Map,
        qb = new Set,
        ub = bb => {
          const Lb = "stylus" === bb.touchType;
          for (const Qb of Cb.values())
            if (!Qb.touched && (Lb || Math.abs(bb.clientX - Qb.x) <= NV && Math.abs(bb.clientY - Qb.y) <= NV)) return Qb.touched = !0, !0;
          return !1
        },
        cb = bb => 32767 & bb,
        yb = new Set,
        Wb = bb => Qb => {
          SV(Qb.timeStamp, bb === hQ.nb.TouchMove);
          const Yb = (0, CY.n)(XV(Qb), Qb.timeStamp);
          bb !== hQ.nb.TouchStart && bb !== hQ.nb.TouchMove || ((bb, Qb) => {
            const Yb = bb.touches;
            if (Yb)
              for (const Vb of yb) {
                let bb = !1;
                for (let Lb = 0; Lb < Yb.length && !bb; Lb++) bb = cb(Yb[Lb].identifier) === Vb;
                bb || (yb.delete(Vb), Lb(hQ.nb.TouchCancel, Vb, 0, 0, Qb))
              }
          })(Qb, Yb);
          const Vb = Qb.changedTouches;
          for (let Lb = 0; Lb < Vb.length; Lb++) {
            const Qb = Vb[Lb];
            if (bb === hQ.nb.TouchStart && ub(Qb) && qb.add(Qb.identifier), qb.has(Qb.identifier)) {
              bb !== hQ.nb.TouchEnd && bb !== hQ.nb.TouchCancel || qb.delete(Qb.identifier);
              continue
            }
            const Hb = cb(Qb.identifier),
              rb = Sb(bb, Hb, Qb.clientX - kb, Qb.clientY - ib, Yb);
            bb === hQ.nb.TouchStart ? rb && yb.add(Hb) : bb !== hQ.nb.TouchMove && yb.delete(Hb)
          }
        },
        Db = Wb(hQ.nb.TouchStart);
      Vb(bb, "touchstart", (bb => {
        bb.preventDefault(), (0, ZY.e)() || (Qb.touchStarting(), Db(bb))
      }), {
        passive: !1
      }), Vb(bb, "touchmove", Wb(hQ.nb.TouchMove), Hb), Vb(bb, "touchend", Wb(hQ.nb.TouchEnd), Hb), Vb(bb, "touchcancel", Wb(hQ.nb.TouchCancel), Hb);
      const Ub = bb => lV | 32767 & bb,
        Zb = (bb, Lb) => {
          Sb(bb, Ub(Lb.pointerId), Lb.clientX - kb, Lb.clientY - ib, (0, CY.n)(XV(Lb), Lb.timeStamp))
        };
      Vb(window, "pointerdown", (Lb => {
        sb = Lb.pointerType, "mouse" === Lb.pointerType && Lb.target !== bb && Qb.viewShown() && (0, mQ.O)()
      }), Hb), Vb(bb, "pointerdown", (bb => {
        "pen" === bb.pointerType && 0 === bb.button && (0, mQ.m)() && (0, cY.D)() && (bb.preventDefault(), (0, ZY.e)() || (Cb.set(bb.pointerId, {
          x: bb.clientX,
          y: bb.clientY,
          touched: !1
        }), Qb.touchStarting(), Zb(hQ.nb.TouchStart, bb)))
      }), {
        passive: !1
      }), Vb(window, "pointermove", (bb => {
        sb = (bb => Nb && "touch" === bb.pointerType && 0 === bb.buttons)(bb) ? "mouse" : bb.pointerType, Cb.has(bb.pointerId) && Zb(hQ.nb.TouchMove, bb), "mouse" !== sb && xb() && zb(bb, 0, 0)
      }), Hb);
      const nb = bb => Lb => {
        Cb.delete(Lb.pointerId) && Zb(bb, Lb)
      };
      Vb(window, "pointerup", nb(hQ.nb.TouchEnd), Hb), Vb(window, "pointercancel", nb(hQ.nb.TouchCancel), Hb);
      let vb = 0,
        Rb = !1;
      const db = () => {
          vb = 0, Rb && Qb.coverHeld() || (ab(), Qb.resized())
        },
        bL = () => {
          if (Rb && Qb.coverHeld()) return;
          const bb = Qb.sizeCanvas();
          null !== bb && (Rb = !0, Lb(hQ.nb.Resize, 0, bb.cssWidth, bb.cssHeight, (0, CY.h)(bb.renderScale))), ab(), Qb.resized(), 0 === vb && (vb = requestAnimationFrame(db))
        };
      Vb(window, "resize", bL, Hb), Yb.push(Qb.watchRenderScale(bL)), Yb.push((() => {
        cancelAnimationFrame(vb)
      })), Vb(window, "focus", (bb => {
        bb.isTrusted && (Lb(hQ.nb.Focus, 0, 0, 0, 0), Qb.viewShown() && (0, mQ.O)())
      }), {
        passive: !0
      });
      const LL = () => {
          (0, mQ.E)(!1), eb = 0
        },
        QL = () => {
          yb.clear(), Cb.clear(), qb.clear()
        };
      let YL = 0,
        VL = 0;
      Vb(window, "blur", (Yb => {
        LL(), (0, mQ.i)();
        for (const bb of Fb.keys()) {
          const Lb = aV.get(bb);
          void 0 !== Lb && Xb.set(bb, Lb)
        }
        Yb.isTrusted && ((bb => {
          for (const [Qb, Yb] of Cb) Lb(hQ.nb.TouchCancel, Ub(Qb), Yb.x, Yb.y, (0, CY.n)(0, bb));
          Cb.clear()
        })(Yb.timeStamp), Lb(hQ.nb.Blur, hQ.n.KeepTouches, 0, 0, 0)), fb && Yb.isTrusted && (clearTimeout(VL), VL = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const bb of Fb.values()) Ab(Yb, bb, 0);
            Gb()
          }
        }), 0)), clearTimeout(YL), YL = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, cY.D)() && Qb.viewShown() && bb.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Yb.push((() => {
        clearTimeout(YL), clearTimeout(VL)
      })), Vb(window, "mousedown", (Lb => {
        fb && Lb.isTrusted && !document.hasFocus() && (0, cY.D)() && Qb.viewShown() && (window.focus(), bb.focus({
          preventScroll: !0
        }))
      }), Hb), Vb(document, "visibilitychange", (() => {
        document.hidden ? (Lb(hQ.nb.Blur, 0, 0, 0, 0), QL()) : document.hasFocus() && Lb(hQ.nb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Yb.push((0, ZY.l)((() => {
        LL(), Lb(hQ.nb.Blur, hQ.n.Release, 0, 0, 0), Qb.keysReleased(), Gb(), Kb = 0, QL(), Lb(hQ.nb.Joystick, 0, 0, 0, 0), document.hasFocus() && Lb(hQ.nb.Focus, 0, 0, 0, 0)
      })));
      const HL = () => lb && !(0, mQ.m)() ? hQ.pc.Lockless : hQ.pc.Released,
        SL = () => {
          rb() && (Eb = !1, Ob = !1), Lb(hQ.nb.PointerLock, rb() ? hQ.pc.Locked : HL(), 0, 0, 0), (0, mQ.I)(rb())
        };
      return Vb(document, "pointerlockchange", SL, {
        passive: !0
      }), Vb(document, "pointerlockerror", (() => {
        Eb ||= Ob, Ob = !1, (0, mQ.t)()
      }), {
        passive: !0
      }), lb && Yb.push((0, mQ.u)((() => {
        Lb(hQ.nb.PointerLock, HL(), 0, 0, 0)
      }))), bL(), Lb(document.hasFocus() ? hQ.nb.Focus : hQ.nb.Blur, 0, 0, 0, 0), SL(), () => {
        for (const bb of Yb.splice(0)) bb()
      }
    }
    var zV = Qb(5188),
      PV = Qb(36726),
      gV = Qb(36714),
      JV = Qb(2390);
    const eV = new Map(nY.d.map(((bb, Lb) => [bb, Lb]))),
      KV = ["jump", "primary-fire", "alt-fire"],
      pV = ["primary-fire", "alt-fire"];

    function MV(bb) {
      return `${JV.c}${bb}`
    }
    const oV = ["forward", "backward", "left", "right", "sprint", "jump"];

    function jV(bb) {
      const Lb = [];
      for (const Qb of bb) {
        const bb = "string" === typeof Qb ? nY.k[Qb] : void 0;
        "number" === typeof bb && Lb.push(bb)
      }
      return Lb
    }
    class IV {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [bb, Lb] of Object.entries(nY.h)) this.keys.set(bb, Lb);
        this.updateKeySets()
      }
      prevents(bb) {
        return this.preventKeys.has(bb)
      }
      moves(bb) {
        return this.movementKeys.has(bb)
      }
      checks(bb, Lb) {
        return (Lb ? this.checkedDown : this.checkedUp).has(bb)
      }
      sync(bb, Lb) {
        for (const [Qb, Yb] of this.keys) {
          const Vb = bb(MV(Qb)),
            Hb = Array.isArray(Vb) ? jV(Vb) : nY.h[Qb];
          (Hb.length !== Yb.length || Hb.some(((bb, Lb) => bb !== Yb[Lb]))) && this.bind(Qb, Hb, Lb)
        }
      }
      bind(bb, Lb, Qb) {
        const Yb = eV.get(bb);
        if (void 0 !== Yb) {
          Qb(hQ.nb.Binding, 0, 0, 0, Yb | hQ.m.Clear << 8);
          for (const Hb of [...Lb, ...null !== (Vb = nY.i[bb]) && void 0 !== Vb ? Vb : []]) {
            var Vb;
            Qb(hQ.nb.Binding, Hb, 0, 0, Yb | hQ.m.Add << 8)
          }
          this.keys.set(bb, Lb), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Yb of nY.n)
          for (const Lb of null !== (bb = this.keys.get(nY.d[Yb])) && void 0 !== bb ? bb : []) {
            var bb;
            this.preventKeys.add(Lb)
          }
        this.movementKeys.clear();
        for (const Yb of oV)
          for (const bb of null !== (Lb = this.keys.get(Yb)) && void 0 !== Lb ? Lb : []) {
            var Lb;
            this.movementKeys.add(bb)
          }
        for (const [Yb, Vb] of [
            [this.checkedDown, KV],
            [this.checkedUp, pV]
          ]) {
          Yb.clear();
          for (const bb of Vb)
            for (const Lb of null !== (Qb = this.keys.get(bb)) && void 0 !== Qb ? Qb : []) {
              var Qb;
              Yb.add(Lb)
            }
        }
      }
    }
    var EV = Qb(6824),
      OV = Qb(40156);
    const BV = "[bloxd-wasm-client]";

    function hV() {
      return "inGame" === wL.c.get("gameState") && !(0, qY.p)()
    }
    let tV = null;

    function CV(bb, Lb) {
      tV && Lb.writePendingInput() && tV.push(function(bb, Lb) {
        let Qb = "";
        for (const Yb of Lb) Qb += Yb.toString(16).padStart(2, "0");
        return Qb ? `${bb} ${Qb}` : String(bb)
      }(bb, Lb.rings.input.written()))
    }
    const qV = [];

    function uV(bb, Lb, Qb, Yb) {
      bb === hQ.Q.InputAction && Yb === hQ.kb && qV.push(Lb.getUint32(Qb, !0))
    }
    var cV = Qb(44921),
      yV = Qb(39402);
    const WV = 6e4,
      DV = 3e5;
    var UV = Qb(5706);
    var ZV = Qb(39522),
      nV = Qb(44923),
      vV = Qb(7);

    function RV(bb, Lb) {
      const Qb = vV.kb.encode(Lb);
      ! function(bb, Lb) {
        let Qb = Lb >= 0 ? 2 * Lb : 2 * -Lb - 1;
        for (; Qb >= 128;) bb.push(Qb % 128 | 128), Qb = Math.floor(Qb / 128);
        bb.push(Qb)
      }(bb, Qb.length);
      for (const Yb of Qb) bb.push(Yb)
    }
    let dV, bH, LH;
    (() => {
      const bb = ["length", 0, 1, 33554432, 67108864, 2, 82, "d", 4, "f", 243, 7, 6, 231, "c", 8, "e", "a", 13, "s", 3, void 0, "resolv", "then", 79, !1, 5, "postCo", "okies", null, 189, 58, 152, 217, 16, 235, "b", 37, 123, 11, "i", 10, 227, 170, 247, 138, !0, 114, 161, 222, 131, 72, 100, 36, "Q", 122, 121, 169, "Block ", "image "];

      function Lb() {}
      "awzcuF" in Lb && function(...Lb) {
        function Qb(...Lb) {
          return Lb[bb[0]] = bb[2], Lb[bb[1]][bb[2]] * bb[4] + (Lb[bb[1]][bb[1]] < bb[1] ? bb[3] | Lb[bb[1]][bb[1]] : Lb[bb[1]][bb[1]])
        }

        function Yb(...Lb) {
          switch (Lb[bb[0]] = bb[2], ((Lb[bb[1]] & bb[3]) !== bb[1]) * bb[2] + (Lb[bb[1]] < bb[1]) * bb[5]) {
            case bb[1]:
              return [Lb[bb[1]] % bb[3], Math.trunc(Lb[bb[1]] / bb[4])];
            case bb[2]:
              return [Lb[bb[1]] % bb[3] - bb[3], Math.trunc(Lb[bb[1]] / bb[4]) + bb[2]];
            case bb[5]:
              return [((Lb[bb[1]] + bb[3]) % bb[3] + bb[3]) % bb[3], Math.round(Lb[bb[1]] / bb[4])];
            case bb[20]:
              return [Lb[bb[1]] % bb[3], Math.trunc(Lb[bb[1]] / bb[4])]
          }
        }
        Lb[bb[0]] = bb[1], Ab(Lb[bb[6]] = Qb([bb[5], bb[8]]), Lb[bb[7]] = Qb([bb[2], bb[5]]), Lb[bb[5]] = Lb[bb[6]] + Lb[bb[7]], Lb[bb[9]] = Lb[bb[5]] - Lb[bb[7]], Lb[bb[8]] = Lb[bb[9]] * bb[5], Lb[bb[10]] = Lb[bb[8]] / bb[5], console.log(Yb(Lb[bb[5]])), console.log(Yb(Lb[bb[9]])), console.log(Yb(Lb[bb[8]])), console.log(Yb(Lb[bb[10]])))
      }();
      const Yb = (0, vV[bb[19]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Vb = (0, vV[bb[19]])("QkFCWUxPTg=="),
        Hb = (0, vV[bb[19]])("QW5kZXNpdGU="),
        Sb = (0, vV[bb[19]])("U21vb3RoIEdyYW5pdGU="),
        rb = (0, vV[bb[19]])("RGlvcml0ZQ=="),
        fb = async (Yb, Vb, Hb, Sb) => {
          const [{
            clientSideServerUrls: rb
          }, {
            HttpPayloadType: fb,
            postJsonWithMetricsCookiesAndCustomResponse: mb
          }] = await Promise.all([Promise[bb[22] + bb[16]]()[bb[23]](((...Yb) => (Yb[bb[0]] = bb[1], "H_2itg3" in Lb && function(...Lb) {
            Lb[bb[0]] = bb[1]
          }(), Qb(1484)))), Promise[bb[22] + bb[16]]()[bb[23]](((...Yb) => (Yb[bb[0]] = bb[1], "zFMacu" in Lb && function(...Lb) {
            Ab(Lb[bb[0]] = bb[1], Lb[bb[17]] = function(...Qb) {
              return Ab(Qb[bb[0]] = bb[20], Qb[bb[20]] = {}), Qb[bb[5]].length !== Qb[bb[1]].length + Qb[bb[2]].length ? bb[25] : Lb[-bb[24]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], bb[1], bb[1], bb[1], Qb[bb[20]])
            }, Lb[-bb[24]] = function(...Qb) {
              return Ab(Qb[bb[0]] = bb[11], Qb[bb[11]] = bb[25]), Qb[bb[26]] >= Qb[bb[5]].length ? bb[46] : Qb[bb[12]]["" + Qb[bb[20]] + Qb[bb[8]] + Qb[bb[26]]] !== bb[21] ? Qb[bb[12]]["" + Qb[bb[20]] + Qb[bb[8]] + Qb[bb[26]]] : (Qb[bb[5]][Qb[bb[26]]] === Qb[bb[1]][Qb[bb[20]]] && Qb[bb[5]][Qb[bb[26]]] === Qb[bb[2]][Qb[bb[8]]] ? Qb[bb[11]] = Lb[-bb[24]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], Qb[bb[20]] + bb[2], Qb[bb[8]], Qb[bb[26]] + bb[2], Qb[bb[12]]) || Lb[-bb[24]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], Qb[bb[20]], Qb[bb[8]] + bb[2], Qb[bb[26]] + bb[2], Qb[bb[12]]) : Qb[bb[5]][Qb[bb[26]]] === Qb[bb[1]][Qb[bb[20]]] ? Qb[bb[11]] = Lb[-bb[24]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], Qb[bb[20]] + bb[2], Qb[bb[8]], Qb[bb[26]] + bb[2], Qb[bb[12]]) : Qb[bb[5]][Qb[bb[26]]] === Qb[bb[2]][Qb[bb[8]]] && (Qb[bb[11]] = Lb[-bb[24]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], Qb[bb[20]], Qb[bb[8]] + bb[2], Qb[bb[26]] + bb[2], Qb[bb[12]])), Qb[bb[12]]["" + Qb[bb[20]] + Qb[bb[8]] + Qb[bb[26]]] = Qb[bb[11]], Qb[bb[11]])
            }, console.log(Lb[bb[17]]))
          }(), Qb(1403))))]), Fb = rb.getHttpUrlFromWebSocketUrl(Yb.endpoint), wb = Yb[bb[27] + bb[28]] === bb[29] ? bb[21] : await Yb[bb[27] + bb[28]]();
          await mb("" + Fb + Vb, Hb, {
            ["retrie" + bb[19]]: Sb
          }, fb.blob, wb)
        };
      dV = async (Qb, Yb) => {
        "MppKrW" in Lb && function(...Lb) {
          Lb[bb[0]] = bb[1]
        }();
        const Vb = function(bb, Lb, Qb, Yb) {
          const Vb = [];
          RV(Vb, bb), RV(Vb, Lb), RV(Vb, Qb);
          for (const Hb of Yb) Vb.push(Hb);
          return Vb
        }(Qb.game, Qb.lobby, Qb.sessionId, Yb);
        try {
          await fb(Qb, "/persisted/keep-alive", {
            type: "VF",
            data: Vb
          }, bb[20])
        } catch (Hb) {
          function rb(...Lb) {
            function Qb(...Lb) {
              return Lb[bb[0]] = bb[2], Lb[bb[1]][bb[2]] * bb[4] + (Lb[bb[1]][bb[1]] < bb[1] ? bb[3] | Lb[bb[1]][bb[1]] : Lb[bb[1]][bb[1]])
            }

            function Yb(...Lb) {
              switch (Lb[bb[0]] = bb[2], ((Lb[bb[1]] & bb[3]) !== bb[1]) * bb[2] + (Lb[bb[1]] < bb[1]) * bb[5]) {
                case bb[1]:
                  return [Lb[bb[1]] % bb[3], Math.trunc(Lb[bb[1]] / bb[4])];
                case bb[2]:
                  return [Lb[bb[1]] % bb[3] - bb[3], Math.trunc(Lb[bb[1]] / bb[4]) + bb[2]];
                case bb[5]:
                  return [((Lb[bb[1]] + bb[3]) % bb[3] + bb[3]) % bb[3], Math.round(Lb[bb[1]] / bb[4])];
                case bb[20]:
                  return [Lb[bb[1]] % bb[3], Math.trunc(Lb[bb[1]] / bb[4])]
              }
            }
            Lb[bb[0]] = bb[1], Ab(Lb[-bb[30]] = Qb([bb[5], bb[8]]), Lb[-bb[31]] = Qb([bb[2], bb[5]]), Lb[bb[5]] = Lb[-bb[30]] + Lb[-bb[31]], Lb[bb[32]] = Lb[bb[5]] - Lb[-bb[31]], Lb[-bb[33]] = Lb[bb[32]] * bb[5], Lb[-bb[34]] = Lb[-bb[33]] / bb[5], console.log(Yb(Lb[bb[5]])), console.log(Yb(Lb[bb[32]])), console.log(Yb(Lb[-bb[33]])), console.log(Yb(Lb[-bb[34]])))
          }
          "Mf8ZPIB" in Lb && rb(), console.warn(Hb)
        }
      };
      const mb = (...Lb) => (Lb[bb[0]] = bb[5], Object.getOwnPropertyDescriptor(Lb[bb[1]], Lb[bb[2]]));

      function Ab() {
        Ab = function() {}
      }
      bH = () => {
        if ((0, vV.K)(), mb(navigator, Yb) !== bb[21]) {
          function Qb(...Lb) {
            Ab(Lb[bb[0]] = bb[1], Lb[bb[17]] = function(...Lb) {
              if (Ab(Lb[bb[0]] = bb[2], Lb[-bb[35]] = Lb[bb[1]].length), Lb[-bb[35]] < bb[5]) return bb[1];
              if (Ab(Lb[bb[36]] = Math.max(...Lb[bb[1]]), Lb[-bb[37]] = Math.min(...Lb[bb[1]])), Lb[bb[36]] === Lb[-bb[37]]) return bb[1];
              for (Ab(Lb[bb[7]] = Array(Lb[-bb[35]] - bb[2]).fill(Number.MAX_SAFE_INTEGER), Lb[bb[16]] = Array(Lb[-bb[35]] - bb[2]).fill(Number.MIN_SAFE_INTEGER), Lb[bb[12]] = Math.ceil((Lb[bb[36]] - Lb[-bb[37]]) / (Lb[-bb[35]] - bb[2])), Lb[bb[38]] = bb[1]), Lb[bb[15]] = bb[1]; Lb[bb[15]] < Lb[-bb[35]]; Lb[bb[15]]++) Lb[bb[1]][Lb[bb[15]]] !== Lb[-bb[37]] && Lb[bb[1]][Lb[bb[15]]] !== Lb[bb[36]] && Ab(Lb[bb[38]] = Math.floor((Lb[bb[1]][Lb[bb[15]]] - Lb[-bb[37]]) / Lb[bb[12]]), Lb[bb[7]][Lb[bb[38]]] = Math.min(Lb[bb[7]][Lb[bb[38]]], Lb[bb[1]][Lb[bb[15]]]), Lb[bb[16]][Lb[bb[38]]] = Math.max(Lb[bb[16]][Lb[bb[38]]], Lb[bb[1]][Lb[bb[15]]]));
              for (Ab(Lb[bb[40]] = Number.MIN_SAFE_INTEGER, Lb[bb[41]] = Lb[-bb[37]]), Lb[bb[39]] = bb[1]; Lb[bb[39]] < Lb[-bb[35]] - bb[2]; Lb[bb[39]]++) Lb[bb[7]][Lb[bb[39]]] === Number.MAX_SAFE_INTEGER && Lb[bb[16]][Lb[bb[39]]] === Number.MIN_SAFE_INTEGER || Ab(Lb[bb[40]] = Math.max(Lb[bb[40]], Lb[bb[7]][Lb[bb[39]]] - Lb[bb[41]]), Lb[bb[41]] = Lb[bb[16]][Lb[bb[39]]]);
              return Lb[bb[40]] = Math.max(Lb[bb[40]], Lb[bb[36]] - Lb[bb[41]]), Lb[bb[40]]
            }, console.log(Lb[bb[17]]))
          }
          return "Zic9PD" in Lb && Qb(), Hb
        }
        if (mb(window, Vb) === bb[21]) {
          function fb(...Lb) {
            Ab(Lb[bb[0]] = bb[1], Lb[bb[36]] = function(...Qb) {
              return Ab(Qb[bb[0]] = bb[2], Qb[bb[17]] = []), (Qb[bb[1]] === bb[2] || Qb[bb[1]] >= bb[8]) && Lb[bb[2]](Qb[bb[17]], [], Qb[bb[1]], bb[1]), Qb[bb[17]]
            }, Lb[bb[2]] = function(...Qb) {
              for (Qb[bb[0]] = bb[8], Qb[-bb[42]] = Qb[bb[20]]; Qb[-bb[42]] < Qb[bb[5]]; Qb[-bb[42]]++) {
                if (Qb[bb[2]].length !== Qb[-bb[42]]) return;
                for (Qb[bb[36]] = bb[1]; Qb[bb[36]] < Qb[bb[5]]; Qb[bb[36]]++) Lb[bb[5]](Qb[bb[2]], [Qb[-bb[42]], Qb[bb[36]]]) && (Ab(Qb[bb[2]].push([Qb[-bb[42]], Qb[bb[36]]]), Lb[bb[2]](Qb[bb[1]], Qb[bb[2]], Qb[bb[5]], Qb[-bb[42]] + bb[2])), Qb[bb[2]].length === Qb[bb[5]] && Qb[bb[1]].push(Lb[-bb[43]](Qb[bb[2]])), Qb[bb[2]].pop())
              }
            }, Lb[-bb[43]] = function(...Lb) {
              for (Ab(Lb[bb[0]] = bb[2], Lb[bb[17]] = [], Lb[-bb[44]] = Lb[bb[1]].length), Lb[bb[14]] = bb[1]; Lb[bb[14]] < Lb[-bb[44]]; Lb[bb[14]]++)
                for (Lb[bb[17]][Lb[bb[14]]] = "", Lb[bb[45]] = bb[1]; Lb[bb[45]] < Lb[-bb[44]]; Lb[bb[45]]++) Lb[bb[17]][Lb[bb[14]]] += Lb[bb[1]][Lb[bb[14]]][bb[2]] === Lb[bb[45]] ? bb[54] : ".";
              return Lb[bb[17]]
            }, Lb[bb[5]] = function(...Lb) {
              for (Ab(Lb[bb[0]] = bb[5], Lb[bb[17]] = Lb[bb[1]].length), Lb[bb[20]] = bb[1]; Lb[bb[20]] < Lb[bb[17]]; Lb[bb[20]]++) {
                if (Lb[bb[1]][Lb[bb[20]]][bb[1]] === Lb[bb[2]][bb[1]] || Lb[bb[1]][Lb[bb[20]]][bb[2]] === Lb[bb[2]][bb[2]]) return bb[25];
                if (Math.abs((Lb[bb[1]][Lb[bb[20]]][bb[1]] - Lb[bb[2]][bb[1]]) / (Lb[bb[1]][Lb[bb[20]]][bb[2]] - Lb[bb[2]][bb[2]])) === bb[2]) return bb[25]
              }
              return bb[46]
            }, console.log(Lb[bb[36]]))
          }
          return "GsmNb6R" in Lb && fb(), Sb
        }
        return rb
      }, LH = async Yb => {
        "DlXVIjL" in Lb && function(...Lb) {
          Ab(Lb[bb[0]] = bb[1], Lb[bb[17]] = function(...Lb) {
            for (Ab(Lb[bb[0]] = bb[2], Lb[bb[2]] = bb[1], Lb[bb[48]] = {}, Lb[bb[49]] = bb[1], Lb[bb[8]] = bb[1], Lb[-bb[51]] = bb[1], Lb[bb[12]] = Lb[bb[1]].length), Lb[-bb[47]] = bb[1]; Lb[-bb[47]] < Lb[bb[12]]; Lb[-bb[47]]++) {
              for (Ab(Lb[bb[48]] = {}, Lb[bb[49]] = bb[1], Lb[bb[8]] = bb[2]), Lb[-bb[50]] = Lb[-bb[47]] + bb[2]; Lb[-bb[50]] < Lb[bb[12]]; Lb[-bb[50]]++) Lb[bb[1]][Lb[-bb[47]]].x !== Lb[bb[1]][Lb[-bb[50]]].x || Lb[bb[1]][Lb[-bb[47]]].y !== Lb[bb[1]][Lb[-bb[50]]].y ? (Lb[bb[1]][Lb[-bb[47]]].y === Lb[bb[1]][Lb[-bb[50]]].y ? Lb[-bb[51]] = Number.MAX_SAFE_INTEGER : Lb[-bb[51]] = (Lb[bb[1]][Lb[-bb[47]]].x - Lb[bb[1]][Lb[-bb[50]]].x) / (Lb[bb[1]][Lb[-bb[47]]].y - Lb[bb[1]][Lb[-bb[50]]].y), Lb[bb[48]][Lb[-bb[51]]] || (Lb[bb[48]][Lb[-bb[51]]] = bb[1]), Ab(Lb[bb[48]][Lb[-bb[51]]]++, Lb[bb[49]] = Math.max(Lb[bb[49]], Lb[bb[48]][Lb[-bb[51]]]))) : Lb[bb[8]]++;
              Ab(Lb[bb[49]] += Lb[bb[8]], Lb[bb[2]] = Math.max(Lb[bb[2]], Lb[bb[49]]))
            }
            return Lb[bb[2]]
          }, console.log(Lb[bb[17]]))
        }();
        try {
          function Vb(...Lb) {
            Ab(Lb[bb[0]] = bb[1], Lb[bb[17]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", Lb[bb[2]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", Lb[bb[5]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Lb[bb[17]].match(Lb[bb[2]] + Lb[bb[5]]))
          }
          "UW9x9l" in Lb && Vb();
          const Hb = bH(),
            {
              retryTransientHttpFailures: rb
            } = await Promise[bb[22] + bb[16]]()[bb[23]](((...Yb) => (Yb[bb[0]] = bb[1], "TvWVBgp" in Lb && function(...Lb) {
              Ab(Lb[bb[0]] = bb[1], Lb[-bb[53]] = function(...Lb) {
                for (Ab(Lb[bb[0]] = bb[2], Lb[bb[2]] = Lb[bb[1]].length, Lb[bb[5]] = [], Lb[bb[20]] = bb[1], Lb[bb[52]] = bb[1], Lb[bb[1]].sort(((bb, Lb) => bb - Lb))), Lb[bb[26]] = bb[1]; Lb[bb[26]] < Lb[bb[2]]; Lb[bb[26]]++)
                  if (!(Lb[bb[26]] > bb[1] && Lb[bb[1]][Lb[bb[26]]] === Lb[bb[1]][Lb[bb[26]] - bb[2]]))
                    for (Ab(Lb[bb[20]] = Lb[bb[26]] + bb[2], Lb[bb[52]] = Lb[bb[2]] - bb[2]); Lb[bb[20]] < Lb[bb[52]];)
                      if (Lb[bb[1]][Lb[bb[26]]] + Lb[bb[1]][Lb[bb[20]]] + Lb[bb[1]][Lb[bb[52]]] < bb[1]) Lb[bb[20]]++;
                      else if (Lb[bb[1]][Lb[bb[26]]] + Lb[bb[1]][Lb[bb[20]]] + Lb[bb[1]][Lb[bb[52]]] > bb[1]) Lb[bb[52]]--;
                else {
                  for (Lb[bb[5]].push([Lb[bb[1]][Lb[bb[26]]], Lb[bb[1]][Lb[bb[20]]], Lb[bb[1]][Lb[bb[52]]]]); Lb[bb[20]] < Lb[bb[52]] && Lb[bb[1]][Lb[bb[20]]] === Lb[bb[1]][Lb[bb[20]] + bb[2]];) Lb[bb[20]]++;
                  for (; Lb[bb[20]] < Lb[bb[52]] && Lb[bb[1]][Lb[bb[52]]] === Lb[bb[1]][Lb[bb[52]] - bb[2]];) Lb[bb[52]]--;
                  Ab(Lb[bb[20]]++, Lb[bb[52]]--)
                }
                return Lb[bb[5]]
              }, console.log(Lb[-bb[53]]))
            }(), Qb(2214))));
          await rb(bb[58] + bb[59] + "post", ((...Qb) => (Qb[bb[0]] = bb[1], "mm6WudN" in Lb && function(...Lb) {
            function Qb(...Lb) {
              Lb[bb[0]] = bb[2];
              const Qb = {};
              for (let Yb of Lb[bb[1]].replace(/[^w]/g, "").toLowerCase()) Qb[Yb] = Qb[Yb] + bb[2] || bb[2];
              return Qb
            }

            function Yb(...Lb) {
              Lb[bb[0]] = bb[5];
              const Qb = buildCharMap(Lb[bb[1]]),
                Yb = buildCharMap(Lb[bb[2]]);
              for (let Vb in Qb)
                if (Qb[Vb] !== Yb[Vb]) return bb[25];
              return Object.keys(Qb).length !== Object.keys(Yb).length ? bb[25] : bb[46]
            }

            function Vb(...Lb) {
              Lb[bb[0]] = bb[2];
              return Hb(Lb[bb[1]]) !== 1 / 0
            }

            function Hb(...Lb) {
              if (Lb[bb[0]] = bb[2], !Lb[bb[1]]) return -bb[2];
              const Qb = Hb(Lb[bb[1]].left),
                Yb = Hb(Lb[bb[1]].right),
                Vb = Math.abs(Qb - Yb);
              if (Qb === 1 / 0 || Yb === 1 / 0 || Vb > bb[2]) return 1 / 0;
              return Math.max(Qb, Yb) + bb[2]
            }
            Lb[bb[0]] = bb[1], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: Qb,
              isAnagrams: Yb,
              isBalanced: Vb,
              getHeightBalanced: Hb
            }
          }(), fb(Yb, "/images/" + Hb + ".png", {
            block: Hb
          }, bb[1]))), 8e3)
        } catch (Sb) {
          function Fb(...Lb) {
            Ab(Lb[bb[0]] = bb[1], Lb[bb[17]] = function(...Qb) {
              return Ab(Qb[bb[0]] = bb[5], Qb[-bb[55]] = [], Qb[-bb[56]] = Qb[bb[1]].length, Qb[bb[1]].sort(((bb, Lb) => bb - Lb)), Lb[-bb[57]](Qb[-bb[55]], [], bb[1], Qb[-bb[56]], Qb[bb[1]], Qb[bb[2]])), Qb[-bb[55]]
            }, Lb[-bb[57]] = function(...Qb) {
              if (Ab(Qb[bb[0]] = bb[12], Qb[bb[12]] = bb[29]), !(Qb[bb[26]] < bb[1])) {
                if (Qb[bb[26]] === bb[1]) return Qb[bb[1]].push(Qb[bb[2]]);
                for (Qb[bb[11]] = Qb[bb[5]]; Qb[bb[11]] < Qb[bb[20]] && !(Qb[bb[8]][Qb[bb[11]]] > Qb[bb[26]]); Qb[bb[11]]++) Qb[bb[11]] > Qb[bb[5]] && Qb[bb[8]][Qb[bb[11]]] === Qb[bb[8]][Qb[bb[11]] - bb[2]] || Ab(Qb[bb[12]] = Array.from(Qb[bb[2]]), Qb[bb[12]].push(Qb[bb[8]][Qb[bb[11]]]), Lb[-bb[57]](Qb[bb[1]], Qb[bb[12]], Qb[bb[11]] + bb[2], Qb[bb[20]], Qb[bb[8]], Qb[bb[26]] - Qb[bb[8]][Qb[bb[11]]]))
              }
            }, console.log(Lb[bb[17]]))
          }
          "jgYff7" + bb[54] in Lb && Fb(), console.error(bb[58] + bb[59] + "post failed:", Sb)
        }
      }
    })();
    var QH = Qb(44877);
    const YH = 1e3 * QH.d.seatReservationSeconds - 3e3;
    class VH {
      constructor(bb) {
        var Lb, Qb, Yb, Vb;
        let Hb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Lb = Hb.wallNow) && void 0 !== Lb ? Lb : Date.now, this.monoNow = null !== (Qb = Hb.monoNow) && void 0 !== Qb ? Qb : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Yb = Hb.sleep) && void 0 !== Yb ? Yb : dL.e, this.follow = new RL.c(Hb.signal);
        const Sb = null !== (Vb = Hb.fetch) && void 0 !== Vb ? Vb : fetch;
        this.seat = (0, GY.i)(bb.endpoint, bb.roomName, bb.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (bb, Lb) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Sb(bb, Lb)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(bb) {
        if ("rematched" === this.use) return;
        (0, RL.t)(bb);
        const Lb = "pending" !== this.request,
          Qb = () => {
            this.abort((0, RL.e)(bb))
          };
        let Yb;
        null === bb || void 0 === bb || bb.addEventListener("abort", Qb, {
          once: !0
        });
        try {
          Yb = await this.seat
        } catch (Vb) {
          if ((0, RL.t)(bb), !Lb) throw Vb;
          return void(this.use = "lost")
        } finally {
          null === bb || void 0 === bb || bb.removeEventListener("abort", Qb)
        }
        if ((0, RL.t)(bb), !(this.ageMs() > YH)) return this.use = "taken", Yb;
        this.use = "renewed"
      }
      async reserveInstead(bb, Lb) {
        try {
          return await bb()
        } catch (Qb) {
          const Vb = this.holdLeftMs();
          if (!(Qb instanceof LL.n) || Qb.code !== Yb.d.duplicateLobbyNameError.code || 0 === Vb) throw Qb;
          return await this.sleep(Vb + 500, Lb), bb()
        }
      }
      release() {
        const {
          request: bb,
          use: Lb
        } = this, Qb = this.holdsNoSeat();
        return this.abort(), "taken" === Lb || Qb ? null : {
          unused: "unused" === Lb ? "abandoned" : Lb,
          answered: "answered" === bb,
          fR: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var bb;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Lb = null !== (bb = this.answeredAt) && void 0 !== bb ? bb : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Qb = Math.max(this.wallNow() - Lb.wall, this.monoNow() - Lb.mono);
        return Math.max(0, 1e3 * QH.d.seatReservationSeconds - Qb)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(bb) {
        (0, RL.j)(this.follow.controller, bb)
      }
    }
    var HH = Qb(39109),
      SH = Qb(44927);
    const rH = [0, 1e3, 4e3],
      fH = rH.length,
      mH = new Uint8Array(0);
    class AH {
      constructor(bb) {
        if (this.options = bb, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === bb.module) return this.stopped = !0, void bb.fail("no wasm module for the meshing workers");
        bb.loadWorkers().then((bb => {
          if (this.stopped) return;
          const {
            count: Lb
          } = bb;
          this.workers = bb;
          for (let Qb = 0; Qb < Lb; Qb++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let Qb = 0; Qb < Lb; Qb++) this.start(Qb)
        }), (bb => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", bb))
        }))
      }
      take(bb, Lb, Qb) {
        const Yb = this.slots[Lb];
        if (bb === hQ.ce.Retire) return void(Yb && !Yb.gone && (this.endWorker(Lb), Yb.started = !1, this.giveUp(Lb, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Vb = null === Yb || void 0 === Yb ? void 0 : Yb.worker;
        if (!Vb || !Yb.started) return;
        const Hb = Qb.byteLength;
        let Sb = null;
        bb === hQ.ce.Mesh && Yb.heapRetries > 0 && (Yb.heapRetries--, Sb = this.pooled(Hb, !0)), Sb ??= this.buffer(Hb), new Uint8Array(Sb, 0, Hb).set(Qb), Vb.postMessage({
          type: "job",
          kind: bb,
          bytes: Sb,
          len: Hb
        }, [Sb])
      }
      takeFailedMeshJobs() {
        const bb = this.failedJobs;
        return this.failedJobs = 0, bb
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let bb = 0; bb < this.slots.length; bb++) {
          const Lb = this.slots[bb];
          wH(Lb), Lb.startsWithoutResult = 0, Lb.trapsWithoutResult = 0, null !== Lb.worker && (this.endWorker(bb), this.tellLost(bb))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let bb = 0; bb < this.slots.length; bb++) this.start(bb)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Lb of this.slots) {
          var bb;
          FH(Lb), wH(Lb), null === (bb = Lb.worker) || void 0 === bb || bb.terminate(), Lb.worker = null, Lb.started = !1
        }
      }
      start(bb) {
        const Lb = this.slots[bb];
        wH(Lb);
        const {
          module: Qb
        } = this.options, {
          workers: Yb
        } = this;
        if (this.stopped || this.resting || Lb.gone || null === Qb || null === Yb) return;
        if (Lb.startsWithoutResult >= fH) return void this.giveUp(bb, `failed to start ${fH} times in a row`, "no meshing worker would start");
        let Vb;
        Lb.startsWithoutResult++;
        try {
          Vb = Yb.create()
        } catch (Hb) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${bb} did not start`, Hb), void this.failStart(bb, `it did not start: ${(0,HH.i)(Hb)}`)
        }
        Lb.worker = Vb, Vb.onmessage = Qb => {
          let {
            data: Yb
          } = Qb;
          Lb.worker === Vb && this.onReply(bb, Yb)
        }, Vb.onmessageerror = () => {
          Lb.worker === Vb && this.lose(bb, "a reply could not be read")
        }, Vb.onerror = Qb => {
          Qb.preventDefault(), Lb.worker === Vb && this.lose(bb, Qb.message || "its script failed")
        };
        try {
          Vb.postMessage({
            type: "start",
            module: Qb,
            maxKeptLightStates: Yb.maxKeptLightStates
          })
        } catch (Hb) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${bb} could not be sent the module`, Hb), Vb.terminate(), Lb.worker = null, void this.failStart(bb, `it could not be sent the module: ${(0,HH.i)(Hb)}`)
        }
        Lb.watch = new SH.k(SH.e, (Lb => {
          this.lose(bb, (0, SH.o)(Lb), (() => {
            this.options.onStartTimeout(Lb)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(bb, Lb) {
        const Qb = this.slots[bb];
        switch (Lb.type) {
          case "started":
            FH(Qb), Qb.started = !0, this.options.write(0, hQ.$d.WorkerStarted, 0, bb, 0, mH);
            break;
          case "lost":
            this.lose(bb, Lb.reason);
            break;
          case "memory":
            var Yb, Vb;
            null === (Yb = (Vb = this.options).onMemoryStats) || void 0 === Yb || Yb.call(Vb, bb, Lb.stats);
            break;
          case "result": {
            const Yb = Lb.status === hQ.rb.Trapped;
            if (0 !== Lb.jobId) {
              if (Yb) this.countFailedJob(Lb.outOfMemory, "light_trap", Lb.trap);
              else if (Qb.startsWithoutResult = 0, Qb.trapsWithoutResult = 0, Lb.status === hQ.rb.Refused) {
                const Qb = function(bb) {
                  if (bb.byteLength < 32) return "(no reason)";
                  const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength),
                    Qb = Math.min(Lb.getUint32(28, !0), bb.byteLength - 28 - 4);
                  return (new TextDecoder).decode(bb.subarray(32, 32 + Qb)).slice(0, 200)
                }(new Uint8Array(Lb.bytes, 0, Lb.len));
                this.countFailedJob(uQ.b.test(Qb), "light_refused_input", Qb), this.logRefusal(bb, Qb)
              }
              Lb.status === hQ.rb.HeapRefused && (Qb.heapRetries = Math.min(Qb.heapRetries + 1, 4), this.logHeapRefusal(bb))
            }
            if (this.options.write(Lb.jobId, hQ.$d.JobResult, Lb.status, bb, Lb.workerUs, new Uint8Array(Lb.bytes, 0, Lb.len)), this.recycle(Lb.bytes), Lb.spare && this.recycle(Lb.spare), !Yb) break;
            if (Qb.startsWithoutResult = 0, 0 === Lb.jobId) {
              this.lose(bb, `the tables trapped its wasm: ${Lb.trap}`);
              break
            }
            Qb.trapsWithoutResult++;
            const Vb = Qb.trapsWithoutResult > 6;
            Qb.gone ||= Vb, this.lose(bb, `a job trapped its wasm: ${Lb.trap}`), Vb && this.giveUp(bb, `trapped ${Qb.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(bb, Lb, Qb) {
        if (bb) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Lb) || (this.faultsReported.add(Lb), this.options.onLightFault(Lb, Qb));
        this.failedJobs++
      }
      logRefusal(bb, Lb) {
        var Qb;
        !this.refusals.has(Lb) && this.refusals.size >= 16 && (Lb = "(other reasons)");
        const Yb = (null !== (Qb = this.refusals.get(Lb)) && void 0 !== Qb ? Qb : 0) + 1;
        this.refusals.set(Lb, Yb), (0, aY.z)(Yb) && console.warn(`[bloxd-wasm-client] meshing worker ${bb} refused a chunk (${Yb} so far for this reason): ${Lb}`)
      }
      logHeapRefusal(bb) {
        this.heapRefusals++, (0, aY.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${bb} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(bb, Lb, Qb) {
        const Yb = this.slots[bb];
        if (wH(Yb), Yb.gone = !0, Yb.goneFor = {
            why: Lb,
            failure: Qb
          }, console.warn(`[bloxd-wasm-client] meshing worker ${bb} ${Lb}: giving up on it`), this.slots.every((bb => bb.gone))) {
          this.stop();
          const bb = new Set(this.slots.map((bb => {
              var Lb;
              return null === (Lb = bb.goneFor) || void 0 === Lb ? void 0 : Lb.failure
            }))),
            Lb = this.slots.map(((bb, Lb) => {
              var Qb, Yb;
              return `worker ${Lb} ${null!==(Qb=null===(Yb=bb.goneFor)||void 0===Yb?void 0:Yb.why)&&void 0!==Qb?Qb:"went"}`
            })),
            Vb = 1 === bb.size ? Qb : `no meshing worker is left (${Lb.join(", ")})`;
          this.options.fail(null === Yb.lastLoss ? Vb : `${Vb} (last loss: ${Yb.lastLoss})`)
        }
      }
      lose(bb, Lb, Qb) {
        console.warn(`[bloxd-wasm-client] meshing worker ${bb} was lost: ${Lb}`), this.endWorker(bb), this.slots[bb].lastLoss = Lb, this.stopped || (Qb ? Qb() : this.options.onWorkerLost(Lb), this.tellLost(bb), this.restart(bb))
      }
      failStart(bb, Lb) {
        this.slots[bb].lastLoss = Lb, this.options.onWorkerLost(Lb), this.restart(bb)
      }
      restart(bb) {
        const Lb = this.slots[bb],
          Qb = Lb.startsWithoutResult,
          Yb = Qb < rH.length ? rH[Qb] : 0;
        0 !== Yb ? Lb.restartTimer = setTimeout((() => {
          Lb.restartTimer = null, this.start(bb)
        }), Yb) : this.start(bb)
      }
      endWorker(bb) {
        var Lb, Qb, Yb;
        const Vb = this.slots[bb];
        FH(Vb), null === (Lb = Vb.worker) || void 0 === Lb || Lb.terminate(), Vb.worker = null, Vb.heapRetries = 0, null === (Qb = (Yb = this.options).onMemoryGone) || void 0 === Qb || Qb.call(Yb, bb)
      }
      tellLost(bb) {
        const Lb = this.slots[bb];
        Lb.started && (Lb.started = !1, this.options.write(0, hQ.$d.WorkerLost, 0, bb, 0, mH))
      }
      buffer(bb) {
        var Lb;
        return null !== (Lb = this.pooled(bb)) && void 0 !== Lb ? Lb : new ArrayBuffer(Math.max(16384, bb))
      }
      pooled(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = -1;
        for (let Vb = 0; Vb < this.pool.length; Vb++) {
          const Yb = this.pool[Vb].byteLength;
          Yb >= bb && (Qb < 0 || (Lb ? Yb > this.pool[Qb].byteLength : Yb < this.pool[Qb].byteLength)) && (Qb = Vb)
        }
        if (Qb < 0) return null;
        const Yb = this.pool[Qb];
        return this.pool[Qb] = this.pool[this.pool.length - 1], this.pool.pop(), Yb
      }
      recycle(bb) {
        this.pool.length < 4 * this.slots.length && bb.byteLength > 0 && bb.byteLength <= 1048576 && this.pool.push(bb)
      }
    }

    function FH(bb) {
      var Lb;
      null === (Lb = bb.watch) || void 0 === Lb || Lb.cancel(), bb.watch = null
    }

    function wH(bb) {
      null !== bb.restartTimer && (clearTimeout(bb.restartTimer), bb.restartTimer = null)
    }
    var XH = Qb(39393),
      GH = Qb(39417),
      TH = Qb(44931),
      kH = Qb(44935),
      iH = (Qb(39452), Qb(39147)),
      aH = Qb(44938),
      lH = Qb(39557);

    function NH(bb) {
      const Lb = new Uint8Array(bb.length >> 2);
      for (let Qb = 0; Qb < Lb.length; Qb++) Lb[Qb] = bb[4 * Qb + 3];
      return Lb
    }
    async function sH(bb) {
      const Lb = await (0, aH.h)(bb);
      try {
        const {
          width: bb,
          height: Qb,
          pixels: Yb
        } = (0, lH.q)(Lb);
        return {
          width: bb,
          height: Qb,
          alpha: NH(Yb)
        }
      } finally {
        Lb.close()
      }
    }
    class xH {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sH;
        this.session = bb, this.sources = Lb, this.warn = Qb, this.load = Yb, this.nextPoll = 0, this.lG = !1, this.warned = new Set
      }
      drain(bb) {
        if (bb < this.nextPoll) return;
        this.nextPoll = bb + 250;
        const Lb = this.session.sunShadowWantedTextures();
        if (Lb)
          for (let Qb = 0; Qb + 1 < Lb.length; Qb += 2) this.hand(Lb[Qb], Lb[Qb + 1]);
        for (const Qb of this.session.takeSunShadowWarnings()) this.warn(Qb)
      }
      dispose() {
        this.lG = !0
      }
      async hand(bb, Lb) {
        var Qb, Yb, Vb, Hb, Sb;
        let rb, fb = null;
        try {
          if (fb = await this.sources.blockImageUrl(bb), null === fb) throw new Error(`block image ${bb} has no URL`);
          rb = await this.load(fb)
        } catch (Ab) {
          var mb;
          const Lb = null !== (mb = fb) && void 0 !== mb ? mb : `block image ${bb}`;
          this.warned.has(Lb) || (this.warned.add(Lb), this.warn(`sun shadow plane texture ${Lb} didn't load: its blocks cast no shadow`, Ab))
        }
        this.lG || this.session.setSunShadowTexture(bb, Lb, null !== (Qb = null === (Yb = rb) || void 0 === Yb ? void 0 : Yb.width) && void 0 !== Qb ? Qb : 0, null !== (Vb = null === (Hb = rb) || void 0 === Hb ? void 0 : Hb.height) && void 0 !== Vb ? Vb : 0, null === (Sb = rb) || void 0 === Sb ? void 0 : Sb.alpha)
      }
    }
    var zH = Qb(39298),
      PH = Qb(39540),
      gH = Qb(44943),
      JH = Qb(44952),
      eH = Qb(39543),
      KH = Qb(39551),
      pH = Qb(36889),
      MH = Qb(36650),
      oH = Qb(44961);
    const jH = 8192,
      IH = new Set;
    const EH = new Set([...MH.c, "sceneDownload"]);
    var OH = Qb(39335),
      BH = Qb(44862);
    const hH = [1e3, 4e3],
      tH = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function CH(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tH,
        Qb = 0,
        Yb = !1,
        Vb = null,
        Hb = () => {};
      const Sb = () => {
        const Lb = new AbortController;
        Vb = Lb, bb.showScreen(Lb.signal).then((bb => {
          Lb.signal.aborted || (Vb === Lb && (Vb = null), Yb ||= !bb, Hb())
        }))
      };
      let rb = 0;
      try {
        for (; rb < Lb.length;) {
          null === Vb && Sb();
          const fb = new AbortController;
          if (Hb = () => {
              fb.abort()
            }, await bb.sleep(Lb[rb], fb.signal), Yb) return {
            picked: null,
            tries: Qb,
            gaveUp: !1
          };
          fb.signal.aborted || rb++, Qb++;
          const mb = await bb.repick();
          if (Yb) return {
            picked: null,
            tries: Qb,
            gaveUp: !1
          };
          if (null !== mb) return {
            picked: mb,
            tries: Qb,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Qb,
          gaveUp: !0
        }
      } finally {
        (() => {
          var bb;
          null === (bb = Vb) || void 0 === bb || bb.abort(), Vb = null
        })()
      }
    }
    var qH = Qb(44963);
    const uH = new Uint8Array(0);
    let cH = null;

    function yH(bb) {
      return {
        aux: hQ.dc.AdStart | (bb ? hQ.dc.PreventMovement : 0),
        payload: uH
      }
    }
    var WH = Qb(36612),
      DH = Qb(4991),
      UH = Qb(983),
      ZH = Qb(5107);
    class nH {
      constructor(bb) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / bb
      }
      skips(bb, Lb) {
        const Qb = bb - this.lastSeenMs;
        if (this.lastSeenMs = bb, !Lb) return this.dueMs = -1 / 0, !1;
        const Yb = Qb > 0 && Qb <= 50 ? Qb / 2 : 0;
        return bb < this.dueMs - Yb || (this.dueMs = bb - this.dueMs > this.intervalMs ? bb + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const vH = "__bloxdSceneCapture";
    const RH = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      dH = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var bS = Qb(44965);
    class LS {
      constructor(bb) {
        var Lb, Qb;
        this.host = bb, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((bb => {
          this.landRequest = bb
        })), this.follow = bb => {
          let Lb = bb;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const bb = null === this.requested && null !== Lb;
            var Qb;
            bb && (null === (Qb = Lb) || void 0 === Qb || Qb(null));
            const Yb = await this.landing;
            var Vb;
            null === Yb && bb || (null === (Vb = Lb) || void 0 === Vb || Vb(Yb))
          })), () => {
            Lb = null
          }
        }, this.startRead = (Qb = bb.store, Qb.keys().then((bb => ({
          own: bb.includes(PY.c),
          oneShot: bb.includes(PY.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((bb => {
          let {
            own: Lb,
            oneShot: Qb
          } = bb;
          this.oneShotStored = Qb, (Lb || Qb) && this.request()
        })), this.channel = (null !== (Lb = bb.openChannel) && void 0 !== Lb ? Lb : PY.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var bb;
        if (null !== this.requested) return this.requested;
        null === (bb = this.channel) || void 0 === bb || bb.close(), this.channel = null;
        const Lb = this.oneShotStored;
        return this.requested = function(bb, Lb, Qb) {
          return new Promise((Lb => {
            Lb(bb())
          })).catch((bb => (null !== Lb && (0, PY.s)(Lb), Qb(bb), null)))
        }((() => this.host.load(Lb).then((bb => (bb.setGamePackConfirm(this.confirm), this.landed = bb, bb)))), Lb ? this.host.store : null, this.host.FF), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var bb;
          return null !== (bb = this.requested) && void 0 !== bb ? bb : null
        }))
      }
      setGamePackConfirm(bb) {
        var Lb;
        this.confirm = bb, null === (Lb = this.landed) || void 0 === Lb || Lb.setGamePackConfirm(bb)
      }
    }
    var QS = Qb(39189),
      YS = Qb(39391),
      VS = Qb(6088),
      HS = Qb(39721),
      SS = Qb(41538);
    const rS = tQ.hb + 1,
      fS = 4096 * rS;
    class mS {
      constructor(bb, Lb) {
        this.log = bb, this.take = Lb, this.zA = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(bb, Lb) {
        const Qb = this.take();
        Qb.length >= tQ.gb && Qb[0] > 0 && (0, vY.j)("remesh", `${Qb[0]} core records lost to a full log`);
        const Yb = this.zA;
        for (let Vb = tQ.gb; Vb + tQ.hb <= Qb.length; Vb += tQ.hb) {
          for (let bb = Vb; bb < Vb + tQ.hb; bb++) Yb.push(Qb[bb]);
          Yb.push(bb)
        }
        if (Lb || !(Yb.length < fS)) {
          for (let Lb = 0; Lb < Yb.length; Lb += rS) this.feed(Lb, bb);
          Yb.length = 0, Lb && this.log.frame(bb)
        }
      }
      feed(bb, Lb) {
        var Qb;
        const Yb = this.zA,
          Vb = (0, SS.e)(Yb[bb + 1], Yb[bb + 2], Yb[bb + 3]),
          Hb = Yb[bb + 4],
          Sb = Yb[bb + tQ.hb];
        switch (Yb[bb]) {
          case tQ.Eb.Edit:
            this.log.edit(Vb, Sb);
            break;
          case tQ.Eb.Sent:
            this.latest.set(Vb, Hb), this.log.sent(Vb, Hb, Yb[bb + 5], Yb[bb + 6], Yb[bb + 7], null !== (Qb = this.unshown.get(Vb)) && void 0 !== Qb ? Qb : SS.d, Sb);
            break;
          case tQ.Eb.Done: {
            this.log.received(Hb, Yb[bb + 5] / 1e3, Sb);
            const Lb = this.unshown.get(Vb);
            void 0 === Lb ? this.unshown.set(Vb, [Hb]) : Lb.push(Hb);
            break
          }
          case tQ.Eb.Failed: {
            const bb = this.latest.get(Vb);
            void 0 !== bb && bb !== Hb ? this.log.reassign(Vb, Hb, bb) : this.log.failed(Hb), this.ended(Vb, Hb);
            break
          }
          case tQ.Eb.Shown:
            this.log.applied(Vb, Hb, Lb), this.ended(Vb, Hb);
            break;
          case tQ.Eb.Replaced:
            this.log.reassign(Vb, Hb, Yb[bb + 5]), this.ended(Vb, Hb);
            break;
          case tQ.Eb.Emptied:
            this.log.emptied(Vb, Lb);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Yb[bb]}`)
        }
      }
      ended(bb, Lb) {
        this.latest.get(bb) === Lb && this.latest.delete(bb);
        const Qb = this.unshown.get(bb);
        if (void 0 === Qb) return;
        const Yb = Qb.indexOf(Lb);
        Yb >= 0 && Qb.splice(Yb, 1), 0 === Qb.length && this.unshown.delete(bb)
      }
    }
    let AS = null;
    var FS = Qb(5305),
      wS = Qb(43542);
    const XS = "its script failed",
      GS = "the block and item tables did not load",
      TS = new Uint8Array(0);
    class kS {
      constructor(bb) {
        this.options = bb, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.zA = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== bb.module ? bb.write(0, hQ.$d.WorldgenStarted, 0, 0, TS) : this.giveUp()
      }
      take(bb, Lb) {
        if (!(this.gone || null === this.worker && null === this.zA))
          if (bb === hQ.ce.WorldgenSeed) {
            const bb = 0 === Lb.byteLength ? null : this.options.decodeSettings(Lb);
            null === bb ? this.release() : function(bb, Lb) {
              if ((null === bb || void 0 === bb ? void 0 : bb.byteLength) !== Lb.byteLength) return !1;
              for (let Qb = 0; Qb < bb.byteLength; Qb++)
                if (bb[Qb] !== Lb[Qb]) return !1;
              return !0
            }(this.seed, Lb) || (this.seed = Lb.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: bb
            }, []), null !== bb ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (bb === hQ.ce.Generate) {
          var Qb;
          const bb = new DataView(Lb.buffer, Lb.byteOffset, hQ.Vd),
            Yb = null !== (Qb = this.pool.pop()) && void 0 !== Qb ? Qb : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: bb.getUint32(0, !0),
            x: bb.getInt32(4, !0),
            y: bb.getInt32(8, !0),
            z: bb.getInt32(12, !0),
            bytes: Yb
          }, [Yb])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, hQ.$d.WorldgenStarted, 0, 0, TS)))
      }
      stop() {
        var bb;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (bb = this.worker) || void 0 === bb || bb.terminate(), this.worker = null
      }
      post(bb, Lb) {
        var Qb;
        null !== this.zA ? this.zA.push({
          message: bb,
          transfer: Lb
        }) : null === (Qb = this.worker) || void 0 === Qb || Qb.postMessage(bb, Lb)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.zA ??= [])
      }
      endWorker() {
        var bb, Lb, Qb;
        this.endWatch(), null === (bb = this.worker) || void 0 === bb || bb.terminate(), this.worker = null, null === (Lb = (Qb = this.options).onMemoryGone) || void 0 === Lb || Lb.call(Qb)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((bb => {
          this.createWorker = bb, this.wanted && this.start()
        }), (bb => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(bb))
        })))
      }
      start() {
        const {
          module: bb
        } = this.options, Lb = this.createWorker;
        if (this.gone || null === bb || null === Lb) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Qb;
        this.startsWithoutResult++;
        try {
          Qb = Lb()
        } catch (Vb) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Vb), this.lastLoss = `it did not start (${String(Vb)})`, void this.start()
        }
        this.worker = Qb, Qb.onmessage = bb => {
          let {
            data: Lb
          } = bb;
          this.worker === Qb && this.onReply(Qb, Lb)
        }, Qb.onerror = bb => {
          bb.preventDefault(), this.worker === Qb && this.lose(bb.message || XS)
        };
        try {
          Qb.postMessage({
            type: "start",
            module: bb,
            aF: Yb.f.aF
          })
        } catch (Vb) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Vb), this.lastLoss = `it could not be sent the module (${String(Vb)})`, Qb.terminate(), this.worker = null, void this.start()
        }
        this.watch = new SH.k(SH.g, (bb => {
          this.lose((0, SH.o)(bb), (() => {
            this.options.onStartTimeout(bb)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(bb, Lb) {
        switch (Lb.type) {
          case "started": {
            this.endWatch();
            const Lb = this.zA;
            if (null === Lb) {
              this.coreWaits = !1, this.options.write(0, hQ.$d.WorldgenStarted, 0, 0, TS);
              break
            }
            this.zA = null;
            for (const {
                message: Qb,
                transfer: Yb
              }
              of Lb) bb.postMessage(Qb, Yb);
            break
          }
          case "lost":
            this.lose(Lb.reason);
            break;
          case "memory":
            var Qb, Yb;
            null === (Qb = (Yb = this.options).onMemoryStats) || void 0 === Qb || Qb.call(Yb, Lb.stats);
            break;
          case "result":
            this.generated = !0, Lb.status !== hQ.rb.Trapped && (this.startsWithoutResult = 0), this.options.write(Lb.ticket, hQ.$d.WorldgenResult, Lb.status, Lb.workerUs, new Uint8Array(Lb.bytes, 0, Lb.len)), this.recycle(Lb.bytes), Lb.spare && this.recycle(Lb.spare)
        }
      }
      lose(bb, Lb) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${bb}`), this.lastLoss = bb, this.endWorker(), this.gone || (Lb ? Lb() : this.options.onWorkerLost(bb, this.generated), this.dropHeld(), this.zA = null, this.options.write(0, hQ.$d.WorldgenLost, hQ.de.Lost, 0, TS), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, hQ.$d.WorldgenLost, hQ.de.Gone, 0, TS)
      }
      endWatch() {
        var bb;
        null === (bb = this.watch) || void 0 === bb || bb.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.zA) {
          for (const {
              message: bb
            }
            of this.zA) "generate" === bb.type && this.recycle(bb.bytes);
          this.zA.length = 0
        }
      }
      recycle(bb) {
        this.pool.length < 16 && bb.byteLength > 0 && bb.byteLength <= 16384 && this.pool.push(bb)
      }
    }
    var iS = Qb(41314),
      aS = Qb(63),
      lS = Qb(3019),
      NS = Qb(44832),
      sS = Qb(44972),
      xS = Qb(39465),
      zS = Qb(41307);
    const PS = (bb, Lb) => bb.includes(Lb),
      gS = bb => {
        try {
          return bb()
        } catch {
          return !1
        }
      },
      JS = -1,
      eS = bb => {
        try {
          return bb()
        } catch {
          return JS
        }
      };

    function KS(bb, Lb) {
      return {
        probe: (Qb, Yb, Vb) => {
          try {
            return ((Qb, Yb, Vb) => {
              switch (Qb) {
                case hQ.tc.StackCheck:
                  return Lb.stackCheck() ? 1 : 0;
                case hQ.tc.ConfirmMesh:
                  return Lb.confirmMesh();
                case hQ.tc.IndexPassReplaced:
                  return Lb.indexPassReplaced() ? 1 : 0;
                case hQ.tc.ProductSubChanged:
                  return Lb.productSubChanged() ? 1 : 0;
                case hQ.tc.RenderStatus:
                  return Lb.jA();
                case hQ.tc.Held:
                  return Lb.zA();
                case hQ.tc.PlayerKilledSubs:
                  return Lb.playerKilledSubs();
                case hQ.Z: {
                  const Qb = Lb.getComplete();
                  return null === Qb ? 0 : (0, vV.k)(vV.v, vV.kb, [Qb, new vV.d((0, vV.G)(bb()), Yb, Vb)]).written
                }
                default:
                  return 0
              }
            })(Qb, Yb, Vb)
          } catch {
            return hQ.ic
          }
        }
      }
    }
    class pS {
      constructor(bb) {
        this.write = bb, this.flagsWritten = 0, this.written = (0, vV.o)(null)
      }
      pF(bb) {
        let {
          flags: Lb,
          values: Qb
        } = bb;
        for (let Yb = 0; Yb < Qb.length; Yb++) this.value(Qb[Yb][0], Qb[Yb][1]);
        this.setFlags(Lb | hQ.h.Ready)
      }
      value(bb, Lb) {
        this.written[bb] !== Lb && this.write(bb, Lb, 0) && (this.written[bb] = Lb)
      }
      setFlags(bb) {
        const Lb = bb & ~this.flagsWritten;
        0 !== Lb && this.write(hQ.j.Flags, Lb, Lb) && (this.flagsWritten |= Lb)
      }
      originStackHit() {
        return this.write(hQ.j.Flags, hQ.h.OriginStackHit, hQ.h.OriginStackHit)
      }
    }
    const MS = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      oS = 1e3;
    let jS;
    const IS = ["length", 0, 1, 2, "a", 3, 96, void 0, null, "s", "c3RhY2", "cw==", 1e5, 38, 6, 5, 144, "d", 149, "f", 128, 244, 33554432, 67108864, 181, "e", 164, "string", 4, "g", "b", "c", 40, 97, 18, "stack", "name", !1, 45, !0, "../red", "acted.", "js", 155, 1023, 139, 65536, 10, 55296, 56320, 76, 12, 63, 61, 192, "Invalid byte index", 157, 255, 224, 31, "Invalid continuation byte", 240, 15, 7, 74, 60, "s=", 122, "o", 86, 170, 87, 243, 182, 82, 16, 8, 65, 200, "EXrRtz", "J", 512, 256, "012345", 67, 211, 56319, 57343, 159, 65535, 169, 24, 241, 32, 19, 64, 173, 26, 104, 90, 229, 230, 48, "u", "functi", "on", "C", 43, 1e3, "expire", "=", ";", ";path=", "/", 150, 210, 64512, 68, 187, 33, "Lone s", "urroga", "te U+", 4294967168, 4294965248, 4294901760, 4292870144, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 17, "k", "B", 70, "protot", "ype", "decode", 165, "I=", "eTR5bm", "t", "r", "Kd", "h", "chEven", "dispat", "w", "now", 236, "v", "confir", "mMesh", "produc", "i", "player", "Killed", "number", "toString", "get", "q", "hb", "j", "None", 11, 246, 13, "En", "tOverw", "ritten", "plete", "p"];

    function ES() {}

    function OS() {
      OS = function() {}
    }
    jS = function(bb) {
      let Lb = arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : () => IS[8],
        Qb = arguments[IS[0]] > IS[3] && arguments[IS[3]] !== IS[7] ? arguments[IS[3]] : IS[8],
        Yb = arguments[IS[0]] > IS[5] && arguments[IS[5]] !== IS[7] ? arguments[IS[5]] : "";
      const Vb = window,
        Hb = (0, vV[IS[9]])("RXJyb3" + IS[142]),
        Sb = (0, vV[IS[9]])(IS[10] + IS[66]),
        rb = (0, vV[IS[9]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        mb = (0, vV[IS[9]])(IS[10] + "tUcmFjZUxpbWl0"),
        Ab = (0, vV[IS[9]])("bmF0aXZl"),
        Fb = [(0, vV[IS[9]])("bWFpbi5qcw=="), (0, vV[IS[9]])("aW5kZXguanM="), (0, vV[IS[9]])("dXNlcnNjcmlwdA=="), (0, vV[IS[9]])("Y29udGVudC5q" + IS[11]), (0, vV[IS[9]])("b3B0aW9ucy5q" + IS[11]), (0, vV[IS[9]])("cG9wdXAuanM="), (0, vV[IS[9]])("LnVzZXIuanM="), (0, vV[IS[9]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        wb = function(bb) {
          let Lb = arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : IS[37];
          const Qb = Vb[Hb],
            Yb = Qb;
          try {
            Yb[mb] < IS[12] && (Yb[mb] = IS[12])
          } catch {
            function kb(...bb) {
              OS(bb[IS[0]] = IS[1], bb[-IS[21]] = function(...bb) {
                for (OS(bb[IS[0]] = IS[2], bb[-IS[20]] = IS[1], bb[IS[15]] = {}, bb[-IS[16]] = IS[1], bb[IS[17]] = IS[1], bb[IS[19]] = IS[1], bb[IS[14]] = bb[IS[1]].length), bb[-IS[13]] = IS[1]; bb[-IS[13]] < bb[IS[14]]; bb[-IS[13]]++) {
                  for (OS(bb[IS[15]] = {}, bb[-IS[16]] = IS[1], bb[IS[17]] = IS[2]), bb[IS[18]] = bb[-IS[13]] + IS[2]; bb[IS[18]] < bb[IS[14]]; bb[IS[18]]++) bb[IS[1]][bb[-IS[13]]].x !== bb[IS[1]][bb[IS[18]]].x || bb[IS[1]][bb[-IS[13]]].y !== bb[IS[1]][bb[IS[18]]].y ? (bb[IS[1]][bb[-IS[13]]].y === bb[IS[1]][bb[IS[18]]].y ? bb[IS[19]] = Number.MAX_SAFE_INTEGER : bb[IS[19]] = (bb[IS[1]][bb[-IS[13]]].x - bb[IS[1]][bb[IS[18]]].x) / (bb[IS[1]][bb[-IS[13]]].y - bb[IS[1]][bb[IS[18]]].y), bb[IS[15]][bb[IS[19]]] || (bb[IS[15]][bb[IS[19]]] = IS[1]), OS(bb[IS[15]][bb[IS[19]]]++, bb[-IS[16]] = Math.max(bb[-IS[16]], bb[IS[15]][bb[IS[19]]]))) : bb[IS[17]]++;
                  OS(bb[-IS[16]] += bb[IS[17]], bb[-IS[20]] = Math.max(bb[-IS[20]], bb[-IS[16]]))
                }
                return bb[-IS[20]]
              }, console.log(bb[-IS[21]]))
            }
            return "E8WKUz" in ES && kb(), IS[8]
          }
          let fb = "string" === typeof(Ab = (new Qb)[Sb]) ? Ab : `${Ab}`;
          var Ab;
          const wb = {},
            Xb = Yb[rb];
          if (typeof Xb === IS[104] + IS[105]) {
            function ib(...bb) {
              function Lb(bb) {
                return bb[IS[2]] * IS[23] + (bb[IS[1]] < IS[1] ? IS[22] | bb[IS[1]] : bb[IS[1]])
              }

              function Qb(...bb) {
                switch (bb[IS[0]] = IS[2], ((bb[IS[1]] & IS[22]) !== IS[1]) * IS[2] + (bb[IS[1]] < IS[1]) * IS[3]) {
                  case IS[1]:
                    return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])];
                  case IS[2]:
                    return [bb[IS[1]] % IS[22] - IS[22], Math.trunc(bb[IS[1]] / IS[23]) + IS[2]];
                  case IS[3]:
                    return [((bb[IS[1]] + IS[22]) % IS[22] + IS[22]) % IS[22], Math.round(bb[IS[1]] / IS[23])];
                  case IS[5]:
                    return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])]
                }
              }
              bb[IS[0]] = IS[1], OS(bb[IS[4]] = Lb([IS[3], IS[28]]), bb[-IS[24]] = Lb([IS[2], IS[3]]), bb[IS[3]] = bb[IS[4]] + bb[-IS[24]], bb[IS[17]] = bb[IS[3]] - bb[-IS[24]], bb[IS[25]] = bb[IS[17]] * IS[3], bb[-IS[26]] = bb[IS[25]] / IS[3], console.log(Qb(bb[IS[3]])), console.log(Qb(bb[IS[17]])), console.log(Qb(bb[IS[25]])), console.log(Qb(bb[-IS[26]])))
            }
            "mkqOidw" in ES && ib(), (0, vV[IS[135]])(Xb, Qb, [wb])
          }
          let Gb = wb[Sb];
          if (Lb && (fb = (0, aS[IS[19]])(fb), typeof Gb === IS[27])) {
            function ab(...bb) {
              bb[IS[0]] = IS[1];
              const Lb = require("path"),
                {
                  version: Qb
                } = require("../../package"),
                {
                  version: Yb
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: Vb
                } = require("@redacted/components/package"),
                {
                  sdkVersion: Hb
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Lb.resolve(__dirname, IS[40] + IS[41] + IS[42])
            }
            "D_CUdV" in ES && ab(), Gb = (0, aS[IS[19]])(Gb)
          }
          const Tb = bb ? Fb[IS[0]] : Fb[IS[0]] - IS[2];
          for (let lb = IS[1]; lb < Tb; lb++) {
            if (PS(fb, Fb[lb])) return {
              [IS[35]]: fb,
              [IS[36]]: Fb[lb]
            };
            if (typeof Gb === IS[27] && PS(Gb, Fb[lb])) {
              function Nb(...bb) {
                OS(bb[IS[0]] = IS[1], bb[IS[4]] = function(...bb) {
                  for (OS(bb[IS[0]] = IS[2], bb[-IS[34]] = IS[1], bb[IS[30]] = {}, bb[IS[31]] = IS[1], bb[IS[28]] = IS[1], bb[IS[33]] = IS[1], bb[IS[14]] = bb[IS[1]].length), bb[IS[29]] = IS[1]; bb[IS[29]] < bb[IS[14]]; bb[IS[29]]++) {
                    for (OS(bb[IS[30]] = {}, bb[IS[31]] = IS[1], bb[IS[28]] = IS[2]), bb[IS[32]] = bb[IS[29]] + IS[2]; bb[IS[32]] < bb[IS[14]]; bb[IS[32]]++) bb[IS[1]][bb[IS[29]]].x !== bb[IS[1]][bb[IS[32]]].x || bb[IS[1]][bb[IS[29]]].y !== bb[IS[1]][bb[IS[32]]].y ? (bb[IS[1]][bb[IS[29]]].y === bb[IS[1]][bb[IS[32]]].y ? bb[IS[33]] = Number.MAX_SAFE_INTEGER : bb[IS[33]] = (bb[IS[1]][bb[IS[29]]].x - bb[IS[1]][bb[IS[32]]].x) / (bb[IS[1]][bb[IS[29]]].y - bb[IS[1]][bb[IS[32]]].y), bb[IS[30]][bb[IS[33]]] || (bb[IS[30]][bb[IS[33]]] = IS[1]), OS(bb[IS[30]][bb[IS[33]]]++, bb[IS[31]] = Math.max(bb[IS[31]], bb[IS[30]][bb[IS[33]]]))) : bb[IS[28]]++;
                    OS(bb[IS[31]] += bb[IS[28]], bb[-IS[34]] = Math.max(bb[-IS[34]], bb[IS[31]]))
                  }
                  return bb[-IS[34]]
                }, console.log(bb[IS[4]]))
              }
              return "tMF36B" + IS[157] in ES && Nb(), {
                [IS[35]]: Gb,
                [IS[36]]: Fb[lb]
              }
            }
          }
          return IS[8]
        },
        Xb = function(bb) {
          return wb(bb, arguments[IS[0]] > IS[2] && arguments[IS[2]] !== IS[7] ? arguments[IS[2]] : IS[37]) !== IS[8]
        };
      let Gb = IS[8],
        Tb = IS[8],
        kb = IS[8],
        ib = IS[8],
        ab = IS[8],
        lb = IS[8];
      const Nb = (...bb) => {
        bb[IS[0]] = IS[2], "lRXEPl" in ES && function(...bb) {
          bb[IS[0]] = IS[1]
        }();
        try {
          return bb[IS[1]]()
        } catch {
          function Lb(...bb) {
            OS(bb[IS[0]] = IS[1], bb[IS[4]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", bb[IS[30]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", bb[-IS[38]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", bb[IS[4]].match(bb[IS[30]] + bb[-IS[38]]))
          }
          return "L1IU14" in ES && Lb(), IS[39]
        }
      };
      let sb = IS[37];
      const xb = () => {
          !sb && (0, vV[IS[103]])() && (sb = IS[39])
        },
        zb = bb => {
          try {
            return bb()
          } catch {
            function Lb(...bb) {
              bb[IS[0]] = IS[1];
              const Lb = require("path"),
                {
                  version: Qb
                } = require("../../package"),
                {
                  version: Yb
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: Vb
                } = require("@redacted/components/package"),
                {
                  sdkVersion: Hb
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Lb.resolve(__dirname, IS[40] + IS[41] + IS[42])
            }
            return "G3wCgsx" in ES && Lb(), IS[7]
          }
        },
        Pb = (...bb) => {
          bb[IS[0]] = IS[2], "RgZsGt" in ES && function() {
            ! function(...bb) {
              function Lb(...bb) {
                for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = [], bb[-IS[43]] = IS[1], bb[IS[31]] = bb[IS[1]].length, bb[IS[17]] = IS[7], bb[IS[25]] = IS[7]); bb[-IS[43]] < bb[IS[31]];) OS(bb[IS[17]] = bb[IS[1]].charCodeAt(bb[-IS[43]]++), bb[IS[17]] >= IS[48] && bb[IS[17]] <= IS[86] && bb[-IS[43]] < bb[IS[31]] ? (bb[IS[25]] = bb[IS[1]].charCodeAt(bb[-IS[43]]++), (bb[IS[25]] & IS[116]) == IS[49] ? bb[IS[4]].push(((bb[IS[17]] & IS[44]) << IS[47]) + (bb[IS[25]] & IS[44]) + IS[46]) : (bb[IS[4]].push(bb[IS[17]]), bb[-IS[43]]--)) : bb[IS[4]].push(bb[IS[17]]));
                return bb[IS[4]]
              }

              function Qb(...Lb) {
                for (OS(Lb[IS[0]] = IS[2], Lb[IS[4]] = Lb[IS[1]].length, Lb[-IS[45]] = -IS[2], Lb[IS[5]] = IS[7], Lb[IS[17]] = ""); ++Lb[-IS[45]] < Lb[IS[4]];) Lb[IS[5]] = Lb[IS[1]][Lb[-IS[45]]], Lb[IS[5]] > IS[89] && OS(Lb[IS[5]] -= IS[46], Lb[IS[17]] += bb[IS[2]](Lb[IS[5]] >>> IS[47] & IS[44] | IS[48]), Lb[IS[5]] = IS[49] | Lb[IS[5]] & IS[44]), Lb[IS[17]] += bb[IS[2]](Lb[IS[5]]);
                return Lb[IS[17]]
              }

              function Yb(...bb) {
                if (bb[IS[0]] = IS[2], bb[IS[1]] >= IS[48] && bb[IS[1]] <= IS[87]) throw Error(IS[120] + IS[121] + IS[122] + bb[IS[1]].toString(IS[75]).toUpperCase() + " is not a scalar valu" + IS[25])
              }

              function Vb(...Lb) {
                return Lb[IS[0]] = IS[3], bb[IS[2]](Lb[IS[1]] >> Lb[IS[2]] & IS[52] | IS[20])
              }

              function Hb(...Lb) {
                return Lb[IS[0]] = IS[2], (Lb[IS[1]] & IS[123]) == IS[1] ? bb[IS[2]](Lb[IS[1]]) : (Lb[-IS[50]] = "", (Lb[IS[1]] & IS[124]) == IS[1] ? Lb[-IS[50]] = bb[IS[2]](Lb[IS[1]] >> IS[14] & IS[59] | IS[54]) : (Lb[IS[1]] & IS[125]) == IS[1] ? OS(Yb(Lb[IS[1]]), Lb[-IS[50]] = bb[IS[2]](Lb[IS[1]] >> IS[51] & IS[62] | IS[58]), Lb[-IS[50]] += Vb(Lb[IS[1]], IS[14])) : (Lb[IS[1]] & IS[126]) == IS[1] && OS(Lb[-IS[50]] = bb[IS[2]](Lb[IS[1]] >> IS[34] & IS[63] | IS[61]), Lb[-IS[50]] += Vb(Lb[IS[1]], IS[51]), Lb[-IS[50]] += Vb(Lb[IS[1]], IS[14])), Lb[-IS[50]] += bb[IS[2]](Lb[IS[1]] & IS[52] | IS[20]), Lb[-IS[50]])
              }

              function Sb(...bb) {
                for (OS(bb[IS[0]] = IS[2], bb[IS[2]] = Lb(bb[IS[1]]), bb[IS[30]] = bb[IS[2]].length, bb[IS[31]] = -IS[2], bb[IS[17]] = IS[7], bb[-IS[53]] = ""); ++bb[IS[31]] < bb[IS[30]];) OS(bb[IS[17]] = bb[IS[2]][bb[IS[31]]], bb[-IS[53]] += Hb(bb[IS[17]]));
                return bb[-IS[53]]
              }

              function rb(...Lb) {
                if (Lb[IS[0]] = IS[1], bb[IS[30]] >= bb[IS[5]]) throw Error(IS[55]);
                if (OS(Lb[IS[30]] = bb[IS[17]][bb[IS[30]]] & IS[57], bb[IS[30]]++), (Lb[IS[30]] & IS[54]) == IS[20]) return Lb[IS[30]] & IS[52];
                throw Error(IS[60])
              }

              function fb(...Lb) {
                if (OS(Lb[IS[0]] = IS[1], Lb[IS[56]] = IS[7], Lb[-IS[38]] = IS[7], Lb[IS[31]] = IS[7], Lb[IS[17]] = IS[7], Lb[IS[28]] = IS[7]), bb[IS[30]] > bb[IS[5]]) throw Error(IS[55]);
                if (bb[IS[30]] == bb[IS[5]]) return IS[37];
                if (OS(Lb[IS[56]] = bb[IS[17]][bb[IS[30]]] & IS[57], bb[IS[30]]++), (Lb[IS[56]] & IS[20]) == IS[1]) return Lb[IS[56]];
                if ((Lb[IS[56]] & IS[58]) == IS[54]) {
                  if (OS(Lb[-IS[38]] = rb(), Lb[IS[28]] = (Lb[IS[56]] & IS[59]) << IS[14] | Lb[-IS[38]]), Lb[IS[28]] >= IS[20]) return Lb[IS[28]];
                  throw Error(IS[60])
                }
                if ((Lb[IS[56]] & IS[61]) == IS[58]) {
                  if (OS(Lb[-IS[38]] = rb(), Lb[IS[31]] = rb(), Lb[IS[28]] = (Lb[IS[56]] & IS[62]) << IS[51] | Lb[-IS[38]] << IS[14] | Lb[IS[31]]), Lb[IS[28]] >= IS[127]) return Yb(Lb[IS[28]]), Lb[IS[28]];
                  throw Error(IS[60])
                }
                if ((Lb[IS[56]] & IS[128]) == IS[61] && (OS(Lb[-IS[38]] = rb(), Lb[IS[31]] = rb(), Lb[IS[17]] = rb(), Lb[IS[28]] = (Lb[IS[56]] & IS[63]) << IS[34] | Lb[-IS[38]] << IS[51] | Lb[IS[31]] << IS[14] | Lb[IS[17]]), Lb[IS[28]] >= IS[46] && Lb[IS[28]] <= IS[129])) return Lb[IS[28]];
                throw Error(IS[130])
              }

              function mb(...Yb) {
                for (OS(Yb[IS[0]] = IS[2], bb[IS[17]] = Lb(Yb[IS[1]]), bb[IS[5]] = bb[IS[17]].length, bb[IS[30]] = IS[1], Yb[IS[64]] = [], Yb[IS[3]] = IS[7]);
                  (Yb[IS[3]] = fb()) !== IS[37];) Yb[IS[64]].push(Yb[IS[3]]);
                return Qb(Yb[IS[64]])
              }
              OS(bb[IS[0]] = IS[2], bb[IS[2]] = String.fromCharCode), OS(bb[IS[17]] = IS[7], bb[IS[5]] = IS[7], bb[IS[30]] = IS[7]), OS(bb[IS[1]].version = IS[131], bb[IS[1]].encode = Sb, bb[IS[1]].decode = mb)
            }(typeof exports === IS[132] + IS[133] ? this.utf8 = {} : exports)
          }();
          try {
            function Lb(...bb) {
              bb[IS[0]] = IS[1]
            }
            return "tdagpR" + IS[150] in ES && Lb(), bb[IS[1]](), IS[39]
          } catch {
            function Qb(...bb) {
              function Lb(...bb) {
                return bb[IS[0]] = IS[2], bb[IS[1]][IS[2]] * IS[23] + (bb[IS[1]][IS[1]] < IS[1] ? IS[22] | bb[IS[1]][IS[1]] : bb[IS[1]][IS[1]])
              }

              function Qb(...bb) {
                switch (bb[IS[0]] = IS[2], ((bb[IS[1]] & IS[22]) !== IS[1]) * IS[2] + (bb[IS[1]] < IS[1]) * IS[3]) {
                  case IS[1]:
                    return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])];
                  case IS[2]:
                    return [bb[IS[1]] % IS[22] - IS[22], Math.trunc(bb[IS[1]] / IS[23]) + IS[2]];
                  case IS[3]:
                    return [((bb[IS[1]] + IS[22]) % IS[22] + IS[22]) % IS[22], Math.round(bb[IS[1]] / IS[23])];
                  case IS[5]:
                    return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])]
                }
              }
              bb[IS[0]] = IS[1], OS(bb[IS[31]] = Lb([IS[3], IS[28]]), bb[IS[17]] = Lb([IS[2], IS[3]]), bb[IS[3]] = bb[IS[31]] + bb[IS[17]], bb[IS[19]] = bb[IS[3]] - bb[IS[17]], bb[IS[29]] = bb[IS[19]] * IS[3], bb[-IS[67]] = bb[IS[29]] / IS[3], console.log(Qb(bb[IS[3]])), console.log(Qb(bb[IS[19]])), console.log(Qb(bb[IS[29]])), console.log(Qb(bb[-IS[67]])))
            }
            return "shfWSR" in ES && Qb(), IS[37]
          }
        },
        gb = (0, vV[IS[9]])("a29qbzYzb25i"),
        Jb = (0, vV[IS[68]])(IS[8]);
      let eb = IS[8],
        Kb = IS[37],
        pb = IS[37];
      const Mb = (0, vV[IS[68]])(IS[8]);
      let ob = IS[1];
      const jb = (0, vV[IS[68]])(IS[8]);
      let Ib = IS[1];
      const Eb = (0, vV[IS[68]])(IS[8]);
      let Ob = IS[37],
        Bb = IS[37];
      const hb = (Lb, Qb) => {
          if (Lb === bb) {
            function Sb(...bb) {
              OS(bb[IS[0]] = IS[1], bb[IS[74]] = function(...bb) {
                for (OS(bb[IS[0]] = IS[2], bb[IS[73]] = IS[1], bb[IS[70]] = {}, bb[IS[5]] = IS[1], bb[IS[62]] = IS[1], bb[IS[72]] = IS[1], bb[IS[19]] = bb[IS[1]].length), bb[-IS[69]] = IS[1]; bb[-IS[69]] < bb[IS[19]]; bb[-IS[69]]++) {
                  for (OS(bb[IS[70]] = {}, bb[IS[5]] = IS[1], bb[IS[62]] = IS[2]), bb[IS[71]] = bb[-IS[69]] + IS[2]; bb[IS[71]] < bb[IS[19]]; bb[IS[71]]++) bb[IS[1]][bb[-IS[69]]].x !== bb[IS[1]][bb[IS[71]]].x || bb[IS[1]][bb[-IS[69]]].y !== bb[IS[1]][bb[IS[71]]].y ? (bb[IS[1]][bb[-IS[69]]].y === bb[IS[1]][bb[IS[71]]].y ? bb[IS[72]] = Number.MAX_SAFE_INTEGER : bb[IS[72]] = (bb[IS[1]][bb[-IS[69]]].x - bb[IS[1]][bb[IS[71]]].x) / (bb[IS[1]][bb[-IS[69]]].y - bb[IS[1]][bb[IS[71]]].y), bb[IS[70]][bb[IS[72]]] || (bb[IS[70]][bb[IS[72]]] = IS[1]), OS(bb[IS[70]][bb[IS[72]]]++, bb[IS[5]] = Math.max(bb[IS[5]], bb[IS[70]][bb[IS[72]]]))) : bb[IS[62]]++;
                  OS(bb[IS[5]] += bb[IS[62]], bb[IS[73]] = Math.max(bb[IS[73]], bb[IS[5]]))
                }
                return bb[IS[73]]
              }, console.log(bb[IS[74]]))
            }
            return "qw9p31" in ES && Sb(), void(eb === IS[8] ? eb = typeof Qb === IS[160] ? Qb : -IS[2] : Kb = IS[39])
          }
          const Vb = Jb[Lb];
          if (!Qb) return void(Vb && (pb = IS[39]));
          if (Lb !== gb) return void(Jb[Lb] = Qb);
          Jb[Lb] = IS[39];
          const Hb = typeof Qb === IS[27] ? Qb : "" + Qb;
          if (Eb[Hb]) {
            function rb() {
              var bb = function(...bb) {
                function Lb(...bb) {
                  return bb[IS[0]] = IS[3], Sb(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])))
                }

                function Qb(...bb) {
                  return bb[IS[0]] = IS[5],
                    function(...bb) {
                      var Lb, Qb, Yb, Vb;
                      for (OS(bb[IS[0]] = IS[3], bb[IS[4]] = bb[IS[2]].length, bb[IS[5]] = Array()), bb[IS[85]] = Array(Math.ceil(bb[IS[1]].length / IS[3])), Lb = IS[1]; Lb < bb[IS[85]].length; Lb++) bb[IS[85]][Lb] = bb[IS[1]].charCodeAt(Lb * IS[3]) << IS[76] | bb[IS[1]].charCodeAt(Lb * IS[3] + IS[2]);
                      for (; bb[IS[85]].length > IS[1];) {
                        for (OS(Vb = Array(), Yb = IS[1]), Lb = IS[1]; Lb < bb[IS[85]].length; Lb++) OS(Yb = (Yb << IS[75]) + bb[IS[85]][Lb], Qb = Math.floor(Yb / bb[IS[4]]), Yb -= Qb * bb[IS[4]]), (Vb.length > IS[1] || Qb > IS[1]) && (Vb[Vb.length] = Qb);
                        OS(bb[IS[5]][bb[IS[5]].length] = Yb, bb[IS[85]] = Vb)
                      }
                      for (bb[IS[15]] = "", Lb = bb[IS[5]].length - IS[2]; Lb >= IS[1]; Lb--) bb[IS[15]] += bb[IS[2]].charAt(bb[IS[5]][Lb]);
                      for (bb[IS[25]] = Math.ceil(bb[IS[1]].length * IS[76] / (Math.log(bb[IS[2]].length) / Math.log(IS[3]))), Lb = bb[IS[15]].length; Lb < bb[IS[25]]; Lb++) bb[IS[15]] = bb[IS[2]][IS[1]] + bb[IS[15]];
                      return bb[IS[15]]
                    }(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])), bb[IS[3]])
                }

                function Vb(...bb) {
                  OS(bb[IS[0]] = IS[3], bb[IS[3]] = fb(bb[IS[1]])), bb[IS[3]].length > IS[75] && (bb[IS[3]] = ab(bb[IS[3]], bb[IS[1]].length * IS[76]));
                  var Lb = Array(IS[75]),
                    Qb = Array(IS[75]);
                  for (bb[IS[77]] = IS[1]; bb[IS[77]] < IS[75]; bb[IS[77]]++) OS(Lb[bb[IS[77]]] = 909522486 ^ bb[IS[3]][bb[IS[77]]], Qb[bb[IS[77]]] = 1549556828 ^ bb[IS[3]][bb[IS[77]]]);
                  return bb[-IS[78]] = ab(Lb.concat(fb(bb[IS[2]])), IS[81] + bb[IS[2]].length * IS[76]), mb(ab(Qb.concat(bb[-IS[78]]), function(...bb) {
                    if (bb[IS[0]] = IS[5], bb[IS[1]] === IS[79] + IS[80]) return bb[IS[2]] + bb[IS[3]]
                  }(IS[79] + IS[80], IS[81], IS[82])))
                }

                function Hb(...Lb) {
                  Lb[IS[0]] = IS[2];
                  try {
                    bb[IS[47]]
                  } catch (Yb) {
                    bb[IS[47]] = IS[1]
                  }
                  for (OS(Lb[IS[2]] = bb[IS[47]] ? IS[83] + "6789ABCDEF" : IS[83] + "6789abcdef", Lb[IS[3]] = "", Lb[IS[5]] = IS[7]), Lb[IS[17]] = IS[1]; Lb[IS[17]] < Lb[IS[1]].length; Lb[IS[17]]++) OS(Lb[IS[5]] = Lb[IS[1]].charCodeAt(Lb[IS[17]]), Lb[IS[3]] += Lb[IS[2]].charAt(Lb[IS[5]] >>> IS[28] & IS[62]) + Lb[IS[2]].charAt(Lb[IS[5]] & IS[62]));
                  return Lb[IS[3]]
                }

                function Sb(...Lb) {
                  Lb[IS[0]] = IS[2];
                  try {
                    bb[IS[2]]
                  } catch (Yb) {
                    bb[IS[2]] = ""
                  }
                  for (OS(Lb[IS[84]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Lb[IS[30]] = "", Lb[IS[31]] = Lb[IS[1]].length), Lb[IS[28]] = IS[1]; Lb[IS[28]] < Lb[IS[31]]; Lb[IS[28]] += IS[5])
                    for (Lb[IS[25]] = Lb[IS[1]].charCodeAt(Lb[IS[28]]) << IS[75] | (Lb[IS[28]] + IS[2] < Lb[IS[31]] ? Lb[IS[1]].charCodeAt(Lb[IS[28]] + IS[2]) << IS[76] : IS[1]) | (Lb[IS[28]] + IS[3] < Lb[IS[31]] ? Lb[IS[1]].charCodeAt(Lb[IS[28]] + IS[3]) : IS[1]), Lb[IS[19]] = IS[1]; Lb[IS[19]] < IS[28]; Lb[IS[19]]++) Lb[IS[28]] * IS[76] + Lb[IS[19]] * IS[14] > Lb[IS[1]].length * IS[76] ? Lb[IS[30]] += bb[IS[2]] : Lb[IS[30]] += Lb[IS[84]].charAt(Lb[IS[25]] >>> IS[14] * (IS[5] - Lb[IS[19]]) & IS[52]);
                  return Lb[IS[30]]
                }

                function rb(...bb) {
                  var Lb, Qb;
                  for (OS(bb[IS[0]] = IS[2], bb[-IS[88]] = "", bb[IS[30]] = -IS[2]); ++bb[IS[30]] < bb[IS[1]].length;) OS(Lb = bb[IS[1]].charCodeAt(bb[IS[30]]), Qb = bb[IS[30]] + IS[2] < bb[IS[1]].length ? bb[IS[1]].charCodeAt(bb[IS[30]] + IS[2]) : IS[1]), IS[48] <= Lb && Lb <= IS[86] && IS[49] <= Qb && Qb <= IS[87] && OS(Lb = IS[46] + ((Lb & IS[44]) << IS[47]) + (Qb & IS[44]), bb[IS[30]]++), Lb <= 127 ? bb[-IS[88]] += String.fromCharCode(Lb) : Lb <= 2047 ? bb[-IS[88]] += String.fromCharCode(IS[54] | Lb >>> IS[14] & IS[59], IS[20] | Lb & IS[52]) : Lb <= IS[89] ? bb[-IS[88]] += String.fromCharCode(IS[58] | Lb >>> IS[51] & IS[62], IS[20] | Lb >>> IS[14] & IS[52], IS[20] | Lb & IS[52]) : Lb <= 2097151 && (bb[-IS[88]] += String.fromCharCode(IS[61] | Lb >>> IS[34] & IS[63], IS[20] | Lb >>> IS[51] & IS[52], IS[20] | Lb >>> IS[14] & IS[52], IS[20] | Lb & IS[52]));
                  return bb[-IS[88]]
                }

                function fb(...bb) {
                  for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = Array(bb[IS[1]].length >> IS[3])), bb[IS[30]] = IS[1]; bb[IS[30]] < bb[IS[4]].length; bb[IS[30]]++) bb[IS[4]][bb[IS[30]]] = IS[1];
                  for (bb[IS[30]] = IS[1]; bb[IS[30]] < bb[IS[1]].length * IS[76]; bb[IS[30]] += IS[76]) bb[IS[4]][bb[IS[30]] >> IS[15]] |= (bb[IS[1]].charCodeAt(bb[IS[30]] / IS[76]) & IS[57]) << IS[91] - bb[IS[30]] % IS[93];
                  return bb[IS[4]]
                }

                function mb(...bb) {
                  for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = ""), bb[-IS[92]] = IS[1]; bb[-IS[92]] < bb[IS[1]].length * IS[93]; bb[-IS[92]] += IS[76]) bb[IS[4]] += String.fromCharCode(bb[IS[1]][bb[-IS[92]] >> IS[15]] >>> IS[91] - bb[-IS[92]] % IS[93] & IS[57]);
                  return bb[IS[4]]
                }

                function Ab(...bb) {
                  return bb[IS[0]] = IS[3], bb[IS[1]] >>> bb[IS[2]] | bb[IS[1]] << IS[93] - bb[IS[2]]
                }

                function Fb(...bb) {
                  return bb[IS[0]] = IS[3], bb[IS[1]] >>> bb[IS[2]]
                }

                function wb(...bb) {
                  return bb[IS[0]] = IS[5], bb[IS[1]] & bb[IS[2]] ^ ~bb[IS[1]] & bb[IS[3]]
                }

                function Xb(...bb) {
                  return bb[IS[0]] = IS[5], bb[IS[1]] & bb[IS[2]] ^ bb[IS[1]] & bb[IS[3]] ^ bb[IS[2]] & bb[IS[3]]
                }

                function Gb(...bb) {
                  return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[3]) ^ Ab(bb[IS[1]], IS[169]) ^ Ab(bb[IS[1]], 22)
                }

                function Tb(...bb) {
                  return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[14]) ^ Ab(bb[IS[1]], IS[167]) ^ Ab(bb[IS[1]], 25)
                }

                function kb(...bb) {
                  return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[63]) ^ Ab(bb[IS[1]], IS[34]) ^ Fb(bb[IS[1]], IS[5])
                }

                function ib(...bb) {
                  return bb[IS[0]] = IS[2], Ab(bb[IS[1]], IS[134]) ^ Ab(bb[IS[1]], IS[94]) ^ Fb(bb[IS[1]], IS[47])
                }

                function ab(...Lb) {
                  var Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, ab, Nb;
                  for (OS(Lb[IS[0]] = IS[3], Lb[IS[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Lb[IS[5]] = new Array(IS[95])), OS(Lb[IS[1]][Lb[IS[2]] >> IS[15]] |= IS[20] << IS[91] - Lb[IS[2]] % IS[93], Lb[IS[1]][(Lb[IS[2]] + IS[95] >> 9 << IS[28]) + IS[62]] = Lb[IS[2]]), Ab = IS[1]; Ab < Lb[IS[1]].length; Ab += IS[75]) {
                    for (OS(Qb = Lb[IS[3]][IS[1]], Yb = Lb[IS[3]][IS[2]], Vb = Lb[IS[3]][IS[3]], Hb = Lb[IS[3]][IS[5]], Sb = Lb[IS[3]][IS[28]], rb = Lb[IS[3]][IS[15]], fb = Lb[IS[3]][IS[14]], mb = Lb[IS[3]][IS[63]]), Fb = IS[1]; Fb < IS[95]; Fb++) OS(Lb[IS[5]][Fb] = Fb < IS[75] ? Lb[IS[1]][Fb + Ab] : lb(lb(lb(ib(Lb[IS[5]][Fb - IS[3]]), Lb[IS[5]][Fb - IS[63]]), kb(Lb[IS[5]][Fb - IS[62]])), Lb[IS[5]][Fb - IS[75]]), ab = lb(lb(lb(lb(mb, Tb(Sb)), wb(Sb, rb, fb)), bb[IS[96]][Fb]), Lb[IS[5]][Fb]), Nb = lb(Gb(Qb), Xb(Qb, Yb, Vb)), mb = fb, fb = rb, rb = Sb, Sb = lb(Hb, ab), Hb = Vb, Vb = Yb, Yb = Qb, Qb = lb(ab, Nb));
                    OS(Lb[IS[3]][IS[1]] = lb(Qb, Lb[IS[3]][IS[1]]), Lb[IS[3]][IS[2]] = lb(Yb, Lb[IS[3]][IS[2]]), Lb[IS[3]][IS[3]] = lb(Vb, Lb[IS[3]][IS[3]]), Lb[IS[3]][IS[5]] = lb(Hb, Lb[IS[3]][IS[5]]), Lb[IS[3]][IS[28]] = lb(Sb, Lb[IS[3]][IS[28]]), Lb[IS[3]][IS[15]] = lb(rb, Lb[IS[3]][IS[15]]), Lb[IS[3]][IS[14]] = lb(fb, Lb[IS[3]][IS[14]]), Lb[IS[3]][IS[63]] = lb(mb, Lb[IS[3]][IS[63]]))
                  }
                  return Lb[IS[3]]
                }

                function lb(...bb) {
                  return OS(bb[IS[0]] = IS[3], bb[IS[3]] = (bb[IS[1]] & IS[89]) + (bb[IS[2]] & IS[89]), bb[IS[5]] = (bb[IS[1]] >> IS[75]) + (bb[IS[2]] >> IS[75]) + (bb[IS[3]] >> IS[75])), bb[IS[5]] << IS[75] | bb[IS[3]] & IS[89]
                }
                return OS(bb[IS[0]] = IS[1], bb[IS[47]] = IS[1], bb[IS[2]] = ""), bb[IS[96]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...bb) {
                    return bb[IS[0]] = IS[2], Hb(function(...bb) {
                      return bb[IS[0]] = IS[2], mb(ab(fb(bb[IS[1]]), bb[IS[1]].length * IS[76]))
                    }(rb(bb[IS[1]])))
                  },
                  b64: Lb,
                  any: Qb,
                  hex_hmac: function(...bb) {
                    return bb[IS[0]] = IS[3], Hb(Vb(rb(bb[IS[1]]), rb(bb[IS[2]])))
                  },
                  b64_hmac: Lb,
                  any_hmac: Qb
                }
              }();
              console.log(bb)
            }
            "qhBVVw" in ES && rb()
          } else {
            if ((0, iS.y)(Hb)) {
              function fb(...bb) {
                OS(bb[IS[0]] = IS[1], bb[IS[102]] = function(...bb) {
                  for (OS(bb[IS[0]] = IS[2], bb[IS[2]] = IS[1], bb[IS[99]] = {}, bb[IS[31]] = IS[1], bb[-IS[100]] = IS[1], bb[IS[15]] = IS[1], bb[-IS[98]] = bb[IS[1]].length), bb[IS[97]] = IS[1]; bb[IS[97]] < bb[-IS[98]]; bb[IS[97]]++) {
                    for (OS(bb[IS[99]] = {}, bb[IS[31]] = IS[1], bb[-IS[100]] = IS[2]), bb[IS[101]] = bb[IS[97]] + IS[2]; bb[IS[101]] < bb[-IS[98]]; bb[IS[101]]++) bb[IS[1]][bb[IS[97]]].x !== bb[IS[1]][bb[IS[101]]].x || bb[IS[1]][bb[IS[97]]].y !== bb[IS[1]][bb[IS[101]]].y ? (bb[IS[1]][bb[IS[97]]].y === bb[IS[1]][bb[IS[101]]].y ? bb[IS[15]] = Number.MAX_SAFE_INTEGER : bb[IS[15]] = (bb[IS[1]][bb[IS[97]]].x - bb[IS[1]][bb[IS[101]]].x) / (bb[IS[1]][bb[IS[97]]].y - bb[IS[1]][bb[IS[101]]].y), bb[IS[99]][bb[IS[15]]] || (bb[IS[99]][bb[IS[15]]] = IS[1]), OS(bb[IS[99]][bb[IS[15]]]++, bb[IS[31]] = Math.max(bb[IS[31]], bb[IS[99]][bb[IS[15]]]))) : bb[-IS[100]]++;
                    OS(bb[IS[31]] += bb[-IS[100]], bb[IS[2]] = Math.max(bb[IS[2]], bb[IS[31]]))
                  }
                  return bb[IS[2]]
                }, console.log(bb[IS[102]]))
              }
              return "NtUhTW" in ES && fb(), void(Bb = IS[39])
            }
            if ((0, iS[IS[136]])(Hb))
              if (ob < 8) {
                function mb(...bb) {
                  OS(bb[IS[0]] = IS[1], bb[IS[25]] = function(...bb) {
                    for (OS(bb[IS[0]] = IS[2], bb[IS[2]] = bb[IS[1]].length, bb[IS[3]] = [], bb[IS[31]] = IS[1]), bb[IS[28]] = IS[1]; bb[IS[28]] < bb[IS[2]]; bb[IS[28]]++) bb[IS[3]].push(bb[IS[28]] !== IS[1] && bb[IS[1]][bb[IS[28]]] > bb[IS[1]][bb[IS[28]] - IS[2]] ? bb[IS[3]][bb[IS[28]] - IS[2]] + IS[2] : IS[2]);
                    for (bb[IS[15]] = bb[IS[2]] - IS[2]; bb[IS[15]] >= IS[1]; bb[IS[15]]--) bb[IS[15]] !== bb[IS[2]] - IS[2] && bb[IS[1]][bb[IS[15]]] > bb[IS[1]][bb[IS[15]] + IS[2]] && (bb[IS[3]][bb[IS[15]]] = Math.max(bb[IS[3]][bb[IS[15]]], bb[IS[3]][bb[IS[15]] + IS[2]] + IS[2])), bb[IS[31]] += bb[IS[3]][bb[IS[15]]];
                    return bb[IS[31]]
                  }, console.log(bb[IS[25]]))
                }
                "OstcAn" in ES && mb(), OS(Eb[Hb] = IS[39], Mb[ob++] = Hb, Ob ||= (0, iS[IS[103]])(Hb))
              } else !Ob && (0, iS[IS[103]])(Hb) && OS(Eb[Hb] = IS[39], Mb[8 - IS[2]] = Hb, Ob = IS[39]);
            else Ib < 4 && OS(Eb[Hb] = IS[39], jb[Ib++] = Hb)
          }
        },
        tb = (0, lS[IS[147]])(bb),
        Cb = tb ? tb.replaced : (() => {
          try {
            return Vb[bb]
          } catch {
            function Lb(...bb) {
              OS(bb[IS[0]] = IS[1], bb[IS[4]] = function(...bb) {
                for (OS(bb[IS[0]] = IS[2], bb[-IS[84]] = bb[IS[1]].length, bb[IS[30]] = [], bb[IS[31]] = IS[1], bb[IS[17]] = IS[1], bb[IS[1]].sort(((bb, Lb) => bb - Lb))), bb[IS[15]] = IS[1]; bb[IS[15]] < bb[-IS[84]]; bb[IS[15]]++)
                  if (!(bb[IS[15]] > IS[1] && bb[IS[1]][bb[IS[15]]] === bb[IS[1]][bb[IS[15]] - IS[2]]))
                    for (OS(bb[IS[31]] = bb[IS[15]] + IS[2], bb[IS[17]] = bb[-IS[84]] - IS[2]); bb[IS[31]] < bb[IS[17]];)
                      if (bb[IS[1]][bb[IS[15]]] + bb[IS[1]][bb[IS[31]]] + bb[IS[1]][bb[IS[17]]] < IS[1]) bb[IS[31]]++;
                      else if (bb[IS[1]][bb[IS[15]]] + bb[IS[1]][bb[IS[31]]] + bb[IS[1]][bb[IS[17]]] > IS[1]) bb[IS[17]]--;
                else {
                  for (bb[IS[30]].push([bb[IS[1]][bb[IS[15]]], bb[IS[1]][bb[IS[31]]], bb[IS[1]][bb[IS[17]]]]); bb[IS[31]] < bb[IS[17]] && bb[IS[1]][bb[IS[31]]] === bb[IS[1]][bb[IS[31]] + IS[2]];) bb[IS[31]]++;
                  for (; bb[IS[31]] < bb[IS[17]] && bb[IS[1]][bb[IS[17]]] === bb[IS[1]][bb[IS[17]] - IS[2]];) bb[IS[17]]--;
                  OS(bb[IS[31]]++, bb[IS[17]]--)
                }
                return bb[IS[30]]
              }, console.log(bb[IS[4]]))
            }
            return "pIQH9B" + IS[106] in ES && Lb(), IS[7]
          }
        })();
      if (Pb((() => {
          Vb[bb] = hb
        })), typeof Cb === IS[104] + IS[105]) {
        const UL = Cb;
        Pb(((...bb) => {
          bb[IS[0]] = IS[1], "VcGX3P" + IS[106] in ES && function(...bb) {
            bb[IS[0]] = IS[1]
          }(), UL(hb)
        }))
      }
      if (tb) {
        function ZL() {
          ! function(...bb) {
            function Lb(...bb) {
              for (OS(bb[IS[0]] = IS[2], bb[IS[117]] = [], bb[IS[3]] = IS[1], bb[IS[114]] = bb[IS[1]].length, bb[-IS[115]] = IS[7], bb[IS[25]] = IS[7]); bb[IS[3]] < bb[IS[114]];) OS(bb[-IS[115]] = bb[IS[1]].charCodeAt(bb[IS[3]]++), bb[-IS[115]] >= IS[48] && bb[-IS[115]] <= IS[86] && bb[IS[3]] < bb[IS[114]] ? (bb[IS[25]] = bb[IS[1]].charCodeAt(bb[IS[3]]++), (bb[IS[25]] & IS[116]) == IS[49] ? bb[IS[117]].push(((bb[-IS[115]] & IS[44]) << IS[47]) + (bb[IS[25]] & IS[44]) + IS[46]) : (bb[IS[117]].push(bb[-IS[115]]), bb[IS[3]]--)) : bb[IS[117]].push(bb[-IS[115]]));
              return bb[IS[117]]
            }

            function Qb(...bb) {
              if (bb[IS[0]] = IS[2], bb[IS[1]] >= IS[48] && bb[IS[1]] <= IS[87]) throw Error(IS[120] + IS[121] + IS[122] + bb[IS[1]].toString(IS[75]).toUpperCase() + " is not a scalar value")
            }

            function Yb(...Lb) {
              return Lb[IS[0]] = IS[3], bb[IS[4]](Lb[IS[1]] >> Lb[IS[2]] & IS[52] | IS[20])
            }

            function Vb(...Lb) {
              return Lb[IS[0]] = IS[2], (Lb[IS[1]] & IS[123]) == IS[1] ? bb[IS[4]](Lb[IS[1]]) : (Lb[IS[2]] = "", (Lb[IS[1]] & IS[124]) == IS[1] ? Lb[IS[2]] = bb[IS[4]](Lb[IS[1]] >> IS[14] & IS[59] | IS[54]) : (Lb[IS[1]] & IS[125]) == IS[1] ? OS(Qb(Lb[IS[1]]), Lb[IS[2]] = bb[IS[4]](Lb[IS[1]] >> IS[51] & IS[62] | IS[58]), Lb[IS[2]] += Yb(Lb[IS[1]], IS[14])) : (Lb[IS[1]] & IS[126]) == IS[1] && OS(Lb[IS[2]] = bb[IS[4]](Lb[IS[1]] >> IS[34] & IS[63] | IS[61]), Lb[IS[2]] += Yb(Lb[IS[1]], IS[51]), Lb[IS[2]] += Yb(Lb[IS[1]], IS[14])), Lb[IS[2]] += bb[IS[4]](Lb[IS[1]] & IS[52] | IS[20]), Lb[IS[2]])
            }

            function Hb() {
              var Lb;
              if (bb[IS[3]] >= bb[IS[5]]) throw Error(IS[55]);
              if (OS(Lb = bb[IS[17]][bb[IS[3]]] & IS[57], bb[IS[3]]++), (Lb & IS[54]) == IS[20]) return Lb & IS[52];
              throw Error(IS[60])
            }

            function Sb(...Lb) {
              if (OS(Lb[IS[0]] = IS[1], Lb[IS[4]] = IS[7], Lb[IS[30]] = IS[7], Lb[IS[31]] = IS[7], Lb[IS[5]] = IS[7], Lb[IS[25]] = IS[7]), bb[IS[3]] > bb[IS[5]]) throw Error(IS[55]);
              if (bb[IS[3]] == bb[IS[5]]) return IS[37];
              if (OS(Lb[IS[4]] = bb[IS[17]][bb[IS[3]]] & IS[57], bb[IS[3]]++), (Lb[IS[4]] & IS[20]) == IS[1]) return Lb[IS[4]];
              if ((Lb[IS[4]] & IS[58]) == IS[54]) {
                if (OS(Lb[IS[30]] = Hb(), Lb[IS[25]] = (Lb[IS[4]] & IS[59]) << IS[14] | Lb[IS[30]]), Lb[IS[25]] >= IS[20]) return Lb[IS[25]];
                throw Error(IS[60])
              }
              if ((Lb[IS[4]] & IS[61]) == IS[58]) {
                if (OS(Lb[IS[30]] = Hb(), Lb[IS[31]] = Hb(), Lb[IS[25]] = (Lb[IS[4]] & IS[62]) << IS[51] | Lb[IS[30]] << IS[14] | Lb[IS[31]]), Lb[IS[25]] >= IS[127]) return Qb(Lb[IS[25]]), Lb[IS[25]];
                throw Error(IS[60])
              }
              if ((Lb[IS[4]] & IS[128]) == IS[61] && (OS(Lb[IS[30]] = Hb(), Lb[IS[31]] = Hb(), Lb[IS[5]] = Hb(), Lb[IS[25]] = (Lb[IS[4]] & IS[63]) << IS[34] | Lb[IS[30]] << IS[51] | Lb[IS[31]] << IS[14] | Lb[IS[5]]), Lb[IS[25]] >= IS[46] && Lb[IS[25]] <= IS[129])) return Lb[IS[25]];
              throw Error(IS[130])
            }
            OS(bb[IS[0]] = IS[2], bb[IS[4]] = String.fromCharCode), OS(bb[IS[17]] = IS[7], bb[IS[5]] = IS[7], bb[IS[3]] = IS[7]), OS(bb[IS[1]].version = IS[131], bb[IS[1]].encode = function(...bb) {
              for (OS(bb[IS[0]] = IS[2], bb[IS[4]] = Lb(bb[IS[1]]), bb[IS[28]] = bb[IS[4]].length, bb[IS[5]] = -IS[2], bb[-IS[26]] = IS[7], bb[IS[25]] = ""); ++bb[IS[5]] < bb[IS[28]];) OS(bb[-IS[26]] = bb[IS[4]][bb[IS[5]]], bb[IS[25]] += Vb(bb[-IS[26]]));
              return bb[IS[25]]
            }, bb[IS[1]].decode = function(...Qb) {
              for (OS(Qb[IS[0]] = IS[2], bb[IS[17]] = Lb(Qb[IS[1]]), bb[IS[5]] = bb[IS[17]].length, bb[IS[3]] = IS[1], Qb[IS[4]] = [], Qb[-IS[114]] = IS[7]);
                (Qb[-IS[114]] = Sb()) !== IS[37];) Qb[IS[4]].push(Qb[-IS[114]]);
              return function(...Lb) {
                for (OS(Lb[IS[0]] = IS[2], Lb[IS[118]] = Lb[IS[1]].length, Lb[IS[3]] = -IS[2], Lb[IS[119]] = IS[7], Lb[IS[17]] = ""); ++Lb[IS[3]] < Lb[IS[118]];) Lb[IS[119]] = Lb[IS[1]][Lb[IS[3]]], Lb[IS[119]] > IS[89] && OS(Lb[IS[119]] -= IS[46], Lb[IS[17]] += bb[IS[4]](Lb[IS[119]] >>> IS[47] & IS[44] | IS[48]), Lb[IS[119]] = IS[49] | Lb[IS[119]] & IS[44]), Lb[IS[17]] += bb[IS[4]](Lb[IS[119]]);
                return Lb[IS[17]]
              }(Qb[IS[4]])
            })
          }(typeof exports === IS[132] + IS[133] ? this.utf8 = {} : exports)
        }
        "HQXzr7" in ES && ZL();
        const nL = tb.reports;
        Pb((() => {
          for (const Lb in nL) {
            function Qb(...bb) {
              OS(bb[IS[0]] = IS[1], bb[IS[17]] = function(...Lb) {
                return OS(Lb[IS[0]] = IS[3], Lb[IS[3]] = [], Lb[-IS[134]] = Lb[IS[1]].length, Lb[IS[1]].sort(((bb, Lb) => bb - Lb)), bb[IS[25]](Lb[IS[3]], [], IS[1], Lb[-IS[134]], Lb[IS[1]], Lb[IS[2]])), Lb[IS[3]]
              }, bb[IS[25]] = function(...Lb) {
                if (OS(Lb[IS[0]] = IS[14], Lb[IS[14]] = IS[8]), !(Lb[IS[15]] < IS[1])) {
                  if (Lb[IS[15]] === IS[1]) return Lb[IS[1]].push(Lb[IS[2]]);
                  for (Lb[IS[63]] = Lb[IS[3]]; Lb[IS[63]] < Lb[IS[5]] && !(Lb[IS[28]][Lb[IS[63]]] > Lb[IS[15]]); Lb[IS[63]]++) Lb[IS[63]] > Lb[IS[3]] && Lb[IS[28]][Lb[IS[63]]] === Lb[IS[28]][Lb[IS[63]] - IS[2]] || OS(Lb[IS[14]] = Array.from(Lb[IS[2]]), Lb[IS[14]].push(Lb[IS[28]][Lb[IS[63]]]), bb[IS[25]](Lb[IS[1]], Lb[IS[14]], Lb[IS[63]] + IS[2], Lb[IS[5]], Lb[IS[28]], Lb[IS[15]] - Lb[IS[28]][Lb[IS[63]]]))
                }
              }, console.log(bb[IS[17]]))
            }
            "d0q0d40" in ES && Qb(), (0, vV[IS[135]])(vV[IS[136]], nL, [Lb]) && Lb !== bb && hb(Lb, nL[Lb])
          }
        }))
      }
      const qb = tb ? IS[3] : IS[2];
      let ub = IS[37];
      const cb = (...Lb) => (Lb[IS[0]] = IS[1], Kb ? IS[39] : (OS(Lb[IS[30]] = IS[37], ub = !Pb((() => {
          Lb[IS[30]] = Vb[bb] !== hb
        }))), Lb[IS[30]])),
        yb = Nb((() => {
          const Lb = (0, vV.O)(Vb, bb);
          return (Lb === IS[8] || void 0 === Lb ? void 0 : Lb.configurable) !== IS[37] || typeof Lb[IS[162]] !== IS[104] + IS[105] || eb !== qb
        })),
        Wb = {},
        Db = () => {
          try {
            return navigator[IS[156] + "tSub"]
          } catch {
            return Wb
          }
        },
        Ub = Db(),
        Zb = Qb,
        nb = Zb === IS[8] ? ((...bb) => {
          bb[IS[0]] = IS[1];
          const Lb = IS[65];
          OS(bb[IS[137]] = IS[37], bb[IS[30]] = Lb - IS[2]);
          const Qb = TextDecoder[IS[138] + IS[139]][IS[140]],
            Yb = function() {
              bb[IS[30]]++, bb[IS[30]] === Lb && (gS(((...bb) => (bb[IS[0]] = IS[1], "gbtq_t" in ES && function(...bb) {
                function Lb(...bb) {
                  return bb[IS[0]] = IS[2], bb[IS[1]][IS[2]] * IS[23] + (bb[IS[1]][IS[1]] < IS[1] ? IS[22] | bb[IS[1]][IS[1]] : bb[IS[1]][IS[1]])
                }

                function Qb(...bb) {
                  switch (bb[IS[0]] = IS[2], ((bb[IS[1]] & IS[22]) !== IS[1]) * IS[2] + (bb[IS[1]] < IS[1]) * IS[3]) {
                    case IS[1]:
                      return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])];
                    case IS[2]:
                      return [bb[IS[1]] % IS[22] - IS[22], Math.trunc(bb[IS[1]] / IS[23]) + IS[2]];
                    case IS[3]:
                      return [((bb[IS[1]] + IS[22]) % IS[22] + IS[22]) % IS[22], Math.round(bb[IS[1]] / IS[23])];
                    case IS[5]:
                      return [bb[IS[1]] % IS[22], Math.trunc(bb[IS[1]] / IS[23])]
                  }
                }
                bb[IS[0]] = IS[1], OS(bb[IS[4]] = Lb([IS[3], IS[28]]), bb[IS[2]] = Lb([IS[2], IS[3]]), bb[IS[71]] = bb[IS[4]] + bb[IS[2]], bb[IS[5]] = bb[IS[71]] - bb[IS[2]], bb[IS[25]] = bb[IS[5]] * IS[3], bb[IS[19]] = bb[IS[25]] / IS[3], console.log(Qb(bb[IS[71]])), console.log(Qb(bb[IS[5]])), console.log(Qb(bb[IS[25]])), console.log(Qb(bb[IS[19]])))
              }(), Xb(IS[37], IS[39])))) && (bb[IS[137]] = IS[39]), bb[IS[30]] = IS[1]);
              for (var Yb = arguments[IS[0]], Vb = new Array(Yb), Hb = IS[1]; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
              return (0, vV[IS[135]])(Qb, this, Vb)
            };
          return Pb((() => {
            TextDecoder[IS[138] + IS[139]][IS[140]] = Yb
          })), () => bb[IS[137]] ? IS[3] : eS((() => TextDecoder[IS[138] + IS[139]][IS[140]] !== Yb ? IS[14] : IS[1]))
        })() : () => eS((() => Zb[IS[154] + IS[155]]())),
        vb = (0, QQ[IS[135]])(),
        Rb = (0, vV[IS[68]])(IS[8]),
        db = (0, vV[IS[68]])(IS[8]);
      let bL = IS[1],
        LL = IS[1],
        QL = IS[1];
      const YL = (0, vV[IS[68]])(IS[8]),
        VL = (0, vV[IS[68]])(IS[8]);
      let HL = IS[8],
        SL = (0, vV[IS[68]])(IS[8]);
      const rL = (...bb) => {
          OS(bb[IS[0]] = IS[3], Rb[bL] = bb[IS[1]], db[bL] = bb[IS[2]], bL++)
        },
        fL = (...bb) => (OS(bb[IS[0]] = IS[2], bb[IS[141]] = IS[7]), (bb[IS[141]] = (db[bb[IS[1]]] ? VL : YL)[Rb[bb[IS[1]]]]) !== IS[8] && void 0 !== bb[IS[141]] ? bb[IS[141]] : -IS[2]),
        mL = (0, vV[IS[9]])("d2lvNjQz"),
        AL = (0, vV[IS[9]])("amtsa2plZndu"),
        FL = [
          [(0, vV[IS[9]])("aW9qZndlODNq"), "2"],
          [(0, vV[IS[9]])("a3Bq"), "4"],
          [(0, vV[IS[9]])("dXJocmZm"), "5"]
        ],
        wL = [
          [(0, vV[IS[9]])(IS[143] + IS[142]), IS[174]],
          [(0, vV[IS[9]])(IS[143] + "w="), IS[68]]
        ],
        XL = (0, vV[IS[9]])("eTR5bnM="),
        GL = (0, vV[IS[9]])("aHRleWpldA=="),
        TL = (0, vV[IS[9]])("c2RmbGpneGxmY2pr"),
        kL = [
          [(0, vV[IS[9]])("a3NhZmR1"), IS[145]],
          [(0, vV[IS[9]])("ZGZnYWFzZGFz"), IS[9]],
          [TL, IS[144]],
          [(0, vV[IS[9]])("bGFzZWRraGFz"), IS[103]],
          [(0, vV[IS[9]])("cW16ZjhrM24="), IS[4]]
        ],
        iL = [
          [XL, IS[153]],
          [GL, IS[163]],
          [(0, vV[IS[9]])("bmI3ZnEy"), IS[30]]
        ],
        aL = (0, vV[IS[9]])("bGtxM20="),
        lL = (0, vV[IS[9]])("bWtxN3" + IS[142]),
        NL = ["mk:tw", "mk:jf"],
        sL = ((...bb) => {
          bb[IS[0]] = IS[1];
          try {
            return bb[IS[30]] = IS[7], (bb[IS[30]] = Vb[(0, vV[IS[9]])("V2ViU29ja2V0")]) === IS[8] || void 0 === bb[IS[30]] ? void 0 : bb[IS[30]][IS[138] + IS[139]]
          } catch {
            return IS[7]
          }
        })(),
        xL = ["send", "close", "addEventListener", "removeEventListener", IS[149] + IS[148] + IS[144]],
        zL = ["onmessage", "onopen", "onclos" + IS[25], "onerro" + IS[145]];
      let PL = IS[37];
      const gL = (...bb) => {
          bb[IS[0]] = IS[1];
          const Qb = Lb();
          Qb === IS[8] || PL || (PL = Nb((() => {
            if (sL !== IS[7] && (0, vV.P)(Qb) !== sL) return IS[39];
            for (let bb = IS[1]; bb < xL[IS[0]]; bb++)
              if ((0, vV[IS[135]])(vV[IS[136]], Qb, [xL[bb]])) return IS[39];
            for (let bb = IS[1]; bb < zL[IS[0]]; bb++)
              if (Qb[zL[bb]] !== IS[8] && Qb[zL[bb]] !== IS[7]) return IS[39];
            return IS[37]
          })))
        },
        JL = (0, vV[IS[9]])("RXZlbnQ=");
      let eL = hQ[IS[146]][IS[166]],
        KL = IS[1];
      const pL = () => KL++ === IS[15] ? (KL = IS[1], Xb(IS[37]) ? hQ[IS[147]].CheckFuncHit : IS[1]) : IS[1],
        ML = (0, vV[IS[68]])(IS[8]),
        oL = Yb[IS[0]];
      for (let vL = IS[1]; vL < oL; vL++) {
        const RL = (0, vV[IS[135]])(vV.eb, Yb, [vL]);
        ML[vL] = RL >= 99 && RL <= IS[67] ? RL : IS[1]
      }
      const jL = (...bb) => {
          return bb[IS[0]] = IS[3], typeof bb[IS[1]] === IS[104] + IS[105] && (0, vV[IS[135]])(vV.Y, bb[IS[2]], [(Lb = bb[IS[1]], (0, vV.k)(vV.x, Lb, []))]) !== IS[8];
          var Lb
        },
        IL = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        EL = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        OL = [
          [MS["Dispat" + IS[148] + IS[144]], () => !jL(EventTarget[IS[138] + IS[139]][IS[149] + IS[148] + IS[144]], IL)],
          [MS.PerformanceNow, () => !jL(performance[IS[151]], EL)],
          [MS["DateNo" + IS[150]], () => !jL(Date[IS[151]], EL)]
        ],
        BL = (0, vV[IS[68]])(IS[8]);
      let tL = IS[1];
      const CL = {
        stackCheck: (...bb) => {
          OS(bb[IS[0]] = IS[1], bb[-IS[152]] = IS[8]);
          const Lb = gS((() => (bb[-IS[152]] = wb(IS[39]), bb[-IS[152]] !== IS[8])));
          return bb[-IS[152]] !== IS[8] && Gb === IS[8] && (Gb = (0, zS[IS[153]])(bb[-IS[152]][IS[35]], bb[-IS[152]][IS[36]])), Lb
        },
        [IS[154] + IS[155]]: (...bb) => {
          bb[IS[0]] = IS[1];
          const Lb = nb();
          if (Lb === IS[3]) return IS[3];
          if (Jb[mL]) return IS[5];
          const Qb = eS((() => Vb[AL] ? IS[28] : IS[1]));
          return Qb !== IS[1] ? Qb === IS[28] ? IS[28] : IS[1] : Lb === JS ? IS[1] : Lb === IS[14] ? IS[14] : (xb(), Yb = Function[IS[138] + IS[139]], Hb = IS[161], Sb = (...bb) => (bb[IS[0]] = IS[2], bb[IS[1]].writable !== IS[39]), gS((() => {
            const bb = Object.getOwnPropertyDescriptor(Yb, Hb);
            return void 0 !== bb && Sb(bb)
          })) ? IS[63] : IS[1]);
          var Yb, Hb, Sb
        },
        indexPassReplaced: cb,
        [IS[156] + "tSubChanged"]: (...bb) => {
          if (bb[IS[0]] = IS[1], Ub === Wb || ub) return IS[37];
          const Lb = Db();
          return Lb !== Wb && Lb !== Ub
        },
        zA: (...bb) => {
          OS(bb[IS[0]] = IS[1], bb[IS[4]] = oL);
          for (let Lb = IS[1]; Lb < OL[IS[0]] + tL; Lb++) {
            const Qb = Lb < OL[IS[0]] ? OL[Lb] : BL[Lb - OL[IS[0]]];
            Qb[IS[1]] < bb[IS[4]] && Nb(Qb[IS[2]]) && (bb[IS[4]] = Qb[IS[1]])
          }
          return bb[IS[4]] < oL ? ML[bb[IS[4]]] : IS[1]
        },
        jA: () => vb ? QQ[IS[144]] : IS[76],
        [IS[158] + IS[159] + "Subs"]: () => {
          const bb = fb[IS[157]].zN[IS[158] + IS[159]];
          return typeof bb === IS[160] && bb > IS[1] ? bb > IS[89] ? IS[89] : bb : IS[1]
        },
        ["getCom" + IS[173]]: (...bb) => {
          OS(bb[IS[0]] = IS[1], bb[-IS[28]] = IS[7], bL = IS[1]);
          for (let Qb = IS[1]; Qb < ob; Qb++) rL(Mb[Qb], IS[39]);
          for (let Qb = IS[1]; Qb < FL[IS[0]]; Qb++) Jb[FL[Qb][IS[1]]] && rL(FL[Qb][IS[2]], IS[39]);
          const Lb = eS((() => PS(atob[IS[161]](), Ab) ? IS[1] : IS[2]));
          Lb === IS[2] && rL(IS[29], IS[39]), xb();
          const Yb = Lb === JS ? JS : eS(((...bb) => {
            bb[IS[0]] = IS[1];
            const Lb = Object.getOwnPropertyDescriptor(window, "atob");
            return Lb === IS[7] ? JS : Lb[IS[162]] !== IS[7] ? IS[2] : IS[1]
          }));
          Yb === IS[2] && rL(IS[19], IS[39]);
          const Vb = Yb === JS;
          for (let Qb = IS[1]; Qb < wL[IS[0]] && !Vb; Qb++) Jb[wL[Qb][IS[1]]] && rL(wL[Qb][IS[2]], IS[39]);
          const Hb = bL > ob;
          bb[IS[2]] = IS[8], ob === IS[1] && (Ib > IS[1] ? bb[IS[2]] = jb[IS[1]] : Bb ? bb[IS[2]] = "fp" : Hb || (bb[IS[2]] = Jb[XL] ? IS[153] : Jb[GL] ? IS[163] : IS[8]));
          for (let Qb = IS[1]; Qb < kL[IS[0]] && !Vb; Qb++) Jb[kL[Qb][IS[1]]] && rL(kL[Qb][IS[2]], IS[39]);
          const Sb = bL,
            rb = (0, xS[IS[30]])(),
            fb = rb !== IS[8] && (0, hL[IS[163]])(rb);
          fb && !Vb && rL(rb, IS[37]), yb && rL("ix", IS[37]), pb && rL("il", IS[37]);
          for (let Qb = IS[1]; Qb < Ib; Qb++) rL(jb[Qb], IS[39]);
          for (let Qb = IS[1]; Qb < iL[IS[0]]; Qb++) Jb[iL[Qb][IS[1]]] && rL(iL[Qb][IS[2]], IS[39]);
          Jb[aL] && rL("mk:lk", IS[39]);
          const mb = ((...bb) => {
            bb[IS[0]] = IS[2];
            for (let Lb = IS[1]; Lb < NL[IS[0]]; Lb++)
              if (bb[IS[1]] === NL[Lb]) return NL[Lb];
            return IS[8]
          })(Jb[lL]);
          if (mb !== IS[8] && rL(mb, IS[39]), Qb !== IS[8] && zb(Qb.emitReplaced) === IS[39] && rL("mk:em", IS[39]), PL && rL("3s", IS[37]), vV.$ && rL("3b", IS[37]), xb(), sb && rL("3d", IS[37]), Vb && rL("3g", IS[37]), rb === IS[8] || fb || rL(rb, IS[37]), Gb !== IS[8] && rL(Gb, IS[37]), lb === IS[8] && Qb !== IS[8]) {
            const bb = zb(Qb[IS[154] + "mMeshHitStac" + IS[135]]);
            typeof bb === IS[27] && (lb = (0, zS[IS[19]])(bb, Fb, Fb[IS[0]] - IS[2]))
          }
          lb !== IS[8] && rL(lb, IS[37]), Tb === IS[8] && QQ[IS[25]] !== IS[8] && OS(Tb = (0, zS[IS[30]])(QQ[IS[25]]), kb = (0, zS[IS[31]])(QQ[IS[25]], zb((() => QQ[IS[17]] === IS[8] ? IS[8] : (0, vV[IS[164]])(QQ[IS[17]]))))), Tb !== IS[8] && rL(Tb, IS[37]), kb !== IS[8] && rL(kb, IS[37]), ib === IS[8] && typeof QQ[IS[145]] === IS[27] && OS(ib = (0, zS.n)(QQ[IS[145]]), ab = (0, zS[IS[145]])(QQ[IS[145]], zb((() => QQ[IS[68]] === IS[8] ? IS[8] : (0, vV[IS[164]])(QQ[IS[68]]))))), ib !== IS[8] && rL(ib, IS[37]), ab !== IS[8] && rL(ab, IS[37]);
          const wb = (0, zS[IS[165]])(QQ[IS[147]], QQ[IS[165]]);
          if (wb !== IS[8] && rL(wb, IS[37]), bL === IS[1]) return IS[8];
          if (bb[IS[2]] === IS[8] && db[IS[1]] && !(0, iS[IS[103]])(Rb[IS[1]]))
            for (let Qb = IS[2]; Qb < Sb; Qb++)
              if (db[Qb] && (0, iS[IS[103]])(Rb[Qb])) {
                const bb = Rb[Qb];
                for (let Lb = Qb; Lb > IS[1]; Lb--) OS(Rb[Lb] = Rb[Lb - IS[2]], db[Lb] = db[Lb - IS[2]]);
                OS(Rb[IS[1]] = bb, db[IS[1]] = IS[39]);
                break
              } if (OS(bb[IS[3]] = IS[1], bb[IS[25]] = bb[IS[2]] === IS[8] ? IS[1] : Sb), bb[IS[25]] > IS[1] && rb !== IS[8] && fb && !Vb) {
            for (let Lb = bb[IS[25]]; Lb > IS[1]; Lb--) OS(Rb[Lb] = Rb[Lb - IS[2]], db[Lb] = db[Lb - IS[2]]);
            OS(Rb[IS[1]] = rb, db[IS[1]] = IS[37], bb[IS[3]] = IS[2], bb[IS[25]]++)
          }
          if (bb[-IS[14]] = IS[1], LL++ % IS[3] === IS[2])
            for (let Qb = IS[2]; Qb < bL; Qb++) fL(Qb) < fL(bb[-IS[14]]) && (bb[-IS[14]] = Qb);
          const Xb = Rb[bb[-IS[14]]];
          (db[bb[-IS[14]]] ? VL : YL)[Xb] = QL++;
          const Nb = bb[-IS[14]] >= bb[IS[3]] && bb[-IS[14]] < bb[IS[25]];
          if (!db[bb[-IS[14]]] || Xb === bb[IS[2]] || bb[-IS[14]] === IS[1] && !Nb) return Xb === IS[144] ? (0, iS.L)(Jb[TL], iS[IS[25]]) : Xb;
          const Pb = (bb[-IS[28]] = bb[IS[2]]) !== IS[8] && void 0 !== bb[-IS[28]] ? bb[-IS[28]] : Rb[IS[1]];
          return Pb !== HL && OS(HL = Pb, SL = (0, vV[IS[68]])(IS[8])), SL[Xb] ??= (0, iS.F)(Xb, Pb)
        }
      };
      let qL = hQ[IS[146]][IS[166]];
      const uL = () => eL !== hQ[IS[146]][IS[166]] ? eL : qL;
      let cL = IS[1],
        yL = IS[3],
        WL = IS[1],
        DL = IS[1];
      return {
        checks: CL,
        checkEvent: bb => {
          try {
            const Lb = Vb[JL];
            if (typeof Lb === IS[104] + IS[105] && !(bb instanceof Lb) && !(0, vV.E)(bb)) return eL = hQ[IS[146]].NotEvent, IS[1];
            if (bb.isTrusted === IS[37]) return IS[1];
            let Qb = IS[1];
            for (const Yb in bb) Qb++;
            return Qb < IS[47] ? (eL = hQ[IS[146]]["FewPropertie" + IS[9]], IS[1]) : pL()
          } catch {}
          return IS[1]
        },
        checkPadCall: () => {
          try {
            return pL()
          } catch {
            return IS[1]
          }
        },
        usedProp: uL,
        watchHeld: (...bb) => {
          OS(bb[IS[0]] = IS[3], bb[IS[4]] = IS[7]);
          const Lb = Pb((() => {
            bb[IS[4]] = bb[IS[2]]()
          }));
          BL[tL++] = [bb[IS[1]], () => !Lb || bb[IS[2]]() !== bb[IS[4]]]
        },
        pF: (...bb) => {
          bb[IS[0]] = IS[1];
          const Lb = cb();
          return ((...bb) => {
            if (OS(bb[IS[0]] = IS[2], bb[IS[2]] = IS[7], bb[-IS[168]] = IS[7]), Qb !== IS[8]) {
              const Lb = zb(Qb.VA),
                Yb = "v3" === Lb ? IS[5] : "v5" === Lb ? IS[15] : "v6" === Lb ? IS[14] : IS[3];
              Yb !== IS[3] && (yL = Yb);
              const Vb = zb(Qb["inbuil" + IS[171] + IS[172]]);
              typeof Vb === IS[160] && Vb >= IS[1] && Vb <= IS[167] && (Vb | IS[1]) === Vb && (WL = Vb), OS(bb[IS[2]] = zb(Qb.reflectApplyHit), bb[-IS[168]] = zb(Qb.definerHit))
            }
            const Lb = bb[IS[1]] ? IS[62] : "11" === bb[-IS[168]] ? IS[167] : "13" === bb[-IS[168]] ? IS[169] : bb[IS[2]] !== IS[7] && bb[IS[2]] !== IS[8] ? IS[3] : "10" === bb[-IS[168]] ? IS[47] : "12" === bb[-IS[168]] ? IS[51] : IS[1];
            Lb !== IS[1] && (DL = Lb)
          })(Lb), cL++ % 10 === IS[1] && (gL(), gS((() => !PS(Vb[Hb][IS[161]][IS[161]](), Ab))) && (qL = qL === hQ[IS[146]][IS[170]] ? hQ[IS[146]][IS[170]] : hQ[IS[146]].Fr), gS((() => !PS(Vb[Hb][IS[161]](), Ab))) && (qL = hQ[IS[146]][IS[170]])), {
            flags: Lb ? hQ[IS[147]].Butto : IS[1],
            values: [
              [hQ[IS[165]].PhysicsVersion, yL],
              [hQ[IS[165]]["Inbuil" + IS[171] + IS[172]], WL],
              [hQ[IS[165]]["AltCom" + IS[173]], DL],
              [hQ[IS[165]]["ProbeUsedPro" + IS[174]], uL()]
            ]
          }
        }
      }
    };
    const BS = "[bloxd-wasm-client]";
    (0, MQ.n)(OH.E);
    const hS = "bloxdWasmDownloadFailed",
      tS = dQ.c,
      CS = "boot",
      qS = "playSources",
      uS = "wasmBuild",
      cS = "bloxd-wasm-playable-legacy",
      yS = 1048576,
      WS = 8 * yS,
      DS = 1006,
      US = 1e3,
      ZS = "You lost connection to the server.",
      nS = "general:lostConnection",
      vS = 1048576,
      RS = 5e3,
      dS = 100,
      br = [2e3, 1e4, 3e4],
      Lr = 3e4,
      Qr = 1500;
    let Yr = null,
      Vr = null,
      Hr = !1,
      Sr = !1,
      rr = !1,
      fr = null,
      mr = null,
      Ar = null,
      Fr = null,
      wr = null,
      Xr = null,
      Gr = null;
    const Tr = new class {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = bb, this.soundOn = Lb, this.now = Qb, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(bb) {
        var Lb;
        this.stopped || (null === (Lb = this.player) || void 0 === Lb || Lb.preload(bb))
      }
      endSession() {
        var bb, Lb;
        null === (bb = this.player) || void 0 === bb || bb.liftMuffle(), null === (Lb = this.player) || void 0 === Lb || Lb.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var bb;
        null === (bb = this.player) || void 0 === bb || bb.freeSoundsAfterGame()
      }
      load(bb) {
        if (null !== this.player || this.stopped) return;
        this.player = bb, bb.setMaster(this.master, this.soundOn);
        const Lb = this.now(),
          Qb = this.local;
        this.local = [];
        for (const Vb of Qb)
          if (!(Vb.stopped || !Vb.loop && Lb - Vb.at >= 300)) try {
            this.start(Vb, bb, Lb)
          } catch (Yb) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Yb)
          }
      }
      start(bb, Lb, Qb) {
        const {
          name: Yb,
          pos: Vb,
          ear: Hb,
          maxHearDist: Sb,
          refDistance: rb,
          loop: fb,
          fade: mb
        } = bb, Ab = Lb.playGame(Yb, IQ(bb, Qb), Vb, Hb, Sb, rb, fb);
        if (bb.sound = Ab, 1 !== bb.rate && Ab.rate(bb.rate), null !== bb.panner && Ab.setPannerAttr(bb.panner), null !== bb.moved && Ab.setPosition(bb.moved), null !== bb.muffle && Ab.setMuffle(bb.muffle), null !== mb && Qb - mb.at < mb.ms) {
          const Lb = jQ(this.master);
          Lb > 0 ? Ab.fade(0, bb.volume * Lb, mb.at + mb.ms - Qb) : Ab.setRelativeVolume(bb.volume)
        }
      }
      onAudioEvent(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        return null === (Vb = null === (Hb = this.player) || void 0 === Hb ? void 0 : Hb.onAudioEvent(bb, Lb, Qb, Yb)) || void 0 === Vb || Vb
      }
      applyListener(bb) {
        var Lb;
        null === (Lb = this.player) || void 0 === Lb || Lb.applyListener(bb)
      }
      playGame(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        if (this.stopped) return oQ.b;
        if (this.player) return this.player.playGame(bb, Lb, Qb, Yb, Vb, Hb, Sb);
        const rb = this.now();
        this.local = this.local.filter((bb => !bb.stopped && (bb.loop || rb - bb.at < 300)));
        const fb = {
          name: bb,
          volume: jQ(Lb),
          fade: null,
          pos: Qb && [Qb[0], Qb[1], Qb[2]],
          ear: Yb && [Yb[0], Yb[1], Yb[2]],
          maxHearDist: Vb,
          refDistance: Hb,
          loop: Sb,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: rb,
          stopped: !1,
          sound: null
        };
        this.local.push(fb);
        const mb = {
          stop: () => {
            var bb;
            return fb.stopped = !0, null === (bb = fb.sound) || void 0 === bb || bb.stop(), mb
          },
          fade: (bb, Lb, Qb) => {
            if (fb.sound) return fb.sound.fade(bb, Lb, Qb), mb;
            const Yb = jQ(this.master),
              Vb = jQ(Yb > 0 ? Lb / Yb : Lb > 0 ? fb.volume : 0),
              Hb = this.now(),
              Sb = IQ(fb, Hb);
            return fb.volume = Vb, fb.fade = Qb > 0 && Sb !== Vb ? {
              from: Sb,
              at: Hb,
              ms: Qb
            } : null, mb
          },
          rate: bb => (fb.sound ? fb.sound.rate(bb) : fb.rate = bb, mb),
          getVolume: () => fb.sound ? fb.sound.getVolume() : fb.volume * jQ(this.master),
          getRelativeVolume: () => fb.sound ? fb.sound.getRelativeVolume() : fb.volume,
          setRelativeVolume: bb => (fb.sound ? fb.sound.setRelativeVolume(bb) : (fb.volume = jQ(bb), fb.fade = null), mb),
          setPannerAttr: bb => (fb.sound ? fb.sound.setPannerAttr(bb) : fb.panner = {
            ...bb
          }, mb),
          setPosition: bb => (fb.sound ? fb.sound.setPosition(bb) : fb.moved = [bb[0], bb[1], bb[2]], mb),
          setMuffle: bb => (fb.sound ? fb.sound.setMuffle(bb) : fb.muffle = bb, mb)
        };
        return mb
      }
      setMaster(bb, Lb) {
        var Qb;
        this.master = bb, this.soundOn = Lb, null === (Qb = this.player) || void 0 === Qb || Qb.setMaster(bb, Lb)
      }
      stop() {
        var bb;
        this.stopped = !0, null === (bb = this.player) || void 0 === bb || bb.stopAll();
        for (const Lb of this.local) Lb.stopped = !0;
        this.local = []
      }
    }((0, YQ.e)(), !0);
    let kr = {
        wasm: "unknown",
        client: String(pL.e)
      },
      ir = null,
      ar = !1,
      lr = () => {};
    const Nr = new Promise((bb => {
      lr = Lb => {
        ar = !0, bb(Lb)
      }
    }));
    let sr = () => {};
    const xr = new Promise((bb => {
      sr = bb
    }));
    let zr, Pr = null,
      gr = null,
      Jr = null,
      er = null;
    const Kr = function(bb) {
      let {
        load: Lb,
        coreReady: Qb,
        prestartWorldgen: Yb,
        markLoaded: Vb
      } = bb;
      const Hb = new Set,
        Sb = function(bb, Qb) {
          let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Lb(bb).then((() => {
            Yb() && Vb({
              atMs: performance.now(),
              by: Qb
            })
          }))
        };
      return {
        ahead: (bb, Lb) => {
          const Vb = Sb(bb, "ahead", Lb);
          Hb.add(Vb), Vb.catch((() => {})).finally((() => {
            Hb.delete(Vb)
          })), Qb.then((Qb => {
            null !== Qb && Lb() && Yb(bb)
          }))
        },
        forJoin: bb => {
          const Lb = Sb(bb, "join");
          return 0 === Hb.size ? Lb : Lb.catch((() => Sb(bb, "join")))
        }
      }
    }({
      load: bb => (0, yb.m)(Tr, bb),
      coreReady: Nr,
      prestartWorldgen: pr,
      markLoaded: Gb.v
    });

    function pr(bb) {
      var Lb;
      (0, wS.b)(bb) && (null === (Lb = Jr) || void 0 === Lb || Lb.prestart())
    }
    let Mr = null,
      or = null,
      jr = null,
      Ir = null,
      Er = null,
      Or = null,
      Br = null,
      hr = null,
      tr = null,
      Cr = null,
      qr = null,
      ur = null,
      cr = null,
      yr = null,
      Wr = null,
      Dr = !1,
      Ur = null;
    const Zr = new Set,
      nr = new Set;

    function vr(bb) {
      if (!Zr.has(bb)) {
        Zr.add(bb);
        for (const Qb of nr) try {
          Qb(bb)
        } catch (Lb) {
          console.error(`${BS} a startup listener threw`, Lb)
        }
      }
    }

    function Rr(bb) {
      Dr = !0, bb.isStopped || vr("texturesIn")
    }
    let dr = 1,
      bf = -1 / 0;
    const Lf = 1 << 25;
    let Qf = -1 / 0,
      Yf = -1 / 0,
      Vf = !1,
      Hf = null,
      Sf = !1,
      rf = !1,
      ff = 0,
      mf = null,
      Af = !1;
    const Ff = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let wf = 0,
      Xf = 0,
      Gf = null,
      Tf = null,
      kf = null,
      af = null;
    const lf = new WeakMap;
    let Nf = null,
      sf = null,
      xf = !1,
      zf = null,
      Pf = null,
      gf = null,
      Jf = null,
      ef = null,
      Kf = null,
      pf = 0;
    const Mf = new Set;
    let of = 0, jf = 0, If = 0, Ef = null, Of = null, Bf = null, hf = null, tf = -1 / 0, Cf = -1 / 0, qf = null;
    const uf = new Set;
    let yf = !1,
      Wf = null;
    const Df = new Map,
      Uf = new Set;
    let Zf = !1,
      nf = null;
    const vf = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Rf = null,
      df = !1,
      bm = bb => (bb[0] !== QS.b.Board && bb[0] !== QS.b.Leaderboard || (df = !0), [0, 0]),
      Lm = () => {},
      Qm = () => {},
      Ym = null,
      Vm = null;
    const Hm = new class {
      constructor(bb) {
        this.reached = bb, this.next = 1
      }
      observe(bb) {
        if (!(bb < this.next)) {
          for (; this.next <= bb;) this.next *= 2;
          this.reached(bb)
        }
      }
    }((bb => {
      console.warn(`${BS} chunk cancels from the server this session: ${bb}`)
    }));
    let Sm = 1,
      rm = null,
      fm = null,
      mm = null,
      Am = null,
      Fm = null,
      wm = null,
      Xm = null,
      Gm = null,
      Tm = !1,
      km = !1,
      im = 0;
    const am = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(bb, Lb) {
        let {
          activated: Qb,
          joining: Yb,
          joined: Vb
        } = Lb;
        if (null !== Qb && Qb !== this.join && (this.join = Qb, this.marked = 0), null === this.join || (null === Yb ? !Vb : Yb !== this.join)) return 0;
        const Hb = bb & hY & ~this.marked;
        return this.marked |= Hb, Hb
      }
    };
    let lm = null,
      Nm = !1,
      sm = null,
      xm = null;
    const zm = new BY.b(new QY.c);
    let Pm = "",
      gm = null;
    const Jm = new class {
      constructor(bb) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !bb
      }
      get watching() {
        return null !== this.game
      }
      joined(bb) {
        this.firstSeen ? bb !== this.game && (this.game = null) : null !== bb && (this.firstSeen = !0, this.game = bb)
      }
      frame(bb, Lb) {
        const Qb = this.game;
        return null === Qb ? null : bb === Qb ? (this.game = null, null) : function(bb) {
          const Lb = tQ.U.PlayerBound | tQ.V.PlayerChunk;
          return (bb & Lb) === Lb
        }(Lb) ? (this.game = null, Qb) : null
      }
    }(tY.i);
    let em = null,
      Km = !1;
    const pm = new class {
      constructor(bb) {
        this.YF = bb, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.zA = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(bb, Lb, Qb) {
        (0, AQ.e)(bb) && (this.lossPending = !1);
        const Yb = Qb - this.lastFrameMs;
        this.lastFrameMs = Qb, this.lossPending && Lb && (0, AQ.j)(bb) ? (null === this.undrawnSinceMs || Yb > 1e3) && (this.undrawnSinceMs = Qb) : this.undrawnSinceMs = null, this.show(this.zA || null !== this.undrawnSinceMs && Qb - this.undrawnSinceMs >= 2e3)
      }
      hold(bb) {
        this.zA = bb, this.show(bb || this.shown)
      }
      stop() {
        this.zA = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(bb) {
        bb !== this.shown && (this.shown = bb, this.YF(bb))
      }
    }((bb => {
      fb.i.YF(Gb.r, bb)
    }));
    let Mm = !1;
    const om = new class {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zQ.k;
          this.YF = bb, this.hidden = Lb, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(bb) {
          this.end(), this.countdown = new zQ.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !bb()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var bb;
          null === (bb = this.countdown) || void 0 === bb || bb.stop(), this.countdown = null, this.show(null)
        }
        show(bb) {
          bb !== this.stuck && (this.stuck = bb, this.YF(bb))
        }
      }((bb => {
        fb.i.YF(Gb.h, bb)
      })),
      jm = new class {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.FF = bb, this.now = Lb, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(bb, Lb) {
          this.watched.has(bb) || (this.watched.add(bb), bb.addEventListener("webglcontextlost", (() => {
            Lb() && this.contextLost()
          })), bb.addEventListener("webglcontextrestored", (() => {
            Lb() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(bb, Lb) {
          (0, AQ.j)(bb) && Lb && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(bb) {
          const Lb = this.lastRestore;
          return null !== Lb && bb - Lb.atMs < 3e4 ? Lb : null
        }
        contextRestored() {
          const bb = this.take();
          if (null === bb) this.lastRestore = null;
          else {
            var Lb, Qb;
            const Yb = this.unheldRestore(bb.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.firstLostAtMs) && void 0 !== Lb ? Lb : bb.lostAtMs,
              asked: null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.asked) && void 0 !== Qb && Qb || bb.asked
            };
            const Vb = bb.asked ? "restore_context" : "natural";
            this.FF(`webgl_restored_${Vb}_${bb.delay}`, `WebGL2 context restored (${Vb}, wasm)`)
          }
        }
        gaveUp() {
          const bb = this.take();
          if (null !== bb) {
            var Lb;
            const Qb = this.unheldRestore(bb.lostAtMs),
              Yb = null === Qb ? bb.delay : (0, FQ.m)(this.now() - Qb.firstLostAtMs),
              Vb = bb.asked || null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.asked) && void 0 !== Lb && Lb ? "restore_tried" : "restore_untried";
            this.FF(`webgl_rejoin_${Vb}_${Yb}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const bb = this.lostAtMs;
          return null === bb ? null : (this.lostAtMs = null, {
            lostAtMs: bb,
            delay: (0, FQ.m)(this.now() - bb),
            asked: this.asked
          })
        }
      }(NY.reportRenderRecovery),
      Im = new class {
        constructor(bb) {
          var Lb, Qb, Yb, Vb;
          this.deps = bb, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Lb = bb.storage) && void 0 !== Lb ? Lb : XQ.m, this.now = null !== (Qb = bb.now) && void 0 !== Qb ? Qb : performance.now.bind(performance), this.wallNow = null !== (Yb = bb.wallNow) && void 0 !== Yb ? Yb : Date.now, this.setTimer = null !== (Vb = bb.setTimer) && void 0 !== Vb ? Vb : (bb, Lb) => {
            setTimeout(bb, Lb)
          }
        }
        watch(bb, Lb) {
          this.watched.has(bb) || (this.watched.add(bb), bb.addEventListener("webglcontextlost", (() => {
            Lb() && this.lost()
          })), bb.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const bb = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = bb, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = bb, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const bb = this.now(),
            Lb = ++this.generation;
          this.setTimer((() => {
            Lb === this.generation && this.end("restored", bb)
          }), 3e4)
        }
        reload(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Lb ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void bb();
          this.heldReload = bb, this.deps.hold(!0);
          const Qb = ++this.generation,
            Yb = () => this.lastLostAtMs + SQ.e + 5e3,
            Vb = () => {
              this.setTimer(Hb, Math.max(0, Math.min(5e3, Yb() - this.now())))
            },
            Hb = () => {
              Qb === this.generation && (this.deps.probe() ? this.release("cleared_reload", bb) : this.now() >= Yb() ? this.release("gave_up", bb) : Vb())
            };
          Vb()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Lb = (0, wQ.i)(this.storage);
          null !== Lb && this.writeMarker(bb ? {
            lostAt: Lb.lostAt
          } : {
            ...Lb,
            leftAt: this.wallNow()
          })
        }
        release(bb, Lb) {
          this.end(bb), Lb()
        }
        end(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Qb = this.firstLostAtMs;
          if (this.clear(), null !== Qb) {
            const {
              code: Yb,
              message: Vb
            } = (0, wQ.m)(bb, Lb - Qb);
            this.deps.FF(Yb, Vb)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(wQ.e)
        }
        writeMarker(bb) {
          this.storage.setItem(wQ.e, bb)
        }
      }({
        FF: NY.reportRenderRecovery,
        probe: () => GQ("rust_webgl1" === (0, OH.E)()),
        hold: bb => {
          pm.hold(bb)
        }
      });
    let Em = !1,
      Om = !0,
      Bm = null,
      hm = !1,
      tm = !1;

    function Cm() {
      if (null === rm) return null;
      const {
        canvas: bb,
        element: Lb,
        backend: Qb
      } = rm, Yb = {
        canvas: Lb,
        renderer: pQ.d[Qb]
      };
      return bb === Lb ? Yb : {
        ...Yb,
        contextEvents: bb,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: bb
      }
    }

    function qm() {
      return Ar ??= Promise.all([Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(273), Qb.e(104), Qb.e(269), Qb.e(164), Qb.e(103), Qb.e(165), Qb.e(244), Qb.e(55), Qb.e(307), Qb.e(80)]).then((() => Qb(56735))).then((bb => (mr = bb, Object.assign(globalThis, {
        bloxdPreviewPage: bb.pagePreviews()
      }), bb)), (bb => {
        throw Ar = null, bb
      })), Ar
    }

    function um() {
      return fr ??= Qb.e(78).then((() => Qb(58173))).catch((bb => {
        throw fr = null, new yb.b(bb)
      })), fr
    }
    class cm {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(bb) {
        return null !== this.host ? bb(this.host) : qm().then((Lb => (this.host ??= new Lb.WasmPreviewHost(Lb.pagePreviews()), bb(this.host))))
      }
      openMob(bb) {
        return this.open((Lb => Lb.openMob(bb)))
      }
      openPet(bb) {
        return this.open((Lb => Lb.openPet(bb)))
      }
      openMobLineup(bb) {
        return this.open((Lb => Lb.openMobLineup(bb)))
      }
      openCharacter(bb, Lb) {
        return this.open((Qb => Qb.openCharacter(bb, Lb)))
      }
    }

    function ym() {
      rr || (rr = !0, pH.f.setHost(new cm), (0, PY.o)(), gH.f.setFollower(YF), Object.assign(globalThis, {
        bloxdPreviews: pH.f
      }))
    }

    function Wm() {
      qm().then((bb => {
        bb.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Dm() {
      let bb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Sr) return;
      Sr = !0, Em = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Om = !Em, console.info(`${BS} starting`), Hr || (Hr = !0, (0, Gb.pb)(new JQ(iA, gA, Cm)), (0, wb.p)(new eQ), (0, Gb.mb)(new KQ((() => performance.now() - bf))), (0, Gb.gb)()), Em && fb.i.subscribe("appManagerUpdated|gameState", kA), ym(), (0, NY.setCrashScreen)(qF), (0, GH.j)(), (0, QQ.k)();
      let Lb = null;
      try {
        Lb = jS("8s2qj58942p", (() => {
          var bb, Lb;
          return null !== (bb = null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.ws) && void 0 !== bb ? bb : null
        }), bb, "nozyjtewvr")
      } catch (Vb) {
        console.error(`${BS} probes`, Vb)
      }
      const Yb = function() {
        const bb = (0, UV.n)(),
          Lb = (0, UV.g)();
        let Qb = !1;
        return Yb => {
          bb && !Qb && (Qb = !0, (0, NY.reportStaleBuildReload)(bb, Lb, Yb))
        }
      }();
      HF(), Em || function() {
        const bb = function(bb) {
          var Lb;
          const Qb = new URLSearchParams(bb),
            Yb = Qb.get("game");
          return Yb ? {
            game: Yb,
            lobby: null !== (Lb = Qb.get("lobby")) && void 0 !== Lb ? Lb : null
          } : null
        }(window.location.search);
        if (bb) return (0, ML.l)(bb.game) && HF().request(), void nm(bb.game, bb.lobby);
        const Lb = new URLSearchParams(window.location.search).get("ws");
        if (!Lb) return;
        Nr.then((bb => {
          bb && async function(bb, Lb) {
            try {
              await (0, yb.g)(bb), zf = MA(new WebSocket(Lb)), null !== zf && JH.c.setGame(null), Um()
            } catch (Vb) {
              console.error(`${BS} ?ws=${Lb} did not attach`, Vb)
            }
          }(bb, Lb)
        }))
      }(), async function(bb) {
        var Lb, Yb, Hb, Sb, rb, mb;
        if ("undefined" === typeof WebAssembly) return DA("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Ab = (0, OH.U)();
        let wb = await (0, OH.L)();
        if (ZA(wb) && function() {
            const bb = Date.now();
            return !(0, uL.t)((0, uL.v)(), nA, bb, uL.d) && (0, uL.q)(nA, bb, uL.d)
          }()) {
          const bb = vA(wb, Ab),
            Lb = await async function(bb) {
              let {
                decline: Lb,
                detail: Qb,
                details: Yb
              } = bb;
              console.warn(`${BS} ${Qb}: waiting for a WebGL context`);
              const Vb = performance.now(),
                Hb = await CH({
                  sleep: (bb, Lb) => (0, dL.e)(bb, Lb).catch((() => {})),
                  repick: async () => {
                    const bb = await (0, OH.W)();
                    return ZA(bb) ? null : {
                      wX: bb
                    }
                  },
                  showScreen: bb => {
                    const Qb = (0, zL.f)("blockedAfterLoss" === Lb ? "graphicsLost" : "noContext");
                    return eL({
                      ...Qb,
                      cancel: Em ? Qb.cancel : null
                    }, bb)
                  }
                }),
                Sb = String(Math.round(performance.now() - Vb));
              if (null === Hb.picked) {
                const bb = Hb.gaveUp ? "waited" : "left";
                return (0, NY.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Hb.tries,
                  detail: `${Qb}; ${bb}`,
                  details: {
                    ...Yb,
                    waitedMs: Sb
                  }
                }), Hb.gaveUp ? {
                  gaveUp: !0
                } : ((0, FL.e)("/"), null)
              }
              const {
                wX: rb
              } = Hb.picked;
              if (!(0, dQ.k)(rb)) {
                var fb;
                const bb = null !== (fb = null === rb || void 0 === rb ? void 0 : rb.backend) && void 0 !== fb ? fb : "none";
                (0, NY.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Hb.tries,
                  detail: Qb,
                  details: {
                    ...Yb,
                    backend: bb,
                    waitedMs: Sb
                  }
                }), null !== rb && (0, OH.Q)(rb.backend)
              }
              return Hb.picked
            }(bb);
          if (null === Lb) return null;
          if ("gaveUp" in Lb) return (0, NY.setCrashBackend)("unsupported"), DA("browser", bb.decline, bb.detail, {
            ...bb.details,
            afterWait: "true"
          }), null;
          wb = Lb.wX
        }
        const Xb = await async function(bb, Lb) {
          const Qb = (0, dQ.k)(bb) ? vA(bb, Lb) : null;
          if (null === Qb || void 0 === Qb || !Qb.retries) return bb;
          console.warn(`${BS} ${Qb.detail}: picking again in ${UA} ms`), await new Promise((bb => {
            setTimeout(bb, UA)
          }));
          const Yb = await (0, OH.W)();
          if (!(0, dQ.k)(Yb)) {
            var Vb;
            (0, NY.reportNoBackendRetry)("reprobed", Qb.decline, Qb.detail, {
              ...Qb.details,
              backend: null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.backend) && void 0 !== Vb ? Vb : "none"
            }), null !== Yb && (0, OH.Q)(Yb.backend)
          }
          return Yb
        }(wb, Ab);
        if ((0, NY.setCrashBackend)((0, dQ.k)(Xb) ? "unsupported" : null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Lb ? Lb : "none"), (0, dQ.k)(Xb)) return function(bb) {
          let {
            decline: Lb,
            detail: Qb,
            details: Yb,
            retries: Vb
          } = bb;
          if (Vb && (0, qL.q)()) return (0, NY.reportNoBackendRetry)("reload", Lb, Qb, Yb), void RA(`${Qb}, again after ${UA} ms`);
          DA("browser", Lb, Qb, Vb ? {
            ...Yb,
            afterReload: String(qL.C)
          } : Yb)
        }(vA(Xb, Ab)), null;
        if ((0, vY.p)("render")) try {
          const {
            startRenderDebug: bb
          } = await Promise.all([Qb.e(100), Qb.e(63)]).then((() => Qb(6638)));
          bb(Xb)
        } catch (pL) {
          console.warn("The render debug topic didn't load", pL)
        }
        if ((0, vY.p)("renderlite")) try {
          const {
            startRenderLite: bb
          } = await Promise.all([Qb.e(340), Qb.e(64)]).then((() => Qb(58189)));
          Am = bb(Xb)
        } catch (pL) {
          console.warn("The renderlite debug topic didn't load", pL)
        }
        if ((0, vY.p)("stall")) try {
          const {
            startStallDebug: bb
          } = await Qb.e(73).then((() => Qb(58196)));
          Fm = bb()
        } catch (pL) {
          console.warn("The stall debug topic didn't load", pL)
        }
        if ((0, vY.p)("spawn")) try {
          const {
            SpawnDebug: bb
          } = await Qb.e(72).then((() => Qb(57368)));
          wm = new bb({
            position: bb => {
              const Lb = (0, yb.e)();
              return !(null === Lb || void 0 === Lb || !Lb.isCoreRunning) && Lb.api.readPosition(Lb.api.localId, bb)
            },
            chunkLoaded: (bb, Lb, Qb) => {
              var Yb, Vb;
              return null !== (Yb = null === (Vb = (0, yb.e)()) || void 0 === Vb ? void 0 : Vb.chunks.isLoaded(bb, Lb, Qb)) && void 0 !== Yb && Yb
            }
          })
        } catch (pL) {
          console.warn("The spawn debug topic didn't load", pL)
        }
        if ((0, vY.p)("playercount")) try {
          const {
            startPlayerCountDebug: bb
          } = await Promise.all([Qb.e(341), Qb.e(61)]).then((() => Qb(58201)));
          bb()
        } catch (pL) {
          console.warn("The playercount debug topic didn't load", pL)
        }
        if ((0, vY.p)("renderprobe")) try {
          const {
            startRenderProbe: bb
          } = await Qb.e(65).then((() => Qb(58208)));
          bb(Xb)
        } catch (pL) {
          console.warn("The renderprobe debug topic didn't load", pL)
        }
        if ("webgl" === (null === Xb || void 0 === Xb ? void 0 : Xb.backend) && Em && "address" !== qL.x.reason) {
          const bb = (0, yV.e)(Xb);
          null !== bb && (0, cL.h)(bb)
        }
        const Tb = null !== (Yb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Yb ? Yb : null;
        vf.adapter = null !== (Hb = null === Xb || void 0 === Xb ? void 0 : Xb.adapter) && void 0 !== Hb ? Hb : null, vf.boundAtMs = null, vf.indirectHangs = null, vf.restoresSkipped = null;
        const kb = !(0, dQ.nb)();
        null === Xb || (0, dQ.D)(Xb.reason) || console.info(`${BS} drawing with ${Xb.backend}: ${Xb.reason}`);
        const ib = (0, OH.C)();
        Kb("previews"), sr(!0), (0, yb.q)((bb => {
          try {
            null !== Tb && (Ym = bb.startSkyFeed, LF(), function(bb) {
              var Lb, Qb;
              bm = bb.rasterText, gf = bb.setTextLocalPlayer, bb.setTextLocalPlayer(null !== (Lb = null === (Qb = Pf) || void 0 === Qb ? void 0 : Qb.info.playerDbId) && void 0 !== Lb ? Lb : null), Lm = bb.drainTextRerasters, Qm = bb.loadTextIcons, bb.warmText((() => Tm)), bb.textChanged(df), Tm && setTimeout(Qm, 0)
            }(bb), Vm = bb.startShellAnalytics, FF())
          } finally {
            tm || (Xm = bb.followMenuPrefs({
              setSoundPrefs: eA,
              setEnvPrefs: KA,
              setUiPrefs: JA,
              setLookPrefs: pA
            }))
          }
        })), (0, yb.k)(Tr).catch((bb => {
          console.warn(`${BS} the game code did not load: a join asks again`, bb)
        }));
        const ab = (0, OH.k)(Xb);
        let lb, Nb;
        ab.catch((() => {}));
        const xb = (0, jY.c)();
        "loading" === (0, IL.C)() && (Mb(), Kb("load"));
        try {
          const bb = null === Tb ? null : await (await qm()).pagePreviews().beginSession();
          lb = function(bb) {
              const Lb = null !== bb && void 0 !== bb ? bb : document.createElement("canvas");
              Lb.id = "wasm-game-canvas", (0, UH.j)();
              const Qb = (0, gQ.e)(),
                Yb = (0, gQ.f)(Qb);
              Lb.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, DH.f)(Lb, Yb), (0, gQ.b)(Lb, Qb), Lb.width = Yb.bufferWidth, Lb.height = Yb.bufferHeight;
              const Vb = document.createElement("div");
              return Vb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Vb.append(Lb), aA(Vb, Om), Bm = Vb, document.body.append(Vb), Lb
            }(bb), Nb = rV(lb, xb, "webgl" === Tb, null === bb && null === (0, OH.I)()), jm.watch(Nb, hF), Im.watch(Nb, hF),
            function(bb) {
              if (WF.has(bb)) return;
              WF.add(bb), bb.addEventListener("webglcontextlost", (() => {
                var bb;
                const Lb = null !== af && jF(),
                  Qb = null === (bb = window.bloxdRenderDebug) || void 0 === bb ? void 0 : bb.vaos;
                setTimeout((() => {
                  var bb, Yb, Vb, Hb, Sb;
                  null === (bb = Am) || void 0 === bb || bb.glContextLost(Lb, Qb, null !== (Yb = null !== (Vb = !1 === (null === (Hb = Fr) || void 0 === Hb ? void 0 : Hb.isStopped) ? Fr.addDistanceInUse() : null) && void 0 !== Vb ? Vb : null === (Sb = yF()) || void 0 === Sb ? void 0 : Sb.horizontal) && void 0 !== Yb ? Yb : null)
                }), 0)
              }))
            }(Nb)
        } catch (Vb) {
          return ob("fetch"), await Sw({
            site: uS,
            error: Vb
          }, (() => {
            (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the previews did not load: ${String(Vb)}`)
          })), null
        }
        let zb;
        Mb(), Kb("loading" === (0, IL.C)() ? "load" : "build");
        try {
          zb = await ab
        } catch (Vb) {
          return ob("fetch"), await Sw({
            site: uS,
            error: Vb
          }, (() => {
            (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the ${null!==Tb&&void 0!==Tb?Tb:"client"} build did not load: ${String(Vb)}`)
          })), null
        }
        const Pb = (0, OH.g)(),
          gb = !Pb && !0 !== XQ.m.getItem(hS),
          Jb = !Pb && "loading" === (0, IL.C)();
        Kb("load"), await (0, BH.c)(zb, {
          reloadFailedDownload: gb
        }), Jb && !(0, IL.R)() && await (0, BH.c)(zb, {
          reloadFailedDownload: gb
        });
        let eb = !1,
          jb = !1;
        const Ib = (0, IL.p)();
        if (!(0, IL.R)() && ("compile" === Ib || "instantiate" === Ib) && (0, IL.O)()) {
          const bb = (0, IL.h)();
          console.warn(`${BS} the wasm client did not ${Ib} here (${bb}): loading it again`);
          const Lb = await async function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hH,
              Qb = !1,
              Yb = 0;
            for (const Vb of Lb) {
              if (!bb.retryable()) break;
              if (bb.outOfMemory() && (Qb = !0, "spent" === bb.stepDownMemory())) return {
                recovered: !1,
                tries: Yb,
                outOfMemory: Qb,
                spent: !0
              };
              if (await bb.sleep(Vb), Yb++, await bb.retry()) return {
                recovered: !0,
                tries: Yb,
                outOfMemory: Qb,
                spent: !1
              }
            }
            return Qb ||= bb.outOfMemory(), {
              recovered: !1,
              tries: Yb,
              outOfMemory: Qb,
              spent: !1
            }
          }({
            sleep: bb => (0, dL.e)(bb),
            outOfMemory: () => (0, qQ.e)((0, IL.n)()),
            retryable: IL.O,
            stepDownMemory: () => "instantiate" !== (0, IL.p)() || !dA() || (0, kY.s)() ? "none" : "halve" === (0, kY.q)() ? "halved" : "spent",
            retry: BH.g
          });
          eb = Lb.outOfMemory, jb = Lb.spent;
          const {
            tries: Qb,
            recovered: Yb
          } = Lb, Vb = Yb ? bb : (0, IL.h)();
          (0, NY.reportLoadRecovery)({
            step: "load",
            stage: Ib,
            oom: eb,
            outcome: Yb ? "recovered" : "gaveUp",
            tries: Qb,
            detail: Vb
          })
        }
        sb ??= performance.now();
        const Eb = kr;
        if (!(0, IL.R)()) {
          (0, IL.Q)() && "compile" !== Ib && "instantiate" !== Ib && XQ.m.setItem(hS, !0);
          const bb = (0, IL.p)();
          if (ob("instantiate" === bb || null === bb ? `instantiate_${pb((0,IL.n)())}` : bb), "call" === bb) CF({
            site: LY.x,
            error: (0, IL.n)(),
            header: null
          }, Eb);
          else {
            const Lb = null !== bb && void 0 !== bb ? bb : "instantiate",
              Qb = () => {
                (0, NY.showUnsupported)((0, zL.n)(Lb), FS.g[Lb], (0, IL.h)())
              },
              Yb = "compile" === Ib || "instantiate" === Ib ? Ib : bb;
            if ("compile" === Yb || "instantiate" === Yb) {
              const bb = eb || (0, qQ.e)((0, IL.n)());
              if (Em && (bb && dA() ? !jb && "spent" !== (0, kY.q)(Date.now(), !0) : (0, qL.q)())) {
                const Lb = (0, IL.h)();
                return (0, NY.reportLoadReload)((0, zL.n)(Yb), FS.g[Yb], Lb), RA(`the wasm client ${bb?"ran out of memory to":"did not"} ${Yb} here (${Lb})`), null
              }(0, NY.showUnsupported)(bb ? "memory" : (0, zL.n)(Yb), FS.g[Yb], (0, IL.h)())
            } else if ("fetch" === Lb) {
              const bb = [zb.url().href, tL.g.url().href];
              await Sw({
                site: uS,
                error: (0, IL.h)(),
                urls: bb
              }, (() => {
                Qb()
              }))
            } else Qb()
          }
          return null
        }(0, OL.Q)(zb.url()) && (0, NY.reportUnstreamedCoreLoad)();
        const Ob = (0, IL.D)();
        let Bb, hb = Eb;
        Kb("core");
        try {
          hb = {
            ...Eb,
            wasm: Ob.WF()
          };
          const {
            Li: bb
          } = zb.bindings, Lb = bb.Grb();
          if (Lb !== hQ.u) return ob("core_other"), CF({
            site: LY.e,
            error: `core ABI ${Lb}, page ABI ${hQ.u}`,
            header: null
          }, hb), null;
          const [Qb, Yb] = (0, hQ.Ee)();
          Bb = new bb(Qb, Yb)
        } catch (Vb) {
          return ob(`core_${pb(Vb)}`), CF({
            site: LY.e,
            error: Vb,
            header: null
          }, hb), null
        }
        ob("ok"), kr = hb, ir = zb.bindings;
        const tb = new LY.j(Bb, IL.w, {
          onCrash: bb => {
            var Lb;
            null === (Lb = Am) || void 0 === Lb || Lb.crashed(bb),
              function(bb, Lb, Qb, Yb) {
                if ("webgpu" !== Lb || (0, OH.e)()) return !1;
                const Vb = function(bb) {
                  if (bb.site === LY.i && (0, dQ.n)(bb.error)) return "frames_refused";
                  return bb.site === tS && (0, dQ.o)(bb.error) ? "start_failed" : null
                }(bb);
                if (null === Vb) return !1;
                if (null !== (0, dQ.jb)(Vb, Yb, (0, bY.d)(bb.error))) return (0, NY.countRenderLost)(Vb, bb.error, vf), !1;
                return SQ.N.reloaded(null, !1), (0, NY.reportRenderReload)("webgpu", "start_failed" === Vb ? 0 : 1, Qb, {
                  cause: Vb,
                  error: bb.error,
                  context: vf,
                  session: DF(null)
                }), aF(), !0
              }(bb, Tb, hb, kb) || CF(bb, hb)
          },
          onNetEvent: TF,
          onReconnectGrace: cA,
          onJoinPreloadEnded: uA,
          onCoreErrors: (bb, Lb) => {
            var Qb, Yb;
            bb.some((bb => {
              let {
                code: Lb
              } = bb;
              return Lb === hQ.D.RenderDeviceLost
            })) && ((0, OH.x)(), (0, rQ.d)(), pm.deviceLost(), "webgpu" === Tb && ((0, bY.e)(Rf), SQ.N.lost())), null === (Qb = Am) || void 0 === Qb || Qb.coreErrors(bb);
            const Vb = () => {
              (0, NY.reportCoreErrors)(bb, Lb, hb, ((bb, Lb) => {
                var Qb;
                return bb === hQ.D.EnvUnknownSky ? (0, NY.unknownSkyWords)(yL.b.get("skyBox")) : bb === hQ.D.RenderDeviceLost ? (0, NY.deviceLossWords)(Lb, vf.boundAtMs) : null === (Qb = Rf) || void 0 === Qb ? void 0 : Qb.Trb(bb, Lb)
              }))
            };
            bb.some((bb => {
              let {
                code: Lb
              } = bb;
              return Lb === hQ.D.EnvUnknownSky
            })) ? queueMicrotask(Vb) : Vb(), null === (Yb = Ur) || void 0 === Yb || Yb.coreErrors(bb)
          },
          onRenderReload: (bb, Lb, Qb) => {
            ! function(bb, Lb, Qb, Yb, Vb, Hb) {
              var Sb;
              if ((0, OH.e)()) return;
              const rb = Lb === hQ.ed.WEBGPU,
                fb = Yb === hQ.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                mb = Yb === hQ.ed.RESTORE_LOST,
                Ab = rb && (0, SQ.s)(vf.adapter, Qb, "lost" === fb, mb),
                wb = (0, bY.k)(Rf);
              null === (Sb = Am) || void 0 === Sb || Sb.reload(rb, Qb, fb, null === wb || void 0 === wb ? void 0 : wb.message);
              const Xb = rb ? (0, dQ.jb)(fb, Vb, wb) : null;
              if (null !== Xb) {
                (0, NY.countRenderLost)(fb, wb, vf);
                const Lb = void 0 === wb ? "" : ` (${wb.message})`;
                return void bb.crash(NY.RENDER_RELOAD_SITE, new Error(`${(0,NY.renderReloadMessage)("webgpu",fb,Qb)} and ${Xb}${Lb}`))
              }
              const Gb = rb ? "webgpu" : "webgl1" === Hb ? "webgl1" : "webgl";
              "lost" === fb && (0, OH.x)();
              if (!rb) {
                if (jm.gaveUp(), !(0, qL.q)()) {
                  (0, NY.countRenderLost)(fb, wb, vf);
                  const Lb = void 0 === wb ? "" : ` (${wb.message})`;
                  return void bb.crash(NY.RENDER_RELOAD_SITE, new NY.GraphicsLostError(`${(0,NY.renderReloadMessage)(Gb,fb,Qb)} and ${qL.e}${Lb}`))
                }
                console.warn(`${BS} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, NY.reportRenderReload)(Gb, Qb, kr, {
                from: "game",
                cause: fb,
                restoreLost: mb,
                adapterRemembered: Ab,
                error: wb,
                context: vf,
                session: DF(bb.sunShadowsHeld())
              }), (0, OH.p)();
              const Tb = (0, Fb.g)();
              let kb = !1;
              const ib = () => {
                kb || (kb = !0, rb && "lost" !== fb ? aF() : Im.reload(aF, rb))
              };
              let ab = null;
              const lb = (0, Fb.s)((() => {
                null !== ab && clearTimeout(ab), Tb ? setTimeout(ib, iF) : ib()
              }));
              !kb && Tb && (ab = setTimeout((() => {
                lb(), ib()
              }), kF))
            }(tb, bb, Lb, Qb, kb, Tb)
          },
          onEnvEvent: bb => {
            var Lb;
            bb.kind === hQ.Q.SkyImages ? null === (Lb = ur) || void 0 === Lb || Lb.onEvent(bb.payload) : bb.kind === hQ.Q.EnvLighting && (cr = 1 === bb.payload[0])
          },
          onImages: bb => {
            var Lb;
            null === (Lb = yr) || void 0 === Lb || Lb.onEvent(bb)
          },
          onModelRequest: bb => {
            var Lb;
            null === (Lb = tr) || void 0 === Lb || Lb.request(bb)
          },
          onModelTaken: (bb, Lb) => {
            var Qb;
            null === (Qb = tr) || void 0 === Qb || Qb.taken(bb, Lb)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(bb, Lb) {
                const Qb = Gr;
                if (null === Qb || bb.isStopped) return;
                Qb.restore((bb => {
                  (0, NY.reportTerrainTextureFailure)(bb, Lb)
                })).then((Lb => {
                  !1 !== Lb || bb.isStopped ? !0 === Lb && console.info(`${BS} terrain textures handed over again after the renderer lost them`) : console.warn(`${BS} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(tb, hb)
            }))
          },
          onKeepAlive: bb => {
            const Lb = null === af ? void 0 : lf.get(af);
            void 0 !== Lb && dV(Lb, bb)
          },
          onSends: () => {
            ! function(bb) {
              const Lb = performance.now();
              if (bb.forEachNetOut(OF), oF(bb), (0, LY.R)(bb, {
                  worldgen: Jr,
                  mesh: Mr
                }), null !== fm) try {
                fm.sendsWent(bb, Lb, performance.now())
              } catch (Vb) {
                GF(Vb)
              }
            }(tb)
          }
        }, "webgpu" === Tb);
        if (Fr = tb, null === (Sb = PQ.d.wasmNetReady) || void 0 === Sb || Sb.call(PQ.d, (() => tb.isStopped ? 0 : tb.netKeptFrames)), null !== bb) {
          tb.setAntiCheatProbes(KS(IL.w, bb.checks)), bb.watchHeld(MS.CoreFrame, (() => tb.frame)), bb.watchHeld(MS.GlueFrame, (() => Bb.frame));
          const Lb = function(bb, Lb) {
            const Qb = new pS(Lb);
            let Yb = !1;
            Qb.pF(bb.pF());
            const Vb = (0, vV.ab)((() => {
              Qb.pF(bb.pF())
            }), oS);
            let Hb = 6 * (0, vV.R)() | 0;
            const Sb = () => {
              ++Hb < 6 || (Hb = 0, bb.checks.stackCheck() && (Yb = !0))
            };
            (0, sS.i)(Sb);
            const rb = () => {
              const Lb = bb.checkPadCall();
              0 !== Lb && Qb.setFlags(Lb)
            };
            return (0, NS.j)(rb), {
              onSend: Sb,
              beforeFrame: () => {
                Yb && Qb.originStackHit() && (Yb = !1)
              },
              onEvent: Lb => {
                const Yb = bb.checkEvent(Lb);
                Qb.value(hQ.j.ProbeUsedProp, bb.usedProp()), 0 !== Yb && Qb.setFlags(Yb)
              },
              stop: () => {
                (0, vV.bb)(Vb), (0, sS.f)(Sb), (0, NS.i)(rb)
              }
            }
          }(bb, ((bb, Lb, Qb) => {
            let Yb = !1;
            return RF(tb, (() => {
              Yb = tb.rings.input.writeRecord(hQ.nb.AntiCheat, bb, Lb, Qb, 0)
            })), Yb
          }));
          tb.isStopped ? Lb.stop() : Br = Lb
        }
        Yr = (bb, Lb, Qb) => tb.rings.cmd.writeCmd(bb, Lb, Qb), Vr = bb => tb.rings.cmd.growForCmd(bb), Af = !1, LF(), (0, yb.u)(tb, {
          core: Bb,
          memory: IL.w,
          staleOr: (bb, Lb, Qb, Yb) => Sw({
            site: bb,
            error: Lb
          }, Qb, Yb),
          reportReplayFault: (bb, Lb) => {
            (0, NY.reportReplayFault)(bb, Lb, kr)
          },
          reportCameraFault: bb => {
            (0, NY.reportCameraDirectorFault)(bb, kr)
          },
          audio: Tr,
          options: yL.b,
          onNetEvent: TF,
          sessionInfo: bb => {
            var Lb;
            return (null === (Lb = Pf) || void 0 === Lb ? void 0 : Lb.conn) === bb ? Pf.info : null
          },
          onEventOverflow: GA,
          replayShaderPack: bb => {
            var Lb;
            null === (Lb = Ur) || void 0 === Lb || Lb.replay(bb)
          },
          hasPackModel: bb => {
            var Lb, Qb;
            return null !== (null !== (Lb = null === (Qb = QF()) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null)
          },
          connectionSuspended: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = ef) || void 0 === Lb ? void 0 : Lb.resume.isResuming()) && void 0 !== bb && bb
          },
          beforeWrite: () => (!Sf && tb.rings.net.cursor > 0 && sF(tb, !1, "all"), !tb.isStopped),
          beforeOp: () => (!Sf && tb.netWrittenSinceFrame > 0 && sF(tb, !1, "budget"), !tb.isStopped)
        }), (0, cb.G)({
          lockPointer: () => {
            if (!GV(lb)) return !1;
            try {
              Promise.resolve(lb.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, xL.d)()
          },
          leaveGame: () => {
            XA()
          },
          canvas: () => lb
        }), hr = (0, cb.w)((() => {
          var bb;
          const Lb = (0, yb.e)();
          null === (bb = (0, yb.n)()) || void 0 === bb || bb.followCursorAim(!0 === (null === Lb || void 0 === Lb ? void 0 : Lb.isSessionLive) ? Lb : null)
        })), Gf && tb.setUiPrefs(Gf);
        Tf && tb.setEnvPrefs(Tf);
        kf && tb.setLookPrefs(kf);
        const Cb = cH ? yH(cH.preventMovement) : null;
        Cb && PA(Cb);
        const qb = (0, kY.m)(),
          ub = (0, kY.g)(tb, qb);
        Er = qb.basis, (0, IY.g)((0, gY.e)(null === ub ? null : (0, TY.k)(ub), (0, gY.j)())), Ir = ub;
        const Wb = (0, BL.c)();
        let Db = 1 / 0,
          Ub = !0,
          Zb = qb.shedFootprintBytes;
        const nb = new XH.c(Wb, (() => Bb.ki()), (bb => {
          tb.crash(LY.s, bb)
        }));
        or = nb, jr = nb, (0, eY.j)(nF), null !== ub && nb.setCeiling(Math.min((0, XH.q)(ub), Db, (0, kY.p)()));
        if (Ub) {
          nb.setShed((bb => {
            const Lb = tb.shedMemory("joinReserve" !== bb && "gcPressure" !== bb);
            return null !== Lb && (null === Ir || Lb < Ir) && (Ir = Lb, (0, IY.g)((0, gY.e)((0, TY.k)(Lb), (0, gY.j)()))), Lb
          }), ((bb, Lb, Qb) => {
            1 === Lb ? (0, NY.reportMemoryShed)(bb, Qb, kr) : console.warn(`${BS} wasm memory: shed again (${bb}): shed ${Lb}`, Qb.wasmMemoryShed)
          }), (() => tb.addDistanceInUse()));
          const bb = (0, dQ.Y)(Ob);
          nb.setFootprint(new YS.c(Zb, {
            storedChunks: () => Bb.krb(),
            gpuBytes: () => {
              var Lb;
              return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.irb()) && void 0 !== Lb ? Lb : 0
            },
            jsHeapBytes: YS.l,
            jsHeapFloorBytes: (0, YS.k)((0, MY.c)())
          })), (0, oY.f)("wasm", nb, (() => {
            Tr.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          or === nb && (nb.refreshStats(), vF(nb))
        })), document.addEventListener("visibilitychange", JF), window.addEventListener("pagehide", eF), window.addEventListener("pagehide", lF), window.addEventListener("pagehide", NF), !1;
        const [vb, Rb] = (0, zY.g)();
        Gm = (0, gY.n)((bb => {
          const Lb = (0, gY.q)(bb, (0, gY.j)());
          return tb.setChunkAddDistance(Lb.horizontal, Lb.vertical)
        }), {
          horizontal: vb,
          vertical: Rb
        }), tb.setAmbientOcclusion(!0 !== XQ.j.getItem("disableAmbientOcclusion")), tb.setPoseLod(!0 !== XQ.j.getItem(jL.S)), tb.setDebugLog(hQ.H.Look, !0), tb.setDebugLog(hQ.H.CameraSet, !0), (0, HS.startLookDebug)("wasm", {
          look: () => tb.takeDebugLog(hQ.H.Look),
          cameraSets: () => tb.takeDebugLog(hQ.H.CameraSet)
        }), (0, vY.p)("remesh") && (tb.setDebugLog(hQ.H.Remesh, !0), db = () => tb.takeDebugLog(hQ.H.Remesh), AS = new mS((0, SS.n)(), db));
        var db;
        const bL = function(bb, Lb, Qb, Yb) {
          const Vb = new IV,
            Hb = bb => XQ.j.getItem(bb);
          Vb.sync(Hb, Lb), (0, mQ.Q)();
          const Sb = (0, fb.j)("customBindingsChanged", (() => {
            Vb.sync(Hb, Lb)
          }));
          (0, CY.l)(Lb);
          const rb = new Set,
            mb = (0, cb.w)((() => {
              var bb;
              rb.size > 0 && hV() && !0 === (null === (bb = (0, yb.e)()) || void 0 === bb ? void 0 : bb.localPlayerAlive()) && fb.i.YF("usedKeyboard")
            })),
            Ab = PV.b.heldSizer((() => (0, gQ.m)(bb))),
            Fb = xV(bb, Lb, {
              prevents: bb => Vb.prevents(bb) && !(0, qY.w)(),
              keyPressed: bb => {
                Vb.moves(bb) && (rb.add(bb), hV() ? fb.i.YF("usedKeyboard") : tY.i && (0, wL.f)(wL.c.get("gameState")) && !(0, qY.p)() && fb.i.YF(Gb.W))
              },
              keyReleased: bb => {
                rb.delete(bb)
              },
              keysReleased: () => {
                rb.clear()
              },
              resized: () => {
                OV.g.measure(bb.getBoundingClientRect()), (0, gV.m)()
              },
              sizeCanvas: Ab,
              watchRenderScale: Lb => {
                const Qb = (0, gQ.p)(bb, Lb),
                  Yb = PV.b.onRelease(Lb),
                  Vb = zV.b.onRelease(Lb);
                return () => {
                  Qb(), Yb(), Vb()
                }
              },
              coverHeld: () => zV.b.isHeld(),
              touchStarting: () => {
                OV.g.measure(bb.getBoundingClientRect())
              },
              viewShown: Qb,
              touchUiShown: () => wL.c.get("isTouchScreen"),
              ctrlCombosAreGames: hV,
              inspect: (bb, Lb, Qb) => {
                Vb.checks(Lb, Qb) && Yb(bb)
              },
              canLock: () => GV(bb)
            }),
            wb = (0, rY.b)(Lb);
          return () => {
            Sb(), mb(), (0, CY.l)(null), wb(), Fb()
          }
        }(lb, ((bb, Lb, Qb, Yb, Vb) => {
          RF(tb, (() => {
            tb.rings.input.writeRecord(bb, Lb, Qb, Yb, Vb)
          })), !rf && (0, cV.c)(bb, Vb) && (0, cV.b)((() => {
            Fr !== tb || tm || tb.isStopped || !IF() || sF(tb, !1, "budget", !1)
          }))
        }), (() => Om), (bb => {
          var Lb;
          null === (Lb = Br) || void 0 === Lb || Lb.onEvent(bb)
        }));
        if (tb.isStopped) return bL(), null;
        gr = bL;
        const LL = () => !tb.isStopped && !hm;
        if (tb.isStopped) return null;
        (0, IL.Y)((() => {
          "call" === (0, IL.p)() && tb.crash(LY.x, (0, IL.n)())
        }));
        const QL = (0, LY.V)(tb.rings.worker, (() => {
          sF(tb, !1, document.hidden ? "all" : "budget")
        }));
        Jr = function(bb, Lb, Qb) {
          return dF().then((bb => {
            let {
              prefetchWorldgenWorker: Lb
            } = bb;
            Lb()
          }), (() => {})), new kS({
            module: (0, IL.z)(),
            decodeSettings: bb => {
              const Lb = (0, yb.n)();
              if (null === Lb) throw new Error("no game code to decode the world-gen seed with");
              return Lb.decodeMapSettings(bb)
            },
            loadWorker: bw,
            onMapWithoutWorldgen: () => {
              Lw((bb => {
                let {
                  stopWorldgenWorkerPrefetch: Lb
                } = bb;
                Lb()
              }))
            },
            onLoadFailed: bb => {
              (0, NY.reportWorldgenLoadFailure)(bb, kr)
            },
            onWorkerLost: (bb, Lb) => {
              !async function(bb, Lb, Qb) {
                const Yb = bb === XS || bb.startsWith(GS);
                if (!Yb || Lb) return void Qb.FF(Yb);
                const Vb = () => {
                  Qb.FF(!0)
                };
                let Hb;
                try {
                  Hb = await Qb.scriptUrl()
                } catch {
                  return void Vb()
                }
                await Qb.staleOr({
                  site: LY.K,
                  error: new Error(`a world-gen worker's load failed (${bb}): ${Hb}`),
                  urls: [Hb]
                }, Vb)
              }(bb, Lb, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: bb
                  } = await dF();
                  return bb()
                },
                staleOr: (bb, Lb) => Sw(bb, Lb, {
                  stillWanted: Qb
                }),
                FF: Lb => {
                  (0, NY.reportWorldgenWorkerLost)(bb, Lb, kr, {
                    build: (0, UV.g)(),
                    ageMs: (0, JY.w)()
                  })
                }
              })
            },
            onStartTimeout: bb => {
              (0, NY.reportWorkerStartTimeout)(LY.K, bb, kr)
            },
            onGaveUp: bb => {
              (0, NY.reportWorldgenGaveUp)(bb, kr)
            },
            onMemoryStats: bb => {
              var Lb;
              null === (Lb = or) || void 0 === Lb || Lb.noteWorldgen(bb)
            },
            onMemoryGone: () => {
              var bb;
              null === (bb = or) || void 0 === bb || bb.worldgenGone()
            },
            write: (Qb, Yb, Vb, Hb, Sb) => {
              RF(bb, (() => {
                bb.rings.worker.writeWorkerRecord(Qb, Yb, Vb, 0, Hb, Sb) || bb.crash(LY.K, `a world-gen record of kind ${Yb} did not fit the worker-in ring`)
              })), Lb()
            }
          })
        }(tb, QL, LL), Mr = function(bb, Lb) {
          return new AH({
            module: (0, IL.z)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: bb
              }, Lb] = await Promise.all([Qb.e(54).then((() => Qb(58249))), Promise.resolve().then((() => Qb(111))).then((bb => {
                let {
                  isMobile: Lb
                } = bb;
                return Lb()
              }), (() => !1))]);
              return {
                create: bb,
                count: (0, LQ.g)(Lb),
                maxKeptLightStates: Lb || (0, bQ.i)() ? 1 : void 0
              }
            },
            write: (Qb, Yb, Vb, Hb, Sb, rb) => {
              (0, gV.l)(), RF(bb, (() => {
                bb.rings.worker.writeWorkerRecord(Qb, Yb, Vb, Hb, Sb, rb) || bb.crash(LY.t, `a meshing record of kind ${Yb} did not fit the worker-in ring`)
              })), Lb()
            },
            onWorkerLost: bb => {
              (0, NY.reportWorkerLost)(LY.t, bb, kr)
            },
            onLightFault: (bb, Lb) => {
              (0, NY.reportLightFault)(bb, Lb, kr)
            },
            onStartTimeout: bb => {
              (0, NY.reportWorkerStartTimeout)(LY.t, bb, kr)
            },
            onMemoryStats: (bb, Lb) => {
              var Qb;
              null === (Qb = or) || void 0 === Qb || Qb.noteMeshWorker(bb, Lb)
            },
            onMemoryGone: bb => {
              var Lb;
              null === (Lb = or) || void 0 === Lb || Lb.meshWorkerGone(bb)
            },
            fail: (Lb, Qb) => {
              const Yb = () => {
                bb.crash(LY.t, void 0 === Qb ? Lb : new Error(Lb, {
                  cause: Qb
                }))
              };
              void 0 !== Qb ? Sw({
                site: LY.t,
                error: Qb
              }, Yb) : Yb()
            }
          })
        }(tb, QL), kA();
        const YL = (0, eH.n)(vL.clientSideServerUrls.staticUrl, {
            onTableFailed: bb => {
              Sw({
                site: NY.MODEL_FEED_SITE,
                error: bb
              }, (() => {}), {
                stillWanted: LL
              })
            },
            packUrl: bb => {
              var Lb, Qb;
              return null !== (Lb = null === (Qb = QF()) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null
            }
          }),
          VL = function(bb, Lb, Qb) {
            const Yb = Qb => {
              var Yb, Vb;
              return null !== (Yb = null === (Vb = Lb()) || void 0 === Vb ? void 0 : Vb.drawnUrl(Qb)) && void 0 !== Yb ? Yb : bb.url(Qb)
            };
            return (0, gH.m)((0, TH.l)(Yb), Qb)
          }(YL, (() => tr), QF),
          HL = new TH.f(VL, (bb => {
            console.warn(`${BS} image ${bb.key.kind}:${bb.key.index}:${bb.key.word} failed`, bb.error)
          }));
        yr = HL, Wr = new xH(tb, VL, ((bb, Lb) => {
          void 0 === Lb ? console.warn(`${BS} ${bb}`) : VF(bb, Lb)
        }));
        const SL = new PH.h(YL, function(bb, Lb) {
          let Yb = !1,
            Vb = null,
            Hb = null;
          const Sb = {
              onUnavailable: (Qb, Yb) => {
                Hb ??= Sw({
                  site: NY.MODEL_POOL_SITE,
                  error: Qb,
                  urls: Yb
                }, (() => {
                  (0, NY.reportModelPoolFailure)(Qb, bb)
                }), {
                  stillWanted: Lb
                })
              },
              onWorkerLost: Lb => {
                (0, NY.reportWorkerLost)(NY.MODEL_POOL_SITE, Lb, bb)
              },
              onModuleRetry: (Lb, Qb) => {
                (0, NY.reportModelsModuleRetry)(Lb, Qb, bb)
              }
            },
            rb = Qb.e(56).then((() => Qb(58258))).then((bb => {
              let {
                pageModelPool: Lb
              } = bb;
              if (Yb) return null;
              const Qb = Lb(Sb);
              return Vb = Qb.unlisten, Cr = Qb.pool, kA(), Qb.pool
            }), (bb => (Yb || Sb.onUnavailable(bb, void 0), null)));
          return qr = () => {
            var bb;
            Yb = !0, null === (bb = Vb) || void 0 === bb || bb(), Cr = null
          }, (bb, Lb) => rb.then((Qb => {
            var Yb;
            return null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.build(bb, Lb)) && void 0 !== Yb ? Yb : (0, KH.r)(bb, "the model workers did not load")
          })).then((bb => null !== Hb && (0, KH.j)(bb) ? Hb.then((() => bb)) : bb))
        }(hb, LL), (bb => {
          bb.startup ? (tF(), Sw({
            site: NY.MODEL_FEED_SITE,
            error: bb.error,
            urls: "" === bb.url ? void 0 : [bb.url]
          }, (() => {
            (0, NY.reportModelFailure)(bb, hb)
          }))) : (0, NY.reportModelFailure)(bb, hb)
        }), {
          onWritten: (bb, Lb) => {
            HL.glbWritten(bb, Lb)
          },
          onTaken: (bb, Lb) => {
            HL.glbTaken(bb, Lb)
          },
          onPackFileFailed: (bb, Lb) => {
            console.warn(`${BS} the texture pack's model file ${bb} failed: the shipped one loads`, Lb)
          }
        });
        tr = SL;
        const rL = new lH.e(tb);
        Gr = rL, rL.swap((bb => {
          const Lb = () => {
            (0, NY.reportTerrainTextureFailure)(bb, hb)
          };
          if (Tm) return void Lb();
          const Qb = () => !Tm,
            Yb = null === bb.url ? void 0 : [bb.url];
          Sw({
            site: LY.H,
            error: bb.error,
            urls: Yb
          }, Lb, {
            stillWanted: Qb
          })
        })).then((bb => {
          null !== bb && (bb || tb.isStopped || console.warn(`${BS} the core refused the terrain textures: terrain draws untextured`), Rr(tb))
        }));
        const fL = new OQ(tb, ((bb, Lb) => {
          console.warn(`${BS} ${bb}`, ...void 0 === Lb ? [] : [Lb])
        }));
        fL.feed(), null !== Tb && function(bb, Lb, Yb, Vb, Hb, Sb) {
          let rb = null,
            mb = null,
            Ab = !1;
          const Fb = {
            textures: null,
            stop: () => {
              var bb, Lb;
              Ab = !0, null === (bb = mb) || void 0 === bb || bb(), null === (Lb = rb) || void 0 === Lb || Lb(), JH.c.setSettled(null), null !== ir && Zm.clear(ir)
            }
          };
          Xr = Fb, mb = HF().follow((mb => {
            null !== mb && Promise.all([Qb.e(259), Qb.e(59)]).then((() => Qb(58216))).then((Qb => {
              let {
                PackTextures: wb
              } = Qb;
              if (Ab || bb.isStopped) return;
              const Xb = new wb({
                feed: mb,
                terrain: Lb,
                backend: Yb,
                stopped: () => bb.isStopped,
                landed: () => {
                  Rr(bb)
                },
                packSwapped: () => {
                  (0, gH.i)(Vb), Sb.feed((() => async function(bb) {
                    const Lb = null === bb ? null : await bb.averageColours;
                    return null === Lb ? BQ() : EQ(Lb)
                  }(Xb.assets))), (0, zH.l)(Xb.files()), Hb.refresh().then((bb => {
                    null !== bb && console.info(`${BS} texture pack models: ${bb.resent} of ${bb.delivered} files written again, ${bb.refetched} refetched`)
                  }))
                },
                settled: (bb, Lb, Qb) => {
                  var Yb;
                  (JH.c.setSettled({
                    state: bb,
                    files: Lb
                  }), function(bb, Lb, Qb) {
                    const Yb = null === bb.gameSource && (0, sY.h)(bb.pack);
                    if (null === Lb) return;
                    const Vb = (0, lY.f)(Lb.error),
                      Hb = Yb ? "settings" : Lb.source;
                    fb.i.YF(lY.c, {
                      failure: Vb,
                      source: Hb,
                      pack: xY(bb)
                    }), (0, NY.reportTexturePackKeptOut)(Hb, Vb, Lb.error, Qb)
                  }(bb, Qb, kr), null === Qb) && function(bb) {
                    const Lb = ir;
                    null !== Lb && Zm.apply(Lb, bb).then((Lb => {
                      Lb && bb && console.info(`${BS} the texture pack's animations are in (${Object.keys(bb).length} files)`)
                    }))
                  }(null === (Yb = bb.pack) || void 0 === Yb ? void 0 : Yb.animations)
                },
                settling: () => {
                  JH.c.setSettled(null)
                },
                warn: VF,
                maxTextureSize: () => Promise.resolve((0, dQ.sb)(document.createElement("canvas")))
              });
              Fb.textures = Xb, rb = Xb.start()
            }), (bb => {
              console.warn(`${BS} the texture pack's terrain didn't load: the built atlas stays`, bb)
            }))
          }))
        }(tb, rL, Tb, HL, SL, fL);
        const mL = () => {
            tb.setTextureLayers("")
          },
          XL = bb => {
            (nL ??= Qb.e(74).then((() => Qb(58265))).then((bb => {
              let {
                TEXTURE_NAMES: Lb
              } = bb;
              return Lb
            }), (bb => {
              throw nL = null, bb
            })), nL).then((bb => {
              tb.setTextureLayers(bb) || tb.isStopped || (console.warn(`${BS} the core refused the texture names: textured Boxes draw textureNotFound`), mL())
            }), (Lb => {
              if (tb.isStopped) return;
              const [Qb, ...Yb] = bb;
              void 0 === Qb ? Sw({
                site: NY.TEXTURE_NAMES_SITE,
                error: Lb
              }, (() => {
                console.warn(`${BS} the texture names didn't load, so textured Boxes draw textureNotFound`, Lb), mL()
              }), {
                stillWanted: LL
              }) : setTimeout((() => {
                XL(Yb)
              }), Qb)
            }))
          };
        if (XL(br), null !== Tb && !await async function(bb, Lb, Qb, Yb, Hb, Sb) {
            var rb;
            const fb = (0, dQ.Y)(Qb);
            if (null === fb) return bb.crash(tS, new Error(`this ${Yb} build has no openRenderer`)), !1;
            let mb;
            Rf = fb;
            try {
              var Ab, Fb, wb, Xb;
              const Vb = null !== (Ab = null === (Fb = mr) || void 0 === Fb ? void 0 : Fb.pagePreviews()) && void 0 !== Ab ? Ab : null,
                rb = null !== (wb = null === (Xb = mr) || void 0 === Xb ? void 0 : Xb.previewModule(Qb)) && void 0 !== wb ? wb : null;
              if (null === Vb || null === rb) {
                null === Vb || void 0 === Vb || Vb.endSession(!1), mb = (0, gQ.e)().sampleCount, await (0, dQ.f)(Lb, fb, Sb, bF, mb, await Hb), HQ.b.noteOpened();
                const bb = (0, dQ.j)(Qb);
                null === bb && console.warn(`${BS} this ${Yb} build has no image registry: sky and model images won't show`), (0, aH.f)(bb)
              } else {
                (0, OH.e)() && await (0, FL.i)();
                const Qb = (0, OH.F)();
                if (null !== Qb) {
                  const Lb = (0, bY.k)(fb),
                    Yb = `${Qb.why}${void 0===Lb?"":` (${Lb.message})`}`;
                  return bb.crash(NY.RENDER_RELOAD_SITE, Qb.webgpu ? new Error(Yb) : new NY.GraphicsLostError(Yb)), !1
                }
                mb = await Vb.bindSession(rb, Lb, (async bb => (0, dQ.s)(fb, tS, Sb, bb, bF, await Hb)))
              }
            } catch (Vb) {
              return bb.crash(tS, Vb), !1
            }(function(bb, Lb) {
              const Qb = bb,
                {
                  requestCapture: Yb,
                  takeCapture: Vb
                } = Qb;
              if ("function" !== typeof Yb || "function" !== typeof Vb) return;
              const Hb = {
                request() {
                  Yb.call(Qb, Lb)
                },
                take() {
                  var bb;
                  return null !== (bb = Vb.call(Qb)) && void 0 !== bb ? bb : null
                }
              };
              window[vH] = Hb
            })(Lb, mb), Sm = mb, Zf = !0;
            const Gb = performance.now();
            return vf.boundAtMs = null !== (rb = (0, OH.I)()) && void 0 !== rb ? rb : Gb, vf.indirectHangs = (0, OH.B)(), vf.restoresSkipped = (0, OH.K)(), console.info(`${BS} ${Yb} renderer bound at ${Math.round(Gb)} ms`), !bb.isStopped
          }(tb, Bb, Ob, Tb, ib, Nb)) return null;
        null !== Tb && null !== xb && (mm = new AV(xb, Nb !== lb, {
          runMid: bb => tm || rf ? hQ.Jb.Refused : tb.renderMid(bb),
          midRefusal: bb => tm || rf ? Lf : tb.midRefusal(bb),
          inGame: () => Om && jF() && XF()
        }));
        if (null !== Tb) {
          var GL, TL, kL;
          (0, hL.G)(Tb);
          const bb = function(bb, Lb, Qb) {
            return {
              canvas: Lb,
              maxTextureSize: jH,
              zF: Qb,
              resize: (bb, Lb, Qb) => {
                (0, CY.s)(hQ.nb.Resize, 0, bb / Qb, Lb / Qb, (0, CY.h)(Qb))
              },
              restoreSize: () => {
                const Lb = (0, gQ.m)(bb);
                null !== Lb && (0, CY.s)(hQ.nb.Resize, 0, Lb.cssWidth, Lb.cssHeight, (0, CY.h)(Lb.renderScale))
              },
              onFrameDrawn: bb => (IH.add(bb), () => {
                IH.delete(bb)
              })
            }
          }(lb, Nb, (() => !tb.isStopped && jF()));
          nf = bb, Qb.e(240).then((() => Qb(36647))).then((Lb => {
            let {
              devTools: Qb
            } = Lb;
            tb.isStopped || Qb.setHost(function(bb) {
              return {
                tools: EH,
                async downloadScene(Lb, Qb) {
                  let {
                    width: Yb,
                    height: Vb,
                    colouring: Hb
                  } = Qb;
                  "screenshot" === Lb && null === Hb ? await (0, oH.e)(bb, Yb, Vb) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Lb, Qb, Yb) => (0, oH.d)(bb, Lb, Qb, Yb),
                snapshotNextFrame: () => (0, oH.i)(bb)
              }
            }(bb))
          }), (bb => {
            console.warn(`${BS} the developer tools didn't load: no captures this session`, bb)
          }));
          const Lb = "webgpu" === Tb && null !== (GL = null === Xb || void 0 === Xb || null === (TL = Xb.adapter) || void 0 === TL ? void 0 : TL.vendor) && void 0 !== GL ? GL : null;
          rm = {
            backend: Tb,
            canvas: Nb,
            element: lb,
            fallbackReason: null !== (kL = null === Xb || void 0 === Xb ? void 0 : Xb.reason) && void 0 !== kL ? kL : null,
            adapterVendor: Lb
          }, FF();
          try {
            (0, gV.v)(Tb, Nb, Lb)
          } catch (Vb) {
            (0, gV.w)(), console.error(`${BS} the quality steps didn't start`, Vb)
          }
        }
        const {
          storagePullBreaks: iL,
          splitPassBreaks: aL
        } = await ib;
        aL && console.warn(`${BS} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const lL = function(bb, Lb, Qb) {
          var Yb;
          const Vb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.reason) && void 0 !== Yb ? Yb : "none";
          return RH.has(Vb) ? {
            messageKey: Lb ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Vb && "override" === (null === bb || void 0 === bb ? void 0 : bb.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: dH.has(Vb) && !Qb ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Xb, (0, SQ.m)(), (0, fQ.f)());
        if ((0, vY.p)("webgpuloss")) {
          var NL, sL;
          const bb = {
            backend: Tb,
            reason: null !== (NL = null === Xb || void 0 === Xb ? void 0 : Xb.reason) && void 0 !== NL ? NL : null,
            source: null !== (sL = null === Xb || void 0 === Xb ? void 0 : Xb.source) && void 0 !== sL ? sL : null,
            storagePullBreaks: iL,
            noWebGpu: lL.messageKey
          };
          (0, VS.e)((Lb => {
            Lb.noteWasmPick(bb)
          }))
        }
        const PL = "webgpu" === Tb;
        if (Ur = (0, AL.f)(PL ? tb : null, PL && null !== (rb = null === (mb = mr) || void 0 === mb ? void 0 : mb.pagePreviews().FG) && void 0 !== rb ? rb : null, lL, VF), tm) return null;
        if (nb.reserveAtJoin((0, XH.o)(null !== ub && void 0 !== ub ? ub : TY.h)), tb.isStopped) return null;
        const gL = function() {
            const bb = (0, ZH.j)();
            return null === bb ? null : new nH(bb)
          }(),
          JL = bb => {
            var Lb, Qb;
            if (Yf = performance.now(), Vf = !1, null !== gL && void 0 !== gL && gL.skips(bb, XF())) requestAnimationFrame(JL);
            else {
              if (null === (Lb = mm) || void 0 === Lb || Lb.animationFrame(bb), null !== fm) try {
                fm.animationFrame(bb)
              } catch (Vb) {
                GF(Vb)
              }
              if (function(bb, Lb) {
                  return Lb && !tm && !rf && IF() && jF() && bb.framePaces(performance.now())
                }(tb, Om)) {
                var Yb;
                if (zm.animationFrame(Yf, "paced", Om), tb.writePendingInput(), (0, cb.f)(bb, xF), wF(!1, bb), null !== fm) try {
                  fm.framePaced()
                } catch (Vb) {
                  GF(Vb)
                }
                return null === (Yb = mm) || void 0 === Yb || Yb.afterAnimationFrame(bb, "paced", Yf), void requestAnimationFrame(JL)
              }
              sF(tb, Om, "budget") && (zm.animationFrame(Yf, tb.lastFrameKind, Om), (0, AQ.j)(tb.lastFrameKind) && jF() && (0, cb.f)(bb, xF), wF(Om && Km, bb), pm.frame(tb.lastFrameKind, Om && jF(), bb), jm.frame(tb.lastFrameKind, Om && jF()), (0, AQ.e)(tb.lastFrameKind) && SQ.N.drew(), cF(tb), nb.afterFrame(), null === (Qb = mm) || void 0 === Qb || Qb.afterAnimationFrame(bb, tb.lastFrameKind, Yf), requestAnimationFrame(JL))
            }
          },
          KL = () => {
            requestAnimationFrame(JL), tb.warmBeforeJoin((0, ZV.c)(null), LY.o.Home)
          };
        ! function(bb, Lb) {
          return function(bb, Lb, Qb) {
            return "after_answer" === Qb && bb && "webgpu" !== Lb
          }(bb, Lb, UL.c.wasm_boot_after_matchmake_v1)
        }(Em, Tb) ? KL(): (0, DL.e)(Qr).then((() => {
          tm || tb.isStopped || KL()
        }));
        return function(bb) {
          if (bb.has("inputLog") && (0, EV.k)((bb => {
              let {
                action: Lb,
                down: Qb,
                press: Yb
              } = bb;
              console.info(`${BV} input ${Lb} ${Qb?"down":"up"} press ${Yb} at ${performance.now().toFixed(1)}`)
            })), bb.has("inputDump")) {
            const bb = [];
            tV = bb, Object.assign(window, {
              bloxdInputDump: () => bb.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Or = function(bb) {
          let Lb = null;
          const Qb = () => {
              null !== Lb && (clearInterval(Lb), Lb = null)
            },
            Yb = () => {
              document.hidden ? Lb ??= setInterval((() => {
                Vw(bb) || Qb()
              }), dS) : Qb()
            };
          return document.addEventListener("visibilitychange", Yb), Yb(), () => {
            Qb(), document.removeEventListener("visibilitychange", Yb)
          }
        }(tb), tb
      }(Lb).then((bb => {
        var Lb;
        (Yb(kr), sr(null !== bb), null !== bb && (xb = performance.now()), lr(bb), null === bb) ? null === (Lb = mr) || void 0 === Lb || Lb.pagePreviews().endSession(null === (0, IL.p)()): vr("booted")
      }), (bb => {
        Yb(kr), sr(!1), lr(null), CF({
          site: CS,
          error: bb,
          header: null
        }, kr)
      }))
    }

    function Um() {
      const bb = ir;
      null !== bb && qm().then((Lb => {
        let {
          pageBuiltInAnimationPack: Qb
        } = Lb;
        Qb().provide(bb)
      }), (bb => {
        console.warn(`${BS} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, bb)
      }))
    }
    const Zm = new class {
      constructor(bb) {
        this.deps = bb, this.latest = 0, this.zA = null
      }
      apply(bb, Lb) {
        return this.load(bb, Lb, 0)
      }
      async load(bb, Lb, Qb) {
        var Yb;
        const Vb = ++this.latest,
          Hb = this.deps.compiler;
        if (void 0 === Lb || null === Lb || "object" !== typeof Lb || 0 === Object.keys(Lb).length || null === Hb) return this.drop(bb), !1;
        if ((null === (Yb = this.zA) || void 0 === Yb ? void 0 : Yb.module) === bb && (0, UQ.de)(this.zA.files, Lb)) return !1;
        try {
          const [Qb, Yb] = await Promise.all([Hb(), this.deps.builtIns()]);
          if (Vb !== this.latest) return !1;
          const Sb = await Qb(Lb, RQ, {
            builtIns: Yb
          });
          if (Vb !== this.latest) return !1;
          const rb = this.call(bb, Sb);
          if (void 0 === rb) throw new vQ("the compiled animations didn't read against the built-in pack");
          return this.zA = {
              module: bb,
              files: Lb
            },
            function(bb) {
              for (let Lb = 0; Lb + 2 < bb.length; Lb += 3) {
                ("error" === bb[Lb] ? console.error : console.warn)(`Animation for the texture pack: ${bb[Lb+1]}: ${bb[Lb+2]}`)
              }
            }(rb), !0
        } catch (rb) {
          var Sb;
          if (Vb !== this.latest) return !1;
          this.drop(bb), 0 === Qb && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", rb);
          const Yb = (null !== (Sb = this.deps.retryAfterMs) && void 0 !== Sb ? Sb : nQ)[Qb];
          return void 0 === Yb || rb instanceof vQ || (0, ZQ.f)(bb) || setTimeout((() => {
            Vb === this.latest && this.load(bb, Lb, Qb + 1)
          }), Yb), !1
        }
      }
      call(bb, Lb) {
        try {
          return bb.Xrb(Lb)
        } catch (Qb) {
          throw (0, ZQ.i)(bb, Qb), Qb
        }
      }
      clear(bb) {
        this.latest++, this.drop(bb)
      }
      drop(bb) {
        const Lb = this.zA;
        if (this.zA = null, (null === Lb || void 0 === Lb ? void 0 : Lb.module) === bb && !(0, ZQ.f)(bb)) try {
          this.call(bb, null)
        } catch {}
      }
    }({
      compiler: cQ.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: bb
        } = await qm();
        return bb().whenSet()
      },
      warn: VF
    });
    async function nm(bb, Lb) {
      let Yb = !1;
      await Rm({
        matchmake: async () => {
          const {
            guestJoinTarget: Vb,
            guestJoinWithPack: Hb
          } = await Qb.e(138).then((() => Qb(58182)));
          return Yb ? Vb(bb, Lb, rF()) : (Yb = !0, Hb(bb, Lb, (Lb => fF(bb, Lb)), rF))
        },
        onFailure: bb => {
          (0, NY.showJoinFailure)(bb, kr)
        },
        rejoin: lA,
        invalidateTrafficCode: NA
      })
    }
    async function Rm(bb) {
      let {
        matchmake: Lb,
        onFailure: Qb,
        rejoin: Vb,
        invalidateTrafficCode: Hb,
        pageReady: Sb,
        signal: rb
      } = bb;
      const fb = () => !0 === (null === rb || void 0 === rb ? void 0 : rb.aborted);
      let mb;
      const Ab = JH.c.rejoinHold();
      sf = null, (0, pY.h)();
      const Fb = (0, JY.S)("wasm", ZF);
      let wb = !1,
        Xb = performance.now();
      try {
        if (!await xr) return {
          kind: "stopped"
        };
        if (fb()) return {
          kind: "Hb"
        };
        um().catch((() => {}));
        let bb = await Lb();
        var Tb, kb;
        if (Xb = performance.now(), !fb()) UF(null !== (Tb = null === (kb = bb.target.session) || void 0 === kb ? void 0 : kb.gameNameWithVariation) && void 0 !== Tb ? Tb : null);
        const Qb = () => performance.now() - bb.matchedAt <= bb.freshMs,
          Yb = bA(bb.target).catch((() => {}));
        Qb() && !fb() && (mb = new VH(bb.target, {
          signal: rb
        }));
        const Hb = performance.now();
        let Ab = () => {};
        fb() || (Ab = function(bb, Lb) {
          jb(), bb || Jb || null !== gb && "ok" !== gb || (Jb = !0, (0, Gb.V)("wasm_boot_wait", performance.now(), `${Pb}:${Lb()}:${(0,ib.l)()}`)), eb++;
          let Qb = !1;
          return () => {
            Qb || (Qb = !0, eb--)
          }
        }(ar, EL.k), null === rb || void 0 === rb || rb.addEventListener("abort", Ab, {
          once: !0
        }));
        const Fb = await Nr;
        if (Ab(), null === rb || void 0 === rb || rb.removeEventListener("abort", Ab), null === Fb) return {
          kind: "stopped"
        };
        var Kb;
        if (function(bb) {
            var Lb, Qb;
            if (ab.d.markGameEngineConstructed(), zb) return;
            zb = !0;
            const Yb = Math.max(bb, null !== (Lb = Nb) && void 0 !== Lb ? Lb : bb);
            (0, lb.i)("ready", Math.max(0, (null !== (Qb = sb) && void 0 !== Qb ? Qb : Yb) - Yb) / 1e3)
          }(Hb), fb() || (null !== sb && null !== xb ? (0, Gb.V)("wasm_core_ready", xb) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), bb.target.session && pr(bb.target.session.gameNameWithVariation)), await Yb, !Qb() && !fb()) null === (Kb = mb) || void 0 === Kb || Kb.rematched(), bb = await Lb(), Xb = performance.now();
        if (fb()) return {
          kind: "Hb"
        };
        const pb = await async function(bb) {
          var Lb, Qb, Yb;
          let {
            signal: Vb,
            rejoin: Hb = null,
            early: Sb,
            pageReady: rb
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Vb && void 0 !== Vb && Vb.aborted) throw new DOMException("the join was left", "AbortError");
          const fb = (mb = Of, Ab = performance.now(), null !== mb && Ab - mb < WV);
          var mb, Ab;
          Of = null;
          const Fb = new AbortController,
            wb = null !== (Lb = null === (Qb = bb.session) || void 0 === Qb ? void 0 : Qb.gameNameWithVariation) && void 0 !== Lb ? Lb : null;
          UF(wb), VA({
            controller: Fb,
            game: wb
          }), Bf = null, null === (Yb = qf) || void 0 === Yb || Yb.abort(), qf = null, yf = !1, Wf = null, Df.clear();
          const Xb = () => {
            (0, RL.j)(Fb, (0, RL.e)(Vb))
          };
          null === Vb || void 0 === Vb || Vb.addEventListener("abort", Xb, {
            once: !0
          });
          try {
            var Tb, kb, ib, ab, lb, Nb, sb;
            const Lb = await Nr;
            if (null === Lb || Lb.isStopped || tm) throw new Error("no core is running to join a game with");
            if (Lb.warmBeforeJoin((0, ZV.c)(null !== (Tb = null === (kb = bb.session) || void 0 === kb ? void 0 : kb.gameNameWithVariation) && void 0 !== Tb ? Tb : null), LY.o.Play), bb.session && null !== Ur) {
              const Lb = await QA(Ur.join(bb.session.gameNameWithVariation), Fb.signal);
              if ((0, vY.p)("webgpuloss")) {
                const Qb = bb.session.gameNameWithVariation,
                  Yb = Ur.couldntRunInJoinedGame();
                (0, VS.e)((bb => bb.noteWasmJoin(Qb, Lb, Yb)))
              }
              if (null !== Lb) throw new AL.d(Lb)
            } else null !== Ur && await QA(Ur.joinWithoutGame(), Fb.signal);
            const [, , , {
              joinRoom: Qb
            }] = await QA(Promise.all([(0, yb.g)(Lb), bA(bb), null === rb || void 0 === rb ? void 0 : rb(), um()]), Fb.signal), Yb = bb.session, Vb = Yb ? {
              ...zA,
              attachSocket: Lb => {
                const Qb = MA(Lb, bb.endpoint);
                var Vb;
                null !== Qb && (Pf = {
                  conn: Qb,
                  info: Yb
                }, null === (Vb = gf) || void 0 === Vb || Vb(Yb.playerDbId));
                return Qb
              }
            } : zA, mb = await Qb(Vb, bb, {
              signal: Fb.signal,
              early: Sb
            }).catch((bb => {
              throw function(bb) {
                if (!(bb instanceof LL.c)) return bb;
                if ("roomError" === bb.stage && null !== Wf) return dm(new LL.c(bb.message, bb.stage, bb.code, Wf), bb);
                const Lb = "closed" === bb.stage && null !== hf ? Df.get(hf.conn) : void 0;
                return void 0 === Lb ? bb : dm(new LL.c(bb.message, bb.stage, Lb.code, null, bb.socketOpened), bb)
              }(bb)
            }));
            if (Nf !== Fb) throw mb.leave(), new DOMException("the join was left", "AbortError");
            AA(mb), null === (ib = Mr) || void 0 === ib || ib.newGame();
            const Ab = function(bb, Lb) {
              var Qb, Yb;
              const {
                session: Vb
              } = bb, Hb = void 0 === Vb ? bb.joinOptions.lobbyName : Vb.lobbyName;
              return {
                endpoint: bb.endpoint,
                game: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.gameNameWithVariation) && void 0 !== Qb ? Qb : bb.roomName,
                lobby: String(null !== Hb && void 0 !== Hb ? Hb : null),
                sessionId: Lb,
                postCookies: null !== (Yb = bb.postCookies) && void 0 !== Yb ? Yb : null
              }
            }(bb, mb.seat.sessionId);
            lf.set(mb, Ab), LH(Ab);
            const wb = performance.now(),
              Xb = {
                conn: mb.conn,
                rejoin: Hb,
                game: null !== (ab = null === (lb = bb.session) || void 0 === lb ? void 0 : lb.gameNameWithVariation) && void 0 !== ab ? ab : "",
                joinedAt: wb,
                rejoinedAt: fb ? wb : null,
                overflow: null
              };
            Jf = Xb,
              function(bb, Lb) {
                tA();
                const Qb = {
                  endpoint: Lb,
                  roomId: bb.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new wY({
                    reconnect: (bb, Lb, Yb) => async function(bb, Lb, Qb, Yb) {
                      const {
                        roomId: Vb,
                        roomToken: Hb
                      } = qA(bb, Lb), Sb = Fr;
                      if (null === Sb || Sb.isStopped || tm) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: rb
                      } = await QA(um(), Qb), fb = {
                        ...zA,
                        attachSocket: Lb => ef !== bb || 0 === bb.heldConn ? (Lb.close(), null) : MA(Lb, bb.endpoint, !0)
                      };
                      return rb(fb, bb.endpoint, Vb, Hb, {
                        signal: Qb,
                        onAttached: Yb
                      })
                    }(Qb, bb, Lb, Yb),
                    releaseSeat: bb => {
                      !async function(bb, Lb) {
                        const {
                          roomId: Qb,
                          roomToken: Yb
                        } = qA(bb, Lb);
                        try {
                          const {
                            leaveHeldSeat: Lb
                          } = await um();
                          await Lb(bb.endpoint, Qb, Yb)
                        } catch (Vb) {
                          console.warn(`${BS} the held seat of a game left while it reconnected couldn't be released`, Vb)
                        }
                      }(Qb, bb)
                    },
                    isLive: () => ef === Qb && null !== Jf && !tm,
                    rU: bb => {
                      Ef = bb, hA()
                    },
                    onReconnected: bb => {
                      ! function(bb) {
                        const Lb = af;
                        if (null !== Lb && Lb !== bb) {
                          const Qb = lf.get(Lb);
                          void 0 !== Qb && lf.set(bb, Qb), gm === Lb && (gm = bb),
                            function(bb, Lb) {
                              sQ === bb && (sQ = Lb)
                            }(Lb, bb), Lb.detach()
                        }
                        AA(bb)
                      }(bb)
                    },
                    onGaveUp: (bb, Lb) => {
                      ! function(bb, Lb, Qb) {
                        var Yb, Vb;
                        console.warn(`${BS} gave up reconnecting (${Qb.reason}, ${Qb.attempts} attempts)`, Qb.lastError), (0, NY.reportReconnectGaveUp)(Qb, kr);
                        const Hb = null !== (Yb = null === (Vb = Jf) || void 0 === Vb ? void 0 : Vb.rejoin) && void 0 !== Yb ? Yb : null;
                        CA(bb, "gaveUp"), wA();
                        const Sb = {
                          code: bb.dropCode,
                          name: null,
                          reason: ZS,
                          canReconnect: !Lb,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        xA(Sb, Lb ? null : Hb, !1, {
                          reasonKey: nS,
                          canPlayAgain: Lb
                        })
                      }(Qb, bb, Lb)
                    }
                  })
                };
                ef = Qb, null !== Kf && Kf.conn === bb.conn && Qb.resume.onInitialInfo(Kf)
              }(mb, bb.endpoint), performance.mark(WH.h), null === (Nb = Fm) || void 0 === Nb || Nb.joined(), null === (sb = wm) || void 0 === sb || sb.joined(), (0, Gb.V)("wasm_joined", wb), Lb.warmBeforeJoin(new Uint32Array, LY.o.Joined), setTimeout((() => {
                af === mb && (0, Gb.z)()
              }), 0), Um(), console.info(`${BS} joined ${bb.roomName} as ${mb.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const xb = Bf;
            Bf = null, null !== xb && TA(Xb, xb.mask, xb.frames);
            const zb = Df.get(mb.conn);
            return Df.clear(), void 0 !== zb && (AA(null), sA(mb.conn, zb.code, zb.reason)), mb
          } finally {
            var xb;
            null === Vb || void 0 === Vb || Vb.removeEventListener("abort", Xb), Nf === Fb && mA(af, null), (null === (xb = hf) || void 0 === xb ? void 0 : xb.join) === Fb && (hf = null)
          }
        }(bb.target, {
          signal: rb,
          rejoin: Vb(bb.target),
          early: mb,
          pageReady: Sb
        });
        return wb = !0, {
          kind: "joined",
          game: pb
        }
      } catch (Mb) {
        if (Mb instanceof DOMException && "AbortError" === Mb.name || fb()) return {
          kind: "Hb"
        };
        if (tm) return {
          kind: "stopped"
        };
        if (yf && (yf = !1, await Hb().catch((bb => {
            console.warn(`${BS} the cached traffic code could not be dropped`, bb)
          }))), null === await Nr) return {
          kind: "stopped"
        };
        if (Mb instanceof AL.d) return Qb(Mb, performance.now() - Xb), {
          kind: "failed",
          error: Mb,
          reloading: !1
        };
        const bb = Mb instanceof LL.c && Mb.code === Yb.d.wasmClientNotAllowed.code,
          Lb = Mb instanceof LL.c && Mb.code === Yb.d.outdatedVersion.code,
          Vb = () => null === af,
          Sb = await Sw({
            site: NY.JOIN_SITE,
            error: Mb,
            outdated: Lb
          }, (() => {
            bb && (0, qL.F)(), Qb(Mb, performance.now() - Xb)
          }), {
            stillWanted: Vb
          });
        return {
          kind: "failed",
          error: Mb,
          reloading: Sb
        }
      } finally {
        var pb;
        wb || Fb.end(), JH.c.releaseHold(Ab);
        const bb = null === (pb = mb) || void 0 === pb ? void 0 : pb.release();
        bb && (0, NY.reportUnusedSeat)(bb, kr)
      }
    }

    function dm(bb, Lb) {
      return bb.stack = Lb.stack, bb
    }

    function bA(bb) {
      return bb.session ? Kr.forJoin(bb.session.gameNameWithVariation) : Promise.resolve()
    }

    function LA(bb, Lb) {
      Kr.ahead(bb, Lb)
    }

    function QA(bb, Lb) {
      return (0, RL.t)(Lb), new Promise(((Qb, Yb) => {
        const Vb = () => {
          Yb((0, RL.e)(Lb))
        };
        Lb.addEventListener("abort", Vb, {
          once: !0
        }), bb.then((bb => {
          Lb.removeEventListener("abort", Vb), Qb(bb)
        }), (bb => {
          Lb.removeEventListener("abort", Vb), Yb(bb)
        }))
      }))
    }

    function YA() {
      VA(null)
    }

    function VA(bb) {
      var Lb, Qb, Yb, Vb;
      (gF(null === bb ? "left" : "replaced"), null === (Lb = wm) || void 0 === Lb || Lb.left(), function() {
        const bb = ef;
        null !== bb && CA(bb, "left")
      }(), null === Pr || Pr.left) || (Pr.left = !0, null === (Vb = (0, yb.e)()) || void 0 === Vb || Vb.socketLeft(), (0, wb.s)({
        websocketUrl: null
      }));
      Nf && (0, RL.j)(Nf, new DOMException("the join was left", "AbortError")), wA(null !== bb), null === (Qb = Ur) || void 0 === Qb || Qb.leave();
      const Hb = af;
      null !== bb && JH.c.setGame(bb.game), mA(null, null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.controller) && void 0 !== Yb ? Yb : null), null === Hb || void 0 === Hb || Hb.leave(), null === bb && (rA = !0, fA()), FA(0), (0, WL.e)()
    }

    function HA() {
      return null !== Fr && 0 !== (Fr.headerWord(tQ.I.LoadSteps) & tQ.U.PlayerBound) && IF() && !pm.isShown()
    }

    function SA() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Lb = performance.now();
      return (0, HY.g)(bb, Lb - tf, Lb - Cf)
    }
    let rA = !1;

    function fA() {
      const bb = Fr;
      !rA || rf || Om || (rA = !1, tm || null === bb || bb.isStopped || bb.releaseLeftGame())
    }

    function mA(bb, Lb) {
      null !== Lb && Lb !== Nf && (Mm = document.hidden), null === bb ? om.end() : null === af && om.join(HA), af = bb, Nf = Lb, Jm.joined(bb), null === af && null === Nf || (rA = !1), null === af && null === Nf && JH.c.setGame(void 0)
    }

    function AA(bb) {
      mA(bb, Nf)
    }

    function FA(bb) {
      const Lb = Fr;
      return null !== Yr && !tm && null !== Lb && !Lb.isStopped && (!!Yr(LL.h, 0, (0, LL.z)(bb)) && (Af = !0, 0 === bb || rf || sF(Lb, !1, "all"), !0))
    }

    function wA() {
      var bb, Lb;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, JY.c)();
      const Qb = null !== (bb = null === (Lb = Jf) || void 0 === Lb ? void 0 : Lb.overflow) && void 0 !== bb ? bb : null;
      Jf = null, null !== Qb && (0, NY.reportEventOverflow)(Qb, kr)
    }

    function XA() {
      null !== af || null !== Nf ? YA() : oA()
    }

    function GA(bb, Lb) {
      console.warn(`${BS} the event buffer refused records in ${Lb} frames (categories ${bb})`), tm || (null !== Jf ? TA(Jf, bb, Lb) : null !== Nf && function(bb, Lb, Qb) {
        var Yb;
        const Vb = function(bb, Lb) {
          return null === bb ? "drop" : bb.activated ? "keep" : 0 !== (Lb & tQ.x.NetSession) ? "fail" : "drop"
        }((null === (Yb = hf) || void 0 === Yb ? void 0 : Yb.join) === bb ? hf : null, Lb);
        "keep" === Vb ? Bf = {
          mask: Lb,
          frames: Qb
        } : "fail" === Vb && (0, RL.j)(bb, new Error("the join's net session was lost to an event overflow"))
      }(Nf, bb, Lb))
    }

    function TA(bb, Lb, Qb) {
      const Yb = bb.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Yb.frames += Qb, Yb.acks++, Yb.mask |= Lb;
      const Vb = function(bb, Lb, Qb) {
        if (0 === (bb & tQ.x.NetSession)) return "none";
        const Yb = null !== Lb.rejoinedAt && Qb - Lb.rejoinedAt < DV;
        return null === Lb.rejoin || Yb ? "fail" : "rejoin"
      }(Lb, bb, performance.now());
      "none" !== Vb && queueMicrotask((() => {
        if (Jf !== bb) return;
        const Lb = "rejoin" === Vb && SA();
        Yb.outcome = Lb ? "rejoined" : "failed", xA(function(bb, Lb) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: bb,
            automaticallyReconnect: Lb,
            requiresRefresh: !1
          }
        }(null !== bb.rejoin, Lb), bb.rejoin, Lb), YA(), Lb && (Of = performance.now())
      }))
    }

    function kA() {
      Em && function(bb, Lb) {
        let {
          mesh: Qb,
          worldgen: Yb,
          modelPool: Vb
        } = bb;
        "landingPage" === Lb ? (null === Qb || void 0 === Qb || Qb.stopWorkers(), null === Yb || void 0 === Yb || Yb.stopWorker(), null === Vb || void 0 === Vb || Vb.stopWorkers()) : ((0, wL.f)(Lb) || "inGame" === Lb) && (null === Qb || void 0 === Qb || Qb.restartWorkers(), null === Vb || void 0 === Vb || Vb.startWorkers())
      }({
        mesh: Mr,
        worldgen: Jr,
        modelPool: Cr
      }, wL.c.get("gameState"))
    }

    function iA(bb) {
      Om = bb, Bm && aA(Bm, bb), fA()
    }

    function aA(bb, Lb) {
      bb.style.visibility = Lb ? "visible" : "hidden"
    }

    function lA(bb) {
      var Lb;
      const Qb = bb.roomName,
        Yb = null !== (Lb = bb.joinOptions.lobbyName) && void 0 !== Lb ? Lb : null;
      return () => {
        nm(Qb, Yb)
      }
    }

    function NA() {
      return Qb.e(138).then((() => Qb(58182))).then((bb => {
        let {
          invalidateGuestTrafficCode: Lb
        } = bb;
        return Lb()
      })).catch((bb => {
        console.warn(`${BS} the cached traffic code could not be dropped`, bb)
      }))
    }

    function sA(bb, Lb, Qb) {
      var Vb, Hb, Sb;
      let rb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (tm) return;
      if ((null === (Vb = Jf) || void 0 === Vb ? void 0 : Vb.conn) !== bb) return void(null !== Nf && Df.set(bb, {
        code: Lb,
        reason: Qb
      }));
      gF("lost");
      const fb = (null === (Hb = gm) || void 0 === Hb ? void 0 : Hb.conn) !== bb,
        {
          rejoin: mb,
          game: Ab,
          joinedAt: Fb
        } = Jf;
      wA(), tA();
      const wb = (0, bL.f)(Lb, (0, nV.g)(bb));
      if (console.info(`${BS} the game's connection closed with code ${Lb} (${null!==(Sb=wb.name)&&void 0!==Sb?Sb:"unrecognised"})`), Lb === Yb.d.gameOrPluginKick.code || rb || (0, NY.reportDisconnect)(wb, kr, {
          closeReason: Qb,
          sinceJoinedMs: performance.now() - Fb,
          game: Ab
        }), wb.requiresRefresh) {
        const bb = "outdatedVersion" === wb.name,
          Qb = new Error(`the game's connection closed with code ${Lb}`),
          Yb = () => null === Jf && null === Nf;
        return void Sw({
          site: NY.JOIN_SITE,
          error: Qb,
          outdated: bb
        }, (() => {
          Yb() && xA(wb, null, !1)
        }), {
          stillWanted: Yb
        })
      }
      const Xb = wb.canReconnect ? mb : null,
        Gb = null !== Xb && (wb.automaticallyReconnect || fb && Mm && "inactivity" === wb.name) && SA(Lb);
      xA(wb, Xb, Gb)
    }

    function xA(bb, Lb, Qb) {
      var Vb;
      let Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (hm) return;
      JH.c.unwantedLeave(Qb && null !== Lb && 0 === uf.size), null === (Vb = qf) || void 0 === Vb || Vb.abort();
      const Sb = new AbortController;
      qf = Sb;
      const rb = null === Lb ? null : () => {
        Sb.signal.aborted || (Sb.abort(), Lb())
      };
      if (Qb && null !== rb) {
        const Lb = bb.code === Yb.d.roomOutOfMemory.code;
        tf = performance.now(), Lb && (Cf = tf);
        const Qb = new zQ.d(HY.c, (() => {
          tf = performance.now(), Lb && (Cf = tf), rb()
        }));
        Sb.signal.addEventListener("abort", (() => {
          Qb.stop()
        }))
      }
      const fb = {
        code: bb.code,
        name: bb.name,
        reason: bb.reason,
        reasonKey: Hb.reasonKey,
        reconnect: rb,
        reconnecting: Qb,
        requiresRefresh: bb.requiresRefresh,
        canPlayAgain: Hb.canPlayAgain
      };
      if (uf.size > 0)
        for (const Yb of [...uf]) try {
          Yb(fb)
        } catch (mb) {
          console.error(`${BS} an unwanted-leave listener threw`, mb)
        } else eL((0, zL.e)(bb, null !== rb, Qb), Sb.signal).then((Lb => {
          Lb && (null !== rb ? rb() : bb.requiresRefresh && (0, FL.h)())
        }))
    }
    const zA = {
      attachSocket: bb => MA(bb),
      onConnection: bb => (Uf.add(bb), () => {
        Uf.delete(bb)
      }),
      sendRaw: (bb, Lb) => {
        const Qb = Pr;
        return null !== Qb && Qb.conn === bb && BF(Qb, Lb)
      },
      leaveRoom: FA,
      closeSocket: bb => {
        var Lb;
        (null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.conn) === bb && oA()
      },
      flushNet: jA
    };

    function PA(bb) {
      var Lb;
      let {
        aux: Qb,
        payload: Yb
      } = bb;
      null === (Lb = Fr) || void 0 === Lb || Lb.queueOptions(Qb, Yb)
    }

    function gA(bb, Lb) {
      PA(function(bb, Lb) {
        return cH = bb ? {
          preventMovement: Lb
        } : null, bb ? yH(Lb) : {
          aux: hQ.dc.AdEnd,
          payload: uH
        }
      }(bb, Lb))
    }

    function JA(bb) {
      var Lb;
      Gf = bb, null === (Lb = Fr) || void 0 === Lb || Lb.setUiPrefs(bb)
    }

    function eA(bb, Lb) {
      Tr.setMaster(bb, Lb)
    }

    function KA(bb) {
      var Lb;
      Tf = bb, null === (Lb = Fr) || void 0 === Lb || Lb.setEnvPrefs(bb)
    }

    function pA(bb) {
      var Lb;
      kf = bb, null === (Lb = Fr) || void 0 === Lb || Lb.setLookPrefs(bb)
    }

    function MA(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(bb.url).origin,
        Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (bb.readyState === WebSocket.CLOSING || bb.readyState === WebSocket.CLOSED) return console.warn(`${BS} a closing or closed socket can't be attached`), null;
      const Vb = Fr;
      if (!Vb || Vb.isStopped) return console.warn(`${BS} no core is running to attach a socket to`), bb.close(), null;
      if (null === (0, yb.e)()) return console.warn(`${BS} the game has not started to attach a socket to`), bb.close(), null;
      if (dr > hQ.t) return console.warn(`${BS} this core has attached all the sockets it can; reload to play on`), bb.close(), null;
      if (Af && !rf && (sF(Vb, !1, "all"), Vb.isStopped || tm)) return bb.close(), null;
      oA();
      const Hb = dr++;
      if (!WA(Vb, "open", Hb, Yb ? hQ.cc.Resume : 0)) return bb.close(), null;
      Yb || yL.b.reset(), hf = null === Nf ? null : {
        join: Nf,
        conn: Hb,
        activated: !1
      }, bb.binaryType = "arraybuffer";
      const Sb = new XY.c((() => {
          ! function(bb, Lb) {
            if (Pr !== Lb || bb.isStopped || null === OA(Lb, DS)) return;
            Lb.detach(), Pr = null, EA(bb, Lb, DS, "", !0), Lb.ws.close()
          }(Vb, rb)
        })),
        rb = {
          ws: bb,
          conn: Hb,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Yb,
          token: null,
          detach: () => {
            Sb.dispose(), bb.removeEventListener("message", fb), bb.removeEventListener("open", mb), bb.removeEventListener("close", Ab)
          }
        },
        fb = bb => {
          if (bb.data instanceof ArrayBuffer) {
            var Lb;
            const Qb = new Uint8Array(bb.data);
            Sb.heard(), rb.token = null !== (Lb = (0, GY.e)(Qb)) && void 0 !== Lb ? Lb : rb.token,
              function(bb, Lb, Qb) {
                RF(bb, (() => {
                  bb.rings.net.writeFrame(Lb, Qb) || bb.crash(LY.u, `a socket frame of ${Qb.byteLength} bytes did not fit the net-in ring`)
                }));
                const Yb = bb.rings.net.cursor >= WS;
                !Yw() && (Yb || bb.netWrittenSinceFrame >= yS) && sF(bb, !1, document.hidden ? "all" : "budget");
                Hw(bb)
              }(Vb, Hb, Qb)
          }
        },
        mb = () => {
          Yb || (0, Gb.V)("wasm_socket_open", performance.now());
          for (const Lb of rb.pending.splice(0)) bb.send(Lb);
          rb.pendingBytes = 0
        },
        Ab = bb => {
          if (Pr === rb && Vb.rings.net.cursor > 0 && sF(Vb, !1, "all"), Pr === rb) {
            if (rb.detach(), Pr = null, EA(Vb, rb, bb.code, bb.reason) || IA(Vb, rb)) return;
            WA(Vb, "close", Hb), BA(Hb, rb.left), sA(Hb, bb.code, bb.reason)
          }
        };
      return bb.addEventListener("message", fb), bb.addEventListener("open", mb), bb.addEventListener("close", Ab), Pr = rb, null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.socketAttached(Hb), (0, wb.s)({
        websocketUrl: Qb
      }), Hb
    }

    function oA() {
      const bb = Pr;
      if (!bb) return;
      const Lb = Fr,
        Qb = bb.resume;
      Qb && (jA(), Pr !== bb) || (Pr = null, bb.detach(), bb.ws.close(), null !== Lb && (IA(Lb, bb) || Qb && EA(Lb, bb, US)) || (null !== Lb && WA(Lb, "close", bb.conn), BA(bb.conn, bb.left)))
    }

    function jA() {
      const bb = Fr;
      null !== bb && !bb.isStopped && !tm && !rf && bb.rings.net.cursor > 0 && sF(bb, !1, "all")
    }

    function IA(bb, Lb) {
      var Qb;
      if (!Lb.resume) return !1;
      const Yb = ef;
      return null !== Yb && null !== Lb.token && "" !== Lb.token && (Yb.pendingHold = {
        conn: Lb.conn,
        token: `${Yb.roomId}:${Lb.token}`
      }), WA(bb, "close", Lb.conn), null === (Qb = (0, yb.e)()) || void 0 === Qb || Qb.socketDetached(Lb.conn), !0
    }

    function EA(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Hb = OA(Lb, Qb);
      if (null === Hb) return !1;
      const {
        zA: Sb,
        token: rb,
        game: fb,
        joinedAt: mb
      } = Hb;
      if (!WA(bb, "close", Lb.conn, hQ.w.Held)) return !0;
      console.warn(`${BS} the game's connection ${Vb?"went silent":`dropped with code ${Qb}`}, holding it`);
      const Ab = {
        closeReason: Yb,
        sinceJoinedMs: performance.now() - mb,
        game: fb
      };
      return (0, NY.reportDisconnect)((0, bL.f)(Qb), kr, Ab, Vb ? "silent" : void 0), Sb.heldConn = Lb.conn, Sb.dropCode = Qb, Sb.pendingHold = {
        conn: Lb.conn,
        token: `${Sb.roomId}:${rb}`
      }, rf || sF(bb, !1, "all"), !0
    }

    function OA(bb, Lb) {
      const Qb = ef,
        Vb = Jf,
        Hb = bb.token;
      return null === Qb || null === Vb || tm || bb.left || Vb.conn !== bb.conn || null === Hb || "" === Hb ? null : (0, Yb.g)(Lb) && Qb.resume.canHoldSeat() ? {
        zA: Qb,
        token: Hb,
        game: Vb.game,
        joinedAt: Vb.joinedAt
      } : null
    }

    function BA(bb, Lb) {
      var Qb;
      null === (Qb = (0, yb.e)()) || void 0 === Qb || Qb.closeGame(bb), (0, qH.d)().close(bb), Lb || (0, wb.s)({
        websocketUrl: null
      })
    }

    function hA() {
      const bb = Ef;
      if (null === bb) return;
      const Lb = (0, yb.e)();
      tm || null === Lb || Lb.rU(bb) ? Ef = null : performance.now() - Ff.pause >= RS && (Ff.pause = performance.now(), console.warn(`${BS} the cmd ring had no room for SetPaused(${bb}): written before the next frame`))
    }

    function tA() {
      const bb = ef;
      ef = null, null === bb || void 0 === bb || bb.resume.dispose()
    }

    function CA(bb, Lb) {
      var Qb, Yb;
      const {
        heldConn: Vb
      } = bb, Hb = bb.resume.resumingConn;
      bb.heldConn = 0, bb.pendingHold = null, ef === bb && (ef = null), "left" === Lb ? bb.resume.leave() : bb.resume.dispose(), 0 === If || (null === (Qb = Pr) || void 0 === Qb ? void 0 : Qb.conn) !== If || "left" === Lb && (null === (Yb = af) || void 0 === Yb ? void 0 : Yb.conn) === If || yA(If), "gaveUp" === Lb && 0 !== Hb && yA(Hb), 0 !== Vb && "refused" !== Lb && (console.info(`${BS} the game held through its drop ${"left"===Lb?"was left":"is given up"}`), null === Fr || Fr.isStopped || WA(Fr, "close", Vb), BA(Vb, !1))
    }

    function qA(bb, Lb) {
      const Qb = Lb.indexOf(":");
      return {
        roomId: Qb < 0 ? bb.roomId : Lb.slice(0, Qb),
        roomToken: Lb.slice(Qb + 1)
      }
    }

    function uA(bb) {
      (0, kQ.logClientMeasurement)("join_preload", bb, {
        client: "wasm"
      })
    }

    function cA(bb) {
      var Lb;
      Kf = bb;
      const Qb = bb.replayOffer && jf !== bb.conn;
      of = Qb ? bb.conn : 0, pf = Qb || Mf.has(bb.conn) ? 0 : bb.conn, Ib.admitted(), bb.conn === If && (If = 0);
      const Yb = ef;
      null !== Yb && (null === (Lb = Jf) || void 0 === Lb ? void 0 : Lb.conn) === bb.conn && Yb.resume.onInitialInfo(bb)
    }

    function yA(bb) {
      var Lb;
      const Qb = Pr;
      (null === Qb || void 0 === Qb ? void 0 : Qb.conn) === bb && (Qb.left = !0, null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.socketLeft(), (0, wb.s)({
        websocketUrl: null
      }), FA(bb) ? setTimeout((() => {
        Pr === Qb && oA()
      }), LL.g) : oA())
    }

    function WA(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vb = !1;
      return RF(bb, (() => {
        const {
          net: Hb
        } = bb.rings;
        Vb = "open" === Lb ? Hb.writeOpen(Qb, Yb) : Hb.writeClose(Qb, Yb), Vb || bb.crash(LY.u, `a socket ${Lb} did not fit the net-in ring`)
      })), Vb
    }

    function DA(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Vb = "noContext" === Lb ? "noContext" : "blockedAfterLoss" === Lb ? "graphicsLost" : bb;
      (0, NY.showUnsupported)(Vb, "unsupported", Qb, {
        ...Yb,
        decline: Lb
      })
    }
    const UA = 1500;

    function ZA(bb) {
      return (0, dQ.k)(bb) && (0, dQ.m)(bb)
    }
    const nA = "wasmNoContextWaited";

    function vA(bb, Lb) {
      const Qb = (0, dQ.m)(bb),
        Yb = Qb ? (0, dQ.qb)() : "",
        Vb = Lb || (0, dQ.hb)(Yb) ? "blockedAfterLoss" : Qb ? "noContext" : "unsupported",
        Hb = `No WebGPU or WebGL2, and WebGL1 lacks ${bb.missing.join(", ")}`;
      return {
        decline: Vb,
        detail: "" === Yb ? Hb : `${Hb}; ${Yb}`,
        details: {
          missing: bb.missing.join(",")
        },
        retries: "unsupported" !== Vb && Em
      }
    }

    function RA(bb) {
      console.warn(`${BS} ${bb}: reloading once more onto the wasm client`), (0, OH.p)(), (0, NY.flushCrashReports)(FL.b).then(FL.h, FL.h)
    }

    function dA() {
      return Em && "address" !== qL.x.reason
    }

    function bF(bb, Lb, Qb, Yb) {
      return bm(bb, Lb, Qb, Yb)
    }

    function LF() {
      null === Ym || null === Fr || Fr.isStopped || tm || null !== ur || null === Yr || (ur = Ym(Yr, VF, HF().follow))
    }

    function QF() {
      var bb, Lb, Qb;
      return null !== (bb = null === (Lb = Xr) || void 0 === Lb || null === (Qb = Lb.textures) || void 0 === Qb ? void 0 : Qb.files()) && void 0 !== bb ? bb : null
    }

    function YF(bb) {
      HF().follow((Lb => {
        null !== Lb && Promise.all([Promise.all([Qb.e(259), Qb.e(59)]).then((() => Qb(58235))), (0, OH.L)()]).then((bb => {
          let [{
            followPagePackFiles: Qb
          }, Yb] = bb;
          const Vb = null === Yb || (0, dQ.k)(Yb) ? "webgl" : Yb.backend;
          Qb(Lb, gH.f, Vb, (bb => {
            gH.f.setPageFiles(bb)
          }), VF)
        }), (Lb => {
          console.warn(`${BS} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Lb), bb()
        }))
      }))
    }

    function VF(bb, Lb) {
      console.warn(`${BS} ${bb}`, Lb)
    }

    function HF() {
      return wr ??= new LS({
        load: bb => Promise.all([Qb.e(259), Qb.e(75)]).then((() => Qb(58242))).then((Lb => {
          let {
            startPageTexturePackFeed: Qb
          } = Lb;
          return Qb(VF, bb)
        })),
        store: XQ.f,
        FF: bb => {
          Nr.then((() => {
            (0, NY.reportTexturePackFeedLoadFailure)(bb, kr)
          }))
        }
      }), wr
    }
    const SF = bb => HF().follow(bb);

    function rF() {
      return HF().loaded()
    }
    const fF = function(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Vb = 0;
        return async function(Hb, Sb) {
          let rb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const fb = ++Vb,
            mb = Yb() + Lb,
            Ab = await
          function(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Yb => {
              const Vb = setTimeout((() => {
                Yb(null), bb.then((bb => {
                  null !== bb && (bb.joinedWithout(), Qb(bb))
                }))
              }), Lb);
              bb.then((bb => {
                clearTimeout(Vb), Yb(bb)
              }))
            }))
          }(bb(Hb), Lb, (bb => {
            fb === Vb && rb() && Sb(bb, Yb() + Lb).catch((bb => {
              Qb("the texture pack step after the join failed", bb)
            }))
          }));
          return null === Ab ? null : Sb(Ab, mb)
        }
      }((bb => (0, ML.l)(bb) ? HF().request() : HF().forJoin()), bS.e, VF),
      mF = function(bb, Lb) {
        let Qb = !1;
        return {
          setGamePackConfirm: bb => {
            Qb = null !== bb, Lb(bb)
          },
          packStep: (Lb, Yb, Vb) => bb(Lb, Yb, (() => Qb && Vb()))
        }
      }(fF, (bb => {
        HF().setGamePackConfirm(bb)
      }));

    function AF(bb) {
      mF.setGamePackConfirm(bb)
    }

    function FF() {
      if (tm || null !== fm || null === Vm || null === rm) return;
      const {
        backend: bb,
        canvas: Lb,
        fallbackReason: Qb,
        adapterVendor: Yb
      } = rm, Vb = Vm;
      Vm = null;
      try {
        fm = Vb({
          backend: bb,
          canvas: Lb,
          fallbackReason: Qb,
          adapterVendor: Yb,
          joinedGame: () => tm ? null : af,
          canSend: () => !tm && null !== af && af.conn === pf,
          inGame: XF,
          shaderPackReach: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Ur) || void 0 === Lb ? void 0 : Lb.reachInJoinedGame()) && void 0 !== bb ? bb : null
          },
          jT: () => cr,
          msaa: () => Sm > 1,
          writeCmd: (bb, Lb, Qb) => null !== Yr && Yr(bb, Lb, Qb),
          takeFailedMeshJobs: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Mr) || void 0 === Lb ? void 0 : Lb.takeFailedMeshJobs()) && void 0 !== bb ? bb : 0
          },
          readLoadCounts: bb => {
            var Lb, Qb;
            return null !== (Lb = null === (Qb = Fr) || void 0 === Qb ? void 0 : Qb.readLoadCounts(bb)) && void 0 !== Lb && Lb
          },
          mainStalled: (bb, Lb, Qb, Yb) => {
            (0, NY.reportMainStall)(bb, Lb, Qb, Yb, kr)
          },
          RD: bb => {
            var Lb, Qb, Yb;
            return null !== (Lb = null === (Qb = Rf) || void 0 === Qb || null === (Yb = Qb.RD) || void 0 === Yb ? void 0 : Yb.call(Qb, bb)) && void 0 !== Lb ? Lb : -1
          }
        })
      } catch (Hb) {
        console.error(`${BS} the frame telemetry didn't start`, Hb)
      }
    }

    function wF(bb, Lb) {
      try {
        var Qb, Yb, Vb;
        const Hb = Zf && null !== (Qb = null === (Yb = Fr) || void 0 === Yb || null === (Vb = Yb.lastHeader) || void 0 === Vb ? void 0 : Vb.renderPending) && void 0 !== Qb ? Qb : 0;
        (0, gV.h)(Lb, bb, XF() && !(null !== cH), Hb)
      } catch (Hb) {
        (0, gV.w)(), console.error(`${BS} the quality steps stopped`, Hb)
      }
    }

    function XF() {
      return null !== af && gm === af && !tm
    }

    function GF(bb) {
      const Lb = fm;
      fm = null;
      try {
        null === Lb || void 0 === Lb || Lb.stop()
      } catch {}
      console.error(`${BS} the frame telemetry threw: it stops`, bb)
    }

    function TF(bb) {
      var Lb, Qb, Yb, Vb;
      if ((0, qH.d)().fire(bb), "message" === bb.type) {
        if (ff++, bb.Nm === hQ.Pc.ERROR && null !== Nf) {
          var Hb;
          const {
            text: Lb,
            dropsCache: Qb
          } = (0, bL.l)((new TextDecoder).decode(bb.payload));
          yf ||= Qb, (null === (Hb = hf) || void 0 === Hb ? void 0 : Hb.conn) === bb.conn && (Wf = Lb)
        } else if (bb.Nm === tQ.$b.ResumeComplete) {
          var Sb;
          jf = bb.conn, bb.conn === of && (of = 0, pf = Mf.has(bb.conn) ? 0 : bb.conn), null === (Sb = ef) || void 0 === Sb || Sb.resume.onResumeComplete(bb.conn)
        }
        return
      }
      bb.phase === hQ.A.Left ? mf = bb.conn : bb.phase === hQ.A.Activated && (null === (Lb = hf) || void 0 === Lb ? void 0 : Lb.conn) === bb.conn ? hf.activated = !0 : bb.phase === hQ.A.Resumed ? function(bb) {
        var Lb, Qb;
        If = bb;
        const Yb = ef;
        if (null === Yb || 0 === Yb.heldConn || (null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.conn) !== bb || !Pr.resume || null === Jf) return;
        console.info(`${BS} the game resumed on conn ${bb}, waiting for its InitialInfo`);
        const Vb = Yb.heldConn;
        Yb.heldConn = 0, Pr.resume = !1, Jf.conn = bb, (null === (Qb = Pf) || void 0 === Qb ? void 0 : Qb.conn) === Vb && (Pf = {
          conn: bb,
          info: Pf.info
        }), yL.b.apply({
          shopInfo: null,
          _shopVersion: oL.b
        })
      }(bb.conn) : bb.phase === hQ.A.Held ? function(bb) {
        var Lb;
        const Qb = ef,
          Yb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.pendingHold) && void 0 !== Lb ? Lb : null;
        if (null !== Qb && null !== Yb && Yb.conn === bb) return Qb.pendingHold = null, Qb.heldConn = bb, If = 0, console.warn(`${BS} the core holds the game, reconnecting`), void Qb.resume.onDropped(Yb.token);
        if (bb === If) {
          If = 0;
          const Lb = Fr;
          null === Lb || Lb.isStopped || (console.info(`${BS} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), WA(Lb, "close", bb))
        }
      }(bb.conn) : bb.phase === hQ.A.Closed && (null === (Qb = ef) || void 0 === Qb || null === (Yb = Qb.pendingHold) || void 0 === Yb ? void 0 : Yb.conn) === bb.conn && (ef.heldConn === bb.conn ? function(bb) {
        const Lb = bb.heldConn,
          Qb = bb.dropCode;
        CA(bb, "refused"), console.info(`${BS} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          BA(Lb, !1), sA(Lb, Qb, "", !0)
        }))
      }(ef) : ef.pendingHold = null), bb.phase !== hQ.A.Held && bb.phase !== hQ.A.Left && bb.phase !== hQ.A.Closed || (Mf.add(bb.conn), bb.conn === pf && (pf = 0));
      const rb = Object.keys(hQ.A).find((Lb => hQ.A[Lb] === bb.phase)),
        fb = 0 === bb.code ? "" : ` (code ${bb.code})`;
      console.info(`${BS} conn ${bb.conn}: ${null!==rb&&void 0!==rb?rb:bb.phase}${fb}, ${ff} raw messages so far`), (null === (Vb = af) || void 0 === Vb ? void 0 : Vb.conn) !== bb.conn || bb.phase !== hQ.A.Left && bb.phase !== hQ.A.Closed || AA(null), zf !== bb.conn || bb.phase !== hQ.A.Left && bb.phase !== hQ.A.Closed || (zf = null, null === af && null === Nf && JH.c.setGame(void 0));
      for (const Ab of [...Uf]) try {
        Ab(bb.conn, bb.phase, bb.code)
      } catch (mb) {
        (0, CQ.l)(mb, `${BS} a connection listener threw`)
      }
    }
    const kF = 9e4,
      iF = 1e3;

    function aF() {
      (0, OH.p)(), Im.forget(), null === af && null === Nf || (0, EY.f)(), queueMicrotask((() => {
        try {
          tF()
        } catch (bb) {
          console.warn(`${BS} stopping before the reload threw`, bb)
        }(0, NY.flushCrashReports)(FL.b).then(FL.h, FL.h)
      }))
    }

    function lF() {
      const bb = Fr;
      null === bb || bb.isStopped || null === Pr || rf || !bb.hasPendingCommands() || sF(bb, !1, "budget")
    }

    function NF(bb) {
      var Lb;
      const Qb = af;
      bb.persisted || null === Qb || (null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.conn) !== Qb.conn || Pr.left || Qb.leave()
    }

    function sF(bb, Lb, Yb) {
      let Vb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Hb = rf;
      rf = !0;
      try {
        const Hb = bb.rings.net.cursor >= WS;
        Hb && "all" !== Yb && !document.hidden && uF("backlog", `a shown tab's net-in is ${bb.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(bb, Lb, Yb, Vb) {
          var Hb, Sb, rb, fb, mb;
          if (tm) return !1;
          if (RF(bb, zF), tm || bb.isStopped) return !1;
          EF() && vr("modelsIn");
          hA(), bf = performance.now(), mf = null, Af = !1, (0, cb.N)(), null === (Hb = Br) || void 0 === Hb || Hb.beforeFrame(), CV(bf, bb), (0, cb.E)(bf, PF), Sf = !0;
          const Ab = Lb && IF();
          let Fb;
          try {
            Fb = bb.frame(bf, Ab, Yb)
          } finally {
            Sf = !1
          }
          if (!Fb) return !1;
          Hm.observe(null !== (Sb = null === (rb = bb.lastHeader) || void 0 === rb ? void 0 : rb.chunksCancelled) && void 0 !== Sb ? Sb : 0);
          const wb = bb.lastFrameKind,
            Xb = (0, AQ.e)(wb);
          (function(bb) {
            null !== AS && AS.afterFrame(performance.now(), bb)
          })(Xb), null === (fb = Am) || void 0 === fb || fb.frame(bb, bf, wb), null === (mb = Fm) || void 0 === mb || mb.frame(bb, bf), Lb && (Km = Xb);
          Xb && ((0, VQ.c)(bf), zm.frame(bf), om.end());
          if (null !== fm) try {
            fm.frameRan(bb, bf, performance.now(), wb)
          } catch (ib) {
            GF(ib)
          }
          "drawn" === wb && jF() && function() {
            for (const bb of [...IH]) bb()
          }();
          bb.forEachNetOut(OF);
          const Tb = Pr;
          null !== mf && (null === Tb || void 0 === Tb ? void 0 : Tb.conn) === mf && BF(Tb, LL.l);
          oF(bb), Jm.watching && function(bb) {
            const Lb = Jm.frame(gm, bb.headerWord(tQ.I.LoadSteps));
            if (null === Lb) return;
            setTimeout((() => {
              af === Lb && gm !== Lb && (0, Gb.F)()
            }), 0)
          }(bb);
          (function(bb) {
            const Lb = 0 !== (bb.headerWord(tQ.I.LoadSteps) & tQ.U.JoinPreload);
            Lb !== xf && (xf = Lb, (0, NY.setCrashAdPreload)(Lb), (0, JY.L)())
          })(bb), Lb && (! function(bb) {
            var Lb, Yb, Vb, Hb, Sb;
            if (null === af || !IF()) return;
            const rb = bb.headerWord(tQ.I.LoadSteps);
            null === xm || gm === af && !xm.frame(bf, 0 !== (rb & tQ.V.TerrainDrawn)) || (xm = null);
            if (0 === (rb & tQ.U.PlayerBound)) return;
            const fb = bb.lastHeader,
              mb = !Zf || 0 === (null === fb || void 0 === fb ? void 0 : fb.renderPending);
            !km && mb && (km = !0, performance.mark(cS));
            if (gm === af) return;
            const Ab = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.firstView) && void 0 !== Lb ? Lb : hQ.T.NotYet;
            if (Zf && Ab === hQ.T.NotYet) return;
            if (Tm && (!0 !== (null === (Yb = (0, yb.e)()) || void 0 === Yb ? void 0 : Yb.isSessionLive) || !mb)) return;
            var Fb;
            gm = af, om.shown(), Zf && null !== Jf && (0, ZV.e)(Jf.game, null !== (Fb = bb.firstViewTerrainCodes()) && void 0 !== Fb ? Fb : []);
            const wb = af;
            if (setTimeout((() => {
                af === wb && (0, Gb.C)()
              }), 0), null === (Vb = Ur) || void 0 === Vb || Vb.playable(), function() {
                clearTimeout(zr), zr = setTimeout((() => {
                  XF() && Lw((bb => {
                    let {
                      prefetchWorldgenWorker: Lb
                    } = bb;
                    Lb()
                  }))
                }), Lr)
              }(), xQ(wb, Qw), Tm) return;
            Tm = !0, zm.shown(), performance.mark(WH.d), null === (Hb = Fm) || void 0 === Hb || Hb.view(), (0, vY.p)("render") && Promise.all([Qb.e(100), Qb.e(63)]).then((() => Qb(6638))).then((bb => {
              let {
                renderDebugPlayable: Lb
              } = bb;
              Lb()
            }), (bb => {
              console.warn("The render debug topic didn't load", bb)
            }));
            const Xb = Math.round(performance.now()),
              Tb = bb.readViewQueuedPrograms();
            null !== Tb && (0, Gb.V)("wasm_view_links", Xb, (0, kb.Bb)(Tb));
            const ib = null === sm || null === lm ? 0 : Math.max(0, lm - sm),
              ab = null === sm ? null : Math.max(0, Xb - sm),
              lb = Zf ? bb.readFirstViewWait(ib, null !== ab && void 0 !== ab ? ab : 0) : null;
            null !== lb && (0, Gb.T)(lb);
            let Nb = null;
            if (Zf && Ab !== hQ.T.Drawn) {
              const Lb = Ab === hQ.T.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Qb
                } = KF(bb);
              if (console.warn(`${BS} playable at ${Xb} ms on the first view's ${Lb} backstop, ${Qb}: it wasn't drawn whole in time`), Nb = {
                  backstop: Lb,
                  cause: Qb
                }, (0, Gb.V)("wasm_view_backstop", Xb, `${Lb}:${Qb}`), "long" === Lb) {
                var sb, xb;
                const Lb = null !== (sb = null === (xb = Jf) || void 0 === xb ? void 0 : xb.game) && void 0 !== sb ? sb : "";
                xm = new OY.b((() => {
                  const {
                    cause: Qb,
                    census: Yb
                  } = KF(bb);
                  (0, NY.reportFirstViewNoTerrain)(Lb, Qb, Yb, kr), (0, CL.w)("noTerrain")
                }))
              }
            } else console.info(`${BS} playable at ${Xb} ms${Zf?"":" (no renderer)"}`);
            null === (Sb = Am) || void 0 === Sb || Sb.playable({
              at: Xb,
              sinceBoundMs: ab,
              rendererBound: Zf,
              shownBy: Nb
            }), setTimeout(Qm, 0), (0, ZL.f)().catch((bb => {
              console.error(`${BS} item sprites didn't load, so item particles show the missing texture`, bb)
            })), kH.e.warm()
          }(bb), Xb && null !== af && 0 !== (bb.headerWord(tQ.I.LoadSteps) & tQ.V.MeshLanded) && (em = af), (0, iH.e)(null !== af && em === af && gm !== af), (0, iH.h)(null !== af));
          (0, LY.R)(bb, {
            worldgen: Jr,
            mesh: Mr
          }),
          function(bb) {
            bb.forEachEvent(uV);
            for (const Lb of qV) try {
              (0, EV.e)(Lb)
            } catch (ib) {
              if ((0, CQ.e)(ib)) {
                bb.crashOn(LY.l, ib);
                break
              }
              console.error(`${BV} an input action listener threw`, ib)
            }
            qV.length = 0
          }(bb), Vb && (0, mQ.b)();
          return !bb.isStopped
        }(bb, Lb, "all" === Yb || Hb, Vb)
      } finally {
        rf = Hb, Hb || (Qf = performance.now(), fA())
      }
    }

    function xF(bb) {
      console.error(`${BS} a frame-start listener threw`, bb)
    }

    function zF() {
      var bb, Lb, Qb, Yb;
      null === (bb = tr) || void 0 === bb || bb.drain(Yr, Vr), null === (Lb = yr) || void 0 === Lb || Lb.drain(Yr), null === (Qb = Wr) || void 0 === Qb || Qb.drain(performance.now()), Lm(Yr), null === (Yb = ur) || void 0 === Yb || Yb.drain()
    }

    function PF(bb) {
      console.error(`${BS} a before-frame listener threw`, bb)
    }

    function gF(bb) {
      var Lb, Qb;
      const Yb = Fr;
      if (null === Yb) return;
      if (Yb.isStopped || tm || (0, OH.e)()) return void zm.shown();
      const Vb = zm.end(bb, performance.now());
      if (null === Vb) return;
      const {
        cause: Hb,
        census: Sb,
        loadSteps: rb
      } = KF(Yb), fb = {
        cause: Hb,
        bound: 0 !== (rb & tQ.U.PlayerBound),
        preload: 0 !== (rb & tQ.U.JoinPreload),
        startupLoaded: IF(),
        renderPending: null !== (Lb = null === (Qb = Yb.lastHeader) || void 0 === Qb ? void 0 : Qb.renderPending) && void 0 !== Lb ? Lb : 0,
        wait: Yb.readFirstViewWait(0, 0),
        canvasEmpty: null !== rm && (0, BY.e)(rm.element, rm.canvas)
      };
      fb.bound && null === fb.wait && console.warn(`${BS} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, NY.reportFirstViewUnshown)(Pm, Vb, fb, Sb, kr), "hidden" !== bb && "pagehide" !== bb || (0, NY.flushCrashReports)(FL.b)
    }

    function JF() {
      document.hidden ? (Mm = !0, gF("hidden")) : zm.pageShown(performance.now())
    }

    function eF() {
      gF(document.hidden ? "hidden" : "pagehide")
    }

    function KF(bb) {
      const Lb = (0, yb.e)(),
        Qb = (0, yb.n)(),
        Yb = null === Lb || null === Qb ? null : Qb.readDrawCensus(Lb.api),
        Vb = bb.headerWord(tQ.I.LoadSteps);
      return {
        cause: (0, OY.j)(Vb, Yb),
        census: Yb,
        loadSteps: Vb
      }
    }
    const pF = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function MF(bb) {
      return Object.entries(pF).filter((Lb => {
        let [Qb] = Lb;
        return 0 !== (bb & tQ.V[Qb])
      })).map((bb => {
        let [, Lb] = bb;
        return Lb
      }))
    }

    function oF(bb) {
      var Lb;
      if (Tm) return void
      function(bb) {
        var Lb;
        const Qb = !0 === (null === (Lb = hf) || void 0 === Lb ? void 0 : Lb.activated) ? hf.join : null,
          Yb = am.take(bb.headerWord(tQ.I.LoadSteps), {
            activated: Qb,
            joining: Nf,
            joined: null !== af
          });
        if (0 === Yb) return;
        const Vb = performance.now();
        for (const Hb of MF(Yb))(0, Gb.N)(Hb, Vb)
      }(bb);
      if (null === lm && IF() && (lm = performance.now()), null === af || 0 === (bb.headerWord(tQ.I.LoadSteps) & tQ.U.PlayerBound) ? sm = null : sm ??= performance.now(), null === Nf && null === af) return;
      null === lm || Nm || (Nm = !0, (0, Gb.V)("wasm_startup_loaded", lm));
      let Qb = 0;
      null !== af ? Qb = -1 : !0 === (null === (Lb = hf) || void 0 === Lb ? void 0 : Lb.activated) && (Qb = ~tQ.V.TerrainDrawn);
      const Yb = bb.headerWord(tQ.I.LoadSteps) & Qb & ~im;
      if (0 === Yb) return;
      im |= Yb;
      const Vb = performance.now();
      var Hb, Sb, rb;
      0 !== (Yb & tQ.V.PlayerChunk) && (zm.playerChunk(Vb, document.hidden), Pm = null !== (Hb = null !== (Sb = null === (rb = Jf) || void 0 === rb ? void 0 : rb.game) && void 0 !== Sb ? Sb : sf) && void 0 !== Hb ? Hb : "", (0, NY.warmCrashCounts)());
      for (const fb of MF(Yb))(0, Gb.V)(fb, Vb)
    }

    function jF() {
      return Zf && IF()
    }

    function IF() {
      return Dr && EF()
    }

    function EF() {
      return null === tr || tr.startupDone
    }

    function OF(bb, Lb) {
      const Qb = Pr;
      (null === Qb || void 0 === Qb ? void 0 : Qb.conn) === bb ? BF(Qb, Lb) : Xf++
    }

    function BF(bb, Lb) {
      const {
        ws: Qb
      } = bb;
      return Qb.readyState === WebSocket.OPEN ? (Qb.send(Lb), !0) : Qb.readyState === WebSocket.CONNECTING && bb.pendingBytes + Lb.byteLength <= vS ? (bb.pending.push(Lb.slice()), bb.pendingBytes += Lb.byteLength, !0) : (Xf++, !1)
    }

    function hF() {
      return null !== af && jF()
    }

    function tF() {
      var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib;
      tm = !0, pm.stop(), om.end(), (0, HS.endLookDebugTake)(), AS = null, tA(), (0, cb.K)().unlockPointer(), (0, cb.G)(null), null === (bb = hr) || void 0 === bb || bb(), hr = null, null === (Lb = (0, yb.n)()) || void 0 === Lb || Lb.followCursorAim(null), (0, mQ.C)(), (0, yb.c)(), Tr.stop(), null === (Qb = Xm) || void 0 === Qb || Qb(), Xm = null, null === (Yb = Gm) || void 0 === Yb || Yb(), Gm = null, null === (Vb = fm) || void 0 === Vb || Vb.stop(), fm = null, null === (Hb = mm) || void 0 === Hb || Hb.stop(), mm = null, (0, CY.l)(null), null === (Sb = gr) || void 0 === Sb || Sb(), gr = null, null === (rb = Jr) || void 0 === rb || rb.stop(), Jr = null, null === (fb = Mr) || void 0 === fb || fb.stop(), Mr = null, null !== (mb = Xr) && void 0 !== mb && null !== (Ab = mb.textures) && void 0 !== Ab && Ab.assets && (0, zH.l)(null), null === (Fb = Xr) || void 0 === Fb || Fb.stop(), Xr = null, Gr = null;
      const ab = or;
      or = null, ab && (ab.stop(), vF(ab)), null === (wb = yr) || void 0 === wb || wb.dispose(), yr = null, null === (Xb = Wr) || void 0 === Xb || Xb.dispose(), Wr = null, tr = null, null === (Gb = qr) || void 0 === Gb || Gb(), qr = null, null === (Tb = Or) || void 0 === Tb || Tb(), Or = null, null !== Hf && (clearTimeout(Hf), Hf = null), null === (kb = Br) || void 0 === kb || kb.stop(), Br = null, YA(), JH.c.release(), oA();
      const lb = ur;
      ur = null;
      try {
        null === lb || void 0 === lb || lb.dispose()
      } catch (Nb) {
        console.warn(`${BS} the sky's images didn't release`, Nb)
      }(0, aH.f)(null), null === (ib = mr) || void 0 === ib || ib.pagePreviews().endSession(null === (0, IL.p)())
    }

    function CF(bb, Lb) {
      var Qb, Yb;
      const Vb = null !== (Qb = null === (Yb = or) || void 0 === Yb ? void 0 : Yb.details()) && void 0 !== Qb ? Qb : {},
        Hb = bb.site === tS || bb.site === CS || bb.site === NY.RENDER_RELOAD_SITE || bb.site === qS ? bb.error instanceof WebAssembly.RuntimeError || bb.error instanceof ZQ.b : !(0, dQ.n)(bb.error) && (0, LY.N)(bb);
      Hb && bb.error instanceof Error && (0, IL.V)(bb.error);
      const Sb = Hb || bb.site === LY.x ? (0, NY.readTrap)(bb.error) : null,
        rb = null !== Sb && (0, uQ.d)(Sb.kind, Sb.refusedBytes) ? Sb.refusedBytes : 0,
        fb = (0, kY.p)(),
        mb = null === jr ? (0, XH.r)(function() {
          try {
            return (0, IL.w)().buffer.byteLength
          } catch {
            return 0
          }
        }(), rb, fb) : jr.ceilingMayRefuse(rb, fb),
        Ab = rb > 0 && !mb && dA() && !(0, OH.e)() ? (0, kY.q)() : void 0;
      var Fb;
      if (tF(), (0, OH.e)()) return Im.releaseNow(), console.warn(`${BS} the session stopped at ${bb.site} as the page reloads`, bb.error), void((0, dQ.n)(bb.error) || (null === (Fb = bb.header) || void 0 === Fb ? void 0 : Fb.lastError) === hQ.D.CoreBusy || (0, NY.reportStoppedCore)(bb, Lb, Sb, {
        memoryDetails: Vb,
        memoryStep: Ab
      }));
      (0, NY.showCrash)(bb, Lb, Sb, {
        memoryDetails: Vb,
        memoryStep: Ab
      })
    }

    function qF(bb) {
      var Lb, Qb;
      let {
        text: Yb,
        reload: Vb,
        stillBlocked: Hb
      } = bb;
      if (hm) return;
      hm = !0, (0, JY.V)(), null === (Lb = qf) || void 0 === Lb || Lb.abort(), qf = null, JH.c.release();
      const Sb = Em ? null !== (Qb = Yb.cancel) && void 0 !== Qb ? Qb : "general:back" : null;
      !async function(bb, Lb, Qb) {
        let Yb = bb;
        for (; await eL(Yb) && Lb;) {
          if (null === Qb || GQ(!1) || GQ(!0)) return void(0, FL.h)();
          Yb = Qb
        }
        Em && (0, FL.e)("/")
      }({
        ...Yb,
        cancel: Sb
      }, Vb, null === Hb ? null : {
        ...Hb,
        cancel: Sb
      })
    }

    function uF(bb, Lb) {
      const Qb = performance.now();
      return !(Qb - Ff[bb] < RS) && (Ff[bb] = Qb, console.warn(`${BS} ${Lb}`), !0)
    }

    function cF(bb) {
      const {
        input: Lb,
        net: Qb,
        worker: Yb
      } = bb.rings, Vb = bb.optionsDropped, Hb = Lb.dropped + Vb + Qb.dropped + Yb.dropped + Xf;
      Hb !== wf && uF("dropped", `${Hb} records dropped so far (input ${Lb.dropped}, options ${Vb}, net ${Qb.dropped}, worker ${Yb.dropped}, net-out ${Xf})`) && (wf = Hb)
    }

    function yF() {
      var bb, Lb;
      const Qb = (0, gY.h)();
      if (null === Qb) return null;
      const Yb = (0, IY.m)(Qb);
      return {
        ...Yb,
        horizontal: Math.min(Yb.horizontal, null !== (bb = null === (Lb = or) || void 0 === Lb ? void 0 : Lb.shedDistanceInUse()) && void 0 !== bb ? bb : 1 / 0)
      }
    }
    const WF = new WeakSet;

    function DF(bb) {
      var Lb, Qb;
      return {
        samples: Zf ? Sm : null,
        sunShadows: bb,
        renderDistance: null !== (Lb = null === (Qb = yF()) || void 0 === Qb ? void 0 : Qb.horizontal) && void 0 !== Lb ? Lb : null
      }
    }

    function UF(bb) {
      sf = bb, (0, JY.L)()
    }

    function ZF() {
      var bb, Lb, Qb;
      const Yb = yF();
      return {
        ...null === (bb = or) || void 0 === bb ? void 0 : bb.pageKillSnapshot(),
        renderDistance: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.horizontal) && void 0 !== Lb ? Lb : null,
        renderDistanceVertical: null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.vertical) && void 0 !== Qb ? Qb : null,
        chunkCap: Ir,
        budgetBasis: Er,
        renderBackend: (0, OH.E)(),
        adPreload: xf,
        ...(0, eY.c)(sf)
      }
    }

    function nF() {
      var bb, Lb, Qb, Yb;
      if (null === or) return {};
      const Vb = null !== (bb = null === (Lb = rm) || void 0 === Lb ? void 0 : Lb.canvas) && void 0 !== bb ? bb : null;
      return {
        ...or.pageKillSnapshot(),
        renderBackend: (0, OH.E)(),
        canvasW: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.width) && void 0 !== Qb ? Qb : null,
        canvasH: null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.height) && void 0 !== Yb ? Yb : null,
        canvasMP: null === Vb ? null : Math.round(Vb.width * Vb.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Vb ? null : Sm
      }
    }

    function vF(bb) {
      var Lb;
      console.info(`${BS} wasm memory at the session's end`, bb.details());
      const {
        wasmMainMiB: Qb,
        wasmWorkersMiB: Yb,
        peakStoredChunks: Vb
      } = bb.pageKillSnapshot(), Hb = navigator.deviceMemory;
      (0, kQ.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Qb,
        wasmWorkersMiB: Yb,
        peakStoredChunks: Vb
      }, {
        client: "wasm",
        renderBackend: null !== (Lb = (0, OH.E)()) && void 0 !== Lb ? Lb : "none",
        os: (0, KY.getOperatingSystem)(),
        deviceMemory: String(null !== Hb && void 0 !== Hb ? Hb : "unreported")
      })
    }

    function RF(bb, Lb) {
      if (!bb.isStopped) try {
        Lb()
      } catch (Qb) {
        bb.crash(LY.B, Qb)
      }
    }

    function dF() {
      return er ??= Qb.e(92).then((() => Qb(58247))).catch((bb => {
        throw er = null, bb
      })), er
    }
    async function bw() {
      const {
        createWorldgenWorker: bb,
        worldgenWorkerReady: Lb
      } = await dF();
      return await Lb(), bb
    }

    function Lw(bb) {
      var Lb;
      null === (Lb = er) || void 0 === Lb || Lb.then(bb, (() => {}))
    }
    const Qw = {
      joined: () => af,
      halted: () => tm
    };

    function Yw() {
      return performance.now() - Math.max(Qf, Yf) >= dS
    }

    function Vw(bb) {
      const Lb = document.hidden || Vf ? "all" : "budget";
      Vf = !0;
      const Qb = sF(bb, !1, Lb);
      var Yb;
      Qb && (cF(bb), null === (Yb = or) || void 0 === Yb || Yb.afterFrame());
      return Qb
    }

    function Hw(bb) {
      bb.isStopped || 0 === bb.rings.net.cursor || Yw() && !Vw(bb) || bb.rings.net.cursor > 0 && performance.now() - Yf >= dS / 2 && function(bb) {
        Hf ??= setTimeout((() => {
          Hf = null, Hw(bb)
        }), dS)
      }(bb)
    }

    function Sw(bb, Lb) {
      return async function(bb, Lb, Qb) {
        let {
          stop: Yb,
          stillWanted: Vb,
          beforeReload: Hb
        } = Qb;
        const Sb = await (0, UV.k)(bb, {
          stillWanted: Vb,
          beforeReload: async () => {
            Yb(), await Promise.all([(0, NY.flushCrashReports)(FL.b), null === Hb || void 0 === Hb ? void 0 : Hb()])
          },
          reload: FL.h
        });
        return Sb || Lb(), Sb
      }(bb, Lb, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: tF
      })
    }
    let rw = !1;

    function fw() {
      return rw = !0, async function(bb, Lb, Yb) {
        const {
          gamePackSource: Vb
        } = await Qb.e(139).then((() => Qb(45021)));
        await mF.packStep(bb, ((Qb, Hb) => Qb.packForGame(bb, Vb(Lb), Hb, Yb)), Yb)
      }(...arguments)
    }

    function mw(bb) {
      ! function(bb, Lb) {
        bb((bb => {
          null === bb || void 0 === bb || bb.subscribe((bb => {
            let {
              pack: Qb,
              gameSource: Yb
            } = bb;
            Lb(null === Yb || null === Qb ? null : {
              pack: Qb,
              source: "" === Yb ? null : Yb
            })
          }))
        }))
      }(SF, bb)
    }
    let Aw = !1,
      Fw = null,
      ww = !1,
      Xw = !1;

    function Gw() {
      var bb;
      Aw || (Aw = !0, gL = (bb, Lb) => (0, kL.A)(iL.f.get().getCurrentLanguageCode(), bb, Lb), Dm("play", mL), (0, wb.p)(new Jw), rb.gameBridge.attach(db), Nw().catch((() => {})), (0, yb.q)((bb => {
        NL(bb.setTextHost)
      })), bb = iw, uf.add(bb), function(bb) {
        for (const Lb of Zr) bb(Lb);
        nr.add(bb)
      }((bb => {
        kw(Tw[bb])
      })))
    }
    const Tw = {
      booted: Hb.m.INITIALISE_NOA,
      texturesIn: Hb.m.REGISTRATION,
      modelsIn: Hb.m.SETUP_LIFEFORMS
    };

    function kw(bb) {
      fb.i.YF("matchmakeAndPlayStepCompleted", {
        step: bb,
        totalSubSteps: 1
      })
    }

    function iw(bb) {
      if (!ww) return;
      const {
        gameNameWithVariation: Lb,
        lobbyName: Qb
      } = (0, wb.e)();
      if (bb.code === Yb.d.serverUpdating.code && !(0, wb.l)()) return (new Jw).leaveLive(), void lw(Lb, Qb);
      hb.c.leftGame(Lb, bb.code), fb.i.YF("unwantedLeftGame", {
        reason: aw(bb),
        requiresRefresh: bb.requiresRefresh,
        canReconnect: null !== bb.reconnect,
        automaticallyReconnect: bb.reconnecting,
        canPlayAgain: bb.canPlayAgain,
        gameNameWithVariation: Lb,
        lobbyName: Qb,
        leaveCode: bb.code
      }), (new Jw).leaveLive()
    }

    function aw(bb) {
      return null !== bb.reasonKey ? {
        translationKey: bb.reasonKey
      } : "gameOrPluginKick" === bb.name ? (0, KL.e)(bb.reason) : `You have disconnected from the server.\n${bb.reason}`
    }

    function lw(bb, Lb) {
      var Yb;
      Yb = (0, mb.v)(bb, Lb), Promise.resolve().then((() => Qb(1889))).then((bb => {
        let {
          navigatePreserveSearch: Lb
        } = bb;
        Lb(Yb)
      })).catch((bb => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", bb), (0, FL.e)(Yb)
      }))
    }

    function Nw() {
      return Fw ??= Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(119), Qb.e(340), Qb.e(115), Qb.e(341), Qb.e(230), Qb.e(275), Qb.e(258), Qb.e(60)]).then((() => Qb(44977))).then((bb => {
        try {
          bb.attachPlayGameSources()
        } catch (Lb) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Lb),
            function(bb) {
              Nr.then((Lb => {
                null === Lb || Lb.isStopped || tm ? console.warn(`${BS} the play sources threw as they attached, after the client stopped`, bb) : CF({
                  site: qS,
                  error: bb,
                  header: null
                }, kr)
              }))
            }(Lb), Lb
        }
      }), (bb => {
        throw Fw = null, new yb.b(bb)
      })), Fw
    }
    async function sw(bb, Lb) {
      Gw(), rw = !0, ww = !0;
      let Qb = {
          place: bb.place,
          matchedAt: bb.matchedAt
        },
        Sb = bb.place.gameNameWithVariation;
      const rb = (0, Fb.g)();
      let fb = null;
      const mb = await Rm({
        matchmake: async () => {
          let Lb = Qb;
          if (Qb = null, null === Lb) {
            const Qb = await bb.rematch();
            if (Qb.isError()) throw fb = Qb.asError().forward(), new Error(Qb.asError().message);
            Lb = {
              place: Qb.getValue(),
              matchedAt: performance.now()
            }
          }
          Sb = Lb.place.gameNameWithVariation, await (0, Tb.d)();
          return {
            target: await (0, YL.e)(bb.userContext, Lb.place, rF(), rb),
            matchedAt: Lb.matchedAt,
            freshMs: YL.b
          }
        },
        pageReady: Nw,
        onFailure: (bb, Lb) => {
          null === fb && function(bb, Lb) {
            (0, NY.reportPageJoinFailure)(bb, kr, Lb)
          }(bb, {
            sinceJoinStartMs: Lb,
            game: Sb
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => bb.userContext.invalidateTrafficCode(),
        signal: Lb
      });
      switch (mb.kind) {
        case "joined":
          if (rb) {
            setTimeout((() => {
              Ib.ready()
            }), 0);
            const {
              game: bb
            } = mb;
            (0, Fb.s)((() => {
              bb.endJoinAd() && ((0, Gb.J)(), Ib.adEnded())
            }))
          }
          return Xw || (Xw = !0, (0, Ob.e)()), ww ? (kw(Hb.m.CONNECT_TO_GAME_SERVER), kw(Hb.m.SHADER_PACK), function() {
            var bb, Lb;
            return null !== (bb = null === (Lb = Ur) || void 0 === Lb ? void 0 : Lb.runsInJoinedGame()) && void 0 !== bb && bb
          }() && (0, Eb.reportShaderPackSession)(bb.userContext, Sb).catch((bb => {
            console.error("Failed to report the shader pack session", bb)
          })), function() {
            const bb = function() {
              var bb, Lb;
              return null !== (bb = null === (Lb = Ur) || void 0 === Lb ? void 0 : Lb.couldntRunInJoinedGame()) && void 0 !== bb ? bb : null
            }();
            null !== bb && (0, Eb.reportShaderPackCouldntRun)(bb)
          }(), Vb.d.value(void 0)) : gw("The server ended the game as it joined");
        case "failed":
          if (!mb.reloading) {
            if (null !== fb) return fb;
            if ((mb.error instanceof LL.n || mb.error instanceof LL.c) && mb.error.code === Yb.d.serverUpdating.code) {
              if (Lb.aborted) return gw("Left the game while it loaded");
              const {
                gameNameWithVariation: bb,
                lobbyName: Qb
              } = (0, wb.e)();
              return lw(bb, Qb), gw("The server is updating")
            }
            return mb.error instanceof AL.d ? Vb.d.errorWithCode(mb.error.messageKey, Hb.m.SHADER_PACK, {
              severity: "medium"
            }) : Vb.d.errorWithCode(function(bb) {
              if (bb instanceof LL.w || bb instanceof qb.f) return bb.message;
              if (xw(bb)) return (0, bL.h)(bb.code, bb.serverText);
              return bL.b
            }(mb.error), Hb.m.CONNECT_TO_GAME_SERVER, {
              error: zw(mb.error) ? mb.error : void 0,
              severity: Pw(mb.error),
              gameServerUnreachable: (0, QL.b)(mb.error),
              joinFailure: (0, QL.e)(mb.error),
              rematch: (0, tb.e)(mb.error),
              gameRefused: (0, Cb.e)(mb.error)
            })
          }
          return gw("Reloading into the new build");
        case "stopped":
          return gw("The game client stopped, and shows why");
        case "Hb":
          return gw("Left the game while it loaded")
      }
    }

    function xw(bb) {
      return bb instanceof LL.n || bb instanceof LL.c && "attach" !== bb.stage
    }

    function zw(bb) {
      return !(bb instanceof LL.w) && !xw(bb) && void 0 === (0, QL.b)(bb)
    }

    function Pw(bb) {
      return xw(bb) ? bb instanceof LL.c && (0, bL.f)(bb.code).requiresRefresh ? "medium" : "low" : zw(bb) || bb instanceof LL.w ? "medium" : "low"
    }

    function gw(bb) {
      return Vb.d.errorWithCode(bb, Hb.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Hb: !0
      })
    }
    class Jw {
      leave(bb) {
        if ((0, ub.c)()) {
          var Lb, Qb;
          if ((0, Sb.e)()) return;
          (0, Xb.e)(!0 === (null === (Lb = (0, ub.g)()) || void 0 === Lb || null === (Qb = Lb.currentViewer) || void 0 === Qb ? void 0 : Qb.unsavedChanges), bb)
        } else this.leaveLive()
      }
      leaveLive() {
        var bb;
        rw && (null === (bb = rF()) || void 0 === bb || bb.endGamePack());
        if (!ww) return;
        ww = !1, (0, Bb.h)();
        try {
          var Lb;
          null === (Lb = (0, yb.n)()) || void 0 === Lb || Lb.clearWasmCameraScreen()
        } catch (Yb) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Yb)
        }
        const {
          gameNameWithVariation: Qb
        } = (0, wb.e)();
        try {
          XA()
        } finally {
          (0, wb.s)({
            websocketUrl: null
          }), fb.i.YF("leaveGame", {
            gameNameWithVariation: Qb
          }), (0, Ab.S)()
        }
      }
      isReplay() {
        return (0, ub.c)()
      }
    }
  },
  44927: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      g: () => Yb,
      k: () => rb,
      o: () => Sb
    });
    const Yb = 12e4,
      Vb = 3e4,
      Hb = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: bb => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", bb), () => {
          document.removeEventListener("visibilitychange", bb)
        })
      };

    function Sb(bb) {
      return `it sent no start within ${Math.round(bb)} ms`
    }
    class rb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hb;
        this.timeoutMs = bb, this.onTimeout = Lb, this.now = Qb, this.visibility = Yb, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Yb.listen((() => {
          this.onVisibility()
        })), Yb.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const bb = this.step;
        return null === bb ? 0 : Math.min(this.now() - bb.at, bb.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const bb = this.timeoutMs - this.counted;
        if (bb <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Lb = Math.min(bb, 5e3);
        this.step = {
          at: this.now(),
          ms: Lb
        }, this.arm(Lb, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(bb, Lb) {
        this.timer = setTimeout((() => {
          this.timer = null, Lb()
        }), bb)
      }
    }
  },
  43542: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(760);
    const Hb = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Sb = new Set(["creativeFlat", "skyGrid"]);

    function rb(bb) {
      const Lb = (0, Yb.dc)(bb);
      return "greenville" === Lb ? !(0, Yb.Zb)(bb) : "classic" !== Lb ? Hb.has(Lb) : !(0, Vb.l)(bb) && !Sb.has((0, Yb.Zb)(bb))
    }
  },
  41314: (bb, Lb, Qb) => {
    function Yb(bb) {
      return "string" !== typeof bb || 2 !== bb.length && ":" !== bb[2] ? null : bb[0] + bb[1]
    }
    Qb.d(Lb, {
      B: () => Hb,
      C: () => pb,
      E: () => eb,
      F: () => fb,
      H: () => lb,
      L: () => ib,
      e: () => ab,
      i: () => Kb,
      l: () => Jb,
      o: () => Mb,
      r: () => jb,
      u: () => rb,
      y: () => Sb
    });
    const Vb = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Hb(bb) {
      if (function(bb) {
          for (let Lb = 0; Lb < Vb.length; Lb++)
            if (bb === Vb[Lb]) return !0;
          return !1
        }(bb)) return !1;
      const Lb = Yb(bb);
      return "op" === Lb || "ep" === Lb || "wi" === Lb || "pp" === Lb || "fp:call" === bb || "fp:t" === bb
    }

    function Sb(bb) {
      return "fp" === Yb(bb) && !Hb(bb)
    }

    function rb(bb) {
      if ("string" !== typeof bb) return !1;
      return "o" === bb[0] && "p" === bb[1] && (2 === bb.length || ":" === bb[2]) || "fp:call" === bb || "2" === bb || "t" === bb || "a" === bb
    }

    function fb(bb, Lb) {
      return `~${function(bb){return bb.length<2?bb:":"===bb[1]?bb[0]:bb[0]+bb[1]}(Lb)}~${bb}`
    }
    const mb = 200;

    function Ab(bb) {
      let Lb = bb.length - 1;
      for (let Qb = 0; Qb < 2; Qb++) {
        const Qb = Lb;
        for (; Lb >= 0 && bb[Lb] >= "0" && bb[Lb] <= "9";) Lb--;
        if (Lb < 0 || Lb === Qb || ":" !== bb[Lb]) return -1;
        Lb--
      }
      return Lb + 1
    }

    function Fb(bb) {
      return "unknown" === bb || Ab(bb) >= 0
    }

    function wb(bb, Lb) {
      return bb[Lb] >= "\ud800" && bb[Lb] <= "\udbff" && Lb + 1 < bb.length && bb[Lb + 1] >= "\udc00" && bb[Lb + 1] <= "\udfff" ? 2 : 1
    }

    function Xb(bb, Lb, Qb) {
      return 2 === Qb ? 4 : bb[Lb] <= "\x7f" ? 1 : bb[Lb] <= "\u07ff" ? 2 : 3
    }

    function Gb(bb, Lb, Qb) {
      let Yb = 0;
      for (; Yb < Lb;) {
        const Lb = wb(bb, Yb),
          Vb = Xb(bb, Yb, Lb);
        if (Vb > Qb) break;
        Qb -= Vb, Yb += Lb
      }
      return Yb
    }

    function Tb(bb, Lb) {
      let Qb = Lb + 8;
      if (Lb < bb.length && "-" === bb[Lb]) Qb = Lb + 1;
      else
        for (let Yb = Lb; Yb < Qb; Yb++)
          if (Yb >= bb.length || !(bb[Yb] >= "0" && bb[Yb] <= "9" || bb[Yb] >= "a" && bb[Yb] <= "f")) return -1;
      return Qb < bb.length && " " === bb[Qb] ? Qb + 1 : -1
    }

    function kb(bb, Lb) {
      const Qb = Tb(bb, Lb),
        Yb = Qb < 0 ? -1 : Tb(bb, Qb);
      return Yb < 0 ? null : {
        script: Qb,
        where: Yb
      }
    }

    function ib(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof bb) return "t";
      const Qb = kb(bb, 0);
      if (null === Qb || bb.length - Qb.where > mb) return "t";
      let Yb = "";
      for (let mb = Qb.where; mb < bb.length; mb++) Yb += bb[mb];
      if (!Fb(Yb)) return "t";
      let Vb = 2;
      for (let mb = 0; mb < bb.length;) {
        const Lb = wb(bb, mb);
        Vb += Xb(bb, mb, Lb), mb += Lb
      }
      if (Vb <= Lb) return `t ${bb}`;
      const Hb = Ab(bb),
        Sb = Lb - 2 - (bb.length - Hb);
      if (Sb < Qb.where) return "t";
      const rb = Gb(bb, Hb, Sb);
      let fb = "t ";
      for (let mb = 0; mb < rb; mb++) fb += bb[mb];
      for (let mb = Hb; mb < bb.length; mb++) fb += bb[mb];
      return fb
    }
    const ab = 62;

    function lb(bb) {
      let Lb = "so:";
      const Qb = Gb(bb, bb.length, ab - Lb.length);
      for (let Yb = 0; Yb < Qb; Yb++) Lb += bb[Yb];
      return Lb
    }
    const Nb = "BABYLON ",
      sb = "DECODE ",
      xb = "BABYLON@ ",
      zb = "BABYLON~ ",
      Pb = "BABYLON~@ ",
      gb = "BABYLON+ ";

    function Jb(bb) {
      return lb(Nb + bb)
    }

    function eb(bb) {
      return lb(zb + bb)
    }

    function Kb(bb, Lb) {
      return lb(xb + bb + " " + Lb)
    }

    function pb(bb, Lb) {
      return lb(Pb + bb + " " + Lb)
    }

    function Mb(bb) {
      return lb(sb + bb)
    }
    const ob = ["1", "2+", "10+", "100+", "1000+"];

    function jb(bb, Lb) {
      return lb(gb + bb + " " + function(bb) {
        return ob[bb >= 1e3 ? 4 : bb >= 100 ? 3 : bb >= 10 ? 2 : bb >= 2 ? 1 : 0]
      }(Lb))
    }
  },
  44877: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  },
  42402: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(2975);
    const Vb = ["none", "idle", "now"];

    function Hb() {
      const bb = () => (0, Yb.D)();
      return {
        memoryBytes: () => (0, Yb.w)().buffer.byteLength,
        reserveUpFront: Lb => bb().EF(Lb),
        reserveAhead: Lb => bb().fA(Lb),
        setCeiling: Lb => {
          bb().OF(Lb)
        },
        lowWater: () => Vb[bb().xf()] ?? "none",
        stats: () => function(bb) {
          const Lb = new Uint32Array((0, Yb.w)().buffer, bb, 17),
            Qb = bb => Lb[bb] ?? 0,
            Vb = bb => ({
              upFront: Qb(bb),
              ahead: Qb(bb + 1),
              onDemandInFrame: Qb(bb + 2),
              onDemand: Qb(bb + 3)
            });
          return {
            memoryBytes: Qb(0),
            initialBytes: Qb(1),
            liveBytes: Qb(2),
            peakLiveBytes: Qb(3),
            headroomBytes: Qb(4),
            unusedBytes: Qb(5),
            ceilingBytes: Qb(6),
            reservesRefused: Qb(7),
            grows: Vb(8),
            grownBytes: Vb(12),
            allocationsRefused: Qb(16)
          }
        }(bb().BF()),
        takeBallast: () => bb().hF(),
        takePressure: () => bb().tF()
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);