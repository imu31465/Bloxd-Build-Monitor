export const id = 85;
export const ids = [85];
export const modules = {
  44228: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      f: () => Rt
    });
    const Lt = "The world isn't loaded, so no blocks can be seen.",
      Rt = "The world isn't loaded, so nothing in it can be seen."
  },
  41127: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      d: () => bt,
      g: () => Tt,
      i: () => kt,
      j: () => et,
      n: () => Gt
    });
    var Lt = ht(64),
      Rt = ht(886);
    const At = {
      frame: tt => {
        const pt = requestAnimationFrame((() => {
          tt()
        }));
        return () => {
          cancelAnimationFrame(pt)
        }
      },
      afterFrame: tt => {
        const pt = setTimeout(tt, 0);
        return () => {
          clearTimeout(pt)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt.e,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = tt, this.page = pt, this.onHiddenMount = ht, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
      }
      request(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (tt(), () => {}) : (pt ? this.waiting.unshift(tt) : this.waiting.push(tt), this.schedule(), () => {
          const pt = this.waiting.indexOf(tt);
          pt >= 0 && (this.waiting.splice(pt, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.mountWhile((() => !0))
      }
      finish(tt) {
        const pt = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? tt() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(pt))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? pt() : this.page.afterFrame(pt)
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const pt = performance.now();
        for (; this.waiting.length > 0 && tt() && (this.mountNext(), !(performance.now() - pt >= 30)););
      }
      mountWhile(tt) {
        for (; this.waiting.length > 0 && tt();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((tt => {
          this.cancelIdle = null, this.mountForTask((() => tt.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const tt = this.waiting.shift(),
          pt = !this.shown,
          ht = performance.now();
        try {
          tt()
        } finally {
          pt && this.onHiddenMount(performance.now() - ht), this.settle()
        }
      }
      settle() {
        0 === this.waiting.length && this.stop()
      }
      stop() {
        var tt, pt, ht;
        null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null, null === (pt = this.cancelFrame) || void 0 === pt || pt.call(this), this.cancelFrame = null, null === (ht = this.cancelAfterFrame) || void 0 === ht || ht.call(this), this.cancelAfterFrame = null
      }
    }
    let Ut = null;

    function Gt(tt) {
      return Ut = tt, () => {
        Ut === tt && (Ut = null)
      }
    }

    function et() {
      var tt;
      null === (tt = Ut) || void 0 === tt || tt.hurry()
    }

    function kt(tt) {
      null !== Ut ? Ut.finish(tt) : tt()
    }
    const mt = (0, Lt.createContext)(null);

    function Tt(tt) {
      let {
        children: pt,
        first: ht = !1
      } = tt;
      const Rt = (0, Lt.useContext)(mt),
        [At, bt] = (0, Lt.useState)(null === Rt);
      return (0, Lt.useEffect)((() => {
        if (!At && null !== Rt) return Rt.request((() => {
          bt(!0)
        }), ht)
      }), [ht, At, Rt]), At ? (0, Lt.createElement)(Lt.Fragment, null, pt) : null
    }
  },
  6957: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt
    });
    var Lt = ht(22),
      Rt = ht(26),
      At = ht(1516),
      bt = ht(2792);
    const Ut = 3e4,
      Gt = 1e3;

    function et() {
      return "visible" === document.visibilityState && "inGame" === Lt.b.get("gameState") && (0, At.A)()
    }

    function kt(tt, pt) {
      (0, bt.q)() || function(tt, pt, ht) {
        let Lt = 0;
        const Rt = setInterval((() => {
          pt() && (Lt += Gt, Lt >= tt && (clearInterval(Rt), ht()))
        }), Gt)
      }(Ut, et, (() => {
        pt().then((() => {
          tt(`saved for the player after ${Ut/1e3} s of play`), (0, bt.B)(), Rt.m.bm("chat", {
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
  11446: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
    }

    function Rt(tt) {
      return tt.toFixed(1)
    }
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    })
  },
  42152: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      f: () => kt,
      g: () => It,
      h: () => ot,
      j: () => qt
    });
    var Lt = ht(6957),
      Rt = ht(11446),
      At = ht(2792);
    const bt = 20,
      Ut = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function Gt(tt) {
      return [...tt].sort(((tt, pt) => tt - pt))
    }
    const et = [];

    function kt(tt, pt, ht) {
      return `${tt},${pt},${ht}`
    }
    class mt {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(tt, pt) {
        var ht;
        const Lt = null !== (ht = this.pending.get(tt)) && void 0 !== ht ? ht : [];
        Lt.push({
          editAt: pt,
          meshJobId: 0
        }), this.pending.set(tt, Lt)
      }
      frame(tt) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, tt - this.lastFrameAt)), this.lastFrameAt = tt, this.frames++, tt - this.windowStart >= 1e3 && this.summarise(tt)
      }
      sent(tt, pt, ht, Lt, Rt, At, bt) {
        this.jobs.set(pt, {
          sentAt: bt,
          receivedAt: 0,
          ahead: ht,
          inFlight: Lt,
          capacity: Rt,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, ht), this.maxCapacity = Math.max(this.maxCapacity, Rt);
        for (const Gt of null !== (Ut = this.pending.get(tt)) && void 0 !== Ut ? Ut : []) {
          var Ut;
          At.includes(Gt.meshJobId) || (Gt.meshJobId = pt)
        }
      }
      received(tt, pt, ht) {
        const Lt = this.jobs.get(tt);
        void 0 !== Lt && (this.roundTrips.push(ht - Lt.sentAt), Lt.receivedAt = ht, Lt.jobMs = pt)
      }
      failed(tt) {
        this.jobs.delete(tt)
      }
      reassign(tt, pt, ht) {
        this.jobs.delete(pt);
        for (const Rt of null !== (Lt = this.pending.get(tt)) && void 0 !== Lt ? Lt : []) {
          var Lt;
          Rt.meshJobId === pt && (Rt.meshJobId = ht)
        }
      }
      applied(tt, pt, ht) {
        const Lt = this.jobs.get(pt);
        this.jobs.delete(pt), void 0 !== Lt && this.show(tt, Lt, ht, (tt => tt.meshJobId === pt))
      }
      emptied(tt, pt) {
        const ht = {
          sentAt: pt,
          receivedAt: pt,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(tt, ht, pt, (() => !0))
      }
      show(tt, pt, ht, Lt) {
        const Rt = this.pending.get(tt);
        if (!Rt) return;
        const At = Rt.filter((Rt => !Lt(Rt) || (this.record(tt, Rt.editAt, pt, ht), !1)));
        At.length > 0 ? this.pending.set(tt, At) : this.pending.delete(tt)
      }
      Km(tt) {
        this.reported += tt, this === Ot && this.reported >= bt && null !== rt && (rt(), rt = null)
      }
      record(tt, pt, ht, Lt) {
        const Rt = {
          totalMs: Lt - pt,
          slotMs: ht.sentAt - pt,
          workerMs: ht.receivedAt - ht.sentAt,
          applyMs: Lt - ht.receivedAt,
          ahead: ht.ahead,
          inFlight: ht.inFlight,
          capacity: ht.capacity,
          jobMs: ht.jobMs
        };
        if (this.edits[this.nextEdit] = Rt, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Rt.totalMs), this.Km(1), Rt.totalMs < 100 || ++this.outliers > 5) return;
        const bt = tt => Math.round(tt);
        (0, At.j)("remesh", `slow edit (${tt}) shown in ${bt(Rt.totalMs)} ms: slot ${bt(Rt.slotMs)}, worker ${bt(Rt.workerMs)} (${Rt.ahead} ahead, ${Rt.inFlight}/${Rt.capacity} in flight; job ${bt(Rt.jobMs)}), apply ${bt(Rt.applyMs)}`)
      }
      summarise(tt) {
        const pt = (tt - this.windowStart) / 1e3;
        for (const [ht, Lt] of this.pending) {
          const pt = Lt.filter((pt => tt - pt.editAt <= 1e4));
          this.gaveUp += Lt.length - pt.length, this.Km(Lt.length - pt.length), pt.length > 0 ? this.pending.set(ht, pt) : this.pending.delete(ht)
        }
        for (const [ht, Lt] of this.jobs) tt - Lt.sentAt > (Lt.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(ht);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const tt = Gt(this.roundTrips),
            ht = Gt(this.windowEdits),
            Lt = Math.max(0, this.outliers - 5);
          (0, At.j)("remesh", `${Math.round(this.frames/pt)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Rt.e)(tt,.5))} max ${Math.round((0,Rt.e)(tt,1))} ms | ${ht.length} edits shown, p50 ${Math.round((0,Rt.e)(ht,.5))} max ${Math.round((0,Rt.e)(ht,1))} ms${Lt>0?`, ${Lt} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = tt, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const tt = Ut.map((tt => {
          const pt = Gt(this.edits.map((pt => pt[tt])));
          return `${tt}: p50 ${Math.round((0,Rt.e)(pt,.5))} p90 ${Math.round((0,Rt.e)(pt,.9))} max ${Math.round((0,Rt.e)(pt,1))}`
        }));
        return [`${this.edits.length} edits`, ...tt].join("\n")
      }
      dump() {
        const tt = this.edits.map((tt => Ut.map((pt => Math.round(10 * tt[pt]) / 10)).join(",")));
        return [this.stats(), Ut.join(","), ...tt].join("\n")
      }
    }
    class Tt {
      constructor(tt, pt) {
        this.log = tt, this.FT = pt
      }
      edit(tt, pt, ht) {
        const [Lt, Rt, At] = this.FT.Zm.Pbt(tt, pt, ht), bt = this.FT.Zm.gf.Ff(Lt, Rt, At);
        bt && bt.uf && this.log.edit(kt(Lt, Rt, At), performance.now())
      }
      sent(tt, pt, ht, Lt, Rt) {
        this.log.sent(kt(tt.i, tt.j, tt.k), pt, ht, Lt, Rt, et, performance.now())
      }
      received(tt) {
        this.log.received(tt.meshJobId, tt.jobMs, performance.now())
      }
      failed(tt) {
        this.log.failed(tt)
      }
      applied(tt, pt) {
        this.log.applied(kt(tt.i, tt.j, tt.k), pt, performance.now())
      }
    }
    let Ot = null,
      rt = null,
      ft = !1,
      Kt = null;

    function it() {
      return new Promise((tt => {
        null !== Ot && Ot.reported >= bt ? tt() : rt = tt
      }))
    }

    function qt() {
      const tt = new mt;
      return Ot = tt, (0, At.g)("remesh", (() => tt.dump())), (0, At.d)("remeshStats", (() => {
        console.log(tt.stats())
      })), ft || (ft = !0, (0, Lt.b)((tt => {
        (0, At.j)("remesh", tt)
      }), it)), tt
    }

    function ot(tt) {
      const pt = qt();
      Kt = new Tt(pt, tt), tt.nC.meshProbe = Kt, tt.on("beforeRender", (() => {
        pt.frame(performance.now())
      }))
    }

    function It(tt, pt, ht) {
      var Lt;
      null === (Lt = Kt) || void 0 === Lt || Lt.edit(tt, pt, ht)
    }
  },
  37510: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    const Lt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Rt = {
        ...Lt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      At = {
        player: Lt,
        store: Rt,
        showcase: {
          ...Rt,
          target: [0, 1.9, 0]
        }
      }
  },
  37272: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = new Set(["chunkBorders"])
  },
  40909: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    });
    const Lt = 3,
      Rt = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37503: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => et
    });
    var Lt = ht(1901),
      Rt = ht(37510);

    function At(tt) {
      var pt;
      return {
        ...Rt.e.store,
        yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
      }
    }

    function bt(tt, pt) {
      tt instanceof Promise ? tt.then(pt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : pt(tt)
    }
    class Ut {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var pt;
        this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
      }
      resize(tt, pt) {
        var ht;
        this.size = {
          width: tt,
          height: pt
        }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Gt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, pt;
        return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, pt) {
        var ht;
        this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
      }
      setNametag(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
      }
      playEmote(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
      }
      setArmour(tt) {
        var pt;
        this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
      }
      setParked(tt) {
        var pt;
        this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
      }
      setStill(tt) {
        var pt;
        this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
      }
      setOrbit(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var pt;
        await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
      }
      resize() {
        for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const et = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ut(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ut(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ut(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, pt) {
        return new Gt(this.current().openCharacter(tt, pt))
      }
    }
  },
  43588: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      reportShaderPackCouldntRun: () => mt,
      reportShaderPackFailedInGame: () => Tt,
      reportShaderPackSession: () => Ot
    });
    var Lt = ht(707),
      Rt = ht(856),
      At = ht(1809),
      bt = ht(2215),
      Ut = ht(1823),
      Gt = ht(40510),
      et = ht(1036),
      kt = ht(5186);

    function mt(tt) {
      (0, bt.reportClientError)("matchmake_failed", tt, Lt.k[Lt.k.SHADER_PACK])
    }

    function Tt() {
      mt("shaderPack:failedToCompile"), kt.shaderPackPage.loadActive().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: pt
          } = await ht.e(162).then((() => ht(9023)));
          await pt(tt.presetCopy)
        }
      })).catch((tt => {
        console.error("Failed to turn off the shader pack preset", tt)
      }))
    }
    async function Ot(tt, pt) {
      var ht;
      const Lt = null === (ht = await kt.shaderPackPage.preload()) || void 0 === ht ? void 0 : ht.listing,
        bt = (0, Gt.b)();
      Lt && null !== bt && await Ut.d.reportShaderPackSession(tt, {
        packId: Lt.packId,
        sourceHash: Lt.sourceHash,
        game: (0, At.g)(pt, Rt.x, "other"),
        playSessionId: bt,
        visitSessionId: (0, et.getVisitSessionId)()
      })
    }
  },
  37357: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(1532);

    function Rt() {
      var tt, pt;
      return null !== (tt = null === (pt = screen.orientation) || void 0 === pt ? void 0 : pt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const At = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Rt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Rt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Lt.Nf)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const tt of this.resizers) tt()
          }
        }), 1e3)
      }
      heldSizer(tt) {
        let pt = !1;
        return () => {
          if (pt && this.isHeld()) return null;
          const ht = tt();
          return pt ||= null !== ht, ht
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  11651: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      e: () => bt,
      g: () => Ut,
      i: () => At
    });
    let Lt = Promise.resolve(),
      Rt = !1;

    function At(tt) {
      Lt = tt, Rt = !1;
      const pt = () => {
        Lt === tt && (Rt = !1)
      };
      tt.then(pt, pt)
    }

    function bt() {
      return Lt
    }

    function Ut() {
      Rt = !0
    }

    function Gt() {
      return Rt
    }
  },
  40515: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      d: () => At,
      f: () => Ut
    });
    let Lt = 0;
    const Rt = new Set;

    function At(tt) {
      Lt++;
      const pt = () => {
        if (Lt--, 0 === Lt)
          for (const tt of [...Rt]) tt()
      };
      return tt.then(pt, pt), tt
    }

    function bt() {
      return Lt > 0
    }

    function Ut(tt) {
      return new Promise((pt => {
        let ht = !1;
        const At = () => {
            ht || (ht = !0, clearTimeout(bt), Rt.delete(At), setTimeout(pt, 0))
          },
          bt = setTimeout(At, tt);
        0 !== Lt ? Rt.add(At) : At()
      }))
    }
  },
  40496: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = 2;

    function Rt(tt) {
      var pt;
      return !0 !== (null === tt || void 0 === tt ? void 0 : tt.saveData) && !/2g$/.test(null !== (pt = null === tt || void 0 === tt ? void 0 : tt.effectiveType) && void 0 !== pt ? pt : "")
    }

    function At() {
      return Rt(navigator.connection)
    }

    function bt() {
      return tt = navigator.connection, pt = navigator.hardwareConcurrency, void 0 !== tt && Rt(tt) && "cellular" !== tt.type && void 0 !== pt && pt > 0 && pt <= Lt;
      var tt, pt
    }
  },
  45648: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => et,
      g: () => Gt
    });
    var Lt = ht(2187);
    const Rt = 33177600,
      At = 3e4;
    let bt = !1;

    function Ut(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Ut = 1,
        type: Gt = "image/png",
        quality: et
      } = Lt;
      return tt.lm() ? bt ? Promise.reject(new Error("A screenshot is already being taken")) : (bt = !0, new Promise(((Lt, kt) => {
        let mt, Tt = 2,
          Ot = null;
        const rt = () => {
          var pt;
          bt = !1, null === (pt = Ot) || void 0 === pt || pt(), clearTimeout(mt);
          try {
            tt.restoreSize()
          } catch (ht) {
            console.error("A screenshot couldn't size the canvas back", ht)
          }
        };
        mt = setTimeout((() => {
          rt(), kt(new Error("No frame was drawn to capture"))
        }), At);
        try {
          const Lt = function(tt, pt, ht) {
            const Lt = Math.max(1, tt),
              At = Math.max(1, pt),
              bt = Math.min(1, ht / Math.max(Lt, At), Math.sqrt(Rt / (Lt * At)));
            return {
              width: Math.max(1, Math.floor(Lt * bt)),
              height: Math.max(1, Math.floor(At * bt))
            }
          }(pt, ht, tt.maxTextureSize);
          tt.resize(Lt.width, Lt.height, Ut * Lt.width / Math.max(1, pt))
        } catch (ft) {
          return rt(), void kt(ft)
        }
        Ot = tt.onFrameDrawn((() => {
          if (Tt--, Tt > 0) return;
          const {
            canvas: pt
          } = tt, ht = {
            width: pt.width,
            height: pt.height
          };
          try {
            "toBlob" in pt ? pt.toBlob((tt => {
              tt ? Lt({
                blob: tt,
                ...ht
              }) : kt(new Error("The canvas gave no image"))
            }), Gt, et) : pt.convertToBlob({
              type: Gt,
              quality: et
            }).then((tt => {
              Lt({
                blob: tt,
                ...ht
              })
            }), kt)
          } catch (ft) {
            kt(ft)
          } finally {
            rt()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Gt(tt) {
      return tt.lm() ? new Promise(((pt, ht) => {
        let Lt;
        const Rt = tt.onFrameDrawn((() => {
          Rt(), clearTimeout(Lt), createImageBitmap(tt.canvas).then(pt, ht)
        }));
        Lt = setTimeout((() => {
          Rt(), ht(new Error("No frame was drawn to take"))
        }), At)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function et(tt, pt, ht) {
      try {
        const Rt = await Ut(tt, pt, ht);
        (0, Lt.b)(Rt.blob, `bloxd-screenshot-${Rt.width}x${Rt.height}-${Date.now()}.png`)
      } catch (Rt) {
        console.error("Error taking screenshot:", Rt)
      }
    }
  },
  41887: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    const Lt = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    }
  },
  43538: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(424),
      Rt = ht(781),
      At = ht(39);

    function bt() {
      At.g.setItem(Lt.Rb, At.g.getItem(Lt.Rb) + 1), (0, Rt.is99NightsCrazyGamesBundle)() && At.g.setItem(Lt.Ob, At.g.getItem(Lt.Ob) + 1)
    }
  },
  37318: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Rt
    });
    let Lt = null;

    function Rt() {
      Lt = performance.now()
    }

    function At() {
      return Lt
    }
  },
  45553: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => Pt,
      C: () => ut,
      F: () => Et,
      J: () => Ft,
      M: () => st,
      Q: () => gt,
      R: () => Xt,
      U: () => xt,
      V: () => wt,
      X: () => Wt,
      b: () => Ht,
      e: () => vt,
      h: () => jt,
      l: () => Vt,
      m: () => lt,
      q: () => Ct,
      t: () => nt,
      x: () => dt
    });
    var Lt = ht(1702),
      Rt = ht(26),
      At = ht(1516),
      bt = ht(3914),
      Ut = ht(7160),
      Gt = ht(7131),
      et = ht(5833);
    let kt, mt = !1,
      Tt = !1,
      Ot = !1,
      rt = !1;
    const ft = 1300,
      Kt = 3e3;
    let it = 0,
      qt = !1,
      ot = !1,
      It = 0;
    const Qt = 2;
    let Yt = !1,
      Bt = !1;
    const Dt = new Set,
      Mt = new Set;

    function Ct() {
      return mt
    }

    function jt() {
      return ot
    }

    function lt() {
      return Bt
    }

    function Xt() {
      return (0, At.A)() && !Bt
    }

    function st(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt !== Bt) {
        Bt = tt;
        for (const tt of [...Mt]) tt(Bt);
        pt && wt()
      }
    }

    function dt(tt) {
      return Mt.add(tt), () => {
        Mt.delete(tt)
      }
    }

    function Wt() {
      (0, Ut.h)(bt.w.Menu, (0, At.A)() ? 0 : bt.w.Menu)
    }

    function ut() {
      ot = !1, It = 0, Wt(), wt()
    }

    function Pt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }

    function gt(tt) {
      Tt = !1, tt !== mt && (mt = tt, rt = !1, clearTimeout(kt), Ot = !mt && Yt, mt ? (qt = !1, ot = !1, It = 0) : Xt() && !Yt && (ot = !0), Yt = !1, mt && !Xt() && zt(), St(), Ot && wt())
    }

    function Ft(tt) {
      tt !== qt && (qt = tt, tt || wt())
    }

    function nt() {
      Tt = !1, rt || !0 !== (0, et.i)() || (rt = !0, clearTimeout(kt), kt = setTimeout(Zt, ft))
    }

    function vt() {
      return (!Tt || performance.now() - it > Kt) && (Tt = (0, Gt.K)().lockPointer(), it = performance.now()), Tt
    }

    function Zt() {
      yt() && Nt() && vt()
    }

    function yt() {
      return Xt() && !mt && !qt && !(0, Lt.j)()
    }

    function Nt() {
      return Ot && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, et.c)()
    }

    function wt() {
      Xt() ? yt() && !ot && Nt() && vt() : mt && !Yt && zt()
    }

    function xt() {
      ot ? (0, et.f)() ? ct() : It = Qt : wt()
    }

    function Ht() {
      It > 0 && 0 === --It && ct()
    }

    function Vt() {
      It = 0
    }

    function ct() {
      yt() && !0 === (0, et.i)() && vt()
    }

    function zt() {
      Yt = !0, (0, Gt.K)().unlockPointer()
    }

    function Et() {
      Tt = !1, Ot = !1, rt = !1, clearTimeout(kt), qt = !1, ot = !1, It = 0, Yt = !1;
      const tt = mt;
      mt = !1, tt && St()
    }

    function St() {
      for (const tt of [...Dt]) tt(mt);
      Rt.m.bm("pointerLockUpdate", mt)
    }
  },
  44344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      h: () => Ut,
      k: () => mt,
      m: () => et,
      n: () => bt,
      q: () => kt,
      s: () => Gt
    });
    let Lt = null,
      Rt = null,
      At = null;

    function bt(tt) {
      Lt = tt
    }

    function Ut() {
      return Lt
    }

    function Gt(tt) {
      Rt = tt
    }

    function et() {
      return Rt
    }

    function kt(tt) {
      At = tt
    }

    function mt() {
      return At
    }

    function Tt() {
      var tt, pt;
      return !0 === (null === (tt = Rt) || void 0 === tt || null === (pt = tt.currentViewer) || void 0 === pt ? void 0 : pt.inPlayback)
    }
  },
  45473: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt
    });
    var Lt = ht(44228),
      Rt = ht(40909);

    function At(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function bt() {}
    const Ut = Object.freeze([0, 0, 0]),
      Gt = {
        states: {
          health: At({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: At({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: At({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: At({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: At({}),
          creativeVisibility: At({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: At(null),
          heldItemAim: At({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: At(!1),
          gliderBoostFuel: At(0),
          flight: At({
            canFly: !1,
            flying: !1
          }),
          crafting: At({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: At({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: At({}),
          fullInventory: At(!1),
          crosshairTarget: At({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: At(!0),
          freeCamera: At({
            allowed: !1,
            movesFly: !1
          }),
          replay: At(null),
          replayEdits: At(null),
          replayRecorder: At(Rt.c),
          replayVideoExporting: At(!1)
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
          selectHotbarSlot: bt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bt,
          setInventoryOpen: bt,
          changeIronChestPasskey: bt,
          dragReplayCamera: bt,
          applyTemporaryThirdPerson: bt,
          holdEmoteWheel: bt,
          recordFlyingMiddleText: bt,
          focusCrafting: bt,
          craftRecipe: () => ({
            cG: 0,
            xk: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bt,
          setShopOpen: bt,
          buyShopItem: bt,
          saveBedwarsQuickBuy: bt,
          lobbyManage: bt,
          sendChatMessage: () => !1,
          ignorePlayer: bt,
          reportPlayer: bt,
          reportWorldCodeChat: bt,
          requestDiscordReportKey: bt,
          reportLobbyOrGame: bt,
          playEmote: bt,
          updateMyCosmetic: bt,
          writeOnBoard: bt,
          writeBook: bt,
          writeNameTag: bt,
          setCustomLobbyBlock: bt,
          openIronChest: bt,
          sendCodeCollab: bt,
          clickCodeBlock: bt,
          bindCustomButtonKeys: bt,
          pressCustomButton: bt,
          moveReplayFreecam: bt,
          holdReplayFreecamVertical: bt,
          respawn: bt,
          wakeUp: bt,
          requestLeaderboard: bt,
          completeTask: bt,
          setServerCookie: bt,
          achievementRequest: bt,
          answerUiRequest: bt,
          chooseRewardedAd: bt,
          setCameraZoom: bt,
          setFreeCameraMovesFly: bt,
          setBlockHighlight: bt,
          setCrosshairInteractPrompt: bt,
          setLookSensitivity: bt,
          replayAction: bt,
          setReplayPlaying: bt,
          seekReplay: bt,
          setReplayCameraMode: bt,
          syncReplayCameraMode: bt,
          setReplayCameraKeyframe: bt,
          moveReplayCameraKeyframe: bt,
          deleteReplayCameraKeyframes: bt,
          setReplayPlaybackMark: bt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bt,
          exportReplayVideo: bt,
          toggleRecording: bt,
          saveClip: bt,
          setRecorderPrefs: bt,
          setReplayViewerOpen: bt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Lt.d,
          worldCodeAiGameState: () => Lt.f
        },
        lookups: {
          localPos: () => Ut,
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
  7150: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(3914),
      Rt = ht(7153);

    function At(tt) {
      let {
        action: pt,
        flags: ht
      } = tt;
      return "mid-fire" === pt && 0 !== (ht & Lt.c.AltLeftClick)
    }
    const bt = new Set;

    function Ut(tt) {
      return bt.add(tt), () => {
        bt.delete(tt)
      }
    }

    function Gt(tt) {
      const pt = Rt.b[255 & tt];
      if (void 0 === pt) return;
      const ht = tt >>> 8 & 255,
        At = {
          action: pt,
          down: 0 !== (ht & Lt.c.Down),
          flags: ht,
          press: tt >>> 16
        };
      for (const Lt of bt) Lt(At)
    }
  },
  40760: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      d: () => Tt,
      h: () => it,
      l: () => et
    });
    var Lt = ht(22),
      Rt = ht(3914),
      At = ht(3918),
      bt = ht(3921),
      Ut = ht(4079),
      Gt = ht(26);

    function et(tt, pt) {
      return (!(0, bt.b)() || 0 === tt && 0 === pt) && (0, At.r)(Rt.f.Joystick, 0, tt, pt, 0)
    }
    const kt = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function mt(tt) {
      return tt.classList.contains("TouchKeyHit") && Ot() ? null : tt.firstElementChild
    }

    function Tt(tt) {
      return tt.classList.contains("TouchKeyHit") && !tt.classList.contains("CanvasZone") ? {
        whole: !Ot(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: rt(mt(tt))
      }
    }

    function Ot() {
      return document.documentElement.classList.contains(Ut.n)
    }

    function rt(tt) {
      return !(tt instanceof HTMLElement) || tt.offsetWidth <= 0 || tt.offsetHeight <= 0 ? null : {
        width: tt.offsetWidth,
        height: tt.offsetHeight
      }
    }

    function ft(tt, pt) {
      const ht = tt => Math.min(65535, Math.round(4 * tt));
      return (ht(tt) | ht(pt) << 16) >>> 0
    }

    function Kt(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2,
        radius: Math.min(tt.width, tt.height) / 2
      }
    }
    const it = new class {
      constructor(tt) {
        this.write = tt, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        pt ? this.elements.set(tt, {
          element: pt,
          hidden: ht
        }) : this.elements.delete(tt), this.measureOne(tt)
      }
      measure() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = tt.left, this.canvasTop = tt.top;
        for (const pt of this.elements.keys()) this.measureOne(pt)
      }
      hitZone(tt, pt) {
        let ht = null,
          Lt = 1;
        for (const Rt of this.elements.keys()) {
          const At = this.shown(Rt);
          if (!At) continue;
          const {
            rect: bt,
            element: Ut
          } = At, Gt = Kt(bt), et = Math.max(0, bt.width / 2 - Gt.radius), kt = Math.max(0, bt.height / 2 - Gt.radius), Tt = Math.max(0, Math.abs(tt - Gt.x) - et), Ot = Math.max(0, Math.abs(pt - Gt.y) - kt), ft = Ut.firstElementChild;
          let it = Math.hypot(Tt, Ot) / Gt.radius;
          const qt = rt(mt(Ut));
          qt && (it = Math.min(it, Math.max(2 * Math.abs(tt - Gt.x) / qt.width, 2 * Math.abs(pt - Gt.y) / qt.height))), it < Lt && (ht = {
            code: Rt,
            element: Ut,
            key: ft,
            ...Gt
          }, Lt = it)
        }
        return ht
      }
      measureOne(tt) {
        const pt = this.shown(tt);
        if (!pt) return void this.write(Rt.f.TouchZone, tt, 0, 0, 0);
        const {
          rect: ht,
          element: Lt
        } = pt, At = Kt(ht);
        this.write(Rt.f.TouchZone, tt, At.x - this.canvasLeft, At.y - this.canvasTop, ft(ht.width, ht.height));
        const bt = rt(mt(Lt));
        this.write(Rt.f.TouchZone, 256 | tt, 0, 0, bt ? ft(bt.width, bt.height) : 0)
      }
      shown(tt) {
        const pt = this.elements.get(tt),
          ht = Lt.b.get("worldPanelHud");
        if (!pt || pt.hidden || "none" === ht) return null;
        const Rt = pt.element.getBoundingClientRect();
        return Rt.width <= 0 || Rt.height <= 0 ? null : {
          rect: Rt,
          element: pt.element
        }
      }
    }(At.r);
    (0, Gt.o)(Ut.f, (() => {
      it.measure()
    }))
  },
  45533: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      f: () => et
    });
    var Lt = ht(45537),
      Rt = ht(43385),
      At = ht(40506),
      bt = ht(39934),
      Ut = ht(40102);
    const Gt = Lt.d.timeForPlayerToConnect - 1e4;
    async function et(tt, pt, ht, Lt) {
      let Gt;
      try {
        Gt = await tt.getTrafficCode()
      } catch (rt) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", rt), new Ut.x(rt)
      }
      const {
        gameNameWithVariation: et,
        lobbyName: kt
      } = pt, mt = () => {
        const pt = (0, At.e)(tt, et, kt, Gt, (tt => {
          var pt;
          return null !== (pt = null === ht || void 0 === ht ? void 0 : ht.isUsingCustomGameTexturePack(tt)) && void 0 !== pt && pt
        }));
        pt.joinOptions.wasmClient = !0;
        const Rt = (0, bt.A)();
        return null !== Rt && (pt.joinOptions.renderBackend = Rt), pt.joinOptions.joinAdHold = Lt, pt
      }, {
        roomName: Tt,
        joinOptions: Ot
      } = mt();
      return {
        endpoint: pt.endpoint,
        roomName: Tt,
        joinOptions: Ot,
        session: {
          gameNameWithVariation: et,
          lobbyName: kt,
          playerDbId: tt.whamm
        },
        optionsAfterRefusal: async pt => await (0, Rt.b)(tt, pt) ? mt().joinOptions : null
      }
    }
  },
  39749: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => qt,
      g: () => mt,
      j: () => ft,
      m: () => Ot,
      n: () => Tt,
      q: () => ot,
      s: () => Kt,
      w: () => it,
      x: () => rt
    });
    const Lt = 30,
      Rt = 4;
    let At = 0,
      bt = [],
      Ut = !1,
      Gt = !1,
      et = Number.NEGATIVE_INFINITY,
      kt = [];

    function mt() {
      0 === At && (Ut = !1, Gt = !1), At++;
      let tt = !1;
      return () => {
        tt || (tt = !0, At--)
      }
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt;
      At + bt.length === 0 && (Ut = !1);
      const pt = {
        fps: tt
      };
      return bt.push(pt), () => {
        const tt = bt.indexOf(pt);
        tt >= 0 && bt.splice(tt, 1)
      }
    }

    function Ot(tt) {
      tt && (Gt = !0)
    }

    function rt() {
      return Gt
    }

    function ft(tt) {
      Ut = tt
    }

    function Kt() {
      return At > 0
    }

    function it(tt) {
      return !(At + bt.length > 0 && (Ut || tt - et < 1e3 / Math.min(At > 0 ? Lt : 1 / 0, ...bt.map((tt => tt.fps))) - Rt)) && (et = tt, !0)
    }

    function qt(tt) {
      return kt.push(tt), () => {
        kt = kt.filter((pt => pt !== tt))
      }
    }

    function ot() {
      if (0 === kt.length) return;
      const tt = kt;
      kt = [];
      for (const ht of tt) try {
        ht()
      } catch (pt) {
        console.warn("[bloxd-previews] an after-draw callback threw", pt)
      }
    }
  },
  7374: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return bt(tt, pt)
    }

    function Rt(tt, pt) {
      return bt(At(tt), At(pt))
    }

    function At(tt) {
      var pt, ht, Lt, Rt, At;
      return {
        textureOverrides: null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {},
        modelOverrides: null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {},
        skyBoxes: null !== (Lt = tt.skyBoxes) && void 0 !== Lt ? Lt : {},
        customCss: null !== (Rt = tt.customCss) && void 0 !== Rt ? Rt : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (At = tt.animations) && void 0 !== At ? At : {}
      }
    }

    function bt(tt, pt) {
      if (tt === pt) return !0;
      if ("object" !== typeof tt || "object" !== typeof pt || null === tt || null === pt || Array.isArray(tt) !== Array.isArray(pt)) return !1;
      const ht = tt,
        Lt = pt,
        Rt = Object.keys(ht);
      return Rt.length === Object.keys(Lt).length && Rt.every((tt => Object.prototype.hasOwnProperty.call(Lt, tt) && bt(ht[tt], Lt[tt])))
    }
    ht.d(pt, {
      b: () => Rt,
      f: () => Lt
    })
  },
  45585: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Yt,
      d: () => It,
      g: () => ft,
      h: () => rt
    });
    var Lt = ht(2270),
      Rt = ht(1434),
      At = ht(43379),
      bt = ht(8860),
      Ut = ht(40122),
      Gt = ht(40102);
    const et = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      kt = 3,
      mt = [500, 1500];

    function Tt(tt) {
      const pt = new URL(tt);
      return {
        secure: "https:" === pt.protocol || "wss:" === pt.protocol,
        host: pt.host,
        pathname: pt.pathname.replace(/\/+$/, ""),
        search: pt.searchParams.toString()
      }
    }

    function Ot(tt, pt, ht) {
      const {
        secure: Lt,
        host: Rt,
        pathname: At,
        search: bt
      } = Tt(tt);
      return `${Lt?"https":"http"}://${Rt}${At}/matchmake/${pt}/${encodeURIComponent(ht)}${bt?`?${bt}`:""}`
    }

    function rt(tt, pt) {
      var ht;
      const Lt = null !== (ht = pt.protocol) && void 0 !== ht ? ht : "ws";
      if ("ws" !== Lt) throw new Error(`seat reservation asks for the ${Lt} transport`);
      const {
        secure: Rt,
        host: At,
        pathname: bt,
        search: Ut
      } = Tt(tt), Gt = new URLSearchParams(Ut);
      Gt.append("sessionId", pt.sessionId), pt.reconnectionToken && Gt.append("reconnectionToken", pt.reconnectionToken);
      return `${Rt?"wss":"ws"}://${pt.room.publicAddress||`${At}${bt}`}/${pt.room.processId}/${pt.room.roomId}?${Gt.toString()}`
    }
    async function ft(tt, pt, ht) {
      var Ut;
      let et = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Tt = null !== (Ut = et.sleep) && void 0 !== Ut ? Ut : Lt.d,
        rt = new Rt.b(et.signal),
        ft = new bt.e((() => {
          (0, Rt.i)(rt.controller, new bt.i("seat"))
        })),
        {
          signal: ot
        } = rt;
      try {
        const Lt = await (0, At.f)((() => async function(tt, pt, ht, Lt) {
          var At;
          const {
            signal: bt,
            sleep: Ut
          } = Lt, et = Ot(tt, "joinOrCreate", pt), Tt = JSON.stringify(ht);
          let rt = null;
          for (let Ot = 0; Ot < kt; Ot++) {
            var ft;
            if (Ot > 0) await Ut(null !== (ft = mt[Ot - 1]) && void 0 !== ft ? ft : 1500, bt);
            let tt;
            (0, Rt.s)(bt);
            try {
              tt = await it(et, Tt, Lt)
            } catch (ot) {
              (0, Rt.s)(bt), rt = Kt(ot);
              continue
            }
            const {
              response: pt,
              answer: ht,
              refusal: At,
              lost: kt
            } = tt;
            if (null === kt) {
              if (null !== At) throw qt(At, ht);
              if (pt.ok && null !== ht && Bt(ht)) return ht;
              rt = new Gt.t(`seat request answered HTTP ${pt.status}${null===ht?" without JSON":" without a seat"}`, !1, void 0, pt.status)
            } else rt = Kt(kt.error)
          }
          throw null !== (At = rt) && void 0 !== At ? At : new Gt.t("seat request made no attempt", !1)
        }(tt, pt, ht, {
          ...et,
          signal: ot,
          sleep: Tt
        })), ot, Tt);
        return ft.answered(), Lt
      } finally {
        ft.stop(), rt.unfollow()
      }
    }

    function Kt(tt) {
      return new Gt.t(tt instanceof Error ? tt.message : String(tt), !0, tt)
    }
    async function it(tt, pt, ht) {
      var Lt;
      const {
        signal: At
      } = ht, bt = null !== (Lt = ht.fetch) && void 0 !== Lt ? Lt : fetch, Ut = await bt(tt, {
        method: "POST",
        headers: {
          ...et,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: pt,
        credentials: "include",
        signal: At
      }), {
        answer: Gt,
        lost: kt
      } = await async function(tt) {
        try {
          const pt = await tt.json();
          return {
            answer: "object" === typeof pt && null !== pt ? pt : null,
            lost: null
          }
        } catch (pt) {
          return {
            answer: null,
            lost: pt instanceof SyntaxError ? null : {
              error: pt
            }
          }
        }
      }(Ut), mt = null !== Gt && "string" === typeof Gt.error ? Gt.error : null;
      var Tt;
      null !== mt && (null === (Tt = ht.onRefusal) || void 0 === Tt || Tt.call(ht));
      return (0, Rt.s)(At), {
        response: Ut,
        answer: Gt,
        refusal: mt,
        lost: kt
      }
    }

    function qt(tt, pt) {
      return new Gt.m(tt, "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.code) ? pt.code : 0, (0, Ut.m)(tt).text)
    }
    class ot extends Error {
      constructor(tt, pt) {
        super(tt), this.code = pt, this.name = "SeatHttpError"
      }
    }
    async function It(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Rt,
        answer: At,
        refusal: bt,
        lost: Ut
      } = await it(Ot(tt, "reconnect", pt), JSON.stringify({
        reconnectionToken: ht
      }), Lt);
      if (null !== Ut) throw Ut.error;
      if (!Rt.ok) {
        const tt = null !== At && "number" === typeof At.code && 0 !== At.code ? At.code : Rt.status;
        throw new ot(`the seat's reconnect was refused: ${null!==bt&&void 0!==bt?bt:`HTTP ${Rt.status}`}`, tt)
      }
      if (null !== bt) throw qt(bt, At);
      if (null === At || !Bt(At)) throw new Error("the seat's reconnect answered " + (null === At ? "without JSON" : "without a seat"));
      return {
        ...At,
        reconnectionToken: ht
      }
    }
    const Qt = 10;

    function Yt(tt) {
      if (tt.byteLength < 2 || tt[0] !== Qt) return null;
      const pt = 2 + tt[1];
      return pt > tt.byteLength ? null : (new TextDecoder).decode(tt.subarray(2, pt))
    }

    function Bt(tt) {
      const pt = tt.room;
      return "string" === typeof tt.sessionId && "object" === typeof pt && null !== pt && "string" === typeof pt.roomId && "string" === typeof pt.processId && "string" === typeof pt.name
    }
  },
  7366: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => Ut
    });
    var Lt = ht(2707),
      Rt = ht(7374);
    let At = null;

    function bt(tt) {
      At = {
        pack: tt.metaData.id === Lt.c ? null : tt
      }
    }

    function Ut(tt) {
      return !(null === At || !(0, Rt.f)(At.pack, tt)) && (At = null, !0)
    }
  },
  41911: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Wt,
      g: () => ut,
      k: () => jt,
      n: () => Pt,
      o: () => nt,
      s: () => vt,
      v: () => Ct
    });
    var Lt = ht(41916),
      Rt = ht(50),
      At = ht(9);

    function bt(tt, pt) {
      for (let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; ht + pt.length <= tt.length; ht++) {
        let Lt = 0;
        for (; Lt < pt.length && tt[ht + Lt] === pt[Lt];) Lt++;
        if (Lt === pt.length) return ht
      }
      return -1
    }
    const Ut = ["chrome-extension", "extension"],
      Gt = ["http", "https", "ws", "wss", "ftp"],
      et = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      kt = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function mt(tt) {
      const pt = bt("ABCDEFGHIJKLMNOPQRSTUVWXYZ", tt);
      return -1 === pt ? tt : "abcdefghijklmnopqrstuvwxyz" [pt]
    }

    function Tt(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < Lt.length; Rt++)
        if (ht - pt === Lt[Rt].length && bt(tt, Lt[Rt], pt) === pt) return !0;
      return !1
    }

    function Ot(tt, pt) {
      const ht = bt(tt, "://");
      if (-1 === ht) return tt;
      let Lt = "";
      for (let bt = 0; bt < ht; bt++) Lt += mt(tt[bt]);
      const Rt = Lt + "://";
      let At = "";
      for (let bt = ht + 3; bt < tt.length && (":" !== tt[bt] || "[" === At[0]); bt++) At += mt(tt[bt]);
      if ("" === At) return Rt;
      if (function(tt, pt) {
          for (let ht = bt(tt, pt); - 1 !== ht; ht = bt(tt, pt, ht + 1))
            for (let Lt = ht + pt.length; Lt < tt.length; Lt++) {
              const pt = tt[Lt];
              if ("@" === pt) return !0;
              if ("/" === pt || "\n" === pt || " " === pt || "?" === pt || "#" === pt) break
            }
          return !1
        }(pt, tt)) return Rt + "-";
      const Ot = Tt(Lt, 0, Lt.length, Gt);
      if (Ot && "[" === At[0]) return Rt + "ip";
      for (let bt = 0; bt < At.length; bt++)
        if (!((rt = At[bt]) >= "a" && rt <= "z" || rt >= "0" && rt <= "9" || "." === rt || "-" === rt || "_" === rt)) return Rt + "-";
      var rt;
      return Tt(Lt, 0, Lt.length, Ut) ? Rt + At : Rt + (Ot ? function(tt) {
        let pt = tt.length;
        pt > 0 && "." === tt[pt - 1] && pt--;
        let ht = 0,
          Lt = -1,
          Rt = -1;
        for (let Ut = 0; Ut < pt; Ut++) "." === tt[Ut] && (Rt = Lt, Lt = ht, ht = Ut + 1);
        let At = ht < pt;
        for (let Ut = ht; Ut < pt; Ut++) At = At && tt[Ut] >= "0" && tt[Ut] <= "9";
        if (At || pt - ht > 2 && "0" === tt[ht] && "x" === tt[ht + 1]) return "ip";
        if (-1 === Lt || Tt(tt, ht, pt, et)) return "local";
        let bt = "";
        for (let Ut = pt - ht === 2 && Tt(tt, Lt, ht - 1, kt) && -1 !== Rt ? Rt : Lt; Ut < pt; Ut++) bt += tt[Ut];
        return bt
      }(At) : "-")
    }
    const rt = /[(@\s]([^\s(@]+)$/,
      ft = /:\d/;

    function Kt(tt) {
      return "(" === tt || ")" === tt || "@" === tt || "," === tt || " " === tt || "\t" === tt
    }

    function it(tt, pt) {
      let ht = pt;
      for (; ht > 0 && !Kt(tt[ht - 1]);) ht--;
      let Lt = pt;
      for (; Lt < tt.length && !Kt(tt[Lt]);) Lt++;
      let Rt = "";
      for (let At = ht; At < Lt; At++) Rt += tt[At];
      return Rt
    }
    const qt = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      ot = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      It = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Qt = ".user.js";
    const Yt = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Bt(tt, pt) {
      let ht = "";
      for (let Lt = pt.index + pt[0].length; Lt < tt.length; Lt++) ht += tt[Lt];
      return ht
    }

    function Dt(tt, pt) {
      return 0 === bt(pt[0], Rt.d) ? function(tt, pt) {
        if (function(tt, pt) {
            const ht = "blob:",
              Lt = pt.index - 5;
            let Rt = 0;
            for (; Lt >= 0 && Rt < 5 && tt[Lt + Rt] === ht[Rt];) Rt++;
            return 5 === Rt
          }(tt, pt)) return "blob:" + Rt.d;
        const ht = (0, At.r)(At.T, Yt, [Bt(tt, pt)]);
        return Rt.d + (null === ht ? "" : ht[1])
      }(tt, pt) : Ot(pt[0], tt)
    }

    function Mt(tt, pt) {
      let ht = 0;
      for (; ht < qt.length && qt[ht].origin !== pt[0];) ht++;
      if (ht === qt.length) return Dt(tt, pt);
      const Lt = (0, At.r)(At.T, ot, [Bt(tt, pt)]),
        Rt = null === Lt ? "" : function(tt) {
          let pt = tt.length,
            ht = 0;
          for (; ht < Qt.length && pt > Qt.length && tt[pt - Qt.length + ht] === Qt[ht];) ht++;
          ht === Qt.length && (pt -= Qt.length);
          let Lt = "",
            Rt = !1;
          for (let At = 0; At < pt; At++) {
            let pt = tt[At];
            "+" === pt ? pt = " " : "%" === pt && (pt = "2" === tt[At + 1] && "0" === tt[At + 2] ? " " : "_", At += 2), -1 !== bt(It, pt) ? (Lt += pt, Rt = !1) : Rt || (Lt += "_", Rt = !0)
          }
          return Lt
        }(Lt[1]);
      return "" === Rt ? pt[0] : qt[ht].tag + " " + Rt
    }

    function Ct(tt, pt) {
      return (0, Lt.E)(lt(tt, pt))
    }

    function jt(tt, pt, ht) {
      const At = (0, Rt.f)(tt);
      let Ut = 0;
      for (; Ut < ht && -1 === bt(At, pt[Ut]);) Ut++;
      return (0, Lt.h)(lt(At, Ut < ht ? pt[Ut] : null))
    }

    function lt(tt, pt) {
      var ht;
      const Lt = /[^\n]+/g,
        Rt = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ut = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Gt = null,
        et = null,
        kt = (0, At.r)(At.T, Lt, [tt]);
      for (; null !== kt;) {
        const ht = (0, At.r)(At.T, Rt, [kt[0]]),
          mt = null === pt ? -1 : bt(kt[0], pt);
        if (-1 !== mt) {
          if (null !== ht) return Mt(kt[0], ht);
          const tt = it(kt[0], mt),
            pt = (0, At.r)(At.T, rt, [kt[0]]),
            Lt = null !== (0, At.r)(At.T, ft, [tt]) ? tt : null === pt ? null : pt[1],
            Rt = null === Lt ? null : (0, At.r)(At.T, Ut, [Lt]);
          if (null !== Rt && "" !== Rt[1]) return Rt[1]
        }
        null !== ht && (null === Gt ? Gt = ht[0] : null === et && ht[0] !== Gt && (et = Dt(kt[0], ht))), kt = (0, At.r)(At.T, Lt, [tt])
      }
      return null !== (ht = et) && void 0 !== ht ? ht : null === Gt ? "none" : "own"
    }
    const Xt = /:(\d+):(\d+)\)?$/;

    function st(tt, pt) {
      const ht = (0, At.r)(At.T, Xt, [pt]);
      return null === ht ? tt : tt + ":" + ht[1] + ":" + ht[2]
    }

    function dt(tt) {
      const pt = /[^\n]+/g,
        ht = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Lt = null,
        Rt = "",
        Ut = !1,
        Gt = (0, At.r)(At.T, pt, [tt]);
      for (; null !== Gt;) {
        const et = (0, At.r)(At.T, ht, [Gt[0]]),
          kt = null === et ? (0, At.r)(At.T, rt, [Gt[0]]) : null,
          mt = null !== kt && null !== (0, At.r)(At.T, ft, [kt[1]]) && 0 !== bt(kt[1], "wasm:") ? kt[1] : null;
        if (null === Lt) null !== et ? (Lt = et[2], Rt = et[4]) : null !== mt && (Lt = "");
        else if (null !== et) {
          if (Ut = !0, "" !== et[1]) return {
            reader: "inline",
            frame: st("blob", Gt[0])
          };
          if (et[2] !== Lt) {
            const tt = "moz-extension" === et[3] || "safari-web-extension" === et[3];
            let pt = "";
            for (let ht = 0; ht < et[5].length && ht < 20; ht++) pt += et[5][ht];
            return {
              reader: tt ? et[3] : et[2],
              frame: st("" === pt ? "-" : pt, Gt[0])
            }
          }
          if (et[4] !== Rt) return {
            reader: "inline",
            frame: st("inline", Gt[0])
          }
        } else if (null !== mt) {
          const tt = -1 !== bt(Gt[0], "userscript") || -1 !== bt(Gt[0], ".user.js");
          return {
            reader: tt ? "userscript" : "inline",
            frame: st(tt ? "userscript" : "eval", Gt[0])
          }
        }
        Gt = (0, At.r)(At.T, pt, [tt])
      }
      const et = Ut ? "own" : "unknown";
      return {
        reader: et,
        frame: et
      }
    }

    function Wt(tt) {
      return (0, Lt.g)(Ot(dt(tt).reader, tt))
    }

    function ut(tt, pt) {
      return (0, Lt.f)(Zt(pt), dt(tt).frame)
    }

    function Pt(tt, pt) {
      if (null === tt) return null;
      let ht = "";
      for (let Lt = bt(tt, "://") + 3; Lt < tt.length && "/" !== tt[Lt]; Lt++) ht += tt[Lt];
      return (0, Lt.i)(ht, pt)
    }
    const gt = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Ft(tt) {
      let pt = "",
        ht = 0,
        Lt = 0;
      for (let Rt = 0; Rt <= tt.length; Rt++)
        if (Rt === tt.length || "\n" === tt[Rt]) {
          let Ut = "";
          for (let pt = Lt; pt < Rt; pt++) Ut += tt[pt];
          if (1 === ht && null !== (0, At.r)(At.T, gt, [Ut])) {
            Lt = Rt + 1;
            continue
          }
          1 === ht ? ht = 2 : 0 === ht && -1 !== bt(Ut, "://") && (ht = 1), pt += Ut + "\n", Lt = Rt + 1
        } return pt
    }

    function nt(tt) {
      const pt = Ft(tt);
      return (0, Lt.w)(Ot(dt(pt).reader, pt))
    }

    function vt(tt, pt) {
      return (0, Lt.s)(Zt(pt), dt(Ft(tt)).frame)
    }

    function Zt(tt) {
      if ("string" !== typeof tt || 0 === tt.length) return "-";
      let pt = 2166136261;
      const ht = tt.length < 4096 ? tt.length : 4096;
      for (let Rt = 0; Rt <= ht; Rt++) pt ^= Rt === ht ? tt.length : (0, At.r)(At.bb, tt, [Rt]), pt = pt + (pt << 1) + (pt << 4) + (pt << 7) + (pt << 8) + (pt << 24) >>> 0;
      let Lt = "";
      for (let Rt = 28; Rt >= 0; Rt -= 4) Lt += "0123456789abcdef" [pt >>> Rt & 15];
      return Lt
    }
  },
  39795: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37234: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      i: () => Lt
    });
    const Lt = "bloxd-wasm-joined",
      Rt = "bloxd-wasm-first-view"
  },
  45527: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      followPageUiPack: () => jT,
      loadGameAheadOfCode: () => ek,
      packForGame: () => CT,
      playWasmGame: () => ZT,
      prefetchWasmPreviews: () => pk,
      setGamePackConfirm: () => Qm,
      startWasmPlay: () => WT,
      startWasmPreviews: () => tk
    });
    var Lt = ht(864),
      Rt = ht(1452),
      At = ht(707),
      bt = ht(43409),
      Ut = ht(2391),
      Gt = ht(26),
      et = ht(6712),
      kt = ht(1605),
      mt = ht(2141),
      Tt = ht(1613),
      Ot = ht(37603),
      rt = ht(1526),
      ft = ht(11651),
      Kt = ht(856),
      it = ht(5328),
      qt = ht(2263),
      ot = ht(5371);
    let It = null,
      Qt = null,
      Yt = null,
      Bt = !1,
      Dt = "previews",
      Mt = null,
      Ct = !1,
      jt = 0;

    function lt(tt) {
      Dt = tt
    }

    function Xt(tt) {
      var pt;
      const ht = tt instanceof Error ? tt.name : null;
      return null !== (pt = Kt.d.find((tt => tt === ht))) && void 0 !== pt ? pt : "other"
    }

    function st() {
      It ??= performance.now()
    }

    function dt(tt) {
      Qt ??= performance.now(), Mt = tt, jt > 0 && Wt()
    }

    function Wt() {
      null !== Qt && null !== Mt && (0, rt.B)("wasm_loaded", Qt, `${Mt}:${(0,it.k)()}`)
    }
    const ut = {
      ready: () => {
        qt.b.markAdmissionAwaited()
      },
      adEnded: () => {
        qt.b.markJoinAdEnded()
      },
      admitted: () => {
        qt.b.markAdmitted()
      }
    };
    var Pt = ht(43588),
      gt = ht(43538),
      Ft = ht(40510),
      nt = ht(1823),
      vt = ht(43379),
      Zt = ht(11613),
      yt = ht(8860),
      Nt = ht(44344),
      wt = ht(7131),
      xt = ht(40094),
      Ht = ht(45473),
      Vt = ht(45432);
    const ct = {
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

    function zt(tt) {
      const pt = {
        ...Ht.c[tt]
      };
      for (const ht of Object.keys(ct[tt])) delete pt[ht];
      return pt
    }

    function Et() {
      var tt, pt;
      return null === (tt = null === (pt = (0, xt.k)()) || void 0 === pt ? void 0 : pt.localPlayerAlive()) || void 0 === tt || tt
    }

    function St() {
      var tt, pt;
      return null !== (tt = null === (pt = (0, xt.k)()) || void 0 === pt ? void 0 : pt.localDeaths()) && void 0 !== tt ? tt : null
    }
    const Jt = {
        current: Et,
        watch: tt => {
          let pt = Et(),
            ht = St();
          return (0, wt.y)((() => {
            const Lt = Et(),
              Rt = St(),
              At = null !== Rt && null !== ht && Rt !== ht;
            ht = Rt, At ? (pt || tt(!0), tt(!1), Lt && tt(!0), pt = Lt) : Lt !== pt && (pt = Lt, tt(Lt))
          }))
        }
      },
      tp = {
        states: {
          ...zt("states"),
          localPlayerAlive: Jt
        },
        events: {
          ...zt("events"),
          localPlayerAliveSet: {
            watch: Jt.watch
          }
        },
        commands: {
          ...zt("commands"),
          respawn: () => {
            var tt;
            null === (tt = (0, xt.k)()) || void 0 === tt || tt.respawn()
          },
          playEmote: tt => {
            var pt;
            null === (pt = (0, xt.k)()) || void 0 === pt || pt.send(Vt.c.PlayEmote, (0, Vt.F)({
              ak: tt
            }))
          },
          applyTemporaryThirdPerson: tt => {
            var pt;
            let {
              durationMs: ht
            } = tt;
            null === (pt = (0, xt.k)()) || void 0 === pt || pt.thirdPersonFor(ht)
          },
          bindCustomButtonKeys: tt => {
            var pt;
            null === (pt = (0, xt.k)()) || void 0 === pt || pt.bindCustomButtonKeys(tt)
          },
          pressCustomButton: tt => {
            var pt;
            let {
              id: ht,
              down: Lt
            } = tt;
            null === (pt = (0, xt.k)()) || void 0 === pt || pt.pressCustomButton(ht, Lt)
          },
          setLookSensitivity: () => {},
          wakeUp: tt => {
            const pt = (0, Vt.Q)({
                nk: tt
              }),
              ht = () => {
                const tt = (0, xt.k)();
                return !(null !== tt && void 0 !== tt && tt.isSessionLive) || tt.send(Vt.c.StopSleeping, pt)
              };
            if (!ht()) {
              const tt = (0, wt.y)((() => {
                ht() && tt()
              }))
            }
          },
          setCameraZoom: tt => {
            var pt;
            null === (pt = (0, xt.k)()) || void 0 === pt || pt.setCameraZoom(tt)
          }
        },
        queries: zt("queries"),
        lookups: {
          ...zt("lookups"),
          cameraZoom: () => {
            var tt, pt;
            return null !== (tt = null === (pt = (0, xt.k)()) || void 0 === pt ? void 0 : pt.cameraZoom()) && void 0 !== tt ? tt : 0
          }
        }
      };
    var pp = ht(40122),
      hp = ht(40102),
      Lp = ht(40110),
      Rp = ht(45533),
      Ap = ht(1466),
      bp = ht(111),
      Up = ht(6429),
      Gp = ht(3085),
      ep = ht(1388);
    const kp = {
      xG: () => (0, Ap.g)(),
      inbuiltOverwritten: () => Up.i,
      reflectApplyHit: () => ep.b,
      definerHit: () => bp.currentUrl.c,
      emitReplaced: () => (0, Gt.e)(),
      confirmMesh: () => (0, Gp.e)(),
      confirmMeshHitStack: () => (0, Gp.g)()
    };
    var mp = ht(40127),
      Tp = ht(45546);
    var Op = ht(22),
      rp = ht(2395),
      fp = ht(2363),
      Kp = ht(2447),
      ip = ht(1418),
      qp = ht(1460),
      op = ht(39913);

    function Ip() {
      return qp.f.get().getCurrentLanguageCode()
    }

    function Qp(tt) {
      const pt = () => {
        tt({
          translate: (tt, pt) => (0, ip.t)(Ip(), tt, pt),
          keyBindingText: tt => {
            const pt = (0, fp.u)(tt, Op.b.get("isTouchScreen"));
            return null !== pt ? (0, ip.w)(Ip(), pt.translationKey, pt.params) : (0, fp.n)((0, fp.q)(tt))
          },
          socialBadge: Kp.g,
          hiddenNames: rp.e.shown,
          loadsFontRest: (0, op.e)(Ip())
        })
      };
      let ht = !1;
      const Lt = () => {
        const tt = Ip();
        (0, ip.n)(tt).then((() => {
          ht || tt !== Ip() || pt()
        }))
      };
      let Rt = (0, Kp.j)();
      pt(), Lt();
      const At = [(0, qp.j)((() => {
        pt(), Lt()
      })), (0, Gt.o)("customBindingsChanged", pt), (0, Gt.o)("appManagerUpdated|isTouchScreen", pt), (0, Kp.d)((() => {
        const tt = (0, Kp.j)();
        tt !== Rt && (Rt = tt, pt())
      })), rp.e.subscribe(pt)];
      return () => {
        ht = !0;
        for (const tt of At) tt()
      }
    }
    var Yp = ht(1421),
      Bp = ht(6335),
      Dp = ht(40175);
    const Mp = {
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
      wasmScreens: Yp.wasmScreens
    };
    let Cp = null;

    function jp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Cp ? function(tt) {
        var pt, ht;
        let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Rt, At] = tt.split(":"), bt = null !== (pt = null === (ht = Mp[Rt]) || void 0 === ht ? void 0 : ht[At]) && void 0 !== pt ? pt : tt;
        return bt.replace(/\{\{(\w+)\}\}/g, ((tt, pt) => {
          var ht;
          return null !== (ht = Lt[pt]) && void 0 !== ht ? ht : tt
        }))
      }(tt, pt) : Cp(tt, pt)
    }

    function lp(tt, pt) {
      (0, Bp.c)();
      const ht = document.createElement("div");
      ht.setAttribute("role", "alertdialog"), ht.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Lt = document.createElement("div");
      Lt.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Rt = document.createElement("h2");
      Rt.textContent = jp(tt.title);
      const At = document.createElement("p");
      if (At.textContent = jp(tt.help, tt.helpValues), At.style.whiteSpace = "pre-line", Lt.append(Rt, At), tt.discordLink) {
        const tt = document.createElement("a");
        tt.href = Dp.e, tt.target = "_blank", tt.rel = "noreferrer", tt.style.color = "#8ab4ff", tt.textContent = jp("wasmScreens:reportOnDiscord"), Lt.append(tt)
      }
      const bt = document.createElement("div");
      return bt.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Lt.append(bt), ht.append(Lt), document.body.append(ht), new Promise((Lt => {
        const Rt = tt => {
            null === pt || void 0 === pt || pt.removeEventListener("abort", At), ht.remove(), Lt(tt)
          },
          At = () => {
            Rt(!1)
          };
        null === pt || void 0 === pt || pt.addEventListener("abort", At, {
          once: !0
        });
        const Ut = (tt, pt) => {
          const ht = document.createElement("button");
          ht.textContent = jp(tt), ht.style.cssText = "padding:0.5rem 1.25rem;font:inherit", ht.addEventListener("click", (() => {
            Rt(pt)
          })), bt.append(ht)
        };
        null !== tt.cancel && Ut(tt.cancel, !1), Ut(tt.confirm, !0)
      }))
    }
    var Xp = ht(11607),
      sp = ht(732),
      dp = ht(741),
      Wp = ht(2422),
      Pp = ht(424),
      gp = ht(3042),
      Fp = ht(39718),
      np = ht(3050),
      vp = ht(43024),
      Zp = ht(6975),
      yp = ht(45494),
      Np = ht(1056),
      wp = ht(1026),
      xp = ht(1048),
      Hp = ht(5382),
      Vp = ht(2419),
      cp = ht(3094),
      zp = ht(40515),
      ap = ht(914);
    var Ep = ht(5675);
    let Sp = null;
    var Jp = ht(1429),
      th = ht(1434),
      ph = ht(2270),
      hh = ht(6230),
      Lh = ht(6309),
      Rh = ht(5850),
      Ah = ht(60),
      bh = ht(986),
      Uh = ht(1051),
      Gh = ht(983),
      eh = ht(37318),
      kh = ht(969),
      mh = ht(45553),
      Th = ht(7136),
      Oh = ht(6247);
    var rh = ht(6263),
      fh = ht(39);

    function Kh(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var ht;
        const Lt = pt(),
          Rt = tt ? Lt.getContext("webgl") : Lt.getContext("webgl2");
        return null !== Rt && (null === (ht = Rt.getExtension("WEBGL_lose_context")) || void 0 === ht || ht.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ih = ht(39724),
      qh = ht(1532),
      oh = ht(40496);
    const Ih = "[bloxd-wasm-client]",
      Qh = [6e4, 12e4];
    let Yh, Bh = null;

    function Dh(tt, pt) {
      clearTimeout(Yh), Bh = tt;
      const ht = (tt, Lt, Rt) => {
        Yh = setTimeout((() => {
          const {
            due: Rt,
            filledBefore: At
          } = (0, ih.c)(), bt = function(tt, pt, ht) {
            if (!(0, oh.d)()) return "gate";
            const Lt = tt.joined();
            return null === Lt ? "no-game" : Lt !== Bh ? "other-game" : tt.halted() ? "halted" : pt > 0 ? null : ht > 0 ? "filled-before" : "none-listed"
          }(pt, Rt, At);
          if ((0, qh.logClientMeasurement)("wasm_cache_fill", {
              due: Rt,
              filledBefore: At,
              atS: Lt / 1e3
            }, {
              result: null !== bt && void 0 !== bt ? bt : "filling"
            }), null === bt) {
            console.info(`${Ih} wasm cache fill: downloading ${Rt} module(s) for the HTTP cache, ${Lt/1e3} s after playable`);
            const tt = performance.now();
            return void(0, ih.f)().then((pt => {
              let {
                downloaded: ht,
                failed: Lt
              } = pt;
              const Rt = (0, ih.c)().due,
                At = Math.round(performance.now() - tt),
                bt = Lt > 0 ? "failed" : Rt > 0 ? "left" : "filled";
              (0, qh.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: ht,
                failed: Lt,
                left: Rt,
                ms: At
              }, {
                result: bt
              }), console.info(`${Ih} wasm cache fill ${bt}: ${ht} downloaded, ${Lt} failed, ${Rt} still due, ${At} ms`)
            }))
          }
          const Ut = "gate" === bt ? void 0 : Qh[tt + 1],
            Gt = `${Ih} wasm cache fill skipped: ${bt}, ${Lt/1e3} s after playable, ${`${Rt} module(s) due, ${At} filled before`}${void 0===Ut?"":"; checking again later"}`;
          "none-listed" === bt || "filled-before" === bt ? console.info(Gt) : "gate" !== bt && console.warn(Gt), void 0 !== Ut && ht(tt + 1, Ut, Ut - Lt)
        }), Rt)
      };
      ht(0, Qh[0], Qh[0])
    }
    var Mh = ht(1166);
    var Ch = ht(41887),
      jh = ht(45558);
    class lh {
      constructor(tt, pt, ht) {
        this.showView = tt, this.holdForAd = pt, this.render = ht
      }
      pointerUnlockRequestsChanged() {
        (0, mh.C)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, mh.q)())
        }]
      }
      setGameViewShown(tt) {
        this.showView(tt)
      }
      setGameView(tt) {
        (0, jh.k)(tt)
      }
      videoAdHold(tt, pt) {
        this.holdForAd(tt, pt)
      }
      gameRender() {
        return this.render()
      }
    }
    class Xh {
      leave(tt) {
        ! function(tt) {
          if (null !== (0, Tt.d)().websocketUrl) try {
            (0, wt.K)().leaveGame(tt)
          } finally {
            (0, Tt.n)({
              websocketUrl: null
            })
          }
        }(tt)
      }
      isReplay() {
        return !1
      }
    }
    class sh {
      constructor(tt) {
        this.workMs = tt
      }
      watchFrameStarts(tt) {
        return (0, wt.u)(tt)
      }
      watchFrames(tt) {
        return (0, wt.q)(tt)
      }
      watchTicks(tt) {
        return (0, wt.y)(tt)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var dh = ht(40178),
      Wh = ht(1621),
      uh = ht(45560);

    function Ph(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }

    function gh(tt, pt) {
      const {
        fade: ht
      } = tt;
      return null === ht || pt - ht.at >= ht.ms ? tt.volume : ht.from + (tt.volume - ht.from) * Math.max(0, (pt - ht.at) / ht.ms)
    }

    function Fh(tt) {
      const pt = Object.entries(tt),
        ht = new Uint32Array(pt.length);
      let Lt = 0;
      for (const [bt, [, Ut]] of pt.entries()) ht[bt] = Ut.length, Lt += Ut.length;
      const Rt = new Float64Array(3 * Lt);
      let At = 0;
      for (const [, bt] of pt)
        for (const tt of bt) Rt.set(tt, At), At += 3;
      return {
        blocks: pt.map((tt => {
          let [pt] = tt;
          return pt
        })).join("\0"),
        counts: ht,
        values: Rt
      }
    }
    class nh {
      constructor(tt, pt) {
        this.core = tt, this.warn = pt, this.latest = 0
      }
      async feed() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vh;
        const pt = ++this.latest;
        let ht;
        try {
          ht = await tt()
        } catch (Lt) {
          return void(this.core.isStopped || pt !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Lt))
        }
        pt === this.latest && (this.core.setBlockColours(ht) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function vh() {
      return Fh((await ht.e(268).then((() => ht(37657)))).averageColors)
    }
    var Zh = ht(7139),
      yh = ht(7145),
      Nh = ht(40049),
      wh = ht(5633),
      xh = ht(39662),
      Hh = ht(40014),
      Vh = ht(716),
      ch = ht(41173),
      zh = ht(709),
      ah = ht(432),
      Eh = ht(39952);
    const Sh = [3e4, 12e4, 3e5];
    class Jh extends Error {}
    const tL = {
      mobTypes: Vh.l,
      vehicleTypes: ch.b,
      mobAiStates: Vh.i,
      playerPoses: zh.n
    };
    var pL = ht(39943),
      hL = ht(39958),
      LL = ht(39979),
      RL = ht(40044),
      AL = ht(5320),
      bL = ht(1233),
      UL = ht(45568),
      GL = ht(45576),
      eL = ht(3120),
      kL = ht(43373),
      mL = ht(7160),
      TL = ht(3914);
    const OL = TL.w.KeysDisabled | TL.w.LookFrozen | TL.w.ClicksSuppressed,
      rL = eL.j;
    var fL = (0, GL.c)("resumingConn");
    class KL {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = tt, this.now = pt, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, fL, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new kL.e({
          reconnect: tt => this.reconnect(tt),
          isLive: () => tt.isLive(),
          onReconnected: pt => {
            this.landed = pt, tt.onReconnected(pt), this.landIfResumed()
          },
          onGaveUp: (pt, ht) => {
            this.abortAttempt(), tt.onGaveUp(pt, ht)
          },
          freeze: pt => {
            tt.iH(pt), (0, mL.h)(OL, pt ? OL : 0, "reconnectFreeze")
          },
          releaseSeat: tt => {
            this.releaseSeat(tt)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, UL.d)(this, fL)[fL]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(tt) {
        let {
          conn: pt,
          graceMs: ht,
          sessionBased: Lt,
          replayOffer: Rt
        } = tt;
        this.session.onInitialInfo(ht, Lt), this.isResuming() && (this.initialInfoConn = pt, this.initialInfoOffer = Rt, this.landIfResumed())
      }
      onResumeComplete(tt) {
        0 !== tt && (tt === (0, UL.d)(this, fL)[fL] ? ((0, UL.d)(this, fL)[fL] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = tt))
      }
      onDropped(tt) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, UL.d)(this, fL)[fL] = 0, this.session.onConnectionLost(tt)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, UL.d)(this, fL)[fL] = 0, this.session.end()
      }
      reconnect(tt) {
        const pt = this.attempt;
        if (null !== pt && this.awaitingJoinRoom(pt)) return pt.result;
        this.abortAttempt();
        const ht = new AbortController,
          Lt = this.drops,
          Rt = {
            attachedAt: null
          },
          At = this.shell.reconnect(tt, ht.signal, (() => {
            Rt.attachedAt = this.now()
          })).then((tt => {
            if (this.clearAttempt(bt), this.drops !== Lt) throw new Error("the resumed room dropped before its attempt settled");
            return tt
          }), (tt => {
            throw this.clearAttempt(bt), tt
          })),
          bt = {
            abort: ht,
            socket: Rt,
            result: At
          };
        return this.attempt = bt, At
      }
      clearAttempt(tt) {
        this.attempt === tt && (this.attempt = null)
      }
      abortAttempt() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const pt = this.attempt;
        this.attempt = null, null === pt || void 0 === pt || pt.abort.abort(tt)
      }
      awaitingJoinRoom(tt) {
        const pt = tt.socket.attachedAt;
        return null !== pt && this.now() - pt < rL
      }
      releaseSeat(tt) {
        const pt = this.attempt,
          ht = null !== pt && this.awaitingJoinRoom(pt);
        this.abortAttempt(new hp.r), ht || this.shell.releaseSeat(tt)
      }
      landIfResumed() {
        const tt = this.landed;
        if (null !== tt && tt.conn === this.initialInfoConn) {
          const pt = this.initialInfoOffer && this.completedEarlyConn !== tt.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !pt) return void this.session.onResumed();
          (0, UL.d)(this, fL)[fL] = tt.conn, this.session.onResuming()
        }
      }
    }
    var iL = ht(43376),
      qL = ht(45585),
      oL = ht(39994),
      IL = ht(39987),
      QL = ht(2707),
      YL = ht(2345),
      BL = ht(6078),
      DL = ht(40017),
      ML = ht(7366);

    function CL(tt) {
      let {
        pack: pt,
        gameSource: ht
      } = tt;
      if (null !== ht && "" !== ht) return `game:${ht}`;
      if (null === pt) return "default";
      const {
        id: Lt,
        version: Rt
      } = pt.metaData;
      if (Lt !== QL.s.CUSTOM) return `${Lt}@${Rt}`;
      const At = [];
      for (const bt of [pt.textureOverrides, pt.modelOverrides, pt.animations])
        for (const [tt, pt] of Object.entries(null !== bt && void 0 !== bt ? bt : {})) At.push(`${tt}:${pt.length}`);
      return `${Lt}:${(0,YL.o)(At.join())}`
    }
    var jL = ht(6298),
      lL = ht(5653),
      XL = ht(45593),
      sL = ht(1028),
      dL = ht(5657),
      WL = ht(97),
      uL = ht(5432),
      PL = ht(5398),
      gL = ht(5422),
      FL = ht(5400),
      nL = ht(6401),
      vL = ht(6087),
      ZL = ht(40076),
      yL = ht(40072),
      NL = ht(40085);
    const wL = yh.Z.ChunkRequested | yh.Z.ChunkStored | yh.Z.MeshLanded | yh.Z.PlayerChunk | yh.Z.WorldgenQueued | yh.Z.WorldgenGenerated;
    var xL = ht(5828),
      HL = ht(41127),
      VL = ht(3918),
      cL = ht(1982),
      zL = ht(2071),
      aL = ht(1516),
      EL = ht(4413),
      SL = ht(764),
      JL = ht(809),
      tR = ht(6342),
      pR = ht(43400),
      hR = ht(3921),
      LR = ht(7153),
      RR = ht(2792),
      AR = ht(45595);
    const bR = 1e3 / 72;
    class UR {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(tt, pt, ht) {
        if (null !== this.fell) return null;
        if (!ht) return this.leftPlay(), null;
        const Lt = this.lastMs;
        if (this.lastMs = tt, null === Lt) return null;
        const Rt = tt - Lt;
        if (!(Rt > 0) || Rt > 5e3) return this.leftPlay(), this.lastMs = tt, null;
        this.started = !0, this.playMs += Rt, this.sinceEnteredMs += Rt, this.windowMs += Rt, this.intervals.push(Rt);
        const At = Rt > 25,
          bt = "drawn" !== pt;
        return this.late += At ? 1 : 0, this.undrawn += bt ? 1 : 0, this.hitches += At || bt ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const tt = this.intervals.length,
          pt = GR(this.intervals),
          ht = this.late / tt,
          Lt = this.undrawn / tt,
          Rt = pt <= 20 && this.hitches / tt >= .2,
          At = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), At ? (this.badInRow = Rt ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: pt,
          lateShare: ht,
          undrawnShare: Lt
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function GR(tt) {
      var pt;
      const ht = [...tt].sort(((tt, pt) => tt - pt));
      return null !== (pt = ht[ht.length >> 1]) && void 0 !== pt ? pt : Number.NaN
    }
    const eR = 1e3,
      kR = {
        look: 1 / 0,
        press: 1 / 0
      };
    let mR = null,
      TR = !1;

    function OR(tt, pt) {
      if (!TR) return;
      null !== mR && mR[pt ? "lookStamps" : "pressStamps"]++;
      const ht = pt ? "look" : "press";
      tt < kR[ht] && (kR[ht] = tt)
    }

    function rR(tt, pt, ht, Lt) {
      if ("mid_frames" !== pt) return tt;
      const {
        parts: Rt,
        overridden: At
      } = (0, FL.h)();
      if (!Rt.has("transfer")) return console.info(`[mid frames] parts ${[...Rt].join(",")||"none"}: no transfer`), tt;
      At && console.info(`[mid frames] parts ${[...Rt].join(",")}`);
      const bt = ht ? Lt ? function() {
        var tt;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const pt = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === pt || void 0 === pt || null === (tt = pt.getExtension("WEBGL_lose_context")) || void 0 === tt || tt.loseContext(), null !== pt
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== bt ? (console.info(`[mid frames] none this session: ${bt}`), tt) : tt.transferControlToOffscreen()
    }
    class fR {
      constructor() {
        this.element = null
      }
      set(tt) {
        if (tt === (null !== this.element)) return;
        var pt;
        if (!tt) return null === (pt = this.element) || void 0 === pt || pt.remove(), void(this.element = null);
        const ht = document.createElement("div");
        ht.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(ht), ht.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = ht
      }
    }
    class KR {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = tt, this.sumMs = 0, this.count = 0
      }
      add(tt) {
        this.sumMs += tt, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * tt) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class iR {
      constructor(tt, pt, ht) {
        var Lt, Rt;
        this.arm = tt, this.offscreen = pt, this.host = ht, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new fR, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, RR.m)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new KR(null === (Lt = this.lagSamples) || void 0 === Lt ? void 0 : Lt.raf), this.lagMid = new KR(null === (Rt = this.lagSamples) || void 0 === Rt ? void 0 : Rt.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new UR, this.drewMid = !1;
        const {
          parts: At,
          overridden: bt
        } = (0, FL.h)();
        this.parts = At, this.partsOverridden = bt, this.since = performance.now(), TR = !0, kR.look = 1 / 0, kR.press = 1 / 0, null !== this.lagSamples && (mR = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(tt, pt, ht, Lt) {
          window.__bloxdMidFrameLag = () => ({
            arm: tt,
            offscreen: pt,
            raf: qR(ht.raf),
            mid: qR(ht.mid),
            counts: {
              ...Lt
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, mR))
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
      holds(tt, pt) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && tt && !(0, AR.c)(eR, pt)
      }
      animationFrame(tt) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(tt - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = tt
      }
      afterAnimationFrame(tt, pt, ht) {
        const Lt = performance.now();
        "drawn" === pt && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Lt, !0));
        const Rt = this.host.inGame(),
          At = this.fallBackWatch.frame(tt, pt, Rt && !document.hidden);
        if (null !== At && this.fallBack(At), this.hold.set(this.holds(Rt, Lt)), Lt - this.since >= 6e4 && this.Km(Lt), !this.drawsMids) return;
        const bt = this.intervalMs(),
          Ut = this.skipWhy(Rt, bt, pt, Lt - ht, Lt);
        null === Ut ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, tt + bt / 2 - Lt))) : this.skip(Ut)
      }
      fallBack(tt) {
        this.clearTimer(),
          function(tt, pt, ht) {
            (0, qh.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(tt.playMs / 1e3),
              median_ms: Math.round(10 * tt.medianMs) / 10,
              late_pct: Math.round(100 * tt.lateShare),
              undrawn_pct: Math.round(100 * tt.undrawnShare)
            }, {
              ...ht,
              drew: pt ? "yes" : "no"
            }), (0, rt.z)({
              value: pt ? "midfb_drew" : "midfb_shadow",
              playMs: tt.playMs
            })
          }(tt, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), TR = !1, this.Km(performance.now())
      }
      skipWhy(tt, pt, ht, Lt, Rt) {
        return tt ? document.hidden ? "hidden" : (0, AR.c)(eR, Rt) ? "projected" : pt >= bR && pt <= 20 ? "paced" === ht ? "gpu_paced" : Math.max(Lt, this.midCostMs) > pt / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, AR.c)(eR, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const tt = performance.now(),
          pt = this.host.runMid(tt);
        switch (this.midCostMs = performance.now() - tt, pt) {
          case Zh.Pb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Zh.Pb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Zh.Pb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Zh.Pb.Refused:
            this.skip("refused"), this.countRefusal(tt)
        }
      }
      intervalMs() {
        return GR(this.intervals)
      }
      skip(tt) {
        var pt;
        this.skips.set(tt, (null !== (pt = this.skips.get(tt)) && void 0 !== pt ? pt : 0) + 1), null !== this.lagSamples && this.count(`skip_${tt}`)
      }
      countRefusal(tt) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const pt = this.host.midRefusal(tt);
        0 === pt && this.count("refused_unexplained");
        for (let ht = 0; ht < 32; ht++) pt & 1 << ht && this.count(`refused_bit_${ht}`)
      }
      count(tt) {
        var pt;
        null !== this.lagSamples && null !== mR && (mR[tt] = (null !== (pt = mR[tt]) && void 0 !== pt ? pt : 0) + 1)
      }
      drew(tt, pt, ht) {
        const Lt = ht ? Math.min(kR.look, kR.press) : kR.look;
        Lt !== 1 / 0 && tt.add(pt - Lt), kR.look = 1 / 0, ht && (kR.press = 1 / 0)
      }
      Km(tt) {
        var pt, ht;
        const Lt = (tt - this.since) / 1e3;
        if (0 === this.rafDrawn || Lt <= 0) return void(this.since = tt);
        const Rt = this.intervalMs(),
          At = {
            seconds: Math.round(Lt),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Lt * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Rt) ? Math.round(10 * Rt) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [bt, Ut] of this.skips) At[`skip_${bt}`] = Ut;
        (0, qh.logClientMeasurement)("mid_frames", At, this.tags), this.since = tt, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new KR(null === (pt = this.lagSamples) || void 0 === pt ? void 0 : pt.raf), this.lagMid = new KR(null === (ht = this.lagSamples) || void 0 === ht ? void 0 : ht.mid)
      }
    }

    function qR(tt) {
      const pt = [...tt].sort(((tt, pt) => tt - pt)),
        ht = tt => {
          var ht;
          return 0 === pt.length ? null : null !== (ht = pt[Math.min(pt.length - 1, Math.ceil(tt * pt.length) - 1)]) && void 0 !== ht ? ht : null
        };
      return {
        n: pt.length,
        p50: ht(.5),
        p90: ht(.9),
        p99: ht(.99)
      }
    }
    const oR = new Set([Zh.tb.KeyDown, Zh.tb.MouseMove, Zh.tb.MouseDown, Zh.tb.Wheel, Zh.tb.TouchStart, Zh.tb.TouchMove]);

    function IR(tt) {
      return (tt.shiftKey ? Zh.Sb.Shift : 0) | (tt.ctrlKey ? Zh.Sb.Ctrl : 0) | (tt.altKey ? Zh.Sb.Alt : 0) | (tt.metaKey ? Zh.Sb.Meta : 0) | ("repeat" in tt && tt.repeat ? Zh.Sb.Repeat : 0) | (tt.isTrusted ? 0 : Zh.Sb.Untrusted | function(tt) {
        try {
          const {
            editable: pt,
            outsideView: ht
          } = (0, pR.f)(tt.target);
          return (pt ? Zh.Sb.UntrustedEditable : 0) | (ht ? Zh.Sb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(tt))
    }

    function QR(tt) {
      return "touchOnly" !== (0, SL.d)() && "function" === typeof tt.requestPointerLock && !(0, EL.g)(navigator.userAgent)
    }

    function YR(tt) {
      return 0 === tt.button ? tt.altKey ? LR.f["Alt+Left Click"] : LR.f.Mouse1 : 1 === tt.button ? LR.f.Mouse2 : LR.f.Mouse3
    }

    function BR(tt) {
      return 1 === tt ? 4 : 2 === tt ? 2 : 1 << tt
    }
    const DR = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      MR = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      CR = 32768,
      jR = 1;

    function lR(tt) {
      return Math.min(Math.max(Math.round(tt), 0), 65535)
    }

    function XR(tt, pt, ht) {
      const Lt = [],
        Rt = (tt, pt, ht, Rt) => {
          const At = tt => {
            (0, zL.r)(tt) || ht(tt)
          };
          tt.addEventListener(pt, At, Rt), Lt.push((() => {
            tt.removeEventListener(pt, At, Rt)
          }))
        },
        At = {
          capture: !0,
          passive: !0
        },
        bt = (tt, ht, Lt, Rt, At) => (!(0, hR.b)() || !oR.has(tt)) && (pt(tt, ht, Lt, Rt, At), !0),
        Ut = () => document.pointerLockElement === tt,
        Gt = (0, JL.h)(),
        et = tt => {
          tt.ctrlKey && ht.ctrlCombosAreGames() && !(0, mL.f)(tt.target) && tt.preventDefault()
        },
        kt = (tt, Lt, Rt) => {
          ht.inspect(tt, Lt, !1), pt(Zh.tb.KeyUp, Lt, 0, 0, (0, VL.o)(Rt, tt.timeStamp)), ht.keyReleased(Lt)
        },
        mt = new Map,
        Tt = (tt, pt, ht) => tt[ht] || ("AltRight" === pt || "ControlLeft" === pt) && tt.getModifierState("AltGraph"),
        Ot = new Map,
        rt = () => {
          mt.clear(), Ot.clear()
        },
        ft = tt => {
          if (tt.isTrusted && document.hasFocus())
            for (const [pt, ht] of Ot) Ot.delete(pt), Tt(tt, pt, ht) || (mt.delete(pt), kt(tt, LR.f[pt], IR(tt)))
        };
      tt.tabIndex = -1;
      let Kt = 0,
        it = 0;
      const qt = () => {
          const pt = tt.getBoundingClientRect();
          Kt = pt.left, it = pt.top
        },
        ot = !ht.canLock(),
        It = ot && (0, EL.g)(navigator.userAgent);
      let Qt = "mouse";
      const Yt = () => !Ut() && ("mouse" === Qt || !ht.touchUiShown()),
        Bt = (tt, pt, ht) => {
          const Lt = (lR(tt.clientX - Kt) | lR(tt.clientY - it) << 16) >>> 0;
          bt(Zh.tb.MouseMove, Zh.Tb.Point, pt, ht, Lt)
        };
      let Dt = !1,
        Mt = 0;
      const Ct = () => {
        Dt && (Dt = !1, ht.viewShown() && (0, mh.U)())
      };
      Lt.push((() => {
        clearTimeout(Mt)
      })), Rt(window, "keydown", (tt => {
        "Escape" === tt.key ? (0, mh.J)(!0) : tt.repeat || (0, mL.f)(tt.target) || (Dt = !0, clearTimeout(Mt), Mt = window.setTimeout(Ct, 0))
      }), At), Rt(window, "keydown", (tt => {
        Ct(), et(tt), ft(tt);
        const pt = LR.f[tt.code];
        if ("number" !== typeof pt || !ht.viewShown()) return;
        const Lt = (0, mL.f)(tt.target);
        Lt || !ht.prevents(pt) && !DR.has(tt.code) || tt.preventDefault(), tt.repeat || ht.inspect(tt, pt, !0), bt(Zh.tb.KeyDown, pt, 0, 0, (0, VL.o)(IR(tt), tt.timeStamp)) && mt.set(tt.code, pt), Lt || ht.keyPressed(pt)
      }), {
        capture: !1,
        passive: !1
      }), Rt(window, "keyup", (tt => {
        "Escape" === tt.key && (0, mh.J)(!1), et(tt), mt.delete(tt.code), Ot.delete(tt.code), ft(tt);
        const pt = LR.f[tt.code];
        "number" === typeof pt && kt(tt, pt, IR(tt))
      }), {
        capture: !0,
        passive: !1
      }), Rt(window, "mousemove", (tt => {
        "mouse" === Qt && Yt() ? Bt(tt, tt.movementX, tt.movementY) : Ut() ? (OR(tt.timeStamp, !0), bt(Zh.tb.MouseMove, Zh.Tb.Stamped, tt.movementX, tt.movementY, (0, VL.o)(0, tt.timeStamp))) : bt(Zh.tb.MouseMove, 0, tt.movementX, tt.movementY, 0)
      }), At);
      let jt = 0,
        lt = 0;
      const Xt = [];
      let st = 0,
        dt = !1;
      const Wt = (tt, Lt) => {
          var Rt;
          const At = Lt <= 2 ? null !== (Rt = Xt[Lt]) && void 0 !== Rt ? Rt : YR(tt) : void 0;
          void 0 !== At && ht.inspect(tt, At, !1), pt(Zh.tb.MouseUp, Lt, tt.clientX, tt.clientY, (0, VL.o)(IR(tt), tt.timeStamp)), void 0 !== At && ht.keyReleased(At)
        },
        ut = (tt, pt, ht) => {
          const Lt = tt.isTrusted && "number" === typeof tt.buttons;
          if (ht && (st = Lt && 0 !== (tt.buttons & BR(pt)) ? st | 1 << pt : st & ~(1 << pt)), !Lt) return; - 1 === pt && 0 !== tt.buttons && (dt = !0);
          const Rt = (lt | jt) & st;
          if (0 !== Rt && (-1 !== pt || dt))
            for (let At = 0; Rt >> At !== 0; At++) {
              const ht = 1 << At;
              At !== pt && 0 !== (Rt & ht) && 0 === (tt.buttons & BR(At)) && (st &= ~ht, jt &= ~ht, 0 !== (lt & ht) && (lt &= ~ht, Wt(tt, At)))
            }
        };
      let Pt = !1,
        gt = !1;
      Rt(tt, "mousedown", (tt => {
        if ((0, hR.b)()) return;
        ft(tt), ut(tt, tt.button, !0);
        const Lt = 1 << tt.button;
        if (!Ut() && (0, mh.R)() && (0, mh.e)() && (gt = !0, !Pt)) return void(jt |= Lt);
        jt &= ~Lt;
        const Rt = tt.button <= 2 ? YR(tt) : void 0;
        void 0 !== Rt && (Xt[tt.button] = Rt, ht.inspect(tt, Rt, !0)), Yt() && Bt(tt, 0, 0), pt(Zh.tb.MouseDown, tt.button, tt.clientX, tt.clientY, (0, VL.o)(IR(tt), tt.timeStamp)), lt |= Lt, void 0 !== Rt && ht.keyPressed(Rt)
      }), At), Rt(window, "mouseup", (tt => {
        ft(tt), ut(tt, tt.button, !1);
        const pt = 1 << tt.button,
          ht = 0 !== (jt & ~lt & pt);
        jt &= ~pt, lt &= ~pt, ht || Wt(tt, tt.button)
      }), At), Rt(tt, "contextmenu", (tt => {
        tt.preventDefault()
      }), {
        passive: !1
      });
      const Ft = tt => {
        (Ut() || (0, mh.m)() && (0, aL.A)()) && (tt.ctrlKey || Gt && !document.fullscreenElement) && tt.preventDefault()
      };
      Rt(tt, "wheel", (tt => {
        Ft(tt), ft(tt), ut(tt, -1, !1), bt(Zh.tb.Wheel, tt.deltaMode, tt.deltaX, tt.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const nt = {
          capture: !0,
          passive: !1
        },
        vt = tt => {
          tt ? window.addEventListener("wheel", Ft, nt) : window.removeEventListener("wheel", Ft, nt)
        };
      vt((0, mh.m)()), Lt.push((0, mh.x)(vt)), Lt.push((() => {
        vt(!1)
      }));
      const Zt = new Map,
        yt = new Set,
        Nt = tt => {
          const pt = "stylus" === tt.touchType;
          for (const ht of Zt.values())
            if (!ht.touched && (pt || Math.abs(tt.clientX - ht.x) <= jR && Math.abs(tt.clientY - ht.y) <= jR)) return ht.touched = !0, !0;
          return !1
        },
        wt = tt => 32767 & tt,
        xt = new Set,
        Ht = tt => ht => {
          OR(ht.timeStamp, tt === Zh.tb.TouchMove);
          const Lt = (0, VL.o)(IR(ht), ht.timeStamp);
          tt !== Zh.tb.TouchStart && tt !== Zh.tb.TouchMove || ((tt, ht) => {
            const Lt = tt.touches;
            if (Lt)
              for (const Rt of xt) {
                let tt = !1;
                for (let pt = 0; pt < Lt.length && !tt; pt++) tt = wt(Lt[pt].identifier) === Rt;
                tt || (xt.delete(Rt), pt(Zh.tb.TouchCancel, Rt, 0, 0, ht))
              }
          })(ht, Lt);
          const Rt = ht.changedTouches;
          for (let pt = 0; pt < Rt.length; pt++) {
            const ht = Rt[pt];
            if (tt === Zh.tb.TouchStart && Nt(ht) && yt.add(ht.identifier), yt.has(ht.identifier)) {
              tt !== Zh.tb.TouchEnd && tt !== Zh.tb.TouchCancel || yt.delete(ht.identifier);
              continue
            }
            const At = wt(ht.identifier),
              Ut = bt(tt, At, ht.clientX - Kt, ht.clientY - it, Lt);
            tt === Zh.tb.TouchStart ? Ut && xt.add(At) : tt !== Zh.tb.TouchMove && xt.delete(At)
          }
        },
        Vt = Ht(Zh.tb.TouchStart);
      Rt(tt, "touchstart", (tt => {
        tt.preventDefault(), (0, hR.b)() || (ht.touchStarting(), Vt(tt))
      }), {
        passive: !1
      }), Rt(tt, "touchmove", Ht(Zh.tb.TouchMove), At), Rt(tt, "touchend", Ht(Zh.tb.TouchEnd), At), Rt(tt, "touchcancel", Ht(Zh.tb.TouchCancel), At);
      const ct = tt => CR | 32767 & tt,
        zt = (tt, pt) => {
          bt(tt, ct(pt.pointerId), pt.clientX - Kt, pt.clientY - it, (0, VL.o)(IR(pt), pt.timeStamp))
        };
      Rt(window, "pointerdown", (pt => {
        Qt = pt.pointerType, "mouse" === pt.pointerType && pt.target !== tt && ht.viewShown() && (0, mh.V)()
      }), At), Rt(tt, "pointerdown", (tt => {
        "pen" === tt.pointerType && 0 === tt.button && (0, mh.m)() && (0, aL.A)() && (tt.preventDefault(), (0, hR.b)() || (Zt.set(tt.pointerId, {
          x: tt.clientX,
          y: tt.clientY,
          touched: !1
        }), ht.touchStarting(), zt(Zh.tb.TouchStart, tt)))
      }), {
        passive: !1
      }), Rt(window, "pointermove", (tt => {
        Qt = (tt => It && "touch" === tt.pointerType && 0 === tt.buttons)(tt) ? "mouse" : tt.pointerType, Zt.has(tt.pointerId) && zt(Zh.tb.TouchMove, tt), "mouse" !== Qt && Yt() && Bt(tt, 0, 0)
      }), At);
      const Et = tt => pt => {
        Zt.delete(pt.pointerId) && zt(tt, pt)
      };
      Rt(window, "pointerup", Et(Zh.tb.TouchEnd), At), Rt(window, "pointercancel", Et(Zh.tb.TouchCancel), At);
      let St = 0,
        Jt = !1;
      const tp = () => {
          St = 0, Jt && ht.coverHeld() || (qt(), ht.resized())
        },
        pp = () => {
          if (Jt && ht.coverHeld()) return;
          const tt = ht.sizeCanvas();
          null !== tt && (Jt = !0, pt(Zh.tb.Resize, 0, tt.cssWidth, tt.cssHeight, (0, VL.i)(tt.renderScale))), qt(), ht.resized(), 0 === St && (St = requestAnimationFrame(tp))
        };
      Rt(window, "resize", pp, At), Lt.push(ht.watchRenderScale(pp)), Lt.push((() => {
        cancelAnimationFrame(St)
      })), Rt(window, "focus", (tt => {
        tt.isTrusted && (pt(Zh.tb.Focus, 0, 0, 0, 0), ht.viewShown() && (0, mh.V)())
      }), {
        passive: !0
      });
      const hp = () => {
          (0, mh.J)(!1), jt = 0
        },
        Lp = () => {
          xt.clear(), Zt.clear(), yt.clear()
        };
      let Rp = 0,
        Ap = 0;
      Rt(window, "blur", (Lt => {
        hp(), (0, mh.l)();
        for (const tt of mt.keys()) {
          const pt = MR.get(tt);
          void 0 !== pt && Ot.set(tt, pt)
        }
        Lt.isTrusted && ((tt => {
          for (const [ht, Lt] of Zt) pt(Zh.tb.TouchCancel, ct(ht), Lt.x, Lt.y, (0, VL.o)(0, tt));
          Zt.clear()
        })(Lt.timeStamp), pt(Zh.tb.Blur, Zh.p.KeepTouches, 0, 0, 0)), Gt && Lt.isTrusted && ((0, tR.k)((() => (0, aL.A)() && ht.viewShown()), (() => {
          tt.focus({
            preventScroll: !0
          })
        })), clearTimeout(Ap), Ap = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const tt of mt.values()) kt(Lt, tt, 0);
            rt()
          }
        }), tR.e)), clearTimeout(Rp), Rp = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, aL.A)() && ht.viewShown() && tt.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Lt.push((() => {
        clearTimeout(Rp), clearTimeout(Ap), (0, tR.i)()
      })), Rt(window, "mousedown", (pt => {
        Gt && pt.isTrusted && !document.hasFocus() && (0, aL.A)() && ht.viewShown() && (window.focus(), tt.focus({
          preventScroll: !0
        }))
      }), At), Rt(document, "visibilitychange", (() => {
        document.hidden ? (pt(Zh.tb.Blur, 0, 0, 0, 0), Lp()) : document.hasFocus() && pt(Zh.tb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Lt.push((0, hR.h)((() => {
        hp(), pt(Zh.tb.Blur, Zh.p.Release, 0, 0, 0), ht.keysReleased(), rt(), lt = 0, Lp(), pt(Zh.tb.Joystick, 0, 0, 0, 0), document.hasFocus() && pt(Zh.tb.Focus, 0, 0, 0, 0)
      })));
      const bp = () => ot && !(0, mh.m)() ? Zh.rc.Lockless : Zh.rc.Released,
        Up = () => {
          Ut() && (Pt = !1, gt = !1), pt(Zh.tb.PointerLock, Ut() ? Zh.rc.Locked : bp(), 0, 0, 0), (0, mh.Q)(Ut())
        };
      return Rt(document, "pointerlockchange", Up, {
        passive: !0
      }), Rt(document, "pointerlockerror", (() => {
        Pt ||= gt, gt = !1, (0, mh.t)()
      }), {
        passive: !0
      }), ot && Lt.push((0, mh.x)((() => {
        pt(Zh.tb.PointerLock, bp(), 0, 0, 0)
      }))), pp(), pt(document.hasFocus() ? Zh.tb.Focus : Zh.tb.Blur, 0, 0, 0, 0), Up(), () => {
        for (const tt of Lt.splice(0)) tt()
      }
    }
    var sR = ht(5509),
      dR = ht(37357),
      WR = ht(37345),
      uR = ht(57);
    const PR = new Map(LR.b.map(((tt, pt) => [tt, pt]))),
      gR = ["jump", "primary-fire", "alt-fire"],
      FR = ["primary-fire", "alt-fire"];

    function nR(tt) {
      return `${uR.b}${tt}`
    }
    const vR = ["forward", "backward", "left", "right", "sprint", "jump"];

    function ZR(tt) {
      const pt = [];
      for (const ht of tt) {
        const tt = "string" === typeof ht ? LR.f[ht] : void 0;
        "number" === typeof tt && pt.push(tt)
      }
      return pt
    }
    class yR {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [tt, pt] of Object.entries(LR.c)) this.keys.set(tt, pt);
        this.updateKeySets()
      }
      prevents(tt) {
        return this.preventKeys.has(tt)
      }
      moves(tt) {
        return this.movementKeys.has(tt)
      }
      checks(tt, pt) {
        return (pt ? this.checkedDown : this.checkedUp).has(tt)
      }
      sync(tt, pt) {
        for (const [ht, Lt] of this.keys) {
          const Rt = tt(nR(ht)),
            At = Array.isArray(Rt) ? ZR(Rt) : LR.c[ht];
          (At.length !== Lt.length || At.some(((tt, pt) => tt !== Lt[pt]))) && this.bind(ht, At, pt)
        }
      }
      bind(tt, pt, ht) {
        const Lt = PR.get(tt);
        if (void 0 !== Lt) {
          ht(Zh.tb.Binding, 0, 0, 0, Lt | Zh.l.Clear << 8);
          for (const At of [...pt, ...null !== (Rt = LR.d[tt]) && void 0 !== Rt ? Rt : []]) {
            var Rt;
            ht(Zh.tb.Binding, At, 0, 0, Lt | Zh.l.Add << 8)
          }
          this.keys.set(tt, pt), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Lt of LR.g)
          for (const pt of null !== (tt = this.keys.get(LR.b[Lt])) && void 0 !== tt ? tt : []) {
            var tt;
            this.preventKeys.add(pt)
          }
        this.movementKeys.clear();
        for (const Lt of vR)
          for (const tt of null !== (pt = this.keys.get(Lt)) && void 0 !== pt ? pt : []) {
            var pt;
            this.movementKeys.add(tt)
          }
        for (const [Lt, Rt] of [
            [this.checkedDown, gR],
            [this.checkedUp, FR]
          ]) {
          Lt.clear();
          for (const tt of Rt)
            for (const pt of null !== (ht = this.keys.get(tt)) && void 0 !== ht ? ht : []) {
              var ht;
              Lt.add(pt)
            }
        }
      }
    }
    var NR = ht(7150),
      wR = ht(40760);
    const xR = "[bloxd-wasm-client]";

    function HR() {
      return "inGame" === Op.b.get("gameState") && !(0, cL.s)()
    }
    let VR = null;

    function cR(tt, pt) {
      VR && pt.writePendingInput() && VR.push(function(tt, pt) {
        let ht = "";
        for (const Lt of pt) ht += Lt.toString(16).padStart(2, "0");
        return ht ? `${tt} ${ht}` : String(tt)
      }(tt, pt.rings.input.written()))
    }
    const zR = [];

    function aR(tt, pt, ht, Lt) {
      tt === Zh.V.InputAction && Lt === Zh.ob && zR.push(pt.getUint32(ht, !0))
    }
    var ER = ht(45604),
      SR = ht(40011);
    const JR = 6e4,
      tA = 3e5;
    var pA = ht(6014);
    var hA = ht(40134),
      LA = ht(45606),
      RA = ht(9);

    function AA(tt, pt) {
      const ht = RA.hb.encode(pt);
      ! function(tt, pt) {
        let ht = pt >= 0 ? 2 * pt : 2 * -pt - 1;
        for (; ht >= 128;) tt.push(ht % 128 | 128), ht = Math.floor(ht / 128);
        tt.push(ht)
      }(tt, ht.length);
      for (const Lt of ht) tt.push(Lt)
    }
    let bA, UA, GA;
    (() => {
      const tt = ["length", 0, 1, 2, 191, 96, 7, !1, 3, 5, 6, 4, "a", void 0, "t", null, 159, "e", 60, "resolv", "then", 246, 57, "postCo", "okies", 157, "d", 8, 161, 75, !0, "_", "b", "c", 139, "h", 104, "f", 121, 247, 11, 9, 23, 243, 130, 1023, 55, 182, 65536, 10, 55296, 56320, 138, 12, 63, 128, 49, 83, 192, "Invalid byte index", 241, 54, 255, 224, 31, "Invalid continuation byte", 240, 15, 217, 18, "../red", "acted.", "js", 16, 32, "Block ", "image "];

      function pt() {}
      "RE1supH" in pt && function(...pt) {
        kt(pt[tt[0]] = tt[1], pt[tt[12]] = function(...ht) {
          return kt(ht[tt[0]] = tt[8], ht[tt[4]] = {}), ht[tt[3]].length !== ht[tt[1]].length + ht[tt[2]].length ? tt[7] : pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], tt[1], tt[1], tt[1], ht[tt[4]])
        }, pt[tt[5]] = function(...ht) {
          return kt(ht[tt[0]] = tt[6], ht[tt[6]] = tt[7]), ht[tt[9]] >= ht[tt[3]].length ? tt[30] : ht[tt[10]]["" + ht[tt[8]] + ht[tt[11]] + ht[tt[9]]] !== tt[13] ? ht[tt[10]]["" + ht[tt[8]] + ht[tt[11]] + ht[tt[9]]] : (ht[tt[3]][ht[tt[9]]] === ht[tt[1]][ht[tt[8]]] && ht[tt[3]][ht[tt[9]]] === ht[tt[2]][ht[tt[11]]] ? ht[tt[6]] = pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], ht[tt[8]] + tt[2], ht[tt[11]], ht[tt[9]] + tt[2], ht[tt[10]]) || pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], ht[tt[8]], ht[tt[11]] + tt[2], ht[tt[9]] + tt[2], ht[tt[10]]) : ht[tt[3]][ht[tt[9]]] === ht[tt[1]][ht[tt[8]]] ? ht[tt[6]] = pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], ht[tt[8]] + tt[2], ht[tt[11]], ht[tt[9]] + tt[2], ht[tt[10]]) : ht[tt[3]][ht[tt[9]]] === ht[tt[2]][ht[tt[11]]] && (ht[tt[6]] = pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], ht[tt[8]], ht[tt[11]] + tt[2], ht[tt[9]] + tt[2], ht[tt[10]])), ht[tt[10]]["" + ht[tt[8]] + ht[tt[11]] + ht[tt[9]]] = ht[tt[6]], ht[tt[6]])
        }, console.log(pt[tt[12]]))
      }();
      const Lt = (tt[1], RA[tt[14]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Rt = (tt[1], RA[tt[14]])("QkFCWUxPTg=="),
        At = (tt[1], RA[tt[14]])("QW5kZXNpdGU="),
        bt = (tt[1], RA[tt[14]])("U21vb3RoIEdyYW5pdGU="),
        Ut = (tt[1], RA[tt[14]])("RGlvcml0ZQ=="),
        Gt = async (Lt, Rt, At, bt) => {
          "_fqVPPV" in pt && function(...pt) {
            var ht;
            kt(pt[tt[0]] = tt[1], ht = function(...pt) {
              kt(pt[tt[0]] = tt[2], this.capacity = pt[tt[1]], this.length = tt[1], this.map = {}, this.head = tt[15], this.tail = tt[15])
            }, ht.prototype.get = function(...pt) {
              var ht;
              return kt(pt[tt[0]] = tt[2], ht = this.map[pt[tt[1]]]), ht ? (this.remove(ht), this.insert(ht.key, ht.val), ht.val) : -tt[2]
            }, ht.prototype.put = function(...pt) {
              kt(pt[tt[0]] = tt[3], this.map[pt[tt[1]]] ? (this.remove(this.map[pt[tt[1]]]), this.insert(pt[tt[1]], pt[tt[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(pt[tt[1]], pt[tt[2]])) : (this.insert(pt[tt[1]], pt[tt[2]]), this.length++))
            }, ht.prototype.remove = function(...pt) {
              kt(pt[tt[0]] = tt[2], pt[tt[2]] = pt[tt[1]].prev, pt[-tt[16]] = pt[tt[1]].next), pt[-tt[16]] && (pt[-tt[16]].prev = pt[tt[2]]), pt[tt[2]] && (pt[tt[2]].next = pt[-tt[16]]), this.head === pt[tt[1]] && (this.head = pt[-tt[16]]), this.tail === pt[tt[1]] && (this.tail = pt[tt[2]]), delete this.map[pt[tt[1]].key]
            }, ht.prototype.insert = function(tt, pt) {
              var ht = new List(tt, pt);
              kt(this.tail ? (this.tail.next = ht, ht.prev = this.tail, this.tail = ht) : (this.tail = ht, this.head = ht), this.map[tt] = ht)
            }, console.log(ht))
          }();
          const [{
            clientSideServerUrls: Ut
          }, {
            HttpPayloadType: Gt,
            ["postJsonWithMetricsCookiesAndCustomRespons" + tt[17]]: et
          }] = await Promise.all([Promise[tt[19] + tt[17]]()[tt[20]]((() => ("XrXzBsJ" in pt && function(...pt) {
            pt[tt[0]] = tt[1]
          }(), ht(1429)))), Promise[tt[19] + tt[17]]()[tt[20]](((...Lt) => (Lt[tt[0]] = tt[1], "GKvLbd" in pt && function() {
            var pt = function(...pt) {
              for (kt(pt[tt[0]] = tt[2], pt[tt[21]] = pt[tt[1]].length, pt[tt[3]] = [], pt[tt[8]] = tt[1]), pt[tt[11]] = tt[1]; pt[tt[11]] < pt[tt[21]]; pt[tt[11]]++) pt[tt[3]].push(pt[tt[11]] !== tt[1] && pt[tt[1]][pt[tt[11]]] > pt[tt[1]][pt[tt[11]] - tt[2]] ? pt[tt[3]][pt[tt[11]] - tt[2]] + tt[2] : tt[2]);
              for (pt[-tt[22]] = pt[tt[21]] - tt[2]; pt[-tt[22]] >= tt[1]; pt[-tt[22]]--) pt[-tt[22]] !== pt[tt[21]] - tt[2] && pt[tt[1]][pt[-tt[22]]] > pt[tt[1]][pt[-tt[22]] + tt[2]] && (pt[tt[3]][pt[-tt[22]]] = Math.max(pt[tt[3]][pt[-tt[22]]], pt[tt[3]][pt[-tt[22]] + tt[2]] + tt[2])), pt[tt[8]] += pt[tt[3]][pt[-tt[22]]];
              return pt[tt[8]]
            };
            console.log(pt)
          }(), ht(1348))))]), mt = Ut.getHttpUrlFromWebSocketUrl(Lt.endpoint), Tt = Lt[tt[23] + tt[24]] === tt[15] ? tt[13] : await Lt[tt[23] + tt[24]]();
          await et("" + mt + Rt, At, {
            retries: bt
          }, Gt.blob, Tt)
        };
      bA = async (ht, Lt) => {
        "DUX9at" in pt && function(...pt) {
          kt(pt[tt[0]] = tt[1], pt[-tt[29]] = function(...pt) {
            for (kt(pt[tt[0]] = tt[2], pt[tt[12]] = tt[1], pt[tt[3]] = {}, pt[tt[8]] = tt[1], pt[tt[26]] = tt[1], pt[-tt[28]] = tt[1], pt[tt[10]] = pt[tt[1]].length), pt[-tt[25]] = tt[1]; pt[-tt[25]] < pt[tt[10]]; pt[-tt[25]]++) {
              for (kt(pt[tt[3]] = {}, pt[tt[8]] = tt[1], pt[tt[26]] = tt[2]), pt[tt[27]] = pt[-tt[25]] + tt[2]; pt[tt[27]] < pt[tt[10]]; pt[tt[27]]++) pt[tt[1]][pt[-tt[25]]].x !== pt[tt[1]][pt[tt[27]]].x || pt[tt[1]][pt[-tt[25]]].y !== pt[tt[1]][pt[tt[27]]].y ? (pt[tt[1]][pt[-tt[25]]].y === pt[tt[1]][pt[tt[27]]].y ? pt[-tt[28]] = Number.MAX_SAFE_INTEGER : pt[-tt[28]] = (pt[tt[1]][pt[-tt[25]]].x - pt[tt[1]][pt[tt[27]]].x) / (pt[tt[1]][pt[-tt[25]]].y - pt[tt[1]][pt[tt[27]]].y), pt[tt[3]][pt[-tt[28]]] || (pt[tt[3]][pt[-tt[28]]] = tt[1]), kt(pt[tt[3]][pt[-tt[28]]]++, pt[tt[8]] = Math.max(pt[tt[8]], pt[tt[3]][pt[-tt[28]]]))) : pt[tt[26]]++;
              kt(pt[tt[8]] += pt[tt[26]], pt[tt[12]] = Math.max(pt[tt[12]], pt[tt[8]]))
            }
            return pt[tt[12]]
          }, console.log(pt[-tt[29]]))
        }();
        const Rt = function(tt, pt, ht, Lt) {
          const Rt = [];
          AA(Rt, tt), AA(Rt, pt), AA(Rt, ht);
          for (const At of Lt) Rt.push(At);
          return Rt
        }(ht.game, ht.lobby, ht.sessionId, Lt);
        try {
          function At(...pt) {
            kt(pt[tt[0]] = tt[1], pt[tt[12]] = function(...ht) {
              return kt(ht[tt[0]] = tt[3], ht[tt[12]] = [], ht[tt[8]] = ht[tt[1]].length, ht[tt[1]].sort(((tt, pt) => tt - pt)), pt[tt[2]](ht[tt[12]], [], tt[1], ht[tt[8]], ht[tt[1]], ht[tt[2]])), ht[tt[12]]
            }, pt[tt[2]] = function(...ht) {
              if (kt(ht[tt[0]] = tt[10], ht[tt[12]] = tt[15]), !(ht[tt[9]] < tt[1])) {
                if (ht[tt[9]] === tt[1]) return ht[tt[1]].push(ht[tt[2]]);
                for (ht[tt[6]] = ht[tt[3]]; ht[tt[6]] < ht[tt[8]] && !(ht[tt[11]][ht[tt[6]]] > ht[tt[9]]); ht[tt[6]]++) ht[tt[6]] > ht[tt[3]] && ht[tt[11]][ht[tt[6]]] === ht[tt[11]][ht[tt[6]] - tt[2]] || kt(ht[tt[12]] = Array.from(ht[tt[2]]), ht[tt[12]].push(ht[tt[11]][ht[tt[6]]]), pt[tt[2]](ht[tt[1]], ht[tt[12]], ht[tt[6]] + tt[2], ht[tt[8]], ht[tt[11]], ht[tt[9]] - ht[tt[11]][ht[tt[6]]]))
              }
            }, console.log(pt[tt[12]]))
          }
          "Jwh1Ph4" in pt && At(), await Gt(ht, "/persisted/keep-alive", {
            type: "Um",
            data: Rt
          }, tt[8])
        } catch (bt) {
          function et(...pt) {
            function ht(...pt) {
              if (pt[tt[0]] = tt[2], !pt[tt[1]]) return -tt[2];
              const Lt = ht(pt[tt[1]].left),
                Rt = ht(pt[tt[1]].right),
                At = Math.abs(Lt - Rt);
              if (Lt === 1 / 0 || Rt === 1 / 0 || At > tt[2]) return 1 / 0;
              return Math.max(Lt, Rt) + tt[2]
            }
            pt[tt[0]] = tt[1], window["__GLOBAL__HELPERS_" + tt[31]] = {
              buildCharacterMap: function(...pt) {
                pt[tt[0]] = tt[2];
                const ht = {};
                for (let Lt of pt[tt[1]].replace(/[^w]/g, "").toLowerCase()) ht[Lt] = ht[Lt] + tt[2] || tt[2];
                return ht
              },
              isAnagrams: function(...pt) {
                pt[tt[0]] = tt[3];
                const ht = buildCharMap(pt[tt[1]]),
                  Lt = buildCharMap(pt[tt[2]]);
                for (let Rt in ht)
                  if (ht[Rt] !== Lt[Rt]) return tt[7];
                return Object.keys(ht).length !== Object.keys(Lt).length ? tt[7] : tt[30]
              },
              isBalanced: function(...pt) {
                return pt[tt[0]] = tt[2], ht(pt[tt[1]]) !== 1 / 0
              },
              getHeightBalanced: ht
            }
          }
          "twZLqA" + tt[12] in pt && et(), console.warn(bt)
        }
      };
      const et = (...pt) => (pt[tt[0]] = tt[3], Object.getOwnPropertyDescriptor(pt[tt[1]], pt[tt[2]]));

      function kt() {
        kt = function() {}
      }
      UA = () => {
        if ((tt[1], RA.K)(), et(navigator, Lt) !== tt[13]) {
          function ht(...pt) {
            kt(pt[tt[0]] = tt[1], pt[tt[32]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", pt[tt[33]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", pt[tt[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", pt[tt[32]].match(pt[tt[33]] + pt[tt[3]]))
          }
          return "Jq0i0n" in pt && ht(), At
        }
        if (et(window, Rt) === tt[13]) {
          function Gt(...pt) {
            pt[tt[0]] = tt[1];
            const ht = require("path"),
              {
                version: Lt
              } = require("../../package"),
              {
                version: Rt
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: At
              } = require("@redacted/components/package"),
              {
                sdkVersion: bt
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ht.resolve(__dirname, tt[70] + tt[71] + tt[72])
          }
          return "qjj8_8" in pt && Gt(), bt
        }
        return Ut
      }, GA = async Lt => {
        "Olq74Jv" in pt && function(...pt) {
          kt(pt[tt[0]] = tt[1], pt[-tt[9]] = function(...pt) {
            if (kt(pt[tt[0]] = tt[2], pt[tt[34]] = pt[tt[1]].length), pt[tt[34]] < tt[3]) return tt[1];
            if (kt(pt[tt[32]] = Math.max(...pt[tt[1]]), pt[tt[8]] = Math.min(...pt[tt[1]])), pt[tt[32]] === pt[tt[8]]) return tt[1];
            for (kt(pt[tt[38]] = Array(pt[tt[34]] - tt[2]).fill(Number.MAX_SAFE_INTEGER), pt[tt[39]] = Array(pt[tt[34]] - tt[2]).fill(Number.MIN_SAFE_INTEGER), pt[tt[37]] = Math.ceil((pt[tt[32]] - pt[tt[8]]) / (pt[tt[34]] - tt[2])), pt[tt[36]] = tt[1]), pt[tt[35]] = tt[1]; pt[tt[35]] < pt[tt[34]]; pt[tt[35]]++) pt[tt[1]][pt[tt[35]]] !== pt[tt[8]] && pt[tt[1]][pt[tt[35]]] !== pt[tt[32]] && kt(pt[tt[36]] = Math.floor((pt[tt[1]][pt[tt[35]]] - pt[tt[8]]) / pt[tt[37]]), pt[tt[38]][pt[tt[36]]] = Math.min(pt[tt[38]][pt[tt[36]]], pt[tt[1]][pt[tt[35]]]), pt[tt[39]][pt[tt[36]]] = Math.max(pt[tt[39]][pt[tt[36]]], pt[tt[1]][pt[tt[35]]]));
            for (kt(pt[tt[41]] = Number.MIN_SAFE_INTEGER, pt[-tt[42]] = pt[tt[8]]), pt[tt[40]] = tt[1]; pt[tt[40]] < pt[tt[34]] - tt[2]; pt[tt[40]]++) pt[tt[38]][pt[tt[40]]] === Number.MAX_SAFE_INTEGER && pt[tt[39]][pt[tt[40]]] === Number.MIN_SAFE_INTEGER || kt(pt[tt[41]] = Math.max(pt[tt[41]], pt[tt[38]][pt[tt[40]]] - pt[-tt[42]]), pt[-tt[42]] = pt[tt[39]][pt[tt[40]]]);
            return pt[tt[41]] = Math.max(pt[tt[41]], pt[tt[32]] - pt[-tt[42]]), pt[tt[41]]
          }, console.log(pt[-tt[9]]))
        }();
        try {
          const Rt = UA(),
            {
              retryTransientHttpFailures: bt
            } = await Promise[tt[19] + tt[17]]()[tt[20]](((...Lt) => (Lt[tt[0]] = tt[1], "rZwX9wP" in pt && function() {
              ! function(...pt) {
                function ht(...pt) {
                  for (kt(pt[tt[0]] = tt[2], pt[tt[2]] = [], pt[-tt[43]] = tt[1], pt[tt[8]] = pt[tt[1]].length, pt[tt[26]] = tt[13], pt[tt[44]] = tt[13]); pt[-tt[43]] < pt[tt[8]];) kt(pt[tt[26]] = pt[tt[1]].charCodeAt(pt[-tt[43]]++), pt[tt[26]] >= tt[50] && pt[tt[26]] <= 56319 && pt[-tt[43]] < pt[tt[8]] ? (pt[tt[44]] = pt[tt[1]].charCodeAt(pt[-tt[43]]++), (64512 & pt[tt[44]]) == tt[51] ? pt[tt[2]].push(((pt[tt[26]] & tt[45]) << tt[49]) + (pt[tt[44]] & tt[45]) + tt[48]) : (pt[tt[2]].push(pt[tt[26]]), pt[-tt[43]]--)) : pt[tt[2]].push(pt[tt[26]]));
                  return pt[tt[2]]
                }

                function Lt(...ht) {
                  for (kt(ht[tt[0]] = tt[2], ht[tt[47]] = ht[tt[1]].length, ht[tt[46]] = -tt[2], ht[tt[8]] = tt[13], ht[tt[26]] = ""); ++ht[tt[46]] < ht[tt[47]];) ht[tt[8]] = ht[tt[1]][ht[tt[46]]], ht[tt[8]] > 65535 && kt(ht[tt[8]] -= tt[48], ht[tt[26]] += pt[tt[12]](ht[tt[8]] >>> tt[49] & tt[45] | tt[50]), ht[tt[8]] = tt[51] | ht[tt[8]] & tt[45]), ht[tt[26]] += pt[tt[12]](ht[tt[8]]);
                  return ht[tt[26]]
                }

                function Rt(pt) {
                  if (pt >= tt[50] && pt <= 57343) throw Error("Lone surrogate U+" + pt.toString(tt[73]).toUpperCase() + " is not a scalar value")
                }

                function At(...ht) {
                  return ht[tt[0]] = tt[3], pt[tt[12]](ht[tt[1]] >> ht[tt[2]] & tt[54] | tt[55])
                }

                function bt(...ht) {
                  return ht[tt[0]] = tt[2], (4294967168 & ht[tt[1]]) == tt[1] ? pt[tt[12]](ht[tt[1]]) : (ht[tt[52]] = "", (4294965248 & ht[tt[1]]) == tt[1] ? ht[tt[52]] = pt[tt[12]](ht[tt[1]] >> tt[10] & tt[64] | tt[58]) : (4294901760 & ht[tt[1]]) == tt[1] ? kt(Rt(ht[tt[1]]), ht[tt[52]] = pt[tt[12]](ht[tt[1]] >> tt[53] & tt[67] | tt[63]), ht[tt[52]] += At(ht[tt[1]], tt[10])) : (4292870144 & ht[tt[1]]) == tt[1] && kt(ht[tt[52]] = pt[tt[12]](ht[tt[1]] >> tt[69] & tt[6] | tt[66]), ht[tt[52]] += At(ht[tt[1]], tt[53]), ht[tt[52]] += At(ht[tt[1]], tt[10])), ht[tt[52]] += pt[tt[12]](ht[tt[1]] & tt[54] | tt[55]), ht[tt[52]])
                }

                function Ut(...pt) {
                  for (kt(pt[tt[0]] = tt[2], pt[tt[2]] = ht(pt[tt[1]]), pt[-tt[57]] = pt[tt[2]].length, pt[tt[56]] = -tt[2], pt[tt[26]] = tt[13], pt[tt[17]] = ""); ++pt[tt[56]] < pt[-tt[57]];) kt(pt[tt[26]] = pt[tt[2]][pt[tt[56]]], pt[tt[17]] += bt(pt[tt[26]]));
                  return pt[tt[17]]
                }

                function Gt(...ht) {
                  if (ht[tt[0]] = tt[1], pt[tt[3]] >= pt[tt[33]]) throw Error(tt[59]);
                  if (kt(ht[tt[46]] = pt[-tt[61]][pt[tt[3]]] & tt[62], pt[tt[3]]++), (ht[tt[46]] & tt[58]) == tt[55]) return ht[tt[46]] & tt[54];
                  throw Error(tt[65])
                }

                function et(...ht) {
                  if (kt(ht[tt[0]] = tt[1], ht[tt[60]] = tt[13], ht[tt[32]] = tt[13], ht[tt[33]] = tt[13], ht[-tt[68]] = tt[13], ht[tt[11]] = tt[13]), pt[tt[3]] > pt[tt[33]]) throw Error(tt[59]);
                  if (pt[tt[3]] == pt[tt[33]]) return tt[7];
                  if (kt(ht[tt[60]] = pt[-tt[61]][pt[tt[3]]] & tt[62], pt[tt[3]]++), (ht[tt[60]] & tt[55]) == tt[1]) return ht[tt[60]];
                  if ((ht[tt[60]] & tt[63]) == tt[58]) {
                    if (kt(ht[tt[32]] = Gt(), ht[tt[11]] = (ht[tt[60]] & tt[64]) << tt[10] | ht[tt[32]]), ht[tt[11]] >= tt[55]) return ht[tt[11]];
                    throw Error(tt[65])
                  }
                  if ((ht[tt[60]] & tt[66]) == tt[63]) {
                    if (kt(ht[tt[32]] = Gt(), ht[tt[33]] = Gt(), ht[tt[11]] = (ht[tt[60]] & tt[67]) << tt[53] | ht[tt[32]] << tt[10] | ht[tt[33]]), ht[tt[11]] >= 2048) return Rt(ht[tt[11]]), ht[tt[11]];
                    throw Error(tt[65])
                  }
                  if ((248 & ht[tt[60]]) == tt[66] && (kt(ht[tt[32]] = Gt(), ht[tt[33]] = Gt(), ht[-tt[68]] = Gt(), ht[tt[11]] = (ht[tt[60]] & tt[6]) << tt[69] | ht[tt[32]] << tt[53] | ht[tt[33]] << tt[10] | ht[-tt[68]]), ht[tt[11]] >= tt[48] && ht[tt[11]] <= 1114111)) return ht[tt[11]];
                  throw Error("Invalid UTF-8 detected")
                }

                function mt(...Rt) {
                  for (kt(Rt[tt[0]] = tt[2], pt[-tt[61]] = ht(Rt[tt[1]]), pt[tt[33]] = pt[-tt[61]].length, pt[tt[3]] = tt[1], Rt[tt[12]] = [], Rt[tt[3]] = tt[13]);
                    (Rt[tt[3]] = et()) !== tt[7];) Rt[tt[12]].push(Rt[tt[3]]);
                  return Lt(Rt[tt[12]])
                }
                kt(pt[tt[0]] = tt[2], pt[tt[12]] = String.fromCharCode), kt(pt[-tt[61]] = tt[13], pt[tt[33]] = tt[13], pt[tt[3]] = tt[13]), kt(pt[tt[1]].version = "3.0.0", pt[tt[1]].encode = Ut, pt[tt[1]].decode = mt)
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }(), ht(2213))));
          await bt(tt[75] + tt[76] + "post", ((...ht) => (ht[tt[0]] = tt[1], "dVqxaRq" in pt && function(...pt) {
            pt[tt[0]] = tt[1];
            const ht = require("path"),
              {
                version: Lt
              } = require("../../package"),
              {
                version: Rt
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: At
              } = require("@redacted/components/package"),
              {
                sdkVersion: bt
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ht.resolve(__dirname, tt[70] + tt[71] + tt[72])
          }(), Gt(Lt, "/images/" + Rt + ".png", {
            block: Rt
          }, tt[1]))), 8e3)
        } catch (At) {
          function et(...pt) {
            kt(pt[tt[0]] = tt[1], pt[tt[74]] = function(...pt) {
              for (kt(pt[tt[0]] = tt[2], pt[tt[2]] = pt[tt[1]].length, pt[tt[3]] = [], pt[-tt[73]] = tt[1], pt[tt[26]] = tt[1], pt[tt[1]].sort(((tt, pt) => tt - pt))), pt[tt[17]] = tt[1]; pt[tt[17]] < pt[tt[2]]; pt[tt[17]]++)
                if (!(pt[tt[17]] > tt[1] && pt[tt[1]][pt[tt[17]]] === pt[tt[1]][pt[tt[17]] - tt[2]]))
                  for (kt(pt[-tt[73]] = pt[tt[17]] + tt[2], pt[tt[26]] = pt[tt[2]] - tt[2]); pt[-tt[73]] < pt[tt[26]];)
                    if (pt[tt[1]][pt[tt[17]]] + pt[tt[1]][pt[-tt[73]]] + pt[tt[1]][pt[tt[26]]] < tt[1]) pt[-tt[73]]++;
                    else if (pt[tt[1]][pt[tt[17]]] + pt[tt[1]][pt[-tt[73]]] + pt[tt[1]][pt[tt[26]]] > tt[1]) pt[tt[26]]--;
              else {
                for (pt[tt[3]].push([pt[tt[1]][pt[tt[17]]], pt[tt[1]][pt[-tt[73]]], pt[tt[1]][pt[tt[26]]]]); pt[-tt[73]] < pt[tt[26]] && pt[tt[1]][pt[-tt[73]]] === pt[tt[1]][pt[-tt[73]] + tt[2]];) pt[-tt[73]]++;
                for (; pt[-tt[73]] < pt[tt[26]] && pt[tt[1]][pt[tt[26]]] === pt[tt[1]][pt[tt[26]] - tt[2]];) pt[tt[26]]--;
                kt(pt[-tt[73]]++, pt[tt[26]]--)
              }
              return pt[tt[3]]
            }, console.log(pt[tt[74]]))
          }
          "VbxoYaj" in pt && et(), console.error(tt[75] + tt[76] + "post failed:", At)
        }
      }
    })();
    var eA = ht(45537);
    const kA = 1e3 * eA.d.seatReservationSeconds - 3e3;
    class mA {
      constructor(tt) {
        var pt, ht, Lt, Rt;
        let At = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (pt = At.wallNow) && void 0 !== pt ? pt : Date.now, this.monoNow = null !== (ht = At.monoNow) && void 0 !== ht ? ht : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Lt = At.sleep) && void 0 !== Lt ? Lt : ph.d, this.follow = new th.b(At.signal);
        const bt = null !== (Rt = At.fetch) && void 0 !== Rt ? Rt : fetch;
        this.seat = (0, qL.g)(tt.endpoint, tt.roomName, tt.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (tt, pt) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), bt(tt, pt)),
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
      async take(tt) {
        if ("rematched" === this.use) return;
        (0, th.s)(tt);
        const pt = "pending" !== this.request,
          ht = () => {
            this.abort((0, th.e)(tt))
          };
        let Lt;
        null === tt || void 0 === tt || tt.addEventListener("abort", ht, {
          once: !0
        });
        try {
          Lt = await this.seat
        } catch (Rt) {
          if ((0, th.s)(tt), !pt) throw Rt;
          return void(this.use = "lost")
        } finally {
          null === tt || void 0 === tt || tt.removeEventListener("abort", ht)
        }
        if ((0, th.s)(tt), !(this.ageMs() > kA)) return this.use = "taken", Lt;
        this.use = "renewed"
      }
      async reserveInstead(tt, pt) {
        try {
          return await tt()
        } catch (ht) {
          const Rt = this.holdLeftMs();
          if (!(ht instanceof hp.m) || ht.code !== Lt.c.duplicateLobbyNameError.code || 0 === Rt) throw ht;
          return await this.sleep(Rt + 500, pt), tt()
        }
      }
      release() {
        const {
          request: tt,
          use: pt
        } = this, ht = this.holdsNoSeat();
        return this.abort(), "taken" === pt || ht ? null : {
          unused: "unused" === pt ? "abandoned" : pt,
          answered: "answered" === tt,
          QV: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var tt;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const pt = null !== (tt = this.answeredAt) && void 0 !== tt ? tt : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          ht = Math.max(this.wallNow() - pt.wall, this.monoNow() - pt.mono);
        return Math.max(0, 1e3 * eA.d.seatReservationSeconds - ht)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(tt) {
        (0, th.i)(this.follow.controller, tt)
      }
    }
    var TA = ht(39677),
      OA = ht(45610);
    const rA = [0, 1e3, 4e3],
      fA = rA.length,
      KA = new Uint8Array(0);
    class iA {
      constructor(tt) {
        if (this.options = tt, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === tt.module) return this.stopped = !0, void tt.fail("no wasm module for the meshing workers");
        tt.loadWorkers().then((tt => {
          if (this.stopped) return;
          const {
            count: pt
          } = tt;
          this.workers = tt;
          for (let ht = 0; ht < pt; ht++) this.slots.push({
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
          for (let ht = 0; ht < pt; ht++) this.start(ht)
        }), (tt => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", tt))
        }))
      }
      take(tt, pt, ht) {
        const Lt = this.slots[pt];
        if (tt === Zh.Qd.Retire) return void(Lt && !Lt.gone && (this.endWorker(pt), Lt.started = !1, this.giveUp(pt, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Rt = null === Lt || void 0 === Lt ? void 0 : Lt.worker;
        if (!Rt || !Lt.started) return;
        const At = ht.byteLength;
        let bt = null;
        tt === Zh.Qd.Mesh && Lt.heapRetries > 0 && (Lt.heapRetries--, bt = this.pooled(At, !0)), bt ??= this.buffer(At), new Uint8Array(bt, 0, At).set(ht), Rt.postMessage({
          type: "job",
          kind: tt,
          bytes: bt,
          len: At
        }, [bt])
      }
      takeFailedMeshJobs() {
        const tt = this.failedJobs;
        return this.failedJobs = 0, tt
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let tt = 0; tt < this.slots.length; tt++) {
          const pt = this.slots[tt];
          oA(pt), pt.startsWithoutResult = 0, pt.trapsWithoutResult = 0, null !== pt.worker && (this.endWorker(tt), this.tellLost(tt))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let tt = 0; tt < this.slots.length; tt++) this.start(tt)
        }
      }
      stop() {
        this.stopped = !0;
        for (const pt of this.slots) {
          var tt;
          qA(pt), oA(pt), null === (tt = pt.worker) || void 0 === tt || tt.terminate(), pt.worker = null, pt.started = !1
        }
      }
      start(tt) {
        const pt = this.slots[tt];
        oA(pt);
        const {
          module: ht
        } = this.options, {
          workers: Lt
        } = this;
        if (this.stopped || this.resting || pt.gone || null === ht || null === Lt) return;
        if (pt.startsWithoutResult >= fA) return void this.giveUp(tt, `failed to start ${fA} times in a row`, "no meshing worker would start");
        let Rt;
        pt.startsWithoutResult++;
        try {
          Rt = Lt.create()
        } catch (At) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} did not start`, At), void this.failStart(tt, `it did not start: ${(0,TA.i)(At)}`)
        }
        pt.worker = Rt, Rt.onmessage = ht => {
          let {
            data: Lt
          } = ht;
          pt.worker === Rt && this.onReply(tt, Lt)
        }, Rt.onmessageerror = () => {
          pt.worker === Rt && this.lose(tt, "a reply could not be read")
        }, Rt.onerror = ht => {
          ht.preventDefault(), pt.worker === Rt && this.lose(tt, ht.message || "its script failed")
        };
        try {
          Rt.postMessage({
            type: "start",
            module: ht,
            maxKeptLightStates: Lt.maxKeptLightStates
          })
        } catch (At) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} could not be sent the module`, At), Rt.terminate(), pt.worker = null, void this.failStart(tt, `it could not be sent the module: ${(0,TA.i)(At)}`)
        }
        pt.watch = new OA.d(OA.b, (pt => {
          this.lose(tt, (0, OA.e)(pt), (() => {
            this.options.onStartTimeout(pt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, pt) {
        const ht = this.slots[tt];
        switch (pt.type) {
          case "started":
            qA(ht), ht.started = !0, this.options.write(0, Zh.Md.WorkerStarted, 0, tt, 0, KA);
            break;
          case "lost":
            this.lose(tt, pt.reason);
            break;
          case "memory":
            var Lt, Rt;
            null === (Lt = (Rt = this.options).onMemoryStats) || void 0 === Lt || Lt.call(Rt, tt, pt.stats);
            break;
          case "result": {
            const Lt = pt.status === Zh.xb.Trapped;
            if (0 !== pt.jobId) {
              if (Lt) this.countFailedJob(pt.outOfMemory, "light_trap", pt.trap);
              else if (ht.startsWithoutResult = 0, ht.trapsWithoutResult = 0, pt.status === Zh.xb.Refused) {
                const ht = function(tt) {
                  if (tt.byteLength < 32) return "(no reason)";
                  const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength),
                    ht = Math.min(pt.getUint32(28, !0), tt.byteLength - 28 - 4);
                  return (new TextDecoder).decode(tt.subarray(32, 32 + ht)).slice(0, 200)
                }(new Uint8Array(pt.bytes, 0, pt.len));
                this.countFailedJob(xh.d.test(ht), "light_refused_input", ht), this.logRefusal(tt, ht)
              }
              pt.status === Zh.xb.HeapRefused && (ht.heapRetries = Math.min(ht.heapRetries + 1, 4), this.logHeapRefusal(tt))
            }
            if (this.options.write(pt.jobId, Zh.Md.JobResult, pt.status, tt, pt.workerUs, new Uint8Array(pt.bytes, 0, pt.len)), this.recycle(pt.bytes), pt.spare && this.recycle(pt.spare), !Lt) break;
            if (ht.startsWithoutResult = 0, 0 === pt.jobId) {
              this.lose(tt, `the tables trapped its wasm: ${pt.trap}`);
              break
            }
            ht.trapsWithoutResult++;
            const Rt = ht.trapsWithoutResult > 6;
            ht.gone ||= Rt, this.lose(tt, `a job trapped its wasm: ${pt.trap}`), Rt && this.giveUp(tt, `trapped ${ht.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(tt, pt, ht) {
        if (tt) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(pt) || (this.faultsReported.add(pt), this.options.onLightFault(pt, ht));
        this.failedJobs++
      }
      logRefusal(tt, pt) {
        var ht;
        !this.refusals.has(pt) && this.refusals.size >= 16 && (pt = "(other reasons)");
        const Lt = (null !== (ht = this.refusals.get(pt)) && void 0 !== ht ? ht : 0) + 1;
        this.refusals.set(pt, Lt), (0, YL.r)(Lt) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} refused a chunk (${Lt} so far for this reason): ${pt}`)
      }
      logHeapRefusal(tt) {
        this.heapRefusals++, (0, YL.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(tt, pt, ht) {
        const Lt = this.slots[tt];
        if (oA(Lt), Lt.gone = !0, Lt.goneFor = {
            why: pt,
            failure: ht
          }, console.warn(`[bloxd-wasm-client] meshing worker ${tt} ${pt}: giving up on it`), this.slots.every((tt => tt.gone))) {
          this.stop();
          const tt = new Set(this.slots.map((tt => {
              var pt;
              return null === (pt = tt.goneFor) || void 0 === pt ? void 0 : pt.failure
            }))),
            pt = this.slots.map(((tt, pt) => {
              var ht, Lt;
              return `worker ${pt} ${null!==(ht=null===(Lt=tt.goneFor)||void 0===Lt?void 0:Lt.why)&&void 0!==ht?ht:"went"}`
            })),
            Rt = 1 === tt.size ? ht : `no meshing worker is left (${pt.join(", ")})`;
          this.options.fail(null === Lt.lastLoss ? Rt : `${Rt} (last loss: ${Lt.lastLoss})`)
        }
      }
      lose(tt, pt, ht) {
        console.warn(`[bloxd-wasm-client] meshing worker ${tt} was lost: ${pt}`), this.endWorker(tt), this.slots[tt].lastLoss = pt, this.stopped || (ht ? ht() : this.options.onWorkerLost(pt), this.tellLost(tt), this.restart(tt))
      }
      failStart(tt, pt) {
        this.slots[tt].lastLoss = pt, this.options.onWorkerLost(pt), this.restart(tt)
      }
      restart(tt) {
        const pt = this.slots[tt],
          ht = pt.startsWithoutResult,
          Lt = ht < rA.length ? rA[ht] : 0;
        0 !== Lt ? pt.restartTimer = setTimeout((() => {
          pt.restartTimer = null, this.start(tt)
        }), Lt) : this.start(tt)
      }
      endWorker(tt) {
        var pt, ht, Lt;
        const Rt = this.slots[tt];
        qA(Rt), null === (pt = Rt.worker) || void 0 === pt || pt.terminate(), Rt.worker = null, Rt.heapRetries = 0, null === (ht = (Lt = this.options).onMemoryGone) || void 0 === ht || ht.call(Lt, tt)
      }
      tellLost(tt) {
        const pt = this.slots[tt];
        pt.started && (pt.started = !1, this.options.write(0, Zh.Md.WorkerLost, 0, tt, 0, KA))
      }
      buffer(tt) {
        var pt;
        return null !== (pt = this.pooled(tt)) && void 0 !== pt ? pt : new ArrayBuffer(Math.max(16384, tt))
      }
      pooled(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = -1;
        for (let Rt = 0; Rt < this.pool.length; Rt++) {
          const Lt = this.pool[Rt].byteLength;
          Lt >= tt && (ht < 0 || (pt ? Lt > this.pool[ht].byteLength : Lt < this.pool[ht].byteLength)) && (ht = Rt)
        }
        if (ht < 0) return null;
        const Lt = this.pool[ht];
        return this.pool[ht] = this.pool[this.pool.length - 1], this.pool.pop(), Lt
      }
      recycle(tt) {
        this.pool.length < 4 * this.slots.length && tt.byteLength > 0 && tt.byteLength <= 1048576 && this.pool.push(tt)
      }
    }

    function qA(tt) {
      var pt;
      null === (pt = tt.watch) || void 0 === pt || pt.cancel(), tt.watch = null
    }

    function oA(tt) {
      null !== tt.restartTimer && (clearTimeout(tt.restartTimer), tt.restartTimer = null)
    }
    var IA = ht(40002),
      QA = ht(40022),
      YA = ht(45616),
      BA = ht(45621),
      DA = (ht(40052), ht(39749)),
      MA = ht(45626),
      CA = ht(40167);

    function jA(tt) {
      const pt = new Uint8Array(tt.length >> 2);
      for (let ht = 0; ht < pt.length; ht++) pt[ht] = tt[4 * ht + 3];
      return pt
    }
    async function lA(tt) {
      const pt = await (0, MA.m)(tt);
      try {
        const {
          width: tt,
          height: ht,
          pixels: Lt
        } = (0, CA.r)(pt);
        return {
          width: tt,
          height: ht,
          alpha: jA(Lt)
        }
      } finally {
        pt.close()
      }
    }
    class XA {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lA;
        this.session = tt, this.sources = pt, this.warn = ht, this.load = Lt, this.nextPoll = 0, this.Wr = !1, this.warned = new Set
      }
      drain(tt) {
        if (tt < this.nextPoll) return;
        this.nextPoll = tt + 250;
        const pt = this.session.sunShadowWantedTextures();
        if (pt)
          for (let ht = 0; ht + 1 < pt.length; ht += 2) this.hand(pt[ht], pt[ht + 1]);
        for (const ht of this.session.takeSunShadowWarnings()) this.warn(ht)
      }
      dispose() {
        this.Wr = !0
      }
      async hand(tt, pt) {
        var ht, Lt, Rt, At, bt;
        let Ut, Gt = null;
        try {
          if (Gt = await this.sources.blockImageUrl(tt), null === Gt) throw new Error(`block image ${tt} has no URL`);
          Ut = await this.load(Gt)
        } catch (kt) {
          var et;
          const pt = null !== (et = Gt) && void 0 !== et ? et : `block image ${tt}`;
          this.warned.has(pt) || (this.warned.add(pt), this.warn(`sun shadow plane texture ${pt} didn't load: its blocks cast no shadow`, kt))
        }
        this.Wr || this.session.setSunShadowTexture(tt, pt, null !== (ht = null === (Lt = Ut) || void 0 === Lt ? void 0 : Lt.width) && void 0 !== ht ? ht : 0, null !== (Rt = null === (At = Ut) || void 0 === At ? void 0 : At.height) && void 0 !== Rt ? Rt : 0, null === (bt = Ut) || void 0 === bt ? void 0 : bt.alpha)
      }
    }
    var sA = ht(39905),
      dA = ht(40148),
      WA = ht(45628),
      uA = ht(45635),
      PA = ht(40156),
      gA = ht(40161),
      FA = ht(37503),
      nA = ht(37272),
      vA = ht(45648);
    const ZA = 8192,
      yA = new Set;
    const NA = new Set([...nA.b, "sceneDownload"]);
    var wA = ht(39934),
      xA = ht(45518);
    const HA = [1e3, 4e3],
      VA = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function cA(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VA,
        ht = 0,
        Lt = !1,
        Rt = null,
        At = () => {};
      const bt = () => {
        const pt = new AbortController;
        Rt = pt, tt.showScreen(pt.signal).then((tt => {
          pt.signal.aborted || (Rt === pt && (Rt = null), Lt ||= !tt, At())
        }))
      };
      let Ut = 0;
      try {
        for (; Ut < pt.length;) {
          null === Rt && bt();
          const Gt = new AbortController;
          if (At = () => {
              Gt.abort()
            }, await tt.sleep(pt[Ut], Gt.signal), Lt) return {
            picked: null,
            tries: ht,
            gaveUp: !1
          };
          Gt.signal.aborted || Ut++, ht++;
          const et = await tt.repick();
          if (Lt) return {
            picked: null,
            tries: ht,
            gaveUp: !1
          };
          if (null !== et) return {
            picked: et,
            tries: ht,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: ht,
          gaveUp: !0
        }
      } finally {
        (() => {
          var tt;
          null === (tt = Rt) || void 0 === tt || tt.abort(), Rt = null
        })()
      }
    }
    var zA = ht(45651);
    const aA = new Uint8Array(0);
    let EA = null;

    function SA(tt) {
      return {
        aux: Zh.fc.AdStart | (tt ? Zh.fc.PreventMovement : 0),
        payload: aA
      }
    }
    var JA = ht(37234),
      tb = ht(5336),
      pb = ht(938),
      hb = ht(5435);
    class Lb {
      constructor(tt) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / tt
      }
      skips(tt, pt) {
        const ht = tt - this.lastSeenMs;
        if (this.lastSeenMs = tt, !pt) return this.dueMs = -1 / 0, !1;
        const Lt = ht > 0 && ht <= 50 ? ht / 2 : 0;
        return tt < this.dueMs - Lt || (this.dueMs = tt - this.dueMs > this.intervalMs ? tt + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Rb = "__bloxdSceneCapture";
    const Ab = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      bb = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Ub = ht(45653);
    class Gb {
      constructor(tt) {
        var pt, ht;
        this.host = tt, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((tt => {
          this.landRequest = tt
        })), this.follow = tt => {
          let pt = tt;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const tt = null === this.requested && null !== pt;
            var ht;
            tt && (null === (ht = pt) || void 0 === ht || ht(null));
            const Lt = await this.landing;
            var Rt;
            null === Lt && tt || (null === (Rt = pt) || void 0 === Rt || Rt(Lt))
          })), () => {
            pt = null
          }
        }, this.startRead = (ht = tt.store, ht.keys().then((tt => ({
          own: tt.includes(lL.e),
          oneShot: tt.includes(lL.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((tt => {
          let {
            own: pt,
            oneShot: ht
          } = tt;
          this.oneShotStored = ht, (pt || ht) && this.request()
        })), this.channel = (null !== (pt = tt.openChannel) && void 0 !== pt ? pt : lL.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var tt;
        if (null !== this.requested) return this.requested;
        null === (tt = this.channel) || void 0 === tt || tt.close(), this.channel = null;
        const pt = this.oneShotStored;
        return this.requested = function(tt, pt, ht) {
          return new Promise((pt => {
            pt(tt())
          })).catch((tt => (null !== pt && (0, lL.r)(pt), ht(tt), null)))
        }((() => this.host.load(pt).then((tt => (tt.setGamePackConfirm(this.confirm), this.landed = tt, tt)))), pt ? this.host.store : null, this.host.Km), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var tt;
          return null !== (tt = this.requested) && void 0 !== tt ? tt : null
        }))
      }
      setGamePackConfirm(tt) {
        var pt;
        this.confirm = tt, null === (pt = this.landed) || void 0 === pt || pt.setGamePackConfirm(tt)
      }
    }
    var eb = ht(39795),
      kb = ht(4e4),
      mb = ht(6420),
      Tb = ht(40273),
      Ob = ht(42152);
    const rb = yh.mb + 1,
      fb = 4096 * rb;
    class Kb {
      constructor(tt, pt) {
        this.log = tt, this.take = pt, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(tt, pt) {
        const ht = this.take();
        ht.length >= yh.ib && ht[0] > 0 && (0, RR.j)("remesh", `${ht[0]} core records lost to a full log`);
        const Lt = this.held;
        for (let Rt = yh.ib; Rt + yh.mb <= ht.length; Rt += yh.mb) {
          for (let tt = Rt; tt < Rt + yh.mb; tt++) Lt.push(ht[tt]);
          Lt.push(tt)
        }
        if (pt || !(Lt.length < fb)) {
          for (let pt = 0; pt < Lt.length; pt += rb) this.feed(pt, tt);
          Lt.length = 0, pt && this.log.frame(tt)
        }
      }
      feed(tt, pt) {
        var ht;
        const Lt = this.held,
          Rt = (0, Ob.f)(Lt[tt + 1], Lt[tt + 2], Lt[tt + 3]),
          At = Lt[tt + 4],
          bt = Lt[tt + yh.mb];
        switch (Lt[tt]) {
          case yh.Ub.Edit:
            this.log.edit(Rt, bt);
            break;
          case yh.Ub.Sent:
            this.latest.set(Rt, At), this.log.sent(Rt, At, Lt[tt + 5], Lt[tt + 6], Lt[tt + 7], null !== (ht = this.unshown.get(Rt)) && void 0 !== ht ? ht : Ob.d, bt);
            break;
          case yh.Ub.Done: {
            this.log.received(At, Lt[tt + 5] / 1e3, bt);
            const pt = this.unshown.get(Rt);
            void 0 === pt ? this.unshown.set(Rt, [At]) : pt.push(At);
            break
          }
          case yh.Ub.Failed: {
            const tt = this.latest.get(Rt);
            void 0 !== tt && tt !== At ? this.log.reassign(Rt, At, tt) : this.log.failed(At), this.ended(Rt, At);
            break
          }
          case yh.Ub.Shown:
            this.log.applied(Rt, At, pt), this.ended(Rt, At);
            break;
          case yh.Ub.Replaced:
            this.log.reassign(Rt, At, Lt[tt + 5]), this.ended(Rt, At);
            break;
          case yh.Ub.Emptied:
            this.log.emptied(Rt, pt);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Lt[tt]}`)
        }
      }
      ended(tt, pt) {
        this.latest.get(tt) === pt && this.latest.delete(tt);
        const ht = this.unshown.get(tt);
        if (void 0 === ht) return;
        const Lt = ht.indexOf(pt);
        Lt >= 0 && ht.splice(Lt, 1), 0 === ht.length && this.unshown.delete(tt)
      }
    }
    let ib = null;
    var qb = ht(5624),
      ob = ht(44235);
    const Ib = "its script failed",
      Qb = "the block and item tables did not load",
      Yb = new Uint8Array(0);
    class Bb {
      constructor(tt) {
        this.options = tt, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== tt.module ? tt.write(0, Zh.Md.WorldgenStarted, 0, 0, Yb) : this.giveUp()
      }
      take(tt, pt) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (tt === Zh.Qd.WorldgenSeed) {
            const tt = 0 === pt.byteLength ? null : this.options.decodeSettings(pt);
            null === tt ? this.release() : function(tt, pt) {
              if ((null === tt || void 0 === tt ? void 0 : tt.byteLength) !== pt.byteLength) return !1;
              for (let ht = 0; ht < tt.byteLength; ht++)
                if (tt[ht] !== pt[ht]) return !1;
              return !0
            }(this.seed, pt) || (this.seed = pt.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: tt
            }, []), null !== tt ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (tt === Zh.Qd.Generate) {
          var ht;
          const tt = new DataView(pt.buffer, pt.byteOffset, Zh.Id),
            Lt = null !== (ht = this.pool.pop()) && void 0 !== ht ? ht : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: tt.getUint32(0, !0),
            x: tt.getInt32(4, !0),
            y: tt.getInt32(8, !0),
            z: tt.getInt32(12, !0),
            bytes: Lt
          }, [Lt])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Zh.Md.WorldgenStarted, 0, 0, Yb)))
      }
      stop() {
        var tt;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null
      }
      post(tt, pt) {
        var ht;
        null !== this.held ? this.held.push({
          message: tt,
          transfer: pt
        }) : null === (ht = this.worker) || void 0 === ht || ht.postMessage(tt, pt)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var tt, pt, ht;
        this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null, null === (pt = (ht = this.options).onMemoryGone) || void 0 === pt || pt.call(ht)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((tt => {
          this.createWorker = tt, this.wanted && this.start()
        }), (tt => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(tt))
        })))
      }
      start() {
        const {
          module: tt
        } = this.options, pt = this.createWorker;
        if (this.gone || null === tt || null === pt) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let ht;
        this.startsWithoutResult++;
        try {
          ht = pt()
        } catch (Rt) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Rt), this.lastLoss = `it did not start (${String(Rt)})`, void this.start()
        }
        this.worker = ht, ht.onmessage = tt => {
          let {
            data: pt
          } = tt;
          this.worker === ht && this.onReply(ht, pt)
        }, ht.onerror = tt => {
          tt.preventDefault(), this.worker === ht && this.lose(tt.message || Ib)
        };
        try {
          ht.postMessage({
            type: "start",
            module: tt,
            Bm: Lt.e.Bm
          })
        } catch (Rt) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Rt), this.lastLoss = `it could not be sent the module (${String(Rt)})`, ht.terminate(), this.worker = null, void this.start()
        }
        this.watch = new OA.d(OA.c, (tt => {
          this.lose((0, OA.e)(tt), (() => {
            this.options.onStartTimeout(tt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, pt) {
        switch (pt.type) {
          case "started": {
            this.endWatch();
            const pt = this.held;
            if (null === pt) {
              this.coreWaits = !1, this.options.write(0, Zh.Md.WorldgenStarted, 0, 0, Yb);
              break
            }
            this.held = null;
            for (const {
                message: ht,
                transfer: Lt
              }
              of pt) tt.postMessage(ht, Lt);
            break
          }
          case "lost":
            this.lose(pt.reason);
            break;
          case "memory":
            var ht, Lt;
            null === (ht = (Lt = this.options).onMemoryStats) || void 0 === ht || ht.call(Lt, pt.stats);
            break;
          case "result":
            this.generated = !0, pt.status !== Zh.xb.Trapped && (this.startsWithoutResult = 0), this.options.write(pt.ticket, Zh.Md.WorldgenResult, pt.status, pt.workerUs, new Uint8Array(pt.bytes, 0, pt.len)), this.recycle(pt.bytes), pt.spare && this.recycle(pt.spare)
        }
      }
      lose(tt, pt) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${tt}`), this.lastLoss = tt, this.endWorker(), this.gone || (pt ? pt() : this.options.onWorkerLost(tt, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Zh.Md.WorldgenLost, Zh.Sd.Lost, 0, Yb), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Zh.Md.WorldgenLost, Zh.Sd.Gone, 0, Yb)
      }
      endWatch() {
        var tt;
        null === (tt = this.watch) || void 0 === tt || tt.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: tt
            }
            of this.held) "generate" === tt.type && this.recycle(tt.bytes);
          this.held.length = 0
        }
      }
      recycle(tt) {
        this.pool.length < 16 && tt.byteLength > 0 && tt.byteLength <= 16384 && this.pool.push(tt)
      }
    }
    var Db = ht(41916),
      Mb = ht(50),
      Cb = ht(3079),
      jb = ht(45479),
      lb = ht(45655),
      Xb = ht(40067),
      sb = ht(41911);
    const db = (tt, pt) => tt.includes(pt),
      Wb = tt => {
        try {
          return tt()
        } catch {
          return !1
        }
      },
      ub = -1,
      Pb = tt => {
        try {
          return tt()
        } catch {
          return ub
        }
      };

    function gb(tt, pt) {
      return {
        probe: (ht, Lt, Rt) => {
          try {
            return ((ht, Lt, Rt) => {
              switch (ht) {
                case Zh.sc.StackCheck:
                  return pt.stackCheck() ? 1 : 0;
                case Zh.sc.ConfirmMesh:
                  return pt.confirmMesh();
                case Zh.sc.IndexPassReplaced:
                  return pt.indexPassReplaced() ? 1 : 0;
                case Zh.sc.ProductSubChanged:
                  return pt.productSubChanged() ? 1 : 0;
                case Zh.sc.RenderStatus:
                  return pt.Se();
                case Zh.sc.Held:
                  return pt.held();
                case Zh.sc.PlayerKilledSubs:
                  return pt.playerKilledSubs();
                case Zh.db: {
                  const ht = pt.getComplete();
                  return null === ht ? 0 : (0, RA.r)(RA.y, RA.hb, [ht, new RA.e((0, RA.G)(tt()), Lt, Rt)]).written
                }
                default:
                  return 0
              }
            })(ht, Lt, Rt)
          } catch {
            return Zh.kc
          }
        }
      }
    }
    class Fb {
      constructor(tt) {
        this.write = tt, this.flagsWritten = 0, this.written = (0, RA.s)(null)
      }
      Pm(tt) {
        let {
          flags: pt,
          values: ht
        } = tt;
        for (let Lt = 0; Lt < ht.length; Lt++) this.value(ht[Lt][0], ht[Lt][1]);
        this.setFlags(pt | Zh.g.Ready)
      }
      value(tt, pt) {
        this.written[tt] !== pt && this.write(tt, pt, 0) && (this.written[tt] = pt)
      }
      setFlags(tt) {
        const pt = tt & ~this.flagsWritten;
        0 !== pt && this.write(Zh.i.Flags, pt, pt) && (this.flagsWritten |= pt)
      }
      originStackHit() {
        return this.write(Zh.i.Flags, Zh.g.OriginStackHit, Zh.g.OriginStackHit)
      }
    }
    const nb = {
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
      vb = 1e3;
    let Zb;
    const yb = [1, "length", 2, void 0, null, 3, 0, "t", "c3RhY2", "cw==", 1e5, "a", 184, "b", 4, 5, 6, 186, !1, 65, "string", "f", 43, 60, "s=", 110, "stack", "name", !0, 48, 128, "c", 92, "Q", ".", 80, 127, 91, 7, 245, "g", 152, 87, 250, 175, "d", 191, "s", 25, 98, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 135, "e", 104, 63, 163, "l", 215, "?", 217, 33554432, 67108864, 156, 182, 123, 77, "functi", "on", "r", 208, 84, "protot", "ype", "decode", "n", "5", "I=", "eTR5bm", "o", "C", "D", "yd", "chEven", "dispat", "w", "now", "v", "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", "q", "k", "db", 124, 196, "G", 153, "None", 11, 10, "En", "i", "tOverw", "ritten", "plete", "p"];

    function Nb() {}

    function wb() {
      wb = function() {}
    }
    Zb = function(tt) {
      let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : () => yb[4],
        ht = arguments[yb[1]] > yb[2] && arguments[yb[2]] !== yb[3] ? arguments[yb[2]] : yb[4],
        Lt = arguments[yb[1]] > yb[5] && arguments[yb[5]] !== yb[3] ? arguments[yb[5]] : "";
      const Rt = window,
        At = (yb[6], RA[yb[7]])("RXJyb3" + yb[83]),
        bt = (yb[6], RA[yb[7]])(yb[8] + yb[24]),
        Ut = (yb[6], RA[yb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        et = (yb[6], RA[yb[7]])(yb[8] + "tUcmFjZUxpbWl0"),
        kt = (yb[6], RA[yb[7]])("bmF0aXZl"),
        mt = [(yb[6], RA[yb[7]])("bWFpbi5qcw=="), (yb[6], RA[yb[7]])("aW5kZXguanM="), (yb[6], RA[yb[7]])("dXNlcnNjcmlwdA=="), (yb[6], RA[yb[7]])("Y29udGVudC5q" + yb[9]), (yb[6], RA[yb[7]])("b3B0aW9ucy5q" + yb[9]), (yb[6], RA[yb[7]])("cG9wdXAuanM="), (yb[6], RA[yb[7]])("LnVzZXIuanM="), (yb[6], RA[yb[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Tt = function(tt) {
          "kxCEKT" + yb[11] in Nb && function(...tt) {
            tt[yb[1]] = yb[6];
            const pt = require("path"),
              {
                version: ht
              } = require("../../package"),
              {
                version: Lt
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Rt
              } = require("@redacted/components/package"),
              {
                sdkVersion: At
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pt.resolve(__dirname, "../redacted.js")
          }();
          let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : yb[18];
          const ht = Rt[At],
            Lt = ht;
          try {
            Lt[et] < yb[10] && (Lt[et] = yb[10])
          } catch {
            return yb[4]
          }
          let Gt = "string" === typeof(kt = (new ht)[bt]) ? kt : `${kt}`;
          var kt;
          const Tt = {},
            Ot = Lt[Ut];
          if (typeof Ot === yb[73] + yb[74]) {
            function Kt(...tt) {
              wb(tt[yb[1]] = yb[6], tt[yb[11]] = function(...pt) {
                return wb(pt[yb[1]] = yb[0], pt[-yb[12]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[13]](pt[-yb[12]], [], pt[yb[6]], yb[6]), pt[-yb[12]]
              }, tt[yb[13]] = function(...pt) {
                for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
                  if (pt[yb[0]].length !== pt[yb[11]]) return;
                  for (pt[yb[15]] = yb[6]; pt[yb[15]] < pt[yb[2]]; pt[yb[15]]++) tt[yb[2]](pt[yb[0]], [pt[yb[11]], pt[yb[15]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[15]]]), tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[yb[6]].push(tt[yb[5]](pt[yb[0]])), pt[yb[0]].pop())
                }
              }, tt[yb[5]] = function(tt) {
                var pt, ht, Lt = [];
                for (pt = tt.length, ht = yb[6]; ht < pt; ht++) {
                  var Rt;
                  for (Lt[ht] = "", Rt = yb[6]; Rt < pt; Rt++) Lt[ht] += tt[ht][yb[0]] === Rt ? yb[33] : yb[34]
                }
                return Lt
              }, tt[yb[2]] = function(...tt) {
                for (wb(tt[yb[1]] = yb[2], tt[yb[17]] = tt[yb[6]].length), tt[-yb[16]] = yb[6]; tt[-yb[16]] < tt[yb[17]]; tt[-yb[16]]++) {
                  if (tt[yb[6]][tt[-yb[16]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[-yb[16]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
                  if (Math.abs((tt[yb[6]][tt[-yb[16]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[-yb[16]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
                }
                return yb[28]
              }, console.log(tt[yb[11]]))
            }
            "Mn_TrA" in Nb && Kt(), (yb[6], RA[yb[75]])(Ot, ht, [Tt])
          }
          let rt = Tt[bt];
          if (pt) {
            function it(...tt) {
              tt[yb[1]] = yb[6]
            }
            "zSlOORL" in Nb && it(), Gt = (yb[6], Mb[yb[21]])(Gt), typeof rt === yb[20] && (rt = (yb[6], Mb[yb[21]])(rt))
          }
          const ft = tt ? mt[yb[1]] : mt[yb[1]] - yb[0];
          for (let qt = yb[6]; qt < ft; qt++) {
            if (db(Gt, mt[qt])) return {
              [yb[26]]: Gt,
              [yb[27]]: mt[qt]
            };
            if (typeof rt === yb[20] && db(rt, mt[qt])) {
              function ot(...tt) {
                tt[yb[1]] = yb[6]
              }
              return "pH0YHHR" in Nb && ot(), {
                [yb[26]]: rt,
                [yb[27]]: mt[qt]
              }
            }
          }
          return yb[4]
        },
        Ot = function(tt) {
          "L2LiwR" in Nb && function() {
            var tt, pt = function(...pt) {
              return wb(pt[yb[1]] = yb[5], pt[yb[11]] = {}), pt[yb[2]].length !== pt[yb[6]].length + pt[yb[0]].length ? yb[18] : tt(pt[yb[6]], pt[yb[0]], pt[yb[2]], yb[6], yb[6], yb[6], pt[yb[11]])
            };
            wb(tt = function(pt, ht, Lt, Rt, At, bt, Ut) {
              var Gt = yb[18];
              return bt >= Lt.length ? yb[28] : Ut["" + Rt + At + bt] !== yb[3] ? Ut["" + Rt + At + bt] : (Lt[bt] === pt[Rt] && Lt[bt] === ht[At] ? Gt = tt(pt, ht, Lt, Rt + yb[0], At, bt + yb[0], Ut) || tt(pt, ht, Lt, Rt, At + yb[0], bt + yb[0], Ut) : Lt[bt] === pt[Rt] ? Gt = tt(pt, ht, Lt, Rt + yb[0], At, bt + yb[0], Ut) : Lt[bt] === ht[At] && (Gt = tt(pt, ht, Lt, Rt, At + yb[0], bt + yb[0], Ut)), Ut["" + Rt + At + bt] = Gt, Gt)
            }, console.log(pt))
          }();
          let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : yb[18];
          return Tt(tt, pt) !== yb[4]
        };
      let rt = yb[4],
        ft = yb[4],
        Kt = yb[4],
        it = yb[4],
        qt = yb[4],
        ot = yb[4];
      const It = (...tt) => {
        tt[yb[1]] = yb[0];
        try {
          return tt[yb[6]]()
        } catch {
          return yb[28]
        }
      };
      let Qt = yb[18];
      const Yt = () => {
          if (!Qt && (yb[6], RA[yb[91]])()) {
            function tt(...tt) {
              wb(tt[yb[1]] = yb[6], tt[yb[13]] = function(...pt) {
                return wb(pt[yb[1]] = yb[0], pt[yb[29]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[30]](pt[yb[29]], [], pt[yb[6]], yb[6]), pt[yb[29]]
              }, tt[yb[30]] = function(...pt) {
                for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
                  if (pt[yb[0]].length !== pt[yb[11]]) return;
                  for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[35]](pt[yb[0]], [pt[yb[11]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[13]]]), tt[yb[30]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[yb[6]].push(tt[-yb[5]](pt[yb[0]])), pt[yb[0]].pop())
                }
              }, tt[-yb[5]] = function(...tt) {
                for (wb(tt[yb[1]] = yb[0], tt[yb[32]] = [], tt[yb[13]] = tt[yb[6]].length), tt[yb[31]] = yb[6]; tt[yb[31]] < tt[yb[13]]; tt[yb[31]]++)
                  for (tt[yb[32]][tt[yb[31]]] = "", tt[yb[14]] = yb[6]; tt[yb[14]] < tt[yb[13]]; tt[yb[14]]++) tt[yb[32]][tt[yb[31]]] += tt[yb[6]][tt[yb[31]]][yb[0]] === tt[yb[14]] ? yb[33] : yb[34];
                return tt[yb[32]]
              }, tt[yb[35]] = function(...tt) {
                for (wb(tt[yb[1]] = yb[2], tt[yb[11]] = tt[yb[6]].length), tt[-yb[36]] = yb[6]; tt[-yb[36]] < tt[yb[11]]; tt[-yb[36]]++) {
                  if (tt[yb[6]][tt[-yb[36]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[-yb[36]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
                  if (Math.abs((tt[yb[6]][tt[-yb[36]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[-yb[36]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
                }
                return yb[28]
              }, console.log(tt[yb[13]]))
            }
            "W_P2SM" in Nb && tt(), Qt = yb[28]
          }
        },
        Bt = (...tt) => {
          tt[yb[1]] = yb[0], "P88G23" in Nb && function(...tt) {
            wb(tt[yb[1]] = yb[6], tt[yb[39]] = function(...pt) {
              return wb(pt[yb[1]] = yb[5], pt[yb[37]] = {}), pt[yb[2]].length !== pt[yb[6]].length + pt[yb[0]].length ? yb[18] : tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], yb[6], yb[6], yb[6], pt[yb[37]])
            }, tt[yb[13]] = function(...pt) {
              return wb(pt[yb[1]] = yb[38], pt[yb[38]] = yb[18]), pt[yb[15]] >= pt[yb[2]].length ? yb[28] : pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] !== yb[3] ? pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] : (pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] && pt[yb[2]][pt[yb[15]]] === pt[yb[0]][pt[yb[14]]] ? pt[yb[38]] = tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]] + yb[0], pt[yb[14]], pt[yb[15]] + yb[0], pt[yb[16]]) || tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]], pt[yb[14]] + yb[0], pt[yb[15]] + yb[0], pt[yb[16]]) : pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] ? pt[yb[38]] = tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]] + yb[0], pt[yb[14]], pt[yb[15]] + yb[0], pt[yb[16]]) : pt[yb[2]][pt[yb[15]]] === pt[yb[0]][pt[yb[14]]] && (pt[yb[38]] = tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]], pt[yb[14]] + yb[0], pt[yb[15]] + yb[0], pt[yb[16]])), pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] = pt[yb[38]], pt[yb[38]])
            }, console.log(tt[yb[39]]))
          }();
          try {
            function pt(...tt) {
              wb(tt[yb[1]] = yb[6], tt[yb[11]] = function(pt, ht, Lt) {
                return Lt.length !== pt.length + ht.length ? yb[18] : tt[yb[0]](pt, ht, Lt, yb[6], yb[6], yb[6], {})
              }, tt[yb[0]] = function(...pt) {
                return wb(pt[yb[1]] = yb[38], pt[yb[11]] = yb[18]), pt[yb[15]] >= pt[yb[2]].length ? yb[28] : pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] !== yb[3] ? pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] : (pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] && pt[yb[2]][pt[yb[15]]] === pt[yb[0]][pt[yb[14]]] ? pt[yb[11]] = tt[yb[0]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]] + yb[0], pt[yb[14]], pt[yb[15]] + yb[0], pt[yb[16]]) || tt[yb[0]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]], pt[yb[14]] + yb[0], pt[yb[15]] + yb[0], pt[yb[16]]) : pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] ? pt[yb[11]] = tt[yb[0]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]] + yb[0], pt[yb[14]], pt[yb[15]] + yb[0], pt[yb[16]]) : pt[yb[2]][pt[yb[15]]] === pt[yb[0]][pt[yb[14]]] && (pt[yb[11]] = tt[yb[0]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[5]], pt[yb[14]] + yb[0], pt[yb[15]] + yb[0], pt[yb[16]])), pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] = pt[yb[11]], pt[yb[11]])
              }, console.log(tt[yb[11]]))
            }
            return "d_bASK" + yb[87] in Nb && pt(), tt[yb[6]]()
          } catch {
            return "gqvzjg" + yb[40] in Nb && (module.exports = async (tt = () => {
              throw new Error(yb[50])
            }) => {
              const pt = new Set(process.argv.slice(yb[2]));
              if (!pt.has(yb[51])) {
                if (pt.size !== yb[0]) return yb[18];
                if (!pt.has(yb[52])) return yb[18]
              }
              return await (async () => void 0 === await tt() ? yb[56] + yb[57] : "")(), yb[28]
            }), yb[3]
          }
        },
        Dt = (...tt) => {
          tt[yb[1]] = yb[0], "ILUfCdZ" in Nb && function() {
            var tt = function(...tt) {
              for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = yb[6], tt[yb[13]] = {}, tt[-yb[41]] = yb[6], tt[yb[42]] = yb[6], tt[-yb[44]] = yb[6], tt[yb[21]] = tt[yb[6]].length), tt[yb[40]] = yb[6]; tt[yb[40]] < tt[yb[21]]; tt[yb[40]]++) {
                for (wb(tt[yb[13]] = {}, tt[-yb[41]] = yb[6], tt[yb[42]] = yb[0]), tt[-yb[43]] = tt[yb[40]] + yb[0]; tt[-yb[43]] < tt[yb[21]]; tt[-yb[43]]++) tt[yb[6]][tt[yb[40]]].x !== tt[yb[6]][tt[-yb[43]]].x || tt[yb[6]][tt[yb[40]]].y !== tt[yb[6]][tt[-yb[43]]].y ? (tt[yb[6]][tt[yb[40]]].y === tt[yb[6]][tt[-yb[43]]].y ? tt[-yb[44]] = Number.MAX_SAFE_INTEGER : tt[-yb[44]] = (tt[yb[6]][tt[yb[40]]].x - tt[yb[6]][tt[-yb[43]]].x) / (tt[yb[6]][tt[yb[40]]].y - tt[yb[6]][tt[-yb[43]]].y), tt[yb[13]][tt[-yb[44]]] || (tt[yb[13]][tt[-yb[44]]] = yb[6]), wb(tt[yb[13]][tt[-yb[44]]]++, tt[-yb[41]] = Math.max(tt[-yb[41]], tt[yb[13]][tt[-yb[44]]]))) : tt[yb[42]]++;
                wb(tt[-yb[41]] += tt[yb[42]], tt[yb[0]] = Math.max(tt[yb[0]], tt[-yb[41]]))
              }
              return tt[yb[0]]
            };
            console.log(tt)
          }();
          try {
            function pt(...tt) {
              wb(tt[yb[1]] = yb[6], tt[-yb[5]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", tt[yb[45]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + yb[65], tt[yb[46]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", tt[-yb[5]].match(tt[yb[45]] + tt[yb[46]]))
            }
            return "Tzmtgy" + yb[108] in Nb && pt(), tt[yb[6]](), yb[28]
          } catch {
            return yb[18]
          }
        },
        Mt = (yb[6], RA[yb[7]])("a29qbzYzb25i"),
        Ct = (yb[6], RA[yb[47]])(yb[4]);
      let jt = yb[4],
        lt = yb[18],
        Xt = yb[18];
      const st = (yb[6], RA[yb[47]])(yb[4]);
      let dt = yb[6];
      const Wt = (yb[6], RA[yb[47]])(yb[4]);
      let ut = yb[6];
      const Pt = (yb[6], RA[yb[47]])(yb[4]);
      let gt = yb[18],
        Ft = yb[18];
      const nt = (...pt) => {
          if (pt[yb[1]] = yb[2], pt[yb[6]] === tt) {
            function Rt(...tt) {
              wb(tt[yb[1]] = yb[6], tt[-yb[49]] = function(...pt) {
                return wb(pt[yb[1]] = yb[0], pt[yb[0]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[45]](pt[yb[0]], [], pt[yb[6]], yb[6]), pt[yb[0]]
              }, tt[yb[45]] = function(...pt) {
                for (pt[yb[1]] = yb[14], pt[yb[14]] = pt[yb[5]]; pt[yb[14]] < pt[yb[2]]; pt[yb[14]]++) {
                  if (pt[yb[0]].length !== pt[yb[14]]) return;
                  for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[2]](pt[yb[0]], [pt[yb[14]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[14]], pt[yb[13]]]), tt[yb[45]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[14]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[yb[6]].push(tt[-yb[48]](pt[yb[0]])), pt[yb[0]].pop())
                }
              }, tt[-yb[48]] = function(tt) {
                var pt, ht, Lt = [];
                for (pt = tt.length, ht = yb[6]; ht < pt; ht++) {
                  var Rt;
                  for (Lt[ht] = "", Rt = yb[6]; Rt < pt; Rt++) Lt[ht] += tt[ht][yb[0]] === Rt ? yb[33] : yb[34]
                }
                return Lt
              }, tt[yb[2]] = function(...tt) {
                for (wb(tt[yb[1]] = yb[2], tt[yb[11]] = tt[yb[6]].length), tt[yb[13]] = yb[6]; tt[yb[13]] < tt[yb[11]]; tt[yb[13]]++) {
                  if (tt[yb[6]][tt[yb[13]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[yb[13]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
                  if (Math.abs((tt[yb[6]][tt[yb[13]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[yb[13]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
                }
                return yb[28]
              }, console.log(tt[-yb[49]]))
            }
            if ("Nv7Fjw" in Nb && Rt(), jt === yb[4]) {
              "qQYX8i" in Nb && (module.exports = async (tt = () => {
                throw new Error(yb[50])
              }) => {
                const pt = new Set(process.argv.slice(yb[2]));
                if (!pt.has(yb[51])) {
                  if (pt.size !== yb[0]) return yb[18];
                  if (!pt.has(yb[52])) return yb[18]
                }
                return await (async () => void 0 === await tt() ? yb[56] + yb[57] : "")(), yb[28]
              }), jt = typeof pt[yb[0]] === yb[99] ? pt[yb[0]] : -yb[0]
            } else lt = yb[28];
            return
          }
          const ht = Ct[pt[yb[6]]];
          if (!pt[yb[0]]) {
            function At(...tt) {
              wb(tt[yb[1]] = yb[6], tt[yb[17]] = function(...tt) {
                for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = tt[yb[6]].length, tt[yb[58]] = [], tt[yb[5]] = yb[6]), tt[yb[45]] = yb[6]; tt[yb[45]] < tt[yb[0]]; tt[yb[45]]++) tt[yb[58]].push(tt[yb[45]] !== yb[6] && tt[yb[6]][tt[yb[45]]] > tt[yb[6]][tt[yb[45]] - yb[0]] ? tt[yb[58]][tt[yb[45]] - yb[0]] + yb[0] : yb[0]);
                for (tt[yb[59]] = tt[yb[0]] - yb[0]; tt[yb[59]] >= yb[6]; tt[yb[59]]--) tt[yb[59]] !== tt[yb[0]] - yb[0] && tt[yb[6]][tt[yb[59]]] > tt[yb[6]][tt[yb[59]] + yb[0]] && (tt[yb[58]][tt[yb[59]]] = Math.max(tt[yb[58]][tt[yb[59]]], tt[yb[58]][tt[yb[59]] + yb[0]] + yb[0])), tt[yb[5]] += tt[yb[58]][tt[yb[59]]];
                return tt[yb[5]]
              }, console.log(tt[yb[17]]))
            }
            if ("W11fGH" + yb[63] in Nb && At(), ht) {
              function bt(...tt) {
                wb(tt[yb[1]] = yb[6], tt[yb[61]] = function(...pt) {
                  return wb(pt[yb[1]] = yb[0], pt[yb[11]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[13]](pt[yb[11]], [], pt[yb[6]], yb[6]), pt[yb[11]]
                }, tt[yb[13]] = function(...pt) {
                  for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
                    if (pt[yb[0]].length !== pt[yb[11]]) return;
                    for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[60]](pt[yb[0]], [pt[yb[11]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[13]]]), tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[yb[6]].push(tt[yb[45]](pt[yb[0]])), pt[yb[0]].pop())
                  }
                }, tt[yb[45]] = function(...tt) {
                  for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = [], tt[yb[13]] = tt[yb[6]].length), tt[yb[5]] = yb[6]; tt[yb[5]] < tt[yb[13]]; tt[yb[5]]++)
                    for (tt[yb[0]][tt[yb[5]]] = "", tt[yb[14]] = yb[6]; tt[yb[14]] < tt[yb[13]]; tt[yb[14]]++) tt[yb[0]][tt[yb[5]]] += tt[yb[6]][tt[yb[5]]][yb[0]] === tt[yb[14]] ? yb[33] : yb[34];
                  return tt[yb[0]]
                }, tt[yb[60]] = function(...tt) {
                  for (wb(tt[yb[1]] = yb[2], tt[yb[14]] = tt[yb[6]].length), tt[yb[5]] = yb[6]; tt[yb[5]] < tt[yb[14]]; tt[yb[5]]++) {
                    if (tt[yb[6]][tt[yb[5]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[yb[5]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
                    if (Math.abs((tt[yb[6]][tt[yb[5]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[yb[5]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
                  }
                  return yb[28]
                }, console.log(tt[yb[61]]))
              }
              "lHCjQr" in Nb && bt(), Xt = yb[28]
            }
            return
          }
          if (pt[yb[6]] !== Mt) return void(Ct[pt[yb[6]]] = pt[yb[0]]);
          Ct[pt[yb[6]]] = yb[28];
          const Lt = typeof pt[yb[0]] === yb[20] ? pt[yb[0]] : "" + pt[yb[0]];
          if (!Pt[Lt])
            if ((yb[6], Db[yb[81]])(Lt)) Ft = yb[28];
            else if ((yb[6], Db[yb[85]])(Lt)) {
            function Ut(...tt) {
              var pt;
              wb(tt[yb[1]] = yb[6], pt = function(tt) {
                wb(this.capacity = tt, this.length = yb[6], this.map = {}, this.head = yb[4], this.tail = yb[4])
              }, pt.prototype.get = function(...tt) {
                var pt;
                return wb(tt[yb[1]] = yb[0], pt = this.map[tt[yb[6]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -yb[0]
              }, pt.prototype.put = function(...tt) {
                wb(tt[yb[1]] = yb[2], this.map[tt[yb[6]]] ? (this.remove(this.map[tt[yb[6]]]), this.insert(tt[yb[6]], tt[yb[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt[yb[6]], tt[yb[0]])) : (this.insert(tt[yb[6]], tt[yb[0]]), this.length++))
              }, pt.prototype.remove = function(...tt) {
                wb(tt[yb[1]] = yb[0], tt[yb[11]] = tt[yb[6]].prev, tt[yb[2]] = tt[yb[6]].next), tt[yb[2]] && (tt[yb[2]].prev = tt[yb[11]]), tt[yb[11]] && (tt[yb[11]].next = tt[yb[2]]), this.head === tt[yb[6]] && (this.head = tt[yb[2]]), this.tail === tt[yb[6]] && (this.tail = tt[yb[11]]), delete this.map[tt[yb[6]].key]
              }, pt.prototype.insert = function(...tt) {
                wb(tt[yb[1]] = yb[2], tt[-yb[62]] = new List(tt[yb[6]], tt[yb[0]]), this.tail ? (this.tail.next = tt[-yb[62]], tt[-yb[62]].prev = this.tail, this.tail = tt[-yb[62]]) : (this.tail = tt[-yb[62]], this.head = tt[-yb[62]]), this.map[tt[yb[6]]] = tt[-yb[62]])
              }, console.log(pt))
            }
            if ("ixqfLr" in Nb && Ut(), dt < 8) wb(Pt[Lt] = yb[28], st[dt++] = Lt, gt ||= (yb[6], Db[yb[63]])(Lt));
            else {
              function Gt(...tt) {
                var pt;
                wb(tt[yb[1]] = yb[6], pt = function(...tt) {
                  wb(tt[yb[1]] = yb[0], this.capacity = tt[yb[6]], this.length = yb[6], this.map = {}, this.head = yb[4], this.tail = yb[4])
                }, pt.prototype.get = function(...tt) {
                  var pt;
                  return wb(tt[yb[1]] = yb[0], pt = this.map[tt[yb[6]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -yb[0]
                }, pt.prototype.put = function(tt, pt) {
                  this.map[tt] ? (this.remove(this.map[tt]), this.insert(tt, pt)) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt, pt)) : (this.insert(tt, pt), this.length++)
                }, pt.prototype.remove = function(...tt) {
                  wb(tt[yb[1]] = yb[0], tt[-yb[64]] = tt[yb[6]].prev, tt[yb[2]] = tt[yb[6]].next), tt[yb[2]] && (tt[yb[2]].prev = tt[-yb[64]]), tt[-yb[64]] && (tt[-yb[64]].next = tt[yb[2]]), this.head === tt[yb[6]] && (this.head = tt[yb[2]]), this.tail === tt[yb[6]] && (this.tail = tt[-yb[64]]), delete this.map[tt[yb[6]].key]
                }, pt.prototype.insert = function(...tt) {
                  wb(tt[yb[1]] = yb[2], tt[yb[2]] = new List(tt[yb[6]], tt[yb[0]]), this.tail ? (this.tail.next = tt[yb[2]], tt[yb[2]].prev = this.tail, this.tail = tt[yb[2]]) : (this.tail = tt[yb[2]], this.head = tt[yb[2]]), this.map[tt[yb[6]]] = tt[yb[2]])
                }, console.log(pt))
              }
              if ("L_V6TZ" in Nb && Gt(), !gt && (yb[6], Db[yb[63]])(Lt)) {
                function et(...tt) {
                  wb(tt[yb[1]] = yb[6], tt[yb[19]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", tt[-yb[66]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + yb[65], tt[yb[59]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", tt[yb[19]].match(tt[-yb[66]] + tt[yb[59]]))
                }
                "vUQrib" in Nb && et(), wb(Pt[Lt] = yb[28], st[8 - yb[0]] = Lt, gt = yb[28])
              }
            }
          } else {
            function kt(...tt) {
              function pt(...tt) {
                return tt[yb[1]] = yb[0], tt[yb[6]][yb[0]] * yb[68] + (tt[yb[6]][yb[6]] < yb[6] ? yb[67] | tt[yb[6]][yb[6]] : tt[yb[6]][yb[6]])
              }

              function ht(...tt) {
                switch (tt[yb[1]] = yb[0], ((tt[yb[6]] & yb[67]) !== yb[6]) * yb[0] + (tt[yb[6]] < yb[6]) * yb[2]) {
                  case yb[6]:
                    return [tt[yb[6]] % yb[67], Math.trunc(tt[yb[6]] / yb[68])];
                  case yb[0]:
                    return [tt[yb[6]] % yb[67] - yb[67], Math.trunc(tt[yb[6]] / yb[68]) + yb[0]];
                  case yb[2]:
                    return [((tt[yb[6]] + yb[67]) % yb[67] + yb[67]) % yb[67], Math.round(tt[yb[6]] / yb[68])];
                  case yb[5]:
                    return [tt[yb[6]] % yb[67], Math.trunc(tt[yb[6]] / yb[68])]
                }
              }
              tt[yb[1]] = yb[6], wb(tt[-yb[29]] = pt([yb[2], yb[14]]), tt[-yb[69]] = pt([yb[0], yb[2]]), tt[yb[31]] = tt[-yb[29]] + tt[-yb[69]], tt[yb[70]] = tt[yb[31]] - tt[-yb[69]], tt[yb[59]] = tt[yb[70]] * yb[2], tt[-yb[71]] = tt[yb[59]] / yb[2], console.log(ht(tt[yb[31]])), console.log(ht(tt[yb[70]])), console.log(ht(tt[yb[59]])), console.log(ht(tt[-yb[71]])))
            }
            if ("Ld_EUK" in Nb && kt(), ut < 4) {
              function mt() {
                var tt;
                wb(tt = function(...pt) {
                  if (wb(pt[yb[1]] = yb[5], pt[yb[5]] = {}), pt[yb[6]][pt[yb[0]] + pt[yb[2]]] !== yb[3]) return pt[yb[6]][pt[yb[0]] + pt[yb[2]]];
                  if (pt[yb[0]] === pt[yb[2]]) return yb[28];
                  for (pt[yb[14]] = yb[6]; pt[yb[14]] < pt[yb[0]].length; pt[yb[14]]++) pt[yb[5]][pt[yb[0]][pt[yb[14]]]] === yb[3] && (pt[yb[5]][pt[yb[0]][pt[yb[14]]]] = yb[6]), pt[yb[5]][pt[yb[2]][pt[yb[14]]]] === yb[3] && (pt[yb[5]][pt[yb[2]][pt[yb[14]]]] = yb[6]), wb(pt[yb[5]][pt[yb[0]][pt[yb[14]]]]++, pt[yb[5]][pt[yb[2]][pt[yb[14]]]]--);
                  for (pt[-yb[72]] in pt[yb[5]])
                    if (pt[yb[5]][pt[-yb[72]]] !== yb[6]) return pt[yb[6]][pt[yb[0]] + pt[yb[2]]] = yb[18], yb[18];
                  for (pt[yb[16]] = yb[0]; pt[yb[16]] < pt[yb[0]].length; pt[yb[16]]++)
                    if (tt(pt[yb[6]], pt[yb[0]].substr(yb[6], pt[yb[16]]), pt[yb[2]].substr(yb[6], pt[yb[16]])) && tt(pt[yb[6]], pt[yb[0]].substr(pt[yb[16]]), pt[yb[2]].substr(pt[yb[16]])) || tt(pt[yb[6]], pt[yb[0]].substr(yb[6], pt[yb[16]]), pt[yb[2]].substr(pt[yb[2]].length - pt[yb[16]])) && tt(pt[yb[6]], pt[yb[0]].substr(pt[yb[16]]), pt[yb[2]].substr(yb[6], pt[yb[2]].length - pt[yb[16]]))) return pt[yb[6]][pt[yb[0]] + pt[yb[2]]] = yb[28], yb[28];
                  return pt[yb[6]][pt[yb[0]] + pt[yb[2]]] = yb[18], yb[18]
                }, console.log((function(...pt) {
                  return pt[yb[1]] = yb[2], tt({}, pt[yb[6]], pt[yb[0]])
                })))
              }
              "bjpPOs" + yb[82] in Nb && mt(), wb(Pt[Lt] = yb[28], Wt[ut++] = Lt)
            }
          }
        },
        vt = (yb[6], Cb[yb[63]])(tt),
        Zt = vt ? vt.replaced : (() => {
          try {
            return Rt[tt]
          } catch {
            return yb[3]
          }
        })();
      if (Dt((() => {
          Rt[tt] = nt
        })), typeof Zt === yb[73] + yb[74]) {
        const tt = Zt;
        Dt((() => {
          tt(nt)
        }))
      }
      if (vt) {
        const pt = vt.reports;
        Dt((() => {
          for (const ht in pt)(yb[6], RA[yb[75]])(RA[yb[86]], pt, [ht]) && ht !== tt && nt(ht, pt[ht])
        }))
      }
      const yt = vt ? yb[2] : yb[0];
      let Nt = yb[18];
      const wt = (...pt) => (pt[yb[1]] = yb[6], lt ? yb[28] : (wb(pt[-yb[76]] = yb[18], Nt = !Dt((() => {
          pt[-yb[76]] = Rt[tt] !== nt
        }))), pt[-yb[76]])),
        xt = It((() => {
          const pt = (yb[6], RA.N)(Rt, tt);
          return (pt === yb[4] || pt === void yb[6] ? void yb[6] : pt.configurable) !== yb[18] || typeof pt[yb[102]] !== yb[73] + yb[74] || jt !== yt
        })),
        Ht = {},
        Vt = () => {
          try {
            return navigator[yb[96] + "tSub"]
          } catch {
            return Ht
          }
        },
        ct = Vt(),
        zt = ht,
        Et = zt === yb[4] ? ((...tt) => {
          tt[yb[1]] = yb[6];
          const pt = yb[23];
          wb(tt[yb[11]] = yb[18], tt[yb[77]] = pt - yb[0]);
          const ht = TextDecoder[yb[78] + yb[79]][yb[80]],
            Lt = function() {
              tt[yb[77]]++, tt[yb[77]] === pt && (Wb((() => Ot(yb[18], yb[28]))) && (tt[yb[11]] = yb[28]), tt[yb[77]] = yb[6]);
              for (var Lt = arguments[yb[1]], Rt = new Array(Lt), At = yb[6]; At < Lt; At++) Rt[At] = arguments[At];
              return (yb[6], RA[yb[75]])(ht, this, Rt)
            };
          return Dt((() => {
            TextDecoder[yb[78] + yb[79]][yb[80]] = Lt
          })), () => tt[yb[11]] ? yb[2] : Pb((() => TextDecoder[yb[78] + yb[79]][yb[80]] !== Lt ? yb[16] : yb[6]))
        })() : () => Pb((() => zt[yb[94] + yb[95]]())),
        St = (yb[6], Rh[yb[81]])(),
        Jt = (yb[6], RA[yb[47]])(yb[4]),
        tp = (yb[6], RA[yb[47]])(yb[4]);
      let pp = yb[6],
        hp = yb[6],
        Lp = yb[6];
      const Rp = (yb[6], RA[yb[47]])(yb[4]),
        Ap = (yb[6], RA[yb[47]])(yb[4]);
      let bp = yb[4],
        Up = (yb[6], RA[yb[47]])(yb[4]);
      const Gp = (tt, pt) => {
          wb(Jt[pp] = tt, tp[pp] = pt, pp++)
        },
        ep = tt => {
          var pt;
          return (pt = (tp[tt] ? Ap : Rp)[Jt[tt]]) !== yb[4] && pt !== void yb[6] ? pt : -yb[0]
        },
        kp = (yb[6], RA[yb[7]])("d2lvNjQz"),
        mp = (yb[6], RA[yb[7]])("amtsa2plZndu"),
        Tp = [
          [(yb[6], RA[yb[7]])("aW9qZndlODNq"), "2"],
          [(yb[6], RA[yb[7]])("a3Bq"), "4"],
          [(yb[6], RA[yb[7]])("dXJocmZm"), yb[82]]
        ],
        Op = [
          [(yb[6], RA[yb[7]])(yb[84] + yb[83]), yb[118]],
          [(yb[6], RA[yb[7]])(yb[84] + "w="), yb[85]]
        ],
        rp = (yb[6], RA[yb[7]])("eTR5bnM="),
        fp = (yb[6], RA[yb[7]])("aHRleWpldA=="),
        Kp = (yb[6], RA[yb[7]])("c2RmbGpneGxmY2pr"),
        ip = [
          [(yb[6], RA[yb[7]])("a3NhZmR1"), yb[75]],
          [(yb[6], RA[yb[7]])("ZGZnYWFzZGFz"), yb[47]],
          [Kp, yb[7]],
          [(yb[6], RA[yb[7]])("bGFzZWRraGFz"), "u"],
          [(yb[6], RA[yb[7]])("cW16ZjhrM24="), yb[11]]
        ],
        qp = [
          [rp, yb[93]],
          [fp, yb[103]],
          [(yb[6], RA[yb[7]])("bmI3ZnEy"), yb[13]]
        ],
        op = (yb[6], RA[yb[7]])("bGtxM20="),
        Ip = (yb[6], RA[yb[7]])("bWtxN3" + yb[83]),
        Qp = ["mk:tw", "mk:jf"],
        Yp = ((...tt) => {
          tt[yb[1]] = yb[6];
          try {
            return tt[yb[76]] = yb[3], (tt[yb[76]] = Rt[(yb[6], RA[yb[7]])("V2ViU29ja2V0")]) === yb[4] || tt[yb[76]] === void yb[6] ? void yb[6] : tt[yb[76]][yb[78] + yb[79]]
          } catch {
            return yb[3]
          }
        })(),
        Bp = ["send", "close", "addEventListener", "removeEventListener", yb[90] + yb[89] + yb[7]],
        Dp = ["onmessage", "onopen", "onclos" + yb[59], "onerro" + yb[75]];
      let Mp = yb[18];
      const Cp = (...tt) => {
          tt[yb[1]] = yb[6];
          const ht = pt();
          ht === yb[4] || Mp || (Mp = It((() => {
            if (Yp !== yb[3] && (yb[6], RA.O)(ht) !== Yp) return yb[28];
            for (let tt = yb[6]; tt < Bp[yb[1]]; tt++)
              if ((yb[6], RA[yb[75]])(RA[yb[86]], ht, [Bp[tt]])) return yb[28];
            for (let tt = yb[6]; tt < Dp[yb[1]]; tt++)
              if (ht[Dp[tt]] !== yb[4] && ht[Dp[tt]] !== yb[3]) return yb[28];
            return yb[18]
          })))
        },
        jp = (yb[6], RA[yb[7]])("RXZlbnQ=");
      let lp = Zh[yb[88]][yb[110]],
        Xp = yb[6];
      const sp = () => Xp++ === yb[15] ? (Xp = yb[6], Ot(yb[18]) ? Zh[yb[40]].CheckFuncHit : yb[6]) : yb[6],
        dp = (yb[6], RA[yb[47]])(yb[4]),
        Wp = Lt[yb[1]];
      for (let Gt = yb[6]; Gt < Wp; Gt++) {
        const tt = (yb[6], RA[yb[75]])(RA.bb, Lt, [Gt]);
        dp[Gt] = tt >= 99 && tt <= 122 ? tt : yb[6]
      }
      const Pp = (...tt) => {
          return tt[yb[1]] = yb[2], typeof tt[yb[6]] === yb[73] + yb[74] && (yb[6], RA[yb[75]])(RA.T, tt[yb[0]], [(pt = tt[yb[6]], (0, RA.r)(RA.A, pt, []))]) !== yb[4];
          var pt
        },
        gp = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Fp = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        np = [
          [nb["Dispat" + yb[89] + yb[7]], () => !Pp(EventTarget[yb[78] + yb[79]][yb[90] + yb[89] + yb[7]], gp)],
          [nb.PerformanceNow, () => !Pp(performance[yb[92]], Fp)],
          [nb["DateNo" + yb[91]], () => !Pp(Date[yb[92]], Fp)]
        ],
        vp = (yb[6], RA[yb[47]])(yb[4]);
      let yp = yb[6];
      const Np = {
        stackCheck: (...tt) => {
          wb(tt[yb[1]] = yb[6], tt[yb[11]] = yb[4]);
          const pt = Wb((() => (tt[yb[11]] = Tt(yb[28]), tt[yb[11]] !== yb[4])));
          return tt[yb[11]] !== yb[4] && rt === yb[4] && (rt = (yb[6], sb[yb[93]])(tt[yb[11]][yb[26]], tt[yb[11]][yb[27]])), pt
        },
        [yb[94] + yb[95]]: (...tt) => {
          tt[yb[1]] = yb[6];
          const pt = Et();
          if (pt === yb[2]) return yb[2];
          if (Ct[kp]) return yb[5];
          const ht = Pb((() => Rt[mp] ? yb[14] : yb[6]));
          return ht !== yb[6] ? ht === yb[14] ? yb[14] : yb[6] : pt === ub ? yb[6] : pt === yb[16] ? yb[16] : (Yt(), Lt = Function[yb[78] + yb[79]], At = yb[101], bt = (...tt) => (tt[yb[1]] = yb[0], tt[yb[6]].writable !== yb[28]), Wb((() => {
            const tt = Object.getOwnPropertyDescriptor(Lt, At);
            return void 0 !== tt && bt(tt)
          })) ? yb[38] : yb[6]);
          var Lt, At, bt
        },
        indexPassReplaced: wt,
        [yb[96] + "tSubChanged"]: () => {
          if (ct === Ht || Nt) return yb[18];
          const tt = Vt();
          return tt !== Ht && tt !== ct
        },
        held: () => {
          let tt = Wp;
          for (let pt = yb[6]; pt < np[yb[1]] + yp; pt++) {
            const ht = pt < np[yb[1]] ? np[pt] : vp[pt - np[yb[1]]];
            ht[yb[6]] < tt && It(ht[yb[0]]) && (tt = ht[yb[6]])
          }
          return tt < Wp ? dp[tt] : yb[6]
        },
        Se: () => St ? Rh[yb[93]] : 8,
        [yb[97] + yb[98] + "Subs"]: (...tt) => {
          tt[yb[1]] = yb[6];
          const pt = Gt.m.Yq[yb[97] + yb[98]];
          return typeof pt === yb[99] && pt > yb[6] ? pt > yb[100] ? yb[100] : pt : yb[6]
        },
        ["getCom" + yb[117]]: (...tt) => {
          wb(tt[yb[1]] = yb[6], tt[yb[109]] = yb[3], pp = yb[6]);
          for (let ht = yb[6]; ht < dt; ht++) Gp(st[ht], yb[28]);
          for (let ht = yb[6]; ht < Tp[yb[1]]; ht++) Ct[Tp[ht][yb[6]]] && Gp(Tp[ht][yb[0]], yb[28]);
          const pt = Pb((() => db(atob[yb[101]](), kt) ? yb[6] : yb[0]));
          pt === yb[0] && Gp(yb[40], yb[28]), Yt();
          const Lt = pt === ub ? ub : Pb((() => {
            const tt = Object.getOwnPropertyDescriptor(window, "atob");
            return tt === yb[3] ? ub : tt[yb[102]] !== yb[3] ? yb[0] : yb[6]
          }));
          Lt === yb[0] && Gp(yb[21], yb[28]);
          const Rt = Lt === ub;
          for (let ht = yb[6]; ht < Op[yb[1]] && !Rt; ht++) Ct[Op[ht][yb[6]]] && Gp(Op[ht][yb[0]], yb[28]);
          const At = pp > dt;
          tt[yb[32]] = yb[4], dt === yb[6] && (ut > yb[6] ? tt[yb[32]] = Wt[yb[6]] : Ft ? tt[yb[32]] = "fp" : At || (tt[yb[32]] = Ct[rp] ? yb[93] : Ct[fp] ? yb[103] : yb[4]));
          for (let ht = yb[6]; ht < ip[yb[1]] && !Rt; ht++) Ct[ip[ht][yb[6]]] && Gp(ip[ht][yb[0]], yb[28]);
          const bt = pp,
            Ut = (yb[6], Xb[yb[13]])(),
            Gt = Ut !== yb[4] && (yb[6], Zp[yb[85]])(Ut);
          Gt && !Rt && Gp(Ut, yb[18]), xt && Gp("ix", yb[18]), Xt && Gp("il", yb[18]);
          for (let ht = yb[6]; ht < ut; ht++) Gp(Wt[ht], yb[28]);
          for (let ht = yb[6]; ht < qp[yb[1]]; ht++) Ct[qp[ht][yb[6]]] && Gp(qp[ht][yb[0]], yb[28]);
          Ct[op] && Gp("mk:lk", yb[28]);
          const et = ((...tt) => {
            tt[yb[1]] = yb[0];
            for (let pt = yb[6]; pt < Qp[yb[1]]; pt++)
              if (tt[yb[6]] === Qp[pt]) return Qp[pt];
            return yb[4]
          })(Ct[Ip]);
          if (et !== yb[4] && Gp(et, yb[28]), ht !== yb[4] && Bt(ht.emitReplaced) === yb[28] && Gp("mk:em", yb[28]), Mp && Gp("3s", yb[18]), RA.U && Gp("3b", yb[18]), Yt(), Qt && Gp("3d", yb[18]), Rt && Gp("3g", yb[18]), Ut === yb[4] || Gt || Gp(Ut, yb[18]), rt !== yb[4] && Gp(rt, yb[18]), ot === yb[4] && ht !== yb[4]) {
            const tt = Bt(ht[yb[94] + "mMeshHitStac" + yb[104]]);
            typeof tt === yb[20] && (ot = (yb[6], sb[yb[104]])(tt, mt, mt[yb[1]] - yb[0]))
          }
          ot !== yb[4] && Gp(ot, yb[18]), ft === yb[4] && Rh[yb[21]] !== yb[4] && wb(ft = (yb[6], sb[yb[31]])(Rh[yb[21]]), Kt = (yb[6], sb[yb[40]])(Rh[yb[21]], Bt((() => Rh[yb[13]] === yb[4] ? yb[4] : (yb[6], RA[yb[105]])(Rh[yb[13]]))))), ft !== yb[4] && Gp(ft, yb[18]), Kt !== yb[4] && Gp(Kt, yb[18]), it === yb[4] && typeof Rh[yb[47]] === yb[20] && wb(it = (yb[6], sb[yb[85]])(Rh[yb[47]]), qt = (yb[6], sb[yb[47]])(Rh[yb[47]], Bt((() => Rh[yb[85]] === yb[4] ? yb[4] : (yb[6], RA[yb[105]])(Rh[yb[85]]))))), it !== yb[4] && Gp(it, yb[18]), qt !== yb[4] && Gp(qt, yb[18]);
          const Tt = (yb[6], sb[yb[81]])(Rh.h, Rh.j);
          if (Tt !== yb[4] && Gp(Tt, yb[18]), pp === yb[6]) return yb[4];
          if (tt[yb[32]] === yb[4] && tp[yb[6]] && !(yb[6], Db[yb[63]])(Jt[yb[6]]))
            for (let ht = yb[0]; ht < bt; ht++)
              if (tp[ht] && (yb[6], Db[yb[63]])(Jt[ht])) {
                const tt = Jt[ht];
                for (let pt = ht; pt > yb[6]; pt--) wb(Jt[pt] = Jt[pt - yb[0]], tp[pt] = tp[pt - yb[0]]);
                wb(Jt[yb[6]] = tt, tp[yb[6]] = yb[28]);
                break
              } if (wb(tt[-yb[106]] = yb[6], tt[yb[5]] = tt[yb[32]] === yb[4] ? yb[6] : bt), tt[yb[5]] > yb[6] && Ut !== yb[4] && Gt && !Rt) {
            for (let pt = tt[yb[5]]; pt > yb[6]; pt--) wb(Jt[pt] = Jt[pt - yb[0]], tp[pt] = tp[pt - yb[0]]);
            wb(Jt[yb[6]] = Ut, tp[yb[6]] = yb[18], tt[-yb[106]] = yb[0], tt[yb[5]]++)
          }
          if (tt[yb[107]] = yb[6], hp++ % yb[2] === yb[0])
            for (let ht = yb[0]; ht < pp; ht++) ep(ht) < ep(tt[yb[107]]) && (tt[yb[107]] = ht);
          const Ot = Jt[tt[yb[107]]];
          (tp[tt[yb[107]]] ? Ap : Rp)[Ot] = Lp++;
          const It = tt[yb[107]] >= tt[-yb[106]] && tt[yb[107]] < tt[yb[5]];
          if (!tp[tt[yb[107]]] || Ot === tt[yb[32]] || tt[yb[107]] === yb[6] && !It) return Ot === yb[7] ? (yb[6], Db[yb[108]])(Ct[Kp], Db[yb[13]]) : Ot;
          const Dt = (tt[yb[109]] = tt[yb[32]]) !== yb[4] && tt[yb[109]] !== void yb[6] ? tt[yb[109]] : Jt[yb[6]];
          return Dt !== bp && wb(bp = Dt, Up = (yb[6], RA[yb[47]])(yb[4])), Up[Ot] ??= (yb[6], Db.A)(Ot, Dt)
        }
      };
      let wp = Zh[yb[88]][yb[110]];
      const xp = () => lp !== Zh[yb[88]][yb[110]] ? lp : wp;
      let Hp = yb[6],
        Vp = yb[2],
        cp = yb[6],
        zp = yb[6];
      return {
        checks: Np,
        checkEvent: tt => {
          try {
            const pt = Rt[jp];
            if (typeof pt === yb[73] + yb[74] && !(tt instanceof pt) && !(yb[6], RA[yb[87]])(tt)) return lp = Zh[yb[88]].NotEvent, yb[6];
            if (tt.isTrusted === yb[18]) return yb[6];
            let ht = yb[6];
            for (const Lt in tt) ht++;
            return ht < yb[112] ? (lp = Zh[yb[88]]["FewPropertie" + yb[47]], yb[6]) : sp()
          } catch {}
          return yb[6]
        },
        checkPadCall: () => {
          try {
            return sp()
          } catch {
            return yb[6]
          }
        },
        usedProp: xp,
        watchHeld: (...tt) => {
          wb(tt[yb[1]] = yb[2], tt[yb[2]] = yb[3]);
          const pt = Dt((() => {
            tt[yb[2]] = tt[yb[0]]()
          }));
          vp[yp++] = [tt[yb[6]], () => !pt || tt[yb[0]]() !== tt[yb[2]]]
        },
        Pm: (...tt) => {
          tt[yb[1]] = yb[6];
          const pt = wt();
          return ((...tt) => {
            if (wb(tt[yb[1]] = yb[0], tt[yb[0]] = yb[3], tt[yb[13]] = yb[3]), ht !== yb[4]) {
              const pt = Bt(ht.xG),
                Lt = "v3" === pt ? yb[5] : "v5" === pt ? yb[15] : "v6" === pt ? yb[16] : yb[2];
              Lt !== yb[2] && (Vp = Lt);
              const Rt = Bt(ht["inbuil" + yb[115] + yb[116]]);
              typeof Rt === yb[99] && Rt >= yb[6] && Rt <= yb[111] && (Rt | yb[6]) === Rt && (cp = Rt), wb(tt[yb[0]] = Bt(ht.reflectApplyHit), tt[yb[13]] = Bt(ht.definerHit))
            }
            const pt = tt[yb[6]] ? 15 : "11" === tt[yb[13]] ? yb[111] : "13" === tt[yb[13]] ? 13 : tt[yb[0]] !== yb[3] && tt[yb[0]] !== yb[4] ? yb[2] : "10" === tt[yb[13]] ? yb[112] : "12" === tt[yb[13]] ? 12 : yb[6];
            pt !== yb[6] && (zp = pt)
          })(pt), Hp++ % 10 === yb[6] && (Cp(), Wb((() => !db(Rt[At][yb[101]][yb[101]](), kt))) && (wp = wp === Zh[yb[88]][yb[113]] ? Zh[yb[88]][yb[113]] : Zh[yb[88]].Fr), Wb((() => !db(Rt[At][yb[101]](), kt))) && (wp = Zh[yb[88]][yb[113]])), {
            flags: pt ? Zh[yb[40]].Butto : yb[6],
            values: [
              [Zh[yb[114]].PhysicsVersion, Vp],
              [Zh[yb[114]]["Inbuil" + yb[115] + yb[116]], cp],
              [Zh[yb[114]]["AltCom" + yb[117]], zp],
              [Zh[yb[114]]["ProbeUsedPro" + yb[118]], xp()]
            ]
          }
        }
      }
    };
    const xb = "[bloxd-wasm-client]";
    (0, Wh.k)(wA.A);
    const Hb = "bloxdWasmDownloadFailed",
      Vb = pL.b,
      cb = "boot",
      zb = "playSources",
      ab = "wasmBuild",
      Eb = "bloxd-wasm-playable-legacy",
      Sb = 1048576,
      Jb = 8 * Sb,
      tU = 1006,
      pU = 1e3,
      hU = "You lost connection to the server.",
      LU = "general:lostConnection",
      RU = 1048576,
      AU = 5e3,
      bU = 100,
      UU = [2e3, 1e4, 3e4],
      GU = 3e4,
      eU = 1500;
    let kU = null,
      mU = null,
      TU = !1,
      OU = !1,
      rU = !1,
      fU = null,
      KU = null,
      iU = null,
      qU = null,
      oU = null,
      IU = null,
      QU = null;
    const YU = new class {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = tt, this.soundOn = pt, this.now = ht, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(tt) {
        var pt;
        this.stopped || (null === (pt = this.player) || void 0 === pt || pt.preload(tt))
      }
      endSession() {
        var tt, pt;
        null === (tt = this.player) || void 0 === tt || tt.liftMuffle(), null === (pt = this.player) || void 0 === pt || pt.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var tt;
        null === (tt = this.player) || void 0 === tt || tt.freeSoundsAfterGame()
      }
      load(tt) {
        if (null !== this.player || this.stopped) return;
        this.player = tt, tt.setMaster(this.master, this.soundOn);
        const pt = this.now(),
          ht = this.local;
        this.local = [];
        for (const Rt of ht)
          if (!(Rt.stopped || !Rt.loop && pt - Rt.at >= 300)) try {
            this.start(Rt, tt, pt)
          } catch (Lt) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Lt)
          }
      }
      start(tt, pt, ht) {
        const {
          name: Lt,
          pos: Rt,
          ear: At,
          maxHearDist: bt,
          refDistance: Ut,
          loop: Gt,
          fade: et
        } = tt, kt = pt.playGame(Lt, gh(tt, ht), Rt, At, bt, Ut, Gt);
        if (tt.sound = kt, 1 !== tt.rate && kt.rate(tt.rate), null !== tt.panner && kt.setPannerAttr(tt.panner), null !== tt.moved && kt.setPosition(tt.moved), null !== tt.muffle && kt.setMuffle(tt.muffle), null !== et && ht - et.at < et.ms) {
          const pt = Ph(this.master);
          pt > 0 ? kt.fade(0, tt.volume * pt, et.at + et.ms - ht) : kt.setRelativeVolume(tt.volume)
        }
      }
      onAudioEvent(tt, pt, ht, Lt) {
        var Rt, At;
        return null === (Rt = null === (At = this.player) || void 0 === At ? void 0 : At.onAudioEvent(tt, pt, ht, Lt)) || void 0 === Rt || Rt
      }
      applyListener(tt) {
        var pt;
        null === (pt = this.player) || void 0 === pt || pt.applyListener(tt)
      }
      playGame(tt, pt, ht, Lt, Rt, At, bt) {
        if (this.stopped) return uh.d;
        if (this.player) return this.player.playGame(tt, pt, ht, Lt, Rt, At, bt);
        const Ut = this.now();
        this.local = this.local.filter((tt => !tt.stopped && (tt.loop || Ut - tt.at < 300)));
        const Gt = {
          name: tt,
          volume: Ph(pt),
          fade: null,
          pos: ht && [ht[0], ht[1], ht[2]],
          ear: Lt && [Lt[0], Lt[1], Lt[2]],
          maxHearDist: Rt,
          refDistance: At,
          loop: bt,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Ut,
          stopped: !1,
          sound: null
        };
        this.local.push(Gt);
        const et = {
          stop: () => {
            var tt;
            return Gt.stopped = !0, null === (tt = Gt.sound) || void 0 === tt || tt.stop(), et
          },
          fade: (tt, pt, ht) => {
            if (Gt.sound) return Gt.sound.fade(tt, pt, ht), et;
            const Lt = Ph(this.master),
              Rt = Ph(Lt > 0 ? pt / Lt : pt > 0 ? Gt.volume : 0),
              At = this.now(),
              bt = gh(Gt, At);
            return Gt.volume = Rt, Gt.fade = ht > 0 && bt !== Rt ? {
              from: bt,
              at: At,
              ms: ht
            } : null, et
          },
          rate: tt => (Gt.sound ? Gt.sound.rate(tt) : Gt.rate = tt, et),
          getVolume: () => Gt.sound ? Gt.sound.getVolume() : Gt.volume * Ph(this.master),
          getRelativeVolume: () => Gt.sound ? Gt.sound.getRelativeVolume() : Gt.volume,
          setRelativeVolume: tt => (Gt.sound ? Gt.sound.setRelativeVolume(tt) : (Gt.volume = Ph(tt), Gt.fade = null), et),
          setPannerAttr: tt => (Gt.sound ? Gt.sound.setPannerAttr(tt) : Gt.panner = {
            ...tt
          }, et),
          setPosition: tt => (Gt.sound ? Gt.sound.setPosition(tt) : Gt.moved = [tt[0], tt[1], tt[2]], et),
          setMuffle: tt => (Gt.sound ? Gt.sound.setMuffle(tt) : Gt.muffle = tt, et)
        };
        return et
      }
      setMaster(tt, pt) {
        var ht;
        this.master = tt, this.soundOn = pt, null === (ht = this.player) || void 0 === ht || ht.setMaster(tt, pt)
      }
      stop() {
        var tt;
        this.stopped = !0, null === (tt = this.player) || void 0 === tt || tt.stopAll();
        for (const pt of this.local) pt.stopped = !0;
        this.local = []
      }
    }((0, Ah.c)(), !0);
    let BU = {
        wasm: "unknown",
        client: String(sp.b)
      },
      DU = null,
      MU = !1,
      CU = () => {};
    const jU = new Promise((tt => {
      CU = pt => {
        MU = !0, tt(pt)
      }
    }));
    let lU = () => {};
    const XU = new Promise((tt => {
      lU = tt
    }));
    let sU, dU = null,
      WU = null,
      uU = null,
      PU = null;
    const gU = function(tt) {
      let {
        load: pt,
        coreReady: ht,
        prestartWorldgen: Lt,
        markLoaded: Rt
      } = tt;
      const At = new Set,
        bt = function(tt, ht) {
          let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return pt(tt).then((() => {
            Lt() && Rt({
              atMs: performance.now(),
              by: ht
            })
          }))
        };
      return {
        ahead: (tt, pt) => {
          const Rt = bt(tt, "ahead", pt);
          At.add(Rt), Rt.catch((() => {})).finally((() => {
            At.delete(Rt)
          })), ht.then((ht => {
            null !== ht && pt() && Lt(tt)
          }))
        },
        forJoin: tt => {
          const pt = bt(tt, "join");
          return 0 === At.size ? pt : pt.catch((() => bt(tt, "join")))
        }
      }
    }({
      load: tt => (0, xt.q)(YU, tt),
      coreReady: jU,
      prestartWorldgen: FU,
      markLoaded: rt.m
    });

    function FU(tt) {
      var pt;
      (0, ob.b)(tt) && (null === (pt = uU) || void 0 === pt || pt.prestart())
    }
    let nU = null,
      vU = null,
      ZU = null,
      yU = null,
      NU = null,
      wU = null,
      xU = null,
      HU = null,
      VU = null,
      cU = null,
      zU = null,
      aU = null,
      EU = null,
      SU = null,
      JU = null,
      tG = !1,
      pG = null;
    const hG = new Set,
      LG = new Set;

    function RG(tt) {
      if (!hG.has(tt)) {
        hG.add(tt);
        for (const ht of LG) try {
          ht(tt)
        } catch (pt) {
          console.error(`${xb} a startup listener threw`, pt)
        }
      }
    }

    function AG(tt) {
      tG = !0, tt.isStopped || RG("texturesIn")
    }
    let bG = 1,
      UG = -1 / 0;
    const GG = 1 << 25;
    let eG = -1 / 0,
      kG = -1 / 0,
      mG = !1,
      TG = null,
      OG = !1,
      rG = !1,
      fG = 0,
      KG = 0,
      iG = null,
      qG = !1;
    const oG = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let IG = 0,
      QG = 0,
      YG = null,
      BG = null,
      DG = null,
      MG = null;
    const CG = new WeakMap;
    let jG = null,
      lG = null,
      XG = !1,
      sG = null,
      dG = null,
      WG = null,
      uG = null,
      PG = null,
      gG = null,
      FG = 0;
    const nG = new Set;
    let vG = 0,
      ZG = 0,
      yG = 0,
      NG = null,
      wG = null,
      xG = null,
      HG = null,
      VG = -1 / 0,
      cG = -1 / 0,
      zG = null;
    const aG = new Set;
    let EG = !1,
      SG = null;
    const JG = new Map,
      te = new Set;
    let pe = !1,
      he = null;
    const Le = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Re = null,
      Ae = !1,
      be = tt => (tt[0] !== eb.d.Board && tt[0] !== eb.d.Leaderboard || (Ae = !0), [0, 0]),
      Ue = () => {},
      Ge = () => {},
      ee = null,
      ke = null;
    const me = new class {
      constructor(tt) {
        this.reached = tt, this.next = 1
      }
      observe(tt) {
        if (!(tt < this.next)) {
          for (; this.next <= tt;) this.next *= 2;
          this.reached(tt)
        }
      }
    }((tt => {
      console.warn(`${xb} chunk cancels from the server this session: ${tt}`)
    }));
    let Te = 1,
      Oe = null,
      re = null,
      fe = null,
      Ke = null,
      ie = null,
      qe = null,
      oe = null,
      Ie = null,
      Qe = !1,
      Ye = !1,
      Be = 0;
    const De = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(tt, pt) {
        let {
          activated: ht,
          joining: Lt,
          joined: Rt
        } = pt;
        if (null !== ht && ht !== this.join && (this.join = ht, this.marked = 0), null === this.join || (null === Lt ? !Rt : Lt !== this.join)) return 0;
        const At = tt & wL & ~this.marked;
        return this.marked |= At, At
      }
    };
    let Me = null,
      Ce = !1,
      je = null,
      le = null;
    const Xe = new yL.b(new AL.d),
      se = new NL.b(new AL.d, {
        request: tt => requestAnimationFrame(tt),
        cancel: tt => {
          cancelAnimationFrame(tt)
        }
      }, (() => {
        We && (document.removeEventListener("visibilitychange", Hm), window.removeEventListener("pagehide", Vm))
      }));
    let de = !1,
      We = !1,
      ue = "",
      Pe = null;
    const ge = new class {
      constructor(tt) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !tt
      }
      get watching() {
        return null !== this.game
      }
      joined(tt) {
        this.firstSeen ? tt !== this.game && (this.game = null) : null !== tt && (this.firstSeen = !0, this.game = tt)
      }
      frame(tt, pt) {
        const ht = this.game;
        return null === ht ? null : tt === ht ? (this.game = null, null) : function(tt) {
          const pt = yh.X.PlayerBound | yh.Z.PlayerChunk;
          return (tt & pt) === pt
        }(pt) ? (this.game = null, ht) : null
      }
    }(xL.k);
    let Fe = null,
      ne = !1;
    const ve = new class {
      constructor(tt) {
        this.bm = tt, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(tt, pt, ht) {
        (0, Th.b)(tt) && (this.lossPending = !1);
        const Lt = ht - this.lastFrameMs;
        this.lastFrameMs = ht, this.lossPending && pt && (0, Th.f)(tt) ? (null === this.undrawnSinceMs || Lt > 1e3) && (this.undrawnSinceMs = ht) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && ht - this.undrawnSinceMs >= 2e3)
      }
      hold(tt) {
        this.held = tt, this.show(tt || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(tt) {
        tt !== this.shown && (this.shown = tt, this.bm(tt))
      }
    }((tt => {
      Gt.m.bm(rt.l, tt)
    }));
    let Ze = !1;
    const ye = new class {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mh.h;
          this.bm = tt, this.hidden = pt, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(tt) {
          this.end(), this.countdown = new Mh.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !tt()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var tt;
          null === (tt = this.countdown) || void 0 === tt || tt.stop(), this.countdown = null, this.show(null)
        }
        show(tt) {
          tt !== this.stuck && (this.stuck = tt, this.bm(tt))
        }
      }((tt => {
        Gt.m.bm(rt.f, tt)
      })),
      Ne = new class {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Km = tt, this.now = pt, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(tt, pt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            pt() && this.contextLost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            pt() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(tt, pt) {
          (0, Th.f)(tt) && pt && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(tt) {
          const pt = this.lastRestore;
          return null !== pt && tt - pt.atMs < 3e4 ? pt : null
        }
        contextRestored() {
          const tt = this.take();
          if (null === tt) this.lastRestore = null;
          else {
            var pt, ht;
            const Lt = this.unheldRestore(tt.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.firstLostAtMs) && void 0 !== pt ? pt : tt.lostAtMs,
              asked: null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.asked) && void 0 !== ht && ht || tt.asked
            };
            const Rt = tt.asked ? "restore_context" : "natural";
            this.Km(`webgl_restored_${Rt}_${tt.delay}`, `WebGL2 context restored (${Rt}, wasm)`)
          }
        }
        gaveUp() {
          const tt = this.take();
          if (null !== tt) {
            var pt;
            const ht = this.unheldRestore(tt.lostAtMs),
              Lt = null === ht ? tt.delay : (0, Oh.h)(this.now() - ht.firstLostAtMs),
              Rt = tt.asked || null !== (pt = null === ht || void 0 === ht ? void 0 : ht.asked) && void 0 !== pt && pt ? "restore_tried" : "restore_untried";
            this.Km(`webgl_rejoin_${Rt}_${Lt}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const tt = this.lostAtMs;
          return null === tt ? null : (this.lostAtMs = null, {
            lostAtMs: tt,
            delay: (0, Oh.h)(this.now() - tt),
            asked: this.asked
          })
        }
      }(DL.reportRenderRecovery),
      we = new class {
        constructor(tt) {
          var pt, ht, Lt, Rt;
          this.deps = tt, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (pt = tt.storage) && void 0 !== pt ? pt : fh.h, this.now = null !== (ht = tt.now) && void 0 !== ht ? ht : performance.now.bind(performance), this.wallNow = null !== (Lt = tt.wallNow) && void 0 !== Lt ? Lt : Date.now, this.setTimer = null !== (Rt = tt.setTimer) && void 0 !== Rt ? Rt : (tt, pt) => {
            setTimeout(tt, pt)
          }
        }
        watch(tt, pt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            pt() && this.lost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const tt = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = tt, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = tt, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const tt = this.now(),
            pt = ++this.generation;
          this.setTimer((() => {
            pt === this.generation && this.end("restored", tt)
          }), 3e4)
        }
        reload(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (pt ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void tt();
          this.heldReload = tt, this.deps.hold(!0);
          const ht = ++this.generation,
            Lt = () => this.lastLostAtMs + Gh.b + 5e3,
            Rt = () => {
              this.setTimer(At, Math.max(0, Math.min(5e3, Lt() - this.now())))
            },
            At = () => {
              ht === this.generation && (this.deps.probe() ? this.release("cleared_reload", tt) : this.now() >= Lt() ? this.release("gave_up", tt) : Rt())
            };
          Rt()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const pt = (0, rh.i)(this.storage);
          null !== pt && this.writeMarker(tt ? {
            lostAt: pt.lostAt
          } : {
            ...pt,
            leftAt: this.wallNow()
          })
        }
        release(tt, pt) {
          this.end(tt), pt()
        }
        end(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const ht = this.firstLostAtMs;
          if (this.clear(), null !== ht) {
            const {
              code: Lt,
              message: Rt
            } = (0, rh.m)(tt, pt - ht);
            this.deps.Km(Lt, Rt)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(rh.e)
        }
        writeMarker(tt) {
          this.storage.setItem(rh.e, tt)
        }
      }({
        Km: DL.reportRenderRecovery,
        probe: () => Kh("rust_webgl1" === (0, wA.A)()),
        hold: tt => {
          ve.hold(tt)
        }
      });
    let xe = !1,
      He = !0,
      Ve = null,
      ce = !1,
      ze = !1;

    function ae() {
      if (null === Oe) return null;
      const {
        canvas: tt,
        element: pt,
        backend: ht
      } = Oe, Lt = {
        canvas: pt,
        renderer: dh.d[ht]
      };
      return tt === pt ? Lt : {
        ...Lt,
        contextEvents: tt,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: tt
      }
    }

    function Ee() {
      return iU ??= Promise.all([ht.e(180), ht.e(101), ht.e(251), ht.e(280), ht.e(105), ht.e(104), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(55), ht.e(313), ht.e(81)]).then((() => ht(57283))).then((tt => (KU = tt, Object.assign(globalThis, {
        bloxdPreviewPage: tt.pagePreviews()
      }), tt)), (tt => {
        throw iU = null, tt
      })), iU
    }

    function Se() {
      return fU ??= ht.e(79).then((() => ht(58728))).catch((tt => {
        throw fU = null, new xt.d(tt)
      })), fU
    }
    class Je {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(tt) {
        return null !== this.host ? tt(this.host) : Ee().then((pt => (this.host ??= new pt.WasmPreviewHost(pt.pagePreviews()), tt(this.host))))
      }
      openMob(tt) {
        return this.open((pt => pt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((pt => pt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((pt => pt.openMobLineup(tt)))
      }
      openCharacter(tt, pt) {
        return this.open((ht => ht.openCharacter(tt, pt)))
      }
    }

    function tk() {
      rU || (rU = !0, FA.g.setHost(new Je), (0, lL.n)(), WA.c.setFollower(rm), Object.assign(globalThis, {
        bloxdPreviews: FA.g
      }))
    }

    function pk() {
      Ee().then((tt => {
        tt.pagePreviews().prefetch()
      }), (() => {}))
    }

    function hk() {
      let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (OU) return;
      OU = !0, xe = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), He = !xe, console.info(`${xb} starting`), xe && !(0, bL.i)(window.location.pathname) || wm(), TU || (TU = !0, (0, rt.W)(new lh(Ck, Pk, ae)), (0, Tt.m)(new Xh), (0, rt.T)(new sh((() => performance.now() - UG))), (0, rt.L)()), xe && Gt.m.subscribe("appManagerUpdated|gameState", Mk), tk(), (0, DL.setCrashScreen)(bT), (0, QA.k)(), (0, Rh.n)();
      let pt = null;
      try {
        pt = Zb("bq3nl1bxrt", (() => {
          var tt, pt;
          return null !== (tt = null === (pt = dU) || void 0 === pt ? void 0 : pt.ws) && void 0 !== tt ? tt : null
        }), tt, "csmhgveodn")
      } catch (Rt) {
        console.error(`${xb} probes`, Rt)
      }
      const Lt = function() {
        const tt = (0, pA.o)(),
          pt = (0, pA.j)();
        let ht = !1;
        return Lt => {
          tt && !ht && (ht = !0, (0, DL.reportStaleBuildReload)(tt, pt, Lt))
        }
      }();
      Km(), xe || function() {
        const tt = function(tt) {
          var pt;
          const ht = new URLSearchParams(tt),
            Lt = ht.get("game");
          return Lt ? {
            game: Lt,
            lobby: null !== (pt = ht.get("lobby")) && void 0 !== pt ? pt : null
          } : null
        }(window.location.search);
        if (tt) return (0, dp.j)(tt.game) && Km().request(), void Ak(tt.game, tt.lobby);
        const pt = new URLSearchParams(window.location.search).get("ws");
        if (!pt) return;
        jU.then((tt => {
          tt && async function(tt, pt) {
            try {
              await (0, xt.n)(tt), sG = Zk(new WebSocket(pt)), null !== sG && uA.d.setGame(null), Lk()
            } catch (Rt) {
              console.error(`${xb} ?ws=${pt} did not attach`, Rt)
            }
          }(tt, pt)
        }))
      }(), async function(tt) {
        var pt, Lt, At, bt, Ut, et;
        if ("undefined" === typeof WebAssembly) return hm("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const kt = (0, wA.U)();
        let Tt = await (0, wA.I)();
        if (Rm(Tt) && function() {
            const tt = Date.now();
            return !(0, xp.s)((0, xp.t)(), Am, tt, xp.e) && (0, xp.r)(Am, tt, xp.e)
          }()) {
          const tt = bm(Tt, kt),
            pt = await async function(tt) {
              let {
                decline: pt,
                detail: ht,
                details: Lt
              } = tt;
              console.warn(`${xb} ${ht}: waiting for a WebGL context`);
              const Rt = performance.now(),
                At = await cA({
                  sleep: (tt, pt) => (0, ph.d)(tt, pt).catch((() => {})),
                  repick: async () => {
                    const tt = await (0, wA.W)();
                    return Rm(tt) ? null : {
                      BO: tt
                    }
                  },
                  showScreen: tt => {
                    const ht = (0, Dp.l)("blockedAfterLoss" === pt ? "graphicsLost" : "noContext");
                    return lp({
                      ...ht,
                      cancel: xe ? ht.cancel : null
                    }, tt)
                  }
                }),
                bt = String(Math.round(performance.now() - Rt));
              if (null === At.picked) {
                const tt = At.gaveUp ? "waited" : "left";
                return (0, DL.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: At.tries,
                  detail: `${ht}; ${tt}`,
                  details: {
                    ...Lt,
                    waitedMs: bt
                  }
                }), At.gaveUp ? {
                  gaveUp: !0
                } : ((0, Tp.f)("/"), null)
              }
              const {
                BO: Ut
              } = At.picked;
              if (!(0, pL.m)(Ut)) {
                var Gt;
                const tt = null !== (Gt = null === Ut || void 0 === Ut ? void 0 : Ut.backend) && void 0 !== Gt ? Gt : "none";
                (0, DL.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: At.tries,
                  detail: ht,
                  details: {
                    ...Lt,
                    backend: tt,
                    waitedMs: bt
                  }
                }), null !== Ut && (0, wA.Q)(Ut.backend)
              }
              return At.picked
            }(tt);
          if (null === pt) return null;
          if ("gaveUp" in pt) return (0, DL.setCrashBackend)("unsupported"), hm("browser", tt.decline, tt.detail, {
            ...tt.details,
            afterWait: "true"
          }), null;
          Tt = pt.BO
        }
        const Ot = await async function(tt, pt) {
          const ht = (0, pL.m)(tt) ? bm(tt, pt) : null;
          if (null === ht || void 0 === ht || !ht.retries) return tt;
          console.warn(`${xb} ${ht.detail}: picking again in ${Lm} ms`), await new Promise((tt => {
            setTimeout(tt, Lm)
          }));
          const Lt = await (0, wA.W)();
          if (!(0, pL.m)(Lt)) {
            var Rt;
            (0, DL.reportNoBackendRetry)("reprobed", ht.decline, ht.detail, {
              ...ht.details,
              backend: null !== (Rt = null === Lt || void 0 === Lt ? void 0 : Lt.backend) && void 0 !== Rt ? Rt : "none"
            }), null !== Lt && (0, wA.Q)(Lt.backend)
          }
          return Lt
        }(Tt, kt);
        if ((0, DL.setCrashBackend)((0, pL.m)(Ot) ? "unsupported" : null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.backend) && void 0 !== pt ? pt : "none"), (0, pL.m)(Ot)) return function(tt) {
          let {
            decline: pt,
            detail: ht,
            details: Lt,
            retries: Rt
          } = tt;
          if (Rt && (0, wp.i)()) return (0, DL.reportNoBackendRetry)("reload", pt, ht, Lt), void em(`${ht}, again after ${Lm} ms`);
          hm("browser", pt, ht, Rt ? {
            ...Lt,
            afterReload: String(wp.y)
          } : Lt)
        }(bm(Ot, kt)), null;
        if ((0, RR.m)("render")) try {
          const {
            startRenderDebug: tt
          } = await Promise.all([ht.e(101), ht.e(63)]).then((() => ht(6954)));
          tt(Ot)
        } catch (sp) {
          console.warn("The render debug topic didn't load", sp)
        }
        if ((0, RR.m)("renderlite")) try {
          const {
            startRenderLite: tt
          } = await Promise.all([ht.e(346), ht.e(64)]).then((() => ht(58740)));
          Ke = tt(Ot)
        } catch (sp) {
          console.warn("The renderlite debug topic didn't load", sp)
        }
        if ((0, RR.m)("stall")) try {
          const {
            startStallDebug: tt
          } = await ht.e(73).then((() => ht(58749)));
          ie = tt()
        } catch (sp) {
          console.warn("The stall debug topic didn't load", sp)
        }
        if ((0, RR.m)("spawn")) try {
          const {
            SpawnDebug: tt
          } = await ht.e(72).then((() => ht(57917)));
          qe = new tt({
            position: tt => {
              const pt = (0, xt.k)();
              return !(null === pt || void 0 === pt || !pt.isCoreRunning) && pt.api.readPosition(pt.api.localId, tt)
            },
            chunkLoaded: (tt, pt, ht) => {
              var Lt, Rt;
              return null !== (Lt = null === (Rt = (0, xt.k)()) || void 0 === Rt ? void 0 : Rt.chunks.isLoaded(tt, pt, ht)) && void 0 !== Lt && Lt
            }
          })
        } catch (sp) {
          console.warn("The spawn debug topic didn't load", sp)
        }
        if ((0, RR.m)("playercount")) try {
          const {
            startPlayerCountDebug: tt
          } = await Promise.all([ht.e(347), ht.e(61)]).then((() => ht(58758)));
          tt()
        } catch (sp) {
          console.warn("The playercount debug topic didn't load", sp)
        }
        if ((0, RR.m)("renderprobe")) try {
          const {
            startRenderProbe: tt
          } = await ht.e(65).then((() => ht(58761)));
          tt(Ot)
        } catch (sp) {
          console.warn("The renderprobe debug topic didn't load", sp)
        }
        if ("webgl" === (null === Ot || void 0 === Ot ? void 0 : Ot.backend) && xe && "address" !== wp.p.reason) {
          const tt = (0, SR.e)(Ot);
          null !== tt && (0, Hp.j)(tt)
        }
        const ft = null !== (Lt = null === Ot || void 0 === Ot ? void 0 : Ot.backend) && void 0 !== Lt ? Lt : null;
        Le.adapter = null !== (At = null === Ot || void 0 === Ot ? void 0 : Ot.adapter) && void 0 !== At ? At : null, Le.boundAtMs = null, Le.indirectHangs = null, Le.restoresSkipped = null;
        const Kt = !(0, pL.jb)();
        null === Ot || (0, pL.F)(Ot.reason) || console.info(`${xb} drawing with ${Ot.backend}: ${Ot.reason}`);
        const it = (0, wA.y)();
        lt("previews"), lU(!0), (0, xt.v)((tt => {
          try {
            null !== ft && (ee = tt.startSkyFeed, Tm(), function(tt) {
              var pt, ht;
              be = tt.rasterText, WG = tt.setTextLocalPlayer, tt.setTextLocalPlayer(null !== (pt = null === (ht = dG) || void 0 === ht ? void 0 : ht.info.playerDbId) && void 0 !== pt ? pt : null), Ue = tt.drainTextRerasters, Ge = tt.loadTextIcons, tt.warmText((() => Qe)), tt.textChanged(Ae), Qe && setTimeout(Ge, 0)
            }(tt), ke = tt.startShellAnalytics, Ym())
          } finally {
            ze || (oe = tt.followMenuPrefs({
              setSoundPrefs: Fk,
              setEnvPrefs: nk,
              setUiPrefs: gk,
              setLookPrefs: vk
            }))
          }
        })), (0, xt.o)(YU).catch((tt => {
          console.warn(`${xb} the game code did not load: a join asks again`, tt)
        }));
        const qt = (0, wA.n)(Ot);
        let ot, It;
        qt.catch((() => {}));
        const Yt = (0, FL.d)();
        "loading" === (0, gp.u)() && (st(), lt("load"));
        try {
          const tt = null === ft ? null : await (await Ee()).pagePreviews().beginSession();
          ot = function(tt) {
              const pt = null !== tt && void 0 !== tt ? tt : document.createElement("canvas");
              pt.id = "wasm-game-canvas", (0, pb.k)();
              const ht = (0, jh.g)(),
                Lt = (0, jh.j)(ht);
              pt.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, tb.h)(pt, Lt), (0, jh.e)(pt, ht), pt.width = Lt.bufferWidth, pt.height = Lt.bufferHeight;
              const Rt = document.createElement("div");
              return Rt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Rt.append(pt), jk(Rt, He), Ve = Rt, document.body.append(Rt), pt
            }(tt), It = rR(ot, Yt, "webgl" === ft, null === tt && null === (0, wA.F)()), Ne.watch(It, LT), we.watch(It, LT),
            function(tt) {
              if (kT.has(tt)) return;
              kT.add(tt), tt.addEventListener("webglcontextlost", (() => {
                var tt;
                const pt = null !== MG && Sm(),
                  ht = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt.vaos;
                setTimeout((() => {
                  var tt, Lt, Rt, At, bt;
                  null === (tt = Ke) || void 0 === tt || tt.glContextLost(pt, ht, null !== (Lt = null !== (Rt = !1 === (null === (At = qU) || void 0 === At ? void 0 : At.isStopped) ? qU.addDistanceInUse() : null) && void 0 !== Rt ? Rt : null === (bt = eT()) || void 0 === bt ? void 0 : bt.horizontal) && void 0 !== Lt ? Lt : null)
                }), 0)
              }))
            }(It)
        } catch (Rt) {
          return dt("fetch"), await DT({
            site: ab,
            error: Rt
          }, (() => {
            (0, DL.showUnsupported)((0, Dp.q)("fetch"), qb.e.fetch, `the previews did not load: ${String(Rt)}`)
          })), null
        }
        let Bt;
        st(), lt("loading" === (0, gp.u)() ? "load" : "build");
        try {
          Bt = await qt
        } catch (Rt) {
          return dt("fetch"), await DT({
            site: ab,
            error: Rt
          }, (() => {
            (0, DL.showUnsupported)((0, Dp.q)("fetch"), qb.e.fetch, `the ${null!==ft&&void 0!==ft?ft:"client"} build did not load: ${String(Rt)}`)
          })), null
        }
        const Dt = (0, wA.h)(),
          Mt = !Dt && !0 !== fh.h.getItem(Hb),
          Ct = !Dt && "loading" === (0, gp.u)();
        lt("load"), await (0, xA.c)(Bt, {
          reloadFailedDownload: Mt
        }), Ct && !(0, gp.R)() && await (0, xA.c)(Bt, {
          reloadFailedDownload: Mt
        });
        let jt = !1,
          Wt = !1;
        const ut = (0, gp.k)();
        if (!(0, gp.R)() && ("compile" === ut || "instantiate" === ut) && (0, gp.M)()) {
          const tt = (0, gp.h)();
          console.warn(`${xb} the wasm client did not ${ut} here (${tt}): loading it again`);
          const pt = await async function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HA,
              ht = !1,
              Lt = 0;
            for (const Rt of pt) {
              if (!tt.retryable()) break;
              if (tt.outOfMemory() && (ht = !0, "spent" === tt.stepDownMemory())) return {
                recovered: !1,
                tries: Lt,
                outOfMemory: ht,
                spent: !0
              };
              if (await tt.sleep(Rt), Lt++, await tt.retry()) return {
                recovered: !0,
                tries: Lt,
                outOfMemory: ht,
                spent: !1
              }
            }
            return ht ||= tt.outOfMemory(), {
              recovered: !1,
              tries: Lt,
              outOfMemory: ht,
              spent: !1
            }
          }({
            sleep: tt => (0, ph.d)(tt),
            outOfMemory: () => (0, wh.b)((0, gp.j)()),
            retryable: gp.M,
            stepDownMemory: () => "instantiate" !== (0, gp.k)() || !km() || (0, IL.w)() ? "none" : "halve" === (0, IL.t)() ? "halved" : "spent",
            retry: xA.f
          });
          jt = pt.outOfMemory, Wt = pt.spent;
          const {
            tries: ht,
            recovered: Lt
          } = pt, Rt = Lt ? tt : (0, gp.h)();
          (0, DL.reportLoadRecovery)({
            step: "load",
            stage: ut,
            oom: jt,
            outcome: Lt ? "recovered" : "gaveUp",
            tries: ht,
            detail: Rt
          })
        }
        Qt ??= performance.now();
        const Pt = BU;
        if (!(0, gp.R)()) {
          (0, gp.O)() && "compile" !== ut && "instantiate" !== ut && fh.h.setItem(Hb, !0);
          const tt = (0, gp.k)();
          if (dt("instantiate" === tt || null === tt ? `instantiate_${Xt((0,gp.j)())}` : tt), "call" === tt) AT({
            site: RL.x,
            error: (0, gp.j)(),
            header: null
          }, Pt);
          else {
            const pt = null !== tt && void 0 !== tt ? tt : "instantiate",
              ht = () => {
                (0, DL.showUnsupported)((0, Dp.q)(pt), qb.e[pt], (0, gp.h)())
              },
              Lt = "compile" === ut || "instantiate" === ut ? ut : tt;
            if ("compile" === Lt || "instantiate" === Lt) {
              const tt = jt || (0, wh.b)((0, gp.j)());
              if (xe && (tt && km() ? !Wt && "spent" !== (0, IL.t)(Date.now(), !0) : (0, wp.i)())) {
                const pt = (0, gp.h)();
                return (0, DL.reportLoadReload)((0, Dp.q)(Lt), qb.e[Lt], pt), em(`the wasm client ${tt?"ran out of memory to":"did not"} ${Lt} here (${pt})`), null
              }(0, DL.showUnsupported)(tt ? "memory" : (0, Dp.q)(Lt), qb.e[Lt], (0, gp.h)())
            } else if ("fetch" === pt) {
              const tt = [Bt.url().href, yp.f.url().href];
              await DT({
                site: ab,
                error: (0, gp.h)(),
                urls: tt
              }, (() => {
                ht()
              }))
            } else ht()
          }
          return null
        }(0, np.T)(Bt.url()) && (0, DL.reportUnstreamedCoreLoad)();
        const gt = (0, gp.y)();
        let Ft, nt = Pt;
        lt("core");
        try {
          nt = {
            ...Pt,
            wasm: gt.LT()
          };
          const {
            Ti: tt
          } = Bt.bindings, pt = tt.vbt();
          if (pt !== Zh.z) return dt("core_other"), AT({
            site: RL.b,
            error: `core ABI ${pt}, page ABI ${Zh.z}`,
            header: null
          }, nt), null;
          const [ht, Lt] = (0, Zh.ke)();
          Ft = new tt(ht, Lt)
        } catch (Rt) {
          return dt(`core_${Xt(Rt)}`), AT({
            site: RL.b,
            error: Rt,
            header: null
          }, nt), null
        }
        dt("ok"), BU = nt, DU = Bt.bindings;
        const vt = new RL.g(Ft, gp.o, {
          onCrash: tt => {
            var pt;
            null === (pt = Ke) || void 0 === pt || pt.crashed(tt),
              function(tt, pt, ht, Lt) {
                if ("webgpu" !== pt || (0, wA.d)()) return !1;
                const Rt = function(tt) {
                  if (tt.site === RL.c && (0, pL.s)(tt.error)) return "frames_refused";
                  return tt.site === Vb && (0, pL.v)(tt.error) ? "start_failed" : null
                }(tt);
                if (null === Rt) return !1;
                if (null !== (0, pL.gb)(Rt, Lt, (0, LL.d)(tt.error))) return (0, DL.countRenderLost)(Rt, tt.error, Le), !1;
                return Gh.A.reloaded(null, !1), (0, DL.reportRenderReload)("webgpu", "start_failed" === Rt ? 0 : 1, ht, {
                  cause: Rt,
                  error: tt.error,
                  context: Le,
                  session: mT(null)
                }), Xm(), !0
              }(tt, ft, nt, Kt) || AT(tt, nt)
          },
          onNetEvent: Cm,
          onReconnectGrace: Jk,
          onJoinPreloadEnded: Sk,
          onCoreErrors: (tt, pt) => {
            var ht, Lt;
            tt.some((tt => {
              let {
                code: pt
              } = tt;
              return pt === Zh.F.RenderDeviceLost
            })) && ((0, wA.t)(), (0, eh.f)(), ve.deviceLost(), "webgpu" === ft && ((0, LL.e)(Re), Gh.A.lost())), null === (ht = Ke) || void 0 === ht || ht.coreErrors(tt);
            const Rt = () => {
              (0, DL.reportCoreErrors)(tt, pt, nt, ((tt, pt) => {
                var ht;
                return tt === Zh.F.EnvUnknownSky ? (0, DL.unknownSkyWords)(Vp.d.get("skyBox")) : tt === Zh.F.RenderDeviceLost ? (0, DL.deviceLossWords)(pt, Le.boundAtMs) : null === (ht = Re) || void 0 === ht ? void 0 : ht.Zbt(tt, pt)
              }))
            };
            tt.some((tt => {
              let {
                code: pt
              } = tt;
              return pt === Zh.F.EnvUnknownSky
            })) ? queueMicrotask(Rt) : Rt(), null === (Lt = pG) || void 0 === Lt || Lt.coreErrors(tt)
          },
          onRenderReload: (tt, pt, ht) => {
            ! function(tt, pt, ht, Lt, Rt, At) {
              var bt;
              if ((0, wA.d)()) return;
              const Ut = pt === Zh.Zc.WEBGPU,
                Gt = Lt === Zh.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                et = Lt === Zh.Zc.RESTORE_LOST,
                kt = Ut && (0, Gh.n)(Le.adapter, ht, "lost" === Gt, et),
                Tt = (0, LL.h)(Re);
              null === (bt = Ke) || void 0 === bt || bt.reload(Ut, ht, Gt, null === Tt || void 0 === Tt ? void 0 : Tt.message);
              const Ot = Ut ? (0, pL.gb)(Gt, Rt, Tt) : null;
              if (null !== Ot) {
                (0, DL.countRenderLost)(Gt, Tt, Le);
                const pt = void 0 === Tt ? "" : ` (${Tt.message})`;
                return void tt.crash(DL.RENDER_RELOAD_SITE, new Error(`${(0,DL.renderReloadMessage)("webgpu",Gt,ht)} and ${Ot}${pt}`))
              }
              const rt = Ut ? "webgpu" : "webgl1" === At ? "webgl1" : "webgl";
              "lost" === Gt && (0, wA.t)();
              if (!Ut) {
                if (Ne.gaveUp(), !(0, wp.i)()) {
                  (0, DL.countRenderLost)(Gt, Tt, Le);
                  const pt = void 0 === Tt ? "" : ` (${Tt.message})`;
                  return void tt.crash(DL.RENDER_RELOAD_SITE, new DL.GraphicsLostError(`${(0,DL.renderReloadMessage)(rt,Gt,ht)} and ${wp.f}${pt}`))
                }
                console.warn(`${xb} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, DL.reportRenderReload)(rt, ht, BU, {
                from: "game",
                cause: Gt,
                restoreLost: et,
                adapterRemembered: kt,
                error: Tt,
                context: Le,
                session: mT(tt.sunShadowsHeld())
              }), (0, wA.q)();
              const ft = (0, mt.g)();
              let Kt = !1;
              const it = () => {
                Kt || (Kt = !0, Ut && "lost" !== Gt ? Xm() : we.reload(Xm, Ut))
              };
              let qt = null;
              const ot = (0, mt.q)((() => {
                null !== qt && clearTimeout(qt), ft ? setTimeout(it, lm) : it()
              }));
              !Kt && ft && (qt = setTimeout((() => {
                ot(), it()
              }), jm))
            }(vt, tt, pt, ht, Kt, ft)
          },
          onEnvEvent: tt => {
            var pt;
            tt.kind === Zh.V.SkyImages ? null === (pt = aU) || void 0 === pt || pt.onEvent(tt.payload) : tt.kind === Zh.V.EnvLighting && (EU = 1 === tt.payload[0])
          },
          onImages: tt => {
            var pt;
            null === (pt = SU) || void 0 === pt || pt.onEvent(tt)
          },
          onModelRequest: tt => {
            var pt;
            null === (pt = VU) || void 0 === pt || pt.request(tt)
          },
          onModelTaken: (tt, pt) => {
            var ht;
            null === (ht = VU) || void 0 === ht || ht.taken(tt, pt)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(tt, pt) {
                const ht = QU;
                if (null === ht || tt.isStopped) return;
                ht.restore((tt => {
                  (0, DL.reportTerrainTextureFailure)(tt, pt)
                })).then((pt => {
                  !1 !== pt || tt.isStopped ? !0 === pt && console.info(`${xb} terrain textures handed over again after the renderer lost them`) : console.warn(`${xb} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(vt, nt)
            }))
          },
          onKeepAlive: tt => {
            const pt = null === MG ? void 0 : CG.get(MG);
            void 0 !== pt && bA(pt, tt)
          },
          onSends: () => {
            ! function(tt) {
              const pt = performance.now();
              if (tt.forEachNetOut(pT), Em(tt), (0, RL.S)(tt, {
                  worldgen: uU,
                  mesh: nU
                }), null !== re) try {
                re.sendsWent(tt, pt, performance.now())
              } catch (Rt) {
                Mm(Rt)
              }
            }(vt)
          }
        }, "webgpu" === ft);
        if (qU = vt, null === (bt = Ch.e.wasmNetReady) || void 0 === bt || bt.call(Ch.e, (() => vt.isStopped ? 0 : vt.netKeptFrames)), null !== tt) {
          vt.setAntiCheatProbes(gb(gp.o, tt.checks)), tt.watchHeld(nb.CoreFrame, (() => vt.frame)), tt.watchHeld(nb.GlueFrame, (() => Ft.frame));
          const pt = function(tt, pt) {
            const ht = new Fb(pt);
            let Lt = !1;
            ht.Pm(tt.Pm());
            const Rt = (0, RA.W)((() => {
              ht.Pm(tt.Pm())
            }), vb);
            let At = 6 * (0, RA.Q)() | 0;
            const bt = () => {
              ++At < 6 || (At = 0, tt.checks.stackCheck() && (Lt = !0))
            };
            (0, lb.e)(bt);
            const Ut = () => {
              const pt = tt.checkPadCall();
              0 !== pt && ht.setFlags(pt)
            };
            return (0, jb.h)(Ut), {
              onSend: bt,
              beforeFrame: () => {
                Lt && ht.originStackHit() && (Lt = !1)
              },
              onEvent: pt => {
                const Lt = tt.checkEvent(pt);
                ht.value(Zh.i.ProbeUsedProp, tt.usedProp()), 0 !== Lt && ht.setFlags(Lt)
              },
              stop: () => {
                (0, RA.Z)(Rt), (0, lb.d)(bt), (0, jb.g)(Ut)
              }
            }
          }(tt, ((tt, pt, ht) => {
            let Lt = !1;
            return KT(vt, (() => {
              Lt = vt.rings.input.writeRecord(Zh.tb.AntiCheat, tt, pt, ht, 0)
            })), Lt
          }));
          vt.isStopped ? pt.stop() : xU = pt
        }
        kU = (tt, pt, ht) => vt.rings.cmd.writeCmd(tt, pt, ht), mU = tt => vt.rings.cmd.growForCmd(tt), qG = !1, Tm(), (0, xt.w)(vt, {
          core: Ft,
          memory: gp.o,
          staleOr: (tt, pt, ht, Lt) => DT({
            site: tt,
            error: pt
          }, ht, Lt),
          reportReplayFault: (tt, pt) => {
            (0, DL.reportReplayFault)(tt, pt, BU)
          },
          reportCameraFault: tt => {
            (0, DL.reportCameraDirectorFault)(tt, BU)
          },
          audio: YU,
          options: Vp.d,
          onNetEvent: Cm,
          sessionInfo: tt => {
            var pt;
            return (null === (pt = dG) || void 0 === pt ? void 0 : pt.conn) === tt ? dG.info : null
          },
          onEventOverflow: Bk,
          replayShaderPack: tt => {
            var pt;
            null === (pt = pG) || void 0 === pt || pt.replay(tt)
          },
          hasPackModel: tt => {
            var pt, ht;
            return null !== (null !== (pt = null === (ht = Om()) || void 0 === ht ? void 0 : ht.modelUrl(tt)) && void 0 !== pt ? pt : null)
          },
          connectionSuspended: () => {
            var tt, pt;
            return null !== (tt = null === (pt = PG) || void 0 === pt ? void 0 : pt.resume.isResuming()) && void 0 !== tt && tt
          },
          beforeWrite: () => (!OG && vt.rings.net.cursor > 0 && Wm(vt, !1, "all"), !vt.isStopped),
          beforeOp: () => (!OG && vt.netWrittenSinceFrame > 0 && Wm(vt, !1, "budget"), !vt.isStopped)
        }), (0, wt.I)({
          lockPointer: () => {
            if (!QR(ot)) return !1;
            try {
              Promise.resolve(ot.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Bp.c)()
          },
          leaveGame: () => {
            Yk()
          },
          canvas: () => ot
        }), HU = (0, wt.y)((() => {
          var tt;
          const pt = (0, xt.k)();
          null === (tt = (0, xt.t)()) || void 0 === tt || tt.followCursorAim(!0 === (null === pt || void 0 === pt ? void 0 : pt.isSessionLive) ? pt : null)
        })), YG && vt.setUiPrefs(YG);
        BG && vt.setEnvPrefs(BG);
        DG && vt.setLookPrefs(DG);
        const Zt = EA ? SA(EA.preventMovement) : null;
        Zt && uk(Zt);
        const yt = (0, IL.n)(),
          Nt = (0, IL.f)(vt, yt);
        NU = yt.basis, (0, nL.i)((0, XL.b)(null === Nt ? null : (0, oL.m)(Nt), (0, XL.g)())), yU = Nt;
        const Ht = (0, vp.d)();
        let Vt = 1 / 0,
          ct = !0,
          zt = yt.shedFootprintBytes;
        const Et = new IA.c(Ht, (() => Ft.ji()), (tt => {
          vt.crash(RL.o, tt)
        }));
        vU = Et, ZU = Et, (0, dL.i)(rT), null !== Nt && Et.setCeiling(Math.min((0, IA.l)(Nt), Vt, (0, IL.p)()));
        if (ct) {
          Et.setShed((tt => {
            const pt = vt.shedMemory("joinReserve" !== tt && "gcPressure" !== tt);
            return null !== pt && (null === yU || pt < yU) && (yU = pt, (0, nL.i)((0, XL.b)((0, oL.m)(pt), (0, XL.g)()))), pt
          }), ((tt, pt, ht) => {
            1 === pt ? (0, DL.reportMemoryShed)(tt, ht, BU) : console.warn(`${xb} wasm memory: shed again (${tt}): shed ${pt}`, ht.wasmMemoryShed)
          }), (() => vt.addDistanceInUse()));
          const tt = (0, pL.U)(gt);
          Et.setFootprint(new kb.b(zt, {
            storedChunks: () => Ft.ybt(),
            gpuBytes: () => {
              var pt;
              return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.Nbt()) && void 0 !== pt ? pt : 0
            },
            jsHeapBytes: kb.h,
            jsHeapFloorBytes: (0, kb.f)((0, PL.c)())
          })), (0, gL.j)("wasm", Et, (() => {
            YU.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          vU === Et && (Et.refreshStats(), fT(Et))
        })), document.addEventListener("visibilitychange", nm), window.addEventListener("pagehide", Zm), window.addEventListener("pagehide", sm), window.addEventListener("pagehide", dm), !1;
        const [St, Jt] = (0, jL.e)();
        Ie = (0, XL.h)((tt => {
          const pt = (0, XL.l)(tt, (0, XL.g)());
          return vt.setChunkAddDistance(pt.horizontal, pt.vertical)
        }), {
          horizontal: St,
          vertical: Jt
        }), vt.setAmbientOcclusion(!0 !== fh.g.getItem("disableAmbientOcclusion")), vt.setPoseLod(!0 !== fh.g.getItem(Pp.$)), vt.setDebugLog(Zh.K.Look, !0), vt.setDebugLog(Zh.K.CameraSet, !0), (0, Tb.startLookDebug)("wasm", {
          look: () => vt.takeDebugLog(Zh.K.Look),
          cameraSets: () => vt.takeDebugLog(Zh.K.CameraSet)
        }), (0, RR.m)("remesh") && (vt.setDebugLog(Zh.K.Remesh, !0), tp = () => vt.takeDebugLog(Zh.K.Remesh), ib = new Kb((0, Ob.j)(), tp));
        var tp;
        const pp = function(tt, pt, ht, Lt) {
          const Rt = new yR,
            At = tt => fh.g.getItem(tt);
          Rt.sync(At, pt), (0, mh.X)();
          const bt = (0, Gt.o)("customBindingsChanged", (() => {
            Rt.sync(At, pt)
          }));
          (0, VL.n)(pt);
          const Ut = new Set,
            et = (0, wt.y)((() => {
              var tt;
              Ut.size > 0 && HR() && !0 === (null === (tt = (0, xt.k)()) || void 0 === tt ? void 0 : tt.localPlayerAlive()) && Gt.m.bm("usedKeyboard")
            })),
            kt = dR.b.heldSizer((() => (0, jh.m)(tt))),
            mt = XR(tt, pt, {
              prevents: tt => Rt.prevents(tt) && !(0, cL.A)(),
              keyPressed: tt => {
                Rt.moves(tt) && (Ut.add(tt), HR() ? Gt.m.bm("usedKeyboard") : xL.k && (0, Op.g)(Op.b.get("gameState")) && !(0, cL.s)() && Gt.m.bm(rt.C))
              },
              keyReleased: tt => {
                Ut.delete(tt)
              },
              keysReleased: () => {
                Ut.clear()
              },
              resized: () => {
                wR.h.measure(tt.getBoundingClientRect()), (0, WR.p)()
              },
              sizeCanvas: kt,
              watchRenderScale: pt => {
                const ht = (0, jh.n)(tt, pt),
                  Lt = dR.b.onRelease(pt),
                  Rt = sR.c.onRelease(pt);
                return () => {
                  ht(), Lt(), Rt()
                }
              },
              coverHeld: () => sR.c.isHeld(),
              touchStarting: () => {
                wR.h.measure(tt.getBoundingClientRect())
              },
              viewShown: ht,
              touchUiShown: () => Op.b.get("isTouchScreen"),
              ctrlCombosAreGames: HR,
              inspect: (tt, pt, ht) => {
                Rt.checks(pt, ht) && Lt(tt)
              },
              canLock: () => QR(tt)
            }),
            Tt = (0, mL.d)(pt);
          return () => {
            bt(), et(), (0, VL.n)(null), Tt(), mt()
          }
        }(ot, ((tt, pt, ht, Lt, Rt) => {
          KT(vt, (() => {
            vt.rings.input.writeRecord(tt, pt, ht, Lt, Rt)
          })), !rG && (0, ER.h)(tt, Rt) && (0, ER.e)((() => {
            qU !== vt || ze || vt.isStopped || !Jm() || Wm(vt, !1, "budget", !1)
          }))
        }), (() => He), (tt => {
          var pt;
          null === (pt = xU) || void 0 === pt || pt.onEvent(tt)
        }));
        if (vt.isStopped) return pp(), null;
        WU = pp;
        const hp = () => !vt.isStopped && !ce;
        if (vt.isStopped) return null;
        (0, gp.V)((() => {
          "call" === (0, gp.k)() && vt.crash(RL.x, (0, gp.j)())
        }));
        const Lp = (0, RL.U)(vt.rings.worker, (() => {
          Wm(vt, !1, document.hidden ? "all" : "budget")
        }));
        uU = function(tt, pt, ht) {
          return iT().then((tt => {
            let {
              prefetchWorldgenWorker: pt
            } = tt;
            pt()
          }), (() => {})), new Bb({
            module: (0, gp.r)(),
            decodeSettings: tt => {
              const pt = (0, xt.t)();
              if (null === pt) throw new Error("no game code to decode the world-gen seed with");
              return pt.decodeMapSettings(tt)
            },
            loadWorker: qT,
            onMapWithoutWorldgen: () => {
              oT((tt => {
                let {
                  stopWorldgenWorkerPrefetch: pt
                } = tt;
                pt()
              }))
            },
            onLoadFailed: tt => {
              (0, DL.reportWorldgenLoadFailure)(tt, BU)
            },
            onWorkerLost: (tt, pt) => {
              !async function(tt, pt, ht) {
                const Lt = tt === Ib || tt.startsWith(Qb);
                if (!Lt || pt) return void ht.Km(Lt);
                const Rt = () => {
                  ht.Km(!0)
                };
                let At;
                try {
                  At = await ht.scriptUrl()
                } catch {
                  return void Rt()
                }
                await ht.staleOr({
                  site: RL.H,
                  error: new Error(`a world-gen worker's load failed (${tt}): ${At}`),
                  urls: [At]
                }, Rt)
              }(tt, pt, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: tt
                  } = await iT();
                  return tt()
                },
                staleOr: (tt, pt) => DT(tt, pt, {
                  stillWanted: ht
                }),
                Km: pt => {
                  (0, DL.reportWorldgenWorkerLost)(tt, pt, BU, {
                    build: (0, pA.j)(),
                    ageMs: (0, sL.C)()
                  })
                }
              })
            },
            onStartTimeout: tt => {
              (0, DL.reportWorkerStartTimeout)(RL.H, tt, BU)
            },
            onGaveUp: tt => {
              (0, DL.reportWorldgenGaveUp)(tt, BU)
            },
            onMemoryStats: tt => {
              var pt;
              null === (pt = vU) || void 0 === pt || pt.noteWorldgen(tt)
            },
            onMemoryGone: () => {
              var tt;
              null === (tt = vU) || void 0 === tt || tt.worldgenGone()
            },
            write: (ht, Lt, Rt, At, bt) => {
              KT(tt, (() => {
                tt.rings.worker.writeWorkerRecord(ht, Lt, Rt, 0, At, bt) || tt.crash(RL.H, `a world-gen record of kind ${Lt} did not fit the worker-in ring`)
              })), pt()
            }
          })
        }(vt, Lp, hp), nU = function(tt, pt) {
          return new iA({
            module: (0, gp.r)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: tt
              }, pt] = await Promise.all([ht.e(54).then((() => ht(58805))), Promise.resolve().then((() => ht(97))).then((tt => {
                let {
                  isMobile: pt
                } = tt;
                return pt()
              }), (() => !1))]);
              return {
                create: tt,
                count: (0, Lh.h)(pt),
                maxKeptLightStates: pt || (0, hh.m)() ? 1 : void 0
              }
            },
            write: (ht, Lt, Rt, At, bt, Ut) => {
              (0, WR.m)(), KT(tt, (() => {
                tt.rings.worker.writeWorkerRecord(ht, Lt, Rt, At, bt, Ut) || tt.crash(RL.p, `a meshing record of kind ${Lt} did not fit the worker-in ring`)
              })), pt()
            },
            onWorkerLost: tt => {
              (0, DL.reportWorkerLost)(RL.p, tt, BU)
            },
            onLightFault: (tt, pt) => {
              (0, DL.reportLightFault)(tt, pt, BU)
            },
            onStartTimeout: tt => {
              (0, DL.reportWorkerStartTimeout)(RL.p, tt, BU)
            },
            onMemoryStats: (tt, pt) => {
              var ht;
              null === (ht = vU) || void 0 === ht || ht.noteMeshWorker(tt, pt)
            },
            onMemoryGone: tt => {
              var pt;
              null === (pt = vU) || void 0 === pt || pt.meshWorkerGone(tt)
            },
            fail: (pt, ht) => {
              const Lt = () => {
                tt.crash(RL.p, void 0 === ht ? pt : new Error(pt, {
                  cause: ht
                }))
              };
              void 0 !== ht ? DT({
                site: RL.p,
                error: ht
              }, Lt) : Lt()
            }
          })
        }(vt, Lp), Mk();
        const Rp = (0, PA.r)(Jp.clientSideServerUrls.staticUrl, {
            onTableFailed: tt => {
              DT({
                site: DL.MODEL_FEED_SITE,
                error: tt
              }, (() => {}), {
                stillWanted: hp
              })
            },
            packUrl: tt => {
              var pt, ht;
              return null !== (pt = null === (ht = Om()) || void 0 === ht ? void 0 : ht.modelUrl(tt)) && void 0 !== pt ? pt : null
            }
          }),
          Ap = function(tt, pt, ht) {
            const Lt = ht => {
              var Lt, Rt;
              return null !== (Lt = null === (Rt = pt()) || void 0 === Rt ? void 0 : Rt.drawnUrl(ht)) && void 0 !== Lt ? Lt : tt.url(ht)
            };
            return (0, WA.i)((0, YA.o)(Lt), ht)
          }(Rp, (() => VU), Om),
          bp = new YA.f(Ap, (tt => {
            console.warn(`${xb} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
          }));
        SU = bp, JU = new XA(vt, Ap, ((tt, pt) => {
          void 0 === pt ? console.warn(`${xb} ${tt}`) : fm(tt, pt)
        }));
        const Up = new dA.m(Rp, function(tt, pt) {
          let Lt = !1,
            Rt = null,
            At = null;
          const bt = {
              onUnavailable: (ht, Lt) => {
                At ??= DT({
                  site: DL.MODEL_POOL_SITE,
                  error: ht,
                  urls: Lt
                }, (() => {
                  (0, DL.reportModelPoolFailure)(ht, tt)
                }), {
                  stillWanted: pt
                })
              },
              onWorkerLost: pt => {
                (0, DL.reportWorkerLost)(DL.MODEL_POOL_SITE, pt, tt)
              },
              onModuleRetry: (pt, ht) => {
                (0, DL.reportModelsModuleRetry)(pt, ht, tt)
              }
            },
            Ut = ht.e(56).then((() => ht(58812))).then((tt => {
              let {
                pageModelPool: pt
              } = tt;
              if (Lt) return null;
              const ht = pt(bt);
              return Rt = ht.unlisten, cU = ht.pool, Mk(), ht.pool
            }), (tt => (Lt || bt.onUnavailable(tt, void 0), null)));
          return zU = () => {
            var tt;
            Lt = !0, null === (tt = Rt) || void 0 === tt || tt(), cU = null
          }, (tt, pt) => Ut.then((ht => {
            var Lt;
            return null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.build(tt, pt)) && void 0 !== Lt ? Lt : (0, gA.x)(tt, "the model workers did not load")
          })).then((tt => null !== At && (0, gA.l)(tt) ? At.then((() => tt)) : tt))
        }(nt, hp), (tt => {
          tt.startup ? (RT(), DT({
            site: DL.MODEL_FEED_SITE,
            error: tt.error,
            urls: "" === tt.url ? void 0 : [tt.url]
          }, (() => {
            (0, DL.reportModelFailure)(tt, nt)
          }))) : (0, DL.reportModelFailure)(tt, nt)
        }), {
          onWritten: (tt, pt) => {
            bp.glbWritten(tt, pt)
          },
          onTaken: (tt, pt) => {
            bp.glbTaken(tt, pt)
          },
          onPackFileFailed: (tt, pt) => {
            console.warn(`${xb} the texture pack's model file ${tt} failed: the shipped one loads`, pt)
          }
        });
        VU = Up;
        const Gp = new CA.g(vt);
        QU = Gp, Gp.swap((tt => {
          const pt = () => {
            (0, DL.reportTerrainTextureFailure)(tt, nt)
          };
          if (Qe) return void pt();
          const ht = () => !Qe,
            Lt = null === tt.url ? void 0 : [tt.url];
          DT({
            site: RL.E,
            error: tt.error,
            urls: Lt
          }, pt, {
            stillWanted: ht
          })
        })).then((tt => {
          null !== tt && (tt || vt.isStopped || console.warn(`${xb} the core refused the terrain textures: terrain draws untextured`), AG(vt))
        }));
        const ep = new nh(vt, ((tt, pt) => {
          console.warn(`${xb} ${tt}`, ...void 0 === pt ? [] : [pt])
        }));
        ep.feed(), null !== ft && function(tt, pt, Lt, Rt, At, bt) {
          let Ut = null,
            et = null,
            kt = !1;
          const mt = {
            textures: null,
            stop: () => {
              var tt, pt;
              kt = !0, null === (tt = et) || void 0 === tt || tt(), null === (pt = Ut) || void 0 === pt || pt(), uA.d.setSettled(null), null !== DU && Rk.clear(DU)
            }
          };
          IU = mt, et = Km().follow((et => {
            null !== et && Promise.all([ht.e(265), ht.e(59)]).then((() => ht(58768))).then((ht => {
              let {
                PackTextures: Tt
              } = ht;
              if (kt || tt.isStopped) return;
              const Ot = new Tt({
                feed: et,
                terrain: pt,
                backend: Lt,
                stopped: () => tt.isStopped,
                landed: () => {
                  AG(tt)
                },
                packSwapped: () => {
                  (0, WA.g)(Rt), bt.feed((() => async function(tt) {
                    const pt = null === tt ? null : await tt.averageColours;
                    return null === pt ? vh() : Fh(pt)
                  }(Ot.assets))), (0, sA.l)(Ot.files()), At.refresh().then((tt => {
                    null !== tt && console.info(`${xb} texture pack models: ${tt.resent} of ${tt.delivered} files written again, ${tt.refetched} refetched`)
                  }))
                },
                settled: (tt, pt, ht) => {
                  var Lt;
                  (uA.d.setSettled({
                    state: tt,
                    files: pt
                  }), function(tt, pt, ht) {
                    const Lt = null === tt.gameSource && (0, ML.f)(tt.pack);
                    if (null === pt) return;
                    const Rt = (0, BL.i)(pt.error),
                      At = Lt ? "settings" : pt.source;
                    Gt.m.bm(BL.b, {
                      failure: Rt,
                      source: At,
                      pack: CL(tt)
                    }), (0, DL.reportTexturePackKeptOut)(At, Rt, pt.error, ht)
                  }(tt, ht, BU), null === ht) && function(tt) {
                    const pt = DU;
                    null !== pt && Rk.apply(pt, tt).then((pt => {
                      pt && tt && console.info(`${xb} the texture pack's animations are in (${Object.keys(tt).length} files)`)
                    }))
                  }(null === (Lt = tt.pack) || void 0 === Lt ? void 0 : Lt.animations)
                },
                settling: () => {
                  uA.d.setSettled(null)
                },
                warn: fm,
                maxTextureSize: () => Promise.resolve((0, pL.ob)(document.createElement("canvas")))
              });
              mt.textures = Ot, Ut = Ot.start()
            }), (tt => {
              console.warn(`${xb} the texture pack's terrain didn't load: the built atlas stays`, tt)
            }))
          }))
        }(vt, Gp, ft, bp, Up, ep);
        const kp = () => {
            vt.setTextureLayers("")
          },
          rp = tt => {
            (Sp ??= ht.e(74).then((() => ht(58818))).then((tt => {
              let {
                TEXTURE_NAMES: pt
              } = tt;
              return pt
            }), (tt => {
              throw Sp = null, tt
            })), Sp).then((tt => {
              vt.setTextureLayers(tt) || vt.isStopped || (console.warn(`${xb} the core refused the texture names: textured Boxes draw textureNotFound`), kp())
            }), (pt => {
              if (vt.isStopped) return;
              const [ht, ...Lt] = tt;
              void 0 === ht ? DT({
                site: DL.TEXTURE_NAMES_SITE,
                error: pt
              }, (() => {
                console.warn(`${xb} the texture names didn't load, so textured Boxes draw textureNotFound`, pt), kp()
              }), {
                stillWanted: hp
              }) : setTimeout((() => {
                rp(Lt)
              }), ht)
            }))
          };
        if (rp(UU), null !== ft && !await async function(tt, pt, ht, Lt, At, bt) {
            var Ut;
            const Gt = (0, pL.U)(ht);
            if (null === Gt) return tt.crash(Vb, new Error(`this ${Lt} build has no openRenderer`)), !1;
            let et;
            Re = Gt;
            try {
              var kt, mt, Tt, Ot;
              const Rt = null !== (kt = null === (mt = KU) || void 0 === mt ? void 0 : mt.pagePreviews()) && void 0 !== kt ? kt : null,
                Ut = null !== (Tt = null === (Ot = KU) || void 0 === Ot ? void 0 : Ot.previewModule(ht)) && void 0 !== Tt ? Tt : null;
              if (null === Rt || null === Ut) {
                null === Rt || void 0 === Rt || Rt.endSession(!1), et = (0, jh.g)().sampleCount, await (0, pL.c)(pt, Gt, bt, mm, et, await At), Uh.c.noteOpened();
                const tt = (0, pL.i)(ht);
                null === tt && console.warn(`${xb} this ${Lt} build has no image registry: sky and model images won't show`), (0, MA.i)(tt)
              } else {
                (0, wA.d)() && await (0, Tp.i)();
                const ht = (0, wA.C)();
                if (null !== ht) {
                  const pt = (0, LL.h)(Gt),
                    Lt = `${ht.why}${void 0===pt?"":` (${pt.message})`}`;
                  return tt.crash(DL.RENDER_RELOAD_SITE, ht.webgpu ? new Error(Lt) : new DL.GraphicsLostError(Lt)), !1
                }
                et = await Rt.bindSession(Ut, pt, (async tt => (0, pL.y)(Gt, Vb, bt, tt, mm, await At)))
              }
            } catch (Rt) {
              return function(tt) {
                if (!xe || !(0, hL.k)(tt) || (0, wA.d)()) return !1;
                if (!(0, wp.i)()) return wp.v && (tt.message += Um), !1;
                return (0, wp.z)(), (0, DL.reportGlOpenReload)(tt.message), Gm(), em(`the renderer couldn't open (${tt.message})`), !0
              }(Rt) || tt.crash(Vb, Rt), !1
            }(function(tt, pt) {
              const ht = tt,
                {
                  requestCapture: Lt,
                  takeCapture: Rt
                } = ht;
              if ("function" !== typeof Lt || "function" !== typeof Rt) return;
              const At = {
                request() {
                  Lt.call(ht, pt)
                },
                take() {
                  var tt;
                  return null !== (tt = Rt.call(ht)) && void 0 !== tt ? tt : null
                }
              };
              window[Rb] = At
            })(pt, et), Te = et, pe = !0;
            const rt = performance.now();
            return Le.boundAtMs = null !== (Ut = (0, wA.F)()) && void 0 !== Ut ? Ut : rt, Le.indirectHangs = (0, wA.v)(), Le.restoresSkipped = (0, wA.H)(), console.info(`${xb} ${Lt} renderer bound at ${Math.round(rt)} ms`), !tt.isStopped
          }(vt, Ft, gt, ft, it, It)) return null;
        null !== ft && null !== Yt && (fe = new iR(Yt, It !== ot, {
          runMid: tt => ze || rG ? Zh.Pb.Refused : vt.renderMid(tt),
          midRefusal: tt => ze || rG ? GG : vt.midRefusal(tt),
          inGame: () => He && Sm() && Dm()
        }));
        if (null !== ft) {
          var fp, Kp, ip;
          (0, Zp.G)(ft);
          const tt = function(tt, pt, ht) {
            return {
              canvas: pt,
              maxTextureSize: ZA,
              lm: ht,
              resize: (tt, pt, ht) => {
                (0, VL.r)(Zh.tb.Resize, 0, tt / ht, pt / ht, (0, VL.i)(ht))
              },
              restoreSize: () => {
                const pt = (0, jh.m)(tt);
                null !== pt && (0, VL.r)(Zh.tb.Resize, 0, pt.cssWidth, pt.cssHeight, (0, VL.i)(pt.renderScale))
              },
              onFrameDrawn: tt => (yA.add(tt), () => {
                yA.delete(tt)
              })
            }
          }(ot, It, (() => !vt.isStopped && Sm()));
          he = tt, ht.e(247).then((() => ht(37269))).then((pt => {
            let {
              devTools: ht
            } = pt;
            vt.isStopped || ht.setHost(function(tt) {
              return {
                tools: NA,
                async downloadScene(pt, ht) {
                  let {
                    width: Lt,
                    height: Rt,
                    colouring: At
                  } = ht;
                  "screenshot" === pt && null === At ? await (0, vA.c)(tt, Lt, Rt) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (pt, ht, Lt) => (0, vA.b)(tt, pt, ht, Lt),
                snapshotNextFrame: () => (0, vA.g)(tt)
              }
            }(tt))
          }), (tt => {
            console.warn(`${xb} the developer tools didn't load: no captures this session`, tt)
          }));
          const pt = "webgpu" === ft && null !== (fp = null === Ot || void 0 === Ot || null === (Kp = Ot.adapter) || void 0 === Kp ? void 0 : Kp.vendor) && void 0 !== fp ? fp : null;
          Oe = {
            backend: ft,
            canvas: It,
            element: ot,
            fallbackReason: null !== (ip = null === Ot || void 0 === Ot ? void 0 : Ot.reason) && void 0 !== ip ? ip : null,
            adapterVendor: pt
          }, Ym();
          try {
            (0, WR.C)(ft, It, pt)
          } catch (Rt) {
            (0, WR.D)(), console.error(`${xb} the quality steps didn't start`, Rt)
          }
        }
        const {
          storagePullBreaks: qp,
          splitPassBreaks: op
        } = await it;
        op && console.warn(`${xb} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Ip = function(tt, pt, ht) {
          var Lt;
          const Rt = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.reason) && void 0 !== Lt ? Lt : "none";
          return Ab.has(Rt) ? {
            messageKey: pt ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Rt && "override" === (null === tt || void 0 === tt ? void 0 : tt.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: bb.has(Rt) && !ht ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Ot, (0, Gh.k)(), (0, kh.e)());
        if ((0, RR.m)("webgpuloss")) {
          var Qp, Yp;
          const tt = {
            backend: ft,
            reason: null !== (Qp = null === Ot || void 0 === Ot ? void 0 : Ot.reason) && void 0 !== Qp ? Qp : null,
            source: null !== (Yp = null === Ot || void 0 === Ot ? void 0 : Ot.source) && void 0 !== Yp ? Yp : null,
            storagePullBreaks: qp,
            noWebGpu: Ip.messageKey
          };
          (0, mb.d)((pt => {
            pt.noteWasmPick(tt)
          }))
        }
        const Mp = "webgpu" === ft;
        if (pG = (0, mp.h)(Mp ? vt : null, Mp && null !== (Ut = null === (et = KU) || void 0 === et ? void 0 : et.pagePreviews().Dr) && void 0 !== Ut ? Ut : null, Ip, fm), ze) return null;
        if (Et.reserveAtJoin((0, IA.j)(null !== Nt && void 0 !== Nt ? Nt : oL.f)), vt.isStopped) return null;
        const Cp = function() {
            const tt = (0, hb.i)();
            return null === tt ? null : new Lb(tt)
          }(),
          jp = tt => {
            var pt, ht;
            if (kG = performance.now(), mG = !1, null !== Cp && void 0 !== Cp && Cp.skips(tt, Dm())) return fG++, void requestAnimationFrame(jp);
            if (null === (pt = fe) || void 0 === pt || pt.animationFrame(tt), null !== re) try {
              re.animationFrame(tt)
            } catch (Rt) {
              Mm(Rt)
            }
            if (function(tt, pt) {
                return pt && !ze && !rG && Jm() && Sm() && tt.framePaces(performance.now())
              }(vt, He)) {
              var Lt;
              if (fG++, Xe.animationFrame(kG, "paced", He), vt.writePendingInput(), (0, wt.g)(tt, um), Bm(!1, tt), null !== re) try {
                re.framePaced()
              } catch (Rt) {
                Mm(Rt)
              }
              return null === (Lt = fe) || void 0 === Lt || Lt.afterAnimationFrame(tt, "paced", kG), void requestAnimationFrame(jp)
            }
            Wm(vt, He, "budget", !0, "animationFrame") && (Xe.animationFrame(kG, vt.lastFrameKind, He), (0, Th.f)(vt.lastFrameKind) && Sm() && (0, wt.g)(tt, um), Bm(He && ne, tt), ve.frame(vt.lastFrameKind, He && Sm(), tt), Ne.frame(vt.lastFrameKind, He && Sm()), (0, Th.b)(vt.lastFrameKind) && Gh.A.drew(), GT(vt), Et.afterFrame(), null === (ht = fe) || void 0 === ht || ht.afterAnimationFrame(tt, vt.lastFrameKind, kG), requestAnimationFrame(jp))
          },
          Xp = () => {
            requestAnimationFrame(jp), vt.warmBeforeJoin((0, hA.c)(null), RL.l.Home)
          };
        ! function(tt, pt) {
          return function(tt, pt, ht) {
            return "after_answer" === ht && tt && "webgpu" !== pt
          }(tt, pt, ap.c.wasm_boot_after_matchmake_v1)
        }(xe, ft) ? Xp(): (0, zp.f)(eU).then((() => {
          ze || vt.isStopped || Xp()
        }));
        return function(tt) {
          if (tt.has("inputLog") && (0, NR.f)((tt => {
              let {
                action: pt,
                down: ht,
                press: Lt
              } = tt;
              console.info(`${xR} input ${pt} ${ht?"down":"up"} press ${Lt} at ${performance.now().toFixed(1)}`)
            })), tt.has("inputDump")) {
            const tt = [];
            VR = tt, Object.assign(window, {
              bloxdInputDump: () => tt.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), wU = function(tt) {
          let pt = null;
          const ht = () => {
              null !== pt && (clearInterval(pt), pt = null)
            },
            Lt = () => {
              document.hidden ? pt ??= setInterval((() => {
                YT(tt) || ht()
              }), bU) : ht()
            };
          return document.addEventListener("visibilitychange", Lt), Lt(), () => {
            ht(), document.removeEventListener("visibilitychange", Lt)
          }
        }(vt), vt
      }(pt).then((tt => {
        var pt;
        (Lt(BU), lU(null !== tt), null !== tt ? (Yt = performance.now(), se.reach("core_ready", performance.now())) : se.done(), CU(tt), null === tt) ? null === (pt = KU) || void 0 === pt || pt.pagePreviews().endSession(null === (0, gp.k)()): RG("booted")
      }), (tt => {
        Lt(BU), lU(!1), se.done(), CU(null), AT({
          site: cb,
          error: tt,
          header: null
        }, BU)
      }))
    }

    function Lk() {
      const tt = DU;
      null !== tt && Ee().then((pt => {
        let {
          pageBuiltInAnimationPack: ht
        } = pt;
        ht().provide(tt)
      }), (tt => {
        console.warn(`${xb} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, tt)
      }))
    }
    const Rk = new class {
      constructor(tt) {
        this.deps = tt, this.latest = 0, this.held = null
      }
      apply(tt, pt) {
        return this.load(tt, pt, 0)
      }
      async load(tt, pt, ht) {
        var Lt;
        const Rt = ++this.latest,
          At = this.deps.compiler;
        if (void 0 === pt || null === pt || "object" !== typeof pt || 0 === Object.keys(pt).length || null === At) return this.drop(tt), !1;
        if ((null === (Lt = this.held) || void 0 === Lt ? void 0 : Lt.module) === tt && (0, ah.Ce)(this.held.files, pt)) return !1;
        try {
          const [ht, Lt] = await Promise.all([At(), this.deps.builtIns()]);
          if (Rt !== this.latest) return !1;
          const bt = await ht(pt, tL, {
            builtIns: Lt
          });
          if (Rt !== this.latest) return !1;
          const Ut = this.call(tt, bt);
          if (void 0 === Ut) throw new Jh("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: tt,
              files: pt
            },
            function(tt) {
              for (let pt = 0; pt + 2 < tt.length; pt += 3) {
                ("error" === tt[pt] ? console.error : console.warn)(`Animation for the texture pack: ${tt[pt+1]}: ${tt[pt+2]}`)
              }
            }(Ut), !0
        } catch (Ut) {
          var bt;
          if (Rt !== this.latest) return !1;
          this.drop(tt), 0 === ht && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Ut);
          const Lt = (null !== (bt = this.deps.retryAfterMs) && void 0 !== bt ? bt : Sh)[ht];
          return void 0 === Lt || Ut instanceof Jh || (0, Eh.j)(tt) || setTimeout((() => {
            Rt === this.latest && this.load(tt, pt, ht + 1)
          }), Lt), !1
        }
      }
      call(tt, pt) {
        try {
          return tt.nbt(pt)
        } catch (ht) {
          throw (0, Eh.m)(tt, ht), ht
        }
      }
      clear(tt) {
        this.latest++, this.drop(tt)
      }
      drop(tt) {
        const pt = this.held;
        if (this.held = null, (null === pt || void 0 === pt ? void 0 : pt.module) === tt && !(0, Eh.j)(tt)) try {
          this.call(tt, null)
        } catch {}
      }
    }({
      compiler: Hh.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: tt
        } = await Ee();
        return tt().whenSet()
      },
      warn: fm
    });
    async function Ak(tt, pt) {
      let Lt = !1;
      await bk({
        matchmake: async () => {
          const {
            guestJoinTarget: Rt,
            guestJoinWithPack: At
          } = await ht.e(139).then((() => ht(58737)));
          return Lt ? Rt(tt, pt, qm()) : (Lt = !0, At(tt, pt, (pt => om(tt, pt)), qm))
        },
        onFailure: tt => {
          (0, DL.showJoinFailure)(tt, BU)
        },
        rejoin: lk,
        invalidateTrafficCode: Xk
      })
    }
    async function bk(tt) {
      let {
        matchmake: pt,
        onFailure: ht,
        rejoin: Rt,
        invalidateTrafficCode: At,
        pageReady: bt,
        signal: Ut
      } = tt;
      const Gt = () => !0 === (null === Ut || void 0 === Ut ? void 0 : Ut.aborted);
      let et;
      const kt = uA.d.rejoinHold();
      lG = null, wm(), (0, uL.g)();
      const mt = (0, sL.bb)("wasm", OT);
      let Tt = !1,
        Ot = performance.now();
      try {
        if (!await XU) return {
          kind: "stopped"
        };
        if (Gt()) return {
          kind: "pA"
        };
        Se().catch((() => {}));
        let tt = await pt();
        var ft, Kt;
        if (Ot = performance.now(), !Gt()) TT(null !== (ft = null === (Kt = tt.target.session) || void 0 === Kt ? void 0 : Kt.gameNameWithVariation) && void 0 !== ft ? ft : null);
        const ht = () => performance.now() - tt.matchedAt <= tt.freshMs,
          Lt = Gk(tt.target).catch((() => {}));
        ht() && !Gt() && (et = new mA(tt.target, {
          signal: Ut
        }));
        const At = performance.now();
        let kt = () => {};
        Gt() || (kt = function(tt, pt) {
          Wt(), tt || Ct || null !== Mt && "ok" !== Mt || (Ct = !0, (0, rt.B)("wasm_boot_wait", performance.now(), `${Dt}:${pt()}:${(0,it.k)()}`)), jt++;
          let ht = !1;
          return () => {
            ht || (ht = !0, jt--)
          }
        }(MU, Fp.k), null === Ut || void 0 === Ut || Ut.addEventListener("abort", kt, {
          once: !0
        }));
        const mt = await jU;
        if (kt(), null === Ut || void 0 === Ut || Ut.removeEventListener("abort", kt), null === mt) return {
          kind: "stopped"
        };
        var lt;
        if (function(tt) {
            var pt, ht;
            if (qt.b.markGameEngineConstructed(), Bt) return;
            Bt = !0;
            const Lt = Math.max(tt, null !== (pt = It) && void 0 !== pt ? pt : tt);
            (0, ot.f)("ready", Math.max(0, (null !== (ht = Qt) && void 0 !== ht ? ht : Lt) - Lt) / 1e3)
          }(At), Gt() || (null !== Qt && null !== Yt ? (0, rt.B)("wasm_core_ready", Yt) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), tt.target.session && FU(tt.target.session.gameNameWithVariation)), await Lt, !ht() && !Gt()) null === (lt = et) || void 0 === lt || lt.rematched(), tt = await pt(), Ot = performance.now();
        if (Gt()) return {
          kind: "pA"
        };
        const Xt = await async function(tt) {
          var pt, ht, Lt;
          let {
            signal: Rt,
            rejoin: At = null,
            early: bt,
            pageReady: Ut
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Rt && void 0 !== Rt && Rt.aborted) throw new DOMException("the join was left", "AbortError");
          const Gt = (et = wG, kt = performance.now(), null !== et && kt - et < JR);
          var et, kt;
          wG = null;
          const mt = new AbortController,
            Tt = null !== (pt = null === (ht = tt.session) || void 0 === ht ? void 0 : ht.gameNameWithVariation) && void 0 !== pt ? pt : null;
          TT(Tt), Tk({
            controller: mt,
            game: Tt
          }), xG = null, null === (Lt = zG) || void 0 === Lt || Lt.abort(), zG = null, EG = !1, SG = null, JG.clear();
          const Ot = () => {
            (0, th.i)(mt, (0, th.e)(Rt))
          };
          null === Rt || void 0 === Rt || Rt.addEventListener("abort", Ot, {
            once: !0
          });
          try {
            var ft, Kt, it, qt, ot, It, Qt;
            const pt = await jU;
            if (null === pt || pt.isStopped || ze) throw new Error("no core is running to join a game with");
            if (pt.warmBeforeJoin((0, hA.c)(null !== (ft = null === (Kt = tt.session) || void 0 === Kt ? void 0 : Kt.gameNameWithVariation) && void 0 !== ft ? ft : null), RL.l.Play), tt.session && null !== pG) {
              const pt = await kk(pG.join(tt.session.gameNameWithVariation), mt.signal);
              if ((0, RR.m)("webgpuloss")) {
                const ht = tt.session.gameNameWithVariation,
                  Lt = pG.couldntRunInJoinedGame();
                (0, mb.d)((tt => tt.noteWasmJoin(ht, pt, Lt)))
              }
              if (null !== pt) throw new mp.e(pt)
            } else null !== pG && await kk(pG.joinWithoutGame(), mt.signal);
            const [, , , {
              joinRoom: ht
            }] = await kk(Promise.all([(0, xt.n)(pt), Gk(tt), null === Ut || void 0 === Ut ? void 0 : Ut(), Se()]), mt.signal), Lt = tt.session, Rt = Lt ? {
              ...Wk,
              attachSocket: pt => {
                const ht = Zk(pt, tt.endpoint);
                var Rt;
                null !== ht && (dG = {
                  conn: ht,
                  info: Lt
                }, null === (Rt = WG) || void 0 === Rt || Rt(Lt.playerDbId));
                return ht
              }
            } : Wk, et = await ht(Rt, tt, {
              signal: mt.signal,
              early: bt
            }).catch((tt => {
              throw function(tt) {
                if (!(tt instanceof hp.e)) return tt;
                if ("roomError" === tt.stage && null !== SG) return Uk(new hp.e(tt.message, tt.stage, tt.code, SG), tt);
                const pt = "closed" === tt.stage && null !== HG ? JG.get(HG.conn) : void 0;
                return void 0 === pt ? tt : Uk(new hp.e(tt.message, tt.stage, pt.code, null, tt.socketOpened), tt)
              }(tt)
            }));
            if (jG !== mt) throw et.leave(), new DOMException("the join was left", "AbortError");
            qk(et), null === (it = nU) || void 0 === it || it.newGame();
            const kt = function(tt, pt) {
              var ht, Lt;
              const {
                session: Rt
              } = tt, At = void 0 === Rt ? tt.joinOptions.lobbyName : Rt.lobbyName;
              return {
                endpoint: tt.endpoint,
                game: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.gameNameWithVariation) && void 0 !== ht ? ht : tt.roomName,
                lobby: String(null !== At && void 0 !== At ? At : null),
                sessionId: pt,
                postCookies: null !== (Lt = tt.postCookies) && void 0 !== Lt ? Lt : null
              }
            }(tt, et.seat.sessionId);
            CG.set(et, kt), GA(kt);
            const Tt = performance.now(),
              Ot = {
                conn: et.conn,
                rejoin: At,
                game: null !== (qt = null === (ot = tt.session) || void 0 === ot ? void 0 : ot.gameNameWithVariation) && void 0 !== qt ? qt : "",
                joinedAt: Tt,
                rejoinedAt: Gt ? Tt : null,
                overflow: null
              };
            uG = Ot,
              function(tt, pt) {
                zk();
                const ht = {
                  endpoint: pt,
                  roomId: tt.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new KL({
                    reconnect: (tt, pt, Lt) => async function(tt, pt, ht, Lt) {
                      const {
                        roomId: Rt,
                        roomToken: At
                      } = Ek(tt, pt), bt = qU;
                      if (null === bt || bt.isStopped || ze) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Ut
                      } = await kk(Se(), ht), Gt = {
                        ...Wk,
                        attachSocket: pt => PG !== tt || 0 === tt.heldConn ? (pt.close(), null) : Zk(pt, tt.endpoint, !0)
                      };
                      return Ut(Gt, tt.endpoint, Rt, At, {
                        signal: ht,
                        onAttached: Lt
                      })
                    }(ht, tt, pt, Lt),
                    releaseSeat: tt => {
                      !async function(tt, pt) {
                        const {
                          roomId: ht,
                          roomToken: Lt
                        } = Ek(tt, pt);
                        try {
                          const {
                            leaveHeldSeat: pt
                          } = await Se();
                          await pt(tt.endpoint, ht, Lt)
                        } catch (Rt) {
                          console.warn(`${xb} the held seat of a game left while it reconnected couldn't be released`, Rt)
                        }
                      }(ht, tt)
                    },
                    isLive: () => PG === ht && null !== uG && !ze,
                    iH: tt => {
                      NG = tt, ck()
                    },
                    onReconnected: tt => {
                      ! function(tt) {
                        const pt = MG;
                        if (null !== pt && pt !== tt) {
                          const ht = CG.get(pt);
                          void 0 !== ht && CG.set(tt, ht), Pe === pt && (Pe = tt),
                            function(tt, pt) {
                              Bh === tt && (Bh = pt)
                            }(pt, tt), pt.detach()
                        }
                        qk(tt)
                      }(tt)
                    },
                    onGaveUp: (tt, pt) => {
                      ! function(tt, pt, ht) {
                        var Lt, Rt;
                        console.warn(`${xb} gave up reconnecting (${ht.reason}, ${ht.attempts} attempts)`, ht.lastError), (0, DL.reportReconnectGaveUp)(ht, BU);
                        const At = null !== (Lt = null === (Rt = uG) || void 0 === Rt ? void 0 : Rt.rejoin) && void 0 !== Lt ? Lt : null;
                        ak(tt, "gaveUp"), Qk();
                        const bt = {
                          code: tt.dropCode,
                          name: null,
                          reason: hU,
                          canReconnect: !pt,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        dk(bt, pt ? null : At, !1, {
                          reasonKey: LU,
                          canPlayAgain: pt
                        })
                      }(ht, tt, pt)
                    }
                  })
                };
                PG = ht, null !== gG && gG.conn === tt.conn && ht.resume.onInitialInfo(gG)
              }(et, tt.endpoint), performance.mark(JA.i), null === (It = ie) || void 0 === It || It.joined(), null === (Qt = qe) || void 0 === Qt || Qt.joined(), (0, rt.B)("wasm_joined", Tt), se.reach("joined", Tt), pt.warmBeforeJoin(new Uint32Array, RL.l.Joined), setTimeout((() => {
                MG === et && (0, rt.n)()
              }), 0), Lk(), console.info(`${xb} joined ${tt.roomName} as ${et.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Yt = xG;
            xG = null, null !== Yt && Dk(Ot, Yt.mask, Yt.frames);
            const Bt = JG.get(et.conn);
            return JG.clear(), void 0 !== Bt && (qk(null), sk(et.conn, Bt.code, Bt.reason)), et
          } finally {
            var Yt;
            null === Rt || void 0 === Rt || Rt.removeEventListener("abort", Ot), jG === mt && ik(MG, null), (null === (Yt = HG) || void 0 === Yt ? void 0 : Yt.join) === mt && (HG = null)
          }
        }(tt.target, {
          signal: Ut,
          rejoin: Rt(tt.target),
          early: et,
          pageReady: bt
        });
        return Tt = !0, {
          kind: "joined",
          game: Xt
        }
      } catch (st) {
        if (st instanceof DOMException && "AbortError" === st.name || Gt()) return {
          kind: "pA"
        };
        if (ze) return {
          kind: "stopped"
        };
        if (EG && (EG = !1, await At().catch((tt => {
            console.warn(`${xb} the cached traffic code could not be dropped`, tt)
          }))), null === await jU) return {
          kind: "stopped"
        };
        if (st instanceof mp.e) return ht(st, performance.now() - Ot), {
          kind: "failed",
          error: st,
          reloading: !1
        };
        const tt = st instanceof hp.e && st.code === Lt.c.outdatedVersion.code,
          pt = () => null === MG,
          Rt = await DT({
            site: DL.JOIN_SITE,
            error: st,
            outdated: tt
          }, (() => {
            ht(st, performance.now() - Ot)
          }), {
            stillWanted: pt
          });
        return {
          kind: "failed",
          error: st,
          reloading: Rt
        }
      } finally {
        var Xt;
        Tt || mt.end(), uA.d.releaseHold(kt);
        const tt = null === (Xt = et) || void 0 === Xt ? void 0 : Xt.release();
        tt && (0, DL.reportUnusedSeat)(tt, BU)
      }
    }

    function Uk(tt, pt) {
      return tt.stack = pt.stack, tt
    }

    function Gk(tt) {
      return tt.session ? gU.forJoin(tt.session.gameNameWithVariation) : Promise.resolve()
    }

    function ek(tt, pt) {
      gU.ahead(tt, pt)
    }

    function kk(tt, pt) {
      return (0, th.s)(pt), new Promise(((ht, Lt) => {
        const Rt = () => {
          Lt((0, th.e)(pt))
        };
        pt.addEventListener("abort", Rt, {
          once: !0
        }), tt.then((tt => {
          pt.removeEventListener("abort", Rt), ht(tt)
        }), (tt => {
          pt.removeEventListener("abort", Rt), Lt(tt)
        }))
      }))
    }

    function mk() {
      Tk(null)
    }

    function Tk(tt) {
      var pt, ht, Lt, Rt;
      (Fm(null === tt ? "left" : "replaced"), null === tt && se.done(), null === (pt = qe) || void 0 === pt || pt.left(), function() {
        const tt = PG;
        null !== tt && ak(tt, "left")
      }(), null === dU || dU.left) || (dU.left = !0, null === (Rt = (0, xt.k)()) || void 0 === Rt || Rt.socketLeft(), (0, Tt.n)({
        websocketUrl: null
      }));
      jG && (0, th.i)(jG, new DOMException("the join was left", "AbortError")), Qk(null !== tt), null === (ht = pG) || void 0 === ht || ht.leave();
      const At = MG;
      null !== tt && uA.d.setGame(tt.game), ik(null, null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.controller) && void 0 !== Lt ? Lt : null), null === At || void 0 === At || At.leave(), null === tt && (fk = !0, Kk()), Ik(0), (0, cp.g)()
    }

    function Ok() {
      return null !== qU && 0 !== (qU.headerWord(yh.K.LoadSteps) & yh.X.PlayerBound) && Jm() && !ve.isShown()
    }

    function rk() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const pt = performance.now();
      return (0, eL.k)(tt, pt - VG, pt - cG)
    }
    let fk = !1;

    function Kk() {
      const tt = qU;
      !fk || rG || He || (fk = !1, ze || null === tt || tt.isStopped || tt.releaseLeftGame())
    }

    function ik(tt, pt) {
      null !== pt && pt !== jG && (Ze = document.hidden), null === tt ? ye.end() : null === MG && ye.join(Ok), MG = tt, jG = pt, ge.joined(tt), null === MG && null === jG || (fk = !1), null === MG && null === jG && uA.d.setGame(void 0)
    }

    function qk(tt) {
      ik(tt, jG)
    }

    function Ik(tt) {
      const pt = qU;
      return null !== kU && !ze && null !== pt && !pt.isStopped && (!!kU(hp.j, 0, (0, hp.B)(tt)) && (qG = !0, 0 === tt || rG || Wm(pt, !1, "all"), !0))
    }

    function Qk() {
      var tt, pt;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, sL.g)();
      const ht = null !== (tt = null === (pt = uG) || void 0 === pt ? void 0 : pt.overflow) && void 0 !== tt ? tt : null;
      uG = null, null !== ht && (0, DL.reportEventOverflow)(ht, BU)
    }

    function Yk() {
      null !== MG || null !== jG ? mk() : yk()
    }

    function Bk(tt, pt) {
      console.warn(`${xb} the event buffer refused records in ${pt} frames (categories ${tt})`), ze || (null !== uG ? Dk(uG, tt, pt) : null !== jG && function(tt, pt, ht) {
        var Lt;
        const Rt = function(tt, pt) {
          return null === tt ? "drop" : tt.activated ? "keep" : 0 !== (pt & yh.z.NetSession) ? "fail" : "drop"
        }((null === (Lt = HG) || void 0 === Lt ? void 0 : Lt.join) === tt ? HG : null, pt);
        "keep" === Rt ? xG = {
          mask: pt,
          frames: ht
        } : "fail" === Rt && (0, th.i)(tt, new Error("the join's net session was lost to an event overflow"))
      }(jG, tt, pt))
    }

    function Dk(tt, pt, ht) {
      const Lt = tt.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Lt.frames += ht, Lt.acks++, Lt.mask |= pt;
      const Rt = function(tt, pt, ht) {
        if (0 === (tt & yh.z.NetSession)) return "none";
        const Lt = null !== pt.rejoinedAt && ht - pt.rejoinedAt < tA;
        return null === pt.rejoin || Lt ? "fail" : "rejoin"
      }(pt, tt, performance.now());
      "none" !== Rt && queueMicrotask((() => {
        if (uG !== tt) return;
        const pt = "rejoin" === Rt && rk();
        Lt.outcome = pt ? "rejoined" : "failed", dk(function(tt, pt) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: tt,
            automaticallyReconnect: pt,
            requiresRefresh: !1
          }
        }(null !== tt.rejoin, pt), tt.rejoin, pt), mk(), pt && (wG = performance.now())
      }))
    }

    function Mk() {
      xe && function(tt, pt) {
        let {
          mesh: ht,
          worldgen: Lt,
          modelPool: Rt
        } = tt;
        "landingPage" === pt ? (null === ht || void 0 === ht || ht.stopWorkers(), null === Lt || void 0 === Lt || Lt.stopWorker(), null === Rt || void 0 === Rt || Rt.stopWorkers()) : ((0, Op.g)(pt) || "inGame" === pt) && (null === ht || void 0 === ht || ht.restartWorkers(), null === Rt || void 0 === Rt || Rt.startWorkers())
      }({
        mesh: nU,
        worldgen: uU,
        modelPool: cU
      }, Op.b.get("gameState"))
    }

    function Ck(tt) {
      He = tt, Ve && jk(Ve, tt), Kk()
    }

    function jk(tt, pt) {
      tt.style.visibility = pt ? "visible" : "hidden"
    }

    function lk(tt) {
      var pt;
      const ht = tt.roomName,
        Lt = null !== (pt = tt.joinOptions.lobbyName) && void 0 !== pt ? pt : null;
      return () => {
        Ak(ht, Lt)
      }
    }

    function Xk() {
      return ht.e(139).then((() => ht(58737))).then((tt => {
        let {
          invalidateGuestTrafficCode: pt
        } = tt;
        return pt()
      })).catch((tt => {
        console.warn(`${xb} the cached traffic code could not be dropped`, tt)
      }))
    }

    function sk(tt, pt, ht) {
      var Rt, At, bt;
      let Ut = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (ze) return;
      if ((null === (Rt = uG) || void 0 === Rt ? void 0 : Rt.conn) !== tt) return void(null !== jG && JG.set(tt, {
        code: pt,
        reason: ht
      }));
      Fm("lost");
      const Gt = (null === (At = Pe) || void 0 === At ? void 0 : At.conn) !== tt,
        {
          rejoin: et,
          game: kt,
          joinedAt: mt
        } = uG;
      Qk(), zk();
      const Tt = (0, pp.e)(pt, (0, LA.e)(tt));
      if (console.info(`${xb} the game's connection closed with code ${pt} (${null!==(bt=Tt.name)&&void 0!==bt?bt:"unrecognised"})`), pt === Lt.c.gameOrPluginKick.code || Ut || (0, DL.reportDisconnect)(Tt, BU, {
          closeReason: ht,
          sinceJoinedMs: performance.now() - mt,
          game: kt
        }), Tt.requiresRefresh) {
        const tt = "outdatedVersion" === Tt.name,
          ht = new Error(`the game's connection closed with code ${pt}`),
          Lt = () => null === uG && null === jG;
        return void DT({
          site: DL.JOIN_SITE,
          error: ht,
          outdated: tt
        }, (() => {
          Lt() && dk(Tt, null, !1)
        }), {
          stillWanted: Lt
        })
      }
      const Ot = Tt.canReconnect ? et : null,
        rt = null !== Ot && (Tt.automaticallyReconnect || Gt && Ze && "inactivity" === Tt.name) && rk(pt);
      dk(Tt, Ot, rt)
    }

    function dk(tt, pt, ht) {
      var Rt;
      let At = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (ce) return;
      uA.d.unwantedLeave(ht && null !== pt && 0 === aG.size), null === (Rt = zG) || void 0 === Rt || Rt.abort();
      const bt = new AbortController;
      zG = bt;
      const Ut = null === pt ? null : () => {
        bt.signal.aborted || (bt.abort(), pt())
      };
      if (ht && null !== Ut) {
        const pt = tt.code === Lt.c.roomOutOfMemory.code;
        VG = performance.now(), pt && (cG = VG);
        const ht = new Mh.e(eL.c, (() => {
          VG = performance.now(), pt && (cG = VG), Ut()
        }));
        bt.signal.addEventListener("abort", (() => {
          ht.stop()
        }))
      }
      const Gt = {
        code: tt.code,
        name: tt.name,
        reason: tt.reason,
        reasonKey: At.reasonKey,
        reconnect: Ut,
        reconnecting: ht,
        requiresRefresh: tt.requiresRefresh,
        canPlayAgain: At.canPlayAgain
      };
      if (aG.size > 0)
        for (const Lt of [...aG]) try {
          Lt(Gt)
        } catch (et) {
          console.error(`${xb} an unwanted-leave listener threw`, et)
        } else lp((0, Dp.k)(tt, null !== Ut, ht), bt.signal).then((pt => {
          pt && (null !== Ut ? Ut() : tt.requiresRefresh && (0, Tp.g)())
        }))
    }
    const Wk = {
      attachSocket: tt => Zk(tt),
      onConnection: tt => (te.add(tt), () => {
        te.delete(tt)
      }),
      sendRaw: (tt, pt) => {
        const ht = dU;
        return null !== ht && ht.conn === tt && hT(ht, pt)
      },
      leaveRoom: Ik,
      closeSocket: tt => {
        var pt;
        (null === (pt = dU) || void 0 === pt ? void 0 : pt.conn) === tt && yk()
      },
      flushNet: Nk
    };

    function uk(tt) {
      var pt;
      let {
        aux: ht,
        payload: Lt
      } = tt;
      null === (pt = qU) || void 0 === pt || pt.queueOptions(ht, Lt)
    }

    function Pk(tt, pt) {
      uk(function(tt, pt) {
        return EA = tt ? {
          preventMovement: pt
        } : null, tt ? SA(pt) : {
          aux: Zh.fc.AdEnd,
          payload: aA
        }
      }(tt, pt))
    }

    function gk(tt) {
      var pt;
      YG = tt, null === (pt = qU) || void 0 === pt || pt.setUiPrefs(tt)
    }

    function Fk(tt, pt) {
      YU.setMaster(tt, pt)
    }

    function nk(tt) {
      var pt;
      BG = tt, null === (pt = qU) || void 0 === pt || pt.setEnvPrefs(tt)
    }

    function vk(tt) {
      var pt;
      DG = tt, null === (pt = qU) || void 0 === pt || pt.setLookPrefs(tt)
    }

    function Zk(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(tt.url).origin,
        Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (tt.readyState === WebSocket.CLOSING || tt.readyState === WebSocket.CLOSED) return console.warn(`${xb} a closing or closed socket can't be attached`), null;
      const Rt = qU;
      if (!Rt || Rt.isStopped) return console.warn(`${xb} no core is running to attach a socket to`), tt.close(), null;
      if (null === (0, xt.k)()) return console.warn(`${xb} the game has not started to attach a socket to`), tt.close(), null;
      if (bG > Zh.w) return console.warn(`${xb} this core has attached all the sockets it can; reload to play on`), tt.close(), null;
      if (qG && !rG && (Wm(Rt, !1, "all"), Rt.isStopped || ze)) return tt.close(), null;
      yk();
      const At = bG++;
      if (!pm(Rt, "open", At, Lt ? Zh.cc.Resume : 0)) return tt.close(), null;
      Lt || Vp.d.reset(), HG = null === jG ? null : {
        join: jG,
        conn: At,
        activated: !1
      }, tt.binaryType = "arraybuffer";
      const bt = new iL.b((() => {
          ! function(tt, pt) {
            if (dU !== pt || tt.isStopped || null === Hk(pt, tU)) return;
            pt.detach(), dU = null, xk(tt, pt, tU, "", !0), pt.ws.close()
          }(Rt, Ut)
        })),
        Ut = {
          ws: tt,
          conn: At,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Lt,
          token: null,
          detach: () => {
            bt.dispose(), tt.removeEventListener("message", Gt), tt.removeEventListener("open", et), tt.removeEventListener("close", kt)
          }
        },
        Gt = tt => {
          if (tt.data instanceof ArrayBuffer) {
            var pt;
            const ht = new Uint8Array(tt.data);
            bt.heard(), Ut.token = null !== (pt = (0, qL.b)(ht)) && void 0 !== pt ? pt : Ut.token,
              function(tt, pt, ht) {
                KT(tt, (() => {
                  tt.rings.net.writeFrame(pt, ht) || tt.crash(RL.t, `a socket frame of ${ht.byteLength} bytes did not fit the net-in ring`)
                }));
                const Lt = tt.rings.net.cursor >= Jb;
                !QT() && (Lt || tt.netWrittenSinceFrame >= Sb) && Wm(tt, !1, document.hidden ? "all" : "budget");
                BT(tt)
              }(Rt, At, ht)
          }
        },
        et = () => {
          Lt || (0, rt.B)("wasm_socket_open", performance.now());
          for (const pt of Ut.pending.splice(0)) tt.send(pt);
          Ut.pendingBytes = 0
        },
        kt = tt => {
          if (dU === Ut && Rt.rings.net.cursor > 0 && Wm(Rt, !1, "all"), dU === Ut) {
            if (Ut.detach(), dU = null, xk(Rt, Ut, tt.code, tt.reason) || wk(Rt, Ut)) return;
            pm(Rt, "close", At), Vk(At, Ut.left), sk(At, tt.code, tt.reason)
          }
        };
      return tt.addEventListener("message", Gt), tt.addEventListener("open", et), tt.addEventListener("close", kt), dU = Ut, null === (pt = (0, xt.k)()) || void 0 === pt || pt.socketAttached(At), (0, Tt.n)({
        websocketUrl: ht
      }), At
    }

    function yk() {
      const tt = dU;
      if (!tt) return;
      const pt = qU,
        ht = tt.resume;
      ht && (Nk(), dU !== tt) || (dU = null, tt.detach(), tt.ws.close(), null !== pt && (wk(pt, tt) || ht && xk(pt, tt, pU)) || (null !== pt && pm(pt, "close", tt.conn), Vk(tt.conn, tt.left)))
    }

    function Nk() {
      const tt = qU;
      null !== tt && !tt.isStopped && !ze && !rG && tt.rings.net.cursor > 0 && Wm(tt, !1, "all")
    }

    function wk(tt, pt) {
      var ht;
      if (!pt.resume) return !1;
      const Lt = PG;
      return null !== Lt && null !== pt.token && "" !== pt.token && (Lt.pendingHold = {
        conn: pt.conn,
        token: `${Lt.roomId}:${pt.token}`
      }), pm(tt, "close", pt.conn), null === (ht = (0, xt.k)()) || void 0 === ht || ht.socketDetached(pt.conn), !0
    }

    function xk(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const At = Hk(pt, ht);
      if (null === At) return !1;
      const {
        held: bt,
        token: Ut,
        game: Gt,
        joinedAt: et
      } = At;
      if (!pm(tt, "close", pt.conn, Zh.A.Held)) return !0;
      console.warn(`${xb} the game's connection ${Rt?"went silent":`dropped with code ${ht}`}, holding it`);
      const kt = {
        closeReason: Lt,
        sinceJoinedMs: performance.now() - et,
        game: Gt
      };
      return (0, DL.reportDisconnect)((0, pp.e)(ht), BU, kt, Rt ? "silent" : void 0), bt.heldConn = pt.conn, bt.dropCode = ht, bt.pendingHold = {
        conn: pt.conn,
        token: `${bt.roomId}:${Ut}`
      }, rG || Wm(tt, !1, "all"), !0
    }

    function Hk(tt, pt) {
      const ht = PG,
        Rt = uG,
        At = tt.token;
      return null === ht || null === Rt || ze || tt.left || Rt.conn !== tt.conn || null === At || "" === At ? null : (0, Lt.h)(pt) && ht.resume.canHoldSeat() ? {
        held: ht,
        token: At,
        game: Rt.game,
        joinedAt: Rt.joinedAt
      } : null
    }

    function Vk(tt, pt) {
      var ht;
      null === (ht = (0, xt.k)()) || void 0 === ht || ht.closeGame(tt), (0, zA.c)().close(tt), pt || (0, Tt.n)({
        websocketUrl: null
      })
    }

    function ck() {
      const tt = NG;
      if (null === tt) return;
      const pt = (0, xt.k)();
      ze || null === pt || pt.iH(tt) ? NG = null : performance.now() - oG.pause >= AU && (oG.pause = performance.now(), console.warn(`${xb} the cmd ring had no room for SetPaused(${tt}): written before the next frame`))
    }

    function zk() {
      const tt = PG;
      PG = null, null === tt || void 0 === tt || tt.resume.dispose()
    }

    function ak(tt, pt) {
      var ht, Lt;
      const {
        heldConn: Rt
      } = tt, At = tt.resume.resumingConn;
      tt.heldConn = 0, tt.pendingHold = null, PG === tt && (PG = null), "left" === pt ? tt.resume.leave() : tt.resume.dispose(), 0 === yG || (null === (ht = dU) || void 0 === ht ? void 0 : ht.conn) !== yG || "left" === pt && (null === (Lt = MG) || void 0 === Lt ? void 0 : Lt.conn) === yG || tm(yG), "gaveUp" === pt && 0 !== At && tm(At), 0 !== Rt && "refused" !== pt && (console.info(`${xb} the game held through its drop ${"left"===pt?"was left":"is given up"}`), null === qU || qU.isStopped || pm(qU, "close", Rt), Vk(Rt, !1))
    }

    function Ek(tt, pt) {
      const ht = pt.indexOf(":");
      return {
        roomId: ht < 0 ? tt.roomId : pt.slice(0, ht),
        roomToken: pt.slice(ht + 1)
      }
    }

    function Sk(tt) {
      (0, qh.logClientMeasurement)("join_preload", tt, {
        client: "wasm"
      })
    }

    function Jk(tt) {
      var pt;
      gG = tt;
      const ht = tt.replayOffer && ZG !== tt.conn;
      vG = ht ? tt.conn : 0, FG = ht || nG.has(tt.conn) ? 0 : tt.conn, ut.admitted(), tt.conn === yG && (yG = 0);
      const Lt = PG;
      null !== Lt && (null === (pt = uG) || void 0 === pt ? void 0 : pt.conn) === tt.conn && Lt.resume.onInitialInfo(tt)
    }

    function tm(tt) {
      var pt;
      const ht = dU;
      (null === ht || void 0 === ht ? void 0 : ht.conn) === tt && (ht.left = !0, null === (pt = (0, xt.k)()) || void 0 === pt || pt.socketLeft(), (0, Tt.n)({
        websocketUrl: null
      }), Ik(tt) ? setTimeout((() => {
        dU === ht && yk()
      }), hp.g) : yk())
    }

    function pm(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Rt = !1;
      return KT(tt, (() => {
        const {
          net: At
        } = tt.rings;
        Rt = "open" === pt ? At.writeOpen(ht, Lt) : At.writeClose(ht, Lt), Rt || tt.crash(RL.t, `a socket ${pt} did not fit the net-in ring`)
      })), Rt
    }

    function hm(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Rt = "noContext" === pt ? "noContext" : "blockedAfterLoss" === pt ? "graphicsLost" : tt;
      (0, DL.showUnsupported)(Rt, "unsupported", ht, {
        ...Lt,
        decline: pt
      })
    }
    const Lm = 1500;

    function Rm(tt) {
      return (0, pL.m)(tt) && (0, pL.q)(tt)
    }
    const Am = "wasmNoContextWaited";

    function bm(tt, pt) {
      const ht = (0, pL.q)(tt),
        Lt = ht ? (0, pL.kb)() : "",
        Rt = pt || (0, pL.fb)(Lt) ? "blockedAfterLoss" : ht ? "noContext" : "unsupported",
        At = `No WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`;
      return {
        decline: Rt,
        detail: "" === Lt ? At : `${At}; ${Lt}`,
        details: {
          missing: tt.missing.join(",")
        },
        retries: "unsupported" !== Rt && xe
      }
    }
    const Um = "; again after a reload";

    function Gm() {
      try {
        RT()
      } catch (tt) {
        console.warn(`${xb} stopping before the reload threw`, tt)
      }
    }

    function em(tt) {
      console.warn(`${xb} ${tt}: reloading once more onto the wasm client`), (0, wA.q)(), (0, DL.flushCrashReports)(Tp.b).then(Tp.g, Tp.g)
    }

    function km() {
      return xe && "address" !== wp.p.reason
    }

    function mm(tt, pt, ht, Lt) {
      return be(tt, pt, ht, Lt)
    }

    function Tm() {
      null === ee || null === qU || qU.isStopped || ze || null !== aU || null === kU || (aU = ee(kU, fm, Km().follow))
    }

    function Om() {
      var tt, pt, ht;
      return null !== (tt = null === (pt = IU) || void 0 === pt || null === (ht = pt.textures) || void 0 === ht ? void 0 : ht.files()) && void 0 !== tt ? tt : null
    }

    function rm(tt) {
      Km().follow((pt => {
        null !== pt && Promise.all([Promise.all([ht.e(265), ht.e(59)]).then((() => ht(58787))), (0, wA.I)()]).then((tt => {
          let [{
            followPagePackFiles: ht
          }, Lt] = tt;
          const Rt = null === Lt || (0, pL.m)(Lt) ? "webgl" : Lt.backend;
          ht(pt, WA.c, Rt, (tt => {
            WA.c.setPageFiles(tt)
          }), fm)
        }), (pt => {
          console.warn(`${xb} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, pt), tt()
        }))
      }))
    }

    function fm(tt, pt) {
      console.warn(`${xb} ${tt}`, pt)
    }

    function Km() {
      return oU ??= new Gb({
        load: tt => Promise.all([ht.e(265), ht.e(75)]).then((() => ht(58796))).then((pt => {
          let {
            startPageTexturePackFeed: ht
          } = pt;
          return ht(fm, tt)
        })),
        store: fh.f,
        Km: tt => {
          jU.then((() => {
            (0, DL.reportTexturePackFeedLoadFailure)(tt, BU)
          }))
        }
      }), oU
    }
    const im = tt => Km().follow(tt);

    function qm() {
      return Km().loaded()
    }
    const om = function(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Rt = 0;
        return async function(At, bt) {
          let Ut = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Gt = ++Rt,
            et = Lt() + pt,
            kt = await
          function(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Lt => {
              const Rt = setTimeout((() => {
                Lt(null), tt.then((tt => {
                  null !== tt && (tt.joinedWithout(), ht(tt))
                }))
              }), pt);
              tt.then((tt => {
                clearTimeout(Rt), Lt(tt)
              }))
            }))
          }(tt(At), pt, (tt => {
            Gt === Rt && Ut() && bt(tt, Lt() + pt).catch((tt => {
              ht("the texture pack step after the join failed", tt)
            }))
          }));
          return null === kt ? null : bt(kt, et)
        }
      }((tt => (0, dp.j)(tt) ? Km().request() : Km().forJoin()), Ub.e, fm),
      Im = function(tt, pt) {
        let ht = !1;
        return {
          setGamePackConfirm: tt => {
            ht = null !== tt, pt(tt)
          },
          packStep: (pt, Lt, Rt) => tt(pt, Lt, (() => ht && Rt()))
        }
      }(om, (tt => {
        Km().setGamePackConfirm(tt)
      }));

    function Qm(tt) {
      Im.setGamePackConfirm(tt)
    }

    function Ym() {
      if (ze || null !== re || null === ke || null === Oe) return;
      const {
        backend: tt,
        canvas: pt,
        fallbackReason: ht,
        adapterVendor: Lt
      } = Oe, Rt = ke;
      ke = null;
      try {
        re = Rt({
          backend: tt,
          canvas: pt,
          fallbackReason: ht,
          adapterVendor: Lt,
          joinedGame: () => ze ? null : MG,
          canSend: () => !ze && null !== MG && MG.conn === FG,
          inGame: Dm,
          shaderPackReach: () => {
            var tt, pt;
            return null !== (tt = null === (pt = pG) || void 0 === pt ? void 0 : pt.reachInJoinedGame()) && void 0 !== tt ? tt : null
          },
          pK: () => EU,
          msaa: () => Te > 1,
          writeCmd: (tt, pt, ht) => null !== kU && kU(tt, pt, ht),
          takeFailedMeshJobs: () => {
            var tt, pt;
            return null !== (tt = null === (pt = nU) || void 0 === pt ? void 0 : pt.takeFailedMeshJobs()) && void 0 !== tt ? tt : 0
          },
          readLoadCounts: tt => {
            var pt, ht;
            return null !== (pt = null === (ht = qU) || void 0 === ht ? void 0 : ht.readLoadCounts(tt)) && void 0 !== pt && pt
          },
          mainStalled: (tt, pt, ht, Lt) => {
            (0, DL.reportMainStall)(tt, pt, ht, Lt, BU)
          },
          Bx: tt => {
            var pt, ht, Lt;
            return null !== (pt = null === (ht = Re) || void 0 === ht || null === (Lt = ht.Bx) || void 0 === Lt ? void 0 : Lt.call(ht, tt)) && void 0 !== pt ? pt : -1
          }
        })
      } catch (At) {
        console.error(`${xb} the frame telemetry didn't start`, At)
      }
    }

    function Bm(tt, pt) {
      try {
        var ht, Lt, Rt;
        const At = pe && null !== (ht = null === (Lt = qU) || void 0 === Lt || null === (Rt = Lt.lastHeader) || void 0 === Rt ? void 0 : Rt.renderPending) && void 0 !== ht ? ht : 0;
        (0, WR.i)(pt, tt, Dm() && !(null !== EA), At)
      } catch (At) {
        (0, WR.D)(), console.error(`${xb} the quality steps stopped`, At)
      }
    }

    function Dm() {
      return null !== MG && Pe === MG && !ze
    }

    function Mm(tt) {
      const pt = re;
      re = null;
      try {
        null === pt || void 0 === pt || pt.stop()
      } catch {}
      console.error(`${xb} the frame telemetry threw: it stops`, tt)
    }

    function Cm(tt) {
      var pt, ht, Lt, Rt;
      if ((0, zA.c)().fire(tt), "message" === tt.type) {
        if (KG++, tt.Jk === Zh.Nc.ERROR && null !== jG) {
          var At;
          const {
            text: pt,
            dropsCache: ht
          } = (0, pp.m)((new TextDecoder).decode(tt.payload));
          EG ||= ht, (null === (At = HG) || void 0 === At ? void 0 : At.conn) === tt.conn && (SG = pt)
        } else if (tt.Jk === yh.wc.ResumeComplete) {
          var bt;
          ZG = tt.conn, tt.conn === vG && (vG = 0, FG = nG.has(tt.conn) ? 0 : tt.conn), null === (bt = PG) || void 0 === bt || bt.resume.onResumeComplete(tt.conn)
        }
        return
      }
      tt.phase === Zh.D.Left ? iG = tt.conn : tt.phase === Zh.D.Activated && (null === (pt = HG) || void 0 === pt ? void 0 : pt.conn) === tt.conn ? HG.activated = !0 : tt.phase === Zh.D.Resumed ? function(tt) {
        var pt, ht;
        yG = tt;
        const Lt = PG;
        if (null === Lt || 0 === Lt.heldConn || (null === (pt = dU) || void 0 === pt ? void 0 : pt.conn) !== tt || !dU.resume || null === uG) return;
        console.info(`${xb} the game resumed on conn ${tt}, waiting for its InitialInfo`);
        const Rt = Lt.heldConn;
        Lt.heldConn = 0, dU.resume = !1, uG.conn = tt, (null === (ht = dG) || void 0 === ht ? void 0 : ht.conn) === Rt && (dG = {
          conn: tt,
          info: dG.info
        }), Vp.d.apply({
          shopInfo: null,
          _shopVersion: Wp.b
        })
      }(tt.conn) : tt.phase === Zh.D.Held ? function(tt) {
        var pt;
        const ht = PG,
          Lt = null !== (pt = null === ht || void 0 === ht ? void 0 : ht.pendingHold) && void 0 !== pt ? pt : null;
        if (null !== ht && null !== Lt && Lt.conn === tt) return ht.pendingHold = null, ht.heldConn = tt, yG = 0, console.warn(`${xb} the core holds the game, reconnecting`), void ht.resume.onDropped(Lt.token);
        if (tt === yG) {
          yG = 0;
          const pt = qU;
          null === pt || pt.isStopped || (console.info(`${xb} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), pm(pt, "close", tt))
        }
      }(tt.conn) : tt.phase === Zh.D.Closed && (null === (ht = PG) || void 0 === ht || null === (Lt = ht.pendingHold) || void 0 === Lt ? void 0 : Lt.conn) === tt.conn && (PG.heldConn === tt.conn ? function(tt) {
        const pt = tt.heldConn,
          ht = tt.dropCode;
        ak(tt, "refused"), console.info(`${xb} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Vk(pt, !1), sk(pt, ht, "", !0)
        }))
      }(PG) : PG.pendingHold = null), tt.phase !== Zh.D.Held && tt.phase !== Zh.D.Left && tt.phase !== Zh.D.Closed || (nG.add(tt.conn), tt.conn === FG && (FG = 0));
      const Ut = Object.keys(Zh.D).find((pt => Zh.D[pt] === tt.phase)),
        Gt = 0 === tt.code ? "" : ` (code ${tt.code})`;
      console.info(`${xb} conn ${tt.conn}: ${null!==Ut&&void 0!==Ut?Ut:tt.phase}${Gt}, ${KG} raw messages so far`), (null === (Rt = MG) || void 0 === Rt ? void 0 : Rt.conn) !== tt.conn || tt.phase !== Zh.D.Left && tt.phase !== Zh.D.Closed || qk(null), sG !== tt.conn || tt.phase !== Zh.D.Left && tt.phase !== Zh.D.Closed || (sG = null, null === MG && null === jG && uA.d.setGame(void 0));
      for (const kt of [...te]) try {
        kt(tt.conn, tt.phase, tt.code)
      } catch (et) {
        (0, Nh.m)(et, `${xb} a connection listener threw`)
      }
    }
    const jm = 9e4,
      lm = 1e3;

    function Xm() {
      (0, wA.q)(), we.forget(), null === MG && null === jG || (0, vL.g)(), queueMicrotask((() => {
        Gm(), (0, DL.flushCrashReports)(Tp.b).then(Tp.g, Tp.g)
      }))
    }

    function sm() {
      const tt = qU;
      null === tt || tt.isStopped || null === dU || rG || !tt.hasPendingCommands() || Wm(tt, !1, "budget")
    }

    function dm(tt) {
      var pt;
      const ht = MG;
      tt.persisted || null === ht || (null === (pt = dU) || void 0 === pt ? void 0 : pt.conn) !== ht.conn || dU.left || ht.leave()
    }

    function Wm(tt, pt, Lt) {
      let Rt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const bt = rG;
      rG = !0;
      try {
        const Ut = tt.rings.net.cursor >= Jb;
        Ut && "all" !== Lt && !document.hidden && UT("backlog", `a shown tab's net-in is ${tt.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(tt, pt, Lt, Rt, At, bt) {
          var Ut, Gt, et, kt, mt;
          if (ze) return !1;
          const Tt = performance.now();
          if (KT(tt, Pm), ze || tt.isStopped) return !1;
          tT() && RG("modelsIn");
          ck(), UG = performance.now();
          const Ot = UG;
          iG = null, qG = !1, (0, wt.L)(), null === (Ut = xU) || void 0 === Ut || Ut.beforeFrame(), cR(UG, tt), (0, wt.F)(UG, gm), OG = !0;
          const ft = pt && Jm();
          let it;
          try {
            it = tt.frame(UG, ft, Lt)
          } finally {
            OG = !1
          }
          if (!it) return !1;
          const qt = tt.lastFrameKind;
          null === (Gt = Ke) || void 0 === Gt || Gt.frame(tt, qt, {
            enteredMs: Tt,
            coreStartMs: Ot,
            raf: At,
            nested: bt,
            skippedAnimationFrames: fG
          }), bt || (fG = 0);
          me.observe(null !== (et = null === (kt = tt.lastHeader) || void 0 === kt ? void 0 : kt.chunksCancelled) && void 0 !== et ? et : 0);
          const ot = (0, Th.b)(qt);
          (function(tt) {
            null !== ib && ib.afterFrame(performance.now(), tt)
          })(ot), null === (mt = ie) || void 0 === mt || mt.frame(tt, UG), pt && (ne = ot);
          ot && ((0, bh.e)(UG), Xe.frame(UG), ye.end());
          if (null !== re) try {
            re.frameRan(tt, UG, performance.now(), qt)
          } catch (Qt) {
            Mm(Qt)
          }
          "drawn" === qt && Sm() && function() {
            for (const tt of [...yA]) tt()
          }();
          tt.forEachNetOut(pT);
          const It = dU;
          null !== iG && (null === It || void 0 === It ? void 0 : It.conn) === iG && hT(It, hp.l);
          Em(tt), ge.watching && function(tt) {
            const pt = ge.frame(Pe, tt.headerWord(yh.K.LoadSteps));
            if (null === pt) return;
            setTimeout((() => {
              MG === pt && Pe !== pt && (0, rt.t)()
            }), 0)
          }(tt);
          (function(tt) {
            const pt = 0 !== (tt.headerWord(yh.K.LoadSteps) & yh.X.JoinPreload);
            pt !== XG && (XG = pt, (0, DL.setCrashAdPreload)(pt), (0, sL.S)())
          })(tt), pt && (! function(tt) {
            var pt, Lt, Rt, At, bt;
            if (null === MG || !Jm()) return;
            const Ut = tt.headerWord(yh.K.LoadSteps);
            null === le || Pe === MG && !le.frame(UG, 0 !== (Ut & yh.Z.TerrainDrawn)) || (le = null);
            if (0 === (Ut & yh.X.PlayerBound)) return;
            const Gt = tt.lastHeader,
              et = !pe || 0 === (null === Gt || void 0 === Gt ? void 0 : Gt.renderPending);
            !Ye && et && (Ye = !0, performance.mark(Eb));
            if (Pe === MG) return;
            const kt = null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.firstView) && void 0 !== pt ? pt : Zh.X.NotYet;
            if (pe && kt === Zh.X.NotYet) return void(0, HL.j)();
            if (Qe && (!0 !== (null === (Lt = (0, xt.k)()) || void 0 === Lt ? void 0 : Lt.isSessionLive) || !et)) return;
            var mt;
            Pe = MG, ye.shown(), pe && null !== uG && (0, hA.g)(uG.game, null !== (mt = tt.firstViewTerrainCodes()) && void 0 !== mt ? mt : []);
            const Tt = MG;
            if (setTimeout((() => {
                if (MG === Tt) {
                  const tt = performance.now();
                  (0, HL.i)((() => {
                    MG === Tt && (0, rt.r)(tt)
                  }))
                }
              }), 0), null === (Rt = pG) || void 0 === Rt || Rt.playable(), function() {
                clearTimeout(sU), sU = setTimeout((() => {
                  Dm() && oT((tt => {
                    let {
                      prefetchWorldgenWorker: pt
                    } = tt;
                    pt()
                  }))
                }), GU)
              }(), Dh(Tt, IT), Qe) return;
            Qe = !0, se.done(), Xe.shown(), performance.mark(JA.e), null === (At = ie) || void 0 === At || At.view(), (0, RR.m)("render") && Promise.all([ht.e(101), ht.e(63)]).then((() => ht(6954))).then((tt => {
              let {
                renderDebugPlayable: pt
              } = tt;
              pt()
            }), (tt => {
              console.warn("The render debug topic didn't load", tt)
            }));
            const Ot = Math.round(performance.now()),
              ft = tt.readViewQueuedPrograms();
            null !== ft && (0, rt.B)("wasm_view_links", Ot, (0, Kt.Gb)(ft));
            const it = null === je || null === Me ? 0 : Math.max(0, Me - je),
              qt = null === je ? null : Math.max(0, Ot - je),
              ot = pe ? tt.readFirstViewWait(it, null !== qt && void 0 !== qt ? qt : 0) : null;
            null !== ot && (0, rt.A)(ot);
            let It = null;
            if (pe && kt !== Zh.X.Drawn) {
              const pt = kt === Zh.X.HeldBackstop ? "held_draws" : "long",
                {
                  cause: ht
                } = cm(tt);
              if (console.warn(`${xb} playable at ${Ot} ms on the first view's ${pt} backstop, ${ht}: it wasn't drawn whole in time`), It = {
                  backstop: pt,
                  cause: ht
                }, (0, rt.B)("wasm_view_backstop", Ot, `${pt}:${ht}`), "long" === pt) {
                var Qt, Yt;
                const pt = null !== (Qt = null === (Yt = uG) || void 0 === Yt ? void 0 : Yt.game) && void 0 !== Qt ? Qt : "";
                le = new ZL.e((() => {
                  const {
                    cause: ht,
                    census: Lt
                  } = cm(tt);
                  (0, DL.reportFirstViewNoTerrain)(pt, ht, Lt, BU), (0, Np.p)("noTerrain")
                }))
              }
            } else console.info(`${xb} playable at ${Ot} ms${pe?"":" (no renderer)"}`);
            null === (bt = Ke) || void 0 === bt || bt.playable({
              at: Ot,
              sinceBoundMs: qt,
              rendererBound: pe,
              shownBy: It
            }), setTimeout(Ge, 0), (0, Ep.f)().catch((tt => {
              console.error(`${xb} item sprites didn't load, so item particles show the missing texture`, tt)
            })), BA.e.warm()
          }(tt), ot && null !== MG && 0 !== (tt.headerWord(yh.K.LoadSteps) & yh.Z.MeshLanded) && (Fe = MG), (0, DA.j)(null !== MG && Fe === MG && Pe !== MG), (0, DA.m)(null !== MG));
          (0, RL.S)(tt, {
            worldgen: uU,
            mesh: nU
          }),
          function(tt) {
            tt.forEachEvent(aR);
            for (const pt of zR) try {
              (0, NR.c)(pt)
            } catch (Qt) {
              if ((0, Nh.g)(Qt)) {
                tt.crashOn(RL.i, Qt);
                break
              }
              console.error(`${xR} an input action listener threw`, Qt)
            }
            zR.length = 0
          }(tt), Rt && (0, mh.b)();
          return !tt.isStopped
        }(tt, pt, "all" === Lt || Ut, Rt, "animationFrame" === At && !bt, bt)
      } finally {
        rG = bt, bt || (eG = performance.now(), Kk())
      }
    }

    function um(tt) {
      console.error(`${xb} a frame-start listener threw`, tt)
    }

    function Pm() {
      var tt, pt, ht, Lt;
      null === (tt = VU) || void 0 === tt || tt.drain(kU, mU), null === (pt = SU) || void 0 === pt || pt.drain(kU), null === (ht = JU) || void 0 === ht || ht.drain(performance.now()), Ue(kU), null === (Lt = aU) || void 0 === Lt || Lt.drain()
    }

    function gm(tt) {
      console.error(`${xb} a before-frame listener threw`, tt)
    }

    function Fm(tt) {
      var pt, ht;
      const Lt = qU;
      if (null === Lt) return;
      if (ym()) return void Xe.shown();
      const Rt = Xe.end(tt, performance.now());
      if (null === Rt) return;
      const {
        cause: At,
        census: bt,
        loadSteps: Ut
      } = cm(Lt), Gt = {
        cause: At,
        bound: 0 !== (Ut & yh.X.PlayerBound),
        preload: 0 !== (Ut & yh.X.JoinPreload),
        startupLoaded: Jm(),
        renderPending: null !== (pt = null === (ht = Lt.lastHeader) || void 0 === ht ? void 0 : ht.renderPending) && void 0 !== pt ? pt : 0,
        wait: Lt.readFirstViewWait(0, 0),
        canvasEmpty: null !== Oe && (0, yL.f)(Oe.element, Oe.canvas)
      };
      Gt.bound && null === Gt.wait && console.warn(`${xb} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, DL.reportFirstViewUnshown)(ue, Rt, Gt, bt, BU), "hidden" !== tt && "pagehide" !== tt || (0, DL.flushCrashReports)(Tp.b)
    }

    function nm() {
      document.hidden ? (Ze = !0, Fm("hidden")) : Xe.pageShown(performance.now())
    }

    function Zm() {
      Fm(document.hidden ? "hidden" : "pagehide")
    }

    function ym() {
      var tt;
      return !0 === (null === (tt = qU) || void 0 === tt ? void 0 : tt.isStopped) || ze || (0, wA.d)()
    }

    function Nm() {
      var tt, pt, ht;
      return null !== (tt = null !== (pt = null === (ht = uG) || void 0 === ht ? void 0 : ht.game) && void 0 !== pt ? pt : lG) && void 0 !== tt ? tt : ""
    }

    function wm() {
      de || (de = !0, se.start(performance.now(), document.hidden, MU && null !== qU ? "core_ready" : "boot") && (We = !0, document.addEventListener("visibilitychange", Hm), window.addEventListener("pagehide", Vm), xe && (Gt.m.subscribe("leftPlayPage", (() => {
        xm("left")
      })), Gt.m.subscribe("joinFailed", (() => {
        se.done()
      }))), (0, DL.warmCrashCounts)()))
    }

    function xm(tt) {
      var pt, ht;
      if (ym() || "left" !== tt && xe && !(0, bL.i)(window.location.pathname)) return void se.done();
      const Lt = performance.now(),
        Rt = se.end(tt, Lt);
      if (null === Rt) return;
      const At = null !== (pt = null === (ht = (0, mt.c)()) || void 0 === ht ? void 0 : ht.endedAt) && void 0 !== pt ? pt : null,
        bt = (0, mt.g)() ? "showing" : null !== At && At >= Lt - Rt.waitedMs ? "shown" : "none";
      (0, DL.reportBootUnshown)(Nm(), Rt, {
        matchmaking: (0, zp.c)(),
        pack: (0, ft.d)(),
        videoAd: bt
      }, BU), "hidden" !== tt && "pagehide" !== tt || (0, DL.flushCrashReports)(Tp.b)
    }

    function Hm() {
      document.hidden ? xm("hidden") : se.pageShown(performance.now())
    }

    function Vm() {
      xm(document.hidden ? "hidden" : "pagehide")
    }

    function cm(tt) {
      const pt = (0, xt.k)(),
        ht = (0, xt.t)(),
        Lt = null === pt || null === ht ? null : ht.readDrawCensus(pt.api),
        Rt = tt.headerWord(yh.K.LoadSteps);
      return {
        cause: (0, ZL.o)(Rt, Lt),
        census: Lt,
        loadSteps: Rt
      }
    }
    const zm = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function am(tt) {
      return Object.entries(zm).filter((pt => {
        let [ht] = pt;
        return 0 !== (tt & yh.Z[ht])
      })).map((tt => {
        let [, pt] = tt;
        return pt
      }))
    }

    function Em(tt) {
      var pt;
      if (Qe) return void
      function(tt) {
        var pt;
        const ht = !0 === (null === (pt = HG) || void 0 === pt ? void 0 : pt.activated) ? HG.join : null,
          Lt = De.take(tt.headerWord(yh.K.LoadSteps), {
            activated: ht,
            joining: jG,
            joined: null !== MG
          });
        if (0 === Lt) return;
        const Rt = performance.now();
        for (const At of am(Lt))(0, rt.y)(At, Rt)
      }(tt);
      if (null === Me && Jm() && (Me = performance.now()), null === MG || 0 === (tt.headerWord(yh.K.LoadSteps) & yh.X.PlayerBound) ? je = null : je ??= performance.now(), null === jG && null === MG) return;
      null === Me || Ce || (Ce = !0, (0, rt.B)("wasm_startup_loaded", Me));
      let ht = 0;
      null !== MG ? ht = -1 : !0 === (null === (pt = HG) || void 0 === pt ? void 0 : pt.activated) && (ht = ~yh.Z.TerrainDrawn);
      const Lt = tt.headerWord(yh.K.LoadSteps) & ht & ~Be;
      if (0 === Lt) return;
      Be |= Lt;
      const Rt = performance.now();
      0 !== (Lt & yh.Z.PlayerChunk) && (se.done(), Xe.playerChunk(Rt, document.hidden), ue = Nm(), (0, DL.warmCrashCounts)());
      for (const At of am(Lt))(0, rt.B)(At, Rt)
    }

    function Sm() {
      return pe && Jm()
    }

    function Jm() {
      return tG && tT()
    }

    function tT() {
      return null === VU || VU.startupDone
    }

    function pT(tt, pt) {
      const ht = dU;
      (null === ht || void 0 === ht ? void 0 : ht.conn) === tt ? hT(ht, pt) : QG++
    }

    function hT(tt, pt) {
      const {
        ws: ht
      } = tt;
      return ht.readyState === WebSocket.OPEN ? (ht.send(pt), !0) : ht.readyState === WebSocket.CONNECTING && tt.pendingBytes + pt.byteLength <= RU ? (tt.pending.push(pt.slice()), tt.pendingBytes += pt.byteLength, !0) : (QG++, !1)
    }

    function LT() {
      return null !== MG && Sm()
    }

    function RT() {
      var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it;
      ze = !0, ve.stop(), ye.end(), (0, Tb.endLookDebugTake)(), ib = null, zk(), (0, wt.K)().unlockPointer(), (0, wt.I)(null), null === (tt = HU) || void 0 === tt || tt(), HU = null, null === (pt = (0, xt.t)()) || void 0 === pt || pt.followCursorAim(null), (0, mh.F)(), (0, xt.h)(), YU.stop(), null === (ht = oe) || void 0 === ht || ht(), oe = null, null === (Lt = Ie) || void 0 === Lt || Lt(), Ie = null, null === (Rt = re) || void 0 === Rt || Rt.stop(), re = null, null === (At = fe) || void 0 === At || At.stop(), fe = null, (0, VL.n)(null), null === (bt = WU) || void 0 === bt || bt(), WU = null, null === (Ut = uU) || void 0 === Ut || Ut.stop(), uU = null, null === (Gt = nU) || void 0 === Gt || Gt.stop(), nU = null, null !== (et = IU) && void 0 !== et && null !== (kt = et.textures) && void 0 !== kt && kt.assets && (0, sA.l)(null), null === (mt = IU) || void 0 === mt || mt.stop(), IU = null, QU = null;
      const qt = vU;
      vU = null, qt && (qt.stop(), fT(qt)), null === (Tt = SU) || void 0 === Tt || Tt.dispose(), SU = null, null === (Ot = JU) || void 0 === Ot || Ot.dispose(), JU = null, VU = null, null === (rt = zU) || void 0 === rt || rt(), zU = null, null === (ft = wU) || void 0 === ft || ft(), wU = null, null !== TG && (clearTimeout(TG), TG = null), null === (Kt = xU) || void 0 === Kt || Kt.stop(), xU = null, mk(), uA.d.release(), yk();
      const ot = aU;
      aU = null;
      try {
        null === ot || void 0 === ot || ot.dispose()
      } catch (It) {
        console.warn(`${xb} the sky's images didn't release`, It)
      }(0, MA.i)(null), null === (it = KU) || void 0 === it || it.pagePreviews().endSession(null === (0, gp.k)())
    }

    function AT(tt, pt) {
      var ht, Lt;
      const Rt = null !== (ht = null === (Lt = vU) || void 0 === Lt ? void 0 : Lt.details()) && void 0 !== ht ? ht : {},
        At = tt.site === Vb || tt.site === cb || tt.site === DL.RENDER_RELOAD_SITE || tt.site === zb ? tt.error instanceof WebAssembly.RuntimeError || tt.error instanceof Eh.d : !(0, pL.s)(tt.error) && (0, RL.L)(tt);
      At && tt.error instanceof Error && (0, gp.T)(tt.error);
      const bt = At || tt.site === RL.x ? (0, DL.readTrap)(tt.error) : null,
        Ut = null !== bt && (0, xh.h)(bt.kind, bt.refusedBytes) ? bt.refusedBytes : 0,
        Gt = (0, IL.p)(),
        et = null === ZU ? (0, IA.m)(function() {
          try {
            return (0, gp.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Ut, Gt) : ZU.ceilingMayRefuse(Ut, Gt),
        kt = Ut > 0 && !et && km() && !(0, wA.d)() ? (0, IL.t)() : void 0;
      var mt;
      if (RT(), (0, wA.d)()) return we.releaseNow(), console.warn(`${xb} the session stopped at ${tt.site} as the page reloads`, tt.error), void((0, pL.s)(tt.error) || (null === (mt = tt.header) || void 0 === mt ? void 0 : mt.lastError) === Zh.F.CoreBusy || (0, DL.reportStoppedCore)(tt, pt, bt, {
        memoryDetails: Rt,
        memoryStep: kt
      }));
      (0, DL.showCrash)(tt, pt, bt, {
        memoryDetails: Rt,
        memoryStep: kt
      })
    }

    function bT(tt) {
      var pt, ht;
      let {
        text: Lt,
        reload: Rt,
        stillBlocked: At
      } = tt;
      if (ce) return;
      ce = !0, se.done(), (0, sL.db)(), null === (pt = zG) || void 0 === pt || pt.abort(), zG = null, uA.d.release();
      const bt = xe ? null !== (ht = Lt.cancel) && void 0 !== ht ? ht : "general:back" : null;
      !async function(tt, pt, ht) {
        let Lt = tt;
        for (; await lp(Lt) && pt;) {
          if (null === ht || Kh(!1) || Kh(!0)) return void(0, Tp.g)();
          Lt = ht
        }
        xe && (0, Tp.f)("/")
      }({
        ...Lt,
        cancel: bt
      }, Rt, null === At ? null : {
        ...At,
        cancel: bt
      })
    }

    function UT(tt, pt) {
      const ht = performance.now();
      return !(ht - oG[tt] < AU) && (oG[tt] = ht, console.warn(`${xb} ${pt}`), !0)
    }

    function GT(tt) {
      const {
        input: pt,
        net: ht,
        worker: Lt
      } = tt.rings, Rt = tt.optionsDropped, At = pt.dropped + Rt + ht.dropped + Lt.dropped + QG;
      At !== IG && UT("dropped", `${At} records dropped so far (input ${pt.dropped}, options ${Rt}, net ${ht.dropped}, worker ${Lt.dropped}, net-out ${QG})`) && (IG = At)
    }

    function eT() {
      var tt, pt;
      const ht = (0, XL.c)();
      if (null === ht) return null;
      const Lt = (0, nL.o)(ht);
      return {
        ...Lt,
        horizontal: Math.min(Lt.horizontal, null !== (tt = null === (pt = vU) || void 0 === pt ? void 0 : pt.shedDistanceInUse()) && void 0 !== tt ? tt : 1 / 0)
      }
    }
    const kT = new WeakSet;

    function mT(tt) {
      var pt, ht;
      return {
        samples: pe ? Te : null,
        sunShadows: tt,
        renderDistance: null !== (pt = null === (ht = eT()) || void 0 === ht ? void 0 : ht.horizontal) && void 0 !== pt ? pt : null
      }
    }

    function TT(tt) {
      lG = tt, (0, sL.S)()
    }

    function OT() {
      var tt, pt, ht;
      const Lt = eT();
      return {
        ...null === (tt = vU) || void 0 === tt ? void 0 : tt.pageKillSnapshot(),
        renderDistance: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.horizontal) && void 0 !== pt ? pt : null,
        renderDistanceVertical: null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.vertical) && void 0 !== ht ? ht : null,
        chunkCap: yU,
        budgetBasis: NU,
        renderBackend: (0, wA.A)(),
        adPreload: XG,
        ...(0, dL.b)(lG)
      }
    }

    function rT() {
      var tt, pt, ht, Lt;
      if (null === vU) return {};
      const Rt = null !== (tt = null === (pt = Oe) || void 0 === pt ? void 0 : pt.canvas) && void 0 !== tt ? tt : null;
      return {
        ...vU.pageKillSnapshot(),
        renderBackend: (0, wA.A)(),
        canvasW: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.width) && void 0 !== ht ? ht : null,
        canvasH: null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.height) && void 0 !== Lt ? Lt : null,
        canvasMP: null === Rt ? null : Math.round(Rt.width * Rt.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Rt ? null : Te
      }
    }

    function fT(tt) {
      var pt;
      console.info(`${xb} wasm memory at the session's end`, tt.details());
      const {
        wasmMainMiB: ht,
        wasmWorkersMiB: Lt,
        peakStoredChunks: Rt
      } = tt.pageKillSnapshot(), At = navigator.deviceMemory;
      (0, qh.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: ht,
        wasmWorkersMiB: Lt,
        peakStoredChunks: Rt
      }, {
        client: "wasm",
        renderBackend: null !== (pt = (0, wA.A)()) && void 0 !== pt ? pt : "none",
        os: (0, WL.getOperatingSystem)(),
        deviceMemory: String(null !== At && void 0 !== At ? At : "unreported")
      })
    }

    function KT(tt, pt) {
      if (!tt.isStopped) try {
        pt()
      } catch (ht) {
        tt.crash(RL.B, ht)
      }
    }

    function iT() {
      return PU ??= ht.e(93).then((() => ht(58800))).catch((tt => {
        throw PU = null, tt
      })), PU
    }
    async function qT() {
      const {
        createWorldgenWorker: tt,
        worldgenWorkerReady: pt
      } = await iT();
      return await pt(), tt
    }

    function oT(tt) {
      var pt;
      null === (pt = PU) || void 0 === pt || pt.then(tt, (() => {}))
    }
    const IT = {
      joined: () => MG,
      halted: () => ze
    };

    function QT() {
      return performance.now() - Math.max(eG, kG) >= bU
    }

    function YT(tt) {
      const pt = document.hidden || mG ? "all" : "budget";
      mG = !0;
      const ht = Wm(tt, !1, pt);
      var Lt;
      ht && (GT(tt), null === (Lt = vU) || void 0 === Lt || Lt.afterFrame());
      return ht
    }

    function BT(tt) {
      tt.isStopped || 0 === tt.rings.net.cursor || QT() && !YT(tt) || tt.rings.net.cursor > 0 && performance.now() - kG >= bU / 2 && function(tt) {
        TG ??= setTimeout((() => {
          TG = null, BT(tt)
        }), bU)
      }(tt)
    }

    function DT(tt, pt) {
      return async function(tt, pt, ht) {
        let {
          stop: Lt,
          stillWanted: Rt,
          beforeReload: At
        } = ht;
        const bt = await (0, pA.n)(tt, {
          stillWanted: Rt,
          beforeReload: async () => {
            Lt(), await Promise.all([(0, DL.flushCrashReports)(Tp.b), null === At || void 0 === At ? void 0 : At()])
          },
          reload: Tp.g
        });
        return bt || pt(), bt
      }(tt, pt, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: RT
      })
    }
    let MT = !1;

    function CT() {
      return MT = !0, async function(tt, pt, Lt) {
        const {
          gamePackSource: Rt
        } = await ht.e(140).then((() => ht(45709)));
        await Im.packStep(tt, ((ht, At) => ht.packForGame(tt, Rt(pt), At, Lt)), Lt)
      }(...arguments)
    }

    function jT(tt) {
      ! function(tt, pt) {
        tt((tt => {
          null === tt || void 0 === tt || tt.subscribe((tt => {
            let {
              pack: ht,
              gameSource: Lt
            } = tt;
            pt(null === Lt || null === ht ? null : {
              pack: ht,
              source: "" === Lt ? null : Lt
            })
          }))
        }))
      }(im, tt)
    }
    let lT = !1,
      XT = null,
      sT = !1,
      dT = !1;

    function WT() {
      var tt;
      lT || (lT = !0, Cp = (tt, pt) => (0, ip.w)(qp.f.get().getCurrentLanguageCode(), tt, pt), hk("play", kp), (0, Tt.m)(new HT), Ut.gameBridge.attach(tp), vT().catch((() => {})), (0, xt.v)((tt => {
        Qp(tt.setTextHost)
      })), tt = gT, aG.add(tt), function(tt) {
        for (const pt of hG) tt(pt);
        LG.add(tt)
      }((tt => {
        PT(uT[tt])
      })))
    }
    const uT = {
      booted: At.k.INITIALISE_NOA,
      texturesIn: At.k.REGISTRATION,
      modelsIn: At.k.SETUP_LIFEFORMS
    };

    function PT(tt) {
      Gt.m.bm("matchmakeAndPlayStepCompleted", {
        step: tt,
        totalSubSteps: 1
      })
    }

    function gT(tt) {
      if (!sT) return;
      const {
        gameNameWithVariation: pt,
        lobbyName: ht
      } = (0, Tt.d)();
      if (tt.code === Lt.c.serverUpdating.code && !(0, Tt.i)()) return (new HT).leaveLive(), void nT(pt, ht);
      nt.d.leftGame(pt, tt.code), Gt.m.bm("unwantedLeftGame", {
        reason: FT(tt),
        requiresRefresh: tt.requiresRefresh,
        canReconnect: null !== tt.reconnect,
        automaticallyReconnect: tt.reconnecting,
        canPlayAgain: tt.canPlayAgain,
        gameNameWithVariation: pt,
        lobbyName: ht,
        leaveCode: tt.code
      }), (new HT).leaveLive()
    }

    function FT(tt) {
      return null !== tt.reasonKey ? {
        translationKey: tt.reasonKey
      } : "gameOrPluginKick" === tt.name ? (0, Xp.c)(tt.reason) : `You have disconnected from the server.\n${tt.reason}`
    }

    function nT(tt, pt) {
      var Lt;
      Lt = (0, et.x)(tt, pt), Promise.resolve().then((() => ht(1847))).then((tt => {
        let {
          navigatePreserveSearch: pt
        } = tt;
        pt(Lt)
      })).catch((tt => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", tt), (0, Tp.f)(Lt)
      }))
    }

    function vT() {
      return XT ??= Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).then((tt => {
        try {
          tt.attachPlayGameSources()
        } catch (pt) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", pt),
            function(tt) {
              jU.then((pt => {
                null === pt || pt.isStopped || ze ? console.warn(`${xb} the play sources threw as they attached, after the client stopped`, tt) : AT({
                  site: zb,
                  error: tt,
                  header: null
                }, BU)
              }))
            }(pt), pt
        }
      }), (tt => {
        throw XT = null, new xt.d(tt)
      })), XT
    }
    async function ZT(tt, pt) {
      WT(), MT = !0, sT = !0;
      let ht = {
          place: tt.place,
          matchedAt: tt.matchedAt
        },
        bt = tt.place.gameNameWithVariation;
      const Ut = (0, mt.g)();
      let Gt = null;
      const et = await bk({
        matchmake: async () => {
          let pt = ht;
          if (ht = null, null === pt) {
            const ht = await tt.rematch();
            if (ht.isError()) throw Gt = ht.asError().forward(), new Error(ht.asError().message);
            pt = {
              place: ht.getValue(),
              matchedAt: performance.now()
            }
          }
          bt = pt.place.gameNameWithVariation, await (0, ft.e)();
          return {
            target: await (0, Rp.f)(tt.userContext, pt.place, qm(), Ut),
            matchedAt: pt.matchedAt,
            freshMs: Rp.e
          }
        },
        pageReady: vT,
        onFailure: (tt, pt) => {
          null === Gt && function(tt, pt) {
            se.done(), (0, DL.reportPageJoinFailure)(tt, BU, pt)
          }(tt, {
            sinceJoinStartMs: pt,
            game: bt
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => tt.userContext.invalidateTrafficCode(),
        signal: pt
      });
      switch (et.kind) {
        case "joined":
          if (Ut) {
            setTimeout((() => {
              ut.ready()
            }), 0);
            const {
              game: tt
            } = et;
            (0, mt.q)((() => {
              tt.endJoinAd() && ((0, rt.w)(), ut.adEnded())
            }))
          }
          return dT || (dT = !0, (0, gt.c)()), sT ? (PT(At.k.CONNECT_TO_GAME_SERVER), PT(At.k.SHADER_PACK), function() {
            var tt, pt;
            return null !== (tt = null === (pt = pG) || void 0 === pt ? void 0 : pt.runsInJoinedGame()) && void 0 !== tt && tt
          }() && (0, Pt.reportShaderPackSession)(tt.userContext, bt).catch((tt => {
            console.error("Failed to report the shader pack session", tt)
          })), function() {
            const tt = function() {
              var tt, pt;
              return null !== (tt = null === (pt = pG) || void 0 === pt ? void 0 : pt.couldntRunInJoinedGame()) && void 0 !== tt ? tt : null
            }();
            null !== tt && (0, Pt.reportShaderPackCouldntRun)(tt)
          }(), Rt.d.value(void 0)) : xT("The server ended the game as it joined");
        case "failed":
          if (!et.reloading) {
            if (null !== Gt) return Gt;
            if ((et.error instanceof hp.m || et.error instanceof hp.e) && et.error.code === Lt.c.serverUpdating.code) {
              if (pt.aborted) return xT("Left the game while it loaded");
              const {
                gameNameWithVariation: tt,
                lobbyName: ht
              } = (0, Tt.d)();
              return nT(tt, ht), xT("The server is updating")
            }
            return et.error instanceof mp.e ? Rt.d.errorWithCode(et.error.messageKey, At.k.SHADER_PACK, {
              severity: "medium"
            }) : Rt.d.errorWithCode(function(tt) {
              if (tt instanceof hp.x || tt instanceof yt.i) return tt.message;
              if (yT(tt)) return (0, pp.i)(tt.code, tt.serverText);
              return pp.d
            }(et.error), At.k.CONNECT_TO_GAME_SERVER, {
              error: NT(et.error) ? et.error : void 0,
              severity: wT(et.error),
              gameServerUnreachable: (0, Lp.b)(et.error),
              joinFailure: (0, Lp.j)(et.error),
              rematch: (0, vt.c)(et.error),
              gameRefused: (0, Zt.d)(et.error)
            })
          }
          return xT("Reloading into the new build");
        case "stopped":
          return xT("The game client stopped, and shows why");
        case "pA":
          return xT("Left the game while it loaded")
      }
    }

    function yT(tt) {
      return tt instanceof hp.m || tt instanceof hp.e && "attach" !== tt.stage
    }

    function NT(tt) {
      return !(tt instanceof hp.x) && !yT(tt) && void 0 === (0, Lp.b)(tt)
    }

    function wT(tt) {
      return yT(tt) ? tt instanceof hp.e && (0, pp.e)(tt.code).requiresRefresh ? "medium" : "low" : NT(tt) || tt instanceof hp.x ? "medium" : "low"
    }

    function xT(tt) {
      return Rt.d.errorWithCode(tt, At.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        pA: !0
      })
    }
    class HT {
      leave(tt) {
        if ((0, Nt.e)()) {
          var pt, ht;
          if ((0, bt.b)()) return;
          (0, Ot.b)(!0 === (null === (pt = (0, Nt.m)()) || void 0 === pt || null === (ht = pt.currentViewer) || void 0 === ht ? void 0 : ht.unsavedChanges), tt)
        } else this.leaveLive()
      }
      leaveLive() {
        var tt;
        MT && (null === (tt = qm()) || void 0 === tt || tt.endGamePack());
        if (!sT) return;
        sT = !1, (0, Ft.f)();
        try {
          var pt;
          null === (pt = (0, xt.t)()) || void 0 === pt || pt.clearWasmCameraScreen()
        } catch (Lt) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Lt)
        }
        const {
          gameNameWithVariation: ht
        } = (0, Tt.d)();
        try {
          Yk()
        } finally {
          (0, Tt.n)({
            websocketUrl: null
          }), Gt.m.bm("leaveGame", {
            gameNameWithVariation: ht
          }), (0, kt.K)()
        }
      }
      isReplay() {
        return (0, Nt.e)()
      }
    }
  },
  45610: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => Lt,
      d: () => Ut,
      e: () => bt
    });
    const Lt = 12e4,
      Rt = 3e4,
      At = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function bt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Ut {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : At;
        this.timeoutMs = tt, this.onTimeout = pt, this.now = ht, this.visibility = Lt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Lt.listen((() => {
          this.onVisibility()
        })), Lt.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const tt = this.step;
        return null === tt ? 0 : Math.min(this.now() - tt.at, tt.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const tt = this.timeoutMs - this.counted;
        if (tt <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const pt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: pt
        }, this.arm(pt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, pt) {
        this.timer = setTimeout((() => {
          this.timer = null, pt()
        }), tt)
      }
    }
  },
  44235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(741);
    const At = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      bt = new Set(["creativeFlat", "skyGrid"]);

    function Ut(tt) {
      const pt = (0, Lt.gc)(tt);
      return "greenville" === pt ? !(0, Lt._b)(tt) : "classic" !== pt ? At.has(pt) : !(0, Rt.j)(tt) && !bt.has((0, Lt._b)(tt))
    }
  },
  41916: (tt, pt, ht) => {
    function Lt(tt) {
      return "string" !== typeof tt || 2 !== tt.length && ":" !== tt[2] ? null : tt[0] + tt[1]
    }
    ht.d(pt, {
      A: () => Gt,
      E: () => ot,
      G: () => it,
      b: () => qt,
      f: () => lt,
      g: () => Ct,
      h: () => st,
      i: () => Wt,
      l: () => Ut,
      n: () => bt,
      o: () => At,
      s: () => Xt,
      w: () => jt
    });
    const Rt = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function At(tt) {
      if (function(tt) {
          for (let pt = 0; pt < Rt.length; pt++)
            if (tt === Rt[pt]) return !0;
          return !1
        }(tt)) return !1;
      const pt = Lt(tt);
      return "op" === pt || "ep" === pt || "wi" === pt || "pp" === pt || "fp:call" === tt || "fp:t" === tt
    }

    function bt(tt) {
      return "fp" === Lt(tt) && !At(tt)
    }

    function Ut(tt) {
      if ("string" !== typeof tt) return !1;
      return "o" === tt[0] && "p" === tt[1] && (2 === tt.length || ":" === tt[2]) || "fp:call" === tt || "2" === tt || "t" === tt || "a" === tt
    }

    function Gt(tt, pt) {
      return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(pt)}~${tt}`
    }
    const et = 200;

    function kt(tt) {
      let pt = tt.length - 1;
      for (let ht = 0; ht < 2; ht++) {
        const ht = pt;
        for (; pt >= 0 && tt[pt] >= "0" && tt[pt] <= "9";) pt--;
        if (pt < 0 || pt === ht || ":" !== tt[pt]) return -1;
        pt--
      }
      return pt + 1
    }

    function mt(tt) {
      return "unknown" === tt || kt(tt) >= 0
    }

    function Tt(tt, pt) {
      return tt[pt] >= "\ud800" && tt[pt] <= "\udbff" && pt + 1 < tt.length && tt[pt + 1] >= "\udc00" && tt[pt + 1] <= "\udfff" ? 2 : 1
    }

    function Ot(tt, pt, ht) {
      return 2 === ht ? 4 : tt[pt] <= "\x7f" ? 1 : tt[pt] <= "\u07ff" ? 2 : 3
    }

    function rt(tt, pt, ht) {
      let Lt = 0;
      for (; Lt < pt;) {
        const pt = Tt(tt, Lt),
          Rt = Ot(tt, Lt, pt);
        if (Rt > ht) break;
        ht -= Rt, Lt += pt
      }
      return Lt
    }

    function ft(tt, pt) {
      let ht = pt + 8;
      if (pt < tt.length && "-" === tt[pt]) ht = pt + 1;
      else
        for (let Lt = pt; Lt < ht; Lt++)
          if (Lt >= tt.length || !(tt[Lt] >= "0" && tt[Lt] <= "9" || tt[Lt] >= "a" && tt[Lt] <= "f")) return -1;
      return ht < tt.length && " " === tt[ht] ? ht + 1 : -1
    }

    function Kt(tt, pt) {
      const ht = ft(tt, pt),
        Lt = ht < 0 ? -1 : ft(tt, ht);
      return Lt < 0 ? null : {
        script: ht,
        where: Lt
      }
    }

    function it(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof tt) return "t";
      const ht = Kt(tt, 0);
      if (null === ht || tt.length - ht.where > et) return "t";
      let Lt = "";
      for (let et = ht.where; et < tt.length; et++) Lt += tt[et];
      if (!mt(Lt)) return "t";
      let Rt = 2;
      for (let et = 0; et < tt.length;) {
        const pt = Tt(tt, et);
        Rt += Ot(tt, et, pt), et += pt
      }
      if (Rt <= pt) return `t ${tt}`;
      const At = kt(tt),
        bt = pt - 2 - (tt.length - At);
      if (bt < ht.where) return "t";
      const Ut = rt(tt, At, bt);
      let Gt = "t ";
      for (let et = 0; et < Ut; et++) Gt += tt[et];
      for (let et = At; et < tt.length; et++) Gt += tt[et];
      return Gt
    }
    const qt = 62;

    function ot(tt) {
      let pt = "so:";
      const ht = rt(tt, tt.length, qt - pt.length);
      for (let Lt = 0; Lt < ht; Lt++) pt += tt[Lt];
      return pt
    }
    const It = "BABYLON ",
      Qt = "DECODE ",
      Yt = "BABYLON@ ",
      Bt = "BABYLON~ ",
      Dt = "BABYLON~@ ",
      Mt = "BABYLON+ ";

    function Ct(tt) {
      return ot(It + tt)
    }

    function jt(tt) {
      return ot(Bt + tt)
    }

    function lt(tt, pt) {
      return ot(Yt + tt + " " + pt)
    }

    function Xt(tt, pt) {
      return ot(Dt + tt + " " + pt)
    }

    function st(tt) {
      return ot(Qt + tt)
    }
    const dt = ["1", "2+", "10+", "100+", "1000+"];

    function Wt(tt, pt) {
      return ot(Mt + tt + " " + function(tt) {
        return dt[tt >= 1e3 ? 4 : tt >= 100 ? 3 : tt >= 10 ? 2 : tt >= 2 ? 1 : 0]
      }(pt))
    }
  },
  45537: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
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
  43024: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(3042);
    const Rt = ["none", "idle", "now"];

    function At() {
      const tt = () => (0, Lt.y)();
      return {
        memoryBytes: () => (0, Lt.o)().buffer.byteLength,
        reserveUpFront: pt => tt().Hm(pt),
        reserveAhead: pt => tt().xm(pt),
        setCeiling: pt => {
          tt().Vm(pt)
        },
        lowWater: () => Rt[tt().wm()] ?? "none",
        stats: () => function(tt) {
          const pt = new Uint32Array((0, Lt.o)().buffer, tt, 17),
            ht = tt => pt[tt] ?? 0,
            Rt = tt => ({
              upFront: ht(tt),
              ahead: ht(tt + 1),
              onDemandInFrame: ht(tt + 2),
              onDemand: ht(tt + 3)
            });
          return {
            memoryBytes: ht(0),
            initialBytes: ht(1),
            liveBytes: ht(2),
            peakLiveBytes: ht(3),
            headroomBytes: ht(4),
            unusedBytes: ht(5),
            ceilingBytes: ht(6),
            reservesRefused: ht(7),
            grows: Rt(8),
            grownBytes: Rt(12),
            allocationsRefused: ht(16)
          }
        }(tt().zm()),
        takeBallast: () => tt().am(),
        takePressure: () => tt().Em()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);