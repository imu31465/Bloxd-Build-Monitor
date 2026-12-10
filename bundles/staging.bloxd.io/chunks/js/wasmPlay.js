export const id = 85;
export const ids = [85];
export const modules = {
  44199: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      f: () => ON
    });
    const tN = "The world isn't loaded, so no blocks can be seen.",
      ON = "The world isn't loaded, so nothing in it can be seen."
  },
  41162: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      h: () => uN,
      l: () => dN,
      o: () => fN,
      q: () => FN,
      t: () => HN
    });
    var tN = eN(77),
      ON = eN(906);
    const VN = {
      frame: NN => {
        const nN = requestAnimationFrame((() => {
          NN()
        }));
        return () => {
          cancelAnimationFrame(nN)
        }
      },
      afterFrame: NN => {
        const nN = setTimeout(NN, 0);
        return () => {
          clearTimeout(nN)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ON.b,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = NN, this.page = nN, this.onHiddenMount = eN, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
      }
      request(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (NN(), () => {}) : (nN ? this.waiting.unshift(NN) : this.waiting.push(NN), this.schedule(), () => {
          const nN = this.waiting.indexOf(NN);
          nN >= 0 && (this.waiting.splice(nN, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.mountWhile((() => !0))
      }
      finish(NN) {
        const nN = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? NN() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(nN))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? nN() : this.page.afterFrame(nN)
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const nN = performance.now();
        for (; this.waiting.length > 0 && NN() && (this.mountNext(), !(performance.now() - nN >= 30)););
      }
      mountWhile(NN) {
        for (; this.waiting.length > 0 && NN();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((NN => {
          this.cancelIdle = null, this.mountForTask((() => NN.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const NN = this.waiting.shift(),
          nN = !this.shown,
          eN = performance.now();
        try {
          NN()
        } finally {
          nN && this.onHiddenMount(performance.now() - eN), this.settle()
        }
      }
      settle() {
        0 === this.waiting.length && this.stop()
      }
      stop() {
        var NN, nN, eN;
        null === (NN = this.cancelIdle) || void 0 === NN || NN.call(this), this.cancelIdle = null, null === (nN = this.cancelFrame) || void 0 === nN || nN.call(this), this.cancelFrame = null, null === (eN = this.cancelAfterFrame) || void 0 === eN || eN.call(this), this.cancelAfterFrame = null
      }
    }
    let KN = null;

    function HN(NN) {
      return KN = NN, () => {
        KN === NN && (KN = null)
      }
    }

    function FN() {
      var NN;
      null === (NN = KN) || void 0 === NN || NN.hurry()
    }

    function fN(NN) {
      null !== KN ? KN.finish(NN) : NN()
    }
    const rN = (0, tN.createContext)(null);

    function dN(NN) {
      let {
        children: nN,
        first: eN = !1
      } = NN;
      const ON = (0, tN.useContext)(rN),
        [VN, uN] = (0, tN.useState)(null === ON);
      return (0, tN.useEffect)((() => {
        if (!VN && null !== ON) return ON.request((() => {
          uN(!0)
        }), eN)
      }), [eN, VN, ON]), VN ? (0, tN.createElement)(tN.Fragment, null, nN) : null
    }
  },
  7007: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(21),
      ON = eN(27),
      VN = eN(1531),
      uN = eN(2892);
    const KN = 3e4,
      HN = 1e3;

    function FN() {
      return "visible" === document.visibilityState && "inGame" === tN.d.get("gameState") && (0, VN.A)()
    }

    function fN(NN, nN) {
      (0, uN.p)() || function(NN, nN, eN) {
        let tN = 0;
        const ON = setInterval((() => {
          nN() && (tN += HN, tN >= NN && (clearInterval(ON), eN()))
        }), HN)
      }(KN, FN, (() => {
        nN().then((() => {
          NN(`saved for the player after ${KN/1e3} s of play`), (0, uN.F)(), ON.k.dr("chat", {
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
  11640: (NN, nN, eN) => {
    function tN(NN, nN) {
      return 0 === NN.length ? 0 : NN[Math.min(NN.length - 1, Math.floor(nN * NN.length))]
    }

    function ON(NN) {
      return NN.toFixed(1)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  42162: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      e: () => fN,
      h: () => YN,
      l: () => XN,
      m: () => RN
    });
    var tN = eN(7007),
      ON = eN(11640),
      VN = eN(2892);
    const uN = 20,
      KN = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function HN(NN) {
      return [...NN].sort(((NN, nN) => NN - nN))
    }
    const FN = [];

    function fN(NN, nN, eN) {
      return `${NN},${nN},${eN}`
    }
    class rN {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(NN, nN) {
        var eN;
        const tN = null !== (eN = this.pending.get(NN)) && void 0 !== eN ? eN : [];
        tN.push({
          editAt: nN,
          meshJobId: 0
        }), this.pending.set(NN, tN)
      }
      frame(NN) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, NN - this.lastFrameAt)), this.lastFrameAt = NN, this.frames++, NN - this.windowStart >= 1e3 && this.summarise(NN)
      }
      sent(NN, nN, eN, tN, ON, VN, uN) {
        this.jobs.set(nN, {
          sentAt: uN,
          receivedAt: 0,
          ahead: eN,
          inFlight: tN,
          capacity: ON,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, eN), this.maxCapacity = Math.max(this.maxCapacity, ON);
        for (const HN of null !== (KN = this.pending.get(NN)) && void 0 !== KN ? KN : []) {
          var KN;
          VN.includes(HN.meshJobId) || (HN.meshJobId = nN)
        }
      }
      received(NN, nN, eN) {
        const tN = this.jobs.get(NN);
        void 0 !== tN && (this.roundTrips.push(eN - tN.sentAt), tN.receivedAt = eN, tN.jobMs = nN)
      }
      failed(NN) {
        this.jobs.delete(NN)
      }
      reassign(NN, nN, eN) {
        this.jobs.delete(nN);
        for (const ON of null !== (tN = this.pending.get(NN)) && void 0 !== tN ? tN : []) {
          var tN;
          ON.meshJobId === nN && (ON.meshJobId = eN)
        }
      }
      applied(NN, nN, eN) {
        const tN = this.jobs.get(nN);
        this.jobs.delete(nN), void 0 !== tN && this.show(NN, tN, eN, (NN => NN.meshJobId === nN))
      }
      emptied(NN, nN) {
        const eN = {
          sentAt: nN,
          receivedAt: nN,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(NN, eN, nN, (() => !0))
      }
      show(NN, nN, eN, tN) {
        const ON = this.pending.get(NN);
        if (!ON) return;
        const VN = ON.filter((ON => !tN(ON) || (this.record(NN, ON.editAt, nN, eN), !1)));
        VN.length > 0 ? this.pending.set(NN, VN) : this.pending.delete(NN)
      }
      Yr(NN) {
        this.reported += NN, this === LN && this.reported >= uN && null !== BN && (BN(), BN = null)
      }
      record(NN, nN, eN, tN) {
        const ON = {
          totalMs: tN - nN,
          slotMs: eN.sentAt - nN,
          workerMs: eN.receivedAt - eN.sentAt,
          applyMs: tN - eN.receivedAt,
          ahead: eN.ahead,
          inFlight: eN.inFlight,
          capacity: eN.capacity,
          jobMs: eN.jobMs
        };
        if (this.edits[this.nextEdit] = ON, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(ON.totalMs), this.Yr(1), ON.totalMs < 100 || ++this.outliers > 5) return;
        const uN = NN => Math.round(NN);
        (0, VN.l)("remesh", `slow edit (${NN}) shown in ${uN(ON.totalMs)} ms: slot ${uN(ON.slotMs)}, worker ${uN(ON.workerMs)} (${ON.ahead} ahead, ${ON.inFlight}/${ON.capacity} in flight; job ${uN(ON.jobMs)}), apply ${uN(ON.applyMs)}`)
      }
      summarise(NN) {
        const nN = (NN - this.windowStart) / 1e3;
        for (const [eN, tN] of this.pending) {
          const nN = tN.filter((nN => NN - nN.editAt <= 1e4));
          this.gaveUp += tN.length - nN.length, this.Yr(tN.length - nN.length), nN.length > 0 ? this.pending.set(eN, nN) : this.pending.delete(eN)
        }
        for (const [eN, tN] of this.jobs) NN - tN.sentAt > (tN.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(eN);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const NN = HN(this.roundTrips),
            eN = HN(this.windowEdits),
            tN = Math.max(0, this.outliers - 5);
          (0, VN.l)("remesh", `${Math.round(this.frames/nN)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ON.c)(NN,.5))} max ${Math.round((0,ON.c)(NN,1))} ms | ${eN.length} edits shown, p50 ${Math.round((0,ON.c)(eN,.5))} max ${Math.round((0,ON.c)(eN,1))} ms${tN>0?`, ${tN} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = NN, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const NN = KN.map((NN => {
          const nN = HN(this.edits.map((nN => nN[NN])));
          return `${NN}: p50 ${Math.round((0,ON.c)(nN,.5))} p90 ${Math.round((0,ON.c)(nN,.9))} max ${Math.round((0,ON.c)(nN,1))}`
        }));
        return [`${this.edits.length} edits`, ...NN].join("\n")
      }
      dump() {
        const NN = this.edits.map((NN => KN.map((nN => Math.round(10 * NN[nN]) / 10)).join(",")));
        return [this.stats(), KN.join(","), ...NN].join("\n")
      }
    }
    class dN {
      constructor(NN, nN) {
        this.log = NN, this.Qd = nN
      }
      edit(NN, nN, eN) {
        const [tN, ON, VN] = this.Qd.ar.wuN(NN, nN, eN), uN = this.Qd.ar.vj.Ij(tN, ON, VN);
        uN && uN.Dj && this.log.edit(fN(tN, ON, VN), performance.now())
      }
      sent(NN, nN, eN, tN, ON) {
        this.log.sent(fN(NN.i, NN.j, NN.k), nN, eN, tN, ON, FN, performance.now())
      }
      received(NN) {
        this.log.received(NN.meshJobId, NN.jobMs, performance.now())
      }
      failed(NN) {
        this.log.failed(NN)
      }
      applied(NN, nN) {
        this.log.applied(fN(NN.i, NN.j, NN.k), nN, performance.now())
      }
    }
    let LN = null,
      BN = null,
      jN = !1,
      TN = null;

    function hN() {
      return new Promise((NN => {
        null !== LN && LN.reported >= uN ? NN() : BN = NN
      }))
    }

    function RN() {
      const NN = new rN;
      return LN = NN, (0, VN.k)("remesh", (() => NN.dump())), (0, VN.d)("remeshStats", (() => {
        console.log(NN.stats())
      })), jN || (jN = !0, (0, tN.c)((NN => {
        (0, VN.l)("remesh", NN)
      }), hN)), NN
    }

    function XN(NN) {
      const nN = RN();
      TN = new dN(nN, NN), NN.lG.meshProbe = TN, NN.on("beforeRender", (() => {
        nN.frame(performance.now())
      }))
    }

    function YN(NN, nN, eN) {
      var tN;
      null === (tN = TN) || void 0 === tN || tN.edit(NN, nN, eN)
    }
  },
  37495: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    const tN = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ON = {
        ...tN,
        radius: 33,
        target: [0, 3.9, 0]
      },
      VN = {
        player: tN,
        store: ON,
        showcase: {
          ...ON,
          target: [0, 1.9, 0]
        }
      }
  },
  37273: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = new Set(["chunkBorders"])
  },
  40939: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    });
    const tN = 3,
      ON = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37491: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => FN
    });
    var tN = eN(1918),
      ON = eN(37495);

    function VN(NN) {
      var nN;
      return {
        ...ON.e.store,
        yaw: ON.e.store.yaw + (null !== (nN = tN.c[NN].previewYaw) && void 0 !== nN ? nN : 0)
      }
    }

    function uN(NN, nN) {
      NN instanceof Promise ? NN.then(nN).catch((NN => {
        console.error("Couldn't open the preview", NN)
      })) : nN(NN)
    }
    class KN {
      constructor(NN) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uN(NN, (NN => {
          this.closed ? NN.close() : (this.opened = NN, null !== this.size && NN.resize(this.size.width, this.size.height), null !== this.view && NN.show(this.view))
        }))
      }
      show(NN) {
        var nN;
        this.view = NN, null === (nN = this.opened) || void 0 === nN || nN.show(NN)
      }
      resize(NN, nN) {
        var eN;
        this.size = {
          width: NN,
          height: nN
        }, null === (eN = this.opened) || void 0 === eN || eN.resize(NN, nN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    class HN {
      constructor(NN) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(NN).then((NN => NN.ready)), uN(NN, (NN => {
          if (this.closed) NN.close();
          else {
            this.opened = NN, null !== this.size && NN.resize(...this.size);
            for (const [nN, eN] of this.cosmetics) NN.setCosmetic(nN, eN);
            null !== this.armour && NN.setArmour(this.armour), this.still && NN.setStill(!0), this.parked && NN.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var NN, nN;
        return null !== (NN = null === (nN = this.opened) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
      }
      setCosmetic(NN, nN) {
        var eN;
        this.cosmetics.set(NN, nN), null === (eN = this.opened) || void 0 === eN || eN.setCosmetic(NN, nN)
      }
      setNametag(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setNametag(NN)
      }
      playEmote(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.playEmote(NN)
      }
      setArmour(NN) {
        var nN;
        this.armour = NN, null === (nN = this.opened) || void 0 === nN || nN.setArmour(NN)
      }
      setParked(NN) {
        var nN;
        this.parked = NN, null === (nN = this.opened) || void 0 === nN || nN.setParked(NN)
      }
      setStill(NN) {
        var nN;
        this.still = NN, null === (nN = this.opened) || void 0 === nN || nN.setStill(NN)
      }
      setOrbit(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setOrbit(NN)
      }
      resetCamera() {
        var NN;
        null === (NN = this.opened) || void 0 === NN || NN.resetCamera()
      }
      async untilDrawn(NN) {
        var nN;
        await this.ready, await (null === (nN = this.opened) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
      }
      resize() {
        for (var NN, nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        this.size = eN, null === (NN = this.opened) || void 0 === NN || NN.resize(...eN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    const FN = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(NN) {
        this.host = NN
      }
      setDefaultHost(NN) {
        this.makeDefault = NN
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(NN) {
        return new KN(this.current().openMob(NN))
      }
      openPet(NN) {
        return new KN(this.current().openPet(NN))
      }
      openMobLineup(NN) {
        return new KN(this.current().openMobLineup(NN))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(NN, nN) {
        return new HN(this.current().openCharacter(NN, nN))
      }
    }
  },
  43585: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      reportShaderPackCouldntRun: () => rN,
      reportShaderPackFailedInGame: () => dN,
      reportShaderPackSession: () => LN
    });
    var tN = eN(730),
      ON = eN(880),
      VN = eN(1853),
      uN = eN(2196),
      KN = eN(1862),
      HN = eN(40539),
      FN = eN(1079),
      fN = eN(5279);

    function rN(NN) {
      (0, uN.reportClientError)("matchmake_failed", NN, tN.n[tN.n.SHADER_PACK])
    }

    function dN() {
      rN("shaderPack:failedToCompile"), fN.shaderPackPage.loadActive().then((async NN => {
        if (null !== NN && void 0 !== NN && NN.presetCopy) {
          const {
            turnOffFailedPreset: nN
          } = await eN.e(162).then((() => eN(9138)));
          await nN(NN.presetCopy)
        }
      })).catch((NN => {
        console.error("Failed to turn off the shader pack preset", NN)
      }))
    }
    async function LN(NN, nN) {
      var eN;
      const tN = null === (eN = await fN.shaderPackPage.preload()) || void 0 === eN ? void 0 : eN.listing,
        uN = (0, HN.e)();
      tN && null !== uN && await KN.d.reportShaderPackSession(NN, {
        packId: tN.packId,
        sourceHash: tN.sourceHash,
        game: (0, VN.d)(nN, ON.t, "other"),
        playSessionId: uN,
        visitSessionId: (0, FN.getVisitSessionId)()
      })
    }
  },
  37335: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(1546);

    function ON() {
      var NN, nN;
      return null !== (NN = null === (nN = screen.orientation) || void 0 === nN ? void 0 : nN.type) && void 0 !== NN ? NN : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const VN = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ON() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ON(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tN.Qj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const NN of this.resizers) NN()
          }
        }), 1e3)
      }
      heldSizer(NN) {
        let nN = !1;
        return () => {
          if (nN && this.isHeld()) return null;
          const eN = NN();
          return nN ||= null !== eN, eN
        }
      }
      onRelease(NN) {
        return this.resizers.add(NN), () => {
          this.resizers.delete(NN)
        }
      }
    }
  },
  11840: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      f: () => uN,
      i: () => KN,
      m: () => VN
    });
    let tN = Promise.resolve(),
      ON = !1;

    function VN(NN) {
      tN = NN, ON = !1;
      const nN = () => {
        tN === NN && (ON = !1)
      };
      NN.then(nN, nN)
    }

    function uN() {
      return tN
    }

    function KN() {
      ON = !0
    }

    function HN() {
      return ON
    }
  },
  40542: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN,
      j: () => KN
    });
    let tN = 0;
    const ON = new Set;

    function VN(NN) {
      tN++;
      const nN = () => {
        if (tN--, 0 === tN)
          for (const NN of [...ON]) NN()
      };
      return NN.then(nN, nN), NN
    }

    function uN() {
      return tN > 0
    }

    function KN(NN) {
      return new Promise((nN => {
        let eN = !1;
        const VN = () => {
            eN || (eN = !0, clearTimeout(uN), ON.delete(VN), setTimeout(nN, 0))
          },
          uN = setTimeout(VN, NN);
        0 !== tN ? ON.add(VN) : VN()
      }))
    }
  },
  40517: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      d: () => VN
    });
    const tN = 2;

    function ON(NN) {
      var nN;
      return !0 !== (null === NN || void 0 === NN ? void 0 : NN.saveData) && !/2g$/.test(null !== (nN = null === NN || void 0 === NN ? void 0 : NN.effectiveType) && void 0 !== nN ? nN : "")
    }

    function VN() {
      return ON(navigator.connection)
    }

    function uN() {
      return NN = navigator.connection, nN = navigator.hardwareConcurrency, void 0 !== NN && ON(NN) && "cellular" !== NN.type && void 0 !== nN && nN > 0 && nN <= tN;
      var NN, nN
    }
  },
  45557: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => FN,
      k: () => HN
    });
    var tN = eN(2169);
    const ON = 33177600,
      VN = 3e4;
    let uN = !1;

    function KN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: KN = 1,
        type: HN = "image/png",
        quality: FN
      } = tN;
      return NN.Mr() ? uN ? Promise.reject(new Error("A screenshot is already being taken")) : (uN = !0, new Promise(((tN, fN) => {
        let rN, dN = 2,
          LN = null;
        const BN = () => {
          var nN;
          uN = !1, null === (nN = LN) || void 0 === nN || nN(), clearTimeout(rN);
          try {
            NN.restoreSize()
          } catch (eN) {
            console.error("A screenshot couldn't size the canvas back", eN)
          }
        };
        rN = setTimeout((() => {
          BN(), fN(new Error("No frame was drawn to capture"))
        }), VN);
        try {
          const tN = function(NN, nN, eN) {
            const tN = Math.max(1, NN),
              VN = Math.max(1, nN),
              uN = Math.min(1, eN / Math.max(tN, VN), Math.sqrt(ON / (tN * VN)));
            return {
              width: Math.max(1, Math.floor(tN * uN)),
              height: Math.max(1, Math.floor(VN * uN))
            }
          }(nN, eN, NN.maxTextureSize);
          NN.resize(tN.width, tN.height, KN * tN.width / Math.max(1, nN))
        } catch (jN) {
          return BN(), void fN(jN)
        }
        LN = NN.onFrameDrawn((() => {
          if (dN--, dN > 0) return;
          const {
            canvas: nN
          } = NN, eN = {
            width: nN.width,
            height: nN.height
          };
          try {
            "toBlob" in nN ? nN.toBlob((NN => {
              NN ? tN({
                blob: NN,
                ...eN
              }) : fN(new Error("The canvas gave no image"))
            }), HN, FN) : nN.convertToBlob({
              type: HN,
              quality: FN
            }).then((NN => {
              tN({
                blob: NN,
                ...eN
              })
            }), fN)
          } catch (jN) {
            fN(jN)
          } finally {
            BN()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function HN(NN) {
      return NN.Mr() ? new Promise(((nN, eN) => {
        let tN;
        const ON = NN.onFrameDrawn((() => {
          ON(), clearTimeout(tN), createImageBitmap(NN.canvas).then(nN, eN)
        }));
        tN = setTimeout((() => {
          ON(), eN(new Error("No frame was drawn to take"))
        }), VN)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function FN(NN, nN, eN) {
      try {
        const ON = await KN(NN, nN, eN);
        (0, tN.d)(ON.blob, `bloxd-screenshot-${ON.width}x${ON.height}-${Date.now()}.png`)
      } catch (ON) {
        console.error("Error taking screenshot:", ON)
      }
    }
  },
  41883: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    const tN = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    }
  },
  43533: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(435),
      ON = eN(817),
      VN = eN(40);

    function uN() {
      VN.h.setItem(tN.Rb, VN.h.getItem(tN.Rb) + 1), (0, ON.is99NightsCrazyGamesBundle)() && VN.h.setItem(tN.Ob, VN.h.getItem(tN.Ob) + 1)
    }
  },
  37307: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      g: () => ON
    });
    let tN = null;

    function ON() {
      tN = performance.now()
    }

    function VN() {
      return tN
    }
  },
  45463: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => WN,
      F: () => vN,
      I: () => oN,
      M: () => pN,
      O: () => cN,
      Q: () => xN,
      T: () => lN,
      W: () => CN,
      e: () => aN,
      f: () => SN,
      g: () => GN,
      h: () => PN,
      k: () => sN,
      o: () => bN,
      s: () => IN,
      u: () => yN,
      y: () => DN,
      z: () => MN
    });
    var tN = eN(1729),
      ON = eN(27),
      VN = eN(1531),
      uN = eN(3970),
      KN = eN(7235),
      HN = eN(7204),
      FN = eN(5923);
    let fN, rN = !1,
      dN = !1,
      LN = !1,
      BN = !1;
    const jN = 1300,
      TN = 3e3;
    let hN = 0,
      RN = !1,
      XN = !1,
      YN = 0;
    const gN = 2;
    let JN = !1,
      iN = !1;
    const wN = new Set,
      ZN = new Set;

    function bN() {
      return rN
    }

    function GN() {
      return XN
    }

    function sN() {
      return iN
    }

    function cN() {
      return (0, VN.A)() && !iN
    }

    function oN(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (NN !== iN) {
        iN = NN;
        for (const NN of [...ZN]) NN(iN);
        nN && lN()
      }
    }

    function yN(NN) {
      return ZN.add(NN), () => {
        ZN.delete(NN)
      }
    }

    function CN() {
      (0, KN.h)(uN.v.Menu, (0, VN.A)() ? 0 : uN.v.Menu)
    }

    function MN() {
      XN = !1, YN = 0, CN(), lN()
    }

    function DN(NN) {
      return wN.add(NN), () => {
        wN.delete(NN)
      }
    }

    function pN(NN) {
      dN = !1, NN !== rN && (rN = NN, BN = !1, clearTimeout(fN), LN = !rN && JN, rN ? (RN = !1, XN = !1, YN = 0) : cN() && !JN && (XN = !0), JN = !1, rN && !cN() && mN(), zN(), LN && lN())
    }

    function vN(NN) {
      NN !== RN && (RN = NN, NN || lN())
    }

    function IN() {
      dN = !1, BN || !0 !== (0, FN.h)() || (BN = !0, clearTimeout(fN), fN = setTimeout(kN, jN))
    }

    function SN() {
      return (!dN || performance.now() - hN > TN) && (dN = (0, HN.K)().lockPointer(), hN = performance.now()), dN
    }

    function kN() {
      UN() && QN() && SN()
    }

    function UN() {
      return cN() && !rN && !RN && !(0, tN.g)()
    }

    function QN() {
      return LN && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, FN.b)()
    }

    function lN() {
      cN() ? UN() && !XN && QN() && SN() : rN && !JN && mN()
    }

    function xN() {
      XN ? (0, FN.f)() ? EN() : YN = gN : lN()
    }

    function aN() {
      YN > 0 && 0 === --YN && EN()
    }

    function PN() {
      YN = 0
    }

    function EN() {
      UN() && !0 === (0, FN.h)() && SN()
    }

    function mN() {
      JN = !0, (0, HN.K)().unlockPointer()
    }

    function WN() {
      dN = !1, LN = !1, BN = !1, clearTimeout(fN), RN = !1, XN = !1, YN = 0, JN = !1;
      const NN = rN;
      rN = !1, NN && zN()
    }

    function zN() {
      for (const NN of [...wN]) NN(rN);
      ON.k.dr("pointerLockUpdate", rN)
    }
  },
  44303: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => KN,
      g: () => rN,
      h: () => FN,
      j: () => uN,
      k: () => fN,
      l: () => HN
    });
    let tN = null,
      ON = null,
      VN = null;

    function uN(NN) {
      tN = NN
    }

    function KN() {
      return tN
    }

    function HN(NN) {
      ON = NN
    }

    function FN() {
      return ON
    }

    function fN(NN) {
      VN = NN
    }

    function rN() {
      return VN
    }

    function dN() {
      var NN, nN;
      return !0 === (null === (NN = ON) || void 0 === NN || null === (nN = NN.currentViewer) || void 0 === nN ? void 0 : nN.inPlayback)
    }
  },
  45392: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(44199),
      ON = eN(40939);

    function VN(NN) {
      return {
        current: () => NN,
        watch: () => () => {}
      }
    }

    function uN() {}
    const KN = Object.freeze([0, 0, 0]),
      HN = {
        states: {
          health: VN({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: VN({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: VN({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: VN({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: VN({}),
          creativeVisibility: VN({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: VN(null),
          heldItemAim: VN({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: VN(!1),
          gliderBoostFuel: VN(0),
          flight: VN({
            canFly: !1,
            flying: !1
          }),
          crafting: VN({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: VN({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: VN({}),
          fullInventory: VN(!1),
          crosshairTarget: VN({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: VN(!0),
          freeCamera: VN({
            allowed: !1,
            movesFly: !1
          }),
          replay: VN(null),
          replayEdits: VN(null),
          replayRecorder: VN(ON.d),
          replayVideoExporting: VN(!1)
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
          selectHotbarSlot: uN,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: uN,
          setInventoryOpen: uN,
          changeIronChestPasskey: uN,
          dragReplayCamera: uN,
          applyTemporaryThirdPerson: uN,
          holdEmoteWheel: uN,
          recordFlyingMiddleText: uN,
          focusCrafting: uN,
          craftRecipe: () => ({
            nF: 0,
            mf: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: uN,
          setShopOpen: uN,
          buyShopItem: uN,
          saveBedwarsQuickBuy: uN,
          lobbyManage: uN,
          sendChatMessage: () => !1,
          ignorePlayer: uN,
          reportPlayer: uN,
          reportWorldCodeChat: uN,
          requestDiscordReportKey: uN,
          reportLobbyOrGame: uN,
          playEmote: uN,
          updateMyCosmetic: uN,
          writeOnBoard: uN,
          writeBook: uN,
          writeNameTag: uN,
          setCustomLobbyBlock: uN,
          openIronChest: uN,
          sendCodeCollab: uN,
          clickCodeBlock: uN,
          bindCustomButtonKeys: uN,
          pressCustomButton: uN,
          moveReplayFreecam: uN,
          holdReplayFreecamVertical: uN,
          respawn: uN,
          wakeUp: uN,
          requestLeaderboard: uN,
          completeTask: uN,
          setServerCookie: uN,
          achievementRequest: uN,
          answerUiRequest: uN,
          chooseRewardedAd: uN,
          setCameraZoom: uN,
          setFreeCameraMovesFly: uN,
          setBlockHighlight: uN,
          setCrosshairInteractPrompt: uN,
          setLookSensitivity: uN,
          replayAction: uN,
          setReplayPlaying: uN,
          seekReplay: uN,
          setReplayCameraMode: uN,
          syncReplayCameraMode: uN,
          setReplayCameraKeyframe: uN,
          moveReplayCameraKeyframe: uN,
          deleteReplayCameraKeyframes: uN,
          setReplayPlaybackMark: uN,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: uN,
          exportReplayVideo: uN,
          toggleRecording: uN,
          saveClip: uN,
          setRecorderPrefs: uN,
          setReplayViewerOpen: uN
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => tN.d,
          worldCodeAiGameState: () => tN.f
        },
        lookups: {
          localPos: () => KN,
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
  7222: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => VN,
      i: () => KN
    });
    var tN = eN(3970),
      ON = eN(7226);

    function VN(NN) {
      let {
        action: nN,
        flags: eN
      } = NN;
      return "mid-fire" === nN && 0 !== (eN & tN.e.AltLeftClick)
    }
    const uN = new Set;

    function KN(NN) {
      return uN.add(NN), () => {
        uN.delete(NN)
      }
    }

    function HN(NN) {
      const nN = ON.e[255 & NN];
      if (void 0 === nN) return;
      const eN = NN >>> 8 & 255,
        VN = {
          action: nN,
          down: 0 !== (eN & tN.e.Down),
          flags: eN,
          press: NN >>> 16
        };
      for (const tN of uN) tN(VN)
    }
  },
  40781: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      d: () => dN,
      e: () => hN,
      i: () => FN
    });
    var tN = eN(21),
      ON = eN(3970),
      VN = eN(3976),
      uN = eN(3985),
      KN = eN(4130),
      HN = eN(27);

    function FN(NN, nN) {
      return (!(0, uN.e)() || 0 === NN && 0 === nN) && (0, VN.x)(ON.m.Joystick, 0, NN, nN, 0)
    }
    const fN = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function rN(NN) {
      return NN.classList.contains("TouchKeyHit") && LN() ? null : NN.firstElementChild
    }

    function dN(NN) {
      return NN.classList.contains("TouchKeyHit") && !NN.classList.contains("CanvasZone") ? {
        whole: !LN(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: BN(rN(NN))
      }
    }

    function LN() {
      return document.documentElement.classList.contains(KN.m)
    }

    function BN(NN) {
      return !(NN instanceof HTMLElement) || NN.offsetWidth <= 0 || NN.offsetHeight <= 0 ? null : {
        width: NN.offsetWidth,
        height: NN.offsetHeight
      }
    }

    function jN(NN, nN) {
      const eN = NN => Math.min(65535, Math.round(4 * NN));
      return (eN(NN) | eN(nN) << 16) >>> 0
    }

    function TN(NN) {
      return {
        x: NN.left + NN.width / 2,
        y: NN.top + NN.height / 2,
        radius: Math.min(NN.width, NN.height) / 2
      }
    }
    const hN = new class {
      constructor(NN) {
        this.write = NN, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        nN ? this.elements.set(NN, {
          element: nN,
          hidden: eN
        }) : this.elements.delete(NN), this.measureOne(NN)
      }
      measure() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = NN.left, this.canvasTop = NN.top;
        for (const nN of this.elements.keys()) this.measureOne(nN)
      }
      hitZone(NN, nN) {
        let eN = null,
          tN = 1;
        for (const ON of this.elements.keys()) {
          const VN = this.shown(ON);
          if (!VN) continue;
          const {
            rect: uN,
            element: KN
          } = VN, HN = TN(uN), FN = Math.max(0, uN.width / 2 - HN.radius), fN = Math.max(0, uN.height / 2 - HN.radius), dN = Math.max(0, Math.abs(NN - HN.x) - FN), LN = Math.max(0, Math.abs(nN - HN.y) - fN), jN = KN.firstElementChild;
          let hN = Math.hypot(dN, LN) / HN.radius;
          const RN = BN(rN(KN));
          RN && (hN = Math.min(hN, Math.max(2 * Math.abs(NN - HN.x) / RN.width, 2 * Math.abs(nN - HN.y) / RN.height))), hN < tN && (eN = {
            code: ON,
            element: KN,
            key: jN,
            ...HN
          }, tN = hN)
        }
        return eN
      }
      measureOne(NN) {
        const nN = this.shown(NN);
        if (!nN) return void this.write(ON.m.TouchZone, NN, 0, 0, 0);
        const {
          rect: eN,
          element: tN
        } = nN, VN = TN(eN);
        this.write(ON.m.TouchZone, NN, VN.x - this.canvasLeft, VN.y - this.canvasTop, jN(eN.width, eN.height));
        const uN = BN(rN(tN));
        this.write(ON.m.TouchZone, 256 | NN, 0, 0, uN ? jN(uN.width, uN.height) : 0)
      }
      shown(NN) {
        const nN = this.elements.get(NN),
          eN = tN.d.get("worldPanelHud");
        if (!nN || nN.hidden || "none" === eN) return null;
        const ON = nN.element.getBoundingClientRect();
        return ON.width <= 0 || ON.height <= 0 ? null : {
          rect: ON,
          element: nN.element
        }
      }
    }(VN.x);
    (0, HN.l)(KN.f, (() => {
      hN.measure()
    }))
  },
  45451: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => FN
    });
    var tN = eN(45453),
      ON = eN(43405),
      VN = eN(40531),
      uN = eN(39922),
      KN = eN(40088);
    const HN = tN.b.timeForPlayerToConnect - 1e4;
    async function FN(NN, nN, eN, tN) {
      let HN;
      try {
        HN = await NN.getTrafficCode()
      } catch (BN) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", BN), new KN.v(BN)
      }
      const {
        gameNameWithVariation: FN,
        lobbyName: fN
      } = nN, rN = () => {
        const nN = (0, VN.g)(NN, FN, fN, HN, (NN => {
          var nN;
          return null !== (nN = null === eN || void 0 === eN ? void 0 : eN.isUsingCustomGameTexturePack(NN)) && void 0 !== nN && nN
        }));
        nN.joinOptions.wasmClient = !0;
        const ON = (0, uN.A)();
        return null !== ON && (nN.joinOptions.renderBackend = ON), nN.joinOptions.joinAdHold = tN, nN
      }, {
        roomName: dN,
        joinOptions: LN
      } = rN();
      return {
        endpoint: nN.endpoint,
        roomName: dN,
        joinOptions: LN,
        session: {
          gameNameWithVariation: FN,
          lobbyName: fN,
          playerDbId: NN.whamm
        },
        optionsAfterRefusal: async nN => await (0, ON.c)(NN, nN) ? rN().joinOptions : null
      }
    }
  },
  39726: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => RN,
      d: () => rN,
      f: () => jN,
      j: () => LN,
      m: () => dN,
      n: () => XN,
      o: () => TN,
      q: () => hN,
      t: () => BN
    });
    const tN = 30,
      ON = 4;
    let VN = 0,
      uN = [],
      KN = !1,
      HN = !1,
      FN = Number.NEGATIVE_INFINITY,
      fN = [];

    function rN() {
      0 === VN && (KN = !1, HN = !1), VN++;
      let NN = !1;
      return () => {
        NN || (NN = !0, VN--)
      }
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tN;
      VN + uN.length === 0 && (KN = !1);
      const nN = {
        fps: NN
      };
      return uN.push(nN), () => {
        const NN = uN.indexOf(nN);
        NN >= 0 && uN.splice(NN, 1)
      }
    }

    function LN(NN) {
      NN && (HN = !0)
    }

    function BN() {
      return HN
    }

    function jN(NN) {
      KN = NN
    }

    function TN() {
      return VN > 0
    }

    function hN(NN) {
      return !(VN + uN.length > 0 && (KN || NN - FN < 1e3 / Math.min(VN > 0 ? tN : 1 / 0, ...uN.map((NN => NN.fps))) - ON)) && (FN = NN, !0)
    }

    function RN(NN) {
      return fN.push(NN), () => {
        fN = fN.filter((nN => nN !== NN))
      }
    }

    function XN() {
      if (0 === fN.length) return;
      const NN = fN;
      fN = [];
      for (const eN of NN) try {
        eN()
      } catch (nN) {
        console.warn("[bloxd-previews] an after-draw callback threw", nN)
      }
    }
  },
  7475: (NN, nN, eN) => {
    function tN(NN, nN) {
      return uN(NN, nN)
    }

    function ON(NN, nN) {
      return uN(VN(NN), VN(nN))
    }

    function VN(NN) {
      var nN, eN, tN, ON, VN;
      return {
        textureOverrides: null !== (nN = NN.textureOverrides) && void 0 !== nN ? nN : {},
        modelOverrides: null !== (eN = NN.modelOverrides) && void 0 !== eN ? eN : {},
        skyBoxes: null !== (tN = NN.skyBoxes) && void 0 !== tN ? tN : {},
        customCss: null !== (ON = NN.customCss) && void 0 !== ON ? ON : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (VN = NN.animations) && void 0 !== VN ? VN : {}
      }
    }

    function uN(NN, nN) {
      if (NN === nN) return !0;
      if ("object" !== typeof NN || "object" !== typeof nN || null === NN || null === nN || Array.isArray(NN) !== Array.isArray(nN)) return !1;
      const eN = NN,
        tN = nN,
        ON = Object.keys(eN);
      return ON.length === Object.keys(tN).length && ON.every((NN => Object.prototype.hasOwnProperty.call(tN, NN) && uN(eN[NN], tN[NN])))
    }
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    })
  },
  45484: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => JN,
      g: () => YN,
      h: () => jN,
      k: () => BN
    });
    var tN = eN(2284),
      ON = eN(1459),
      VN = eN(43396),
      uN = eN(8963),
      KN = eN(40110),
      HN = eN(40088);
    const FN = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      fN = 3,
      rN = [500, 1500];

    function dN(NN) {
      const nN = new URL(NN);
      return {
        secure: "https:" === nN.protocol || "wss:" === nN.protocol,
        host: nN.host,
        pathname: nN.pathname.replace(/\/+$/, ""),
        search: nN.searchParams.toString()
      }
    }

    function LN(NN, nN, eN) {
      const {
        secure: tN,
        host: ON,
        pathname: VN,
        search: uN
      } = dN(NN);
      return `${tN?"https":"http"}://${ON}${VN}/matchmake/${nN}/${encodeURIComponent(eN)}${uN?`?${uN}`:""}`
    }

    function BN(NN, nN) {
      var eN;
      const tN = null !== (eN = nN.protocol) && void 0 !== eN ? eN : "ws";
      if ("ws" !== tN) throw new Error(`seat reservation asks for the ${tN} transport`);
      const {
        secure: ON,
        host: VN,
        pathname: uN,
        search: KN
      } = dN(NN), HN = new URLSearchParams(KN);
      HN.append("sessionId", nN.sessionId), nN.reconnectionToken && HN.append("reconnectionToken", nN.reconnectionToken);
      return `${ON?"wss":"ws"}://${nN.room.publicAddress||`${VN}${uN}`}/${nN.room.processId}/${nN.room.roomId}?${HN.toString()}`
    }
    async function jN(NN, nN, eN) {
      var KN;
      let FN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const dN = null !== (KN = FN.sleep) && void 0 !== KN ? KN : tN.b,
        BN = new ON.c(FN.signal),
        jN = new uN.e((() => {
          (0, ON.m)(BN.controller, new uN.f("seat"))
        })),
        {
          signal: XN
        } = BN;
      try {
        const tN = await (0, VN.h)((() => async function(NN, nN, eN, tN) {
          var VN;
          const {
            signal: uN,
            sleep: KN
          } = tN, FN = LN(NN, "joinOrCreate", nN), dN = JSON.stringify(eN);
          let BN = null;
          for (let LN = 0; LN < fN; LN++) {
            var jN;
            if (LN > 0) await KN(null !== (jN = rN[LN - 1]) && void 0 !== jN ? jN : 1500, uN);
            let NN;
            (0, ON.u)(uN);
            try {
              NN = await hN(FN, dN, tN)
            } catch (XN) {
              (0, ON.u)(uN), BN = TN(XN);
              continue
            }
            const {
              response: nN,
              answer: eN,
              refusal: VN,
              lost: fN
            } = NN;
            if (null === fN) {
              if (null !== VN) throw RN(VN, eN);
              if (nN.ok && null !== eN && iN(eN)) return eN;
              BN = new HN.s(`seat request answered HTTP ${nN.status}${null===eN?" without JSON":" without a seat"}`, !1, void 0, nN.status)
            } else BN = TN(fN.error)
          }
          throw null !== (VN = BN) && void 0 !== VN ? VN : new HN.s("seat request made no attempt", !1)
        }(NN, nN, eN, {
          ...FN,
          signal: XN,
          sleep: dN
        })), XN, dN);
        return jN.answered(), tN
      } finally {
        jN.stop(), BN.unfollow()
      }
    }

    function TN(NN) {
      return new HN.s(NN instanceof Error ? NN.message : String(NN), !0, NN)
    }
    async function hN(NN, nN, eN) {
      var tN;
      const {
        signal: VN
      } = eN, uN = null !== (tN = eN.fetch) && void 0 !== tN ? tN : fetch, KN = await uN(NN, {
        method: "POST",
        headers: {
          ...FN,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: nN,
        credentials: "include",
        signal: VN
      }), {
        answer: HN,
        lost: fN
      } = await async function(NN) {
        try {
          const nN = await NN.json();
          return {
            answer: "object" === typeof nN && null !== nN ? nN : null,
            lost: null
          }
        } catch (nN) {
          return {
            answer: null,
            lost: nN instanceof SyntaxError ? null : {
              error: nN
            }
          }
        }
      }(KN), rN = null !== HN && "string" === typeof HN.error ? HN.error : null;
      var dN;
      null !== rN && (null === (dN = eN.onRefusal) || void 0 === dN || dN.call(eN));
      return (0, ON.u)(VN), {
        response: KN,
        answer: HN,
        refusal: rN,
        lost: fN
      }
    }

    function RN(NN, nN) {
      return new HN.l(NN, "number" === typeof(null === nN || void 0 === nN ? void 0 : nN.code) ? nN.code : 0, (0, KN.q)(NN).text)
    }
    class XN extends Error {
      constructor(NN, nN) {
        super(NN), this.code = nN, this.name = "SeatHttpError"
      }
    }
    async function YN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: ON,
        answer: VN,
        refusal: uN,
        lost: KN
      } = await hN(LN(NN, "reconnect", nN), JSON.stringify({
        reconnectionToken: eN
      }), tN);
      if (null !== KN) throw KN.error;
      if (!ON.ok) {
        const NN = null !== VN && "number" === typeof VN.code && 0 !== VN.code ? VN.code : ON.status;
        throw new XN(`the seat's reconnect was refused: ${null!==uN&&void 0!==uN?uN:`HTTP ${ON.status}`}`, NN)
      }
      if (null !== uN) throw RN(uN, VN);
      if (null === VN || !iN(VN)) throw new Error("the seat's reconnect answered " + (null === VN ? "without JSON" : "without a seat"));
      return {
        ...VN,
        reconnectionToken: eN
      }
    }
    const gN = 10;

    function JN(NN) {
      if (NN.byteLength < 2 || NN[0] !== gN) return null;
      const nN = 2 + NN[1];
      return nN > NN.byteLength ? null : (new TextDecoder).decode(NN.subarray(2, nN))
    }

    function iN(NN) {
      const nN = NN.room;
      return "string" === typeof NN.sessionId && "object" === typeof nN && null !== nN && "string" === typeof nN.roomId && "string" === typeof nN.processId && "string" === typeof nN.name
    }
  },
  7470: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      d: () => KN
    });
    var tN = eN(2788),
      ON = eN(7475);
    let VN = null;

    function uN(NN) {
      VN = {
        pack: NN.metaData.id === tN.d ? null : NN
      }
    }

    function KN(NN) {
      return !(null === VN || !(0, ON.f)(VN.pack, NN)) && (VN = null, !0)
    }
  },
  41914: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => CN,
      f: () => MN,
      g: () => GN,
      i: () => DN,
      k: () => IN,
      m: () => SN,
      q: () => bN
    });
    var tN = eN(41922),
      ON = eN(56),
      VN = eN(12);

    function uN(NN, nN) {
      for (let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; eN + nN.length <= NN.length; eN++) {
        let tN = 0;
        for (; tN < nN.length && NN[eN + tN] === nN[tN];) tN++;
        if (tN === nN.length) return eN
      }
      return -1
    }
    const KN = ["chrome-extension", "extension"],
      HN = ["http", "https", "ws", "wss", "ftp"],
      FN = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      fN = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function rN(NN) {
      const nN = uN("ABCDEFGHIJKLMNOPQRSTUVWXYZ", NN);
      return -1 === nN ? NN : "abcdefghijklmnopqrstuvwxyz" [nN]
    }

    function dN(NN, nN, eN, tN) {
      for (let ON = 0; ON < tN.length; ON++)
        if (eN - nN === tN[ON].length && uN(NN, tN[ON], nN) === nN) return !0;
      return !1
    }

    function LN(NN, nN) {
      const eN = uN(NN, "://");
      if (-1 === eN) return NN;
      let tN = "";
      for (let uN = 0; uN < eN; uN++) tN += rN(NN[uN]);
      const ON = tN + "://";
      let VN = "";
      for (let uN = eN + 3; uN < NN.length && (":" !== NN[uN] || "[" === VN[0]); uN++) VN += rN(NN[uN]);
      if ("" === VN) return ON;
      if (function(NN, nN) {
          for (let eN = uN(NN, nN); - 1 !== eN; eN = uN(NN, nN, eN + 1))
            for (let tN = eN + nN.length; tN < NN.length; tN++) {
              const nN = NN[tN];
              if ("@" === nN) return !0;
              if ("/" === nN || "\n" === nN || " " === nN || "?" === nN || "#" === nN) break
            }
          return !1
        }(nN, NN)) return ON + "-";
      const LN = dN(tN, 0, tN.length, HN);
      if (LN && "[" === VN[0]) return ON + "ip";
      for (let uN = 0; uN < VN.length; uN++)
        if (!((BN = VN[uN]) >= "a" && BN <= "z" || BN >= "0" && BN <= "9" || "." === BN || "-" === BN || "_" === BN)) return ON + "-";
      var BN;
      return dN(tN, 0, tN.length, KN) ? ON + VN : ON + (LN ? function(NN) {
        let nN = NN.length;
        nN > 0 && "." === NN[nN - 1] && nN--;
        let eN = 0,
          tN = -1,
          ON = -1;
        for (let KN = 0; KN < nN; KN++) "." === NN[KN] && (ON = tN, tN = eN, eN = KN + 1);
        let VN = eN < nN;
        for (let KN = eN; KN < nN; KN++) VN = VN && NN[KN] >= "0" && NN[KN] <= "9";
        if (VN || nN - eN > 2 && "0" === NN[eN] && "x" === NN[eN + 1]) return "ip";
        if (-1 === tN || dN(NN, eN, nN, FN)) return "local";
        let uN = "";
        for (let KN = nN - eN === 2 && dN(NN, tN, eN - 1, fN) && -1 !== ON ? ON : tN; KN < nN; KN++) uN += NN[KN];
        return uN
      }(VN) : "-")
    }
    const BN = /[(@\s]([^\s(@]+)$/,
      jN = /:\d/;

    function TN(NN) {
      return "(" === NN || ")" === NN || "@" === NN || "," === NN || " " === NN || "\t" === NN
    }

    function hN(NN, nN) {
      let eN = nN;
      for (; eN > 0 && !TN(NN[eN - 1]);) eN--;
      let tN = nN;
      for (; tN < NN.length && !TN(NN[tN]);) tN++;
      let ON = "";
      for (let VN = eN; VN < tN; VN++) ON += NN[VN];
      return ON
    }
    const RN = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      XN = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      YN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      gN = ".user.js";
    const JN = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function iN(NN, nN) {
      let eN = "";
      for (let tN = nN.index + nN[0].length; tN < NN.length; tN++) eN += NN[tN];
      return eN
    }

    function wN(NN, nN) {
      return 0 === uN(nN[0], ON.d) ? function(NN, nN) {
        if (function(NN, nN) {
            const eN = "blob:",
              tN = nN.index - 5;
            let ON = 0;
            for (; tN >= 0 && ON < 5 && NN[tN + ON] === eN[ON];) ON++;
            return 5 === ON
          }(NN, nN)) return "blob:" + ON.d;
        const eN = (0, VN.l)(VN.Q, JN, [iN(NN, nN)]);
        return ON.d + (null === eN ? "" : eN[1])
      }(NN, nN) : LN(nN[0], NN)
    }

    function ZN(NN, nN) {
      let eN = 0;
      for (; eN < RN.length && RN[eN].origin !== nN[0];) eN++;
      if (eN === RN.length) return wN(NN, nN);
      const tN = (0, VN.l)(VN.Q, XN, [iN(NN, nN)]),
        ON = null === tN ? "" : function(NN) {
          let nN = NN.length,
            eN = 0;
          for (; eN < gN.length && nN > gN.length && NN[nN - gN.length + eN] === gN[eN];) eN++;
          eN === gN.length && (nN -= gN.length);
          let tN = "",
            ON = !1;
          for (let VN = 0; VN < nN; VN++) {
            let nN = NN[VN];
            "+" === nN ? nN = " " : "%" === nN && (nN = "2" === NN[VN + 1] && "0" === NN[VN + 2] ? " " : "_", VN += 2), -1 !== uN(YN, nN) ? (tN += nN, ON = !1) : ON || (tN += "_", ON = !0)
          }
          return tN
        }(tN[1]);
      return "" === ON ? nN[0] : RN[eN].tag + " " + ON
    }

    function bN(NN, nN) {
      return (0, tN.I)(sN(NN, nN))
    }

    function GN(NN, nN, eN) {
      const VN = (0, ON.h)(NN);
      let KN = 0;
      for (; KN < eN && -1 === uN(VN, nN[KN]);) KN++;
      return (0, tN.j)(sN(VN, KN < eN ? nN[KN] : null))
    }

    function sN(NN, nN) {
      var eN;
      const tN = /[^\n]+/g,
        ON = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        KN = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let HN = null,
        FN = null,
        fN = (0, VN.l)(VN.Q, tN, [NN]);
      for (; null !== fN;) {
        const eN = (0, VN.l)(VN.Q, ON, [fN[0]]),
          rN = null === nN ? -1 : uN(fN[0], nN);
        if (-1 !== rN) {
          if (null !== eN) return ZN(fN[0], eN);
          const NN = hN(fN[0], rN),
            nN = (0, VN.l)(VN.Q, BN, [fN[0]]),
            tN = null !== (0, VN.l)(VN.Q, jN, [NN]) ? NN : null === nN ? null : nN[1],
            ON = null === tN ? null : (0, VN.l)(VN.Q, KN, [tN]);
          if (null !== ON && "" !== ON[1]) return ON[1]
        }
        null !== eN && (null === HN ? HN = eN[0] : null === FN && eN[0] !== HN && (FN = wN(fN[0], eN))), fN = (0, VN.l)(VN.Q, tN, [NN])
      }
      return null !== (eN = FN) && void 0 !== eN ? eN : null === HN ? "none" : "own"
    }
    const cN = /:(\d+):(\d+)\)?$/;

    function oN(NN, nN) {
      const eN = (0, VN.l)(VN.Q, cN, [nN]);
      return null === eN ? NN : NN + ":" + eN[1] + ":" + eN[2]
    }

    function yN(NN) {
      const nN = /[^\n]+/g,
        eN = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let tN = null,
        ON = "",
        KN = !1,
        HN = (0, VN.l)(VN.Q, nN, [NN]);
      for (; null !== HN;) {
        const FN = (0, VN.l)(VN.Q, eN, [HN[0]]),
          fN = null === FN ? (0, VN.l)(VN.Q, BN, [HN[0]]) : null,
          rN = null !== fN && null !== (0, VN.l)(VN.Q, jN, [fN[1]]) && 0 !== uN(fN[1], "wasm:") ? fN[1] : null;
        if (null === tN) null !== FN ? (tN = FN[2], ON = FN[4]) : null !== rN && (tN = "");
        else if (null !== FN) {
          if (KN = !0, "" !== FN[1]) return {
            reader: "inline",
            frame: oN("blob", HN[0])
          };
          if (FN[2] !== tN) {
            const NN = "moz-extension" === FN[3] || "safari-web-extension" === FN[3];
            let nN = "";
            for (let eN = 0; eN < FN[5].length && eN < 20; eN++) nN += FN[5][eN];
            return {
              reader: NN ? FN[3] : FN[2],
              frame: oN("" === nN ? "-" : nN, HN[0])
            }
          }
          if (FN[4] !== ON) return {
            reader: "inline",
            frame: oN("inline", HN[0])
          }
        } else if (null !== rN) {
          const NN = -1 !== uN(HN[0], "userscript") || -1 !== uN(HN[0], ".user.js");
          return {
            reader: NN ? "userscript" : "inline",
            frame: oN(NN ? "userscript" : "eval", HN[0])
          }
        }
        HN = (0, VN.l)(VN.Q, nN, [NN])
      }
      const FN = KN ? "own" : "unknown";
      return {
        reader: FN,
        frame: FN
      }
    }

    function CN(NN) {
      return (0, tN.i)(LN(yN(NN).reader, NN))
    }

    function MN(NN, nN) {
      return (0, tN.e)(kN(nN), yN(NN).frame)
    }

    function DN(NN, nN) {
      if (null === NN) return null;
      let eN = "";
      for (let tN = uN(NN, "://") + 3; tN < NN.length && "/" !== NN[tN]; tN++) eN += NN[tN];
      return (0, tN.n)(eN, nN)
    }
    const pN = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function vN(NN) {
      let nN = "",
        eN = 0,
        tN = 0;
      for (let ON = 0; ON <= NN.length; ON++)
        if (ON === NN.length || "\n" === NN[ON]) {
          let KN = "";
          for (let nN = tN; nN < ON; nN++) KN += NN[nN];
          if (1 === eN && null !== (0, VN.l)(VN.Q, pN, [KN])) {
            tN = ON + 1;
            continue
          }
          1 === eN ? eN = 2 : 0 === eN && -1 !== uN(KN, "://") && (eN = 1), nN += KN + "\n", tN = ON + 1
        } return nN
    }

    function IN(NN) {
      const nN = vN(NN);
      return (0, tN.C)(LN(yN(nN).reader, nN))
    }

    function SN(NN, nN) {
      return (0, tN.A)(kN(nN), yN(vN(NN)).frame)
    }

    function kN(NN) {
      if ("string" !== typeof NN || 0 === NN.length) return "-";
      let nN = 2166136261;
      const eN = NN.length < 4096 ? NN.length : 4096;
      for (let ON = 0; ON <= eN; ON++) nN ^= ON === eN ? NN.length : (0, VN.l)(VN.bb, NN, [ON]), nN = nN + (nN << 1) + (nN << 4) + (nN << 7) + (nN << 8) + (nN << 24) >>> 0;
      let tN = "";
      for (let ON = 28; ON >= 0; ON -= 4) tN += "0123456789abcdef" [nN >>> ON & 15];
      return tN
    }
  },
  39770: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37248: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      g: () => tN
    });
    const tN = "bloxd-wasm-joined",
      ON = "bloxd-wasm-first-view"
  },
  45442: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      followPageUiPack: () => yd,
      loadGameAheadOfCode: () => df,
      packForGame: () => od,
      playWasmGame: () => xd,
      prefetchWasmPreviews: () => Of,
      setGamePackConfirm: () => Zr,
      startWasmPlay: () => vd,
      startWasmPreviews: () => tf
    });
    var tN = eN(888),
      ON = eN(1478),
      VN = eN(730),
      uN = eN(43423),
      KN = eN(2428),
      HN = eN(27),
      FN = eN(6759),
      fN = eN(1635),
      rN = eN(2134),
      dN = eN(1650),
      LN = eN(37587),
      BN = eN(1542),
      jN = eN(11840),
      TN = eN(880),
      hN = eN(5419),
      RN = eN(2271),
      XN = eN(5440);
    let YN = null,
      gN = null,
      JN = null,
      iN = !1,
      wN = "previews",
      ZN = null,
      bN = !1,
      GN = 0;

    function sN(NN) {
      wN = NN
    }

    function cN(NN) {
      var nN;
      const eN = NN instanceof Error ? NN.name : null;
      return null !== (nN = TN.c.find((NN => NN === eN))) && void 0 !== nN ? nN : "other"
    }

    function oN() {
      YN ??= performance.now()
    }

    function yN(NN) {
      gN ??= performance.now(), ZN = NN, GN > 0 && CN()
    }

    function CN() {
      null !== gN && null !== ZN && (0, BN.I)("wasm_loaded", gN, `${ZN}:${(0,hN.p)()}`)
    }
    const MN = {
      ready: () => {
        RN.d.markAdmissionAwaited()
      },
      adEnded: () => {
        RN.d.markJoinAdEnded()
      },
      admitted: () => {
        RN.d.markAdmitted()
      }
    };
    var DN = eN(43585),
      pN = eN(43533),
      vN = eN(40539),
      IN = eN(1862),
      SN = eN(43396),
      kN = eN(11792),
      UN = eN(8963),
      QN = eN(44303),
      lN = eN(7204),
      xN = eN(40084),
      aN = eN(45392),
      PN = eN(45335);
    const EN = {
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

    function mN(NN) {
      const nN = {
        ...aN.e[NN]
      };
      for (const eN of Object.keys(EN[NN])) delete nN[eN];
      return nN
    }

    function WN() {
      var NN, nN;
      return null === (NN = null === (nN = (0, xN.i)()) || void 0 === nN ? void 0 : nN.localPlayerAlive()) || void 0 === NN || NN
    }

    function zN() {
      var NN, nN;
      return null !== (NN = null === (nN = (0, xN.i)()) || void 0 === nN ? void 0 : nN.localDeaths()) && void 0 !== NN ? NN : null
    }
    const qN = {
        current: WN,
        watch: NN => {
          let nN = WN(),
            eN = zN();
          return (0, lN.u)((() => {
            const tN = WN(),
              ON = zN(),
              VN = null !== ON && null !== eN && ON !== eN;
            eN = ON, VN ? (nN || NN(!0), NN(!1), tN && NN(!0), nN = tN) : tN !== nN && (nN = tN, NN(tN))
          }))
        }
      },
      AN = {
        states: {
          ...mN("states"),
          localPlayerAlive: qN
        },
        events: {
          ...mN("events"),
          localPlayerAliveSet: {
            watch: qN.watch
          }
        },
        commands: {
          ...mN("commands"),
          respawn: () => {
            var NN;
            null === (NN = (0, xN.i)()) || void 0 === NN || NN.respawn()
          },
          playEmote: NN => {
            var nN;
            null === (nN = (0, xN.i)()) || void 0 === nN || nN.send(PN.c.PlayEmote, (0, PN.I)({
              Nr: NN
            }))
          },
          applyTemporaryThirdPerson: NN => {
            var nN;
            let {
              durationMs: eN
            } = NN;
            null === (nN = (0, xN.i)()) || void 0 === nN || nN.thirdPersonFor(eN)
          },
          bindCustomButtonKeys: NN => {
            var nN;
            null === (nN = (0, xN.i)()) || void 0 === nN || nN.bindCustomButtonKeys(NN)
          },
          pressCustomButton: NN => {
            var nN;
            let {
              id: eN,
              down: tN
            } = NN;
            null === (nN = (0, xN.i)()) || void 0 === nN || nN.pressCustomButton(eN, tN)
          },
          setLookSensitivity: () => {},
          wakeUp: NN => {
            const nN = (0, PN.U)({
                Uf: NN
              }),
              eN = () => {
                const NN = (0, xN.i)();
                return !(null !== NN && void 0 !== NN && NN.isSessionLive) || NN.send(PN.c.StopSleeping, nN)
              };
            if (!eN()) {
              const NN = (0, lN.u)((() => {
                eN() && NN()
              }))
            }
          },
          setCameraZoom: NN => {
            var nN;
            null === (nN = (0, xN.i)()) || void 0 === nN || nN.setCameraZoom(NN)
          }
        },
        queries: mN("queries"),
        lookups: {
          ...mN("lookups"),
          cameraZoom: () => {
            var NN, nN;
            return null !== (NN = null === (nN = (0, xN.i)()) || void 0 === nN ? void 0 : nN.cameraZoom()) && void 0 !== NN ? NN : 0
          }
        }
      };
    var Nn = eN(40110),
      nn = eN(40088),
      en = eN(40095),
      tn = eN(45451),
      On = eN(1490),
      Vn = eN(133),
      un = eN(6476),
      Kn = eN(3175),
      Hn = eN(1406);
    const Fn = {
      qH: () => (0, On.d)(),
      inbuiltOverwritten: () => un.f,
      reflectApplyHit: () => Hn.b,
      definerHit: () => Vn.currentUrl.c,
      emitReplaced: () => (0, HN.d)(),
      confirmMesh: () => (0, Kn.c)(),
      confirmMeshHitStack: () => (0, Kn.g)()
    };
    var fn = eN(40116),
      rn = eN(45457);
    var dn = eN(21),
      Ln = eN(2435),
      Bn = eN(2400),
      jn = eN(2507),
      Tn = eN(1441),
      hn = eN(1485),
      Rn = eN(39894);

    function Xn() {
      return hn.f.get().getCurrentLanguageCode()
    }

    function Yn(NN) {
      const nN = () => {
        NN({
          translate: (NN, nN) => (0, Tn.u)(Xn(), NN, nN),
          keyBindingText: NN => {
            const nN = (0, Bn.p)(NN, dn.d.get("isTouchScreen"));
            return null !== nN ? (0, Tn.x)(Xn(), nN.translationKey, nN.params) : (0, Bn.l)((0, Bn.n)(NN))
          },
          socialBadge: jn.h,
          hiddenNames: Ln.d.shown,
          loadsFontRest: (0, Rn.b)(Xn())
        })
      };
      let eN = !1;
      const tN = () => {
        const NN = Xn();
        (0, Tn.k)(NN).then((() => {
          eN || NN !== Xn() || nN()
        }))
      };
      let ON = (0, jn.j)();
      nN(), tN();
      const VN = [(0, hn.j)((() => {
        nN(), tN()
      })), (0, HN.l)("customBindingsChanged", nN), (0, HN.l)("appManagerUpdated|isTouchScreen", nN), (0, jn.e)((() => {
        const NN = (0, jn.j)();
        NN !== ON && (ON = NN, nN())
      })), Ln.d.subscribe(nN)];
      return () => {
        eN = !0;
        for (const NN of VN) NN()
      }
    }
    var gn = eN(1445),
      Jn = eN(6398),
      wn = eN(40165);
    const Zn = {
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
      wasmScreens: gn.wasmScreens
    };
    let bn = null;

    function Gn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === bn ? function(NN) {
        var nN, eN;
        let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [ON, VN] = NN.split(":"), uN = null !== (nN = null === (eN = Zn[ON]) || void 0 === eN ? void 0 : eN[VN]) && void 0 !== nN ? nN : NN;
        return uN.replace(/\{\{(\w+)\}\}/g, ((NN, nN) => {
          var eN;
          return null !== (eN = tN[nN]) && void 0 !== eN ? eN : NN
        }))
      }(NN, nN) : bn(NN, nN)
    }

    function sn(NN, nN) {
      (0, Jn.b)();
      const eN = document.createElement("div");
      eN.setAttribute("role", "alertdialog"), eN.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const tN = document.createElement("div");
      tN.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const ON = document.createElement("h2");
      ON.textContent = Gn(NN.title);
      const VN = document.createElement("p");
      if (VN.textContent = Gn(NN.help, NN.helpValues), VN.style.whiteSpace = "pre-line", tN.append(ON, VN), NN.discordLink) {
        const NN = document.createElement("a");
        NN.href = wn.b, NN.target = "_blank", NN.rel = "noreferrer", NN.style.color = "#8ab4ff", NN.textContent = Gn("wasmScreens:reportOnDiscord"), tN.append(NN)
      }
      const uN = document.createElement("div");
      return uN.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", tN.append(uN), eN.append(tN), document.body.append(eN), new Promise((tN => {
        const ON = NN => {
            null === nN || void 0 === nN || nN.removeEventListener("abort", VN), eN.remove(), tN(NN)
          },
          VN = () => {
            ON(!1)
          };
        null === nN || void 0 === nN || nN.addEventListener("abort", VN, {
          once: !0
        });
        const KN = (NN, nN) => {
          const eN = document.createElement("button");
          eN.textContent = Gn(NN), eN.style.cssText = "padding:0.5rem 1.25rem;font:inherit", eN.addEventListener("click", (() => {
            ON(nN)
          })), uN.append(eN)
        };
        null !== NN.cancel && KN(NN.cancel, !1), KN(NN.confirm, !0)
      }))
    }
    var cn = eN(11784),
      yn = eN(748),
      Cn = eN(757),
      Mn = eN(2473),
      Dn = eN(435),
      pn = eN(3143),
      vn = eN(39685),
      In = eN(3145),
      Sn = eN(43044),
      kn = eN(7024),
      Un = eN(45415),
      Qn = eN(1100),
      xn = eN(1060),
      an = eN(1089),
      Pn = eN(5458),
      En = eN(2468),
      mn = eN(3184),
      Wn = eN(40542),
      zn = eN(935);
    var qn = eN(5746);
    let An = null;
    var Ne = eN(1448),
      ne = eN(1459),
      ee = eN(2284),
      te = eN(6321),
      Oe = eN(6386),
      Ve = eN(5936),
      ue = eN(73),
      Ke = eN(1017),
      He = eN(1091),
      Fe = eN(1010),
      fe = eN(37307),
      re = eN(997),
      de = eN(45463),
      Le = eN(7210),
      Be = eN(6336);
    var je = eN(6344),
      Te = eN(40);

    function he(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var eN;
        const tN = nN(),
          ON = NN ? tN.getContext("webgl") : tN.getContext("webgl2");
        return null !== ON && (null === (eN = ON.getExtension("WEBGL_lose_context")) || void 0 === eN || eN.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Re = eN(39689),
      Xe = eN(1546),
      Ye = eN(40517);
    const ge = "[bloxd-wasm-client]",
      Je = [6e4, 12e4];
    let ie, we = null;

    function Ze(NN, nN) {
      clearTimeout(ie), we = NN;
      const eN = (NN, tN, ON) => {
        ie = setTimeout((() => {
          const {
            due: ON,
            filledBefore: VN
          } = (0, Re.c)(), uN = function(NN, nN, eN) {
            if (!(0, Ye.c)()) return "gate";
            const tN = NN.joined();
            return null === tN ? "no-game" : tN !== we ? "other-game" : NN.halted() ? "halted" : nN > 0 ? null : eN > 0 ? "filled-before" : "none-listed"
          }(nN, ON, VN);
          if ((0, Xe.logClientMeasurement)("wasm_cache_fill", {
              due: ON,
              filledBefore: VN,
              atS: tN / 1e3
            }, {
              result: null !== uN && void 0 !== uN ? uN : "filling"
            }), null === uN) {
            console.info(`${ge} wasm cache fill: downloading ${ON} module(s) for the HTTP cache, ${tN/1e3} s after playable`);
            const NN = performance.now();
            return void(0, Re.g)().then((nN => {
              let {
                downloaded: eN,
                failed: tN
              } = nN;
              const ON = (0, Re.c)().due,
                VN = Math.round(performance.now() - NN),
                uN = tN > 0 ? "failed" : ON > 0 ? "left" : "filled";
              (0, Xe.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: eN,
                failed: tN,
                left: ON,
                ms: VN
              }, {
                result: uN
              }), console.info(`${ge} wasm cache fill ${uN}: ${eN} downloaded, ${tN} failed, ${ON} still due, ${VN} ms`)
            }))
          }
          const KN = "gate" === uN ? void 0 : Je[NN + 1],
            HN = `${ge} wasm cache fill skipped: ${uN}, ${tN/1e3} s after playable, ${`${ON} module(s) due, ${VN} filled before`}${void 0===KN?"":"; checking again later"}`;
          "none-listed" === uN || "filled-before" === uN ? console.info(HN) : "gate" !== uN && console.warn(HN), void 0 !== KN && eN(NN + 1, KN, KN - tN)
        }), ON)
      };
      eN(0, Je[0], Je[0])
    }
    var be = eN(1211);
    var Ge = eN(41883),
      se = eN(45465);
    class ce {
      constructor(NN, nN, eN) {
        this.showView = NN, this.holdForAd = nN, this.render = eN
      }
      pointerUnlockRequestsChanged() {
        (0, de.z)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, de.o)())
        }]
      }
      setGameViewShown(NN) {
        this.showView(NN)
      }
      setGameView(NN) {
        (0, se.l)(NN)
      }
      videoAdHold(NN, nN) {
        this.holdForAd(NN, nN)
      }
      gameRender() {
        return this.render()
      }
    }
    class oe {
      leave(NN) {
        ! function(NN) {
          if (null !== (0, dN.b)().websocketUrl) try {
            (0, lN.K)().leaveGame(NN)
          } finally {
            (0, dN.q)({
              websocketUrl: null
            })
          }
        }(NN)
      }
      isReplay() {
        return !1
      }
    }
    class ye {
      constructor(NN) {
        this.workMs = NN
      }
      watchFrameStarts(NN) {
        return (0, lN.o)(NN)
      }
      watchFrames(NN) {
        return (0, lN.m)(NN)
      }
      watchTicks(NN) {
        return (0, lN.u)(NN)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Ce = eN(40174),
      Me = eN(1655),
      De = eN(45468);

    function pe(NN) {
      return NN >= 0 ? Math.min(1, NN) : 0
    }

    function ve(NN, nN) {
      const {
        fade: eN
      } = NN;
      return null === eN || nN - eN.at >= eN.ms ? NN.volume : eN.from + (NN.volume - eN.from) * Math.max(0, (nN - eN.at) / eN.ms)
    }

    function Ie(NN) {
      const nN = Object.entries(NN),
        eN = new Uint32Array(nN.length);
      let tN = 0;
      for (const [uN, [, KN]] of nN.entries()) eN[uN] = KN.length, tN += KN.length;
      const ON = new Float64Array(3 * tN);
      let VN = 0;
      for (const [, uN] of nN)
        for (const NN of uN) ON.set(NN, VN), VN += 3;
      return {
        blocks: nN.map((NN => {
          let [nN] = NN;
          return nN
        })).join("\0"),
        counts: eN,
        values: ON
      }
    }
    class Se {
      constructor(NN, nN) {
        this.core = NN, this.warn = nN, this.latest = 0
      }
      async feed() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ke;
        const nN = ++this.latest;
        let eN;
        try {
          eN = await NN()
        } catch (tN) {
          return void(this.core.isStopped || nN !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", tN))
        }
        nN === this.latest && (this.core.setBlockColours(eN) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function ke() {
      return Ie((await eN.e(268).then((() => eN(37637)))).averageColors)
    }
    var Ue = eN(7215),
      Qe = eN(7217),
      le = eN(40038),
      xe = eN(5710),
      ae = eN(39641),
      Pe = eN(40003),
      Ee = eN(740),
      me = eN(41215),
      We = eN(738),
      ze = eN(448),
      qe = eN(39941);
    const Ae = [3e4, 12e4, 3e5];
    class Nt extends Error {}
    const nt = {
      mobTypes: Ee.m,
      vehicleTypes: me.b,
      mobAiStates: Ee.l,
      playerPoses: We.n
    };
    var et = eN(39927),
      tt = eN(39948),
      Ot = eN(39963),
      Vt = eN(40030),
      ut = eN(5410),
      Kt = eN(1271),
      Ht = eN(45473),
      Ft = eN(45477),
      ft = eN(3207),
      rt = eN(43387),
      dt = eN(7235),
      Lt = eN(3970);
    const Bt = Lt.v.KeysDisabled | Lt.v.LookFrozen | Lt.v.ClicksSuppressed,
      jt = ft.k;
    var Tt = (0, Ft.d)("resumingConn");
    class ht {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = NN, this.now = nN, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Tt, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new rt.d({
          reconnect: NN => this.reconnect(NN),
          isLive: () => NN.isLive(),
          onReconnected: nN => {
            this.landed = nN, NN.onReconnected(nN), this.landIfResumed()
          },
          onGaveUp: (nN, eN) => {
            this.abortAttempt(), NN.onGaveUp(nN, eN)
          },
          freeze: nN => {
            NN.Rk(nN), (0, dt.h)(Bt, nN ? Bt : 0, "reconnectFreeze")
          },
          releaseSeat: NN => {
            this.releaseSeat(NN)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Ht.d)(this, Tt)[Tt]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(NN) {
        let {
          conn: nN,
          graceMs: eN,
          sessionBased: tN,
          replayOffer: ON
        } = NN;
        this.session.onInitialInfo(eN, tN), this.isResuming() && (this.initialInfoConn = nN, this.initialInfoOffer = ON, this.landIfResumed())
      }
      onResumeComplete(NN) {
        0 !== NN && (NN === (0, Ht.d)(this, Tt)[Tt] ? ((0, Ht.d)(this, Tt)[Tt] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = NN))
      }
      onDropped(NN) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Ht.d)(this, Tt)[Tt] = 0, this.session.onConnectionLost(NN)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Ht.d)(this, Tt)[Tt] = 0, this.session.end()
      }
      reconnect(NN) {
        const nN = this.attempt;
        if (null !== nN && this.awaitingJoinRoom(nN)) return nN.result;
        this.abortAttempt();
        const eN = new AbortController,
          tN = this.drops,
          ON = {
            attachedAt: null
          },
          VN = this.shell.reconnect(NN, eN.signal, (() => {
            ON.attachedAt = this.now()
          })).then((NN => {
            if (this.clearAttempt(uN), this.drops !== tN) throw new Error("the resumed room dropped before its attempt settled");
            return NN
          }), (NN => {
            throw this.clearAttempt(uN), NN
          })),
          uN = {
            abort: eN,
            socket: ON,
            result: VN
          };
        return this.attempt = uN, VN
      }
      clearAttempt(NN) {
        this.attempt === NN && (this.attempt = null)
      }
      abortAttempt() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const nN = this.attempt;
        this.attempt = null, null === nN || void 0 === nN || nN.abort.abort(NN)
      }
      awaitingJoinRoom(NN) {
        const nN = NN.socket.attachedAt;
        return null !== nN && this.now() - nN < jt
      }
      releaseSeat(NN) {
        const nN = this.attempt,
          eN = null !== nN && this.awaitingJoinRoom(nN);
        this.abortAttempt(new nn.q), eN || this.shell.releaseSeat(NN)
      }
      landIfResumed() {
        const NN = this.landed;
        if (null !== NN && NN.conn === this.initialInfoConn) {
          const nN = this.initialInfoOffer && this.completedEarlyConn !== NN.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !nN) return void this.session.onResumed();
          (0, Ht.d)(this, Tt)[Tt] = NN.conn, this.session.onResuming()
        }
      }
    }
    var Rt = eN(43390),
      Xt = eN(45484),
      Yt = eN(39976),
      gt = eN(39967),
      Jt = eN(2788),
      it = eN(2378),
      wt = eN(6179),
      Zt = eN(40010),
      bt = eN(7470);

    function Gt(NN) {
      let {
        pack: nN,
        gameSource: eN
      } = NN;
      if (null !== eN && "" !== eN) return `game:${eN}`;
      if (null === nN) return "default";
      const {
        id: tN,
        version: ON
      } = nN.metaData;
      if (tN !== Jt.s.CUSTOM) return `${tN}@${ON}`;
      const VN = [];
      for (const uN of [nN.textureOverrides, nN.modelOverrides, nN.animations])
        for (const [NN, nN] of Object.entries(null !== uN && void 0 !== uN ? uN : {})) VN.push(`${NN}:${nN.length}`);
      return `${tN}:${(0,it.s)(VN.join())}`
    }
    var st = eN(6378),
      ct = eN(5726),
      ot = eN(45492),
      yt = eN(1069),
      Ct = eN(5731),
      Mt = eN(125),
      Dt = eN(5508),
      pt = eN(5472),
      vt = eN(5496),
      It = eN(5480),
      St = eN(6454),
      kt = eN(6191),
      Ut = eN(40071),
      Qt = eN(40066),
      lt = eN(40077);
    const xt = Qe.V.ChunkRequested | Qe.V.ChunkStored | Qe.V.MeshLanded | Qe.V.PlayerChunk | Qe.V.WorldgenQueued | Qe.V.WorldgenGenerated;
    var Pt = eN(5918),
      Et = eN(41162),
      mt = eN(3976),
      Wt = eN(2004),
      zt = eN(2082),
      qt = eN(1531),
      At = eN(4495),
      NO = eN(787),
      nO = eN(847),
      eO = eN(6406),
      tO = eN(43417),
      OO = eN(3985),
      VO = eN(7226),
      uO = eN(2892),
      KO = eN(45500);
    const HO = 1e3 / 72;
    class FO {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(NN, nN, eN) {
        if (null !== this.fell) return null;
        if (!eN) return this.leftPlay(), null;
        const tN = this.lastMs;
        if (this.lastMs = NN, null === tN) return null;
        const ON = NN - tN;
        if (!(ON > 0) || ON > 5e3) return this.leftPlay(), this.lastMs = NN, null;
        this.started = !0, this.playMs += ON, this.sinceEnteredMs += ON, this.windowMs += ON, this.intervals.push(ON);
        const VN = ON > 25,
          uN = "drawn" !== nN;
        return this.late += VN ? 1 : 0, this.undrawn += uN ? 1 : 0, this.hitches += VN || uN ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const NN = this.intervals.length,
          nN = fO(this.intervals),
          eN = this.late / NN,
          tN = this.undrawn / NN,
          ON = nN <= 20 && this.hitches / NN >= .2,
          VN = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), VN ? (this.badInRow = ON ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: nN,
          lateShare: eN,
          undrawnShare: tN
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function fO(NN) {
      var nN;
      const eN = [...NN].sort(((NN, nN) => NN - nN));
      return null !== (nN = eN[eN.length >> 1]) && void 0 !== nN ? nN : Number.NaN
    }
    const rO = 1e3,
      dO = {
        look: 1 / 0,
        press: 1 / 0
      };
    let LO = null,
      BO = !1;

    function jO(NN, nN) {
      if (!BO) return;
      null !== LO && LO[nN ? "lookStamps" : "pressStamps"]++;
      const eN = nN ? "look" : "press";
      NN < dO[eN] && (dO[eN] = NN)
    }

    function TO(NN, nN, eN, tN) {
      if ("mid_frames" !== nN) return NN;
      const {
        parts: ON,
        overridden: VN
      } = (0, It.h)();
      if (!ON.has("transfer")) return console.info(`[mid frames] parts ${[...ON].join(",")||"none"}: no transfer`), NN;
      VN && console.info(`[mid frames] parts ${[...ON].join(",")}`);
      const uN = eN ? tN ? function() {
        var NN;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const nN = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === nN || void 0 === nN || null === (NN = nN.getExtension("WEBGL_lose_context")) || void 0 === NN || NN.loseContext(), null !== nN
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== uN ? (console.info(`[mid frames] none this session: ${uN}`), NN) : NN.transferControlToOffscreen()
    }
    class hO {
      constructor() {
        this.element = null
      }
      set(NN) {
        if (NN === (null !== this.element)) return;
        var nN;
        if (!NN) return null === (nN = this.element) || void 0 === nN || nN.remove(), void(this.element = null);
        const eN = document.createElement("div");
        eN.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(eN), eN.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = eN
      }
    }
    class RO {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = NN, this.sumMs = 0, this.count = 0
      }
      add(NN) {
        this.sumMs += NN, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * NN) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class XO {
      constructor(NN, nN, eN) {
        var tN, ON;
        this.arm = NN, this.offscreen = nN, this.host = eN, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new hO, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, uO.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new RO(null === (tN = this.lagSamples) || void 0 === tN ? void 0 : tN.raf), this.lagMid = new RO(null === (ON = this.lagSamples) || void 0 === ON ? void 0 : ON.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new FO, this.drewMid = !1;
        const {
          parts: VN,
          overridden: uN
        } = (0, It.h)();
        this.parts = VN, this.partsOverridden = uN, this.since = performance.now(), BO = !0, dO.look = 1 / 0, dO.press = 1 / 0, null !== this.lagSamples && (LO = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(NN, nN, eN, tN) {
          window.__bloxdMidFrameLag = () => ({
            arm: NN,
            offscreen: nN,
            raf: YO(eN.raf),
            mid: YO(eN.mid),
            counts: {
              ...tN
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, LO))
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
      holds(NN, nN) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && NN && !(0, KO.i)(rO, nN)
      }
      animationFrame(NN) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(NN - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = NN
      }
      afterAnimationFrame(NN, nN, eN) {
        const tN = performance.now();
        "drawn" === nN && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, tN, !0));
        const ON = this.host.inGame(),
          VN = this.fallBackWatch.frame(NN, nN, ON && !document.hidden);
        if (null !== VN && this.fallBack(VN), this.hold.set(this.holds(ON, tN)), tN - this.since >= 6e4 && this.Yr(tN), !this.drawsMids) return;
        const uN = this.intervalMs(),
          KN = this.skipWhy(ON, uN, nN, tN - eN, tN);
        null === KN ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, NN + uN / 2 - tN))) : this.skip(KN)
      }
      fallBack(NN) {
        this.clearTimer(),
          function(NN, nN, eN) {
            (0, Xe.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(NN.playMs / 1e3),
              median_ms: Math.round(10 * NN.medianMs) / 10,
              late_pct: Math.round(100 * NN.lateShare),
              undrawn_pct: Math.round(100 * NN.undrawnShare)
            }, {
              ...eN,
              drew: nN ? "yes" : "no"
            }), (0, BN.D)({
              value: nN ? "midfb_drew" : "midfb_shadow",
              playMs: NN.playMs
            })
          }(NN, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), BO = !1, this.Yr(performance.now())
      }
      skipWhy(NN, nN, eN, tN, ON) {
        return NN ? document.hidden ? "hidden" : (0, KO.i)(rO, ON) ? "projected" : nN >= HO && nN <= 20 ? "paced" === eN ? "gpu_paced" : Math.max(tN, this.midCostMs) > nN / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, KO.i)(rO, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const NN = performance.now(),
          nN = this.host.runMid(NN);
        switch (this.midCostMs = performance.now() - NN, nN) {
          case Ue.Ib.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Ue.Ib.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Ue.Ib.NotDrawn:
            this.skip("not_drawn");
            break;
          case Ue.Ib.Refused:
            this.skip("refused"), this.countRefusal(NN)
        }
      }
      intervalMs() {
        return fO(this.intervals)
      }
      skip(NN) {
        var nN;
        this.skips.set(NN, (null !== (nN = this.skips.get(NN)) && void 0 !== nN ? nN : 0) + 1), null !== this.lagSamples && this.count(`skip_${NN}`)
      }
      countRefusal(NN) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const nN = this.host.midRefusal(NN);
        0 === nN && this.count("refused_unexplained");
        for (let eN = 0; eN < 32; eN++) nN & 1 << eN && this.count(`refused_bit_${eN}`)
      }
      count(NN) {
        var nN;
        null !== this.lagSamples && null !== LO && (LO[NN] = (null !== (nN = LO[NN]) && void 0 !== nN ? nN : 0) + 1)
      }
      drew(NN, nN, eN) {
        const tN = eN ? Math.min(dO.look, dO.press) : dO.look;
        tN !== 1 / 0 && NN.add(nN - tN), dO.look = 1 / 0, eN && (dO.press = 1 / 0)
      }
      Yr(NN) {
        var nN, eN;
        const tN = (NN - this.since) / 1e3;
        if (0 === this.rafDrawn || tN <= 0) return void(this.since = NN);
        const ON = this.intervalMs(),
          VN = {
            seconds: Math.round(tN),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / tN * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(ON) ? Math.round(10 * ON) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [uN, KN] of this.skips) VN[`skip_${uN}`] = KN;
        (0, Xe.logClientMeasurement)("mid_frames", VN, this.tags), this.since = NN, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new RO(null === (nN = this.lagSamples) || void 0 === nN ? void 0 : nN.raf), this.lagMid = new RO(null === (eN = this.lagSamples) || void 0 === eN ? void 0 : eN.mid)
      }
    }

    function YO(NN) {
      const nN = [...NN].sort(((NN, nN) => NN - nN)),
        eN = NN => {
          var eN;
          return 0 === nN.length ? null : null !== (eN = nN[Math.min(nN.length - 1, Math.ceil(NN * nN.length) - 1)]) && void 0 !== eN ? eN : null
        };
      return {
        n: nN.length,
        p50: eN(.5),
        p90: eN(.9),
        p99: eN(.99)
      }
    }
    const gO = new Set([Ue.ob.KeyDown, Ue.ob.MouseMove, Ue.ob.MouseDown, Ue.ob.Wheel, Ue.ob.TouchStart, Ue.ob.TouchMove]);

    function JO(NN) {
      return (NN.shiftKey ? Ue.Mb.Shift : 0) | (NN.ctrlKey ? Ue.Mb.Ctrl : 0) | (NN.altKey ? Ue.Mb.Alt : 0) | (NN.metaKey ? Ue.Mb.Meta : 0) | ("repeat" in NN && NN.repeat ? Ue.Mb.Repeat : 0) | (NN.isTrusted ? 0 : Ue.Mb.Untrusted | function(NN) {
        try {
          const {
            editable: nN,
            outsideView: eN
          } = (0, tO.f)(NN.target);
          return (nN ? Ue.Mb.UntrustedEditable : 0) | (eN ? Ue.Mb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(NN))
    }

    function iO(NN) {
      return "touchOnly" !== (0, NO.b)() && "function" === typeof NN.requestPointerLock && !(0, At.e)(navigator.userAgent)
    }

    function wO(NN) {
      return 0 === NN.button ? NN.altKey ? VO.m["Alt+Left Click"] : VO.m.Mouse1 : 1 === NN.button ? VO.m.Mouse2 : VO.m.Mouse3
    }

    function ZO(NN) {
      return 1 === NN ? 4 : 2 === NN ? 2 : 1 << NN
    }
    const bO = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      GO = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      sO = 32768,
      cO = 1;

    function oO(NN) {
      return Math.min(Math.max(Math.round(NN), 0), 65535)
    }

    function yO(NN, nN, eN) {
      const tN = [],
        ON = (NN, nN, eN, ON) => {
          const VN = NN => {
            (0, zt.t)(NN) || eN(NN)
          };
          NN.addEventListener(nN, VN, ON), tN.push((() => {
            NN.removeEventListener(nN, VN, ON)
          }))
        },
        VN = {
          capture: !0,
          passive: !0
        },
        uN = (NN, eN, tN, ON, VN) => (!(0, OO.e)() || !gO.has(NN)) && (nN(NN, eN, tN, ON, VN), !0),
        KN = () => document.pointerLockElement === NN,
        HN = (0, nO.d)(),
        FN = NN => {
          NN.ctrlKey && eN.ctrlCombosAreGames() && !(0, dt.d)(NN.target) && NN.preventDefault()
        },
        fN = (NN, tN, ON) => {
          eN.inspect(NN, tN, !1), nN(Ue.ob.KeyUp, tN, 0, 0, (0, mt.t)(ON, NN.timeStamp)), eN.keyReleased(tN)
        },
        rN = new Map,
        dN = (NN, nN, eN) => NN[eN] || ("AltRight" === nN || "ControlLeft" === nN) && NN.getModifierState("AltGraph"),
        LN = new Map,
        BN = () => {
          rN.clear(), LN.clear()
        },
        jN = NN => {
          if (NN.isTrusted && document.hasFocus())
            for (const [nN, eN] of LN) LN.delete(nN), dN(NN, nN, eN) || (rN.delete(nN), fN(NN, VO.m[nN], JO(NN)))
        };
      NN.tabIndex = -1;
      let TN = 0,
        hN = 0;
      const RN = () => {
          const nN = NN.getBoundingClientRect();
          TN = nN.left, hN = nN.top
        },
        XN = !eN.canLock(),
        YN = XN && (0, At.e)(navigator.userAgent);
      let gN = "mouse";
      const JN = () => !KN() && ("mouse" === gN || !eN.touchUiShown()),
        iN = (NN, nN, eN) => {
          const tN = (oO(NN.clientX - TN) | oO(NN.clientY - hN) << 16) >>> 0;
          uN(Ue.ob.MouseMove, Ue.Ob.Point, nN, eN, tN)
        };
      let wN = !1,
        ZN = 0;
      const bN = () => {
        wN && (wN = !1, eN.viewShown() && (0, de.Q)())
      };
      tN.push((() => {
        clearTimeout(ZN)
      })), ON(window, "keydown", (NN => {
        "Escape" === NN.key ? (0, de.F)(!0) : NN.repeat || (0, dt.d)(NN.target) || (wN = !0, clearTimeout(ZN), ZN = window.setTimeout(bN, 0))
      }), VN), ON(window, "keydown", (NN => {
        bN(), FN(NN), jN(NN);
        const nN = VO.m[NN.code];
        if ("number" !== typeof nN || !eN.viewShown()) return;
        const tN = (0, dt.d)(NN.target);
        tN || !eN.prevents(nN) && !bO.has(NN.code) || NN.preventDefault(), NN.repeat || eN.inspect(NN, nN, !0), uN(Ue.ob.KeyDown, nN, 0, 0, (0, mt.t)(JO(NN), NN.timeStamp)) && rN.set(NN.code, nN), tN || eN.keyPressed(nN)
      }), {
        capture: !1,
        passive: !1
      }), ON(window, "keyup", (NN => {
        "Escape" === NN.key && (0, de.F)(!1), FN(NN), rN.delete(NN.code), LN.delete(NN.code), jN(NN);
        const nN = VO.m[NN.code];
        "number" === typeof nN && fN(NN, nN, JO(NN))
      }), {
        capture: !0,
        passive: !1
      }), ON(window, "mousemove", (NN => {
        "mouse" === gN && JN() ? iN(NN, NN.movementX, NN.movementY) : KN() ? (jO(NN.timeStamp, !0), uN(Ue.ob.MouseMove, Ue.Ob.Stamped, NN.movementX, NN.movementY, (0, mt.t)(0, NN.timeStamp))) : uN(Ue.ob.MouseMove, 0, NN.movementX, NN.movementY, 0)
      }), VN);
      let GN = 0,
        sN = 0;
      const cN = [];
      let oN = 0,
        yN = !1;
      const CN = (NN, tN) => {
          var ON;
          const VN = tN <= 2 ? null !== (ON = cN[tN]) && void 0 !== ON ? ON : wO(NN) : void 0;
          void 0 !== VN && eN.inspect(NN, VN, !1), nN(Ue.ob.MouseUp, tN, NN.clientX, NN.clientY, (0, mt.t)(JO(NN), NN.timeStamp)), void 0 !== VN && eN.keyReleased(VN)
        },
        MN = (NN, nN, eN) => {
          const tN = NN.isTrusted && "number" === typeof NN.buttons;
          if (eN && (oN = tN && 0 !== (NN.buttons & ZO(nN)) ? oN | 1 << nN : oN & ~(1 << nN)), !tN) return; - 1 === nN && 0 !== NN.buttons && (yN = !0);
          const ON = (sN | GN) & oN;
          if (0 !== ON && (-1 !== nN || yN))
            for (let VN = 0; ON >> VN !== 0; VN++) {
              const eN = 1 << VN;
              VN !== nN && 0 !== (ON & eN) && 0 === (NN.buttons & ZO(VN)) && (oN &= ~eN, GN &= ~eN, 0 !== (sN & eN) && (sN &= ~eN, CN(NN, VN)))
            }
        };
      let DN = !1,
        pN = !1;
      ON(NN, "mousedown", (NN => {
        if ((0, OO.e)()) return;
        jN(NN), MN(NN, NN.button, !0);
        const tN = 1 << NN.button;
        if (!KN() && (0, de.O)() && (0, de.f)() && (pN = !0, !DN)) return void(GN |= tN);
        GN &= ~tN;
        const ON = NN.button <= 2 ? wO(NN) : void 0;
        void 0 !== ON && (cN[NN.button] = ON, eN.inspect(NN, ON, !0)), JN() && iN(NN, 0, 0), nN(Ue.ob.MouseDown, NN.button, NN.clientX, NN.clientY, (0, mt.t)(JO(NN), NN.timeStamp)), sN |= tN, void 0 !== ON && eN.keyPressed(ON)
      }), VN), ON(window, "mouseup", (NN => {
        jN(NN), MN(NN, NN.button, !1);
        const nN = 1 << NN.button,
          eN = 0 !== (GN & ~sN & nN);
        GN &= ~nN, sN &= ~nN, eN || CN(NN, NN.button)
      }), VN), ON(NN, "contextmenu", (NN => {
        NN.preventDefault()
      }), {
        passive: !1
      });
      const vN = NN => {
        (KN() || (0, de.k)() && (0, qt.A)()) && (NN.ctrlKey || HN && !document.fullscreenElement) && NN.preventDefault()
      };
      ON(NN, "wheel", (NN => {
        vN(NN), jN(NN), MN(NN, -1, !1), uN(Ue.ob.Wheel, NN.deltaMode, NN.deltaX, NN.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const IN = {
          capture: !0,
          passive: !1
        },
        SN = NN => {
          NN ? window.addEventListener("wheel", vN, IN) : window.removeEventListener("wheel", vN, IN)
        };
      SN((0, de.k)()), tN.push((0, de.u)(SN)), tN.push((() => {
        SN(!1)
      }));
      const kN = new Map,
        UN = new Set,
        QN = NN => {
          const nN = "stylus" === NN.touchType;
          for (const eN of kN.values())
            if (!eN.touched && (nN || Math.abs(NN.clientX - eN.x) <= cO && Math.abs(NN.clientY - eN.y) <= cO)) return eN.touched = !0, !0;
          return !1
        },
        lN = NN => 32767 & NN,
        xN = new Set,
        aN = NN => eN => {
          jO(eN.timeStamp, NN === Ue.ob.TouchMove);
          const tN = (0, mt.t)(JO(eN), eN.timeStamp);
          NN !== Ue.ob.TouchStart && NN !== Ue.ob.TouchMove || ((NN, eN) => {
            const tN = NN.touches;
            if (tN)
              for (const ON of xN) {
                let NN = !1;
                for (let nN = 0; nN < tN.length && !NN; nN++) NN = lN(tN[nN].identifier) === ON;
                NN || (xN.delete(ON), nN(Ue.ob.TouchCancel, ON, 0, 0, eN))
              }
          })(eN, tN);
          const ON = eN.changedTouches;
          for (let nN = 0; nN < ON.length; nN++) {
            const eN = ON[nN];
            if (NN === Ue.ob.TouchStart && QN(eN) && UN.add(eN.identifier), UN.has(eN.identifier)) {
              NN !== Ue.ob.TouchEnd && NN !== Ue.ob.TouchCancel || UN.delete(eN.identifier);
              continue
            }
            const VN = lN(eN.identifier),
              KN = uN(NN, VN, eN.clientX - TN, eN.clientY - hN, tN);
            NN === Ue.ob.TouchStart ? KN && xN.add(VN) : NN !== Ue.ob.TouchMove && xN.delete(VN)
          }
        },
        PN = aN(Ue.ob.TouchStart);
      ON(NN, "touchstart", (NN => {
        NN.preventDefault(), (0, OO.e)() || (eN.touchStarting(), PN(NN))
      }), {
        passive: !1
      }), ON(NN, "touchmove", aN(Ue.ob.TouchMove), VN), ON(NN, "touchend", aN(Ue.ob.TouchEnd), VN), ON(NN, "touchcancel", aN(Ue.ob.TouchCancel), VN);
      const EN = NN => sO | 32767 & NN,
        mN = (NN, nN) => {
          uN(NN, EN(nN.pointerId), nN.clientX - TN, nN.clientY - hN, (0, mt.t)(JO(nN), nN.timeStamp))
        };
      ON(window, "pointerdown", (nN => {
        gN = nN.pointerType, "mouse" === nN.pointerType && nN.target !== NN && eN.viewShown() && (0, de.T)()
      }), VN), ON(NN, "pointerdown", (NN => {
        "pen" === NN.pointerType && 0 === NN.button && (0, de.k)() && (0, qt.A)() && (NN.preventDefault(), (0, OO.e)() || (kN.set(NN.pointerId, {
          x: NN.clientX,
          y: NN.clientY,
          touched: !1
        }), eN.touchStarting(), mN(Ue.ob.TouchStart, NN)))
      }), {
        passive: !1
      }), ON(window, "pointermove", (NN => {
        gN = (NN => YN && "touch" === NN.pointerType && 0 === NN.buttons)(NN) ? "mouse" : NN.pointerType, kN.has(NN.pointerId) && mN(Ue.ob.TouchMove, NN), "mouse" !== gN && JN() && iN(NN, 0, 0)
      }), VN);
      const WN = NN => nN => {
        kN.delete(nN.pointerId) && mN(NN, nN)
      };
      ON(window, "pointerup", WN(Ue.ob.TouchEnd), VN), ON(window, "pointercancel", WN(Ue.ob.TouchCancel), VN);
      let zN = 0,
        qN = !1;
      const AN = () => {
          zN = 0, qN && eN.coverHeld() || (RN(), eN.resized())
        },
        Nn = () => {
          if (qN && eN.coverHeld()) return;
          const NN = eN.sizeCanvas();
          null !== NN && (qN = !0, nN(Ue.ob.Resize, 0, NN.cssWidth, NN.cssHeight, (0, mt.l)(NN.renderScale))), RN(), eN.resized(), 0 === zN && (zN = requestAnimationFrame(AN))
        };
      ON(window, "resize", Nn, VN), tN.push(eN.watchRenderScale(Nn)), tN.push((() => {
        cancelAnimationFrame(zN)
      })), ON(window, "focus", (NN => {
        NN.isTrusted && (nN(Ue.ob.Focus, 0, 0, 0, 0), eN.viewShown() && (0, de.T)())
      }), {
        passive: !0
      });
      const nn = () => {
          (0, de.F)(!1), GN = 0
        },
        en = () => {
          xN.clear(), kN.clear(), UN.clear()
        };
      let tn = 0,
        On = 0;
      ON(window, "blur", (tN => {
        nn(), (0, de.h)();
        for (const NN of rN.keys()) {
          const nN = GO.get(NN);
          void 0 !== nN && LN.set(NN, nN)
        }
        tN.isTrusted && ((NN => {
          for (const [eN, tN] of kN) nN(Ue.ob.TouchCancel, EN(eN), tN.x, tN.y, (0, mt.t)(0, NN));
          kN.clear()
        })(tN.timeStamp), nN(Ue.ob.Blur, Ue.o.KeepTouches, 0, 0, 0)), HN && tN.isTrusted && ((0, eO.h)((() => (0, qt.A)() && eN.viewShown()), (() => {
          NN.focus({
            preventScroll: !0
          })
        })), clearTimeout(On), On = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const NN of rN.values()) fN(tN, NN, 0);
            BN()
          }
        }), eO.c)), clearTimeout(tn), tn = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, qt.A)() && eN.viewShown() && NN.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), tN.push((() => {
        clearTimeout(tn), clearTimeout(On), (0, eO.g)()
      })), ON(window, "mousedown", (nN => {
        HN && nN.isTrusted && !document.hasFocus() && (0, qt.A)() && eN.viewShown() && (window.focus(), NN.focus({
          preventScroll: !0
        }))
      }), VN), ON(document, "visibilitychange", (() => {
        document.hidden ? (nN(Ue.ob.Blur, 0, 0, 0, 0), en()) : document.hasFocus() && nN(Ue.ob.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), tN.push((0, OO.g)((() => {
        nn(), nN(Ue.ob.Blur, Ue.o.Release, 0, 0, 0), eN.keysReleased(), BN(), sN = 0, en(), nN(Ue.ob.Joystick, 0, 0, 0, 0), document.hasFocus() && nN(Ue.ob.Focus, 0, 0, 0, 0)
      })));
      const Vn = () => XN && !(0, de.k)() ? Ue.oc.Lockless : Ue.oc.Released,
        un = () => {
          KN() && (DN = !1, pN = !1), nN(Ue.ob.PointerLock, KN() ? Ue.oc.Locked : Vn(), 0, 0, 0), (0, de.M)(KN())
        };
      return ON(document, "pointerlockchange", un, {
        passive: !0
      }), ON(document, "pointerlockerror", (() => {
        DN ||= pN, pN = !1, (0, de.s)()
      }), {
        passive: !0
      }), XN && tN.push((0, de.u)((() => {
        nN(Ue.ob.PointerLock, Vn(), 0, 0, 0)
      }))), Nn(), nN(document.hasFocus() ? Ue.ob.Focus : Ue.ob.Blur, 0, 0, 0, 0), un(), () => {
        for (const NN of tN.splice(0)) NN()
      }
    }
    var CO = eN(5600),
      MO = eN(37335),
      DO = eN(37328),
      pO = eN(65);
    const vO = new Map(VO.e.map(((NN, nN) => [NN, nN]))),
      IO = ["jump", "primary-fire", "alt-fire"],
      SO = ["primary-fire", "alt-fire"];

    function kO(NN) {
      return `${pO.e}${NN}`
    }
    const UO = ["forward", "backward", "left", "right", "sprint", "jump"];

    function QO(NN) {
      const nN = [];
      for (const eN of NN) {
        const NN = "string" === typeof eN ? VO.m[eN] : void 0;
        "number" === typeof NN && nN.push(NN)
      }
      return nN
    }
    class lO {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [NN, nN] of Object.entries(VO.h)) this.keys.set(NN, nN);
        this.updateKeySets()
      }
      prevents(NN) {
        return this.preventKeys.has(NN)
      }
      moves(NN) {
        return this.movementKeys.has(NN)
      }
      checks(NN, nN) {
        return (nN ? this.checkedDown : this.checkedUp).has(NN)
      }
      sync(NN, nN) {
        for (const [eN, tN] of this.keys) {
          const ON = NN(kO(eN)),
            VN = Array.isArray(ON) ? QO(ON) : VO.h[eN];
          (VN.length !== tN.length || VN.some(((NN, nN) => NN !== tN[nN]))) && this.bind(eN, VN, nN)
        }
      }
      bind(NN, nN, eN) {
        const tN = vO.get(NN);
        if (void 0 !== tN) {
          eN(Ue.ob.Binding, 0, 0, 0, tN | Ue.n.Clear << 8);
          for (const VN of [...nN, ...null !== (ON = VO.k[NN]) && void 0 !== ON ? ON : []]) {
            var ON;
            eN(Ue.ob.Binding, VN, 0, 0, tN | Ue.n.Add << 8)
          }
          this.keys.set(NN, nN), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const tN of VO.p)
          for (const nN of null !== (NN = this.keys.get(VO.e[tN])) && void 0 !== NN ? NN : []) {
            var NN;
            this.preventKeys.add(nN)
          }
        this.movementKeys.clear();
        for (const tN of UO)
          for (const NN of null !== (nN = this.keys.get(tN)) && void 0 !== nN ? nN : []) {
            var nN;
            this.movementKeys.add(NN)
          }
        for (const [tN, ON] of [
            [this.checkedDown, IO],
            [this.checkedUp, SO]
          ]) {
          tN.clear();
          for (const NN of ON)
            for (const nN of null !== (eN = this.keys.get(NN)) && void 0 !== eN ? eN : []) {
              var eN;
              tN.add(nN)
            }
        }
      }
    }
    var xO = eN(7222),
      aO = eN(40781);
    const PO = "[bloxd-wasm-client]";

    function EO() {
      return "inGame" === dn.d.get("gameState") && !(0, Wt.v)()
    }
    let mO = null;

    function WO(NN, nN) {
      mO && nN.writePendingInput() && mO.push(function(NN, nN) {
        let eN = "";
        for (const tN of nN) eN += tN.toString(16).padStart(2, "0");
        return eN ? `${NN} ${eN}` : String(NN)
      }(NN, nN.rings.input.written()))
    }
    const zO = [];

    function qO(NN, nN, eN, tN) {
      NN === Ue.U.InputAction && tN === Ue.kb && zO.push(nN.getUint32(eN, !0))
    }
    var AO = eN(45502),
      NV = eN(39998);
    const nV = 6e4,
      eV = 3e5;
    var tV = eN(6114);
    var OV = eN(40119),
      VV = eN(45504),
      uV = eN(12);

    function KV(NN, nN) {
      const eN = uV.ib.encode(nN);
      ! function(NN, nN) {
        let eN = nN >= 0 ? 2 * nN : 2 * -nN - 1;
        for (; eN >= 128;) NN.push(eN % 128 | 128), eN = Math.floor(eN / 128);
        NN.push(eN)
      }(NN, eN.length);
      for (const tN of eN) NN.push(tN)
    }
    let HV, FV, fV;
    (() => {
      const NN = ["length", 0, 2, 245, 1, void 0, "p", "c", 23, "e", "resolv", "then", "postCo", "okies", "(c=ak(<~F$VU'", "9f)~><&85dBPL", "-module/from", "?", "b", 160, "d", 234, 5, 3, "g", 148, 4, "h", "a", 60, "=", ";", !1, 125, !0, 79, 35, 186, 7, 6];

      function nN() {}
      const tN = (NN[1], uV[NN[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        ON = (NN[1], uV[NN[6]])("QkFCWUxPTg=="),
        VN = (NN[1], uV[NN[6]])("QW5kZXNpdGU="),
        uN = (NN[1], uV[NN[6]])("U21vb3RoIEdyYW5pdGU="),
        KN = (NN[1], uV[NN[6]])("RGlvcml0ZQ=="),
        HN = async (tN, ON, VN, uN) => {
          "Y90EkX" in nN && function(...nN) {
            fN(nN[NN[0]] = NN[1], nN[NN[7]] = NN[14] + NN[15] + NN[16], nN[-NN[8]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + NN[17], nN[NN[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", nN[NN[7]].match(nN[-NN[8]] + nN[NN[2]]))
          }();
          const [{
            clientSideServerUrls: KN
          }, {
            HttpPayloadType: HN,
            ["postJsonWithMetricsCookiesAndCustomRespons" + NN[9]]: FN
          }] = await Promise.all([Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(1448))), Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(1375)))]), rN = KN.getHttpUrlFromWebSocketUrl(tN.endpoint), dN = null === tN[NN[12] + NN[13]] ? NN[5] : await tN[NN[12] + NN[13]]();
          await FN("" + rN + ON, VN, {
            retries: uN
          }, HN.blob, dN)
        };
      HV = async (eN, tN) => {
        "Hv6UoT" in nN && function(...nN) {
          fN(nN[NN[0]] = NN[1], nN[NN[18]] = NN[14] + NN[15] + NN[16], nN[-NN[19]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + NN[17], nN[NN[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", nN[NN[18]].match(nN[-NN[19]] + nN[NN[2]]))
        }();
        const ON = function(NN, nN, eN, tN) {
          const ON = [];
          KV(ON, NN), KV(ON, nN), KV(ON, eN);
          for (const VN of tN) ON.push(VN);
          return ON
        }(eN.game, eN.lobby, eN.sessionId, tN);
        try {
          function VN(...nN) {
            nN[NN[0]] = NN[1]
          }
          "TuCBt4" + NN[9] in nN && VN(), await HN(eN, "/persisted/keep-alive", {
            type: "Lr",
            data: ON
          }, NN[23])
        } catch (KN) {
          console.warn(KN)
        }
      };
      const FN = (...eN) => (eN[NN[0]] = NN[2], "aInmEY" + NN[9] in nN && function(...nN) {
        fN(nN[NN[0]] = NN[1], nN[NN[28]] = function(...nN) {
          for (fN(nN[NN[0]] = NN[4], nN[NN[4]] = NN[1], nN[NN[18]] = {}, nN[NN[23]] = NN[1], nN[NN[26]] = NN[1], nN[NN[22]] = NN[1], nN[-NN[25]] = nN[NN[1]].length), nN[NN[24]] = NN[1]; nN[NN[24]] < nN[-NN[25]]; nN[NN[24]]++) {
            for (fN(nN[NN[18]] = {}, nN[NN[23]] = NN[1], nN[NN[26]] = NN[4]), nN[NN[27]] = nN[NN[24]] + NN[4]; nN[NN[27]] < nN[-NN[25]]; nN[NN[27]]++) nN[NN[1]][nN[NN[24]]].x !== nN[NN[1]][nN[NN[27]]].x || nN[NN[1]][nN[NN[24]]].y !== nN[NN[1]][nN[NN[27]]].y ? (nN[NN[1]][nN[NN[24]]].y === nN[NN[1]][nN[NN[27]]].y ? nN[NN[22]] = Number.MAX_SAFE_INTEGER : nN[NN[22]] = (nN[NN[1]][nN[NN[24]]].x - nN[NN[1]][nN[NN[27]]].x) / (nN[NN[1]][nN[NN[24]]].y - nN[NN[1]][nN[NN[27]]].y), nN[NN[18]][nN[NN[22]]] || (nN[NN[18]][nN[NN[22]]] = NN[1]), fN(nN[NN[18]][nN[NN[22]]]++, nN[NN[23]] = Math.max(nN[NN[23]], nN[NN[18]][nN[NN[22]]]))) : nN[NN[26]]++;
            fN(nN[NN[23]] += nN[NN[26]], nN[NN[4]] = Math.max(nN[NN[4]], nN[NN[23]]))
          }
          return nN[NN[4]]
        }, console.log(nN[NN[28]]))
      }(), Object.getOwnPropertyDescriptor(eN[NN[1]], eN[NN[4]]));

      function fN() {
        fN = function() {}
      }
      FV = () => {
        if ((NN[1], uV.E)(), FN(navigator, tN) !== NN[5]) {
          function eN(...nN) {
            nN[NN[0]] = NN[1]
          }
          return "nYlAVa2" in nN && eN(), VN
        }
        if (FN(window, ON) === NN[5]) {
          function HN(...nN) {
            function eN(...nN) {
              if (nN[NN[0]] = NN[4], !nN[NN[1]]) return -NN[4];
              const tN = eN(nN[NN[1]].left),
                ON = eN(nN[NN[1]].right),
                VN = Math.abs(tN - ON);
              if (tN === 1 / 0 || ON === 1 / 0 || VN > NN[4]) return 1 / 0;
              return Math.max(tN, ON) + NN[4]
            }
            nN[NN[0]] = NN[1], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...nN) {
                nN[NN[0]] = NN[4];
                const eN = {};
                for (let tN of nN[NN[1]].replace(/[^w]/g, "").toLowerCase()) eN[tN] = eN[tN] + NN[4] || NN[4];
                return eN
              },
              isAnagrams: function(...nN) {
                nN[NN[0]] = NN[2];
                const eN = buildCharMap(nN[NN[1]]),
                  tN = buildCharMap(nN[NN[4]]);
                for (let ON in eN)
                  if (eN[ON] !== tN[ON]) return NN[32];
                return Object.keys(eN).length !== Object.keys(tN).length ? NN[32] : NN[34]
              },
              isBalanced: function(...nN) {
                return nN[NN[0]] = NN[4], eN(nN[NN[1]]) !== 1 / 0
              },
              getHeightBalanced: eN
            }
          }
          return "K45L5_" in nN && HN(), uN
        }
        return KN
      }, fV = async tN => {
        "Vqhndb" in nN && function(...nN) {
          fN(nN[NN[0]] = NN[1], nN[-NN[35]] = function(...eN) {
            return eN[NN[0]] = NN[2], nN[-NN[33]]({}, eN[NN[1]], eN[NN[4]])
          }, nN[-NN[33]] = function(...eN) {
            if (fN(eN[NN[0]] = NN[23], eN[NN[23]] = {}), eN[NN[1]][eN[NN[4]] + eN[NN[2]]] !== NN[5]) return eN[NN[1]][eN[NN[4]] + eN[NN[2]]];
            if (eN[NN[4]] === eN[NN[2]]) return NN[34];
            for (eN[NN[18]] = NN[1]; eN[NN[18]] < eN[NN[4]].length; eN[NN[18]]++) eN[NN[23]][eN[NN[4]][eN[NN[18]]]] === NN[5] && (eN[NN[23]][eN[NN[4]][eN[NN[18]]]] = NN[1]), eN[NN[23]][eN[NN[2]][eN[NN[18]]]] === NN[5] && (eN[NN[23]][eN[NN[2]][eN[NN[18]]]] = NN[1]), fN(eN[NN[23]][eN[NN[4]][eN[NN[18]]]]++, eN[NN[23]][eN[NN[2]][eN[NN[18]]]]--);
            for (eN[-NN[35]] in eN[NN[23]])
              if (eN[NN[23]][eN[-NN[35]]] !== NN[1]) return eN[NN[1]][eN[NN[4]] + eN[NN[2]]] = NN[32], NN[32];
            for (eN[NN[20]] = NN[4]; eN[NN[20]] < eN[NN[4]].length; eN[NN[20]]++)
              if (nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(NN[1], eN[NN[20]]), eN[NN[2]].substr(NN[1], eN[NN[20]])) && nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(eN[NN[20]]), eN[NN[2]].substr(eN[NN[20]])) || nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(NN[1], eN[NN[20]]), eN[NN[2]].substr(eN[NN[2]].length - eN[NN[20]])) && nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(eN[NN[20]]), eN[NN[2]].substr(NN[1], eN[NN[2]].length - eN[NN[20]]))) return eN[NN[1]][eN[NN[4]] + eN[NN[2]]] = NN[34], NN[34];
            return eN[NN[1]][eN[NN[4]] + eN[NN[2]]] = NN[32], NN[32]
          }, console.log(nN[-NN[35]]))
        }();
        try {
          const ON = FV(),
            {
              retryTransientHttpFailures: VN
            } = await Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(2190)));
          await VN("Block image post", (() => HN(tN, "/images/" + ON + ".png", {
            block: ON
          }, NN[1])), 8e3)
        } catch (uN) {
          function FN(...nN) {
            fN(nN[NN[0]] = NN[1], nN[NN[23]] = function(...eN) {
              return fN(eN[NN[0]] = NN[23], eN[-NN[36]] = {}), eN[NN[2]].length !== eN[NN[1]].length + eN[NN[4]].length ? NN[32] : nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], NN[1], NN[1], NN[1], eN[-NN[36]])
            }, nN[NN[37]] = function(...eN) {
              return fN(eN[NN[0]] = NN[38], eN[NN[38]] = NN[32]), eN[NN[22]] >= eN[NN[2]].length ? NN[34] : eN[NN[39]]["" + eN[NN[23]] + eN[NN[26]] + eN[NN[22]]] !== NN[5] ? eN[NN[39]]["" + eN[NN[23]] + eN[NN[26]] + eN[NN[22]]] : (eN[NN[2]][eN[NN[22]]] === eN[NN[1]][eN[NN[23]]] && eN[NN[2]][eN[NN[22]]] === eN[NN[4]][eN[NN[26]]] ? eN[NN[38]] = nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], eN[NN[23]] + NN[4], eN[NN[26]], eN[NN[22]] + NN[4], eN[NN[39]]) || nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], eN[NN[23]], eN[NN[26]] + NN[4], eN[NN[22]] + NN[4], eN[NN[39]]) : eN[NN[2]][eN[NN[22]]] === eN[NN[1]][eN[NN[23]]] ? eN[NN[38]] = nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], eN[NN[23]] + NN[4], eN[NN[26]], eN[NN[22]] + NN[4], eN[NN[39]]) : eN[NN[2]][eN[NN[22]]] === eN[NN[4]][eN[NN[26]]] && (eN[NN[38]] = nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], eN[NN[23]], eN[NN[26]] + NN[4], eN[NN[22]] + NN[4], eN[NN[39]])), eN[NN[39]]["" + eN[NN[23]] + eN[NN[26]] + eN[NN[22]]] = eN[NN[38]], eN[NN[38]])
            }, console.log(nN[NN[23]]))
          }
          "aFODtj" in nN && FN(), console.error("Block image post failed:", uN)
        }
      }
    })();
    var rV = eN(45453);
    const dV = 1e3 * rV.b.seatReservationSeconds - 3e3;
    class LV {
      constructor(NN) {
        var nN, eN, tN, ON;
        let VN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (nN = VN.wallNow) && void 0 !== nN ? nN : Date.now, this.monoNow = null !== (eN = VN.monoNow) && void 0 !== eN ? eN : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (tN = VN.sleep) && void 0 !== tN ? tN : ee.b, this.follow = new ne.c(VN.signal);
        const uN = null !== (ON = VN.fetch) && void 0 !== ON ? ON : fetch;
        this.seat = (0, Xt.h)(NN.endpoint, NN.roomName, NN.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (NN, nN) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), uN(NN, nN)),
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
      async take(NN) {
        if ("rematched" === this.use) return;
        (0, ne.u)(NN);
        const nN = "pending" !== this.request,
          eN = () => {
            this.abort((0, ne.f)(NN))
          };
        let tN;
        null === NN || void 0 === NN || NN.addEventListener("abort", eN, {
          once: !0
        });
        try {
          tN = await this.seat
        } catch (ON) {
          if ((0, ne.u)(NN), !nN) throw ON;
          return void(this.use = "lost")
        } finally {
          null === NN || void 0 === NN || NN.removeEventListener("abort", eN)
        }
        if ((0, ne.u)(NN), !(this.ageMs() > dV)) return this.use = "taken", tN;
        this.use = "renewed"
      }
      async reserveInstead(NN, nN) {
        try {
          return await NN()
        } catch (eN) {
          const ON = this.holdLeftMs();
          if (!(eN instanceof nn.l) || eN.code !== tN.b.duplicateLobbyNameError.code || 0 === ON) throw eN;
          return await this.sleep(ON + 500, nN), NN()
        }
      }
      release() {
        const {
          request: NN,
          use: nN
        } = this, eN = this.holdsNoSeat();
        return this.abort(), "taken" === nN || eN ? null : {
          unused: "unused" === nN ? "abandoned" : nN,
          answered: "answered" === NN,
          uE: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var NN;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const nN = null !== (NN = this.answeredAt) && void 0 !== NN ? NN : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          eN = Math.max(this.wallNow() - nN.wall, this.monoNow() - nN.mono);
        return Math.max(0, 1e3 * rV.b.seatReservationSeconds - eN)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(NN) {
        (0, ne.m)(this.follow.controller, NN)
      }
    }
    var BV = eN(39653),
      jV = eN(45513);
    const TV = [0, 1e3, 4e3],
      hV = TV.length,
      RV = new Uint8Array(0);
    class XV {
      constructor(NN) {
        if (this.options = NN, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === NN.module) return this.stopped = !0, void NN.fail("no wasm module for the meshing workers");
        NN.loadWorkers().then((NN => {
          if (this.stopped) return;
          const {
            count: nN
          } = NN;
          this.workers = NN;
          for (let eN = 0; eN < nN; eN++) this.slots.push({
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
          for (let eN = 0; eN < nN; eN++) this.start(eN)
        }), (NN => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", NN))
        }))
      }
      take(NN, nN, eN) {
        const tN = this.slots[nN];
        if (NN === Ue.de.Retire) return void(tN && !tN.gone && (this.endWorker(nN), tN.started = !1, this.giveUp(nN, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const ON = null === tN || void 0 === tN ? void 0 : tN.worker;
        if (!ON || !tN.started) return;
        const VN = eN.byteLength;
        let uN = null;
        NN === Ue.de.Mesh && tN.heapRetries > 0 && (tN.heapRetries--, uN = this.pooled(VN, !0)), uN ??= this.buffer(VN), new Uint8Array(uN, 0, VN).set(eN), ON.postMessage({
          type: "job",
          kind: NN,
          bytes: uN,
          len: VN
        }, [uN])
      }
      takeFailedMeshJobs() {
        const NN = this.failedJobs;
        return this.failedJobs = 0, NN
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let NN = 0; NN < this.slots.length; NN++) {
          const nN = this.slots[NN];
          gV(nN), nN.startsWithoutResult = 0, nN.trapsWithoutResult = 0, null !== nN.worker && (this.endWorker(NN), this.tellLost(NN))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let NN = 0; NN < this.slots.length; NN++) this.start(NN)
        }
      }
      stop() {
        this.stopped = !0;
        for (const nN of this.slots) {
          var NN;
          YV(nN), gV(nN), null === (NN = nN.worker) || void 0 === NN || NN.terminate(), nN.worker = null, nN.started = !1
        }
      }
      start(NN) {
        const nN = this.slots[NN];
        gV(nN);
        const {
          module: eN
        } = this.options, {
          workers: tN
        } = this;
        if (this.stopped || this.resting || nN.gone || null === eN || null === tN) return;
        if (nN.startsWithoutResult >= hV) return void this.giveUp(NN, `failed to start ${hV} times in a row`, "no meshing worker would start");
        let ON;
        nN.startsWithoutResult++;
        try {
          ON = tN.create()
        } catch (VN) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${NN} did not start`, VN), void this.failStart(NN, `it did not start: ${(0,BV.o)(VN)}`)
        }
        nN.worker = ON, ON.onmessage = eN => {
          let {
            data: tN
          } = eN;
          nN.worker === ON && this.onReply(NN, tN)
        }, ON.onmessageerror = () => {
          nN.worker === ON && this.lose(NN, "a reply could not be read")
        }, ON.onerror = eN => {
          eN.preventDefault(), nN.worker === ON && this.lose(NN, eN.message || "its script failed")
        };
        try {
          ON.postMessage({
            type: "start",
            module: eN,
            maxKeptLightStates: tN.maxKeptLightStates
          })
        } catch (VN) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${NN} could not be sent the module`, VN), ON.terminate(), nN.worker = null, void this.failStart(NN, `it could not be sent the module: ${(0,BV.o)(VN)}`)
        }
        nN.watch = new jV.f(jV.d, (nN => {
          this.lose(NN, (0, jV.g)(nN), (() => {
            this.options.onStartTimeout(nN)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(NN, nN) {
        const eN = this.slots[NN];
        switch (nN.type) {
          case "started":
            YV(eN), eN.started = !0, this.options.write(0, Ue.$d.WorkerStarted, 0, NN, 0, RV);
            break;
          case "lost":
            this.lose(NN, nN.reason);
            break;
          case "memory":
            var tN, ON;
            null === (tN = (ON = this.options).onMemoryStats) || void 0 === tN || tN.call(ON, NN, nN.stats);
            break;
          case "result": {
            const tN = nN.status === Ue.qb.Trapped;
            if (0 !== nN.jobId) {
              if (tN) this.countFailedJob(nN.outOfMemory, "light_trap", nN.trap);
              else if (eN.startsWithoutResult = 0, eN.trapsWithoutResult = 0, nN.status === Ue.qb.Refused) {
                const eN = function(NN) {
                  if (NN.byteLength < 32) return "(no reason)";
                  const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength),
                    eN = Math.min(nN.getUint32(28, !0), NN.byteLength - 28 - 4);
                  return (new TextDecoder).decode(NN.subarray(32, 32 + eN)).slice(0, 200)
                }(new Uint8Array(nN.bytes, 0, nN.len));
                this.countFailedJob(ae.e.test(eN), "light_refused_input", eN), this.logRefusal(NN, eN)
              }
              nN.status === Ue.qb.HeapRefused && (eN.heapRetries = Math.min(eN.heapRetries + 1, 4), this.logHeapRefusal(NN))
            }
            if (this.options.write(nN.jobId, Ue.$d.JobResult, nN.status, NN, nN.workerUs, new Uint8Array(nN.bytes, 0, nN.len)), this.recycle(nN.bytes), nN.spare && this.recycle(nN.spare), !tN) break;
            if (eN.startsWithoutResult = 0, 0 === nN.jobId) {
              this.lose(NN, `the tables trapped its wasm: ${nN.trap}`);
              break
            }
            eN.trapsWithoutResult++;
            const ON = eN.trapsWithoutResult > 6;
            eN.gone ||= ON, this.lose(NN, `a job trapped its wasm: ${nN.trap}`), ON && this.giveUp(NN, `trapped ${eN.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(NN, nN, eN) {
        if (NN) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(nN) || (this.faultsReported.add(nN), this.options.onLightFault(nN, eN));
        this.failedJobs++
      }
      logRefusal(NN, nN) {
        var eN;
        !this.refusals.has(nN) && this.refusals.size >= 16 && (nN = "(other reasons)");
        const tN = (null !== (eN = this.refusals.get(nN)) && void 0 !== eN ? eN : 0) + 1;
        this.refusals.set(nN, tN), (0, it.z)(tN) && console.warn(`[bloxd-wasm-client] meshing worker ${NN} refused a chunk (${tN} so far for this reason): ${nN}`)
      }
      logHeapRefusal(NN) {
        this.heapRefusals++, (0, it.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${NN} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(NN, nN, eN) {
        const tN = this.slots[NN];
        if (gV(tN), tN.gone = !0, tN.goneFor = {
            why: nN,
            failure: eN
          }, console.warn(`[bloxd-wasm-client] meshing worker ${NN} ${nN}: giving up on it`), this.slots.every((NN => NN.gone))) {
          this.stop();
          const NN = new Set(this.slots.map((NN => {
              var nN;
              return null === (nN = NN.goneFor) || void 0 === nN ? void 0 : nN.failure
            }))),
            nN = this.slots.map(((NN, nN) => {
              var eN, tN;
              return `worker ${nN} ${null!==(eN=null===(tN=NN.goneFor)||void 0===tN?void 0:tN.why)&&void 0!==eN?eN:"went"}`
            })),
            ON = 1 === NN.size ? eN : `no meshing worker is left (${nN.join(", ")})`;
          this.options.fail(null === tN.lastLoss ? ON : `${ON} (last loss: ${tN.lastLoss})`)
        }
      }
      lose(NN, nN, eN) {
        console.warn(`[bloxd-wasm-client] meshing worker ${NN} was lost: ${nN}`), this.endWorker(NN), this.slots[NN].lastLoss = nN, this.stopped || (eN ? eN() : this.options.onWorkerLost(nN), this.tellLost(NN), this.restart(NN))
      }
      failStart(NN, nN) {
        this.slots[NN].lastLoss = nN, this.options.onWorkerLost(nN), this.restart(NN)
      }
      restart(NN) {
        const nN = this.slots[NN],
          eN = nN.startsWithoutResult,
          tN = eN < TV.length ? TV[eN] : 0;
        0 !== tN ? nN.restartTimer = setTimeout((() => {
          nN.restartTimer = null, this.start(NN)
        }), tN) : this.start(NN)
      }
      endWorker(NN) {
        var nN, eN, tN;
        const ON = this.slots[NN];
        YV(ON), null === (nN = ON.worker) || void 0 === nN || nN.terminate(), ON.worker = null, ON.heapRetries = 0, null === (eN = (tN = this.options).onMemoryGone) || void 0 === eN || eN.call(tN, NN)
      }
      tellLost(NN) {
        const nN = this.slots[NN];
        nN.started && (nN.started = !1, this.options.write(0, Ue.$d.WorkerLost, 0, NN, 0, RV))
      }
      buffer(NN) {
        var nN;
        return null !== (nN = this.pooled(NN)) && void 0 !== nN ? nN : new ArrayBuffer(Math.max(16384, NN))
      }
      pooled(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = -1;
        for (let ON = 0; ON < this.pool.length; ON++) {
          const tN = this.pool[ON].byteLength;
          tN >= NN && (eN < 0 || (nN ? tN > this.pool[eN].byteLength : tN < this.pool[eN].byteLength)) && (eN = ON)
        }
        if (eN < 0) return null;
        const tN = this.pool[eN];
        return this.pool[eN] = this.pool[this.pool.length - 1], this.pool.pop(), tN
      }
      recycle(NN) {
        this.pool.length < 4 * this.slots.length && NN.byteLength > 0 && NN.byteLength <= 1048576 && this.pool.push(NN)
      }
    }

    function YV(NN) {
      var nN;
      null === (nN = NN.watch) || void 0 === nN || nN.cancel(), NN.watch = null
    }

    function gV(NN) {
      null !== NN.restartTimer && (clearTimeout(NN.restartTimer), NN.restartTimer = null)
    }
    var JV = eN(39989),
      iV = eN(40014),
      wV = eN(45520),
      ZV = eN(45523),
      bV = (eN(40041), eN(39726)),
      GV = eN(45532),
      sV = eN(40154);

    function cV(NN) {
      const nN = new Uint8Array(NN.length >> 2);
      for (let eN = 0; eN < nN.length; eN++) nN[eN] = NN[4 * eN + 3];
      return nN
    }
    async function oV(NN) {
      const nN = await (0, GV.h)(NN);
      try {
        const {
          width: NN,
          height: eN,
          pixels: tN
        } = (0, sV.m)(nN);
        return {
          width: NN,
          height: eN,
          alpha: cV(tN)
        }
      } finally {
        nN.close()
      }
    }
    class yV {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oV;
        this.session = NN, this.sources = nN, this.warn = eN, this.load = tN, this.nextPoll = 0, this.SB = !1, this.warned = new Set
      }
      drain(NN) {
        if (NN < this.nextPoll) return;
        this.nextPoll = NN + 250;
        const nN = this.session.sunShadowWantedTextures();
        if (nN)
          for (let eN = 0; eN + 1 < nN.length; eN += 2) this.hand(nN[eN], nN[eN + 1]);
        for (const eN of this.session.takeSunShadowWarnings()) this.warn(eN)
      }
      dispose() {
        this.SB = !0
      }
      async hand(NN, nN) {
        var eN, tN, ON, VN, uN;
        let KN, HN = null;
        try {
          if (HN = await this.sources.blockImageUrl(NN), null === HN) throw new Error(`block image ${NN} has no URL`);
          KN = await this.load(HN)
        } catch (fN) {
          var FN;
          const nN = null !== (FN = HN) && void 0 !== FN ? FN : `block image ${NN}`;
          this.warned.has(nN) || (this.warned.add(nN), this.warn(`sun shadow plane texture ${nN} didn't load: its blocks cast no shadow`, fN))
        }
        this.SB || this.session.setSunShadowTexture(NN, nN, null !== (eN = null === (tN = KN) || void 0 === tN ? void 0 : tN.width) && void 0 !== eN ? eN : 0, null !== (ON = null === (VN = KN) || void 0 === VN ? void 0 : VN.height) && void 0 !== ON ? ON : 0, null === (uN = KN) || void 0 === uN ? void 0 : uN.alpha)
      }
    }
    var CV = eN(39889),
      MV = eN(40136),
      DV = eN(45538),
      pV = eN(45546),
      vV = eN(40143),
      IV = eN(40150),
      SV = eN(37491),
      kV = eN(37273),
      UV = eN(45557);
    const QV = 8192,
      lV = new Set;
    const xV = new Set([...kV.b, "sceneDownload"]);
    var aV = eN(39922),
      PV = eN(45429);
    const EV = [1e3, 4e3],
      mV = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function WV(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mV,
        eN = 0,
        tN = !1,
        ON = null,
        VN = () => {};
      const uN = () => {
        const nN = new AbortController;
        ON = nN, NN.showScreen(nN.signal).then((NN => {
          nN.signal.aborted || (ON === nN && (ON = null), tN ||= !NN, VN())
        }))
      };
      let KN = 0;
      try {
        for (; KN < nN.length;) {
          null === ON && uN();
          const HN = new AbortController;
          if (VN = () => {
              HN.abort()
            }, await NN.sleep(nN[KN], HN.signal), tN) return {
            picked: null,
            tries: eN,
            gaveUp: !1
          };
          HN.signal.aborted || KN++, eN++;
          const FN = await NN.repick();
          if (tN) return {
            picked: null,
            tries: eN,
            gaveUp: !1
          };
          if (null !== FN) return {
            picked: FN,
            tries: eN,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: eN,
          gaveUp: !0
        }
      } finally {
        (() => {
          var NN;
          null === (NN = ON) || void 0 === NN || NN.abort(), ON = null
        })()
      }
    }
    var zV = eN(45559);
    const qV = new Uint8Array(0);
    let AV = null;

    function Nu(NN) {
      return {
        aux: Ue.ec.AdStart | (NN ? Ue.ec.PreventMovement : 0),
        payload: qV
      }
    }
    var nu = eN(37248),
      eu = eN(5421),
      tu = eN(963),
      Ou = eN(5516);
    class Vu {
      constructor(NN) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / NN
      }
      skips(NN, nN) {
        const eN = NN - this.lastSeenMs;
        if (this.lastSeenMs = NN, !nN) return this.dueMs = -1 / 0, !1;
        const tN = eN > 0 && eN <= 50 ? eN / 2 : 0;
        return NN < this.dueMs - tN || (this.dueMs = NN - this.dueMs > this.intervalMs ? NN + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const uu = "__bloxdSceneCapture";
    const Ku = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Hu = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Fu = eN(45567);
    class fu {
      constructor(NN) {
        var nN, eN;
        this.host = NN, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((NN => {
          this.landRequest = NN
        })), this.follow = NN => {
          let nN = NN;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const NN = null === this.requested && null !== nN;
            var eN;
            NN && (null === (eN = nN) || void 0 === eN || eN(null));
            const tN = await this.landing;
            var ON;
            null === tN && NN || (null === (ON = nN) || void 0 === ON || ON(tN))
          })), () => {
            nN = null
          }
        }, this.startRead = (eN = NN.store, eN.keys().then((NN => ({
          own: NN.includes(ct.c),
          oneShot: NN.includes(ct.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((NN => {
          let {
            own: nN,
            oneShot: eN
          } = NN;
          this.oneShotStored = eN, (nN || eN) && this.request()
        })), this.channel = (null !== (nN = NN.openChannel) && void 0 !== nN ? nN : ct.z)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var NN;
        if (null !== this.requested) return this.requested;
        null === (NN = this.channel) || void 0 === NN || NN.close(), this.channel = null;
        const nN = this.oneShotStored;
        return this.requested = function(NN, nN, eN) {
          return new Promise((nN => {
            nN(NN())
          })).catch((NN => (null !== nN && (0, ct.s)(nN), eN(NN), null)))
        }((() => this.host.load(nN).then((NN => (NN.setGamePackConfirm(this.confirm), this.landed = NN, NN)))), nN ? this.host.store : null, this.host.Yr), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var NN;
          return null !== (NN = this.requested) && void 0 !== NN ? NN : null
        }))
      }
      setGamePackConfirm(NN) {
        var nN;
        this.confirm = NN, null === (nN = this.landed) || void 0 === nN || nN.setGamePackConfirm(NN)
      }
    }
    var ru = eN(39770),
      du = eN(39980),
      Lu = eN(6474),
      Bu = eN(40282),
      ju = eN(42162);
    const Tu = Qe.ib + 1,
      hu = 4096 * Tu;
    class Ru {
      constructor(NN, nN) {
        this.log = NN, this.take = nN, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(NN, nN) {
        const eN = this.take();
        eN.length >= Qe.eb && eN[0] > 0 && (0, uO.l)("remesh", `${eN[0]} core records lost to a full log`);
        const tN = this.held;
        for (let ON = Qe.eb; ON + Qe.ib <= eN.length; ON += Qe.ib) {
          for (let NN = ON; NN < ON + Qe.ib; NN++) tN.push(eN[NN]);
          tN.push(NN)
        }
        if (nN || !(tN.length < hu)) {
          for (let nN = 0; nN < tN.length; nN += Tu) this.feed(nN, NN);
          tN.length = 0, nN && this.log.frame(NN)
        }
      }
      feed(NN, nN) {
        var eN;
        const tN = this.held,
          ON = (0, ju.e)(tN[NN + 1], tN[NN + 2], tN[NN + 3]),
          VN = tN[NN + 4],
          uN = tN[NN + Qe.ib];
        switch (tN[NN]) {
          case Qe.Nb.Edit:
            this.log.edit(ON, uN);
            break;
          case Qe.Nb.Sent:
            this.latest.set(ON, VN), this.log.sent(ON, VN, tN[NN + 5], tN[NN + 6], tN[NN + 7], null !== (eN = this.unshown.get(ON)) && void 0 !== eN ? eN : ju.b, uN);
            break;
          case Qe.Nb.Done: {
            this.log.received(VN, tN[NN + 5] / 1e3, uN);
            const nN = this.unshown.get(ON);
            void 0 === nN ? this.unshown.set(ON, [VN]) : nN.push(VN);
            break
          }
          case Qe.Nb.Failed: {
            const NN = this.latest.get(ON);
            void 0 !== NN && NN !== VN ? this.log.reassign(ON, VN, NN) : this.log.failed(VN), this.ended(ON, VN);
            break
          }
          case Qe.Nb.Shown:
            this.log.applied(ON, VN, nN), this.ended(ON, VN);
            break;
          case Qe.Nb.Replaced:
            this.log.reassign(ON, VN, tN[NN + 5]), this.ended(ON, VN);
            break;
          case Qe.Nb.Emptied:
            this.log.emptied(ON, nN);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${tN[NN]}`)
        }
      }
      ended(NN, nN) {
        this.latest.get(NN) === nN && this.latest.delete(NN);
        const eN = this.unshown.get(NN);
        if (void 0 === eN) return;
        const tN = eN.indexOf(nN);
        tN >= 0 && eN.splice(tN, 1), 0 === eN.length && this.unshown.delete(NN)
      }
    }
    let Xu = null;
    var Yu = eN(5702),
      gu = eN(44203);
    const Ju = "its script failed",
      iu = "the block and item tables did not load",
      wu = new Uint8Array(0);
    class Zu {
      constructor(NN) {
        this.options = NN, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== NN.module ? NN.write(0, Ue.$d.WorldgenStarted, 0, 0, wu) : this.giveUp()
      }
      take(NN, nN) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (NN === Ue.de.WorldgenSeed) {
            const NN = 0 === nN.byteLength ? null : this.options.decodeSettings(nN);
            null === NN ? this.release() : function(NN, nN) {
              if ((null === NN || void 0 === NN ? void 0 : NN.byteLength) !== nN.byteLength) return !1;
              for (let eN = 0; eN < NN.byteLength; eN++)
                if (NN[eN] !== nN[eN]) return !1;
              return !0
            }(this.seed, nN) || (this.seed = nN.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: NN
            }, []), null !== NN ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (NN === Ue.de.Generate) {
          var eN;
          const NN = new DataView(nN.buffer, nN.byteOffset, Ue.Xd),
            tN = null !== (eN = this.pool.pop()) && void 0 !== eN ? eN : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: NN.getUint32(0, !0),
            x: NN.getInt32(4, !0),
            y: NN.getInt32(8, !0),
            z: NN.getInt32(12, !0),
            bytes: tN
          }, [tN])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Ue.$d.WorldgenStarted, 0, 0, wu)))
      }
      stop() {
        var NN;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (NN = this.worker) || void 0 === NN || NN.terminate(), this.worker = null
      }
      post(NN, nN) {
        var eN;
        null !== this.held ? this.held.push({
          message: NN,
          transfer: nN
        }) : null === (eN = this.worker) || void 0 === eN || eN.postMessage(NN, nN)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var NN, nN, eN;
        this.endWatch(), null === (NN = this.worker) || void 0 === NN || NN.terminate(), this.worker = null, null === (nN = (eN = this.options).onMemoryGone) || void 0 === nN || nN.call(eN)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((NN => {
          this.createWorker = NN, this.wanted && this.start()
        }), (NN => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(NN))
        })))
      }
      start() {
        const {
          module: NN
        } = this.options, nN = this.createWorker;
        if (this.gone || null === NN || null === nN) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let eN;
        this.startsWithoutResult++;
        try {
          eN = nN()
        } catch (ON) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ON), this.lastLoss = `it did not start (${String(ON)})`, void this.start()
        }
        this.worker = eN, eN.onmessage = NN => {
          let {
            data: nN
          } = NN;
          this.worker === eN && this.onReply(eN, nN)
        }, eN.onerror = NN => {
          NN.preventDefault(), this.worker === eN && this.lose(NN.message || Ju)
        };
        try {
          eN.postMessage({
            type: "start",
            module: NN,
            Gr: tN.d.Gr
          })
        } catch (ON) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ON), this.lastLoss = `it could not be sent the module (${String(ON)})`, eN.terminate(), this.worker = null, void this.start()
        }
        this.watch = new jV.f(jV.e, (NN => {
          this.lose((0, jV.g)(NN), (() => {
            this.options.onStartTimeout(NN)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(NN, nN) {
        switch (nN.type) {
          case "started": {
            this.endWatch();
            const nN = this.held;
            if (null === nN) {
              this.coreWaits = !1, this.options.write(0, Ue.$d.WorldgenStarted, 0, 0, wu);
              break
            }
            this.held = null;
            for (const {
                message: eN,
                transfer: tN
              }
              of nN) NN.postMessage(eN, tN);
            break
          }
          case "lost":
            this.lose(nN.reason);
            break;
          case "memory":
            var eN, tN;
            null === (eN = (tN = this.options).onMemoryStats) || void 0 === eN || eN.call(tN, nN.stats);
            break;
          case "result":
            this.generated = !0, nN.status !== Ue.qb.Trapped && (this.startsWithoutResult = 0), this.options.write(nN.ticket, Ue.$d.WorldgenResult, nN.status, nN.workerUs, new Uint8Array(nN.bytes, 0, nN.len)), this.recycle(nN.bytes), nN.spare && this.recycle(nN.spare)
        }
      }
      lose(NN, nN) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${NN}`), this.lastLoss = NN, this.endWorker(), this.gone || (nN ? nN() : this.options.onWorkerLost(NN, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Ue.$d.WorldgenLost, Ue.ge.Lost, 0, wu), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Ue.$d.WorldgenLost, Ue.ge.Gone, 0, wu)
      }
      endWatch() {
        var NN;
        null === (NN = this.watch) || void 0 === NN || NN.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: NN
            }
            of this.held) "generate" === NN.type && this.recycle(NN.bytes);
          this.held.length = 0
        }
      }
      recycle(NN) {
        this.pool.length < 16 && NN.byteLength > 0 && NN.byteLength <= 16384 && this.pool.push(NN)
      }
    }
    var bu = eN(41922),
      Gu = eN(56),
      su = eN(3172),
      cu = eN(45399),
      ou = eN(45570),
      yu = eN(40057),
      Cu = eN(41914);
    const Mu = (NN, nN) => NN.includes(nN),
      Du = NN => {
        try {
          return NN()
        } catch {
          return !1
        }
      },
      pu = -1,
      vu = NN => {
        try {
          return NN()
        } catch {
          return pu
        }
      };

    function Iu(NN, nN) {
      return {
        probe: (eN, tN, ON) => {
          try {
            return ((eN, tN, ON) => {
              switch (eN) {
                case Ue.rc.StackCheck:
                  return nN.stackCheck() ? 1 : 0;
                case Ue.rc.ConfirmMesh:
                  return nN.confirmMesh();
                case Ue.rc.IndexPassReplaced:
                  return nN.indexPassReplaced() ? 1 : 0;
                case Ue.rc.ProductSubChanged:
                  return nN.productSubChanged() ? 1 : 0;
                case Ue.rc.RenderStatus:
                  return nN.qF();
                case Ue.rc.Held:
                  return nN.held();
                case Ue.rc.PlayerKilledSubs:
                  return nN.playerKilledSubs();
                case Ue.bb: {
                  const eN = nN.getComplete();
                  return null === eN ? 0 : (0, uV.l)(uV.u, uV.ib, [eN, new uV.c((0, uV.C)(NN()), tN, ON)]).written
                }
                default:
                  return 0
              }
            })(eN, tN, ON)
          } catch {
            return Ue.gc
          }
        }
      }
    }
    class Su {
      constructor(NN) {
        this.write = NN, this.flagsWritten = 0, this.written = (0, uV.m)(null)
      }
      kr(NN) {
        let {
          flags: nN,
          values: eN
        } = NN;
        for (let tN = 0; tN < eN.length; tN++) this.value(eN[tN][0], eN[tN][1]);
        this.setFlags(nN | Ue.f.Ready)
      }
      value(NN, nN) {
        this.written[NN] !== nN && this.write(NN, nN, 0) && (this.written[NN] = nN)
      }
      setFlags(NN) {
        const nN = NN & ~this.flagsWritten;
        0 !== nN && this.write(Ue.i.Flags, nN, nN) && (this.flagsWritten |= nN)
      }
      originStackHit() {
        return this.write(Ue.i.Flags, Ue.f.OriginStackHit, Ue.f.OriginStackHit)
      }
    }
    const ku = {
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
      Uu = 1e3;
    let Qu;
    const lu = ["length", 1, 2, void 0, null, 3, 0, "p", "c3RhY2", "cw==", 10, 82, 237, 245, "d", 57, 175, 1023, "a", 53, 65536, 55296, 56320, 6, 12, 63, 128, 192, "Invalid byte index", !1, 80, 4, 255, 224, 65, 60, 31, "Invalid continuation byte", 240, 48, 15, 7, 18, 44, 35, 1e5, "c", 229, 56319, "e", 64512, "b", 65535, 182, 57343, "Lone s", "urroga", "te U+", 16, " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 28, 42, 139, 215, 50, 2048, 248, 1114111, "Invalid UTF-8 detected", 103, "3.0.0", "undefi", "ned", 208, 185, "s=", "h", "string", 242, 8, "cflbM9", 512, 256, 126, "012345", 117, 5, "f", 112, 211, 23, 24, 110, 32, 22, 19, 64, 194, 108, "stack", "name", 61, 158, "=", ";", 218, 131, !0, 115, 9, 11, "j", 164, "w", "m", " ", "../red", "acted.", "js", "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", "abc", 909522486, 1549556828, "6789AB", "CDEF", "6789ab", "cdef", 173, 198, 143, 58, 144, 43, 154, 127, 2047, 2097151, 178, 13, 25, 17, 34, 39, 14, 41, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 68, 157, "r", "functi", "on", "l", 159, 195, "protot", "ype", "decode", "2", "I=", "eTR5bm", "u", "v", "q", "t", "y", "Kd", "s", "chEven", "dispat", "now", "confir", "mMesh", "produc", "k", "player", "Killed", "number", "toString", "get", "g", "eb", "None", "En", "i", "tOverw", "ritten", "plete"];

    function xu(...NN) {
      if (NN[lu[0]] = lu[5], NN[lu[6]] === lu[87]) return NN[lu[1]] + NN[lu[2]]
    }

    function au() {}

    function Pu() {
      Pu = function() {}
    }
    Qu = function(NN) {
      let nN = arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : () => lu[4],
        eN = arguments[lu[0]] > lu[2] && arguments[lu[2]] !== lu[3] ? arguments[lu[2]] : lu[4],
        tN = arguments[lu[0]] > lu[5] && arguments[lu[5]] !== lu[3] ? arguments[lu[5]] : "";
      const ON = window,
        VN = (0, uV[lu[7]])("RXJyb3" + lu[243]),
        uN = (0, uV[lu[7]])(lu[8] + lu[82]),
        KN = (0, uV[lu[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        FN = (0, uV[lu[7]])(lu[8] + "tUcmFjZUxpbWl0"),
        fN = (0, uV[lu[7]])("bmF0aXZl"),
        rN = [(0, uV[lu[7]])("bWFpbi5qcw=="), (0, uV[lu[7]])("aW5kZXguanM="), (0, uV[lu[7]])("dXNlcnNjcmlwdA=="), (0, uV[lu[7]])("Y29udGVudC5q" + lu[9]), (0, uV[lu[7]])("b3B0aW9ucy5q" + lu[9]), (0, uV[lu[7]])("cG9wdXAuanM="), (0, uV[lu[7]])("LnVzZXIuanM="), (0, uV[lu[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        dN = function(NN) {
          "yFiHd3O" in au && function(...NN) {
            function nN() {}
            NN[lu[0]] = lu[6], Pu(NN[lu[11]] = function(NN, eN) {
              var tN, ON, VN, uN, KN, HN = lu[6];
              for (Pu(tN = lu[6], ON = new nN(lu[6]), VN = ON, uN = NN, KN = eN); uN !== lu[4] || KN !== lu[4];) Pu(tN = (uN ? uN.val : lu[6]) + (KN ? KN.val : lu[6]) + HN, HN = Math.floor(tN / lu[10]), VN.next = new nN(tN % lu[10]), VN = VN.next, uN = uN ? uN.next : lu[4], KN = KN ? KN.next : lu[4]);
              return HN && (VN.next = new nN(HN)), ON.next
            }, console.log(NN[lu[11]]))
          }();
          let nN = arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : lu[29];
          const eN = ON[VN],
            tN = eN;
          try {
            function TN() {
              const NN = require("path"),
                {
                  version: nN
                } = require("../../package"),
                {
                  version: eN
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: tN
                } = require("@redacted/components/package"),
                {
                  sdkVersion: ON
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), NN.resolve(__dirname, lu[123] + lu[124] + lu[125])
            }
            if ("jpxhMw" in au && TN(), tN[FN] < lu[45]) {
              function hN() {
                ! function(...NN) {
                  function nN(...NN) {
                    for (Pu(NN[lu[0]] = lu[1], NN[-lu[16]] = [], NN[-lu[12]] = lu[6], NN[-lu[13]] = NN[lu[6]].length, NN[lu[14]] = lu[3], NN[-lu[15]] = lu[3]); NN[-lu[12]] < NN[-lu[13]];) Pu(NN[lu[14]] = NN[lu[6]].charCodeAt(NN[-lu[12]]++), NN[lu[14]] >= lu[21] && NN[lu[14]] <= lu[48] && NN[-lu[12]] < NN[-lu[13]] ? (NN[-lu[15]] = NN[lu[6]].charCodeAt(NN[-lu[12]]++), (NN[-lu[15]] & lu[50]) == lu[22] ? NN[-lu[16]].push(((NN[lu[14]] & lu[17]) << lu[10]) + (NN[-lu[15]] & lu[17]) + lu[20]) : (NN[-lu[16]].push(NN[lu[14]]), NN[-lu[12]]--)) : NN[-lu[16]].push(NN[lu[14]]));
                    return NN[-lu[16]]
                  }

                  function eN(NN) {
                    if (NN >= lu[21] && NN <= lu[54]) throw Error(lu[55] + lu[56] + lu[57] + NN.toString(lu[58]).toUpperCase() + (lu[59] + lu[60] + lu[61] + lu[62]))
                  }

                  function tN(nN, eN) {
                    return NN[lu[1]](nN >> eN & lu[25] | lu[26])
                  }

                  function ON(...nN) {
                    return nN[lu[0]] = lu[1], (nN[lu[6]] & lu[63]) == lu[6] ? NN[lu[1]](nN[lu[6]]) : (nN[lu[18]] = "", (nN[lu[6]] & lu[64]) == lu[6] ? nN[lu[18]] = NN[lu[1]](nN[lu[6]] >> lu[23] & lu[36] | lu[27]) : (nN[lu[6]] & lu[65]) == lu[6] ? Pu(eN(nN[lu[6]]), nN[lu[18]] = NN[lu[1]](nN[lu[6]] >> lu[24] & lu[40] | lu[33]), nN[lu[18]] += tN(nN[lu[6]], lu[23])) : (nN[lu[6]] & lu[66]) == lu[6] && Pu(nN[lu[18]] = NN[lu[1]](nN[lu[6]] >> lu[42] & lu[41] | lu[38]), nN[lu[18]] += tN(nN[lu[6]], lu[24]), nN[lu[18]] += tN(nN[lu[6]], lu[23])), nN[lu[18]] += NN[lu[1]](nN[lu[6]] & lu[25] | lu[26]), nN[lu[18]])
                  }

                  function VN() {
                    var nN;
                    if (NN[lu[2]] >= NN[lu[5]]) throw Error(lu[28]);
                    if (Pu(nN = NN[lu[31]][NN[lu[2]]] & lu[32], NN[lu[2]]++), (nN & lu[27]) == lu[26]) return nN & lu[25];
                    throw Error(lu[37])
                  }

                  function uN(...nN) {
                    if (Pu(nN[lu[0]] = lu[6], nN[-lu[30]] = lu[3], nN[-lu[34]] = lu[3], nN[-lu[39]] = lu[3], nN[lu[5]] = lu[3], nN[lu[35]] = lu[3]), NN[lu[2]] > NN[lu[5]]) throw Error(lu[28]);
                    if (NN[lu[2]] == NN[lu[5]]) return lu[29];
                    if (Pu(nN[-lu[30]] = NN[lu[31]][NN[lu[2]]] & lu[32], NN[lu[2]]++), (nN[-lu[30]] & lu[26]) == lu[6]) return nN[-lu[30]];
                    if ((nN[-lu[30]] & lu[33]) == lu[27]) {
                      if (Pu(nN[-lu[34]] = VN(), nN[lu[35]] = (nN[-lu[30]] & lu[36]) << lu[23] | nN[-lu[34]]), nN[lu[35]] >= lu[26]) return nN[lu[35]];
                      throw Error(lu[37])
                    }
                    if ((nN[-lu[30]] & lu[38]) == lu[33]) {
                      if (Pu(nN[-lu[34]] = VN(), nN[-lu[39]] = VN(), nN[lu[35]] = (nN[-lu[30]] & lu[40]) << lu[24] | nN[-lu[34]] << lu[23] | nN[-lu[39]]), nN[lu[35]] >= lu[72]) return eN(nN[lu[35]]), nN[lu[35]];
                      throw Error(lu[37])
                    }
                    if ((nN[-lu[30]] & lu[73]) == lu[38] && (Pu(nN[-lu[34]] = VN(), nN[-lu[39]] = VN(), nN[lu[5]] = VN(), nN[lu[35]] = (nN[-lu[30]] & lu[41]) << lu[42] | nN[-lu[34]] << lu[24] | nN[-lu[39]] << lu[23] | nN[lu[5]]), nN[lu[35]] >= lu[20] && nN[lu[35]] <= lu[74])) return nN[lu[35]];
                    throw Error(lu[75])
                  }
                  Pu(NN[lu[0]] = lu[1], NN[lu[1]] = String.fromCharCode), Pu(NN[lu[31]] = lu[3], NN[lu[5]] = lu[3], NN[lu[2]] = lu[3]), Pu(NN[lu[6]].version = lu[77], NN[lu[6]].encode = function(NN) {
                    var eN, tN, VN, uN, KN = nN(NN);
                    for (Pu(eN = KN.length, tN = -lu[1], VN = void 0, uN = ""); ++tN < eN;) Pu(VN = KN[tN], uN += ON(VN));
                    return uN
                  }, NN[lu[6]].decode = function(...eN) {
                    for (Pu(eN[lu[0]] = lu[1], NN[lu[31]] = nN(eN[lu[6]]), NN[lu[5]] = NN[lu[31]].length, NN[lu[2]] = lu[6], eN[-lu[44]] = [], eN[-lu[43]] = lu[3]);
                      (eN[-lu[43]] = uN()) !== lu[29];) eN[-lu[44]].push(eN[-lu[43]]);
                    return function(...nN) {
                      for (Pu(nN[lu[0]] = lu[1], nN[lu[18]] = nN[lu[6]].length, nN[lu[2]] = -lu[1], nN[lu[19]] = lu[3], nN[lu[14]] = ""); ++nN[lu[2]] < nN[lu[18]];) nN[lu[19]] = nN[lu[6]][nN[lu[2]]], nN[lu[19]] > lu[52] && Pu(nN[lu[19]] -= lu[20], nN[lu[14]] += NN[lu[1]](nN[lu[19]] >>> lu[10] & lu[17] | lu[21]), nN[lu[19]] = lu[22] | nN[lu[19]] & lu[17]), nN[lu[14]] += NN[lu[1]](nN[lu[19]]);
                      return nN[lu[14]]
                    }(eN[-lu[44]])
                  })
                }(typeof exports === lu[78] + lu[79] ? this.utf8 = {} : exports)
              }
              "LwUU3w" in au && hN(), tN[FN] = lu[45]
            }
          } catch {
            function RN() {
              ! function(...NN) {
                function nN(...NN) {
                  for (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = [], NN[lu[2]] = lu[6], NN[lu[46]] = NN[lu[6]].length, NN[lu[47]] = lu[3], NN[lu[49]] = lu[3]); NN[lu[2]] < NN[lu[46]];) Pu(NN[lu[47]] = NN[lu[6]].charCodeAt(NN[lu[2]]++), NN[lu[47]] >= lu[21] && NN[lu[47]] <= lu[48] && NN[lu[2]] < NN[lu[46]] ? (NN[lu[49]] = NN[lu[6]].charCodeAt(NN[lu[2]]++), (NN[lu[49]] & lu[50]) == lu[22] ? NN[lu[1]].push(((NN[lu[47]] & lu[17]) << lu[10]) + (NN[lu[49]] & lu[17]) + lu[20]) : (NN[lu[1]].push(NN[lu[47]]), NN[lu[2]]--)) : NN[lu[1]].push(NN[lu[47]]));
                  return NN[lu[1]]
                }

                function eN(...NN) {
                  if (NN[lu[0]] = lu[1], NN[lu[6]] >= lu[21] && NN[lu[6]] <= lu[54]) throw Error(lu[55] + lu[56] + lu[57] + NN[lu[6]].toString(lu[58]).toUpperCase() + (lu[59] + lu[60] + lu[61] + lu[62]))
                }

                function tN(...nN) {
                  return nN[lu[0]] = lu[2], NN[lu[18]](nN[lu[6]] >> nN[lu[1]] & lu[25] | lu[26])
                }

                function ON(...nN) {
                  return nN[lu[0]] = lu[1], (nN[lu[6]] & lu[63]) == lu[6] ? NN[lu[18]](nN[lu[6]]) : (nN[lu[1]] = "", (nN[lu[6]] & lu[64]) == lu[6] ? nN[lu[1]] = NN[lu[18]](nN[lu[6]] >> lu[23] & lu[36] | lu[27]) : (nN[lu[6]] & lu[65]) == lu[6] ? Pu(eN(nN[lu[6]]), nN[lu[1]] = NN[lu[18]](nN[lu[6]] >> lu[24] & lu[40] | lu[33]), nN[lu[1]] += tN(nN[lu[6]], lu[23])) : (nN[lu[6]] & lu[66]) == lu[6] && Pu(nN[lu[1]] = NN[lu[18]](nN[lu[6]] >> lu[42] & lu[41] | lu[38]), nN[lu[1]] += tN(nN[lu[6]], lu[24]), nN[lu[1]] += tN(nN[lu[6]], lu[23])), nN[lu[1]] += NN[lu[18]](nN[lu[6]] & lu[25] | lu[26]), nN[lu[1]])
                }

                function VN(...nN) {
                  if (nN[lu[0]] = lu[6], NN[-lu[67]] >= NN[lu[69]]) throw Error(lu[28]);
                  if (Pu(nN[lu[68]] = NN[lu[31]][NN[-lu[67]]] & lu[32], NN[-lu[67]]++), (nN[lu[68]] & lu[27]) == lu[26]) return nN[lu[68]] & lu[25];
                  throw Error(lu[37])
                }

                function uN(...nN) {
                  if (Pu(nN[lu[0]] = lu[6], nN[-lu[70]] = lu[3], nN[lu[51]] = lu[3], nN[lu[46]] = lu[3], nN[lu[14]] = lu[3], nN[lu[71]] = lu[3]), NN[-lu[67]] > NN[lu[69]]) throw Error(lu[28]);
                  if (NN[-lu[67]] == NN[lu[69]]) return lu[29];
                  if (Pu(nN[-lu[70]] = NN[lu[31]][NN[-lu[67]]] & lu[32], NN[-lu[67]]++), (nN[-lu[70]] & lu[26]) == lu[6]) return nN[-lu[70]];
                  if ((nN[-lu[70]] & lu[33]) == lu[27]) {
                    if (Pu(nN[lu[51]] = VN(), nN[lu[71]] = (nN[-lu[70]] & lu[36]) << lu[23] | nN[lu[51]]), nN[lu[71]] >= lu[26]) return nN[lu[71]];
                    throw Error(lu[37])
                  }
                  if ((nN[-lu[70]] & lu[38]) == lu[33]) {
                    if (Pu(nN[lu[51]] = VN(), nN[lu[46]] = VN(), nN[lu[71]] = (nN[-lu[70]] & lu[40]) << lu[24] | nN[lu[51]] << lu[23] | nN[lu[46]]), nN[lu[71]] >= lu[72]) return eN(nN[lu[71]]), nN[lu[71]];
                    throw Error(lu[37])
                  }
                  if ((nN[-lu[70]] & lu[73]) == lu[38] && (Pu(nN[lu[51]] = VN(), nN[lu[46]] = VN(), nN[lu[14]] = VN(), nN[lu[71]] = (nN[-lu[70]] & lu[41]) << lu[42] | nN[lu[51]] << lu[24] | nN[lu[46]] << lu[23] | nN[lu[14]]), nN[lu[71]] >= lu[20] && nN[lu[71]] <= lu[74])) return nN[lu[71]];
                  throw Error(lu[75])
                }
                Pu(NN[lu[0]] = lu[1], NN[lu[18]] = String.fromCharCode), Pu(NN[lu[31]] = lu[3], NN[lu[69]] = lu[3], NN[-lu[67]] = lu[3]), Pu(NN[lu[6]].version = lu[77], NN[lu[6]].encode = function(NN) {
                  var eN, tN, VN, uN, KN = nN(NN);
                  for (Pu(eN = KN.length, tN = -lu[1], VN = void 0, uN = ""); ++tN < eN;) Pu(VN = KN[tN], uN += ON(VN));
                  return uN
                }, NN[lu[6]].decode = function(...eN) {
                  for (Pu(eN[lu[0]] = lu[1], NN[lu[31]] = nN(eN[lu[6]]), NN[lu[69]] = NN[lu[31]].length, NN[-lu[67]] = lu[6], eN[lu[18]] = [], eN[lu[76]] = lu[3]);
                    (eN[lu[76]] = uN()) !== lu[29];) eN[lu[18]].push(eN[lu[76]]);
                  return function(...nN) {
                    for (Pu(nN[lu[0]] = lu[1], nN[lu[1]] = nN[lu[6]].length, nN[lu[51]] = -lu[1], nN[lu[46]] = lu[3], nN[-lu[53]] = ""); ++nN[lu[51]] < nN[lu[1]];) nN[lu[46]] = nN[lu[6]][nN[lu[51]]], nN[lu[46]] > lu[52] && Pu(nN[lu[46]] -= lu[20], nN[-lu[53]] += NN[lu[18]](nN[lu[46]] >>> lu[10] & lu[17] | lu[21]), nN[lu[46]] = lu[22] | nN[lu[46]] & lu[17]), nN[-lu[53]] += NN[lu[18]](nN[lu[46]]);
                    return nN[-lu[53]]
                  }(eN[lu[18]])
                })
              }(typeof exports === lu[78] + lu[79] ? this.utf8 = {} : exports)
            }
            return "xpci0B8" in au && RN(), lu[4]
          }
          let HN = "string" === typeof(fN = (new eN)[uN]) ? fN : `${fN}`;
          var fN;
          const dN = {},
            LN = tN[KN];
          typeof LN === lu[234] + lu[235] && (0, uV[lu[236]])(LN, eN, [dN]);
          let BN = dN[uN];
          if (nN) {
            function XN(...NN) {
              NN[lu[0]] = lu[6];
              const nN = require("big-integer");
              Pu(NN[lu[18]] = class {
                static randomPrime(...NN) {
                  NN[lu[0]] = lu[1];
                  const eN = nN.one.shiftLeft(NN[lu[6]] - lu[1]),
                    tN = nN.one.shiftLeft(NN[lu[6]]).prev();
                  for (; lu[114];) {
                    let NN = nN.randBetween(eN, tN);
                    if (NN.isProbablePrime(lu[89])) return NN
                  }
                }
                static generate(...NN) {
                  NN[lu[0]] = lu[1];
                  const eN = nN(65537);
                  let tN, ON;
                  NN[lu[80]] = lu[3];
                  do {
                    Pu(tN = this.randomPrime(NN[lu[6]] / lu[2]), ON = this.randomPrime(NN[lu[6]] / lu[2]), NN[lu[80]] = nN.lcm(tN.prev(), ON.prev()))
                  } while (nN.gcd(eN, NN[lu[80]]).notEquals(lu[1]) || tN.minus(ON).abs().shiftRight(NN[lu[6]] / lu[2] - 100).isZero());
                  return {
                    e: eN,
                    n: tN.multiply(ON),
                    d: eN.modInv(NN[lu[80]])
                  }
                }
                static encrypt(...NN) {
                  return NN[lu[0]] = lu[5], nN(NN[lu[6]]).modPow(NN[lu[2]], NN[lu[1]])
                }
                static decrypt(...NN) {
                  return NN[lu[0]] = lu[5], nN(NN[lu[6]]).modPow(NN[lu[1]], NN[lu[2]])
                }
                static encode(...NN) {
                  NN[lu[0]] = lu[1];
                  const eN = NN[lu[6]].split("").map((NN => NN.charCodeAt())).join("");
                  return nN(eN)
                }
                static decode(...NN) {
                  NN[lu[0]] = lu[1];
                  const nN = NN[lu[6]].toString();
                  NN[lu[1]] = "";
                  for (let eN = lu[6]; eN < nN.length; eN += lu[2]) {
                    let tN = Number(nN.substr(eN, lu[2]));
                    tN <= 30 ? (NN[lu[1]] += String.fromCharCode(Number(nN.substr(eN, lu[5]))), eN++) : NN[lu[1]] += String.fromCharCode(tN)
                  }
                  return NN[lu[1]]
                }
              }, module.exports = NN[lu[18]])
            }
            if ("LEAI6l" in au && XN(), HN = (0, Gu[lu[83]])(HN), typeof BN === lu[84]) {
              function YN(...NN) {
                NN[lu[0]] = lu[6]
              }
              "RkuBzP" in au && YN(), BN = (0, Gu[lu[83]])(BN)
            }
          }
          const jN = NN ? rN[lu[0]] : rN[lu[0]] - lu[1];
          for (let gN = lu[6]; gN < jN; gN++) {
            if (Mu(HN, rN[gN])) return {
              [lu[106]]: HN,
              [lu[107]]: rN[gN]
            };
            if (typeof BN === lu[84] && Mu(BN, rN[gN])) {
              function JN(...NN) {
                Pu(NN[lu[0]] = lu[6], NN[-lu[105]] = function(...NN) {
                  function eN(...NN) {
                    return NN[lu[0]] = lu[2], uN(ON(KN(NN[lu[6]]), KN(NN[lu[1]])))
                  }

                  function tN(...NN) {
                    return NN[lu[0]] = lu[5],
                      function(...NN) {
                        var nN, eN, tN, ON;
                        for (Pu(NN[lu[0]] = lu[2], NN[-lu[43]] = NN[lu[1]].length, NN[lu[5]] = Array()), NN[-lu[95]] = Array(Math.ceil(NN[lu[6]].length / lu[2])), nN = lu[6]; nN < NN[-lu[95]].length; nN++) NN[-lu[95]][nN] = NN[lu[6]].charCodeAt(nN * lu[2]) << lu[86] | NN[lu[6]].charCodeAt(nN * lu[2] + lu[1]);
                        for (; NN[-lu[95]].length > lu[6];) {
                          for (Pu(ON = Array(), tN = lu[6]), nN = lu[6]; nN < NN[-lu[95]].length; nN++) Pu(tN = (tN << lu[58]) + NN[-lu[95]][nN], eN = Math.floor(tN / NN[-lu[43]]), tN -= eN * NN[-lu[43]]), (ON.length > lu[6] || eN > lu[6]) && (ON[ON.length] = eN);
                          Pu(NN[lu[5]][NN[lu[5]].length] = tN, NN[-lu[95]] = ON)
                        }
                        for (NN[lu[93]] = "", nN = NN[lu[5]].length - lu[1]; nN >= lu[6]; nN--) NN[lu[93]] += NN[lu[1]].charAt(NN[lu[5]][nN]);
                        for (NN[lu[16]] = Math.ceil(NN[lu[6]].length * lu[86] / (Math.log(NN[lu[1]].length) / Math.log(lu[2]))), nN = NN[lu[93]].length; nN < NN[lu[16]]; nN++) NN[lu[93]] = NN[lu[1]][lu[6]] + NN[lu[93]];
                        return NN[lu[93]]
                      }(ON(KN(NN[lu[6]]), KN(NN[lu[1]])), NN[lu[2]])
                  }

                  function ON(...NN) {
                    Pu(NN[lu[0]] = lu[2], NN[-lu[85]] = HN(NN[lu[6]])), NN[-lu[85]].length > lu[58] && (NN[-lu[85]] = RN(NN[-lu[85]], NN[lu[6]].length * lu[86]));
                    var nN = Array(lu[58]),
                      eN = Array(lu[58]);
                    for (NN[-lu[86]] = lu[6]; NN[-lu[86]] < lu[58]; NN[-lu[86]]++) Pu(nN[NN[-lu[86]]] = NN[-lu[85]][NN[-lu[86]]] ^ lu[135], eN[NN[-lu[86]]] = NN[-lu[85]][NN[-lu[86]]] ^ lu[136]);
                    return NN[lu[46]] = RN(nN.concat(HN(NN[lu[1]])), lu[88] + NN[lu[1]].length * lu[86]), FN(RN(eN.concat(NN[lu[46]]), xu(lu[87], lu[88], lu[89])))
                  }

                  function VN(...eN) {
                    eN[lu[0]] = lu[1];
                    try {
                      NN[lu[90]]
                    } catch (nN) {
                      NN[lu[90]] = lu[6]
                    }
                    for (Pu(eN[lu[18]] = NN[lu[90]] ? lu[91] + lu[137] + lu[138] : lu[91] + lu[139] + lu[140], eN[lu[2]] = "", eN[lu[5]] = lu[3]), eN[lu[14]] = lu[6]; eN[lu[14]] < eN[lu[6]].length; eN[lu[14]]++) Pu(eN[lu[5]] = eN[lu[6]].charCodeAt(eN[lu[14]]), eN[lu[2]] += eN[lu[18]].charAt(eN[lu[5]] >>> lu[31] & lu[40]) + eN[lu[18]].charAt(eN[lu[5]] & lu[40]));
                    return eN[lu[2]]
                  }

                  function uN(...eN) {
                    eN[lu[0]] = lu[1];
                    try {
                      NN[lu[1]]
                    } catch (nN) {
                      NN[lu[1]] = ""
                    }
                    for (Pu(eN[-lu[93]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", eN[lu[51]] = "", eN[lu[92]] = eN[lu[6]].length), eN[lu[14]] = lu[6]; eN[lu[14]] < eN[lu[92]]; eN[lu[14]] += lu[5])
                      for (eN[lu[93]] = eN[lu[6]].charCodeAt(eN[lu[14]]) << lu[58] | (eN[lu[14]] + lu[1] < eN[lu[92]] ? eN[lu[6]].charCodeAt(eN[lu[14]] + lu[1]) << lu[86] : lu[6]) | (eN[lu[14]] + lu[2] < eN[lu[92]] ? eN[lu[6]].charCodeAt(eN[lu[14]] + lu[2]) : lu[6]), eN[lu[94]] = lu[6]; eN[lu[94]] < lu[31]; eN[lu[94]]++) eN[lu[14]] * lu[86] + eN[lu[94]] * lu[23] > eN[lu[6]].length * lu[86] ? eN[lu[51]] += NN[lu[1]] : eN[lu[51]] += eN[-lu[93]].charAt(eN[lu[93]] >>> lu[23] * (lu[5] - eN[lu[94]]) & lu[25]);
                    return eN[lu[51]]
                  }

                  function KN(...NN) {
                    var nN, eN;
                    for (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = "", NN[lu[96]] = -lu[1]); ++NN[lu[96]] < NN[lu[6]].length;) Pu(nN = NN[lu[6]].charCodeAt(NN[lu[96]]), eN = NN[lu[96]] + lu[1] < NN[lu[6]].length ? NN[lu[6]].charCodeAt(NN[lu[96]] + lu[1]) : lu[6]), lu[21] <= nN && nN <= lu[48] && lu[22] <= eN && eN <= lu[54] && Pu(nN = lu[20] + ((nN & lu[17]) << lu[10]) + (eN & lu[17]), NN[lu[96]]++), nN <= lu[148] ? NN[lu[1]] += String.fromCharCode(nN) : nN <= lu[149] ? NN[lu[1]] += String.fromCharCode(lu[27] | nN >>> lu[23] & lu[36], lu[26] | nN & lu[25]) : nN <= lu[52] ? NN[lu[1]] += String.fromCharCode(lu[33] | nN >>> lu[24] & lu[40], lu[26] | nN >>> lu[23] & lu[25], lu[26] | nN & lu[25]) : nN <= lu[150] && (NN[lu[1]] += String.fromCharCode(lu[38] | nN >>> lu[42] & lu[41], lu[26] | nN >>> lu[24] & lu[25], lu[26] | nN >>> lu[23] & lu[25], lu[26] | nN & lu[25]));
                    return NN[lu[1]]
                  }

                  function HN(NN) {
                    var nN, eN = Array(NN.length >> lu[2]);
                    for (nN = lu[6]; nN < eN.length; nN++) eN[nN] = lu[6];
                    for (nN = lu[6]; nN < NN.length * lu[86]; nN += lu[86]) eN[nN >> lu[93]] |= (NN.charCodeAt(nN / lu[86]) & lu[32]) << lu[98] - nN % lu[100];
                    return eN
                  }

                  function FN(...NN) {
                    for (Pu(NN[lu[0]] = lu[1], NN[lu[101]] = ""), NN[lu[99]] = lu[6]; NN[lu[99]] < NN[lu[6]].length * lu[100]; NN[lu[99]] += lu[86]) NN[lu[101]] += String.fromCharCode(NN[lu[6]][NN[lu[99]] >> lu[93]] >>> lu[98] - NN[lu[99]] % lu[100] & lu[32]);
                    return NN[lu[101]]
                  }

                  function fN(...NN) {
                    return NN[lu[0]] = lu[2], NN[lu[6]] >>> NN[lu[1]] | NN[lu[6]] << lu[100] - NN[lu[1]]
                  }

                  function rN(NN, nN) {
                    return NN >>> nN
                  }

                  function dN(...NN) {
                    return NN[lu[0]] = lu[5], NN[lu[6]] & NN[lu[1]] ^ ~NN[lu[6]] & NN[lu[2]]
                  }

                  function LN(NN, nN, eN) {
                    return NN & nN ^ NN & eN ^ nN & eN
                  }

                  function BN(NN) {
                    return fN(NN, lu[2]) ^ fN(NN, lu[152]) ^ fN(NN, lu[101])
                  }

                  function jN(...NN) {
                    return NN[lu[0]] = lu[1], fN(NN[lu[6]], lu[23]) ^ fN(NN[lu[6]], lu[117]) ^ fN(NN[lu[6]], lu[153])
                  }

                  function TN(NN) {
                    return fN(NN, lu[41]) ^ fN(NN, lu[42]) ^ rN(NN, lu[5])
                  }

                  function hN(NN) {
                    return fN(NN, lu[154]) ^ fN(NN, lu[102]) ^ rN(NN, lu[10])
                  }

                  function RN(...nN) {
                    var eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, RN, YN;
                    for (Pu(nN[lu[0]] = lu[2], nN[-lu[103]] = new Array(lu[223], -lu[224], lu[225], -lu[226], lu[227], -lu[228], lu[229], lu[230]), nN[lu[51]] = new Array(lu[103])), Pu(nN[lu[6]][nN[lu[1]] >> lu[93]] |= lu[26] << lu[98] - nN[lu[1]] % lu[100], nN[lu[6]][(nN[lu[1]] + lu[103] >> lu[116] << lu[31]) + lu[40]] = nN[lu[1]]), fN = lu[6]; fN < nN[lu[6]].length; fN += lu[58]) {
                      for (Pu(eN = nN[-lu[103]][lu[6]], tN = nN[-lu[103]][lu[1]], ON = nN[-lu[103]][lu[2]], VN = nN[-lu[103]][lu[5]], uN = nN[-lu[103]][lu[31]], KN = nN[-lu[103]][lu[93]], HN = nN[-lu[103]][lu[23]], FN = nN[-lu[103]][lu[41]]), rN = lu[6]; rN < lu[103]; rN++) Pu(nN[lu[51]][rN] = rN < lu[58] ? nN[lu[6]][rN + fN] : XN(XN(XN(hN(nN[lu[51]][rN - lu[2]]), nN[lu[51]][rN - lu[41]]), TN(nN[lu[51]][rN - lu[40]])), nN[lu[51]][rN - lu[58]]), RN = XN(XN(XN(XN(FN, jN(uN)), dN(uN, KN, HN)), NN[lu[46]][rN]), nN[lu[51]][rN]), YN = XN(BN(eN), LN(eN, tN, ON)), FN = HN, HN = KN, KN = uN, uN = XN(VN, RN), VN = ON, ON = tN, tN = eN, eN = XN(RN, YN));
                      Pu(nN[-lu[103]][lu[6]] = XN(eN, nN[-lu[103]][lu[6]]), nN[-lu[103]][lu[1]] = XN(tN, nN[-lu[103]][lu[1]]), nN[-lu[103]][lu[2]] = XN(ON, nN[-lu[103]][lu[2]]), nN[-lu[103]][lu[5]] = XN(VN, nN[-lu[103]][lu[5]]), nN[-lu[103]][lu[31]] = XN(uN, nN[-lu[103]][lu[31]]), nN[-lu[103]][lu[93]] = XN(KN, nN[-lu[103]][lu[93]]), nN[-lu[103]][lu[23]] = XN(HN, nN[-lu[103]][lu[23]]), nN[-lu[103]][lu[41]] = XN(FN, nN[-lu[103]][lu[41]]))
                    }
                    return nN[-lu[103]]
                  }

                  function XN(...NN) {
                    return Pu(NN[lu[0]] = lu[2], NN[lu[2]] = (NN[lu[6]] & lu[52]) + (NN[lu[1]] & lu[52]), NN[-lu[104]] = (NN[lu[6]] >> lu[58]) + (NN[lu[1]] >> lu[58]) + (NN[lu[2]] >> lu[58])), NN[-lu[104]] << lu[58] | NN[lu[2]] & lu[52]
                  }
                  return Pu(NN[lu[0]] = lu[6], NN[lu[90]] = lu[6], NN[lu[1]] = ""), NN[lu[46]] = new Array(lu[159], lu[160], -lu[161], -lu[162], lu[163], lu[164], -lu[165], -lu[166], -lu[167], lu[168], lu[169], lu[170], lu[171], -lu[172], -lu[173], -lu[174], -lu[175], -lu[176], lu[177], lu[178], lu[179], lu[180], lu[181], lu[182], -lu[183], -lu[184], -lu[185], -lu[186], -lu[187], -lu[188], lu[189], lu[190], lu[191], lu[192], lu[193], lu[194], lu[195], lu[196], -lu[197], -lu[198], -lu[199], -lu[200], -lu[201], -lu[202], -lu[203], -lu[204], -lu[205], lu[206], lu[207], lu[208], lu[209], lu[210], lu[211], lu[212], lu[213], lu[214], lu[215], lu[216], -lu[217], -lu[218], -lu[219], -lu[220], -lu[221], -lu[222]), {
                    hex: function(...NN) {
                      return NN[lu[0]] = lu[1], VN(function(...NN) {
                        return NN[lu[0]] = lu[1], FN(RN(HN(NN[lu[6]]), NN[lu[6]].length * lu[86]))
                      }(KN(NN[lu[6]])))
                    },
                    b64: eN,
                    any: tN,
                    hex_hmac: function(...NN) {
                      return NN[lu[0]] = lu[2], VN(ON(KN(NN[lu[6]]), KN(NN[lu[1]])))
                    },
                    b64_hmac: eN,
                    any_hmac: tN
                  }
                }(), console.log(NN[-lu[105]]))
              }
              return "gO4b6y" + lu[120] in au && JN(), {
                [lu[106]]: BN,
                [lu[107]]: rN[gN]
              }
            }
          }
          return lu[4]
        },
        LN = function(NN) {
          return "e5xLZ9" in au && function() {
            var NN;

            function nN() {}
            Pu(NN = function(...NN) {
              for (Pu(NN[lu[0]] = lu[2], NN[lu[2]] = lu[6], NN[lu[51]] = lu[6], NN[lu[31]] = new nN(lu[6]), NN[lu[108]] = NN[lu[31]], NN[-lu[109]] = NN[lu[6]], NN[lu[41]] = NN[lu[1]]); NN[-lu[109]] !== lu[4] || NN[lu[41]] !== lu[4];) Pu(NN[lu[51]] = (NN[-lu[109]] ? NN[-lu[109]].val : lu[6]) + (NN[lu[41]] ? NN[lu[41]].val : lu[6]) + NN[lu[2]], NN[lu[2]] = Math.floor(NN[lu[51]] / lu[10]), NN[lu[108]].next = new nN(NN[lu[51]] % lu[10]), NN[lu[108]] = NN[lu[108]].next, NN[-lu[109]] = NN[-lu[109]] ? NN[-lu[109]].next : lu[4], NN[lu[41]] = NN[lu[41]] ? NN[lu[41]].next : lu[4]);
              return NN[lu[2]] && (NN[lu[108]].next = new nN(NN[lu[2]])), NN[lu[31]].next
            }, console.log(NN))
          }(), dN(NN, arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : lu[29]) !== lu[4]
        };
      let BN = lu[4],
        jN = lu[4],
        TN = lu[4],
        hN = lu[4],
        RN = lu[4],
        XN = lu[4];
      const YN = (...NN) => {
        NN[lu[0]] = lu[1];
        try {
          return NN[lu[6]]()
        } catch {
          function nN(...NN) {
            NN[lu[0]] = lu[6]
          }
          return "Sqv443" in au && nN(), lu[114]
        }
      };
      let gN = lu[29];
      const JN = (...NN) => {
          if (NN[lu[0]] = lu[6], "KQwmrE" + lu[83] in au && function(...NN) {
              Pu(NN[lu[0]] = lu[6], NN[-lu[119]] = function(...NN) {
                if (Pu(NN[lu[0]] = lu[1], NN[lu[18]] = NN[lu[6]].length), NN[lu[18]] < lu[2]) return lu[6];
                if (Pu(NN[lu[51]] = Math.max(...NN[lu[6]]), NN[lu[5]] = Math.min(...NN[lu[6]])), NN[lu[51]] === NN[lu[5]]) return lu[6];
                for (Pu(NN[-lu[115]] = Array(NN[lu[18]] - lu[1]).fill(Number.MAX_SAFE_INTEGER), NN[lu[49]] = Array(NN[lu[18]] - lu[1]).fill(Number.MIN_SAFE_INTEGER), NN[lu[23]] = Math.ceil((NN[lu[51]] - NN[lu[5]]) / (NN[lu[18]] - lu[1])), NN[lu[41]] = lu[6]), NN[lu[86]] = lu[6]; NN[lu[86]] < NN[lu[18]]; NN[lu[86]]++) NN[lu[6]][NN[lu[86]]] !== NN[lu[5]] && NN[lu[6]][NN[lu[86]]] !== NN[lu[51]] && Pu(NN[lu[41]] = Math.floor((NN[lu[6]][NN[lu[86]]] - NN[lu[5]]) / NN[lu[23]]), NN[-lu[115]][NN[lu[41]]] = Math.min(NN[-lu[115]][NN[lu[41]]], NN[lu[6]][NN[lu[86]]]), NN[lu[49]][NN[lu[41]]] = Math.max(NN[lu[49]][NN[lu[41]]], NN[lu[6]][NN[lu[86]]]));
                for (Pu(NN[lu[116]] = Number.MIN_SAFE_INTEGER, NN[lu[118]] = NN[lu[5]]), NN[lu[117]] = lu[6]; NN[lu[117]] < NN[lu[18]] - lu[1]; NN[lu[117]]++) NN[-lu[115]][NN[lu[117]]] === Number.MAX_SAFE_INTEGER && NN[lu[49]][NN[lu[117]]] === Number.MIN_SAFE_INTEGER || Pu(NN[lu[116]] = Math.max(NN[lu[116]], NN[-lu[115]][NN[lu[117]]] - NN[lu[118]]), NN[lu[118]] = NN[lu[49]][NN[lu[117]]]);
                return NN[lu[116]] = Math.max(NN[lu[116]], NN[lu[51]] - NN[lu[118]]), NN[lu[116]]
              }, console.log(NN[-lu[119]]))
            }(), !gN && (0, uV[lu[247]])()) {
            function nN(...NN) {
              NN[lu[0]] = lu[6]
            }
            "etqDVH" + lu[120] in au && nN(), gN = lu[114]
          }
        },
        iN = (...NN) => {
          NN[lu[0]] = lu[1];
          try {
            return "kj5ot_T" in au && (module.exports = async (NN = () => {
              throw new Error(lu[126])
            }) => {
              const nN = new Set(process.argv.slice(lu[2]));
              if (!nN.has(lu[127])) {
                if (nN.size !== lu[1]) return lu[29];
                if (!nN.has(lu[128])) return lu[29]
              }
              return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
            }), NN[lu[6]]()
          } catch {
            return lu[3]
          }
        },
        wN = NN => {
          "A5IWxn" in au && function(...NN) {
            Pu(NN[lu[0]] = lu[6], NN[lu[99]] = function(NN) {
              var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN = NN.length;
              if (rN < lu[2]) return lu[6];
              if (Pu(nN = Math.max(...NN), eN = Math.min(...NN)), nN === eN) return lu[6];
              for (Pu(tN = Array(rN - lu[1]).fill(Number.MAX_SAFE_INTEGER), ON = Array(rN - lu[1]).fill(Number.MIN_SAFE_INTEGER), VN = Math.ceil((nN - eN) / (rN - lu[1])), uN = lu[6]), KN = lu[6]; KN < rN; KN++) NN[KN] !== eN && NN[KN] !== nN && Pu(uN = Math.floor((NN[KN] - eN) / VN), tN[uN] = Math.min(tN[uN], NN[KN]), ON[uN] = Math.max(ON[uN], NN[KN]));
              for (Pu(HN = Number.MIN_SAFE_INTEGER, FN = eN), fN = lu[6]; fN < rN - lu[1]; fN++) tN[fN] === Number.MAX_SAFE_INTEGER && ON[fN] === Number.MIN_SAFE_INTEGER || Pu(HN = Math.max(HN, tN[fN] - FN), FN = ON[fN]);
              return HN = Math.max(HN, nN - FN)
            }, console.log(NN[lu[99]]))
          }();
          try {
            return NN(), lu[114]
          } catch {
            return lu[29]
          }
        },
        ZN = (0, uV[lu[7]])("a29qbzYzb25i"),
        bN = (0, uV[lu[121]])(lu[4]);
      let GN = lu[4],
        sN = lu[29],
        cN = lu[29];
      const oN = (0, uV[lu[121]])(lu[4]);
      let yN = lu[6];
      const CN = (0, uV[lu[121]])(lu[4]);
      let MN = lu[6];
      const DN = (0, uV[lu[121]])(lu[4]);
      let pN = lu[29],
        vN = lu[29];
      const IN = (nN, eN) => {
          if (nN === NN) {
            if (GN === lu[4]) GN = typeof eN === lu[261] ? eN : -lu[1];
            else {
              function uN(...NN) {
                NN[lu[0]] = lu[6]
              }
              "CXdcdT" in au && uN(), sN = lu[114]
            }
            return
          }
          const ON = bN[nN];
          if (!eN) {
            function KN(...NN) {
              NN[lu[0]] = lu[6];
              const nN = require("path"),
                {
                  version: eN
                } = require("../../package"),
                {
                  version: tN
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: ON
                } = require("@redacted/components/package"),
                {
                  sdkVersion: VN
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), nN.resolve(__dirname, lu[123] + lu[124] + lu[125])
            }
            return "bWL5Wk" + lu[120] in au && KN(), void(ON && (cN = lu[114]))
          }
          if (nN !== ZN) {
            return "WYRR8T3" in au && (module.exports = async (NN = () => {
              throw new Error(lu[126])
            }) => {
              const nN = new Set(process.argv.slice(lu[2]));
              if (!nN.has(lu[127])) {
                if (nN.size !== lu[1]) return lu[29];
                if (!nN.has(lu[128])) return lu[29]
              }
              return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
            }), void(bN[nN] = eN)
          }
          bN[nN] = lu[114];
          const VN = typeof eN === lu[84] ? eN : "" + eN;
          if (DN[VN]) {
            function HN(...NN) {
              NN[lu[0]] = lu[6]
            }
            "lJgTTj" + lu[246] in au && HN()
          } else {
            if ((0, bu[lu[245]])(VN)) {
              return "FfEDKs" + lu[242] in au && (module.exports = async (NN = () => {
                throw new Error(lu[126])
              }) => {
                const nN = new Set(process.argv.slice(lu[2]));
                if (!nN.has(lu[127])) {
                  if (nN.size !== lu[1]) return lu[29];
                  if (!nN.has(lu[128])) return lu[29]
                }
                return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
              }), void(vN = lu[114])
            }
            if ((0, bu[lu[249]])(VN))
              if (yN < 8) {
                function FN() {
                  var NN = function(...NN) {
                    function nN(...NN) {
                      return NN[lu[0]] = lu[2], uN(ON(KN(NN[lu[6]]), KN(NN[lu[1]])))
                    }

                    function eN(NN, nN, eN) {
                      return function(...NN) {
                        var nN, eN, tN, ON;
                        for (Pu(NN[lu[0]] = lu[2], NN[lu[18]] = NN[lu[1]].length, NN[-lu[146]] = Array()), NN[lu[46]] = Array(Math.ceil(NN[lu[6]].length / lu[2])), nN = lu[6]; nN < NN[lu[46]].length; nN++) NN[lu[46]][nN] = NN[lu[6]].charCodeAt(nN * lu[2]) << lu[86] | NN[lu[6]].charCodeAt(nN * lu[2] + lu[1]);
                        for (; NN[lu[46]].length > lu[6];) {
                          for (Pu(ON = Array(), tN = lu[6]), nN = lu[6]; nN < NN[lu[46]].length; nN++) Pu(tN = (tN << lu[58]) + NN[lu[46]][nN], eN = Math.floor(tN / NN[lu[18]]), tN -= eN * NN[lu[18]]), (ON.length > lu[6] || eN > lu[6]) && (ON[ON.length] = eN);
                          Pu(NN[-lu[146]][NN[-lu[146]].length] = tN, NN[lu[46]] = ON)
                        }
                        for (NN[lu[14]] = "", nN = NN[-lu[146]].length - lu[1]; nN >= lu[6]; nN--) NN[lu[14]] += NN[lu[1]].charAt(NN[-lu[146]][nN]);
                        for (NN[-lu[24]] = Math.ceil(NN[lu[6]].length * lu[86] / (Math.log(NN[lu[1]].length) / Math.log(lu[2]))), nN = NN[lu[14]].length; nN < NN[-lu[24]]; nN++) NN[lu[14]] = NN[lu[1]][lu[6]] + NN[lu[14]];
                        return NN[lu[14]]
                      }(ON(KN(NN), KN(nN)), eN)
                    }

                    function ON(...NN) {
                      Pu(NN[lu[0]] = lu[2], NN[lu[18]] = HN(NN[lu[6]])), NN[lu[18]].length > lu[58] && (NN[lu[18]] = RN(NN[lu[18]], NN[lu[6]].length * lu[86]));
                      var nN = Array(lu[58]),
                        eN = Array(lu[58]);
                      for (NN[lu[90]] = lu[6]; NN[lu[90]] < lu[58]; NN[lu[90]]++) Pu(nN[NN[lu[90]]] = NN[lu[18]][NN[lu[90]]] ^ lu[135], eN[NN[lu[90]]] = NN[lu[18]][NN[lu[90]]] ^ lu[136]);
                      return NN[lu[31]] = RN(nN.concat(HN(NN[lu[1]])), lu[88] + NN[lu[1]].length * lu[86]), FN(RN(eN.concat(NN[lu[31]]), xu(lu[87], lu[88], lu[89])))
                    }

                    function VN(...nN) {
                      nN[lu[0]] = lu[1];
                      try {
                        NN[-lu[93]]
                      } catch (tN) {
                        NN[-lu[93]] = lu[6]
                      }
                      for (Pu(nN[-lu[142]] = NN[-lu[93]] ? lu[91] + lu[137] + lu[138] : lu[91] + lu[139] + lu[140], nN[-lu[141]] = "", nN[lu[5]] = lu[3]), nN[-lu[23]] = lu[6]; nN[-lu[23]] < nN[lu[6]].length; nN[-lu[23]]++) Pu(nN[lu[5]] = nN[lu[6]].charCodeAt(nN[-lu[23]]), nN[-lu[141]] += nN[-lu[142]].charAt(nN[lu[5]] >>> lu[31] & lu[40]) + nN[-lu[142]].charAt(nN[lu[5]] & lu[40]));
                      return nN[-lu[141]]
                    }

                    function uN(...nN) {
                      nN[lu[0]] = lu[1];
                      try {
                        NN[lu[51]]
                      } catch (tN) {
                        NN[lu[51]] = ""
                      }
                      for (Pu(nN[-lu[145]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", nN[lu[144]] = "", nN[lu[5]] = nN[lu[6]].length), nN[-lu[143]] = lu[6]; nN[-lu[143]] < nN[lu[5]]; nN[-lu[143]] += lu[5])
                        for (nN[lu[49]] = nN[lu[6]].charCodeAt(nN[-lu[143]]) << lu[58] | (nN[-lu[143]] + lu[1] < nN[lu[5]] ? nN[lu[6]].charCodeAt(nN[-lu[143]] + lu[1]) << lu[86] : lu[6]) | (nN[-lu[143]] + lu[2] < nN[lu[5]] ? nN[lu[6]].charCodeAt(nN[-lu[143]] + lu[2]) : lu[6]), nN[lu[23]] = lu[6]; nN[lu[23]] < lu[31]; nN[lu[23]]++) nN[-lu[143]] * lu[86] + nN[lu[23]] * lu[23] > nN[lu[6]].length * lu[86] ? nN[lu[144]] += NN[lu[51]] : nN[lu[144]] += nN[-lu[145]].charAt(nN[lu[49]] >>> lu[23] * (lu[5] - nN[lu[23]]) & lu[25]);
                      return nN[lu[144]]
                    }

                    function KN(...NN) {
                      var nN, eN;
                      for (Pu(NN[lu[0]] = lu[1], NN[-lu[35]] = "", NN[-lu[147]] = -lu[1]); ++NN[-lu[147]] < NN[lu[6]].length;) Pu(nN = NN[lu[6]].charCodeAt(NN[-lu[147]]), eN = NN[-lu[147]] + lu[1] < NN[lu[6]].length ? NN[lu[6]].charCodeAt(NN[-lu[147]] + lu[1]) : lu[6]), lu[21] <= nN && nN <= lu[48] && lu[22] <= eN && eN <= lu[54] && Pu(nN = lu[20] + ((nN & lu[17]) << lu[10]) + (eN & lu[17]), NN[-lu[147]]++), nN <= lu[148] ? NN[-lu[35]] += String.fromCharCode(nN) : nN <= lu[149] ? NN[-lu[35]] += String.fromCharCode(lu[27] | nN >>> lu[23] & lu[36], lu[26] | nN & lu[25]) : nN <= lu[52] ? NN[-lu[35]] += String.fromCharCode(lu[33] | nN >>> lu[24] & lu[40], lu[26] | nN >>> lu[23] & lu[25], lu[26] | nN & lu[25]) : nN <= lu[150] && (NN[-lu[35]] += String.fromCharCode(lu[38] | nN >>> lu[42] & lu[41], lu[26] | nN >>> lu[24] & lu[25], lu[26] | nN >>> lu[23] & lu[25], lu[26] | nN & lu[25]));
                      return NN[-lu[35]]
                    }

                    function HN(NN) {
                      var nN, eN = Array(NN.length >> lu[2]);
                      for (nN = lu[6]; nN < eN.length; nN++) eN[nN] = lu[6];
                      for (nN = lu[6]; nN < NN.length * lu[86]; nN += lu[86]) eN[nN >> lu[93]] |= (NN.charCodeAt(nN / lu[86]) & lu[32]) << lu[98] - nN % lu[100];
                      return eN
                    }

                    function FN(...NN) {
                      for (Pu(NN[lu[0]] = lu[1], NN[lu[18]] = ""), NN[lu[151]] = lu[6]; NN[lu[151]] < NN[lu[6]].length * lu[100]; NN[lu[151]] += lu[86]) NN[lu[18]] += String.fromCharCode(NN[lu[6]][NN[lu[151]] >> lu[93]] >>> lu[98] - NN[lu[151]] % lu[100] & lu[32]);
                      return NN[lu[18]]
                    }

                    function fN(...NN) {
                      return NN[lu[0]] = lu[2], NN[lu[6]] >>> NN[lu[1]] | NN[lu[6]] << lu[100] - NN[lu[1]]
                    }

                    function rN(...NN) {
                      return NN[lu[0]] = lu[2], NN[lu[6]] >>> NN[lu[1]]
                    }

                    function dN(...NN) {
                      return NN[lu[0]] = lu[5], NN[lu[6]] & NN[lu[1]] ^ ~NN[lu[6]] & NN[lu[2]]
                    }

                    function LN(...NN) {
                      return NN[lu[0]] = lu[5], NN[lu[6]] & NN[lu[1]] ^ NN[lu[6]] & NN[lu[2]] ^ NN[lu[1]] & NN[lu[2]]
                    }

                    function BN(...NN) {
                      return NN[lu[0]] = lu[1], fN(NN[lu[6]], lu[2]) ^ fN(NN[lu[6]], lu[152]) ^ fN(NN[lu[6]], lu[101])
                    }

                    function jN(NN) {
                      return fN(NN, lu[23]) ^ fN(NN, lu[117]) ^ fN(NN, lu[153])
                    }

                    function TN(...NN) {
                      return NN[lu[0]] = lu[1], fN(NN[lu[6]], lu[41]) ^ fN(NN[lu[6]], lu[42]) ^ rN(NN[lu[6]], lu[5])
                    }

                    function hN(...NN) {
                      return NN[lu[0]] = lu[1], fN(NN[lu[6]], lu[154]) ^ fN(NN[lu[6]], lu[102]) ^ rN(NN[lu[6]], lu[10])
                    }

                    function RN(...nN) {
                      var eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, RN, YN;
                      for (Pu(nN[lu[0]] = lu[2], nN[lu[2]] = new Array(lu[223], -lu[224], lu[225], -lu[226], lu[227], -lu[228], lu[229], lu[230]), nN[-lu[231]] = new Array(lu[103])), Pu(nN[lu[6]][nN[lu[1]] >> lu[93]] |= lu[26] << lu[98] - nN[lu[1]] % lu[100], nN[lu[6]][(nN[lu[1]] + lu[103] >> lu[116] << lu[31]) + lu[40]] = nN[lu[1]]), fN = lu[6]; fN < nN[lu[6]].length; fN += lu[58]) {
                        for (Pu(eN = nN[lu[2]][lu[6]], tN = nN[lu[2]][lu[1]], ON = nN[lu[2]][lu[2]], VN = nN[lu[2]][lu[5]], uN = nN[lu[2]][lu[31]], KN = nN[lu[2]][lu[93]], HN = nN[lu[2]][lu[23]], FN = nN[lu[2]][lu[41]]), rN = lu[6]; rN < lu[103]; rN++) Pu(nN[-lu[231]][rN] = rN < lu[58] ? nN[lu[6]][rN + fN] : XN(XN(XN(hN(nN[-lu[231]][rN - lu[2]]), nN[-lu[231]][rN - lu[41]]), TN(nN[-lu[231]][rN - lu[40]])), nN[-lu[231]][rN - lu[58]]), RN = XN(XN(XN(XN(FN, jN(uN)), dN(uN, KN, HN)), NN[lu[109]][rN]), nN[-lu[231]][rN]), YN = XN(BN(eN), LN(eN, tN, ON)), FN = HN, HN = KN, KN = uN, uN = XN(VN, RN), VN = ON, ON = tN, tN = eN, eN = XN(RN, YN));
                        Pu(nN[lu[2]][lu[6]] = XN(eN, nN[lu[2]][lu[6]]), nN[lu[2]][lu[1]] = XN(tN, nN[lu[2]][lu[1]]), nN[lu[2]][lu[2]] = XN(ON, nN[lu[2]][lu[2]]), nN[lu[2]][lu[5]] = XN(VN, nN[lu[2]][lu[5]]), nN[lu[2]][lu[31]] = XN(uN, nN[lu[2]][lu[31]]), nN[lu[2]][lu[93]] = XN(KN, nN[lu[2]][lu[93]]), nN[lu[2]][lu[23]] = XN(HN, nN[lu[2]][lu[23]]), nN[lu[2]][lu[41]] = XN(FN, nN[lu[2]][lu[41]]))
                      }
                      return nN[lu[2]]
                    }

                    function XN(...NN) {
                      return Pu(NN[lu[0]] = lu[2], NN[-lu[232]] = (NN[lu[6]] & lu[52]) + (NN[lu[1]] & lu[52]), NN[lu[51]] = (NN[lu[6]] >> lu[58]) + (NN[lu[1]] >> lu[58]) + (NN[-lu[232]] >> lu[58])), NN[lu[51]] << lu[58] | NN[-lu[232]] & lu[52]
                    }
                    return Pu(NN[lu[0]] = lu[6], NN[-lu[93]] = lu[6], NN[lu[51]] = ""), NN[lu[109]] = new Array(lu[159], lu[160], -lu[161], -lu[162], lu[163], lu[164], -lu[165], -lu[166], -lu[167], lu[168], lu[169], lu[170], lu[171], -lu[172], -lu[173], -lu[174], -lu[175], -lu[176], lu[177], lu[178], lu[179], lu[180], lu[181], lu[182], -lu[183], -lu[184], -lu[185], -lu[186], -lu[187], -lu[188], lu[189], lu[190], lu[191], lu[192], lu[193], lu[194], lu[195], lu[196], -lu[197], -lu[198], -lu[199], -lu[200], -lu[201], -lu[202], -lu[203], -lu[204], -lu[205], lu[206], lu[207], lu[208], lu[209], lu[210], lu[211], lu[212], lu[213], lu[214], lu[215], lu[216], -lu[217], -lu[218], -lu[219], -lu[220], -lu[221], -lu[222]), {
                      hex: function(...NN) {
                        return NN[lu[0]] = lu[1], VN(function(...NN) {
                          return NN[lu[0]] = lu[1], FN(RN(HN(NN[lu[6]]), NN[lu[6]].length * lu[86]))
                        }(KN(NN[lu[6]])))
                      },
                      b64: nN,
                      any: eN,
                      hex_hmac: function(NN, nN) {
                        return VN(ON(KN(NN), KN(nN)))
                      },
                      b64_hmac: nN,
                      any_hmac: eN
                    }
                  }();
                  console.log(NN)
                }
                "sFVVid5" in au && FN(), Pu(DN[VN] = lu[114], oN[yN++] = VN, pN ||= (0, bu[lu[233]])(VN))
              } else {
                function fN() {
                  console.log((function(...NN) {
                    for (Pu(NN[lu[0]] = lu[1], NN[lu[18]] = NN[lu[6]].length, NN[lu[2]] = [], NN[lu[5]] = lu[6], NN[lu[31]] = lu[6], NN[lu[6]].sort(((NN, nN) => NN - nN))), NN[lu[104]] = lu[6]; NN[lu[104]] < NN[lu[18]]; NN[lu[104]]++)
                      if (!(NN[lu[104]] > lu[6] && NN[lu[6]][NN[lu[104]]] === NN[lu[6]][NN[lu[104]] - lu[1]]))
                        for (Pu(NN[lu[5]] = NN[lu[104]] + lu[1], NN[lu[31]] = NN[lu[18]] - lu[1]); NN[lu[5]] < NN[lu[31]];)
                          if (NN[lu[6]][NN[lu[104]]] + NN[lu[6]][NN[lu[5]]] + NN[lu[6]][NN[lu[31]]] < lu[6]) NN[lu[5]]++;
                          else if (NN[lu[6]][NN[lu[104]]] + NN[lu[6]][NN[lu[5]]] + NN[lu[6]][NN[lu[31]]] > lu[6]) NN[lu[31]]--;
                    else {
                      for (NN[lu[2]].push([NN[lu[6]][NN[lu[104]]], NN[lu[6]][NN[lu[5]]], NN[lu[6]][NN[lu[31]]]]); NN[lu[5]] < NN[lu[31]] && NN[lu[6]][NN[lu[5]]] === NN[lu[6]][NN[lu[5]] + lu[1]];) NN[lu[5]]++;
                      for (; NN[lu[5]] < NN[lu[31]] && NN[lu[6]][NN[lu[31]]] === NN[lu[6]][NN[lu[31]] - lu[1]];) NN[lu[31]]--;
                      Pu(NN[lu[5]]++, NN[lu[31]]--)
                    }
                    return NN[lu[2]]
                  }))
                }
                "_Al4rzY" in au && fN(), !pN && (0, bu[lu[233]])(VN) && Pu(DN[VN] = lu[114], oN[8 - lu[1]] = VN, pN = lu[114])
              }
            else MN < 4 && Pu(DN[VN] = lu[114], CN[MN++] = VN)
          }
        },
        SN = (0, su[lu[94]])(NN),
        kN = SN ? SN.replaced : (() => {
          try {
            return ON[NN]
          } catch {
            return lu[3]
          }
        })();
      if (wN((() => {
          ON[NN] = IN
        })), typeof kN === lu[234] + lu[235]) {
        const NN = kN;
        wN((() => {
          NN(IN)
        }))
      }
      if (SN) {
        const nN = SN.reports;
        wN((() => {
          for (const eN in nN)(0, uV[lu[236]])(uV[lu[120]], nN, [eN]) && eN !== NN && IN(eN, nN[eN])
        }))
      }
      const UN = SN ? lu[2] : lu[1];
      let QN = lu[29];
      const lN = (...nN) => (nN[lu[0]] = lu[6], sN ? lu[114] : (Pu(nN[lu[237]] = lu[29], QN = !wN((() => {
          nN[lu[237]] = ON[NN] !== IN
        }))), nN[lu[237]])),
        xN = YN(((...nN) => {
          nN[lu[0]] = lu[6];
          const eN = (0, uV.I)(ON, NN);
          return (eN === lu[4] || void 0 === eN ? void 0 : eN.configurable) !== lu[29] || typeof eN[lu[263]] !== lu[234] + lu[235] || GN !== UN
        })),
        aN = {},
        PN = () => {
          try {
            return navigator[lu[257] + "tSub"]
          } catch {
            return aN
          }
        },
        EN = PN(),
        mN = eN,
        WN = mN === lu[4] ? ((...NN) => {
          NN[lu[0]] = lu[6];
          const nN = lu[35];
          Pu(NN[-lu[238]] = lu[29], NN[lu[1]] = nN - lu[1]);
          const eN = TextDecoder[lu[239] + lu[240]][lu[241]],
            tN = function() {
              NN[lu[1]]++, NN[lu[1]] === nN && (Du((() => LN(lu[29], lu[114]))) && (NN[-lu[238]] = lu[114]), NN[lu[1]] = lu[6]);
              for (var tN = arguments[lu[0]], ON = new Array(tN), VN = lu[6]; VN < tN; VN++) ON[VN] = arguments[VN];
              return (0, uV[lu[236]])(eN, this, ON)
            };
          return wN((() => {
            TextDecoder[lu[239] + lu[240]][lu[241]] = tN
          })), () => NN[-lu[238]] ? lu[2] : vu((() => TextDecoder[lu[239] + lu[240]][lu[241]] !== tN ? lu[23] : lu[6]))
        })() : () => vu((() => mN[lu[255] + lu[256]]())),
        zN = (0, Ve[lu[258]])(),
        qN = (0, uV[lu[121]])(lu[4]),
        AN = (0, uV[lu[121]])(lu[4]);
      let Nn = lu[6],
        nn = lu[6],
        en = lu[6];
      const tn = (0, uV[lu[121]])(lu[4]),
        On = (0, uV[lu[121]])(lu[4]);
      let Vn = lu[4],
        un = (0, uV[lu[121]])(lu[4]);
      const Kn = (NN, nN) => {
          Pu(qN[Nn] = NN, AN[Nn] = nN, Nn++)
        },
        Hn = (...NN) => (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = lu[3]), (NN[lu[1]] = (AN[NN[lu[6]]] ? On : tn)[qN[NN[lu[6]]]]) !== lu[4] && void 0 !== NN[lu[1]] ? NN[lu[1]] : -lu[1]),
        Fn = (0, uV[lu[7]])("d2lvNjQz"),
        fn = (0, uV[lu[7]])("amtsa2plZndu"),
        rn = [
          [(0, uV[lu[7]])("aW9qZndlODNq"), lu[242]],
          [(0, uV[lu[7]])("a3Bq"), "4"],
          [(0, uV[lu[7]])("dXJocmZm"), "5"]
        ],
        dn = [
          [(0, uV[lu[7]])(lu[244] + lu[243]), lu[7]],
          [(0, uV[lu[7]])(lu[244] + "w="), "o"]
        ],
        Ln = (0, uV[lu[7]])("eTR5bnM="),
        Bn = (0, uV[lu[7]])("aHRleWpldA=="),
        jn = (0, uV[lu[7]])("c2RmbGpneGxmY2pr"),
        Tn = [
          [(0, uV[lu[7]])("a3NhZmR1"), lu[233]],
          [(0, uV[lu[7]])("ZGZnYWFzZGFz"), lu[251]],
          [jn, lu[248]],
          [(0, uV[lu[7]])("bGFzZWRraGFz"), lu[245]],
          [(0, uV[lu[7]])("cW16ZjhrM24="), lu[18]]
        ],
        hn = [
          [Ln, lu[246]],
          [Bn, lu[247]],
          [(0, uV[lu[7]])("bmI3ZnEy"), lu[51]]
        ],
        Rn = (0, uV[lu[7]])("bGtxM20="),
        Xn = (0, uV[lu[7]])("bWtxN3" + lu[243]),
        Yn = ["mk:tw", "mk:jf"],
        gn = ((...NN) => {
          NN[lu[0]] = lu[6];
          try {
            return NN[lu[51]] = lu[3], (NN[lu[51]] = ON[(0, uV[lu[7]])("V2ViU29ja2V0")]) === lu[4] || void 0 === NN[lu[51]] ? void 0 : NN[lu[51]][lu[239] + lu[240]]
          } catch {
            return lu[3]
          }
        })(),
        Jn = ["send", "close", "addEventListener", "removeEventListener", lu[253] + lu[252] + lu[248]],
        wn = ["onmessage", "onopen", "onclos" + lu[49], "onerro" + lu[233]];
      let Zn = lu[29];
      const bn = (...NN) => {
          NN[lu[0]] = lu[6];
          const eN = nN();
          eN === lu[4] || Zn || (Zn = YN((() => {
            if (gn !== lu[3] && (0, uV.J)(eN) !== gn) return lu[114];
            for (let NN = lu[6]; NN < Jn[lu[0]]; NN++)
              if ((0, uV[lu[236]])(uV[lu[120]], eN, [Jn[NN]])) return lu[114];
            for (let NN = lu[6]; NN < wn[lu[0]]; NN++)
              if (eN[wn[NN]] !== lu[4] && eN[wn[NN]] !== lu[3]) return lu[114];
            return lu[29]
          })))
        },
        Gn = (0, uV[lu[7]])("RXZlbnQ=");
      let sn = Ue[lu[250]][lu[266]],
        cn = lu[6];
      const yn = () => cn++ === lu[93] ? (cn = lu[6], LN(lu[29]) ? Ue[lu[94]].CheckFuncHit : lu[6]) : lu[6],
        Cn = (0, uV[lu[121]])(lu[4]),
        Mn = tN[lu[0]];
      for (let HN = lu[6]; HN < Mn; HN++) {
        const NN = (0, uV[lu[236]])(uV.bb, tN, [HN]);
        Cn[HN] = NN >= 99 && NN <= 122 ? NN : lu[6]
      }
      const Dn = (...NN) => {
          return NN[lu[0]] = lu[2], typeof NN[lu[6]] === lu[234] + lu[235] && (0, uV[lu[236]])(uV.Q, NN[lu[1]], [(nN = NN[lu[6]], (0, uV.l)(uV.v, nN, []))]) !== lu[4];
          var nN
        },
        pn = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        vn = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        In = [
          [ku["Dispat" + lu[252] + lu[248]], () => !Dn(EventTarget[lu[239] + lu[240]][lu[253] + lu[252] + lu[248]], pn)],
          [ku.PerformanceNow, () => !Dn(performance[lu[254]], vn)],
          [ku["DateNo" + lu[120]], () => !Dn(Date[lu[254]], vn)]
        ],
        Sn = (0, uV[lu[121]])(lu[4]);
      let Un = lu[6];
      const Qn = {
        stackCheck: (...NN) => {
          Pu(NN[lu[0]] = lu[6], NN[lu[51]] = lu[4]);
          const nN = Du((() => (NN[lu[51]] = dN(lu[114]), NN[lu[51]] !== lu[4])));
          return NN[lu[51]] !== lu[4] && BN === lu[4] && (BN = (0, Cu[lu[247]])(NN[lu[51]][lu[106]], NN[lu[51]][lu[107]])), nN
        },
        [lu[255] + lu[256]]: (...NN) => {
          NN[lu[0]] = lu[6];
          const nN = WN();
          if (nN === lu[2]) return lu[2];
          if (bN[Fn]) return lu[5];
          const eN = vu((() => ON[fn] ? lu[31] : lu[6]));
          return eN !== lu[6] ? eN === lu[31] ? lu[31] : lu[6] : nN === pu ? lu[6] : nN === lu[23] ? lu[23] : (JN(), tN = Function[lu[239] + lu[240]], VN = lu[262], uN = (...NN) => (NN[lu[0]] = lu[1], NN[lu[6]].writable !== lu[114]), Du((() => {
            const NN = Object.getOwnPropertyDescriptor(tN, VN);
            return void 0 !== NN && uN(NN)
          })) ? lu[41] : lu[6]);
          var tN, VN, uN
        },
        indexPassReplaced: lN,
        [lu[257] + "tSubChanged"]: (...NN) => {
          if (NN[lu[0]] = lu[6], EN === aN || QN) return lu[29];
          const nN = PN();
          return nN !== aN && nN !== EN
        },
        held: () => {
          let NN = Mn;
          for (let nN = lu[6]; nN < In[lu[0]] + Un; nN++) {
            const eN = nN < In[lu[0]] ? In[nN] : Sn[nN - In[lu[0]]];
            eN[lu[6]] < NN && YN(eN[lu[1]]) && (NN = eN[lu[6]])
          }
          return NN < Mn ? Cn[NN] : lu[6]
        },
        qF: () => zN ? Ve[lu[251]] : lu[86],
        [lu[259] + lu[260] + "Subs"]: (...NN) => {
          NN[lu[0]] = lu[6];
          const nN = HN[lu[258]].jR[lu[259] + lu[260]];
          return typeof nN === lu[261] && nN > lu[6] ? nN > lu[52] ? lu[52] : nN : lu[6]
        },
        ["getCom" + lu[271]]: (...NN) => {
          Pu(NN[lu[0]] = lu[6], NN[lu[18]] = lu[3], Nn = lu[6]);
          for (let eN = lu[6]; eN < yN; eN++) Kn(oN[eN], lu[114]);
          for (let eN = lu[6]; eN < rn[lu[0]]; eN++) bN[rn[eN][lu[6]]] && Kn(rn[eN][lu[1]], lu[114]);
          const nN = vu((() => Mu(atob[lu[262]](), fN) ? lu[6] : lu[1]));
          nN === lu[1] && Kn(lu[264], lu[114]), JN();
          const tN = nN === pu ? pu : vu(((...NN) => {
            NN[lu[0]] = lu[6];
            const nN = Object.getOwnPropertyDescriptor(window, "atob");
            return nN === lu[3] ? pu : nN[lu[263]] !== lu[3] ? lu[1] : lu[6]
          }));
          tN === lu[1] && Kn(lu[94], lu[114]);
          const ON = tN === pu;
          for (let eN = lu[6]; eN < dn[lu[0]] && !ON; eN++) bN[dn[eN][lu[6]]] && Kn(dn[eN][lu[1]], lu[114]);
          const VN = Nn > yN;
          NN[lu[102]] = lu[4], yN === lu[6] && (MN > lu[6] ? NN[lu[102]] = CN[lu[6]] : vN ? NN[lu[102]] = "fp" : VN || (NN[lu[102]] = bN[Ln] ? lu[246] : bN[Bn] ? lu[247] : lu[4]));
          for (let eN = lu[6]; eN < Tn[lu[0]] && !ON; eN++) bN[Tn[eN][lu[6]]] && Kn(Tn[eN][lu[1]], lu[114]);
          const uN = Nn,
            KN = (0, yu[lu[49]])(),
            HN = KN !== lu[4] && (0, kn[lu[233]])(KN);
          HN && !ON && Kn(KN, lu[29]), xN && Kn("ix", lu[29]), cN && Kn("il", lu[29]);
          for (let eN = lu[6]; eN < MN; eN++) Kn(CN[eN], lu[114]);
          for (let eN = lu[6]; eN < hn[lu[0]]; eN++) bN[hn[eN][lu[6]]] && Kn(hn[eN][lu[1]], lu[114]);
          bN[Rn] && Kn("mk:lk", lu[114]);
          const FN = ((...NN) => {
            NN[lu[0]] = lu[1];
            for (let nN = lu[6]; nN < Yn[lu[0]]; nN++)
              if (NN[lu[6]] === Yn[nN]) return Yn[nN];
            return lu[4]
          })(bN[Xn]);
          if (FN !== lu[4] && Kn(FN, lu[114]), eN !== lu[4] && iN(eN.emitReplaced) === lu[114] && Kn("mk:em", lu[114]), Zn && Kn("3s", lu[29]), uV.U && Kn("3b", lu[29]), JN(), gN && Kn("3d", lu[29]), ON && Kn("3g", lu[29]), KN === lu[4] || HN || Kn(KN, lu[29]), BN !== lu[4] && Kn(BN, lu[29]), XN === lu[4] && eN !== lu[4]) {
            const NN = iN(eN[lu[255] + "mMeshHitStac" + lu[258]]);
            typeof NN === lu[84] && (XN = (0, Cu[lu[264]])(NN, rN, rN[lu[0]] - lu[1]))
          }
          XN !== lu[4] && Kn(XN, lu[29]), jN === lu[4] && Ve[lu[264]] !== lu[4] && Pu(jN = (0, Cu[lu[14]])(Ve[lu[264]]), TN = (0, Cu[lu[94]])(Ve[lu[264]], iN((() => Ve[lu[49]] === lu[4] ? lu[4] : (0, uV[lu[265]])(Ve[lu[49]]))))), jN !== lu[4] && Kn(jN, lu[29]), TN !== lu[4] && Kn(TN, lu[29]), hN === lu[4] && typeof Ve[lu[7]] === lu[84] && Pu(hN = (0, Cu[lu[258]])(Ve[lu[7]]), RN = (0, Cu[lu[121]])(Ve[lu[7]], iN((() => Ve[lu[121]] === lu[4] ? lu[4] : (0, uV[lu[265]])(Ve[lu[121]]))))), hN !== lu[4] && Kn(hN, lu[29]), RN !== lu[4] && Kn(RN, lu[29]);
          const dN = (0, Cu[lu[268]])(Ve[lu[83]], Ve[lu[118]]);
          if (dN !== lu[4] && Kn(dN, lu[29]), Nn === lu[6]) return lu[4];
          if (NN[lu[102]] === lu[4] && AN[lu[6]] && !(0, bu[lu[233]])(qN[lu[6]]))
            for (let eN = lu[1]; eN < uN; eN++)
              if (AN[eN] && (0, bu[lu[233]])(qN[eN])) {
                const NN = qN[eN];
                for (let nN = eN; nN > lu[6]; nN--) Pu(qN[nN] = qN[nN - lu[1]], AN[nN] = AN[nN - lu[1]]);
                Pu(qN[lu[6]] = NN, AN[lu[6]] = lu[114]);
                break
              } if (Pu(NN[lu[2]] = lu[6], NN[lu[14]] = NN[lu[102]] === lu[4] ? lu[6] : uN), NN[lu[14]] > lu[6] && KN !== lu[4] && HN && !ON) {
            for (let nN = NN[lu[14]]; nN > lu[6]; nN--) Pu(qN[nN] = qN[nN - lu[1]], AN[nN] = AN[nN - lu[1]]);
            Pu(qN[lu[6]] = KN, AN[lu[6]] = lu[29], NN[lu[2]] = lu[1], NN[lu[14]]++)
          }
          if (NN[lu[49]] = lu[6], nn++ % lu[2] === lu[1])
            for (let eN = lu[1]; eN < Nn; eN++) Hn(eN) < Hn(NN[lu[49]]) && (NN[lu[49]] = eN);
          const LN = qN[NN[lu[49]]];
          (AN[NN[lu[49]]] ? On : tn)[LN] = en++;
          const YN = NN[lu[49]] >= NN[lu[2]] && NN[lu[49]] < NN[lu[14]];
          if (!AN[NN[lu[49]]] || LN === NN[lu[102]] || NN[lu[49]] === lu[6] && !YN) return LN === lu[248] ? (0, bu.M)(bN[jn], bu[lu[51]]) : LN;
          const wN = (NN[lu[18]] = NN[lu[102]]) !== lu[4] && void 0 !== NN[lu[18]] ? NN[lu[18]] : qN[lu[6]];
          return wN !== Vn && Pu(Vn = wN, un = (0, uV[lu[121]])(lu[4])), un[LN] ??= (0, bu.G)(LN, wN)
        }
      };
      let xn = Ue[lu[250]][lu[266]];
      const an = () => sn !== Ue[lu[250]][lu[266]] ? sn : xn;
      let Pn = lu[6],
        En = lu[2],
        mn = lu[6],
        Wn = lu[6];
      return {
        checks: Qn,
        checkEvent: (...NN) => {
          NN[lu[0]] = lu[1];
          try {
            const nN = ON[Gn];
            if (typeof nN === lu[234] + lu[235] && !(NN[lu[6]] instanceof nN) && !(0, uV[lu[249]])(NN[lu[6]])) return sn = Ue[lu[250]].NotEvent, lu[6];
            if (NN[lu[6]].isTrusted === lu[29]) return lu[6];
            let eN = lu[6];
            for (const tN in NN[lu[6]]) eN++;
            return eN < lu[10] ? (sn = Ue[lu[250]]["FewPropertie" + lu[251]], lu[6]) : yn()
          } catch {}
          return lu[6]
        },
        checkPadCall: () => {
          try {
            return yn()
          } catch {
            return lu[6]
          }
        },
        usedProp: an,
        watchHeld: (...NN) => {
          Pu(NN[lu[0]] = lu[2], NN[lu[2]] = lu[3]);
          const nN = wN((() => {
            NN[lu[2]] = NN[lu[1]]()
          }));
          Sn[Un++] = [NN[lu[6]], () => !nN || NN[lu[1]]() !== NN[lu[2]]]
        },
        kr: (...NN) => {
          NN[lu[0]] = lu[6];
          const nN = lN();
          return ((...NN) => {
            if (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = lu[3], NN[lu[2]] = lu[3]), eN !== lu[4]) {
              const nN = iN(eN.qH),
                tN = "v3" === nN ? lu[5] : "v5" === nN ? lu[93] : "v6" === nN ? lu[23] : lu[2];
              tN !== lu[2] && (En = tN);
              const ON = iN(eN["inbuil" + lu[269] + lu[270]]);
              typeof ON === lu[261] && ON >= lu[6] && ON <= lu[117] && (ON | lu[6]) === ON && (mn = ON), Pu(NN[lu[1]] = iN(eN.reflectApplyHit), NN[lu[2]] = iN(eN.definerHit))
            }
            const nN = NN[lu[6]] ? lu[40] : "11" === NN[lu[2]] ? lu[117] : "13" === NN[lu[2]] ? lu[152] : NN[lu[1]] !== lu[3] && NN[lu[1]] !== lu[4] ? lu[2] : "10" === NN[lu[2]] ? lu[10] : "12" === NN[lu[2]] ? lu[24] : lu[6];
            nN !== lu[6] && (Wn = nN)
          })(nN), Pn++ % 10 === lu[6] && (bn(), Du((() => !Mu(ON[VN][lu[262]][lu[262]](), fN))) && (xn = xn === Ue[lu[250]][lu[267]] ? Ue[lu[250]][lu[267]] : Ue[lu[250]].Fr), Du((() => !Mu(ON[VN][lu[262]](), fN))) && (xn = Ue[lu[250]][lu[267]])), {
            flags: nN ? Ue[lu[94]].Butto : lu[6],
            values: [
              [Ue[lu[268]].PhysicsVersion, En],
              [Ue[lu[268]]["Inbuil" + lu[269] + lu[270]], mn],
              [Ue[lu[268]]["AltCom" + lu[271]], Wn],
              [Ue[lu[268]]["ProbeUsedPro" + lu[7]], an()]
            ]
          }
        }
      }
    };
    const Eu = "[bloxd-wasm-client]";
    (0, Me.j)(aV.A);
    const mu = "bloxdWasmDownloadFailed",
      Wu = et.d,
      zu = "boot",
      qu = "playSources",
      Au = "wasmBuild",
      NK = "bloxd-wasm-playable-legacy",
      nK = 1048576,
      eK = 8 * nK,
      tK = 1006,
      OK = 1e3,
      VK = "You lost connection to the server.",
      uK = "general:lostConnection",
      KK = 1048576,
      HK = 5e3,
      FK = 100,
      fK = [2e3, 1e4, 3e4],
      rK = 3e4,
      dK = 1500;
    let LK = null,
      BK = null,
      jK = !1,
      TK = !1,
      hK = !1,
      RK = null,
      XK = null,
      YK = null,
      gK = null,
      JK = null,
      iK = null,
      wK = null;
    const ZK = new class {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = NN, this.soundOn = nN, this.now = eN, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(NN) {
        var nN;
        this.stopped || (null === (nN = this.player) || void 0 === nN || nN.preload(NN))
      }
      endSession() {
        var NN, nN;
        null === (NN = this.player) || void 0 === NN || NN.liftMuffle(), null === (nN = this.player) || void 0 === nN || nN.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var NN;
        null === (NN = this.player) || void 0 === NN || NN.freeSoundsAfterGame()
      }
      load(NN) {
        if (null !== this.player || this.stopped) return;
        this.player = NN, NN.setMaster(this.master, this.soundOn);
        const nN = this.now(),
          eN = this.local;
        this.local = [];
        for (const ON of eN)
          if (!(ON.stopped || !ON.loop && nN - ON.at >= 300)) try {
            this.start(ON, NN, nN)
          } catch (tN) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", tN)
          }
      }
      start(NN, nN, eN) {
        const {
          name: tN,
          pos: ON,
          ear: VN,
          maxHearDist: uN,
          refDistance: KN,
          loop: HN,
          fade: FN
        } = NN, fN = nN.playGame(tN, ve(NN, eN), ON, VN, uN, KN, HN);
        if (NN.sound = fN, 1 !== NN.rate && fN.rate(NN.rate), null !== NN.panner && fN.setPannerAttr(NN.panner), null !== NN.moved && fN.setPosition(NN.moved), null !== NN.muffle && fN.setMuffle(NN.muffle), null !== FN && eN - FN.at < FN.ms) {
          const nN = pe(this.master);
          nN > 0 ? fN.fade(0, NN.volume * nN, FN.at + FN.ms - eN) : fN.setRelativeVolume(NN.volume)
        }
      }
      onAudioEvent(NN, nN, eN, tN) {
        var ON, VN;
        return null === (ON = null === (VN = this.player) || void 0 === VN ? void 0 : VN.onAudioEvent(NN, nN, eN, tN)) || void 0 === ON || ON
      }
      applyListener(NN) {
        var nN;
        null === (nN = this.player) || void 0 === nN || nN.applyListener(NN)
      }
      playGame(NN, nN, eN, tN, ON, VN, uN) {
        if (this.stopped) return De.b;
        if (this.player) return this.player.playGame(NN, nN, eN, tN, ON, VN, uN);
        const KN = this.now();
        this.local = this.local.filter((NN => !NN.stopped && (NN.loop || KN - NN.at < 300)));
        const HN = {
          name: NN,
          volume: pe(nN),
          fade: null,
          pos: eN && [eN[0], eN[1], eN[2]],
          ear: tN && [tN[0], tN[1], tN[2]],
          maxHearDist: ON,
          refDistance: VN,
          loop: uN,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: KN,
          stopped: !1,
          sound: null
        };
        this.local.push(HN);
        const FN = {
          stop: () => {
            var NN;
            return HN.stopped = !0, null === (NN = HN.sound) || void 0 === NN || NN.stop(), FN
          },
          fade: (NN, nN, eN) => {
            if (HN.sound) return HN.sound.fade(NN, nN, eN), FN;
            const tN = pe(this.master),
              ON = pe(tN > 0 ? nN / tN : nN > 0 ? HN.volume : 0),
              VN = this.now(),
              uN = ve(HN, VN);
            return HN.volume = ON, HN.fade = eN > 0 && uN !== ON ? {
              from: uN,
              at: VN,
              ms: eN
            } : null, FN
          },
          rate: NN => (HN.sound ? HN.sound.rate(NN) : HN.rate = NN, FN),
          getVolume: () => HN.sound ? HN.sound.getVolume() : HN.volume * pe(this.master),
          getRelativeVolume: () => HN.sound ? HN.sound.getRelativeVolume() : HN.volume,
          setRelativeVolume: NN => (HN.sound ? HN.sound.setRelativeVolume(NN) : (HN.volume = pe(NN), HN.fade = null), FN),
          setPannerAttr: NN => (HN.sound ? HN.sound.setPannerAttr(NN) : HN.panner = {
            ...NN
          }, FN),
          setPosition: NN => (HN.sound ? HN.sound.setPosition(NN) : HN.moved = [NN[0], NN[1], NN[2]], FN),
          setMuffle: NN => (HN.sound ? HN.sound.setMuffle(NN) : HN.muffle = NN, FN)
        };
        return FN
      }
      setMaster(NN, nN) {
        var eN;
        this.master = NN, this.soundOn = nN, null === (eN = this.player) || void 0 === eN || eN.setMaster(NN, nN)
      }
      stop() {
        var NN;
        this.stopped = !0, null === (NN = this.player) || void 0 === NN || NN.stopAll();
        for (const nN of this.local) nN.stopped = !0;
        this.local = []
      }
    }((0, ue.e)(), !0);
    let bK = {
        wasm: "unknown",
        client: String(yn.b)
      },
      GK = null,
      sK = !1,
      cK = () => {};
    const oK = new Promise((NN => {
      cK = nN => {
        sK = !0, NN(nN)
      }
    }));
    let yK = () => {};
    const CK = new Promise((NN => {
      yK = NN
    }));
    let MK, DK = null,
      pK = null,
      vK = null,
      IK = null;
    const SK = function(NN) {
      let {
        load: nN,
        coreReady: eN,
        prestartWorldgen: tN,
        markLoaded: ON
      } = NN;
      const VN = new Set,
        uN = function(NN, eN) {
          let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return nN(NN).then((() => {
            tN() && ON({
              atMs: performance.now(),
              by: eN
            })
          }))
        };
      return {
        ahead: (NN, nN) => {
          const ON = uN(NN, "ahead", nN);
          VN.add(ON), ON.catch((() => {})).finally((() => {
            VN.delete(ON)
          })), eN.then((eN => {
            null !== eN && nN() && tN(NN)
          }))
        },
        forJoin: NN => {
          const nN = uN(NN, "join");
          return 0 === VN.size ? nN : nN.catch((() => uN(NN, "join")))
        }
      }
    }({
      load: NN => (0, xN.o)(ZK, NN),
      coreReady: oK,
      prestartWorldgen: kK,
      markLoaded: BN.p
    });

    function kK(NN) {
      var nN;
      (0, gu.e)(NN) && (null === (nN = vK) || void 0 === nN || nN.prestart())
    }
    let UK = null,
      QK = null,
      lK = null,
      xK = null,
      aK = null,
      PK = null,
      EK = null,
      mK = null,
      WK = null,
      zK = null,
      qK = null,
      AK = null,
      NH = null,
      nH = null,
      eH = null,
      tH = !1,
      OH = null;
    const VH = new Set,
      uH = new Set;

    function KH(NN) {
      if (!VH.has(NN)) {
        VH.add(NN);
        for (const eN of uH) try {
          eN(NN)
        } catch (nN) {
          console.error(`${Eu} a startup listener threw`, nN)
        }
      }
    }

    function HH(NN) {
      tH = !0, NN.isStopped || KH("texturesIn")
    }
    let FH = 1,
      fH = -1 / 0;
    const rH = 1 << 25;
    let dH = -1 / 0,
      LH = -1 / 0,
      BH = !1,
      jH = null,
      TH = !1,
      hH = !1,
      RH = 0,
      XH = 0,
      YH = null,
      gH = !1;
    const JH = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let iH = 0,
      wH = 0,
      ZH = null,
      bH = null,
      GH = null,
      sH = null;
    const cH = new WeakMap;
    let oH = null,
      yH = null,
      CH = !1,
      MH = null,
      DH = null,
      pH = null,
      vH = null,
      IH = null,
      SH = null,
      kH = 0;
    const UH = new Set;
    let QH = 0,
      lH = 0,
      xH = 0,
      aH = null,
      PH = null,
      EH = null,
      mH = null,
      WH = -1 / 0,
      zH = -1 / 0,
      qH = null;
    const AH = new Set;
    let NF = !1,
      nF = null;
    const eF = new Map,
      tF = new Set;
    let OF = !1,
      VF = null;
    const uF = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let KF = null,
      HF = !1,
      FF = NN => (NN[0] !== ru.b.Board && NN[0] !== ru.b.Leaderboard || (HF = !0), [0, 0]),
      fF = () => {},
      rF = () => {},
      dF = null,
      LF = null;
    const BF = new class {
      constructor(NN) {
        this.reached = NN, this.next = 1
      }
      observe(NN) {
        if (!(NN < this.next)) {
          for (; this.next <= NN;) this.next *= 2;
          this.reached(NN)
        }
      }
    }((NN => {
      console.warn(`${Eu} chunk cancels from the server this session: ${NN}`)
    }));
    let jF = 1,
      TF = null,
      hF = null,
      RF = null,
      XF = null,
      YF = null,
      gF = null,
      JF = null,
      iF = null,
      wF = !1,
      ZF = !1,
      bF = 0;
    const GF = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(NN, nN) {
        let {
          activated: eN,
          joining: tN,
          joined: ON
        } = nN;
        if (null !== eN && eN !== this.join && (this.join = eN, this.marked = 0), null === this.join || (null === tN ? !ON : tN !== this.join)) return 0;
        const VN = NN & xt & ~this.marked;
        return this.marked |= VN, VN
      }
    };
    let sF = null,
      cF = !1,
      oF = null,
      yF = null;
    const CF = new Qt.b(new ut.e),
      MF = new lt.b(new ut.e, {
        request: NN => requestAnimationFrame(NN),
        cancel: NN => {
          cancelAnimationFrame(NN)
        }
      }, (() => {
        pF && (document.removeEventListener("visibilitychange", mr), window.removeEventListener("pagehide", Wr))
      }));
    let DF = !1,
      pF = !1,
      vF = "",
      IF = null;
    const SF = new class {
      constructor(NN) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !NN
      }
      get watching() {
        return null !== this.game
      }
      joined(NN) {
        this.firstSeen ? NN !== this.game && (this.game = null) : null !== NN && (this.firstSeen = !0, this.game = NN)
      }
      frame(NN, nN) {
        const eN = this.game;
        return null === eN ? null : NN === eN ? (this.game = null, null) : function(NN) {
          const nN = Qe.S.PlayerBound | Qe.V.PlayerChunk;
          return (NN & nN) === nN
        }(nN) ? (this.game = null, eN) : null
      }
    }(Pt.m);
    let kF = null,
      UF = !1;
    const QF = new class {
      constructor(NN) {
        this.dr = NN, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(NN, nN, eN) {
        (0, Le.e)(NN) && (this.lossPending = !1);
        const tN = eN - this.lastFrameMs;
        this.lastFrameMs = eN, this.lossPending && nN && (0, Le.h)(NN) ? (null === this.undrawnSinceMs || tN > 1e3) && (this.undrawnSinceMs = eN) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && eN - this.undrawnSinceMs >= 2e3)
      }
      hold(NN) {
        this.held = NN, this.show(NN || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(NN) {
        NN !== this.shown && (this.shown = NN, this.dr(NN))
      }
    }((NN => {
      HN.k.dr(BN.n, NN)
    }));
    let lF = !1;
    const xF = new class {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : be.g;
          this.dr = NN, this.hidden = nN, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(NN) {
          this.end(), this.countdown = new be.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !NN()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var NN;
          null === (NN = this.countdown) || void 0 === NN || NN.stop(), this.countdown = null, this.show(null)
        }
        show(NN) {
          NN !== this.stuck && (this.stuck = NN, this.dr(NN))
        }
      }((NN => {
        HN.k.dr(BN.h, NN)
      })),
      aF = new class {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Yr = NN, this.now = nN, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(NN, nN) {
          this.watched.has(NN) || (this.watched.add(NN), NN.addEventListener("webglcontextlost", (() => {
            nN() && this.contextLost()
          })), NN.addEventListener("webglcontextrestored", (() => {
            nN() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(NN, nN) {
          (0, Le.h)(NN) && nN && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(NN) {
          const nN = this.lastRestore;
          return null !== nN && NN - nN.atMs < 3e4 ? nN : null
        }
        contextRestored() {
          const NN = this.take();
          if (null === NN) this.lastRestore = null;
          else {
            var nN, eN;
            const tN = this.unheldRestore(NN.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.firstLostAtMs) && void 0 !== nN ? nN : NN.lostAtMs,
              asked: null !== (eN = null === tN || void 0 === tN ? void 0 : tN.asked) && void 0 !== eN && eN || NN.asked
            };
            const ON = NN.asked ? "restore_context" : "natural";
            this.Yr(`webgl_restored_${ON}_${NN.delay}`, `WebGL2 context restored (${ON}, wasm)`)
          }
        }
        gaveUp() {
          const NN = this.take();
          if (null !== NN) {
            var nN;
            const eN = this.unheldRestore(NN.lostAtMs),
              tN = null === eN ? NN.delay : (0, Be.l)(this.now() - eN.firstLostAtMs),
              ON = NN.asked || null !== (nN = null === eN || void 0 === eN ? void 0 : eN.asked) && void 0 !== nN && nN ? "restore_tried" : "restore_untried";
            this.Yr(`webgl_rejoin_${ON}_${tN}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const NN = this.lostAtMs;
          return null === NN ? null : (this.lostAtMs = null, {
            lostAtMs: NN,
            delay: (0, Be.l)(this.now() - NN),
            asked: this.asked
          })
        }
      }(Zt.reportRenderRecovery),
      PF = new class {
        constructor(NN) {
          var nN, eN, tN, ON;
          this.deps = NN, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (nN = NN.storage) && void 0 !== nN ? nN : Te.i, this.now = null !== (eN = NN.now) && void 0 !== eN ? eN : performance.now.bind(performance), this.wallNow = null !== (tN = NN.wallNow) && void 0 !== tN ? tN : Date.now, this.setTimer = null !== (ON = NN.setTimer) && void 0 !== ON ? ON : (NN, nN) => {
            setTimeout(NN, nN)
          }
        }
        watch(NN, nN) {
          this.watched.has(NN) || (this.watched.add(NN), NN.addEventListener("webglcontextlost", (() => {
            nN() && this.lost()
          })), NN.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const NN = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = NN, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = NN, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const NN = this.now(),
            nN = ++this.generation;
          this.setTimer((() => {
            nN === this.generation && this.end("restored", NN)
          }), 3e4)
        }
        reload(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (nN ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void NN();
          this.heldReload = NN, this.deps.hold(!0);
          const eN = ++this.generation,
            tN = () => this.lastLostAtMs + Fe.d + 5e3,
            ON = () => {
              this.setTimer(VN, Math.max(0, Math.min(5e3, tN() - this.now())))
            },
            VN = () => {
              eN === this.generation && (this.deps.probe() ? this.release("cleared_reload", NN) : this.now() >= tN() ? this.release("gave_up", NN) : ON())
            };
          ON()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const nN = (0, je.i)(this.storage);
          null !== nN && this.writeMarker(NN ? {
            lostAt: nN.lostAt
          } : {
            ...nN,
            leftAt: this.wallNow()
          })
        }
        release(NN, nN) {
          this.end(NN), nN()
        }
        end(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const eN = this.firstLostAtMs;
          if (this.clear(), null !== eN) {
            const {
              code: tN,
              message: ON
            } = (0, je.p)(NN, nN - eN);
            this.deps.Yr(tN, ON)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(je.e)
        }
        writeMarker(NN) {
          this.storage.setItem(je.e, NN)
        }
      }({
        Yr: Zt.reportRenderRecovery,
        probe: () => he("rust_webgl1" === (0, aV.A)()),
        hold: NN => {
          QF.hold(NN)
        }
      });
    let EF = !1,
      mF = !0,
      WF = null,
      zF = !1,
      qF = !1;

    function AF() {
      if (null === TF) return null;
      const {
        canvas: NN,
        element: nN,
        backend: eN
      } = TF, tN = {
        canvas: nN,
        renderer: Ce.e[eN]
      };
      return NN === nN ? tN : {
        ...tN,
        contextEvents: NN,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: NN
      }
    }

    function Nf() {
      return YK ??= Promise.all([eN.e(180), eN.e(101), eN.e(251), eN.e(280), eN.e(105), eN.e(104), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(55), eN.e(313), eN.e(81)]).then((() => eN(57366))).then((NN => (XK = NN, Object.assign(globalThis, {
        bloxdPreviewPage: NN.pagePreviews()
      }), NN)), (NN => {
        throw YK = null, NN
      })), YK
    }

    function nf() {
      return RK ??= eN.e(79).then((() => eN(58803))).catch((NN => {
        throw RK = null, new xN.d(NN)
      })), RK
    }
    class ef {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(NN) {
        return null !== this.host ? NN(this.host) : Nf().then((nN => (this.host ??= new nN.WasmPreviewHost(nN.pagePreviews()), NN(this.host))))
      }
      openMob(NN) {
        return this.open((nN => nN.openMob(NN)))
      }
      openPet(NN) {
        return this.open((nN => nN.openPet(NN)))
      }
      openMobLineup(NN) {
        return this.open((nN => nN.openMobLineup(NN)))
      }
      openCharacter(NN, nN) {
        return this.open((eN => eN.openCharacter(NN, nN)))
      }
    }

    function tf() {
      hK || (hK = !0, SV.f.setHost(new ef), (0, ct.p)(), DV.h.setFollower(Rr), Object.assign(globalThis, {
        bloxdPreviews: SV.f
      }))
    }

    function Of() {
      Nf().then((NN => {
        NN.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Vf() {
      let NN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (TK) return;
      TK = !0, EF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), mF = !EF, console.info(`${Eu} starting`), EF && !(0, Kt.f)(window.location.pathname) || Pr(), jK || (jK = !0, (0, BN.bb)(new ce(of, Sf, AF)), (0, dN.n)(new oe), (0, BN.$)(new ye((() => performance.now() - fH))), (0, BN.S)()), EF && HN.k.subscribe("appManagerUpdated|gameState", sf), tf(), (0, Zt.setCrashScreen)(Fd), (0, iV.m)(), (0, Ve.k)();
      let nN = null;
      try {
        nN = Qu("m8c2v60hz9", (() => {
          var NN, nN;
          return null !== (NN = null === (nN = DK) || void 0 === nN ? void 0 : nN.ws) && void 0 !== NN ? NN : null
        }), NN, "csmhgveodn")
      } catch (ON) {
        console.error(`${Eu} probes`, ON)
      }
      const tN = function() {
        const NN = (0, tV.l)(),
          nN = (0, tV.h)();
        let eN = !1;
        return tN => {
          NN && !eN && (eN = !0, (0, Zt.reportStaleBuildReload)(NN, nN, tN))
        }
      }();
      Yr(), EF || function() {
        const NN = function(NN) {
          var nN;
          const eN = new URLSearchParams(NN),
            tN = eN.get("game");
          return tN ? {
            game: tN,
            lobby: null !== (nN = eN.get("lobby")) && void 0 !== nN ? nN : null
          } : null
        }(window.location.search);
        if (NN) return (0, Cn.k)(NN.game) && Yr().request(), void Hf(NN.game, NN.lobby);
        const nN = new URLSearchParams(window.location.search).get("ws");
        if (!nN) return;
        oK.then((NN => {
          NN && async function(NN, nN) {
            try {
              await (0, xN.j)(NN), MH = xf(new WebSocket(nN)), null !== MH && pV.c.setGame(null), uf()
            } catch (ON) {
              console.error(`${Eu} ?ws=${nN} did not attach`, ON)
            }
          }(NN, nN)
        }))
      }(), async function(NN) {
        var nN, tN, VN, uN, KN, FN;
        if ("undefined" === typeof WebAssembly) return ur("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const fN = (0, aV.M)();
        let dN = await (0, aV.I)();
        if (Hr(dN) && function() {
            const NN = Date.now();
            return !(0, an.j)((0, an.m)(), Fr, NN, an.b) && (0, an.i)(Fr, NN, an.b)
          }()) {
          const NN = fr(dN, fN),
            nN = await async function(NN) {
              let {
                decline: nN,
                detail: eN,
                details: tN
              } = NN;
              console.warn(`${Eu} ${eN}: waiting for a WebGL context`);
              const ON = performance.now(),
                VN = await WV({
                  sleep: (NN, nN) => (0, ee.b)(NN, nN).catch((() => {})),
                  repick: async () => {
                    const NN = await (0, aV.O)();
                    return Hr(NN) ? null : {
                      oL: NN
                    }
                  },
                  showScreen: NN => {
                    const eN = (0, wn.m)("blockedAfterLoss" === nN ? "graphicsLost" : "noContext");
                    return sn({
                      ...eN,
                      cancel: EF ? eN.cancel : null
                    }, NN)
                  }
                }),
                uN = String(Math.round(performance.now() - ON));
              if (null === VN.picked) {
                const NN = VN.gaveUp ? "waited" : "left";
                return (0, Zt.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: VN.tries,
                  detail: `${eN}; ${NN}`,
                  details: {
                    ...tN,
                    waitedMs: uN
                  }
                }), VN.gaveUp ? {
                  gaveUp: !0
                } : ((0, rn.c)("/"), null)
              }
              const {
                oL: KN
              } = VN.picked;
              if (!(0, et.l)(KN)) {
                var HN;
                const NN = null !== (HN = null === KN || void 0 === KN ? void 0 : KN.backend) && void 0 !== HN ? HN : "none";
                (0, Zt.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: VN.tries,
                  detail: eN,
                  details: {
                    ...tN,
                    backend: NN,
                    waitedMs: uN
                  }
                }), null !== KN && (0, aV.L)(KN.backend)
              }
              return VN.picked
            }(NN);
          if (null === nN) return null;
          if ("gaveUp" in nN) return (0, Zt.setCrashBackend)("unsupported"), ur("browser", NN.decline, NN.detail, {
            ...NN.details,
            afterWait: "true"
          }), null;
          dN = nN.oL
        }
        const LN = await async function(NN, nN) {
          const eN = (0, et.l)(NN) ? fr(NN, nN) : null;
          if (null === eN || void 0 === eN || !eN.retries) return NN;
          console.warn(`${Eu} ${eN.detail}: picking again in ${Kr} ms`), await new Promise((NN => {
            setTimeout(NN, Kr)
          }));
          const tN = await (0, aV.O)();
          if (!(0, et.l)(tN)) {
            var ON;
            (0, Zt.reportNoBackendRetry)("reprobed", eN.decline, eN.detail, {
              ...eN.details,
              backend: null !== (ON = null === tN || void 0 === tN ? void 0 : tN.backend) && void 0 !== ON ? ON : "none"
            }), null !== tN && (0, aV.L)(tN.backend)
          }
          return tN
        }(dN, fN);
        if ((0, Zt.setCrashBackend)((0, et.l)(LN) ? "unsupported" : null !== (nN = null === LN || void 0 === LN ? void 0 : LN.backend) && void 0 !== nN ? nN : "none"), (0, et.l)(LN)) return function(NN) {
          let {
            decline: nN,
            detail: eN,
            details: tN,
            retries: ON
          } = NN;
          if (ON && (0, xn.i)()) return (0, Zt.reportNoBackendRetry)("reload", nN, eN, tN), void Lr(`${eN}, again after ${Kr} ms`);
          ur("browser", nN, eN, ON ? {
            ...tN,
            afterReload: String(xn.y)
          } : tN)
        }(fr(LN, fN)), null;
        if ((0, uO.n)("render")) try {
          const {
            startRenderDebug: NN
          } = await Promise.all([eN.e(101), eN.e(63)]).then((() => eN(6998)));
          NN(LN)
        } catch (yn) {
          console.warn("The render debug topic didn't load", yn)
        }
        if ((0, uO.n)("renderlite")) try {
          const {
            startRenderLite: NN
          } = await Promise.all([eN.e(346), eN.e(64)]).then((() => eN(58814)));
          XF = NN(LN)
        } catch (yn) {
          console.warn("The renderlite debug topic didn't load", yn)
        }
        if ((0, uO.n)("stall")) try {
          const {
            startStallDebug: NN
          } = await eN.e(73).then((() => eN(58816)));
          YF = NN()
        } catch (yn) {
          console.warn("The stall debug topic didn't load", yn)
        }
        if ((0, uO.n)("spawn")) try {
          const {
            SpawnDebug: NN
          } = await eN.e(72).then((() => eN(57994)));
          gF = new NN({
            position: NN => {
              const nN = (0, xN.i)();
              return !(null === nN || void 0 === nN || !nN.isCoreRunning) && nN.api.readPosition(nN.api.localId, NN)
            },
            chunkLoaded: (NN, nN, eN) => {
              var tN, ON;
              return null !== (tN = null === (ON = (0, xN.i)()) || void 0 === ON ? void 0 : ON.chunks.isLoaded(NN, nN, eN)) && void 0 !== tN && tN
            }
          })
        } catch (yn) {
          console.warn("The spawn debug topic didn't load", yn)
        }
        if ((0, uO.n)("playercount")) try {
          const {
            startPlayerCountDebug: NN
          } = await Promise.all([eN.e(347), eN.e(61)]).then((() => eN(58821)));
          NN()
        } catch (yn) {
          console.warn("The playercount debug topic didn't load", yn)
        }
        if ((0, uO.n)("renderprobe")) try {
          const {
            startRenderProbe: NN
          } = await eN.e(65).then((() => eN(58824)));
          NN(LN)
        } catch (yn) {
          console.warn("The renderprobe debug topic didn't load", yn)
        }
        if ("webgl" === (null === LN || void 0 === LN ? void 0 : LN.backend) && EF && "address" !== xn.q.reason) {
          const NN = (0, NV.c)(LN);
          null !== NN && (0, Pn.h)(NN)
        }
        const jN = null !== (tN = null === LN || void 0 === LN ? void 0 : LN.backend) && void 0 !== tN ? tN : null;
        uF.adapter = null !== (VN = null === LN || void 0 === LN ? void 0 : LN.adapter) && void 0 !== VN ? VN : null, uF.boundAtMs = null, uF.indirectHangs = null, uF.restoresSkipped = null;
        const TN = !(0, et.hb)();
        null === LN || (0, et.F)(LN.reason) || console.info(`${Eu} drawing with ${LN.backend}: ${LN.reason}`);
        const hN = (0, aV.y)();
        sN("previews"), yK(!0), (0, xN.v)((NN => {
          try {
            null !== jN && (dF = NN.startSkyFeed, Tr(), function(NN) {
              var nN, eN;
              FF = NN.rasterText, pH = NN.setTextLocalPlayer, NN.setTextLocalPlayer(null !== (nN = null === (eN = DH) || void 0 === eN ? void 0 : eN.info.playerDbId) && void 0 !== nN ? nN : null), fF = NN.drainTextRerasters, rF = NN.loadTextIcons, NN.warmText((() => wF)), NN.textChanged(HF), wF && setTimeout(rF, 0)
            }(NN), LF = NN.startShellAnalytics, br())
          } finally {
            qF || (JF = NN.followMenuPrefs({
              setSoundPrefs: Uf,
              setEnvPrefs: Qf,
              setUiPrefs: kf,
              setLookPrefs: lf
            }))
          }
        })), (0, xN.n)(ZK).catch((NN => {
          console.warn(`${Eu} the game code did not load: a join asks again`, NN)
        }));
        const RN = (0, aV.j)(LN);
        let XN, YN;
        RN.catch((() => {}));
        const JN = (0, It.c)();
        "loading" === (0, pn.t)() && (oN(), sN("load"));
        try {
          const NN = null === jN ? null : await (await Nf()).pagePreviews().beginSession();
          XN = function(NN) {
              const nN = null !== NN && void 0 !== NN ? NN : document.createElement("canvas");
              nN.id = "wasm-game-canvas", (0, tu.j)();
              const eN = (0, se.h)(),
                tN = (0, se.k)(eN);
              nN.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, eu.h)(nN, tN), (0, se.e)(nN, eN), nN.width = tN.bufferWidth, nN.height = tN.bufferHeight;
              const ON = document.createElement("div");
              return ON.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", ON.append(nN), yf(ON, mF), WF = ON, document.body.append(ON), nN
            }(NN), YN = TO(XN, JN, "webgl" === jN, null === NN && null === (0, aV.F)()), aF.watch(YN, ud), PF.watch(YN, ud),
            function(NN) {
              if (Ld.has(NN)) return;
              Ld.add(NN), NN.addEventListener("webglcontextlost", (() => {
                var NN;
                const nN = null !== sH && nd(),
                  eN = null === (NN = window.bloxdRenderDebug) || void 0 === NN ? void 0 : NN.vaos;
                setTimeout((() => {
                  var NN, tN, ON, VN, uN;
                  null === (NN = XF) || void 0 === NN || NN.glContextLost(nN, eN, null !== (tN = null !== (ON = !1 === (null === (VN = gK) || void 0 === VN ? void 0 : VN.isStopped) ? gK.addDistanceInUse() : null) && void 0 !== ON ? ON : null === (uN = dd()) || void 0 === uN ? void 0 : uN.horizontal) && void 0 !== tN ? tN : null)
                }), 0)
              }))
            }(YN)
        } catch (ON) {
          return yN("fetch"), await sd({
            site: Au,
            error: ON
          }, (() => {
            (0, Zt.showUnsupported)((0, wn.t)("fetch"), Yu.e.fetch, `the previews did not load: ${String(ON)}`)
          })), null
        }
        let iN;
        oN(), sN("loading" === (0, pn.t)() ? "load" : "build");
        try {
          iN = await RN
        } catch (ON) {
          return yN("fetch"), await sd({
            site: Au,
            error: ON
          }, (() => {
            (0, Zt.showUnsupported)((0, wn.t)("fetch"), Yu.e.fetch, `the ${null!==jN&&void 0!==jN?jN:"client"} build did not load: ${String(ON)}`)
          })), null
        }
        const wN = (0, aV.e)(),
          ZN = !wN && !0 !== Te.i.getItem(mu),
          bN = !wN && "loading" === (0, pn.t)();
        sN("load"), await (0, PV.e)(iN, {
          reloadFailedDownload: ZN
        }), bN && !(0, pn.K)() && await (0, PV.e)(iN, {
          reloadFailedDownload: ZN
        });
        let GN = !1,
          CN = !1;
        const MN = (0, pn.m)();
        if (!(0, pn.K)() && ("compile" === MN || "instantiate" === MN) && (0, pn.I)()) {
          const NN = (0, pn.g)();
          console.warn(`${Eu} the wasm client did not ${MN} here (${NN}): loading it again`);
          const nN = await async function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EV,
              eN = !1,
              tN = 0;
            for (const ON of nN) {
              if (!NN.retryable()) break;
              if (NN.outOfMemory() && (eN = !0, "spent" === NN.stepDownMemory())) return {
                recovered: !1,
                tries: tN,
                outOfMemory: eN,
                spent: !0
              };
              if (await NN.sleep(ON), tN++, await NN.retry()) return {
                recovered: !0,
                tries: tN,
                outOfMemory: eN,
                spent: !1
              }
            }
            return eN ||= NN.outOfMemory(), {
              recovered: !1,
              tries: tN,
              outOfMemory: eN,
              spent: !1
            }
          }({
            sleep: NN => (0, ee.b)(NN),
            outOfMemory: () => (0, xe.c)((0, pn.l)()),
            retryable: pn.I,
            stepDownMemory: () => "instantiate" !== (0, pn.m)() || !Br() || (0, gt.p)() ? "none" : "halve" === (0, gt.n)() ? "halved" : "spent",
            retry: PV.i
          });
          GN = nN.outOfMemory, CN = nN.spent;
          const {
            tries: eN,
            recovered: tN
          } = nN, ON = tN ? NN : (0, pn.g)();
          (0, Zt.reportLoadRecovery)({
            step: "load",
            stage: MN,
            oom: GN,
            outcome: tN ? "recovered" : "gaveUp",
            tries: eN,
            detail: ON
          })
        }
        gN ??= performance.now();
        const DN = bK;
        if (!(0, pn.K)()) {
          (0, pn.J)() && "compile" !== MN && "instantiate" !== MN && Te.i.setItem(mu, !0);
          const NN = (0, pn.m)();
          if (yN("instantiate" === NN || null === NN ? `instantiate_${cN((0,pn.l)())}` : NN), "call" === NN) Hd({
            site: Vt.F,
            error: (0, pn.l)(),
            header: null
          }, DN);
          else {
            const nN = null !== NN && void 0 !== NN ? NN : "instantiate",
              eN = () => {
                (0, Zt.showUnsupported)((0, wn.t)(nN), Yu.e[nN], (0, pn.g)())
              },
              tN = "compile" === MN || "instantiate" === MN ? MN : NN;
            if ("compile" === tN || "instantiate" === tN) {
              const NN = GN || (0, xe.c)((0, pn.l)());
              if (EF && (NN && Br() ? !CN && "spent" !== (0, gt.n)(Date.now(), !0) : (0, xn.i)())) {
                const nN = (0, pn.g)();
                return (0, Zt.reportLoadReload)((0, wn.t)(tN), Yu.e[tN], nN), Lr(`the wasm client ${NN?"ran out of memory to":"did not"} ${tN} here (${nN})`), null
              }(0, Zt.showUnsupported)(NN ? "memory" : (0, wn.t)(tN), Yu.e[tN], (0, pn.g)())
            } else if ("fetch" === nN) {
              const NN = [iN.url().href, Un.e.url().href];
              await sd({
                site: Au,
                error: (0, pn.g)(),
                urls: NN
              }, (() => {
                eN()
              }))
            } else eN()
          }
          return null
        }(0, In.V)(iN.url()) && (0, Zt.reportUnstreamedCoreLoad)();
        const pN = (0, pn.x)();
        let vN, IN = DN;
        sN("core");
        try {
          IN = {
            ...DN,
            wasm: pN.Vd()
          };
          const {
            Kh: NN
          } = iN.bindings, nN = NN.cuN();
          if (nN !== Ue.x) return yN("core_other"), Hd({
            site: Vt.c,
            error: `core ABI ${nN}, page ABI ${Ue.x}`,
            header: null
          }, IN), null;
          const [eN, tN] = (0, Ue.De)();
          vN = new NN(eN, tN)
        } catch (ON) {
          return yN(`core_${cN(ON)}`), Hd({
            site: Vt.c,
            error: ON,
            header: null
          }, IN), null
        }
        yN("ok"), bK = IN, GK = iN.bindings;
        const SN = new Vt.k(vN, pn.p, {
          onCrash: NN => {
            var nN;
            null === (nN = XF) || void 0 === nN || nN.crashed(NN),
              function(NN, nN, eN, tN) {
                if ("webgpu" !== nN || (0, aV.b)()) return !1;
                const ON = function(NN) {
                  if (NN.site === Vt.g && (0, et.q)(NN.error)) return "frames_refused";
                  return NN.site === Wu && (0, et.u)(NN.error) ? "start_failed" : null
                }(NN);
                if (null === ON) return !1;
                if (null !== (0, et.eb)(ON, tN, (0, Ot.d)(NN.error))) return (0, Zt.countRenderLost)(ON, NN.error, uF), !1;
                return Fe.G.reloaded(null, !1), (0, Zt.reportRenderReload)("webgpu", "start_failed" === ON ? 0 : 1, eN, {
                  cause: ON,
                  error: NN.error,
                  context: uF,
                  session: Bd(null)
                }), Mr(), !0
              }(NN, jN, IN, TN) || Hd(NN, IN)
          },
          onNetEvent: or,
          onReconnectGrace: tr,
          onJoinPreloadEnded: er,
          onCoreErrors: (NN, nN) => {
            var eN, tN;
            NN.some((NN => {
              let {
                code: nN
              } = NN;
              return nN === Ue.H.RenderDeviceLost
            })) && ((0, aV.t)(), (0, fe.g)(), QF.deviceLost(), "webgpu" === jN && ((0, Ot.f)(KF), Fe.G.lost())), null === (eN = XF) || void 0 === eN || eN.coreErrors(NN);
            const ON = () => {
              (0, Zt.reportCoreErrors)(NN, nN, IN, ((NN, nN) => {
                var eN;
                return NN === Ue.H.EnvUnknownSky ? (0, Zt.unknownSkyWords)(En.e.get("skyBox")) : NN === Ue.H.RenderDeviceLost ? (0, Zt.deviceLossWords)(nN, uF.boundAtMs) : null === (eN = KF) || void 0 === eN ? void 0 : eN.ouN(NN, nN)
              }))
            };
            NN.some((NN => {
              let {
                code: nN
              } = NN;
              return nN === Ue.H.EnvUnknownSky
            })) ? queueMicrotask(ON) : ON(), null === (tN = OH) || void 0 === tN || tN.coreErrors(NN)
          },
          onRenderReload: (NN, nN, eN) => {
            ! function(NN, nN, eN, tN, ON, VN) {
              var uN;
              if ((0, aV.b)()) return;
              const KN = nN === Ue.fd.WEBGPU,
                HN = tN === Ue.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                FN = tN === Ue.fd.RESTORE_LOST,
                fN = KN && (0, Fe.p)(uF.adapter, eN, "lost" === HN, FN),
                dN = (0, Ot.j)(KF);
              null === (uN = XF) || void 0 === uN || uN.reload(KN, eN, HN, null === dN || void 0 === dN ? void 0 : dN.message);
              const LN = KN ? (0, et.eb)(HN, ON, dN) : null;
              if (null !== LN) {
                (0, Zt.countRenderLost)(HN, dN, uF);
                const nN = void 0 === dN ? "" : ` (${dN.message})`;
                return void NN.crash(Zt.RENDER_RELOAD_SITE, new Error(`${(0,Zt.renderReloadMessage)("webgpu",HN,eN)} and ${LN}${nN}`))
              }
              const BN = KN ? "webgpu" : "webgl1" === VN ? "webgl1" : "webgl";
              "lost" === HN && (0, aV.t)();
              if (!KN) {
                if (aF.gaveUp(), !(0, xn.i)()) {
                  (0, Zt.countRenderLost)(HN, dN, uF);
                  const nN = void 0 === dN ? "" : ` (${dN.message})`;
                  return void NN.crash(Zt.RENDER_RELOAD_SITE, new Zt.GraphicsLostError(`${(0,Zt.renderReloadMessage)(BN,HN,eN)} and ${xn.g}${nN}`))
                }
                console.warn(`${Eu} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Zt.reportRenderReload)(BN, eN, bK, {
                from: "game",
                cause: HN,
                restoreLost: FN,
                adapterRemembered: fN,
                error: dN,
                context: uF,
                session: Bd(NN.sunShadowsHeld())
              }), (0, aV.l)();
              const jN = (0, rN.h)();
              let TN = !1;
              const hN = () => {
                TN || (TN = !0, KN && "lost" !== HN ? Mr() : PF.reload(Mr, KN))
              };
              let RN = null;
              const XN = (0, rN.q)((() => {
                null !== RN && clearTimeout(RN), jN ? setTimeout(hN, Cr) : hN()
              }));
              !TN && jN && (RN = setTimeout((() => {
                XN(), hN()
              }), yr))
            }(SN, NN, nN, eN, TN, jN)
          },
          onEnvEvent: NN => {
            var nN;
            NN.kind === Ue.U.SkyImages ? null === (nN = AK) || void 0 === nN || nN.onEvent(NN.payload) : NN.kind === Ue.U.EnvLighting && (NH = 1 === NN.payload[0])
          },
          onImages: NN => {
            var nN;
            null === (nN = nH) || void 0 === nN || nN.onEvent(NN)
          },
          onModelRequest: NN => {
            var nN;
            null === (nN = WK) || void 0 === nN || nN.request(NN)
          },
          onModelTaken: (NN, nN) => {
            var eN;
            null === (eN = WK) || void 0 === eN || eN.taken(NN, nN)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(NN, nN) {
                const eN = wK;
                if (null === eN || NN.isStopped) return;
                eN.restore((NN => {
                  (0, Zt.reportTerrainTextureFailure)(NN, nN)
                })).then((nN => {
                  !1 !== nN || NN.isStopped ? !0 === nN && console.info(`${Eu} terrain textures handed over again after the renderer lost them`) : console.warn(`${Eu} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(SN, IN)
            }))
          },
          onKeepAlive: NN => {
            const nN = null === sH ? void 0 : cH.get(sH);
            void 0 !== nN && HV(nN, NN)
          },
          onSends: () => {
            ! function(NN) {
              const nN = performance.now();
              if (NN.forEachNetOut(Od), Nd(NN), (0, Vt.Y)(NN, {
                  worldgen: vK,
                  mesh: UK
                }), null !== hF) try {
                hF.sendsWent(NN, nN, performance.now())
              } catch (ON) {
                cr(ON)
              }
            }(SN)
          }
        }, "webgpu" === jN);
        if (gK = SN, null === (uN = Ge.c.wasmNetReady) || void 0 === uN || uN.call(Ge.c, (() => SN.isStopped ? 0 : SN.netKeptFrames)), null !== NN) {
          SN.setAntiCheatProbes(Iu(pn.p, NN.checks)), NN.watchHeld(ku.CoreFrame, (() => SN.frame)), NN.watchHeld(ku.GlueFrame, (() => vN.frame));
          const nN = function(NN, nN) {
            const eN = new Su(nN);
            let tN = !1;
            eN.kr(NN.kr());
            const ON = (0, uV.W)((() => {
              eN.kr(NN.kr())
            }), Uu);
            let VN = 6 * (0, uV.L)() | 0;
            const uN = () => {
              ++VN < 6 || (VN = 0, NN.checks.stackCheck() && (tN = !0))
            };
            (0, ou.d)(uN);
            const KN = () => {
              const nN = NN.checkPadCall();
              0 !== nN && eN.setFlags(nN)
            };
            return (0, cu.i)(KN), {
              onSend: uN,
              beforeFrame: () => {
                tN && eN.originStackHit() && (tN = !1)
              },
              onEvent: nN => {
                const tN = NN.checkEvent(nN);
                eN.value(Ue.i.ProbeUsedProp, NN.usedProp()), 0 !== tN && eN.setFlags(tN)
              },
              stop: () => {
                (0, uV.Z)(ON), (0, ou.c)(uN), (0, cu.g)(KN)
              }
            }
          }(NN, ((NN, nN, eN) => {
            let tN = !1;
            return Xd(SN, (() => {
              tN = SN.rings.input.writeRecord(Ue.ob.AntiCheat, NN, nN, eN, 0)
            })), tN
          }));
          SN.isStopped ? nN.stop() : EK = nN
        }
        LK = (NN, nN, eN) => SN.rings.cmd.writeCmd(NN, nN, eN), BK = NN => SN.rings.cmd.growForCmd(NN), gH = !1, Tr(), (0, xN.x)(SN, {
          core: vN,
          memory: pn.p,
          staleOr: (NN, nN, eN, tN) => sd({
            site: NN,
            error: nN
          }, eN, tN),
          reportReplayFault: (NN, nN) => {
            (0, Zt.reportReplayFault)(NN, nN, bK)
          },
          reportCameraFault: NN => {
            (0, Zt.reportCameraDirectorFault)(NN, bK)
          },
          audio: ZK,
          options: En.e,
          onNetEvent: or,
          sessionInfo: NN => {
            var nN;
            return (null === (nN = DH) || void 0 === nN ? void 0 : nN.conn) === NN ? DH.info : null
          },
          onEventOverflow: bf,
          replayShaderPack: NN => {
            var nN;
            null === (nN = OH) || void 0 === nN || nN.replay(NN)
          },
          hasPackModel: NN => {
            var nN, eN;
            return null !== (null !== (nN = null === (eN = hr()) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null)
          },
          connectionSuspended: () => {
            var NN, nN;
            return null !== (NN = null === (nN = IH) || void 0 === nN ? void 0 : nN.resume.isResuming()) && void 0 !== NN && NN
          },
          beforeWrite: () => (!TH && SN.rings.net.cursor > 0 && vr(SN, !1, "all"), !SN.isStopped),
          beforeOp: () => (!TH && SN.netWrittenSinceFrame > 0 && vr(SN, !1, "budget"), !SN.isStopped)
        }), (0, lN.H)({
          lockPointer: () => {
            if (!iO(XN)) return !1;
            try {
              Promise.resolve(XN.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Jn.b)()
          },
          leaveGame: () => {
            Zf()
          },
          canvas: () => XN
        }), mK = (0, lN.u)((() => {
          var NN;
          const nN = (0, xN.i)();
          null === (NN = (0, xN.s)()) || void 0 === NN || NN.followCursorAim(!0 === (null === nN || void 0 === nN ? void 0 : nN.isSessionLive) ? nN : null)
        })), ZH && SN.setUiPrefs(ZH);
        bH && SN.setEnvPrefs(bH);
        GH && SN.setLookPrefs(GH);
        const kN = AV ? Nu(AV.preventMovement) : null;
        kN && If(kN);
        const UN = (0, gt.i)(),
          QN = (0, gt.g)(SN, UN);
        aK = UN.basis, (0, St.q)((0, ot.e)(null === QN ? null : (0, Yt.l)(QN), (0, ot.g)())), xK = QN;
        const aN = (0, Sn.c)();
        let PN = 1 / 0,
          EN = !0,
          mN = UN.shedFootprintBytes;
        const WN = new JV.e(aN, (() => vN.Jh()), (NN => {
          SN.crash(Vt.v, NN)
        }));
        QK = WN, lK = WN, (0, Ct.k)(hd), null !== QN && WN.setCeiling(Math.min((0, JV.l)(QN), PN, (0, gt.m)()));
        if (EN) {
          WN.setShed((NN => {
            const nN = SN.shedMemory("joinReserve" !== NN && "gcPressure" !== NN);
            return null !== nN && (null === xK || nN < xK) && (xK = nN, (0, St.q)((0, ot.e)((0, Yt.l)(nN), (0, ot.g)()))), nN
          }), ((NN, nN, eN) => {
            1 === nN ? (0, Zt.reportMemoryShed)(NN, eN, bK) : console.warn(`${Eu} wasm memory: shed again (${NN}): shed ${nN}`, eN.wasmMemoryShed)
          }), (() => SN.addDistanceInUse()));
          const NN = (0, et.S)(pN);
          WN.setFootprint(new du.b(mN, {
            storedChunks: () => vN.yuN(),
            gpuBytes: () => {
              var nN;
              return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.CuN()) && void 0 !== nN ? nN : 0
            },
            jsHeapBytes: du.l,
            jsHeapFloorBytes: (0, du.h)((0, pt.e)())
          })), (0, vt.g)("wasm", WN, (() => {
            ZK.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          QK === WN && (WN.refreshStats(), Rd(WN))
        })), document.addEventListener("visibilitychange", Qr), window.addEventListener("pagehide", lr), window.addEventListener("pagehide", Dr), window.addEventListener("pagehide", pr), !1;
        const [zN, qN] = (0, st.e)();
        iF = (0, ot.h)((NN => {
          const nN = (0, ot.n)(NN, (0, ot.g)());
          return SN.setChunkAddDistance(nN.horizontal, nN.vertical)
        }), {
          horizontal: zN,
          vertical: qN
        }), SN.setAmbientOcclusion(!0 !== Te.h.getItem("disableAmbientOcclusion")), SN.setPoseLod(!0 !== Te.h.getItem(Dn.U)), SN.setDebugLog(Ue.K.Look, !0), SN.setDebugLog(Ue.K.CameraSet, !0), (0, Bu.startLookDebug)("wasm", {
          look: () => SN.takeDebugLog(Ue.K.Look),
          cameraSets: () => SN.takeDebugLog(Ue.K.CameraSet)
        }), (0, uO.n)("remesh") && (SN.setDebugLog(Ue.K.Remesh, !0), AN = () => SN.takeDebugLog(Ue.K.Remesh), Xu = new Ru((0, ju.m)(), AN));
        var AN;
        const Nn = function(NN, nN, eN, tN) {
          const ON = new lO,
            VN = NN => Te.h.getItem(NN);
          ON.sync(VN, nN), (0, de.W)();
          const uN = (0, HN.l)("customBindingsChanged", (() => {
            ON.sync(VN, nN)
          }));
          (0, mt.s)(nN);
          const KN = new Set,
            FN = (0, lN.u)((() => {
              var NN;
              KN.size > 0 && EO() && !0 === (null === (NN = (0, xN.i)()) || void 0 === NN ? void 0 : NN.localPlayerAlive()) && HN.k.dr("usedKeyboard")
            })),
            fN = MO.d.heldSizer((() => (0, se.p)(NN))),
            rN = yO(NN, nN, {
              prevents: NN => ON.prevents(NN) && !(0, Wt.K)(),
              keyPressed: NN => {
                ON.moves(NN) && (KN.add(NN), EO() ? HN.k.dr("usedKeyboard") : Pt.m && (0, dn.k)(dn.d.get("gameState")) && !(0, Wt.v)() && HN.k.dr(BN.J))
              },
              keyReleased: NN => {
                KN.delete(NN)
              },
              keysReleased: () => {
                KN.clear()
              },
              resized: () => {
                aO.e.measure(NN.getBoundingClientRect()), (0, DO.m)()
              },
              sizeCanvas: fN,
              watchRenderScale: nN => {
                const eN = (0, se.t)(NN, nN),
                  tN = MO.d.onRelease(nN),
                  ON = CO.e.onRelease(nN);
                return () => {
                  eN(), tN(), ON()
                }
              },
              coverHeld: () => CO.e.isHeld(),
              touchStarting: () => {
                aO.e.measure(NN.getBoundingClientRect())
              },
              viewShown: eN,
              touchUiShown: () => dn.d.get("isTouchScreen"),
              ctrlCombosAreGames: EO,
              inspect: (NN, nN, eN) => {
                ON.checks(nN, eN) && tN(NN)
              },
              canLock: () => iO(NN)
            }),
            dN = (0, dt.c)(nN);
          return () => {
            uN(), FN(), (0, mt.s)(null), dN(), rN()
          }
        }(XN, ((NN, nN, eN, tN, ON) => {
          Xd(SN, (() => {
            SN.rings.input.writeRecord(NN, nN, eN, tN, ON)
          })), !hH && (0, AO.e)(NN, ON) && (0, AO.d)((() => {
            gK !== SN || qF || SN.isStopped || !ed() || vr(SN, !1, "budget", !1)
          }))
        }), (() => mF), (NN => {
          var nN;
          null === (nN = EK) || void 0 === nN || nN.onEvent(NN)
        }));
        if (SN.isStopped) return Nn(), null;
        pK = Nn;
        const nn = () => !SN.isStopped && !zF;
        if (SN.isStopped) return null;
        (0, pn.R)((() => {
          "call" === (0, pn.m)() && SN.crash(Vt.F, (0, pn.l)())
        }));
        const en = (0, Vt.Z)(SN.rings.worker, (() => {
          vr(SN, !1, document.hidden ? "all" : "budget")
        }));
        vK = function(NN, nN, eN) {
          return Yd().then((NN => {
            let {
              prefetchWorldgenWorker: nN
            } = NN;
            nN()
          }), (() => {})), new Zu({
            module: (0, pn.s)(),
            decodeSettings: NN => {
              const nN = (0, xN.s)();
              if (null === nN) throw new Error("no game code to decode the world-gen seed with");
              return nN.decodeMapSettings(NN)
            },
            loadWorker: gd,
            onMapWithoutWorldgen: () => {
              Jd((NN => {
                let {
                  stopWorldgenWorkerPrefetch: nN
                } = NN;
                nN()
              }))
            },
            onLoadFailed: NN => {
              (0, Zt.reportWorldgenLoadFailure)(NN, bK)
            },
            onWorkerLost: (NN, nN) => {
              !async function(NN, nN, eN) {
                const tN = NN === Ju || NN.startsWith(iu);
                if (!tN || nN) return void eN.Yr(tN);
                const ON = () => {
                  eN.Yr(!0)
                };
                let VN;
                try {
                  VN = await eN.scriptUrl()
                } catch {
                  return void ON()
                }
                await eN.staleOr({
                  site: Vt.P,
                  error: new Error(`a world-gen worker's load failed (${NN}): ${VN}`),
                  urls: [VN]
                }, ON)
              }(NN, nN, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: NN
                  } = await Yd();
                  return NN()
                },
                staleOr: (NN, nN) => sd(NN, nN, {
                  stillWanted: eN
                }),
                Yr: nN => {
                  (0, Zt.reportWorldgenWorkerLost)(NN, nN, bK, {
                    build: (0, tV.h)(),
                    ageMs: (0, yt.y)()
                  })
                }
              })
            },
            onStartTimeout: NN => {
              (0, Zt.reportWorkerStartTimeout)(Vt.P, NN, bK)
            },
            onGaveUp: NN => {
              (0, Zt.reportWorldgenGaveUp)(NN, bK)
            },
            onMemoryStats: NN => {
              var nN;
              null === (nN = QK) || void 0 === nN || nN.noteWorldgen(NN)
            },
            onMemoryGone: () => {
              var NN;
              null === (NN = QK) || void 0 === NN || NN.worldgenGone()
            },
            write: (eN, tN, ON, VN, uN) => {
              Xd(NN, (() => {
                NN.rings.worker.writeWorkerRecord(eN, tN, ON, 0, VN, uN) || NN.crash(Vt.P, `a world-gen record of kind ${tN} did not fit the worker-in ring`)
              })), nN()
            }
          })
        }(SN, en, nn), UK = function(NN, nN) {
          return new XV({
            module: (0, pn.s)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: NN
              }, nN] = await Promise.all([eN.e(54).then((() => eN(58861))), Promise.resolve().then((() => eN(125))).then((NN => {
                let {
                  isMobile: nN
                } = NN;
                return nN()
              }), (() => !1))]);
              return {
                create: NN,
                count: (0, Oe.c)(nN),
                maxKeptLightStates: nN || (0, te.l)() ? 1 : void 0
              }
            },
            write: (eN, tN, ON, VN, uN, KN) => {
              (0, DO.j)(), Xd(NN, (() => {
                NN.rings.worker.writeWorkerRecord(eN, tN, ON, VN, uN, KN) || NN.crash(Vt.z, `a meshing record of kind ${tN} did not fit the worker-in ring`)
              })), nN()
            },
            onWorkerLost: NN => {
              (0, Zt.reportWorkerLost)(Vt.z, NN, bK)
            },
            onLightFault: (NN, nN) => {
              (0, Zt.reportLightFault)(NN, nN, bK)
            },
            onStartTimeout: NN => {
              (0, Zt.reportWorkerStartTimeout)(Vt.z, NN, bK)
            },
            onMemoryStats: (NN, nN) => {
              var eN;
              null === (eN = QK) || void 0 === eN || eN.noteMeshWorker(NN, nN)
            },
            onMemoryGone: NN => {
              var nN;
              null === (nN = QK) || void 0 === nN || nN.meshWorkerGone(NN)
            },
            fail: (nN, eN) => {
              const tN = () => {
                NN.crash(Vt.z, void 0 === eN ? nN : new Error(nN, {
                  cause: eN
                }))
              };
              void 0 !== eN ? sd({
                site: Vt.z,
                error: eN
              }, tN) : tN()
            }
          })
        }(SN, en), sf();
        const tn = (0, vV.n)(Ne.clientSideServerUrls.staticUrl, {
            onTableFailed: NN => {
              sd({
                site: Zt.MODEL_FEED_SITE,
                error: NN
              }, (() => {}), {
                stillWanted: nn
              })
            },
            packUrl: NN => {
              var nN, eN;
              return null !== (nN = null === (eN = hr()) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null
            }
          }),
          On = function(NN, nN, eN) {
            const tN = eN => {
              var tN, ON;
              return null !== (tN = null === (ON = nN()) || void 0 === ON ? void 0 : ON.drawnUrl(eN)) && void 0 !== tN ? tN : NN.url(eN)
            };
            return (0, DV.l)((0, wV.n)(tN), eN)
          }(tn, (() => WK), hr),
          Vn = new wV.f(On, (NN => {
            console.warn(`${Eu} image ${NN.key.kind}:${NN.key.index}:${NN.key.word} failed`, NN.error)
          }));
        nH = Vn, eH = new yV(SN, On, ((NN, nN) => {
          void 0 === nN ? console.warn(`${Eu} ${NN}`) : Xr(NN, nN)
        }));
        const un = new MV.l(tn, function(NN, nN) {
          let tN = !1,
            ON = null,
            VN = null;
          const uN = {
              onUnavailable: (eN, tN) => {
                VN ??= sd({
                  site: Zt.MODEL_POOL_SITE,
                  error: eN,
                  urls: tN
                }, (() => {
                  (0, Zt.reportModelPoolFailure)(eN, NN)
                }), {
                  stillWanted: nN
                })
              },
              onWorkerLost: nN => {
                (0, Zt.reportWorkerLost)(Zt.MODEL_POOL_SITE, nN, NN)
              },
              onModuleRetry: (nN, eN) => {
                (0, Zt.reportModelsModuleRetry)(nN, eN, NN)
              }
            },
            KN = eN.e(56).then((() => eN(58866))).then((NN => {
              let {
                pageModelPool: nN
              } = NN;
              if (tN) return null;
              const eN = nN(uN);
              return ON = eN.unlisten, zK = eN.pool, sf(), eN.pool
            }), (NN => (tN || uN.onUnavailable(NN, void 0), null)));
          return qK = () => {
            var NN;
            tN = !0, null === (NN = ON) || void 0 === NN || NN(), zK = null
          }, (NN, nN) => KN.then((eN => {
            var tN;
            return null !== (tN = null === eN || void 0 === eN ? void 0 : eN.build(NN, nN)) && void 0 !== tN ? tN : (0, IV.m)(NN, "the model workers did not load")
          })).then((NN => null !== VN && (0, IV.g)(NN) ? VN.then((() => NN)) : NN))
        }(IN, nn), (NN => {
          NN.startup ? (Kd(), sd({
            site: Zt.MODEL_FEED_SITE,
            error: NN.error,
            urls: "" === NN.url ? void 0 : [NN.url]
          }, (() => {
            (0, Zt.reportModelFailure)(NN, IN)
          }))) : (0, Zt.reportModelFailure)(NN, IN)
        }), {
          onWritten: (NN, nN) => {
            Vn.glbWritten(NN, nN)
          },
          onTaken: (NN, nN) => {
            Vn.glbTaken(NN, nN)
          },
          onPackFileFailed: (NN, nN) => {
            console.warn(`${Eu} the texture pack's model file ${NN} failed: the shipped one loads`, nN)
          }
        });
        WK = un;
        const Kn = new sV.c(SN);
        wK = Kn, Kn.swap((NN => {
          const nN = () => {
            (0, Zt.reportTerrainTextureFailure)(NN, IN)
          };
          if (wF) return void nN();
          const eN = () => !wF,
            tN = null === NN.url ? void 0 : [NN.url];
          sd({
            site: Vt.N,
            error: NN.error,
            urls: tN
          }, nN, {
            stillWanted: eN
          })
        })).then((NN => {
          null !== NN && (NN || SN.isStopped || console.warn(`${Eu} the core refused the terrain textures: terrain draws untextured`), HH(SN))
        }));
        const Hn = new Se(SN, ((NN, nN) => {
          console.warn(`${Eu} ${NN}`, ...void 0 === nN ? [] : [nN])
        }));
        Hn.feed(), null !== jN && function(NN, nN, tN, ON, VN, uN) {
          let KN = null,
            FN = null,
            fN = !1;
          const rN = {
            textures: null,
            stop: () => {
              var NN, nN;
              fN = !0, null === (NN = FN) || void 0 === NN || NN(), null === (nN = KN) || void 0 === nN || nN(), pV.c.setSettled(null), null !== GK && Kf.clear(GK)
            }
          };
          iK = rN, FN = Yr().follow((FN => {
            null !== FN && Promise.all([eN.e(265), eN.e(59)]).then((() => eN(58830))).then((eN => {
              let {
                PackTextures: dN
              } = eN;
              if (fN || NN.isStopped) return;
              const LN = new dN({
                feed: FN,
                terrain: nN,
                backend: tN,
                stopped: () => NN.isStopped,
                landed: () => {
                  HH(NN)
                },
                packSwapped: () => {
                  (0, DV.j)(ON), uN.feed((() => async function(NN) {
                    const nN = null === NN ? null : await NN.averageColours;
                    return null === nN ? ke() : Ie(nN)
                  }(LN.assets))), (0, CV.m)(LN.files()), VN.refresh().then((NN => {
                    null !== NN && console.info(`${Eu} texture pack models: ${NN.resent} of ${NN.delivered} files written again, ${NN.refetched} refetched`)
                  }))
                },
                settled: (NN, nN, eN) => {
                  var tN;
                  (pV.c.setSettled({
                    state: NN,
                    files: nN
                  }), function(NN, nN, eN) {
                    const tN = null === NN.gameSource && (0, bt.d)(NN.pack);
                    if (null === nN) return;
                    const ON = (0, wt.g)(nN.error),
                      VN = tN ? "settings" : nN.source;
                    HN.k.dr(wt.b, {
                      failure: ON,
                      source: VN,
                      pack: Gt(NN)
                    }), (0, Zt.reportTexturePackKeptOut)(VN, ON, nN.error, eN)
                  }(NN, eN, bK), null === eN) && function(NN) {
                    const nN = GK;
                    null !== nN && Kf.apply(nN, NN).then((nN => {
                      nN && NN && console.info(`${Eu} the texture pack's animations are in (${Object.keys(NN).length} files)`)
                    }))
                  }(null === (tN = NN.pack) || void 0 === tN ? void 0 : tN.animations)
                },
                settling: () => {
                  pV.c.setSettled(null)
                },
                warn: Xr,
                maxTextureSize: () => Promise.resolve((0, et.nb)(document.createElement("canvas")))
              });
              rN.textures = LN, KN = LN.start()
            }), (NN => {
              console.warn(`${Eu} the texture pack's terrain didn't load: the built atlas stays`, NN)
            }))
          }))
        }(SN, Kn, jN, Vn, un, Hn);
        const Fn = () => {
            SN.setTextureLayers("")
          },
          Ln = NN => {
            (An ??= eN.e(74).then((() => eN(58869))).then((NN => {
              let {
                TEXTURE_NAMES: nN
              } = NN;
              return nN
            }), (NN => {
              throw An = null, NN
            })), An).then((NN => {
              SN.setTextureLayers(NN) || SN.isStopped || (console.warn(`${Eu} the core refused the texture names: textured Boxes draw textureNotFound`), Fn())
            }), (nN => {
              if (SN.isStopped) return;
              const [eN, ...tN] = NN;
              void 0 === eN ? sd({
                site: Zt.TEXTURE_NAMES_SITE,
                error: nN
              }, (() => {
                console.warn(`${Eu} the texture names didn't load, so textured Boxes draw textureNotFound`, nN), Fn()
              }), {
                stillWanted: nn
              }) : setTimeout((() => {
                Ln(tN)
              }), eN)
            }))
          };
        if (Ln(fK), null !== jN && !await async function(NN, nN, eN, tN, VN, uN) {
            var KN;
            const HN = (0, et.S)(eN);
            if (null === HN) return NN.crash(Wu, new Error(`this ${tN} build has no openRenderer`)), !1;
            let FN;
            KF = HN;
            try {
              var fN, rN, dN, LN;
              const ON = null !== (fN = null === (rN = XK) || void 0 === rN ? void 0 : rN.pagePreviews()) && void 0 !== fN ? fN : null,
                KN = null !== (dN = null === (LN = XK) || void 0 === LN ? void 0 : LN.previewModule(eN)) && void 0 !== dN ? dN : null;
              if (null === ON || null === KN) {
                null === ON || void 0 === ON || ON.endSession(!1), FN = (0, se.h)().sampleCount, await (0, et.e)(nN, HN, uN, jr, FN, await VN), He.e.noteOpened();
                const NN = (0, et.j)(eN);
                null === NN && console.warn(`${Eu} this ${tN} build has no image registry: sky and model images won't show`), (0, GV.g)(NN)
              } else {
                (0, aV.b)() && await (0, rn.h)();
                const eN = (0, aV.B)();
                if (null !== eN) {
                  const nN = (0, Ot.j)(HN),
                    tN = `${eN.why}${void 0===nN?"":` (${nN.message})`}`;
                  return NN.crash(Zt.RENDER_RELOAD_SITE, eN.webgpu ? new Error(tN) : new Zt.GraphicsLostError(tN)), !1
                }
                FN = await ON.bindSession(KN, nN, (async NN => (0, et.x)(HN, Wu, uN, NN, jr, await VN)))
              }
            } catch (ON) {
              return function(NN) {
                if (!EF || !(0, tt.i)(NN) || (0, aV.b)()) return !1;
                if (!(0, xn.i)()) return xn.w && (NN.message += rr), !1;
                return (0, xn.C)(), (0, Zt.reportGlOpenReload)(NN.message), dr(), Lr(`the renderer couldn't open (${NN.message})`), !0
              }(ON) || NN.crash(Wu, ON), !1
            }(function(NN, nN) {
              const eN = NN,
                {
                  requestCapture: tN,
                  takeCapture: ON
                } = eN;
              if ("function" !== typeof tN || "function" !== typeof ON) return;
              const VN = {
                request() {
                  tN.call(eN, nN)
                },
                take() {
                  var NN;
                  return null !== (NN = ON.call(eN)) && void 0 !== NN ? NN : null
                }
              };
              window[uu] = VN
            })(nN, FN), jF = FN, OF = !0;
            const BN = performance.now();
            return uF.boundAtMs = null !== (KN = (0, aV.F)()) && void 0 !== KN ? KN : BN, uF.indirectHangs = (0, aV.v)(), uF.restoresSkipped = (0, aV.G)(), console.info(`${Eu} ${tN} renderer bound at ${Math.round(BN)} ms`), !NN.isStopped
          }(SN, vN, pN, jN, hN, YN)) return null;
        null !== jN && null !== JN && (RF = new XO(JN, YN !== XN, {
          runMid: NN => qF || hH ? Ue.Ib.Refused : SN.renderMid(NN),
          midRefusal: NN => qF || hH ? rH : SN.midRefusal(NN),
          inGame: () => mF && nd() && sr()
        }));
        if (null !== jN) {
          var Bn, jn, Tn;
          (0, kn.F)(jN);
          const NN = function(NN, nN, eN) {
            return {
              canvas: nN,
              maxTextureSize: QV,
              Mr: eN,
              resize: (NN, nN, eN) => {
                (0, mt.x)(Ue.ob.Resize, 0, NN / eN, nN / eN, (0, mt.l)(eN))
              },
              restoreSize: () => {
                const nN = (0, se.p)(NN);
                null !== nN && (0, mt.x)(Ue.ob.Resize, 0, nN.cssWidth, nN.cssHeight, (0, mt.l)(nN.renderScale))
              },
              onFrameDrawn: NN => (lV.add(NN), () => {
                lV.delete(NN)
              })
            }
          }(XN, YN, (() => !SN.isStopped && nd()));
          VF = NN, eN.e(247).then((() => eN(37270))).then((nN => {
            let {
              devTools: eN
            } = nN;
            SN.isStopped || eN.setHost(function(NN) {
              return {
                tools: xV,
                async downloadScene(nN, eN) {
                  let {
                    width: tN,
                    height: ON,
                    colouring: VN
                  } = eN;
                  "screenshot" === nN && null === VN ? await (0, UV.h)(NN, tN, ON) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (nN, eN, tN) => (0, UV.e)(NN, nN, eN, tN),
                snapshotNextFrame: () => (0, UV.k)(NN)
              }
            }(NN))
          }), (NN => {
            console.warn(`${Eu} the developer tools didn't load: no captures this session`, NN)
          }));
          const nN = "webgpu" === jN && null !== (Bn = null === LN || void 0 === LN || null === (jn = LN.adapter) || void 0 === jn ? void 0 : jn.vendor) && void 0 !== Bn ? Bn : null;
          TF = {
            backend: jN,
            canvas: YN,
            element: XN,
            fallbackReason: null !== (Tn = null === LN || void 0 === LN ? void 0 : LN.reason) && void 0 !== Tn ? Tn : null,
            adapterVendor: nN
          }, br();
          try {
            (0, DO.x)(jN, YN, nN)
          } catch (ON) {
            (0, DO.B)(), console.error(`${Eu} the quality steps didn't start`, ON)
          }
        }
        const {
          storagePullBreaks: hn,
          splitPassBreaks: Rn
        } = await hN;
        Rn && console.warn(`${Eu} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Xn = function(NN, nN, eN) {
          var tN;
          const ON = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.reason) && void 0 !== tN ? tN : "none";
          return Ku.has(ON) ? {
            messageKey: nN ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === ON && "override" === (null === NN || void 0 === NN ? void 0 : NN.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Hu.has(ON) && !eN ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(LN, (0, Fe.k)(), (0, re.h)());
        if ((0, uO.n)("webgpuloss")) {
          var Yn, gn;
          const NN = {
            backend: jN,
            reason: null !== (Yn = null === LN || void 0 === LN ? void 0 : LN.reason) && void 0 !== Yn ? Yn : null,
            source: null !== (gn = null === LN || void 0 === LN ? void 0 : LN.source) && void 0 !== gn ? gn : null,
            storagePullBreaks: hn,
            noWebGpu: Xn.messageKey
          };
          (0, Lu.e)((nN => {
            nN.noteWasmPick(NN)
          }))
        }
        const Zn = "webgpu" === jN;
        if (OH = (0, fn.g)(Zn ? SN : null, Zn && null !== (KN = null === (FN = XK) || void 0 === FN ? void 0 : FN.pagePreviews().cB) && void 0 !== KN ? KN : null, Xn, Xr), qF) return null;
        if (WN.reserveAtJoin((0, JV.k)(null !== QN && void 0 !== QN ? QN : Yt.f)), SN.isStopped) return null;
        const bn = function() {
            const NN = (0, Ou.k)();
            return null === NN ? null : new Vu(NN)
          }(),
          Gn = NN => {
            var nN, eN;
            if (LH = performance.now(), BH = !1, null !== bn && void 0 !== bn && bn.skips(NN, sr())) return RH++, void requestAnimationFrame(Gn);
            if (null === (nN = RF) || void 0 === nN || nN.animationFrame(NN), null !== hF) try {
              hF.animationFrame(NN)
            } catch (ON) {
              cr(ON)
            }
            if (function(NN, nN) {
                return nN && !qF && !hH && ed() && nd() && NN.framePaces(performance.now())
              }(SN, mF)) {
              var tN;
              if (RH++, CF.animationFrame(LH, "paced", mF), SN.writePendingInput(), (0, lN.c)(NN, Ir), Gr(!1, NN), null !== hF) try {
                hF.framePaced()
              } catch (ON) {
                cr(ON)
              }
              return null === (tN = RF) || void 0 === tN || tN.afterAnimationFrame(NN, "paced", LH), void requestAnimationFrame(Gn)
            }
            vr(SN, mF, "budget", !0, "animationFrame") && (CF.animationFrame(LH, SN.lastFrameKind, mF), (0, Le.h)(SN.lastFrameKind) && nd() && (0, lN.c)(NN, Ir), Gr(mF && UF, NN), QF.frame(SN.lastFrameKind, mF && nd(), NN), aF.frame(SN.lastFrameKind, mF && nd()), (0, Le.e)(SN.lastFrameKind) && Fe.G.drew(), rd(SN), WN.afterFrame(), null === (eN = RF) || void 0 === eN || eN.afterAnimationFrame(NN, SN.lastFrameKind, LH), requestAnimationFrame(Gn))
          },
          cn = () => {
            requestAnimationFrame(Gn), SN.warmBeforeJoin((0, OV.b)(null), Vt.r.Home)
          };
        ! function(NN, nN) {
          return function(NN, nN, eN) {
            return "after_answer" === eN && NN && "webgpu" !== nN
          }(NN, nN, zn.c.wasm_boot_after_matchmake_v1)
        }(EF, jN) ? cn(): (0, Wn.j)(dK).then((() => {
          qF || SN.isStopped || cn()
        }));
        return function(NN) {
          if (NN.has("inputLog") && (0, xO.i)((NN => {
              let {
                action: nN,
                down: eN,
                press: tN
              } = NN;
              console.info(`${PO} input ${nN} ${eN?"down":"up"} press ${tN} at ${performance.now().toFixed(1)}`)
            })), NN.has("inputDump")) {
            const NN = [];
            mO = NN, Object.assign(window, {
              bloxdInputDump: () => NN.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), PK = function(NN) {
          let nN = null;
          const eN = () => {
              null !== nN && (clearInterval(nN), nN = null)
            },
            tN = () => {
              document.hidden ? nN ??= setInterval((() => {
                bd(NN) || eN()
              }), FK) : eN()
            };
          return document.addEventListener("visibilitychange", tN), tN(), () => {
            eN(), document.removeEventListener("visibilitychange", tN)
          }
        }(SN), SN
      }(nN).then((NN => {
        var nN;
        (tN(bK), yK(null !== NN), null !== NN ? (JN = performance.now(), MF.reach("core_ready", performance.now())) : MF.done(), cK(NN), null === NN) ? null === (nN = XK) || void 0 === nN || nN.pagePreviews().endSession(null === (0, pn.m)()): KH("booted")
      }), (NN => {
        tN(bK), yK(!1), MF.done(), cK(null), Hd({
          site: zu,
          error: NN,
          header: null
        }, bK)
      }))
    }

    function uf() {
      const NN = GK;
      null !== NN && Nf().then((nN => {
        let {
          pageBuiltInAnimationPack: eN
        } = nN;
        eN().provide(NN)
      }), (NN => {
        console.warn(`${Eu} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, NN)
      }))
    }
    const Kf = new class {
      constructor(NN) {
        this.deps = NN, this.latest = 0, this.held = null
      }
      apply(NN, nN) {
        return this.load(NN, nN, 0)
      }
      async load(NN, nN, eN) {
        var tN;
        const ON = ++this.latest,
          VN = this.deps.compiler;
        if (void 0 === nN || null === nN || "object" !== typeof nN || 0 === Object.keys(nN).length || null === VN) return this.drop(NN), !1;
        if ((null === (tN = this.held) || void 0 === tN ? void 0 : tN.module) === NN && (0, ze.Ye)(this.held.files, nN)) return !1;
        try {
          const [eN, tN] = await Promise.all([VN(), this.deps.builtIns()]);
          if (ON !== this.latest) return !1;
          const uN = await eN(nN, nt, {
            builtIns: tN
          });
          if (ON !== this.latest) return !1;
          const KN = this.call(NN, uN);
          if (void 0 === KN) throw new Nt("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: NN,
              files: nN
            },
            function(NN) {
              for (let nN = 0; nN + 2 < NN.length; nN += 3) {
                ("error" === NN[nN] ? console.error : console.warn)(`Animation for the texture pack: ${NN[nN+1]}: ${NN[nN+2]}`)
              }
            }(KN), !0
        } catch (KN) {
          var uN;
          if (ON !== this.latest) return !1;
          this.drop(NN), 0 === eN && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", KN);
          const tN = (null !== (uN = this.deps.retryAfterMs) && void 0 !== uN ? uN : Ae)[eN];
          return void 0 === tN || KN instanceof Nt || (0, qe.h)(NN) || setTimeout((() => {
            ON === this.latest && this.load(NN, nN, eN + 1)
          }), tN), !1
        }
      }
      call(NN, nN) {
        try {
          return NN.GuN(nN)
        } catch (eN) {
          throw (0, qe.l)(NN, eN), eN
        }
      }
      clear(NN) {
        this.latest++, this.drop(NN)
      }
      drop(NN) {
        const nN = this.held;
        if (this.held = null, (null === nN || void 0 === nN ? void 0 : nN.module) === NN && !(0, qe.h)(NN)) try {
          this.call(NN, null)
        } catch {}
      }
    }({
      compiler: Pe.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: NN
        } = await Nf();
        return NN().whenSet()
      },
      warn: Xr
    });
    async function Hf(NN, nN) {
      let tN = !1;
      await Ff({
        matchmake: async () => {
          const {
            guestJoinTarget: ON,
            guestJoinWithPack: VN
          } = await eN.e(139).then((() => eN(58810)));
          return tN ? ON(NN, nN, Jr()) : (tN = !0, VN(NN, nN, (nN => ir(NN, nN)), Jr))
        },
        onFailure: NN => {
          (0, Zt.showJoinFailure)(NN, bK)
        },
        rejoin: Cf,
        invalidateTrafficCode: Mf
      })
    }
    async function Ff(NN) {
      let {
        matchmake: nN,
        onFailure: eN,
        rejoin: ON,
        invalidateTrafficCode: VN,
        pageReady: uN,
        signal: KN
      } = NN;
      const HN = () => !0 === (null === KN || void 0 === KN ? void 0 : KN.aborted);
      let FN;
      const fN = pV.c.rejoinHold();
      yH = null, Pr(), (0, Dt.e)();
      const rN = (0, yt.X)("wasm", Td);
      let dN = !1,
        LN = performance.now();
      try {
        if (!await CK) return {
          kind: "stopped"
        };
        if (HN()) return {
          kind: "HV"
        };
        nf().catch((() => {}));
        let NN = await nN();
        var jN, TN;
        if (LN = performance.now(), !HN()) jd(null !== (jN = null === (TN = NN.target.session) || void 0 === TN ? void 0 : TN.gameNameWithVariation) && void 0 !== jN ? jN : null);
        const eN = () => performance.now() - NN.matchedAt <= NN.freshMs,
          tN = rf(NN.target).catch((() => {}));
        eN() && !HN() && (FN = new LV(NN.target, {
          signal: KN
        }));
        const VN = performance.now();
        let fN = () => {};
        HN() || (fN = function(NN, nN) {
          CN(), NN || bN || null !== ZN && "ok" !== ZN || (bN = !0, (0, BN.I)("wasm_boot_wait", performance.now(), `${wN}:${nN()}:${(0,hN.p)()}`)), GN++;
          let eN = !1;
          return () => {
            eN || (eN = !0, GN--)
          }
        }(sK, vn.g), null === KN || void 0 === KN || KN.addEventListener("abort", fN, {
          once: !0
        }));
        const rN = await oK;
        if (fN(), null === KN || void 0 === KN || KN.removeEventListener("abort", fN), null === rN) return {
          kind: "stopped"
        };
        var sN;
        if (function(NN) {
            var nN, eN;
            if (RN.d.markGameEngineConstructed(), iN) return;
            iN = !0;
            const tN = Math.max(NN, null !== (nN = YN) && void 0 !== nN ? nN : NN);
            (0, XN.i)("ready", Math.max(0, (null !== (eN = gN) && void 0 !== eN ? eN : tN) - tN) / 1e3)
          }(VN), HN() || (null !== gN && null !== JN ? (0, BN.I)("wasm_core_ready", JN) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), NN.target.session && kK(NN.target.session.gameNameWithVariation)), await tN, !eN() && !HN()) null === (sN = FN) || void 0 === sN || sN.rematched(), NN = await nN(), LN = performance.now();
        if (HN()) return {
          kind: "HV"
        };
        const cN = await async function(NN) {
          var nN, eN, tN;
          let {
            signal: ON,
            rejoin: VN = null,
            early: uN,
            pageReady: KN
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== ON && void 0 !== ON && ON.aborted) throw new DOMException("the join was left", "AbortError");
          const HN = (FN = PH, fN = performance.now(), null !== FN && fN - FN < nV);
          var FN, fN;
          PH = null;
          const rN = new AbortController,
            dN = null !== (nN = null === (eN = NN.session) || void 0 === eN ? void 0 : eN.gameNameWithVariation) && void 0 !== nN ? nN : null;
          jd(dN), jf({
            controller: rN,
            game: dN
          }), EH = null, null === (tN = qH) || void 0 === tN || tN.abort(), qH = null, NF = !1, nF = null, eF.clear();
          const LN = () => {
            (0, ne.m)(rN, (0, ne.f)(ON))
          };
          null === ON || void 0 === ON || ON.addEventListener("abort", LN, {
            once: !0
          });
          try {
            var jN, TN, hN, RN, XN, YN, gN;
            const nN = await oK;
            if (null === nN || nN.isStopped || qF) throw new Error("no core is running to join a game with");
            if (nN.warmBeforeJoin((0, OV.b)(null !== (jN = null === (TN = NN.session) || void 0 === TN ? void 0 : TN.gameNameWithVariation) && void 0 !== jN ? jN : null), Vt.r.Play), NN.session && null !== OH) {
              const nN = await Lf(OH.join(NN.session.gameNameWithVariation), rN.signal);
              if ((0, uO.n)("webgpuloss")) {
                const eN = NN.session.gameNameWithVariation,
                  tN = OH.couldntRunInJoinedGame();
                (0, Lu.e)((NN => NN.noteWasmJoin(eN, nN, tN)))
              }
              if (null !== nN) throw new fn.e(nN)
            } else null !== OH && await Lf(OH.joinWithoutGame(), rN.signal);
            const [, , , {
              joinRoom: eN
            }] = await Lf(Promise.all([(0, xN.j)(nN), rf(NN), null === KN || void 0 === KN ? void 0 : KN(), nf()]), rN.signal), tN = NN.session, ON = tN ? {
              ...vf,
              attachSocket: nN => {
                const eN = xf(nN, NN.endpoint);
                var ON;
                null !== eN && (DH = {
                  conn: eN,
                  info: tN
                }, null === (ON = pH) || void 0 === ON || ON(tN.playerDbId));
                return eN
              }
            } : vf, FN = await eN(ON, NN, {
              signal: rN.signal,
              early: uN
            }).catch((NN => {
              throw function(NN) {
                if (!(NN instanceof nn.b)) return NN;
                if ("roomError" === NN.stage && null !== nF) return ff(new nn.b(NN.message, NN.stage, NN.code, nF), NN);
                const nN = "closed" === NN.stage && null !== mH ? eF.get(mH.conn) : void 0;
                return void 0 === nN ? NN : ff(new nn.b(NN.message, NN.stage, nN.code, null, NN.socketOpened), NN)
              }(NN)
            }));
            if (oH !== rN) throw FN.leave(), new DOMException("the join was left", "AbortError");
            gf(FN), null === (hN = UK) || void 0 === hN || hN.newGame();
            const fN = function(NN, nN) {
              var eN, tN;
              const {
                session: ON
              } = NN, VN = void 0 === ON ? NN.joinOptions.lobbyName : ON.lobbyName;
              return {
                endpoint: NN.endpoint,
                game: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.gameNameWithVariation) && void 0 !== eN ? eN : NN.roomName,
                lobby: String(null !== VN && void 0 !== VN ? VN : null),
                sessionId: nN,
                postCookies: null !== (tN = NN.postCookies) && void 0 !== tN ? tN : null
              }
            }(NN, FN.seat.sessionId);
            cH.set(FN, fN), fV(fN);
            const dN = performance.now(),
              LN = {
                conn: FN.conn,
                rejoin: VN,
                game: null !== (RN = null === (XN = NN.session) || void 0 === XN ? void 0 : XN.gameNameWithVariation) && void 0 !== RN ? RN : "",
                joinedAt: dN,
                rejoinedAt: HN ? dN : null,
                overflow: null
              };
            vH = LN,
              function(NN, nN) {
                Af();
                const eN = {
                  endpoint: nN,
                  roomId: NN.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new ht({
                    reconnect: (NN, nN, tN) => async function(NN, nN, eN, tN) {
                      const {
                        roomId: ON,
                        roomToken: VN
                      } = nr(NN, nN), uN = gK;
                      if (null === uN || uN.isStopped || qF) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: KN
                      } = await Lf(nf(), eN), HN = {
                        ...vf,
                        attachSocket: nN => IH !== NN || 0 === NN.heldConn ? (nN.close(), null) : xf(nN, NN.endpoint, !0)
                      };
                      return KN(HN, NN.endpoint, ON, VN, {
                        signal: eN,
                        onAttached: tN
                      })
                    }(eN, NN, nN, tN),
                    releaseSeat: NN => {
                      !async function(NN, nN) {
                        const {
                          roomId: eN,
                          roomToken: tN
                        } = nr(NN, nN);
                        try {
                          const {
                            leaveHeldSeat: nN
                          } = await nf();
                          await nN(NN.endpoint, eN, tN)
                        } catch (ON) {
                          console.warn(`${Eu} the held seat of a game left while it reconnected couldn't be released`, ON)
                        }
                      }(eN, NN)
                    },
                    isLive: () => IH === eN && null !== vH && !qF,
                    Rk: NN => {
                      aH = NN, qf()
                    },
                    onReconnected: NN => {
                      ! function(NN) {
                        const nN = sH;
                        if (null !== nN && nN !== NN) {
                          const eN = cH.get(nN);
                          void 0 !== eN && cH.set(NN, eN), IF === nN && (IF = NN),
                            function(NN, nN) {
                              we === NN && (we = nN)
                            }(nN, NN), nN.detach()
                        }
                        gf(NN)
                      }(NN)
                    },
                    onGaveUp: (NN, nN) => {
                      ! function(NN, nN, eN) {
                        var tN, ON;
                        console.warn(`${Eu} gave up reconnecting (${eN.reason}, ${eN.attempts} attempts)`, eN.lastError), (0, Zt.reportReconnectGaveUp)(eN, bK);
                        const VN = null !== (tN = null === (ON = vH) || void 0 === ON ? void 0 : ON.rejoin) && void 0 !== tN ? tN : null;
                        Nr(NN, "gaveUp"), wf();
                        const uN = {
                          code: NN.dropCode,
                          name: null,
                          reason: VK,
                          canReconnect: !nN,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        pf(uN, nN ? null : VN, !1, {
                          reasonKey: uK,
                          canPlayAgain: nN
                        })
                      }(eN, NN, nN)
                    }
                  })
                };
                IH = eN, null !== SH && SH.conn === NN.conn && eN.resume.onInitialInfo(SH)
              }(FN, NN.endpoint), performance.mark(nu.g), null === (YN = YF) || void 0 === YN || YN.joined(), null === (gN = gF) || void 0 === gN || gN.joined(), (0, BN.I)("wasm_joined", dN), MF.reach("joined", dN), nN.warmBeforeJoin(new Uint32Array, Vt.r.Joined), setTimeout((() => {
                sH === FN && (0, BN.q)()
              }), 0), uf(), console.info(`${Eu} joined ${NN.roomName} as ${FN.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const JN = EH;
            EH = null, null !== JN && Gf(LN, JN.mask, JN.frames);
            const iN = eF.get(FN.conn);
            return eF.clear(), void 0 !== iN && (gf(null), Df(FN.conn, iN.code, iN.reason)), FN
          } finally {
            var JN;
            null === ON || void 0 === ON || ON.removeEventListener("abort", LN), oH === rN && Yf(sH, null), (null === (JN = mH) || void 0 === JN ? void 0 : JN.join) === rN && (mH = null)
          }
        }(NN.target, {
          signal: KN,
          rejoin: ON(NN.target),
          early: FN,
          pageReady: uN
        });
        return dN = !0, {
          kind: "joined",
          game: cN
        }
      } catch (oN) {
        if (oN instanceof DOMException && "AbortError" === oN.name || HN()) return {
          kind: "HV"
        };
        if (qF) return {
          kind: "stopped"
        };
        if (NF && (NF = !1, await VN().catch((NN => {
            console.warn(`${Eu} the cached traffic code could not be dropped`, NN)
          }))), null === await oK) return {
          kind: "stopped"
        };
        if (oN instanceof fn.e) return eN(oN, performance.now() - LN), {
          kind: "failed",
          error: oN,
          reloading: !1
        };
        const NN = oN instanceof nn.b && oN.code === tN.b.outdatedVersion.code,
          nN = () => null === sH,
          ON = await sd({
            site: Zt.JOIN_SITE,
            error: oN,
            outdated: NN
          }, (() => {
            eN(oN, performance.now() - LN)
          }), {
            stillWanted: nN
          });
        return {
          kind: "failed",
          error: oN,
          reloading: ON
        }
      } finally {
        var cN;
        dN || rN.end(), pV.c.releaseHold(fN);
        const NN = null === (cN = FN) || void 0 === cN ? void 0 : cN.release();
        NN && (0, Zt.reportUnusedSeat)(NN, bK)
      }
    }

    function ff(NN, nN) {
      return NN.stack = nN.stack, NN
    }

    function rf(NN) {
      return NN.session ? SK.forJoin(NN.session.gameNameWithVariation) : Promise.resolve()
    }

    function df(NN, nN) {
      SK.ahead(NN, nN)
    }

    function Lf(NN, nN) {
      return (0, ne.u)(nN), new Promise(((eN, tN) => {
        const ON = () => {
          tN((0, ne.f)(nN))
        };
        nN.addEventListener("abort", ON, {
          once: !0
        }), NN.then((NN => {
          nN.removeEventListener("abort", ON), eN(NN)
        }), (NN => {
          nN.removeEventListener("abort", ON), tN(NN)
        }))
      }))
    }

    function Bf() {
      jf(null)
    }

    function jf(NN) {
      var nN, eN, tN, ON;
      (Ur(null === NN ? "left" : "replaced"), null === NN && MF.done(), null === (nN = gF) || void 0 === nN || nN.left(), function() {
        const NN = IH;
        null !== NN && Nr(NN, "left")
      }(), null === DK || DK.left) || (DK.left = !0, null === (ON = (0, xN.i)()) || void 0 === ON || ON.socketLeft(), (0, dN.q)({
        websocketUrl: null
      }));
      oH && (0, ne.m)(oH, new DOMException("the join was left", "AbortError")), wf(null !== NN), null === (eN = OH) || void 0 === eN || eN.leave();
      const VN = sH;
      null !== NN && pV.c.setGame(NN.game), Yf(null, null !== (tN = null === NN || void 0 === NN ? void 0 : NN.controller) && void 0 !== tN ? tN : null), null === VN || void 0 === VN || VN.leave(), null === NN && (Rf = !0, Xf()), Jf(0), (0, mn.e)()
    }

    function Tf() {
      return null !== gK && 0 !== (gK.headerWord(Qe.F.LoadSteps) & Qe.S.PlayerBound) && ed() && !QF.isShown()
    }

    function hf() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const nN = performance.now();
      return (0, ft.o)(NN, nN - WH, nN - zH)
    }
    let Rf = !1;

    function Xf() {
      const NN = gK;
      !Rf || hH || mF || (Rf = !1, qF || null === NN || NN.isStopped || NN.releaseLeftGame())
    }

    function Yf(NN, nN) {
      null !== nN && nN !== oH && (lF = document.hidden), null === NN ? xF.end() : null === sH && xF.join(Tf), sH = NN, oH = nN, SF.joined(NN), null === sH && null === oH || (Rf = !1), null === sH && null === oH && pV.c.setGame(void 0)
    }

    function gf(NN) {
      Yf(NN, oH)
    }

    function Jf(NN) {
      const nN = gK;
      return null !== LK && !qF && null !== nN && !nN.isStopped && (!!LK(nn.f, 0, (0, nn.z)(NN)) && (gH = !0, 0 === NN || hH || vr(nN, !1, "all"), !0))
    }

    function wf() {
      var NN, nN;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, yt.g)();
      const eN = null !== (NN = null === (nN = vH) || void 0 === nN ? void 0 : nN.overflow) && void 0 !== NN ? NN : null;
      vH = null, null !== eN && (0, Zt.reportEventOverflow)(eN, bK)
    }

    function Zf() {
      null !== sH || null !== oH ? Bf() : af()
    }

    function bf(NN, nN) {
      console.warn(`${Eu} the event buffer refused records in ${nN} frames (categories ${NN})`), qF || (null !== vH ? Gf(vH, NN, nN) : null !== oH && function(NN, nN, eN) {
        var tN;
        const ON = function(NN, nN) {
          return null === NN ? "drop" : NN.activated ? "keep" : 0 !== (nN & Qe.u.NetSession) ? "fail" : "drop"
        }((null === (tN = mH) || void 0 === tN ? void 0 : tN.join) === NN ? mH : null, nN);
        "keep" === ON ? EH = {
          mask: nN,
          frames: eN
        } : "fail" === ON && (0, ne.m)(NN, new Error("the join's net session was lost to an event overflow"))
      }(oH, NN, nN))
    }

    function Gf(NN, nN, eN) {
      const tN = NN.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      tN.frames += eN, tN.acks++, tN.mask |= nN;
      const ON = function(NN, nN, eN) {
        if (0 === (NN & Qe.u.NetSession)) return "none";
        const tN = null !== nN.rejoinedAt && eN - nN.rejoinedAt < eV;
        return null === nN.rejoin || tN ? "fail" : "rejoin"
      }(nN, NN, performance.now());
      "none" !== ON && queueMicrotask((() => {
        if (vH !== NN) return;
        const nN = "rejoin" === ON && hf();
        tN.outcome = nN ? "rejoined" : "failed", pf(function(NN, nN) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: NN,
            automaticallyReconnect: nN,
            requiresRefresh: !1
          }
        }(null !== NN.rejoin, nN), NN.rejoin, nN), Bf(), nN && (PH = performance.now())
      }))
    }

    function sf() {
      EF && function(NN, nN) {
        let {
          mesh: eN,
          worldgen: tN,
          modelPool: ON
        } = NN;
        "landingPage" === nN ? (null === eN || void 0 === eN || eN.stopWorkers(), null === tN || void 0 === tN || tN.stopWorker(), null === ON || void 0 === ON || ON.stopWorkers()) : ((0, dn.k)(nN) || "inGame" === nN) && (null === eN || void 0 === eN || eN.restartWorkers(), null === ON || void 0 === ON || ON.startWorkers())
      }({
        mesh: UK,
        worldgen: vK,
        modelPool: zK
      }, dn.d.get("gameState"))
    }

    function of(NN) {
      mF = NN, WF && yf(WF, NN), Xf()
    }

    function yf(NN, nN) {
      NN.style.visibility = nN ? "visible" : "hidden"
    }

    function Cf(NN) {
      var nN;
      const eN = NN.roomName,
        tN = null !== (nN = NN.joinOptions.lobbyName) && void 0 !== nN ? nN : null;
      return () => {
        Hf(eN, tN)
      }
    }

    function Mf() {
      return eN.e(139).then((() => eN(58810))).then((NN => {
        let {
          invalidateGuestTrafficCode: nN
        } = NN;
        return nN()
      })).catch((NN => {
        console.warn(`${Eu} the cached traffic code could not be dropped`, NN)
      }))
    }

    function Df(NN, nN, eN) {
      var ON, VN, uN;
      let KN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (qF) return;
      if ((null === (ON = vH) || void 0 === ON ? void 0 : ON.conn) !== NN) return void(null !== oH && eF.set(NN, {
        code: nN,
        reason: eN
      }));
      Ur("lost");
      const HN = (null === (VN = IF) || void 0 === VN ? void 0 : VN.conn) !== NN,
        {
          rejoin: FN,
          game: fN,
          joinedAt: rN
        } = vH;
      wf(), Af();
      const dN = (0, Nn.i)(nN, (0, VV.d)(NN));
      if (console.info(`${Eu} the game's connection closed with code ${nN} (${null!==(uN=dN.name)&&void 0!==uN?uN:"unrecognised"})`), nN === tN.b.gameOrPluginKick.code || KN || (0, Zt.reportDisconnect)(dN, bK, {
          closeReason: eN,
          sinceJoinedMs: performance.now() - rN,
          game: fN
        }), dN.requiresRefresh) {
        const NN = "outdatedVersion" === dN.name,
          eN = new Error(`the game's connection closed with code ${nN}`),
          tN = () => null === vH && null === oH;
        return void sd({
          site: Zt.JOIN_SITE,
          error: eN,
          outdated: NN
        }, (() => {
          tN() && pf(dN, null, !1)
        }), {
          stillWanted: tN
        })
      }
      const LN = dN.canReconnect ? FN : null,
        BN = null !== LN && (dN.automaticallyReconnect || HN && lF && "inactivity" === dN.name) && hf(nN);
      pf(dN, LN, BN)
    }

    function pf(NN, nN, eN) {
      var ON;
      let VN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (zF) return;
      pV.c.unwantedLeave(eN && null !== nN && 0 === AH.size), null === (ON = qH) || void 0 === ON || ON.abort();
      const uN = new AbortController;
      qH = uN;
      const KN = null === nN ? null : () => {
        uN.signal.aborted || (uN.abort(), nN())
      };
      if (eN && null !== KN) {
        const nN = NN.code === tN.b.roomOutOfMemory.code;
        WH = performance.now(), nN && (zH = WH);
        const eN = new be.c(ft.e, (() => {
          WH = performance.now(), nN && (zH = WH), KN()
        }));
        uN.signal.addEventListener("abort", (() => {
          eN.stop()
        }))
      }
      const HN = {
        code: NN.code,
        name: NN.name,
        reason: NN.reason,
        reasonKey: VN.reasonKey,
        reconnect: KN,
        reconnecting: eN,
        requiresRefresh: NN.requiresRefresh,
        canPlayAgain: VN.canPlayAgain
      };
      if (AH.size > 0)
        for (const tN of [...AH]) try {
          tN(HN)
        } catch (FN) {
          console.error(`${Eu} an unwanted-leave listener threw`, FN)
        } else sn((0, wn.j)(NN, null !== KN, eN), uN.signal).then((nN => {
          nN && (null !== KN ? KN() : NN.requiresRefresh && (0, rn.e)())
        }))
    }
    const vf = {
      attachSocket: NN => xf(NN),
      onConnection: NN => (tF.add(NN), () => {
        tF.delete(NN)
      }),
      sendRaw: (NN, nN) => {
        const eN = DK;
        return null !== eN && eN.conn === NN && Vd(eN, nN)
      },
      leaveRoom: Jf,
      closeSocket: NN => {
        var nN;
        (null === (nN = DK) || void 0 === nN ? void 0 : nN.conn) === NN && af()
      },
      flushNet: Pf
    };

    function If(NN) {
      var nN;
      let {
        aux: eN,
        payload: tN
      } = NN;
      null === (nN = gK) || void 0 === nN || nN.queueOptions(eN, tN)
    }

    function Sf(NN, nN) {
      If(function(NN, nN) {
        return AV = NN ? {
          preventMovement: nN
        } : null, NN ? Nu(nN) : {
          aux: Ue.ec.AdEnd,
          payload: qV
        }
      }(NN, nN))
    }

    function kf(NN) {
      var nN;
      ZH = NN, null === (nN = gK) || void 0 === nN || nN.setUiPrefs(NN)
    }

    function Uf(NN, nN) {
      ZK.setMaster(NN, nN)
    }

    function Qf(NN) {
      var nN;
      bH = NN, null === (nN = gK) || void 0 === nN || nN.setEnvPrefs(NN)
    }

    function lf(NN) {
      var nN;
      GH = NN, null === (nN = gK) || void 0 === nN || nN.setLookPrefs(NN)
    }

    function xf(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(NN.url).origin,
        tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (NN.readyState === WebSocket.CLOSING || NN.readyState === WebSocket.CLOSED) return console.warn(`${Eu} a closing or closed socket can't be attached`), null;
      const ON = gK;
      if (!ON || ON.isStopped) return console.warn(`${Eu} no core is running to attach a socket to`), NN.close(), null;
      if (null === (0, xN.i)()) return console.warn(`${Eu} the game has not started to attach a socket to`), NN.close(), null;
      if (FH > Ue.v) return console.warn(`${Eu} this core has attached all the sockets it can; reload to play on`), NN.close(), null;
      if (gH && !hH && (vr(ON, !1, "all"), ON.isStopped || qF)) return NN.close(), null;
      af();
      const VN = FH++;
      if (!Vr(ON, "open", VN, tN ? Ue.ac.Resume : 0)) return NN.close(), null;
      tN || En.e.reset(), mH = null === oH ? null : {
        join: oH,
        conn: VN,
        activated: !1
      }, NN.binaryType = "arraybuffer";
      const uN = new Rt.e((() => {
          ! function(NN, nN) {
            if (DK !== nN || NN.isStopped || null === Wf(nN, tK)) return;
            nN.detach(), DK = null, mf(NN, nN, tK, "", !0), nN.ws.close()
          }(ON, KN)
        })),
        KN = {
          ws: NN,
          conn: VN,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: tN,
          token: null,
          detach: () => {
            uN.dispose(), NN.removeEventListener("message", HN), NN.removeEventListener("open", FN), NN.removeEventListener("close", fN)
          }
        },
        HN = NN => {
          if (NN.data instanceof ArrayBuffer) {
            var nN;
            const eN = new Uint8Array(NN.data);
            uN.heard(), KN.token = null !== (nN = (0, Xt.c)(eN)) && void 0 !== nN ? nN : KN.token,
              function(NN, nN, eN) {
                Xd(NN, (() => {
                  NN.rings.net.writeFrame(nN, eN) || NN.crash(Vt.B, `a socket frame of ${eN.byteLength} bytes did not fit the net-in ring`)
                }));
                const tN = NN.rings.net.cursor >= eK;
                !Zd() && (tN || NN.netWrittenSinceFrame >= nK) && vr(NN, !1, document.hidden ? "all" : "budget");
                Gd(NN)
              }(ON, VN, eN)
          }
        },
        FN = () => {
          tN || (0, BN.I)("wasm_socket_open", performance.now());
          for (const nN of KN.pending.splice(0)) NN.send(nN);
          KN.pendingBytes = 0
        },
        fN = NN => {
          if (DK === KN && ON.rings.net.cursor > 0 && vr(ON, !1, "all"), DK === KN) {
            if (KN.detach(), DK = null, mf(ON, KN, NN.code, NN.reason) || Ef(ON, KN)) return;
            Vr(ON, "close", VN), zf(VN, KN.left), Df(VN, NN.code, NN.reason)
          }
        };
      return NN.addEventListener("message", HN), NN.addEventListener("open", FN), NN.addEventListener("close", fN), DK = KN, null === (nN = (0, xN.i)()) || void 0 === nN || nN.socketAttached(VN), (0, dN.q)({
        websocketUrl: eN
      }), VN
    }

    function af() {
      const NN = DK;
      if (!NN) return;
      const nN = gK,
        eN = NN.resume;
      eN && (Pf(), DK !== NN) || (DK = null, NN.detach(), NN.ws.close(), null !== nN && (Ef(nN, NN) || eN && mf(nN, NN, OK)) || (null !== nN && Vr(nN, "close", NN.conn), zf(NN.conn, NN.left)))
    }

    function Pf() {
      const NN = gK;
      null !== NN && !NN.isStopped && !qF && !hH && NN.rings.net.cursor > 0 && vr(NN, !1, "all")
    }

    function Ef(NN, nN) {
      var eN;
      if (!nN.resume) return !1;
      const tN = IH;
      return null !== tN && null !== nN.token && "" !== nN.token && (tN.pendingHold = {
        conn: nN.conn,
        token: `${tN.roomId}:${nN.token}`
      }), Vr(NN, "close", nN.conn), null === (eN = (0, xN.i)()) || void 0 === eN || eN.socketDetached(nN.conn), !0
    }

    function mf(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const VN = Wf(nN, eN);
      if (null === VN) return !1;
      const {
        held: uN,
        token: KN,
        game: HN,
        joinedAt: FN
      } = VN;
      if (!Vr(NN, "close", nN.conn, Ue.z.Held)) return !0;
      console.warn(`${Eu} the game's connection ${ON?"went silent":`dropped with code ${eN}`}, holding it`);
      const fN = {
        closeReason: tN,
        sinceJoinedMs: performance.now() - FN,
        game: HN
      };
      return (0, Zt.reportDisconnect)((0, Nn.i)(eN), bK, fN, ON ? "silent" : void 0), uN.heldConn = nN.conn, uN.dropCode = eN, uN.pendingHold = {
        conn: nN.conn,
        token: `${uN.roomId}:${KN}`
      }, hH || vr(NN, !1, "all"), !0
    }

    function Wf(NN, nN) {
      const eN = IH,
        ON = vH,
        VN = NN.token;
      return null === eN || null === ON || qF || NN.left || ON.conn !== NN.conn || null === VN || "" === VN ? null : (0, tN.e)(nN) && eN.resume.canHoldSeat() ? {
        held: eN,
        token: VN,
        game: ON.game,
        joinedAt: ON.joinedAt
      } : null
    }

    function zf(NN, nN) {
      var eN;
      null === (eN = (0, xN.i)()) || void 0 === eN || eN.closeGame(NN), (0, zV.c)().close(NN), nN || (0, dN.q)({
        websocketUrl: null
      })
    }

    function qf() {
      const NN = aH;
      if (null === NN) return;
      const nN = (0, xN.i)();
      qF || null === nN || nN.Rk(NN) ? aH = null : performance.now() - JH.pause >= HK && (JH.pause = performance.now(), console.warn(`${Eu} the cmd ring had no room for SetPaused(${NN}): written before the next frame`))
    }

    function Af() {
      const NN = IH;
      IH = null, null === NN || void 0 === NN || NN.resume.dispose()
    }

    function Nr(NN, nN) {
      var eN, tN;
      const {
        heldConn: ON
      } = NN, VN = NN.resume.resumingConn;
      NN.heldConn = 0, NN.pendingHold = null, IH === NN && (IH = null), "left" === nN ? NN.resume.leave() : NN.resume.dispose(), 0 === xH || (null === (eN = DK) || void 0 === eN ? void 0 : eN.conn) !== xH || "left" === nN && (null === (tN = sH) || void 0 === tN ? void 0 : tN.conn) === xH || Or(xH), "gaveUp" === nN && 0 !== VN && Or(VN), 0 !== ON && "refused" !== nN && (console.info(`${Eu} the game held through its drop ${"left"===nN?"was left":"is given up"}`), null === gK || gK.isStopped || Vr(gK, "close", ON), zf(ON, !1))
    }

    function nr(NN, nN) {
      const eN = nN.indexOf(":");
      return {
        roomId: eN < 0 ? NN.roomId : nN.slice(0, eN),
        roomToken: nN.slice(eN + 1)
      }
    }

    function er(NN) {
      (0, Xe.logClientMeasurement)("join_preload", NN, {
        client: "wasm"
      })
    }

    function tr(NN) {
      var nN;
      SH = NN;
      const eN = NN.replayOffer && lH !== NN.conn;
      QH = eN ? NN.conn : 0, kH = eN || UH.has(NN.conn) ? 0 : NN.conn, MN.admitted(), NN.conn === xH && (xH = 0);
      const tN = IH;
      null !== tN && (null === (nN = vH) || void 0 === nN ? void 0 : nN.conn) === NN.conn && tN.resume.onInitialInfo(NN)
    }

    function Or(NN) {
      var nN;
      const eN = DK;
      (null === eN || void 0 === eN ? void 0 : eN.conn) === NN && (eN.left = !0, null === (nN = (0, xN.i)()) || void 0 === nN || nN.socketLeft(), (0, dN.q)({
        websocketUrl: null
      }), Jf(NN) ? setTimeout((() => {
        DK === eN && af()
      }), nn.d) : af())
    }

    function Vr(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ON = !1;
      return Xd(NN, (() => {
        const {
          net: VN
        } = NN.rings;
        ON = "open" === nN ? VN.writeOpen(eN, tN) : VN.writeClose(eN, tN), ON || NN.crash(Vt.B, `a socket ${nN} did not fit the net-in ring`)
      })), ON
    }

    function ur(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ON = "noContext" === nN ? "noContext" : "blockedAfterLoss" === nN ? "graphicsLost" : NN;
      (0, Zt.showUnsupported)(ON, "unsupported", eN, {
        ...tN,
        decline: nN
      })
    }
    const Kr = 1500;

    function Hr(NN) {
      return (0, et.l)(NN) && (0, et.o)(NN)
    }
    const Fr = "wasmNoContextWaited";

    function fr(NN, nN) {
      const eN = (0, et.o)(NN),
        tN = eN ? (0, et.lb)() : "",
        ON = nN || (0, et.db)(tN) ? "blockedAfterLoss" : eN ? "noContext" : "unsupported",
        VN = `No WebGPU or WebGL2, and WebGL1 lacks ${NN.missing.join(", ")}`;
      return {
        decline: ON,
        detail: "" === tN ? VN : `${VN}; ${tN}`,
        details: {
          missing: NN.missing.join(",")
        },
        retries: "unsupported" !== ON && EF
      }
    }
    const rr = "; again after a reload";

    function dr() {
      try {
        Kd()
      } catch (NN) {
        console.warn(`${Eu} stopping before the reload threw`, NN)
      }
    }

    function Lr(NN) {
      console.warn(`${Eu} ${NN}: reloading once more onto the wasm client`), (0, aV.l)(), (0, Zt.flushCrashReports)(rn.b).then(rn.e, rn.e)
    }

    function Br() {
      return EF && "address" !== xn.q.reason
    }

    function jr(NN, nN, eN, tN) {
      return FF(NN, nN, eN, tN)
    }

    function Tr() {
      null === dF || null === gK || gK.isStopped || qF || null !== AK || null === LK || (AK = dF(LK, Xr, Yr().follow))
    }

    function hr() {
      var NN, nN, eN;
      return null !== (NN = null === (nN = iK) || void 0 === nN || null === (eN = nN.textures) || void 0 === eN ? void 0 : eN.files()) && void 0 !== NN ? NN : null
    }

    function Rr(NN) {
      Yr().follow((nN => {
        null !== nN && Promise.all([Promise.all([eN.e(265), eN.e(59)]).then((() => eN(58846))), (0, aV.I)()]).then((NN => {
          let [{
            followPagePackFiles: eN
          }, tN] = NN;
          const ON = null === tN || (0, et.l)(tN) ? "webgl" : tN.backend;
          eN(nN, DV.h, ON, (NN => {
            DV.h.setPageFiles(NN)
          }), Xr)
        }), (nN => {
          console.warn(`${Eu} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, nN), NN()
        }))
      }))
    }

    function Xr(NN, nN) {
      console.warn(`${Eu} ${NN}`, nN)
    }

    function Yr() {
      return JK ??= new fu({
        load: NN => Promise.all([eN.e(265), eN.e(75)]).then((() => eN(58851))).then((nN => {
          let {
            startPageTexturePackFeed: eN
          } = nN;
          return eN(Xr, NN)
        })),
        store: Te.e,
        Yr: NN => {
          oK.then((() => {
            (0, Zt.reportTexturePackFeedLoadFailure)(NN, bK)
          }))
        }
      }), JK
    }
    const gr = NN => Yr().follow(NN);

    function Jr() {
      return Yr().loaded()
    }
    const ir = function(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          ON = 0;
        return async function(VN, uN) {
          let KN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const HN = ++ON,
            FN = tN() + nN,
            fN = await
          function(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((tN => {
              const ON = setTimeout((() => {
                tN(null), NN.then((NN => {
                  null !== NN && (NN.joinedWithout(), eN(NN))
                }))
              }), nN);
              NN.then((NN => {
                clearTimeout(ON), tN(NN)
              }))
            }))
          }(NN(VN), nN, (NN => {
            HN === ON && KN() && uN(NN, tN() + nN).catch((NN => {
              eN("the texture pack step after the join failed", NN)
            }))
          }));
          return null === fN ? null : uN(fN, FN)
        }
      }((NN => (0, Cn.k)(NN) ? Yr().request() : Yr().forJoin()), Fu.e, Xr),
      wr = function(NN, nN) {
        let eN = !1;
        return {
          setGamePackConfirm: NN => {
            eN = null !== NN, nN(NN)
          },
          packStep: (nN, tN, ON) => NN(nN, tN, (() => eN && ON()))
        }
      }(ir, (NN => {
        Yr().setGamePackConfirm(NN)
      }));

    function Zr(NN) {
      wr.setGamePackConfirm(NN)
    }

    function br() {
      if (qF || null !== hF || null === LF || null === TF) return;
      const {
        backend: NN,
        canvas: nN,
        fallbackReason: eN,
        adapterVendor: tN
      } = TF, ON = LF;
      LF = null;
      try {
        hF = ON({
          backend: NN,
          canvas: nN,
          fallbackReason: eN,
          adapterVendor: tN,
          joinedGame: () => qF ? null : sH,
          canSend: () => !qF && null !== sH && sH.conn === kH,
          inGame: sr,
          shaderPackReach: () => {
            var NN, nN;
            return null !== (NN = null === (nN = OH) || void 0 === nN ? void 0 : nN.reachInJoinedGame()) && void 0 !== NN ? NN : null
          },
          NT: () => NH,
          msaa: () => jF > 1,
          writeCmd: (NN, nN, eN) => null !== LK && LK(NN, nN, eN),
          takeFailedMeshJobs: () => {
            var NN, nN;
            return null !== (NN = null === (nN = UK) || void 0 === nN ? void 0 : nN.takeFailedMeshJobs()) && void 0 !== NN ? NN : 0
          },
          readLoadCounts: NN => {
            var nN, eN;
            return null !== (nN = null === (eN = gK) || void 0 === eN ? void 0 : eN.readLoadCounts(NN)) && void 0 !== nN && nN
          },
          mainStalled: (NN, nN, eN, tN) => {
            (0, Zt.reportMainStall)(NN, nN, eN, tN, bK)
          },
          Vk: NN => {
            var nN, eN, tN;
            return null !== (nN = null === (eN = KF) || void 0 === eN || null === (tN = eN.Vk) || void 0 === tN ? void 0 : tN.call(eN, NN)) && void 0 !== nN ? nN : -1
          }
        })
      } catch (VN) {
        console.error(`${Eu} the frame telemetry didn't start`, VN)
      }
    }

    function Gr(NN, nN) {
      try {
        var eN, tN, ON;
        const VN = OF && null !== (eN = null === (tN = gK) || void 0 === tN || null === (ON = tN.lastHeader) || void 0 === ON ? void 0 : ON.renderPending) && void 0 !== eN ? eN : 0;
        (0, DO.i)(nN, NN, sr() && !(null !== AV), VN)
      } catch (VN) {
        (0, DO.B)(), console.error(`${Eu} the quality steps stopped`, VN)
      }
    }

    function sr() {
      return null !== sH && IF === sH && !qF
    }

    function cr(NN) {
      const nN = hF;
      hF = null;
      try {
        null === nN || void 0 === nN || nN.stop()
      } catch {}
      console.error(`${Eu} the frame telemetry threw: it stops`, NN)
    }

    function or(NN) {
      var nN, eN, tN, ON;
      if ((0, zV.c)().fire(NN), "message" === NN.type) {
        if (XH++, NN.tr === Ue.Tc.ERROR && null !== oH) {
          var VN;
          const {
            text: nN,
            dropsCache: eN
          } = (0, Nn.q)((new TextDecoder).decode(NN.payload));
          NF ||= eN, (null === (VN = mH) || void 0 === VN ? void 0 : VN.conn) === NN.conn && (nF = nN)
        } else if (NN.tr === Qe.uc.ResumeComplete) {
          var uN;
          lH = NN.conn, NN.conn === QH && (QH = 0, kH = UH.has(NN.conn) ? 0 : NN.conn), null === (uN = IH) || void 0 === uN || uN.resume.onResumeComplete(NN.conn)
        }
        return
      }
      NN.phase === Ue.B.Left ? YH = NN.conn : NN.phase === Ue.B.Activated && (null === (nN = mH) || void 0 === nN ? void 0 : nN.conn) === NN.conn ? mH.activated = !0 : NN.phase === Ue.B.Resumed ? function(NN) {
        var nN, eN;
        xH = NN;
        const tN = IH;
        if (null === tN || 0 === tN.heldConn || (null === (nN = DK) || void 0 === nN ? void 0 : nN.conn) !== NN || !DK.resume || null === vH) return;
        console.info(`${Eu} the game resumed on conn ${NN}, waiting for its InitialInfo`);
        const ON = tN.heldConn;
        tN.heldConn = 0, DK.resume = !1, vH.conn = NN, (null === (eN = DH) || void 0 === eN ? void 0 : eN.conn) === ON && (DH = {
          conn: NN,
          info: DH.info
        }), En.e.apply({
          shopInfo: null,
          _shopVersion: Mn.b
        })
      }(NN.conn) : NN.phase === Ue.B.Held ? function(NN) {
        var nN;
        const eN = IH,
          tN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.pendingHold) && void 0 !== nN ? nN : null;
        if (null !== eN && null !== tN && tN.conn === NN) return eN.pendingHold = null, eN.heldConn = NN, xH = 0, console.warn(`${Eu} the core holds the game, reconnecting`), void eN.resume.onDropped(tN.token);
        if (NN === xH) {
          xH = 0;
          const nN = gK;
          null === nN || nN.isStopped || (console.info(`${Eu} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Vr(nN, "close", NN))
        }
      }(NN.conn) : NN.phase === Ue.B.Closed && (null === (eN = IH) || void 0 === eN || null === (tN = eN.pendingHold) || void 0 === tN ? void 0 : tN.conn) === NN.conn && (IH.heldConn === NN.conn ? function(NN) {
        const nN = NN.heldConn,
          eN = NN.dropCode;
        Nr(NN, "refused"), console.info(`${Eu} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          zf(nN, !1), Df(nN, eN, "", !0)
        }))
      }(IH) : IH.pendingHold = null), NN.phase !== Ue.B.Held && NN.phase !== Ue.B.Left && NN.phase !== Ue.B.Closed || (UH.add(NN.conn), NN.conn === kH && (kH = 0));
      const KN = Object.keys(Ue.B).find((nN => Ue.B[nN] === NN.phase)),
        HN = 0 === NN.code ? "" : ` (code ${NN.code})`;
      console.info(`${Eu} conn ${NN.conn}: ${null!==KN&&void 0!==KN?KN:NN.phase}${HN}, ${XH} raw messages so far`), (null === (ON = sH) || void 0 === ON ? void 0 : ON.conn) !== NN.conn || NN.phase !== Ue.B.Left && NN.phase !== Ue.B.Closed || gf(null), MH !== NN.conn || NN.phase !== Ue.B.Left && NN.phase !== Ue.B.Closed || (MH = null, null === sH && null === oH && pV.c.setGame(void 0));
      for (const fN of [...tF]) try {
        fN(NN.conn, NN.phase, NN.code)
      } catch (FN) {
        (0, le.i)(FN, `${Eu} a connection listener threw`)
      }
    }
    const yr = 9e4,
      Cr = 1e3;

    function Mr() {
      (0, aV.l)(), PF.forget(), null === sH && null === oH || (0, kt.g)(), queueMicrotask((() => {
        dr(), (0, Zt.flushCrashReports)(rn.b).then(rn.e, rn.e)
      }))
    }

    function Dr() {
      const NN = gK;
      null === NN || NN.isStopped || null === DK || hH || !NN.hasPendingCommands() || vr(NN, !1, "budget")
    }

    function pr(NN) {
      var nN;
      const eN = sH;
      NN.persisted || null === eN || (null === (nN = DK) || void 0 === nN ? void 0 : nN.conn) !== eN.conn || DK.left || eN.leave()
    }

    function vr(NN, nN, tN) {
      let ON = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const uN = hH;
      hH = !0;
      try {
        const KN = NN.rings.net.cursor >= eK;
        KN && "all" !== tN && !document.hidden && fd("backlog", `a shown tab's net-in is ${NN.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(NN, nN, tN, ON, VN, uN) {
          var KN, HN, FN, fN, rN;
          if (qF) return !1;
          const dN = performance.now();
          if (Xd(NN, Sr), qF || NN.isStopped) return !1;
          td() && KH("modelsIn");
          qf(), fH = performance.now();
          const LN = fH;
          YH = null, gH = !1, (0, lN.O)(), null === (KN = EK) || void 0 === KN || KN.beforeFrame(), WO(fH, NN), (0, lN.E)(fH, kr), TH = !0;
          const jN = nN && ed();
          let hN;
          try {
            hN = NN.frame(fH, jN, tN)
          } finally {
            TH = !1
          }
          if (!hN) return !1;
          const RN = NN.lastFrameKind;
          null === (HN = XF) || void 0 === HN || HN.frame(NN, RN, {
            enteredMs: dN,
            coreStartMs: LN,
            raf: VN,
            nested: uN,
            skippedAnimationFrames: RH
          }), uN || (RH = 0);
          BF.observe(null !== (FN = null === (fN = NN.lastHeader) || void 0 === fN ? void 0 : fN.chunksCancelled) && void 0 !== FN ? FN : 0);
          const XN = (0, Le.e)(RN);
          (function(NN) {
            null !== Xu && Xu.afterFrame(performance.now(), NN)
          })(XN), null === (rN = YF) || void 0 === rN || rN.frame(NN, fH), nN && (UF = XN);
          XN && ((0, Ke.e)(fH), CF.frame(fH), xF.end());
          if (null !== hF) try {
            hF.frameRan(NN, fH, performance.now(), RN)
          } catch (gN) {
            cr(gN)
          }
          "drawn" === RN && nd() && function() {
            for (const NN of [...lV]) NN()
          }();
          NN.forEachNetOut(Od);
          const YN = DK;
          null !== YH && (null === YN || void 0 === YN ? void 0 : YN.conn) === YH && Vd(YN, nn.i);
          Nd(NN), SF.watching && function(NN) {
            const nN = SF.frame(IF, NN.headerWord(Qe.F.LoadSteps));
            if (null === nN) return;
            setTimeout((() => {
              sH === nN && IF !== nN && (0, BN.t)()
            }), 0)
          }(NN);
          (function(NN) {
            const nN = 0 !== (NN.headerWord(Qe.F.LoadSteps) & Qe.S.JoinPreload);
            nN !== CH && (CH = nN, (0, Zt.setCrashAdPreload)(nN), (0, yt.O)())
          })(NN), nN && (! function(NN) {
            var nN, tN, ON, VN, uN;
            if (null === sH || !ed()) return;
            const KN = NN.headerWord(Qe.F.LoadSteps);
            null === yF || IF === sH && !yF.frame(fH, 0 !== (KN & Qe.V.TerrainDrawn)) || (yF = null);
            if (0 === (KN & Qe.S.PlayerBound)) return;
            const HN = NN.lastHeader,
              FN = !OF || 0 === (null === HN || void 0 === HN ? void 0 : HN.renderPending);
            !ZF && FN && (ZF = !0, performance.mark(NK));
            if (IF === sH) return;
            const fN = null !== (nN = null === HN || void 0 === HN ? void 0 : HN.firstView) && void 0 !== nN ? nN : Ue.Y.NotYet;
            if (OF && fN === Ue.Y.NotYet) return void(0, Et.q)();
            if (wF && (!0 !== (null === (tN = (0, xN.i)()) || void 0 === tN ? void 0 : tN.isSessionLive) || !FN)) return;
            var rN;
            IF = sH, xF.shown(), OF && null !== vH && (0, OV.e)(vH.game, null !== (rN = NN.firstViewTerrainCodes()) && void 0 !== rN ? rN : []);
            const dN = sH;
            if (setTimeout((() => {
                if (sH === dN) {
                  const NN = performance.now();
                  (0, Et.o)((() => {
                    sH === dN && (0, BN.r)(NN)
                  }))
                }
              }), 0), null === (ON = OH) || void 0 === ON || ON.playable(), function() {
                clearTimeout(MK), MK = setTimeout((() => {
                  sr() && Jd((NN => {
                    let {
                      prefetchWorldgenWorker: nN
                    } = NN;
                    nN()
                  }))
                }), rK)
              }(), Ze(dN, wd), wF) return;
            wF = !0, MF.done(), CF.shown(), performance.mark(nu.d), null === (VN = YF) || void 0 === VN || VN.view(), (0, uO.n)("render") && Promise.all([eN.e(101), eN.e(63)]).then((() => eN(6998))).then((NN => {
              let {
                renderDebugPlayable: nN
              } = NN;
              nN()
            }), (NN => {
              console.warn("The render debug topic didn't load", NN)
            }));
            const LN = Math.round(performance.now()),
              jN = NN.readViewQueuedPrograms();
            null !== jN && (0, BN.I)("wasm_view_links", LN, (0, TN.Eb)(jN));
            const hN = null === oF || null === sF ? 0 : Math.max(0, sF - oF),
              RN = null === oF ? null : Math.max(0, LN - oF),
              XN = OF ? NN.readFirstViewWait(hN, null !== RN && void 0 !== RN ? RN : 0) : null;
            null !== XN && (0, BN.G)(XN);
            let YN = null;
            if (OF && fN !== Ue.Y.Drawn) {
              const nN = fN === Ue.Y.HeldBackstop ? "held_draws" : "long",
                {
                  cause: eN
                } = zr(NN);
              if (console.warn(`${Eu} playable at ${LN} ms on the first view's ${nN} backstop, ${eN}: it wasn't drawn whole in time`), YN = {
                  backstop: nN,
                  cause: eN
                }, (0, BN.I)("wasm_view_backstop", LN, `${nN}:${eN}`), "long" === nN) {
                var gN, JN;
                const nN = null !== (gN = null === (JN = vH) || void 0 === JN ? void 0 : JN.game) && void 0 !== gN ? gN : "";
                yF = new Ut.e((() => {
                  const {
                    cause: eN,
                    census: tN
                  } = zr(NN);
                  (0, Zt.reportFirstViewNoTerrain)(nN, eN, tN, bK), (0, Qn.r)("noTerrain")
                }))
              }
            } else console.info(`${Eu} playable at ${LN} ms${OF?"":" (no renderer)"}`);
            null === (uN = XF) || void 0 === uN || uN.playable({
              at: LN,
              sinceBoundMs: RN,
              rendererBound: OF,
              shownBy: YN
            }), setTimeout(rF, 0), (0, qn.e)().catch((NN => {
              console.error(`${Eu} item sprites didn't load, so item particles show the missing texture`, NN)
            })), ZV.d.warm()
          }(NN), XN && null !== sH && 0 !== (NN.headerWord(Qe.F.LoadSteps) & Qe.V.MeshLanded) && (kF = sH), (0, bV.f)(null !== sH && kF === sH && IF !== sH), (0, bV.j)(null !== sH));
          (0, Vt.Y)(NN, {
            worldgen: vK,
            mesh: UK
          }),
          function(NN) {
            NN.forEachEvent(qO);
            for (const nN of zO) try {
              (0, xO.b)(nN)
            } catch (gN) {
              if ((0, le.f)(gN)) {
                NN.crashOn(Vt.n, gN);
                break
              }
              console.error(`${PO} an input action listener threw`, gN)
            }
            zO.length = 0
          }(NN), ON && (0, de.e)();
          return !NN.isStopped
        }(NN, nN, "all" === tN || KN, ON, "animationFrame" === VN && !uN, uN)
      } finally {
        hH = uN, uN || (dH = performance.now(), Xf())
      }
    }

    function Ir(NN) {
      console.error(`${Eu} a frame-start listener threw`, NN)
    }

    function Sr() {
      var NN, nN, eN, tN;
      null === (NN = WK) || void 0 === NN || NN.drain(LK, BK), null === (nN = nH) || void 0 === nN || nN.drain(LK), null === (eN = eH) || void 0 === eN || eN.drain(performance.now()), fF(LK), null === (tN = AK) || void 0 === tN || tN.drain()
    }

    function kr(NN) {
      console.error(`${Eu} a before-frame listener threw`, NN)
    }

    function Ur(NN) {
      var nN, eN;
      const tN = gK;
      if (null === tN) return;
      if (xr()) return void CF.shown();
      const ON = CF.end(NN, performance.now());
      if (null === ON) return;
      const {
        cause: VN,
        census: uN,
        loadSteps: KN
      } = zr(tN), HN = {
        cause: VN,
        bound: 0 !== (KN & Qe.S.PlayerBound),
        preload: 0 !== (KN & Qe.S.JoinPreload),
        startupLoaded: ed(),
        renderPending: null !== (nN = null === (eN = tN.lastHeader) || void 0 === eN ? void 0 : eN.renderPending) && void 0 !== nN ? nN : 0,
        wait: tN.readFirstViewWait(0, 0),
        canvasEmpty: null !== TF && (0, Qt.e)(TF.element, TF.canvas)
      };
      HN.bound && null === HN.wait && console.warn(`${Eu} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Zt.reportFirstViewUnshown)(vF, ON, HN, uN, bK), "hidden" !== NN && "pagehide" !== NN || (0, Zt.flushCrashReports)(rn.b)
    }

    function Qr() {
      document.hidden ? (lF = !0, Ur("hidden")) : CF.pageShown(performance.now())
    }

    function lr() {
      Ur(document.hidden ? "hidden" : "pagehide")
    }

    function xr() {
      var NN;
      return !0 === (null === (NN = gK) || void 0 === NN ? void 0 : NN.isStopped) || qF || (0, aV.b)()
    }

    function ar() {
      var NN, nN, eN;
      return null !== (NN = null !== (nN = null === (eN = vH) || void 0 === eN ? void 0 : eN.game) && void 0 !== nN ? nN : yH) && void 0 !== NN ? NN : ""
    }

    function Pr() {
      DF || (DF = !0, MF.start(performance.now(), document.hidden, sK && null !== gK ? "core_ready" : "boot") && (pF = !0, document.addEventListener("visibilitychange", mr), window.addEventListener("pagehide", Wr), EF && (HN.k.subscribe("leftPlayPage", (() => {
        Er("left")
      })), HN.k.subscribe("joinFailed", (() => {
        MF.done()
      }))), (0, Zt.warmCrashCounts)()))
    }

    function Er(NN) {
      var nN, eN;
      if (xr() || "left" !== NN && EF && !(0, Kt.f)(window.location.pathname)) return void MF.done();
      const tN = performance.now(),
        ON = MF.end(NN, tN);
      if (null === ON) return;
      const VN = null !== (nN = null === (eN = (0, rN.d)()) || void 0 === eN ? void 0 : eN.endedAt) && void 0 !== nN ? nN : null,
        uN = (0, rN.h)() ? "showing" : null !== VN && VN >= tN - ON.waitedMs ? "shown" : "none";
      (0, Zt.reportBootUnshown)(ar(), ON, {
        matchmaking: (0, Wn.e)(),
        pack: (0, jN.e)(),
        videoAd: uN
      }, bK), "hidden" !== NN && "pagehide" !== NN || (0, Zt.flushCrashReports)(rn.b)
    }

    function mr() {
      document.hidden ? Er("hidden") : MF.pageShown(performance.now())
    }

    function Wr() {
      Er(document.hidden ? "hidden" : "pagehide")
    }

    function zr(NN) {
      const nN = (0, xN.i)(),
        eN = (0, xN.s)(),
        tN = null === nN || null === eN ? null : eN.readDrawCensus(nN.api),
        ON = NN.headerWord(Qe.F.LoadSteps);
      return {
        cause: (0, Ut.l)(ON, tN),
        census: tN,
        loadSteps: ON
      }
    }
    const qr = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Ar(NN) {
      return Object.entries(qr).filter((nN => {
        let [eN] = nN;
        return 0 !== (NN & Qe.V[eN])
      })).map((NN => {
        let [, nN] = NN;
        return nN
      }))
    }

    function Nd(NN) {
      var nN;
      if (wF) return void
      function(NN) {
        var nN;
        const eN = !0 === (null === (nN = mH) || void 0 === nN ? void 0 : nN.activated) ? mH.join : null,
          tN = GF.take(NN.headerWord(Qe.F.LoadSteps), {
            activated: eN,
            joining: oH,
            joined: null !== sH
          });
        if (0 === tN) return;
        const ON = performance.now();
        for (const VN of Ar(tN))(0, BN.A)(VN, ON)
      }(NN);
      if (null === sF && ed() && (sF = performance.now()), null === sH || 0 === (NN.headerWord(Qe.F.LoadSteps) & Qe.S.PlayerBound) ? oF = null : oF ??= performance.now(), null === oH && null === sH) return;
      null === sF || cF || (cF = !0, (0, BN.I)("wasm_startup_loaded", sF));
      let eN = 0;
      null !== sH ? eN = -1 : !0 === (null === (nN = mH) || void 0 === nN ? void 0 : nN.activated) && (eN = ~Qe.V.TerrainDrawn);
      const tN = NN.headerWord(Qe.F.LoadSteps) & eN & ~bF;
      if (0 === tN) return;
      bF |= tN;
      const ON = performance.now();
      0 !== (tN & Qe.V.PlayerChunk) && (MF.done(), CF.playerChunk(ON, document.hidden), vF = ar(), (0, Zt.warmCrashCounts)());
      for (const VN of Ar(tN))(0, BN.I)(VN, ON)
    }

    function nd() {
      return OF && ed()
    }

    function ed() {
      return tH && td()
    }

    function td() {
      return null === WK || WK.startupDone
    }

    function Od(NN, nN) {
      const eN = DK;
      (null === eN || void 0 === eN ? void 0 : eN.conn) === NN ? Vd(eN, nN) : wH++
    }

    function Vd(NN, nN) {
      const {
        ws: eN
      } = NN;
      return eN.readyState === WebSocket.OPEN ? (eN.send(nN), !0) : eN.readyState === WebSocket.CONNECTING && NN.pendingBytes + nN.byteLength <= KK ? (NN.pending.push(nN.slice()), NN.pendingBytes += nN.byteLength, !0) : (wH++, !1)
    }

    function ud() {
      return null !== sH && nd()
    }

    function Kd() {
      var NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN;
      qF = !0, QF.stop(), xF.end(), (0, Bu.endLookDebugTake)(), Xu = null, Af(), (0, lN.K)().unlockPointer(), (0, lN.H)(null), null === (NN = mK) || void 0 === NN || NN(), mK = null, null === (nN = (0, xN.s)()) || void 0 === nN || nN.followCursorAim(null), (0, de.B)(), (0, xN.e)(), ZK.stop(), null === (eN = JF) || void 0 === eN || eN(), JF = null, null === (tN = iF) || void 0 === tN || tN(), iF = null, null === (ON = hF) || void 0 === ON || ON.stop(), hF = null, null === (VN = RF) || void 0 === VN || VN.stop(), RF = null, (0, mt.s)(null), null === (uN = pK) || void 0 === uN || uN(), pK = null, null === (KN = vK) || void 0 === KN || KN.stop(), vK = null, null === (HN = UK) || void 0 === HN || HN.stop(), UK = null, null !== (FN = iK) && void 0 !== FN && null !== (fN = FN.textures) && void 0 !== fN && fN.assets && (0, CV.m)(null), null === (rN = iK) || void 0 === rN || rN.stop(), iK = null, wK = null;
      const RN = QK;
      QK = null, RN && (RN.stop(), Rd(RN)), null === (dN = nH) || void 0 === dN || dN.dispose(), nH = null, null === (LN = eH) || void 0 === LN || LN.dispose(), eH = null, WK = null, null === (BN = qK) || void 0 === BN || BN(), qK = null, null === (jN = PK) || void 0 === jN || jN(), PK = null, null !== jH && (clearTimeout(jH), jH = null), null === (TN = EK) || void 0 === TN || TN.stop(), EK = null, Bf(), pV.c.release(), af();
      const XN = AK;
      AK = null;
      try {
        null === XN || void 0 === XN || XN.dispose()
      } catch (YN) {
        console.warn(`${Eu} the sky's images didn't release`, YN)
      }(0, GV.g)(null), null === (hN = XK) || void 0 === hN || hN.pagePreviews().endSession(null === (0, pn.m)())
    }

    function Hd(NN, nN) {
      var eN, tN;
      const ON = null !== (eN = null === (tN = QK) || void 0 === tN ? void 0 : tN.details()) && void 0 !== eN ? eN : {},
        VN = NN.site === Wu || NN.site === zu || NN.site === Zt.RENDER_RELOAD_SITE || NN.site === qu ? NN.error instanceof WebAssembly.RuntimeError || NN.error instanceof qe.e : !(0, et.q)(NN.error) && (0, Vt.S)(NN);
      VN && NN.error instanceof Error && (0, pn.O)(NN.error);
      const uN = VN || NN.site === Vt.F ? (0, Zt.readTrap)(NN.error) : null,
        KN = null !== uN && (0, ae.f)(uN.kind, uN.refusedBytes) ? uN.refusedBytes : 0,
        HN = (0, gt.m)(),
        FN = null === lK ? (0, JV.n)(function() {
          try {
            return (0, pn.p)().buffer.byteLength
          } catch {
            return 0
          }
        }(), KN, HN) : lK.ceilingMayRefuse(KN, HN),
        fN = KN > 0 && !FN && Br() && !(0, aV.b)() ? (0, gt.n)() : void 0;
      var rN;
      if (Kd(), (0, aV.b)()) return PF.releaseNow(), console.warn(`${Eu} the session stopped at ${NN.site} as the page reloads`, NN.error), void((0, et.q)(NN.error) || (null === (rN = NN.header) || void 0 === rN ? void 0 : rN.lastError) === Ue.H.CoreBusy || (0, Zt.reportStoppedCore)(NN, nN, uN, {
        memoryDetails: ON,
        memoryStep: fN
      }));
      (0, Zt.showCrash)(NN, nN, uN, {
        memoryDetails: ON,
        memoryStep: fN
      })
    }

    function Fd(NN) {
      var nN, eN;
      let {
        text: tN,
        reload: ON,
        stillBlocked: VN
      } = NN;
      if (zF) return;
      zF = !0, MF.done(), (0, yt.Y)(), null === (nN = qH) || void 0 === nN || nN.abort(), qH = null, pV.c.release();
      const uN = EF ? null !== (eN = tN.cancel) && void 0 !== eN ? eN : "general:back" : null;
      !async function(NN, nN, eN) {
        let tN = NN;
        for (; await sn(tN) && nN;) {
          if (null === eN || he(!1) || he(!0)) return void(0, rn.e)();
          tN = eN
        }
        EF && (0, rn.c)("/")
      }({
        ...tN,
        cancel: uN
      }, ON, null === VN ? null : {
        ...VN,
        cancel: uN
      })
    }

    function fd(NN, nN) {
      const eN = performance.now();
      return !(eN - JH[NN] < HK) && (JH[NN] = eN, console.warn(`${Eu} ${nN}`), !0)
    }

    function rd(NN) {
      const {
        input: nN,
        net: eN,
        worker: tN
      } = NN.rings, ON = NN.optionsDropped, VN = nN.dropped + ON + eN.dropped + tN.dropped + wH;
      VN !== iH && fd("dropped", `${VN} records dropped so far (input ${nN.dropped}, options ${ON}, net ${eN.dropped}, worker ${tN.dropped}, net-out ${wH})`) && (iH = VN)
    }

    function dd() {
      var NN, nN;
      const eN = (0, ot.f)();
      if (null === eN) return null;
      const tN = (0, St.w)(eN);
      return {
        ...tN,
        horizontal: Math.min(tN.horizontal, null !== (NN = null === (nN = QK) || void 0 === nN ? void 0 : nN.shedDistanceInUse()) && void 0 !== NN ? NN : 1 / 0)
      }
    }
    const Ld = new WeakSet;

    function Bd(NN) {
      var nN, eN;
      return {
        samples: OF ? jF : null,
        sunShadows: NN,
        renderDistance: null !== (nN = null === (eN = dd()) || void 0 === eN ? void 0 : eN.horizontal) && void 0 !== nN ? nN : null
      }
    }

    function jd(NN) {
      yH = NN, (0, yt.O)()
    }

    function Td() {
      var NN, nN, eN;
      const tN = dd();
      return {
        ...null === (NN = QK) || void 0 === NN ? void 0 : NN.pageKillSnapshot(),
        renderDistance: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.horizontal) && void 0 !== nN ? nN : null,
        renderDistanceVertical: null !== (eN = null === tN || void 0 === tN ? void 0 : tN.vertical) && void 0 !== eN ? eN : null,
        chunkCap: xK,
        budgetBasis: aK,
        renderBackend: (0, aV.A)(),
        adPreload: CH,
        ...(0, Ct.e)(yH)
      }
    }

    function hd() {
      var NN, nN, eN, tN;
      if (null === QK) return {};
      const ON = null !== (NN = null === (nN = TF) || void 0 === nN ? void 0 : nN.canvas) && void 0 !== NN ? NN : null;
      return {
        ...QK.pageKillSnapshot(),
        renderBackend: (0, aV.A)(),
        canvasW: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.width) && void 0 !== eN ? eN : null,
        canvasH: null !== (tN = null === ON || void 0 === ON ? void 0 : ON.height) && void 0 !== tN ? tN : null,
        canvasMP: null === ON ? null : Math.round(ON.width * ON.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === ON ? null : jF
      }
    }

    function Rd(NN) {
      var nN;
      console.info(`${Eu} wasm memory at the session's end`, NN.details());
      const {
        wasmMainMiB: eN,
        wasmWorkersMiB: tN,
        peakStoredChunks: ON
      } = NN.pageKillSnapshot(), VN = navigator.deviceMemory;
      (0, Xe.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: eN,
        wasmWorkersMiB: tN,
        peakStoredChunks: ON
      }, {
        client: "wasm",
        renderBackend: null !== (nN = (0, aV.A)()) && void 0 !== nN ? nN : "none",
        os: (0, Mt.getOperatingSystem)(),
        deviceMemory: String(null !== VN && void 0 !== VN ? VN : "unreported")
      })
    }

    function Xd(NN, nN) {
      if (!NN.isStopped) try {
        nN()
      } catch (eN) {
        NN.crash(Vt.J, eN)
      }
    }

    function Yd() {
      return IK ??= eN.e(93).then((() => eN(58853))).catch((NN => {
        throw IK = null, NN
      })), IK
    }
    async function gd() {
      const {
        createWorldgenWorker: NN,
        worldgenWorkerReady: nN
      } = await Yd();
      return await nN(), NN
    }

    function Jd(NN) {
      var nN;
      null === (nN = IK) || void 0 === nN || nN.then(NN, (() => {}))
    }
    const wd = {
      joined: () => sH,
      halted: () => qF
    };

    function Zd() {
      return performance.now() - Math.max(dH, LH) >= FK
    }

    function bd(NN) {
      const nN = document.hidden || BH ? "all" : "budget";
      BH = !0;
      const eN = vr(NN, !1, nN);
      var tN;
      eN && (rd(NN), null === (tN = QK) || void 0 === tN || tN.afterFrame());
      return eN
    }

    function Gd(NN) {
      NN.isStopped || 0 === NN.rings.net.cursor || Zd() && !bd(NN) || NN.rings.net.cursor > 0 && performance.now() - LH >= FK / 2 && function(NN) {
        jH ??= setTimeout((() => {
          jH = null, Gd(NN)
        }), FK)
      }(NN)
    }

    function sd(NN, nN) {
      return async function(NN, nN, eN) {
        let {
          stop: tN,
          stillWanted: ON,
          beforeReload: VN
        } = eN;
        const uN = await (0, tV.j)(NN, {
          stillWanted: ON,
          beforeReload: async () => {
            tN(), await Promise.all([(0, Zt.flushCrashReports)(rn.b), null === VN || void 0 === VN ? void 0 : VN()])
          },
          reload: rn.e
        });
        return uN || nN(), uN
      }(NN, nN, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Kd
      })
    }
    let cd = !1;

    function od() {
      return cd = !0, async function(NN, nN, tN) {
        const {
          gamePackSource: ON
        } = await eN.e(140).then((() => eN(45617)));
        await wr.packStep(NN, ((eN, VN) => eN.packForGame(NN, ON(nN), VN, tN)), tN)
      }(...arguments)
    }

    function yd(NN) {
      ! function(NN, nN) {
        NN((NN => {
          null === NN || void 0 === NN || NN.subscribe((NN => {
            let {
              pack: eN,
              gameSource: tN
            } = NN;
            nN(null === tN || null === eN ? null : {
              pack: eN,
              source: "" === tN ? null : tN
            })
          }))
        }))
      }(gr, NN)
    }
    let Cd = !1,
      Md = null,
      Dd = !1,
      pd = !1;

    function vd() {
      var NN;
      Cd || (Cd = !0, bn = (NN, nN) => (0, Tn.x)(hn.f.get().getCurrentLanguageCode(), NN, nN), Vf("play", Fn), (0, dN.n)(new zd), KN.gameBridge.attach(AN), ld().catch((() => {})), (0, xN.v)((NN => {
        Yn(NN.setTextHost)
      })), NN = kd, AH.add(NN), function(NN) {
        for (const nN of VH) NN(nN);
        uH.add(NN)
      }((NN => {
        Sd(Id[NN])
      })))
    }
    const Id = {
      booted: VN.n.INITIALISE_NOA,
      texturesIn: VN.n.REGISTRATION,
      modelsIn: VN.n.SETUP_LIFEFORMS
    };

    function Sd(NN) {
      HN.k.dr("matchmakeAndPlayStepCompleted", {
        step: NN,
        totalSubSteps: 1
      })
    }

    function kd(NN) {
      if (!Dd) return;
      const {
        gameNameWithVariation: nN,
        lobbyName: eN
      } = (0, dN.b)();
      if (NN.code === tN.b.serverUpdating.code && !(0, dN.f)()) return (new zd).leaveLive(), void Qd(nN, eN);
      IN.d.leftGame(nN, NN.code), HN.k.dr("unwantedLeftGame", {
        reason: Ud(NN),
        requiresRefresh: NN.requiresRefresh,
        canReconnect: null !== NN.reconnect,
        automaticallyReconnect: NN.reconnecting,
        canPlayAgain: NN.canPlayAgain,
        gameNameWithVariation: nN,
        lobbyName: eN,
        leaveCode: NN.code
      }), (new zd).leaveLive()
    }

    function Ud(NN) {
      return null !== NN.reasonKey ? {
        translationKey: NN.reasonKey
      } : "gameOrPluginKick" === NN.name ? (0, cn.e)(NN.reason) : `You have disconnected from the server.\n${NN.reason}`
    }

    function Qd(NN, nN) {
      var tN;
      tN = (0, FN.x)(NN, nN), Promise.resolve().then((() => eN(1875))).then((NN => {
        let {
          navigatePreserveSearch: nN
        } = NN;
        nN(tN)
      })).catch((NN => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", NN), (0, rn.c)(tN)
      }))
    }

    function ld() {
      return Md ??= Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(120), eN.e(346), eN.e(347), eN.e(116), eN.e(232), eN.e(282), eN.e(264), eN.e(60)]).then((() => eN(45579))).then((NN => {
        try {
          NN.attachPlayGameSources()
        } catch (nN) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", nN),
            function(NN) {
              oK.then((nN => {
                null === nN || nN.isStopped || qF ? console.warn(`${Eu} the play sources threw as they attached, after the client stopped`, NN) : Hd({
                  site: qu,
                  error: NN,
                  header: null
                }, bK)
              }))
            }(nN), nN
        }
      }), (NN => {
        throw Md = null, new xN.d(NN)
      })), Md
    }
    async function xd(NN, nN) {
      vd(), cd = !0, Dd = !0;
      let eN = {
          place: NN.place,
          matchedAt: NN.matchedAt
        },
        uN = NN.place.gameNameWithVariation;
      const KN = (0, rN.h)();
      let HN = null;
      const FN = await Ff({
        matchmake: async () => {
          let nN = eN;
          if (eN = null, null === nN) {
            const eN = await NN.rematch();
            if (eN.isError()) throw HN = eN.asError().forward(), new Error(eN.asError().message);
            nN = {
              place: eN.getValue(),
              matchedAt: performance.now()
            }
          }
          uN = nN.place.gameNameWithVariation, await (0, jN.f)();
          return {
            target: await (0, tn.d)(NN.userContext, nN.place, Jr(), KN),
            matchedAt: nN.matchedAt,
            freshMs: tn.c
          }
        },
        pageReady: ld,
        onFailure: (NN, nN) => {
          null === HN && function(NN, nN) {
            MF.done(), (0, Zt.reportPageJoinFailure)(NN, bK, nN)
          }(NN, {
            sinceJoinStartMs: nN,
            game: uN
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => NN.userContext.invalidateTrafficCode(),
        signal: nN
      });
      switch (FN.kind) {
        case "joined":
          if (KN) {
            setTimeout((() => {
              MN.ready()
            }), 0);
            const {
              game: NN
            } = FN;
            (0, rN.q)((() => {
              NN.endJoinAd() && ((0, BN.w)(), MN.adEnded())
            }))
          }
          return pd || (pd = !0, (0, pN.d)()), Dd ? (Sd(VN.n.CONNECT_TO_GAME_SERVER), Sd(VN.n.SHADER_PACK), function() {
            var NN, nN;
            return null !== (NN = null === (nN = OH) || void 0 === nN ? void 0 : nN.runsInJoinedGame()) && void 0 !== NN && NN
          }() && (0, DN.reportShaderPackSession)(NN.userContext, uN).catch((NN => {
            console.error("Failed to report the shader pack session", NN)
          })), function() {
            const NN = function() {
              var NN, nN;
              return null !== (NN = null === (nN = OH) || void 0 === nN ? void 0 : nN.couldntRunInJoinedGame()) && void 0 !== NN ? NN : null
            }();
            null !== NN && (0, DN.reportShaderPackCouldntRun)(NN)
          }(), ON.c.value(void 0)) : Wd("The server ended the game as it joined");
        case "failed":
          if (!FN.reloading) {
            if (null !== HN) return HN;
            if ((FN.error instanceof nn.l || FN.error instanceof nn.b) && FN.error.code === tN.b.serverUpdating.code) {
              if (nN.aborted) return Wd("Left the game while it loaded");
              const {
                gameNameWithVariation: NN,
                lobbyName: eN
              } = (0, dN.b)();
              return Qd(NN, eN), Wd("The server is updating")
            }
            return FN.error instanceof fn.e ? ON.c.errorWithCode(FN.error.messageKey, VN.n.SHADER_PACK, {
              severity: "medium"
            }) : ON.c.errorWithCode(function(NN) {
              if (NN instanceof nn.v || NN instanceof UN.f) return NN.message;
              if (Pd(NN)) return (0, Nn.m)(NN.code, NN.serverText);
              return Nn.e
            }(FN.error), VN.n.CONNECT_TO_GAME_SERVER, {
              error: Ed(FN.error) ? FN.error : void 0,
              severity: md(FN.error),
              gameServerUnreachable: (0, en.d)(FN.error),
              joinFailure: (0, en.f)(FN.error),
              rematch: (0, SN.d)(FN.error),
              gameRefused: (0, kN.c)(FN.error)
            })
          }
          return Wd("Reloading into the new build");
        case "stopped":
          return Wd("The game client stopped, and shows why");
        case "HV":
          return Wd("Left the game while it loaded")
      }
    }

    function Pd(NN) {
      return NN instanceof nn.l || NN instanceof nn.b && "attach" !== NN.stage
    }

    function Ed(NN) {
      return !(NN instanceof nn.v) && !Pd(NN) && void 0 === (0, en.d)(NN)
    }

    function md(NN) {
      return Pd(NN) ? NN instanceof nn.b && (0, Nn.i)(NN.code).requiresRefresh ? "medium" : "low" : Ed(NN) || NN instanceof nn.v ? "medium" : "low"
    }

    function Wd(NN) {
      return ON.c.errorWithCode(NN, VN.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        HV: !0
      })
    }
    class zd {
      leave(NN) {
        if ((0, QN.c)()) {
          var nN, eN;
          if ((0, uN.b)()) return;
          (0, LN.c)(!0 === (null === (nN = (0, QN.h)()) || void 0 === nN || null === (eN = nN.currentViewer) || void 0 === eN ? void 0 : eN.unsavedChanges), NN)
        } else this.leaveLive()
      }
      leaveLive() {
        var NN;
        cd && (null === (NN = Jr()) || void 0 === NN || NN.endGamePack());
        if (!Dd) return;
        Dd = !1, (0, vN.i)();
        try {
          var nN;
          null === (nN = (0, xN.s)()) || void 0 === nN || nN.clearWasmCameraScreen()
        } catch (tN) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", tN)
        }
        const {
          gameNameWithVariation: eN
        } = (0, dN.b)();
        try {
          Zf()
        } finally {
          (0, dN.q)({
            websocketUrl: null
          }), HN.k.dr("leaveGame", {
            gameNameWithVariation: eN
          }), (0, fN.O)()
        }
      }
      isReplay() {
        return (0, QN.c)()
      }
    }
  },
  45513: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => tN,
      f: () => KN,
      g: () => uN
    });
    const tN = 12e4,
      ON = 3e4,
      VN = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: NN => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", NN), () => {
          document.removeEventListener("visibilitychange", NN)
        })
      };

    function uN(NN) {
      return `it sent no start within ${Math.round(NN)} ms`
    }
    class KN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VN;
        this.timeoutMs = NN, this.onTimeout = nN, this.now = eN, this.visibility = tN, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tN.listen((() => {
          this.onVisibility()
        })), tN.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const NN = this.step;
        return null === NN ? 0 : Math.min(this.now() - NN.at, NN.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const NN = this.timeoutMs - this.counted;
        if (NN <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const nN = Math.min(NN, 5e3);
        this.step = {
          at: this.now(),
          ms: nN
        }, this.arm(nN, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(NN, nN) {
        this.timer = setTimeout((() => {
          this.timer = null, nN()
        }), NN)
      }
    }
  },
  44203: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    var tN = eN(448),
      ON = eN(757);
    const VN = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      uN = new Set(["creativeFlat", "skyGrid"]);

    function KN(NN) {
      const nN = (0, tN.sc)(NN);
      return "greenville" === nN ? !(0, tN.mc)(NN) : "classic" !== nN ? VN.has(nN) : !(0, ON.k)(NN) && !uN.has((0, tN.mc)(NN))
    }
  },
  41922: (NN, nN, eN) => {
    function tN(NN) {
      return "string" !== typeof NN || 2 !== NN.length && ":" !== NN[2] ? null : NN[0] + NN[1]
    }
    eN.d(nN, {
      A: () => cN,
      C: () => GN,
      G: () => HN,
      I: () => XN,
      M: () => hN,
      b: () => RN,
      e: () => sN,
      i: () => bN,
      j: () => oN,
      n: () => CN,
      r: () => KN,
      u: () => uN,
      y: () => VN
    });
    const ON = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function VN(NN) {
      if (function(NN) {
          for (let nN = 0; nN < ON.length; nN++)
            if (NN === ON[nN]) return !0;
          return !1
        }(NN)) return !1;
      const nN = tN(NN);
      return "op" === nN || "ep" === nN || "wi" === nN || "pp" === nN || "fp:call" === NN || "fp:t" === NN
    }

    function uN(NN) {
      return "fp" === tN(NN) && !VN(NN)
    }

    function KN(NN) {
      if ("string" !== typeof NN) return !1;
      return "o" === NN[0] && "p" === NN[1] && (2 === NN.length || ":" === NN[2]) || "fp:call" === NN || "2" === NN || "t" === NN || "a" === NN
    }

    function HN(NN, nN) {
      return `~${function(NN){return NN.length<2?NN:":"===NN[1]?NN[0]:NN[0]+NN[1]}(nN)}~${NN}`
    }
    const FN = 200;

    function fN(NN) {
      let nN = NN.length - 1;
      for (let eN = 0; eN < 2; eN++) {
        const eN = nN;
        for (; nN >= 0 && NN[nN] >= "0" && NN[nN] <= "9";) nN--;
        if (nN < 0 || nN === eN || ":" !== NN[nN]) return -1;
        nN--
      }
      return nN + 1
    }

    function rN(NN) {
      return "unknown" === NN || fN(NN) >= 0
    }

    function dN(NN, nN) {
      return NN[nN] >= "\ud800" && NN[nN] <= "\udbff" && nN + 1 < NN.length && NN[nN + 1] >= "\udc00" && NN[nN + 1] <= "\udfff" ? 2 : 1
    }

    function LN(NN, nN, eN) {
      return 2 === eN ? 4 : NN[nN] <= "\x7f" ? 1 : NN[nN] <= "\u07ff" ? 2 : 3
    }

    function BN(NN, nN, eN) {
      let tN = 0;
      for (; tN < nN;) {
        const nN = dN(NN, tN),
          ON = LN(NN, tN, nN);
        if (ON > eN) break;
        eN -= ON, tN += nN
      }
      return tN
    }

    function jN(NN, nN) {
      let eN = nN + 8;
      if (nN < NN.length && "-" === NN[nN]) eN = nN + 1;
      else
        for (let tN = nN; tN < eN; tN++)
          if (tN >= NN.length || !(NN[tN] >= "0" && NN[tN] <= "9" || NN[tN] >= "a" && NN[tN] <= "f")) return -1;
      return eN < NN.length && " " === NN[eN] ? eN + 1 : -1
    }

    function TN(NN, nN) {
      const eN = jN(NN, nN),
        tN = eN < 0 ? -1 : jN(NN, eN);
      return tN < 0 ? null : {
        script: eN,
        where: tN
      }
    }

    function hN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof NN) return "t";
      const eN = TN(NN, 0);
      if (null === eN || NN.length - eN.where > FN) return "t";
      let tN = "";
      for (let FN = eN.where; FN < NN.length; FN++) tN += NN[FN];
      if (!rN(tN)) return "t";
      let ON = 2;
      for (let FN = 0; FN < NN.length;) {
        const nN = dN(NN, FN);
        ON += LN(NN, FN, nN), FN += nN
      }
      if (ON <= nN) return `t ${NN}`;
      const VN = fN(NN),
        uN = nN - 2 - (NN.length - VN);
      if (uN < eN.where) return "t";
      const KN = BN(NN, VN, uN);
      let HN = "t ";
      for (let FN = 0; FN < KN; FN++) HN += NN[FN];
      for (let FN = VN; FN < NN.length; FN++) HN += NN[FN];
      return HN
    }
    const RN = 62;

    function XN(NN) {
      let nN = "so:";
      const eN = BN(NN, NN.length, RN - nN.length);
      for (let tN = 0; tN < eN; tN++) nN += NN[tN];
      return nN
    }
    const YN = "BABYLON ",
      gN = "DECODE ",
      JN = "BABYLON@ ",
      iN = "BABYLON~ ",
      wN = "BABYLON~@ ",
      ZN = "BABYLON+ ";

    function bN(NN) {
      return XN(YN + NN)
    }

    function GN(NN) {
      return XN(iN + NN)
    }

    function sN(NN, nN) {
      return XN(JN + NN + " " + nN)
    }

    function cN(NN, nN) {
      return XN(wN + NN + " " + nN)
    }

    function oN(NN) {
      return XN(gN + NN)
    }
    const yN = ["1", "2+", "10+", "100+", "1000+"];

    function CN(NN, nN) {
      return XN(ZN + NN + " " + function(NN) {
        return yN[NN >= 1e3 ? 4 : NN >= 100 ? 3 : NN >= 10 ? 2 : NN >= 2 ? 1 : 0]
      }(nN))
    }
  },
  45453: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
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
  43044: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(3143);
    const ON = ["none", "idle", "now"];

    function VN() {
      const NN = () => (0, tN.x)();
      return {
        memoryBytes: () => (0, tN.p)().buffer.byteLength,
        reserveUpFront: nN => NN().Pr(nN),
        reserveAhead: nN => NN().Or(nN),
        setCeiling: nN => {
          NN().Er(nN)
        },
        lowWater: () => ON[NN().xf()] ?? "none",
        stats: () => function(NN) {
          const nN = new Uint32Array((0, tN.p)().buffer, NN, 17),
            eN = NN => nN[NN] ?? 0,
            ON = NN => ({
              upFront: eN(NN),
              ahead: eN(NN + 1),
              onDemandInFrame: eN(NN + 2),
              onDemand: eN(NN + 3)
            });
          return {
            memoryBytes: eN(0),
            initialBytes: eN(1),
            liveBytes: eN(2),
            peakLiveBytes: eN(3),
            headroomBytes: eN(4),
            unusedBytes: eN(5),
            ceilingBytes: eN(6),
            reservesRefused: eN(7),
            grows: ON(8),
            grownBytes: ON(12),
            allocationsRefused: eN(16)
          }
        }(NN().mr()),
        takeBallast: () => NN().Wr(),
        takePressure: () => NN().zr()
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);